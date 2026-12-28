---
description: Most changes to synced tables need an app update on every device, because each sync checks that the app and the server use the same synced schema.
---

# Change a synced schema

Every sync checks that the app and the server have the same synced schema, meaning the same synced tables, columns, relations, and unique indexes. After you change the synced schema, installed apps stop syncing until they update. Plan each change as a release of both the server and the app.

## Which changes stop sync

Here are common model changes and whether each one stops sync:

| Change | Stops sync? |
| --- | --- |
| Adding, removing, or renaming a synced table | Yes |
| Adding, removing, or renaming a column | Yes |
| Renaming only a synced model's class, not its `table` | Yes, the next time an outdated app sends or receives a new row in that table |
| Changing a column's type or whether it's nullable | Yes |
| Changing a relation, including its `onDelete` action | Yes |
| Changing the default parent of an `onDelete=SetDefault` relation | Yes |
| Adding, removing, or changing a unique index | Yes |
| Adding, removing, or changing a non-unique index | No |
| Renaming an index | No |
| Changing the order of fields | No |
| Changing a table that doesn't sync, with `database: server`, `client`, or `all` | No |

## What happens to outdated apps

An outdated app's sync fails with `OfflineSyncTablesHashMismatchException`, and retrying doesn't help until the app updates. Unsynced changes stay on the device and sync after the update, unless the update removes their table or column.

If a release only renames a synced model's class, the sync fails with `WebSocketListenException` instead. Other connection problems throw the same exception, so your app can't tell that it needs the update. To avoid this, rename the class in a release that also makes another change marked Yes in the table above.

## Roll out a change

