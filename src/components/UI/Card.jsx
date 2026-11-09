import usePointerGlow, { LIGHT_CARD_GLOW } from '../../hooks/use-pointer-glow';
import classes from './Card.module.css';

// Million's auto mode compiles this into a static block, which drops the
// spread pointer handlers the glow depends on.
// million-ignore
const Card =(props) => {
  const { glowHandlers, glowLayer } = usePointerGlow({
    color: LIGHT_CARD_GLOW,
  });

  return (
    <div className={classes.card} {...glowHandlers}>
      {glowLayer}
      {props.children}
    </div>
  );
};

export default Card;
