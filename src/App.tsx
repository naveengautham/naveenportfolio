import { useMemo } from "react";
import { portfolioData as data } from "./data/portfolioData";
import { useNow } from "./hooks/useNow";
import { getInitials, getStats, getTokens, interpolate, publishedUnique } from "./lib/content";
import { resolveResume } from "./lib/assets";
import { buildNavigation, buildSections, type SectionMeta } from "./lib/sections";
import type { SectionId } from "./types/portfolio";

import { SkipLink } from "./components/SkipLink";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { EnterpriseWork } from "./components/EnterpriseWork";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { CertificationsSection } from "./components/CertificationsSection";
import { LearningSection } from "./components/LearningJourney";
import { AchievementList } from "./components/AchievementList";
import { FreelanceServices } from "./components/FreelanceServices";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { BackToTop } from "./components/BackToTop";

/**
 * Page composition only. All content comes from src/data/portfolioData.ts and every
 * section is skipped automatically when it has nothing to show.
 */
export default function App() {
  const now = useNow();
  const person = data.personalInformation;

  const sections = useMemo(() => buildSections(data), []);
  const navigation = useMemo(() => buildNavigation(data, sections), [sections]);
  const tokens = useMemo(() => getTokens(data, now), [now]);
  const stats = useMemo(() => getStats(data, now), [now]);
  const resumeUrl = useMemo(() => resolveResume(data.resume.file), []);
  const achievements = useMemo(
    () =>
      publishedUnique(data.achievements.items).map((item) => ({
        ...item,
        text: interpolate(item.text, tokens),
      })),
    [tokens],
  );

  const render: Record<SectionId, (meta: SectionMeta) => React.ReactNode> = {
    about: ({ id, number }) => (
      <About
        id={id}
        number={number}
        person={person}
        about={data.professionalSummary.about}
        paragraphs={data.professionalSummary.about.paragraphs.map((p) => interpolate(p, tokens))}
        stats={stats}
      />
    ),
    experience: ({ id, number }) => (
      <ExperienceTimeline
        id={id}
        number={number}
        entries={data.experience}
        heading={data.experienceSection.heading}
        description={
          data.experienceSection.description
            ? interpolate(data.experienceSection.description, tokens)
            : undefined
        }
        education={data.education}
        now={now}
      />
    ),
    work: ({ id, number }) => (
      <EnterpriseWork
        id={id}
        number={number}
        heading={data.enterpriseWork.heading}
        description={data.enterpriseWork.description}
        items={publishedUnique(data.enterpriseWork.items)}
      />
    ),
    projects: ({ id, number }) => (
      <ProjectsSection
        id={id}
        number={number}
        heading={data.projects.heading}
        description={data.projects.description}
        items={data.projects.items}
      />
    ),
    skills: ({ id, number }) => (
      <SkillsSection
        id={id}
        number={number}
        heading={data.technicalSkills.heading}
        description={data.technicalSkills.description}
        groups={data.technicalSkills.groups}
      />
    ),
    credentials: ({ id, number }) => (
      <CertificationsSection
        id={id}
        number={number}
        heading={data.certifications.heading}
        description={data.certifications.description}
        items={data.certifications.items}
        now={now}
      />
    ),
    learning: ({ id, number }) => <LearningSection id={id} number={number} data={data.learningJourney} />,
    achievements: ({ id, number }) => (
      <AchievementList
        id={id}
        number={number}
        heading={data.achievements.heading}
        description={data.achievements.description}
        items={achievements}
      />
    ),
    services: ({ id, number }) => <FreelanceServices id={id} number={number} data={data.services} />,
    contact: ({ id, number }) => (
      <ContactSection
        id={id}
        number={number}
        person={person}
        contact={data.contact}
        availability={data.availability}
        socialLinks={data.socialLinks}
        resumeUrl={resumeUrl}
      />
    ),
  };

  return (
    <div id="top" className="min-h-screen bg-ground">
      <SkipLink />
      <Header
        initials={getInitials(person.fullName)}
        fullName={person.fullName}
        primary={navigation.primary}
        more={navigation.more}
      />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero
          person={person}
          summary={data.professionalSummary}
          availability={data.availability}
          socialLinks={data.socialLinks}
          resumeUrl={resumeUrl}
          intro={interpolate(data.professionalSummary.intro, tokens)}
        />
        {sections.map((meta) => (
          <div key={meta.id}>{render[meta.id](meta)}</div>
        ))}
      </main>
      <Footer
        fullName={person.fullName}
        location={person.location}
        socialLinks={data.socialLinks}
        year={now.getFullYear()}
      />
      <BackToTop />
    </div>
  );
}
