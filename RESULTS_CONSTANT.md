## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-aot-11 | 16.8.1 | 6,123 | 6,135 | 6,062 | 0.5% | 83 MB | 14.0 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 6,063 | 6,074 | 6,039 | 0.2% | 146 MB | 24.6 KB |  |
| fusion-fed-net-11 | 16.8.1 | 6,059 | 6,059 | 6,028 | 0.2% | 328 MB | 55.5 KB |  |
| fusion-net-11 | 16.8.1 | 6,028 | 6,066 | 5,982 | 0.5% | 340 MB | 57.7 KB |  |
| nitro-router | 16.8.0-rc.1 | 5,952 | 6,037 | 5,938 | 0.7% | 116 MB | 19.9 KB |  |
| fusion-fed-aot-11 | 16.8.1 | 5,894 | 5,958 | 5,882 | 0.5% | 99 MB | 17.1 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,459 | 5,470 | 5,452 | 0.1% | 2,326 MB | 436.3 KB |  |
| hive-router | v0.3.26 | 5,314 | 5,377 | 5,302 | 0.6% | 86 MB | 16.6 KB |  |
| hive-router-nightly | v0.3.27-nightly.dc090e53 | 5,258 | 5,277 | 5,242 | 0.3% | 81 MB | 15.8 KB |  |
| grafbase | 0.53.5 | 2,032 | 2,037 | 2,022 | 0.3% | 101 MB | 51.0 KB |  |
| caliban | 3.2.1 | 1,703 | 1,704 | 1,701 | 0.1% | 4,846 MB | 2,914.0 KB |  |
| cosmo | 0.382.0 | 1,539 | 1,542 | 1,537 | 0.1% | 172 MB | 114.5 KB |  |
| hive-gateway-router-runtime | 3.0.1 | 615 | 618 | 612 | 0.4% | 2,729 MB | 4,544.1 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.1892d745 | 554 | 554 | 554 | 0.0% | 184 MB | 339.9 KB |  |
| apollo-router | v2.19.2 | 509 | 510 | 509 | 0.1% | 181 MB | 364.3 KB |  |
| hive-gateway | 3.0.1 | 325 | 326 | 324 | 0.3% | 3,246 MB | 10,226.2 KB |  |
| apollo-gateway | 2.14.5 | 279 | 280 | 278 | 0.3% | 2,095 MB | 7,688.7 KB |  |


