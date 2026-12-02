## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-nightly-net-11 | 16.8.0-p.30 | 5,597 | 5,653 | 5,592 | 0.5% | 337 MB | 61.6 KB |  |
| fusion-nightly-aot-11 | 16.8.0-p.30 | 5,576 | 5,595 | 5,545 | 0.3% | 90 MB | 16.4 KB |  |
| fusion-nightly-fed-net-11 | 16.8.0-p.30 | 5,523 | 5,575 | 5,500 | 0.6% | 346 MB | 64.1 KB |  |
| fusion-nightly-fed-aot-11 | 16.8.0-p.30 | 5,419 | 5,448 | 5,378 | 0.5% | 88 MB | 16.7 KB |  |
| fusion-net-11 | 16.7.8 | 5,394 | 5,396 | 5,380 | 0.1% | 353 MB | 67.1 KB |  |
| fusion-fed-net-11 | 16.7.8 | 5,337 | 5,436 | 5,316 | 0.9% | 363 MB | 69.6 KB |  |
| fusion-fed-aot-11 | 16.7.8 | 5,291 | 5,307 | 5,282 | 0.2% | 116 MB | 22.5 KB |  |
| fusion-aot-11 | 16.7.8 | 5,277 | 5,283 | 5,257 | 0.2% | 119 MB | 23.0 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,022 | 5,035 | 5,019 | 0.1% | 2,310 MB | 471.0 KB |  |
| hive-router-nightly | v0.3.22-nightly.dcebddc2 | 4,746 | 4,761 | 4,713 | 0.4% | 92 MB | 19.9 KB |  |
| hive-router | v0.3.21 | 4,709 | 4,735 | 4,670 | 0.5% | 100 MB | 21.8 KB |  |
| grafbase | 0.53.5 | 1,865 | 1,868 | 1,861 | 0.2% | 107 MB | 58.6 KB |  |
| caliban | 3.2.1 | 1,592 | 1,593 | 1,591 | 0.1% | 6,445 MB | 4,145.6 KB |  |
| cosmo | 0.378.1 | 1,492 | 1,495 | 1,490 | 0.1% | 169 MB | 116.1 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 606 | 608 | 605 | 0.2% | 2,621 MB | 4,429.5 KB |  |
| apollo-router | v2.19.1 | 534 | 534 | 534 | 0.0% | 179 MB | 343.6 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.ea2b4e0f | 485 | 486 | 485 | 0.1% | 192 MB | 405.6 KB |  |
| hive-gateway | 2.15.10 | 296 | 297 | 294 | 0.4% | 3,430 MB | 11,866.1 KB |  |
| apollo-gateway | 2.14.4 | 271 | 271 | 270 | 0.2% | 2,149 MB | 8,121.5 KB |  |
| nitro-router | — | — | — | — | — | — | — | benchmark run failed |
| nitro-router-fed | — | — | — | — | — | — | — | benchmark run failed |


### Details

