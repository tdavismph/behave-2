/* Behave! recorded card reading (ElevenLabs) and the spoken "spin".
   This file holds the parts that need no game state, and is also loaded by tools/voice-clips.js,
   so the recordings and the game always agree on the text and on the order of the options.
   Recordings: audio/cards/<lang>/<clip>.mp3, listed in js/voice-manifest.js with a hash of the recorded text.
   If a card is reworded later, its hash no longer matches and the game stays silent for that clip
   until it is recorded again. */
(function (root) {
  "use strict";
  const ANSWER = { en: "The answer:", es: "La respuesta:", de: "Die Antwort:", ro: "Răspunsul:" };
  // short clips used on many cards, and the three experiments a single player can meet
  const FIXED = { en: {
    "ui-right": "Correct.", "ui-wrong": "Incorrect.", "ui-late": "Time's up.",
    "e-placebo": "Congratulations. You have landed on an extraordinarily powerful square. Nothing will happen, but you may feel noticeably better.",
    "e-replication": "Replication crisis. A finding from earlier in this game has failed to replicate.",
    "e-helpless": "Learned helplessness. You are stuck here and can leave only by spinning a 6. There is nobody to come to the rescue."
  } };
  const us = (s) => String(s || "").replace(/\[([^\]|]*)\|([^\]]*)\]/g, "$2"); // the recorded voice is American
  const end = (s) => { s = s.trim(); return /[.!?…]$/.test(s) ? s : s + "."; };
  // The options of a recorded card are always shown in this order, which depends only on the card id.
  function order(id, n) {
    let x = 7; for (const c of id) x = (x * 31 + c.charCodeAt(0)) >>> 0;
    const a = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { x = (Math.imul(x, 1103515245) + 12345) >>> 0; const j = (x >>> 16) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  // card: the raw card with its translation applied, before UK/US spelling is chosen (recordings use the American wording)
  function clips(card, lang) {
    const out = {};
    if (card.t === "K") {
      out[card.id + "-q"] = us(card.q);
      out[card.id + "-o"] = order(card.id, card.opts.length).map((k) => end(us(card.opts[k]))).join(" ");
      out[card.id + "-a"] = end(ANSWER[lang] + " " + us(card.opts[card.a])) + (card.exp ? " " + us(card.exp) : "");
    } else if (card.t === "X") out[card.id + "-q"] = us(card.q);
    return out;
  }
  function hash(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }

  // Did the player ask for a spin? The phrase must start with the word, so that table talk
  // such as "whose turn is it to spin?" does not set the dial going.
  const SPIN = /^(?:(?:please|ok|okay|now|just|go|lets|and|um|uh|por favor|bitte|jetzt|te rog|acum) )*(?:spin|gira|girar|giro|dreh|drehen|drehe|invarte|roteste)/;
  const NEAR = /^(?:spine|spend|spain|pin|spinner|spinne|been)(?: please)?$/; // usual mishearings of the word on its own
  function heardSpin(text) {
    const s = String(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’]/g, "").replace(/[^a-z ]+/g, " ").replace(/\s+/g, " ").trim();
    return SPIN.test(s) || NEAR.test(s);
  }
  root.BehaveVoice = { ANSWER, FIXED, order, clips, hash, heardSpin };
})(typeof window !== "undefined" ? window : globalThis);
