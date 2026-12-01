## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-nightly-net-11 | 16.8.0-p.25 | 5,625 | 5,687 | 5,586 | 0.7% | 345 MB | 62.7 KB |  |
| nitro-router-fed | 16.8.0-p.25 | 5,554 | 5,566 | 5,511 | 0.4% | 138 MB | 25.5 KB |  |
| fusion-nightly-aot-11 | 16.8.0-p.25 | 5,547 | 5,573 | 5,542 | 0.2% | 93 MB | 17.1 KB |  |
| nitro-router | 16.8.0-p.25 | 5,502 | 5,519 | 5,489 | 0.2% | 125 MB | 23.2 KB |  |
| fusion-nightly-fed-aot-11 | 16.8.0-p.25 | 5,500 | 5,550 | 5,485 | 0.5% | 88 MB | 16.4 KB |  |
| fusion-net-11 | 16.7.8 | 5,443 | 5,451 | 5,438 | 0.1% | 363 MB | 68.2 KB |  |
| fusion-fed-net-11 | 16.7.8 | 5,406 | 5,441 | 5,392 | 0.4% | 371 MB | 70.2 KB |  |
| fusion-nightly-fed-net-11 | 16.8.0-p.25 | 5,391 | 5,442 | 5,348 | 0.7% | 344 MB | 65.4 KB |  |
| fusion-aot-11 | 16.7.8 | 5,259 | 5,266 | 5,257 | 0.1% | 121 MB | 23.5 KB |  |
| fusion-fed-aot-11 | 16.7.8 | 5,172 | 5,195 | 5,169 | 0.2% | 114 MB | 22.6 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,088 | 5,094 | 5,083 | 0.1% | 2,316 MB | 466.2 KB |  |
| hive-router-nightly | v0.3.21-nightly.de73d7f3 | 4,690 | 4,710 | 4,675 | 0.3% | 92 MB | 20.0 KB |  |
| hive-router | v0.3.21 | 4,594 | 4,644 | 4,587 | 0.6% | 93 MB | 20.8 KB |  |
| grafbase | 0.53.5 | 1,888 | 1,894 | 1,876 | 0.4% | 111 MB | 60.3 KB |  |
| cosmo | 0.378.1 | 1,478 | 1,480 | 1,475 | 0.1% | 165 MB | 114.1 KB |  |
| caliban | 3.2.1 | 1,469 | 1,472 | 1,468 | 0.1% | 5,816 MB | 4,054.3 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 619 | 621 | 616 | 0.3% | 2,617 MB | 4,329.0 KB |  |
| apollo-router | v2.19.1 | 535 | 536 | 534 | 0.1% | 177 MB | 337.8 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.c39036c7 | 518 | 529 | 515 | 1.1% | 197 MB | 388.8 KB |  |
| hive-gateway | 2.15.10 | 305 | 306 | 304 | 0.3% | 3,189 MB | 10,706.2 KB |  |
| apollo-gateway | 2.14.4 | 271 | 272 | 271 | 0.2% | 2,167 MB | 8,189.8 KB |  |


### Details

