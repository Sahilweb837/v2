"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { Star, Clock, User, ArrowRight } from "lucide-react";

const courses = [
  {
    id: "1",
    title: "MERN Stack Web Development Masterclass",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop",
    instructor: "John Doe",
    duration: "12 Weeks",
    rating: 4.8,
    price: "$99",
  },
  {
    id: "2",
    title: "Data Science & Machine Learning with Python",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    instructor: "Jane Smith",
    duration: "16 Weeks",
    rating: 4.9,
    price: "$129",
  },
  {
    id: "3",
    title: "Generative AI & Prompt Engineering",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1932&auto=format&fit=crop",
    instructor: "Alan Turing",
    duration: "8 Weeks",
    rating: 5.0,
    price: "$89",
  },
];

export default function FeaturedCourses() {
  const sectionRef = useRef(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardsRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Courses</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our top-rated courses and start learning today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div 
              key={course.id}
              ref={(el) => { if (el) cardsRef.current[index] = el; }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 hover:shadow-2xl transition-shadow duration-300 group flex flex-col"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image 
                  src={course.image} 
                  alt={course.title} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-center mb-3">
                  <span className="flex items-center text-sm text-yellow-500 font-medium">
                    <Star size={16} className="fill-current mr-1" /> {course.rating}
                  </span>
                  <span className="text-[var(--first-color)] font-bold text-xl">{course.price}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-[var(--first-color)] transition-colors">
                  <Link href={`/courses/${course.id}`}>{course.title}</Link>
                </h3>
                <div className="flex items-center text-gray-600 text-sm mb-6 space-x-4">
                  <span className="flex items-center"><User size={16} className="mr-1" /> {course.instructor}</span>
                  <span className="flex items-center"><Clock size={16} className="mr-1" /> {course.duration}</span>
                </div>
                <div className="mt-auto">
                  <Link 
                    href={`/courses/${course.id}`}
                    className="w-full block text-center bg-gray-50 hover:bg-[var(--first-color)] hover:text-white text-[var(--first-color)] border border-[var(--first-color)] font-semibold py-3 rounded-lg transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/courses" className="inline-flex items-center text-[var(--first-color)] font-bold hover:underline text-lg">
            View All Courses <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}
