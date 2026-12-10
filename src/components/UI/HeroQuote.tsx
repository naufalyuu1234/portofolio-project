import { useEffect, useRef, useState } from "react";

type QuoteToken = {
  text: string;
  className: string;
  spaceAfter?: boolean;
};

type QuoteLine = {
  id: string;
  lineClassName?: string;
  tokens: readonly QuoteToken[];
};

const QUOTE_LINES: readonly QuoteLine[] = [
  {
    id: "line-1",
    tokens: [
      {
        text: "I KNEW THAT IF I",
        spaceAfter: true,
        className:
          "bg-linear-to-b from-[#bfb8b0] to-[#d6d0c9] bg-clip-text text-transparent transition-all duration-300 group-hover/typo:from-[#a8a098] group-hover/typo:to-[#c7c0b9]",
      },
      {
        text: "FAILED",
        className:
          "bg-linear-to-b from-[#0a0a0a] via-ink to-[#2e2e2e] bg-clip-text text-transparent drop-shadow-[0_4px_14px_rgba(23,23,23,0.2)] transition-transform duration-300 hover:scale-[1.03]",
      },
    ],
  },
  {
    id: "line-2",
    tokens: [
      {
        text: "I WOULDN'T",
        spaceAfter: true,
        className:
          "bg-linear-to-b from-[#bfb8b0] to-[#d6d0c9] bg-clip-text text-transparent transition-all duration-300 group-hover/typo:from-[#a8a098] group-hover/typo:to-[#c7c0b9]",
      },
      {
        text: "REGRET",
        spaceAfter: true,
        className:
          "bg-linear-to-b from-[#8a827b] to-[#aba39c] bg-clip-text text-transparent transition-all duration-300 hover:from-ink hover:to-neutral-700",
      },
      {
        text: "THAT,",
        className:
          "bg-linear-to-b from-[#bfb8b0] to-[#d6d0c9] bg-clip-text text-transparent transition-all duration-300 group-hover/typo:from-[#a8a098] group-hover/typo:to-[#c7c0b9]",
      },
    ],
  },
  {
    id: "line-3",
    tokens: [
      {
        text: "BUT I KNEW THE",
        spaceAfter: true,
        className:
          "bg-linear-to-b from-[#c7c0b9] to-[#dcd6cf] bg-clip-text text-transparent transition-all duration-300 group-hover/typo:from-[#b0a8a0] group-hover/typo:to-[#cdc6be]",
      },
      {
        text: "ONE THING",
        className:
          "bg-linear-to-b from-[#8a827b] to-[#aba39c] bg-clip-text text-transparent transition-all duration-300 hover:from-ink hover:to-neutral-700",
      },
    ],
  },
  {
    id: "line-4",
    tokens: [
      {
        text: "I MIGHT REGRET IS",
        className:
          "bg-linear-to-b from-[#d8d2cb] to-[#e6e1db] bg-clip-text text-transparent transition-all duration-300 group-hover/typo:from-[#c4bdb5] group-hover/typo:to-[#d8d2cb]",
      },
    ],
  },
  {
    id: "line-5",
    lineClassName: "mt-1.5 text-[1.35em] leading-[0.94]",
    tokens: [
      {
        text: "NOT TRYING.",
        className:
          "bg-linear-to-b from-[#ff6b2b] via-[#e26535] to-accent bg-clip-text text-transparent drop-shadow-[0_6px_22px_rgba(240,101,41,0.38)] transition-transform duration-300 hover:scale-[1.03]",
      },
    ],
  },
];

type IndexedToken = QuoteToken & {
  start: number;
  end: number;
  isVeryLast: boolean;
};

type IndexedLine = {
  id: string;
  lineClassName?: string;
  tokens: readonly IndexedToken[];
};

const { INDEXED_LINES, TOTAL_CHARS } = (() => {
  let cursor = 0;
  const lines: IndexedLine[] = [];

  for (const line of QUOTE_LINES) {
    const tokens: IndexedToken[] = line.tokens.map((token) => {
      const start = cursor;
      const end = start + token.text.length;
      cursor = end;
      return { ...token, start, end, isVeryLast: false };
    });
    lines.push({
      id: line.id,
      lineClassName: line.lineClassName,
      tokens,
    });
  }

  const lastLine = lines[lines.length - 1];
  const lastToken = lastLine?.tokens[lastLine.tokens.length - 1];
  if (lastToken) {
    lastToken.isVeryLast = true;
  }

  return { INDEXED_LINES: lines, TOTAL_CHARS: cursor };
})();

