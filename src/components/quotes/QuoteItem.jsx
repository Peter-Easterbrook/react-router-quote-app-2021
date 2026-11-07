import { motion, useReducedMotion } from 'framer-motion';
import { BiExpand } from 'react-icons/bi';
import { Link } from 'react-router-dom';
import classes from './QuoteItem.module.css';

const QuoteItem = ({ latin, text, author, id }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.li
      className={classes.item}
      layout={!shouldReduceMotion}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.01 }}
      transition={{
        layout: { type: 'spring', stiffness: 350, damping: 30 },
        opacity: { duration: 0.2 },
        y: { type: 'spring', stiffness: 350, damping: 24 },
      }}
    >
      <figure>
        <blockquote>
          <p>{latin}</p>
        </blockquote>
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
