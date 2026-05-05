import Image from 'next/image';

const steps = ['Выберите цель', 'Получите маршрут', 'Учитесь короткими спринтами', 'Отслеживайте результат'];

export function Format() {
  return (
    <section id="format" className="px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-[2rem] bg-ink p-6 text-white shadow-soft sm:rounded-[3rem] sm:p-10 lg:grid-cols-2 lg:p-14">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-mint">Формат</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">Обучение помещается в ваш график</h2>
          <p className="mt-5 text-lg leading-8 text-white/70">
            Запускайте уроки с телефона в дороге или продолжайте на большом экране дома. Все материалы и прогресс синхронизированы.
          </p>
          <div className="mt-8 space-y-4">
            {steps.map((step) => (
              <div key={step} className="flex items-center gap-4 rounded-2xl bg-white/8 p-4 ring-1 ring-white/10">
                <span className="h-3 w-3 rounded-full bg-mint" />
                <span className="font-bold">{step}</span>
              </div>
            ))}
          </div>
        </div>
        <Image
          src="/mobile-progress.svg"
          width={620}
          height={520}
          alt="Адаптивный интерфейс платформы на телефоне и ноутбуке"
          className="mx-auto h-auto w-full max-w-xl"
        />
      </div>
    </section>
  );
}
