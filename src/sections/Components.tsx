import { useState } from 'react';
import { CalendarDays, Plus, Search, Settings2, Trash2, Users } from 'lucide-react';
import {
  Avatar,
  Badge,
  Btn,
  Card,
  CheckMark,
  Drawer,
  EmptyState,
  Field,
  IconBtn,
  Input,
  MenuItem,
  Modal,
  Panel,
  Popover,
  Progress,
  SearchInput,
  Segmented,
  Select,
  TableShell,
  TD,
  TH,
  Textarea,
  Toggle,
} from '../components/ui';
import { Block, Label, Row } from './Doc';

export function Components() {
  const [toggle, setToggle] = useState(true);
  const [segment, setSegment] = useState<'all' | 'free' | 'busy'>('all');
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [checked, setChecked] = useState(true);

  return (
    <div className="flex flex-col gap-10">
      <Block title="Buttons" description="Six variants, three sizes. Primary is the strongest action on a screen. Accent is reserved for the single main action.">
        <div className="flex flex-col gap-6">
          <div>
            <Label>Variants</Label>
            <Row>
              <Btn variant="accent" icon={<Plus size={15} />}>New booking</Btn>
              <Btn variant="primary">Save</Btn>
              <Btn variant="soft">Filter</Btn>
              <Btn variant="outline">Export</Btn>
              <Btn variant="ghost">Cancel</Btn>
              <Btn variant="danger" icon={<Trash2 size={14} />}>Delete</Btn>
            </Row>
          </div>
          <div>
            <Label>Sizes</Label>
            <Row>
              <Btn size="xs">Extra small</Btn>
              <Btn size="sm">Small</Btn>
              <Btn size="md">Medium</Btn>
            </Row>
          </div>
          <div>
            <Label>Disabled and icon-only</Label>
            <Row>
              <Btn disabled>Disabled</Btn>
              <IconBtn label="Search"><Search size={17} /></IconBtn>
              <IconBtn label="Settings" active><Settings2 size={17} /></IconBtn>
              <IconBtn label="Small" size="sm"><Plus size={15} /></IconBtn>
            </Row>
          </div>
        </div>
      </Block>

      <Block title="Fields" description="Inputs are 40px high with a 12px radius. Labels sit above the field in 11px caps.">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Guest name" hint="First and last name.">
            <Input placeholder="Jane Cooper" />
          </Field>
          <Field label="Table">
            <Select defaultValue="t05">
              <option value="t05">T05 · Window</option>
              <option value="t07">T07 · Terrace</option>
            </Select>
          </Field>
          <Field label="Note" className="sm:col-span-2">
            <Textarea rows={3} placeholder="Allergy, seating or timing note…" />
          </Field>
          <div className="sm:col-span-2">
            <Label>Search</Label>
            <SearchInput value={query} onChange={setQuery} placeholder="Search guests, tables, invoices…" />
          </div>
        </div>
      </Block>

      <Block title="Selection" description="Toggles commit at once. Segments filter a view. Check marks confirm a pick.">
        <div className="flex flex-col gap-6">
          <Row>
            <Toggle checked={toggle} onChange={setToggle} label="Example toggle" />
            <Toggle checked={toggle} onChange={setToggle} label="Small toggle" size="sm" />
            <button className="flex items-center gap-2.5" onClick={() => setChecked(!checked)}>
              <CheckMark checked={checked} />
              <span className="text-[13px]">Notify the kitchen</span>
            </button>
          </Row>
          <Segmented
            value={segment}
            onChange={setSegment}
            options={[
              { value: 'all', label: 'All', count: 18 },
              { value: 'free', label: 'Free', count: 9 },
              { value: 'busy', label: 'Occupied', count: 7 },
            ]}
          />
        </div>
      </Block>

      <Block title="Feedback" description="Badges are pills with an optional dot. The five tones match the state colours.">
        <div className="flex flex-col gap-6">
          <Row>
            <Badge tone="success" dot>Completed</Badge>
            <Badge tone="warn" dot>Pending</Badge>
            <Badge tone="danger" dot>Overdue</Badge>
            <Badge tone="accent" dot>Reserved</Badge>
            <Badge tone="neutral">Draft</Badge>
          </Row>
          <div>
            <Label>Progress</Label>
            <div className="flex max-w-lg flex-col gap-3">
              <Progress value={72} />
              <Progress value={48} tone="success" />
              <Progress value={24} tone="warn" />
            </div>
          </div>
          <div>
            <Label>Avatars</Label>
            <Row>
              <Avatar name="Jane Cooper" />
              <Avatar name="Albert Flores" size={30} />
              <Avatar name="Courtney Henry" size={44} />
            </Row>
          </div>
        </div>
      </Block>

      <Block title="Surfaces" description="A panel is a card with an optional header and action. Use one panel per idea.">
        <div className="grid gap-2 sm:grid-cols-2">
          <Panel title="Tonight" subtitle="Service 18:00 – 23:00" action={<Badge tone="success">Open</Badge>}>
            <div className="px-5 pb-5 sm:px-6">
              <p className="font-display text-[28px] font-semibold tracking-[-0.02em]">68</p>
              <p className="text-[12px]" style={{ color: 'var(--muted)' }}>Guests seated</p>
            </div>
          </Panel>
          <Card className="flex items-center justify-between p-5">
            <div>
              <p className="text-[12px] uppercase tracking-[0.13em]" style={{ color: 'var(--muted)' }}>Revenue</p>
              <p className="mt-1 font-display text-[24px] font-semibold">€4,280</p>
            </div>
            <Badge tone="accent">+12%</Badge>
          </Card>
        </div>
      </Block>

      <Block title="Table" description="Tables scroll sideways on small screens. Heads are 10.5px caps, cells are 13px.">
        <TableShell>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              {['Table', 'Guests', 'Server', 'Status', 'Bill'].map((h) => (
                <th key={h} className={TH} style={{ color: 'var(--muted)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { id: 'T05', guests: 4, server: 'Courtney Henry', status: 'Free', bill: '—', tone: 'success' as const },
              { id: 'T07', guests: 2, server: 'Jane Cooper', status: 'Occupied', bill: '€86', tone: 'warn' as const },
              { id: 'T11', guests: 6, server: 'Albert Flores', status: 'Reserved', bill: '—', tone: 'accent' as const },
            ].map((row) => (
              <tr key={row.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td className={TD}><span className="font-medium">{row.id}</span></td>
                <td className={TD}>{row.guests}</td>
                <td className={TD}><span className="flex items-center gap-2"><Avatar name={row.server} size={24} />{row.server}</span></td>
                <td className={TD}><Badge tone={row.tone} dot>{row.status}</Badge></td>
                <td className={TD}>{row.bill}</td>
              </tr>
            ))}
          </tbody>
        </TableShell>
      </Block>

      <Block title="Empty state" description="An icon, one line of plain text and one action. No illustration.">
        <EmptyState
          icon={<CalendarDays size={20} />}
          title="No bookings for this day"
          description="New bookings appear here as soon as a guest confirms."
          action={<Btn variant="accent" icon={<Plus size={15} />}>Add booking</Btn>}
        />
      </Block>

      <Block title="Overlays" description="Overlays are the only surfaces with a shadow. Modal is 560px, drawer is 420px, popover is 320–344px.">
        <div className="flex flex-wrap items-center gap-3">
          <Btn variant="outline" onClick={() => setModal(true)}>Open modal</Btn>
          <Btn variant="outline" onClick={() => setDrawer(true)}>Open drawer</Btn>
          <Popover
            width={280}
            trigger={(open, toggleOpen) => (
              <Btn variant="soft" onClick={toggleOpen}>{open ? 'Close menu' : 'Open menu'}</Btn>
            )}
          >
            {(close) => (
              <div className="p-2">
                <MenuItem icon={<Settings2 size={14} />} onClick={close}>Restaurant settings</MenuItem>
                <MenuItem icon={<Users size={14} />} onClick={close}>Team</MenuItem>
                <MenuItem icon={<Trash2 size={14} />} danger onClick={close}>Remove location</MenuItem>
              </div>
            )}
          </Popover>
        </div>

        <Modal
          open={modal}
          onClose={() => setModal(false)}
          title="Add a booking"
          description="The booking is held for 15 minutes."
          footer={
            <>
              <Btn variant="ghost" onClick={() => setModal(false)}>Cancel</Btn>
              <Btn variant="accent" onClick={() => setModal(false)}>Create booking</Btn>
            </>
          }
        >
          <Field label="Guest name"><Input placeholder="Jenny Wilson" /></Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Date"><Input type="date" defaultValue="2026-12-09" /></Field>
            <Field label="Guests"><Input type="number" defaultValue={3} /></Field>
          </div>
        </Modal>

        <Drawer
          open={drawer}
          onClose={() => setDrawer(false)}
          title="Table T07"
          subtitle="Terrace · 4 seats"
          badge={<Badge tone="warn" dot>Occupied</Badge>}
          footer={<Btn variant="accent" className="w-full">Close bill</Btn>}
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Avatar name="Jane Cooper" size={40} />
              <div>
                <p className="text-[13px] font-medium">Jane Cooper</p>
                <p className="text-[11.5px]" style={{ color: 'var(--muted)' }}>Server · since 18:40</p>
              </div>
            </div>
            <div className="rounded-lg border p-4" style={{ borderColor: 'var(--border)' }}>
              <p className="text-[12px]" style={{ color: 'var(--muted)' }}>Open bill</p>
              <p className="mt-1 font-display text-[22px] font-semibold">€86.00</p>
            </div>
            <Progress value={60} tone="warn" />
          </div>
        </Drawer>
      </Block>
    </div>
  );
}
