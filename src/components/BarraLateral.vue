<template>
    <header class="sidebar-header">
        <h1>
        <img src="../assets/logo.png" alt="logo">
        </h1>

        <button class="button" @click="alterarTema">
          {{ textoBotao }}

        </button>

        <div>
          <nav class="panel mt-5">
            <ul>
              <li>   
                   <router-link to="/" class="link">
                    <i class="fas fa-tasks"></i>
                    ListaTarefas
                   </router-link>
            
              </li>
              <li>   
                   <router-link to="/projetos" class="link">
                    <i class="fas fa-project-diagram"></i>
                    ListaProjetos
                   </router-link>
            
              </li>
            </ul>
          </nav>
        </div>
    </header>

</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent ({
    name:'BarraLateral',
    emits: ['aoTemaAlterado'],
    data() {
      return {
        modoEscuroAtivo: false
      }
    },
    computed: {
      textoBotao () {
        if (this.modoEscuroAtivo) {
          return 'Desativar modo escuro'
        }
        return 'Ativar modo escuro'

      }
    },
    methods: {
      alterarTema () {
        this.modoEscuroAtivo = !this.modoEscuroAtivo
        this.$emit('aoTemaAlterado', this.modoEscuroAtivo)

      }
    }
});


</script>


<style scoped>
/* Estilos existentes */
header {
  padding: 1rem;
  background: #0d3b66;
  width: 100%;
  height: 100vh;
  text-align: center;
}

/* Centralização da logo */
.sidebar-header {
  display: flex;
  justify-content: center;  /* Centraliza horizontalmente */
  align-items: center;      
  flex-direction: column;   
}

.sidebar-header h1 {
  margin: 0;
}

.sidebar-header img {
  max-width: 100%;
  height: auto;
  display: block;
}

/* Responsivo */
@media only screen and (max-width: 768px) {
  header {
    padding: 2.5rem;
    height: auto;
  }
}

.panel li {
  margin: 8px 0;
}

.link {
  color: #fff;
}

.link:hover {
  color:#FAF0CA;
}
.link.router-link-active {
  color:#FAF0CA;
}
</style>