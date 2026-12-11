---
description: A future call is a method Serverpod runs later, scheduled after a delay or at a specific time, and cancellable by identifier.
---

# Future calls

A future call is a method that Serverpod runs later. You define it on a class, generate the type-safe code, and schedule it from anywhere you have access to the server. This page covers the one-off cases, which run once after a delay or once at a specific time. For repeating schedules, see [Recurring tasks](recurring-tasks).

:::note
On Serverpod Cloud, future calls are available only on the Growth and Enterprise [plans](/cloud/concepts/plans-and-billing). They also aren't supported on projects that [scale to zero](/cloud/concepts/scale-to-zero) when idle.
:::

## Define a future call

Extend the `FutureCall` class and add the methods you want to invoke later.

```dart
import 'package:serverpod/serverpod.dart';

class ExampleFutureCall extends FutureCall {
  Future<void> doWork(Session session) async {
    // Do something interesting in the future here.
  }

  Future<void> doOtherWork(Session session, String data) async {
    // Do something interesting in the future here.
  }
}
```

Each method must:

- Return `Future<void>`.
- Take a [`Session`](../endpoints-and-apis/sessions) as its first parameter.
- Use only [serializable types](../data-and-the-database/models) for any other parameters. Typed `List`, `Map`, `Set`, and Dart records are allowed, but streams are not.

Generate the code for your future calls. With `serverpod start` running, saving the file regenerates the code. Outside a session, run `serverpod generate`.

This creates a type-safe interface in your server's `lib/src/generated/future_calls.dart` file, reachable from the `Serverpod` object as `pod.futureCalls`. You do not register these calls yourself. Serverpod does it for you when the server starts, so your `server.dart` needs no future-call setup:

```dart
import 'src/generated/serverpod.dart';

void run(List<String> args) async {
  final pod = Serverpod(args);

  await pod.start();
}
```

:::note
The `pod.futureCalls` accessor exists only once you have defined at least one future call and generated the code.
:::

:::warning
Scheduling a call before the server has started throws an exception, so schedule from an endpoint or after `pod.start()` rather than while building the server.
:::

## Schedule a call

Schedule a call by chaining the timing method, the accessor for your class, and the method to invoke. The accessor is your class name with the first letter lowercased and a trailing `FutureCall` removed, so `ExampleFutureCall` becomes `example`.

Run a call one hour from now with `callWithDelay`:

```dart
await pod.futureCalls
    .callWithDelay(const Duration(hours: 1))
    .example
    .doWork();
```

Run a call at a specific time with `callAtTime`:

```dart
await pod.futureCalls
    .callAtTime(DateTime(2030, 1, 1))
    .example
    .doOtherWork('1');
```

The call runs at the exact instant you pass. A `DateTime` denotes an absolute moment, so `DateTime(2030, 1, 1)` schedules the call for midnight in the server's local time. Pass a UTC value, such as `DateTime.utc(2030, 1, 1)`, if you want the numbers to be read as UTC.

### Schedule from an endpoint

Inside an endpoint you reach the server through `session.serverpod`, so you can schedule a call in response to a request:

```dart
class OrderEndpoint extends Endpoint {
  Future<void> placeOrder(Session session, Order order) async {
    // ... store the order ...

    // Send a follow-up an hour from now.
    await session.serverpod.futureCalls
        .callWithDelay(const Duration(hours: 1))
        .example
        .doWork();
  }
}
```

## Cancel scheduled calls

Give a call an `identifier` when you schedule it so you can cancel it later. The same identifier can be applied to several calls.

```dart
await pod.futureCalls
    .callWithDelay(
      const Duration(hours: 1),
      identifier: 'an-identifying-string',
    )
    .example
    .doWork();
```

Cancel every not-yet-run call that shares an identifier:

```dart
await pod.futureCalls.cancel('an-identifying-string');
```

Calls that share an identifier run independently. The identifier only groups them so you can cancel them together, and cancelling affects only calls that have not run yet.

## Retry failed calls

A call that throws is logged and removed, and it does not run again. To have Serverpod run it again, add a retry policy with `withRetryPolicy` when you schedule the call:

```dart
await pod.futureCalls
    .callWithDelay(const Duration(hours: 1))
    .withRetryPolicy(
      const ExponentialBackoffRetryPolicy(
        maxAttempts: 5,
        initialDelay: Duration(seconds: 30),
      ),
    )
    .example
    .doWork();
```

This call is retried up to five times, waiting 30 seconds, then 1 minute, then 2 minutes, and so on. The `maxAttempts` value counts retries only, so the call runs at most six times. When the retries run out, the call is removed. Cancelling the call by its identifier also cancels its pending retries.

Serverpod comes with these policies:

