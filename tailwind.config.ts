import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

/** A theme colour, from its OKLCH triplet in globals.css. */
const token = (name: string) => `oklch(var(--${name}) / <alpha-value>)`;

/**
 * A step of the type scale (--step-n in globals.css), with the line-height
 * and tracking that go with it, so choosing a size is one decision. Tracking
 * is in em and tightens as the type grows; body sizes stay at 0.
 */
const step = (
  n: number,
  lineHeight: string,
  letterSpacing = "0",
): [string, { lineHeight: string; letterSpacing: string }] => [
  `var(--step-${n})`,
  { lineHeight, letterSpacing },
];

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  prefix: "",
  theme: {
    // Replaces Tailwind's sizes rather than adding to them: a major third
    // from 1rem, so no text-* utility can land off the scale.
    //
    // Weight goes with size too, but is set in the markup: light (300) only
    // from 3xl up, regular (400) for body and leads, medium (500) for
    // headings of 2xl and smaller and for emphasis. Nothing heavier is used.
    fontSize: {
      xs: step(-1, "1.5"),
      base: step(0, "1.6"),
      xl: step(1, "1.4"),
      "2xl": step(2, "1.3", "-0.01em"),
      "3xl": step(3, "1.25", "-0.015em"),
      "4xl": step(4, "1.2", "-0.02em"),
      "5xl": step(5, "1.1", "-0.02em"),
      "6xl": step(6, "1.1", "-0.02em"),
      "7xl": step(7, "1.1", "-0.02em"),
      "8xl": step(8, "1", "-0.02em"),
      "9xl": step(9, "1", "-0.02em"),
      "10xl": step(10, "1", "-0.02em"),
      "11xl": step(11, "1", "-0.02em"),
      // A major third has no step between xs and base, or between base and
      // xl. These two names exist only so shadcn/ui components, which are
      // written against Tailwind's defaults, stay on the scale when added.
      sm: step(-1, "1.5"),
      lg: step(1, "1.4"),
      // Hero headline: fluid between steps. See --hero in globals.css, which
      // other elements are positioned against.
      hero: ["var(--hero)", { lineHeight: "1", letterSpacing: "-0.02em" }],
    },
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        border: token("border"),
        input: token("input"),
        ring: token("ring"),
        background: token("background"),
        // Text, strongest first: foreground, body, muted-foreground, faint.
        foreground: token("foreground"),
        body: token("body"),
        faint: token("faint"),
        signal: token("signal"),
        primary: {
          DEFAULT: token("primary"),
          foreground: token("primary-foreground"),
        },
        secondary: {
          DEFAULT: token("secondary"),
          foreground: token("secondary-foreground"),
        },
        destructive: {
          DEFAULT: token("destructive"),
          foreground: token("destructive-foreground"),
        },
        muted: {
          DEFAULT: token("muted"),
          foreground: token("muted-foreground"),
        },
        accent: {
          DEFAULT: token("accent"),
          foreground: token("accent-foreground"),
        },
        popover: {
          DEFAULT: token("popover"),
          foreground: token("popover-foreground"),
        },
        card: {
          DEFAULT: token("card"),
          foreground: token("card-foreground"),
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [animate],
};

export default config;
