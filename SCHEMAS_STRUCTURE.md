# 📐 Structure centralisée des schémas et types

## Vue d'ensemble

Tous les types et interfaces sont maintenant centralisés dans `src/schemas.ts` :

```
schemas.ts
│
├─ DONNÉES MÉTIER (avec Zod)
│  ├─ AssignmentSchema
│  ├─ CreateAssignmentSchema
│  └─ Types dérivés via z.infer
│
└─ PROPS DES COMPOSANTS (TypeScript pur)
   ├─ AssignmentListProps
   ├─ AssignmentCreateProps
   └─ AssignmentTagsProps
```

---

## 📋 Contenu détaillé de schemas.ts

### Données métier (validées avec Zod)

```typescript
// Schéma pour une tâche complète
export const AssignmentSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1).max(255),
  completed: z.boolean(),
  tags: z.array(z.string()).default([]),
});

// Type généré automatiquement depuis le schéma
export type Assignment = z.infer<typeof AssignmentSchema>;
// ↓ Équivalent à :
// type Assignment = {
//   id: number;
//   title: string;
//   completed: boolean;
//   tags: string[];
// }

// Schéma pour créer une tâche (sans id)
export const CreateAssignmentSchema = AssignmentSchema.omit({ id: true });
export type CreateAssignment = z.infer<typeof CreateAssignmentSchema>;
```

### Props des composants (TypeScript pur)

```typescript
// Props pour AssignmentList et Assignments
export interface AssignmentListProps {
  todos: Assignment[];
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}

// Props pour AssignmentCreate
export interface AssignmentCreateProps {
  handleKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
  inputValue: string;
  addTodo: () => void;
}

// Props pour AssignmentTags
export interface AssignmentTagsProps {
  listTags: string[];
  onTagClick: (tag: string) => void;
}
```

---

## 🔗 Utilisation dans les composants

### AssignmentList.tsx
```typescript
import type { AssignmentListProps } from '../schemas'

function AssignmentList({ todos, toggleTodo, deleteTodo }: AssignmentListProps) {
  // ...
}
```

### Assignments.tsx
```typescript
import type { AssignmentListProps } from '../schemas'

function Assignments({ todos, toggleTodo, deleteTodo }: AssignmentListProps) {
  // ...
}
```

### AssignmentCreate.tsx
```typescript
import type { AssignmentCreateProps } from '../schemas'

function AssignmentCreate(props: AssignmentCreateProps) {
  // ...
}
```

### AssignmentTags.tsx
```typescript
import type { AssignmentTagsProps } from '../schemas'

function AssignmentTags({ listTags, onTagClick }: AssignmentTagsProps) {
  // ...
}
```

---

## 🚀 Utilisation de la validation dans App.tsx

```typescript
import { AssignmentSchema } from './schemas'
import { z } from 'zod'

function App() {
  useEffect(() => {
    const retrieveData = async () => {
      try {
        const response = await fetch('http://localhost:3001/assignments')
        const data = await response.json()

        // ✅ Valider les données de l'API
        const assignments = z.array(AssignmentSchema).parse(data)
        setAllTodos(assignments)
      } catch (error) {
        if (error instanceof z.ZodError) {
          console.error('Erreur de validation :', error.issues)
        }
      }
    }
    retrieveData()
  }, [])
}
```

---

## 📊 Avantages de cette structure

| Avantage | Bénéfice |
|---|---|
| **Source unique** | Tous les types au même endroit |
| **Validation runtime** | Détecte les erreurs de l'API |
| **Réutilisabilité** | Les schémas Zod peuvent être composés |
| **Documentation** | `schemas.ts` documente tous les contrats |
| **Maintenabilité** | Un changement = une mise à jour |
| **DRY (Don't Repeat Yourself)** | Pas de duplication types/schémas |

---

## 🎯 Quand ajouter quelque chose à schemas.ts

### ✅ À ajouter à schemas.ts
- Types de données métier
- Schémas de validation Zod
- Interfaces des props des composants
- Types dérivés (via `z.infer`)

### ❌ À garder localement
- Types très spécifiques à un composant
- Types temporaires ou de transition
- Types génériques réutilisables ailleurs (utiliser `@types/react`)

---

## 🔄 Flux de données et validation

```
API (données non fiables)
  ↓
fetch() → response.json()
  ↓
z.array(AssignmentSchema).parse(data)  ← Validation Zod
  ↓
Assignment[] (données sûres)
  ↓
AssignmentList (props typées)
  ↓
Assignments (props typées)
  ↓
affichage à l'écran
```

---

## 📝 Résumé

Cette structure combine le meilleur des deux mondes :
- **Zod** pour les données externes (API, user input)
- **TypeScript** pour les types internes (props, state)
- **Centralisation** pour une meilleure maintenabilité
