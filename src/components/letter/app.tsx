import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import clsx from "clsx";
import { ArrowLeft, ArrowRight, BookOpen, Download, X } from "lucide-react";
import { ChapterView } from "@/components/letter/chapters";
import { LetterDocument } from "@/components/letter/document";
import { CoachMark, GoldSeal, NightPattern, Rule } from "@/components/letter/marks";
import { CHAPTERS, type ResponseId } from "@/lib/letter";

const STORAGE_KEY = "amanah-letter-v1";

type Store = {
  opened: boolean;
  chapter: number;
  response: ResponseId | null;
  note: string;
  stampedAt: string | null;
};

const DEFAULT_STORE: Store = {
  opened: false,
  chapter: 0,
  response: null,
  note: "",
  stampedAt: null,
};

function sanitize(value: unknown): Store {
  if (!value || typeof value !== "object") return DEFAULT_STORE;
  const raw = value as Partial<Store>;
  const response =
    raw.response === "hear" || raw.response === "quiet" || raw.response === "talk" ? raw.response : null;
  const chapter =
    typeof raw.chapter === "number" && raw.chapter >= 0 && raw.chapter < CHAPTERS.length
      ? Math.floor(raw.chapter)
      : 0;
  return {
    opened: raw.opened === true,
    chapter,
    response,
    note: typeof raw.note === "string" ? raw.note.slice(0, 600) : "",
    stampedAt: typeof raw.stampedAt === "string" ? raw.stampedAt : null,
  };
}

function Cover({
  leaving,
  onCommit,
  onDone,
}: {
  leaving: boolean;
  onCommit: () => void;
  onDone: () => void;
}) {
  const [dy, setDy] = useState(0);
  const [dragging, setDragging] = useState(false);
  const done = useRef(false);

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    onDone();
  }, [onDone]);

  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(finish, 800);
    return () => window.clearTimeout(timer);
  }, [leaving, finish]);

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (leaving) return;
    const startY = event.clientY;
    const startX = event.clientX;
    let last = 0;
    let travel = 0;

    function move(ev: PointerEvent) {
      const mx = ev.clientX - startX;
      const my = ev.clientY - startY;
      travel = Math.max(travel, Math.hypot(mx, my));
      last = Math.max(-150, Math.min(0, my));
      setDy(last);
      setDragging(true);
    }

    function up() {
      cleanup();
      if (last < -88 || travel < 14) onCommit();
      else {
        setDy(0);
        setDragging(false);
      }
    }

    function cleanup() {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    }

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }

  return (
    <section
      className={clsx("absolute inset-0 z-20 flex h-dvh flex-col overflow-hidden bg-ink", leaving && "cover-leave")}
      onAnimationEnd={(event) => {
        if (event.animationName === "cover-leave") finish();
      }}
    >
      <div className="pointer-events-none absolute inset-3 rounded-sm border border-gold/35 sm:inset-5" />
      <div className="pointer-events-none absolute inset-5 border border-gold/15 sm:inset-7" />
      <NightPattern />
      <div className="horizon pointer-events-none absolute inset-x-0 bottom-0 h-40" aria-hidden="true" />
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-8 text-center">
        <Rule light className="mb-8 w-48" />
        <h1 className="font-display text-6xl leading-none font-medium text-cream">
          2027
          <span className="mt-2 block text-5xl">Plan for</span>
          <span className="mt-2 block text-5xl text-gold-soft italic">Myself</span>
        </h1>
        <p className="mt-6 font-display text-lg text-cream">
          Discipline <span className="text-gold">·</span> Focus <span className="text-gold">·</span> Consistency
        </p>
      </div>
      <div className="relative z-10 flex flex-col items-center px-6 pb-16 safe-bottom">
        <div
          role="button"
          tabIndex={0}
          aria-label="Open the letter. Drag the seal upward, or press enter."
          className="relative touch-none rounded-full"
          onPointerDown={onPointerDown}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onCommit();
            }
          }}
        >
          <CoachMark />
          <div className={clsx(!dragging && "transition-transform duration-500 ease-out")} style={{ transform: `translateY(${dy}px)` }}>
            <GoldSeal label="2027" className="size-28" />
          </div>
        </div>
        <p className="mt-4 text-sm text-mist">Drag the seal up. A tap opens it too.</p>
      </div>
    </section>
  );
}

