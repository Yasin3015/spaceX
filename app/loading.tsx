import { StartupLoader } from "@/components/ui/StartupLoader";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-9999 h-screen w-screen">
      <StartupLoader />
    </div>
  );
}
