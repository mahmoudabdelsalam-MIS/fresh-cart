/** @type {import('tailwindcss').Config} */
import flowbite from "flowbite-react/tailwind"

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    flowbite.content()
  ],
  theme: {
  extend: {
    fontFamily:{
      exo:['exo','sans-serif']
    },
    colors: {
      'neutral-primary-soft': '#ffffff',
      'neutral-secondary-medium': '#f5f5f5',
      'neutral-tertiary-medium': '#e5e5e5',

      'body': '#4b5563',
      'heading': '#111827',

      'fg-danger': '#dc2626',
      'fg-danger-strong': '#991b1b',
      'danger-soft': '#fee2e2',
    },
    borderRadius: {
      base: '8px',
    },
    boxShadow: {
      xs: '0 1px 2px rgba(0,0,0,0.05)',
    },
    borderColor: {
      default: '#e5e7eb',
      'default-medium': '#d1d5db',
    },
  },
},
  plugins: [
    flowbite.plugin()
  ],
}; 

