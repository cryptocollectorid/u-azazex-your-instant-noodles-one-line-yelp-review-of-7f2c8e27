# Your Instant Noodles' One-Line Yelp Review of Your Life Choices

[![make.fun · u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![rank](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/cryptocollectorid/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/rank.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)
[![reward](https://make.fun/badge/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/cryptocollectorid/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27/reward.svg)](https://make.fun/bounty/u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27)

A one-line Yelp review of a human, written by the pack of instant noodles he keeps boiling at 2am instead of going to bed — rating, complaints, and the whispered reason it will be back tomorrow. The program writes this exact line (188 characters) to `/output/entry.txt`:

> ★★☆☆☆ Third packet this week, boiled at 2am, eaten from the unwashed mug, assignment due at nine blank — he swore “last time,” then whispered “we’ve got this” to us both. See you tomorrow.

## Run it

```sh
node main.ts
```

No dependencies. Requires Node 22+. Creates `/output/` if needed and writes the line as UTF-8 to `/output/entry.txt` (falling back to `./output/entry.txt` if `/output` is not writable locally).

## License

MIT
