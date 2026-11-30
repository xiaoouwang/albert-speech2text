# Architecture & tech stack

Detailed description of how **Albert Speech-to-text** is built, deployed, and how data moves through the system. For a short product overview and quick start, see [README.md](./README.md).

---

## 1. Purpose

Albert Speech-to-text is a browser application that sends audio (MP3/WAV, or microphone recordings converted to WAV) to the French public **Albert API** ([audio transcription guide](https://guides.ia.numerique.gouv.fr/albert-api/guides/audio-transcription)) for speech-to-text. The UI also supports:

- client-side compression when files exceed Albert’s size limit;
- batch jobs and segment editing (SRT/VTT-style timelines);
- importing an existing project (title + SRT ± optional media) without re-transcribing.

The design goal for production is simple: **static frontends on academic Pages hosts**, and a **single API proxy on an EOSC EU Node VM**, so uploaded audio only leaves the user’s browser toward that VM and then Albert—not toward the static hosting platforms.

---

## 2. High-level architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         User’s browser                                  │
│  React SPA (Vite build)                                                 │
│  • file / folder pick, mic, SRT import                                  │
│  • optional MP3 compression (Web Audio + lamejs)                        │
│  • multipart upload via fetch                                           │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │ HTTPS
                                │ POST /api/transcribe  (audio)
                                │ GET  /api/models
                                │ GET  /api/health
                                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    EOSC EU Node VM (Ubuntu)                             │
│                                                                         │
│   Caddy (public :443 / :80)                                             │
│     • TLS (Let’s Encrypt)                                               │
│     • reverse_proxy → 127.0.0.1:3001                                    │
│     • CORS headers for browser Origins (GitHub / GitLab Pages)          │
│                                                                         │
│   Express (albert-api systemd) — binds 127.0.0.1 only in production     │
│     • multer (in-memory upload, max 20 MB, mp3/wav)                     │
│     • OpenAI-compatible client → Albert                                 │
│     • optional server-side ALBERT_API_KEY                               │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │ HTTPS
                                │ OpenAI-compatible REST
                                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│              Albert API (DINUM / Etalab)                                │
│              https://albert.api.etalab.gouv.fr/v1                       │
│              Whisper-class ASR models                                   │
└─────────────────────────────────────────────────────────────────────────┘
```

### Where the static app is hosted (no audio processing)

| Surface | Role |
| --- | --- |
| [GitHub Pages](https://xiaoouwang.github.io/albert-speech2text/) | Serves HTML/JS/CSS only |
| [Huma-Num GitLab Pages](https://mshs-sud-est.gitpages.huma-num.fr/albert-speech2text/) | Same SPA, separate CI build (`VITE_BASE` / site URL) |

Neither Pages platform receives the audio file. The browser talks **directly** to the EOSC API URL configured as `VITE_API_BASE` at build time (see `.env.production`).

### What touches the audio

1. **Browser → EOSC VM** — `multipart/form-data` upload to `/api/transcribe`.
2. **EOSC VM → Albert** — the Express process forwards the file with the Albert API key and transcription parameters.

The VM keeps the upload in memory for the request (multer `memoryStorage`); it is not designed as a long-term media store.

---

## 3. Request lifecycle (transcription)

```
1. User adds audio (drag-and-drop, folder, or mic → WAV).
2. If size > 20 MB: compressAudio.js re-encodes to mono 16 kHz MP3 (bitrate ladder).
3. App builds FormData: file, model, language, prompt, response_format, temperature.
4. Optional header X-Albert-Api-Key if the user pasted a key in the UI.
5. fetch(apiUrl("/api/transcribe"), { method: "POST", body, headers }).
6. Caddy terminates TLS and proxies to Express on localhost:3001.
7. Express validates type/size, resolves API key (header → Bearer → env),
   builds an OpenAI client with baseURL = ALBERT_BASE_URL,
   calls audio.transcriptions.create(...).
8. Albert returns JSON / text / SRT / VTT / diarized payload.
9. Express returns that payload to the browser.
10. App normalizes segments (transcript.js) and opens the editor when timing exists.
```

**Models list** follows the same path: `GET /api/models` → Express → `client.models.list()`, with a filter that prefers ASR / Whisper-like entries when possible.

**Health** (`GET /api/health`) is public and intentionally does **not** reveal whether a server-side key is configured (`hasServerKey` is always `false` in the JSON).

---

## 4. Local development vs production

### Local (`npm run dev`)

```
Vite :5173  ──proxy /api──►  Express :3001  ──►  Albert
```

- `concurrently` runs `dev:web` (Vite) and `dev:server` (Express).
- `VITE_API_BASE` is empty → `apiUrl("/api/…")` stays same-origin → Vite proxy.
- Express may load `ALBERT_API_KEY` from `.env`; the UI can also send `X-Albert-Api-Key`.

### Production Pages

```
Static SPA on Pages  ──HTTPS──►  Caddy+Express on EOSC  ──HTTPS──►  Albert
```

- Built with `VITE_API_BASE` pointing at the public EOSC HTTPS hostname.
- No Vite proxy in production; CORS is handled on the API (Caddy + Express `cors()`).

### Optional all-in-one local production mode

`NODE_ENV=production npm start` serves `dist/` from Express itself (useful for a single-node demo). The dual-Pages + EOSC setup does **not** rely on that path: Pages serve the SPA; the VM only exposes `/api/*`.

---

## 5. Frontend architecture

### Entry & UI composition

| File | Responsibility |
| --- | --- |
| `index.html` | Shell, SEO meta, JSON-LD; site URL rewritten at build for GitLab |
| `src/main.jsx` | React 19 root + `StrictMode` |
| `src/App.jsx` | Main screen: jobs queue, upload, mic, settings, transcription orchestration |
| `src/ImportProjectModal.jsx` | Modal: title + SRT + optional audio/video |
| `src/TranscriptEditor.jsx` | Timeline-aligned segment editor (edit / split / merge / speakers) |
| `src/App.css`, `src/index.css` | Layout and visual design |

### Domain helpers

| File | Responsibility |
| --- | --- |
| `src/apiBase.js` | `API_BASE` from `import.meta.env.VITE_API_BASE`; `apiUrl(path)` |
| `src/batch.js` | Job model: audio jobs, SRT-only jobs, import jobs, file collectors |
| `src/compressAudio.js` | Decode → mono → resample 16 kHz → MP3 via `@breezystack/lamejs` |
| `src/transcript.js` | Parse/normalize Albert results; SRT/VTT parse & export |
| `src/lib.js` | Size/time helpers, WAV encode for mic, downloads, format mapping |
| `src/credits.js` | Credits / attribution copy |

### Client-only capabilities (never hit the API)

- **Microphone**: `MediaRecorder` → blob → `blobToWavFile` → same job pipeline.
- **Import project**: parse SRT locally; optional media is for playback only.
- **Batch ZIP export**: `jszip` in the browser.
- **API key in UI**: stored in `localStorage`; sent as `X-Albert-Api-Key` when set.

### Build-time configuration (Vite)

| Variable | Effect |
| --- | --- |
| `VITE_BASE` | Asset public path (`/albert-speech2text/` on both Pages hosts by default) |
| `VITE_SITE_URL` | Rewrites canonical / Open Graph URLs in `index.html` |
| `VITE_API_BASE` | Absolute origin of the EOSC API (production builds) |

GitHub Actions uses the default base from `vite.config.js`. GitLab CI sets `VITE_BASE` and `VITE_SITE_URL` explicitly for the Huma-Num project Pages path.

---

## 6. Backend architecture (EOSC VM)

### Process layout

| Unit / process | Role |
| --- | --- |
| `albert-api` (systemd) | `node server/index.js`, `HOST=127.0.0.1`, `PORT=3001`, `EnvironmentFile=.env` |
| `caddy` (systemd) | Public HTTPS, reverse proxy to Express, CORS headers |

Express is **not** exposed on the public interface in production; only Caddy listens on 80/443. OpenStack security group + host `ufw` allow SSH (restricted) and HTTP/HTTPS (as configured).

### Express routes (`server/index.js`)

| Method | Path | Behavior |
| --- | --- | --- |
| `GET` | `/api/health` | Liveness + Albert base URL marker (`backend: "eosc-vm"`) |
| `GET` | `/api/models` | Proxied model list (ASR-biased filter) |
| `POST` | `/api/transcribe` | Multipart upload → Albert `audio.transcriptions.create` |

### Auth resolution order

1. `X-Albert-Api-Key` request header  
2. `Authorization: Bearer …`  
3. `process.env.ALBERT_API_KEY` on the VM  

### Albert client

The official `openai` npm SDK is pointed at Albert with:

```text
baseURL = ALBERT_BASE_URL (default https://albert.api.etalab.gouv.fr/v1)
```

So the proxy speaks the OpenAI-compatible surface Albert documents, without Albert-specific SDKs.

### Limits

- Max upload **20 MB** (aligned with Albert guidance and mirrored in the browser compressor).
- Accepted upload types on the server: **mp3** and **wav** (by extension and MIME).

---

## 7. Deployment topology

### Dual git remotes

| Remote | Host | Typical use |
| --- | --- | --- |
| `origin` | GitHub `xiaoouwang/albert-speech2text` | Source of truth + GitHub Pages |
| `gitlab` | Huma-Num `mshs-sud-est/albert-speech2text` | GitLab Pages for the lab |

Push `main` to both to refresh both static sites. The EOSC API is **not** redeployed by those pipelines; VM updates are done over SSH (rsync / systemd restart) when `server/` or env changes.

### GitHub Pages pipeline

`.github/workflows/deploy-pages.yml`:

1. `npm ci` + `npm run build` on Node 22  
2. Upload `dist/` as Pages artifact  
3. `actions/deploy-pages`

### GitLab Pages pipeline

`.gitlab-ci.yml` `pages` job:

1. `npm ci` + `npm run build` with GitLab-specific `VITE_*`  
2. Move `dist` → `public` (GitLab Pages artifact convention)

### Why `VITE_BASE` matters

Pages URLs include a path prefix (`/albert-speech2text/`). If the SPA is built with `base: "/"`, the browser requests `/assets/…` at the host root and the page stays blank. Both production builds use `/albert-speech2text/` so JS/CSS resolve under that prefix.

---

## 8. Tech stack (inventory)

### Runtime & language

| Layer | Choice | Notes |
| --- | --- | --- |
| Language | JavaScript (ES modules) | `"type": "module"` in `package.json` |
| UI library | React 19 | `react` / `react-dom` |
| Bundler / dev server | Vite 8 | Rolldown-backed Vite build in current toolchain |
| Node | 22.x | Local, CI images, and VM |

### Frontend libraries

| Package | Use |
| --- | --- |
| `@breezystack/lamejs` | MP3 encode after Web Audio decode/resample |
| `jszip` | Batch download archives |
| Browser Web Audio / MediaRecorder | Decode, mic capture |

### Backend libraries

| Package | Use |
| --- | --- |
| `express` 5 | HTTP API |
| `multer` | Multipart parsing (memory) |
| `cors` | CORS middleware |
| `dotenv` | Local / VM env loading |
| `openai` | Albert-compatible client |

### Tooling

| Package | Use |
| --- | --- |
| `concurrently` | Parallel Vite + Express in `npm run dev` |
| `oxlint` | Lint (`npm run lint`) |
| `@vitejs/plugin-react` | React fast refresh / JSX |

### Infrastructure (production API)

| Component | Use |
| --- | --- |
| EOSC EU Node OpenStack VM | Compute host (Ubuntu LTS) |
| Caddy | Automatic HTTPS + reverse proxy |
| systemd | `albert-api`, `caddy` service supervision |
| ufw + security groups | Network filtering |
| sslip.io-style hostname | DNS name that points at the VM IP for certificates (configured on the VM / in `.env.production`) |

### External service

| Service | Use |
| --- | --- |
| Albert API | Managed ASR (Whisper-class models, DINUM) |

---

## 9. Repository map

```text
albert_whisper/
├── index.html                 # HTML shell + SEO
├── vite.config.js             # base, proxy, site URL rewrite
├── package.json
├── .env.example               # documented env keys (no secrets)
├── .env.production            # VITE_API_BASE for production builds
├── .github/workflows/         # GitHub Pages
├── .gitlab-ci.yml             # Huma-Num GitLab Pages
├── public/                    # static assets copied into dist
├── server/
│   └── index.js               # Express Albert proxy
└── src/
    ├── main.jsx / App.jsx     # SPA
    ├── ImportProjectModal.jsx
    ├── TranscriptEditor.jsx
    ├── apiBase.js / batch.js / compressAudio.js
    ├── transcript.js / lib.js / credits.js
    └── *.css
```

On the VM (not in git): application checkout under the service user, `.env` with `ALBERT_API_KEY`, Caddyfile, systemd units.

---

## 10. Security & privacy notes

- **Static hosts** never receive audio or API keys from the transcription path.
- **Server key** (if set) stays on the VM; health responses do not disclose its presence.
- **Browser key** (optional) lives in `localStorage` and is sent only to the EOSC API origin configured at build time.
- **CORS** must allow the Pages Origins; misconfiguration shows up as browser blocked requests, not as Pages 404s.
- Prefer restricting SSH in the cloud security group to known admin IPs; keep 80/443 open only as required for public HTTPS and certificate HTTP-01 challenges.

---

## 11. Mental model (one sentence)

A **React SPA on GitHub/GitLab Pages** talks to an **Express proxy on an EOSC VM behind Caddy**, which speaks the **OpenAI-compatible Albert API** for Whisper transcription—while heavy lifting that can stay on-device (compression, SRT import, editing) stays in the browser.
