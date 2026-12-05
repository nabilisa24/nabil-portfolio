import { useState } from 'react'
import { ui, type ImageAsset } from '../data/content'
import { Leaf } from './Leaf'

interface ImageFrameProps {
  image: ImageAsset
  /** Background colour used behind screenshots and while loading. */
  tone?: 'tan' | 'sage' | 'cream'
  /** Arched top edge for the Home portrait. */
  arch?: boolean
  showCaption?: boolean
  className?: string
}

const tones = {
  tan: 'bg-tan',
  sage: 'bg-sage',
  cream: 'bg-cream',
}

/** Shows the image, or a neat placeholder when the file is missing. */
export function ImageFrame({
  image,
  tone = 'cream',
  arch = false,
  showCaption = true,
  className = '',
}: ImageFrameProps) {
  const [failed, setFailed] = useState(false)

  return (
    <figure>
      <div
        className={`relative overflow-hidden ${tones[tone]} ${arch ? 'rounded-t-[999px]' : ''} ${className}`}
      >
        {failed ? (
          <div className="flex h-full min-h-40 w-full flex-col items-center justify-center gap-2 p-6 text-center">
            <Leaf className="h-7 w-7 text-ink/40" />
            <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-ink">
              {ui.imageSlot}
            </p>
            <p className="max-w-[16rem] text-[11px] leading-4 text-ink">
              {image.alt}
            </p>
          </div>
        ) : (
          <img
            src={image.src}
            alt={image.alt}
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover ${
              image.position === 'top' ? 'object-top' : 'object-center'
            }`}
          />
        )}
      </div>
      {showCaption && image.caption && (
        <figcaption className="mt-3 text-[10px] uppercase tracking-[0.22em] text-brown">
          {image.caption}
        </figcaption>
      )}
    </figure>
  )
}
