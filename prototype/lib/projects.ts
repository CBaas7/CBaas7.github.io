export type ProjectDetail = { label: string; text: string };
export type FeaturedProject = {
  title: string;
  summary: string;
  technologies: readonly string[];
  status: string;
  caseIntro: string;
  details: readonly ProjectDetail[];
};

export const containerLoader: FeaturedProject = {
  title: "Container Loader",
  summary: "Een zelfstandig ontwikkeld platform dat containerbelading helpt plannen, berekenen en visualiseren. Het project komt voort uit een praktisch probleem in de logistiek.",
  technologies: ["Go", "MySQL", "Docker", "JavaScript", "2D / 3D"],
  status: "Werkende plannerworkflow · interne pilotkandidaat · verdere ontwikkeling",
  caseIntro: "Container Loader onderzoekt hoe een visueel laadplan de stap tussen planning en uitvoering duidelijker kan maken. De huidige applicatie ondersteunt de kernworkflow; het volledige SaaS-platform is nog in ontwikkeling.",
  details: [
    { label: "Het probleem", text: "Bij containerbelading moet vooraf duidelijk worden hoe goederen geplaatst kunnen worden. In de praktijk kunnen planning en uitvoering uiteenlopen; een gedeeld visueel laadplan helpt die keuzes inzichtelijk te maken." },
    { label: "De oplossing", text: "De ontwikkelde gebruikersflow loopt van project en containerkeuze via items en berekening naar resultaat, 2D/3D-weergave en rapport. De 3D-weergave toont de berekende plaatsing." },
    { label: "Technische opbouw", text: "Een Go-backend verzorgt API en berekenlogica. MySQL slaat projectgegevens op. De huidige frontend gebruikt HTML, CSS en vanilla JavaScript; Docker ondersteunt de lokale ontwikkelomgeving." },
    { label: "Mijn bijdrage", text: "Ik ontwikkel dit project zelfstandig en werk zowel aan de applicatieflow als aan de technische onderdelen erachter. De combinatie van backend, database en visualisatie is voor mij een belangrijke leerschool." },
    { label: "Status en volgende stappen", text: "Ik heb de planner lokaal getest met testgegevens. Een interne pilot is een mogelijke volgende stap. Platformbeheer en facturatie zijn nog in ontwikkeling." },
  ],
};

export const projects = [
  { ...containerLoader, slug:"container-loader", category:"Apps", image:"",
    title:"Container Loader", summary:"In de haven laadde ik zelf containers. Nu bouw ik software waarmee je vooraf kunt berekenen en zien hoe de lading past." },
  { slug:"quiz", title:"Code & Quizz", category:"Websites", image:"quiz", technologies:["HTML","CSS","JavaScript"],
    summary:"Een programmeerquiz waarin je na elke keuze ziet of je antwoord klopt.",
    details:[
      {label:"De vraag",text:"Hoe kunnen studenten samen met een korte quiz hun kennis van HTML, CSS en JavaScript oefenen?"},
      {label:"Samen bouwen",text:"We gaven elke vraag dezelfde structuur met vier antwoordopties. JavaScript controleert de keuze en houdt de score bij. Met Next gaat de speler door."},
      {label:"Testen en leren",text:"We testten de antwoorden per vraag. Zo leerde ik hoe een klik de feedback én de score verandert. Ik zou graag uitleg per antwoord en verschillende niveaus toevoegen."}
    ] },
  { slug:"portfolio", title:"Portfolio", category:"Websites", image:"portfolio", technologies:["HTML","CSS","Bootstrap","JavaScript"],
    summary:"De eerste versie van mijn portfolio. Hier begon mijn zoektocht naar een herkenbare stijl op elk scherm.",
    details:[
      {label:"De vraag",text:"Hoe vindt een stagebegeleider snel mijn werk en contactgegevens, ook op een telefoon?"},
      {label:"Eén ontwerp",text:"Ik bracht de navigatie, kleuren en typografie samen in herbruikbare stijlen. Op smalle schermen schuiven tekst en afbeeldingen onder elkaar."},
      {label:"Van pagina naar scène",text:"In deze nieuwe versie bouw ik verder met TypeScript, Next.js en React Three Fiber. De scrollpositie bepaalt hoe ver de laptop in elkaar zit. Terugscrollen keert die beweging om."}
    ] },
  { slug:"damspel", title:"Damspel", category:"Games", image:"dam", technologies:["HTML","CSS","JavaScript"],
    summary:"Twee spelers, één digitaal bord. De uitdaging zit in het herkennen van geldige zetten.",
    details:[
      {label:"Van bord naar data",text:"JavaScript bouwt het speelbord op. Ik houd per steen de kleur, positie en status bij en registreer wie aan zet is."},
      {label:"De spelregels",text:"Na een selectie controleert het spel welke diagonale velden beschikbaar zijn en of er een tegenstander tussen staat die je kunt slaan."},
      {label:"Wat ik leerde",text:"Een spelregel wordt overzichtelijker als ik hem opdeel in kleine controles. Vooral aan de rand van het bord moest ik uitzonderingen apart testen."}
    ] }
];
