<script lang="ts">
	export interface AvatarEntry {
		name: string;
		src?: string;
		fallback?: string;
		tint?: 'primary' | 'secondary' | 'sky' | 'mint' | 'lavender' | 'peach' | 'rose' | 'neutral';
	}

	interface Props {
		items: AvatarEntry[];
		max?: number;
		size?: number;
	}

	let { items, max = 4, size = 28 }: Props = $props();

	let visible = $derived(items.slice(0, max));
	let overflow = $derived(Math.max(0, items.length - max));
</script>

<div class="avatar-stack" style:--av-size="{size}px">
	{#each visible as item}
		<span class="avatar-chip" data-tint={item.tint ?? 'primary'} title={item.name}>
			{#if item.src}
				<img src={item.src} alt={item.name} />
			{:else}
				<span>{item.fallback ?? item.name.slice(0, 1)}</span>
			{/if}
		</span>
	{/each}
	{#if overflow > 0}
		<span class="avatar-chip overflow" title="외 {overflow}개">+{overflow}</span>
	{/if}
</div>

<style>
	.avatar-stack {
		display: inline-flex;
		align-items: center;
	}

	.avatar-chip {
		width: var(--av-size);
		height: var(--av-size);
		border-radius: 50%;
		border: 2px solid var(--bg-surface);
		background-color: var(--primary-tint);
		color: var(--primary-ink);
		font-size: 0.72rem;
		font-weight: 700;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		margin-left: -7px;
		flex-shrink: 0;
	}

	.avatar-chip:first-child {
		margin-left: 0;
	}

	.avatar-chip img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.avatar-chip[data-tint='secondary'] {
		background-color: var(--secondary-tint);
		color: var(--secondary-fg);
	}
	.avatar-chip[data-tint='sky'] {
		background-color: color-mix(in srgb, var(--pastel-sky) 28%, var(--bg-subtle));
		color: var(--text-primary);
	}
	.avatar-chip[data-tint='mint'] {
		background-color: color-mix(in srgb, var(--pastel-mint) 28%, var(--bg-subtle));
		color: var(--text-primary);
	}
	.avatar-chip[data-tint='lavender'] {
		background-color: color-mix(in srgb, var(--pastel-lavender) 28%, var(--bg-subtle));
		color: var(--text-primary);
	}
	.avatar-chip[data-tint='peach'] {
		background-color: color-mix(in srgb, var(--pastel-peach) 28%, var(--bg-subtle));
		color: var(--text-primary);
	}
	.avatar-chip[data-tint='rose'] {
		background-color: color-mix(in srgb, var(--pastel-rose) 28%, var(--bg-subtle));
		color: var(--text-primary);
	}
	.avatar-chip[data-tint='neutral'] {
		background-color: var(--bg-subtle);
		color: var(--text-secondary);
	}

	.avatar-chip.overflow {
		background-color: var(--bg-subtle);
		color: var(--text-secondary);
		font-size: 0.68rem;
	}
</style>
