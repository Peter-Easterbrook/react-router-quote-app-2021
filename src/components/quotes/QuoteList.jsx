import { Fragment, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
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
  const location = useLocation();

  // The sort toggle lives in MainNavigation; it writes ?sort=asc|desc.
  const queryParams = new URLSearchParams(location.search);

  const isSortingAscending = queryParams.get('sort') === 'asc';

  const sortedQuotes = sortQuotes(props.quotes, isSortingAscending);

  return (
    <Fragment>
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
