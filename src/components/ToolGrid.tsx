import {Text} from '@astryxdesign/core/Text';
import {SpringLink} from './SpringLink';
import type {Tool} from '../data/site';

interface ToolGridProps {
  items: Tool[];
}

export function ToolGrid({items}: ToolGridProps) {
  return (
    <ul className="tool-grid">
      {items.map(tool => (
        <li key={tool.slug} className="tool-grid__item">
          <SpringLink
            className="tool-card spring-link"
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer">
            <Text as="span" type="inherit" className="tool-card__content">
              <img
                className="tool-card__logo"
                src={tool.logo}
                alt={tool.logoAlt}
                width={52}
                height={52}
                loading="lazy"
                decoding="async"
              />
              <Text as="span" className="tool-card__body">
                <Text as="span" className="tool-card__title">
                  {tool.title}
                </Text>
                <Text as="span" className="tool-card__desc">
                  {tool.description}
                </Text>
              </Text>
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
