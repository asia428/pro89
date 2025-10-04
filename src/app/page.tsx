import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 border-b border-gray-200">
        <h1 className="text-2xl font-extrabold text-gray-900">MyPortfolio</h1>
        <nav className="hidden md:flex space-x-8 font-medium">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/projects" className="hover:underline">Projects</Link>
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/contact" className="hover:underline">Contact</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-center px-8 py-20">
        
        {/* Left Content */}
        <div className="flex-1 text-center md:text-left space-y-6">
          <h2 className="text-4xl md:text-6xl font-bold">
            Hi, I'm <span className="text-blue-600">John Doe</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-lg">
            A passionate web developer crafting clean and modern websites
            using Next.js and Tailwind CSS.
          </p>
          <div className="space-x-4">
            <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
              View Projects
            </button>
            <button className="px-6 py-3 border border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition">
              Contact Me
            </button>
          </div>
        </div>

        {/* Right Profile Image */}
        <div className="flex-1 mt-10 md:mt-0 flex justify-center">
          <img
            src="profile.jpg"
            alt="Profile"
            className="w-72 h-72 rounded-full object-cover shadow-lg border-4 border-blue-600"
          />
        </div>
      </section>
    </div>
  );
}
