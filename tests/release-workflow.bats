#!/usr/bin/env bats

setup() {
  PROJECT_ROOT=$(cd "$(dirname "$BATS_TEST_FILENAME")/.." && pwd)
  WORKFLOW="$PROJECT_ROOT/.github/workflows/deploy.yml"
  workflow=$(<"$WORKFLOW")
  dockerfile=$(<"$PROJECT_ROOT/Dockerfile")
}

@test "release check runs on semantic version tags and validates the project" {
  [[ "$workflow" == *'name: Release check'* ]]
  [[ "$workflow" == *'tags:'* ]]
  [[ "$workflow" == *'"v*.*.*"'* ]]
  [[ "$workflow" == *'npm run test:scripts'* ]]
  [[ "$workflow" == *'npm test'* ]]
  [[ "$workflow" == *'npm run lint'* ]]
  [[ "$workflow" == *'npm run build'* ]]
}

@test "release check requires the tag to be the origin/main tip" {
  [[ "$workflow" == *'git fetch --no-tags origin main'* ]]
  [[ "$workflow" == *'refs/remotes/origin/main)" == "$GITHUB_SHA"'* ]]
}

@test "release check requires the tag to match the package.json version" {
  [[ "$workflow" == *'${GITHUB_REF_NAME#v}'* ]]
  [[ "$workflow" == *'require("./package.json").version'* ]]
  [[ "$workflow" == *'"$tag_version" != "$package_version"'* ]]
}

@test "release check does not deploy" {
  [[ "$workflow" != *'deploy:'* ]]
  [[ "$workflow" != *'needs: validate'* ]]
  [[ "$workflow" != *'tailscale'* ]]
  [[ "$workflow" != *'dokploy'* ]]
  [[ "$workflow" != *'DOKPLOY'* ]]
  [[ "$workflow" != *'application.deploy'* ]]
  [[ "$workflow" != *'secrets.'* ]]
  [[ "$workflow" != *'environment:'* ]]
}

@test "release check no longer uses SSH or the legacy VPS scripts" {
  [[ "$workflow" != *'VPS_SSH_'* ]]
  [[ "$workflow" != *'ssh '* ]]
  [[ "$workflow" != *'deploy-vps.sh'* ]]
  [[ "$workflow" != *'verify-production.sh'* ]]
  [[ "$workflow" != *'git reset'* ]]
  [[ "$workflow" != *'git clean'* ]]
}

@test "build does not inject version metadata through the environment" {
  [[ "$workflow" != *'VITE_APP_VERSION'* ]]
  [[ "$workflow" != *'VITE_APP_COMMIT'* ]]
}

@test "Dockerfile builds without build arguments" {
  [[ "$dockerfile" != *'ARG VERSION'* ]]
  [[ "$dockerfile" != *'ARG VCS_REF'* ]]
  [[ "$dockerfile" != *'VITE_APP_VERSION'* ]]
  [[ "$dockerfile" != *'org.opencontainers.image.version'* ]]
  [[ "$dockerfile" != *'org.opencontainers.image.revision'* ]]
  [[ "$dockerfile" == *'org.opencontainers.image.source='* ]]
}
