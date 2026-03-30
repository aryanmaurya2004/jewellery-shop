import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-10 pb-5 px-5">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-500">Royal Gems</h2>
          <p className="mt-3 text-gray-400 text-sm">
            Premium jewellery collection with timeless elegance. Discover beauty
            that lasts forever.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-3">
            Quick Links
          </h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-yellow-500 cursor-pointer">Home</li>
            <li className="hover:text-yellow-500 cursor-pointer">Shop</li>
            <li className="hover:text-yellow-500 cursor-pointer">About</li>
            <li className="hover:text-yellow-500 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-3">
            Categories
          </h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-yellow-500 cursor-pointer">Gold Rings</li>
            <li className="hover:text-yellow-500 cursor-pointer">Necklaces</li>
            <li className="hover:text-yellow-500 cursor-pointer">Bracelets</li>
            <li className="hover:text-yellow-500 cursor-pointer">Earrings</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-3">
            Contact Us
          </h3>
          <p className="text-gray-400 text-sm">📍 Prayagraj, India</p>
          <p className="text-gray-400 text-sm mt-2">📞 +91 9876543210</p>
          <p className="text-gray-400 text-sm mt-2">✉ info@royalgems.com</p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4 text-xl">
            <FaFacebook className="hover:text-yellow-500 cursor-pointer" />
            <FaInstagram className="hover:text-yellow-500 cursor-pointer" />
            <FaTwitter className="hover:text-yellow-500 cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
        © 2026 Royal Gems. All Rights Reserved.
      </div>
    </footer>
  );
}