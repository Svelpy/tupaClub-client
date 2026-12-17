<script lang="ts">
	import { onDestroy } from 'svelte';
	import { SearchIcon, XIcon } from '#lib/icons/outline/index.ts';
	import { cn } from '#lib/utils/cn.ts';

	interface Props {
		id: string;
		/** Búsqueda aplicada (la que usa el listado); se sincroniza al limpiar los filtros desde fuera */
		value: string;
		/** Nombre accesible del campo (no se muestra) */
		label: string;
		placeholder?: string;
		disabled?: boolean;
		/** Espera tras la última tecla antes de buscar */
		debounce?: number;
		/** La API acepta hasta 100 caracteres */
		maxlength?: number;
		/** Recibe el texto ya sin espacios sobrantes; '' = sin búsqueda */
		onSearch: (query: string) => void;
		class?: string;
	}

	let {
		id,
		value,
		label,
		placeholder = 'Buscar…',
		disabled = false,
		debounce = 400,
		maxlength = 100,
		onSearch,
		class: className
	}: Props = $props();

	// Lo que se está escribiendo; `value` solo cambia cuando la búsqueda se aplica
	let draft = $derived(value);
	let timer: ReturnType<typeof setTimeout> | undefined;

	function cancelPending() {
		clearTimeout(timer);
		timer = undefined;
	}

	function commit() {
		cancelPending();
		const query = draft.trim();
		if (query !== value) onSearch(query);
	}

	function handleInput() {
		cancelPending();
		timer = setTimeout(commit, debounce);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Enter') {
			event.preventDefault();
			commit();
		} else if (event.key === 'Escape' && draft) {
			event.preventDefault();
			clear();
		}
	}

	function clear() {
		draft = '';
		commit();
	}

	onDestroy(cancelPending);
</script>

<div role="search" class={cn('relative', className)}>
	<label for={id} class="sr-only">{label}</label>
	<SearchIcon
		class="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-light-two_d dark:text-dark-two_d"
	/>
	<input
		{id}
		type="search"
		bind:value={draft}
		oninput={handleInput}
		onkeydown={handleKeydown}
		{placeholder}
		{maxlength}
		{disabled}
		autocomplete="off"
		class="block h-11 w-full appearance-none rounded-xl border border-light-four bg-light-one pr-10 pl-10 text-sm text-light-black ring-light-three transition-all outline-none placeholder:text-light-four_d hover:ring-1 hover:ring-light-two_d focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base dark:border-dark-four dark:bg-dark-one dark:text-dark-black dark:ring-dark-three dark:placeholder:text-dark-four_d dark:hover:ring-dark-two_d [&::-webkit-search-cancel-button]:hidden"
	/>
	{#if draft}
		<button
			type="button"
			onclick={clear}
			{disabled}
			aria-label="Borrar búsqueda"
			class="absolute top-1/2 right-1.5 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-light-two_d transition-colors hover:bg-light-one_d hover:text-light-two focus-visible:ring-2 focus-visible:ring-light-three focus-visible:outline-none disabled:opacity-50 dark:text-dark-two_d dark:hover:bg-dark-one_d dark:hover:text-dark-two dark:focus-visible:ring-dark-three"
		>
			<XIcon class="size-4" />
		</button>
	{/if}
</div>
