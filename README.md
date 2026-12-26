# Calculateur de points pour Flip 7

Compte les points et tient le classement d'une partie du jeu de cartes Flip 7, sur un seul téléphone pour toute la table.
Projet personnel, sans lien avec l'éditeur du jeu.

```bash
bun install
bun run dev        # http://localhost:3000
bun run dev:lan    # accessible aussi depuis un téléphone du même Wi-Fi
bun test
bun run check      # types
bun run build && bun run start
```

- `src/game/` : règles, partie, sauvegarde. Aucune dépendance à React hors `store.ts`.
- `src/components/`, `src/routes/` : interface (TanStack Start, Tailwind).

Chaque push sur `main` dont la CI passe publie `ghcr.io/wiibleyde/flip7-score:latest`,
servie sur https://flip7.wiibleyde.dev.

La partie est enregistrée dans le `localStorage` du navigateur. Pour un suivi à plusieurs
téléphones, remplacer `storage.ts` et `store.ts` par des server functions.