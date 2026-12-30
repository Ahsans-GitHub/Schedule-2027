export const CHAPTERS = [
  { id: "intention", label: "Intention" },
  { id: "quiet", label: "Quiet" },
  { id: "hours", label: "Hours" },
  { id: "parents", label: "Parents" },
  { id: "chain", label: "Chain" },
  { id: "trust", label: "Trust" },
  { id: "ask", label: "Ask" },
] as const;

export type ChapterId = (typeof CHAPTERS)[number]["id"];

export const P = {
  dear: "Dear Sisters,",
  update:
    "I wanted to share an important update with you regarding my plans for 2027. I am locking into a strict, consistency-based schedule for 2027. Building real discipline takes months of steady effort, and breaking the routine means losing momentum that takes weeks to recover — getting back that energy and focus takes weeks of grinding. I cannot afford to let 2027 slip away the way past years have. I am treating my routine with complete seriousness: work on myself, stay consistent, and carry day-one momentum forward.",
  era: "We are living in the AI era, which is a once-in-a-lifetime window of opportunity. Like any brother with gratitude, I want to care for our parents and give them the support they deserve. Reaching this requires dedicated, uninterrupted effort in my 20s to establish a strong foundation for both this life and the hereafter. I do not know exactly how big the results will be, but I want to push myself and give it my best shot.",
  room: "Because our home only has two bedrooms, I have already tried adjusting in different spots, and the spare room is the only quiet place that makes this level of focus possible. To process things deeply and succeed in my studies and project work — hackathons, competition, and progress — I need a quiet, distraction-free environment. Having this dedicated quiet space is essential for me to progress without compromising my studies and future. I need a dedicated spot for my growth. I need to give this phase my absolute best shot. Moving my setup to the roof or common areas is not practical for the rest of the household. I am trying to step up, take responsibility, and build my future.",
  hours:
    "To protect my Fajr, get quality sleep, and keep my daily momentum intact, I need complete quiet after Maghrib, with no late-night noise or disruptions. Going forward, all visits and family meetups need to happen strictly during the daytime — between Fajr and Maghrib — rather than late at night or overnight. You can also speak to our parents about my routine, as they are aware of how seriously I am taking this phase. Please know I have only good intentions and truly appreciate your cooperation. These years are the ledger that opens the path. This is a make-or-break year for my future, and I am treating my schedule with complete seriousness.",
  support:
    "I sincerely have no intention of hurting you or negatively impacting your future — I am simply trying to build mine. Accepting and backing this schedule shows true support for a brother stepping up to take responsibility for our parents and his future, rather than reacting out of old habits. Your grace and cooperation, as I push through this demanding phase, are the best support you can give me right now. That would be deeply appreciated, and would let me stay fully committed to my work, sleep, and Fajr routine.",
  bless:
    "May Allah bless you, your husbands, and your families with happiness, success, and barakah, ease all our affairs with what is best, and help us spread good deeds in the best way this coming year. I apologize for the inconvenience over this coming year, as I know this requires an adjustment, but after hardship comes ease. While family moments are precious, this phase requires quiet focus and hard work without causing trouble for anyone. At this stage in my life, I need to stand on my own feet and secure my future. Having this quiet space, with consistency, is essential for me to progress without risking my schedule.",
  issues: "If you see any issues or have thoughts on how we can make this work, please let me know.",
} as const;

export const LETTER_PARAS = [P.dear, P.update, P.era, P.room, P.hours, P.support, P.bless, P.issues] as const;

export const CHAIN = [
  "Years build a life.",
  "Months build a year.",
  "Days build a month.",
  "No Fajr = Lost Day.",
  "1 Broken Day = 1 Lost Week.",
] as const;

export const CLOSING = "May Allah grant us all steadfastness and ease.";

export const LETTER_PLAIN = [...LETTER_PARAS, ...CHAIN, CLOSING].join("\n\n");

export const RESPONSES = [
  {
    id: "hear",
    seal: "Heard",
    title: "I hear you",
    detail: "Listening, with no promise you cannot keep.",
  },
  {
    id: "quiet",
    seal: "Quiet",
    title: "I will guard the quiet",
    detail: "The spare room, and visits only between Fajr and Maghrib.",
  },
  {
    id: "talk",
    seal: "Talk",
    title: "I need to talk",
    detail: "A note kept on this device. Nothing is sent.",
  },
] as const;

