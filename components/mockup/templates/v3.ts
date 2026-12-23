// Estratto da public/mockup-corso/v3.html: stessi contenuti, ma montati dentro il vero SiteChrome
// (nav e footer reali) invece del menu ricostruito a mano.
export const css = `
  :host{
    /* un solo azzurro in tutto il sito: quello globale (--azzurro in
       globals.css). Il fallback serve solo se il template viene montato
       fuori dal sito. --pad NON e' ridefinito: eredita il gutter del
       sito, cosi' la pagina si allinea a nav e footer reali. */
    --blue:var(--azzurro,#71B8FF);
    --giallo:var(--giallo-fluo,#DEFF3B);
    --ink:#0A0A0A;
    --ink-2:#161616;
    --white:#FFFFFF;
    --blue-soft:color-mix(in srgb,var(--blue) 62%,var(--white));
    --blue-hover:color-mix(in srgb,var(--blue) 80%,var(--white));
    --blue-ink:color-mix(in srgb,var(--ink) 78%,var(--blue));
    --txt-2:rgba(255,255,255,.62);
    /* questo pannello è scuro di suo: i token funzionali vanno presi
       nella variante da fondo scuro, non quella di :root (il rosso
       d'inchiostro su nero starebbe a 1.3:1). */
    --errore:#FF9A94;
    --hair:.5px;
  }
  :host,:host *{box-sizing:border-box;margin:0;padding:0;}
  :host{scroll-behavior:smooth;}
  :host{display:block;background:var(--ink);color:var(--white);
    font-family:var(--font-body),system-ui,sans-serif;padding-top:var(--header-h);
    font-size:16px;line-height:1.35;-webkit-font-smoothing:antialiased;}
  [id]{scroll-margin-top:calc(var(--header-h) + 18px);}
  img{display:block;width:100%;height:100%;object-fit:cover;}
  button{font-family:inherit;cursor:pointer;}
  [contenteditable="true"]{outline:none;}
  .arr{display:inline-flex;vertical-align:middle;}
  .arr svg{display:block;}
  .arr.w{transform:rotate(180deg);}


  header.site{display:flex;align-items:center;justify-content:space-between;
    padding:22px var(--pad);border-bottom:var(--hair) solid color-mix(in srgb,var(--blue) 30%,transparent);}
  header.site .logo{font-weight:700;font-size:20px;letter-spacing:-.01em;}
  nav.mainnav{display:flex;gap:32px;align-items:center;}
  nav.mainnav a{color:var(--blue);text-decoration:none;font-size:15px;font-weight:600;}
  .pill{appearance:none;border:none;border-radius:999px;padding:12px 26px;
    font-weight:600;font-size:14.5px;white-space:nowrap;
    display:inline-flex;align-items:center;gap:9px;}
  /* freccia del download: scende di un filo quando passi sul tasto */
  .pill .dl{transition:transform .25s cubic-bezier(.22,1,.36,1);}
  .pill:hover .dl{transform:translateY(2px);}
  .pill-dark{background:var(--blue);color:var(--ink);}
  .pill-dark:hover{background:var(--blue-hover);}
  .pill-outline{background:transparent;border:1px solid var(--ink);color:var(--ink);}
  /* variante per i tasti SOPRA una foto */
  .pill-white{background:transparent;border:1px solid rgba(255,255,255,.55);color:var(--white);
    backdrop-filter:blur(2px);}
  .pill-white:hover{background:var(--white);color:var(--ink);border-color:var(--white);}
  .pill-outline-ink{background:transparent;border:1px solid var(--blue);color:var(--blue);}
  .pill-outline-ink:hover{background:var(--blue);color:var(--ink);}

  /* hero su AZZURRO pieno (riunione 17/09): il colore corre fino allo
     slider. Tre aree di griglia: testi | video, info+CTA sotto i testi
     — così su mobile il video può salire fra sottotitolo e info */
  /* altezza FISSA sul viewport (non segue il contenuto): con le sei
     voci della tabella la colonna sinistra si allungava e il video
     cresceva oltre lo schermo — 68px è il marquee, che resta a filo
     del fold */
  .hero{display:grid;grid-template-columns:minmax(520px,45%) 1fr;grid-template-rows:auto 1fr;
    height:calc(100svh - var(--header-h) - 68px);min-height:600px;
    background:var(--blue);color:var(--ink);}
  .hero-left{grid-area:1/1;padding:44px var(--pad) 0;display:flex;flex-direction:column;}
  .hero-info{grid-area:2/1;padding:0 var(--pad) 48px;display:flex;flex-direction:column;justify-content:flex-end;}
  .eyebrow{font-size:13px;font-weight:600;margin-bottom:18px;font-family:var(--font-body),system-ui,sans-serif;
    color:color-mix(in srgb,var(--ink) 68%,transparent);}
  h1.hero-h1{font-size:clamp(34px,4vw,54px);line-height:.96;font-weight:700;margin:0 0 22px;letter-spacing:-.02em;}
  /* riga per la ricerca DENTRO l'h1 (specifiche SEO 10/12): un terzo
     scarso del nome e peso medio, così Google legge le due righe come
     un titolo solo ma in pagina il nome resta il protagonista */
  .h1-sub{display:block;font-size:.34em;line-height:1.12;font-weight:600;
    letter-spacing:-.01em;margin-top:.42em;max-width:16em;}
  .hero-sub{font-size:19px;font-weight:500;line-height:1.26;margin:0 0 28px;max-width:420px;}
  /* info corso: TABELLA a 2 colonne (reference v4) — riga sopra, riga
     sotto ogni cella e divisore verticale al centro; le celle della
     stessa riga condividono l'altezza, quindi i fili sono continui */
  .meta-grid{display:grid;grid-template-columns:1fr 1fr;
    border-top:var(--hair) solid color-mix(in srgb,var(--ink) 28%,transparent);
    margin-bottom:38px;}
  .meta-grid>div{padding:15px 0 18px;
    border-bottom:var(--hair) solid color-mix(in srgb,var(--ink) 28%,transparent);}
  .meta-grid>div:nth-child(odd){border-right:var(--hair) solid color-mix(in srgb,var(--ink) 28%,transparent);
    padding-right:24px;}
  .meta-grid>div:nth-child(even){padding-left:24px;}
  /* cella spaiata in chiusura (corsi con 5 voci): niente filo a destra */
  .meta-grid>div:last-child:nth-child(odd){border-right:0;}
  .meta-grid .lab{font-size:12.5px;font-weight:500;margin-bottom:6px;
    color:color-mix(in srgb,var(--ink) 62%,transparent);}
  /* label sempre con l'iniziale maiuscola, da qualunque fonte arrivino */
  .meta-grid .lab::first-letter,.plan .n::first-letter,
  .fac-card h3::first-letter{text-transform:uppercase;}
  .meta-grid .val{font-size:clamp(15px,1.1vw,17px);font-weight:700;
    letter-spacing:-.025em;line-height:1.18;}
  /* riga di servizio sotto al valore (brief 28/09: sei voci solo
     informative, mai cliccabili — l'attenzione resta sulle due CTA) */
  .meta-grid .sub{font-size:12.5px;line-height:1.35;margin-top:4px;
    color:color-mix(in srgb,var(--ink) 62%,transparent);}
  .hero-cta{display:flex;flex-wrap:wrap;gap:12px;align-self:flex-start;}
  a.pill{text-decoration:none;}
  .btns{display:flex;flex-wrap:wrap;gap:12px;align-items:center;}
  /* Contattaci: nero pieno (a sinistra) */
  .pill-ink{background:var(--ink);color:var(--white);}
  .pill-ink:hover{background:var(--ink-2);}
  /* Scarica il piano di studi: la freccia compare solo in hover e il
     tasto si ALLARGA per farle posto — a riposo la scritta resta
     centrata, niente vuoto a destra */
  .pill-reveal{gap:0;}
  .pill-reveal .dl{width:0;margin-left:0;opacity:0;transform:translateY(-4px);
    transition:width .25s cubic-bezier(.22,1,.36,1),margin-left .25s cubic-bezier(.22,1,.36,1),
      opacity .2s ease,transform .25s cubic-bezier(.22,1,.36,1);}
  .pill-reveal:hover .dl{width:15px;margin-left:9px;opacity:1;transform:translateY(2px);}
  .hero-right{grid-area:1/2/3/3;position:relative;overflow:hidden;min-height:420px;}
  /* laptop bassi: la colonna sinistra si compatta per stare nell'altezza
     fissa; sotto i 720px di viewport si torna a flusso (meglio scrollare
     che tagliare la tabella) */
  @media(max-height:840px) and (min-width:1001px){
    .hero-left{padding-top:30px;}
    h1.hero-h1{font-size:clamp(30px,3.2vw,44px);margin-bottom:16px;}
    .hero-sub{font-size:17px;margin-bottom:22px;}
    .meta-grid{margin-bottom:26px;}
    .meta-grid>div{padding:10px 0 12px;}
    .meta-grid .val{font-size:14.5px;}
    .meta-grid .sub{font-size:12px;}
    .hero-info{padding-bottom:34px;}
  }
  @media(max-height:720px) and (min-width:1001px){
    .hero{height:auto;min-height:0;}
  }
  .hero-right img,.hero-right video{position:absolute;inset:0;
    width:100%;height:100%;object-fit:cover;display:block;}

  /* slider: sfondo azzurro, testo nero, INTERAMENTE cliccabile (apre la
     modale contatti) — il colore dell'hero corre fino a qui */
  .marquee-wrap{display:block;background:var(--blue);overflow:hidden;padding:12px 0;white-space:nowrap;
    border-top:var(--hair) solid color-mix(in srgb,var(--ink) 35%,transparent);
    border-bottom:var(--hair) solid color-mix(in srgb,var(--ink) 35%,transparent);
    cursor:pointer;text-decoration:none;transition:background .25s ease;}
  .marquee-wrap:hover{background:var(--blue-hover);}
  /* due gruppi IDENTICI, ognuno con il proprio distacco di coda (padding-right):
     cosi' translate3d(-50%) coincide esattamente con la larghezza di un gruppo
     e la giunta e' invisibile. Con il gap sulla track mancava un distacco
     proprio nel punto di ricongiunzione. */
  .marquee-track{display:flex;width:max-content;animation:scroll 28s linear infinite;}
  /* stesso identico passo fra tutti gli elementi: frase - tasto - frase.
     Il distacco di coda del gruppo vale quanto il gap, altrimenti il
     ritmo salta nel punto di ricongiunzione del loop */
  .marquee-group{display:flex;align-items:center;gap:46px;padding-right:46px;}
  .mq-unit{display:flex;align-items:center;gap:46px;}
  .marquee-track span{color:var(--ink);font-size:clamp(22px,2.4vw,30px);font-weight:700;letter-spacing:-.02em;}
  .marquee-track .pill{background:var(--ink);color:var(--white);border:1px solid var(--ink);
    border-radius:999px;padding:12px 28px;font-size:16px;line-height:1.1;}
  @keyframes scroll{from{transform:translate3d(0,0,0);}to{transform:translate3d(-50%,0,0);}}

  section.block{padding:clamp(56px,8vw,96px) var(--pad);}
  section.block.tight{padding-top:32px;}
  h2.sec{font-size:clamp(30px,3.4vw,46px);font-weight:700;letter-spacing:-.02em;line-height:1.02;margin:0 0 26px;}
  /* il tasto si allinea al BASSO del blocco titolo+sottotitolo */
  .sec-flex-head{display:flex;justify-content:space-between;align-items:flex-end;
    flex-wrap:wrap;gap:20px;margin-bottom:40px;}
  .lede{font-size:18px;line-height:1.4;max-width:760px;margin:0 0 18px;font-weight:400;}
  .lede b{font-weight:700;}
  /* attacco svizzero: il primo capoverso sale di un gradino ed e' tutto
     in semibold, poi il testo torna alla misura di lettura.
     :first-child sul FIGLIO DIRETTO, altrimenti prende anche i
     paragrafi dentro altri blocchi della griglia */
  .pan-grid > div > .lede:first-of-type{font-size:21px;font-weight:600;
    line-height:1.3;letter-spacing:-.01em;margin-bottom:22px;}
  .pan-grid > div > .lede:first-of-type b{font-weight:inherit;}

  /* titolo, testo e video nella stessa griglia: le due colonne sono
     alte uguali e il video si allunga su tutta la colonna di testo */
  .pan-grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,4vw,60px);align-items:stretch;}
  .pan-grid > div{display:flex;flex-direction:column;}
  .pan-grid h2.sec{margin-bottom:clamp(24px,3vw,44px);}
  .video-card{background:var(--ink);overflow:hidden;height:100%;min-height:340px;
    display:flex;align-items:center;justify-content:center;position:relative;}
  .video-card img{position:absolute;inset:0;opacity:.45;}
  /* il play torna ROSSO come nei mockup del cliente (.video-card .play
     #E23B3B): era diventato azzurro brand con la regola "un solo
     azzurro", ma il rosso qui non è un accento, è l'affordance del play
     — il triangolo torna bianco di conseguenza. */
  .video-card .play{width:64px;height:64px;border-radius:50%;background:var(--play,#E23B3B);
    display:flex;align-items:center;justify-content:center;position:relative;}
  .video-card .play::after{content:"";border-left:16px solid var(--white);border-top:10px solid transparent;
    border-bottom:10px solid transparent;margin-left:4px;}
  .video-cap{position:absolute;top:16px;left:16px;color:#fff;font-size:14px;font-weight:600;z-index:1;}
  .video-cap small{display:block;font-weight:400;font-size:11px;opacity:.7;margin-top:2px;color:#fff;}

  /* indice di sezione: barra in AZZURRO pieno, tutto cio' che ci sta
     sopra in nero (l'azzurro e' chiaro: il bianco non reggerebbe) */
  .subnav{position:sticky;top:var(--header-h);z-index:40;background:var(--blue);
    border-bottom:var(--hair) solid color-mix(in srgb,var(--ink) 30%,transparent);
    display:flex;justify-content:space-between;align-items:stretch;gap:20px;
    padding:0 var(--pad);height:58px;}
  .subnav .course{display:flex;align-items:center;color:var(--ink);font-weight:700;font-size:14px;
    letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  /* le 4 voci si incolonnano sotto le voci del menu vero: la posizione
     arriva da JS (misura le voci nel light DOM), qui c'e' solo il
     ripiego quando il menu non c'e' — mobile o misura non riuscita */
  .subnav .jump{display:flex;align-items:stretch;gap:34px;overflow-x:auto;scrollbar-width:none;}
  .subnav .jump::-webkit-scrollbar{display:none;}
  /* allineata: il blocco parte alla stessa x della PRIMA voce del menu.
     Incolonnare ogni voce sotto la sua (le etichette sono piu' larghe
     delle voci di menu) le faceva toccare. */
  .subnav .jump.aligned{position:absolute;top:0;height:100%;overflow:visible;}
  .subnav .tail{display:flex;align-items:center;gap:26px;margin-left:auto;flex-shrink:0;}
  .subnav .jump a,.subnav .tail .year{position:relative;display:inline-flex;align-items:center;gap:3px;
    color:color-mix(in srgb,var(--ink) 62%,transparent);
    font-size:14px;font-weight:600;letter-spacing:-.025em;text-decoration:none;
    white-space:nowrap;transition:color .22s ease;}
  /* voce non cliccabile: dato, non link — ma nero pieno */
  .subnav .tail .year{color:var(--ink);cursor:default;}
  /* frecce di salto fra le sezioni numerate, in coda alla fila */
  .subnav .steps{display:flex;align-items:center;gap:6px;margin-left:2px;}
  .subnav .step{width:28px;height:28px;border-radius:50%;flex-shrink:0;
    border:1px solid color-mix(in srgb,var(--ink) 35%,transparent);background:transparent;
    color:var(--ink);display:inline-flex;align-items:center;justify-content:center;
    transition:background .2s ease,border-color .2s ease,opacity .2s ease;}
  .subnav .step:hover{background:var(--ink);color:var(--blue);border-color:var(--ink);}
  .subnav .step[disabled]{opacity:.3;pointer-events:none;}
  /* numero e nome della sezione hanno la STESSA misura: il numero piu'
     piccolo creava due allineamenti ottici diversi in ogni voce */
  .subnav .jump .idx{font-size:14px;font-weight:600;letter-spacing:-.025em;
    color:color-mix(in srgb,var(--ink) 38%,transparent);transition:color .22s ease;}
  .subnav .jump a:hover{color:var(--ink);}
  .subnav .jump a.is-active{color:var(--ink);}
  .subnav .jump a.is-active .idx{color:var(--ink);}
  /* voce attiva = mirino: quattro angoli disegnati con otto segmenti di
     gradiente in un solo pseudo-elemento (niente markup in piu') */
  .subnav .jump a::before{content:"";position:absolute;inset:15px -9px;pointer-events:none;
    --c:color-mix(in srgb,var(--ink) 55%,transparent);--t:1.5px;--l:7px;
    background:
      linear-gradient(var(--c),var(--c)) 0 0/var(--l) var(--t) no-repeat,
      linear-gradient(var(--c),var(--c)) 0 0/var(--t) var(--l) no-repeat,
      linear-gradient(var(--c),var(--c)) 100% 0/var(--l) var(--t) no-repeat,
      linear-gradient(var(--c),var(--c)) 100% 0/var(--t) var(--l) no-repeat,
      linear-gradient(var(--c),var(--c)) 0 100%/var(--l) var(--t) no-repeat,
      linear-gradient(var(--c),var(--c)) 0 100%/var(--t) var(--l) no-repeat,
      linear-gradient(var(--c),var(--c)) 100% 100%/var(--l) var(--t) no-repeat,
      linear-gradient(var(--c),var(--c)) 100% 100%/var(--t) var(--l) no-repeat;
    opacity:0;transform:scale(1.06);
    transition:opacity .22s ease,transform .3s cubic-bezier(.22,1,.36,1);}
  .subnav .jump a.is-active::before{opacity:1;transform:none;}

  /* intestazione centrata (titolo + lede) */
  .head-center{text-align:center;max-width:820px;margin:0 auto clamp(44px,5vw,64px);}
  .head-center h2.sec{margin-bottom:18px;}
  .head-center .lede{max-width:640px;margin:0 auto;}

  /* modulo competenze: griglia a filo con hairline ricavata dal gap
     (niente border sulle celle, cosi' le righe non raddoppiano mai) */
  /* griglia a 6 tracce così l'ultima riga non lascia MAI buchi: cella
     normale = 2 tracce (3 per riga), .half = 3 (due a metà riga),
     .wide = riga intera con foto a fianco del testo */
  .skillgrid{display:grid;grid-template-columns:repeat(6,1fr);gap:var(--hair);
    background:color-mix(in srgb,var(--blue) 28%,transparent);border:var(--hair) solid color-mix(in srgb,var(--blue) 28%,transparent);}
  .skill{grid-column:span 2;}
  .skill.half{grid-column:span 3;}
  /* misure FISSE, non legate alla larghezza della colonna: le sei celle
     devono leggersi come sei voci della stessa lista */
  /* card competenza CON foto in testa (riunione 17/09) */
  .skill{background:var(--ink);padding:0;
    display:flex;flex-direction:column;min-height:210px;transition:background .25s ease;}
  .skill:hover{background:var(--ink-2);}
  .skill .ph{aspect-ratio:16/10;overflow:hidden;}
  .skill .ph img{transition:transform .5s cubic-bezier(.22,1,.36,1);}
  .skill:hover .ph img{transform:scale(1.04);}
  .skill .txt{padding:20px 24px 28px;display:flex;flex-direction:column;flex:1;}
  .skill .n{font-size:12.5px;font-weight:600;letter-spacing:.04em;color:var(--blue);
    margin-bottom:14px;}
  .skill h3{font-size:21px;font-weight:700;line-height:1.12;letter-spacing:-.02em;margin:0 0 10px;}
  .skill p{font-size:15px;line-height:1.4;color:var(--txt-2);margin:auto 0 0;max-width:30ch;}
  /* voce ORFANA nell'ultima riga (es. 4 competenze su griglia a 3): la
     card si allarga su tutta la riga come DUE COLONNE 50/50 — foto a
     sinistra, testo a destra, stessa grammatica delle celle. La foto è
     assoluta dentro la sua metà: l'altezza la decide la card, non il
     taglio dell'immagine */
  .skill.wide{grid-column:1/-1;flex-direction:row;align-items:stretch;min-height:0;}
  /* stesso ratio delle celle, larghezza foto = larghezza delle celle
     accanto: le foto hanno SEMPRE la stessa altezza. .w2 = la wide
     convive con celle a metà riga (n=4 o da sola) → foto al 50% */
  .skill.wide .ph{aspect-ratio:16/10;width:calc(100%/3);flex:none;position:relative;}
  .skill.wide.w2 .ph{width:50%;}
  .skill.wide .ph img{position:absolute;inset:0;}
  .skill.wide .txt{flex:1;padding:22px 28px 28px;}
  .skill.wide p{margin:8px 0 0;max-width:52ch;}
  @media(max-width:1080px){
    /* due per riga: celle e metà coincidono, la wide tiene foto al 50% */
    .skill,.skill.half{grid-column:span 3;}
    .skill.wide .ph,.skill.wide.w2 .ph{width:50%;}
  }
  @media(max-width:620px){
    .skillgrid{grid-template-columns:1fr;}.skill{min-height:0;}
    .skill,.skill.half,.skill.wide{grid-column:auto;}
    .skill.wide{flex-direction:column;}
    .skill.wide .ph,.skill.wide.w2 .ph{width:100%;aspect-ratio:16/10;}
  }
  /* sotto i 560 la tabella info va a colonna singola (come la reference) */
  @media(max-width:560px){
    .meta-grid{grid-template-columns:1fr;}
    .meta-grid>div:nth-child(odd){border-right:0;padding-right:0;}
    .meta-grid>div:nth-child(even){padding-left:0;}
  }

  .carousel{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;
    scrollbar-width:none;margin-right:calc(-1 * var(--pad));}
  .carousel::-webkit-scrollbar{display:none;}
  .fac-card{flex:0 0 calc((100% - 2 * 20px)/2.5);scroll-snap-align:start;background:transparent;color:var(--white);}
  .fac-card .img{aspect-ratio:4/3;overflow:hidden;}
  .fac-card .txt{padding:16px 0 0;}
  .fac-card h3{font-size:18px;font-weight:700;margin:0 0 8px;}
  .fac-card p{font-size:14px;line-height:1.4;margin:0;color:var(--txt-2);max-width:38ch;}
  /* comandi del carosello: pallini di posizione a sinistra delle frecce,
     sulla stessa riga */
  .carousel-nav{display:flex;align-items:center;gap:8px;justify-content:flex-end;margin-top:24px;}
  .dots{display:flex;align-items:center;gap:7px;margin-right:12px;}
  .dot{width:7px;height:7px;border-radius:50%;padding:0;border:none;flex-shrink:0;
    background:color-mix(in srgb,var(--blue) 30%,transparent);
    transition:background .25s ease,transform .25s ease;}
  .dot.on{background:var(--blue);transform:scale(1.25);}
  /* flex:none: dentro .quotes la citazione preme sulle frecce e senza
     il blocco allo shrink il cerchio si schiaccia a ovale (mobile) */
  .cnav-btn{flex:none;width:42px;height:42px;border-radius:50%;border:1px solid var(--blue);background:transparent;
    color:var(--blue);display:flex;align-items:center;justify-content:center;}
  .cnav-btn:hover{background:var(--blue);color:var(--ink);}

  /* struttura del corso: testo SEO a sinistra, accordion incolonnato
     sotto al tasto "Scarica il piano di studi" (stesso bordo destro) */
  .struct-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);
    gap:clamp(30px,4.5vw,84px);align-items:start;}
  .struct-text p{font-size:16px;line-height:1.42;color:var(--txt-2);margin:0 0 16px;max-width:54ch;}
  .struct-text p:last-child{margin-bottom:0;}
  .struct-text b{color:var(--white);font-weight:600;}
  /* stesso attacco svizzero della panoramica */
  .struct-text p:first-child{font-size:21px;font-weight:600;line-height:1.3;
    letter-spacing:-.01em;color:var(--white);margin-bottom:22px;max-width:40ch;}
  .struct-text p:first-child b{font-weight:inherit;}
  .struct-grid .accordion{max-width:none;margin-top:-22px;}
  @media(max-width:1000px){
    .struct-grid{grid-template-columns:1fr;gap:34px;}
    .struct-grid .accordion{margin-top:0;}
  }

  /* ————— mobile ————— */
  @media(max-width:760px){
    /* indice: via il nome del corso troncato e l'anno, restano le voci
       numerate (scorrono) e le frecce di salto */
    .subnav{gap:12px;height:54px;}
    .subnav .course,.subnav .tail .year{display:none;}
    .subnav .jump{gap:20px;flex:1;margin-right:0;padding-right:4px;}
    .subnav .jump a{font-size:13px;}
    .subnav .jump a::before{inset:13px -7px;--l:6px;}
    .subnav .tail{gap:0;}

    /* dati della hero: tabella compatta, sotto al video */
    .meta-grid{margin-bottom:30px;}
    .meta-grid>div{padding-top:13px;padding-bottom:15px;}
    .meta-grid>div:nth-child(odd){padding-right:16px;}
    .meta-grid>div:nth-child(even){padding-left:16px;}
    .meta-grid .val{font-size:15px;}
    .hero-left{padding-top:32px;}
    h1.hero-h1{font-size:clamp(30px,8.5vw,38px);}
    .hero-sub{font-size:17px;margin-bottom:26px;}
    /* primo atterraggio = titolo, sottotitolo e video (stile Catalyst) */
    .hero-right{min-height:52svh;}

    /* titolo e tasto impilati: affiancati restavano schiacciati */
    .sec-flex-head{flex-direction:column;align-items:flex-start;gap:16px;margin-bottom:28px;}
    .sec-flex-head .pill{align-self:flex-start;}

    .skill{padding:22px 22px 26px;}
    .skill .n{margin-bottom:12px;}
    section.block{padding:52px var(--pad);}
    section.block.tight{padding-top:28px;}
    .carousel-nav{justify-content:space-between;}
  }


  /* ammissioni (brief 28/09): tutto APERTO, niente accordion — le
     informazioni decisive (requisiti, posti, rette) non stanno dietro
     un "+". Tre passaggi, rette affiancate, agevolazioni in riga e
     fascia finale "Venti posti all'anno" con la CTA */
  .adm-intro{font-size:21px;font-weight:600;line-height:1.3;letter-spacing:-.01em;
    margin:0 0 clamp(32px,4vw,48px);max-width:46ch;}
  /* paragrafi di seguito all'attacco (requisiti per-corso da Sanity) */
  .adm-note{font-size:15px;line-height:1.45;color:var(--txt-2);max-width:64ch;
    margin:0 0 14px;}
  .adm-note:last-of-type{margin-bottom:clamp(32px,4vw,48px);}
  .steps{list-style:none;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));
    gap:clamp(12px,1.2vw,16px);}
  .steps li{border-top:var(--hair) solid color-mix(in srgb,var(--blue) 30%,transparent);
    padding-top:16px;}
  .steps .n{display:block;font-size:12.5px;font-weight:600;letter-spacing:.04em;
    color:var(--blue);margin-bottom:12px;}
  .steps h3{font-size:19px;font-weight:700;letter-spacing:-.01em;margin:0 0 8px;}
  .steps p{font-size:14.5px;line-height:1.4;color:var(--txt-2);margin:0;max-width:34ch;}
  /* intestazione a sinistra, agevolazioni INCOLONNATE a destra nella
     riga alta della sezione (brief 29/09); le rette sotto, a tutta
     larghezza. STESSA griglia degli step qui sotto: il blocchetto si
     incolonna esattamente sulla colonna del passaggio 03 — linee e
     testi allineati */
  .adm-head{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));
    gap:clamp(12px,1.2vw,16px);align-items:start;}
  .adm-head>div{grid-column:1/3;}
  .adm-head .perks{grid-column:3;}
  .adm-head .adm-intro{margin-bottom:0;}
  .adm-head+.steps{margin-top:clamp(32px,4vw,48px);}
  /* riga rette: STESSA griglia a 3 colonne degli step — intestazione
     (titolo + sottotitolo sotto) in colonna 1, le due caselle prezzo
     allineate alle colonne 02 e 03 */
  .fees-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));
    gap:clamp(12px,1.2vw,16px);align-items:stretch;margin-top:clamp(44px,5vw,64px);}
  .fees-head h3{font-size:22px;font-weight:700;letter-spacing:-.01em;margin:0;}
  .fees-head p{font-size:13.5px;color:var(--txt-2);margin:8px 0 0;max-width:30ch;}
  .plan{background:var(--ink-2);padding:24px 24px 26px;}
  .plan .n{display:block;font-size:12.5px;font-weight:600;letter-spacing:.04em;
    color:var(--blue);margin-bottom:12px;}
  .plan .price{font-size:clamp(30px,3vw,40px);font-weight:700;letter-spacing:-.03em;
    line-height:1;margin:0;}
  .plan .price small{font-size:14px;font-weight:500;color:var(--txt-2);
    letter-spacing:0;margin-left:5px;}
  .plan p{font-size:14px;line-height:1.4;color:var(--txt-2);margin:10px 0 0;}
  .perks{display:flex;flex-direction:column;}
  .perk{border-top:var(--hair) solid color-mix(in srgb,var(--blue) 30%,transparent);
    padding:13px 0 15px;}
  .perks .perk:last-child{border-bottom:var(--hair) solid color-mix(in srgb,var(--blue) 30%,transparent);}
  .perk b{display:block;font-size:14.5px;font-weight:700;margin-bottom:3px;}
  .perk span{font-size:13px;line-height:1.4;color:var(--txt-2);}
  .linkbtn{background:none;border:none;padding:0;color:var(--blue);font-size:13px;
    text-decoration:underline;text-underline-offset:3px;text-align:left;}
  .linkbtn:hover{color:var(--white);}
  /* link facoltativo dentro un riquadro prezzo: sta sotto la descrizione
     e vuole il suo respiro (nel perk il margine ce l'ha già lo span) */
  .plan .linkbtn{display:inline-block;margin-top:10px;}
  /* segnaposto in attesa di dati dal cliente */
  .todo{color:var(--blue);}
  .adm-band{background:var(--blue);color:var(--ink);display:flex;justify-content:space-between;
    align-items:center;gap:20px;flex-wrap:wrap;padding:24px 26px;margin-top:30px;}
  .adm-band p{margin:0;font-size:clamp(20px,2vw,26px);font-weight:700;letter-spacing:-.02em;line-height:1.15;}
  .adm-band p span{display:block;font-size:13.5px;font-weight:500;letter-spacing:0;margin-top:5px;
    color:color-mix(in srgb,var(--ink) 65%,transparent);}
  .adm-band .pill{background:var(--ink);color:var(--white);}
  .adm-band .pill:hover{background:var(--ink-2);}
  /* selezione pesata (corsi finanziati): la percentuale fa da etichetta
     grossa della voce, sulla stessa griglia hairline dei passaggi */
  .steps .n.pct{font-size:clamp(26px,2.2vw,32px);font-weight:700;
    letter-spacing:-.03em;color:var(--blue);margin-bottom:10px;}
  /* rete del corso ("Con chi lavori."): due colonne, stessa grammatica
     degli step — il testo è la fila di nomi separati da " · " */
  .steps.cols2{grid-template-columns:repeat(2,minmax(0,1fr));}
  .steps.cols2 p{max-width:60ch;}
  @media(max-width:900px){
    .steps,.steps.cols2{grid-template-columns:1fr;gap:22px;}
    .adm-head{grid-template-columns:1fr;gap:26px;}
    .adm-head>div,.adm-head .perks{grid-column:auto;}
    .fees-row{grid-template-columns:1fr;gap:14px;}
  }

  .accordion{max-width:1000px;}
  /* FAQ: fila piu' larga delle altre liste */
  #faq .accordion{max-width:1400px;}
  .acc-item{border-top:var(--hair) solid color-mix(in srgb,var(--blue) 30%,transparent);}
  .accordion .acc-item:last-child{border-bottom:var(--hair) solid color-mix(in srgb,var(--blue) 30%,transparent);}
  .acc-head{display:flex;justify-content:space-between;align-items:center;padding:22px 0;cursor:pointer;}
  .acc-head h3{font-size:22px;font-weight:700;line-height:1.1;margin:0;}
  .acc-plus{flex-shrink:0;margin-left:20px;width:38px;height:38px;border-radius:999px;border:1px solid color-mix(in srgb,var(--blue) 40%,transparent);
    display:grid;place-items:center;}
  .acc-plus svg{transition:transform .25s ease;}
  .acc-item.open .acc-plus svg{transform:rotate(45deg);}
  .acc-body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s ease;}
  .acc-body>div{overflow:hidden;min-height:0;}
  .acc-item.open .acc-body{grid-template-rows:1fr;}
  .acc-body p{font-size:15.5px;line-height:1.45;margin:0;padding:0 0 26px;font-weight:400;max-width:700px;}
  /* coda delle FAQ: "Hai altre domande?" + Richiedi informazioni */
  .faq-more{display:flex;justify-content:space-between;align-items:center;gap:16px;
    flex-wrap:wrap;margin-top:30px;}
  .faq-more p{margin:0;font-size:17px;font-weight:600;}

  .promo-two{display:grid;grid-template-columns:1fr 1fr;min-height:420px;}
  /* respiro dal separatore: senza, la foto copre il numerino 04 */
  .sezRule+.promo-two{margin-top:26px;}
  /* foto libera: niente titolo sopra, quindi via anche la sfumatura
     che serviva solo a renderlo leggibile */
  .promo-photo{position:relative;overflow:hidden;}
  .promo-photo img{position:absolute;inset:0;}
  .promo-panel{background:var(--blue);color:var(--ink);padding:clamp(32px,4vw,56px);display:flex;flex-direction:column;
    justify-content:center;align-items:flex-start;}
  .promo-panel h2{font-size:clamp(26px,2.6vw,34px);font-weight:700;margin:0 0 18px;letter-spacing:-.01em;}
  .promo-panel p{font-size:15.5px;line-height:1.45;margin:0 0 26px;color:var(--blue-ink);max-width:460px;}

  /* due colonne uguali e larghe: la foto prende meta' schermo, quindi
     il taglio passa da verticale a quadrato */
  .split{display:grid;grid-template-columns:1fr 1fr;gap:clamp(28px,3.5vw,68px);
    align-items:center;padding:0 var(--pad);}
  .split .imgbox{aspect-ratio:1/1;overflow:hidden;}
  .split .imgbox video{width:100%;height:100%;object-fit:cover;display:block;}
  .split h2{font-size:clamp(28px,3vw,42px);font-weight:700;line-height:1.08;margin:0 0 24px;letter-spacing:-.02em;}
  .split p{font-size:16px;line-height:1.45;margin:0 0 16px;}
  .split p b{font-weight:700;}
  /* fascia a schermo pieno: foto a tutto campo, testo sopra in basso a
     sinistra. Il tetto a 940px evita che su monitor alti la foto venga
     tagliata a striscia e il testo resti sperduto in mezzo al nero. */
  .fullshot{position:relative;height:90svh;min-height:520px;max-height:940px;
    display:flex;align-items:flex-end;overflow:hidden;}
  /* il video di sfondo si comporta come la foto: copre tutto il palco.
     object-fit va dichiarato qui, la regola globale vale solo per img */
  .fullshot>img,.fullshot>video{position:absolute;inset:0;
    width:100%;height:100%;object-fit:cover;display:block;}
  .fullshot::after{content:"";position:absolute;inset:0;pointer-events:none;
    background:linear-gradient(to top,rgba(10,10,10,.94) 0%,rgba(10,10,10,.6) 38%,
      rgba(10,10,10,.12) 68%,rgba(10,10,10,.42) 100%);}
  .fullshot .in{position:relative;z-index:1;width:100%;
    padding:clamp(40px,5vw,80px) var(--pad);}
  .fullshot h2{font-size:clamp(32px,4.4vw,64px);font-weight:700;letter-spacing:-.03em;
    line-height:1.02;margin:0 0 18px;max-width:14ch;}
  .fullshot p{font-size:14.5px;line-height:1.35;margin:0 0 9px;
    max-width:56ch;color:rgba(255,255,255,.82);}
  .fullshot .pill{margin-top:18px;}

  /* separatore di sezione: numerino a filo del margine sinistro e riga
     che corre fino al margine destro — dentro il gutter, non a tutta
     pagina come il vecchio bordo */
  .sezRule{display:flex;align-items:center;gap:16px;padding:0 var(--pad);
    margin-top:clamp(52px,6vw,96px);}
  /* il numerino sta SOPRA la riga, non in mezzo: cosi' legge come
     etichetta della sezione che comincia, non come parte del tratto */
  .sezRule span{flex-shrink:0;font-size:12px;font-weight:600;letter-spacing:.02em;
    color:var(--txt-2);align-self:flex-end;margin-bottom:-9px;}
  .sezRule i{flex:1;height:var(--hair);background:color-mix(in srgb,var(--white) 20%,transparent);}
  /* docenti (brief 28/09): griglia — foto, nome, ruolo e una riga di
     credits; il course leader è evidenziato dal filo azzurro */
  .teachgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));
    gap:clamp(14px,1.6vw,22px);}
  .teach .ph{aspect-ratio:4/5;overflow:hidden;background:var(--ink-2);}
  /* docente senza ritratto: monogramma al centro invece del vuoto */
  .teach .ph.noph{display:flex;align-items:center;justify-content:center;}
  .teach .ph.noph span{font-size:clamp(34px,4.4vw,56px);font-weight:700;
    letter-spacing:-.04em;line-height:1;color:var(--txt-2);opacity:.55;}
  .teach.lead .ph{outline:1.5px solid var(--blue);outline-offset:-1.5px;}
  .teach h3{font-size:19px;font-weight:700;letter-spacing:-.01em;margin:14px 0 2px;}
  .teach .trole{font-size:12.5px;color:var(--blue);margin:0 0 8px;}
  .teach .tcred{font-size:13.5px;line-height:1.4;color:var(--txt-2);margin:0;max-width:30ch;}
  .team-cta{display:flex;justify-content:space-between;align-items:center;gap:16px;
    flex-wrap:wrap;margin-top:clamp(28px,3.5vw,44px);}
  .team-cta p{margin:0;font-size:17px;font-weight:600;}
  @media(max-width:900px){.teachgrid{grid-template-columns:repeat(2,minmax(0,1fr));}}

  .cta-dark{margin:0 calc(-1 * var(--pad));position:relative;overflow:hidden;background:var(--blue);min-height:440px;
    display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:60px 40px;}
  .cta-dark h2{position:relative;color:var(--ink);font-size:clamp(30px,3.4vw,46px);font-weight:700;
    line-height:1.1;margin:0 0 20px;max-width:720px;letter-spacing:-.02em;}
  .cta-dark p{position:relative;color:var(--blue-ink);font-size:17px;line-height:1.35;margin:0 0 30px;max-width:520px;}
  /* pastiglia nera sul colore pieno: testo BIANCO, l'azzurro su nero
     restava un terzo colore in mezzo alla fascia */
  .cta-dark .pill{position:relative;background:var(--ink);color:var(--white);}
  .cta-dark .pill:hover{background:var(--white);color:var(--ink);}

  /* testimonial a rotazione: le citazioni stanno tutte nella stessa
     cella di griglia e si scambiano in dissolvenza — cosi' l'altezza e'
     quella della piu' lunga e la sezione non salta a ogni cambio */
  /* frecce spinte ai due margini: lo spazio libero si distribuisce in
     parti uguali, quindi la citazione resta comunque centrata */
  .quotes{display:flex;align-items:center;justify-content:space-between;gap:clamp(14px,3vw,44px);}
  .qtrack{display:grid;flex:0 1 900px;min-width:0;}
  /* il CONTENITORE non anima: appare secco e l'ingresso lo fanno le
     parole riga per riga — col fade del blocco lo stagger si perdeva */
  .qtrack blockquote{grid-area:1/1;opacity:0;visibility:hidden;pointer-events:none;}
  .qtrack blockquote.is-on{opacity:1;visibility:visible;pointer-events:auto;}
  blockquote.pull2{font-size:clamp(22px,2.2vw,30px);font-weight:600;line-height:1.35;letter-spacing:-.02em;
    max-width:900px;margin:0 auto;text-align:center;}
  @media(max-width:700px){
    .quotes{gap:10px;}
    .cnav-btn{width:36px;height:36px;}
  }
  blockquote.pull2 cite{display:block;margin-top:14px;font-size:13px;font-style:normal;font-weight:500;opacity:.7;}
  /* stagger per RIGA: le parole sono wrappate in .qw dalla shell, che
     raggruppa per offsetTop e assegna il ritardo riga per riga */
  .qtrack blockquote .qw{display:inline-block;opacity:0;transform:translateY(14px);
    transition:opacity .5s ease,transform .65s cubic-bezier(.22,1,.36,1);
    transition-delay:var(--qd,0s);}
  .qtrack blockquote.is-on .qw{opacity:1;transform:none;}
  .qtrack blockquote cite{opacity:0;transform:translateY(8px);
    transition:opacity .45s ease .4s,transform .5s cubic-bezier(.22,1,.36,1) .4s;}
  .qtrack blockquote.is-on cite{opacity:1;transform:none;}
  @media(prefers-reduced-motion:reduce){
    .qtrack blockquote .qw,.qtrack blockquote cite{transition:none;}
  }

  /* card "come conoscerci": TUTTA cliccabile, porta alle open date —
     hover con foto che si accende e freccina che compare (riunione) */
  .connect-card{flex:0 0 calc((100% - 2 * 20px)/2.5);scroll-snap-align:start;
    color:var(--white);text-decoration:none;display:block;}
  .connect-card .img{aspect-ratio:4/5;overflow:hidden;position:relative;background:var(--ink-2);
    display:flex;align-items:flex-start;padding:26px;margin-bottom:14px;}
  .connect-card .img h3{position:relative;color:#fff;font-size:32px;font-weight:700;
    line-height:1.02;margin:0;letter-spacing:-.02em;z-index:1;}
  /* trattino piccino sotto il titolo, come sulle card di academy */
  .connect-card .img h3::after{content:"";display:block;width:20px;height:2px;
    background:#fff;margin-top:10px;}
  .connect-card .img img{position:absolute;inset:0;opacity:.55;transition:opacity .3s ease,transform .5s cubic-bezier(.22,1,.36,1);}
  .connect-card:hover .img img{opacity:.75;transform:scale(1.03);}
  .connect-card .cap2{font-size:15.5px;font-weight:600;display:flex;align-items:center;gap:8px;}
  .connect-card .cap2 .arr{opacity:0;transform:translateX(-6px);
    transition:opacity .25s ease,transform .3s cubic-bezier(.22,1,.36,1);}
  .connect-card:hover .cap2 .arr{opacity:1;transform:none;}

  /* ————— modale contatti: la aprono TUTTE le CTA tranne "Scarica il
     piano di studi" (riunione 17/09) — tema nero, 4:3, bordino leggero
     e raggio piccolo (acuto, non pillola), blur sullo sfondo dietro ————— */
  .cmodal{position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;
    padding:20px;}
  .cmodal[hidden]{display:none;}
  .cmodal-back{position:absolute;inset:0;background:rgba(0,0,0,.55);
    backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);}
  /* niente scroll interno (brief 29/09): la card è più larga e alta e
     tutto il form sta nel formato — nome/email affiancati accorciano
     la colonna. overflow:auto resta solo come rete per schermi minuscoli */
  .cmodal-card{position:relative;background:var(--ink);color:var(--white);
    border:1px solid color-mix(in srgb,var(--blue) 30%,transparent);border-radius:6px;
    box-shadow:0 24px 64px rgba(0,0,0,.5);
    width:min(980px,94vw);max-height:94svh;overflow:auto;padding:clamp(32px,4vh,48px) 52px;}
  .cmodal-x{position:absolute;top:16px;right:16px;width:38px;height:38px;border-radius:50%;
    border:1px solid color-mix(in srgb,var(--white) 25%,transparent);background:transparent;color:var(--white);
    display:grid;place-items:center;}
  .cmodal-x:hover{background:var(--white);color:var(--ink);border-color:var(--white);}
  .cmodal-kicker{display:flex;align-items:center;gap:10px;font-size:13px;font-weight:600;
    letter-spacing:0;color:var(--blue);margin:0 0 14px;}
  .cmodal-kicker::before{content:'';width:20px;height:2px;background:var(--blue);flex-shrink:0;}
  .cmodal-card h3{font-size:clamp(30px,3vw,38px);font-weight:700;letter-spacing:-.03em;
    line-height:1.04;margin:0 0 10px;}
  .cmodal-card .sub{font-size:15px;line-height:1.45;color:var(--txt-2);margin:0 0 22px;max-width:46ch;}
  .cmodal-card form{display:flex;flex-direction:column;gap:15px;}
  /* i tre campi corti sulla stessa riga: la colonna si accorcia, il
     popup resta tutto in vista e niente vuoti a destra */
  .cmodal-card .frow{display:grid;grid-template-columns:1fr 1fr 1fr;gap:15px 30px;}
  .cmodal-card label{display:flex;flex-direction:column;gap:8px;font-size:12px;
    font-weight:600;letter-spacing:.03em;color:color-mix(in srgb,var(--white) 60%,transparent);}
  .cmodal-card input,.cmodal-card textarea{font-family:inherit;font-size:15.5px;color:var(--white);
    border:none;border-bottom:1px solid color-mix(in srgb,var(--white) 25%,transparent);background:transparent;
    padding:7px 0 10px;border-radius:0;resize:vertical;}
  /* helper alla stessa misura delle etichette dei campi */
  .cmodal-card ::placeholder{font-size:12px;font-weight:600;letter-spacing:.03em;
    color:color-mix(in srgb,var(--white) 38%,transparent);}
  .cmodal-card input:focus,.cmodal-card textarea:focus{outline:none;border-bottom-color:var(--blue);}
  /* consenso privacy (brief 28/09): link all'informativa + checkbox
     marketing NON preselezionata */
  .cmodal-card .consent{flex-direction:row;gap:10px;align-items:flex-start;
    font-size:12.5px;line-height:1.45;font-weight:400;letter-spacing:0;color:var(--txt-2);}
  .cmodal-card .consent input{width:auto;margin-top:2px;accent-color:var(--blue);}
  .cmodal-card .consent a{color:var(--blue);}
  .cmodal-card .pill{align-self:flex-start;margin-top:8px;}
  .cmodal-card .pill-ink{border:1px solid color-mix(in srgb,var(--white) 30%,transparent);}
  .cmodal-card .pill-ink:hover{border-color:var(--white);}
  .cmodal-ok{font-size:16px;font-weight:600;margin:14px 0 0;}
  .cmodal.sent form{display:none;}
  .cmodal-ok{display:none;}
  .cmodal.sent .cmodal-ok{display:block;}
  @media(max-width:760px){
    .cmodal-card{width:min(480px,94vw);max-height:88svh;padding:32px 26px 28px;}
    .cmodal-card .frow{grid-template-columns:1fr;}
  }
  @media(min-width:761px) and (max-width:1000px){
    .cmodal-card .frow{grid-template-columns:1fr 1fr;}
  }

  /* cursore del carosello (riunione): disco azzurro con freccia
     avanti/indietro, SOLO in hover sull'immagine */
  .ccursor{position:fixed;top:0;left:0;z-index:150;width:52px;height:52px;border-radius:50%;
    background:var(--blue);color:var(--ink);display:grid;place-items:center;
    pointer-events:none;opacity:0;transition:opacity .2s ease;
    transform:translate(-50%,-50%);}
  .ccursor svg{transition:transform .3s cubic-bezier(.22,1,.36,1);}
  .ccursor[data-dir="prev"] svg{transform:scaleX(-1);}
  .carousel[data-loop] .connect-card .img{cursor:none;}
  @media(hover:none){.ccursor{display:none;}.carousel[data-loop] .connect-card .img{cursor:auto;}}

  /* strato della scia fluida sui caroselli (connettiti e studio):
     le sezioni marcate [data-fluid] ricevono il canvas dalla shell */
  [data-fluid]{position:relative;}
  .fluid-layer{position:absolute;inset:0;width:100%;height:100%;
    pointer-events:none;z-index:5;mix-blend-mode:difference;}
  /* i divisori neri tra le slide stanno SOPRA la scia (la scia passa
     dietro): ogni card copre il proprio gap di destra con una barra
     nera a z-index maggiore del canvas. Niente stacking context sulla
     card (position sì, z-index no), altrimenti la barra resterebbe
     sotto il canvas */
  [data-fluid] .connect-card,[data-fluid] .fac-card{position:relative;}
  [data-fluid] .connect-card::after,[data-fluid] .fac-card::after{content:"";position:absolute;top:0;bottom:0;
    left:100%;width:20px;background:var(--ink);z-index:6;pointer-events:none;}
  /* il cursore azzurro vale anche sulle foto dello studio */
  .carousel[data-loop] .fac-card .img{cursor:none;}
  @media(hover:none){.carousel[data-loop] .fac-card .img{cursor:auto;}}

  footer.site{background:var(--ink);color:var(--white);padding:64px var(--pad) 28px;border-top:var(--hair) solid color-mix(in srgb,var(--blue) 30%,transparent);}
  .foot-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:32px;margin-bottom:44px;}
  .foot-col h4{font-size:12px;color:var(--blue-soft);margin:0 0 14px;font-weight:600;}
  .foot-col a{display:block;font-size:14.5px;color:var(--blue);text-decoration:none;margin-bottom:10px;}
  .foot-addr{font-size:14.5px;line-height:1.7;}
  .foot-bottom{display:flex;justify-content:space-between;align-items:center;padding-top:24px;
    border-top:var(--hair) solid color-mix(in srgb,var(--blue) 25%,transparent);font-size:12.5px;color:var(--blue-soft);flex-wrap:wrap;gap:12px;}
  .foot-bottom a{color:var(--blue-soft);text-decoration:none;margin-left:14px;}

  @media(max-width:1000px){
    /* mobile (riunione 17/09): titolo e sottotitolo, POI il video, e le
       info riassuntive scendono sotto — qui l'altezza torna a flusso */
    .hero{display:flex;flex-direction:column;height:auto;min-height:0;}
    .hero-left{order:1;padding:32px var(--pad) 24px;}
    .hero-right{order:2;min-height:420px;}
    .hero-info{order:3;padding:28px var(--pad) 40px;}
    .split{grid-template-columns:1fr;gap:30px;}
    .promo-two{grid-template-columns:1fr;}
    /* a colonna singola la foto ha bisogno di un taglio proprio:
       senza, l'assoluta dentro resta una strisciolina */
    .promo-photo{aspect-ratio:16/10;}
    nav.mainnav{display:none;}
    .fac-card,.connect-card{flex-basis:calc((100% - 20px)/1.15);}
    .pan-grid{grid-template-columns:1fr;}
  }

  header.site{position:relative;z-index:100;}
  .mainnav.mega{gap:30px;}
  .navItem{position:relative;display:flex;align-items:center;height:100%;}
  .navLink{display:inline-flex;align-items:center;gap:6px;color:var(--blue);text-decoration:none;font-size:15px;font-weight:600;transition:color .2s;}
  .navItem:hover .navLink{color:var(--white);}
  .navLink .caret{transition:transform .2s ease;}
  .navItem:hover .navLink .caret{transform:rotate(180deg);}
  .panel{position:absolute;top:100%;left:calc(-1 * var(--pad));right:calc(-1 * var(--pad));background:var(--ink-2);border-top:var(--hair) solid color-mix(in srgb,var(--blue) 25%,transparent);border-bottom:var(--hair) solid color-mix(in srgb,var(--blue) 25%,transparent);opacity:0;visibility:hidden;transform:translateY(-6px);pointer-events:none;transition:opacity .18s ease,transform .22s ease,visibility 0s linear .18s;}
  .navItem:hover .panel,.navItem:focus-within .panel{opacity:1;visibility:visible;transform:none;pointer-events:auto;transition:opacity .2s ease,transform .24s ease;}
  .panelIn{display:grid;grid-template-columns:minmax(260px,400px) 1fr;gap:clamp(36px,5vw,90px);padding:34px var(--pad) 42px;align-items:start;}
  .panelHead{display:flex;flex-direction:column;align-items:flex-start;gap:10px;}
  .panelLabel{font-size:12.5px;letter-spacing:.04em;color:var(--blue);}
  .panelTitle{font-size:clamp(26px,2.6vw,40px);font-weight:700;letter-spacing:-.02em;line-height:.98;color:var(--blue);margin:0;}
  .panelDesc{font-size:14px;line-height:1.5;color:rgba(255,255,255,.55);max-width:36ch;margin:0;}
  .panelExplore{display:inline-flex;align-items:center;gap:6px;font-size:14px;font-weight:600;color:var(--blue);}
  .panelList{list-style:none;display:grid;grid-template-columns:repeat(2,minmax(180px,max-content));grid-auto-flow:column;column-gap:clamp(36px,5vw,72px);row-gap:2px;align-content:start;}
  .panelEntry{font-size:15px;font-weight:500;padding:4px 0;color:var(--white);transition:color .15s;}
  .panelEntry:hover{color:var(--blue);}
  @media(max-width:1000px){
    .mainnav.mega{display:none;}
  }

  .topbar{display:flex;align-items:center;justify-content:space-between;gap:24px;
    padding:0 var(--pad);height:34px;font-size:11px;letter-spacing:.06em;
    border-bottom:var(--hair) solid var(--topbar-line, rgba(0,0,0,.2));overflow:hidden;}
  .topbar .topLeft,.topbar .topRight{white-space:nowrap;opacity:.85;}
  .topbar .topRight{display:flex;align-items:center;gap:16px;}
  .topbar .topRight a{color:inherit;text-decoration:none;}
  .topMid{flex:0 1 auto;width:min(560px,42vw);margin:0 auto;overflow:hidden;
    -webkit-mask-image:linear-gradient(to right,transparent,#000 12%,#000 88%,transparent);
    mask-image:linear-gradient(to right,transparent,#000 12%,#000 88%,transparent);}
  .topTrack{display:flex;width:max-content;animation:topScroll 24s linear infinite;}
  .topGroup{display:flex;align-items:center;gap:14px;padding-right:44px;white-space:nowrap;}
  @keyframes topScroll{to{transform:translate3d(-50%,0,0);}}
  .topClose{flex-shrink:0;width:18px;height:18px;display:inline-flex;align-items:center;
    justify-content:center;color:inherit;opacity:.6;background:none;border:none;padding:0;}
  .topClose:hover{opacity:1;}
  @media(max-width:900px){.topbar{display:none;}}

  .wordmark{font-weight:400;font-size:17px;letter-spacing:-.01em;white-space:nowrap;
    display:inline-flex;align-items:center;}
  .wordmark b{font-weight:700;}

  .langsw{font-size:12px;letter-spacing:.02em;color:inherit;opacity:.7;white-space:nowrap;}
  .langsw b{font-weight:600;opacity:1;}

  .siteHead{position:sticky;top:0;z-index:100;background:var(--ink);}

  /* ————— mobile, IN CODA: i corpi grandi ridotti con giudizio devono
     vincere sulle regole base dichiarate dopo il primo blocco mobile ————— */
  @media(max-width:760px){
    h2.sec{font-size:26px;}
    .lede{font-size:15.5px;}
    .hero-sub{font-size:16px;}
    .pan-grid > div > .lede:first-of-type,
    .struct-text p:first-child,
    .adm-intro{font-size:18px;}
    .acc-head h3{font-size:18px;}
    .acc-body p{font-size:14.5px;}
    .skill h3{font-size:18px;}
    .skill p{font-size:14px;}
    .steps h3,.teach h3{font-size:17px;}
    .steps .n.pct{font-size:24px;}
    .fees-head h3{font-size:19px;}
    .plan .price{font-size:30px;}
    .adm-band p{font-size:19px;}
    .marquee-track span{font-size:19px;}
    blockquote.pull2{font-size:19px;line-height:1.25;}
    .fullshot h2{font-size:30px;}
    .cta-dark h2{font-size:26px;}
    .promo-panel h2{font-size:22px;}
    .connect-card .img h3{font-size:24px;}
    .team-cta p,.faq-more p{font-size:16px;}
    /* niente centrato su schermo stretto: tutto a sinistra */
    .head-center{text-align:left;margin-left:0;}
    .head-center .lede{margin-left:0;margin-right:0;}
    /* card competenze: gutter UNIFORME — il testo si allinea ai bordi
       della foto invece di sommare il proprio padding a quello card */
    .skill{padding:20px;}
    .skill .txt{padding:18px 0 4px;}
    /* struttura: la CTA scende DOPO l'intestazione col testo, non in
       mezzo — le due gabbie si aprono (display:contents) e l'ordine
       lo decide il flex della sezione */
    #struttura{display:flex;flex-direction:column;}
    #struttura .sec-flex-head,#struttura .struct-grid{display:contents;}
    #struttura h2.sec{order:0;margin-bottom:16px;}
    #struttura .struct-text{order:1;}
    #struttura .btns{order:2;margin:20px 0 28px;}
    #struttura .accordion{order:3;}
    /* ammissioni: prima il procedimento numerato, le info extra
       (agevolazioni) DOPO i prezzi */
    #ammissioni{display:flex;flex-direction:column;}
    #ammissioni .adm-head{display:contents;}
    #ammissioni .adm-head>div{order:0;}
    #ammissioni ol.steps{order:1;margin-top:26px;}
    #ammissioni .fees-row{order:2;}
    #ammissioni .perks{order:3;margin-top:28px;}
    #ammissioni .adm-band{order:4;margin-top:28px;}
    /* indice sticky: via i numerini e corpo compatto ma leggibile,
       così entrano tutte le voci senza scorrere. Il padding laterale
       (compensato dal margine) fa posto agli angoli del mirino sulla
       prima e ultima voce, che il contenitore scrollabile clippava */
    .subnav .jump{gap:13px;padding:0 7px;margin-left:-7px;}
    .subnav .jump a{font-size:12px;letter-spacing:0;}
    .subnav .jump .idx{display:none;}
    .subnav .jump a::before{inset:16px -5px;--l:5px;}
    .subnav .step{width:24px;height:24px;}
    .subnav .steps{gap:4px;}
    /* caption delle card connettiti: più piccola, interlinea corta */
    .connect-card .cap2{font-size:13.5px;font-weight:500;line-height:1.3;}
    /* caselle prezzo compatte */
    .plan{padding:18px 18px 20px;}
    /* frecce delle citazioni più discrete */
    .quotes .cnav-btn{width:30px;height:30px;}
    .quotes .cnav-btn svg{width:12px;height:12px;}
    /* tabella hero a colonna singola SENZA rientri alternati */
    .meta-grid{grid-template-columns:1fr;}
    .meta-grid>div{padding-top:12px;padding-bottom:14px;}
    .meta-grid>div:nth-child(odd){border-right:0;padding-right:0;}
    .meta-grid>div:nth-child(even){padding-left:0;}
  }
  /* schermi strettissimi: l'indice scala di un altro punto */
  @media(max-width:370px){
    .subnav .jump{gap:10px;}
    .subnav .jump a{font-size:11px;}
  }

  /* ————— finanziamento FSE+ (obbligo normativo sui corsi finanziati):
     pill dei loghi tratteggiate in attesa degli SVG ufficiali, stessa
     grammatica dei finLogos di innovazione ————— */
  .fund-logos{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px;}
  /* targa del lockup ufficiale: bianco letterale su template dark — i
     loghi istituzionali restano a colori originali su fondo chiaro */
  .fund-plate{display:inline-flex;align-items:center;background:#fff;
    padding:12px 16px;max-width:100%;}
  .fund-lockup{display:block;width:520px;max-width:100%;height:auto;}
  .fund-logo{font-size:12px;font-weight:600;letter-spacing:-.01em;padding:8px 14px;
    border:1px dashed color-mix(in srgb,var(--white) 28%,transparent);
    border-radius:8px;color:var(--txt-2);}
  .fund-text{font-size:13.5px;line-height:1.5;color:var(--txt-2);max-width:76ch;margin:0;}
  /* pillola di stato accanto al titolo "Iscrizione." (corsi a bando) */
  .st-pill{display:inline-flex;align-items:center;gap:8px;flex-shrink:0;
    border:1px solid color-mix(in srgb,var(--blue) 40%,transparent);border-radius:999px;
    padding:7px 15px;font-size:13px;font-weight:600;letter-spacing:-.01em;}
  .st-pill::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--blue);}

  /* ————— avvisami (corsi finanziati, iscrizioni a bando): recapiti a
     sinistra, form a destra — campi hairline come la modale contatti ————— */
  .avv-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.08fr);
    gap:clamp(30px,4.5vw,84px);align-items:start;}
  .avv-lede{font-size:16px;line-height:1.42;color:var(--txt-2);margin:0;max-width:44ch;}
  .avv-contacts{margin-top:26px;display:flex;flex-direction:column;}
  .avv-contact{border-top:var(--hair) solid color-mix(in srgb,var(--blue) 30%,transparent);
    padding:13px 0 15px;}
  .avv-contacts .avv-contact:last-child{border-bottom:var(--hair) solid color-mix(in srgb,var(--blue) 30%,transparent);}
  .avv-contact b{display:block;font-size:15px;font-weight:700;letter-spacing:-.01em;margin-bottom:3px;}
  .avv-contact span{font-size:13px;line-height:1.4;color:var(--txt-2);}
  .avv-form{display:flex;flex-direction:column;gap:16px;}
  .avv-form fieldset{border:0;padding:0;margin:0;}
  .avv-form legend{padding:0;margin-bottom:10px;font-size:14px;font-weight:600;letter-spacing:-.01em;}
  .avv-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;}
  .avv-opt{display:flex;align-items:center;gap:10px;padding:12px 14px;
    border:1px solid color-mix(in srgb,var(--white) 22%,transparent);border-radius:10px;
    font-size:14px;letter-spacing:-.01em;cursor:pointer;user-select:none;
    transition:background .15s ease,color .15s ease,border-color .15s ease;}
  .avv-opt:hover{border-color:color-mix(in srgb,var(--white) 45%,transparent);}
  .avv-opt input{accent-color:var(--blue);margin:0;flex-shrink:0;}
  .avv-opt:has(input:checked){background:var(--blue);border-color:var(--blue);color:var(--ink);}
  .avv-opt:has(input:checked) input{accent-color:var(--ink);}
  .avv-fields{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px 30px;}
  .avv-form label.avv-field{display:flex;flex-direction:column;gap:8px;font-size:12px;
    font-weight:600;letter-spacing:0;color:color-mix(in srgb,var(--white) 60%,transparent);}
  .avv-form input[type="text"],.avv-form input[type="email"],.avv-form input[type="tel"]{
    font-family:inherit;font-size:15.5px;color:var(--white);border:none;
    border-bottom:1px solid color-mix(in srgb,var(--white) 25%,transparent);
    background:transparent;padding:7px 0 10px;border-radius:0;}
  .avv-form input:focus{outline:none;border-bottom-color:var(--blue);}
  /* residenza: stessa colonna etichetta-sopra-campo degli altri, su una
     riga sola — senza regole la select restava quella di sistema */
  .avv-form label.avv-wide{max-width:420px;}
  .avv-form select{font-family:inherit;font-size:15.5px;color:var(--white);border:none;
    border-bottom:1px solid color-mix(in srgb,var(--white) 25%,transparent);
    background:transparent;padding:7px 0 10px;border-radius:0;appearance:none;width:100%;}
  .avv-form select:focus{outline:none;border-bottom-color:var(--blue);}
  .avv-form select option{color:var(--ink);background:var(--white);}
  .avv-check{display:flex;gap:10px;align-items:flex-start;font-size:13.5px;line-height:1.4;cursor:pointer;}
  .avv-check input{width:auto;margin-top:2px;accent-color:var(--blue);}
  .avv-err{color:var(--errore);font-size:13px;margin:0;}
  .avv-ok{font-size:16px;font-weight:600;margin:0;}
  .avv-note{font-size:12.5px;line-height:1.45;color:var(--txt-2);margin:0;}
  .avv-note a{color:var(--blue);}
  .avv-form .pill{align-self:flex-start;}
  .avv-form .pill[disabled]{opacity:.6;cursor:default;}
  .avv-form.sent .pill{display:none;}

  /* ————— tasto sticky mobile (richiesta cliente 02/12): le info sul
     corso sempre a portata di pollice, su OGNI scheda. Apre la stessa
     modale contatti delle altre CTA (origine "sticky"); sta sotto la
     modale (z 90 < 200), che quindi lo copre quando è aperta ————— */
  .sticky-cta{position:fixed;left:0;right:0;bottom:0;z-index:90;display:none;
    padding:10px var(--pad) calc(10px + env(safe-area-inset-bottom,0px));
    background:var(--white);
    border-top:1px solid color-mix(in srgb,var(--ink) 12%,transparent);}
  .sticky-cta .pill{width:100%;justify-content:center;
    background:var(--ink);color:var(--white);padding:14px 26px;}
  /* lo spessore della barra non deve coprire la coda della pagina */
  .sticky-spacer{display:none;}
  @media(max-width:760px){
    .sticky-cta{display:block;}
    .sticky-spacer{display:block;height:70px;}
  }
  @media(max-width:1000px){
    .avv-grid{grid-template-columns:1fr;gap:34px;}
  }
  @media(max-width:700px){
    .avv-opts,.avv-fields{grid-template-columns:1fr;}
  }
`;

