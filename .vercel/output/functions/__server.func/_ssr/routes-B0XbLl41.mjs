import { r as __toESM } from "../_runtime.mjs";
import { d as require_jsx_runtime, f as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { a as Download, c as ArrowLeft, i as Moon, o as BookOpen, r as Sun, s as ArrowRight, t as X } from "../_libs/lucide-react.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as LETTER_PARAS, c as RESPONSES, i as CLOSING, n as CHAIN, r as CHAPTERS, s as P, t as CANNED, u as hourReading } from "./letter-BuodhwJg.mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-B0XbLl41.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
function readQuestion(input) {
	if (!input || typeof input !== "object") throw new Error("Ask in a sentence.");
	const raw = input.question;
	if (typeof raw !== "string") throw new Error("Ask in a sentence.");
	const question = raw.replace(/\s+/g, " ").trim();
	if (question.length < 2) throw new Error("Ask a little more than that.");
	return { question: question.slice(0, 500) };
}
var askLetter = createServerFn({ method: "POST" }).validator(readQuestion).handler(createSsrRpc("1e976b92089b7a86a36199dca97900e51935e8b183e8cfa1f1ebe69f41711eb6"));
function NightPattern() {
	const id = `girih-${(0, import_react.useId)().replace(/:/g, "")}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: "pointer-events-none absolute inset-0 h-full w-full text-gold/25",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("pattern", {
			id,
			width: "72",
			height: "72",
			patternUnits: "userSpaceOnUse",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M36 6 L42 30 L66 36 L42 42 L36 66 L30 42 L6 36 L30 30 Z",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "0.7"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M36 18 L46 36 L36 54 L26 36 Z",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "0.45"
			})]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			width: "100%",
			height: "100%",
			fill: `url(#${id})`
		})]
	});
}
function CoachMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "pointer-events-none absolute top-1/2 left-1/2 size-12 -translate-x-1/2 -translate-y-1/2",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "coach-hold" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "coach-ring" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "coach-ring-b" })
		]
	});
}
function Rule({ className, light = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: clsx("flex items-center gap-3", light ? "text-gold-soft" : "text-gold", className),
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-current opacity-70" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 12 12",
				className: "size-2.5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M6 0 L8 6 L6 12 L4 6 Z",
					fill: "currentColor"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-px flex-1 bg-current opacity-70" })
		]
	});
}
function GoldSeal({ label, className, pressed = false }) {
	const numeric = /^\d+$/.test(label);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: clsx("gold-seal", pressed && "seal-press", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			viewBox: "0 0 100 100",
			className: "absolute inset-4 text-ink",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M50 8 L58 38 L92 50 L58 62 L50 92 L42 62 L8 50 L42 38 Z",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.6"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: "50",
				cy: "50",
				r: "16",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: clsx("relative font-display font-semibold text-ink", numeric ? "text-lg" : "kicker"),
			children: label
		})]
	});
}
function Words({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "mt-6 border-l-2 border-gold pl-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
			className: "kicker text-mute",
			children: "In his words"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
			className: "mt-3 space-y-4 font-display text-xl leading-relaxed text-pretty text-ink",
			children
		})]
	});
}
function Para({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children });
}
function Intention() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "kicker text-mute",
			children: "The year"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-2 font-display text-4xl leading-tight text-balance",
			children: "This year does not slip"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-base leading-relaxed text-mute",
			children: "He is locking the schedule now. Past years already slipped, and he is asking you to help him keep this one."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Words, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Para, { children: P.dear }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Para, { children: P.update })] })
	] });
}
function Quiet() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "kicker text-mute",
			children: "The room"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-2 font-display text-4xl leading-tight text-balance",
			children: "The spare room"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-base leading-relaxed text-mute",
			children: "Two bedrooms. He has already tried the other spots. The spare room is the only quiet that can hold studies, hackathons, and the work of this phase."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Para, { children: P.room }) })
	] });
}
function Hours() {
	const [pos, setPos] = (0, import_react.useState)(.48);
	const [guide, setGuide] = (0, import_react.useState)(true);
	const trackRef = (0, import_react.useRef)(null);
	const reading = hourReading(pos);
	function setFromClientX(clientX) {
		const rect = trackRef.current?.getBoundingClientRect();
		if (!rect || rect.width === 0) return;
		const next = (clientX - rect.left) / rect.width;
		setPos(Math.min(1, Math.max(0, next)));
	}
	function onPointerDown(event) {
		event.currentTarget.setPointerCapture(event.pointerId);
		setFromClientX(event.clientX);
		setGuide(false);
	}
	function nudge(delta) {
		setPos((value) => Math.min(1, Math.max(0, value + delta)));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "kicker text-mute",
			children: "The hours"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-2 font-display text-4xl leading-tight text-balance",
			children: "Quiet after Maghrib"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-base leading-relaxed text-mute",
			children: "Drag across the day. After Maghrib the night stays closed — no late noise, and no overnight stays."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mt-6 touch-none py-3",
			"data-noswipe": true,
			onPointerDown,
			onPointerMove: (event) => {
				if (event.currentTarget.hasPointerCapture(event.pointerId)) setFromClientX(event.clientX);
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-6 mb-2 h-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute text-xs text-mute",
					style: {
						left: "18%",
						transform: "translateX(-50%)"
					},
					children: "Fajr"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "absolute text-xs text-mute",
					style: {
						left: "74%",
						transform: "translateX(-50%)"
					},
					children: "Maghrib"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: trackRef,
				className: "day-track relative mx-6 h-3 rounded-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "slider",
					tabIndex: 0,
					"aria-valuemin": 0,
					"aria-valuemax": 100,
					"aria-valuenow": Math.round(pos * 100),
					"aria-valuetext": reading.name,
					"aria-label": "Hour of a visit",
					className: clsx("absolute top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full", reading.night ? "bg-gold text-ink" : "bg-ink text-gold-soft"),
					style: { left: `${pos * 100}%` },
					onKeyDown: (event) => {
						if (event.key === "ArrowRight" || event.key === "ArrowUp") {
							event.preventDefault();
							event.stopPropagation();
							nudge(.03);
						}
						if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
							event.preventDefault();
							event.stopPropagation();
							nudge(-.03);
						}
					},
					children: [reading.night ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {
						className: "size-5",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {
						className: "size-5",
						"aria-hidden": "true"
					}), guide ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoachMark, {}) : null]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 font-sans text-sm font-medium text-ink",
			children: reading.name
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 font-display text-2xl leading-snug text-balance text-ink",
			children: reading.line
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Para, { children: P.hours }) })
	] });
}
function Parents() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "kicker text-mute",
			children: "The reason"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-2 font-display text-4xl leading-tight text-balance",
			children: "A make-or-break year"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-base leading-relaxed text-mute",
			children: "The AI window, and the chance to stand up for your parents, both sit inside these years. He does not know how large the result will be. He knows he has to give it his best."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Words, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Para, { children: P.era }) })
	] });
}
var LINKS = [
	{
		id: "years",
		title: "Years",
		line: "build a life"
	},
	{
		id: "months",
		title: "Months",
		line: "build a year"
	},
	{
		id: "days",
		title: "Days",
		line: "build a month"
	},
	{
		id: "fajr",
		title: "Fajr",
		line: "holds the day"
	}
];
function Chain() {
	const [broken, setBroken] = (0, import_react.useState)(false);
	const [guide, setGuide] = (0, import_react.useState)(true);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "kicker text-mute",
			children: "The cost"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-2 font-display text-4xl leading-tight text-balance",
			children: "How a life is built"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-base leading-relaxed text-mute",
			children: "Getting the focus back takes weeks of grinding. One missed Fajr does not stay in the morning."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mt-8 space-y-0",
			children: LINKS.map((link, index) => {
				const isFajr = link.id === "fajr";
				const snapped = broken && isFajr;
				const lineBroken = broken && index === LINKS.length - 2;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "node",
							"data-broken": snapped ? "true" : "false"
						}), index < LINKS.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: clsx("my-1 w-px min-h-7 flex-1", lineBroken ? "bg-ember" : "bg-gold/70") })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: clsx("pb-4", index === LINKS.length - 1 && "pb-0"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl leading-none text-ink",
							children: link.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-mute",
							children: snapped ? "missed — the day goes with it" : link.line
						})]
					})]
				}, link.id);
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: clsx("mt-6", broken && "chain-broken"),
			"data-noswipe": true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "kicker text-mute",
					children: "One week"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-3 flex items-end gap-2",
					"aria-hidden": "true",
					children: Array.from({ length: 7 }, (_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pip" }, index))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 font-display text-2xl leading-snug text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: CHAIN[3] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: CHAIN[4] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-pressed": broken,
					onClick: () => {
						setGuide(false);
						setBroken((value) => !value);
					},
					className: "relative mt-5 inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-cream transition-transform duration-150 ease-out active:scale-[0.96]",
					children: [broken ? "Restore the chain" : "See one missed Fajr", guide ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoachMark, {}) : null]
				})
			]
		})
	] });
}
function formatStamp(iso) {
	if (!iso) return null;
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return null;
	return new Intl.DateTimeFormat("en-GB", {
		day: "numeric",
		month: "long",
		year: "numeric"
	}).format(date);
}
function Trust({ response, note, stampedAt, onRespond, onNote }) {
	const chosen = RESPONSES.find((item) => item.id === response) ?? null;
	const when = formatStamp(stampedAt);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "kicker text-mute",
			children: "Your answer"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-2 font-display text-4xl leading-tight text-balance",
			children: "Step up with him"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-base leading-relaxed text-mute",
			children: "He is not trying to hurt your future. He is trying to build his, and to take responsibility for your parents. A mark here stays on this device. Nothing is sent."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Words, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Para, { children: P.support }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Para, { children: P.bless }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Para, { children: P.issues })
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8",
			"data-noswipe": true,
			children: chosen ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col items-start",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldSeal, {
						label: chosen.seal,
						pressed: true,
						className: "size-24"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 font-display text-3xl text-ink",
						children: chosen.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm leading-relaxed text-mute",
						children: [
							"Kept on this device",
							when ? ` · ${when}` : "",
							". Nothing was sent."
						]
					}),
					chosen.id === "talk" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-4 block w-full",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "kicker text-mute",
							children: "Your note"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							value: note,
							maxLength: 600,
							rows: 4,
							onChange: (event) => onNote(event.target.value),
							placeholder: "What you need him to know. It never leaves this device.",
							className: "mt-2 w-full resize-none rounded-xl border border-gold/50 bg-cream px-4 py-3 text-base leading-relaxed text-ink outline-none"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => onRespond(null),
						className: "mt-4 min-h-11 text-sm font-medium text-ink underline decoration-gold decoration-2 underline-offset-4",
						children: "Choose differently"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "space-y-3",
				children: RESPONSES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onRespond(item.id),
					className: "w-full rounded-2xl bg-cream-deep px-4 py-4 text-left transition-transform duration-150 ease-out active:scale-[0.96]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-display text-2xl text-ink",
						children: item.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-1 block text-sm leading-relaxed text-mute",
						children: item.detail
					})]
				}) }, item.id))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-8 text-center font-display text-lg italic text-ink",
			children: CHAIN[0]
		})
	] });
}
function Ask({ onOpenLetter }) {
	const [question, setQuestion] = (0, import_react.useState)("");
	const [active, setActive] = (0, import_react.useState)(null);
	const [shown, setShown] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	function showCanned(id) {
		const item = CANNED.find((entry) => entry.id === id);
		if (!item) return;
		setActive(id);
		setError("");
		setShown({
			text: item.answer,
			source: "letter",
			prompt: item.ask
		});
	}
	async function onSubmit(event) {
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
			setShown({
				text: result.text,
				source: result.source,
				prompt
			});
		} catch {
			setShown(null);
			setError("That could not be read just now. Try one of the questions above.");
		} finally {
			setLoading(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "kicker text-mute",
			children: "If you are unsure"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-2 font-display text-4xl leading-tight text-balance",
			children: "Ask the letter"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 text-base leading-relaxed text-mute",
			children: "Ask in your own words. A live reading may only explain what he wrote. If the letter does not answer, you will be told so — not given a softer promise."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-5 flex flex-wrap gap-2",
			"data-noswipe": true,
			children: CANNED.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				"aria-pressed": active === item.id,
				onClick: () => showCanned(item.id),
				className: clsx("min-h-11 rounded-full px-3 text-sm transition-transform duration-150 ease-out active:scale-[0.96]", active === item.id ? "bg-ink text-cream" : "bg-cream-deep text-ink"),
				children: item.ask
			}, item.id))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			className: "mt-5",
			"data-noswipe": true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "letter-question",
					className: "kicker text-mute",
					children: "Your question"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					id: "letter-question",
					value: question,
					maxLength: 500,
					rows: 3,
					onChange: (event) => setQuestion(event.target.value),
					placeholder: "What feels unclear, or hard?",
					className: "mt-2 w-full resize-none rounded-xl border border-gold/50 bg-cream px-4 py-3 text-base leading-relaxed text-ink outline-none"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "submit",
					disabled: loading || question.trim().length < 2,
					className: "mt-3 inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-cream transition-transform duration-150 ease-out disabled:opacity-40 active:scale-[0.96]",
					children: loading ? "Reading the letter…" : "Ask"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-5 min-h-16",
			"aria-live": "polite",
			children: [error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-base leading-relaxed text-ink",
				children: error
			}) : null, shown ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-l-2 border-gold pl-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "kicker text-mute",
						children: shown.source === "reading" ? "A reading of the letter" : "From the letter"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 font-display text-lg italic text-mute",
						children: shown.prompt
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 font-display text-xl leading-relaxed text-pretty text-ink",
						children: shown.text
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-mute",
						children: shown.source === "reading" ? "This only explains the letter. It cannot add a promise he did not make." : "Taken from what he wrote. Nothing here was invented."
					})
				]
			}) : null]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: onOpenLetter,
			className: "mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink",
			children: ["Read every word", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
				className: "size-4",
				"aria-hidden": "true"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rule, { className: "mt-8" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-6 text-center font-display text-lg italic text-ink",
			children: "May Allah grant us all steadfastness and ease."
		})
	] });
}
function ChapterView({ id, response, note, stampedAt, onRespond, onNote, onOpenLetter, showHint }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "px-6 pt-2 pb-10",
		children: [
			id === "intention" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Intention, {}),
			id === "quiet" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quiet, {}),
			id === "hours" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hours, {}),
			id === "parents" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Parents, {}),
			id === "chain" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chain, {}),
			id === "trust" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trust, {
				response,
				note,
				stampedAt,
				onRespond,
				onNote
			}),
			id === "ask" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ask, { onOpenLetter }),
			showHint && id === "intention" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-8 flex items-center gap-2 text-sm text-mute",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
					className: "swipe-nudge size-4",
					"aria-hidden": "true"
				}), "Swipe sideways for the next page"]
			})
		]
	});
}
function LetterDocument() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "kicker text-mute",
				children: "Discipline · Focus · Consistency"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-3 font-display text-4xl leading-none text-balance",
				children: "2027 Plan for Myself"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rule, { className: "my-6" }),
			LETTER_PARAS.map((text, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: index === 0 ? "font-display text-3xl leading-tight" : "mt-4 font-display text-xl leading-relaxed text-pretty",
				children: text
			}, text.slice(0, 24))),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 text-center font-display text-2xl italic leading-snug",
				children: CHAIN.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: line }, line))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rule, { className: "my-8" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-center font-display text-lg italic",
				children: CLOSING
			})
		]
	});
}
var STORAGE_KEY = "amanah-letter-v1";
var DEFAULT_STORE = {
	opened: false,
	chapter: 0,
	response: null,
	note: "",
	stampedAt: null
};
function sanitize(value) {
	if (!value || typeof value !== "object") return DEFAULT_STORE;
	const raw = value;
	const response = raw.response === "hear" || raw.response === "quiet" || raw.response === "talk" ? raw.response : null;
	const chapter = typeof raw.chapter === "number" && raw.chapter >= 0 && raw.chapter < CHAPTERS.length ? Math.floor(raw.chapter) : 0;
	return {
		opened: raw.opened === true,
		chapter,
		response,
		note: typeof raw.note === "string" ? raw.note.slice(0, 600) : "",
		stampedAt: typeof raw.stampedAt === "string" ? raw.stampedAt : null
	};
}
function Cover({ leaving, onCommit, onDone }) {
	const [dy, setDy] = (0, import_react.useState)(0);
	const [dragging, setDragging] = (0, import_react.useState)(false);
	const done = (0, import_react.useRef)(false);
	const finish = (0, import_react.useCallback)(() => {
		if (done.current) return;
		done.current = true;
		onDone();
	}, [onDone]);
	(0, import_react.useEffect)(() => {
		if (!leaving) return;
		const timer = window.setTimeout(finish, 800);
		return () => window.clearTimeout(timer);
	}, [leaving, finish]);
	function onPointerDown(event) {
		if (leaving) return;
		const startY = event.clientY;
		const startX = event.clientX;
		let last = 0;
		let travel = 0;
		function move(ev) {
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: clsx("absolute inset-0 z-20 flex h-dvh flex-col overflow-hidden bg-ink", leaving && "cover-leave"),
		onAnimationEnd: (event) => {
			if (event.animationName === "cover-leave") finish();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-3 rounded-sm border border-gold/35 sm:inset-5" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-5 border border-gold/15 sm:inset-7" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NightPattern, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "horizon pointer-events-none absolute inset-x-0 bottom-0 h-40",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 flex flex-1 flex-col items-center justify-center px-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rule, {
						light: true,
						className: "mb-8 w-48"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "font-display text-6xl leading-none font-medium text-cream",
						children: [
							"2027",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-2 block text-5xl",
								children: "Plan for"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mt-2 block text-5xl text-gold-soft italic",
								children: "Myself"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-6 font-display text-lg text-cream",
						children: [
							"Discipline ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gold",
								children: "·"
							}),
							" Focus ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gold",
								children: "·"
							}),
							" Consistency"
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 flex flex-col items-center px-6 pb-16 safe-bottom",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "button",
					tabIndex: 0,
					"aria-label": "Open the letter. Drag the seal upward, or press enter.",
					className: "relative touch-none rounded-full",
					onPointerDown,
					onKeyDown: (event) => {
						if (event.key === "Enter" || event.key === " ") {
							event.preventDefault();
							onCommit();
						}
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoachMark, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: clsx(!dragging && "transition-transform duration-500 ease-out"),
						style: { transform: `translateY(${dy}px)` },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoldSeal, {
							label: "2027",
							className: "size-28"
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-mist",
					children: "Drag the seal up. A tap opens it too."
				})]
			})
		]
	});
}
function Reader({ index, paused, store, onIndex, onRespond, onNote, onOpenLetter }) {
	const [dx, setDx] = (0, import_react.useState)(0);
	const [dragging, setDragging] = (0, import_react.useState)(false);
	const [hint, setHint] = (0, import_react.useState)(true);
	const [coachBook, setCoachBook] = (0, import_react.useState)(false);
	const dxRef = (0, import_react.useRef)(0);
	const last = CHAPTERS.length - 1;
	const go = (0, import_react.useCallback)((next) => {
		const clamped = Math.max(0, Math.min(last, next));
		dxRef.current = 0;
		setDx(0);
		setDragging(false);
		if (clamped !== 0) setHint(false);
		onIndex(clamped);
	}, [last, onIndex]);
	(0, import_react.useEffect)(() => {
		try {
			if (localStorage.getItem("amanah-coach-book") !== "1") setCoachBook(true);
		} catch {
			setCoachBook(true);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (paused) return;
		function onKey(event) {
			if (event.target?.closest("input, textarea, [role=slider], [data-noswipe]")) return;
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
	}, [
		paused,
		index,
		go
	]);
	function onPointerDown(event) {
		if (event.target?.closest("button, a, input, textarea, [data-noswipe]")) return;
		const startX = event.clientX;
		const startY = event.clientY;
		let locked = null;
		let moved = 0;
		function move(ev) {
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
			if (index === 0 && mx > 0 || index === last && mx < 0) next *= .32;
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "sr-only",
				children: "2027 Plan for Myself"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-center justify-between gap-3 px-4 pt-4 pb-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "kicker text-gold-soft",
						children: "Amanah"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl leading-none text-cream",
						children: chapter.label
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "sr-only",
						"aria-live": "polite",
						children: [
							chapter.label,
							", page ",
							index + 1,
							" of ",
							CHAPTERS.length
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-sans text-sm text-mist tabular-nums",
								children: [
									index + 1,
									" / ",
									CHAPTERS.length
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"aria-label": "Read the full letter",
								onClick: () => {
									try {
										localStorage.setItem("amanah-coach-book", "1");
									} catch {}
									setCoachBook(false);
									onOpenLetter();
								},
								className: "relative flex size-11 items-center justify-center rounded-full text-cream",
								children: [coachBook ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CoachMark, {}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { className: "size-5" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Save a copy of the letter",
								onClick: () => window.print(),
								className: "flex size-11 items-center justify-center rounded-full text-cream",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-5" })
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "paper mx-3 mb-2 flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl sm:mx-auto sm:w-full sm:max-w-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "px-6 pt-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Rule, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-h-0 flex-1 overflow-hidden",
					onPointerDown,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid h-full",
						style: {
							width: "100%",
							gridAutoFlow: "column",
							gridAutoColumns: "100%",
							gridTemplateRows: "100%",
							transform: `translate3d(calc(${-index * 100}% + ${dx}px), 0, 0)`,
							transition: dragging ? "none" : "transform 460ms cubic-bezier(0.22, 1, 0.36, 1)"
						},
						children: CHAPTERS.map((item, itemIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
							className: "h-full min-h-0 touch-pan-y overflow-y-auto overscroll-contain",
							"aria-hidden": itemIndex !== index,
							inert: itemIndex !== index,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChapterView, {
								id: item.id,
								response: store.response,
								note: store.note,
								stampedAt: store.stampedAt,
								onRespond,
								onNote,
								onOpenLetter,
								showHint: hint
							})
						}, item.id))
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex items-center px-2 safe-bottom",
				"aria-label": "Letter pages",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Previous page",
						disabled: index === 0,
						onClick: () => go(index - 1),
						className: "flex size-11 shrink-0 items-center justify-center rounded-full text-cream disabled:opacity-30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-5" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid flex-1 grid-cols-7",
						children: CHAPTERS.map((item, itemIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": item.label,
							"aria-current": itemIndex === index ? "step" : void 0,
							onClick: () => go(itemIndex),
							className: "flex h-11 items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: clsx("block rounded-full", itemIndex === index ? "h-1.5 w-6 bg-gold" : "size-1.5 bg-gold/40") })
						}, item.id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": index === last ? "Back to the first page" : "Next page",
						onClick: () => go(index === last ? 0 : index + 1),
						className: "flex size-11 shrink-0 items-center justify-center rounded-full text-cream",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-5" })
					})
				]
			})
		]
	});
}
function LetterApp() {
	const [store, setStore] = (0, import_react.useState)(DEFAULT_STORE);
	const [index, setIndex] = (0, import_react.useState)(0);
	const [phase, setPhase] = (0, import_react.useState)("sealed");
	const [showCover, setShowCover] = (0, import_react.useState)(true);
	const [letterOpen, setLetterOpen] = (0, import_react.useState)(false);
	const closeRef = (0, import_react.useRef)(null);
	const update = (0, import_react.useCallback)((partial) => {
		setStore((prev) => {
			const next = {
				...prev,
				...partial
			};
			try {
				localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
			} catch {}
			return next;
		});
	}, []);
	(0, import_react.useEffect)(() => {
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
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		if (!letterOpen) return;
		closeRef.current?.focus();
		function onKey(event) {
			if (event.key === "Escape") setLetterOpen(false);
		}
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [letterOpen]);
	const onIndex = (0, import_react.useCallback)((next) => {
		setIndex(next);
		update({
			chapter: next,
			opened: true
		});
	}, [update]);
	const onRespond = (0, import_react.useCallback)((id) => {
		update({
			response: id,
			stampedAt: id ? (/* @__PURE__ */ new Date()).toISOString() : null
		});
	}, [update]);
	const finishCover = (0, import_react.useCallback)(() => setShowCover(false), []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "screen-only relative h-dvh overflow-hidden bg-ink text-cream",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NightPattern, {}),
			phase === "open" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reader, {
				index,
				paused: letterOpen,
				store,
				onIndex,
				onRespond,
				onNote: (note) => update({ note }),
				onOpenLetter: () => setLetterOpen(true)
			}),
			showCover && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cover, {
				leaving: phase === "open",
				onCommit: () => {
					update({ opened: true });
					setPhase("open");
				},
				onDone: finishCover
			}),
			letterOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 z-30 flex flex-col bg-ink/80 p-3 sm:p-6",
				role: "presentation",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "dialog",
					"aria-modal": "true",
					"aria-labelledby": "full-letter-title",
					className: "paper mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col overflow-hidden rounded-2xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between px-5 pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							id: "full-letter-title",
							className: "kicker text-mute",
							children: "The letter, in full"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							ref: closeRef,
							type: "button",
							"aria-label": "Close the letter",
							onClick: () => setLetterOpen(false),
							className: "flex size-11 items-center justify-center rounded-full text-ink",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "min-h-0 flex-1 overflow-y-auto px-5 pt-2 pb-10 sm:px-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterDocument, {})
					})]
				})
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "print-sheet hidden px-6 py-8",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LetterDocument, {})
	})] });
}
var SplitComponent = LetterApp;
export { SplitComponent as component };
