# Portfolio Experience — fase 2-prototype

Dit prototype staat bewust in een submap van de aparte worktree. De bestaande statische portfoliosite in de repositoryroot wordt niet vervangen of gepubliceerd.

## Lokaal uitvoeren

```bash
npm ci
npm run dev
```

`npm run build` maakt een statische export in `out/`. Daarnaast zijn `npm run lint`, `npm run typecheck` en `npm test` beschikbaar.

## Huidige scope

- Een fullscreen WebGL 2-scène met een zelf opgebouwd, merkloos laptopmodel.
- Behuizing, moederbord/processor, batterij, koeling, toetsenbord en scherm zijn afzonderlijke onderdelen. Scrollen monteert ze; omhoog scrollen draait dezelfde tijdlijn terug.
- Na de montage opent de laptop, licht het scherm met "Calvin Baas / Software Developer" op en beweegt de camera naar het scherm. Ook deze fasen zijn door omhoog scrollen omkeerbaar.
- Symmetrische betonnen ruimte met koelwitte lichtstroken en een gedempte vloerreflectie. De aangeleverde referentiefoto is alleen als ontwerpreferentie gebruikt.
- HTML-navigatie met directe ankers, een oversla-link, reduced-motion-gedrag en HTML/CSS-fallbacks wanneer WebGL 2 ontbreekt of een scène faalt.
- Een compacte About-sectie en Selected Work met Container Loader als eerste uitgelichte project.
- Een afzonderlijk geladen 3D-container met ribben, hoekprofielen, deuren en sluitstangen. Een heftruck brengt een pallet naar de container; de camera draait van de deuropening naar de zijkant tijdens normale browserscroll.
- Selected Work toont alleen de laadanimatie en daarna de projectnaam. De uitgebreide projectinformatie hoort later op een aparte projectenpagina.

De cameradoorgang eindigt met een fade naar de About-sectie. Skills en Contact zijn nog tijdelijke landingspunten. Authentieke applicatiescreenshots ontbreken nog: Container Loader vereist volgens de lokale handleiding een database en kan automatisch migraties uitvoeren, dus voor dit prototype is de broncode uitsluitend gelezen. De scènes zijn procedureel gemodelleerd en gebruiken geen externe 3D-assets. De schermtekst wordt lokaal op een canvas getekend.

## Belangrijkste bestanden

- `components/LaptopScene.tsx`: laptop, omgeving en camera.
- `components/assembly.ts`: centrale scrollsegmenten en interpolatie.
- `components/IntroStage.tsx`: browserscroll, zichtbaarheid en fallback.
- `components/FeaturedContainer.tsx`: zichtbaarheid, scrollpositie en fallback van de projectvisualisatie.
- `components/ContainerScene.tsx`: 3D-container en belichting.
- `lib/projects.ts`: gescheiden, geverifieerde projecttekst.
- `app/page.tsx`: HTML-navigatie, About en Selected Work.
