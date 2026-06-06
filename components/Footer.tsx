export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <h3 className="text-3xl font-bold text-[var(--first-color)] mb-6">SkillCampus</h3>
          <p className="text-gray-400 leading-relaxed">
            Premium online learning platform to build your career with industry experts. Transform your life through education.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-6 text-xl">Quick Links</h4>
          <ul className="space-y-3 text-gray-400">
            <li><a href="/courses" className="hover:text-[var(--first-color)] transition-colors">All Courses</a></li>
            <li><a href="/about" className="hover:text-[var(--first-color)] transition-colors">About Us</a></li>
            <li><a href="/blog" className="hover:text-[var(--first-color)] transition-colors">Blog</a></li>
            <li><a href="/contact" className="hover:text-[var(--first-color)] transition-colors">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-6 text-xl">Categories</h4>
          <ul className="space-y-3 text-gray-400">
            <li><a href="/courses?category=dev" className="hover:text-[var(--first-color)] transition-colors">Web Development</a></li>
            <li><a href="/courses?category=ds" className="hover:text-[var(--first-color)] transition-colors">Data Science</a></li>
            <li><a href="/courses?category=ai" className="hover:text-[var(--first-color)] transition-colors">AI & ML</a></li>
            <li><a href="/courses?category=marketing" className="hover:text-[var(--first-color)] transition-colors">Digital Marketing</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-6 text-xl">Newsletter</h4>
          <p className="text-gray-400 mb-6">Subscribe to get the latest updates and offers.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="px-4 py-3 w-full rounded-l-md text-gray-900 focus:outline-none" 
            />
            <button className="bg-[var(--first-color)] px-6 py-3 rounded-r-md hover:opacity-90 font-semibold transition-opacity">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} SkillCampus Academy. All rights reserved.</p>
      </div>
    </footer>
  );
}
