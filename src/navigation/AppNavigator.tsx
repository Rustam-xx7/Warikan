import React, { useEffect, useRef } from 'react';
import { Animated, BackHandler, Easing, StatusBar, StyleSheet, View } from 'react-native';
import { FloatingBottomDock } from '../components/navigation/FloatingBottomDock';
import { ToastHost } from '../components/ui/ToastHost';
import { AddExpenseScreen } from '../screens/AddExpenseScreen';
import { ConfirmPaymentScreen } from '../screens/ConfirmPaymentScreen';
import { CreateOrJoinRoomScreen } from '../screens/CreateOrJoinRoomScreen';
import { CreateRoomScreen } from '../screens/CreateRoomScreen';
import { EmptyStatesScreen } from '../screens/EmptyStatesScreen';
import { ExpenseDetailScreen } from '../screens/ExpenseDetailScreen';
import { ExpensesListScreen } from '../screens/ExpensesListScreen';
import { HomeDashboardScreen } from '../screens/HomeDashboardScreen';
import { LoginSignUpScreen } from '../screens/LoginSignUpScreen';
import { PayViaUpiSheet } from '../screens/PayViaUpiSheet';
import { ProfileUpiSettingsScreen } from '../screens/ProfileUpiSettingsScreen';
import { RoomCreatedInviteScreen } from '../screens/RoomCreatedInviteScreen';
import { SettleUpScreen } from '../screens/SettleUpScreen';
import { SplashWelcomeScreen } from '../screens/SplashWelcomeScreen';
import { SummaryBalancesScreen } from '../screens/SummaryBalancesScreen';
import { useApp } from '../state/AppContext';
import { useTheme } from '../theme/ThemeContext';
import { RouteName } from '../types';

const DOCK_ROUTES: RouteName[] = [
  'HomeDashboard',
  'ExpensesList',
  'SummaryBalances',
  'SettleUp',
  'ProfileUpiSettings',
];

function renderScreen(route: RouteName) {
  switch (route) {
    case 'SplashWelcome':
      return <SplashWelcomeScreen />;
    case 'LoginSignUp':
      return <LoginSignUpScreen />;
    case 'CreateOrJoinRoom':
      return <CreateOrJoinRoomScreen />;
    case 'CreateRoom':
      return <CreateRoomScreen />;
    case 'RoomCreatedInvite':
      return <RoomCreatedInviteScreen />;
    case 'HomeDashboard':
      return <HomeDashboardScreen />;
    case 'AddExpense':
      return <AddExpenseScreen />;
    case 'ExpensesList':
      return <ExpensesListScreen />;
    case 'ExpenseDetail':
      return <ExpenseDetailScreen />;
    case 'SummaryBalances':
      return <SummaryBalancesScreen />;
    case 'SettleUp':
      return <SettleUpScreen />;
    case 'ConfirmPayment':
      return <ConfirmPaymentScreen />;
    case 'ProfileUpiSettings':
      return <ProfileUpiSettingsScreen />;
    case 'EmptyStates':
      return <EmptyStatesScreen />;
    default:
      return <HomeDashboardScreen />;
  }
}

export function AppNavigator() {
  const { currentRoute, stack, goBack, paySheet, closePaySheet } = useApp();
  const { colors, mode } = useTheme();
  const prevDepth = useRef(stack.length);

  const transition = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const isPush = stack.length >= prevDepth.current;
    prevDepth.current = stack.length;
    transition.setValue(0);
    Animated.timing(transition, {
      toValue: 1,
      duration: 280,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
    void isPush;
  }, [currentRoute, stack.length, transition]);

  // Android hardware back button handling
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (paySheet) {
        closePaySheet();
        return true;
      }
      if (stack.length > 1) {
        goBack();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [closePaySheet, goBack, paySheet, stack.length]);

  const showDock = DOCK_ROUTES.includes(currentRoute);

  const translateX = transition.interpolate({
    inputRange: [0, 1],
    outputRange: [22, 0],
  });

  return (
    <View style={[styles.root, { backgroundColor: colors.canvas }]}>
      <StatusBar barStyle={mode === 'dark' ? 'light-content' : 'dark-content'} />

      <Animated.View
        key={currentRoute}
        style={[
          styles.screenWrap,
          {
            opacity: transition,
            transform: [{ translateX }],
          },
        ]}>
        {renderScreen(currentRoute)}
      </Animated.View>

      {showDock ? <FloatingBottomDock /> : null}
      <PayViaUpiSheet />
      <ToastHost />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  screenWrap: { flex: 1 },
});
