export function useFilter(items, filter) {
  const now = new Date();

  switch (filter) {
    case "active":
      return items.filter((t) => !t.completed);

    case "completed":
      return items.filter((t) => t.completed);

    case "overdue":
      return items.filter((t) => t.deadline && new Date(t.deadline) < now);

    case "priority":
      return items.filter((t) => t.priority === "high");

    default:
      return items;
  }
}
