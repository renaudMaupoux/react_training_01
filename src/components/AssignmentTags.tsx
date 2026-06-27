import { useTodo } from '../context/TodoContext'

function AssignmentTags() {
  const { listTags, todosFilterTag } = useTodo()

  return (
    <div className="tags-container">
      {Array.isArray(listTags) && listTags.map(tag => (
        <button key={tag} onClick={() => todosFilterTag(tag)} className="tag">{tag}</button>
      ))}
    </div>
  )
}

export default AssignmentTags

