import { useState } from "react";

/* ------------------------------------------------------------------ */
/*  Fatimatou — personal journal site                                  */
/*  Warm & personal · bilingual EN/FR · scrapbook signature            */
/* ------------------------------------------------------------------ */

const C = {
  paper: "#FBF3EA",
  paperDeep: "#F5E8DA",
  ink: "#40302A",
  inkSoft: "rgba(64,48,42,0.62)",
  marigold: "#E2971F",
  marigoldSoft: "#F6DFB2",
  indigo: "#2F4B8F",
  indigoSoft: "#DCE3F4",
  rose: "#C4526B",
  roseSoft: "#F4D9DE",
  card: "#FFFDF8",
  line: "rgba(64,48,42,0.16)",
};

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Caveat:wght@500;600&family=Karla:wght@400;500;600;700&display=swap');
`;

/* --------------------------- translations ------------------------- */

const T = {
  en: {
    nav: { home: "Home", about: "About me", finance: "Finance", portfolio: "Portfolio", books: "Bookshelf", media: "Vlog & photos", fashion: "Fashion & lifestyle" },
    home: {
      hello: "hi, welcome to my little corner of the internet",
      name: "I'm Fatimatou.",
      tagline: "Finance analyst by day, bookworm by night — documenting a life between spreadsheets, style and Dakar sunsets.",
      based: "Dakar, Senegal",
      cards: [
        { key: "about", note: "start here!", title: "About me", text: "My personality, my hobbies, the things that make me… me." },
        { key: "finance", note: "my first love", title: "Finance", text: "Equity research, African capital markets and why I find valuation genuinely fun." },
        { key: "portfolio", note: "the serious stuff", title: "Work portfolio", text: "Models, research reports and projects I'm proud of." },
        { key: "books", note: "always reading", title: "Bookshelf", text: "What's on my nightstand, from finance classics to Senegalese literature." },
        { key: "media", note: "come say hi", title: "Vlog & photos", text: "Videos, vlogs and snapshots of everyday life." },
        { key: "fashion", note: "ma passion", title: "Fashion & lifestyle", text: "Elegance, tailoring, gold accents and a soft spot for beautiful things." },
      ],
      footerNote: "made with love, coffee & a very organised spreadsheet",
    },
    about: {
      title: "About me",
      sub: "The person behind the pivot tables",
      p1: "I'm a finance professional and Master's student based in Dakar. I spend my days analysing deals and building financial models across West and Central African markets — and I genuinely love it.",
      p2: "Outside of work I'm curious about almost everything: books, fashion, tech, storytelling. I believe you can be serious about your craft and still be soft, joyful and a little obsessed with pretty stationery.",
      factsTitle: "Quick facts",
      facts: [
        ["☕", "Runs on café Touba and to-do lists"],
        ["📊", "Thinks a clean Excel model is a form of art"],
        ["📚", "Always reading at least two books at once"],
        ["🕌", "Dakar girl, heart and soul"],
        ["✨", "Believes elegance is an attitude"],
        ["🎯", "Big dreams, detailed plans"],
      ],
      hobbiesTitle: "Things I love",
      hobbies: [
        { t: "Reading", d: "Finance, fiction, memoirs — my bookshelf is my happy place." },
        { t: "Vlogging", d: "Filming little pieces of my days: study sessions, city walks, behind-the-scenes." },
        { t: "Fashion", d: "Playing with tailoring, modest elegance and the occasional statement piece." },
        { t: "Learning", d: "Courses, certifications, challenges — I collect skills like others collect stamps." },
      ],
      note: "the goal: a life that feels as good as it looks",
    },
    finance: {
      title: "My love for finance",
      sub: "Where numbers tell stories",
      p1: "For me, finance is storytelling with discipline. A valuation model is a narrative about a company's future — you just write it in cash flows instead of sentences.",
      p2: "My playground is the intersection of international standards and West African markets: IFRS and SYSCOHADA, CFA methodology and BRVM realities, global comparables and local nuance.",
      areasTitle: "What I work on",
      areas: [
        { t: "Equity research", d: "Full valuation work — DCF, WACC, trading comparables, scenario analysis — in CFA Institute Research Challenge format." },
        { t: "Capital markets", d: "Bond issuances, structured finance and regulatory frameworks across the UEMOA/CEMAC zone." },
        { t: "Financial modelling", d: "Three-statement models, project finance dossiers and investment analysis, from blank sheet to board-ready." },
        { t: "Advisory & pitches", d: "Client-facing materials: pitch decks, analysis notes and financing strategy for real companies with real stakes." },
      ],
      nowTitle: "Currently on my desk",
      now: "A CFA Institute Research Challenge submission — a complete equity research report and valuation model on a NYSE-listed energy major. Late nights, but the good kind.",
      note: "yes, I actually enjoy building DCFs",
    },
    portfolio: {
      title: "Work portfolio",
      sub: "Selected work & projects",
      intro: "A snapshot of things I've built and analysed — some professional, some academic, all made with care.",
      items: [
        { tag: "Equity research", t: "CFA Institute Research Challenge", d: "Full equity research report on a NYSE-listed energy major: DCF and comparables valuation, scenario analysis and a defended recommendation.", badge: "CFA format" },
        { tag: "Modelling", t: "SYSCOHADA three-statement model", d: "A complete nine-tab financial model for investment banking use — integrated statements, debt schedules and DCF/ANCC/multiples valuation.", badge: "Excel" },
        { tag: "Capital markets", t: "Bond issuance analyses", d: "Internal analysis notes on corporate bond issuances in the UEMOA regional market: structure, guarantees, regulatory approvals and comparables.", badge: "UEMOA" },
        { tag: "Advisory", t: "Business plans & valuations", d: "Revised business plans and fund-exit valuations for West African companies — leisure, transport, agribusiness and more.", badge: "Advisory" },
        { tag: "Side project", t: "Liggéey — app prototype", d: "A home-services marketplace concept for Dakar, prototyped in React Native with provider verification and WhatsApp integration.", badge: "Tech" },
        { tag: "Academic", t: "FinTech research", d: "Graded coursework on instant payments and neobanks, plus bilingual study frameworks on BaaS, PayTech and rebundling.", badge: "Master's" },
      ],
      note: "details available on request — some things stay confidential!",
    },
    books: {
      title: "My bookshelf",
      sub: "Paper friends & underlined pages",
      intro: "Books are my longest relationship. Here's a rotating shelf of favourites — part finance nerd, part literature lover.",
      readingLabel: "currently reading",
      shelves: [
        { name: "Finance & money", books: ["The Intelligent Investor — B. Graham", "The Psychology of Money — M. Housel", "Valuation — McKinsey & Co.", "Poor Charlie's Almanack"] },
        { name: "Stories & voices", books: ["Une si longue lettre — Mariama Bâ", "Americanah — C. N. Adichie", "L'Aventure ambiguë — C. H. Kane", "The Alchemist — P. Coelho"] },
        { name: "Growth & mindset", books: ["Atomic Habits — J. Clear", "Deep Work — C. Newport", "Lean In — S. Sandberg"] },
      ],
      note: "always accepting recommendations 📖",
    },
    media: {
      title: "Vlog & photos",
      sub: "Little pieces of my days",
      intro: "I love documenting life — study sessions, Dakar walks, behind-the-scenes of deadlines and dresses. Videos and photo dumps live here.",
      videosTitle: "Latest videos",
      videos: [
        { t: "A week in my life — finance edition", d: "Deadlines, coffee and one very long model review." },
        { t: "Study with me — CFA Challenge", d: "Real-time research session, lo-fi included." },
        { t: "Dakar diaries", d: "Golden hour on the corniche and my favourite spots." },
      ],
      photosTitle: "Photo wall",
      photoCaptions: ["corniche sunsets", "desk situation", "outfit of the day", "book haul", "café touba break", "city lights"],
      note: "swap these placeholders with your own photos & video links!",
    },
    fashion: {
      title: "Fashion & lifestyle",
      sub: "Elegance as an attitude",
      p1: "I've always believed that how you present yourself is part of how you respect yourself. My style is modest elegance: clean tailoring, warm neutrals, gold accents, and pieces that feel intentional.",
      pillarsTitle: "My style pillars",
      pillars: [
        { t: "Tailoring first", d: "A well-cut blazer can carry an entire week." },
        { t: "Modest & polished", d: "Covered, considered, never boring." },
        { t: "Gold, always", d: "Jewellery is the punctuation of an outfit." },
        { t: "Local meets luxury", d: "Wax prints and Dakar ateliers next to timeless designer pieces." },
      ],
      moodTitle: "Moodboard",
      moods: ["silk & structure", "warm neutrals", "gold details", "evening elegance", "prints & heritage", "quiet luxury"],
      note: "current obsession: structured bags & pearl details",
    },
    footer: { rights: "Fatimatou — all rights reserved", say: "say hello:", back: "Back to home" },
  },

  fr: {
    nav: { home: "Accueil", about: "À propos", finance: "Finance", portfolio: "Portfolio", books: "Bibliothèque", media: "Vlog & photos", fashion: "Mode & lifestyle" },
    home: {
      hello: "salut, bienvenue dans mon petit coin d'internet",
      name: "Moi, c'est Fatimatou.",
      tagline: "Analyste financière le jour, lectrice passionnée la nuit — je documente une vie entre tableurs, style et couchers de soleil dakarois.",
      based: "Dakar, Sénégal",
      cards: [
        { key: "about", note: "commence ici !", title: "À propos de moi", text: "Ma personnalité, mes hobbies, tout ce qui fait… moi." },
        { key: "finance", note: "mon premier amour", title: "Finance", text: "Recherche actions, marchés africains, et pourquoi la valorisation m'amuse vraiment." },
        { key: "portfolio", note: "le côté sérieux", title: "Portfolio pro", text: "Modèles, rapports de recherche et projets dont je suis fière." },
        { key: "books", note: "toujours en lecture", title: "Bibliothèque", text: "Ce qu'il y a sur ma table de nuit, des classiques de la finance à la littérature sénégalaise." },
        { key: "media", note: "viens dire coucou", title: "Vlog & photos", text: "Vidéos, vlogs et instantanés du quotidien." },
        { key: "fashion", note: "ma passion", title: "Mode & lifestyle", text: "Élégance, tailoring, touches dorées et un faible pour les belles choses." },
      ],
      footerNote: "fait avec amour, café & un tableur très bien organisé",
    },
    about: {
      title: "À propos de moi",
      sub: "La personne derrière les tableaux croisés dynamiques",
      p1: "Je suis professionnelle de la finance et étudiante en Master, basée à Dakar. Je passe mes journées à analyser des dossiers et à construire des modèles financiers sur les marchés d'Afrique de l'Ouest et centrale — et j'adore ça, sincèrement.",
      p2: "En dehors du travail, je suis curieuse de presque tout : les livres, la mode, la tech, le storytelling. Je crois qu'on peut être exigeante dans son métier tout en restant douce, joyeuse et légèrement obsédée par la jolie papeterie.",
      factsTitle: "En bref",
      facts: [
        ["☕", "Fonctionne au café Touba et aux to-do lists"],
        ["📊", "Considère qu'un beau modèle Excel est une forme d'art"],
        ["📚", "Toujours deux livres en cours, minimum"],
        ["🕌", "Dakaroise, de cœur et d'âme"],
        ["✨", "L'élégance est une attitude"],
        ["🎯", "De grands rêves, des plans détaillés"],
      ],
      hobbiesTitle: "Ce que j'aime",
      hobbies: [
        { t: "La lecture", d: "Finance, fiction, mémoires — ma bibliothèque est mon endroit préféré." },
        { t: "Le vlog", d: "Filmer des petits bouts de mes journées : sessions de travail, balades, coulisses." },
        { t: "La mode", d: "Jouer avec le tailoring, l'élégance modeste et la pièce forte de temps en temps." },
        { t: "Apprendre", d: "Cours, certifications, challenges — je collectionne les compétences." },
      ],
      note: "l'objectif : une vie aussi douce à vivre qu'à regarder",
    },
    finance: {
      title: "Mon amour pour la finance",
      sub: "Là où les chiffres racontent des histoires",
      p1: "Pour moi, la finance, c'est du storytelling avec de la rigueur. Un modèle de valorisation, c'est le récit du futur d'une entreprise — écrit en flux de trésorerie plutôt qu'en phrases.",
      p2: "Mon terrain de jeu : le croisement entre standards internationaux et marchés ouest-africains. IFRS et SYSCOHADA, méthodologie CFA et réalités de la BRVM, comparables mondiaux et nuances locales.",
      areasTitle: "Mes domaines",
      areas: [
        { t: "Recherche actions", d: "Valorisation complète — DCF, WACC, comparables boursiers, analyses de scénarios — au format CFA Institute Research Challenge." },
        { t: "Marchés de capitaux", d: "Émissions obligataires, finance structurée et cadres réglementaires de la zone UEMOA/CEMAC." },
        { t: "Modélisation financière", d: "Modèles trois états, dossiers de financement de projets et analyses d'investissement, de la page blanche au comité." },
        { t: "Conseil & pitchs", d: "Supports clients : pitch decks, notes d'analyse et stratégie de financement pour de vraies entreprises, avec de vrais enjeux." },
      ],
      nowTitle: "Sur mon bureau en ce moment",
      now: "Une soumission au CFA Institute Research Challenge — rapport de recherche actions complet et modèle de valorisation sur une major énergétique cotée au NYSE. Des soirées longues, mais des bonnes.",
      note: "oui, construire des DCF me fait vraiment plaisir",
    },
    portfolio: {
      title: "Portfolio professionnel",
      sub: "Travaux & projets sélectionnés",
      intro: "Un aperçu de ce que j'ai construit et analysé — du professionnel, de l'académique, et toujours du soin.",
      items: [
        { tag: "Recherche actions", t: "CFA Institute Research Challenge", d: "Rapport de recherche complet sur une major énergétique du NYSE : valorisation DCF et comparables, scénarios et recommandation défendue.", badge: "Format CFA" },
        { tag: "Modélisation", t: "Modèle trois états SYSCOHADA", d: "Modèle financier complet de neuf onglets à usage banque d'affaires — états intégrés, tableaux de dette et valorisation DCF/ANCC/multiples.", badge: "Excel" },
        { tag: "Marchés de capitaux", t: "Analyses d'émissions obligataires", d: "Notes d'analyse internes sur des émissions obligataires du marché régional UEMOA : structure, garanties, visas réglementaires et comparables.", badge: "UEMOA" },
        { tag: "Conseil", t: "Business plans & valorisations", d: "Business plans révisés et valorisations de sortie de fonds pour des entreprises ouest-africaines — loisirs, transport, agrobusiness et plus.", badge: "Conseil" },
        { tag: "Projet perso", t: "Liggéey — prototype d'app", d: "Un concept de marketplace de services à domicile pour Dakar, prototypé en React Native avec vérification des prestataires et intégration WhatsApp.", badge: "Tech" },
        { tag: "Académique", t: "Recherche FinTech", d: "Travaux notés sur les paiements instantanés et les néobanques, plus des synthèses bilingues sur le BaaS, la PayTech et le rebundling.", badge: "Master" },
      ],
      note: "détails sur demande — certaines choses restent confidentielles !",
    },
    books: {
      title: "Ma bibliothèque",
      sub: "Amis de papier & pages soulignées",
      intro: "Les livres, c'est ma plus longue histoire d'amour. Voici une étagère tournante de favoris — moitié passionnée de finance, moitié amoureuse de littérature.",
      readingLabel: "en cours de lecture",
      shelves: [
        { name: "Finance & argent", books: ["The Intelligent Investor — B. Graham", "The Psychology of Money — M. Housel", "Valuation — McKinsey & Co.", "Poor Charlie's Almanack"] },
        { name: "Histoires & voix", books: ["Une si longue lettre — Mariama Bâ", "Americanah — C. N. Adichie", "L'Aventure ambiguë — C. H. Kane", "L'Alchimiste — P. Coelho"] },
        { name: "Croissance & mindset", books: ["Atomic Habits — J. Clear", "Deep Work — C. Newport", "Lean In — S. Sandberg"] },
      ],
      note: "toujours preneuse de recommandations 📖",
    },
    media: {
      title: "Vlog & photos",
      sub: "Des petits bouts de mes journées",
      intro: "J'adore documenter la vie — sessions de travail, balades à Dakar, coulisses entre deadlines et tenues. Les vidéos et photo dumps vivent ici.",
      videosTitle: "Dernières vidéos",
      videos: [
        { t: "Une semaine dans ma vie — édition finance", d: "Des deadlines, du café et une très longue revue de modèle." },
        { t: "Study with me — CFA Challenge", d: "Session de recherche en temps réel, lo-fi inclus." },
        { t: "Dakar diaries", d: "Golden hour sur la corniche et mes adresses préférées." },
      ],
      photosTitle: "Mur de photos",
      photoCaptions: ["couchers de soleil", "mon bureau", "tenue du jour", "book haul", "pause café touba", "lumières de la ville"],
      note: "remplace ces espaces par tes propres photos & liens vidéo !",
    },
    fashion: {
      title: "Mode & lifestyle",
      sub: "L'élégance comme attitude",
      p1: "J'ai toujours pensé que la façon dont on se présente fait partie du respect qu'on se porte. Mon style : l'élégance modeste — tailoring net, neutres chauds, touches dorées, et des pièces choisies avec intention.",
      pillarsTitle: "Mes piliers de style",
      pillars: [
        { t: "Le tailoring d'abord", d: "Un blazer bien coupé peut porter toute une semaine." },
        { t: "Modeste & soignée", d: "Couverte, réfléchie, jamais ennuyeuse." },
        { t: "L'or, toujours", d: "Les bijoux sont la ponctuation d'une tenue." },
        { t: "Local & luxe", d: "Le wax et les ateliers dakarois à côté de pièces intemporelles." },
      ],
      moodTitle: "Moodboard",
      moods: ["soie & structure", "neutres chauds", "détails dorés", "élégance du soir", "imprimés & héritage", "luxe discret"],
      note: "obsession du moment : sacs structurés & détails perlés",
    },
    footer: { rights: "Fatimatou — tous droits réservés", say: "écris-moi :", back: "Retour à l'accueil" },
  },
};

/* --------------------------- small pieces -------------------------- */

const Tape = ({ color = C.marigoldSoft, rotate = -4, style = {} }) => (
  <div
    style={{
      position: "absolute", top: -12, left: "50%", width: 92, height: 26,
      background: color, opacity: 0.85, transform: `translateX(-50%) rotate(${rotate}deg)`,
      borderRadius: 2, boxShadow: "0 1px 2px rgba(64,48,42,0.15)", ...style,
    }}
  />
);

const Note = ({ children, color = C.indigo, size = 20, style = {} }) => (
  <span style={{ fontFamily: "'Caveat', cursive", fontWeight: 600, color, fontSize: size, ...style }}>
    {children}
  </span>
);

const Eyebrow = ({ children }) => (
  <div style={{ fontFamily: "'Karla', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", color: C.marigold, marginBottom: 10 }}>
    {children}
  </div>
);

const PageHead = ({ eyebrow, title, note }) => (
  <div style={{ marginBottom: 36 }}>
    <Eyebrow>{eyebrow}</Eyebrow>
    <h1 style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: "clamp(34px, 5vw, 52px)", color: C.ink, margin: 0, lineHeight: 1.08 }}>
      {title}
    </h1>
    {note && <div style={{ marginTop: 10 }}><Note>~ {note}</Note></div>}
  </div>
);

const Card = ({ children, tape, tapeColor, rotate = 0, style = {}, onClick, className }) => (
  <div
    onClick={onClick}
    className={className}
    style={{
      position: "relative", background: C.card, border: `1px solid ${C.line}`,
      borderRadius: 14, padding: "26px 24px", boxShadow: "0 2px 10px rgba(64,48,42,0.06)",
      transform: `rotate(${rotate}deg)`, cursor: onClick ? "pointer" : "default",
      transition: "transform .18s ease, box-shadow .18s ease", ...style,
    }}
  >
    {tape && <Tape color={tapeColor} rotate={rotate ? -rotate * 2 : -4} />}
    {children}
  </div>
);

const Polaroid = ({ emoji, caption, gradient, rotate = 0 }) => (
  <div
    className="polaroid"
    style={{
      background: "#fff", padding: "10px 10px 14px", borderRadius: 4,
      boxShadow: "0 3px 12px rgba(64,48,42,0.14)", transform: `rotate(${rotate}deg)`,
      transition: "transform .18s ease", width: "100%",
    }}
  >
    <div style={{ aspectRatio: "1/1", borderRadius: 2, background: gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 44 }}>
      {emoji}
    </div>
    <div style={{ textAlign: "center", marginTop: 8 }}>
      <Note color={C.ink} size={18}>{caption}</Note>
    </div>
  </div>
);

/* ------------------------------ pages ------------------------------ */

function HomePage({ t, go }) {
  return (
    <div>
      <div style={{ textAlign: "center", padding: "40px 0 48px" }}>
        <Note size={24} color={C.rose}>{t.home.hello}</Note>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: "clamp(44px, 8vw, 84px)", color: C.ink, margin: "10px 0 18px", lineHeight: 1.02 }}>
          {t.home.name}
        </h1>
        <p style={{ maxWidth: 620, margin: "0 auto", fontSize: 18, lineHeight: 1.65, color: C.inkSoft }}>
          {t.home.tagline}
        </p>
        <div style={{ marginTop: 18, display: "inline-flex", alignItems: "center", gap: 8, background: C.indigoSoft, color: C.indigo, borderRadius: 999, padding: "7px 16px", fontWeight: 700, fontSize: 13, letterSpacing: "0.06em" }}>
          📍 {t.home.based}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 26, paddingTop: 14 }}>
        {t.home.cards.map((c, i) => (
          <Card
            key={c.key} tape
            tapeColor={[C.marigoldSoft, C.indigoSoft, C.roseSoft][i % 3]}
            rotate={i % 2 === 0 ? -0.8 : 0.8}
            onClick={() => go(c.key)} className="hovercard"
            style={{ paddingTop: 30 }}
          >
            <Note color={C.rose} size={19}>{c.note}</Note>
            <h3 style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 24, color: C.ink, margin: "6px 0 8px" }}>{c.title}</h3>
            <p style={{ color: C.inkSoft, fontSize: 15, lineHeight: 1.6, margin: 0 }}>{c.text}</p>
            <div style={{ marginTop: 14, color: C.marigold, fontWeight: 700, fontSize: 14 }}>→</div>
          </Card>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 48 }}>
        <Note color={C.indigo}>{t.home.footerNote}</Note>
      </div>
    </div>
  );
}

function AboutPage({ t }) {
  const a = t.about;
  return (
    <div>
      <PageHead eyebrow="01" title={a.title} note={a.sub} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 26 }}>
        <div>
          <p style={{ fontSize: 17, lineHeight: 1.75, color: C.ink }}>{a.p1}</p>
          <p style={{ fontSize: 17, lineHeight: 1.75, color: C.inkSoft }}>{a.p2}</p>
          <div style={{ marginTop: 18 }}><Note color={C.rose}>~ {a.note}</Note></div>
        </div>
        <Card tape tapeColor={C.roseSoft} rotate={0.8} style={{ paddingTop: 30 }}>
          <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 22, margin: "0 0 14px", color: C.ink }}>{a.factsTitle}</h3>
          {a.facts.map(([e, f], i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "baseline", padding: "7px 0", borderBottom: i < a.facts.length - 1 ? `1px dashed ${C.line}` : "none", fontSize: 15, color: C.ink }}>
              <span>{e}</span><span>{f}</span>
            </div>
          ))}
        </Card>
      </div>

      <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, margin: "44px 0 18px", color: C.ink }}>{a.hobbiesTitle}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
        {a.hobbies.map((h, i) => (
          <Card key={i} rotate={i % 2 ? 0.6 : -0.6} className="hovercard">
            <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: 19, margin: "0 0 6px", color: C.indigo }}>{h.t}</h4>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: C.inkSoft }}>{h.d}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

function FinancePage({ t }) {
  const f = t.finance;
  return (
    <div>
      <PageHead eyebrow="02" title={f.title} note={f.sub} />
      <div style={{ maxWidth: 720 }}>
        <p style={{ fontSize: 17, lineHeight: 1.75, color: C.ink }}>{f.p1}</p>
        <p style={{ fontSize: 17, lineHeight: 1.75, color: C.inkSoft }}>{f.p2}</p>
      </div>

      <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, margin: "38px 0 18px", color: C.ink }}>{f.areasTitle}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 22 }}>
        {f.areas.map((a, i) => (
          <Card key={i} rotate={i % 2 ? 0.5 : -0.5} className="hovercard">
            <div style={{ width: 34, height: 34, borderRadius: 10, background: [C.marigoldSoft, C.indigoSoft, C.roseSoft, C.paperDeep][i % 4], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 17, marginBottom: 10 }}>
              {["📈", "🏛️", "🧮", "🤝"][i]}
            </div>
            <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: 19, margin: "0 0 6px", color: C.ink }}>{a.t}</h4>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: C.inkSoft }}>{a.d}</p>
          </Card>
        ))}
      </div>

      <Card tape tapeColor={C.marigoldSoft} style={{ marginTop: 40, paddingTop: 32, background: C.paperDeep }}>
        <Note color={C.marigold} size={22}>{f.nowTitle}</Note>
        <p style={{ margin: "8px 0 0", fontSize: 16, lineHeight: 1.7, color: C.ink }}>{f.now}</p>
      </Card>
      <div style={{ marginTop: 18 }}><Note color={C.indigo}>~ {f.note}</Note></div>
    </div>
  );
}

function PortfolioPage({ t }) {
  const p = t.portfolio;
  return (
    <div>
      <PageHead eyebrow="03" title={p.title} note={p.sub} />
      <p style={{ maxWidth: 680, fontSize: 17, lineHeight: 1.7, color: C.inkSoft }}>{p.intro}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 22, marginTop: 26 }}>
        {p.items.map((it, i) => (
          <Card key={i} rotate={i % 2 ? 0.5 : -0.5} className="hovercard">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: C.marigold }}>{it.tag}</span>
              <span style={{ fontSize: 11.5, fontWeight: 700, background: C.indigoSoft, color: C.indigo, borderRadius: 999, padding: "3px 10px" }}>{it.badge}</span>
            </div>
            <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: 20, margin: "0 0 8px", color: C.ink }}>{it.t}</h4>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: C.inkSoft }}>{it.d}</p>
          </Card>
        ))}
      </div>
      <div style={{ marginTop: 22 }}><Note color={C.rose}>~ {p.note}</Note></div>
    </div>
  );
}

function BooksPage({ t }) {
  const b = t.books;
  const spineColors = [C.indigo, C.marigold, C.rose, "#6E8B5E", "#8A5A44", C.ink];
  return (
    <div>
      <PageHead eyebrow="04" title={b.title} note={b.sub} />
      <p style={{ maxWidth: 680, fontSize: 17, lineHeight: 1.7, color: C.inkSoft }}>{b.intro}</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24, marginTop: 28 }}>
        {b.shelves.map((s, si) => (
          <Card key={si} tape tapeColor={[C.marigoldSoft, C.indigoSoft, C.roseSoft][si % 3]} rotate={si % 2 ? 0.6 : -0.6} style={{ paddingTop: 30 }}>
            <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: 20, margin: "0 0 14px", color: C.ink }}>{s.name}</h4>
            {s.books.map((bk, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: i < s.books.length - 1 ? `1px dashed ${C.line}` : "none" }}>
                <div style={{ width: 8, height: 26, borderRadius: 2, background: spineColors[(si * 2 + i) % spineColors.length], flexShrink: 0 }} />
                <span style={{ fontSize: 14.5, color: C.ink, lineHeight: 1.4 }}>{bk}</span>
              </div>
            ))}
          </Card>
        ))}
      </div>

      <div style={{ marginTop: 34, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
        <div style={{ background: C.paperDeep, border: `1px solid ${C.line}`, borderRadius: 999, padding: "8px 18px", display: "inline-flex", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 16 }}>🔖</span>
          <Note color={C.ink} size={19}>{b.readingLabel} — Business Analysis & Valuation</Note>
        </div>
        <Note color={C.indigo}>{b.note}</Note>
      </div>
    </div>
  );
}

function MediaPage({ t }) {
  const m = t.media;
  const grads = [
    "linear-gradient(135deg,#F6DFB2,#E2971F)",
    "linear-gradient(135deg,#DCE3F4,#2F4B8F)",
    "linear-gradient(135deg,#F4D9DE,#C4526B)",
    "linear-gradient(135deg,#F5E8DA,#8A5A44)",
    "linear-gradient(135deg,#E4EDDC,#6E8B5E)",
    "linear-gradient(135deg,#EAD9F0,#7B4E8E)",
  ];
  const emojis = ["🌅", "💻", "👗", "📚", "☕", "🌃"];
  return (
    <div>
      <PageHead eyebrow="05" title={m.title} note={m.sub} />
      <p style={{ maxWidth: 680, fontSize: 17, lineHeight: 1.7, color: C.inkSoft }}>{m.intro}</p>

      <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, margin: "32px 0 18px", color: C.ink }}>{m.videosTitle}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 22 }}>
        {m.videos.map((v, i) => (
          <Card key={i} rotate={i % 2 ? 0.5 : -0.5} className="hovercard" style={{ padding: 14 }}>
            <div style={{ aspectRatio: "16/9", borderRadius: 10, background: grads[i], position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 52, height: 52, borderRadius: "50%", background: "rgba(255,253,248,0.92)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: C.ink, boxShadow: "0 2px 8px rgba(64,48,42,0.2)" }}>▶</div>
            </div>
            <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: 17.5, margin: "12px 4px 4px", color: C.ink }}>{v.t}</h4>
            <p style={{ margin: "0 4px", fontSize: 14, lineHeight: 1.55, color: C.inkSoft }}>{v.d}</p>
          </Card>
        ))}
      </div>

      <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, margin: "40px 0 20px", color: C.ink }}>{m.photosTitle}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 22 }}>
        {m.photoCaptions.map((c, i) => (
          <Polaroid key={i} emoji={emojis[i]} caption={c} gradient={grads[i]} rotate={[-3, 2, -1.5, 2.5, -2, 1.5][i]} />
        ))}
      </div>
      <div style={{ marginTop: 22 }}><Note color={C.rose}>~ {m.note}</Note></div>
    </div>
  );
}

function FashionPage({ t }) {
  const f = t.fashion;
  const swatches = [
    "linear-gradient(135deg,#F5E8DA,#D9BFA4)",
    "linear-gradient(135deg,#EFE6DA,#B8A28C)",
    "linear-gradient(135deg,#F6DFB2,#C9971C)",
    "linear-gradient(135deg,#3A3A4A,#1E1E2A)",
    "linear-gradient(135deg,#E2971F,#8A5A44)",
    "linear-gradient(135deg,#FBF3EA,#DCD3C6)",
  ];
  return (
    <div>
      <PageHead eyebrow="06" title={f.title} note={f.sub} />
      <p style={{ maxWidth: 700, fontSize: 17, lineHeight: 1.75, color: C.ink }}>{f.p1}</p>

      <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, margin: "34px 0 18px", color: C.ink }}>{f.pillarsTitle}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 20 }}>
        {f.pillars.map((p, i) => (
          <Card key={i} rotate={i % 2 ? 0.6 : -0.6} className="hovercard">
            <div style={{ fontSize: 22, marginBottom: 8 }}>{["🧥", "🤍", "💛", "🌍"][i]}</div>
            <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: 19, margin: "0 0 6px", color: C.ink }}>{p.t}</h4>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: C.inkSoft }}>{p.d}</p>
          </Card>
        ))}
      </div>

      <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, margin: "40px 0 20px", color: C.ink }}>{f.moodTitle}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 20 }}>
        {f.moods.map((mo, i) => (
          <div key={i} className="polaroid" style={{ background: "#fff", padding: "8px 8px 12px", borderRadius: 4, boxShadow: "0 3px 12px rgba(64,48,42,0.14)", transform: `rotate(${[-2.5, 2, -1.5, 2.5, -2, 1.5][i]}deg)`, transition: "transform .18s ease" }}>
            <div style={{ aspectRatio: "4/5", borderRadius: 2, background: swatches[i] }} />
            <div style={{ textAlign: "center", marginTop: 6 }}><Note color={C.ink} size={17}>{mo}</Note></div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 24 }}><Note color={C.rose}>~ {f.note}</Note></div>
    </div>
  );
}

/* ------------------------------- app ------------------------------- */

export default function FatimatouSite() {
  const [page, setPage] = useState("home");
  const [lang, setLang] = useState("fr");
  const t = T[lang];

  const go = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const navKeys = ["home", "about", "finance", "portfolio", "books", "media", "fashion"];

  const pages = {
    home: <HomePage t={t} go={go} />,
    about: <AboutPage t={t} />,
    finance: <FinancePage t={t} />,
    portfolio: <PortfolioPage t={t} />,
    books: <BooksPage t={t} />,
    media: <MediaPage t={t} />,
    fashion: <FashionPage t={t} />,
  };

  return (
    <div style={{ minHeight: "100vh", background: C.paper, fontFamily: "'Karla', sans-serif", color: C.ink }}>
      <style>{`
        ${FONTS}
        * { box-sizing: border-box; }
        .hovercard:hover { transform: translateY(-4px) rotate(0deg) !important; box-shadow: 0 10px 26px rgba(64,48,42,0.13) !important; }
        .polaroid:hover { transform: rotate(0deg) scale(1.03) !important; }
        .navbtn { background: none; border: none; cursor: pointer; font-family: 'Karla', sans-serif; font-weight: 600; font-size: 14px; color: ${C.inkSoft}; padding: 7px 12px; border-radius: 999px; transition: all .15s ease; }
        .navbtn:hover { color: ${C.ink}; background: ${C.paperDeep}; }
        .navbtn.active { background: ${C.ink}; color: ${C.paper}; }
        .navbtn:focus-visible, .langbtn:focus-visible { outline: 2px solid ${C.indigo}; outline-offset: 2px; }
        .langbtn { background: none; border: 1px solid ${C.line}; cursor: pointer; font-family: 'Karla', sans-serif; font-weight: 700; font-size: 12.5px; padding: 6px 12px; border-radius: 999px; color: ${C.inkSoft}; transition: all .15s ease; }
        .langbtn.active { background: ${C.marigold}; border-color: ${C.marigold}; color: #fff; }
        @media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; scroll-behavior: auto !important; } }
        main { animation: fadein .35s ease; }
        @keyframes fadein { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
      `}</style>

      {/* header */}
      <header style={{ position: "sticky", top: 0, zIndex: 20, background: "rgba(251,243,234,0.92)", backdropFilter: "blur(8px)", borderBottom: `1px solid ${C.line}` }}>
        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <button onClick={() => go("home")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }} aria-label={t.footer.back}>
            <span style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: 22, color: C.ink }}>Fatimatou</span>
            <span style={{ fontFamily: "'Caveat', cursive", fontWeight: 600, fontSize: 18, color: C.marigold, marginLeft: 6 }}>✿</span>
          </button>
          <nav style={{ display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center" }}>
            {navKeys.map((k) => (
              <button key={k} className={`navbtn ${page === k ? "active" : ""}`} onClick={() => go(k)}>
                {t.nav[k]}
              </button>
            ))}
          </nav>
          <div style={{ display: "flex", gap: 6 }}>
            <button className={`langbtn ${lang === "en" ? "active" : ""}`} onClick={() => setLang("en")}>EN</button>
            <button className={`langbtn ${lang === "fr" ? "active" : ""}`} onClick={() => setLang("fr")}>FR</button>
          </div>
        </div>
      </header>

      {/* page body */}
      <main key={page + lang} style={{ maxWidth: 1080, margin: "0 auto", padding: "44px 20px 70px" }}>
        {pages[page]}
      </main>

      {/* footer */}
      <footer style={{ borderTop: `1px solid ${C.line}`, background: C.paperDeep }}>
        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "26px 20px", display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 13.5, color: C.inkSoft }}>© 2026 · {t.footer.rights}</span>
          <span style={{ fontSize: 13.5, color: C.inkSoft }}>
            {t.footer.say} <Note color={C.indigo} size={19}>@fatimatou</Note> · ✉️ 📸 💼
          </span>
        </div>
      </footer>
    </div>
  );
}
