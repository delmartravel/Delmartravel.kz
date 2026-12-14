export const companyNavigation = [
  { id: "about", label: "О нас", href: "/pages/about" },
  { id: "team", label: "Наша команда", href: "/pages/team" },
  { id: "contacts", label: "Контакты", href: "/pages/contacts" },
] as const;

export type CompanyPageId = (typeof companyNavigation)[number]["id"];
