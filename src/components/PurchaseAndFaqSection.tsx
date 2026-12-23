import { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import {
  PRODUCT,
  isPriceConfirmed,
  isPurchaseUrlConfirmed,
  isUnconfirmed,
  resolveText,
} from '../data/product';

export function PurchaseAndFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const purchaseItems = [
    { label: '価格', value: PRODUCT.price, isPrice: true },
    { label: '送料', value: PRODUCT.shippingFee, isPrice: false },
    { label: '発送時期', value: PRODUCT.shippingSchedule, isPrice: false },
    { label: '返品条件', value: PRODUCT.returnPolicy, isPrice: false },
    { label: '在庫状況', value: PRODUCT.stockStatus, isPrice: false },
  ];

  return (
    <>
      {/* 購入 */}
      <section
        id="purchase"
        className="border-y border-[#F2EFE8]/10 bg-[#0B0B0E] px-5 py-20 sm:px-8 md:px-12 md:py-28 lg:px-16"
      >
        <div className="mx-auto w-full max-w-2xl">
          <h2 className="heading-edge font-serif text-2xl font-bold tracking-[0.06em] text-[#F2EFE8] sm:text-3xl">
            購入
          </h2>

          <p className="mt-5 font-serif text-lg font-bold tracking-[0.04em] text-[#F2EFE8]">
            {PRODUCT.productName}
          </p>

          <ul className="mt-6 space-y-4 border-y border-[#F2EFE8]/12 py-6">
            {purchaseItems.map((item) => {
              const pending = isUnconfirmed(item.value);
              return (
                <li
                  key={item.label}
                  className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <span className="text-sm text-[#B5B0A5]">{item.label}</span>
                  <span
                    className={`text-sm font-medium ${
                      item.isPrice
                        ? 'tabular-nums font-serif text-lg font-bold text-[#C8A24A]'
                        : pending
                          ? 'text-[#B5B0A5]'
                          : 'text-[#F2EFE8]'
                    }`}
                  >
                    {resolveText(item.value)}
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="mt-8">
            {isPurchaseUrlConfirmed ? (
              <a
                href={PRODUCT.purchaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 bg-[#C8A24A] px-8 py-3.5 text-sm font-bold tracking-[0.12em] text-[#08080A] transition-colors hover:bg-[#D8B562] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A] sm:w-auto sm:min-w-[260px]"
              >
                <span>購入ページへ進む</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <div>
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex min-h-[52px] w-full cursor-not-allowed items-center justify-center border border-[#F2EFE8]/20 bg-[#17171B] px-8 py-3.5 text-sm font-medium tracking-[0.12em] text-[#B5B0A5] sm:w-auto sm:min-w-[260px]"
                >
                  販売開始前
                </button>
                <p className="mt-3 text-xs leading-relaxed text-[#B5B0A5]">
                  販売ページURL・価格・配送条件が確定次第、こちらから購入できます。
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* よくある質問 */}
      <section
        id="faq"
        className="mx-auto w-full max-w-2xl px-5 py-20 sm:px-8 md:px-12 md:py-28 lg:px-16"
      >
        <h2 className="heading-edge font-serif text-2xl font-bold tracking-[0.06em] text-[#F2EFE8] sm:text-3xl">
          よくある質問
        </h2>

        <div className="mt-8 divide-y divide-[#F2EFE8]/12 border-y border-[#F2EFE8]/12">
          {PRODUCT.faqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="flex min-h-[52px] w-full items-center justify-between gap-4 py-4 text-left text-sm font-medium leading-relaxed text-[#F2EFE8] transition-colors hover:text-[#F2EFE8]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A] sm:text-[15px]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#B5B0A5] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${faq.id}`}
                    className="pb-5 pr-6 text-sm leading-[1.85] text-[#B5B0A5]"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

/**
 * 下部固定の購入バー（スマホのみ・価格が確定しているときだけ表示）
 */
export function StickyMobileBuyBar() {
  if (!isPriceConfirmed) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#F2EFE8]/12 bg-[#08080A]/95 px-4 py-2.5 backdrop-blur-sm md:hidden">
      <div className="mx-auto flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[11px] text-[#B5B0A5]">
            {PRODUCT.productName}
          </p>
          <p className="tabular-nums font-serif text-base font-bold text-[#C8A24A]">
            {resolveText(PRODUCT.price)}
          </p>
        </div>

        {isPurchaseUrlConfirmed ? (
          <a
            href={PRODUCT.purchaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap bg-[#C8A24A] px-5 text-xs font-bold tracking-[0.1em] text-[#08080A] transition-colors hover:bg-[#D8B562] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
          >
            購入へ
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex min-h-[44px] shrink-0 cursor-not-allowed items-center justify-center whitespace-nowrap border border-[#F2EFE8]/20 bg-[#17171B] px-5 text-xs font-medium text-[#B5B0A5]"
          >
            販売開始前
          </button>
        )}
      </div>
    </div>
  );
}
