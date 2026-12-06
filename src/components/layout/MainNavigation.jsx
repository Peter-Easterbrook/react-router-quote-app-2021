import { LayoutGroup, motion } from 'motion/react';
import { useState } from 'react';
import { FaArrowUp } from 'react-icons/fa';
import { Link, NavLink, useLocation, useMatch } from 'react-router-dom';
import classes from './MainNavigation.module.css';

const LINKS = [
  {
    slug: 'quotes',
    label: 'All Quotes',
    to: '/quotes',
  },
  {
    slug: 'new-quote',
    label: 'Add Quote',
    to: '/new-quote',
  },
  // {
  //   slug: 'login',
  //   label: 'Login',
  //   href: '/login',
  // },
];

// A little hop on hover: up, down, then a smaller rebound.
const LOGO_BOUNCE = {
  y: [0, -10, 0, -4, 0],
  transition: { duration: 0.6, ease: 'easeOut' },
};

// One list item whose highlight pill glides to whichever item is hovered.
const NavItem = ({ isHovered, children }) => (
  <li style={{ zIndex: isHovered ? 1 : 2 }}>
    {isHovered && (
      <motion.div
        layoutId='hovered'
        className={classes.hovered}
        aria-hidden='true'
      />
    )}
    {children}
  </li>
);

const MainNavigation = () => {
  const [hoveredNavItem, setHoveredNavItem] = useState(null);

  // Only a real mouse moves the highlight: on a touch screen a tap would
  // leave it stuck on the last link tapped, as there is no "leave".
  const hoverHandler = (slug) => (event) => {
    if (event.pointerType === 'mouse') {
      setHoveredNavItem(slug);
    }
  };
  const location = useLocation();

  // The sort order lives in the URL (?sort=desc), so the nav can toggle it
  // without sharing state with QuoteList. A–Z is the default. Only offered
  // on the list page.
  const isQuotesPage = useMatch('/quotes') !== null;
  const isSortingAscending =
    new URLSearchParams(location.search).get('sort') !== 'desc';

  return (
    <header className={classes.header}>
      <div className={classes.logo}>
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={LOGO_BOUNCE}
        >
          "Great Quotes"
        </motion.h1>
      </div>

      <nav className={classes.nav} onMouseLeave={() => setHoveredNavItem(null)}>
        {/* Scopes layoutId='hovered' to the nav, so it can't clash with a
            layoutId used elsewhere. */}
        <LayoutGroup id='nav'>
          <ul>
            {LINKS.map(({ slug, label, to }) => (
              <NavItem key={slug} isHovered={hoveredNavItem === slug}>
                <NavLink to={to} onPointerEnter={hoverHandler(slug)}>
                  {label}
                </NavLink>
              </NavItem>
            ))}

            {isQuotesPage && (
              <NavItem isHovered={hoveredNavItem === 'sort'}>
                <Link
                  to={{
                    pathname: '/quotes',
                    search: `?sort=${isSortingAscending ? 'desc' : 'asc'}`,
                  }}
                  className={classes.sortLink}
                  onPointerEnter={hoverHandler('sort')}
                >
                  Sort {isSortingAscending ? 'Z–A' : 'A–Z'}
                  <motion.span
                    className={classes.sortIcon}
                    aria-hidden='true'
                    animate={{ rotate: isSortingAscending ? 180 : 0 }}
                  >
                    <FaArrowUp />
                  </motion.span>
                </Link>
              </NavItem>
            )}
          </ul>
        </LayoutGroup>
      </nav>
    </header>
  );
};

export default MainNavigation;
