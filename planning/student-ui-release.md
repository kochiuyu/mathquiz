# A clearer P1–P6 learner interface

2 December 2026. [Open MathQuiz](../index.html) · [Evidence](student-ui-evidence.json)

The default homepage now shows all six years, then searchable topic cards from the existing lesson catalogue. A selected year is visibly highlighted. English and Traditional Chinese topic names can both be searched; an empty result has a clear recovery action. Pupil and language choices travel with lesson, review and practice links. Returning through the MathQuiz brand retains the current year.

Learner pages have a visible year button that opens the existing year choices, focuses the current year, and supports Escape. Shared stage controls, question navigation and lesson cards now use a clearer visual hierarchy. Adult resources remain available below the homepage topics.

Explicit P1 topic links, teacher tools, quiz building and printing routes retain their original handlers. The homepage does not write learning progress. Pupil identity remains separate from difficulty. Lesson content, assessments, models, record schemas and marking logic are unchanged.

## Checks

68 selected local browser cases verified, including an exact rerun of one navigation timeout. Six home cases cover both languages, all three pupils and all six years; 60 cases cover P1–P6 maps, teaching, guided work, practice and reviews in both languages; two cases check legacy entry routes. Tests restore isolated records and compare normal storage before/after. Six source gates verify the narrow change and unchanged inherited files.

Desktop and 360-pixel phone screens were inspected, with trusted year, search, language, topic, Escape and return actions. A 320-pixel width check confirmed no horizontal overflow. Visual inspection caught inherited button styling and a wrapping Chinese Clear label; both were corrected and inspected again. Physical printing, screen-reader listening and pupil usability have not been observed.

Public verification pending.

## Next

Try the new starting page with pupils. Observe whether they can find their year, choose a topic, switch pupil and return home without adult prompts. Use those observations to guide further changes; no claim of measured usability improvement is made.
