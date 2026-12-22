import { Icon } from "./Controls";

export const creator = {
  "@type": "Person",
  name: "Jiban Budhathoki",
  jobTitle: "Senior Software Engineer",
  url: "https://github.com/jibanbudhathoki",
};

export default function Creator() {
  return (
    <div className="creator">
      <span className="monogram" aria-hidden="true">
        JB
      </span>
      <div>
        <span className="micro">Creator &amp; maintainer</span>
        <strong>{creator.name}</strong>
        <span>{creator.jobTitle}</span>
      </div>
      <a href={creator.url} aria-label="Jiban Budhathoki on GitHub">
        GitHub <Icon name="up" />
      </a>
    </div>
  );
}
