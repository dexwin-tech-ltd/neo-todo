import { createRootRoute } from '@tanstack/react-router'
import TodoPageLayout from '../modules/todo/layouts/TodoPageLayout'

export const Route = createRootRoute({ component: TodoPageLayout })