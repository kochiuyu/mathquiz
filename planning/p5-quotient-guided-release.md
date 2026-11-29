# P5 fraction division and mixed applications — guided release

29 November 2026. Seven English/Traditional Chinese lessons for **5N5.1–4**, with **14 guided tasks, 63 practice tasks and 14 sample checks**. P5 now has 30 lessons across five topics, supporting 18 of 43 objectives. The other 25 remain planned. Published and verified: 1,014 selected local/public browser cases, 100 static gates and the inherited practical-sheet suite.

[Open lessons](../p5-learn.html?path=quotient) · [P5 plan](p5-guided-learning-plan.md#delivery-order) · [Evidence](p5-quotient-guided-evidence.json) · [Exposure screening](p5-quotient-exposure.json) · [Existing practical sheets](../activities/p5-fractions-v.html)

## Teaching sequence

| Lesson | Objective | Teaching and response |
| --- | --- | --- |
| Fractions as division and comparison | 5N5.1 | Equal sharing; compare named counter sets, including a result greater than one; distinguish comparison with blue from fraction of all counters. |
| Share a fraction | 5N5.2 | Divide a fractional amount among whole-number groups while retaining the original whole. |
| Count fractional groups | 5N5.2 | Count common-sized units; distinguish complete groups, remaining amount and fractional group count. |
| Why the reciprocal works | 5N5.2 | Scale both amounts until the divisor is 1; connect equal-unit counting, multiplying by the divisor’s reciprocal and multiplication checks. |
| Divide three quantities | 5N5.2 | Left-to-right division, paired bracket examples, zero dividend and one mixed-number operand. |
| Mix three quantities | 5N5.3 | Three quantities, conventional precedence and contrasting bracketed expressions. |
| Leftovers and unit prices | 5N5.4 | Estimate, find maximal whole pieces and physical leftover; derive one-unit price before another total. |

The models reveal one step at a time. The final control is disabled and says all steps are shown. Diagram labels describe the whole, cell size and reference amount. Hatching or labels supplement colour; counter sets use R/B labels. Fraction strips use equal cells. Every reciprocal example has a nonzero divisor. The zero-divisor note distinguishes an impossible positive quotient equation from the non-unique 0 ÷ 0 case.

## Scope and sources

[EDB explanatory notes, printed 30–31 / PDF 36–37](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=36) and [curriculum supplement, printed 79–81 / PDF 82–84](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/pmc2017_e.pdf#page=82) were checked for this release. [Existing unit audit](p5-fractions-v.md) retains earlier resource evidence.

Division uses at most three quantities; mixed work uses three. Three-fraction division/multiplication-division has at most one mixed-number operand. Small denominators are an authoring choice, not a new curriculum ceiling. Tasks include whole operands, zero dividend, divisor 1, proper/improper/mixed results and constant unit prices. Ratio-colon notation, inverse-original-quantity problems, fractional relative difference and fractional increase/decrease are excluded. No decimal division is introduced.

For 5 m cut into 3/4 m pieces, the model gives six complete pieces and 1/2 m left; it does not confuse the fractional quotient with a length. Other examples cover exact fit and insufficient material. Notebook prices are explicit mathematical examples with a fixed price per item.

## Learner wording and saved work

Short bilingual instructions, optional hints and separate adult notes follow the pupil wording feedback. Required comparison explanations and story calculation/unit fields remain visible. Explanations are recorded for discussion, not automatically graded. Estimates and reasons are saved before the exact-answer field opens. First answers and one retry, first written steps and one revision, first practical observation and later observations, and original inquiry predictions and later findings remain separate.

The new topic uses `mathquiz-p5-guided-v1-quotient-<pupil>`; automated tests use isolated test keys and restore them. Three pupil profiles remain distinct from Easy/Normal/Difficult. Earlier topic data, separate fraction/decimal stores, bank questions and marking rules are unchanged. The shared number-store file adds only the new dispatcher branch; its record logic is unchanged, with no migration. Stale writes and stale resets are refused. Damaged, future-version and oversized records stay protected until explicit reset. Blocked/quota storage shows temporary-work status. P5 badge aggregation remains deferred.

Reduced equivalent improper or mixed answers are accepted. Equivalent unreduced answers receive reduction feedback. Full-width digits/slashes are accepted; negatives, decimal entries, expressions, zero denominators and malformed mixed numbers are rejected. The answer parser’s input caps are interface safeguards, not curriculum limits. Complete-piece tasks explicitly require whole-number syntax.

## Verified release

**1,014 distinct selected local/public cases verified (507 per environment)**, with four public page-load timeouts and their successful exact reruns retained in the evidence. Four local wording/input-limit rechecks are additional repeats and excluded from the total. All 100 static gates and the inherited practical-sheet suite passed.

| Browser suite | Local selected cases | Public selected cases |
| --- | ---: | ---: |
| quotient | 120 | 120 |
| decimalproduct | 98 | 98 |
| product | 82 | 82 |
| unlike | 92 | 92 |
| numbers | 115 | 115 |

[Runtime commit](https://github.com/kochiuyu/mathquiz/commit/aaad02713cf655d778a2066bd1cab7393cc79ac1) · [Successful deployment](https://github.com/kochiuyu/mathquiz/actions/runs/46280434852). All 43 changed public files and 21 exact versioned asset URLs matched local source; five runtime repository readbacks also matched. All 341 selected relative documentation links resolved. Of 1,145 inherited files, 1,112 remain byte-identical, 33 are modified and 10 are added; none are removed. All earlier topic data/store payloads named in the preservation record remain unchanged.

Live phone checks inspected the sharing diagram, reciprocal reasoning and contrasting bracket results. The browser suites restored their owned test keys and retained all non-owned key sets and values. Final documentation publication and cleanup are recorded in the completion artifact.

## Verification and limitations

The new static suite reconstructs authored expressions with a separate operator-stack rational parser, checks physical leftovers by repeated subtraction, checks unit prices by cross-products, verifies model calculations and runs 9,984 independently constructed nonzero-divisor pairs. Mutation traps cover reversed reciprocals, associative division, lost brackets and incorrect precedence. Selected earlier suites exercise all four earlier P5 topics and shared navigation. Browser tests cover both languages, every level, sample checks, actual form handlers, model examples, 320/768-pixel layouts, saved-work isolation, stale writes/resets, protected records and blocked storage.

The storage comparator in the three inherited fraction/decimal suites now checks identical key sets and exact per-key values, independent of browser enumeration order, matching the existing number suite. No pupil storage code changed for those topics. The final public number suite observed a changed key enumeration order while all 24 non-owned keys and exact values stayed unchanged. The first static symbol test incorrectly required × or ÷ in comparison-only feedback; it was scoped to calculation feedback. The inherited catalog cache assertion was updated for the new catalog version. The test-file integration initially stopped on the decimal suite’s different diagnostic label and was completed. The inherited activity suite’s `python3` command was mapped to the installed Python executable in a local launcher; its repository source is unchanged.

Browser counts and exact reruns are recorded in the linked evidence; final documentation readbacks are in the completion artifact. Exposure screening compares the 14 checks with 77 lesson tasks, 1,908 bank tasks and model/activity examples. A substring match inside a larger fraction was diagnosed and the screening now respects numeric token boundaries. This is not proof that an individual pupil has never encountered a similar problem.

Classroom trials, independent mathematics/Traditional Chinese review, screen-reader listening and physical printing remain pending. Digital answers and saved notes cannot establish observed practical achievement or P5 mastery.

**Next: letters and expressions (5A1), four planned lessons**, then simple equations. Complete P5 and its application review before P6; further broad P1–P3 revisions remain deferred.
