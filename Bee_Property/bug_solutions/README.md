# Bug Solutions Index

This folder documents resolved bugs across the **Bee Property** workspace with highlighted **Before** and **After** screenshots, root causes, and code changes.

| Bug ID | Title | Portal / Scope | Solution Doc |
| --- | --- | --- | --- |
| `#551` | Fix Filter Bar Dropdowns, Add Paginated Floor-Wise Color-Coded View (Vacant/Owner/Tenant), Hierarchical Add-Residence Flow & Occupancy Mismatches | `rwa_bee_application` (`ResidentDirectory`, `ResidentRegistration`, `RwaContext`, `Dashboard`, `Header`, `propertyHierarchy`) | [bug-551/README.md](./bug-551/README.md) |
| `#552` | Fix 10-per-Page DB Pagination, Audit(2) Crash, Manage Popup Raiser/Field Data, Red Action Button & `"Raise Service Request"` Naming | `rwa_bee_application` (`ComplaintList`, `ComplaintDetailsModal`, `SubmitComplaint`, `Sidebar`, `Header`, `RwaContext`, `rwaApi`) | [bug-552/README.md](./bug-552/README.md) |
| `#554` | Conditional Empty/Data Display, Hardcoded Wrong Date (`"Tuesday, 10 November 2026"`), `High` Priority Downgraded & Scope Leak | `rwa_bee_application` (`Announcements`, `RwaContext`, `Dashboard`, `CommonUI`) | [bug-554/README.md](./bug-554/README.md) |
| `#556` | Hardcoded `"JD"`/`"VP"` vs `"SU"`/`"President"`, Non-Working Dark Mode, Pinned Sidebar Crushing `390px` Mobile & Login Accessibility | `rwa_bee_application` (Header, Sidebar, Mobile Nav, Theme Context, Login) | [bug-556/README.md](./bug-556/README.md) |
| `#558` | Unapproved `"vedAM"` Agency Leak, Count Mismatches (`1 Employees`), Red Services Button & Mock Agency Details | `rwa_bee_application` & `[BPM].[Agency]` SQL | [bug-558/README.md](./bug-558/README.md) |
