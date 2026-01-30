import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useTodo } from '../contexts/TodoContext'

export default function TodoForm({ onSuccess }: { onSuccess?: () => void }) {
    const [text, setText] = useState('')
    const { addTodo } = useTodo()

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (text.trim()) {
            addTodo(text.trim())
            setText('')
            onSuccess?.()
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 py-4">
            <Input
                type="text"
                placeholder="Vazifa matni..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full"
                autoFocus
            />
            <Button type="submit" className="w-full">
                Saqlash
            </Button>
        </form>
    )
}
