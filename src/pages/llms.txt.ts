import type { APIRoute } from 'astro';
import { buildLlmsTxt, PRODUCTION_SITE_ORIGIN } from '../seo/clinicSeo';
import { getPublishedPages } from '../utils/columns';

export const prerender = true;

export const GET: APIRoute = async () => {
  return new Response(buildLlmsTxt(PRODUCTION_SITE_ORIGIN, await getPublishedPages()), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
