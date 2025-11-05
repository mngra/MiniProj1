import { createMemoryHistory, createRouter } from 'vue-router'

import HobbiesView from './components/HobbiesView.vue'
import OQueFaco from './components/OQueFacoView.vue'
import QuemSouEuView from './components/QuemSouEuView.vue'

const routes = [
  { path: '/', component: QuemSouEuView },
  { path: '/oquefaco', component: OQueFaco },
  { path: '/hobbies', component: HobbiesView },
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

export default router