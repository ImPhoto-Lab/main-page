<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';

	interface Props extends HTMLInputAttributes {
		label?: string;
		value?: string | number;
	}

	let { label, value = $bindable(''), id, ...rest }: Props = $props();
</script>

<label class="field" for={id}>
	{#if label}
		<span class="field-label">{label}</span>
	{/if}
	<input {id} class="field-input" bind:value {...rest} />
</label>

<style>
	.field {
		display: flex;
		flex-direction: column;
		gap: 6px;
		width: 100%;
	}

	.field-label {
		font-size: 0.78rem;
		font-weight: 600;
		color: var(--text-secondary);
	}

	.field-input {
		height: 38px;
		padding: 0 12px;
		background-color: var(--bg-subtle);
		border: 1px solid var(--border-hairline);
		border-radius: var(--radius-sm);
		color: var(--text-primary);
		font-family: var(--font-body);
		font-size: 0.875rem;
		outline: none;
		transition:
			background-color var(--duration-fast) var(--ease-out),
			border-color var(--duration-fast) var(--ease-out);
	}

	.field-input::placeholder {
		color: var(--text-muted);
	}

	.field-input:focus {
		background-color: var(--bg-surface);
		border-color: var(--primary-fill);
	}
</style>
