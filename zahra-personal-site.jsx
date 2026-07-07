import { useState } from "react";

/* ------------------------------------------------------------------ */
/*  Zahra — personal summer site                                       */
/*  White base · yellow / pink / mauve / blue · flowers, shells,       */
/*  books, pearls & luxury objects · bilingual EN/FR                   */
/* ------------------------------------------------------------------ */

const C = {
  white: "#FFFDFA",
  cloud: "#F4F7FD",
  ink: "#3A3350",
  inkSoft: "rgba(58,51,80,0.62)",
  yellow: "#F5B921",
  yellowSoft: "#FDEDB8",
  pink: "#EF7FAD",
  pinkSoft: "#FBDCE9",
  mauve: "#9B7EC9",
  mauveSoft: "#EAE1F7",
  blue: "#5E9BD8",
  blueSoft: "#DCEBF9",
  line: "rgba(58,51,80,0.14)",
};

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,500&family=Caveat:wght@500;600&family=Karla:wght@400;500;600;700&display=swap');
`;

/* ----------------------- hand-drawn SVG visuals -------------------- */

const Daisy = ({ size = 42, petal = C.pink, heart = C.yellow, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={style} aria-hidden="true">
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
      <ellipse key={a} cx="20" cy="9" rx="4.6" ry="8.5" fill={petal} transform={`rotate(${a} 20 20)`} />
    ))}
    <circle cx="20" cy="20" r="6" fill={heart} />
    <circle cx="18" cy="18" r="1.6" fill="#fff" opacity="0.7" />
  </svg>
);

const Shell = ({ size = 44, color = C.yellow, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 44 40" style={style} aria-hidden="true">
    <path d="M22 37 C8 30 4 18 6 10 C10 4 34 4 38 10 C40 18 36 30 22 37 Z" fill={color} opacity="0.9" />
    {[10, 15, 22, 29, 34].map((x, i) => (
      <path key={i} d={`M22 36 Q ${x} 20 ${6 + i * 8} 8`} stroke="#fff" strokeWidth="1.6" fill="none" opacity="0.75" />
    ))}
    <ellipse cx="22" cy="37" rx="4" ry="2.4" fill={color} />
  </svg>
);

const Pearl = ({ size = 12, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" style={style} aria-hidden="true">
    <circle cx="6" cy="6" r="5.4" fill="#F2EDF7" stroke={C.line} strokeWidth="0.6" />
    <circle cx="4.4" cy="4.2" r="1.6" fill="#fff" />
  </svg>
);

const PearlString = ({ n = 9, gap = 16 }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap, padding: "26px 0" }} aria-hidden="true">
    {Array.from({ length: n }).map((_, i) => (
      <Pearl key={i} size={i === Math.floor(n / 2) ? 16 : 11} />
    ))}
  </div>
);

const BookStack = ({ size = 46, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 46 46" style={style} aria-hidden="true">
    <rect x="7" y="30" width="32" height="7" rx="1.6" fill={C.blue} />
    <rect x="10" y="22" width="28" height="7" rx="1.6" fill={C.pink} />
    <rect x="8" y="14" width="30" height="7" rx="1.6" fill={C.mauve} />
    <rect x="12" y="6" width="22" height="7" rx="1.6" fill={C.yellow} />
    <line x1="14" y1="33.5" x2="34" y2="33.5" stroke="#fff" strokeWidth="1.1" opacity="0.7" />
    <line x1="15" y1="25.5" x2="33" y2="25.5" stroke="#fff" strokeWidth="1.1" opacity="0.7" />
  </svg>
);

const Perfume = ({ size = 44, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 44 46" style={style} aria-hidden="true">
    <rect x="18" y="4" width="8" height="6" rx="1.5" fill={C.yellow} />
    <rect x="16" y="10" width="12" height="4" rx="1" fill={C.mauve} />
    <path d="M12 18 Q22 12 32 18 L34 36 Q22 44 10 36 Z" fill={C.pinkSoft} stroke={C.pink} strokeWidth="1.6" />
    <circle cx="18" cy="26" r="2.2" fill="#fff" opacity="0.9" />
    <path d="M28 6 q5 -2 7 2" stroke={C.blue} strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <circle cx="37" cy="9" r="1.1" fill={C.blue} />
    <circle cx="39.5" cy="6.5" r="0.9" fill={C.blue} />
  </svg>
);

const Handbag = ({ size = 44, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 44 44" style={style} aria-hidden="true">
    <path d="M14 16 Q14 6 22 6 Q30 6 30 16" fill="none" stroke={C.yellow} strokeWidth="2.4" strokeLinecap="round" />
    <path d="M8 17 H36 L33 36 Q22 40 11 36 Z" fill={C.mauve} />
    <rect x="18.5" y="21" width="7" height="4.6" rx="2.2" fill={C.yellow} />
    <circle cx="22" cy="27.5" r="1.4" fill={C.yellowSoft} />
  </svg>
);

const Butterfly = ({ size = 40, a = C.blue, b = C.pink, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={style} aria-hidden="true">
    <ellipse cx="12" cy="14" rx="9" ry="7.5" fill={a} opacity="0.9" transform="rotate(-22 12 14)" />
    <ellipse cx="28" cy="14" rx="9" ry="7.5" fill={a} opacity="0.9" transform="rotate(22 28 14)" />
    <ellipse cx="13.5" cy="26" rx="6.5" ry="5.4" fill={b} opacity="0.9" transform="rotate(18 13.5 26)" />
    <ellipse cx="26.5" cy="26" rx="6.5" ry="5.4" fill={b} opacity="0.9" transform="rotate(-18 26.5 26)" />
    <rect x="18.9" y="10" width="2.2" height="22" rx="1.1" fill={C.ink} />
    <path d="M19 10 q-3 -5 -6 -6 M21 10 q3 -5 6 -6" stroke={C.ink} strokeWidth="1.2" fill="none" strokeLinecap="round" />
  </svg>
);

const Sun = ({ size = 46, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 46 46" style={style} aria-hidden="true">
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
      <line key={a} x1="23" y1="3" x2="23" y2="9" stroke={C.yellow} strokeWidth="2.6" strokeLinecap="round" transform={`rotate(${a} 23 23)`} />
    ))}
    <circle cx="23" cy="23" r="9.5" fill={C.yellow} />
    <circle cx="20" cy="20" r="2.2" fill="#fff" opacity="0.65" />
  </svg>
);

const Hibiscus = ({ size = 46, petal = C.mauve, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 46 46" style={style} aria-hidden="true">
    {[0, 72, 144, 216, 288].map((a) => (
      <path key={a} d="M23 23 C16 14 18 5 23 4 C28 5 30 14 23 23 Z" fill={petal} opacity="0.92" transform={`rotate(${a} 23 23)`} />
    ))}
    <circle cx="23" cy="23" r="4" fill={C.yellow} />
    <line x1="23" y1="23" x2="30" y2="12" stroke={C.yellow} strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="30.5" cy="11" r="1.6" fill={C.pink} />
  </svg>
);

const Diamond = ({ size = 40, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={style} aria-hidden="true">
    <path d="M11 8 H29 L36 17 L20 36 L4 17 Z" fill={C.blueSoft} stroke={C.blue} strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M4 17 H36 M11 8 L15 17 L20 36 M29 8 L25 17 L20 36 M15 17 H25" stroke={C.blue} strokeWidth="1.1" fill="none" opacity="0.7" />
  </svg>
);

const Wave = ({ width = 120, color = C.blue, style = {} }) => (
  <svg width={width} height="14" viewBox="0 0 120 14" style={style} aria-hidden="true">
    <path d="M2 8 Q12 0 22 8 T42 8 T62 8 T82 8 T102 8 T122 8" stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </svg>
);

/* --------------------------- translations ------------------------- */

const T = {
  en: {
    nav: { home: "Home", about: "About me", finance: "Finance", portfolio: "Portfolio", books: "Bookshelf", media: "Vlog & photos", fashion: "Fashion & luxury" },
    home: {
      hello: "hi, welcome to my sunny corner of the internet",
      name: "I'm Zahra.",
      tagline: "Finance analyst by day, bookworm by night — documenting a life between spreadsheets, flowers, seashells and golden summers in Dakar.",
      based: "Dakar, Senegal",
      cards: [
        { key: "about", note: "start here!", title: "About me", text: "My personality, my hobbies, the things that make me… me." },
        { key: "finance", note: "my first love", title: "Finance", text: "Equity research, African capital markets and why I find valuation genuinely fun." },
        { key: "portfolio", note: "the serious stuff", title: "Work portfolio", text: "Models, research reports and projects I'm proud of." },
        { key: "books", note: "always reading", title: "Bookshelf", text: "What's on my nightstand, from finance classics to Senegalese literature." },
        { key: "media", note: "come say hi", title: "Vlog & photos", text: "Videos, vlogs and snapshots of everyday life." },
        { key: "fashion", note: "ma passion", title: "Fashion & luxury", text: "Elegance, pearls, perfume and a soft spot for beautiful things." },
      ],
      footerNote: "made with love, sunshine & a very organised spreadsheet",
    },
    about: {
      title: "About me",
      sub: "The person behind the pivot tables",
      p1: "I'm a finance professional and Master's student based in Dakar. I spend my days analysing deals and building financial models across West and Central African markets — and I genuinely love it.",
      p2: "Outside of work I'm curious about almost everything: books, fashion, flowers, storytelling. I believe you can be serious about your craft and still be soft, joyful and a little obsessed with pretty things.",
      factsTitle: "Quick facts",
      facts: [
        ["☀️", "Summer soul, all year round"],
        ["📊", "Thinks a clean Excel model is a form of art"],
        ["📚", "Always reading at least two books at once"],
        ["🌸", "Fresh flowers on the desk, always"],
        ["🐚", "Collects seashells & pretty stationery"],
        ["🎯", "Big dreams, detailed plans"],
      ],
      hobbiesTitle: "Things I love",
      hobbies: [
        { t: "Reading", d: "Finance, fiction, memoirs — my bookshelf is my happy place." },
        { t: "Vlogging", d: "Filming little pieces of my days: study sessions, beach walks, behind-the-scenes." },
        { t: "Fashion", d: "Playing with soft tailoring, summer colours and the occasional statement piece." },
        { t: "Learning", d: "Courses, certifications, challenges — I collect skills like others collect shells." },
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
      intro: "I love documenting life — study sessions, beach walks, behind-the-scenes of deadlines and dresses. Videos and photo dumps live here.",
      videosTitle: "Latest videos",
      videos: [
        { t: "A week in my life — finance edition", d: "Deadlines, coffee and one very long model review." },
        { t: "Study with me — CFA Challenge", d: "Real-time research session, lo-fi included." },
        { t: "Dakar summer diaries", d: "Golden hour on the corniche, shells in my pocket." },
      ],
      photosTitle: "Photo wall",
      photoCaptions: ["corniche sunsets", "desk in bloom", "outfit of the day", "book haul", "seashell hunt", "city lights"],
      note: "swap these placeholders with your own photos & video links!",
    },
    fashion: {
      title: "Fashion & luxury",
      sub: "Elegance as an attitude",
      p1: "I've always believed that how you present yourself is part of how you respect yourself. My style is soft elegance: summer colours, clean lines, pearls and gold, and pieces chosen with intention.",
      pillarsTitle: "My style pillars",
      pillars: [
        { t: "Soft tailoring", d: "A well-cut blazer in a summer shade can carry an entire week." },
        { t: "Modest & polished", d: "Covered, considered, never boring." },
        { t: "Pearls & gold", d: "Jewellery is the punctuation of an outfit." },
        { t: "Local meets luxury", d: "Wax prints and Dakar ateliers next to timeless designer pieces." },
      ],
      moodTitle: "Little luxuries",
      moods: [
        { label: "signature scent", icon: "perfume" },
        { label: "the structured bag", icon: "bag" },
        { label: "pearls, always", icon: "pearls" },
        { label: "a little sparkle", icon: "diamond" },
        { label: "fresh flowers", icon: "flower" },
        { label: "sea souvenirs", icon: "shell" },
      ],
      note: "current obsession: pearl details & mauve everything",
    },
    footer: { rights: "Zahra — all rights reserved", say: "say hello:", back: "Back to home" },
  },

  fr: {
    nav: { home: "Accueil", about: "À propos", finance: "Finance", portfolio: "Portfolio", books: "Bibliothèque", media: "Vlog & photos", fashion: "Mode & luxe" },
    home: {
      hello: "salut, bienvenue dans mon coin d'internet ensoleillé",
      name: "Moi, c'est Zahra.",
      tagline: "Analyste financière le jour, lectrice passionnée la nuit — je documente une vie entre tableurs, fleurs, coquillages et étés dorés à Dakar.",
      based: "Dakar, Sénégal",
      cards: [
        { key: "about", note: "commence ici !", title: "À propos de moi", text: "Ma personnalité, mes hobbies, tout ce qui fait… moi." },
        { key: "finance", note: "mon premier amour", title: "Finance", text: "Recherche actions, marchés africains, et pourquoi la valorisation m'amuse vraiment." },
        { key: "portfolio", note: "le côté sérieux", title: "Portfolio pro", text: "Modèles, rapports de recherche et projets dont je suis fière." },
        { key: "books", note: "toujours en lecture", title: "Bibliothèque", text: "Ce qu'il y a sur ma table de nuit, des classiques de la finance à la littérature sénégalaise." },
        { key: "media", note: "viens dire coucou", title: "Vlog & photos", text: "Vidéos, vlogs et instantanés du quotidien." },
        { key: "fashion", note: "ma passion", title: "Mode & luxe", text: "Élégance, perles, parfum et un faible pour les belles choses." },
      ],
      footerNote: "fait avec amour, du soleil & un tableur très bien organisé",
    },
    about: {
      title: "À propos de moi",
      sub: "La personne derrière les tableaux croisés dynamiques",
      p1: "Je suis professionnelle de la finance et étudiante en Master, basée à Dakar. Je passe mes journées à analyser des dossiers et à construire des modèles financiers sur les marchés d'Afrique de l'Ouest et centrale — et j'adore ça, sincèrement.",
      p2: "En dehors du travail, je suis curieuse de presque tout : les livres, la mode, les fleurs, le storytelling. Je crois qu'on peut être exigeante dans son métier tout en restant douce, joyeuse et légèrement obsédée par les jolies choses.",
      factsTitle: "En bref",
      facts: [
        ["☀️", "Âme d'été, toute l'année"],
        ["📊", "Considère qu'un beau modèle Excel est une forme d'art"],
        ["📚", "Toujours deux livres en cours, minimum"],
        ["🌸", "Des fleurs fraîches sur le bureau, toujours"],
        ["🐚", "Collectionne coquillages & jolie papeterie"],
        ["🎯", "De grands rêves, des plans détaillés"],
      ],
      hobbiesTitle: "Ce que j'aime",
      hobbies: [
        { t: "La lecture", d: "Finance, fiction, mémoires — ma bibliothèque est mon endroit préféré." },
        { t: "Le vlog", d: "Filmer des petits bouts de mes journées : sessions de travail, balades en bord de mer, coulisses." },
        { t: "La mode", d: "Jouer avec le tailoring doux, les couleurs d'été et la pièce forte de temps en temps." },
        { t: "Apprendre", d: "Cours, certifications, challenges — je collectionne les compétences comme d'autres les coquillages." },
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
      intro: "J'adore documenter la vie — sessions de travail, balades en bord de mer, coulisses entre deadlines et tenues. Les vidéos et photo dumps vivent ici.",
      videosTitle: "Dernières vidéos",
      videos: [
        { t: "Une semaine dans ma vie — édition finance", d: "Des deadlines, du café et une très longue revue de modèle." },
        { t: "Study with me — CFA Challenge", d: "Session de recherche en temps réel, lo-fi inclus." },
        { t: "Dakar summer diaries", d: "Golden hour sur la corniche, des coquillages plein les poches." },
      ],
      photosTitle: "Mur de photos",
      photoCaptions: ["couchers de soleil", "bureau fleuri", "tenue du jour", "book haul", "chasse aux coquillages", "lumières de la ville"],
      note: "remplace ces espaces par tes propres photos & liens vidéo !",
    },
    fashion: {
      title: "Mode & luxe",
      sub: "L'élégance comme attitude",
      p1: "J'ai toujours pensé que la façon dont on se présente fait partie du respect qu'on se porte. Mon style : l'élégance douce — couleurs d'été, lignes nettes, perles et or, et des pièces choisies avec intention.",
      pillarsTitle: "Mes piliers de style",
      pillars: [
        { t: "Tailoring doux", d: "Un blazer bien coupé dans une teinte d'été peut porter toute une semaine." },
        { t: "Modeste & soignée", d: "Couverte, réfléchie, jamais ennuyeuse." },
        { t: "Perles & or", d: "Les bijoux sont la ponctuation d'une tenue." },
        { t: "Local & luxe", d: "Le wax et les ateliers dakarois à côté de pièces intemporelles." },
      ],
      moodTitle: "Petits luxes",
      moods: [
        { label: "parfum signature", icon: "perfume" },
        { label: "le sac structuré", icon: "bag" },
        { label: "des perles, toujours", icon: "pearls" },
        { label: "un peu d'éclat", icon: "diamond" },
        { label: "fleurs fraîches", icon: "flower" },
        { label: "souvenirs de mer", icon: "shell" },
      ],
      note: "obsession du moment : détails perlés & mauve partout",
    },
    footer: { rights: "Zahra — tous droits réservés", say: "écris-moi :", back: "Retour à l'accueil" },
  },
};

/* --------------------------- small pieces -------------------------- */

const Note = ({ children, color = C.mauve, size = 20, style = {} }) => (
  <span style={{ fontFamily: "'Caveat', cursive", fontWeight: 600, color, fontSize: size, ...style }}>
    {children}
  </span>
);

const Eyebrow = ({ children, color = C.pink }) => (
  <div style={{ fontFamily: "'Karla', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: "0.18em", textTransform: "uppercase", color, marginBottom: 10, display: "flex", alignItems: "center", gap: 10 }}>
    {children} <Wave width={70} color={color} />
  </div>
);

const PageHead = ({ eyebrow, eyebrowColor, title, note, icon }) => (
  <div style={{ marginBottom: 34, position: "relative" }}>
    <Eyebrow color={eyebrowColor}>{eyebrow}</Eyebrow>
    <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
      <h1 style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: "clamp(34px, 5vw, 52px)", color: C.ink, margin: 0, lineHeight: 1.08 }}>
        {title}
      </h1>
      {icon}
    </div>
    {note && <div style={{ marginTop: 10 }}><Note>~ {note}</Note></div>}
  </div>
);

const Card = ({ children, accent = C.yellow, rotate = 0, style = {}, onClick, className }) => (
  <div
    onClick={onClick}
    className={className}
    style={{
      position: "relative", background: "#fff", border: `1px solid ${C.line}`,
      borderTop: `4px solid ${accent}`, borderRadius: 16, padding: "24px 24px",
      boxShadow: "0 3px 14px rgba(58,51,80,0.07)", transform: `rotate(${rotate}deg)`,
      cursor: onClick ? "pointer" : "default", transition: "transform .18s ease, box-shadow .18s ease",
      ...style,
    }}
  >
    {children}
  </div>
);

const Polaroid = ({ visual, caption, gradient, rotate = 0 }) => (
  <div
    className="polaroid"
    style={{
      background: "#fff", padding: "10px 10px 14px", borderRadius: 6,
      boxShadow: "0 4px 14px rgba(58,51,80,0.13)", transform: `rotate(${rotate}deg)`,
      transition: "transform .18s ease", width: "100%",
    }}
  >
    <div style={{ aspectRatio: "1/1", borderRadius: 4, background: gradient, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {visual}
    </div>
    <div style={{ textAlign: "center", marginTop: 8 }}>
      <Note color={C.ink} size={18}>{caption}</Note>
    </div>
  </div>
);

/* ------------------------------ pages ------------------------------ */

function HomePage({ t, go }) {
  const accents = [C.yellow, C.pink, C.mauve, C.blue, C.pink, C.mauve];
  const icons = [
    <Sun size={34} key="s" />, <Daisy size={34} key="d" />, <BookStack size={34} key="b" />,
    <BookStack size={34} key="b2" />, <Butterfly size={34} key="bf" />, <Perfume size={34} key="p" />,
  ];
  const cardIcons = [
    <Hibiscus size={36} petal={C.yellow} />, <Sun size={36} />, <Diamond size={34} />,
    <BookStack size={36} />, <Butterfly size={34} />, <Perfume size={36} />,
  ];
  return (
    <div>
      {/* hero with floating garden */}
      <div style={{ textAlign: "center", padding: "44px 0 44px", position: "relative" }}>
        <div className="float slow" style={{ position: "absolute", top: 8, left: "6%" }}><Daisy size={52} /></div>
        <div className="float" style={{ position: "absolute", top: 60, right: "7%" }}><Shell size={50} color={C.pink} /></div>
        <div className="float slow" style={{ position: "absolute", bottom: 30, left: "12%" }}><Butterfly size={44} /></div>
        <div className="float" style={{ position: "absolute", top: 0, right: "22%" }}><Sun size={46} /></div>
        <div className="float slow" style={{ position: "absolute", bottom: 6, right: "14%" }}><Hibiscus size={46} /></div>
        <div className="float" style={{ position: "absolute", top: 90, left: "20%" }}><Pearl size={16} /></div>

        <Note size={24} color={C.pink}>{t.home.hello}</Note>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: "clamp(46px, 8vw, 86px)", color: C.ink, margin: "10px 0 6px", lineHeight: 1.02 }}>
          {t.home.name}
        </h1>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, margin: "6px 0 16px" }}>
          <Wave color={C.yellow} /><Wave color={C.pink} /><Wave color={C.blue} />
        </div>
        <p style={{ maxWidth: 640, margin: "0 auto", fontSize: 18, lineHeight: 1.65, color: C.inkSoft }}>
          {t.home.tagline}
        </p>
        <div style={{ marginTop: 18, display: "inline-flex", alignItems: "center", gap: 8, background: C.blueSoft, color: C.blue, borderRadius: 999, padding: "7px 16px", fontWeight: 700, fontSize: 13, letterSpacing: "0.06em" }}>
          📍 {t.home.based}
        </div>
      </div>

      <PearlString />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 24 }}>
        {t.home.cards.map((c, i) => (
          <Card key={c.key} accent={accents[i]} rotate={i % 2 === 0 ? -0.7 : 0.7} onClick={() => go(c.key)} className="hovercard">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <Note color={C.pink} size={19}>{c.note}</Note>
              <div style={{ marginTop: -4 }}>{cardIcons[i]}</div>
            </div>
            <h3 style={{ fontFamily: "'Fraunces', serif", fontWeight: 600, fontSize: 24, color: C.ink, margin: "4px 0 8px" }}>{c.title}</h3>
            <p style={{ color: C.inkSoft, fontSize: 15, lineHeight: 1.6, margin: 0 }}>{c.text}</p>
            <div style={{ marginTop: 14, color: accents[i], fontWeight: 700, fontSize: 15 }}>→</div>
          </Card>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 46 }}>
        <Note color={C.blue}>{t.home.footerNote}</Note>
      </div>
    </div>
  );
}

function AboutPage({ t }) {
  const a = t.about;
  return (
    <div>
      <PageHead eyebrow="01 · portrait" eyebrowColor={C.pink} title={a.title} note={a.sub} icon={<Daisy size={44} />} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 26 }}>
        <div>
          <p style={{ fontSize: 17, lineHeight: 1.75, color: C.ink }}>{a.p1}</p>
          <p style={{ fontSize: 17, lineHeight: 1.75, color: C.inkSoft }}>{a.p2}</p>
          <div style={{ marginTop: 18 }}><Note color={C.pink}>~ {a.note}</Note></div>
        </div>
        <Card accent={C.mauve} rotate={0.7}>
          <div style={{ position: "absolute", top: -18, right: 14 }}><Butterfly size={40} /></div>
          <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 22, margin: "0 0 14px", color: C.ink }}>{a.factsTitle}</h3>
          {a.facts.map(([e, f], i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "baseline", padding: "7px 0", borderBottom: i < a.facts.length - 1 ? `1px dashed ${C.line}` : "none", fontSize: 15, color: C.ink }}>
              <span>{e}</span><span>{f}</span>
            </div>
          ))}
        </Card>
      </div>

      <PearlString n={7} />
      <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, margin: "0 0 18px", color: C.ink }}>{a.hobbiesTitle}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20 }}>
        {a.hobbies.map((h, i) => (
          <Card key={i} accent={[C.blue, C.pink, C.mauve, C.yellow][i]} rotate={i % 2 ? 0.5 : -0.5} className="hovercard">
            <div style={{ marginBottom: 8 }}>{[<BookStack size={34} />, <Butterfly size={32} />, <Handbag size={34} />, <Sun size={32} />][i]}</div>
            <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: 19, margin: "0 0 6px", color: C.ink }}>{h.t}</h4>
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
      <PageHead eyebrow="02 · mon premier amour" eyebrowColor={C.blue} title={f.title} note={f.sub} icon={<Diamond size={44} />} />
      <div style={{ maxWidth: 720 }}>
        <p style={{ fontSize: 17, lineHeight: 1.75, color: C.ink }}>{f.p1}</p>
        <p style={{ fontSize: 17, lineHeight: 1.75, color: C.inkSoft }}>{f.p2}</p>
      </div>

      <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, margin: "36px 0 18px", color: C.ink }}>{f.areasTitle}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 22 }}>
        {f.areas.map((a, i) => (
          <Card key={i} accent={[C.yellow, C.blue, C.mauve, C.pink][i]} rotate={i % 2 ? 0.5 : -0.5} className="hovercard">
            <div style={{ width: 42, height: 42, borderRadius: 12, background: [C.yellowSoft, C.blueSoft, C.mauveSoft, C.pinkSoft][i], display: "flex", alignItems: "center", justifyContent: "center", fontSize: 19, marginBottom: 10 }}>
              {["📈", "🏛️", "🧮", "🤝"][i]}
            </div>
            <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: 19, margin: "0 0 6px", color: C.ink }}>{a.t}</h4>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: C.inkSoft }}>{a.d}</p>
          </Card>
        ))}
      </div>

      <Card accent={C.yellow} style={{ marginTop: 40, background: `linear-gradient(120deg, ${C.yellowSoft}, #fff 60%)` }}>
        <div style={{ position: "absolute", top: -20, right: 18 }}><Sun size={44} /></div>
        <Note color={C.blue} size={22}>{f.nowTitle}</Note>
        <p style={{ margin: "8px 0 0", fontSize: 16, lineHeight: 1.7, color: C.ink, maxWidth: 720 }}>{f.now}</p>
      </Card>
      <div style={{ marginTop: 18 }}><Note color={C.mauve}>~ {f.note}</Note></div>
    </div>
  );
}

