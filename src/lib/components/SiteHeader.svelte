<script lang="ts">
	import { page } from '$app/state';
	import { Button } from '#lib/components/ui';
	import { ds } from '#lib/state/theme.svelte.ts';

	let isDark = $derived(ds.resolvedTheme === 'dark');
	let pathname = $derived(page.url.pathname);
</script>

<header class="site-header">
	<div class="header-inner">
		<a href="/" class="brand">imphoto.dev</a>

		<div class="header-right">
			<nav class="site-nav" aria-label="Primary">
				<ul class="nav-list">
					<li>
						<a
							href="/"
							class="nav-link"
							aria-current={pathname === '/' ? 'page' : undefined}
						>
							Home
						</a>
					</li>
					<li>
						<a
							href="/hardware"
							class="nav-link"
							aria-current={
								pathname === '/hardware' || pathname.startsWith('/hardware/')
									? 'page'
									: undefined
							}
						>
							Hardware
						</a>
					</li>
					<li>
						<a
							href="https://status.imphoto.dev"
							class="nav-link nav-external"
							target="_blank"
							rel="noopener noreferrer"
						>
							<span>Status</span>
							<span class="ext-arrow" aria-hidden="true">↗</span>
						</a>
					</li>
				</ul>
			</nav>

			<Button
				variant="ghost"
				size="sm"
				iconOnly
				onclick={() => ds.toggleTheme()}
				aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
				title={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
			>
				{#if isDark}
					<svg
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<circle cx="12" cy="12" r="4" />
						<path d="M12 2v2" />
						<path d="M12 20v2" />
						<path d="m4.93 4.93 1.41 1.41" />
						<path d="m17.66 17.66 1.41 1.41" />
						<path d="M2 12h2" />
						<path d="M20 12h2" />
						<path d="m6.34 17.66-1.41 1.41" />
						<path d="m19.07 4.93-1.41 1.41" />
					</svg>
				{:else}
					<svg
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						aria-hidden="true"
					>
						<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
					</svg>
				{/if}
			</Button>
		</div>
	</div>
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 40;
		background-color: color-mix(in srgb, var(--bg-canvas) 84%, transparent);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--border-hairline);
	}

	.header-inner {
		max-width: 1200px;
		margin: 0 auto;
		padding: 12px 32px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
	}

	.brand {
		font-family: var(--font-headline);
		font-size: 1.05rem;
		font-weight: 800;
		letter-spacing: -0.03em;
		color: var(--text-primary);
		text-decoration: none;
		white-space: nowrap;
		border-radius: var(--radius-sm);
		padding: 4px 0;
		margin-left: 0;
		transition: color var(--duration-fast) var(--ease-out);
	}

	.brand:hover {
		color: var(--primary-ink);
	}

	.brand:focus-visible,
	.nav-link:focus-visible {
		outline: 2px solid var(--primary-ink);
		outline-offset: 2px;
	}

	.header-right {
		display: flex;
		align-items: center;
		gap: 10px;
	}

	.nav-list {
		display: flex;
		align-items: center;
		gap: 4px;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.nav-link {
		display: inline-flex;
		align-items: center;
		gap: 4px;
		height: 32px;
		padding: 0 12px;
		border-radius: var(--radius-pill);
		border: 1px solid transparent;
		font-size: 0.86rem;
		font-weight: 500;
		color: var(--text-secondary);
		text-decoration: none;
		white-space: nowrap;
		transition:
			background-color var(--duration-fast) var(--ease-out),
			border-color var(--duration-fast) var(--ease-out),
			color var(--duration-fast) var(--ease-out);
	}

	.nav-link:hover {
		background-color: var(--bg-subtle);
		color: var(--text-primary);
	}

	.nav-link[aria-current='page'] {
		background-color: var(--bg-surface);
		border-color: var(--border-strong);
		color: var(--text-primary);
		font-weight: 600;
	}

	.ext-arrow {
		font-size: 0.78rem;
		color: var(--text-muted);
	}

	@media (forced-colors: active) {
		.nav-link[aria-current='page'] {
			outline: 2px solid LinkText;
		}
	}

	@media (max-width: 640px) {
		.header-inner {
			padding: 10px 20px;
			gap: 8px;
		}

		.brand {
			font-size: 0.96rem;
		}

		.header-right {
			gap: 4px;
		}

		.nav-link {
			padding: 0 9px;
			font-size: 0.82rem;
		}
	}
</style>