<details>
  <summary>Summary for: fusion-nightly-net-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2026671     ✗ 0     
     data_received..................: 59 GB   492 MB/s
     data_sent......................: 812 MB  6.8 MB/s
     http_req_blocked...............: avg=2.96µs  min=892ns    med=2.35µs  max=9.53ms   p(90)=3.51µs  p(95)=4.15µs   p(99.9)=30.79µs
     http_req_connecting............: avg=128ns   min=0s       med=0s      max=3.49ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.67ms  min=737.74µs med=7.68ms  max=274.83ms p(90)=14.2ms  p(95)=17.57ms  p(99.9)=30.31ms
       { expected_response:true }...: avg=8.67ms  min=737.74µs med=7.68ms  max=274.83ms p(90)=14.2ms  p(95)=17.57ms  p(99.9)=30.31ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 675657
     http_req_receiving.............: avg=98.41µs min=25.34µs  med=47.49µs max=21.13ms  p(90)=88.32µs p(95)=189.24µs p(99.9)=6.81ms 
     http_req_sending...............: avg=46.28µs min=4.13µs   med=8.73µs  max=190.82ms p(90)=14.33µs p(95)=99.08µs  p(99.9)=5.62ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.52ms  min=692.92µs med=7.57ms  max=265.72ms p(90)=13.94ms p(95)=17.26ms  p(99.9)=29.85ms
     http_reqs......................: 675657  5625.693151/s
     iteration_duration.............: avg=8.87ms  min=925.18µs med=7.87ms  max=283.6ms  p(90)=14.42ms p(95)=17.79ms  p(99.9)=30.58ms
     iterations.....................: 675557  5624.860525/s
     success_rate...................: 100.00% ✓ 675557      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2001282     ✗ 0     
     data_received..................: 58 GB   486 MB/s
     data_sent......................: 802 MB  6.7 MB/s
     http_req_blocked...............: avg=2.38µs  min=771ns    med=1.85µs  max=6.98ms   p(90)=2.89µs  p(95)=3.45µs   p(99.9)=27.1µs 
     http_req_connecting............: avg=134ns   min=0s       med=0s      max=3.5ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.79ms  min=788.2µs  med=7.87ms  max=275.37ms p(90)=14.05ms p(95)=17.21ms  p(99.9)=29.46ms
       { expected_response:true }...: avg=8.79ms  min=788.2µs  med=7.87ms  max=275.37ms p(90)=14.05ms p(95)=17.21ms  p(99.9)=29.46ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 667194
     http_req_receiving.............: avg=97.07µs min=25.09µs  med=45.86µs max=235.72ms p(90)=85.77µs p(95)=184.19µs p(99.9)=6.23ms 
     http_req_sending...............: avg=41.65µs min=4.29µs   med=7.88µs  max=52.61ms  p(90)=13.27µs p(95)=96.2µs   p(99.9)=4.95ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.65ms  min=724.29µs med=7.77ms  max=274.77ms p(90)=13.82ms p(95)=16.92ms  p(99.9)=28.92ms
     http_reqs......................: 667194  5554.981764/s
     iteration_duration.............: avg=8.98ms  min=1.16ms   med=8.06ms  max=286.97ms p(90)=14.26ms p(95)=17.43ms  p(99.9)=29.79ms
     iterations.....................: 667094  5554.149175/s
     success_rate...................: 100.00% ✓ 667094      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-aot-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1998660     ✗ 0     
     data_received..................: 58 GB   485 MB/s
     data_sent......................: 801 MB  6.7 MB/s
     http_req_blocked...............: avg=2.92µs  min=982ns    med=2.37µs  max=7.01ms   p(90)=3.54µs  p(95)=4.17µs   p(99.9)=33.2µs 
     http_req_connecting............: avg=131ns   min=0s       med=0s      max=3.45ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.79ms  min=777.51µs med=7.8ms   max=265.75ms p(90)=14.34ms p(95)=17.73ms  p(99.9)=30.81ms
       { expected_response:true }...: avg=8.79ms  min=777.51µs med=7.8ms   max=265.75ms p(90)=14.34ms p(95)=17.73ms  p(99.9)=30.81ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 666320
     http_req_receiving.............: avg=99.82µs min=25.02µs  med=46.66µs max=178.54ms p(90)=88.44µs p(95)=192.17µs p(99.9)=6.92ms 
     http_req_sending...............: avg=44.11µs min=4.65µs   med=8.61µs  max=159.54ms p(90)=14.33µs p(95)=100.65µs p(99.9)=5.18ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.65ms  min=722.36µs med=7.69ms  max=265.21ms p(90)=14.09ms p(95)=17.43ms  p(99.9)=30.27ms
     http_reqs......................: 666320  5547.919115/s
     iteration_duration.............: avg=8.99ms  min=1.09ms   med=7.99ms  max=310.89ms p(90)=14.56ms p(95)=17.96ms  p(99.9)=31.09ms
     iterations.....................: 666220  5547.086494/s
     success_rate...................: 100.00% ✓ 666220      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1982130     ✗ 0     
     data_received..................: 58 GB   481 MB/s
     data_sent......................: 794 MB  6.6 MB/s
     http_req_blocked...............: avg=3.97µs  min=882ns    med=2.32µs  max=227.98ms p(90)=3.54µs  p(95)=4.19µs   p(99.9)=33.66µs
     http_req_connecting............: avg=867ns   min=0s       med=0s      max=39.06ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.86ms  min=778.4µs  med=7.85ms  max=305.06ms p(90)=14.43ms p(95)=17.96ms  p(99.9)=30.94ms
       { expected_response:true }...: avg=8.86ms  min=778.4µs  med=7.85ms  max=305.06ms p(90)=14.43ms p(95)=17.96ms  p(99.9)=30.94ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 660810
     http_req_receiving.............: avg=99.41µs min=24.64µs  med=46.77µs max=51.73ms  p(90)=90.24µs p(95)=198.88µs p(99.9)=6.63ms 
     http_req_sending...............: avg=48.76µs min=4.4µs    med=8.59µs  max=199.33ms p(90)=14.55µs p(95)=103.23µs p(99.9)=5.34ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.72ms  min=733.74µs med=7.74ms  max=214.81ms p(90)=14.15ms p(95)=17.64ms  p(99.9)=30.35ms
     http_reqs......................: 660810  5502.082144/s
     iteration_duration.............: avg=9.07ms  min=1.15ms   med=8.04ms  max=353.77ms p(90)=14.64ms p(95)=18.19ms  p(99.9)=31.29ms
     iterations.....................: 660710  5501.249517/s
     success_rate...................: 100.00% ✓ 660710      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-aot-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1981668     ✗ 0     
     data_received..................: 58 GB   481 MB/s
     data_sent......................: 794 MB  6.6 MB/s
     http_req_blocked...............: avg=2.52µs  min=791ns    med=1.96µs  max=9.42ms   p(90)=3.08µs  p(95)=3.7µs    p(99.9)=27.33µs
     http_req_connecting............: avg=144ns   min=0s       med=0s      max=3.99ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.87ms  min=798.77µs med=7.91ms  max=266.26ms p(90)=14.28ms p(95)=17.59ms  p(99.9)=30.12ms
       { expected_response:true }...: avg=8.87ms  min=798.77µs med=7.91ms  max=266.26ms p(90)=14.28ms p(95)=17.59ms  p(99.9)=30.12ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 660656
     http_req_receiving.............: avg=94.53µs min=25.79µs  med=46.42µs max=179.35ms p(90)=87.13µs p(95)=184.53µs p(99.9)=6.26ms 
     http_req_sending...............: avg=42.96µs min=4.57µs   med=8.26µs  max=162.62ms p(90)=13.93µs p(95)=98.51µs  p(99.9)=5.03ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.73ms  min=739.49µs med=7.81ms  max=257.83ms p(90)=14.04ms p(95)=17.29ms  p(99.9)=29.74ms
     http_reqs......................: 660656  5500.702544/s
     iteration_duration.............: avg=9.07ms  min=1.18ms   med=8.1ms   max=286.86ms p(90)=14.49ms p(95)=17.81ms  p(99.9)=30.4ms 
     iterations.....................: 660556  5499.869932/s
     success_rate...................: 100.00% ✓ 660556      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1961106     ✗ 0     
     data_received..................: 57 GB   476 MB/s
     data_sent......................: 786 MB  6.5 MB/s
     http_req_blocked...............: avg=2.8µs   min=772ns    med=1.88µs max=76.59ms  p(90)=2.97µs  p(95)=3.57µs   p(99.9)=26.82µs
     http_req_connecting............: avg=499ns   min=0s       med=0s     max=60.61ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.97ms  min=804.27µs med=8.08ms max=258.96ms p(90)=14.42ms p(95)=17.48ms  p(99.9)=30.02ms
       { expected_response:true }...: avg=8.97ms  min=804.27µs med=8.08ms max=258.96ms p(90)=14.42ms p(95)=17.48ms  p(99.9)=30.02ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 653802
     http_req_receiving.............: avg=92.63µs min=24.95µs  med=45.5µs max=21.86ms  p(90)=86.18µs p(95)=189.33µs p(99.9)=6.06ms 
     http_req_sending...............: avg=39.52µs min=4.17µs   med=7.9µs  max=92.85ms  p(90)=13.28µs p(95)=97.03µs  p(99.9)=4.49ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.84ms  min=737.41µs med=7.97ms max=256.98ms p(90)=14.21ms p(95)=17.23ms  p(99.9)=29.61ms
     http_reqs......................: 653802  5443.532135/s
     iteration_duration.............: avg=9.16ms  min=1.1ms    med=8.26ms max=303.58ms p(90)=14.63ms p(95)=17.7ms   p(99.9)=30.39ms
     iterations.....................: 653702  5442.699538/s
     success_rate...................: 100.00% ✓ 653702      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1947663     ✗ 0     
     data_received..................: 57 GB   473 MB/s
     data_sent......................: 781 MB  6.5 MB/s
     http_req_blocked...............: avg=3.67µs  min=801ns    med=2.29µs  max=39.23ms  p(90)=3.54µs  p(95)=4.18µs  p(99.9)=32.74µs
     http_req_connecting............: avg=884ns   min=0s       med=0s      max=36.56ms  p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=9.03ms  min=793.75µs med=8.06ms  max=257.3ms  p(90)=14.56ms p(95)=17.85ms p(99.9)=30.49ms
       { expected_response:true }...: avg=9.03ms  min=793.75µs med=8.06ms  max=257.3ms  p(90)=14.56ms p(95)=17.85ms p(99.9)=30.49ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 649321
     http_req_receiving.............: avg=95.48µs min=24.23µs  med=46.41µs max=162.61ms p(90)=88.44µs p(95)=194.3µs p(99.9)=6.3ms  
     http_req_sending...............: avg=45.04µs min=4.44µs   med=8.64µs  max=135.01ms p(90)=14.64µs p(95)=102.6µs p(99.9)=5.27ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=8.89ms  min=747.96µs med=7.95ms  max=255.29ms p(90)=14.32ms p(95)=17.57ms p(99.9)=29.97ms
     http_reqs......................: 649321  5406.024455/s
     iteration_duration.............: avg=9.23ms  min=1.19ms   med=8.25ms  max=272.48ms p(90)=14.77ms p(95)=18.07ms p(99.9)=30.8ms 
     iterations.....................: 649221  5405.191889/s
     success_rate...................: 100.00% ✓ 649221      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-net-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1942287     ✗ 0     
     data_received..................: 57 GB   472 MB/s
     data_sent......................: 778 MB  6.5 MB/s
     http_req_blocked...............: avg=2.97µs  min=912ns    med=2.33µs  max=9.2ms    p(90)=3.51µs  p(95)=4.15µs   p(99.9)=32.98µs
     http_req_connecting............: avg=141ns   min=0s       med=0s      max=3.98ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.05ms  min=776.03µs med=8.05ms  max=263.29ms p(90)=14.63ms p(95)=17.97ms  p(99.9)=31ms   
       { expected_response:true }...: avg=9.05ms  min=776.03µs med=8.05ms  max=263.29ms p(90)=14.63ms p(95)=17.97ms  p(99.9)=31ms   
     http_req_failed................: 0.00%   ✓ 0           ✗ 647529
     http_req_receiving.............: avg=98.73µs min=25.26µs  med=48.55µs max=170.86ms p(90)=90.88µs p(95)=196.7µs  p(99.9)=6.32ms 
     http_req_sending...............: avg=45.24µs min=4.34µs   med=8.51µs  max=205.55ms p(90)=14.5µs  p(95)=103.07µs p(99.9)=5.4ms  
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.91ms  min=715.93µs med=7.94ms  max=262.88ms p(90)=14.38ms p(95)=17.66ms  p(99.9)=30.48ms
     http_reqs......................: 647529  5391.172134/s
     iteration_duration.............: avg=9.25ms  min=1.17ms   med=8.24ms  max=281.39ms p(90)=14.85ms p(95)=18.2ms   p(99.9)=31.26ms
     iterations.....................: 647429  5390.339558/s
     success_rate...................: 100.00% ✓ 647429      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1894752     ✗ 0     
     data_received..................: 55 GB   460 MB/s
     data_sent......................: 759 MB  6.3 MB/s
     http_req_blocked...............: avg=2.52µs  min=781ns    med=1.89µs  max=10.71ms  p(90)=3.07µs  p(95)=3.68µs   p(99.9)=28.39µs
     http_req_connecting............: avg=137ns   min=0s       med=0s      max=3.47ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.29ms  min=848.56µs med=8.39ms  max=262.52ms p(90)=14.86ms p(95)=17.98ms  p(99.9)=30.64ms
       { expected_response:true }...: avg=9.29ms  min=848.56µs med=8.39ms  max=262.52ms p(90)=14.86ms p(95)=17.98ms  p(99.9)=30.64ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 631684
     http_req_receiving.............: avg=99.59µs min=24.18µs  med=45.01µs max=238.9ms  p(90)=88.19µs p(95)=197.59µs p(99.9)=6.23ms 
     http_req_sending...............: avg=40.5µs  min=4.24µs   med=7.94µs  max=31.65ms  p(90)=13.79µs p(95)=101.98µs p(99.9)=4.47ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.15ms  min=774.89µs med=8.28ms  max=203.55ms p(90)=14.64ms p(95)=17.72ms  p(99.9)=30.09ms
     http_reqs......................: 631684  5259.055582/s
     iteration_duration.............: avg=9.49ms  min=1.33ms   med=8.57ms  max=286.98ms p(90)=15.06ms p(95)=18.19ms  p(99.9)=30.89ms
     iterations.....................: 631584  5258.223036/s
     success_rate...................: 100.00% ✓ 631584      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1863429     ✗ 0     
     data_received..................: 54 GB   453 MB/s
     data_sent......................: 747 MB  6.2 MB/s
     http_req_blocked...............: avg=3.08µs  min=902ns    med=2.38µs  max=7.43ms   p(90)=3.67µs  p(95)=4.33µs   p(99.9)=35.99µs
     http_req_connecting............: avg=159ns   min=0s       med=0s      max=4.03ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.44ms  min=849.42µs med=8.46ms  max=282.28ms p(90)=15.27ms p(95)=18.7ms   p(99.9)=31.81ms
       { expected_response:true }...: avg=9.44ms  min=849.42µs med=8.46ms  max=282.28ms p(90)=15.27ms p(95)=18.7ms   p(99.9)=31.81ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 621243
     http_req_receiving.............: avg=99.11µs min=26.42µs  med=48.23µs max=179.66ms p(90)=92.39µs p(95)=206.12µs p(99.9)=6.14ms 
     http_req_sending...............: avg=45.02µs min=4.6µs    med=8.82µs  max=204.35ms p(90)=15.16µs p(95)=107.47µs p(99.9)=5.01ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.3ms   min=778.65µs med=8.34ms  max=282.08ms p(90)=15.03ms p(95)=18.42ms  p(99.9)=31.44ms
     http_reqs......................: 621243  5172.21051/s
     iteration_duration.............: avg=9.64ms  min=1.19ms   med=8.65ms  max=291.98ms p(90)=15.48ms p(95)=18.93ms  p(99.9)=32.04ms
     iterations.....................: 621143  5171.377951/s
     success_rate...................: 100.00% ✓ 621143      ✗ 0     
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

     checks.........................: 100.00% ✓ 1833276     ✗ 0     
     data_received..................: 53 GB   445 MB/s
     data_sent......................: 735 MB  6.1 MB/s
     http_req_blocked...............: avg=2.6µs   min=801ns    med=2.03µs  max=7.02ms   p(90)=3.21µs  p(95)=3.84µs   p(99.9)=30.7µs 
     http_req_connecting............: avg=157ns   min=0s       med=0s      max=4.06ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.61ms  min=815.61µs med=8.74ms  max=274.01ms p(90)=15.34ms p(95)=18.46ms  p(99.9)=31.29ms
       { expected_response:true }...: avg=9.61ms  min=815.61µs med=8.74ms  max=274.01ms p(90)=15.34ms p(95)=18.46ms  p(99.9)=31.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 611192
     http_req_receiving.............: avg=99.69µs min=24.65µs  med=46.74µs max=140.86ms p(90)=90.75µs p(95)=203.19µs p(99.9)=6.49ms 
     http_req_sending...............: avg=42.11µs min=4.43µs   med=8.61µs  max=88.19ms  p(90)=14.75µs p(95)=104.94µs p(99.9)=4.65ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.47ms  min=772.78µs med=8.62ms  max=267.28ms p(90)=15.12ms p(95)=18.19ms  p(99.9)=30.76ms
     http_reqs......................: 611192  5088.511338/s
     iteration_duration.............: avg=9.8ms   min=1.31ms   med=8.93ms  max=283.68ms p(90)=15.55ms p(95)=18.68ms  p(99.9)=31.59ms
     iterations.....................: 611092  5087.678783/s
     success_rate...................: 100.00% ✓ 611092      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.21-nightly.de73d7f3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1690107     ✗ 0     
     data_received..................: 49 GB   410 MB/s
     data_sent......................: 677 MB  5.6 MB/s
     http_req_blocked...............: avg=3.37µs   min=962ns    med=2.68µs  max=7.92ms   p(90)=4.13µs   p(95)=4.91µs   p(99.9)=40.72µs
     http_req_connecting............: avg=164ns    min=0s       med=0s      max=3.59ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=10.42ms  min=922.43µs med=9.59ms  max=284.14ms p(90)=15.32ms  p(95)=19.12ms  p(99.9)=30.94ms
       { expected_response:true }...: avg=10.42ms  min=922.43µs med=9.59ms  max=284.14ms p(90)=15.32ms  p(95)=19.12ms  p(99.9)=30.94ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 563469
     http_req_receiving.............: avg=102.27µs min=24.69µs  med=50.72µs max=89.73ms  p(90)=101.96µs p(95)=217.82µs p(99.9)=6.4ms  
     http_req_sending...............: avg=47.26µs  min=4.8µs    med=9.93µs  max=127.21ms p(90)=17.44µs  p(95)=116.32µs p(99.9)=4.91ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=10.27ms  min=855.71µs med=9.49ms  max=261.98ms p(90)=15.02ms  p(95)=18.81ms  p(99.9)=30.51ms
     http_reqs......................: 563469  4690.788154/s
     iteration_duration.............: avg=10.63ms  min=1.44ms   med=9.78ms  max=296.97ms p(90)=15.55ms  p(95)=19.36ms  p(99.9)=31.22ms
     iterations.....................: 563369  4689.95567/s
     success_rate...................: 100.00% ✓ 563369      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router (HotChocolate subgraphs) (v0.3.21)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1655529     ✗ 0     
     data_received..................: 48 GB   402 MB/s
     data_sent......................: 663 MB  5.5 MB/s
     http_req_blocked...............: avg=3.17µs   min=922ns    med=2.57µs  max=6.02ms   p(90)=3.93µs  p(95)=4.63µs   p(99.9)=35.21µs
     http_req_connecting............: avg=162ns    min=0s       med=0s      max=3.39ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=10.65ms  min=953.53µs med=10.02ms max=260.64ms p(90)=15.17ms p(95)=18.68ms  p(99.9)=30.11ms
       { expected_response:true }...: avg=10.65ms  min=953.53µs med=10.02ms max=260.64ms p(90)=15.17ms p(95)=18.68ms  p(99.9)=30.11ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 551943
     http_req_receiving.............: avg=100.54µs min=25.83µs  med=51.66µs max=173.64ms p(90)=97.61µs p(95)=212.54µs p(99.9)=6.41ms 
     http_req_sending...............: avg=45.65µs  min=4.45µs   med=9.55µs  max=190.4ms  p(90)=16.09µs p(95)=113.21µs p(99.9)=4.7ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=10.51ms  min=869.99µs med=9.92ms  max=252.42ms p(90)=14.89ms p(95)=18.38ms  p(99.9)=29.53ms
     http_reqs......................: 551943  4594.758555/s
     iteration_duration.............: avg=10.86ms  min=1.36ms   med=10.21ms max=276.57ms p(90)=15.39ms p(95)=18.91ms  p(99.9)=30.38ms
     iterations.....................: 551843  4593.926085/s
     success_rate...................: 100.00% ✓ 551843      ✗ 0     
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

     checks.........................: 100.00% ✓ 681105      ✗ 0     
     data_received..................: 20 GB   166 MB/s
     data_sent......................: 273 MB  2.3 MB/s
     http_req_blocked...............: avg=3.26µs  min=862ns   med=2.32µs  max=3.49ms   p(90)=4.49µs  p(95)=5.52µs   p(99.9)=39.58µs
     http_req_connecting............: avg=390ns   min=0s      med=0s      max=3.45ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=26.18ms min=1.87ms  med=25.71ms max=284.34ms p(90)=33.97ms p(95)=36.63ms  p(99.9)=50.4ms 
       { expected_response:true }...: avg=26.18ms min=1.87ms  med=25.71ms max=284.34ms p(90)=33.97ms p(95)=36.63ms  p(99.9)=50.4ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 227135
     http_req_receiving.............: avg=84.24µs min=26.94µs med=55.06µs max=11.08ms  p(90)=119.6µs p(95)=196.86µs p(99.9)=1.78ms 
     http_req_sending...............: avg=35.02µs min=4.68µs  med=9.73µs  max=186.97ms p(90)=22.87µs p(95)=107.32µs p(99.9)=1.65ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=26.06ms min=1.76ms  med=25.6ms  max=283.77ms p(90)=33.84ms p(95)=36.5ms   p(99.9)=50.04ms
     http_reqs......................: 227135  1888.79539/s
     iteration_duration.............: avg=26.41ms min=5.48ms  med=25.93ms max=295.32ms p(90)=34.19ms p(95)=36.84ms  p(99.9)=50.71ms
     iterations.....................: 227035  1887.963816/s
     success_rate...................: 100.00% ✓ 227035      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: cosmo (HotChocolate subgraphs) (0.378.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 533331      ✗ 0     
     data_received..................: 16 GB   129 MB/s
     data_sent......................: 214 MB  1.8 MB/s
     http_req_blocked...............: avg=4.17µs  min=1.06µs  med=2.59µs  max=7.15ms   p(90)=4.12µs  p(95)=4.79µs   p(99.9)=34.9µs  
     http_req_connecting............: avg=1.22µs  min=0s      med=0s      max=7.12ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.51ms min=2.03ms  med=32.62ms max=290.1ms  p(90)=48.45ms p(95)=53.39ms  p(99.9)=76.2ms  
       { expected_response:true }...: avg=33.51ms min=2.03ms  med=32.62ms max=290.1ms  p(90)=48.45ms p(95)=53.39ms  p(99.9)=76.2ms  
     http_req_failed................: 0.00%   ✓ 0           ✗ 177877
     http_req_receiving.............: avg=73.59µs min=26.75µs med=61.38µs max=182.33ms p(90)=97.51µs p(95)=112.92µs p(99.9)=719.23µs
     http_req_sending...............: avg=23.68µs min=4.71µs  med=10.99µs max=177.48ms p(90)=17.36µs p(95)=21.26µs  p(99.9)=831.33µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.42ms min=1.98ms  med=32.53ms max=255.55ms p(90)=48.36ms p(95)=53.29ms  p(99.9)=75.86ms 
     http_reqs......................: 177877  1478.994062/s
     iteration_duration.............: avg=33.74ms min=4.28ms  med=32.83ms max=301.8ms  p(90)=48.66ms p(95)=53.59ms  p(99.9)=76.49ms 
     iterations.....................: 177777  1478.162592/s
     success_rate...................: 100.00% ✓ 177777      ✗ 0     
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

     checks.........................: 100.00% ✓ 530016      ✗ 0     
     data_received..................: 16 GB   129 MB/s
     data_sent......................: 212 MB  1.8 MB/s
     http_req_blocked...............: avg=3.18µs  min=931ns   med=2.37µs  max=4.06ms   p(90)=3.89µs  p(95)=4.56µs   p(99.9)=30.33µs 
     http_req_connecting............: avg=511ns   min=0s      med=0s      max=4.02ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.72ms min=2.02ms  med=32.74ms max=287.8ms  p(90)=48.18ms p(95)=53.18ms  p(99.9)=79.89ms 
       { expected_response:true }...: avg=33.72ms min=2.02ms  med=32.74ms max=287.8ms  p(90)=48.18ms p(95)=53.18ms  p(99.9)=79.89ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 176772
     http_req_receiving.............: avg=68.81µs min=27.35µs med=58.48µs max=152.51ms p(90)=91.78µs p(95)=106.26µs p(99.9)=704.28µs
     http_req_sending...............: avg=19.76µs min=4.86µs  med=10.99µs max=97.36ms  p(90)=16.68µs p(95)=20.03µs  p(99.9)=707.03µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.63ms min=1.97ms  med=32.65ms max=287.6ms  p(90)=48.1ms  p(95)=53.09ms  p(99.9)=79.65ms 
     http_reqs......................: 176772  1469.75662/s
     iteration_duration.............: avg=33.95ms min=5.58ms  med=32.95ms max=299.74ms p(90)=48.39ms p(95)=53.39ms  p(99.9)=80.33ms 
     iterations.....................: 176672  1468.925178/s
     success_rate...................: 100.00% ✓ 176672      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway-router-runtime (HotChocolate subgraphs) (2.15.10)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 223548     ✗ 0    
     data_received..................: 6.5 GB  54 MB/s
     data_sent......................: 90 MB   744 kB/s
     http_req_blocked...............: avg=5.74µs  min=1.01µs  med=2.43µs  max=7.62ms   p(90)=3.85µs   p(95)=4.44µs   p(99.9)=43.53µs 
     http_req_connecting............: avg=2.9µs   min=0s      med=0s      max=7.58ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=80.19ms min=3.44ms  med=77.78ms max=302.62ms p(90)=99.71ms  p(95)=110.99ms p(99.9)=203.97ms
       { expected_response:true }...: avg=80.19ms min=3.44ms  med=77.78ms max=302.62ms p(90)=99.71ms  p(95)=110.99ms p(99.9)=203.97ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 74616
     http_req_receiving.............: avg=76.2µs  min=28.5µs  med=68.39µs max=43.81ms  p(90)=102.32µs p(95)=115.11µs p(99.9)=595.92µs
     http_req_sending...............: avg=18.07µs min=4.64µs  med=12.3µs  max=38.12ms  p(90)=18.51µs  p(95)=20.41µs  p(99.9)=664.53µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=80.1ms  min=3.36ms  med=77.69ms max=301.2ms  p(90)=99.62ms  p(95)=110.89ms p(99.9)=203.66ms
     http_reqs......................: 74616   619.235521/s
     iteration_duration.............: avg=80.53ms min=20.44ms med=78.02ms max=330.43ms p(90)=99.95ms  p(95)=111.22ms p(99.9)=206.06ms
     iterations.....................: 74516   618.405625/s
     success_rate...................: 100.00% ✓ 74516      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router (HotChocolate subgraphs) (v2.19.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 193224     ✗ 0    
     data_received..................: 5.6 GB  47 MB/s
     data_sent......................: 78 MB   643 kB/s
     http_req_blocked...............: avg=6.39µs  min=1.09µs  med=2.78µs  max=8.09ms   p(90)=4.28µs   p(95)=4.82µs   p(99.9)=49.4µs  
     http_req_connecting............: avg=3.24µs  min=0s      med=0s      max=8.04ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=92.78ms min=4.32ms  med=90.82ms max=269.54ms p(90)=125.3ms  p(95)=135.3ms  p(99.9)=178.63ms
       { expected_response:true }...: avg=92.78ms min=4.32ms  med=90.82ms max=269.54ms p(90)=125.3ms  p(95)=135.3ms  p(99.9)=178.63ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 64508
     http_req_receiving.............: avg=79.4µs  min=26.59µs med=70.62µs max=141.16ms p(90)=101µs    p(95)=113.7µs  p(99.9)=479.35µs
     http_req_sending...............: avg=23.27µs min=4.98µs  med=13.74µs max=159.34ms p(90)=19.43µs  p(95)=21.38µs  p(99.9)=658.23µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=92.68ms min=4.25ms  med=90.73ms max=268.71ms p(90)=125.21ms p(95)=135.17ms p(99.9)=177.49ms
     http_reqs......................: 64508   535.022698/s
     iteration_duration.............: avg=93.17ms min=17.32ms med=91.1ms  max=287.04ms p(90)=125.56ms p(95)=135.56ms p(99.9)=180.24ms
     iterations.....................: 64408   534.193308/s
     success_rate...................: 100.00% ✓ 64408      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.c39036c7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 187137     ✗ 0    
     data_received..................: 5.5 GB  45 MB/s
     data_sent......................: 75 MB   622 kB/s
     http_req_blocked...............: avg=5.22µs  min=1.16µs  med=3.18µs  max=5.67ms   p(90)=4.58µs   p(95)=5.21µs   p(99.9)=56.24µs 
     http_req_connecting............: avg=1.62µs  min=0s      med=0s      max=5.24ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=95.79ms min=4.51ms  med=93.61ms max=290.82ms p(90)=127.73ms p(95)=138.3ms  p(99.9)=182.27ms
       { expected_response:true }...: avg=95.79ms min=4.51ms  med=93.61ms max=290.82ms p(90)=127.73ms p(95)=138.3ms  p(99.9)=182.27ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 62479
     http_req_receiving.............: avg=81.83µs min=30.32µs med=75.69µs max=65.4ms   p(90)=106.48µs p(95)=118.36µs p(99.9)=498.09µs
     http_req_sending...............: avg=22.07µs min=5.4µs   med=15.47µs max=81.54ms  p(90)=20.92µs  p(95)=22.87µs  p(99.9)=602.7µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=95.68ms min=4.4ms   med=93.51ms max=289.48ms p(90)=127.63ms p(95)=138.19ms p(99.9)=182.13ms
     http_reqs......................: 62479   518.096038/s
     iteration_duration.............: avg=96.2ms  min=14.11ms med=93.89ms max=313.52ms p(90)=128.03ms p(95)=138.59ms p(99.9)=183.14ms
     iterations.....................: 62379   517.266806/s
     success_rate...................: 100.00% ✓ 62379      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway (HotChocolate subgraphs) (2.15.10)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 110511     ✗ 0    
     data_received..................: 3.2 GB  27 MB/s
     data_sent......................: 44 MB   367 kB/s
     http_req_blocked...............: avg=6.02µs   min=1.08µs  med=3.15µs   max=4.26ms   p(90)=4.5µs    p(95)=5.08µs   p(99.9)=1.2ms   
     http_req_connecting............: avg=2.67µs   min=0s      med=0s       max=4.2ms    p(90)=0s       p(95)=0s       p(99.9)=1.17ms  
     http_req_duration..............: avg=162.3ms  min=5.14ms  med=145.56ms max=742.96ms p(90)=190.38ms p(95)=212ms    p(99.9)=676.45ms
       { expected_response:true }...: avg=162.3ms  min=5.14ms  med=145.56ms max=742.96ms p(90)=190.38ms p(95)=212ms    p(99.9)=676.45ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 36937
     http_req_receiving.............: avg=90.61µs  min=29.92µs med=85.14µs  max=98.19ms  p(90)=115µs    p(95)=126.67µs p(99.9)=773.23µs
     http_req_sending...............: avg=27.24µs  min=5.22µs  med=16.4µs   max=99.52ms  p(90)=20.6µs   p(95)=22.33µs  p(99.9)=563.26µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=162.18ms min=5ms     med=145.46ms max=742.82ms p(90)=190.26ms p(95)=211.88ms p(99.9)=676.37ms
     http_reqs......................: 36937   305.450952/s
     iteration_duration.............: avg=163ms    min=43.47ms med=145.9ms  max=743.22ms p(90)=190.8ms  p(95)=212.6ms  p(99.9)=676.72ms
     iterations.....................: 36837   304.624001/s
     success_rate...................: 100.00% ✓ 36837      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-gateway (HotChocolate subgraphs) (2.14.4)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 98355      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   326 kB/s
     http_req_blocked...............: avg=5.92µs   min=1.12µs  med=2.98µs   max=3.82ms   p(90)=4.17µs   p(95)=4.64µs   p(99.9)=1.26ms  
     http_req_connecting............: avg=2.78µs   min=0s      med=0s       max=3.78ms   p(90)=0s       p(95)=0s       p(99.9)=1.24ms  
     http_req_duration..............: avg=182.3ms  min=7.51ms  med=179.6ms  max=374.52ms p(90)=209.79ms p(95)=214.15ms p(99.9)=292.47ms
       { expected_response:true }...: avg=182.3ms  min=7.51ms  med=179.6ms  max=374.52ms p(90)=209.79ms p(95)=214.15ms p(99.9)=292.47ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 32885
     http_req_receiving.............: avg=83.87µs  min=32.11µs med=82.1µs   max=3.69ms   p(90)=110.29µs p(95)=120.75µs p(99.9)=473.65µs
     http_req_sending...............: avg=36.57µs  min=5.2µs   med=15.37µs  max=141.57ms p(90)=19.23µs  p(95)=20.91µs  p(99.9)=506.38µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=182.18ms min=7.39ms  med=179.48ms max=374.23ms p(90)=209.69ms p(95)=214.03ms p(99.9)=292.41ms
     http_reqs......................: 32885   271.888424/s
     iteration_duration.............: avg=183.11ms min=42.89ms med=180.24ms max=386.13ms p(90)=210.06ms p(95)=214.44ms p(99.9)=294.35ms
     iterations.....................: 32785   271.061639/s
     success_rate...................: 100.00% ✓ 32785      ✗ 0    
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

