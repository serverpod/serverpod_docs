## Usage

```console
Creates a new Serverpod project, specify project name (must be lowercase with no special characters).

Usage: serverpod create <name> [--force] [--template=<template>] [--[no-]database] [--[no-]redis] [--[no-]auth] [--[no-]webapp] [--[no-]website] [--ide=<ide>]... [--org=<org>]

Options:
-h, --help         Print this usage information.
-f, --force        Create the project even if there are issues that prevent it from running out of the box.
                   (defaults to "false")
--[no-]database    Include a database in the project.
--[no-]redis       Include Redis caching in the project.
--[no-]auth        Include authentication in the project. Requires a database.
--[no-]webapp      Configure the server to host a Flutter web app.
--[no-]website     Configure the server to host a website.
--ide              Configure agent skills and MCP servers for one or more IDEs. Use "none" to disable all IDE configuration.
                   [none]         Do not configure agent skills or MCP servers
                   [antigravity]  Configure agent skills and MCP for Antigravity
                   [codex]        Configure agent skills and MCP for Codex
                   [claude]       Configure agent skills and MCP for Claude (default)
                   [cursor]       Configure agent skills and MCP for Cursor (default)
                   [opencode]     Configure agent skills and MCP for OpenCode
                   [vscode]       Configure agent skills and MCP for VS Code (default)
{0}, -n, --name    The name of the project to create.
                   Can also be specified as the first argument.
                   (mandatory)
--org              The organization identifier in reverse-domain notation for the Flutter app, e.g. com.example. Passed to `flutter create --org`. Defaults to space.serverpod.

Project Template
-t, --template     Template to use when creating a new project
                   [fullstack]  Fullstack project including a server and a companion Flutter app (default)
                   [server]     Server project with standard features including database
                   [module]     Serverpod Module project

Run "serverpod help" to see global options.
```

