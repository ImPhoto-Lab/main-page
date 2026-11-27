<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		open?: boolean;
		title: string;
		children: Snippet;
		footer?: Snippet;
	}

	let { open = $bindable(false), title, children, footer }: Props = $props();
	let dialogEl: HTMLDialogElement | undefined = $state();

	$effect(() => {
		if (!dialogEl) return;
		if (open && !dialogEl.open) {
			dialogEl.showModal();
		} else if (!open && dialogEl.open) {
			dialogEl.close();
		}
	});

	function handleBackdropClick(e: MouseEvent) {
		if (e.target === dialogEl) {
			open = false;
		}
	}
</script>

<dialog
	bind:this={dialogEl}
	class="modal"
	onclose={() => (open = false)}
	onclick={handleBackdropClick}
>
	<div class="modal-box">
		<header class="modal-header">
			<h3 class="modal-title">{title}</h3>
			<button type="button" class="close-btn" onclick={() => (open = false)} aria-label="Close">
				<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
					<path d="M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
				</svg>
			</button>
		</header>
		<div class="modal-body">
			{@render children()}
		</div>
		{#if footer}
			<footer class="modal-footer">
				{@render footer()}
			</footer>
		{/if}
	</div>
</dialog>

<style>
	.modal {
		padding: 0;
		border: 1px solid var(--border-hairline);
		border-radius: var(--radius-lg);
		background-color: var(--bg-surface);
		color: var(--text-primary);
		width: min(92vw, 460px);
		overflow: hidden;
	}

	.modal::backdrop {
		background-color: rgba(20, 21, 19, 0.52);
		backdrop-filter: blur(4px);
	}

	.modal-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 18px 20px 12px;
	}

	.modal-title {
		margin: 0;
		font-size: 1rem;
		font-weight: 700;
	}

	.close-btn {
		width: 28px;
		height: 28px;
		padding: 0;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		color: var(--text-muted);
		background-color: var(--bg-subtle);
		border: none;
		border-radius: var(--radius-sm);
		cursor: pointer;
		transition:
			background-color var(--duration-fast) var(--ease-out),
			color var(--duration-fast) var(--ease-out);
	}
	.close-btn svg {
		width: 14px;
		height: 14px;
	}
	.close-btn:hover {
		color: var(--text-primary);
		background-color: var(--bg-hover);
	}

	.modal-body {
		padding: 4px 20px 20px;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.modal-footer {
		display: flex;
		justify-content: flex-end;
		gap: 8px;
		padding: 12px 20px;
		background-color: var(--bg-subtle);
	}
</style>
