# P4 coverage, inquiry and readiness review

29 November 2026 · baseline `ad4d638b6b4ba8df06a4cc4d96eb685e5ef63e0e`. [Evidence and repeat pairs](p4-coverage-evidence.json) · [Reproducible source audit](../tests/p4-coverage-audit.cjs) · [P4 learning plan](p4-guided-learning-plan.md).

**Implementation update, 29 November 2026:** the [separate application review is now available](../p4-review.html); [release and verification](p4-review-release.md). The audit and original contract below retain their review-date scope. Next implementation: P5 large numbers and estimation.

## Decision

All **53 numbered objectives in 14 content units**, plus integrated **4F1 inquiry**, have teaching resources. The guided site contains **15 routes, 93 lessons, 837 practice tasks, 186 guided examples and 188 topic-check items**. Fractions uses two routes. Division has sixteen checks despite seven lessons; the totals are counted from source rather than inferred from a fixed ratio.

No missing whole-topic teaching release was identified. There are already **15 topic investigations and two paper investigations**. A separate inquiry course is not needed before application review. These are opportunities, not observed pupil performance or delivered teaching hours.

**Thirty-two of 188 topic checks exactly repeat earlier guided/practice tasks:** eight in area, eight in rhombuses/shape families, seven in cutting/forming and nine in directions. Their entire payloads match after identifiers are removed; this is stronger than merely similar wording. Preserve existing first attempts and feedback. Topic scores cannot be treated as unseen application evidence.

**Next unfinished step: build the separate P4 application review specified below—18 fresh screen tasks, nine practical stations and inquiry evidence—before implementing P5.** This release completes the coverage/readiness audit and the application-review contract; it does not yet create that learner review page. No pass score, badge or year-access lock is proposed.

The only learner-facing change here corrects the adult note on P4 topic checks: some questions also appear in lessons. All lesson/question data, models, scoring and saved-record code remain unchanged. The README, delivery queue and cross-year handoff now point to the separate application review.

## Sources and method

Fetched and read the official [EDB KS2 explanatory notes, PDF 7–29 / printed 1–23](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=7), including continuation pages and the integrated inquiry explanation. The retained PDF hash is recorded in the evidence. This is a check of that source, not a claim of a new curriculum revision. The [P4 plan](p4-guided-learning-plan.md) links the supplement and individual unit audits.

Read the teaching/practical prompts and inquiry introductions in every current P4 data module. Question objective tags locate lessons; the content judgement follows the actual prompts and official scope, not tags alone. The table is a teaching-resource map, not an attainment map. No pupil records were inspected. This is not an independent translation review or a new numerical audit of all questions.

The audit compares checks with every guided/practice item across all P4 routes. It tests full payload identity, then visible/response identity using the exact question-diagram functions in both languages. It also repeats comparison after removing only enumerated introductory labels and normalising spacing. Renderer-path assertions and synthetic chart probes prevent different diagrams from being silently treated as equal. Details and limits are below.

## Learning sequence

Keep open branches. Multiplication and division support mixed work and unitary problems. Multiples/factors support both common-number methods and fraction reduction; the meaning of fractions beyond one can begin before those algorithms. Decimal meaning precedes decimal calculations. Perimeter starts from boundaries; area starts from surfaces, covering and equal units, then the two are compared explicitly. P3 shape properties support both rhombuses and cut/build work. Eight directions build on P2 reference directions and actual compass use. P3 bars lead to larger frequencies and pupil-made charts.

Links express useful prior experience, not compulsory completion gates. A learner can revisit a model or attempt another branch without earning a total score first.

## Objective coverage and evidence still needed

Every row has bilingual teaching and a practical prompt. **Pupil application is unobserved for every row in this review.** P1–P9 below are practical-station identifiers, not school grades.

### 4N1 · Multiplication by two digits

[Official notes, PDF 7](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=7) · [Unit audit](p4-multiplication-ii.md) · [Activity sheets](../activities/p4-multiplication-ii.html). Useful first: P3 equal groups, place value and one-digit multiplication.

Required fresh evidence: P1: build partial products, write new columns with carries/zeros, explain a helpful three-factor grouping and an estimate.

| Objective | Scope paraphrase | Teaching and practical prompt |
| --- | --- | --- |
| 4N1.1 | Build and explain two-digit multiplication, then extend to a three-digit factor. | [Multiply by tens](../p4-learn.html?path=multiply&lesson=p4-tensproduct&stage=learn); [Split and multiply](../p4-learn.html?path=multiply&lesson=p4-splitproduct&stage=learn); [Carry carefully](../p4-learn.html?path=multiply&lesson=p4-carryproduct&stage=learn); [Multiply a larger number](../p4-learn.html?path=multiply&lesson=p4-threeproduct&stage=learn) |
| 4N1.2 | Choose a useful factor order and grouping; keep every factor. | [Choose a useful pair](../p4-learn.html?path=multiply&lesson=p4-groupfactors&stage=learn) |
| 4N1.3 | Model a multiplication situation, calculate and check its size. | [Solve and check](../p4-learn.html?path=multiply&lesson=p4-productstories&stage=learn) |

### 4N2 · Division by two digits

[Official notes, PDF 9](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=9) · [Unit audit](p4-division-ii.md) · [Activity sheets](../activities/p4-division-ii.html). Useful first: P3 sharing/remainders and P4 multiplication checks.

Required fresh evidence: P1: write trial digits and columns, test divisibility, explain a zero quotient digit and two different remainder decisions.

| Objective | Scope paraphrase | Teaching and practical prompt |
| --- | --- | --- |
| 4N2.1 | Explain two- or three-digit division by a two-digit divisor in columns. | [Choose a trial digit](../p4-learn.html?path=division&lesson=p4-trialquotient&stage=learn); [Divide in columns](../p4-learn.html?path=division&lesson=p4-dividecolumns&stage=learn); [Keep zeros and leftovers](../p4-learn.html?path=division&lesson=p4-quotientzero&stage=learn) |
| 4N2.2 | Connect exact division to tests for 2, 3, 5 and 10, including odd/even. | [Divide exactly by 2, 5 or 10](../p4-learn.html?path=division&lesson=p4-tests2510&stage=learn); [Divide exactly by 3](../p4-learn.html?path=division&lesson=p4-testthree&stage=learn) |
| 4N2.3 | Interpret a quotient and remainder in a real situation. | [Full packs and leftovers](../p4-learn.html?path=division&lesson=p4-fullpacks&stage=learn); [Enough for everyone](../p4-learn.html?path=division&lesson=p4-capacitydivision&stage=learn) |

