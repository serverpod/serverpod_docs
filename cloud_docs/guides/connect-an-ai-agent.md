---
sidebar_position: 6
sidebar_label: Connect an AI agent
description: Connect an AI coding agent to the Serverpod Cloud MCP server so it can check your project's status, failed deploys, server logs, and app builds.
---

# Connect an AI agent to your project

Connect an AI coding agent, such as Claude Code, Cursor, or Grok Build, to the Serverpod Cloud MCP server, so that it can look up your projects while it helps you. The agent can check whether your server is up, find out why a deploy or an app build failed, and read your server logs. It can't change anything. Setup takes about five minutes.

[MCP](https://modelcontextprotocol.io) (Model Context Protocol) is the standard that AI agents use to call external tools. The Serverpod Cloud MCP server reads your deployed projects. It's separate from the MCP server that `serverpod start` runs for local development.

## Before you start

- A Serverpod Cloud project. See [Deploy your first app](/cloud/getting-started/launch).
- The Serverpod Cloud CLI set up and authenticated. See [Set up the Cloud CLI](/cloud/getting-started/installation).
- An AI agent that can connect to a remote MCP server and send a custom request header.

## Create an access token

The agent signs in to the MCP server with a [personal access token](/cloud/concepts/personal-access-tokens). Create a token for the agent alone, so that you can revoke it later without signing out your other tools:

```bash
serverpod cloud auth create-token
```

Copy the token from the output. The CLI shows it only once.

:::warning

The token gives full access to your account, not only the read access of the MCP server. Anyone who has it can deploy to and delete your projects with the Cloud CLI. Don't commit it to your repository.

:::

By default, the token expires after 30 days without use. See [Token expiration](/cloud/concepts/personal-access-tokens#token-expiration) to change that.

## Add the server to your agent

Every agent needs the same three settings:

| Setting | Value |
| --- | --- |
| URL | `https://mcp.serverpod.dev/mcp` |
| Transport | Streamable HTTP |
| Request header | `Authorization: Bearer <your-token>` |

### Claude Code

Run this command in your project folder, with your token in place of `<your-token>`:

```bash
claude mcp add --transport http serverpod-cloud https://mcp.serverpod.dev/mcp \
  --header "Authorization: Bearer <your-token>"
```

The server is then available when you run Claude Code in that folder. Add `--scope user` to make it available in all your projects.

### Grok Build or Cursor

Add the server to `~/.cursor/mcp.json` in your home directory, with your token in place of `<your-token>`. Create the file if it isn't there:

```json title="~/.cursor/mcp.json"
{
  "mcpServers": {
    "serverpod-cloud": {
      "url": "https://mcp.serverpod.dev/mcp",
      "headers": {
        "Authorization": "Bearer <your-token>"
      }
    }
  }
}
```

That file keeps the token out of your repository and makes the server available in every project. If it already lists other servers, add the `serverpod-cloud` entry inside `mcpServers` and leave the rest in place.

If your project already has a `.cursor/mcp.json` for local development, leave that file unchanged. The editor merges it with the file in your home directory.

Save the file and restart the editor. Open **Customize** in the sidebar, click **MCPs**, and turn on `serverpod-cloud`. The Grok terminal reads this file as well. See [MCP in the Agents Window](https://docs.grok.com/build/agents-window/mcp) for how the editor loads it.

### Another agent

Enter the three settings where the agent configures remote MCP servers. Its documentation has the exact format.

The server has no OAuth sign-in and doesn't accept requests from web pages. An agent that runs in a browser, or one that can only sign in with OAuth, can't connect.

## Verify the connection

Ask your agent:

```text
List my Serverpod Cloud projects.
```

The agent calls the `list_projects` tool and answers with your projects and their status. In Claude Code, you can also run `/mcp` to see whether `serverpod-cloud` is connected. In Grok Build or Cursor, open **Customize**, click **MCPs**, and check that `serverpod-cloud` is on.

## Ask about your project

Ask in your own words. The agent picks the tools. For example:

```text
Is my-app up, and which version is it serving?
Why did my last deploy fail?
Show the errors in the server logs of my-app from the last hour.
Why did the iOS build fail?
```

If you have more than one project, name the project ID in your question. Run `serverpod cloud project list` to see your project IDs.

## Review what the agent can read

The server offers these tools:

| Tool | What it returns |
| --- | --- |
| `list_projects` | Your projects, with the plan and status of each and the time of the last deploy attempt |
| `get_project_status` | Whether the server is up, its replicas, the serving and incoming versions, the domains with their DNS status, and the database |
| `get_project_config` | The environment variables with their values, the names of the passwords and secrets, and the compute settings |
| `list_deployments` | The deploy attempts, newest first, with what was deployed, when, and by whom |
| `diagnose_deployment` | Why a deploy attempt failed, with its stages, the stage that failed, and the lines of the build log that explain a failed build |
| `get_logs` | The most recent server log records, optionally within a time window, filtered by severity and text |
| `list_app_builds` | The iOS and Android app builds |
| `diagnose_app_build` | Why an app build failed, with its steps and the end of the log of the step that failed |

Keep these limits in mind:

- **The agent sees the values of your environment variables.** It sees only the names of your passwords and secrets, never their values. Store sensitive values as [passwords or secrets](/cloud/concepts/passwords-secrets-env-vars).
- **Every tool only reads.** To deploy or to change a setting, use the Cloud CLI or the console.
- **Log fetches are limited.** You can run one log fetch at a time and five a minute, and one fetch returns at most 300 records. The build log that `diagnose_deployment` reads counts as a log fetch.

## Remove the agent's access

Remove the server from your agent. In Claude Code:

```bash
claude mcp remove serverpod-cloud
```

In Grok Build or Cursor, delete the `serverpod-cloud` entry from `~/.cursor/mcp.json` and restart the editor.

Then revoke the token. Find its ID with `serverpod cloud auth list`:

```bash
serverpod cloud auth logout --token-id <token-id>
```

## Troubleshooting

### Why can't the agent connect, or why does it get a 401 response?

The MCP server didn't accept the token. The token is mistyped, revoked, or expired, or the header isn't `Authorization: Bearer <your-token>`. Run `serverpod cloud auth list` to check that the token is still listed. If it isn't, create a new token and add the server to your agent again.

### Why does the agent say that I have more than one project?

A tool that reads one project needs the project ID when your account has several projects. Name the project in your question.

### Why does the agent say that there are too many log fetches?

The agent reached the limit of log fetches. Wait a minute, then ask for a narrower time window, such as the ten minutes around a failed deploy.

## Related

- [Personal access tokens](/cloud/concepts/personal-access-tokens) to create, list, and revoke tokens.
- [Recover from a failed deploy](/cloud/guides/recover-from-a-failed-deploy) to diagnose a failed deploy yourself with the Cloud CLI.
- [Logs](/cloud/concepts/logs) for the build log and the server logs that the tools read.
- [App publishing](/cloud/concepts/app-publishing) for the iOS and Android builds that the tools list.
