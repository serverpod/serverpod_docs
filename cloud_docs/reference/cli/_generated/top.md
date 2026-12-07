## Usage

```console
Show a live overview of a project.

The overview shows the status, the CPU and memory of the podlets, the
traffic, the database, the latest deployments and the logs of the project,
and keeps them up to date until you quit.


Usage: scloud top --project=<project> [--[no-]utc] [--interval=<integer[us|ms|s|m|h|d]>]

Options:
-h, --help        Print this usage information.
-p, --project     The ID of the project.
                  Can be omitted for existing projects that are linked (see the "project link"
                  command) or if a global project context is set (see the "settings set
                  projectContext" command).
                  env "SERVERPOD_CLOUD_PROJECT_ID"
                  key "scloud:/project/projectId"
                  key "settings:/project_context"
                  (mandatory)
-u, --[no-]utc    Display timestamps in UTC timezone instead of local. Set
                  SERVERPOD_CLOUD_DISPLAY_UTC=true to make UTC the default for all commands.
                  env "SERVERPOD_CLOUD_DISPLAY_UTC"
                  (defaults to "false")
--interval        How often the status and deployments refresh.
                  integer[us|ms|s|m|h|d]
                  values: [1s - ] (defaults to "5s")

Run "scloud help" to see global options.



Examples

  Show the live overview of the project.

    $ scloud top


  Show the live overview of a specific project.

    $ scloud top --project my-project


  Refresh the status every 30 seconds.

    $ scloud top --interval 30s


See the full documentation at: https://docs.serverpod.dev/cloud/reference/cli/commands/top


```

