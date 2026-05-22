import { z } from 'zod';

// ============================================
// DONNÉES MÉTIER (Assignment)
// ============================================
// Zod valide les données qui viennent de SOURCES EXTERNES (API, localStorage, etc.)

export const AssignmentSchema = z.object({
  id: z.number().int().positive('L\'ID doit être un entier positif'),
  title: z.string().min(1, 'Le titre ne peut pas être vide').max(255, 'Le titre est trop long'),
  completed: z.boolean(),
  tags: z.array(z.string()).default([]),
});

export type Assignment = z.infer<typeof AssignmentSchema>;

export const CreateAssignmentSchema = AssignmentSchema.omit({ id: true });
export type CreateAssignment = z.infer<typeof CreateAssignmentSchema>;

// ============================================
// PROPS DES COMPOSANTS (TypeScript pur)
// ============================================
// Les props viennent du code interne, pas besoin de Zod
// TypeScript suffit pour les fonctions et les types complexes

export interface AssignmentListProps {
  todos: Assignment[];
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}

export interface AssignmentCreateProps {
  handleKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
  inputValue: string;
  addTodo: () => void;
}

export interface AssignmentTagsProps {
  listTags: string[];
  onTagClick: (tag: string) => void;
}
