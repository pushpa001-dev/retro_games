"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function PlayDuo() {
    const sectionRef = useRef(null);
    const imageRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(imageRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                },
                x: -100,
                opacity: 0,
                duration: 1.2,
                ease: "power4.out"
            });

            gsap.from(contentRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                },
                x: 100,
                opacity: 0,
                duration: 1.2,
                delay: 0.2,
                ease: "power4.out"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="flex w-full flex-col items-center justify-center px-4 py-16 md:px-16 md:py-24 bg-black overflow-hidden">
            <div className="flex w-full max-w-6xl flex-col items-center gap-12 md:flex-row md:items-start md:justify-between">

                {/* Image Side with Yellow Circle */}
                <div ref={imageRef} className="relative flex w-full flex-1 items-center justify-center md:justify-start">
                    <div className="absolute left-[-50px] top-1/2 h-[300px] w-[300px] -translate-y-1/2 rounded-full bg-[#FADD5D] md:h-[500px] md:w-[500px]"></div>
                    <Image
                        src="/play_duo.png"
                        alt="Mario and Luigi"
                        width={500}
                        height={500}
                        className="relative z-10 mx-auto drop-shadow-xl md:mx-0"
                    />
                </div>

                {/* Text Content Side */}
                <div ref={contentRef} className="flex w-full flex-1 flex-col items-center text-center md:items-start md:mt-20 md:text-left">
                    <h2 className="mb-6 font-press-start text-4xl text-[#FF3B30] md:text-6xl">
                        Play as Duo
                    </h2>
                    <p className="mb-8 max-w-md text-lg leading-relaxed text-gray-300 font-inter">
                        Play as a duo and lead the team as you like. We have a large collection others games too make sure to have a look on them to get more fun and excitement as you know the feel of retro games.
                    </p>
                    <button className="bg-[#FF3B30] px-8 py-3 text-white font-bold transition-transform hover:scale-105 active:scale-95 shadow-lg">
                        Play Now
                    </button>
                </div>
            </div>
        </section>
    );
}
