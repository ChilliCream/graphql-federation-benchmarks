## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-fed-aot-11 | 16.8.3 | 6,071 | 6,094 | 6,062 | 0.2% | 76 MB | 12.8 KB |  |
| fusion-net-11 | 16.8.3 | 6,038 | 6,053 | 6,019 | 0.2% | 341 MB | 57.9 KB |  |
| fusion-fed-net-11 | 16.8.3 | 6,028 | 6,039 | 5,936 | 0.7% | 352 MB | 59.8 KB |  |
| fusion-aot-11 | 16.8.3 | 5,977 | 5,987 | 5,932 | 0.4% | 82 MB | 14.0 KB |  |
| nitro-router-fed | 16.8.3 | 5,961 | 6,014 | 5,885 | 0.9% | 105 MB | 18.0 KB |  |
| nitro-router | 16.8.3 | 5,945 | 6,019 | 5,904 | 0.8% | 109 MB | 18.8 KB |  |
| hive-router-nightly | v0.6.2-nightly.974ca37a | 5,421 | 5,429 | 5,408 | 0.2% | 82 MB | 15.6 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,389 | 5,415 | 5,361 | 0.4% | 2,304 MB | 437.8 KB |  |
| hive-router | v0.3.27 | 5,329 | 5,358 | 5,317 | 0.3% | 83 MB | 15.9 KB |  |
| grafbase | 0.53.5 | 2,005 | 2,008 | 1,992 | 0.4% | 99 MB | 50.7 KB |  |
| caliban | 3.2.1 | 1,646 | 1,648 | 1,642 | 0.2% | 5,823 MB | 3,622.6 KB |  |
| cosmo | 0.382.0 | 1,537 | 1,539 | 1,535 | 0.1% | 175 MB | 116.7 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,063 | 1,070 | 1,061 | 0.4% | 2,577 MB | 2,482.3 KB |  |
| apollo-router | v2.19.2 | 559 | 560 | 558 | 0.1% | 180 MB | 329.8 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.565184b0 | 546 | 547 | 546 | 0.1% | 170 MB | 318.8 KB |  |
| hive-gateway | 3.3.0 | 392 | 396 | 385 | 1.1% | 2,966 MB | 7,747.2 KB |  |
| apollo-gateway | 2.14.5 | 277 | 279 | 277 | 0.3% | 2,071 MB | 7,657.5 KB |  |


