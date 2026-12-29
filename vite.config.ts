import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import redact from '@tanstack/redact/vite'

import viteReact, { reactCompilerPreset } from '@vitejs/plugin-react'

import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { nitro } from 'nitro/vite'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    nitro({ rollupConfig: { external: [/^@sentry\//] } }),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
    redact(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
})

export default config
