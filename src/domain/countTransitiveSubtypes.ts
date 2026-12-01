export const countTransitiveSubtypes = (
  relations: { child: string; parent: string }[],
) => {
  const childrenByParent = new Map<string, Set<string>>();

  for (const { child, parent } of relations) {
    const children = childrenByParent.get(parent) ?? new Set<string>();
    children.add(child);
    childrenByParent.set(parent, children);
  }

  const countDescendants = (iri: string) => {
    const visited = new Set<string>([iri]);
    const queue = [iri];

    for (const parent of queue) {
      for (const child of childrenByParent.get(parent) ?? []) {
        if (visited.has(child)) continue;
        visited.add(child);
        queue.push(child);
      }
    }

    return visited.size - 1;
  };

  return new Map<string, number>(
    Array.from(childrenByParent.keys(), (parent) => [
      parent,
      countDescendants(parent),
    ]),
  );
};
