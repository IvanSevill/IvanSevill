#!/usr/bin/env bats

setup() {
  PROJECT_ROOT=$(cd "$(dirname "$BATS_TEST_FILENAME")/.." && pwd)
  WORKFLOW="$PROJECT_ROOT/.github/workflows/deploy.yml"
  workflow=$(<"$WORKFLOW")
}

@test "release workflow is gated by semantic version tags and validation" {
  [[ "$workflow" == *'tags:'* ]]
  [[ "$workflow" == *'"v*.*.*"'* ]]
  [[ "$workflow" == *'needs: validate'* ]]
  [[ "$workflow" == *'npm run test:scripts'* ]]
  [[ "$workflow" == *'npm test'* ]]
  [[ "$workflow" == *'npm run lint'* ]]
  [[ "$workflow" == *'npm run build'* ]]
}

@test "release workflow deploys through the Dokploy API over Tailscale" {
  [[ "$workflow" == *'tailscale/github-action@'* ]]
  [[ "$workflow" == *'tags: tag:ci'* ]]
  [[ "$workflow" == *'ping: ${{ secrets.VPS_TAILNET_HOST }}'* ]]
  [[ "$workflow" == *'dokploy.ivansevill.internal'* ]]
  [[ "$workflow" == *'--connect-to'* ]]
  [[ "$workflow" == *'/api/application.saveEnvironment'* ]]
  [[ "$workflow" == *'/api/application.deploy'* ]]
  [[ "$workflow" == *'secrets.DOKPLOY_API_KEY'* ]]
  [[ "$workflow" == *'vars.DOKPLOY_APPLICATION_ID'* ]]
  [[ "$workflow" == *'jq -n'* ]]
  [[ "$workflow" == *'VCS_REF=%s'* ]]
}

@test "release workflow verifies the released commit is live" {
  [[ "$workflow" == *'grep -qF -- "$GITHUB_SHA"'* ]]
  [[ "$workflow" == *'/healthz'* ]]
  [[ "$workflow" == *'deadline=$((SECONDS + 900))'* ]]
}

@test "release verification resolves the public site outside the tailnet DNS" {
  [[ "$workflow" == *'public_dns=(--doh-url https://1.1.1.1/dns-query)'* ]]
  [[ "$workflow" == *'curl "${public_dns[@]}" --fail --silent --show-error --location --connect-timeout 10 --max-time 15'* ]]
}

@test "release workflow no longer uses SSH or the legacy VPS scripts" {
  [[ "$workflow" != *'VPS_SSH_'* ]]
  [[ "$workflow" != *'ssh '* ]]
  [[ "$workflow" != *'deploy-vps.sh'* ]]
  [[ "$workflow" != *'verify-production.sh'* ]]
  [[ "$workflow" != *'git reset'* ]]
  [[ "$workflow" != *'git clean'* ]]
}
