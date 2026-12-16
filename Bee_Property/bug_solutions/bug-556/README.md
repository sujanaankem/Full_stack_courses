# Bug #556 — RWA Header/Sidebar Hardcoded `"JD"`/`"VP"`, Non-Working Dark Mode, Pinned Mobile Sidebar & Login Accessibility

## Summary of Issues
1. **Hardcoded `"JD"` / `"VP"` in Header & Sidebar**: Even when logged in as API user **Sujana** (`role: RWA_PRESIDENT`), both `Header` and `Sidebar` rendered `"JD"` and `"VP"` because `currentUser.avatar` was unset and `currentUser.roleKey` did not exist.
2. **Pinned Desktop Sidebar & Squeezed Bottom Nav at `390x844`**: `<aside>` in `Sidebar.jsx` lacked `.desktop-sidebar`, so `@media (max-width: 768px)` never hid it (`260px` stayed pinned, leaving `130px` for `<header>`/`<main>` and overflowing header controls to `344px`). `MobileBottomNav` squeezed 7 items with mismatched labels (`Home`, `Notices`).
3. **Non-Working Dark Mode & Login Accessibility Issues**: `toggleTheme` was missing from `RwaContext` (`Header` and `SettingsPage` called `undefined`), and `LoginPage.jsx` had unassociated labels (`Email or Phone Number`, `Password`, Forgot Email), missing `id`/`name` attributes, unlabeled icon buttons (password eye toggle & Forgot modal close `X`), and an `@beeproperty.org` placeholder typo (`e.g. sujana@beeproperty.org`).

---

## Measured Before vs After

| Check | Before | After |
| --- | --- | --- |
| Header profile badge | `JD Sujana VP` | `SU Sujana President` |
| Sidebar footer badge | `JD Sujana sujana@gmail.com VP` | `SU Sujana sujana@gmail.com President` |
| `data-theme` after clicking theme toggle | `light` (no change) | `dark` |
| Sidebar on `390x844` mobile | `display: flex`, `260px` wide (pinned) | `display: none`, `0px` (slide-over drawer on Menu/More) |
| Header / Main width on `390x844` | `130px` (`scrollWidth: 344px` clipped) | `390px` (`scrollWidth: 390px` unclipped) |
| Mobile bottom nav items | `7` (`Home`, `Residence`, `Services`, `Approvals`, `Agencies`, `Users`, `Notices`) | `5` (`Dashboard`, `Residence`, `Services`, `Approvals`, `More`) |
| Unassociated `<label>` count (Login + Modal) | `2` | `0` |
| Inputs missing `id` / `name` | `4` rendered inputs | `0` |
| Unlabeled icon buttons (Eye / Modal `X`) | `2` | `0` |
| Forgot modal placeholder | `e.g. sujana@beeproperty.org` | `e.g. sujana@gmail.com` |

---

## Highlighted Before & After Screenshots

### 1. Header Initials/Role (`SU` / `President`), Sidebar Footer & Working Dark Mode

| Before (Red = Issues Highlighted) | After (Green = Fixes Highlighted) |
| :---: | :---: |
| ![Before Header, Sidebar and Dark Mode](./before-02-header-sidebar-dark.png) | ![After Header, Sidebar and Dark Mode](./after-02-header-sidebar-dark.png) |

**What Changed:**
- Added shared user display utility [`userDisplay.js`](../rwa_bee_application/src/utils/userDisplay.js) (`getUserDisplayMeta`, `getUserInitials`, `formatRwaRoleLabel`) so both [`Header.jsx`](../rwa_bee_application/src/components/Header.jsx) and [`Sidebar.jsx`](../rwa_bee_application/src/components/Sidebar.jsx) derive `"SU"` and `"President"` from the live `currentUser` (`RWA_PRESIDENT`) without duplicating formatting logic.
- Implemented `toggleTheme` and added it alongside `isMobileSidebarOpen` / `setIsMobileSidebarOpen` in [`RwaContext.jsx`](../rwa_bee_application/src/context/RwaContext.jsx), enabling live `[data-theme='dark']` toggling across the portal.

---

### 2. Mobile Layout at `390x844` (Sidebar Drawer, Header Fit & 5-Item Bottom Nav)

| Before (Red = 260px Pinned Sidebar Crushing UI) | After (Green = Full 390px Layout + 5-Item Nav) |
| :---: | :---: |
| ![Before 390x844 Mobile Layout](./before-03-mobile-390x844.png) | ![After 390x844 Mobile Layout](./after-03-mobile-390x844.png) |

**What Changed:**
- Added `className="desktop-sidebar"` and `.mobile-drawer-open` drawer/backdrop support to [`Sidebar.jsx`](../rwa_bee_application/src/components/Sidebar.jsx) and responsive rules in [`index.css`](../rwa_bee_application/src/index.css) so the desktop sidebar hides on `<= 768px` instead of pinning `260px` wide.
- Added `.mobile-menu-btn` hamburger drawer trigger and responsive `.header-actions` / `.header-user-name` / `.header-role-pill` sizing in [`Header.jsx`](../rwa_bee_application/src/components/Header.jsx) so all header controls fit unclipped within `390px`.
- Updated [`MobileBottomNav.jsx`](../rwa_bee_application/src/components/MobileBottomNav.jsx) from 7 squeezed items to 5 evenly spaced items: `Dashboard` (renamed from `Home`), `Residence`, `Services`, `Approvals`, and `More` (opens the slide-over sidebar drawer containing `Agencies`, `Users`, and `Announcements`, removing squeezed `Notices`).

---

### 3. Login Page & Forgot Password Modal Accessibility + Email Typo

| Before (Red = Unassociated Labels, Missing id/name, Unlabeled Buttons, Typo) | After (Green = Full a11y + `sujana@gmail.com`) |
| :---: | :---: |
| ![Before Login Accessibility](./before-01-login-a11y.png) | ![After Login Accessibility](./after-01-login-a11y.png) |

**What Changed:**
- In [`LoginPage.jsx`](../rwa_bee_application/src/pages/LoginPage.jsx), paired every `<label>` (`htmlFor="login-identifier"`, `htmlFor="login-password"`, `htmlFor="login-remember"`, and added `htmlFor="forgot-email"`) with unique `id` and `name` attributes on all inputs.
- Added descriptive `aria-label` and `title` attributes to the Show/Hide Password button and Forgot Password modal Close button.
- Fixed the Forgot Password input placeholder typo from `e.g. sujana@beeproperty.org` to `e.g. sujana@gmail.com`.

---

## Verification
- Production build (`npm run build` in `rwa_bee_application`) passed cleanly (`built in 5.00s`).
- `oxlint` across all 6 edited/created JS/JSX files completed with `0` errors.
- Live headless Chrome CDP checks verified DOM geometry, accessibility attributes, `data-theme="dark"`, `SU` / `President` badges, and `390x844` mobile layout.
