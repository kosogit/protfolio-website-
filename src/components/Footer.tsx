import { PROFILE_INFO } from '../data/portfolioData';
import { GitHubIcon, InstagramIcon, LinkedInIcon } from './SocialIcons';

export function Footer() {
  return (
    <footer className="bg-black text-white mt-14">
      <div className="max-w-[1200px] mx-auto px-6 py-11 text-center">
        <p className="font-mono text-base sm:text-lg tracking-normal text-white">
          Thank you for visiting my portfolio! Stay connected
        </p>

        <div className="mt-6 flex items-center justify-center gap-6">
          <a
            href={PROFILE_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-white hover:text-neutral-300 hover:bg-white/10 transition-colors"
          >
            <GitHubIcon className="w-5 h-5" />
          </a>
          <a
            href={PROFILE_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-white hover:text-neutral-300 hover:bg-white/10 transition-colors"
          >
            <LinkedInIcon className="w-5 h-5" />
          </a>
          <a
            href={PROFILE_INFO.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-white hover:text-neutral-300 hover:bg-white/10 transition-colors"
          >
            <InstagramIcon className="w-5 h-5" />
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-white/15">
          <p className="font-mono text-xs sm:text-sm text-neutral-300">
            © 2026 {PROFILE_INFO.brandName} | All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
