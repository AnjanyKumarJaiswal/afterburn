# Offline evaluation

- `datasets/` — approved inputs and split manifests. Keep private source data out of Git.
- `rubrics/` — versioned acceptance criteria for required work.
- `benchmarks/` — reproducible cases and expected outcomes.
- `experiments/` — run configurations, measured results and notes.

`benchmarks/t42.json` records the two **simulated** outcomes on page 19 of the
architecture report. They are targets for a future replay test, not measurements
from a live provider. The four previously reviewed papers are outside this scope.
