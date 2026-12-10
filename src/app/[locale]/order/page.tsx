import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ORDERS_OPEN } from "@/lib/orders";
import { Breadcrumbs } from "../../components/Breadcrumbs";
import { Footer } from "../../components/Footer";
import { OrderForm } from "./OrderForm";
import { TrackViewContent } from "./TrackViewContent";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ size?: string; finish?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "order" });

  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    alternates: {
      canonical: "/order",
      languages: {
        en: "/order",
        sr: "/sr/narucite",
        "x-default": "/order",
      },
    },
    openGraph: {
      title: t("metaTitle"),
      description: t("metaDescription"),
      type: "website",
    },
  };
}

export default async function OrderPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("order");
  const { size, finish } = await searchParams;

  if (!ORDERS_OPEN) {
    return (
      <div className="min-h-screen bg-paper">
        <header className="pt-28 md:pt-36 pb-16 px-6 md:px-12 bg-[#F3F1EA]">
          <div className="max-w-4xl mx-auto">
            <Breadcrumbs
              items={[
                { label: t("breadcrumbHome"), href: "/" },
                { label: t("breadcrumbOrder") },
              ]}
            />
            <p className="font-mono text-xs uppercase tracking-widest text-accent mb-4">
              {t("closedEyebrow")}
            </p>
            <h1 className="font-serif text-5xl md:text-7xl mb-6">
              {t("closedTitle")}{" "}
              <span className="italic text-ink/50">
                {t("closedTitleAccent")}
              </span>
            </h1>
            <p className="font-sans text-xl text-ink/60 max-w-2xl">
              {t("closedSubtitle")}
            </p>
          </div>
        </header>

        <section className="py-16 md:py-24 px-6 md:px-12">
          <div className="max-w-3xl mx-auto">
            <div className="border border-ink/10 bg-white/60 p-8 md:p-12">
              <h2 className="font-serif text-3xl md:text-4xl mb-6">
                {t("closedComingTitle")}
              </h2>
              <ul className="space-y-4 mb-10 font-sans text-lg text-ink/70">
                <li className="flex gap-3">
                  <span aria-hidden className="text-accent">
                    —
                  </span>
                  {t("closedComingModels")}
                </li>
                <li className="flex gap-3">
                  <span aria-hidden className="text-accent">
                    —
                  </span>
                  {t("closedComingRange")}
                </li>
              </ul>
              <p className="font-sans text-ink/60 mb-8">{t("closedThanks")}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://instagram.com/arcadiantables"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-ink text-paper px-8 py-4 font-sans text-sm uppercase tracking-wider hover:bg-ink/85 transition-colors"
                >
                  {t("closedFollow")}
                </a>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center border border-ink/20 px-8 py-4 font-sans text-sm uppercase tracking-wider hover:border-ink/50 transition-colors"
                >
                  {t("successBack")}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper">
      <TrackViewContent />
      <header className="pt-28 md:pt-36 pb-16 px-6 md:px-12 bg-[#F3F1EA]">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs
            items={[
              { label: t("breadcrumbHome"), href: "/" },
              { label: t("breadcrumbOrder") },
            ]}
          />
          <h1 className="font-serif text-5xl md:text-7xl mb-6">
            {t("title")}{" "}
            <span className="italic text-ink/50">{t("titleAccent")}</span>
          </h1>
          <p className="font-sans text-xl text-ink/60 max-w-2xl">
            {t("subtitle")}
          </p>
        </div>
      </header>

      <section className="py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <OrderForm defaultSize={size} defaultFinish={finish} />
        </div>
      </section>

      <Footer />
    </div>
  );
}
