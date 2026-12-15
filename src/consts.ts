import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Marvin Nazari",
  EMAIL: "marvin@wavio.co",
  COMPANY: "Wavio Studio AB",
  STUDIO: "Wavio Studio",
  NUM_POSTS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
  TITLE: "Wavio Studio - Marvin Nazari",
  DESCRIPTION: "Wavio Studio AB is Marvin Nazari's company in Sweden: freelance iOS consulting and apps.",
};

export const APPS = [
  {
    NAME: "Hemnet",
    ICON: "/apps/hemnet.png",
    HREF: "https://apps.apple.com/se/app/id525017304",
  },
  {
    NAME: "Systembolaget",
    ICON: "/apps/systembolaget.png",
    HREF: "https://apps.apple.com/se/app/id486802368",
  },
  {
    NAME: "Storex",
    ICON: "/apps/storex.png",
    HREF: "https://apps.apple.com/se/app/id6471679493",
  },
  {
    NAME: "SJ",
    ICON: "/apps/sj.png",
    HREF: "https://apps.apple.com/se/app/id442994825",
  },
  {
    NAME: "Viaplay",
    ICON: "/apps/viaplay.png",
    HREF: "https://apps.apple.com/se/app/id409702778",
  },
];

export const BLOG: Metadata = {
  TITLE: "Blog",
  DESCRIPTION: "A collection of articles on topics I am passionate about.",
};

export const WORK: Metadata = {
  TITLE: "Work",
  DESCRIPTION: "Where I have worked and what I have done.",
};

export const PROJECTS: Metadata = {
  TITLE: "Projects",
  DESCRIPTION: "A collection of my projects, with links to repositories and demos.",
};

export const SOCIALS: Socials = [
  {
    NAME: "github",
    HREF: "https://github.com/MarvinNazari"
  },
  {
    NAME: "linkedin",
    HREF: "https://www.linkedin.com/in/marvin-nazari-8408a063/"
  }
];
