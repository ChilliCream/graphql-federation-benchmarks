## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.2 | 3,962 | 3,970 | 3,955 | 0.2% | 349 MB | 90.2 KB |  |
| fusion-nightly-aot-11 | 16.8.3-p.1 | 3,950 | 3,957 | 3,945 | 0.1% | 82 MB | 21.3 KB |  |
| nitro-router | 16.8.3-p.1 | 3,944 | 3,958 | 3,929 | 0.3% | 120 MB | 31.0 KB |  |
| fusion-nightly-net-11 | 16.8.3-p.1 | 3,943 | 3,961 | 3,940 | 0.3% | 344 MB | 89.4 KB |  |
| nitro-router-fed | 16.8.3-p.1 | 3,943 | 3,947 | 3,925 | 0.2% | 115 MB | 29.8 KB |  |
| fusion-aot-11 | 16.8.2 | 3,937 | 3,944 | 3,936 | 0.1% | 85 MB | 22.1 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,925 | 3,939 | 3,894 | 0.5% | 2,303 MB | 600.9 KB |  |
| fusion-nightly-fed-aot-11 | 16.8.3-p.1 | 3,923 | 3,938 | 3,898 | 0.4% | 87 MB | 22.6 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 3,907 | 3,919 | 3,900 | 0.2% | 87 MB | 22.7 KB |  |
| fusion-nightly-fed-net-11 | 16.8.3-p.1 | 3,906 | 3,913 | 3,883 | 0.3% | 343 MB | 90.0 KB |  |
| fusion-fed-net-11 | 16.8.2 | 3,884 | 3,903 | 3,881 | 0.3% | 344 MB | 90.8 KB |  |
| hive-router | v0.3.27 | 3,635 | 3,643 | 3,633 | 0.1% | 82 MB | 23.1 KB |  |
| hive-router-nightly | v0.6.1-nightly.9a66ed4a | 3,614 | 3,643 | 3,610 | 0.4% | 82 MB | 23.2 KB |  |
| caliban | 3.2.1 | 1,614 | 1,617 | 1,612 | 0.1% | 4,584 MB | 2,908.1 KB |  |
| grafbase | 0.53.5 | 1,595 | 1,603 | 1,584 | 0.5% | 99 MB | 63.6 KB |  |
| cosmo | 0.382.0 | 1,457 | 1,460 | 1,455 | 0.1% | 158 MB | 110.7 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 976 | 977 | 968 | 0.4% | 2,259 MB | 2,370.4 KB |  |
| apollo-router | v2.19.2 | 554 | 555 | 553 | 0.1% | 181 MB | 334.9 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.1243adc2 | 500 | 507 | 499 | 0.7% | 180 MB | 369.7 KB |  |
| hive-gateway | 3.1.0 | 365 | 366 | 365 | 0.2% | 3,242 MB | 9,094.6 KB |  |
| apollo-gateway | 2.14.5 | 274 | 275 | 273 | 0.3% | 2,059 MB | 7,695.2 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1437240     ✗ 0     
     data_received..................: 42 GB   347 MB/s
     data_sent......................: 576 MB  4.8 MB/s
     http_req_blocked...............: avg=3.13µs  min=861ns   med=2.17µs  max=8.99ms   p(90)=3.46µs  p(95)=4.2µs    p(99.9)=28.95µs
     http_req_connecting............: avg=591ns   min=0s      med=0s      max=8.95ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.32ms min=7.9ms   med=11.78ms max=265.48ms p(90)=15.24ms p(95)=16.69ms  p(99.9)=24.43ms
       { expected_response:true }...: avg=12.32ms min=7.9ms   med=11.78ms max=265.48ms p(90)=15.24ms p(95)=16.69ms  p(99.9)=24.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 479180
     http_req_receiving.............: avg=74.06µs min=23.38µs med=43.62µs max=184.05ms p(90)=94.41µs p(95)=193.16µs p(99.9)=2.3ms  
     http_req_sending...............: avg=34.53µs min=4.23µs  med=8.17µs  max=185.77ms p(90)=17.11µs p(95)=100.99µs p(99.9)=2.11ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.21ms min=7.85ms  med=11.68ms max=261.9ms  p(90)=15.09ms p(95)=16.52ms  p(99.9)=24.19ms
     http_reqs......................: 479180  3962.622225/s
     iteration_duration.............: avg=12.51ms min=8.06ms  med=11.97ms max=288.3ms  p(90)=15.44ms p(95)=16.89ms  p(99.9)=24.65ms
     iterations.....................: 479080  3961.795266/s
     success_rate...................: 100.00% ✓ 479080      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-aot-11 (HotChocolate subgraphs) (16.8.3-p.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1432668     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 574 MB  4.7 MB/s
     http_req_blocked...............: avg=2.78µs  min=912ns   med=2.27µs  max=3.44ms   p(90)=3.61µs  p(95)=4.36µs   p(99.9)=29.83µs
     http_req_connecting............: avg=125ns   min=0s      med=0s      max=2.97ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.35ms min=7.9ms   med=11.8ms  max=277.68ms p(90)=15.31ms p(95)=16.81ms  p(99.9)=24.9ms 
       { expected_response:true }...: avg=12.35ms min=7.9ms   med=11.8ms  max=277.68ms p(90)=15.31ms p(95)=16.81ms  p(99.9)=24.9ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 477656
     http_req_receiving.............: avg=73.78µs min=24.09µs med=45.32µs max=16.35ms  p(90)=95.19µs p(95)=193.44µs p(99.9)=2.14ms 
     http_req_sending...............: avg=34.22µs min=4.43µs  med=8.6µs   max=175.18ms p(90)=17.53µs p(95)=103.08µs p(99.9)=2.06ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.25ms min=7.85ms  med=11.7ms  max=277.3ms  p(90)=15.17ms p(95)=16.64ms  p(99.9)=24.68ms
     http_reqs......................: 477656  3950.041485/s
     iteration_duration.............: avg=12.55ms min=8.04ms  med=12ms    max=285.93ms p(90)=15.51ms p(95)=17.02ms  p(99.9)=25.11ms
     iterations.....................: 477556  3949.214522/s
     success_rate...................: 100.00% ✓ 477556      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.3-p.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1430625     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 573 MB  4.7 MB/s
     http_req_blocked...............: avg=2.5µs   min=801ns   med=1.88µs  max=6.11ms   p(90)=2.96µs  p(95)=3.57µs  p(99.9)=25.92µs
     http_req_connecting............: avg=297ns   min=0s      med=0s      max=5.91ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=12.38ms min=7.88ms  med=11.9ms  max=275.42ms p(90)=15.14ms p(95)=16.46ms p(99.9)=23.99ms
       { expected_response:true }...: avg=12.38ms min=7.88ms  med=11.9ms  max=275.42ms p(90)=15.14ms p(95)=16.46ms p(99.9)=23.99ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 476975
     http_req_receiving.............: avg=68.89µs min=23.75µs med=42.88µs max=158.28ms p(90)=87.4µs  p(95)=177.3µs p(99.9)=1.87ms 
     http_req_sending...............: avg=33.21µs min=4.2µs   med=7.84µs  max=171.14ms p(90)=14.87µs p(95)=94.13µs p(99.9)=2ms    
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=12.28ms min=7.82ms  med=11.81ms max=274.2ms  p(90)=15.01ms p(95)=16.32ms p(99.9)=23.76ms
     http_reqs......................: 476975  3944.207796/s
     iteration_duration.............: avg=12.57ms min=8.05ms  med=12.09ms max=286.64ms p(90)=15.33ms p(95)=16.66ms p(99.9)=24.19ms
     iterations.....................: 476875  3943.380875/s
     success_rate...................: 100.00% ✓ 476875      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-net-11 (HotChocolate subgraphs) (16.8.3-p.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1430163     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 573 MB  4.7 MB/s
     http_req_blocked...............: avg=2.34µs  min=792ns   med=1.84µs  max=3.59ms   p(90)=2.87µs  p(95)=3.44µs   p(99.9)=21.97µs
     http_req_connecting............: avg=183ns   min=0s      med=0s      max=3.55ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.38ms min=7.87ms  med=11.91ms max=262.26ms p(90)=15.21ms p(95)=16.51ms  p(99.9)=23.71ms
       { expected_response:true }...: avg=12.38ms min=7.87ms  med=11.91ms max=262.26ms p(90)=15.21ms p(95)=16.51ms  p(99.9)=23.71ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 476821
     http_req_receiving.............: avg=68.62µs min=24.36µs med=42.73µs max=153.32ms p(90)=85.48µs p(95)=175.34µs p(99.9)=2.07ms 
     http_req_sending...............: avg=32.05µs min=4.31µs  med=7.79µs  max=172.83ms p(90)=14.3µs  p(95)=92.71µs  p(99.9)=1.93ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.28ms min=7.82ms  med=11.82ms max=261.56ms p(90)=15.08ms p(95)=16.36ms  p(99.9)=23.49ms
     http_reqs......................: 476821  3943.017258/s
     iteration_duration.............: avg=12.57ms min=8.02ms  med=12.1ms  max=293.21ms p(90)=15.4ms  p(95)=16.7ms   p(99.9)=23.93ms
     iterations.....................: 476721  3942.190319/s
     success_rate...................: 100.00% ✓ 476721      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.3-p.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1430538     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 573 MB  4.7 MB/s
     http_req_blocked...............: avg=2.39µs  min=802ns   med=1.86µs  max=4.36ms   p(90)=2.97µs  p(95)=3.63µs   p(99.9)=24.81µs
     http_req_connecting............: avg=198ns   min=0s      med=0s      max=4.31ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.38ms min=7.88ms  med=11.91ms max=278.12ms p(90)=15.13ms p(95)=16.43ms  p(99.9)=24.1ms 
       { expected_response:true }...: avg=12.38ms min=7.88ms  med=11.91ms max=278.12ms p(90)=15.13ms p(95)=16.43ms  p(99.9)=24.1ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 476946
     http_req_receiving.............: avg=69.16µs min=24.14µs med=43.5µs  max=76.45ms  p(90)=88.6µs  p(95)=175.46µs p(99.9)=2.02ms 
     http_req_sending...............: avg=32.9µs  min=4.41µs  med=7.94µs  max=114.43ms p(90)=16µs    p(95)=94.15µs  p(99.9)=2.06ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.27ms min=7.83ms  med=11.81ms max=277.61ms p(90)=15ms    p(95)=16.29ms  p(99.9)=23.77ms
     http_reqs......................: 476946  3943.989135/s
     iteration_duration.............: avg=12.57ms min=8.01ms  med=12.1ms  max=290.57ms p(90)=15.32ms p(95)=16.63ms  p(99.9)=24.31ms
     iterations.....................: 476846  3943.16221/s
     success_rate...................: 100.00% ✓ 476846      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1427955     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 572 MB  4.7 MB/s
     http_req_blocked...............: avg=2.34µs  min=801ns   med=1.81µs  max=3.67ms   p(90)=2.89µs  p(95)=3.53µs   p(99.9)=24.46µs
     http_req_connecting............: avg=206ns   min=0s      med=0s      max=3.62ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.4ms  min=7.93ms  med=11.92ms max=274.18ms p(90)=15.24ms p(95)=16.54ms  p(99.9)=23.69ms
       { expected_response:true }...: avg=12.4ms  min=7.93ms  med=11.92ms max=274.18ms p(90)=15.24ms p(95)=16.54ms  p(99.9)=23.69ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 476085
     http_req_receiving.............: avg=69.51µs min=24.89µs med=43.91µs max=167.11ms p(90)=89.11µs p(95)=174.96µs p(99.9)=1.85ms 
     http_req_sending...............: avg=31.72µs min=4.13µs  med=7.69µs  max=135.68ms p(90)=15.55µs p(95)=93.64µs  p(99.9)=1.87ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.3ms  min=7.86ms  med=11.83ms max=274.01ms p(90)=15.12ms p(95)=16.4ms   p(99.9)=23.44ms
     http_reqs......................: 476085  3937.026062/s
     iteration_duration.............: avg=12.59ms min=8.09ms  med=12.11ms max=285.09ms p(90)=15.43ms p(95)=16.73ms  p(99.9)=23.87ms
     iterations.....................: 475985  3936.199103/s
     success_rate...................: 100.00% ✓ 475985      ✗ 0     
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

     checks.........................: 100.00% ✓ 1424013     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 571 MB  4.7 MB/s
     http_req_blocked...............: avg=2.46µs  min=821ns   med=1.92µs  max=4.12ms   p(90)=3.04µs  p(95)=3.68µs   p(99.9)=24.21µs
     http_req_connecting............: avg=207ns   min=0s      med=0s      max=4.07ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.44ms min=7.9ms   med=11.96ms max=292.85ms p(90)=15.15ms p(95)=16.51ms  p(99.9)=24.04ms
       { expected_response:true }...: avg=12.44ms min=7.9ms   med=11.96ms max=292.85ms p(90)=15.15ms p(95)=16.51ms  p(99.9)=24.04ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474771
     http_req_receiving.............: avg=68.36µs min=22.31µs med=42.89µs max=134.1ms  p(90)=86.73µs p(95)=178.96µs p(99.9)=1.82ms 
     http_req_sending...............: avg=32.67µs min=4.47µs  med=8.2µs   max=146.87ms p(90)=15.19µs p(95)=96.48µs  p(99.9)=1.9ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.34ms min=7.83ms  med=11.87ms max=276.57ms p(90)=15.01ms p(95)=16.36ms  p(99.9)=23.84ms
     http_reqs......................: 474771  3925.75804/s
     iteration_duration.............: avg=12.63ms min=8.05ms  med=12.15ms max=308.17ms p(90)=15.34ms p(95)=16.71ms  p(99.9)=24.25ms
     iterations.....................: 474671  3924.931166/s
     success_rate...................: 100.00% ✓ 474671      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-aot-11 (HotChocolate subgraphs) (16.8.3-p.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1422996     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.8µs   min=812ns   med=2.21µs  max=4.47ms   p(90)=3.54µs  p(95)=4.29µs   p(99.9)=30.14µs
     http_req_connecting............: avg=218ns   min=0s      med=0s      max=4.41ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.44ms min=7.86ms  med=11.92ms max=284.56ms p(90)=15.38ms p(95)=16.8ms   p(99.9)=24.33ms
       { expected_response:true }...: avg=12.44ms min=7.86ms  med=11.92ms max=284.56ms p(90)=15.38ms p(95)=16.8ms   p(99.9)=24.33ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474432
     http_req_receiving.............: avg=73.94µs min=24.09µs med=45.15µs max=149.45ms p(90)=94.4µs  p(95)=188.84µs p(99.9)=2.21ms 
     http_req_sending...............: avg=33.95µs min=4.39µs  med=8.34µs  max=180.8ms  p(90)=17.35µs p(95)=100.8µs  p(99.9)=2.13ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.33ms min=7.82ms  med=11.82ms max=259.07ms p(90)=15.24ms p(95)=16.63ms  p(99.9)=24.08ms
     http_reqs......................: 474432  3923.239307/s
     iteration_duration.............: avg=12.64ms min=8.04ms  med=12.11ms max=297.27ms p(90)=15.58ms p(95)=17ms     p(99.9)=24.55ms
     iterations.....................: 474332  3922.412373/s
     success_rate...................: 100.00% ✓ 474332      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1417431     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.42µs  min=761ns   med=1.84µs  max=4.34ms   p(90)=3.03µs  p(95)=3.75µs   p(99.9)=23.39µs
     http_req_connecting............: avg=211ns   min=0s      med=0s      max=4.24ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.5ms  min=7.89ms  med=12.03ms max=278.58ms p(90)=15.33ms p(95)=16.6ms   p(99.9)=24.13ms
       { expected_response:true }...: avg=12.5ms  min=7.89ms  med=12.03ms max=278.58ms p(90)=15.33ms p(95)=16.6ms   p(99.9)=24.13ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472577
     http_req_receiving.............: avg=69.07µs min=23.61µs med=43.28µs max=176.29ms p(90)=89.12µs p(95)=174.49µs p(99.9)=1.9ms  
     http_req_sending...............: avg=31.96µs min=4.2µs   med=7.73µs  max=121.65ms p(90)=15.43µs p(95)=92.97µs  p(99.9)=2.01ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.39ms min=7.85ms  med=11.93ms max=278.24ms p(90)=15.21ms p(95)=16.46ms  p(99.9)=23.91ms
     http_reqs......................: 472577  3907.859758/s
     iteration_duration.............: avg=12.69ms min=7.99ms  med=12.22ms max=292.1ms  p(90)=15.52ms p(95)=16.79ms  p(99.9)=24.33ms
     iterations.....................: 472477  3907.032833/s
     success_rate...................: 100.00% ✓ 472477      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-net-11 (HotChocolate subgraphs) (16.8.3-p.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1416930     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.31µs  min=742ns   med=1.8µs   max=9.26ms   p(90)=2.91µs  p(95)=3.58µs   p(99.9)=23.48µs
     http_req_connecting............: avg=168ns   min=0s      med=0s      max=9.23ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.5ms  min=7.84ms  med=12.03ms max=283.18ms p(90)=15.36ms p(95)=16.64ms  p(99.9)=23.93ms
       { expected_response:true }...: avg=12.5ms  min=7.84ms  med=12.03ms max=283.18ms p(90)=15.36ms p(95)=16.64ms  p(99.9)=23.93ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472410
     http_req_receiving.............: avg=70.73µs min=24.61µs med=44.73µs max=207.99ms p(90)=92.2µs  p(95)=174.89µs p(99.9)=1.88ms 
     http_req_sending...............: avg=31.48µs min=4.15µs  med=7.72µs  max=210.56ms p(90)=15.94µs p(95)=93.55µs  p(99.9)=1.83ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.4ms  min=7.8ms   med=11.93ms max=282.94ms p(90)=15.24ms p(95)=16.5ms   p(99.9)=23.69ms
     http_reqs......................: 472410  3906.523199/s
     iteration_duration.............: avg=12.69ms min=8.01ms  med=12.22ms max=294.13ms p(90)=15.55ms p(95)=16.83ms  p(99.9)=24.16ms
     iterations.....................: 472310  3905.696264/s
     success_rate...................: 100.00% ✓ 472310      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1408983     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 565 MB  4.7 MB/s
     http_req_blocked...............: avg=2.75µs  min=842ns   med=2.2µs   max=3.61ms   p(90)=3.47µs  p(95)=4.16µs   p(99.9)=30.93µs
     http_req_connecting............: avg=198ns   min=0s      med=0s      max=3.54ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.57ms min=7.88ms  med=12.05ms max=287.31ms p(90)=15.57ms p(95)=16.97ms  p(99.9)=24.58ms
       { expected_response:true }...: avg=12.57ms min=7.88ms  med=12.05ms max=287.31ms p(90)=15.57ms p(95)=16.97ms  p(99.9)=24.58ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 469761
     http_req_receiving.............: avg=75.06µs min=23.97µs med=46.21µs max=77.61ms  p(90)=96.19µs p(95)=189.42µs p(99.9)=2.26ms 
     http_req_sending...............: avg=34.01µs min=4.19µs  med=8.31µs  max=171.2ms  p(90)=16.83µs p(95)=100.84µs p(99.9)=2.12ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.46ms min=7.81ms  med=11.95ms max=287ms    p(90)=15.42ms p(95)=16.81ms  p(99.9)=24.34ms
     http_reqs......................: 469761  3884.522993/s
     iteration_duration.............: avg=12.76ms min=8.01ms  med=12.24ms max=296.57ms p(90)=15.76ms p(95)=17.17ms  p(99.9)=24.81ms
     iterations.....................: 469661  3883.696078/s
     success_rate...................: 100.00% ✓ 469661      ✗ 0     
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

     checks.........................: 100.00% ✓ 1318779     ✗ 0     
     data_received..................: 39 GB   318 MB/s
     data_sent......................: 528 MB  4.4 MB/s
     http_req_blocked...............: avg=2.37µs  min=802ns   med=1.85µs  max=3.37ms   p(90)=3.01µs  p(95)=3.68µs   p(99.9)=27.8µs 
     http_req_connecting............: avg=193ns   min=0s      med=0s      max=3.3ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.45ms min=7.94ms  med=13.04ms max=276.86ms p(90)=16.37ms p(95)=17.58ms  p(99.9)=24.73ms
       { expected_response:true }...: avg=13.45ms min=7.94ms  med=13.04ms max=276.86ms p(90)=16.37ms p(95)=17.58ms  p(99.9)=24.73ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 439693
     http_req_receiving.............: avg=66.28µs min=23.16µs med=42.34µs max=9.89ms   p(90)=88.39µs p(95)=174.65µs p(99.9)=1.63ms 
     http_req_sending...............: avg=31.73µs min=4.18µs  med=7.88µs  max=200.26ms p(90)=15.71µs p(95)=96.57µs  p(99.9)=1.71ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.35ms min=7.89ms  med=12.94ms max=276.33ms p(90)=16.26ms p(95)=17.46ms  p(99.9)=24.5ms 
     http_reqs......................: 439693  3635.342189/s
     iteration_duration.............: avg=13.64ms min=8.08ms  med=13.22ms max=287.36ms p(90)=16.56ms p(95)=17.77ms  p(99.9)=24.93ms
     iterations.....................: 439593  3634.515398/s
     success_rate...................: 100.00% ✓ 439593      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.1-nightly.9a66ed4a)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1311126     ✗ 0     
     data_received..................: 38 GB   316 MB/s
     data_sent......................: 525 MB  4.3 MB/s
     http_req_blocked...............: avg=2.88µs  min=841ns   med=2.32µs  max=4.05ms   p(90)=3.71µs  p(95)=4.47µs   p(99.9)=30.17µs
     http_req_connecting............: avg=220ns   min=0s      med=0s      max=4ms      p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.52ms min=8.01ms  med=13.08ms max=280.17ms p(90)=16.6ms  p(95)=17.88ms  p(99.9)=25.38ms
       { expected_response:true }...: avg=13.52ms min=8.01ms  med=13.08ms max=280.17ms p(90)=16.6ms  p(95)=17.88ms  p(99.9)=25.38ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 437142
     http_req_receiving.............: avg=70.74µs min=23.03µs med=44.04µs max=120.8ms  p(90)=94.2µs  p(95)=186.27µs p(99.9)=1.88ms 
     http_req_sending...............: avg=33.6µs  min=4.16µs  med=8.64µs  max=226.32ms p(90)=17.28µs p(95)=101.88µs p(99.9)=1.92ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.42ms min=7.96ms  med=12.98ms max=279.69ms p(90)=16.47ms p(95)=17.75ms  p(99.9)=25.2ms 
     http_reqs......................: 437142  3614.237209/s
     iteration_duration.............: avg=13.72ms min=8.2ms   med=13.27ms max=289.49ms p(90)=16.79ms p(95)=18.07ms  p(99.9)=25.58ms
     iterations.....................: 437042  3613.410421/s
     success_rate...................: 100.00% ✓ 437042      ✗ 0     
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

     checks.........................: 100.00% ✓ 589950      ✗ 0     
     data_received..................: 17 GB   141 MB/s
     data_sent......................: 236 MB  1.9 MB/s
     http_req_blocked...............: avg=3.03µs  min=932ns   med=2.26µs  max=4ms      p(90)=3.84µs  p(95)=4.57µs   p(99.9)=27.18µs 
     http_req_connecting............: avg=450ns   min=0s      med=0s      max=3.96ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=30.29ms min=17.86ms med=29.83ms max=293.17ms p(90)=35.08ms p(95)=37.01ms  p(99.9)=49.64ms 
       { expected_response:true }...: avg=30.29ms min=17.86ms med=29.83ms max=293.17ms p(90)=35.08ms p(95)=37.01ms  p(99.9)=49.64ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 196750
     http_req_receiving.............: avg=67.51µs min=24.93µs med=55.03µs max=64.38ms  p(90)=93.25µs p(95)=111.69µs p(99.9)=883.04µs
     http_req_sending...............: avg=22.61µs min=4.68µs  med=10.21µs max=161.41ms p(90)=17.12µs p(95)=21.31µs  p(99.9)=752.21µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=30.2ms  min=17.75ms med=29.75ms max=292.96ms p(90)=34.99ms p(95)=36.92ms  p(99.9)=49.53ms 
     http_reqs......................: 196750  1614.022174/s
     iteration_duration.............: avg=30.5ms  min=20.15ms med=30.04ms max=306.4ms  p(90)=35.28ms p(95)=37.21ms  p(99.9)=50.12ms 
     iterations.....................: 196650  1613.201833/s
     success_rate...................: 100.00% ✓ 196650      ✗ 0     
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

     checks.........................: 100.00% ✓ 583371      ✗ 0     
     data_received..................: 17 GB   140 MB/s
     data_sent......................: 234 MB  1.9 MB/s
     http_req_blocked...............: avg=2.91µs  min=842ns   med=2.21µs  max=1.93ms   p(90)=4.52µs   p(95)=5.41µs   p(99.9)=30.09µs
     http_req_connecting............: avg=176ns   min=0s      med=0s      max=1.88ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.6ms  min=17.56ms med=30.27ms max=297.34ms p(90)=35.43ms  p(95)=36.95ms  p(99.9)=44.43ms
       { expected_response:true }...: avg=30.6ms  min=17.56ms med=30.27ms max=297.34ms p(90)=35.43ms  p(95)=36.95ms  p(99.9)=44.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 194557
     http_req_receiving.............: avg=78.38µs min=25.3µs  med=53.26µs max=159.48ms p(90)=113.74µs p(95)=151.74µs p(99.9)=1.35ms 
     http_req_sending...............: avg=27.41µs min=4.45µs  med=9.46µs  max=107.22ms p(90)=21.88µs  p(95)=32.02µs  p(99.9)=1.21ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.49ms min=17.43ms med=30.17ms max=296.62ms p(90)=35.32ms  p(95)=36.84ms  p(99.9)=44.24ms
     http_reqs......................: 194557  1595.990448/s
     iteration_duration.............: avg=30.84ms min=19.7ms  med=30.5ms  max=308.52ms p(90)=35.64ms  p(95)=37.16ms  p(99.9)=44.72ms
     iterations.....................: 194457  1595.170128/s
     success_rate...................: 100.00% ✓ 194457      ✗ 0     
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

     checks.........................: 100.00% ✓ 533010      ✗ 0     
     data_received..................: 16 GB   128 MB/s
     data_sent......................: 214 MB  1.8 MB/s
     http_req_blocked...............: avg=3.45µs  min=941ns   med=2.55µs  max=3.85ms   p(90)=4.13µs   p(95)=4.89µs   p(99.9)=35.95µs 
     http_req_connecting............: avg=561ns   min=0s      med=0s      max=3.81ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.54ms min=18.11ms med=32.88ms max=296.3ms  p(90)=40.37ms  p(95)=42.68ms  p(99.9)=54.68ms 
       { expected_response:true }...: avg=33.54ms min=18.11ms med=32.88ms max=296.3ms  p(90)=40.37ms  p(95)=42.68ms  p(99.9)=54.68ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 177770
     http_req_receiving.............: avg=76.75µs min=26.09µs med=61.64µs max=193.4ms  p(90)=100.47µs p(95)=119.53µs p(99.9)=797.69µs
     http_req_sending...............: avg=22.79µs min=4.69µs  med=10.96µs max=100.03ms p(90)=17.82µs  p(95)=22.11µs  p(99.9)=796.27µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.44ms min=17.98ms med=32.79ms max=295.88ms p(90)=40.27ms  p(95)=42.58ms  p(99.9)=54.48ms 
     http_reqs......................: 177770  1457.975917/s
     iteration_duration.............: avg=33.76ms min=19.9ms  med=33.08ms max=309.35ms p(90)=40.57ms  p(95)=42.88ms  p(99.9)=55.17ms 
     iterations.....................: 177670  1457.155769/s
     success_rate...................: 100.00% ✓ 177670      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 356952     ✗ 0     
     data_received..................: 10 GB   86 MB/s
     data_sent......................: 143 MB  1.2 MB/s
     http_req_blocked...............: avg=3.43µs  min=990ns   med=2.32µs  max=3.49ms   p(90)=3.84µs  p(95)=4.43µs   p(99.9)=33.09µs 
     http_req_connecting............: avg=815ns   min=0s      med=0s      max=3.46ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=50.18ms min=19.16ms med=42.86ms max=297.83ms p(90)=74.88ms p(95)=90.12ms  p(99.9)=137.74ms
       { expected_response:true }...: avg=50.18ms min=19.16ms med=42.86ms max=297.83ms p(90)=74.88ms p(95)=90.12ms  p(99.9)=137.74ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 119084
     http_req_receiving.............: avg=74.6µs  min=25.94µs med=62.22µs max=169.94ms p(90)=95.94µs p(95)=109.64µs p(99.9)=707.16µs
     http_req_sending...............: avg=18.58µs min=4.32µs  med=11.53µs max=101.65ms p(90)=17.99µs p(95)=20.4µs   p(99.9)=649.42µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=50.08ms min=19.05ms med=42.77ms max=297.19ms p(90)=74.79ms p(95)=90.03ms  p(99.9)=137.53ms
     http_reqs......................: 119084  976.077142/s
     iteration_duration.............: avg=50.42ms min=26.34ms med=43.07ms max=327.48ms p(90)=75.12ms p(95)=90.37ms  p(99.9)=139.12ms
     iterations.....................: 118984  975.257488/s
     success_rate...................: 100.00% ✓ 118984     ✗ 0     
     vus............................: 30      min=0        max=50  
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

     checks.........................: 100.00% ✓ 203112     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 81 MB   667 kB/s
     http_req_blocked...............: avg=4.74µs  min=990ns   med=2.8µs   max=7.08ms   p(90)=4.36µs   p(95)=4.92µs   p(99.9)=48.14µs 
     http_req_connecting............: avg=1.56µs  min=0s      med=0s      max=5.7ms    p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=88.29ms min=19.46ms med=87.51ms max=312.95ms p(90)=105.3ms  p(95)=111.14ms p(99.9)=139.21ms
       { expected_response:true }...: avg=88.29ms min=19.46ms med=87.51ms max=312.95ms p(90)=105.3ms  p(95)=111.14ms p(99.9)=139.21ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 67804
     http_req_receiving.............: avg=77.08µs min=27.33µs med=69.72µs max=64.48ms  p(90)=104.03µs p(95)=117.07µs p(99.9)=593.16µs
     http_req_sending...............: avg=22.21µs min=4.55µs  med=13.49µs max=121.55ms p(90)=19.51µs  p(95)=21.54µs  p(99.9)=615.86µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=88.19ms min=19.39ms med=87.42ms max=312.25ms p(90)=105.2ms  p(95)=111.04ms p(99.9)=138.94ms
     http_reqs......................: 67804   554.947862/s
     iteration_duration.............: avg=88.63ms min=40.22ms med=87.77ms max=324.99ms p(90)=105.54ms p(95)=111.37ms p(99.9)=139.76ms
     iterations.....................: 67704   554.129403/s
     success_rate...................: 100.00% ✓ 67704      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.1243adc2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 183150     ✗ 0    
     data_received..................: 5.3 GB  44 MB/s
     data_sent......................: 73 MB   601 kB/s
     http_req_blocked...............: avg=4.43µs  min=1.04µs  med=2.6µs   max=4.13ms   p(90)=4.1µs    p(95)=4.63µs   p(99.9)=44.97µs 
     http_req_connecting............: avg=1.57µs  min=0s      med=0s      max=4.09ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=97.93ms min=19.66ms med=97.03ms max=336.52ms p(90)=119.24ms p(95)=126.11ms p(99.9)=162.43ms
       { expected_response:true }...: avg=97.93ms min=19.66ms med=97.03ms max=336.52ms p(90)=119.24ms p(95)=126.11ms p(99.9)=162.43ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61150
     http_req_receiving.............: avg=79.48µs min=27.78µs med=65.7µs  max=162.25ms p(90)=97.81µs  p(95)=110.32µs p(99.9)=524.24µs
     http_req_sending...............: avg=20.81µs min=4.87µs  med=12.62µs max=113.21ms p(90)=18.6µs   p(95)=20.46µs  p(99.9)=503.92µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=97.83ms min=19.49ms med=96.94ms max=336.35ms p(90)=119.14ms p(95)=126.02ms p(99.9)=161.78ms
     http_reqs......................: 61150   500.213296/s
     iteration_duration.............: avg=98.3ms  min=29.01ms med=97.28ms max=345.55ms p(90)=119.47ms p(95)=126.33ms p(99.9)=164.46ms
     iterations.....................: 61050   499.395286/s
     success_rate...................: 100.00% ✓ 61050      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 133710     ✗ 0    
     data_received..................: 3.9 GB  32 MB/s
     data_sent......................: 54 MB   439 kB/s
     http_req_blocked...............: avg=5.99µs   min=1.31µs  med=3.54µs   max=4.09ms   p(90)=5.15µs   p(95)=5.84µs   p(99.9)=353.33µs
     http_req_connecting............: avg=2.13µs   min=0s      med=0s       max=4.05ms   p(90)=0s       p(95)=0s       p(99.9)=305.29µs
     http_req_duration..............: avg=134.11ms min=17.59ms med=130.41ms max=371.56ms p(90)=151.68ms p(95)=166.59ms p(99.9)=319.58ms
       { expected_response:true }...: avg=134.11ms min=17.59ms med=130.41ms max=371.56ms p(90)=151.68ms p(95)=166.59ms p(99.9)=319.58ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 44670
     http_req_receiving.............: avg=88.33µs  min=32.82µs med=81.51µs  max=24.14ms  p(90)=115.77µs p(95)=129.61µs p(99.9)=640.11µs
     http_req_sending...............: avg=25.71µs  min=6.07µs  med=16.18µs  max=68.5ms   p(90)=22.01µs  p(95)=24.05µs  p(99.9)=566.28µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=134ms    min=17.48ms med=130.31ms max=371.47ms p(90)=151.57ms p(95)=166.48ms p(99.9)=319.33ms
     http_reqs......................: 44670   365.974415/s
     iteration_duration.............: avg=134.66ms min=33.14ms med=130.71ms max=371.8ms  p(90)=151.97ms p(95)=167.03ms p(99.9)=320.39ms
     iterations.....................: 44570   365.155131/s
     success_rate...................: 100.00% ✓ 44570      ✗ 0    
     vus............................: 33      min=0        max=50 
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

     checks.........................: 100.00% ✓ 100773     ✗ 0    
     data_received..................: 3.0 GB  24 MB/s
     data_sent......................: 41 MB   330 kB/s
     http_req_blocked...............: avg=5.95µs   min=1.07µs  med=3.09µs   max=4.06ms   p(90)=4.37µs   p(95)=4.89µs   p(99.9)=1.13ms  
     http_req_connecting............: avg=2.68µs   min=0s      med=0s       max=4.01ms   p(90)=0s       p(95)=0s       p(99.9)=1.11ms  
     http_req_duration..............: avg=177.94ms min=22.18ms med=180.18ms max=385.38ms p(90)=199.15ms p(95)=203.74ms p(99.9)=266.91ms
       { expected_response:true }...: avg=177.94ms min=22.18ms med=180.18ms max=385.38ms p(90)=199.15ms p(95)=203.74ms p(99.9)=266.91ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33691
     http_req_receiving.............: avg=87.73µs  min=31.19µs med=81.65µs  max=73.09ms  p(90)=110.99µs p(95)=121.81µs p(99.9)=417.54µs
     http_req_sending...............: avg=24.47µs  min=5.29µs  med=15.59µs  max=98.35ms  p(90)=19.78µs  p(95)=21.59µs  p(99.9)=474.7µs 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=177.83ms min=22.06ms med=180.09ms max=384.99ms p(90)=199.05ms p(95)=203.62ms p(99.9)=266.81ms
     http_reqs......................: 33691   274.956823/s
     iteration_duration.............: avg=178.69ms min=34.77ms med=180.7ms  max=395.52ms p(90)=199.44ms p(95)=204.05ms p(99.9)=269.26ms
     iterations.....................: 33591   274.14071/s
     success_rate...................: 100.00% ✓ 33591      ✗ 0    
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

