import {Text} from '@astryxdesign/core/Text';
import {FeatherIcon} from './FeatherIcon';
import {SpringLink} from './SpringLink';
import type {Project} from '../data/site';

interface ProjectListProps {
  items: Project[];
}

export function ProjectList({items}: ProjectListProps) {
  return (
    <ul className="project-list">
      {items.map(project => (
        <li key={project.slug} className="project-list__item">
          <SpringLink
            className="project-row spring-link"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            translateX={10}
            translateY={-12}>
            <Text as="span" type="inherit" className="project-row__content">
              <img
                className="project-row__thumb"
                src={project.image}
                alt={project.imageAlt}
                width={100}
                height={100}
                loading="lazy"
                decoding="async"
              />
              <Text as="span" className="project-row__body">
                <Text as="span" className="project-row__title">
                  {project.title}
                </Text>
                <Text as="span" className="project-row__desc">
                  {project.description}
                </Text>
              </Text>
              <FeatherIcon
                name="arrow-up-right"
                className="project-row__arrow"
                isMask
              />
              <Text as="span" className="visually-hidden">
                (opens in a new tab)
              </Text>
            </Text>
          </SpringLink>
        </li>
      ))}
    </ul>
  );
}
