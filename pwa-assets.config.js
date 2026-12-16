import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config';

export default defineConfig({
  preset: {
    ...minimal2023Preset,
    maskable: { ...minimal2023Preset.maskable, resizeOptions: { background: '#C4532B' } },
    apple: { ...minimal2023Preset.apple, resizeOptions: { background: '#C4532B' } }
  },
  images: ['public/favicon.svg']
});
