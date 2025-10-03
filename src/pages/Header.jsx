import React from 'react';
import { ChevronDown } from 'lucide-react';
import pantheonLogo from '../assets/pantheonLogo.png'

export default function Header() {
  return (
    <header className="bg-[#0D7D9E] text-white px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="flex flex-col items-center">
          <div className="px-3 py-2 rounded">
            <img src={pantheonLogo} alt="Pantheon Logo" className="h-6" />
          </div>
            
        </div>
      </div>
      <div className="flex items-center gap-2 cursor-pointer">
        <span>Prem User</span>
        <ChevronDown className="w-4 h-4" />
      </div>
    </header>
  );
}
