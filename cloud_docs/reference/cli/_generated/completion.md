## Usage

```console
Generate a shell completion script.

The script needs to be installed only once: it asks scloud for the completion alternatives, so it
keeps up automatically when scloud is updated.

To install it, run "scloud completion install".

Manual installation:
  Bash:        source <(scloud completion --shell bash)  # in ~/.bashrc
  Zsh:         source <(scloud completion --shell zsh)  # in ~/.zshrc, after compinit
  Fish:        scloud completion --shell fish > ~/.config/fish/completions/scloud.fish
  PowerShell:  scloud completion --shell powershell | Out-String | Invoke-Expression  # in $PROFILE
  Carapace:    scloud completion --shell carapace > ~/.config/carapace/specs/scloud.yaml

For a wrapper script with name <name>, generate or install the script with "--command <name>".

Usage: scloud completion [--shell=<shell>] [--command=<command>] <subcommand> [arguments]
   or: scloud completion [--shell=<shell>] [--command=<command>]

Persistent options:
--shell      The shell to generate the completion script for. Detected from the shell the command is
             run from if not given.
             values: [bash, zsh, fish, powershell, carapace]
--command    Complete this command name instead, e.g. a wrapper script that forwards to the
             executable with the same commands and options. The completion requests are sent to the
             executable directly.

Options:
-h, --help    Print this usage information.

Available subcommands:
  install   Install the shell completion script for the current user.

Run "scloud help" to see global options.

```

### Sub commands

#### `install`

```console
Install the shell completion script for the current user.

Prints the changes it makes: the script is saved where the shell (or bash-completion, or Carapace)
looks for it, and for Bash, Zsh and PowerShell a line that loads it is added to the startup file of
the shell. Installing again updates the script.

Usage: scloud completion install [--dry-run]

Options:
-h, --help    Print this usage information.
--dry-run     Print what the installation does without doing it.
              (defaults to "false")

Run "scloud help" to see global options.

```
