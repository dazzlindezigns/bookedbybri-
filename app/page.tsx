import Image from 'next/image'
import Link from 'next/link'
import { createSupabaseAdminClient } from '@/lib/supabase'
import { MapPin, Instagram, Facebook, Clock, Crown, Gem, CalendarCheck, ShieldCheck, Heart, Phone } from 'lucide-react'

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
    const { data } = await sb.from('gallery_photos').select('*').eq('active', true).order('display_order').limit(10)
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

const SERVICE_CATEGORIES = [
  {
    label: 'Braids',
    sub: 'Knotless · Box · Stitch · Fulani',
    href: '/book?category=braids',
    gradient: 'linear-gradient(145deg, #3a0f22 0%, #1e0a14 60%, #0f0a0f 100%)',
    accent: 'rgba(196,101,143,0.5)',
    glow: 'rgba(196,101,143,0.35)',
  },
  {
    label: 'Wigs',
    sub: 'Custom · Installs · Frontal',
    href: '/book?category=wigs',
    gradient: 'linear-gradient(145deg, #2a0a30 0%, #160a1e 60%, #0d0a0f 100%)',
    accent: 'rgba(255,171,221,0.5)',
    glow: 'rgba(255,171,221,0.3)',
  },
  {
    label: 'Quick Weaves',
    sub: 'Full · Half · Bone Straight',
    href: '/book?category=quick-weaves',
    gradient: 'linear-gradient(145deg, #380a28 0%, #1e0a18 60%, #0f0a0e 100%)',
    accent: 'rgba(196,101,143,0.5)',
    glow: 'rgba(196,101,143,0.3)',
  },
  {
    label: 'Add-Ons',
    sub: 'Colour · Loc Maintenance · More',
    href: '/book?category=add-ons',
    gradient: 'linear-gradient(145deg, #1e1428 0%, #120a1a 60%, #0a0a0f 100%)',
    accent: 'rgba(200,204,216,0.4)',
    glow: 'rgba(200,204,216,0.2)',
  },
]

