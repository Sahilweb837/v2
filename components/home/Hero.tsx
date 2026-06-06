"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  const heroRef = useRef(null);
  const textRefs = useRef<HTMLHeadingElement[]>([]);
  const btnRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRefs.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out" }
      );
      gsap.fromTo(
        btnRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.8, delay: 0.6, ease: "back.out(1.7)" }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const addToRefs = (el: HTMLHeadingElement) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };

  return (
    <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-gray-900 text-white">
      {/* Video Background Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-16">
        <h1 ref={addToRefs} className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 tracking-tight">
          Master Your Future with <br />
          <span className="text-[var(--first-color)]">SkillCampus</span>
        </h1>
        <p ref={(el) => { if (el) textRefs.current.push(el as unknown as HTMLHeadingElement); }} className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
          Learn Web Development, Data Science, AI, and more. Get trained by industry experts and land your dream job.
        </p>
        
        <div ref={btnRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/courses" className="bg-[var(--first-color)] hover:bg-[#e64a2b] text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center transition-all">
            Explore Courses <ArrowRight className="ml-2" />
          </Link>
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center transition-all">
            <PlayCircle className="mr-2" /> Free Demo Class
          </button>
        </div>
      </div>
    </section>
  );
}
