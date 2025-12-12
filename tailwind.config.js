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
          main: "#603678",
          bgmain: "#f4f4f4",
          textprimary: "#333333",

          border: "#E5E7EB",
        },
        secondary: {
          bgsecondary: "#8F72B2",
          textsecondary: "#6B7280",
        },
      },
      fontFamily: {
        openReguler: ["OpenSansReguler"],
        openMedium: ["OpenSansMedium"],
        openSemi: ["OpenSansSemi"],
        openBold: ["OpenSansBold"],
        poppins: ["Poppins"],
        poppinsMedium: ["PoppinsMedium"],
        poppinsSemiBold: ["PoppinsSemiBold"],
        poppinsBold: ["PoppinsBold"],
      },
    },
  },
  plugins: ["react-native-worklets/plugin"],
};
