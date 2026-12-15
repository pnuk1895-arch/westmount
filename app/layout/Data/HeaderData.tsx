export interface NavItem {
    label: string;
    href: string;
}

export const defaultLinks: readonly NavItem[] = [
    { label: "Home", href: "/" },
    { label: "About", href: "/About" },
    { label: "Projects", href: "/Projects" },
    { label: "Services", href: "/Services" },
    { label: "Investors", href: "#projects" },
    { label: "Contact", href: "/Contact" },
];