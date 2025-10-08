import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import ListaTarefas from '@/views/ListaTarefas.vue';
import ListaProjetos from '@/views/projetos/ListaProjetos.vue';
import FormularioLista from '@/views/projetos/FormularioLista.vue';

const rotas: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Tarefas',
    component: ListaTarefas
  },
  {
    path: '/projetos',
    name: 'ListaProjetos',
    component: ListaProjetos
  },
  {
    path: '/projetos/novo',
    name: 'FormularioLista',
    component: FormularioLista
  },
    {
    path: '/projetos/:id',
    name: 'Editar projeto',
    component: FormularioLista,
    props: true
  },


];

const roteador = createRouter({
  history: createWebHistory(),
  routes: rotas
});

export default roteador;
