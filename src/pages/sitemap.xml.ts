import type { APIRoute } from 'astro';
import { buildSitemapXml, PRODUCTION_SITE_ORIGIN } from '../seo/clinicSeo';
import { getPublishedPages } from '../utils/columns';

export const prerender = true;

export const GET: APIRoute = async () => {
  return new Response(buildSitemapXml(PRODUCTION_SITE_ORIGIN, undefined, await getPublishedPages()), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
