"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FavGen() {
    const sectionRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(titleRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });

            gsap.from(cardsRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                },
                y: 100,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const gens = [
        { id: 1, img: "/fav-2.png", alt: "Simply Retro", label: "8-Bit" },
        { id: 2, img: "/fav-1.png", alt: "3D Era", label: "N64" },
        { id: 3, img: "/hero.png", alt: "Modern Era", label: "Modern" },
    ];

    return (
        <section ref={sectionRef} className="flex w-full flex-col items-center justify-center px-4 py-16 md:px-16 md:py-24 bg-black">
            <h2 ref={titleRef} className="mb-20 text-center font-press-start text-3xl text-[#FF3B30] md:text-5xl">
                Play your favorite Gen
            </h2>

            <div className="grid w-full max-w-6xl grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
                {gens.map((gen, index) => (
                    <div
                        key={gen.id}
                        ref={(el) => { if (el) cardsRef.current[index] = el; }}
                        className="flex flex-col items-center"
                    >
                        {/* Image Container with Yellow BG */}
                        <div className="relative mb-8 flex h-[280px] w-full items-center justify-center">
                            <div className="absolute h-[200px] w-full max-w-[280px] bg-[#FADD5D] rounded-lg"></div>
                            <Image
                                src={gen.img}
                                alt={gen.alt}
                                width={250}
                                height={250}
                                className={`relative z-10 mx-auto drop-shadow-xl transition-transform hover:scale-105 ${index === 2 ? 'mb-8' : ''}`}
                            />
                        </div>

                        {/* Button */}
                        <button className="bg-[#FF3B30] px-8 py-3 text-white font-bold transition-transform hover:scale-105 active:scale-95 shadow-md mt-4">
                            Play Now
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}
