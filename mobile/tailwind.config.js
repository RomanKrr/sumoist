/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#BC002D",
        secondary: "#F5F4F0",
        accent: "#1A1A1A",
      },
      fontFamily: {
        interLight: ["Inter_300Light"],
        inter: ["Inter_400Regular"],
        interMedium: ["Inter_500Medium"],
        interBold: ["Inter_600SemiBold"],
      },
    },
  },
  plugins: [],
}