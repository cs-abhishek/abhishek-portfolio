import { BookOpen, Disc3 } from "lucide-react";
import { BOOK_ITEM, MUSIC_FAVORITES } from "@/data/portfolio";

export function MusicCard() {
  const featured = MUSIC_FAVORITES[0];

  return (
    <div className="bento-card bento-card-interactive flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
          On Repeat
        </span>
        <Disc3 className="h-4 w-4 text-[#71717A]" />
      </div>

      <div className="mt-5 flex items-center gap-4">
        {/* Minimal vinyl sleeve illustration */}
        <div className="relative h-16 w-16 shrink-0">
          <div
            aria-hidden="true"
            className="absolute right-0 top-1 flex h-14 w-14 items-center justify-center rounded-full bg-[#111111] shadow-sm"
          >
            <div className="h-5 w-5 rounded-full bg-[#F26419]" />
            <div className="absolute h-1.5 w-1.5 rounded-full bg-white" />
          </div>
          <div
            aria-hidden="true"
            className="relative z-10 flex h-16 w-14 flex-col justify-between rounded-lg border border-[#E5E5E0] bg-gradient-to-br from-[#F7F7F5] to-[#E6E5E0] p-2 shadow-sm"
          >
            <span className="h-1.5 w-6 rounded-full bg-[#F26419]" />
            <span className="font-mono text-[8px] font-semibold uppercase tracking-wider text-[#111111]">
              OST
            </span>
          </div>
        </div>

        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-[#111111]">
            {featured.title}
          </div>
          <div className="truncate text-xs text-[#71717A]">{featured.artist}</div>
          <div className="mt-1.5 inline-flex rounded-full bg-[#F4F4F2] px-2 py-0.5 font-mono text-[10px] text-[#4B5563]">
            {featured.tag}
          </div>
        </div>
      </div>

      <div className="mt-5 border-t border-[#E9E9E6] pt-3 text-xs text-[#71717A]">
        Also playing: <span className="font-medium text-[#111111]">Starboy</span> — The Weeknd
      </div>
    </div>
  );
}

export function BookshelfCard() {
  return (
    <div className="bento-card bento-card-interactive flex h-full flex-col justify-between p-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#71717A]">
          On the Bookshelf
        </span>
        <BookOpen className="h-4 w-4 text-[#71717A]" />
      </div>

      <div className="mt-5 flex items-center gap-4">
        {/* Minimal editorial book cover */}
        <div
          aria-hidden="true"
          className="relative flex h-20 w-14 shrink-0 flex-col justify-between overflow-hidden rounded-[6px] border border-[#E5E5E0] bg-[#111111] p-2 shadow-[0_6px_16px_rgba(17,17,17,0.12)]"
        >
          <span className="h-full w-1 absolute left-0 top-0 bg-[#F26419]" />
          <span className="pl-1 font-mono text-[7px] uppercase tracking-[0.14em] text-white/60">
            BIO
          </span>
          <span className="pl-1 text-[10px] font-bold leading-tight tracking-tight text-white">
            Steve
            <br />
            Jobs
          </span>
        </div>

        <div className="min-w-0">
          <div className="text-sm font-semibold text-[#111111]">{BOOK_ITEM.title}</div>
          <div className="text-xs text-[#71717A]">{BOOK_ITEM.author}</div>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4B5563]">
            {BOOK_ITEM.note}
          </p>
        </div>
      </div>
    </div>
  );
}
