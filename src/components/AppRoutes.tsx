import React from 'react'
import { Route, Routes } from 'react-router-dom'
import TodoList from '../features/todos/components/TodoList'

type Props = {}

export const AppRoutes = (props: Props) => {
  return (
    <Routes>
      <Route path='/todos' element={<TodoList></TodoList>} />
    </Routes>
  )
}