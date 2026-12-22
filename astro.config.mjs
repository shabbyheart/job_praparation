// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mdx from '@astrojs/mdx';

// নতুন সপ্তাহ বা অধ্যায় যোগ করতে চাইলে src/content/docs/ ফোল্ডারে ফাইল যোগ করুন।
// প্রতিটি সপ্তাহের ফোল্ডার নিচের sidebar-এ autogenerate দিয়ে নিজে থেকেই দেখাবে।
export default defineConfig({
  site: 'https://petrobangla-prep.vercel.app',
  integrations: [
    starlight({
      title: 'Petrobangla AM (CSE/IT) Prep',
      description:
        'পেট্রোবাংলা সহকারী ব্যবস্থাপক (CSE/IT) পরীক্ষার ৬ সপ্তাহের প্রস্তুতি — বিগত প্রশ্ন বিশ্লেষণ, নোট, MCQ ও লিখিত অনুশীলন।',
      defaultLocale: 'root',
      locales: {
        root: { label: 'বাংলা', lang: 'bn' },
      },
      customCss: [
        '@fontsource/hind-siliguri/bengali-400.css',
        '@fontsource/hind-siliguri/bengali-600.css',
        '@fontsource/hind-siliguri/latin-400.css',
        '@fontsource/hind-siliguri/latin-600.css',
        './src/styles/custom.css',
      ],
      lastUpdated: true,
      sidebar: [
        {
          label: 'শুরু এখানে',
          items: [
            { label: 'হোম', link: '/' },
            { label: 'পরীক্ষার ধরন ও মানবণ্টন', slug: 'strategy/exam-pattern' },
            { label: 'বিগত প্রশ্ন বিশ্লেষণ', slug: 'strategy/past-paper-analysis' },
            { label: 'বিগত টেকনিক্যাল প্রশ্ন (সমাধানসহ)', slug: 'strategy/past-questions' },
          ],
        },
        {
          label: 'বিষয়ভিত্তিক শেখা',
          items: [
            { label: 'Computer Networking', collapsed: true, items: [{ autogenerate: { directory: 'subjects/networking' } }] },
            { label: 'Programming (C, Java, OOP)', collapsed: true, items: [{ autogenerate: { directory: 'subjects/programming' } }] },
            { label: 'Data Structure ও Algorithm', collapsed: true, items: [{ autogenerate: { directory: 'subjects/dsa' } }] },
            { label: 'Database (SQL ও তত্ত্ব)', collapsed: true, items: [{ autogenerate: { directory: 'subjects/database' } }] },
            { label: 'Operating System', collapsed: true, items: [{ autogenerate: { directory: 'subjects/os' } }] },
            { label: 'Computer Architecture', collapsed: true, items: [{ autogenerate: { directory: 'subjects/architecture' } }] },
            { label: 'Digital Logic', collapsed: true, items: [{ autogenerate: { directory: 'subjects/digital-logic' } }] },
            { label: 'Software Engineering', collapsed: true, items: [{ autogenerate: { directory: 'subjects/software-engineering' } }] },
            { label: 'Security ও Emerging Tech', collapsed: true, items: [{ autogenerate: { directory: 'subjects/security-emerging' } }] },
            { label: 'গণিত', collapsed: true, items: [{ autogenerate: { directory: 'subjects/math' } }] },
            { label: 'English', collapsed: true, items: [{ autogenerate: { directory: 'subjects/english' } }] },
            { label: 'বাংলা', collapsed: true, items: [{ autogenerate: { directory: 'subjects/bangla' } }] },
            { label: 'সাধারণ জ্ঞান', collapsed: true, items: [{ autogenerate: { directory: 'subjects/gk' } }] },
          ],
        },
        { label: 'সব বিষয় মিলিয়ে', items: [{ autogenerate: { directory: 'overall' } }] },
        { label: 'সপ্তাহ ১ — Programming + গণিত', items: [{ autogenerate: { directory: 'week-1' } }] },
        { label: 'সপ্তাহ ২ — DSA + English', items: [{ autogenerate: { directory: 'week-2' } }] },
        { label: 'সপ্তাহ ৩ — Database + বাংলা', items: [{ autogenerate: { directory: 'week-3' } }] },
        { label: 'সপ্তাহ ৪ — Networking + গণিত', items: [{ autogenerate: { directory: 'week-4' } }] },
        { label: 'সপ্তাহ ৫ — OS, DLD, Architecture', items: [{ autogenerate: { directory: 'week-5' } }] },
        { label: 'সপ্তাহ ৬ — SE, Emerging Tech + মডেল টেস্ট', items: [{ autogenerate: { directory: 'week-6' } }] },
      ],
    }),
    mdx(),
  ],
});
