## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 10 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 9 runs are measured. Results are ranked by **median RPS** across the 9 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| apollo-gateway | — | — | — | — | — | — | — | benchmark run failed |
| apollo-router | — | — | — | — | — | — | — | benchmark run failed |
| apollo-router-nightly | — | — | — | — | — | — | — | benchmark run failed |
| caliban | — | — | — | — | — | — | — | benchmark run failed |
| cosmo | — | — | — | — | — | — | — | benchmark run failed |
| feddi-gateway | — | — | — | — | — | — | — | benchmark run failed |
| fusion-aot-11 | — | — | — | — | — | — | — | benchmark run failed |
| fusion-fed-aot-11 | — | — | — | — | — | — | — | benchmark run failed |
| fusion-fed-net-11 | — | — | — | — | — | — | — | benchmark run failed |
| fusion-net-11 | — | — | — | — | — | — | — | benchmark run failed |
| grafbase | — | — | — | — | — | — | — | benchmark run failed |
| hive-gateway | — | — | — | — | — | — | — | benchmark run failed |
| hive-gateway-router-runtime | — | — | — | — | — | — | — | benchmark run failed |
| hive-router | — | — | — | — | — | — | — | benchmark run failed |
| hive-router-nightly | — | — | — | — | — | — | — | benchmark run failed |
| nitro-router | — | — | — | — | — | — | — | benchmark run failed |
| nitro-router-fed | — | — | — | — | — | — | — | benchmark run failed |


### Details

No successful benchmark runs available for detailed output.

### Footnotes

- Benchmark hardware: unavailable in metadata.

