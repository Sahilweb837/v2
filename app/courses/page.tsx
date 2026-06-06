import { courses } from "@/data/courses";
import Image from "next/image";
import Link from "next/link";
import { Star, Clock, User, Search, Filter } from "lucide-react";

export default function CoursesPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      {/* Header */}
      <div className="bg-gray-900 text-white py-16 mb-12 mt-[-2rem]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Explore Our Courses</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover the perfect course to advance your career. Learn from industry experts at your own pace.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filter */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white p-6 rounded-2xl shadow-[var(--shadow)] border border-gray-100">
            <h3 className="font-bold text-lg mb-4 flex items-center"><Filter size={20} className="mr-2" /> Filters</h3>
            
            <div className="mb-6">
              <h4 className="font-semibold mb-3 text-gray-700">Categories</h4>
              <div className="space-y-2">
                {["All Courses", "Development", "Data Science", "AI", "Digital Marketing"].map(cat => (
                  <label key={cat} className="flex items-center space-x-2 cursor-pointer">
                    <input type="checkbox" className="rounded text-[var(--first-color)] focus:ring-[var(--first-color)]" defaultChecked={cat === "All Courses"} />
                    <span className="text-gray-600">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-gray-700">Level</h4>
              <div className="space-y-2">
                {["Beginner", "Intermediate", "Advanced"].map(level => (
                  <label key={level} className="flex items-center space-x-2 cursor-pointer">
                    <input type="checkbox" className="rounded text-[var(--first-color)] focus:ring-[var(--first-color)]" />
                    <span className="text-gray-600">{level}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Search Bar */}
          <div className="bg-white p-2 rounded-xl shadow-[var(--shadow)] border border-gray-100 mb-8 flex items-center">
            <div className="pl-4 text-gray-400"><Search size={20} /></div>
            <input 
              type="text" 
              placeholder="Search for courses..." 
              className="w-full py-3 px-4 focus:outline-none text-gray-700"
            />
            <button className="bg-[var(--first-color)] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Search
            </button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div key={course.id} className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:shadow-xl transition-shadow duration-300 flex flex-col group">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image 
                    src={course.image} 
                    alt={course.title} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-xs font-bold px-3 py-1 rounded-full text-gray-800 shadow-sm">
                    {course.category}
                  </div>
                </div>
                <div className="p-5 flex flex-col flex-grow">
                  <div className="flex justify-between items-center mb-2">
                    <span className="flex items-center text-sm text-yellow-500 font-medium">
                      <Star size={16} className="fill-current mr-1" /> {course.rating} <span className="text-gray-400 ml-1 font-normal">({course.reviews})</span>
                    </span>
                    <span className="text-[var(--first-color)] font-bold text-lg">{course.price}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 hover:text-[var(--first-color)] transition-colors">
                    <Link href={`/courses/${course.id}`}>{course.title}</Link>
                  </h3>
                  <div className="flex items-center text-gray-500 text-sm mb-4 space-x-4">
                    <span className="flex items-center"><User size={14} className="mr-1" /> {course.instructor}</span>
                    <span className="flex items-center"><Clock size={14} className="mr-1" /> {course.duration}</span>
                  </div>
                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <Link 
                      href={`/courses/${course.id}`}
                      className="w-full block text-center bg-gray-50 hover:bg-[var(--first-color)] hover:text-white text-[var(--first-color)] font-semibold py-2.5 rounded-lg transition-colors border border-transparent hover:border-[var(--first-color)]"
                    >
                      View Course
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
