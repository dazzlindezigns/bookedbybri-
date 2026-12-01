import Image from 'next/image'
import Link from 'next/link'
import { createSupabaseAdminClient } from '@/lib/supabase'
import { MapPin, Instagram, Facebook, Sparkles, Clock, Heart, Star } from 'lucide-react'

async function getSettings() {
  try {
    const sb = createSupabaseAdminClient()
    const { data } = await sb.from('admin_settings').select('key, value')
    const map: Record<string, string> = {}
    data?.forEach((r) => { map[r.key] = r.value })
    return map
  } catch { return {} }
}

async function getGallery() {
  try {
    const sb = createSupabaseAdminClient()
    const { data } = await sb.from('gallery_photos').select('*').eq('active', true).order('display_order').limit(9)
    return data || []
  } catch { return [] }
}

async function getPolicies() {
  try {
    const sb = createSupabaseAdminClient()
    const { data } = await sb.from('policies').select('*').eq('active', true).order('display_order')
    return data || []
  } catch { return [] }
}

async function getServices() {
  try {
    const sb = createSupabaseAdminClient()
    const { data } = await sb.from('services').select('*').order('display_order').limit(6)
    return data || []
  } catch { return [] }
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
function photoUrl(path: string) {
  return `${SUPABASE_URL}/storage/v1/object/public/gallery/${path}`
}

const MARQUEE_ITEMS = [
  'Knotless Braids', 'Goddess Locs', 'Boho Styles', 'Quick Weaves',
  'Loc Maintenance', 'Cornrows', 'Box Braids', 'Butterfly Locs',
  'Fulani Braids', 'Stitch Braids', 'Tribal Braids', 'Feed-In Braids',
]

export default async function HomePage() {
  const [settings, gallery, policies, services] = await Promise.all([
    getSettings(), getGallery(), getPolicies(), getServices(),
  ])

  const bio = settings.bio || "Bri is a self-taught braider from Texas with a passion for creativity and a dedication to making every client feel confident and regal. Specializing in knotless braids, goddess locs, boho styles, and more — every braid is personal."
  const instagram = settings.instagram || '@braidsbybrizeebri'
  const facebook = settings.facebook || '@braidsbybrizeebri'
  const location = settings.location || 'Pflugerville, TX'
  const heroHeadline = settings.hero_headline || 'Look Luxe.\nFeel Confident.'
  const heroSubtext = settings.hero_subtext || 'Book your next hair appointment with ease. Tell Bri your vision, pick your date, and she handles the rest.'
  const heroTagline = settings.hero_tagline || 'Luxury Hair. Flawless Finish.'

  const visiblePhotos = gallery.slice(0, 6)
  const extraCount = gallery.length > 6 ? gallery.length - 6 : 0

  return (
    <div className="min-h-screen font-sans bg-[#0f0f0f]">

      {/* ── Nav ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f0f0f]/90 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0 group">
            <div
              className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0"
              style={{ boxShadow: '0 0 0 1.5px rgba(200,204,216,0.25), 0 0 16px 2px rgba(255,171,221,0.1)' }}
            >
              <Image src="/logo.png" alt="BB" width={40} height={40} className="object-contain" />
            </div>
            <div className="hidden sm:block">
              <p className="font-cormorant font-semibold text-white text-sm leading-tight tracking-wide">Brizee Bri</p>
              <p className="text-[9px] uppercase tracking-[0.25em] text-[#c8ccd8]/60 leading-tight">Luxe Hair Studio</p>
            </div>
          </Link>

          {/* Center nav */}
          <div className="hidden lg:flex items-center gap-8">
            {[
              { label: 'Services', href: '#services' },
              { label: 'Gallery', href: '#gallery' },
              { label: 'About', href: '#about' },
              { label: 'Policies', href: '#policies' },
            ].map(({ label, href }) => (
              <a key={label} href={href}
                className="text-sm text-white/50 hover:text-white transition-colors duration-200 font-medium tracking-wide">
                {label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <Link
            href="/book"
            className="relative flex-shrink-0 overflow-hidden bg-[#ffabdd] text-[#1a1a1a] font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-[#c4658f] hover:text-white transition-all duration-200 active:scale-95"
            style={{ boxShadow: '0 2px 20px rgba(255,171,221,0.25)' }}
          >
            <span className="hidden sm:inline">Request an Appointment</span>
            <span className="sm:hidden">Book</span>
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background atmosphere */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 -translate-y-1/2 right-[-10%] w-[800px] h-[800px] rounded-full bg-[#ffabdd]/5 blur-[140px]" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-[#c8ccd8]/3 blur-[120px]" />
          <div className="absolute top-[20%] left-[30%] w-[300px] h-[300px] rounded-full bg-[#ffabdd]/3 blur-[100px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left — copy */}
            <div className="flex flex-col gap-8 text-center lg:text-left items-center lg:items-start">
              {/* Logo — mobile only */}
              <div className="flex lg:hidden">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full glow-pulse" style={{ background: 'radial-gradient(circle, rgba(255,171,221,0.18) 0%, transparent 70%)', filter: 'blur(40px)', transform: 'scale(1.4)' }} />
                  <div className="relative rounded-full" style={{ width: 160, height: 160, boxShadow: '0 0 0 1.5px rgba(200,204,216,0.3), 0 0 0 4px rgba(255,171,221,0.08), 0 0 60px 10px rgba(255,171,221,0.12)' }}>
                    <Image src="/logo.png" alt="Brizee Bri Luxe Hair Studio" width={160} height={160} className="object-contain drop-shadow-2xl" priority />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                {/* Tagline with silver shimmer */}
                <div className="flex items-center gap-2 justify-center lg:justify-start">
                  <div className="h-px w-6 bg-gradient-to-r from-transparent to-[#c8ccd8]/50" />
                  <p className="font-cormorant italic text-lg tracking-widest shimmer-silver">{heroTagline}</p>
                  <div className="h-px w-6 bg-gradient-to-l from-transparent to-[#c8ccd8]/50" />
                </div>

                <h1 className="font-cormorant font-bold text-white leading-[0.9]">
                  {heroHeadline.split('\n').map((line, i) => (
                    <span key={i} className="block text-5xl sm:text-6xl lg:text-7xl xl:text-[88px]">
                      {i === 0 ? line : (
                        <span className="text-[#ffabdd]">{line}</span>
                      )}
                    </span>
                  ))}
                </h1>
              </div>

              <p className="text-white/50 text-lg leading-relaxed max-w-md">{heroSubtext}</p>

              {/* CTA buttons */}
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <Link
                  href="/book"
                  className="relative overflow-hidden bg-[#ffabdd] text-[#1a1a1a] font-semibold px-8 py-4 rounded-full hover:bg-[#c4658f] hover:text-white transition-all duration-200 active:scale-95 text-sm"
                  style={{ boxShadow: '0 4px 30px rgba(255,171,221,0.3), 0 2px 8px rgba(0,0,0,0.3)' }}
                >
                  ✦ Request an Appointment
                </Link>
                <a
                  href="#services"
                  className="border border-[#c8ccd8]/20 text-white/70 font-medium px-8 py-4 rounded-full hover:border-[#c8ccd8]/50 hover:text-white transition-all text-sm backdrop-blur-sm"
                >
                  View Services
                </a>
              </div>

              {/* Location + social proof */}
              <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4">
                <div className="flex items-center gap-1.5 text-white/35 text-sm">
                  <MapPin size={12} className="text-[#c8ccd8]/60" />
                  <span>{location}</span>
                </div>
                <div className="hidden sm:block w-px h-4 bg-white/10" />
                <div className="flex items-center gap-1 text-white/35 text-sm">
                  {[...Array(5)].map((_, i) => <Star key={i} size={11} className="fill-[#ffabdd] text-[#ffabdd]" />)}
                  <span className="ml-1">5-star rated</span>
                </div>
              </div>
            </div>

            {/* Right — BB logo with premium ring */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative">
                {/* Outer atmospheric glow */}
                <div className="absolute inset-0 rounded-full glow-pulse" style={{ background: 'radial-gradient(circle, rgba(255,171,221,0.14) 0%, transparent 65%)', filter: 'blur(60px)', transform: 'scale(1.5)' }} />
                {/* Silver spinning ring */}
                <div
                  className="absolute inset-0 rounded-full spin-slow"
                  style={{
                    background: 'conic-gradient(from 0deg, transparent 0%, rgba(200,204,216,0.4) 20%, transparent 40%, rgba(255,171,221,0.3) 60%, transparent 80%, rgba(200,204,216,0.4) 100%)',
                    transform: 'scale(1.12)',
                    borderRadius: '50%',
                  }}
                />
                {/* Logo container */}
                <div
                  style={{
                    width: 360, height: 360, borderRadius: '50%',
                    background: 'radial-gradient(circle at 40% 35%, rgba(255,171,221,0.08) 0%, rgba(200,204,216,0.03) 50%, transparent 70%)',
                    boxShadow: '0 0 0 1px rgba(200,204,216,0.2), 0 0 0 8px rgba(255,171,221,0.05), 0 0 100px 30px rgba(255,171,221,0.08), inset 0 0 60px rgba(200,204,216,0.03)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  <Image src="/logo.png" alt="Brizee Bri Luxe Hair Studio" width={300} height={300} className="object-contain drop-shadow-2xl" priority />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Marquee Strip ── */}
      <div className="relative overflow-hidden bg-[#141414] border-y border-[#c8ccd8]/8 py-4">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-[#141414] to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-[#141414] to-transparent pointer-events-none" />
        <div className="flex whitespace-nowrap">
          <div className="marquee-track flex items-center gap-0 select-none">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span key={i} className="inline-flex items-center gap-5 px-5">
                <span className="text-[#c8ccd8]/70 text-sm font-medium tracking-widest uppercase">{item}</span>
                <span className="text-[#ffabdd] text-xs opacity-60">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Services ── */}
      {services.length > 0 && (
        <section id="services" className="bg-[#0f0f0f] py-24 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14 reveal">
              <p className="font-cormorant italic shimmer-silver text-base tracking-widest mb-2">What She Offers</p>
              <h2 className="font-cormorant text-4xl lg:text-5xl xl:text-6xl font-semibold text-white mb-3 leading-tight">Signature Services</h2>
              <div className="flex items-center justify-center gap-3 mt-3">
                <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#c8ccd8]/30" />
                <p className="text-white/35 text-sm tracking-wide">Premium styles for everyone</p>
                <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#c8ccd8]/30" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {services.map((svc: { id: string; name: string; description: string | null; base_price: number | null; duration_minutes: number; hair_included: boolean }, idx: number) => (
                <div
                  key={svc.id}
                  className={`reveal reveal-delay-${Math.min(idx + 1, 4)} group relative bg-[#141414] border border-white/6 rounded-2xl p-6 flex flex-col gap-5 hover:border-[#c8ccd8]/25 transition-all duration-300`}
                  style={{ boxShadow: '0 1px 0 0 rgba(255,255,255,0.03) inset' }}
                >
                  {/* Hover shimmer overlay */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: 'radial-gradient(circle at 50% 0%, rgba(200,204,216,0.04) 0%, transparent 60%)' }} />

                  <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, rgba(200,204,216,0.1) 0%, rgba(255,171,221,0.08) 100%)', border: '1px solid rgba(200,204,216,0.15)' }}>
                    <Sparkles size={18} className="text-[#c8ccd8]" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-white text-sm mb-2 leading-snug">{svc.name}</p>
                    {svc.description && (
                      <p className="text-white/40 text-xs leading-relaxed line-clamp-2">{svc.description}</p>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-1 border-t border-white/5">
                    <div className="flex flex-col gap-0.5">
                      {svc.base_price ? (
                        <span className="text-[#ffabdd] font-bold text-xl leading-none">${svc.base_price}</span>
                      ) : (
                        <span className="text-white/35 text-xs">Consultation</span>
                      )}
                      <span className="text-white/25 text-[10px] flex items-center gap-1 mt-0.5">
                        <Clock size={9} />
                        {svc.duration_minutes < 60
                          ? `${svc.duration_minutes}m`
                          : `${Math.floor(svc.duration_minutes / 60)}–${Math.floor(svc.duration_minutes / 60) + 1}h`}
                        {svc.hair_included && ' · Hair incl.'}
                      </span>
                    </div>
                    <Link
                      href="/book"
                      className="text-xs font-semibold px-4 py-2 rounded-full border border-[#ffabdd]/25 text-[#ffabdd] bg-[#ffabdd]/8 hover:bg-[#ffabdd] hover:text-[#1a1a1a] transition-all duration-200"
                    >
                      Book
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-12 flex flex-col items-center gap-3">
              <Link
                href="/book"
                className="inline-block bg-[#ffabdd] text-[#1a1a1a] font-semibold px-9 py-4 rounded-full hover:bg-[#c4658f] hover:text-white transition-all duration-200"
                style={{ boxShadow: '0 4px 24px rgba(255,171,221,0.25)' }}
              >
                Request an Appointment →
              </Link>
              <Link href="/book" className="text-sm text-white/35 hover:text-[#c8ccd8] transition-colors tracking-wide">
                View All Services
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ── About / Bio ── */}
      <section id="about" className="bg-[#141414] py-24 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="reveal">
              <p className="font-cormorant italic shimmer-silver text-base tracking-widest mb-2">The Artist Behind the Braids</p>
              <h2 className="font-cormorant text-4xl lg:text-5xl xl:text-6xl font-semibold text-white mb-6 leading-tight">Your Hair, Your Crown</h2>
              <div className="h-px w-16 bg-gradient-to-r from-[#c8ccd8]/40 to-transparent mb-7" />
              <p className="text-white/55 leading-relaxed text-base mb-8">{bio}</p>
              <div className="flex flex-wrap gap-2">
                {['Braids', 'Wigs', 'Quick Weaves', 'Knotless', 'Goddess Locs', 'Boho Braids', '+ more'].map((tag) => (
                  <span key={tag} className="px-3.5 py-1.5 rounded-full text-sm border border-[#c8ccd8]/15 text-[#c8ccd8]/60 bg-[#c8ccd8]/5 hover:border-[#ffabdd]/30 hover:text-[#ffabdd] transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 reveal reveal-delay-2">
              {[
                { icon: <Sparkles size={20} className="text-[#c8ccd8]" />, title: 'Custom Creations', body: 'Every style is tailored to your vision, face shape, and hair type — no two clients leave the same.' },
                { icon: <Clock size={20} className="text-[#c8ccd8]" />, title: 'Your Time, Respected', body: 'Appointment-only. No walk-ins, no waiting around — just you and your style.' },
                { icon: <Heart size={20} className="text-[#ffabdd]" />, title: 'Hair Health First', body: 'Every protective style is installed with care, keeping your natural hair healthy and thriving.' },
              ].map(({ icon, title, body }) => (
                <div key={title} className="flex items-start gap-4 bg-[#1a1a1a] border border-white/6 rounded-2xl p-5 hover:border-[#c8ccd8]/15 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, rgba(200,204,216,0.1) 0%, rgba(255,171,221,0.06) 100%)', border: '1px solid rgba(200,204,216,0.12)' }}>
                    {icon}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm mb-1">{title}</p>
                    <p className="text-white/40 text-xs leading-relaxed">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="bg-[#0f0f0f] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 reveal">
            <p className="font-cormorant italic shimmer-silver text-base tracking-widest mb-2">The Process</p>
            <h2 className="font-cormorant text-4xl lg:text-5xl xl:text-6xl font-semibold text-white mb-3 leading-tight">How It Works</h2>
            <div className="flex items-center justify-center gap-3 mt-3">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#c8ccd8]/30" />
              <p className="text-white/35 text-sm tracking-wide">Getting booked with Bri is simple</p>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#c8ccd8]/30" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { step: '01', title: 'Request Your Style', body: 'Choose your service, pick a preferred date, and submit your request — takes less than 5 minutes.' },
              { step: '02', title: 'Bri Reviews & Confirms', body: 'Bri personally reviews every request and reaches out within 24 hours to confirm and collect your deposit.' },
              { step: '03', title: 'Get Gorgeous', body: "Show up, relax, and leave with flawless braids. It's that simple." },
            ].map(({ step, title, body }, i) => (
              <div key={step} className={`reveal reveal-delay-${i + 1} relative flex flex-col items-start gap-5`}>
                {/* Connector line */}
                {i < 2 && (
                  <div className="hidden md:block absolute top-7 left-full w-full h-px bg-gradient-to-r from-[#c8ccd8]/20 via-[#c8ccd8]/10 to-transparent -translate-x-10 z-0" />
                )}
                {/* Step number — premium silver ring */}
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 relative"
                  style={{
                    background: 'radial-gradient(circle, rgba(200,204,216,0.08) 0%, transparent 70%)',
                    boxShadow: '0 0 0 1px rgba(200,204,216,0.2), 0 0 20px rgba(200,204,216,0.08)',
                  }}
                >
                  <span className="font-cormorant font-semibold text-2xl shimmer-silver">{step}</span>
                </div>
                <div>
                  <p className="text-white font-semibold text-base mb-2 leading-snug">{title}</p>
                  <p className="text-white/45 text-sm leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link
              href="/book"
              className="inline-block bg-[#ffabdd] text-[#1a1a1a] font-semibold px-9 py-4 rounded-full hover:bg-[#c4658f] hover:text-white transition-all duration-200"
              style={{ boxShadow: '0 4px 24px rgba(255,171,221,0.25)' }}
            >
              Request an Appointment →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section id="gallery" className="bg-[#141414] py-24 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 reveal">
            <p className="font-cormorant italic shimmer-silver text-base tracking-widest mb-2">The Work</p>
            <h2 className="font-cormorant text-4xl lg:text-5xl xl:text-6xl font-semibold text-white leading-tight">
              Fresh out the chair <span className="text-[#ffabdd]">✦</span>
            </h2>
          </div>
          {visiblePhotos.length > 0 ? (
            <div className="grid grid-cols-3 lg:grid-cols-6 gap-2 mb-6">
              {visiblePhotos.map((photo: { id: string; storage_path: string; caption: string | null }) => (
                <div key={photo.id} className="relative aspect-square rounded-xl overflow-hidden bg-[#2a2a2a] group">
                  <Image
                    src={photoUrl(photo.storage_path)}
                    alt={photo.caption || 'Brizee Bri style'}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
              {extraCount > 0 && (
                <div className="relative aspect-square rounded-xl overflow-hidden bg-[#1a1a1a] border border-[#c8ccd8]/10 flex items-center justify-center">
                  <span className="text-[#c8ccd8] font-cormorant font-semibold text-2xl">+{extraCount}</span>
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-3 lg:grid-cols-6 gap-2 mb-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="aspect-square rounded-xl bg-[#2a2a2a] animate-pulse" />
              ))}
            </div>
          )}
          <a
            href={`https://instagram.com/${instagram.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between bg-[#1a1a1a] border border-white/8 rounded-2xl px-5 py-4 hover:border-[#c8ccd8]/25 transition-all duration-300 max-w-sm mx-auto group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#c8ccd8]/10 to-[#ffabdd]/10 border border-white/8 flex items-center justify-center">
                <Instagram size={16} className="text-[#c8ccd8]/70 group-hover:text-[#ffabdd] transition-colors" />
              </div>
              <div>
                <p className="font-semibold text-sm text-white leading-tight">Follow on Instagram</p>
                <p className="text-white/40 text-xs">{instagram}</p>
              </div>
            </div>
            <span className="text-[#c8ccd8]/30 group-hover:text-[#c8ccd8]/70 transition-colors text-xs">→</span>
          </a>
        </div>
      </section>

      {/* ── Policies ── */}
      {policies.length > 0 && (
        <section id="policies" className="bg-[#0f0f0f] py-24 scroll-mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14 reveal">
              <p className="font-cormorant italic shimmer-silver text-base tracking-widest mb-2">Good to Know</p>
              <h2 className="font-cormorant text-4xl lg:text-5xl xl:text-6xl font-semibold text-white leading-tight">Booking Policies</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {policies.map((policy: { id: string; icon: string; title: string; body: string }, i: number) => (
                <div
                  key={policy.id}
                  className={`reveal reveal-delay-${Math.min(i + 1, 4)} bg-[#141414] border border-white/6 rounded-2xl p-6 hover:border-[#c8ccd8]/15 transition-all duration-300`}
                >
                  <p className="text-2xl mb-4">{policy.icon}</p>
                  <p className="font-semibold text-sm text-white mb-2">{policy.title}</p>
                  <p className="text-white/45 text-xs leading-relaxed">{policy.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA Banner ── */}
      <section className="bg-[#141414] border-t border-[#c8ccd8]/6 py-20">
        <div className="max-w-2xl mx-auto px-4 text-center reveal">
          <p className="font-cormorant italic shimmer-silver text-base tracking-widest mb-3">Ready for a transformation?</p>
          <h2 className="font-cormorant text-4xl lg:text-5xl font-semibold text-white mb-5 leading-tight">
            Your next look is <span className="text-[#ffabdd]">waiting.</span>
          </h2>
          <p className="text-white/45 text-base mb-8 leading-relaxed max-w-md mx-auto">Secure your spot — spots fill up fast. Submit your request today and let Bri bring your vision to life.</p>
          <Link
            href="/book"
            className="inline-block bg-[#ffabdd] text-[#1a1a1a] font-semibold px-10 py-4 rounded-full hover:bg-[#c4658f] hover:text-white transition-all duration-200 text-base"
            style={{ boxShadow: '0 6px 40px rgba(255,171,221,0.3)' }}
          >
            ✦ Request an Appointment
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#0a0a0a] border-t border-white/5 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-5">
                {/* Fixed: no white bg — matches nav logo */}
                <div
                  className="w-10 h-10 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0"
                  style={{ boxShadow: '0 0 0 1px rgba(200,204,216,0.2)' }}
                >
                  <Image src="/logo.png" alt="BB" width={40} height={40} className="object-contain" />
                </div>
                <div>
                  <p className="font-cormorant font-semibold text-white text-sm leading-tight tracking-wide">Brizee Bri</p>
                  <p className="text-[9px] uppercase tracking-[0.25em] text-[#c8ccd8]/50 leading-tight">Luxe Hair Studio</p>
                </div>
              </div>
              <p className="font-cormorant italic text-[#ffabdd]/70 text-sm mb-5">Luxury Hair. Flawless Finish.</p>
              <div className="flex gap-2.5">
                <a href={`https://instagram.com/${instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/4 border border-white/8 flex items-center justify-center hover:border-[#c8ccd8]/30 hover:bg-white/8 transition-all">
                  <Instagram size={14} className="text-white/50" />
                </a>
                <a href={`https://facebook.com/${facebook.replace('@', '')}`} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/4 border border-white/8 flex items-center justify-center hover:border-[#c8ccd8]/30 hover:bg-white/8 transition-all">
                  <Facebook size={14} className="text-white/50" />
                </a>
              </div>
            </div>

            {/* Quick links */}
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#c8ccd8]/30 mb-4 font-semibold">Quick Links</p>
              <div className="space-y-3">
                {[
                  { label: 'Request an Appointment', href: '/book' },
                  { label: 'Services', href: '#services' },
                  { label: 'Gallery', href: '#gallery' },
                  { label: 'About', href: '#about' },
                  { label: 'Policies', href: '#policies' },
                ].map(({ label, href }) => (
                  <div key={label}>
                    <a href={href} className="text-sm text-white/40 hover:text-[#c8ccd8]/80 transition-colors">{label}</a>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#c8ccd8]/30 mb-4 font-semibold">Location</p>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <MapPin size={12} className="text-[#c8ccd8]/50 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-white/40">{location}</p>
                </div>
                <p className="text-xs text-white/25 mt-2 pl-4.5">Home-based studio</p>
                <p className="text-xs text-white/25 pl-4.5">Appointment only</p>
              </div>
            </div>

            {/* Book CTA */}
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#c8ccd8]/30 mb-4 font-semibold">Ready?</p>
              <p className="text-sm text-white/40 mb-5 leading-relaxed">Book your appointment and get the royal treatment you deserve.</p>
              <Link href="/book"
                className="inline-block bg-[#ffabdd] text-[#1a1a1a] font-semibold text-sm px-6 py-3 rounded-full hover:bg-[#c4658f] hover:text-white transition-all">
                Request an Appointment
              </Link>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white/15 text-xs">© {new Date().getFullYear()} Brizee Bri Luxe Hair Studio. All rights reserved.</p>
            <div className="flex items-center gap-5 text-xs text-white/25">
              <Link href="/privacy" className="hover:text-[#c8ccd8]/60 transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-[#c8ccd8]/60 transition-colors">Terms & Conditions</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky bottom CTA — mobile only */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/90 to-transparent pointer-events-none">
        <div className="pointer-events-auto">
          <Link
            href="/book"
            className="flex items-center justify-center gap-2 w-full bg-[#ffabdd] text-[#1a1a1a] font-semibold py-4 rounded-full hover:bg-[#c4658f] hover:text-white transition-all duration-200 active:scale-95"
            style={{ boxShadow: '0 4px 30px rgba(255,171,221,0.3)' }}
          >
            ✦ Request an Appointment
          </Link>
        </div>
      </div>

      {/* Scroll reveal script */}
      <script dangerouslySetInnerHTML={{ __html: `
        (function(){
          var obs = new IntersectionObserver(function(entries){
            entries.forEach(function(e){
              if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }
            });
          }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
          function init(){ document.querySelectorAll('.reveal').forEach(function(el){ obs.observe(el); }); }
          if(document.readyState === 'loading'){ document.addEventListener('DOMContentLoaded', init); } else { init(); }
        })();
      ` }} />
    </div>
  )
}