function Reader({
  index,
  paused,
  store,
  onIndex,
  onRespond,
  onNote,
  onOpenLetter,
}: {
  index: number;
  paused: boolean;
  store: Store;
  onIndex: (index: number) => void;
  onRespond: (id: ResponseId | null) => void;
  onNote: (note: string) => void;
  onOpenLetter: () => void;
}) {
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [hint, setHint] = useState(true);
  const [coachBook, setCoachBook] = useState(false);
  const dxRef = useRef(0);
  const last = CHAPTERS.length - 1;

  const go = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(last, next));
      dxRef.current = 0;
      setDx(0);
      setDragging(false);
      if (clamped !== 0) setHint(false);
      onIndex(clamped);
    },
    [last, onIndex],
  );

  useEffect(() => {
    try {
      if (localStorage.getItem("amanah-coach-book") !== "1") setCoachBook(true);
    } catch {
      setCoachBook(true);
    }
  }, []);

  useEffect(() => {
    if (paused) return;
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, [role=slider], [data-noswipe]")) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(index + 1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(index - 1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paused, index, go]);

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement | null;
    if (target?.closest("button, a, input, textarea, [data-noswipe]")) return;
    const startX = event.clientX;
    const startY = event.clientY;
    let locked: "x" | "y" | null = null;
    let moved = 0;

    function move(ev: PointerEvent) {
      const mx = ev.clientX - startX;
      const my = ev.clientY - startY;
      if (!locked) {
        if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
        locked = Math.abs(mx) > Math.abs(my) * 1.15 ? "x" : "y";
        if (locked === "y") {
          cleanup();
          return;
        }
        setDragging(true);
      }
      let next = mx;
      if ((index === 0 && mx > 0) || (index === last && mx < 0)) next *= 0.32;
      moved = next;
      dxRef.current = next;
      setDx(next);
    }

    function up() {
      if (locked === "x") {
        if (moved <= -64) go(index + 1);
        else if (moved >= 64) go(index - 1);
        else {
          dxRef.current = 0;
          setDx(0);
          setDragging(false);
        }
      }
      cleanup();
    }

    function cleanup() {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    }

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }

  const chapter = CHAPTERS[index] ?? CHAPTERS[0];

  return (
    <div className="flex h-dvh flex-col">
      <h1 className="sr-only">2027 Plan for Myself</h1>
      <header className="flex items-center justify-between gap-3 px-4 pt-4 pb-2">
        <div>
          <p className="kicker text-gold-soft">Amanah</p>
          <p className="font-display text-2xl leading-none text-cream">{chapter.label}</p>
        </div>
        <p className="sr-only" aria-live="polite">
          {chapter.label}, page {index + 1} of {CHAPTERS.length}
        </p>
        <div className="flex items-center">
          <p className="font-sans text-sm text-mist tabular-nums">
            {index + 1} / {CHAPTERS.length}
          </p>
          <button
            type="button"
            aria-label="Read the full letter"
            onClick={() => {
              try {
                localStorage.setItem("amanah-coach-book", "1");
              } catch {
                /* ignore */
              }
              setCoachBook(false);
              onOpenLetter();
            }}
            className="relative flex size-11 items-center justify-center rounded-full text-cream"
          >
            {coachBook ? <CoachMark /> : null}
            <BookOpen className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Save a copy of the letter"
            onClick={() => window.print()}
            className="flex size-11 items-center justify-center rounded-full text-cream"
          >
            <Download className="size-5" />
          </button>
        </div>
      </header>
      <div className="paper mx-3 mb-2 flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl sm:mx-auto sm:w-full sm:max-w-xl">
        <div className="px-6 pt-5">
          <Rule />
        </div>
        <div className="min-h-0 flex-1 overflow-hidden" onPointerDown={onPointerDown}>
          <div
            className="grid h-full"
            style={{
              width: "100%",
              gridAutoFlow: "column",
              gridAutoColumns: "100%",
              gridTemplateRows: "100%",
              transform: `translate3d(calc(${-index * 100}% + ${dx}px), 0, 0)`,
              transition: dragging ? "none" : "transform 460ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {CHAPTERS.map((item, itemIndex) => (
              <section
                key={item.id}
                className="h-full min-h-0 touch-pan-y overflow-y-auto overscroll-contain"
                aria-hidden={itemIndex !== index}
                inert={itemIndex !== index}
              >
                <ChapterView
                  id={item.id}
                  response={store.response}
                  note={store.note}
                  stampedAt={store.stampedAt}
                  onRespond={onRespond}
                  onNote={onNote}
                  onOpenLetter={onOpenLetter}
                  showHint={hint}
                />
              </section>
            ))}
          </div>
        </div>
      </div>
      <nav className="flex items-center px-2 safe-bottom" aria-label="Letter pages">
        <button
          type="button"
          aria-label="Previous page"
          disabled={index === 0}
          onClick={() => go(index - 1)}
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-cream disabled:opacity-30"
        >
          <ArrowLeft className="size-5" />
        </button>
        <div className="grid flex-1 grid-cols-7">
          {CHAPTERS.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              aria-current={itemIndex === index ? "step" : undefined}
              onClick={() => go(itemIndex)}
              className="flex h-11 items-center justify-center"
            >
              <span
                className={clsx(
                  "block rounded-full",
                  itemIndex === index ? "h-1.5 w-6 bg-gold" : "size-1.5 bg-gold/40",
                )}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label={index === last ? "Back to the first page" : "Next page"}
          onClick={() => go(index === last ? 0 : index + 1)}
          className="flex size-11 shrink-0 items-center justify-center rounded-full text-cream"
        >
          <ArrowRight className="size-5" />
        </button>
      </nav>
    </div>
  );
}

