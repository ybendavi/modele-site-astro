#!/usr/bin/env bash
# Met le site en ligne sur le serveur : construit dist/ puis le copie par rsync (SSH).
#
#   DEPLOY_TARGET=utilisateur@serveur:/srv/exemple.fr/ npm run deploy
#
# Rien n'est envoyé sans DEPLOY_TARGET. Ajouter DRY_RUN=1 pour voir ce qui serait copié sans rien toucher.
# Attention : les fichiers du dossier distant qui ne sont plus dans dist/ sont supprimés.
set -euo pipefail

if [ -z "${DEPLOY_TARGET:-}" ]; then
  echo "DEPLOY_TARGET manque. Exemple : DEPLOY_TARGET=utilisateur@serveur:/srv/exemple.fr/ npm run deploy" >&2
  exit 1
fi
case "$DEPLOY_TARGET" in
  *:/*/) ;;
  *)
    echo "DEPLOY_TARGET doit avoir la forme utilisateur@serveur:/dossier/ (avec le / final)." >&2
    exit 1
    ;;
esac

cd "$(dirname "$0")/.."
npm run build

if grep -q "à compléter" dist/mentions-legales/index.html; then
  echo "Les mentions légales contiennent encore des champs « à compléter » (src/config.ts). Mise en ligne annulée." >&2
  exit 1
fi

OPTIONS=(-az --delete --human-readable --itemize-changes)
if [ -n "${DRY_RUN:-}" ]; then
  OPTIONS+=(--dry-run)
fi
rsync "${OPTIONS[@]}" dist/ "$DEPLOY_TARGET"
echo "Site copié vers $DEPLOY_TARGET"
