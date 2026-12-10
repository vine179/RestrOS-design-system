import { Logo } from '../components/Logo';
import { Badge, Progress } from '../components/ui';
import { Block, Label, Row, Swatch, SwatchGrid } from './Doc';

const TYPE_ROLES: Array<{ role: string; size: string; className: string; note: string }> = [
  {
    role: 'Wordmark',
    size: 'SVG',
    className: 'font-display text-[26px] font-semibold tracking-[-0.02em]',
    note: 'Logo component, cap-height 64 units',
  },
  { role: 'Display', size: '18–19 px', className: 'font-display text-[19px] font-semibold', note: 'Dialogs, drawers' },
  { role: 'Body', size: '13–13.5 px', className: 'text-[13.5px]', note: 'Default copy and controls' },
  { role: 'Small', size: '12–12.5 px', className: 'text-[12.5px]', note: 'Hints, metadata' },
  { role: 'Micro', size: '10–11 px', className: 'text-[10.5px]', note: 'Table heads, badges' },
  {
    role: 'Eyebrow',
    size: '10 px',
    className: 'text-[10px] font-semibold uppercase tracking-[0.18em]',
    note: 'Nav group labels',
  },
  {
    role: 'Panel title',
    size: '12 px',
    className: 'text-[12px] font-medium uppercase tracking-[0.13em]',
    note: 'Card headers',
  },
];

