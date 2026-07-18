import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { SiteNav } from "@/components/SiteNav";
import { Hero } from "@/components/Hero";
import { ProjectsBento } from "@/components/ProjectsBento";
import { AboutBento } from "@/components/AboutBento";
import { ProcessBento } from "@/components/ProcessBento";
import { CraftBento } from "@/components/CraftBento";
import { ContactStub } from "@/components/ContactStub";
import { SiteFooter } from "@/components/SiteFooter";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function LocalePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("a11y");

  return (
    <>
      <a href="#main" className="skip-link">
        {t("skipToContent")}
      </a>
      <SiteNav />
      <main id="main">
        <Hero />
        <ProjectsBento />
        <AboutBento />
        <ProcessBento />
        <CraftBento />
        <ContactStub />
      </main>
      <SiteFooter />
    </>
  );
}
