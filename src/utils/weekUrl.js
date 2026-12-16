export const slugify = (text = "") =>
  text
    .toString()
    .toLowerCase()
    .replace(/\([^)]*\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const getWeekPath = (week) => {
  const topicSlug = slugify(week.title);
  const weekSlug = slugify(week.badgeText);
  return `/${topicSlug}/${weekSlug}`;
};

export const findWeekByParams = (weeks = [], topicSlug, weekSlug) => {
  if (!topicSlug || !weekSlug) return null;

  const normalizedTopic = topicSlug.toLowerCase();
  const normalizedWeek = weekSlug.toLowerCase();

  return weeks.find(
    (week) =>
      slugify(week.title) === normalizedTopic &&
      slugify(week.badgeText) === normalizedWeek
  );
};
