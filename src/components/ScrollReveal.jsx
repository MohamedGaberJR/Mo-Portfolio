import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const OFFSETS = {
  up: { y: 16 },
  down: { y: -16 },
  left: { x: -16 },
  right: { x: 16 },
  none: {},
};

export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  as = 'div',
}) {
  const prefersReducedMotion = useReducedMotion();
  const MotionTag = motion[as] ?? motion.div;
  const offset = OFFSETS[direction] ?? OFFSETS.up;

  return (
    <MotionTag
      className={className}
      initial={prefersReducedMotion ? {} : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-30px 0px -30px 0px' }}
      transition={{ duration: 0.38, delay: Math.min(delay, 0.15), ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}
