import usePointerGlow from '../../hooks/use-pointer-glow';
import classes from './HighlightedQuote.module.css';

// Million's auto mode compiles this into a static block, which drops the
// spread pointer handlers the glow depends on.
// million-ignore
const HighlightedQuote =({ latin, text, author }) => {
  const { glowHandlers, glowLayer } = usePointerGlow({ size: '28rem' });

  return (
    <figure className={classes.quote} {...glowHandlers}>
      {glowLayer}
      {latin && <p>{latin}</p>}
      <p>{text}</p>
      <figcaption>{author}</figcaption>
    </figure>
  );
};

export default HighlightedQuote;
