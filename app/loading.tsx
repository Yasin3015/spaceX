import { StartupLoader } from "@/components/ui/StartupLoader";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[10050] h-screen w-screen">
      <StartupLoader />
    </div>
  );
}
