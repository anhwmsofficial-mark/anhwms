export type SecretInputResult = {
  value: string;
  output: string;
  completed: boolean;
  cancelled: boolean;
};

export function consumeSecretInput(current: string, chunk: string | Buffer): SecretInputResult {
  let value = current;
  let output = '';

  for (const character of typeof chunk === 'string' ? chunk : chunk.toString('utf8')) {
    if (character === '\u0003') {
      return { value, output, completed: false, cancelled: true };
    }
    if (character === '\r' || character === '\n') {
      return { value, output, completed: true, cancelled: false };
    }
    if (character === '\b' || character === '\u007f') {
      if (value.length > 0) {
        value = value.slice(0, -1);
        output += '\b \b';
      }
      continue;
    }
    if (character.trim()) {
      value += character;
      output += '*';
    }
  }

  return { value, output, completed: false, cancelled: false };
}
