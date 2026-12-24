export function midnight(date: Date, offset = 0) {
	return new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset).getTime();
}

/** Preserve Selection order within each local calendar day, including across page boundaries. */
export function groups<T extends { name: string; project: string; touchedAt: number }>(rows: T[], query: string) {
	const term = query.trim().toLocaleLowerCase();
	return Map.groupBy(
		rows.filter(({ name, project }) => `${name} ${project}`.toLocaleLowerCase().includes(term)),
		(row) => midnight(new Date(row.touchedAt)),
	);
}
