## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-fed-aot-11 | 16.8.2 | 5,139 | 5,151 | 5,042 | 0.9% | 100 MB | 20.0 KB |  |
| fusion-aot-11 | 16.8.2 | 5,059 | 5,069 | 4,971 | 0.8% | 101 MB | 20.5 KB |  |
| fusion-net-11 | 16.8.2 | 5,025 | 5,038 | 4,998 | 0.3% | 355 MB | 72.4 KB |  |
| fusion-fed-net-11 | 16.8.2 | 5,012 | 5,023 | 4,979 | 0.3% | 357 MB | 72.9 KB |  |
| nitro-router-fed | 16.8.2 | 5,000 | 5,012 | 4,996 | 0.1% | 126 MB | 25.8 KB |  |
| nitro-router | 16.8.2 | 4,960 | 4,999 | 4,943 | 0.5% | 129 MB | 26.6 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,722 | 4,734 | 4,702 | 0.3% | 2,283 MB | 495.1 KB |  |
| hive-router-nightly | v0.6.0-nightly.5a497df9 | 4,605 | 4,650 | 4,598 | 0.5% | 122 MB | 27.1 KB |  |
| hive-router | v0.3.27 | 4,572 | 4,665 | 4,551 | 1.0% | 130 MB | 29.1 KB |  |
| caliban | 3.2.1 | 1,773 | 1,775 | 1,768 | 0.2% | 11,195 MB | 6,465.5 KB |  |
| cosmo | 0.382.0 | 1,402 | 1,404 | 1,399 | 0.1% | 611 MB | 446.2 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 984 | 985 | 979 | 0.3% | 2,391 MB | 2,488.4 KB |  |
| hive-gateway | 3.1.0 | 331 | 332 | 327 | 0.7% | 3,082 MB | 9,535.1 KB |  |
| apollo-gateway | 2.14.5 | 247 | 248 | 246 | 0.3% | 2,392 MB | 9,914.7 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (1602 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.a59c31d6 | — | — | — | — | — | — | non-compatible response (2825 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (299712 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 934089      ✗ 0     
     data_received..................: 27 GB   450 MB/s
     data_sent......................: 375 MB  6.2 MB/s
     http_req_blocked...............: avg=78.12µs  min=751ns    med=2.04µs  max=140.78ms p(90)=3.46µs   p(95)=4.48µs   p(99.9)=34.41ms 
     http_req_connecting............: avg=74.72µs  min=0s       med=0s      max=140.7ms  p(90)=0s       p(95)=0s       p(99.9)=34.28ms 
     http_req_duration..............: avg=42.64ms  min=598.34µs med=36.64ms max=271.27ms p(90)=86.64ms  p(95)=107.81ms p(99.9)=163.24ms
       { expected_response:true }...: avg=42.64ms  min=598.34µs med=36.64ms max=271.27ms p(90)=86.64ms  p(95)=107.81ms p(99.9)=163.24ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 312363
     http_req_receiving.............: avg=361.01µs min=24.19µs  med=52.4µs  max=148.47ms p(90)=191.76µs p(95)=322.75µs p(99.9)=46.46ms 
     http_req_sending...............: avg=171.95µs min=4.02µs   med=8.45µs  max=167.8ms  p(90)=15.36µs  p(95)=103.63µs p(99.9)=31.49ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.11ms  min=554.25µs med=36.21ms max=270.18ms p(90)=85.36ms  p(95)=106.54ms p(99.9)=160.15ms
     http_reqs......................: 312363  5139.832892/s
     iteration_duration.............: avg=45.74ms  min=927.82µs med=38ms    max=328.59ms p(90)=96.12ms  p(95)=119.44ms p(99.9)=203.99ms
     iterations.....................: 311363  5123.378213/s
     success_rate...................: 100.00% ✓ 311363      ✗ 0     
     vus............................: 91      min=50        max=499 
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

     checks.........................: 100.00% ✓ 919230      ✗ 0     
     data_received..................: 27 GB   443 MB/s
     data_sent......................: 369 MB  6.1 MB/s
     http_req_blocked...............: avg=73.04µs  min=811ns    med=2.09µs  max=143.3ms  p(90)=3.62µs   p(95)=4.68µs   p(99.9)=27.41ms 
     http_req_connecting............: avg=69.76µs  min=0s       med=0s      max=143.23ms p(90)=0s       p(95)=0s       p(99.9)=26.66ms 
     http_req_duration..............: avg=44.05ms  min=598.16µs med=37.98ms max=450.76ms p(90)=90.67ms  p(95)=111.89ms p(99.9)=167.24ms
       { expected_response:true }...: avg=44.05ms  min=598.16µs med=37.98ms max=450.76ms p(90)=90.67ms  p(95)=111.89ms p(99.9)=167.24ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 307410
     http_req_receiving.............: avg=365.36µs min=22.1µs   med=51.52µs max=347.75ms p(90)=192.88µs p(95)=327.1µs  p(99.9)=48.44ms 
     http_req_sending...............: avg=162.88µs min=3.98µs   med=8.62µs  max=332.12ms p(90)=15.46µs  p(95)=104.95µs p(99.9)=28.89ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.52ms  min=555.3µs  med=37.6ms  max=250.71ms p(90)=89.47ms  p(95)=110.62ms p(99.9)=162.6ms 
     http_reqs......................: 307410  5059.785456/s
     iteration_duration.............: avg=46.48ms  min=929.25µs med=38.89ms max=454.05ms p(90)=97.48ms  p(95)=120.62ms p(99.9)=203.97ms
     iterations.....................: 306410  5043.326051/s
     success_rate...................: 100.00% ✓ 306410      ✗ 0     
     vus............................: 91      min=50        max=500 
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

     checks.........................: 100.00% ✓ 913065      ✗ 0     
     data_received..................: 27 GB   440 MB/s
     data_sent......................: 367 MB  6.0 MB/s
     http_req_blocked...............: avg=79.3µs   min=932ns    med=2.59µs  max=160.29ms p(90)=3.95µs   p(95)=5.02µs   p(99.9)=29.45ms 
     http_req_connecting............: avg=74.94µs  min=0s       med=0s      max=160.19ms p(90)=0s       p(95)=0s       p(99.9)=28.8ms  
     http_req_duration..............: avg=43.94ms  min=573.86µs med=37.42ms max=297.6ms  p(90)=90.38ms  p(95)=111.98ms p(99.9)=166.49ms
       { expected_response:true }...: avg=43.94ms  min=573.86µs med=37.42ms max=297.6ms  p(90)=90.38ms  p(95)=111.98ms p(99.9)=166.49ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 305355
     http_req_receiving.............: avg=386.38µs min=25.53µs  med=53.67µs max=163.98ms p(90)=196.66µs p(95)=331.39µs p(99.9)=53.2ms  
     http_req_sending...............: avg=175.61µs min=3.81µs   med=9.09µs  max=151.02ms p(90)=15.73µs  p(95)=107.61µs p(99.9)=30.84ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.38ms  min=538.74µs med=37.01ms max=297.41ms p(90)=89.09ms  p(95)=110.45ms p(99.9)=161.01ms
     http_reqs......................: 305355  5025.701638/s
     iteration_duration.............: avg=46.79ms  min=824.01µs med=38.71ms max=339.09ms p(90)=98.88ms  p(95)=122.37ms p(99.9)=198.64ms
     iterations.....................: 304355  5009.243085/s
     success_rate...................: 100.00% ✓ 304355      ✗ 0     
     vus............................: 91      min=50        max=498 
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

     checks.........................: 100.00% ✓ 910770      ✗ 0     
     data_received..................: 27 GB   439 MB/s
     data_sent......................: 366 MB  6.0 MB/s
     http_req_blocked...............: avg=79.03µs  min=962ns    med=2.54µs  max=179.22ms p(90)=3.91µs   p(95)=4.96µs   p(99.9)=31.14ms 
     http_req_connecting............: avg=74.19µs  min=0s       med=0s      max=150.65ms p(90)=0s       p(95)=0s       p(99.9)=30.66ms 
     http_req_duration..............: avg=43.76ms  min=571.3µs  med=37.76ms max=308.38ms p(90)=90.03ms  p(95)=111.95ms p(99.9)=169.13ms
       { expected_response:true }...: avg=43.76ms  min=571.3µs  med=37.76ms max=308.38ms p(90)=90.03ms  p(95)=111.95ms p(99.9)=169.13ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 304590
     http_req_receiving.............: avg=387.96µs min=25.1µs   med=53.55µs max=190.06ms p(90)=202.05µs p(95)=341.03µs p(99.9)=51.99ms 
     http_req_sending...............: avg=174.89µs min=3.82µs   med=9.1µs   max=180.59ms p(90)=16.29µs  p(95)=110.48µs p(99.9)=31.68ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.19ms  min=536.54µs med=37.33ms max=292.4ms  p(90)=88.7ms   p(95)=110.44ms p(99.9)=162.55ms
     http_reqs......................: 304590  5012.479288/s
     iteration_duration.............: avg=46.91ms  min=864.09µs med=39.15ms max=373.75ms p(90)=98.45ms  p(95)=122.54ms p(99.9)=214.49ms
     iterations.....................: 303590  4996.022807/s
     success_rate...................: 100.00% ✓ 303590      ✗ 0     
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

     checks.........................: 100.00% ✓ 908766      ✗ 0     
     data_received..................: 27 GB   438 MB/s
     data_sent......................: 365 MB  6.0 MB/s
     http_req_blocked...............: avg=79.11µs  min=862ns    med=2.57µs  max=157.88ms p(90)=3.91µs   p(95)=4.96µs   p(99.9)=30.7ms  
     http_req_connecting............: avg=75.32µs  min=0s       med=0s      max=157.84ms p(90)=0s       p(95)=0s       p(99.9)=30.45ms 
     http_req_duration..............: avg=44.48ms  min=597.45µs med=38.29ms max=309.35ms p(90)=92.42ms  p(95)=112.98ms p(99.9)=166.92ms
       { expected_response:true }...: avg=44.48ms  min=597.45µs med=38.29ms max=309.35ms p(90)=92.42ms  p(95)=112.98ms p(99.9)=166.92ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 303922
     http_req_receiving.............: avg=374.35µs min=24.81µs  med=52.53µs max=140.97ms p(90)=201.62µs p(95)=341µs    p(99.9)=49.26ms 
     http_req_sending...............: avg=175.05µs min=3.93µs   med=8.95µs  max=97ms     p(90)=15.96µs  p(95)=111.58µs p(99.9)=31.12ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.93ms  min=560.41µs med=37.87ms max=247.25ms p(90)=91.14ms  p(95)=111.44ms p(99.9)=161.73ms
     http_reqs......................: 303922  5000.719166/s
     iteration_duration.............: avg=47.02ms  min=979.03µs med=39.39ms max=339.02ms p(90)=99.22ms  p(95)=121.67ms p(99.9)=206.49ms
     iterations.....................: 302922  4984.26521/s
     success_rate...................: 100.00% ✓ 302922      ✗ 0     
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

     checks.........................: 100.00% ✓ 901212      ✗ 0     
     data_received..................: 26 GB   434 MB/s
     data_sent......................: 362 MB  6.0 MB/s
     http_req_blocked...............: avg=79.85µs  min=952ns    med=2.56µs  max=156.75ms p(90)=3.96µs   p(95)=5.06µs   p(99.9)=31.2ms  
     http_req_connecting............: avg=75.72µs  min=0s       med=0s      max=150.1ms  p(90)=0s       p(95)=0s       p(99.9)=31.07ms 
     http_req_duration..............: avg=44.44ms  min=597.56µs med=38.12ms max=308.37ms p(90)=90.87ms  p(95)=113.48ms p(99.9)=170.41ms
       { expected_response:true }...: avg=44.44ms  min=597.56µs med=38.12ms max=308.37ms p(90)=90.87ms  p(95)=113.48ms p(99.9)=170.41ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 301404
     http_req_receiving.............: avg=382.75µs min=25.02µs  med=53.34µs max=150.27ms p(90)=200.92µs p(95)=341.24µs p(99.9)=50.98ms 
     http_req_sending...............: avg=175.73µs min=3.97µs   med=9.09µs  max=187.33ms p(90)=16.19µs  p(95)=110.57µs p(99.9)=32.19ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.88ms  min=557.53µs med=37.69ms max=307.64ms p(90)=89.55ms  p(95)=111.91ms p(99.9)=165.34ms
     http_reqs......................: 301404  4960.456559/s
     iteration_duration.............: avg=47.41ms  min=910.8µs  med=39.53ms max=340.87ms p(90)=98.79ms  p(95)=124.12ms p(99.9)=206.28ms
     iterations.....................: 300404  4943.998727/s
     success_rate...................: 100.00% ✓ 300404      ✗ 0     
     vus............................: 91      min=50        max=500 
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

     checks.........................: 100.00% ✓ 858741      ✗ 0     
     data_received..................: 25 GB   413 MB/s
     data_sent......................: 345 MB  5.7 MB/s
     http_req_blocked...............: avg=73.18µs  min=992ns    med=2.67µs  max=139.77ms p(90)=4.23µs   p(95)=5.35µs   p(99.9)=28.37ms 
     http_req_connecting............: avg=69.79µs  min=0s       med=0s      max=139.57ms p(90)=0s       p(95)=0s       p(99.9)=28.26ms 
     http_req_duration..............: avg=47.68ms  min=616.47µs med=39.79ms max=300.96ms p(90)=99.97ms  p(95)=126.36ms p(99.9)=195.14ms
       { expected_response:true }...: avg=47.68ms  min=616.47µs med=39.79ms max=300.96ms p(90)=99.97ms  p(95)=126.36ms p(99.9)=195.14ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 287247
     http_req_receiving.............: avg=392.1µs  min=24.7µs   med=53.13µs max=152.09ms p(90)=220.64µs p(95)=382.99µs p(99.9)=52.89ms 
     http_req_sending...............: avg=170.31µs min=3.96µs   med=9.41µs  max=258.57ms p(90)=17.72µs  p(95)=121.92µs p(99.9)=31.3ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.11ms  min=573.98µs med=39.41ms max=300.55ms p(90)=98.53ms  p(95)=124.91ms p(99.9)=186.82ms
     http_reqs......................: 287247  4722.581678/s
     iteration_duration.............: avg=49.76ms  min=980.29µs med=40.89ms max=387.44ms p(90)=105.3ms  p(95)=133.02ms p(99.9)=215.06ms
     iterations.....................: 286247  4706.140839/s
     success_rate...................: 100.00% ✓ 286247      ✗ 0     
     vus............................: 94      min=50        max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.0-nightly.5a497df9)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 838239      ✗ 0     
     data_received..................: 25 GB   403 MB/s
     data_sent......................: 337 MB  5.5 MB/s
     http_req_blocked...............: avg=74.97µs  min=922ns    med=2.64µs  max=148.16ms p(90)=4.28µs   p(95)=5.55µs   p(99.9)=28ms    
     http_req_connecting............: avg=71.33µs  min=0s       med=0s      max=148.07ms p(90)=0s       p(95)=0s       p(99.9)=27.62ms 
     http_req_duration..............: avg=48.78ms  min=689.08µs med=41.21ms max=330.36ms p(90)=102.21ms p(95)=126.5ms  p(99.9)=183.92ms
       { expected_response:true }...: avg=48.78ms  min=689.08µs med=41.21ms max=330.36ms p(90)=102.21ms p(95)=126.5ms  p(99.9)=183.92ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 280413
     http_req_receiving.............: avg=369.98µs min=25.7µs   med=55.65µs max=168.47ms p(90)=218µs    p(95)=381.57µs p(99.9)=47.58ms 
     http_req_sending...............: avg=168.44µs min=3.99µs   med=9.15µs  max=166.67ms p(90)=17.78µs  p(95)=123.18µs p(99.9)=31ms    
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.24ms  min=649.42µs med=40.85ms max=318.89ms p(90)=101ms    p(95)=125.18ms p(99.9)=177.44ms
     http_reqs......................: 280413  4605.570736/s
     iteration_duration.............: avg=50.98ms  min=1.21ms   med=42.12ms max=453.46ms p(90)=107.62ms p(95)=134.88ms p(99.9)=216.89ms
     iterations.....................: 279413  4589.146495/s
     success_rate...................: 100.00% ✓ 279413      ✗ 0     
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

     checks.........................: 100.00% ✓ 832212      ✗ 0     
     data_received..................: 24 GB   400 MB/s
     data_sent......................: 335 MB  5.5 MB/s
     http_req_blocked...............: avg=78.15µs  min=951ns    med=2.6µs   max=145.27ms p(90)=4.23µs   p(95)=5.42µs   p(99.9)=29.75ms 
     http_req_connecting............: avg=74.12µs  min=0s       med=0s      max=143.96ms p(90)=0s       p(95)=0s       p(99.9)=29.48ms 
     http_req_duration..............: avg=49.37ms  min=698.64µs med=41.38ms max=264.39ms p(90)=105.38ms p(95)=130.83ms p(99.9)=181.81ms
       { expected_response:true }...: avg=49.37ms  min=698.64µs med=41.38ms max=264.39ms p(90)=105.38ms p(95)=130.83ms p(99.9)=181.81ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 278404
     http_req_receiving.............: avg=337.03µs min=23.96µs  med=54.59µs max=128.23ms p(90)=214.14µs p(95)=387.9µs  p(99.9)=44.62ms 
     http_req_sending...............: avg=160.03µs min=4.17µs   med=9.06µs  max=133.44ms p(90)=17.49µs  p(95)=124.39µs p(99.9)=28.62ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.88ms  min=654.44µs med=41.05ms max=264.31ms p(90)=104.13ms p(95)=129.53ms p(99.9)=177.2ms 
     http_reqs......................: 278404  4572.680595/s
     iteration_duration.............: avg=51.35ms  min=1.29ms   med=42.34ms max=368.36ms p(90)=109.79ms p(95)=136.99ms p(99.9)=212.82ms
     iterations.....................: 277404  4556.255973/s
     success_rate...................: 100.00% ✓ 277404      ✗ 0     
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

     checks.........................: 100.00% ✓ 326328      ✗ 0     
     data_received..................: 9.6 GB  155 MB/s
     data_sent......................: 132 MB  2.1 MB/s
     http_req_blocked...............: avg=5.93µs   min=841ns   med=2.61µs   max=18.06ms  p(90)=4.6µs    p(95)=5.77µs   p(99.9)=389.34µs
     http_req_connecting............: avg=2.63µs   min=0s      med=0s       max=17.86ms  p(90)=0s       p(95)=0s       p(99.9)=273.18µs
     http_req_duration..............: avg=129.8ms  min=1.57ms  med=107.6ms  max=802.08ms p(90)=267.41ms p(95)=318.16ms p(99.9)=578.79ms
       { expected_response:true }...: avg=129.8ms  min=1.57ms  med=107.6ms  max=802.08ms p(90)=267.41ms p(95)=318.16ms p(99.9)=578.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 109776
     http_req_receiving.............: avg=83.6µs   min=27.48µs med=58.2µs   max=124.71ms p(90)=102.14µs p(95)=134.64µs p(99.9)=2.51ms  
     http_req_sending...............: avg=43.35µs  min=4.81µs  med=11.42µs  max=288.37ms p(90)=19.16µs  p(95)=25.93µs  p(99.9)=4.95ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=129.67ms min=1.52ms  med=107.47ms max=802.01ms p(90)=267.26ms p(95)=317.98ms p(99.9)=578.71ms
     http_reqs......................: 109776  1773.019605/s
     iteration_duration.............: avg=131.24ms min=4.99ms  med=109.06ms max=802.34ms p(90)=268.41ms p(95)=319.27ms p(99.9)=579.06ms
     iterations.....................: 108776  1756.868355/s
     success_rate...................: 100.00% ✓ 108776      ✗ 0     
     vus............................: 53      min=0         max=499 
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

     checks.........................: 100.00% ✓ 258795      ✗ 0    
     data_received..................: 7.6 GB  123 MB/s
     data_sent......................: 105 MB  1.7 MB/s
     http_req_blocked...............: avg=5.12µs   min=891ns   med=2.27µs   max=31.45ms  p(90)=3.94µs   p(95)=4.89µs   p(99.9)=216.18µs
     http_req_connecting............: avg=2.22µs   min=0s      med=0s       max=31.4ms   p(90)=0s       p(95)=0s       p(99.9)=155.26µs
     http_req_duration..............: avg=163.43ms min=1.8ms   med=163.15ms max=459.06ms p(90)=308.69ms p(95)=330.53ms p(99.9)=394.21ms
       { expected_response:true }...: avg=163.43ms min=1.8ms   med=163.15ms max=459.06ms p(90)=308.69ms p(95)=330.53ms p(99.9)=394.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 87265
     http_req_receiving.............: avg=77.21µs  min=26.76µs med=59.68µs  max=180.12ms p(90)=95.99µs  p(95)=110.88µs p(99.9)=1.12ms  
     http_req_sending...............: avg=30.54µs  min=4.7µs   med=10.4µs   max=89.29ms  p(90)=16.78µs  p(95)=20.42µs  p(99.9)=3.97ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=163.33ms min=1.71ms  med=163.02ms max=458.61ms p(90)=308.59ms p(95)=330.44ms p(99.9)=394.13ms
     http_reqs......................: 87265   1402.661504/s
     iteration_duration.............: avg=165.55ms min=3.82ms  med=165.46ms max=459.27ms p(90)=309.45ms p(95)=330.99ms p(99.9)=394.5ms 
     iterations.....................: 86265   1386.587918/s
     success_rate...................: 100.00% ✓ 86265       ✗ 0    
     vus............................: 66      min=0         max=496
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

     checks.........................: 100.00% ✓ 182127     ✗ 0    
     data_received..................: 5.4 GB  86 MB/s
     data_sent......................: 74 MB   1.2 MB/s
     http_req_blocked...............: avg=6.35µs   min=942ns   med=2.31µs   max=20.65ms  p(90)=3.96µs   p(95)=4.82µs   p(99.9)=520.38µs
     http_req_connecting............: avg=3.33µs   min=0s      med=0s       max=20.54ms  p(90)=0s       p(95)=0s       p(99.9)=481.65µs
     http_req_duration..............: avg=231.54ms min=2.12ms  med=219.45ms max=1.08s    p(90)=445.36ms p(95)=490.02ms p(99.9)=688.16ms
       { expected_response:true }...: avg=231.54ms min=2.12ms  med=219.45ms max=1.08s    p(90)=445.36ms p(95)=490.02ms p(99.9)=688.16ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61709
     http_req_receiving.............: avg=72.37µs  min=26.3µs  med=54.65µs  max=116.87ms p(90)=90.73µs  p(95)=104.62µs p(99.9)=1.7ms   
     http_req_sending...............: avg=27.56µs  min=4.62µs  med=10.35µs  max=142.99ms p(90)=17.76µs  p(95)=20.43µs  p(99.9)=2.95ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=231.44ms min=2.07ms  med=219.33ms max=1.08s    p(90)=445.28ms p(95)=489.87ms p(99.9)=688.02ms
     http_reqs......................: 61709   984.142405/s
     iteration_duration.............: avg=235.57ms min=12.12ms med=224.65ms max=1.08s    p(90)=446.55ms p(95)=491.09ms p(99.9)=691.54ms
     iterations.....................: 60709   968.194287/s
     success_rate...................: 100.00% ✓ 60709      ✗ 0    
     vus............................: 88      min=0        max=500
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

     checks.........................: 100.00% ✓ 63222      ✗ 0    
     data_received..................: 1.9 GB  29 MB/s
     data_sent......................: 27 MB   398 kB/s
     http_req_blocked...............: avg=11.39µs  min=1.12µs  med=2.84µs   max=12.77ms p(90)=4.62µs   p(95)=5.79µs   p(99.9)=1.85ms
     http_req_connecting............: avg=7.29µs   min=0s      med=0s       max=12.71ms p(90)=0s       p(95)=0s       p(99.9)=1.83ms
     http_req_duration..............: avg=654.29ms min=5.15ms  med=602.75ms max=2.99s   p(90)=1.3s     p(95)=1.42s    p(99.9)=2.37s 
       { expected_response:true }...: avg=654.29ms min=5.15ms  med=602.75ms max=2.99s   p(90)=1.3s     p(95)=1.42s    p(99.9)=2.37s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 22074
     http_req_receiving.............: avg=105.68µs min=34.04µs med=80.42µs  max=93.77ms p(90)=118.57µs p(95)=134.59µs p(99.9)=1.06ms
     http_req_sending...............: avg=26.9µs   min=5.41µs  med=14.74µs  max=78.07ms p(90)=20.83µs  p(95)=23.71µs  p(99.9)=2.04ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=654.15ms min=5.08ms  med=602.45ms max=2.99s   p(90)=1.3s     p(95)=1.42s    p(99.9)=2.37s 
     http_reqs......................: 22074   331.770026/s
     iteration_duration.............: avg=685.46ms min=22.99ms med=643.08ms max=2.99s   p(90)=1.31s    p(95)=1.43s    p(99.9)=2.38s 
     iterations.....................: 21074   316.740126/s
     success_rate...................: 100.00% ✓ 21074      ✗ 0    
     vus............................: 79      min=0        max=500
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

     checks.........................: 100.00% ✓ 47730      ✗ 0    
     data_received..................: 1.5 GB  22 MB/s
     data_sent......................: 20 MB   297 kB/s
     http_req_blocked...............: avg=14.63µs  min=1.21µs  med=3.45µs   max=12.13ms  p(90)=5.23µs   p(95)=6.55µs   p(99.9)=2.09ms
     http_req_connecting............: avg=9.47µs   min=0s      med=0s       max=11.86ms  p(90)=0s       p(95)=0s       p(99.9)=2.07ms
     http_req_duration..............: avg=857.69ms min=7.43ms  med=781.69ms max=3.52s    p(90)=1.73s    p(95)=1.87s    p(99.9)=2.63s 
       { expected_response:true }...: avg=857.69ms min=7.43ms  med=781.69ms max=3.52s    p(90)=1.73s    p(95)=1.87s    p(99.9)=2.63s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 16910
     http_req_receiving.............: avg=103.9µs  min=34.77µs med=87.64µs  max=86.97ms  p(90)=126.53µs p(95)=143.75µs p(99.9)=1.08ms
     http_req_sending...............: avg=46.74µs  min=5.58µs  med=17.33µs  max=110.25ms p(90)=22.84µs  p(95)=26.7µs   p(99.9)=2.73ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=857.54ms min=7.35ms  med=781.56ms max=3.52s    p(90)=1.73s    p(95)=1.87s    p(99.9)=2.63s 
     http_reqs......................: 16910   247.660891/s
     iteration_duration.............: avg=911.66ms min=30.6ms  med=837.83ms max=3.53s    p(90)=1.74s    p(95)=1.87s    p(99.9)=2.64s 
     iterations.....................: 15910   233.015066/s
     success_rate...................: 100.00% ✓ 15910      ✗ 0    
     vus............................: 70      min=0        max=498
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

