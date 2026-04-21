import React from "react";

const skills = [
  { label: "Network Security", level: 100 },
  { label: "Penetration Testing", level: 100 },
  { label: "Python", level: 100 },
  { label: "SIEM & Monitoring", level: 100 },
  { label: "Cloud Security", level: 100 },
  { label: "Malware Analysis", level: 100 },
  { label: "Cryptography", level: 100},
  { label: "Incident Response", level: 100},
];

const SkillBar = ({ label, level }) => (
  <div className="flex flex-col gap-2">
    <div className="flex items-center justify-between">
      <span className="text-zinc-300 text-sm font-medium">{label}</span>
      <span className="text-zinc-500 text-sm"></span>
    </div>
    <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
      <div
        className="h-full bg-purple-500 rounded-full w-full"
       
      />
    </div>
  </div>
);

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen bg-zinc-950 flex items-center px-6 md:px-16 lg:px-24 py-24"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col md:flex-row gap-12 md:gap-20">
          {/* ── Left Label ── */}
          <div className="md:w-52 flex-shrink-0">
            <div className="w-8 h-0.5 bg-yellow-500 mb-4" />
            <h2 className="text-4xl md:text-5xl font-black text-white">
              Skills
            </h2>
           
          </div>

          {/* ── Right Grid ── */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-7">
            {skills.map((skill) => (
              <SkillBar key={skill.label} {...skill} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
