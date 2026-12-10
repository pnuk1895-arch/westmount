export interface NavItem {
    label: string;
    href: string;
}

export const defaultLinks: readonly NavItem[] = [
    { label: "Home", href: "#site-header" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Land Development", href: "#projects" },
    { label: "Investors", href: "#projects" },
    { label: "Contact", href: "#contact" },
];