import readline from 'node:readline';
import { stdin, stdout } from 'node:process';

import { chat, type Message } from './agent.js';
import { loadConfig, type LoadConfigOptions } from './config.js';
import { formatConfig, formatHelp, formatWelcome } from './welcome.js';

export interface CliOptions extends LoadConfigOptions {
  input?: NodeJS.ReadableStream;
  output?: NodeJS.WritableStream;
}

export async function runCli(options: CliOptions = {}): Promise<void> {
  const config = loadConfig(options);
  const input = options.input ?? stdin;
  const output = options.output ?? stdout;
  const rl = readline.createInterface({ input, output });
  const conversationHistory: Message[] = [];

  output.write(`${formatWelcome(config)}\n`);

  if (config.warnings.length > 0) {
    output.write('\n');
    for (const warning of config.warnings) {
      output.write(`warning: ${warning}\n`);
    }
  }

  output.write('\n');
  rl.setPrompt('tino> ');
  rl.prompt();

  rl.on('line', async (rawLine) => {
    const line = rawLine.trim().toLowerCase();

    if (!line || line === 'help') {
      output.write(`${formatHelp()}\n`);
    } else if (line === 'config' || line === 'status') {
      output.write(`${formatConfig(config)}\n`);
    } else if (line === 'refs') {
      for (const repo of config.referenceRepositories) {
        output.write(`- ${repo.name}: ${repo.path}\n`);
      }
    } else if (line === 'quit' || line === 'exit') {
      rl.close();
      return;
    } else if (config.apiKey && config.model) {
      try {
        const response = await chat(rawLine.trim(), config.model, config.apiKey, conversationHistory);
        conversationHistory.push({ role: 'user', content: rawLine.trim() });
        conversationHistory.push({ role: 'assistant', content: response });
        output.write(`${response}\n`);
      } catch (error) {
        output.write(`error: ${error instanceof Error ? error.message : String(error)}\n`);
      }
    } else {
      output.write(`error: API key or model not configured\n`);
      output.write(`${formatHelp()}\n`);
    }

    rl.prompt();
  });

  await new Promise<void>((resolve) => {
    rl.on('close', () => resolve());
  });
}

