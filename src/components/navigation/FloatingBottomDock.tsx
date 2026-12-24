import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../../state/AppContext';
import { useTheme } from '../../theme/ThemeContext';
import { typography } from '../../theme/tokens';
import { MainTabName } from '../../types';
import { GridIcon, PlusIcon, ReceiptIcon, SettleIcon, UserIcon } from '../icons/Icons';

const LEFT_TABS: { key: MainTabName; label: string }[] = [
  { key: 'HomeDashboard', label: 'Home' },
  { key: 'ExpensesList', label: 'Expenses' },
];

const RIGHT_TABS: { key: MainTabName; label: string }[] = [
  { key: 'SettleUp', label: 'Settle' },
  { key: 'ProfileUpiSettings', label: 'Profile' },
];

export function FloatingBottomDock() {
  const { currentRoute, navigate, resetTo } = useApp();
  const { colors, shadows } = useTheme();
  const insets = useSafeAreaInsets();
  const fabScale = useRef(new Animated.Value(1)).current;

  const isActive = (key: MainTabName) => {
    if (key === 'HomeDashboard' && currentRoute === 'SummaryBalances') return true;
    return currentRoute === key;
  };

  const renderIcon = (key: MainTabName, active: boolean) => {
    const color = active
      ? colors.mode === 'dark'
        ? colors.lime
        : '#3F5500'
      : colors.textMuted;
    switch (key) {
      case 'HomeDashboard':
        return <GridIcon size={20} color={color} />;
      case 'ExpensesList':
        return <ReceiptIcon size={20} color={color} />;
      case 'SettleUp':
        return <SettleIcon size={20} color={color} />;
      case 'ProfileUpiSettings':
        return <UserIcon size={20} color={color} />;
    }
  };

  const renderTab = (tab: { key: MainTabName; label: string }) => {
    const active = isActive(tab.key);
    return (
      <Pressable
        key={tab.key}
        onPress={() => resetTo(tab.key)}
        style={({ pressed }) => [
          styles.tabBtn,
          {
            backgroundColor: active ? colors.limeSoftBg : 'transparent',
            borderColor: active ? colors.limeBorder : 'transparent',
            transform: [{ scale: pressed ? 0.92 : 1 }],
          },
        ]}>
        {renderIcon(tab.key, active)}
        <Text
          numberOfLines={1}
          style={[
            typography.labelSm,
            {
              fontSize: 10,
              color: active
                ? colors.mode === 'dark'
                  ? colors.lime
                  : '#3F5500'
                : colors.textMuted,
              marginTop: 2,
            },
          ]}>
          {tab.label}
        </Text>
      </Pressable>
    );
  };

  return (
    <View
      pointerEvents="box-none"
      style={[styles.outer, { bottom: Math.max(insets.bottom, 12) + 8 }]}>
      <View
        style={[
          styles.dock,
          shadows.dock,
          {
            backgroundColor: colors.dockBg,
            borderColor: colors.dockBorder,
            borderTopColor: colors.borderTopHighlight,
          },
        ]}>
        {LEFT_TABS.map(renderTab)}

        <View style={styles.fabSpacer}>
          <Animated.View style={[styles.fabAnchor, { transform: [{ scale: fabScale }] }]}>
            <Pressable
              accessibilityLabel="Quick add expense"
              onPress={() => navigate('AddExpense')}
              onPressIn={() =>
                Animated.spring(fabScale, { toValue: 0.9, speed: 40, useNativeDriver: true }).start()
              }
              onPressOut={() =>
                Animated.spring(fabScale, { toValue: 1, speed: 24, bounciness: 10, useNativeDriver: true }).start()
              }
              style={[
                styles.fab,
                {
                  backgroundColor: colors.lime,
                  borderColor: colors.canvas,
                  shadowColor: colors.mode === 'dark' ? '#000000' : '#BEF226',
                  shadowOffset: { width: 0, height: 3 },
                  shadowOpacity: colors.mode === 'dark' ? 0.42 : 0.35,
                  shadowRadius: 6,
                  elevation: 5,
                },
              ]}>
              <PlusIcon size={24} color={colors.onLime} />
            </Pressable>
          </Animated.View>
        </View>

        {RIGHT_TABS.map(renderTab)}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    position: 'absolute',
    left: 16,
    right: 16,
    alignItems: 'center',
    zIndex: 120,
  },
  dock: {
    width: '100%',
    height: 68,
    borderRadius: 34,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  tabBtn: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2,
  },
  fabSpacer: {
    width: 68,
    height: 68,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fabAnchor: {
    width: 58,
    height: 58,
    marginTop: -24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fab: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 3.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
