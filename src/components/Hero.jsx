import React from "react";
import { Link } from "react-scroll";
import { Shield } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-zinc-950 flex items-center px-6 md:px-16 lg:px-24 pt-24 md:pt-0"
    >
      <div className="max-w-7xl mx-auto w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        {/* ── Left Content ── */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-yellow-600/40 rounded-full px-4 py-1.5 w-fit">
            <Shield size={14} className="text-yellow-500" />
            <span className="text-yellow-500 text-xs font-medium tracking-wide">
              Cybersecurity Expert
            </span>
          </div>

          {/* Name */}
          <div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-none tracking-tight">
              Sunday
            </h1>
            <h1 className="text-5xl md:text-7xl font-black leading-none tracking-tight bg-gradient-to-r from-purple-400 to-yellow-400 bg-clip-text text-transparent">
              Ogunlade
            </h1>
          </div>

          {/* Tagline */}
          <p className="text-zinc-400 text-base md:text-lg max-w-md leading-relaxed">
            I help organizations stay resilient against evolving digital
            threats — through security auditing, pen testing &amp; incident
            response.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4 mt-2">
            <Link
              to="work"
              smooth
              duration={500}
              offset={-80}
              className="cursor-pointer bg-purple-500 hover:bg-purple-600 text-white font-semibold px-6 py-3 rounded-full transition-colors duration-200 flex items-center gap-2"
            >
              View Work 
            </Link>
            <Link
              to="contact"
              smooth
              duration={500}
              offset={-80}
              className="cursor-pointer border border-zinc-600 hover:border-zinc-400 text-white font-semibold px-6 py-3 rounded-full transition-colors duration-200"
            >
              Let's Talk
            </Link>
          </div>
        </div>

        {/* ── Right — Profile Image ── */}
        <div className="relative flex-shrink-0">
          <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full border-2 border-yellow-500/60 overflow-hidden bg-zinc-800">
            {/* Leave src blank — user will add image */}
            <img
              src='/v5.jpg'
              alt="Sunday Ogunlade"
              className="w-full h-full object-cover object-center"
            />
          </div>
          {/* Available badge */}
          <div className="absolute bottom-4 right-0 flex items-center gap-1.5 bg-zinc-900 border border-zinc-700 rounded-full px-3 py-1.5 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white text-xs font-medium">Available</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
