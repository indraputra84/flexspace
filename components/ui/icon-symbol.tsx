// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { SymbolWeight, SymbolViewProps } from 'expo-symbols';
import { ComponentProps } from 'react';
import { OpaqueColorValue, type StyleProp, type TextStyle } from 'react-native';

type IconMapping = Record<SymbolViewProps['name'], ComponentProps<typeof MaterialIcons>['name']>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * SF Symbols → Material Icons mapping.
 * Add new icons here as needed.
 *
 * @see Material Icons: https://icons.expo.fyi
 * @see SF Symbols: https://developer.apple.com/sf-symbols/
 */
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  'person.fill': 'person',
  'magnifyingglass': 'search',
  'bell.fill': 'notifications',
  'gearshape.fill': 'settings',
  'plus': 'add',
  'heart.fill': 'favorite',
  'star.fill': 'star',
  'mappin.and.ellipse': 'place',
  'calendar': 'event',
  'clock.fill': 'schedule',
} as IconMapping;

/**
 * Cross-platform icon component.
 * Uses native SF Symbols on iOS, MaterialIcons on Android/web.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}

export type { IconSymbolName };
