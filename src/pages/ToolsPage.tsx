import {ContactForm} from '../components/ContactForm';
import {Reveal} from '../components/Reveal';
import {SectionHeading} from '../components/SectionHeading';
import {ToolGrid} from '../components/ToolGrid';
import {tools} from '../data/site';

export function ToolsPage() {
  return (
    <>
      <Reveal
        className="content-section content-section--page"
        aria-labelledby="development-tools-title">
        <SectionHeading
          level={1}
          id="development-tools-title"
          lines={['DEVELOPMENT', 'TOOLS']}
        />
        <ToolGrid items={tools} />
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
