## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-nightly-net-11 | 16.8.0-p.25 | 3,608 | 3,620 | 3,593 | 0.3% | 345 MB | 97.9 KB |  |
| nitro-router-fed | 16.8.0-p.25 | 3,596 | 3,609 | 3,583 | 0.3% | 140 MB | 40.0 KB |  |
| fusion-net-11 | 16.7.7 | 3,595 | 3,629 | 3,584 | 0.5% | 366 MB | 104.2 KB |  |
| fusion-aot-11 | 16.7.7 | 3,589 | 3,596 | 3,571 | 0.3% | 113 MB | 32.3 KB |  |
| fusion-nightly-fed-aot-11 | 16.8.0-p.25 | 3,586 | 3,597 | 3,574 | 0.2% | 95 MB | 27.1 KB |  |
| fusion-fed-aot-11 | 16.7.7 | 3,585 | 3,595 | 3,571 | 0.3% | 114 MB | 32.6 KB |  |
| fusion-nightly-aot-11 | 16.8.0-p.25 | 3,581 | 3,606 | 3,574 | 0.4% | 93 MB | 26.6 KB |  |
| nitro-router | 16.8.0-p.25 | 3,568 | 3,584 | 3,554 | 0.4% | 145 MB | 41.6 KB |  |
| fusion-fed-net-11 | 16.7.7 | 3,558 | 3,570 | 3,548 | 0.2% | 364 MB | 104.7 KB |  |
| fusion-nightly-fed-net-11 | 16.8.0-p.25 | 3,552 | 3,555 | 3,544 | 0.1% | 354 MB | 102.1 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,527 | 3,552 | 3,505 | 0.5% | 2,307 MB | 669.9 KB |  |
| hive-router | v0.3.21 | 3,390 | 3,399 | 3,374 | 0.3% | 89 MB | 27.0 KB |  |
| hive-router-nightly | v0.3.21-nightly.f689b548 | 3,354 | 3,368 | 3,347 | 0.3% | 89 MB | 27.2 KB |  |
| grafbase | 0.53.5 | 1,447 | 1,457 | 1,441 | 0.5% | 100 MB | 70.8 KB |  |
| caliban | 3.2.1 | 1,417 | 1,423 | 1,414 | 0.3% | 5,039 MB | 3,641.3 KB |  |
| cosmo | 0.378.1 | 1,345 | 1,347 | 1,342 | 0.1% | 151 MB | 114.7 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 591 | 591 | 586 | 0.4% | 2,592 MB | 4,491.8 KB |  |
| apollo-router | v2.19.1 | 490 | 491 | 490 | 0.1% | 181 MB | 377.5 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.df66ce1d | 479 | 481 | 478 | 0.2% | 193 MB | 412.1 KB |  |
| hive-gateway | 2.15.10 | 286 | 287 | 285 | 0.3% | 3,303 MB | 11,824.4 KB |  |
| apollo-gateway | 2.14.4 | 271 | 274 | 271 | 0.5% | 2,160 MB | 8,161.2 KB |  |


### Details

