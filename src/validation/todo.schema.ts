import {z} from 'zod'

export const todoValidationSchema = z.object({
    id: z.string().describe('ID of the todo'),
    title: z.string().describe('title of todo'),
    description: z.string().optional().describe('description of todo'),
    isCompleted: z.boolean().default(false).describe('is complted or not')
})

export type Todo = z.infer<typeof todoValidationSchema>