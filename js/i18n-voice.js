// Interface text for card reading and the spoken "spin". ES, DE and RO are Claude's drafts; please have a native speaker check.
(function () {
  const add = {
    en: { readAloud: "Read cards aloud", readAgain: "Read again", sayOrTap: "Say \"spin\" or tap", spinVoice: "Say \"spin\" to spin the dial",
      infoReadAloud: "A recorded voice reads the Knowledge cards: the question, the options and the answer. In a one-player game it also reads the Faux Pas and experiment cards. With two or more players, you read those cards yourselves. Recordings are in English only, and some decks are not recorded. Off unless you tick it.",
      infoSpinVoice: "While the game waits for a spin, it listens for the word \"spin\". Your browser will ask to use the microphone, and may send the sound to its own speech service (Apple or Google). It does not listen at any other time. Tapping the spinner always works." },
    es: { readAloud: "Leer las cartas en voz alta", readAgain: "Leer otra vez", sayOrTap: "Di «gira» o toca", spinVoice: "Decir «gira» para girar la ruleta",
      infoReadAloud: "Una voz grabada lee las cartas de Conocimiento. Por ahora las grabaciones solo están en inglés.",
      infoSpinVoice: "Mientras el juego espera un giro, escucha la palabra «gira». El navegador pedirá permiso para usar el micrófono y puede enviar el sonido a su propio servicio de voz (Apple o Google). No escucha en ningún otro momento. Tocar la ruleta siempre funciona." },
    de: { readAloud: "Karten vorlesen", readAgain: "Noch einmal vorlesen", sayOrTap: "Sag „drehen“ oder tippe", spinVoice: "„Drehen“ sagen, um zu drehen",
      infoReadAloud: "Eine aufgenommene Stimme liest die Wissenskarten vor. Aufnahmen gibt es vorerst nur auf Englisch.",
      infoSpinVoice: "Während das Spiel auf das Drehen wartet, hört es auf das Wort „drehen“. Der Browser fragt nach dem Mikrofon und kann den Ton an seinen eigenen Sprachdienst senden (Apple oder Google). Sonst hört es nie zu. Tippen funktioniert immer." },
    ro: { readAloud: "Citește cărțile cu voce tare", readAgain: "Citește din nou", sayOrTap: "Spune „învârte” sau atinge", spinVoice: "Spune „învârte” ca să învârți ruleta",
      infoReadAloud: "O voce înregistrată citește cărțile de Cunoștințe. Deocamdată înregistrările sunt doar în engleză.",
      infoSpinVoice: "Cât timp jocul așteaptă o învârtire, ascultă cuvântul „învârte”. Browserul va cere acces la microfon și poate trimite sunetul către propriul serviciu de voce (Apple sau Google). Nu ascultă în niciun alt moment. Atingerea ruletei funcționează mereu." }
  };
  Object.keys(add).forEach((l) => { window.I18N[l] = Object.assign(window.I18N[l] || {}, add[l]); });
})();
