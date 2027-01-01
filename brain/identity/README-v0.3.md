# VoxiIdentity v0.3 - geïsoleerde contextadapter
Auteur: Melvin Sordam

## Bestanden
- `context-adapter.js`: alleen-lezen adapter voor `VoxiIdentity.load()`.
- `context-test.html`: 9 onafhankelijke browsercontroles met een nep-profiel.

Upload beide bestanden naar `brain/identity/`. Laat `profile.js`, `onboarding.html`, `identity-test.html` en `index.html` ongemoeid.

Test: `https://donvoxi.github.io/VoxiOS/brain/identity/context-test.html`
Verwacht: 9 geslaagd, 0 mislukt (nog niet in browser bevestigd).

De adapter leest uitsluitend naam, taal, interesses en stijl. Leeftijd wordt bewust niet doorgegeven. Geen opslag, geen netwerk, geen wijzigingen aan geheugen. Geen automatische VoxiMind-integratie.

Commit: `Add isolated VoxiIdentity v0.3 context adapter and tests`
