/**
 * Direction hints for page transitions. Pass to `<Link transitionTypes={FORWARD}>`:
 * FORWARD = going deeper into the course (week → lesson, lesson → next lesson), BACK = going up or to the previous one.
 * The slide itself is defined in globals.css and mirrored for Arabic. Untyped links simply cross-fade.
 */
export const FORWARD = ["nav-forward"];
export const BACK = ["nav-back"];