export const html = `
<div class="hero">
  <div class="hero-left">
    <div class="eyebrow" contenteditable="true">Academy · Bachelor of Arts</div>
    <h1 class="hero-h1" contenteditable="true">Corso universitario di produzione musicale a Bologna.</h1>
    <p class="hero-sub" contenteditable="true">Diventa produttore musicale con il Bachelor of Arts in Urban Music Production.</p>

    <div class="hero-cta">
      <button class="pill pill-ink" data-contact data-origine="hero" data-intento="info"><span contenteditable="true">Contattaci</span></button>
      <button class="pill pill-outline pill-reveal"><span contenteditable="true">Scarica scheda corso</span><svg class="dl" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 4v13M6 11l6 6 6-6"/></svg></button>
    </div>
  </div>

  <div class="hero-info">
    <div class="meta-grid">
      <div>
        <div class="lab" contenteditable="true">formazione</div>
        <div class="val" contenteditable="true">Bachelor of Arts BA (Hons) Level 6</div>
        <div class="sub" contenteditable="true">Titolo universitario internazionale</div>
      </div>
      <div>
        <div class="lab" contenteditable="true">durata e frequenza</div>
        <div class="val" contenteditable="true">3 anni full-time, fino a 6 part-time</div>
        <div class="sub" contenteditable="true">In sede, un'ora individuale a settimana</div>
      </div>
      <div>
        <div class="lab" contenteditable="true">lingua e sede</div>
        <div class="val" contenteditable="true">Italiano e inglese</div>
        <div class="sub" contenteditable="true">Bologna, via del Tappezziere 4</div>
      </div>
      <div>
        <div class="lab" contenteditable="true">ammissione</div>
        <div class="val" contenteditable="true">Inizio ottobre 2026 · 20 posti all'anno</div>
        <div class="sub" contenteditable="true">Si entra con un colloquio individuale: non serve saper suonare</div>
      </div>
      <div>
        <div class="lab" contenteditable="true">docenti</div>
        <div class="val" contenteditable="true">Producer e fonici in attività</div>
        <div class="sub" contenteditable="true">Un team di docenti, con un course leader dedicato</div>
      </div>
      <div>
        <div class="lab" contenteditable="true">agevolazioni</div>
        <div class="val" contenteditable="true">Rate a tasso zero</div>
        <div class="sub" contenteditable="true">Borse di studio disponibili</div>
      </div>
    </div>
    <!--/meta-->
  </div>
  <div class="hero-right"><video data-src-wide="/video/creative-hub-8s-02-1920x1080.mp4" data-src-portrait="/video/creative-hub-8s-02-1080x1920.mp4" poster="/mockup-corso/img/akai.jpg" muted loop playsinline preload="none" aria-hidden="true"></video></div>
</div>

<a class="marquee-wrap" data-contact data-origine="marquee" data-intento="candidatura" href="#" aria-label="Candidati ora">
  <div class="marquee-track">
    <div class="marquee-group">
      <div class="mq-unit"><span>Candidature aperte per l'A.A. 27/28</span><span class="pill">Candidati ora</span></div>
      <div class="mq-unit"><span>Venti posti all'anno</span><span class="pill">Candidati ora</span></div>
      <div class="mq-unit"><span>Candidature aperte per l'A.A. 27/28</span><span class="pill">Candidati ora</span></div>
      <div class="mq-unit"><span>Venti posti all'anno</span><span class="pill">Candidati ora</span></div>
    </div>
    <div class="marquee-group" aria-hidden="true">
      <div class="mq-unit"><span>Candidature aperte per l'A.A. 27/28</span><span class="pill">Candidati ora</span></div>
      <div class="mq-unit"><span>Venti posti all'anno</span><span class="pill">Candidati ora</span></div>
      <div class="mq-unit"><span>Candidature aperte per l'A.A. 27/28</span><span class="pill">Candidati ora</span></div>
      <div class="mq-unit"><span>Venti posti all'anno</span><span class="pill">Candidati ora</span></div>
    </div>
  </div>
</a>

<div class="sezRule"><span>01</span><i></i></div>

<section class="block tight" id="panoramica" style="padding-top:56px;">
  <div class="pan-grid">
  <div>
  <h2 class="sec" contenteditable="true">Panoramica</h2>
  <p class="lede" contenteditable="true">Non è una scuola di produzione musicale come le altre: da Creative Hub Academy esci con un <b>titolo universitario</b>, non con un attestato di partecipazione.</p>
  <p class="lede" contenteditable="true">Ableton, Pro Tools, FL Studio, sintetizzatori e plugin professionali dal primo giorno. Le stesse macchine che trovi negli studi dove andrai a lavorare. La teoria c'è, ma è tarata su hip-hop, rap, R&amp;B ed elettronica — non sul solfeggio. Se non sai leggere uno spartito non è un problema: si parte da come funziona un beat.</p>
  <p class="lede" contenteditable="true">Durante il percorso lavori su progetti reali con artisti e aziende del network. Il portfolio te lo costruisci prima del titolo, non dopo.</p>
  </div>
  <div class="video-card">
    <img src="/mockup-corso/img/class-2.jpg" alt="">
    <div class="video-cap" contenteditable="true">Urban Music Production al Creative Hub<small>Creative Hub Academy — Bologna</small></div>
    <div class="play"></div>
  </div>
  </div>
</section>

<div class="subnav">
  <div class="course" contenteditable="true">Urban Music Production — Bachelor of Arts</div>
  <nav class="jump" aria-label="sezioni del corso">
    <a href="#panoramica"><span class="idx">01.</span><span>Panoramica</span></a>
    <a href="#struttura"><span class="idx">02.</span><span>Il corso</span></a>
    <a href="#ammissioni"><span class="idx">03.</span><span>Ammissioni</span></a>
    <a href="#workshop"><span class="idx">04.</span><span>Connettiti</span></a>
  </nav>
  <span class="tail">
    <span class="year">A.A. 2027/2028</span>
    <span class="steps">
      <button class="step" data-step="-1" aria-label="sezione precedente"><span class="arr w"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></button>
      <button class="step" data-step="1" aria-label="sezione successiva"><span class="arr"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></button>
    </span>
  </span>
</div>

<div class="sezRule"><span></span><i></i></div>

<section class="block" id="competenze">
  <div class="head-center">
    <h2 class="sec" contenteditable="true">Competenze che svilupperai</h2>
    <p class="lede" contenteditable="true">Durante il corso costruisci le competenze creative e tecniche per portare un'idea dal loop iniziale al brano pubblicato, dallo studio al palco.</p>
  </div>
  <div class="skillgrid">
    <article class="skill">
      <div class="ph"><img src="/img/sections/studio-desk.jpg" alt=""></div>
      <div class="txt">
      <span class="n">01</span>
      <h3 contenteditable="true">Beatmaking e produzione</h3>
      <p contenteditable="true">Dal loop al brano finito: arrangiamento e programmazione ritmica.</p>
      </div>
    </article>
    <article class="skill">
      <div class="ph"><img src="/mockup-corso/img/akai.jpg" alt=""></div>
      <div class="txt">
      <span class="n">02</span>
      <h3 contenteditable="true">Sound design</h3>
      <p contenteditable="true">Costruire i suoni invece di scaricarli: sintesi e campionamento.</p>
      </div>
    </article>
    <article class="skill">
      <div class="ph"><img src="/img/sections/studio-regia.jpg" alt=""></div>
      <div class="txt">
      <span class="n">03</span>
      <h3 contenteditable="true">Mix e mastering</h3>
      <p contenteditable="true">Allo standard dello streaming, sulle macchine della regia.</p>
      </div>
    </article>
    <article class="skill">
      <div class="ph"><img src="/img/foto/live-band.jpg" alt=""></div>
      <div class="txt">
      <span class="n">04</span>
      <h3 contenteditable="true">DJing e performance live</h3>
      <p contenteditable="true">Set, mixaggio dal vivo, presenza sul palco.</p>
      </div>
    </article>
    <article class="skill">
      <div class="ph"><img src="/mockup-corso/img/class-2.jpg" alt=""></div>
      <div class="txt">
      <span class="n">05</span>
      <h3 contenteditable="true">Teoria musicale</h3>
      <p contenteditable="true">Applicata direttamente su Ableton, non sullo spartito.</p>
      </div>
    </article>
    <article class="skill">
      <div class="ph"><img src="/mockup-corso/img/class-4.jpg" alt=""></div>
      <div class="txt">
      <span class="n">06</span>
      <h3 contenteditable="true">Music business</h3>
      <p contenteditable="true">Diritto d'autore, distribuzione digitale, contratti.</p>
      </div>
    </article>
  </div>
</section>

<div class="sezRule"><span>02</span><i></i></div>

<section class="block tight" id="struttura">
  <div class="sec-flex-head">
    <h2 class="sec" style="margin-bottom:0;" contenteditable="true">Struttura del corso</h2>
    <div class="btns">
      <button class="pill pill-outline-ink" data-contact data-origine="struttura" data-intento="info" contenteditable="true">Richiedi informazioni</button>
    </div>
  </div>

  <div class="struct-grid">
  <div class="struct-text">
    <p contenteditable="true">Tre anni per passare dal primo beat a un portfolio professionale.</p>
    <p contenteditable="true">Il corso dura tre anni full-time, fino a sei part-time. Ogni anno unisce laboratorio e teoria, con un'ora di lezione individuale a settimana.</p>
  </div>

  <div class="accordion" id="yearAccordion">
    <div class="acc-item">
      <div class="acc-head"><h3 contenteditable="true">Primo anno: le basi</h3><span class="acc-plus"><svg viewBox="0 0 18 18" width="16" height="16" stroke="currentColor" stroke-width="1.4"><path d="M9 3v12M3 9h12"/></svg></span></div>
      <div class="acc-body"><div><p contenteditable="true">Impari a muoverti in Ableton, Pro Tools e FL Studio e a usare la teoria dove serve, dentro la DAW. A fine anno hai i tuoi primi brani finiti.</p></div></div>
    </div>
    <div class="acc-item">
      <div class="acc-head"><h3 contenteditable="true">Secondo anno: in regia</h3><span class="acc-plus"><svg viewBox="0 0 18 18" width="16" height="16" stroke="currentColor" stroke-width="1.4"><path d="M9 3v12M3 9h12"/></svg></span></div>
      <div class="acc-body"><div><p contenteditable="true">Entri regolarmente in regia SSL e lavori ai primi progetti con artisti del network. Inizi a capire come funziona il mercato: diritti, distribuzione, contratti.</p></div></div>
    </div>
    <div class="acc-item">
      <div class="acc-head"><h3 contenteditable="true">Terzo anno: portfolio e palco</h3><span class="acc-plus"><svg viewBox="0 0 18 18" width="16" height="16" stroke="currentColor" stroke-width="1.4"><path d="M9 3v12M3 9h12"/></svg></span></div>
      <div class="acc-body"><div><p contenteditable="true">Progetto finale, set dal vivo e un portfolio di brani pubblicati. Esci con il titolo e con un lavoro già da mostrare.</p></div></div>
    </div>
  </div>
  </div>
</section>

<div class="sezRule"><span></span><i></i></div>

<section class="block tight" id="docenti">
  <div class="sec-flex-head">
    <div>
      <h2 class="sec" style="margin-bottom:4px;" contenteditable="true">Chi ti insegna, la musica la fa.</h2>
      <p class="lede" style="margin-bottom:0;" contenteditable="true">Ogni docente lavora nell'industria: produce, registra, mixa, suona dal vivo. In aula porta quello che ha fatto la settimana prima in studio.</p>
    </div>
  </div>
  <div class="teachgrid">
    <article class="teach lead">
      <div class="ph"><img src="/mockup-corso/img/zilocchi.jpg" alt="Nicolò Zilocchi"></div>
      <h3 contenteditable="true">Nicolò Zilocchi</h3>
      <div class="trole" contenteditable="true">Course leader · producer e beatmaker</div>
      <p class="tcred" contenteditable="true">Segue il percorso di ogni studente, dal primo loop al progetto finale. <span class="todo">[credits da inserire]</span></p>
    </article>
    <article class="teach">
      <div class="ph"></div>
      <h3 contenteditable="true"><span class="todo">Nome Cognome</span></h3>
      <div class="trole" contenteditable="true">Mix e mastering</div>
      <p class="tcred" contenteditable="true"><span class="todo">[artisti, etichette o studi con cui ha lavorato]</span></p>
    </article>
    <article class="teach">
      <div class="ph"></div>
      <h3 contenteditable="true"><span class="todo">Nome Cognome</span></h3>
      <div class="trole" contenteditable="true">Sound design</div>
      <p class="tcred" contenteditable="true"><span class="todo">[artisti, etichette o studi con cui ha lavorato]</span></p>
    </article>
    <article class="teach">
      <div class="ph"></div>
      <h3 contenteditable="true"><span class="todo">Nome Cognome</span></h3>
      <div class="trole" contenteditable="true">Music business</div>
      <p class="tcred" contenteditable="true"><span class="todo">[artisti, etichette o studi con cui ha lavorato]</span></p>
    </article>
  </div>
  <div class="team-cta">
    <p contenteditable="true">Vuoi sapere chi ti seguirà nel primo anno?</p>
    <button class="pill pill-outline-ink" data-contact data-origine="docenti" data-intento="info" contenteditable="true">Parla con un tutor</button>
  </div>
</section>

<div class="sezRule"><span></span><i></i></div>

<section class="block tight" id="studio" data-fluid>
  <div class="sec-flex-head">
    <div>
      <h2 class="sec" style="margin-bottom:4px;" contenteditable="true">Il tuo studio di lavoro</h2>
      <p class="lede" style="margin-bottom:0;" contenteditable="true">Progettato per come si impara, si produce e si suona.<br>Ogni dettaglio pensato per chi studia qui.</p>
    </div>
    <a class="pill pill-outline-ink" href="/studios" contenteditable="true">Esplora lo studio</a>
  </div>

  <div class="carousel" id="facCarousel" data-loop>
    <div class="fac-card">
      <div class="img"><img src="/img/sections/studio-regia.jpg" alt="Regia SSL"></div>
      <div class="txt">
        <h3 contenteditable="true">Regia SSL XL Desk</h3>
        <p contenteditable="true">55 m² di regia con console SSL XL Desk, per registrazione, mix e mastering a livello professionale.</p>
      </div>
    </div>
    <div class="fac-card">
      <div class="img"><img src="/img/sections/studio-regia-b.jpg" alt="Regia B"></div>
      <div class="txt">
        <h3 contenteditable="true">Sala live</h3>
        <p contenteditable="true">Presa diretta con la band intera nella stessa stanza, ISO box incluso.</p>
      </div>
    </div>
    <div class="fac-card">
      <div class="img"><img src="/img/sections/studio-desk.jpg" alt="Postazione studio"></div>
      <div class="txt">
        <h3 contenteditable="true">Tre cabine B-Ear</h3>
        <p contenteditable="true">Voce, podcast e doppiaggio: tre cabine dedicate a ogni tipo di registrazione vocale.</p>
      </div>
    </div>
    <div class="fac-card">
      <div class="img"><img src="/mockup-corso/img/class-1.jpg" alt="Aula"></div>
      <div class="txt">
        <h3 contenteditable="true">Aule di produzione</h3>
        <p contenteditable="true">Postazioni individuali con DAW, monitor e controller — le stesse macchine dei corsi.</p>
      </div>
    </div>
    <div class="fac-card" aria-hidden="true" data-clone>
      <div class="img"><img src="/img/sections/studio-regia.jpg" alt=""></div>
      <div class="txt"><h3>Regia SSL XL Desk</h3><p>55 m² di regia con console SSL XL Desk, per registrazione, mix e mastering a livello professionale.</p></div>
    </div>
    <div class="fac-card" aria-hidden="true" data-clone>
      <div class="img"><img src="/img/sections/studio-regia-b.jpg" alt=""></div>
      <div class="txt"><h3>Sala live</h3><p>Presa diretta con la band intera nella stessa stanza, ISO box incluso.</p></div>
    </div>
    <div class="fac-card" aria-hidden="true" data-clone>
      <div class="img"><img src="/img/sections/studio-desk.jpg" alt=""></div>
      <div class="txt"><h3>Tre cabine B-Ear</h3><p>Voce, podcast e doppiaggio: tre cabine dedicate a ogni tipo di registrazione vocale.</p></div>
    </div>
    <div class="fac-card" aria-hidden="true" data-clone>
      <div class="img"><img src="/mockup-corso/img/class-1.jpg" alt=""></div>
      <div class="txt"><h3>Aule di produzione</h3><p>Postazioni individuali con DAW, monitor e controller — le stesse macchine dei corsi.</p></div>
    </div>
  </div>
  <div class="carousel-nav">
    <span class="dots" data-dots="facCarousel" aria-hidden="true"></span>
    <button class="cnav-btn" aria-label="indietro" data-scroll-id="facCarousel" data-scroll-by="-400"><span class="arr w"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></button>
    <button class="cnav-btn" aria-label="avanti" data-scroll-id="facCarousel" data-scroll-by="400"><span class="arr"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></button>
  </div>
</section>

<section class="fullshot">
  <video data-src-wide="/video/creative-hub-8s-1920x1080.mp4" data-src-portrait="/video/creative-hub-8s-1080x1920.mp4" poster="/mockup-corso/img/wide.jpg" muted loop playsinline preload="none" aria-hidden="true"></video>
  <div class="in">
    <h2 contenteditable="true">La vita in Academy</h2>
    <p contenteditable="true">Al Creative Hub non produci musica da solo. Lavori in studi professionali, ti confronti con altri studenti e artisti del network, partecipi a sessioni con producer e A&amp;R in visita.</p>
    <p contenteditable="true">Presenta i tuoi progetti in ascolti collettivi, collabora con chi studia Film Production o Music Business per progetti trasversali, ricevi feedback costruttivi da chi il mercato lo vive ancora.</p>
    <a class="pill pill-white" href="/academy" contenteditable="true">Scopri la vita in Academy</a>
  </div>
</section>

<div class="sezRule"><span>03</span><i></i></div>

<section class="block tight" id="ammissioni">
  <div class="adm-head">
    <div>
      <h2 class="sec" contenteditable="true">Ammissioni</h2>
      <p class="adm-intro" contenteditable="true">Si entra con un colloquio, non con un'audizione: non serve saper già suonare o leggere la musica.</p>
    </div>
    <aside class="perks">
      <div class="perk"><b contenteditable="true">Tasso zero</b><span contenteditable="true">Nessun interesse sulle rate.</span></div>
      <div class="perk"><b contenteditable="true">Borse di studio</b><span><button class="linkbtn" data-contact data-origine="ammissioni_borse" data-intento="info" contenteditable="true">Chiedi quali sono disponibili</button></span></div>
      <div class="perk"><b contenteditable="true">Sconto del 5%</b><span contenteditable="true">Se paghi l'anno in un'unica soluzione.</span></div>
      <div class="perk"><b contenteditable="true">Certificazione</b><span contenteditable="true">Tassa separata.</span></div>
    </aside>
  </div>
  <ol class="steps" aria-label="come si entra">
    <li><span class="n">01</span><h3 contenteditable="true">Candidati online</h3><p contenteditable="true">Compili il modulo con i tuoi dati. Ti ricontattiamo per fissare il colloquio.</p></li>
    <li><span class="n">02</span><h3 contenteditable="true">Colloquio individuale</h3><p contenteditable="true">Parliamo di te, di cosa ascolti e di cosa vuoi produrre. Puoi venire anche con i tuoi genitori.</p></li>
    <li><span class="n">03</span><h3 contenteditable="true">Conferma il posto</h3><p contenteditable="true">Ti iscrivi e inizi in via del Tappezziere, a Bologna.</p></li>
  </ol>
  <div class="fees-row">
    <div class="fees-head">
      <h3 contenteditable="true">Rette e agevolazioni</h3>
      <p contenteditable="true">Rate mensili a tasso zero, senza interessi</p>
    </div>
    <div class="plan"><span class="n" contenteditable="true">full-time · 3 anni</span><p class="price" contenteditable="true">392€<small>al mese</small></p><p contenteditable="true">Anticipo di 488€, poi 11 rate da 392€ ogni anno.</p></div>
    <div class="plan"><span class="n" contenteditable="true">part-time · fino a 6 anni</span><p class="price" contenteditable="true">294€<small>al mese</small></p><p contenteditable="true">Anticipo di 366€, poi 11 rate da 294€ ogni anno.</p></div>
  </div>
  <div class="adm-band">
    <p contenteditable="true">Venti posti all'anno.<span>Requisito: diploma di scuola superiore o titolo estero equivalente</span></p>
    <button class="pill" data-contact data-origine="ammissioni" data-intento="candidatura" contenteditable="true">Candidati ora</button>
  </div>
</section>

<section class="block tight">
  <div class="quotes" id="quotes">
    <button class="cnav-btn qnav" data-q="-1" aria-label="citazione precedente"><span class="arr w"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></button>
    <div class="qtrack">
      <blockquote class="pull2 is-on">
        <span contenteditable="true">"Sono entrato che sapevo aprire Ableton e basta. Sono uscito con sei brani pubblicati e due clienti che mi richiamano."</span>
        <cite contenteditable="true">— studente, Urban Music Production, diplomato 2025</cite>
      </blockquote>
      <blockquote class="pull2">
        <span contenteditable="true">"Qui non impari solo a usare un software. Impari a finire un pezzo, a farlo suonare come quelli che ascolti, e a portarlo fuori dalla tua stanza."</span>
        <cite contenteditable="true">— studente, Urban Music Production, terzo anno</cite>
      </blockquote>
      <blockquote class="pull2">
        <span contenteditable="true">"L'ora individuale a settimana è la differenza. Qualcuno che ascolta il tuo pezzo davvero, ogni settimana, e ti dice dove non funziona."</span>
        <cite contenteditable="true">— studentessa, Urban Music Production, secondo anno</cite>
      </blockquote>
    </div>
    <button class="cnav-btn qnav" data-q="1" aria-label="citazione successiva"><span class="arr"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></button>
  </div>
</section>

<div class="sezRule"><span></span><i></i></div>

<section class="block tight" id="faq">
  <h2 class="sec" contenteditable="true">Domande frequenti</h2>
  <div class="accordion" id="faqAccordion">
    <div class="acc-item">
      <div class="acc-head"><h3 contenteditable="true">Serve saper suonare uno strumento per fare beatmaking?</h3><span class="acc-plus"><svg viewBox="0 0 18 18" width="16" height="16" stroke="currentColor" stroke-width="1.4"><path d="M9 3v12M3 9h12"/></svg></span></div>
      <div class="acc-body"><div><p contenteditable="true">No. Il corso parte da come funziona un beat, non dal solfeggio: la teoria arriva applicata su Ableton. Se suoni già, meglio; se no, non è un requisito.</p></div></div>
    </div>
    <div class="acc-item">
      <div class="acc-head"><h3 contenteditable="true">Che titolo ottengo alla fine? È riconosciuto?</h3><span class="acc-plus"><svg viewBox="0 0 18 18" width="16" height="16" stroke="currentColor" stroke-width="1.4"><path d="M9 3v12M3 9h12"/></svg></span></div>
      <div class="acc-body"><div><p contenteditable="true">Un Bachelor of Arts (Hons) Level 6, titolo universitario internazionale — non un attestato di partecipazione. Puoi proseguire con un Master of Music al Creative Hub o all'estero.</p></div></div>
    </div>
    <div class="acc-item">
      <div class="acc-head"><h3 contenteditable="true">Quanto tempo passo in studio di registrazione?</h3><span class="acc-plus"><svg viewBox="0 0 18 18" width="16" height="16" stroke="currentColor" stroke-width="1.4"><path d="M9 3v12M3 9h12"/></svg></span></div>
      <div class="acc-body"><div><p contenteditable="true">Dal primo anno lavori nelle aule di produzione, e dal secondo entri regolarmente in regia SSL per registrazione, mix e mastering dei tuoi brani. Il beatmaking lo impari in studio, non sulle slide.</p></div></div>
    </div>
    <div class="acc-item">
      <div class="acc-head"><h3 contenteditable="true">Che software e che macchine si usano?</h3><span class="acc-plus"><svg viewBox="0 0 18 18" width="16" height="16" stroke="currentColor" stroke-width="1.4"><path d="M9 3v12M3 9h12"/></svg></span></div>
      <div class="acc-body"><div><p contenteditable="true">Ableton Live, Pro Tools e FL Studio, più sintetizzatori hardware, drum machine e i plugin degli studi professionali. Le stesse macchine che troverai lavorando.</p></div></div>
    </div>
    <div class="acc-item">
      <div class="acc-head"><h3 contenteditable="true">Posso vedere la scuola prima di candidarmi?</h3><span class="acc-plus"><svg viewBox="0 0 18 18" width="16" height="16" stroke="currentColor" stroke-width="1.4"><path d="M9 3v12M3 9h12"/></svg></span></div>
      <div class="acc-body"><div><p contenteditable="true">Sì. Puoi venire a un open day, prenotare un tour dello studio o fare un workshop di prova. Puoi partecipare anche con i tuoi genitori.</p></div></div>
    </div>
    <div class="acc-item">
      <div class="acc-head"><h3 contenteditable="true">Che lavoro posso fare dopo il corso?</h3><span class="acc-plus"><svg viewBox="0 0 18 18" width="16" height="16" stroke="currentColor" stroke-width="1.4"><path d="M9 3v12M3 9h12"/></svg></span></div>
      <div class="acc-body"><div><p contenteditable="true">Producer, beatmaker, sound designer, tecnico di studio, DJ: esci con un portfolio di brani pubblicati e i contatti del network — etichette, studi e artisti con cui hai già lavorato durante il triennio.</p></div></div>
    </div>
  </div>
  <div class="faq-more">
    <p contenteditable="true">Hai altre domande?</p>
    <button class="pill pill-outline-ink" data-contact data-origine="faq" data-intento="info" contenteditable="true">Richiedi informazioni</button>
  </div>
</section>

<div class="sezRule"><span>04</span><i></i></div>

<div class="promo-two" id="workshop">
  <div class="promo-photo">
    <img src="/mockup-corso/img/class-3.jpg" alt="">
  </div>
  <div class="promo-panel">
    <h2 contenteditable="true">Partecipa a un workshop di prova</h2>
    <p contenteditable="true">Incontra i nostri tutor di Urban Music Production e scopri come il corso può accompagnare il tuo percorso da producer, beatmaker o sound designer.</p>
    <a class="pill pill-outline" href="#connetti" contenteditable="true">Vedi i prossimi workshop</a>
  </div>
</div>

<section class="block" id="connetti" data-fluid>
  <div class="sec-flex-head">
    <div>
      <h2 class="sec" style="margin-bottom:4px;" contenteditable="true">Come conoscerci</h2>
      <p class="lede" style="margin-bottom:0;" contenteditable="true">In presenza o online, non vediamo l'ora di incontrarti.</p>
    </div>
    <div class="btns">
      <a class="pill pill-outline-ink" href="/academy/open-day" contenteditable="true">Vedi tutti gli eventi</a>
      <button class="pill pill-outline-ink" data-contact data-origine="eventi" data-intento="info" contenteditable="true">Contattaci</button>
    </div>
  </div>

  <div class="carousel" id="connCarousel" data-loop>
    <a class="connect-card" href="/academy/open-day">
      <div class="img"><img src="/mockup-corso/img/class-1.jpg" alt=""><h3 contenteditable="true">Open day</h3></div>
      <div class="cap2"><span contenteditable="true">Partecipa a un open day, in sede o online</span><span class="arr"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></div>
    </a>
    <a class="connect-card" href="/academy/open-day">
      <div class="img"><img src="/img/sections/studio-regia.jpg" alt=""><h3 contenteditable="true">Tour dello studio</h3></div>
      <div class="cap2"><span contenteditable="true">Prenota una visita alla regia e alla sala live</span><span class="arr"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></div>
    </a>
    <a class="connect-card" href="/academy/open-day">
      <div class="img"><img src="/mockup-corso/img/zilocchi.jpg" alt=""><h3 contenteditable="true">Parla con un tutor</h3></div>
      <div class="cap2"><span contenteditable="true">Una chiamata individuale per tutte le tue domande</span><span class="arr"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></div>
    </a>
    <a class="connect-card" href="/academy/open-day">
      <div class="img"><img src="/mockup-corso/img/class-3.jpg" alt=""><h3 contenteditable="true">Workshop di prova</h3></div>
      <div class="cap2"><span contenteditable="true">Un pomeriggio da producer, in aula con noi</span><span class="arr"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></div>
    </a>
    <a class="connect-card" href="/academy/open-day" aria-hidden="true" tabindex="-1" data-clone>
      <div class="img"><img src="/mockup-corso/img/class-1.jpg" alt=""><h3>Open day</h3></div>
      <div class="cap2"><span>Partecipa a un open day, in sede o online</span><span class="arr"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></div>
    </a>
    <a class="connect-card" href="/academy/open-day" aria-hidden="true" tabindex="-1" data-clone>
      <div class="img"><img src="/img/sections/studio-regia.jpg" alt=""><h3>Tour dello studio</h3></div>
      <div class="cap2"><span>Prenota una visita alla regia e alla sala live</span><span class="arr"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></div>
    </a>
    <a class="connect-card" href="/academy/open-day" aria-hidden="true" tabindex="-1" data-clone>
      <div class="img"><img src="/mockup-corso/img/zilocchi.jpg" alt=""><h3>Parla con un tutor</h3></div>
      <div class="cap2"><span>Una chiamata individuale per tutte le tue domande</span><span class="arr"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></div>
    </a>
    <a class="connect-card" href="/academy/open-day" aria-hidden="true" tabindex="-1" data-clone>
      <div class="img"><img src="/mockup-corso/img/class-3.jpg" alt=""><h3>Workshop di prova</h3></div>
      <div class="cap2"><span>Un pomeriggio da producer, in aula con noi</span><span class="arr"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></div>
    </a>

  </div>
  <div class="carousel-nav">
    <span class="dots" data-dots="connCarousel" aria-hidden="true"></span>
    <button class="cnav-btn" aria-label="indietro" data-scroll-id="connCarousel" data-scroll-by="-400"><span class="arr w"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></button>
    <button class="cnav-btn" aria-label="avanti" data-scroll-id="connCarousel" data-scroll-by="400"><span class="arr"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></button>
  </div>
</section>

<section class="block">
  <div class="split">
    <div class="imgbox"><video data-src-wide="/video/creative-hub-6s-03-1080x1920.mp4" poster="/mockup-corso/img/class-4.jpg" muted loop playsinline preload="none" aria-hidden="true"></video></div>
    <div>
      <h2 contenteditable="true">Nessun genere.<br>Un metodo.</h2>
      <p contenteditable="true">La musica urban cambia continuamente, e lo trattiamo come condizione di studio. Non ti chiediamo di aderire a uno stile o a una scena. <b>Ci concentriamo sul tuo sviluppo artistico e sulla capacità critica</b>: come pensi, come lavori, dove vuoi portare la tua musica.</p>
      <p contenteditable="true">Che la tua base sia trap, hip-hop, R&amp;B o elettronica, diamo priorità alla profondità e alla direzione, non all'etichetta di genere. Ci aspettiamo che tu <b>rischi, testi idee e ampli il tuo raggio creativo</b>, sviluppando la capacità di argomentare le tue scelte.</p>
      <p contenteditable="true">Le nostre sessioni uniscono la pratica alla riflessione. Esaminiamo le ragioni dietro un lavoro tanto quanto le tecniche usate per produrlo.</p>
    </div>
  </div>
</section>

<section class="block tight" style="padding-bottom:0;">
  <div class="cta-dark">
    <h2 contenteditable="true">Non sai quale corso scegliere?</h2>
    <p contenteditable="true">Nessun problema. Ti aiutiamo a trovare il percorso in musica, sound o visual che parla di più a te.</p>
    <a class="pill" href="/academy" contenteditable="true">Scopri di più</a>
  </div>
</section>

<div class="ccursor" data-dir="next" aria-hidden="true"><span class="arr"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 12h15M13 5l7 7-7 7"/></svg></span></div>

<div class="sticky-spacer" aria-hidden="true"></div>
<div class="sticky-cta">
  <button class="pill" data-contact data-origine="sticky" data-intento="info"><span>Richiedi info sul corso</span></button>
</div>

<div class="cmodal" id="contactModal" hidden
  data-title-info="Contattaci"
  data-sub-info="Domande su Urban Music Production? Ti rispondiamo entro un giorno lavorativo — o ti richiamiamo noi."
  data-ph-info="Scrivici cosa vuoi sapere del corso"
  data-title-candidatura="Candidati a Urban Music Production"
  data-sub-candidatura="Ti ricontattiamo per fissare il colloquio motivazionale. Non serve saper suonare."
  data-ph-candidatura="Raccontaci qualcosa di te e della tua musica">
  <div class="cmodal-back" data-modal-close></div>
  <div class="cmodal-card" role="dialog" aria-modal="true" aria-label="contattaci">
    <button class="cmodal-x" data-modal-close aria-label="chiudi"><svg viewBox="0 0 18 18" width="15" height="15" stroke="currentColor" stroke-width="1.6"><path d="M4 4l10 10M14 4L4 14"/></svg></button>
    <span class="cmodal-kicker" contenteditable="true">Urban Music Production</span>
    <h3>Contattaci</h3>
    <p class="sub">Ti rispondiamo entro un giorno lavorativo — o ti richiamiamo noi.</p>
    <form>
      <input type="hidden" name="sezione_origine">
      <input type="hidden" name="intento">
      <div class="frow">
        <label>Nome e cognome<input type="text" name="name" required></label>
        <label>Email<input type="email" name="email" required></label>
        <label>Telefono (facoltativo)<input type="tel" name="phone"></label>
      </div>
      <label>Messaggio<textarea name="message" rows="3" placeholder="Scrivici cosa vuoi sapere del corso"></textarea></label>
      <label class="consent"><input type="checkbox" name="marketing"><span>Voglio ricevere aggiornamenti su corsi, open day e workshop. Ho letto l'<a href="/privacy" target="_blank" rel="noreferrer">informativa privacy</a>.</span></label>
      <button class="pill pill-ink" type="submit">Invia richiesta</button>
    </form>
    <p class="cmodal-ok" contenteditable="true">Grazie! Abbiamo ricevuto la tua richiesta: ti ricontattiamo entro un giorno lavorativo.</p>
  </div>
</div>
`;

