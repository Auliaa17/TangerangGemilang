import { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { useColors, type ThemeColors } from '../contexts/ThemeContext';

export function useStyles<T extends StyleSheet.NamedStyles<T>>(
  factory: (c: ThemeColors) => T
): T {
  const c = useColors();
  return useMemo(() => StyleSheet.create(factory(c)), [c]);
}
