import React from 'react'
import { BatteryFull, Signal, Wifi } from 'lucide-react'
import { cn } from '@/lib/utils'

/**
 * CSS-only Android phone frame (punch-hole camera, right-side buttons).
 * The app screenshots come without a status bar, so we draw one and paint it
 * with the top pixel row of `statusSrc` (hugely stretched background) so it
 * blends into whichever screen is showing.
 */
export const Phone = ({
  statusSrc,
  className,
  children
}: {
  statusSrc: string
  className?: string
  children: React.ReactNode
}) => (
  <div
    className={cn(
      'relative w-[250px] sm:w-[290px] shrink-0 rounded-[2.6rem] p-[7px] bg-gradient-to-b from-[#30333d] via-[#17191f] to-[#0c0d11] shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_40px_80px_-20px_rgba(0,0,0,0.9),0_0_90px_-20px_rgba(76, 141, 255,0.35)]',
      className
    )}
  >
    <span aria-hidden className="absolute -right-[3px] top-[20%] h-10 w-[3px] rounded-r-sm bg-[#262931]" />
    <span aria-hidden className="absolute -right-[3px] top-[30%] h-20 w-[3px] rounded-r-sm bg-[#262931]" />
    <div
      className="relative flex flex-col overflow-hidden rounded-[2.15rem] bg-black"
      style={{ aspectRatio: '757 / 1664' }}
    >
      <div
        className="relative z-10 flex shrink-0 items-center justify-between px-6 text-[10px] font-medium text-white/80"
        style={{
          aspectRatio: '757 / 64',
          backgroundImage: `url(${statusSrc})`,
          backgroundSize: '100% 20000%',
          backgroundPosition: 'top'
        }}
      >
        <span>9:41</span>
        <span
          aria-hidden
          className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black ring-1 ring-white/10"
        />
        <span className="flex items-center gap-1" aria-hidden>
          <Signal className="h-2.5 w-2.5" />
          <Wifi className="h-2.5 w-2.5" />
          <BatteryFull className="h-3 w-3" />
        </span>
      </div>
      <div className="relative flex-1 overflow-hidden">{children}</div>
      {/* glass reflection */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white/[0.05]"
      />
    </div>
  </div>
)

export const Screen = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <img
    src={src}
    alt={alt}
    draggable={false}
    className={cn('absolute inset-0 h-full w-full object-cover object-top', className)}
  />
)
