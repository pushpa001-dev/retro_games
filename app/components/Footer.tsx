import Link from "next/link";

export default function Footer() {
    return (
        <footer className="flex w-full flex-col items-center justify-between gap-6 px-8 py-12 text-sm font-bold uppercase tracking-widest md:flex-row md:px-16 bg-black border-t border-gray-900">
            <div className="flex gap-4 text-white sm:gap-8">
                <span>1945</span>
                <span>1978</span>
                <span>1988</span>
            </div>

            <div className="text-xl font-black text-[#FF3B30] sm:text-2xl font-press-start">
                RETRO GAMEZ
            </div>

            <div className="flex gap-4 text-white sm:gap-8">
                <Link href="#" className="hover:text-red-500 transition-colors">Home</Link>
                <Link href="#" className="hover:text-red-500 transition-colors">Generatons</Link>
                <Link href="#" className="hover:text-red-500 transition-colors">Duo</Link>
            </div>
        </footer>
    );
}
