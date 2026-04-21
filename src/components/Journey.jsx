import React from "react";

const milestones = [
  {
    year: "2026",
    title: "cybersecurity and ethical hacking(completed)",
    description:
      "studies hand on project cyber  security course ",
  },
  {
    year: "2022",
    title: "HND (higher national diploma) computer science",
    description: "Achieved hnd certificate in computerscience in federal polytechnic Ado ekiti",
  },
  {
    year: "2019",
    title: "ND (national diploma)",
    description:
      "Achieved nd certificate in computerscience in federal polytechnic Ado ekiti",
  },
  
];

const Journey = () => {
  return (
    <section
      id="journey"
      className="min-h-screen bg-zinc-950 flex items-center px-6 md:px-16 lg:px-24 py-24"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Heading */}
        <div className="mb-12">
          <div className="w-8 h-0.5 bg-yellow-500 mb-4" />
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Journey
          </h2>
          <p className="text-zinc-500 text-sm mt-2">Milestones along the way</p>
        </div>

        {/* Timeline */}
        <div className="relative flex flex-col gap-0">
          {/* Vertical line */}
          <div className="absolute left-3 top-2 bottom-2 w-px bg-zinc-800" />

          {milestones.map(({ year, title, description }, idx) => (
            <div key={idx} className="relative flex gap-8 pb-10 last:pb-0">
              {/* Dot */}
              <div className="flex-shrink-0 w-7 h-7 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full border-2 border-purple-500 bg-zinc-950 z-10" />
              </div>

              {/* Content */}
              <div className="flex flex-col gap-1 -mt-0.5">
                <span className="text-yellow-500 text-xs font-bold tracking-widest">
                  {year}
                </span>
                <h3 className="text-white font-bold text-lg">{title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
