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

export function RodadasGallery({ images }: RodadasGalleryProps) {
  const [currentPage, setCurrentPage] = useState<0 | 1>(0)
  const isSwitchingRef = useRef(false)

  const sectionRef = useRef<HTMLDivElement>(null)
  const desktopImageRefs = useRef<(HTMLImageElement | null)[]>([])

  const hasMore = images.length > PAGE_SIZE
  const visibleImages = currentPage === 0
    ? images.slice(0, PAGE_SIZE)
    : images.slice(PAGE_SIZE)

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
      opacity: 0,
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
        <RodadasMobileCarousel images={images} />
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

const SWIPE_THRESHOLD = 50
const SLIDE_WIDTH_RATIO = 0.7
const SLIDE_TRANSITION = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)'

function RodadasMobileCarousel({ images }: { images: RodadaImage[] }) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const touchStartXRef = useRef(0)
  const isDraggingRef = useRef(false)
  const dragOffsetRef = useRef(0)

  const [containerWidth, setContainerWidth] = useState(0)
  // Index into the cloned array: [last, ...images, first]. Starts on the real first image.
  const [currentSlide, setCurrentSlide] = useState(1)
  const [isAnimating, setIsAnimating] = useState(true)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)

  // Measure the viewport before paint so the first frame renders at the right width
  useIsomorphicLayoutEffect(() => {
    const el = viewportRef.current
    if (!el) return
    setContainerWidth(el.clientWidth)
  }, [])

  useEffect(() => {
    const el = viewportRef.current
    if (!el) return
    const observer = new ResizeObserver(() => setContainerWidth(el.clientWidth))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // After a silent (non-animated) index correction, restore the transition on the next frame
  useEffect(() => {
    if (isAnimating) return
    const id = requestAnimationFrame(() => setIsAnimating(true))
    return () => cancelAnimationFrame(id)
  }, [isAnimating])

  if (images.length === 0) return null

  if (images.length === 1) {
    return (
      <>
        <div className="rodadas-carousel-viewport">
          <div className="rodadas-carousel-slide" style={{ width: '70%', margin: '0 auto' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images[0].src} alt={images[0].caption} loading="lazy" className="rodadas-carousel-image" />
          </div>
        </div>
        <p className="rodadas-carousel-caption">{images[0].caption}</p>
      </>
    )
  }

  const clonedImages = [images[images.length - 1], ...images, images[0]]
  const lastIndex = clonedImages.length - 1 // clone of the first image
  const slideWidth = containerWidth * SLIDE_WIDTH_RATIO
  const gutter = (containerWidth - slideWidth) / 2
  const translateX = gutter - currentSlide * slideWidth + dragOffset
  const realIndex = ((currentSlide - 1) % images.length + images.length) % images.length

  const goToPrev = () => {
    if (currentSlide === 0) return
    setIsAnimating(true)
    setCurrentSlide((s) => s - 1)
  }

  const goToNext = () => {
    if (currentSlide === lastIndex) return
    setIsAnimating(true)
    setCurrentSlide((s) => s + 1)
  }

  const handleTransitionEnd = () => {
    if (currentSlide === 0) {
      setIsAnimating(false)
      setCurrentSlide(images.length)
    } else if (currentSlide === lastIndex) {
      setIsAnimating(false)
      setCurrentSlide(1)
    }
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX
    isDraggingRef.current = true
    setIsDragging(true)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current) return
    const offset = e.touches[0].clientX - touchStartXRef.current
    dragOffsetRef.current = offset
    setDragOffset(offset)
  }

  const handleTouchEnd = () => {
    if (!isDraggingRef.current) return
    isDraggingRef.current = false
    setIsDragging(false)
    const delta = dragOffsetRef.current
    dragOffsetRef.current = 0
    setDragOffset(0)

    if (delta > SWIPE_THRESHOLD) goToPrev()
    else if (delta < -SWIPE_THRESHOLD) goToNext()
  }

  return (
    <>
      <div
        ref={viewportRef}
        className="rodadas-carousel-viewport"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="rodadas-carousel-track"
          style={{
            transform: `translateX(${translateX}px)`,
            transition: isAnimating && !isDragging ? SLIDE_TRANSITION : 'none',
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {clonedImages.map((image, i) => {
            const distance = Math.abs(i - currentSlide)
            const isCenter = distance === 0
            const isAdjacent = distance === 1

            return (
              <div
                key={`${image.src}-${i}`}
                className="rodadas-carousel-slide"
                style={{
                  width: slideWidth,
                  opacity: isCenter ? 1 : isAdjacent ? 0.4 : 0.2,
                  transform: `scale(${isCenter ? 1 : isAdjacent ? 0.88 : 0.82})`,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.src}
                  alt={image.caption}
                  loading="lazy"
                  className="rodadas-carousel-image"
                />
              </div>
            )
          })}
        </div>

        <button
          type="button"
          aria-label="Foto anterior"
          onClick={goToPrev}
          className="rodadas-carousel-arrow rodadas-carousel-arrow-left"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Foto siguiente"
          onClick={goToNext}
          className="rodadas-carousel-arrow rodadas-carousel-arrow-right"
        >
          ›
        </button>
      </div>

      <p key={realIndex} className="rodadas-carousel-caption">
        {images[realIndex].caption}
      </p>
    </>
  )
}
