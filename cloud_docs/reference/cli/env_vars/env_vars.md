---
title: CLI environment variables
sidebar_position: 1
---

The `scloud` command supports a number of environment variables, many of which
override the default behavior and / or can be used in place of specifying the
values on the command line.

| Name                                         | In lieu of option        | Example value           | Description                                                                                           |
| -------------------------------------------- | ------------------------ | ----------------------- | ----------------------------------------------------------------------------------------------------- |
| `SERVERPOD_CLOUD_PROJECT_ID`                 | `-p` / `--project`       | `my-project-id`         | The ID of the project.                                                                                |
| `SERVERPOD_CLOUD_DISPLAY_UTC`                | `-u` / `--utc`           | `true` or `false`       | Display timestamps in UTC timezone instead of local.                                                  |
| `SERVERPOD_CLOUD_COMMAND_ANALYTICS`          | `-a` / `--analytics`     | `true` or `false`       | Toggles if analytics data is sent.                                                                    |
| `SERVERPOD_CLOUD_TOKEN`                      | `--token`                | `your-auth-token-here`  | The authentication token to use for the current command.                                              |
| `SERVERPOD_CLOUD_DIR`                        | `--config-dir`           | `/path/to/config/dir`   | Override the directory path where Serverpod Cloud cache/authentication files are stored.              |
| `SERVERPOD_CLOUD_PROJECT_DIR`                | `-d` / `--project-dir`   | `/path/to/your/project` | The path to the directory containing `scloud.yaml` (typically your project root or server directory). |
| `SERVERPOD_CLOUD_PROJECT_CONFIG_FILE`        | `--project-config-file`  | `/path/to/scloud.yaml`  | The path to the Serverpod Cloud project configuration file.                                           |
| `SERVERPOD_CLOUD_CONNECTION_TIMEOUT`         | `--timeout`              | `1m`                    | The timeout for connections to the Serverpod Cloud API, and for an upload that makes no progress (defaults to 1 minute). |
| `SERVERPOD_CLOUD_FORMAT`                     | `--format`               | `json`                  | The command output format. Values are `text` (default), `csv`, `json`, and `yaml`.                    |
| `SERVERPOD_CLOUD_DEPLOY_DART_VERSION`        | `--dart-version`         | `3.10.0`                | The Dart SDK version used to build the project, for `deploy`, `launch`, and `project link`.           |
| `SERVERPOD_CLOUD_APP_FLUTTER_VERSION`        | `--flutter-version`      | `3.32.0`                | The Flutter release used by `app publish` and `app doctor`.                                           |
| `SERVERPOD_CLOUD_APP_ANDROID_PACKAGE_NAME`   | `--android-package-name` | `com.example.app`       | The Android package name for `app setup`. Replaces the name the app declares, without a prompt.       |
| `SERVERPOD_CLOUD_APP_IOS_BUNDLE_ID`          | `--ios-bundle-id`        | `com.example.app`       | The iOS bundle ID for `app setup`. Replaces the ID the app declares, without a prompt.                |
