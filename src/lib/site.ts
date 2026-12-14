export const SITE = {
  title: 'Fuera de contexto.',
  tagline: ['Cultura', 'Música', 'Cine', 'Pensamientos'],
  description:
    'Un archivo de canciones, películas, palabras e ideas que de alguna manera terminan significando algo.',
  footer: 'Un espacio para mirar, escuchar y pensar.',
  author: 'Miranda',
};

/** Content sections. `key` matches the `section` field in each post's frontmatter. */
export const SECTIONS = [
  { key: 'escritos', label: 'Escritos', blurb: 'Poemas, prosa y fragmentos que necesitaban salir.' },
  { key: 'musica', label: 'Música', blurb: 'Canciones, discos y lo que dejan cuando terminan.' },
  { key: 'cinemateca', label: 'Cinemateca', blurb: 'Películas que se quedan después de los créditos.' },
  { key: 'referencias', label: 'Referencias', blurb: 'Libros, fotografías y pequeñas obsesiones.' },
] as const;

export type SectionKey = (typeof SECTIONS)[number]['key'];

export const NAV = [
  { href: '/', label: 'Inicio' },
  ...SECTIONS.map((s) => ({ href: `/${s.key}/`, label: s.label })),
  { href: '/acerca-de/', label: 'Acerca de' },
];

export const sectionLabel = (key: string) => SECTIONS.find((s) => s.key === key)?.label ?? key;

export const formatDate = (d: Date) =>
  new Intl.DateTimeFormat('es-PA', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
