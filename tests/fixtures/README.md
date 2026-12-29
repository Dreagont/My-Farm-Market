# Reproducible game fixtures

P01 introduces the first production state/save schema. Until then, P00 tests use explicit catalog mutations and temporary repositories; no synthetic file here is presented as a playable save.

When implemented, fixtures must record schema/content version, seed, clock and command timeline. Keep normal progression fixtures separate from stress, fault and developer-grant fixtures. Follow the canonical fixture IDs in `docs/testing/V3_TEST_MATRIX.md`; preserve input and expected resource accounting independently. Never commit private player saves or use a granted fixture to claim a new-player first-30-minute result.
