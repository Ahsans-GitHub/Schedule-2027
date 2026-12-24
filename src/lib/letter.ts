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
  begin:
    "I wanted to share that I am starting a strict, consistency-based schedule in 2027. Building this discipline takes months of steady effort. Breaking the routine means losing momentum — and getting that focus and energy back takes weeks of grinding. My main goal for 2027 is to sincerely work on myself and stay consistent. I have already begun, carrying day-one momentum forward.",
  process:
    "To process things deeply and succeed in my studies and project work, I need a quiet environment away from noise and distraction. Because our home only has two bedrooms, I have tried adjusting in different spots. The sisters' room is the only quiet space that truly works for this focus.",
  encourage:
    "I am asking for your encouragement and support to keep this momentum going. Like any brother who wants to care for his parents and give them the support they deserve, I believe I can build something meaningful — and setting big goals to benefit others is a Sunnah. Reaching this requires dedicated effort in my 20s to build a strong foundation for both this life and the hereafter. I do not know exactly how big the results will be, but I want to push myself and give it my best shot.",
  space:
    "Just as everyone needs their own personal space, I need a dedicated spot for my growth. Setting up a temporary workspace on the roof or in common areas is not practical for the rest of the household.",
  fajr: "To help me protect my Fajr and get quality sleep so my routine does not break, I kindly request that visits and meetups happen during the daytime (between Fajr and Maghrib) rather than late at night.",
  bless:
    "May Allah bless you and your families with more happiness, success, and ease. I apologize for the inconvenience over this coming year. While family moments are precious, this phase requires quiet focus and hard work without causing trouble for anyone. Please know I have only good intentions and truly appreciate your cooperation. Your support directly helps me work toward settling our parents comfortably. These years are the ledger that opens the path — it is do or die.",
  between:
    "Please keep this request between us, as I leave it to you to manage plans smoothly with both sides of the family. If adjusting proves too difficult over time, I will understand, though it may delay my timeline for getting our parents settled.",
  ease:
    "May Allah ease all our affairs, bless my sisters and their husbands with what is best, and help us spread good deeds in the best way. At this stage in my life, I need to stand on my own feet and secure my future. Having this quiet space will let me progress without risking my schedule.",
  issues:
    "If you see any issues or have thoughts on how we can make this work, please let me know.",
} as const;

export const LETTER_PARAS = [
  P.dear,
  P.begin,
  P.process,
  P.encourage,
  P.space,
  P.fajr,
  P.bless,
  P.between,
  P.ease,
  P.issues,
] as const;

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
    detail: "The room, and visits only from Fajr to Maghrib.",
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
      "The home has two bedrooms. He says he has already tried other spots, and that the sisters' room is the only place quiet enough for deep study and project work. A setup on the roof or in the common areas would not be practical for the rest of the household. He is asking for a dedicated spot — the kind of personal space he says everyone needs.",
  },
  {
    id: "hours",
    ask: "Why not at night?",
    answer:
      "He is protecting Fajr and his sleep, because a broken night breaks the next day. He asks that visits and meetups happen in the daytime, between Fajr and Maghrib, rather than late at night. In the letter, no Fajr means a lost day, and one broken day means a lost week. Getting that focus back takes weeks of grinding.",
  },
  {
    id: "parents",
    ask: "How does this help our parents?",
    answer:
      "He wants to stand on his own feet and settle your parents comfortably. He calls these years the ledger that opens that path, and he ties the aim to a Sunnah: big goals that benefit other people. Your cooperation, he writes, directly helps that. He also says he does not know how large the result will be — only that he wants to give his best.",
  },
  {
    id: "hard",
    ask: "What if this is too much?",
    answer:
      "He already wrote the way out. If adjusting proves too difficult over time, he will understand, though it may delay the timeline for your parents. He asks you to tell him if you see a problem, or if you know a way to make it work. This is a request. You are not being locked in.",
  },
  {
    id: "long",
    ask: "Is this forever?",
    answer:
      "The letter is about 2027, and about laying a foundation in his twenties. He apologizes for the inconvenience over this coming year. He does not say the arrangement can never be revisited. If you need a boundary, or a time to look at it again, he asked you to say so.",
  },
  {
    id: "trust",
    ask: "Why should we trust this?",
    answer:
      "He does not hide the cost. He apologizes, says family moments are precious, and tells you plainly that if this becomes too hard he will understand. He has already begun. And he asks that the request stay between you. Trust here is not a demand. It is something you can hear, question, or answer in your own time.",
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
    ? "This hour is asked to stay quiet. Sleep here is what keeps Fajr, and the next day, intact."
    : "This hour is welcome. A visit here leaves his sleep, and Fajr, whole.";

  if (pos >= 0.16 && pos < 0.26) {
    line = "Fajr itself is for prayer. The open door for a visit begins once the prayer is kept.";
  } else if (pos >= 0.68 && pos <= 0.8) {
    line = "Maghrib is the threshold. After it, he is asking for the night back — for sleep, not for company.";
  }

  return { name, night, line };
}

const KEYWORD_ORDER = ["parents", "hours", "room", "hard", "long", "trust"] as const;

const KEYWORDS: Record<(typeof KEYWORD_ORDER)[number], string[]> = {
  parents: ["parent", "mother", "father", "amma", "abbu", "settle"],
  hours: ["fajr", "maghrib", "night", "sleep", "visit", "late", "guest", "meetup"],
  room: ["room", "bedroom", "quiet", "roof", "noise", "study"],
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
