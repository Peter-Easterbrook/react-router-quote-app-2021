import { motion } from 'motion/react';
import classes from './CommentItem.module.css';

// 'hidden' and 'show' are driven by CommentsList, which staggers them.
const ITEM_VARIANTS = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0 },
};

const CommentItem = (props) => {
  return (
    <motion.li className={classes.item} variants={ITEM_VARIANTS}>
      <p>{props.text}</p>
    </motion.li>
  );
};

export default CommentItem;
