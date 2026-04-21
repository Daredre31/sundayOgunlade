import React from "react";
import { Wifi, Lock, Shield, ExternalLink } from "lucide-react";

const projects = [
  {
    icon: Wifi,
    title: "Home Lab Network Setup & Documentation",
    description:
      "Design and configure a segmented home lab network simulating a small office environment with VLANs, subnetting, and basic firewall rules to enforce network security policies.",
    tags: ["Cisco Packet Tracer ", "subnetting", "firewall rules"],
    link: 'https://github.com/Ogunlade-Sunday-Opeyemi',
  },
  {
    icon: Lock,
    title: "Network Traffic Analysis Report",
    description:
      "Capture and analyze live network traffic to identify normal behavior, detect anomalies, and document potential security concerns using Wireshark.",
    tags: ["Wireshark", "Windows/Linux Terminal"],
    link: "https://github.com/Ogunlade-Sunday-Opeyemi",
  },
  {
    icon: Shield,
    title: "Incident Response Simulation Report",
    description:
      "Simulate a real-world attack scenario in a controlled lab environment, detect the attack using a SIEM tool, and respond following a structured incident response process.",
    tags: ["Wazuh SIEM", "Ubuntu Linux", "Kali Linux (attacker machine)"],
    link: "https://github.com/Ogunlade-Sunday-Opeyemi",
  },
];

const Work = () => {
  return (
    <section
      id="work"
      className="min-h-screen bg-zinc-950 flex items-center px-6 md:px-16 lg:px-24 py-24"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Heading */}
        <div className="mb-12">
          <div className="w-8 h-0.5 bg-yellow-500 mb-4" />
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Projects
          </h2>
         
        </div>

        {/* Project List */}
        <div className="flex flex-col gap-4">
          {projects.map(({ icon: Icon, title, description, tags, link }) => (
            <div
              key={title}
              className="flex flex-col md:flex-row md:items-center gap-4 p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-zinc-600 transition-colors duration-200"
            >
              {/* Icon */}
              <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-xl bg-zinc-800">
                <Icon size={20} className="text-purple-400" />
              </div>

              {/* Info */}
              <div className="flex-1 flex flex-col gap-2">
                <h3 className="text-white font-bold text-lg">{title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {description}
                </p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-zinc-400 text-xs font-medium border border-zinc-700 rounded-full px-3 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* View Button */}
              <a
                href={link}
                className="flex-shrink-0 flex items-center gap-1.5 border border-zinc-700 hover:border-zinc-400 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors duration-200 w-fit"
              >
                View <ExternalLink size={13} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
