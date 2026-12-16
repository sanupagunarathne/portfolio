import { SectionPage } from "@/components/section-page";
import { WorkContent } from "@/components/work-page";
import { sectionMetadata } from "@/lib/section-metadata";
export const metadata = sectionMetadata("Work", "/work");
export default function WorkPage() { return <SectionPage title="Work"><WorkContent /></SectionPage>; }
