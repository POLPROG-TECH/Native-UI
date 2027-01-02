const Platform = {
  OS: 'ios',
  select: (obj) => obj[Platform.OS] ?? obj.default ?? obj.ios ?? {},
};

const Alert = {
  alert: jest.fn(),
  prompt: jest.fn(),
};

const WINDOW_METRICS = { width: 375, height: 812, scale: 2, fontScale: 1 };

const useWindowDimensions = () => ({ ...WINDOW_METRICS });

const Dimensions = {
  get: (_which) => ({ ...WINDOW_METRICS }),
  addEventListener: () => ({ remove: () => {} }),
};

const useColorScheme = () => 'light';

const I18nManager = { isRTL: false };

const Keyboard = {
  addListener: () => ({ remove: () => {} }),
  dismiss: () => {},
};

const PanResponder = {
  create: () => ({ panHandlers: {} }),
};

/* `changeTo` belongs to the mock: it moves the app to another state, as the system would. */
const appStateListeners = new Set();
const AppState = {
  currentState: 'active',
  addEventListener: (_event, listener) => {
    appStateListeners.add(listener);

    return { remove: () => appStateListeners.delete(listener) };
  },
  changeTo: (state) => {
    AppState.currentState = state;
    appStateListeners.forEach((listener) => listener(state));
  },
};

const AccessibilityInfo = {
  isScreenReaderEnabled: () => Promise.resolve(false),
  isReduceMotionEnabled: () => Promise.resolve(false),
  addEventListener: () => ({ remove: () => {} }),
  announceForAccessibility: () => {},
};

module.exports = {
  Platform,
  Alert,
  Dimensions,
  useWindowDimensions,
  useColorScheme,
  I18nManager,
  Keyboard,
  PanResponder,
  AppState,
  AccessibilityInfo,
};
