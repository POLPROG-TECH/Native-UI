import type { HapticsInterface } from '../../src/utils/haptics';

export function createHapticsMock(): jest.Mocked<HapticsInterface> {
  return {
    light: jest.fn(),
    medium: jest.fn(),
    success: jest.fn(),
    warning: jest.fn(),
    error: jest.fn(),
  };
}
