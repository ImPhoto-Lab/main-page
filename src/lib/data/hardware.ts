export type HardwareCategory = 'all' | 'main' | 'periph' | 'mobile' | 'audio' | 'gaming';

export type GearCategory = Exclude<HardwareCategory, 'all'>;

export interface HardwareItem {
	id: string;
	category: GearCategory;
	categoryLabel: string;
	name: string;
	url: string;
	specs: string[];
}

export const HARDWARE_CATEGORIES: { value: HardwareCategory; label: string }[] = [
	{ value: 'all', label: '전체' },
	{ value: 'main', label: '메인 기기' },
	{ value: 'periph', label: '주변기기' },
	{ value: 'mobile', label: '모바일' },
	{ value: 'audio', label: '오디오' },
	{ value: 'gaming', label: '게이밍' }
];

export const hardwareItems: HardwareItem[] = [
	{
		id: 'thinkbook-16p',
		category: 'main',
		categoryLabel: '메인 기기',
		name: 'Thinkbook 16P G2 ACH',
		url: 'https://pcsupport.lenovo.com/kr/ko/products/laptops-and-netbooks/thinkbook-series/thinkbook-16p-g2-ach',
		specs: [
			'Ryzen 5 5600H와 NVIDIA RTX 3060 Laptop 6GB',
			'DDR4 24GB 3200MHz (8 + 16)',
			'성능은 아직도 충분하다',
			'후기: 잘 굴러가고 좋다만 난 언제 작은 노트북으로 갈 수 있을까'
		]
	},
	{
		id: 'logitech-g304',
		category: 'periph',
		categoryLabel: '주변기기',
		name: 'G304',
		url: 'https://www.logitechg.com/ko-kr/shop/p/g304-lightspeed-wireless-gaming-mouse',
		specs: [
      'Lightspeed 무선',
			'HERO센서 12000DPI',
			'역시 국밥은 이유가 있다',
			'후기: 무게 빼고는 안 좋은게 없는 마우스'
		]
	},
	{
		id: 'archon-m1-pro-2',
		category: 'periph',
		categoryLabel: '주변기기',
		name: 'archon M1 PRO 2 TKL',
		url: 'https://brand.naver.com/preflow/products/13331647012?',
		specs: [
			'8K 폴링에 10K 스캔',
			'퀵실버 V2(자석축)',
			'자석축이니 래피드 트리거 됨',
			'후기: 사실 총겜 안해서 성능 제대로 뽑아먹은적은 없는듯'
		]
	},
	{
		id: 'iphone-16',
		category: 'mobile',
		categoryLabel: '모바일',
		name: 'iPhone 16',
		url: 'https://support.apple.com/ko-kr/121029',
		specs: [
			'첫 애플 입문 기기',
			'근데 내년에 Pro-Motion이 일반형에',
			'분명 16도 개선 많이 됐는데',
			'후기: 1년만 늦게 살걸'
		]
	},
	{
		id: 'ipad-mini-a17',
		category: 'mobile',
		categoryLabel: '모바일',
		name: 'iPad mini (A17 Pro)',
		url: 'https://support.apple.com/ko-kr/121456',
		specs: [
			'A17 Pro 에서 GPU 하나 컷됨',
			'그래도 왠만한 게임은 다 충분히 돌림',
			'근데 용량이 발목을(128GB)',
			'후기: 다 좋은데 주사율이랑 용량이 부족하다'
		]
	},
	{
		id: 'airpods-5',
		category: 'audio',
		categoryLabel: '오디오',
		name: 'Airpods 5 (Wireless Charging Case)',
		url: 'https://support.apple.com/ko-kr/148760',
		specs: [
			'오픈형에서 이정도 노캔을',
			'애플 기기와 함께 쓰면 연동성도 최고',
			'근데 이어팟보다 딱 맞는 느낌은 덜하더라',
			'후기: 평소에 대부분을 커버하는 올라운더 이어폰'
		]
	},
	{
		id: 'earpods',
		category: 'audio',
		categoryLabel: '오디오',
		name: 'EarPods',
		url: 'https://www.apple.com/shop/product/myqy3am/a/earpods-usb-c',
		specs: [
			'유선이라 딜레이 없음',
			'내 귀에 진짜 잘 맞음',
			'근데 유선이라 걸리적 거림',
			'후기: 유선이라 딜레이 없어서 리겜할때 씀'
		]
	},
	{
		id: 'dualsense-genshin',
		category: 'gaming',
		categoryLabel: '게이밍',
		name: 'DualSense (Genshin Edition)',
		url: 'https://www.playstation.com/ko-kr/accessories/dualsense-wireless-controller/',
		specs: [
			'원신 에디션(이쁘다)',
			'개쩌는 햅틱 & 개쩌는 트리거',
			'후기: 가격은 비싼데 에디션이라 결국엔 관상용.',
			'그래도 듀얼센스라 진동이랑 트리거는 쩔더라'
		]
	}
];
