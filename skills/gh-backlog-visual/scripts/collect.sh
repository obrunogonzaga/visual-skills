#!/usr/bin/env bash
set -euo pipefail

OUT="${1:?uso: collect.sh <pasta-saida> [owner/repo]}"
REPO="${2:-$(gh repo view --json nameWithOwner --jq .nameWithOwner)}"
mkdir -p "$OUT"

gh api "repos/$REPO/milestones?state=all&per_page=100" \
  --jq '[.[] | {number,title,state,open:.open_issues,closed:.closed_issues,due:.due_on}]' > "$OUT/milestones.json"

gh issue list -R "$REPO" --state open --limit 300 \
  --json number,title,labels,milestone,createdAt,assignees,body \
  --jq '[.[] | {number,title,labels:[.labels[].name],milestone:(.milestone.title//null),created:.createdAt[0:10],assignees:[.assignees[].login],body:(.body[0:500])}]' > "$OUT/open.json"

gh issue list -R "$REPO" --state closed --limit 30 \
  --json number,title,closedAt,milestone \
  --jq '[.[] | {number,title,closed:.closedAt[0:10],milestone:(.milestone.title//null)}]' > "$OUT/closed-recent.json"

gh pr list -R "$REPO" --state open --json number,title,headRefName,isDraft > "$OUT/prs.json"

jq -n --arg repo "$REPO" \
  --slurpfile o "$OUT/open.json" --slurpfile m "$OUT/milestones.json" --slurpfile p "$OUT/prs.json" '
  ($o[0]) as $open |
  {repo:$repo,
   open_issues:($open|length),
   open_prs:($p[0]|length),
   blocked:([$open[] | select(any(.labels[]; test("bloquead|blocked";"i")))]|length),
   no_milestone:([$open[] | select(.milestone==null)]|length),
   milestones_open:([$m[0][]|select(.state=="open")]|length),
   milestones_closed:([$m[0][]|select(.state=="closed")]|length)}' > "$OUT/stats.json"

cat "$OUT/stats.json"
