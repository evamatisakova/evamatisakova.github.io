import { defineConfig } from 'astro/config';


export default defineConfig({
    site: 'https://evamatisakova.github.io',
    // zachová medzery medzi inline prvkami (predvolené správanie Astro 7 ich odstraňuje)
    compressHTML: true,
    vite: {
        // SimpleLightbox zapisuje do Node premennej `global`, ktorá v prehliadači neexistuje
        define: {
            global: 'globalThis'
        },
        css: {
            preprocessorOptions: {
                scss: {
                    // upozornenia z Bootstrapu 5, ktorý ešte používa @import
                    quietDeps: true,
                    silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function']
                }
            }
        }
    }
})
