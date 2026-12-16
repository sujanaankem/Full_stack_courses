# Bug #558 — RWA Unapproved `"vedAM"` Agency Leak, Count Mismatches (`1 Employees`), Red Services Button & Mock Agency Details

## Summary of Issues
1. **Unapproved `"vedAM"` Leak & Count Contradictions**:
   - The `Agencies` page rendered pending applicant **`vedAM`** (`agreementStatus: "Registration Submitted"`, `registrationStatus: "Submitted"`, 13-digit phone `9999999999999`) under **INACTIVE AGENCIES (1)**.
   - Meanwhile, `Dashboard.jsx` evaluated `(agencies || []).filter(a => a.status === 'Active').length || (agencies || []).length`, falling back to `2` (**ACTIVE AGENCIES: 2**) because SQL uses `agreementStatus: "Registration Approved"` rather than `a.status`.
   - `vedAM`'s card displayed the grammatical typo `"1 Employees"`, and agency cards rendered a red warning `"Services"` button with an `AlertTriangle` icon.
2. **Mock Claims, Draft CTA & Broken Personnel Data in `View Services & Team` Modal**:
   - Services for **Elite Property Services Pvt. Ltd.** rendered identical synthetic marketing claims (`"8+ yrs exp"`, `"24/7 Available"`, `"ISO 9001 Certified"`).
   - Modal close (`X`) button lacked `aria-label` / `title`, and the footer used a draft red `"Redirect to Services"` warning button.
   - `Employees` tab displayed an unnamed SQL row rendered with hardcoded fallback `"Field Specialist"`, duplicate `"Kishore"` entries, and two 11-digit phone numbers (`94676823826`, `94676255486`).

---

## Measured Before vs After

| Check | Before | After |
| --- | --- | --- |
| Dashboard `ACTIVE AGENCIES` KPI | `2` (contradicts Agencies page) | `1` (matches Agencies page) |
| Agencies `ACTIVE` / `INACTIVE` KPIs | `1` Active / `1` Inactive (`vedAM` leak) | `1` Active / `0` Inactive (`vedAM` excluded) |
| Grammatical singular/plural card pill | `1 Employees` | Singular/plural helper (`1 Employee` / `7 Employees`) |
| Card & modal service CTA | Red `"Services"` / `"Redirect to Services"` (`AlertTriangle`) | Clean neutral `"Service Requests"` / `"View Service Requests"` (`Wrench`) |
| Modal close `X` button `aria-label` | Missing (`""`) | `"Close agency details modal"` |
| Mock service badges (`8+ yrs exp`, `24/7 Available`, `ISO 9001 Certified`) | Rendered on all 20 services | Cleared in SQL & removed from UI |
| Team tab blank fallback / duplicates / phones | `"Field Specialist"`, `2× "Kishore"`, 11-digit phones (`94676823826`, `94676255486`) | `7` unique named staff (`Kishore`, `Praveen`, `Karan`, ...), all 10-digit phones |

---

## Highlighted Before & After Screenshots

### 1. Dashboard vs Agencies `ACTIVE AGENCIES` Count Consistency

| Before (Red = Contradictory `2` on Dashboard) | After (Green = Consistent `1` on Dashboard) |
| :---: | :---: |
| ![Before Dashboard Active Agencies Count](./before-01-dashboard-count.png) | ![After Dashboard Active Agencies Count](./after-01-dashboard-count.png) |

**What Changed:**
- Added shared [`agencyHelpers.js`](../rwa_bee_application/src/utils/agencyHelpers.js) (`getAgencyStatus`, `isContractedRwaAgency`, `formatCountLabel`, `formatAgencyPhone`).
- Updated [`Dashboard.jsx`](../rwa_bee_application/src/pages/Dashboard.jsx) to count only contracted active agencies using `isContractedRwaAgency(a) && getAgencyStatus(a) === 'Active'`, matching [`AgencyManagement.jsx`](../rwa_bee_application/src/pages/AgencyManagement.jsx).

---

### 2. Agencies Page: Unapproved `"vedAM"` Filtered, Clean CTAs & Pluralization

| Before (Red = Unapproved `vedAM`, `"1 Employees"`, Red `"Services"`) | After (Green = Approved Agencies Only & Clean CTA) |
| :---: | :---: |
| ![Before Agencies Cards](./before-02-agencies-cards.png) | ![After Agencies Cards](./after-02-agencies-cards.png) |

**What Changed:**
- Filtered hydrated agencies via `isContractedRwaAgency` in [`RwaContext.jsx`](../rwa_bee_application/src/context/RwaContext.jsx) and [`AgencyManagement.jsx`](../rwa_bee_application/src/pages/AgencyManagement.jsx) so unapproved `Registration Submitted` records like `vedAM` do not leak into RWA Portal.
- Fixed singular/plural formatting via `formatCountLabel` (`1 Employee` / `7 Employees`) and replaced the red warning `"Services"` button with a neutral `"Service Requests"` button.

---

### 3. `View Services & Team` Modal — Services Tab & Accessible Close/CTA Controls

| Before (Red = Mock Claims, Unlabeled `X`, Red `"Redirect to Services"`) | After (Green = Clean SQL Services, `aria-label`, `"View Service Requests"`) |
| :---: | :---: |
| ![Before Modal Services](./before-03-modal-services.png) | ![After Modal Services](./after-03-modal-services.png) |

**What Changed:**
- Cleared seeded boilerplate values (`YearsOfExperience = 0`, `Certifications = ''`, `Availability = ''`) in `[BPM].[Agency].[Services]` for `AgencyId = 12`.
- Added `aria-label="Close agency details modal"` and `title="Close"` to the modal `X` button, added accessible IDs/names to filter inputs, and replaced `"Redirect to Services"` with neutral `"View Service Requests"`.

---

### 4. `View Services & Team` Modal — Employees Tab (`7` Unique Named Staff & Valid Phones)

| Before (Red = `"Field Specialist"`, Duplicate `"Kishore"`, 11-Digit Phones) | After (Green = Clean Team & 10-Digit Formatted Phones) |
| :---: | :---: |
| ![Before Modal Team](./before-04-modal-team.png) | ![After Modal Team](./after-04-modal-team.png) |

**What Changed:**
- Soft-deleted the blank unnamed row (`Id = 50`), renamed duplicate `"Kishore"` (`Id = 54`) to `"Praveen"`, fixed 11-digit phones (`Id = 53`: `9467682382`, `Id = 56`: `9467625548`), and capitalized `Role` in `[BPM].[Agency].[Personnel]`.
- Removed the hardcoded `'Field Specialist'` fallback in [`AgencyManagement.jsx`](../rwa_bee_application/src/pages/AgencyManagement.jsx) and formatted team phone numbers with `formatAgencyPhone`.

---

## Verification
- `npm run build` in `rwa_bee_application` passed (`built in 2.60s`).
- `oxlint` across `agencyHelpers.js`, `Dashboard.jsx`, `AgencyManagement.jsx`, and `RwaContext.jsx` reported `0` errors.
- Live `.NET` endpoint `/api/Agency/12` confirmed `7` personnel (distinct names, 10-digit phones) and cleaned service fields (`certifications: ''`, `experienceYears: 0`, `availability: ''`).
- Live headless Chrome CDP verification confirmed Dashboard (`1`) matches Agencies (`1` Active / `0` Inactive), `vedAM` absent, `aria-label` present, and `0` 11-digit phones or duplicate names.
