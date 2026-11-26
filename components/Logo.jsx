import { PawPrint } from "lucide-react";

export default function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent text-white">
        <PawPrint size={20} aria-hidden="true" />
      </span>
      <span className="font-display text-2xl font-bold uppercase tracking-wider">
        Wild<span className="text-accent">Paws</span>
      </span>
    </span>
  );
}
