import fs from 'node:fs';
import path from 'node:path';

const wordMapPath = path.join(process.cwd(), 'wordMap.json');

if (!fs.existsSync(wordMapPath)) {
  throw new Error('wordMap.json not found. Run: npm run generate:words');
}

const wordMap = JSON.parse(
  fs.readFileSync(wordMapPath, 'utf8')
) as Record<string, string[]>;

export const getWordsByLength = (length: number): string[] | undefined =>
  wordMap[String(length)];
