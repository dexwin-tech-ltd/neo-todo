import { createFileRoute } from '@tanstack/react-router'
import TodoFlow from '../modules/todo/flow/TodoFlow'

export const Route = createFileRoute('/')({
  component: TodoFlow
})