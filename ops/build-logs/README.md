# Build Logs

> Record of deployments, releases, and incidents.

---

## Files in This Section

| File | Purpose |
|------|---------|
| [`DEPLOYMENTS.md`](DEPLOYMENTS.md) | Deployment log |
| [`RELEASES.md`](RELEASES.md) | Feature release notes |
| [`INCIDENTS.md`](INCIDENTS.md) | Post-mortems and incident reports |

## Deployment Process

### Staging

1. Feature branch is merged into `main` via PR.
2. CI/CD triggers (GitHub Actions).
3. Vercel deploys to staging (`staging.fitora.com`).
4. E2E tests run against staging.
5. If tests pass: promotion to production is approved. If not: fix and repeat.

### Production

1. `main` branch is tagged with a version (`v1.2.3`).
2. Vercel deploys to production (`www.fitora.com`).
3. Smoke tests run against production.
4. If smoke tests fail: immediate rollback to last known good version.
5. Monitoring for 15 minutes post-release.

### Hotfix

1. Hotfix branch from `main`.
2. Fix merged, tagged (`v1.2.3-hotfix-1`).
3. Deployed to staging (E2E tests).
4. Deployed to production.
5. Retrospective ADR within 48 hours.

## Versioning

We use [Semantic Versioning](https://semver.org) (SemVer):

```
v1.2.3
│││││
││││└ Patch (bug fix, minor)
│││└─── Minor (new feature, backward compatible)
││└───── Major (breaking change)
│└─────── Series fix (optional, for hacking around versioning)
└───────── Major release
```