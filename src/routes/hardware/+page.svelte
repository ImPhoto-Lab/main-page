<script lang="ts">
	import { Badge, Tabs } from '#lib/components/ui';
	import {
		HARDWARE_CATEGORIES,
		hardwareItems,
		type GearCategory,
		type HardwareCategory
	} from '#lib/data/hardware.ts';

	let selectedCategory = $state<HardwareCategory>('all');

	const categoryCounts = $derived.by(() => {
		const counts: Record<HardwareCategory, number> = {
			all: hardwareItems.length,
			main: 0,
			periph: 0,
			mobile: 0,
			audio: 0,
			gaming: 0
		};
		for (const item of hardwareItems) {
			counts[item.category] += 1;
		}
		return counts;
	});

	const categoryOptions = $derived(
		HARDWARE_CATEGORIES.map((cat) => ({
			value: cat.value,
			label: cat.label,
			count: categoryCounts[cat.value]
		}))
	);

	const filteredItems = $derived(
		selectedCategory === 'all'
			? hardwareItems
			: hardwareItems.filter((item) => item.category === selectedCategory)
	);

	const badgeToneByCategory: Record<GearCategory, 'primary' | 'secondary' | 'neutral' | 'inverted'> =
		{
			main: 'inverted',
			periph: 'primary',
			mobile: 'secondary',
			audio: 'primary',
			gaming: 'neutral'
		};
</script>

<svelte:head>
	<title>Hardware | imphoto.dev</title>
	<meta
		name="description"
		content="개발과 창작을 함께하는 imphoto.dev의 하드웨어 라인업입니다."
	/>
	<link rel="canonical" href="https://imphoto.dev/hardware" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="imphoto.dev" />
	<meta property="og:title" content="Hardware | imphoto.dev" />
	<meta
		property="og:description"
		content="개발과 창작을 함께하는 imphoto.dev의 하드웨어 라인업입니다."
	/>
	<meta property="og:url" content="https://imphoto.dev/hardware" />
</svelte:head>

<div class="hardware-shell">
	<header class="page-header">
		<p class="page-eyebrow tabular">HARDWARE LINEUP</p>
		<div class="title-row">
			<h1 class="page-title">My Gears</h1>
			<Badge tone="neutral">
				<span class="tabular">{filteredItems.length}</span>
				<span>/</span>
				<span class="tabular">{hardwareItems.length}</span>
			</Badge>
		</div>
		<p class="page-desc">개발과 창작을 함께하는 하드웨어 라인업입니다.</p>
	</header>

	<div class="filter-bar">
		<Tabs options={categoryOptions} bind:value={selectedCategory} variant="pill" />
	</div>

	<section class="gear-grid" aria-label="Hardware list">
		{#each filteredItems as gear (gear.id)}
			<article class="gear-card" class:gear-card-main={gear.category === 'main'}>
				<div class="gear-top">
					<Badge tone={badgeToneByCategory[gear.category]}>{gear.categoryLabel}</Badge>
					<span class="ext-icon" aria-hidden="true">↗</span>
				</div>

				<h2 class="gear-name">
					<a
						href={gear.url}
						target="_blank"
						rel="noopener noreferrer"
						class="gear-link"
					>
						{gear.name}
					</a>
				</h2>

				<ul class="spec-list">
					{#each gear.specs as spec}
						<li class="spec-item">{spec}</li>
					{/each}
				</ul>
			</article>
		{/each}

		{#if selectedCategory === 'all'}
			<div class="gear-card gear-placeholder" aria-hidden="true">
				<p class="placeholder-text">New gear coming soon...</p>
			</div>
		{/if}
	</section>
</div>

<style>
	.hardware-shell {
		max-width: 1200px;
		margin: 0 auto;
		padding: 56px 32px 32px;
		display: flex;
		flex-direction: column;
		gap: 28px;
	}

	.page-header {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 10px;
	}

	.page-eyebrow {
		margin: 0;
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--primary-ink);
	}

	.title-row {
		display: flex;
		align-items: center;
		gap: 12px;
		flex-wrap: wrap;
	}

	.page-title {
		margin: 0;
		font-family: var(--font-headline);
		font-size: clamp(2rem, 4.5vw, 2.75rem);
		font-weight: 800;
		line-height: 1.1;
		letter-spacing: -0.03em;
		color: var(--text-primary);
	}

	.page-desc {
		margin: 0;
		font-size: 1rem;
		color: var(--text-secondary);
	}

	.filter-bar {
		max-width: 100%;
		overflow-x: auto;
		padding-bottom: 4px;
	}

	.gear-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr));
		gap: 16px;
	}

	.gear-card {
		background-color: var(--bg-surface);
		border: 1px solid var(--border-hairline);
		border-radius: var(--radius-lg);
		padding: 22px 24px;
		display: flex;
		flex-direction: column;
		gap: 12px;
		transition:
			border-color var(--duration-normal) var(--ease-out),
			transform var(--duration-normal) var(--ease-out);
	}

	.gear-card:hover {
		border-color: var(--border-strong);
		transform: translateY(-2px);
	}

	.gear-card-main {
		grid-column: 1 / -1;
	}

	@media (min-width: 640px) {
		.gear-card-main .spec-list {
			display: grid;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			column-gap: 24px;
		}
	}

	.gear-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
	}

	.ext-icon {
		font-size: 0.85rem;
		color: var(--text-muted);
		transition: color var(--duration-fast) var(--ease-out);
	}

	.gear-card:hover .ext-icon {
		color: var(--primary-ink);
	}

	.gear-name {
		margin: 0;
		font-family: var(--font-headline);
		font-size: 1.2rem;
		font-weight: 700;
		line-height: 1.3;
	}

	.gear-link {
		color: var(--text-primary);
		text-decoration: none;
		border-radius: var(--radius-sm);
		transition: color var(--duration-fast) var(--ease-out);
	}

	.gear-link:hover {
		color: var(--primary-ink);
	}

	.gear-link:focus-visible {
		outline: 2px solid var(--primary-ink);
		outline-offset: 2px;
	}

	.spec-list {
		list-style: none;
		margin: 2px 0 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.spec-item {
		position: relative;
		padding-left: 14px;
		font-size: 0.88rem;
		line-height: 1.5;
		color: var(--text-secondary);
	}

	.spec-item::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.58em;
		width: 4px;
		height: 4px;
		border-radius: 50%;
		background-color: var(--primary-ink);
		opacity: 0.85;
	}

	.gear-placeholder {
		border-style: dashed;
		background-color: transparent;
		justify-content: center;
		align-items: center;
		min-height: 160px;
	}

	.gear-placeholder:hover {
		transform: none;
		border-color: var(--border-hairline);
	}

	.placeholder-text {
		margin: 0;
		font-size: 0.88rem;
		color: var(--text-muted);
	}

	@media (max-width: 640px) {
		.hardware-shell {
			padding: 36px 20px 24px;
			gap: 22px;
		}

		.gear-card {
			padding: 18px;
		}
	}
</style>
