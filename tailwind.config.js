```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Existing site colors (preserved)
        // You can add or modify colors here as needed
        // Example: custom navbar blue
        'navblue': '#0d6efd',
        // If you need to adjust the default blue shade:
        // blue: {
        //   500: '#3b82f6',
        // },
      },
    },
  },
  plugins: [],
};
```