import { useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import {
  ArrowRight,
  Banknote,
  BarChart3,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  DollarSign,
  Facebook,
  FolderKanban,
  History,
  Layers,
  ListChecks,
  Loader2,
  Menu,
  MousePointerClick,
  Rocket,
  Send,
  ShieldCheck,
  Shuffle,
  SlidersHorizontal,
  Timer,
  Users,
  Wallet,
  X,
  Zap,
} from 'lucide-react'
import { BGPattern } from '@/components/ui/bg-pattern'
import TypewriterLoop from '@/components/ui/typewriter-loop'
import { LanguageToggle } from '@/components/LanguageToggle'
import { useLanguage } from '@/context/LanguageContext'

const FB_BLUE = '#1877F2'
const FB_BLUE_LIGHT = '#5AA2FF'
const GRID_FILL = 'rgba(148, 163, 184, 0.09)'

const IMG_PHONE_FB =
  'https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=1260'
const IMG_ANALYTICS =
  'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1260'
const IMG_TEAM =
  'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1260'

const FEATURE_ICONS = [CalendarClock, Layers, Users, Clock, Shuffle, FolderKanban, BarChart3, Zap]
const STEP_ICONS = [Users, MousePointerClick, ListChecks, Rocket]
const SECURITY_ICONS = [Timer, History, SlidersHorizontal, ShieldCheck]
const PAYMENT_ICONS = [DollarSign, Banknote, Send, Wallet, CreditCard]

function Word({ children, delay, dim = false }: { children: string; delay: number; dim?: boolean }) {
  return (
    <span
      className="animate-word-reveal inline-block overflow-hidden align-bottom mr-[0.25em]"
      style={{ animationDelay: `${delay}s` }}
    >
      <span className={dim ? '' : 'text-white'} style={dim ? { color: FB_BLUE_LIGHT } : undefined}>
        {children}
      </span>
    </span>
  )
}

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('in-view')
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

function CountUp({ target, suffix = '' }: { target: number; suffix?: string }) {
  const { language } = useLanguage()
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const duration = 1600
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target])
  return (
    <span ref={ref}>
      {value.toLocaleString(language === 'en' ? 'en-US' : 'es-ES')}
      {suffix}
    </span>
  )
}

