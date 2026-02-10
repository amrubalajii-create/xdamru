
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold serif mb-6">Plastic Waste in India</h3>
            <p className="text-gray-400 max-w-md mb-6 leading-relaxed">
              This website aims to raise awareness of the plastic pollution problem India faces, highlighting the main causes and encouraging the audience to raise awareness and/or help prevent this problem worldwide.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 hover:text-nature-green cursor-pointer" />
              <Twitter className="w-5 h-5 hover:text-nature-green cursor-pointer" />
              <Instagram className="w-5 h-5 hover:text-nature-green cursor-pointer" />
              <Youtube className="w-5 h-5 hover:text-nature-green cursor-pointer" />
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase text-sm tracking-wider">Quick Links</h4>
            <ul className="space-y-3 text-gray-400">
              <li><Link to="/problem" className="hover:text-white">The Problem</Link></li>
              <li><Link to="/impacts" className="hover:text-white">Impacts</Link></li>
              <li><Link to="/solutions" className="hover:text-white">What is Being Done</Link></li>
              <li><Link to="/action" className="hover:text-white">Take Action</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-sm tracking-wider">Resources</h4>
            <ul className="space-y-3 text-gray-400">
              <li><Link to="/sources" className="hover:text-white">Sources & Research</Link></li>
              <li><a href="https://theoceancleanup.com/donate/" className="hover:text-white">Donate to Ocean Cleanup</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-zinc-800 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Plastic Waste Awareness Platform. Leading to a more sustainable future.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
