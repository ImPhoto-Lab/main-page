<script lang="ts">
	import Button from './Button.svelte';

	interface Props {
		value: string;
		label?: string;
		copiedText?: string;
		variant?: 'primary' | 'secondary' | 'inverted' | 'outlined' | 'ghost';
		size?: 'sm' | 'md';
	}

	let {
		value,
		label = value,
		copiedText = '복사됨',
		variant = 'outlined',
		size = 'md'
	}: Props = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	async function handleCopy() {
		try {
			await navigator.clipboard.writeText(value);
			copied = true;
			clearTimeout(timer);
			timer = setTimeout(() => {
				copied = false;
			}, 1600);
		} catch {
			// 클립보드 권한 차단 시 예외 무시
		}
	}
</script>

<span class="copy-anchor">
	{#if copied}
		<span class="anchor-toast" role="status" aria-live="polite">
			{copiedText}
		</span>
	{/if}

	<Button onclick={handleCopy} {size} {variant}>
		{label ?? value}
	</Button>
</span>

<style>
	.copy-anchor {
		position: relative;
		display: inline-flex;
	}

	.anchor-toast {
		position: absolute;
		bottom: calc(100% + 8px);
		left: 50%;
		transform: translateX(-50%);
		padding: 5px 10px;
		border-radius: var(--radius-sm);
		background-color: var(--inverted-bg);
		color: var(--inverted-fg);
		font-family: var(--font-body);
		font-size: 0.75rem;
		font-weight: 600;
		line-height: 1.2;
		white-space: nowrap;
		pointer-events: none;
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.14);
		animation: popAbove var(--duration-fast) var(--ease-out) both;
		z-index: 30;
	}

	.anchor-toast::after {
		content: '';
		position: absolute;
		top: 100%;
		left: 50%;
		transform: translateX(-50%);
		border: 4px solid transparent;
		border-top-color: var(--inverted-bg);
	}

	@keyframes popAbove {
		from {
			opacity: 0;
			transform: translate(-50%, 4px) scale(0.96);
		}
		to {
			opacity: 1;
			transform: translate(-50%, 0) scale(1);
		}
	}
</style>
