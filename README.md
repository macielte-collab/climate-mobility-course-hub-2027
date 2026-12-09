# Course Hub: Exploring the labour dimensions of climate change and human mobility (2027)

Participant Course Hub for the ITCILO online course A9720023, 25 October to 3 December 2027.
Static site (HTML, CSS, JavaScript, no build step) with the tabs **Overview**, **Course requirements**, **Timetable**, **Simulation**, **Resource Persons** (hidden), **Participants** and **Feedback**.

Rolled over from the 2026 hub (`m-albertazzi/climate-mobility-course-hub`, commit caddeaf). Nothing is stored or submitted by the site: no forms, no cookies, no participant data.

Status: **draft for the 2027 edition**. Dates and course code come from the ITCILO course page. Session titles and abstracts follow the 2026 agenda, and session dates follow the 2026 pattern (Tuesdays and Thursdays, 10:00 Turin time) until the 2027 agenda is confirmed. Items still to be supplied are shown as highlighted placeholders.

## Files

```
index.html          Page structure; Overview and Course requirements text
js/data.js          Weeks, sessions, Zoom and feedback links, cohort figures
js/app.js           Navigation, rendering, calendar files (no content here)
js/scenario.js      Simulation content: Three Shores
js/sim-engine.js    Simulation scoring rules
js/simulation.js    Simulation player
css/styles.css      Styles and colour palette
assets/             Hero image, ITCILO logo, favicon, fonts
```

## Updating for 2027

In `js/data.js`:

| Setting | What to add |
|---|---|
| `config.zoomUrl` | the 2027 Zoom link (one link for all live sessions). The meeting ID is not shown as text; use a waiting room or passcode, since the hub is public |
| `config.feedbackUrl` | the 2027 eCampus Feedback activity |
| `config.datesProvisional` | set to `false` once the session dates are final (removes the "provisional date" labels) |
| `sessions[]` | date (`YYYY-MM-DD`), start and end (Turin clock times), title, abstracts and objectives |
| `people[]` | resource persons, once confirmed (the tab stays hidden until `data-rp="off"` is removed from the `<html>` tag in `index.html`) |
| `cohort` | aggregate figures only: countries, ILO regions, gender, type of institution, and the number from international organizations |
| `config.showDraftNotices` | set to `false` once everything is filled (also hides the placeholder highlighting) |

In `index.html`: the deadlines for the forums, quizzes and final assignment (marked as placeholders).

Times are Turin time. The page works out summer time (CEST) or winter time (CET) for each date: in 2027 the clocks change on 31 October, so the Week 1 sessions are in summer time. Calendar files are written in UTC and convert to each participant's own time zone.

## Privacy

- The Participants tab shows aggregate figures only. Never add names, positions, emails or photos of participants.
- Internal content notes and the 2026 resource person list are not kept in this repository.

## Simulation (Three Shores)

The course team's decision scenario: four acts, three decisions each, four indicators (Choice, Voice, Work, Capacity), set in a fictional island state built from the three group case study dossiers (Tuvalu, Barbuda, Zimbabwe). It carries the disclaimer that it is a learning tool set in a fictional scenario, and that its ratings are not official ILO positions.

- Content: `js/scenario.js`. Scoring: `js/sim-engine.js`. The Word storyboard is generated from the same scenario file.
- Open points: the scoring rule for losses (the engine scales losses by level / 50, as the storyboard's reference runs require) is to be confirmed by the course team; the content is pending technical validation.

## Publish with GitHub Pages

Settings, Pages, Deploy from a branch, `main`, folder `/ (root)`. The site then runs at
`https://macielte-collab.github.io/climate-mobility-course-hub-2027/`.

## Credits

ITCILO logo and brand: International Training Centre of the ILO. Fonts: Noto Sans, SIL Open Font License 1.1. Course illustration: Samuele Omati.
