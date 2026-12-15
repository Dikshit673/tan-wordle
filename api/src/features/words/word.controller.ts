import { z } from 'zod';

import { asyncHandler } from '../../shared/http/asyncHandler.js';
import {
  sendApiResponse,
  throwApiError,
} from '../../shared/http/sendResponse.js';
import { encryptWord } from './crypto.js';
import { generateHint } from './hints.js';
import { getWordsByLength } from './wordDictionary.js';

const requestedLengthSchema = z.string().regex(/^[3-8]$/);

export const getWord = asyncHandler(async (req, res) => {
  const parsedLength = requestedLengthSchema.safeParse(req.query['length']);
  if (!parsedLength.success) {
    return throwApiError(400, 'length must be an integer from 3 to 8');
  }

  const length = Number(parsedLength.data);
  const words = getWordsByLength(length);

  if (!words || words.length === 0) {
    return throwApiError(404, `No words found for length ${length}`);
  }

  const randomWordIndex = Math.floor(Math.random() * words.length);
  const word = words[randomWordIndex];
  if (!word) {
    return throwApiError(500, 'Failed to select a random word');
  }
  const encryptedWord = encryptWord(word);

  return sendApiResponse(res, 200, 'Success', {
    length,
    hint: generateHint(word),
    word: encryptedWord,
  });
});
