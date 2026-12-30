# scloud db

The `scloud db` command manages your project's database directly. It prints connection details, creates and resets database users for `psql` or GUI clients, and wipes the database during development. It also creates backup snapshots, restores them, and sets the automated backup schedule. These operations are independent of how your server connects (the server's credentials are injected by Cloud separately).

See [Database](/cloud/concepts/database) for the model, common operations, and security notes around direct access.
