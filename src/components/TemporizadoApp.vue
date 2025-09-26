<template>
    <div class="is-flex is-align-items-center is-justify-content-space-between">

                    <CronometroApp :tempoEmSegundos="tempoEmSegundos" />
                   
                    <button class="button" @click="iniciar" :disabled="cronometroRodando">
                        <span class="icon">
                         <i class="fas fa-play"></i>
                        </span>
                         <span>play</span>
                    </button>

                   <button class="button" @click="finalizar" :disabled="!cronometroRodando" >
                      <span class="icon">
                        <i class="fas fa-stop"></i>
                      </span>
                      <span>stop</span>

                    </button>

                </div>
</template>

<script lang="ts">

   import { defineComponent } from 'vue';
   import CronometroApp from './CronometroApp.vue'; 


   export default defineComponent ({
      name: 'TemporizadoApp',
      emits:['aoTemporizadoFinalizado'],
     components:{
        CronometroApp

         },
         data () {
          return {
             tempoEmSegundos:0,
             cronometro: 0,
             cronometroRodando:false
            }
         },

             methods: {
              iniciar() {
              this.cronometroRodando = true
              this.cronometro= setInterval(() => {
              this.tempoEmSegundos += 1
             },1000)
            
         },
         finalizar () {
            this.cronometroRodando = false
            clearInterval(this.cronometro)
            this.$emit('aoTemporizadoFinalizado', this.tempoEmSegundos)
            this.tempoEmSegundos = 0
        }   
    }

});

</script>

<style scoped>
.is-flex {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1px 7px; /* 7px em cima/baixo, 11px nas laterais */
  background-color: #fafafa;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  gap: 1rem;
}

.button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  font-weight: 600;
  font-size: 1rem;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  color: #fff;
  background-color: #4CAF50; /* verde */
  transition: background-color 0.25s ease;
}

.button:disabled {
  background-color: #c1c1c1;
  cursor: not-allowed;
}

.button:hover:not(:disabled) {
  background-color: #45a045;
}

.button .icon {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
}

button:last-child {
  background-color: #f44336; /* vermelho */
}

button:last-child:hover:not(:disabled) {
  background-color: #d7362f;
}

/* Para telas pequenas, deixa os botões em coluna */
@media (max-width: 480px) {
  .is-flex {
    flex-direction: column;
    align-items: stretch;
  }

  .button {
    width: 100%;
    justify-content: center;
  }
}
</style>