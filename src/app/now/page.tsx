import { NowContent } from "@/components/now-page";
import { SectionPage } from "@/components/section-page";
import { sectionMetadata } from "@/lib/section-metadata";
export const metadata = sectionMetadata("Now", "/now");
export default function Page() { return <SectionPage title="Now"><NowContent /></SectionPage>; }