export function LetterApp() {
  const [store, setStore] = useState<Store>(DEFAULT_STORE);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"sealed" | "open">("sealed");
  const [showCover, setShowCover] = useState(true);
  const [letterOpen, setLetterOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const update = useCallback((partial: Partial<Store>) => {
    setStore((prev) => {
      const next = { ...prev, ...partial };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        /* private mode */
      }
      return next;
    });
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const stored = sanitize(JSON.parse(raw));
      setStore(stored);
      if (stored.opened) {
        setIndex(stored.chapter);
        setPhase("open");
        setShowCover(false);
      }
    } catch {
      /* ignore broken storage */
    }
  }, []);

  useEffect(() => {
    if (!letterOpen) return;
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setLetterOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [letterOpen]);

  const onIndex = useCallback(
    (next: number) => {
      setIndex(next);
      update({ chapter: next, opened: true });
    },
    [update],
  );

  const onRespond = useCallback(
    (id: ResponseId | null) => {
      update({ response: id, stampedAt: id ? new Date().toISOString() : null });
    },
    [update],
  );

  const finishCover = useCallback(() => setShowCover(false), []);

  return (
    <>
      <div className="screen-only relative h-dvh overflow-hidden bg-ink text-cream">
        <NightPattern />
        {phase === "open" && (
          <Reader
            index={index}
            paused={letterOpen}
            store={store}
            onIndex={onIndex}
            onRespond={onRespond}
            onNote={(note) => update({ note })}
            onOpenLetter={() => setLetterOpen(true)}
          />
        )}
        {showCover && (
          <Cover
            leaving={phase === "open"}
            onCommit={() => {
              update({ opened: true });
              setPhase("open");
            }}
            onDone={finishCover}
          />
        )}
        {letterOpen && (
          <div className="absolute inset-0 z-30 flex flex-col bg-ink/80 p-3 sm:p-6" role="presentation">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="full-letter-title"
              className="paper mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col overflow-hidden rounded-2xl"
            >
              <div className="flex items-center justify-between px-5 pt-4">
                <p id="full-letter-title" className="kicker text-mute">
                  The letter, in full
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  aria-label="Close the letter"
                  onClick={() => setLetterOpen(false)}
                  className="flex size-11 items-center justify-center rounded-full text-ink"
                >
                  <X className="size-5" />
                </button>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-2 pb-10 sm:px-10">
                <LetterDocument />
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="print-sheet hidden px-6 py-8">
        <LetterDocument />
      </div>
    </>
  );
}
