import React from 'react';
import { renderToString, renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import ProjectsPage from './components/ProjectsPage';
import KnowMePage from './components/KnowMePage';
import { pages, PageMetadata } from './PageMetadata';

export function render(path) {
  const head = renderToStaticMarkup(
    <StaticRouter location={path}><PageMetadata headOnly /></StaticRouter>
  );
  const body = renderToString(
    <App Router={StaticRouter} location={path} ProjectsPage={ProjectsPage} KnowMePage={KnowMePage} />
  );
  return { head, body };
}

export const paths = Object.keys(pages);
