import chalk from 'chalk';
import 'dotenv/config';
import OpenAI from 'openai';
import path from 'path';

const delay = ms => new Promise(res => setTimeout(res, ms));

export async function rankThumbnails(images) {
  console.log(chalk.blue(`[1/3] Loading ${images.length} thumbnails...`));
  await delay(1000);

  console.log(chalk.blue(`[2/3] Mocking vision model analysis on images...`));
  const mockAnalysis = images.map((img, i) => {
    const filename = path.basename(img);
    return {
      file: filename,
      contrast: Math.floor(Math.random() * 50) + 50, // 50-100
      facePresence: Math.random() > 0.3 ? 'Yes (high emotion)' : 'No',
      textReadability: Math.floor(Math.random() * 50) + 50,
    };
  });
  
  mockAnalysis.forEach(a => {
    console.log(chalk.gray(` - ${a.file}: Contrast=${a.contrast}, Face=${a.facePresence}, Text=${a.textReadability}`));
  });
  await delay(1500);

  console.log(chalk.blue(`[3/3] Asking LLM to predict CTR and rank them...`));
  
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error(chalk.red('\nError: OPENAI_API_KEY not found. Using fallback mock ranking.'));
    console.log(chalk.magenta('\n=== Thumbnail Ranking ===\n'));
    mockAnalysis.sort((a, b) => b.contrast - a.contrast).forEach((a, i) => {
      console.log(`${i+1}. ${a.file} (Est. CTR: ${(Math.random()*10 + 2).toFixed(1)}%)`);
    });
    return;
  }

  const openai = new OpenAI({ apiKey });

  const prompt = `I have analyzed ${images.length} YouTube thumbnails using a vision model. Here are the stats:
${JSON.stringify(mockAnalysis, null, 2)}

Based on YouTube best practices (high contrast, emotional faces, readable text), predict a realistic CTR (Click-Through Rate) percentage for each, and rank them from best to worst. Provide a brief explanation for your #1 pick.`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
    });
    const result = response.choices[0].message.content;
    console.log(chalk.magenta(`\n=== CTR Prediction & Ranking ===\n`));
    console.log(result);
    console.log(chalk.magenta('\n================================\n'));
  } catch (error) {
    console.error(chalk.red(`OpenAI API error: ${error.message}`));
  }
}