export function Foundations() {
  return (
    <div className="flex flex-col gap-10">
      <Block
        title="Brand"
        description="The wordmark is set in the supplied letterforms. The O is an icosahedron drawn with three stroke paths at 4/74 stroke weight, scaled to the cap height."
      >
        <div className="flex flex-col gap-6">
          <div style={{ color: 'var(--text)' }}>
            <Logo />
          </div>
          <div className="flex flex-wrap items-center gap-8">
            <div>
              <Label>Compact mark</Label>
              <div style={{ color: 'var(--text)' }}>
                <Logo compact />
              </div>
            </div>
            <div className="max-w-[46ch]">
              <p className="text-[12.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
                Use the full wordmark in the sidebar. Use the compact mark in the mobile top bar.
                The mark inherits <span className="font-mono text-[11.5px]">currentColor</span>, so it
                needs no separate light or dark asset.
              </p>
            </div>
          </div>
        </div>
      </Block>

      <Block title="Colour — surfaces" description="Backgrounds step up in contrast from the page to the card. Panels never stack more than two levels.">
        <SwatchGrid>
          <Swatch name="Page" token="--bg" />
          <Swatch name="Panel" token="--panel" />
          <Swatch name="Panel 2" token="--panel-2" />
          <Swatch name="Panel 3" token="--panel-3" />
          <Swatch name="Border" token="--border" />
          <Swatch name="Border strong" token="--border-strong" />
        </SwatchGrid>
      </Block>

      <Block title="Colour — text and accent" description="Text has four steps. The accent is used only for selection, focus and actions — never for decoration.">
        <SwatchGrid>
          <Swatch name="Text" token="--text" />
          <Swatch name="Text soft" token="--text-soft" />
          <Swatch name="Muted" token="--muted" />
          <Swatch name="Muted 2" token="--muted-2" />
          <Swatch name="Accent" token="--accent" />
          <Swatch name="Accent soft" token="--accent-soft" />
        </SwatchGrid>
      </Block>

      <Block
        title="Colour — meaning"
        description="Colour carries state. Green is free or paid. Amber is waiting or low. Red is a problem. Purple is reserved or selected."
      >
        <div className="flex flex-col gap-5">
          <Row>
            <Badge tone="success" dot>Paid</Badge>
            <Badge tone="warn" dot>Pending</Badge>
            <Badge tone="danger" dot>Overdue</Badge>
            <Badge tone="accent" dot>Reserved</Badge>
            <Badge tone="neutral" dot>Draft</Badge>
          </Row>
          <SwatchGrid>
            <Swatch name="Success" token="--success" />
            <Swatch name="Success soft" token="--success-soft" />
            <Swatch name="Warn" token="--warn" />
            <Swatch name="Warn soft" token="--warn-soft" />
            <Swatch name="Danger" token="--danger" />
            <Swatch name="Danger soft" token="--danger-soft" />
          </SwatchGrid>
          <div>
            <Label>Table status</Label>
            <SwatchGrid>
              <Swatch name="Free" token="--edge-free" />
              <Swatch name="Occupied" token="--edge-occupied" />
              <Swatch name="Reserved" token="--edge-reserved" />
              <Swatch name="Cleaning" token="--edge-cleaning" />
            </SwatchGrid>
          </div>
        </div>
      </Block>

      <Block title="Typography" description="Inter for interface text. Space Grotesk for display and the wordmark. Sizes are fixed pixel values, not a fluid scale.">
        <div className="flex flex-col divide-y" style={{ borderColor: 'var(--border)' }}>
          {TYPE_ROLES.map((row) => (
            <div key={row.role} className="flex flex-wrap items-baseline justify-between gap-3 py-3">
              <div className="min-w-[160px]">
                <p className={row.className}>{row.role}</p>
                <p className="mt-1 text-[11px]" style={{ color: 'var(--muted-2)' }}>
                  {row.note}
                </p>
              </div>
              <span className="font-mono text-[11px]" style={{ color: 'var(--muted)' }}>
                {row.size}
              </span>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Radius, spacing and elevation" description="Radius stops at 8px. Spacing is a 4px grid, so cards inside a 16px grid sit 8px apart. Surfaces have no shadow.">
        <div className="flex flex-col gap-7">
          <div>
            <Label>Radius</Label>
            <div className="flex flex-wrap items-end gap-4">
              {[
                { name: 'sm · 4', px: 4 },
                { name: 'md · 6', px: 6 },
                { name: 'lg · 8', px: 8 },
                { name: 'pill', px: 999 },
              ].map((r) => (
                <div key={r.name} className="text-center">
                  <div
                    className="h-16 w-24 border"
                    style={{ borderRadius: r.px, background: 'var(--panel-2)', borderColor: 'var(--border-strong)' }}
                  />
                  <p className="mt-1.5 text-[11px]" style={{ color: 'var(--muted)' }}>{r.name}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <Label>Spacing</Label>
            <div className="flex flex-wrap items-center gap-3">
              {[4, 8, 12, 16, 20, 24, 32].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <span className="h-3 rounded-sm" style={{ width: s, background: 'var(--accent)' }} />
                  <span className="font-mono text-[10.5px]" style={{ color: 'var(--muted)' }}>{s}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[12px]" style={{ color: 'var(--muted)' }}>
              Card padding is 20–24px. Gap between cards is 8px. No spacing step is off the 4px grid.
            </p>
          </div>
          <div>
            <Label>Elevation</Label>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border p-4" style={{ background: 'var(--panel-2)', borderColor: 'var(--border)' }}>
                <p className="text-[12.5px] font-medium">Flat</p>
                <p className="mt-1 text-[11.5px]" style={{ color: 'var(--muted)' }}>Cards, panels, inputs. Border only.</p>
              </div>
              <div className="rounded-lg border p-4" style={{ background: 'var(--panel)', borderColor: 'var(--border-strong)', boxShadow: '0 32px 64px -24px rgba(0,0,0,0.5)' }}>
                <p className="text-[12.5px] font-medium">Overlay</p>
                <p className="mt-1 text-[11.5px]" style={{ color: 'var(--muted)' }}>Popover, modal, drawer only.</p>
              </div>
              <div className="rounded-lg border p-4" style={{ background: 'var(--bg)', borderColor: 'var(--border)' }}>
                <p className="text-[12.5px] font-medium">Progress</p>
                <div className="mt-2"><Progress value={64} /></div>
                <p className="mt-2 text-[11.5px]" style={{ color: 'var(--muted)' }}>1.5px tracks.</p>
              </div>
            </div>
          </div>
        </div>
      </Block>

      <Block title="Motion" description="Short, ease-out motion. All animation stops when the system asks for reduced motion.">
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { name: 'fadeUp', use: 'Page enter', spec: '280 ms · cubic-bezier(0.22, 1, 0.36, 1)' },
            { name: 'pop', use: 'Popover, modal', spec: '180 ms · ease-out' },
            { name: 'toastIn', use: 'Toasts', spec: '200 ms · ease-out' },
            { name: 'slideInRight', use: 'Drawer', spec: '260 ms · cubic-bezier(0.22, 1, 0.36, 1)' },
          ].map((m) => (
            <div key={m.name} className="rounded-lg border p-4" style={{ background: 'var(--panel-2)', borderColor: 'var(--border)' }}>
              <p className="font-mono text-[12px]">{m.name}</p>
              <p className="mt-1 text-[12px]" style={{ color: 'var(--muted)' }}>{m.use}</p>
              <p className="mt-0.5 font-mono text-[10.5px]" style={{ color: 'var(--muted-2)' }}>{m.spec}</p>
            </div>
          ))}
        </div>
      </Block>
    </div>
  );
}
