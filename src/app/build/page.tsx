import { BuildContent } from "@/components/build-page";
import { SectionPage } from "@/components/section-page";
import { sectionMetadata } from "@/lib/section-metadata";
export const metadata = sectionMetadata("How I build", "/build");
export default function Page() { return <SectionPage title="How I build"><BuildContent /></SectionPage>; }
