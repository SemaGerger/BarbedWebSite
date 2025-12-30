function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function formatTag(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function createProduct(data) {
  const categories = data.categories ?? [];

  return {
    id: slugify(data.title),
    ...data,
    tags: categories.map(formatTag)
  };
}