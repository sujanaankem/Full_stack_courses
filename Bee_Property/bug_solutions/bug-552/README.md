# Bug #552 — Fix Services 10-per-Page DB Pagination, Audit(2) Safety, Manage Popup Raiser/Field 1–4 Mapping, Rejected Lock/Button & `"Raise Service Request"` Naming

**Portal / Scope:** `rwa_bee_application` (`Services` / `ComplaintList`, `ComplaintDetailsModal`, `SubmitComplaint`, `Header`, `Sidebar`, `RwaContext`, `rwaApi`, `categoryPhotos`, `propertyHierarchy`)

---

## Summary of Issues Resolved

1. **10-per-Page Server & UI Pagination + Pending Approval / Sidebar Badge Sync:**
   - Replaced unpaginated `?page=1&limit=100` (`service-requests`) and `?page=1&pageSize=100` (`Maintenance`) fetches with clean page-by-page `?page=<n>&limit=10` and `?page=<n>&pageSize=10` API calls.
   - Added **10-per-page table pagination controls** (`Page 1 of 2 • Showing 1–10 of 18 (10 per page)`, `< Prev`, page pills `1`, `2`, `Next >`, continuous `S.NO` across pages).
   - Shared `filterComplaintsByScope` across `Sidebar`, KPI cards (`GOLDEN TOWER 1/2/3`, `COMMON AREA`), and the Services table so KPI totals (`9 + 2 + 2 + 5 = 18`) and Sidebar badge (`3`, including `Pending Approval`) stay in sync (`Pending Approval` shows `Showing 1–1 of 1 work orders` instead of `0 of 22`).
2. **Audit(2) ReferenceError Removal / Crash Prevention:**
   - Verified zero leftover `setIsAuditModalOpen` / crashed `Audit (2)` trigger references remain in `ComplaintDetailsModal.jsx`, and verified via headless Chrome runtime listener (`pageErrors: []`).
3. **Manage Modal Raiser Unit (`flat 101` vs `flat 305`), Field 1–4 Mapping & Rejected State Lock:**
   - Added `flatId -> { flatNumber, tower, apartment }` resolution from SQL resident records inside `RwaContext` so `householdId: "flat-305"` resolves to **`flat 101`** (both in the table `LOCATION` column and Manage popup `Reported By`), never leaking raw internal database `flatId`.
   - Restored missing **`Field 3: Exact Location / Asset`** dropdown inside the Section 3 grid (`Field 1: Place Name *` → `Field 2: Floor` → `Field 3: Exact Location / Asset` → `Field 4: Additional Location Details`).
   - Unified `isLocked = isApproved || isRejected` across Photo upload (`Photo Locked`), Section 3 lock badge, `Field 1`, `Field 2`, `Field 3`, custom inputs, and `Field 4` `<textarea>`, and fixed `<textarea>` sizing (`minHeight: 68px`, `height: auto`, `width: 100%`) to prevent clipping.
   - Replaced fragile Unsplash URLs (which returned `404` for 9 table rows and displayed a mismatched kitchen photo on Electrical ticket `SR-2026-00013`) with zero-404 trade-specific SVG artwork via `getCategoryPlaceholderPhoto(category)`.
4. **Theme-Neutral Rejected Action Styling & Standardized `"Raise Service Request"` Naming:**
   - Standardized `+ Log Maintenance Issue`, Header `"Submit Complaint"`, Page H1 `"Submit Common Area Complaint"`, and footer `"Save"` button to **`Raise Service Request`**.
   - Replaced bright red `Rejected` action buttons and red `Urgent` row left border accents with clean neutral theme styling while keeping the Status column pill distinct.

---

## Before vs After Visual Comparison

### 1. Services Table, Sidebar Badge, Thumbnails & 10-per-Page Pagination (Page 1)

| Before (Red Highlights) | After (Green Highlights) |
| --- | --- |
| ![Before Services Table](./before-01-services-table.png) | ![After Services Table](./after-01-services-table.png) |

