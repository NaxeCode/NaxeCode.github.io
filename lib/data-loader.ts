import { z } from 'zod';
import { profileSchema, type Profile } from '@/types/profile';
import { experienceSchema, type ExperienceItem } from '@/types/experience';
import { journeySchema, type JourneyItem } from '@/types/journey';
import { copySchema, type Copy } from '@/types/copy';
import profileData from '@/data/profile.json';
import experienceData from '@/data/experience.json';
import journeyData from '@/data/journey.json';
import copyData from '@/data/copy.json';

export function loadProfile(): Profile {
  return profileSchema.parse(profileData);
}

export function loadExperience(): ExperienceItem[] {
  return experienceSchema.parse(experienceData);
}

export function getMostRecentExperience(): ExperienceItem | null {
  const experience = loadExperience();
  return experience.length > 0 ? experience[0] : null;
}

export function loadJourney(): JourneyItem[] {
  return journeySchema.parse(journeyData);
}

export function loadCopy(): Copy {
  return copySchema.parse(copyData);
}
