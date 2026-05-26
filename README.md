# thumb-a-b-tester

Stop guessing which thumbnail will perform best! This CLI takes up to 5 image paths, mocks running a vision model on them (checking contrast, face presence, etc.), and uses an LLM to predict CTR and rank them.

## Getting Started

1. Set your `OPENAI_API_KEY`.
2. Run the tool:
   ```bash
   node bin/cli.js <img1> <img2> ... (up to 5)
   ```

## Example
```bash
node bin/cli.js thumb1.jpg thumb2.jpg thumb_with_big_text.png
```

May the highest CTR win!
