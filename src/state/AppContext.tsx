import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import {
  billingCycles,
  initialExpenses,
  initialMembers,
  initialRooms,
  initialSettlements,
} from '../data/mockData';
import {
  Expense,
  ExpenseCategory,
  Member,
  PaySheetPayload,
  Room,
  RouteName,
  Settlement,
  SplitMode,
  ToastItem,
} from '../types';
import { generateRoomCode, getInitials } from '../utils/format';

interface AppContextValue {
  // Navigation
  stack: RouteName[];
  currentRoute: RouteName;
  navigate: (route: RouteName) => void;
  replace: (route: RouteName) => void;
  goBack: () => void;
  resetTo: (route: RouteName) => void;

  // Selections
  selectedExpenseId: string;
  setSelectedExpenseId: (id: string) => void;
  selectedSettlementId: string;
  setSelectedSettlementId: (id: string) => void;
  paySheet: PaySheetPayload | null;
  openPaySheet: (payload: PaySheetPayload) => void;
  closePaySheet: () => void;

  // Domain state (frontend mock store)
  rooms: Room[];
  activeRoom: Room;
  selectRoom: (roomId: string) => void;
  activeCycleId: string;
  activeCycle: { id: string; label: string; short: string; status: string };
  selectCycle: (cycleId: string) => void;
  members: Member[];
  addMember: (nameOrPhone: string) => void;
  removeMember: (memberId: string) => void;
  createRoom: (payload: { name: string; vibeIndex: number; currency: 'INR' | 'USD' | 'EUR'; cycleLabel: string }) => void;

  expenses: Expense[];
  addExpense: (payload: {
    title: string;
    amount: number;
    category: ExpenseCategory;
    paidById: string;
    splitMode: SplitMode;
    participantIds: string[];
  }) => void;
  deleteExpense: (expenseId: string) => void;
  pingExpenseShare: (expenseId: string, memberId: string) => void;
  pingAllPendingOnExpense: (expenseId: string) => void;

  settlements: Settlement[];
  markSettlementPaid: (settlementId: string) => void;
  confirmSettlementReceived: (settlementId: string) => void;
  markSettlementNotReceived: (settlementId: string) => void;

  // Profile & Settings
  autoEmbedQr: boolean;
  setAutoEmbedQr: (v: boolean) => void;
  biometricsEnabled: boolean;
  setBiometricsEnabled: (v: boolean) => void;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (v: boolean) => void;
  currency: 'INR' | 'USD' | 'EUR';
  cycleCurrency: () => void;

  // Derived helpers
  getMember: (memberId: string) => Member | undefined;

  // Toast
  toast: ToastItem | null;
  showToast: (message: string, tone?: ToastItem['tone']) => void;
  hideToast: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const MEMBER_COLORS = ['#60A5FA', '#F472B6', '#34D399', '#A78BFA', '#FBBF24', '#FB7185'];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [stack, setStack] = useState<RouteName[]>(['SplashWelcome']);
  const [selectedExpenseId, setSelectedExpenseId] = useState<string>(initialExpenses[0].id);
  const [selectedSettlementId, setSelectedSettlementId] = useState<string>('s2');
  const [paySheet, setPaySheet] = useState<PaySheetPayload | null>(null);

  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [activeRoomId, setActiveRoomId] = useState<string>(initialRooms[0].id);
  const [activeCycleId, setActiveCycleId] = useState<string>(billingCycles[0].id);
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const [settlements, setSettlements] = useState<Settlement[]>(initialSettlements);

  const [autoEmbedQr, setAutoEmbedQr] = useState<boolean>(true);
  const [biometricsEnabled, setBiometricsEnabled] = useState<boolean>(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState<boolean>(true);
  const [currency, setCurrency] = useState<'INR' | 'USD' | 'EUR'>('INR');

  const [toast, setToast] = useState<ToastItem | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastIdRef = useRef<number>(1);

  const showToast = useCallback((message: string, tone: ToastItem['tone'] = 'lime') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    const id = toastIdRef.current++;
    setToast({ id, message, tone });
    toastTimerRef.current = setTimeout(() => {
      setToast(prev => (prev && prev.id === id ? null : prev));
    }, 2600);
  }, []);

