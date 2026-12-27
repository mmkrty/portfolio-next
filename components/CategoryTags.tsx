interface CategoryTagsProps {
  categories?: string[];
  className?: string;
}

function CategoryTags({ categories, className = "" }: CategoryTagsProps) {
  const validCategories = (categories || []).filter(Boolean);

  if (validCategories.length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-wrap gap-2 ${className}`.trim()}>
      {validCategories.map((category) => (
        <span
          key={category}
          className="bg-primary_blue text-white px-2 py-1 rounded-md text-sm"
        >
          {category}
        </span>
      ))}
    </div>
  );
}

export default CategoryTags;
