import z from 'zod';

export const todoItemSchema = z.object({
    id: z.string().min(1, { message: 'No se puede crear una tarea sin ID' }),
    title: z.string().min(1, { message: 'La tarea no puede ir vacía' }),
    completed: z.boolean(),
});

export const todoFormSchema = z.object({
    title: z.string().min(1, { message: 'La tarea no puede ir vacía' }),
    completed: z.boolean(),
});

export type TodoItem = z.infer<typeof todoItemSchema>;
export type TodoFormData = z.infer<typeof todoFormSchema>;
export type TodoList = TodoItem[];