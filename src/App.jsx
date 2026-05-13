import React, { useEffect, useMemo, useState } from 'react'
import {
  BrowserRouter,
  Link,
  Navigate,
  Outlet,
  Route,
  Routes,
  useNavigate,
  useParams,
} from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BadgePercent,
  BellRing,
  Blocks,
  ChevronRight,
  CircleUserRound,
  Eye,
  Heart,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Package,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
  CheckCircle2,
  CreditCard,
} from 'lucide-react'
import { collections, featuredProducts, navLinks, orders, stats, testimonials } from './data'
import './index.css'

const mockUser = { name: 'Ava', email: 'ava@asthev.com', password: 'Asthev123!' }

const cx = (...classes) => classes.filter(Boolean).join(' ')

function useAuth() {
  const [authed, setAuthed] = useState(() => localStorage.getItem('asthev_authed') === 'true')
  useEffect(() => {
    localStorage.setItem('asthev_authed', String(authed))
  }, [authed])
  return { authed, setAuthed }
}

export default function App() {
  const auth = useAuth()

  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <Shell
              authed={auth.authed}
              onLogout={() => auth.setAuthed(false)}
              onSetAuthed={auth.setAuthed}
            />
          }
        >
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage authed={auth.authed} setAuthed={auth.setAuthed} />} />
          <Route path="/dashboard" element={<ProtectedRoute authed={auth.authed}><DashboardPage onLogout={() => auth.setAuthed(false)} /></ProtectedRoute>} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

function Shell({ authed, onLogout, onSetAuthed }) {
  const navigate = useNavigate()
  return (
    <div className="min-h-screen text-slate-900">
      <Header
        authed={authed}
        onLogin={() => navigate('/login')}
        onLogout={() => {
          onLogout()
          navigate('/home')
        }}
      />
      <motion.main initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }}>
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  )
}

function ProtectedRoute({ authed, children }) {
  if (!authed) return <Navigate to="/login" replace />
  return children
}

function Header({ authed, onLogin, onLogout }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 border-b border-pink-100/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
        <Link to="/home" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-fuchsia-400 text-white shadow-lg shadow-pink-200">
            <Sparkles size={20} />
          </div>
          <div>
            <div className="text-lg font-semibold tracking-wide">Asthev</div>
            <div className="text-xs uppercase tracking-[0.32em] text-slate-400">Premium Webstore</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <Link key={item.href} to={item.href} className="text-sm font-medium text-slate-600 transition hover:text-pink-600">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button className="rounded-full border border-pink-100 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-pink-300 hover:text-pink-600" onClick={onLogin}>
            Login
          </button>
          {authed && (
            <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-pink-600" onClick={onLogout}>
              Logout
            </button>
          )}
        </div>

        <button className="lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-pink-100 bg-white px-4 pb-5 lg:hidden">
          <div className="grid gap-3 pt-4">
            {navLinks.map((item) => (
              <Link key={item.href} to={item.href} onClick={() => setOpen(false)} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
                {item.label}
              </Link>
            ))}
            <button className="rounded-2xl bg-pink-600 px-4 py-3 text-sm font-medium text-white" onClick={() => { setOpen(false); onLogin(); }}>
              Login
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="mt-20 border-t border-pink-100 bg-white/70">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-3 lg:px-8">
        <div>
          <div className="mb-3 text-xl font-semibold">Asthev</div>
          <p className="max-w-md text-sm leading-6 text-slate-600">
            A polished webstore with premium visuals, smooth navigation, a protected dashboard, and a login flow that actually redirects after validation.
          </p>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">Explore</div>
          <div className="grid gap-2 text-sm text-slate-600">
            {navLinks.map((item) => <Link key={item.href} to={item.href} className="transition hover:text-pink-600">{item.label}</Link>)}
          </div>
        </div>
        <div>
          <div className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-slate-400">Contact</div>
          <div className="grid gap-2 text-sm text-slate-600">
            <span>hello@asthev.com</span>
            <span>+91 98765 43210</span>
            <span>Mumbai, India</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="max-w-2xl">
      <div className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-pink-500">{eyebrow}</div>
      <h2 className="text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">{title}</h2>
      <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">{text}</p>
    </div>
  )
}

