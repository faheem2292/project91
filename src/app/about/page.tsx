import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <>
      <Navbar />
      <section className="pt-24 py-20 bg-gray-100 px-8">
        <div className="max-w-6xl mx-auto md:flex md:items-center gap-12">
          <img
            src="/https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80"
            alt="About Us"
            className="rounded-xl shadow-lg md:w-1/2 mb-8 md:mb-0"
          />
          <div>
            <h2 className="text-4xl font-bold text-purple-600 mb-4">About Us</h2>
            <p className="text-gray-700 mb-2">
              We create simple and stylish websites using Next.js 15 and Tailwind CSS.
            </p>
            <p className="text-gray-700">
              Our designs focus on clarity, responsiveness, and modern aesthetics.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default About;
