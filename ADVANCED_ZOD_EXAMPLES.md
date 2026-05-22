# 🚀 Exemples avancés Zod

Ce fichier montre comment étendre votre système de schémas avec des cas plus complexes.

---

## 1️⃣ Validation de formulaire

Si vous ajoutiez un formulaire de création de tâche :

```typescript
// schemas.ts
export const CreateAssignmentFormSchema = z.object({
  title: z.string()
    .min(1, 'Le titre est requis')
    .max(255, 'Maximum 255 caractères'),
  description: z.string().optional(),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  dueDate: z.string().refine(
    (date) => new Date(date) > new Date(),
    'La date doit être dans le futur'
  ).optional(),
  tags: z.array(z.string()).max(5, 'Maximum 5 tags'),
});

export type CreateAssignmentForm = z.infer<typeof CreateAssignmentFormSchema>;
```

### Utilisation dans un composant

```typescript
// components/CreateAssignmentForm.tsx
import { CreateAssignmentFormSchema } from '../schemas'
import { z } from 'zod'

function CreateAssignmentForm() {
  const [errors, setErrors] = useState<z.ZodError<CreateAssignmentForm>['errors'] | null>(null);

  const handleSubmit = (formData: unknown) => {
    try {
      const validated = CreateAssignmentFormSchema.parse(formData);
      // ✅ Les données sont valides, envoyer à l'API
      sendToAPI(validated);
    } catch (error) {
      if (error instanceof z.ZodError) {
        setErrors(error.errors);
        // Afficher les erreurs à l'utilisateur
        error.errors.forEach(err => {
          console.log(`${err.path.join('.')}: ${err.message}`);
        });
      }
    }
  };
}
```

---

## 2️⃣ Validation avec dépendances entre champs

```typescript
// Exemple : si priority est 'high', dueDate est obligatoire
export const AssignmentWithDependenciesSchema = AssignmentSchema
  .refine(
    (data) => data.priority !== 'high' || data.dueDate !== undefined,
    {
      message: 'Une date limite est requise pour les priorités hautes',
      path: ['dueDate'], // Affiche l'erreur sur le champ dueDate
    }
  );
```

---

## 3️⃣ Transformation de données

```typescript
// Nettoyer les données lors de la validation
export const CleanAssignmentSchema = AssignmentSchema
  .transform((data) => ({
    ...data,
    title: data.title.trim().toUpperCase(), // Nettoyer le titre
    tags: [...new Set(data.tags)], // Supprimer les doublons
  }));

// Utilisation
const input = {
  id: 1,
  title: '  faire les courses  ', // Espaces, minuscules
  completed: false,
  tags: ['todo', 'urgent', 'todo'], // Doublon
};

const cleaned = CleanAssignmentSchema.parse(input);
// Résultat :
// {
//   id: 1,
//   title: 'FAIRE LES COURSES',
//   completed: false,
//   tags: ['todo', 'urgent'],
// }
```

---

## 4️⃣ Schémas optionnels et partiels

```typescript
// Schéma pour mettre à jour une tâche (champs optionnels)
export const UpdateAssignmentSchema = AssignmentSchema.partial();
export type UpdateAssignment = z.infer<typeof UpdateAssignmentSchema>;

// Schéma pour éditer seulement le titre
export const UpdateAssignmentTitleSchema = z.object({
  title: z.string().min(1).max(255),
});

// Schéma avec valeurs par défaut
export const AssignmentWithDefaultsSchema = AssignmentSchema
  .transform((data) => ({
    ...data,
    tags: data.tags || ['general'], // Default si pas de tags
  }));
```

---

## 5️⃣ Validation d'énumérations et de littéraux

```typescript
// Énumération des priorités
export const PriorityEnum = z.enum(['low', 'medium', 'high', 'critical']);
export type Priority = z.infer<typeof PriorityEnum>;

// Statuts
export const StatusEnum = z.enum(['pending', 'in-progress', 'completed', 'archived']);
export type Status = z.infer<typeof StatusEnum>;

// Utiliser dans un schéma
export const AdvancedAssignmentSchema = z.object({
  id: z.number(),
  title: z.string(),
  status: StatusEnum,
  priority: PriorityEnum,
  tags: z.array(z.string()),
});
```

---

## 6️⃣ Composition et réutilisabilité

```typescript
// Schéma de base (réutilisable)
const BaseEntitySchema = z.object({
  id: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Étendre le schéma
export const AssignmentFullSchema = BaseEntitySchema.extend({
  title: z.string(),
  completed: z.boolean(),
  tags: z.array(z.string()),
});

// Ou "omettre" certains champs
export const CreateAssignmentMinimalSchema = AssignmentSchema.pick({
  title: true,
  tags: true,
});
```

