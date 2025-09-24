const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-20">
      <div className="max-w-6xl mx-auto text-center">
        <p>© 2025 MyWebsite. All rights reserved.</p>
        <div className="flex justify-center gap-4 mt-2">
          <a href="#" className="hover:text-purple-400 transition">Facebook</a>
          <a href="#" className="hover:text-purple-400 transition">Twitter</a>
          <a href="#" className="hover:text-purple-400 transition">Instagram</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
