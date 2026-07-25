import assert from 'node:assert/strict';
import test from 'node:test';

import * as telegramConfig from '../telegramConfig.js';

test('uses the public Telegram API root when none is configured', () => {
  assert.equal(typeof telegramConfig.getTelegramOptions, 'function');

  assert.deepEqual(telegramConfig.getTelegramOptions({}), {
    telegram: {
      apiRoot: 'https://api.telegram.org',
    },
  });
});

test('uses a configured local Telegram API root without a trailing slash', () => {
  assert.deepEqual(
    telegramConfig.getTelegramOptions({
      TELEGRAM_API_ROOT: 'http://tgbotapi.lxd:8081/',
    }),
    {
      telegram: {
        apiRoot: 'http://tgbotapi.lxd:8081',
      },
    },
  );
});

test('rejects a malformed configured Telegram API root', () => {
  assert.throws(
    () =>
      telegramConfig.getTelegramOptions({
        TELEGRAM_API_ROOT: 'not a URL',
      }),
    TypeError,
  );
});
