import { motion, stagger } from 'motion/react';
import { useLocation } from 'react-router-dom';
import QuoteItem from './QuoteItem';
import classes from './QuoteList.module.css';

// The cards ripple in one after another; each QuoteItem defines what
// 'hidden' and 'show' mean for itself.
const LIST_VARIANTS = {
  hidden: {},
  show: { transition: { delayChildren: stagger(0.05) } },
};

const collator = new Intl.Collator(undefined, { sensitivity: 'base' });

// Alphabetical by author, then by the English text for the same author.
const sortQuotes = (quotes, ascending) => {
  const sortedQuotes = [...quotes].sort(
    (quoteA, quoteB) =>
      collator.compare(quoteA.author ?? '', quoteB.author ?? '') ||
      collator.compare(quoteA.text ?? '', quoteB.text ?? '')
  );

  return ascending ? sortedQuotes : sortedQuotes.reverse();
};

const QuoteList = (props) => {
  const location = useLocation();

  // The sort toggle lives in MainNavigation; it writes ?sort=asc|desc.
  // A–Z is the default when there is no parameter.
  const queryParams = new URLSearchParams(location.search);

  const isSortingAscending = queryParams.get('sort') !== 'desc';

  const sortedQuotes = sortQuotes(props.quotes, isSortingAscending);

  return (
    <motion.ul
      className={classes.list}
      variants={LIST_VARIANTS}
      initial='hidden'
      animate='show'
    >
      {sortedQuotes.map((quote) => (
        <QuoteItem
          key={quote.id}
          id={quote.id}
          author={quote.author}
          latin={quote.latin}
          text={quote.text}
        />
      ))}
    </motion.ul>
  );
};

export default QuoteList;
