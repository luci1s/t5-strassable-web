import { defineConfig } from 'vite';

// https://vitejs.dev/config
export default defineConfig(async () => {
    const tailwindcss = (await import('@tailwindcss/vite')).default;

    return {
        build: {
            rollupOptions: {
                external: ["ws", "bufferutil"]
            }
        },
        plugins: [
            tailwindcss(),
        ],
    };
});
