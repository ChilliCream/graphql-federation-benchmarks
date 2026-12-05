## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-aot-11 | 16.8.0 | 5,165 | 5,176 | 5,160 | 0.1% | 98 MB | 19.5 KB |  |
| nitro-router | 16.8.0-rc.1 | 5,144 | 5,153 | 5,102 | 0.4% | 142 MB | 28.2 KB |  |
| fusion-fed-net-11 | 16.8.0 | 5,109 | 5,153 | 5,023 | 1.2% | 360 MB | 72.2 KB |  |
| fusion-fed-aot-11 | 16.8.0 | 5,034 | 5,057 | 5,006 | 0.4% | 102 MB | 20.8 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 5,015 | 5,113 | 4,989 | 1.3% | 130 MB | 26.5 KB |  |
| fusion-net-11 | 16.8.0 | 4,962 | 4,985 | 4,944 | 0.3% | 358 MB | 73.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,769 | 4,772 | 4,657 | 1.0% | 2,295 MB | 492.9 KB |  |
| hive-router-nightly | v0.3.26-nightly.839faefe | 4,747 | 4,782 | 4,736 | 0.4% | 168 MB | 36.3 KB |  |
| hive-router | v0.3.21 | 4,529 | 4,560 | 4,525 | 0.4% | 167 MB | 37.7 KB |  |
| caliban | 3.2.1 | 1,583 | 1,585 | 1,582 | 0.1% | 11,005 MB | 7,119.1 KB |  |
| cosmo | 0.378.1 | 1,371 | 1,373 | 1,369 | 0.1% | 595 MB | 444.3 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 566 | 568 | 559 | 0.6% | 3,026 MB | 5,474.6 KB |  |
| hive-gateway | 2.15.10 | 274 | 275 | 273 | 0.3% | 3,739 MB | 13,974.8 KB |  |
| apollo-gateway | 2.14.4 | 242 | 242 | 241 | 0.2% | 2,452 MB | 10,375.0 KB |  |
| apollo-router | v2.19.1 | — | — | — | — | — | — | non-compatible response (2119 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.0-nightly.5042ca49 | — | — | — | — | — | — | non-compatible response (2557 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (305184 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 938553      ✗ 0     
     data_received..................: 28 GB   452 MB/s
     data_sent......................: 377 MB  6.2 MB/s
     http_req_blocked...............: avg=70.6µs   min=761ns    med=2.08µs  max=154.43ms p(90)=3.54µs   p(95)=4.52µs   p(99.9)=26.65ms 
     http_req_connecting............: avg=67.7µs   min=0s       med=0s      max=154.39ms p(90)=0s       p(95)=0s       p(99.9)=26.37ms 
     http_req_duration..............: avg=42.56ms  min=585.22µs med=36.39ms max=248.74ms p(90)=87.31ms  p(95)=107.97ms p(99.9)=163.14ms
       { expected_response:true }...: avg=42.56ms  min=585.22µs med=36.39ms max=248.74ms p(90)=87.31ms  p(95)=107.97ms p(99.9)=163.14ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 313851
     http_req_receiving.............: avg=357.96µs min=24.45µs  med=50.64µs max=157.86ms p(90)=190.46µs p(95)=322.52µs p(99.9)=46.7ms  
     http_req_sending...............: avg=166.72µs min=3.96µs   med=8.44µs  max=101.84ms p(90)=15.27µs  p(95)=103.78µs p(99.9)=30.22ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.03ms  min=550.11µs med=35.96ms max=248.67ms p(90)=86.03ms  p(95)=106.55ms p(99.9)=159.57ms
     http_reqs......................: 313851  5165.480452/s
     iteration_duration.............: avg=45.52ms  min=864.83µs med=37.75ms max=370.31ms p(90)=96.35ms  p(95)=118.69ms p(99.9)=199ms   
     iterations.....................: 312851  5149.022067/s
     success_rate...................: 100.00% ✓ 312851      ✗ 0     
     vus............................: 91      min=50        max=498 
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

     checks.........................: 100.00% ✓ 934938      ✗ 0     
     data_received..................: 27 GB   450 MB/s
     data_sent......................: 376 MB  6.2 MB/s
     http_req_blocked...............: avg=71.04µs  min=741ns    med=2.05µs  max=152.31ms p(90)=3.52µs   p(95)=4.53µs   p(99.9)=27.61ms 
     http_req_connecting............: avg=68.08µs  min=0s       med=0s      max=152.25ms p(90)=0s       p(95)=0s       p(99.9)=27.52ms 
     http_req_duration..............: avg=43.19ms  min=586.3µs  med=36.92ms max=275.23ms p(90)=88.63ms  p(95)=110.53ms p(99.9)=167.14ms
       { expected_response:true }...: avg=43.19ms  min=586.3µs  med=36.92ms max=275.23ms p(90)=88.63ms  p(95)=110.53ms p(99.9)=167.14ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 312646
     http_req_receiving.............: avg=350.65µs min=23.89µs  med=50.84µs max=199.44ms p(90)=184.63µs p(95)=322.91µs p(99.9)=45.13ms 
     http_req_sending...............: avg=166.29µs min=3.76µs   med=8.46µs  max=215.41ms p(90)=15.21µs  p(95)=103.93µs p(99.9)=29.72ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.67ms  min=545.44µs med=36.53ms max=253.64ms p(90)=87.35ms  p(95)=108.99ms p(99.9)=163.15ms
     http_reqs......................: 312646  5144.307317/s
     iteration_duration.............: avg=45.7ms   min=928.88µs med=38.06ms max=328.17ms p(90)=95.97ms  p(95)=119.72ms p(99.9)=200.17ms
     iterations.....................: 311646  5127.853221/s
     success_rate...................: 100.00% ✓ 311646      ✗ 0     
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

     checks.........................: 100.00% ✓ 928344      ✗ 0     
     data_received..................: 27 GB   447 MB/s
     data_sent......................: 373 MB  6.1 MB/s
     http_req_blocked...............: avg=82.12µs  min=781ns    med=2.2µs   max=148.99ms p(90)=3.63µs   p(95)=4.62µs   p(99.9)=35.64ms 
     http_req_connecting............: avg=78.68µs  min=0s       med=0s      max=148.92ms p(90)=0s       p(95)=0s       p(99.9)=35.48ms 
     http_req_duration..............: avg=43.33ms  min=562.08µs med=37.14ms max=255.47ms p(90)=89.68ms  p(95)=110.63ms p(99.9)=167.43ms
       { expected_response:true }...: avg=43.33ms  min=562.08µs med=37.14ms max=255.47ms p(90)=89.68ms  p(95)=110.63ms p(99.9)=167.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 310448
     http_req_receiving.............: avg=403.66µs min=23.46µs  med=52.67µs max=144.36ms p(90)=190.81µs p(95)=328.23µs p(99.9)=57.54ms 
     http_req_sending...............: avg=172.81µs min=4.04µs   med=8.59µs  max=112.33ms p(90)=15.18µs  p(95)=104.64µs p(99.9)=31.33ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.75ms  min=528.1µs  med=36.73ms max=255.37ms p(90)=88.22ms  p(95)=108.98ms p(99.9)=162.25ms
     http_reqs......................: 310448  5109.48785/s
     iteration_duration.............: avg=46.02ms  min=934.6µs  med=38.27ms max=352.48ms p(90)=97.67ms  p(95)=120.34ms p(99.9)=204.68ms
     iterations.....................: 309448  5093.029416/s
     success_rate...................: 100.00% ✓ 309448      ✗ 0     
     vus............................: 90      min=50        max=497 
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

     checks.........................: 100.00% ✓ 914985      ✗ 0     
     data_received..................: 27 GB   441 MB/s
     data_sent......................: 368 MB  6.0 MB/s
     http_req_blocked...............: avg=76.55µs  min=801ns    med=2.46µs  max=164.16ms p(90)=3.83µs   p(95)=4.88µs   p(99.9)=31.99ms 
     http_req_connecting............: avg=72.51µs  min=0s       med=0s      max=164.03ms p(90)=0s       p(95)=0s       p(99.9)=31.55ms 
     http_req_duration..............: avg=43.83ms  min=595.41µs med=37.25ms max=295.73ms p(90)=90.3ms   p(95)=112.42ms p(99.9)=172.04ms
       { expected_response:true }...: avg=43.83ms  min=595.41µs med=37.25ms max=295.73ms p(90)=90.3ms   p(95)=112.42ms p(99.9)=172.04ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 305995
     http_req_receiving.............: avg=404.71µs min=25.22µs  med=52.49µs max=165.33ms p(90)=200.27µs p(95)=337.73µs p(99.9)=52.57ms 
     http_req_sending...............: avg=177.47µs min=3.84µs   med=8.96µs  max=246.45ms p(90)=15.91µs  p(95)=110.24µs p(99.9)=32.26ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.25ms  min=562.55µs med=36.86ms max=274.49ms p(90)=89.11ms  p(95)=110.93ms p(99.9)=163.3ms 
     http_reqs......................: 305995  5034.472342/s
     iteration_duration.............: avg=46.69ms  min=959.27µs med=38.52ms max=339.58ms p(90)=98.92ms  p(95)=123.36ms p(99.9)=204.26ms
     iterations.....................: 304995  5018.019549/s
     success_rate...................: 100.00% ✓ 304995      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 911253      ✗ 0     
     data_received..................: 27 GB   439 MB/s
     data_sent......................: 366 MB  6.0 MB/s
     http_req_blocked...............: avg=87.89µs  min=822ns    med=2.51µs  max=210.19ms p(90)=3.91µs   p(95)=4.98µs   p(99.9)=32.62ms 
     http_req_connecting............: avg=83.88µs  min=0s       med=0s      max=210.07ms p(90)=0s       p(95)=0s       p(99.9)=32.29ms 
     http_req_duration..............: avg=43.94ms  min=598.85µs med=37.63ms max=243.03ms p(90)=90.1ms   p(95)=111.81ms p(99.9)=169.55ms
       { expected_response:true }...: avg=43.94ms  min=598.85µs med=37.63ms max=243.03ms p(90)=90.1ms   p(95)=111.81ms p(99.9)=169.55ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 304751
     http_req_receiving.............: avg=379.57µs min=26.09µs  med=53.03µs max=149.99ms p(90)=196.47µs p(95)=338.59µs p(99.9)=50.12ms 
     http_req_sending...............: avg=170.48µs min=3.8µs    med=8.91µs  max=144.68ms p(90)=15.94µs  p(95)=109.66µs p(99.9)=29.47ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.39ms  min=560.8µs  med=37.18ms max=242.96ms p(90)=88.95ms  p(95)=110.24ms p(99.9)=166.13ms
     http_reqs......................: 304751  5015.185929/s
     iteration_duration.............: avg=46.88ms  min=941.01µs med=38.98ms max=355.24ms p(90)=98.52ms  p(95)=122.73ms p(99.9)=204.44ms
     iterations.....................: 303751  4998.729261/s
     success_rate...................: 100.00% ✓ 303751      ✗ 0     
     vus............................: 91      min=50        max=499 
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

     checks.........................: 100.00% ✓ 901860      ✗ 0     
     data_received..................: 26 GB   434 MB/s
     data_sent......................: 362 MB  6.0 MB/s
     http_req_blocked...............: avg=80.47µs  min=891ns    med=2.6µs   max=171.98ms p(90)=4.02µs  p(95)=5.16µs   p(99.9)=33.34ms 
     http_req_connecting............: avg=74.86µs  min=0s       med=0s      max=160.47ms p(90)=0s      p(95)=0s       p(99.9)=32.02ms 
     http_req_duration..............: avg=44.51ms  min=578.36µs med=38.35ms max=278.64ms p(90)=90.48ms p(95)=112.7ms  p(99.9)=167.58ms
       { expected_response:true }...: avg=44.51ms  min=578.36µs med=38.35ms max=278.64ms p(90)=90.48ms p(95)=112.7ms  p(99.9)=167.58ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 301620
     http_req_receiving.............: avg=441.49µs min=23.87µs  med=54.02µs max=157.34ms p(90)=203.9µs p(95)=343.58µs p(99.9)=56.47ms 
     http_req_sending...............: avg=178.15µs min=3.95µs   med=9.12µs  max=178.66ms p(90)=16.35µs p(95)=110.52µs p(99.9)=32.66ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.89ms  min=539.28µs med=37.88ms max=278.36ms p(90)=88.99ms p(95)=110.89ms p(99.9)=161.2ms 
     http_reqs......................: 301620  4962.987942/s
     iteration_duration.............: avg=47.37ms  min=858.46µs med=39.6ms  max=327.97ms p(90)=98.66ms p(95)=123.29ms p(99.9)=205.57ms
     iterations.....................: 300620  4946.533502/s
     success_rate...................: 100.00% ✓ 300620      ✗ 0     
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

     checks.........................: 100.00% ✓ 866988      ✗ 0     
     data_received..................: 25 GB   417 MB/s
     data_sent......................: 348 MB  5.7 MB/s
     http_req_blocked...............: avg=55.92µs  min=801ns    med=2.01µs  max=118.89ms p(90)=3.58µs   p(95)=4.62µs   p(99.9)=19.1ms  
     http_req_connecting............: avg=53.03µs  min=0s       med=0s      max=118.73ms p(90)=0s       p(95)=0s       p(99.9)=18.81ms 
     http_req_duration..............: avg=47.45ms  min=615.01µs med=39.19ms max=283.47ms p(90)=101.57ms p(95)=127.6ms  p(99.9)=192.76ms
       { expected_response:true }...: avg=47.45ms  min=615.01µs med=39.19ms max=283.47ms p(90)=101.57ms p(95)=127.6ms  p(99.9)=192.76ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 289996
     http_req_receiving.............: avg=317.87µs min=23.89µs  med=50.28µs max=222.83ms p(90)=206.42µs p(95)=371.84µs p(99.9)=45.18ms 
     http_req_sending...............: avg=138.45µs min=4µs      med=8.5µs   max=91.63ms  p(90)=16.11µs  p(95)=116.98µs p(99.9)=25.8ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.99ms  min=569.91µs med=38.86ms max=264.44ms p(90)=100.67ms p(95)=126.45ms p(99.9)=189.72ms
     http_reqs......................: 289996  4769.466955/s
     iteration_duration.............: avg=49.29ms  min=1.11ms   med=40.3ms  max=358.66ms p(90)=105.54ms p(95)=132.51ms p(99.9)=211.76ms
     iterations.....................: 288996  4753.02029/s
     success_rate...................: 100.00% ✓ 288996      ✗ 0     
     vus............................: 94      min=50        max=500 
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

     checks.........................: 100.00% ✓ 864363      ✗ 0     
     data_received..................: 25 GB   415 MB/s
     data_sent......................: 347 MB  5.7 MB/s
     http_req_blocked...............: avg=65.68µs  min=832ns    med=2.15µs  max=130.11ms p(90)=3.82µs   p(95)=5.02µs   p(99.9)=23.84ms 
     http_req_connecting............: avg=62.38µs  min=0s       med=0s      max=124.26ms p(90)=0s       p(95)=0s       p(99.9)=23.36ms 
     http_req_duration..............: avg=47.28ms  min=698.43µs med=40ms    max=307.93ms p(90)=98.89ms  p(95)=122.48ms p(99.9)=180.79ms
       { expected_response:true }...: avg=47.28ms  min=698.43µs med=40ms    max=307.93ms p(90)=98.89ms  p(95)=122.48ms p(99.9)=180.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 289121
     http_req_receiving.............: avg=342.02µs min=24.84µs  med=53.76µs max=128.19ms p(90)=202.62µs p(95)=357.29µs p(99.9)=46.84ms 
     http_req_sending...............: avg=150.59µs min=4.15µs   med=8.94µs  max=186.09ms p(90)=17.1µs   p(95)=113.89µs p(99.9)=26.69ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.79ms  min=656.96µs med=39.66ms max=307.79ms p(90)=97.73ms  p(95)=121.31ms p(99.9)=175.73ms
     http_reqs......................: 289121  4747.768665/s
     iteration_duration.............: avg=49.43ms  min=1.15ms   med=41ms    max=340.65ms p(90)=104.06ms p(95)=130.15ms p(99.9)=211.88ms
     iterations.....................: 288121  4731.347275/s
     success_rate...................: 100.00% ✓ 288121      ✗ 0     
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

     checks.........................: 100.00% ✓ 824193      ✗ 0     
     data_received..................: 24 GB   396 MB/s
     data_sent......................: 331 MB  5.4 MB/s
     http_req_blocked...............: avg=67.27µs  min=961ns    med=2.63µs  max=195.18ms p(90)=4.26µs   p(95)=5.51µs   p(99.9)=24.41ms 
     http_req_connecting............: avg=62.81µs  min=0s       med=0s      max=194.99ms p(90)=0s       p(95)=0s       p(99.9)=24.09ms 
     http_req_duration..............: avg=50.24ms  min=695.31µs med=42.33ms max=310.09ms p(90)=105.92ms p(95)=133.24ms p(99.9)=188.26ms
       { expected_response:true }...: avg=50.24ms  min=695.31µs med=42.33ms max=310.09ms p(90)=105.92ms p(95)=133.24ms p(99.9)=188.26ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 275731
     http_req_receiving.............: avg=333.76µs min=27.07µs  med=55.32µs max=181.91ms p(90)=217.53µs p(95)=389.51µs p(99.9)=43.29ms 
     http_req_sending...............: avg=147.41µs min=4.03µs   med=9µs     max=208.89ms p(90)=16.98µs  p(95)=125.87µs p(99.9)=25.53ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=49.76ms  min=653.44µs med=42.02ms max=309.71ms p(90)=104.71ms p(95)=132.13ms p(99.9)=183.91ms
     http_reqs......................: 275731  4529.008865/s
     iteration_duration.............: avg=51.85ms  min=1.19ms   med=43.22ms max=335.38ms p(90)=109.16ms p(95)=138.73ms p(99.9)=219.27ms
     iterations.....................: 274731  4512.583403/s
     success_rate...................: 100.00% ✓ 274731      ✗ 0     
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

     checks.........................: 100.00% ✓ 291117      ✗ 0    
     data_received..................: 8.6 GB  138 MB/s
     data_sent......................: 118 MB  1.9 MB/s
     http_req_blocked...............: avg=5.15µs   min=861ns   med=2.29µs   max=14.79ms  p(90)=3.89µs   p(95)=4.76µs   p(99.9)=379.31µs
     http_req_connecting............: avg=2.21µs   min=0s      med=0s       max=14.74ms  p(90)=0s       p(95)=0s       p(99.9)=337.94µs
     http_req_duration..............: avg=145.4ms  min=1.62ms  med=117.98ms max=1.01s    p(90)=307.43ms p(95)=375.09ms p(99.9)=721ms   
       { expected_response:true }...: avg=145.4ms  min=1.62ms  med=117.98ms max=1.01s    p(90)=307.43ms p(95)=375.09ms p(99.9)=721ms   
     http_req_failed................: 0.00%   ✓ 0           ✗ 98039
     http_req_receiving.............: avg=69.76µs  min=26.25µs med=53.99µs  max=34.2ms   p(90)=86.71µs  p(95)=102.76µs p(99.9)=1.9ms   
     http_req_sending...............: avg=31.38µs  min=4.67µs  med=9.87µs   max=142.87ms p(90)=14.72µs  p(95)=18.27µs  p(99.9)=3.59ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=145.3ms  min=1.57ms  med=117.89ms max=1.01s    p(90)=307.34ms p(95)=374.99ms p(99.9)=720.95ms
     http_reqs......................: 98039   1583.054546/s
     iteration_duration.............: avg=147.13ms min=5.6ms   med=119.71ms max=1.01s    p(90)=308.79ms p(95)=376.22ms p(99.9)=721.59ms
     iterations.....................: 97039   1566.907354/s
     success_rate...................: 100.00% ✓ 97039       ✗ 0    
     vus............................: 53      min=0         max=499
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

     checks.........................: 100.00% ✓ 252996      ✗ 0    
     data_received..................: 7.5 GB  120 MB/s
     data_sent......................: 103 MB  1.6 MB/s
     http_req_blocked...............: avg=5.38µs   min=1.05µs  med=2.66µs   max=19.17ms  p(90)=4.31µs   p(95)=5.3µs    p(99.9)=287.43µs
     http_req_connecting............: avg=2.11µs   min=0s      med=0s       max=19.07ms  p(90)=0s       p(95)=0s       p(99.9)=216.62µs
     http_req_duration..............: avg=167.13ms min=1.83ms  med=167.06ms max=454.08ms p(90)=316.2ms  p(95)=338.99ms p(99.9)=402.36ms
       { expected_response:true }...: avg=167.13ms min=1.83ms  med=167.06ms max=454.08ms p(90)=316.2ms  p(95)=338.99ms p(99.9)=402.36ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 85332
     http_req_receiving.............: avg=76.58µs  min=26.21µs med=62.52µs  max=40.45ms  p(90)=98.55µs  p(95)=114.22µs p(99.9)=1.32ms  
     http_req_sending...............: avg=34.22µs  min=4.51µs  med=10.99µs  max=212.68ms p(90)=17.25µs  p(95)=21.09µs  p(99.9)=3.26ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=167.02ms min=1.78ms  med=166.93ms max=454.02ms p(90)=316.1ms  p(95)=338.89ms p(99.9)=402.26ms
     http_reqs......................: 85332   1371.892718/s
     iteration_duration.............: avg=169.35ms min=4.45ms  med=169.65ms max=454.25ms p(90)=316.94ms p(95)=339.56ms p(99.9)=402.67ms
     iterations.....................: 84332   1355.815599/s
     success_rate...................: 100.00% ✓ 84332       ✗ 0    
     vus............................: 68      min=0         max=496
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

     checks.........................: 100.00% ✓ 105543     ✗ 0    
     data_received..................: 3.2 GB  50 MB/s
     data_sent......................: 43 MB   680 kB/s
     http_req_blocked...............: avg=7.37µs   min=1.02µs  med=2.31µs   max=6.51ms   p(90)=3.91µs   p(95)=4.82µs   p(99.9)=1.27ms
     http_req_connecting............: avg=4.13µs   min=0s      med=0s       max=6.44ms   p(90)=0s       p(95)=0s       p(99.9)=1.21ms
     http_req_duration..............: avg=396.52ms min=3.17ms  med=363.31ms max=1.7s     p(90)=789.62ms p(95)=859.97ms p(99.9)=1.26s 
       { expected_response:true }...: avg=396.52ms min=3.17ms  med=363.31ms max=1.7s     p(90)=789.62ms p(95)=859.97ms p(99.9)=1.26s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 36181
     http_req_receiving.............: avg=81.38µs  min=28.65µs med=62.61µs  max=159.5ms  p(90)=99.07µs  p(95)=113.59µs p(99.9)=1.1ms 
     http_req_sending...............: avg=25.78µs  min=5.02µs  med=11.6µs   max=112.94ms p(90)=17.73µs  p(95)=20.01µs  p(99.9)=2.16ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=396.42ms min=3.12ms  med=363.22ms max=1.7s     p(90)=789.52ms p(95)=859.86ms p(99.9)=1.26s 
     http_reqs......................: 36181   566.684922/s
     iteration_duration.............: avg=408ms    min=15.64ms med=377.93ms max=1.7s     p(90)=792.68ms p(95)=862.39ms p(99.9)=1.27s 
     iterations.....................: 35181   551.022422/s
     success_rate...................: 100.00% ✓ 35181      ✗ 0    
     vus............................: 2       min=0        max=500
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

     checks.........................: 100.00% ✓ 52170      ✗ 0    
     data_received..................: 1.6 GB  24 MB/s
     data_sent......................: 22 MB   330 kB/s
     http_req_blocked...............: avg=11.49µs  min=1.19µs  med=3.55µs   max=15.44ms  p(90)=5.33µs   p(95)=6.9µs    p(99.9)=1.01ms  
     http_req_connecting............: avg=6.42µs   min=0s      med=0s       max=15.38ms  p(90)=0s       p(95)=0s       p(99.9)=993.85µs
     http_req_duration..............: avg=788.94ms min=5.12ms  med=697.2ms  max=3.72s    p(90)=1.62s    p(95)=1.84s    p(99.9)=3.08s   
       { expected_response:true }...: avg=788.94ms min=5.12ms  med=697.2ms  max=3.72s    p(90)=1.62s    p(95)=1.84s    p(99.9)=3.08s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 18390
     http_req_receiving.............: avg=94.87µs  min=32.65µs med=88.27µs  max=6.07ms   p(90)=125.75µs p(95)=141.29µs p(99.9)=1.13ms  
     http_req_sending...............: avg=51.09µs  min=5.64µs  med=17.02µs  max=128.69ms p(90)=22.27µs  p(95)=25.39µs  p(99.9)=5.8ms   
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=788.8ms  min=5.04ms  med=697.12ms max=3.72s    p(90)=1.62s    p(95)=1.84s    p(99.9)=3.08s   
     http_reqs......................: 18390   274.926534/s
     iteration_duration.............: avg=834.4ms  min=29.09ms med=750.78ms max=3.73s    p(90)=1.64s    p(95)=1.85s    p(99.9)=3.1s    
     iterations.....................: 17390   259.97675/s
     success_rate...................: 100.00% ✓ 17390      ✗ 0    
     vus............................: 10      min=0        max=500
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

     checks.........................: 100.00% ✓ 46725      ✗ 0    
     data_received..................: 1.5 GB  21 MB/s
     data_sent......................: 20 MB   291 kB/s
     http_req_blocked...............: avg=10.82µs  min=1.07µs  med=3.15µs   max=10.6ms  p(90)=4.81µs   p(95)=6.45µs   p(99.9)=942.69µs
     http_req_connecting............: avg=5.99µs   min=0s      med=0s       max=10.54ms p(90)=0s       p(95)=0s       p(99.9)=899.35µs
     http_req_duration..............: avg=875.86ms min=7.5ms   med=805.14ms max=2.92s   p(90)=1.78s    p(95)=1.92s    p(99.9)=2.53s   
       { expected_response:true }...: avg=875.86ms min=7.5ms   med=805.14ms max=2.92s   p(90)=1.78s    p(95)=1.92s    p(99.9)=2.53s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 16575
     http_req_receiving.............: avg=88.58µs  min=32.58µs med=83.17µs  max=1.72ms  p(90)=120.33µs p(95)=134.11µs p(99.9)=840.89µs
     http_req_sending...............: avg=26.88µs  min=5.18µs  med=15.81µs  max=36.17ms p(90)=20.74µs  p(95)=24.22µs  p(99.9)=2.88ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=875.74ms min=7.39ms  med=805.01ms max=2.92s   p(90)=1.78s    p(95)=1.92s    p(99.9)=2.53s   
     http_reqs......................: 16575   242.492883/s
     iteration_duration.............: avg=932.03ms min=63.72ms med=874.68ms max=2.93s   p(90)=1.8s     p(95)=1.92s    p(99.9)=2.55s   
     iterations.....................: 15575   227.862845/s
     success_rate...................: 100.00% ✓ 15575      ✗ 0    
     vus............................: 74      min=0        max=497
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

