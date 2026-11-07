import { Fragment, Suspense } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaArrowUp } from 'react-icons/fa';
import LoadingSpinner from '../UI/LoadingSpinner';
import QuoteItem from './QuoteItem';
import classes from './QuoteList.module.css';

const sortQuotes = (quotes, ascending) => {
  // Create a new array using spread to avoid modifying the original array
  const sortedQuotes = [...quotes];

  return sortedQuotes.sort((quoteA, quoteB) => {
    if (ascending) {
      return quoteA.id > quoteB.id ? 1 : -1;
    } else {
      return quoteA.id < quoteB.id ? 1 : -1;
    }
  });
};

const QuoteList = (props) => {
  const navigate = useNavigate();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  const queryParams = new URLSearchParams(location.search);

  const isSortingAscending = queryParams.get('sort') === 'asc';

  const sortedQuotes = sortQuotes(props.quotes, isSortingAscending);

  const changeSortingHandler = () => {
    navigate({
      pathname: location.pathname,
      search: `?sort=${isSortingAscending ? 'desc' : 'asc'}`,
    });
  };

  return (
    <Fragment>
      <div className={classes.sorting}>
        <motion.button
          onClick={changeSortingHandler}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 400, damping: 24 }}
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
        </motion.button>
      </div>
      <Suspense fallback={<LoadingSpinner />}>
        <ul className={classes.list}>
          {sortedQuotes.map((quote) => (
            <QuoteItem
              key={quote.id}
              id={quote.id}
              author={quote.author}
              latin={quote.latin}
              text={quote.text}
            />
          ))}
        </ul>
      </Suspense>
    </Fragment>
  );
};

export default QuoteList;
