---
slug: /framework
sidebar_position: -1
sidebar_label: Introduction
sidebar_class_name: sidebar-introduction-icon
hide_table_of_contents: true
description: Serverpod is an open-source full-stack framework for Flutter, with type-safe APIs, a database, authentication, streaming endpoints, and deployment built in.
---

# Serverpod Framework

<div className="doc-start">

An open-source full-stack framework for Flutter, built from the ground up for agentic coding. Define your data in YAML and call your server from Flutter through generated, type-safe code.

No REST contracts to maintain, no language switching, and no boilerplate code.

<div className="doc-cta">

[Quickstart](./04-get-started/02-quickstart.md)
[How Serverpod Works](./04-get-started/03-how-it-works.md)

</div>

No coding experience? Use [Serverpod App Studio](https://serverpod.dev/appstudio) instead.

</div>

<div className="doc-code">

```dart title="server / greeting_endpoint.dart"
class GreetingEndpoint extends Endpoint {
  Future<String> hello(
    Session session,
    String name,
  ) async {
    return 'Hello, $name';
  }
}
```

<p className="doc-code-step">Serverpod generates the client</p>

```dart title="flutter / main.dart"
final greeting =
    await client.greeting.hello('World');
print(greeting); // Hello, World
```

Endpoint methods on the server become typed methods in your app. Serverpod handles serialization, transport, and code generation.

</div>

<div className="doc-video">

<div style={{ position : 'relative', paddingBottom : '56.25%', height : '0' }}><iframe style={{ position : 'absolute', top : '0', left : '0', width : '100%', height : '100%' }} width="560" height="315" src="https://www.youtube-nocookie.com/embed/fQBlQUNxYWE" title="Serverpod 4: Full-stack hot reload for AI agents" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>

</div>

## Learn step by step

<div className="doc-cards doc-cards-guides">
<div className="doc-card">
<img src="/img/framework-intro/phone.webp" alt="" width="56" height="56" />
<div>

### [Build your first app](./05-build-your-first-app/01-creating-endpoints.md)

Build a complete Serverpod app, from your first endpoint to the database and deployment.

</div>
</div>
<div className="doc-card">
<img src="/img/framework-intro/growth.webp" alt="" width="56" height="56" />
<div>

### [Tutorials](./07-tutorials/01-fundamentals.md)

Walk through backend fundamentals, real-time communication, and AI integration.

</div>
</div>
</div>

## Explore the framework docs

<div className="doc-cards">
<div className="doc-card">
<img src="/img/framework-intro/server.png" alt="" width="56" height="56" />
<div>

### Endpoints and APIs

Write methods on the server and call them from Flutter as typed methods.

- [Endpoints](./06-concepts/02-endpoints-and-apis/01-working-with-endpoints.md)
- [Error handling](./06-concepts/02-endpoints-and-apis/03-error-handling-and-exceptions.md)
- [File uploads](./06-concepts/02-endpoints-and-apis/07-file-uploads.md)
- [Caching](./06-concepts/02-endpoints-and-apis/06-caching.md)

</div>
</div>
<div className="doc-card">
<img src="/img/framework-intro/database.webp" alt="" width="56" height="56" />
<div>

### Data and the database

Define models in YAML and query your database with a type-safe ORM.

- [Models](./06-concepts/03-data-and-the-database/01-models/01-working-with-models.md)
- [Database queries](./06-concepts/03-data-and-the-database/02-database/02-crud.md)
- [Migrations](./06-concepts/03-data-and-the-database/02-database/13-migrations.md)
- [Offline sync](./06-concepts/03-data-and-the-database/02-database/17-offline-sync/index.md)

</div>
</div>
<div className="doc-card">
<img src="/img/framework-intro/authentication.webp" alt="" width="56" height="56" />
<div>

### Authentication

Add sign-in with email, passkeys, or providers such as Google and Apple.

- [Email sign-in](./06-concepts/04-authentication/05-providers/02-email/01-setup.md)
- [Google sign-in](./06-concepts/04-authentication/05-providers/03-google/01-setup.md)
- [Sign-in screen](./06-concepts/04-authentication/07-ui-components.md)
- [Working with users](./06-concepts/04-authentication/04-working-with-users.md)

</div>
</div>
<div className="doc-card">
<img src="/img/framework-intro/streaming.webp" alt="" width="56" height="56" />
<div>

### Real-time and scheduling

Stream data in real time, and schedule tasks to run later.

- [Streaming](./06-concepts/02-endpoints-and-apis/04-streaming.md)
- [Server events](./06-concepts/02-endpoints-and-apis/05-server-events.md)
- [Future calls](./06-concepts/06-scheduling/02-future-calls.md)
- [Recurring tasks](./06-concepts/06-scheduling/03-recurring-tasks.md)

</div>
</div>
<div className="doc-card">
<img src="/img/framework-intro/www.png" alt="" width="56" height="56" />
<div>

### Web server

Serve REST APIs, webhooks, static files, and HTML from the same server.

- [REST and webhooks](./06-concepts/05-web-server/02-routing.md)
- [Static files](./06-concepts/05-web-server/05-static-files.md)
- [Server-side HTML](./06-concepts/05-web-server/06-server-side-html.md)
- [Flutter web apps](./06-concepts/05-web-server/08-flutter-web.md)

</div>
</div>
<div className="doc-card">
<img src="/img/framework-intro/testing.webp" alt="" width="56" height="56" />
<div>

### Testing

Test your endpoints with Serverpod's built-in test tools.

- [Writing tests](./06-concepts/08-testing/02-writing-tests.md)
- [Test configuration](./06-concepts/08-testing/03-configuration.md)
- [Advanced examples](./06-concepts/08-testing/04-advanced-examples.md)
- [Best practices](./06-concepts/08-testing/05-best-practices.md)

</div>
</div>
<div className="doc-card">
<img src="/img/framework-intro/build.png" alt="" width="56" height="56" />
<div>

### Development tools

Hot reload your server and app together, and inspect them in Serverpod Insights.

- [Hot reload](./06-concepts/01-server-fundamentals/02-running-your-server.md#save-a-file-to-hot-reload)
- [Serverpod CLI](./06-concepts/cli/introduction/introduction.md)
- [Serverpod Insights](./10-tools/01-insights.md)
- [Upgrading](./11-upgrading/index.md)

</div>
</div>
<div className="doc-card">
<img src="/img/framework-intro/deployment.webp" alt="" width="56" height="56" />
<div>

### Deploy and operate

Deploy to Serverpod Cloud, or host it yourself.

- [Serverpod Cloud](./08-deployments/01-deploy-to-serverpod-cloud.md)
- [Self-hosting](./08-deployments/custom-hosting/01-choosing-a-strategy.md)
- [Logging](./06-concepts/07-operations/02-logging.md)
- [Scalability](./06-concepts/07-operations/06-scalability.md)

</div>
</div>
</div>
