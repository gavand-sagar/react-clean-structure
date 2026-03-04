import { TodoApiService } from "../services/todosService"
import { useQuery } from "@tanstack/react-query"
import type { TodoResponse } from "../types/TodoModel"
import TodoItem from "./TodoItem"
import { useUsername } from "../../../hooks/useUsername"


function useTodos() {
    return useQuery<TodoResponse>({
        queryKey: ['todos'],
        queryFn: TodoApiService.getAll
    })
}

export default function TodoList() {
    // tanstack query
    const { data: todos } = useTodos() 

    const username = useUsername()

    return (
        <div>
            {
                todos?.items.map((x: any) => <TodoItem id={x.id} title={x.title} />)
            }
        </div>
    )
}