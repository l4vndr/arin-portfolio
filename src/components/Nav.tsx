import {NavLink} from 'react-router-dom';
import {Folder, House, Wrench} from 'lucide-react';
import {Icon} from '@astryxdesign/core/Icon';
import {Tooltip} from '@astryxdesign/core/Tooltip';

const navItems = [
  {to: '/', label: 'Home', icon: House, end: true},
  {to: '/projects', label: 'Projects', icon: Folder, end: false},
  {to: '/tools', label: 'Tools', icon: Wrench, end: false},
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
                <Icon icon={item.icon} size="sm" />
              </NavLink>
            </Tooltip>
          </li>
        ))}
      </ul>
    </nav>
  );
}
