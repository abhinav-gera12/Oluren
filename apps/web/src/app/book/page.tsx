import { Shell } from "@/components/chrome";
import { BookFlow } from "./ui";

export default function BookPage() {
  return (
    <Shell>
      <main className="page section">
        <p className="eyebrow">Book</p>
        <h1 className="display-lg mt-3 max-w-3xl">Choose the city, the work, then the person.</h1>
        <p className="body-lg muted mt-4 max-w-2xl">
          The receipt is calculated before you pay. Travel uses one-way driving distance from the caregiver to the house.
        </p>
        <div className="mt-12">
          <BookFlow />
        </div>
      </main>
    </Shell>
  );
}
