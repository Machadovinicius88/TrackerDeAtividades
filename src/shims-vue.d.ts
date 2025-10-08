/* eslint-disable */
declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}

import { ComponentCustomProperties } from 'vue'
import { Store } from 'vuex'
import { Estado } from './store' // ajuste esse caminho conforme necessário

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $store: Store<Estado>
  }
}
import { ComponentCustomProperties } from 'vue'
import { Store } from 'vuex'
import { Estado } from './store' // ajuste se necessário
import { Router } from 'vue-router'

declare module '@vue/runtime-core' {
  interface ComponentCustomProperties {
    $store: Store<Estado>
    $router: Router
  }
}