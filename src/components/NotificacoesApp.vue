<template>
  <div class="notificacoes">   
     <article
  class="message"
  :class="contexto[notificacao.tipo]"
  v-for="notificacao in notificacoes"
  :key="notificacao.id"
>
  <header class="message-header">
    <p>{{ notificacao.titulo }}</p>
  </header>
  <div class="message-body">
    {{ notificacao.texto }}
  </div>
</article>
  </div>

</template>

<script  lang="ts">
import { computed, defineComponent } from 'vue';
import { useStore } from '@/store';
import { tipoNotificacao } from '@/interfaces/INotificacao';


export default defineComponent ({
    name: 'NotificacoesApp',
    data() {
        return {
            contexto: {
                [tipoNotificacao.SUCESSO]: 'is-success',
                [tipoNotificacao.ATENCAO]: 'is-warning',
                [tipoNotificacao.FALHA]:   'is-danger',
            }
        }
    },
    setup() {
        const store = useStore();
        return {
            notificacoes: computed(() => store.state.notificacoes)
        }
    }
});
</script>

<style scoped>
.notificacoes {
    position: absolute;
    right: 0;
    width: 200px;       
    padding: 8px;
    z-index: 105px;
}
</style>