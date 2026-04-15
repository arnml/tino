import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';

import { loadConfig, parseEnvFile } from '../src/config.js';

describe('parseEnvFile', () => {
  it('parses plain, quoted, and exported values', () => {
    const parsed = parseEnvFile([
      '# comment',
      'OPENROUTER_API_KEY=plain-key',
      'OPENROUTER_MODEL="openrouter/test-model"',
      "export TINO_ORCHESTRATOR='pi'"
    ].join('\n'));

    expect(parsed).toEqual({
      OPENROUTER_API_KEY: 'plain-key',
      OPENROUTER_MODEL: 'openrouter/test-model',
      TINO_ORCHESTRATOR: 'pi'
    });
  });
});

describe('loadConfig', () => {
  const tempDirs: string[] = [];

  afterEach(() => {
    while (tempDirs.length > 0) {
      rmSync(tempDirs.pop()!, { recursive: true, force: true });
    }
  });

  it('prefers environment variables over .env values', () => {
    const cwd = mkdtempSync(join(tmpdir(), 'tino-config-'));
    tempDirs.push(cwd);

    mkdirSync(cwd, { recursive: true });
    writeFileSync(join(cwd, '.env'), 'OPENROUTER_API_KEY=file-key\nOPENROUTER_MODEL=file-model\n');

    const config = loadConfig({
      cwd,
      env: {
        OPENROUTER_API_KEY: 'env-key',
        OPENROUTER_MODEL: 'env-model',
        TINO_ORCHESTRATOR: 'pi'
      }
    });

    expect(config.apiKey).toBe('env-key');
    expect(config.model).toBe('env-model');
    expect(config.orchestrator).toBe('pi');
    expect(config.referenceRepositories.map((repo) => repo.path)).toContain('C:\\code\\opencode');
    expect(config.warnings).toHaveLength(0);
  });
});
