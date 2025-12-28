"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
    const containerRef = useRef(null);
    const headerRef = useRef(null);
    const cardRef = useRef(null);
    const imageRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.fromTo(headerRef.current,
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2 }
        )
            .fromTo(cardRef.current,
                { scale: 0.8, opacity: 0 },
                { scale: 1, opacity: 1, duration: 1 },
                "-=0.8"
            )
            .fromTo(imageRef.current,
                { y: 200, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: "back.out(1.7)" },
                "-=0.6"
            );

    }, []);

    return (
        <section ref={containerRef} className="relative h-screen flex w-full flex-col items-center justify-center px-4 py-8 md:px-16">
            {/* Header Text */}
            <div ref={headerRef} className="relative z-10 mb-[-40px] flex w-full justify-between items-center bg-black px-4 md:px-0">
                <h1 className="w-full text-center text-5xl font-black text-[#FF3B30] md:text-8xl font-press-start tracking-tighter">
                    RETRO GAMEZ
                </h1>
                {/* Abstract Red Shape Top Right - SVG or CSS */}
                <div className="absolute -right-4 top-0 hidden md:block">
                    <svg width="100" height="60" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M50 0H100V30H50V0Z" fill="#FF3B30" />
                        <path d="M0 30H50V60H0V30Z" fill="#FF3B30" />
                    </svg>
                </div>
            </div>

            {/* Main Card */}
            <div
                ref={cardRef}
                className="relative mt-8 flex h-[500px] w-full max-w-6xl items-center justify-center rounded-3xl bg-[#FADD5D] px-6 md:h-[600px] md:px-12"
                style={{ clipPath: "inset(-200px 0 0 0 round 1.5rem)" }}
            >

                {/* Mario Image */}
                <div ref={imageRef} className="absolute -bottom-50 left-1/2 z-20 w-[300px] -translate-x-1/2 transform md:w-[500px]">
                    <Image
                        src="/hero.png"
                        alt="Super Mario Jumping"
                        width={600}
                        height={600}
                        className="drop-shadow-2xl"
                        priority
                    />
                </div>

                {/* Play Now Button (Bottom Right) */}
                <div className="absolute bottom-8 right-8 z-30">
                    <button className="rounded-full bg-[#FF3B30] px-8 py-3 text-sm font-bold text-white transition-transform hover:scale-105 active:scale-95 md:px-10 md:py-4 md:text-base">
                        Play Now
                    </button>
                </div>
            </div>
        </section>
    );
}