---

## 7️⃣ Validation asynchrone

```typescript
// Vérifier que le titre n'existe pas déjà
export const UniqueAssignmentTitleSchema = AssignmentSchema
  .refine(
    async (data) => {
      const existing = await checkTitleInDatabase(data.title);
      return !existing; // true = valide
    },
    {
      message: 'Une tâche avec ce titre existe déjà',
      path: ['title'],
    }
  );

// Utilisation (doit être asynchrone)
async function validateUnique(data: unknown) {
  const validated = await UniqueAssignmentTitleSchema.parseAsync(data);
  return validated;
}
```

---

## 8️⃣ Messages d'erreur personnalisés

```typescript
export const UserFriendlyAssignmentSchema = z.object({
  id: z.number()
    .int('Doit être un nombre entier')
    .positive('Doit être positif'),
  title: z.string()
    .min(1, '⚠️ Le titre ne peut pas être vide')
    .max(255, '📝 Maximum 255 caractères'),
  completed: z.boolean()
    .transform((val) => typeof val === 'boolean' 
      ? val 
      : val === 'true' || val === '1'), // Coercer les strings
  tags: z.array(z.string())
    .default([])
    .refine(
      (tags) => tags.length <= 10,
      '🏷️ Maximum 10 tags'
    ),
});

// Les messages s'affichent dans error.issues[].message
```

---

## 9️⃣ Discriminated unions

```typescript
// Différents types d'assignations selon leur type
export const SimpleAssignmentSchema = z.object({
  type: z.literal('simple'),
  title: z.string(),
  completed: z.boolean(),
});

export const RecurringAssignmentSchema = z.object({
  type: z.literal('recurring'),
  title: z.string(),
  frequency: z.enum(['daily', 'weekly', 'monthly']),
  endDate: z.date().optional(),
});

export const AssignmentUnionSchema = z.discriminatedUnion('type', [
  SimpleAssignmentSchema,
  RecurringAssignmentSchema,
]);

export type Assignment = z.infer<typeof AssignmentUnionSchema>;

// Utilisation
const data1: Assignment = {
  type: 'simple',
  title: 'Faire les courses',
  completed: false,
};

const data2: Assignment = {
  type: 'recurring',
  title: 'Daily standup',
  frequency: 'daily',
};
```

---

## 🔟 Utilisation avec des API réelles

```typescript
// schemas.ts
export const GithubIssueSchema = z.object({
  id: z.number(),
  title: z.string(),
  body: z.string().nullable(),
  state: z.enum(['open', 'closed']),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
  assignee: z.object({
    login: z.string(),
    avatar_url: z.string().url(),
  }).nullable(),
});

export type GithubIssue = z.infer<typeof GithubIssueSchema>;

// App.tsx ou hook
async function fetchGithubIssues(repo: string) {
  const response = await fetch(`https://api.github.com/repos/${repo}/issues`);
  const data = await response.json();
  
  // ✅ Valider les données reçues de l'API GitHub
  const issues = z.array(GithubIssueSchema).parse(data);
  return issues;
}
```

---

## 🎯 Bonnes pratiques

```typescript
// ✅ BON - Schémas réutilisables et composables
const BaseSchema = z.object({ id: z.number() });
const UserSchema = BaseSchema.extend({ 
  name: z.string() 
});

// ✅ BON - Messages d'erreur clairs
z.string().min(1, 'Ce champ est requis')

// ✅ BON - Transformer les données si nécessaire
schema.transform((data) => ({ ...data, name: data.name.trim() }))

// ❌ MAUVAIS - Schémas trop larges
z.object().passthrough() // Accepte n'importe quoi!

// ❌ MAUVAIS - Messages génériques
z.string() // Par défaut: "Expected string"

// ❌ MAUVAIS - Dupliquer les schémas
// Dans chaque fichier... réutilisez plutôt!
```

---

## 📚 Ressources

- [Documentation Zod - Advanced](https://zod.dev/?id=z-discriminatedunion)
- [Zod Playground](https://zod.dev/playground)
- [Zod GitHub](https://github.com/colinhacks/zod)

---

## ✨ Résumé

Ces patterns avancés montrent pourquoi Zod est si puissant :

- **Validation complexe** : dépendances entre champs, validation async
- **Transformation** : nettoyer/modifier les données pendant la validation
- **Composition** : combiner et réutiliser les schémas
- **Type safety** : TypeScript connaît la structure grâce à `z.infer`
- **Messages d'erreur** : feedback clair pour l'utilisateur

🎉 **Zod = Plus que juste une validation !**
