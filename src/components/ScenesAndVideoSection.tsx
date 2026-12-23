import { useState } from 'react';
import {
  Dumbbell,
  ExternalLink,
  Footprints,
  Play,
  Trophy,
  X,
} from 'lucide-react';
import { PRODUCT, type WearingScene } from '../data/product';

function SceneIcon({ id }: { id: WearingScene['id'] }) {
  const iconClass = 'h-5 w-5 text-[#F2EFE8]';
  switch (id) {
    case 'gym':
      return <Dumbbell className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'street':
      return <Footprints className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'match':
      return <Trophy className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function ScenesAndVideoSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      {/* 着用シーン */}
      <section
        id="scenes"
        className="border-t border-[#F2EFE8]/10 bg-[#0B0B0E] px-5 py-20 sm:px-8 md:px-12 md:py-24 lg:px-16"
      >
        <div className="mx-auto w-full max-w-[1200px]">
          <h2 className="heading-edge font-serif text-2xl font-bold tracking-[0.06em] text-[#F2EFE8] sm:text-3xl">
            着用シーン
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {PRODUCT.scenes.map((scene) => (
              <div
                key={scene.id}
                className="flex flex-col gap-3 border-t border-[#F2EFE8]/12 pt-6"
              >
                <div className="flex items-center gap-3">
                  <SceneIcon id={scene.id} />
                  <h3 className="font-serif text-lg font-bold tracking-[0.06em] text-[#F2EFE8]">
                    {scene.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#B5B0A5]">
                  {scene.line}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 試合動画 */}
      <section
        id="video"
        className="mx-auto w-full max-w-[1000px] px-5 py-20 sm:px-8 md:px-12 md:py-28 lg:px-16"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="heading-edge font-serif text-2xl font-bold tracking-[0.06em] text-[#F2EFE8] sm:text-3xl">
              試合動画
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#B5B0A5]">
              {PRODUCT.video.description}
            </p>
          </div>

          <a
            href={PRODUCT.video.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap text-xs tracking-[0.08em] text-[#F2EFE8]/85 underline decoration-[#F2EFE8]/30 underline-offset-4 transition-colors hover:text-[#F2EFE8] hover:decoration-[#F2EFE8]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
          >
            <span>YouTubeで開く</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 bg-[#111114]">
          {isVideoOpen ? (
            <div>
              <div className="flex items-center justify-between border-b border-[#F2EFE8]/10 px-4 py-2.5">
                <span className="text-xs tracking-[0.06em] text-[#B5B0A5]">
                  {PRODUCT.video.title}
                </span>
                <button
                  type="button"
                  onClick={() => setIsVideoOpen(false)}
                  aria-label="動画を閉じる"
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-xs text-[#F2EFE8] transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>閉じる</span>
                </button>
              </div>
              <div className="relative aspect-video w-full bg-[#08080A]">
                <iframe
                  src={PRODUCT.video.embedUrl}
                  title={PRODUCT.video.title}
                  className="absolute inset-0 h-full w-full border-0"
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsVideoOpen(true)}
              aria-label="試合動画を読み込んで開く"
              className="group flex aspect-video w-full flex-col items-center justify-center gap-4 border border-[#F2EFE8]/12 bg-gradient-to-br from-[#141418] via-[#0D0D10] to-[#08080A] px-6 text-center transition-colors hover:border-[#C8A24A]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#C8A24A] text-[#C8A24A] transition-transform duration-200 group-hover:scale-105">
                <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
              </span>
              <div>
                <p className="font-serif text-base font-bold tracking-[0.06em] text-[#F2EFE8] sm:text-lg">
                  {PRODUCT.video.title}
                </p>
                <p className="mt-1 text-xs tracking-[0.08em] text-[#B5B0A5]">
                  タップして動画を再生（自動再生なし）
                </p>
              </div>
            </button>
          )}
        </div>

        <p className="mt-3 text-xs text-[#B5B0A5]">
          再生できない場合は右上の「YouTubeで開く」をご利用ください。
        </p>
      </section>
    </>
  );
}
