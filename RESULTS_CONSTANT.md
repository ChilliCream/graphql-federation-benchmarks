## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.3 | 6,062 | 6,072 | 6,005 | 0.6% | 347 MB | 58.6 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 6,052 | 6,056 | 6,041 | 0.1% | 79 MB | 13.4 KB |  |
| nitro-router-fed | 16.8.3 | 6,046 | 6,062 | 6,040 | 0.2% | 112 MB | 19.0 KB |  |
| nitro-router | 16.8.3 | 6,037 | 6,062 | 6,008 | 0.4% | 107 MB | 18.1 KB |  |
| fusion-aot-11 | 16.8.3 | 5,950 | 5,960 | 5,922 | 0.3% | 83 MB | 14.2 KB |  |
| fusion-fed-net-11 | 16.8.3 | 5,894 | 5,940 | 5,857 | 0.5% | 342 MB | 59.5 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,477 | 5,487 | 5,400 | 0.7% | 2,321 MB | 433.9 KB |  |
| hive-router-nightly | v0.6.2-nightly.71ceeead | 5,310 | 5,324 | 5,289 | 0.3% | 83 MB | 15.9 KB |  |
| hive-router | v0.3.27 | 5,224 | 5,235 | 5,185 | 0.4% | 84 MB | 16.4 KB |  |
| grafbase | 0.53.5 | 1,927 | 1,931 | 1,922 | 0.2% | 95 MB | 50.7 KB |  |
| caliban | 3.2.1 | 1,855 | 1,857 | 1,852 | 0.1% | 6,399 MB | 3,532.2 KB |  |
| cosmo | 0.382.0 | 1,504 | 1,509 | 1,501 | 0.2% | 175 MB | 119.0 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 1,044 | 1,044 | 1,039 | 0.2% | 2,228 MB | 2,185.5 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.79fe2dd6 | 524 | 542 | 512 | 2.5% | 184 MB | 359.2 KB |  |
| apollo-router | v2.19.2 | 514 | 514 | 512 | 0.2% | 175 MB | 348.6 KB |  |
| hive-gateway | 3.1.0 | 369 | 371 | 366 | 0.6% | 3,115 MB | 8,643.6 KB |  |
| apollo-gateway | 2.14.5 | 275 | 276 | 274 | 0.3% | 2,095 MB | 7,801.5 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2183853     ✗ 0     
     data_received..................: 64 GB   531 MB/s
     data_sent......................: 875 MB  7.3 MB/s
     http_req_blocked...............: avg=2.82µs   min=901ns    med=2.25µs  max=13.83ms  p(90)=3.3µs   p(95)=3.91µs   p(99.9)=31.31µs
     http_req_connecting............: avg=120ns    min=0s       med=0s      max=3.43ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.03ms   min=625.19µs med=7.1ms   max=204.53ms p(90)=13.96ms p(95)=16.79ms  p(99.9)=29.11ms
       { expected_response:true }...: avg=8.03ms   min=625.19µs med=7.1ms   max=204.53ms p(90)=13.96ms p(95)=16.79ms  p(99.9)=29.11ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 728051
     http_req_receiving.............: avg=114.83µs min=23.88µs  med=47.22µs max=24.58ms  p(90)=86.65µs p(95)=188.79µs p(99.9)=9.58ms 
     http_req_sending...............: avg=49.56µs  min=4.28µs   med=8.27µs  max=66.97ms  p(90)=13.1µs  p(95)=91.16µs  p(99.9)=7.07ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.86ms   min=568.01µs med=6.98ms  max=204.08ms p(90)=13.67ms p(95)=16.42ms  p(99.9)=28.44ms
     http_reqs......................: 728051  6062.521951/s
     iteration_duration.............: avg=8.23ms   min=860.39µs med=7.29ms  max=347.27ms p(90)=14.18ms p(95)=17.02ms  p(99.9)=29.5ms 
     iterations.....................: 727951  6061.689245/s
     success_rate...................: 100.00% ✓ 727951      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2180130     ✗ 0     
     data_received..................: 64 GB   530 MB/s
     data_sent......................: 874 MB  7.3 MB/s
     http_req_blocked...............: avg=2.44µs   min=742ns    med=1.92µs  max=11.67ms  p(90)=2.91µs  p(95)=3.48µs   p(99.9)=26.89µs
     http_req_connecting............: avg=118ns    min=0s       med=0s      max=3.39ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.05ms   min=639.5µs  med=7.1ms   max=282.12ms p(90)=13.63ms p(95)=16.75ms  p(99.9)=29.64ms
       { expected_response:true }...: avg=8.05ms   min=639.5µs  med=7.1ms   max=282.12ms p(90)=13.63ms p(95)=16.75ms  p(99.9)=29.64ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 726810
     http_req_receiving.............: avg=103.62µs min=24.67µs  med=46.41µs max=39.38ms  p(90)=83.21µs p(95)=177.21µs p(99.9)=7.88ms 
     http_req_sending...............: avg=46.98µs  min=4.3µs    med=8.13µs  max=167.1ms  p(90)=12.9µs  p(95)=90.77µs  p(99.9)=6.07ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.89ms   min=567.42µs med=6.99ms  max=273.23ms p(90)=13.36ms p(95)=16.42ms  p(99.9)=28.8ms 
     http_reqs......................: 726810  6052.139749/s
     iteration_duration.............: avg=8.24ms   min=867.15µs med=7.29ms  max=292.77ms p(90)=13.84ms p(95)=16.98ms  p(99.9)=29.96ms
     iterations.....................: 726710  6051.30705/s
     success_rate...................: 100.00% ✓ 726710      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2178054     ✗ 0     
     data_received..................: 64 GB   529 MB/s
     data_sent......................: 873 MB  7.3 MB/s
     http_req_blocked...............: avg=3.43µs   min=772ns    med=1.91µs  max=88.36ms  p(90)=2.9µs   p(95)=3.45µs   p(99.9)=25.95µs
     http_req_connecting............: avg=1.09µs   min=0s       med=0s      max=88.32ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.06ms   min=623.97µs med=7.1ms   max=248.61ms p(90)=13.55ms p(95)=16.79ms  p(99.9)=29.58ms
       { expected_response:true }...: avg=8.06ms   min=623.97µs med=7.1ms   max=248.61ms p(90)=13.55ms p(95)=16.79ms  p(99.9)=29.58ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 726118
     http_req_receiving.............: avg=102.33µs min=22.9µs   med=46.39µs max=67.45ms  p(90)=83.14µs p(95)=177.71µs p(99.9)=8.09ms 
     http_req_sending...............: avg=46.77µs  min=3.96µs   med=8.11µs  max=202.73ms p(90)=12.82µs p(95)=90.4µs   p(99.9)=6.1ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.91ms   min=570.22µs med=6.99ms  max=224.08ms p(90)=13.27ms p(95)=16.45ms  p(99.9)=28.82ms
     http_reqs......................: 726118  6046.539456/s
     iteration_duration.............: avg=8.25ms   min=871.33µs med=7.29ms  max=291.09ms p(90)=13.76ms p(95)=17.01ms  p(99.9)=29.87ms
     iterations.....................: 726018  6045.706735/s
     success_rate...................: 100.00% ✓ 726018      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2174670     ✗ 0     
     data_received..................: 63 GB   528 MB/s
     data_sent......................: 872 MB  7.3 MB/s
     http_req_blocked...............: avg=2.64µs  min=791ns    med=1.86µs  max=81.22ms  p(90)=2.85µs  p(95)=3.4µs    p(99.9)=26.59µs
     http_req_connecting............: avg=369ns   min=0s       med=0s      max=80.42ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.07ms  min=629.4µs  med=7.14ms  max=269.47ms p(90)=13.58ms p(95)=16.79ms  p(99.9)=29.42ms
       { expected_response:true }...: avg=8.07ms  min=629.4µs  med=7.14ms  max=269.47ms p(90)=13.58ms p(95)=16.79ms  p(99.9)=29.42ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 724990
     http_req_receiving.............: avg=98.61µs min=25.71µs  med=45.55µs max=117.84ms p(90)=81.19µs p(95)=176.46µs p(99.9)=7.16ms 
     http_req_sending...............: avg=43.08µs min=4.46µs   med=8.01µs  max=34.08ms  p(90)=12.76µs p(95)=90.05µs  p(99.9)=5.58ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.93ms  min=585.01µs med=7.03ms  max=264.4ms  p(90)=13.33ms p(95)=16.48ms  p(99.9)=28.88ms
     http_reqs......................: 724990  6037.114533/s
     iteration_duration.............: avg=8.26ms  min=866.9µs  med=7.33ms  max=284.71ms p(90)=13.79ms p(95)=17.02ms  p(99.9)=29.7ms 
     iterations.....................: 724890  6036.281816/s
     success_rate...................: 100.00% ✓ 724890      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2143341     ✗ 0     
     data_received..................: 63 GB   521 MB/s
     data_sent......................: 859 MB  7.2 MB/s
     http_req_blocked...............: avg=4.39µs  min=731ns    med=1.97µs  max=182.43ms p(90)=3.06µs  p(95)=3.64µs   p(99.9)=26.29µs
     http_req_connecting............: avg=1.79µs  min=0s       med=0s      max=182.31ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.19ms  min=629.03µs med=7.25ms  max=273.74ms p(90)=13.77ms p(95)=17.03ms  p(99.9)=29.92ms
       { expected_response:true }...: avg=8.19ms  min=629.03µs med=7.25ms  max=273.74ms p(90)=13.77ms p(95)=17.03ms  p(99.9)=29.92ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 714547
     http_req_receiving.............: avg=97.91µs min=25.23µs  med=45.81µs max=61.32ms  p(90)=82.54µs p(95)=182.15µs p(99.9)=6.99ms 
     http_req_sending...............: avg=46.36µs min=4.15µs   med=8.11µs  max=127.85ms p(90)=13.05µs p(95)=92.85µs  p(99.9)=5.62ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.05ms  min=584.61µs med=7.14ms  max=145.89ms p(90)=13.52ms p(95)=16.73ms  p(99.9)=29.44ms
     http_reqs......................: 714547  5950.355358/s
     iteration_duration.............: avg=8.38ms  min=893.43µs med=7.43ms  max=289.38ms p(90)=13.98ms p(95)=17.25ms  p(99.9)=30.25ms
     iterations.....................: 714447  5949.522613/s
     success_rate...................: 100.00% ✓ 714447      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2123331     ✗ 0     
     data_received..................: 62 GB   516 MB/s
     data_sent......................: 851 MB  7.1 MB/s
     http_req_blocked...............: avg=2.92µs   min=922ns    med=2.39µs  max=7.47ms   p(90)=3.51µs  p(95)=4.14µs   p(99.9)=33.13µs
     http_req_connecting............: avg=128ns    min=0s       med=0s      max=4.03ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.26ms   min=635.69µs med=7.29ms  max=269.06ms p(90)=14.12ms p(95)=17.19ms  p(99.9)=30.28ms
       { expected_response:true }...: avg=8.26ms   min=635.69µs med=7.29ms  max=269.06ms p(90)=14.12ms p(95)=17.19ms  p(99.9)=30.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 707877
     http_req_receiving.............: avg=113.36µs min=25.38µs  med=47.78µs max=59.83ms  p(90)=88.29µs p(95)=190.84µs p(99.9)=8.96ms 
     http_req_sending...............: avg=47.7µs   min=4.2µs    med=8.56µs  max=157.01ms p(90)=13.5µs  p(95)=94.24µs  p(99.9)=6.2ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.1ms    min=573.02µs med=7.17ms  max=268.48ms p(90)=13.83ms p(95)=16.82ms  p(99.9)=29.53ms
     http_reqs......................: 707877  5894.51343/s
     iteration_duration.............: avg=8.46ms   min=865.35µs med=7.48ms  max=288.56ms p(90)=14.34ms p(95)=17.43ms  p(99.9)=30.66ms
     iterations.....................: 707777  5893.680727/s
     success_rate...................: 100.00% ✓ 707777      ✗ 0     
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

     checks.........................: 100.00% ✓ 1973286     ✗ 0     
     data_received..................: 58 GB   479 MB/s
     data_sent......................: 791 MB  6.6 MB/s
     http_req_blocked...............: avg=2.43µs   min=791ns    med=1.91µs  max=5.59ms   p(90)=2.98µs  p(95)=3.56µs   p(99.9)=28.01µs
     http_req_connecting............: avg=131ns    min=0s       med=0s      max=3.47ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.91ms   min=671.2µs  med=7.9ms   max=227.19ms p(90)=14.54ms p(95)=17.88ms  p(99.9)=30.73ms
       { expected_response:true }...: avg=8.91ms   min=671.2µs  med=7.9ms   max=227.19ms p(90)=14.54ms p(95)=17.88ms  p(99.9)=30.73ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 657862
     http_req_receiving.............: avg=104.52µs min=26.21µs  med=46.47µs max=41.54ms  p(90)=86.08µs p(95)=198.32µs p(99.9)=7.27ms 
     http_req_sending...............: avg=42.68µs  min=4.26µs   med=8.1µs   max=115.11ms p(90)=13.58µs p(95)=100.32µs p(99.9)=5.19ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.77ms   min=615.63µs med=7.77ms  max=219.66ms p(90)=14.27ms p(95)=17.61ms  p(99.9)=30.2ms 
     http_reqs......................: 657862  5477.778055/s
     iteration_duration.............: avg=9.11ms   min=1.01ms   med=8.09ms  max=352.39ms p(90)=14.76ms p(95)=18.1ms   p(99.9)=31ms   
     iterations.....................: 657762  5476.945391/s
     success_rate...................: 100.00% ✓ 657762      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.2-nightly.71ceeead)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1913043     ✗ 0     
     data_received..................: 56 GB   464 MB/s
     data_sent......................: 767 MB  6.4 MB/s
     http_req_blocked...............: avg=3.02µs  min=922ns    med=2.43µs  max=6.85ms   p(90)=3.7µs   p(95)=4.35µs   p(99.9)=31.78µs
     http_req_connecting............: avg=146ns   min=0s       med=0s      max=3.43ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.2ms   min=768.98µs med=8.3ms   max=265.47ms p(90)=14.12ms p(95)=17.75ms  p(99.9)=29.38ms
       { expected_response:true }...: avg=9.2ms   min=768.98µs med=8.3ms   max=265.47ms p(90)=14.12ms p(95)=17.75ms  p(99.9)=29.38ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 637781
     http_req_receiving.............: avg=95.92µs min=23.3µs   med=48.05µs max=244.47ms p(90)=90.11µs p(95)=194.17µs p(99.9)=6.19ms 
     http_req_sending...............: avg=44.38µs min=4.52µs   med=8.71µs  max=247.71ms p(90)=14.74µs p(95)=104.84µs p(99.9)=5.01ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.06ms  min=685.67µs med=8.21ms  max=265.02ms p(90)=13.84ms p(95)=17.45ms  p(99.9)=28.83ms
     http_reqs......................: 637781  5310.143713/s
     iteration_duration.............: avg=9.39ms  min=1.18ms   med=8.49ms  max=277.85ms p(90)=14.34ms p(95)=17.97ms  p(99.9)=29.72ms
     iterations.....................: 637681  5309.311117/s
     success_rate...................: 100.00% ✓ 637681      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1882107     ✗ 0     
     data_received..................: 55 GB   457 MB/s
     data_sent......................: 754 MB  6.3 MB/s
     http_req_blocked...............: avg=4.55µs  min=941ns    med=2.44µs  max=121.25ms p(90)=3.72µs  p(95)=4.37µs   p(99.9)=33.59µs
     http_req_connecting............: avg=1.58µs  min=0s       med=0s      max=121.08ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.35ms  min=728.11µs med=8.47ms  max=244.06ms p(90)=14.31ms p(95)=17.96ms  p(99.9)=29.55ms
       { expected_response:true }...: avg=9.35ms  min=728.11µs med=8.47ms  max=244.06ms p(90)=14.31ms p(95)=17.96ms  p(99.9)=29.55ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 627469
     http_req_receiving.............: avg=97.21µs min=23.57µs  med=47.94µs max=109.44ms p(90)=91.49µs p(95)=199.8µs  p(99.9)=6.49ms 
     http_req_sending...............: avg=47.69µs min=4.33µs   med=8.8µs   max=109.5ms  p(90)=15µs    p(95)=107.45µs p(99.9)=5.09ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.2ms   min=662.93µs med=8.38ms  max=168.22ms p(90)=14.02ms p(95)=17.66ms  p(99.9)=28.97ms
     http_reqs......................: 627469  5224.72471/s
     iteration_duration.............: avg=9.55ms  min=1.15ms   med=8.66ms  max=290.38ms p(90)=14.53ms p(95)=18.19ms  p(99.9)=29.88ms
     iterations.....................: 627369  5223.892044/s
     success_rate...................: 100.00% ✓ 627369      ✗ 0     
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

     checks.........................: 100.00% ✓ 695007      ✗ 0     
     data_received..................: 20 GB   169 MB/s
     data_sent......................: 279 MB  2.3 MB/s
     http_req_blocked...............: avg=8.63µs  min=832ns   med=2.75µs  max=134.61ms p(90)=4.57µs   p(95)=5.54µs   p(99.9)=41.7µs 
     http_req_connecting............: avg=5.45µs  min=0s      med=0s      max=134.48ms p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=25.66ms min=1.6ms   med=25.45ms max=225.27ms p(90)=30.35ms  p(95)=31.92ms  p(99.9)=40.3ms 
       { expected_response:true }...: avg=25.66ms min=1.6ms   med=25.45ms max=225.27ms p(90)=30.35ms  p(95)=31.92ms  p(99.9)=40.3ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 231769
     http_req_receiving.............: avg=80.56µs min=28.64µs med=64.16µs max=41.28ms  p(90)=108.36µs p(95)=136.58µs p(99.9)=1.02ms 
     http_req_sending...............: avg=35.57µs min=4.67µs  med=11.39µs max=107.16ms p(90)=19.87µs  p(95)=29.03µs  p(99.9)=1.11ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=25.54ms min=1.53ms  med=25.34ms max=171.73ms p(90)=30.23ms  p(95)=31.81ms  p(99.9)=40.07ms
     http_reqs......................: 231769  1927.803831/s
     iteration_duration.............: avg=25.88ms min=6.8ms   med=25.66ms max=289.74ms p(90)=30.56ms  p(95)=32.13ms  p(99.9)=40.58ms
     iterations.....................: 231669  1926.972052/s
     success_rate...................: 100.00% ✓ 231669      ✗ 0     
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

     checks.........................: 100.00% ✓ 668871      ✗ 0     
     data_received..................: 20 GB   162 MB/s
     data_sent......................: 268 MB  2.2 MB/s
     http_req_blocked...............: avg=3.33µs  min=982ns   med=2.73µs  max=2.75ms   p(90)=4.52µs  p(95)=5.31µs  p(99.9)=31.42µs 
     http_req_connecting............: avg=282ns   min=0s      med=0s      max=2.66ms   p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=26.67ms min=1.61ms  med=25.96ms max=313.61ms p(90)=37.46ms p(95)=41.14ms p(99.9)=59.59ms 
       { expected_response:true }...: avg=26.67ms min=1.61ms  med=25.96ms max=313.61ms p(90)=37.46ms p(95)=41.14ms p(99.9)=59.59ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 223057
     http_req_receiving.............: avg=73.23µs min=25.89µs med=58.72µs max=173.72ms p(90)=97.96µs p(95)=117.1µs p(99.9)=995.08µs
     http_req_sending...............: avg=27.84µs min=4.69µs  med=12.11µs max=250.37ms p(90)=19.44µs p(95)=24.08µs p(99.9)=869.8µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=26.57ms min=1.56ms  med=25.86ms max=312.85ms p(90)=37.36ms p(95)=41.04ms p(99.9)=59.32ms 
     http_reqs......................: 223057  1855.57265/s
     iteration_duration.............: avg=26.9ms  min=4.1ms   med=26.17ms max=321.59ms p(90)=37.68ms p(95)=41.36ms p(99.9)=59.91ms 
     iterations.....................: 222957  1854.740767/s
     success_rate...................: 100.00% ✓ 222957      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 542331      ✗ 0     
     data_received..................: 16 GB   132 MB/s
     data_sent......................: 217 MB  1.8 MB/s
     http_req_blocked...............: avg=6.14µs  min=931ns  med=1.99µs  max=222.39ms p(90)=3.34µs  p(95)=4.02µs   p(99.9)=29.4µs  
     http_req_connecting............: avg=3.76µs  min=0s     med=0s      max=222.33ms p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.96ms min=1.88ms med=32.05ms max=279.16ms p(90)=48.4ms  p(95)=53.46ms  p(99.9)=77.52ms 
       { expected_response:true }...: avg=32.96ms min=1.88ms med=32.05ms max=279.16ms p(90)=48.4ms  p(95)=53.46ms  p(99.9)=77.52ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 180877
     http_req_receiving.............: avg=68.43µs min=26µs   med=58.38µs max=169.89ms p(90)=92.11µs p(95)=106.91µs p(99.9)=652.84µs
     http_req_sending...............: avg=22.18µs min=4.69µs med=9.82µs  max=169.74ms p(90)=15.23µs p(95)=18.74µs  p(99.9)=764.66µs
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.87ms min=1.8ms  med=31.96ms max=277.7ms  p(90)=48.32ms p(95)=53.38ms  p(99.9)=77.25ms 
     http_reqs......................: 180877  1504.286897/s
     iteration_duration.............: avg=33.18ms min=4.03ms med=32.24ms max=286.9ms  p(90)=48.59ms p(95)=53.65ms  p(99.9)=77.88ms 
     iterations.....................: 180777  1503.455234/s
     success_rate...................: 100.00% ✓ 180777      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 376809      ✗ 0     
     data_received..................: 11 GB   92 MB/s
     data_sent......................: 151 MB  1.3 MB/s
     http_req_blocked...............: avg=3.32µs  min=932ns   med=2.3µs   max=3.94ms   p(90)=3.84µs  p(95)=4.42µs   p(99.9)=36.16µs 
     http_req_connecting............: avg=722ns   min=0s      med=0s      max=3.9ms    p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=47.52ms min=2.2ms   med=40.85ms max=316.73ms p(90)=72.02ms p(95)=90.14ms  p(99.9)=134.29ms
       { expected_response:true }...: avg=47.52ms min=2.2ms   med=40.85ms max=316.73ms p(90)=72.02ms p(95)=90.14ms  p(99.9)=134.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 125703
     http_req_receiving.............: avg=68.73µs min=24.45µs med=57.86µs max=44.86ms  p(90)=91.11µs p(95)=105.05µs p(99.9)=674.46µs
     http_req_sending...............: avg=17.75µs min=4.56µs  med=11.27µs max=58.22ms  p(90)=17.79µs p(95)=19.95µs  p(99.9)=650.62µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.44ms min=2.15ms  med=40.77ms max=316.15ms p(90)=71.94ms p(95)=90.05ms  p(99.9)=134.22ms
     http_reqs......................: 125703  1044.775132/s
     iteration_duration.............: avg=47.76ms min=9ms     med=41.06ms max=324.1ms  p(90)=72.26ms p(95)=90.36ms  p(99.9)=134.67ms
     iterations.....................: 125603  1043.943986/s
     success_rate...................: 100.00% ✓ 125603      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.79fe2dd6)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 189240     ✗ 0    
     data_received..................: 5.5 GB  46 MB/s
     data_sent......................: 76 MB   629 kB/s
     http_req_blocked...............: avg=4.11µs  min=1.05µs  med=2.46µs  max=3.84ms   p(90)=3.81µs   p(95)=4.32µs   p(99.9)=47.38µs 
     http_req_connecting............: avg=1.42µs  min=0s      med=0s      max=3.63ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=94.76ms min=4.2ms   med=94.15ms max=333.19ms p(90)=118.07ms p(95)=125.49ms p(99.9)=158.29ms
       { expected_response:true }...: avg=94.76ms min=4.2ms   med=94.15ms max=333.19ms p(90)=118.07ms p(95)=125.49ms p(99.9)=158.29ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 63180
     http_req_receiving.............: avg=76.05µs min=28.77µs med=66.67µs max=90.29ms  p(90)=98.28µs  p(95)=110.96µs p(99.9)=500.14µs
     http_req_sending...............: avg=20.08µs min=5.03µs  med=12.74µs max=90.29ms  p(90)=18.66µs  p(95)=20.33µs  p(99.9)=616.18µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=94.66ms min=4.14ms  med=94.06ms max=332.38ms p(90)=117.98ms p(95)=125.4ms  p(99.9)=158.19ms
     http_reqs......................: 63180   524.048356/s
     iteration_duration.............: avg=95.13ms min=22.89ms med=94.4ms  max=341.59ms p(90)=118.3ms  p(95)=125.74ms p(99.9)=159.3ms 
     iterations.....................: 63080   523.218903/s
     success_rate...................: 100.00% ✓ 63080      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router (HotChocolate subgraphs) (v2.19.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 185622     ✗ 0    
     data_received..................: 5.4 GB  45 MB/s
     data_sent......................: 74 MB   617 kB/s
     http_req_blocked...............: avg=4.81µs  min=1.29µs  med=3.17µs  max=4.65ms   p(90)=4.55µs   p(95)=5.13µs   p(99.9)=53.22µs 
     http_req_connecting............: avg=1.32µs  min=0s      med=0s      max=4.48ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=96.59ms min=3.95ms  med=95.94ms max=323.19ms p(90)=118.97ms p(95)=126.05ms p(99.9)=159.69ms
       { expected_response:true }...: avg=96.59ms min=3.95ms  med=95.94ms max=323.19ms p(90)=118.97ms p(95)=126.05ms p(99.9)=159.69ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61974
     http_req_receiving.............: avg=84.06µs min=30.58µs med=72.59µs max=110.5ms  p(90)=103.94µs p(95)=116.09µs p(99.9)=559.75µs
     http_req_sending...............: avg=21.41µs min=5.26µs  med=14.69µs max=58.24ms  p(90)=20.1µs   p(95)=21.95µs  p(99.9)=560.9µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=96.48ms min=3.84ms  med=95.84ms max=323ms    p(90)=118.86ms p(95)=125.95ms p(99.9)=158.71ms
     http_reqs......................: 61974   514.10344/s
     iteration_duration.............: avg=96.98ms min=19.26ms med=96.2ms  max=329.95ms p(90)=119.22ms p(95)=126.32ms p(99.9)=161.75ms
     iterations.....................: 61874   513.273893/s
     success_rate...................: 100.00% ✓ 61874      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 133584     ✗ 0    
     data_received..................: 3.9 GB  32 MB/s
     data_sent......................: 54 MB   444 kB/s
     http_req_blocked...............: avg=7.34µs   min=1.01µs  med=2.89µs   max=7.35ms   p(90)=4.32µs   p(95)=4.87µs   p(99.9)=934.83µs
     http_req_connecting............: avg=4.08µs   min=0s      med=0s       max=7.28ms   p(90)=0s       p(95)=0s       p(99.9)=678.14µs
     http_req_duration..............: avg=134.25ms min=5.3ms   med=128.5ms  max=360.42ms p(90)=156.58ms p(95)=171.53ms p(99.9)=323.86ms
       { expected_response:true }...: avg=134.25ms min=5.3ms   med=128.5ms  max=360.42ms p(90)=156.58ms p(95)=171.53ms p(99.9)=323.86ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 44628
     http_req_receiving.............: avg=90.3µs   min=30.41µs med=82.28µs  max=139.06ms p(90)=114.99µs p(95)=129.06µs p(99.9)=733.85µs
     http_req_sending...............: avg=22.98µs  min=4.8µs   med=14.7µs   max=41.41ms  p(90)=20.08µs  p(95)=21.89µs  p(99.9)=827.5µs 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=134.14ms min=5.21ms  med=128.39ms max=360.26ms p(90)=156.48ms p(95)=171.39ms p(99.9)=323.77ms
     http_reqs......................: 44628   369.542393/s
     iteration_duration.............: avg=134.79ms min=32.6ms  med=128.8ms  max=360.64ms p(90)=156.84ms p(95)=171.87ms p(99.9)=324.15ms
     iterations.....................: 44528   368.714342/s
     success_rate...................: 100.00% ✓ 44528      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 99813      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   331 kB/s
     http_req_blocked...............: avg=6.26µs   min=1.4µs   med=3.37µs   max=3.65ms   p(90)=4.67µs   p(95)=5.22µs   p(99.9)=1.24ms  
     http_req_connecting............: avg=2.69µs   min=0s      med=0s       max=3.61ms   p(90)=0s       p(95)=0s       p(99.9)=1.19ms  
     http_req_duration..............: avg=179.62ms min=7.39ms  med=179.28ms max=418.28ms p(90)=192.82ms p(95)=198.53ms p(99.9)=273.19ms
       { expected_response:true }...: avg=179.62ms min=7.39ms  med=179.28ms max=418.28ms p(90)=192.82ms p(95)=198.53ms p(99.9)=273.19ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33371
     http_req_receiving.............: avg=93.01µs  min=31.91µs med=83.62µs  max=80.64ms  p(90)=113.67µs p(95)=123.79µs p(99.9)=463.73µs
     http_req_sending...............: avg=27.38µs  min=5.77µs  med=16.48µs  max=106.56ms p(90)=20.69µs  p(95)=22.5µs   p(99.9)=491.46µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=179.5ms  min=7.28ms  med=179.17ms max=417.73ms p(90)=192.71ms p(95)=198.41ms p(99.9)=271.66ms
     http_reqs......................: 33371   275.958405/s
     iteration_duration.............: avg=180.42ms min=21.29ms med=179.66ms max=424.92ms p(90)=193.09ms p(95)=198.84ms p(99.9)=274.61ms
     iterations.....................: 33271   275.131464/s
     success_rate...................: 100.00% ✓ 33271      ✗ 0    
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

