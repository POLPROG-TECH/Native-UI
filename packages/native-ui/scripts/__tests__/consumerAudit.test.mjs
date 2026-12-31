import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { auditFile, isUiFile, summarize } from '../shared/consumerAudit.mjs';
import { formatReport } from '../shared/consumerAuditReport.mjs';

const MIXED_SCREEN = `
import { View, Text as RNText, StyleSheet } from 'react-native';
import { Button } from '@polprog/native-ui';
import { Box } from '@polprog/native-ui/primitives/Box';

export const Screen = () => (
  <View style={{ padding: 16, color: '#fff', backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
    <View />
    <Box gap={theme.spacing[16]} />
  </View>
);

const styles = StyleSheet.create({ title: { fontSize: 20, fontWeight: '600', borderRadius: 8 } });
`;

const CLEAN_SCREEN = `import { Button, Text } from '@polprog/native-ui';\n`;

const audit = (path, content) => auditFile({ path, content });

describe('GIVEN the files of an app', () => {
  describe('WHEN the ones that draw something are chosen', () => {
    it('THEN screens and components are kept', () => {
      assert.deepEqual(['App.tsx', 'screens/Home.jsx', 'apiKeys/Panel.tsx'].filter(isUiFile), [
        'App.tsx',
        'screens/Home.jsx',
        'apiKeys/Panel.tsx',
      ]);
    });

    it('THEN tests, typings, logic and other files are left out', () => {
      const others = [
        'screens/Home.test.tsx',
        'types.d.ts',
        '__tests__/Home.tsx',
        'api/client.ts',
        'features/cart/hooks/useCart.ts',
        'logo.png',
      ];

      assert.deepEqual(others.filter(isUiFile), []);
    });
  });
});

describe('GIVEN a screen that mixes React Native and the library', () => {
  describe('WHEN it is audited', () => {
    it('THEN imports, raw components in use and literal style values are counted', () => {
      assert.deepEqual(audit('Screen.tsx', MIXED_SCREEN), {
        path: 'Screen.tsx',
        reactNativeImports: 3,
        nativeUiImports: 2,
        rawUsage: { '<View>': 2, 'StyleSheet.create': 1 },
        hardcoded: { spacing: 1, colors: 2, fontSize: 1, fontWeight: 1, borderRadius: 1 },
        numericSpacing: 1,
      });
    });
  });
});

describe('GIVEN the audited files of an app', () => {
  const files = [audit('Screen.tsx', MIXED_SCREEN), audit('Clean.tsx', CLEAN_SCREEN)];

  describe('WHEN they are summarized', () => {
    it('THEN adoption is the share of the library among all imports', () => {
      const { adoption, nativeUiImports, reactNativeImports } = summarize(files);

      assert.equal(nativeUiImports, 4);
      assert.equal(reactNativeImports, 3);
      assert.equal(adoption.toFixed(1), '57.1');
    });
  });

  describe('WHEN the report is written', () => {
    it('THEN it grades the app and names only the files with findings', () => {
      const report = formatReport('shop', files);

      assert.match(report, /App: shop\n {2}Score: C \(57\.1%\)/);
      assert.match(report, /Screen\.tsx: 2 <View>, 1 StyleSheet\.create/);
      assert.match(report, /Screen\.tsx \(spacing: 1, colors: 2, fontSize: 1/);
      assert.doesNotMatch(report, /Clean\.tsx/);
    });
  });
});

describe('GIVEN an app without any import or literal', () => {
  describe('WHEN the report is written', () => {
    it('THEN nothing is divided by zero and nothing is reported', () => {
      const report = formatReport('empty', [audit('App.tsx', 'export {};')]);

      assert.match(report, /Score: D \(0\.0%\)/);
      assert.match(report, /Token compliance: 100\.0%/);
      assert.match(report, /Raw React Native usage: none found\./);
      assert.match(report, /Hardcoded values: none found\./);
    });
  });
});

describe('GIVEN more files with raw components than the report lists', () => {
  describe('WHEN the report is written', () => {
    it('THEN the files with the most uses come first and the rest is counted', () => {
      const screen = (uses) => `import { View } from 'react-native';\n${'<View />\n'.repeat(uses)}`;
      const files = Array.from({ length: 22 }, (_, index) =>
        audit(`Screen${index + 1}.tsx`, screen(index + 1)),
      );
      const lines = formatReport('big', files).split('\n');
      const first = lines.indexOf('Raw React Native usage (should migrate):') + 1;

      assert.equal(lines[first], '  Screen22.tsx: 22 <View>');
      assert.equal(lines[first + 20], '  ... and 2 more files');
    });
  });
});
