'use client'

import { useEffect, useRef } from 'react'
import { useIsomorphicLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { RodadasGallery } from '@/components/ui/RodadasGallery'
import type { RodadaImage } from '@/lib/getRodadasImages'

interface Props {
  images: RodadaImage[]
}

export function CommunityGallery({ images }: Props) {
  const sectionRef        = useRef<HTMLElement>(null)
  const eyebrowRef        = useRef<HTMLParagraphElement>(null)
  const headingRef        = useRef<HTMLHeadingElement>(null)
  const videoContainerRef = useRef<HTMLDivElement>(null)

  useIsomorphicLayoutEffect(() => {
    gsap.set([eyebrowRef.current, headingRef.current], { opacity: 0, y: 24 })
    gsap.set(videoContainerRef.current, { opacity: 0, scale: 0.96 })
  }, [])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.to([eyebrowRef.current, headingRef.current], {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current, start: 'top 80%',
          toggleActions: 'play reverse play reverse',
        },
      })

      gsap.to(videoContainerRef.current, {
        opacity: 1, scale: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: {
          trigger: videoContainerRef.current, start: 'top 80%',
          toggleActions: 'play reverse play reverse',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      style={{ padding: 'var(--space-9) 0', background: 'var(--surface-raised)' }}
    >
      <div style={{ maxWidth: 'var(--container)', margin: '0 auto', padding: '0 var(--gutter)' }}>

        <p
          ref={eyebrowRef}
          className="rp-eyebrow"
          style={{ marginBottom: 'var(--space-4)', textAlign: 'center' }}
        >
          Rodadas de la comunidad
        </p>

        <h2
          ref={headingRef}
          style={{ textAlign: 'center', marginBottom: 'var(--space-7)' }}
        >
          El camino en imágenes
        </h2>

        <div
          ref={videoContainerRef}
          style={{
            maxWidth:     '900px',
            margin:       '0 auto',
            borderRadius: 'var(--radius-xl)',
            overflow:     'hidden',
            boxShadow:    'var(--shadow-xl)',
            marginBottom: 'var(--space-8)',
            willChange:   'transform, opacity',
          }}
        >
          <video
            src="/videos/Video_Riderpath.mp4"
            autoPlay
            muted
            loop
            playsInline
            controls={false}
            controlsList="nodownload"
            style={{
              width:      '100%',
              display:    'block',
              aspectRatio: '16/9',
              objectFit:  'cover',
            }}
          />
        </div>

        <RodadasGallery images={images} />

      </div>
    </section>
  )
}
