function CategoryTags({ categories, className = "" }) {
  const validCategories = (categories || []).filter(Boolean);

  if (validCategories.length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-wrap gap-2 ${className}`.trim()}>
      {validCategories.map((category) => (
        <span
          key={category._id || category.title}
          className="bg-primary_blue text-white px-2 py-1 rounded-md text-sm"
        >
          {category.title}
        </span>
      ))}
    </div>
  );
}

export default CategoryTags;
