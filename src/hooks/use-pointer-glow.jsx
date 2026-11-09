import { useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

const SPRING = { stiffness: 220, damping: 28 };

// The default blue glow suits dark cards; light cards need a white one.
export const LIGHT_CARD_GLOW = 'hsl(0deg 0% 100% / 0.85)';

const LAYER_STYLE = {
  position: 'absolute',
  inset: 0,
  // Behind the card's content but above its own background. The host needs
  // `position: relative` and `isolation: isolate` for this to hold.
  zIndex: -1,
  borderRadius: 'inherit',
  pointerEvents: 'none',
};

function pointerPosition(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  return [event.clientX - rect.left, event.clientY - rect.top];
}

/**
 * A soft light that follows the pointer across a card, trailing slightly on
 * a spring.
 *
 * Spread `glowHandlers` onto the card element and render `glowLayer` as one
 * of its children. Pass a `color` that suits the card: a translucent blue on
 * dark cards, a translucent white on light ones.
 */
function usePointerGlow({
  color = 'hsl(219deg 90% 72% / 0.22)',
  size = '24rem',
} = {}) {
  const shouldReduceMotion = useReducedMotion();
  const [isHovered, setIsHovered] = useState(false);
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);
  const background = useMotionTemplate`radial-gradient(${size} circle at ${x}px ${y}px, ${color}, transparent 70%)`;

  if (shouldReduceMotion) {
    return { glowHandlers: {}, glowLayer: null };
  }

  const glowHandlers = {
    onPointerEnter: (event) => {
      // Start under the cursor rather than sweeping in from the last spot.
      const [px, py] = pointerPosition(event);
      x.jump(px);
      y.jump(py);
      setIsHovered(true);
    },
    onPointerMove: (event) => {
      const [px, py] = pointerPosition(event);
      x.set(px);
      y.set(py);
    },
    onPointerLeave: () => setIsHovered(false),
  };

  const glowLayer = (
    <motion.div
      style={{ ...LAYER_STYLE, background }}
      initial={false}
      animate={{ opacity: isHovered ? 1 : 0 }}
      transition={{ duration: 0.3 }}
      aria-hidden='true'
    />
  );

  return { glowHandlers, glowLayer };
}

export default usePointerGlow;
