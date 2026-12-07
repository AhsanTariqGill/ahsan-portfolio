# TODO

Open items for this site. Nothing here should contain personal identifiers.

## Publishing

- [ ] Buy a domain. Then set it in `astro.config.mjs` (`site`), in `src/data/site.ts`
      (`url`) and in `public/robots.txt` (the `Sitemap` line). Until then all three use
      `https://pending-domain.invalid`, a reserved placeholder that never resolves.
- [ ] Replace `public/ahsan-tariq-cv.pdf` with the real CV. No CV file was in the repo,
      so the link still points to the generated placeholder.
- [ ] Confirm the client is fine with the public Serva case study linking `serva.legal`.

## Optional

- [ ] Add measured numbers to the Build CM or Restaurant Resource case studies, but only
      if they can be supported. The published figures are the ones supplied for Build CM.
- [ ] Architecture diagram for a case study, if one can be shared without client internals.
- [ ] Restaurant Resource search timings, before and after, if they can be found.
- [ ] IELTS section scores, if they should be shown alongside the overall 6.5.
- [ ] Warco is hidden from lists and routes (`hidden: true` in `src/data/projects.ts`) and
      is kept only for reference.