function PortfolioPage({ t }) {
  const p = t.portfolio;
  const accents = [C.blue, C.yellow, C.mauve, C.pink, C.blue, C.yellow];
  return (
    <div>
      <PageHead eyebrow="03 · le côté sérieux" eyebrowColor={C.mauve} title={p.title} note={p.sub} icon={<BookStack size={46} />} />
      <p style={{ maxWidth: 680, fontSize: 17, lineHeight: 1.7, color: C.inkSoft }}>{p.intro}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 22, marginTop: 26 }}>
        {p.items.map((it, i) => (
          <Card key={i} accent={accents[i]} rotate={i % 2 ? 0.5 : -0.5} className="hovercard">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: accents[i] }}>{it.tag}</span>
              <span style={{ fontSize: 11.5, fontWeight: 700, background: C.mauveSoft, color: C.mauve, borderRadius: 999, padding: "3px 10px" }}>{it.badge}</span>
            </div>
            <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: 20, margin: "0 0 8px", color: C.ink }}>{it.t}</h4>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: C.inkSoft }}>{it.d}</p>
          </Card>
        ))}
      </div>
      <div style={{ marginTop: 22 }}><Note color={C.pink}>~ {p.note}</Note></div>
    </div>
  );
}

function BooksPage({ t }) {
  const b = t.books;
  const spineColors = [C.blue, C.yellow, C.pink, C.mauve, "#6E8B5E", C.ink];
  return (
    <div>
      <PageHead eyebrow="04 · pages soulignées" eyebrowColor={C.yellow} title={b.title} note={b.sub} icon={<BookStack size={48} />} />
      <p style={{ maxWidth: 680, fontSize: 17, lineHeight: 1.7, color: C.inkSoft }}>{b.intro}</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24, marginTop: 28 }}>
        {b.shelves.map((s, si) => (
          <Card key={si} accent={[C.yellow, C.pink, C.blue][si]} rotate={si % 2 ? 0.5 : -0.5}>
            <div style={{ position: "absolute", top: -16, right: 16 }}>{[<Sun size={36} />, <Hibiscus size={36} />, <Butterfly size={34} />][si]}</div>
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
        <div style={{ background: C.yellowSoft, border: `1px solid ${C.line}`, borderRadius: 999, padding: "8px 18px", display: "inline-flex", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 16 }}>🔖</span>
          <Note color={C.ink} size={19}>{b.readingLabel} — Business Analysis & Valuation</Note>
        </div>
        <Note color={C.blue}>{b.note}</Note>
      </div>
    </div>
  );
}

function MediaPage({ t }) {
  const m = t.media;
  const grads = [
    `linear-gradient(135deg, ${C.yellowSoft}, ${C.yellow})`,
    `linear-gradient(135deg, ${C.blueSoft}, ${C.blue})`,
    `linear-gradient(135deg, ${C.pinkSoft}, ${C.pink})`,
    `linear-gradient(135deg, ${C.mauveSoft}, ${C.mauve})`,
    `linear-gradient(135deg, #E4F2EA, #6FB79A)`,
    `linear-gradient(135deg, ${C.blueSoft}, ${C.mauve})`,
  ];
  const visuals = [
    <Sun size={52} />, <Daisy size={52} petal="#fff" heart={C.yellow} />, <Handbag size={52} />,
    <BookStack size={52} />, <Shell size={52} color="#fff" />, <Butterfly size={50} a="#fff" b={C.pinkSoft} />,
  ];
  return (
    <div>
      <PageHead eyebrow="05 · souvenirs" eyebrowColor={C.pink} title={m.title} note={m.sub} icon={<Butterfly size={44} />} />
      <p style={{ maxWidth: 680, fontSize: 17, lineHeight: 1.7, color: C.inkSoft }}>{m.intro}</p>

      <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, margin: "32px 0 18px", color: C.ink }}>{m.videosTitle}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 22 }}>
        {m.videos.map((v, i) => (
          <Card key={i} accent={[C.yellow, C.blue, C.pink][i]} rotate={i % 2 ? 0.5 : -0.5} className="hovercard" style={{ padding: 14 }}>
            <div style={{ aspectRatio: "16/9", borderRadius: 10, background: grads[i], position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 52, height: 52, borderRadius: "50%", background: "rgba(255,255,255,0.94)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, color: C.ink, boxShadow: "0 2px 8px rgba(58,51,80,0.2)" }}>▶</div>
              <div style={{ position: "absolute", bottom: 8, right: 10, opacity: 0.9 }}>{[<Shell size={28} color="#fff" />, <Daisy size={28} petal="#fff" />, <Pearl size={16} />][i]}</div>
            </div>
            <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: 17.5, margin: "12px 4px 4px", color: C.ink }}>{v.t}</h4>
            <p style={{ margin: "0 4px", fontSize: 14, lineHeight: 1.55, color: C.inkSoft }}>{v.d}</p>
          </Card>
        ))}
      </div>

      <PearlString n={7} />
      <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, margin: "0 0 20px", color: C.ink }}>{m.photosTitle}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 22 }}>
        {m.photoCaptions.map((c, i) => (
          <Polaroid key={i} visual={visuals[i]} caption={c} gradient={grads[i]} rotate={[-3, 2, -1.5, 2.5, -2, 1.5][i]} />
        ))}
      </div>
      <div style={{ marginTop: 22 }}><Note color={C.pink}>~ {m.note}</Note></div>
    </div>
  );
}

