"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BadGuy() {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const imageRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(titleRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                },
                y: -50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });

            gsap.from(imageRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 60%",
                },
                scale: 0.5,
                opacity: 0,
                duration: 1.2,
                ease: "elastic.out(1, 0.5)"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="flex w-full flex-col items-center justify-center px-4 py-16 md:px-16 md:py-24 bg-black">
            <h2 ref={titleRef} className="mb-12 text-center font-press-start text-3xl text-[#FF3B30] md:text-5xl">
                Beat up the Bad Guys
            </h2>

            <div className="relative flex items-center justify-center">
                {/* Red Circle Background */}
                <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF453A] md:h-[500px] md:w-[500px]"></div>

                {/* Bowser Image */}
                <div ref={imageRef} className="relative z-10">
                    <Image
                        src="/bad_guy.png"
                        alt="Bowser"
                        width={450}
                        height={450}
                        className="drop-shadow-2xl transition-transform hover:scale-105"
                    />
                </div>
            </div>
        </section>
    );
}
