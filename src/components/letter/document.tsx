import { CHAIN, CLOSING, LETTER_PARAS } from "@/lib/letter";
import { Rule } from "@/components/letter/marks";

export function LetterDocument() {
  return (
    <article className="text-ink">
      <p className="kicker text-mute">Discipline · Focus · Consistency</p>
      <h2 className="mt-3 font-display text-4xl leading-none text-balance">2027 Plan for Myself</h2>
      <p className="mt-3 font-display text-xl italic text-mute">A private letter to my sisters</p>
      <Rule className="my-6" />
      {LETTER_PARAS.map((text, index) => (
        <p
          key={text.slice(0, 24)}
          className={
            index === 0
              ? "font-display text-3xl leading-tight"
              : "mt-4 font-display text-xl leading-relaxed text-pretty"
          }
        >
          {text}
        </p>
      ))}
      <div className="mt-10 text-center font-display text-2xl italic leading-snug">
        {CHAIN.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <Rule className="my-8" />
      <p className="text-center font-display text-lg italic">{CLOSING}</p>
      <p className="mt-8 text-center font-sans text-xs text-mute">Private — for my sisters. 2027.</p>
    </article>
  );
}
