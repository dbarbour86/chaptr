import React from "react";
import Button from "./Button";
import Card from "./ui/Card";
import Icon from "./ui/Icon";

interface BookCardProps {
  title: string;
  author: string;
  recommendation: string;
  affiliateLink?: string;
  collection?: string;
  layout?: "horizontal" | "vertical";
  onDelete?: () => void;
  isAdmin?: boolean;
  coverUrl?: string;
}

export function BookCover({
  title,
  author,
  coverUrl,
  className = "",
}: {
  title: string;
  author: string;
  coverUrl?: string;
  className?: string;
}) {
  const normalizedTitle = title.toLowerCase().trim();

  // Render external cover image if provided
  if (coverUrl && coverUrl.startsWith("http")) {
    return (
      <div className={`aspect-[2/3] w-full rounded-xs shadow-md relative overflow-hidden flex flex-col justify-between border-l-[3.5px] border-l-black/35 bg-neutral-100 dark:bg-neutral-900 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={coverUrl}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover select-none"
        />
        <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none mix-blend-overlay" />
        <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-black/25 to-transparent pointer-events-none" />
        <div className="absolute inset-1.5 border border-white/10 pointer-events-none" />
      </div>
    );
  }

  // 1. RICK RUBIN - THE CREATIVE ACT
  if (normalizedTitle.includes("creative act")) {
    return (
      <div className={`aspect-[2/3] w-full rounded-xs shadow-md relative overflow-hidden flex flex-col justify-between p-4 bg-[#E7E2D6] text-[#1E1E1C] border border-[#D5CFB9] border-l-[3.5px] border-l-black/35 select-none ${className}`}>
        <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none mix-blend-overlay" />
        {/* Spine Crease */}
        <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-black/15 to-transparent pointer-events-none" />
        <div className="text-center font-sans tracking-[0.25em] text-[7px] font-semibold text-[#666155] uppercase mt-2">
          Rick Rubin
        </div>
        <div className="my-auto flex flex-col items-center justify-center relative py-4">
          {/* Central concentric circle and dot */}
          <div className="w-16 h-16 rounded-full border border-black/85 flex items-center justify-center relative">
            <div className="w-2.5 h-2.5 rounded-full bg-black/90" />
          </div>
        </div>
        <div className="text-center font-serif text-[10px] font-bold tracking-wide leading-tight uppercase mb-2">
          The Creative Act
          <span className="block text-[6px] font-sans font-medium tracking-normal lowercase text-[#666155] mt-0.5">
            a way of being
          </span>
        </div>
      </div>
    );
  }

  // 2. DAVID GOGGINS - CAN'T HURT ME
  if (normalizedTitle.includes("can't hurt me") || normalizedTitle.includes("cant hurt me")) {
    return (
      <div className={`aspect-[2/3] w-full rounded-xs shadow-md relative overflow-hidden flex flex-col justify-between bg-[#191512] text-[#F3EFE9] border border-l-[3.5px] border-l-black/35 select-none ${className}`}>
        <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none mix-blend-overlay" />
        {/* Spine Crease */}
        <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-black/25 to-transparent pointer-events-none" />
        
        {/* Top Title */}
        <div className="px-3 pt-4 text-center">
          <div className="font-sans font-extrabold text-[12px] tracking-tight uppercase leading-none text-yellow-500">
            CAN'T
          </div>
          <div className="font-sans font-extrabold text-[12px] tracking-tight uppercase leading-none text-yellow-500">
            HURT
          </div>
          <div className="font-sans font-extrabold text-[12px] tracking-tight uppercase leading-none text-yellow-500">
            ME
          </div>
        </div>

        {/* Silhouette graphic representation */}
        <div className="h-16 flex items-end justify-center relative overflow-hidden">
          {/* Glowing bottom half */}
          <div className="absolute bottom-0 w-16 h-16 bg-yellow-500/20 blur-md rounded-full" />
          {/* Silhouette shape */}
          <div className="w-10 h-12 bg-gradient-to-t from-neutral-800 to-neutral-600 rounded-t-full relative z-5" />
          {/* Graphic border */}
          <div className="absolute inset-x-2 bottom-0 border-t border-white/10" />
        </div>

        {/* Bottom Author */}
        <div className="bg-yellow-500 text-black text-[7px] font-sans font-bold uppercase tracking-wider text-center py-1.5">
          David Goggins
        </div>
      </div>
    );
  }

  // 3. STEVEN PRESSFIELD - THE WAR OF ART
  if (normalizedTitle.includes("war of art")) {
    return (
      <div className={`aspect-[2/3] w-full rounded-xs shadow-md relative overflow-hidden flex flex-col justify-between p-3.5 bg-[#FAF6F0] text-[#1E1E1C] border border-[#E9E4DC] border-l-[3.5px] border-l-black/35 select-none ${className}`}>
        <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none mix-blend-overlay" />
        {/* Spine Crease */}
        <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-black/15 to-transparent pointer-events-none" />
        
        <div className="flex flex-col items-center justify-center my-auto pt-2">
          <div className="font-serif font-black text-center text-[10px] sm:text-[11px] leading-tight uppercase tracking-wider">
            THE
          </div>
          <div className="font-serif font-black text-center text-[12px] sm:text-[13px] leading-tight uppercase tracking-widest my-0.5">
            WAR
          </div>
          <div className="font-serif font-black text-center text-[10px] sm:text-[11px] leading-tight uppercase tracking-wider mb-1">
            OF ART
          </div>
          <div className="w-4 h-[1px] bg-black/30 my-1" />
        </div>

        {/* Red block accent */}
        <div className="w-3.5 h-3.5 bg-red-600 mx-auto rounded-xs my-2 shadow-2xs" />

        <div className="text-center font-sans tracking-[0.15em] text-[6.5px] uppercase font-bold text-neutral-500 mb-1">
          Steven Pressfield
        </div>
      </div>
    );
  }

  // 4. JAMES CLEAR - ATOMIC HABITS
  if (normalizedTitle.includes("atomic habits")) {
    return (
      <div className={`aspect-[2/3] w-full rounded-xs shadow-md relative overflow-hidden flex flex-col justify-between p-3.5 bg-[#F6F4EE] text-[#111111] border border-[#EBE8DF] border-l-[3.5px] border-l-black/35 select-none ${className}`}>
        <div className="absolute inset-0 bg-noise opacity-[0.035] pointer-events-none mix-blend-overlay" />
        {/* Spine Crease */}
        <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-black/15 to-transparent pointer-events-none" />
        
        {/* Scattered tiny dots */}
        <div className="absolute inset-0 opacity-40 pointer-events-none bg-[radial-gradient(#111_1px,transparent_1px)] [background-size:8px_8px]" />
        
        <div className="my-auto flex flex-col items-center text-center relative z-5">
          <h4 className="font-sans font-black text-[12px] sm:text-[13px] tracking-tight text-neutral-850 leading-tight">
            Atomic
          </h4>
          <h4 className="font-sans font-black text-[12px] sm:text-[13px] tracking-tight text-neutral-850 leading-tight mt-0.5">
            Habits
          </h4>
          <div className="w-6 h-[1.5px] bg-[#22C55E] my-2" />
        </div>

        <div className="text-center font-sans uppercase tracking-[0.18em] text-[6.5px] font-bold text-neutral-500 mb-1 z-5">
          James Clear
        </div>
      </div>
    );
  }

  // 5. MORGAN HOUSEL - THE PSYCHOLOGY OF MONEY
  if (normalizedTitle.includes("psychology of money")) {
    return (
      <div className={`aspect-[2/3] w-full rounded-xs shadow-md relative overflow-hidden flex flex-col justify-between p-3.5 bg-[#FAF7F2] text-[#1E1E1C] border border-[#E9E4DC] border-l-[3.5px] border-l-black/35 select-none ${className}`}>
        <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none mix-blend-overlay" />
        {/* Spine Crease */}
        <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-black/15 to-transparent pointer-events-none" />
        
        <div className="text-center font-serif text-[7.5px] leading-tight mt-1 px-1">
          The Psychology <br /> of Money
        </div>

        {/* Brain Illustration representation */}
        <div className="my-auto flex items-center justify-center">
          <svg className="w-9 h-9 text-neutral-700 opacity-80" fill="none" stroke="currentColor" strokeWidth="1.2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122A3 3 0 00.75 18H23.25a3 3 0 00-8.78-1.878M9.53 16.122V11.25m0 4.872a2.25 2.25 0 11-4.5 0M14.47 16.122V11.25m0 4.872a2.25 2.25 0 104.5 0M9.53 11.25a2.25 2.25 0 11-4.5 0M14.47 11.25a2.25 2.25 0 104.5 0M9.53 11.25V6.75m5.06 4.5V6.75M9.53 6.75a2.25 2.25 0 11-4.5 0m9.56 0a2.25 2.25 0 104.5 0M9.53 6.75V3h5.06v3.75M12 3v18" />
          </svg>
        </div>

        <div className="text-center font-sans tracking-[0.15em] text-[6.5px] uppercase font-bold text-neutral-500 mb-1">
          Morgan Housel
        </div>
      </div>
    );
  }

  // 6. PHIL KNIGHT - SHOE DOG
  if (normalizedTitle.includes("shoe dog")) {
    return (
      <div className={`aspect-[2/3] w-full rounded-xs shadow-md relative overflow-hidden flex flex-col justify-between bg-[#111111] text-[#F3F4F6] border border-l-[3.5px] border-l-black/35 select-none ${className}`}>
        <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none mix-blend-overlay" />
        {/* Spine Crease */}
        <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-black/30 to-transparent pointer-events-none" />
        
        <div className="text-center font-sans font-black tracking-widest text-[11px] uppercase pt-4 leading-none text-white">
          SHOE DOG
        </div>

        {/* Orange Nike Swoosh */}
        <div className="my-auto flex items-center justify-center scale-x-[-1] rotate-12 relative h-10 w-full overflow-hidden">
          <svg className="w-16 h-10 text-[#EC3B2D] fill-current" viewBox="0 0 24 24">
            <path d="M21 4.5c-3 1-8 4-11 7-1.5 1.5-3.5 3.5-5 5.5-.5.7-1 1.5-1.5 2-.5.5-1 .5-1-.2 0-1.5 1.5-5 4-8.5 2.5-3.5 6.5-6.5 11.5-7.8 1.5-.3 3-.5 3-.2z" />
          </svg>
        </div>

        <div className="text-center font-sans tracking-[0.2em] text-[6.5px] uppercase font-bold text-neutral-400 pb-4">
          Phil Knight
        </div>
      </div>
    );
  }

  // 7. ALEX HORMOZI - $100M OFFERS
  if (normalizedTitle.includes("100m offers")) {
    return (
      <div className={`aspect-[2/3] w-full rounded-xs shadow-md relative overflow-hidden flex flex-col justify-between p-3.5 bg-[#0E2C51] text-[#FFFFFF] border border-[#081F3B] border-l-[3.5px] border-l-black/35 select-none ${className}`}>
        <div className="absolute inset-0 bg-noise opacity-[0.035] pointer-events-none mix-blend-overlay" />
        {/* Spine Crease */}
        <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-black/25 to-transparent pointer-events-none" />
        
        <div className="text-center mt-3 flex flex-col items-center">
          <div className="font-sans font-black text-[15px] sm:text-[17px] text-[#FED330] leading-none tracking-tight">
            $100M
          </div>
          <div className="font-sans font-extrabold text-[10px] text-white tracking-[0.2em] uppercase leading-none mt-1">
            OFFERS
          </div>
        </div>

        <div className="text-center font-sans tracking-[0.1em] text-[5.5px] uppercase font-semibold text-neutral-350 mb-1 leading-snug">
          How to make offers so good <br /> people feel stupid saying no
        </div>

        <div className="text-center font-sans tracking-[0.15em] text-[6px] uppercase font-bold text-[#FED330] mb-1">
          Alex Hormozi
        </div>
      </div>
    );
  }

  // 8. CAL NEWPORT - DEEP WORK
  if (normalizedTitle.includes("deep work")) {
    return (
      <div className={`aspect-[2/3] w-full rounded-xs shadow-md relative overflow-hidden flex flex-col justify-between p-3.5 bg-[#DCAC26] text-[#1E1E1C] border border-[#C69A20] border-l-[3.5px] border-l-black/35 select-none ${className}`}>
        <div className="absolute inset-0 bg-noise opacity-[0.04] pointer-events-none mix-blend-overlay" />
        {/* Spine Crease */}
        <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />
        
        <div className="my-auto flex flex-col items-center justify-center text-center">
          <div className="font-sans font-black text-[13px] tracking-tight uppercase leading-none text-black">
            DEEP
          </div>
          <div className="font-sans font-black text-[13px] tracking-tight uppercase leading-none text-black mt-0.5">
            WORK
          </div>
          <div className="w-5 h-[1.5px] bg-black my-2" />
        </div>

        <div className="text-center font-sans tracking-[0.15em] text-[6px] uppercase font-bold text-black/80 mb-1">
          Cal Newport
        </div>
      </div>
    );
  }

  // 9. THE ONE THING
  if (normalizedTitle.includes("one thing")) {
    return (
      <div className={`aspect-[2/3] w-full rounded-xs shadow-md relative overflow-hidden flex flex-col justify-between p-3.5 bg-[#171717] text-[#FFFFFF] border border-l-[3.5px] border-l-black/35 select-none ${className}`}>
        <div className="absolute inset-0 bg-noise opacity-[0.035] pointer-events-none mix-blend-overlay" />
        <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-black/25 to-transparent pointer-events-none" />
        <div className="my-auto flex flex-col items-center justify-center text-center">
          <div className="w-12 h-12 rounded-full border-2 border-red-600 flex items-center justify-center text-[10px] font-black tracking-tight text-white uppercase">
            The 1
          </div>
          <div className="text-[7.5px] font-sans uppercase tracking-[0.2em] font-extrabold mt-2 text-white">
            Thing
          </div>
        </div>
        <div className="text-center font-sans tracking-[0.12em] text-[6px] uppercase font-medium text-neutral-400 mb-1">
          Gary Keller
        </div>
      </div>
    );
  }

  // 10. NEVER SPLIT THE DIFFERENCE
  if (normalizedTitle.includes("split the difference")) {
    return (
      <div className={`aspect-[2/3] w-full rounded-xs shadow-md relative overflow-hidden flex flex-col justify-between bg-[#9C1C1C] text-[#FFFFFF] border border-l-[3.5px] border-l-black/35 select-none ${className}`}>
        <div className="absolute inset-0 bg-noise opacity-[0.035] pointer-events-none mix-blend-overlay" />
        <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-black/25 to-transparent pointer-events-none" />
        <div className="px-2 pt-4 text-center">
          <div className="font-sans font-black text-[9px] tracking-tight uppercase leading-none text-[#FED330]">
            NEVER
          </div>
          <div className="font-sans font-bold text-[7.5px] tracking-wide uppercase leading-tight text-white mt-1">
            SPLIT THE <br /> DIFFERENCE
          </div>
        </div>
        <div className="h-6 w-full bg-black/20 my-auto" />
        <div className="text-center font-sans tracking-[0.1em] text-[5.5px] uppercase font-bold text-neutral-350 pb-4">
          Chris Voss
        </div>
      </div>
    );
  }

  // 11. BUILT TO SELL
  if (normalizedTitle.includes("built to sell")) {
    return (
      <div className={`aspect-[2/3] w-full rounded-xs shadow-md relative overflow-hidden flex flex-col justify-between p-3.5 bg-[#1F4068] text-[#FFFFFF] border border-l-[3.5px] border-l-black/35 select-none ${className}`}>
        <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none mix-blend-overlay" />
        <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-black/25 to-transparent pointer-events-none" />
        <div className="my-auto flex flex-col items-center justify-center text-center">
          <div className="font-sans font-black text-[9px] tracking-[0.15em] uppercase leading-none text-white">
            BUILT TO
          </div>
          <div className="font-sans font-black text-[12px] tracking-[0.2em] uppercase leading-none text-white mt-1">
            SELL
          </div>
        </div>
        <div className="text-center font-sans tracking-[0.15em] text-[6px] uppercase font-bold text-neutral-300 mb-1">
          John Warrillow
        </div>
      </div>
    );
  }

  // FALLBACK Minimal Book Cover
  const colors = [
    { bg: "bg-[#2D3A31]", text: "text-[#E6E2DA]", accent: "border-amber-100/10" }, // Sage Green
    { bg: "bg-[#422222]", text: "text-[#EDE7E3]", accent: "border-amber-100/10" }, // Burgundy
    { bg: "bg-[#1E2530]", text: "text-[#ECEFF1]", accent: "border-amber-100/10" }, // Deep Navy
    { bg: "bg-[#4B3C2A]", text: "text-[#F5EBE0]", accent: "border-amber-100/10" }, // Warm Ochre
    { bg: "bg-[#1C1C1E]", text: "text-[#E5E5EA]", accent: "border-amber-100/10" }, // Charcoal/Black
    { bg: "bg-[#593A2E]", text: "text-[#F8F1ED]", accent: "border-amber-100/10" }, // Muted Terracotta
  ];

  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = title.charCodeAt(i) + ((hash << 5) - hash);
  }
  const color = colors[Math.abs(hash) % colors.length];

  return (
    <div className={`aspect-[2/3] w-full rounded-xs shadow-md relative overflow-hidden flex flex-col justify-between p-3.5 border-l-[3.5px] border-l-black/35 ${color.bg} ${className}`}>
      <div className="absolute inset-0 bg-noise opacity-[0.03] pointer-events-none mix-blend-overlay" />
      <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />
      <div className="absolute inset-1.5 border border-white/5 pointer-events-none" />
      
      <div className={`border ${color.accent} rounded-xs p-2 h-full flex flex-col justify-between items-center text-center`}>
        <div className="my-auto flex flex-col items-center">
          <h4 className={`font-serif text-[10px] sm:text-[11px] font-bold leading-snug tracking-wide ${color.text}`}>
            {title}
          </h4>
          <div className="w-5.5 h-[1px] bg-white/20 my-2.5" />
        </div>
        <div className="text-[6.5px] uppercase tracking-[0.18em] font-sans font-bold text-white/70">
          {author}
        </div>
      </div>
    </div>
  );
}

export default function BookCard({
  title,
  author,
  recommendation,
  affiliateLink = "https://amazon.com",
  collection,
  layout = "horizontal",
  onDelete,
  isAdmin = false,
  coverUrl,
}: BookCardProps) {
  
  if (layout === "vertical") {
    // Vertical Layout matching favorites/business (Mockup: Cover on top, Details & button below)
    return (
      <div className="flex flex-col h-full bg-transparent group animate-fade-in relative max-w-[170px] mx-auto text-left">
        {/* Book Cover */}
        <div className="w-full relative shadow-sm hover:shadow-md transition-shadow duration-250">
          <BookCover title={title} author={author} coverUrl={coverUrl} className="w-full" />
          
          {isAdmin && onDelete && (
            <button
              onClick={() => {
                if (window.confirm(`Are you sure you want to delete the book recommendation "${title}"?`)) {
                  onDelete();
                }
              }}
              className="absolute top-2 right-2 p-1.5 rounded-full bg-white/95 dark:bg-neutral-900/95 text-neutral-500 hover:text-red-600 dark:text-neutral-400 dark:hover:text-red-400 shadow-xs transition-all cursor-pointer z-10"
              title="Delete Book"
              aria-label={`Delete ${title} recommendation`}
            >
              <Icon name="trash" className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Book details below */}
        <div className="mt-3 flex flex-col justify-between flex-grow">
          <div>
            <h4 className="font-serif text-[13px] font-extrabold text-neutral-900 dark:text-neutral-100 group-hover:text-brand-green transition-colors leading-tight truncate">
              {title}
            </h4>
            <p className="font-sans text-[11px] text-neutral-450 dark:text-neutral-400 font-semibold truncate mt-0.5">
              {author}
            </p>
          </div>

          <div className="mt-3.5">
             <Button
               href={affiliateLink}
               target="_blank"
               rel="noopener noreferrer"
               variant="secondary"
               className="w-full py-1.5 px-3"
             >
               Buy Book
             </Button>
           </div>
        </div>
      </div>
    );
  }

  // Horizontal Layout matching Currently Reading (Mockup: Cover on left, details and quote in center, buy book on right)
  return (
    <Card variant="default" className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-4 sm:p-5 hover:border-neutral-350 dark:hover:border-neutral-750 group relative w-full">
      {/* Book Cover */}
      <div className="w-[85px] sm:w-[95px] flex-shrink-0">
        <BookCover title={title} author={author} coverUrl={coverUrl} />
      </div>

      {/* Book Details */}
      <div className="flex-grow flex flex-col justify-center text-center sm:text-left min-w-0">
        <h3 className="font-serif text-base sm:text-lg font-bold text-neutral-900 dark:text-white leading-tight truncate">
          {title}
        </h3>
        <p className="font-sans text-xs text-neutral-400 dark:text-neutral-350 font-semibold mt-0.5 truncate">
          {author}
        </p>

        {/* Recommendation quote */}
        <p className="font-sans text-xs text-neutral-700 dark:text-neutral-200 italic leading-relaxed mt-2.5 max-w-xl text-left border-l-2 border-brand-green/30 pl-3.5">
          &ldquo;{recommendation}&rdquo;
        </p>
      </div>

      {/* Buy Book button aligned on the right */}
      <div className="flex-shrink-0 w-full sm:w-auto mt-4 sm:mt-0 sm:self-center">
        <div className="flex items-center justify-between sm:justify-start gap-3">
          <Button
            href={affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="w-full sm:w-auto px-4 py-2 text-xs border border-[#2B543A]/25 dark:border-neutral-700 text-[#2B543A] dark:text-brand-green bg-white hover:bg-neutral-50 dark:bg-neutral-900/80 dark:hover:bg-neutral-800 rounded-md"
          >
            Buy Book
          </Button>

          {isAdmin && onDelete && (
            <button
              onClick={() => {
                if (window.confirm(`Are you sure you want to delete the book recommendation "${title}"?`)) {
                  onDelete();
                }
              }}
              className="p-1.5 rounded-lg text-neutral-500 hover:text-red-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:text-red-400 dark:hover:bg-neutral-900/50 transition-all cursor-pointer"
              title="Delete Book"
              aria-label={`Delete ${title} recommendation`}
            >
              <Icon name="trash" className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </Card>
  );
}
