import { useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";
import clsx from "clsx";
import { ArrowRight, Moon, Sun } from "lucide-react";
import { askLetter } from "@/lib/ask-letter";
import {
  CANNED,
  CHAIN,
  P,
  RESPONSES,
  hourReading,
  type ChapterId,
  type ResponseId,
} from "@/lib/letter";
import { GoldSeal, Rule, CoachMark } from "@/components/letter/marks";

function Words({ children }: { children: React.ReactNode }) {
  return (
    <figure className="mt-6 border-l-2 border-gold pl-4">
      <figcaption className="kicker text-mute">In his words</figcaption>
      <blockquote className="mt-3 space-y-4 font-display text-xl leading-relaxed text-pretty text-ink">
        {children}
      </blockquote>
    </figure>
  );
}

function Para({ children }: { children: string }) {
  return <p>{children}</p>;
}

function Intention() {
  return (
    <>
      <p className="kicker text-mute">The year</p>
      <h2 className="mt-2 font-display text-4xl leading-tight text-balance">This year does not slip</h2>
      <p className="mt-4 text-base leading-relaxed text-mute">
        He is locking into a strict, consistency-based schedule. Past years already slipped; building
        real discipline takes months, and breaking the routine costs weeks of grinding to recover.
      </p>
      <Words>
        <Para>{P.dear}</Para>
        <Para>{P.update}</Para>
      </Words>
    </>
  );
}

function Quiet() {
  return (
    <>
      <p className="kicker text-mute">The room</p>
      <h2 className="mt-2 font-display text-4xl leading-tight text-balance">The spare room</h2>
      <p className="mt-4 text-base leading-relaxed text-mute">
        Two bedrooms. He has already tried other spots. The spare room is the only quiet place that
        can hold deep focus for studies, hackathons, competition, and the work of this phase.
      </p>
      <Words>
        <Para>{P.room}</Para>
      </Words>
    </>
  );
}

function Hours() {
  const [pos, setPos] = useState(0.48);
  const [guide, setGuide] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);
  const reading = hourReading(pos);

  function setFromClientX(clientX: number) {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const next = (clientX - rect.left) / rect.width;
    setPos(Math.min(1, Math.max(0, next)));
  }

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    setFromClientX(event.clientX);
    setGuide(false);
  }

  function nudge(delta: number) {
    setPos((value) => Math.min(1, Math.max(0, value + delta)));
  }

  return (
    <>
      <p className="kicker text-mute">The hours</p>
      <h2 className="mt-2 font-display text-4xl leading-tight text-balance">Quiet after Maghrib</h2>
      <p className="mt-4 text-base leading-relaxed text-mute">
        Drag across the day. To protect Fajr and sleep, the night stays closed after Maghrib — no
        late-night noise, and no overnight stays. Visits belong strictly between Fajr and Maghrib.
      </p>
      <div className="relative mt-6 touch-none py-3" data-noswipe onPointerDown={onPointerDown} onPointerMove={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) setFromClientX(event.clientX);
        }}>
        <div className="relative mx-6 mb-2 h-5">
          <span className="absolute text-xs text-mute" style={{ left: "18%", transform: "translateX(-50%)" }}>
            Fajr
          </span>
          <span className="absolute text-xs text-mute" style={{ left: "74%", transform: "translateX(-50%)" }}>
            Maghrib
          </span>
        </div>
        <div ref={trackRef} className="day-track relative mx-6 h-3 rounded-full">
          <div
            role="slider"
            tabIndex={0}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos * 100)}
            aria-valuetext={reading.name}
            aria-label="Hour of a visit"
            className={clsx(
              "absolute top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full",
              reading.night ? "bg-gold text-ink" : "bg-ink text-gold-soft",
            )}
            style={{ left: `${pos * 100}%` }}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowUp") {
                event.preventDefault();
                event.stopPropagation();
                nudge(0.03);
              }
              if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
                event.preventDefault();
                event.stopPropagation();
                nudge(-0.03);
              }
            }}
          >
            {reading.night ? <Moon className="size-5" aria-hidden="true" /> : <Sun className="size-5" aria-hidden="true" />}
            {guide ? <CoachMark /> : null}
          </div>
        </div>
      </div>
        <p className="mt-6 font-sans text-sm font-medium text-ink">{reading.name}</p>
        <p className="mt-2 font-display text-2xl leading-snug text-balance text-ink">{reading.line}</p>
      <Words>
        <Para>{P.hours}</Para>
      </Words>
    </>
  );
}

function Parents() {
  return (
    <>
      <p className="kicker text-mute">The reason</p>
      <h2 className="mt-2 font-display text-4xl leading-tight text-balance">A make-or-break year</h2>
      <p className="mt-4 text-base leading-relaxed text-mute">
        The AI era is a once-in-a-lifetime window. Like any brother with gratitude, he wants to care
        for your parents. These years are the ledger that opens the path — and this is a make-or-break
        year.
      </p>
      <Words>
        <Para>{P.era}</Para>
      </Words>
    </>
  );
}

