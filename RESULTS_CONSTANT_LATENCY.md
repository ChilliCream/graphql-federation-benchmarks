## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.3 | 3,959 | 3,976 | 3,956 | 0.2% | 116 MB | 30.0 KB |  |
| fusion-net-11 | 16.8.3 | 3,954 | 3,967 | 3,942 | 0.3% | 345 MB | 89.4 KB |  |
| fusion-aot-11 | 16.8.3 | 3,938 | 3,949 | 3,931 | 0.2% | 86 MB | 22.4 KB |  |
| nitro-router-fed | 16.8.3 | 3,914 | 3,922 | 3,890 | 0.3% | 115 MB | 30.2 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 3,911 | 3,919 | 3,867 | 0.7% | 85 MB | 22.4 KB |  |
| fusion-fed-net-11 | 16.8.3 | 3,900 | 3,903 | 3,856 | 0.5% | 347 MB | 91.0 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,893 | 3,908 | 3,879 | 0.3% | 2,324 MB | 611.4 KB |  |
| hive-router-nightly | v0.6.2-nightly.790a87bd | 3,666 | 3,683 | 3,613 | 0.9% | 80 MB | 22.5 KB |  |
| hive-router | v0.3.27 | 3,600 | 3,618 | 3,584 | 0.4% | 81 MB | 22.9 KB |  |
| caliban | 3.2.1 | 1,617 | 1,624 | 1,614 | 0.2% | 4,930 MB | 3,121.9 KB |  |
| grafbase | 0.53.5 | 1,601 | 1,605 | 1,598 | 0.2% | 100 MB | 63.8 KB |  |
| cosmo | 0.382.0 | 1,418 | 1,430 | 1,414 | 0.4% | 162 MB | 116.7 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,047 | 1,048 | 1,045 | 0.1% | 2,525 MB | 2,469.3 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.0395b421 | 570 | 581 | 565 | 1.3% | 170 MB | 305.3 KB |  |
| apollo-router | v2.19.2 | 510 | 510 | 508 | 0.2% | 180 MB | 361.3 KB |  |
| hive-gateway | 3.3.0 | 392 | 392 | 390 | 0.2% | 2,998 MB | 7,831.1 KB |  |
| apollo-gateway | 2.14.5 | 270 | 270 | 269 | 0.2% | 2,083 MB | 7,898.3 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1436166     ✗ 0     
     data_received..................: 42 GB   347 MB/s
     data_sent......................: 575 MB  4.8 MB/s
     http_req_blocked...............: avg=2.74µs  min=802ns   med=1.82µs  max=9.83ms   p(90)=2.89µs  p(95)=3.51µs   p(99.9)=25.92µs
     http_req_connecting............: avg=586ns   min=0s      med=0s      max=9.78ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.33ms min=7.89ms  med=11.85ms max=273.42ms p(90)=15.1ms  p(95)=16.44ms  p(99.9)=23.74ms
       { expected_response:true }...: avg=12.33ms min=7.89ms  med=11.85ms max=273.42ms p(90)=15.1ms  p(95)=16.44ms  p(99.9)=23.74ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 478822
     http_req_receiving.............: avg=68.47µs min=23.74µs med=41.85µs max=146.68ms p(90)=86.77µs p(95)=180.28µs p(99.9)=1.96ms 
     http_req_sending...............: avg=32.56µs min=4.4µs   med=7.8µs   max=219.19ms p(90)=14.94µs p(95)=95.44µs  p(99.9)=1.97ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.23ms min=7.83ms  med=11.76ms max=250.45ms p(90)=14.97ms p(95)=16.28ms  p(99.9)=23.55ms
     http_reqs......................: 478822  3959.473086/s
     iteration_duration.............: avg=12.52ms min=8.05ms  med=12.04ms max=286.55ms p(90)=15.3ms  p(95)=16.64ms  p(99.9)=23.94ms
     iterations.....................: 478722  3958.646166/s
     success_rate...................: 100.00% ✓ 478722      ✗ 0     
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

     checks.........................: 100.00% ✓ 1434447     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 575 MB  4.8 MB/s
     http_req_blocked...............: avg=2.36µs  min=832ns   med=1.82µs  max=4.61ms   p(90)=2.92µs  p(95)=3.57µs   p(99.9)=24.64µs
     http_req_connecting............: avg=223ns   min=0s      med=0s      max=4.56ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.34ms min=7.76ms  med=11.86ms max=278.99ms p(90)=15.17ms p(95)=16.48ms  p(99.9)=23.86ms
       { expected_response:true }...: avg=12.34ms min=7.76ms  med=11.86ms max=278.99ms p(90)=15.17ms p(95)=16.48ms  p(99.9)=23.86ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 478249
     http_req_receiving.............: avg=71.04µs min=24.84µs med=44.06µs max=117.5ms  p(90)=90.81µs p(95)=178.04µs p(99.9)=2.17ms 
     http_req_sending...............: avg=32.05µs min=4.02µs  med=7.83µs  max=131.55ms p(90)=15.98µs p(95)=94.28µs  p(99.9)=1.96ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.24ms min=7.71ms  med=11.76ms max=256.42ms p(90)=15.04ms p(95)=16.33ms  p(99.9)=23.55ms
     http_reqs......................: 478249  3954.844334/s
     iteration_duration.............: avg=12.53ms min=7.88ms  med=12.05ms max=291.52ms p(90)=15.36ms p(95)=16.68ms  p(99.9)=24.08ms
     iterations.....................: 478149  3954.017391/s
     success_rate...................: 100.00% ✓ 478149      ✗ 0     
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

     checks.........................: 100.00% ✓ 1428531     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 572 MB  4.7 MB/s
     http_req_blocked...............: avg=2.33µs  min=761ns  med=1.81µs  max=3.4ms    p(90)=2.96µs  p(95)=3.65µs   p(99.9)=25.04µs
     http_req_connecting............: avg=186ns   min=0s     med=0s      max=3.36ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.4ms  min=7.9ms  med=11.92ms max=282.71ms p(90)=15.23ms p(95)=16.53ms  p(99.9)=23.72ms
       { expected_response:true }...: avg=12.4ms  min=7.9ms  med=11.92ms max=282.71ms p(90)=15.23ms p(95)=16.53ms  p(99.9)=23.72ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 476277
     http_req_receiving.............: avg=68.13µs min=22.7µs med=41.68µs max=187.64ms p(90)=87.76µs p(95)=172.47µs p(99.9)=1.87ms 
     http_req_sending...............: avg=32.3µs  min=4.15µs med=7.65µs  max=185.64ms p(90)=15.99µs p(95)=93.1µs   p(99.9)=1.87ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.3ms  min=7.86ms med=11.83ms max=282.28ms p(90)=15.1ms  p(95)=16.39ms  p(99.9)=23.41ms
     http_reqs......................: 476277  3938.556627/s
     iteration_duration.............: avg=12.59ms min=8.07ms med=12.1ms  max=290.4ms  p(90)=15.42ms p(95)=16.72ms  p(99.9)=23.96ms
     iterations.....................: 476177  3937.729681/s
     success_rate...................: 100.00% ✓ 476177      ✗ 0     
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

     checks.........................: 100.00% ✓ 1419714     ✗ 0     
     data_received..................: 41 GB   343 MB/s
     data_sent......................: 569 MB  4.7 MB/s
     http_req_blocked...............: avg=2.64µs  min=791ns   med=1.79µs  max=9.81ms   p(90)=2.9µs   p(95)=3.55µs   p(99.9)=23.16µs
     http_req_connecting............: avg=482ns   min=0s      med=0s      max=9.76ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.48ms min=8.03ms  med=12ms    max=270.18ms p(90)=15.31ms p(95)=16.59ms  p(99.9)=23.79ms
       { expected_response:true }...: avg=12.48ms min=8.03ms  med=12ms    max=270.18ms p(90)=15.31ms p(95)=16.59ms  p(99.9)=23.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473338
     http_req_receiving.............: avg=69.04µs min=24.08µs med=43.26µs max=113.97ms p(90)=88.36µs p(95)=175.41µs p(99.9)=1.93ms 
     http_req_sending...............: avg=32.59µs min=4.1µs   med=7.57µs  max=190.85ms p(90)=15.09µs p(95)=93.44µs  p(99.9)=2.05ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.38ms min=7.98ms  med=11.91ms max=266.96ms p(90)=15.19ms p(95)=16.45ms  p(99.9)=23.54ms
     http_reqs......................: 473338  3914.074251/s
     iteration_duration.............: avg=12.67ms min=8.15ms  med=12.19ms max=289.72ms p(90)=15.5ms  p(95)=16.78ms  p(99.9)=24ms   
     iterations.....................: 473238  3913.247342/s
     success_rate...................: 100.00% ✓ 473238      ✗ 0     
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

     checks.........................: 100.00% ✓ 1418613     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.3µs   min=772ns   med=1.79µs  max=7.3ms    p(90)=2.83µs  p(95)=3.43µs   p(99.9)=24.31µs
     http_req_connecting............: avg=184ns   min=0s      med=0s      max=3.5ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.49ms min=8.03ms  med=12.01ms max=284.96ms p(90)=15.34ms p(95)=16.65ms  p(99.9)=24.05ms
       { expected_response:true }...: avg=12.49ms min=8.03ms  med=12.01ms max=284.96ms p(90)=15.34ms p(95)=16.65ms  p(99.9)=24.05ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472971
     http_req_receiving.............: avg=68.71µs min=24.17µs med=43.19µs max=57.42ms  p(90)=87.92µs p(95)=174.03µs p(99.9)=1.97ms 
     http_req_sending...............: avg=31.42µs min=4.15µs  med=7.6µs   max=121.55ms p(90)=15.11µs p(95)=92.22µs  p(99.9)=1.98ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.39ms min=7.98ms  med=11.92ms max=269.1ms  p(90)=15.21ms p(95)=16.51ms  p(99.9)=23.83ms
     http_reqs......................: 472971  3911.176966/s
     iteration_duration.............: avg=12.68ms min=8.2ms   med=12.2ms  max=293.75ms p(90)=15.53ms p(95)=16.84ms  p(99.9)=24.29ms
     iterations.....................: 472871  3910.350028/s
     success_rate...................: 100.00% ✓ 472871      ✗ 0     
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

     checks.........................: 100.00% ✓ 1414716     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=2.39µs  min=791ns   med=1.87µs  max=3.66ms   p(90)=2.96µs  p(95)=3.63µs   p(99.9)=23.96µs
     http_req_connecting............: avg=186ns   min=0s      med=0s      max=3.61ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.52ms min=7.94ms  med=12.04ms max=288.91ms p(90)=15.4ms  p(95)=16.71ms  p(99.9)=23.96ms
       { expected_response:true }...: avg=12.52ms min=7.94ms  med=12.04ms max=288.91ms p(90)=15.4ms  p(95)=16.71ms  p(99.9)=23.96ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471672
     http_req_receiving.............: avg=69.38µs min=24.68µs med=44.15µs max=40.54ms  p(90)=88.97µs p(95)=173.35µs p(99.9)=1.98ms 
     http_req_sending...............: avg=32.43µs min=4µs     med=7.9µs   max=117.54ms p(90)=15.34µs p(95)=93.21µs  p(99.9)=2.03ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.42ms min=7.88ms  med=11.94ms max=288.45ms p(90)=15.27ms p(95)=16.57ms  p(99.9)=23.72ms
     http_reqs......................: 471672  3900.288192/s
     iteration_duration.............: avg=12.71ms min=8.08ms  med=12.23ms max=297.03ms p(90)=15.59ms p(95)=16.91ms  p(99.9)=24.17ms
     iterations.....................: 471572  3899.461285/s
     success_rate...................: 100.00% ✓ 471572      ✗ 0     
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

     checks.........................: 100.00% ✓ 1412331     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 566 MB  4.7 MB/s
     http_req_blocked...............: avg=2.42µs  min=781ns   med=1.88µs  max=3.67ms   p(90)=3.05µs  p(95)=3.73µs  p(99.9)=26.93µs
     http_req_connecting............: avg=202ns   min=0s      med=0s      max=3.63ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=12.54ms min=7.92ms  med=12.07ms max=281.36ms p(90)=15.29ms p(95)=16.62ms p(99.9)=23.82ms
       { expected_response:true }...: avg=12.54ms min=7.92ms  med=12.07ms max=281.36ms p(90)=15.29ms p(95)=16.62ms p(99.9)=23.82ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 470877
     http_req_receiving.............: avg=69.92µs min=23.78µs med=43.86µs max=60.42ms  p(90)=90.41µs p(95)=180.8µs p(99.9)=1.98ms 
     http_req_sending...............: avg=32.21µs min=4.27µs  med=8.13µs  max=214.62ms p(90)=15.93µs p(95)=95.75µs p(99.9)=1.86ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=12.44ms min=7.87ms  med=11.98ms max=281.04ms p(90)=15.16ms p(95)=16.47ms p(99.9)=23.6ms 
     http_reqs......................: 470877  3893.361736/s
     iteration_duration.............: avg=12.73ms min=8.13ms  med=12.25ms max=295.54ms p(90)=15.48ms p(95)=16.81ms p(99.9)=24.02ms
     iterations.....................: 470777  3892.534904/s
     success_rate...................: 100.00% ✓ 470777      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1330035     ✗ 0     
     data_received..................: 39 GB   321 MB/s
     data_sent......................: 533 MB  4.4 MB/s
     http_req_blocked...............: avg=2.39µs  min=832ns   med=1.86µs  max=5.7ms    p(90)=3.07µs  p(95)=3.77µs   p(99.9)=25.3µs 
     http_req_connecting............: avg=187ns   min=0s      med=0s      max=4.35ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.33ms min=8.24ms  med=12.91ms max=265.57ms p(90)=16.25ms p(95)=17.47ms  p(99.9)=24.99ms
       { expected_response:true }...: avg=13.33ms min=8.24ms  med=12.91ms max=265.57ms p(90)=16.25ms p(95)=17.47ms  p(99.9)=24.99ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 443445
     http_req_receiving.............: avg=68.88µs min=24.76µs med=43.89µs max=178.87ms p(90)=89.71µs p(95)=175.93µs p(99.9)=1.78ms 
     http_req_sending...............: avg=31.77µs min=4.4µs   med=8.02µs  max=144.43ms p(90)=15.87µs p(95)=95.27µs  p(99.9)=1.74ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.23ms min=8.2ms   med=12.82ms max=264.23ms p(90)=16.13ms p(95)=17.35ms  p(99.9)=24.68ms
     http_reqs......................: 443445  3666.514756/s
     iteration_duration.............: avg=13.52ms min=8.4ms   med=13.1ms  max=289.26ms p(90)=16.44ms p(95)=17.66ms  p(99.9)=25.2ms 
     iterations.....................: 443345  3665.687931/s
     success_rate...................: 100.00% ✓ 443345      ✗ 0     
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

     checks.........................: 100.00% ✓ 1306110     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 523 MB  4.3 MB/s
     http_req_blocked...............: avg=2.43µs  min=792ns   med=1.87µs  max=5.03ms   p(90)=3.07µs  p(95)=3.76µs   p(99.9)=27.23µs
     http_req_connecting............: avg=199ns   min=0s      med=0s      max=3.4ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.58ms min=8.07ms  med=13.18ms max=268.06ms p(90)=16.56ms p(95)=17.79ms  p(99.9)=25.13ms
       { expected_response:true }...: avg=13.58ms min=8.07ms  med=13.18ms max=268.06ms p(90)=16.56ms p(95)=17.79ms  p(99.9)=25.13ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 435470
     http_req_receiving.............: avg=67µs    min=23.18µs med=42.63µs max=154.48ms p(90)=89.64µs p(95)=166.87µs p(99.9)=1.65ms 
     http_req_sending...............: avg=31.91µs min=4.37µs  med=8.16µs  max=184.49ms p(90)=16.45µs p(95)=94.28µs  p(99.9)=1.65ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.48ms min=8.01ms  med=13.08ms max=267.62ms p(90)=16.45ms p(95)=17.66ms  p(99.9)=24.9ms 
     http_reqs......................: 435470  3600.419929/s
     iteration_duration.............: avg=13.77ms min=8.22ms  med=13.37ms max=285.21ms p(90)=16.75ms p(95)=17.98ms  p(99.9)=25.35ms
     iterations.....................: 435370  3599.593139/s
     success_rate...................: 100.00% ✓ 435370      ✗ 0     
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

     checks.........................: 100.00% ✓ 591117      ✗ 0     
     data_received..................: 17 GB   141 MB/s
     data_sent......................: 237 MB  1.9 MB/s
     http_req_blocked...............: avg=3.57µs  min=1.03µs  med=2.71µs  max=4.3ms    p(90)=4.29µs  p(95)=5.04µs   p(99.9)=37.87µs 
     http_req_connecting............: avg=535ns   min=0s      med=0s      max=4.26ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=30.22ms min=17.59ms med=29.77ms max=300.72ms p(90)=34.99ms p(95)=36.88ms  p(99.9)=50.21ms 
       { expected_response:true }...: avg=30.22ms min=17.59ms med=29.77ms max=300.72ms p(90)=34.99ms p(95)=36.88ms  p(99.9)=50.21ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 197139
     http_req_receiving.............: avg=73.34µs min=27.45µs med=60.22µs max=29.37ms  p(90)=98.93µs p(95)=118.67µs p(99.9)=937.63µs
     http_req_sending...............: avg=24.44µs min=4.75µs  med=11.46µs max=186.07ms p(90)=17.99µs p(95)=22.41µs  p(99.9)=818.12µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=30.12ms min=17.49ms med=29.67ms max=300.28ms p(90)=34.89ms p(95)=36.78ms  p(99.9)=50.04ms 
     http_reqs......................: 197139  1617.016503/s
     iteration_duration.............: avg=30.44ms min=19.49ms med=29.98ms max=310.81ms p(90)=35.2ms  p(95)=37.09ms  p(99.9)=50.47ms 
     iterations.....................: 197039  1616.196261/s
     success_rate...................: 100.00% ✓ 197039      ✗ 0     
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

     checks.........................: 100.00% ✓ 585402      ✗ 0     
     data_received..................: 17 GB   140 MB/s
     data_sent......................: 235 MB  1.9 MB/s
     http_req_blocked...............: avg=3.14µs  min=792ns   med=2.14µs  max=4.07ms   p(90)=4.34µs   p(95)=5.24µs   p(99.9)=32.11µs
     http_req_connecting............: avg=488ns   min=0s      med=0s      max=4.02ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.5ms  min=17.23ms med=30.16ms max=300.62ms p(90)=35.29ms  p(95)=36.81ms  p(99.9)=44.37ms
       { expected_response:true }...: avg=30.5ms  min=17.23ms med=30.16ms max=300.62ms p(90)=35.29ms  p(95)=36.81ms  p(99.9)=44.37ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 195234
     http_req_receiving.............: avg=77.53µs min=24.82µs med=53.9µs  max=110.69ms p(90)=116.23µs p(95)=155.68µs p(99.9)=1.34ms 
     http_req_sending...............: avg=29.37µs min=4.33µs  med=9.04µs  max=205.78ms p(90)=21.75µs  p(95)=32.83µs  p(99.9)=1.13ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.39ms min=17.11ms med=30.06ms max=300.1ms  p(90)=35.19ms  p(95)=36.69ms  p(99.9)=44.12ms
     http_reqs......................: 195234  1601.766516/s
     iteration_duration.............: avg=30.73ms min=19.73ms med=30.39ms max=306.74ms p(90)=35.51ms  p(95)=37.02ms  p(99.9)=44.67ms
     iterations.....................: 195134  1600.946082/s
     success_rate...................: 100.00% ✓ 195134      ✗ 0     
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

     checks.........................: 100.00% ✓ 518451      ✗ 0     
     data_received..................: 15 GB   124 MB/s
     data_sent......................: 208 MB  1.7 MB/s
     http_req_blocked...............: avg=2.9µs   min=902ns   med=2.09µs  max=3.48ms   p(90)=3.57µs  p(95)=4.28µs   p(99.9)=26.22µs 
     http_req_connecting............: avg=492ns   min=0s      med=0s      max=3.44ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=34.5ms  min=17.78ms med=33.84ms max=310.6ms  p(90)=41.63ms p(95)=44.13ms  p(99.9)=56.57ms 
       { expected_response:true }...: avg=34.5ms  min=17.78ms med=33.84ms max=310.6ms  p(90)=41.63ms p(95)=44.13ms  p(99.9)=56.57ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 172917
     http_req_receiving.............: avg=74.46µs min=25.37µs med=60.01µs max=158.37ms p(90)=98.24µs p(95)=116.35µs p(99.9)=695.68µs
     http_req_sending...............: avg=19.14µs min=4.61µs  med=9.94µs  max=37.82ms  p(90)=16.6µs  p(95)=20.17µs  p(99.9)=740.32µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=34.4ms  min=17.72ms med=33.75ms max=304.72ms p(90)=41.54ms p(95)=44.03ms  p(99.9)=56.46ms 
     http_reqs......................: 172917  1418.052161/s
     iteration_duration.............: avg=34.71ms min=20.17ms med=34.03ms max=319.41ms p(90)=41.81ms p(95)=44.32ms  p(99.9)=56.83ms 
     iterations.....................: 172817  1417.232085/s
     success_rate...................: 100.00% ✓ 172817      ✗ 0     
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

     checks.........................: 100.00% ✓ 380439      ✗ 0     
     data_received..................: 11 GB   92 MB/s
     data_sent......................: 153 MB  1.3 MB/s
     http_req_blocked...............: avg=3.43µs  min=982ns   med=2.36µs  max=4.13ms   p(90)=4.01µs  p(95)=4.69µs   p(99.9)=36.1µs  
     http_req_connecting............: avg=726ns   min=0s      med=0s      max=4.05ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=47.06ms min=9.71ms  med=42.04ms max=294.76ms p(90)=63.91ms p(95)=71.09ms  p(99.9)=135.88ms
       { expected_response:true }...: avg=47.06ms min=9.71ms  med=42.04ms max=294.76ms p(90)=63.91ms p(95)=71.09ms  p(99.9)=135.88ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 126913
     http_req_receiving.............: avg=72.46µs min=26.83µs med=61.57µs max=128.27ms p(90)=95.5µs  p(95)=108.41µs p(99.9)=621.94µs
     http_req_sending...............: avg=18.49µs min=4.7µs   med=11.49µs max=89.77ms  p(90)=17.35µs p(95)=19.95µs  p(99.9)=616.55µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.97ms min=9.61ms  med=41.96ms max=284.68ms p(90)=63.82ms p(95)=70.99ms  p(99.9)=135.76ms
     http_reqs......................: 126913  1047.712699/s
     iteration_duration.............: avg=47.3ms  min=12.34ms med=42.26ms max=304.03ms p(90)=64.12ms p(95)=71.31ms  p(99.9)=136.33ms
     iterations.....................: 126813  1046.887163/s
     success_rate...................: 100.00% ✓ 126813      ✗ 0     
     vus............................: 50      min=0         max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.0395b421)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 208896     ✗ 0    
     data_received..................: 6.1 GB  50 MB/s
     data_sent......................: 84 MB   686 kB/s
     http_req_blocked...............: avg=4.82µs  min=1.24µs  med=3.22µs  max=4.04ms   p(90)=4.68µs   p(95)=5.29µs   p(99.9)=47.24µs 
     http_req_connecting............: avg=1.38µs  min=0s      med=0s      max=3.98ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=85.83ms min=19.2ms  med=84.49ms max=321.22ms p(90)=105.95ms p(95)=112.82ms p(99.9)=147.62ms
       { expected_response:true }...: avg=85.83ms min=19.2ms  med=84.49ms max=321.22ms p(90)=105.95ms p(95)=112.82ms p(99.9)=147.62ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 69732
     http_req_receiving.............: avg=79.86µs min=30.22µs med=73.69µs max=69.11ms  p(90)=104.16µs p(95)=115.5µs  p(99.9)=532.2µs 
     http_req_sending...............: avg=24.45µs min=5.62µs  med=15.05µs max=187.18ms p(90)=20.36µs  p(95)=22.42µs  p(99.9)=513.38µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=85.72ms min=19.07ms med=84.39ms max=310.97ms p(90)=105.86ms p(95)=112.72ms p(99.9)=147.31ms
     http_reqs......................: 69732   570.966708/s
     iteration_duration.............: avg=86.18ms min=35.24ms med=84.76ms max=331.47ms p(90)=106.21ms p(95)=113.07ms p(99.9)=148.5ms 
     iterations.....................: 69632   570.147906/s
     success_rate...................: 100.00% ✓ 69632      ✗ 0    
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

     checks.........................: 100.00% ✓ 186897     ✗ 0    
     data_received..................: 5.5 GB  45 MB/s
     data_sent......................: 75 MB   613 kB/s
     http_req_blocked...............: avg=4.85µs  min=1.15µs  med=3.02µs  max=3.81ms   p(90)=4.49µs   p(95)=5.08µs   p(99.9)=56.48µs 
     http_req_connecting............: avg=1.58µs  min=0s      med=0s      max=3.77ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=95.97ms min=19.1ms  med=95.18ms max=341.3ms  p(90)=114.84ms p(95)=121ms    p(99.9)=151.1ms 
       { expected_response:true }...: avg=95.97ms min=19.1ms  med=95.18ms max=341.3ms  p(90)=114.84ms p(95)=121ms    p(99.9)=151.1ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 62399
     http_req_receiving.............: avg=84.07µs min=28.92µs med=69.09µs max=94.24ms  p(90)=102.31µs p(95)=114.87µs p(99.9)=581.65µs
     http_req_sending...............: avg=19.33µs min=5.04µs  med=13.73µs max=45.35ms  p(90)=19.66µs  p(95)=21.75µs  p(99.9)=523.28µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=95.86ms min=18.97ms med=95.09ms max=340.77ms p(90)=114.73ms p(95)=120.89ms p(99.9)=149.77ms
     http_reqs......................: 62399   510.677224/s
     iteration_duration.............: avg=96.33ms min=32.19ms med=95.43ms max=349.2ms  p(90)=115.07ms p(95)=121.22ms p(99.9)=152.25ms
     iterations.....................: 62299   509.858818/s
     success_rate...................: 100.00% ✓ 62299      ✗ 0    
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

     checks.........................: 100.00% ✓ 143361     ✗ 0    
     data_received..................: 4.2 GB  34 MB/s
     data_sent......................: 58 MB   471 kB/s
     http_req_blocked...............: avg=4.5µs    min=1.04µs  med=2.24µs   max=4.17ms   p(90)=3.66µs   p(95)=4.19µs   p(99.9)=240.86µs
     http_req_connecting............: avg=1.95µs   min=0s      med=0s       max=4.13ms   p(90)=0s       p(95)=0s       p(99.9)=214.85µs
     http_req_duration..............: avg=125.15ms min=17.11ms med=119.72ms max=333ms    p(90)=142.66ms p(95)=155.45ms p(99.9)=303.77ms
       { expected_response:true }...: avg=125.15ms min=17.11ms med=119.72ms max=333ms    p(90)=142.66ms p(95)=155.45ms p(99.9)=303.77ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 47887
     http_req_receiving.............: avg=72.16µs  min=27.86µs med=62.95µs  max=31.95ms  p(90)=96.46µs  p(95)=110.65µs p(99.9)=693.97µs
     http_req_sending...............: avg=19.7µs   min=4.81µs  med=11.77µs  max=46.66ms  p(90)=17.82µs  p(95)=19.45µs  p(99.9)=553.04µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=125.06ms min=17.01ms med=119.63ms max=332.91ms p(90)=142.57ms p(95)=155.35ms p(99.9)=303.69ms
     http_reqs......................: 47887   392.46416/s
     iteration_duration.............: avg=125.6ms  min=37.81ms med=119.96ms max=339.53ms p(90)=142.93ms p(95)=155.75ms p(99.9)=304.86ms
     iterations.....................: 47787   391.644597/s
     success_rate...................: 100.00% ✓ 47787      ✗ 0    
     vus............................: 15      min=0        max=50 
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

     checks.........................: 100.00% ✓ 99075      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   325 kB/s
     http_req_blocked...............: avg=6.8µs    min=1.49µs  med=3.55µs   max=3.95ms   p(90)=5.05µs   p(95)=5.64µs   p(99.9)=1.51ms  
     http_req_connecting............: avg=2.97µs   min=0s      med=0s       max=3.91ms   p(90)=0s       p(95)=0s       p(99.9)=1.48ms  
     http_req_duration..............: avg=180.98ms min=22.83ms med=180.93ms max=393.8ms  p(90)=206.01ms p(95)=211.04ms p(99.9)=290.65ms
       { expected_response:true }...: avg=180.98ms min=22.83ms med=180.93ms max=393.8ms  p(90)=206.01ms p(95)=211.04ms p(99.9)=290.65ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33125
     http_req_receiving.............: avg=100.29µs min=34.12µs med=85.31µs  max=117.38ms p(90)=115.75µs p(95)=126.61µs p(99.9)=454.99µs
     http_req_sending...............: avg=34.8µs   min=5.86µs  med=17.11µs  max=209.36ms p(90)=21.68µs  p(95)=23.48µs  p(99.9)=406.23µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=180.84ms min=22.56ms med=180.65ms max=393.51ms p(90)=205.9ms  p(95)=210.9ms  p(99.9)=288.62ms
     http_reqs......................: 33125   270.273394/s
     iteration_duration.............: avg=181.76ms min=57.45ms med=182.38ms max=407.11ms p(90)=206.3ms  p(95)=211.36ms p(99.9)=298.03ms
     iterations.....................: 33025   269.457474/s
     success_rate...................: 100.00% ✓ 33025      ✗ 0    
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

