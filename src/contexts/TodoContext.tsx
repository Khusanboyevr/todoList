import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-toastify';

export interface Todo {
    id: string;
    text: string;
    completed: boolean;
    createdAt: number;
}

interface TodoContextType {
    todos: Todo[];
    addTodo: (text: string) => void;
    toggleTodo: (id: string) => void;
    deleteTodo: (id: string) => void;
    updateTodo: (id: string, text: string) => void;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [todos, setTodos] = useState<Todo[]>(() => {
        const saved = localStorage.getItem('todos');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    const addTodo = (text: string) => {
        const newTodo: Todo = {
            id: crypto.randomUUID(),
            text,
            completed: false,
            createdAt: Date.now(),
        };
        setTodos([newTodo, ...todos]);
        toast.success("Yangi vazifa qo'shildi!");
    };

    const toggleTodo = (id: string) => {
        setTodos(todos.map(todo => {
            if (todo.id === id) {
                const newStatus = !todo.completed;
                toast.info(newStatus ? "Vazifa bajarildi deb belgilandi" : "Vazifa faol holatga qaytarildi");
                return { ...todo, completed: newStatus };
            }
            return todo;
        }));
    };

    const deleteTodo = (id: string) => {
        setTodos(todos.filter(todo => todo.id !== id));
        toast.error("Vazifa o'chirildi");
    };

    const updateTodo = (id: string, text: string) => {
        setTodos(todos.map(todo => {
            if (todo.id === id) {
                toast.success("Vazifa tahrirlandi");
                return { ...todo, text };
            }
            return todo;
        }));
    };

    return (
        <TodoContext.Provider value={{ todos, addTodo, toggleTodo, deleteTodo, updateTodo }}>
            {children}
        </TodoContext.Provider>
    );
};

export const useTodo = () => {
    const context = useContext(TodoContext);
    if (context === undefined) {
        throw new Error('useTodo must be used within a TodoProvider');
    }
    return context;
};
