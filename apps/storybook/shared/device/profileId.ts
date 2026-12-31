/** Separate from `profiles.ts`, so the manager bundle does not carry the geometry. */
export const DEVICE_PROFILE_ID = { iphone: 'iphone', pixel: 'pixel', ipad: 'ipad' } as const;

export type DeviceProfileId = (typeof DEVICE_PROFILE_ID)[keyof typeof DEVICE_PROFILE_ID];
