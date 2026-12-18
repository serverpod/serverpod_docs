---
sidebar_label: Introduction
description: The Serverpod Cloud CLI (scloud) reference. Every command, with the global options and environment variables that apply across all of them.
sidebar_position: 1
---

# Introduction to the scloud CLI

The Serverpod Cloud CLI (`scloud`) creates, manages, and deploys your Serverpod projects on Cloud. This reference covers every command, option, and flag.

Every command also runs through the Serverpod CLI as `serverpod cloud <command>`, which is the form the rest of the Cloud docs use. See [`serverpod cloud`](/concepts/cli/commands/cloud).

## Install and authenticate

Before running any command:

- Set up the CLI, either through the Serverpod CLI or as `scloud` on its own. See [Set up the Cloud CLI](/cloud/getting-started/installation).
- Authenticate with `scloud auth login` interactively, or pass a personal access token in non-interactive contexts like CI pipelines. See [Personal access tokens](/cloud/concepts/personal-access-tokens).

## Command syntax

Every `scloud` invocation follows the same shape:

```text
scloud [global options] <command> [<subcommand>] [arguments] [options]
```

Global options can appear anywhere on the line, so `scloud --token foo deploy` and `scloud deploy --token foo` are equivalent. When you run a command from a project directory containing `scloud.yaml`, the project ID is picked up automatically. From anywhere else, pass `-p <project-id>`.

## Global options

A small set of options applies to every command. They cover authentication (`--token`), output verbosity (`-q` / `--quiet`, `-v` / `--verbose`), analytics (`-a` / `--analytics`), and whether confirmation prompts are accepted (`--yes`). Project selection (`-p` / `--project`) is an option on the commands that act on a project. The full list, including timeouts and config-file overrides, lives on the [Global options](/cloud/reference/cli/global_options) page.

## Environment variables

Most global options have an environment-variable equivalent so workflows and CI don't need flags everywhere. The two you'll reach for most often:

- **Authentication in CI:** `SERVERPOD_CLOUD_TOKEN` (equivalent to `--token`).
- **Project selection:** `SERVERPOD_CLOUD_PROJECT_ID` (equivalent to `-p`).

The full list is on the [CLI environment variables](/cloud/reference/cli/env_vars) page.

## Where the concepts live

Command pages describe *what* a command does. For the *why* and *when*, the concept pages are the home:

- **Deploying, validating, and rolling back:** [Deployments](/cloud/concepts/deployments).
- **Pre- and post-deploy automation:** [Deployment hooks](/cloud/concepts/deployment-hooks).
- **Runtime and build logs:** [Logs](/cloud/concepts/logs).
- **Default and custom domains:** [Custom domains](/cloud/concepts/custom-domains).
- **Managed PostgreSQL:** [Database](/cloud/concepts/database).
- **Sensitive values and runtime config:** [Passwords, secrets, and environment variables](/cloud/concepts/passwords-secrets-env-vars).
- **CI and headless authentication:** [Personal access tokens](/cloud/concepts/personal-access-tokens).

## How this reference is organized

Each command page combines a hand-written introduction with auto-generated subcommand and option listings drawn from `scloud --help`. The sidebar lists commands alphabetically. Use the search box for fast lookup by flag or argument name.
