'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useIsomorphicLayoutEffect } from '@/hooks/useIsomorphicLayoutEffect'
import type { RodadaImage } from '@/lib/getRodadasImages'

interface RodadasGalleryProps {
  images: RodadaImage[]
}

const PAGE_SIZE = 6
const SWIPE_THRESHOLD = 50
const SLIDE_WIDTH_PCT = 76
const SLIDE_PEEK_PCT = (100 - SLIDE_WIDTH_PCT) / 2

export function RodadasGallery({ images }: RodadasGalleryProps) {
  const [currentPage, setCurrentPage] = useState<0 | 1>(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const touchStartXRef  = useRef<number | null>(null)
  const isSwitchingRef  = useRef(false)

  const sectionRef        = useRef<HTMLDivElement>(null)
  const desktopImageRefs  = useRef<(HTMLImageElement | null)[]>([])
  const carouselImageRefs = useRef<(HTMLImageElement | null)[]>([])

  const hasMore = images.length > PAGE_SIZE
  const visibleImages = currentPage === 0
    ? images.slice(0, PAGE_SIZE)
    : images.slice(PAGE_SIZE)

  const goToPrev = () => setActiveIndex((i) => Math.max(0, i - 1))
  const goToNext = () => setActiveIndex((i) => Math.min(images.length - 1, i + 1))

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartXRef.current
    touchStartXRef.current = null

    if (delta > SWIPE_THRESHOLD) goToPrev()
    else if (delta < -SWIPE_THRESHOLD) goToNext()
  }

  const handleTogglePage = () => {
    if (isSwitchingRef.current) return
    const next = currentPage === 0 ? 1 : 0
    const outgoing = desktopImageRefs.current.filter(Boolean) as HTMLImageElement[]

    if (outgoing.length === 0) {
      setCurrentPage(next)
      return
    }

    isSwitchingRef.current = true
    gsap.to(outgoing, {
      opacity:  0,
      duration: 0.3,
      onComplete: () => {
        isSwitchingRef.current = false
        setCurrentPage(next)
      },
    })
  }

  // Section-level scroll entrance — hide before paint, reveal on scroll into view
  useIsomorphicLayoutEffect(() => {
    gsap.set(sectionRef.current, { opacity: 0, y: 30 })
  }, [])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      gsap.to(sectionRef.current, {
        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current, start: 'top 80%',
          toggleActions: 'play reverse play reverse',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  // Desktop masonry — stagger fade-in on load and on every page switch
  useEffect(() => {
    const els = desktopImageRefs.current.filter(Boolean) as HTMLImageElement[]
    if (els.length === 0) return

    const tween = gsap.fromTo(
      els,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.08 }
    )

    return () => { tween.kill() }
  }, [currentPage])

  // Mobile carousel — subtle scale pop for the newly active image
  useEffect(() => {
    const el = carouselImageRefs.current[activeIndex]
    if (!el) return

    gsap.fromTo(el, { scale: 0.95 }, { scale: 1, duration: 0.3, ease: 'power2.out' })
  }, [activeIndex])

  const trackTransform = `translateX(calc(${SLIDE_PEEK_PCT}% - ${activeIndex} * (${SLIDE_WIDTH_PCT}% + var(--space-3))))`

  return (
    <div ref={sectionRef} style={{ willChange: 'transform, opacity' }}>
      <div className="rodadas-gallery-desktop">
        {visibleImages.map((image, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={image.src}
            ref={(el) => { desktopImageRefs.current[i] = el }}
            src={image.src}
            alt={image.caption}
            loading="lazy"
            className="rodadas-gallery-image"
            style={{ willChange: 'transform, opacity' }}
          />
        ))}
      </div>

      <div className="rodadas-gallery-mobile">
        {images.length > 0 && (
          <>
            <div
              className="rodadas-carousel-viewport"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div className="rodadas-carousel-track" style={{ transform: trackTransform }}>
                {images.map((image, i) => {
                  const isActive = i === activeIndex
                  return (
                    <div
                      key={image.src}
                      className="rodadas-carousel-slide"
                      style={{
                        transform: `scale(${isActive ? 1 : 0.85})`,
                        opacity:   isActive ? 1 : 0.4,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        ref={(el) => { carouselImageRefs.current[i] = el }}
                        src={image.src}
                        alt={image.caption}
                        loading="lazy"
                        className="rodadas-carousel-image"
                        style={{ willChange: 'transform, opacity' }}
                      />
                    </div>
                  )
                })}
              </div>

              <button
                type="button"
                aria-label="Foto anterior"
                onClick={goToPrev}
                disabled={activeIndex === 0}
                className="rodadas-carousel-arrow rodadas-carousel-arrow-left"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Foto siguiente"
                onClick={goToNext}
                disabled={activeIndex === images.length - 1}
                className="rodadas-carousel-arrow rodadas-carousel-arrow-right"
              >
                ›
              </button>
            </div>

            <p key={activeIndex} className="rodadas-carousel-caption">
              {images[activeIndex].caption}
            </p>
          </>
        )}
      </div>

      {hasMore && (
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 'var(--space-6)' }}>
          <button
            type="button"
            onClick={handleTogglePage}
            className="rodadas-gallery-button"
          >
            {currentPage === 0 ? 'Ver más fotos' : 'Volver'}
          </button>
        </div>
      )}
    </div>
  )
}
