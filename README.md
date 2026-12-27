# Audio’s Last Exam

**A Benchmark for Superhuman Auditory Intelligence**

[Open the website](https://wentingzou.github.io/audio-last-exam/) · [Browse all tasks](https://wentingzou.github.io/audio-last-exam/tasks.html) · [View the leaderboard](https://wentingzou.github.io/audio-last-exam/leaderboard13.html)

Audio’s Last Exam tests three listening abilities across 108 tasks in 11 domains.

- **Sensitivity** — Can a listener detect a faint sound or distinguish two nearly identical recordings?
- **Capacity** — Can a listener keep track of multiple sounds at once?
- **Decoding** — Can a listener infer what happened from the sounds it produced?

## Verification

A model writes a JSON object with one answer field to `/workspace/answer.json`. The verifier checks each required value, including its position when order matters and any allowed numerical tolerance. Missing or invalid answers score zero. The leaderboard shows the overall result and separate scores for the 19 standard and 89 exploratory tasks. Answers entered on the website are for practice and do not change the leaderboard.

[Read the evaluation protocol](https://wentingzou.github.io/audio-last-exam/protocol.html)

## Local preview

From the repository root, run the following command with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [the local website](http://127.0.0.1:8000/). No build step is required.

## Updating the website

GitHub Pages publishes the [docs](docs/) directory on `main`. The [entry page](docs/index.html) opens [the V13 homepage](docs/edition13.html). The [media](docs/media/) and [fonts](docs/type/) use relative paths. Keep those paths intact when editing and push the changes to `main` to publish an update.
