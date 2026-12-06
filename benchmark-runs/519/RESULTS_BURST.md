## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-fed-net-11 | 16.8.0 | 5,141 | 5,147 | 5,039 | 1.1% | 359 MB | 71.5 KB |  |
| fusion-aot-11 | 16.8.0 | 5,129 | 5,136 | 5,102 | 0.3% | 103 MB | 20.6 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 5,099 | 5,122 | 5,089 | 0.2% | 142 MB | 28.6 KB |  |
| nitro-router | 16.8.0-rc.1 | 5,094 | 5,125 | 5,069 | 0.4% | 140 MB | 28.1 KB |  |
| fusion-fed-aot-11 | 16.8.0 | 5,043 | 5,167 | 5,035 | 1.1% | 92 MB | 18.7 KB |  |
| fusion-net-11 | 16.8.0 | 5,014 | 5,040 | 4,997 | 0.3% | 364 MB | 74.3 KB |  |
| hive-router | v0.3.21 | 4,777 | 4,797 | 4,604 | 1.7% | 169 MB | 36.3 KB |  |
| hive-router-nightly | v0.3.26-nightly.839faefe | 4,695 | 4,715 | 4,540 | 1.5% | 168 MB | 36.6 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,666 | 4,794 | 4,648 | 1.3% | 2,301 MB | 504.9 KB |  |
| caliban | 3.2.1 | 1,663 | 1,665 | 1,661 | 0.1% | 11,066 MB | 6,813.9 KB |  |
| cosmo | 0.378.1 | 1,332 | 1,334 | 1,328 | 0.2% | 585 MB | 449.7 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 558 | 562 | 552 | 0.7% | 3,022 MB | 5,546.3 KB |  |
| hive-gateway | 2.15.10 | 274 | 276 | 272 | 0.6% | 3,828 MB | 14,305.5 KB |  |
| apollo-gateway | 2.14.4 | 241 | 241 | 239 | 0.4% | 2,443 MB | 10,382.2 KB |  |
| apollo-router | v2.19.1 | — | — | — | — | — | — | non-compatible response (1223 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.0-nightly.acd79c9e | — | — | — | — | — | — | non-compatible response (1960 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (255339 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 934122      ✗ 0     
     data_received..................: 27 GB   450 MB/s
     data_sent......................: 375 MB  6.2 MB/s
     http_req_blocked...............: avg=74.2µs   min=771ns    med=2.02µs  max=195.18ms p(90)=3.51µs   p(95)=4.51µs   p(99.9)=30.07ms 
     http_req_connecting............: avg=71.06µs  min=0s       med=0s      max=195.09ms p(90)=0s       p(95)=0s       p(99.9)=29.67ms 
     http_req_duration..............: avg=42.83ms  min=594.01µs med=36.9ms  max=295.77ms p(90)=87.9ms   p(95)=108.06ms p(99.9)=164.82ms
       { expected_response:true }...: avg=42.83ms  min=594.01µs med=36.9ms  max=295.77ms p(90)=87.9ms   p(95)=108.06ms p(99.9)=164.82ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 312374
     http_req_receiving.............: avg=389.48µs min=25.96µs  med=53.49µs max=147.54ms p(90)=191.57µs p(95)=322.79µs p(99.9)=54.24ms 
     http_req_sending...............: avg=172.45µs min=3.93µs   med=8.4µs   max=243.16ms p(90)=15.3µs   p(95)=103.32µs p(99.9)=31.8ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.26ms  min=543.23µs med=36.49ms max=294.99ms p(90)=86.57ms  p(95)=106.75ms p(99.9)=158.09ms
     http_reqs......................: 312374  5141.519884/s
     iteration_duration.............: avg=45.74ms  min=876.18µs med=38.16ms max=324.09ms p(90)=96.54ms  p(95)=117.89ms p(99.9)=200.65ms
     iterations.....................: 311374  5125.060384/s
     success_rate...................: 100.00% ✓ 311374      ✗ 0     
     vus............................: 91      min=50        max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 931839      ✗ 0     
     data_received..................: 27 GB   449 MB/s
     data_sent......................: 374 MB  6.2 MB/s
     http_req_blocked...............: avg=72.22µs  min=791ns    med=2.09µs  max=145.95ms p(90)=3.54µs  p(95)=4.57µs   p(99.9)=28.26ms 
     http_req_connecting............: avg=68.94µs  min=0s       med=0s      max=145.9ms  p(90)=0s      p(95)=0s       p(99.9)=27.77ms 
     http_req_duration..............: avg=42.93ms  min=596.58µs med=36.69ms max=309.53ms p(90)=88.5ms  p(95)=108.33ms p(99.9)=168.8ms 
       { expected_response:true }...: avg=42.93ms  min=596.58µs med=36.69ms max=309.53ms p(90)=88.5ms  p(95)=108.33ms p(99.9)=168.8ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 311613
     http_req_receiving.............: avg=369.26µs min=23.74µs  med=51.04µs max=134.11ms p(90)=190µs   p(95)=325.65µs p(99.9)=49.85ms 
     http_req_sending...............: avg=171.86µs min=3.94µs   med=8.39µs  max=229.93ms p(90)=15.09µs p(95)=104.03µs p(99.9)=31.63ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.39ms  min=547.85µs med=36.31ms max=308.91ms p(90)=87.32ms p(95)=106.96ms p(99.9)=161.59ms
     http_reqs......................: 311613  5129.557225/s
     iteration_duration.............: avg=45.85ms  min=897.06µs med=37.98ms max=322.95ms p(90)=96.49ms p(95)=119.26ms p(99.9)=209.57ms
     iterations.....................: 310613  5113.095918/s
     success_rate...................: 100.00% ✓ 310613      ✗ 0     
     vus............................: 91      min=50        max=500 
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

     checks.........................: 100.00% ✓ 926643      ✗ 0     
     data_received..................: 27 GB   446 MB/s
     data_sent......................: 372 MB  6.1 MB/s
     http_req_blocked...............: avg=71.2µs   min=791ns    med=2.05µs  max=150.15ms p(90)=3.52µs   p(95)=4.54µs   p(99.9)=25.85ms 
     http_req_connecting............: avg=67.82µs  min=0s       med=0s      max=150.07ms p(90)=0s       p(95)=0s       p(99.9)=24.55ms 
     http_req_duration..............: avg=43.61ms  min=589.58µs med=37.04ms max=310.29ms p(90)=89.92ms  p(95)=112.06ms p(99.9)=175.85ms
       { expected_response:true }...: avg=43.61ms  min=589.58µs med=37.04ms max=310.29ms p(90)=89.92ms  p(95)=112.06ms p(99.9)=175.85ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 309881
     http_req_receiving.............: avg=431.83µs min=24µs     med=52.38µs max=151.88ms p(90)=192.53µs p(95)=330.4µs  p(99.9)=60ms    
     http_req_sending...............: avg=159.03µs min=3.95µs   med=8.4µs   max=152.65ms p(90)=15.23µs  p(95)=105.21µs p(99.9)=28.3ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.02ms  min=549.88µs med=36.68ms max=304.1ms  p(90)=88.47ms  p(95)=110.25ms p(99.9)=162.42ms
     http_reqs......................: 309881  5099.605644/s
     iteration_duration.............: avg=46.11ms  min=1.01ms   med=38.18ms max=332.38ms p(90)=96.5ms   p(95)=121.47ms p(99.9)=202.37ms
     iterations.....................: 308881  5083.148986/s
     success_rate...................: 100.00% ✓ 308881      ✗ 0     
     vus............................: 91      min=50        max=499 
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

     checks.........................: 100.00% ✓ 925602      ✗ 0     
     data_received..................: 27 GB   446 MB/s
     data_sent......................: 372 MB  6.1 MB/s
     http_req_blocked...............: avg=72.74µs  min=792ns    med=2.09µs  max=159.82ms p(90)=3.51µs   p(95)=4.51µs   p(99.9)=26.28ms 
     http_req_connecting............: avg=69.37µs  min=0s       med=0s      max=159.74ms p(90)=0s       p(95)=0s       p(99.9)=25.29ms 
     http_req_duration..............: avg=43.97ms  min=581.46µs med=37.63ms max=324.6ms  p(90)=90.4ms   p(95)=113.12ms p(99.9)=171.58ms
       { expected_response:true }...: avg=43.97ms  min=581.46µs med=37.63ms max=324.6ms  p(90)=90.4ms   p(95)=113.12ms p(99.9)=171.58ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 309534
     http_req_receiving.............: avg=367.4µs  min=24.62µs  med=51.37µs max=136.55ms p(90)=194.94µs p(95)=332.12µs p(99.9)=51.08ms 
     http_req_sending...............: avg=163.08µs min=3.97µs   med=8.35µs  max=185.25ms p(90)=15.2µs   p(95)=107.08µs p(99.9)=28.63ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.44ms  min=548.07µs med=37.25ms max=324.52ms p(90)=89.15ms  p(95)=111.79ms p(99.9)=165.21ms
     http_reqs......................: 309534  5094.923142/s
     iteration_duration.............: avg=46.16ms  min=958.07µs med=38.48ms max=349.26ms p(90)=97.15ms  p(95)=121.65ms p(99.9)=196.9ms 
     iterations.....................: 308534  5078.463163/s
     success_rate...................: 100.00% ✓ 308534      ✗ 0     
     vus............................: 91      min=50        max=500 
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

     checks.........................: 100.00% ✓ 916221      ✗ 0     
     data_received..................: 27 GB   441 MB/s
     data_sent......................: 368 MB  6.1 MB/s
     http_req_blocked...............: avg=78.27µs  min=941ns    med=2.49µs  max=205.43ms p(90)=3.81µs   p(95)=4.87µs   p(99.9)=31.02ms 
     http_req_connecting............: avg=74.16µs  min=0s       med=0s      max=158.22ms p(90)=0s       p(95)=0s       p(99.9)=30.19ms 
     http_req_duration..............: avg=43.78ms  min=591.42µs med=37.48ms max=313.66ms p(90)=90.7ms   p(95)=112.09ms p(99.9)=167.6ms 
       { expected_response:true }...: avg=43.78ms  min=591.42µs med=37.48ms max=313.66ms p(90)=90.7ms   p(95)=112.09ms p(99.9)=167.6ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 306407
     http_req_receiving.............: avg=416.87µs min=23.16µs  med=52.92µs max=137.2ms  p(90)=202.11µs p(95)=341.73µs p(99.9)=55.41ms 
     http_req_sending...............: avg=176.39µs min=3.91µs   med=8.79µs  max=176.85ms p(90)=15.84µs  p(95)=109.49µs p(99.9)=32.46ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.19ms  min=545.52µs med=37.06ms max=305.45ms p(90)=89.16ms  p(95)=110.53ms p(99.9)=162.69ms
     http_reqs......................: 306407  5043.612514/s
     iteration_duration.............: avg=46.63ms  min=929.09µs med=38.64ms max=340.16ms p(90)=98.8ms   p(95)=122.78ms p(99.9)=208.96ms
     iterations.....................: 305407  5027.152014/s
     success_rate...................: 100.00% ✓ 305407      ✗ 0     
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

     checks.........................: 100.00% ✓ 910854      ✗ 0     
     data_received..................: 27 GB   439 MB/s
     data_sent......................: 366 MB  6.0 MB/s
     http_req_blocked...............: avg=80µs     min=761ns    med=2.49µs  max=159.32ms p(90)=3.87µs   p(95)=4.95µs   p(99.9)=31.83ms 
     http_req_connecting............: avg=75.7µs   min=0s       med=0s      max=159.25ms p(90)=0s       p(95)=0s       p(99.9)=31.06ms 
     http_req_duration..............: avg=43.9ms   min=568.48µs med=37.43ms max=308.81ms p(90)=90.76ms  p(95)=111.84ms p(99.9)=169.5ms 
       { expected_response:true }...: avg=43.9ms   min=568.48µs med=37.43ms max=308.81ms p(90)=90.76ms  p(95)=111.84ms p(99.9)=169.5ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 304618
     http_req_receiving.............: avg=383.28µs min=25.72µs  med=53.55µs max=150.35ms p(90)=198.41µs p(95)=337.38µs p(99.9)=50.95ms 
     http_req_sending...............: avg=173.28µs min=4.06µs   med=8.72µs  max=207.24ms p(90)=15.75µs  p(95)=111.82µs p(99.9)=30.92ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.35ms  min=527.28µs med=37.01ms max=308.61ms p(90)=89.44ms  p(95)=110.27ms p(99.9)=164.85ms
     http_reqs......................: 304618  5014.790063/s
     iteration_duration.............: avg=46.91ms  min=869.84µs med=38.82ms max=344.13ms p(90)=99.59ms  p(95)=123.13ms p(99.9)=199.31ms
     iterations.....................: 303618  4998.32751/s
     success_rate...................: 100.00% ✓ 303618      ✗ 0     
     vus............................: 90      min=50        max=498 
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

     checks.........................: 100.00% ✓ 870102      ✗ 0     
     data_received..................: 26 GB   418 MB/s
     data_sent......................: 350 MB  5.7 MB/s
     http_req_blocked...............: avg=66.9µs   min=802ns    med=2.13µs  max=133.22ms p(90)=3.78µs   p(95)=4.95µs   p(99.9)=24.32ms 
     http_req_connecting............: avg=63.18µs  min=0s       med=0s      max=133.12ms p(90)=0s       p(95)=0s       p(99.9)=24.01ms 
     http_req_duration..............: avg=46.79ms  min=691.12µs med=39.6ms  max=263.33ms p(90)=97.36ms  p(95)=120.95ms p(99.9)=177.37ms
       { expected_response:true }...: avg=46.79ms  min=691.12µs med=39.6ms  max=263.33ms p(90)=97.36ms  p(95)=120.95ms p(99.9)=177.37ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 291034
     http_req_receiving.............: avg=337.9µs  min=22.47µs  med=53.68µs max=138.84ms p(90)=201.22µs p(95)=353.05µs p(99.9)=47.78ms 
     http_req_sending...............: avg=155.82µs min=4.04µs   med=8.81µs  max=174.2ms  p(90)=16.81µs  p(95)=113.09µs p(99.9)=27.59ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.3ms   min=651.41µs med=39.27ms max=262.8ms  p(90)=96.12ms  p(95)=119.65ms p(99.9)=171.99ms
     http_reqs......................: 291034  4777.576701/s
     iteration_duration.............: avg=49.1ms   min=1.21ms   med=40.8ms  max=350.89ms p(90)=103.38ms p(95)=129.42ms p(99.9)=211.13ms
     iterations.....................: 290034  4761.160829/s
     success_rate...................: 100.00% ✓ 290034      ✗ 0     
     vus............................: 53      min=0         max=499 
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

     checks.........................: 100.00% ✓ 855207      ✗ 0     
     data_received..................: 25 GB   411 MB/s
     data_sent......................: 344 MB  5.6 MB/s
     http_req_blocked...............: avg=57.86µs  min=772ns    med=2.03µs  max=174.53ms p(90)=3.6µs    p(95)=4.74µs   p(99.9)=19.34ms 
     http_req_connecting............: avg=54.45µs  min=0s       med=0s      max=174.29ms p(90)=0s       p(95)=0s       p(99.9)=19.03ms 
     http_req_duration..............: avg=48.4ms   min=720.79µs med=40.89ms max=260.64ms p(90)=102.62ms p(95)=127.9ms  p(99.9)=180.99ms
       { expected_response:true }...: avg=48.4ms   min=720.79µs med=40.89ms max=260.64ms p(90)=102.62ms p(95)=127.9ms  p(99.9)=180.99ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 286069
     http_req_receiving.............: avg=313.81µs min=25.17µs  med=51.72µs max=121.79ms p(90)=203.69µs p(95)=361.6µs  p(99.9)=42.59ms 
     http_req_sending...............: avg=137.58µs min=3.97µs   med=8.53µs  max=108.28ms p(90)=16.07µs  p(95)=115µs    p(99.9)=24.08ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.95ms  min=670.25µs med=40.59ms max=239.02ms p(90)=101.64ms p(95)=126.7ms  p(99.9)=175.88ms
     http_reqs......................: 286069  4695.16647/s
     iteration_duration.............: avg=49.97ms  min=1.29ms   med=41.73ms max=343.12ms p(90)=106.23ms p(95)=132.81ms p(99.9)=203.86ms
     iterations.....................: 285069  4678.753764/s
     success_rate...................: 100.00% ✓ 285069      ✗ 0     
     vus............................: 53      min=0         max=499 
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

     checks.........................: 100.00% ✓ 848130      ✗ 0     
     data_received..................: 25 GB   408 MB/s
     data_sent......................: 341 MB  5.6 MB/s
     http_req_blocked...............: avg=81.65µs  min=992ns    med=2.71µs  max=147.88ms p(90)=4.3µs    p(95)=5.43µs   p(99.9)=32.1ms  
     http_req_connecting............: avg=76.91µs  min=0s       med=0s      max=147.59ms p(90)=0s       p(95)=0s       p(99.9)=31.29ms 
     http_req_duration..............: avg=48.31ms  min=618.7µs  med=40.42ms max=267.62ms p(90)=102.19ms p(95)=126.56ms p(99.9)=190.78ms
       { expected_response:true }...: avg=48.31ms  min=618.7µs  med=40.42ms max=267.62ms p(90)=102.19ms p(95)=126.56ms p(99.9)=190.78ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 283710
     http_req_receiving.............: avg=364.76µs min=24.54µs  med=54.92µs max=143.74ms p(90)=216.78µs p(95)=378.26µs p(99.9)=49.78ms 
     http_req_sending...............: avg=160.19µs min=3.96µs   med=9.36µs  max=134.64ms p(90)=17.26µs  p(95)=120.07µs p(99.9)=29.23ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.79ms  min=577.18µs med=40.06ms max=261.05ms p(90)=100.9ms  p(95)=125.17ms p(99.9)=185.12ms
     http_reqs......................: 283710  4666.252462/s
     iteration_duration.............: avg=50.38ms  min=1.12ms   med=41.57ms max=376.15ms p(90)=107.59ms p(95)=132.97ms p(99.9)=208.47ms
     iterations.....................: 282710  4649.805201/s
     success_rate...................: 100.00% ✓ 282710      ✗ 0     
     vus............................: 94      min=50        max=500 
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

     checks.........................: 100.00% ✓ 305856      ✗ 0     
     data_received..................: 9.0 GB  145 MB/s
     data_sent......................: 124 MB  2.0 MB/s
     http_req_blocked...............: avg=5.06µs   min=862ns   med=2.35µs   max=13.21ms  p(90)=4.02µs   p(95)=5.01µs   p(99.9)=261.38µs
     http_req_connecting............: avg=2.12µs   min=0s      med=0s       max=13.15ms  p(90)=0s       p(95)=0s       p(99.9)=205.2µs 
     http_req_duration..............: avg=138.44ms min=1.54ms  med=110.9ms  max=1.02s    p(90)=292.35ms p(95)=359.74ms p(99.9)=695.23ms
       { expected_response:true }...: avg=138.44ms min=1.54ms  med=110.9ms  max=1.02s    p(90)=292.35ms p(95)=359.74ms p(99.9)=695.23ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 102952
     http_req_receiving.............: avg=73.3µs   min=26.52µs med=56µs     max=20.02ms  p(90)=92.51µs  p(95)=111.02µs p(99.9)=2.04ms  
     http_req_sending...............: avg=34.52µs  min=4.7µs   med=10.56µs  max=131.77ms p(90)=17.45µs  p(95)=21.54µs  p(99.9)=4.03ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=138.33ms min=1.48ms  med=110.79ms max=1.02s    p(90)=292.25ms p(95)=359.61ms p(99.9)=695.15ms
     http_reqs......................: 102952  1663.35594/s
     iteration_duration.............: avg=140.03ms min=5.38ms  med=112.53ms max=1.03s    p(90)=293.66ms p(95)=360.87ms p(99.9)=696.27ms
     iterations.....................: 101952  1647.199324/s
     success_rate...................: 100.00% ✓ 101952      ✗ 0     
     vus............................: 52      min=0         max=499 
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

     checks.........................: 100.00% ✓ 245676      ✗ 0    
     data_received..................: 7.3 GB  117 MB/s
     data_sent......................: 100 MB  1.6 MB/s
     http_req_blocked...............: avg=5.91µs   min=1.07µs  med=2.6µs    max=27.84ms  p(90)=4.18µs   p(95)=5.07µs   p(99.9)=437.91µs
     http_req_connecting............: avg=2.71µs   min=0s      med=0s       max=27.78ms  p(90)=0s       p(95)=0s       p(99.9)=386.96µs
     http_req_duration..............: avg=172.08ms min=1.82ms  med=170.25ms max=526ms    p(90)=326.38ms p(95)=349.81ms p(99.9)=425.02ms
       { expected_response:true }...: avg=172.08ms min=1.82ms  med=170.25ms max=526ms    p(90)=326.38ms p(95)=349.81ms p(99.9)=425.02ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 82892
     http_req_receiving.............: avg=75.11µs  min=29.06µs med=61.38µs  max=29.37ms  p(90)=96.29µs  p(95)=111.55µs p(99.9)=1.13ms  
     http_req_sending...............: avg=30.71µs  min=4.88µs  med=10.84µs  max=115.3ms  p(90)=16.16µs  p(95)=19.35µs  p(99.9)=3.68ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=171.97ms min=1.76ms  med=170.13ms max=525.92ms p(90)=326.24ms p(95)=349.73ms p(99.9)=424.96ms
     http_reqs......................: 82892   1332.048609/s
     iteration_duration.............: avg=174.42ms min=5ms     med=172.78ms max=526.18ms p(90)=327.15ms p(95)=350.47ms p(99.9)=425.39ms
     iterations.....................: 81892   1315.978921/s
     success_rate...................: 100.00% ✓ 81892       ✗ 0    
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

     checks.........................: 100.00% ✓ 104310     ✗ 0    
     data_received..................: 3.1 GB  49 MB/s
     data_sent......................: 43 MB   671 kB/s
     http_req_blocked...............: avg=8.63µs   min=1.24µs  med=3.08µs   max=8.43ms   p(90)=4.75µs   p(95)=5.8µs    p(99.9)=1.5ms   
     http_req_connecting............: avg=4.64µs   min=0s      med=0s       max=8.35ms   p(90)=0s       p(95)=0s       p(99.9)=1.48ms  
     http_req_duration..............: avg=401.01ms min=3.27ms  med=371.42ms max=1.66s    p(90)=794.52ms p(95)=862.26ms p(99.9)=1.29s   
       { expected_response:true }...: avg=401.01ms min=3.27ms  med=371.42ms max=1.66s    p(90)=794.52ms p(95)=862.26ms p(99.9)=1.29s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 35770
     http_req_receiving.............: avg=83.72µs  min=30.15µs med=70.26µs  max=177.24ms p(90)=106.18µs p(95)=120.12µs p(99.9)=818.59µs
     http_req_sending...............: avg=38.96µs  min=5.45µs  med=13.77µs  max=221.47ms p(90)=19.88µs  p(95)=22.48µs  p(99.9)=2.53ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=400.89ms min=3.19ms  med=371.34ms max=1.66s    p(90)=794.43ms p(95)=862.18ms p(99.9)=1.29s   
     http_reqs......................: 35770   558.86241/s
     iteration_duration.............: avg=412.78ms min=22.95ms med=384.6ms  max=1.66s    p(90)=797.6ms  p(95)=865.29ms p(99.9)=1.3s    
     iterations.....................: 34770   543.238636/s
     success_rate...................: 100.00% ✓ 34770      ✗ 0    
     vus............................: 57      min=0        max=498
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

     checks.........................: 100.00% ✓ 52095      ✗ 0    
     data_received..................: 1.6 GB  24 MB/s
     data_sent......................: 22 MB   330 kB/s
     http_req_blocked...............: avg=14.34µs  min=1.24µs  med=3.5µs    max=11.05ms p(90)=5.28µs   p(95)=6.73µs   p(99.9)=2.02ms
     http_req_connecting............: avg=8.79µs   min=0s      med=0s       max=10.97ms p(90)=0s       p(95)=0s       p(99.9)=1.93ms
     http_req_duration..............: avg=789.58ms min=5.11ms  med=712.24ms max=3.93s   p(90)=1.57s    p(95)=1.84s    p(99.9)=3.28s 
       { expected_response:true }...: avg=789.58ms min=5.11ms  med=712.24ms max=3.93s   p(90)=1.57s    p(95)=1.84s    p(99.9)=3.28s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 18365
     http_req_receiving.............: avg=92.94µs  min=36.04µs med=85.15µs  max=7.66ms  p(90)=122.56µs p(95)=138.23µs p(99.9)=1.1ms 
     http_req_sending...............: avg=32.9µs   min=5.88µs  med=16.67µs  max=29.78ms p(90)=22.28µs  p(95)=25.55µs  p(99.9)=3.29ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=789.46ms min=5.01ms  med=712.16ms max=3.93s   p(90)=1.57s    p(95)=1.84s    p(99.9)=3.28s 
     http_reqs......................: 18365   274.916167/s
     iteration_duration.............: avg=835.12ms min=23.85ms med=771.75ms max=3.93s   p(90)=1.59s    p(95)=1.86s    p(99.9)=3.31s 
     iterations.....................: 17365   259.946596/s
     success_rate...................: 100.00% ✓ 17365      ✗ 0    
     vus............................: 102     min=0        max=500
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

     checks.........................: 100.00% ✓ 46602      ✗ 0    
     data_received..................: 1.4 GB  21 MB/s
     data_sent......................: 20 MB   290 kB/s
     http_req_blocked...............: avg=10.68µs  min=1.26µs  med=3.36µs   max=10.22ms p(90)=5.04µs   p(95)=6.65µs   p(99.9)=896.89µs
     http_req_connecting............: avg=5.67µs   min=0s      med=0s       max=10.15ms p(90)=0s       p(95)=0s       p(99.9)=874.48µs
     http_req_duration..............: avg=876.92ms min=7.56ms  med=807.35ms max=2.8s    p(90)=1.77s    p(95)=1.89s    p(99.9)=2.54s   
       { expected_response:true }...: avg=876.92ms min=7.56ms  med=807.35ms max=2.8s    p(90)=1.77s    p(95)=1.89s    p(99.9)=2.54s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 16534
     http_req_receiving.............: avg=93.73µs  min=33.33µs med=85.08µs  max=25.7ms  p(90)=123.63µs p(95)=140.04µs p(99.9)=939.71µs
     http_req_sending...............: avg=24.96µs  min=5.49µs  med=16.4µs   max=7.81ms  p(90)=21.55µs  p(95)=25.13µs  p(99.9)=2.1ms   
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=876.8ms  min=7.47ms  med=807.27ms max=2.8s    p(90)=1.77s    p(95)=1.89s    p(99.9)=2.54s   
     http_reqs......................: 16534   241.614294/s
     iteration_duration.............: avg=933.3ms  min=32.68ms med=873.35ms max=2.8s    p(90)=1.78s    p(95)=1.9s     p(99.9)=2.55s   
     iterations.....................: 15534   227.001116/s
     success_rate...................: 100.00% ✓ 15534      ✗ 0    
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

