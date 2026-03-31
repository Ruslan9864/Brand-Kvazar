import { motion, useScroll, useSpring } from 'motion/react';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      {/* Top progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-px bg-[var(--star-white)] origin-left z-50"
        style={{ scaleX }}
      />
      
      {/* Side coordinate indicator */}
      <motion.div
        className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div className="flex flex-col items-center gap-4">
          <div className="w-px h-32 bg-[var(--grid-line)]">
            <motion.div
              className="w-px bg-[var(--star-white)] origin-top"
              style={{ scaleY: scrollYProgress }}
            />
          </div>
          <motion.div
            className="text-[10px] font-mono opacity-40 tracking-wider"
            style={{
              rotate: -90,
              transformOrigin: 'center'
            }}
          >
            SCROLL PROGRESS
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}
