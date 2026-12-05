## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.0-rc.1 | 3,950 | 3,978 | 3,940 | 0.4% | 123 MB | 31.9 KB |  |
| fusion-net-11 | 16.8.0 | 3,938 | 3,944 | 3,922 | 0.2% | 343 MB | 89.1 KB |  |
| fusion-aot-11 | 16.8.0 | 3,931 | 3,947 | 3,913 | 0.4% | 90 MB | 23.6 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 3,905 | 3,915 | 3,878 | 0.4% | 120 MB | 31.4 KB |  |
| fusion-fed-net-11 | 16.8.0 | 3,893 | 3,908 | 3,886 | 0.2% | 344 MB | 90.5 KB |  |
| fusion-fed-aot-11 | 16.8.0 | 3,886 | 3,916 | 3,882 | 0.4% | 88 MB | 23.3 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,883 | 3,902 | 3,871 | 0.3% | 2,300 MB | 606.5 KB |  |
| hive-router | v0.3.21 | 3,644 | 3,661 | 3,633 | 0.3% | 83 MB | 23.3 KB |  |
| hive-router-nightly | v0.3.26-nightly.839faefe | 3,613 | 3,625 | 3,602 | 0.2% | 85 MB | 24.0 KB |  |
| caliban | 3.2.1 | 1,721 | 1,722 | 1,588 | 3.4% | 5,542 MB | 3,297.3 KB |  |
| grafbase | 0.53.5 | 1,560 | 1,563 | 1,549 | 0.4% | 100 MB | 65.8 KB |  |
| cosmo | 0.378.1 | 1,449 | 1,450 | 1,448 | 0.0% | 151 MB | 106.7 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 598 | 600 | 595 | 0.4% | 2,592 MB | 4,438.9 KB |  |
| apollo-router | v2.19.1 | 559 | 560 | 559 | 0.1% | 178 MB | 325.9 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.5042ca49 | 514 | 515 | 513 | 0.1% | 194 MB | 385.8 KB |  |
| hive-gateway | 2.15.10 | 299 | 300 | 298 | 0.3% | 3,524 MB | 12,069.7 KB |  |
| apollo-gateway | 2.14.4 | 268 | 268 | 266 | 0.3% | 2,155 MB | 8,235.4 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.0-rc.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1432899     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 574 MB  4.7 MB/s
     http_req_blocked...............: avg=2.35µs  min=791ns   med=1.8µs   max=3.7ms    p(90)=2.93µs  p(95)=3.64µs  p(99.9)=24.99µs
     http_req_connecting............: avg=204ns   min=0s      med=0s      max=3.65ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=12.36ms min=7.9ms   med=11.89ms max=276.5ms  p(90)=15.12ms p(95)=16.41ms p(99.9)=23.97ms
       { expected_response:true }...: avg=12.36ms min=7.9ms   med=11.89ms max=276.5ms  p(90)=15.12ms p(95)=16.41ms p(99.9)=23.97ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 477733
     http_req_receiving.............: avg=70.03µs min=24.27µs med=43.68µs max=166.81ms p(90)=90.7µs  p(95)=178µs   p(99.9)=1.9ms  
     http_req_sending...............: avg=32.62µs min=4.19µs  med=7.69µs  max=188ms    p(90)=15.56µs p(95)=94.28µs p(99.9)=1.92ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=12.26ms min=7.85ms  med=11.79ms max=251.17ms p(90)=14.99ms p(95)=16.27ms p(99.9)=23.68ms
     http_reqs......................: 477733  3950.572743/s
     iteration_duration.............: avg=12.55ms min=8.07ms  med=12.07ms max=287.73ms p(90)=15.31ms p(95)=16.6ms  p(99.9)=24.19ms
     iterations.....................: 477633  3949.745802/s
     success_rate...................: 100.00% ✓ 477633      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1428390     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 572 MB  4.7 MB/s
     http_req_blocked...............: avg=2.66µs  min=771ns   med=1.79µs  max=172.15ms p(90)=2.85µs  p(95)=3.45µs   p(99.9)=24µs   
     http_req_connecting............: avg=202ns   min=0s      med=0s      max=3.58ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.4ms  min=7.84ms  med=11.92ms max=266.79ms p(90)=15.24ms p(95)=16.53ms  p(99.9)=23.78ms
       { expected_response:true }...: avg=12.4ms  min=7.84ms  med=11.92ms max=266.79ms p(90)=15.24ms p(95)=16.53ms  p(99.9)=23.78ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 476230
     http_req_receiving.............: avg=68.05µs min=23.71µs med=42.78µs max=85.94ms  p(90)=87.79µs p(95)=175.97µs p(99.9)=1.88ms 
     http_req_sending...............: avg=31.69µs min=4.15µs  med=7.63µs  max=174.61ms p(90)=15.07µs p(95)=92.92µs  p(99.9)=1.92ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.3ms  min=7.78ms  med=11.82ms max=266.37ms p(90)=15.12ms p(95)=16.4ms   p(99.9)=23.59ms
     http_reqs......................: 476230  3938.107639/s
     iteration_duration.............: avg=12.59ms min=7.99ms  med=12.1ms  max=293.6ms  p(90)=15.43ms p(95)=16.73ms  p(99.9)=24.01ms
     iterations.....................: 476130  3937.280705/s
     success_rate...................: 100.00% ✓ 476130      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1426014     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 571 MB  4.7 MB/s
     http_req_blocked...............: avg=2.32µs  min=831ns   med=1.85µs  max=3.42ms   p(90)=2.84µs  p(95)=3.42µs   p(99.9)=24.15µs
     http_req_connecting............: avg=177ns   min=0s      med=0s      max=3.39ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.42ms min=7.97ms  med=11.93ms max=277.99ms p(90)=15.3ms  p(95)=16.62ms  p(99.9)=23.87ms
       { expected_response:true }...: avg=12.42ms min=7.97ms  med=11.93ms max=277.99ms p(90)=15.3ms  p(95)=16.62ms  p(99.9)=23.87ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 475438
     http_req_receiving.............: avg=68.4µs  min=23.32µs med=42.8µs  max=169.09ms p(90)=86.26µs p(95)=177.27µs p(99.9)=1.88ms 
     http_req_sending...............: avg=32.13µs min=4.43µs  med=7.84µs  max=159.43ms p(90)=14.95µs p(95)=93.82µs  p(99.9)=1.88ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.32ms min=7.92ms  med=11.84ms max=277.47ms p(90)=15.18ms p(95)=16.48ms  p(99.9)=23.6ms 
     http_reqs......................: 475438  3931.517206/s
     iteration_duration.............: avg=12.61ms min=8.12ms  med=12.12ms max=299.75ms p(90)=15.49ms p(95)=16.82ms  p(99.9)=24.09ms
     iterations.....................: 475338  3930.69028/s
     success_rate...................: 100.00% ✓ 475338      ✗ 0     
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

     checks.........................: 100.00% ✓ 1416426     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.8µs   min=831ns   med=2.22µs  max=5.06ms   p(90)=3.53µs  p(95)=4.25µs   p(99.9)=27.32µs
     http_req_connecting............: avg=203ns   min=0s      med=0s      max=4.24ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.5ms  min=7.95ms  med=11.98ms max=268.52ms p(90)=15.45ms p(95)=16.86ms  p(99.9)=24.55ms
       { expected_response:true }...: avg=12.5ms  min=7.95ms  med=11.98ms max=268.52ms p(90)=15.45ms p(95)=16.86ms  p(99.9)=24.55ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472242
     http_req_receiving.............: avg=70.77µs min=23.65µs med=42.85µs max=157.41ms p(90)=89.7µs  p(95)=185.76µs p(99.9)=2.04ms 
     http_req_sending...............: avg=34.93µs min=4.23µs  med=8.35µs  max=189.87ms p(90)=16.26µs p(95)=100.15µs p(99.9)=2.16ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.39ms min=7.89ms  med=11.89ms max=268.36ms p(90)=15.32ms p(95)=16.71ms  p(99.9)=24.28ms
     http_reqs......................: 472242  3905.177105/s
     iteration_duration.............: avg=12.69ms min=8.14ms  med=12.17ms max=287.5ms  p(90)=15.65ms p(95)=17.06ms  p(99.9)=24.78ms
     iterations.....................: 472142  3904.350161/s
     success_rate...................: 100.00% ✓ 472142      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1412301     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 566 MB  4.7 MB/s
     http_req_blocked...............: avg=2.87µs  min=882ns   med=2.32µs  max=4.19ms   p(90)=3.64µs  p(95)=4.38µs   p(99.9)=31.72µs
     http_req_connecting............: avg=205ns   min=0s      med=0s      max=4.13ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.53ms min=7.83ms  med=12ms    max=273.87ms p(90)=15.55ms p(95)=16.97ms  p(99.9)=24.86ms
       { expected_response:true }...: avg=12.53ms min=7.83ms  med=12ms    max=273.87ms p(90)=15.55ms p(95)=16.97ms  p(99.9)=24.86ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 470867
     http_req_receiving.............: avg=74.07µs min=24.02µs med=44.57µs max=27.03ms  p(90)=95.5µs  p(95)=192.75µs p(99.9)=2.38ms 
     http_req_sending...............: avg=36.13µs min=4.64µs  med=8.73µs  max=207.63ms p(90)=18.03µs p(95)=101.61µs p(99.9)=2.25ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.42ms min=7.78ms  med=11.9ms  max=273.64ms p(90)=15.41ms p(95)=16.8ms   p(99.9)=24.61ms
     http_reqs......................: 470867  3893.706835/s
     iteration_duration.............: avg=12.73ms min=7.98ms  med=12.2ms  max=289.78ms p(90)=15.76ms p(95)=17.18ms  p(99.9)=25.09ms
     iterations.....................: 470767  3892.879912/s
     success_rate...................: 100.00% ✓ 470767      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1409883     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 565 MB  4.7 MB/s
     http_req_blocked...............: avg=2.8µs   min=862ns   med=2.26µs  max=7.04ms   p(90)=3.59µs  p(95)=4.34µs   p(99.9)=32.15µs
     http_req_connecting............: avg=170ns   min=0s      med=0s      max=3.26ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.55ms min=7.9ms   med=12.02ms max=285.56ms p(90)=15.56ms p(95)=17.01ms  p(99.9)=25.33ms
       { expected_response:true }...: avg=12.55ms min=7.9ms   med=12.02ms max=285.56ms p(90)=15.56ms p(95)=17.01ms  p(99.9)=25.33ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 470061
     http_req_receiving.............: avg=73.56µs min=23.78µs med=44.47µs max=83.64ms  p(90)=96.03µs p(95)=190.4µs  p(99.9)=2.25ms 
     http_req_sending...............: avg=35.68µs min=4.38µs  med=8.6µs   max=215.32ms p(90)=17.68µs p(95)=102.04µs p(99.9)=2.11ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.45ms min=7.84ms  med=11.92ms max=284.58ms p(90)=15.42ms p(95)=16.85ms  p(99.9)=24.97ms
     http_reqs......................: 470061  3886.989622/s
     iteration_duration.............: avg=12.75ms min=8.1ms   med=12.21ms max=295.4ms  p(90)=15.76ms p(95)=17.22ms  p(99.9)=25.56ms
     iterations.....................: 469961  3886.162711/s
     success_rate...................: 100.00% ✓ 469961      ✗ 0     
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

     checks.........................: 100.00% ✓ 1408794     ✗ 0     
     data_received..................: 41 GB   339 MB/s
     data_sent......................: 564 MB  4.7 MB/s
     http_req_blocked...............: avg=2.39µs  min=771ns   med=1.89µs  max=4.02ms   p(90)=2.99µs  p(95)=3.62µs   p(99.9)=24.95µs
     http_req_connecting............: avg=203ns   min=0s      med=0s      max=3.97ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.58ms min=7.92ms  med=12.11ms max=276.7ms  p(90)=15.31ms p(95)=16.62ms  p(99.9)=24.04ms
       { expected_response:true }...: avg=12.58ms min=7.92ms  med=12.11ms max=276.7ms  p(90)=15.31ms p(95)=16.62ms  p(99.9)=24.04ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 469698
     http_req_receiving.............: avg=68.57µs min=23.15µs med=43.11µs max=147.26ms p(90)=88.2µs  p(95)=179.12µs p(99.9)=1.79ms 
     http_req_sending...............: avg=31.7µs  min=4.2µs   med=7.96µs  max=142.64ms p(90)=15.61µs p(95)=96.42µs  p(99.9)=1.83ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.47ms min=7.87ms  med=12.02ms max=276.19ms p(90)=15.19ms p(95)=16.47ms  p(99.9)=23.83ms
     http_reqs......................: 469698  3883.760342/s
     iteration_duration.............: avg=12.76ms min=8.04ms  med=12.3ms  max=302.52ms p(90)=15.5ms  p(95)=16.81ms  p(99.9)=24.25ms
     iterations.....................: 469598  3882.933478/s
     success_rate...................: 100.00% ✓ 469598      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1322076     ✗ 0     
     data_received..................: 39 GB   319 MB/s
     data_sent......................: 530 MB  4.4 MB/s
     http_req_blocked...............: avg=2.39µs  min=782ns   med=1.84µs  max=3.96ms   p(90)=3.07µs  p(95)=3.77µs   p(99.9)=27.08µs
     http_req_connecting............: avg=212ns   min=0s      med=0s      max=3.9ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.41ms min=8.13ms  med=13.01ms max=269.67ms p(90)=16.32ms p(95)=17.51ms  p(99.9)=24.35ms
       { expected_response:true }...: avg=13.41ms min=8.13ms  med=13.01ms max=269.67ms p(90)=16.32ms p(95)=17.51ms  p(99.9)=24.35ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 440792
     http_req_receiving.............: avg=68.25µs min=24.59µs med=44.72µs max=140.55ms p(90)=88.95µs p(95)=166.06µs p(99.9)=1.56ms 
     http_req_sending...............: avg=30.33µs min=4.08µs  med=7.88µs  max=139.61ms p(90)=15.32µs p(95)=92.84µs  p(99.9)=1.61ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.32ms min=8.03ms  med=12.92ms max=269.32ms p(90)=16.22ms p(95)=17.39ms  p(99.9)=24.12ms
     http_reqs......................: 440792  3644.565625/s
     iteration_duration.............: avg=13.6ms  min=8.32ms  med=13.19ms max=298.07ms p(90)=16.51ms p(95)=17.7ms   p(99.9)=24.55ms
     iterations.....................: 440692  3643.738803/s
     success_rate...................: 100.00% ✓ 440692      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1310979     ✗ 0     
     data_received..................: 38 GB   316 MB/s
     data_sent......................: 525 MB  4.3 MB/s
     http_req_blocked...............: avg=2.8µs   min=912ns   med=2.25µs  max=3.65ms   p(90)=3.59µs  p(95)=4.32µs   p(99.9)=31.18µs
     http_req_connecting............: avg=203ns   min=0s      med=0s      max=3.59ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.53ms min=8.16ms  med=13.08ms max=291.08ms p(90)=16.55ms p(95)=17.85ms  p(99.9)=25.39ms
       { expected_response:true }...: avg=13.53ms min=8.16ms  med=13.08ms max=291.08ms p(90)=16.55ms p(95)=17.85ms  p(99.9)=25.39ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 437093
     http_req_receiving.............: avg=72.41µs min=23.92µs med=45.38µs max=103.87ms p(90)=94.37µs p(95)=184.36µs p(99.9)=1.9ms  
     http_req_sending...............: avg=33.97µs min=4.4µs   med=8.59µs  max=126.57ms p(90)=17.22µs p(95)=102.61µs p(99.9)=1.8ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.42ms min=8.11ms  med=12.98ms max=281.89ms p(90)=16.43ms p(95)=17.71ms  p(99.9)=25.05ms
     http_reqs......................: 437093  3613.858851/s
     iteration_duration.............: avg=13.72ms min=8.3ms   med=13.26ms max=298.91ms p(90)=16.74ms p(95)=18.05ms  p(99.9)=25.67ms
     iterations.....................: 436993  3613.032057/s
     success_rate...................: 100.00% ✓ 436993      ✗ 0     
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

     checks.........................: 100.00% ✓ 629310      ✗ 0     
     data_received..................: 18 GB   151 MB/s
     data_sent......................: 252 MB  2.1 MB/s
     http_req_blocked...............: avg=3.2µs   min=841ns   med=2.34µs  max=3.99ms   p(90)=4.4µs    p(95)=5.26µs  p(99.9)=32.98µs 
     http_req_connecting............: avg=429ns   min=0s      med=0s      max=3.95ms   p(90)=0s       p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=28.37ms min=17.59ms med=27.88ms max=289.69ms p(90)=32.65ms  p(95)=34.51ms p(99.9)=47.03ms 
       { expected_response:true }...: avg=28.37ms min=17.59ms med=27.88ms max=289.69ms p(90)=32.65ms  p(95)=34.51ms p(99.9)=47.03ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 209870
     http_req_receiving.............: avg=75.84µs min=25.81µs med=57.91µs max=133.79ms p(90)=105.76µs p(95)=131.6µs p(99.9)=997.91µs
     http_req_sending...............: avg=24.1µs  min=4.55µs  med=10.53µs max=122.43ms p(90)=19.24µs  p(95)=24.56µs p(99.9)=869.75µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=28.27ms min=17.55ms med=27.78ms max=282ms    p(90)=32.55ms  p(95)=34.4ms  p(99.9)=46.86ms 
     http_reqs......................: 209870  1721.206185/s
     iteration_duration.............: avg=28.59ms min=19.67ms med=28.09ms max=305.27ms p(90)=32.86ms  p(95)=34.72ms p(99.9)=47.27ms 
     iterations.....................: 209770  1720.386056/s
     success_rate...................: 100.00% ✓ 209770      ✗ 0     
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

     checks.........................: 100.00% ✓ 570213      ✗ 0     
     data_received..................: 17 GB   137 MB/s
     data_sent......................: 229 MB  1.9 MB/s
     http_req_blocked...............: avg=3.8µs   min=941ns   med=2.93µs  max=3.33ms   p(90)=5.05µs   p(95)=6.03µs   p(99.9)=44.46µs
     http_req_connecting............: avg=396ns   min=0s      med=0s      max=3.29ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=31.3ms  min=17.42ms med=30.93ms max=308.58ms p(90)=36.19ms  p(95)=37.81ms  p(99.9)=46.19ms
       { expected_response:true }...: avg=31.3ms  min=17.42ms med=30.93ms max=308.58ms p(90)=36.19ms  p(95)=37.81ms  p(99.9)=46.19ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 190171
     http_req_receiving.............: avg=85.33µs min=27.26µs med=62.21µs max=34.47ms  p(90)=122.33µs p(95)=167.61µs p(99.9)=1.24ms 
     http_req_sending...............: avg=32.33µs min=4.23µs  med=11.16µs max=227.57ms p(90)=23.24µs  p(95)=63.9µs   p(99.9)=1.25ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=31.18ms min=17.3ms  med=30.82ms max=307.54ms p(90)=36.07ms  p(95)=37.68ms  p(99.9)=45.86ms
     http_reqs......................: 190171  1560.006206/s
     iteration_duration.............: avg=31.55ms min=20.37ms med=31.18ms max=325.67ms p(90)=36.42ms  p(95)=38.03ms  p(99.9)=46.47ms
     iterations.....................: 190071  1559.185889/s
     success_rate...................: 100.00% ✓ 190071      ✗ 0     
     vus............................: 50      min=0         max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 529839      ✗ 0     
     data_received..................: 16 GB   127 MB/s
     data_sent......................: 212 MB  1.7 MB/s
     http_req_blocked...............: avg=3.03µs  min=901ns   med=2.14µs  max=3.62ms   p(90)=3.66µs  p(95)=4.34µs   p(99.9)=32.03µs 
     http_req_connecting............: avg=580ns   min=0s      med=0s      max=3.58ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.76ms min=17.79ms med=33.25ms max=304.93ms p(90)=40.22ms p(95)=42.42ms  p(99.9)=53.93ms 
       { expected_response:true }...: avg=33.76ms min=17.79ms med=33.25ms max=304.93ms p(90)=40.22ms p(95)=42.42ms  p(99.9)=53.93ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 176713
     http_req_receiving.............: avg=67.48µs min=25.18µs med=56.65µs max=47.85ms  p(90)=93.57µs p(95)=109.35µs p(99.9)=663.81µs
     http_req_sending...............: avg=21.24µs min=4.6µs   med=9.94µs  max=176.48ms p(90)=16.45µs p(95)=20.12µs  p(99.9)=732.36µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.67ms min=17.63ms med=33.16ms max=304.68ms p(90)=40.13ms p(95)=42.33ms  p(99.9)=53.81ms 
     http_reqs......................: 176713  1449.211763/s
     iteration_duration.............: avg=33.96ms min=20.09ms med=33.43ms max=314.07ms p(90)=40.41ms p(95)=42.6ms   p(99.9)=54.15ms 
     iterations.....................: 176613  1448.391669/s
     success_rate...................: 100.00% ✓ 176613      ✗ 0     
     vus............................: 50      min=0         max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 219108     ✗ 0    
     data_received..................: 6.4 GB  52 MB/s
     data_sent......................: 88 MB   719 kB/s
     http_req_blocked...............: avg=5.72µs  min=1.24µs  med=3.14µs  max=10.74ms  p(90)=4.62µs   p(95)=5.29µs   p(99.9)=43.38µs 
     http_req_connecting............: avg=2.12µs  min=0s      med=0s      max=10.69ms  p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=81.83ms min=20.29ms med=79.64ms max=305.82ms p(90)=98.11ms  p(95)=107.46ms p(99.9)=197.17ms
       { expected_response:true }...: avg=81.83ms min=20.29ms med=79.64ms max=305.82ms p(90)=98.11ms  p(95)=107.46ms p(99.9)=197.17ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 73136
     http_req_receiving.............: avg=79.26µs min=28.31µs med=71.71µs max=87.35ms  p(90)=104.72µs p(95)=116.56µs p(99.9)=590.32µs
     http_req_sending...............: avg=22.83µs min=5.43µs  med=14.74µs max=125.24ms p(90)=20.22µs  p(95)=22.4µs   p(99.9)=591.47µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=81.73ms min=20.22ms med=79.54ms max=305.69ms p(90)=98ms     p(95)=107.35ms p(99.9)=196.51ms
     http_reqs......................: 73136   598.726381/s
     iteration_duration.............: avg=82.16ms min=30.22ms med=79.88ms max=326.86ms p(90)=98.36ms  p(95)=107.73ms p(99.9)=198.28ms
     iterations.....................: 73036   597.907733/s
     success_rate...................: 100.00% ✓ 73036      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router (HotChocolate subgraphs) (v2.19.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 204855     ✗ 0    
     data_received..................: 6.0 GB  49 MB/s
     data_sent......................: 82 MB   672 kB/s
     http_req_blocked...............: avg=4.31µs  min=1µs     med=2.73µs  max=3.71ms   p(90)=4.26µs   p(95)=4.85µs   p(99.9)=43.6µs  
     http_req_connecting............: avg=1.35µs  min=0s      med=0s      max=3.67ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.53ms min=20.18ms med=86.77ms max=323.82ms p(90)=104.28ms p(95)=109.85ms p(99.9)=139.76ms
       { expected_response:true }...: avg=87.53ms min=20.18ms med=86.77ms max=323.82ms p(90)=104.28ms p(95)=109.85ms p(99.9)=139.76ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 68385
     http_req_receiving.............: avg=77.29µs min=27.14µs med=69.78µs max=143.53ms p(90)=103.68µs p(95)=116.76µs p(99.9)=555.41µs
     http_req_sending...............: avg=23.05µs min=4.82µs  med=13.39µs max=115.29ms p(90)=19.36µs  p(95)=21.38µs  p(99.9)=574.93µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.43ms min=20.04ms med=86.67ms max=323.15ms p(90)=104.18ms p(95)=109.75ms p(99.9)=138.11ms
     http_reqs......................: 68385   559.544859/s
     iteration_duration.............: avg=87.88ms min=29.56ms med=87.02ms max=348.63ms p(90)=104.52ms p(95)=110.09ms p(99.9)=140.82ms
     iterations.....................: 68285   558.726631/s
     success_rate...................: 100.00% ✓ 68285      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.5042ca49)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 188523    ✗ 0    
     data_received..................: 5.5 GB  45 MB/s
     data_sent......................: 76 MB   618 kB/s
     http_req_blocked...............: avg=3.94µs  min=992ns   med=2.29µs  max=3.51ms   p(90)=3.78µs   p(95)=4.36µs   p(99.9)=43.31µs 
     http_req_connecting............: avg=1.36µs  min=0s      med=0s      max=3.46ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=95.15ms min=20.22ms med=94.21ms max=326.71ms p(90)=115.7ms  p(95)=122.41ms p(99.9)=152ms   
       { expected_response:true }...: avg=95.15ms min=20.22ms med=94.21ms max=326.71ms p(90)=115.7ms  p(95)=122.41ms p(99.9)=152ms   
     http_req_failed................: 0.00%   ✓ 0         ✗ 62941
     http_req_receiving.............: avg=72.88µs min=26.91µs med=62.2µs  max=122.13ms p(90)=95.45µs  p(95)=108.1µs  p(99.9)=494.9µs 
     http_req_sending...............: avg=18.07µs min=4.56µs  med=11.37µs max=135.79ms p(90)=17.2µs   p(95)=19.07µs  p(99.9)=474.73µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=95.06ms min=20.08ms med=94.12ms max=317.14ms p(90)=115.61ms p(95)=122.32ms p(99.9)=151.66ms
     http_reqs......................: 62941   514.88868/s
     iteration_duration.............: avg=95.5ms  min=40.17ms med=94.44ms max=344.43ms p(90)=115.93ms p(95)=122.64ms p(99.9)=154.36ms
     iterations.....................: 62841   514.07063/s
     success_rate...................: 100.00% ✓ 62841     ✗ 0    
     vus............................: 50      min=0       max=50 
     vus_max........................: 50      min=50      max=50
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

     checks.........................: 100.00% ✓ 109221     ✗ 0    
     data_received..................: 3.2 GB  26 MB/s
     data_sent......................: 44 MB   359 kB/s
     http_req_blocked...............: avg=5.96µs   min=1.08µs  med=3.21µs   max=4.24ms   p(90)=4.6µs    p(95)=5.22µs   p(99.9)=1.12ms  
     http_req_connecting............: avg=2.58µs   min=0s      med=0s       max=4.19ms   p(90)=0s       p(95)=0s       p(99.9)=1.09ms  
     http_req_duration..............: avg=164.21ms min=16.75ms med=142.36ms max=801.44ms p(90)=208.54ms p(95)=224.25ms p(99.9)=719.1ms 
       { expected_response:true }...: avg=164.21ms min=16.75ms med=142.36ms max=801.44ms p(90)=208.54ms p(95)=224.25ms p(99.9)=719.1ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 36507
     http_req_receiving.............: avg=89.52µs  min=31.97µs med=86.54µs  max=30.8ms   p(90)=116.09µs p(95)=127.15µs p(99.9)=576.45µs
     http_req_sending...............: avg=25.23µs  min=5.31µs  med=16.67µs  max=72.98ms  p(90)=21.04µs  p(95)=22.81µs  p(99.9)=481.53µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=164.09ms min=16.65ms med=142.24ms max=801.33ms p(90)=208.42ms p(95)=224.16ms p(99.9)=719ms   
     http_reqs......................: 36507   299.025678/s
     iteration_duration.............: avg=164.87ms min=43.41ms med=142.79ms max=801.73ms p(90)=208.86ms p(95)=224.63ms p(99.9)=719.43ms
     iterations.....................: 36407   298.206586/s
     success_rate...................: 100.00% ✓ 36407      ✗ 0    
     vus............................: 41      min=0        max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 98439      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   323 kB/s
     http_req_blocked...............: avg=5.24µs   min=1.25µs  med=3.46µs   max=2.43ms   p(90)=4.82µs   p(95)=5.38µs   p(99.9)=562.02µs
     http_req_connecting............: avg=1.56µs   min=0s      med=0s       max=2.4ms    p(90)=0s       p(95)=0s       p(99.9)=539.39µs
     http_req_duration..............: avg=182.18ms min=22.65ms med=181.87ms max=334.53ms p(90)=195.3ms  p(95)=199.99ms p(99.9)=260.64ms
       { expected_response:true }...: avg=182.18ms min=22.65ms med=181.87ms max=334.53ms p(90)=195.3ms  p(95)=199.99ms p(99.9)=260.64ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 32913
     http_req_receiving.............: avg=90.03µs  min=34.86µs med=82.86µs  max=69.68ms  p(90)=112.52µs p(95)=123.13µs p(99.9)=412.41µs
     http_req_sending...............: avg=21.59µs  min=5.99µs  med=16.5µs   max=40.37ms  p(90)=21.01µs  p(95)=22.82µs  p(99.9)=407.17µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=182.07ms min=22.57ms med=181.76ms max=333.91ms p(90)=195.2ms  p(95)=199.89ms p(99.9)=260.32ms
     http_reqs......................: 32913   268.61994/s
     iteration_duration.............: avg=182.94ms min=61.82ms med=182.26ms max=356.21ms p(90)=195.59ms p(95)=200.28ms p(99.9)=263.02ms
     iterations.....................: 32813   267.803788/s
     success_rate...................: 100.00% ✓ 32813      ✗ 0    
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

