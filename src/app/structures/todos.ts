export enum TStatus {
    Created,
    Completed,
    Failed,
    Expired
}
export interface ITodo {
    id?: string;
    content: string;
    description?: string;
    status?: TStatus;
    createdAt?: any;
}