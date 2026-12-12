## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-aot-11 | 16.8.2 | 5,186 | 5,193 | 5,176 | 0.1% | 100 MB | 19.7 KB |  |
| fusion-net-11 | 16.8.2 | 5,158 | 5,171 | 5,143 | 0.2% | 369 MB | 73.3 KB |  |
| fusion-fed-net-11 | 16.8.2 | 5,113 | 5,126 | 5,108 | 0.2% | 354 MB | 71.0 KB |  |
| nitro-router-fed | 16.8.2 | 5,107 | 5,125 | 5,025 | 0.8% | 128 MB | 25.6 KB |  |
| nitro-router | 16.8.2 | 5,013 | 5,131 | 4,999 | 1.2% | 127 MB | 25.9 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 5,000 | 5,081 | 4,982 | 0.8% | 99 MB | 20.3 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,729 | 4,733 | 4,714 | 0.2% | 2,301 MB | 498.3 KB |  |
| hive-router-nightly | v0.3.27-nightly.4301bc25 | 4,648 | 4,751 | 4,624 | 1.1% | 122 MB | 26.8 KB |  |
| hive-router | v0.3.27 | 4,612 | 4,738 | 4,601 | 1.2% | 121 MB | 26.9 KB |  |
| caliban | 3.2.1 | 1,657 | 1,660 | 1,652 | 0.2% | 11,037 MB | 6,820.5 KB |  |
| cosmo | 0.382.0 | 1,390 | 1,392 | 1,389 | 0.1% | 707 MB | 520.9 KB |  |
| hive-gateway-router-runtime | 3.0.1 | 557 | 558 | 547 | 0.8% | 2,788 MB | 5,126.3 KB |  |
| hive-gateway | 3.0.1 | 292 | 295 | 290 | 0.7% | 3,244 MB | 11,375.3 KB |  |
| apollo-gateway | 2.14.5 | 246 | 246 | 245 | 0.2% | 2,382 MB | 9,916.1 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (1359 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.9c62c75d | — | — | — | — | — | — | non-compatible response (3704 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (256895 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 942129      ✗ 0     
     data_received..................: 28 GB   454 MB/s
     data_sent......................: 379 MB  6.2 MB/s
     http_req_blocked...............: avg=71.7µs   min=781ns    med=2.01µs  max=168.61ms p(90)=3.39µs   p(95)=4.37µs   p(99.9)=28.1ms  
     http_req_connecting............: avg=68.47µs  min=0s       med=0s      max=168.54ms p(90)=0s       p(95)=0s       p(99.9)=27.39ms 
     http_req_duration..............: avg=43.01ms  min=573.1µs  med=36.58ms max=294.75ms p(90)=89.31ms  p(95)=109.76ms p(99.9)=164.9ms 
       { expected_response:true }...: avg=43.01ms  min=573.1µs  med=36.58ms max=294.75ms p(90)=89.31ms  p(95)=109.76ms p(99.9)=164.9ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 315043
     http_req_receiving.............: avg=367.52µs min=21.58µs  med=51.06µs max=133.33ms p(90)=182.13µs p(95)=320.55µs p(99.9)=49.78ms 
     http_req_sending...............: avg=162.81µs min=3.95µs   med=8.32µs  max=148.08ms p(90)=15.12µs  p(95)=103.23µs p(99.9)=29.73ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.48ms  min=538.88µs med=36.19ms max=294.07ms p(90)=88.06ms  p(95)=108.31ms p(99.9)=159.45ms
     http_reqs......................: 315043  5186.026377/s
     iteration_duration.............: avg=45.35ms  min=916.01µs med=37.61ms max=359.94ms p(90)=95.89ms  p(95)=118.09ms p(99.9)=189.67ms
     iterations.....................: 314043  5169.565048/s
     success_rate...................: 100.00% ✓ 314043      ✗ 0     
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

     checks.........................: 100.00% ✓ 936963      ✗ 0     
     data_received..................: 27 GB   451 MB/s
     data_sent......................: 376 MB  6.2 MB/s
     http_req_blocked...............: avg=71.85µs  min=812ns    med=2.08µs  max=154.41ms p(90)=3.49µs   p(95)=4.47µs   p(99.9)=27.28ms 
     http_req_connecting............: avg=68.46µs  min=0s       med=0s      max=154.32ms p(90)=0s       p(95)=0s       p(99.9)=26.37ms 
     http_req_duration..............: avg=42.6ms   min=576.49µs med=36.34ms max=323.26ms p(90)=87.56ms  p(95)=108.52ms p(99.9)=165.98ms
       { expected_response:true }...: avg=42.6ms   min=576.49µs med=36.34ms max=323.26ms p(90)=87.56ms  p(95)=108.52ms p(99.9)=165.98ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 313321
     http_req_receiving.............: avg=391.7µs  min=24.94µs  med=51.75µs max=213.25ms p(90)=188.85µs p(95)=322.32µs p(99.9)=49.16ms 
     http_req_sending...............: avg=167.86µs min=3.93µs   med=8.49µs  max=177.27ms p(90)=15.38µs  p(95)=103.66µs p(99.9)=30.67ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.04ms  min=529.2µs  med=35.94ms max=239.77ms p(90)=86.36ms  p(95)=107.01ms p(99.9)=158.96ms
     http_reqs......................: 313321  5158.233459/s
     iteration_duration.............: avg=45.6ms   min=884.86µs med=37.72ms max=333.02ms p(90)=95.75ms  p(95)=118.69ms p(99.9)=201.76ms
     iterations.....................: 312321  5141.770364/s
     success_rate...................: 100.00% ✓ 312321      ✗ 0     
     vus............................: 91      min=50        max=496 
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

     checks.........................: 100.00% ✓ 928977      ✗ 0     
     data_received..................: 27 GB   448 MB/s
     data_sent......................: 373 MB  6.1 MB/s
     http_req_blocked...............: avg=75.71µs  min=802ns    med=2.1µs   max=148.16ms p(90)=3.54µs   p(95)=4.54µs   p(99.9)=30.72ms 
     http_req_connecting............: avg=72.18µs  min=0s       med=0s      max=148.05ms p(90)=0s       p(95)=0s       p(99.9)=30.61ms 
     http_req_duration..............: avg=43.2ms   min=575.73µs med=37.18ms max=275.49ms p(90)=88.25ms  p(95)=108.55ms p(99.9)=163.08ms
       { expected_response:true }...: avg=43.2ms   min=575.73µs med=37.18ms max=275.49ms p(90)=88.25ms  p(95)=108.55ms p(99.9)=163.08ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 310659
     http_req_receiving.............: avg=380.05µs min=24.46µs  med=52.67µs max=145.2ms  p(90)=185.36µs p(95)=321.77µs p(99.9)=50.76ms 
     http_req_sending...............: avg=173.23µs min=4µs      med=8.55µs  max=147.24ms p(90)=15.38µs  p(95)=103.15µs p(99.9)=30.12ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.65ms  min=535.78µs med=36.77ms max=274.9ms  p(90)=86.86ms  p(95)=107.09ms p(99.9)=158.41ms
     http_reqs......................: 310659  5113.863792/s
     iteration_duration.............: avg=45.99ms  min=901.71µs med=38.46ms max=309.53ms p(90)=96.17ms  p(95)=118.37ms p(99.9)=196.62ms
     iterations.....................: 309659  5097.402451/s
     success_rate...................: 100.00% ✓ 309659      ✗ 0     
     vus............................: 91      min=50        max=498 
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

     checks.........................: 100.00% ✓ 928251      ✗ 0     
     data_received..................: 27 GB   447 MB/s
     data_sent......................: 373 MB  6.1 MB/s
     http_req_blocked...............: avg=74.9µs   min=812ns    med=2.12µs  max=150.94ms p(90)=3.55µs   p(95)=4.58µs   p(99.9)=31.14ms 
     http_req_connecting............: avg=71.29µs  min=0s       med=0s      max=150.87ms p(90)=0s       p(95)=0s       p(99.9)=30.08ms 
     http_req_duration..............: avg=43.15ms  min=586.02µs med=36.88ms max=290.01ms p(90)=88.52ms  p(95)=110.22ms p(99.9)=169.91ms
       { expected_response:true }...: avg=43.15ms  min=586.02µs med=36.88ms max=290.01ms p(90)=88.52ms  p(95)=110.22ms p(99.9)=169.91ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 310417
     http_req_receiving.............: avg=408.34µs min=25.77µs  med=51.99µs max=168.46ms p(90)=185.26µs p(95)=327.32µs p(99.9)=56.47ms 
     http_req_sending...............: avg=174.1µs  min=3.99µs   med=8.69µs  max=207.53ms p(90)=15.87µs  p(95)=104.94µs p(99.9)=31.97ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.57ms  min=547.33µs med=36.46ms max=234.84ms p(90)=87.21ms  p(95)=108.69ms p(99.9)=161.55ms
     http_reqs......................: 310417  5107.675429/s
     iteration_duration.............: avg=46.03ms  min=946.65µs med=38.28ms max=360.14ms p(90)=97.12ms  p(95)=120.44ms p(99.9)=202.34ms
     iterations.....................: 309417  5091.221191/s
     success_rate...................: 100.00% ✓ 309417      ✗ 0     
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

     checks.........................: 100.00% ✓ 910983      ✗ 0     
     data_received..................: 27 GB   439 MB/s
     data_sent......................: 366 MB  6.0 MB/s
     http_req_blocked...............: avg=77.94µs  min=841ns    med=2.54µs  max=154.32ms p(90)=3.95µs   p(95)=5.03µs   p(99.9)=31.24ms 
     http_req_connecting............: avg=73.54µs  min=0s       med=0s      max=154.23ms p(90)=0s       p(95)=0s       p(99.9)=30.76ms 
     http_req_duration..............: avg=44.04ms  min=597.39µs med=37.86ms max=312.79ms p(90)=89.83ms  p(95)=112.71ms p(99.9)=169.42ms
       { expected_response:true }...: avg=44.04ms  min=597.39µs med=37.86ms max=312.79ms p(90)=89.83ms  p(95)=112.71ms p(99.9)=169.42ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 304661
     http_req_receiving.............: avg=402.39µs min=25.97µs  med=52.73µs max=172.5ms  p(90)=199.71µs p(95)=338.72µs p(99.9)=54.24ms 
     http_req_sending...............: avg=175.51µs min=4.01µs   med=9.13µs  max=216.94ms p(90)=16.27µs  p(95)=110.68µs p(99.9)=31.97ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.46ms  min=554.25µs med=37.44ms max=305.07ms p(90)=88.41ms  p(95)=110.87ms p(99.9)=165.28ms
     http_reqs......................: 304661  5013.59791/s
     iteration_duration.............: avg=46.9ms   min=916.39µs med=39.09ms max=325.23ms p(90)=98.32ms  p(95)=123.26ms p(99.9)=210.09ms
     iterations.....................: 303661  4997.141593/s
     success_rate...................: 100.00% ✓ 303661      ✗ 0     
     vus............................: 92      min=50        max=499 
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

     checks.........................: 100.00% ✓ 908625      ✗ 0     
     data_received..................: 27 GB   438 MB/s
     data_sent......................: 365 MB  6.0 MB/s
     http_req_blocked...............: avg=77.25µs  min=881ns    med=2.56µs  max=151.24ms p(90)=3.93µs  p(95)=5.01µs   p(99.9)=30.87ms 
     http_req_connecting............: avg=73.49µs  min=0s       med=0s      max=151.17ms p(90)=0s      p(95)=0s       p(99.9)=30.43ms 
     http_req_duration..............: avg=44.29ms  min=595.76µs med=37.83ms max=252.97ms p(90)=91.14ms p(95)=113.23ms p(99.9)=168.65ms
       { expected_response:true }...: avg=44.29ms  min=595.76µs med=37.83ms max=252.97ms p(90)=91.14ms p(95)=113.23ms p(99.9)=168.65ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 303875
     http_req_receiving.............: avg=389.37µs min=24.6µs   med=53.34µs max=150.31ms p(90)=198.6µs p(95)=342.73µs p(99.9)=52.51ms 
     http_req_sending...............: avg=177.1µs  min=3.97µs   med=9.1µs   max=104.44ms p(90)=16.18µs p(95)=111.95µs p(99.9)=33.1ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.73ms  min=553.99µs med=37.41ms max=239.1ms  p(90)=89.75ms p(95)=111.73ms p(99.9)=163.71ms
     http_reqs......................: 303875  5000.624239/s
     iteration_duration.............: avg=47.02ms  min=948.28µs med=39.19ms max=421.53ms p(90)=98.21ms p(95)=123.01ms p(99.9)=207.28ms
     iterations.....................: 302875  4984.168051/s
     success_rate...................: 100.00% ✓ 302875      ✗ 0     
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

     checks.........................: 100.00% ✓ 859728      ✗ 0     
     data_received..................: 25 GB   413 MB/s
     data_sent......................: 346 MB  5.7 MB/s
     http_req_blocked...............: avg=80.3µs   min=822ns    med=2.64µs  max=154.64ms p(90)=4.26µs   p(95)=5.41µs   p(99.9)=33.33ms 
     http_req_connecting............: avg=76.46µs  min=0s       med=0s      max=154.58ms p(90)=0s       p(95)=0s       p(99.9)=32.84ms 
     http_req_duration..............: avg=47.14ms  min=611.6µs  med=40.12ms max=333.44ms p(90)=97.82ms  p(95)=120.84ms p(99.9)=180.45ms
       { expected_response:true }...: avg=47.14ms  min=611.6µs  med=40.12ms max=333.44ms p(90)=97.82ms  p(95)=120.84ms p(99.9)=180.45ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 287576
     http_req_receiving.............: avg=429.68µs min=25.88µs  med=55.51µs max=136.79ms p(90)=216.34µs p(95)=374.26µs p(99.9)=59.48ms 
     http_req_sending...............: avg=173.48µs min=3.94µs   med=9.57µs  max=170.94ms p(90)=17.87µs  p(95)=119.49µs p(99.9)=31.38ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.54ms  min=576.78µs med=39.72ms max=333.33ms p(90)=96.31ms  p(95)=119.12ms p(99.9)=176.62ms
     http_reqs......................: 287576  4729.659595/s
     iteration_duration.............: avg=49.69ms  min=1.03ms   med=41.15ms max=353.81ms p(90)=105.27ms p(95)=131.03ms p(99.9)=209.86ms
     iterations.....................: 286576  4713.212953/s
     success_rate...................: 100.00% ✓ 286576      ✗ 0     
     vus............................: 93      min=50        max=500 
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

     checks.........................: 100.00% ✓ 846270      ✗ 0     
     data_received..................: 25 GB   407 MB/s
     data_sent......................: 340 MB  5.6 MB/s
     http_req_blocked...............: avg=69.99µs  min=862ns    med=2.67µs  max=137.07ms p(90)=4.27µs   p(95)=5.49µs   p(99.9)=26.24ms 
     http_req_connecting............: avg=65.47µs  min=0s       med=0s      max=136.96ms p(90)=0s       p(95)=0s       p(99.9)=25.26ms 
     http_req_duration..............: avg=48.81ms  min=703.31µs med=41.02ms max=300.94ms p(90)=103.98ms p(95)=128.58ms p(99.9)=183.34ms
       { expected_response:true }...: avg=48.81ms  min=703.31µs med=41.02ms max=300.94ms p(90)=103.98ms p(95)=128.58ms p(99.9)=183.34ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 283090
     http_req_receiving.............: avg=368.77µs min=24.46µs  med=54.08µs max=119.66ms p(90)=216.35µs p(95)=383.12µs p(99.9)=53.59ms 
     http_req_sending...............: avg=156.57µs min=4.03µs   med=9.19µs  max=107.67ms p(90)=17.55µs  p(95)=122.93µs p(99.9)=28.39ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.29ms  min=660.09µs med=40.71ms max=300.58ms p(90)=102.75ms p(95)=127.13ms p(99.9)=178.52ms
     http_reqs......................: 283090  4648.877481/s
     iteration_duration.............: avg=50.49ms  min=1.24ms   med=41.81ms max=326.89ms p(90)=107.63ms p(95)=134.12ms p(99.9)=202.93ms
     iterations.....................: 282090  4632.455575/s
     success_rate...................: 100.00% ✓ 282090      ✗ 0     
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

     checks.........................: 100.00% ✓ 839595      ✗ 0     
     data_received..................: 25 GB   404 MB/s
     data_sent......................: 337 MB  5.5 MB/s
     http_req_blocked...............: avg=78.78µs  min=882ns    med=2.76µs  max=141.04ms p(90)=4.4µs    p(95)=5.67µs   p(99.9)=31.51ms 
     http_req_connecting............: avg=74.26µs  min=0s       med=0s      max=140.99ms p(90)=0s       p(95)=0s       p(99.9)=30.97ms 
     http_req_duration..............: avg=48.63ms  min=707.87µs med=41.27ms max=316.99ms p(90)=102.17ms p(95)=125.22ms p(99.9)=183.43ms
       { expected_response:true }...: avg=48.63ms  min=707.87µs med=41.27ms max=316.99ms p(90)=102.17ms p(95)=125.22ms p(99.9)=183.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 280865
     http_req_receiving.............: avg=369.28µs min=22.3µs   med=55.88µs max=147.59ms p(90)=215.98µs p(95)=376.77µs p(99.9)=51.42ms 
     http_req_sending...............: avg=175.56µs min=4.04µs   med=9.74µs  max=242.97ms p(90)=18.75µs  p(95)=122.51µs p(99.9)=31.74ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.08ms  min=661.22µs med=40.9ms  max=316.76ms p(90)=100.86ms p(95)=123.85ms p(99.9)=177.81ms
     http_reqs......................: 280865  4612.964769/s
     iteration_duration.............: avg=50.89ms  min=1.16ms   med=42.43ms max=328.11ms p(90)=107.95ms p(95)=132.56ms p(99.9)=210.53ms
     iterations.....................: 279865  4596.540634/s
     success_rate...................: 100.00% ✓ 279865      ✗ 0     
     vus............................: 52      min=0         max=500 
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

     checks.........................: 100.00% ✓ 304743      ✗ 0     
     data_received..................: 9.0 GB  145 MB/s
     data_sent......................: 123 MB  2.0 MB/s
     http_req_blocked...............: avg=5.43µs   min=912ns   med=2.34µs   max=17.3ms   p(90)=4.03µs   p(95)=5.04µs   p(99.9)=344.71µs
     http_req_connecting............: avg=2.46µs   min=0s      med=0s       max=17.16ms  p(90)=0s       p(95)=0s       p(99.9)=208.6µs 
     http_req_duration..............: avg=138.91ms min=1.59ms  med=117.2ms  max=760.08ms p(90)=287.03ms p(95)=334.25ms p(99.9)=531.76ms
       { expected_response:true }...: avg=138.91ms min=1.59ms  med=117.2ms  max=760.08ms p(90)=287.03ms p(95)=334.25ms p(99.9)=531.76ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 102581
     http_req_receiving.............: avg=75.86µs  min=28.25µs med=57.35µs  max=181.43ms p(90)=93.66µs  p(95)=111.93µs p(99.9)=1.78ms  
     http_req_sending...............: avg=34.55µs  min=4.69µs  med=10.54µs  max=128.74ms p(90)=16.78µs  p(95)=21.2µs   p(99.9)=4.27ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=138.8ms  min=1.55ms  med=117.11ms max=760.02ms p(90)=286.92ms p(95)=334.18ms p(99.9)=531.69ms
     http_reqs......................: 102581  1657.407929/s
     iteration_duration.............: avg=140.52ms min=4.02ms  med=118.95ms max=760.27ms p(90)=288.03ms p(95)=335.03ms p(99.9)=533.42ms
     iterations.....................: 101581  1641.250864/s
     success_rate...................: 100.00% ✓ 101581      ✗ 0     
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

     checks.........................: 100.00% ✓ 256530      ✗ 0    
     data_received..................: 7.6 GB  122 MB/s
     data_sent......................: 104 MB  1.7 MB/s
     http_req_blocked...............: avg=5.41µs   min=911ns  med=2.23µs   max=27.16ms  p(90)=3.89µs   p(95)=4.8µs    p(99.9)=426.17µs
     http_req_connecting............: avg=2.47µs   min=0s     med=0s       max=27.11ms  p(90)=0s       p(95)=0s       p(99.9)=362.44µs
     http_req_duration..............: avg=164.84ms min=1.8ms  med=164.24ms max=437.93ms p(90)=311.31ms p(95)=331.95ms p(99.9)=395.21ms
       { expected_response:true }...: avg=164.84ms min=1.8ms  med=164.24ms max=437.93ms p(90)=311.31ms p(95)=331.95ms p(99.9)=395.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 86510
     http_req_receiving.............: avg=68.93µs  min=27.4µs med=56.25µs  max=40.27ms  p(90)=91.73µs  p(95)=105.26µs p(99.9)=1.11ms  
     http_req_sending...............: avg=30.78µs  min=4.49µs med=9.97µs   max=97.73ms  p(90)=15.96µs  p(95)=19.41µs  p(99.9)=3.31ms  
     http_req_tls_handshaking.......: avg=0s       min=0s     med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=164.74ms min=1.75ms med=164.12ms max=437.85ms p(90)=311.22ms p(95)=331.85ms p(99.9)=395.14ms
     http_reqs......................: 86510   1390.988097/s
     iteration_duration.............: avg=166.99ms min=4.5ms  med=166.73ms max=438.12ms p(90)=311.97ms p(95)=332.49ms p(99.9)=395.49ms
     iterations.....................: 85510   1374.909169/s
     success_rate...................: 100.00% ✓ 85510       ✗ 0    
     vus............................: 68      min=0         max=496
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

     checks.........................: 100.00% ✓ 103752     ✗ 0    
     data_received..................: 3.1 GB  49 MB/s
     data_sent......................: 43 MB   669 kB/s
     http_req_blocked...............: avg=8.08µs   min=952ns   med=2.5µs    max=18.88ms  p(90)=4.1µs    p(95)=4.97µs   p(99.9)=1.21ms  
     http_req_connecting............: avg=4.68µs   min=0s      med=0s       max=18.84ms  p(90)=0s       p(95)=0s       p(99.9)=1.18ms  
     http_req_duration..............: avg=403.25ms min=2.99ms  med=366.34ms max=1.62s    p(90)=811.19ms p(95)=887.22ms p(99.9)=1.32s   
       { expected_response:true }...: avg=403.25ms min=2.99ms  med=366.34ms max=1.62s    p(90)=811.19ms p(95)=887.22ms p(99.9)=1.32s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 35584
     http_req_receiving.............: avg=79.14µs  min=28.77µs med=64.27µs  max=108.3ms  p(90)=100.98µs p(95)=114.92µs p(99.9)=932.74µs
     http_req_sending...............: avg=29.13µs  min=4.83µs  med=11.67µs  max=113.33ms p(90)=18.31µs  p(95)=20.58µs  p(99.9)=2.26ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=403.14ms min=2.94ms  med=366.26ms max=1.62s    p(90)=811.08ms p(95)=887.01ms p(99.9)=1.32s   
     http_reqs......................: 35584   557.610982/s
     iteration_duration.............: avg=415.12ms min=16.01ms med=383.1ms  max=1.63s    p(90)=815.05ms p(95)=890.48ms p(99.9)=1.32s   
     iterations.....................: 34584   541.94071/s
     success_rate...................: 100.00% ✓ 34584      ✗ 0    
     vus............................: 93      min=0        max=500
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

     checks.........................: 100.00% ✓ 55437      ✗ 0    
     data_received..................: 1.7 GB  26 MB/s
     data_sent......................: 23 MB   351 kB/s
     http_req_blocked...............: avg=12.59µs  min=1.17µs  med=3.33µs   max=12.9ms  p(90)=5.06µs   p(95)=6.42µs   p(99.9)=1.83ms
     http_req_connecting............: avg=7.85µs   min=0s      med=0s       max=12.83ms p(90)=0s       p(95)=0s       p(99.9)=1.8ms 
     http_req_duration..............: avg=743.45ms min=4.95ms  med=675.51ms max=3.19s   p(90)=1.49s    p(95)=1.68s    p(99.9)=2.71s 
       { expected_response:true }...: avg=743.45ms min=4.95ms  med=675.51ms max=3.19s   p(90)=1.49s    p(95)=1.68s    p(99.9)=2.71s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 19479
     http_req_receiving.............: avg=93.44µs  min=32.63µs med=83.96µs  max=19.88ms p(90)=119.97µs p(95)=134.29µs p(99.9)=1.45ms
     http_req_sending...............: avg=26.3µs   min=5.35µs  med=16.55µs  max=12.98ms p(90)=21.94µs  p(95)=24.99µs  p(99.9)=3.09ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=743.33ms min=4.87ms  med=675.42ms max=3.19s   p(90)=1.49s    p(95)=1.68s    p(99.9)=2.71s 
     http_reqs......................: 19479   292.698735/s
     iteration_duration.............: avg=783.76ms min=24.43ms med=722.42ms max=3.2s    p(90)=1.51s    p(95)=1.69s    p(99.9)=2.72s 
     iterations.....................: 18479   277.672361/s
     success_rate...................: 100.00% ✓ 18479      ✗ 0    
     vus............................: 75      min=0        max=500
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

     checks.........................: 100.00% ✓ 47556      ✗ 0    
     data_received..................: 1.5 GB  22 MB/s
     data_sent......................: 20 MB   295 kB/s
     http_req_blocked...............: avg=14.4µs   min=1.17µs  med=3.15µs   max=12.99ms  p(90)=4.84µs   p(95)=6.2µs    p(99.9)=2.31ms
     http_req_connecting............: avg=9.7µs    min=0s      med=0s       max=12.66ms  p(90)=0s       p(95)=0s       p(99.9)=2.29ms
     http_req_duration..............: avg=860.69ms min=7.55ms  med=794.99ms max=2.82s    p(90)=1.76s    p(95)=1.87s    p(99.9)=2.53s 
       { expected_response:true }...: avg=860.69ms min=7.55ms  med=794.99ms max=2.82s    p(90)=1.76s    p(95)=1.87s    p(99.9)=2.53s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 16852
     http_req_receiving.............: avg=102.58µs min=32.84µs med=85.16µs  max=156.87ms p(90)=123.44µs p(95)=138.73µs p(99.9)=1.3ms 
     http_req_sending...............: avg=67.49µs  min=5.5µs   med=16.36µs  max=257.06ms p(90)=21.47µs  p(95)=25.14µs  p(99.9)=3.39ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=860.52ms min=7.45ms  med=794.89ms max=2.82s    p(90)=1.76s    p(95)=1.87s    p(99.9)=2.53s 
     http_reqs......................: 16852   246.011595/s
     iteration_duration.............: avg=915ms    min=34.8ms  med=855.1ms  max=2.82s    p(90)=1.78s    p(95)=1.88s    p(99.9)=2.53s 
     iterations.....................: 15852   231.413233/s
     success_rate...................: 100.00% ✓ 15852      ✗ 0    
     vus............................: 80      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

