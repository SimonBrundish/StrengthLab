# StrengthLab Profiling Studio

Private review prototype of the Core 5 and competence-led, six-phase development pathway. It uses the existing StrengthLab wordmark and preserves the original SuperMovers testing hub; metric IDs and the same-session derived calculations (where defined) are aligned with the existing testing hub. No existing website or RYPT functionality is modified.

Serve dist/ as static HTML. Use fictional data only: the athlete list, measurements and coaching priorities are browser-local and can be reset or exported. No server-side athlete accounts, database, validated benchmarking, medical interpretation, or programme prescription is implemented. Core assessment protocols and some inherited definitions require further agreement.

The catalogue includes phase suggestions and modular tennis, football, movement, reactive strength, strength, endurance and reconditioning assessments. No automatically assigned phases, normative scores or injury-risk flags. Same-protocol comparisons check relative trap-bar load or recovery conditions where applicable.

Run node tests.js to check the domain model.

## Programme builder (v2)
The Programme and Exercise library tabs extend the existing profile. Each dummy athlete has a separate editable block with profile coaching priorities, a selected adaptation and session intent, equipment, optional sport hours and calendar context. Generated weekly templates preserve concurrent exposures across all five qualities where practical, with phase-gated exercise selection. Use the Block designer to regenerate, edit an exercise or section, then mark the dummy block reviewed or export it. No actual loads or velocity thresholds are assigned automatically. Programme data is browser-local, and regeneration explicitly replaces manual edits.

Run `node tests.js && node programme-tests.js` to verify the assessment and programming models. The latter exhaustively checks 2,916 generated sessions across all phase, priority, kit, duration and method combinations.
