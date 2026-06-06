import Image from "next/image";
import { BookOpen, Award, Heart, FileText, Settings, PlayCircle } from "lucide-react";
import Link from "next/link";

const purchasedCourses = [
  {
    id: "1",
    title: "MERN Stack Web Development Masterclass",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop",
    progress: 45,
    instructor: "John Doe"
  },
  {
    id: "3",
    title: "Generative AI & Prompt Engineering",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1932&auto=format&fit=crop",
    progress: 10,
    instructor: "Alan Turing"
  }
];

export default function Dashboard() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white p-6 rounded-2xl shadow-[var(--shadow)] border border-gray-100 mb-6">
            <div className="flex flex-col items-center mb-6 text-center">
              <div className="relative w-24 h-24 rounded-full overflow-hidden mb-4 border-4 border-gray-50">
                <Image src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop" alt="Student" fill className="object-cover" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Student Name</h2>
              <p className="text-sm text-gray-500">student@example.com</p>
            </div>
            
            <nav className="space-y-1">
              <a href="#" className="flex items-center space-x-3 px-4 py-3 bg-gray-50 text-[var(--first-color)] font-semibold rounded-lg border-l-4 border-[var(--first-color)]">
                <BookOpen size={20} /> <span>My Courses</span>
              </a>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-[var(--first-color)] font-medium rounded-lg transition-colors">
                <Award size={20} /> <span>Certificates</span>
              </a>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-[var(--first-color)] font-medium rounded-lg transition-colors">
                <Heart size={20} /> <span>Wishlist</span>
              </a>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-[var(--first-color)] font-medium rounded-lg transition-colors">
                <FileText size={20} /> <span>Payment History</span>
              </a>
              <a href="#" className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-gray-50 hover:text-[var(--first-color)] font-medium rounded-lg transition-colors mt-8">
                <Settings size={20} /> <span>Settings</span>
              </a>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="bg-white p-8 rounded-2xl shadow-[var(--shadow)] border border-gray-100">
            <h1 className="text-2xl font-bold text-gray-900 mb-8">My Courses</h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {purchasedCourses.map(course => (
                <div key={course.id} className="border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative h-40 w-full">
                    <Image src={course.image} alt={course.title} fill className="object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-1 hover:text-[var(--first-color)]">
                      <Link href={`/courses/${course.id}`}>{course.title}</Link>
                    </h3>
                    <p className="text-sm text-gray-500 mb-4">{course.instructor}</p>
                    
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-gray-700">Progress</span>
                        <span className="font-bold text-[var(--first-color)]">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-[var(--first-color)] h-2 rounded-full" style={{ width: `${course.progress}%` }}></div>
                      </div>
                    </div>
                    
                    <button className="w-full flex items-center justify-center space-x-2 bg-gray-900 hover:bg-black text-white py-2.5 rounded-lg font-medium transition-colors">
                      <PlayCircle size={18} /> <span>Continue Learning</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 bg-gray-50 border border-gray-200 rounded-xl p-8 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Explore More</h3>
              <p className="text-gray-600 mb-6">Discover new skills and add to your learning library.</p>
              <Link href="/courses" className="inline-block bg-[var(--first-color)] text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90">
                Browse Catalog
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
