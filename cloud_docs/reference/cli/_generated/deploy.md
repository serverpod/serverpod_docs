## Usage

```console
Deploy a Serverpod project to the cloud.

Usage: scloud deploy <project> [--concurrency=<integer>] [--wet-run] [--show-files] [--restart]
       [--output=<output>] [--[no-]await] [--dart-version=<dart-version>]

Options:
-h, --help            Print this usage information.
{0}, -p, --project    The ID of the project. Can be passed as the first argument.
                      Can be omitted for existing projects that are linked (see the "project link"
                      command).
                      env "SERVERPOD_CLOUD_PROJECT_ID"
                      key "scloud:/project/projectId"
                      (mandatory)
-c, --concurrency     Number of concurrent files processed when zipping the project.
                      integer
                      values: [1 - ] (defaults to "5")
--wet-run             Perform every step except the deployment, leaving the hosted application
                      untouched. Local files may still be modified.
                      (defaults to "false")
--show-files          Display the file tree that will be uploaded.
                      (defaults to "false")
--restart             Restart the currently running build with the latest variables and secrets.
                      Skips zipping and uploading the project.
                      (defaults to "false")
-o, --output          Save the deployment zip file to the specified path. Must end with .zip
--[no-]await          Await the deployment to finish while showing status progression.
                      (defaults to "true")
--dart-version        Overrides the Dart SDK version to use for building the project.
                      env "SERVERPOD_CLOUD_DEPLOY_DART_VERSION"

Run "scloud help" to see global options.



Examples

  Deploy your project to the cloud

    $ scloud deploy

  Preview the file tree that will be uploaded

    $ scloud deploy --show-files

  The output shows files that will be included in the deployment, as well as files that are ignored
  (marked with "(ignored)").

  This is useful for verifying that your .gitignore and .scloudignore files are working as expected.
  You can combine it with --wet-run to preview the file tree without actually deploying:

    $ scloud deploy --wet-run --show-files

  Save the deployment zip file locally

    $ scloud deploy --output deployment.zip --wet-run

  Save the deployment zip and still upload it (unless --wet-run is set)

    $ scloud deploy --output deployment.zip

  Restart the currently running build with the latest variables and secrets

    $ scloud deploy --restart


See the full documentation at: https://docs.serverpod.dev/cloud/reference/cli/commands/deploy


```

