## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.2 | 5,065 | 5,163 | 5,026 | 1.1% | 358 MB | 72.4 KB |  |
| nitro-router-fed | 16.8.2 | 5,030 | 5,040 | 5,014 | 0.2% | 130 MB | 26.5 KB |  |
| fusion-aot-11 | 16.8.2 | 5,010 | 5,034 | 4,988 | 0.3% | 100 MB | 20.5 KB |  |
| nitro-router | 16.8.2 | 5,006 | 5,030 | 4,986 | 0.4% | 129 MB | 26.4 KB |  |
| fusion-fed-net-11 | 16.8.2 | 5,005 | 5,020 | 4,998 | 0.2% | 367 MB | 75.1 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 4,914 | 4,938 | 4,887 | 0.4% | 98 MB | 20.4 KB |  |
| hive-router-nightly | v0.4.0-nightly.55f53b5e | 4,754 | 4,760 | 4,728 | 0.3% | 123 MB | 26.5 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,699 | 4,702 | 4,676 | 0.2% | 2,291 MB | 499.3 KB |  |
| hive-router | v0.3.27 | 4,640 | 4,734 | 4,629 | 0.9% | 125 MB | 27.6 KB |  |
| caliban | 3.2.1 | 1,645 | 1,646 | 1,639 | 0.2% | 11,203 MB | 6,974.1 KB |  |
| cosmo | 0.382.0 | 1,373 | 1,375 | 1,372 | 0.1% | 660 MB | 491.9 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 972 | 975 | 969 | 0.3% | 2,442 MB | 2,572.6 KB |  |
| hive-gateway | 3.1.0 | 331 | 332 | 329 | 0.4% | 3,150 MB | 9,743.5 KB |  |
| apollo-gateway | 2.14.5 | 242 | 243 | 241 | 0.3% | 2,385 MB | 10,092.6 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (2579 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.b599dcc2 | — | — | — | — | — | — | non-compatible response (4140 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (291320 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 920013      ✗ 0     
     data_received..................: 27 GB   443 MB/s
     data_sent......................: 370 MB  6.1 MB/s
     http_req_blocked...............: avg=77.32µs  min=891ns    med=2.5µs   max=171.06ms p(90)=3.84µs   p(95)=4.87µs   p(99.9)=30.04ms 
     http_req_connecting............: avg=73.01µs  min=0s       med=0s      max=154.68ms p(90)=0s       p(95)=0s       p(99.9)=29.42ms 
     http_req_duration..............: avg=43.75ms  min=568.5µs  med=37.4ms  max=321.56ms p(90)=90.15ms  p(95)=112.09ms p(99.9)=171.3ms 
       { expected_response:true }...: avg=43.75ms  min=568.5µs  med=37.4ms  max=321.56ms p(90)=90.15ms  p(95)=112.09ms p(99.9)=171.3ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 307671
     http_req_receiving.............: avg=438.06µs min=26.26µs  med=53.41µs max=177.74ms p(90)=200.38µs p(95)=338.16µs p(99.9)=55.88ms 
     http_req_sending...............: avg=171.11µs min=3.87µs   med=8.78µs  max=205.38ms p(90)=15.62µs  p(95)=109.36µs p(99.9)=31.16ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.14ms  min=519.9µs  med=37.01ms max=321.48ms p(90)=88.68ms  p(95)=110.37ms p(99.9)=161.77ms
     http_reqs......................: 307671  5065.496886/s
     iteration_duration.............: avg=46.44ms  min=889.77µs med=38.72ms max=341.13ms p(90)=98.15ms  p(95)=121.74ms p(99.9)=193.62ms
     iterations.....................: 306671  5049.032881/s
     success_rate...................: 100.00% ✓ 306671      ✗ 0     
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

     checks.........................: 100.00% ✓ 913977      ✗ 0     
     data_received..................: 27 GB   440 MB/s
     data_sent......................: 367 MB  6.0 MB/s
     http_req_blocked...............: avg=78.18µs  min=841ns    med=2.53µs  max=157.75ms p(90)=3.93µs   p(95)=5.04µs   p(99.9)=30.85ms 
     http_req_connecting............: avg=73.95µs  min=0s       med=0s      max=157.71ms p(90)=0s       p(95)=0s       p(99.9)=29.23ms 
     http_req_duration..............: avg=43.89ms  min=595.21µs med=37.95ms max=265.87ms p(90)=89.75ms  p(95)=111.31ms p(99.9)=167.95ms
       { expected_response:true }...: avg=43.89ms  min=595.21µs med=37.95ms max=265.87ms p(90)=89.75ms  p(95)=111.31ms p(99.9)=167.95ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 305659
     http_req_receiving.............: avg=385.17µs min=25.11µs  med=52.63µs max=155.41ms p(90)=192.71µs p(95)=338.63µs p(99.9)=49.82ms 
     http_req_sending...............: avg=173.32µs min=4.02µs   med=8.99µs  max=243.27ms p(90)=16.09µs  p(95)=109.3µs  p(99.9)=29.76ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.33ms  min=557.38µs med=37.54ms max=254.31ms p(90)=88.48ms  p(95)=109.86ms p(99.9)=162.52ms
     http_reqs......................: 305659  5030.098932/s
     iteration_duration.............: avg=46.75ms  min=974.74µs med=39.1ms  max=305.63ms p(90)=98.3ms   p(95)=121.27ms p(99.9)=210.84ms
     iterations.....................: 304659  5013.642361/s
     success_rate...................: 100.00% ✓ 304659      ✗ 0     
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

     checks.........................: 100.00% ✓ 910347      ✗ 0     
     data_received..................: 27 GB   438 MB/s
     data_sent......................: 366 MB  6.0 MB/s
     http_req_blocked...............: avg=83.02µs  min=831ns    med=2.52µs  max=159.4ms  p(90)=3.92µs   p(95)=5.01µs   p(99.9)=37.23ms 
     http_req_connecting............: avg=78.87µs  min=0s       med=0s      max=159.32ms p(90)=0s       p(95)=0s       p(99.9)=35.45ms 
     http_req_duration..............: avg=43.74ms  min=577.98µs med=37.48ms max=235.68ms p(90)=89.38ms  p(95)=111.82ms p(99.9)=171.42ms
       { expected_response:true }...: avg=43.74ms  min=577.98µs med=37.48ms max=235.68ms p(90)=89.38ms  p(95)=111.82ms p(99.9)=171.42ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 304449
     http_req_receiving.............: avg=421.47µs min=22.62µs  med=52.44µs max=147.9ms  p(90)=200.17µs p(95)=336.38µs p(99.9)=54.16ms 
     http_req_sending...............: avg=175.2µs  min=3.95µs   med=8.97µs  max=91.27ms  p(90)=16µs     p(95)=108.84µs p(99.9)=32.04ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.14ms  min=537.43µs med=37.06ms max=231.98ms p(90)=87.97ms  p(95)=110.26ms p(99.9)=163.79ms
     http_reqs......................: 304449  5010.24307/s
     iteration_duration.............: avg=46.94ms  min=899.8µs  med=38.94ms max=323.65ms p(90)=99.18ms  p(95)=123.77ms p(99.9)=205.43ms
     iterations.....................: 303449  4993.786313/s
     success_rate...................: 100.00% ✓ 303449      ✗ 0     
     vus............................: 90      min=50        max=497 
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

     checks.........................: 100.00% ✓ 909414      ✗ 0     
     data_received..................: 27 GB   438 MB/s
     data_sent......................: 365 MB  6.0 MB/s
     http_req_blocked...............: avg=78.36µs  min=932ns    med=2.54µs  max=149.19ms p(90)=3.89µs   p(95)=4.96µs   p(99.9)=32.28ms 
     http_req_connecting............: avg=74.53µs  min=0s       med=0s      max=149.13ms p(90)=0s       p(95)=0s       p(99.9)=32.09ms 
     http_req_duration..............: avg=44.16ms  min=595.57µs med=37.86ms max=314.3ms  p(90)=91.36ms  p(95)=113.15ms p(99.9)=169.9ms 
       { expected_response:true }...: avg=44.16ms  min=595.57µs med=37.86ms max=314.3ms  p(90)=91.36ms  p(95)=113.15ms p(99.9)=169.9ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 304138
     http_req_receiving.............: avg=411.38µs min=25.04µs  med=52.7µs  max=174.25ms p(90)=202.53µs p(95)=341.38µs p(99.9)=56.49ms 
     http_req_sending...............: avg=181.68µs min=3.95µs   med=9.14µs  max=215.81ms p(90)=16.36µs  p(95)=109.87µs p(99.9)=32.89ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.57ms  min=555.28µs med=37.43ms max=305.67ms p(90)=89.87ms  p(95)=111.57ms p(99.9)=161.06ms
     http_reqs......................: 304138  5006.058496/s
     iteration_duration.............: avg=46.98ms  min=874.51µs med=39.01ms max=324.69ms p(90)=99.45ms  p(95)=124.46ms p(99.9)=202.77ms
     iterations.....................: 303138  4989.59867/s
     success_rate...................: 100.00% ✓ 303138      ✗ 0     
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

     checks.........................: 100.00% ✓ 909195      ✗ 0     
     data_received..................: 27 GB   438 MB/s
     data_sent......................: 365 MB  6.0 MB/s
     http_req_blocked...............: avg=81.08µs  min=842ns    med=2.55µs  max=156.52ms p(90)=3.9µs    p(95)=4.93µs   p(99.9)=33.3ms  
     http_req_connecting............: avg=77.35µs  min=0s       med=0s      max=156.42ms p(90)=0s       p(95)=0s       p(99.9)=32.92ms 
     http_req_duration..............: avg=43.94ms  min=584.76µs med=37.64ms max=328.95ms p(90)=89.42ms  p(95)=111.57ms p(99.9)=167.01ms
       { expected_response:true }...: avg=43.94ms  min=584.76µs med=37.64ms max=328.95ms p(90)=89.42ms  p(95)=111.57ms p(99.9)=167.01ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 304065
     http_req_receiving.............: avg=395.97µs min=25.1µs   med=53.07µs max=182.89ms p(90)=197.45µs p(95)=338.45µs p(99.9)=51.93ms 
     http_req_sending...............: avg=183.66µs min=3.93µs   med=9.02µs  max=222.35ms p(90)=16.17µs  p(95)=111.48µs p(99.9)=32.97ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.36ms  min=542µs    med=37.23ms max=319.31ms p(90)=88.05ms  p(95)=110.02ms p(99.9)=161.78ms
     http_reqs......................: 304065  5005.490235/s
     iteration_duration.............: avg=46.99ms  min=860.81µs med=38.88ms max=347.11ms p(90)=98.79ms  p(95)=123.57ms p(99.9)=212.7ms 
     iterations.....................: 303065  4989.028326/s
     success_rate...................: 100.00% ✓ 303065      ✗ 0     
     vus............................: 90      min=50        max=500 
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

     checks.........................: 100.00% ✓ 893139      ✗ 0     
     data_received..................: 26 GB   430 MB/s
     data_sent......................: 359 MB  5.9 MB/s
     http_req_blocked...............: avg=80.87µs  min=902ns    med=2.67µs  max=158.34ms p(90)=4.11µs   p(95)=5.26µs   p(99.9)=33.15ms 
     http_req_connecting............: avg=76.66µs  min=0s       med=0s      max=158.3ms  p(90)=0s       p(95)=0s       p(99.9)=32.1ms  
     http_req_duration..............: avg=44.92ms  min=605.1µs  med=38.41ms max=317.27ms p(90)=92.66ms  p(95)=114.38ms p(99.9)=168.36ms
       { expected_response:true }...: avg=44.92ms  min=605.1µs  med=38.41ms max=317.27ms p(90)=92.66ms  p(95)=114.38ms p(99.9)=168.36ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 298713
     http_req_receiving.............: avg=376.57µs min=24.63µs  med=54.68µs max=153.92ms p(90)=196.78µs p(95)=337.82µs p(99.9)=48.14ms 
     http_req_sending...............: avg=170.5µs  min=3.91µs   med=9.27µs  max=130.62ms p(90)=16.49µs  p(95)=111.04µs p(99.9)=31.67ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=44.38ms  min=558.38µs med=38.02ms max=316.67ms p(90)=91.35ms  p(95)=112.87ms p(99.9)=163.88ms
     http_reqs......................: 298713  4914.617476/s
     iteration_duration.............: avg=47.84ms  min=892.3µs  med=39.91ms max=338.45ms p(90)=101.22ms p(95)=123.72ms p(99.9)=198.27ms
     iterations.....................: 297713  4898.164836/s
     success_rate...................: 100.00% ✓ 297713      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.4.0-nightly.55f53b5e)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 865290      ✗ 0     
     data_received..................: 25 GB   416 MB/s
     data_sent......................: 348 MB  5.7 MB/s
     http_req_blocked...............: avg=63.83µs  min=791ns    med=2.17µs  max=132.24ms p(90)=3.92µs   p(95)=5.15µs   p(99.9)=22.57ms 
     http_req_connecting............: avg=60.12µs  min=0s       med=0s      max=132.18ms p(90)=0s       p(95)=0s       p(99.9)=22.07ms 
     http_req_duration..............: avg=47.31ms  min=690.81µs med=39.55ms max=262.47ms p(90)=100.32ms p(95)=124.57ms p(99.9)=174.47ms
       { expected_response:true }...: avg=47.31ms  min=690.81µs med=39.55ms max=262.47ms p(90)=100.32ms p(95)=124.57ms p(99.9)=174.47ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 289430
     http_req_receiving.............: avg=315.71µs min=23.62µs  med=52.28µs max=115.47ms p(90)=204.64µs p(95)=362.73µs p(99.9)=43.97ms 
     http_req_sending...............: avg=151.08µs min=4.07µs   med=8.86µs  max=175.87ms p(90)=17.51µs  p(95)=117.7µs  p(99.9)=26.33ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.85ms  min=637.62µs med=39.23ms max=258.68ms p(90)=99.17ms  p(95)=123.36ms p(99.9)=171.24ms
     http_reqs......................: 289430  4754.083463/s
     iteration_duration.............: avg=49.38ms  min=1.22ms   med=40.59ms max=312.34ms p(90)=105.36ms p(95)=131.84ms p(99.9)=202.68ms
     iterations.....................: 288430  4737.657786/s
     success_rate...................: 100.00% ✓ 288430      ✗ 0     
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

     checks.........................: 100.00% ✓ 854577      ✗ 0     
     data_received..................: 25 GB   411 MB/s
     data_sent......................: 343 MB  5.6 MB/s
     http_req_blocked...............: avg=80.22µs  min=1.03µs   med=2.82µs  max=183.88ms p(90)=4.37µs   p(95)=5.52µs   p(99.9)=34.11ms 
     http_req_connecting............: avg=75.35µs  min=0s       med=0s      max=183.8ms  p(90)=0s       p(95)=0s       p(99.9)=32.63ms 
     http_req_duration..............: avg=46.94ms  min=653.32µs med=39.48ms max=299.28ms p(90)=98.24ms  p(95)=121.7ms  p(99.9)=193.03ms
       { expected_response:true }...: avg=46.94ms  min=653.32µs med=39.48ms max=299.28ms p(90)=98.24ms  p(95)=121.7ms  p(99.9)=193.03ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 285859
     http_req_receiving.............: avg=402.05µs min=23.94µs  med=55.25µs max=208.62ms p(90)=216.16µs p(95)=371.32µs p(99.9)=57.08ms 
     http_req_sending...............: avg=184.13µs min=3.98µs   med=9.62µs  max=156.29ms p(90)=17.54µs  p(95)=120.03µs p(99.9)=32.93ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.36ms  min=598.53µs med=39.1ms  max=298.67ms p(90)=96.86ms  p(95)=120.1ms  p(99.9)=185.61ms
     http_reqs......................: 285859  4699.84929/s
     iteration_duration.............: avg=50ms     min=978.42µs med=40.84ms max=357.65ms p(90)=105.69ms p(95)=131.75ms p(99.9)=230.58ms
     iterations.....................: 284859  4683.408145/s
     success_rate...................: 100.00% ✓ 284859      ✗ 0     
     vus............................: 94      min=50        max=500 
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

     checks.........................: 100.00% ✓ 845016      ✗ 0     
     data_received..................: 25 GB   406 MB/s
     data_sent......................: 340 MB  5.6 MB/s
     http_req_blocked...............: avg=69.73µs  min=952ns    med=2.58µs  max=131.06ms p(90)=4.13µs   p(95)=5.31µs   p(99.9)=25.52ms 
     http_req_connecting............: avg=65.73µs  min=0s       med=0s      max=130.76ms p(90)=0s       p(95)=0s       p(99.9)=25ms    
     http_req_duration..............: avg=48.35ms  min=709.38µs med=40.61ms max=387.74ms p(90)=102.63ms p(95)=126.7ms  p(99.9)=182.95ms
       { expected_response:true }...: avg=48.35ms  min=709.38µs med=40.61ms max=387.74ms p(90)=102.63ms p(95)=126.7ms  p(99.9)=182.95ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 282672
     http_req_receiving.............: avg=357.41µs min=23.67µs  med=54.56µs max=140.2ms  p(90)=218.89µs p(95)=380.24µs p(99.9)=51.44ms 
     http_req_sending...............: avg=154.51µs min=3.8µs    med=9.1µs   max=341.31ms p(90)=17.44µs  p(95)=121.74µs p(99.9)=27.57ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.84ms  min=659.73µs med=40.3ms  max=387.27ms p(90)=101.46ms p(95)=125.32ms p(99.9)=176.79ms
     http_reqs......................: 282672  4640.246654/s
     iteration_duration.............: avg=50.57ms  min=1.2ms    med=41.68ms max=398.3ms  p(90)=107.17ms p(95)=134.55ms p(99.9)=218.71ms
     iterations.....................: 281672  4623.830997/s
     success_rate...................: 100.00% ✓ 281672      ✗ 0     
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

     checks.........................: 100.00% ✓ 302793      ✗ 0     
     data_received..................: 8.9 GB  144 MB/s
     data_sent......................: 122 MB  2.0 MB/s
     http_req_blocked...............: avg=4.8µs    min=942ns   med=2.26µs   max=27.1ms   p(90)=3.9µs    p(95)=4.91µs   p(99.9)=229.95µs
     http_req_connecting............: avg=1.96µs   min=0s      med=0s       max=27.04ms  p(90)=0s       p(95)=0s       p(99.9)=172.18µs
     http_req_duration..............: avg=139.85ms min=1.63ms  med=113ms    max=927.29ms p(90)=298.12ms p(95)=357.62ms p(99.9)=649.08ms
       { expected_response:true }...: avg=139.85ms min=1.63ms  med=113ms    max=927.29ms p(90)=298.12ms p(95)=357.62ms p(99.9)=649.08ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 101931
     http_req_receiving.............: avg=72.46µs  min=25.57µs med=56.32µs  max=76.12ms  p(90)=91.47µs  p(95)=107.85µs p(99.9)=1.91ms  
     http_req_sending...............: avg=32.65µs  min=4.65µs  med=10.45µs  max=121.31ms p(90)=16.54µs  p(95)=20.64µs  p(99.9)=3.91ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=139.75ms min=1.59ms  med=112.9ms  max=927.22ms p(90)=298.03ms p(95)=357.55ms p(99.9)=649.02ms
     http_reqs......................: 101931  1645.304139/s
     iteration_duration.............: avg=141.46ms min=6.04ms  med=114.75ms max=927.45ms p(90)=299.17ms p(95)=358.71ms p(99.9)=650.36ms
     iterations.....................: 100931  1629.162787/s
     success_rate...................: 100.00% ✓ 100931      ✗ 0     
     vus............................: 55      min=0         max=499 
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

     checks.........................: 100.00% ✓ 253479      ✗ 0    
     data_received..................: 7.5 GB  120 MB/s
     data_sent......................: 103 MB  1.6 MB/s
     http_req_blocked...............: avg=5.06µs   min=912ns   med=2.28µs   max=10.31ms  p(90)=3.94µs   p(95)=4.87µs   p(99.9)=351.31µs
     http_req_connecting............: avg=2.17µs   min=0s      med=0s       max=10.16ms  p(90)=0s       p(95)=0s       p(99.9)=245.29µs
     http_req_duration..............: avg=166.82ms min=1.81ms  med=165.08ms max=494.45ms p(90)=316.92ms p(95)=340.31ms p(99.9)=417.25ms
       { expected_response:true }...: avg=166.82ms min=1.81ms  med=165.08ms max=494.45ms p(90)=316.92ms p(95)=340.31ms p(99.9)=417.25ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 85493
     http_req_receiving.............: avg=70.84µs  min=26.91µs med=57.26µs  max=43.57ms  p(90)=93.41µs  p(95)=108.56µs p(99.9)=1.19ms  
     http_req_sending...............: avg=29.36µs  min=5.05µs  med=10.45µs  max=138.56ms p(90)=16.67µs  p(95)=20.03µs  p(99.9)=3.21ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=166.72ms min=1.75ms  med=164.97ms max=494.37ms p(90)=316.83ms p(95)=340.22ms p(99.9)=417.17ms
     http_reqs......................: 85493   1373.849396/s
     iteration_duration.............: avg=169.01ms min=5.17ms  med=167.65ms max=494.59ms p(90)=317.68ms p(95)=340.98ms p(99.9)=417.61ms
     iterations.....................: 84493   1357.779667/s
     success_rate...................: 100.00% ✓ 84493       ✗ 0    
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

     checks.........................: 100.00% ✓ 179925     ✗ 0    
     data_received..................: 5.3 GB  85 MB/s
     data_sent......................: 73 MB   1.2 MB/s
     http_req_blocked...............: avg=4.93µs   min=942ns   med=2.08µs   max=6.31ms   p(90)=3.66µs   p(95)=4.51µs   p(99.9)=501.04µs
     http_req_connecting............: avg=2.12µs   min=0s      med=0s       max=6.24ms   p(90)=0s       p(95)=0s       p(99.9)=440.92µs
     http_req_duration..............: avg=234.26ms min=2.13ms  med=220.76ms max=907.68ms p(90)=444.71ms p(95)=488.04ms p(99.9)=688.19ms
       { expected_response:true }...: avg=234.26ms min=2.13ms  med=220.76ms max=907.68ms p(90)=444.71ms p(95)=488.04ms p(99.9)=688.19ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 60975
     http_req_receiving.............: avg=73.56µs  min=26.94µs med=55.11µs  max=141.75ms p(90)=90.82µs  p(95)=104.02µs p(99.9)=1.38ms  
     http_req_sending...............: avg=23.21µs  min=4.71µs  med=10.17µs  max=63.18ms  p(90)=17.46µs  p(95)=19.97µs  p(99.9)=2.55ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=234.16ms min=2.07ms  med=220.68ms max=907.62ms p(90)=444.6ms  p(95)=487.93ms p(99.9)=688.08ms
     http_reqs......................: 60975   972.18191/s
     iteration_duration.............: avg=238.38ms min=8.49ms  med=225.61ms max=907.84ms p(90)=445.91ms p(95)=489.24ms p(99.9)=691.41ms
     iterations.....................: 59975   956.237967/s
     success_rate...................: 100.00% ✓ 59975      ✗ 0    
     vus............................: 91      min=0        max=500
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

     checks.........................: 100.00% ✓ 63081      ✗ 0    
     data_received..................: 1.9 GB  29 MB/s
     data_sent......................: 26 MB   398 kB/s
     http_req_blocked...............: avg=11.28µs  min=1.11µs  med=2.88µs   max=6.52ms  p(90)=4.62µs   p(95)=5.78µs   p(99.9)=1.88ms  
     http_req_connecting............: avg=7.1µs    min=0s      med=0s       max=6.46ms  p(90)=0s       p(95)=0s       p(99.9)=1.86ms  
     http_req_duration..............: avg=655.79ms min=5.2ms   med=608.19ms max=3.53s   p(90)=1.28s    p(95)=1.43s    p(99.9)=2.49s   
       { expected_response:true }...: avg=655.79ms min=5.2ms   med=608.19ms max=3.53s   p(90)=1.28s    p(95)=1.43s    p(99.9)=2.49s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 22027
     http_req_receiving.............: avg=88.17µs  min=31.78µs med=81.09µs  max=9.06ms  p(90)=118.89µs p(95)=133.89µs p(99.9)=880.01µs
     http_req_sending...............: avg=28.95µs  min=5.16µs  med=15.16µs  max=87.29ms p(90)=20.85µs  p(95)=23.65µs  p(99.9)=3.34ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=655.68ms min=5.1ms   med=608.11ms max=3.53s   p(90)=1.28s    p(95)=1.43s    p(99.9)=2.49s   
     http_reqs......................: 22027   331.927946/s
     iteration_duration.............: avg=687.1ms  min=30.68ms med=642.96ms max=3.54s   p(90)=1.29s    p(95)=1.44s    p(99.9)=2.51s   
     iterations.....................: 21027   316.858806/s
     success_rate...................: 100.00% ✓ 21027      ✗ 0    
     vus............................: 74      min=0        max=499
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

     checks.........................: 100.00% ✓ 46860      ✗ 0    
     data_received..................: 1.5 GB  21 MB/s
     data_sent......................: 20 MB   292 kB/s
     http_req_blocked...............: avg=15.53µs  min=1.25µs  med=3.5µs    max=22.03ms  p(90)=5.29µs   p(95)=6.85µs   p(99.9)=2.28ms
     http_req_connecting............: avg=10.33µs  min=0s      med=0s       max=21.81ms  p(90)=0s       p(95)=0s       p(99.9)=2.26ms
     http_req_duration..............: avg=873.28ms min=7.56ms  med=802.93ms max=2.75s    p(90)=1.77s    p(95)=1.86s    p(99.9)=2.48s 
       { expected_response:true }...: avg=873.28ms min=7.56ms  med=802.93ms max=2.75s    p(90)=1.77s    p(95)=1.86s    p(99.9)=2.48s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 16620
     http_req_receiving.............: avg=95.14µs  min=33.76µs med=87.62µs  max=9.07ms   p(90)=125.04µs p(95)=141.63µs p(99.9)=1.03ms
     http_req_sending...............: avg=43.18µs  min=5.89µs  med=17.13µs  max=128.25ms p(90)=22.71µs  p(95)=26.21µs  p(99.9)=2.47ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=873.14ms min=7.47ms  med=802.84ms max=2.75s    p(90)=1.77s    p(95)=1.86s    p(99.9)=2.47s 
     http_reqs......................: 16620   242.880358/s
     iteration_duration.............: avg=929.21ms min=41.46ms med=879.41ms max=2.75s    p(90)=1.78s    p(95)=1.87s    p(99.9)=2.49s 
     iterations.....................: 15620   228.266618/s
     success_rate...................: 100.00% ✓ 15620      ✗ 0    
     vus............................: 81      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

