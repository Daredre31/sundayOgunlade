import React from "react";
import { Shield, Lock, Eye, Server } from "lucide-react";

const specialties = [
  { label: "Threat Analysis", icon: Shield },
  { label: "Pen Testing", icon: Lock },
  { label: "Security Auditing", icon: Eye },
  { label: "Incident Response", icon: Server },
];

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen bg-zinc-950 flex items-center px-6 md:px-16 lg:px-24 py-24"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row gap-12 md:gap-20">
          {/* ── Left Label ── */}
          <div className="md:w-52 flex-shrink-0">
            <div className="w-8 h-0.5 bg-yellow-500 mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-white">
              About
            </h2>
          </div>

          {/* ── Right Content ── */}
          <div className="flex-1 flex flex-col gap-8">
            {/* Bio */}
            <div className="flex flex-col gap-5">
              <p className="text-zinc-300 text-base md:text-lg leading-relaxed">
                I'm{" "}
                <span className="text-white font-bold">Sunday Ogunlade</span>,
                a cybersecurity professional with deep expertise in protecting
                organizations from evolving digital threats. My work spans
                vulnerability assessments, penetration testing, and building
                robust security architectures.
              </p>
              <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
                I'm driven by the belief that great security is invisible — it
                empowers people and businesses to operate with confidence. I stay
                ahead of emerging threats by continuously learning and sharing
                knowledge with the community.
              </p>
            </div>

            {/* Specialty Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {specialties.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex flex-col items-center justify-center gap-3 p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-purple-500/40 transition-colors duration-200"
                >
                  <Icon size={22} className="text-purple-400" />
                  <span className="text-zinc-300 text-sm font-medium text-center">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
