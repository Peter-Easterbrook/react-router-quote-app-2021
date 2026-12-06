import { motion } from 'motion/react';
import { BiExpand } from 'react-icons/bi';
import { Link } from 'react-router-dom';
import usePointerGlow, { LIGHT_CARD_GLOW } from '../../hooks/use-pointer-glow';
import classes from './QuoteItem.module.css';

// 'hidden' and 'show' are driven by QuoteList, which staggers them.
const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

const QuoteItem = ({ latin, text, author, id }) => {
  const { glowHandlers, glowLayer } = usePointerGlow({
    color: LIGHT_CARD_GLOW,
    size: '16rem',
  });

  // `layout` slides the card to its new place when the list is re-sorted.
  return (
    <motion.li
      className={classes.item}
      layout
      variants={ITEM_VARIANTS}
      whileHover={{ y: -4 }}
      {...glowHandlers}
    >
      {glowLayer}
      <figure>
        {latin && (
          <blockquote>
            <p>{latin}</p>
          </blockquote>
        )}
        <blockquote>
          <p>{text}</p>
        </blockquote>
        <figcaption>{author}</figcaption>
      </figure>
      <Link to={`/quotes/${id}`} className='btn-icon'>
        <BiExpand />
      </Link>
    </motion.li>
  );
};

export default QuoteItem;
