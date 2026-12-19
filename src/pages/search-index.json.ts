import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import guideSearchItems from '../data/phamNhanGuides.json';
import { earlyArcGuides } from '../data/phamNhanEarlyArc';
import { siteSearchItems } from '../data/siteData';

export const prerender = true;
export const GET: APIRoute = async () => {
    const profiles = await getCollection('nhanVat', ({ data }) => Boolean(data.anh || data.doiChieu));
    const hasCustomDescription = new Set(profiles.filter(({data}) => data.moTa).map(({id}) => id));
    const items = profiles.map(({ id, data }) => ({
        label: data.ten,
        href: '/nhan-vat/' + encodeURIComponent(id) + '/',
        category: 'Nhân vật',
        description: data.moTa ?? data.boTruyen,
        aliases: [...(data.tenKhac ?? []), ...(data.tenKhacTimKiem ?? [])],
        keywords: [data.boTruyen, data.monPhai ?? '', ...(data.tags ?? []), ...(data.tenKhac ?? []), data.changTruyen ?? '']
    }));
    for (const s of siteSearchItems) {
        if (s.category === 'Nhân vật') {
            const match = items.find((entry) => entry.href.replace(/\/$/, '') === s.href.replace(/\/$/, ''));
            if (match) {
                if (!hasCustomDescription.has(decodeURIComponent(match.href.split('/')[2]))) match.description = s.description;
                match.keywords = [...new Set([...match.keywords, ...s.keywords])];
            }
        } else {
            items.push({ ...s, aliases: [], href: s.label === 'Phàm Nhân Tu Tiên' ? '/bo-truyen/pham-nhan-tu-tien/' : s.href });
        }
    }
    const earlyItems = earlyArcGuides.flatMap(guide => guide.sections.map(section => ({
        label: section.title,
        href: '/bo-truyen/pham-nhan-tu-tien/' + guide.slug + '/#' + section.id,
        category: 'Cẩm nang',
        description: section.body,
        keywords: ['Phàm Nhân Tu Tiên', 'Hàn Lập', guide.title]
    })));
    return new Response(JSON.stringify([...items, ...guideSearchItems, ...earlyItems]), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
