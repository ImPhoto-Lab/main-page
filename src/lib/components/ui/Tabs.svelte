<script lang="ts">
	export interface TabOption {
		value: string;
		label: string;
		count?: number;
	}

	interface Props {
		options: TabOption[];
		value?: string;
		variant?: 'segment' | 'pill';
		fullWidth?: boolean;
	}

	let {
		options,
		value = $bindable(options[0]?.value ?? ''),
		variant = 'segment',
		fullWidth = false
	}: Props = $props();
</script>

<div class="tabs variant-{variant}" class:full-width={fullWidth} role="tablist">
	{#each options as opt}
		<button
			type="button"
			role="tab"
			aria-selected={value === opt.value}
			class="tab-btn"
			class:active={value === opt.value}
			onclick={() => (value = opt.value)}
		>
			<span>{opt.label}</span>
			{#if opt.count !== undefined}
				<span class="tab-count tabular">{opt.count}</span>
			{/if}
		</button>
	{/each}
</div>

<style>
	.tabs {
		display: inline-flex;
		padding: 3px;
		gap: 3px;
		background-color: var(--bg-subtle);
		border: 1px solid var(--border-hairline);
		border-radius: var(--radius-sm);
	}

	.tabs.variant-pill {
		padding: 4px;
		border-radius: var(--radius-pill);
	}

	.tabs.full-width {
		display: flex;
		width: 100%;
	}

	.tabs.full-width .tab-btn {
		flex: 1;
	}

	.tab-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 6px;
		height: 30px;
		padding: 0 13px;
		border: none;
		border-radius: calc(var(--radius-sm) - 2px);
		background: transparent;
		color: var(--text-secondary);
		font-family: var(--font-body);
		font-size: 0.825rem;
		font-weight: 500;
		cursor: pointer;
		white-space: nowrap;
		transition:
			background-color var(--duration-fast) var(--ease-out),
			color var(--duration-fast) var(--ease-out);
	}

	.tabs.variant-pill .tab-btn {
		border-radius: var(--radius-pill);
	}

	.tab-btn:hover:not(.active) {
		color: var(--text-primary);
	}

	.tab-btn.active {
		background-color: var(--bg-surface);
		color: var(--primary-ink);
		font-weight: 600;
	}

	.tabs.variant-pill .tab-btn.active {
		background-color: var(--primary-fill);
		color: var(--primary-fg);
	}

	.tab-count {
		font-size: 0.7rem;
		padding: 1px 6px;
		border-radius: var(--radius-pill);
		background-color: var(--primary-tint);
		color: var(--primary-ink);
	}

	.tabs.variant-pill .tab-btn.active .tab-count {
		background-color: rgba(255, 255, 255, 0.2);
		color: var(--primary-fg);
	}
</style>
