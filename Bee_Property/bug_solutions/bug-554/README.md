# Bug #554 — RWA Announcements: Conditional Empty/Data Display, Hardcoded Wrong Date (`"Tuesday, 10 November 2026"`), `High` Priority Downgraded & Scope Leak

## Summary of Issues
1. **Default `Today` Filter Hiding Active Notices & Duplicate Broadcast Controls**:
   - `Announcements.jsx` initialized `selectedDay` to `todayDay`, hiding existing active notices such as pinned `"Christmas celebration funds"` (`Dec 12`) behind `Today`-only filtering (`"No announcements for today."` + duplicate `Broadcast` & `Broadcast Notice` CTAs when a day had no notices).
2. **Hardcoded Wrong Date in Banner**:
   - While the header calendar pill dynamically displayed the live date (`Today, 16 Dec 2026`), the strip banner below it rendered the hardcoded string `"Today: Tuesday, 10 November 2026"` (`Dashboard.jsx` also carried a stale `'2026-11-10'` fallback).
3. **`High` Priority Downgraded & Broadcast Modal Community Scope Leak**:
   - API announcement `"priority": "High"` on `"Christmas celebration funds"` rendered as **`NORMAL`** because `normalizeAnnouncement` only checked `=== 'urgent'`.
   - Broadcast modal defaulted `Apartment Scope` to `All Apartments` and listed all `6` properties across unrelated communities (`green city`, `Osadia Private Residence`, `vedam mahal` in addition to `Golden`, `Silver`, `Platinum`).

---

## Measured Before vs After

| Check | Before | After |
| --- | --- | --- |
| Default Announcements view | Filtered to `Today` only (hiding `Christmas celebration funds`) | Shows `December 2026 (All)` immediately (`Christmas celebration funds` visible) |
| Duplicate Broadcast buttons on empty state | `Broadcast` + `Broadcast Notice` both rendered | Header `Broadcast` hidden when empty state shows single focused CTA |
| `Today` view date banner | Hardcoded `"Today: Tuesday, 10 November 2026"` | Dynamic `"Today: Wednesday, December 16, 2026"` (matches header pill) |
| API `"priority": "High"` rendering | Downgraded to **`NORMAL`** | Mapped to **`URGENT`** (`Urgent` tier preserved) |
| Broadcast modal default `Apartment Scope` | `All Apartments` | `Golden Apartment` (user's primary apartment) |
| `Apartment Scope` dropdown options | All `6` leaked (`Golden`, `Silver`, `Platinum`, `green city`, `Osadia Private Residence`, `vedam mahal`) | Scoped to `3` Eluru community apartments + `All Community Apartments` |

---

## Highlighted Before & After Screenshots

### 1. Default Announcements View, Priority Mapping & Today Filter

| Before (Red = Hardcoded Date & Hidden Dec 12 Pinned Notice) | After (Green = Full Month List Visible & `URGENT` Priority) |
| :---: | :---: |
| ![Before Default Announcements](./before-01-announcements-default.png) | ![After Default Announcements](./after-01-announcements-default.png) |

**What Changed:**
- Changed default `selectedDay` state in [`Announcements.jsx`](../rwa_bee_application/src/pages/Announcements.jsx) to `null` so existing notices (`Christmas celebration funds` + today's notices) appear immediately when opening Announcements, while suppressing the duplicate header `+ Broadcast` button whenever the empty state focuses its own Broadcast CTA.

---

### 2. Dynamic Date Banner & API `"High"` Priority Support

| Before (Red = `"High"` Downgraded to `"NORMAL"`) | After (Green = Dynamic `"Today: Wednesday, December 16, 2026"` Banner) |
| :---: | :---: |
| ![Before Priority Downgrade](./before-02-all-priority-high.png) | ![After Dynamic Today Banner](./after-02-all-priority-high.png) |

**What Changed:**
- Replaced hardcoded `` `Today: Tuesday, 10 November 2026` `` in [`Announcements.jsx`](../rwa_bee_application/src/pages/Announcements.jsx) with dynamic `systemToday.toLocaleDateString(...)` formatting, and removed the stale `'2026-11-10'` fallback in [`Dashboard.jsx`](../rwa_bee_application/src/pages/Dashboard.jsx).
- Updated `normalizeAnnouncement` in [`RwaContext.jsx`](../rwa_bee_application/src/context/RwaContext.jsx) and `PriorityBadge` in [`CommonUI.jsx`](../rwa_bee_application/src/components/CommonUI.jsx) so `'high'`, `'urgent'`, and `'critical'` map to `'Urgent'` (`URGENT`) rather than being downgraded to `NORMAL`.

---

### 3. Broadcast Modal Default Apartment Scope & Community Filtering

| Before (Red = Default `All Apartments` & 6-Community Leak) | After (Green = Defaults to `Golden Apartment` & Scoped to 3 Eluru Apartments) |
| :---: | :---: |
| ![Before Broadcast Scope Leak](./before-03-broadcast-scope-leak.png) | ![After Broadcast Scope Fixed](./after-03-broadcast-scope-leak.png) |

**What Changed:**
- Added `filterCommunityApartments` in [`RwaContext.jsx`](../rwa_bee_application/src/context/RwaContext.jsx) to scope loaded properties to the RWA user's community (`Eluru`: `Golden Apartment`, `Silver Apartment`, `Platinum Apartment`), excluding unrelated communities (`green city`, `Osadia Private Residence`, `vedam mahal`).
- Updated [`Announcements.jsx`](../rwa_bee_application/src/pages/Announcements.jsx) to default Broadcast modal `apartmentScope` to `selectedApartment` / `Golden Apartment` (`defaultApartmentScope`) instead of `'All Apartments'`.

---

## Verification
- `npm run build` in `rwa_bee_application` passed (`built in 5.37s`).
- `oxlint` across `Announcements.jsx`, `Dashboard.jsx`, `RwaContext.jsx`, and `CommonUI.jsx` reported `0` errors.
- Live headless Chrome CDP checks verified default view renders `"Christmas celebration funds"` with `URGENT` badge immediately, `"Today"` banner matches live `"Wednesday, December 16, 2026"`, and Broadcast modal defaults to `"Golden Apartment"` with only the `3` Eluru apartments + `"All Community Apartments"`.
