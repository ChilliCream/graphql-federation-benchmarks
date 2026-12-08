## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router-fed | 16.8.0-rc.1 | 5,140 | 5,150 | 5,133 | 0.2% | 142 MB | 28.3 KB |  |
| fusion-fed-net-11 | 16.8.0 | 5,116 | 5,135 | 5,013 | 1.0% | 355 MB | 71.1 KB |  |
| fusion-net-11 | 16.8.0 | 5,115 | 5,166 | 5,026 | 1.1% | 358 MB | 71.7 KB |  |
| fusion-fed-aot-11 | 16.8.0 | 5,106 | 5,136 | 4,981 | 1.5% | 99 MB | 19.9 KB |  |
| nitro-router | 16.8.0-rc.1 | 5,075 | 5,082 | 5,071 | 0.1% | 153 MB | 30.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,872 | 4,886 | 4,869 | 0.1% | 2,309 MB | 485.3 KB |  |
| hive-router-nightly | v0.3.26-nightly.839faefe | 4,744 | 4,749 | 4,641 | 1.0% | 163 MB | 35.1 KB |  |
| hive-router | v0.3.21 | 4,584 | 4,606 | 4,561 | 0.4% | 166 MB | 37.2 KB |  |
| caliban | 3.2.1 | 1,636 | 1,638 | 1,636 | 0.1% | 10,912 MB | 6,830.1 KB |  |
| cosmo | 0.378.1 | 1,367 | 1,370 | 1,364 | 0.2% | 607 MB | 454.9 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 580 | 582 | 574 | 0.5% | 3,004 MB | 5,303.0 KB |  |
| hive-gateway | 2.15.10 | 273 | 275 | 271 | 0.6% | 3,724 MB | 13,967.8 KB |  |
| apollo-gateway | 2.14.4 | 243 | 244 | 241 | 0.5% | 2,467 MB | 10,393.9 KB |  |
| apollo-router | v2.19.1 | — | — | — | — | — | — | non-compatible response (1020 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.0-nightly.4033990b | — | — | — | — | — | — | non-compatible response (1365 across 5/5 runs) |
| fusion-aot-11 | — | — | — | — | — | — | — | benchmark run failed |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (272695 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.0-rc.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 933972      ✗ 0     
     data_received..................: 27 GB   450 MB/s
     data_sent......................: 375 MB  6.2 MB/s
     http_req_blocked...............: avg=72.68µs  min=771ns    med=2.1µs   max=157.03ms p(90)=3.53µs   p(95)=4.53µs   p(99.9)=28.69ms 
     http_req_connecting............: avg=69.24µs  min=0s       med=0s      max=155.69ms p(90)=0s       p(95)=0s       p(99.9)=28.27ms 
     http_req_duration..............: avg=42.88ms  min=593.57µs med=37.01ms max=326.45ms p(90)=87.37ms  p(95)=108.91ms p(99.9)=166.99ms
       { expected_response:true }...: avg=42.88ms  min=593.57µs med=37.01ms max=326.45ms p(90)=87.37ms  p(95)=108.91ms p(99.9)=166.99ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 312324
     http_req_receiving.............: avg=384.25µs min=23.56µs  med=51.39µs max=148.7ms  p(90)=186.55µs p(95)=322.11µs p(99.9)=53.54ms 
     http_req_sending...............: avg=169.07µs min=3.82µs   med=8.51µs  max=113.31ms p(90)=15.33µs  p(95)=104.23µs p(99.9)=30.16ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.33ms  min=556.03µs med=36.6ms  max=325.91ms p(90)=86.1ms   p(95)=107.45ms p(99.9)=158.48ms
     http_reqs......................: 312324  5140.069396/s
     iteration_duration.............: avg=45.74ms  min=932.53µs med=38.23ms max=355.49ms p(90)=95.85ms  p(95)=119.81ms p(99.9)=195.82ms
     iterations.....................: 311324  5123.611905/s
     success_rate...................: 100.00% ✓ 311324      ✗ 0     
     vus............................: 91      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 929835      ✗ 0     
     data_received..................: 27 GB   448 MB/s
     data_sent......................: 374 MB  6.1 MB/s
     http_req_blocked...............: avg=76.05µs  min=831ns    med=2.2µs   max=170.03ms p(90)=3.63µs  p(95)=4.61µs   p(99.9)=30.32ms 
     http_req_connecting............: avg=71.79µs  min=0s       med=0s      max=155.22ms p(90)=0s      p(95)=0s       p(99.9)=28.66ms 
     http_req_duration..............: avg=43.13ms  min=582.05µs med=37.45ms max=268.58ms p(90)=87.63ms p(95)=108.24ms p(99.9)=163.31ms
       { expected_response:true }...: avg=43.13ms  min=582.05µs med=37.45ms max=268.58ms p(90)=87.63ms p(95)=108.24ms p(99.9)=163.31ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 310945
     http_req_receiving.............: avg=367.36µs min=25.39µs  med=51.88µs max=182.5ms  p(90)=185.7µs p(95)=322.29µs p(99.9)=50.24ms 
     http_req_sending...............: avg=166.59µs min=4.04µs   med=8.7µs   max=209.83ms p(90)=15.36µs p(95)=102.91µs p(99.9)=28.64ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.59ms  min=536.24µs med=37.02ms max=259.78ms p(90)=86.37ms p(95)=106.74ms p(99.9)=158.65ms
     http_reqs......................: 310945  5116.539856/s
     iteration_duration.............: avg=45.95ms  min=924.19µs med=38.52ms max=303.22ms p(90)=95.42ms p(95)=119.11ms p(99.9)=206.06ms
     iterations.....................: 309945  5100.085049/s
     success_rate...................: 100.00% ✓ 309945      ✗ 0     
     vus............................: 91      min=50        max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 929091      ✗ 0     
     data_received..................: 27 GB   448 MB/s
     data_sent......................: 373 MB  6.1 MB/s
     http_req_blocked...............: avg=74.75µs  min=811ns    med=2.26µs  max=151.93ms p(90)=3.68µs   p(95)=4.69µs   p(99.9)=27.69ms 
     http_req_connecting............: avg=71.04µs  min=0s       med=0s      max=151.81ms p(90)=0s       p(95)=0s       p(99.9)=27.39ms 
     http_req_duration..............: avg=43.01ms  min=568.76µs med=36.25ms max=317.85ms p(90)=88.76ms  p(95)=110.18ms p(99.9)=169.8ms 
       { expected_response:true }...: avg=43.01ms  min=568.76µs med=36.25ms max=317.85ms p(90)=88.76ms  p(95)=110.18ms p(99.9)=169.8ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 310697
     http_req_receiving.............: avg=396.55µs min=25.12µs  med=52.41µs max=147.23ms p(90)=198.94µs p(95)=332.07µs p(99.9)=51.45ms 
     http_req_sending...............: avg=162.32µs min=3.9µs    med=8.47µs  max=264.55ms p(90)=15.08µs  p(95)=104.82µs p(99.9)=28.8ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.45ms  min=532.71µs med=35.86ms max=317.36ms p(90)=87.45ms  p(95)=108.71ms p(99.9)=162.91ms
     http_reqs......................: 310697  5115.173136/s
     iteration_duration.............: avg=45.99ms  min=889.78µs med=37.77ms max=326.11ms p(90)=96.77ms  p(95)=121.5ms  p(99.9)=211.88ms
     iterations.....................: 309697  5098.709594/s
     success_rate...................: 100.00% ✓ 309697      ✗ 0     
     vus............................: 90      min=50        max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 928014      ✗ 0     
     data_received..................: 27 GB   447 MB/s
     data_sent......................: 373 MB  6.1 MB/s
     http_req_blocked...............: avg=74.04µs  min=792ns    med=2.1µs   max=148.13ms p(90)=3.57µs   p(95)=4.58µs   p(99.9)=28.01ms 
     http_req_connecting............: avg=70.51µs  min=0s       med=0s      max=147.88ms p(90)=0s       p(95)=0s       p(99.9)=27.87ms 
     http_req_duration..............: avg=42.94ms  min=599.45µs med=36.85ms max=286.58ms p(90)=88.04ms  p(95)=109.25ms p(99.9)=165.18ms
       { expected_response:true }...: avg=42.94ms  min=599.45µs med=36.85ms max=286.58ms p(90)=88.04ms  p(95)=109.25ms p(99.9)=165.18ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 310338
     http_req_receiving.............: avg=365.49µs min=24.82µs  med=52.51µs max=194.41ms p(90)=180.39µs p(95)=320.64µs p(99.9)=50.99ms 
     http_req_sending...............: avg=170.15µs min=4.09µs   med=8.79µs  max=274.66ms p(90)=15.69µs  p(95)=104.03µs p(99.9)=30.79ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.41ms  min=562.69µs med=36.42ms max=233.76ms p(90)=86.85ms  p(95)=107.87ms p(99.9)=160.58ms
     http_reqs......................: 310338  5106.682666/s
     iteration_duration.............: avg=46.04ms  min=878.03µs med=38.33ms max=358.2ms  p(90)=96.89ms  p(95)=120.49ms p(99.9)=206.61ms
     iterations.....................: 309338  5090.227437/s
     success_rate...................: 100.00% ✓ 309338      ✗ 0     
     vus............................: 93      min=50        max=498 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 922323      ✗ 0     
     data_received..................: 27 GB   444 MB/s
     data_sent......................: 371 MB  6.1 MB/s
     http_req_blocked...............: avg=69.04µs  min=761ns    med=1.99µs  max=162.99ms p(90)=3.47µs   p(95)=4.51µs   p(99.9)=26.52ms 
     http_req_connecting............: avg=65.49µs  min=0s       med=0s      max=162.94ms p(90)=0s       p(95)=0s       p(99.9)=25.61ms 
     http_req_duration..............: avg=43.97ms  min=596.24µs med=37.57ms max=259.02ms p(90)=91.14ms  p(95)=113.42ms p(99.9)=170.92ms
       { expected_response:true }...: avg=43.97ms  min=596.24µs med=37.57ms max=259.02ms p(90)=91.14ms  p(95)=113.42ms p(99.9)=170.92ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 308441
     http_req_receiving.............: avg=354.88µs min=22.4µs   med=51.78µs max=136.37ms p(90)=192.64µs p(95)=330.6µs  p(99.9)=50.82ms 
     http_req_sending...............: avg=157.15µs min=3.89µs   med=8.38µs  max=160.59ms p(90)=15.25µs  p(95)=104.36µs p(99.9)=28.5ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.46ms  min=545.54µs med=37.21ms max=242.82ms p(90)=89.83ms  p(95)=112.08ms p(99.9)=163.01ms
     http_reqs......................: 308441  5075.434688/s
     iteration_duration.............: avg=46.32ms  min=871.24µs med=38.67ms max=317.88ms p(90)=97.27ms  p(95)=121.75ms p(99.9)=192.85ms
     iterations.....................: 307441  5058.979565/s
     success_rate...................: 100.00% ✓ 307441      ✗ 0     
     vus............................: 92      min=50        max=499 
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

     checks.........................: 100.00% ✓ 885819      ✗ 0     
     data_received..................: 26 GB   426 MB/s
     data_sent......................: 356 MB  5.9 MB/s
     http_req_blocked...............: avg=69.64µs  min=762ns    med=2.1µs   max=141.44ms p(90)=3.74µs   p(95)=4.88µs   p(99.9)=25.99ms 
     http_req_connecting............: avg=66.41µs  min=0s       med=0s      max=141.38ms p(90)=0s       p(95)=0s       p(99.9)=25.85ms 
     http_req_duration..............: avg=45.96ms  min=628.23µs med=38.55ms max=315.3ms  p(90)=96.18ms  p(95)=119.02ms p(99.9)=186.94ms
       { expected_response:true }...: avg=45.96ms  min=628.23µs med=38.55ms max=315.3ms  p(90)=96.18ms  p(95)=119.02ms p(99.9)=186.94ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 296273
     http_req_receiving.............: avg=365.97µs min=23.53µs  med=51.99µs max=139.23ms p(90)=201.97µs p(95)=355.3µs  p(99.9)=48.32ms 
     http_req_sending...............: avg=159.03µs min=3.92µs   med=8.74µs  max=158.89ms p(90)=16.29µs  p(95)=112.47µs p(99.9)=28.53ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.43ms  min=584.83µs med=38.17ms max=315.15ms p(90)=94.99ms  p(95)=117.77ms p(99.9)=178.71ms
     http_reqs......................: 296273  4872.500651/s
     iteration_duration.............: avg=48.19ms  min=1.01ms   med=39.63ms max=410.55ms p(90)=101.66ms p(95)=126.94ms p(99.9)=214.56ms
     iterations.....................: 295273  4856.054668/s
     success_rate...................: 100.00% ✓ 295273      ✗ 0     
     vus............................: 93      min=50        max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.26-nightly.839faefe)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 863874      ✗ 0     
     data_received..................: 25 GB   415 MB/s
     data_sent......................: 347 MB  5.7 MB/s
     http_req_blocked...............: avg=65.34µs  min=801ns    med=2.12µs  max=147.64ms p(90)=3.83µs   p(95)=5.07µs   p(99.9)=23.93ms 
     http_req_connecting............: avg=62.1µs   min=0s       med=0s      max=147.6ms  p(90)=0s       p(95)=0s       p(99.9)=23.64ms 
     http_req_duration..............: avg=47.59ms  min=711.78µs med=40.31ms max=317.1ms  p(90)=99.41ms  p(95)=123.6ms  p(99.9)=177ms   
       { expected_response:true }...: avg=47.59ms  min=711.78µs med=40.31ms max=317.1ms  p(90)=99.41ms  p(95)=123.6ms  p(99.9)=177ms   
     http_req_failed................: 0.00%   ✓ 0           ✗ 288958
     http_req_receiving.............: avg=323.83µs min=24.08µs  med=53.12µs max=114.46ms p(90)=205.26µs p(95)=360.64µs p(99.9)=43.69ms 
     http_req_sending...............: avg=146.94µs min=4.12µs   med=8.65µs  max=134.85ms p(90)=16.98µs  p(95)=115.95µs p(99.9)=27ms    
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.11ms  min=669.14µs med=39.98ms max=316.61ms p(90)=98.3ms   p(95)=122.32ms p(99.9)=173.64ms
     http_reqs......................: 288958  4744.577403/s
     iteration_duration.............: avg=49.47ms  min=1.17ms   med=41.21ms max=326.78ms p(90)=103.32ms p(95)=129.8ms  p(99.9)=207.99ms
     iterations.....................: 287958  4728.157793/s
     success_rate...................: 100.00% ✓ 287958      ✗ 0     
     vus............................: 52      min=0         max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 834273      ✗ 0     
     data_received..................: 24 GB   401 MB/s
     data_sent......................: 335 MB  5.5 MB/s
     http_req_blocked...............: avg=68.14µs  min=962ns    med=2.67µs  max=172.3ms  p(90)=4.26µs   p(95)=5.46µs   p(99.9)=25.12ms 
     http_req_connecting............: avg=63.62µs  min=0s       med=0s      max=124.33ms p(90)=0s       p(95)=0s       p(99.9)=24.76ms 
     http_req_duration..............: avg=49.54ms  min=695.42µs med=41.64ms max=277.2ms  p(90)=104.35ms p(95)=130.86ms p(99.9)=186.95ms
       { expected_response:true }...: avg=49.54ms  min=695.42µs med=41.64ms max=277.2ms  p(90)=104.35ms p(95)=130.86ms p(99.9)=186.95ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 279091
     http_req_receiving.............: avg=350.37µs min=23.92µs  med=54.46µs max=176.05ms p(90)=219.92µs p(95)=387.56µs p(99.9)=47.8ms  
     http_req_sending...............: avg=152.63µs min=4.15µs   med=9.25µs  max=175.21ms p(90)=17.57µs  p(95)=124.72µs p(99.9)=26.15ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=49.04ms  min=647.08µs med=41.29ms max=262.59ms p(90)=103.18ms p(95)=129.7ms  p(99.9)=183.02ms
     http_reqs......................: 279091  4584.406149/s
     iteration_duration.............: avg=51.22ms  min=1.17ms   med=42.46ms max=374.55ms p(90)=108.13ms p(95)=136.71ms p(99.9)=208.06ms
     iterations.....................: 278091  4567.979943/s
     success_rate...................: 100.00% ✓ 278091      ✗ 0     
     vus............................: 51      min=0         max=499 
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

     checks.........................: 100.00% ✓ 301113      ✗ 0     
     data_received..................: 8.9 GB  143 MB/s
     data_sent......................: 122 MB  2.0 MB/s
     http_req_blocked...............: avg=7.45µs   min=1.11µs  med=3.01µs   max=56.64ms  p(90)=4.73µs   p(95)=5.74µs   p(99.9)=520.13µs
     http_req_connecting............: avg=3.73µs   min=0s      med=0s       max=56.58ms  p(90)=0s       p(95)=0s       p(99.9)=388.91µs
     http_req_duration..............: avg=140.59ms min=1.62ms  med=116.6ms  max=822.31ms p(90)=293.04ms p(95)=345.21ms p(99.9)=558.32ms
       { expected_response:true }...: avg=140.59ms min=1.62ms  med=116.6ms  max=822.31ms p(90)=293.04ms p(95)=345.21ms p(99.9)=558.32ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 101371
     http_req_receiving.............: avg=83.03µs  min=28.55µs med=59.54µs  max=62.22ms  p(90)=98.49µs  p(95)=123.41µs p(99.9)=2.8ms   
     http_req_sending...............: avg=39.44µs  min=4.82µs  med=12.07µs  max=181.25ms p(90)=18.16µs  p(95)=23.29µs  p(99.9)=4.86ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=140.46ms min=1.57ms  med=116.46ms max=822.22ms p(90)=292.89ms p(95)=345.06ms p(99.9)=558.23ms
     http_reqs......................: 101371  1636.805319/s
     iteration_duration.............: avg=142.24ms min=4.34ms  med=118.27ms max=822.52ms p(90)=294.28ms p(95)=346.16ms p(99.9)=558.74ms
     iterations.....................: 100371  1620.658637/s
     success_rate...................: 100.00% ✓ 100371      ✗ 0     
     vus............................: 54      min=0         max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 252267      ✗ 0    
     data_received..................: 7.4 GB  120 MB/s
     data_sent......................: 102 MB  1.6 MB/s
     http_req_blocked...............: avg=5.61µs   min=1.11µs  med=2.63µs   max=18.76ms  p(90)=4.22µs   p(95)=5.15µs   p(99.9)=522.89µs
     http_req_connecting............: avg=2.34µs   min=0s      med=0s       max=18.67ms  p(90)=0s       p(95)=0s       p(99.9)=384.11µs
     http_req_duration..............: avg=167.59ms min=1.8ms   med=166.51ms max=470.97ms p(90)=316.92ms p(95)=340.62ms p(99.9)=405.07ms
       { expected_response:true }...: avg=167.59ms min=1.8ms   med=166.51ms max=470.97ms p(90)=316.92ms p(95)=340.62ms p(99.9)=405.07ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 85089
     http_req_receiving.............: avg=80.43µs  min=26.98µs med=61.73µs  max=183.83ms p(90)=96.53µs  p(95)=111.69µs p(99.9)=1.4ms   
     http_req_sending...............: avg=32.48µs  min=4.54µs  med=11.16µs  max=264.81ms p(90)=17.05µs  p(95)=20.67µs  p(99.9)=3.75ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=167.48ms min=1.74ms  med=166.41ms max=470.92ms p(90)=316.81ms p(95)=340.52ms p(99.9)=405.01ms
     http_reqs......................: 85089   1367.185738/s
     iteration_duration.............: avg=169.82ms min=4.46ms  med=168.96ms max=471.13ms p(90)=317.66ms p(95)=341.17ms p(99.9)=405.33ms
     iterations.....................: 84089   1351.118023/s
     success_rate...................: 100.00% ✓ 84089       ✗ 0    
     vus............................: 67      min=0         max=496
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 108228     ✗ 0    
     data_received..................: 3.2 GB  51 MB/s
     data_sent......................: 45 MB   697 kB/s
     http_req_blocked...............: avg=8.03µs   min=1.03µs  med=2.54µs   max=20.63ms p(90)=4.17µs   p(95)=5.11µs   p(99.9)=1.16ms
     http_req_connecting............: avg=4.54µs   min=0s      med=0s       max=20.57ms p(90)=0s       p(95)=0s       p(99.9)=1.14ms
     http_req_duration..............: avg=386.88ms min=3.15ms  med=357.1ms  max=1.66s   p(90)=766.41ms p(95)=835.83ms p(99.9)=1.19s 
       { expected_response:true }...: avg=386.88ms min=3.15ms  med=357.1ms  max=1.66s   p(90)=766.41ms p(95)=835.83ms p(99.9)=1.19s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 37076
     http_req_receiving.............: avg=79.58µs  min=29.83µs med=68.45µs  max=12.04ms p(90)=105.57µs p(95)=120.57µs p(99.9)=1.04ms
     http_req_sending...............: avg=25.27µs  min=4.84µs  med=12.92µs  max=82.65ms p(90)=19.74µs  p(95)=22.17µs  p(99.9)=2.29ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=386.77ms min=3.08ms  med=357.03ms max=1.66s   p(90)=766.3ms  p(95)=835.75ms p(99.9)=1.19s 
     http_reqs......................: 37076   580.618529/s
     iteration_duration.............: avg=397.81ms min=16.66ms med=369.42ms max=1.66s   p(90)=769.81ms p(95)=838.35ms p(99.9)=1.2s  
     iterations.....................: 36076   564.958303/s
     success_rate...................: 100.00% ✓ 36076      ✗ 0    
     vus............................: 6       min=0        max=500
     vus_max........................: 500     min=500      max=500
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

     checks.........................: 100.00% ✓ 51711      ✗ 0    
     data_received..................: 1.6 GB  24 MB/s
     data_sent......................: 22 MB   329 kB/s
     http_req_blocked...............: avg=13.94µs  min=1.11µs  med=2.98µs   max=15.34ms p(90)=4.59µs   p(95)=5.96µs   p(99.9)=2.33ms
     http_req_connecting............: avg=9.53µs   min=0s      med=0s       max=15.28ms p(90)=0s       p(95)=0s       p(99.9)=2.31ms
     http_req_duration..............: avg=795.27ms min=5.14ms  med=709.77ms max=3.96s   p(90)=1.57s    p(95)=1.9s     p(99.9)=3.17s 
       { expected_response:true }...: avg=795.27ms min=5.14ms  med=709.77ms max=3.96s   p(90)=1.57s    p(95)=1.9s     p(99.9)=3.17s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 18237
     http_req_receiving.............: avg=89.25µs  min=29.49µs med=82.11µs  max=12.69ms p(90)=120.91µs p(95)=135.73µs p(99.9)=1.23ms
     http_req_sending...............: avg=40.03µs  min=5.08µs  med=15.54µs  max=81.56ms p(90)=20.35µs  p(95)=23.45µs  p(99.9)=3.42ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=795.14ms min=5.05ms  med=709.6ms  max=3.96s   p(90)=1.57s    p(95)=1.9s     p(99.9)=3.17s 
     http_reqs......................: 18237   273.907808/s
     iteration_duration.............: avg=841.49ms min=29.84ms med=777.68ms max=3.97s   p(90)=1.59s    p(95)=1.91s    p(99.9)=3.2s  
     iterations.....................: 17237   258.888463/s
     success_rate...................: 100.00% ✓ 17237      ✗ 0    
     vus............................: 86      min=0        max=500
     vus_max........................: 500     min=500      max=500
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

     checks.........................: 100.00% ✓ 46875      ✗ 0    
     data_received..................: 1.5 GB  21 MB/s
     data_sent......................: 20 MB   292 kB/s
     http_req_blocked...............: avg=14.26µs  min=1.23µs  med=3.49µs   max=11.09ms  p(90)=5.22µs   p(95)=6.78µs   p(99.9)=2.09ms  
     http_req_connecting............: avg=9.07µs   min=0s      med=0s       max=11.01ms  p(90)=0s       p(95)=0s       p(99.9)=1.98ms  
     http_req_duration..............: avg=872.49ms min=7.48ms  med=800.75ms max=2.84s    p(90)=1.77s    p(95)=1.91s    p(99.9)=2.47s   
       { expected_response:true }...: avg=872.49ms min=7.48ms  med=800.75ms max=2.84s    p(90)=1.77s    p(95)=1.91s    p(99.9)=2.47s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 16625
     http_req_receiving.............: avg=93.9µs   min=34.14µs med=86.95µs  max=8.87ms   p(90)=125.26µs p(95)=141.29µs p(99.9)=853.56µs
     http_req_sending...............: avg=42.87µs  min=5.77µs  med=17.15µs  max=215.77ms p(90)=22.17µs  p(95)=25.71µs  p(99.9)=2.43ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=872.35ms min=7.38ms  med=800.57ms max=2.84s    p(90)=1.77s    p(95)=1.91s    p(99.9)=2.47s   
     http_reqs......................: 16625   243.14352/s
     iteration_duration.............: avg=928.33ms min=49.34ms med=873.24ms max=2.84s    p(90)=1.78s    p(95)=1.92s    p(99.9)=2.48s   
     iterations.....................: 15625   228.518346/s
     success_rate...................: 100.00% ✓ 15625      ✗ 0    
     vus............................: 74      min=0        max=498
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

