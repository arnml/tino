import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { adjacentProjects, referenceRepositories } from './references.js';

export interface AppConfig {
  appName: string;
  cwd: string;
  envFilePath: string;
  provider: 'openrouter';
  orchestrator: string;
  apiKey: string | null;
  model: string | null;
  warnings: string[];
  referenceRepositories: ReadonlyArray<{ name: string; path: string }>;
  adjacentProjects: ReadonlyArray<{ name: string; path: string }>;
}

export interface LoadConfigOptions {
  cwd?: string;
  env?: NodeJS.ProcessEnv;
}

export function loadConfig(options: LoadConfigOptions = {}): AppConfig {
  const cwd = options.cwd ?? process.cwd();
  const env = options.env ?? process.env;
  const envFilePath = resolve(cwd, '.env');
  const fileEnv = existsSync(envFilePath) ? parseEnvFile(readFileSync(envFilePath, 'utf8')) : {};
  const merged = { ...fileEnv, ...env };
  const apiKey = normalize(merged.OPENROUTER_API_KEY);
  const model = normalize(merged.OPENROUTER_MODEL);
  const orchestrator = normalize(merged.TINO_ORCHESTRATOR) ?? 'pi';
  const warnings: string[] = [];

  if (!apiKey) {
    warnings.push('OPENROUTER_API_KEY is missing; the CLI opens in local-only mode.');
  }

  if (!model) {
    warnings.push('OPENROUTER_MODEL is not set; choose a model later when the agent layer is added.');
  }

  return {
    appName: 'tino',
    cwd,
    envFilePath,
    provider: 'openrouter',
    orchestrator,
    apiKey,
    model,
    warnings,
    referenceRepositories,
    adjacentProjects
  };
}

export function parseEnvFile(contents: string): Record<string, string> {
  const parsed: Record<string, string> = {};
  const lines = contents.split(/\r?\n/);

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line || line.startsWith('#')) {
      continue;
    }

    const cleanedLine = line.startsWith('export ') ? line.slice('export '.length).trim() : line;
    const separatorIndex = cleanedLine.indexOf('=');

    if (separatorIndex < 0) {
      continue;
    }

    const key = cleanedLine.slice(0, separatorIndex).trim();
    if (!key) {
      continue;
    }

    const value = normalizeEnvValue(cleanedLine.slice(separatorIndex + 1));
    parsed[key] = value;
  }

  return parsed;
}

function normalize(value: string | undefined): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

function normalizeEnvValue(value: string): string {
  const trimmed = value.trim();

  if (!trimmed) {
    return '';
  }

  const quoted = (trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"));
  if (quoted && trimmed.length >= 2) {
    return trimmed.slice(1, -1);
  }

  const commentIndex = trimmed.indexOf(' #');
  return commentIndex >= 0 ? trimmed.slice(0, commentIndex).trim() : trimmed;
}
