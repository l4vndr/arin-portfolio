import {Heading} from '@astryxdesign/core/Heading';
import {Text} from '@astryxdesign/core/Text';
import {ContactForm} from '../components/ContactForm';
import {MapPanel} from '../components/MapPanel';
import {ProjectList} from '../components/ProjectList';
import {Reveal} from '../components/Reveal';
import {SectionHeading} from '../components/SectionHeading';
import {ToolGrid} from '../components/ToolGrid';
import {
  homeProjectCount,
  homeToolCount,
  profile,
  projects,
  tools,
} from '../data/site';

export function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <Heading
          level={1}
          id="hero-title"
          className="display-heading display-heading--hero">
          ROBOTICS
          <br />
          SOFTWARE
          <br />
          ENGINEER
        </Heading>
        <Text as="p" className="hero__lead">
          {profile.heroLead}
        </Text>
        <Text as="p" className="hero__follow">
          {profile.heroFollowUp}
        </Text>
        <MapPanel />
      </section>

      <Reveal
        className="content-section"
        aria-labelledby="recent-projects-title">
        <SectionHeading
          level={2}
          id="recent-projects-title"
          lines={['RECENT', 'PROJECTS']}
        />
        <ProjectList items={projects.slice(0, homeProjectCount)} />
      </Reveal>

      <Reveal
        className="content-section"
        aria-labelledby="development-tools-title">
        <SectionHeading
          level={2}
          id="development-tools-title"
          lines={['DEVELOPMENT', 'TOOLS']}
        />
        <ToolGrid items={tools.slice(0, homeToolCount)} />
      </Reveal>

      <Reveal
        className="content-section content-section--contact"
        aria-labelledby="contact-title">
        <SectionHeading
          level={2}
          id="contact-title"
          lines={["LET'S WORK", 'TOGETHER']}
        />
        <ContactForm />
      </Reveal>
    </>
  );
}