| Policy | Delay before each retry |
| --- | --- |
| `FixedDelayRetryPolicy` | The same `delay` every time. |
| `LinearBackoffRetryPolicy` | An `initialDelay` that grows by `increment` each time, up to an optional `maxDelay`. |
| `ExponentialBackoffRetryPolicy` | An `initialDelay` that is multiplied by `multiplier` (2 by default) each time, up to an optional `maxDelay`. |
| `RandomDelayRetryPolicy` | A random time between `min` and `max`. |
| `CustomDelaysRetryPolicy` | The delays from a list, in order. The call is retried once per delay. |

Scheduling a call with a policy that cannot work, such as a `maxAttempts` below 1 or a negative delay, throws an `ArgumentError`.

A retry policy works the same way with `callAtTime` and with [recurring tasks](recurring-tasks#failure-behavior).

### Combine policies

Use `ChainedRetryPolicies` to switch strategy after a number of retries. Each policy is used until it stops retrying, then the next one takes over:

```dart
await pod.futureCalls
    .callWithDelay(const Duration(hours: 1))
    .withRetryPolicy(
      ChainedRetryPolicies([
        // Three quick retries.
        const FixedDelayRetryPolicy(
          maxAttempts: 3,
          delay: Duration(seconds: 10),
        ),
        // Then once an hour for a day.
        const FixedDelayRetryPolicy(
          maxAttempts: 24,
          delay: Duration(hours: 1),
        ),
      ]),
    )
    .example
    .doWork();
```

### Skip retries for errors that will not go away

Some failures are not worth retrying, such as invalid input. Override `shouldRetry` on your future call class and return `false` for those errors. The call is then removed, whatever the policy says.

```dart
class ExampleFutureCall extends FutureCall {
  Future<void> doWork(Session session) async {
    // ...
  }

  @override
  bool shouldRetry(Session session, FutureCallRetryContext context) {
    return context.error is! FormatException;
  }
}
```

The `context` holds the `error` and `stackTrace` of the failed run, and `retryAttempt`, which is the number of retries that have already run. Serverpod calls `shouldRetry` only for calls scheduled with a retry policy.

:::warning
Serverpod calls `shouldRetry` on a different instance of your class than the one that ran the method, so fields you set during the run are not available. Decide from `context.error` instead.
:::

### Write your own policy

For a delay pattern the built-in policies do not cover, extend `FutureCallRetryPolicy`. Return the delay before the next retry from `nextDelay`, or `null` to stop retrying:

```dart
class BusinessHoursRetryPolicy extends FutureCallRetryPolicy {
  final int maxAttempts;

  BusinessHoursRetryPolicy({required this.maxAttempts});

  factory BusinessHoursRetryPolicy.fromJson(Map<String, dynamic> json) {
    return BusinessHoursRetryPolicy(maxAttempts: json['maxAttempts'] as int);
  }

  @override
  Duration? nextDelay(FutureCallRetryContext context) {
    if (context.retryAttempt >= maxAttempts) return null;

    final now = DateTime.now().toUtc();
    if (now.hour >= 8 && now.hour < 17) return const Duration(minutes: 15);

    // Outside business hours, wait until 08:00 UTC.
    var nextOpening = DateTime.utc(now.year, now.month, now.day, 8);
    if (!nextOpening.isAfter(now)) {
      nextOpening = nextOpening.add(const Duration(days: 1));
    }
    return nextOpening.difference(now);
  }

  @override
  Map<String, dynamic> toJson() => {'maxAttempts': maxAttempts};
}
```

Serverpod stores the policy in the database with the scheduled call, so the class must be public and have a `toJson` method and a `fromJson` constructor that takes a `Map<String, dynamic>`. Generate the code after adding the class, the same way as for a new future call, so that Serverpod can load the policy when a retry is due. If you later remove the class or change it so a stored policy no longer loads, calls scheduled with it become [broken calls](configuration#broken-future-calls).

The policy is saved again after each failed run. A policy can keep state between retries in its own fields, as long as `toJson` and `fromJson` include them.

## Inspect scheduled calls

Scheduled calls are stored in the `serverpod_future_call` database table. You can query it to see what is pending, which helps when debugging why a call did or did not run. For a call with a retry policy, the `failedAttempts` column counts the runs that have failed so far.

## Execution timeout

Future calls have no execution timeout, so a call runs until its method returns. If a call needs a time limit, enforce it inside the method yourself, for example with `Future.timeout` around the work.

## Related

- [Recurring tasks](recurring-tasks): run a call on a repeating schedule.
- [Configuration](configuration): concurrency, scan interval, and broken-call handling.
- [Sessions](../endpoints-and-apis/sessions): the session a future call receives when it runs.
