## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-fed-net-11 | 16.8.2 | 5,173 | 5,179 | 5,162 | 0.1% | 355 MB | 70.3 KB |  |
| fusion-net-11 | 16.8.2 | 5,155 | 5,166 | 5,140 | 0.2% | 365 MB | 72.5 KB |  |
| nitro-router-fed | 16.8.2 | 5,097 | 5,130 | 5,093 | 0.3% | 126 MB | 25.3 KB |  |
| fusion-aot-11 | 16.8.2 | 5,024 | 5,028 | 4,987 | 0.3% | 99 MB | 20.3 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 4,986 | 5,080 | 4,945 | 1.2% | 101 MB | 20.8 KB |  |
| nitro-router | 16.8.2 | 4,980 | 5,088 | 4,963 | 1.0% | 132 MB | 27.1 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,850 | 4,855 | 4,759 | 0.9% | 2,312 MB | 488.2 KB |  |
| hive-router-nightly | v0.6.1-nightly.9a66ed4a | 4,698 | 4,718 | 4,681 | 0.4% | 126 MB | 27.4 KB |  |
| hive-router | v0.3.27 | 4,603 | 4,622 | 4,587 | 0.3% | 127 MB | 28.3 KB |  |
| caliban | 3.2.1 | 1,615 | 1,621 | 1,598 | 0.5% | 11,042 MB | 7,001.2 KB |  |
| cosmo | 0.382.0 | 1,399 | 1,404 | 1,398 | 0.2% | 672 MB | 491.7 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 967 | 971 | 965 | 0.2% | 2,441 MB | 2,585.4 KB |  |
| hive-gateway | 3.1.0 | 334 | 336 | 332 | 0.4% | 3,120 MB | 9,566.0 KB |  |
| apollo-gateway | 2.14.5 | 243 | 243 | 241 | 0.4% | 2,385 MB | 10,050.1 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (1447 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.854a45ad | — | — | — | — | — | — | non-compatible response (5268 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (268222 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 939846      ✗ 0     
     data_received..................: 28 GB   453 MB/s
     data_sent......................: 378 MB  6.2 MB/s
     http_req_blocked...............: avg=72.41µs  min=791ns    med=2.08µs  max=153.22ms p(90)=3.55µs   p(95)=4.54µs   p(99.9)=28.57ms 
     http_req_connecting............: avg=68.49µs  min=0s       med=0s      max=153.15ms p(90)=0s       p(95)=0s       p(99.9)=27.4ms  
     http_req_duration..............: avg=42.54ms  min=570.82µs med=36.5ms  max=284.28ms p(90)=87.28ms  p(95)=108.17ms p(99.9)=164.16ms
       { expected_response:true }...: avg=42.54ms  min=570.82µs med=36.5ms  max=284.28ms p(90)=87.28ms  p(95)=108.17ms p(99.9)=164.16ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 314282
     http_req_receiving.............: avg=365.7µs  min=25.48µs  med=52.03µs max=146.34ms p(90)=187.52µs p(95)=321.08µs p(99.9)=47.61ms 
     http_req_sending...............: avg=174.73µs min=3.86µs   med=8.42µs  max=181.02ms p(90)=15.59µs  p(95)=104.78µs p(99.9)=32.11ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42ms     min=531.66µs med=36.08ms max=284.07ms p(90)=86.07ms  p(95)=106.56ms p(99.9)=158.56ms
     http_reqs......................: 314282  5173.488224/s
     iteration_duration.............: avg=45.46ms  min=906.4µs  med=37.83ms max=315.81ms p(90)=95.57ms  p(95)=119.07ms p(99.9)=206.4ms 
     iterations.....................: 313282  5157.026931/s
     success_rate...................: 100.00% ✓ 313282      ✗ 0     
     vus............................: 91      min=50        max=497 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 936831      ✗ 0     
     data_received..................: 27 GB   451 MB/s
     data_sent......................: 376 MB  6.2 MB/s
     http_req_blocked...............: avg=73.13µs  min=822ns    med=2.07µs  max=155.16ms p(90)=3.5µs    p(95)=4.48µs   p(99.9)=27.56ms 
     http_req_connecting............: avg=70.08µs  min=0s       med=0s      max=155.08ms p(90)=0s       p(95)=0s       p(99.9)=27.41ms 
     http_req_duration..............: avg=42.78ms  min=563.8µs  med=36.8ms  max=298.15ms p(90)=87.81ms  p(95)=108.66ms p(99.9)=163.21ms
       { expected_response:true }...: avg=42.78ms  min=563.8µs  med=36.8ms  max=298.15ms p(90)=87.81ms  p(95)=108.66ms p(99.9)=163.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 313277
     http_req_receiving.............: avg=352.18µs min=25.22µs  med=51.78µs max=162.78ms p(90)=185.58µs p(95)=319.7µs  p(99.9)=46.56ms 
     http_req_sending...............: avg=165.55µs min=3.96µs   med=8.42µs  max=225.22ms p(90)=14.96µs  p(95)=103.51µs p(99.9)=29.94ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.26ms  min=530.18µs med=36.41ms max=296.17ms p(90)=86.61ms  p(95)=107.27ms p(99.9)=157.86ms
     http_reqs......................: 313277  5155.987338/s
     iteration_duration.............: avg=45.6ms   min=871.5µs  med=37.95ms max=332.53ms p(90)=95.98ms  p(95)=119.79ms p(99.9)=198.44ms
     iterations.....................: 312277  5139.5291/s
     success_rate...................: 100.00% ✓ 312277      ✗ 0     
     vus............................: 90      min=50        max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 926583      ✗ 0     
     data_received..................: 27 GB   446 MB/s
     data_sent......................: 372 MB  6.1 MB/s
     http_req_blocked...............: avg=75.73µs  min=802ns    med=2.12µs  max=161.77ms p(90)=3.61µs   p(95)=4.67µs   p(99.9)=28.92ms 
     http_req_connecting............: avg=72.44µs  min=0s       med=0s      max=161.71ms p(90)=0s       p(95)=0s       p(99.9)=28.49ms 
     http_req_duration..............: avg=43.27ms  min=598.58µs med=37.18ms max=325.94ms p(90)=88.44ms  p(95)=110.52ms p(99.9)=165.85ms
       { expected_response:true }...: avg=43.27ms  min=598.58µs med=37.18ms max=325.94ms p(90)=88.44ms  p(95)=110.52ms p(99.9)=165.85ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 309861
     http_req_receiving.............: avg=373.1µs  min=24.35µs  med=51.33µs max=138.28ms p(90)=188.01µs p(95)=326.24µs p(99.9)=47.88ms 
     http_req_sending...............: avg=168.14µs min=3.94µs   med=8.56µs  max=101.67ms p(90)=16.01µs  p(95)=106.5µs  p(99.9)=31.1ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.73ms  min=560.52µs med=36.77ms max=325.82ms p(90)=87.24ms  p(95)=109.03ms p(99.9)=160.66ms
     http_reqs......................: 309861  5097.517929/s
     iteration_duration.............: avg=46.11ms  min=889.08µs med=38.55ms max=357.71ms p(90)=96.85ms  p(95)=119.88ms p(99.9)=194.55ms
     iterations.....................: 308861  5081.066946/s
     success_rate...................: 100.00% ✓ 308861      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 912681      ✗ 0     
     data_received..................: 27 GB   440 MB/s
     data_sent......................: 367 MB  6.0 MB/s
     http_req_blocked...............: avg=74.9µs   min=971ns    med=2.54µs  max=152.43ms p(90)=3.85µs   p(95)=4.86µs   p(99.9)=28.44ms 
     http_req_connecting............: avg=71.09µs  min=0s       med=0s      max=152.39ms p(90)=0s       p(95)=0s       p(99.9)=27.81ms 
     http_req_duration..............: avg=43.87ms  min=571.86µs med=37.51ms max=336.06ms p(90)=89.8ms   p(95)=112.46ms p(99.9)=170.63ms
       { expected_response:true }...: avg=43.87ms  min=571.86µs med=37.51ms max=336.06ms p(90)=89.8ms   p(95)=112.46ms p(99.9)=170.63ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 305227
     http_req_receiving.............: avg=369.85µs min=23.04µs  med=52.24µs max=135.81ms p(90)=199.46µs p(95)=341.02µs p(99.9)=51.32ms 
     http_req_sending...............: avg=172.65µs min=3.92µs   med=8.85µs  max=188.11ms p(90)=15.77µs  p(95)=111.01µs p(99.9)=30.77ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.33ms  min=536.41µs med=37.1ms  max=335.59ms p(90)=88.46ms  p(95)=110.99ms p(99.9)=165.43ms
     http_reqs......................: 305227  5024.671367/s
     iteration_duration.............: avg=46.81ms  min=930.51µs med=38.8ms  max=345.11ms p(90)=98.45ms  p(95)=123.59ms p(99.9)=210.26ms
     iterations.....................: 304227  5008.209287/s
     success_rate...................: 100.00% ✓ 304227      ✗ 0     
     vus............................: 91      min=50        max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 906225      ✗ 0     
     data_received..................: 27 GB   436 MB/s
     data_sent......................: 364 MB  6.0 MB/s
     http_req_blocked...............: avg=78.03µs  min=801ns    med=2.48µs  max=146.85ms p(90)=3.9µs    p(95)=4.95µs   p(99.9)=31.55ms 
     http_req_connecting............: avg=73.81µs  min=0s       med=0s      max=146.75ms p(90)=0s       p(95)=0s       p(99.9)=31.29ms 
     http_req_duration..............: avg=44.37ms  min=604.74µs med=38.04ms max=324.79ms p(90)=91.01ms  p(95)=113.75ms p(99.9)=176.59ms
       { expected_response:true }...: avg=44.37ms  min=604.74µs med=38.04ms max=324.79ms p(90)=91.01ms  p(95)=113.75ms p(99.9)=176.59ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 303075
     http_req_receiving.............: avg=436.51µs min=23.31µs  med=53.69µs max=156.06ms p(90)=207.72µs p(95)=342.59µs p(99.9)=57.85ms 
     http_req_sending...............: avg=172.95µs min=4.03µs   med=8.96µs  max=223.68ms p(90)=15.86µs  p(95)=110.43µs p(99.9)=31.46ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.76ms  min=562.1µs  med=37.6ms  max=316.85ms p(90)=89.67ms  p(95)=112.14ms p(99.9)=163.66ms
     http_reqs......................: 303075  4986.667028/s
     iteration_duration.............: avg=47.15ms  min=968.3µs  med=39.33ms max=360.15ms p(90)=99.2ms   p(95)=124.23ms p(99.9)=205.38ms
     iterations.....................: 302075  4970.213454/s
     success_rate...................: 100.00% ✓ 302075      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 904797      ✗ 0     
     data_received..................: 27 GB   436 MB/s
     data_sent......................: 364 MB  6.0 MB/s
     http_req_blocked...............: avg=76.2µs   min=942ns    med=2.62µs  max=155.73ms p(90)=3.98µs   p(95)=5.03µs   p(99.9)=28.94ms 
     http_req_connecting............: avg=72.68µs  min=0s       med=0s      max=155.58ms p(90)=0s       p(95)=0s       p(99.9)=27.95ms 
     http_req_duration..............: avg=44.19ms  min=588.23µs med=37.58ms max=293.27ms p(90)=92.22ms  p(95)=114.36ms p(99.9)=167.69ms
       { expected_response:true }...: avg=44.19ms  min=588.23µs med=37.58ms max=293.27ms p(90)=92.22ms  p(95)=114.36ms p(99.9)=167.69ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 302599
     http_req_receiving.............: avg=368.53µs min=23.61µs  med=52.39µs max=151.95ms p(90)=203.1µs  p(95)=337.97µs p(99.9)=49.46ms 
     http_req_sending...............: avg=171.18µs min=4µs      med=9.1µs   max=205.11ms p(90)=15.9µs   p(95)=109.24µs p(99.9)=30.54ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.65ms  min=548.21µs med=37.16ms max=292.64ms p(90)=90.93ms  p(95)=112.98ms p(99.9)=163.65ms
     http_reqs......................: 302599  4980.61955/s
     iteration_duration.............: avg=47.22ms  min=979.79µs med=39.05ms max=334.87ms p(90)=100.94ms p(95)=124.77ms p(99.9)=208.42ms
     iterations.....................: 301599  4964.160078/s
     success_rate...................: 100.00% ✓ 301599      ✗ 0     
     vus............................: 91      min=50        max=498 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 881820      ✗ 0     
     data_received..................: 26 GB   424 MB/s
     data_sent......................: 354 MB  5.8 MB/s
     http_req_blocked...............: avg=68.16µs  min=811ns    med=2.12µs  max=131.6ms  p(90)=3.68µs   p(95)=4.73µs   p(99.9)=28.05ms 
     http_req_connecting............: avg=64.5µs   min=0s       med=0s      max=131.47ms p(90)=0s       p(95)=0s       p(99.9)=26.89ms 
     http_req_duration..............: avg=46.18ms  min=623.72µs med=38.91ms max=277.75ms p(90)=97.03ms  p(95)=120.44ms p(99.9)=180.01ms
       { expected_response:true }...: avg=46.18ms  min=623.72µs med=38.91ms max=277.75ms p(90)=97.03ms  p(95)=120.44ms p(99.9)=180.01ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 294940
     http_req_receiving.............: avg=331.08µs min=25.1µs   med=51.86µs max=125.92ms p(90)=192.81µs p(95)=353.46µs p(99.9)=44.21ms 
     http_req_sending...............: avg=165.38µs min=3.9µs    med=8.85µs  max=247.43ms p(90)=16.33µs  p(95)=113.43µs p(99.9)=30.67ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.69ms  min=580.95µs med=38.57ms max=277.58ms p(90)=95.94ms  p(95)=119.12ms p(99.9)=174.88ms
     http_reqs......................: 294940  4850.679338/s
     iteration_duration.............: avg=48.46ms  min=1.06ms   med=39.99ms max=337.2ms  p(90)=103.11ms p(95)=128.58ms p(99.9)=211.74ms
     iterations.....................: 293940  4834.233012/s
     success_rate...................: 100.00% ✓ 293940      ✗ 0     
     vus............................: 93      min=50        max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.1-nightly.9a66ed4a)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 855354      ✗ 0     
     data_received..................: 25 GB   411 MB/s
     data_sent......................: 344 MB  5.6 MB/s
     http_req_blocked...............: avg=67.21µs  min=802ns    med=2.16µs  max=151.82ms p(90)=3.85µs   p(95)=5.04µs   p(99.9)=25.61ms 
     http_req_connecting............: avg=63.45µs  min=0s       med=0s      max=151.67ms p(90)=0s       p(95)=0s       p(99.9)=24.61ms 
     http_req_duration..............: avg=47.93ms  min=715.1µs  med=40.47ms max=305.68ms p(90)=101.8ms  p(95)=126.23ms p(99.9)=178.44ms
       { expected_response:true }...: avg=47.93ms  min=715.1µs  med=40.47ms max=305.68ms p(90)=101.8ms  p(95)=126.23ms p(99.9)=178.44ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 286118
     http_req_receiving.............: avg=320.91µs min=24.28µs  med=52.52µs max=117.41ms p(90)=204.29µs p(95)=365.48µs p(99.9)=43.41ms 
     http_req_sending...............: avg=145.69µs min=3.96µs   med=8.88µs  max=152.75ms p(90)=17.2µs   p(95)=117.28µs p(99.9)=27.01ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.47ms  min=659.36µs med=40.16ms max=270.15ms p(90)=100.65ms p(95)=125.13ms p(99.9)=172.94ms
     http_reqs......................: 286118  4698.306082/s
     iteration_duration.............: avg=49.96ms  min=1.36ms   med=41.43ms max=374.73ms p(90)=106.47ms p(95)=132.31ms p(99.9)=214.98ms
     iterations.....................: 285118  4681.885213/s
     success_rate...................: 100.00% ✓ 285118      ✗ 0     
     vus............................: 52      min=0         max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 837867      ✗ 0     
     data_received..................: 25 GB   403 MB/s
     data_sent......................: 337 MB  5.5 MB/s
     http_req_blocked...............: avg=76.11µs  min=932ns    med=2.65µs  max=148.55ms p(90)=4.27µs   p(95)=5.54µs   p(99.9)=29.72ms 
     http_req_connecting............: avg=72.19µs  min=0s       med=0s      max=124.06ms p(90)=0s       p(95)=0s       p(99.9)=28.93ms 
     http_req_duration..............: avg=48.86ms  min=693.87µs med=41.57ms max=313.45ms p(90)=102.62ms p(95)=126.92ms p(99.9)=180.35ms
       { expected_response:true }...: avg=48.86ms  min=693.87µs med=41.57ms max=313.45ms p(90)=102.62ms p(95)=126.92ms p(99.9)=180.35ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 280289
     http_req_receiving.............: avg=371.52µs min=24.62µs  med=56.08µs max=148.76ms p(90)=216.43µs p(95)=381.42µs p(99.9)=49.15ms 
     http_req_sending...............: avg=164.83µs min=4.06µs   med=9.16µs  max=191.01ms p(90)=17.73µs  p(95)=123.82µs p(99.9)=29.94ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.32ms  min=656.13µs med=41.2ms  max=301.65ms p(90)=101.35ms p(95)=125.59ms p(99.9)=176.45ms
     http_reqs......................: 280289  4603.343611/s
     iteration_duration.............: avg=51ms     min=1.2ms    med=42.39ms max=346.21ms p(90)=107.45ms p(95)=134.87ms p(99.9)=218.82ms
     iterations.....................: 279289  4586.920049/s
     success_rate...................: 100.00% ✓ 279289      ✗ 0     
     vus............................: 52      min=0         max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 297447      ✗ 0     
     data_received..................: 8.8 GB  141 MB/s
     data_sent......................: 120 MB  1.9 MB/s
     http_req_blocked...............: avg=5.38µs   min=932ns   med=2.6µs    max=13.08ms  p(90)=4.38µs   p(95)=5.35µs   p(99.9)=252.72µs
     http_req_connecting............: avg=2.17µs   min=0s      med=0s       max=13.01ms  p(90)=0s       p(95)=0s       p(99.9)=185µs   
     http_req_duration..............: avg=142.33ms min=1.52ms  med=117.48ms max=688.16ms p(90)=296.75ms p(95)=344.68ms p(99.9)=533.78ms
       { expected_response:true }...: avg=142.33ms min=1.52ms  med=117.48ms max=688.16ms p(90)=296.75ms p(95)=344.68ms p(99.9)=533.78ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 100149
     http_req_receiving.............: avg=75.2µs   min=24.89µs med=57.2µs   max=34.97ms  p(90)=93.44µs  p(95)=111.31µs p(99.9)=1.93ms  
     http_req_sending...............: avg=33.81µs  min=4.52µs  med=11.15µs  max=131.7ms  p(90)=17.06µs  p(95)=21.13µs  p(99.9)=3.95ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=142.22ms min=1.48ms  med=117.37ms max=688.11ms p(90)=296.65ms p(95)=344.56ms p(99.9)=533.61ms
     http_reqs......................: 100149  1615.688987/s
     iteration_duration.............: avg=143.99ms min=5.8ms   med=119.54ms max=688.35ms p(90)=297.86ms p(95)=345.71ms p(99.9)=534.39ms
     iterations.....................: 99149   1599.556135/s
     success_rate...................: 100.00% ✓ 99149       ✗ 0     
     vus............................: 56      min=0         max=498 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 258204      ✗ 0    
     data_received..................: 7.6 GB  122 MB/s
     data_sent......................: 105 MB  1.7 MB/s
     http_req_blocked...............: avg=5µs      min=942ns   med=2.18µs   max=15.92ms  p(90)=3.79µs   p(95)=4.71µs   p(99.9)=215.26µs
     http_req_connecting............: avg=2.14µs   min=0s      med=0s       max=15.87ms  p(90)=0s       p(95)=0s       p(99.9)=160.34µs
     http_req_duration..............: avg=163.78ms min=1.8ms   med=163.95ms max=460.77ms p(90)=308.96ms p(95)=329.56ms p(99.9)=396.71ms
       { expected_response:true }...: avg=163.78ms min=1.8ms   med=163.95ms max=460.77ms p(90)=308.96ms p(95)=329.56ms p(99.9)=396.71ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 87068
     http_req_receiving.............: avg=71.45µs  min=25.82µs med=57.85µs  max=24.19ms  p(90)=93.61µs  p(95)=107.84µs p(99.9)=1.35ms  
     http_req_sending...............: avg=29.16µs  min=4.76µs  med=10.28µs  max=186.25ms p(90)=16.79µs  p(95)=20.37µs  p(99.9)=3.06ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=163.68ms min=1.74ms  med=163.85ms max=460.64ms p(90)=308.86ms p(95)=329.47ms p(99.9)=396.64ms
     http_reqs......................: 87068   1399.294944/s
     iteration_duration.............: avg=165.91ms min=5.21ms  med=166.33ms max=461.06ms p(90)=309.62ms p(95)=330.08ms p(99.9)=397.32ms
     iterations.....................: 86068   1383.223655/s
     success_rate...................: 100.00% ✓ 86068       ✗ 0    
     vus............................: 67      min=0         max=496
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway-router-runtime (HotChocolate subgraphs) (3.1.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 179277     ✗ 0    
     data_received..................: 5.3 GB  85 MB/s
     data_sent......................: 73 MB   1.2 MB/s
     http_req_blocked...............: avg=6.42µs   min=1.06µs  med=2.7µs    max=13.86ms  p(90)=4.37µs   p(95)=5.37µs   p(99.9)=557.85µs
     http_req_connecting............: avg=2.84µs   min=0s      med=0s       max=13.39ms  p(90)=0s       p(95)=0s       p(99.9)=460.76µs
     http_req_duration..............: avg=235.07ms min=2.12ms  med=221.5ms  max=954.32ms p(90)=449.02ms p(95)=491.95ms p(99.9)=688.95ms
       { expected_response:true }...: avg=235.07ms min=2.12ms  med=221.5ms  max=954.32ms p(90)=449.02ms p(95)=491.95ms p(99.9)=688.95ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 60759
     http_req_receiving.............: avg=74.14µs  min=27.02µs med=59.77µs  max=65.43ms  p(90)=94.2µs   p(95)=107.82µs p(99.9)=1.68ms  
     http_req_sending...............: avg=26.1µs   min=5µs     med=12.12µs  max=32.2ms   p(90)=19.14µs  p(95)=21.81µs  p(99.9)=3.29ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=234.97ms min=2.07ms  med=221.42ms max=954.21ms p(90)=448.89ms p(95)=491.77ms p(99.9)=688.86ms
     http_reqs......................: 60759   967.953771/s
     iteration_duration.............: avg=239.25ms min=15.22ms med=226.13ms max=954.59ms p(90)=450.45ms p(95)=492.93ms p(99.9)=692.31ms
     iterations.....................: 59759   952.022735/s
     success_rate...................: 100.00% ✓ 59759      ✗ 0    
     vus............................: 93      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway (HotChocolate subgraphs) (3.1.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 63633      ✗ 0    
     data_received..................: 1.9 GB  29 MB/s
     data_sent......................: 27 MB   401 kB/s
     http_req_blocked...............: avg=11.53µs  min=931ns   med=3µs      max=9.18ms   p(90)=4.71µs  p(95)=5.94µs   p(99.9)=1.94ms
     http_req_connecting............: avg=7.27µs   min=0s      med=0s       max=9.12ms   p(90)=0s      p(95)=0s       p(99.9)=1.92ms
     http_req_duration..............: avg=650.36ms min=5.05ms  med=608.83ms max=4.27s    p(90)=1.27s   p(95)=1.41s    p(99.9)=2.53s 
       { expected_response:true }...: avg=650.36ms min=5.05ms  med=608.83ms max=4.27s    p(90)=1.27s   p(95)=1.41s    p(99.9)=2.53s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 22211
     http_req_receiving.............: avg=96.76µs  min=32µs    med=81.62µs  max=134.28ms p(90)=118.5µs p(95)=134.66µs p(99.9)=1.04ms
     http_req_sending...............: avg=39.48µs  min=5.31µs  med=15.33µs  max=143.4ms  p(90)=21.36µs p(95)=24.21µs  p(99.9)=2.57ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=650.23ms min=4.99ms  med=608.75ms max=4.27s    p(90)=1.27s   p(95)=1.41s    p(99.9)=2.53s 
     http_reqs......................: 22211   334.380127/s
     iteration_duration.............: avg=681.16ms min=23.14ms med=648.17ms max=4.28s    p(90)=1.28s   p(95)=1.42s    p(99.9)=2.53s 
     iterations.....................: 21211   319.325419/s
     success_rate...................: 100.00% ✓ 21211      ✗ 0    
     vus............................: 76      min=0        max=499
     vus_max........................: 500     min=500      max=500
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

     checks.........................: 100.00% ✓ 46926      ✗ 0    
     data_received..................: 1.5 GB  21 MB/s
     data_sent......................: 20 MB   292 kB/s
     http_req_blocked...............: avg=15.11µs  min=1.29µs  med=3.59µs   max=15.99ms  p(90)=5.44µs   p(95)=7.03µs   p(99.9)=2.09ms
     http_req_connecting............: avg=9.82µs   min=0s      med=0s       max=15.92ms  p(90)=0s       p(95)=0s       p(99.9)=2.07ms
     http_req_duration..............: avg=872.05ms min=7.61ms  med=792.17ms max=2.81s    p(90)=1.78s    p(95)=1.88s    p(99.9)=2.51s 
       { expected_response:true }...: avg=872.05ms min=7.61ms  med=792.17ms max=2.81s    p(90)=1.78s    p(95)=1.88s    p(99.9)=2.51s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 16642
     http_req_receiving.............: avg=110.86µs min=35.32µs med=87.81µs  max=173.21ms p(90)=124.92µs p(95)=140.81µs p(99.9)=1.16ms
     http_req_sending...............: avg=30.26µs  min=5.87µs  med=16.8µs   max=44.7ms   p(90)=22.51µs  p(95)=25.84µs  p(99.9)=3.11ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=871.91ms min=7.48ms  med=792.06ms max=2.81s    p(90)=1.78s    p(95)=1.88s    p(99.9)=2.51s 
     http_reqs......................: 16642   243.109772/s
     iteration_duration.............: avg=927.81ms min=29.87ms med=879.32ms max=2.82s    p(90)=1.79s    p(95)=1.9s     p(99.9)=2.52s 
     iterations.....................: 15642   228.501565/s
     success_rate...................: 100.00% ✓ 15642      ✗ 0    
     vus............................: 78      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

