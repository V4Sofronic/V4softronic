import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { loadProjects } from '../content/projects/load-projects.js';
import { projectContentPlugin } from '../scripts/project-content-plugin.js';

export default defineConfig(async ({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const projects = await loadProjects();

  return {
    root: 'client',
    plugins: [react(), projectContentPlugin(projects, mode)],
    define: {
      __V4_WHATSAPP_NUMBER__: JSON.stringify(env.WHATSAPP_NUMBER || '923294574521'),
      __V4_OPENING_HOURS__: JSON.stringify(env.OPENING_HOURS || 'Mon-Thu 10:00-19:00; Fri 10:00-13:00,15:00-19:00; Sat 11:00-17:00; Sun Closed')
    },
    build: {
      outDir: '../dist/client',
      emptyOutDir: true,
      sourcemap: true
    },
    server: {
      port: 5173,
      host: '0.0.0.0'
    }
  };
});
