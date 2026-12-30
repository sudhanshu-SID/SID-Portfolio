import React from 'react';
import { useLocation } from 'react-router-dom';

const site = 'https://sidcreates.com';
const person = {
  '@type': 'Person',
  name: 'Sudhanshu Ranjan',
  alternateName: 'Sid',
  jobTitle: 'Full Stack Developer',
  url: site + '/',
  sameAs: [
    'https://github.com/sudhanshu-SID',
    'https://www.linkedin.com/in/ranjan-sudhanshu/',
  ],
};

export const pages = {
  '/': {
    title: 'Sudhanshu Ranjan | Full Stack Developer | Sid Creates',
    description: 'Explore Sudhanshu Ranjan’s portfolio of interactive web applications built with React, TypeScript and Node.js.',
    schema: { '@type': 'WebSite', name: 'Sid Creates', url: site + '/', author: person },
  },
  '/projects': {
    title: 'Web Development Projects | Sudhanshu Ranjan',
    description: 'Explore Tredit, a travel planner with an offline diary, Get-it-done, a task manager, and more web projects by Sudhanshu Ranjan.',
  },
  '/knowme': {
    title: 'About Sudhanshu Ranjan | Sid Creates',
    description: 'Meet Sudhanshu Ranjan, a full stack developer, and explore his travels, hiking trails and stories outside of coding.',
    schema: { '@type': 'ProfilePage', url: site + '/knowme', mainEntity: person },
  },
};

export function PageMetadata({ schemaOnly = false, headOnly = false }) {
  const path = useLocation().pathname.replace(/\/$/, '') || '/';
  const page = pages[path];
  if (!page) return <meta name="robots" content="noindex" />;

  const url = site + path;
  const schema = page.schema && (
    <script type="application/ld+json" key={path}>
      {JSON.stringify({ '@context': 'https://schema.org', ...page.schema })}
    </script>
  );
  if (schemaOnly) return schema;
  const image = site + '/hero-color.jpg';
  return (
    <>
      <title>{page.title}</title>
      <link rel="canonical" href={url} />
      <meta name="description" content={page.description} />
      <meta name="author" content={person.name} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Sid Creates" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      {!headOnly && schema}
    </>
  );
}
