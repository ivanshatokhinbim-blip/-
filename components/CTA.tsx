export function CTA() {
  return (
    <section id="cta" className="px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-coral via-[#ff8f70] to-lilac p-8 text-center text-white shadow-soft sm:rounded-[3rem] sm:p-12 lg:p-16">
        <p className="text-sm font-bold uppercase tracking-[0.28em] text-white/80">Начните сегодня</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-black tracking-tight sm:text-5xl">
          Соберите личный план обучения за несколько минут
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/85">
          Оставьте заявку — мы покажем демо-кабинет, поможем выбрать цель и подскажем, какие изображения положить в /public для финальной сборки.
        </p>
        <form className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 rounded-[1.5rem] bg-white/16 p-3 backdrop-blur sm:flex-row" aria-label="Форма заявки">
          <input
            type="email"
            placeholder="Ваш email"
            className="min-h-14 flex-1 rounded-2xl border border-white/20 bg-white px-5 text-base font-semibold text-ink outline-none placeholder:text-slate-400"
            aria-label="Ваш email"
          />
          <button type="submit" className="min-h-14 rounded-2xl bg-ink px-7 text-base font-black text-white transition hover:bg-white hover:text-ink">
            Получить план
          </button>
        </form>
      </div>
    </section>
  );
}