Before your first schema change, ship an app that catches `OfflineSyncTablesHashMismatchException` and asks the user to update. The sync loop in [Restart after the connection drops](setup#restart-after-the-connection-drops) shows where to catch the exception.

Release a schema change in this order:

1. Change the models and create the migration. If you [rename a table or column](#rename-a-table-or-column) or [change a column's type or whether it's nullable](#change-a-columns-type-or-whether-its-nullable), follow that section for this step, because the generated migration can delete data or fail.
2. Deploy the server and publish the app update at the same time.

## Rename a table or column

Serverpod generates one migration for the server and one for the app's local database. When you rename a synced table or column, these migrations can cause two problems:

- **Deleted data:** Renaming a column deletes its values. If the column is required and has no database default, the migrations can delete every row in the table. Renaming a table deletes all its rows, and can delete the rows in related tables too.
- **A schema that doesn't load:** Offline sync sees a rename as removing one table or column and adding another. When a release both removes and adds one, offline sync can throw `OfflineSyncSchemaReconciliationException`, which names the tables or columns. The app then can't open its database, and server calls that use the database fail.

To avoid both problems, edit the migrations before you apply them:

1. If you changed other models or updated packages since your last migration, create a migration for those changes first. Otherwise, step 4 removes their SQL too.
2. Stop `serverpod start`, so it can't apply the migrations before you edit them.
3. Rename the field or table in your model, and update the other models that refer to the old name. If you rename a table, you can rename its class at the same time. Make no other model changes. Then generate the code and create the migrations:

    ```bash
    $ serverpod generate
    $ serverpod create-migration --force
    ```

    The command needs `--force` because the migrations would delete data if you didn't edit them.

4. Remove the generated changes from both new migration files, including the statements for other tables:
    - **On the server:** Open `migration.sql` in the newest folder under `migrations/`. Remove everything from the first `-- ACTION` comment to just before the first `-- MIGRATION VERSION` comment. If your server uses SQLite, stop before the `-- STORE COLUMN TYPES` comment instead.
    - **In your project's client package:** Open `migration.dart` in the newest folder under `lib/migrations/`, and find `migrationSql`. Remove everything from its first `-- ACTION` comment to just before the `-- STORE COLUMN TYPES` comment. You can ignore the file's comment about not editing it by hand.

    A leftover line with only `--` does no harm.
5. Add the rename to both files, in the place where you removed the changes. The first statement renames the column or table. The second updates the name in offline sync's own tables. If you renamed only a list field such as `cards: List<Card>?, relation`, skip to step 6, because its column is in another table.

    For a column:

    ```sql
    ALTER TABLE "task" RENAME COLUMN "notes" TO "remark";
    UPDATE "crdt_schema_columns" SET "name" = 'remark'
        WHERE "name" = 'notes'
        AND "tblId" = (
            SELECT "id" FROM "crdt_schema_tables" WHERE "name" = 'task'
        );
    ```

    If you renamed a relation field such as `project: Project?, relation`, use its column name in both statements. That name ends in `Id`, as in `projectId`.

    For a table:

    ```sql
    ALTER TABLE "task" RENAME TO "todo";
    UPDATE "crdt_schema_tables" SET "name" = 'todo' WHERE "name" = 'task';
    ```

6. If you renamed a list field such as `cards: List<Card>?, relation`, or a table that has one, rename the column that stores the relation. That column is in the table the list points to. For a `cards` field on the `board` table, it's `_boardCardsBoardId` in the `card` table.

    Find the old column name in the previous migration's `definition.sql` on the server, and the new name in the new migration's `definition.sql`. Then add the two column statements from step 5 to both files, using these names and the table that has the column.
7. If the renamed table, or the table with the renamed column, has a field marked `unique`, check whether an index name changed. Index names contain the table and column names. Compare the table's `CREATE UNIQUE INDEX` statements in the previous and the new migration's `definition.sql`. For each name that changed, add statements like these below the rename in both files:

    ```sql
    DROP INDEX "task__spaceId__notes__unique_idx";
    CREATE UNIQUE INDEX "task__spaceId__remark__unique_idx"
        ON "task" ("spaceId", "remark");
    ```

    If you copy the new statement from `definition.sql`, leave out `USING btree`, because devices don't support it.
8. If you renamed a table and your server uses PostgreSQL, also rename the table's foreign keys. In the previous migration's `definition.sql`, their names start with the old table name and `_fk_`. For each of them, add a statement like this below the rename in `migration.sql`:

    ```sql
    ALTER TABLE "todo" RENAME CONSTRAINT "task_fk_0" TO "todo_fk_0";
    ```

    Foreign keys in other tables keep their names.
9. Run `serverpod start` again to apply the server's migration. For other ways to apply it, see [Apply migrations](../migrations#apply-migrations).

These steps keep the values and the sync history. On a device, all pending migrations run when the updated app opens its local database, so the rename also works for apps that skip releases.

### If you missed a statement

A statement is missing from a migration if the server logs `Database does not match target state.` or offline sync still throws `OfflineSyncSchemaReconciliationException`. The lines before the log message name what differs from your models. On the server, the exception only comes with the first request that uses the database, so a clean start doesn't mean the rename worked.

Editing the migration has no effect now, because it's already applied. Add the missing statement in a new migration instead:

1. Stop `serverpod start`.
2. Run `serverpod create-migration --empty`.
3. Add the missing statement below the first `BEGIN;` in the new `migration.sql`, the new `migration.dart`, or both, depending on which file it's missing from.
4. Run `serverpod start` again.

## Change a column's type or whether it's nullable

When you change a column's type, the generated migrations can delete its values. To keep them, add a new field instead:

1. Leave the old field in the model as it is, and add a new nullable field with the type you want. Then create the migration as usual.
2. In the updated app, copy the values before users can edit the new field. Sync first. In each row where the new field is empty, copy the old value to it. Then sync again. If users can edit the new field before this, the copy on one device can replace an edit made offline on another. When you copy, write [only the new column](../crud#update-specific-columns).
3. Use the new field in the rest of your app. When a user clears it, clear the old field in the same update. Otherwise, a later copy brings the old value back, for example when another device installs the update. If the old field is required, you can't clear it, so always save a value in both fields.

Changing whether a field is nullable can stop the updated app from opening its database:

- **From nullable to required:** The change fails if any row has no value for the field. Keep the field nullable, and handle the missing value in your code.
- **From required to nullable:** The change can fail if the field has a unique index. Without one, create the migration as usual. With one, stop `serverpod start`, make the field nullable in your model, and create the migrations. Keep the generated statements, and add this statement below the first `BEGIN;` in the new `migration.sql` and `migration.dart`, with your own table, field, and new type:

    ```sql
    UPDATE "crdt_schema_columns"
        SET "dartType" = 'String?', "isNullable" = true
        WHERE "name" = 'notes'
        AND "tblId" = (
            SELECT "id" FROM "crdt_schema_tables" WHERE "name" = 'task'
        );
    ```

    Run `serverpod start` again to apply the server's migration.

## Related

- [Offline sync](../offline-sync): the module's limits.
- [Migrations](../migrations): creating the migration for any table change.
- [Set up offline sync](setup): the sync loop that stops on a schema mismatch.
