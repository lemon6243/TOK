import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  Copy,
  FileText,
  MapPin,
  Music,
  Pause,
  Phone,
  Share2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ARTWORKS,
  EXHIBITION_INFO,
  FOREWORD_CONTENT,
  GREETING_SUMMARY,
  PARTICIPATING_ARTISTS,
  type Artwork,
} from './data/exhibition';
import { ArtworkFrame } from './components/ArtworkFrame';
import { ArtworkModal } from './components/ArtworkModal';
import { galleryMusic } from './utils/ambientMusic';

type CategoryFilter = 'all' | 'landscape' | 'figure_still';

export default function App() {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [selectedArtworkId, setSelectedArtworkId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const userMutedRef = useRef(false);

  useEffect(() => {
    let mounted = true;

    const unlockAndPlay = async () => {
      if (!mounted || userMutedRef.current || galleryMusic.isPlaying()) return;
      const started = await galleryMusic.start();
      if (mounted && started) {
        setIsMusicPlaying(true);
        removeUnlockListeners();
      }
    };

    const handleFirstInteraction = (e: Event) => {
      // 사용자가 직접 음악 토글 버튼을 누른 경우는 버튼 핸들러에 맡김
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-music-toggle="true"]')) return;
      void unlockAndPlay();
    };

    const removeUnlockListeners = () => {
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
      window.removeEventListener('touchend', handleFirstInteraction, true);
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
    };

    // 1. 페이지 접속 직후 즉시 자동 재생 시도
    void galleryMusic.start().then((started) => {
      if (!mounted) return;
      if (started) {
        setIsMusicPlaying(true);
      } else {
        // 2. 브라우저 자동재생 정책으로 대기 상태인 경우 첫 터치/클릭 순간 즉시 재생
        window.addEventListener('pointerdown', handleFirstInteraction, {
          capture: true,
          passive: true,
        });
        window.addEventListener('touchstart', handleFirstInteraction, {
          capture: true,
          passive: true,
        });
        window.addEventListener('touchend', handleFirstInteraction, {
          capture: true,
          passive: true,
        });
        window.addEventListener('click', handleFirstInteraction, {
          capture: true,
          passive: true,
        });
        window.addEventListener('keydown', handleFirstInteraction, {
          capture: true,
          passive: true,
        });
      }
    });

    return () => {
      mounted = false;
      removeUnlockListeners();
      galleryMusic.stop();
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 2600);
  };

  const handleToggleMusic = async () => {
    if (isMusicPlaying) {
      userMutedRef.current = true;
      galleryMusic.stop();
      setIsMusicPlaying(false);
    } else {
      userMutedRef.current = false;
      const started = await galleryMusic.start();
      setIsMusicPlaying(started);
    }
  };

  const filteredArtworks = useMemo(() => {
    return ARTWORKS.filter((art) => {
      if (categoryFilter === 'all') return true;
      if (categoryFilter === 'landscape') return art.category === 'landscape';
      return art.category === 'figure' || art.category === 'still';
    });
  }, [categoryFilter]);

  const selectedIndex = useMemo(() => {
    if (!selectedArtworkId) return -1;
    return filteredArtworks.findIndex((art) => art.id === selectedArtworkId);
  }, [filteredArtworks, selectedArtworkId]);

  const selectedArtwork: Artwork | null =
    selectedIndex >= 0 ? filteredArtworks[selectedIndex] : null;

  const handleOpenArtistWork = (artworkId: string) => {
    const existsInFilter = filteredArtworks.some((art) => art.id === artworkId);
    if (!existsInFilter) {
      setCategoryFilter('all');
    }
    setSelectedArtworkId(artworkId);
  };

  const handlePrevArtwork = () => {
    if (filteredArtworks.length === 0 || selectedIndex < 0) return;
    const prevIdx =
      (selectedIndex - 1 + filteredArtworks.length) % filteredArtworks.length;
    setSelectedArtworkId(filteredArtworks[prevIdx].id);
  };

  const handleNextArtwork = () => {
    if (filteredArtworks.length === 0 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filteredArtworks.length;
    setSelectedArtworkId(filteredArtworks[nextIdx].id);
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(EXHIBITION_INFO.address);
      showToast('전시장 주소가 클립보드에 복사되었습니다.');
    } catch {
      showToast('주소: 서울특별시 종로구 인사동길 41-1');
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: `${EXHIBITION_INFO.title} 모바일 초대장`,
      text: `${EXHIBITION_INFO.title} (${EXHIBITION_INFO.periodSummary}) · ${EXHIBITION_INFO.venueName} 전시에 초대합니다.`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('초대장 링크가 복사되었습니다.');
    } catch {
      showToast('브라우저 주소창의 링크를 공유해 주세요.');
    }
  };

  return (
    <div className="min-h-screen bg-[#EAE4DA] text-[#1E1C1A] sm:py-6 sm:px-4">
      {/* 중앙 정렬 480px 갤러리 초대장 시트 */}
      <div className="mx-auto w-full max-w-[480px] min-h-screen sm:min-h-0 bg-[#FBF9F5] border-x sm:border border-[#1E1C1A]/12 shadow-[0_12px_48px_rgba(30,28,26,0.09)]">
        {/* 상단 컴팩트 내비게이션 바 (3-Zone, 높이 52px) */}
        <header className="sticky top-0 z-30 h-[52px] px-4 bg-[#FBF9F5]/95 backdrop-blur-xs border-b border-[#1E1C1A]/10 flex items-center justify-between gap-2">
          <a
            href="#hero"
            className="font-serif-kr text-sm font-semibold tracking-tight text-[#1E1C1A] whitespace-nowrap shrink-0"
          >
            TOK 제11회
          </a>

          <nav
            aria-label="초대장 섹션 이동"
            className="flex items-center gap-2.5 text-[12px] text-[#5C5751]"
          >
            <a
              href="#greeting"
              className="hover:text-[#9E3329] transition-colors whitespace-nowrap shrink-0"
            >
              초대글
            </a>
            <a
              href="#gallery"
              className="hover:text-[#9E3329] transition-colors whitespace-nowrap shrink-0"
            >
              출품작
            </a>
            <a
              href="#artists"
              className="hover:text-[#9E3329] transition-colors whitespace-nowrap shrink-0"
            >
              작가
            </a>
            <a
              href="#location"
              className="hover:text-[#9E3329] transition-colors whitespace-nowrap shrink-0"
            >
              오시는길
            </a>
          </nav>

          <button
            type="button"
            data-music-toggle="true"
            onClick={handleToggleMusic}
            aria-pressed={isMusicPlaying}
            aria-label={isMusicPlaying ? '배경음악 끄기' : '배경음악 켜기'}
            className={`min-h-[40px] px-2 -mr-1.5 inline-flex items-center gap-1 text-[12px] font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              isMusicPlaying
                ? 'text-[#9E3329] bg-[#9E3329]/8'
                : 'text-[#5C5751] hover:text-[#1E1C1A]'
            }`}
          >
            {isMusicPlaying ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span>{isMusicPlaying ? '음악 끄기' : '음악'}</span>
          </button>
        </header>

        <main>
          {/* 1. 히어로 영역 */}
          <section
            id="hero"
            className="relative px-6 pt-12 pb-10 border-b border-[#1E1C1A]/10 text-center"
          >
            {/* 상단 미세 골드 프레임 라인 */}
            <div className="mx-auto mb-7 w-12 h-[1px] bg-[#9A7B4F]/70" aria-hidden="true" />

            <p className="text-[11px] tracking-[0.22em] text-[#8A837A] uppercase">
              The 11th Group Exhibition · Thursday Oil K
            </p>

            <h1 className="mt-5 font-serif-kr text-[2.35rem] leading-[1.2] font-medium tracking-tight text-[#1E1C1A] [text-wrap:balance]">
              <span className="block text-[1.15rem] font-normal text-[#5C5751] mb-1.5 tracking-[0.08em]">
                제11회
              </span>
              <span className="text-[#9E3329] font-semibold tracking-[0.06em]">
                TOK전
              </span>
            </h1>

            <p className="mt-4 font-serif-kr text-[14px] text-[#5C5751] leading-relaxed">
              열한 번째 겨울, 열네 개의 시선으로 채운 유화 이야기
            </p>

            {/* 전시 일시 및 장소 요약 */}
            <div className="mt-8 pt-6 border-t border-[#1E1C1A]/10 space-y-2">
              <p className="font-serif-kr text-[16px] font-medium text-[#9E3329] tracking-wide tabular-nums">
                {EXHIBITION_INFO.periodEn}
              </p>
              <p className="text-[13px] text-[#1E1C1A] tabular-nums">
                {EXHIBITION_INFO.periodSummary}
              </p>
              <p className="pt-2 text-[14px] font-medium text-[#1E1C1A]">
                {EXHIBITION_INFO.venueName}
                <span className="ml-1.5 text-[12px] font-normal text-[#8A837A]">
                  {EXHIBITION_INFO.venueNameEn}
                </span>
              </p>
              <p className="text-[12.5px] text-[#5C5751]">
                {EXHIBITION_INFO.address} · TEL {EXHIBITION_INFO.phone}
              </p>
            </div>

            {/* 배경음악 감상 컨트롤 & 스크롤 안내 */}
            <div className="mt-7 flex flex-col items-center gap-4">
              <button
                type="button"
                data-music-toggle="true"
                onClick={handleToggleMusic}
                aria-pressed={isMusicPlaying}
                className={`min-h-[44px] px-5 py-2 inline-flex items-center gap-2 text-[12.5px] font-medium border transition-colors whitespace-nowrap ${
                  isMusicPlaying
                    ? 'bg-[#9E3329] text-[#FBF9F5] border-[#9E3329]'
                    : 'bg-[#F4EFE6] text-[#1E1C1A] border-[#1E1C1A]/15 hover:border-[#9E3329]/50 hover:text-[#9E3329]'
                }`}
              >
                {isMusicPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>전시 배경음악 재생 중 (일시정지)</span>
                  </>
                ) : (
                  <>
                    <Music className="w-3.5 h-3.5" />
                    <span>화면을 터치하면 배경음악이 재생됩니다</span>
                  </>
                )}
              </button>

              <a
                href="#greeting"
                className="min-h-[44px] px-4 inline-flex flex-col items-center justify-center gap-1.5 text-[12px] text-[#8A837A] hover:text-[#9E3329] transition-colors"
              >
                <span>초대 인사말 보기</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </section>

          {/* 2. 초대 인사말 및 서문 전문 (바로 전체 표시) */}
          <section
            id="greeting"
            className="px-6 py-11 border-b border-[#1E1C1A]/10"
          >
            <div className="text-center mb-7">
              <p className="text-[11px] tracking-[0.2em] text-[#9A7B4F] uppercase">
                Invitation & Foreword
              </p>
              <h2 className="mt-1.5 font-serif-kr text-[1.35rem] font-medium text-[#1E1C1A]">
                초대의 말씀
              </h2>
            </div>

            <div className="space-y-4 font-serif-kr text-[14.5px] leading-[1.85] text-[#2B2825]">
              {GREETING_SUMMARY.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* 서문 전문 바로 표시 */}
            <article className="mt-8 p-5 bg-[#F4EFE6]/70 border border-[#1E1C1A]/10">
              <h3 className="font-serif-kr text-[15.5px] font-semibold text-[#1E1C1A]">
                {FOREWORD_CONTENT.title}
              </h3>
              <div className="mt-4 space-y-3.5 font-serif-kr text-[13.5px] leading-[1.85] text-[#35312D]">
                {FOREWORD_CONTENT.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="mt-6 pt-4 border-t border-[#1E1C1A]/10 text-right font-serif-kr text-[12.5px] text-[#5C5751] space-y-1">
                <p>{FOREWORD_CONTENT.date}</p>
                <p className="font-medium text-[#1E1C1A]">
                  {FOREWORD_CONTENT.author}
                </p>
              </div>
            </article>

            {/* 원문 리플릿 PDF 보기 */}
            <div className="mt-5 flex justify-end">
              <a
                href={EXHIBITION_INFO.leafletPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-3 py-2 inline-flex items-center gap-1.5 text-[12.5px] text-[#5C5751] hover:text-[#9E3329] transition-colors whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>전시 리플릿 원문 보기 (PDF)</span>
              </a>
            </div>
          </section>

          {/* 3. 주요 출품작 갤러리 (모든 작가 동일 대우) */}
          <section
            id="gallery"
            className="px-6 py-11 border-b border-[#1E1C1A]/10"
          >
            <div className="text-center mb-6">
              <p className="text-[11px] tracking-[0.2em] text-[#9A7B4F] uppercase">
                Selected Works
              </p>
              <h2 className="mt-1.5 font-serif-kr text-[1.35rem] font-medium text-[#1E1C1A]">
                주요 출품작
              </h2>
              <p className="mt-1.5 text-[12.5px] text-[#5C5751]">
                작품을 누르시면 상세 정보와 큰 화면으로 감상하실 수 있습니다.
              </p>
            </div>

            {/* 분류 필터 탭 */}
            <div className="mb-6">
              <div
                role="tablist"
                aria-label="작품 분류 필터"
                className="grid grid-cols-3 gap-1 p-1 bg-[#F4EFE6] border border-[#1E1C1A]/10"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={categoryFilter === 'all'}
                  onClick={() => setCategoryFilter('all')}
                  className={`min-h-[40px] px-2 text-[12.5px] font-medium transition-colors whitespace-nowrap truncate ${
                    categoryFilter === 'all'
                      ? 'bg-[#FBF9F5] text-[#1E1C1A] shadow-xs border border-[#1E1C1A]/10'
                      : 'text-[#5C5751] hover:text-[#1E1C1A]'
                  }`}
                >
                  전체 ({ARTWORKS.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={categoryFilter === 'landscape'}
                  onClick={() => setCategoryFilter('landscape')}
                  className={`min-h-[40px] px-2 text-[12.5px] font-medium transition-colors whitespace-nowrap truncate ${
                    categoryFilter === 'landscape'
                      ? 'bg-[#FBF9F5] text-[#1E1C1A] shadow-xs border border-[#1E1C1A]/10'
                      : 'text-[#5C5751] hover:text-[#1E1C1A]'
                  }`}
                >
                  풍경 ({ARTWORKS.filter((a) => a.category === 'landscape').length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={categoryFilter === 'figure_still'}
                  onClick={() => setCategoryFilter('figure_still')}
                  className={`min-h-[40px] px-2 text-[12.5px] font-medium transition-colors whitespace-nowrap truncate ${
                    categoryFilter === 'figure_still'
                      ? 'bg-[#FBF9F5] text-[#1E1C1A] shadow-xs border border-[#1E1C1A]/10'
                      : 'text-[#5C5751] hover:text-[#1E1C1A]'
                  }`}
                >
                  인물 · 정물 ({ARTWORKS.filter((a) => a.category !== 'landscape').length})
                </button>
              </div>
            </div>

            {/* 작품 2열 갤러리 그리드 */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-7">
              {filteredArtworks.map((artwork) => (
                <button
                  key={artwork.id}
                  type="button"
                  onClick={() => setSelectedArtworkId(artwork.id)}
                  className="group text-left focus-visible:outline-2 focus-visible:outline-[#9E3329]"
                >
                  <ArtworkFrame artwork={artwork} size="card" />

                  <div className="mt-2.5">
                    <p className="text-[11.5px] text-[#5C5751]">
                      <span className="font-medium text-[#1E1C1A]">
                        {artwork.artistKo}
                      </span>
                      <span className="ml-1 text-[10.5px] text-[#8A837A]">
                        {artwork.artistEn}
                      </span>
                    </p>
                    <h3 className="mt-0.5 font-serif-kr text-[14px] font-medium text-[#1E1C1A] leading-snug group-hover:text-[#9E3329] transition-colors line-clamp-1">
                      《{artwork.title}》
                    </h3>
                    <p className="mt-0.5 text-[11px] text-[#8A837A] tabular-nums">
                      {artwork.dimensions} · {artwork.year}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 4. 참여작가 전체 명단 (14명) */}
          <section
            id="artists"
            className="px-6 py-11 border-b border-[#1E1C1A]/10"
          >
            <div className="text-center mb-7">
              <p className="text-[11px] tracking-[0.2em] text-[#9A7B4F] uppercase">
                Participating Artists
              </p>
              <h2 className="mt-1.5 font-serif-kr text-[1.35rem] font-medium text-[#1E1C1A]">
                참여작가{' '}
                <span className="text-[1rem] text-[#8A837A] font-normal">
                  (14인)
                </span>
              </h2>
              <p className="mt-1.5 text-[12px] text-[#5C5751]">
                작가 이름을 누르시면 해당 작가의 출품작을 바로 보실 수 있습니다.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {PARTICIPATING_ARTISTS.map((artist) => (
                <button
                  key={artist.nameKo}
                  type="button"
                  onClick={() => handleOpenArtistWork(artist.artworkId)}
                  className="min-h-[48px] px-3.5 py-2.5 text-left border bg-[#FBF9F5] border-[#1E1C1A]/10 hover:border-[#9E3329]/50 hover:bg-[#F4EFE6]/60 transition-colors"
                >
                  <span className="block font-serif-kr text-[14px] font-medium text-[#1E1C1A]">
                    {artist.nameKo}
                  </span>
                  <span className="block mt-0.5 text-[11px] text-[#8A837A]">
                    {artist.nameEn}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* 5. 오시는 길 & 연락처 · 공유 */}
          <section id="location" className="px-6 py-11">
            <div className="text-center mb-7">
              <p className="text-[11px] tracking-[0.2em] text-[#9A7B4F] uppercase">
                Location & Contact
              </p>
              <h2 className="mt-1.5 font-serif-kr text-[1.35rem] font-medium text-[#1E1C1A]">
                오시는 길 및 문의
              </h2>
            </div>

            {/* 전시장 정보 카드 */}
            <div className="p-5 bg-[#F4EFE6]/75 border border-[#1E1C1A]/12 space-y-4">
              <div>
                <p className="text-[11px] tracking-wider text-[#8A837A]">
                  전시장소
                </p>
                <p className="mt-1 font-serif-kr text-[16px] font-medium text-[#1E1C1A]">
                  {EXHIBITION_INFO.venueName}
                </p>
                <p className="mt-0.5 text-[13.5px] text-[#46423D] flex items-start gap-1.5">
                  <MapPin className="w-4 h-4 mt-0.5 text-[#9E3329] shrink-0" />
                  <span>{EXHIBITION_INFO.fullAddress}</span>
                </p>
              </div>

              <div className="pt-3 border-t border-[#1E1C1A]/10 grid grid-cols-2 gap-3 text-[12.5px]">
                <div>
                  <span className="block text-[11px] text-[#8A837A]">
                    전시 기간
                  </span>
                  <span className="mt-0.5 block text-[#1E1C1A] font-medium tabular-nums">
                    2026. 12. 9(수) – 14(월)
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-[#8A837A]">
                    전시장 문의
                  </span>
                  <span className="mt-0.5 block text-[#1E1C1A] font-medium tabular-nums">
                    {EXHIBITION_INFO.phone}
                  </span>
                </div>
              </div>

              {/* 주소 복사 & 전화 버튼 */}
              <div className="pt-2 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="min-h-[44px] px-3 inline-flex items-center justify-center gap-1.5 text-[13px] font-medium bg-[#FBF9F5] text-[#1E1C1A] border border-[#1E1C1A]/20 hover:border-[#9E3329] hover:text-[#9E3329] transition-colors whitespace-nowrap"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>주소 복사</span>
                </button>

                <a
                  href={`tel:${EXHIBITION_INFO.phone}`}
                  className="min-h-[44px] px-3 inline-flex items-center justify-center gap-1.5 text-[13px] font-medium bg-[#FBF9F5] text-[#1E1C1A] border border-[#1E1C1A]/20 hover:border-[#9E3329] hover:text-[#9E3329] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>전화 걸기</span>
                </a>
              </div>

              {/* 지도 길찾기 링크 */}
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={EXHIBITION_INFO.naverMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3 inline-flex items-center justify-center text-[13px] font-medium bg-[#2B5D3F] text-[#FBF9F5] hover:bg-[#234C33] transition-colors whitespace-nowrap"
                >
                  네이버지도 길찾기
                </a>

                <a
                  href={EXHIBITION_INFO.kakaoMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-3 inline-flex items-center justify-center text-[13px] font-medium bg-[#E8C547] text-[#1E1C1A] hover:bg-[#DCBA3E] transition-colors whitespace-nowrap"
                >
                  카카오맵 길찾기
                </a>
              </div>
            </div>

            {/* 초대장 공유하기 CTA */}
            <div className="mt-5">
              <button
                type="button"
                onClick={handleShare}
                className="w-full min-h-[48px] px-4 inline-flex items-center justify-center gap-2 text-[14px] font-medium bg-[#9E3329] text-[#FBF9F5] hover:bg-[#862921] transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>지인에게 초대장 공유하기</span>
              </button>
            </div>
          </section>
        </main>

        {/* 조용한 도록 푸터 */}
        <footer className="px-6 py-8 bg-[#F4EFE6]/60 border-t border-[#1E1C1A]/10 text-center space-y-1.5">
          <p className="font-serif-kr text-[13px] font-medium text-[#1E1C1A]">
            제11회 TOK전 · Thursday Oil K반
          </p>
          <p className="text-[11.5px] text-[#8A837A]">
            2026. 12. 9 Wed ~ 12. 14 Mon · 인사아트센터 6층
          </p>
        </footer>
      </div>

      {/* 작품 확대 보기 모달 */}
      <ArtworkModal
        artwork={selectedArtwork}
        onClose={() => setSelectedArtworkId(null)}
        onPrev={handlePrevArtwork}
        onNext={handleNextArtwork}
        currentIndex={selectedIndex}
        totalCount={filteredArtworks.length}
      />

      {/* 클립보드 복사 및 공유 알림 토스트 */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-[400px] px-4 py-3 bg-[#1E1C1A] text-[#FBF9F5] text-[13px] text-center shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
