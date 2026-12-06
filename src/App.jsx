import { AnimatePresence, motion } from 'motion/react';
import { Route, Routes, Navigate, Link, useLocation } from 'react-router-dom';
import AllQuotes from './pages/AllQuotes';
import QuoteDetail from './pages/QuoteDetail';
import NewQuote from './pages/NewQuote';
import NotFound from './pages/NotFound';
import Layout from './components/layout/Layout';
import Comments from './components/comments/Comments';

// Pages fade in, and fade and lift away on exit. Content inside each page
// adds its own entrance (cards slide up, quotes stagger in).
const PAGE_TRANSITION = { duration: 0.2, ease: 'easeOut' };

// One key per page, so only real page changes animate: /quotes/abc and
// /quotes/abc/comments share a key, and / shares one with the /quotes it
// redirects to.
function pageKey(pathname) {
  const segments = pathname.split('/').filter(Boolean).slice(0, 2);
  return segments.length > 0 ? segments.join('/') : 'quotes';
}

function App() {
  const location = useLocation();

  return (
    <Layout>
      <AnimatePresence mode='wait'>
        <motion.div
          key={pageKey(location.pathname)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={PAGE_TRANSITION}
        >
          {/* The location prop keeps the exiting page on its own route
              while it animates out. */}
          <Routes location={location}>
            <Route path='/' element={<Navigate replace to='/quotes' />} />
            <Route path='/quotes' element={<AllQuotes />} />
            <Route path='/quotes/:quoteId' element={<QuoteDetail />}>
              <Route
                path=''
                element={
                  <div className='centered'>
                    <Link className='btn--flat' to={`comments`}>
                      Load Comments
                    </Link>
                  </div>
                }
              />
              <Route path={`comments`} element={<Comments />} />
            </Route>
            <Route path='/new-quote' element={<NewQuote />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
}

export default App;