/* ————— builder per i corsi reali: parte dall'HTML demo qui sopra e
   innesta i dati del corso (Sanity) nei punti variabili — la struttura
   approvata resta identica. Il contenteditable viene tolto: era solo
   per la fase mockup. ————— */

export type CourseHtmlData = {
  eyebrow: string;
  title: string;
  /** seconda riga dentro l'h1, scritta per la ricerca */
  h1Sub?: string;
  sub: string;
  /* riga della subnav sticky: "Titolo — Livello" */
  courseLine: string;
  /* sei voci informative della hero: etichetta, valore e riga di
     servizio opzionale (brief 28/09) — mai cliccabili */
  meta: { label: string; value: string; sub?: string }[];
  /* cover del corso al posto del video demo nella hero */
  heroImage?: string;
  /* bottone destro della hero (es. prenota sullo shop) */
  secondaryCta?: { label: string; href: string };
  /* paragrafi della panoramica (dal body Sanity); fallback: demo */
  panoramica?: string[];
  panImage?: string;
  /* foto della gallery del corso al posto delle 6 demo nelle competenze */
  skillImages?: string[];
  /* griglia docenti (brief 28/09): il primo è il course leader e viene
     evidenziato; la griglia si completa a 4 con i segnaposto finché il
     cliente non manda nomi, foto e credits */
  teachers?: { name: string; role: string; cred?: string; img?: string }[];
  /* ————— sezioni editabili da Sanity (fieldset "Scheda corso"):
     se assenti resta la copy demo del template ————— */
  skillsLede?: string;
  skills?: CourseEntryData[];
  /* paragrafi a sinistra dell'accordion struttura */
  structureIntro?: string[];
  structure?: CourseEntryData[];
  /* i tre passaggi delle ammissioni (candidatura, colloquio, conferma) */
  admissions?: CourseEntryData[];
  /* "Come funziona la selezione." (corsi finanziati): voci pesate — la
     percentuale è l'etichetta grossa; la sezione compare solo se c'è */
  selectionLede?: string;
  selection?: { weight: string; title: string; text: string }[];
  /* "Con chi lavori.": colonne della rete del corso (attuatori/promotori) */
  networkLede?: string;
  network?: CourseEntryData[];
  faq?: CourseEntryData[];
  /* fascia del cofinanziamento FSE+ (obbligo normativo sui corsi
     finanziati): lockup ufficiale dei loghi (path che iniziano per "/",
     su targa chiara) o pill testuali di fallback + dicitura per esteso */
  funding?: { logos: string[]; logosAlt?: string; text: string };
  /* corsi finanziati: il template nasce dalla scheda Urban (triennio a
     pagamento). Con questo flag le sezioni che valgono solo per quel
     corso — studio di registrazione, vita in Academy, manifesto, rette,
     agevolazioni, citazione, workshop — non vengono pubblicate: su un
     corso gratuito di pochi mesi sarebbero informazioni false */
  funded?: boolean;
  /* fascia sotto la hero al posto del marquee delle candidature */
  statusBand?: { text: string; cta?: string; href?: string };
  /* bottone sinistro della hero: sulle schede a bando porta al form
     "Avvisami", non apre la modale contatti */
  primaryCta?: { label: string; href: string };
  /* titolo della sezione ammissioni: sui corsi finanziati il mockup la
     chiama "Chi può partecipare." e ci tiene SOLO i requisiti, senza
     numerarli — non sono una sequenza di passaggi */
  admissionsTitle?: string;
  /* titolo della griglia competenze: sui corsi finanziati il mockup la
     chiama "Cosa impari.", come la voce del sottomenu */
  skillsTitle?: string;
  /* "Iscrizione." (corsi finanziati): fisarmonica con scadenza, come
     iscriversi e costo, con la pillola di stato accanto al titolo */
  enrollment?: { title: string; items: CourseEntryData[]; status?: string };
  /* sottomenu sticky riscritto sulle cinque voci del mockup finanziati */
  fundedNav?: {
    overview: string;
    skills: string;
    requirements: string;
    selection: string;
    enrollment: string;
  };
  /* riga sotto il titolo "Ammissioni" (il default parla di audizioni) */
  admissionsIntro?: string;
  /* riga finale delle ammissioni: requisito + eventuale bottone */
  admissionsNote?: string;
  /* ————— sezione Ammissioni scritta dal cliente (23/12): sui corsi col
     primo anno accelerato gli importi non si mostrano e al loro posto
     vanno testi descrittivi, quindi ogni blocco è rimpiazzabile. Quello
     che resta vuoto tiene la copy del template ————— */
  /* elenco a destra: ogni voce ha testo, oppure un link che apre il form
     contatti (lo stile di "Chiedi quali sono disponibili"), o entrambi */
  admissionsPerks?: {
    title: string;
    text?: string;
    link?: { label: string; origin: string };
  }[];
  /* blocco "Rette e agevolazioni" a sinistra dei riquadri */
  admissionsFees?: { title?: string; text?: string };
  /* i riquadri accanto: `big` è TESTO, non un numero — ci sta "Tasso
     zero" come ci sta "392€" */
  admissionsPlans?: {
    label?: string;
    big?: string;
    small?: string;
    text?: string;
    link?: { label: string; origin: string };
  }[];
  /* fascia azzurra: riga grande e riga piccola. Il bottone "Candidati
     ora" resta dov'è (a differenza di admissionsNote, che la rifà tutta
     e lo toglie: quella serve ai corsi a bando) */
  admissionsBand?: { title: string; text?: string };
  /* messaggi del marquee sotto la hero (il default annuncia l'A.A.
     27/28: su un ingresso di febbraio direbbe la cosa sbagliata) */
  marqueeMessages?: string[];
  /* carosello "Il tuo studio di lavoro": foto, titolo e testo per card.
     Senza, restano le quattro del template (regia, sala live, cabine,
     aule), che sono file nel repo e uguali su ogni scheda */
  studioCards?: { img: string; title: string; text: string }[];
  /* etichetta anno accademico nella hero; stringa vuota = non si stampa */
  year?: string;
  /* "Avvisami alla prossima edizione": le iscrizioni ai corsi finanziati
     aprono a bando — al posto della candidatura si lascia un contatto.
     Il submit lo gestisce la shell (POST /api/contact) */
  avvisami?: {
    title: string;
    lede: string;
    contacts: { value: string; note?: string }[];
    interestsLegend: string;
    interests: string[];
    name: string;
    email: string;
    phone: string;
    residence: string;
    residenceYes: string;
    /* "Sì" / "No, ma potrei trasferirmi" / "No" (mockup) */
    residenceOptions?: string[];
    submit: string;
    sending: string;
    notePrefix: string;
    noteLink: string;
    noteSuffix: string;
    privacyHref: string;
    missing: string;
    done: string;
    error: string;
  };
};

