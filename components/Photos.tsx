'use client';
import { useState } from 'react';

type PhotoProps = { name: string; alt: string; sizes?: string; className?: string; priority?: boolean };

/** Section photo: /images/<name>.webp (1600px) with an 800px version for small screens. */
export function Photo({ name, alt, sizes = '(max-width: 850px) 100vw, 560px', className, priority = false }: PhotoProps) {
  return <img className={className} src={`/images/${name}.webp`} srcSet={`/images/${name}-800.webp 800w, /images/${name}.webp 1600w`} sizes={sizes} width={1600} height={1067} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" />;
}

const alts = {
  portrait: { en: 'Suzanne smiling at a table', ar: 'سوزان تبتسم وهي جالسة إلى الطاولة' },
  together: { en: 'Suzanne with two young learners and their workbooks', ar: 'سوزان مع طفلين وكتب التمارين' },
  lesson: { en: 'Suzanne leading a playful lesson with two children', ar: 'سوزان تقدّم درسًا مرحًا لطفلين' },
  family: { en: 'Suzanne talking with a family', ar: 'سوزان تتحدث مع عائلة' },
  parent: { en: 'Suzanne talking with a parent', ar: 'سوزان تتحدث مع إحدى الأمهات' },
  listening: { en: 'Suzanne and two children learning with headphones', ar: 'سوزان وطفلان يتعلمون باستخدام سماعات الرأس' },
  laptop: { en: 'Suzanne working on a laptop', ar: 'سوزان تعمل على الحاسوب المحمول' },
};
// The first eight show by default; the button reveals the rest.
const gallery: [string, keyof typeof alts][] = [
  ['11', 'together'], ['14', 'lesson'], ['27', 'listening'], ['10', 'family'],
  ['04', 'lesson'], ['20', 'together'], ['33', 'parent'], ['02', 'portrait'],
  ['28', 'together'], ['01', 'lesson'], ['05', 'family'], ['12', 'laptop'],
  ['13', 'together'], ['31', 'lesson'], ['09', 'listening'], ['15', 'portrait'],
  ['03', 'together'], ['24', 'lesson'], ['06', 'family'], ['21', 'laptop'],
  ['30', 'together'], ['07', 'parent'], ['22', 'portrait'], ['29', 'parent'],
  ['34', 'laptop'], ['16', 'portrait'],
];
const initialCount = 8;

export function PhotoGallery({ arabic }: { arabic: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const lang = arabic ? 'ar' : 'en';
  return <section id="gallery" className="gallery section-space"><div className="shell">
    <div className="lesson-copy"><p className="eyebrow">{arabic ? 'معرض الصور' : 'Photo gallery'}</p><h2 className="heading section-title">{arabic ? 'لحظات من التعلّم معًا' : 'Moments of learning together'}</h2></div>
    <ul className="gallery-grid" id="gallery-photos">{gallery.slice(0, expanded ? gallery.length : initialCount).map(([id, kind]) => <li key={id}><img src={`/images/gallery/photo-${id}.webp`} width={800} height={533} alt={alts[kind][lang]} loading="lazy" decoding="async" /></li>)}</ul>
    <button type="button" className="btn btn-primary gallery-toggle" aria-expanded={expanded} aria-controls="gallery-photos" onClick={() => setExpanded(!expanded)}>{expanded ? (arabic ? 'عرض صور أقل' : 'Show fewer photos') : (arabic ? 'عرض كل الصور' : 'Show all photos')}</button>
  </div></section>;
}
