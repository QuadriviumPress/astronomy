// Expected contents of the built site. The checks live in eleventy-tools.
import { verifyCnxml } from '@quadriviumpress/eleventy-tools/cnxml.js';

verifyCnxml({
  // Content pages in each volume.
  volumes: {
    'astronomy-2e': 199,
  },
  // Pages repeated in a later volume, which name the first copy as canonical.
  canonicals: 0,
  // Pages with a learning objectives box.
  abstracts: 0,
  spotChecks: [
    {
      page: 'astronomy-2e/1-introduction',
      name: 'chapter 1 opens with splash Figure 1.1',
      ok: html => html.includes('class="splash"') && html.includes('Figure 1.1'),
    },
    {
      page: 'astronomy-2e/1-4-numbers-in-astronomy',
      name: 'Example 1.1 in 1-4-numbers-in-astronomy',
      ok: html => html.includes('data-label="Example 1.1"'),
    },
  ],
});