function FashionPage({ t }) {
  const f = t.fashion;
  const iconMap = {
    perfume: <Perfume size={56} />,
    bag: <Handbag size={56} />,
    pearls: (
      <div style={{ display: "flex", gap: 5 }}>
        {[10, 13, 16, 13, 10].map((s, i) => <Pearl key={i} size={s} />)}
      </div>
    ),
    diamond: <Diamond size={52} />,
    flower: <Hibiscus size={54} petal={C.pink} />,
    shell: <Shell size={54} color={C.blue} />,
  };
  const moodBgs = [C.mauveSoft, C.yellowSoft, C.pinkSoft, C.blueSoft, C.yellowSoft, C.pinkSoft];
  return (
    <div>
      <PageHead eyebrow="06 · ma passion" eyebrowColor={C.mauve} title={f.title} note={f.sub} icon={<Perfume size={46} />} />
      <p style={{ maxWidth: 700, fontSize: 17, lineHeight: 1.75, color: C.ink }}>{f.p1}</p>

      <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, margin: "34px 0 18px", color: C.ink }}>{f.pillarsTitle}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 20 }}>
        {f.pillars.map((p, i) => (
          <Card key={i} accent={[C.mauve, C.pink, C.yellow, C.blue][i]} rotate={i % 2 ? 0.5 : -0.5} className="hovercard">
            <div style={{ marginBottom: 8 }}>{[<Handbag size={36} />, <Daisy size={34} />, <Pearl size={22} />, <Shell size={34} color={C.yellow} />][i]}</div>
            <h4 style={{ fontFamily: "'Fraunces', serif", fontSize: 19, margin: "0 0 6px", color: C.ink }}>{p.t}</h4>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.6, color: C.inkSoft }}>{p.d}</p>
          </Card>
        ))}
      </div>

      <PearlString n={7} />
      <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 26, margin: "0 0 20px", color: C.ink }}>{f.moodTitle}</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 20 }}>
        {f.moods.map((mo, i) => (
          <div key={i} className="polaroid" style={{ background: "#fff", padding: "8px 8px 12px", borderRadius: 6, boxShadow: "0 4px 14px rgba(58,51,80,0.12)", transform: `rotate(${[-2.5, 2, -1.5, 2.5, -2, 1.5][i]}deg)`, transition: "transform .18s ease" }}>
            <div style={{ aspectRatio: "4/5", borderRadius: 4, background: moodBgs[i], display: "flex", alignItems: "center", justifyContent: "center" }}>
              {iconMap[mo.icon]}
            </div>
            <div style={{ textAlign: "center", marginTop: 6 }}><Note color={C.ink} size={17}>{mo.label}</Note></div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 24 }}><Note color={C.pink}>~ {f.note}</Note></div>
    </div>
  );
}

