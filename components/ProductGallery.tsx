'use client'

import { useState } from 'react'
import type { CosmicImage } from '@/types'

interface ProductGalleryProps {
  mainImage?: CosmicImage
  gallery?: CosmicImage[]
  alt: string
}

export default function ProductGallery({ mainImage, gallery, alt }: ProductGalleryProps) {
  const images: CosmicImage[] = []
  if (mainImage) images.push(mainImage)
  if (gallery && gallery.length > 0) images.push(...gallery)

  const [activeIndex, setActiveIndex] = useState(0)

  if (images.length === 0) {
    return (
      <div className="aspect-square rounded-2xl bg-herb-50 flex items-center justify-center text-7xl">
        🌿
      </div>
    )
  }

  const activeImage = images[activeIndex]

  return (
    <div className="flex flex-col gap-3">
      <div className="aspect-square rounded-2xl overflow-hidden bg-herb-50">
        {activeImage && (
          <img
            src={`${activeImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
            alt={alt}
            width={600}
            height={600}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2">
          {images.map((img, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                index === activeIndex ? 'border-herb-500' : 'border-transparent'
              }`}
            >
              <img
                src={`${img.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                alt={`${alt} ${index + 1}`}
                width={100}
                height={100}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}