const LINKS = [
  { id: "years", title: "Years", line: "build a life" },
  { id: "months", title: "Months", line: "build a year" },
  { id: "days", title: "Days", line: "build a month" },
  { id: "fajr", title: "Fajr", line: "holds the day" },
] as const;

function Chain() {
  const [broken, setBroken] = useState(false);
  const [guide, setGuide] = useState(true);

  return (
    <>
      <p className="kicker text-mute">The cost</p>
      <h2 className="mt-2 font-display text-4xl leading-tight text-balance">How a life is built</h2>
      <p className="mt-4 text-base leading-relaxed text-mute">
        Building real discipline takes months. Breaking the routine means losing momentum that takes
        weeks to recover. One missed Fajr does not stay in the morning.
      </p>
      <ol className="mt-8 space-y-0">
        {LINKS.map((link, index) => {
          const isFajr = link.id === "fajr";
          const snapped = broken && isFajr;
          const lineBroken = broken && index === LINKS.length - 2;
          return (
            <li key={link.id} className="flex gap-4">
              <div className="flex flex-col items-center">
                <span className="node" data-broken={snapped ? "true" : "false"} />
                {index < LINKS.length - 1 && (
                  <span className={clsx("my-1 w-px min-h-7 flex-1", lineBroken ? "bg-ember" : "bg-gold/70")} />
                )}
              </div>
              <div className={clsx("pb-4", index === LINKS.length - 1 && "pb-0")}>
                <p className="font-display text-2xl leading-none text-ink">{link.title}</p>
                <p className="mt-1 text-sm text-mute">{snapped ? "missed — the day goes with it" : link.line}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <div className={clsx("mt-6", broken && "chain-broken")} data-noswipe>
        <p className="kicker text-mute">One week</p>
        <div className="mt-3 flex items-end gap-2" aria-hidden="true">
          {Array.from({ length: 7 }, (_, index) => (
            <span key={index} className="pip" />
          ))}
        </div>
        <div className="mt-5 font-display text-2xl leading-snug text-ink">
          <p>{CHAIN[3]}</p>
          <p>{CHAIN[4]}</p>
        </div>
        <button
          type="button"
          aria-pressed={broken}
          onClick={() => {
            setGuide(false);
            setBroken((value) => !value);
          }}
          className="relative mt-5 inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-cream transition-transform duration-150 ease-out active:scale-[0.96]"
        >
          {broken ? "Restore the chain" : "See one missed Fajr"}
          {guide ? <CoachMark /> : null}
        </button>
      </div>
    </>
  );
}

function formatStamp(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(date);
}

function Trust({
  response,
  note,
  stampedAt,
  onRespond,
  onNote,
}: {
  response: ResponseId | null;
  note: string;
  stampedAt: string | null;
  onRespond: (id: ResponseId | null) => void;
  onNote: (note: string) => void;
}) {
  const chosen = RESPONSES.find((item) => item.id === response) ?? null;
  const when = formatStamp(stampedAt);

  return (
    <>
      <p className="kicker text-mute">Your answer</p>
      <h2 className="mt-2 font-display text-4xl leading-tight text-balance">Step up with him</h2>
      <p className="mt-4 text-base leading-relaxed text-mute">
        He has no intention of hurting you or your future — he is simply trying to build his.
        Accepting and backing this schedule is true support for a brother stepping up. A mark here
        stays on this device. Nothing is sent.
      </p>
      <Words>
        <Para>{P.support}</Para>
        <Para>{P.bless}</Para>
        <Para>{P.issues}</Para>
      </Words>
      <div className="mt-8" data-noswipe>
        {chosen ? (
          <div className="flex flex-col items-start">
            <GoldSeal label={chosen.seal} pressed className="size-24" />
            <p className="mt-4 font-display text-3xl text-ink">{chosen.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-mute">
              Kept on this device{when ? ` · ${when}` : ""}. Nothing was sent.
            </p>
            {chosen.id === "talk" && (
              <label className="mt-4 block w-full">
                <span className="kicker text-mute">Your note</span>
                <textarea
                  value={note}
                  maxLength={600}
                  rows={4}
                  onChange={(event) => onNote(event.target.value)}
                  placeholder="What you need him to know. It never leaves this device."
                  className="mt-2 w-full resize-none rounded-xl border border-gold/50 bg-cream px-4 py-3 text-base leading-relaxed text-ink outline-none"
                />
              </label>
            )}
            <button
              type="button"
              onClick={() => onRespond(null)}
              className="mt-4 min-h-11 text-sm font-medium text-ink underline decoration-gold decoration-2 underline-offset-4"
            >
              Choose differently
            </button>
          </div>
        ) : (
          <ul className="space-y-3">
            {RESPONSES.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => onRespond(item.id)}
                  className="w-full rounded-2xl bg-cream-deep px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]"
                >
                  <span className="block font-display text-2xl text-ink">{item.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-mute">{item.detail}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p className="mt-8 text-center font-display text-lg italic text-ink">{CHAIN[0]}</p>
    </>
  );
}

type Shown = { text: string; source: "reading" | "letter"; prompt: string };

function Ask({ onOpenLetter }: { onOpenLetter: () => void }) {
  const [question, setQuestion] = useState("");
  const [active, setActive] = useState<string | null>(null);
  const [shown, setShown] = useState<Shown | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function showCanned(id: string) {
    const item = CANNED.find((entry) => entry.id === id);
    if (!item) return;
    setActive(id);
    setError("");
    setShown({ text: item.answer, source: "letter", prompt: item.ask });
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const prompt = question.trim();
    if (prompt.length < 2 || loading) return;
    setLoading(true);
    setError("");
    setActive(null);
    try {
      const result = await askLetter({ data: { question: prompt } });
      if (!result.ok) {
        setShown(null);
        setError(result.error);
        return;
      }
      setShown({ text: result.text, source: result.source, prompt });
    } catch {
      setShown(null);
      setError("That could not be read just now. Try one of the questions above.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <p className="kicker text-mute">If you are unsure</p>
      <h2 className="mt-2 font-display text-4xl leading-tight text-balance">Ask the letter</h2>
      <p className="mt-4 text-base leading-relaxed text-mute">
        Ask in your own words. A live reading may only explain what he wrote. If the letter does not
        answer, you will be told so — not given a softer promise.
      </p>
      <div className="mt-5 flex flex-wrap gap-2" data-noswipe>
        {CANNED.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={active === item.id}
            onClick={() => showCanned(item.id)}
            className={clsx(
              "min-h-11 rounded-full px-3 text-sm transition-transform duration-150 ease-out active:scale-[0.96]",
              active === item.id ? "bg-ink text-cream" : "bg-cream-deep text-ink",
            )}
          >
            {item.ask}
          </button>
        ))}
      </div>
      <form onSubmit={onSubmit} className="mt-5" data-noswipe>
        <label htmlFor="letter-question" className="kicker text-mute">
          Your question
        </label>
        <textarea
          id="letter-question"
          value={question}
          maxLength={500}
          rows={3}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="What feels unclear, or hard?"
          className="mt-2 w-full resize-none rounded-xl border border-gold/50 bg-cream px-4 py-3 text-base leading-relaxed text-ink outline-none"
        />
        <button
          type="submit"
          disabled={loading || question.trim().length < 2}
          className="mt-3 inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-cream transition-transform duration-150 ease-out disabled:opacity-40 active:scale-[0.96]"
        >
          {loading ? "Reading the letter…" : "Ask"}
        </button>
      </form>
      <div className="mt-5 min-h-16" aria-live="polite">
        {error ? <p className="text-base leading-relaxed text-ink">{error}</p> : null}
        {shown ? (
          <div className="border-l-2 border-gold pl-4">
            <p className="kicker text-mute">{shown.source === "reading" ? "A reading of the letter" : "From the letter"}</p>
            <p className="mt-2 font-display text-lg italic text-mute">{shown.prompt}</p>
            <p className="mt-3 font-display text-xl leading-relaxed text-pretty text-ink">{shown.text}</p>
            <p className="mt-3 text-sm leading-relaxed text-mute">
              {shown.source === "reading"
                ? "This only explains the letter. It cannot add a promise he did not make."
                : "Taken from what he wrote. Nothing here was invented."}
            </p>
          </div>
        ) : null}
      </div>
      <button
        type="button"
        onClick={onOpenLetter}
        className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink"
      >
        Read every word
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>
      <Rule className="mt-8" />
      <p className="mt-6 text-center font-display text-lg italic text-ink">
        May Allah grant us all steadfastness and ease.
      </p>
    </>
  );
}

export function ChapterView({
  id,
  response,
  note,
  stampedAt,
  onRespond,
  onNote,
  onOpenLetter,
  showHint,
}: {
  id: ChapterId;
  response: ResponseId | null;
  note: string;
  stampedAt: string | null;
  onRespond: (id: ResponseId | null) => void;
  onNote: (note: string) => void;
  onOpenLetter: () => void;
  showHint: boolean;
}) {
  return (
    <div className="px-6 pt-2 pb-10">
      {id === "intention" && <Intention />}
      {id === "quiet" && <Quiet />}
      {id === "hours" && <Hours />}
      {id === "parents" && <Parents />}
      {id === "chain" && <Chain />}
      {id === "trust" && (
        <Trust response={response} note={note} stampedAt={stampedAt} onRespond={onRespond} onNote={onNote} />
      )}
      {id === "ask" && <Ask onOpenLetter={onOpenLetter} />}
      {showHint && id === "intention" && (
        <p className="mt-8 flex items-center gap-2 text-sm text-mute">
          <ArrowRight className="swipe-nudge size-4" aria-hidden="true" />
          Swipe sideways for the next page
        </p>
      )}
    </div>
  );
}
