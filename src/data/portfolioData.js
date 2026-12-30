// Canonical Single Source of Truth Barrel
// All views (Home, /resume, ResumeModal, /deep-dives/*, /about, /photography, CommandPalette)
// consume these canonical modules so factual claims and qualifications remain consistent site-wide.

import { profile } from './profile';
import { experience } from './experience';
import { skills, education, certifications, workshops } from './skillsEducationCerts';
import { photography } from './photography';
import {
  deepDivesList,
  deepDivesBySlug,
  systemsSpotlight,
  systemsCatalog,
} from './deepDives';

export const portfolioData = {
  personal: profile.personal,
  socials: profile.socials,
  hero: profile.hero,
  bentoGrid: profile.bentoGrid,
  about: profile.about,
  experience,
  skills,
  education,
  certifications,
  workshops,
  photography,
  deepDives: deepDivesList,
  deepDivesBySlug,
  systemsSpotlight,
  systemsCatalog,
};

export {
  profile,
  experience,
  skills,
  education,
  certifications,
  workshops,
  photography,
  deepDivesList,
  deepDivesBySlug,
  systemsSpotlight,
  systemsCatalog,
};