### 4N3 · Multiples and factors

[Official notes, PDF 11](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=11) · [Unit audit](p4-multiples-factors.md) · [Activity sheets](../activities/p4-multiples-factors.html). Useful first: Multiplication, exact division and systematic lists.

Required fresh evidence: P2: arrange every factor rectangle, explain the reverse factor/multiple relation, classify 1 and create a sieve to 100.

| Objective | Scope paraphrase | Teaching and practical prompt |
| --- | --- | --- |
| 4N3.1 | Generate positive multiples and explain the step. | [Make multiples](../p4-learn.html?path=factors&lesson=p4-positivemultiples&stage=learn) |
| 4N3.2 | Find every factor systematically, including square pairs. | [Find factor pairs](../p4-learn.html?path=factors&lesson=p4-factorpairs&stage=learn); [Find every factor](../p4-learn.html?path=factors&lesson=p4-allfactors&stage=learn) |
| 4N3.3 | Describe the same fact as factor, multiple and exact division. | [Factors and multiples](../p4-learn.html?path=factors&lesson=p4-factorrelations&stage=learn) |
| 4N3.4 | Classify primes and composites; explain why 1 is neither. | [Prime, composite or neither](../p4-learn.html?path=factors&lesson=p4-primecomposite&stage=learn); [Make a sieve to 100](../p4-learn.html?path=factors&lesson=p4-sievehundred&stage=learn) |

### 4N4 · Common multiples and factors

[Official notes, PDF 13](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=13) · [Unit audit](p4-common-multiples-factors.md) · [Activity sheets](../activities/p4-common-multiples-factors.html). Useful first: P4 factors and multiples; preserve original lists.

Required fresh evidence: P2: choose common-factor or common-multiple reasoning, use both listing and short division, include equal/multiple/coprime pairs.

| Objective | Scope paraphrase | Teaching and practical prompt |
| --- | --- | --- |
| 4N4.1 | Build common-multiple and common-factor lists for two numbers. | [Find common multiples](../p4-learn.html?path=common&lesson=p4-commonmultiples&stage=learn); [Find common factors](../p4-learn.html?path=common&lesson=p4-commonfactors&stage=learn) |
| 4N4.2 | Distinguish common values from the L.C.M. and H.C.F. | [Choose and compare](../p4-learn.html?path=common&lesson=p4-comparecommon&stage=learn) |
| 4N4.3 | Find both extrema using original lists. | [List to find the L.C.M.](../p4-learn.html?path=common&lesson=p4-listlcm&stage=learn); [List to find the H.C.F.](../p4-learn.html?path=common&lesson=p4-listhcf&stage=learn) |
| 4N4.4 | Find both extrema using a pupil-written short-division ladder. | [Use short division](../p4-learn.html?path=common&lesson=p4-shortdivision&stage=learn) |

### 4N5 · Mixed calculations and unitary problems

[Official notes, PDF14](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=14) · [Unit audit](p4-four-operations-ii.md) · [Activity sheets](../activities/p4-four-operations-ii.html). Useful first: P3 brackets; P4 multiplication/division.

Required fresh evidence: P1: choose operations without a heading, explain each intermediate quantity, show a constant-price unitary method and keep an estimate.

| Objective | Scope paraphrase | Teaching and practical prompt |
| --- | --- | --- |
| 4N5.1 | Use a split or joined product to explain a faster calculation. | [Split or join a product](../p4-learn.html?path=mixed&lesson=p4-splitjoinproducts&stage=learn) |
| 4N5.2 | Combine division with addition, subtraction or multiplication in up to four numbers. | [Combine with division](../p4-learn.html?path=mixed&lesson=p4-divisionmix&stage=learn) |
| 4N5.3 | Use conventional order with up to five numbers and unnested brackets. | [Follow equal-priority steps](../p4-learn.html?path=mixed&lesson=p4-equalpriority&stage=learn); [Use brackets and five numbers](../p4-learn.html?path=mixed&lesson=p4-fivenumbers&stage=learn) |
| 4N5.4 | Solve linked problems, including finding one unit before another quantity. | [Find one first](../p4-learn.html?path=mixed&lesson=p4-findonefirst&stage=learn); [Solve in parts](../p4-learn.html?path=mixed&lesson=p4-linkedproblems&stage=learn) |

### 4N6 · Fractions beyond one and calculations

[Official notes, PDF 16](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=16) · [Unit audit](p4-fractions-ii.md) · [Activity sheets](../activities/p4-fractions-ii.html). Useful first: P3 equal wholes/fraction meaning; common factors support reduction.

Required fresh evidence: P3: construct equal-whole models, regroup beyond one, expand/reduce, compare and justify common-denominator calculations.

| Objective | Scope paraphrase | Teaching and practical prompt |
| --- | --- | --- |
| 4N6.1 | Distinguish proper, improper and mixed written forms using equal wholes. | [Fractions and mixed numbers](../p4-learn.html?path=fractions&lesson=p4-fractionforms&stage=learn) |
| 4N6.2 | Regroup improper fractions into mixed or whole numbers and back. | [Group parts into wholes](../p4-learn.html?path=fractions&lesson=p4-fractionregroup&stage=learn); [Write an improper fraction](../p4-learn.html?path=fractions&lesson=p4-fractionimproper&stage=learn) |
| 4N6.3 | Explain expansion and reduction with unchanged amounts, including lowest terms. | [Split into smaller parts](../p4-learn.html?path=fractions&lesson=p4-fractionexpand&stage=learn); [Reduce to lowest terms](../p4-learn.html?path=fractions&lesson=p4-fractionreduce&stage=learn) |
| 4N6.4 | Compare same-denominator fractions, mixed numbers and whole numbers. | [Compare equal-sized parts](../p4-learn.html?path=fractions&lesson=p4-fractioncompare&stage=learn) |
| 4N6.5 | Add or subtract at most three same-denominator fractions, including whole quantities. | [Add equal-sized parts](../p4-learn.html?path=fractionops&lesson=p4-addlikeparts&stage=learn); [Subtract equal-sized parts](../p4-learn.html?path=fractionops&lesson=p4-subtractlikeparts&stage=learn); [Regroup a whole](../p4-learn.html?path=fractionops&lesson=p4-regroupwholeparts&stage=learn) |
| 4N6.6 | Mix addition and subtraction of three same-denominator fractional/whole quantities. | [Add and subtract in order](../p4-learn.html?path=fractionops&lesson=p4-mixfractionsteps&stage=learn) |
| 4N6.7 | Represent a fraction story and interpret a reduced result. | [Solve one-step fraction stories](../p4-learn.html?path=fractionops&lesson=p4-fractiononestory&stage=learn); [Solve two-step fraction stories](../p4-learn.html?path=fractionops&lesson=p4-fractiontwostory&stage=learn) |