<details>
  <summary>Summary for: fusion-nightly-net-11 (HotChocolate subgraphs) (16.8.0-p.30)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2016591     ✗ 0     
     data_received..................: 59 GB   490 MB/s
     data_sent......................: 808 MB  6.7 MB/s
     http_req_blocked...............: avg=2.89µs  min=942ns    med=2.33µs  max=7.12ms   p(90)=3.45µs  p(95)=4.08µs   p(99.9)=32.26µs
     http_req_connecting............: avg=145ns   min=0s       med=0s      max=3.68ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.71ms  min=746.7µs  med=7.72ms  max=269.17ms p(90)=14.27ms p(95)=17.67ms  p(99.9)=30.81ms
       { expected_response:true }...: avg=8.71ms  min=746.7µs  med=7.72ms  max=269.17ms p(90)=14.27ms p(95)=17.67ms  p(99.9)=30.81ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 672297
     http_req_receiving.............: avg=102.1µs min=25.42µs  med=47.89µs max=249.49ms p(90)=87.06µs p(95)=189.85µs p(99.9)=7.27ms 
     http_req_sending...............: avg=44.93µs min=4.4µs    med=8.49µs  max=169.62ms p(90)=13.84µs p(95)=99.3µs   p(99.9)=5.57ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.56ms  min=677.7µs  med=7.61ms  max=261.14ms p(90)=14ms    p(95)=17.36ms  p(99.9)=30.19ms
     http_reqs......................: 672297  5597.790347/s
     iteration_duration.............: avg=8.91ms  min=937.18µs med=7.91ms  max=278.97ms p(90)=14.49ms p(95)=17.9ms   p(99.9)=31.12ms
     iterations.....................: 672197  5596.95771/s
     success_rate...................: 100.00% ✓ 672197      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-aot-11 (HotChocolate subgraphs) (16.8.0-p.30)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2009046     ✗ 0     
     data_received..................: 59 GB   488 MB/s
     data_sent......................: 805 MB  6.7 MB/s
     http_req_blocked...............: avg=3.6µs   min=762ns    med=1.88µs  max=130.6ms  p(90)=2.93µs  p(95)=3.53µs   p(99.9)=25.96µs
     http_req_connecting............: avg=1.32µs  min=0s       med=0s      max=130.56ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.75ms  min=778.94µs med=7.83ms  max=237.42ms p(90)=14.06ms p(95)=17.24ms  p(99.9)=29.61ms
       { expected_response:true }...: avg=8.75ms  min=778.94µs med=7.83ms  max=237.42ms p(90)=14.06ms p(95)=17.24ms  p(99.9)=29.61ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 669782
     http_req_receiving.............: avg=93.74µs min=25.72µs  med=46.24µs max=104.92ms p(90)=84.94µs p(95)=184.13µs p(99.9)=6.39ms 
     http_req_sending...............: avg=42.82µs min=4.34µs   med=8.17µs  max=181.32ms p(90)=13.51µs p(95)=95.23µs  p(99.9)=4.96ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.61ms  min=727.86µs med=7.73ms  max=204.81ms p(90)=13.83ms p(95)=16.97ms  p(99.9)=29.16ms
     http_reqs......................: 669782  5576.678446/s
     iteration_duration.............: avg=8.94ms  min=1.07ms   med=8.02ms  max=295.99ms p(90)=14.27ms p(95)=17.45ms  p(99.9)=29.89ms
     iterations.....................: 669682  5575.845835/s
     success_rate...................: 100.00% ✓ 669682      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-net-11 (HotChocolate subgraphs) (16.8.0-p.30)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1989798     ✗ 0     
     data_received..................: 58 GB   483 MB/s
     data_sent......................: 797 MB  6.6 MB/s
     http_req_blocked...............: avg=2.86µs  min=811ns    med=2.29µs  max=6.84ms   p(90)=3.44µs  p(95)=4.07µs   p(99.9)=30.4µs 
     http_req_connecting............: avg=127ns   min=0s       med=0s      max=3.88ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.83ms  min=775.11µs med=7.86ms  max=271.43ms p(90)=14.33ms p(95)=17.62ms  p(99.9)=30.63ms
       { expected_response:true }...: avg=8.83ms  min=775.11µs med=7.86ms  max=271.43ms p(90)=14.33ms p(95)=17.62ms  p(99.9)=30.63ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 663366
     http_req_receiving.............: avg=98.91µs min=26µs     med=48.27µs max=80.31ms  p(90)=87.71µs p(95)=191.86µs p(99.9)=6.81ms 
     http_req_sending...............: avg=44.27µs min=4.26µs   med=8.3µs   max=66.44ms  p(90)=13.78µs p(95)=99.51µs  p(99.9)=5.26ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.69ms  min=707.35µs med=7.75ms  max=270.18ms p(90)=14.08ms p(95)=17.33ms  p(99.9)=30.01ms
     http_reqs......................: 663366  5523.183643/s
     iteration_duration.............: avg=9.03ms  min=934.28µs med=8.05ms  max=281.38ms p(90)=14.54ms p(95)=17.84ms  p(99.9)=30.93ms
     iterations.....................: 663266  5522.351043/s
     success_rate...................: 100.00% ✓ 663266      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-aot-11 (HotChocolate subgraphs) (16.8.0-p.30)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1952421     ✗ 0     
     data_received..................: 57 GB   474 MB/s
     data_sent......................: 782 MB  6.5 MB/s
     http_req_blocked...............: avg=2.83µs  min=912ns    med=2.29µs  max=11.43ms  p(90)=3.46µs  p(95)=4.09µs   p(99.9)=34.65µs
     http_req_connecting............: avg=72ns    min=0s       med=0s      max=2.69ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9ms     min=769.49µs med=8.03ms  max=237.35ms p(90)=14.53ms p(95)=17.9ms   p(99.9)=30.98ms
       { expected_response:true }...: avg=9ms     min=769.49µs med=8.03ms  max=237.35ms p(90)=14.53ms p(95)=17.9ms   p(99.9)=30.98ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 650907
     http_req_receiving.............: avg=99.24µs min=25.7µs   med=47.79µs max=25.72ms  p(90)=90.13µs p(95)=196.21µs p(99.9)=6.76ms 
     http_req_sending...............: avg=44.17µs min=4.53µs   med=8.47µs  max=226.28ms p(90)=14.21µs p(95)=102.02µs p(99.9)=5.14ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.86ms  min=722.81µs med=7.92ms  max=236.96ms p(90)=14.29ms p(95)=17.6ms   p(99.9)=30.36ms
     http_reqs......................: 650907  5419.527082/s
     iteration_duration.............: avg=9.2ms   min=1.01ms   med=8.22ms  max=302.83ms p(90)=14.75ms p(95)=18.13ms  p(99.9)=31.38ms
     iterations.....................: 650807  5418.69447/s
     success_rate...................: 100.00% ✓ 650807      ✗ 0     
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

     checks.........................: 100.00% ✓ 1943259     ✗ 0     
     data_received..................: 57 GB   472 MB/s
     data_sent......................: 779 MB  6.5 MB/s
     http_req_blocked...............: avg=3.28µs  min=782ns    med=1.87µs  max=202.12ms p(90)=2.91µs  p(95)=3.48µs   p(99.9)=26.46µs
     http_req_connecting............: avg=947ns   min=0s       med=0s      max=176.4ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.06ms  min=776.75µs med=8.17ms  max=263.07ms p(90)=14.54ms p(95)=17.53ms  p(99.9)=30.05ms
       { expected_response:true }...: avg=9.06ms  min=776.75µs med=8.17ms  max=263.07ms p(90)=14.54ms p(95)=17.53ms  p(99.9)=30.05ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 647853
     http_req_receiving.............: avg=93.09µs min=23.61µs  med=46.61µs max=126.2ms  p(90)=84.78µs p(95)=188.81µs p(99.9)=6.15ms 
     http_req_sending...............: avg=40.48µs min=4.2µs    med=7.96µs  max=172.64ms p(90)=13.17µs p(95)=95.79µs  p(99.9)=4.54ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.93ms  min=724.37µs med=8.06ms  max=252.67ms p(90)=14.32ms p(95)=17.28ms  p(99.9)=29.66ms
     http_reqs......................: 647853  5394.071031/s
     iteration_duration.............: avg=9.25ms  min=975.97µs med=8.35ms  max=299.22ms p(90)=14.74ms p(95)=17.75ms  p(99.9)=30.34ms
     iterations.....................: 647753  5393.238424/s
     success_rate...................: 100.00% ✓ 647753      ✗ 0     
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

     checks.........................: 100.00% ✓ 1923162    ✗ 0     
     data_received..................: 56 GB   467 MB/s
     data_sent......................: 771 MB  6.4 MB/s
     http_req_blocked...............: avg=2.9µs   min=952ns    med=2.4µs   max=6.44ms   p(90)=3.62µs  p(95)=4.29µs   p(99.9)=31.83µs
     http_req_connecting............: avg=82ns    min=0s       med=0s      max=2.59ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.14ms  min=788.29µs med=8.14ms  max=277.96ms p(90)=14.83ms p(95)=18.24ms  p(99.9)=31.28ms
       { expected_response:true }...: avg=9.14ms  min=788.29µs med=8.14ms  max=277.96ms p(90)=14.83ms p(95)=18.24ms  p(99.9)=31.28ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 641154
     http_req_receiving.............: avg=98.53µs min=24.66µs  med=47.73µs max=91.01ms  p(90)=90.23µs p(95)=199.65µs p(99.9)=6.62ms 
     http_req_sending...............: avg=45.37µs min=4.61µs   med=8.82µs  max=102.39ms p(90)=14.93µs p(95)=104.55µs p(99.9)=5.31ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9ms     min=739.67µs med=8.02ms  max=277.42ms p(90)=14.57ms p(95)=17.93ms  p(99.9)=30.79ms
     http_reqs......................: 641154  5337.9891/s
     iteration_duration.............: avg=9.34ms  min=1.16ms   med=8.33ms  max=285.72ms p(90)=15.04ms p(95)=18.47ms  p(99.9)=31.53ms
     iterations.....................: 641054  5337.15654/s
     success_rate...................: 100.00% ✓ 641054     ✗ 0     
     vus............................: 50      min=50       max=50  
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 1906398     ✗ 0     
     data_received..................: 56 GB   463 MB/s
     data_sent......................: 764 MB  6.4 MB/s
     http_req_blocked...............: avg=4.05µs  min=792ns    med=1.97µs  max=72.73ms  p(90)=3.18µs  p(95)=3.82µs   p(99.9)=27.59µs
     http_req_connecting............: avg=1.58µs  min=0s       med=0s      max=43.44ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.23ms  min=845.29µs med=8.31ms  max=242.2ms  p(90)=14.76ms p(95)=18.02ms  p(99.9)=30.49ms
       { expected_response:true }...: avg=9.23ms  min=845.29µs med=8.31ms  max=242.2ms  p(90)=14.76ms p(95)=18.02ms  p(99.9)=30.49ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 635566
     http_req_receiving.............: avg=93.89µs min=23.97µs  med=45.76µs max=96.99ms  p(90)=87.4µs  p(95)=193.9µs  p(99.9)=6.2ms  
     http_req_sending...............: avg=43.85µs min=4.39µs   med=8.38µs  max=93.35ms  p(90)=14.31µs p(95)=102.04µs p(99.9)=4.98ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.09ms  min=779.39µs med=8.2ms   max=220.02ms p(90)=14.53ms p(95)=17.75ms  p(99.9)=30.14ms
     http_reqs......................: 635566  5291.503269/s
     iteration_duration.............: avg=9.43ms  min=1.26ms   med=8.49ms  max=279.1ms  p(90)=14.97ms p(95)=18.24ms  p(99.9)=30.78ms
     iterations.....................: 635466  5290.670704/s
     success_rate...................: 100.00% ✓ 635466      ✗ 0     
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

     checks.........................: 100.00% ✓ 1901205     ✗ 0     
     data_received..................: 56 GB   462 MB/s
     data_sent......................: 762 MB  6.3 MB/s
     http_req_blocked...............: avg=2.93µs  min=931ns    med=2.34µs  max=7.55ms   p(90)=3.57µs  p(95)=4.2µs    p(99.9)=32.07µs
     http_req_connecting............: avg=140ns   min=0s       med=0s      max=3.51ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.26ms  min=822.15µs med=8.29ms  max=274.29ms p(90)=14.99ms p(95)=18.39ms  p(99.9)=31.32ms
       { expected_response:true }...: avg=9.26ms  min=822.15µs med=8.29ms  max=274.29ms p(90)=14.99ms p(95)=18.39ms  p(99.9)=31.32ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 633835
     http_req_receiving.............: avg=95.97µs min=24.84µs  med=47.12µs max=88.3ms   p(90)=89.26µs p(95)=201.09µs p(99.9)=6.14ms 
     http_req_sending...............: avg=43.43µs min=4.42µs   med=8.43µs  max=107.31ms p(90)=14.41µs p(95)=104.92µs p(99.9)=5.07ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.12ms  min=761.52µs med=8.18ms  max=273.45ms p(90)=14.76ms p(95)=18.11ms  p(99.9)=30.8ms 
     http_reqs......................: 633835  5277.062168/s
     iteration_duration.............: avg=9.45ms  min=1.03ms   med=8.47ms  max=304.67ms p(90)=15.2ms  p(95)=18.61ms  p(99.9)=31.61ms
     iterations.....................: 633735  5276.229607/s
     success_rate...................: 100.00% ✓ 633735      ✗ 0     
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

     checks.........................: 100.00% ✓ 1809354     ✗ 0     
     data_received..................: 53 GB   439 MB/s
     data_sent......................: 725 MB  6.0 MB/s
     http_req_blocked...............: avg=3.59µs   min=931ns    med=2.53µs  max=9.12ms   p(90)=3.88µs  p(95)=4.57µs   p(99.9)=35.33µs
     http_req_connecting............: avg=481ns    min=0s       med=0s      max=9.07ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.73ms   min=759.51µs med=8.76ms  max=271.49ms p(90)=15.69ms p(95)=19.14ms  p(99.9)=32.46ms
       { expected_response:true }...: avg=9.73ms   min=759.51µs med=8.76ms  max=271.49ms p(90)=15.69ms p(95)=19.14ms  p(99.9)=32.46ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 603218
     http_req_receiving.............: avg=105.66µs min=23.85µs  med=48.74µs max=189.53ms p(90)=97.08µs p(95)=219.91µs p(99.9)=6.69ms 
     http_req_sending...............: avg=45.53µs  min=4.63µs   med=9.09µs  max=246.63ms p(90)=15.58µs p(95)=112.74µs p(99.9)=4.98ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.58ms   min=714.08µs med=8.64ms  max=270.86ms p(90)=15.44ms p(95)=18.85ms  p(99.9)=31.97ms
     http_reqs......................: 603218  5022.34365/s
     iteration_duration.............: avg=9.93ms   min=1.28ms   med=8.96ms  max=287.3ms  p(90)=15.91ms p(95)=19.37ms  p(99.9)=32.75ms
     iterations.....................: 603118  5021.511058/s
     success_rate...................: 100.00% ✓ 603118      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.22-nightly.dcebddc2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1710228     ✗ 0     
     data_received..................: 50 GB   415 MB/s
     data_sent......................: 685 MB  5.7 MB/s
     http_req_blocked...............: avg=2.7µs   min=731ns    med=2.11µs  max=7.01ms   p(90)=3.42µs  p(95)=4.15µs   p(99.9)=29.7µs 
     http_req_connecting............: avg=166ns   min=0s       med=0s      max=4.08ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=10.31ms min=937.9µs  med=9.62ms  max=281.33ms p(90)=14.78ms p(95)=18.08ms  p(99.9)=29.26ms
       { expected_response:true }...: avg=10.31ms min=937.9µs  med=9.62ms  max=281.33ms p(90)=14.78ms p(95)=18.08ms  p(99.9)=29.26ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 570176
     http_req_receiving.............: avg=94.39µs min=25.24µs  med=49.21µs max=159.31ms p(90)=96.54µs p(95)=202.48µs p(99.9)=5.78ms 
     http_req_sending...............: avg=43.03µs min=4.47µs   med=8.82µs  max=136.46ms p(90)=15.49µs p(95)=107.99µs p(99.9)=4.48ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=10.17ms min=826.02µs med=9.52ms  max=280.83ms p(90)=14.52ms p(95)=17.81ms  p(99.9)=28.85ms
     http_reqs......................: 570176  4746.586222/s
     iteration_duration.............: avg=10.51ms min=1.52ms   med=9.8ms   max=289.8ms  p(90)=15ms    p(95)=18.31ms  p(99.9)=29.55ms
     iterations.....................: 570076  4745.753745/s
     success_rate...................: 100.00% ✓ 570076      ✗ 0     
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

     checks.........................: 100.00% ✓ 1696899     ✗ 0     
     data_received..................: 50 GB   412 MB/s
     data_sent......................: 680 MB  5.7 MB/s
     http_req_blocked...............: avg=2.48µs  min=802ns    med=2.01µs  max=5.68ms   p(90)=3.19µs  p(95)=3.84µs   p(99.9)=28.35µs
     http_req_connecting............: avg=104ns   min=0s       med=0s      max=3.17ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=10.4ms  min=949.78µs med=9.78ms  max=284.18ms p(90)=14.63ms p(95)=17.95ms  p(99.9)=29.21ms
       { expected_response:true }...: avg=10.4ms  min=949.78µs med=9.78ms  max=284.18ms p(90)=14.63ms p(95)=17.95ms  p(99.9)=29.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 565733
     http_req_receiving.............: avg=92.08µs min=24.48µs  med=48.18µs max=40.82ms  p(90)=92.82µs p(95)=200.72µs p(99.9)=5.78ms 
     http_req_sending...............: avg=42.28µs min=4.48µs   med=8.69µs  max=152.23ms p(90)=14.87µs p(95)=107.3µs  p(99.9)=4.47ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=10.26ms min=898.31µs med=9.69ms  max=283.99ms p(90)=14.37ms p(95)=17.67ms  p(99.9)=28.69ms
     http_reqs......................: 565733  4709.720216/s
     iteration_duration.............: avg=10.59ms min=1.52ms   med=9.97ms  max=292.85ms p(90)=14.84ms p(95)=18.16ms  p(99.9)=29.53ms
     iterations.....................: 565633  4708.887717/s
     success_rate...................: 100.00% ✓ 565633      ✗ 0     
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

     checks.........................: 100.00% ✓ 672810      ✗ 0     
     data_received..................: 20 GB   164 MB/s
     data_sent......................: 270 MB  2.2 MB/s
     http_req_blocked...............: avg=3.08µs  min=851ns   med=2.22µs  max=4.11ms   p(90)=4.17µs   p(95)=5.21µs  p(99.9)=38.57µs
     http_req_connecting............: avg=353ns   min=0s      med=0s      max=4.08ms   p(90)=0s       p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=26.51ms min=1.84ms  med=25.97ms max=309.13ms p(90)=34.4ms   p(95)=37.18ms p(99.9)=51.24ms
       { expected_response:true }...: avg=26.51ms min=1.84ms  med=25.97ms max=309.13ms p(90)=34.4ms   p(95)=37.18ms p(99.9)=51.24ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 224370
     http_req_receiving.............: avg=83.99µs min=27.58µs med=56.29µs max=189.1ms  p(90)=115.71µs p(95)=183.6µs p(99.9)=1.62ms 
     http_req_sending...............: avg=32.68µs min=4.69µs  med=9.69µs  max=172.83ms p(90)=21.75µs  p(95)=95.8µs  p(99.9)=1.51ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=26.39ms min=1.79ms  med=25.86ms max=308.58ms p(90)=34.28ms  p(95)=37.04ms p(99.9)=51.08ms
     http_reqs......................: 224370  1865.783251/s
     iteration_duration.............: avg=26.74ms min=4ms     med=26.18ms max=318.9ms  p(90)=34.62ms  p(95)=37.39ms p(99.9)=51.54ms
     iterations.....................: 224270  1864.951686/s
     success_rate...................: 100.00% ✓ 224270      ✗ 0     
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

     checks.........................: 100.00% ✓ 574383      ✗ 0     
     data_received..................: 17 GB   139 MB/s
     data_sent......................: 230 MB  1.9 MB/s
     http_req_blocked...............: avg=5.17µs  min=1.11µs  med=3.3µs   max=30.01ms  p(90)=5.2µs    p(95)=6.02µs   p(99.9)=37.51µs 
     http_req_connecting............: avg=1.46µs  min=0s      med=0s      max=29.93ms  p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=31.08ms min=1.99ms  med=30.22ms max=271.28ms p(90)=43.78ms  p(95)=48.19ms  p(99.9)=72.37ms 
       { expected_response:true }...: avg=31.08ms min=1.99ms  med=30.22ms max=271.28ms p(90)=43.78ms  p(95)=48.19ms  p(99.9)=72.37ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 191561
     http_req_receiving.............: avg=77.45µs min=27.29µs med=63.71µs max=181.94ms p(90)=103.76µs p(95)=122.69µs p(99.9)=920.77µs
     http_req_sending...............: avg=27.83µs min=5.14µs  med=13.06µs max=191.55ms p(90)=20.27µs  p(95)=24.84µs  p(99.9)=910.53µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=30.97ms min=1.93ms  med=30.11ms max=261.26ms p(90)=43.67ms  p(95)=48.1ms   p(99.9)=72.05ms 
     http_reqs......................: 191561  1592.893272/s
     iteration_duration.............: avg=31.32ms min=4.78ms  med=30.45ms max=300.45ms p(90)=44ms     p(95)=48.42ms  p(99.9)=72.76ms 
     iterations.....................: 191461  1592.061739/s
     success_rate...................: 100.00% ✓ 191461      ✗ 0     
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

     checks.........................: 100.00% ✓ 538344      ✗ 0     
     data_received..................: 16 GB   131 MB/s
     data_sent......................: 216 MB  1.8 MB/s
     http_req_blocked...............: avg=2.95µs  min=862ns   med=2.11µs  max=3.88ms   p(90)=3.52µs  p(95)=4.2µs    p(99.9)=29.4µs  
     http_req_connecting............: avg=548ns   min=0s      med=0s      max=3.84ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.21ms min=2.02ms  med=32.37ms max=291.04ms p(90)=47.83ms p(95)=52.72ms  p(99.9)=76.51ms 
       { expected_response:true }...: avg=33.21ms min=2.02ms  med=32.37ms max=291.04ms p(90)=47.83ms p(95)=52.72ms  p(99.9)=76.51ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 179548
     http_req_receiving.............: avg=69.41µs min=26.27µs med=58.29µs max=121.78ms p(90)=94.45µs p(95)=109.44µs p(99.9)=654.75µs
     http_req_sending...............: avg=21.94µs min=4.74µs  med=10.1µs  max=193.51ms p(90)=16.62µs p(95)=20.23µs  p(99.9)=744.54µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.12ms min=1.97ms  med=32.28ms max=285.67ms p(90)=47.74ms p(95)=52.63ms  p(99.9)=76.33ms 
     http_reqs......................: 179548  1492.889338/s
     iteration_duration.............: avg=33.42ms min=4.32ms  med=32.57ms max=309.09ms p(90)=48.02ms p(95)=52.9ms   p(99.9)=76.93ms 
     iterations.....................: 179448  1492.057867/s
     success_rate...................: 100.00% ✓ 179448      ✗ 0     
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

     checks.........................: 100.00% ✓ 219030     ✗ 0    
     data_received..................: 6.4 GB  53 MB/s
     data_sent......................: 88 MB   729 kB/s
     http_req_blocked...............: avg=3.8µs   min=1.01µs  med=2.31µs  max=3.56ms   p(90)=3.75µs   p(95)=4.33µs   p(99.9)=43.05µs 
     http_req_connecting............: avg=1.2µs   min=0s      med=0s      max=3.52ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=81.85ms min=3.42ms  med=80.33ms max=312.31ms p(90)=102.11ms p(95)=112.71ms p(99.9)=214.19ms
       { expected_response:true }...: avg=81.85ms min=3.42ms  med=80.33ms max=312.31ms p(90)=102.11ms p(95)=112.71ms p(99.9)=214.19ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 73110
     http_req_receiving.............: avg=75.01µs min=27.68µs med=66.02µs max=80.62ms  p(90)=99.52µs  p(95)=111.86µs p(99.9)=571.58µs
     http_req_sending...............: avg=21.32µs min=4.88µs  med=12.13µs max=98.96ms  p(90)=17.97µs  p(95)=19.86µs  p(99.9)=561.42µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=81.75ms min=3.36ms  med=80.25ms max=305.14ms p(90)=102.02ms p(95)=112.61ms p(99.9)=214.12ms
     http_reqs......................: 73110   606.804526/s
     iteration_duration.............: avg=82.18ms min=10.2ms  med=80.55ms max=322.2ms  p(90)=102.35ms p(95)=112.98ms p(99.9)=217.76ms
     iterations.....................: 73010   605.974538/s
     success_rate...................: 100.00% ✓ 73010      ✗ 0    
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

     checks.........................: 100.00% ✓ 192951     ✗ 0    
     data_received..................: 5.6 GB  47 MB/s
     data_sent......................: 77 MB   642 kB/s
     http_req_blocked...............: avg=4.45µs  min=932ns   med=2.81µs  max=4.13ms   p(90)=4.3µs    p(95)=4.86µs   p(99.9)=51.16µs 
     http_req_connecting............: avg=1.42µs  min=0s      med=0s      max=4.07ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=92.92ms min=4.39ms  med=91.03ms max=308.01ms p(90)=124.89ms p(95)=134.81ms p(99.9)=176.1ms 
       { expected_response:true }...: avg=92.92ms min=4.39ms  med=91.03ms max=308.01ms p(90)=124.89ms p(95)=134.81ms p(99.9)=176.1ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 64417
     http_req_receiving.............: avg=77.01µs min=27.18µs med=71.12µs max=67.2ms   p(90)=102.67µs p(95)=114.95µs p(99.9)=523.28µs
     http_req_sending...............: avg=21.3µs  min=4.86µs  med=14.61µs max=69.52ms  p(90)=19.86µs  p(95)=21.79µs  p(99.9)=566.09µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=92.82ms min=4.26ms  med=90.93ms max=307.86ms p(90)=124.8ms  p(95)=134.7ms  p(99.9)=175.9ms 
     http_reqs......................: 64417   534.269472/s
     iteration_duration.............: avg=93.3ms  min=23.91ms med=91.31ms max=322.76ms p(90)=125.16ms p(95)=135.08ms p(99.9)=177.42ms
     iterations.....................: 64317   533.44008/s
     success_rate...................: 100.00% ✓ 64317      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.ea2b4e0f)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 175530     ✗ 0    
     data_received..................: 5.1 GB  43 MB/s
     data_sent......................: 70 MB   584 kB/s
     http_req_blocked...............: avg=5.68µs   min=1.27µs  med=3.24µs   max=6.56ms   p(90)=4.68µs   p(95)=5.26µs   p(99.9)=51.01µs 
     http_req_connecting............: avg=2.05µs   min=0s      med=0s       max=6.17ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=102.14ms min=4.54ms  med=100.12ms max=309.75ms p(90)=135.84ms p(95)=146.96ms p(99.9)=195.27ms
       { expected_response:true }...: avg=102.14ms min=4.54ms  med=100.12ms max=309.75ms p(90)=135.84ms p(95)=146.96ms p(99.9)=195.27ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 58610
     http_req_receiving.............: avg=77.99µs  min=29.03µs med=71.38µs  max=116.9ms  p(90)=101.56µs p(95)=113.24µs p(99.9)=520.97µs
     http_req_sending...............: avg=21.67µs  min=5.38µs  med=14.83µs  max=58.58ms  p(90)=20.49µs  p(95)=22.36µs  p(99.9)=586.55µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=102.04ms min=4.42ms  med=100.03ms max=307.59ms p(90)=135.74ms p(95)=146.86ms p(99.9)=194.81ms
     http_reqs......................: 58610   485.994931/s
     iteration_duration.............: avg=102.55ms min=18.82ms med=100.42ms max=329.32ms p(90)=136.14ms p(95)=147.25ms p(99.9)=196.12ms
     iterations.....................: 58510   485.16573/s
     success_rate...................: 100.00% ✓ 58510      ✗ 0    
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

     checks.........................: 100.00% ✓ 107025     ✗ 0    
     data_received..................: 3.1 GB  26 MB/s
     data_sent......................: 43 MB   356 kB/s
     http_req_blocked...............: avg=11.71µs  min=1.44µs  med=3.46µs   max=9.67ms   p(90)=4.87µs   p(95)=5.49µs   p(99.9)=4.81ms  
     http_req_connecting............: avg=7.91µs   min=0s      med=0s       max=9.61ms   p(90)=0s       p(95)=0s       p(99.9)=4.72ms  
     http_req_duration..............: avg=167.52ms min=5.1ms   med=149.52ms max=745.99ms p(90)=196.13ms p(95)=221.8ms  p(99.9)=689.92ms
       { expected_response:true }...: avg=167.52ms min=5.1ms   med=149.52ms max=745.99ms p(90)=196.13ms p(95)=221.8ms  p(99.9)=689.92ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 35775
     http_req_receiving.............: avg=92.46µs  min=33.89µs med=88.65µs  max=12.07ms  p(90)=118.51µs p(95)=130.08µs p(99.9)=765.12µs
     http_req_sending...............: avg=30.23µs  min=6.2µs   med=17.67µs  max=78.76ms  p(90)=22.12µs  p(95)=24µs     p(99.9)=767.65µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=167.39ms min=5.03ms  med=149.4ms  max=745.89ms p(90)=195.99ms p(95)=221.67ms p(99.9)=689.82ms
     http_reqs......................: 35775   296.340168/s
     iteration_duration.............: avg=168.25ms min=39.2ms  med=149.86ms max=746.24ms p(90)=196.53ms p(95)=222.35ms p(99.9)=690.19ms
     iterations.....................: 35675   295.511823/s
     success_rate...................: 100.00% ✓ 35675      ✗ 0    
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

     checks.........................: 100.00% ✓ 98331      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   326 kB/s
     http_req_blocked...............: avg=12.58µs  min=1.35µs  med=3.37µs   max=9.26ms   p(90)=4.67µs   p(95)=5.21µs   p(99.9)=5.53ms  
     http_req_connecting............: avg=8.88µs   min=0s      med=0s       max=9.21ms   p(90)=0s       p(95)=0s       p(99.9)=5.23ms  
     http_req_duration..............: avg=182.31ms min=7.45ms  med=192.73ms max=381.58ms p(90)=220.44ms p(95)=226.43ms p(99.9)=293.04ms
       { expected_response:true }...: avg=182.31ms min=7.45ms  med=192.73ms max=381.58ms p(90)=220.44ms p(95)=226.43ms p(99.9)=293.04ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 32877
     http_req_receiving.............: avg=91.63µs  min=34.91µs med=83.03µs  max=83.3ms   p(90)=112.48µs p(95)=123.13µs p(99.9)=596.81µs
     http_req_sending...............: avg=29.08µs  min=6.03µs  med=16.4µs   max=75.93ms  p(90)=20.63µs  p(95)=22.43µs  p(99.9)=836.07µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=182.19ms min=7.34ms  med=190.67ms max=379.6ms  p(90)=220.34ms p(95)=226.33ms p(99.9)=292.91ms
     http_reqs......................: 32877   271.784694/s
     iteration_duration.............: avg=183.13ms min=50.44ms med=195.4ms  max=395.49ms p(90)=220.71ms p(95)=226.72ms p(99.9)=294.31ms
     iterations.....................: 32777   270.958023/s
     success_rate...................: 100.00% ✓ 32777      ✗ 0    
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

