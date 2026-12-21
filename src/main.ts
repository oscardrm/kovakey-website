import { ViteSSG } from 'vite-ssg'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/hanken-grotesk'
import '@fontsource-variable/jetbrains-mono'
import './styles/base.css'
import App from './App.vue'
import Home from './pages/Home.vue'
import Privacy from './pages/Privacy.vue'
import Docs from './pages/Docs.vue'

export const createApp = ViteSSG(App, {
  routes: [
    { path: '/', component: Home, props: { lang: 'en' } },
    { path: '/es', component: Home, props: { lang: 'es' } },
    { path: '/privacy', component: Privacy, props: { lang: 'en' } },
    { path: '/es/privacidad', component: Privacy, props: { lang: 'es' } },
    { path: '/docs', component: Docs, props: { lang: 'en' } },
    { path: '/es/docs', component: Docs, props: { lang: 'es' } },
    { path: '/docs/icloud', component: Docs, props: { lang: 'en', page: 'icloud' } },
    { path: '/es/docs/icloud', component: Docs, props: { lang: 'es', page: 'icloud' } },
  ],
  scrollBehavior(to) {
    return to.hash ? { el: to.hash } : { top: 0 }
  },
})