### 4N7 · Decimal meaning

[Official notes, PDF 18](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=18) · [Unit audit](p4-decimals-i.md) · [Activity sheets](../activities/p4-decimals-i.html). Useful first: Fractions, place value and familiar measurement units.

Required fresh evidence: P4: read unseen decimal cards aloud, distinguish digit/value/places, compare to fractions and record an actual daily measurement.

| Objective | Scope paraphrase | Teaching and practical prompt |
| --- | --- | --- |
| 4N7.1 | Link decimal notation to fractional amounts and read the decimal digits. | [Meet tenths](../p4-learn.html?path=decimals&lesson=p4-tenths&stage=learn); [Meet hundredths](../p4-learn.html?path=decimals&lesson=p4-hundredths&stage=learn) |
| 4N7.2 | Build the four decimal places and distinguish digit, value and written precision. | [Read four decimal places](../p4-learn.html?path=decimals&lesson=p4-fourdecimalplaces&stage=learn); [Keep the zeros in place](../p4-learn.html?path=decimals&lesson=p4-decimalzeros&stage=learn) |
| 4N7.3 | Compare decimals with whole numbers and suitable fractions. | [Compare decimal amounts](../p4-learn.html?path=decimals&lesson=p4-comparedecimals&stage=learn) |
| 4N7.4 | Read daily decimal quantities and perform simple unit conversions. | [Use decimals every day](../p4-learn.html?path=decimals&lesson=p4-dailydecimals&stage=learn) |

### 4N8 · Decimal addition and subtraction

[Official notes, PDF 20](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=20) · [Unit audit](p4-decimals-ii.md) · [Activity sheets](../activities/p4-decimals-ii.html). Useful first: Decimal meaning and whole-number exchanges.

Required fresh evidence: P4: retain an estimate, write aligned columns and explain carrying/borrowing and operation choices.

| Objective | Scope paraphrase | Teaching and practical prompt |
| --- | --- | --- |
| 4N8.1 | Add or subtract up to three quantities with whole numbers and decimals. | [Line up decimals](../p4-learn.html?path=decimalops&lesson=p4-aligndecimals&stage=learn); [Add and exchange](../p4-learn.html?path=decimalops&lesson=p4-adddecimals&stage=learn); [Subtract and exchange](../p4-learn.html?path=decimalops&lesson=p4-subtractdecimals&stage=learn); [Add three amounts](../p4-learn.html?path=decimalops&lesson=p4-groupdecimaladd&stage=learn); [Follow the two steps](../p4-learn.html?path=decimalops&lesson=p4-mixeddecimalsteps&stage=learn) |
| 4N8.2 | Mix addition and subtraction of three quantities in order. | [Follow the two steps](../p4-learn.html?path=decimalops&lesson=p4-mixeddecimalsteps&stage=learn) |
| 4N8.3 | Choose and explain calculations in money and measurement situations. | [Choose, estimate and solve](../p4-learn.html?path=decimalops&lesson=p4-decimalstories&stage=learn) |

### 4M1 · Perimeter

[Official notes, PDF 21](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=21) · [Unit audit](p4-perimeter-i.md) · [Activity sheets](../activities/p4-perimeter-i.html). Useful first: Length units and square/rectangle properties.

Required fresh evidence: P5: trace and measure new regular/irregular simple boundaries, estimate after reference experience, explain the shared edge in a joined shape.

| Objective | Scope paraphrase | Teaching and practical prompt |
| --- | --- | --- |
| 4M1.1 | Trace the complete boundary and distinguish it from the inside. | [Trace the whole boundary](../p4-learn.html?path=perimeter&lesson=p4-traceboundary&stage=learn) |
| 4M1.2 | Measure and compare regular and irregular simple outlines. | [Measure and compare](../p4-learn.html?path=perimeter&lesson=p4-measureboundary&stage=learn) |
| 4M1.3 | Derive and use square/rectangle perimeter rules, including joined shapes. | [Find a square’s perimeter](../p4-learn.html?path=perimeter&lesson=p4-squareboundary&stage=learn); [Find a rectangle’s perimeter](../p4-learn.html?path=perimeter&lesson=p4-rectangleboundary&stage=learn); [Trace joined shapes](../p4-learn.html?path=perimeter&lesson=p4-joinedboundary&stage=learn); [Solve perimeter stories](../p4-learn.html?path=perimeter&lesson=p4-boundaryproblems&stage=learn) |

### 4M2 · Area

[Official notes, PDF23](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=23) · [Unit audit](p4-area-i.md) · [Activity sheets](../activities/p4-area-i.html). Useful first: Equal units, arrays and length; distinguish boundary from surface.

Required fresh evidence: P6: compare by sight and overlay, tile without gaps, compare through a third shape, make standard-square references, measure/estimate and derive rectangle rules.

| Objective | Scope paraphrase | Teaching and practical prompt |
| --- | --- | --- |
| 4M2.1 | Identify the surface being measured. | [See the covered surface](../p4-learn.html?path=area&lesson=p4-coversurface&stage=learn) |
| 4M2.2 | Predict clear differences in covered area. | [See the covered surface](../p4-learn.html?path=area&lesson=p4-coversurface&stage=learn) |
| 4M2.3 | Use complete overlay to compare directly. | [Compare by overlapping](../p4-learn.html?path=area&lesson=p4-overlapareas&stage=learn) |
| 4M2.4 | Choose equal informal tiles and compare through a third shape. | [Cover with equal tiles](../p4-learn.html?path=area&lesson=p4-equaltilearea&stage=learn); [Compare through another shape](../p4-learn.html?path=area&lesson=p4-comparethroughthird&stage=learn) |
| 4M2.5 | Build physical references for a square centimetre and square metre. | [Build square units](../p4-learn.html?path=area&lesson=p4-squareunits&stage=learn) |
| 4M2.6 | Measure and compare using standard squares; estimate after experience. | [Measure and estimate area](../p4-learn.html?path=area&lesson=p4-measurearea&stage=learn) |
| 4M2.7 | Derive square/rectangle area rules, find a missing side and split composite shapes. | [Find square and rectangle areas](../p4-learn.html?path=area&lesson=p4-rectanglearea&stage=learn); [Split and compare areas](../p4-learn.html?path=area&lesson=p4-joinedarea&stage=learn) |

### 4S1 · Rhombuses and shape families

