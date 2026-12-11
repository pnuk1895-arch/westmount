"use client";

import { useMemo, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import {
    fadeIn,
    lineGrow,
    revealVariants,
    staggerContainer,
    viewportOnce,
    type RevealDirection,
} from "@/lib/animation";

type MotionTag = "div" | "section" | "article" | "ul" | "li" | "p" | "span";

const tags = {
    div: motion.div,
    section: motion.section,
    article: motion.article,
    ul: motion.ul,
    li: motion.li,
    p: motion.p,
    span: motion.span,
} as const;

interface BaseProps {
    children?: ReactNode;
    as?: MotionTag;
    className?: string;
}

/* -------------------------------------------------------------------------
 * Reveal: animates one element when it scrolls into view.
 * <Reveal direction="left" delay={0.2}>...</Reveal>
 * ---------------------------------------------------------------------- */

interface RevealProps extends BaseProps {
    direction?: RevealDirection;
    /** Delay in seconds. */
    delay?: number;
    /** Set to false to replay every time it enters the screen. */
    once?: boolean;
}

export function Reveal({
    children,
    as = "div",
    direction = "up",
    delay = 0,
    once = true,
    className,
}: RevealProps) {
    const reduceMotion = useReducedMotion() === true;
    const Tag = tags[as] as typeof motion.div;

    return (
        <Tag
            initial="hidden"
            whileInView="visible"
            viewport={{ ...viewportOnce, once }}
            variants={
                reduceMotion
                    ? fadeIn
                    : revealVariants[direction]
            }
            custom={reduceMotion ? 0 : delay}
            className={cn("min-w-0", className)}
        >
            {children}
        </Tag>
    );
}

/* -------------------------------------------------------------------------
 * Stagger + StaggerItem: animates children one after another.
 * <Stagger as="ul"><StaggerItem as="li">...</StaggerItem></Stagger>
 * ---------------------------------------------------------------------- */

interface StaggerProps extends BaseProps {
    /** Seconds between each child. */
    stagger?: number;
    /** Seconds before the first child. */
    delay?: number;
    once?: boolean;
}

export function Stagger({
    children,
    as = "div",
    stagger = 0.12,
    delay = 0,
    once = true,
    className,
}: StaggerProps) {
    const reduceMotion = useReducedMotion() === true;
    const Tag = tags[as] as typeof motion.div;

    const variants = useMemo(
        () => staggerContainer(reduceMotion ? 0 : stagger, reduceMotion ? 0 : delay),
        [reduceMotion, stagger, delay]
    );

    return (
        <Tag
            initial="hidden"
            whileInView="visible"
            viewport={{ ...viewportOnce, once }}
            variants={variants}
            className={className}
        >
            {children}
        </Tag>
    );
}

interface StaggerItemProps extends BaseProps {
    direction?: RevealDirection;
}

export function StaggerItem({ children, as = "div", direction = "up", className }: StaggerItemProps) {
    const reduceMotion = useReducedMotion() === true;
    const Tag = tags[as] as typeof motion.div;

    return (
        <Tag variants={reduceMotion ? fadeIn : revealVariants[direction]} className={className}>
            {children}
        </Tag>
    );
}

/* -------------------------------------------------------------------------
 * GrowLine: accent line that grows from the left when it scrolls into view.
 * <GrowLine className="h-0.5 w-20 rounded-full bg-brand-orange" />
 * ---------------------------------------------------------------------- */

interface GrowLineProps {
    className?: string;
    delay?: number;
}

export function GrowLine({ className, delay = 0 }: GrowLineProps) {
    const reduceMotion = useReducedMotion() === true;

    return (
        <motion.span
            aria-hidden="true"
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={viewportOnce}
            variants={lineGrow}
            custom={delay}
            className={cn("block origin-left", className)}
        />
    );
}