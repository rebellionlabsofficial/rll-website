// A sample golf club homepage on a phone, drawn in HTML rather than a
// screenshot so it stays sharp and uses no club's name, logo or photos.
// Decorative: the caption says what it is, and screen readers skip the mock-up.

const FEES = [
  { label: "Weekday", value: "€45" },
  { label: "Weekend", value: "€55" },
  { label: "Societies", value: "Enquire" },
];

export default function GolfSitePreview() {
  return (
    <figure className="mx-auto w-full max-w-[300px]">
      <div
        aria-hidden="true"
        className="relative rounded-[2.6rem] bg-[#1b1b1e] p-[9px] shadow-phone ring-1 ring-white/10"
      >
        <div className="overflow-clip rounded-[2.15rem] bg-[#f6f4ee] text-[#14261b]">
          {/* Status bar */}
          <div className="flex items-center justify-between bg-[#0f3d24] px-6 pb-1 pt-3 text-[10px] font-semibold text-white">
            <span>9:41</span>
            <span className="h-[18px] w-[72px] rounded-full bg-black" />
            <span className="tracking-tight">5G</span>
          </div>

          {/* Header */}
          <div className="flex items-center justify-between bg-[#0f3d24] px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#e2b53a] text-[10px] font-bold text-[#0f3d24]">
                GC
              </span>
              <span className="text-[13px] font-semibold tracking-tight">
                Your Golf Club
              </span>
            </div>
            <span className="flex flex-col gap-[3px]">
              <span className="h-[2px] w-4 rounded bg-white" />
              <span className="h-[2px] w-4 rounded bg-white" />
              <span className="h-[2px] w-4 rounded bg-white" />
            </span>
          </div>

          {/* Hero: a fairway drawn in SVG instead of a photo */}
          <div className="relative h-[168px] overflow-clip bg-[#1d6b3c]">
            <svg
              viewBox="0 0 300 168"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full"
            >
              <rect width="300" height="168" fill="#9fc7e8" />
              <path d="M0 70 Q80 40 160 62 T300 52 V168 H0Z" fill="#2f7d47" />
              <path d="M0 96 Q90 70 170 92 T300 86 V168 H0Z" fill="#3f9657" />
              <path
                d="M40 168 Q120 112 210 104 Q250 100 300 108 V168Z"
                fill="#5cb06f"
              />
              <ellipse cx="226" cy="104" rx="26" ry="7" fill="#7ccc8a" />
              <line
                x1="228"
                y1="104"
                x2="228"
                y2="80"
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <path d="M228 80 L242 85 L228 90Z" fill="#e2b53a" />
              <circle cx="60" cy="58" r="14" fill="#2a6b3f" />
              <circle cx="82" cy="54" r="11" fill="#245e37" />
            </svg>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-4 pb-3 pt-10 text-white">
              <p className="text-[17px] font-semibold leading-tight tracking-tight">
                18 holes, visitors welcome
              </p>
              <span className="mt-2 inline-block rounded-full bg-[#e2b53a] px-3 py-1.5 text-[11px] font-semibold text-[#0f3d24]">
                Book a tee time
              </span>
            </div>
          </div>

          {/* Green fees */}
          <div className="px-4 pt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5b6b60]">
              Green fees
            </p>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {FEES.map((fee) => (
                <div
                  key={fee.label}
                  className="rounded-lg border border-[#e2ded3] bg-white px-2 py-2"
                >
                  <p className="text-[9px] text-[#5b6b60]">{fee.label}</p>
                  <p className="text-[13px] font-semibold">{fee.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Course status and quick links */}
          <div className="px-4 pb-5 pt-3">
            <div className="flex items-center gap-2 rounded-lg bg-[#e6f2e8] px-3 py-2 text-[11px]">
              <span className="h-2 w-2 rounded-full bg-[#2f9a4f]" />
              <span className="font-semibold">Course open</span>
              <span className="text-[#5b6b60]">· greens in play</span>
            </div>
            <ul className="mt-3 divide-y divide-[#e2ded3] rounded-lg border border-[#e2ded3] bg-white text-[12px]">
              {[
                "Society outings",
                "Membership",
                "Results and competitions",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center justify-between px-3 py-2"
                >
                  {item}
                  <span className="text-[#5b6b60]">›</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <figcaption className="mt-5 text-center text-sm leading-relaxed text-ink-muted">
        A sample design. Yours is built in your club&apos;s colours, with your
        own photos and course.
      </figcaption>
    </figure>
  );
}
