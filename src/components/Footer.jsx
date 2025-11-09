import React from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

const Footer = () => {
  const { toast } = useToast();

  const showToast = (e) => {
    // Check if it's a link that should have a toast
    const target = e.target.closest('a');
    if (target && ['/contact', '/submissions'].includes(target.pathname)) {
        e.preventDefault();
        toast({
            title: "🚧 Page Coming Soon!",
            description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
        });
    }
  };


  return (
    <footer className="bg-black text-white mt-6">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs tracking-widest georgia-font uppercase" onClickCapture={showToast}>
          <Link to="/about" className="hover:text-red-accent transition-colors">
            About Us
          </Link>
          <Link to="/contact" className="hover:text-red-accent transition-colors">
            Contact
          </Link>
          <Link to="/submissions" className="hover:text-red-accent transition-colors">
            Submission Guidelines
          </Link>
        </div>
        <div className="mt-3 pt-3 border-t border-gray-700">
          <p className="text-xs georgia-font">© 2025 DUSTY CRATES. ALL RIGHTS RESERVED.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
