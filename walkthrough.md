# WariKan — Walkthrough

Frontend-only React Native UI built for Android & iOS from `stitch_warikan_ui/`.

## Steps Done

1. **Analyzed project & Stitch** — Inspected RN `0.89.1` setup, both `DESIGN.md` systems (Obsidian Dark & Soft-Clay Light), all 15 screens, and CSS keyframes.
2. **Theme & tokens** — Added `src/theme/tokens.ts` and `src/theme/ThemeContext.tsx` supporting Dark/Light switching.
3. **Types, mock data & state** — Added `src/types/index.ts`, `src/data/mockData.ts`, `src/utils/format.ts`, and `src/state/AppContext.tsx` (in-memory only, no backend).
4. **Icons, motion & UI kit** — Created pure-RN geometric icons (`src/components/icons/Icons.tsx`), 60fps `Animated` primitives (`FadeSlideUp`, `AmbientFloat`, `PulseDot`, `RadarRing`, `CountUpCurrency`, `FlowParticle`, `ConfettiBurst`, `WiggleView`), clay cards, tactile buttons, avatars, badges, QR laser matrix, toggle switch, header, toast host, and floating bottom dock.
5. **All 15 screens** — Built under `src/screens/`:
   - `SplashWelcomeScreen`
   - `LoginSignUpScreen`
   - `CreateOrJoinRoomScreen`
   - `CreateRoomScreen`
   - `RoomCreatedInviteScreen`
   - `HomeDashboardScreen`
   - `AddExpenseScreen`
   - `ExpensesListScreen`
   - `ExpenseDetailScreen`
   - `SummaryBalancesScreen`
   - `SettleUpScreen`
   - `PayViaUpiSheet`
   - `ConfirmPaymentScreen`
   - `ProfileUpiSettingsScreen`
   - `EmptyStatesScreen`
6. **Navigation & root** — Wired `src/navigation/AppNavigator.tsx` with animated screen transitions, Android back handling, modal UPI sheet, and toast overlay inside `App.tsx`.
7. **Verification** — Ran TypeScript check, ESLint, and Jest tests.

## Folder Structure

```text
App.tsx
src/
  components/
    animated/MotionPrimitives.tsx
    icons/Icons.tsx
    navigation/FloatingBottomDock.tsx
    ui/{Avatar,Badge,ClayCard,QrCodeView,ScreenHeader,TactileButton,ToastHost,ToggleSwitch}.tsx
  data/mockData.ts
  navigation/AppNavigator.tsx
  screens/{15 screens}.tsx
  state/AppContext.tsx
  theme/{tokens,ThemeContext}.ts(x)
  types/index.ts
  utils/format.ts
```

## Notes

- Zero extra native packages added (works cleanly on RN `0.89.1` Android & iOS).
- Default theme is Stitch **Obsidian & Electric Lime Dark Mode**; switch Dark/Light anytime from **Profile & UPI** (header pill button or **Appearance** card).
- Replace `src/state/AppContext.tsx` actions with API calls when connecting the backend.