### Details

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2187039     ✗ 0     
     data_received..................: 64 GB   531 MB/s
     data_sent......................: 876 MB  7.3 MB/s
     http_req_blocked...............: avg=2.37µs   min=752ns    med=1.84µs  max=13.43ms  p(90)=2.81µs  p(95)=3.39µs   p(99.9)=27.72µs
     http_req_connecting............: avg=129ns    min=0s       med=0s      max=4.02ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.02ms   min=648.76µs med=7.09ms  max=274.15ms p(90)=13.54ms p(95)=16.69ms  p(99.9)=29.16ms
       { expected_response:true }...: avg=8.02ms   min=648.76µs med=7.09ms  max=274.15ms p(90)=13.54ms p(95)=16.69ms  p(99.9)=29.16ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 729113
     http_req_receiving.............: avg=103.26µs min=25.3µs   med=46.43µs max=56.67ms  p(90)=83.59µs p(95)=177.53µs p(99.9)=7.92ms 
     http_req_sending...............: avg=45.71µs  min=4.26µs   med=7.92µs  max=181.48ms p(90)=12.68µs p(95)=90.74µs  p(99.9)=5.96ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.87ms   min=577.34µs med=6.98ms  max=254.99ms p(90)=13.27ms p(95)=16.36ms  p(99.9)=28.47ms
     http_reqs......................: 729113  6071.396563/s
     iteration_duration.............: avg=8.22ms   min=913.45µs med=7.27ms  max=294.73ms p(90)=13.75ms p(95)=16.92ms  p(99.9)=29.45ms
     iterations.....................: 729013  6070.563853/s
     success_rate...................: 100.00% ✓ 729013      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2175171     ✗ 0     
     data_received..................: 64 GB   528 MB/s
     data_sent......................: 872 MB  7.3 MB/s
     http_req_blocked...............: avg=2.52µs   min=792ns    med=1.9µs   max=11.99ms  p(90)=2.86µs  p(95)=3.43µs   p(99.9)=27.79µs
     http_req_connecting............: avg=177ns    min=0s       med=0s      max=6.8ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.06ms   min=593.73µs med=7.14ms  max=273.86ms p(90)=13.7ms  p(95)=16.78ms  p(99.9)=29.18ms
       { expected_response:true }...: avg=8.06ms   min=593.73µs med=7.14ms  max=273.86ms p(90)=13.7ms  p(95)=16.78ms  p(99.9)=29.18ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 725157
     http_req_receiving.............: avg=104.56µs min=25.1µs   med=46.49µs max=112.4ms  p(90)=83.09µs p(95)=176.42µs p(99.9)=7.98ms 
     http_req_sending...............: avg=47.24µs  min=4.38µs   med=8.03µs  max=167.17ms p(90)=12.68µs p(95)=90.34µs  p(99.9)=6.29ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.91ms   min=558.28µs med=7.03ms  max=256.43ms p(90)=13.43ms p(95)=16.43ms  p(99.9)=28.49ms
     http_reqs......................: 725157  6038.727317/s
     iteration_duration.............: avg=8.26ms   min=877.11µs med=7.33ms  max=290.01ms p(90)=13.91ms p(95)=17.01ms  p(99.9)=29.48ms
     iterations.....................: 725057  6037.894569/s
     success_rate...................: 100.00% ✓ 725057      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2171382     ✗ 0     
     data_received..................: 63 GB   528 MB/s
     data_sent......................: 870 MB  7.2 MB/s
     http_req_blocked...............: avg=6.14µs  min=711ns    med=1.9µs   max=134.12ms p(90)=2.88µs  p(95)=3.46µs   p(99.9)=28.75µs
     http_req_connecting............: avg=3.69µs  min=0s       med=0s      max=133.96ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.07ms  min=629.83µs med=7.15ms  max=192.15ms p(90)=13.8ms  p(95)=16.78ms  p(99.9)=29.04ms
       { expected_response:true }...: avg=8.07ms  min=629.83µs med=7.15ms  max=192.15ms p(90)=13.8ms  p(95)=16.78ms  p(99.9)=29.04ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 723894
     http_req_receiving.............: avg=107.8µs min=24.06µs  med=47.25µs max=46.23ms  p(90)=84.82µs p(95)=180.89µs p(99.9)=8.41ms 
     http_req_sending...............: avg=48.26µs min=4.32µs   med=8.25µs  max=125.19ms p(90)=13.01µs p(95)=90.01µs  p(99.9)=6.65ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.92ms  min=552.55µs med=7.04ms  max=158.39ms p(90)=13.51ms p(95)=16.43ms  p(99.9)=28.46ms
     http_reqs......................: 723894  6028.250036/s
     iteration_duration.............: avg=8.28ms  min=891.31µs med=7.34ms  max=271.21ms p(90)=14.02ms p(95)=17.01ms  p(99.9)=29.36ms
     iterations.....................: 723794  6027.417283/s
     success_rate...................: 100.00% ✓ 723794      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2153058     ✗ 0     
     data_received..................: 63 GB   523 MB/s
     data_sent......................: 863 MB  7.2 MB/s
     http_req_blocked...............: avg=2.96µs   min=892ns    med=2.24µs max=12.57ms  p(90)=3.32µs  p(95)=3.9µs    p(99.9)=32.1µs 
     http_req_connecting............: avg=229ns    min=0s       med=0s     max=9.82ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.14ms   min=619.14µs med=7.17ms max=301.85ms p(90)=13.92ms p(95)=17.09ms  p(99.9)=30.22ms
       { expected_response:true }...: avg=8.14ms   min=619.14µs med=7.17ms max=301.85ms p(90)=13.92ms p(95)=17.09ms  p(99.9)=30.22ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 717786
     http_req_receiving.............: avg=110.28µs min=26.19µs  med=46.5µs max=63.41ms  p(90)=85.44µs p(95)=185.69µs p(99.9)=8.6ms  
     http_req_sending...............: avg=48.57µs  min=4.4µs    med=8.21µs max=237.84ms p(90)=13.15µs p(95)=93.58µs  p(99.9)=6.34ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.99ms   min=570.3µs  med=7.05ms max=298.77ms p(90)=13.63ms p(95)=16.73ms  p(99.9)=29.56ms
     http_reqs......................: 717786  5977.453434/s
     iteration_duration.............: avg=8.35ms   min=910.02µs med=7.36ms max=311.27ms p(90)=14.14ms p(95)=17.32ms  p(99.9)=30.55ms
     iterations.....................: 717686  5976.620671/s
     success_rate...................: 100.00% ✓ 717686      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2147364     ✗ 0     
     data_received..................: 63 GB   522 MB/s
     data_sent......................: 861 MB  7.2 MB/s
     http_req_blocked...............: avg=2.42µs  min=772ns    med=1.89µs max=6.81ms   p(90)=2.91µs  p(95)=3.49µs   p(99.9)=26.63µs
     http_req_connecting............: avg=119ns   min=0s       med=0s     max=3.43ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.17ms  min=660.27µs med=7.24ms max=269.43ms p(90)=13.69ms p(95)=16.92ms  p(99.9)=29.64ms
       { expected_response:true }...: avg=8.17ms  min=660.27µs med=7.24ms max=269.43ms p(90)=13.69ms p(95)=16.92ms  p(99.9)=29.64ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 715888
     http_req_receiving.............: avg=99.67µs min=25.87µs  med=46.1µs max=186.33ms p(90)=82.81µs p(95)=178.23µs p(99.9)=7.49ms 
     http_req_sending...............: avg=44.15µs min=4.19µs   med=7.92µs max=248.19ms p(90)=12.76µs p(95)=92.28µs  p(99.9)=5.56ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.03ms  min=591.44µs med=7.13ms max=268.86ms p(90)=13.43ms p(95)=16.62ms  p(99.9)=28.97ms
     http_reqs......................: 715888  5961.110896/s
     iteration_duration.............: avg=8.37ms  min=910.65µs med=7.42ms max=282.19ms p(90)=13.9ms  p(95)=17.14ms  p(99.9)=29.95ms
     iterations.....................: 715788  5960.278208/s
     success_rate...................: 100.00% ✓ 715788      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2141634     ✗ 0     
     data_received..................: 63 GB   520 MB/s
     data_sent......................: 858 MB  7.1 MB/s
     http_req_blocked...............: avg=2.47µs   min=802ns    med=1.96µs  max=7.82ms   p(90)=3.02µs  p(95)=3.59µs   p(99.9)=26.97µs
     http_req_connecting............: avg=136ns    min=0s       med=0s      max=4.22ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.2ms    min=622.4µs  med=7.25ms  max=279.01ms p(90)=13.8ms  p(95)=17.07ms  p(99.9)=29.7ms 
       { expected_response:true }...: avg=8.2ms    min=622.4µs  med=7.25ms  max=279.01ms p(90)=13.8ms  p(95)=17.07ms  p(99.9)=29.7ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 713978
     http_req_receiving.............: avg=100.38µs min=25.34µs  med=46.43µs max=159.21ms p(90)=80.53µs p(95)=180.54µs p(99.9)=7.37ms 
     http_req_sending...............: avg=43.23µs  min=4.44µs   med=8.2µs   max=166.13ms p(90)=13µs    p(95)=91.24µs  p(99.9)=5.22ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.05ms   min=572.98µs med=7.14ms  max=278.59ms p(90)=13.55ms p(95)=16.77ms  p(99.9)=29.31ms
     http_reqs......................: 713978  5945.335996/s
     iteration_duration.............: avg=8.39ms   min=906.49µs med=7.44ms  max=296.5ms  p(90)=14.01ms p(95)=17.3ms   p(99.9)=29.98ms
     iterations.....................: 713878  5944.503291/s
     success_rate...................: 100.00% ✓ 713878      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.2-nightly.974ca37a)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1953087     ✗ 0     
     data_received..................: 57 GB   474 MB/s
     data_sent......................: 783 MB  6.5 MB/s
     http_req_blocked...............: avg=2.61µs  min=851ns    med=2.02µs  max=8.55ms   p(90)=3.2µs   p(95)=3.84µs   p(99.9)=28.89µs
     http_req_connecting............: avg=152ns   min=0s       med=0s      max=4.09ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9ms     min=766.17µs med=8.08ms  max=267.76ms p(90)=13.93ms p(95)=17.47ms  p(99.9)=29.16ms
       { expected_response:true }...: avg=9ms     min=766.17µs med=8.08ms  max=267.76ms p(90)=13.93ms p(95)=17.47ms  p(99.9)=29.16ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 651129
     http_req_receiving.............: avg=97.12µs min=23.76µs  med=46.65µs max=170.65ms p(90)=88.71µs p(95)=188.07µs p(99.9)=7.15ms 
     http_req_sending...............: avg=43.95µs min=4.23µs   med=8.41µs  max=156.15ms p(90)=14.35µs p(95)=101.94µs p(99.9)=5.05ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.86ms  min=688.8µs  med=7.99ms  max=267.52ms p(90)=13.64ms p(95)=17.17ms  p(99.9)=28.43ms
     http_reqs......................: 651129  5421.281932/s
     iteration_duration.............: avg=9.2ms   min=1.19ms   med=8.26ms  max=277.09ms p(90)=14.15ms p(95)=17.7ms   p(99.9)=29.47ms
     iterations.....................: 651029  5420.449335/s
     success_rate...................: 100.00% ✓ 651029      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: feddi-gateway (HotChocolate subgraphs) (2026-11-22-1912)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1941381     ✗ 0     
     data_received..................: 57 GB   471 MB/s
     data_sent......................: 778 MB  6.5 MB/s
     http_req_blocked...............: avg=2.89µs   min=912ns    med=2.37µs  max=8.1ms    p(90)=3.64µs  p(95)=4.3µs    p(99.9)=34.04µs
     http_req_connecting............: avg=72ns     min=0s       med=0s      max=3.08ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.06ms   min=685.05µs med=7.95ms  max=280.33ms p(90)=15.03ms p(95)=18.65ms  p(99.9)=32.04ms
       { expected_response:true }...: avg=9.06ms   min=685.05µs med=7.95ms  max=280.33ms p(90)=15.03ms p(95)=18.65ms  p(99.9)=32.04ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 647227
     http_req_receiving.............: avg=112.01µs min=24.72µs  med=46.97µs max=119.8ms  p(90)=89.99µs p(95)=209.06µs p(99.9)=8.06ms 
     http_req_sending...............: avg=45.29µs  min=4.38µs   med=8.72µs  max=138.72ms p(90)=14.58µs p(95)=106.55µs p(99.9)=5.47ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.9ms    min=629.11µs med=7.82ms  max=267.7ms  p(90)=14.74ms p(95)=18.34ms  p(99.9)=31.3ms 
     http_reqs......................: 647227  5389.251245/s
     iteration_duration.............: avg=9.26ms   min=1.01ms   med=8.15ms  max=288.81ms p(90)=15.25ms p(95)=18.88ms  p(99.9)=32.38ms
     iterations.....................: 647127  5388.418577/s
     success_rate...................: 100.00% ✓ 647127      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router (HotChocolate subgraphs) (v0.3.27)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1920000     ✗ 0     
     data_received..................: 56 GB   466 MB/s
     data_sent......................: 769 MB  6.4 MB/s
     http_req_blocked...............: avg=2.59µs  min=802ns    med=1.98µs  max=8.58ms   p(90)=3.12µs  p(95)=3.73µs   p(99.9)=28.07µs
     http_req_connecting............: avg=143ns   min=0s       med=0s      max=3.5ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.16ms  min=772.57µs med=8.29ms  max=273.71ms p(90)=14.03ms p(95)=17.47ms  p(99.9)=28.94ms
       { expected_response:true }...: avg=9.16ms  min=772.57µs med=8.29ms  max=273.71ms p(90)=14.03ms p(95)=17.47ms  p(99.9)=28.94ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 640100
     http_req_receiving.............: avg=93.42µs min=24.42µs  med=46.76µs max=199.43ms p(90)=88.42µs p(95)=186.97µs p(99.9)=6.31ms 
     http_req_sending...............: avg=43.45µs min=4.38µs   med=8.42µs  max=93.15ms  p(90)=14.41µs p(95)=101.53µs p(99.9)=5.14ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.03ms  min=694.45µs med=8.2ms   max=250.91ms p(90)=13.76ms p(95)=17.18ms  p(99.9)=28.38ms
     http_reqs......................: 640100  5329.570268/s
     iteration_duration.............: avg=9.36ms  min=1.19ms   med=8.47ms  max=288.28ms p(90)=14.25ms p(95)=17.7ms   p(99.9)=29.3ms 
     iterations.....................: 640000  5328.737652/s
     success_rate...................: 100.00% ✓ 640000      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: grafbase (HotChocolate subgraphs) (0.53.5)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 723003      ✗ 0     
     data_received..................: 21 GB   176 MB/s
     data_sent......................: 290 MB  2.4 MB/s
     http_req_blocked...............: avg=3.05µs  min=801ns   med=2.27µs  max=3.89ms   p(90)=3.93µs   p(95)=4.86µs   p(99.9)=36.59µs
     http_req_connecting............: avg=376ns   min=0s      med=0s      max=3.85ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=24.67ms min=1.61ms  med=24.43ms max=304.36ms p(90)=29.55ms  p(95)=31.26ms  p(99.9)=41.2ms 
       { expected_response:true }...: avg=24.67ms min=1.61ms  med=24.43ms max=304.36ms p(90)=29.55ms  p(95)=31.26ms  p(99.9)=41.2ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 241101
     http_req_receiving.............: avg=77.14µs min=27.42µs med=59.14µs max=101.32ms p(90)=105.53µs p(95)=138.37µs p(99.9)=1.1ms  
     http_req_sending...............: avg=27.23µs min=4.56µs  med=10.13µs max=74.13ms  p(90)=18.66µs  p(95)=30.32µs  p(99.9)=1.04ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=24.56ms min=1.52ms  med=24.33ms max=303.84ms p(90)=29.44ms  p(95)=31.15ms  p(99.9)=40.92ms
     http_reqs......................: 241101  2005.418929/s
     iteration_duration.............: avg=24.88ms min=9.47ms  med=24.63ms max=314.42ms p(90)=29.75ms  p(95)=31.47ms  p(99.9)=41.48ms
     iterations.....................: 241001  2004.587154/s
     success_rate...................: 100.00% ✓ 241001      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: caliban (HotChocolate subgraphs) (3.2.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 593544      ✗ 0     
     data_received..................: 17 GB   144 MB/s
     data_sent......................: 238 MB  2.0 MB/s
     http_req_blocked...............: avg=3.43µs  min=1µs     med=2.58µs  max=9.01ms   p(90)=3.95µs  p(95)=4.56µs   p(99.9)=30.97µs 
     http_req_connecting............: avg=529ns   min=0s      med=0s      max=5.06ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=30.1ms  min=1.69ms  med=29.23ms max=284.47ms p(90)=42.8ms  p(95)=47.29ms  p(99.9)=72.17ms 
       { expected_response:true }...: avg=30.1ms  min=1.69ms  med=29.23ms max=284.47ms p(90)=42.8ms  p(95)=47.29ms  p(99.9)=72.17ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 197948
     http_req_receiving.............: avg=68.05µs min=27.45µs med=56.68µs max=116.25ms p(90)=88.44µs p(95)=101.87µs p(99.9)=842.71µs
     http_req_sending...............: avg=21.75µs min=4.62µs  med=10.76µs max=111.51ms p(90)=15.47µs p(95)=18.77µs  p(99.9)=786.37µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=30.01ms min=1.6ms   med=29.14ms max=268.83ms p(90)=42.71ms p(95)=47.2ms   p(99.9)=72.07ms 
     http_reqs......................: 197948  1646.39236/s
     iteration_duration.............: avg=30.31ms min=4.65ms  med=29.43ms max=293.72ms p(90)=43ms    p(95)=47.49ms  p(99.9)=72.77ms 
     iterations.....................: 197848  1645.560631/s
     success_rate...................: 100.00% ✓ 197848      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: cosmo (HotChocolate subgraphs) (0.382.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 554271      ✗ 0     
     data_received..................: 16 GB   135 MB/s
     data_sent......................: 222 MB  1.8 MB/s
     http_req_blocked...............: avg=3µs     min=891ns   med=2.17µs  max=4.15ms   p(90)=3.61µs  p(95)=4.29µs   p(99.9)=31.9µs  
     http_req_connecting............: avg=522ns   min=0s      med=0s      max=4.1ms    p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.25ms min=1.83ms  med=31.39ms max=288.47ms p(90)=47.16ms p(95)=52.08ms  p(99.9)=75.5ms  
       { expected_response:true }...: avg=32.25ms min=1.83ms  med=31.39ms max=288.47ms p(90)=47.16ms p(95)=52.08ms  p(99.9)=75.5ms  
     http_req_failed................: 0.00%   ✓ 0           ✗ 184857
     http_req_receiving.............: avg=68.28µs min=25.25µs med=57.9µs  max=74.73ms  p(90)=93µs    p(95)=107.68µs p(99.9)=670.69µs
     http_req_sending...............: avg=20.4µs  min=4.57µs  med=10.02µs max=73.44ms  p(90)=15.95µs p(95)=19.52µs  p(99.9)=752.63µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.16ms min=1.78ms  med=31.31ms max=278.86ms p(90)=47.07ms p(95)=52ms     p(99.9)=75.43ms 
     http_reqs......................: 184857  1537.304739/s
     iteration_duration.............: avg=32.46ms min=3.75ms  med=31.59ms max=300.73ms p(90)=47.35ms p(95)=52.27ms  p(99.9)=75.93ms 
     iterations.....................: 184757  1536.473121/s
     success_rate...................: 100.00% ✓ 184757      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway-router-runtime (HotChocolate subgraphs) (3.3.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 383469      ✗ 0     
     data_received..................: 11 GB   93 MB/s
     data_sent......................: 154 MB  1.3 MB/s
     http_req_blocked...............: avg=3.84µs  min=1.1µs   med=2.85µs  max=4.01ms   p(90)=4.31µs  p(95)=4.98µs   p(99.9)=38µs    
     http_req_connecting............: avg=718ns   min=0s      med=0s      max=3.97ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=46.69ms min=1.94ms  med=41.55ms max=295.16ms p(90)=63.25ms p(95)=70.69ms  p(99.9)=135.43ms
       { expected_response:true }...: avg=46.69ms min=1.94ms  med=41.55ms max=295.16ms p(90)=63.25ms p(95)=70.69ms  p(99.9)=135.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 127923
     http_req_receiving.............: avg=73.64µs min=26.56µs med=61.12µs max=205.25ms p(90)=93.05µs p(95)=105.01µs p(99.9)=658.25µs
     http_req_sending...............: avg=21.66µs min=5.07µs  med=12.29µs max=105.72ms p(90)=18.03µs p(95)=20.62µs  p(99.9)=677.53µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.59ms min=1.86ms  med=41.46ms max=282.05ms p(90)=63.16ms p(95)=70.58ms  p(99.9)=135ms   
     http_reqs......................: 127923  1063.175131/s
     iteration_duration.............: avg=46.94ms min=10.23ms med=41.76ms max=302.63ms p(90)=63.46ms p(95)=70.9ms   p(99.9)=136.47ms
     iterations.....................: 127823  1062.344026/s
     success_rate...................: 100.00% ✓ 127823      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router (HotChocolate subgraphs) (v2.19.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 201903     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 81 MB   672 kB/s
     http_req_blocked...............: avg=4.37µs  min=1.06µs  med=2.8µs   max=3.82ms   p(90)=4.26µs   p(95)=4.8µs    p(99.9)=47.15µs 
     http_req_connecting............: avg=1.36µs  min=0s      med=0s      max=3.77ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=88.79ms min=4.06ms  med=88.21ms max=306.98ms p(90)=109.46ms p(95)=115.8ms  p(99.9)=150.14ms
       { expected_response:true }...: avg=88.79ms min=4.06ms  med=88.21ms max=306.98ms p(90)=109.46ms p(95)=115.8ms  p(99.9)=150.14ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 67401
     http_req_receiving.............: avg=78.67µs min=28.73µs med=73.03µs max=68.68ms  p(90)=104.99µs p(95)=116.83µs p(99.9)=530.9µs 
     http_req_sending...............: avg=23.33µs min=5.11µs  med=14.31µs max=169.13ms p(90)=19.73µs  p(95)=21.53µs  p(99.9)=520.14µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=88.68ms min=3.97ms  med=88.11ms max=306.83ms p(90)=109.36ms p(95)=115.71ms p(99.9)=149.15ms
     http_reqs......................: 67401   559.200713/s
     iteration_duration.............: avg=89.16ms min=20.88ms med=88.47ms max=334.22ms p(90)=109.7ms  p(95)=116.04ms p(99.9)=151.35ms
     iterations.....................: 67301   558.37105/s
     success_rate...................: 100.00% ✓ 67301      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.565184b0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 197262     ✗ 0    
     data_received..................: 5.8 GB  48 MB/s
     data_sent......................: 79 MB   656 kB/s
     http_req_blocked...............: avg=4.53µs  min=1.05µs  med=2.63µs  max=4.43ms   p(90)=3.95µs   p(95)=4.45µs   p(99.9)=44.02µs 
     http_req_connecting............: avg=1.7µs   min=0s      med=0s      max=4.39ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=90.9ms  min=3.93ms  med=89.72ms max=334.57ms p(90)=117.08ms p(95)=125.52ms p(99.9)=162.6ms 
       { expected_response:true }...: avg=90.9ms  min=3.93ms  med=89.72ms max=334.57ms p(90)=117.08ms p(95)=125.52ms p(99.9)=162.6ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 65854
     http_req_receiving.............: avg=77.79µs min=29.39µs med=70.2µs  max=137.59ms p(90)=99.94µs  p(95)=111.82µs p(99.9)=452.29µs
     http_req_sending...............: avg=24.54µs min=4.98µs  med=13.18µs max=170.95ms p(90)=18.17µs  p(95)=19.79µs  p(99.9)=502.16µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=90.79ms min=3.85ms  med=89.62ms max=334.01ms p(90)=116.97ms p(95)=125.35ms p(99.9)=161.75ms
     http_reqs......................: 65854   546.388203/s
     iteration_duration.............: avg=91.26ms min=23.9ms  med=89.97ms max=342.59ms p(90)=117.33ms p(95)=125.77ms p(99.9)=164.09ms
     iterations.....................: 65754   545.558506/s
     success_rate...................: 100.00% ✓ 65754      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway (HotChocolate subgraphs) (3.3.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 141789     ✗ 0    
     data_received..................: 4.1 GB  34 MB/s
     data_sent......................: 57 MB   471 kB/s
     http_req_blocked...............: avg=4.67µs   min=1.04µs  med=2.37µs   max=4.14ms   p(90)=3.81µs   p(95)=4.34µs   p(99.9)=359.09µs
     http_req_connecting............: avg=2.01µs   min=0s      med=0s       max=4.1ms    p(90)=0s       p(95)=0s       p(99.9)=339.32µs
     http_req_duration..............: avg=126.53ms min=5.03ms  med=121.05ms max=353.64ms p(90)=141.17ms p(95)=152.19ms p(99.9)=304.09ms
       { expected_response:true }...: avg=126.53ms min=5.03ms  med=121.05ms max=353.64ms p(90)=141.17ms p(95)=152.19ms p(99.9)=304.09ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 47363
     http_req_receiving.............: avg=71.29µs  min=29.53µs med=63.36µs  max=10.05ms  p(90)=95.69µs  p(95)=108.07µs p(99.9)=533µs   
     http_req_sending...............: avg=16.25µs  min=5.16µs  med=11.89µs  max=35.17ms  p(90)=17.25µs  p(95)=18.81µs  p(99.9)=466.1µs 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=126.44ms min=4.91ms  med=120.96ms max=353.55ms p(90)=141.1ms  p(95)=152.11ms p(99.9)=304.02ms
     http_reqs......................: 47363   392.152657/s
     iteration_duration.............: avg=127.01ms min=35.44ms med=121.27ms max=353.8ms  p(90)=141.43ms p(95)=152.47ms p(99.9)=305.25ms
     iterations.....................: 47263   391.324684/s
     success_rate...................: 100.00% ✓ 47263      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-gateway (HotChocolate subgraphs) (2.14.5)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 100326     ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   333 kB/s
     http_req_blocked...............: avg=6.65µs   min=1.44µs  med=3.47µs   max=3.93ms   p(90)=4.84µs   p(95)=5.4µs    p(99.9)=1.48ms  
     http_req_connecting............: avg=2.93µs   min=0s      med=0s       max=3.89ms   p(90)=0s       p(95)=0s       p(99.9)=1.46ms  
     http_req_duration..............: avg=178.68ms min=7.36ms  med=172.72ms max=396.79ms p(90)=202.12ms p(95)=206.7ms  p(99.9)=276.24ms
       { expected_response:true }...: avg=178.68ms min=7.36ms  med=172.72ms max=396.79ms p(90)=202.12ms p(95)=206.7ms  p(99.9)=276.24ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33542
     http_req_receiving.............: avg=91.25µs  min=36.45µs med=84.56µs  max=70.76ms  p(90)=114.87µs p(95)=125.89µs p(99.9)=555.02µs
     http_req_sending...............: avg=26.93µs  min=6.36µs  med=16.91µs  max=69.04ms  p(90)=21.39µs  p(95)=23.18µs  p(99.9)=483.58µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=178.56ms min=7.3ms   med=172.61ms max=385.65ms p(90)=202.01ms p(95)=206.58ms p(99.9)=276.15ms
     http_reqs......................: 33542   277.38687/s
     iteration_duration.............: avg=179.5ms  min=48.77ms med=173.01ms max=405.19ms p(90)=202.4ms  p(95)=207ms    p(99.9)=277.46ms
     iterations.....................: 33442   276.559887/s
     success_rate...................: 100.00% ✓ 33442      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

