import { useState, useEffect, useRef } from 'react'
import './index.css'

/* ─── Icon helper ─── */
const Icon = ({ name, className = '' }) => (
  <span className={`material-symbols-outlined ${className}`}>{name}</span>
)

/* ─── Reveal on scroll ─── */
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('opacity-100', 'translate-y-0'); el.classList.remove('opacity-0', 'translate-y-8'); } },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return ref
}

const Reveal = ({ children, className = '', delay = '' }) => {
  const ref = useReveal()
  return (
    <div ref={ref} className={`opacity-0 translate-y-8 transition-all duration-700 ease-out ${delay} ${className}`}>
      {children}
    </div>
  )
}

/* ─── Navigation ─── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-xl shadow-[0_24px_48px_rgba(25,28,29,0.06)]' : 'bg-transparent'}`}>
      <div className="flex justify-between items-center w-full px-6 md:px-8 py-4 max-w-7xl mx-auto">
        <div className="text-2xl font-black tracking-tighter cursor-pointer hover:scale-105 transition-transform">
          Uppora
        </div>
        <div className="hidden md:flex items-center gap-8">
          {[['#pain', 'Проблемы'], ['#steps', 'Как работает'], ['#compare', 'Сравнение'], ['#finances', 'Бухгалтерия']].map(([href, label]) => (
            <a key={href} href={href} className="text-[var(--on-surface-variant)] font-medium hover:text-[var(--on-surface)] font-['Space_Grotesk'] tracking-tight transition-colors">{label}</a>
          ))}
        </div>
        <a href="#final-cta" className="cta-gradient text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-xl hover:scale-105 active:scale-95 transition-all duration-300">
          Оставить заявку
        </a>
      </div>
    </nav>
  )
}

/* ─── Calculator ─── */
function Calculator({ variant = 'hero' }) {
  const [value, setValue] = useState(1000)
  const bank = Math.round(value * 0.03)
  const uppora = Math.round(value * 0.015)
  const author = value - bank - uppora
  const pct = ((author / value) * 100).toFixed(1)
  const fmt = (n) => n.toLocaleString('ru-RU')

  if (variant === 'receipt') {
    return (
      <div className="bg-white rounded-2xl p-8 shadow-sm font-mono text-sm text-left max-w-md mx-auto">
        <div className="flex justify-between py-2"><span className="text-[var(--on-surface-variant)]">Каждый донат в</span><span className="font-bold">{fmt(value)} ₽</span></div>
        <div className="border-t border-dashed border-gray-300 my-2" />
        <div className="flex justify-between py-2"><span className="text-[var(--on-surface-variant)]">Автору</span><span className="font-bold text-xl text-[var(--primary)]">{fmt(author)} ₽</span></div>
        <div className="flex justify-between py-2"><span className="text-[var(--on-surface-variant)]">Банку (процессинг)</span><span>{fmt(bank)} ₽</span></div>
        <div className="flex justify-between py-2"><span className="text-[var(--on-surface-variant)]">Uppora</span><span>{fmt(uppora)} ₽</span></div>
        <div className="border-t-2 border-[var(--primary)] mt-2 pt-4 flex justify-between font-bold">
          <span>ИТОГО</span><span>{fmt(value)} ₽</span>
        </div>
      </div>
    )
  }

  return (
    <div className="glass-card rounded-2xl p-8 shadow-2xl border border-white/50 max-w-md w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold uppercase tracking-widest text-[var(--primary)]">Калькулятор</span>
      </div>
      <div className="text-4xl font-bold font-['Space_Grotesk'] mb-6 text-[var(--on-surface)]">
        {fmt(value)} <span className="text-xl text-[var(--on-surface-variant)]">₽</span>
      </div>
      <input
        type="range" min="100" max="10000" step="100" value={value}
        onChange={e => setValue(+e.target.value)}
        className="w-full h-1.5 rounded-full appearance-none bg-gray-200 cursor-pointer mb-6
          [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-[var(--primary)] [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:shadow-[0_0_20px_rgba(0,110,47,0.3)]"
      />
      <div className="space-y-3 text-sm">
        <div className="flex justify-between border-b border-gray-200 pb-3">
          <span className="text-[var(--on-surface-variant)]">Автору</span>
          <span className="font-bold text-lg text-[var(--primary)] font-['Space_Grotesk']">{fmt(author)} ₽</span>
        </div>
        <div className="flex justify-between border-b border-gray-200 pb-3">
          <span className="text-[var(--on-surface-variant)]">Банку (процессинг)</span>
          <span className="font-medium">{fmt(bank)} ₽</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[var(--on-surface-variant)]">Uppora</span>
          <span className="font-medium">{fmt(uppora)} ₽</span>
        </div>
      </div>
      <div className="h-2 rounded-full bg-gray-200 overflow-hidden mt-6">
        <div className="h-full rounded-full cta-gradient transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>
      <p className="text-xs text-center text-[var(--on-surface-variant)] mt-3 opacity-70">
        Альфа: комиссия 4,5% (3% эквайринг + 1,5% вывод). У конкурентов: 10–15%.
      </p>
    </div>
  )
}

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative pt-28 pb-20 px-6 md:px-8 overflow-hidden min-h-screen flex items-center" id="hero">
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[var(--primary-container)] rounded-full mix-blend-multiply opacity-10 blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="z-10">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--surface-container-high)] rounded-full mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" style={{ animation: 'pulse-dot 2s infinite' }} />
              <span className="text-xs font-semibold text-[var(--on-surface-variant)]">Alpha — набираем первых авторов</span>
            </div>
          </Reveal>
          <Reveal delay="delay-100">
            <h1 className="text-5xl md:text-7xl font-bold leading-[0.9] tracking-tight mb-6">
              Комиссия всего <span className="text-gradient">4,5%</span>
            </h1>
          </Reveal>
          <Reveal delay="delay-200">
            <p className="text-lg md:text-xl text-[var(--on-surface-variant)] max-w-lg mb-10 leading-relaxed">
              QR-донаты без регистрации для донатеров. Без подписок. Без паспорта. Вывод на карту в тот же день.
            </p>
          </Reveal>
          <Reveal delay="delay-300">
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href="#final-cta" className="cta-gradient text-white px-8 py-4 rounded-full font-bold text-base shadow-[0_24px_48px_rgba(34,197,94,0.3)] hover:scale-105 transition-all duration-300 text-center">
                Оставить заявку →
              </a>
              <a href="#steps" className="bg-white border border-gray-200 px-8 py-4 rounded-full font-bold text-base hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                <Icon name="play_circle" className="text-[var(--primary)]" />
                Как это работает
              </a>
            </div>
          </Reveal>
          <Reveal delay="delay-500">
            <div className="flex flex-wrap gap-6 text-sm text-[var(--on-surface-variant)]">
              <div className="flex items-center gap-2">
                <Icon name="shield" className="text-[var(--primary)] text-lg" />
                Платёжный партнёр — Т-Банк
              </div>
              <div className="flex items-center gap-2">
                <Icon name="verified" className="text-[var(--primary-container)] text-lg" />
                0% НДФЛ — договор дарения
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal delay="delay-200" className="flex justify-center lg:justify-end">
          <Calculator />
        </Reveal>
      </div>
    </section>
  )
}

