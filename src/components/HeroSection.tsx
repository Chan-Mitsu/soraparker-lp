import { ArrowDown } from 'lucide-react';
import {
  PRODUCT,
  isPriceConfirmed,
  isPurchaseUrlConfirmed,
  resolveText,
} from '../data/product';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const priceText = resolveText(PRODUCT.price);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#08080A]"
    >
      {/* Background key visual */}
      <div className="absolute inset-0 z-0">
        <ResilientImage
          src={PRODUCT.heroImage.src}
          alt={PRODUCT.heroImage.alt}
          loading="eager"
          decoding="sync"
          fallbackLabel={PRODUCT.brandName}
          className="h-full w-full object-cover object-[50%_28%] md:object-center"
        />
        {/* Measured scrims strictly for contrast while preserving hero artwork */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#08080A]/80 via-transparent to-[#08080A]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[56%] bg-gradient-to-t from-[#08080A] via-[#08080A]/85 to-transparent"
        />
      </div>

      {/* Minimal top header */}
      <header className="relative z-10 flex w-full items-center justify-between gap-4 px-5 pt-5 pb-4 sm:px-8 md:px-12 lg:px-16">
        <a
          href="#top"
          className="whitespace-nowrap shrink-0 font-serif text-xs font-semibold tracking-[0.14em] text-[#F2EFE8]/95 transition-opacity hover:opacity-80 sm:text-sm sm:tracking-[0.2em]"
        >
          {PRODUCT.brandName}
        </a>

        <nav
          aria-label="ページ内ナビゲーション"
          className="hidden items-center gap-6 md:flex"
        >
          <a
            href="#gallery"
            className="whitespace-nowrap shrink-0 text-xs tracking-[0.12em] text-[#F2EFE8]/80 transition-colors hover:text-[#F2EFE8]"
          >
            ギャラリー
          </a>
          <a
            href="#specs"
            className="whitespace-nowrap shrink-0 text-xs tracking-[0.12em] text-[#F2EFE8]/80 transition-colors hover:text-[#F2EFE8]"
          >
            仕様
          </a>
          <a
            href="#video"
            className="whitespace-nowrap shrink-0 text-xs tracking-[0.12em] text-[#F2EFE8]/80 transition-colors hover:text-[#F2EFE8]"
          >
            試合映像
          </a>
          <a
            href="#faq"
            className="whitespace-nowrap shrink-0 text-xs tracking-[0.12em] text-[#F2EFE8]/80 transition-colors hover:text-[#F2EFE8]"
          >
            よくある質問
          </a>
        </nav>

        <a
          href="#purchase"
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap px-3 text-xs font-medium tracking-[0.12em] text-[#F2EFE8]/90 underline decoration-[#C8A24A]/80 underline-offset-8 transition-colors hover:text-[#F2EFE8] md:hidden"
        >
          購入情報
        </a>
      </header>

      {/* Bottom anchor content: product name, price, and primary route */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 pt-24 pb-10 sm:px-8 md:px-12 md:pb-14 lg:px-16">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
          <div className="max-w-xl">
            <h1 className="font-serif text-[clamp(2rem,5.2vw,3.5rem)] font-bold leading-[1.18] tracking-[0.04em] text-[#F2EFE8] [text-wrap:balance]">
              {PRODUCT.productName}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-xs tracking-[0.12em] text-[#B5B0A5]">価格</span>
              <span className="tabular-nums font-serif text-xl font-bold tracking-[0.04em] text-[#C8A24A] sm:text-2xl">
                {priceText}
              </span>
              {!isPriceConfirmed && (
                <span className="text-xs text-[#B5B0A5]">・価格確定後に公開</span>
              )}
            </div>
          </div>

          <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center md:shrink-0">
            {isPurchaseUrlConfirmed ? (
              <a
                href={PRODUCT.purchaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap bg-[#C8A24A] px-8 py-3 text-sm font-bold tracking-[0.1em] text-[#08080A] transition-colors hover:bg-[#D8B562] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
              >
                購入ページへ
              </a>
            ) : (
              <a
                href="#purchase"
                className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap border border-[#C8A24A] bg-[#08080A]/70 px-7 py-3 text-sm font-bold tracking-[0.1em] text-[#C8A24A] transition-colors hover:bg-[#C8A24A]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
              >
                販売情報を確認
              </a>
            )}

            <a
              href="#gallery"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap px-4 py-2 text-xs tracking-[0.12em] text-[#F2EFE8]/85 transition-colors hover:text-[#F2EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2EFE8]"
            >
              <span>商品写真を見る</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
