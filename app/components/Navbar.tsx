"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Navbar() {
    const navRef = useRef(null);

    useEffect(() => {
        gsap.from(navRef.current, {
            y: -20,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    }, []);

    return (
        <nav ref={navRef} className="flex w-full items-center justify-between px-8 py-6 text-sm font-bold uppercase tracking-widest md:px-16">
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
                <Link href="#" className="hover:text-red-500 transition-colors">Generations</Link>
                <Link href="#" className="hover:text-red-500 transition-colors">Duo</Link>
            </div>
        </nav>
    );
}
