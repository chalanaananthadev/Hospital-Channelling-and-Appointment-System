# MediChannel design system — coverage checklist

Single source for tokens: `frontend/src/styles/tokens.css`  
Global primitives (loaded on every page): `frontend/src/styles/design-system.css` via `globals.css`  
Portal extensions (staff UIs): `frontend/src/styles/portal.css` (`mc-*`, imported in admin/doctor/manager shells)  
React API: `frontend/src/components/ui/index.ts`

Visual reference (local): [`/design-system`](/design-system)

| Category | Status | Tokens / CSS | Components / usage |
|----------|--------|--------------|-------------------|
| Typography | Done | `--text-*`, `--heading-*`, `--font-*`; `.ds-text-*`, `.ds-heading-*` | `layout.tsx` (Inter), body in `globals.css` |
| Spacing | Done | `--space-1` … `--space-6`, `--space-page`, `--space-section` | `.ds-stack-*`, `.ds-container` |
| Breakpoints | Done | `--bp-sm` 600px, `--bp-md` 720px, `--bp-lg` 900px, `--bp-xl` 1100px | `@media` in `design-system.css`, `globals.css` |
| Layout containers | Done | `.ds-container`, `.ds-container-wide` | `main` max-width in `globals.css` |
| Grid system | Done | `.ds-grid`, `.ds-grid-2`, `.ds-grid-3`, `.ds-grid-auto` | Public `.grid` / `.tile` in `globals.css` |
| Borders | Done | `--color-border`, `--color-border-subtle`, semantic borders | `.ds-border`, `.ds-border-subtle` |
| Border radius | Done | `--radius-sm` … `--radius-xl` | `.ds-rounded-*`, cards, fields |
| Shadows | Done | `--shadow-sm`, `--shadow-md` | `.ds-shadow-*`, `.ds-card` |
| Icons | Done | `.ds-icon`, `.ds-icon-lg` | `UiIcon` (`components/realtime/UiIcon.tsx`) |
| Primary buttons | Done | `.ds-btn-primary` | `Button` variant `primary`, links with `ds-btn ds-btn-primary` |
| Secondary buttons | Done | `.ds-btn-secondary` | `Button` variant `secondary` |
| Destructive buttons | Done | `.ds-btn-destructive` | `Button` variant `destructive`; portal `mc-btn-danger*` |
| Text inputs | Done | `.ds-input`, `.ds-field`, `.ds-label`, `.ds-hint`, `.ds-field-error` | `TextField`, `PasswordInput`, auth/register |
| Select controls | Done | `.ds-select` | `SelectField` |
| Searchable comboboxes | Done | `.ds-combo`, `.ds-combo-list`, … | `SpecialisationPicker` (home, doctor search) |
| Checkboxes | Done | `.ds-checkbox`, `.ds-choice` | `CheckboxField` |
| Radio buttons | Done | `.ds-radio`, `.ds-choice` | `RadioField` |
| Cards | Done | `.ds-card`, `.ds-surface-hero`, `.tile` | `Card`, patient/manager heroes |
| Tables | Done | `.ds-table-wrap`, `.ds-table` | Portals: `mc-table`; audits, staff, sessions |
| Status indicators | Done | `.ds-status*`, portal `.mc-badge*` | `StatusBadge`, `StatusPill` |
| Navigation | Done | `.ds-nav`, `.ds-nav-link`; `.topbar`, `.nav` | `SiteHeader` |
| Breadcrumbs | Done | `.ds-breadcrumb` | `Breadcrumb` |
| Dialogs | Done | `.ds-dialog*`, portal `.mc-modal*` | `Modal` |
| Notifications | Done | `.ds-banner*`, `.ds-toast-shell`; realtime drawer/toast | `AlertBanner`, `NotificationDrawer`, `NotificationToast` |
| Loading indicators | Done | `.ds-spinner`, `.ds-spinner-lg` | Login/register pending, portal fetches |
| Skeletons | Done | `.ds-skeleton`, `.ds-skeleton-list` | `TableSkeleton` |
| Empty states | Done | `.ds-empty` | `EmptyState`, dashboard `.empty` copy |
| Error states | Done | `.ds-error-banner`, `.state-error`, `.ds-banner-error` | Forms `role="alert"`, auth banners |
| Pagination | Done | `.ds-pagination` | `PaginationBar` |
| Accessible tooltips | Done | `.ds-tooltip-wrap`, `.ds-tooltip-trigger`, `.ds-tooltip-panel` | `Tooltip` (focus + hover) |

## Notes

- **Dual naming:** New public work should prefer `ds-*`. Staff portals still use `mc-*` where historically embedded; shared feedback/pagination components apply **both** class sets where wired.
- **Contrast:** Core pairs documented in `tokens.css` (WCAG AA normal text).
- **Tests:** `node --test frontend/tests/login.test.cjs` for auth UI; manual pass on `/design-system` after CSS changes.