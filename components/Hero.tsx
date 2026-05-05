import Image from 'next/image';

const stats = [
  { value: '24/7', label: 'доступ к урокам' },
  { value: '92%', label: 'доходят до цели' },
  { value: '15 мин', label: 'до первого плана' },
];

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
      <div className="absolute left-1/2 top-20 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-mint/30 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.98fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-coral/20 bg-white/70 px-4 py-2 text-sm font-bold text-coral shadow-sm">
            <span className="h-2 w-2 rounded-full bg-coral" />
            Персональная траектория обучения
          </div>
          <h1 className="mt-7 max-w-3xl text-4xl font-black leading-[1.04] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Учитесь легче, быстрее и с понятным результатом
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
            Соберите программу под свои цели: короткие уроки, практические задания, поддержка наставника и прогресс на одном экране.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#cta"
              className="inline-flex items-center justify-center rounded-full bg-coral px-7 py-4 text-base font-black text-white shadow-soft transition hover:-translate-y-1 hover:bg-ink"
            >
              Начать обучение
            </a>
            <a
              href="#benefits"
              className="inline-flex items-center justify-center rounded-full border border-ink/10 bg-white/75 px-7 py-4 text-base font-black text-ink transition hover:-translate-y-1 hover:border-coral hover:text-coral"
            >
              Смотреть преимущества
            </a>
          </div>
          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3 sm:gap-5">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-3xl bg-white/75 p-4 shadow-sm ring-1 ring-ink/5 sm:p-5">
                <div className="text-2xl font-black text-ink sm:text-3xl">{stat.value}</div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-lilac/25 blur-2xl" />
          <div className="relative rounded-[2rem] bg-white p-4 shadow-soft ring-1 ring-ink/5 sm:rounded-[2.5rem] sm:p-6">
            <Image
              src="/hero-learning.svg"
              width={720}
              height={560}
              priority
              alt="Студент проходит онлайн-курс на образовательной платформе"
              className="h-auto w-full rounded-[1.5rem]"
            />
            <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-ink/90 p-4 text-white backdrop-blur sm:bottom-10 sm:left-10 sm:right-auto sm:w-72">
              <p className="text-sm font-bold text-mint">Сегодня</p>
              <p className="mt-1 text-lg font-black">3 урока и практика уже в плане</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
