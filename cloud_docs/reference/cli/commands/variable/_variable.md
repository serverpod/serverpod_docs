# scloud variable

The `scloud variable` command manages environment variables in two tiers. Plaintext variables hold non-sensitive configuration (URLs, feature flags, log levels), and secrets are encrypted and shown masked. The `--secret` flag on `set` stores a value in the secret tier. For values your Serverpod code reads through `getPassword()`, use `scloud password` instead.

See [Passwords, secrets, and environment variables](/cloud/concepts/passwords-secrets-env-vars) for the tier comparison, naming rules, and size limits.
