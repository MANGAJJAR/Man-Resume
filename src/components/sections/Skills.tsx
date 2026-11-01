import React from 'react';
import { portfolioData } from '@/data';

const Skills = () => {
  return (
    <section
      id="skills"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="Skills"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-navy/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-lightest lg:sr-only">
          Skills
        </h2>
      </div>
      <div className="space-y-6">
        {portfolioData.skills.map((group, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate/10 bg-navy-light/30 p-5 transition hover:border-slate/20"
          >
            <h3 className="text-xs font-bold tracking-widest uppercase text-slate-light mb-3">
              {group.category}
            </h3>
            <ul className="flex flex-wrap" aria-label={`${group.category} skills`}>
              {group.items.map((item) => (
                <li key={item} className="mr-1.5 mt-2">
                  <div className="flex items-center rounded-full bg-teal/10 px-3 py-1 text-xs font-medium leading-5 text-teal">
                    {item}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;

