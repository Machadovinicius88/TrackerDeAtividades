
<template>
<BoxApp>
    <div class="columns">
        <div class="column is-7">
          {{ tarefa.descricao || 'Tarefa sem descrição' }}
        </div>
        <div class="column">
           <CronometroApp :tempoEmSegundos="tarefa.duracaoEmSegundos"/>
        </div>

    </div>

</BoxApp>

</template>

<script lang="ts">

import { defineComponent, PropType } from 'vue';
import CronometroApp from './CronometroApp.vue';
import ITarefas from '@/interfaces/ITarefas';
import BoxApp from './BoxApp.vue';


export default defineComponent ({
    name: 'TarefaApp',
    components: {
        CronometroApp,
        BoxApp
    },
    props: {
        tarefa: {
            type: Object as PropType <ITarefas>,
                required: true  
        }
    }
})

</script>

