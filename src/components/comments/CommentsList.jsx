import { motion, stagger } from 'motion/react';
import CommentItem from './CommentItem';
import classes from './CommentsList.module.css';

// Comments ripple in one after another, like the quote cards.
const LIST_VARIANTS = {
  hidden: {},
  show: { transition: { delayChildren: stagger(0.06) } },
};

const CommentsList = (props) => {
  return (
    <motion.ul
      className={classes.comments}
      variants={LIST_VARIANTS}
      initial='hidden'
      animate='show'
    >
      {props.comments.map((comment) => (
        <CommentItem key={comment.id} text={comment.text} />
      ))}
    </motion.ul>
  );
};

export default CommentsList;
