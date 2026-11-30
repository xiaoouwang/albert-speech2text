import { useEffect, useId, useMemo, useRef, useState } from "react";
import { filterLanguages, findLanguage, LANGUAGES } from "./lib";

export default function LanguagePicker({
  id,
  value,
  onChange,
  languages = LANGUAGES,
}) {
  const listId = useId();
  const rootRef = useRef(null);
  const inputRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const selected = useMemo(
    () => findLanguage(value, languages),
    [value, languages],
  );

  const options = useMemo(() => {
    const source = open ? filterLanguages(query, languages) : languages;
    return source;
  }, [open, query, languages]);

  useEffect(() => {
    if (!open) return undefined;
    function onPointerDown(event) {
      if (!rootRef.current?.contains(event.target)) {
        setOpen(false);
        setQuery("");
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  function commit(lang) {
    onChange(lang.value);
    setOpen(false);
    setQuery("");
    inputRef.current?.blur();
  }

  function onKeyDown(event) {
    if (!open && (event.key === "ArrowDown" || event.key === "Enter")) {
      setOpen(true);
      setQuery("");
      event.preventDefault();
      return;
    }
    if (!open) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, Math.max(options.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const lang = options[activeIndex];
      if (lang) commit(lang);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      setQuery("");
    }
  }

  const inputValue = open
    ? query
    : selected
      ? selected.value
        ? `${selected.label} (${selected.value})`
        : selected.label
      : "";

  return (
    <div className="lang-picker" ref={rootRef}>
      <input
        ref={inputRef}
        id={id}
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={
          open && options[activeIndex]
            ? `${listId}-opt-${options[activeIndex].value || "auto"}`
            : undefined
        }
        autoComplete="off"
        spellCheck={false}
        placeholder="Rechercher une langue…"
        value={inputValue}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
        }}
        onFocus={() => {
          setOpen(true);
          setQuery("");
        }}
        onKeyDown={onKeyDown}
      />
      {open ? (
        <ul
          id={listId}
          className="lang-picker__list"
          role="listbox"
          aria-label="Langues Whisper"
        >
          {options.length === 0 ? (
            <li className="lang-picker__empty" role="presentation">
              Aucune langue ne correspond
            </li>
          ) : (
            options.map((lang, index) => {
              const optionId = `${listId}-opt-${lang.value || "auto"}`;
              const active = index === activeIndex;
              const chosen = lang.value === value;
              return (
                <li
                  key={lang.value || "auto"}
                  id={optionId}
                  role="option"
                  aria-selected={chosen}
                  className={[
                    "lang-picker__option",
                    active ? "lang-picker__option--active" : "",
                    chosen ? "lang-picker__option--chosen" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(event) => {
                    event.preventDefault();
                    commit(lang);
                  }}
                >
                  <span className="lang-picker__name">{lang.label}</span>
                  {lang.value ? (
                    <span className="lang-picker__code">{lang.value}</span>
                  ) : null}
                </li>
              );
            })
          )}
        </ul>
      ) : null}
    </div>
  );
}
