---
# TEMPLATE: copy this file to `src/content/work/<slug>.md`, fill it in and remove `draft: true`.
# This draft only renders in `npm run dev` (at /work/example-case-study); it is never built for production.
# A cover is required once `draft: true` is removed.
draft: true

title: 'TODO: Project title'
description: 'TODO: One line on what the project is, for example "Redesigning onboarding for a B2B invoicing app."'
type: concept # client | concept | side-project
role: 'TODO: Your role, e.g. Product designer (solo)'
timeline: 'TODO: e.g. 6 weeks, 2025'
team: 'TODO: Optional, e.g. 1 PM, 2 engineers'
tools: ['Figma', 'TODO']
order: 1 # position on the home page, lowest first
result: 'TODO: The result in one or two lines. Use real numbers only; if there are none, say what shipped or what you learned.'
cover:
  src: ./example-case-study/cover.png
  alt: 'TODO: Describe what the cover image shows'

problem: |
  TODO: In two to four sentences, describe who had the problem, what was going wrong for them and why it mattered to the business. Keep it concrete: name the moment in the product where people got stuck.

  TODO: Then say how you knew. Mention the evidence you had, such as support tickets, interviews, analytics or a usability test, and what constraints shaped the work (deadline, tech, team size).

decisions:
  - title: 'TODO: First key decision, stated as what you chose'
    decision: |
      TODO: Explain what you chose and why. Mention the options you compared and the reason this one fit the problem and the constraints better than the others.
    tradeoff: |
      TODO: Say what you gave up or which risk you accepted, for example extra engineering effort, a less flexible layout or a step that some users will find slower.
    image:
      src: ./example-case-study/decision-1.png
      alt: 'TODO: Describe the before and after'
      caption: 'TODO: Optional caption, e.g. "Before (left) and after (right)."'
  - title: 'TODO: Second key decision'
    decision: |
      TODO: Same format. One or two short paragraphs are enough; reviewers skim, so lead with the decision itself.
    tradeoff: |
      TODO: The cost of this choice, and how you would check whether it was the right call.

outcome: |
  TODO: What happened after launch or handoff. Use real metrics only. If there are no numbers, describe what shipped, the feedback you got and what you learned.

  TODO: Close with what you would test or change next.
---

TODO: Introduce the final design in two or three sentences: the main flow, and how it answers the problem above. Then walk through the key screens, each with a short caption.

![TODO: Describe the overview screen](./example-case-study/final-overview.png)

TODO: Explain one important detail of the design, such as an interaction, an empty state or an edge case you handled.

![TODO: Describe the detail screen](./example-case-study/final-detail.png)
