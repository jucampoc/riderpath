'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Music2 } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useIsomorphicLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect'

type IconProps = { size?: number; color?: string; style?: React.CSSProperties }

// lucide-react no longer ships brand/logo icons (Facebook, Instagram, etc.) —
// these are drawn inline in the same stroke style as the rest of the icon set.
function FacebookIcon({ size = 24, color = 'currentColor', style }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

function InstagramIcon({ size = 24, color = 'currentColor', style }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={style}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

const PLATFORMS: {
  name:   string
  Icon:   React.ComponentType<IconProps>
  handle: string
  stat:   string
  href:   string
}[] = [
  {
    name:   'FACEBOOK',
    Icon:   FacebookIcon,
    handle: '/Riderpath',
    stat:   '+11K seguidores',
    href:   'https://www.facebook.com/Riderpath?mibextid=ZbWKwL',
  },
  {
    name:   'INSTAGRAM',
    Icon:   InstagramIcon,
    handle: '@riderpath',
    stat:   '+5K seguidores',
    href:   'https://www.instagram.com/riderpath',
  },
  {
    name:   'TIKTOK',
    Icon:   Music2,
    handle: '@riderpathmx',
    stat:   '+1K seguidores · +7K me gusta',
    href:   'https://www.tiktok.com/@riderpathmx?_t=8bGBMhjiKdq&_r=1',
  },
]

function SocialCard({ name, Icon, handle, stat, href }: (typeof PLATFORMS)[number]) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display:        'flex',
        flexDirection:  'column',
        alignItems:     'center',
        background:     'linear-gradient(135deg, #1a1a1a 0%, #000000 100%)',
        border:         '1px solid rgba(255,255,255,0.15)',
        borderRadius:   'var(--radius-lg)',
        padding:        'var(--space-6)',
        boxShadow:      '0 8px 32px rgba(0,0,0,0.4)',
        color:          'var(--rp-white)',
        textDecoration: 'none',
        transition:     'background var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out)',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget as HTMLAnchorElement
        el.style.background = 'linear-gradient(135deg, #2a2a2a 0%, #111111 100%)'
        el.style.transform  = 'translateY(-4px)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget as HTMLAnchorElement
        el.style.background = 'linear-gradient(135deg, #1a1a1a 0%, #000000 100%)'
        el.style.transform  = 'translateY(0)'
      }}
    >
      <Icon
        size={40}
        color="#ffffff"
        style={{ marginBottom: 'var(--space-3)' }}
        aria-hidden="true"
      />

      <div style={{ textAlign: 'center' }}>
        <p
          style={{
            fontFamily:    'var(--font-display)',
            fontSize:      'var(--fs-h4)',
            fontWeight:    'var(--fw-bold)',
            letterSpacing: 'var(--tracking-wide)',
            textTransform: 'uppercase',
            color:         'var(--rp-white)',
            margin:        '0 0 var(--space-1)',
            lineHeight:    1,
          }}
        >
          {name}
        </p>
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize:   'var(--fs-xs)',
            color:      'rgba(255,255,255,0.65)',
            margin:     0,
          }}
        >
          {handle}
        </p>
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize:   'var(--fs-xs)',
            color:      'rgba(255,255,255,0.6)',
            marginTop:  'var(--space-2)',
            marginBottom: 0,
          }}
        >
          {stat}
        </p>
      </div>
    </Link>
  )
}

export function CommunityJoin() {
  const sectionRef       = useRef<HTMLElement>(null)
  const eyebrowRef       = useRef<HTMLParagraphElement>(null)
  const headingRef       = useRef<HTMLHeadingElement>(null)
  const subtitleRef      = useRef<HTMLParagraphElement>(null)
  const cardsContainerRef = useRef<HTMLDivElement>(null)
  const cardRefs         = useRef<(HTMLDivElement | null)[]>([])

  // Hide animated elements before first paint to prevent FOUC
  useIsomorphicLayoutEffect(() => {
    gsap.set([eyebrowRef.current, headingRef.current, subtitleRef.current], { opacity: 0, y: 30 })
    cardRefs.current.forEach((el) => { if (el) gsap.set(el, { opacity: 0, scale: 0.88, y: 20 }) })
  }, [])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {

      // — Heading group: eyebrow, H2, subtitle fade-up with stagger —
      gsap.to([eyebrowRef.current, headingRef.current, subtitleRef.current], {
        opacity:  1,
        y:        0,
        duration: 0.7,
        ease:     'power3.out',
        stagger:  0.15,
        scrollTrigger: {
          trigger:       sectionRef.current,
          start:         'top 85%',
          toggleActions: 'play none none reset',
        },
      })

      // — Social cards: scale + fade + rise with stagger —
      gsap.to(cardRefs.current, {
        opacity:  1,
        scale:    1,
        y:        0,
        duration: 0.6,
        ease:     'back.out(1.4)',
        stagger:  0.15,
        scrollTrigger: {
          trigger:       cardsContainerRef.current,
          start:         'top 85%',
          toggleActions: 'play none none reset',
        },
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="join"
      style={{
        padding:    'var(--space-10) var(--gutter)',
        background: 'var(--rp-red)',
        textAlign:  'center',
        position:   'relative',
        overflow:   'hidden',
      }}
    >
      {/* Subtle diagonal texture */}
      <div
        aria-hidden="true"
        style={{
          position:        'absolute',
          inset:           0,
          backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 1px, transparent 1px 24px)',
          pointerEvents:   'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          maxWidth: 'var(--container)',
          margin:   '0 auto',
        }}
      >
        {/* Header */}
        <p
          ref={eyebrowRef}
          className="rp-eyebrow"
          style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 'var(--space-4)' }}
        >
          Sé parte de Riderpath®
        </p>

        <h2
          ref={headingRef}
          style={{
            color:        'var(--rp-white)',
            marginBottom: 'var(--space-5)',
          }}
        >
          Únete desde tu red favorita
        </h2>

        <p
          ref={subtitleRef}
          style={{
            fontSize:   'var(--fs-lead)',
            color:      'rgba(255,255,255,0.85)',
            maxWidth:   '52ch',
            margin:     '0 auto var(--space-9)',
            lineHeight: 'var(--lh-body)',
          }}
        >
          Síguenos, comparte tu rodada y conecta con nuestra comunidad de motociclistas con autenticidad.
        </p>

        {/* Social cards — 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <div
          ref={cardsContainerRef}
          className="community-join-grid"
          style={{ gap: 'var(--space-4)', willChange: 'transform, opacity' }}
        >
          {PLATFORMS.map((platform, i) => (
            <div
              key={platform.name}
              ref={(el) => { cardRefs.current[i] = el }}
              style={{ display: 'grid' }}
            >
              <SocialCard {...platform} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