const BASE_TYPO_CLASS =
  "text-left font-display text-[28px] leading-[1.04] font-bold tracking-[-0.015em] uppercase sm:text-[38px] lg:text-[34px] xl:text-[44px] 2xl:text-[54px]";

function TypingCursor({ isFinished }: { isFinished: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`ml-0.5 inline-block h-[0.82em] w-[0.09em] translate-y-[0.06em] rounded-xs bg-accent align-baseline ${
        isFinished ? "animate-[caret-blink_0.85s_infinite]" : ""
      }`}
    />
  );
}

export function HeroQuote() {
  const containerRef = useRef<HTMLElement>(null);

  const [typedCount, setTypedCount] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? TOTAL_CHARS
      : 0,
  );
  const [hasEnteredView, setHasEnteredView] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [cursorHidden, setCursorHidden] = useState(false);

  useEffect(() => {
    if (hasEnteredView) return;

    const target = containerRef.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      const fallbackTimer = window.setTimeout(() => setHasEnteredView(true), 0);
      return () => window.clearTimeout(fallbackTimer);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -72px 0px",
      },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [hasEnteredView]);

  useEffect(() => {
    if (!hasEnteredView) return;

    if (typedCount >= TOTAL_CHARS) {
      const hideTimer = window.setTimeout(() => setCursorHidden(true), 1400);
      return () => window.clearTimeout(hideTimer);
    }

    const delay = typedCount === 0 ? 180 : 28;
    const timer = window.setTimeout(() => {
      setTypedCount((prev) => Math.min(prev + 1, TOTAL_CHARS));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [hasEnteredView, typedCount]);

  const isComplete = typedCount >= TOTAL_CHARS;

  return (
    <aside
      ref={containerRef}
      aria-label="I knew that if I failed I wouldn't regret that, but I knew the one thing I might regret is not trying."
      className="group/typo flex w-full select-none items-center justify-start lg:justify-end"
    >
      <div className="relative">
        {/* Elemen tak terlihat untuk menjaga ukuran ruang agar layout tidak bergeser saat mengetik */}
        <blockquote aria-hidden="true" className={`invisible ${BASE_TYPO_CLASS}`}>
          {INDEXED_LINES.map((line) => (
            <span
              key={line.id}
              className={`block sm:whitespace-nowrap ${line.lineClassName ?? ""}`}
            >
              {line.tokens.map((token) => (
                <span
                  key={token.text}
                  className={`inline-block ${token.spaceAfter ? "mr-[0.2em]" : ""}`}
                >
                  {token.text}
                </span>
              ))}
            </span>
          ))}
        </blockquote>

        {/* Lapisan aktif animasi menulis */}
        <blockquote
          aria-hidden="true"
          className={`absolute inset-0 ${BASE_TYPO_CLASS}`}
        >
          {INDEXED_LINES.map((line) => (
            <span
              key={line.id}
              className={`block sm:whitespace-nowrap ${line.lineClassName ?? ""}`}
            >
              {line.tokens.map((token) => {
                const visibleChars = Math.max(
                  0,
                  Math.min(token.text.length, typedCount - token.start),
                );
                const isWordComplete = visibleChars === token.text.length;
                const isCursorActiveHere =
                  hasEnteredView &&
                  !cursorHidden &&
                  ((typedCount >= token.start && typedCount < token.end) ||
                    (isComplete && token.isVeryLast));

                return (
                  <span
                    key={token.text}
                    className={`inline ${
                      isWordComplete && token.spaceAfter ? "mr-[0.2em]" : ""
                    }`}
                  >
                    {visibleChars > 0 && (
                      <span className={`inline-block ${token.className}`}>
                        {token.text.slice(0, visibleChars)}
                      </span>
                    )}
                    {isCursorActiveHere && (
                      <TypingCursor isFinished={isComplete} />
                    )}
                  </span>
                );
              })}
            </span>
          ))}
        </blockquote>
      </div>
    </aside>
  );
}
