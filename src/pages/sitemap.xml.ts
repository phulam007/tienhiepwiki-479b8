import { getCollection } from 'astro:content';
import guideSearchItems from '../data/phamNhanGuides.json';
import { earlyArcGuides } from '../data/phamNhanEarlyArc';
import type { APIRoute } from 'astro';

export const prerender = true;
export const GET: APIRoute = async ({ site }) => {
    const base = site ?? new URL('https://tienhiepwiki.netlify.app/');
    const characters = await getCollection('nhanVat', ({ data }) => Boolean(data.anh || data.doiChieu));
    const paths = [
        '/', '/nhan-vat/', '/bo-truyen/', '/canh-gioi/', '/thuat-ngu/',
        '/bo-truyen/pham-nhan-tu-tien/',
        ...earlyArcGuides.map(({slug}) => '/bo-truyen/pham-nhan-tu-tien/' + slug + '/'),
        ...guideSearchItems.map(({ href }) => href.split('#')[0]),
        ...characters.map(({ id }) => '/nhan-vat/' + encodeURIComponent(id) + '/')
    ];
    const entries = [...new Set(paths)].map((path) => '<url><loc>' + new URL(path, base).href + '</loc></url>').join('\n');
    return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries + '\n</urlset>\n', {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' }
    });
};
