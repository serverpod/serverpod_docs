# scloud settings

`scloud settings` manages local CLI preferences stored on your machine. The settings persist across commands and only affect this CLI installation. They don't change anything about your Cloud projects.

Two settings are stored:

- `analytics` toggles whether the CLI sends analytics.
- `projectContext` selects the project to use when a command does not get one from its arguments, from `SERVERPOD_CLOUD_PROJECT_ID`, or from `scloud.yaml`.
