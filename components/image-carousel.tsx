"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface ImageObject {
  src: string
  zoom?: boolean
}

interface ImageCarouselProps {
  images: (string | ImageObject)[]
  alt: string
  autoPlay?: boolean
  autoPlayInterval?: number
  fullScreen?: boolean
}

export default function ImageCarousel({
  images,
  alt,
  autoPlay = false,
  autoPlayInterval = 5000,
  fullScreen = false
}: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? images.length - 1 : prevIndex - 1))
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1))
  }

  useEffect(() => {
    if (autoPlay && images.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex === images.length - 1 ? 0 : prevIndex + 1))
      }, autoPlayInterval)

      return () => clearInterval(interval)
    }
  }, [autoPlay, autoPlayInterval, images.length])

  if (images.length === 0) return null

  const currentImage = images[currentIndex]
  const imageUrl = typeof currentImage === 'string' ? currentImage : currentImage.src
  const shouldZoom = typeof currentImage !== 'string' && currentImage.zoom

  return (
    <div className={`relative group ${fullScreen ? 'w-full h-full overflow-hidden' : 'w-full max-w-md mx-auto'}`}>
      <div className={`${fullScreen ? 'w-full h-full relative' : 'aspect-square overflow-hidden rounded-lg shadow-lg bg-gray-50'}`}>
        <img
          src={imageUrl || "/placeholder.svg"}
          alt={`${alt} - Imagen ${currentIndex + 1}`}
          className={`${fullScreen ? 'absolute inset-0' : ''}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            transform: shouldZoom ? "scale(1.2)" : "scale(1)",
            transition: "transform 0.3s ease-in-out",
            ...(fullScreen ? { maxWidth: '100%', maxHeight: '100%' } : {})
          }}
        />
      </div>

      {images.length > 1 && (
        <>
          <Button
            variant="outline"
            size="icon"
            className={`absolute left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/20 backdrop-blur-sm border-white/30 hover:bg-white/30 ${fullScreen ? 'z-30' : ''}`}
            onClick={goToPrevious}
          >
            <ChevronLeft className="h-4 w-4 text-white" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className={`absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/20 backdrop-blur-sm border-white/30 hover:bg-white/30 ${fullScreen ? 'z-30' : ''}`}
            onClick={goToNext}
          >
            <ChevronRight className="h-4 w-4 text-white" />
          </Button>

          <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 ${fullScreen ? 'z-30' : ''}`}>
            {images.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? "bg-white" : "bg-white/50"
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
