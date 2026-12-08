import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Artwork } from '../data/exhibition';
import { ArtworkFrame } from './ArtworkFrame';

interface ArtworkModalProps {
  artwork: Artwork | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

export function ArtworkModal({
  artwork,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: ArtworkModalProps) {
  useEffect(() => {
    if (!artwork) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [artwork, onClose, onPrev, onNext]);

  if (!artwork) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1C1A]/75 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="artwork-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[440px] max-h-[90vh] overflow-y-auto bg-[#FBF9F5] border border-[#1E1C1A]/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 모달 상단 바 */}
        <div className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 bg-[#FBF9F5]/95 backdrop-blur-xs border-b border-[#1E1C1A]/10">
          <div className="flex items-center gap-2 text-xs text-[#5C5751]">
            <span className="font-mono tabular-nums">
              {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span>제11회 TOK전 도록</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="작품 상세 닫기"
            className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-[#1E1C1A] hover:text-[#9E3329] transition-colors focus-visible:outline-2 focus-visible:outline-[#9E3329]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 작품 프레임 */}
        <div className="p-5 pb-4">
          <ArtworkFrame artwork={artwork} size="modal" />
        </div>

        {/* 작품 상세 메타정보 */}
        <div className="px-5 pb-5">

          <h3
            id="artwork-modal-title"
            className="font-serif-kr text-xl font-semibold text-[#1E1C1A] leading-snug"
          >
            《{artwork.title}》
          </h3>

          <p className="mt-1.5 text-sm text-[#1E1C1A]">
            <span className="font-medium">{artwork.artistKo}</span>
            <span className="mx-1.5 text-[#8A837A]" aria-hidden="true">
              /
            </span>
            <span className="text-[#5C5751]">{artwork.artistEn}</span>
          </p>

          <dl className="mt-4 pt-4 border-t border-[#1E1C1A]/10 grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs">
            <div>
              <dt className="text-[#8A837A]">규격</dt>
              <dd className="mt-0.5 text-[#1E1C1A] font-medium tabular-nums">
                {artwork.dimensions}
              </dd>
            </div>
            <div>
              <dt className="text-[#8A837A]">재료 / 연도</dt>
              <dd className="mt-0.5 text-[#1E1C1A] font-medium tabular-nums">
                {artwork.medium}, {artwork.year}
              </dd>
            </div>
          </dl>

          <p className="mt-4 pt-4 border-t border-[#1E1C1A]/10 text-[13.5px] leading-relaxed text-[#46423D]">
            {artwork.note}
          </p>
        </div>

        {/* 이전 / 다음 작품 이동 바 */}
        <div className="flex items-center justify-between border-t border-[#1E1C1A]/10 bg-[#F4EFE6]/70 px-3 py-2">
          <button
            type="button"
            onClick={onPrev}
            className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#1E1C1A] hover:text-[#9E3329] transition-colors whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>이전 작품</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 text-xs font-medium text-[#5C5751] hover:text-[#1E1C1A] transition-colors whitespace-nowrap shrink-0"
          >
            목록으로
          </button>

          <button
            type="button"
            onClick={onNext}
            className="min-h-[44px] px-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#1E1C1A] hover:text-[#9E3329] transition-colors whitespace-nowrap shrink-0"
          >
            <span>다음 작품</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
