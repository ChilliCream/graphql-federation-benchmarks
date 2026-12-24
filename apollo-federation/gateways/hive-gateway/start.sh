#!/usr/bin/env bash
set -Eeuo pipefail

FORK_ARGS=""
if [[ -n "${FORK:-}" ]]; then
  FORK_ARGS="--fork $FORK"
fi

# runs on the default executor, graphql-jit brings no gain with the current gateway
NODE_ENV=production npx hive-gateway supergraph "supergraph.graphql" --port 5220 $FORK_ARGS > ./gateway_log.txt 2>&1
