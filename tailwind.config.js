/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: { DEFAULT: '#3D9DF6', 2: '#7CB9FF' },
        vsc: {
          titlebar: '#3c3c3c',
          activity: '#333333',
          sidebar:  '#252526',
          editor:   '#1e1e1e',
          panel:    '#1f1f1f',
          border:   '#2a2a2a',
          status:   '#007acc',
          statusText: '#ffffff',
          selection: '#264F78',
          accent:   '#3794ff',
          tabActive: '#1e1e1e',
          tabInactive: '#2d2d2d'
        }
      },
      boxShadow: {
        panel: '0 0 0 1px rgba(0,0,0,0.3) inset'
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography')
  ]
}
