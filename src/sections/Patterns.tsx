import { ArrowUpRight, CalendarCheck, CreditCard, Users } from 'lucide-react';
import { Avatar, Badge, Btn, Card, Panel, Progress, TableShell, TD, TH } from '../components/ui';
import { Block, Label } from './Doc';

const STATS = [
  { label: 'Revenue today', value: '€4,280', delta: '+12.4%', tone: 'accent' as const, icon: CreditCard },
  { label: 'Guests', value: '186', delta: '+8', tone: 'success' as const, icon: Users },
  { label: 'Bookings', value: '24', delta: '4 pending', tone: 'warn' as const, icon: CalendarCheck },
];

const SERVICE = [
  { shift: 'Lunch', covers: 84, target: 90 },
  { shift: 'Dinner', covers: 142, target: 160 },
];

export function Patterns() {
  return (
    <div className="flex flex-col gap-10">
      <Block
        title="Page frame"
        description="Every page uses the same frame: 1500px maximum width, 24–32px side padding, and one row of actions at the top right. Pages have no title — the active navigation item names the page."
      >
        <div className="rounded-lg border p-4" style={{ borderColor: 'var(--border-strong)', background: 'var(--bg)' }}>
          <div className="mb-4 flex items-center justify-between gap-3">
            <span className="text-[12px]" style={{ color: 'var(--muted)' }}>Active location</span>
            <div className="flex gap-2">
              <Btn variant="outline" size="sm">Export</Btn>
              <Btn variant="accent" size="sm">New order</Btn>
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-20 rounded-lg border" style={{ background: 'var(--panel)', borderColor: 'var(--border)' }} />
            ))}
          </div>
        </div>
      </Block>

      <Block title="Stat cards" description="One number per card, a 12px label above and a small delta badge. Cards sit 8px apart.">
        <div className="grid gap-2 sm:grid-cols-3">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} className="p-5">
                <div className="flex items-start justify-between">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: 'var(--panel-2)', color: 'var(--muted)' }}>
                    <Icon size={15} />
                  </span>
                  <Badge tone={stat.tone}>{stat.delta}</Badge>
                </div>
                <p className="mt-4 font-display text-[24px] font-semibold tracking-[-0.02em]">{stat.value}</p>
                <p className="mt-0.5 text-[11.5px]" style={{ color: 'var(--muted)' }}>{stat.label}</p>
              </Card>
            );
          })}
        </div>
      </Block>

      <Block title="List panel" description="Panel header holds a small caps title, an optional subtitle and one action. Rows are 56px and use the same padding.">
        <Panel
          title="Recent bookings"
          subtitle="Today · all sections"
          action={<Btn variant="ghost" size="xs" icon={<ArrowUpRight size={13} />}>View all</Btn>}
        >
          <TableShell>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {['Guest', 'Time', 'Table', 'Status'].map((h) => (
                  <th key={h} className={TH} style={{ color: 'var(--muted)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Jenny Wilson', time: '20:00', table: 'T05', status: 'Confirmed', tone: 'success' as const },
                { name: 'Robert Fox', time: '20:30', table: 'T11', status: 'Pending', tone: 'warn' as const },
                { name: 'Amelie Laurent', time: '21:00', table: 'T02', status: 'Confirmed', tone: 'success' as const },
                { name: 'Devon Lane', time: '21:15', table: 'T09', status: 'Late', tone: 'danger' as const },
              ].map((row) => (
                <tr key={row.name} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td className={TD}><span className="flex items-center gap-2.5"><Avatar name={row.name} size={28} />{row.name}</span></td>
                  <td className={TD}>{row.time}</td>
                  <td className={TD}>{row.table}</td>
                  <td className={TD}><Badge tone={row.tone} dot>{row.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </TableShell>
        </Panel>
      </Block>

      <Block title="Two-column split" description="Charts and tables take the wide column. Small summaries take the narrow column.">
        <div className="grid gap-2 lg:grid-cols-3">
          <Panel title="Service load" subtitle="Covers against target" className="lg:col-span-2">
            <div className="flex flex-col gap-5 px-5 pb-5 sm:px-6">
              {SERVICE.map((row) => (
                <div key={row.shift}>
                  <div className="mb-1.5 flex items-baseline justify-between">
                    <span className="text-[12.5px]">{row.shift}</span>
                    <span className="text-[11.5px] tabular-nums" style={{ color: 'var(--muted)' }}>
                      {row.covers} / {row.target}
                    </span>
                  </div>
                  <Progress value={(row.covers / row.target) * 100} />
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="By channel" subtitle="Share of covers">
            <div className="flex flex-col gap-3 px-5 pb-5 sm:px-6">
              {[
                { name: 'Walk-in', pct: 46 },
                { name: 'Booked', pct: 38 },
                { name: 'Delivery', pct: 16 },
              ].map((row) => (
                <div key={row.name} className="flex items-center justify-between text-[12.5px]">
                  <span>{row.name}</span>
                  <span className="tabular-nums" style={{ color: 'var(--muted)' }}>{row.pct}%</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </Block>

      <Block title="Rules to keep the look consistent">
        <ul className="flex flex-col gap-2.5 text-[12.5px] leading-relaxed">
          {[
            'Radius stops at 8px. Pills are the only fully round shape.',
            'No shadow on a surface. Shadow is a signal that a layer floats above the page.',
            'Gaps between cards are 8px, and every space is a multiple of 4px.',
            'Colour is meaning: green free or paid, amber waiting, red problem, purple reserved or selected.',
            'No page titles. The active navigation item is the title.',
            'Text is never smaller than 10px, and metadata never falls below 10.5px.',
            'Every tab and filter applies to the active location only.',
          ].map((rule) => (
            <li key={rule} className="flex gap-2.5">
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full" style={{ background: 'var(--accent)' }} />
              <span style={{ color: 'var(--text-soft)' }}>{rule}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5">
          <Label>Checklist before a screen ships</Label>
          <p className="text-[12.5px]" style={{ color: 'var(--muted)' }}>
            One primary action. One accent colour use. Light and dark both checked. Keyboard focus visible.
          </p>
        </div>
      </Block>
    </div>
  );
}
