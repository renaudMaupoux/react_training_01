import type { Assignment } from '../types'


interface AssignmentTagsProps {
  listTags: string[];
  onTagClick: (tag: string) => void;
}

function AssignmentTags({ listTags, onTagClick }: AssignmentTagsProps) {
  return (
    <div className="tags-container">
      {Array.isArray(listTags) && listTags.map(tag => (
        <button key={tag} onClick={() => onTagClick(tag)} className="tag">{tag}</button>
      ))}
    </div>
  )
}

export default AssignmentTags