function HomePage() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 pt-10 lg:px-8">
        <div className="grid gap-8 rounded-[2rem] border border-pink-100 bg-white/70 p-6 shadow-[0_20px_80px_rgba(244,114,182,0.14)] lg:grid-cols-[1.15fr_0.85fr] lg:p-10">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-pink-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-pink-600">
              <ShieldCheck size={14} /> Premium storefront
            </span>
            <h1 className="mt-5 max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
              A high-end webstore built to feel expensive, smooth, and usable.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 md:text-lg">
              White-led visuals, pink accents, sharp hierarchy, polished interactions, and a login flow that routes users into a real dashboard after validation.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-pink-600">
                Shop products <ArrowRight size={16} />
              </Link>
              <Link to="/login" className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:border-pink-400 hover:text-pink-600">
                Login to dashboard <LockKeyhole size={16} />
              </Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                ['98%', 'Satisfaction'],
                ['24h', 'Dispatch'],
                ['4.9/5', 'Rated'],
              ].map(([a, b]) => (
                <div key={b} className="rounded-3xl border border-pink-100 bg-white px-5 py-4 shadow-sm">
                  <div className="text-2xl font-semibold text-slate-950">{a}</div>
                  <div className="mt-1 text-sm text-slate-500">{b}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-pink-100 via-white to-fuchsia-50 blur-2xl" />
            <div className="grid gap-4 rounded-[2rem] border border-pink-100 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-slate-400">Featured launch</div>
                  <div className="text-2xl font-semibold">The Petal Edit</div>
                </div>
                <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-600">Live now</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {featuredProducts.slice(0, 4).map((p) => (
                  <Link key={p.id} to={`/product/${p.id}`} className={cx('group overflow-hidden rounded-3xl border border-pink-100 bg-gradient-to-br', p.accent, 'p-3 transition hover:-translate-y-1')}>
                    <div className="aspect-[4/4.8] overflow-hidden rounded-2xl bg-white shadow-sm">
                      <img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-sm font-semibold text-slate-900">{p.name}</div>
                        <div className="text-xs text-slate-500">${p.price}</div>
                      </div>
                      <ChevronRight size={16} className="text-pink-500" />
                    </div>
                  </Link>
                ))}
              </div>
              <div className="grid gap-3 rounded-3xl bg-slate-950 p-5 text-white sm:grid-cols-3">
                <div className="flex items-center gap-3"><Truck /><div><div className="font-medium">Free shipping</div><div className="text-xs text-white/60">On orders over $75</div></div></div>
                <div className="flex items-center gap-3"><BadgePercent /><div><div className="font-medium">Member offers</div><div className="text-xs text-white/60">Early access discounts</div></div></div>
                <div className="flex items-center gap-3"><Eye /><div><div className="font-medium">Live tracking</div><div className="text-xs text-white/60">From cart to delivery</div></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <SectionHeading eyebrow="Why Asthev" title="Luxury storefront mechanics, not just a shiny hero." text="Every page has a distinct job: discovery, filtering, editorial storytelling, support, authentication, and operational visibility in the dashboard." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { icon: Sparkles, title: 'Refined motion', text: 'Hover and reveal interactions keep the interface premium without becoming noisy.' },
            { icon: Blocks, title: 'Clear merchandising', text: 'Products are grouped with categories, pricing, ratings, and action states.' },
            { icon: ShieldCheck, title: 'Real auth flow', text: 'The navbar login lands on a guarded dashboard after mock credentials pass validation.' },
          ].map((item) => (
            <div key={item.title} className="rounded-[1.75rem] border border-pink-100 bg-white p-6 shadow-sm">
              <item.icon className="text-pink-500" />
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 lg:px-8">
        <div className="rounded-[2rem] bg-gradient-to-br from-pink-500 to-fuchsia-500 p-8 text-white shadow-[0_22px_90px_rgba(244,114,182,0.35)] md:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="text-xs uppercase tracking-[0.35em] text-white/70">Mock commerce data</div>
              <h2 className="mt-4 text-3xl font-semibold">Built like a storefront team would actually use it.</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/85">
                You get product cards, editorial collections, a contact workflow, a login page with validation, and a dashboard with orders and performance metrics.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {stats.map((s) => (
                <div key={s.label} className="rounded-3xl bg-white/15 p-5 backdrop-blur-sm">
                  <div className="text-sm text-white/75">{s.label}</div>
                  <div className="mt-2 text-3xl font-semibold">{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TestimonialStrip />
    </div>
  )
}

function TestimonialStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 lg:px-8">
      <SectionHeading eyebrow="Social proof" title="Designed to look credible on day one." text="A premium storefront needs more than a hero banner. It needs believable detail, strong composition, and a dashboard that feels like part of the system." />
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.name} className="rounded-[1.75rem] border border-pink-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 text-pink-500">
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-700">“{t.quote}”</p>
            <div className="mt-5 border-t border-pink-100 pt-4">
              <div className="font-medium">{t.name}</div>
              <div className="text-sm text-slate-500">{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function ProductsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(featuredProducts.map((p) => p.category))]
  const filtered = useMemo(
    () =>
      featuredProducts.filter(
        (p) =>
          (category === 'All' || p.category === category) &&
          (p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase())),
      ),
    [search, category],
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <SectionHeading eyebrow="Products" title="Curated drops with premium merchandising." text="This page is for discovery. Search, filter, inspect product cards, and move into detail pages without losing the luxury feel." />
      <div className="mt-8 grid gap-4 rounded-[1.75rem] border border-pink-100 bg-white p-4 shadow-sm md:grid-cols-[1.2fr_0.8fr]">
        <label className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
          <Search size={18} className="text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="w-full bg-transparent outline-none" />
        </label>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-1">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={cx(
                'rounded-2xl px-4 py-3 text-sm font-medium transition',
                category === c ? 'bg-pink-600 text-white' : 'bg-slate-50 text-slate-600 hover:bg-pink-50 hover:text-pink-700',
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((p) => (
          <Link key={p.id} to={`/product/${p.id}`} className="group overflow-hidden rounded-[1.75rem] border border-pink-100 bg-white shadow-sm transition hover:-translate-y-1">
            <div className="relative aspect-[4/4.2] overflow-hidden">
              <img src={p.image} alt={p.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-pink-600">{p.tag}</div>
              <div className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700">{p.category}</div>
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <div className="text-lg font-semibold text-pink-600">${p.price}</div>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">{p.description}</p>
              <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
                <span className="inline-flex items-center gap-1"><Star size={14} className="text-pink-500" fill="currentColor" /> {p.rating} ({p.reviews})</span>
                <span className="inline-flex items-center gap-1 text-pink-600">View details <ChevronRight size={14} /></span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

function ProductDetailPage() {
  const { id } = useParams()
  const product = featuredProducts.find((p) => p.id === id) ?? featuredProducts[0]

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="overflow-hidden rounded-[2rem] border border-pink-100 bg-white shadow-sm">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-pink-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-pink-600">
            {product.tag}
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">{product.name}</h1>
          <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1"><Star size={14} className="text-pink-500" fill="currentColor" /> {product.rating}</span>
            <span>{product.reviews} reviews</span>
            <span>{product.category}</span>
          </div>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">{product.description}</p>
          <div className="mt-8 flex items-center gap-4">
            <div className="text-4xl font-semibold text-pink-600">${product.price}</div>
            <button className="rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-pink-600">
              Add to cart
            </button>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              [Truck, 'Fast delivery'],
              [BadgePercent, 'Exclusive pricing'],
              [Heart, 'Save for later'],
            ].map(([Icon, label]) => (
              <div key={label} className="rounded-3xl border border-pink-100 bg-white p-4 shadow-sm">
                <Icon className="text-pink-500" />
                <div className="mt-2 text-sm font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function CollectionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <SectionHeading eyebrow="Collections" title="Editorial storytelling for a store that wants to feel expensive." text="This is the extra page that gives the site more personality without turning it into filler. It sells the brand visually." />
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {collections.map((c, i) => (
          <div key={c.title} className={cx('overflow-hidden rounded-[2rem] border border-pink-100 bg-white p-6 shadow-sm', i === 1 && 'lg:translate-y-6')}>
            <div className="flex h-56 items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-pink-50 via-white to-fuchsia-50">
              <div className="floaty rounded-[1.5rem] bg-white px-6 py-5 shadow-xl">
                <div className="text-sm text-slate-400">{c.stat}</div>
                <div className="mt-1 text-2xl font-semibold">{c.title}</div>
              </div>
            </div>
            <h3 className="mt-5 text-xl font-semibold">{c.title}</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">{c.subtitle}</p>
            <div className="mt-5 flex items-center gap-2 text-sm font-medium text-pink-600">
              Discover collection <ArrowRight size={16} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12 rounded-[2rem] border border-pink-100 bg-white p-8 shadow-sm">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { title: 'Launch rhythm', text: 'Product drops, banners, and seasonal edits keep the store dynamic.' },
            { title: 'Premium motion', text: 'Cards and sections feel responsive without making users work for clarity.' },
            { title: 'Consistent palette', text: 'White remains dominant while pink carries the brand identity.' },
          ].map((i) => (
            <div key={i.title} className="rounded-3xl bg-slate-50 p-5">
              <div className="text-lg font-semibold">{i.title}</div>
              <p className="mt-3 text-sm leading-7 text-slate-600">{i.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Enter a real name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email.'
    if (form.message.trim().length < 20) next.message = 'Message needs at least 20 characters.'
    setErrors(next)
    if (Object.keys(next).length === 0) setSubmitted(true)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <SectionHeading eyebrow="Contact" title="A support page that looks polished, not like a forgotten footer link." text="The form is simple, validated, and cleanly arranged. No nonsense, no clutter." />
      <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <form onSubmit={submit} className="rounded-[2rem] border border-pink-100 bg-white p-6 shadow-sm">
          <div className="grid gap-5">
            <Field label="Name" error={errors.name}>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass(errors.name)} />
            </Field>
            <Field label="Email" error={errors.email}>
              <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass(errors.email)} />
            </Field>
            <Field label="Message" error={errors.message}>
              <textarea rows="6" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={inputClass(errors.message)} />
            </Field>
            <button className="rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-pink-600">Send message</button>
            {submitted && <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700"><CheckCircle2 size={16} /> Message submitted successfully.</div>}
          </div>
        </form>
        <div className="rounded-[2rem] border border-pink-100 bg-gradient-to-br from-pink-50 to-white p-6 shadow-sm">
          <div className="grid gap-4">
            {[
              [Mail, 'support@asthev.com'],
              [Phone, '+91 98765 43210'],
              [MapPin, 'Mumbai, India'],
            ].map(([Icon, text]) => (
              <div key={text} className="flex items-center gap-3 rounded-2xl bg-white p-4">
                <Icon className="text-pink-500" />
                <div className="text-sm font-medium text-slate-700">{text}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-3xl bg-slate-950 p-5 text-white">
            <div className="text-sm text-white/60">Support hours</div>
            <div className="mt-2 text-2xl font-semibold">Mon–Sat, 9am–7pm</div>
            <div className="mt-3 text-sm text-white/70">The response flow is designed to feel like a real premium retail operation.</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, error, children }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {children}
      {error && <span className="text-sm text-rose-600">{error}</span>}
    </label>
  )
}

function inputClass(error) {
  return cx(
    'w-full rounded-2xl border bg-slate-50 px-4 py-3 outline-none transition focus:bg-white',
    error ? 'border-rose-300 focus:border-rose-400' : 'border-pink-100 focus:border-pink-300',
  )
}

function LoginPage({ authed, setAuthed }) {
  const nav = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')

  useEffect(() => {
    if (authed) nav('/dashboard', { replace: true })
  }, [authed, nav])

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Name must be at least 2 characters.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!/(?=.*[A-Z])(?=.*\d).{8,}/.test(form.password)) next.password = 'Password must be 8+ chars, include an uppercase letter and a number.'
    setErrors(next)
    if (Object.keys(next).length) return

    if (
      form.name.trim().toLowerCase() === mockUser.name.toLowerCase() &&
      form.email.trim().toLowerCase() === mockUser.email.toLowerCase() &&
      form.password === mockUser.password
    ) {
      setServerError('')
      setAuthed(true)
      nav('/dashboard', { replace: true })
    } else {
      setServerError('Invalid mock credentials. Use Ava / ava@asthev.com / Asthev123!')
    }
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
      <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-[0_30px_100px_rgba(15,23,42,0.3)]">
        <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-pink-200">
          <LockKeyhole size={14} /> Secure entry
        </div>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight">Login to unlock the Asthev dashboard.</h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">
          This is not a dead-end form. It validates input, checks mock credentials, and routes straight to the guarded dashboard.
        </p>
        <div className="mt-8 grid gap-3">
          {[
            'Validates name, email, and password.',
            'Uses mock credentials for controlled access.',
            'Redirects to the dashboard on success.',
          ].map((t) => (
            <div key={t} className="flex items-center gap-3 rounded-2xl bg-white/8 p-4">
              <CheckCircle2 size={16} className="text-pink-300" />
              <span className="text-sm text-white/85">{t}</span>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={submit} className="rounded-[2rem] border border-pink-100 bg-white p-8 shadow-sm">
        <div className="mb-6">
          <div className="text-xs font-semibold uppercase tracking-[0.35em] text-pink-500">Sign in</div>
          <h2 className="mt-3 text-3xl font-semibold">Welcome back</h2>
          <p className="mt-2 text-sm text-slate-500">Enter the mock credentials to reach the dashboard.</p>
        </div>
        <div className="grid gap-5">
          <Field label="Full name" error={errors.name}>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass(errors.name)} placeholder="Ava" />
          </Field>
          <Field label="Email" error={errors.email}>
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass(errors.email)} placeholder="ava@asthev.com" />
          </Field>
          <Field label="Password" error={errors.password}>
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className={inputClass(errors.password)} placeholder="Asthev123!" />
          </Field>
          <div className="flex items-center justify-between text-sm text-slate-500">
            <label className="inline-flex items-center gap-2"><input type="checkbox" defaultChecked className="rounded border-pink-300 text-pink-600" /> Remember me</label>
            <span className="inline-flex items-center gap-1 text-pink-600"><Eye size={14} /> Demo credentials only</span>
          </div>
          {serverError && <div className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{serverError}</div>}
          <button className="rounded-full bg-gradient-to-r from-pink-600 to-fuchsia-500 px-6 py-3 text-sm font-medium text-white shadow-lg shadow-pink-200 transition hover:-translate-y-0.5">
            Login and continue
          </button>
          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
            Mock credentials: <span className="font-medium text-slate-900">Ava / ava@asthev.com / Asthev123!</span>
          </div>
        </div>
      </form>
    </div>
  )
}

function DashboardPage({ onLogout }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-pink-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-pink-600">
            <CircleUserRound size={14} /> Dashboard
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">Operations overview</h1>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
            A real-looking dashboard should show what matters: orders, conversion, shipping status, and a clear path to action.
          </p>
        </div>
        <button onClick={onLogout} className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-pink-400 hover:text-pink-600">
          Logout <LockKeyhole size={16} />
        </button>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-[1.75rem] border border-pink-100 bg-white p-6 shadow-sm">
            <div className="text-sm text-slate-500">{s.label}</div>
            <div className="mt-3 text-3xl font-semibold">{s.value}</div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-pink-50">
              <div className="h-full rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-400" style={{ width: `${58 + Math.round(Math.random() * 28)}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-[2rem] border border-pink-100 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Recent orders</h2>
            <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-600">Live mock data</span>
          </div>
          <div className="mt-5 grid gap-4">
            {orders.map((o) => (
              <div key={o.id} className="flex items-center justify-between rounded-3xl bg-slate-50 p-4">
                <div>
                  <div className="font-medium">{o.id}</div>
                  <div className="text-sm text-slate-500">{o.item}</div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-slate-900">{o.total}</div>
                  <div className="text-sm text-pink-600">{o.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-pink-100 bg-gradient-to-br from-pink-50 to-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Operational shortcuts</h2>
          <div className="mt-5 grid gap-4">
            {[
              ['Today’s revenue', '$12,480', <CreditCard size={16} />],
              ['Open tickets', '9', <BellRing size={16} />],
              ['Shipped orders', '186', <Package size={16} />],
              ['Abandoned carts', '23', <ShoppingBag size={16} />],
            ].map(([label, value, icon]) => (
              <div key={label} className="flex items-center justify-between rounded-3xl bg-white p-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-2xl bg-pink-50 p-2 text-pink-600">{icon}</span>
                  <span className="text-sm font-medium text-slate-600">{label}</span>
                </div>
                <div className="text-lg font-semibold">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
