/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1F2A44",
        accent: "#0EA5E9"
      },
      borderRadius: {
        'xl2': '1rem'
      }
    },
  },
  plugins: [],
};
