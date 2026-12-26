## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router-fed | 16.8.3 | 5,091 | 5,103 | 5,079 | 0.2% | 134 MB | 27.1 KB |  |
| fusion-aot-11 | 16.8.3 | 5,082 | 5,108 | 5,049 | 0.5% | 106 MB | 21.3 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 5,045 | 5,058 | 4,915 | 1.2% | 103 MB | 21.0 KB |  |
| nitro-router | 16.8.3 | 5,039 | 5,049 | 5,004 | 0.4% | 123 MB | 25.1 KB |  |
| fusion-net-11 | 16.8.3 | 5,022 | 5,136 | 5,001 | 1.1% | 355 MB | 72.4 KB |  |
| fusion-fed-net-11 | 16.8.3 | 4,998 | 5,021 | 4,984 | 0.3% | 345 MB | 70.7 KB |  |
| hive-router | v0.3.27 | 4,762 | 4,766 | 4,739 | 0.3% | 124 MB | 26.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,692 | 4,709 | 4,498 | 1.9% | 2,303 MB | 502.6 KB |  |
| hive-router-nightly | v0.6.2-nightly.790a87bd | 4,679 | 4,702 | 4,663 | 0.3% | 124 MB | 27.2 KB |  |
| caliban | 3.2.1 | 1,581 | 1,585 | 1,581 | 0.1% | 11,244 MB | 7,282.8 KB |  |
| cosmo | 0.382.0 | 1,348 | 1,348 | 1,346 | 0.1% | 651 MB | 494.7 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,002 | 1,005 | 998 | 0.3% | 2,536 MB | 2,591.9 KB |  |
| hive-gateway | 3.3.0 | 352 | 354 | 347 | 0.8% | 3,126 MB | 9,094.9 KB |  |
| apollo-gateway | 2.14.5 | 246 | 247 | 245 | 0.3% | 2,370 MB | 9,866.7 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (2111 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.565184b0 | — | — | — | — | — | — | non-compatible response (1683 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (289369 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 925359      ✗ 0     
     data_received..................: 27 GB   446 MB/s
     data_sent......................: 372 MB  6.1 MB/s
     http_req_blocked...............: avg=74.04µs  min=831ns    med=2.12µs  max=144.29ms p(90)=3.58µs   p(95)=4.59µs   p(99.9)=30.86ms 
     http_req_connecting............: avg=70.76µs  min=0s       med=0s      max=144.25ms p(90)=0s       p(95)=0s       p(99.9)=30.39ms 
     http_req_duration..............: avg=43.22ms  min=605.94µs med=37.38ms max=257.32ms p(90)=88.1ms   p(95)=108.86ms p(99.9)=162.52ms
       { expected_response:true }...: avg=43.22ms  min=605.94µs med=37.38ms max=257.32ms p(90)=88.1ms   p(95)=108.86ms p(99.9)=162.52ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 309453
     http_req_receiving.............: avg=349.88µs min=21.51µs  med=52.09µs max=148.86ms p(90)=188.85µs p(95)=322.18µs p(99.9)=46.06ms 
     http_req_sending...............: avg=169.95µs min=3.93µs   med=8.69µs  max=104.78ms p(90)=15.45µs  p(95)=103.89µs p(99.9)=29.75ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.7ms   min=565.59µs med=36.97ms max=226.96ms p(90)=86.88ms  p(95)=107.54ms p(99.9)=159.27ms
     http_reqs......................: 309453  5091.585704/s
     iteration_duration.............: avg=46.17ms  min=958.26µs med=38.63ms max=341.76ms p(90)=96.25ms  p(95)=120.51ms p(99.9)=204.23ms
     iterations.....................: 308453  5075.132201/s
     success_rate...................: 100.00% ✓ 308453      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 923199      ✗ 0     
     data_received..................: 27 GB   445 MB/s
     data_sent......................: 371 MB  6.1 MB/s
     http_req_blocked...............: avg=71.79µs  min=782ns    med=2.08µs  max=151.93ms p(90)=3.57µs   p(95)=4.59µs   p(99.9)=29.66ms 
     http_req_connecting............: avg=68.47µs  min=0s       med=0s      max=134.18ms p(90)=0s       p(95)=0s       p(99.9)=29.34ms 
     http_req_duration..............: avg=43.59ms  min=582.91µs med=37.32ms max=313.59ms p(90)=89.75ms  p(95)=110.8ms  p(99.9)=169.61ms
       { expected_response:true }...: avg=43.59ms  min=582.91µs med=37.32ms max=313.59ms p(90)=89.75ms  p(95)=110.8ms  p(99.9)=169.61ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 308733
     http_req_receiving.............: avg=384.64µs min=24.59µs  med=51.42µs max=179.82ms p(90)=193.63µs p(95)=326.87µs p(99.9)=53.9ms  
     http_req_sending...............: avg=161.19µs min=3.89µs   med=8.51µs  max=213.71ms p(90)=15.26µs  p(95)=104.02µs p(99.9)=29.6ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.04ms  min=540.51µs med=36.94ms max=303.21ms p(90)=88.49ms  p(95)=109.34ms p(99.9)=162.25ms
     http_reqs......................: 308733  5082.182579/s
     iteration_duration.............: avg=46.28ms  min=895.99µs med=38.59ms max=381.65ms p(90)=97.49ms  p(95)=120.63ms p(99.9)=202.19ms
     iterations.....................: 307733  5065.721162/s
     success_rate...................: 100.00% ✓ 307733      ✗ 0     
     vus............................: 91      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 917049      ✗ 0     
     data_received..................: 27 GB   441 MB/s
     data_sent......................: 369 MB  6.1 MB/s
     http_req_blocked...............: avg=74.01µs  min=772ns    med=2.07µs  max=148.53ms p(90)=3.55µs   p(95)=4.58µs   p(99.9)=30.06ms 
     http_req_connecting............: avg=70.43µs  min=0s       med=0s      max=148.47ms p(90)=0s       p(95)=0s       p(99.9)=29.29ms 
     http_req_duration..............: avg=43.92ms  min=610.34µs med=37.9ms  max=264.18ms p(90)=90.56ms  p(95)=110.38ms p(99.9)=166.59ms
       { expected_response:true }...: avg=43.92ms  min=610.34µs med=37.9ms  max=264.18ms p(90)=90.56ms  p(95)=110.38ms p(99.9)=166.59ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 306683
     http_req_receiving.............: avg=378.23µs min=25.38µs  med=53.16µs max=149.05ms p(90)=187.96µs p(95)=327.11µs p(99.9)=50.6ms  
     http_req_sending...............: avg=168.39µs min=3.91µs   med=8.67µs  max=216.86ms p(90)=15.73µs  p(95)=105µs    p(99.9)=29.79ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.37ms  min=574.15µs med=37.49ms max=263.72ms p(90)=89.29ms  p(95)=108.94ms p(99.9)=161.71ms
     http_reqs......................: 306683  5045.062948/s
     iteration_duration.............: avg=46.59ms  min=975.68µs med=38.95ms max=302.81ms p(90)=98.27ms  p(95)=120.1ms  p(99.9)=198.09ms
     iterations.....................: 305683  5028.612532/s
     success_rate...................: 100.00% ✓ 305683      ✗ 0     
     vus............................: 93      min=50        max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 915507      ✗ 0     
     data_received..................: 27 GB   441 MB/s
     data_sent......................: 368 MB  6.1 MB/s
     http_req_blocked...............: avg=77.04µs  min=822ns    med=2.47µs  max=202.82ms p(90)=3.83µs   p(95)=4.9µs    p(99.9)=29.74ms 
     http_req_connecting............: avg=72.94µs  min=0s       med=0s      max=162.85ms p(90)=0s       p(95)=0s       p(99.9)=29.51ms 
     http_req_duration..............: avg=43.97ms  min=588.53µs med=37.68ms max=319.59ms p(90)=90.48ms  p(95)=112.38ms p(99.9)=172.93ms
       { expected_response:true }...: avg=43.97ms  min=588.53µs med=37.68ms max=319.59ms p(90)=90.48ms  p(95)=112.38ms p(99.9)=172.93ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 306169
     http_req_receiving.............: avg=400.75µs min=21.46µs  med=52.1µs  max=202.1ms  p(90)=202.63µs p(95)=340.26µs p(99.9)=54.99ms 
     http_req_sending...............: avg=181.96µs min=3.94µs   med=8.75µs  max=166.23ms p(90)=16.04µs  p(95)=110.86µs p(99.9)=33.09ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.38ms  min=549.58µs med=37.26ms max=302.15ms p(90)=89.23ms  p(95)=110.89ms p(99.9)=164.42ms
     http_reqs......................: 306169  5039.20947/s
     iteration_duration.............: avg=46.67ms  min=1ms      med=38.83ms max=330.37ms p(90)=98.67ms  p(95)=121.74ms p(99.9)=204.02ms
     iterations.....................: 305169  5022.750556/s
     success_rate...................: 100.00% ✓ 305169      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 912762      ✗ 0     
     data_received..................: 27 GB   440 MB/s
     data_sent......................: 367 MB  6.0 MB/s
     http_req_blocked...............: avg=78.62µs  min=832ns    med=2.45µs  max=154.78ms p(90)=3.84µs   p(95)=4.87µs   p(99.9)=29.84ms 
     http_req_connecting............: avg=74.46µs  min=0s       med=0s      max=154.69ms p(90)=0s       p(95)=0s       p(99.9)=29.54ms 
     http_req_duration..............: avg=43.78ms  min=570.67µs med=37.18ms max=241.22ms p(90)=90.54ms  p(95)=111.19ms p(99.9)=166.37ms
       { expected_response:true }...: avg=43.78ms  min=570.67µs med=37.18ms max=241.22ms p(90)=90.54ms  p(95)=111.19ms p(99.9)=166.37ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 305254
     http_req_receiving.............: avg=388.15µs min=23.01µs  med=52.29µs max=142.75ms p(90)=192.98µs p(95)=333.1µs  p(99.9)=55.66ms 
     http_req_sending...............: avg=180.09µs min=3.92µs   med=8.99µs  max=128.97ms p(90)=16.11µs  p(95)=109.74µs p(99.9)=33.22ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.21ms  min=535.1µs  med=36.77ms max=240.54ms p(90)=89.18ms  p(95)=109.61ms p(99.9)=161.81ms
     http_reqs......................: 305254  5022.634185/s
     iteration_duration.............: avg=46.81ms  min=965.63µs med=38.71ms max=379.23ms p(90)=98.96ms  p(95)=122.27ms p(99.9)=201.17ms
     iterations.....................: 304254  5006.180235/s
     success_rate...................: 100.00% ✓ 304254      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 908394      ✗ 0     
     data_received..................: 27 GB   437 MB/s
     data_sent......................: 365 MB  6.0 MB/s
     http_req_blocked...............: avg=76.71µs  min=862ns    med=2.5µs   max=166.18ms p(90)=3.85µs   p(95)=4.88µs   p(99.9)=31.67ms 
     http_req_connecting............: avg=72.97µs  min=0s       med=0s      max=166.11ms p(90)=0s       p(95)=0s       p(99.9)=30.83ms 
     http_req_duration..............: avg=43.99ms  min=599.38µs med=37.88ms max=292.92ms p(90)=90.44ms  p(95)=111.01ms p(99.9)=170.53ms
       { expected_response:true }...: avg=43.99ms  min=599.38µs med=37.88ms max=292.92ms p(90)=90.44ms  p(95)=111.01ms p(99.9)=170.53ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 303798
     http_req_receiving.............: avg=379.17µs min=24.92µs  med=53µs    max=160.57ms p(90)=198.82µs p(95)=340.76µs p(99.9)=49.77ms 
     http_req_sending...............: avg=172.08µs min=4.06µs   med=8.93µs  max=121.18ms p(90)=16.11µs  p(95)=110.88µs p(99.9)=30.97ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.44ms  min=544.64µs med=37.46ms max=292.47ms p(90)=89.11ms  p(95)=109.66ms p(99.9)=165.86ms
     http_reqs......................: 303798  4998.793738/s
     iteration_duration.............: avg=47.04ms  min=942.64µs med=39.23ms max=337.98ms p(90)=98.98ms  p(95)=122.27ms p(99.9)=205.47ms
     iterations.....................: 302798  4982.339404/s
     success_rate...................: 100.00% ✓ 302798      ✗ 0     
     vus............................: 92      min=50        max=500 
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

     checks.........................: 100.00% ✓ 867240      ✗ 0     
     data_received..................: 25 GB   417 MB/s
     data_sent......................: 349 MB  5.7 MB/s
     http_req_blocked...............: avg=62.09µs  min=751ns    med=2.1µs   max=122.35ms p(90)=3.75µs   p(95)=4.95µs   p(99.9)=23.08ms 
     http_req_connecting............: avg=58.74µs  min=0s       med=0s      max=122.09ms p(90)=0s       p(95)=0s       p(99.9)=22.17ms 
     http_req_duration..............: avg=47.5ms   min=708.7µs  med=39.91ms max=312.83ms p(90)=100.58ms p(95)=125.29ms p(99.9)=176.48ms
       { expected_response:true }...: avg=47.5ms   min=708.7µs  med=39.91ms max=312.83ms p(90)=100.58ms p(95)=125.29ms p(99.9)=176.48ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 290080
     http_req_receiving.............: avg=321.29µs min=23.81µs  med=52.27µs max=141.02ms p(90)=203.17µs p(95)=362.21µs p(99.9)=44.49ms 
     http_req_sending...............: avg=143.78µs min=3.95µs   med=8.45µs  max=210.53ms p(90)=16.52µs  p(95)=116.09µs p(99.9)=26.04ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.04ms  min=656.74µs med=39.6ms  max=305.69ms p(90)=99.42ms  p(95)=124.12ms p(99.9)=173.28ms
     http_reqs......................: 290080  4762.970452/s
     iteration_duration.............: avg=49.27ms  min=1.26ms   med=40.79ms max=328.59ms p(90)=104.59ms p(95)=131.05ms p(99.9)=202.91ms
     iterations.....................: 289080  4746.550946/s
     success_rate...................: 100.00% ✓ 289080      ✗ 0     
     vus............................: 52      min=0         max=499 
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

     checks.........................: 100.00% ✓ 853125      ✗ 0     
     data_received..................: 25 GB   410 MB/s
     data_sent......................: 343 MB  5.6 MB/s
     http_req_blocked...............: avg=76.27µs  min=932ns    med=2.77µs  max=144.07ms p(90)=4.31µs   p(95)=5.42µs   p(99.9)=29.87ms 
     http_req_connecting............: avg=71.97µs  min=0s       med=0s      max=132.2ms  p(90)=0s       p(95)=0s       p(99.9)=29.56ms 
     http_req_duration..............: avg=47.99ms  min=628.9µs  med=40.44ms max=299.95ms p(90)=101.19ms p(95)=125.28ms p(99.9)=198.38ms
       { expected_response:true }...: avg=47.99ms  min=628.9µs  med=40.44ms max=299.95ms p(90)=101.19ms p(95)=125.28ms p(99.9)=198.38ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 285375
     http_req_receiving.............: avg=383.53µs min=25.09µs  med=53.68µs max=222.21ms p(90)=216.29µs p(95)=378.68µs p(99.9)=54.87ms 
     http_req_sending...............: avg=164.05µs min=3.99µs   med=9.58µs  max=223.39ms p(90)=17.48µs  p(95)=121.11µs p(99.9)=29.21ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.45ms  min=585.39µs med=40.07ms max=285.7ms  p(90)=99.91ms  p(95)=124ms    p(99.9)=188.51ms
     http_reqs......................: 285375  4692.218343/s
     iteration_duration.............: avg=50.09ms  min=975.43µs med=41.36ms max=328.34ms p(90)=106.9ms  p(95)=132.68ms p(99.9)=219.88ms
     iterations.....................: 284375  4675.776054/s
     success_rate...................: 100.00% ✓ 284375      ✗ 0     
     vus............................: 94      min=50        max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.2-nightly.790a87bd)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 851775      ✗ 0     
     data_received..................: 25 GB   409 MB/s
     data_sent......................: 342 MB  5.6 MB/s
     http_req_blocked...............: avg=74.41µs  min=792ns    med=2.58µs  max=143.35ms p(90)=4.24µs   p(95)=5.48µs   p(99.9)=28.66ms 
     http_req_connecting............: avg=70.53µs  min=0s       med=0s      max=143.26ms p(90)=0s       p(95)=0s       p(99.9)=28.07ms 
     http_req_duration..............: avg=47.46ms  min=697.22µs med=40ms    max=315.16ms p(90)=99.45ms  p(95)=123.35ms p(99.9)=182.14ms
       { expected_response:true }...: avg=47.46ms  min=697.22µs med=40ms    max=315.16ms p(90)=99.45ms  p(95)=123.35ms p(99.9)=182.14ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 284925
     http_req_receiving.............: avg=410.48µs min=25.49µs  med=54.77µs max=146.88ms p(90)=210.06µs p(95)=372.07µs p(99.9)=60.42ms 
     http_req_sending...............: avg=171.03µs min=3.92µs   med=9.29µs  max=215.83ms p(90)=17.77µs  p(95)=121.79µs p(99.9)=30.42ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.87ms  min=646.94µs med=39.63ms max=296.11ms p(90)=97.98ms  p(95)=121.77ms p(99.9)=175.12ms
     http_reqs......................: 284925  4679.851969/s
     iteration_duration.............: avg=50.17ms  min=1.19ms   med=41.19ms max=354.51ms p(90)=106.25ms p(95)=133.09ms p(99.9)=225.85ms
     iterations.....................: 283925  4663.427113/s
     success_rate...................: 100.00% ✓ 283925      ✗ 0     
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

     checks.........................: 100.00% ✓ 291741      ✗ 0    
     data_received..................: 8.6 GB  138 MB/s
     data_sent......................: 118 MB  1.9 MB/s
     http_req_blocked...............: avg=8.13µs   min=1.11µs  med=2.74µs   max=180.74ms p(90)=4.39µs   p(95)=5.34µs   p(99.9)=360µs   
     http_req_connecting............: avg=2.94µs   min=0s      med=0s       max=23.02ms  p(90)=0s       p(95)=0s       p(99.9)=247.05µs
     http_req_duration..............: avg=145.14ms min=1.77ms  med=116.22ms max=1.14s    p(90)=311.42ms p(95)=374.4ms  p(99.9)=656.72ms
       { expected_response:true }...: avg=145.14ms min=1.77ms  med=116.22ms max=1.14s    p(90)=311.42ms p(95)=374.4ms  p(99.9)=656.72ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 98247
     http_req_receiving.............: avg=78.5µs   min=27.99µs med=58.95µs  max=143.09ms p(90)=94.59µs  p(95)=111.53µs p(99.9)=2.31ms  
     http_req_sending...............: avg=33.32µs  min=4.78µs  med=11.37µs  max=149.85ms p(90)=16.85µs  p(95)=20.59µs  p(99.9)=4.29ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=145.03ms min=1.72ms  med=116.11ms max=1.14s    p(90)=311.28ms p(95)=374.28ms p(99.9)=656.65ms
     http_reqs......................: 98247   1581.97211/s
     iteration_duration.............: avg=146.87ms min=5.78ms  med=118.05ms max=1.14s    p(90)=312.7ms  p(95)=375.62ms p(99.9)=658.9ms 
     iterations.....................: 97247   1565.870121/s
     success_rate...................: 100.00% ✓ 97247       ✗ 0    
     vus............................: 63      min=0         max=497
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

     checks.........................: 100.00% ✓ 248790      ✗ 0    
     data_received..................: 7.3 GB  118 MB/s
     data_sent......................: 101 MB  1.6 MB/s
     http_req_blocked...............: avg=7.27µs   min=952ns   med=2.17µs   max=18.14ms  p(90)=3.72µs   p(95)=4.62µs   p(99.9)=391.91µs
     http_req_connecting............: avg=4.4µs    min=0s      med=0s       max=18.06ms  p(90)=0s       p(95)=0s       p(99.9)=348.13µs
     http_req_duration..............: avg=169.92ms min=1.78ms  med=169.21ms max=440.93ms p(90)=322.36ms p(95)=345.32ms p(99.9)=407.82ms
       { expected_response:true }...: avg=169.92ms min=1.78ms  med=169.21ms max=440.93ms p(90)=322.36ms p(95)=345.32ms p(99.9)=407.82ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 83930
     http_req_receiving.............: avg=68.31µs  min=26.94µs med=57.34µs  max=11ms     p(90)=92.86µs  p(95)=107.2µs  p(99.9)=787.46µs
     http_req_sending...............: avg=25.21µs  min=4.73µs  med=9.99µs   max=100ms    p(90)=15.82µs  p(95)=19.01µs  p(99.9)=2.92ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=169.83ms min=1.73ms  med=169.11ms max=440.88ms p(90)=322.27ms p(95)=345.23ms p(99.9)=407.76ms
     http_reqs......................: 83930   1348.704016/s
     iteration_duration.............: avg=172.19ms min=4.82ms  med=171.88ms max=441.11ms p(90)=323.04ms p(95)=345.86ms p(99.9)=408.11ms
     iterations.....................: 82930   1332.634625/s
     success_rate...................: 100.00% ✓ 82930       ✗ 0    
     vus............................: 67      min=0         max=496
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 184656      ✗ 0    
     data_received..................: 5.5 GB  88 MB/s
     data_sent......................: 75 MB   1.2 MB/s
     http_req_blocked...............: avg=6.03µs   min=1.08µs  med=2.71µs   max=10.2ms   p(90)=4.36µs   p(95)=5.31µs   p(99.9)=467.01µs
     http_req_connecting............: avg=2.61µs   min=0s      med=0s       max=10.13ms  p(90)=0s       p(95)=0s       p(99.9)=419.37µs
     http_req_duration..............: avg=228.39ms min=1.83ms  med=210.93ms max=1.25s    p(90)=440.37ms p(95)=493.04ms p(99.9)=842.74ms
       { expected_response:true }...: avg=228.39ms min=1.83ms  med=210.93ms max=1.25s    p(90)=440.37ms p(95)=493.04ms p(99.9)=842.74ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 62552
     http_req_receiving.............: avg=97.92µs  min=28.93µs med=61.46µs  max=240.83ms p(90)=94.64µs  p(95)=106.75µs p(99.9)=1.51ms  
     http_req_sending...............: avg=25.56µs  min=4.98µs  med=11.42µs  max=181.83ms p(90)=17.04µs  p(95)=19.83µs  p(99.9)=2.57ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=228.27ms min=1.78ms  med=210.77ms max=1.25s    p(90)=440.28ms p(95)=492.95ms p(99.9)=842.65ms
     http_reqs......................: 62552   1002.632272/s
     iteration_duration.............: avg=232.33ms min=8.47ms  med=215.53ms max=1.26s    p(90)=441.97ms p(95)=494.95ms p(99.9)=846.86ms
     iterations.....................: 61552   986.603491/s
     success_rate...................: 100.00% ✓ 61552       ✗ 0    
     vus............................: 74      min=0         max=494
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 66888      ✗ 0    
     data_received..................: 2.0 GB  31 MB/s
     data_sent......................: 28 MB   424 kB/s
     http_req_blocked...............: avg=12.53µs  min=1.23µs  med=3.24µs   max=16.51ms  p(90)=4.95µs   p(95)=6.07µs   p(99.9)=1.94ms 
     http_req_connecting............: avg=8.01µs   min=0s      med=0s       max=16.45ms  p(90)=0s       p(95)=0s       p(99.9)=1.91ms 
     http_req_duration..............: avg=618.7ms  min=4.8ms   med=572.24ms max=3.26s    p(90)=1.21s    p(95)=1.32s    p(99.9)=2.41s  
       { expected_response:true }...: avg=618.7ms  min=4.8ms   med=572.24ms max=3.26s    p(90)=1.21s    p(95)=1.32s    p(99.9)=2.41s  
     http_req_failed................: 0.00%   ✓ 0          ✗ 23296
     http_req_receiving.............: avg=90.68µs  min=33.19µs med=78.97µs  max=74.26ms  p(90)=116.27µs p(95)=131.42µs p(99.9)=927.5µs
     http_req_sending...............: avg=39.18µs  min=5.73µs  med=15.17µs  max=104.75ms p(90)=20.87µs  p(95)=23.54µs  p(99.9)=2.52ms 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=618.57ms min=4.75ms  med=572.13ms max=3.26s    p(90)=1.21s    p(95)=1.32s    p(99.9)=2.41s  
     http_reqs......................: 23296   352.863684/s
     iteration_duration.............: avg=646.59ms min=21.1ms  med=607.21ms max=3.27s    p(90)=1.22s    p(95)=1.33s    p(99.9)=2.44s  
     iterations.....................: 22296   337.71672/s
     success_rate...................: 100.00% ✓ 22296      ✗ 0    
     vus............................: 59      min=0        max=499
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

     checks.........................: 100.00% ✓ 47598      ✗ 0    
     data_received..................: 1.5 GB  22 MB/s
     data_sent......................: 20 MB   296 kB/s
     http_req_blocked...............: avg=14.63µs  min=1.1µs   med=3.2µs    max=11.17ms p(90)=4.93µs   p(95)=6.29µs   p(99.9)=2.37ms
     http_req_connecting............: avg=9.82µs   min=0s      med=0s       max=11.11ms p(90)=0s       p(95)=0s       p(99.9)=2.34ms
     http_req_duration..............: avg=860.52ms min=7.46ms  med=803.69ms max=2.83s   p(90)=1.75s    p(95)=1.86s    p(99.9)=2.5s  
       { expected_response:true }...: avg=860.52ms min=7.46ms  med=803.69ms max=2.83s   p(90)=1.75s    p(95)=1.86s    p(99.9)=2.5s  
     http_req_failed................: 0.00%   ✓ 0          ✗ 16866
     http_req_receiving.............: avg=92.72µs  min=33.29µs med=84.87µs  max=15.65ms p(90)=122.17µs p(95)=139.01µs p(99.9)=1.01ms
     http_req_sending...............: avg=44.86µs  min=5.32µs  med=16.01µs  max=170.4ms p(90)=21.34µs  p(95)=24.93µs  p(99.9)=4.49ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=860.38ms min=7.35ms  med=803.57ms max=2.83s   p(90)=1.75s    p(95)=1.86s    p(99.9)=2.5s  
     http_reqs......................: 16866   246.934649/s
     iteration_duration.............: avg=914.77ms min=29.66ms med=861.89ms max=2.83s   p(90)=1.76s    p(95)=1.87s    p(99.9)=2.51s 
     iterations.....................: 15866   232.293676/s
     success_rate...................: 100.00% ✓ 15866      ✗ 0    
     vus............................: 71      min=0        max=499
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

