import { MotionConfig } from 'motion/react';

import classes from './Layout.module.css';
import MainNavigation from './MainNavigation';

// One spring for the whole app, so every animation shares the same feel.
// Components only pass their own `transition` when they need something else.
const DEFAULT_TRANSITION = { type: 'spring', stiffness: 300, damping: 26 };

const Layout = ({ children }) => {
  // reducedMotion="user" follows the OS setting: transform and layout
  // animations switch off, fades stay.
  return (
    <MotionConfig reducedMotion='user' transition={DEFAULT_TRANSITION}>
      <MainNavigation />
      <main className={classes.main}> {children} </main>
    </MotionConfig>
  );
};
export default Layout;
