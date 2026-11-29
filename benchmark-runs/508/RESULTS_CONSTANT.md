## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-nightly-net-11 | 16.8.0-p.25 | 5,612 | 5,622 | 5,580 | 0.4% | 335 MB | 61.2 KB |  |
| nitro-router-fed | 16.8.0-p.25 | 5,588 | 5,617 | 5,569 | 0.4% | 131 MB | 24.1 KB |  |
| fusion-nightly-aot-11 | 16.8.0-p.25 | 5,545 | 5,577 | 5,482 | 0.6% | 94 MB | 17.3 KB |  |
| fusion-nightly-fed-net-11 | 16.8.0-p.25 | 5,535 | 5,562 | 5,490 | 0.5% | 348 MB | 64.4 KB |  |
| nitro-router | 16.8.0-p.25 | 5,534 | 5,578 | 5,497 | 0.5% | 133 MB | 24.6 KB |  |
| fusion-net-11 | 16.7.7 | 5,466 | 5,484 | 5,416 | 0.6% | 365 MB | 68.4 KB |  |
| fusion-nightly-fed-aot-11 | 16.8.0-p.25 | 5,380 | 5,443 | 5,354 | 0.7% | 87 MB | 16.5 KB |  |
| fusion-fed-net-11 | 16.7.7 | 5,347 | 5,366 | 5,298 | 0.5% | 372 MB | 71.3 KB |  |
| fusion-aot-11 | 16.7.7 | 5,293 | 5,330 | 5,267 | 0.5% | 120 MB | 23.3 KB |  |
| fusion-fed-aot-11 | 16.7.7 | 5,283 | 5,310 | 5,225 | 0.6% | 119 MB | 23.1 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,034 | 5,049 | 4,993 | 0.4% | 2,317 MB | 471.4 KB |  |
| hive-router-nightly | v0.3.21-nightly.f689b548 | 4,781 | 4,796 | 4,775 | 0.2% | 93 MB | 20.0 KB |  |
| hive-router | v0.3.21 | 4,508 | 4,587 | 4,492 | 0.9% | 95 MB | 21.6 KB |  |
| grafbase | 0.53.5 | 1,806 | 1,808 | 1,800 | 0.2% | 103 MB | 58.3 KB |  |
| caliban | 3.2.1 | 1,593 | 1,593 | 1,591 | 0.1% | 4,973 MB | 3,197.0 KB |  |
| cosmo | 0.378.1 | 1,481 | 1,483 | 1,480 | 0.1% | 167 MB | 115.7 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 621 | 623 | 615 | 0.6% | 2,600 MB | 4,286.9 KB |  |
| apollo-router | v2.19.1 | 534 | 535 | 533 | 0.1% | 175 MB | 336.0 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.df66ce1d | 522 | 526 | 520 | 0.5% | 190 MB | 372.2 KB |  |
| hive-gateway | 2.15.10 | 298 | 300 | 297 | 0.4% | 3,259 MB | 11,197.1 KB |  |
| apollo-gateway | 2.14.4 | 279 | 279 | 278 | 0.2% | 2,143 MB | 7,864.9 KB |  |


### Details

