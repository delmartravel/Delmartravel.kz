export const companyNavigation = [
  { id: "about", label: "Біз туралы", href: "/kk/pages/about" },
  { id: "team", label: "Біздің команда", href: "/kk/pages/team" },
  { id: "contacts", label: "Байланыс", href: "/kk/pages/contacts" },
] as const;

export type CompanyPageId = (typeof companyNavigation)[number]["id"];
