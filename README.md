# Albert Speech-to-text

Interface web pour [Albert API — Transcription audio](https://guides.ia.numerique.gouv.fr/albert-api/guides/audio-transcription).

Architecture détaillée et stack technique : [ARCHITECTURE.md](./ARCHITECTURE.md).

## Fonctionnalités

- Glisser-déposer de fichiers **MP3** / **WAV**
- Compression automatique côté navigateur si le fichier dépasse **20 Mo** (mono 16 kHz MP3)
- Téléchargement de l’audio (compressé le cas échéant)
- Import d’un **dossier** ou de plusieurs fichiers, liste déroulante, correction fichier par fichier, transcription du lot
- Revue alignée audio ↔ texte avec édition complète des segments (temps, texte, locuteur, découpe / fusion)
- Enregistrement micro (converti en WAV côté navigateur)
- Import de projet existant (titre + SRT ± média)
- Choix du modèle ASR, de la langue et du format (`json`, `text`, `verbose_json`, `diarized_json`, `srt`, `vtt`)
- Prompt et température optionnels
- Copie / téléchargement du résultat

## En ligne

- [GitHub Pages](https://xiaoouwang.github.io/albert-speech2text/)
- [Huma-Num GitLab Pages](https://mshs-sud-est.gitpages.huma-num.fr/albert-speech2text/)
- Dépôt GitLab : [mshs-sud-est/albert-speech2text](https://gitlab.huma-num.fr/mshs-sud-est/albert-speech2text)

Les deux sites statiques appellent la même API hébergée sur une VM EOSC EU Node (`VITE_API_BASE` dans `.env.production`).

## Architecture

```
Navigateur (Pages)
        │  HTTPS
        ▼
   API EOSC (Express)
        │  HTTPS
        ▼
   Albert API (DINUM)
```

En local, Vite proxy `/api` vers Express (`localhost:3001`). En production, le frontend utilise uniquement l’URL publique de l’API EOSC.

## Démarrage

```bash
cp .env.example .env
# ALBERT_API_KEY=...
npm install
npm run dev
```

Ouvrez [http://localhost:5173](http://localhost:5173).  
La clé peut aussi être collée dans l’interface (stockée dans `localStorage`).

## Déploiement

- **GitHub Pages** : push sur `main` → workflow `.github/workflows/deploy-pages.yml` (`base: /albert-speech2text/`).
- **GitLab Pages (Huma-Num)** : push sur `main` → `.gitlab-ci.yml` avec `VITE_BASE=/albert-speech2text/`.

```bash
git push origin main
git push gitlab main
```
