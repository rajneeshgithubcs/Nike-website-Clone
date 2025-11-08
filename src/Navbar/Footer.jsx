import React from "react";
import { Globe } from "lucide-react"; // optional icon for India section

const Footer = () => {
  return (
    <footer className="w-full bg-white border-t border-gray-200 py-12">
      {/* ---------- Top Section ---------- */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
        {/* Resources */}
        <div>
          <h3 className="text-[15px] font-semibold text-gray-900 mb-4">
            Resources
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="hover:underline cursor-pointer">Find A Store</li>
            <li className="hover:underline cursor-pointer">Become A Member</li>
            <li className="hover:underline cursor-pointer">
              Running Shoe Finder
            </li>
            <li className="hover:underline cursor-pointer">Product Advice</li>
            <li className="hover:underline cursor-pointer">Nike Coaching</li>
            <li className="hover:underline cursor-pointer">Send Us Feedback</li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h3 className="text-[15px] font-semibold text-gray-900 mb-4">Help</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="hover:underline cursor-pointer">Get Help</li>
            <li className="hover:underline cursor-pointer">Order Status</li>
            <li className="hover:underline cursor-pointer">Delivery</li>
            <li className="hover:underline cursor-pointer">Returns</li>
            <li className="hover:underline cursor-pointer">Payment Options</li>
            <li className="hover:underline cursor-pointer">
              Contact Us On Nike.com Inquiries
            </li>
            <li className="hover:underline cursor-pointer">
              Contact Us On All Other Inquiries
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-[15px] font-semibold text-gray-900 mb-4">
            Company
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="hover:underline cursor-pointer">About Nike</li>
            <li className="hover:underline cursor-pointer">News</li>
            <li className="hover:underline cursor-pointer">Careers</li>
            <li className="hover:underline cursor-pointer">Investors</li>
            <li className="hover:underline cursor-pointer">Sustainability</li>
            <li className="hover:underline cursor-pointer">Impact</li>
            <li className="hover:underline cursor-pointer">Report a Concern</li>
          </ul>
        </div>
      </div>

      {/* ---------- Bottom Divider ---------- */}
      <hr className="border-gray-300 mb-6" />

      {/* ---------- Bottom Row ---------- */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center text-gray-600 text-sm space-y-4 md:space-y-0">
        {/* Left Side - Copyright */}
        <p className="text-center md:text-left">
          © 2025 Nike, Inc. All rights reserved
        </p>

        {/* Middle Links */}
        <div className="flex flex-wrap justify-center md:justify-start gap-4">
          <p className="hover:underline cursor-pointer">Guides</p>
          <p className="hover:underline cursor-pointer">Terms of Sale</p>
          <p className="hover:underline cursor-pointer">Terms of Use</p>
          <p className="hover:underline cursor-pointer">Nike Privacy Policy</p>
          <p className="hover:underline cursor-pointer">Privacy Settings</p>
        </div>

        {/* Right Side - Region */}
        <div className="flex items-center gap-1 cursor-pointer">
          <Globe size={16} className="text-gray-700" />
          <span>India</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
