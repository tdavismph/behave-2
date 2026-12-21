// Interface text added in version 2 (topic decks), in all four languages.
// ES, DE and RO are Claude's draft translations; please have a native speaker check.
(function () {
  const add = {
    en: {
      title: "Behave! 2",
      draftTitle: "Choosing decks", draftBack: "Back to setup",
      draftIntro: "Each player spins once to decide the order for choosing topic decks. The highest number chooses first. If you spin a number someone already has, spin again. Then everyone chooses a second deck in reverse order.",
      draftIntroSolo: "Choose 4 topic decks. Cards will come only from these decks.",
      draftSpin: "{name}: tap the spinner to spin for deck order.",
      draftSpun: "{name} spun {n}.",
      draftClash: "{name} spun {n}, the same as {other}. Spin again.",
      draftPick: "{name}, choose a deck.",
      draftShort: "There were not enough decks for everyone to have their full share.",
      draftDone: "Cards in this game come from all the chosen decks, whoever chose them. The deck and its chooser show at the top of each card.",
      homeDecks: "Home-deck advantage",
      infoHomeDecks: "Off: every chosen deck has the same chance of supplying the next card, whoever's turn it is. On: 4 in 10 of your cards come from the decks you chose yourself."
    },
    es: {
      title: "Behave! 2",
      draftTitle: "Elección de barajas", draftBack: "Volver a la configuración",
      draftIntro: "Cada jugador gira una vez para decidir el orden de elección de las barajas temáticas. El número más alto elige primero. Si sale un número que ya tiene otra persona, gira otra vez. Después, todos eligen una segunda baraja en orden inverso.",
      draftIntroSolo: "Elige 4 barajas temáticas. Las cartas saldrán solo de estas barajas.",
      draftSpin: "{name}: toca la ruleta para girar y decidir el orden.",
      draftSpun: "{name} ha sacado un {n}.",
      draftClash: "{name} ha sacado un {n}, igual que {other}. Gira otra vez.",
      draftPick: "{name}, elige una baraja.",
      draftShort: "No había barajas suficientes para que todos tuvieran su parte completa.",
      draftDone: "Las cartas de esta partida salen de todas las barajas elegidas, la haya elegido quien la haya elegido. La baraja y quién la eligió aparecen arriba en cada carta.",
      homeDecks: "Ventaja de baraja propia",
      infoHomeDecks: "Desactivado: cada baraja elegida tiene la misma probabilidad de dar la siguiente carta, sea el turno de quien sea. Activado: 4 de cada 10 de tus cartas salen de las barajas que elegiste tú."
    },
    de: {
      title: "Behave! 2",
      draftTitle: "Stapel wählen", draftBack: "Zurück zu den Einstellungen",
      draftIntro: "Jeder dreht einmal, um die Reihenfolge für die Wahl der Themenstapel festzulegen. Die höchste Zahl wählt zuerst. Wer eine Zahl dreht, die schon jemand hat, dreht noch einmal. Danach wählt jeder in umgekehrter Reihenfolge einen zweiten Stapel.",
      draftIntroSolo: "Wähle 4 Themenstapel. Die Karten kommen nur aus diesen Stapeln.",
      draftSpin: "{name}: Tippe auf das Drehrad, um die Reihenfolge zu erdrehen.",
      draftSpun: "{name} hat eine {n} gedreht.",
      draftClash: "{name} hat eine {n} gedreht, genau wie {other}. Noch einmal drehen.",
      draftPick: "{name}, wähle einen Stapel.",
      draftShort: "Es gab nicht genug Stapel, damit alle ihren vollen Anteil bekommen.",
      draftDone: "Die Karten in diesem Spiel kommen aus allen gewählten Stapeln, egal wer sie gewählt hat. Stapel und Wählende stehen oben auf jeder Karte.",
      homeDecks: "Heimstapel-Vorteil",
      infoHomeDecks: "Aus: Jeder gewählte Stapel liefert die nächste Karte mit gleicher Wahrscheinlichkeit, egal wer dran ist. An: 4 von 10 deiner Karten kommen aus den Stapeln, die du selbst gewählt hast."
    },
    ro: {
      title: "Behave! 2",
      draftTitle: "Alegerea pachetelor", draftBack: "Înapoi la setări",
      draftIntro: "Fiecare jucător învârte o dată pentru a stabili ordinea în care se aleg pachetele tematice. Numărul cel mai mare alege primul. Dacă obții un număr pe care îl are deja altcineva, învârți din nou. Apoi fiecare alege un al doilea pachet, în ordine inversă.",
      draftIntroSolo: "Alege 4 pachete tematice. Cărțile vor veni doar din aceste pachete.",
      draftSpin: "{name}: atinge ruleta ca să învârți pentru ordinea de alegere.",
      draftSpun: "{name} a obținut {n}.",
      draftClash: "{name} a obținut {n}, la fel ca {other}. Învârte din nou.",
      draftPick: "{name}, alege un pachet.",
      draftShort: "Nu au fost destule pachete pentru ca fiecare să primească partea întreagă.",
      draftDone: "Cărțile din acest joc vin din toate pachetele alese, indiferent cine le-a ales. Pachetul și cine l-a ales apar în partea de sus a fiecărei cărți.",
      homeDecks: "Avantajul pachetului propriu",
      infoHomeDecks: "Oprit: fiecare pachet ales are aceeași șansă să dea următoarea carte, indiferent a cui e tura. Pornit: 4 din 10 cărți ale tale vin din pachetele alese de tine."
    }
  };
  Object.keys(add).forEach((l) => { window.I18N[l] = Object.assign(window.I18N[l] || {}, add[l]); });
})();
