import { useTranslations } from "next-intl";
import { CONTACT_EMAIL } from "@/lib/site";
import { BriefForm } from "./BriefForm";

export function ContactSection() {
  const t = useTranslations("contact");

  return (
    <section id="contact" className="section contact">
      <div className="wrap">
      <h2>{t("title")}</h2>
      <BriefForm id="brief-contact" />
      <p>
        {t("emailCta")}:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. {t("text")}
      </p>
      </div>
    </section>
  );
}
