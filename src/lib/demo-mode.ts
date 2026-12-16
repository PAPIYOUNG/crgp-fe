/*
 * Public read-only demo flag.
 * NEXT_PUBLIC_ variables are inlined at build time: set NEXT_PUBLIC_DEMO_MODE
 * in the build environment (e.g. Vercel) and redeploy for changes to apply.
 * This only hides controls; the backend (DEMO_MODE=true) enforces read-only.
 */
export const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === 'true';
