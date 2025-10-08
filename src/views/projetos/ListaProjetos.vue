<template>
  <div class="projetos">
    <h1 class="title">Projetos</h1>

    <router-link to="/projetos/novo" class="button is-primary mb-4">
      + Novo projeto
    </router-link>

 
    <table class="table is-fullwidth is-striped">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="projeto in projetos" :key="projeto.id">
          <td>{{ projeto.id }}</td>
          <td>{{ projeto.nome }}</td>
          <td>
            <router-link
              class="button is-small is-info"
              :to="`/projetos/${projeto.id}`"
            >
              ✎ Editar
            </router-link>
         
            <button
              class="button is-small is-danger"
              @click="excluirProjeto(projeto.id)"
            >
              🗑️ Excluir
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <router-view />
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import { useStore } from 'vuex'
import { key } from '@/store'
import { EXCLUIR_PROJETO } from '@/store/tipo-mutacoes'

export default defineComponent({
  name: 'ListaProjetos',
  setup() {
    const store = useStore(key)
    const projetos = computed(() => store.state.projetos)

    function excluirProjeto(id: string) {
      const confirmar = window.confirm('Tem certeza que deseja excluir este projeto?')
      if (confirmar) {
        store.commit(EXCLUIR_PROJETO, id)
      }
    }

    return {
      projetos,
      excluirProjeto
    }
  }
})
</script>

<style scoped>
.projetos {
  padding: 1.25rem;
}

.title.tag {
  padding: 0.5rem 1rem;
  color: white;
}

.buttons {
  display: flex;
  gap: 0.5rem;
}
</style>