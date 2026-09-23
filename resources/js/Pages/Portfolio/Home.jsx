import { Head } from "@inertiajs/react";
import PortfolioLayout from "@/Layouts/PortfolioLayout";
import { HeroSection } from "@/Components/Portfolio/HeroSection";
import { FeaturedWorkSection } from "@/Components/Portfolio/FeaturedWorkSection";
import { AboutSection } from "@/Components/Portfolio/AboutSection";
import { CapabilitiesSection } from "@/Components/Portfolio/CapabilitiesSection";
import { SkillsSection } from "@/Components/Portfolio/SkillsSection";
import { ProjectsSection } from "@/Components/Portfolio/ProjectsSection";
import { OutcomesSection } from "@/Components/Portfolio/OutcomesSection";
import { ContactSection } from "@/Components/Portfolio/ContactSection";

export default function Home({ about, projects, skills, socialLinks }) {
    return (
        <>
            <Head>
                <title>Boateng Alfred - Full-Stack Developer</title>
                <meta
                    name="description"
                    content="Boateng Alfred builds polished web products with Laravel, React, Inertia, Tailwind, and clean system design."
                />
            </Head>

            <PortfolioLayout about={about}>
                <HeroSection about={about} />
                <FeaturedWorkSection projects={projects} />
                <AboutSection about={about} />
                <CapabilitiesSection />
                <SkillsSection skills={skills} />
                <ProjectsSection projects={projects} />
                <OutcomesSection />
                <ContactSection socialLinks={socialLinks} />
            </PortfolioLayout>
        </>
    );
}
