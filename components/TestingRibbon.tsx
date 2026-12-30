import Link from "next/link";

/** Same ribbon as on qselenterprise.com. Pages that show it need the nav at `top-12`. */
export default function TestingRibbon() {
  return (
    <Link
      href="/test"
      className="fixed top-0 left-0 right-0 z-[60] flex h-12 items-center justify-center gap-3 px-4 text-center bg-gradient-to-r from-emerald-600 via-emerald-500 to-blue-600 hover:from-emerald-500 hover:via-emerald-400 hover:to-blue-500 transition-colors"
    >
      <span className="hidden sm:inline-block text-[10px] font-bold tracking-widest uppercase px-2.5 py-0.5 rounded-full bg-black/30 text-emerald-200">
        Beta
      </span>
      <span className="text-sm sm:text-base font-semibold text-white">
        Quantum Follis for Android is open for testing. Request access.
      </span>
    </Link>
  );
}
