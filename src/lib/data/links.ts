export interface SocialLink {
	id: string;
	label: string;
	href: string;
	icon: 'github' | 'discord';
}

export const SOCIAL_LINKS: SocialLink[] = [
	{
		id: 'github',
		label: 'GitHub',
		href: 'https://github.com/hajing09-dev',
		icon: 'github'
	},
	{
		id: 'discord',
		label: 'Discord',
		href: 'https://discord.com/users/809942251265851432',
		icon: 'discord'
	}
];
