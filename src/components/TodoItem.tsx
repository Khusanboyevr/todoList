import { useState } from 'react'
import { Icon } from '@iconify/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { useTodo, type Todo } from '../contexts/TodoContext'
import { cn } from '@/lib/utils'

interface TodoItemProps {
    todo: Todo
}

export default function TodoItem({ todo }: TodoItemProps) {
    const { toggleTodo, deleteTodo, updateTodo } = useTodo()
    const [isEditing, setIsEditing] = useState(false)
    const [editText, setEditText] = useState(todo.text)

    const handleUpdate = () => {
        if (editText.trim() && editText.trim() !== todo.text) {
            updateTodo(todo.id, editText.trim())
        }
        setIsEditing(false)
    }

    const handleCancel = () => {
        setEditText(todo.text)
        setIsEditing(false)
    }

    return (
        <div className="flex items-center gap-3 p-4 border rounded-xl bg-card hover:bg-accent/50 transition-all shadow-sm">
            <Checkbox
                checked={todo.completed}
                onCheckedChange={() => toggleTodo(todo.id)}
                className="h-5 w-5"
            />

            <div className="flex-1">
                {isEditing ? (
                    <div className="flex gap-2">
                        <Input
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            autoFocus
                            className="h-9"
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') handleUpdate()
                                if (e.key === 'Escape') handleCancel()
                            }}
                        />
                        <Button size="icon" onClick={handleUpdate} className="bg-green-600 hover:bg-green-700 h-9 w-9">
                            <Icon icon="mdi:check" className="h-5 w-5" />
                        </Button>
                        <Button size="icon" variant="outline" onClick={handleCancel} className="h-9 w-9">
                            <Icon icon="mdi:close" className="h-5 w-5" />
                        </Button>
                    </div>
                ) : (
                    <span className={cn(
                        "text-base",
                        todo.completed && "line-through text-muted-foreground"
                    )}>
                        {todo.text}
                    </span>
                )}
            </div>

            <div className="flex gap-1">
                {!isEditing && (
                    <Button size="icon" variant="ghost" className="h-9 w-9" onClick={() => setIsEditing(true)}>
                        <Icon icon="mdi:pencil" className="h-5 w-5 text-muted-foreground" />
                    </Button>
                )}
                <Button size="icon" variant="ghost" className="h-9 w-9 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => deleteTodo(todo.id)}>
                    <Icon icon="mdi:delete" className="h-5 w-5" />
                </Button>
            </div>
        </div>
    )
}
