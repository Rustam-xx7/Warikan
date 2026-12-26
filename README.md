# 💸 WariKan

**Replace the flat's expense notebook. Add bills as they happen, and see who owes whom.**

*Warikan* (割り勘) is Japanese for splitting the bill.

![React Native](https://img.shields.io/badge/React%20Native-0.89-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS-lightgrey)
![Status](https://img.shields.io/badge/Status-UI%20prototype-orange)

> 🚧 **Work in progress.** The screens and navigation are built, but the app runs on sample data. It does not yet calculate real balances or save anything.

## 📖 Why I'm building this

In my flat we write every expense in a notebook. After 15–20 days we add it all up, work out who paid how much, and split the total equally. It takes time, and entries are easy to miss or miscalculate.

WariKan is a personal project to do this on the phone:

1. Create a room for the flat and add flatmates.
2. Add each expense when it happens: what, how much and who paid.
3. At the end of the cycle, see each person's balance.
4. Settle up with as few payments as needed, over UPI.

## 🧮 How the split works

This is the rule the app is meant to follow.

```
fair share = total expenses ÷ number of flatmates
balance    = amount paid − fair share
```

A positive balance means you get money back. A negative balance means you owe.

**Example:** four flatmates spend ₹6,000 in a cycle, so each share is ₹1,500.

| Flatmate | Paid | Balance |
|---|---|---|
| A | ₹3,000 | +₹1,500 |
| B | ₹1,800 | +₹300 |
| C | ₹1,200 | −₹300 |
| D | ₹0 | −₹1,500 |

Two payments settle everything: **D pays A ₹1,500** and **C pays B ₹300**.

## 📱 Design

These are the design mockups (made with Google Stitch), not screenshots of the running app. Names and figures are samples.

| Home | Add expense | Summary | Settle up |
|---|---|---|---|
| <img src="stitch_warikan_ui/6._home_dashboard_dark_animated/screen.png" width="200" alt="Home mockup"> | <img src="stitch_warikan_ui/7._add_expense_dark_animated/screen.png" width="200" alt="Add expense mockup"> | <img src="stitch_warikan_ui/10._summary_balances_dark_animated_1/screen.png" width="200" alt="Summary mockup"> | <img src="stitch_warikan_ui/11._settle_up_dark_animated/screen.png" width="200" alt="Settle up mockup"> |

## ✨ Current status

### Working in the prototype
- 15 screens with animated transitions and Android back handling
- Dark and light themes
- Adding and deleting expenses, choosing the payer and who shares the bill
- Adding and removing flatmates, and creating rooms
- Sharing the room invite through the phone's share sheet
- Marking the sample settlements as paid or received

All changes are lost when the app restarts.

### Shown in the UI but not functional yet
- Login and joining a room
- Balances, totals and settlements (fixed sample values that don't change with new expenses)
- Room-size and custom splits (every new expense is split equally)
- UPI payment and QR codes
- Reminders, notifications and biometric lock

## 🛠️ Tech stack

| Area | Choice |
|---|---|
| Framework | React Native 0.89.1, React 19.3 |
| Language | TypeScript |
| State | React Context (in memory) |
| Navigation | Custom stack navigator |
| Animations | React Native `Animated` API |
| Safe areas | `react-native-safe-area-context` |
| Testing and quality | Jest, ESLint, Prettier |
| Design | Google Stitch |
| Backend | None yet |

## 📂 Project structure

```
Warikan/
├── App.tsx                 # Providers and navigator
├── src/
│   ├── components/         # UI kit, icons, animations, bottom dock
│   ├── screens/            # 15 app screens
│   ├── navigation/         # AppNavigator
│   ├── state/              # AppContext (app data and actions)
│   ├── data/               # Sample data
│   ├── theme/              # Colors, typography, dark/light mode
│   ├── types/              # Member, Room, Expense, Settlement
│   └── utils/              # Currency and text helpers
├── android/  ios/          # Native projects
├── stitch_warikan_ui/      # Design mockups and design systems
└── walkthrough.md          # Build notes
```

## 🚀 Getting started

### Prerequisites
- Node.js **22.11 or newer**
- The [React Native environment](https://reactnative.dev/docs/set-up-your-environment) for your platform
- Android Studio for Android, or Xcode on macOS for iOS

### Install

```bash
git clone https://github.com/Rustam-xx7/Warikan.git
cd Warikan
npm install
```

### Run

Start Metro:

```bash
npm start
```

Then, in a second terminal:

```bash
# Android (emulator running or phone connected with USB debugging)
npm run android

# iOS (macOS only; install pods first)
bundle install
cd ios && bundle exec pod install && cd ..
npm run ios
```

### Checks

```bash
npx tsc --noEmit   # type check
npm run lint       # lint
npm test           # tests
```

## 🗺️ Roadmap

**Version 1: replace the notebook**
- [ ] Start with an empty room instead of sample data
- [ ] Calculate balances from real expenses
- [ ] Generate the shortest practical list of payments
- [ ] Save data on the phone
- [ ] Start and close 15–20 day cycles, keeping history

**Version 2: share it with the flat**
- [ ] Login and a cloud backend
- [ ] Sync between flatmates' phones
- [ ] Join a room with an invite code

**Later**
- [ ] UPI payment links and QR codes
- [ ] Reminders
- [ ] Export a cycle summary to share in the flat group

## 👤 Author

**Rustam** · [@Rustam-xx7](https://github.com/Rustam-xx7)

A personal project, built for my own flat.
