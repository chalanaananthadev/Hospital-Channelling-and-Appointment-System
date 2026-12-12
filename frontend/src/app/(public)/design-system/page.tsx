import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import {
  AlertBanner,
  Breadcrumb,
  Button,
  Card,
  CheckboxField,
  EmptyState,
  RadioField,
  SelectField,
  TableSkeleton,
  TextField,
  Tooltip,
  UiIcon
} from "@/components/ui";

export const metadata = {
  title: "Design system | MediChannel",
  robots: { index: false, follow: false }
};

export default function DesignSystemPage() {
  return (
    <main className="ds-container ds-container-wide ds-stack-6" style={{ paddingBottom: 80 }}>
      <header className="ds-stack-3">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Design system" }]} />
        <h1 className="ds-heading-1">MediChannel design system</h1>
        <p className="ds-text-muted">
          Local reference for tokens and primitives. See{" "}
          <code>docs/design-system-checklist.md</code> for the full mapping.
        </p>
      </header>

      <section className="ds-stack-4">
        <h2 className="ds-heading-2">Typography & spacing</h2>
        <DemoBlock className="ds-card ds-stack-3">
          <p className="ds-heading-1">Heading 1</p>
          <p className="ds-heading-2">Heading 2</p>
          <p className="ds-heading-3">Heading 3</p>
          <p className="ds-text-base">Body text (base)</p>
          <p className="ds-text-sm ds-text-muted">Supporting text (sm)</p>
        </DemoBlock>
      </section>

      <section className="ds-stack-4">
        <h2 className="ds-heading-2">Buttons</h2>
        <div className="ds-grid ds-grid-auto">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
        </div>
      </section>

      <section className="ds-stack-4">
        <h2 className="ds-heading-2">Fields</h2>
        <div className="ds-grid ds-grid-2">
          <TextField label="Text input" name="ds-demo" placeholder="Name" hint="Hint text" />
          <SelectField label="Select" name="ds-select" defaultValue="">
            <option value="">Choose…</option>
            <option value="a">Option A</option>
          </SelectField>
        </div>
        <CheckboxField label="Checkbox choice" name="ds-cb" defaultChecked />
        <RadioField label="Radio A" name="ds-radio" value="a" defaultChecked />
        <RadioField label="Radio B" name="ds-radio" value="b" />
      </section>

      <section className="ds-stack-4">
        <h2 className="ds-heading-2">Cards, borders, shadows</h2>
        <DemoBlock className="ds-grid ds-grid-3">
          <Card>
            <p className="ds-eyebrow">Eyebrow</p>
            <h3 className="ds-card-title">Card title</h3>
            <p className="ds-text-muted">Standard card surface.</p>
          </Card>
          <div className="ds-surface-hero">
            <p className="ds-eyebrow">Hero surface</p>
            <p className="ds-heading-3">Featured panel</p>
          </div>
          <DemoBlock className="ds-border-subtle ds-rounded-lg ds-shadow-md ds-stack-3" style={{ padding: 16 }}>
            Utility border + shadow
          </DemoBlock>
        </DemoBlock>
      </section>

      <section className="ds-stack-4">
        <h2 className="ds-heading-2">Table</h2>
        <DemoBlock className="ds-table-wrap">
          <table className="ds-table">
            <thead>
              <tr>
                <th>Reference</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>MC-1001</td>
                <td>
                  <span className="ds-status ds-status-success">
                    <span className="ds-status-dot" aria-hidden="true" />
                    Confirmed
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </DemoBlock>
      </section>

      <section className="ds-stack-4">
        <h2 className="ds-heading-2">Feedback</h2>
        <AlertBanner tone="info" message="Info banner for inline notices." />
        <div className="ds-error-banner" role="alert">
          Inline error banner
        </div>
        <EmptyState
          title="Nothing here yet"
          description="Empty state copy with optional action."
          action={
            <Link href="/doctors" className="ds-btn ds-btn-primary">
              Find a doctor
            </Link>
          }
        />
        <div className="ds-stack-2">
          <span className="ds-text-sm">Loading skeleton</span>
          <TableSkeleton rows={3} />
        </div>
        <div className="ds-stack-2" style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="ds-spinner" aria-hidden="true" />
          <span className="ds-spinner ds-spinner-lg" aria-hidden="true" />
          <UiIcon name="calendar" />
        </div>
      </section>

      <section className="ds-stack-4">
        <h2 className="ds-heading-2">Tooltip & navigation</h2>
        <p>
          Queue ETA{" "}
          <Tooltip label="Estimated wait" tip="Rough time until the doctor is ready for you." />
        </p>
        <nav className="ds-nav" aria-label="Example">
          <Link className="ds-nav-link" href="/" aria-current="page">
            Home
          </Link>
          <Link className="ds-nav-link" href="/doctors">
            Doctors
          </Link>
        </nav>
      </section>

      <section className="ds-stack-4">
        <h2 className="ds-heading-2">Dialog shell</h2>
        <p className="ds-text-muted">Use the shared Modal component in portals; CSS primitives:</p>
        <DemoBlock
          className="ds-dialog"
          style={{ position: "relative", maxHeight: "none", boxShadow: "var(--shadow-md)" }}
        >
          <h3 className="ds-heading-3">Dialog title</h3>
          <p className="ds-text-sm ds-text-muted">Dialog body content.</p>
        </DemoBlock>
      </section>
    </main>
  );
}

function DemoBlock({
  children,
  className = "",
  style
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}