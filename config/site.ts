export const siteConfig = {
    name: "DeepCrispr.ai",
    description: "Next-Generation Healthcare & Identity Intelligence SaaS.",
    url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    mainNav: [
        {
            title: "Home",
            href: "/",
        },
        {
            title: "Solutions",
            href: "/solutions",
        },
        {
            title: "Dashboard",
            href: "/dashboard",
        },
    ],
    links: {
        github: "https://github.com/deepcrisprai",
    },
}

export type SiteConfig = typeof siteConfig
