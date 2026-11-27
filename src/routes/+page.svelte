<script lang="ts">
	import { Badge, Button, CopyButton } from '#lib/components/ui';
	import { SOCIAL_LINKS } from '#lib/data/links.ts';
	import { archivedProjects, featuredProjects } from '#lib/data/projects.ts';
</script>

<svelte:head>
	<title>imphoto.dev | Workspace</title>
	<meta
		name="description"
		content="개발과 창작, 그리고 실험적인 웹 프로젝트를 만들어가는 개인 워크스페이스 imphoto.dev입니다."
	/>
	<link rel="canonical" href="https://imphoto.dev/" />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="imphoto.dev" />
	<meta property="og:title" content="imphoto.dev | Workspace" />
	<meta
		property="og:description"
		content="개발과 창작, 그리고 실험적인 웹 프로젝트를 만들어가는 개인 워크스페이스 imphoto.dev입니다."
	/>
	<meta property="og:url" content="https://imphoto.dev/" />
</svelte:head>

<div class="home-shell">
	<section class="hero">
		<span class="hero-meta tabular">imphoto.dev / workspace</span>

		<h1 class="hero-title">Welcome to imphoto.dev</h1>

		<p class="hero-desc">
			개발과 창작, 그리고 실험적인 웹 프로젝트를 만들어가는 개인 워크스페이스입니다.
		</p>

		<div class="hero-actions">
			<a href="/hardware" class="action-link">
				<Button variant="inverted" tabindex={-1}>Hardware Lineup →</Button>
			</a>
			<CopyButton value="contact@imphoto.dev" variant="outlined" />
		</div>

		<div class="social-links" aria-label="External profiles">
			{#each SOCIAL_LINKS as social (social.id)}
				<a
					href={social.href}
					target="_blank"
					rel="noopener noreferrer"
					class="social-link"
				>
					{#if social.icon === 'github'}
						<svg
							width="15"
							height="15"
							viewBox="0 0 24 24"
							fill="currentColor"
							aria-hidden="true"
						>
							<path
								d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
							/>
						</svg>
					{:else}
						<svg
							width="15"
							height="15"
							viewBox="0 0 24 24"
							fill="currentColor"
							aria-hidden="true"
						>
							<path
								d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z"
							/>
						</svg>
					{/if}
					<span>{social.label}</span>
					<span class="social-arrow" aria-hidden="true">↗</span>
				</a>
			{/each}
		</div>
	</section>

	<section class="featured-section" aria-labelledby="featured-heading">
		<div class="section-header">
			<h2 id="featured-heading" class="section-eyebrow">현재 진행중</h2>
		</div>

		{#if featuredProjects.length > 0}
			<div class="project-list">
				{#each featuredProjects as project (project.id)}
					<article class="project-surface">
						<div class="project-top">
							<Badge tone="primary">
								<span class="pulse-dot" aria-hidden="true"></span>
								<span>{project.status}</span>
							</Badge>
							<span class="project-cat tabular">{project.category}</span>
						</div>

						<h3 class="project-title">{project.title}</h3>
						<p class="project-desc">{project.description}</p>

						<div class="project-tags">
							{#each project.tags as tag}
								<Badge tone="neutral">{tag}</Badge>
							{/each}
						</div>

						<div class="project-actions">
							<a
								href={project.primaryAction.href}
								target="_blank"
								rel="noopener noreferrer"
								class="action-link"
							>
								<Button variant="primary" tabindex={-1}>
									{project.primaryAction.label} →
								</Button>
							</a>
							{#if project.secondaryAction}
								<a
									href={project.secondaryAction.href}
									target="_blank"
									rel="noopener noreferrer"
									class="action-link"
								>
									<Button variant="outlined" tabindex={-1}>
										{project.secondaryAction.label}
									</Button>
								</a>
							{/if}
						</div>
					</article>
				{/each}
			</div>
		{:else}
			<div class="empty-surface">
				<p class="empty-text">현재 새로운 프로젝트를 준비 중입니다.</p>
			</div>
		{/if}
	</section>

	{#if archivedProjects.length > 0}
		<section class="archive-section" aria-labelledby="archive-heading">
			<div class="section-header">
				<h2 id="archive-heading" class="section-eyebrow">아카이브</h2>
			</div>

			<div class="archive-grid">
				{#each archivedProjects as project (project.id)}
					<article class="project-surface archive-card">
						<div class="project-top">
							<Badge tone="neutral">{project.status}</Badge>
							<span class="project-cat tabular">
								{project.period ? `${project.category} · ${project.period}` : project.category}
							</span>
						</div>

						<h3 class="project-title archive-title">{project.title}</h3>
						<p class="project-desc">{project.description}</p>

						<div class="project-tags">
							{#each project.tags as tag}
								<Badge tone="neutral">{tag}</Badge>
							{/each}
						</div>

						<div class="project-actions">
							<a
								href={project.primaryAction.href}
								target="_blank"
								rel="noopener noreferrer"
								class="action-link"
							>
								<Button variant="outlined" size="sm" tabindex={-1}>
									{project.primaryAction.label} ↗
								</Button>
							</a>
							{#if project.secondaryAction}
								<a
									href={project.secondaryAction.href}
									target="_blank"
									rel="noopener noreferrer"
									class="action-link"
								>
									<Button variant="ghost" size="sm" tabindex={-1}>
										{project.secondaryAction.label} ↗
									</Button>
								</a>
							{/if}
						</div>
					</article>
				{/each}
			</div>
		</section>
	{/if}
</div>

<style>
	.home-shell {
		max-width: 1200px;
		margin: 0 auto;
		padding: 64px 32px 32px;
		display: grid;
		grid-template-columns: 1fr 1.15fr;
		gap: 48px;
		align-items: start;
	}

	.hero {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 18px;
	}

	.hero-meta {
		font-size: 0.78rem;
		color: var(--text-muted);
	}

	.pulse-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background-color: var(--primary-ink);
		animation: pulse 2.2s ease-in-out infinite;
	}

	@keyframes pulse {
		0%,
		100% {
			opacity: 1;
			transform: scale(1);
		}
		50% {
			opacity: 0.4;
			transform: scale(0.85);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.pulse-dot {
			animation: none;
		}
	}

	.hero-title {
		margin: 0;
		font-family: var(--font-headline);
		font-size: clamp(2.25rem, 5vw, 3.5rem);
		font-weight: 800;
		line-height: 1.08;
		letter-spacing: -0.035em;
		color: var(--text-primary);
	}

	.hero-desc {
		margin: 0;
		max-width: 560px;
		font-size: 1.05rem;
		line-height: 1.65;
		color: var(--text-secondary);
	}

	.hero-actions {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 6px;
	}

	.social-links {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 8px;
		margin-top: 4px;
	}

	.social-link {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		height: 30px;
		padding: 0 11px;
		border-radius: var(--radius-pill);
		background-color: var(--bg-subtle);
		border: 1px solid var(--border-hairline);
		color: var(--text-secondary);
		font-size: 0.82rem;
		font-weight: 500;
		text-decoration: none;
		transition:
			background-color var(--duration-fast) var(--ease-out),
			border-color var(--duration-fast) var(--ease-out),
			color var(--duration-fast) var(--ease-out);
	}

	.social-link:hover {
		background-color: var(--bg-hover);
		border-color: var(--border-strong);
		color: var(--text-primary);
	}

	.social-link:focus-visible {
		outline: 2px solid var(--primary-ink);
		outline-offset: 2px;
	}

	.social-arrow {
		font-size: 0.74rem;
		color: var(--text-muted);
	}

	.action-link {
		display: inline-flex;
		text-decoration: none;
		border-radius: var(--radius-sm);
	}

	.action-link:focus-visible {
		outline: 2px solid var(--primary-ink);
		outline-offset: 2px;
	}

	.featured-section {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.archive-section {
		grid-column: 1 / -1;
		border-top: 1px solid var(--border-hairline);
		padding-top: 36px;
		margin-top: 12px;
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.archive-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr));
		gap: 16px;
	}

	.archive-card {
		padding: 22px 24px;
	}

	.archive-title {
		font-size: 1.25rem;
	}

	.section-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.section-eyebrow {
		margin: 0;
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--text-muted);
	}

	.project-list {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}

	.project-surface {
		background-color: var(--bg-surface);
		border: 1px solid var(--border-hairline);
		border-radius: var(--radius-lg);
		padding: 28px;
		display: flex;
		flex-direction: column;
		gap: 14px;
		transition: border-color var(--duration-normal) var(--ease-out);
	}

	.project-surface:hover {
		border-color: var(--border-strong);
	}

	.project-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
	}

	.project-cat {
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--text-muted);
		letter-spacing: 0.06em;
	}

	.project-title {
		margin: 4px 0 0;
		font-family: var(--font-headline);
		font-size: 1.5rem;
		font-weight: 700;
		line-height: 1.25;
		color: var(--text-primary);
	}

	.project-desc {
		margin: 0;
		max-width: 62ch;
		font-size: 0.96rem;
		line-height: 1.6;
		color: var(--text-secondary);
	}

	.project-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin-top: 2px;
	}

	.project-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 8px;
	}

	.empty-surface {
		background-color: var(--bg-surface);
		border: 1px dashed var(--border-strong);
		border-radius: var(--radius-lg);
		padding: 32px 24px;
		text-align: center;
	}

	.empty-text {
		margin: 0;
		font-size: 0.95rem;
		color: var(--text-secondary);
	}

	@media (max-width: 959px) {
		.home-shell {
			grid-template-columns: 1fr;
			gap: 36px;
		}

		.featured-section {
			border-top: 1px solid var(--border-hairline);
			padding-top: 32px;
		}
	}

	@media (max-width: 640px) {
		.home-shell {
			padding: 40px 20px 24px;
		}

		.project-surface {
			padding: 22px 18px;
		}
	}
</style>
