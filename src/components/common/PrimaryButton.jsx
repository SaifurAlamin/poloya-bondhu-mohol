
import { ArrowRight } from "lucide-react";

export default function PrimaryButton({
  children,
  href = "#contact",
  light = false,
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-bold transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
        light
          ? "bg-white text-slate-900 hover:bg-amber-300"
          : "bg-emerald-600 text-white hover:bg-emerald-700"
      }`}
    >
      {children}
      <ArrowRight size={18} />
    </a>
  );
}
