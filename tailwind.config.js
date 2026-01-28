/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ice-ash': '#E8E8E8',
        'frosted-ash': '#F5F5F5',
        'crystal-grey': '#D3D3D3',
        'grey-prism': '#C0C0C0',
        'glacier-diamond': '#B8B8B8',
        'chill-facet': '#A8A8A8',
        'arctic-ash': '#9E9E9E',
        'glass-carbon': '#808080',
        'cold-gem': '#6B6B6B',
        'ice-blue': '#E0F2F1',
        'frost-blue': '#B2DFDB',
        'crystal-blue': '#80CBC4',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
