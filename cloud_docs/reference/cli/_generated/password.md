## Usage

```console
Manage Serverpod Cloud passwords.

The passwords are automatically prefixed with SERVERPOD_PASSWORD_ and will be injected as
environment variables.
Passwords defined by this command can be accessed with the getPassword function.

If you need to set a secret without the SERVERPOD_PASSWORD_ prefix, you can do so by using `scloud
variable set --secret`.


Usage: scloud password <subcommand> [arguments]

Options:
-h, --help    Print this usage information.

Available subcommands:
  list    List all passwords, both user-set and platform-managed.
  set     Set a password.
  unset   Unset a password, can only unset user-set passwords.

Run "scloud help" to see global options.


See the full documentation at: https://docs.serverpod.dev/cloud/reference/cli/commands/password


```

### Sub commands

#### `list`

```console
List all passwords, both user-set and platform-managed.

  Passwords are grouped by category:
  - Custom: User-defined passwords that are not part of the platform.
  - Services: Passwords for services like databases, insights, etc.
  - Auth: Passwords for authentication like JWT and email for package serverpod_auth_idp_server, and
  the Serverpod Cloud email service.
  - Legacy Auth: Passwords for the legacy authentication module.


Usage: scloud password list --project=<project>

Options:
-h, --help       Print this usage information.
-p, --project    The ID of the project.
                 Can be omitted for existing projects that are linked (see the "project link"
                 command) or if a global project context is set (see the "settings set
                 projectContext" command).
                 env "SERVERPOD_CLOUD_PROJECT_ID"
                 key "scloud:/project/projectId"
                 key "settings:/project_context"
                 (mandatory)

Run "scloud help" to see global options.


See the full documentation at: https://docs.serverpod.dev/cloud/reference/cli/commands/password


```

#### `set`

```console
Set a password.

  Setting a platform-managed password will override the existing password.
  The original password will not be lost and can be activated again by unsetting the password.


Usage: scloud password set <name> (<value> | --from-file=<from-file>) --project=<project>

Options:
-h, --help       Print this usage information.
-p, --project    The ID of the project.
                 Can be omitted for existing projects that are linked (see the "project link"
                 command) or if a global project context is set (see the "settings set
                 projectContext" command).
                 env "SERVERPOD_CLOUD_PROJECT_ID"
                 key "scloud:/project/projectId"
                 key "settings:/project_context"
                 (mandatory)
{0}, --name      The name of the password (without SERVERPOD_PASSWORD_ prefix). Can be passed as the
                 first argument.
                 (mandatory)

Value
{1}, --value     The value of the password. Can be passed as the second argument.
--from-file      The name of the file with the password value.

Run "scloud help" to see global options.


See the full documentation at: https://docs.serverpod.dev/cloud/reference/cli/commands/password


```

#### `unset`

```console
Unset a password, can only unset user-set passwords.

Usage: scloud password unset <name> --project=<project>

Options:
-h, --help       Print this usage information.
-p, --project    The ID of the project.
                 Can be omitted for existing projects that are linked (see the "project link"
                 command) or if a global project context is set (see the "settings set
                 projectContext" command).
                 env "SERVERPOD_CLOUD_PROJECT_ID"
                 key "scloud:/project/projectId"
                 key "settings:/project_context"
                 (mandatory)
{0}, --name      The name of the password (without SERVERPOD_PASSWORD_ prefix). Can be passed as the
                 first argument.
                 (mandatory)

Run "scloud help" to see global options.


See the full documentation at: https://docs.serverpod.dev/cloud/reference/cli/commands/password


```
