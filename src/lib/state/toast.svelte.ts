export interface ToastItem {
	id: number;
	message: string;
	tone: 'neutral' | 'accent' | 'mint' | 'rose';
}

class ToastStore {
	items = $state<ToastItem[]>([]);
	private nextId = 1;

	show(message: string, tone: ToastItem['tone'] = 'accent', duration = 2400) {
		const id = this.nextId++;
		this.items.push({ id, message, tone });
		setTimeout(() => {
			this.dismiss(id);
		}, duration);
	}

	dismiss(id: number) {
		this.items = this.items.filter((t) => t.id !== id);
	}
}

export const toast = new ToastStore();
