---
sidebar_position: 1
slug: /concepts/deployments
title: Deployments
description: A deploy ships your Serverpod app to Serverpod Cloud, and a restart applies new passwords and variables without uploading code.
---

# Deployments

When you ship a code change to Serverpod Cloud, `serverpod cloud deploy` builds and rolls out a new version of your server. Cloud switches traffic automatically to the latest successful deploy, keeping the previous one live if a build fails.

## Deploy your app

:::info
If this is the first time you're deploying this project to Cloud, follow [Deploy your first app](/cloud/getting-started/launch) first. It walks through `serverpod cloud launch`, which creates the project before the first deploy.
:::

Deploy your project to Cloud:

```bash
serverpod cloud deploy
```

The command also takes these flags:

- `-v` (`--verbose`): Shows detailed output.
- `--dart-version`: Overrides the Dart SDK used at build time.
- `--concurrency=<N>`: Sets how many files are zipped in parallel during packaging (default `5`).

The CLI packages your project, uploads it, and waits for the new version to go live. Once the deployment is live, your project is reachable at its default URLs:

- **Web:** `https://<project-id>.serverpod.space/`
- **API:** `https://<project-id>.api.serverpod.space/`
- **Insights:** `https://<project-id>.insights.serverpod.space/`

To use your own URL instead, see [Custom domains](/cloud/concepts/custom-domains).

:::note
Your web content is served through a [CDN](/cloud/concepts/cdn). Each successful deploy clears its cached copies, so the new version is served without waiting for the old copies to expire.
:::

To regenerate code or run other tasks before each deploy, configure a pre-deploy hook. See [Deployment hooks](/cloud/concepts/deployment-hooks).

## Check deployment status

Watch the latest deployment as it runs:

```bash
serverpod cloud status deployment show
```

The command tracks the deployment through its three lifecycle stages and updates each line as it progresses. When complete:

```text
Tracking my-app deployment 4583d0a1-3d0a-400e-a9a5-9880da6abc94
(Press Ctrl+C to exit)

Upload successful.
Cloud build successful.
Rollout successful. 🚀
```

The three stages are **Upload** (your project package reaches Cloud), **Cloud build** (Cloud builds the container), and **Rollout** (Cloud prepares the infrastructure and the new version starts serving requests).

List recent deployments:

```bash
serverpod cloud status deployment list
```

The list shows deploy IDs alongside status and timestamps:

```text
# | Project | Deploy Id                            | Status  | Started (local)     | Finished (local)    | Info
--+---------+--------------------------------------+---------+---------------------+---------------------+-----------------------------------
0 | my-app  | 4583d0a1-3d0a-400e-a9a5-9880da6abc94 | SUCCESS | 2026-06-03 13:41:21 | 2026-06-03 13:46:08 |
1 | my-app  | 73e66b41-64fc-4920-b6ef-4918cc6ceca1 | FAILURE | 2026-06-02 15:19:37 | 2026-06-02 15:20:34 | User build FAILURE - see build log
```

Inspect a specific deployment by its ID:

```bash
serverpod cloud status deployment show <deployment-id>
```

Stream the build log for a deployment that failed during the build stage:

```bash
serverpod cloud build log
```

## Restart your server

Your server reads its passwords, secrets, and variables when it starts, so a changed value takes effect after the next deploy or restart. A restart runs the live build again with the latest values, without packaging or uploading your project.

In the console, select **Restart** on the project's **Deployments** tab. From the terminal, run:

```bash
serverpod cloud deploy --redeploy
```

The restart shows up as its own entry on the **Deployments** tab and in [`serverpod cloud status deployment list`](#check-deployment-status), and your changes take effect once it finishes.

A restart reuses the live build, so it needs a project that has been deployed, and it doesn't include code changes. For those, run a full `serverpod cloud deploy`. A restart also doesn't run your [deployment hooks](/cloud/concepts/deployment-hooks).

## Validate before deploying

A wet run performs every step except the deployment itself, leaving the running app untouched:

```bash
serverpod cloud deploy --wet-run
```

Preview the file tree that will be uploaded, with ignored files marked:

```bash
serverpod cloud deploy --show-files
```

Combine the two flags to inspect what will be uploaded without deploying:

```bash
serverpod cloud deploy --wet-run --show-files
```

Save the package to a local zip (useful for CI inspection or air-gapped environments):

```bash
serverpod cloud deploy --output deployment.zip --wet-run
```

## What a deploy uploads

By default, a deploy uploads your server project and any packages from its [Dart workspace](https://dart.dev/tools/pub/workspaces) that it depends on, along with the workspace's root `pubspec.yaml` and `pubspec.lock`. It leaves out hidden files and folders, whose names start with `.`, and anything your `.gitignore` files exclude. Because `.gitignore` also controls what Git ignores, you can use a `.scloudignore` file to change only what a deploy uploads.

### Configure what's included

The `.scloudignore` file complements or overrides rules in the `.gitignore` file for deployment. Its syntax mirrors `.gitignore` and can be used to both exclude and include files.

When you launch or link a project, the CLI creates a default `.scloudignore` in your server project's folder if the folder doesn't have one. In a Dart workspace, it also creates one in the workspace root. In your server project, the default file leaves out your passwords and config files, which Serverpod Cloud manages for you.

To upload a file that a `.gitignore` excludes, add a `!` pattern for it to a `.scloudignore` in the same folder as that `.gitignore`, or in a folder below it. For files in your server project, that's usually the server project's `.scloudignore`.

Here's an example `.scloudignore` for your server project:

```text title="my_project_server/.scloudignore"
# Exclude a specific file
/specific_file.txt

# Exclude all log files
*.log

# Exclude a directory and its contents
/large_dir/

# Include generated code, even if ignored by .gitignore
!lib/src/generated/
```

Verify your ignore patterns:

```bash
serverpod cloud deploy --wet-run --show-files
```

The Serverpod Cloud CLI may generate intermediate files under `.scloud/` directories. In a Dart workspace, the CLI adds this pattern to the workspace root's `.gitignore` for you. In any other project, add it yourself so the files stay out of version control:

```text title=".gitignore"
# scloud deployment generated files should not be committed to git
**/.scloud/
```

## Troubleshooting

**Build failure.** Stream the build log and look for lines beginning with `ERROR:` or `FAILED:`:

```bash
serverpod cloud build log
```

Common causes are missing dependencies in `pubspec.yaml` or compile errors in your code.

**Package resolution failure.** Update your `pubspec.yaml` (run `dart pub get` locally to verify), then redeploy.

For a step-by-step walkthrough, see [Recover from a failed deploy](/cloud/guides/recover-from-a-failed-deploy).

## Related

- [Deployment hooks](/cloud/concepts/deployment-hooks) for pre- and post-deploy automation.
- [Private dependencies](/cloud/reference/private-dependencies) for private package access during the build.
- [Ship non-Dart files with your server](/cloud/guides/ship-non-dart-files) for shipping static assets like configuration and templates.
- [Deploy from CI with GitHub Actions](/cloud/guides/deploy-from-ci-with-github-actions) for shipping every push.
- [Content delivery and caching](/cloud/concepts/cdn) for how the CDN caches your web content and clears it on every deploy.
- [Scale to zero](/cloud/concepts/scale-to-zero) for how an idle project stops its server and starts it again on the next request.
