import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { cream: '#fbf7f2', ink: '#302b35', coral: '#e98970', lavender: '#ded8ee', mint: '#d4e8d8' }, fontFamily: { sans: ['var(--font-dm-sans)'], serif: ['var(--font-playfair)'] } } }, plugins: [] };
export default config;
