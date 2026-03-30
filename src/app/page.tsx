'use client'

import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet'
import {
  Menu,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Target,
  Search,
  DollarSign,
  TrendingUp,
  Users,
  Building2,
  Rocket,
  Lightbulb,
  Shield,
  Quote,
  FileText,
  Handshake,
  CircleDot,
} from 'lucide-react'

const navLinks = [
  { label: 'О нас', href: '#about' },
  { label: 'Услуги', href: '#services' },
  { label: 'Как работаем', href: '#process' },
  { label: 'Контакты', href: '#contact' },
]

/* ───────────────────── HEADER ───────────────────── */
function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = useCallback((href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16 lg:h-20">
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 transition-colors"
        >
          <div className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-white text-sm"
            style={{ background: 'linear-gradient(135deg, #1a2744, #2a4780)' }}>
            РК
          </div>
          <span
            className={`text-lg lg:text-xl font-bold tracking-tight transition-colors ${
              scrolled ? 'text-navy-800' : 'text-white'
            }`}
          >
            Русаков Консалтинг
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className={`text-sm font-medium transition-colors hover:opacity-80 ${
                scrolled ? 'text-gray-600 hover:text-navy-800' : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
          <Button
            size="sm"
            onClick={() => scrollTo('#contact')}
            className="font-medium text-sm px-5"
            style={{
              background: scrolled ? '#d4a843' : '#d4a843',
              color: '#1a1a2e',
            }}
          >
            Связаться
          </Button>
        </nav>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <button className={`p-2 rounded-md transition-colors ${scrolled ? 'text-navy-800' : 'text-white'}`}>
                <Menu className="size-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="text-navy-800 text-left flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-xs"
                    style={{ background: 'linear-gradient(135deg, #1a2744, #2a4780)' }}>
                    РК
                  </div>
                  Русаков Консалтинг
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 mt-8 px-4">
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <button
                      onClick={() => scrollTo(link.href)}
                      className="text-left text-base font-medium text-gray-700 hover:text-navy-700 transition-colors py-2"
                    >
                      {link.label}
                    </button>
                  </SheetClose>
                ))}
                <Separator className="my-2" />
                <SheetClose asChild>
                  <Button
                    onClick={() => scrollTo('#contact')}
                    className="w-full mt-2 font-medium"
                    style={{ background: '#d4a843', color: '#1a1a2e' }}
                  >
                    Связаться
                  </Button>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

/* ───────────────────── HERO ───────────────────── */
function HeroSection() {
  const scrollTo = useCallback((href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.png"
          alt="Бизнес-консалтинг"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900/90 via-navy-800/85 to-chocolate-900/80" />
      </div>

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Decorative shapes */}
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-gold-500/10 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-navy-400/10 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        <Badge className="mb-6 bg-white/10 text-gold-300 border-gold-500/30 hover:bg-white/15 text-sm px-4 py-1.5 backdrop-blur-sm">
          <Shield className="size-3.5 mr-1.5" />
          10 лет профессионального опыта
        </Badge>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
          Управление бизнесом
          <br />
          <span className="text-gold-400">без хаоса и скрытых потерь</span>
        </h1>
        <p className="mt-6 text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          10 лет помогаем предпринимателям наводить порядок в процессах, финансах и&nbsp;продажах.
          От&nbsp;идеи до&nbsp;устойчивой прибыли — с&nbsp;вами на&nbsp;каждом этапе.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => scrollTo('#contact')}
            className="font-semibold text-base px-8 py-6 shadow-lg shadow-black/20 h-auto hover:opacity-90 transition-opacity"
            style={{ background: '#d4a843', color: '#1a1a2e' }}
          >
            Получить план действий
            <ArrowRight className="ml-2 size-5" />
          </Button>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}

/* ───────────────────── PROBLEMS (nic.ru style: clean, minimal) ───────────────────── */
const problems = [
  'Бизнес растет, а прибыль стоит на месте',
  'Непонятно, где "дыры" в финансах и как их заткнуть',
  'Продажи есть, но система не выстроена — все держится на собственнике',
  'Нужен взгляд со стороны, но без "воды" и абстрактных рекомендаций',
]

function ProblemsSection() {
  return (
    <section id="problems" className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14 lg:mb-18">
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight mb-4">
            Узнаете себя?
          </h2>
          <p className="text-base text-gray-500 max-w-lg mx-auto">
            Знакомые ситуации, с которыми сталкиваются многие предприниматели
          </p>
        </div>

        {/* Clean grid like nic.ru */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-0">
          {problems.map((problem, i) => (
            <div
              key={i}
              className={`flex items-start gap-4 p-6 lg:p-8 border-gray-100 transition-all duration-200 hover:bg-gray-50/80 ${
                i < 2 ? 'border-b' : ''
              } ${i % 2 === 0 ? 'md:border-r md:pr-8' : 'md:pl-8'} ${i === 0 || i === 2 ? 'border-t' : ''}`}
            >
              <div className="flex-shrink-0 mt-1">
                <CircleDot className="size-5 text-navy-400" strokeWidth={1.5} />
              </div>
              <p className="text-base text-gray-700 leading-relaxed">
                {problem}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 max-w-2xl mx-auto text-center">
          <p className="text-base text-gray-600 leading-relaxed">
            Если хотя бы один пункт про вас — <span className="font-semibold text-navy-800">мы можем помочь</span>.
            Без сложных терминов, без навязывания лишнего. Только то, что реально работает
            в&nbsp;вашем бизнесе.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────── ABOUT ───────────────────── */
const approaches = [
  'Мы не даем рекомендации "для галочки"',
  'Мы погружаемся в ваш бизнес, чтобы найти реальные точки роста',
  'Мы отвечаем за результат и остаемся с вами на этапе внедрения',
]

function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28" style={{ background: '#f7f8fa' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/images/about-team.png"
                alt="Команда Русаков Консалтинг"
                className="w-full h-[400px] lg:h-[520px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/40 to-transparent" />
            </div>
            {/* Floating stats card */}
            <div className="absolute -bottom-6 -right-4 sm:right-6 bg-white rounded-xl shadow-lg p-4 border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #d4a843, #b8892e)' }}>
                  <TrendingUp className="size-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-navy-800">10+</p>
                  <p className="text-xs text-gray-500">лет на рынке</p>
                </div>
              </div>
            </div>
            {/* Gold accent line */}
            <div className="absolute -top-3 -left-3 w-24 h-1.5 rounded-full" style={{ background: '#d4a843' }} />
          </div>

          {/* Right: Content */}
          <div>
            <Badge variant="secondary" className="mb-4 text-navy-700 border-navy-200" style={{ background: '#f0f3f9' }}>
              О компании
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight mb-6">
              Мы — больше, чем просто консультант
            </h2>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-10">
              Мы работаем на рынке управленческого консалтинга с&nbsp;2014 года. За это время через
              наши руки прошли проекты от небольших стартапов до крупных холдингов. И&nbsp;мы точно знаем:
              универсальных решений не бывает.
            </p>

            {/* Approach */}
            <h3 className="text-xl sm:text-2xl font-semibold text-navy-900 mb-6">
              Наш подход — это вовлеченность:
            </h3>
            <div className="space-y-4 mb-10">
              {approaches.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    <CheckCircle2 className="size-6" style={{ color: '#d4a843' }} />
                  </div>
                  <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* Quote */}
            <div className="relative rounded-2xl border p-6 sm:p-8 shadow-sm"
              style={{ background: '#fdf9ed', borderColor: '#ead9cc' }}>
              <Quote className="size-8 mb-3" style={{ color: '#d4a843', fill: '#d4a843', opacity: 0.4 }} />
              <div className="border-l-4 pl-5 sm:pl-6" style={{ borderColor: '#d4a843' }}>
                <p className="text-base sm:text-lg text-gray-700 italic leading-relaxed mb-4">
                  Если у&nbsp;вас возник вопрос — пишите, звоните. Составлю эффективный план
                  действий, без воды и&nbsp;обещаний.
                </p>
                <p className="text-sm font-semibold text-chocolate-700">
                  — Валерий Русаков, управляющий
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────── SERVICES ───────────────────── */
const services = [
  {
    icon: Search,
    title: 'Диагностика и аудит',
    subtitle: 'Выявим скрытые проблемы, которые тормозят рост.',
    items: [
      'Проанализируем текущие процессы и финансы',
      'Найдем узкие места и зоны неэффективных затрат',
      'Оценим рыночную позицию и конкурентные риски',
    ],
    result: 'понятная карта проблем и решений, без которой двигаться дальше опасно',
  },
  {
    icon: DollarSign,
    title: 'Финансовый консалтинг',
    subtitle: 'Наведем порядок в деньгах и перестанем гадать, откуда берутся убытки.',
    items: [
      'Построим систему бюджетов (месяц, квартал, год)',
      'Оптимизируем расходы без потери качества',
      'Настроим управление денежными потоками',
      'Проведем юридическую оптимизацию (легально и безопасно)',
    ],
    result: 'прозрачная финансовая модель, предсказуемая прибыль и контроль над каждой копейкой',
  },
  {
    icon: TrendingUp,
    title: 'Продажи',
    subtitle: 'Сделаем так, чтобы продажи шли стабильно, а не скачками.',
    items: [
      'Внедрим систему продаж, которая работает без собственника',
      'Построим воронку и наполним ее лидами',
      'Разработаем launch-план для вывода новых продуктов или выхода на рынок',
    ],
    result: 'прогнозируемый поток клиентов и рост выручки',
  },
  {
    icon: Target,
    title: 'Управление проектами и реализация',
    subtitle: 'Возьмем на себя организационную часть, чтобы вы занимались стратегией.',
    items: [
      'Составим дорожную карту проекта с понятными сроками',
      'Подберем команду и проконтролируем исполнителей',
      'Поможем с выбором поставщиков и подрядчиков',
    ],
    result: 'проекты реализуются в срок, без авралов и лишней головной боли',
  },
]

function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-white relative overflow-hidden">
      {/* Decorative bg element */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%231a2744' fill-opacity='1'%3E%3Cpath d='M20 20c5.523 0 10-4.477 10-10S25.523 0 20 0 10 4.477 10 10s4.477 10 10 10zm0 20c5.523 0 10-4.477 10-10s-4.477-10-10-10-10 4.477-10 10 4.477 10 10 10z'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 lg:mb-16">
          <Badge variant="secondary" className="mb-4 text-navy-700 border-navy-200" style={{ background: '#f0f3f9' }}>
            <Lightbulb className="size-3.5 mr-1.5" />
            Наши услуги
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight max-w-2xl mx-auto">
            Что мы делаем, чтобы ваш бизнес работал лучше
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <Card
                key={i}
                className="border-gray-200 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors"
                      style={{ background: 'linear-gradient(135deg, #f0f3f9, #dde3f0)' }}>
                      <Icon className="size-6 text-navy-700" />
                    </div>
                    <CardTitle className="text-xl text-navy-900">{service.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base text-gray-500 leading-relaxed">
                    {service.subtitle}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  {service.items.map((item, j) => (
                    <div key={j} className="flex items-start gap-2.5">
                      <CheckCircle2 className="size-4 mt-0.5 flex-shrink-0" style={{ color: '#d4a843' }} />
                      <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
                    </div>
                  ))}

                  <Separator className="my-4" />

                  <div className="flex items-start gap-2">
                    <ArrowRight className="size-4 mt-0.5 flex-shrink-0" style={{ color: '#9c5f35' }} />
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-chocolate-600">
                        Результат:
                      </span>
                      <p className="text-sm text-gray-700 mt-0.5 leading-relaxed">
                        {service.result}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Services image */}
        <div className="mt-16 rounded-2xl overflow-hidden shadow-lg relative">
          <img
            src="/images/services-business.png"
            alt="Бизнес-аналитика и стратегия"
            className="w-full h-[300px] lg:h-[400px] object-cover"
          />
        </div>
      </div>
    </section>
  )
}

/* ───────────────────── PROCESS ───────────────────── */
const steps = [
  {
    num: '01',
    title: 'Знакомство и диагностика',
    desc: 'Бесплатно разбираем ваш запрос, определяем проблемную область.',
    icon: Handshake,
  },
  {
    num: '02',
    title: 'Погружение и анализ',
    desc: 'Собираем данные, изучаем процессы, финансы, рынок.',
    icon: Search,
  },
  {
    num: '03',
    title: 'Разработка решений',
    desc: 'Готовим конкретные шаги, дорожную карту, просчитываем экономику.',
    icon: FileText,
  },
  {
    num: '04',
    title: 'Внедрение и поддержка',
    desc: 'Помогаем реализовать задуманное, корректируем по пути, контролируем результат.',
    icon: Rocket,
  },
]

function ProcessSection() {
  return (
    <section id="process" className="py-20 lg:py-28 relative overflow-hidden" style={{ background: '#f7f8fa' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <div className="relative order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/images/partnership.png"
                alt="Партнерство и сотрудничество"
                className="w-full h-[350px] lg:h-[480px] object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-full opacity-20 blur-2xl" style={{ background: '#d4a843' }} />
            <div className="absolute -top-3 right-8 w-16 h-1 rounded-full" style={{ background: '#1a2744' }} />
          </div>

          {/* Right: Steps */}
          <div className="order-1 lg:order-2">
            <Badge variant="secondary" className="mb-4 text-navy-700 border-navy-200" style={{ background: '#f0f3f9' }}>
              Как мы работаем
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight mb-10">
              Процесс, который дает результат
            </h2>

            {/* Desktop steps */}
            <div className="hidden lg:flex flex-col gap-0">
              {steps.map((step, i) => {
                const Icon = step.icon
                return (
                  <div key={i} className="relative flex gap-5 pb-8 last:pb-0 group">
                    {i < steps.length - 1 && (
                      <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gray-200" />
                    )}
                    <div className="relative z-10 flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white transition-all"
                      style={{ background: 'linear-gradient(135deg, #1a2744, #2a4780)' }}>
                      <Icon className="size-5" />
                    </div>
                    <div className="pt-1">
                      <span className="text-xs font-bold text-gold-600 uppercase tracking-wider">
                        Шаг {step.num}
                      </span>
                      <h3 className="text-lg font-semibold text-navy-900 mt-1 mb-1">
                        {step.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Mobile steps */}
            <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
              {steps.map((step, i) => {
                const Icon = step.icon
                return (
                  <div key={i} className="relative rounded-xl border border-gray-200 bg-white p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold"
                        style={{ background: 'linear-gradient(135deg, #1a2744, #2a4780)' }}>
                        {step.num}
                      </div>
                      <Icon className="size-5 text-navy-600" />
                    </div>
                    <h3 className="text-base font-semibold text-navy-900 mb-1">
                      {step.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────── TARGET AUDIENCE ───────────────────── */
const audiences = [
  {
    icon: Rocket,
    title: 'Начинающие предприниматели и стартапы',
    items: [
      'Поможем не наступить на типичные грабли',
      'Выстроим процессы с нуля',
      'Сэкономим время и деньги на этапе запуска',
    ],
  },
  {
    icon: Building2,
    title: 'Действующий бизнес',
    items: [
      'Наведем порядок в финансах и продажах',
      'Найдем точки роста внутри компании',
      'Выведем собственника из операционки',
    ],
  },
  {
    icon: LandmarkIcon,
    title: 'Крупные компании и холдинги',
    items: [
      'Проведем аудит подразделений',
      'Оптимизируем затраты',
      'Поможем с запуском новых направлений',
    ],
  },
]

function LandmarkIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="3" x2="21" y1="22" y2="22" />
      <line x1="6" x2="6" y1="18" y2="11" />
      <line x1="10" x2="10" y1="18" y2="11" />
      <line x1="14" x2="14" y1="18" y2="11" />
      <line x1="18" x2="18" y1="18" y2="11" />
      <polygon points="12 2 20 7 4 7" />
    </svg>
  )
}

function AudienceSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <Badge variant="secondary" className="mb-4 text-navy-700 border-navy-200" style={{ background: '#f0f3f9' }}>
            <Users className="size-3.5 mr-1.5" />
            Наша аудитория
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy-900 tracking-tight max-w-3xl mx-auto">
            Мы работаем с разными бизнесами, но объединяет их одно — желание навести порядок
            и&nbsp;масштабироваться
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {audiences.map((audience, i) => {
            const Icon = audience.icon
            return (
              <Card
                key={i}
                className="border-gray-200 hover:shadow-xl transition-all duration-300 text-center hover:-translate-y-1"
              >
                <CardContent className="pt-8 pb-6 px-6 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                    style={{ background: 'linear-gradient(135deg, #1a2744, #2a4780)' }}>
                    <Icon className="size-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-navy-900 mb-5">
                    {audience.title}
                  </h3>
                  <ul className="space-y-3 text-left w-full">
                    {audience.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2.5">
                        <CheckCircle2 className="size-4 mt-0.5 flex-shrink-0" style={{ color: '#d4a843' }} />
                        <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────── CONTACT / CTA ───────────────────── */
function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-chocolate-900" />
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
      }} />

      {/* Decorative shapes */}
      <div className="absolute top-10 right-20 w-64 h-64 rounded-full blur-3xl" style={{ background: 'rgba(212,168,67,0.08)' }} />
      <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full blur-3xl" style={{ background: 'rgba(42,71,128,0.15)' }} />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6">
          Готовы навести порядок в&nbsp;бизнесе?
        </h2>
        <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed mb-10">
          Напишите или позвоните в&nbsp;любое время. Проведем бесплатную диагностику
          вашего запроса и&nbsp;предложим план действий.
        </p>

        {/* Contact info */}
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 justify-center mb-10">
          <a
            href="tel:+79150038136"
            className="flex items-center gap-3 text-white/90 hover:text-white transition-colors justify-center"
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(212,168,67,0.15)', border: '1px solid rgba(212,168,67,0.3)' }}>
              <Phone className="size-5" style={{ color: '#d4a843' }} />
            </div>
            <span className="text-base sm:text-lg font-medium">+7 (915) 003-81-36</span>
          </a>
          <a
            href="mailto:rusakovvu@yandex.ru"
            className="flex items-center gap-3 text-white/90 hover:text-white transition-colors justify-center"
          >
            <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: 'rgba(212,168,67,0.15)', border: '1px solid rgba(212,168,67,0.3)' }}>
              <Mail className="size-5" style={{ color: '#d4a843' }} />
            </div>
            <span className="text-base sm:text-lg font-medium">rusakovvu@yandex.ru</span>
          </a>
        </div>

        <div className="flex items-center gap-3 text-gray-400 justify-center mb-10">
          <MapPin className="size-4" style={{ color: '#d4a843' }} />
          <span className="text-sm sm:text-base">г. Москва, ул. Мусоргского, д. 11Б</span>
        </div>

        <Button
          size="lg"
          asChild
          className="font-semibold text-base px-8 py-6 shadow-lg shadow-black/20 h-auto hover:opacity-90 transition-opacity"
          style={{ background: '#d4a843', color: '#1a1a2e' }}
        >
          <a href="tel:+79150038136">
            Связаться с экспертом
            <ArrowRight className="ml-2 size-5" />
          </a>
        </Button>
      </div>
    </section>
  )
}

/* ───────────────────── FOOTER ───────────────────── */
function Footer() {
  return (
    <footer className="py-8" style={{ background: '#0e172c' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md flex items-center justify-center font-bold text-white text-xs"
              style={{ background: 'linear-gradient(135deg, #d4a843, #b8892e)' }}>
              РК
            </div>
            <span className="text-sm font-semibold text-white">Русаков Консалтинг</span>
          </div>
          <p className="text-sm text-gray-500">
            © 2026 Русаков Консалтинг. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ───────────────────── MAIN PAGE ───────────────────── */
export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <ProblemsSection />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <AudienceSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
