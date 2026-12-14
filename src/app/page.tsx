import { HomeSky } from "@/components/home-sky";
import { LegacySectionLink } from "@/components/legacy-section-link";
import { personal } from "@/data/personal";
import { sectionMetadata } from "@/lib/section-metadata";

export const metadata = {
  ...sectionMetadata(personal.name, "/"),
  title: { absolute: "Sanupa Gunarathne — Portfolio" },
};

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1} className="minimal-home">
      <LegacySectionLink />
      <HomeSky />
      <div className="home-intro">
        <h1 lang="en">{personal.name}</h1>
        <p>{personal.description}</p>
      </div>
    </main>
  );
}
