---
sidebar_position: 1
sidebar_label: Use Redis for PubSub and caching
description: Configure a third-party Redis service like Upstash for distributed caching and PubSub across multiple Serverpod Cloud server instances.
---

# Use Redis for PubSub and caching

Serverpod Cloud does not provide Redis. You can use a third-party Redis service and point your Serverpod app at it. This guide uses [Upstash](https://upstash.com) as an example. Other Redis-compatible providers that support TLS and password auth work with the same configuration pattern.

Serverpod uses Redis for **distributed caching** and **PubSub** when running across multiple servers. The connection is configured via environment variables and a password.

## Before you start

- The Serverpod Cloud CLI set up and authenticated. See [Set up the Cloud CLI](/cloud/getting-started/installation).
- A Serverpod Cloud project already deployed (or ready to deploy).

## Create a Redis database on Upstash

1. Sign up or log in at [Upstash](https://console.upstash.com/).
2. Click **Create Database**.
3. Give the database a name and choose **Primary Region**. For Serverpod Cloud, the closest option is `EU-CENTRAL-1` (Frankfurt).
4. Choose a plan and create the database.
5. On the database page, open **REST API** or **Connect to your database** and note:
   - **Endpoint** (host)
   - **Port**
   - **Password** (copy it now, because some views don't show it in full again)

Upstash enables TLS for all databases and does not allow disabling it, so you will set `SERVERPOD_REDIS_REQUIRE_SSL` to `true` below.

## Set the Redis password in Serverpod Cloud

Serverpod expects the Redis password under the built-in key `redis`. Set it with the Serverpod Cloud CLI:

```bash
serverpod cloud password set redis "YOUR_UPSTASH_PASSWORD"
```

Use the exact password from the Upstash database page.

## Set Redis connection variables

Configure host, port, enable Redis, and require SSL using environment variables:

```bash
serverpod cloud variable set SERVERPOD_REDIS_HOST "YOUR_UPSTASH_ENDPOINT"
serverpod cloud variable set SERVERPOD_REDIS_PORT "YOUR_UPSTASH_PORT"
serverpod cloud variable set SERVERPOD_REDIS_ENABLED "true"
serverpod cloud variable set SERVERPOD_REDIS_REQUIRE_SSL "true"
```

Replace `YOUR_UPSTASH_ENDPOINT` with the Upstash endpoint (host only, no `rediss://` or port). Replace `YOUR_UPSTASH_PORT` with the port number as a string (most likely `6380` for Upstash).

:::note

If your Redis provider uses a username (e.g. ACL), you can set:

```bash
serverpod cloud variable set SERVERPOD_REDIS_USER "default"
```

:::

## Restart your server

Passwords and variables take effect when your server starts. Restart your server so it uses the new Redis config:

```bash
serverpod cloud deploy --redeploy
```

If you haven't deployed the project yet, run `serverpod cloud deploy` instead. Once your server is running, it uses Upstash for Redis-backed caching and PubSub.

## Related

- [Redis](/concepts/operations/redis) for enabling Redis, the password, and connecting a GUI.
- [Serverpod configuration](/concepts/server-fundamentals/configuration) for Redis options and environment variables.
- [Serverpod caching](/concepts/endpoints-and-apis/caching) for local and Redis-backed caches.
- [Upstash: Connect your client](https://upstash.com/docs/redis/howto/connectclient) for connection details and TLS.
- [Passwords, secrets, and environment variables](/cloud/concepts/passwords-secrets-env-vars) for how Serverpod Cloud injects passwords and variables.
