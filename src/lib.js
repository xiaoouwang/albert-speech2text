/** Whisper / Albert language codes (ISO-style), plus Auto. */
const WHISPER_LANGUAGES = [
  { value: "af", label: "Afrikaans", names: ["afrikaans"] },
  { value: "am", label: "Amharique", names: ["amharic", "amharique"] },
  { value: "ar", label: "Arabe", names: ["arabic", "arabe", "العربية"] },
  { value: "as", label: "Assamais", names: ["assamese", "assamais"] },
  { value: "az", label: "Azéri", names: ["azerbaijani", "azéri", "azeri"] },
  { value: "ba", label: "Bachkir", names: ["bashkir", "bachkir"] },
  { value: "be", label: "Biélorusse", names: ["belarusian", "biélorusse"] },
  { value: "bg", label: "Bulgare", names: ["bulgarian", "bulgare"] },
  { value: "bn", label: "Bengali", names: ["bengali"] },
  { value: "bo", label: "Tibétain", names: ["tibetan", "tibétain"] },
  { value: "br", label: "Breton", names: ["breton"] },
  { value: "bs", label: "Bosniaque", names: ["bosnian", "bosniaque"] },
  { value: "ca", label: "Catalan", names: ["catalan", "català", "valencian", "valencien"] },
  { value: "cs", label: "Tchèque", names: ["czech", "tchèque"] },
  { value: "cy", label: "Gallois", names: ["welsh", "gallois"] },
  { value: "da", label: "Danois", names: ["danish", "danois"] },
  { value: "de", label: "Allemand", names: ["german", "deutsch", "allemand"] },
  { value: "el", label: "Grec", names: ["greek", "grec"] },
  { value: "en", label: "Anglais", names: ["english", "anglais"] },
  { value: "es", label: "Espagnol", names: ["spanish", "español", "castilian", "espagnol"] },
  { value: "et", label: "Estonien", names: ["estonian", "estonien"] },
  { value: "eu", label: "Basque", names: ["basque", "euskara"] },
  { value: "fa", label: "Persan", names: ["persian", "farsi", "persan"] },
  { value: "fi", label: "Finnois", names: ["finnish", "finnois"] },
  { value: "fo", label: "Féroïen", names: ["faroese", "féroïen"] },
  { value: "fr", label: "Français", names: ["french", "français"] },
  { value: "gl", label: "Galicien", names: ["galician", "galicien"] },
  { value: "gu", label: "Gujarati", names: ["gujarati"] },
  { value: "ha", label: "Haoussa", names: ["hausa", "haoussa"] },
  { value: "haw", label: "Hawaïen", names: ["hawaiian", "hawaïen"] },
  { value: "he", label: "Hébreu", names: ["hebrew", "hébreu"] },
  { value: "hi", label: "Hindi", names: ["hindi"] },
  { value: "hr", label: "Croate", names: ["croatian", "croate"] },
  { value: "ht", label: "Créole haïtien", names: ["haitian", "haitian creole", "créole haïtien"] },
  { value: "hu", label: "Hongrois", names: ["hungarian", "hongrois"] },
  { value: "hy", label: "Arménien", names: ["armenian", "arménien"] },
  { value: "id", label: "Indonésien", names: ["indonesian", "indonésien"] },
  { value: "is", label: "Islandais", names: ["icelandic", "islandais"] },
  { value: "it", label: "Italien", names: ["italian", "italiano", "italien"] },
  { value: "ja", label: "Japonais", names: ["japanese", "japonais", "日本語"] },
  { value: "jw", label: "Javanais", names: ["javanese", "javanais", "jv"] },
  { value: "ka", label: "Géorgien", names: ["georgian", "géorgien"] },
  { value: "kk", label: "Kazakh", names: ["kazakh"] },
  { value: "km", label: "Khmer", names: ["khmer"] },
  { value: "kn", label: "Kannada", names: ["kannada"] },
  { value: "ko", label: "Coréen", names: ["korean", "coréen"] },
  { value: "la", label: "Latin", names: ["latin"] },
  { value: "lb", label: "Luxembourgeois", names: ["luxembourgish", "luxembourgeois"] },
  { value: "ln", label: "Lingala", names: ["lingala"] },
  { value: "lo", label: "Lao", names: ["lao"] },
  { value: "lt", label: "Lituanien", names: ["lithuanian", "lituanien"] },
  { value: "lv", label: "Letton", names: ["latvian", "letton"] },
  { value: "mg", label: "Malgache", names: ["malagasy", "malgache"] },
  { value: "mi", label: "Maori", names: ["maori"] },
  { value: "mk", label: "Macédonien", names: ["macedonian", "macédonien"] },
  { value: "ml", label: "Malayalam", names: ["malayalam"] },
  { value: "mn", label: "Mongol", names: ["mongolian", "mongol"] },
  { value: "mr", label: "Marathi", names: ["marathi"] },
  { value: "ms", label: "Malais", names: ["malay", "malais"] },
  { value: "mt", label: "Maltais", names: ["maltese", "maltais"] },
  { value: "my", label: "Birman", names: ["myanmar", "burmese", "birman"] },
  { value: "ne", label: "Népalais", names: ["nepali", "népalais"] },
  { value: "nl", label: "Néerlandais", names: ["dutch", "nederlands", "flemish", "néerlandais"] },
  { value: "nn", label: "Nynorsk", names: ["nynorsk", "norwegian nynorsk"] },
  { value: "no", label: "Norvégien", names: ["norwegian", "norvégien"] },
  {
    value: "oc",
    label: "Occitan",
    names: ["occitan", "provençal", "provencal", "lengadocian", "languedocien"],
  },
  { value: "pa", label: "Pendjabi", names: ["punjabi", "panjabi", "pendjabi"] },
  { value: "pl", label: "Polonais", names: ["polish", "polski", "polonais"] },
  { value: "ps", label: "Pachto", names: ["pashto", "pushto", "pachto"] },
  { value: "pt", label: "Portugais", names: ["portuguese", "português", "portugais"] },
  { value: "ro", label: "Roumain", names: ["romanian", "moldavian", "moldovan", "roumain"] },
  { value: "ru", label: "Russe", names: ["russian", "russe", "русский"] },
  { value: "sa", label: "Sanskrit", names: ["sanskrit"] },
  { value: "sd", label: "Sindhi", names: ["sindhi"] },
  { value: "si", label: "Cingalais", names: ["sinhala", "sinhalese", "cingalais"] },
  { value: "sk", label: "Slovaque", names: ["slovak", "slovaque"] },
  { value: "sl", label: "Slovène", names: ["slovenian", "slovène"] },
  { value: "sn", label: "Shona", names: ["shona"] },
  { value: "so", label: "Somali", names: ["somali"] },
  { value: "sq", label: "Albanais", names: ["albanian", "albanais"] },
  { value: "sr", label: "Serbe", names: ["serbian", "serbe"] },
  { value: "su", label: "Soundanais", names: ["sundanese", "soundanais"] },
  { value: "sv", label: "Suédois", names: ["swedish", "suédois"] },
  { value: "sw", label: "Swahili", names: ["swahili"] },
  { value: "ta", label: "Tamoul", names: ["tamil", "tamoul"] },
  { value: "te", label: "Télougou", names: ["telugu", "télougou"] },
  { value: "tg", label: "Tadjik", names: ["tajik", "tadjik"] },
  { value: "th", label: "Thaï", names: ["thai", "thaï"] },
  { value: "tk", label: "Turkmène", names: ["turkmen", "turkmène"] },
  { value: "tl", label: "Tagalog", names: ["tagalog", "filipino"] },
  { value: "tr", label: "Turc", names: ["turkish", "turc"] },
  { value: "tt", label: "Tatar", names: ["tatar"] },
  { value: "uk", label: "Ukrainien", names: ["ukrainian", "ukrainien"] },
  { value: "ur", label: "Ourdou", names: ["urdu", "ourdou"] },
  { value: "uz", label: "Ouzbek", names: ["uzbek", "ouzbek"] },
  { value: "vi", label: "Vietnamien", names: ["vietnamese", "vietnamien"] },
  { value: "yi", label: "Yiddish", names: ["yiddish"] },
  { value: "yo", label: "Yoruba", names: ["yoruba"] },
  { value: "zh", label: "Chinois", names: ["chinese", "mandarin", "chinois", "中文"] },
  { value: "yue", label: "Cantonais", names: ["cantonese", "cantonais"] },
].sort((a, b) => a.label.localeCompare(b.label, "fr"));