**Changes Observed:**
- `limit=100`/`pageSize=100` calls replaced with `limit=10`/`pageSize=10`; table renders 10 rows on Page 1 with working `< Prev` / `1` / `2` / `Next >` controls.
- `Sidebar` badge (`3`), top KPI card sum (`9+2+2+5 = 18`), and `Showing 1–10 of 18 work orders` stay synchronized.
- All 9 broken HTTP 404 Unsplash thumbnails fixed (`brokenImgsCount: 0`); bright red row border accent removed; CTA renamed to **Raise Service Request**.

---

### 2. Services Table Page 2, Flat Number Resolution & Neutral Rejected Action Button

| Before (Red Highlights) | After (Green Highlights) |
| --- | --- |
| ![Before Services Bottom](./before-01b-services-bottom.png) | ![After Services Bottom](./after-01b-services-bottom.png) |

**Changes Observed:**
- Rows 11–18 cleanly reachable on Page 2 (`Page 2 of 2 • Showing 11–18 of 18 (10 per page)`).
- Leaked `Flat 305` resolved to actual **`Flat 101`**, `Pending Approval` row 13 visible and filterable (`1 of 1`), and bright red `Rejected` action button updated to neutral theme styling (`Rejected >`).

---

### 3. Manage Modal (`SR-2026-00013` Rejected) — Issue Photo, Lock & Reported By

| Before (Red Highlights) | After (Green Highlights) |
| --- | --- |
| ![Before Manage Modal Top](./before-02-manage-modal-top.png) | ![After Manage Modal Top](./after-02-manage-modal-top.png) |

**Changes Observed:**
- Kitchen photo fallback replaced with matched **ELECTRICAL** vector visual (`Lighting & Distribution`).
- `Change Photo` disabled behind `Photo Locked` on rejected tickets.
- `Reported By` fixed from `vinnu (flat 305, ...)` to **`vinnu (flat 101, tower -a, golden apartment)`**.

---

### 4. Manage Modal Section 3 (`Field 1` → `Field 2` → `Field 3` → `Field 4`) & Locked Rejected Fields

| Before (Red Highlights) | After (Green Highlights) |
| --- | --- |
| ![Before Manage Modal Fields](./before-03-manage-modal-fields.png) | ![After Manage Modal Fields](./after-03-manage-modal-fields.png) |

**Changes Observed:**
- Restored **`Field 3: Exact Location / Asset`** dropdown cleanly alongside Field 1 & Field 2.
- All Location & Photo inputs locked (`Locked`, `disabled`) when status is `Rejected`, and **`Field 4: Additional Location Details`** renders unclipped.

---

### 5. Standardized `"Raise Service Request"` Naming Across Header, Heading & Submit Button

| Before (Red Highlights) | After (Green Highlights) |
| --- | --- |
| ![Before Submit Naming](./before-04-submit-naming.png) | ![After Submit Naming](./after-04-submit-naming.png) |

**Changes Observed:**
- Top header title, page heading, and primary submit CTA all consistently read **`Raise Service Request`**.

---

## Modified Files

- `rwa_bee_application/src/utils/categoryPhotos.js` *(new — zero-404 category-specific SVG placeholder artwork)*
- `rwa_bee_application/src/utils/propertyHierarchy.js` *(added `filterComplaintsByScope`)*
- `rwa_bee_application/src/services/rwaApi.js` *(10-per-page `limit=10` & `pageSize=10` pagination)*
- `rwa_bee_application/src/context/RwaContext.jsx` *(`flatId -> flatNumber` resolution & scoped community complaint loading)*
- `rwa_bee_application/src/components/Sidebar.jsx` *(synced Services badge count using shared scope)*
- `rwa_bee_application/src/components/Header.jsx` *(`Raise Service Request` page title)*
- `rwa_bee_application/src/pages/SubmitComplaint.jsx` *(standardized `Raise Service Request` heading & submit CTA)*
- `rwa_bee_application/src/pages/ComplaintDetailsModal.jsx` *(restored `Field 3`, locked `Rejected` fields, unclipped `Field 4`, zero-404 SVG photos)*
- `rwa_bee_application/src/pages/ComplaintList.jsx` *(10-per-page pagination footer, theme-neutral Rejected action & row styling, zero-404 thumbnails, `Raise Service Request` button)*
