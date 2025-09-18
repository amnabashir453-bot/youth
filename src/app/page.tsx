"use client";

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="bg-green-600 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-bold">AmnaBashir Agency</h1>
          <ul className="flex space-x-6 font-medium">
            <li><a href="#home" className="hover:text-yellow-300">Home</a></li>
            <li><a href="#about" className="hover:text-yellow-300">About</a></li>
            <li><a href="#services" className="hover:text-yellow-300">Services</a></li>
            <li><a href="#portfolio" className="hover:text-yellow-300">Portfolio</a></li>
            <li><a href="#blog" className="hover:text-yellow-300">Blog</a></li>
            <li><a href="#team" className="hover:text-yellow-300">Team</a></li>
            <li><a href="#contact" className="hover:text-yellow-300">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section with Image */}
      <section id="home" className="text-center py-20 px-6 bg-green-700 text-white">
        <img
          src="/agency.jpg"
          alt="Agency"
          className="mx-auto rounded-lg shadow-lg mb-8 w-3/4"
        />
        <h2 className="text-5xl font-bold mb-4">Welcome to AmnaBashir Agency</h2>
        <p className="max-w-3xl mx-auto text-lg">
          We are a global creative studio delivering world-class digital solutions, 
          marketing strategies, and innovative ideas that transform brands. 
          Our mission is to empower businesses to shine on a global stage.
        </p>
        <button className="mt-8 px-8 py-3 bg-white text-green-700 rounded-lg font-semibold hover:bg-gray-100">
          Explore More
        </button>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-100 text-center">
        <h3 className="text-3xl font-bold mb-6">About Us</h3>
        <p className="max-w-4xl mx-auto text-gray-700 text-lg leading-relaxed">
          AmnaBashir Agency was founded with a passion for design and technology. 
          Over the years, we’ve worked with startups, enterprises, and global brands 
          to help them build meaningful digital experiences. <br /> <br />
          Our values are rooted in creativity, trust, and excellence. We combine strategy, 
          technology, and design to craft solutions that deliver real results.
        </p>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 max-w-7xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12">Our Services</h3>
        <div className="grid md:grid-cols-3 gap-10 text-center">
          <div className="bg-white p-8 shadow-lg rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Web Development</h4>
            <p>We build responsive, fast, and stylish websites that engage audiences worldwide.</p>
          </div>
          <div className="bg-white p-8 shadow-lg rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Digital Marketing</h4>
            <p>SEO, content marketing, and paid campaigns to grow your online presence.</p>
          </div>
          <div className="bg-white p-8 shadow-lg rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Creative Design</h4>
            <p>Logos, branding, and creative visuals that leave a lasting impact.</p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-6 bg-gray-100 text-center">
        <h3 className="text-3xl font-bold mb-6">Our Portfolio</h3>
        <p className="max-w-3xl mx-auto text-gray-700 mb-12">
          Here’s a showcase of some of our most successful projects across various industries.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white shadow rounded-lg p-6">🌐 E-commerce Platform</div>
          <div className="bg-white shadow rounded-lg p-6">📱 Mobile App Design</div>
          <div className="bg-white shadow rounded-lg p-6">🎨 Branding Campaign</div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">Latest Blog Posts</h3>
        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-2">Future of Digital Marketing</h4>
            <p className="text-gray-600">Trends shaping the next generation of online business.</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-2">Web Design Best Practices</h4>
            <p className="text-gray-600">Learn how to make your website both beautiful and fast.</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-2">Startup Growth Hacks</h4>
            <p className="text-gray-600">Smart strategies to scale your business with limited budget.</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 px-6 bg-gray-100 text-center">
        <h3 className="text-3xl font-bold mb-6">Meet Our Team</h3>
        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-2">Amna Bashir</h4>
            <p className="text-gray-600">Founder & CEO</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-2">John Smith</h4>
            <p className="text-gray-600">Lead Developer</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-2">Sarah Lee</h4>
            <p className="text-gray-600">Marketing Head</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-green-700 text-white text-center">
        <h3 className="text-3xl font-bold mb-6">Contact Us</h3>
        <form className="max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded mb-4 text-black"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded mb-4 text-black"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 rounded mb-4 text-black"
          ></textarea>
          <button className="w-full bg-white text-green-700 py-3 font-semibold rounded hover:bg-gray-100">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>© 2025 AmnaBashir Agency. All rights reserved.</p>
      </footer>
    </div>
  );
}
