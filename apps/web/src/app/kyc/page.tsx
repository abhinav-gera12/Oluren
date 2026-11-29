import { Shell } from "@/components/chrome";
import { KycFlow } from "./ui";

export default function KycPage() {
  return (
    <Shell>
      <main className="page section">
        <p className="eyebrow">Identity</p>
        <h1 className="display-lg mt-3 max-w-3xl">Four steps before a stranger walks in.</h1>
        <div className="mt-12">
          <KycFlow />
        </div>
      </main>
    </Shell>
  );
}