[Official notes, PDF 25](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=25) · [Unit audit](p4-quadrilaterals-iii.md) · [Activity sheets](../activities/p4-quadrilaterals-iii.html). Useful first: P3 parallel lines and quadrilateral properties.

Required fresh evidence: P7: independently draw and separately make varied rhombuses, check sides, give all applicable names and a counterexample.

| Objective | Scope paraphrase | Teaching and practical prompt |
| --- | --- | --- |
| 4S1.1 | Identify rhombuses by equal sides and parallel opposite sides, including squares. | [Spot a rhombus](../p4-learn.html?path=shapes&lesson=p4-spotrhombus&stage=learn); [Check its properties](../p4-learn.html?path=shapes&lesson=p4-rhombusproperties&stage=learn) |
| 4S1.2 | Draw and make varied rhombuses. | [Draw different rhombuses](../p4-learn.html?path=shapes&lesson=p4-drawrhombus&stage=learn); [Make a rhombus](../p4-learn.html?path=shapes&lesson=p4-makerhombus&stage=learn) |
| 4S1.3 | Explain which square, rectangle, rhombus and parallelogram names overlap. | [Choose every shape name](../p4-learn.html?path=shapes&lesson=p4-allshapenames&stage=learn); [Test a shape claim](../p4-learn.html?path=shapes&lesson=p4-shapeclaims&stage=learn) |

### 4S2 · Dissecting and forming polygons

[Official notes, PDF 26](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=26) · [Unit audit](p4-dissecting-forming.md) · [Activity sheets](../activities/p4-dissecting-forming.html). Useful first: Triangles/quadrilaterals and properties of straight-sided outlines.

Required fresh evidence: P7: retain a predicted cut, cut real paper, identify resulting properties, form new outlines and repair gaps/overlaps.

| Objective | Scope paraphrase | Teaching and practical prompt |
| --- | --- | --- |
| 4S2.1 | Dissect a polygon and reason about the resulting pieces. | [Trace the outside](../p4-learn.html?path=cutbuild&lesson=p4-tracepolygon&stage=learn); [Cut corner to corner](../p4-learn.html?path=cutbuild&lesson=p4-cutcorners&stage=learn); [Plan different cuts](../p4-learn.html?path=cutbuild&lesson=p4-choosecuts&stage=learn) |
| 4S2.2 | Combine smaller polygons and justify properties of the new outline. | [Join triangle pieces](../p4-learn.html?path=cutbuild&lesson=p4-jointriangles&stage=learn); [Join trapezium pieces](../p4-learn.html?path=cutbuild&lesson=p4-jointrapeziums&stage=learn); [Check the fit](../p4-learn.html?path=cutbuild&lesson=p4-repairfitting&stage=learn) |

### 4S3 · Eight compass directions

[Official notes, PDF 27](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=27) · [Unit audit](p4-directions-iii.md) · [Activity sheets](../activities/p4-directions-iii.html). Useful first: P2 four directions; explicit reference places.

Required fresh evidence: P8: align a real compass, settle/repeat readings, reverse a reference direction and distinguish turning a map from turning oneself.

| Objective | Scope paraphrase | Teaching and practical prompt |
| --- | --- | --- |
| 4S3.1 | Use NE, SE, SW and NW with an explicit reference object. | [Find eight directions](../p4-learn.html?path=directions&lesson=p4-eightpoints&stage=learn); [Start from a named place](../p4-learn.html?path=directions&lesson=p4-fromaplace&stage=learn); [Swap the reference place](../p4-learn.html?path=directions&lesson=p4-reversedirection&stage=learn); [Turn the map](../p4-learn.html?path=directions&lesson=p4-turnthemap&stage=learn) |
| 4S3.2 | Find eight directions with a compass and use them in routes. | [Use a compass](../p4-learn.html?path=directions&lesson=p4-usecompass&stage=learn); [Turn and follow a route](../p4-learn.html?path=directions&lesson=p4-followdirectionroute&stage=learn) |

### 4D1 · Larger bar charts

