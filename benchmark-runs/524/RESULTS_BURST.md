## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.2 | 5,146 | 5,152 | 5,117 | 0.3% | 363 MB | 72.2 KB |  |
| fusion-fed-net-11 | 16.8.2 | 5,115 | 5,135 | 5,040 | 0.7% | 358 MB | 71.7 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 5,105 | 5,115 | 5,097 | 0.1% | 106 MB | 21.3 KB |  |
| nitro-router | 16.8.2 | 5,063 | 5,106 | 4,997 | 0.8% | 127 MB | 25.8 KB |  |
| fusion-aot-11 | 16.8.2 | 5,007 | 5,086 | 5,007 | 0.7% | 108 MB | 22.0 KB |  |
| nitro-router-fed | 16.8.2 | 4,988 | 5,087 | 4,969 | 1.0% | 121 MB | 24.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,894 | 4,902 | 4,888 | 0.1% | 2,288 MB | 478.7 KB |  |
| hive-router-nightly | v0.3.27-nightly.4301bc25 | 4,709 | 4,717 | 4,635 | 0.7% | 119 MB | 25.9 KB |  |
| hive-router | v0.3.27 | 4,610 | 4,631 | 4,593 | 0.3% | 124 MB | 27.5 KB |  |
| caliban | 3.2.1 | 1,626 | 1,627 | 1,624 | 0.1% | 11,136 MB | 7,012.8 KB |  |
| cosmo | 0.382.0 | 1,338 | 1,340 | 1,336 | 0.1% | 581 MB | 444.3 KB |  |
| hive-gateway-router-runtime | 3.0.1 | 574 | 578 | 567 | 0.7% | 2,784 MB | 4,966.5 KB |  |
| hive-gateway | 3.0.1 | 292 | 293 | 290 | 0.4% | 3,235 MB | 11,343.5 KB |  |
| apollo-gateway | 2.14.5 | 240 | 242 | 238 | 0.7% | 2,379 MB | 10,150.7 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (1327 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.8bed4f1f | — | — | — | — | — | — | non-compatible response (3698 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (218386 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 935025      ✗ 0     
     data_received..................: 27 GB   450 MB/s
     data_sent......................: 376 MB  6.2 MB/s
     http_req_blocked...............: avg=72.62µs  min=791ns    med=2.01µs  max=156.79ms p(90)=3.49µs   p(95)=4.54µs   p(99.9)=29.1ms  
     http_req_connecting............: avg=69.23µs  min=0s       med=0s      max=156.69ms p(90)=0s       p(95)=0s       p(99.9)=28.58ms 
     http_req_duration..............: avg=42.48ms  min=572.59µs med=36.8ms  max=321.73ms p(90)=86.99ms  p(95)=106.12ms p(99.9)=163.17ms
       { expected_response:true }...: avg=42.48ms  min=572.59µs med=36.8ms  max=321.73ms p(90)=86.99ms  p(95)=106.12ms p(99.9)=163.17ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 312675
     http_req_receiving.............: avg=365.79µs min=22.99µs  med=52.3µs  max=134.12ms p(90)=189.79µs p(95)=319.65µs p(99.9)=48.92ms 
     http_req_sending...............: avg=168.28µs min=4.19µs   med=8.34µs  max=154.75ms p(90)=15.25µs  p(95)=101.73µs p(99.9)=29.22ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=41.94ms  min=535.3µs  med=36.38ms max=321.28ms p(90)=85.75ms  p(95)=104.82ms p(99.9)=158.18ms
     http_reqs......................: 312675  5146.944443/s
     iteration_duration.............: avg=45.69ms  min=899.86µs med=38.04ms max=338.72ms p(90)=96.05ms  p(95)=118.68ms p(99.9)=206.04ms
     iterations.....................: 311675  5130.483439/s
     success_rate...................: 100.00% ✓ 311675      ✗ 0     
     vus............................: 91      min=50        max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 929358      ✗ 0     
     data_received..................: 27 GB   448 MB/s
     data_sent......................: 373 MB  6.1 MB/s
     http_req_blocked...............: avg=76.15µs  min=781ns    med=2.15µs  max=158.97ms p(90)=3.62µs   p(95)=4.63µs   p(99.9)=31.25ms 
     http_req_connecting............: avg=72.46µs  min=0s       med=0s      max=158.84ms p(90)=0s       p(95)=0s       p(99.9)=30.52ms 
     http_req_duration..............: avg=42.85ms  min=576.85µs med=36.85ms max=242.71ms p(90)=87.29ms  p(95)=108.17ms p(99.9)=162.59ms
       { expected_response:true }...: avg=42.85ms  min=576.85µs med=36.85ms max=242.71ms p(90)=87.29ms  p(95)=108.17ms p(99.9)=162.59ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 310786
     http_req_receiving.............: avg=365.76µs min=24.97µs  med=52.49µs max=171.61ms p(90)=182.37µs p(95)=323.68µs p(99.9)=47.89ms 
     http_req_sending...............: avg=173.67µs min=4.01µs   med=8.75µs  max=126.22ms p(90)=15.81µs  p(95)=104.7µs  p(99.9)=32.47ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.31ms  min=531.68µs med=36.45ms max=240.2ms  p(90)=86.11ms  p(95)=106.73ms p(99.9)=158.29ms
     http_reqs......................: 310786  5115.350001/s
     iteration_duration.............: avg=45.97ms  min=851.02µs med=38.35ms max=338.75ms p(90)=95.65ms  p(95)=119.68ms p(99.9)=202.73ms
     iterations.....................: 309786  5098.890604/s
     success_rate...................: 100.00% ✓ 309786      ✗ 0     
     vus............................: 91      min=50        max=500 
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

     checks.........................: 100.00% ✓ 927867      ✗ 0     
     data_received..................: 27 GB   447 MB/s
     data_sent......................: 373 MB  6.1 MB/s
     http_req_blocked...............: avg=73.76µs  min=782ns    med=1.98µs  max=152.4ms  p(90)=3.42µs   p(95)=4.44µs   p(99.9)=29.07ms 
     http_req_connecting............: avg=70.67µs  min=0s       med=0s      max=152.31ms p(90)=0s       p(95)=0s       p(99.9)=28.98ms 
     http_req_duration..............: avg=43.58ms  min=601.33µs med=37.48ms max=290.58ms p(90)=90.28ms  p(95)=111.39ms p(99.9)=163.59ms
       { expected_response:true }...: avg=43.58ms  min=601.33µs med=37.48ms max=290.58ms p(90)=90.28ms  p(95)=111.39ms p(99.9)=163.59ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 310289
     http_req_receiving.............: avg=370.69µs min=21.52µs  med=52.38µs max=124.98ms p(90)=191.28µs p(95)=327.73µs p(99.9)=47.89ms 
     http_req_sending...............: avg=166.96µs min=3.88µs   med=8.35µs  max=125.93ms p(90)=15.13µs  p(95)=104.17µs p(99.9)=30.22ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.04ms  min=566.85µs med=37.07ms max=238.22ms p(90)=89.05ms  p(95)=110ms    p(99.9)=159.03ms
     http_reqs......................: 310289  5105.453294/s
     iteration_duration.............: avg=46.05ms  min=941.23µs med=38.52ms max=328.17ms p(90)=97.06ms  p(95)=119.76ms p(99.9)=196.42ms
     iterations.....................: 309289  5088.999429/s
     success_rate...................: 100.00% ✓ 309289      ✗ 0     
     vus............................: 92      min=50        max=499 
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

     checks.........................: 100.00% ✓ 920349      ✗ 0     
     data_received..................: 27 GB   443 MB/s
     data_sent......................: 370 MB  6.1 MB/s
     http_req_blocked...............: avg=73.62µs  min=772ns    med=2.15µs  max=159.81ms p(90)=3.64µs   p(95)=4.73µs   p(99.9)=29.91ms 
     http_req_connecting............: avg=70.23µs  min=0s       med=0s      max=159.67ms p(90)=0s       p(95)=0s       p(99.9)=28.78ms 
     http_req_duration..............: avg=43.58ms  min=597.91µs med=37.07ms max=317.89ms p(90)=90.25ms  p(95)=111.02ms p(99.9)=168.05ms
       { expected_response:true }...: avg=43.58ms  min=597.91µs med=37.07ms max=317.89ms p(90)=90.25ms  p(95)=111.02ms p(99.9)=168.05ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 307783
     http_req_receiving.............: avg=374.22µs min=21.72µs  med=52.08µs max=195.02ms p(90)=190.11µs p(95)=328.81µs p(99.9)=49.72ms 
     http_req_sending...............: avg=167.81µs min=4µs      med=8.45µs  max=233.8ms  p(90)=15.62µs  p(95)=106.38µs p(99.9)=30.5ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.04ms  min=552.86µs med=36.66ms max=292.55ms p(90)=89.05ms  p(95)=109.53ms p(99.9)=163.56ms
     http_reqs......................: 307783  5063.737676/s
     iteration_duration.............: avg=46.43ms  min=973.9µs  med=38.25ms max=326.33ms p(90)=97.99ms  p(95)=121.59ms p(99.9)=214.7ms 
     iterations.....................: 306783  5047.285377/s
     success_rate...................: 100.00% ✓ 306783      ✗ 0     
     vus............................: 91      min=50        max=498 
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

     checks.........................: 100.00% ✓ 909816      ✗ 0     
     data_received..................: 27 GB   438 MB/s
     data_sent......................: 366 MB  6.0 MB/s
     http_req_blocked...............: avg=75.61µs min=862ns    med=2.55µs  max=161.69ms p(90)=3.92µs   p(95)=4.98µs   p(99.9)=31.22ms 
     http_req_connecting............: avg=71.37µs min=0s       med=0s      max=161.63ms p(90)=0s       p(95)=0s       p(99.9)=29.9ms  
     http_req_duration..............: avg=44.08ms min=589.91µs med=37.66ms max=313.85ms p(90)=91.74ms  p(95)=112.97ms p(99.9)=174.58ms
       { expected_response:true }...: avg=44.08ms min=589.91µs med=37.66ms max=313.85ms p(90)=91.74ms  p(95)=112.97ms p(99.9)=174.58ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 304272
     http_req_receiving.............: avg=383.5µs min=23.36µs  med=53.25µs max=138.77ms p(90)=202.62µs p(95)=339.78µs p(99.9)=51.71ms 
     http_req_sending...............: avg=171.9µs min=3.91µs   med=8.84µs  max=299.08ms p(90)=15.8µs   p(95)=109.39µs p(99.9)=31.66ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.52ms min=548.57µs med=37.28ms max=313.5ms  p(90)=90.5ms   p(95)=111.51ms p(99.9)=164.59ms
     http_reqs......................: 304272  5007.723644/s
     iteration_duration.............: avg=46.96ms min=858.38µs med=38.89ms max=334.37ms p(90)=99.21ms  p(95)=123.4ms  p(99.9)=214.69ms
     iterations.....................: 303272  4991.265594/s
     success_rate...................: 100.00% ✓ 303272      ✗ 0     
     vus............................: 92      min=50        max=499 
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

     checks.........................: 100.00% ✓ 906543      ✗ 0     
     data_received..................: 27 GB   437 MB/s
     data_sent......................: 364 MB  6.0 MB/s
     http_req_blocked...............: avg=80µs     min=801ns    med=2.47µs  max=143.9ms  p(90)=3.9µs    p(95)=5.02µs   p(99.9)=33.94ms 
     http_req_connecting............: avg=75.87µs  min=0s       med=0s      max=143.87ms p(90)=0s       p(95)=0s       p(99.9)=33.76ms 
     http_req_duration..............: avg=43.93ms  min=612.36µs med=37.88ms max=296.3ms  p(90)=90.69ms  p(95)=111.46ms p(99.9)=170.31ms
       { expected_response:true }...: avg=43.93ms  min=612.36µs med=37.88ms max=296.3ms  p(90)=90.69ms  p(95)=111.46ms p(99.9)=170.31ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 303181
     http_req_receiving.............: avg=400.03µs min=22.84µs  med=53.39µs max=174.49ms p(90)=202.21µs p(95)=342.66µs p(99.9)=51.66ms 
     http_req_sending...............: avg=178.61µs min=3.87µs   med=8.94µs  max=222.16ms p(90)=16.4µs   p(95)=110.58µs p(99.9)=32.53ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.35ms  min=569.28µs med=37.44ms max=296.12ms p(90)=89.43ms  p(95)=109.89ms p(99.9)=164.44ms
     http_reqs......................: 303181  4988.329981/s
     iteration_duration.............: avg=47.12ms  min=982.36µs med=39.27ms max=380.04ms p(90)=99.16ms  p(95)=123.48ms p(99.9)=207.35ms
     iterations.....................: 302181  4971.876675/s
     success_rate...................: 100.00% ✓ 302181      ✗ 0     
     vus............................: 92      min=50        max=500 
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

     checks.........................: 100.00% ✓ 889530      ✗ 0     
     data_received..................: 26 GB   428 MB/s
     data_sent......................: 357 MB  5.9 MB/s
     http_req_blocked...............: avg=69.5µs   min=771ns    med=2.14µs  max=140.74ms p(90)=3.76µs   p(95)=4.85µs   p(99.9)=27.2ms  
     http_req_connecting............: avg=65.67µs  min=0s       med=0s      max=140.7ms  p(90)=0s       p(95)=0s       p(99.9)=26.52ms 
     http_req_duration..............: avg=45.63ms  min=617.2µs  med=39.02ms max=320.73ms p(90)=94.8ms   p(95)=117.16ms p(99.9)=176.58ms
       { expected_response:true }...: avg=45.63ms  min=617.2µs  med=39.02ms max=320.73ms p(90)=94.8ms   p(95)=117.16ms p(99.9)=176.58ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 297510
     http_req_receiving.............: avg=339.79µs min=23.04µs  med=52.52µs max=129.57ms p(90)=195.22µs p(95)=351.4µs  p(99.9)=45.06ms 
     http_req_sending...............: avg=163.29µs min=4.09µs   med=8.92µs  max=100.2ms  p(90)=16.52µs  p(95)=112.05µs p(99.9)=29.77ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.13ms  min=575.04µs med=38.66ms max=281.11ms p(90)=93.63ms  p(95)=115.91ms p(99.9)=171.86ms
     http_reqs......................: 297510  4894.118594/s
     iteration_duration.............: avg=48.03ms  min=963.09µs med=39.88ms max=332.12ms p(90)=101.06ms p(95)=126.14ms p(99.9)=219.2ms 
     iterations.....................: 296510  4877.668329/s
     success_rate...................: 100.00% ✓ 296510      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.27-nightly.4301bc25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 857457      ✗ 0     
     data_received..................: 25 GB   412 MB/s
     data_sent......................: 345 MB  5.7 MB/s
     http_req_blocked...............: avg=61.33µs  min=792ns    med=2.1µs   max=139.36ms p(90)=3.71µs   p(95)=4.85µs   p(99.9)=22.11ms 
     http_req_connecting............: avg=57.98µs  min=0s       med=0s      max=139.1ms  p(90)=0s       p(95)=0s       p(99.9)=21.58ms 
     http_req_duration..............: avg=48.06ms  min=718µs    med=40.35ms max=335.81ms p(90)=102.43ms p(95)=125.65ms p(99.9)=180.99ms
       { expected_response:true }...: avg=48.06ms  min=718µs    med=40.35ms max=335.81ms p(90)=102.43ms p(95)=125.65ms p(99.9)=180.99ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 286819
     http_req_receiving.............: avg=335.65µs min=25.03µs  med=52.59µs max=129.11ms p(90)=207.09µs p(95)=370.69µs p(99.9)=48.03ms 
     http_req_sending...............: avg=151.04µs min=4.21µs   med=8.62µs  max=313.92ms p(90)=16.67µs  p(95)=118.09µs p(99.9)=27.26ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.57ms  min=667.49µs med=40.05ms max=318.22ms p(90)=101.32ms p(95)=124.6ms  p(99.9)=175.03ms
     http_reqs......................: 286819  4709.619652/s
     iteration_duration.............: avg=49.83ms  min=1.18ms   med=41.27ms max=344.38ms p(90)=106.22ms p(95)=131.1ms  p(99.9)=214.82ms
     iterations.....................: 285819  4693.199472/s
     success_rate...................: 100.00% ✓ 285819      ✗ 0     
     vus............................: 53      min=0         max=499 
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

     checks.........................: 100.00% ✓ 839295      ✗ 0     
     data_received..................: 25 GB   403 MB/s
     data_sent......................: 337 MB  5.5 MB/s
     http_req_blocked...............: avg=72.29µs  min=942ns    med=2.71µs  max=152.77ms p(90)=4.36µs   p(95)=5.6µs    p(99.9)=27.85ms 
     http_req_connecting............: avg=67.78µs  min=0s       med=0s      max=152.7ms  p(90)=0s       p(95)=0s       p(99.9)=26.64ms 
     http_req_duration..............: avg=48.79ms  min=699.43µs med=41.01ms max=338.26ms p(90)=103.06ms p(95)=127.32ms p(99.9)=181.21ms
       { expected_response:true }...: avg=48.79ms  min=699.43µs med=41.01ms max=338.26ms p(90)=103.06ms p(95)=127.32ms p(99.9)=181.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 280765
     http_req_receiving.............: avg=351.27µs min=24.92µs  med=55.07µs max=154.17ms p(90)=219.09µs p(95)=380.74µs p(99.9)=47.04ms 
     http_req_sending...............: avg=164.63µs min=3.98µs   med=9.38µs  max=226.61ms p(90)=18µs     p(95)=123.24µs p(99.9)=30ms    
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.28ms  min=659.89µs med=40.65ms max=337.91ms p(90)=101.8ms  p(95)=126.05ms p(99.9)=176.03ms
     http_reqs......................: 280765  4610.168558/s
     iteration_duration.............: avg=50.91ms  min=1.29ms   med=41.89ms max=353.73ms p(90)=108.15ms p(95)=134.4ms  p(99.9)=213.8ms 
     iterations.....................: 279765  4593.748532/s
     success_rate...................: 100.00% ✓ 279765      ✗ 0     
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

     checks.........................: 100.00% ✓ 299694      ✗ 0     
     data_received..................: 8.8 GB  142 MB/s
     data_sent......................: 121 MB  2.0 MB/s
     http_req_blocked...............: avg=5.09µs   min=922ns   med=2.3µs    max=27.79ms  p(90)=3.94µs   p(95)=4.92µs   p(99.9)=285.78µs
     http_req_connecting............: avg=2.2µs    min=0s      med=0s       max=26.61ms  p(90)=0s       p(95)=0s       p(99.9)=194.6µs 
     http_req_duration..............: avg=141.28ms min=1.64ms  med=117.26ms max=857.08ms p(90)=298.33ms p(95)=356.08ms p(99.9)=608.68ms
       { expected_response:true }...: avg=141.28ms min=1.64ms  med=117.26ms max=857.08ms p(90)=298.33ms p(95)=356.08ms p(99.9)=608.68ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 100898
     http_req_receiving.............: avg=73.68µs  min=27.95µs med=56.52µs  max=151.74ms p(90)=91.92µs  p(95)=109.66µs p(99.9)=1.78ms  
     http_req_sending...............: avg=31.46µs  min=4.73µs  med=10.23µs  max=77.07ms  p(90)=15.78µs  p(95)=20.09µs  p(99.9)=3.87ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=141.18ms min=1.59ms  med=117.17ms max=855.3ms  p(90)=298.19ms p(95)=355.99ms p(99.9)=608.6ms 
     http_reqs......................: 100898  1626.025331/s
     iteration_duration.............: avg=142.92ms min=3.98ms  med=118.91ms max=857.28ms p(90)=299.62ms p(95)=357.33ms p(99.9)=609.68ms
     iterations.....................: 99898   1609.909795/s
     success_rate...................: 100.00% ✓ 99898       ✗ 0     
     vus............................: 60      min=0         max=497 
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

     checks.........................: 100.00% ✓ 246903      ✗ 0    
     data_received..................: 7.3 GB  117 MB/s
     data_sent......................: 100 MB  1.6 MB/s
     http_req_blocked...............: avg=5.72µs   min=982ns   med=2.65µs   max=49.14ms  p(90)=4.26µs   p(95)=5.19µs   p(99.9)=376.17µs
     http_req_connecting............: avg=2.45µs   min=0s      med=0s       max=49.08ms  p(90)=0s       p(95)=0s       p(99.9)=327.23µs
     http_req_duration..............: avg=171.2ms  min=1.77ms  med=169.31ms max=467.71ms p(90)=325.01ms p(95)=348.61ms p(99.9)=414.32ms
       { expected_response:true }...: avg=171.2ms  min=1.77ms  med=169.31ms max=467.71ms p(90)=325.01ms p(95)=348.61ms p(99.9)=414.32ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 83301
     http_req_receiving.............: avg=78.83µs  min=27.79µs med=63.2µs   max=42.68ms  p(90)=99.74µs  p(95)=116.34µs p(99.9)=1.68ms  
     http_req_sending...............: avg=32.43µs  min=4.79µs  med=11.05µs  max=112.61ms p(90)=16.91µs  p(95)=20.42µs  p(99.9)=3.84ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=171.09ms min=1.72ms  med=169.21ms max=467.66ms p(90)=324.91ms p(95)=348.5ms  p(99.9)=414.26ms
     http_reqs......................: 83301   1338.994396/s
     iteration_duration.............: avg=173.51ms min=4.22ms  med=171.81ms max=467.89ms p(90)=325.85ms p(95)=349.19ms p(99.9)=414.51ms
     iterations.....................: 82301   1322.920227/s
     success_rate...................: 100.00% ✓ 82301       ✗ 0    
     vus............................: 66      min=0         max=496
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway-router-runtime (HotChocolate subgraphs) (3.0.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 107178     ✗ 0    
     data_received..................: 3.2 GB  50 MB/s
     data_sent......................: 44 MB   690 kB/s
     http_req_blocked...............: avg=8.72µs   min=1.27µs  med=3.14µs   max=12.84ms  p(90)=4.85µs   p(95)=5.88µs   p(99.9)=1.39ms  
     http_req_connecting............: avg=4.53µs   min=0s      med=0s       max=12.78ms  p(90)=0s       p(95)=0s       p(99.9)=1.27ms  
     http_req_duration..............: avg=390.53ms min=3.13ms  med=348.73ms max=1.54s    p(90)=781.43ms p(95)=852.89ms p(99.9)=1.28s   
       { expected_response:true }...: avg=390.53ms min=3.13ms  med=348.73ms max=1.54s    p(90)=781.43ms p(95)=852.89ms p(99.9)=1.28s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 36726
     http_req_receiving.............: avg=86.98µs  min=28.71µs med=70.27µs  max=209.83ms p(90)=106.14µs p(95)=120.61µs p(99.9)=938.27µs
     http_req_sending...............: avg=37.1µs   min=5.2µs   med=14.08µs  max=175.39ms p(90)=20.85µs  p(95)=23.57µs  p(99.9)=2.61ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=390.4ms  min=3.06ms  med=348.58ms max=1.54s    p(90)=781.3ms  p(95)=852.74ms p(99.9)=1.28s   
     http_reqs......................: 36726   574.44232/s
     iteration_duration.............: avg=401.71ms min=18.88ms med=363.08ms max=1.54s    p(90)=784.58ms p(95)=856.26ms p(99.9)=1.28s   
     iterations.....................: 35726   558.801022/s
     success_rate...................: 100.00% ✓ 35726      ✗ 0    
     vus............................: 53      min=0        max=499
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway (HotChocolate subgraphs) (3.0.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 55236      ✗ 0    
     data_received..................: 1.7 GB  26 MB/s
     data_sent......................: 23 MB   351 kB/s
     http_req_blocked...............: avg=13.2µs   min=1.32µs  med=3.52µs   max=11.44ms p(90)=5.27µs   p(95)=6.57µs   p(99.9)=2.07ms
     http_req_connecting............: avg=8.22µs   min=0s      med=0s       max=11.38ms p(90)=0s       p(95)=0s       p(99.9)=2.05ms
     http_req_duration..............: avg=745.3ms  min=4.92ms  med=690.77ms max=3.2s    p(90)=1.51s    p(95)=1.7s     p(99.9)=2.7s  
       { expected_response:true }...: avg=745.3ms  min=4.92ms  med=690.77ms max=3.2s    p(90)=1.51s    p(95)=1.7s     p(99.9)=2.7s  
     http_req_failed................: 0.00%   ✓ 0          ✗ 19412
     http_req_receiving.............: avg=96.83µs  min=35.07µs med=86.71µs  max=22.75ms p(90)=122.45µs p(95)=137.35µs p(99.9)=1.3ms 
     http_req_sending...............: avg=32.75µs  min=5.69µs  med=16.71µs  max=55.82ms p(90)=21.93µs  p(95)=25.12µs  p(99.9)=3.14ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=745.17ms min=4.84ms  med=690.67ms max=3.2s    p(90)=1.51s    p(95)=1.7s     p(99.9)=2.7s  
     http_reqs......................: 19412   292.281093/s
     iteration_duration.............: avg=785.9ms  min=38.2ms  med=734.35ms max=3.21s   p(90)=1.52s    p(95)=1.71s    p(99.9)=2.71s 
     iterations.....................: 18412   277.22437/s
     success_rate...................: 100.00% ✓ 18412      ✗ 0    
     vus............................: 75      min=0        max=499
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

     checks.........................: 100.00% ✓ 46410      ✗ 0    
     data_received..................: 1.4 GB  21 MB/s
     data_sent......................: 20 MB   288 kB/s
     http_req_blocked...............: avg=10.55µs  min=1.16µs  med=3.12µs   max=7.34ms  p(90)=4.78µs   p(95)=6.31µs   p(99.9)=910.36µs
     http_req_connecting............: avg=5.85µs   min=0s      med=0s       max=7.28ms  p(90)=0s       p(95)=0s       p(99.9)=882.27µs
     http_req_duration..............: avg=881.61ms min=7.64ms  med=809.15ms max=2.91s   p(90)=1.79s    p(95)=1.91s    p(99.9)=2.61s   
       { expected_response:true }...: avg=881.61ms min=7.64ms  med=809.15ms max=2.91s   p(90)=1.79s    p(95)=1.91s    p(99.9)=2.61s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 16470
     http_req_receiving.............: avg=94.31µs  min=36.31µs med=85.46µs  max=28.67ms p(90)=123.63µs p(95)=139.63µs p(99.9)=838.2µs 
     http_req_sending...............: avg=29.48µs  min=5.55µs  med=15.93µs  max=43.73ms p(90)=20.95µs  p(95)=24.37µs  p(99.9)=3.37ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=881.48ms min=7.56ms  med=809.04ms max=2.91s   p(90)=1.79s    p(95)=1.91s    p(99.9)=2.61s   
     http_reqs......................: 16470   240.314613/s
     iteration_duration.............: avg=938.53ms min=55.92ms med=894.16ms max=2.92s   p(90)=1.81s    p(95)=1.92s    p(99.9)=2.62s   
     iterations.....................: 15470   225.723562/s
     success_rate...................: 100.00% ✓ 15470      ✗ 0    
     vus............................: 82      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

