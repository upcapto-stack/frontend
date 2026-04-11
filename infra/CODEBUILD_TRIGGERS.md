# CodeBuild: ek push = ek build (duplicate se bachen)

## Do builds kyun dikhte hain?

| Trigger | Kaun | Kab |
|--------|------|-----|
| **Push rule** | EventBridge `rule/etelios-frontend-codecommit-push` | Har `git push` CodeCommit `main` par — **yahi default deploy path hai** |
| **Manual** | `aws codebuild start-build --project-name etelios-frontend-build` ya Console “Start build” | Jab tum push ke **baad** bhi manually start karte ho |

Dono ek saath chal sakte hain → **do parallel builds**, same commit, waste + confusion.

## Team rule (fix)

1. **Normal flow:** sirf `git push aws main` (ya apna remote). **Koi manual CodeBuild start mat chalao** jab tak push se jo build aa rahi hai usko dubara run karwana zaroori na ho.
2. **Sirf push se deploy chahiye:** push ke baad CodeBuild console / CLI se **wait** karo — EventBridge wala build hi kaafi hai.
3. **Bina naye commit ke dubara build chahiye:** tab `Retry` / `start-build` use karo — ideally tab jab **koi aur build queue me na ho** (duplicate avoid).

## Quick check (CLI)

```bash
aws codebuild list-builds-for-project --project-name etelios-frontend-build --region ap-south-1 --max-items 5
```

Agar push ke turant baad **In progress** build dikh rahi hai, **doosra start mat karo**.

## Infra note

Push → CodeBuild automation **EventBridge rule** se wired hai (`infra/eventbridge-codebuild-policy.json` permissions). Manual `start-build` alag entry point hai — dono mix mat karo same commit par.
