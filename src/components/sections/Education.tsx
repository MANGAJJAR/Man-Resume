import React from 'react';
import { portfolioData } from '@/data';

const Education = () => {
  return (
    <section
      id="education"
      className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24"
      aria-label="Education and certifications"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-navy/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-lightest lg:sr-only">
          Education
        </h2>
      </div>
      <div>
        <ol className="group/list">
          {portfolioData.education.map((edu, index) => (
            <li key={index} className="mb-12">
              <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-blue-900/10 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
                <header
                  className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate sm:col-span-2"
                  aria-label={edu.period}
                >
                  {edu.period}
                </header>
                <div className="z-10 sm:col-span-6">
                  <h3 className="font-medium leading-snug text-slate-lightest">
                    <div>
                      <span className="inline-flex items-baseline font-medium leading-tight text-slate-lightest text-base">
                        {edu.degree}
                      </span>
                    </div>
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-light">
                    {edu.institution}
                  </p>
                  <p className="mt-1 text-sm text-slate">
                    {edu.location}
                  </p>
                </div>
              </div>
            </li>
          ))}
          {portfolioData.certifications && portfolioData.certifications.length > 0 && (
            <li className="mb-12">
              <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-blue-900/10 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
                <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate sm:col-span-2">
                  Certifications
                </header>
                <div className="z-10 sm:col-span-6">
                  <h3 className="font-medium leading-snug text-slate-lightest">
                    <div>
                      <span className="inline-flex items-baseline font-medium leading-tight text-slate-lightest text-base">
                        Professional Certifications
                      </span>
                    </div>
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate" aria-label="Certifications list">
                    {portfolioData.certifications.map((cert, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="mr-2 text-teal">▹</span>
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          )}
        </ol>
      </div>
    </section>
  );
};

export default Education;

