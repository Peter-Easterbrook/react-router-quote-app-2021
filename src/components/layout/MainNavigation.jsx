import { motion, useReducedMotion } from 'framer-motion';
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

const MainNavigation = () => {
  const [hoveredNavItem, setHoveredNavItem] = useState(null);
  const shouldReduceMotion = useReducedMotion();
  const location = useLocation();

  // The sort order lives in the URL (?sort=asc), so the nav can toggle it
  // without sharing state with QuoteList. Only offered on the list page.
  const isQuotesPage = useMatch('/quotes') !== null;
  const isSortingAscending =
    new URLSearchParams(location.search).get('sort') === 'asc';

  return (
    <header className={classes.header}>
      <div className={classes.logo}>
        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={
            shouldReduceMotion ? undefined : { scale: 1.04, rotate: -1 }
          }
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        >
          "Great Quotes"
        </motion.h1>
      </div>

      <nav className={classes.nav} onMouseLeave={() => setHoveredNavItem(null)}>
        <ul>
          {LINKS.map(({ slug, label, to }) => (
            <li
              key={slug}
              style={{
                zIndex: hoveredNavItem === slug ? 1 : 2,
              }}
            >
              {hoveredNavItem === slug && (
                <motion.div
                  layoutId='hovered'
                  className={classes.hovered}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  aria-hidden='true'
                />
              )}

              <NavLink to={to} onMouseEnter={() => setHoveredNavItem(slug)}>
                {label}
              </NavLink>
            </li>
          ))}

          {isQuotesPage && (
            <li style={{ zIndex: hoveredNavItem === 'sort' ? 1 : 2 }}>
              {hoveredNavItem === 'sort' && (
                <motion.div
                  layoutId='hovered'
                  className={classes.hovered}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  aria-hidden='true'
                />
              )}

              <Link
                to={{
                  pathname: '/quotes',
                  search: `?sort=${isSortingAscending ? 'desc' : 'asc'}`,
                }}
                className={classes.sortLink}
                onMouseEnter={() => setHoveredNavItem('sort')}
              >
                Sort {isSortingAscending ? 'Descending' : 'Ascending'}
                <motion.span
                  className={classes.sortIcon}
                  aria-hidden='true'
                  animate={{ rotate: isSortingAscending ? 180 : 0 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 300, damping: 22 }
                  }
                >
                  <FaArrowUp />
                </motion.span>
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default MainNavigation;
