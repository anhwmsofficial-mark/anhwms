import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { consumeSecretInput } from './secret-input';

describe('설치 프로그램 시크릿 입력', () => {
  it('문자열 모드에서 Enter를 인식한다', () => {
    const result = consumeSecretInput('', '$2a$04$secret\r');
    assert.equal(result.value, '$2a$04$secret');
    assert.equal(result.completed, true);
    assert.equal(result.cancelled, false);
  });

  it('Buffer 모드에서 Enter를 인식한다', () => {
    const result = consumeSecretInput('', Buffer.from('$2a$04$secret\r'));
    assert.equal(result.value, '$2a$04$secret');
    assert.equal(result.completed, true);
  });

  it('백스페이스와 Ctrl+C를 처리한다', () => {
    const edited = consumeSecretInput('abc', '\bD');
    assert.equal(edited.value, 'abD');
    assert.equal(edited.output, '\b \b*');

    const cancelled = consumeSecretInput(edited.value, '\u0003');
    assert.equal(cancelled.cancelled, true);
    assert.equal(cancelled.completed, false);
  });
});
