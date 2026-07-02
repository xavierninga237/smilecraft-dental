"use client";
import { motion, type HTMLMotionProps } from "framer-motion";

/** Thin re-export so feature components import motion from one place. */
export const M = motion;
export type MotionDivProps = HTMLMotionProps<"div">;
