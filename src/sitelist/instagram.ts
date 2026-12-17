import { regionId, siteId, type Site } from "../types/sitelist";

export const site: Site = {
	id: siteId('instagram'),
	title: 'Instagram',
	hosts: ['www.instagram.com'],
	paths: ['/'],
	regions: [
		{
			id: regionId('main-feed'),
			title: 'Main feed',
			type: 'hide',
			paths: 'inherit',
			selectors: ['main > :nth-child(1) > div[style]'],
			inject: {
				mode: 'overlay',
				overlayZIndex: 0,
			}
		},
		{
			id: regionId('home-stories'),
			title: 'Stories',
			type: 'remove',
			paths: 'inherit',
			selectors: ['section > main div.xw7yly9 > div.xmnaoh6']
		},
		{
			id: regionId('suggested-for-you'),
			title: 'Suggested for you',
			type: 'remove',
			paths: 'inherit',
			selectors: ['div:has(> div > a[href="/explore/people/"])']
		},
		{
            id: regionId('explore-suggestions'),
            title: 'Explore Suggestions',
            type: 'remove',
            paths: ['/explore/'],
            selectors: ['main div:has(> div > div > a[href^="/p/"])']
        },
		{
			// Matches the Reels tab (/reels/) and the per-reel URLs it switches to while
			// scrolling (/reels/<id>/). Single shared reels (/reel/<id>/) are left alone.
			// Uses 'remove' rather than 'hide' so Instagram pauses the playing reel
			// instead of continuing to play audio behind the quote (see jordwest/news-feed-eradicator#516).
			id: regionId('reels'),
			title: 'Reels',
			type: 'remove',
			paths: [{ regexp: '^/reels/' }],
			selectors: ['main > div:has(video)', 'main > div[role="toolbar"]'],
			inject: {
				mode: 'before',
			}
		}
	]
}

export default site;