/* ------------------------------- app ------------------------------- */

export default function ZahraSite() {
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
    <div style={{ minHeight: "100vh", background: `linear-gradient(180deg, ${C.white} 0%, ${C.cloud} 100%)`, fontFamily: "'Karla', sans-serif", color: C.ink }}>
      <style>{`
        ${FONTS}
        * { box-sizing: border-box; }
        .hovercard:hover { transform: translateY(-4px) rotate(0deg) !important; box-shadow: 0 12px 28px rgba(58,51,80,0.14) !important; }
        .polaroid:hover { transform: rotate(0deg) scale(1.03) !important; }
        .navbtn { background: none; border: none; cursor: pointer; font-family: 'Karla', sans-serif; font-weight: 600; font-size: 14px; color: ${C.inkSoft}; padding: 7px 12px; border-radius: 999px; transition: all .15s ease; }
        .navbtn:hover { color: ${C.ink}; background: ${C.mauveSoft}; }
        .navbtn.active { background: ${C.ink}; color: #fff; }
        .navbtn:focus-visible, .langbtn:focus-visible { outline: 2px solid ${C.blue}; outline-offset: 2px; }
        .langbtn { background: none; border: 1px solid ${C.line}; cursor: pointer; font-family: 'Karla', sans-serif; font-weight: 700; font-size: 12.5px; padding: 6px 12px; border-radius: 999px; color: ${C.inkSoft}; transition: all .15s ease; }
        .langbtn.active { background: ${C.pink}; border-color: ${C.pink}; color: #fff; }
        .float { animation: floaty 5s ease-in-out infinite; }
        .float.slow { animation-duration: 7s; }
        @keyframes floaty { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-10px) rotate(3deg); } }
        main { animation: fadein .35s ease; }
        @keyframes fadein { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { * { transition: none !important; animation: none !important; scroll-behavior: auto !important; } }
        @media (max-width: 640px) { .float { display: none; } }
      `}</style>

      {/* header */}
      <header style={{ position: "sticky", top: 0, zIndex: 20, background: "rgba(255,253,250,0.92)", backdropFilter: "blur(8px)", borderBottom: `1px solid ${C.line}` }}>
        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "13px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <button onClick={() => go("home")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, display: "flex", alignItems: "center", gap: 8 }} aria-label={t.footer.back}>
            <Daisy size={26} />
            <span style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: 22, color: C.ink }}>Zahra</span>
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
      <main key={page + lang} style={{ maxWidth: 1080, margin: "0 auto", padding: "42px 20px 64px" }}>
        {pages[page]}
      </main>

      {/* footer */}
      <footer style={{ borderTop: `1px solid ${C.line}`, background: "#fff" }}>
        <div style={{ maxWidth: 1080, margin: "0 auto", padding: "24px 20px", display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Shell size={22} color={C.pink} />
            <span style={{ fontSize: 13.5, color: C.inkSoft }}>© 2026 · {t.footer.rights}</span>
          </div>
          <span style={{ fontSize: 13.5, color: C.inkSoft }}>
            {t.footer.say} <Note color={C.mauve} size={19}>@zahra</Note> · ✉️ 📸 💼
          </span>
        </div>
      </footer>
    </div>
  );
}
