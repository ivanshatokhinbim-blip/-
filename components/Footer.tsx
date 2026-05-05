const footerLinks = ['Политика', 'Помощь', 'Контакты'];

export function Footer() {
  return (
    <footer className="border-t border-ink/10 px-5 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-black text-ink">Моё обучение</p>
          <p className="mt-1">© 2026. Образовательная платформа для персонального роста.</p>
        </div>
        <div className="flex flex-wrap gap-5 font-semibold">
          {footerLinks.map((link) => (
            <a key={link} href="#hero" className="transition hover:text-coral">
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
