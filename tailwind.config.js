/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          main: "#8000ff",
          bgmain: "#f4f4f4",
          textprimary: "#333333",

          border: "#E5E7EB",
        },
        secondary: {
          textsecondary: "#6B7280",
        },
      },
      fontFamily: {
        openReguler: ["OpenSansReguler"],
        openMedium: ["OpenSansMedium"],
        openSemi: ["OpenSansSemi"],
        openBold: ["OpenSansBold"],
      },
    },
  },
  plugins: ["react-native-worklets/plugin"],
};
