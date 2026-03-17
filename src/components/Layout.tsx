import { NavLink, Outlet } from 'react-router-dom';
import styles from './Layout.module.css';

const levels = [
  {
    title: 'Level 1 — CSS Basics',
    items: [
      { path: '/01-hover-card', label: '01 Hover Card' },
      { path: '/02-loading-spinner', label: '02 Loading Spinner' },
      { path: '/03-toggle-switch', label: '03 Toggle Switch' },
    ],
  },
  {
    title: 'Level 2 — Animations',
    items: [
      { path: '/04-skeleton-ui', label: '04 Skeleton UI' },
      { path: '/05-ripple-button', label: '05 Ripple Button' },
      { path: '/06-accordion-menu', label: '06 Accordion Menu' },
    ],
  },
  {
    title: 'Level 3 — Scroll',
    items: [
      { path: '/07-scroll-reveal', label: '07 Scroll Reveal' },
      { path: '/08-parallax-hero', label: '08 Parallax Hero' },
      { path: '/09-scroll-progress', label: '09 Scroll Progress' },
    ],
  },
  {
    title: 'Level 4 — Interactions',
    items: [
      { path: '/10-magnetic-button', label: '10 Magnetic Button' },
      { path: '/11-drag-cards', label: '11 Drag Cards' },
      { path: '/12-page-transition', label: '12 Page Transition' },
    ],
  },
  {
    title: 'Level 5 — Canvas',
    items: [
      { path: '/13-particle-background', label: '13 Particle Background' },
      { path: '/14-confetti-explosion', label: '14 Confetti Explosion' },
      { path: '/15-cursor-trail', label: '15 Cursor Trail' },
    ],
  },
];

export default function Layout() {
  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>✦</span>
          <h1>UI Effects Lab</h1>
        </div>
        <nav className={styles.nav}>
          {levels.map((level) => (
            <div key={level.title} className={styles.levelGroup}>
              <h2 className={styles.levelTitle}>{level.title}</h2>
              <ul className={styles.levelItems}>
                {level.items.map((item) => (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `${styles.navLink} ${isActive ? styles.active : ''}`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
