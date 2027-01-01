import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

const links = ["work", "services", "process"] as const;

export function SiteNav() {
  const t = useTranslations("nav");
  const a11y = useTranslations("a11y");

  return (
    <header className="nav">
      <nav className="wrap nav-row" aria-label={a11y("primaryNav")}>
        <Link href="/" className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/apple-touch-icon.png" alt="" width={32} height={32} />
          Stekma Studio
        </Link>
        <div className="nav-links">
          {links.map((key) => (
            <Link key={key} href={`/#${key}`}>
              {t(key)}
            </Link>
          ))}
        </div>
        <div className="nav-tools">
          <LanguageSwitcher />
          <ThemeToggle />
          <a href="#contact" className="nav-cta">
            {t("contact")}
          </a>
        </div>
      </nav>
    </header>
  );
}
