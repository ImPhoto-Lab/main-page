import { browser } from '$app/env';

export type ThemeMode = 'light' | 'dark' | 'auto';
export type PaletteName = 'sky' | 'mint' | 'lavender' | 'peach' | 'rose';
export type NeutralTone = 'cool' | 'neutral' | 'warm';

const VALID_PALETTES: readonly PaletteName[] = ['sky', 'mint', 'lavender', 'peach', 'rose'];
const VALID_NEUTRALS: readonly NeutralTone[] = ['cool', 'neutral', 'warm'];
const THEME_STORAGE_KEY = 'ds-theme';

class DesignSystemState {
	themeMode = $state<ThemeMode>('auto');
	palette = $state<PaletteName>('sky');
	neutral = $state<NeutralTone>('cool');
	systemDark = $state<boolean>(false);

	resolvedTheme = $derived<'light' | 'dark'>(
		this.themeMode === 'auto' ? (this.systemDark ? 'dark' : 'light') : this.themeMode
	);

	constructor() {
		if (browser) {
			const mq = window.matchMedia('(prefers-color-scheme: dark)');
			this.systemDark = mq.matches;
			mq.addEventListener('change', (e) => {
				this.systemDark = e.matches;
				this.syncAttributes();
			});

			try {
				const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
				const savedPalette = localStorage.getItem('ds-palette') as PaletteName | null;
				const savedNeutral = localStorage.getItem('ds-neutral') as NeutralTone | null;

				if (savedTheme === 'light' || savedTheme === 'dark') {
					this.themeMode = savedTheme;
				}
				if (savedPalette && VALID_PALETTES.includes(savedPalette)) {
					this.palette = savedPalette;
				}
				if (savedNeutral && VALID_NEUTRALS.includes(savedNeutral)) {
					this.neutral = savedNeutral;
				}
			} catch {}

			window.addEventListener('storage', (e) => {
				if (e.key === THEME_STORAGE_KEY || e.key === null) {
					this.themeMode =
						e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'auto';
					this.syncAttributes();
				}
			});

			this.syncAttributes();
		}
	}

	private syncAttributes() {
		if (!browser) return;
		const root = document.documentElement;
		root.dataset.theme = this.resolvedTheme;
		root.dataset.palette = this.palette;
		root.dataset.neutral = this.neutral;

		const meta = document.querySelector('meta[name="color-scheme"]');
		if (meta) {
			meta.setAttribute('content', this.themeMode === 'auto' ? 'light dark' : this.themeMode);
		}
	}

	setThemeMode(mode: ThemeMode) {
		this.themeMode = mode;
		if (browser) {
			try {
				if (mode === 'auto') {
					localStorage.removeItem(THEME_STORAGE_KEY);
				} else {
					localStorage.setItem(THEME_STORAGE_KEY, mode);
				}
			} catch {}
		}
		this.syncAttributes();
	}

	toggleTheme() {
		const target: 'light' | 'dark' = this.resolvedTheme === 'dark' ? 'light' : 'dark';
		const systemScheme: 'light' | 'dark' = this.systemDark ? 'dark' : 'light';
		this.setThemeMode(target === systemScheme ? 'auto' : target);
	}

	setPalette(palette: PaletteName) {
		this.palette = palette;
		if (browser) {
			try {
				localStorage.setItem('ds-palette', palette);
			} catch {}
		}
		this.syncAttributes();
	}

	setNeutral(neutral: NeutralTone) {
		this.neutral = neutral;
		if (browser) {
			try {
				localStorage.setItem('ds-neutral', neutral);
			} catch {}
		}
		this.syncAttributes();
	}
}

export const ds = new DesignSystemState();