/* voce titolo+testo di competenze e accordion; nel testo un a-capo
   diventa un nuovo paragrafo */
export type CourseEntryData = { title: string; text: string };

const escapeHtml = (v: string) =>
  v
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const DL_SVG =
  '<svg class="dl" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 4v13M6 11l6 6 6-6"/></svg>';

const PLUS_SVG =
  '<span class="acc-plus"><svg viewBox="0 0 18 18" width="16" height="16" stroke="currentColor" stroke-width="1.4"><path d="M9 3v12M3 9h12"/></svg></span>';

/* testo Sanity → paragrafi: un a-capo = nuovo <p> */
const parasHtml = (text: string) =>
  text
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('');

const accordionHtml = (items: CourseEntryData[]) =>
  items
    .map(
      (it) => `    <div class="acc-item">
      <div class="acc-head"><h3>${escapeHtml(it.title)}</h3>${PLUS_SVG}</div>
      <div class="acc-body"><div>${parasHtml(it.text)}</div></div>
    </div>`,
    )
    .join('\n');

/* immagini demo della griglia competenze: restano quando il corso non
   ha gallery (il replace globale di skillImages le sovrascrive dopo) */
const SKILL_DEMO_IMGS = [
  '/img/sections/studio-desk.jpg',
  '/mockup-corso/img/akai.jpg',
  '/img/sections/studio-regia.jpg',
  '/img/foto/live-band.jpg',
  '/mockup-corso/img/class-2.jpg',
  '/mockup-corso/img/class-4.jpg',
];

