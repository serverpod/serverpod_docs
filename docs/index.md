---
slug: /framework
sidebar_position: -1
sidebar_label: Introduction
sidebar_class_name: sidebar-introduction-icon
description: Serverpod is an open-source full-stack framework for Flutter, with type-safe APIs, a database, authentication, streaming endpoints, and deployment built in.
---

# Introduction

Serverpod is an open-source full-stack framework for Flutter, built from the ground up for agentic coding. You write your entire stack in Dart, define your data models in YAML, and call your server endpoints from your Flutter app through generated, type-safe Dart code. No REST contracts to maintain, no language-switching, and no boilerplate code.

<div className="doc-hero">
<div className="doc-start">

<div className="doc-cta">

[Quickstart](./04-get-started/02-quickstart.md)
[How Serverpod works](./04-get-started/03-how-it-works.md)

</div>

Serverpod is built for Flutter teams that want a Dart-only stack. It covers all common backend needs out of the box, including a Postgres or SQLite database, authentication, streaming endpoints, file uploads, and scheduling.

No coding experience? Use [App Studio](https://serverpod.dev/appstudio) instead.

</div>
<div>

<div style={{ position : 'relative', paddingBottom : '56.25%', height : '0' }}><iframe style={{ position : 'absolute', top : '0', left : '0', width : '100%', height : '100%' }} width="560" height="315" src="https://www.youtube-nocookie.com/embed/fQBlQUNxYWE" title="Serverpod 4: Full-stack hot reload for AI agents" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>

</div>
</div>

## Build your backend with Serverpod

<div className="doc-cards">
<div className="doc-card">

<h3>Build your first app</h3>

- [Create your first endpoint](./05-build-your-first-app/01-creating-endpoints.md)
- [Create data models](./05-build-your-first-app/02-models-and-data.md)
- [Manage the database](./05-build-your-first-app/03-working-with-the-database.md)
- [Deploy your app](./05-build-your-first-app/05-deployment.md)

</div>
<div className="doc-card">

<h3>Endpoints and APIs</h3>

- [Endpoints](./06-concepts/02-endpoints-and-apis/01-working-with-endpoints.md)
- [Error handling](./06-concepts/02-endpoints-and-apis/03-error-handling-and-exceptions.md)
- [File uploads](./06-concepts/02-endpoints-and-apis/07-file-uploads.md)
- [Caching](./06-concepts/02-endpoints-and-apis/06-caching.md)

</div>
<div className="doc-card">

<h3>Data and the database</h3>

- [Models](./06-concepts/03-data-and-the-database/01-models/01-working-with-models.md)
- [Database queries](./06-concepts/03-data-and-the-database/02-database/02-crud.md)
- [Migrations](./06-concepts/03-data-and-the-database/02-database/13-migrations.md)
- [Offline sync](./06-concepts/03-data-and-the-database/02-database/17-offline-sync/index.md)

</div>
<div className="doc-card">

<h3>Authentication</h3>

- [Email sign-in](./06-concepts/04-authentication/05-providers/02-email/01-setup.md)
- [Google sign-in](./06-concepts/04-authentication/05-providers/03-google/01-setup.md)
- [Sign-in screen](./06-concepts/04-authentication/07-ui-components.md)
- [Working with users](./06-concepts/04-authentication/04-working-with-users.md)

</div>
<div className="doc-card">

<h3>Real-time and scheduling</h3>

- [Streaming](./06-concepts/02-endpoints-and-apis/04-streaming.md)
- [Server events](./06-concepts/02-endpoints-and-apis/05-server-events.md)
- [Future calls](./06-concepts/06-scheduling/02-future-calls.md)
- [Recurring tasks](./06-concepts/06-scheduling/03-recurring-tasks.md)

</div>
<div className="doc-card">

<h3>Web server</h3>

- [REST APIs and webhooks](./06-concepts/05-web-server/02-routing.md)
- [Static files](./06-concepts/05-web-server/05-static-files.md)
- [Server-side HTML](./06-concepts/05-web-server/06-server-side-html.md)
- [Flutter web apps](./06-concepts/05-web-server/08-flutter-web.md)

</div>
<div className="doc-card">

<h3>Testing</h3>

- [Writing tests](./06-concepts/08-testing/02-writing-tests.md)
- [Test configuration](./06-concepts/08-testing/03-configuration.md)
- [Advanced examples](./06-concepts/08-testing/04-advanced-examples.md)
- [Best practices](./06-concepts/08-testing/05-best-practices.md)

</div>
<div className="doc-card">

<h3>Development tools</h3>

- [Hot reload](./06-concepts/01-server-fundamentals/02-running-your-server.md#save-a-file-to-hot-reload)
- [Serverpod CLI](./06-concepts/cli/introduction/introduction.md)
- [Serverpod Insights](./10-tools/01-insights.md)
- [Upgrading](./11-upgrading/index.md)

</div>
<div className="doc-card">

<h3>Deploy and operate</h3>

- [Serverpod Cloud](./08-deployments/01-deploy-to-serverpod-cloud.md)
- [Self-hosting](./08-deployments/custom-hosting/01-choosing-a-strategy.md)
- [Logging](./06-concepts/07-operations/02-logging.md)
- [Scalability](./06-concepts/07-operations/06-scalability.md)

</div>
</div>

## Build with Dart everywhere

Define an endpoint on the server:

```dart
class GreetingEndpoint extends Endpoint {
  Future<String> hello(Session session, String name) async {
    return 'Hello, $name';
  }
}
```

Call it from your Flutter app:

```dart
final greeting = await client.greeting.hello('World');
print(greeting); // Hello, World
```

Endpoint methods on the server become typed methods in your app. Serverpod handles serialization, transport, and the code generation in between.
