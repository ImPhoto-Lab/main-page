<script lang="ts">
	import '#lib/styles/tokens.css';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { ToastHost } from '#lib/components/ui';
	import { SOCIAL_LINKS } from '#lib/data/links.ts';
	import { toast } from '#lib/state/toast.svelte.ts';
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}

	let { children }: Props = $props();

	async function copyContactEmail() {
		try {
			await navigator.clipboard.writeText('contact@imphoto.dev');
			toast.show('이메일 주소(contact@imphoto.dev)가 복사되었습니다.', 'mint');
		} catch {
			toast.show('contact@imphoto.dev', 'accent');
		}
	}
</script>

<div class="app-shell">
	<SiteHeader />

	<main class="page-main">
		{@render children()}
	</main>

	<footer class="site-footer">
		<div class="footer-inner">
			<span class="footer-copy tabular">© 2026 imphoto.dev</span>
			<div class="footer-links">
				<button type="button" class="footer-btn" onclick={copyContactEmail}>
					contact@imphoto.dev
				</button>
				{#each SOCIAL_LINKS as social (social.id)}
					<span class="footer-sep" aria-hidden="true">·</span>
					<a
						href={social.href}
						class="footer-link"
						target="_blank"
						rel="noopener noreferrer"
					>
						{social.label} ↗
					</a>
				{/each}
				<span class="footer-sep" aria-hidden="true">·</span>
				<a
					href="https://status.imphoto.dev"
					class="footer-link"
					target="_blank"
					rel="noopener noreferrer"
				>
					Status ↗
				</a>
			</div>
		</div>
	</footer>
</div>

<ToastHost />

<style>
	:global(:root) {
		color-scheme: light dark;
	}

	:global(:root:has(> head > meta[name='color-scheme'][content='dark'])) {
		color-scheme: dark;
	}

	:global(:root:has(> head > meta[name='color-scheme'][content='light'])) {
		color-scheme: light;
	}

	.app-shell {
		min-height: 100dvh;
		display: flex;
		flex-direction: column;
	}

	.page-main {
		flex: 1;
	}

	.site-footer {
		border-top: 1px solid var(--border-hairline);
		margin-top: 48px;
	}

	.footer-inner {
		max-width: 1200px;
		margin: 0 auto;
		padding: 24px 32px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-wrap: wrap;
		gap: 12px;
	}

	.footer-copy {
		font-size: 0.8rem;
		color: var(--text-muted);
	}

	.footer-links {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 10px;
	}

	.footer-btn,
	.footer-link {
		background: none;
		border: none;
		padding: 2px 4px;
		font-family: var(--font-body);
		font-size: 0.82rem;
		color: var(--text-secondary);
		text-decoration: none;
		cursor: pointer;
		border-radius: var(--radius-sm);
		transition: color var(--duration-fast) var(--ease-out);
	}

	.footer-btn:hover,
	.footer-link:hover {
		color: var(--primary-ink);
	}

	.footer-btn:focus-visible,
	.footer-link:focus-visible {
		outline: 2px solid var(--primary-ink);
		outline-offset: 2px;
	}

	.footer-sep {
		color: var(--text-muted);
	}

	@media (max-width: 640px) {
		.footer-inner {
			padding: 20px;
		}
	}
</style>
