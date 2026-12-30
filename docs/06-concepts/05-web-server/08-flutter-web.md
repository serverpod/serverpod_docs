---
description: Flutter web app serving in Serverpod uses FlutterRoute with SPA-style fallback, revalidation-based caching, and optional WASM headers.
---

# Flutter web apps

Serverpod can serve your Flutter web application directly, allowing you to host both your API and web frontend from the same server. The `FlutterRoute` class serves the build output, falls back to `index.html` for client-side routing, and sends cache headers that make redeploys take effect right away.

New fullstack projects come with this already set up. The scaffolded `server.dart` serves your Flutter app at the root URL when a build exists in `web/app`, and shows a build-instructions page when it does not.

## Basic setup

Use `FlutterRoute` to serve your Flutter web build:

```dart
pod.webServer.addRoute(
  FlutterRoute(Directory('web/app')),
);
```

:::info
The route path defaults to `'/'` (root). See [Serving from a sub-path](single-page-apps#serving-from-a-sub-path) to mount the app at a different location.
:::

This configuration:

- Serves all static files from the Flutter build
- Falls back to `index.html` for client-side routing
- Serves every file with revalidation-based cache headers, so users get new versions on the next load after a deploy

## Building Flutter for web

New fullstack projects ship a build task. Run it from the server directory:

```bash
$ serverpod run flutter_build
```

It runs the underlying Flutter build and places the output where the server serves it:

```bash
cd my_project_flutter
flutter build web --base-href / --output ../my_project_server/web/app
```

If you mount the app at a sub-path such as `/app`, pass that path as `--base-href /app/` so the app's own asset URLs resolve correctly.

The build output ends up next to your server code:

```text
my_project/
├── my_project_server/
│   ├── lib/
│   │   └── server.dart
│   └── web/
│       └── app/              # Flutter web build output
│           ├── index.html
│           ├── main.dart.js
│           ├── flutter.js
│           └── ...
└── my_project_flutter/       # Build source
```

## Cache control

By default, `FlutterRoute` serves every file with `Cache-Control: no-cache, private`. The browser keeps a local copy but revalidates it on each load using `ETag` headers, and unchanged files answer with an empty `304 Not Modified`. The cost is one small round-trip per asset rather than a re-download, and the payoff is that a redeploy takes effect on the next page load with no stale-version tricks needed.

This design fits Flutter's build output, which uses fixed file names (such as `main.dart.js`) without content hashing, so longer-lived caching would risk serving a stale app.

### Custom cache control

Override the default behavior using `cacheControlFactory`:

```dart
pod.webServer.addRoute(
  FlutterRoute(
    Directory('web/app'),
    cacheControlFactory: StaticRoute.public(
      maxAge: const Duration(hours: 1),
    ),
  ),
);
```

:::warning
A custom factory applies to all files served from the directory. The fallback-served `index.html` (a client-side route like `/dashboard`) always gets no-cache headers, but a direct request to `/index.html` follows your factory, so exclude `index.html` from long-lived caching in a custom strategy.
:::

To set the header per environment instead of in code, set `SERVERPOD_WEB_SERVER_FLUTTER_CACHE_CONTROL` to the `Cache-Control` value the route should send:

```bash
SERVERPOD_WEB_SERVER_FLUTTER_CACHE_CONTROL="public, max-age=3600"
```

The environment variable applies to every `FlutterRoute` that does not pass a `cacheControlFactory` of its own, and the same warning applies to it.

:::note
Serverpod Cloud sets `SERVERPOD_WEB_SERVER_FLUTTER_CACHE_CONTROL` to `public, max-age=0, s-maxage=86400` on every project. Browsers still check for a new version on every load. The Cloud CDN serves your Flutter build from the edge for up to a day, and every deploy clears it. See [Content delivery and caching](/cloud/concepts/cdn) to change or remove the variable.
:::

See [Static files](static-files#cache-control) for more on cache control.

### Cache busting

For long-lived caching without stale versions, enable cache-busted URLs:

```dart
final webDir = Directory('web/app');

final cacheBustingConfig = CacheBustingConfig(
  mountPrefix: '/',
  fileSystemRoot: webDir,
);

pod.webServer.addRoute(
  FlutterRoute(
    webDir,
    cacheBustingConfig: cacheBustingConfig,
    cacheControlFactory: StaticRoute.publicImmutable(
      maxAge: const Duration(days: 365),
    ),
  ),
);
```

See [Static files](static-files#static-file-cache-busting) for more on cache busting.

## WASM builds

Flutter can compile to WebAssembly for improved performance, with multi-threaded rendering that requires `SharedArrayBuffer`. Browsers only enable `SharedArrayBuffer` on pages with cross-origin isolation headers:

- `Cross-Origin-Opener-Policy: same-origin`
- `Cross-Origin-Embedder-Policy: require-corp`

The `enableWasmHeaders` parameter controls whether `FlutterRoute` sends them. The constructor defaults it to true, but generated projects pass `enableWasmHeaders: false` because the plain JavaScript build is the scaffolded default, and because cross-origin isolation blocks embedding cross-origin resources, such as images or iframes from other domains, unless they opt in.

To serve a WASM build:

1. Build with the WASM target:

   ```bash
   cd my_project_flutter
   flutter build web --wasm --base-href / --output ../my_project_server/web/app
   ```

2. Turn the headers on:

   ```dart
   pod.webServer.addRoute(
     FlutterRoute(Directory('web/app'), enableWasmHeaders: true),
   );
   ```

:::info
A WASM build also contains a JavaScript build, and Flutter picks one of them for each browser. Up to Flutter 3.50, only Chromium-based browsers, such as Chrome and Edge, get the WASM build by default. Your app still works in every other browser, including Firefox, using the JavaScript build.
:::

### WASM in Safari

On Flutter 3.50 and earlier, Safari needs one more file to use the WASM build. Create `web/flutter_bootstrap.js` in your Flutter app with the following content, and build the app again:

```js title="my_project_flutter/web/flutter_bootstrap.js"
{{flutter_js}}
{{flutter_build_config}}

// Checks for JS string builtins, which Safari supports since version 26.2.
// Flutter 3.50 and later also run this check.
const hasJsStringBuiltins = !WebAssembly.validate(
  new Uint8Array([
    0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 2, 23, 1, 14, 119, 97, 115,
    109, 58, 106, 115, 45, 115, 116, 114, 105, 110, 103, 4, 99, 97, 115, 116, 0,
    0,
  ]),
  { builtins: ['js-string'] },
);

_flutter.loader.load({
  config: { wasmAllowList: { webkit: hasJsStringBuiltins } },
});
```

Safari 26.2 and later then get the WASM build, and older versions keep getting the JavaScript build. Flutter's WASM support in Safari is new, so test your app there before you release it.

:::warning
Don't replace the check with `webkit: true`. On Flutter 3.47 and earlier, that also turns WASM on in older Safari versions, where the app can crash.
:::

From the 3.52 beta, Flutter [turns WASM on by default](https://github.com/flutter/flutter/pull/197741) in Safari 26.2 and Firefox 147, and later versions of both. Once you upgrade to a version that includes the change, delete the file.

### Using WasmHeadersMiddleware directly

If you're using `SpaRoute` or custom routes instead of `FlutterRoute`, add the headers with `WasmHeadersMiddleware`:

```dart
pod.webServer.addMiddleware(const WasmHeadersMiddleware().call, '/');

pod.webServer.addRoute(
  SpaRoute(
    Directory('web/app'),
    fallback: File('web/app/index.html'),
  ),
  '/',
);
```

## Complete example

Here's a `server.dart` excerpt serving a Flutter web app, following the pattern generated projects use:

```dart
import 'dart:io';

import 'src/generated/serverpod.dart';

void run(List<String> args) async {
  final pod = Serverpod(args);

  final flutterAppDir = Directory('web/app');

  if (flutterAppDir.existsSync()) {
    pod.webServer.addRoute(FlutterRoute(flutterAppDir, enableWasmHeaders: false));
  } else {
    // No build yet: show instructions instead of a 404.
    pod.webServer.addRoute(
      StaticRoute.file(File('web/pages/build_flutter_app.html')),
      '/**',
    );
  }

  await pod.start();
}
```

With this configuration, your Flutter web app is served at the root URL of your web server (typically `http://localhost:8082` in development).
