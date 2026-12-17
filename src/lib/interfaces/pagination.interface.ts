/** Parámetros de paginación que aceptan los listados de la API */
export interface PaginationParams {
	/** Mínimo 1. Por defecto 1 */
	page?: number;
	/** Entre 1 y 100. Por defecto 20 */
	per_page?: number;
}

/** Búsqueda por texto que aceptan algunos listados (el campo en el que busca depende del listado) */
export interface SearchParams {
	/** Hasta 100 caracteres. Sin valor = sin búsqueda */
	q?: string | null;
}

/** Respuesta paginada estándar de la API */
export interface PaginatedResponse<T> {
	total: number;
	page: number;
	per_page: number;
	total_pages: number;
	data: T[];
}