### Details

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2205972     ✗ 0     
     data_received..................: 64 GB   536 MB/s
     data_sent......................: 884 MB  7.4 MB/s
     http_req_blocked...............: avg=2.44µs   min=782ns    med=1.88µs max=12.39ms  p(90)=2.86µs  p(95)=3.41µs   p(99.9)=25.31µs
     http_req_connecting............: avg=123ns    min=0s       med=0s     max=3.92ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=7.95ms   min=628.62µs med=7ms    max=272.74ms p(90)=13.49ms p(95)=16.72ms  p(99.9)=29.57ms
       { expected_response:true }...: avg=7.95ms   min=628.62µs med=7ms    max=272.74ms p(90)=13.49ms p(95)=16.72ms  p(99.9)=29.57ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 735424
     http_req_receiving.............: avg=102.77µs min=23.93µs  med=44.9µs max=247.47ms p(90)=81.77µs p(95)=173.13µs p(99.9)=7.75ms 
     http_req_sending...............: avg=43.63µs  min=4.1µs    med=7.8µs  max=102.65ms p(90)=12.41µs p(95)=88.86µs  p(99.9)=5.84ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.81ms   min=565.95µs med=6.89ms max=210.85ms p(90)=13.22ms p(95)=16.4ms   p(99.9)=28.98ms
     http_reqs......................: 735424  6123.826317/s
     iteration_duration.............: avg=8.15ms   min=874.65µs med=7.18ms max=282.01ms p(90)=13.7ms  p(95)=16.94ms  p(99.9)=29.91ms
     iterations.....................: 735324  6122.993623/s
     success_rate...................: 100.00% ✓ 735324      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2184102     ✗ 0     
     data_received..................: 64 GB   531 MB/s
     data_sent......................: 875 MB  7.3 MB/s
     http_req_blocked...............: avg=2.46µs  min=771ns    med=1.85µs max=9.17ms   p(90)=2.84µs  p(95)=3.43µs  p(99.9)=26.74µs
     http_req_connecting............: avg=168ns   min=0s       med=0s     max=6.41ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=8.03ms  min=610.99µs med=7.1ms  max=261.43ms p(90)=13.51ms p(95)=16.71ms p(99.9)=29.16ms
       { expected_response:true }...: avg=8.03ms  min=610.99µs med=7.1ms  max=261.43ms p(90)=13.51ms p(95)=16.71ms p(99.9)=29.16ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 728134
     http_req_receiving.............: avg=100.3µs min=24.25µs  med=46.3µs max=156.01ms p(90)=81.68µs p(95)=176.6µs p(99.9)=7.48ms 
     http_req_sending...............: avg=44.15µs min=4.05µs   med=8.03µs max=178.69ms p(90)=12.79µs p(95)=89.12µs p(99.9)=5.74ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=7.89ms  min=577.34µs med=6.99ms max=250.3ms  p(90)=13.25ms p(95)=16.39ms p(99.9)=28.57ms
     http_reqs......................: 728134  6063.39895/s
     iteration_duration.............: avg=8.23ms  min=906.71µs med=7.28ms max=271.96ms p(90)=13.72ms p(95)=16.93ms p(99.9)=29.47ms
     iterations.....................: 728034  6062.566219/s
     success_rate...................: 100.00% ✓ 728034      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2182902     ✗ 0     
     data_received..................: 64 GB   530 MB/s
     data_sent......................: 875 MB  7.3 MB/s
     http_req_blocked...............: avg=2.4µs    min=771ns    med=1.87µs  max=8.59ms   p(90)=2.87µs  p(95)=3.46µs   p(99.9)=26.42µs
     http_req_connecting............: avg=123ns    min=0s       med=0s      max=4.1ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.04ms   min=602.95µs med=7.11ms  max=272.5ms  p(90)=13.64ms p(95)=16.65ms  p(99.9)=28.94ms
       { expected_response:true }...: avg=8.04ms   min=602.95µs med=7.11ms  max=272.5ms  p(90)=13.64ms p(95)=16.65ms  p(99.9)=28.94ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 727734
     http_req_receiving.............: avg=106.59µs min=23.59µs  med=46.71µs max=237.65ms p(90)=84.71µs p(95)=180.01µs p(99.9)=8.38ms 
     http_req_sending...............: avg=46.02µs  min=4.17µs   med=7.91µs  max=132.03ms p(90)=12.74µs p(95)=90.03µs  p(99.9)=6.14ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.88ms   min=560.21µs med=7ms     max=272.09ms p(90)=13.37ms p(95)=16.32ms  p(99.9)=28.27ms
     http_reqs......................: 727734  6059.847332/s
     iteration_duration.............: avg=8.23ms   min=874.4µs  med=7.3ms   max=288.67ms p(90)=13.85ms p(95)=16.88ms  p(99.9)=29.28ms
     iterations.....................: 727634  6059.014631/s
     success_rate...................: 100.00% ✓ 727634      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2171382     ✗ 0     
     data_received..................: 63 GB   528 MB/s
     data_sent......................: 870 MB  7.2 MB/s
     http_req_blocked...............: avg=2.85µs   min=911ns    med=2.26µs  max=10.04ms  p(90)=3.37µs  p(95)=4µs      p(99.9)=30.53µs
     http_req_connecting............: avg=116ns    min=0s       med=0s      max=3.41ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.08ms   min=612.22µs med=7.14ms  max=236.03ms p(90)=13.87ms p(95)=16.88ms  p(99.9)=30.02ms
       { expected_response:true }...: avg=8.08ms   min=612.22µs med=7.14ms  max=236.03ms p(90)=13.87ms p(95)=16.88ms  p(99.9)=30.02ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 723894
     http_req_receiving.............: avg=108.31µs min=25.47µs  med=46.91µs max=32.91ms  p(90)=85.18µs p(95)=185.46µs p(99.9)=8.25ms 
     http_req_sending...............: avg=47.63µs  min=4.24µs   med=8.19µs  max=153.98ms p(90)=13.09µs p(95)=91.71µs  p(99.9)=6.39ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.92ms   min=557.92µs med=7.03ms  max=232.22ms p(90)=13.58ms p(95)=16.53ms  p(99.9)=29.2ms 
     http_reqs......................: 723894  6028.195894/s
     iteration_duration.............: avg=8.28ms   min=857.02µs med=7.33ms  max=330.1ms  p(90)=14.09ms p(95)=17.11ms  p(99.9)=30.36ms
     iterations.....................: 723794  6027.363148/s
     success_rate...................: 100.00% ✓ 723794      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2144106     ✗ 0     
     data_received..................: 63 GB   521 MB/s
     data_sent......................: 859 MB  7.2 MB/s
     http_req_blocked...............: avg=2.8µs    min=932ns    med=2.27µs  max=10.97ms  p(90)=3.38µs  p(95)=4µs      p(99.9)=30.41µs
     http_req_connecting............: avg=124ns    min=0s       med=0s      max=3.48ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.18ms   min=619.65µs med=7.2ms   max=280.62ms p(90)=13.97ms p(95)=17.2ms   p(99.9)=30.26ms
       { expected_response:true }...: avg=8.18ms   min=619.65µs med=7.2ms   max=280.62ms p(90)=13.97ms p(95)=17.2ms   p(99.9)=30.26ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 714802
     http_req_receiving.............: avg=107.97µs min=25.69µs  med=46.95µs max=35.25ms  p(90)=86.32µs p(95)=186.25µs p(99.9)=8.26ms 
     http_req_sending...............: avg=47.14µs  min=4.25µs   med=8.35µs  max=114.28ms p(90)=13.39µs p(95)=94.42µs  p(99.9)=6.17ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.02ms   min=566.62µs med=7.09ms  max=280.03ms p(90)=13.69ms p(95)=16.85ms  p(99.9)=29.57ms
     http_reqs......................: 714802  5952.159975/s
     iteration_duration.............: avg=8.38ms   min=840.26µs med=7.39ms  max=294.45ms p(90)=14.19ms p(95)=17.43ms  p(99.9)=30.56ms
     iterations.....................: 714702  5951.327275/s
     success_rate...................: 100.00% ✓ 714702      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2123223     ✗ 0     
     data_received..................: 62 GB   516 MB/s
     data_sent......................: 851 MB  7.1 MB/s
     http_req_blocked...............: avg=2.85µs  min=832ns    med=2.22µs  max=8.29ms   p(90)=3.34µs  p(95)=3.98µs   p(99.9)=33.15µs
     http_req_connecting............: avg=194ns   min=0s       med=0s      max=6.82ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.26ms  min=623.63µs med=7.29ms  max=266.62ms p(90)=14.02ms p(95)=17.25ms  p(99.9)=30.34ms
       { expected_response:true }...: avg=8.26ms  min=623.63µs med=7.29ms  max=266.62ms p(90)=14.02ms p(95)=17.25ms  p(99.9)=30.34ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 707841
     http_req_receiving.............: avg=109µs   min=25.27µs  med=48.21µs max=154.28ms p(90)=88.9µs  p(95)=191.73µs p(99.9)=7.98ms 
     http_req_sending...............: avg=45.59µs min=4.21µs   med=8.22µs  max=156.83ms p(90)=13.26µs p(95)=94.38µs  p(99.9)=5.79ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.11ms  min=584.23µs med=7.17ms  max=263.98ms p(90)=13.74ms p(95)=16.91ms  p(99.9)=29.61ms
     http_reqs......................: 707841  5894.352069/s
     iteration_duration.............: avg=8.46ms  min=904.29µs med=7.48ms  max=278.78ms p(90)=14.23ms p(95)=17.47ms  p(99.9)=30.71ms
     iterations.....................: 707741  5893.519347/s
     success_rate...................: 100.00% ✓ 707741      ✗ 0     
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

     checks.........................: 100.00% ✓ 1966857    ✗ 0     
     data_received..................: 57 GB   477 MB/s
     data_sent......................: 788 MB  6.6 MB/s
     http_req_blocked...............: avg=3µs      min=851ns    med=2.4µs   max=7.62ms   p(90)=3.64µs  p(95)=4.29µs   p(99.9)=33.52µs
     http_req_connecting............: avg=132ns    min=0s       med=0s      max=3.53ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.94ms   min=670.81µs med=7.86ms  max=267.95ms p(90)=14.87ms p(95)=18.48ms  p(99.9)=31.71ms
       { expected_response:true }...: avg=8.94ms   min=670.81µs med=7.86ms  max=267.95ms p(90)=14.87ms p(95)=18.48ms  p(99.9)=31.71ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 655719
     http_req_receiving.............: avg=110.64µs min=23.14µs  med=47.45µs max=152.59ms p(90)=89.77µs p(95)=209.52µs p(99.9)=7.58ms 
     http_req_sending...............: avg=45.36µs  min=4.57µs   med=8.61µs  max=189.33ms p(90)=14.5µs  p(95)=106.83µs p(99.9)=5.22ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.78ms   min=605.03µs med=7.73ms  max=267.39ms p(90)=14.58ms p(95)=18.16ms  p(99.9)=31.15ms
     http_reqs......................: 655719  5459.83918/s
     iteration_duration.............: avg=9.14ms   min=991µs    med=8.05ms  max=293.03ms p(90)=15.08ms p(95)=18.7ms   p(99.9)=32ms   
     iterations.....................: 655619  5459.00653/s
     success_rate...................: 100.00% ✓ 655619     ✗ 0     
     vus............................: 50      min=50       max=50  
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router (HotChocolate subgraphs) (v0.3.26)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1914528     ✗ 0     
     data_received..................: 56 GB   465 MB/s
     data_sent......................: 767 MB  6.4 MB/s
     http_req_blocked...............: avg=3.27µs  min=881ns    med=2.45µs  max=7.79ms   p(90)=3.71µs  p(95)=4.36µs   p(99.9)=32.47µs
     http_req_connecting............: avg=364ns   min=0s       med=0s      max=7.76ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.19ms  min=759.64µs med=8.3ms   max=272.9ms  p(90)=14.19ms p(95)=17.84ms  p(99.9)=29.6ms 
       { expected_response:true }...: avg=9.19ms  min=759.64µs med=8.3ms   max=272.9ms  p(90)=14.19ms p(95)=17.84ms  p(99.9)=29.6ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 638276
     http_req_receiving.............: avg=98.22µs min=24.21µs  med=48.22µs max=16.43ms  p(90)=88.87µs p(95)=196.28µs p(99.9)=6.69ms 
     http_req_sending...............: avg=45.62µs min=4.42µs   med=8.78µs  max=233.64ms p(90)=14.63µs p(95)=105.1µs  p(99.9)=5.37ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.04ms  min=670.52µs med=8.21ms  max=269.65ms p(90)=13.9ms  p(95)=17.51ms  p(99.9)=28.95ms
     http_reqs......................: 638276  5314.411371/s
     iteration_duration.............: avg=9.39ms  min=1.11ms   med=8.49ms  max=328.3ms  p(90)=14.42ms p(95)=18.07ms  p(99.9)=29.89ms
     iterations.....................: 638176  5313.578751/s
     success_rate...................: 100.00% ✓ 638176      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.27-nightly.dc090e53)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1894488     ✗ 0     
     data_received..................: 55 GB   460 MB/s
     data_sent......................: 759 MB  6.3 MB/s
     http_req_blocked...............: avg=2.85µs  min=882ns    med=2.3µs  max=7.37ms   p(90)=3.59µs  p(95)=4.26µs   p(99.9)=33.24µs
     http_req_connecting............: avg=142ns   min=0s       med=0s     max=3.62ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.29ms  min=763.44µs med=8.46ms max=276.16ms p(90)=14.17ms p(95)=17.77ms  p(99.9)=29.15ms
       { expected_response:true }...: avg=9.29ms  min=763.44µs med=8.46ms max=276.16ms p(90)=14.17ms p(95)=17.77ms  p(99.9)=29.15ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 631596
     http_req_receiving.............: avg=95.45µs min=24.54µs  med=48.3µs max=137.69ms p(90)=91.94µs p(95)=199.61µs p(99.9)=6.23ms 
     http_req_sending...............: avg=44.06µs min=4.34µs   med=8.45µs max=152.64ms p(90)=14.57µs p(95)=105.57µs p(99.9)=5.05ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.15ms  min=705.66µs med=8.37ms max=274.92ms p(90)=13.89ms p(95)=17.47ms  p(99.9)=28.62ms
     http_reqs......................: 631596  5258.851486/s
     iteration_duration.............: avg=9.49ms  min=1.13ms   med=8.64ms max=288.99ms p(90)=14.39ms p(95)=18ms     p(99.9)=29.43ms
     iterations.....................: 631496  5258.018857/s
     success_rate...................: 100.00% ✓ 631496      ✗ 0     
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

     checks.........................: 100.00% ✓ 732834      ✗ 0     
     data_received..................: 21 GB   178 MB/s
     data_sent......................: 294 MB  2.4 MB/s
     http_req_blocked...............: avg=2.93µs  min=851ns  med=2.26µs  max=2.68ms   p(90)=4.18µs   p(95)=5.17µs   p(99.9)=39.78µs
     http_req_connecting............: avg=203ns   min=0s     med=0s      max=2.66ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=24.33ms min=1.63ms med=24.09ms max=283.05ms p(90)=29.22ms  p(95)=30.93ms  p(99.9)=41.04ms
       { expected_response:true }...: avg=24.33ms min=1.63ms med=24.09ms max=283.05ms p(90)=29.22ms  p(95)=30.93ms  p(99.9)=41.04ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 244378
     http_req_receiving.............: avg=78.45µs min=26.2µs med=57.97µs max=99.39ms  p(90)=109.61µs p(95)=148.89µs p(99.9)=1.15ms 
     http_req_sending...............: avg=28.79µs min=4.59µs med=10.23µs max=64.26ms  p(90)=21.04µs  p(95)=46.96µs  p(99.9)=1.1ms  
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=24.22ms min=1.58ms med=23.99ms max=282.72ms p(90)=29.11ms  p(95)=30.82ms  p(99.9)=40.85ms
     http_reqs......................: 244378  2032.683852/s
     iteration_duration.............: avg=24.55ms min=8.53ms med=24.29ms max=309.43ms p(90)=29.43ms  p(95)=31.14ms  p(99.9)=41.31ms
     iterations.....................: 244278  2031.852073/s
     success_rate...................: 100.00% ✓ 244278      ✗ 0     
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

     checks.........................: 100.00% ✓ 614340      ✗ 0     
     data_received..................: 18 GB   149 MB/s
     data_sent......................: 246 MB  2.0 MB/s
     http_req_blocked...............: avg=4.16µs  min=921ns   med=2.53µs  max=8.38ms   p(90)=3.98µs  p(95)=4.64µs   p(99.9)=29.66µs 
     http_req_connecting............: avg=1.33µs  min=0s      med=0s      max=8.33ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=29.07ms min=1.85ms  med=28.28ms max=299.57ms p(90)=41.17ms p(95)=45.41ms  p(99.9)=67.72ms 
       { expected_response:true }...: avg=29.07ms min=1.85ms  med=28.28ms max=299.57ms p(90)=41.17ms p(95)=45.41ms  p(99.9)=67.72ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 204880
     http_req_receiving.............: avg=71.67µs min=26.15µs med=56.5µs  max=248.82ms p(90)=91.27µs p(95)=106.83µs p(99.9)=877.01µs
     http_req_sending...............: avg=22.17µs min=4.56µs  med=10.81µs max=101.28ms p(90)=16.13µs p(95)=19.87µs  p(99.9)=810.19µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.98ms min=1.77ms  med=28.19ms max=283.02ms p(90)=41.07ms p(95)=45.32ms  p(99.9)=67.32ms 
     http_reqs......................: 204880  1703.324044/s
     iteration_duration.............: avg=29.29ms min=4.08ms  med=28.48ms max=319.37ms p(90)=41.37ms p(95)=45.6ms   p(99.9)=68.09ms 
     iterations.....................: 204780  1702.492667/s
     success_rate...................: 100.00% ✓ 204780      ✗ 0     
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

     checks.........................: 100.00% ✓ 555051      ✗ 0     
     data_received..................: 16 GB   135 MB/s
     data_sent......................: 222 MB  1.8 MB/s
     http_req_blocked...............: avg=3.32µs  min=1µs     med=2.59µs  max=3.76ms   p(90)=4.09µs  p(95)=4.83µs   p(99.9)=35.63µs 
     http_req_connecting............: avg=386ns   min=0s      med=0s      max=3.12ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.2ms  min=1.84ms  med=31.28ms max=268.28ms p(90)=47.13ms p(95)=52.19ms  p(99.9)=75.94ms 
       { expected_response:true }...: avg=32.2ms  min=1.84ms  med=31.28ms max=268.28ms p(90)=47.13ms p(95)=52.19ms  p(99.9)=75.94ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 185117
     http_req_receiving.............: avg=71.31µs min=25.57µs med=58.91µs max=142.04ms p(90)=95.18µs p(95)=110.69µs p(99.9)=745.66µs
     http_req_sending...............: avg=23.49µs min=4.7µs   med=10.96µs max=123.3ms  p(90)=17.28µs p(95)=21.33µs  p(99.9)=819.37µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.1ms  min=1.76ms  med=31.18ms max=267.16ms p(90)=47.04ms p(95)=52.11ms  p(99.9)=75.74ms 
     http_reqs......................: 185117  1539.440771/s
     iteration_duration.............: avg=32.42ms min=3.4ms   med=31.48ms max=296.96ms p(90)=47.33ms p(95)=52.39ms  p(99.9)=76.27ms 
     iterations.....................: 185017  1538.609166/s
     success_rate...................: 100.00% ✓ 185017      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 222012     ✗ 0    
     data_received..................: 6.5 GB  54 MB/s
     data_sent......................: 89 MB   739 kB/s
     http_req_blocked...............: avg=5.99µs  min=1µs     med=2.52µs  max=125.51ms p(90)=3.99µs   p(95)=4.57µs   p(99.9)=41.58µs 
     http_req_connecting............: avg=1.42µs  min=0s      med=0s      max=5.25ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=80.76ms min=3.12ms  med=77.23ms max=321.98ms p(90)=100.48ms p(95)=114.15ms p(99.9)=247.98ms
       { expected_response:true }...: avg=80.76ms min=3.12ms  med=77.23ms max=321.98ms p(90)=100.48ms p(95)=114.15ms p(99.9)=247.98ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 74104
     http_req_receiving.............: avg=77.84µs min=29.3µs  med=67.18µs max=162.81ms p(90)=101.06µs p(95)=115.01µs p(99.9)=603.41µs
     http_req_sending...............: avg=22.11µs min=5.06µs  med=12.88µs max=170.17ms p(90)=18.69µs  p(95)=20.57µs  p(99.9)=573.68µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=80.66ms min=3.05ms  med=77.13ms max=321.69ms p(90)=100.38ms p(95)=113.99ms p(99.9)=247.89ms
     http_reqs......................: 74104   615.013508/s
     iteration_duration.............: avg=81.08ms min=17.27ms med=77.47ms max=330.85ms p(90)=100.71ms p(95)=114.46ms p(99.9)=249.03ms
     iterations.....................: 74004   614.183575/s
     success_rate...................: 100.00% ✓ 74004      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.1892d745)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 200274     ✗ 0    
     data_received..................: 5.8 GB  49 MB/s
     data_sent......................: 80 MB   666 kB/s
     http_req_blocked...............: avg=4.3µs   min=1.05µs  med=2.67µs  max=3.58ms   p(90)=4.12µs   p(95)=4.65µs   p(99.9)=42.85µs 
     http_req_connecting............: avg=1.43µs  min=0s      med=0s      max=3.54ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=89.52ms min=4.27ms  med=88.76ms max=328.64ms p(90)=111.87ms p(95)=118.71ms p(99.9)=154.42ms
       { expected_response:true }...: avg=89.52ms min=4.27ms  med=88.76ms max=328.64ms p(90)=111.87ms p(95)=118.71ms p(99.9)=154.42ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 66858
     http_req_receiving.............: avg=75.91µs min=26.26µs med=66.83µs max=145.42ms p(90)=97.76µs  p(95)=110.96µs p(99.9)=511.48µs
     http_req_sending...............: avg=18.91µs min=4.73µs  med=13.04µs max=88.25ms  p(90)=18.75µs  p(95)=20.55µs  p(99.9)=526.64µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=89.42ms min=4.16ms  med=88.67ms max=328.55ms p(90)=111.78ms p(95)=118.63ms p(99.9)=154.19ms
     http_reqs......................: 66858   554.624031/s
     iteration_duration.............: avg=89.88ms min=27.27ms med=89.02ms max=345.3ms  p(90)=112.11ms p(95)=118.96ms p(99.9)=155.71ms
     iterations.....................: 66758   553.794476/s
     success_rate...................: 100.00% ✓ 66758      ✗ 0    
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

     checks.........................: 100.00% ✓ 184074     ✗ 0    
     data_received..................: 5.4 GB  45 MB/s
     data_sent......................: 74 MB   612 kB/s
     http_req_blocked...............: avg=4.11µs  min=1.04µs  med=2.48µs  max=5.41ms   p(90)=3.89µs   p(95)=4.42µs   p(99.9)=47.8µs  
     http_req_connecting............: avg=1.33µs  min=0s      med=0s      max=5.37ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=97.41ms min=3.98ms  med=96.82ms max=298.03ms p(90)=120.42ms p(95)=127.64ms p(99.9)=160.02ms
       { expected_response:true }...: avg=97.41ms min=3.98ms  med=96.82ms max=298.03ms p(90)=120.42ms p(95)=127.64ms p(99.9)=160.02ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61458
     http_req_receiving.............: avg=73.86µs min=27.04µs med=65.69µs max=126.83ms p(90)=97.96µs  p(95)=111.11µs p(99.9)=559.86µs
     http_req_sending...............: avg=19.77µs min=5.01µs  med=12.32µs max=105.02ms p(90)=18.15µs  p(95)=19.83µs  p(99.9)=596.37µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=97.32ms min=3.92ms  med=96.73ms max=297.06ms p(90)=120.33ms p(95)=127.55ms p(99.9)=159.85ms
     http_reqs......................: 61458   509.887654/s
     iteration_duration.............: avg=97.8ms  min=16.24ms med=97.07ms max=313.01ms p(90)=120.65ms p(95)=127.89ms p(99.9)=162.03ms
     iterations.....................: 61358   509.058002/s
     success_rate...................: 100.00% ✓ 61358      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 117633     ✗ 0    
     data_received..................: 3.4 GB  29 MB/s
     data_sent......................: 47 MB   391 kB/s
     http_req_blocked...............: avg=6.28µs   min=1.4µs   med=3.59µs   max=4.1ms    p(90)=5.07µs   p(95)=5.7µs    p(99.9)=1.02ms  
     http_req_connecting............: avg=2.41µs   min=0s      med=0s       max=4.06ms   p(90)=0s       p(95)=0s       p(99.9)=986.58µs
     http_req_duration..............: avg=152.41ms min=5.03ms  med=134.85ms max=724.74ms p(90)=173.84ms p(95)=195.85ms p(99.9)=655.55ms
       { expected_response:true }...: avg=152.41ms min=5.03ms  med=134.85ms max=724.74ms p(90)=173.84ms p(95)=195.85ms p(99.9)=655.55ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 39311
     http_req_receiving.............: avg=94.5µs   min=32.3µs  med=86.82µs  max=170.93ms p(90)=116.3µs  p(95)=127.96µs p(99.9)=506.42µs
     http_req_sending...............: avg=27.69µs  min=6.08µs  med=17.44µs  max=94.47ms  p(90)=22µs     p(95)=23.8µs   p(99.9)=522.31µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=152.29ms min=4.89ms  med=134.74ms max=724.61ms p(90)=173.73ms p(95)=195.69ms p(99.9)=655.44ms
     http_reqs......................: 39311   325.676404/s
     iteration_duration.............: avg=153.07ms min=41.28ms med=135.15ms max=725ms    p(90)=174.27ms p(95)=196.35ms p(99.9)=655.82ms
     iterations.....................: 39211   324.847943/s
     success_rate...................: 100.00% ✓ 39211      ✗ 0    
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

     checks.........................: 100.00% ✓ 101202     ✗ 0    
     data_received..................: 3.0 GB  25 MB/s
     data_sent......................: 41 MB   336 kB/s
     http_req_blocked...............: avg=6.78µs   min=1.33µs  med=3.48µs   max=3.57ms   p(90)=4.83µs   p(95)=5.41µs   p(99.9)=1.5ms   
     http_req_connecting............: avg=3.01µs   min=0s      med=0s       max=3.54ms   p(90)=0s       p(95)=0s       p(99.9)=1.36ms  
     http_req_duration..............: avg=177.14ms min=7.37ms  med=181.73ms max=375.61ms p(90)=188.77ms p(95)=192.96ms p(99.9)=258.18ms
       { expected_response:true }...: avg=177.14ms min=7.37ms  med=181.73ms max=375.61ms p(90)=188.77ms p(95)=192.96ms p(99.9)=258.18ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33834
     http_req_receiving.............: avg=92.95µs  min=35.95µs med=85.52µs  max=106.58ms p(90)=114.14µs p(95)=124.44µs p(99.9)=390.75µs
     http_req_sending...............: avg=28.17µs  min=5.85µs  med=17.13µs  max=72.47ms  p(90)=21.57µs  p(95)=23.39µs  p(99.9)=481.42µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=177.01ms min=7.24ms  med=181.62ms max=374.85ms p(90)=188.66ms p(95)=192.85ms p(99.9)=257.93ms
     http_reqs......................: 33834   279.806619/s
     iteration_duration.............: avg=177.93ms min=56.39ms med=182ms    max=385.09ms p(90)=189.04ms p(95)=193.27ms p(99.9)=258.77ms
     iterations.....................: 33734   278.97962/s
     success_rate...................: 100.00% ✓ 33734      ✗ 0    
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

