import { useTodo } from '../contexts/TodoContext'
import TodoItem from './TodoItem'

export default function TodoList() {
    const { todos } = useTodo()

    const pendingTodos = todos.filter(todo => !todo.completed)
    const completedTodos = todos.filter(todo => todo.completed)

    if (todos.length === 0) {
        return (
            <div className="text-center py-10 text-muted-foreground">
                Hali vazifalar yo'q
            </div>
        )
    }

    return (
        <div className="space-y-10">
            {pendingTodos.length > 0 && (
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold border-b pb-2 flex justify-between items-center text-primary">
                        <span>Bajarilmagan</span>
                        <span className="text-sm font-normal text-muted-foreground bg-secondary px-2.5 py-0.5 rounded-full">
                            {pendingTodos.length}
                        </span>
                    </h3>
                    <div className="flex flex-col gap-3">
                        {pendingTodos.map((todo) => (
                            <TodoItem key={todo.id} todo={todo} />
                        ))}
                    </div>
                </div>
            )}

            {completedTodos.length > 0 && (
                <div className="space-y-4 opacity-80">
                    <h3 className="text-lg font-semibold border-b pb-2 flex justify-between items-center text-muted-foreground">
                        <span>Bajarilgan</span>
                        <span className="text-sm font-normal text-muted-foreground bg-secondary px-2.5 py-0.5 rounded-full">
                            {completedTodos.length}
                        </span>
                    </h3>
                    <div className="flex flex-col gap-3">
                        {completedTodos.map((todo) => (
                            <TodoItem key={todo.id} todo={todo} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}
