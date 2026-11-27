<script lang="ts">
	interface Props {
		label?: string;
		value?: number;
		min?: number;
		max?: number;
		step?: number;
		unit?: string;
	}

	let {
		label,
		value = $bindable(50),
		min = 0,
		max = 100,
		step = 1,
		unit = ''
	}: Props = $props();

	let percent = $derived(((value - min) / Math.max(max - min, 1)) * 100);
</script>

<div class="slider-field">
	<div class="slider-top">
		{#if label}
			<span class="slider-label">{label}</span>
		{/if}
		<span class="slider-val tabular">{value}{unit}</span>
	</div>
	<input
		type="range"
		class="slider-input"
		bind:value
		{min}
		{max}
		{step}
		style:--fill="{percent}%"
	/>
</div>

<style>
	.slider-field {
		display: flex;
		flex-direction: column;
		gap: 8px;
		width: 100%;
	}

	.slider-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
	}

	.slider-label {
		font-size: 0.78rem;
		font-weight: 600;
		color: var(--text-secondary);
	}

	.slider-val {
		font-size: 0.8rem;
		font-weight: 600;
		color: var(--primary-ink);
	}

	.slider-input {
		-webkit-appearance: none;
		appearance: none;
		width: 100%;
		height: 6px;
		border-radius: var(--radius-pill);
		background: linear-gradient(
			to right,
			var(--primary-fill) 0%,
			var(--primary-fill) var(--fill),
			var(--bg-subtle) var(--fill),
			var(--bg-subtle) 100%
		);
		border: 1px solid var(--border-hairline);
		outline: none;
		cursor: pointer;
	}

	.slider-input::-webkit-slider-thumb {
		-webkit-appearance: none;
		appearance: none;
		width: 16px;
		height: 16px;
		border-radius: 50%;
		background-color: var(--bg-surface);
		border: 2px solid var(--primary-fill);
		cursor: pointer;
		transition: transform var(--duration-fast) var(--ease-out);
	}

	.slider-input::-webkit-slider-thumb:active {
		transform: scale(0.94);
	}

	.slider-input::-moz-range-thumb {
		width: 16px;
		height: 16px;
		border-radius: 50%;
		background-color: var(--bg-surface);
		border: 2px solid var(--primary-fill);
		cursor: pointer;
	}
</style>