/* Mockup animado: cola de publicación que va marcando grupos como publicados */
function PublisherDemo() {
  const { t } = useLanguage()
  const demoGroups = t.demoGroups
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setTick((tk) => tk + 1), 1200)
    return () => clearInterval(id)
  }, [])

  const cycle = demoGroups.length + 2
  const step = tick % cycle
  const doneCount = Math.min(step, demoGroups.length)
  const progress = (doneCount / demoGroups.length) * 100

  return (
    <div className="animate-float w-full max-w-[480px] rounded-2xl bg-slate-900 shadow-2xl shadow-blue-500/10 ring-1 ring-slate-700/70 overflow-hidden">
      <div className="flex items-center justify-between px-5 py-3 bg-slate-800/60 border-b border-slate-700/70">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-400" />
          <span className="w-3 h-3 rounded-full bg-amber-400" />
          <span className="w-3 h-3 rounded-full bg-emerald-400" />
        </div>
        <span className="font-inter text-xs font-medium text-slate-400">{t.hero.demo.panelLabel}</span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span
              className="animate-pulse-ring flex items-center justify-center w-10 h-10 rounded-xl text-white"
              style={{ backgroundColor: FB_BLUE }}
            >
              <Send size={18} strokeWidth={2} />
            </span>
            <div>
              <p className="font-inter font-semibold text-sm text-white">{t.hero.demo.queueTitle}</p>
              <p className="font-inter text-xs text-slate-400">{t.hero.demo.campaign}</p>
            </div>
          </div>
          <span className="font-inter text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/30">
            {t.hero.demo.statusRunning}
          </span>
        </div>

        <ul className="space-y-2.5">
          {demoGroups.map((group, index) => {
            const done = index < doneCount
            const active = index === doneCount && doneCount < demoGroups.length
            return (
              <li
                key={group}
                className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 ring-1 transition-all duration-500 ${
                  done
                    ? 'bg-emerald-500/10 ring-emerald-500/30'
                    : active
                      ? 'bg-blue-500/10 ring-blue-500/30'
                      : 'bg-slate-800/60 ring-slate-700/70'
                }`}
              >
                <span className="font-inter text-[13px] text-slate-300 truncate pr-3">{group}</span>
                {done ? (
                  <span className="flex items-center gap-1.5 font-inter text-xs font-medium text-emerald-400 shrink-0">
                    <CheckCircle2 size={15} /> {t.hero.demo.published}
                  </span>
                ) : active ? (
                  <span className="flex items-center gap-1.5 font-inter text-xs font-medium text-blue-400 shrink-0">
                    <Loader2 size={15} className="animate-spin" /> {t.hero.demo.publishing}
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 font-inter text-xs text-slate-500 shrink-0">
                    <Clock size={15} /> {t.hero.demo.queued}
                  </span>
                )}
              </li>
            )
          })}
        </ul>

        <div className="mt-5">
          <div className="flex justify-between font-inter text-xs text-slate-400 mb-1.5">
            <span>{t.hero.demo.progressLabel}</span>
            <span className="font-semibold text-slate-200">
              {doneCount}/{demoGroups.length} {t.hero.demo.groupsSuffix}
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${progress}%`, backgroundColor: FB_BLUE }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function SectionTitle({
  kicker,
  title,
  subtitle,
}: {
  kicker: string
  title: string
  subtitle?: string
}) {
  return (
    <Reveal className="max-w-2xl mx-auto text-center mb-12 lg:mb-16">
      <span
        className="inline-block font-inter text-xs font-semibold uppercase tracking-[0.18em] px-3 py-1.5 rounded-full bg-blue-500/10 ring-1 ring-blue-400/20 mb-4"
        style={{ color: FB_BLUE_LIGHT }}
      >
        {kicker}
      </span>
      <h2 className="font-dmsans font-medium text-white text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] tracking-[-0.03em]">
        {title}
      </h2>
      {subtitle && (
        <p className="font-inter text-slate-400 text-base lg:text-lg leading-relaxed mt-4">
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}

export default function App() {
  const { t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const heroBgY = useTransform(heroScroll, [0, 1], [0, 90])
  const heroDemoY = useTransform(heroScroll, [0, 1], [0, -60])

  return (
    <div className="min-h-screen bg-[#0a0f1e] font-inter text-slate-100 overflow-x-hidden">
      <LanguageToggle />

      {/* ───────────────────────── Navbar ───────────────────────── */}
      <header className="animate-fade-in sticky top-0 z-40 bg-[#0a0f1e]/85 backdrop-blur-md border-b border-slate-800/80">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 py-4">
          <a href="#" className="animate-slide-left delay-200 flex items-center gap-2.5">
            <span
              className="flex items-center justify-center w-9 h-9 rounded-xl text-white"
              style={{ backgroundColor: FB_BLUE }}
            >
              <Facebook size={20} strokeWidth={2} />
            </span>
            <span className="font-dmsans font-bold text-xl tracking-[-0.03em] text-white">
              FB <span style={{ color: FB_BLUE_LIGHT }}>Publisher</span>
            </span>
          </a>

          <div className="animate-fade-in delay-400 hidden md:flex items-center gap-8">
            {t.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-inter font-medium text-[15px] text-slate-400 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="animate-slide-right delay-300 flex items-center gap-3">
            <a
              href="#precios"
              className="hidden sm:flex items-center gap-2 font-inter font-semibold text-sm text-white px-5 py-2.5 rounded-xl transition-transform hover:scale-[1.03]"
              style={{ backgroundColor: FB_BLUE }}
            >
              {t.nav.cta}
              <ArrowRight size={16} />
            </a>
            <button
              aria-label={t.nav.menuAriaLabel}
              className="md:hidden text-white relative z-50"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="fixed inset-0 bg-[#0a0f1e]/98 z-40 flex flex-col items-center justify-center gap-8 md:hidden">
            {t.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-dmsans font-medium text-2xl text-white"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#precios"
              className="font-inter font-semibold text-white px-8 py-3.5 rounded-xl"
              style={{ backgroundColor: FB_BLUE }}
              onClick={() => setMenuOpen(false)}
            >
              {t.nav.cta}
            </a>
          </div>
        )}
      </header>

      {/* ───────────────────────── Hero ───────────────────────── */}
      <section ref={heroRef} className="relative overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroBgY }}>
          <BGPattern variant="grid" mask="fade-edges" size={36} fill={GRID_FILL} className="z-0" />
          <div
            className="absolute inset-0 z-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(900px 500px at 85% 10%, rgba(24,119,242,0.16), transparent 60%), radial-gradient(700px 420px at 5% 90%, rgba(24,119,242,0.10), transparent 60%)',
            }}
          />
        </motion.div>
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 lg:pt-24 pb-16 lg:pb-24 grid lg:grid-cols-2 gap-14 lg:gap-10 items-center">
          <div>
            <div className="animate-fade-up delay-300 inline-flex items-center gap-2 font-inter text-[13px] font-medium text-slate-300 bg-slate-900/80 ring-1 ring-slate-700/70 rounded-full px-4 py-2 shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              {t.hero.badge}
            </div>

            <h1 className="font-dmsans font-medium tracking-[-0.04em] text-[40px] leading-[1.05] sm:text-[54px] lg:text-[60px] xl:text-[68px]">
              <span className="block">
                {t.hero.titleWords.map((word, index) => (
                  <Word key={`${word}-${index}`} delay={0.3 + index * 0.1}>
                    {word}
                  </Word>
                ))}
              </span>
              <span className="animate-fade-up delay-600 block">
                <TypewriterLoop
                  LeadText={t.hero.leadText}
                  morphingText={t.hero.reachWords}
                  interval={2800}
                  staticColor="blue"
                  darkGradientBackgroundLock
                  className="flex-nowrap font-dmsans font-medium tracking-[-0.03em] text-[26px] leading-[1.2] sm:text-[38px] lg:text-[46px] xl:text-[52px] gap-x-2 md:gap-x-3"
                  LeadTextClassName="text-slate-400"
                  cursorClassName="bg-[#5AA2FF]"
                />
              </span>
            </h1>

            <p className="animate-fade-up delay-600 font-inter text-slate-400 text-base sm:text-lg leading-relaxed max-w-[480px] mt-6">
              {t.hero.paragraph}
            </p>

            <div className="animate-fade-up delay-700 flex flex-col sm:flex-row sm:items-center gap-4 mt-8">
              <a
                href="#precios"
                className="flex items-center justify-center gap-2 font-inter font-semibold text-white text-base px-8 h-14 rounded-xl shadow-lg shadow-blue-500/25 transition-transform hover:scale-[1.03]"
                style={{ backgroundColor: FB_BLUE }}
              >
                {t.hero.ctaPrimary}
                <ArrowRight size={18} />
              </a>
              <a
                href="#como-funciona"
                className="flex items-center justify-center gap-2 font-inter font-semibold text-slate-200 text-base px-8 h-14 rounded-xl bg-slate-900/80 ring-1 ring-slate-700/70 hover:ring-slate-500 transition-all"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>

            <div className="animate-fade-up delay-800 flex items-center gap-6 mt-8">
              {t.hero.trustItems.map((item) => (
                <span key={item} className="flex items-center gap-2 font-inter text-sm text-slate-400">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          <motion.div
            className="animate-scale-in delay-700 flex justify-center lg:justify-end"
            style={{ y: heroDemoY }}
          >
            <PublisherDemo />
          </motion.div>
        </div>

        {/* Marquee: ideal para */}
        <div className="relative z-10 border-y border-slate-800/80 bg-[#0a0f1e]/60 py-5 overflow-hidden">
          <div className="animate-marquee flex w-max gap-3">
            {[...t.idealFor, ...t.idealFor].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="font-inter text-sm font-medium text-slate-400 bg-slate-900/80 ring-1 ring-slate-800 rounded-full px-5 py-2 whitespace-nowrap"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Stats ───────────────────────── */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {t.stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 100}
              className="text-center rounded-2xl bg-slate-900/70 ring-1 ring-slate-800 px-4 py-8"
            >
              <p
                className="font-dmsans font-bold text-4xl lg:text-5xl tracking-[-0.03em]"
                style={{ color: FB_BLUE_LIGHT }}
              >
                <CountUp target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="font-inter text-sm text-slate-400 mt-2">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────────── Publica una vez / foto ───────────────── */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-24 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <Reveal>
          <div className="relative">
            <img
              src={IMG_PHONE_FB}
              alt={t.publishOnce.imgAlt}
              className="rounded-3xl shadow-2xl shadow-black/50 ring-1 ring-slate-800 w-full object-cover aspect-[4/3]"
            />
            <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-slate-900 rounded-2xl shadow-xl ring-1 ring-slate-700/70 px-5 py-4 flex items-center gap-3">
              <span
                className="flex items-center justify-center w-10 h-10 rounded-xl text-white"
                style={{ backgroundColor: FB_BLUE }}
              >
                <Layers size={18} />
              </span>
              <div>
                <p className="font-inter font-semibold text-sm text-white">{t.publishOnce.badgeTitle}</p>
                <p className="font-inter text-xs text-slate-400">{t.publishOnce.badgeSubtitle}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <h2 className="font-dmsans font-medium text-white text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] tracking-[-0.03em]">
            {t.publishOnce.titleStart}{' '}
            <span style={{ color: FB_BLUE_LIGHT }}>{t.publishOnce.titleHighlight}</span>
          </h2>
          <p className="font-inter text-slate-400 text-base lg:text-lg leading-relaxed mt-5">
            {t.publishOnce.paragraph}
          </p>
          <ul className="grid sm:grid-cols-2 gap-3 mt-7">
            {t.publishOnce.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                <span className="font-inter text-[15px] text-slate-300">{benefit}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* ───────────────────────── Funciones ───────────────────────── */}
      <section id="funciones" className="relative bg-slate-900/40 py-16 lg:py-24 scroll-mt-20 overflow-hidden">
        <BGPattern variant="dots" mask="fade-y" size={28} fill={GRID_FILL} className="z-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <SectionTitle
            kicker={t.features.kicker}
            title={t.features.title}
            subtitle={t.features.subtitle}
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.features.items.map((feature, index) => {
              const Icon = FEATURE_ICONS[index]
              return (
                <Reveal
                  key={feature.title}
                  delay={(index % 4) * 100}
                  className="group bg-slate-900 rounded-2xl ring-1 ring-slate-800 p-6 shadow-sm hover:ring-blue-500/40 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-300"
                >
                  <span
                    className="flex items-center justify-center w-11 h-11 rounded-xl text-white mb-4 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: FB_BLUE }}
                  >
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <h3 className="font-dmsans font-medium text-lg text-white tracking-[-0.02em]">
                    {feature.title}
                  </h3>
                  <p className="font-inter text-sm text-slate-400 leading-relaxed mt-2">
                    {feature.text}
                  </p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Cómo funciona ───────────────────────── */}
      <section id="como-funciona" className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24 scroll-mt-20">
        <SectionTitle
          kicker={t.steps.kicker}
          title={t.steps.title}
          subtitle={t.steps.subtitle}
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.steps.items.map((step, index) => {
            const Icon = STEP_ICONS[index]
            return (
              <Reveal key={step.title} delay={index * 120} className="relative">
                <div className="bg-slate-900 rounded-2xl ring-1 ring-slate-800 shadow-sm p-6 h-full">
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className="flex items-center justify-center w-11 h-11 rounded-xl text-white"
                      style={{ backgroundColor: FB_BLUE }}
                    >
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                    <span className="font-dmsans font-bold text-5xl text-slate-800 leading-none select-none">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="font-dmsans font-medium text-lg text-white tracking-[-0.02em]">
                    {step.title}
                  </h3>
                  <p className="font-inter text-sm text-slate-400 leading-relaxed mt-2">{step.text}</p>
                </div>
                {index < t.steps.items.length - 1 && (
                  <ArrowRight
                    size={20}
                    className="hidden lg:block absolute top-1/2 -right-[22px] -translate-y-1/2 text-slate-700"
                  />
                )}
              </Reveal>
            )
          })}
        </div>
      </section>

      {/* ───────────────── Escala + Interfaz (fotos) ───────────────── */}
      <section className="relative bg-slate-900/60 text-white py-16 lg:py-24 overflow-hidden">
        <BGPattern variant="grid" mask="fade-center" size={44} fill={GRID_FILL} className="z-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal>
            <span
              className="inline-block font-inter text-xs font-semibold uppercase tracking-[0.18em] bg-blue-500/10 ring-1 ring-blue-400/20 rounded-full px-3 py-1.5 mb-4"
              style={{ color: FB_BLUE_LIGHT }}
            >
              {t.scale.kicker}
            </span>
            <h2 className="font-dmsans font-medium text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] tracking-[-0.03em]">
              {t.scale.title}
            </h2>
            <p className="font-inter text-slate-300 text-base lg:text-lg leading-relaxed mt-5">
              {t.scale.paragraph}
            </p>
            <div className="grid sm:grid-cols-2 gap-3 mt-8">
              {t.scale.mainFeatures.map((feature) => (
                <span key={feature} className="flex items-center gap-2.5 font-inter text-sm text-slate-200">
                  <Check size={16} className="text-blue-400 shrink-0" />
                  {feature}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150} className="space-y-6">
            <img
              src={IMG_ANALYTICS}
              alt={t.scale.imgAlt}
              className="rounded-3xl shadow-2xl shadow-black/50 ring-1 ring-slate-800 w-full object-cover aspect-video"
            />
            <div className="bg-slate-900/90 ring-1 ring-slate-700/70 rounded-2xl p-5 flex items-start gap-4">
              <span
                className="flex items-center justify-center w-11 h-11 rounded-xl text-white shrink-0"
                style={{ backgroundColor: FB_BLUE }}
              >
                <BarChart3 size={20} />
              </span>
              <div>
                <p className="font-dmsans font-medium text-lg tracking-[-0.02em]">
                  {t.scale.statsCardTitle}
                </p>
                <p className="font-inter text-sm text-slate-400 leading-relaxed mt-1">
                  {t.scale.statsCardText}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────── Seguridad ───────────────────────── */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <Reveal className="order-2 lg:order-1">
          <img
            src={IMG_TEAM}
            alt={t.security.imgAlt}
            className="rounded-3xl shadow-2xl shadow-black/50 ring-1 ring-slate-800 w-full object-cover aspect-[4/3]"
          />
        </Reveal>
        <Reveal delay={150} className="order-1 lg:order-2">
          <span
            className="inline-block font-inter text-xs font-semibold uppercase tracking-[0.18em] px-3 py-1.5 rounded-full bg-blue-500/10 ring-1 ring-blue-400/20 mb-4"
            style={{ color: FB_BLUE_LIGHT }}
          >
            {t.security.kicker}
          </span>
          <h2 className="font-dmsans font-medium text-white text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] tracking-[-0.03em]">
            {t.security.title}
          </h2>
          <p className="font-inter text-slate-400 text-base lg:text-lg leading-relaxed mt-5">
            {t.security.paragraph}
          </p>
          <ul className="space-y-4 mt-7">
            {t.security.items.map((item, index) => {
              const Icon = SECURITY_ICONS[index]
              return (
                <li key={item.title} className="flex items-start gap-4">
                  <span
                    className="flex items-center justify-center w-10 h-10 rounded-xl text-white shrink-0"
                    style={{ backgroundColor: FB_BLUE }}
                  >
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="font-dmsans font-medium text-white">{item.title}</p>
                    <p className="font-inter text-sm text-slate-400">{item.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </section>

      {/* ───────────────────────── Precios ───────────────────────── */}
      <section id="precios" className="relative bg-slate-900/40 py-16 lg:py-24 scroll-mt-20 overflow-hidden">
        <BGPattern variant="grid" mask="fade-edges" size={36} fill={GRID_FILL} className="z-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <SectionTitle
            kicker={t.pricing.kicker}
            title={t.pricing.title}
            subtitle={t.pricing.subtitle}
          />
          <Reveal className="max-w-xl mx-auto">
            <div className="bg-slate-900 rounded-3xl ring-1 ring-slate-700/70 shadow-2xl shadow-black/40 overflow-hidden">
              <div className="p-8 sm:p-10 text-center">
                <span
                  className="inline-block font-inter text-xs font-semibold uppercase tracking-[0.18em] text-white rounded-full px-4 py-1.5 mb-6"
                  style={{ backgroundColor: FB_BLUE }}
                >
                  {t.pricing.planBadge}
                </span>
                <div className="flex items-end justify-center gap-2">
                  <span className="font-dmsans font-bold text-6xl sm:text-7xl tracking-[-0.04em] text-white">
                    {t.pricing.price}
                  </span>
                  <span className="font-inter text-slate-400 text-lg pb-2">{t.pricing.priceUnit}</span>
                </div>
                <p className="font-inter text-slate-400 text-sm mt-2">{t.pricing.priceNote}</p>

                <ul className="text-left space-y-3 mt-8 max-w-sm mx-auto">
                  {t.pricing.features.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span className="font-inter text-[15px] text-slate-300">{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contacto"
                  className="mt-9 flex items-center justify-center gap-2 font-inter font-semibold text-white text-base h-14 rounded-xl shadow-lg shadow-blue-500/25 transition-transform hover:scale-[1.02]"
                  style={{ backgroundColor: FB_BLUE }}
                >
                  {t.pricing.cta}
                  <ArrowRight size={18} />
                </a>
              </div>

              <div className="bg-slate-950/60 border-t border-slate-800 px-8 py-6">
                <p className="font-inter text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 text-center mb-4">
                  {t.pricing.paymentTitle}
                </p>
                <div className="flex flex-wrap justify-center gap-2.5">
                  {t.pricing.paymentMethods.map((label, index) => {
                    const Icon = PAYMENT_ICONS[index]
                    return (
                      <span
                        key={label}
                        className="flex items-center gap-2 font-inter text-sm font-medium text-slate-300 bg-slate-900 ring-1 ring-slate-700/70 rounded-full px-4 py-2"
                      >
                        <Icon size={15} style={{ color: FB_BLUE_LIGHT }} />
                        {label}
                      </span>
                    )
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────── CTA final ───────────────────────── */}
      <section id="contacto" className="relative overflow-hidden scroll-mt-20">
        <div className="absolute inset-0 z-0" style={{ backgroundColor: FB_BLUE }} />
        <BGPattern
          variant="grid"
          mask="fade-edges"
          size={40}
          fill="rgba(255, 255, 255, 0.14)"
          className="z-0"
        />
        <div
          className="absolute inset-0 z-0 opacity-40 pointer-events-none"
          style={{
            background:
              'radial-gradient(700px 400px at 90% 20%, rgba(255,255,255,0.25), transparent 60%), radial-gradient(500px 300px at 10% 90%, rgba(0,0,0,0.18), transparent 60%)',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 py-20 lg:py-28 text-center text-white">
          <Reveal>
            <h2 className="font-dmsans font-medium text-3xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-[-0.03em]">
              {t.ctaFinal.title}
            </h2>
            <p className="font-inter text-white/85 text-base sm:text-lg leading-relaxed max-w-xl mx-auto mt-5">
              {t.ctaFinal.paragraph}
            </p>
            <a
              href="#precios"
              className="inline-flex items-center gap-2 font-inter font-semibold text-slate-900 bg-white text-base px-9 h-14 rounded-xl shadow-xl mt-9 transition-transform hover:scale-[1.03]"
            >
              {t.ctaFinal.cta}
              <ArrowRight size={18} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────────── Footer ───────────────────────── */}
      <footer className="bg-[#070b16] border-t border-slate-800/80 text-slate-400 py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-2.5">
            <span
              className="flex items-center justify-center w-8 h-8 rounded-lg text-white"
              style={{ backgroundColor: FB_BLUE }}
            >
              <Facebook size={17} strokeWidth={2} />
            </span>
            <span className="font-dmsans font-bold text-white text-lg tracking-[-0.03em]">
              FB Publisher
            </span>
          </div>
          <p className="font-inter text-sm text-center">
            © {new Date().getFullYear()} FB Publisher. {t.footer.tagline}
          </p>
          <div className="flex items-center gap-6">
            {t.nav.links.slice(0, 3).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-inter text-sm hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
