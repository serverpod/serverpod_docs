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

## Changes to avoid

After you release your app, don't make these changes to a synced model. They can delete data, stop sync, or stop the updated app from opening its database:

- **Renaming or removing a table or column:** The migration deletes its data, and the updated app can fail to open its database. A removal that works in your tests can still fail on a device that skips a release.
- **Changing a column's type:** The migration can delete the column's values, or every row in the table.
- **Renaming a model's class:** In outdated apps, sync can fail with a general connection error instead of `OfflineSyncTablesHashMismatchException`, so those apps can't tell that they need the update.
- **Making a nullable field required:** The updated app can't open its database if any row has no value for the field. Deleted rows count too, because they stay in the table.
- **Adding a unique index to an existing field:** The updated app can fail to open its database if existing rows have duplicate values.
- **Making a required field nullable, if it is or was part of a unique index:** The updated app can fail to open its database. The same applies to the foreign key of a relation that uses or used `onDelete=SetDefault`. You can make any other required field nullable.

Before you release your app, you can make these changes. If the app or the server then fails with a database error, such as `OfflineSyncSchemaReconciliationException`, [reset the server's database](../embedded-postgres#reset-the-database) and delete the app's local database, for example by uninstalling the app.

Don't use the [`column`](../tables#column-name-override) keyword on a synced table, even before release. When a field and its column have different names, new rows can sync without the field's value, and `serverpod create-migration` doesn't warn you.

### Replace a field

To give a field a new name or type, keep the old field and add a new one:

1. Add a nullable field with the new name or type, such as `remark` to replace `notes`. Keep the old field in the model for good.
2. Save new values to the new field. Show the old field's value while the new one is empty, such as `task.remark ?? task.notes`.
3. When a user clears the value, clear both fields in the same update. Otherwise, the old value shows again.

If the old field is required, every new row still needs a value for it, and you can't clear it. Queries on the new column don't find values that are only in the old one.

## Roll out a change

Before your first schema change, ship an app that catches `OfflineSyncTablesHashMismatchException` and asks the user to update. The sync loop in [Restart after the connection drops](setup#restart-after-the-connection-drops) shows where to catch the exception.

Release a schema change in this order:

1. Change the models and create the migration. If `serverpod create-migration` warns that a synced table or column will be dropped, or deleted and recreated, undo the model change instead of using `--force`. A new required field can also cause this warning. If it does, make the field nullable.
2. Deploy the server and publish the app update at the same time.

## Related

- [Offline sync](../offline-sync): the module's limits.
- [Migrations](../migrations): creating the migration for any table change.
- [Set up offline sync](setup): the sync loop that stops on a schema mismatch.
