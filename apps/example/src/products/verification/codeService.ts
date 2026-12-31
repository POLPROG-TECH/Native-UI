import { wait } from '../shared/simulatedService';

const CODES = ['482915', '730264', '159037'] as const;

export const CODE_LENGTH = 6;

export function codeOfMessage(messageNumber: number): string {
  return CODES[messageNumber % CODES.length] ?? CODES[0];
}

export async function isCodeAccepted(code: string, messageNumber: number): Promise<boolean> {
  await wait();

  return code === codeOfMessage(messageNumber);
}
