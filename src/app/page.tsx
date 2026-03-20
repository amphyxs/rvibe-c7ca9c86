"use client";

import { useEffect, useRef, useState } from "react";

export default function Notepad() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Загрузка при монтировании
  useEffect(() => {
    fetch("/api/note")
      .then((r) => r.json())
      .then((d) => setText(d.text ?? ""))
      .catch(() => setStatus("error"));
  }, []);

  // Автосохранение с дебаунсом 800ms
  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    const value = e.target.value;
    setText(value);
    setStatus("saving");
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      fetch("/api/note", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: value }),
      })
        .then((r) => (r.ok ? setStatus("saved") : setStatus("error")))
        .catch(() => setStatus("error"));
    }, 800);
  }

  const statusLabel =
    status === "saving" ? "Сохранение…" :
    status === "saved"  ? "Сохранено ✓" :
    status === "error"  ? "Ошибка сохранения" :
    "";

  return (
    <main style={{
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      padding: "1.5rem",
      boxSizing: "border-box",
      fontFamily: "monospace",
      background: "#1e1e1e",
      color: "#d4d4d4",
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "0.75rem",
      }}>
        <h1 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 600, color: "#ccc" }}>
          Блокнот
        </h1>
        <span style={{
          fontSize: "0.8rem",
          color: status === "error" ? "#f48771" : status === "saved" ? "#6a9955" : "#888",
        }}>
          {statusLabel}
        </span>
      </div>

      <textarea
        value={text}
        onChange={handleChange}
        placeholder="Начните писать…"
        spellCheck={false}
        style={{
          flex: 1,
          resize: "none",
          border: "1px solid #3c3c3c",
          borderRadius: "6px",
          padding: "1rem",
          fontSize: "1rem",
          lineHeight: "1.6",
          fontFamily: "inherit",
          background: "#252526",
          color: "#d4d4d4",
          outline: "none",
        }}
      />
    </main>
  );
}
