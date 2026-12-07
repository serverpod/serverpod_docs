## Usage

```console
Manage your Serverpod Cloud projects

Usage: scloud [global-options] <command> [arguments]

Global options:
-h, --help                 Print this usage information.
-q, --quiet                Suppress all cli output. Is overridden by  -v, --verbose.
                           (defaults to "false")
-v, --verbose              Prints additional information useful for development. Overrides --q,
                           --quiet.
                           (defaults to "false")
-a, --[no-]analytics       Toggles if analytics data is sent.
                           env "SERVERPOD_CLOUD_COMMAND_ANALYTICS"
--version                  Prints the version of the Serverpod Cloud CLI.
--token                    The authentication token to use for the current command.
                           env "SERVERPOD_CLOUD_TOKEN"
-d, --project-dir          The path to the Serverpod Cloud project server directory.
                           env "SERVERPOD_CLOUD_PROJECT_DIR"
--project-config-file      The path to the Serverpod Cloud project configuration file (defaults to
                           <server-package>/scloud.yaml)
                           env "SERVERPOD_CLOUD_PROJECT_CONFIG_FILE"
--timeout                  The timeout for connections to the Serverpod Cloud API, and for an upload
                           that makes no progress.
                           env "SERVERPOD_CLOUD_CONNECTION_TIMEOUT"
                           (defaults to "1m")
                           integer[us|ms|s|m|h|d]
--yes                      Automatically accept confirmation prompts.
                           (defaults to "false")
--non-interactive          Never wait for user input, fail with an error instead. For use in
                           non-interactive environments such as CI. Combine with --yes to accept
                           confirmation prompts.
                           (defaults to "false")
--format                   Selects the command output format.
                           env "SERVERPOD_CLOUD_FORMAT"
                           values: [text (default), csv, json, yaml]
--[no-]auto-cli-upgrade    Automatically update the CLI when a newer version is available.
                           (defaults to "true")

Available commands:
  completion   Generate a shell completion script.
  settings     Manage local CLI user settings.
  version      Prints the version of the Serverpod Cloud CLI.

Getting started
  launch       Common command to launch and deploy Serverpod Cloud projects.

Management
  auth         Manage user authentication.
  me           Show information about the current user.
  project      Manage Serverpod Cloud projects.

Mission Control
  app          Publish and follow the apps of a Serverpod project.
  build        View build logs and manage build secrets.
  db           Manage Serverpod Cloud DBs.
  deploy       Deploy a Serverpod project to the cloud.
  domain       Bring your own domain to Serverpod Cloud.
  log          Fetch Serverpod Cloud logs.
  password     Manage Serverpod Cloud passwords.
  status       Show project and deployment status.
  storage      Manage file storage for a project.
  top          Show a live overview of a project.
  variable     Manage Serverpod Cloud environment variables and secrets for a project.

Run "scloud help <command>" for more information about a command.

See the full documentation at: https://docs.serverpod.dev/cloud

```

