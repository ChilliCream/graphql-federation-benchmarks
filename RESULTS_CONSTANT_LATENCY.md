## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.0 | 3,632 | 3,635 | 3,592 | 0.5% | 348 MB | 98.1 KB |  |
| nitro-router | 16.8.0-rc.1 | 3,620 | 3,650 | 3,615 | 0.4% | 140 MB | 39.7 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 3,605 | 3,615 | 3,591 | 0.3% | 149 MB | 42.4 KB |  |
| fusion-aot-11 | 16.8.0 | 3,600 | 3,619 | 3,584 | 0.4% | 84 MB | 23.8 KB |  |
| fusion-fed-aot-11 | 16.8.0 | 3,583 | 3,598 | 3,563 | 0.4% | 87 MB | 24.7 KB |  |
| fusion-fed-net-11 | 16.8.0 | 3,556 | 3,578 | 3,554 | 0.3% | 342 MB | 98.4 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,534 | 3,558 | 3,513 | 0.5% | 2,308 MB | 668.6 KB |  |
| hive-router-nightly | v0.3.25-nightly.c8e89a46 | 3,377 | 3,387 | 3,359 | 0.4% | 90 MB | 27.3 KB |  |
| hive-router | v0.3.21 | 3,355 | 3,368 | 3,349 | 0.2% | 89 MB | 27.3 KB |  |
| caliban | 3.2.1 | 1,551 | 1,552 | 1,549 | 0.1% | 5,820 MB | 3,842.4 KB |  |
| grafbase | 0.53.5 | 1,422 | 1,432 | 1,419 | 0.4% | 99 MB | 71.4 KB |  |
| cosmo | 0.378.1 | 1,354 | 1,365 | 1,350 | 0.4% | 151 MB | 114.1 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 589 | 591 | 587 | 0.3% | 2,605 MB | 4,529.7 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.15a30865 | 534 | 535 | 533 | 0.2% | 193 MB | 369.8 KB |  |
| apollo-router | v2.19.1 | 507 | 513 | 495 | 1.5% | 184 MB | 371.0 KB |  |
| hive-gateway | 2.15.10 | 285 | 285 | 283 | 0.3% | 3,206 MB | 11,518.5 KB |  |
| apollo-gateway | 2.14.4 | 268 | 271 | 266 | 0.7% | 2,158 MB | 8,244.2 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1317774     ✗ 0     
     data_received..................: 38 GB   318 MB/s
     data_sent......................: 528 MB  4.4 MB/s
     http_req_blocked...............: avg=2.47µs  min=811ns   med=1.88µs  max=3.72ms   p(90)=3.13µs  p(95)=3.93µs   p(99.9)=24.48µs
     http_req_connecting............: avg=227ns   min=0s      med=0s      max=3.67ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.45ms min=8.1ms   med=13.04ms max=280.83ms p(90)=16.57ms p(95)=17.81ms  p(99.9)=25.23ms
       { expected_response:true }...: avg=13.45ms min=8.1ms   med=13.04ms max=280.83ms p(90)=16.57ms p(95)=17.81ms  p(99.9)=25.23ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 439358
     http_req_receiving.............: avg=69.29µs min=24.63µs med=42.9µs  max=136.19ms p(90)=93.49µs p(95)=173.97µs p(99.9)=1.94ms 
     http_req_sending...............: avg=31.9µs  min=4.25µs  med=7.97µs  max=77.03ms  p(90)=16.99µs p(95)=93.29µs  p(99.9)=2ms    
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.35ms min=8.02ms  med=12.94ms max=280.69ms p(90)=16.45ms p(95)=17.69ms  p(99.9)=24.94ms
     http_reqs......................: 439358  3632.695158/s
     iteration_duration.............: avg=13.65ms min=8.26ms  med=13.23ms max=296.31ms p(90)=16.76ms p(95)=18.01ms  p(99.9)=25.48ms
     iterations.....................: 439258  3631.868339/s
     success_rate...................: 100.00% ✓ 439258      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.0-rc.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1313487     ✗ 0     
     data_received..................: 38 GB   317 MB/s
     data_sent......................: 526 MB  4.4 MB/s
     http_req_blocked...............: avg=2.68µs  min=781ns   med=1.85µs  max=8.12ms   p(90)=3.05µs  p(95)=3.81µs   p(99.9)=23.68µs
     http_req_connecting............: avg=442ns   min=0s      med=0s      max=8.09ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.5ms  min=8.03ms  med=13.09ms max=290.83ms p(90)=16.6ms  p(95)=17.84ms  p(99.9)=25.47ms
       { expected_response:true }...: avg=13.5ms  min=8.03ms  med=13.09ms max=290.83ms p(90)=16.6ms  p(95)=17.84ms  p(99.9)=25.47ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 437929
     http_req_receiving.............: avg=68.43µs min=23.61µs med=43.61µs max=47.97ms  p(90)=91.82µs p(95)=167.91µs p(99.9)=1.84ms 
     http_req_sending...............: avg=30.09µs min=4.04µs  med=7.81µs  max=197.48ms p(90)=16.28µs p(95)=90.55µs  p(99.9)=1.66ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.4ms  min=7.97ms  med=13ms    max=289.93ms p(90)=16.49ms p(95)=17.72ms  p(99.9)=25.19ms
     http_reqs......................: 437929  3620.850221/s
     iteration_duration.............: avg=13.69ms min=8.15ms  med=13.28ms max=300.63ms p(90)=16.78ms p(95)=18.02ms  p(99.9)=25.7ms 
     iterations.....................: 437829  3620.023409/s
     success_rate...................: 100.00% ✓ 437829      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.0-rc.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1307829     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 524 MB  4.3 MB/s
     http_req_blocked...............: avg=2.42µs  min=811ns   med=1.85µs  max=4.18ms   p(90)=3.08µs  p(95)=3.91µs   p(99.9)=26.33µs
     http_req_connecting............: avg=219ns   min=0s      med=0s      max=4.13ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.55ms min=8.17ms  med=13.14ms max=266.73ms p(90)=16.68ms p(95)=17.92ms  p(99.9)=24.91ms
       { expected_response:true }...: avg=13.55ms min=8.17ms  med=13.14ms max=266.73ms p(90)=16.68ms p(95)=17.92ms  p(99.9)=24.91ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 436043
     http_req_receiving.............: avg=70.22µs min=24.57µs med=44.27µs max=159.04ms p(90)=93.86µs p(95)=174.62µs p(99.9)=1.88ms 
     http_req_sending...............: avg=32.5µs  min=4.43µs  med=7.94µs  max=158.97ms p(90)=16.32µs p(95)=93.38µs  p(99.9)=1.92ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.45ms min=8.1ms   med=13.05ms max=266.55ms p(90)=16.57ms p(95)=17.8ms   p(99.9)=24.61ms
     http_reqs......................: 436043  3605.053128/s
     iteration_duration.............: avg=13.75ms min=8.36ms  med=13.34ms max=283.94ms p(90)=16.88ms p(95)=18.11ms  p(99.9)=25.13ms
     iterations.....................: 435943  3604.226363/s
     success_rate...................: 100.00% ✓ 435943      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1306185     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 523 MB  4.3 MB/s
     http_req_blocked...............: avg=2.83µs  min=901ns   med=2.26µs  max=7.31ms   p(90)=3.57µs  p(95)=4.28µs   p(99.9)=29.03µs
     http_req_connecting............: avg=213ns   min=0s      med=0s      max=3.53ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.57ms min=8.09ms  med=13.12ms max=265.37ms p(90)=16.79ms p(95)=18.12ms  p(99.9)=26.29ms
       { expected_response:true }...: avg=13.57ms min=8.09ms  med=13.12ms max=265.37ms p(90)=16.79ms p(95)=18.12ms  p(99.9)=26.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 435495
     http_req_receiving.............: avg=73.31µs min=24.68µs med=45.68µs max=131.45ms p(90)=95.75µs p(95)=187.84µs p(99.9)=2.05ms 
     http_req_sending...............: avg=33.78µs min=4.41µs  med=8.58µs  max=95.27ms  p(90)=16.84µs p(95)=100.77µs p(99.9)=1.94ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.46ms min=7.99ms  med=13.01ms max=264.74ms p(90)=16.67ms p(95)=17.98ms  p(99.9)=25.94ms
     http_reqs......................: 435495  3600.675543/s
     iteration_duration.............: avg=13.77ms min=8.31ms  med=13.31ms max=296.52ms p(90)=16.99ms p(95)=18.32ms  p(99.9)=26.51ms
     iterations.....................: 435395  3599.848742/s
     success_rate...................: 100.00% ✓ 435395      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1300059     ✗ 0     
     data_received..................: 38 GB   314 MB/s
     data_sent......................: 521 MB  4.3 MB/s
     http_req_blocked...............: avg=2.79µs  min=851ns   med=1.87µs  max=14.16ms  p(90)=2.96µs  p(95)=3.62µs   p(99.9)=24.73µs
     http_req_connecting............: avg=543ns   min=0s      med=0s      max=8.25ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.64ms min=8.13ms  med=13.24ms max=320.96ms p(90)=16.79ms p(95)=18.06ms  p(99.9)=25.76ms
       { expected_response:true }...: avg=13.64ms min=8.13ms  med=13.24ms max=320.96ms p(90)=16.79ms p(95)=18.06ms  p(99.9)=25.76ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 433453
     http_req_receiving.............: avg=67.17µs min=23.79µs med=43.01µs max=145.34ms p(90)=89.63µs p(95)=167.77µs p(99.9)=1.7ms  
     http_req_sending...............: avg=30.9µs  min=4.21µs  med=7.83µs  max=145.16ms p(90)=15.29µs p(95)=90.83µs  p(99.9)=1.76ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.54ms min=8.07ms  med=13.15ms max=313.04ms p(90)=16.68ms p(95)=17.94ms  p(99.9)=25.52ms
     http_reqs......................: 433453  3583.727377/s
     iteration_duration.............: avg=13.83ms min=8.26ms  med=13.43ms max=342.94ms p(90)=16.97ms p(95)=18.24ms  p(99.9)=25.99ms
     iterations.....................: 433353  3582.900591/s
     success_rate...................: 100.00% ✓ 433353      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1290300     ✗ 0     
     data_received..................: 38 GB   311 MB/s
     data_sent......................: 517 MB  4.3 MB/s
     http_req_blocked...............: avg=2.47µs  min=772ns   med=1.82µs  max=4.18ms   p(90)=3.08µs  p(95)=3.89µs   p(99.9)=24.86µs
     http_req_connecting............: avg=270ns   min=0s      med=0s      max=4.13ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.74ms min=8.07ms  med=13.35ms max=277.99ms p(90)=16.91ms p(95)=18.16ms  p(99.9)=25.51ms
       { expected_response:true }...: avg=13.74ms min=8.07ms  med=13.35ms max=277.99ms p(90)=16.91ms p(95)=18.16ms  p(99.9)=25.51ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 430200
     http_req_receiving.............: avg=71.24µs min=23.99µs med=44.14µs max=147.63ms p(90)=94.01µs p(95)=173.49µs p(99.9)=1.97ms 
     http_req_sending...............: avg=31.34µs min=4.11µs  med=7.85µs  max=206.59ms p(90)=16.66µs p(95)=92.26µs  p(99.9)=1.89ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.64ms min=8.03ms  med=13.25ms max=277.77ms p(90)=16.79ms p(95)=18.03ms  p(99.9)=25.26ms
     http_reqs......................: 430200  3556.885409/s
     iteration_duration.............: avg=13.94ms min=8.19ms  med=13.54ms max=295.98ms p(90)=17.09ms p(95)=18.35ms  p(99.9)=25.74ms
     iterations.....................: 430100  3556.058611/s
     success_rate...................: 100.00% ✓ 430100      ✗ 0     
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

     checks.........................: 100.00% ✓ 1282164     ✗ 0     
     data_received..................: 37 GB   309 MB/s
     data_sent......................: 514 MB  4.2 MB/s
     http_req_blocked...............: avg=2.99µs  min=882ns   med=2.42µs  max=3.4ms    p(90)=3.81µs  p(95)=4.58µs   p(99.9)=30.91µs
     http_req_connecting............: avg=207ns   min=0s      med=0s      max=3.36ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.82ms min=8.14ms  med=13.36ms max=291.1ms  p(90)=17.08ms p(95)=18.44ms  p(99.9)=26.49ms
       { expected_response:true }...: avg=13.82ms min=8.14ms  med=13.36ms max=291.1ms  p(90)=17.08ms p(95)=18.44ms  p(99.9)=26.49ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 427488
     http_req_receiving.............: avg=74.15µs min=23.67µs med=46.22µs max=89.72ms  p(90)=97.91µs p(95)=192.47µs p(99.9)=1.99ms 
     http_req_sending...............: avg=34.64µs min=4.3µs   med=8.99µs  max=117.37ms p(90)=18.09µs p(95)=103.9µs  p(99.9)=1.97ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.72ms min=8.09ms  med=13.26ms max=290.72ms p(90)=16.96ms p(95)=18.3ms   p(99.9)=26.23ms
     http_reqs......................: 427488  3534.257062/s
     iteration_duration.............: avg=14.02ms min=8.27ms  med=13.56ms max=301.54ms p(90)=17.28ms p(95)=18.64ms  p(99.9)=26.73ms
     iterations.....................: 427388  3533.430312/s
     success_rate...................: 100.00% ✓ 427388      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.25-nightly.c8e89a46)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1225428     ✗ 0     
     data_received..................: 36 GB   295 MB/s
     data_sent......................: 491 MB  4.1 MB/s
     http_req_blocked...............: avg=3.01µs  min=882ns   med=2.37µs  max=4.16ms   p(90)=3.94µs  p(95)=4.79µs   p(99.9)=34.29µs
     http_req_connecting............: avg=252ns   min=0s      med=0s      max=4.11ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=14.47ms min=8.37ms  med=14.08ms max=290.24ms p(90)=17.67ms p(95)=18.98ms  p(99.9)=26.9ms 
       { expected_response:true }...: avg=14.47ms min=8.37ms  med=14.08ms max=290.24ms p(90)=17.67ms p(95)=18.98ms  p(99.9)=26.9ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 408576
     http_req_receiving.............: avg=74.91µs min=24.21µs med=47.33µs max=43.76ms  p(90)=102.8µs p(95)=191.92µs p(99.9)=1.83ms 
     http_req_sending...............: avg=35.23µs min=4.4µs   med=9µs     max=128.06ms p(90)=19.58µs p(95)=104.6µs  p(99.9)=1.84ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=14.36ms min=8.27ms  med=13.98ms max=289.64ms p(90)=17.55ms p(95)=18.84ms  p(99.9)=26.63ms
     http_reqs......................: 408576  3377.545414/s
     iteration_duration.............: avg=14.67ms min=8.59ms  med=14.28ms max=299.28ms p(90)=17.87ms p(95)=19.18ms  p(99.9)=27.12ms
     iterations.....................: 408476  3376.718751/s
     success_rate...................: 100.00% ✓ 408476      ✗ 0     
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

     checks.........................: 100.00% ✓ 1217529     ✗ 0     
     data_received..................: 36 GB   294 MB/s
     data_sent......................: 488 MB  4.0 MB/s
     http_req_blocked...............: avg=2.53µs  min=772ns   med=1.9µs   max=3.61ms   p(90)=3.37µs  p(95)=4.25µs   p(99.9)=27.05µs
     http_req_connecting............: avg=233ns   min=0s      med=0s      max=3.56ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=14.58ms min=8.42ms  med=14.23ms max=272.9ms  p(90)=17.65ms p(95)=18.9ms   p(99.9)=26.14ms
       { expected_response:true }...: avg=14.58ms min=8.42ms  med=14.23ms max=272.9ms  p(90)=17.65ms p(95)=18.9ms   p(99.9)=26.14ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 405943
     http_req_receiving.............: avg=68.92µs min=23.59µs med=43.48µs max=171.07ms p(90)=96.22µs p(95)=171.99µs p(99.9)=1.55ms 
     http_req_sending...............: avg=30.96µs min=4.06µs  med=8.08µs  max=89.42ms  p(90)=18.17µs p(95)=94.55µs  p(99.9)=1.71ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=14.48ms min=8.38ms  med=14.14ms max=265.04ms p(90)=17.55ms p(95)=18.78ms  p(99.9)=25.86ms
     http_reqs......................: 405943  3355.612521/s
     iteration_duration.............: avg=14.77ms min=8.54ms  med=14.42ms max=282.67ms p(90)=17.84ms p(95)=19.09ms  p(99.9)=26.37ms
     iterations.....................: 405843  3354.785899/s
     success_rate...................: 100.00% ✓ 405843      ✗ 0     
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

     checks.........................: 100.00% ✓ 567288      ✗ 0     
     data_received..................: 17 GB   136 MB/s
     data_sent......................: 227 MB  1.9 MB/s
     http_req_blocked...............: avg=5.06µs  min=1.06µs  med=3.17µs  max=9.1ms    p(90)=5.15µs   p(95)=6.02µs   p(99.9)=38.95µs 
     http_req_connecting............: avg=1.45µs  min=0s      med=0s      max=9.04ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=31.47ms min=17.97ms med=31.02ms max=287.94ms p(90)=36.42ms  p(95)=38.31ms  p(99.9)=49.63ms 
       { expected_response:true }...: avg=31.47ms min=17.97ms med=31.02ms max=287.94ms p(90)=36.42ms  p(95)=38.31ms  p(99.9)=49.63ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 189196
     http_req_receiving.............: avg=83.66µs min=26.82µs med=66.87µs max=216.18ms p(90)=112.44µs p(95)=136.66µs p(99.9)=1.32ms  
     http_req_sending...............: avg=26.49µs min=4.98µs  med=13.17µs max=118.56ms p(90)=21.32µs  p(95)=26.19µs  p(99.9)=884.06µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=31.36ms min=17.83ms med=30.91ms max=287.08ms p(90)=36.31ms  p(95)=38.2ms   p(99.9)=49.48ms 
     http_reqs......................: 189196  1551.314716/s
     iteration_duration.............: avg=31.71ms min=20.34ms med=31.25ms max=306.63ms p(90)=36.65ms  p(95)=38.54ms  p(99.9)=49.91ms 
     iterations.....................: 189096  1550.494765/s
     success_rate...................: 100.00% ✓ 189096      ✗ 0     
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

     checks.........................: 100.00% ✓ 519918      ✗ 0     
     data_received..................: 15 GB   125 MB/s
     data_sent......................: 208 MB  1.7 MB/s
     http_req_blocked...............: avg=4.06µs  min=791ns   med=2.11µs  max=9.03ms   p(90)=4.42µs   p(95)=5.35µs   p(99.9)=37.71µs
     http_req_connecting............: avg=1.34µs  min=0s      med=0s      max=8.87ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=34.36ms min=16.92ms med=34.11ms max=311.01ms p(90)=40.16ms  p(95)=41.86ms  p(99.9)=50.28ms
       { expected_response:true }...: avg=34.36ms min=16.92ms med=34.11ms max=311.01ms p(90)=40.16ms  p(95)=41.86ms  p(99.9)=50.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 173406
     http_req_receiving.............: avg=79.53µs min=25.63µs med=52.52µs max=240.3ms  p(90)=115.48µs p(95)=159.68µs p(99.9)=1.54ms 
     http_req_sending...............: avg=31.07µs min=4.25µs  med=8.9µs   max=251.21ms p(90)=22.12µs  p(95)=38.77µs  p(99.9)=1.34ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=34.25ms min=16.77ms med=34.01ms max=292.69ms p(90)=40.06ms  p(95)=41.75ms  p(99.9)=49.97ms
     http_reqs......................: 173406  1422.356945/s
     iteration_duration.............: avg=34.61ms min=20.14ms med=34.34ms max=325.58ms p(90)=40.38ms  p(95)=42.08ms  p(99.9)=50.53ms
     iterations.....................: 173306  1421.536698/s
     success_rate...................: 100.00% ✓ 173306      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 495462      ✗ 0     
     data_received..................: 15 GB   119 MB/s
     data_sent......................: 199 MB  1.6 MB/s
     http_req_blocked...............: avg=3.28µs  min=891ns   med=1.96µs  max=77.44ms  p(90)=3.25µs  p(95)=3.89µs   p(99.9)=28.45µs 
     http_req_connecting............: avg=564ns   min=0s      med=0s      max=3.45ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=36.11ms min=17.95ms med=35.57ms max=308.97ms p(90)=43.25ms p(95)=45.71ms  p(99.9)=59.21ms 
       { expected_response:true }...: avg=36.11ms min=17.95ms med=35.57ms max=308.97ms p(90)=43.25ms p(95)=45.71ms  p(99.9)=59.21ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 165254
     http_req_receiving.............: avg=70.86µs min=26.64µs med=59.86µs max=83.06ms  p(90)=96.04µs p(95)=113.21µs p(99.9)=646.75µs
     http_req_sending...............: avg=18.53µs min=4.57µs  med=9.65µs  max=110.37ms p(90)=15.76µs p(95)=19.36µs  p(99.9)=690.21µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=36.02ms min=17.81ms med=35.49ms max=308.18ms p(90)=43.17ms p(95)=45.62ms  p(99.9)=59.08ms 
     http_reqs......................: 165254  1354.863087/s
     iteration_duration.............: avg=36.32ms min=18.19ms med=35.77ms max=321.28ms p(90)=43.44ms p(95)=45.89ms  p(99.9)=59.56ms 
     iterations.....................: 165154  1354.04322/s
     success_rate...................: 100.00% ✓ 165154      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 215793     ✗ 0    
     data_received..................: 6.3 GB  52 MB/s
     data_sent......................: 87 MB   708 kB/s
     http_req_blocked...............: avg=5.84µs  min=1.23µs  med=3.08µs  max=5.49ms   p(90)=4.6µs    p(95)=5.25µs   p(99.9)=45.84µs 
     http_req_connecting............: avg=2.47µs  min=0s      med=0s      max=5.46ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=83.09ms min=19.83ms med=81.19ms max=373.2ms  p(90)=96.6ms   p(95)=104.8ms  p(99.9)=206.93ms
       { expected_response:true }...: avg=83.09ms min=19.83ms med=81.19ms max=373.2ms  p(90)=96.6ms   p(95)=104.8ms  p(99.9)=206.93ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 72031
     http_req_receiving.............: avg=82.07µs min=32.41µs med=74.19µs max=62.4ms   p(90)=106.89µs p(95)=119.19µs p(99.9)=559.75µs
     http_req_sending...............: avg=24.4µs  min=5.48µs  med=14.45µs max=185.5ms  p(90)=20.04µs  p(95)=22.27µs  p(99.9)=638.52µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=82.98ms min=19.76ms med=81.09ms max=370.7ms  p(90)=96.51ms  p(95)=104.7ms  p(99.9)=206.7ms 
     http_reqs......................: 72031   589.466167/s
     iteration_duration.............: avg=83.42ms min=29.8ms  med=81.44ms max=384.61ms p(90)=96.84ms  p(95)=105.07ms p(99.9)=209.2ms 
     iterations.....................: 71931   588.647817/s
     success_rate...................: 100.00% ✓ 71931      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.15a30865)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 195573     ✗ 0    
     data_received..................: 5.7 GB  47 MB/s
     data_sent......................: 78 MB   642 kB/s
     http_req_blocked...............: avg=6.71µs  min=1.05µs  med=2.78µs  max=133.24ms p(90)=4.33µs   p(95)=4.91µs   p(99.9)=52.25µs 
     http_req_connecting............: avg=1.47µs  min=0s      med=0s      max=4.11ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=91.69ms min=19.66ms med=90.36ms max=312.13ms p(90)=114.07ms p(95)=121.78ms p(99.9)=160.3ms 
       { expected_response:true }...: avg=91.69ms min=19.66ms med=90.36ms max=312.13ms p(90)=114.07ms p(95)=121.78ms p(99.9)=160.3ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 65291
     http_req_receiving.............: avg=75.83µs min=27.17µs med=68.55µs max=106.59ms p(90)=101.52µs p(95)=114.16µs p(99.9)=534.84µs
     http_req_sending...............: avg=22.15µs min=4.78µs  med=13.73µs max=112.46ms p(90)=19.46µs  p(95)=21.5µs   p(99.9)=539.37µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=91.59ms min=19.57ms med=90.27ms max=301.45ms p(90)=113.98ms p(95)=121.68ms p(99.9)=159.35ms
     http_reqs......................: 65291   534.282723/s
     iteration_duration.............: avg=92.05ms min=32.51ms med=90.63ms max=320.76ms p(90)=114.31ms p(95)=122.03ms p(99.9)=162.36ms
     iterations.....................: 65191   533.464414/s
     success_rate...................: 100.00% ✓ 65191      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 185673     ✗ 0    
     data_received..................: 5.4 GB  44 MB/s
     data_sent......................: 74 MB   609 kB/s
     http_req_blocked...............: avg=8.09µs  min=1µs     med=2.83µs  max=211.62ms p(90)=4.3µs    p(95)=4.83µs   p(99.9)=52.91µs 
     http_req_connecting............: avg=1.63µs  min=0s      med=0s      max=4.19ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=96.59ms min=18.75ms med=94.87ms max=308.32ms p(90)=122.2ms  p(95)=130.75ms p(99.9)=169.5ms 
       { expected_response:true }...: avg=96.59ms min=18.75ms med=94.87ms max=308.32ms p(90)=122.2ms  p(95)=130.75ms p(99.9)=169.5ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 61991
     http_req_receiving.............: avg=78.22µs min=28.96µs med=71.49µs max=144.05ms p(90)=104.02µs p(95)=116.45µs p(99.9)=472.89µs
     http_req_sending...............: avg=21.67µs min=4.94µs  med=14.02µs max=112.99ms p(90)=19.62µs  p(95)=21.51µs  p(99.9)=496.14µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=96.49ms min=18.67ms med=94.79ms max=307.71ms p(90)=122.11ms p(95)=130.64ms p(99.9)=169.04ms
     http_reqs......................: 61991   507.26098/s
     iteration_duration.............: avg=96.96ms min=35.66ms med=95.16ms max=324.59ms p(90)=122.48ms p(95)=131.04ms p(99.9)=171.49ms
     iterations.....................: 61891   506.442698/s
     success_rate...................: 100.00% ✓ 61891      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 104196     ✗ 0    
     data_received..................: 3.0 GB  25 MB/s
     data_sent......................: 42 MB   343 kB/s
     http_req_blocked...............: avg=10.83µs  min=1.07µs  med=2.96µs   max=9.45ms   p(90)=4.3µs    p(95)=4.84µs   p(99.9)=3.52ms  
     http_req_connecting............: avg=6.98µs   min=0s      med=0s       max=9.03ms   p(90)=0s       p(95)=0s       p(99.9)=2.67ms  
     http_req_duration..............: avg=172.13ms min=17.57ms med=158.68ms max=725.24ms p(90)=192.05ms p(95)=207.58ms p(99.9)=689.22ms
       { expected_response:true }...: avg=172.13ms min=17.57ms med=158.68ms max=725.24ms p(90)=192.05ms p(95)=207.58ms p(99.9)=689.22ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 34832
     http_req_receiving.............: avg=85.95µs  min=32.32µs med=80.15µs  max=71.93ms  p(90)=110.42µs p(95)=121.78µs p(99.9)=519.23µs
     http_req_sending...............: avg=20.07µs  min=5.19µs  med=15.24µs  max=32.79ms  p(90)=19.64µs  p(95)=21.26µs  p(99.9)=965.91µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=172.02ms min=17.47ms med=158.58ms max=725.18ms p(90)=191.94ms p(95)=207.42ms p(99.9)=689.14ms
     http_reqs......................: 34832   285.406623/s
     iteration_duration.............: avg=172.82ms min=60.99ms med=159ms    max=725.39ms p(90)=192.31ms p(95)=207.99ms p(99.9)=689.48ms
     iterations.....................: 34732   284.587242/s
     success_rate...................: 100.00% ✓ 34732      ✗ 0    
     vus............................: 30      min=0        max=50 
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

     checks.........................: 100.00% ✓ 98544      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   323 kB/s
     http_req_blocked...............: avg=6.54µs   min=1.27µs  med=3.26µs   max=3.68ms   p(90)=4.62µs   p(95)=5.21µs   p(99.9)=1.63ms  
     http_req_connecting............: avg=3.05µs   min=0s      med=0s       max=3.64ms   p(90)=0s       p(95)=0s       p(99.9)=1.6ms   
     http_req_duration..............: avg=181.98ms min=22.8ms  med=189.12ms max=365.33ms p(90)=218.75ms p(95)=223.64ms p(99.9)=291.58ms
       { expected_response:true }...: avg=181.98ms min=22.8ms  med=189.12ms max=365.33ms p(90)=218.75ms p(95)=223.64ms p(99.9)=291.58ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 32948
     http_req_receiving.............: avg=86.45µs  min=32.14µs med=81.77µs  max=14.65ms  p(90)=113µs    p(95)=124.35µs p(99.9)=541.95µs
     http_req_sending...............: avg=27.2µs   min=5.95µs  med=16.15µs  max=164.42ms p(90)=21.23µs  p(95)=23.03µs  p(99.9)=468.71µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=181.86ms min=22.71ms med=189.01ms max=364.82ms p(90)=218.64ms p(95)=223.54ms p(99.9)=291.49ms
     http_reqs......................: 32948   268.79911/s
     iteration_duration.............: avg=182.75ms min=66.25ms med=189.41ms max=379.24ms p(90)=219.03ms p(95)=223.9ms  p(99.9)=293.89ms
     iterations.....................: 32848   267.983282/s
     success_rate...................: 100.00% ✓ 32848      ✗ 0    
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

