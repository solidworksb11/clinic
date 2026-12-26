import {defineConfig} from 'astro/config';
import tailwind from '@tailwindcss/vite';
const repo = process.env.GITHUB_REPOSITORY?.split('/');
export default defineConfig({site:repo ? `https://${repo[0]}.github.io` : undefined,base:repo && repo[1] !== `${repo[0]}.github.io` ? `/${repo[1]}` : '/',vite:{plugins:[tailwind()]}});