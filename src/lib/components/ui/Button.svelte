<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	interface Props extends HTMLButtonAttributes {
		children: Snippet;
		variant?: 'primary' | 'secondary' | 'inverted' | 'outlined' | 'ghost';
		size?: 'sm' | 'md';
		iconOnly?: boolean;
	}

	let {
		children,
		variant = 'secondary',
		size = 'md',
		iconOnly = false,
		class: className = '',
		...rest
	}: Props = $props();
</script>

<button
	class="btn btn-{variant} btn-{size} {className}"
	class:icon-only={iconOnly}
	{...rest}
>
	{@render children()}
</button>

<style>
	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 7px;
		font-family: var(--font-body);
		font-weight: 600;
		border-radius: var(--radius-sm);
		border: 1px solid transparent;
		cursor: pointer;
		user-select: none;
		white-space: nowrap;
		transition:
			background-color var(--duration-fast) var(--ease-out),
			border-color var(--duration-fast) var(--ease-out),
			transform var(--duration-fast) var(--ease-out),
			filter var(--duration-fast) var(--ease-out);
	}

	.btn:active:not(:disabled) {
		transform: scale(0.98);
	}

	.btn:disabled {
		opacity: 0.4;
		cursor: not-allowed;
	}

	.btn-sm {
		height: 30px;
		padding: 0 11px;
		font-size: 0.8rem;
	}

	.btn-md {
		height: 36px;
		padding: 0 16px;
		font-size: 0.85rem;
	}

	.btn.icon-only {
		padding: 0;
		width: 36px;
	}

	.btn-sm.icon-only {
		width: 30px;
	}

	.btn-primary {
		background-color: var(--primary-fill);
		color: var(--primary-fg);
	}
	.btn-primary:hover:not(:disabled) {
		filter: brightness(1.07);
	}

	.btn-secondary {
		background-color: var(--bg-subtle);
		color: var(--text-primary);
	}
	.btn-secondary:hover:not(:disabled) {
		background-color: var(--bg-hover);
	}

	.btn-inverted {
		background-color: var(--inverted-bg);
		color: var(--inverted-fg);
	}
	.btn-inverted:hover:not(:disabled) {
		filter: brightness(1.12);
	}

	.btn-outlined {
		background-color: transparent;
		border-color: var(--border-strong);
		color: var(--text-primary);
	}
	.btn-outlined:hover:not(:disabled) {
		background-color: var(--bg-subtle);
	}

	.btn-ghost {
		background-color: transparent;
		color: var(--text-secondary);
	}
	.btn-ghost:hover:not(:disabled) {
		background-color: var(--bg-subtle);
		color: var(--text-primary);
	}
</style>
