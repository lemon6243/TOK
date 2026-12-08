import { useState } from 'react';
import { ImageIcon } from 'lucide-react';
import type { Artwork } from '../data/exhibition';

interface ArtworkFrameProps {
  artwork: Artwork;
  size?: 'card' | 'modal';
}

/**
 * 작품 원화 이미지 및 플레이스홀더 캔버스 컴포넌트
 * - `artwork.imageUrl`이 설정되면 실제 작품 이미지를 렌더링합니다.
 * - 이미지 로드 실패 또는 미설정 시, 작품의 색감과 비율을 반영한 도록용 캔버스 플레이스홀더를 표시합니다.
 */
export function ArtworkFrame({
  artwork,
  size = 'card',
}: ArtworkFrameProps) {
  const [imgError, setImgError] = useState(false);
  const showRealImage = Boolean(artwork.imageUrl) && !imgError;

  const [c1, c2, c3, c4] = artwork.palette;
  const aspectClass =
    artwork.orientation === 'landscape' ? 'aspect-[5/4]' : 'aspect-[4/5]';

  return (
    <div
      className={`relative w-full overflow-hidden transition-colors duration-200 ${aspectClass} bg-[#F2EDE4] p-2 border border-[#1E1C1A]/10`}
    >
      <div className="relative w-full h-full overflow-hidden bg-[#EAE3D7]">
        {showRealImage ? (
          <img
            src={artwork.imageUrl}
            alt={`${artwork.artistKo} - ${artwork.title}`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className={`w-full h-full transition-transform duration-300 ${
              size === 'modal'
                ? 'object-contain'
                : 'object-cover group-hover:scale-[1.02]'
            }`}
          />
        ) : (
          /* 실제 작품 사진 교체 전 도록용 캔버스 플레이스홀더 */
          <div className="relative w-full h-full canvas-linen-texture flex flex-col justify-between select-none">
            {/* 원화 팔레트 기반 추상 유화 배경 */}
            <svg
              viewBox="0 0 400 500"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full opacity-90"
            >
              <defs>
                <linearGradient id={`grad-${artwork.id}-${size}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={c1} stopOpacity="0.88" />
                  <stop offset="52%" stopColor={c2} stopOpacity="0.82" />
                  <stop offset="100%" stopColor={c3} stopOpacity="0.92" />
                </linearGradient>
                <radialGradient id={`glow-${artwork.id}-${size}`} cx="65%" cy="35%" r="60%">
                  <stop offset="0%" stopColor={c4} stopOpacity="0.55" />
                  <stop offset="100%" stopColor={c4} stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="400" height="500" fill={`url(#grad-${artwork.id}-${size})`} />
              <rect width="400" height="500" fill={`url(#glow-${artwork.id}-${size})`} />
              {/* 은은한 유화 붓질 곡선 */}
              <path
                d="M-30,310 Q110,245 240,295 T440,275 L440,520 L-30,520 Z"
                fill={c3}
                fillOpacity="0.34"
              />
              <path
                d="M-20,175 Q140,120 265,190 T430,150"
                fill="none"
                stroke={c4}
                strokeWidth="26"
                strokeOpacity="0.22"
                strokeLinecap="round"
              />
              <path
                d="M40,385 Q180,340 350,395"
                fill="none"
                stroke="#FBF9F5"
                strokeWidth="12"
                strokeOpacity="0.18"
                strokeLinecap="round"
              />
            </svg>

            {/* 상단 도록 번호 */}
            <div className="relative z-10 flex items-center justify-between p-2.5 text-[10px] tracking-widest text-[#FBF9F5]/90">
              <span className="font-mono tabular-nums drop-shadow-sm">
                NO. {String(artwork.order).padStart(2, '0')}
              </span>
              <span className="drop-shadow-sm">OIL ON CANVAS</span>
            </div>

            {/* 중앙 작품 타이틀/이미지 교체 가이드 워터마크(가독성 있는 라벨) */}
            <div className="relative z-10 px-3 py-2 text-center bg-gradient-to-t from-[#1E1C1A]/65 via-[#1E1C1A]/35 to-transparent">
              <div className="inline-flex items-center gap-1.5 text-[11px] text-[#FBF9F5]/95 font-medium">
                <ImageIcon className="w-3.5 h-3.5 shrink-0 opacity-85" />
                <span>
                  {size === 'modal'
                    ? '작품 사진 교체 영역 (exhibition.ts → imageUrl)'
                    : '원화 이미지 자리'}
                </span>
              </div>
              {size === 'modal' && (
                <p className="mt-1 text-[10px] text-[#FBF9F5]/80">
                  {artwork.dimensions} · {artwork.year}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
