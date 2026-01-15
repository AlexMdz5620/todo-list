"use client";

import { useState } from 'react';
import TodoForm from './TodoForm';
import { /* todoItemSchema, */ type TodoList, type TodoItem as TI } from '@/schema/todoListSchema';
import TodoItem from './TodoItem';
// import z from 'zod';
import { useTodoStore } from '@/state/todo';

// const STORAGE_KEY = 'my-todo-app-v1';

export default function TodoList() {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    // const [todoList, setTodoList] = useState<TodoList>([]);
    // const [isLoaded, setIsLoaded] = useState(false);
    const { todos, addTodo, removeTodo, toggleTodo } = useTodoStore();

    // useEffect(() => {
    //     const loadPersistedData = () => {
    //         const savedData = localStorage.getItem(STORAGE_KEY);

    //         if (!savedData) {
    //             setIsLoaded(true);
    //             return;
    //         }

    //         try {
    //             const parsed = JSON.parse(savedData);
    //             const validated = z.array(todoItemSchema).safeParse(parsed);
    //             if (validated.success) setTodoList(validated.data);
    //         } catch (error) {
    //             console.error("Error al parsear datos del localStorage", error);
    //         } finally {
    //             setIsLoaded(true);
    //         }
    //     };

    //     loadPersistedData();
    // }, []);

    // useEffect(() => {
    //     if (isLoaded) {
    //         localStorage.setItem(STORAGE_KEY, JSON.stringify(todoList));
    //     }
    // }, [todoList, isLoaded]);

    const handleOpen = () => setIsOpen(!isOpen);

    const handleCreateTodo = (formData: Omit<TI, 'id'>) => {
        addTodo(formData.title)
        setIsOpen(false);

        // const data = todoItemSchema.safeParse({
        //     ...formData,
        //     id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
        // });

        // if (data.success) {
        //     // setTodoList(prev => [...prev, data.data]);
        //     addTodo(data.data.title)
        //     setIsOpen(false);
        // } else {
        //     console.error('Error validando tarea:', data.error);
        // }
    }

    // const handleDeleteTodo = (id: string) => {
    //     setTodoList(prev => prev.filter(todo => todo.id !== id));
    // }

    // const handleToggleComplete = (id: string) => {
    //     setTodoList(prev => prev.map(todo =>
    //         todo.id === id ? { ...todo, completed: !todo.completed } : todo
    //     ));
    // }

    // if (!isLoaded) return <p className='text-center'>Cargando tareas...</p>;
    // if (!isHydrated) return <p className='text-center'>Cargando tareas...</p>;

    return (
        <>
            <div className='flex justify-around w-full p-8'>
                <h1 className='m-5 p-5 text-2xl'>Todo List</h1>
                <button
                    className='hover:cursor-pointer hover:bg-gray-700 m-5 p-5 rounded-2xl transition bg-gray-800 text-white'
                    onClick={handleOpen}
                >
                    Nueva Tarea
                </button>
            </div>

            <div className='w-full max-w-2xl'>
                {todos.length > 0
                    ? todos.map(todoItem => (
                        <TodoItem
                            key={todoItem.id}
                            todoItem={todoItem}
                            onDelete={removeTodo}
                            onToggleComplete={toggleTodo}
                        />
                    ))
                    : <p className='text-center text-gray-500'>Aún no hay tareas</p>
                }
            </div>

            {isOpen && (
                <div className='fixed inset-0 bg-black/50 flex items-center justify-center p-4'>
                    <div className='bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md'>
                        <div className='flex justify-between items-center mb-4'>
                            <h2 className='text-xl font-semibold'>Nueva Tarea</h2>
                            <button
                                onClick={handleOpen}
                                className='hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full w-8 h-8 flex items-center justify-center transition'
                            >
                                ✕
                            </button>
                        </div>
                        <TodoForm onSubmit={handleCreateTodo} />
                    </div>
                </div>
            )}
        </>
    )
}