import { Shell } from "@/components/chrome";
import { VisitView } from "./ui";

export default function VisitPage() {
  return (
    <Shell>
      <main className="page section">
        <p className="eyebrow">Visit</p>
        <h1 className="display-lg mt-3 max-w-3xl">The house knows who is coming.</h1>
        <div className="mt-12">
          <VisitView />
        </div>
      </main>
    </Shell>
  );
}
