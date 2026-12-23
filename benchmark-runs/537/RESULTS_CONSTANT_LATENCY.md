## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.3 | 3,935 | 3,941 | 3,934 | 0.1% | 116 MB | 30.2 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,925 | 3,935 | 3,918 | 0.2% | 2,296 MB | 599.1 KB |  |
| fusion-fed-net-11 | 16.8.3 | 3,924 | 3,931 | 3,923 | 0.1% | 349 MB | 91.1 KB |  |
| fusion-net-11 | 16.8.3 | 3,919 | 3,928 | 3,913 | 0.1% | 343 MB | 89.5 KB |  |
| fusion-aot-11 | 16.8.3 | 3,904 | 3,928 | 3,903 | 0.3% | 87 MB | 22.9 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 3,895 | 3,914 | 3,886 | 0.3% | 84 MB | 22.0 KB |  |
| nitro-router-fed | 16.8.3 | 3,859 | 3,873 | 3,854 | 0.2% | 115 MB | 30.5 KB |  |
| hive-router | v0.3.27 | 3,620 | 3,624 | 3,606 | 0.2% | 80 MB | 22.6 KB |  |
| hive-router-nightly | v0.6.2-nightly.afa2c420 | 3,579 | 3,635 | 3,575 | 0.7% | 80 MB | 22.9 KB |  |
| caliban | 3.2.1 | 1,726 | 1,730 | 1,713 | 0.4% | 5,841 MB | 3,465.4 KB |  |
| grafbase | 0.53.5 | 1,592 | 1,600 | 1,585 | 0.4% | 101 MB | 64.9 KB |  |
| cosmo | 0.382.0 | 1,462 | 1,464 | 1,459 | 0.1% | 160 MB | 112.0 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,045 | 1,046 | 1,037 | 0.3% | 2,512 MB | 2,461.2 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.52088f6f | 578 | 579 | 578 | 0.1% | 168 MB | 298.1 KB |  |
| apollo-router | v2.19.2 | 510 | 511 | 509 | 0.2% | 183 MB | 368.3 KB |  |
| hive-gateway | 3.3.0 | 394 | 396 | 393 | 0.3% | 2,997 MB | 7,788.4 KB |  |
| apollo-gateway | 2.14.5 | 269 | 271 | 268 | 0.4% | 2,080 MB | 7,919.1 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1427388     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 572 MB  4.7 MB/s
     http_req_blocked...............: avg=2.77µs  min=832ns   med=2.16µs  max=7.32ms   p(90)=3.47µs  p(95)=4.2µs    p(99.9)=30.87µs
     http_req_connecting............: avg=249ns   min=0s      med=0s      max=6.94ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.4ms  min=7.98ms  med=11.88ms max=281.04ms p(90)=15.31ms p(95)=16.76ms  p(99.9)=24.79ms
       { expected_response:true }...: avg=12.4ms  min=7.98ms  med=11.88ms max=281.04ms p(90)=15.31ms p(95)=16.76ms  p(99.9)=24.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 475896
     http_req_receiving.............: avg=73.2µs  min=24.56µs med=45.12µs max=105.76ms p(90)=94.64µs p(95)=192.22µs p(99.9)=2.01ms 
     http_req_sending...............: avg=33.45µs min=4.21µs  med=8.28µs  max=77.43ms  p(90)=16.94µs p(95)=101.65µs p(99.9)=2.08ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.29ms min=7.91ms  med=11.78ms max=279.62ms p(90)=15.16ms p(95)=16.6ms   p(99.9)=24.48ms
     http_reqs......................: 475896  3935.119236/s
     iteration_duration.............: avg=12.6ms  min=8.13ms  med=12.07ms max=293.48ms p(90)=15.5ms  p(95)=16.96ms  p(99.9)=25.02ms
     iterations.....................: 475796  3934.292349/s
     success_rate...................: 100.00% ✓ 475796      ✗ 0     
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

     checks.........................: 100.00% ✓ 1423842     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 571 MB  4.7 MB/s
     http_req_blocked...............: avg=2.4µs   min=821ns   med=1.92µs  max=3.72ms   p(90)=3.11µs  p(95)=3.79µs   p(99.9)=26.72µs
     http_req_connecting............: avg=150ns   min=0s      med=0s      max=3.69ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.44ms min=7.98ms  med=11.98ms max=305.43ms p(90)=15.12ms p(95)=16.41ms  p(99.9)=23.75ms
       { expected_response:true }...: avg=12.44ms min=7.98ms  med=11.98ms max=305.43ms p(90)=15.12ms p(95)=16.41ms  p(99.9)=23.75ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474714
     http_req_receiving.............: avg=68µs    min=23.14µs med=42.87µs max=62.94ms  p(90)=87.09µs p(95)=178.01µs p(99.9)=1.8ms  
     http_req_sending...............: avg=31.7µs  min=4.07µs  med=8.01µs  max=189.63ms p(90)=15.19µs p(95)=95.58µs  p(99.9)=1.73ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.34ms min=7.9ms   med=11.89ms max=305.25ms p(90)=14.99ms p(95)=16.26ms  p(99.9)=23.55ms
     http_reqs......................: 474714  3925.160911/s
     iteration_duration.............: avg=12.63ms min=8.15ms  med=12.17ms max=315.82ms p(90)=15.31ms p(95)=16.6ms   p(99.9)=23.98ms
     iterations.....................: 474614  3924.334064/s
     success_rate...................: 100.00% ✓ 474614      ✗ 0     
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

     checks.........................: 100.00% ✓ 1423605     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.35µs  min=781ns   med=1.8µs   max=3.34ms   p(90)=2.96µs  p(95)=3.69µs   p(99.9)=26.43µs
     http_req_connecting............: avg=188ns   min=0s      med=0s      max=3.3ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.44ms min=7.68ms  med=11.97ms max=306.13ms p(90)=15.28ms p(95)=16.57ms  p(99.9)=24.11ms
       { expected_response:true }...: avg=12.44ms min=7.68ms  med=11.97ms max=306.13ms p(90)=15.28ms p(95)=16.57ms  p(99.9)=24.11ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474635
     http_req_receiving.............: avg=77.84µs min=23.05µs med=43.8µs  max=204.4ms  p(90)=92.33µs p(95)=175.17µs p(99.9)=2.01ms 
     http_req_sending...............: avg=33.13µs min=4.03µs  med=7.69µs  max=225.1ms  p(90)=16.67µs p(95)=93µs     p(99.9)=2.01ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.33ms min=7.63ms  med=11.87ms max=101.7ms  p(90)=15.15ms p(95)=16.43ms  p(99.9)=23.85ms
     http_reqs......................: 474635  3924.847502/s
     iteration_duration.............: avg=12.63ms min=7.8ms   med=12.16ms max=321.01ms p(90)=15.47ms p(95)=16.76ms  p(99.9)=24.32ms
     iterations.....................: 474535  3924.020582/s
     success_rate...................: 100.00% ✓ 474535      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1421694     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.77µs  min=851ns   med=2.24µs  max=3.97ms   p(90)=3.55µs  p(95)=4.27µs   p(99.9)=31.65µs
     http_req_connecting............: avg=187ns   min=0s      med=0s      max=3.91ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.45ms min=7.84ms  med=11.91ms max=280.99ms p(90)=15.43ms p(95)=16.88ms  p(99.9)=24.91ms
       { expected_response:true }...: avg=12.45ms min=7.84ms  med=11.91ms max=280.99ms p(90)=15.43ms p(95)=16.88ms  p(99.9)=24.91ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473998
     http_req_receiving.............: avg=72.77µs min=23.74µs med=44.2µs  max=116ms    p(90)=92.34µs p(95)=186.55µs p(99.9)=2.08ms 
     http_req_sending...............: avg=34.96µs min=4.31µs  med=8.49µs  max=210.25ms p(90)=17.29µs p(95)=100.31µs p(99.9)=2.17ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.34ms min=7.78ms  med=11.82ms max=280.61ms p(90)=15.28ms p(95)=16.72ms  p(99.9)=24.58ms
     http_reqs......................: 473998  3919.573889/s
     iteration_duration.............: avg=12.65ms min=7.97ms  med=12.11ms max=291.97ms p(90)=15.62ms p(95)=17.09ms  p(99.9)=25.13ms
     iterations.....................: 473898  3918.746971/s
     success_rate...................: 100.00% ✓ 473898      ✗ 0     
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

     checks.........................: 100.00% ✓ 1416213     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=2.81µs  min=892ns   med=2.27µs  max=4.22ms   p(90)=3.54µs  p(95)=4.24µs   p(99.9)=29.17µs
     http_req_connecting............: avg=204ns   min=0s      med=0s      max=4.17ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.5ms  min=7.95ms  med=11.96ms max=275.3ms  p(90)=15.52ms p(95)=16.99ms  p(99.9)=24.65ms
       { expected_response:true }...: avg=12.5ms  min=7.95ms  med=11.96ms max=275.3ms  p(90)=15.52ms p(95)=16.99ms  p(99.9)=24.65ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472171
     http_req_receiving.............: avg=73.2µs  min=24.77µs med=45.43µs max=72.29ms  p(90)=92.54µs p(95)=190.84µs p(99.9)=2.11ms 
     http_req_sending...............: avg=34.3µs  min=4.38µs  med=8.37µs  max=137.77ms p(90)=16.33µs p(95)=100.97µs p(99.9)=2.1ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.39ms min=7.88ms  med=11.86ms max=274.76ms p(90)=15.38ms p(95)=16.83ms  p(99.9)=24.4ms 
     http_reqs......................: 472171  3904.507161/s
     iteration_duration.............: avg=12.7ms  min=8.09ms  med=12.15ms max=289.82ms p(90)=15.72ms p(95)=17.19ms  p(99.9)=24.91ms
     iterations.....................: 472071  3903.680235/s
     success_rate...................: 100.00% ✓ 472071      ✗ 0     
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

     checks.........................: 100.00% ✓ 1412784     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 566 MB  4.7 MB/s
     http_req_blocked...............: avg=2.97µs  min=881ns   med=2.24µs  max=9.19ms   p(90)=3.53µs  p(95)=4.25µs   p(99.9)=28.54µs
     http_req_connecting............: avg=378ns   min=0s      med=0s      max=9.12ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.53ms min=7.97ms  med=12ms    max=286.67ms p(90)=15.55ms p(95)=16.99ms  p(99.9)=24.75ms
       { expected_response:true }...: avg=12.53ms min=7.97ms  med=12ms    max=286.67ms p(90)=15.55ms p(95)=16.99ms  p(99.9)=24.75ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471028
     http_req_receiving.............: avg=76.3µs  min=23.68µs med=46.41µs max=224.55ms p(90)=96.52µs p(95)=194.09µs p(99.9)=2.22ms 
     http_req_sending...............: avg=34.28µs min=4.17µs  med=8.4µs   max=152.93ms p(90)=16.92µs p(95)=102.44µs p(99.9)=2.13ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.42ms min=7.9ms   med=11.9ms  max=283.94ms p(90)=15.4ms  p(95)=16.83ms  p(99.9)=24.52ms
     http_reqs......................: 471028  3895.192629/s
     iteration_duration.............: avg=12.73ms min=8.11ms  med=12.19ms max=295.76ms p(90)=15.74ms p(95)=17.19ms  p(99.9)=24.96ms
     iterations.....................: 470928  3894.365674/s
     success_rate...................: 100.00% ✓ 470928      ✗ 0     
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

     checks.........................: 100.00% ✓ 1400091     ✗ 0     
     data_received..................: 41 GB   338 MB/s
     data_sent......................: 561 MB  4.6 MB/s
     http_req_blocked...............: avg=2.77µs  min=801ns   med=2.18µs  max=7.45ms   p(90)=3.48µs  p(95)=4.23µs   p(99.9)=29.62µs
     http_req_connecting............: avg=186ns   min=0s      med=0s      max=3.45ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.65ms min=7.96ms  med=12.12ms max=288.71ms p(90)=15.69ms p(95)=17.13ms  p(99.9)=24.82ms
       { expected_response:true }...: avg=12.65ms min=7.96ms  med=12.12ms max=288.71ms p(90)=15.69ms p(95)=17.13ms  p(99.9)=24.82ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 466797
     http_req_receiving.............: avg=74.71µs min=24.07µs med=45.57µs max=122.87ms p(90)=97.64µs p(95)=193.12µs p(99.9)=2.13ms 
     http_req_sending...............: avg=34.51µs min=4.29µs  med=8.25µs  max=97.38ms  p(90)=17.21µs p(95)=102.29µs p(99.9)=2.1ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.54ms min=7.9ms   med=12.02ms max=288.21ms p(90)=15.54ms p(95)=16.96ms  p(99.9)=24.59ms
     http_reqs......................: 466797  3859.830294/s
     iteration_duration.............: avg=12.84ms min=8.1ms   med=12.31ms max=300.01ms p(90)=15.88ms p(95)=17.33ms  p(99.9)=25.05ms
     iterations.....................: 466697  3859.003418/s
     success_rate...................: 100.00% ✓ 466697      ✗ 0     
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

     checks.........................: 100.00% ✓ 1313454     ✗ 0     
     data_received..................: 38 GB   317 MB/s
     data_sent......................: 526 MB  4.4 MB/s
     http_req_blocked...............: avg=2.4µs   min=801ns   med=1.86µs  max=3.62ms   p(90)=3.02µs  p(95)=3.66µs  p(99.9)=24.77µs
     http_req_connecting............: avg=215ns   min=0s      med=0s      max=3.58ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=13.51ms min=8.27ms  med=13.11ms max=301.02ms p(90)=16.42ms p(95)=17.64ms p(99.9)=24.78ms
       { expected_response:true }...: avg=13.51ms min=8.27ms  med=13.11ms max=301.02ms p(90)=16.42ms p(95)=17.64ms p(99.9)=24.78ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 437918
     http_req_receiving.............: avg=65.42µs min=23.41µs med=42.78µs max=116.62ms p(90)=85.5µs  p(95)=164.8µs p(99.9)=1.48ms 
     http_req_sending...............: avg=30.05µs min=4.11µs  med=7.97µs  max=158.55ms p(90)=14.88µs p(95)=92.19µs p(99.9)=1.58ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=13.41ms min=8.22ms  med=13.02ms max=294.78ms p(90)=16.32ms p(95)=17.52ms p(99.9)=24.59ms
     http_reqs......................: 437918  3620.757227/s
     iteration_duration.............: avg=13.69ms min=8.43ms  med=13.29ms max=309.94ms p(90)=16.61ms p(95)=17.82ms p(99.9)=24.99ms
     iterations.....................: 437818  3619.930415/s
     success_rate...................: 100.00% ✓ 437818      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.2-nightly.afa2c420)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1298559     ✗ 0     
     data_received..................: 38 GB   313 MB/s
     data_sent......................: 520 MB  4.3 MB/s
     http_req_blocked...............: avg=2.92µs  min=922ns   med=2.33µs  max=3.76ms   p(90)=3.74µs  p(95)=4.51µs   p(99.9)=31.05µs
     http_req_connecting............: avg=228ns   min=0s      med=0s      max=3.72ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.65ms min=8.12ms  med=13.21ms max=260.37ms p(90)=16.77ms p(95)=18.08ms  p(99.9)=25.85ms
       { expected_response:true }...: avg=13.65ms min=8.12ms  med=13.21ms max=260.37ms p(90)=16.77ms p(95)=18.08ms  p(99.9)=25.85ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 432953
     http_req_receiving.............: avg=72.07µs min=23.59µs med=45.7µs  max=74.17ms  p(90)=95.69µs p(95)=187.23µs p(99.9)=1.78ms 
     http_req_sending...............: avg=34.22µs min=4.43µs  med=8.85µs  max=195.52ms p(90)=17.2µs  p(95)=103.48µs p(99.9)=1.79ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.55ms min=8.07ms  med=13.11ms max=259.87ms p(90)=16.64ms p(95)=17.95ms  p(99.9)=25.61ms
     http_reqs......................: 432953  3579.661791/s
     iteration_duration.............: avg=13.85ms min=8.29ms  med=13.4ms  max=290.21ms p(90)=16.96ms p(95)=18.28ms  p(99.9)=26.05ms
     iterations.....................: 432853  3578.83499/s
     success_rate...................: 100.00% ✓ 432853      ✗ 0     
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

     checks.........................: 100.00% ✓ 631284      ✗ 0     
     data_received..................: 18 GB   151 MB/s
     data_sent......................: 253 MB  2.1 MB/s
     http_req_blocked...............: avg=3.25µs  min=892ns   med=2.39µs  max=4.03ms   p(90)=4.38µs   p(95)=5.24µs   p(99.9)=30.45µs 
     http_req_connecting............: avg=460ns   min=0s      med=0s      max=3.98ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=28.28ms min=17.68ms med=27.81ms max=310.53ms p(90)=32.57ms  p(95)=34.41ms  p(99.9)=46.41ms 
       { expected_response:true }...: avg=28.28ms min=17.68ms med=27.81ms max=310.53ms p(90)=32.57ms  p(95)=34.41ms  p(99.9)=46.41ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 210528
     http_req_receiving.............: avg=95.21µs min=25.23µs med=57.45µs max=232.86ms p(90)=103.68µs p(95)=129.19µs p(99.9)=1.25ms  
     http_req_sending...............: avg=23.77µs min=4.44µs  med=10.82µs max=32.53ms  p(90)=20.09µs  p(95)=25.61µs  p(99.9)=886.75µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.16ms min=17.56ms med=27.71ms max=85.43ms  p(90)=32.47ms  p(95)=34.3ms   p(99.9)=46.25ms 
     http_reqs......................: 210528  1726.979814/s
     iteration_duration.............: avg=28.5ms  min=19.09ms med=28.02ms max=325.39ms p(90)=32.79ms  p(95)=34.62ms  p(99.9)=46.67ms 
     iterations.....................: 210428  1726.159506/s
     success_rate...................: 100.00% ✓ 210428      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 582018      ✗ 0     
     data_received..................: 17 GB   140 MB/s
     data_sent......................: 233 MB  1.9 MB/s
     http_req_blocked...............: avg=3.29µs  min=772ns   med=2.27µs  max=4.45ms   p(90)=4.56µs  p(95)=5.48µs   p(99.9)=32.15µs
     http_req_connecting............: avg=498ns   min=0s      med=0s      max=4.4ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.67ms min=17.64ms med=30.33ms max=297.21ms p(90)=35.47ms p(95)=36.96ms  p(99.9)=44.63ms
       { expected_response:true }...: avg=30.67ms min=17.64ms med=30.33ms max=297.21ms p(90)=35.47ms p(95)=36.96ms  p(99.9)=44.63ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 194106
     http_req_receiving.............: avg=78.07µs min=26.61µs med=55µs    max=86.8ms   p(90)=116.8µs p(95)=154.54µs p(99.9)=1.19ms 
     http_req_sending...............: avg=27.48µs min=4.54µs  med=9.6µs   max=122.24ms p(90)=21.17µs p(95)=33.82µs  p(99.9)=1.21ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.56ms min=17.56ms med=30.23ms max=296.88ms p(90)=35.37ms p(95)=36.85ms  p(99.9)=44.42ms
     http_reqs......................: 194106  1592.373057/s
     iteration_duration.............: avg=30.91ms min=18.85ms med=30.56ms max=313.78ms p(90)=35.69ms p(95)=37.17ms  p(99.9)=44.86ms
     iterations.....................: 194006  1591.552695/s
     success_rate...................: 100.00% ✓ 194006      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 534648      ✗ 0     
     data_received..................: 16 GB   128 MB/s
     data_sent......................: 214 MB  1.8 MB/s
     http_req_blocked...............: avg=2.97µs  min=872ns   med=2.07µs  max=4.43ms   p(90)=3.62µs  p(95)=4.36µs   p(99.9)=32.32µs 
     http_req_connecting............: avg=529ns   min=0s      med=0s      max=4.37ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.45ms min=18.63ms med=32.76ms max=297.91ms p(90)=40.29ms p(95)=42.65ms  p(99.9)=54.56ms 
       { expected_response:true }...: avg=33.45ms min=18.63ms med=32.76ms max=297.91ms p(90)=40.29ms p(95)=42.65ms  p(99.9)=54.56ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 178316
     http_req_receiving.............: avg=71.5µs  min=26.45µs med=58.66µs max=112.9ms  p(90)=97.75µs p(95)=116.74µs p(99.9)=706.14µs
     http_req_sending...............: avg=21.28µs min=4.29µs  med=9.39µs  max=174.49ms p(90)=16.2µs  p(95)=20.34µs  p(99.9)=765.31µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.36ms min=18.53ms med=32.67ms max=280.43ms p(90)=40.2ms  p(95)=42.55ms  p(99.9)=54.42ms 
     http_reqs......................: 178316  1462.337427/s
     iteration_duration.............: avg=33.66ms min=20.35ms med=32.95ms max=313.6ms  p(90)=40.49ms p(95)=42.84ms  p(99.9)=54.79ms 
     iterations.....................: 178216  1461.517345/s
     success_rate...................: 100.00% ✓ 178216      ✗ 0     
     vus............................: 50      min=0         max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 379665      ✗ 0     
     data_received..................: 11 GB   92 MB/s
     data_sent......................: 152 MB  1.3 MB/s
     http_req_blocked...............: avg=4.77µs  min=912ns   med=2.34µs  max=8.24ms   p(90)=3.86µs  p(95)=4.54µs   p(99.9)=36.6µs  
     http_req_connecting............: avg=2.07µs  min=0s      med=0s      max=8.21ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=47.16ms min=10.42ms med=42.32ms max=285.44ms p(90)=63.98ms p(95)=71.12ms  p(99.9)=134.36ms
       { expected_response:true }...: avg=47.16ms min=10.42ms med=42.32ms max=285.44ms p(90)=63.98ms p(95)=71.12ms  p(99.9)=134.36ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 126655
     http_req_receiving.............: avg=73.08µs min=29.17µs med=62.63µs max=170.89ms p(90)=96.79µs p(95)=109.74µs p(99.9)=557.18µs
     http_req_sending...............: avg=19.34µs min=4.59µs  med=11.61µs max=102.63ms p(90)=17.7µs  p(95)=20.25µs  p(99.9)=663.07µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.06ms min=10.33ms med=42.23ms max=284.22ms p(90)=63.89ms p(95)=71ms     p(99.9)=134.2ms 
     http_reqs......................: 126655  1045.581519/s
     iteration_duration.............: avg=47.4ms  min=12.27ms med=42.54ms max=313.06ms p(90)=64.2ms  p(95)=71.34ms  p(99.9)=134.65ms
     iterations.....................: 126555  1044.755983/s
     success_rate...................: 100.00% ✓ 126555      ✗ 0     
     vus............................: 50      min=0         max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.52088f6f)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 211467     ✗ 0    
     data_received..................: 6.2 GB  51 MB/s
     data_sent......................: 85 MB   694 kB/s
     http_req_blocked...............: avg=5.3µs   min=1.09µs  med=2.91µs  max=5.9ms    p(90)=4.36µs   p(95)=4.88µs   p(99.9)=44.8µs  
     http_req_connecting............: avg=2.16µs  min=0s      med=0s      max=5.87ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=84.79ms min=18.88ms med=83.5ms  max=307.18ms p(90)=104.17ms p(95)=110.73ms p(99.9)=143.71ms
       { expected_response:true }...: avg=84.79ms min=18.88ms med=83.5ms  max=307.18ms p(90)=104.17ms p(95)=110.73ms p(99.9)=143.71ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 70589
     http_req_receiving.............: avg=79.2µs  min=28.38µs med=73.73µs max=79.39ms  p(90)=103.86µs p(95)=115.11µs p(99.9)=507.95µs
     http_req_sending...............: avg=23.82µs min=4.88µs  med=14.59µs max=132.3ms  p(90)=19.53µs  p(95)=21.45µs  p(99.9)=649.37µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=84.68ms min=18.81ms med=83.4ms  max=301.45ms p(90)=104.07ms p(95)=110.63ms p(99.9)=143.03ms
     http_reqs......................: 70589   578.018436/s
     iteration_duration.............: avg=85.13ms min=34.02ms med=83.77ms max=333.76ms p(90)=104.42ms p(95)=110.98ms p(99.9)=144.62ms
     iterations.....................: 70489   577.199585/s
     success_rate...................: 100.00% ✓ 70489      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 186822     ✗ 0    
     data_received..................: 5.5 GB  45 MB/s
     data_sent......................: 75 MB   613 kB/s
     http_req_blocked...............: avg=5.86µs  min=972ns   med=2.62µs  max=8.31ms   p(90)=3.98µs   p(95)=4.53µs   p(99.9)=50.98µs 
     http_req_connecting............: avg=2.9µs   min=0s      med=0s      max=8.27ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=96ms    min=19.78ms med=95.16ms max=337.32ms p(90)=114.95ms p(95)=121.16ms p(99.9)=151.81ms
       { expected_response:true }...: avg=96ms    min=19.78ms med=95.16ms max=337.32ms p(90)=114.95ms p(95)=121.16ms p(99.9)=151.81ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 62374
     http_req_receiving.............: avg=78.19µs min=27.22µs med=68.23µs max=79.78ms  p(90)=101.63µs p(95)=114.15µs p(99.9)=688.54µs
     http_req_sending...............: avg=19.24µs min=4.43µs  med=12.54µs max=54.39ms  p(90)=18.34µs  p(95)=20.26µs  p(99.9)=768.67µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=95.9ms  min=19.66ms med=95.06ms max=331.33ms p(90)=114.85ms p(95)=121.07ms p(99.9)=151.18ms
     http_reqs......................: 62374   510.490571/s
     iteration_duration.............: avg=96.37ms min=38.93ms med=95.41ms max=365.02ms p(90)=115.18ms p(95)=121.39ms p(99.9)=154.19ms
     iterations.....................: 62274   509.672136/s
     success_rate...................: 100.00% ✓ 62274      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 143874     ✗ 0    
     data_received..................: 4.2 GB  35 MB/s
     data_sent......................: 58 MB   473 kB/s
     http_req_blocked...............: avg=8.71µs   min=1.22µs  med=3.16µs   max=9.91ms   p(90)=4.63µs   p(95)=5.25µs   p(99.9)=771.76µs
     http_req_connecting............: avg=5.21µs   min=0s      med=0s       max=9.72ms   p(90)=0s       p(95)=0s       p(99.9)=510.12µs
     http_req_duration..............: avg=124.65ms min=17.17ms med=122.8ms  max=352.46ms p(90)=153.65ms p(95)=167.83ms p(99.9)=306.99ms
       { expected_response:true }...: avg=124.65ms min=17.17ms med=122.8ms  max=352.46ms p(90)=153.65ms p(95)=167.83ms p(99.9)=306.99ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 48058
     http_req_receiving.............: avg=78.44µs  min=31.54µs med=70.68µs  max=24.24ms  p(90)=104.39µs p(95)=116.79µs p(99.9)=582.75µs
     http_req_sending...............: avg=19.76µs  min=5.51µs  med=14.27µs  max=55.63ms  p(90)=20µs     p(95)=22.07µs  p(99.9)=744µs   
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=124.55ms min=17.03ms med=122.71ms max=352.37ms p(90)=153.56ms p(95)=167.73ms p(99.9)=306.92ms
     http_reqs......................: 48058   394.039219/s
     iteration_duration.............: avg=125.13ms min=30.26ms med=123.11ms max=352.68ms p(90)=153.94ms p(95)=168.18ms p(99.9)=308.61ms
     iterations.....................: 47958   393.219295/s
     success_rate...................: 100.00% ✓ 47958      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 98754      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   324 kB/s
     http_req_blocked...............: avg=6.14µs   min=1.14µs  med=2.91µs   max=4.35ms   p(90)=4.2µs    p(95)=4.71µs   p(99.9)=1.52ms  
     http_req_connecting............: avg=3.04µs   min=0s      med=0s       max=4.3ms    p(90)=0s       p(95)=0s       p(99.9)=1.5ms   
     http_req_duration..............: avg=181.59ms min=22.05ms med=182.4ms  max=394.71ms p(90)=204.73ms p(95)=209.61ms p(99.9)=279.02ms
       { expected_response:true }...: avg=181.59ms min=22.05ms med=182.4ms  max=394.71ms p(90)=204.73ms p(95)=209.61ms p(99.9)=279.02ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33018
     http_req_receiving.............: avg=87.47µs  min=31.3µs  med=82.42µs  max=46.48ms  p(90)=111.68µs p(95)=122.35µs p(99.9)=497.99µs
     http_req_sending...............: avg=21.99µs  min=4.95µs  med=15.42µs  max=33.21ms  p(90)=19.45µs  p(95)=21.26µs  p(99.9)=468.64µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=181.48ms min=21.91ms med=182.24ms max=394.19ms p(90)=204.61ms p(95)=209.51ms p(99.9)=278.84ms
     http_reqs......................: 33018   269.406234/s
     iteration_duration.............: avg=182.36ms min=41.57ms med=182.92ms max=401.88ms p(90)=205.01ms p(95)=209.88ms p(99.9)=282.45ms
     iterations.....................: 32918   268.590296/s
     success_rate...................: 100.00% ✓ 32918      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

