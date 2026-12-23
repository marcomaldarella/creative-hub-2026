'use client';

import { useEffect, useRef } from 'react';
import { Fluid } from '@/components/sections/FluidTrail';
import { track, trackLead, trackStandard } from '@/lib/tracking';

export type CourseTemplateShellProps = {
  css: string;
  html: string;
  /** corso di questa pagina: va nei parametri degli eventi Meta */
  course?: { slug: string; title: string };
};

/**
 * Monta un template corso statico (estratto da public/mockup-corso/*.html)
 * dentro uno Shadow DOM: il CSS del mockup (selettori generici come .hero,
 * .pill, *{...}) resta completamente isolato dal CSS globale del sito
 * (e viceversa — niente rischio di leak sui componenti reali che
 * SiteChrome renderizza sopra/sotto, es. Nav/Footer). --font-body e
 * --header-h sono custom property: attraversano il confine dello shadow
 * root, quindi il template eredita font e altezza header reali.
 */
export function CourseTemplateShell({
  css,
  html,
  course,
}: CourseTemplateShellProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  /* in chiaro nelle dipendenze degli effetti: l'oggetto `course` è nuovo
     a ogni render e rimonterebbe lo shadow DOM a ogni giro */
  const courseSlug = course?.slug ?? '';
  const courseTitle = course?.title ?? '';
  /* corso per cui il ViewContent è già partito */
  const viewed = useRef('');

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    // ⚠️ lo shadowRoot NON si può staccare: sopravvive al cleanup (dev
    // StrictMode monta due volte) — si riusa e si svuota, altrimenti il
    // secondo mount trovava il root e usciva lasciando la pagina VUOTA
    // (si vedeva solo il footer)
    const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
    root.replaceChildren();

    const style = document.createElement('style');
    style.textContent = css;
    root.appendChild(style);

    const wrap = document.createElement('div');
    wrap.innerHTML = html;
    root.appendChild(wrap);

    // accordion (ammissioni / struttura del corso)
    root.querySelectorAll('.acc-item').forEach((item) => {
      const head = item.querySelector('.acc-head');
      head?.addEventListener('click', () => {
        const wasOpen = item.classList.contains('open');
        item.parentElement
          ?.querySelectorAll('.acc-item')
          .forEach((i) => i.classList.remove('open'));
        if (!wasOpen) item.classList.add('open');
      });
    });

    // link di sottonav (#panoramica, #struttura…): scroll fluido dentro
    // lo shadow root (document.getElementById non vedrebbe questi id)
    root.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const id = a.getAttribute('href')?.slice(1);
        const target = id ? root.getElementById(id) : null;
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // frecce dei caroselli (data-scroll-id/-by al posto dell'onclick
    // originale, che chiamava document.getElementById — irraggiungibile
    // da dentro lo shadow root)
    root.querySelectorAll<HTMLElement>('[data-scroll-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-scroll-id');
        const by = Number(btn.getAttribute('data-scroll-by') ?? 0);
        const target = id ? root.getElementById(id) : null;
        // i caroselli loopati hanno il proprio passo (vedi sotto)
        if (target?.hasAttribute('data-loop')) return;
        target?.scrollBy({ left: by, behavior: 'smooth' });
      });
    });

    // carosello loopato (v3, "come conoscerci"): set clonato in coda e
    // scroll rinormalizzato — più cursore azzurro avanti/indietro che
    // compare solo sulle immagini; il click sull'immagine fa scorrere,
    // la didascalia sotto resta il link vero
    const ccursor = root.querySelector<HTMLElement>('.ccursor');
    root.querySelectorAll<HTMLElement>('.carousel[data-loop]').forEach((car) => {
      const step = () => {
        const first = car.children[0] as HTMLElement | undefined;
        return (first?.getBoundingClientRect().width ?? 300) + 20;
      };
      const setW = () => car.scrollWidth / 2;
      // pallini di posizione: uno per card reale (i cloni non contano),
      // l'attivo segue lo scroll — utile soprattutto su mobile
      const realCount = car.querySelectorAll(':scope > :not([data-clone])').length;
      const dotsBox = root.querySelector<HTMLElement>(`[data-dots="${car.id}"]`);
      const dots: HTMLElement[] = [];
      if (dotsBox && realCount > 1) {
        for (let k = 0; k < realCount; k++) {
          const d = document.createElement('span');
          d.className = k === 0 ? 'dot on' : 'dot';
          dotsBox.appendChild(d);
          dots.push(d);
        }
      }
      const syncDots = () => {
        if (!dots.length) return;
        const idx =
          ((Math.round(car.scrollLeft / step()) % realCount) + realCount) %
          realCount;
        dots.forEach((d, k) => d.classList.toggle('on', k === idx));
      };
      car.addEventListener(
        'scroll',
        () => {
          if (car.scrollLeft >= setW()) car.scrollLeft -= setW();
          syncDots();
        },
        { passive: true },
      );
      const go = (dir: number) => {
        // all'indietro dal bordo sinistro: salto invisibile sul set clone
        if (dir < 0 && car.scrollLeft < step()) car.scrollLeft += setW();
        car.scrollBy({ left: dir * step(), behavior: 'smooth' });
      };
      root
        .querySelectorAll<HTMLElement>(`[data-scroll-id="${car.id}"]`)
        .forEach((btn) => {
          btn.addEventListener('click', () =>
            go(Number(btn.getAttribute('data-scroll-by') ?? 0) < 0 ? -1 : 1),
          );
        });
      if (!ccursor) return;
      const dirAt = (x: number) => {
        const r = car.getBoundingClientRect();
        return x > r.left + r.width / 2 ? 1 : -1;
      };
      car.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        ccursor.style.left = `${e.clientX}px`;
        ccursor.style.top = `${e.clientY}px`;
        ccursor.style.opacity = (e.target as HTMLElement).closest('.img')
          ? '1'
          : '0';
        ccursor.dataset.dir = dirAt(e.clientX) > 0 ? 'next' : 'prev';
      });
      car.addEventListener('pointerleave', () => {
        ccursor.style.opacity = '0';
      });
      car.addEventListener('click', (e) => {
        if (!(e.target as HTMLElement).closest('.img')) return;
        e.preventDefault();
        go(dirAt(e.clientX));
      });
    });

    // video di sfondo: su schermo stretto e verticale si passa al taglio
    // 9:16. Lo swap avviene PRIMA che il browser inizi a scaricare (il
    // markup parte con la versione orizzontale, cosi' senza JS il video
    // c'e' comunque) e solo se serve davvero, per non buttare banda.
    const wantsPortrait = window.matchMedia(
      '(max-width: 760px) and (orientation: portrait)'
    ).matches;
    const calmVideo = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    // i video di sfondo non scaricano niente finché non entrano in
    // campo: la sorgente si assegna al primo ingresso e la riproduzione
    // si ferma quando escono. Finché il file non c'è resta il poster
    const videoIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (!e.isIntersecting) {
            if (!v.paused) v.pause();
            return;
          }
          if (!v.getAttribute('src')) {
            const wanted =
              (wantsPortrait && v.dataset.srcPortrait) || v.dataset.srcWide;
            if (wanted) {
              v.setAttribute('src', wanted);
              v.load();
            }
          }
          void v.play().catch(() => {});
        });
      },
      { rootMargin: '200px' }
    );
    if (!calmVideo) {
      root
        .querySelectorAll<HTMLVideoElement>('video[data-src-wide]')
        .forEach((v) => videoIO.observe(v));
    }

    // modale contatti (v3 + brief 28/09): la aprono tutte le CTA marcate
    // data-contact, e ognuna passa ORIGINE (quale bottone) e INTENTO
    // (info | candidatura) — finiscono nei campi nascosti del form, così
    // a ogni invio sappiamo da quale sezione è partita la richiesta.
    // L'intento decide anche la versione del popup (titolo/testi).
    // Submit finto da mockup: mostra la conferma, nessun invio reale.
    const modal = root.getElementById('contactModal');
    const modalTitle = modal?.querySelector<HTMLElement>('h3') ?? null;
    const modalSub = modal?.querySelector<HTMLElement>('.sub') ?? null;
    const modalMsg =
      modal?.querySelector<HTMLTextAreaElement>('textarea[name="message"]') ??
      null;
    const fOrigine =
      modal?.querySelector<HTMLInputElement>('input[name="sezione_origine"]') ??
      null;
    const fIntento =
      modal?.querySelector<HTMLInputElement>('input[name="intento"]') ?? null;
    // eventi GA4 + Meta Pixel (apertura_form / invio_form) con origine e
    // intento, più il corso: così in Events Manager si legge da QUALE
    // bottone di QUALE scheda è partita la richiesta. Il dispatch vero
    // (dataset, coda pre-consenso) sta in lib/tracking.
    const withCourse = (params: Record<string, string>) =>
      courseSlug
        ? {
            ...params,
            corso: courseSlug,
            content_name: courseTitle,
            content_category: 'corso',
          }
        : params;
    const ev = (name: string, params: Record<string, string>) =>
      track(name, withCourse(params));
    const onModalKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    const openModal = (origine = 'link', intento = 'info') => {
      if (!modal) return;
      const c = modal.dataset;
      const cand = intento === 'candidatura';
      if (modalTitle)
        modalTitle.textContent =
          (cand ? c.titleCandidatura : c.titleInfo) ?? 'Contattaci';
      if (modalSub)
        modalSub.textContent = (cand ? c.subCandidatura : c.subInfo) ?? '';
      if (modalMsg)
        modalMsg.placeholder = (cand ? c.phCandidatura : c.phInfo) ?? '';
      if (fOrigine) fOrigine.value = origine;
      if (fIntento) fIntento.value = intento;
      modal.hidden = false;
      document.documentElement.style.overflow = 'hidden';
      window.addEventListener('keydown', onModalKey);
      modal.querySelector<HTMLInputElement>('input:not([type="hidden"])')?.focus();
      ev('apertura_form', { origine, intento });
    };
    const closeModal = () => {
      if (!modal) return;
      modal.hidden = true;
      modal.classList.remove('sent');
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onModalKey);
    };
    // il "Contattaci" dell'header vero (light DOM) apre lo stesso popup
    const navCtas = Array.from(
      document.querySelectorAll<HTMLElement>('[data-nav-cta]'),
    );
    const onNavCta = (e: Event) => {
      e.preventDefault();
      openModal('header', 'info');
    };
    // apertura da link diretto (#contatti / #candidati) per le campagne
    const fromHash = () => {
      if (location.hash === '#contatti') openModal('link', 'info');
      else if (location.hash === '#candidati')
        openModal('link', 'candidatura');
    };
    if (modal) {
      root.querySelectorAll<HTMLElement>('[data-contact]').forEach((el) => {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          openModal(el.dataset.origine ?? 'link', el.dataset.intento ?? 'info');
        });
      });
      modal.querySelectorAll<HTMLElement>('[data-modal-close]').forEach((el) => {
        el.addEventListener('click', closeModal);
      });
      // invio VERO (prima era il submit finto del mockup: mostrava il
      // "grazie" e buttava via la richiesta). Stesso backend degli altri
      // form del sito — /api/contact, che inoltra al gestionale — con
      // origine e intento dentro i campi, così la segreteria sa da quale
      // bottone della scheda è arrivata.
      const cForm = modal.querySelector('form');
      cForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = cForm.querySelector<HTMLButtonElement>(
          'button[type="submit"]',
        );
        const fd = new FormData(cForm);
        const nome = String(fd.get('name') ?? '').trim();
        const email = String(fd.get('email') ?? '').trim();
        if (!nome || !email) return; // required: ci pensa il browser
        // la riga d'errore non esiste nel template: la si crea al volo
        // (serve solo quando la rete va male) e si tiene fuori dal
        // confine del CSS del mockup con uno stile inline
        let err = cForm.querySelector<HTMLElement>('.cmodal-err');
        if (!err) {
          err = document.createElement('p');
          err.className = 'cmodal-err';
          err.style.cssText = 'color:#e0564a;font-size:13px;margin:8px 0 0;';
          err.hidden = true;
          cForm.appendChild(err);
        }
        err.hidden = true;
        const label = btn?.textContent ?? '';
        if (btn) {
          btn.disabled = true;
          btn.textContent = 'Invio…';
        }
        const origine = fOrigine?.value ?? '';
        const intento = fIntento?.value ?? '';
        try {
          const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              form: 'corso',
              subject: courseTitle
                ? `Richiesta dal corso ${courseTitle}`
                : 'Richiesta da scheda corso',
              fields: {
                nome,
                email,
                telefono: String(fd.get('phone') ?? '').trim(),
                messaggio: String(fd.get('message') ?? '').trim(),
                corso: courseTitle,
                sezione_origine: origine,
                intento,
                marketing: fd.get('marketing') ? 'sì' : 'no',
                pagina: location.pathname,
              },
            }),
          });
          const data = (await res.json()) as { ok?: boolean };
          if (!data.ok) throw new Error('ko');
          modal.classList.add('sent');
          trackLead(withCourse({ origine, intento }));
        } catch {
          err.textContent =
            'Non siamo riusciti a inviare la richiesta. Riprova, oppure scrivici a hello@bologna-creativehub.it.';
          err.hidden = false;
          if (btn) {
            btn.disabled = false;
            btn.textContent = label;
          }
        }
      });
      navCtas.forEach((el) => el.addEventListener('click', onNavCta));
      fromHash();
      window.addEventListener('hashchange', fromHash);
    }

    // CTA secondaria della hero: diventa il link allo shop (prenota) o il
    // PDF del piano di studi. È un'uscita dal sito, quindi l'evento va
    // mandato da qui — sull'altro dominio il pixel non la vedrebbe come
    // click partito dalla scheda.
    root.querySelectorAll<HTMLAnchorElement>('a.pill-reveal').forEach((a) => {
      a.addEventListener('click', () => {
        const href = a.getAttribute('href') ?? '';
        ev(/\.pdf($|\?)/i.test(href) ? 'download_scheda' : 'click_shop', {
          origine: 'hero',
          intento: 'iscrizione',
        });
      });
    });

    // form "Avvisami" dei corsi finanziati: POST a /api/contact, stati
    // pending/ok/errore gestiti qui — i testi arrivano dal template nei
    // data-attribute del form (sono già localizzati)
    const avv = root.querySelector<HTMLFormElement>('form[data-avvisami]');
    avv?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const err = avv.querySelector<HTMLElement>('.avv-err');
      const ok = avv.querySelector<HTMLElement>('.avv-ok');
      const btn = avv.querySelector<HTMLButtonElement>('button[type="submit"]');
      const fd = new FormData(avv);
      const nome = String(fd.get('nome') ?? '').trim();
      const email = String(fd.get('email') ?? '').trim();
      if (!nome || !email) {
        if (err) {
          err.textContent = avv.dataset.missing ?? '';
          err.hidden = false;
        }
        return;
      }
      if (err) err.hidden = true;
      if (btn) {
        btn.disabled = true;
        btn.textContent = avv.dataset.sending ?? btn.textContent;
      }
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            form: 'avvisami',
            subject: avv.dataset.subject ?? 'Avvisami corsi finanziati',
            fields: {
              interessi: fd.getAll('interesse').map(String).join(', '),
              nome,
              email,
              cellulare: String(fd.get('cellulare') ?? '').trim(),
              residenzaER: String(fd.get('residenzaER') ?? ''),
            },
          }),
        });
        if (!res.ok) throw new Error(String(res.status));
        avv.classList.add('sent');
        if (ok) ok.hidden = false;
        trackLead(withCourse({ origine: 'avvisami', intento: 'avvisami' }));
      } catch {
        if (err) {
          err.textContent = avv.dataset.error ?? '';
          err.hidden = false;
        }
        if (btn) {
          btn.disabled = false;
          btn.textContent = avv.dataset.submit ?? btn.textContent;
        }
      }
    });

    // scia fluida della home sui caroselli marcati data-fluid (studio e
    // "come conoscerci"): stessa simulazione (classe Fluid), inchiostro
    // azzurro, in difference sopra la sezione — solo mouse, mai con
    // reduced-motion
    const fluids: Fluid[] = [];
    const fluidIOs: IntersectionObserver[] = [];
    if (
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      root.querySelectorAll<HTMLElement>('[data-fluid]').forEach((sez) => {
        const fcanvas = document.createElement('canvas');
        fcanvas.className = 'fluid-layer';
        fcanvas.setAttribute('aria-hidden', 'true');
        sez.appendChild(fcanvas);
        try {
          const fluid = new Fluid(fcanvas, sez);
          fluid.setColor([0.443, 0.722, 1.0]); // azzurro brand
          const io = new IntersectionObserver(
            ([en]) => {
              if (en.isIntersecting) fluid.start();
              else fluid.stop();
            },
            { threshold: 0.05 },
          );
          io.observe(sez);
          fluids.push(fluid);
          fluidIOs.push(io);
        } catch {
          fcanvas.remove(); // niente WebGL: il carosello vive senza scia
        }
      });
    }

    // testimonial a rotazione: dissolvenza fra le citazioni, frecce ai
    // lati e avanzamento automatico (fermo sotto al puntatore e con
    // prefers-reduced-motion)
    const quotes = Array.from(
      root.querySelectorAll<HTMLElement>('.qtrack blockquote')
    );
    let qTimer: ReturnType<typeof setInterval> | undefined;
    if (quotes.length > 1) {
      let i = 0;
      // stagger per RIGA: ogni parola in uno span .qw; le righe si
      // riconoscono dall'offsetTop (misurabile anche da nascoste:
      // sono in visibility, non display none) e prendono il ritardo
      const escapeText = (v: string) =>
        v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      quotes.forEach((q) => {
        const span = q.querySelector('span');
        if (!span) return;
        span.innerHTML = (span.textContent ?? '')
          .split(/\s+/)
          .filter(Boolean)
          .map((w) => `<span class="qw">${escapeText(w)}</span>`)
          .join(' ');
      });
      const staggerLines = (q: HTMLElement) => {
        let lastTop: number | null = null;
        let line = -1;
        q.querySelectorAll<HTMLElement>('.qw').forEach((w) => {
          if (w.offsetTop !== lastTop) {
            line += 1;
            lastTop = w.offsetTop;
          }
          w.style.setProperty('--qd', `${line * 0.09}s`);
        });
      };
      const show = (n: number) => {
        i = (n + quotes.length) % quotes.length;
        staggerLines(quotes[i]);
        quotes.forEach((q, k) => q.classList.toggle('is-on', k === i));
      };
      staggerLines(quotes[0]);
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const start = () => {
        if (!calm && !qTimer) qTimer = setInterval(() => show(i + 1), 7000);
      };
      const stop = () => {
        if (qTimer) clearInterval(qTimer);
        qTimer = undefined;
      };
      root.querySelectorAll<HTMLElement>('.qnav').forEach((btn) => {
        btn.addEventListener('click', () => {
          show(i + Number(btn.dataset.q ?? 1));
          // ripartire da zero dopo un click: altrimenti il cambio
          // automatico può arrivare mezzo secondo dopo il tuo
          stop();
          start();
        });
      });
      const box = root.querySelector<HTMLElement>('.quotes');
      box?.addEventListener('pointerenter', (e) => {
        if ((e as PointerEvent).pointerType === 'mouse') stop();
      });
      box?.addEventListener('pointerleave', start);
      start();
    }

    // indice di sezione: mirino sulla voce attiva. Gli id vivono dentro
    // lo shadow root, quindi niente IntersectionObserver su document:
    // misuriamo a mano le sezioni bersaglio a ogni frame utile.
    const links = Array.from(
      root.querySelectorAll<HTMLAnchorElement>('.subnav .jump a')
    );
    const subnav = root.querySelector<HTMLElement>('.subnav');
    let raf = 0;

    // le frecce in coda all'indice muovono di una sezione: l'indice
    // corrente lo tiene già lo scroll spy qui sotto
    let active = -1;
    const steps = Array.from(
      root.querySelectorAll<HTMLButtonElement>('.subnav .step')
    );
    steps.forEach((btn) => {
      btn.addEventListener('click', () => {
        const dir = Number(btn.dataset.step ?? 1);
        const next = Math.min(
          links.length - 1,
          Math.max(0, (active < 0 ? (dir > 0 ? -1 : 0) : active) + dir)
        );
        const id = links[next]?.getAttribute('href')?.slice(1);
        (id ? root.getElementById(id) : null)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    });

    const sync = () => {
      raf = 0;
      const targets = links.map((a) =>
        root.getElementById(a.getAttribute('href')?.slice(1) ?? '')
      );
      // la soglia è il bordo inferiore della barra: una sezione è
      // "attiva" appena passa sotto l'indice, non a metà schermo
      const line = (subnav?.getBoundingClientRect().bottom ?? 0) + 4;
      active = -1;
      targets.forEach((t, i) => {
        if (t && t.getBoundingClientRect().top <= line) active = i;
      });
      links.forEach((a, i) => a.classList.toggle('is-active', i === active));
      steps.forEach((btn) => {
        const dir = Number(btn.dataset.step ?? 1);
        btn.disabled =
          dir < 0 ? active <= 0 : active >= links.length - 1;
      });

    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };

    // l'indice parte alla stessa x della PRIMA voce del menu vero. Le
    // classi del CSS module sono hashate, l'aggancio è data-navlink.
    // Senza menu (mobile) si resta sul layout a flusso.
    const jump = root.querySelector<HTMLElement>('.subnav .jump');
    const alignToNav = () => {
      if (!jump) return;
      const bar = jump.parentElement?.getBoundingClientRect();
      const first = Array.from(
        document.querySelectorAll<HTMLElement>('[data-navlink]')
      ).find((el) => el.offsetParent !== null);
      if (!bar || !first) {
        jump.classList.remove('aligned');
        jump.style.left = '';
        return;
      }
      jump.classList.add('aligned');
      jump.style.left = `${first.getBoundingClientRect().left - bar.left}px`;
      // niente sovrapposizione con la coda ("A.A. 2026/2027"): se la
      // fila allineata la tocca, si torna al layout a flusso (brief)
      const tail = jump.parentElement?.querySelector('.tail');
      if (
        tail &&
        jump.getBoundingClientRect().right >
          tail.getBoundingClientRect().left - 24
      ) {
        jump.classList.remove('aligned');
        jump.style.left = '';
      }
    };

    const onResize = () => {
      alignToNav();
      onScroll();
    };

    if (links.length) {
      // il menu vero monta dopo: un giro di rAF prima di misurarlo
      requestAnimationFrame(onResize);
      sync();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onResize);
    }

    return () => {
      fluidIOs.forEach((io) => io.disconnect());
      fluids.forEach((f) => f.dispose());
      window.removeEventListener('keydown', onModalKey);
      window.removeEventListener('hashchange', fromHash);
      navCtas.forEach((el) => el.removeEventListener('click', onNavCta));
      document.documentElement.style.overflow = '';
      videoIO.disconnect();
      if (qTimer) clearInterval(qTimer);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      wrap.remove();
      style.remove();
    };
  }, [css, html, courseSlug, courseTitle]);

  /* ViewContent della scheda corso: è il segnale su cui si costruiscono i
     pubblici di remarketing (chi ha guardato il corso X) e su cui le
     campagne ottimizzano prima di avere abbastanza Lead */
  useEffect(() => {
    /* una volta sola per corso: in dev StrictMode l'effetto gira due
       volte e il secondo giro sarebbe una visita finta */
    if (!courseSlug || viewed.current === courseSlug) return;
    viewed.current = courseSlug;
    trackStandard('ViewContent', {
      content_type: 'product',
      content_ids: [courseSlug],
      content_name: courseTitle,
      content_category: 'corso',
    });
  }, [courseSlug, courseTitle]);

  return (
    // paddingTop inline, non nel CSS shadow-scoped: il reset globale del
    // sito (`* { padding: 0 }`, globals.css) matcha anche l'host da fuori
    // e vinceva su ":host{padding-top:var(--header-h)}" nonostante la
    // specificità inferiore — inline sull'host bypassa la contesa.
    // minHeight+fondo: finché lo shadow DOM non è montato l'host sarebbe
    // alto zero e alla navigazione si vedeva SOLO il footer.
    <div
      ref={hostRef}
      style={{
        paddingTop: 'var(--header-h)',
        minHeight: '100svh',
        background: '#0A0A0A',
      }}
    />
  );
}
