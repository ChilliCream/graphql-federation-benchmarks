# feddi-gateway

[feddi-gateway](https://github.com/feddi-dev/feddi-gateway) by [feddi](https://feddi.dev) is an open-source (Apache 2.0)
JVM-native gateway for the [GraphQL Federation spec](https://graphql.github.io/graphql-federation-spec/), built on
[GraphQL Java](https://github.com/graphql-java/graphql-java).

- `install.sh` builds the latest feddi release from source: the newest
  [`release/<version>` tag](https://github.com/feddi-dev/feddi-gateway/tags) on GitHub. The version (calver
  `YYYY-MM-DD-HHMM`) is reported in the results. `BENCH_GATEWAY_VERSION=<version>` builds a specific release.
- `start.sh` starts the gateway and uploads the subgraph schemas, which it composes at runtime.
- Subgraphs use alias batching (`batching: alias` in `subgraph-config/<name>/config.yaml`).
