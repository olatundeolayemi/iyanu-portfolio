import { PageHeader } from "@/components/PageHeader";
import { WorkIndex } from "@/components/WorkIndex";

export const metadata = { title: "Work | Iyanu Olayemi" };

export default function WorkPage() {
  return (
    <>
      <PageHeader eyebrow="Selected Work" title="Work">
        Portfolio-backed product experiences spanning dashboard, learning, and workflow-focused interfaces.
      </PageHeader>
      <WorkIndex />
    </>
  );
}
