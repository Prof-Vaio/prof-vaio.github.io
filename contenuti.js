// QUI SI AGGIUNGONO MATERIALI E APP.
// Copia una riga { ... }, cambia i testi tra virgolette e lascia la virgola in fondo.
//   classe:  1, 2, 3, 4 o 5
//   link:    un indirizzo https://... oppure un file caricato nella cartella "file" (file/nome.pdf)
//   arte:    l'illustrazione (nomi in arte.js). Se non la metti, ne compare una generica.
const MATERIALI = [
  { classe: 1, arte: "fairplay", titolo: "Inventiamo un gioco di fair play", testo: "A gruppi inventate un gioco e lo fate provare a tutta la classe.", tipo: "Consegna e griglia, anche in PDF", link: "consegne/fair-play.html" },
  { classe: 3, arte: "muscolo", titolo: "Il sistema muscolare", testo: "Come sono fatti i muscoli, come si contraggono e quali usi quando ti alleni. Con cinque domande sfida.", tipo: "Presentazione PDF, 28 pagine, 12 MB", link: "file/sistema-muscolare.pdf" },
  { classe: 3, arte: "circuito", titolo: "Circuit training", testo: "In gruppo progettate e conducete una lezione per tutta la classe.", tipo: "Consegna e griglia, anche in PDF", link: "consegne/circuit-training.html" },
  { classe: 3, arte: "doping", titolo: "Il doping nello sport", testo: "Le regole, i controlli, le sostanze vietate e i casi più discussi. Con nove domande sfida.", tipo: "Presentazione PDF, 51 pagine, 17 MB", link: "file/doping-nello-sport.pdf" },
  { classe: 3, arte: "quiz", titolo: "Quiz: il doping", testo: "Venti domande sulla lezione, con la correzione subito.", tipo: "Ripasso, senza voto", link: "quiz.html?q=doping" },
  { classe: 3, arte: "integratori", titolo: "Gli integratori alimentari", testo: "Che cosa promettono, che cosa dicono le prove, come leggere le etichette.", tipo: "Dispensa, anche in PDF", link: "dispense/integratori-alimentari.html" },
  { classe: 3, arte: "quiz", titolo: "Quiz: integratori alimentari", testo: "Dieci domande sulla dispensa, con la correzione subito.", tipo: "Ripasso, senza voto", link: "quiz.html?q=integratori" },
  { classe: 3, arte: "inglese", titolo: "Quiz: esercizi in inglese", testo: "I nomi da usare nella scheda del circuit training.", tipo: "Ripasso, senza voto", link: "quiz.html?q=inglese" },
  { classe: 4, arte: "alimentazione", titolo: "Alimentazione", testo: "Principi nutritivi, pasti della giornata, metabolismo basale e fast food.", tipo: "Presentazione Prezi", link: "https://prezi.com/view/quUxeg695d5voN59XLRl/" },
  { classe: 4, arte: "alimentazione", titolo: "Alimentazione: la dispensa", testo: "Calorie, principi nutritivi, calcolo del fabbisogno, fast food e pasti della giornata.", tipo: "Dispensa PDF, 9 pagine", link: "file/alimentazione.pdf" },
  { classe: 4, arte: "diario", titolo: "Il diario alimentare di una settimana", testo: "Sette giorni di pasti da registrare e commentare: che cosa fare e che cosa osservare.", tipo: "Consegna, anche in PDF", link: "consegne/diario-alimentare.html" },
  { classe: 4, arte: "settimana", titolo: "Una settimana nel piatto", testo: "Un diario alimentare di esempio, giorno per giorno, con grafici e commenti.", tipo: "Presentazione PDF, 10 pagine", link: "file/settimana-di-esempio.pdf" },
  { classe: 4, arte: "ascolto", titolo: "Disturbi del comportamento alimentare", testo: "Che cosa sono, da dove nascono, come si curano.", tipo: "Dispensa, anche in PDF", link: "dispense/disturbi-alimentari.html" },
  { classe: 5, arte: "olimpiadi", titolo: "Le Olimpiadi e la politica", testo: "La presentazione della lezione, da rivedere a casa.", tipo: "Presentazione Prezi", link: "https://prezi.com/view/cqfTIfyVf6UL2LjsKKB7/" },
  { classe: 5, arte: "olimpiadi", titolo: "Le Olimpiadi e la politica: la dispensa", testo: "Da de Coubertin alla Guerra Fredda, con Berlino 1936, Città del Messico 1968, Monaco 1972 e Mandela.", tipo: "Dispensa PDF, 25 pagine", link: "file/olimpiadi-e-politica.pdf" },
  { classe: 5, arte: "video", titolo: "Sport, diritti e potere", testo: "Il video di gruppo: cinque episodi da raccontare, discutere e giudicare.", tipo: "Consegna e griglia", link: "consegne/sport-diritti-potere.html" },
];
const APP = [
  { arte: "circuito", titolo: "Missioni di movimento", testo: "Cinque missioni a squadre con timer e punti per le buone abitudini di movimento.", tipo: "Un telefono per squadra, senza voto", link: "missioni-di-movimento.html" },
  { arte: "muscoli", titolo: "Atlante dei muscoli", testo: "Settantanove muscoli in 3D: gira il modello, toccane uno e guarda che cosa fa, dove nasce e dove si inserisce.", tipo: "Funziona su telefono e computer. Ogni zona scarica da 2 a 5 MB.", link: "muscoli/" },
  { arte: "movimento", titolo: "Squat, affondo, salto e corsa", testo: "Filma un compagno: l’app misura angoli, ripetizioni e differenze tra destra e sinistra.", tipo: "Serve un telefono o un computer. La prima analisi scarica circa 16 MB.", link: "movimento/" },
  { arte: "tavoletta", titolo: "Tavoletta propriocettiva", testo: "Il telefono fissato sulla tavoletta ne misura l’inclinazione: test di equilibrio e giochi.", tipo: "Servono tavoletta, telefono, uno schermo e internet.", link: "tavoletta/" },
  { arte: "plank", titolo: "Plank Check", testo: "La fotocamera controlla se caviglia, ginocchio, anca e spalla sono in linea.", tipo: "Serve un telefono con fotocamera.", link: "plank/plank-check.html" },
  { arte: "peso", titolo: "Getto del peso", testo: "Carica il video di un lancio e misura angolo, altezza e velocità di rilascio.", tipo: "Serve il video di un lancio, ripreso di lato.", link: "getto-del-peso/" },
];
