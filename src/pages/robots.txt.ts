import { SITE_URL } from '../config/site';
import { publicPath } from '../i18n';

export const GET = () =>
  new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${new URL(publicPath('sitemap-index.xml'), SITE_URL).href}\n`,
  );
