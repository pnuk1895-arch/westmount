import type { Variants } from "motion/react";

/* -------------------------------------------------------------------------
 * Shared motion settings. Import from here so every animation on the site
 * uses the same easing, speed and distance.
 * ---------------------------------------------------------------------- */

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const DURATION = 0.6;
export const DISTANCE = 28;

/** Trigger once, when 20% of the element is visible. */
export const viewportOnce = { once: true, amount: 0.2 } as const;

/* -------------------------------------------------------------------------
 * Reveal variants (scroll into view)
 * Use with: initial="hidden" whileInView="visible" custom={delaySeconds}
 * ---------------------------------------------------------------------- */

export type RevealDirection = "up" | "down" | "left" | "right" | "scale" | "fade";

interface Offset {
    x?: number;
    y?: number;
    scale?: number;
}

function createReveal(hidden: Offset): Variants {
    return {
        hidden: { opacity: 0, ...hidden },
        visible: (delay: number = 0) => ({
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            transition: { duration: DURATION, ease: EASE_OUT, delay },
        }),
    };
}

export const fadeIn = createReveal({});
export const fadeUp = createReveal({ y: DISTANCE });
export const fadeDown = createReveal({ y: -DISTANCE });
export const slideLeft = createReveal({ x: -DISTANCE * 1.5 });
export const slideRight = createReveal({ x: DISTANCE * 1.5 });
export const scaleIn = createReveal({ scale: 0.92 });

export const revealVariants: Record<RevealDirection, Variants> = {
    up: fadeUp,
    down: fadeDown,
    left: slideLeft,
    right: slideRight,
    scale: scaleIn,
    fade: fadeIn,
};

/* -------------------------------------------------------------------------
 * Stagger container (children use any reveal variant)
 * ---------------------------------------------------------------------- */

export const staggerContainer = (stagger: number = 0.12, delayChildren: number = 0): Variants => ({
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren } },
});

/* -------------------------------------------------------------------------
 * Small accents
 * ---------------------------------------------------------------------- */

/** Accent line that grows from the left. */
export const lineGrow: Variants = {
    hidden: { scaleX: 0 },
    visible: (delay: number = 0) => ({
        scaleX: 1,
        transition: { duration: 0.8, ease: EASE_OUT, delay },
    }),
};

/** Icon or badge that pops in. */
export const popIn: Variants = {
    hidden: { opacity: 0, scale: 0.4 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: { type: "spring", stiffness: 380, damping: 18, delay: 0.1 },
    },
};

/* -------------------------------------------------------------------------
 * Hover and tap presets
 * Use with: whileHover={hoverLift} whileTap={tapScale} transition={springSoft}
 * ---------------------------------------------------------------------- */

export const hoverLift = { y: -8 } as const;
export const hoverScale = { scale: 1.04 } as const;
export const tapScale = { scale: 0.96 } as const;

export const springSoft = { type: "spring", stiffness: 300, damping: 22 } as const;