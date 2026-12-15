import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  CODING_PROFILES,
  DSA_TOPICS,
  FEATURED_PROJECTS,
  HERO_BANNER_IMAGE,
  PROFILE_FACTS,
  PROFILE_INFO,
  PROGRAMMING_ACHIEVEMENTS,
  ProjectItem,
  SKILL_CARDS,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { GitHubIcon, InstagramIcon, LinkedInIcon, XSocialIcon } from './SocialIcons';

interface IndexViewProps {
  onOpenContact: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onOpenResume: () => void;
}

export function IndexView({
  onOpenContact,
  onSelectProject,
  onOpenResume,
}: IndexViewProps) {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. Full-Bleed Alpine Hero Banner — seamlessly shares background with the transparent navbar until scrolled */}
      <section
        id="home"
        aria-label="Introduction"
        className="relative w-full min-h-[500px] sm:min-h-[560px] flex flex-col justify-between overflow-hidden"
      >
        <ResilientImage
          src={HERO_BANNER_IMAGE}
          alt="Painted alpine pine valley with snow-capped mountain peaks and a wooden firewatch lookout tower"
          fallbackTitle={PROFILE_INFO.brandName}
          priority
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Measured top & bottom contrast scrim keeping natural alpine colors intact */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70"
          aria-hidden="true"
        />

        {/* Centered Hero Content padded below the floating transparent navbar */}
        <div className="relative z-10 flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 pt-24 sm:pt-32 pb-10 flex flex-col items-center justify-center text-center">
          <p className="font-mono text-sm sm:text-base text-white/95 hero-subtitle-shadow">
            {PROFILE_INFO.greeting}
          </p>
          <h1 className="mt-2 max-w-full font-mono font-bold text-2xl sm:text-5xl md:text-[3.5rem] tracking-tight text-white hero-title-shadow break-words">
            {PROFILE_INFO.heroName}
          </h1>
          <p className="mt-2.5 font-mono font-bold text-base sm:text-xl text-white/95 hero-subtitle-shadow">
            {PROFILE_INFO.role}
          </p>
          <p className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-white/95 hero-subtitle-shadow">
            {PROFILE_INFO.heroBio}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex items-center gap-2 px-6 py-2.5 font-mono text-xs sm:text-sm font-bold rounded-md bg-white text-[#181c20] border border-white hover:bg-[#181c20] hover:text-white hover:border-[#181c20] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore My Work
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs sm:text-sm font-bold rounded-md bg-black/50 text-white border border-white/80 hover:bg-black/75 transition-colors duration-150 backdrop-blur-[2px] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Download Resume
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Location & Discipline Line anchored cleanly at the base of the hero */}
        <div className="relative z-10 px-6 py-3.5 border-t border-white/15 bg-black/30 backdrop-blur-[2px] text-center">
          <p className="font-mono text-xs sm:text-[13px] tracking-wide text-white/90">
            <span>{PROFILE_INFO.location}</span>
            <span className="mx-2.5 text-white/55" aria-hidden="true">
              ·
            </span>
            <span>{PROFILE_INFO.discipline}</span>
          </p>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-4 space-y-12">
        {/* 2. About Me Section — Asymmetric 2-Column Layout mirroring Contact Page */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left Narrow Column: Profile Table + Quote Card + Social Links */}
          <div className="lg:col-span-5 min-w-0 flex flex-col gap-6">
            <div className="bg-white border border-neutral-300 rounded-md p-4 sm:p-6 min-w-0">
              <h2 className="font-mono font-bold text-xl text-[#181c20] mb-4">Quick Profile</h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse font-mono text-sm">
                  <thead>
                    <tr className="bg-[#1f2428] text-white text-left">
                      <th className="py-2.5 px-3 font-bold border border-[#1f2428] w-[38%]">
                        Field
                      </th>
                      <th className="py-2.5 px-3 font-bold border border-[#1f2428]">Detail</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PROFILE_FACTS.map((fact) => (
                      <tr key={fact.label}>
                        <td className="py-2.5 px-3 text-neutral-700 border border-neutral-200">
                          {fact.label}
                        </td>
                        <td className="py-2.5 px-3 text-[#181c20] border border-neutral-200">
                          {fact.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white border border-neutral-300 rounded-md px-6 py-6 text-center">
              <p className="font-mono font-bold text-sm leading-relaxed text-[#181c20]">
                {PROFILE_INFO.quote}
              </p>
            </div>

            <div className="bg-white border border-neutral-300 rounded-md px-6 py-5 flex items-center justify-center gap-7">
              <a
                href={PROFILE_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-neutral-500 hover:text-[#181c20] hover:bg-neutral-100 transition-colors"
              >
                <GitHubIcon className="w-5 h-5" />
              </a>
              <a
                href={PROFILE_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-neutral-500 hover:text-[#181c20] hover:bg-neutral-100 transition-colors"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>
              <a
                href={PROFILE_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram profile"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-neutral-500 hover:text-[#181c20] hover:bg-neutral-100 transition-colors"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
              <a
                href={PROFILE_INFO.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X profile"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-neutral-500 hover:text-[#181c20] hover:bg-neutral-100 transition-colors"
              >
                <XSocialIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Right Wider Column: A little about me + 3 Highlights */}
          <div className="lg:col-span-7 min-w-0 bg-white border border-neutral-300 rounded-md p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <h2
                id="about-heading"
                className="font-mono font-bold text-2xl sm:text-[1.75rem] text-[#181c20]"
              >
                A little about me
              </h2>

              <div className="mt-5 space-y-4 text-[15px] sm:text-base leading-7 text-neutral-700 max-w-[65ch]">
                <p className="text-[#181c20] font-medium">{PROFILE_INFO.aboutLead}</p>
                <p>{PROFILE_INFO.aboutSecondary}</p>
              </div>
            </div>

            {/* Three Highlights: CSE Student | 200+ LeetCode problems | 3+ Projects */}
            <div className="mt-8 pt-6 border-t border-neutral-200">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {ABOUT_HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="sm:pr-4">
                    <div className="font-mono font-bold text-3xl text-[#181c20] tabular-nums">
                      {item.value}
                    </div>
                    <div className="mt-1 font-mono text-xs sm:text-sm text-neutral-600">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 pt-5 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs sm:text-sm text-neutral-600 break-all">
                  Email · {PROFILE_INFO.emails[0]}
                </span>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-bold tracking-wider uppercase text-[#c93b3b] hover:text-[#a62c2c] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open Contact Page
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Skills Section — 4 Clean Cards (Programming, Web Development, Database, Core CS) */}
        <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-24">
          <div className="mb-6">
            <h2
              id="skills-heading"
              className="font-mono font-bold text-2xl sm:text-[1.75rem] text-[#181c20]"
            >
              Skills
            </h2>
            <p className="mt-1 text-sm sm:text-[15px] text-neutral-600">
              Core languages, full-stack web technologies, databases, and computer science
              fundamentals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SKILL_CARDS.map((card) => (
              <div
                key={card.title}
                className="bg-white border border-neutral-300 rounded-md overflow-hidden flex flex-col"
              >
                <div className="bg-[#1f2428] px-5 py-3">
                  <h3 className="font-mono font-bold text-sm sm:text-[15px] text-white">
                    {card.title}
                  </h3>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <p className="font-mono text-xs text-neutral-500 mb-3">{card.subtitle}</p>
                  <p className="font-mono text-sm sm:text-[15px] font-bold leading-7 text-[#181c20]">
                    {card.items.join(', ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Featured Projects — Most Prominent Showcase (ZenXShop & Gesture Talk) */}
        <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <h2
                id="projects-heading"
                className="font-mono font-bold text-2xl sm:text-[1.75rem] text-[#181c20]"
              >
                Featured Projects
              </h2>
              <p className="mt-1 text-sm sm:text-[15px] text-neutral-600">
                Real-world applications built and shipped. Select a project to inspect full details.
              </p>
            </div>
            <a
              href={PROFILE_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-neutral-700 hover:text-[#c93b3b] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              All Repositories
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURED_PROJECTS.map((project) => (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${project.title} project details`}
                className="group bg-white border border-neutral-300 rounded-md overflow-hidden flex flex-col hover:border-[#1f2428] transition-colors duration-150 cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-100 border-b border-neutral-200">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-neutral-500">
                      <span className="font-bold text-[#181c20]">{project.statusLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                    </div>

                    <h3 className="mt-2 font-mono font-bold text-2xl text-[#181c20] group-hover:text-[#c93b3b] transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm sm:text-[15px] leading-6 text-neutral-700">
                      {project.summary}
                    </p>

                    <p className="mt-4 font-mono text-xs sm:text-[13px] text-neutral-600">
                      {project.stack.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-5">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-mono text-xs sm:text-sm font-bold text-[#c93b3b] hover:text-[#a62c2c] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
                      >
                        {project.primaryActionLabel}
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-mono text-xs sm:text-sm font-bold text-[#181c20] hover:text-[#c93b3b] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
                      >
                        GitHub
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>

                    <span className="font-mono text-xs text-neutral-500 group-hover:text-[#181c20] transition-colors whitespace-nowrap shrink-0">
                      Overview →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5. Coding Journey Section — LeetCode, GitHub, DSA Topics, Programming Achievements */}
        <section
          aria-labelledby="journey-heading"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left Column: LeetCode Profile, GitHub Contributions & DSA Topics */}
          <div className="lg:col-span-6 min-w-0 bg-white border border-neutral-300 rounded-md p-4 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <h2
                id="journey-heading"
                className="font-mono font-bold text-xl sm:text-2xl text-[#181c20] mb-4"
              >
                Coding Journey
              </h2>
              <p className="text-sm text-neutral-600 mb-5">
                Consistent algorithmic practice and version-controlled project engineering.
              </p>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse font-mono text-sm">
                  <thead>
                    <tr className="bg-[#1f2428] text-white text-left">
                      <th className="py-2.5 px-3 font-bold border border-[#1f2428] w-[38%]">
                        Profile
                      </th>
                      <th className="py-2.5 px-3 font-bold border border-[#1f2428]">Activity</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CODING_PROFILES.map((item) => (
                      <tr key={item.platform}>
                        <td className="py-3 px-3 align-top font-bold text-[#181c20] border border-neutral-200">
                          {item.platform}
                        </td>
                        <td className="py-3 px-3 align-top text-neutral-700 border border-neutral-200">
                          <div>{item.detail}</div>
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#c93b3b] hover:underline whitespace-nowrap"
                          >
                            {item.actionLabel}
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="pt-5 border-t border-neutral-200">
              <h3 className="font-mono font-bold text-sm text-[#181c20] mb-2">
                DSA Topics Practiced
              </h3>
              <p className="font-mono text-xs sm:text-[13px] leading-6 text-neutral-700">
                {DSA_TOPICS.join(' · ')}
              </p>
            </div>
          </div>

          {/* Right Column: Programming Achievements */}
          <div className="lg:col-span-6 min-w-0 bg-white border border-neutral-300 rounded-md p-4 sm:p-7 flex flex-col">
            <h2 className="font-mono font-bold text-xl sm:text-2xl text-[#181c20] mb-4">
              Programming Achievements
            </h2>
            <p className="text-sm text-neutral-600 mb-5">
              Key milestones across competitive problem-solving, web development, and CS coursework.
            </p>

            <ol className="divide-y divide-neutral-200 flex-1 flex flex-col justify-between">
              {PROGRAMMING_ACHIEVEMENTS.map((achievement, idx) => (
                <li
                  key={achievement}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-baseline gap-3.5"
                >
                  <span className="font-mono font-bold text-xs text-neutral-500 tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span className="text-sm sm:text-[15px] leading-6 text-neutral-700">
                    {achievement}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. Contact Invitation Section */}
        <section aria-label="Contact invitation">
          <div className="bg-white border border-neutral-300 rounded-md px-6 sm:px-10 py-9 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left max-w-xl">
              <h2 className="font-mono font-bold text-2xl sm:text-[1.75rem] text-[#181c20]">
                {PROFILE_INFO.contactInviteTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] leading-6 text-neutral-600">
                {PROFILE_INFO.contactInviteText}
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-8 py-3 font-mono text-xs sm:text-sm font-bold tracking-wider uppercase rounded-md border border-[#c93b3b] text-[#c93b3b] bg-white hover:bg-[#c93b3b] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
