## Usage

```console
Manage Serverpod Cloud projects.

Usage: scloud project <subcommand> [arguments]

Options:
-h, --help    Print this usage information.

Available subcommands:
  create   Create a Serverpod Cloud project.
  delete   Delete a Serverpod Cloud project.
  link     Link your local project to an existing Serverpod Cloud project.
  list     List the Serverpod Cloud projects.
  show     Show the profile of a Serverpod Cloud project.

Management
  user     Manage Serverpod Cloud project users.

Run "scloud help" to see global options.


See the full documentation at: https://docs.serverpod.dev/cloud/reference/cli/commands/project


```

### Sub commands

#### `create`

```console
Create a Serverpod Cloud project.

Usage: scloud project create <project> [--plan=<plan>] --[no-]enable-db

Options:
-h, --help            Print this usage information.
{0}, -p, --project    The ID of the project. Can be passed as the first argument.
                      (mandatory)
--plan                Selects the plan to use.
                      values: [starter, growth]
--[no-]enable-db      Flag to enable the database for the project.
                      (mandatory)

Run "scloud help" to see global options.


See the full documentation at: https://docs.serverpod.dev/cloud/reference/cli/commands/project


```

#### `delete`

```console
Delete a Serverpod Cloud project.

Usage: scloud project delete <project>

Options:
-h, --help            Print this usage information.
{0}, -p, --project    The ID of the project. Can be passed as the first argument.
                      (mandatory)

Run "scloud help" to see global options.


See the full documentation at: https://docs.serverpod.dev/cloud/reference/cli/commands/project


```

#### `list`

```console
List the Serverpod Cloud projects.

Usage: scloud project list [--all] [--[no-]utc]

Options:
-h, --help        Print this usage information.
--all             Include deleted projects.
                  (defaults to "false")
-u, --[no-]utc    Display timestamps in UTC timezone instead of local. Set
                  SERVERPOD_CLOUD_DISPLAY_UTC=true to make UTC the default for all commands.
                  env "SERVERPOD_CLOUD_DISPLAY_UTC"
                  (defaults to "false")

Run "scloud help" to see global options.


See the full documentation at: https://docs.serverpod.dev/cloud/reference/cli/commands/project


```

#### `show`

```console
Show the profile of a Serverpod Cloud project.

Shows when the project was created, the region it runs in, its plan, and its compute and database
capacity.

Usage: scloud project show <project> [--[no-]utc]

Options:
-h, --help            Print this usage information.
{0}, -p, --project    The ID of the project. Can be passed as the first argument.
                      Can be omitted for existing projects that are linked (see the "project link"
                      command) or if a global project context is set (see the "settings set
                      projectContext" command).
                      env "SERVERPOD_CLOUD_PROJECT_ID"
                      key "scloud:/project/projectId"
                      key "settings:/project_context"
                      (mandatory)
-u, --[no-]utc        Display timestamps in UTC timezone instead of local. Set
                      SERVERPOD_CLOUD_DISPLAY_UTC=true to make UTC the default for all commands.
                      env "SERVERPOD_CLOUD_DISPLAY_UTC"
                      (defaults to "false")

Run "scloud help" to see global options.


See the full documentation at: https://docs.serverpod.dev/cloud/reference/cli/commands/project


```

#### `link`

```console
Link your local project to an existing Serverpod Cloud project.

This command creates or updates the project configuration files in your local codebase to connect it
to an existing Serverpod Cloud project. It will:
  - Create or update the scloud.yaml configuration file with the project ID
  - Create a .scloudignore file if it does not exist
  - Update .gitignore to exclude the .scloud/ directory (if in a workspace)

The scloud.yaml file contains the project ID and is used by other scloud commands to identify which
Serverpod Cloud project to use. This file can be safely committed to version control as it only
contains the project identifier, not sensitive credentials.

Usage: scloud project link <project> [--dart-version=<dart-version>]

Options:
-h, --help            Print this usage information.
{0}, -p, --project    The ID of the project. Can be passed as the first argument.
                      (mandatory)
--dart-version        Overrides the Dart SDK version to use for building the project.
                      env "SERVERPOD_CLOUD_DEPLOY_DART_VERSION"

Run "scloud help" to see global options.


See the full documentation at: https://docs.serverpod.dev/cloud/reference/cli/commands/project


```

#### `user`

```console
Manage Serverpod Cloud project users.

Usage: scloud project user <subcommand> [arguments]

Options:
-h, --help    Print this usage information.

Available subcommands:
  invite   Invite a user to a Serverpod Cloud project.
  list     List users in a Serverpod Cloud project.
  revoke   Revoke a user from a Serverpod Cloud project.

Run "scloud help" to see global options.


See the full documentation at: https://docs.serverpod.dev/cloud/reference/cli/commands/project


```
