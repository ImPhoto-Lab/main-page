<script lang="ts">
	import { toast } from '#lib/state/toast.svelte.ts';
</script>

{#if toast.items.length > 0}
	<div class="toast-stack" role="status" aria-live="polite">
		{#each toast.items as item (item.id)}
			<div class="toast-item" data-tone={item.tone}>
				<span class="toast-dot"></span>
				<span class="toast-msg">{item.message}</span>
			</div>
		{/each}
	</div>
{/if}

<style>
	.toast-stack {
		position: fixed;
		right: 16px;
		bottom: 16px;
		z-index: 60;
		display: flex;
		flex-direction: column;
		gap: 8px;
		pointer-events: none;
	}

	.toast-item {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		padding: 10px 14px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-strong);
		border-radius: var(--radius-md);
		color: var(--text-primary);
		font-size: 0.835rem;
		font-weight: 500;
		pointer-events: auto;
	}

	.toast-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background-color: var(--primary-fill);
	}

	.toast-item[data-tone='mint'] .toast-dot {
		background-color: var(--pastel-mint);
	}
	.toast-item[data-tone='rose'] .toast-dot {
		background-color: var(--pastel-rose);
	}
	.toast-item[data-tone='neutral'] .toast-dot {
		background-color: var(--text-muted);
	}
</style>