[Official notes, PDF 28](https://www.edb.gov.hk/attachment/en/curriculum-development/kla/ma/curr/EN_KS2_e.pdf#page=28) · [Unit audit](p4-bar-charts-ii.md) · [Activity sheets](../activities/p4-bar-charts-ii.html). Useful first: P3 bars, frequency tables and equal intervals.

Required fresh evidence: P9: collect/classify anonymous counts, retain raw and rounded tables, choose scales and construct both orientations independently.

| Objective | Scope paraphrase | Teaching and practical prompt |
| --- | --- | --- |
| 4D1.1 | Explain the need for scales 10, 50 and 100. | [Use a larger scale](../p4-learn.html?path=bars&lesson=p4-largerscales&stage=learn) |
| 4D1.2 | Read and compare larger counts in both chart orientations. | [Read the bars](../p4-learn.html?path=bars&lesson=p4-readlargebars&stage=learn); [Compare the counts](../p4-learn.html?path=bars&lesson=p4-comparelargebars&stage=learn) |
| 4D1.3 | Round counts to tens or hundreds while retaining exact data. | [Round the counts](../p4-learn.html?path=bars&lesson=p4-roundcounts&stage=learn) |
| 4D1.4 | Collect/classify data, make a frequency table and construct both orientations. | [Sort and count](../p4-learn.html?path=bars&lesson=p4-classifycounts&stage=learn); [Build my charts](../p4-learn.html?path=bars&lesson=p4-buildlargecharts&stage=learn) |

## Boundaries to retain in the application review

- Multiplication: two digits by two/three digits, in either order; retain partial products, carries and zeros. Division: two/three digits divided by two digits, including borrowing and remainders. Estimate after learning the exact method. Do not introduce three-digit by three-digit multiplication.
- Factors/multiples use positive integers; 1 is neither prime nor composite. Divisibility/odd-even work may include zero in its separate whole-number context. Test 2, 3, 5 and 10; do not require proofs or new divisibility tests. Prime classification/sieving extends to 100. H.C.F./L.C.M. concern two numbers, using both lists and short division; no product-identity proof is required.
- Mixed division combinations use at most four numbers; the broader mixed route uses at most five. Multiplication/division and addition/subtraction each have equal precedence and run left to right. Separate bracket pairs may occur; nested brackets are not required. Unitary situations state a constant price/rate, rather than assuming proportionality under discounts.
- Fractions share the same whole. Include proper/improper/mixed written forms, quantities beyond one, regrouping, expansion/reduction and comparison with whole numbers. Calculations have at most three common-denominator fractional/whole quantities. Reduce results; accept reduced improper or mixed forms unless a particular form is requested. Unlike-denominator arithmetic and fraction multiplication/division remain later work.
- Decimal meaning reaches four places; operations use at most two places and the aligned four-digit scope. Keep digit, value and written places distinct. Compare with fractions whose denominators divide 100. Use simple daily-unit conversions; no square-unit conversions, decimal multiplication/division, complicated chains or time conversions.
- Measure actual simple outlines, including irregular ones. Composite perimeter counts only external edges. Area includes intuitive/direct/indirect comparison, equal informal tiles, physical square-centimetre/square-metre references, measuring/estimating, rectangle formulas, missing sides and joined rectangles. Neither screen pixels nor a numeric answer prove actual measuring. Formula reasoning can involve more than five numbers in straightforward composite measurement problems; the five-number mixed-arithmetic ceiling is not a universal geometry restriction.
- Squares are both rectangles and rhombuses; all these are parallelograms. Require separate drawing and making, not merely completing a point choice. Cut/build evidence includes predicted pieces, actual cutting and reasoning from original properties. No formal Venn-diagram construction is required. Compass evidence uses actual orientation and reference places; no degree bearings.
- Bar-chart scales are 10, 50 and 100 in both orientations. Round to tens/hundreds, not a new nearest-50 rule. Keep original frequencies beside approximations. Labels, units, scale and bar lengths require pupil decisions. The existing six-interval builder is a tool constraint, not a rule that all charts must have six intervals.

## Repetition findings

| Route | Checks | Exact payload repeats | Visible/response repeats | After label normalisation |
| --- | ---: | ---: | ---: | ---: |
| [multiply](../p4-learn.html?path=multiply&stage=check) | 12 | 0 | 0 | 0 |
| [division](../p4-learn.html?path=division&stage=check) | 16 | 0 | 0 | 0 |
| [factors](../p4-learn.html?path=factors&stage=check) | 12 | 0 | 0 | 0 |
| [common](../p4-learn.html?path=common&stage=check) | 12 | 0 | 0 | 0 |
| [mixed](../p4-learn.html?path=mixed&stage=check) | 12 | 0 | 0 | 0 |
| [fractions](../p4-learn.html?path=fractions&stage=check) | 12 | 0 | 0 | 0 |
| [fractionops](../p4-learn.html?path=fractionops&stage=check) | 12 | 0 | 0 | 0 |
| [decimals](../p4-learn.html?path=decimals&stage=check) | 12 | 0 | 0 | 0 |
| [decimalops](../p4-learn.html?path=decimalops&stage=check) | 12 | 0 | 0 | 0 |
| [perimeter](../p4-learn.html?path=perimeter&stage=check) | 12 | 0 | 0 | 0 |
| [area](../p4-learn.html?path=area&stage=check) | 16 | 8 | 8 | 8 |
| [shapes](../p4-learn.html?path=shapes&stage=check) | 12 | 8 | 8 | 8 |
| [cutbuild](../p4-learn.html?path=cutbuild&stage=check) | 12 | 7 | 7 | 7 |
| [directions](../p4-learn.html?path=directions&stage=check) | 12 | 9 | 9 | 9 |
| [bars](../p4-learn.html?path=bars&stage=check) | 12 | 0 | 0 | 0 |

The three comparisons identify the same **32 check items**, not 32 match pairs. Several checks match more than one prior task. No two check items match each other under the same comparison. The other 156 checks are **not matched by this audit**, not certified unseen: these methods do not equate arbitrary paraphrases, reordering choices, equivalent rotated shapes or repeated numerical situations with changed contexts. Worked models, paper activities and practice-bank exposure need separate screening when building the new review.

| Repeated check | Earlier task(s) |
| --- | --- |
| [p4-archeck-1](../p4-learn.html?path=area&stage=check#item-p4-archeck-1) | [p4-coversurface-together-2](../p4-learn.html?path=area&lesson=p4-coversurface&stage=together#item-p4-coversurface-together-2) |
| [p4-archeck-2](../p4-learn.html?path=area&stage=check#item-p4-archeck-2) | [p4-coversurface-together-1](../p4-learn.html?path=area&lesson=p4-coversurface&stage=together#item-p4-coversurface-together-1); [p4-coversurface-normal-2](../p4-learn.html?path=area&lesson=p4-coversurface&stage=normal#item-p4-coversurface-normal-2) |
| [p4-archeck-7](../p4-learn.html?path=area&stage=check#item-p4-archeck-7) | [p4-comparethroughthird-normal-1](../p4-learn.html?path=area&lesson=p4-comparethroughthird&stage=normal#item-p4-comparethroughthird-normal-1) |
| [p4-archeck-8](../p4-learn.html?path=area&stage=check#item-p4-archeck-8) | [p4-comparethroughthird-together-1](../p4-learn.html?path=area&lesson=p4-comparethroughthird&stage=together#item-p4-comparethroughthird-together-1); [p4-comparethroughthird-normal-2](../p4-learn.html?path=area&lesson=p4-comparethroughthird&stage=normal#item-p4-comparethroughthird-normal-2) |
| [p4-archeck-9](../p4-learn.html?path=area&stage=check#item-p4-archeck-9) | [p4-squareunits-easy-2](../p4-learn.html?path=area&lesson=p4-squareunits&stage=easy#item-p4-squareunits-easy-2); [p4-squareunits-normal-3](../p4-learn.html?path=area&lesson=p4-squareunits&stage=normal#item-p4-squareunits-normal-3) |
| [p4-archeck-10](../p4-learn.html?path=area&stage=check#item-p4-archeck-10) | [p4-squareunits-together-1](../p4-learn.html?path=area&lesson=p4-squareunits&stage=together#item-p4-squareunits-together-1); [p4-squareunits-easy-3](../p4-learn.html?path=area&lesson=p4-squareunits&stage=easy#item-p4-squareunits-easy-3); [p4-squareunits-difficult-1](../p4-learn.html?path=area&lesson=p4-squareunits&stage=difficult#item-p4-squareunits-difficult-1) |
| [p4-archeck-14](../p4-learn.html?path=area&stage=check#item-p4-archeck-14) | [p4-rectanglearea-together-1](../p4-learn.html?path=area&lesson=p4-rectanglearea&stage=together#item-p4-rectanglearea-together-1); [p4-rectanglearea-normal-2](../p4-learn.html?path=area&lesson=p4-rectanglearea&stage=normal#item-p4-rectanglearea-normal-2) |
| [p4-archeck-16](../p4-learn.html?path=area&stage=check#item-p4-archeck-16) | [p4-joinedarea-easy-3](../p4-learn.html?path=area&lesson=p4-joinedarea&stage=easy#item-p4-joinedarea-easy-3); [p4-joinedarea-difficult-1](../p4-learn.html?path=area&lesson=p4-joinedarea&stage=difficult#item-p4-joinedarea-difficult-1) |
| [p4-shcheck-1](../p4-learn.html?path=shapes&stage=check#item-p4-shcheck-1) | [p4-spotrhombus-easy-2](../p4-learn.html?path=shapes&lesson=p4-spotrhombus&stage=easy#item-p4-spotrhombus-easy-2) |
| [p4-shcheck-2](../p4-learn.html?path=shapes&stage=check#item-p4-shcheck-2) | [p4-spotrhombus-easy-3](../p4-learn.html?path=shapes&lesson=p4-spotrhombus&stage=easy#item-p4-spotrhombus-easy-3) |
| [p4-shcheck-5](../p4-learn.html?path=shapes&stage=check#item-p4-shcheck-5) | [p4-drawrhombus-easy-1](../p4-learn.html?path=shapes&lesson=p4-drawrhombus&stage=easy#item-p4-drawrhombus-easy-1) |
| [p4-shcheck-6](../p4-learn.html?path=shapes&stage=check#item-p4-shcheck-6) | [p4-drawrhombus-together-1](../p4-learn.html?path=shapes&lesson=p4-drawrhombus&stage=together#item-p4-drawrhombus-together-1) |
| [p4-shcheck-9](../p4-learn.html?path=shapes&stage=check#item-p4-shcheck-9) | [p4-allshapenames-easy-2](../p4-learn.html?path=shapes&lesson=p4-allshapenames&stage=easy#item-p4-allshapenames-easy-2) |
| [p4-shcheck-10](../p4-learn.html?path=shapes&stage=check#item-p4-shcheck-10) | [p4-allshapenames-easy-3](../p4-learn.html?path=shapes&lesson=p4-allshapenames&stage=easy#item-p4-allshapenames-easy-3) |
| [p4-shcheck-11](../p4-learn.html?path=shapes&stage=check#item-p4-shcheck-11) | [p4-shapeclaims-easy-2](../p4-learn.html?path=shapes&lesson=p4-shapeclaims&stage=easy#item-p4-shapeclaims-easy-2) |
| [p4-shcheck-12](../p4-learn.html?path=shapes&stage=check#item-p4-shcheck-12) | [p4-shapeclaims-easy-3](../p4-learn.html?path=shapes&lesson=p4-shapeclaims&stage=easy#item-p4-shapeclaims-easy-3) |
| [p4-cbcheck-2](../p4-learn.html?path=cutbuild&stage=check#item-p4-cbcheck-2) | [p4-tracepolygon-together-1](../p4-learn.html?path=cutbuild&lesson=p4-tracepolygon&stage=together#item-p4-tracepolygon-together-1) |
| [p4-cbcheck-4](../p4-learn.html?path=cutbuild&stage=check#item-p4-cbcheck-4) | [p4-cutcorners-together-1](../p4-learn.html?path=cutbuild&lesson=p4-cutcorners&stage=together#item-p4-cutcorners-together-1); [p4-cutcorners-easy-3](../p4-learn.html?path=cutbuild&lesson=p4-cutcorners&stage=easy#item-p4-cutcorners-easy-3); [p4-cutcorners-difficult-1](../p4-learn.html?path=cutbuild&lesson=p4-cutcorners&stage=difficult#item-p4-cutcorners-difficult-1) |
| [p4-cbcheck-7](../p4-learn.html?path=cutbuild&stage=check#item-p4-cbcheck-7) | [p4-jointriangles-easy-2](../p4-learn.html?path=cutbuild&lesson=p4-jointriangles&stage=easy#item-p4-jointriangles-easy-2); [p4-jointriangles-normal-3](../p4-learn.html?path=cutbuild&lesson=p4-jointriangles&stage=normal#item-p4-jointriangles-normal-3) |
| [p4-cbcheck-8](../p4-learn.html?path=cutbuild&stage=check#item-p4-cbcheck-8) | [p4-jointriangles-together-1](../p4-learn.html?path=cutbuild&lesson=p4-jointriangles&stage=together#item-p4-jointriangles-together-1) |
| [p4-cbcheck-10](../p4-learn.html?path=cutbuild&stage=check#item-p4-cbcheck-10) | [p4-jointrapeziums-together-1](../p4-learn.html?path=cutbuild&lesson=p4-jointrapeziums&stage=together#item-p4-jointrapeziums-together-1) |
| [p4-cbcheck-11](../p4-learn.html?path=cutbuild&stage=check#item-p4-cbcheck-11) | [p4-repairfitting-together-2](../p4-learn.html?path=cutbuild&lesson=p4-repairfitting&stage=together#item-p4-repairfitting-together-2) |
| [p4-cbcheck-12](../p4-learn.html?path=cutbuild&stage=check#item-p4-cbcheck-12) | [p4-repairfitting-easy-1](../p4-learn.html?path=cutbuild&lesson=p4-repairfitting&stage=easy#item-p4-repairfitting-easy-1) |
| [p4-dircheck-1](../p4-learn.html?path=directions&stage=check#item-p4-dircheck-1) | [p4-eightpoints-together-2](../p4-learn.html?path=directions&lesson=p4-eightpoints&stage=together#item-p4-eightpoints-together-2) |
| [p4-dircheck-2](../p4-learn.html?path=directions&stage=check#item-p4-dircheck-2) | [p4-eightpoints-together-1](../p4-learn.html?path=directions&lesson=p4-eightpoints&stage=together#item-p4-eightpoints-together-1); [p4-eightpoints-easy-3](../p4-learn.html?path=directions&lesson=p4-eightpoints&stage=easy#item-p4-eightpoints-easy-3) |
| [p4-dircheck-3](../p4-learn.html?path=directions&stage=check#item-p4-dircheck-3) | [p4-fromaplace-easy-2](../p4-learn.html?path=directions&lesson=p4-fromaplace&stage=easy#item-p4-fromaplace-easy-2) |
| [p4-dircheck-4](../p4-learn.html?path=directions&stage=check#item-p4-dircheck-4) | [p4-fromaplace-easy-3](../p4-learn.html?path=directions&lesson=p4-fromaplace&stage=easy#item-p4-fromaplace-easy-3) |
| [p4-dircheck-5](../p4-learn.html?path=directions&stage=check#item-p4-dircheck-5) | [p4-reversedirection-easy-2](../p4-learn.html?path=directions&lesson=p4-reversedirection&stage=easy#item-p4-reversedirection-easy-2) |
| [p4-dircheck-6](../p4-learn.html?path=directions&stage=check#item-p4-dircheck-6) | [p4-reversedirection-easy-3](../p4-learn.html?path=directions&lesson=p4-reversedirection&stage=easy#item-p4-reversedirection-easy-3) |
| [p4-dircheck-7](../p4-learn.html?path=directions&stage=check#item-p4-dircheck-7) | [p4-turnthemap-easy-2](../p4-learn.html?path=directions&lesson=p4-turnthemap&stage=easy#item-p4-turnthemap-easy-2) |
| [p4-dircheck-8](../p4-learn.html?path=directions&stage=check#item-p4-dircheck-8) | [p4-fromaplace-easy-1](../p4-learn.html?path=directions&lesson=p4-fromaplace&stage=easy#item-p4-fromaplace-easy-1); [p4-fromaplace-difficult-3](../p4-learn.html?path=directions&lesson=p4-fromaplace&stage=difficult#item-p4-fromaplace-difficult-3); [p4-turnthemap-easy-3](../p4-learn.html?path=directions&lesson=p4-turnthemap&stage=easy#item-p4-turnthemap-easy-3) |
| [p4-dircheck-9](../p4-learn.html?path=directions&stage=check#item-p4-dircheck-9) | [p4-usecompass-easy-2](../p4-learn.html?path=directions&lesson=p4-usecompass&stage=easy#item-p4-usecompass-easy-2) |

Do not change old check IDs, replace a stored first response or relabel old marks as independent transfer. The adult note now describes the samples accurately. The separate review should use a new namespace and unseen tasks; repeat visits to that review must still be identified as repeat visits.

## Inquiry opportunities

The [existing 4F1 paper activity](../activities/p4-inquiry.html) offers **Same tiles, different borders** and **Can rounding change our story?** It includes original predictions, failed trials, actual peer comments or no response, revisions and transfer to a changed condition. Its finite examples are teacher references, not fabricated pupil evidence. A suggested ten-hour allocation does not show that this resource delivered ten hours.

| Route | Existing investigation | Prompt |
| --- | --- | --- |
| multiply | [Which pair first?](../p4-learn.html?path=multiply&stage=investigate) | Try 25 × 18 × 4. Predict a useful first pair. Keep your prediction before testing two methods. |
| division | [Which trial digit fits?](../p4-learn.html?path=division&stage=investigate) | Try 672 ÷ 21. Predict the tens digit of the quotient. Test a smaller and a larger digit. Keep every trial. |
| factors | [Odd numbers of factors?](../p4-learn.html?path=factors&stage=investigate) | Predict: which numbers have an odd number of factors? Choose your own numbers up to 36. Keep your prediction, then test factor pairs on paper. |
| common | [When one number is a multiple of the other](../p4-learn.html?path=common&stage=investigate) | Choose two numbers where one is a multiple of the other. Predict the H.C.F. and L.C.M. Try equal numbers and a pair containing 1 too. |
| mixed | [Can brackets change the answer?](../p4-learn.html?path=mixed&stage=investigate) | Keep the numbers and signs. Predict, then move one pair of brackets. |
| fractions | [Does adding one keep the same fraction?](../p4-learn.html?path=fractions&stage=investigate) | Predict whether adding 1 to both numbers keeps a fraction unchanged. Test 1/2, 3/2 and a fraction you choose, using equal wholes. |
| fractionops | [Does the order of subtraction matter?](../p4-learn.html?path=fractionops&stage=investigate) | Compare 2 − 1/4 + 1/4 and 2 − (1/4 + 1/4). Predict first. Use strips, then choose new numbers. |
| decimals | [Which zeros can move?](../p4-learn.html?path=decimals&stage=investigate) | Choose a decimal card. Predict which zero changes keep its value. Keep the first prediction, then test with place-value cards or equal-part models. |
| decimalops | [Can the order change?](../p4-learn.html?path=decimalops&stage=investigate) | Try three decimal cards. Predict when changing order or grouping keeps the answer. Test addition and subtraction. |
| perimeter | [Same perimeter, different shapes?](../p4-learn.html?path=perimeter&stage=investigate) | Use 24 cm of string. Predict which rectangles you can make. Record sides, test, then explain. |
| area | [Same boundary, same area?](../p4-learn.html?path=area&stage=investigate) | Make rectangles with a 24 cm boundary. Predict their areas. Use grid paper, record trials, then explain. |
| shapes | [Four equal strips: what can change?](../p4-learn.html?path=shapes&stage=investigate) | Predict, then make shapes with four equal strips. Keep sides straight and uncrossed. Record what changes and what stays the same. |
| cutbuild | [Same pieces, different outlines?](../p4-learn.html?path=cutbuild&stage=investigate) | Predict two shapes you can make from the same pieces. Cut, turn and fit. Keep both successful and unsuccessful trials. |
| directions | [Turn yourself, turn the map](../p4-learn.html?path=directions&stage=investigate) | Choose two places. Predict what changes when you turn yourself or the map. Use a real compass, then record both reference directions. |
| bars | [Can rounding hide a difference?](../p4-learn.html?path=bars&stage=investigate) | Predict. Try two close counts; round to tens, then hundreds. Compare both charts. |

All fifteen routes retain question, original prediction and plan before later trials, explanation, change and help. Several prompts are short model explorations, so the application review should additionally record unsuccessful attempts, actual communication, a changed example and a bounded conclusion. Original predictions must remain when evidence disagrees. This is integrated work alongside other topics; do not create a new scored 54th objective or a separate mandatory course.

## Separate application-review implementation contract

Build **18 fresh screen tasks across nine short, freely chosen sessions**, plus **nine practical stations and inquiry evidence**. The eighteen tasks are a sample, not assessment of every one of 53 objectives. Keep the learner wording short, use English/Traditional Chinese, allow oral/drawn responses with labelled adult transcription, and place adult interpretation behind optional details. Session names should describe contexts rather than reveal the required operation.

### Screen sample

| Session label | Two task designs | Evidence and limits |
| --- | --- | --- |
| Trip supplies / 出遊用品 | An unheaded multi-digit equal-group story; a capacity story where everyone must fit | Original estimate before the first exact total; quotient/remainder decision and unit, not just two computations |
| Collections / 收集物品 | A complete factor/common-factor arrangement; a repeated-event/common-multiple situation | Explain which shared quantity is needed; full listing and short-division method are checked at P2 |
| Orders / 訂單 | A constant-price find-one-then-total/quantity story; a five-number or bracket comparison with a claimed shortcut | Distinguish what each intermediate means; all four operations and equal-priority reasoning represented |
| Paper and ribbon / 紙張與絲帶 | An equal-whole comparison/form problem beyond one; a two-change common-denominator story | Require correct value and only the requested form; optional explanation does not replace the answer |
| Labels and amounts / 標籤與數量 | Read/compare a decimal with a suitable fraction or daily unit; a three-amount money/measure story | Separate digit/value/written-place demands; estimation before exact calculation, aligned scope |
| Displays / 展示設計 | A joined-rectangle boundary story; a surface/missing-side problem with an area/perimeter claim | New labelled dimensions, no hidden diagram scale assumption; answer units and a reason |
| Paper shapes / 紙圖形 | All applicable names for an unfamiliar quadrilateral; a predicted cut or assembly claim | New proportions/orientation and explicit markings; selection cannot certify drawing, making or cutting |
| Places and routes / 地點與路線 | A rotated-north reference-place question; a route/facing or compass-reading interpretation | New map/labels; reverse-reference reasoning, without degree bearings; actual compass use at P8 |
| Library counts / 圖書數量 | Read/compare a new horizontal/vertical larger-count chart; evaluate a rounding/scale claim against raw counts | Use scales 10/50/100 across the sample/station, retain exact counts and explain what rounding hides |

Select final quantities and geometry during implementation. Compare the complete visible task, response constraints and diagram with all current lesson examples, models, topic checks, activity sheets and relevant bank tasks. A different introductory label, reordered choices or renamed character is not fresh mathematics. Record any remaining deliberate overlap; do not claim all 18 are unseen until that audit passes.

### Practical stations

| Station | Required actions and original evidence | Objective coverage |
| --- | --- | --- |
| P1 · Written calculation | Build partial products; write new multiplication/division columns; retain trial digits, carries and quotient zeros. Contrast full packs with sufficient capacity. Choose operations, show a unitary method and explain a shortcut. Estimate before exact work. | 4N1,4N2,4N5 |
| P2 · Factors and shared values | Make every rectangle for a new counter total; generate multiples, explain 1, classify primes/composites and create a sieve. Find common values and extrema by independent lists and a pupil-written ladder, with equality/coprime/multiple cases. | 4N3,4N4 |
| P3 · Fraction models | Use equal physical wholes; read/name/regroup beyond one; expand/reduce while preserving amount; compare and model common-denominator changes. Preserve drawings and corrections. | 4N6 |
| P4 · Decimal meaning and columns | Read unseen decimals aloud, record actual words, compare with suitable fractions and measure/read a daily quantity with units. Write aligned columns, exchanges and a three-amount story; retain estimate and revisions. | 4N7,4N8 |
| P5 · Boundaries | Trace the full outside boundary, measure regular and irregular simple outlines, estimate a new one after reference experience, derive square/rectangle rules and explain an internal join. | 4M1 |
| P6 · Surfaces | Compare clear differences by sight, then full/partial overlay; use equal informal tiles and a third comparison shape. Make actual 1 cm² and 1 m² references, measure and estimate new areas, derive array rules and solve a joined/missing-side case. | 4M2 |
| P7 · Draw, make, cut and form | Draw varied rhombuses on dot/grid/blank paper and separately make them from materials. Give all applicable names. Predict cuts, cut real polygons, check properties and form outlines without gaps/overlaps; keep original pieces/traces. | 4S1,4S2 |
| P8 · Real compass | Keep a prediction, reference places and actual date; orient/settle a real compass, repeat readings, reverse the reference and use a clear supervised route. Record interference/help and distinguish map/body turns. | 4S3 |
| P9 · Data to charts | Collect anonymous object counts or choices and preserve source/classification/raw observations. Make frequency and rounded tables, choose a scale, title/unit/category labels and construct both chart orientations. Keep first chart, correction and a reader's actual response. | 4D1 |

These are multipart stations, not nine short automatic questions. Allow separate visits and an evidence-not-yet-observed status. A diagram, code-generated grid, supplied dataset or final answer is not evidence that the pupil independently measured, constructed or collected. Supplied/invented data must be labelled as such. Do not request names or other unnecessary personal data.

### Records and acceptance criteria

- Use a new `mathquiz-p4-review-v1-<learner>` store and a separate test namespace. Keep the three pupil slots, year/language controls and the same concise interaction pattern. Preserve every existing learning/badge/practice key.
- Keep first screen answers separate from one supported retry, with optional reasoning/help. Save required original estimates or predictions before exact answers are revealed, and keep them immutable. Do not mark one plausible estimate as uniquely correct.
- Practical evidence records actual date, task/artefact, pupil words/drawing, help and status: not observed, independent, prompted or not yet. Require evidence before a claimed observed status. Blank help means unknown independence. Retain original work beside revisions.
- Inquiry keeps original question/prediction/plan before trials; later evidence includes failed trials, explanation, actual peer response or no response, changed example, revised/bounded claim and help. An adult review status remains independent of screen marks.
- Review summary shows sampled first-response outcomes, retry outcomes and missing practical/inquiry evidence separately. No aggregate pass threshold, automatic mastery claim or P5 access lock. Links back to useful lessons preserve year, pupil and language.
- Verify wrong/correct/blank and equivalent-but-wrong-form answers; units and scope; immutable originals, reload, stale tabs, malformed/future/oversized records, blocked storage and confirmed scoped reset. Screen-test the two languages on phones/tablets, and record unresolved human-only checks honestly.

## Verification and limits

The source audit regenerated 53 objective rows, 93 lesson/practical mappings, 15 investigations and 188 checks, with the 32 exact repeats listed above. It does not rerun the earlier topic mathematics/browser suites. The only runtime edit is the adult sample-note correction; 30 focused local and 30 public reads passed across all fifteen topics in both languages at 375 px. All 582 relative links resolved, the 53 objective rows and 32 repeat rows were counted, and 1,080 other inherited files were byte-identical. An unintended script line-ending change was corrected before publication. The runtime/review deployment succeeded; all eight repository/public files and the exact versioned app matched. GitHub rendered all 53 objective rows, 32 repeat rows, nine sessions and nine stations correctly; the three handoffs and two anchors were checked. Final evidence-only deployment/readbacks are retained in the completion artifact.

No pupil attainment, classroom trials, independent mathematics/Traditional Chinese review, screen-reader listening, physical printing or actual tool/manipulative work was checked. Local source/PDF/text and release artifacts were created for this audit. All existing lessons, questions, activity sheets, banks, models, grading, storage logic and records remain intact.
