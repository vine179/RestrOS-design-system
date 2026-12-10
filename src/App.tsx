import { useEffect, useState } from 'react';
import { BookOpen, LayoutGrid, Moon, Shapes, Sun } from 'lucide-react';
import { Logo } from './components/Logo';
import { IconBtn } from './components/ui';
import { Foundations } from './sections/Foundations';
import { Components } from './sections/Components';
import { Patterns } from './sections/Patterns';

const SECTIONS = [
  { id: 'foundations', label: 'Foundations', note: 'Brand, colour, type, space', icon: Shapes },
  { id: 'components', label: 'Components', note: 'Buttons, fields, overlays', icon: LayoutGrid },
  { id: 'patterns', label: 'Patterns', note: 'Frames, cards, lists', icon: BookOpen },
] as const;

type SectionId = (typeof SECTIONS)[number]['id'];

export function App() {
  const [section, setSection] = useState<SectionId>('foundations');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="flex min-h-screen w-full" style={{ background: 'var(--bg)' }}>
      <aside className="sticky top-0 hidden h-screen w-[248px] shrink-0 flex-col overflow-y-auto px-5 pb-6 pt-7 md:flex">
        <div className="px-2.5" style={{ color: 'var(--text)' }}>
          <Logo />
        </div>
        <p className="mt-3 px-3.5 text-[10.5px] uppercase tracking-[0.16em]" style={{ color: 'var(--muted-2)' }}>
          Design system
        </p>
        <nav className="mt-7 flex flex-1 flex-col gap-1">
          {SECTIONS.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSection(item.id)}
                className={`flex items-start gap-3 rounded-lg px-3.5 py-2.5 text-left transition-colors ${active ? 'font-medium' : ''}`}
                style={
                  active
                    ? { background: 'var(--nav-active)', boxShadow: 'var(--nav-active-shadow)', color: 'var(--text)' }
                    : { color: 'var(--text-soft)' }
                }
              >
                <Icon size={17} className="mt-0.5" style={{ color: active ? 'var(--text)' : 'var(--muted)' }} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13.5px]">{item.label}</span>
                  <span className="mt-0.5 block text-[11px]" style={{ color: 'var(--muted)' }}>{item.note}</span>
                </span>
              </button>
            );
          })}
        </nav>
        <p className="px-3.5 text-[10.5px] leading-relaxed" style={{ color: 'var(--muted-2)' }}>
          v1.0 · mirrors the RESTROS app tokens and components.
        </p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b backdrop-blur" style={{ borderColor: 'var(--border)', background: 'color-mix(in srgb, var(--bg) 88%, transparent)' }}>
          <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 md:hidden" style={{ color: 'var(--text)' }}>
              <Logo compact />
            </div>
            <div className="hidden flex-col md:flex">
              <span className="text-[13px] font-medium">{SECTIONS.find((s) => s.id === section)?.label}</span>
              <span className="text-[11px]" style={{ color: 'var(--muted)' }}>Restros design system</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="mr-2 hidden items-center gap-1 rounded-full border p-0.5 sm:flex" style={{ borderColor: 'var(--border)' }}>
                {SECTIONS.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSection(item.id)}
                    className="rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors"
                    style={
                      section === item.id
                        ? { background: 'var(--panel)', color: 'var(--text)', border: '1px solid var(--border)' }
                        : { color: 'var(--muted)', border: '1px solid transparent' }
                    }
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <IconBtn label="Toggle theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
              </IconBtn>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1120px] flex-1 px-4 pb-24 pt-7 sm:px-6 lg:px-8">
          <div className="animate-in" key={section}>
            {section === 'foundations' && <Foundations />}
            {section === 'components' && <Components />}
            {section === 'patterns' && <Patterns />}
          </div>
        </main>
      </div>

      <nav
        className="fixed inset-x-3 bottom-3 z-50 rounded-lg border p-1.5 md:hidden"
        style={{ background: 'var(--panel)', borderColor: 'var(--border-strong)' }}
        aria-label="Sections"
      >
        <div className="flex items-center gap-1">
          {SECTIONS.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSection(item.id)}
                className="flex flex-1 flex-col items-center gap-1 rounded-lg py-1.5"
                style={{ color: active ? 'var(--text)' : 'var(--muted)' }}
              >
                <Icon size={18} strokeWidth={active ? 2 : 1.6} />
                <span className="text-[9.5px] leading-none">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
