import { DEVICE_PROFILE_ID, type DeviceProfileId } from './profileId';

export const CAMERA_CUTOUT = { island: 'island', punchHole: 'punch-hole', bezel: 'bezel' } as const;

export type CameraCutout = (typeof CAMERA_CUTOUT)[keyof typeof CAMERA_CUTOUT];

export const SIDE_BUTTON = {
  action: 'action',
  volumeUp: 'volume-up',
  volumeDown: 'volume-down',
  power: 'power',
  top: 'top',
} as const;

export type SideButton = (typeof SIDE_BUTTON)[keyof typeof SIDE_BUTTON];

export const HOME_AFFORDANCE = { indicator: 'indicator', gestureBar: 'gesture-bar' } as const;

export type HomeAffordance = (typeof HOME_AFFORDANCE)[keyof typeof HOME_AFFORDANCE];

/**
 * Sizes are CSS pixels of the drawn device; `logicalWidth` is the width the
 * content is laid out at before it is scaled.
 */
export interface DeviceProfile {
  id: DeviceProfileId;
  label: string;
  logicalWidth: number;
  width: number;
  height: number;
  radius: number;
  band: number;
  bezel: number;
  camera: CameraCutout;
  home: HomeAffordance;
  buttons: ReadonlyArray<SideButton>;
  safeArea: { top: number; bottom: number };
}

export const DEVICE_PROFILES: Record<DeviceProfileId, DeviceProfile> = {
  iphone: {
    id: DEVICE_PROFILE_ID.iphone,
    label: 'iPhone 16 Pro',
    logicalWidth: 393,
    width: 300,
    height: 624,
    radius: 50,
    band: 3.5,
    bezel: 9,
    camera: CAMERA_CUTOUT.island,
    home: HOME_AFFORDANCE.indicator,
    buttons: [SIDE_BUTTON.action, SIDE_BUTTON.volumeUp, SIDE_BUTTON.volumeDown, SIDE_BUTTON.power],
    safeArea: { top: 59, bottom: 34 },
  },
  pixel: {
    id: DEVICE_PROFILE_ID.pixel,
    label: 'Pixel 9',
    logicalWidth: 412,
    width: 300,
    height: 640,
    radius: 38,
    band: 3,
    bezel: 8,
    camera: CAMERA_CUTOUT.punchHole,
    home: HOME_AFFORDANCE.gestureBar,
    buttons: [SIDE_BUTTON.power, SIDE_BUTTON.volumeUp],
    safeArea: { top: 40, bottom: 24 },
  },
  ipad: {
    id: DEVICE_PROFILE_ID.ipad,
    label: 'iPad mini',
    logicalWidth: 744,
    width: 520,
    height: 760,
    radius: 30,
    band: 3,
    bezel: 18,
    camera: CAMERA_CUTOUT.bezel,
    home: HOME_AFFORDANCE.indicator,
    buttons: [SIDE_BUTTON.top, SIDE_BUTTON.volumeUp, SIDE_BUTTON.volumeDown],
    safeArea: { top: 24, bottom: 20 },
  },
};

export function isDeviceProfileId(value: string): value is DeviceProfileId {
  return value in DEVICE_PROFILES;
}
