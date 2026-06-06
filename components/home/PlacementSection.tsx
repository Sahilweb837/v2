"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

const stories = [
  { name: "Rahul Sharma", company: "Google", role: "Frontend Engineer", package: "24 LPA", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop" },
  { name: "Priya Patel", company: "Microsoft", role: "Data Scientist", package: "28 LPA", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" },
  { name: "Amit Kumar", company: "Amazon", role: "Backend Developer", package: "22 LPA", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" },
  { name: "Neha Singh", company: "Adobe", role: "UI/UX Designer", package: "18 LPA", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop" },
];

export default function PlacementSection() {
  const sectionRef = useRef(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      gsap.fromTo(
        itemsRef.current,
        { scale: 0.9, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: "back.out(1.5)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Alumni Work At</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of successful students who have transformed their careers with us.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stories.map((story, i) => (
            <div 
              key={i} 
              ref={(el) => { if (el) itemsRef.current[i] = el; }}
              className="bg-white p-6 rounded-2xl shadow-[var(--shadow)] text-center border border-gray-100 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-4 border-[var(--first-color)]">
                <Image src={story.image} alt={story.name} fill className="object-cover" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">{story.name}</h3>
              <p className="text-sm font-semibold text-[var(--first-color)] mb-2">{story.role}</p>
              <div className="bg-gray-50 rounded-lg p-3 mt-4">
                <p className="text-sm text-gray-500 mb-1">Placed at</p>
                <p className="font-bold text-gray-900 text-lg">{story.company}</p>
                <p className="text-green-600 font-bold text-sm mt-1">Package: {story.package}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
