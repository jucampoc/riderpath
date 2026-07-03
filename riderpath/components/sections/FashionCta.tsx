'use client'

import { useEffect, useRef } from 'react'
import { useIsomorphicLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function FashionCta() {
  const sectionRef  = useRef<HTMLElement>(null)
  const headingRef  = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef  = useRef<HTMLDivElement>(null)

  useIsomorphicLayoutEffect(() => {
    gsap.set([headingRef.current, subtitleRef.current, buttonsRef.current], { opacity: 0, y: 28 })
  }, [])

  const handleEmailClick = () => {
    const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
    if (isMobile) {
      window.location.href = 'mailto:riderpath.app@gmail.com?subject=Quiero%20un%20Jersey%20Riderpath'
    } else {
      window.open('https://mail.google.com/mail/?view=cm&to=riderpath.app@gmail.com&su=Quiero%20un%20Jersey%20Riderpath', '_blank')
    }
  }

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.to([headingRef.current, subtitleRef.current, buttonsRef.current], {
        opacity:  1,
        y:        0,
        duration: 0.8,
        ease:     'power3.out',
        stagger:  0.15,
        scrollTrigger: {
          trigger:       sectionRef.current,
          start:         'top 85%',
          toggleActions: 'play reverse play reverse',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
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
          maxWidth: 'var(--container-prose)',
          margin:   '0 auto',
        }}
      >
        <h2
          ref={headingRef}
          style={{
            color:        'var(--rp-white)',
            marginBottom: 'var(--space-5)',
          }}
        >
          ¡TU JERSEY TE ESTÁ ESPERANDO!
        </h2>

        <p
          ref={subtitleRef}
          style={{
            fontSize:   'var(--fs-lead)',
            color:      'rgba(255,255,255,0.88)',
            maxWidth:   '44ch',
            margin:     '0 auto var(--space-8)',
            lineHeight: 'var(--lh-body)',
          }}
        >
          Cada prenda es única - fabricada con propósito y diseñada para riders como tú. No dejes pasar la oportunidad.  
        </p>

        <div
          ref={buttonsRef}
          style={{
            display:        'flex',
            gap:            'var(--space-4)',
            flexWrap:       'wrap',
            justifyContent: 'center',
            alignItems:     'center',
            marginTop:      'var(--space-6)',
          }}
        >
          <button
            type="button"
            onClick={handleEmailClick}
            style={{
              display:        'inline-flex',
              flexDirection:  'column',
              alignItems:     'center',
              justifyContent: 'center',
              height:         '52px',
              padding:        '0 var(--space-6)',
              background:     '#000000',
              color:          '#ffffff',
              borderRadius:   'var(--radius-pill)',
              boxShadow:      '0 4px 14px rgba(0,0,0,0.4)',
              transition:     'background var(--dur-base) var(--ease-out)',
              textDecoration: 'none',
              border:         'none',
              cursor:         'pointer',
              appearance:     'none',
              font:           'inherit',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#1a1a1a' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#000000' }}
          >
            <span
              style={{
                fontFamily:    'var(--font-display)',
                fontWeight:    'var(--fw-bold)',
                fontSize:      'var(--fs-sm)',
                letterSpacing: 'var(--tracking-wide)',
                textTransform: 'uppercase',
                lineHeight:    1.1,
              }}
            >
              Escríbenos y pide el tuyo
            </span>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize:   'var(--fs-xs)',
                opacity:    0.75,
                lineHeight: 1.1,
                marginTop:  2,
              }}
            >
              riderpath.app@gmail.com
            </span>
          </button>

          <Link
            href="https://www.instagram.com/riderpath"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display:        'inline-flex',
              flexDirection:  'column',
              alignItems:     'center',
              justifyContent: 'center',
              height:         '52px',
              padding:        '0 var(--space-6)',
              background:     '#ffffff',
              color:          '#000000',
              border:         'none',
              borderRadius:   'var(--radius-pill)',
              boxShadow:      '0 4px 14px rgba(255,255,255,0.25)',
              transition:     'background var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#f0f0f0'
              e.currentTarget.style.boxShadow   = '0 4px 20px rgba(255,255,255,0.35)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#ffffff'
              e.currentTarget.style.boxShadow   = '0 4px 14px rgba(255,255,255,0.25)'
            }}
          >
            <span
              style={{
                fontFamily:    'var(--font-display)',
                fontWeight:    'var(--fw-bold)',
                fontSize:      'var(--fs-sm)',
                letterSpacing: 'var(--tracking-wide)',
                textTransform: 'uppercase',
                lineHeight:    1.1,
              }}
            >
              Descúbrelo en Instagram
            </span>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize:   'var(--fs-xs)',
                opacity:    0.75,
                lineHeight: 1.1,
                marginTop:  2,
              }}
            >
              @riderpath
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
