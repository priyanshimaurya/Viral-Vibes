import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
   server: {
    allowedHosts: ['playpen-panda-pension.ngrok-free.dev'],
  },
  preview: {
    allowedHosts: ['playpen-panda-pension.ngrok-free.dev'],
  },
});




