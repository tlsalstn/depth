import type { Handle } from '@sveltejs/kit';

import { dev } from '$app/environment';

export const handle: Handle = ({ event, resolve }) => {
	const { url } = event;

	if (dev && url.pathname === '/.well-known/appspecific/com.chrome.devtools.json') {
		return new Response(undefined, { status: 404 });
	}

	return resolve(event);
};
