import { useLocale } from "../../lib/locale";
import Image from "next/image";
import { Icon } from "../../components/Controls";
import { root, site } from "../../lib/routes";

const portrait = "/jiban-budhathoki.jpg";
export const creator = {
  "@type": "Person",
  name: "Jiban Budhathoki",
  jobTitle: "Senior Software Engineer",
  url: "https://jibanbudhathoki.com.np",
  sameAs: ["https://github.com/jibanbudhathoki"],
  image: site + portrait,
};

export default function Creator() {
  const { t } = useLocale();
  return (
    <section
      aria-label={t("Project creator", "परियोजनाका निर्माता")}
      className="creator grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 rounded-2xl border border-solid border-rule bg-panel p-4 min-[600px]:gap-x-5 min-[600px]:p-6"
    >
      <Image
        src={root + portrait}
        width={96}
        height={96}
        alt={t(creator.name, "जीवन बुढाथोकी")}
        priority
        className="size-16 rounded-full object-cover min-[600px]:row-span-2 min-[600px]:size-24"
      />
      <div className="min-w-0 text-sm text-subtle">
        <span className="micro">
          {t("Creator & maintainer", "निर्माता तथा व्यवस्थापक")}
        </span>
        <strong className="my-1 block text-xl leading-tight tracking-tight text-ink min-[600px]:text-2xl">
          {t(creator.name, "जीवन बुढाथोकी")}
        </strong>
        <span>{t(creator.jobTitle, "वरिष्ठ सफ्टवेयर इन्जिनियर")}</span>
      </div>
      <div className="col-span-2 flex flex-wrap items-center gap-x-5 min-[600px]:col-span-1 min-[600px]:col-start-2">
        <a
          className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-ink px-4 text-sm font-medium text-paper hover:opacity-80"
          href={creator.url}
        >
          {t("Portfolio", "कार्य परिचय")} <Icon name="up" size={16} />
        </a>
        <a
          className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium hover:underline"
          href={creator.sameAs[0]}
        >
          GitHub <Icon name="up" size={16} />
        </a>
      </div>
    </section>
  );
}
