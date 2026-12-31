import type { CSSProperties, ReactNode } from 'react';
import { DeviceFrame } from '../../../shared/device/DeviceFrame';
import {
  DEVICE_PROFILES,
  isDeviceProfileId,
  type DeviceProfile,
} from '../../../shared/device/profiles';
import type { DeviceChoice } from '../../globals/definitions';

type SafeAreaStyle = CSSProperties & {
  '--device-safe-top': string;
  '--device-safe-bottom': string;
};

/*
 * The insets go to the themed canvas (preview.css): padding here would show the
 * bare screen above the story.
 */
function safeAreaStyle(profile: DeviceProfile): SafeAreaStyle {
  return {
    '--device-safe-top': `${profile.safeArea.top}px`,
    '--device-safe-bottom': `${profile.safeArea.bottom}px`,
  };
}

export function DeviceStage({ device, children }: { device: DeviceChoice; children: ReactNode }) {
  if (!isDeviceProfileId(device)) {
    return <>{children}</>;
  }

  const profile = DEVICE_PROFILES[device];

  return (
    <div className="nui-device-stage">
      <DeviceFrame profile={profile}>
        <div className="nui-device-content" style={safeAreaStyle(profile)}>
          {children}
        </div>
      </DeviceFrame>
      <span className="nui-device-stage-label">{profile.label}</span>
    </div>
  );
}