const LANGUAGES = [
  { value: "", label: "Auto-détection", names: ["auto", "automatic", "détection"] },
  ...WHISPER_LANGUAGES,
];

function languageSearchText(lang) {
  return [lang.label, lang.value, ...(lang.names || [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function filterLanguages(query, languages = LANGUAGES) {
  const q = String(query || "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
  if (!q) return languages;
  return languages.filter((lang) => {
    const hay = languageSearchText(lang)
      .normalize("NFD")
      .replace(/\p{M}/gu, "");
    return hay.includes(q);
  });
}

function findLanguage(value, languages = LANGUAGES) {
  return languages.find((lang) => lang.value === value) || null;
}

const RESPONSE_FORMATS = [
  {
    value: "srt",
    label: "SRT",
    hint: "Sous-titres SRT avec horodatage — idéal pour corriger en écoutant",
  },
  {
    value: "diarized_json",
    label: "Multi-speaker",
    hint: "Horodatage + reconnaissance des locuteurs (Speaker 1, 2…) pour les réunions à plusieurs voix",
  },
  {
    value: "vtt",
    label: "VTT",
    hint: "Sous-titres WebVTT avec horodatage",
  },
  {
    value: "json",
    label: "JSON",
    hint: "Réponse JSON à l’export ; la revue demande des sous-titres SRT pour l’alignement",
  },
  {
    value: "text",
    label: "Texte",
    hint: "Texte brut uniquement à l’export",
  },
];

/** Formats that include timing — preferred for the review UI. */
const TIMED_API_FORMATS = new Set([
  "diarized_json",
  "srt",
  "vtt",
  "verbose_json",
]);

function apiFormatForRequest(preferredFormat) {
  if (TIMED_API_FORMATS.has(preferredFormat)) return preferredFormat;
  return "srt";
}

const DEFAULT_MODEL = "openai/whisper-large-v3";
const MAX_BYTES = 20 * 1024 * 1024;
const API_KEY_STORAGE = "albert_whisper_api_key";

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} o`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function formatTimePrecise(seconds) {
  if (!Number.isFinite(seconds)) return "0:00.0";
  const total = Math.max(0, seconds);
  const m = Math.floor(total / 60);
  const s = total % 60;
  const whole = Math.floor(s);
  const tenth = Math.round((s - whole) * 10);
  if (tenth === 10) {
    return formatTimePrecise(total + 0.05);
  }
  return `${m}:${String(whole).padStart(2, "0")}.${tenth}`;
}

function parseTimeInput(value) {
  if (typeof value === "number") return value;
  const normalized = String(value || "").trim().replace(",", ".");
  if (!normalized) return 0;
  if (/^\d+(\.\d+)?$/.test(normalized)) return Math.max(0, Number(normalized));
  const parts = normalized.split(":");
  if (parts.length === 3) {
    const [h, m, rest] = parts;
    return Math.max(0, Number(h) * 3600 + Number(m) * 60 + Number(rest));
  }
  if (parts.length === 2) {
    const [m, rest] = parts;
    return Math.max(0, Number(m) * 60 + Number(rest));
  }
  return 0;
}

function createSegment({
  id,
  start = 0,
  end = 0,
  text = "",
  speaker = null,
} = {}) {
  return {
    id: id ?? Date.now(),
    start: Math.max(0, Number(start) || 0),
    end: Math.max(0, Number(end) || 0),
    text: text ?? "",
    speaker: speaker || null,
  };
}

function sortSegmentsByTime(segments) {
  return [...segments].sort((a, b) => a.start - b.start || a.end - b.end);
}

function renumberSegmentIds(segments) {
  return segments.map((seg, index) => ({ ...seg, id: index }));
}

function encodeWav(samples, sampleRate) {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  const writeString = (offset, string) => {
    for (let i = 0; i < string.length; i += 1) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };

  writeString(0, "RIFF");
  view.setUint32(4, 36 + samples.length * 2, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeString(36, "data");
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i += 1) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  return buffer;
}

async function blobToWavFile(blob, filename = "recording.wav") {
  const arrayBuffer = await blob.arrayBuffer();
  const audioCtx = new AudioContext();
  const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer.slice(0));
  const channel = audioBuffer.getChannelData(0);
  const wav = encodeWav(channel, audioBuffer.sampleRate);
  await audioCtx.close();
  return new File([wav], filename, { type: "audio/wav" });
}

function downloadText(filename, content, mime = "text/plain") {
  const blob = new Blob([content], { type: mime });
  downloadBlob(filename, blob);
}

function downloadBlob(filename, blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function downloadFile(file) {
  if (!file) return;
  downloadBlob(file.name || "audio.mp3", file);
}

function resultToDownloadable(result) {
  if (!result) return { text: "", filename: "transcription.txt", mime: "text/plain" };
  const format = result.format || "json";

  if (format === "text" || typeof result === "string") {
    const text = typeof result === "string" ? result : result.text || "";
    return { text, filename: "transcription.txt", mime: "text/plain" };
  }
  if (format === "srt") {
    return {
      text: result.text || "",
      filename: "transcription.srt",
      mime: "application/x-subrip",
    };
  }
  if (format === "vtt") {
    return {
      text: result.text || "",
      filename: "transcription.vtt",
      mime: "text/vtt",
    };
  }
  return {
    text: JSON.stringify(result, null, 2),
    filename: "transcription.json",
    mime: "application/json",
  };
}

export {
  LANGUAGES,
  WHISPER_LANGUAGES,
  filterLanguages,
  findLanguage,
  RESPONSE_FORMATS,
  TIMED_API_FORMATS,
  apiFormatForRequest,
  DEFAULT_MODEL,
  MAX_BYTES,
  API_KEY_STORAGE,
  formatBytes,
  formatTime,
  formatTimePrecise,
  parseTimeInput,
  createSegment,
  sortSegmentsByTime,
  renumberSegmentIds,
  blobToWavFile,
  downloadText,
  downloadBlob,
  downloadFile,
  resultToDownloadable,
};
