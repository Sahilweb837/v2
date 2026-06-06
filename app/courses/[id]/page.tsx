import { courses } from "@/data/courses";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Star, Clock, User, CheckCircle, PlayCircle, BarChart, Award } from "lucide-react";
import CurriculumAccordion from "@/components/courses/CurriculumAccordion";

export async function generateStaticParams() {
  return courses.map((course) => ({
    id: course.id,
  }));
}

export default async function CourseDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const course = courses.find((c) => c.id === resolvedParams.id);

  if (!course) {
    notFound();
  }

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Hero Section */}
      <div className="bg-gray-900 text-white py-16 mt-[-2rem]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <div className="inline-block bg-[var(--first-color)] text-sm font-bold px-3 py-1 rounded-full mb-4">
              {course.category}
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight">{course.title}</h1>
            <p className="text-xl text-gray-300 mb-8">{course.description}</p>
            
            <div className="flex flex-wrap items-center gap-6 text-sm mb-8">
              <span className="flex items-center text-yellow-500 font-medium">
                <Star size={18} className="fill-current mr-2" /> {course.rating} ({course.reviews} reviews)
              </span>
              <span className="flex items-center text-gray-300"><User size={18} className="mr-2" /> {course.instructor}</span>
              <span className="flex items-center text-gray-300"><Clock size={18} className="mr-2" /> {course.duration}</span>
              <span className="flex items-center text-gray-300"><BarChart size={18} className="mr-2" /> All Levels</span>
            </div>
          </div>
          
          <div className="w-full md:w-1/3">
            <div className="bg-white rounded-2xl p-6 shadow-2xl text-gray-900 relative mt-4 md:mt-0">
              <div className="relative h-48 w-full rounded-xl overflow-hidden mb-6">
                <Image src={course.image} alt={course.title} fill className="object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/10 transition-colors cursor-pointer">
                  <PlayCircle size={64} className="text-white opacity-80" />
                </div>
              </div>
              <div className="text-4xl font-extrabold text-[var(--first-color)] mb-4">{course.price}</div>
              <button className="w-full bg-[var(--first-color)] text-white py-4 rounded-xl font-bold text-lg mb-3 hover:opacity-90 transition-opacity shadow-[0_4px_14px_0_rgba(255,85,50,0.39)]">
                Enroll Now
              </button>
              <p className="text-center text-sm text-gray-500 mb-4">30-Day Money-Back Guarantee</p>
              
              <ul className="space-y-3 text-sm font-medium text-gray-700 mt-6 pt-6 border-t border-gray-100">
                <li className="flex items-center"><Award className="mr-3 text-[var(--first-color)]" size={18} /> Certificate of completion</li>
                <li className="flex items-center"><PlayCircle className="mr-3 text-[var(--first-color)]" size={18} /> 40+ hours on-demand video</li>
                <li className="flex items-center"><CheckCircle className="mr-3 text-[var(--first-color)]" size={18} /> Lifetime access</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
          {/* What you'll learn */}
          <div className="bg-gray-50 rounded-2xl p-8 mb-12 border border-gray-100">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">What you'll learn</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {course.outcomes.map((outcome, idx) => (
                <div key={idx} className="flex items-start">
                  <CheckCircle className="text-[var(--first-color)] mr-3 flex-shrink-0 mt-1" size={18} />
                  <span className="text-gray-700">{outcome}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Curriculum */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Curriculum</h2>
            <CurriculumAccordion curriculum={course.curriculum} />
          </div>

          {/* Instructor */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Instructor</h2>
            <div className="flex items-start gap-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <div className="relative w-24 h-24 rounded-full overflow-hidden flex-shrink-0">
                <Image src={course.instructorImage} alt={course.instructor} fill className="object-cover" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">{course.instructor}</h3>
                <p className="text-[var(--first-color)] font-medium mb-4">Senior Developer & Educator</p>
                <p className="text-gray-600">
                  With over 10 years of experience in the industry, {course.instructor} has taught over 100,000 students worldwide. 
                  Passionate about simplifying complex concepts and helping students achieve their career goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
