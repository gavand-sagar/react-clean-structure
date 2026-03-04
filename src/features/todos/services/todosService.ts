import type { TodoResponse } from "../types/TodoModel"

export const TodoApiService = {
    getAll: (): Promise<TodoResponse> => {
        return fetch('/api/todos').then(x => x.json())
    }
}