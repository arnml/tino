import type { AppConfig } from './config.js';

export function formatWelcome(config: AppConfig): string {
  const lines = [
    'tino',
    '----',
    `provider: ${config.provider}`,
    `orchestrator: ${config.orchestrator}`,
    `openrouter key: ${config.apiKey ? 'set' : 'missing'}`,
    `model: ${config.model ?? 'unset'}`,
    'reference repos:'
  ];

  for (const repo of config.referenceRepositories) {
    lines.push(`- ${repo.name}: ${repo.path}`);
  }

  lines.push('', 'Type "help" for commands.');
  return lines.join('\n');
}

export function formatHelp(): string {
  return [
    'Commands:',
    '- help: show this message',
    '- config: show the current configuration summary',
    '- refs: list the reference repositories',
    '- quit or exit: close the CLI'
  ].join('\n');
}

export function formatConfig(config: AppConfig): string {
  return [
    `cwd: ${config.cwd}`,
    `env file: ${config.envFilePath}`,
    `provider: ${config.provider}`,
    `orchestrator: ${config.orchestrator}`,
    `openrouter key: ${config.apiKey ? 'set' : 'missing'}`,
    `model: ${config.model ?? 'unset'}`
  ].join('\n');
}

