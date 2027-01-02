import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, flublessDocs, isFlublessDoc } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string; doc: string }>;
};

type Section = { title: string; items: string[] };

export function generateStaticParams() {
  return flublessDocs.map((doc) => ({ doc }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, doc } = await params;
  if (!isFlublessDoc(doc)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: `flubless.${doc}` });
  return pageMetadata({
    locale,
    path: `flubless/${doc}`,
    title: t("metaTitle"),
    description: t("metaDescription"),
    image: `/og/home-${locale}.jpg`,
    imageAlt: "Stekma Studio",
  });
}

/** Privacy policy and support for the Flubless Prompter app. App Store links here: keep the addresses. */
export default async function FlublessDocPage({ params }: Props) {
  const { locale, doc } = await params;
  setRequestLocale(locale);

  if (!isFlublessDoc(doc)) {
    notFound();
  }

  const t = await getTranslations(`flubless.${doc}`);
  const sections = t.raw("sections") as Section[];

  return (
    <article className="wrap section doc">
      <p className="doc-app">Flubless Prompter</p>
      <h1>{t("title")}</h1>
      {doc === "privacy" && <p className="small">{t("updated")}</p>}
      <p>{t("intro")}</p>
      {sections.map(({ title, items }) => (
        <section key={title}>
          <h2>{title}</h2>
          {items.length > 1 ? (
            <ul>
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p>{items[0]}</p>
          )}
        </section>
      ))}
      <p id="contact" className="doc-contact">
        {t("contact")} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </article>
  );
}
