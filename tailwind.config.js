export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "var(--charcoal)",
        burntOrange: "var(--burnt-orange)",
        bloodRed: "var(--blood-red)",
        gold: "var(--gold)",
        dustyBeige: "var(--dusty-beige)",
        deepBrown: "var(--deep-brown)",
      },
      fontFamily: {
        condensed: ["Bebas Neue", "sans-serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
