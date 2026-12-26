---
# Example draft without images. Shows that a draft can skip the cover; a published case study can't.
# This draft only renders in `npm run dev` (at /work/example); it is never built for production.
# Replace every TODO or delete this file. TODO: check NDA before publishing any work project.
draft: true

title: 'TODO: Project title'
description: 'TODO: What it was, in one line.'
type: concept # client | concept | side-project
role: 'TODO: Your role'
timeline: 'TODO: Duration and year'
tools: ['TODO: Tool']
result: 'TODO: Result in 1-2 lines. No invented metrics: if there are no numbers, say what you learned or would test next.'
order: 2 # position on the home page, lowest first
# TODO: add a cover image next to this file before removing `draft: true`:
# cover:
#   src: ./example/cover.png
#   alt: 'TODO: Describe what the image shows'

problem: |
  TODO: The problem, who had it and why it mattered.

decisions:
  - title: 'TODO: Decision 1'
    decision: |
      TODO: What you decided and the options you considered.
    tradeoff: |
      TODO: What you gave up, or the risk you accepted.
  - title: 'TODO: Decision 2'
    decision: |
      TODO: What you decided and the options you considered.
    tradeoff: |
      TODO: What you gave up, or the risk you accepted.

outcome: |
  TODO: What happened, or what you learned and would test next.
---

TODO: Final design: the main flow and key screens, each with a short caption.
