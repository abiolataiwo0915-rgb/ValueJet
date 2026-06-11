import type { Config } from 'tailwindcss'
const config: Config = { darkMode: ['class'], content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'], theme: { extend: { colors: { brand: {50:'#fff1f7',100:'#ffe4ef',500:'#b10655',600:'#97014a',700:'#760039',900:'#3b061f'}, ink:'#0f172a'}, boxShadow: { soft:'0 10px 30px rgba(15,23,42,.08)'} }}, plugins: [require('tailwindcss-animate')] }
export default config