<details>
  <summary>Summary for: fusion-nightly-net-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1308978     ✗ 0     
     data_received..................: 38 GB   316 MB/s
     data_sent......................: 524 MB  4.3 MB/s
     http_req_blocked...............: avg=2.82µs  min=881ns   med=2.23µs max=4.03ms   p(90)=3.52µs  p(95)=4.24µs  p(99.9)=29.22µs
     http_req_connecting............: avg=222ns   min=0s      med=0s     max=3.98ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=13.54ms min=8.02ms  med=13.1ms max=276.13ms p(90)=16.78ms p(95)=18.05ms p(99.9)=25.67ms
       { expected_response:true }...: avg=13.54ms min=8.02ms  med=13.1ms max=276.13ms p(90)=16.78ms p(95)=18.05ms p(99.9)=25.67ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 436426
     http_req_receiving.............: avg=70µs    min=23.23µs med=43.3µs max=159.73ms p(90)=91.75µs p(95)=176.5µs p(99.9)=1.97ms 
     http_req_sending...............: avg=32.57µs min=4.27µs  med=8.26µs max=228.66ms p(90)=15.96µs p(95)=96.66µs p(99.9)=1.98ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s     max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=13.44ms min=7.97ms  med=13ms   max=275.86ms p(90)=16.66ms p(95)=17.92ms p(99.9)=25.38ms
     http_reqs......................: 436426  3608.464131/s
     iteration_duration.............: avg=13.74ms min=8.17ms  med=13.3ms max=299.06ms p(90)=16.97ms p(95)=18.25ms p(99.9)=25.92ms
     iterations.....................: 436326  3607.637309/s
     success_rate...................: 100.00% ✓ 436326      ✗ 0     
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

     checks.........................: 100.00% ✓ 1304787     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 523 MB  4.3 MB/s
     http_req_blocked...............: avg=2.85µs  min=872ns   med=2.25µs  max=4.13ms   p(90)=3.66µs  p(95)=4.47µs   p(99.9)=31.73µs
     http_req_connecting............: avg=214ns   min=0s      med=0s      max=4.09ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.58ms min=8.2ms   med=13.14ms max=272.02ms p(90)=16.75ms p(95)=18.04ms  p(99.9)=25.53ms
       { expected_response:true }...: avg=13.58ms min=8.2ms   med=13.14ms max=272.02ms p(90)=16.75ms p(95)=18.04ms  p(99.9)=25.53ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 435029
     http_req_receiving.............: avg=74.26µs min=24.25µs med=46.21µs max=148.16ms p(90)=99.25µs p(95)=188.08µs p(99.9)=2.02ms 
     http_req_sending...............: avg=34.03µs min=4.35µs  med=8.55µs  max=149.55ms p(90)=17.93µs p(95)=101.29µs p(99.9)=1.96ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.47ms min=8.13ms  med=13.04ms max=271.54ms p(90)=16.63ms p(95)=17.9ms   p(99.9)=25.28ms
     http_reqs......................: 435029  3596.729296/s
     iteration_duration.............: avg=13.78ms min=8.38ms  med=13.34ms max=285.55ms p(90)=16.95ms p(95)=18.24ms  p(99.9)=25.77ms
     iterations.....................: 434929  3595.902517/s
     success_rate...................: 100.00% ✓ 434929      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.7.7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1304259     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 523 MB  4.3 MB/s
     http_req_blocked...............: avg=2.71µs  min=811ns   med=1.82µs  max=8.79ms   p(90)=2.92µs  p(95)=3.57µs   p(99.9)=23.92µs
     http_req_connecting............: avg=541ns   min=0s      med=0s      max=8.67ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.6ms  min=8.21ms  med=13.2ms  max=273.79ms p(90)=16.69ms p(95)=17.94ms  p(99.9)=25.11ms
       { expected_response:true }...: avg=13.6ms  min=8.21ms  med=13.2ms  max=273.79ms p(90)=16.69ms p(95)=17.94ms  p(99.9)=25.11ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 434853
     http_req_receiving.............: avg=66.38µs min=23.48µs med=41.78µs max=105.4ms  p(90)=86.61µs p(95)=164.58µs p(99.9)=1.85ms 
     http_req_sending...............: avg=30.13µs min=4.13µs  med=7.77µs  max=182.46ms p(90)=14.92µs p(95)=89.9µs   p(99.9)=1.71ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.5ms  min=8.14ms  med=13.1ms  max=273.52ms p(90)=16.58ms p(95)=17.82ms  p(99.9)=24.79ms
     http_reqs......................: 434853  3595.240437/s
     iteration_duration.............: avg=13.79ms min=8.34ms  med=13.38ms max=284.81ms p(90)=16.88ms p(95)=18.12ms  p(99.9)=25.31ms
     iterations.....................: 434753  3594.413666/s
     success_rate...................: 100.00% ✓ 434753      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.7.7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1302366     ✗ 0     
     data_received..................: 38 GB   314 MB/s
     data_sent......................: 522 MB  4.3 MB/s
     http_req_blocked...............: avg=2.78µs  min=851ns   med=2.28µs  max=3.24ms   p(90)=3.63µs  p(95)=4.34µs   p(99.9)=31.82µs
     http_req_connecting............: avg=144ns   min=0s      med=0s      max=2.63ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.61ms min=8.07ms  med=13.16ms max=269.95ms p(90)=16.76ms p(95)=18.07ms  p(99.9)=25.92ms
       { expected_response:true }...: avg=13.61ms min=8.07ms  med=13.16ms max=269.95ms p(90)=16.76ms p(95)=18.07ms  p(99.9)=25.92ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 434222
     http_req_receiving.............: avg=71.72µs min=24.35µs med=44.25µs max=136.42ms p(90)=94.14µs p(95)=190.51µs p(99.9)=1.91ms 
     http_req_sending...............: avg=34.42µs min=4.35µs  med=8.68µs  max=162.37ms p(90)=17.39µs p(95)=102.33µs p(99.9)=1.77ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.5ms  min=8.02ms  med=13.06ms max=269.19ms p(90)=16.64ms p(95)=17.93ms  p(99.9)=25.66ms
     http_reqs......................: 434222  3589.795254/s
     iteration_duration.............: avg=13.81ms min=8.23ms  med=13.36ms max=290.84ms p(90)=16.95ms p(95)=18.26ms  p(99.9)=26.12ms
     iterations.....................: 434122  3588.968535/s
     success_rate...................: 100.00% ✓ 434122      ✗ 0     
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

     checks.........................: 100.00% ✓ 1301052     ✗ 0     
     data_received..................: 38 GB   314 MB/s
     data_sent......................: 521 MB  4.3 MB/s
     http_req_blocked...............: avg=2.41µs  min=781ns   med=1.88µs  max=4.03ms   p(90)=3.18µs  p(95)=4.03µs   p(99.9)=25.22µs
     http_req_connecting............: avg=157ns   min=0s      med=0s      max=3.15ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.63ms min=8.16ms  med=13.22ms max=278ms    p(90)=16.75ms p(95)=18.01ms  p(99.9)=25.45ms
       { expected_response:true }...: avg=13.63ms min=8.16ms  med=13.22ms max=278ms    p(90)=16.75ms p(95)=18.01ms  p(99.9)=25.45ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 433784
     http_req_receiving.............: avg=69.02µs min=24.61µs med=43.75µs max=84.87ms  p(90)=93.81µs p(95)=174.22µs p(99.9)=1.77ms 
     http_req_sending...............: avg=31.54µs min=4.34µs  med=7.89µs  max=118.4ms  p(90)=16.45µs p(95)=93.82µs  p(99.9)=1.82ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.53ms min=8.11ms  med=13.12ms max=277.25ms p(90)=16.64ms p(95)=17.89ms  p(99.9)=25.23ms
     http_reqs......................: 433784  3586.522344/s
     iteration_duration.............: avg=13.82ms min=8.32ms  med=13.41ms max=287.85ms p(90)=16.94ms p(95)=18.21ms  p(99.9)=25.65ms
     iterations.....................: 433684  3585.695545/s
     success_rate...................: 100.00% ✓ 433684      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.7.7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1300758     ✗ 0     
     data_received..................: 38 GB   314 MB/s
     data_sent......................: 521 MB  4.3 MB/s
     http_req_blocked...............: avg=2.89µs  min=852ns  med=2.31µs  max=3.99ms   p(90)=3.72µs  p(95)=4.49µs   p(99.9)=30.09µs
     http_req_connecting............: avg=216ns   min=0s     med=0s      max=3.94ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.63ms min=8.29ms med=13.19ms max=286.65ms p(90)=16.77ms p(95)=18.06ms  p(99.9)=25.86ms
       { expected_response:true }...: avg=13.63ms min=8.29ms med=13.19ms max=286.65ms p(90)=16.77ms p(95)=18.06ms  p(99.9)=25.86ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 433686
     http_req_receiving.............: avg=74.98µs min=24.5µs med=47.28µs max=143.46ms p(90)=98.58µs p(95)=190.4µs  p(99.9)=1.83ms 
     http_req_sending...............: avg=33.12µs min=4.37µs med=8.65µs  max=90.96ms  p(90)=17.26µs p(95)=102.31µs p(99.9)=1.74ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.52ms min=8.22ms med=13.09ms max=286.15ms p(90)=16.64ms p(95)=17.92ms  p(99.9)=25.63ms
     http_reqs......................: 433686  3585.569508/s
     iteration_duration.............: avg=13.82ms min=8.44ms med=13.38ms max=298.27ms p(90)=16.96ms p(95)=18.25ms  p(99.9)=26.08ms
     iterations.....................: 433586  3584.742742/s
     success_rate...................: 100.00% ✓ 433586      ✗ 0     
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

     checks.........................: 100.00% ✓ 1299081     ✗ 0     
     data_received..................: 38 GB   313 MB/s
     data_sent......................: 521 MB  4.3 MB/s
     http_req_blocked...............: avg=2.52µs  min=792ns   med=1.84µs  max=6.78ms   p(90)=3.01µs  p(95)=3.71µs   p(99.9)=23.45µs
     http_req_connecting............: avg=338ns   min=0s      med=0s      max=6.69ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.65ms min=8.14ms  med=13.25ms max=264.48ms p(90)=16.81ms p(95)=18.06ms  p(99.9)=25.56ms
       { expected_response:true }...: avg=13.65ms min=8.14ms  med=13.25ms max=264.48ms p(90)=16.81ms p(95)=18.06ms  p(99.9)=25.56ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 433127
     http_req_receiving.............: avg=66.09µs min=22.93µs med=41.31µs max=192.29ms p(90)=87.54µs p(95)=164.98µs p(99.9)=1.65ms 
     http_req_sending...............: avg=30.42µs min=3.98µs  med=7.72µs  max=210.47ms p(90)=15.11µs p(95)=89.88µs  p(99.9)=1.69ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.56ms min=8.09ms  med=13.16ms max=263.21ms p(90)=16.71ms p(95)=17.95ms  p(99.9)=25.32ms
     http_reqs......................: 433127  3581.043065/s
     iteration_duration.............: avg=13.84ms min=8.3ms   med=13.44ms max=274.49ms p(90)=17ms    p(95)=18.25ms  p(99.9)=25.77ms
     iterations.....................: 433027  3580.216277/s
     success_rate...................: 100.00% ✓ 433027      ✗ 0     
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

     checks.........................: 100.00% ✓ 1294599     ✗ 0     
     data_received..................: 38 GB   312 MB/s
     data_sent......................: 519 MB  4.3 MB/s
     http_req_blocked...............: avg=2.41µs  min=791ns   med=1.84µs  max=3.61ms   p(90)=3.1µs   p(95)=3.89µs   p(99.9)=24.6µs 
     http_req_connecting............: avg=218ns   min=0s      med=0s      max=3.57ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.7ms  min=8.23ms  med=13.3ms  max=263.72ms p(90)=16.85ms p(95)=18.11ms  p(99.9)=25.63ms
       { expected_response:true }...: avg=13.7ms  min=8.23ms  med=13.3ms  max=263.72ms p(90)=16.85ms p(95)=18.11ms  p(99.9)=25.63ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 431633
     http_req_receiving.............: avg=67.72µs min=24.01µs med=41.98µs max=195.07ms p(90)=90.67µs p(95)=169.96µs p(99.9)=1.72ms 
     http_req_sending...............: avg=31.15µs min=3.78µs  med=7.78µs  max=209.1ms  p(90)=16.12µs p(95)=92.59µs  p(99.9)=1.76ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.6ms  min=8.18ms  med=13.2ms  max=263.41ms p(90)=16.74ms p(95)=17.99ms  p(99.9)=25.38ms
     http_reqs......................: 431633  3568.661591/s
     iteration_duration.............: avg=13.89ms min=8.37ms  med=13.48ms max=301.44ms p(90)=17.04ms p(95)=18.29ms  p(99.9)=25.84ms
     iterations.....................: 431533  3567.834809/s
     success_rate...................: 100.00% ✓ 431533      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.7.7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1290846     ✗ 0     
     data_received..................: 38 GB   311 MB/s
     data_sent......................: 517 MB  4.3 MB/s
     http_req_blocked...............: avg=2.62µs  min=782ns   med=2.03µs  max=4.25ms   p(90)=3.43µs  p(95)=4.24µs   p(99.9)=31.02µs
     http_req_connecting............: avg=223ns   min=0s      med=0s      max=4.18ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.73ms min=8.22ms  med=13.32ms max=291.61ms p(90)=16.91ms p(95)=18.22ms  p(99.9)=25.84ms
       { expected_response:true }...: avg=13.73ms min=8.22ms  med=13.32ms max=291.61ms p(90)=16.91ms p(95)=18.22ms  p(99.9)=25.84ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 430382
     http_req_receiving.............: avg=70.11µs min=23.75µs med=43.69µs max=32.07ms  p(90)=95.24µs p(95)=175.08µs p(99.9)=1.95ms 
     http_req_sending...............: avg=32.67µs min=4.15µs  med=8.11µs  max=208.54ms p(90)=17.48µs p(95)=95.88µs  p(99.9)=1.82ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.63ms min=8.16ms  med=13.22ms max=290.66ms p(90)=16.8ms  p(95)=18.09ms  p(99.9)=25.58ms
     http_reqs......................: 430382  3558.273517/s
     iteration_duration.............: avg=13.93ms min=8.38ms  med=13.52ms max=308.9ms  p(90)=17.1ms  p(95)=18.41ms  p(99.9)=26.05ms
     iterations.....................: 430282  3557.446746/s
     success_rate...................: 100.00% ✓ 430282      ✗ 0     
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

     checks.........................: 100.00% ✓ 1288614     ✗ 0     
     data_received..................: 38 GB   311 MB/s
     data_sent......................: 516 MB  4.3 MB/s
     http_req_blocked...............: avg=2.49µs  min=821ns   med=1.91µs  max=4.15ms   p(90)=3.19µs  p(95)=3.99µs   p(99.9)=23.53µs
     http_req_connecting............: avg=203ns   min=0s      med=0s      max=3.56ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.76ms min=7.89ms  med=13.37ms max=297.96ms p(90)=16.92ms p(95)=18.18ms  p(99.9)=25.96ms
       { expected_response:true }...: avg=13.76ms min=7.89ms  med=13.37ms max=297.96ms p(90)=16.92ms p(95)=18.18ms  p(99.9)=25.96ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 429638
     http_req_receiving.............: avg=68.34µs min=23.52µs med=42.9µs  max=97.54ms  p(90)=92.43µs p(95)=171.66µs p(99.9)=1.88ms 
     http_req_sending...............: avg=31.74µs min=4.39µs  med=8.03µs  max=129.1ms  p(90)=16.57µs p(95)=93.36µs  p(99.9)=1.85ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.66ms min=7.85ms  med=13.27ms max=297.29ms p(90)=16.81ms p(95)=18.06ms  p(99.9)=25.71ms
     http_reqs......................: 429638  3552.201426/s
     iteration_duration.............: avg=13.96ms min=8.02ms  med=13.56ms max=309.05ms p(90)=17.11ms p(95)=18.38ms  p(99.9)=26.18ms
     iterations.....................: 429538  3551.374637/s
     success_rate...................: 100.00% ✓ 429538      ✗ 0     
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

     checks.........................: 100.00% ✓ 1280013     ✗ 0     
     data_received..................: 37 GB   308 MB/s
     data_sent......................: 513 MB  4.2 MB/s
     http_req_blocked...............: avg=2.54µs  min=772ns   med=1.91µs  max=4.1ms    p(90)=3.36µs  p(95)=4.3µs    p(99.9)=27.18µs
     http_req_connecting............: avg=212ns   min=0s      med=0s      max=4.05ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.85ms min=8.1ms   med=13.42ms max=286.78ms p(90)=17.02ms p(95)=18.31ms  p(99.9)=26.17ms
       { expected_response:true }...: avg=13.85ms min=8.1ms   med=13.42ms max=286.78ms p(90)=17.02ms p(95)=18.31ms  p(99.9)=26.17ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 426771
     http_req_receiving.............: avg=71.4µs  min=23.29µs med=43.93µs max=86.11ms  p(90)=99.64µs p(95)=179.53µs p(99.9)=2.02ms 
     http_req_sending...............: avg=32.13µs min=4.26µs  med=8.14µs  max=129.51ms p(90)=18.91µs p(95)=96.57µs  p(99.9)=1.89ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.75ms min=8.02ms  med=13.32ms max=286.42ms p(90)=16.9ms  p(95)=18.19ms  p(99.9)=25.97ms
     http_reqs......................: 426771  3527.979889/s
     iteration_duration.............: avg=14.05ms min=8.29ms  med=13.62ms max=301.3ms  p(90)=17.21ms p(95)=18.51ms  p(99.9)=26.41ms
     iterations.....................: 426671  3527.153221/s
     success_rate...................: 100.00% ✓ 426671      ✗ 0     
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

     checks.........................: 100.00% ✓ 1230090     ✗ 0     
     data_received..................: 36 GB   297 MB/s
     data_sent......................: 493 MB  4.1 MB/s
     http_req_blocked...............: avg=2.37µs  min=782ns   med=1.89µs  max=2.15ms   p(90)=3.26µs  p(95)=4.16µs   p(99.9)=28.42µs
     http_req_connecting............: avg=110ns   min=0s      med=0s      max=2.13ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=14.43ms min=8.54ms  med=14.08ms max=281.64ms p(90)=17.42ms p(95)=18.64ms  p(99.9)=25.98ms
       { expected_response:true }...: avg=14.43ms min=8.54ms  med=14.08ms max=281.64ms p(90)=17.42ms p(95)=18.64ms  p(99.9)=25.98ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 410130
     http_req_receiving.............: avg=71.73µs min=23.75µs med=46.03µs max=166.34ms p(90)=97.72µs p(95)=179.82µs p(99.9)=1.6ms  
     http_req_sending...............: avg=30.93µs min=4.15µs  med=8.1µs   max=185.2ms  p(90)=17.35µs p(95)=97.31µs  p(99.9)=1.54ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=14.32ms min=8.42ms  med=13.98ms max=281.3ms  p(90)=17.32ms p(95)=18.52ms  p(99.9)=25.84ms
     http_reqs......................: 410130  3390.288198/s
     iteration_duration.............: avg=14.62ms min=8.73ms  med=14.27ms max=290.29ms p(90)=17.61ms p(95)=18.83ms  p(99.9)=26.22ms
     iterations.....................: 410030  3389.461561/s
     success_rate...................: 100.00% ✓ 410030      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.21-nightly.f689b548)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1217205     ✗ 0     
     data_received..................: 36 GB   293 MB/s
     data_sent......................: 488 MB  4.0 MB/s
     http_req_blocked...............: avg=2.53µs  min=832ns   med=1.91µs  max=3.48ms   p(90)=3.27µs  p(95)=4.14µs   p(99.9)=26.57µs
     http_req_connecting............: avg=228ns   min=0s      med=0s      max=3.43ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=14.58ms min=8.55ms  med=14.23ms max=288.45ms p(90)=17.72ms p(95)=18.96ms  p(99.9)=26.72ms
       { expected_response:true }...: avg=14.58ms min=8.55ms  med=14.23ms max=288.45ms p(90)=17.72ms p(95)=18.96ms  p(99.9)=26.72ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 405835
     http_req_receiving.............: avg=69µs    min=23.74µs med=43.37µs max=131.19ms p(90)=94.66µs p(95)=172.86µs p(99.9)=1.64ms 
     http_req_sending...............: avg=30.82µs min=4.01µs  med=8.16µs  max=187.16ms p(90)=17.24µs p(95)=93.67µs  p(99.9)=1.69ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=14.48ms min=8.51ms  med=14.14ms max=277.69ms p(90)=17.61ms p(95)=18.84ms  p(99.9)=26.44ms
     http_reqs......................: 405835  3354.862861/s
     iteration_duration.............: avg=14.77ms min=8.72ms  med=14.43ms max=300.25ms p(90)=17.9ms  p(95)=19.15ms  p(99.9)=26.96ms
     iterations.....................: 405735  3354.036204/s
     success_rate...................: 100.00% ✓ 405735      ✗ 0     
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

     checks.........................: 100.00% ✓ 529164      ✗ 0     
     data_received..................: 16 GB   127 MB/s
     data_sent......................: 212 MB  1.7 MB/s
     http_req_blocked...............: avg=3.71µs  min=821ns   med=2.22µs  max=9.61ms   p(90)=4.61µs   p(95)=5.55µs  p(99.9)=38.41µs
     http_req_connecting............: avg=871ns   min=0s      med=0s      max=9.58ms   p(90)=0s       p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=33.76ms min=17.55ms med=33.47ms max=298.59ms p(90)=39.4ms   p(95)=41.1ms  p(99.9)=49.28ms
       { expected_response:true }...: avg=33.76ms min=17.55ms med=33.47ms max=298.59ms p(90)=39.4ms   p(95)=41.1ms  p(99.9)=49.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 176488
     http_req_receiving.............: avg=78.59µs min=25.89µs med=55.41µs max=7.8ms    p(90)=117.44µs p(95)=157.4µs p(99.9)=1.37ms 
     http_req_sending...............: avg=29.39µs min=4.63µs  med=9.44µs  max=164.34ms p(90)=21.95µs  p(95)=36.08µs p(99.9)=1.38ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=33.65ms min=17.48ms med=33.36ms max=298.25ms p(90)=39.29ms  p(95)=40.99ms p(99.9)=48.94ms
     http_reqs......................: 176488  1447.344159/s
     iteration_duration.............: avg=34.01ms min=20.54ms med=33.71ms max=308.69ms p(90)=39.61ms  p(95)=41.31ms p(99.9)=49.53ms
     iterations.....................: 176388  1446.524078/s
     success_rate...................: 100.00% ✓ 176388      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 518553      ✗ 0     
     data_received..................: 15 GB   124 MB/s
     data_sent......................: 208 MB  1.7 MB/s
     http_req_blocked...............: avg=3.06µs  min=841ns   med=2.16µs  max=4.38ms   p(90)=3.67µs  p(95)=4.38µs   p(99.9)=33.1µs  
     http_req_connecting............: avg=556ns   min=0s      med=0s      max=4.32ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=34.49ms min=17.92ms med=33.98ms max=292.18ms p(90)=40.67ms p(95)=42.9ms   p(99.9)=56.17ms 
       { expected_response:true }...: avg=34.49ms min=17.92ms med=33.98ms max=292.18ms p(90)=40.67ms p(95)=42.9ms   p(99.9)=56.17ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 172951
     http_req_receiving.............: avg=68.84µs min=25.73µs med=57.48µs max=210ms    p(90)=92.22µs p(95)=107.84µs p(99.9)=740.99µs
     http_req_sending...............: avg=20.31µs min=4.51µs  med=10.18µs max=132.43ms p(90)=16.18µs p(95)=19.71µs  p(99.9)=699.04µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=34.4ms  min=17.81ms med=33.89ms max=291.77ms p(90)=40.59ms p(95)=42.82ms  p(99.9)=55.92ms 
     http_reqs......................: 172951  1417.939821/s
     iteration_duration.............: avg=34.7ms  min=20.96ms med=34.17ms max=302.57ms p(90)=40.88ms p(95)=43.1ms   p(99.9)=56.49ms 
     iterations.....................: 172851  1417.119971/s
     success_rate...................: 100.00% ✓ 172851      ✗ 0     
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

     checks.........................: 100.00% ✓ 491916      ✗ 0     
     data_received..................: 14 GB   118 MB/s
     data_sent......................: 197 MB  1.6 MB/s
     http_req_blocked...............: avg=2.8µs   min=931ns   med=2.03µs  max=6.85ms   p(90)=3.36µs  p(95)=3.98µs   p(99.9)=28.64µs 
     http_req_connecting............: avg=457ns   min=0s      med=0s      max=6.82ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=36.37ms min=18.9ms  med=35.81ms max=296.29ms p(90)=43.57ms p(95)=46.03ms  p(99.9)=58.45ms 
       { expected_response:true }...: avg=36.37ms min=18.9ms  med=35.81ms max=296.29ms p(90)=43.57ms p(95)=46.03ms  p(99.9)=58.45ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 164072
     http_req_receiving.............: avg=70.03µs min=26.21µs med=57.65µs max=149.05ms p(90)=93.82µs p(95)=110.33µs p(99.9)=635.35µs
     http_req_sending...............: avg=19.43µs min=4.63µs  med=9.67µs  max=111.43ms p(90)=15.12µs p(95)=18.72µs  p(99.9)=724.17µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=36.28ms min=18.84ms med=35.73ms max=296ms    p(90)=43.48ms p(95)=45.94ms  p(99.9)=58.29ms 
     http_reqs......................: 164072  1345.113818/s
     iteration_duration.............: avg=36.58ms min=21.55ms med=36ms    max=309.07ms p(90)=43.77ms p(95)=46.21ms  p(99.9)=58.78ms 
     iterations.....................: 163972  1344.293987/s
     success_rate...................: 100.00% ✓ 163972      ✗ 0     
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

     checks.........................: 100.00% ✓ 216489     ✗ 0    
     data_received..................: 6.3 GB  52 MB/s
     data_sent......................: 87 MB   710 kB/s
     http_req_blocked...............: avg=4.66µs  min=1.22µs  med=3.19µs  max=3.6ms    p(90)=4.68µs   p(95)=5.32µs   p(99.9)=45.12µs 
     http_req_connecting............: avg=1.21µs  min=0s      med=0s      max=3.55ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=82.82ms min=19.84ms med=80.94ms max=321.39ms p(90)=96.83ms  p(95)=106.1ms  p(99.9)=199.57ms
       { expected_response:true }...: avg=82.82ms min=19.84ms med=80.94ms max=321.39ms p(90)=96.83ms  p(95)=106.1ms  p(99.9)=199.57ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 72263
     http_req_receiving.............: avg=79.14µs min=29.44µs med=72.69µs max=9.71ms   p(90)=105.66µs p(95)=118.07µs p(99.9)=588.1µs 
     http_req_sending...............: avg=22.45µs min=5.31µs  med=14.06µs max=138.54ms p(90)=19.76µs  p(95)=21.85µs  p(99.9)=557.24µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=82.72ms min=19.76ms med=80.83ms max=320.91ms p(90)=96.74ms  p(95)=105.95ms p(99.9)=199.44ms
     http_reqs......................: 72263   591.442029/s
     iteration_duration.............: avg=83.15ms min=32.45ms med=81.18ms max=329.02ms p(90)=97.09ms  p(95)=106.38ms p(99.9)=201.17ms
     iterations.....................: 72163   590.623572/s
     success_rate...................: 100.00% ✓ 72163      ✗ 0    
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

     checks.........................: 100.00% ✓ 179487     ✗ 0    
     data_received..................: 5.2 GB  43 MB/s
     data_sent......................: 72 MB   589 kB/s
     http_req_blocked...............: avg=4.43µs  min=1.07µs  med=2.68µs  max=4ms      p(90)=4.14µs   p(95)=4.69µs   p(99.9)=46.56µs 
     http_req_connecting............: avg=1.54µs  min=0s      med=0s      max=3.94ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=99.92ms min=19.66ms med=98.12ms max=316.08ms p(90)=126.16ms p(95)=135.01ms p(99.9)=172.62ms
       { expected_response:true }...: avg=99.92ms min=19.66ms med=98.12ms max=316.08ms p(90)=126.16ms p(95)=135.01ms p(99.9)=172.62ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 59929
     http_req_receiving.............: avg=77.33µs min=29.66µs med=71.03µs max=56.92ms  p(90)=102.77µs p(95)=115.01µs p(99.9)=453.05µs
     http_req_sending...............: avg=27.83µs min=4.63µs  med=13.28µs max=149.23ms p(90)=18.9µs   p(95)=20.71µs  p(99.9)=484.3µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=99.82ms min=19.55ms med=98.02ms max=302.58ms p(90)=126.05ms p(95)=134.9ms  p(99.9)=172.44ms
     http_reqs......................: 59929   490.450674/s
     iteration_duration.............: avg=100.3ms min=39.65ms med=98.39ms max=325.5ms  p(90)=126.42ms p(95)=135.26ms p(99.9)=174.3ms 
     iterations.....................: 59829   489.632288/s
     success_rate...................: 100.00% ✓ 59829      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.df66ce1d)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 175467     ✗ 0    
     data_received..................: 5.1 GB  42 MB/s
     data_sent......................: 70 MB   576 kB/s
     http_req_blocked...............: avg=4.92µs   min=1.15µs  med=3.21µs   max=3.44ms   p(90)=4.7µs    p(95)=5.32µs   p(99.9)=58.39µs 
     http_req_connecting............: avg=1.49µs   min=0s      med=0s       max=3.42ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=102.21ms min=19.84ms med=100.67ms max=329.85ms p(90)=127.73ms p(95)=136.51ms p(99.9)=180.22ms
       { expected_response:true }...: avg=102.21ms min=19.84ms med=100.67ms max=329.85ms p(90)=127.73ms p(95)=136.51ms p(99.9)=180.22ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 58589
     http_req_receiving.............: avg=87.67µs  min=28.65µs med=72.71µs  max=219.6ms  p(90)=104.7µs  p(95)=116.69µs p(99.9)=477.77µs
     http_req_sending...............: avg=24.63µs  min=5.32µs  med=14.77µs  max=150.68ms p(90)=20.47µs  p(95)=22.49µs  p(99.9)=525.89µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=102.1ms  min=19.73ms med=100.58ms max=329.19ms p(90)=127.6ms  p(95)=136.4ms  p(99.9)=178.61ms
     http_reqs......................: 58589   479.34866/s
     iteration_duration.............: avg=102.6ms  min=27.03ms med=100.94ms max=339.98ms p(90)=128.02ms p(95)=136.78ms p(99.9)=181.7ms 
     iterations.....................: 58489   478.530506/s
     success_rate...................: 100.00% ✓ 58489      ✗ 0    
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

     checks.........................: 100.00% ✓ 104583     ✗ 0    
     data_received..................: 3.1 GB  25 MB/s
     data_sent......................: 42 MB   344 kB/s
     http_req_blocked...............: avg=5.8µs    min=1.1µs   med=2.96µs   max=4.05ms   p(90)=4.35µs   p(95)=4.93µs   p(99.9)=951.19µs
     http_req_connecting............: avg=2.65µs   min=0s      med=0s       max=4ms      p(90)=0s       p(95)=0s       p(99.9)=930.2µs 
     http_req_duration..............: avg=171.5ms  min=17.64ms med=153.55ms max=812.17ms p(90)=208.86ms p(95)=230.48ms p(99.9)=707.91ms
       { expected_response:true }...: avg=171.5ms  min=17.64ms med=153.55ms max=812.17ms p(90)=208.86ms p(95)=230.48ms p(99.9)=707.91ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 34961
     http_req_receiving.............: avg=90.11µs  min=30.69µs med=83.32µs  max=70.3ms   p(90)=112.94µs p(95)=124.08µs p(99.9)=658.48µs
     http_req_sending...............: avg=19.34µs  min=4.8µs   med=15.83µs  max=11.58ms  p(90)=20.13µs  p(95)=21.89µs  p(99.9)=539.12µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=171.39ms min=17.53ms med=153.44ms max=812.08ms p(90)=208.73ms p(95)=230.4ms  p(99.9)=707.76ms
     http_reqs......................: 34961   286.291636/s
     iteration_duration.............: avg=172.19ms min=40.62ms med=153.88ms max=812.38ms p(90)=209.18ms p(95)=230.87ms p(99.9)=708.2ms 
     iterations.....................: 34861   285.472747/s
     success_rate...................: 100.00% ✓ 34861      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 99540      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   326 kB/s
     http_req_blocked...............: avg=6.16µs   min=1.1µs   med=3µs      max=3.77ms   p(90)=4.27µs   p(95)=4.83µs   p(99.9)=1.69ms  
     http_req_connecting............: avg=2.96µs   min=0s      med=0s       max=3.71ms   p(90)=0s       p(95)=0s       p(99.9)=1.66ms  
     http_req_duration..............: avg=180.17ms min=22.13ms med=203.16ms max=395.34ms p(90)=220.23ms p(95)=225.04ms p(99.9)=283.35ms
       { expected_response:true }...: avg=180.17ms min=22.13ms med=203.16ms max=395.34ms p(90)=220.23ms p(95)=225.04ms p(99.9)=283.35ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33280
     http_req_receiving.............: avg=85.21µs  min=30.22µs med=82.84µs  max=3.44ms   p(90)=111.92µs p(95)=122.8µs  p(99.9)=506.62µs
     http_req_sending...............: avg=18.67µs  min=5.05µs  med=15.92µs  max=8.94ms   p(90)=20.06µs  p(95)=21.82µs  p(99.9)=420.49µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=180.07ms min=22ms    med=203.05ms max=395.06ms p(90)=220.13ms p(95)=224.94ms p(99.9)=283.24ms
     http_reqs......................: 33280   271.502146/s
     iteration_duration.............: avg=180.91ms min=55.02ms med=203.78ms max=401.11ms p(90)=220.5ms  p(95)=225.33ms p(99.9)=283.74ms
     iterations.....................: 33180   270.686334/s
     success_rate...................: 100.00% ✓ 33180      ✗ 0    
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

