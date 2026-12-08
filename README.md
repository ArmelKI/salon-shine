# Salon Shine · Démo de réservation

Salon Shine est une vitrine de salon fictif issue d’un prototype Lovable. Cette branche isole la réservation publique. On y choisit une prestation, un jour et une heure, puis on peut modifier ou confirmer le créneau dans le navigateur. Les services, les tarifs et les horaires sont fictifs.

[Ouvrir la démonstration](https://armelki.github.io/Mon_Portfolio/salon-shine/#/rdv)

## Rejouer le cas du tressage

1. Choisir **Tressage Box Braids**, une prestation de quatre heures.
2. Sélectionner un dimanche. Le dernier départ est 14 h, puisque le salon ferme à 18 h.
3. Confirmer le créneau, puis modifier le jour. Un lundi, le tressage peut commencer à 16 h et se terminer à 20 h.

La confirmation vit dans l’état de l’onglet. La recette ne demande aucun compte ni numéro de téléphone. Les heures illustrent le calcul de durée et de fermeture pour des journées types.

## Lancer le projet

La recette utilise Node.js 20 et npm. Exécuter les commandes depuis la branche `codex/demo-salon-portfolio`.

```sh
npm ci
npm run dev
```

Ouvrir la route `/#/rdv` sur l’adresse locale affichée par Vite.

```sh
npm test
npx tsc --noEmit -p tsconfig.app.json
npm run build -- --base /Mon_Portfolio/salon-shine/
```

`src/lib/booking-schedule.ts` calcule les débuts proposés et l’heure de fin. `src/lib/seed-data.ts` définit le salon et les prestations de démonstration. `src/pages/RdvPage.tsx` gère les étapes et la confirmation locale. Les tests couvrent la fermeture exacte et l’effet du jour et de la durée.
