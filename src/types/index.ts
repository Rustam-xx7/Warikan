export type ExpenseCategory =
  | 'groceries'
  | 'rent'
  | 'utilities'
  | 'dining'
  | 'housekeeping'
  | 'internet';

export type SplitMode = 'equal' | 'room_size' | 'custom';

export type RouteName =
  | 'SplashWelcome'
  | 'LoginSignUp'
  | 'CreateOrJoinRoom'
  | 'CreateRoom'
  | 'RoomCreatedInvite'
  | 'HomeDashboard'
  | 'AddExpense'
  | 'ExpensesList'
  | 'ExpenseDetail'
  | 'SummaryBalances'
  | 'SettleUp'
  | 'ConfirmPayment'
  | 'ProfileUpiSettings'
  | 'EmptyStates';

export type MainTabName = 'HomeDashboard' | 'ExpensesList' | 'SettleUp' | 'ProfileUpiSettings';

export interface Member {
  id: string;
  name: string;
  shortName: string;
  initials: string;
  phone: string;
  email: string;
  upiId: string;
  color: string;
  isCurrentUser?: boolean;
  isAdmin?: boolean;
  joined: boolean;
  roomWeight: number;
}

export interface Room {
  id: string;
  name: string;
  subtitle: string;
  code: string;
  vibeIndex: number;
  currency: 'INR' | 'USD' | 'EUR';
  cycleLabel: string;
  archived?: boolean;
}

export interface ExpenseShare {
  memberId: string;
  amount: number;
  status: 'payer' | 'paid' | 'pending';
  pinged?: boolean;
  note?: string;
}

export interface Expense {
  id: string;
  refCode: string;
  title: string;
  merchant?: string;
  amount: number;
  category: ExpenseCategory;
  paidById: string;
  dateLabel: string;
  dateGroup: string;
  timeLabel: string;
  splitMode: SplitMode;
  shares: ExpenseShare[];
  hasReceipt?: boolean;
}

export interface Settlement {
  id: string;
  fromMemberId: string;
  toMemberId: string;
  amount: number;
  reason: string;
  status: 'pending' | 'awaiting' | 'verifying' | 'settled';
  direction: 'you_owe' | 'owed_to_you' | 'peer';
  dueLabel?: string;
  sentLabel?: string;
  upiRef?: string;
  coveredBills: { title: string; subtitle: string; amount: number; category: ExpenseCategory }[];
}

export interface ToastItem {
  id: number;
  message: string;
  tone?: 'lime' | 'coral' | 'info';
}

export interface PaySheetPayload {
  settlementId: string;
  payeeName: string;
  payeeUpi: string;
  payeeInitials: string;
  payeeColor: string;
  amount: number;
  reason: string;
}
