import { Platform } from 'react-native';

export const isAndroid = Platform.select({ android: true, default: false });
