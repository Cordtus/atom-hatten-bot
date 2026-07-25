# Atom Hatten Bot

And just like that...

## Telegram API configuration

Set `BOT_TOKEN` and `TARGET_CHAT_ID` in the bot's environment. During
development, omit `TELEGRAM_API_ROOT` to use the public Telegram API at
`https://api.telegram.org`.

Production uses the local Telegram Bot API server:

```sh
TELEGRAM_API_ROOT=http://tgbotapi.lxd:8081
```

The configured API root must be a valid URL. A trailing slash is accepted and
removed before the value is passed to Telegraf.
