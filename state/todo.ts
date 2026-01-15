import { TodoItem, TodoList } from '@/schema/todoListSchema';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface TodoStore {
    todos: TodoList;
    addTodo: (title: string) => void;
    removeTodo: (id: string) => void;
    toggleTodo: (id: string) => void;
}

export const useTodoStore = create(
    persist<TodoStore>(
        (set) => ({
            todos: [],
            addTodo: (title) =>
                set((state) => {
                    const newTodo: TodoItem = {
                        id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
                        title,
                        completed: false,
                    };

                    return { todos: [...state.todos, newTodo] };
                }),
            removeTodo: (id) =>
                set((state) => ({
                    todos: state.todos.filter(t => t.id !== id)
                })),
            toggleTodo: (id) =>
                set((state) => ({
                    todos: state.todos.map((t) =>
                        t.id === id ? { ...t, completed: !t.completed } : t
                    ),
                })),
        }),
        {
            name: 'my-todo-app-v1',
        }
    )
);
