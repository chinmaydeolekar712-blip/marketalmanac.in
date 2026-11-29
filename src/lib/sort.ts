type Ordered = { data: { order?: number; title: string } };

export function byOrder<T extends Ordered>(a: T, b: T): number {
  return (a.data.order ?? 0) - (b.data.order ?? 0) || a.data.title.localeCompare(b.data.title);
}
