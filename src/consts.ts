import type { Metadata, Site, Socials } from "@types";

export const SITE: Site = {
  TITLE: "مت بلاگ",
  DESCRIPTION: "Matin's Personal blog made with Astro.",
  EMAIL: "lunardestrier@gmail.com",
  NUM_POSTS_ON_HOMEPAGE: 5,
  NUM_PROJECTS_ON_HOMEPAGE: 3,
};

export const HOME: Metadata = {
  TITLE: "Home",
  DESCRIPTION: "Astro Micro is an accessible theme for Astro.",
};

export const BLOG: Metadata = {
  TITLE: "بلاگ",
  DESCRIPTION: "A collection of articles on topics I am passionate about.",
};

export const PROJECTS: Metadata = {
  TITLE: "پروژه ها",
  DESCRIPTION:
    "A collection of my projects with links to repositories and live demos.",
};

export const SOCIALS: Socials = [
  {
    NAME: "توییتر",
    HREF: "https://twitter.com/IMatin0",
  },
  {
    NAME: "گیتهاب",
    HREF: "https://github.com/lunardestrier",
  },
  {
    NAME: "تلگرام",
    HREF: "https://t.me/LunarOnEarth",
  },
];