export function buildCourseHtml(d: CourseHtmlData): string {
  const e = escapeHtml;
  let h = html;

  h = h.replace('Academy · Bachelor of Arts', e(d.eyebrow));
  /* il nome del corso resta il titolo grande; la riga per la ricerca va
     DENTRO lo stesso h1, non in un tag separato sotto */
  h = h.replace(
    'Corso universitario di produzione musicale a Bologna.',
    d.h1Sub
      ? `${e(d.title)}<span class="h1-sub">${e(d.h1Sub)}</span>`
      : e(d.title),
  );
  h = h.replace(
    'Diventa produttore musicale con il Bachelor of Arts in Urban Music Production.',
    e(d.sub),
  );
  h = h.replace('Urban Music Production — Bachelor of Arts', e(d.courseLine));

  /* meta grid rigenerata dai fatti del corso */
  const metaHtml = d.meta
    .map(
      (m) =>
        `<div><div class="lab">${e(m.label)}</div><div class="val">${e(m.value)}</div>${
          m.sub ? `<div class="sub">${e(m.sub)}</div>` : ''
        }</div>`,
    )
    .join('\n      ');
  h = h.replace(
    /<div class="meta-grid">[\s\S]*?<!--\/meta-->/,
    `<div class="meta-grid">\n      ${metaHtml}\n    </div>\n    <!--/meta-->`,
  );

  /* sulle schede a bando il bottone della hero non apre la modale
     contatti: porta al form "Avvisami", l'unica azione possibile */
  if (d.primaryCta) {
    h = h.replace(
      /<button class="pill pill-ink" data-contact[^>]*>[\s\S]*?<\/button>/,
      `<a class="pill pill-ink" href="${e(d.primaryCta.href)}"><span>${e(d.primaryCta.label)}</span></a>`,
    );
    /* …e lo stesso vale per il tasto sticky mobile: a bando l'unica
       azione è il form "Avvisami", non la modale contatti */
    h = h.replace(
      /<button class="pill" data-contact data-origine="sticky"[\s\S]*?<\/button>/,
      `<a class="pill" href="${e(d.primaryCta.href)}"><span>${e(d.primaryCta.label)}</span></a>`,
    );
  }

  if (d.secondaryCta) {
    h = h.replace(
      /<button class="pill pill-outline pill-reveal">[\s\S]*?<\/button>/,
      `<a class="pill pill-outline pill-reveal" href="${e(d.secondaryCta.href)}" target="_blank" rel="noreferrer"><span>${e(d.secondaryCta.label)}</span>${DL_SVG}</a>`,
    );
  } else {
    /* senza CTA secondaria il tasto demo "Scarica il piano di studi"
       resterebbe un <button> morto: sulle pagine vere non si pubblica */
    h = h.replace(
      /\s*<button class="pill pill-outline pill-reveal">[\s\S]*?<\/button>/,
      '',
    );
  }

  if (d.heroImage) {
    h = h.replace(
      /<video[^>]*creative-hub-8s-02-1920x1080[^>]*><\/video>/,
      `<img src="${e(d.heroImage)}" alt="${e(d.title)}">`,
    );
  }

  if (d.panoramica && d.panoramica.length) {
    const ps = d.panoramica
      .map((p) => `<p class="lede">${e(p)}</p>`)
      .join('\n  ');
    h = h.replace(
      /(<h2 class="sec"[^>]*>Panoramica<\/h2>)[\s\S]*?(<\/div>\s*<div class="video-card">)/,
      `$1\n  ${ps}\n  $2`,
    );
  }
  if (d.panImage) {
    h = h.replace('/mockup-corso/img/class-2.jpg', e(d.panImage));
  }
  h = h.replace('Urban Music Production al Creative Hub', e(d.title));

  /* ————— sezioni editabili da Sanity: ogni blocco compilato sostituisce
     la copy demo; i regex si fermano al primo </section> perché dentro
     le griglie/accordion non ce ne sono ————— */

  if (d.skillsTitle) {
    h = h.replace(
      '<h2 class="sec" contenteditable="true">Competenze che svilupperai</h2>',
      `<h2 class="sec">${e(d.skillsTitle)}</h2>`,
    );
  }

  if (d.skillsLede) {
    h = h.replace(
      "Durante il corso costruisci le competenze creative e tecniche per portare un'idea dal loop iniziale al brano pubblicato, dallo studio al palco.",
      e(d.skillsLede),
    );
  }

  /* PRIMA del replace globale di skillImages: le foto demo emesse qui
     vengono poi sovrascritte in round-robin dalla gallery, se c'è */
  if (d.skills && d.skills.length) {
    /* griglia a 6 tracce, MAI buchi qualunque sia il conteggio (la 3×2
       da 6 resta com'è): avanzo di 1 → ultima card "wide" (foto a
       fianco del testo); avanzo di 2 → ultime due a metà riga (.half);
       4 voci → sandwich wide/half/half/wide; 1-2 voci → wide o metà */
    const n = d.skills.length;
    const cls = (i: number) => {
      if (n === 1) return ' wide w2';
      if (n === 2) return ' half';
      if (n === 4) return i === 0 || i === 3 ? ' wide w2' : ' half';
      const rest = n % 3;
      if (rest === 1 && i === n - 1) return ' wide';
      if (rest === 2 && i >= n - 2) return ' half';
      return '';
    };
    const cards = d.skills
      .map(
        (s, i) => `    <article class="skill${cls(i)}">
      <div class="ph"><img src="${e(SKILL_DEMO_IMGS[i % SKILL_DEMO_IMGS.length])}" alt=""></div>
      <div class="txt">
      <span class="n">0${i + 1}</span>
      <h3>${e(s.title)}</h3>
      <p>${e(s.text)}</p>
      </div>
    </article>`,
      )
      .join('\n');
    h = h.replace(
      /<div class="skillgrid">[\s\S]*?<\/section>/,
      `<div class="skillgrid">\n${cards}\n  </div>\n</section>`,
    );
  }

  if (d.structureIntro && d.structureIntro.length) {
    h = h.replace(
      /<div class="struct-text">[\s\S]*?<\/div>/,
      `<div class="struct-text">${d.structureIntro
        .map((p) => `<p>${e(p)}</p>`)
        .join('')}</div>`,
    );
  }

  if (d.structure && d.structure.length) {
    h = h.replace(
      /<div class="accordion" id="yearAccordion">[\s\S]*?<\/section>/,
      `<div class="accordion" id="yearAccordion">\n${accordionHtml(d.structure)}\n  </div>\n  </div>\n</section>`,
    );
  }

  /* ammissioni (brief 28/09): con 3+ voci Sanity queste diventano i
     passaggi numerati del blocco aperto; con 1-2 voci (i "requisiti"
     scritti per il vecchio accordion) i testi diventano l'ATTACCO della
     sezione e i tre passaggi demo restano — una sequenza da un solo
     step non si legge. Rette/agevolazioni/fascia restano la copy fissa
     del template finché non arrivano campi dedicati */
  /* sui corsi finanziati la sezione cambia nome: nel mockup è "Chi può
     partecipare." e contiene i requisiti, non i passaggi della
     candidatura — quindi niente numerazione e niente <ol> */
  if (d.admissionsTitle) {
    h = h.replace(
      '<h2 class="sec" contenteditable="true">Ammissioni</h2>',
      `<h2 class="sec">${e(d.admissionsTitle)}</h2>`,
    );
  }

  if (d.admissions && d.admissions.length >= 3) {
    const requisiti = Boolean(d.admissionsTitle);
    const tag = requisiti ? 'ul' : 'ol';
    const steps = d.admissions
      .map(
        (it, i) =>
          `    <li>${requisiti ? '' : `<span class="n">0${i + 1}</span>`}<h3>${e(it.title)}</h3>${parasHtml(it.text)}</li>`,
      )
      .join('\n');
    h = h.replace(
      /<ol class="steps"[^>]*>[\s\S]*?<\/ol>/,
      `<${tag} class="steps" aria-label="${requisiti ? 'requisiti' : 'come si entra'}">\n${steps}\n  </${tag}>`,
    );
  } else if (d.admissions && d.admissions.length) {
    const paras = d.admissions
      .flatMap((it) => it.text.split(/\n+/))
      .map((p) => p.trim())
      .filter(Boolean);
    if (paras.length) {
      const rest = paras
        .slice(1)
        .map((p) => `<p class="adm-note">${e(p)}</p>`)
        .join('\n  ');
      h = h.replace(
        /<p class="adm-intro"[^>]*>[\s\S]*?<\/p>/,
        `<p class="adm-intro"${rest ? ' style="margin-bottom:14px"' : ''}>${e(paras[0])}</p>${rest ? `\n  ${rest}` : ''}`,
      );
    }
  }

  /* link che apre il popup contatti: sono i data-attribute a farlo —
     l'origine viaggia con la richiesta (segreteria + eventi campagna) */
  const linkForm = (label: string, origin: string) =>
    `<button class="linkbtn" data-contact data-origine="${e(origin)}" data-intento="info">${e(label)}</button>`;

  /* elenco a destra delle ammissioni */
  if (d.admissionsPerks?.length) {
    const voci = d.admissionsPerks
      .map((p) => {
        const corpo = [
          p.text ? `<span>${e(p.text)}</span>` : '',
          p.link ? `<span>${linkForm(p.link.label, p.link.origin)}</span>` : '',
        ].join('');
        return `      <div class="perk"><b>${e(p.title)}</b>${corpo}</div>`;
      })
      .join('\n');
    h = h.replace(
      /<aside class="perks">[\s\S]*?<\/aside>/,
      `<aside class="perks">\n${voci}\n    </aside>`,
    );
  }

  /* "Rette e agevolazioni": titolo e riga di spiegazione */
  if (d.admissionsFees) {
    const { title, text } = d.admissionsFees;
    h = h.replace(
      /<div class="fees-head">[\s\S]*?<\/div>/,
      `<div class="fees-head">\n      ${title ? `<h3>${e(title)}</h3>` : ''}${
        text ? `\n      <p>${e(text)}</p>` : ''
      }\n    </div>`,
    );
  }

  /* i riquadri. Nel template ne stanno due: si rimpiazza il primo con
     tutti quelli del corso e si cancella il secondo, così il numero lo
     decide il contenuto e non il markup */
  if (d.admissionsPlans?.length) {
    const box = (p: NonNullable<CourseHtmlData['admissionsPlans']>[number]) =>
      `<div class="plan">${p.label ? `<span class="n">${e(p.label)}</span>` : ''}${
        p.big
          ? `<p class="price">${e(p.big)}${p.small ? `<small>${e(p.small)}</small>` : ''}</p>`
          : ''
      }${parasHtml(p.text ?? '')}${
        p.link ? linkForm(p.link.label, p.link.origin) : ''
      }</div>`;
    let primo = true;
    h = h.replace(/<div class="plan">[\s\S]*?<\/div>/g, () => {
      if (!primo) return '';
      primo = false;
      return d.admissionsPlans!.map(box).join('\n    ');
    });
  }

  /* carosello dello studio. ⚠️ il carosello è data-loop: le card vere
     vanno seguite dai loro CLONI (aria-hidden + data-clone), è su quelli
     che lo scorrimento infinito si ricuce — la shell conta le card vere
     con :not([data-clone]) */
  if (d.studioCards?.length) {
    const card = (
      c: NonNullable<CourseHtmlData['studioCards']>[number],
      clone: boolean,
    ) =>
      `    <div class="fac-card"${clone ? ' aria-hidden="true" data-clone' : ''}>\n` +
      `      <div class="img"><img src="${e(c.img)}" alt="${clone ? '' : e(c.title)}"></div>\n` +
      `      <div class="txt"><h3>${e(c.title)}</h3><p>${e(c.text)}</p></div>\n` +
      `    </div>`;
    const cards = [
      ...d.studioCards.map((c) => card(c, false)),
      ...d.studioCards.map((c) => card(c, true)),
    ].join('\n');
    h = h.replace(
      /<div class="carousel" id="facCarousel" data-loop>[\s\S]*?\n  <\/div>/,
      `<div class="carousel" id="facCarousel" data-loop>\n${cards}\n  </div>`,
    );
  }

  /* marquee: i messaggi li decide il corso. La sequenza va ripetuta due
     volte per gruppo (e i gruppi sono due, il secondo aria-hidden): è
     quella ridondanza a far scorrere la fascia senza buchi */
  if (d.marqueeMessages?.length) {
    const unita = d.marqueeMessages
      .map(
        (m) =>
          `      <div class="mq-unit"><span>${e(m)}</span><span class="pill">Candidati ora</span></div>`,
      )
      .join('\n');
    const gruppo = `${unita}\n${unita}`;
    h = h.replace(
      /<div class="marquee-track">[\s\S]*?<\/div>\s*<\/a>/,
      `<div class="marquee-track">\n    <div class="marquee-group">\n${gruppo}\n    </div>\n    <div class="marquee-group" aria-hidden="true">\n${gruppo}\n    </div>\n  </div>\n</a>`,
    );
  }

  /* fascia azzurra, bottone "Candidati ora" compreso: si tocca solo il
     paragrafo, non il blocco */
  if (d.admissionsBand) {
    const { title, text } = d.admissionsBand;
    h = h.replace(
      /(<div class="adm-band">\s*)<p[^>]*>[\s\S]*?<\/p>/,
      `$1<p>${e(title)}${text ? `<span>${e(text)}</span>` : ''}</p>`,
    );
  }

  /* ————— sezioni del mockup finanziati, SOLO se compilate in Sanity:
     si innestano fra le ammissioni e le citazioni, con lo stesso
     separatore hairline senza numero delle altre sezioni intermedie ————— */
  const extraSections: string[] = [];

  /* "Come funziona la selezione.": stessi step hairline delle
     ammissioni, ma con il peso (55%/40%/5%) come etichetta grossa */
  if (d.selection && d.selection.length) {
    const voci = d.selection
      .map(
        (s) =>
          `    <li><span class="n pct">${e(s.weight)}</span><h3>${e(s.title)}</h3>${parasHtml(s.text)}</li>`,
      )
      .join('\n');
    extraSections.push(`<div class="sezRule"><span></span><i></i></div>

<section class="block tight" id="selezione">
  <h2 class="sec">Come funziona la selezione.</h2>
  ${d.selectionLede ? `<p class="adm-intro">${e(d.selectionLede)}</p>` : ''}
  <ol class="steps" aria-label="criteri di selezione">
${voci}
  </ol>
</section>`);
  }

  /* "Con chi lavori.": le colonne della rete (attuatori/promotori) */
  if (d.network && d.network.length) {
    const colonne = d.network
      .map((n) => `    <li><h3>${e(n.title)}</h3>${parasHtml(n.text)}</li>`)
      .join('\n');
    extraSections.push(`<div class="sezRule"><span></span><i></i></div>

<section class="block tight" id="rete">
  <h2 class="sec">Con chi lavori.</h2>
  ${d.networkLede ? `<p class="adm-intro">${e(d.networkLede)}</p>` : ''}
  <ul class="steps cols2" aria-label="rete del corso">
${colonne}
  </ul>
</section>`);
  }

  if (extraSections.length) {
    /* subito prima della sezione citazioni (l'unica block tight senza id) */
    h = h.replace(
      /(<section class="block tight">\s*<div class="quotes")/,
      `${extraSections.join('\n\n')}\n\n$1`,
    );
  }

  /* si ferma PRIMA della coda "Hai altre domande?" (faq-more) */
  if (d.faq && d.faq.length) {
    h = h.replace(
      /<div class="accordion" id="faqAccordion">[\s\S]*?(?=<div class="faq-more">)/,
      `<div class="accordion" id="faqAccordion">\n${accordionHtml(d.faq)}\n  </div>\n  `,
    );
  }

  /* ————— coda dei corsi finanziati: fascia FSE+ (obbligo normativo) e
     form "Avvisami alla prossima edizione", prima della CTA finale ————— */
  const coda: string[] = [];

  /* "Iscrizione.": fisarmonica con scadenza, come iscriversi e costo.
     Accanto al titolo la pillola di stato dell'edizione, come nel mockup */
  if (d.enrollment && d.enrollment.items.length) {
    coda.push(`<div class="sezRule"><span></span><i></i></div>

<section class="block tight" id="iscrizione">
  <div class="sec-flex-head">
    <h2 class="sec" style="margin-bottom:0;">${e(d.enrollment.title)}</h2>
    ${d.enrollment.status ? `<span class="st-pill">${e(d.enrollment.status)}</span>` : ''}
  </div>
  <div class="accordion">
${accordionHtml(d.enrollment.items)}
  </div>
</section>`);
  }

  if (d.funding) {
    const alt = e(d.funding.logosAlt ?? '');
    const pills = d.funding.logos
      .map((l) =>
        l.startsWith('/')
          ? `<span class="fund-plate"><img class="fund-lockup" src="${e(l)}" alt="${alt}" loading="lazy" decoding="async"></span>`
          : `<span class="fund-logo">${e(l)}</span>`,
      )
      .join('');
    coda.push(`<div class="sezRule"><span></span><i></i></div>

<section class="block tight" id="finanziamento">
  <h2 class="sec">Finanziamento.</h2>
  <div class="fund-logos">${pills}</div>
  <p class="fund-text">${e(d.funding.text)}</p>
</section>`);
  }

  if (d.avvisami) {
    const a = d.avvisami;
    const contatti = a.contacts
      .map(
        (c) =>
          `      <div class="avv-contact"><b>${e(c.value)}</b>${
            c.note ? `<span>${e(c.note)}</span>` : ''
          }</div>`,
      )
      .join('\n');
    const interessi = a.interests
      .map(
        (o) =>
          `        <label class="avv-opt"><input type="checkbox" name="interesse" value="${e(o)}"><span>${e(o)}</span></label>`,
      )
      .join('\n');
    coda.push(`<div class="sezRule"><span></span><i></i></div>

<section class="block tight" id="avvisami">
  <div class="avv-grid">
    <div>
      <h2 class="sec">${e(a.title)}</h2>
      <p class="avv-lede">${e(a.lede)}</p>
      <div class="avv-contacts">
${contatti}
      </div>
    </div>
    <form class="avv-form" data-avvisami
      data-subject="Avvisami corsi finanziati"
      data-missing="${e(a.missing)}"
      data-error="${e(a.error)}"
      data-sending="${e(a.sending)}"
      data-submit="${e(a.submit)}" novalidate>
      <fieldset>
        <legend>${e(a.interestsLegend)}</legend>
        <div class="avv-opts">
${interessi}
        </div>
      </fieldset>
      <div class="avv-fields">
        <label class="avv-field">${e(a.name)}<input type="text" name="nome" required></label>
        <label class="avv-field">${e(a.email)}<input type="email" name="email" required></label>
        <label class="avv-field">${e(a.phone)}<input type="tel" name="cellulare"></label>
      </div>
      <label class="avv-field avv-wide">${e(a.residence)}<select name="residenzaER" required>${(a.residenceOptions ?? [a.residenceYes]).map((o) => `<option value="${e(o)}">${e(o)}</option>`).join('')}</select></label>
      <p class="avv-err" role="alert" hidden></p>
      <button class="pill pill-dark" type="submit">${e(a.submit)}</button>
      <p class="avv-ok" role="status" hidden>${e(a.done)}</p>
      <p class="avv-note">${e(a.notePrefix)}<a href="${e(a.privacyHref)}" target="_blank" rel="noreferrer">${e(a.noteLink)}</a>${e(a.noteSuffix)}</p>
    </form>
  </div>
</section>`);
  }

  if (coda.length) {
    h = h.replace(
      '<section class="block tight" style="padding-bottom:0;">',
      `${coda.join('\n\n')}\n\n<section class="block tight" style="padding-bottom:0;">`,
    );
  }

  if (d.skillImages && d.skillImages.length) {
    let i = 0;
    h = h.replace(
      /<div class="ph"><img src="[^"]*" alt=""><\/div>/g,
      () =>
        `<div class="ph"><img src="${e(d.skillImages![i++ % d.skillImages!.length])}" alt=""></div>`,
    );
  }

  /* griglia docenti SOLO con dati veri: niente segnaposto pubblicati.
     Un docente senza ruolo né credits non esce (il nome da solo non
     basta a presentarlo); se dopo il filtro non resta nessuno, l'intera
     sezione — hairline compreso — non viene renderizzata. Lo Zilocchi
     demo resta solo nel mockup, dove d.teachers non arriva */
  if (d.teachers) {
    /* niente .slice(0,4) (15/12): la lista la cura il cliente nel suo
       foglio e dev'essere pubblicata intera — la .teachgrid è a 4
       colonne (2 sotto i 900px) e manda a capo da sola */
    const reali = d.teachers.filter((t) => t.role || t.cred);
    if (reali.length) {
      const cards = reali.map(
        (t, i) => `    <article class="teach${i === 0 ? ' lead' : ''}">
      <div class="ph${t.img ? '' : ' noph'}">${
          t.img
            ? `<img src="${e(t.img)}" alt="${e(t.name)}">`
            : /* mai un riquadro vuoto: senza ritratto il posto lo tiene
                 il monogramma del docente, che legge come una scelta e
                 non come un'immagine che non ha caricato */
              `<span aria-hidden="true">${e(
                t.name
                  .replace(/\(.*?\)/g, '')
                  .trim()
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((p) => p[0] ?? '')
                  .join(''),
              )}</span>`
        }</div>
      <h3>${e(t.name)}</h3>${t.role ? `\n      <div class="trole">${e(t.role)}</div>` : ''}${t.cred ? `\n      <p class="tcred">${e(t.cred)}</p>` : ''}
    </article>`,
      );
      h = h.replace(
        /<div class="teachgrid">[\s\S]*?(?=<div class="team-cta">)/,
        `<div class="teachgrid">\n${cards.join('\n')}\n  </div>\n  `,
      );
    } else {
      h = h.replace(
        /<div class="sezRule"><span><\/span><i><\/i><\/div>\s*<section class="block tight" id="docenti">[\s\S]*?<\/section>/,
        '',
      );
    }
  }

  /* ————— corsi finanziati: via tutto ciò che descrive il triennio a
     pagamento. Le sezioni non si annidano, quindi si taglia dal
     <section> che precede il testo guida al </section> che lo segue ————— */
  if (d.funded) {
    const dropSection = (src: string, marker: string) => {
      const at = src.indexOf(marker);
      if (at < 0) return src;
      const open = src.lastIndexOf('<section', at);
      const close = src.indexOf('</section>', at);
      if (open < 0 || close < 0) return src;
      /* porta via anche il filetto numerato che apre la sezione */
      const rule = src.lastIndexOf('<div class="sezRule">', open);
      const from = rule >= 0 && open - rule < 160 ? rule : open;
      return src.slice(0, from) + src.slice(close + '</section>'.length);
    };
    for (const marker of [
      'Il tuo studio di lavoro',
      'La vita in Academy',
      'Nessun genere.',
      'class="quotes"',
    ]) {
      h = dropSection(h, marker);
    }
    /* workshop di prova + "Come conoscerci": il blocco promo è un <div>,
       non un <section>, quindi dropSection morderebbe anche la sezione
       precedente — si tagliano insieme, dal promo alla fine di #connetti */
    h = h.replace(
      /<div class="sezRule"><span>04<\/span><i><\/i><\/div>\s*<div class="promo-two"[\s\S]*?<section class="block" id="connetti"[\s\S]*?<\/section>/,
      '',
    );
    /* le FAQ del triennio restano solo se il corso ne porta di proprie */
    if (!d.faq?.length) h = dropSection(h, 'Domande frequenti');

    /* la panoramica non ha un video da far partire: il play rosso
       prometterebbe un filmato che non esiste */
    h = h.replace(/\s*<div class="play"><\/div>/, '');

    /* ammissioni: via agevolazioni e rette mensili */
    h = h.replace(/\s*<aside class="perks">[\s\S]*?<\/aside>/, '');
    h = h.replace(/\s*<div class="fees-row">[\s\S]*?<\/div>\s*<\/div>/, '');
  }

  /* sottomenu sticky: le cinque voci del mockup finanziati al posto di
     quelle del triennio (una delle quali, "Connettiti", punterebbe a una
     sezione che sui corsi a bando non viene pubblicata) */
  if (d.fundedNav) {
    const voci: [string, string][] = [
      ['#panoramica', d.fundedNav.overview],
      ['#competenze', d.fundedNav.skills],
      ['#ammissioni', d.fundedNav.requirements],
      ['#selezione', d.fundedNav.selection],
      ['#iscrizione', d.fundedNav.enrollment],
    ];
    const links = voci
      /* niente voci morte: si pubblicano solo le sezioni davvero presenti */
      .filter(([href]) => h.includes(`id="${href.slice(1)}"`))
      .map(
        ([href, label], i) =>
          `    <a href="${href}"><span class="idx">0${i + 1}.</span><span>${e(label)}</span></a>`,
      )
      .join('\n');
    h = h.replace(
      /<nav class="jump" aria-label="sezioni del corso">[\s\S]*?<\/nav>/,
      `<nav class="jump" aria-label="sezioni del corso">\n${links}\n  </nav>`,
    );
  }

  if (d.admissionsIntro !== undefined) {
    /* un a-capo = nuovo paragrafo: il primo è l'attacco grosso, gli
       altri scendono come note (Popular Music ha due paragrafi, il
       requisito del diploma sta sotto al colloquio attitudinale) */
    const paras = d.admissionsIntro
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);
    const note = paras
      .slice(1)
      .map((p) => `\n      <p class="adm-note">${e(p)}</p>`)
      .join('');
    h = h.replace(
      /<p class="adm-intro"[^>]*>[\s\S]*?<\/p>/,
      paras.length
        ? `<p class="adm-intro"${note ? ' style="margin-bottom:14px"' : ''}>${e(paras[0])}</p>${note}`
        : '',
    );
  }
  if (d.admissionsNote !== undefined) {
    h = h.replace(
      /<div class="adm-band">[\s\S]*?<\/div>/,
      d.admissionsNote
        ? `<div class="adm-band">\n    <p>${e(d.admissionsNote)}</p>\n  </div>`
        : '',
    );
  }
  if (d.year !== undefined) {
    h = h.replace(
      /<span class="year">[^<]*<\/span>/,
      d.year ? `<span class="year">${e(d.year)}</span>` : '',
    );
  }
  /* marquee: sulle schede a bando annuncia lo stato, non la candidatura */
  if (d.statusBand) {
    const pill = d.statusBand.cta
      ? `<span class="pill">${e(d.statusBand.cta)}</span>`
      : '';
    h = h.replace(
      /<div class="mq-unit">[\s\S]*?<\/div>/g,
      `<div class="mq-unit"><span>${e(d.statusBand.text)}</span>${pill}</div>`,
    );
  }

  /* i richiami residui al corso demo prendono il titolo vero */
  h = h.split('Urban Music Production').join(e(d.title));

  /* niente contenteditable sulle pagine vere */
  h = h.split(' contenteditable="true"').join('');
  return h;
}
