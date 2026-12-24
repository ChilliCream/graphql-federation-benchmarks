## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.3 | 3,962 | 3,970 | 3,956 | 0.1% | 118 MB | 30.6 KB |  |
| fusion-aot-11 | 16.8.3 | 3,948 | 3,953 | 3,930 | 0.2% | 88 MB | 22.9 KB |  |
| fusion-net-11 | 16.8.3 | 3,919 | 3,929 | 3,903 | 0.3% | 348 MB | 91.1 KB |  |
| fusion-fed-net-11 | 16.8.3 | 3,915 | 3,927 | 3,903 | 0.2% | 347 MB | 90.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,903 | 3,911 | 3,896 | 0.1% | 2,290 MB | 600.7 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 3,896 | 3,913 | 3,888 | 0.2% | 84 MB | 22.1 KB |  |
| nitro-router-fed | 16.8.3 | 3,888 | 3,896 | 3,875 | 0.2% | 115 MB | 30.4 KB |  |
| hive-router | v0.3.27 | 3,605 | 3,625 | 3,602 | 0.3% | 82 MB | 23.3 KB |  |
| hive-router-nightly | v0.6.2-nightly.974ca37a | 3,588 | 3,598 | 3,580 | 0.2% | 82 MB | 23.4 KB |  |
| caliban | 3.2.1 | 1,724 | 1,724 | 1,719 | 0.1% | 5,356 MB | 3,181.3 KB |  |
| grafbase | 0.53.5 | 1,594 | 1,602 | 1,586 | 0.4% | 99 MB | 63.8 KB |  |
| cosmo | 0.382.0 | 1,466 | 1,468 | 1,465 | 0.1% | 162 MB | 112.9 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,005 | 1,008 | 1,004 | 0.2% | 2,559 MB | 2,607.7 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.565184b0 | 524 | 525 | 523 | 0.2% | 171 MB | 333.8 KB |  |
| apollo-router | v2.19.2 | 502 | 503 | 501 | 0.2% | 180 MB | 366.9 KB |  |
| hive-gateway | 3.3.0 | 398 | 398 | 396 | 0.2% | 2,987 MB | 7,684.6 KB |  |
| apollo-gateway | 2.14.5 | 268 | 268 | 266 | 0.3% | 2,058 MB | 7,863.1 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1437318     ✗ 0     
     data_received..................: 42 GB   347 MB/s
     data_sent......................: 576 MB  4.8 MB/s
     http_req_blocked...............: avg=2.57µs  min=771ns   med=1.78µs  max=8.63ms   p(90)=2.85µs  p(95)=3.46µs   p(99.9)=23.26µs
     http_req_connecting............: avg=452ns   min=0s      med=0s      max=8.6ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.32ms min=7.57ms  med=11.86ms max=264.77ms p(90)=15.06ms p(95)=16.35ms  p(99.9)=23.59ms
       { expected_response:true }...: avg=12.32ms min=7.57ms  med=11.86ms max=264.77ms p(90)=15.06ms p(95)=16.35ms  p(99.9)=23.59ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 479206
     http_req_receiving.............: avg=69.05µs min=24.73µs med=43.47µs max=115.29ms p(90)=88.54µs p(95)=176.23µs p(99.9)=1.96ms 
     http_req_sending...............: avg=31.87µs min=3.95µs  med=7.64µs  max=223.66ms p(90)=15.1µs  p(95)=93.49µs  p(99.9)=1.86ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.22ms min=7.51ms  med=11.77ms max=256.12ms p(90)=14.93ms p(95)=16.2ms   p(99.9)=23.28ms
     http_reqs......................: 479206  3962.724627/s
     iteration_duration.............: avg=12.51ms min=7.74ms  med=12.05ms max=276.91ms p(90)=15.25ms p(95)=16.54ms  p(99.9)=23.81ms
     iterations.....................: 479106  3961.897692/s
     success_rate...................: 100.00% ✓ 479106      ✗ 0     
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

     checks.........................: 100.00% ✓ 1431984     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 574 MB  4.7 MB/s
     http_req_blocked...............: avg=2.68µs  min=812ns   med=1.87µs  max=7.47ms   p(90)=2.95µs  p(95)=3.58µs   p(99.9)=24.61µs
     http_req_connecting............: avg=478ns   min=0s      med=0s      max=7.44ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.37ms min=7.87ms  med=11.87ms max=270.98ms p(90)=15.21ms p(95)=16.53ms  p(99.9)=24.07ms
       { expected_response:true }...: avg=12.37ms min=7.87ms  med=11.87ms max=270.98ms p(90)=15.21ms p(95)=16.53ms  p(99.9)=24.07ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 477428
     http_req_receiving.............: avg=68.43µs min=23.76µs med=42.02µs max=166.55ms p(90)=86.39µs p(95)=172.13µs p(99.9)=2.07ms 
     http_req_sending...............: avg=32.62µs min=4.35µs  med=7.88µs  max=256.22ms p(90)=15.19µs p(95)=92.32µs  p(99.9)=2.07ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.26ms min=7.82ms  med=11.78ms max=268.21ms p(90)=15.08ms p(95)=16.39ms  p(99.9)=23.84ms
     http_reqs......................: 477428  3948.074783/s
     iteration_duration.............: avg=12.56ms min=8.03ms  med=12.06ms max=289.83ms p(90)=15.4ms  p(95)=16.73ms  p(99.9)=24.34ms
     iterations.....................: 477328  3947.247837/s
     success_rate...................: 100.00% ✓ 477328      ✗ 0     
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

     checks.........................: 100.00% ✓ 1421706     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.69µs  min=792ns   med=2.16µs  max=3.64ms   p(90)=3.44µs  p(95)=4.13µs   p(99.9)=30.91µs
     http_req_connecting............: avg=190ns   min=0s      med=0s      max=3.61ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.45ms min=7.95ms  med=11.92ms max=284.86ms p(90)=15.43ms p(95)=16.87ms  p(99.9)=24.44ms
       { expected_response:true }...: avg=12.45ms min=7.95ms  med=11.92ms max=284.86ms p(90)=15.43ms p(95)=16.87ms  p(99.9)=24.44ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474002
     http_req_receiving.............: avg=74.54µs min=24.27µs med=46.23µs max=159.96ms p(90)=94.55µs p(95)=187.48µs p(99.9)=2.2ms  
     http_req_sending...............: avg=34.89µs min=4.14µs  med=8.21µs  max=162.57ms p(90)=16.13µs p(95)=99.71µs  p(99.9)=2.1ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.34ms min=7.87ms  med=11.82ms max=282.89ms p(90)=15.29ms p(95)=16.7ms   p(99.9)=24.2ms 
     http_reqs......................: 474002  3919.707534/s
     iteration_duration.............: avg=12.65ms min=8.14ms  med=12.11ms max=295.4ms  p(90)=15.63ms p(95)=17.07ms  p(99.9)=24.64ms
     iterations.....................: 473902  3918.880595/s
     success_rate...................: 100.00% ✓ 473902      ✗ 0     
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

     checks.........................: 100.00% ✓ 1420269     ✗ 0     
     data_received..................: 41 GB   343 MB/s
     data_sent......................: 569 MB  4.7 MB/s
     http_req_blocked...............: avg=2.35µs  min=792ns  med=1.81µs  max=3.32ms   p(90)=2.92µs  p(95)=3.61µs   p(99.9)=24.36µs
     http_req_connecting............: avg=200ns   min=0s     med=0s      max=3.28ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.47ms min=7.92ms med=11.99ms max=287.2ms  p(90)=15.34ms p(95)=16.63ms  p(99.9)=24.28ms
       { expected_response:true }...: avg=12.47ms min=7.92ms med=11.99ms max=287.2ms  p(90)=15.34ms p(95)=16.63ms  p(99.9)=24.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473523
     http_req_receiving.............: avg=67.64µs min=22.8µs med=42.04µs max=124.19ms p(90)=87.47µs p(95)=172.77µs p(99.9)=1.94ms 
     http_req_sending...............: avg=32.13µs min=4.1µs  med=7.71µs  max=170.83ms p(90)=15.31µs p(95)=92.54µs  p(99.9)=1.96ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.37ms min=7.86ms med=11.9ms  max=286.75ms p(90)=15.21ms p(95)=16.5ms   p(99.9)=24.05ms
     http_reqs......................: 473523  3915.715919/s
     iteration_duration.............: avg=12.66ms min=8.06ms med=12.18ms max=298.95ms p(90)=15.53ms p(95)=16.83ms  p(99.9)=24.5ms 
     iterations.....................: 473423  3914.888987/s
     success_rate...................: 100.00% ✓ 473423      ✗ 0     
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

     checks.........................: 100.00% ✓ 1416153     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=2.38µs  min=781ns   med=1.85µs  max=4.26ms   p(90)=3.01µs  p(95)=3.67µs   p(99.9)=25.36µs
     http_req_connecting............: avg=217ns   min=0s      med=0s      max=4.21ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.51ms min=8.01ms  med=12.04ms max=296.82ms p(90)=15.21ms p(95)=16.54ms  p(99.9)=24.17ms
       { expected_response:true }...: avg=12.51ms min=8.01ms  med=12.04ms max=296.82ms p(90)=15.21ms p(95)=16.54ms  p(99.9)=24.17ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472151
     http_req_receiving.............: avg=70.68µs min=23.15µs med=44.9µs  max=84.43ms  p(90)=90.08µs p(95)=181.38µs p(99.9)=1.87ms 
     http_req_sending...............: avg=32.26µs min=4.35µs  med=7.97µs  max=120.89ms p(90)=15.03µs p(95)=97.02µs  p(99.9)=1.83ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.41ms min=7.97ms  med=11.95ms max=296.38ms p(90)=15.08ms p(95)=16.39ms  p(99.9)=23.77ms
     http_reqs......................: 472151  3903.838557/s
     iteration_duration.............: avg=12.7ms  min=8.19ms  med=12.23ms max=307.18ms p(90)=15.4ms  p(95)=16.74ms  p(99.9)=24.37ms
     iterations.....................: 472051  3903.011737/s
     success_rate...................: 100.00% ✓ 472051      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1413135     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 566 MB  4.7 MB/s
     http_req_blocked...............: avg=2.7µs   min=872ns   med=2.23µs  max=1.88ms   p(90)=3.67µs  p(95)=4.53µs   p(99.9)=32.46µs
     http_req_connecting............: avg=82ns    min=0s      med=0s      max=1.84ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.52ms min=7.82ms  med=11.99ms max=291.46ms p(90)=15.52ms p(95)=16.97ms  p(99.9)=24.59ms
       { expected_response:true }...: avg=12.52ms min=7.82ms  med=11.99ms max=291.46ms p(90)=15.52ms p(95)=16.97ms  p(99.9)=24.59ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471145
     http_req_receiving.............: avg=73.7µs  min=23.39µs med=44.22µs max=14.96ms  p(90)=96.62µs p(95)=191.62µs p(99.9)=2.28ms 
     http_req_sending...............: avg=35.27µs min=4.2µs   med=8.38µs  max=198.39ms p(90)=17.7µs  p(95)=101.98µs p(99.9)=2.33ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.42ms min=7.78ms  med=11.89ms max=291ms    p(90)=15.38ms p(95)=16.8ms   p(99.9)=24.4ms 
     http_reqs......................: 471145  3896.099832/s
     iteration_duration.............: avg=12.72ms min=7.98ms  med=12.19ms max=299.58ms p(90)=15.72ms p(95)=17.18ms  p(99.9)=24.84ms
     iterations.....................: 471045  3895.272889/s
     success_rate...................: 100.00% ✓ 471045      ✗ 0     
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

     checks.........................: 100.00% ✓ 1410531     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 565 MB  4.7 MB/s
     http_req_blocked...............: avg=2.64µs  min=811ns   med=2.05µs  max=6.42ms   p(90)=3.35µs  p(95)=4.1µs   p(99.9)=28.16µs
     http_req_connecting............: avg=224ns   min=0s      med=0s      max=6.12ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=12.56ms min=7.99ms  med=12.06ms max=287.78ms p(90)=15.5ms  p(95)=16.85ms p(99.9)=24.65ms
       { expected_response:true }...: avg=12.56ms min=7.99ms  med=12.06ms max=287.78ms p(90)=15.5ms  p(95)=16.85ms p(99.9)=24.65ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 470277
     http_req_receiving.............: avg=72.41µs min=23.98µs med=44.51µs max=151.75ms p(90)=93.04µs p(95)=186.4µs p(99.9)=2.15ms 
     http_req_sending...............: avg=32.65µs min=4.35µs  med=8.26µs  max=154.69ms p(90)=16.46µs p(95)=97.49µs p(99.9)=1.91ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=12.45ms min=7.92ms  med=11.96ms max=286.59ms p(90)=15.36ms p(95)=16.69ms p(99.9)=24.49ms
     http_reqs......................: 470277  3888.822235/s
     iteration_duration.............: avg=12.75ms min=8.13ms  med=12.25ms max=303.23ms p(90)=15.69ms p(95)=17.05ms p(99.9)=24.93ms
     iterations.....................: 470177  3887.995314/s
     success_rate...................: 100.00% ✓ 470177      ✗ 0     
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

     checks.........................: 100.00% ✓ 1307895     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 524 MB  4.3 MB/s
     http_req_blocked...............: avg=2.59µs  min=801ns   med=1.84µs  max=6.8ms    p(90)=3.04µs  p(95)=3.74µs   p(99.9)=25.62µs
     http_req_connecting............: avg=382ns   min=0s      med=0s      max=6.75ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.56ms min=8.18ms  med=13.17ms max=277.55ms p(90)=16.55ms p(95)=17.75ms  p(99.9)=24.82ms
       { expected_response:true }...: avg=13.56ms min=8.18ms  med=13.17ms max=277.55ms p(90)=16.55ms p(95)=17.75ms  p(99.9)=24.82ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 436065
     http_req_receiving.............: avg=69.35µs min=24.18µs med=43.99µs max=206.16ms p(90)=90.63µs p(95)=167.31µs p(99.9)=1.72ms 
     http_req_sending...............: avg=32.34µs min=4.05µs  med=7.91µs  max=231.63ms p(90)=15.79µs p(95)=92.98µs  p(99.9)=1.85ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.46ms min=8.12ms  med=13.07ms max=255.25ms p(90)=16.43ms p(95)=17.63ms  p(99.9)=24.48ms
     http_reqs......................: 436065  3605.440822/s
     iteration_duration.............: avg=13.75ms min=8.34ms  med=13.35ms max=289.1ms  p(90)=16.73ms p(95)=17.93ms  p(99.9)=25.04ms
     iterations.....................: 435965  3604.61401/s
     success_rate...................: 100.00% ✓ 435965      ✗ 0     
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

     checks.........................: 100.00% ✓ 1301964     ✗ 0     
     data_received..................: 38 GB   314 MB/s
     data_sent......................: 522 MB  4.3 MB/s
     http_req_blocked...............: avg=2.81µs  min=901ns   med=2.25µs  max=3.84ms   p(90)=3.58µs  p(95)=4.3µs    p(99.9)=32.44µs
     http_req_connecting............: avg=207ns   min=0s      med=0s      max=3.8ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.62ms min=8.11ms  med=13.17ms max=278.74ms p(90)=16.74ms p(95)=18.04ms  p(99.9)=25.59ms
       { expected_response:true }...: avg=13.62ms min=8.11ms  med=13.17ms max=278.74ms p(90)=16.74ms p(95)=18.04ms  p(99.9)=25.59ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 434088
     http_req_receiving.............: avg=72.78µs min=24.07µs med=46.5µs  max=49.78ms  p(90)=96.02µs p(95)=189.07µs p(99.9)=1.76ms 
     http_req_sending...............: avg=33.55µs min=4.24µs  med=8.73µs  max=136.82ms p(90)=17.66µs p(95)=102.73µs p(99.9)=1.82ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.51ms min=8.06ms  med=13.07ms max=278.61ms p(90)=16.62ms p(95)=17.9ms   p(99.9)=25.35ms
     http_reqs......................: 434088  3588.908194/s
     iteration_duration.............: avg=13.81ms min=8.32ms  med=13.36ms max=301.27ms p(90)=16.93ms p(95)=18.23ms  p(99.9)=25.82ms
     iterations.....................: 433988  3588.081424/s
     success_rate...................: 100.00% ✓ 433988      ✗ 0     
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

     checks.........................: 100.00% ✓ 630441      ✗ 0     
     data_received..................: 18 GB   151 MB/s
     data_sent......................: 253 MB  2.1 MB/s
     http_req_blocked...............: avg=3.7µs   min=911ns   med=2.86µs  max=4.3ms    p(90)=4.84µs   p(95)=5.73µs   p(99.9)=38.39µs 
     http_req_connecting............: avg=478ns   min=0s      med=0s      max=4.27ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=28.31ms min=17.45ms med=27.85ms max=292.65ms p(90)=32.54ms  p(95)=34.26ms  p(99.9)=45.34ms 
       { expected_response:true }...: avg=28.31ms min=17.45ms med=27.85ms max=292.65ms p(90)=32.54ms  p(95)=34.26ms  p(99.9)=45.34ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 210247
     http_req_receiving.............: avg=80.52µs min=23.74µs med=60.92µs max=203.72ms p(90)=108.94µs p(95)=137.12µs p(99.9)=1.1ms   
     http_req_sending...............: avg=28.18µs min=4.53µs  med=11.93µs max=112.07ms p(90)=21.25µs  p(95)=27.72µs  p(99.9)=945.31µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.2ms  min=17.38ms med=27.75ms max=282.26ms p(90)=32.44ms  p(95)=34.16ms  p(99.9)=45.09ms 
     http_reqs......................: 210247  1724.460731/s
     iteration_duration.............: avg=28.54ms min=18.62ms med=28.07ms max=307.6ms  p(90)=32.76ms  p(95)=34.48ms  p(99.9)=45.61ms 
     iterations.....................: 210147  1723.640524/s
     success_rate...................: 100.00% ✓ 210147      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 582780      ✗ 0     
     data_received..................: 17 GB   140 MB/s
     data_sent......................: 234 MB  1.9 MB/s
     http_req_blocked...............: avg=3.21µs  min=811ns   med=2.15µs  max=3.64ms   p(90)=4.43µs   p(95)=5.37µs   p(99.9)=34.5µs 
     http_req_connecting............: avg=507ns   min=0s      med=0s      max=3.6ms    p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.63ms min=17.73ms med=30.27ms max=300.29ms p(90)=35.44ms  p(95)=36.98ms  p(99.9)=44.12ms
       { expected_response:true }...: avg=30.63ms min=17.73ms med=30.27ms max=300.29ms p(90)=35.44ms  p(95)=36.98ms  p(99.9)=44.12ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 194360
     http_req_receiving.............: avg=76.71µs min=23.57µs med=53.72µs max=163.58ms p(90)=114.44µs p(95)=150.78µs p(99.9)=1.19ms 
     http_req_sending...............: avg=27.68µs min=4.26µs  med=9.03µs  max=140.62ms p(90)=21.35µs  p(95)=30.67µs  p(99.9)=1.14ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.53ms min=17.6ms  med=30.17ms max=299.87ms p(90)=35.34ms  p(95)=36.87ms  p(99.9)=43.94ms
     http_reqs......................: 194360  1594.280036/s
     iteration_duration.............: avg=30.87ms min=19.37ms med=30.5ms  max=308.6ms  p(90)=35.65ms  p(95)=37.19ms  p(99.9)=44.35ms
     iterations.....................: 194260  1593.459765/s
     success_rate...................: 100.00% ✓ 194260      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 536184      ✗ 0     
     data_received..................: 16 GB   128 MB/s
     data_sent......................: 215 MB  1.8 MB/s
     http_req_blocked...............: avg=2.93µs  min=861ns   med=2.1µs   max=3.7ms    p(90)=3.62µs  p(95)=4.32µs   p(99.9)=30.3µs  
     http_req_connecting............: avg=501ns   min=0s      med=0s      max=3.65ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.35ms min=16.9ms  med=32.68ms max=298.67ms p(90)=40.12ms p(95)=42.44ms  p(99.9)=54.31ms 
       { expected_response:true }...: avg=33.35ms min=16.9ms  med=32.68ms max=298.67ms p(90)=40.12ms p(95)=42.44ms  p(99.9)=54.31ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 178828
     http_req_receiving.............: avg=70.31µs min=26.36µs med=58.04µs max=71.06ms  p(90)=97.26µs p(95)=115.61µs p(99.9)=717.26µs
     http_req_sending...............: avg=22.25µs min=4.52µs  med=9.73µs  max=138.88ms p(90)=16.83µs p(95)=20.82µs  p(99.9)=764.3µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.26ms min=16.82ms med=32.6ms  max=298.11ms p(90)=40.03ms p(95)=42.35ms  p(99.9)=54.09ms 
     http_reqs......................: 178828  1466.6414/s
     iteration_duration.............: avg=33.56ms min=20.29ms med=32.87ms max=319.95ms p(90)=40.3ms  p(95)=42.63ms  p(99.9)=54.61ms 
     iterations.....................: 178728  1465.821259/s
     success_rate...................: 100.00% ✓ 178728      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 365181      ✗ 0     
     data_received..................: 11 GB   88 MB/s
     data_sent......................: 146 MB  1.2 MB/s
     http_req_blocked...............: avg=5.12µs  min=1.17µs  med=2.82µs  max=9.02ms   p(90)=4.32µs  p(95)=5µs      p(99.9)=38.66µs 
     http_req_connecting............: avg=1.92µs  min=0s      med=0s      max=8.87ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=49.04ms min=10.09ms med=44.35ms max=302.94ms p(90)=66.57ms p(95)=74.08ms  p(99.9)=138.15ms
       { expected_response:true }...: avg=49.04ms min=10.09ms med=44.35ms max=302.94ms p(90)=66.57ms p(95)=74.08ms  p(99.9)=138.15ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 121827
     http_req_receiving.............: avg=74.85µs min=28.36µs med=64.93µs max=124.1ms  p(90)=97.39µs p(95)=109.76µs p(99.9)=615.36µs
     http_req_sending...............: avg=21.38µs min=4.97µs  med=12.48µs max=126.3ms  p(90)=17.98µs p(95)=20.76µs  p(99.9)=662.34µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.94ms min=9.94ms  med=44.26ms max=301.8ms  p(90)=66.47ms p(95)=73.96ms  p(99.9)=137.8ms 
     http_reqs......................: 121827  1005.282065/s
     iteration_duration.............: avg=49.29ms min=17.34ms med=44.57ms max=311.94ms p(90)=66.79ms p(95)=74.31ms  p(99.9)=138.73ms
     iterations.....................: 121727  1004.456893/s
     success_rate...................: 100.00% ✓ 121727      ✗ 0     
     vus............................: 50      min=0         max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 191931     ✗ 0    
     data_received..................: 5.6 GB  46 MB/s
     data_sent......................: 77 MB   630 kB/s
     http_req_blocked...............: avg=4.41µs  min=1.05µs  med=2.62µs  max=4.19ms   p(90)=3.99µs   p(95)=4.5µs    p(99.9)=44.4µs  
     http_req_connecting............: avg=1.58µs  min=0s      med=0s      max=4.15ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=93.45ms min=19.1ms  med=92.12ms max=325.45ms p(90)=115.82ms p(95)=123.41ms p(99.9)=157.76ms
       { expected_response:true }...: avg=93.45ms min=19.1ms  med=92.12ms max=325.45ms p(90)=115.82ms p(95)=123.41ms p(99.9)=157.76ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 64077
     http_req_receiving.............: avg=76.48µs min=26.95µs med=67.09µs max=102.49ms p(90)=98.42µs  p(95)=111.1µs  p(99.9)=534.86µs
     http_req_sending...............: avg=18.54µs min=4.56µs  med=12.62µs max=63.09ms  p(90)=17.9µs   p(95)=19.55µs  p(99.9)=471.28µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=93.36ms min=18.92ms med=92.03ms max=324.92ms p(90)=115.73ms p(95)=123.32ms p(99.9)=157.36ms
     http_reqs......................: 64077   524.735063/s
     iteration_duration.............: avg=93.8ms  min=28.01ms med=92.37ms max=333.52ms p(90)=116.07ms p(95)=123.63ms p(99.9)=158.42ms
     iterations.....................: 63977   523.91615/s
     success_rate...................: 100.00% ✓ 63977      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 183822     ✗ 0    
     data_received..................: 5.4 GB  44 MB/s
     data_sent......................: 74 MB   603 kB/s
     http_req_blocked...............: avg=4.88µs  min=1.09µs  med=3.1µs   max=4.22ms   p(90)=4.59µs   p(95)=5.25µs   p(99.9)=51.86µs 
     http_req_connecting............: avg=1.55µs  min=0s      med=0s      max=4.17ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=97.54ms min=19.44ms med=96.63ms max=335.14ms p(90)=116.89ms p(95)=123.05ms p(99.9)=154.95ms
       { expected_response:true }...: avg=97.54ms min=19.44ms med=96.63ms max=335.14ms p(90)=116.89ms p(95)=123.05ms p(99.9)=154.95ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61374
     http_req_receiving.............: avg=76.9µs  min=28.73µs med=69.99µs max=47.09ms  p(90)=103.29µs p(95)=115.52µs p(99.9)=588.66µs
     http_req_sending...............: avg=26.19µs min=5.1µs   med=13.79µs max=174.87ms p(90)=19.7µs   p(95)=21.81µs  p(99.9)=524.79µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=97.44ms min=19.35ms med=96.54ms max=334.62ms p(90)=116.79ms p(95)=122.94ms p(99.9)=154.02ms
     http_reqs......................: 61374   502.258803/s
     iteration_duration.............: avg=97.93ms min=42ms    med=96.89ms max=351.13ms p(90)=117.14ms p(95)=123.3ms  p(99.9)=160.08ms
     iterations.....................: 61274   501.440446/s
     success_rate...................: 100.00% ✓ 61274      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 145479     ✗ 0    
     data_received..................: 4.3 GB  35 MB/s
     data_sent......................: 58 MB   478 kB/s
     http_req_blocked...............: avg=5.36µs   min=1.02µs  med=3.11µs   max=8.44ms   p(90)=4.61µs   p(95)=5.23µs   p(99.9)=389.77µs
     http_req_connecting............: avg=1.85µs   min=0s      med=0s       max=4.01ms   p(90)=0s       p(95)=0s       p(99.9)=305.09µs
     http_req_duration..............: avg=123.3ms  min=16.83ms med=118.41ms max=339.02ms p(90)=140.42ms p(95)=152.55ms p(99.9)=300.72ms
       { expected_response:true }...: avg=123.3ms  min=16.83ms med=118.41ms max=339.02ms p(90)=140.42ms p(95)=152.55ms p(99.9)=300.72ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 48593
     http_req_receiving.............: avg=80.52µs  min=28.97µs med=71.93µs  max=15.63ms  p(90)=107.18µs p(95)=120.8µs  p(99.9)=787.55µs
     http_req_sending...............: avg=17.88µs  min=4.92µs  med=14.36µs  max=12.6ms   p(90)=20.43µs  p(95)=22.44µs  p(99.9)=509.98µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=123.2ms  min=16.68ms med=118.31ms max=338.95ms p(90)=140.33ms p(95)=152.45ms p(99.9)=300.64ms
     http_reqs......................: 48593   398.415275/s
     iteration_duration.............: avg=123.76ms min=33.75ms med=118.67ms max=339.34ms p(90)=140.71ms p(95)=152.92ms p(99.9)=301.46ms
     iterations.....................: 48493   397.595373/s
     success_rate...................: 100.00% ✓ 48493      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 98448      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   323 kB/s
     http_req_blocked...............: avg=6.7µs    min=1.21µs  med=3.4µs    max=3.73ms   p(90)=4.8µs    p(95)=5.39µs   p(99.9)=1.72ms  
     http_req_connecting............: avg=3.05µs   min=0s      med=0s       max=3.69ms   p(90)=0s       p(95)=0s       p(99.9)=1.7ms   
     http_req_duration..............: avg=182.17ms min=22.52ms med=193.25ms max=376ms    p(90)=208.71ms p(95)=212.42ms p(99.9)=286.66ms
       { expected_response:true }...: avg=182.17ms min=22.52ms med=193.25ms max=376ms    p(90)=208.71ms p(95)=212.42ms p(99.9)=286.66ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 32916
     http_req_receiving.............: avg=94.61µs  min=32.72µs med=83.21µs  max=91.97ms  p(90)=113.33µs p(95)=123.91µs p(99.9)=505.85µs
     http_req_sending...............: avg=42.28µs  min=5.85µs  med=16.37µs  max=139.21ms p(90)=21.04µs  p(95)=22.92µs  p(99.9)=533.19µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=182.03ms min=22.43ms med=193.05ms max=375.42ms p(90)=208.59ms p(95)=212.29ms p(99.9)=285.79ms
     http_reqs......................: 32916   268.576224/s
     iteration_duration.............: avg=182.94ms min=56.88ms med=194.11ms max=388.08ms p(90)=208.99ms p(95)=212.71ms p(99.9)=287.86ms
     iterations.....................: 32816   267.76028/s
     success_rate...................: 100.00% ✓ 32816      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

