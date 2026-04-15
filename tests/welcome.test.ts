import { describe, expect, it } from 'vitest';

import { formatHelp, formatWelcome } from '../src/welcome.js';

describe('formatWelcome', () => {
  it('shows the pi orchestrator and hides the key value', () => {
    const output = formatWelcome({
      appName: 'tino',
      cwd: 'C:\\code\\tino',
      envFilePath: 'C:\\code\\tino\\.env',
      provider: 'openrouter',
      orchestrator: 'pi',
      apiKey: 'super-secret',
      model: null,
      warnings: [],
      referenceRepositories: [
        { name: 'opencode', path: 'C:\\code\\opencode' }
      ],
      adjacentProjects: []
    });

    expect(output).toContain('orchestrator: pi');
    expect(output).toContain('openrouter key: set');
    expect(output).not.toContain('super-secret');
  });
});

describe('formatHelp', () => {
  it('lists the basic commands', () => {
    const output = formatHelp();

    expect(output).toContain('help');
    expect(output).toContain('config');
    expect(output).toContain('refs');
    expect(output).toContain('exit');
  });
});

