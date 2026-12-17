import {ArrowUpRight} from 'lucide-react';
import {Icon} from '@astryxdesign/core/Icon';
import {Text} from '@astryxdesign/core/Text';
import type {Project} from '../data/site';

interface ProjectListProps {
  items: Project[];
}

export function ProjectList({items}: ProjectListProps) {
  return (
    <ul className="project-list">
      {items.map(project => (
        <li key={project.slug} className="project-list__item">
          <a
            className="project-row"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer">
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
            <Icon
              icon={ArrowUpRight}
              size="sm"
              className="project-row__arrow"
            />
            <Text as="span" className="visually-hidden">
              (opens in a new tab)
            </Text>
          </a>
        </li>
      ))}
    </ul>
  );
}
