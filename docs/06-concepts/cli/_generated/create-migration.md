## Usage

```console
Creates a migration from the last migration to the current state of the database.

Usage: serverpod create-migration [--empty] [--force] [--tag=<tag>]

Options:
-h, --help     Print this usage information.
--empty        Creates the migration even if there are no database changes.
               (defaults to "false")
-f, --force    Creates the migration even if there are warnings or information that may be destroyed.
               (defaults to "false")
-t, --tag      Add a tag to the revision to easier identify it.

Run "serverpod help" to see global options.
```

