#!/usr/bin/env bash
# Exercise the publishing step against a disposable file-only remote, without credentials.
set -euo pipefail
base=$(mktemp -d)
trap 'rm -rf "$base"' EXIT
export GIT_ALLOW_PROTOCOL=file
git init -q --bare "$base/remote.git"
git init -q -b main "$base/source"
git ls-files -co --exclude-standard -z | tar -cf - --null -T - | tar -xf - -C "$base/source"
cd "$base/source"
git config user.name "Workflow Test"
git config user.email "workflow-test@example.invalid"
git add .
git commit -qm source
git remote add origin "$base/remote.git"
target=refs/heads/codex/claude-directory-bundle
git push -q origin main HEAD:$target
export GITHUB_SHA GITHUB_REF=refs/heads/main
GITHUB_SHA=$(git rev-parse HEAD)
bash .github/scripts/publish-claude.sh
head1=$(git --git-dir="$base/remote.git" rev-parse "$target")
test "$(git rev-parse "$head1^")" = "$GITHUB_SHA"
test -z "$(git ls-tree -r --name-only "$head1" -- .github plugin.json gemini-extension.json)"
bash .github/scripts/publish-claude.sh
test "$head1" = "$(git --git-dir="$base/remote.git" rev-parse "$target")"
echo 'Test change' >> .github/claude/README.md
git commit -qam update
GITHUB_SHA=$(git rev-parse HEAD)
bash .github/scripts/publish-claude.sh
test "$head1" = "$(git --git-dir="$base/remote.git" rev-parse "$target")"
git push -q origin main
bash .github/scripts/publish-claude.sh
head2=$(git --git-dir="$base/remote.git" rev-parse "$target")
test "$(git rev-parse "$head2^")" = "$head1"
git show "$head2:README.md" |grep -Fx "Test change"
git diff --exit-code
echo "Release tests passed"
