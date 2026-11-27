<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		tone?: 'neutral' | 'primary' | 'secondary' | 'inverted' | 'danger';
	}

	let { children, tone = 'neutral' }: Props = $props();
</script>

<span class="badge" data-tone={tone}>
	{#if tone === 'danger'}
		<span class="danger-dot" aria-hidden="true"></span>
	{/if}
	{@render children()}
</span>

<style>
	.badge {
		display: inline-flex;
		align-items: center;
		gap: 5px;
		height: 23px;
		padding: 0 9px;
		border-radius: var(--radius-pill);
		font-size: 0.73rem;
		font-weight: 600;
		line-height: 1;
		white-space: nowrap;
	}

	.badge[data-tone='neutral'] {
		background-color: var(--bg-subtle);
		color: var(--text-secondary);
	}
	.badge[data-tone='primary'] {
		background-color: var(--primary-tint);
		color: var(--primary-ink);
	}
	.badge[data-tone='secondary'] {
		background-color: var(--secondary-tint);
		color: var(--secondary-fg);
	}
	.badge[data-tone='inverted'] {
		background-color: var(--inverted-bg);
		color: var(--inverted-fg);
	}
	.badge[data-tone='danger'] {
		background-color: var(--bg-subtle);
		border: 1px solid var(--border-hairline);
		color: var(--status-danger);
	}

	.danger-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background-color: var(--status-danger);
	}
</style>
