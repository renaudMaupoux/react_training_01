# 📝 TodoList avec React Context

Une application **React TodoList** utilisant **Context API** pour gérer l'état global de l'application, avec **TypeScript** pour la sécurité des types.

## 🎯 À propos du projet

Cette todoList démontre comment utiliser le **Context API de React** pour éviter le **prop drilling** (passer des props à travers plusieurs niveaux de composants). Au lieu de passer les données et fonctions de parent en enfant, tous les composants accèdent directement au Context partagé.

## 🏗️ Structure du projet

```
src/
├── App.tsx                    # Configuration des routes avec React Router
├── context/
│   └── TodoContext.tsx        # Définition du Context et du hook useTodo()
├── pages/
│   ├── Home.tsx               # Page d'accueil (liste des tâches)
│   ├── Statistics.tsx         # Page des statistiques
│   ├── Tags.tsx               # Page de gestion des tags
│   └── NotFound.tsx           # Page 404
├── components/
│   ├── Navigation.tsx         # Barre de navigation
│   ├── AssignmentCreate.tsx   # Formulaire d'ajout de tâches
│   ├── AssignmentTags.tsx     # Filtre par tags
│   ├── AssignmentList.tsx     # Conteneur de la liste
│   └── Assignments.tsx        # Items individuels de la liste
├── styles/
│   ├── Navigation.css         # Styles de la barre de navigation
│   ├── Statistics.css         # Styles de la page statistiques
│   ├── Tags.css               # Styles de la page tags
│   └── NotFound.css           # Styles de la page 404
├── types.ts                   # Types TypeScript (Assignment)
├── App.css                    # Styles globaux
├── index.css                  # Styles de base
└── main.tsx                   # Point d'entrée React
```

## 🛣️ Routing avec React Router

L'application utilise **React Router v6** pour gérer la navigation multi-pages :

```typescript
// App.tsx
<TodoProvider>
  <Router>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/statistics" element={<Statistics />} />
      <Route path="/tags" element={<Tags />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Router>
</TodoProvider>
```

**Important** ⚠️ : Le `TodoProvider` **enveloppe le Router** pour que toutes les pages accèdent au Context.

### Routes disponibles

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Liste des tâches et gestion |
| `/statistics` | Statistics | Statistiques globales et filtrées |
| `/tags` | Tags | Gestion et aperçu des tags |
| `*` | NotFound | Page 404 |

### Navigation

Le composant `Navigation.tsx` affiche une barre de navigation interactive avec :
- Logo cliquable (retour à l'accueil)
- Liens vers chaque page
- Indication de la page active

## 🔄 Fonctionnement du Context

### 1. **TodoContext.tsx** - Le cœur de l'application

Le Context centralise tout l'état et les fonctions :

```typescript
interface TodoContextType {
  allTodos: Assignment[]      // Toutes les tâches
  todos: Assignment[]         // Tâches filtrées
  inputValue: string          // Valeur du champ input
  listTags: string[]          // Liste des tags disponibles
  
  setInputValue: (value: string) => void
  addTodo: () => void
  toggleTodo: (id: number) => void
  deleteTodo: (id: number) => void
  todosFilterTag: (tag: string) => void
}
```

### 2. **TodoProvider** - Le wrapper

```typescript
<TodoProvider>
  <AppContent />
</TodoProvider>
```

Le `TodoProvider` enveloppe l'application et fournit le Context à tous les composants enfants.

### 3. **useTodo()** - Le hook personnalisé

Les composants accèdent au Context via le hook `useTodo()` :

```typescript
const { todos, addTodo, toggleTodo, deleteTodo } = useTodo()
```

## 📚 Utilisation dans les composants

### Exemple : AssignmentCreate.tsx

**Avant (avec props)** ❌
```typescript
function AssignmentCreate({ 
  handleKeyPress, 
  setInputValue, 
  inputValue, 
  addTodo 
}) {
  // ...
}
```

**Après (avec Context)** ✅
```typescript
function AssignmentCreate() {
  const { inputValue, setInputValue, addTodo } = useTodo()
  
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      addTodo()
    }
  }
  
  return (
    <input
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      onKeyPress={handleKeyPress}
      placeholder="Ajouter une nouvelle tâche..."
    />
  )
}
```

## 🔧 Fonctionnalités principales

| Fonctionnalité | Description |
|---|---|
| **Ajouter une tâche** | Entrez du texte et appuyez sur Entrée ou cliquez "Ajouter" |
| **Marquer comme complétée** | Cochez la case pour basculer l'état |
| **Supprimer une tâche** | Cliquez sur le bouton ✕ |
| **Filtrer par tags** | Cliquez sur les tags pour afficher/masquer les tâches |
| **Statistiques** | Vérifiez le nombre total et les tâches terminées |

## 🚀 Démarrage

### Prérequis
- Node.js (v18+)
- npm ou yarn

### Installation

```bash
# Installez les dépendances
npm install

# Démarrez le serveur de développement
npm run dev

# Démarrez le serveur backend (si nécessaire)
npm run server
```

L'application s'ouvrira sur `http://localhost:5173`

## 🎓 Concepts clés

### Context API
Le Context API permet de passer des données à travers l'arbre des composants sans avoir à passer des props à chaque niveau.

**Avantages** ✨
- Élimine le prop drilling
- Code plus propre et maintenable
- État global centralisé
- Plus facile à tester

### Hook personnalisé (useTodo)
Le hook `useTodo()` encapsule la logique d'accès au Context et lance une erreur si utilisé en dehors du Provider.

```typescript
export function useTodo() {
  const context = useContext(TodoContext)
  if (context === undefined) {
    throw new Error('useTodo doit être utilisé dans un TodoProvider')
  }
  return context
}
```

## 📝 Types TypeScript

```typescript
// src/types.ts
export interface Assignment {
  id: number
  title: string
  completed: boolean
  tags: string[]
}
```

## 🔄 Flux de données

```
TodoProvider
  ├── AppContent
      ├── AssignmentCreate    → useTodo() → inputValue, setInputValue, addTodo
      ├── AssignmentTags      → useTodo() → listTags, todosFilterTag
      └── AssignmentList
          └── Assignments     → useTodo() → todos, toggleTodo, deleteTodo
```

Tous les composants accèdent au **même Context** sans passer de props !

## 💡 Comment ajouter un nouveau composant

Si vous créez un nouveau composant qui a besoin d'accéder à la todoList :

```typescript
import { useTodo } from '../context/TodoContext'

function MonNouveauComposant() {
  const { todos, addTodo, /* ... */ } = useTodo()
  
  return (
    // Votre composant ici
  )
}

export default MonNouveauComposant
```

C'est tout ! Aucune prop à passer du composant parent.

## 🧪 Points d'amélioration futurs

- [ ] Persistance en base de données
- [ ] Édition des tâches
- [ ] Catégories de tâches
- [ ] Dates d'échéance
- [ ] Recherche avancée
- [ ] Mode sombre

## 📦 Technologies utilisées

- **React 18** - Framework UI
- **TypeScript** - Typage statique
- **Context API** - Gestion d'état
- **Vite** - Build tool

## 📄 Licence

Ce projet est à usage éducatif.
