import Vue from '@vitejs/plugin-vue'
import ReactivityTransform from '@vue-macros/reactivity-transform/vite'
import { resolve } from 'path'
import type { RollupWarning } from 'rollup'
import AutoImport from 'unplugin-auto-import/vite'
import { TDesignResolver } from 'unplugin-vue-components/resolvers'
import Components from 'unplugin-vue-components/vite'
import VueMacros from 'unplugin-vue-macros/vite'
import { defineConfig } from 'vite'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import tsConfigPaths from 'vite-tsconfig-paths'

// Plugin configurations
const vuePlugins = {
  VueMacros: VueMacros({
    plugins: {
      vue: Vue(),
    },
  }),
  AutoImport: AutoImport({
    dirs: ['./src/composables'],
    imports: ['vue', '@vueuse/core'],
    resolvers: [TDesignResolver({ library: 'vue-next', esm: true })],
    dts: './types/imports.d.ts',
  }),
  Components: Components({
    directoryAsNamespace: true,
    dirs: ['./src/components'],
    resolvers: [TDesignResolver({ library: 'vue-next', esm: true })],
    dts: './types/components.d.ts',
  }),
  SvgIcons: createSvgIconsPlugin({
    iconDirs: [`${process.cwd()}/src/assets/icons`],
    symbolId: 'umo-icon-[name]',
    customDomId: 'umo-icons',
  }),
}

// Build configuration
const buildConfig = {
  lib: {
    entry: resolve(__dirname, 'src/components/index.ts'),
    name: 'UmoEditor',
    fileName: (format: any) => `umo-editor.${format}.js`,
  },
  outDir: 'dist',
  copyPublicDir: false,
  minify: 'esbuild' as const,
  cssMinify: true,
  rollupOptions: {
    external: ['vue', '@vue-monaco/editor', 'monaco-editor'],
    output: {
      globals: {
        vue: 'Vue',
        '@vue-monaco/editor': 'VueMonaco',
        'monaco-editor': 'monaco',
      },
    },
    onwarn(warning: RollupWarning, warn: (warning: RollupWarning) => void) {
      if (warning.code === 'UNUSED_EXTERNAL_IMPORT') return
      warn(warning)
    },
  },
}

const cssConfig = {
  preprocessorOptions: {
    less: {
      modifyVars: { '@prefix': 'umo' },
      javascriptEnabled: true,
    },
  },
}

export default defineConfig({
  base: '/umo-editor',
  plugins: [
    // Vue({
    //   template: {
    //     compilerOptions: {
    //       // Required for web components
    //       // Exclude TDesign components (they start with 't-')
    //       isCustomElement: (tag) => tag.startsWith('t-') ? false : tag.includes('-') && !tag.startsWith('umo-')
    //     },
    //   },
    // }),
    tsConfigPaths(),
    ReactivityTransform(),
    ...Object.values(vuePlugins),
  ],
  css: cssConfig,
  build: buildConfig,
  resolve: {
    alias: {
      '@': `${process.cwd()}/src`,
    },
  },
  optimizeDeps: {
    include: ['@guolao/vue-monaco-editor', 'monaco-editor'],
  },
})

//Test Vite Config

// import vue from '@vitejs/plugin-vue'
// import path from 'path'
// import { defineConfig } from 'vite'

// export default defineConfig({
//   plugins: [vue()],
//   resolve: {
//     alias: {
//       '@': path.resolve(__dirname, './src'),
//     },
//   },
//   build: {
//     lib: {
//       entry: 'src/extensions/web-component/web-component.ts',
//       name: 'UmoEditor',
//       fileName: (format) => `umo-editor.${format}.js`,
//       formats: ['es', 'umd'],
//     },
//     rollupOptions: {
//       external: ['vue'],
//       output: {
//         globals: {
//           vue: 'Vue',
//         },
//       },
//     },
//   },
// })
