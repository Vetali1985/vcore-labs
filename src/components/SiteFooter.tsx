import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { projectIds } from "@/lib/projects";
import { CONTACT_EMAIL, TELEGRAM } from "@/lib/site";

export function SiteFooter() {
  const t = useTranslations("footer");
  const items = useTranslations("projects.items");

  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          <p className="brand">Stekma Studio</p>
          <p>{t("tagline")}</p>
          <p>© {new Date().getFullYear()} Stekma Studio</p>
        </div>
        <ul>
          {projectIds.map((id) => (
            <li key={id}>
              <Link href={`/projects/${id}`}>{items(`${id}.name`)}</Link>
            </li>
          ))}
        </ul>
        <ul>
          <li>
            <a href={`https://t.me/${TELEGRAM}`}>Telegram @{TELEGRAM}</a>
          </li>
          <li>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
