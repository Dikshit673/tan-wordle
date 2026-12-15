import { asyncHandler } from '../../shared/http/asyncHandler.js';
import { sendApiResponse } from '../../shared/http/sendResponse.js';

export const baseController = asyncHandler(async (_, res) => {
  return sendApiResponse(res, 200, 'Hello from API!', null);
});

export const healthController = asyncHandler(async (_, res) => {
  return sendApiResponse(res, 200, 'health OK', null);
});