  const hideToast = useCallback(() => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast(null);
  }, []);

  const navigate = useCallback((route: RouteName) => {
    setStack(prev => (prev[prev.length - 1] === route ? prev : [...prev, route]));
  }, []);

  const replace = useCallback((route: RouteName) => {
    setStack(prev => [...prev.slice(0, -1), route]);
  }, []);

  const goBack = useCallback(() => {
    setStack(prev => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const resetTo = useCallback((route: RouteName) => {
    setStack([route]);
  }, []);

  const activeRoom = useMemo(
    () => rooms.find(r => r.id === activeRoomId) || rooms[0],
    [rooms, activeRoomId],
  );

  const activeCycle = useMemo(
    () => billingCycles.find(c => c.id === activeCycleId) || billingCycles[0],
    [activeCycleId],
  );

  const getMember = useCallback(
    (memberId: string) => members.find(m => m.id === memberId),
    [members],
  );

  const selectRoom = useCallback(
    (roomId: string) => {
      setActiveRoomId(roomId);
      const found = rooms.find(r => r.id === roomId);
      if (found) showToast(`Switched to ${found.name}`);
    },
    [rooms, showToast],
  );

  const selectCycle = useCallback(
    (cycleId: string) => {
      setActiveCycleId(cycleId);
      const found = billingCycles.find(c => c.id === cycleId);
      if (found) showToast(`Viewing ${found.label}`);
    },
    [showToast],
  );

  const addMember = useCallback(
    (nameOrPhone: string) => {
      const trimmed = nameOrPhone.trim();
      if (!trimmed) return;
      const isPhone = /^[+\d\s-]+$/.test(trimmed);
      const id = `m${Date.now()}`;
      const name = isPhone ? `Flatmate ${members.length}` : trimmed;
      const first = name.split(' ')[0];
      const next: Member = {
        id,
        name,
        shortName: first,
        initials: getInitials(name),
        phone: isPhone ? trimmed : '+91 98' + String(Math.floor(10000000 + Math.random() * 89999999)),
        email: `${first.toLowerCase()}@example.com`,
        upiId: `${first.toLowerCase()}@okaxis`,
        color: MEMBER_COLORS[members.length % MEMBER_COLORS.length],
        joined: false,
        roomWeight: 1,
      };
      setMembers(prev => [...prev, next]);
      showToast(`Added ${next.name}`);
    },
    [members.length, showToast],
  );

  const removeMember = useCallback(
    (memberId: string) => {
      setMembers(prev => {
        const target = prev.find(m => m.id === memberId);
        if (!target || target.isCurrentUser) return prev;
        showToast(`Removed ${target.name}`, 'info');
        return prev.filter(m => m.id !== memberId);
      });
    },
    [showToast],
  );

  const createRoom = useCallback(
    (payload: { name: string; vibeIndex: number; currency: 'INR' | 'USD' | 'EUR'; cycleLabel: string }) => {
      const newRoom: Room = {
        id: `r${Date.now()}`,
        name: payload.name.trim() || 'Sunnyvale Apt #402',
        subtitle: `${members.length} Flatmates · Shared Nest`,
        code: generateRoomCode(payload.name || 'SUN-402'),
        vibeIndex: payload.vibeIndex,
        currency: payload.currency,
        cycleLabel: payload.cycleLabel,
      };
      setRooms(prev => [newRoom, ...prev]);
      setActiveRoomId(newRoom.id);
      setCurrency(payload.currency);
      showToast(`${newRoom.name} is live!`);
    },
    [members.length, showToast],
  );

  const addExpense = useCallback(
    (payload: {
      title: string;
      amount: number;
      category: ExpenseCategory;
      paidById: string;
      splitMode: SplitMode;
      participantIds: string[];
    }) => {
      const ids = payload.participantIds.length > 0 ? payload.participantIds : [payload.paidById];
      const perPerson = Number((payload.amount / ids.length).toFixed(2));
      const newExpense: Expense = {
        id: `e${Date.now()}`,
        refCode: `#WK-${Math.floor(1000 + Math.random() * 8999)}`,
        title: payload.title.trim() || 'Shared Expense',
        amount: payload.amount,
        category: payload.category,
        paidById: payload.paidById,
        dateLabel: 'Oct 24, 2024',
        dateGroup: 'Today, 24 Oct',
        timeLabel: 'Just now',
        splitMode: payload.splitMode,
        hasReceipt: false,
        shares: ids.map(memberId => ({
          memberId,
          amount: perPerson,
          status: memberId === payload.paidById ? 'payer' : 'pending',
        })),
      };
      setExpenses(prev => [newExpense, ...prev]);
      setSelectedExpenseId(newExpense.id);
      showToast(`Saved ${newExpense.title}!`);
    },
    [showToast],
  );

  const deleteExpense = useCallback(
    (expenseId: string) => {
      setExpenses(prev => prev.filter(e => e.id !== expenseId));
      showToast('Expense removed from ledger', 'coral');
    },
    [showToast],
  );

  const pingExpenseShare = useCallback(
    (expenseId: string, memberId: string) => {
      const person = members.find(m => m.id === memberId);
      setExpenses(prev =>
        prev.map(exp => {
          if (exp.id !== expenseId) return exp;
          return {
            ...exp,
            shares: exp.shares.map(s => (s.memberId === memberId ? { ...s, pinged: true } : s)),
          };
        }),
      );
      showToast(`Reminder sent to ${person ? person.name : 'flatmate'}!`);
    },
    [members, showToast],
  );

  const pingAllPendingOnExpense = useCallback(
    (expenseId: string) => {
      setExpenses(prev =>
        prev.map(exp => {
          if (exp.id !== expenseId) return exp;
          return {
            ...exp,
            shares: exp.shares.map(s => (s.status === 'pending' ? { ...s, pinged: true } : s)),
          };
        }),
      );
      showToast('Nudges sent via WhatsApp & Push!');
    },
    [showToast],
  );

  const markSettlementPaid = useCallback(
    (settlementId: string) => {
      setSettlements(prev =>
        prev.map(s =>
          s.id === settlementId ? { ...s, status: 'verifying', sentLabel: 'Marked paid · just now' } : s,
        ),
      );
      showToast('Payment marked as sent!');
    },
    [showToast],
  );

  const confirmSettlementReceived = useCallback(
    (settlementId: string) => {
      setSettlements(prev =>
        prev.map(s =>
          s.id === settlementId ? { ...s, status: 'settled', sentLabel: 'Cleared · just now' } : s,
        ),
      );
      showToast('Balance cleared! All square.');
    },
    [showToast],
  );

  const markSettlementNotReceived = useCallback(
    (settlementId: string) => {
      setSettlements(prev =>
        prev.map(s => (s.id === settlementId ? { ...s, status: 'awaiting' } : s)),
      );
      showToast('Flagged as not received yet', 'coral');
    },
    [showToast],
  );

  const cycleCurrency = useCallback(() => {
    setCurrency(prev => {
      const next = prev === 'INR' ? 'USD' : prev === 'USD' ? 'EUR' : 'INR';
      showToast(`Primary currency set to ${next}`);
      return next;
    });
  }, [showToast]);

  const openPaySheet = useCallback((payload: PaySheetPayload) => setPaySheet(payload), []);
  const closePaySheet = useCallback(() => setPaySheet(null), []);

  const currentRoute = stack[stack.length - 1];

  const value = useMemo<AppContextValue>(
    () => ({
      stack,
      currentRoute,
      navigate,
      replace,
      goBack,
      resetTo,
      selectedExpenseId,
      setSelectedExpenseId,
      selectedSettlementId,
      setSelectedSettlementId,
      paySheet,
      openPaySheet,
      closePaySheet,
      rooms,
      activeRoom,
      selectRoom,
      activeCycleId,
      activeCycle,
      selectCycle,
      members,
      addMember,
      removeMember,
      createRoom,
      expenses,
      addExpense,
      deleteExpense,
      pingExpenseShare,
      pingAllPendingOnExpense,
      settlements,
      markSettlementPaid,
      confirmSettlementReceived,
      markSettlementNotReceived,
      autoEmbedQr,
      setAutoEmbedQr,
      biometricsEnabled,
      setBiometricsEnabled,
      notificationsEnabled,
      setNotificationsEnabled,
      currency,
      cycleCurrency,
      getMember,
      toast,
      showToast,
      hideToast,
    }),
    [
      stack,
      currentRoute,
      navigate,
      replace,
      goBack,
      resetTo,
      selectedExpenseId,
      selectedSettlementId,
      paySheet,
      openPaySheet,
      closePaySheet,
      rooms,
      activeRoom,
      selectRoom,
      activeCycleId,
      activeCycle,
      selectCycle,
      members,
      addMember,
      removeMember,
      createRoom,
      expenses,
      addExpense,
      deleteExpense,
      pingExpenseShare,
      pingAllPendingOnExpense,
      settlements,
      markSettlementPaid,
      confirmSettlementReceived,
      markSettlementNotReceived,
      autoEmbedQr,
      biometricsEnabled,
      notificationsEnabled,
      currency,
      cycleCurrency,
      getMember,
      toast,
      showToast,
      hideToast,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
