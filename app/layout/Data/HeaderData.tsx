export interface NavItem {
    label: string;
    href: string;
}

export const defaultLinks: readonly NavItem[] = [
    { label: "Home", href: "/" },
    { label: "About", href: "/About" },
    { label: "Projects", href: "#projects" },
    { label: "Land Development", href: "#projects" },
    { label: "Investors", href: "#projects" },
    { label: "Contact", href: "/Contact" },
];