<details>
  <summary>Summary for: fusion-nightly-net-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2021883     ✗ 0     
     data_received..................: 59 GB   491 MB/s
     data_sent......................: 810 MB  6.7 MB/s
     http_req_blocked...............: avg=2.84µs  min=872ns    med=2.25µs  max=9.49ms   p(90)=3.43µs  p(95)=4.08µs   p(99.9)=32.74µs
     http_req_connecting............: avg=142ns   min=0s       med=0s      max=4.21ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.69ms  min=778.16µs med=7.7ms   max=392.11ms p(90)=14.17ms p(95)=17.58ms  p(99.9)=30.68ms
       { expected_response:true }...: avg=8.69ms  min=778.16µs med=7.7ms   max=392.11ms p(90)=14.17ms p(95)=17.58ms  p(99.9)=30.68ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 674061
     http_req_receiving.............: avg=108.4µs min=26.25µs  med=47.39µs max=291.74ms p(90)=88.95µs p(95)=193.05µs p(99.9)=7.38ms 
     http_req_sending...............: avg=45.31µs min=4.17µs   med=8.32µs  max=301.16ms p(90)=14.03µs p(95)=99.69µs  p(99.9)=5.46ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.54ms  min=706.85µs med=7.59ms  max=101.67ms p(90)=13.91ms p(95)=17.26ms  p(99.9)=30.06ms
     http_reqs......................: 674061  5612.329464/s
     iteration_duration.............: avg=8.89ms  min=1.05ms   med=7.89ms  max=409.79ms p(90)=14.38ms p(95)=17.81ms  p(99.9)=30.95ms
     iterations.....................: 673961  5611.496849/s
     success_rate...................: 100.00% ✓ 673961      ✗ 0     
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

     checks.........................: 100.00% ✓ 2013312     ✗ 0     
     data_received..................: 59 GB   489 MB/s
     data_sent......................: 807 MB  6.7 MB/s
     http_req_blocked...............: avg=2.77µs  min=791ns    med=1.93µs  max=9.48ms   p(90)=2.98µs  p(95)=3.58µs   p(99.9)=27.75µs
     http_req_connecting............: avg=424ns   min=0s       med=0s      max=9.43ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.73ms  min=784.95µs med=7.82ms  max=284.32ms p(90)=14.02ms p(95)=17.23ms  p(99.9)=29.46ms
       { expected_response:true }...: avg=8.73ms  min=784.95µs med=7.82ms  max=284.32ms p(90)=14.02ms p(95)=17.23ms  p(99.9)=29.46ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 671204
     http_req_receiving.............: avg=91.21µs min=25.68µs  med=46.09µs max=107.8ms  p(90)=84.74µs p(95)=181.65µs p(99.9)=5.97ms 
     http_req_sending...............: avg=42.47µs min=4.35µs   med=8.07µs  max=193.35ms p(90)=13.45µs p(95)=97.31µs  p(99.9)=4.99ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.6ms   min=728.15µs med=7.71ms  max=268.49ms p(90)=13.79ms p(95)=16.94ms  p(99.9)=29.09ms
     http_reqs......................: 671204  5588.609742/s
     iteration_duration.............: avg=8.93ms  min=1.01ms   med=8ms     max=296.02ms p(90)=14.23ms p(95)=17.45ms  p(99.9)=29.76ms
     iterations.....................: 671104  5587.777117/s
     success_rate...................: 100.00% ✓ 671104      ✗ 0     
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

     checks.........................: 100.00% ✓ 1997757     ✗ 0     
     data_received..................: 58 GB   485 MB/s
     data_sent......................: 801 MB  6.7 MB/s
     http_req_blocked...............: avg=2.47µs  min=802ns    med=1.96µs  max=7.56ms   p(90)=3.07µs  p(95)=3.7µs    p(99.9)=27.92µs
     http_req_connecting............: avg=132ns   min=0s       med=0s      max=3.34ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.8ms   min=783.84µs med=7.84ms  max=268.09ms p(90)=14.22ms p(95)=17.5ms   p(99.9)=30.19ms
       { expected_response:true }...: avg=8.8ms   min=783.84µs med=7.84ms  max=268.09ms p(90)=14.22ms p(95)=17.5ms   p(99.9)=30.19ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 666019
     http_req_receiving.............: avg=93.5µs  min=22.54µs  med=45.95µs max=197.39ms p(90)=86.36µs p(95)=184.63µs p(99.9)=6.25ms 
     http_req_sending...............: avg=43.12µs min=3.86µs   med=8.12µs  max=222.34ms p(90)=13.72µs p(95)=97.78µs  p(99.9)=4.94ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.66ms  min=702.13µs med=7.74ms  max=250.83ms p(90)=13.98ms p(95)=17.22ms  p(99.9)=29.76ms
     http_reqs......................: 666019  5545.342842/s
     iteration_duration.............: avg=9ms     min=933.18µs med=8.03ms  max=278.21ms p(90)=14.44ms p(95)=17.73ms  p(99.9)=30.48ms
     iterations.....................: 665919  5544.510232/s
     success_rate...................: 100.00% ✓ 665919      ✗ 0     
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

     checks.........................: 100.00% ✓ 1994280     ✗ 0     
     data_received..................: 58 GB   484 MB/s
     data_sent......................: 799 MB  6.7 MB/s
     http_req_blocked...............: avg=2.68µs  min=811ns    med=1.93µs  max=15.41ms  p(90)=2.97µs  p(95)=3.55µs   p(99.9)=25.98µs
     http_req_connecting............: avg=366ns   min=0s       med=0s      max=15.37ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.81ms  min=749.14µs med=7.88ms  max=239.36ms p(90)=14.14ms p(95)=17.32ms  p(99.9)=29.91ms
       { expected_response:true }...: avg=8.81ms  min=749.14µs med=7.88ms  max=239.36ms p(90)=14.14ms p(95)=17.32ms  p(99.9)=29.91ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 664860
     http_req_receiving.............: avg=93.98µs min=24.62µs  med=46.81µs max=23.77ms  p(90)=85.45µs p(95)=184.31µs p(99.9)=6.45ms 
     http_req_sending...............: avg=42.21µs min=4.42µs   med=8.15µs  max=147.8ms  p(90)=13.56µs p(95)=95.87µs  p(99.9)=4.85ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.68ms  min=707.92µs med=7.77ms  max=232.93ms p(90)=13.91ms p(95)=17.03ms  p(99.9)=29.38ms
     http_reqs......................: 664860  5535.715815/s
     iteration_duration.............: avg=9.01ms  min=1.02ms   med=8.07ms  max=338.29ms p(90)=14.35ms p(95)=17.54ms  p(99.9)=30.27ms
     iterations.....................: 664760  5534.883201/s
     success_rate...................: 100.00% ✓ 664760      ✗ 0     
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

     checks.........................: 100.00% ✓ 1993773     ✗ 0     
     data_received..................: 58 GB   484 MB/s
     data_sent......................: 799 MB  6.7 MB/s
     http_req_blocked...............: avg=2.92µs  min=831ns    med=2.35µs  max=7.51ms   p(90)=3.53µs  p(95)=4.15µs   p(99.9)=33.46µs
     http_req_connecting............: avg=132ns   min=0s       med=0s      max=3.44ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.82ms  min=789.24µs med=7.82ms  max=267.27ms p(90)=14.36ms p(95)=17.84ms  p(99.9)=30.75ms
       { expected_response:true }...: avg=8.82ms  min=789.24µs med=7.82ms  max=267.27ms p(90)=14.36ms p(95)=17.84ms  p(99.9)=30.75ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 664691
     http_req_receiving.............: avg=98.12µs min=25.22µs  med=46.74µs max=128.54ms p(90)=89.19µs p(95)=194.42µs p(99.9)=6.91ms 
     http_req_sending...............: avg=43.67µs min=4.39µs   med=8.59µs  max=209.47ms p(90)=14.29µs p(95)=102.43µs p(99.9)=5.01ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.67ms  min=731.94µs med=7.71ms  max=266.78ms p(90)=14.11ms p(95)=17.53ms  p(99.9)=30.29ms
     http_reqs......................: 664691  5534.346354/s
     iteration_duration.............: avg=9.01ms  min=1.03ms   med=8.01ms  max=279.12ms p(90)=14.58ms p(95)=18.06ms  p(99.9)=31.07ms
     iterations.....................: 664591  5533.513734/s
     success_rate...................: 100.00% ✓ 664591      ✗ 0     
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

     checks.........................: 100.00% ✓ 1969254     ✗ 0     
     data_received..................: 57 GB   478 MB/s
     data_sent......................: 789 MB  6.6 MB/s
     http_req_blocked...............: avg=2.47µs  min=751ns    med=1.9µs   max=7.12ms   p(90)=3.01µs  p(95)=3.58µs   p(99.9)=27.13µs
     http_req_connecting............: avg=137ns   min=0s       med=0s      max=3.52ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.93ms  min=784.11µs med=8.03ms  max=314.07ms p(90)=14.34ms p(95)=17.44ms  p(99.9)=29.83ms
       { expected_response:true }...: avg=8.93ms  min=784.11µs med=8.03ms  max=314.07ms p(90)=14.34ms p(95)=17.44ms  p(99.9)=29.83ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 656518
     http_req_receiving.............: avg=90.94µs min=25.21µs  med=45.55µs max=80.68ms  p(90)=84.6µs  p(95)=186.06µs p(99.9)=5.88ms 
     http_req_sending...............: avg=41.39µs min=4.02µs   med=7.91µs  max=134.32ms p(90)=13.36µs p(95)=97.52µs  p(99.9)=4.57ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.8ms   min=702.83µs med=7.92ms  max=274.48ms p(90)=14.12ms p(95)=17.17ms  p(99.9)=29.47ms
     http_reqs......................: 656518  5466.233334/s
     iteration_duration.............: avg=9.13ms  min=1.14ms   med=8.21ms  max=325.54ms p(90)=14.54ms p(95)=17.66ms  p(99.9)=30.13ms
     iterations.....................: 656418  5465.400724/s
     success_rate...................: 100.00% ✓ 656418      ✗ 0     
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

     checks.........................: 100.00% ✓ 1938630     ✗ 0     
     data_received..................: 57 GB   471 MB/s
     data_sent......................: 777 MB  6.5 MB/s
     http_req_blocked...............: avg=2.84µs  min=902ns    med=2.28µs  max=6.23ms   p(90)=3.47µs  p(95)=4.1µs    p(99.9)=31.62µs
     http_req_connecting............: avg=131ns   min=0s       med=0s      max=3.34ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.07ms  min=748.96µs med=8.11ms  max=263.49ms p(90)=14.62ms p(95)=17.94ms  p(99.9)=30.7ms 
       { expected_response:true }...: avg=9.07ms  min=748.96µs med=8.11ms  max=263.49ms p(90)=14.62ms p(95)=17.94ms  p(99.9)=30.7ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 646310
     http_req_receiving.............: avg=96.95µs min=24.93µs  med=47.48µs max=156.54ms p(90)=89.81µs p(95)=194.22µs p(99.9)=6.3ms  
     http_req_sending...............: avg=44.1µs  min=4.34µs   med=8.38µs  max=136.32ms p(90)=14.16µs p(95)=102.26µs p(99.9)=5.06ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.93ms  min=712.11µs med=8ms     max=259.17ms p(90)=14.39ms p(95)=17.65ms  p(99.9)=30.23ms
     http_reqs......................: 646310  5380.727772/s
     iteration_duration.............: avg=9.27ms  min=1.16ms   med=8.3ms   max=288.96ms p(90)=14.84ms p(95)=18.17ms  p(99.9)=30.99ms
     iterations.....................: 646210  5379.895241/s
     success_rate...................: 100.00% ✓ 646210      ✗ 0     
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

     checks.........................: 100.00% ✓ 1926519     ✗ 0     
     data_received..................: 56 GB   468 MB/s
     data_sent......................: 772 MB  6.4 MB/s
     http_req_blocked...............: avg=4.04µs  min=811ns    med=1.92µs max=76.9ms   p(90)=3.03µs  p(95)=3.63µs   p(99.9)=27.41µs
     http_req_connecting............: avg=1.69µs  min=0s       med=0s     max=76.87ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.13ms  min=796.69µs med=8.24ms max=255.2ms  p(90)=14.54ms p(95)=17.62ms  p(99.9)=30.04ms
       { expected_response:true }...: avg=9.13ms  min=796.69µs med=8.24ms max=255.2ms  p(90)=14.54ms p(95)=17.62ms  p(99.9)=30.04ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 642273
     http_req_receiving.............: avg=94.29µs min=24.54µs  med=46.4µs max=172.5ms  p(90)=86.37µs p(95)=189.34µs p(99.9)=6.2ms  
     http_req_sending...............: avg=41.67µs min=4.47µs   med=8.13µs max=141.67ms p(90)=13.59µs p(95)=98.64µs  p(99.9)=4.8ms  
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9ms     min=745.31µs med=8.13ms max=240.78ms p(90)=14.31ms p(95)=17.35ms  p(99.9)=29.43ms
     http_reqs......................: 642273  5347.672425/s
     iteration_duration.............: avg=9.33ms  min=1.13ms   med=8.42ms max=301.62ms p(90)=14.75ms p(95)=17.83ms  p(99.9)=30.31ms
     iterations.....................: 642173  5346.839808/s
     success_rate...................: 100.00% ✓ 642173      ✗ 0     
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

     checks.........................: 100.00% ✓ 1906956     ✗ 0     
     data_received..................: 56 GB   463 MB/s
     data_sent......................: 764 MB  6.4 MB/s
     http_req_blocked...............: avg=2.83µs  min=911ns    med=2.32µs  max=4.8ms    p(90)=3.55µs  p(95)=4.18µs   p(99.9)=32.27µs
     http_req_connecting............: avg=143ns   min=0s       med=0s      max=3.97ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.23ms  min=829.69µs med=8.26ms  max=269.86ms p(90)=15.03ms p(95)=18.36ms  p(99.9)=31.11ms
       { expected_response:true }...: avg=9.23ms  min=829.69µs med=8.26ms  max=269.86ms p(90)=15.03ms p(95)=18.36ms  p(99.9)=31.11ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 635752
     http_req_receiving.............: avg=95.48µs min=24.83µs  med=46.82µs max=184.04ms p(90)=90.5µs  p(95)=203.77µs p(99.9)=5.93ms 
     http_req_sending...............: avg=42.6µs  min=4.48µs   med=8.63µs  max=148.73ms p(90)=14.69µs p(95)=105.83µs p(99.9)=4.89ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.09ms  min=769.51µs med=8.14ms  max=269.29ms p(90)=14.8ms  p(95)=18.1ms   p(99.9)=30.68ms
     http_reqs......................: 635752  5293.138196/s
     iteration_duration.............: avg=9.42ms  min=1.15ms   med=8.44ms  max=278.42ms p(90)=15.23ms p(95)=18.58ms  p(99.9)=31.39ms
     iterations.....................: 635652  5292.305616/s
     success_rate...................: 100.00% ✓ 635652      ✗ 0     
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

     checks.........................: 100.00% ✓ 1903668     ✗ 0     
     data_received..................: 56 GB   462 MB/s
     data_sent......................: 763 MB  6.4 MB/s
     http_req_blocked...............: avg=2.47µs  min=811ns    med=1.94µs  max=6.01ms   p(90)=3.05µs  p(95)=3.63µs   p(99.9)=25.67µs
     http_req_connecting............: avg=144ns   min=0s       med=0s      max=4.02ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.25ms  min=839.03µs med=8.36ms  max=279.36ms p(90)=14.73ms p(95)=17.76ms  p(99.9)=30.5ms 
       { expected_response:true }...: avg=9.25ms  min=839.03µs med=8.36ms  max=279.36ms p(90)=14.73ms p(95)=17.76ms  p(99.9)=30.5ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 634656
     http_req_receiving.............: avg=92.79µs min=24.16µs  med=45.85µs max=170.68ms p(90)=87.49µs p(95)=193.38µs p(99.9)=6.06ms 
     http_req_sending...............: avg=40.9µs  min=4.33µs   med=8.2µs   max=213.67ms p(90)=13.73µs p(95)=99.9µs   p(99.9)=4.47ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.12ms  min=763.7µs  med=8.25ms  max=278.93ms p(90)=14.51ms p(95)=17.51ms  p(99.9)=30ms   
     http_reqs......................: 634656  5283.897465/s
     iteration_duration.............: avg=9.44ms  min=1.12ms   med=8.54ms  max=303.14ms p(90)=14.93ms p(95)=17.97ms  p(99.9)=30.76ms
     iterations.....................: 634556  5283.064904/s
     success_rate...................: 100.00% ✓ 634556      ✗ 0     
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

     checks.........................: 100.00% ✓ 1813965     ✗ 0     
     data_received..................: 53 GB   440 MB/s
     data_sent......................: 727 MB  6.1 MB/s
     http_req_blocked...............: avg=2.56µs  min=771ns    med=2µs     max=6.51ms   p(90)=3.24µs  p(95)=3.89µs   p(99.9)=29.11µs
     http_req_connecting............: avg=157ns   min=0s       med=0s      max=3.98ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.71ms  min=805.41µs med=8.88ms  max=274.71ms p(90)=15.42ms p(95)=18.54ms  p(99.9)=30.91ms
       { expected_response:true }...: avg=9.71ms  min=805.41µs med=8.88ms  max=274.71ms p(90)=15.42ms p(95)=18.54ms  p(99.9)=30.91ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 604755
     http_req_receiving.............: avg=99.43µs min=25.17µs  med=47.64µs max=122.64ms p(90)=91.63µs p(95)=204.46µs p(99.9)=6.09ms 
     http_req_sending...............: avg=42.48µs min=4.31µs   med=8.25µs  max=109.08ms p(90)=14.43µs p(95)=106.11µs p(99.9)=4.68ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.57ms  min=764.3µs  med=8.75ms  max=259.24ms p(90)=15.2ms  p(95)=18.28ms  p(99.9)=30.55ms
     http_reqs......................: 604755  5034.802157/s
     iteration_duration.............: avg=9.91ms  min=1.37ms   med=9.07ms  max=289.05ms p(90)=15.63ms p(95)=18.77ms  p(99.9)=31.17ms
     iterations.....................: 604655  5033.969621/s
     success_rate...................: 100.00% ✓ 604655      ✗ 0     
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

     checks.........................: 100.00% ✓ 1722726     ✗ 0     
     data_received..................: 50 GB   418 MB/s
     data_sent......................: 690 MB  5.7 MB/s
     http_req_blocked...............: avg=3.22µs   min=891ns    med=2.52µs  max=7.76ms   p(90)=3.94µs   p(95)=4.69µs   p(99.9)=35.61µs
     http_req_connecting............: avg=163ns    min=0s       med=0s      max=3.96ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=10.23ms  min=933.4µs  med=9.45ms  max=266.19ms p(90)=14.92ms  p(95)=18.66ms  p(99.9)=30.61ms
       { expected_response:true }...: avg=10.23ms  min=933.4µs  med=9.45ms  max=266.19ms p(90)=14.92ms  p(95)=18.66ms  p(99.9)=30.61ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 574342
     http_req_receiving.............: avg=101.59µs min=25.64µs  med=50.77µs max=208.68ms p(90)=100.09µs p(95)=212.83µs p(99.9)=6.31ms 
     http_req_sending...............: avg=45.81µs  min=4.45µs   med=9.3µs   max=166.57ms p(90)=15.95µs  p(95)=112.57µs p(99.9)=4.92ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=10.08ms  min=838.67µs med=9.35ms  max=264.63ms p(90)=14.63ms  p(95)=18.35ms  p(99.9)=30.01ms
     http_reqs......................: 574342  4781.364808/s
     iteration_duration.............: avg=10.43ms  min=1.35ms   med=9.64ms  max=275.35ms p(90)=15.15ms  p(95)=18.9ms   p(99.9)=30.88ms
     iterations.....................: 574242  4780.532314/s
     success_rate...................: 100.00% ✓ 574242      ✗ 0     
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

     checks.........................: 100.00% ✓ 1624338     ✗ 0     
     data_received..................: 47 GB   394 MB/s
     data_sent......................: 651 MB  5.4 MB/s
     http_req_blocked...............: avg=2.7µs   min=781ns    med=2.11µs  max=6.25ms   p(90)=3.42µs  p(95)=4.11µs   p(99.9)=31.22µs
     http_req_connecting............: avg=174ns   min=0s       med=0s      max=3.94ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=10.87ms min=953.33µs med=10.32ms max=262.78ms p(90)=15.14ms p(95)=18.36ms  p(99.9)=29.53ms
       { expected_response:true }...: avg=10.87ms min=953.33µs med=10.32ms max=262.78ms p(90)=15.14ms p(95)=18.36ms  p(99.9)=29.53ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 541546
     http_req_receiving.............: avg=94.46µs min=24.8µs   med=49.49µs max=61.19ms  p(90)=96.6µs  p(95)=206.03µs p(99.9)=5.95ms 
     http_req_sending...............: avg=42.9µs  min=4.45µs   med=8.85µs  max=184.87ms p(90)=15.61µs p(95)=109.59µs p(99.9)=4.31ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=10.73ms min=874.51µs med=10.22ms max=246.77ms p(90)=14.89ms p(95)=18.08ms  p(99.9)=29.07ms
     http_reqs......................: 541546  4508.220776/s
     iteration_duration.............: avg=11.07ms min=1.57ms   med=10.5ms  max=273.97ms p(90)=15.35ms p(95)=18.58ms  p(99.9)=29.78ms
     iterations.....................: 541446  4507.388304/s
     success_rate...................: 100.00% ✓ 541446      ✗ 0     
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

     checks.........................: 100.00% ✓ 651525      ✗ 0     
     data_received..................: 19 GB   158 MB/s
     data_sent......................: 261 MB  2.2 MB/s
     http_req_blocked...............: avg=4.38µs  min=1.09µs  med=2.98µs  max=8.23ms   p(90)=5.03µs   p(95)=6.08µs  p(99.9)=45.75µs
     http_req_connecting............: avg=940ns   min=0s      med=0s      max=8.2ms    p(90)=0s       p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=27.37ms min=1.83ms  med=26.75ms max=302.41ms p(90)=35.33ms  p(95)=38.16ms p(99.9)=52.2ms 
       { expected_response:true }...: avg=27.37ms min=1.83ms  med=26.75ms max=302.41ms p(90)=35.33ms  p(95)=38.16ms p(99.9)=52.2ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 217275
     http_req_receiving.............: avg=87.88µs min=28.73µs med=64.44µs max=120.74ms p(90)=120.96µs p(95)=174.3µs p(99.9)=1.31ms 
     http_req_sending...............: avg=34.93µs min=4.82µs  med=11.52µs max=192.22ms p(90)=22.76µs  p(95)=97.35µs p(99.9)=1.37ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=27.25ms min=1.77ms  med=26.63ms max=298.61ms p(90)=35.2ms   p(95)=38.01ms p(99.9)=51.93ms
     http_reqs......................: 217275  1806.842772/s
     iteration_duration.............: avg=27.61ms min=6.51ms  med=26.97ms max=316.65ms p(90)=35.55ms  p(95)=38.38ms p(99.9)=52.56ms
     iterations.....................: 217175  1806.01118/s
     success_rate...................: 100.00% ✓ 217175      ✗ 0     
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

     checks.........................: 100.00% ✓ 574806      ✗ 0     
     data_received..................: 17 GB   139 MB/s
     data_sent......................: 230 MB  1.9 MB/s
     http_req_blocked...............: avg=4.27µs  min=1.2µs   med=3.43µs  max=4.3ms    p(90)=5.29µs   p(95)=6.12µs   p(99.9)=42.96µs 
     http_req_connecting............: avg=496ns   min=0s      med=0s      max=4.25ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=31.05ms min=1.98ms  med=30.17ms max=283.84ms p(90)=43.82ms  p(95)=48.26ms  p(99.9)=71.5ms  
       { expected_response:true }...: avg=31.05ms min=1.98ms  med=30.17ms max=283.84ms p(90)=43.82ms  p(95)=48.26ms  p(99.9)=71.5ms  
     http_req_failed................: 0.00%   ✓ 0           ✗ 191702
     http_req_receiving.............: avg=78.02µs min=25.09µs med=64.02µs max=85.52ms  p(90)=104.06µs p(95)=122.76µs p(99.9)=1.02ms  
     http_req_sending...............: avg=28µs    min=5.14µs  med=14µs    max=90.25ms  p(90)=21.29µs  p(95)=25.76µs  p(99.9)=881.36µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=30.95ms min=1.92ms  med=30.07ms max=282.5ms  p(90)=43.72ms  p(95)=48.16ms  p(99.9)=71.28ms 
     http_reqs......................: 191702  1593.937578/s
     iteration_duration.............: avg=31.3ms  min=5.38ms  med=30.4ms  max=301.26ms p(90)=44.06ms  p(95)=48.5ms   p(99.9)=72.05ms 
     iterations.....................: 191602  1593.106112/s
     success_rate...................: 100.00% ✓ 191602      ✗ 0     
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

     checks.........................: 100.00% ✓ 534168      ✗ 0     
     data_received..................: 16 GB   130 MB/s
     data_sent......................: 214 MB  1.8 MB/s
     http_req_blocked...............: avg=2.95µs  min=801ns   med=2.12µs  max=3.96ms   p(90)=3.62µs  p(95)=4.29µs   p(99.9)=30.6µs  
     http_req_connecting............: avg=520ns   min=0s      med=0s      max=3.92ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.47ms min=2.01ms  med=32.53ms max=291.42ms p(90)=48.42ms p(95)=53.33ms  p(99.9)=77.25ms 
       { expected_response:true }...: avg=33.47ms min=2.01ms  med=32.53ms max=291.42ms p(90)=48.42ms p(95)=53.33ms  p(99.9)=77.25ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 178156
     http_req_receiving.............: avg=68.84µs min=25.27µs med=56.93µs max=150.05ms p(90)=92.85µs p(95)=108.16µs p(99.9)=695.97µs
     http_req_sending...............: avg=20.59µs min=4.61µs  med=10µs    max=108.51ms p(90)=16.41µs p(95)=20.01µs  p(99.9)=726.77µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.38ms min=1.95ms  med=32.44ms max=291.35ms p(90)=48.33ms p(95)=53.24ms  p(99.9)=77.01ms 
     http_reqs......................: 178156  1481.417351/s
     iteration_duration.............: avg=33.68ms min=4.16ms  med=32.73ms max=303.12ms p(90)=48.61ms p(95)=53.53ms  p(99.9)=77.73ms 
     iterations.....................: 178056  1480.585823/s
     success_rate...................: 100.00% ✓ 178056      ✗ 0     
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

     checks.........................: 100.00% ✓ 224271     ✗ 0    
     data_received..................: 6.6 GB  54 MB/s
     data_sent......................: 90 MB   746 kB/s
     http_req_blocked...............: avg=4.03µs  min=952ns   med=2.66µs  max=3.48ms   p(90)=4.08µs   p(95)=4.66µs   p(99.9)=40.34µs 
     http_req_connecting............: avg=1.16µs  min=0s      med=0s      max=3.44ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=79.94ms min=3.5ms   med=77.06ms max=303.14ms p(90)=96.32ms  p(95)=106.2ms  p(99.9)=202.74ms
       { expected_response:true }...: avg=79.94ms min=3.5ms   med=77.06ms max=303.14ms p(90)=96.32ms  p(95)=106.2ms  p(99.9)=202.74ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 74857
     http_req_receiving.............: avg=77.65µs min=28.15µs med=69.63µs max=76.07ms  p(90)=103.28µs p(95)=115.96µs p(99.9)=529.56µs
     http_req_sending...............: avg=20.84µs min=4.66µs  med=13.03µs max=196.14ms p(90)=18.75µs  p(95)=20.6µs   p(99.9)=539.56µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=79.85ms min=3.44ms  med=76.97ms max=302.45ms p(90)=96.23ms  p(95)=106.08ms p(99.9)=202.46ms
     http_reqs......................: 74857   621.174407/s
     iteration_duration.............: avg=80.28ms min=20.15ms med=77.29ms max=328.03ms p(90)=96.55ms  p(95)=106.45ms p(99.9)=203.83ms
     iterations.....................: 74757   620.344593/s
     success_rate...................: 100.00% ✓ 74757      ✗ 0    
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

     checks.........................: 100.00% ✓ 193146     ✗ 0    
     data_received..................: 5.6 GB  47 MB/s
     data_sent......................: 77 MB   642 kB/s
     http_req_blocked...............: avg=4.3µs   min=1.05µs  med=2.78µs  max=3.47ms   p(90)=4.26µs   p(95)=4.82µs   p(99.9)=46.21µs 
     http_req_connecting............: avg=1.33µs  min=0s      med=0s      max=3.43ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=92.81ms min=4.41ms  med=91ms    max=292.31ms p(90)=124.75ms p(95)=135.06ms p(99.9)=175.59ms
       { expected_response:true }...: avg=92.81ms min=4.41ms  med=91ms    max=292.31ms p(90)=124.75ms p(95)=135.06ms p(99.9)=175.59ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 64482
     http_req_receiving.............: avg=78.16µs min=27.36µs med=71.27µs max=62.02ms  p(90)=103µs    p(95)=115.29µs p(99.9)=533.65µs
     http_req_sending...............: avg=19.43µs min=4.81µs  med=13.98µs max=49.21ms  p(90)=19.48µs  p(95)=21.42µs  p(99.9)=485.69µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=92.72ms min=4.29ms  med=90.91ms max=291.76ms p(90)=124.64ms p(95)=134.94ms p(99.9)=175.48ms
     http_reqs......................: 64482   534.837108/s
     iteration_duration.............: avg=93.2ms  min=20.78ms med=91.26ms max=315.77ms p(90)=125.02ms p(95)=135.34ms p(99.9)=176.5ms 
     iterations.....................: 64382   534.007672/s
     success_rate...................: 100.00% ✓ 64382      ✗ 0    
     vus............................: 50      min=50       max=50 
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

     checks.........................: 100.00% ✓ 188676     ✗ 0    
     data_received..................: 5.5 GB  46 MB/s
     data_sent......................: 76 MB   627 kB/s
     http_req_blocked...............: avg=4.74µs  min=1.02µs  med=2.93µs  max=4.65ms   p(90)=4.39µs   p(95)=4.92µs   p(99.9)=50.59µs 
     http_req_connecting............: avg=1.52µs  min=0s      med=0s      max=4.54ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=95.01ms min=4.47ms  med=92.88ms max=300.14ms p(90)=126.56ms p(95)=137.1ms  p(99.9)=180.6ms 
       { expected_response:true }...: avg=95.01ms min=4.47ms  med=92.88ms max=300.14ms p(90)=126.56ms p(95)=137.1ms  p(99.9)=180.6ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 62992
     http_req_receiving.............: avg=74.75µs min=27.49µs med=71.1µs  max=12.2ms   p(90)=100.79µs p(95)=113.24µs p(99.9)=462.61µs
     http_req_sending...............: avg=24.81µs min=5.02µs  med=14.36µs max=193.27ms p(90)=19.71µs  p(95)=21.61µs  p(99.9)=559µs   
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=94.91ms min=4.36ms  med=92.79ms max=283.76ms p(90)=126.46ms p(95)=136.98ms p(99.9)=180.42ms
     http_reqs......................: 62992   522.395155/s
     iteration_duration.............: avg=95.4ms  min=14.88ms med=93.16ms max=308.49ms p(90)=126.83ms p(95)=137.38ms p(99.9)=181.98ms
     iterations.....................: 62892   521.565851/s
     success_rate...................: 100.00% ✓ 62892      ✗ 0    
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

     checks.........................: 100.00% ✓ 108030     ✗ 0    
     data_received..................: 3.2 GB  26 MB/s
     data_sent......................: 43 MB   359 kB/s
     http_req_blocked...............: avg=6.47µs   min=1.42µs  med=3.56µs   max=4.11ms   p(90)=4.95µs   p(95)=5.58µs   p(99.9)=1.25ms  
     http_req_connecting............: avg=2.67µs   min=0s      med=0s       max=4.07ms   p(90)=0s       p(95)=0s       p(99.9)=1.23ms  
     http_req_duration..............: avg=166.03ms min=5.28ms  med=146.59ms max=869.49ms p(90)=223.33ms p(95)=248.33ms p(99.9)=728.01ms
       { expected_response:true }...: avg=166.03ms min=5.28ms  med=146.59ms max=869.49ms p(90)=223.33ms p(95)=248.33ms p(99.9)=728.01ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 36110
     http_req_receiving.............: avg=88.6µs   min=34.28µs med=84.79µs  max=9.76ms   p(90)=114.53µs p(95)=125.63µs p(99.9)=618.92µs
     http_req_sending...............: avg=35.58µs  min=5.93µs  med=16.94µs  max=106.11ms p(90)=21.42µs  p(95)=23.13µs  p(99.9)=467.07µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=165.91ms min=5.2ms   med=146.47ms max=869.39ms p(90)=223.21ms p(95)=248.21ms p(99.9)=727.91ms
     http_reqs......................: 36110   298.592249/s
     iteration_duration.............: avg=166.75ms min=24.88ms med=147.01ms max=869.76ms p(90)=223.73ms p(95)=248.77ms p(99.9)=728.27ms
     iterations.....................: 36010   297.765352/s
     success_rate...................: 100.00% ✓ 36010      ✗ 0    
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

     checks.........................: 100.00% ✓ 100950     ✗ 0    
     data_received..................: 3.0 GB  24 MB/s
     data_sent......................: 41 MB   335 kB/s
     http_req_blocked...............: avg=6.25µs   min=1.25µs  med=3.39µs   max=3.61ms   p(90)=4.79µs   p(95)=5.38µs   p(99.9)=1.26ms  
     http_req_connecting............: avg=2.61µs   min=0s      med=0s       max=3.56ms   p(90)=0s       p(95)=0s       p(99.9)=1.24ms  
     http_req_duration..............: avg=177.6ms  min=7.36ms  med=179.02ms max=405.96ms p(90)=188.29ms p(95)=192.93ms p(99.9)=268.43ms
       { expected_response:true }...: avg=177.6ms  min=7.36ms  med=179.02ms max=405.96ms p(90)=188.29ms p(95)=192.93ms p(99.9)=268.43ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33750
     http_req_receiving.............: avg=92.66µs  min=32.62µs med=86.91µs  max=92.02ms  p(90)=116.43µs p(95)=127.31µs p(99.9)=511.87µs
     http_req_sending...............: avg=23.83µs  min=5.63µs  med=17.14µs  max=59.9ms   p(90)=21.78µs  p(95)=23.61µs  p(99.9)=508.23µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=177.48ms min=7.26ms  med=178.92ms max=405.39ms p(90)=188.19ms p(95)=192.84ms p(99.9)=267.41ms
     http_reqs......................: 33750   279.056223/s
     iteration_duration.............: avg=178.4ms  min=21.41ms med=179.42ms max=413.16ms p(90)=188.58ms p(95)=193.24ms p(99.9)=274.7ms 
     iterations.....................: 33650   278.22939/s
     success_rate...................: 100.00% ✓ 33650      ✗ 0    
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

