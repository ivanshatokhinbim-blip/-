import { SectionHeading } from './SectionHeading';

const benefits = [
  {
    title: 'План под цель',
    description: 'Платформа собирает маршрут из уроков, практики и повторений под ваш темп и уровень.',
    icon: '✦',
  },
  {
    title: 'Поддержка наставника',
    description: 'Получайте обратную связь по заданиям и рекомендации, когда нужна помощь или новый вызов.',
    icon: '◎',
  },
  {
    title: 'Прогресс без хаоса',
    description: 'Видите сроки, результаты и ближайшие шаги в удобном кабинете на desktop и mobile.',
    icon: '▣',
  },
];

export function Benefits() {
  return (
    <section id="benefits" className="px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Преимущества"
          title="Всё, что помогает не бросить обучение"
          description="Мы объединили понятный интерфейс, персонализацию и практику, чтобы путь от первой темы до результата был прозрачным."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <article
              key={benefit.title}
              className="group rounded-[2rem] bg-white/80 p-7 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-2 hover:shadow-soft"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-cream text-2xl font-black text-coral ring-1 ring-coral/10">
                  {benefit.icon}
                </span>
                <span className="text-sm font-black text-slate-300">0{index + 1}</span>
              </div>
              <h3 className="mt-7 text-2xl font-black text-ink">{benefit.title}</h3>
              <p className="mt-4 text-base leading-7 text-slate-600">{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
