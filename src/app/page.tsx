import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <section className="pt-24 bg-gray-50">
      
        <div className="relative h-[80vh] bg-[url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1470&q=80')] bg-cover bg-center flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative text-center text-white px-4">
            <h1 className="text-5xl font-bold mb-4">Welcome to FreshSite</h1>
            <p className="mb-6 text-lg max-w-xl mx-auto">A fresh, clean, and modern website built with Next.js 15 + Tailwind CSS.</p>
          </div>
        </div>

       
        <div className="max-w-6xl mx-auto py-20 px-8 grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transition transform">
            <h3 className="text-xl font-bold mb-2">Fast</h3>
            <p className="text-gray-600">Optimized for speed and performance.</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transition transform">
            <h3 className="text-xl font-bold mb-2">Responsive</h3>
            <p className="text-gray-600">Looks great on desktop, tablet, and mobile.</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl hover:scale-105 transition transform">
            <h3 className="text-xl font-bold mb-2">Simple</h3>
            <p className="text-gray-600">Clean structure for easy maintenance.</p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default Home;