export default async function HomePage() {
  const [settings, gallery, policies, services] = await Promise.all([
    getSettings(), getGallery(), getPolicies(), getServices(),
  ])

  const bio = settings.bio || "Bri is a self-taught braider from Texas with a passion for creativity and a dedication to making every client feel confident and regal. Specializing in knotless braids, goddess locs, boho styles, and more — every braid is personal."
  const instagram = settings.instagram || '@braidsbybrizeebri'
  const facebook = settings.facebook || '@braidsbybrizeebri'
  const location = settings.location || 'Pflugerville, TX'

  const visiblePhotos = gallery.slice(0, 6)

  return (
    <div className="min-h-screen font-sans bg-[#0f0f0f] pb-20 lg:pb-0">

      {/* ── Nav ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0">
            <Image
              src="/logo.png"
              alt="Brizee Bri Luxe Hair Studio"
              width={180}
              height={72}
              className="h-16 sm:h-20 w-auto object-contain"
              priority
            />
          </Link>

          {/* Center nav links */}
          <div className="hidden lg:flex items-center gap-8">
            {[
              { label: 'Home', href: '/' },
              { label: 'About', href: '#about' },
              { label: 'Services', href: '#services' },
              { label: 'Gallery', href: '#gallery' },
              { label: 'Policies', href: '#policies' },
            ].map(({ label, href }) => (
              <a key={label} href={href}
                className="text-sm text-white/60 hover:text-[#ffabdd] transition-colors font-medium tracking-wide">
                {label}
              </a>
            ))}
          </div>

          {/* Book Now CTA */}
          <Link
            href="/book"
            className="flex items-center gap-2 bg-[#ffabdd] text-[#1a1a1a] font-bold text-sm px-5 py-2.5 rounded-full hover:bg-[#c4658f] hover:text-white transition-all duration-200 active:scale-95 flex-shrink-0"
            style={{ boxShadow: '0 2px 20px rgba(255,171,221,0.3)' }}
          >
            <CalendarCheck size={15} />
            <span className="hidden sm:inline">Book Now</span>
            <span className="sm:hidden">Book</span>
          </Link>
        </div>
      </nav>

      {/* ── Hero Banner ── */}
      <section className="relative w-full overflow-hidden bg-[#0a0a0a]" style={{ paddingTop: 80 }}>
        <div className="relative w-full min-h-[50vw] lg:min-h-screen">
          <Image
            src="/hero-banner.png"
            alt="Brizee Bri Luxe Hair Studio — Luxury Hair. Flawless Finish."
            fill
            className="object-contain object-top lg:object-cover lg:object-left-top"
            priority
            sizes="100vw"
          />
          {/* Dark overlay for mobile readability */}
          <div className="absolute inset-0 bg-black/30 sm:bg-transparent pointer-events-none" />
          {/* Bottom gradient for smooth transition */}
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
          {/* Top gradient for nav readability */}
          <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#0a0a0a]/40 to-transparent pointer-events-none" />

          {/* CTA buttons overlaid at bottom — hidden on mobile (sticky bar handles it) */}
          <div className="absolute bottom-8 sm:bottom-10 left-0 right-0 hidden sm:flex flex-wrap items-center justify-center lg:justify-start gap-4 px-6 lg:px-16">
            <Link
              href="/book"
              className="flex items-center gap-2 bg-[#ffabdd] text-[#1a1a1a] font-bold px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:bg-[#c4658f] hover:text-white transition-all duration-200 active:scale-95 text-sm"
              style={{ boxShadow: '0 6px 40px rgba(255,171,221,0.4)' }}
            >
              <CalendarCheck size={16} />
              Book Your Appointment →
            </Link>
            <a
              href="#gallery"
              className="flex items-center gap-2 border border-white/30 text-white font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:border-[#ffabdd]/60 hover:text-[#ffabdd] transition-all text-sm backdrop-blur-sm"
            >
              View Our Work
            </a>
          </div>
        </div>
      </section>

      {/* ── Feature Strip ── */}
      <section className="bg-[#0d0d0d] border-y border-[#ffabdd]/10 py-6">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-0">
            {[
              { icon: <Crown size={22} className="text-[#ffabdd]" />, label: 'Quality Workmanship' },
              { icon: <Gem size={22} className="text-[#ffabdd]" />, label: 'Professional Service' },
              { icon: <CalendarCheck size={22} className="text-[#ffabdd]" />, label: 'Easy Online Booking' },
              { icon: <ShieldCheck size={22} className="text-[#ffabdd]" />, label: 'Clean & Comfortable Studio' },
              { icon: <Heart size={22} className="text-[#ffabdd]" />, label: 'Client Focused' },
            ].map(({ icon, label }, i) => (
              <div key={label} className={`relative flex flex-col items-center gap-2 text-center px-4${i === 4 ? ' col-span-2 sm:col-span-1' : ''}`}>
                {/* Divider between items (desktop) */}
                {i > 0 && (
                  <div className="hidden lg:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-8 bg-[#ffabdd]/15" />
                )}
                {icon}
                <p className="text-white/70 text-xs font-medium leading-tight tracking-wide uppercase">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact CTA ── */}
      <section className="bg-[#0a0a0a] border-y border-[#ffabdd]/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
          <p className="text-white/40 text-xs tracking-widest uppercase">Text or Call</p>
          <a href="tel:+17372572749"
            className="flex items-center gap-2 font-cormorant text-2xl font-semibold text-white/90 hover:text-[#ffabdd] transition-colors"
            style={{ letterSpacing: '0.04em' }}>
            (737) 257-<span className="text-[#ffabdd] font-bold">BRIZ</span>
          </a>
          <div className="hidden sm:block h-4 w-px bg-[#ffabdd]/20" />
          <div className="flex gap-3">
            <a href="tel:+17372572749"
              className="px-5 py-2 rounded-full border border-[#ffabdd]/30 text-[#ffabdd]/80 text-sm font-medium hover:border-[#ffabdd] hover:text-[#ffabdd] transition-all">
              Call
            </a>
            <a href="sms:+17372572749"
              className="px-5 py-2 rounded-full bg-[#ffabdd]/10 text-[#ffabdd]/80 text-sm font-medium hover:bg-[#ffabdd]/20 hover:text-[#ffabdd] transition-all">
              Text
            </a>
          </div>
        </div>
      </section>

      {/* ── Service Categories ── */}
      <section id="services" className="bg-[#0f0f0f] py-20 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-cormorant italic text-[#ffabdd] text-5xl lg:text-6xl font-semibold mb-2"
              style={{ textShadow: '0 0 40px rgba(255,171,221,0.3)' }}>
              Our Services
            </h2>
            <div className="flex items-center justify-center gap-3 mt-2">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#ffabdd]/40" />
              <span className="text-[#ffabdd]/50 text-xs tracking-widest uppercase">Pflugerville, TX</span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#ffabdd]/40" />
            </div>
          </div>

          {/* Category cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
            {SERVICE_CATEGORIES.map(({ label, sub, href, gradient, accent, glow }) => (
              <Link
                key={label}
                href={href}
                className="group relative rounded-2xl overflow-hidden aspect-[3/4] flex flex-col items-center justify-center cursor-pointer"
                style={{ background: gradient, boxShadow: `0 0 40px ${glow}, 0 4px 20px rgba(0,0,0,0.6)` }}
              >
                {/* Radial glow center */}
                <div className="absolute inset-0 opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `radial-gradient(ellipse at 50% 40%, ${accent} 0%, transparent 65%)` }} />
                {/* Corner shimmer lines */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ffabdd]/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ffabdd]/20 to-transparent" />
                {/* Border glow */}
                <div className="absolute inset-0 rounded-2xl border border-[#ffabdd]/15 group-hover:border-[#ffabdd]/50 transition-all duration-300" />

                {/* Content */}
                <div className="relative text-center px-4">
                  <p className="font-cormorant italic text-white font-semibold leading-tight mb-1"
                    style={{ fontSize: 'clamp(1.4rem, 4vw, 2rem)', textShadow: '0 2px 20px rgba(0,0,0,0.6)' }}>
                    {label}
                  </p>
                  <p className="text-white/40 text-[10px] tracking-widest uppercase leading-relaxed hidden sm:block">{sub}</p>
                </div>

                {/* Book Now */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                  <span className="text-[#ffabdd]/70 text-xs font-semibold group-hover:text-[#ffabdd] transition-colors tracking-wide">
                    Book Now →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* Featured services from DB */}
          {services.length > 0 && (
            <div>
              <h3 className="text-white/40 text-xs uppercase tracking-widest text-center mb-6">Featured Services</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {services.slice(0, 6).map((svc: { id: string; name: string; description: string | null; base_price: number | null; duration_minutes: number; hair_included: boolean }) => (
                  <div key={svc.id}
                    className="bg-[#141414] border border-white/6 rounded-2xl p-5 flex items-center justify-between hover:border-[#ffabdd]/30 transition-all group">
                    <div className="flex-1 mr-4">
                      <p className="text-white font-semibold text-sm mb-0.5">{svc.name}</p>
                      <div className="flex items-center gap-2 text-white/30 text-xs">
                        <Clock size={9} />
                        <span>
                          {svc.duration_minutes < 60
                            ? `${svc.duration_minutes}m`
                            : `${Math.floor(svc.duration_minutes / 60)}–${Math.floor(svc.duration_minutes / 60) + 1}h`}
                        </span>
                        {svc.hair_included && <span>· Hair incl.</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0">
                      {svc.base_price ? (
                        <span className="text-[#ffabdd] font-bold text-lg">${svc.base_price}</span>
                      ) : (
                        <span className="text-white/30 text-xs">Consult</span>
                      )}
                      <Link href={`/book?service=${svc.id}`}
                        className="text-xs font-bold px-3 py-1.5 rounded-full bg-[#ffabdd]/10 text-[#ffabdd] border border-[#ffabdd]/20 hover:bg-[#ffabdd] hover:text-[#1a1a1a] transition-all">
                        Book
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-8">
                <Link href="/book"
                  className="inline-flex items-center gap-2 border border-[#ffabdd]/30 text-[#ffabdd] font-semibold text-sm px-7 py-3 rounded-full hover:bg-[#ffabdd]/10 hover:border-[#ffabdd]/60 transition-all">
                  View All Services →
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── About ── */}
      <section id="about" className="bg-[#0a0a0a] py-20 scroll-mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-cormorant text-4xl lg:text-5xl font-semibold text-white mb-6 leading-tight">Your Hair, Your Crown</h2>
          <div className="h-px max-w-xs mx-auto bg-gradient-to-r from-transparent via-[#ffabdd]/40 to-transparent mb-8" />
          <p className="text-white/55 leading-relaxed text-base mb-8 max-w-2xl mx-auto">{bio}</p>
          <div className="flex flex-wrap gap-2 justify-center">
            {['Braids', 'Wigs', 'Quick Weaves', 'Knotless', 'Goddess Locs', 'Boho Braids', '+ more'].map((tag) => (
              <span key={tag}
                className="px-3.5 py-1.5 rounded-full text-sm border border-[#ffabdd]/20 text-[#ffabdd]/70 bg-[#ffabdd]/5 hover:border-[#ffabdd]/50 hover:text-[#ffabdd] transition-colors">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section id="gallery" className="bg-[#0f0f0f] py-20 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="font-cormorant italic text-4xl lg:text-5xl font-semibold text-white leading-tight mb-1">
              Fresh Out The Chair
            </h2>
            <div className="flex items-center justify-center gap-3 mt-2">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#ffabdd]/40" />
              <span className="text-[#ffabdd]/50 text-xs tracking-widest uppercase">Latest styles</span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#ffabdd]/40" />
            </div>
          </div>
          {visiblePhotos.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-6">
              {visiblePhotos.map((photo: { id: string; storage_path: string; caption: string | null }) => (
                <div key={photo.id}
                  className="relative aspect-square rounded-xl overflow-hidden bg-[#1a1a1a] group"
                  style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.4)' }}>
                  <Image
                    src={photoUrl(photo.storage_path)}
                    alt={photo.caption || 'Brizee Bri style'}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#ffabdd]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-0 rounded-xl border border-[#ffabdd]/0 group-hover:border-[#ffabdd]/30 transition-all duration-300" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="aspect-square rounded-xl bg-[#1a1a1a] animate-pulse" />
              ))}
            </div>
          )}
          <div className="text-center">
            <a
              href={`https://instagram.com/${instagram.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#141414] border border-white/8 rounded-full px-6 py-3 hover:border-[#ffabdd]/40 transition-all group"
            >
              <Instagram size={16} className="text-[#ffabdd]" />
              <span className="text-sm text-white/60 group-hover:text-white transition-colors">Follow {instagram} for more</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── Policies ── */}
      {policies.length > 0 && (
        <section id="policies" className="bg-[#0a0a0a] py-20 scroll-mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="font-cormorant text-4xl lg:text-5xl font-semibold text-white leading-tight">Booking Policies</h2>
              <div className="flex items-center justify-center gap-3 mt-3">
                <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#ffabdd]/30" />
                <span className="text-[#ffabdd]/40 text-xs tracking-widest uppercase">Good to Know</span>
                <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#ffabdd]/30" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {policies.map((policy: { id: string; icon: string; title: string; body: string }) => (
                <div key={policy.id}
                  className="bg-[#141414] border border-white/6 rounded-2xl p-6 hover:border-[#ffabdd]/20 transition-all"
                  style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
                  <p className="text-2xl mb-4">{policy.icon}</p>
                  <p className="font-semibold text-sm text-white mb-2">{policy.title}</p>
                  <p className="text-white/45 text-xs leading-relaxed">{policy.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA Bar ── */}
      <section className="relative py-16 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, #1a0a14 0%, #0f0f0f 40%, #1a0a14 100%)' }} />
        <div className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(255,171,221,0.08) 0%, transparent 60%)' }} />
        {/* Pink border lines */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ffabdd]/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#ffabdd]/40 to-transparent" />

        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <CalendarCheck size={20} className="text-[#ffabdd]" />
            <p className="text-white/60 text-sm uppercase tracking-widest font-semibold">Ready for your next look?</p>
          </div>
          <h2 className="font-cormorant text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Your Appointment is <span className="text-[#ffabdd]">Waiting.</span>
          </h2>
          <Link
            href="/book"
            className="inline-flex items-center gap-2 bg-[#ffabdd] text-[#1a1a1a] font-bold px-10 py-4 rounded-full hover:bg-[#c4658f] hover:text-white transition-all duration-200 text-sm"
            style={{ boxShadow: '0 8px 50px rgba(255,171,221,0.35)' }}
          >
            <CalendarCheck size={16} />
            Book Your Appointment →
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#080808] border-t border-white/5 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
            {/* Brand */}
            <div>
              <div className="mb-4">
                <Image src="/logo.png" alt="Brizee Bri Luxe Hair Studio" width={140} height={56}
                  className="h-14 w-auto object-contain" />
              </div>
              <p className="font-cormorant italic text-[#ffabdd]/70 text-sm mb-1">Luxury Hair. Flawless Finish.</p>
              <div className="flex items-center gap-1.5 text-white/35 text-xs mb-1.5">
                <MapPin size={10} className="text-[#ffabdd]/50" />
                <span>{location} · By Appointment Only</span>
              </div>
              <div className="flex items-center gap-1.5 text-white/35 text-xs mb-4">
                <Phone size={10} className="text-[#ffabdd]/50" />
                <a href="tel:+17372572749" className="hover:text-[#ffabdd] transition-colors">
                  (737) 257-<span className="text-[#ffabdd]/70 font-semibold">BRIZ</span>
                </a>
              </div>
              <div className="flex gap-2">
                {[
                  { href: `https://instagram.com/${instagram.replace('@', '')}`, icon: <Instagram size={14} /> },
                  { href: `https://facebook.com/${facebook.replace('@', '')}`, icon: <Facebook size={14} /> },
                ].map(({ href, icon }, i) => (
                  <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full bg-white/4 border border-white/8 flex items-center justify-center hover:border-[#ffabdd]/40 hover:bg-[#ffabdd]/10 transition-all text-white/50 hover:text-[#ffabdd]">
                    {icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#ffabdd]/40 mb-4 font-semibold">Quick Links</p>
              <div className="space-y-3">
                {[
                  { label: 'Book an Appointment', href: '/book' },
                  { label: 'Services', href: '#services' },
                  { label: 'Gallery', href: '#gallery' },
                  { label: 'About', href: '#about' },
                ].map(({ label, href }) => (
                  <div key={label}>
                    <a href={href} className="text-sm text-white/40 hover:text-[#ffabdd] transition-colors">{label}</a>
                  </div>
                ))}
              </div>
            </div>

            {/* Policies */}
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#ffabdd]/40 mb-4 font-semibold">Policies</p>
              <div className="space-y-3">
                {[
                  { label: 'Booking Policy', href: '#policies' },
                  { label: 'Cancellation Policy', href: '#policies' },
                  { label: 'Privacy Policy', href: '/privacy' },
                  { label: 'Terms & Conditions', href: '/terms' },
                ].map(({ label, href }) => (
                  <div key={label}>
                    <a href={href} className="text-sm text-white/40 hover:text-[#ffabdd] transition-colors">{label}</a>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <p className="text-[10px] uppercase tracking-widest text-[#ffabdd]/40 mb-4 font-semibold">Stay Connected</p>
              <a href="tel:+17372572749"
                className="flex items-center gap-2 text-white/50 hover:text-[#ffabdd] transition-colors mb-4 group">
                <Phone size={13} className="text-[#ffabdd]/50 group-hover:text-[#ffabdd]" />
                <span className="text-sm">(737) 257-<span className="text-[#ffabdd]/80 font-semibold">BRIZ</span></span>
              </a>
              <p className="text-sm text-white/40 mb-5 leading-relaxed">Follow us on social and never miss a new style drop.</p>
              <Link href="/book"
                className="inline-block bg-[#ffabdd] text-[#1a1a1a] font-bold text-sm px-6 py-3 rounded-full hover:bg-[#c4658f] hover:text-white transition-all">
                Book Now
              </Link>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-white/15 text-xs">© {new Date().getFullYear()} Brizee Bri Luxe Hair Studio. All rights reserved.</p>
            <div className="flex items-center gap-5 text-xs text-white/20">
              <Link href="/privacy" className="hover:text-white/50 transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-white/50 transition-colors">Terms</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 px-4 py-3 bg-[#080808]/95 backdrop-blur-md border-t border-white/5">
        <Link
          href="/book"
          className="flex items-center justify-center gap-2 w-full bg-[#ffabdd] text-[#1a1a1a] font-bold py-3.5 rounded-full hover:bg-[#c4658f] hover:text-white transition-all duration-200 active:scale-95 text-sm"
          style={{ boxShadow: '0 4px 30px rgba(255,171,221,0.35)' }}
        >
          <CalendarCheck size={16} />
          Book Your Appointment
        </Link>
      </div>

      {/* Scroll reveal */}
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