export type ResponseId = (typeof RESPONSES)[number]["id"];

export const CANNED = [
  {
    id: "room",
    ask: "Why this room?",
    answer:
      "The home has two bedrooms. He has already tried other spots, and the spare room is the only quiet place that makes this focus possible — for studies, hackathons, competition, and the work in front of him. A setup on the roof or in the common areas would not be practical for the rest of the household. He is asking for that room so he can give this phase his best shot.",
  },
  {
    id: "hours",
    ask: "Why not at night?",
    answer:
      "After Maghrib he needs complete quiet: no late-night noise, and no overnight stays. Visits and family meetups are for the daytime, strictly between Fajr and Maghrib. A broken night breaks sleep, and a broken sleep breaks Fajr. In the letter, no Fajr means a lost day, and one broken day means a lost week. You can also speak with your parents — he says they already know how seriously he is taking this.",
  },
  {
    id: "parents",
    ask: "How does this help our parents?",
    answer:
      "He wants to use this once-in-a-lifetime AI window, in his twenties, to stand on his own feet and give your parents the support they deserve. He calls these years the ledger that opens that path, and this year a make-or-break year. Backing the schedule, he writes, is support for a brother taking that responsibility — not a reaction from old habit.",
  },
  {
    id: "hard",
    ask: "What if this is too much?",
    answer:
      "He says he has no intention of hurting you or your future. He is trying to build his. He also asks you to tell him if you see an issue, or if you have a thought on how to make it work. The apology is already in the letter: this year asks for an adjustment, and after hardship comes ease.",
  },
  {
    id: "long",
    ask: "Is this forever?",
    answer:
      "The letter is about 2027 — a make-or-break year, and the foundation he wants to lay in his twenties. He apologizes for the inconvenience over this coming year. He does not set an endless rule. If something will not work, he asked you to say so.",
  },
  {
    id: "trust",
    ask: "Why should we trust this?",
    answer:
      "He does not hide the cost. He apologizes, says family moments are precious, and says plainly that he is not trying to harm your future. He has already started treating the routine with complete seriousness. Your parents, he writes, already know. Trust here is backing a brother who is stepping up — and you can still tell him if something needs to change.",
  },
] as const;

export function hourReading(pos: number): { name: string; night: boolean; line: string } {
  const night = pos < 0.18 || pos > 0.74;
  let name = "Midday";
  if (pos < 0.08) name = "Deep night";
  else if (pos < 0.18) name = "Before Fajr";
  else if (pos < 0.26) name = "Fajr";
  else if (pos < 0.42) name = "Morning";
  else if (pos < 0.58) name = "Midday";
  else if (pos < 0.7) name = "Afternoon";
  else if (pos < 0.8) name = "Maghrib";
  else if (pos < 0.9) name = "After Maghrib";
  else name = "Late night";

  let line = night
    ? "After Maghrib the night is closed. No late-night noise, and no overnight stays."
    : "This hour is open. Visits and family meetups belong between Fajr and Maghrib.";

  if (pos >= 0.16 && pos < 0.26) {
    line = "Fajr is for prayer. The door for a visit opens once it is kept.";
  } else if (pos >= 0.68 && pos <= 0.8) {
    line = "Maghrib closes the day. After it, he needs complete quiet so sleep and the next Fajr hold.";
  }

  return { name, night, line };
}

const KEYWORD_ORDER = ["parents", "hours", "room", "hard", "long", "trust"] as const;

const KEYWORDS: Record<(typeof KEYWORD_ORDER)[number], string[]> = {
  parents: ["parent", "mother", "father", "amma", "abbu", "settle"],
  hours: ["fajr", "maghrib", "night", "sleep", "visit", "late", "guest", "meetup", "overnight", "isha"],
  room: ["room", "bedroom", "quiet", "roof", "noise", "study", "spare", "hackathon"],
  hard: ["hard", "difficult", "too much", "cannot", "can't", "inconvenience", "unfair"],
  long: ["forever", "how long", "permanent", "always", "ending", "when does"],
  trust: ["trust", "believe", "sincere", "manipulat", "honest", "why should"],
};

export function answerFromLetter(question: string): string | null {
  const q = question.toLowerCase();
  for (const id of KEYWORD_ORDER) {
    if (KEYWORDS[id].some((word) => q.includes(word))) {
      return CANNED.find((item) => item.id === id)?.answer ?? null;
    }
  }
  return null;
}
