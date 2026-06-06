"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Statistics() {
  const statsRef = useRef(null);
  const countersRef = useRef<HTMLHeadingElement[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const stats = [
      { label: "Students", value: 50000, suffix: "+" },
      { label: "Courses", value: 500, suffix: "+" },
      { label: "Trainers", value: 200, suffix: "+" },
      { label: "Placement Rate", value: 95, suffix: "%" },
    ];

    const ctx = gsap.context(() => {
      countersRef.current.forEach((counter, i) => {
        if(!counter) return;
        const targetValue = stats[i].value;
        const targetObj = { val: 0 };
        
        gsap.to(targetObj, {
          val: targetValue,
          duration: 2.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
          },
          onUpdate: function () {
            counter.innerHTML = Math.floor(targetObj.val) + stats[i].suffix;
          }
        });
      });
    }, statsRef);

    return () => ctx.revert();
  }, []);

  const data = [
    { label: "Students" },
    { label: "Courses" },
    { label: "Trainers" },
    { label: "Placement Rate" },
  ];

  return (
    <section ref={statsRef} className="py-20 bg-gray-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {data.map((stat, i) => (
            <div key={i} className="p-6 bg-white rounded-2xl shadow-[var(--shadow)] hover:-translate-y-2 transition-transform duration-300 border border-gray-100">
              <h2 
                ref={(el) => { if(el) countersRef.current[i] = el; }} 
                className="text-4xl md:text-5xl font-extrabold text-[var(--first-color)] mb-2"
              >
                0
              </h2>
              <p className="text-gray-600 font-medium text-lg">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
