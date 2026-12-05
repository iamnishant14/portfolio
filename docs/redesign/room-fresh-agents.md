# Agent operating model: Plan → Review → Act

How this rebuild runs from Stage 4 onward. Goal: **cost, tokens, and work** stay small by splitting roles onto **three different models** Nishant picks, and by never putting the same model on both sides of a gate.

Coordinator (this Cloud Agent) does **not** write Room UI itself once this loop is on. It only: opens the task, passes the spec, enforces gates, commits if the owner asked for a commit this stage, and stops.

## Roles (always three, always different models)

| Role | Job | Must not |
|---|---|---|
| **Planner** | One task spec: files, acceptance, non-goals, tests, stop condition | Edit product code; invent scope |
| **Reviewer** | Gate the spec, then gate the diff. Approve / reject with findings only | Implement; expand scope |
| **Actor** | Implement **only** the approved spec | Re-plan; add extras the spec forbids |

Nishant locked the models on 2026-12-05 (Asia/Calcutta). Coordinator records them here and uses them until he changes them. **Do not** use `inherit` for two roles in one loop.

| Role | Model (slug) | Why |
|---|---|---|
| Planner | `composer-2.5-fast` | Specs and file lists; low token |
| Reviewer | `grok-4.7-medium` | Catches misses without a frontier bill |
| Actor | `composer-2.5` | Writes the stage; 1–2 file edits still go through `cavecrew-builder` on this model |

Subagent **type** is separate from **model**:

| Work | Type |
|---|---|
| Locate symbols | `cavecrew-investigator` or `explore` (cheap model) |
| 1–2 file surgical edit | `cavecrew-builder` as Actor |
| 3+ files / new surface | `generalPurpose` as Actor |
| Diff / plan review | `cavecrew-reviewer` or `generalPurpose` as Reviewer |
| Browser check | `computerUseV2` only when the stage needs it (Stage 5 mock, 8, 11) |

## One task loop

Each playbook stage (and each numbered task inside a large stage) is **one loop**. One commit after a green act+review.

```
Coordinator writes TASK (stage, files, gate)
    → Planner (model P)   writes SPEC
    → Reviewer (model R)  PLAN GATE: approve | reject+findings
         reject → Planner revises once, Reviewer gates again
         second reject → stop, ask Nishant
    → Actor (model A)     implements SPEC only
    → Reviewer (model R)  DIFF GATE: approve | findings
         findings → Actor fixes only approved items (Nishant still confirms product findings)
    → Coordinator         lint/type/tests as the stage requires; commit; stop
```

Hard rules:

1. Planner, Reviewer, Actor are **three different models**. Never `inherit` for two roles in one loop.
2. Reviewer does not see the Actor’s chain-of-thought — only spec, diff, and tests.
3. Actor does not “improve” DESIGN, add libraries, or copy PR #23 code.
4. No merge to `main` without Nishant.
5. Docs-only stages (1–4) may skip Actor if the Coordinator is already writing the plan file; still use Planner+Reviewer if Nishant asks. **From Stage 5 (mock) onward, the loop is mandatory.**
6. Visual / design stages: Reviewer prompt includes `DESIGN.md` + this plan’s hybrid lock + taste “no slop” checks. Actor still implements; Reviewer does not redraw.

## What each SPEC must contain

- Stage / task name
- Files allowed (max list). Actor may not touch others
- Acceptance (observable)
- Non-goals
- Tests to run (or “docs only”)
- Stop condition

## Cost cuts (always on)

- Locate with `cavecrew-investigator` / explore Fast — never a frontier model
- Do not dump whole files into Reviewer; pass the spec + the diff
- Skip browser agents unless the gate is visual
- Skip a second review on a docs typo
- One Planner pass, one revision max, then ask Nishant
- `verify-and-stop` after Actor: run the listed checks, then stop

## Mapping to remaining stages

| Stage | Planner output | Actor output | Reviewer looks at |
|---|---|---|---|
| 4 Budgets | Numbers table | Plan + PRODUCT budget lines | Numbers vs research, empty-app floor |
| 5 Mock | Mock checklist | `docs/redesign/room-fresh/hero-mock.html` + `DESIGN.md` | Hybrid lock, tokens, extras visible |
| 6 Scaffold | File delete/add list | Strip Signal field; tokens; CI hooks | No leftover field; build green |
| 7 Content | Types + test names | `lib/room/*` + Jest | Content-only, privacy tests |
| 8 Static | Station inventory | Overlays + `#plain` + controller markup | Three widths, both themes, no motion |
| 9 Motion | Scrub/jump/coach spec | GSAP + frames player | Reduced motion, no LCP delay |
| 10 Live | Tier + budget spec | R3F chunk behind gate | No bloom, off-tier never downloads |
| 11 Polish | Check list | Fixes Nishant approved | Measure before extra fixes |
| 12 Ship | PR text | Docs + live check notes | Known gaps listed |

## How to change models

Nishant replies with three names, for example:

`planner: Composer 2.5 Fast; reviewer: Grok 4.7 Medium; actor: Composer 2.5`

Coordinator records them under Decisions and uses them until he changes them. Changing a model mid-stage is allowed; it does not redo a passed gate.
