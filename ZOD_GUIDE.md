# Guide Zod - Validation et Types TypeScript

## 📋 Résumé des changements

| Avant (types.ts) | Après (schemas.ts) |
|---|---|
| ❌ Types statiques uniquement | ✅ Types + Validation runtime |
| ❌ Pas de contrôle des données API | ✅ Validation stricte des données reçues |
| ❌ Typage "à la confiance" | ✅ Sécurité garantie |

---

## 🎯 Qu'est-ce que Zod ?

**Zod** est une bibliothèque TypeScript qui permet de :
1. **Définir des schémas** de validation pour vos données
2. **Générer automatiquement** les types TypeScript depuis ces schémas
3. **Valider les données** au runtime (quand le code s'exécute)

---

## 🚀 Avantages concrets

### ✅ 1. Une seule source de vérité
```typescript
// Ancien (types.ts) : Définition et validation séparées
export interface Assignment {
  id: number;
  title: string;
  completed: boolean;
  tags: string[];
}

// Nouveau (schemas.ts) : Tout en un
export const AssignmentSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1).max(255),
  completed: z.boolean(),
  tags: z.array(z.string()).default([]),
});
export type Assignment = z.infer<typeof AssignmentSchema>;
```

### ✅ 2. Validation des données API
```typescript
try {
  const response = await fetch('http://localhost:3001/assignments');
  const data = await response.json();
  
  // Zod valide et throwle si données invalides
  const assignments = z.array(AssignmentSchema).parse(data);
  setAllTodos(assignments);
} catch (error) {
  if (error instanceof z.ZodError) {
    console.error('Données invalides :', error.issues);
  }
}
```

**Pourquoi c'est important ?**
- L'API peut retourner des données mal formées
- Un changement côté backend peut casser votre app
- Zod détecte ces problèmes **avant** qu'ils ne causent des bugs

### ✅ 3. Messages d'erreur descriptifs
```typescript
const schema = z.object({
  title: z.string().min(1, 'Le titre ne peut pas être vide'),
  email: z.string().email('Email invalide'),
  age: z.number().positive('L\'âge doit être positif'),
});
```

### ✅ 4. Réutilisabilité
```typescript
// Schéma pour une tâche complète
export const AssignmentSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1),
  completed: z.boolean(),
  tags: z.array(z.string()),
});

// Schéma pour créer une tâche (sans id)
export const CreateAssignmentSchema = AssignmentSchema.omit({ id: true });

// Schéma pour mettre à jour (champs optionnels)
export const UpdateAssignmentSchema = AssignmentSchema.partial();
```

---

## 📂 Structure du projet (après les changements)

```
src/
├── schemas.ts          ← Schémas Zod (données métier) + Interfaces (props composants)
├── App.tsx            ← Utilise validation Zod pour l'API
├── components/
│   ├── Assignments.tsx      ← Importe AssignmentListProps de schemas
│   ├── AssignmentTags.tsx   ← Importe AssignmentTagsProps de schemas
│   ├── AssignmentList.tsx   ← Importe AssignmentListProps de schemas
│   └── AssignmentCreate.tsx ← Importe AssignmentCreateProps de schemas
```

### 🎯 Approche mixte pragmatique

**Dans `schemas.ts`**, nous avons :**
- ✅ **Zod** : Pour les données métier (Assignment) → viennent de l'API
- ✅ **TypeScript pur** : Pour les props des composants → code interne

**Pourquoi cette distinction ?**
- Zod brille pour **les données externes** qui pourraient être mal formées
- TypeScript suffit pour **les interfaces internes** (props, état, etc.)
- Les fonctions ne peuvent pas être validées par Zod de manière satisfaisante

---

## 🔍 Détails des schémas Zod

### Types de base
```typescript
z.string()     // Chaîne de caractères
z.number()     // Nombre
z.boolean()    // Booléen
z.array()      // Tableau
z.object()     // Objet
z.enum()       // Énumération
z.literal()    // Valeur exacte
```

### Validations supplémentaires
```typescript
z.string()
  .min(1)          // Minimum 1 caractère
  .max(255)        // Maximum 255 caractères
  .email()         // Doit être un email
  .url()           // Doit être une URL

z.number()
  .int()           // Doit être entier
  .positive()      // Doit être positif
  .min(0)          // Minimum 0
  .max(100)        // Maximum 100

z.array(z.string())
  .min(1)          // Minimum 1 élément
  .default([])     // Valeur par défaut
```

### Inférence de type
```typescript
const schema = z.object({
  id: z.number(),
  title: z.string(),
});

// TypeScript génère automatiquement ce type
type Assignment = z.infer<typeof schema>;
// Équivalent à:
// type Assignment = {
//   id: number;
//   title: string;
// }
```

---

## 🔧 Utiliser les interfaces dans les composants

### Avant (interfaces locales)
```typescript
// components/AssignmentList.tsx
interface AssignmentListProps {
  todos: Assignment[];
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}

function AssignmentList(props: AssignmentListProps) { ... }
```

### Après (interfaces centralisées)
```typescript
// schemas.ts
export interface AssignmentListProps {
  todos: Assignment[];
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}

// components/AssignmentList.tsx
import type { AssignmentListProps } from '../schemas'

function AssignmentList(props: AssignmentListProps) { ... }
```

**Avantages :**
- ✅ Source unique pour les définitions
- ✅ Facile à réutiliser dans plusieurs composants
- ✅ Meilleure documentation du contrat des composants
- ✅ Refactorisation simplifiée

---

## 💡 Cas d'usage courants

### 1. Validation d'un formulaire
```typescript
const FormSchema = z.object({
  name: z.string().min(1, 'Nom requis'),
  email: z.string().email('Email invalide'),
  password: z.string().min(8, 'Minimum 8 caractères'),
});

function validateForm(data: unknown) {
  try {
    const validated = FormSchema.parse(data);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, errors: error.issues };
    }
  }
}
```

### 2. Validation optionnelle
```typescript
const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  nickname: z.string().optional(), // Peut être absent
  bio: z.string().nullable(),      // Peut être null
});
```

### 3. Validations conditionnelles
```typescript
const CreateAssignmentSchema = z.object({
  title: z.string(),
  priority: z.enum(['low', 'medium', 'high']),
  dueDate: z.string().refine(
    (date) => new Date(date) > new Date(),
    'La date doit être dans le futur'
  ),
});
```

---

## 🎓 Quand utiliser Zod vs TypeScript ?

| Situation | Outil | Raison |
|---|---|---|
| Données de l'API | **Zod** | Données externes non fiables |
| Données du formulaire | **Zod** | Validation utilisateur imprévisible |
| Props des composants | **TypeScript** | Viennent du code interne |
| État React (useState) | **TypeScript** | Code contrôlé |
| Données localStorage | **Zod** | Peuvent être corrompues |
| Fonctions/callbacks | **TypeScript** | Zod ne valide pas bien les fonctions |

### Exemple dans ce projet

```typescript
// ✅ AVEC ZOD (schemas.ts)
export const AssignmentSchema = z.object({
  id: z.number().positive(),
  title: z.string().min(1),
  completed: z.boolean(),
  tags: z.array(z.string()).default([]),
});

// ✅ AVEC TYPESCRIPT (schemas.ts)
export interface AssignmentListProps {
  todos: Assignment[];
  toggleTodo: (id: number) => void;  // Les fonctions ne se valident pas avec Zod
  deleteTodo: (id: number) => void;
}
```

---

## 🎓 Avantages par rapport aux interfaces TypeScript seules

| Fonctionnalité | Types TS | Zod |
|---|---|---|
| Validation au compile | ✅ | ✅ |
| **Validation runtime** | ❌ | ✅ |
| Messages d'erreur | ❌ | ✅ |
| Transformation de données | ❌ | ✅ |
| Schémas réutilisables | ⚠️ | ✅ |
| Protection API | ❌ | ✅ |

---

## 🔗 Ressources supplémentaires

- [Documentation Zod](https://zod.dev)
- [Playground Zod](https://stackblitz.com/edit/zod)

---

## ✨ Résumé

**Avant :** Vous faisiez confiance aux données
```typescript
const data = await fetch('/api').then(r => r.json());
// data pourrait être n'importe quoi, on l'utilise sans vérifier
```

**Après :** Vous validez les données
```typescript
const data = await fetch('/api').then(r => r.json());
const validated = AssignmentSchema.parse(data); // ✅ Validé !
```

**Le résultat :** Moins de bugs, plus de confiance ! 🎉
