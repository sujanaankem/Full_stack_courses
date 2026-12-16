# Bug #551 — Residence Filter Bar Dropdowns, Floor-Wise Color-Coded Pagination, Hierarchical Add-Residence Flow & Occupancy Mismatches

## Summary of Issues Fixed

1. **Filter Bar UI & List Directory Dropdown Bugs**
   - Removed the redundant `"All 40 Floors"` `<select>` next to the overflowing 40-button horizontal pill scroller and replaced both with a single fixed-height scrollable Floor Dropdown (`185x36px` trigger, `215x240px` scrollable list with occupied badges).
   - Widened and padded the Occupancy `<select>` (`minWidth: 260px`) so `"All Flats (Occupied & Unoccupied)"` renders cleanly without clipping `"All Flats (Occupied & Unc..."`.
   - In `List Directory` mode, hid the `Tower & Floor Filters` toggle/panel (relevant only to `Tower & Floor Wise`), removed the duplicate Apartment `<select>`, and gave `Per Page` proper width/right-padding (`minWidth: 78px`, `padding: 4px 30px 4px 12px`) so the dropdown arrow no longer overlaps `"25"`.

2. **Paginated Floor-Wise View, Color Coding & Occupancy Count Reconciliation**
   - Added an explicit **Status Color Legend** (`Vacant / Unoccupied` amber `#F59E0B`, `Flat Owner` indigo `#4F46E5`, `Tenant` teal `#0D9488`) plus distinct row tints, left accent borders, and status pills for all 3 states.
   - Rendered shared floor pagination (`FLOORS_PER_PAGE = 3`, `Page 1 / 14`) both **above** and **below** the floor cards so users can navigate floors immediately without scrolling past 27+ rows first.
   - Reconciled resident counts across SQL, `Dashboard`, and `Residence`: scoped `RwaContext` residents to community properties (excluding leaked `Osadia Private Residence` & `vedam mahal` rows) and summarized primary flat occupancy alongside linked household family members via `summarizeResidentOccupancy` (`4` total members = `2` occupied flats + `+2` family in `Golden Apartment`, `1078` vacant out of `1080` flats).

3. **Hierarchical Add-Residence Flow & Header Title**
   - Added `'register': 'Add Resident'` in `Header.jsx` so navigating to **Add Resident** keeps the top bar title accurate instead of resetting to `"Dashboard"`.
   - Rebuilt `ResidentRegistration.jsx` around a 4-level cascading location hierarchy (`1. Apartment Complex -> 2. Tower / Block -> 3. Floor Level -> 4. Flat / Unit Number`) hydrated via shared `propertyHierarchy.js` (`propertyBlocksMap` + `/api/Property/:id/blocks`), resolving `Floor (1 - 1)` and `(0 units)` while scoping apartments to the active community.

---

## Before & After Visual Comparison (Highlighted)

### 1. Filter Bar, Floor-Wise Color Legend, Pagination & Occupancy Counts

| Before (Red Highlights) | After (Green Highlights) |
| --- | --- |
| ![Before Residence Filters Floorwise](./before-01-residence-filters-floorwise.png) | ![After Residence Filters Floorwise](./after-01-residence-filters-floorwise.png) |

*Highlighted changes:* `TOTAL RESIDENTS` now reconciles `4` (`2 flats • +2 family`) with `Dashboard` (`RESIDENTS: 4 | 2 flats • +2 family`); redundant floor select + 40-button horizontal scroller replaced by one scrollable Floor dropdown; `"All Flats (Occupied & Unoccupied)"` is unclipped; Legend, Top Pagination (`Floors 1–3 / 40`, `Page 1 / 14`), and `+2 family` badges appear cleanly.

---

### 2. List Directory Controls & Per Page Dropdown Alignment

| Before (Red Highlights) | After (Green Highlights) |
| --- | --- |
| ![Before List Directory](./before-02-list-directory.png) | ![After List Directory](./after-02-list-directory.png) |

*Highlighted changes:* `Tower & Floor Filters` toggle/panel is hidden in `List Directory`; duplicate apartment dropdown is removed leaving only the top unified selector; `Per Page: 25` chevron no longer overlaps `"25"`.

---

### 3. Add Resident Cascading Hierarchy & Top Header Title

| Before (Red Highlights) | After — Loaded Hierarchy (Green Highlights) | After — Floor 1 Cascading Filter |
| --- | --- | --- |
| ![Before Add Resident](./before-03-add-resident.png) | ![After Add Resident](./after-03-add-resident.png) | ![After Add Resident Floor 1](./after-04-add-resident-cascading.png) |

*Highlighted changes:* Top header shows `"Add Resident"` instead of `"Dashboard"`; `1. Apartment Complex`, `2. Tower / Block` (`3 blocks`, `40 Floors`), `3. Floor Level` (`All Floors (1 - 40)`), and `4. Flat / Unit Number` (`360 units` -> filtered to `9 units` on `Floor 1` with primary owner `vinnu` matched) cascade cleanly.

---

## Modified / Created Files

- [`rwa_bee_application/src/utils/propertyHierarchy.js`](../../rwa_bee_application/src/utils/propertyHierarchy.js) *(new)* — Shared block/floor/flat normalization, `/blocks` hydration helper (`fetchPropertyBlocksMap`), and `summarizeResidentOccupancy` aggregator.
- [`rwa_bee_application/src/context/RwaContext.jsx`](../../rwa_bee_application/src/context/RwaContext.jsx) — Scopes `residents` to community properties, caches `propertyBlocksMap`, and passes tower/floor location metadata into registration requests.
- [`rwa_bee_application/src/pages/Dashboard.jsx`](../../rwa_bee_application/src/pages/Dashboard.jsx) — Uses `summarizeResidentOccupancy` scoped to the active apartment so `RESIDENTS` matches `Residence` totals.
- [`rwa_bee_application/src/components/Header.jsx`](../../rwa_bee_application/src/components/Header.jsx) — Adds `'register': 'Add Resident'` title mapping.
- [`rwa_bee_application/src/pages/ResidentDirectory.jsx`](../../rwa_bee_application/src/pages/ResidentDirectory.jsx) — Unified scrollable Floor dropdown, unclipped Occupancy filter, cleaned `List Directory` toolbar & `Per Page` spacing, color legend, top/bottom pagination, and family badge display.
- [`rwa_bee_application/src/pages/ResidentRegistration.jsx`](../../rwa_bee_application/src/pages/ResidentRegistration.jsx) — 4-step cascading `Apartment -> Tower -> Floor -> Flat` form backed by live `propertyBlocksMap` and primary-owner lookup.
