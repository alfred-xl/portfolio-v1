// All homepage content lives here. Edit this file; the layout in
// resources/js/Pages/Portfolio/Home.jsx does not need to change.

export const profile = {
    name: "Boateng Alfred",
    role: "Full-stack developer",
    // Small round photo above the name (file in public/). Set to null to hide it.
    photo: "/images/alfred.jpg",
    intro: [
        "I build web products end to end, from database design and APIs to the interface people use.",
        "Recently: a student housing platform with escrow payments, a security intelligence platform covering all 36 Nigerian states, and websites for businesses in Lagos and London.",
    ],
    availability: "Open to freelance and full-time work.",
    email: "balfreda0@gmail.com",
};

export const links = [
    { label: "GitHub", href: "https://github.com/alfred-xl" },
    { label: "LinkedIn", href: "https://linkedin.com/in/boatengalfred" },
    { label: "X", href: "https://x.com/alfred_classic" },
];

export const projects = [
    {
        name: "99crib",
        url: "https://99crib.com",
        description:
            "Verified student housing in Nigeria, on web, iOS and Android. Every listing is inspected before it goes live, and rent is held in escrow until the student moves in.",
    },
    {
        name: "Nigeria Risk Index",
        url: "https://nigeriariskindex.com",
        description:
            "Security intelligence for Nigeria, tracking 32,000+ incidents across all 36 states and the FCT. Risk maps, state-level reports, and a calculator that scores any LGA.",
    },
    {
        name: "Auto Mercy of God",
        url: "https://automercyofgod.com",
        description:
            "Inventory site for a Lagos dealer selling foreign-used cars, SUVs and trucks. Buyers search by make, model, body type and price, and enquire on WhatsApp.",
    },
    {
        name: "BioSource Trading",
        url: "https://biosourcetrading.co.uk",
        description:
            "A London supplier of West African botanicals such as vetiver, shea butter, hibiscus and ginger. Cosmetics and food manufacturers browse the catalogue and request bulk quotes by volume and certification.",
    },
    {
        name: "ListitHub",
        url: "https://listithub.com",
        description: "A marketplace to buy, sell and find services across Nigeria.",
    },
];

export const about = {
    text: "Most of what I build is one of four things: marketplaces, dashboards, data platforms, and websites for businesses. I work across the whole stack, so the same person designs the schema, writes the API, wires up payments and deploys, and builds the interface on top.",
    // Optional line about you outside work, e.g. "Outside work I …". Leave null to hide it.
    personal: null,
    stack: ["Laravel", "React", "Inertia", "MySQL", "Azure"],
};
