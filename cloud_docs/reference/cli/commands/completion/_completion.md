# scloud completion

`scloud completion` turns on tab completion for the `scloud` command.

## Install completion

Run this once, from the shell you want completion in:

```sh
scloud completion install
```

The command writes a completion script where that shell looks for it. For Bash, Zsh, and PowerShell it also adds a line to the shell startup file that loads the script. Open a new terminal for completion to take effect.

Run the same command again to refresh the script. Pass `--dry-run` to print the file and startup file changes without applying them.

The installed script asks `scloud` for commands and options when you press Tab, so it stays current when you update the CLI.

## Choose the shell or command name

`--shell` selects the completion script. It is detected from the shell you run the command in when you omit it. The values are `bash`, `zsh`, `fish`, `powershell`, and `carapace`.

`--command` completes a different command name, such as a wrapper script that forwards to `scloud` with the same commands and options.

The usage section below has the manual install line for each shell, for when you want to add the script to your startup file yourself.
