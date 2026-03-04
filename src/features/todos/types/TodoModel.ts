export type TodoModel = {
    id: string;
    title: string
}

export type TodoResponse = {
    "items": TodoModel[],
    "total": number,
    "page": number,
    "limit": number,
    "totalPages": number
}