import { LoaderCircle } from "lucide-react";
export default function LoadingSpinner() {
  return (
    <div role="status" className="flex justify-center gap-2 py-20">
      <LoaderCircle className="motion-safe:animate-spin" />
      Loading…
    </div>
  );
}
