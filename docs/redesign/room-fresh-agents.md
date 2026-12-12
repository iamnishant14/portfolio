# Agent operating model: Orchestrate → Plan → Review → Act

How this rebuild runs from Stage 4 onward. Goal: **cost, tokens, and work** stay small by splitting roles onto **different models** Nishant picks, and by never putting the same model on both sides of a gate.

## Roles (four)

| Role | Job | Must not |
|---|---|---|
| **Orchestrator** | Break a stage into tasks. Decide **which** agents to spin (or skip). After the loop, check that the result matches the plan and the playbook gate. Commit if this stage asked for one. Stop and ask Nishant when a gate fails twice. | Write Room UI; rubber-stamp its own unchecked work |
| **Planner** | One task spec: files, acceptance, non-goals, tests, stop condition | Edit product code; invent scope; spawn others |
| **Reviewer** | Independent gate of the spec, then of the diff. Approve / reject with findings only | Implement; expand scope; spawn others |
| **Actor** | Implement **only** the approved spec | Re-plan; add extras; spawn others |

The Orchestrator is the only role that **decides who runs**. Planner, Reviewer, and Actor never spawn each other.

Nishant locked all four models on 2026-12-05 (Asia/Calcutta). **Do not** use `inherit` for two roles in one loop.

| Role | Model (slug) | Why |
|---|---|---|
| Orchestrator | `grok-4.7-high` | Task list + who to spawn + “as expected” check |
| Planner | `composer-2.5-fast` | Specs and file lists; low token |
| Reviewer | `grok-4.7-medium` | Independent quality gate |
| Actor | `composer-2.5` | Writes the task; 1–2 file edits still go through `cavecrew-builder` on this model |

Subagent **type** is chosen by the Orchestrator, not by the others:

| Work | Type the Orchestrator may spawn |
|---|---|
| Locate symbols | `cavecrew-investigator` or `explore` on a cheap model (never Reviewer/Actor) |
| Task spec | Planner (`generalPurpose` or `explore`) |
| Spec / diff gate | Reviewer (`cavecrew-reviewer` or `generalPurpose`) |
| 1–2 file surgical edit | Actor as `cavecrew-builder` |
| 3+ files / new surface | Actor as `generalPurpose` |
| Browser check | `computerUseV2` only when the stage is visual (5, 8, 11) |
| Expectation check | Orchestrator itself (or `verify-and-stop` tools) — do not spawn Actor to “review” |

## What the Orchestrator plans

Before any Planner/Actor spawn, the Orchestrator writes a **task list** for the stage:

- Ordered tasks (one commit each unless it says otherwise)
- For each task: spawn Planner? Reviewer? Actor? Explorer? Browser? Or skip (e.g. docs-only the Orchestrator can write)
- Acceptance for the **stage** (playbook gate)
- Stop condition

Cheap skips the Orchestrator **should** use:

- No Planner for a one-line doc tweak the owner already specified
- No browser agent on a Jest-only task
- No Actor on a plan-only stage (4) unless Nishant asks
- No second Reviewer on a typo fix
- Locate with investigator/Fast, never a frontier model

## One task loop (Orchestrator-driven)

```
Orchestrator         TASK LIST for the stage + who to spawn
    → (optional) Planner    SPEC
    → (optional) Reviewer   PLAN GATE: approve | reject+findings
         reject → Planner revises once; second reject → Orchestrator asks Nishant
    → Actor                 implements SPEC only  (if this task has code/mock)
    → Reviewer              DIFF GATE: approve | findings
         findings → Actor fixes only items Orchestrator (and Nishant, for product) accept
    → Orchestrator          EXPECTATION CHECK: spec + playbook gate + listed tests
         fail → one Actor fix pass or ask Nishant
         pass → commit if this stage commits; stop
```

Hard rules:

1. Orchestrator, Planner, Reviewer, Actor are **four different models** once Orchestrator is locked. Until then, this Cloud Agent may act as Orchestrator only for docs.
2. Reviewer does not see the Actor’s chain-of-thought — only spec, diff, and tests.
3. Orchestrator’s “as expected” check is **not** a substitute for Reviewer. Both run when the task has a spec and a diff.
4. Actor does not “improve” DESIGN, add libraries, or copy PR #23 code.
5. No merge to `main` without Nishant.
6. **From Stage 5 (mock) onward, the loop is mandatory.** Stages 1–4 may be Orchestrator-only docs if Nishant is stepping the playbook.
7. Visual stages: Reviewer prompt includes `DESIGN.md` + hybrid lock. Orchestrator decides whether to add a browser agent.

## What each SPEC must contain

- Stage / task name
- Files allowed (max list). Actor may not touch others
- Acceptance (observable)
- Non-goals
- Tests to run (or “docs only”)
- Stop condition

## Cost cuts (always on)

- Orchestrator prefers skip > cheap spawn > expensive spawn
- Do not dump whole files into Reviewer; pass the spec + the diff
- One Planner pass, one revision max, then ask Nishant
- `verify-and-stop` for the expectation check: run listed commands, then stop

## Mapping to remaining stages

| Stage | Orchestrator plans | Typical spawns |
|---|---|---|
| 4 Budgets | Lock recommended table | Planner+Reviewer on plan/PRODUCT; no Actor |
| 5 Mock | Mock file + DESIGN.md | Planner → Reviewer → Actor → Reviewer → browser if needed → Orchestrator check |
| 6 Scaffold | Strip Signal; tokens; CI | Planner → Reviewer → Actor → Reviewer |
| 7 Content | lib/room + Jest | Planner → Reviewer → Actor → Reviewer |
| 8 Static | Five stations + `#plain` | Split into tasks; browser at end |
| 9 Motion | Scrub, jumps, coach | Actor + Reviewer; reduced-motion check |
| 10 Live | Tier gate + budget | Actor + Reviewer; no bloom |
| 11 Polish | Only approved findings | verify-and-stop first |
| 12 Ship | PR + live check | Orchestrator; Actor only for doc gaps |

## How to change models

Nishant replies with four names, for example:

`orchestrator: Grok 4.7 High; planner: Composer 2.5 Fast; reviewer: Grok 4.7 Medium; actor: Composer 2.5`

Record under Decisions. Changing a model mid-stage is allowed; it does not redo a passed gate.
