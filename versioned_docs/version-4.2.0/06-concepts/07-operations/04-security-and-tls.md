---
description: How traffic to a Serverpod server is encrypted, when something else handles that for you, and how to serve HTTPS directly from the server instead.
---

# Security and TLS

Traffic between your app and your server should be encrypted, which on the web means HTTPS. HTTPS is HTTP wrapped in TLS, and somewhere in the chain a piece of software has to hold your certificate and do the encrypting. That job is called terminating TLS.

Most of the time it is not your server doing it. On Serverpod Cloud, TLS is handled for you and there is nothing to configure. On your own infrastructure it is normally handled in front of the server, by a load balancer or reverse proxy such as Nginx, a cloud load balancer, or Cloudflare, which forwards plain HTTP to Serverpod on an internal network.

Serverpod can also terminate TLS itself, which is useful when there is nothing in front of it to do the job.

## Serve HTTPS from the server

Pass a `SecurityContextConfig.pem` when you create the server, with a certificate chain and private key in PEM format for each server you want to secure:

```dart
final certificate = PemCertificate.fromFiles(
  certificateChain: 'path/to/server_cert.pem',
  privateKey: 'path/to/server_key.pem',
  password: 'password',
);

Serverpod(
  args,
  securityContextConfig: SecurityContextConfig.pem(
    apiServer: certificate,
    webServer: certificate,
    insightsServer: certificate,
  ),
);
```

The certificate chain file holds the server's certificate first, followed by any intermediate certificates. Leave out `password` when the private key is not encrypted. To load the PEM data from somewhere other than files, such as a secret store, pass the bytes to the `PemCertificate` constructor instead.

A Serverpod instance runs [three servers](../server-fundamentals/your-serverpod-project#the-three-servers), and each takes its own certificate, so you can secure them independently.

:::note
On the default [HTTP adapter](../server-fundamentals/your-serverpod-project#the-http-adapter), the server accepts TLS 1.3 connections only. If you have clients that need an older TLS version, set `httpAdapter: io` in your configuration.
:::

### With a SecurityContext

The default `SecurityContextConfig` constructor takes a `dart:io` `SecurityContext` for each server. Use it when your code already builds a `SecurityContext`, or the certificate is not in PEM format.

```dart
final securityContext = SecurityContext()
  ..useCertificateChain('path/to/server_cert.pem')
  ..usePrivateKey('path/to/server_key.pem', password: 'password');

Serverpod(
  args,
  securityContextConfig: SecurityContextConfig(
    apiServer: securityContext,
  ),
);
```

A server configured this way runs on the `dart:io` HTTP adapter, whatever `httpAdapter` is set to. With the default `native` setting, it logs a warning about this at startup.

## Trust the server's certificate from your app

Your app only needs configuring when it cannot verify your certificate on its own. Certificates from a public authority, including the ones Serverpod Cloud provisions, are trusted automatically and need nothing here.

Self-signed certificates and private certificate authorities are the exception. There, name the certificate you want trusted by passing a `SecurityContext` to the generated `Client`:

```dart
final securityContext = SecurityContext()
  ..setTrustedCertificates('path/to/server_cert.pem');

final client = Client(
  'https://yourserver.com',
  securityContext: securityContext,
);
```

### With an HTTP client override

The `securityContext` and [`httpClientOverride`](../endpoints-and-apis/configure-http-calls) parameters cannot both be set on the same `Client`, since the override replaces the HTTP client the security context would have configured. Supply the certificates through the client you pass in instead.

On `dart:io` platforms, build an `HttpClient` with your trusted certificates and wrap it:

```dart
import 'dart:io';

import 'package:http/io_client.dart';

final securityContext = SecurityContext()
  ..setTrustedCertificates('path/to/server_cert.pem');

final client = Client(
  'https://yourserver.com',
  httpClientOverride: IOClient(
    HttpClient(context: securityContext),
  ),
);
```

## Related

- [Configure HTTP calls](../endpoints-and-apis/configure-http-calls): certificates and HTTP client overrides on the app side.
- [Configuration](../server-fundamentals/configuration): request size limits and header settings.
- [Custom hosting](../../deployments/custom-hosting/choosing-a-strategy): where a proxy fits when you host it yourself.
