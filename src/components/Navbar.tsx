import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md py-4 px-8 fixed w-full z-10">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold text-purple-600">MyWebsite</div>
        <div className="flex gap-6">
          <Link href="/" className="hover:text-purple-600 transition">Home</Link>
          <Link href="/about" className="hover:text-purple-600 transition">About</Link>
          <Link href="/contact" className="hover:text-purple-600 transition">Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
