const DEFAULT_TELEGRAM_API_ROOT = 'https://api.telegram.org';

export function getTelegramOptions(env = process.env) {
  let apiRoot = DEFAULT_TELEGRAM_API_ROOT;

  if (env.TELEGRAM_API_ROOT) {
    apiRoot = env.TELEGRAM_API_ROOT.replace(/\/+$/, '');
    new URL(apiRoot);
  }

  return {
    telegram: {
      apiRoot,
    },
  };
}
