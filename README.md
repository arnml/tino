# tino

`tino` is a small TypeScript CLI for an AI-assisted code agent.

This first stage is intentionally minimal:
- `pnpm` for package management
- `.env` for local configuration
- OpenRouter as the provider
- `pi` as the initial orchestrator placeholder
- reference repos stored locally under `C:\code`

Reference projects:
- `C:\code\opencode`
- `C:\code\codex`
- `C:\code\claude-code`

## Quick Start

1. Install dependencies.

   ```bash
   pnpm install
   ```

2. Create your local environment file.

   ```bash
   copy .env.example .env
   ```

3. Add your OpenRouter token to `.env`.

   ```env
   OPENROUTER_API_KEY=your_token_here
   OPENROUTER_MODEL=your_model_here
   TINO_ORCHESTRATOR=pi
   ```

4. Build the CLI.

   ```bash
   pnpm build
   ```

5. Run the CLI.

   ```bash
   tino
   ```

## Commands

- `help` shows the available commands.
- `config` prints the current config summary.
- `refs` lists the local reference repositories.
- `exit` closes the CLI.

## Notes

- If `OPENROUTER_API_KEY` is missing, the CLI starts in local-only mode.
- `tino` is designed to stay small and easy to test before adding agent execution.

