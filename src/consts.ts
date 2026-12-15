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
    WHAT: "The design system for iOS, and the revamped listing page.",
  },
  {
    NAME: "Systembolaget",
    WHAT: "Account creation with BankID, product search with filters, and dark mode.",
  },
  {
    NAME: "Storex",
    WHAT: "The whole iOS app from the ground up, including the smart storage locks.",
  },
  {
    NAME: "SJ",
    WHAT: "The new booking and purchase flow, and the design system behind it.",
  },
  {
    NAME: "Viaplay",
    WHAT: "Rentals and purchases on iOS, and a new tvOS app.",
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
