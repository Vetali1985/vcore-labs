"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { TELEGRAM } from "@/lib/site";

/** One sentence from the visitor becomes a ready-to-send Telegram message. */
export function BriefForm({ id }: { id: string }) {
  const t = useTranslations("hero");
  const [text, setText] = useState("");

  return (
    <form
      className="brief"
      // Works without JavaScript too: the browser submits `text` as a query parameter.
      action={`https://t.me/${TELEGRAM}`}
      method="get"
      onSubmit={(event) => {
        event.preventDefault();
        const value = text.trim();
        // encodeURIComponent keeps spaces as %20; Telegram shows "+" literally.
        const query = value ? `?text=${encodeURIComponent(value)}` : "";
        window.location.href = `https://t.me/${TELEGRAM}${query}`;
      }}
    >
      <label htmlFor={id}>{t("label")}</label>
      <div className="brief-row">
        <input
          id={id}
          name="text"
          type="text"
          maxLength={500}
          autoComplete="off"
          placeholder={t("placeholder")}
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <button type="submit">{t("send")}</button>
      </div>
      <p className="small">{t("hint")}</p>
    </form>
  );
}
