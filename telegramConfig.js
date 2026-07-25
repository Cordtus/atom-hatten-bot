const DEFAULT_TELEGRAM_API_ROOT = 'https://api.telegram.org';

export function getTelegramOptions(env = process.env) {
  let apiRoot = DEFAULT_TELEGRAM_API_ROOT;

  if (env.TELEGRAM_API_ROOT) {
    apiRoot = env.TELEGRAM_API_ROOT.replace(/\/+$/, '');
    const protocol = new URL(apiRoot).protocol;

    if (protocol !== 'http:' && protocol !== 'https:') {
      throw new TypeError('TELEGRAM_API_ROOT must use HTTP or HTTPS');
    }
  }

  return {
    telegram: {
      apiRoot,
    },
  };
}
