---
slug: /framework
sidebar_position: -1
sidebar_label: Introduction
sidebar_class_name: sidebar-introduction-icon
hide_table_of_contents: true
description: Serverpod is an open-source full-stack framework for Flutter, with type-safe APIs, a database, authentication, streaming endpoints, and deployment built in.
---

# Serverpod Framework

<div className="intro-start">

An open-source full-stack framework for Flutter, built from the ground up for agentic coding. Define your data in YAML and call your server from Flutter through generated, type-safe code.

No REST contracts to maintain, no language switching, and no boilerplate code.

<div className="landing-buttons">

[Quickstart](./04-get-started/02-quickstart.md)
[How Serverpod works](./04-get-started/03-how-it-works.md)

</div>

Don't have Flutter set up? Try [Serverpod App Studio](/app-studio) instead.

</div>

<div className="intro-code">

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

<p className="intro-code-step">Serverpod generates the client</p>

```dart title="flutter / main.dart"
final greeting =
    await client.greeting.hello('World');
print(greeting); // Hello, World
```

Endpoint methods on the server become typed methods in your app. Serverpod handles serialization, transport, and code generation.

</div>

<div className="landing-note landing-note-compact landing-icon-layers">

**Want to learn Serverpod step by step?**

[Build your first app](./05-build-your-first-app/01-creating-endpoints.md)

</div>

<div className="intro-video">

<div style={{ position : 'relative', paddingBottom : '56.25%', height : '0' }}><iframe style={{ position : 'absolute', top : '0', left : '0', width : '100%', height : '100%' }} width="560" height="315" src="https://www.youtube-nocookie.com/embed/fQBlQUNxYWE" title="Serverpod 4: Full-stack hot reload for AI agents" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>

</div>

## Explore by feature

<div className="landing-cards">
<div className="landing-card landing-icon-plug">

### Endpoints and APIs

Write server methods and call them from Flutter.

- [Create an endpoint](./06-concepts/02-endpoints-and-apis/01-working-with-endpoints.md)
- [Handle errors](./06-concepts/02-endpoints-and-apis/03-error-handling-and-exceptions.md)
- [Upload files](./06-concepts/02-endpoints-and-apis/07-file-uploads.md)

</div>
<div className="landing-card landing-icon-database">

### Data and the database

Define models in YAML and query with a type-safe ORM.

- [Define your models](./06-concepts/03-data-and-the-database/01-models/01-working-with-models.md)
- [Read and write data](./06-concepts/03-data-and-the-database/02-database/02-crud.md)
- [Add offline sync](./06-concepts/03-data-and-the-database/02-database/17-offline-sync/index.md)

</div>
<div className="landing-card landing-icon-lock">

### Authentication

Sign in with email, Google, Apple, GitHub, and more.

- [Add sign-in](./06-concepts/04-authentication/01-get-started.md)
- [Work with users](./06-concepts/04-authentication/04-working-with-users.md)
- [Customize the sign-in screen](./06-concepts/04-authentication/07-ui-components.md)

</div>
<div className="landing-card landing-icon-zap">

### Real-time and scheduling

Stream data live and schedule tasks to run later.

- [Stream data](./06-concepts/02-endpoints-and-apis/04-streaming.md)
- [Schedule tasks](./06-concepts/06-scheduling/02-future-calls.md)
- [Run recurring tasks](./06-concepts/06-scheduling/03-recurring-tasks.md)

</div>
<div className="landing-card landing-icon-globe">

### Web server

Serve REST APIs, webhooks, static files, and HTML.

- [Add REST and webhooks](./06-concepts/05-web-server/02-routing.md)
- [Serve static files](./06-concepts/05-web-server/05-static-files.md)
- [Serve a Flutter web app](./06-concepts/05-web-server/08-flutter-web.md)

</div>
<div className="landing-card landing-icon-flask-conical">

### Testing

Test endpoints with Serverpod's built-in test tools.

- [Write your first test](./06-concepts/08-testing/01-get-started.md)
- [Simulate sign-in and seed data](./06-concepts/08-testing/02-writing-tests.md)
- [Testing best practices](./06-concepts/08-testing/05-best-practices.md)

</div>
<div className="landing-card landing-icon-wrench">

### Development tools

Hot reload your server and app, and inspect your server in Serverpod Insights.

- [Use hot reload](./06-concepts/01-server-fundamentals/02-running-your-server.md#save-a-file-to-hot-reload)
- [Inspect with Insights](./10-tools/01-insights.md)
- [Set up the language server](./10-tools/02-lsp.md)

</div>
<div className="landing-card landing-icon-cloud-upload">

### Deploy and operate

Deploy to Serverpod Cloud, or host it yourself.

- [Deploy to Serverpod Cloud](./08-deployments/01-deploy-to-serverpod-cloud.md)
- [Self-host your server](./08-deployments/custom-hosting/01-choosing-a-strategy.md)
- [Run in production](./06-concepts/07-operations/01-overview.md)

</div>
<div className="landing-card landing-icon-circle-arrow-up">

### Upgrading

Move your project to the latest Serverpod version.

- [Upgrade to Serverpod 4](./11-upgrading/01-upgrade-to-four.md)
- [Serverpod 4 breaking changes](./11-upgrading/02-breaking-changes-in-four.md)
- [See the changelog<span className="landing-screen-reader-only"> (opens in new tab)</span>](https://pub.dev/packages/serverpod/changelog)

</div>
</div>
