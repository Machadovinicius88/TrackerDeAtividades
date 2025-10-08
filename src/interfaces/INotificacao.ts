export enum tipoNotificacao {
    SUCESSO,
    FALHA,
    ATENCAO
}

export interface INotificacao {
    titulo: string
    texto: string
    tipo:tipoNotificacao
    id: number
}