/* ─── Pain Points ─── */
function PainPoints() {
  const pains = [
    { icon: 'percent', title: '10–15% комиссии', desc: 'Типичная платформа забирает 10% комиссии + 3% эквайринг. С каждой тысячи автору — 870 ₽.', answer: 'Uppora: 4,5% всего. Автору — 955 ₽' },
    { icon: 'person_add_disabled', title: 'Регистрация для донатера', desc: 'Хочешь поддержать автора — создай аккаунт, подтверди email, запомни пароль. Половина уходит.', answer: 'Uppora: ноль регистрации. QR → сумма → готово' },
    { icon: 'autorenew', title: 'Подписки = обязательства', desc: 'Подписная модель создаёт давление: автор обязан выдавать контент, фан — продлевать подписку.', answer: 'Uppora: разовые донаты. Благодарность, не обязательство' },
    { icon: 'schedule', title: 'Выплаты через неделю', desc: 'Деньги «на платформе» — вывод раз в неделю, у некоторых — раз в месяц или через 90 дней.', answer: 'Uppora: выплата на карту в тот же день' },
  ]

  return (
    <section className="py-20 md:py-28 px-6 md:px-8 bg-[var(--surface-container-low)] rounded-t-[3rem] md:rounded-t-[4rem]" id="pain">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="mb-16 md:mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-[var(--primary)] mb-4 block">Что не так с другими платформами</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Барьеры, которых <span className="text-[var(--error)] line-through decoration-[var(--error)] decoration-3">не должно быть</span></h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pains.map((p, i) => (
            <Reveal key={i} delay={`delay-${(i + 1) * 100}`}>
              <div className="glass-card p-8 md:p-10 rounded-2xl shadow-[0_24px_48px_rgba(25,28,29,0.04)] hover:-translate-y-2 transition-transform duration-500 border border-white/50 h-full flex flex-col">
                <div className="w-14 h-14 bg-[var(--error)]/10 text-[var(--error)] rounded-full flex items-center justify-center mb-6" style={{ background: 'rgba(186,26,26,0.1)' }}>
                  <Icon name={p.icon} className="text-3xl text-[var(--error)]" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3">{p.title}</h3>
                <p className="text-[var(--on-surface-variant)] leading-relaxed flex-1">{p.desc}</p>
                <div className="mt-5 pt-5 border-t border-gray-200 text-[var(--primary)] font-semibold text-sm flex items-center gap-2">
                  <Icon name="check_circle" className="text-lg" />
                  {p.answer}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── How It Works ─── */
function Steps() {
  const steps = [
    { icon: 'edit_note', title: 'Мы создаём страницу', desc: 'Только имя и карта для выплат. Без загрузки паспорта. Занимает ровно 2 минуты.', detail: 'Консьерж-онбординг: мы берём создание страницы на себя' },
    { icon: 'share', title: 'Делитесь ссылкой или QR', desc: 'Ссылка в био, QR на столе в кофейне, стикер на витрине. Один линк — все площадки.', detail: 'QR-кит: A5-постер, стикеры, карточка-памятка' },
    { icon: 'payments', title: 'Деньги на карте', desc: 'Донатер сканирует QR → вводит сумму → готово. Без регистрации. Деньги — в тот же день.', detail: 'Выплата через Т-Банк в тот же день' },
  ]

  return (
    <section className="py-20 md:py-32 px-6 md:px-8 relative overflow-hidden" id="steps">
      <div className="max-w-7xl mx-auto text-center mb-16 md:mb-24">
        <Reveal>
          <span className="text-xs font-bold uppercase tracking-widest text-[var(--primary)] mb-4 block">Три простых шага</span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">Начните получать донаты <span className="text-gradient">за 2 минуты</span></h2>
          <p className="text-lg text-[var(--on-surface-variant)] max-w-2xl mx-auto">Никаких сложных настроек. Всё готово к работе сразу.</p>
        </Reveal>
      </div>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 relative z-10">
          {steps.map((s, i) => (
            <Reveal key={i} delay={`delay-${(i + 1) * 100}`}>
              <div className="flex flex-col items-center text-center group">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white shadow-xl flex items-center justify-center mb-6 border-4 border-[var(--surface)] group-hover:scale-110 transition-transform duration-300">
                  <Icon name={s.icon} className="text-3xl md:text-4xl text-[var(--primary)]" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3">{s.title}</h3>
                <p className="text-[var(--on-surface-variant)] mb-4">{s.desc}</p>
                <div className="bg-[var(--surface-container-high)] rounded-xl px-4 py-3 text-sm text-[var(--on-surface-variant)]">
                  {s.detail}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="text-center mt-12">
          <a href="#final-cta" className="cta-gradient text-white px-8 py-4 rounded-full font-bold text-base shadow-[0_24px_48px_rgba(34,197,94,0.3)] hover:scale-105 transition-all duration-300 inline-block">
            Оставить заявку →
          </a>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── Comparison ─── */
function Comparison() {
  const rows = [
    ['Итого комиссия', '4,5%', '~11,7%', '~12%', '~13–15%', '~3–8%'],
    ['Регистрация донатера', '✓ Не нужна', '✗ Нужна', '✗ Нужна', '✗ Нужна', '✗ PayPal/Stripe'],
    ['Скорость выплат', 'В тот же день', '1–5 дней', 'До 90 дней', 'Раз в месяц', 'Напрямую'],
    ['Офлайн (QR-кит)', '✓ Есть', '✗', '✗', '✗', '✗'],
    ['НДФЛ для автора', '0% (дарение)', '13%+ (с 2026)', '13%+ (с 2026)', 'По стране', 'По стране'],
    ['Модель', 'Разовые донаты', 'Подписки', 'Стрим-донаты', 'Подписки', 'Донаты + подписки'],
    ['Онбординг', 'Консьерж', 'Self-serve', 'Self-serve', 'Self-serve', 'Self-serve'],
  ]

  return (
    <section className="py-20 md:py-32 px-6 md:px-8 bg-[var(--on-surface)] text-white rounded-[2rem] md:rounded-[3rem]" id="compare">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="mb-16 md:mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-[var(--primary-container)] mb-4 block">Сравнение</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">Uppora vs. <span className="text-[var(--primary-container)]">конкуренты</span></h2>
            <p className="text-zinc-400 text-lg">На основе публичных тарифов, март 2026</p>
          </div>
        </Reveal>
        <Reveal>
          <div className="overflow-x-auto rounded-2xl">
            <table className="w-full text-left min-w-[700px]">
              <thead>
                <tr className="border-b border-zinc-800">
                  {['Характеристика', 'Uppora', 'Boosty', 'DonationAlerts', 'Patreon', 'Ko-fi'].map((h, i) => (
                    <th key={i} className={`py-6 text-xs font-mono uppercase tracking-widest ${i === 1 ? 'text-[var(--primary-container)]' : 'text-zinc-500'}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {rows.map((row, ri) => (
                  <tr key={ri} className="group hover:bg-zinc-900/50 transition-colors">
                    {row.map((cell, ci) => (
                      <td key={ci} className={`py-5 ${ci === 0 ? 'font-medium text-zinc-200' : ci === 1 ? 'font-bold text-[var(--primary-container)]' : 'text-zinc-400 opacity-70'} ${cell.startsWith('✓') ? 'text-emerald-400' : cell.startsWith('✗') ? 'text-red-400' : ''}`}>
                        {ci === 1 && ri === 0 ? <span className="text-xl font-bold">{cell}</span> : cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-zinc-500 text-xs text-center mt-6">Данные из публичных тарифов платформ. Комиссии включают все сборы: платформа + эквайринг + вывод.</p>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── Legal Model ─── */
function LegalModel() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-8" id="legal">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[var(--primary)] mb-4 block">Юридическая модель</span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Две модели. Мы выбрали ту, <br className="hidden md:block" /><span className="text-gradient">что выгоднее автору.</span></h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <Reveal delay="delay-100">
            <div className="bg-white rounded-2xl p-8 border border-gray-200 opacity-60 h-full">
              <span className="inline-block px-3 py-1 bg-red-50 text-[var(--error)] text-xs font-bold uppercase tracking-wider rounded-full mb-6">Стандартный путь</span>
              <h3 className="text-2xl font-bold mb-6">Оплата услуг</h3>
              <div className="space-y-3 text-sm text-[var(--on-surface-variant)]">
                {['Донат отправляется', 'Попадает на счёт платформы (ООО)', 'Комиссия платформы 10–15%', 'Удержание НДФЛ 13%', 'Запрос на вывод средств', 'Остаток доходит автору'].map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-red-50 text-[var(--error)] text-xs font-bold flex items-center justify-center">{i + 1}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-gray-200 font-bold text-[var(--error)]">
                Потери: до 25–30% с каждого доната
              </div>
            </div>
          </Reveal>
          <Reveal delay="delay-200">
            <div className="bg-white rounded-2xl p-8 border-2 border-[var(--primary-container)] shadow-lg h-full">
              <span className="inline-block px-3 py-1 bg-emerald-50 text-[var(--primary)] text-xs font-bold uppercase tracking-wider rounded-full mb-6">Путь Uppora</span>
              <h3 className="text-2xl font-bold mb-6">Договор дарения</h3>
              <div className="space-y-3 text-sm text-[var(--on-surface-variant)]">
                {['Донатер отправляет деньги', 'Деньги сразу на карте автора'].map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-emerald-50 text-[var(--primary)] text-xs font-bold flex items-center justify-center">{i + 1}</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-6 border-t border-emerald-200 text-[var(--primary)] font-bold leading-relaxed">
                Основание: ст. 217 НК РФ<br />
                НДФЛ: 0%<br />
                Статус ИП/самозанятого: не нужен
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal className="text-center mt-8">
          <p className="text-sm text-[var(--on-surface-variant)] opacity-70">
            Дарение между физическими лицами не облагается НДФЛ по ст. 217 НК РФ, п. 18.1
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── Open Finances ─── */
function OpenFinances() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-8 bg-[var(--surface-container-low)]" id="finances">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <div className="relative">
            <div className="aspect-square bg-white rounded-2xl flex items-center justify-center p-12 overflow-hidden shadow-2xl relative max-w-md mx-auto">
              <div className="w-full h-full border-[1.5rem] border-[var(--primary)] rounded-full relative">
                <div className="absolute inset-0 border-[1.5rem] border-gray-200 rounded-full border-t-transparent border-r-transparent -rotate-45" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl md:text-6xl font-black">4%</span>
                  <span className="text-sm font-mono text-[var(--on-surface-variant)] uppercase tracking-widest">Наша доля</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-widest text-[var(--primary)] mb-4 block">Открытая бухгалтерия</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">На чём зарабатывает <span className="text-gradient">Uppora</span></h2>
            <p className="text-lg text-[var(--on-surface-variant)] leading-relaxed mb-8">
              Мы зарабатываем 15 ₽ с каждой тысячи. Не берём подписку. Не берём комиссию за контент. 15 рублей — наш единственный доход.
            </p>
          </Reveal>
          <Reveal delay="delay-100">
            <div className="space-y-4">
              {[
                { icon: 'verified_user', title: 'Процессинг карт', desc: '3% покрывает стоимость эквайринга через Т-Банк.' },
                { icon: 'cloud_sync', title: 'Инфраструктура', desc: 'Серверы, безопасность, поддержка 24/7.' },
                { icon: 'eco', title: 'Развитие платформы', desc: 'Постоянные улучшения: скорость, удобство, новые функции.' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-sm border-l-4 border-[var(--primary)]">
                  <Icon name={item.icon} className="text-[var(--primary)] text-2xl mt-0.5" />
                  <div>
                    <p className="font-bold text-base">{item.title}</p>
                    <p className="text-[var(--on-surface-variant)] text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ─── Founder ─── */
function Founder() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-8" id="founder">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <div className="glass-card rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 relative overflow-hidden flex flex-col md:flex-row items-center gap-10 md:gap-16 shadow-[0_24px_48px_rgba(25,28,29,0.06)]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--primary)]/5 rounded-full blur-3xl -mr-32 -mt-32" style={{ background: 'rgba(0,110,47,0.05)', filter: 'blur(48px)' }} />
            <div className="w-48 h-48 md:w-56 md:h-56 shrink-0 relative">
              <div className="absolute inset-0 bg-[var(--primary-container)] rounded-3xl rotate-6" />
              <div className="relative w-full h-full rounded-3xl shadow-lg bg-gradient-to-br from-emerald-200 to-emerald-400 flex items-center justify-center">
                <Icon name="person" className="text-7xl text-white/80" />
              </div>
            </div>
            <div>
              <span className="font-mono text-[var(--primary)] font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Основатель</span>
              <h3 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
                «Я видел, как авторы теряют 20–30% заработанного на комиссиях и налогах. Мы нашли способ делать это иначе.»
              </h3>
              <p className="text-base md:text-lg text-[var(--on-surface-variant)] italic mb-6 leading-relaxed">
                «Через договор дарения, где комиссия всего 4,5%. Мы убрали посредника, чтобы вы оставались в потоке.»
              </p>
              <div>
                <p className="font-bold text-lg">Илья Панов</p>
                <p className="text-[var(--primary)] font-medium">Основатель Uppora</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── FAQ ─── */
function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const questions = [
    { q: 'Есть ли отзывы?', a: 'Мы сейчас на стадии альфы, поэтому пока собираем первую волну авторов. Отзывов в классическом формате ещё немного, потому что платформа только запускается. Зато сейчас можно подключиться в числе первых и спокойно протестировать сервис на старте.' },
    { q: 'Почему подключаете к платформе сами?', a: 'Чтобы вам не пришлось разбираться в регистрации и настройках. Мы берём создание страницы на себя, всё настраиваем за пару минут.' },
    { q: 'Почему такая низкая комиссия?', a: 'Мы изначально хотели сделать сервис, который будет удобен и доступен авторам из разных ниш. Поэтому сделали комиссию максимально комфортной, чтобы донаты действительно оставались рабочим инструментом монетизации, а не съедались сервисом.' },
    { q: 'Могу зарегистрироваться и начать позднее? Страница «сгорит»?', a: 'Да, конечно. Вы можете зарегистрироваться сейчас, а начать пользоваться тогда, когда вам будет удобно. Страница никуда не исчезнет и не «сгорит».' },
    { q: 'У меня уже есть Boosty / VK Донаты — нужно ли отключаться?', a: 'Нет, не нужно. Uppora работает параллельно с другими сервисами донатов, так что ничего отключать не придётся. Вы можете просто использовать её как дополнительный способ поддержки.' },
    { q: 'Зачем мне дополнительный сервис для донатов?', a: 'Потому что далеко не все готовы оформлять ежемесячную подписку. Часто человек хочет просто поддержать автора один раз, здесь и сейчас. Для этого и создана Uppora: донатер переходит по ссылке, вводит сумму, и деньги поступают вам. Всё быстро, просто и без лишних действий.' },
    { q: 'Можно ли вывести на зарубежную карту?', a: 'Пока нет, сейчас вывод доступен только на карту РФ. Но в будущем мы планируем добавить и другие варианты вывода.' },
    { q: 'Сколько времени занимает подключение?', a: 'Обычно всего несколько минут. Мы сами помогаем с настройкой, поэтому с вашей стороны всё максимально просто.' },
    { q: 'Нужно ли что-то регулярно обновлять или вести?', a: 'Нет, ничего сложного не требуется. После подключения страница уже готова к использованию, и вы можете делиться ею тогда, когда посчитаете нужным.' },
    { q: 'Это замена другим способам монетизации?', a: 'Нет, скорее дополнение. Uppora подходит для разовой поддержки от аудитории и может работать вместе с подписками, закрытым контентом и другими сервисами.' },
    { q: 'На чём зарабатывает Uppora?', a: 'С каждой тысячи рублей донатов мы получаем 15 ₽ (1,5%). Ещё 30 ₽ (3%) забирает банк за процессинг. Итого комиссия 4,5%. Никаких подписок, скрытых сборов и комиссий за контент.' },
    { q: 'А что с налогами?', a: 'Донаты оформляются как договор дарения между физическими лицами. По ст. 217 НК РФ такие подарки не облагаются НДФЛ. Статус ИП или самозанятого не требуется.' },
  ]

  return (
    <section className="py-20 md:py-32 px-6 md:px-8 bg-[var(--surface-container-low)] rounded-b-[3rem] md:rounded-b-[4rem]" id="faq">
      <div className="max-w-3xl mx-auto">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16 tracking-tight">
            Частые <span className="text-[var(--primary)]">вопросы</span>
          </h2>
        </Reveal>
        <div className="space-y-3">
          {questions.map((item, i) => (
            <Reveal key={i} delay={i < 4 ? `delay-${i * 75}` : ''}>
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                <button
                  className="w-full flex justify-between items-center p-6 md:p-8 text-left focus:outline-none group"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                >
                  <span className="text-base md:text-lg font-bold pr-4">{item.q}</span>
                  <Icon
                    name="expand_more"
                    className={`text-[var(--primary)] text-2xl transition-transform duration-300 shrink-0 ${openIndex === i ? 'rotate-180' : ''}`}
                  />
                </button>
                <div className={`overflow-hidden transition-all duration-400 ${openIndex === i ? 'max-h-96 pb-6 md:pb-8' : 'max-h-0'}`}>
                  <p className="px-6 md:px-8 text-[var(--on-surface-variant)] leading-relaxed">{item.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Final CTA ─── */
function FinalCTA() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-8 text-center bg-white relative overflow-hidden" id="final-cta">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--primary)]/5 rounded-full blur-[100px] -z-0" style={{ background: 'rgba(0,110,47,0.05)', filter: 'blur(100px)' }} />
      <div className="max-w-xl mx-auto relative z-10">
        <Reveal>
          <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
            Бесплатно. Без паспорта.<br />Без <span className="text-gradient">подписки.</span>
          </h2>
        </Reveal>
        <Reveal delay="delay-100">
          <p className="text-lg text-[var(--on-surface-variant)] mb-10">
            Оставьте заявку — мы настроим страницу и QR за вас. Ответим в течение 2 часов.
          </p>
        </Reveal>
        <Reveal delay="delay-200">
          <form className="flex flex-col gap-3 mb-6">
            <input type="text" placeholder="Ваше имя" className="px-5 py-4 rounded-xl border border-gray-200 bg-[var(--surface-container-low)] text-base font-medium focus:outline-none focus:ring-2 focus:ring-[var(--primary-container)] transition-all" />
            <input type="email" placeholder="Email" className="px-5 py-4 rounded-xl border border-gray-200 bg-[var(--surface-container-low)] text-base font-medium focus:outline-none focus:ring-2 focus:ring-[var(--primary-container)] transition-all" />
            <select className="px-5 py-4 rounded-xl border border-gray-200 bg-[var(--surface-container-low)] text-base text-[var(--on-surface-variant)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-container)] transition-all appearance-none">
              <option value="" disabled selected>Ваша ниша</option>
              <option value="music">Музыка</option>
              <option value="education">Образование / лекции</option>
              <option value="art">Искусство / хендмейд</option>
              <option value="streaming">Стримы / видео</option>
              <option value="nko">НКО / благотворительность</option>
              <option value="other">Другое</option>
            </select>
            <button type="button" className="cta-gradient text-white px-8 py-5 rounded-full font-bold text-lg shadow-[0_24px_48px_rgba(34,197,94,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 mt-2">
              Оставить заявку →
            </button>
          </form>
        </Reveal>
        <Reveal delay="delay-300">
          <a href="https://t.me/uppora_support" target="_blank" rel="noopener" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 font-semibold text-sm hover:bg-gray-50 transition-all mb-6">
            Или напишите в Telegram
          </a>
          <p className="text-sm text-[var(--on-surface-variant)] opacity-60 mb-6">
            Удалить аккаунт можно в один клик. Нет донатов — нет расходов.
          </p>
          <div className="flex flex-wrap gap-6 justify-center text-xs text-[var(--on-surface-variant)] opacity-50">
            <div className="flex items-center gap-2"><Icon name="shield" className="text-base" /> SSL + PCI DSS</div>
            <div className="flex items-center gap-2"><Icon name="verified" className="text-base" /> Ст. 217 НК РФ — 0% НДФЛ</div>
            <div className="flex items-center gap-2"><Icon name="account_balance" className="text-base" /> Т-Банк — платёжный партнёр</div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="bg-zinc-50 w-full rounded-t-[2rem] md:rounded-t-[3rem] mt-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-8 md:px-12 py-16 max-w-7xl mx-auto">
        <div>
          <div className="text-2xl font-black tracking-tighter mb-4">Uppora</div>
          <p className="text-sm text-zinc-500 leading-relaxed">
            Платформа QR-донатов для авторов.<br />Поддерживать людей людям.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <p className="font-bold uppercase tracking-widest text-xs mb-1">Продукт</p>
          {[['#steps', 'Как это работает'], ['#compare', 'Сравнение'], ['#faq', 'FAQ']].map(([href, label]) => (
            <a key={href} href={href} className="text-zinc-500 hover:text-zinc-900 transition-colors text-sm">{label}</a>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <p className="font-bold uppercase tracking-widest text-xs mb-1">Контакты</p>
          <a href="https://t.me/uppora_support" target="_blank" rel="noopener" className="text-zinc-500 hover:text-zinc-900 transition-colors text-sm">Telegram</a>
          <a href="mailto:hello@uppora.org" className="text-zinc-500 hover:text-zinc-900 transition-colors text-sm">hello@uppora.org</a>
        </div>
      </div>
      <div className="border-t border-zinc-200 py-6 text-center text-xs text-zinc-400">
        &copy; 2026 Uppora. Платёжный партнёр — Т-Банк.
      </div>
    </footer>
  )
}

/* ─── App ─── */
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <PainPoints />
      <Steps />
      <Comparison />
      <LegalModel />
      <OpenFinances />
      <Founder />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  )
}
