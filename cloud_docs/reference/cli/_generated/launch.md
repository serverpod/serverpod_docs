## Usage

```console
Common command to launch and deploy Serverpod Cloud projects.

If there already is a Serverpod Cloud project near the current directory
it will redeploy the project (upload, build, and rollout in the cloud).

Otherwise it will guide you through setting up a new Serverpod Cloud project.


Usage: scloud launch [--project=<project>] [--[no-]pre-deploy-scripts]
       [--dart-version=<dart-version>] [--[no-]utc] [--concurrency=<integer>] [--wet-run]
       [--show-files] [--output=<output>] [--[no-]await]

Options:
-h, --help                   Print this usage information.
-p, --project                The ID of the project.
                             env "SERVERPOD_CLOUD_PROJECT_ID"
                             key "scloud:/project/projectId"
--[no-]pre-deploy-scripts    Set up pre-deploy scripts.
                             (defaults to "true")
--dart-version               Overrides the Dart SDK version to use for building the project.
                             env "SERVERPOD_CLOUD_DEPLOY_DART_VERSION"
-u, --[no-]utc               Display timestamps in UTC timezone instead of local. Set
                             SERVERPOD_CLOUD_DISPLAY_UTC=true to make UTC the default for all
                             commands.
                             env "SERVERPOD_CLOUD_DISPLAY_UTC"
                             (defaults to "false")

Deployment options
-c, --concurrency            Number of concurrent files processed when zipping the project.
                             integer
                             values: [1 - ] (defaults to "5")
--wet-run                    Perform every step except the deployment, leaving the hosted
                             application untouched. Local files and the cloud project setup may
                             still be modified.
                             (defaults to "false")
--show-files                 Display the file tree that will be uploaded.
                             (defaults to "false")
-o, --output                 Save the deployment zip file to the specified path. Must end with .zip
--[no-]await                 Await the deployment to finish while showing status progression.
                             (defaults to "true")

Run "scloud help" to see global options.


See the full documentation at: https://docs.serverpod.dev/cloud/reference/cli/commands/launch


```

