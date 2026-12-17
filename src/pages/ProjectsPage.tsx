import {ContactForm} from '../components/ContactForm';
import {ProjectList} from '../components/ProjectList';
import {Reveal} from '../components/Reveal';
import {SectionHeading} from '../components/SectionHeading';
import {projects} from '../data/site';

export function ProjectsPage() {
  return (
    <>
      <Reveal
        className="content-section content-section--page"
        aria-labelledby="recent-projects-title">
        <SectionHeading
          level={1}
          id="recent-projects-title"
          lines={['RECENT', 'PROJECTS']}
        />
        <ProjectList items={projects} />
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
