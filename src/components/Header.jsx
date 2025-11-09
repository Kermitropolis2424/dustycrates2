import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { toast } = useToast();

  const handleSearch = (e) => {
    e.preventDefault();
    toast({
      title: "🚧 Search Coming Soon!",
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };
  
  const navLinkStyle = {
    color: '#FFFFFF'
  };

  const activeNavLinkStyle = {
    color: '#B22222'
  };

  return (
    <header className="bg-black text-white border-b-4 border-red-accent sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <NavLink to="/">
            <h1 className="logo-font text-5xl md:text-6xl tracking-tight">
              DUSTY CRATES
            </h1>
          </NavLink>
          <form onSubmit={handleSearch} className="hidden md:flex items-center gap-2">
            <input
              type="text"
              placeholder="SEARCH..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input text-black w-48"
            />
            <button type="submit" className="bg-red-accent p-2 hover:bg-opacity-80 transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </form>
        </div>
        <div className="border-t border-white pt-2">
          <p className="text-sm tracking-widest mb-2 georgia-font">THE OFFICIAL RECORD OF HIP-HOP CULTURE</p>
          <nav className="flex gap-6 text-sm font-bold tracking-wider uppercase">
            <NavLink to="/" style={({ isActive }) => isActive ? activeNavLinkStyle : navLinkStyle} className="hover:text-red-accent transition-colors">
              Home
            </NavLink>
            <NavLink to="/archives" style={({ isActive }) => isActive ? activeNavLinkStyle : navLinkStyle} className="hover:text-red-accent transition-colors">
              The Archives
            </NavLink>
            <NavLink to="/fresh-produce" style={({ isActive }) => isActive ? activeNavLinkStyle : navLinkStyle} className="hover:text-red-accent transition-colors">
              Fresh Produce
            </NavLink>
            <NavLink to="/the-cipher" style={({ isActive }) => isActive ? activeNavLinkStyle : navLinkStyle} className="hover:text-red-accent transition-colors">
              The Cipher
            </NavLink>
             <NavLink to="/about" style={({ isActive }) => isActive ? activeNavLinkStyle : navLinkStyle} className="hover:text-red-accent transition-colors">
              About
            </NavLink>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
