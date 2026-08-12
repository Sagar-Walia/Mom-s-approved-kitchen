import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar-background)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
        "brand-blue": {
          50: "var(--brand-blue-50)",
          100: "var(--brand-blue-100)",
          200: "var(--brand-blue-200)",
          300: "var(--brand-blue-300)",
          400: "var(--brand-blue-400)",
          500: "var(--brand-blue-500)",
          600: "var(--brand-blue-600)",
          700: "var(--brand-blue-700)",
          800: "var(--brand-blue-800)",
          900: "var(--brand-blue-900)",
        },
        "brand-green": {
          50: "var(--brand-green-50)",
          100: "var(--brand-green-100)",
          200: "var(--brand-green-200)",
          300: "var(--brand-green-300)",
          400: "var(--brand-green-400)",
          500: "var(--brand-green-500)",
          600: "var(--brand-green-600)",
          700: "var(--brand-green-700)",
          800: "var(--brand-green-800)",
          900: "var(--brand-green-900)",
        },
        "brand-yellow": {
          50: "var(--brand-yellow-50)",
          100: "var(--brand-yellow-100)",
          200: "var(--brand-yellow-200)",
          300: "var(--brand-yellow-300)",
          400: "var(--brand-yellow-400)",
          500: "var(--brand-yellow-500)",
          600: "var(--brand-yellow-600)",
          700: "var(--brand-yellow-700)",
          800: "var(--brand-yellow-800)",
          900: "var(--brand-yellow-900)",
        },
        cream: {
          50: "var(--cream-50)",
          100: "var(--cream-100)",
          200: "var(--cream-200)",
          300: "var(--cream-300)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"],
        mono: ["var(--font-mono)"],
        display: ["var(--font-display)"],
        body: ["var(--font-sans)"],
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
