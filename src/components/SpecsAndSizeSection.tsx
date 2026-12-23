import { Mail } from 'lucide-react';
import {
  PENDING_LABEL,
  PRODUCT,
  isContactUrlConfirmed,
  isSizeChartReady,
  isUnconfirmed,
  resolveText,
} from '../data/product';

export function StorySection() {
  return (
    <section
      id="story"
      className="border-y border-[#F2EFE8]/10 bg-[#0B0B0E] px-5 py-20 sm:px-8 md:px-12 md:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="brush-accent text-[clamp(1.75rem,4.8vw,2.75rem)] leading-[1.35] text-[#F2EFE8]">
          {PRODUCT.tagline}
        </h2>

        <div className="mx-auto mt-3 h-[2px] w-16 bg-[#C8A24A]" aria-hidden="true" />

        <div className="mt-8 space-y-3 text-[15px] leading-[1.85] text-[#F2EFE8]/85 sm:text-base">
          {PRODUCT.storyLines.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SpecsAndSizeSection() {
  return (
    <section
      id="specs"
      className="mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8 md:px-12 md:py-28 lg:px-16"
    >
      <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
        {/* 仕様 */}
        <div>
          <h2 className="heading-edge font-serif text-2xl font-bold tracking-[0.06em] text-[#F2EFE8] sm:text-3xl">
            仕様
          </h2>

          <dl className="mt-8 divide-y divide-[#F2EFE8]/12 border-y border-[#F2EFE8]/12">
            {PRODUCT.specs.map((row) => {
              const pending = isUnconfirmed(row.value);
              return (
                <div
                  key={row.label}
                  className="grid grid-cols-[7.5rem_1fr] items-baseline gap-4 py-4 sm:grid-cols-[9rem_1fr]"
                >
                  <dt className="text-sm text-[#B5B0A5]">{row.label}</dt>
                  <dd
                    className={`text-sm font-medium ${
                      pending ? 'text-[#B5B0A5]' : 'text-[#F2EFE8]'
                    }`}
                  >
                    {resolveText(row.value)}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>

        {/* サイズ表 */}
        <div id="size-chart">
          <h2 className="heading-edge font-serif text-2xl font-bold tracking-[0.06em] text-[#F2EFE8] sm:text-3xl">
            サイズ表
          </h2>

          {isSizeChartReady ? (
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[320px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-y border-[#F2EFE8]/15 text-xs tracking-[0.08em] text-[#B5B0A5]">
                    <th className="py-3 pr-3 font-medium">サイズ</th>
                    <th className="px-3 py-3 text-right font-medium">身幅</th>
                    <th className="px-3 py-3 text-right font-medium">着丈</th>
                    <th className="px-3 py-3 text-right font-medium">肩幅</th>
                    <th className="py-3 pl-3 text-right font-medium">袖丈</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2EFE8]/10">
                  {PRODUCT.sizeChart.map((row) => (
                    <tr key={row.size} className="text-[#F2EFE8]">
                      <td className="py-3.5 pr-3 font-medium">{row.size}</td>
                      <td className="tabular-nums px-3 py-3.5 text-right">{row.width}</td>
                      <td className="tabular-nums px-3 py-3.5 text-right">{row.length}</td>
                      <td className="tabular-nums px-3 py-3.5 text-right">{row.shoulder}</td>
                      <td className="tabular-nums py-3.5 pl-3 text-right">{row.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-xs text-[#B5B0A5]">単位：cm</p>
            </div>
          ) : (
            <div className="mt-8 border-y border-[#F2EFE8]/12 py-8">
              <p className="text-base font-medium tracking-[0.04em] text-[#F2EFE8]">
                サイズ表は{PENDING_LABEL}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#B5B0A5]">
                身幅・着丈・肩幅・袖丈の実寸が確定し次第、こちらに掲載します。
              </p>

              <div className="mt-6">
                {isContactUrlConfirmed ? (
                  <a
                    href={PRODUCT.contactUrl}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#F2EFE8]/25 px-5 py-2.5 text-sm text-[#F2EFE8] transition-colors hover:border-[#F2EFE8]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8A24A]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>サイズについて問い合わせる</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center gap-2 border border-[#F2EFE8]/15 px-5 py-2.5 text-sm text-[#B5B0A5]"
                  >
                    <Mail className="h-4 w-4 opacity-70" aria-hidden="true" />
                    <span>お問い合わせ窓口（{PENDING_LABEL}）</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
