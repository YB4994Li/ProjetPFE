import React from 'react';

const paths = {
  school: (
    <>
      <path d="m3 10 9-5 9 5-9 5-9-5Z" />
      <path d="M7 12v5c3 2 7 2 10 0v-5" />
      <path d="M4 19h16" />
    </>
  ),
  grid: (
    <>
      <path d="M4 4h6v6H4z" />
      <path d="M14 4h6v6h-6z" />
      <path d="M4 14h6v6H4z" />
      <path d="M14 14h6v6h-6z" />
    </>
  ),
  archive: (
    <>
      <path d="M4 7h16v13H4z" />
      <path d="M3 4h18v3H3z" />
      <path d="M9 12h6" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
      <path d="M9.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  logout: (
    <>
      <path d="M10 17 15 12l-5-5" />
      <path d="M15 12H3" />
      <path d="M14 4h4a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-4" />
    </>
  ),
  upload: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="m17 8-5-5-5 5" />
      <path d="M12 3v12" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8" />
      <path d="M8 17h5" />
    </>
  ),
  folder: (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z" />
      <path d="M8 13h8" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  edit: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </>
  ),
  trash: (
    <>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </>
  ),
  key: (
    <>
      <circle cx="7.5" cy="14.5" r="4.5" />
      <path d="m11 11 9-9" />
      <path d="m16 7 2 2" />
      <path d="m18 5 2 2" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>
  ),
  arrowLeft: (
    <>
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-5" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
      <path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
    </>
  ),
  code: (
    <>
      <path d="m8 9-4 3 4 3" />
      <path d="m16 9 4 3-4 3" />
    </>
  ),
  calendar: (
    <>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <path d="M3 10h18" />
      <path d="M5 5h14a2 2 0 0 1 2 2v13H3V7a2 2 0 0 1 2-2Z" />
    </>
  ),
  user: (
    <>
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </>
  )
};

export function Icon({ name, className = 'h-5 w-5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] || paths.file}
    </svg>
  );
}

export function Sidebar({ title, subtitle, activeKey, items, action, onLogout, logoutLabel = 'Cerrar sesión' }) {
  return (
    <aside className="portal-sidebar hidden h-screen w-[280px] shrink-0 border-r border-slate-300 bg-[#f7f9ff] md:flex md:flex-col">
      <div className="flex items-center gap-3 px-7 py-7">
        <div className="flex h-10 w-10 items-center justify-center rounded bg-[#0b55d8] text-white shadow-sm">
          <Icon name="school" className="h-6 w-6" />
        </div>
        <div>
          <h2 className="text-xl font-extrabold leading-tight text-[#0752c8]">{title}</h2>
          <p className="mt-1 text-xs font-bold uppercase tracking-[0.18em] text-slate-700">{subtitle}</p>
        </div>
      </div>

      <nav className="mt-7 flex-1 space-y-1 px-0">
        {items.map((item) => {
          const isActive = activeKey === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={item.onClick}
              className={`flex w-full items-center gap-4 border-l-4 px-7 py-4 text-left text-base transition ${
                isActive
                  ? 'border-[#075be8] bg-[#eaf1ff] font-semibold text-[#004fd6]'
                  : 'border-transparent text-slate-700 hover:bg-white hover:text-[#004fd6]'
              }`}
            >
              <Icon name={item.icon} className="h-5 w-5 shrink-0" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="border-t border-slate-300 p-5">
        {action && (
          <button
            type="button"
            onClick={action.onClick}
            className={`mb-5 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-base font-bold text-white shadow-sm transition ${
              action.tone === 'green' ? 'bg-[#08734f] hover:bg-[#065f41]' : 'bg-[#0b55d8] hover:bg-[#0948b8]'
            }`}
          >
            <Icon name={action.icon || 'plus'} className="h-5 w-5" />
            {action.label}
          </button>
        )}
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 px-3 py-3 text-left text-red-600 transition hover:text-red-700"
        >
          <Icon name="logout" className="h-5 w-5" />
          {logoutLabel}
        </button>
      </div>
    </aside>
  );
}

export function Topbar({ showImport, onImport, importLabel = 'Importar EFM', avatar }) {
  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-300 bg-white px-6 md:px-8">
      <div className="flex flex-1 items-center justify-end gap-6">
        {showImport && onImport && (
          <button
            type="button"
            onClick={onImport}
            className="hidden items-center gap-2 rounded bg-[#0752c8] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#0046ad] xl:flex"
          >
            <Icon name="upload" className="h-5 w-5" />
            {importLabel}
          </button>
        )}
        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-[#dfe9ff] text-sm font-extrabold text-[#0752c8] shadow-sm">
          {avatar || 'EF'}
        </div>
      </div>
    </header>
  );
}

export function PageShell({ sidebar, topbar, children }) {
  return (
    <div className="min-h-screen bg-[#f5f7fc] text-[#0b172a]">
      <div className="flex min-h-screen">
        {sidebar}
        <div className="min-w-0 flex-1">
          {topbar}
          <main className="mx-auto w-full max-w-[1380px] px-5 py-8 md:px-8">{children}</main>
        </div>
      </div>
    </div>
  );
}

export function StatCard({ icon, label, value, badge, tone = 'blue' }) {
  const toneClasses = {
    blue: 'bg-[#dce9ff] text-[#0752c8]',
    green: 'bg-[#dff4ea] text-[#08734f]',
    violet: 'bg-[#e7e3ff] text-[#4f46e5]',
    red: 'bg-[#fff0f0] text-[#d52525]'
  };

  return (
    <div className="rounded-lg border border-slate-300 bg-white p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="mb-6 flex items-start justify-between">
        <div className={`flex h-14 w-14 items-center justify-center rounded ${toneClasses[tone] || toneClasses.blue}`}>
          <Icon name={icon} className="h-7 w-7" />
        </div>
        {badge && <span className="rounded bg-[#e9f8ef] px-3 py-1 text-sm font-extrabold text-[#08734f]">{badge}</span>}
      </div>
      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-500">{label}</p>
      <p className="mt-2 text-4xl font-extrabold tracking-normal text-[#0b172a]">{value}</p>
    </div>
  );
}

export function Panel({ children, className = '' }) {
  return <section className={`rounded-lg border border-slate-300 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.06)] ${className}`}>{children}</section>;
}

export function Pill({ children, tone = 'blue' }) {
  const toneClasses = {
    blue: 'bg-[#dce9ff] text-[#0752c8]',
    green: 'bg-[#dff4ea] text-[#08734f]',
    violet: 'bg-[#e7e3ff] text-[#4f46e5]',
    red: 'bg-[#fff0f0] text-[#d52525]',
    slate: 'bg-slate-100 text-slate-700'
  };
  return <span className={`inline-flex items-center rounded px-3 py-1 text-sm font-bold ${toneClasses[tone] || toneClasses.blue}`}>{children}</span>;
}

export function ActionIconButton({ title, icon, onClick, tone = 'blue', href }) {
  const toneClasses = {
    blue: 'text-[#004fd6] hover:bg-[#eaf1ff]',
    green: 'text-[#08734f] hover:bg-[#e9f8ef]',
    red: 'text-[#d52525] hover:bg-[#fff0f0]',
    slate: 'text-slate-700 hover:bg-slate-100'
  };
  const className = `inline-flex h-10 w-10 items-center justify-center rounded border border-transparent transition ${toneClasses[tone] || toneClasses.blue}`;

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" title={title} className={className}>
        <Icon name={icon} className="h-5 w-5" />
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} title={title} className={className}>
      <Icon name={icon} className="h-5 w-5" />
    </button>
  );
}
