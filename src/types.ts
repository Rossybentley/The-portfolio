export interface Project {
  title: string;
  slug: string;
  description: string;
  tech: string[];
  link: string;
  github?: string;
  image: string;

  // Case study information
  overview?: string;
  role?: string;
  year?: string;
  category?: string;

  challenge?: string;
  solution?: string;

  features?: {
    title: string;
    description: string;
  }[];

  process?: {
    title: string;
    description: string;
  }[];

  gallery?: {
    image: string;
    title: string;
    description: string;
  }[];

  results?: {
    value: string;
    label: string;
  }[];
  development?: {
  image: string;
  title: string;
  description: string;
};
}

export interface Skill {
  name: string;
  icon: string;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export interface NavItem {
  href: string;
  label: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Highlight {
  label: string;
  value: string;
}

export interface Skill {
  name: string;
  icon: string;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

export interface NavItem {
  href: string;
  label: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Highlight {
  label: string;
  value: string;
}
