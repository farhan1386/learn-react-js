const rawFiles = import.meta.glob("/src/features/**/*.{js,jsx}", {
  query: "?raw",
  import: "default",
  eager: true,
});

export const getDayCodeItems = (weekId, dayNum) => {
  const dayPrefix = dayNum.replace(" ", "-");

  return Object.entries(rawFiles)
    .filter(([filePath]) => {
      const normalized = filePath.toLowerCase();
      return (
        normalized.includes(`/${weekId.toLowerCase()}/`) &&
        normalized.includes(`/${dayPrefix.toLowerCase()}`)
      );
    })
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([filePath, content]) => ({
      label: filePath.split("/").pop(),
      path: filePath,
      content,
    }));
};