import { useState } from 'react'

export default function Shot({ src, caption }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Thumbnail */}
      <figure
        className="rounded-lg border border-white/10 bg-white/[.02] p-3 cursor-pointer hover:bg-white/[.05] transition"
        onClick={() => setOpen(true)}
      >
        <img
          src={src}
          alt={caption || ''}
          className="rounded-md object-cover"
        />
        {caption && (
          <figcaption className="mt-2 text-center text-[13px] text-neutral-300">
            {caption}
          </figcaption>
        )}
      </figure>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setOpen(false)}
        >
          <div className="relative max-w-6xl w-full">
            {/* Close button */}
            <button
              className="absolute -top-12 right-0 text-neutral-300 hover:text-white text-2xl"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>

            <img
              src={src}
              alt="zoomed"
              className="w-full h-auto rounded-md shadow-lg border border-neutral-700"
            />

            {caption && (
              <p className="mt-3 text-center text-[15px] text-neutral-200">
                {caption}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  )
}
