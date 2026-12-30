// site.js — site metadata for Nunjucks templates (title, description, repository URL).
import { book } from '@quadriviumpress/eleventy-tools/book.js';

export default {
  title: 'Astronomy 2e',
  tagline: 'An Open Textbook (OpenStax)',
  description:
    'Astronomy 2e is an introductory astronomy textbook by OpenStax, covering the night ' +
    'sky, the solar system, stars, galaxies, and cosmology.',
  keywords:
    'Astronomy, Astrophysics, Solar System, Stars, Galaxies, Cosmology, OpenStax',
  themeColor: '#3367D6',
  // Named in the attribution on every page.
  sourceTitle: 'Astronomy 2e',
  author: 'OpenStax',
  url: book.origin,
  // Absolute URL of the canonical deployment (origin + path prefix, no trailing
  // slash). Used for <link rel="canonical"> so every deployment (GitHub Pages,
  // Vercel) points search engines at the same copy.
  baseUrl: book.baseUrl,
  // GitHub repository URL for footer links and metadata.
  repositoryUrl: book.repositoryUrl,
};
