# From worked examples to independent practice

13 December 2026 · P1–P6 · English and Traditional Chinese

## Try the updated lessons

- [P2 subtraction across zero](https://kochiuyu.github.io/mathquiz/p2-learn.html?path=change&lesson=p2-subzeros&stage=easy&lang=en) shows how 500 becomes 4 hundreds, 9 tens and 10 ones. Step forward and back, or show all the steps. The next calculation is 300 − 126. Mistakes in this and the other three-digit subtraction lesson get a prompt about the first column to check.
- [P2 change](https://kochiuyu.github.io/mathquiz/p2-learn.html?path=change&lesson=p2-moneychange&stage=easy&lang=zh) counts up from $3.80 to $4 and then to $10.
- [P1 counting](https://kochiuyu.github.io/mathquiz/learn.html?path=numberstart&lesson=countsteps&stage=practice&level=easy&lang=en) demonstrates a different sequence from the practice item. The instructions match the Next question and Check all answers buttons.
- [P4 directions](https://kochiuyu.github.io/mathquiz/p4-learn.html?path=directions&lesson=p4-turnthemap&stage=difficult&lang=en) uses a separate map for the demonstration.

## Coverage and saved work

- 31 P2 examples now show the reasoning behind number and multi-part answers. This includes time, calendars, division, money, place value and subtraction.
- 33 separate examples address 35 exact matches with independent practice items in P1, P2 and P4. The check compared complete question data excluding the question ID. Related questions can still use the same method. Try together deliberately rehearses the guided item.
- Try it moves to the current question. See example reopens the demonstration. These controls do not mark an answer.
- Continue remembers the question within each lesson and difficulty on this browser. The new positions start with visits after this update. They use the same shared-buddy behaviour as the existing lesson bookmarks. An obsolete position falls back to an unfinished question when possible. Storage restrictions can prevent a position from surviving a reload.
- Question banks, stored answers, marking rules, badges, star totals and outfit unlock rules are unchanged. Topic checks stay separate.

## Local checks

The checks covered 468 lessons, 89 topics and 5,148 guided and independent items. Of these items, 4,212 are independent practice questions. The position test covered 1,872 lesson and stage combinations. The full browser run passed 569 cases, including 64 changed lessons at a narrow width in Chinese, six native answer-saving checks and six return journeys. Normal records were unchanged and test records were restored in the isolated run. An earlier concurrent local test wrote its own answers during the storage comparison, so the full check was repeated on its own.

For repeatable checks, run `node tests/pupil-flow-static.cjs`, `node tests/question-support-static.cjs` and `node tests/pupil-navigation-static.cjs`. Serve the repository locally and open `tests/question-support.html?scope=all` in an isolated browser without other MathQuiz activity. Wait for the case count and inspect `questionSupportResult` for failures and both storage checks.

## Next pupil trial

Ask a P1 pupil to finish a short set without pointing to the buttons. Ask a P2 pupil where the 9 tens came from and let them try 300 − 126. Leave the lesson on question 2, return home and try Continue. Record where a child needed help. Independent language and accessibility review, physical phone and print checks, and pupil trials are still pending.
