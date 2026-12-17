import {NavLink} from 'react-router-dom';
import {Tooltip} from '@astryxdesign/core/Tooltip';
import {FeatherIcon, type FeatherIconName} from './FeatherIcon';

const navItems: Array<{
  to: string;
  label: string;
  icon: FeatherIconName;
  end: boolean;
}> = [
  {to: '/', label: 'Home', icon: 'home', end: true},
  {to: '/projects', label: 'Projects', icon: 'folder', end: false},
  {to: '/tools', label: 'Tools', icon: 'tool', end: false},
];

export function Nav() {
  return (
    <nav className="site-nav" aria-label="Primary">
      <ul className="site-nav__list">
        {navItems.map(item => (
          <li key={item.to}>
            <Tooltip content={item.label} placement="below">
              <NavLink
                to={item.to}
                end={item.end}
                aria-label={item.label}
                className={({isActive}) =>
                  `site-nav__link${isActive ? ' is-active' : ''}`
                }>
                <FeatherIcon name={item.icon} className="site-nav__icon" />
              </NavLink>
            </Tooltip>
          </li>
        ))}
      </ul>
    </nav>
  );
}
