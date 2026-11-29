# P5 letters and expressions: guided release

30 November 2026. Four bilingual lessons implement 5A1.1–2, using one unknown quantity, short pupil instructions and exact expression comparison. [Open the topic](../p5-learn.html?path=letters). This is teaching-resource coverage, not pupil mastery. P5 now has **34 lessons across six topics**, supporting **20 of 43 numbered objectives**; 23 remain planned.

## Lesson route

| Lesson | Main response | Objective |
| --- | --- | --- |
| A letter stands for a number / 字母代表數 | Interpret a letter as a count, distinguish its meaning from the object, and use a supplied value. | 5A1.1 |
| Write a quantity / 表示一個量 | Express adding, taking away and spaces remaining; keep subtraction order. | 5A1.2 |
| Read multiplication and division notation / 讀乘除的寫法 | Connect equal groups, repeated addition, compact multiplication and fractional division. | 5A1.1–2 |
| Describe a relationship / 表示數量關係 | Express total cost, sharing then adding, and a rectangle perimeter with one unknown. | 5A1.2 |

There are **8 guided tasks, 36 practice tasks and 8 sample checks**: 52 authored tasks. Easy/Normal/Difficult each contain three tasks per lesson. The three pupil slots are separate people. Checks use new prompts; repeat visits reuse them and similar operations occur in the existing bank. The [exposure audit](p5-letters-exposure.json) reports exact prompt overlaps, not unseen-exposure certification.

## Curriculum and pupil experience

Source: [EDB supplement, printed page 82 / PDF page 85](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/pmc2017_e.pdf#page=85), checked this release. [KS2 explanatory notes, printed page 32 / PDF page 38](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=38) remain the linked plan reference; fresh page extraction timed out. The supplement directly confirms both objectives, one unknown, and the multiplication/division notation requirements.

Pupils use x, n or k as defined in each question. A letter denotes a number, with the same meaning within one problem; a new problem or explicitly changed trial may use a different value. Equal bags explain multiplication; a single ribbon split into three equal pieces explains division. Optional reveal steps end with two substitution trials. Addition and multiplication are distinguished; subtraction order is explicit. Drawing labels and a text alternative identify the quantities. Rectangle sketches are labelled not to scale and use positive trial lengths.

This topic forms expressions. It does not ask pupils to solve equations, manipulate two unknowns, use powers or divide by a variable. There is no score lock. Existing [algebra activity sheets](../activities/p5-elementary-algebra.html) are linked unchanged. A notebook keeps a first expression/meaning/check record and one revision. Each lesson keeps an actual practical observation and its first observed record. Inquiry compares 3x with x + 3 and preserves the prediction before trials.

## Answer and record contracts

The existing **algebra5.js is unchanged**. Its bounded exact-rational linear parser checks algebraic equivalence; matching at only one substituted value is insufficient. It accepts such forms as 3x, 3*x, x*3 and x+x+x; division may use x/3, x÷3 or (1/3)*x. Only the named letter is allowed. Expressions are limited to 80 characters, 31 raw tokens and three bracket levels, with bounded integer tokens. Full-width text is normalized before checking and recording. Blank, malformed, equation, two-letter, nonlinear, zero-divisor and unsafe script text are rejected. Numbers supplied for count questions use whole numerals up to 10,000; the cap is an implementation choice.

Pupil answers retain the first normalized response and one separate retry. Equivalent expressions need not match a preferred spelling. Optional explanations and help stay separate from automatic correctness. There is no P5 badge aggregation change.

New saved key: `mathquiz-p5-guided-v1-letters-<slot>`. Browser tests use only `mathquiz-p5-guided-test-v1-letters-<slot>` and restore prior values. Earlier topic keys, bank records and grading files are preserved. The shared number store adds only a dispatcher branch. Stale writes/resets refuse overwrites; damaged/future/oversized records remain protected; blocked/quota storage visibly marks temporary work.

## Verification

**1,166 distinct selected browser cases verified: 583 local and 583 public.** All final letters cases passed in both languages. Original failures and exact reruns remain in the [structured evidence](p5-letters-guided-evidence.json). Counts exclude repeat runs and the pre-correction diagnostic run.

| Suite | Local cases | Public cases |
| --- | ---: | ---: |
| letters | 76 | 76 |
| quotient | 120 | 120 |
| decimalproduct | 98 | 98 |
| product | 82 | 82 |
| unlike | 92 | 92 |
| numbers | 115 | 115 |

All suites restored their owned test records. Public runs preserved all 24 non-owned keys and their values. **116 static gates passed**, plus inherited algebra/activity checks. The runtime deployment succeeded; all **46 changed public files**, **25 exact versioned asset URLs** and five selected repository readbacks matched. Final documentation publication is checked separately in the completion report. All 350 selected relative documentation links resolved. Against the 1,155-file baseline, 1,119 files are byte-identical, 36 are modified and ten are added; none are removed. Existing algebra, marking, bank and earlier topic content/store/model files are pinned unchanged. The shared number store differs only by its new dispatcher branch.

Exact page-load reruns:

- local / decimalproduct: `Answers and retries en p5-decscaledown together` — Navigation timeout; exact rerun passed.
- local / product: `Answers and retries en p5-fractionof together` — Navigation timeout; exact rerun passed.
- public / letters: `Answers and retries en p5-letternumber easy` — Navigation timeout lang=en&lesson=p5-letternumber&stage=easy; exact rerun passed.

An intermediate public run loaded cached r1 lesson HTML alongside r2 check data. The final fixture adds a release parameter to iframe URLs and asserts that the displayed check data matches the test dataset. That diagnostic run is excluded from final counts; the full current letters suite was run again.

Local and public Chinese phone views showed the ribbon in equal thirds, readable stacked fraction notation, two-value table and disabled final reveal control without horizontal overflow. Screenshot and structured details are retained with the completion artifacts.


The focused static suite checks all authored answer keys against an independent Python rational-expression evaluator and the story operations. It checks equivalent notation, wrong subtraction/division/order, a false match at one substituted value, malformed inputs, model arithmetic and record protections. Existing P5 and badge suites are retained. Inherited algebra checks also verify 96 bank answers, 576 rendered HTML variants, 24 bilingual model paragraphs and 3,009 predecessor payloads.

Release-review correction: the first sample check now asks pupils to infer what k means from k + k for two equal boxes, rather than repeating a definition question with a new object name. The changed bilingual checks are rerun on the final data version.

Pre-release corrections: added a short explanatory Chinese sentence to multiplication feedback; corrected the independent perimeter fixture to read the stated width rather than expecting its formula coefficient in the prompt; updated the inherited catalog version expectation; accepted the legitimate four-character Chinese diagram label in the browser fixture. The inherited Python subprocess needed UTF-8 mode on Windows; the test harness now supplies it locally, without changing those repository suites. These are automated checks, not independent mathematical or language reviews.

## Pending and next

Classroom trials, independent mathematics and Traditional Chinese review, screen-reader listening and physical printing remain pending. Practical observations must come from actual pupil work. Automated equivalence does not assess the quality of a pupil explanation.

**Next: P5 balance and simple equations (5A2), six planned lessons.** Complete P5 and its application review before P6; broad earlier-year revisions stay deferred. [P5 queue](p5-guided-learning-plan.md#delivery-order) · [Cross-year sequence](p4-p6-guided-sequence.md).
