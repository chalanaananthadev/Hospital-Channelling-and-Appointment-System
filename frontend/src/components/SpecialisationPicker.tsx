"use client";

import { useId, useMemo, useRef, useState } from "react";
import { familiarLabel, matchesSpecialityQuery } from "@/lib/specialities";

export interface SpecialisationOption {
  id: string;
  name: string;
}

export function SpecialisationPicker({
  options,
  value,
  onChange,
  labelledBy
}: {
  options: SpecialisationOption[];
  value: string;
  onChange: (id: string) => void;
  labelledBy?: string;
}) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const selected = options.find((item) => item.id === value) ?? null;
  const filtered = useMemo(
    () => options.filter((item) => matchesSpecialityQuery(item.name, query)),
    [options, query]
  );

  function choose(id: string) {
    onChange(id);
    setQuery("");
    setOpen(false);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => Math.min(index + 1, Math.max(filtered.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter" && open) {
      event.preventDefault();
      const item = filtered[activeIndex];
      if (item) choose(item.id);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  }

  const display = open
    ? query
    : selected
      ? familiarLabel(selected.name)
        ? `${familiarLabel(selected.name)} · ${selected.name}`
        : selected.name
      : "";

  return (
    <div className="combo ds-combo">
      <input
        ref={inputRef}
        className="ds-input"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={labelledBy}
        placeholder="All types of specialists"
        value={display}
        onChange={(event) => {
          setQuery(event.target.value);
          setOpen(true);
          setActiveIndex(0);
          if (value) onChange("");
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => {
          window.setTimeout(() => setOpen(false), 120);
        }}
        onKeyDown={onKeyDown}
      />
      {value && (
        <button type="button" className="combo-clear ds-combo-clear text-button" onClick={() => choose("")}>
          Clear specialty
        </button>
      )}
      {open && (
        <ul id={listId} role="listbox" className="combo-list ds-combo-list">
          <li role="option" aria-selected={value === ""}>
            <button type="button" className="text-button" onMouseDown={(event) => event.preventDefault()} onClick={() => choose("")}>
              All types of specialists
            </button>
          </li>
          {filtered.length === 0 && <li className="combo-empty ds-combo-empty">No matching specialty</li>}
          {filtered.map((item, index) => {
            const familiar = familiarLabel(item.name);
            return (
              <li key={item.id} role="option" aria-selected={item.id === value}>
                <button
                  type="button"
                  className={`text-button ${index === activeIndex ? "is-active" : ""}`.trim()}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => choose(item.id)}
                >
                  <span>{familiar ?? item.name}</span>
                  {familiar && <small>{item.name}</small>}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
