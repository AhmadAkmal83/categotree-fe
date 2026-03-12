import { createApp } from 'vue'
import { registerPlugins } from '@/plugins'
import App from './App.vue'

// 1. Roboto for English/German (LTR)
import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'

// 2. Cairo for Arabic (RTL)
import '@fontsource/cairo/400.css'
import '@fontsource/cairo/500.css'
import '@fontsource/cairo/700.css'

// 3. Monospace for code snippets
import '@fontsource/roboto-mono/400.css'

// 4. Styles
import './styles/tailwind.css'
import './styles/main.scss'

const app = createApp(App)

registerPlugins(app)

app.mount('#app')
