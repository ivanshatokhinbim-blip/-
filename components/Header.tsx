const navigation = [
  { label: 'Преимущества', href: '#benefits' },
  { label: 'Формат', href: '#format' },
  { label: 'Старт', href: '#cta' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-cream/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
        <a href="#hero" className="flex items-center gap-3 font-black text-ink" aria-label="Моё обучение">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink text-lg text-white shadow-soft">М</span>
          <span className="text-lg">Моё обучение</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-700 md:flex" aria-label="Основная навигация">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-coral">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#cta"
          className="hidden rounded-full bg-ink px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-coral sm:inline-flex"
        >
          Попробовать
        </a>
      </div>
    </header>
  );
}
