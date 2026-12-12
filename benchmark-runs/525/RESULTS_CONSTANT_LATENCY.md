## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.2 | 3,997 | 4,006 | 3,988 | 0.2% | 121 MB | 31.0 KB |  |
| fusion-aot-11 | 16.8.2 | 3,950 | 3,959 | 3,949 | 0.1% | 88 MB | 22.8 KB |  |
| fusion-net-11 | 16.8.2 | 3,940 | 3,957 | 3,932 | 0.3% | 349 MB | 90.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,911 | 3,916 | 3,882 | 0.4% | 2,287 MB | 598.9 KB |  |
| nitro-router-fed | 16.8.2 | 3,905 | 3,908 | 3,897 | 0.1% | 115 MB | 30.2 KB |  |
| fusion-fed-net-11 | 16.8.2 | 3,886 | 3,891 | 3,881 | 0.1% | 341 MB | 89.8 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 3,873 | 3,886 | 3,865 | 0.2% | 87 MB | 23.1 KB |  |
| hive-router | v0.3.27 | 3,614 | 3,615 | 3,593 | 0.3% | 79 MB | 22.4 KB |  |
| hive-router-nightly | v0.3.27-nightly.4301bc25 | 3,599 | 3,639 | 3,594 | 0.5% | 80 MB | 22.8 KB |  |
| caliban | 3.2.1 | 1,624 | 1,626 | 1,622 | 0.1% | 5,698 MB | 3,592.6 KB |  |
| grafbase | 0.53.5 | 1,598 | 1,610 | 1,581 | 0.7% | 99 MB | 63.7 KB |  |
| cosmo | 0.382.0 | 1,448 | 1,453 | 1,444 | 0.2% | 162 MB | 114.3 KB |  |
| hive-gateway-router-runtime | 3.0.1 | 604 | 606 | 602 | 0.3% | 2,712 MB | 4,598.3 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.9c62c75d | 552 | 552 | 552 | 0.0% | 182 MB | 337.5 KB |  |
| apollo-router | v2.19.2 | 506 | 507 | 505 | 0.2% | 187 MB | 377.7 KB |  |
| hive-gateway | 3.0.1 | 303 | 305 | 302 | 0.4% | 3,312 MB | 11,191.7 KB |  |
| apollo-gateway | 2.14.5 | 272 | 273 | 270 | 0.5% | 2,064 MB | 7,771.5 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1449984     ✗ 0     
     data_received..................: 42 GB   350 MB/s
     data_sent......................: 581 MB  4.8 MB/s
     http_req_blocked...............: avg=2.44µs  min=812ns   med=1.89µs  max=5.35ms   p(90)=3.01µs  p(95)=3.66µs  p(99.9)=25.32µs
     http_req_connecting............: avg=209ns   min=0s      med=0s      max=4.32ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=12.21ms min=7.92ms  med=11.72ms max=271.14ms p(90)=14.92ms p(95)=16.28ms p(99.9)=23.78ms
       { expected_response:true }...: avg=12.21ms min=7.92ms  med=11.72ms max=271.14ms p(90)=14.92ms p(95)=16.28ms p(99.9)=23.78ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 483428
     http_req_receiving.............: avg=69.82µs min=23.58µs med=42.15µs max=196.05ms p(90)=87.34µs p(95)=179.1µs p(99.9)=2.24ms 
     http_req_sending...............: avg=32.8µs  min=4.37µs  med=8.01µs  max=137.02ms p(90)=15.87µs p(95)=95.02µs p(99.9)=2.05ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=12.11ms min=7.87ms  med=11.63ms max=270.75ms p(90)=14.79ms p(95)=16.12ms p(99.9)=23.48ms
     http_reqs......................: 483428  3997.696458/s
     iteration_duration.............: avg=12.4ms  min=8.13ms  med=11.91ms max=279.43ms p(90)=15.12ms p(95)=16.48ms p(99.9)=23.98ms
     iterations.....................: 483328  3996.86951/s
     success_rate...................: 100.00% ✓ 483328      ✗ 0     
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

     checks.........................: 100.00% ✓ 1432776     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 574 MB  4.7 MB/s
     http_req_blocked...............: avg=2.46µs  min=801ns  med=1.95µs  max=4.14ms   p(90)=3.07µs  p(95)=3.73µs   p(99.9)=25.3µs 
     http_req_connecting............: avg=205ns   min=0s     med=0s      max=4.09ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.36ms min=7.94ms med=11.86ms max=294.52ms p(90)=15.22ms p(95)=16.56ms  p(99.9)=23.96ms
       { expected_response:true }...: avg=12.36ms min=7.94ms med=11.86ms max=294.52ms p(90)=15.22ms p(95)=16.56ms  p(99.9)=23.96ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 477692
     http_req_receiving.............: avg=73.01µs min=24.8µs med=44.28µs max=216.6ms  p(90)=88.97µs p(95)=180.13µs p(99.9)=2.02ms 
     http_req_sending...............: avg=33.56µs min=4.38µs med=8.07µs  max=234.67ms p(90)=16.01µs p(95)=96.21µs  p(99.9)=2.19ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.25ms min=7.89ms med=11.76ms max=294.21ms p(90)=15.08ms p(95)=16.4ms   p(99.9)=23.68ms
     http_reqs......................: 477692  3950.074933/s
     iteration_duration.............: avg=12.55ms min=8.07ms med=12.05ms max=305.1ms  p(90)=15.41ms p(95)=16.75ms  p(99.9)=24.17ms
     iterations.....................: 477592  3949.248025/s
     success_rate...................: 100.00% ✓ 477592      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1429089     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 573 MB  4.7 MB/s
     http_req_blocked...............: avg=2.59µs  min=872ns   med=2.16µs  max=2.92ms   p(90)=3.43µs  p(95)=4.14µs  p(99.9)=30.13µs
     http_req_connecting............: avg=75ns    min=0s      med=0s      max=1.61ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=12.39ms min=7.81ms  med=11.86ms max=273.76ms p(90)=15.34ms p(95)=16.75ms p(99.9)=24.44ms
       { expected_response:true }...: avg=12.39ms min=7.81ms  med=11.86ms max=273.76ms p(90)=15.34ms p(95)=16.75ms p(99.9)=24.44ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 476463
     http_req_receiving.............: avg=74.74µs min=24.13µs med=45.85µs max=80.13ms  p(90)=95.31µs p(95)=190.9µs p(99.9)=2.23ms 
     http_req_sending...............: avg=33.5µs  min=4.4µs   med=8.18µs  max=114.73ms p(90)=16.36µs p(95)=99.61µs p(99.9)=1.99ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=12.28ms min=7.75ms  med=11.76ms max=273.05ms p(90)=15.19ms p(95)=16.59ms p(99.9)=24.17ms
     http_reqs......................: 476463  3940.054788/s
     iteration_duration.............: avg=12.58ms min=8.03ms  med=12.05ms max=297.26ms p(90)=15.53ms p(95)=16.95ms p(99.9)=24.64ms
     iterations.....................: 476363  3939.22785/s
     success_rate...................: 100.00% ✓ 476363      ✗ 0     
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

     checks.........................: 100.00% ✓ 1418853     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 569 MB  4.7 MB/s
     http_req_blocked...............: avg=2.65µs  min=792ns   med=1.9µs   max=7.67ms   p(90)=3.04µs  p(95)=3.7µs    p(99.9)=25.3µs 
     http_req_connecting............: avg=397ns   min=0s      med=0s      max=7.64ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.49ms min=8.02ms  med=12.03ms max=290.04ms p(90)=15.17ms p(95)=16.49ms  p(99.9)=23.76ms
       { expected_response:true }...: avg=12.49ms min=8.02ms  med=12.03ms max=290.04ms p(90)=15.17ms p(95)=16.49ms  p(99.9)=23.76ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473051
     http_req_receiving.............: avg=69.91µs min=23.82µs med=43.09µs max=214.57ms p(90)=88.8µs  p(95)=181.66µs p(99.9)=1.86ms 
     http_req_sending...............: avg=32.68µs min=4.2µs   med=7.92µs  max=138.47ms p(90)=15.5µs  p(95)=97.44µs  p(99.9)=2.02ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.38ms min=7.94ms  med=11.93ms max=271.9ms  p(90)=15.04ms p(95)=16.34ms  p(99.9)=23.55ms
     http_reqs......................: 473051  3911.258828/s
     iteration_duration.............: avg=12.67ms min=8.17ms  med=12.21ms max=301.52ms p(90)=15.36ms p(95)=16.68ms  p(99.9)=24ms   
     iterations.....................: 472951  3910.432013/s
     success_rate...................: 100.00% ✓ 472951      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1416447     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.32µs  min=801ns   med=1.8µs   max=4.45ms   p(90)=2.87µs  p(95)=3.5µs    p(99.9)=23.76µs
     http_req_connecting............: avg=199ns   min=0s      med=0s      max=4.03ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.51ms min=7.91ms  med=12.05ms max=308.42ms p(90)=15.33ms p(95)=16.62ms  p(99.9)=24.21ms
       { expected_response:true }...: avg=12.51ms min=7.91ms  med=12.05ms max=308.42ms p(90)=15.33ms p(95)=16.62ms  p(99.9)=24.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472249
     http_req_receiving.............: avg=68.36µs min=23.43µs med=43.78µs max=86.34ms  p(90)=87.7µs  p(95)=174.77µs p(99.9)=1.81ms 
     http_req_sending...............: avg=31.05µs min=4.09µs  med=7.8µs   max=140.99ms p(90)=15.01µs p(95)=92.03µs  p(99.9)=1.86ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.41ms min=7.87ms  med=11.96ms max=307.83ms p(90)=15.21ms p(95)=16.49ms  p(99.9)=23.99ms
     http_reqs......................: 472249  3905.11673/s
     iteration_duration.............: avg=12.7ms  min=8.05ms  med=12.23ms max=317.32ms p(90)=15.52ms p(95)=16.81ms  p(99.9)=24.42ms
     iterations.....................: 472149  3904.289811/s
     success_rate...................: 100.00% ✓ 472149      ✗ 0     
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

     checks.........................: 100.00% ✓ 1409562     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 565 MB  4.7 MB/s
     http_req_blocked...............: avg=2.37µs  min=791ns   med=1.81µs  max=3.94ms   p(90)=2.98µs  p(95)=3.69µs   p(99.9)=24.29µs
     http_req_connecting............: avg=203ns   min=0s      med=0s      max=3.89ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.57ms min=7.81ms  med=12.11ms max=290.58ms p(90)=15.42ms p(95)=16.68ms  p(99.9)=24.07ms
       { expected_response:true }...: avg=12.57ms min=7.81ms  med=12.11ms max=290.58ms p(90)=15.42ms p(95)=16.68ms  p(99.9)=24.07ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 469954
     http_req_receiving.............: avg=69.14µs min=22.53µs med=43.24µs max=111.62ms p(90)=90.83µs p(95)=174.39µs p(99.9)=1.97ms 
     http_req_sending...............: avg=31.82µs min=4.21µs  med=7.68µs  max=131.97ms p(90)=15.6µs  p(95)=92.59µs  p(99.9)=2.01ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.47ms min=7.75ms  med=12.01ms max=290.36ms p(90)=15.29ms p(95)=16.53ms  p(99.9)=23.81ms
     http_reqs......................: 469954  3886.167409/s
     iteration_duration.............: avg=12.76ms min=7.94ms  med=12.3ms  max=299.14ms p(90)=15.61ms p(95)=16.87ms  p(99.9)=24.27ms
     iterations.....................: 469854  3885.340484/s
     success_rate...................: 100.00% ✓ 469854      ✗ 0     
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

     checks.........................: 100.00% ✓ 1404900     ✗ 0     
     data_received..................: 41 GB   339 MB/s
     data_sent......................: 563 MB  4.7 MB/s
     http_req_blocked...............: avg=2.68µs  min=851ns   med=2.14µs  max=4.18ms   p(90)=3.43µs  p(95)=4.13µs   p(99.9)=29.32µs
     http_req_connecting............: avg=207ns   min=0s      med=0s      max=4.13ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.6ms  min=7.95ms  med=12.08ms max=265.59ms p(90)=15.61ms p(95)=17.04ms  p(99.9)=24.99ms
       { expected_response:true }...: avg=12.6ms  min=7.95ms  med=12.08ms max=265.59ms p(90)=15.61ms p(95)=17.04ms  p(99.9)=24.99ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 468400
     http_req_receiving.............: avg=72.77µs min=24.43µs med=45.03µs max=59.06ms  p(90)=92.72µs p(95)=188.61µs p(99.9)=2.13ms 
     http_req_sending...............: avg=34.04µs min=4.45µs  med=8.35µs  max=149.5ms  p(90)=16.64µs p(95)=99.86µs  p(99.9)=2.15ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.49ms min=7.88ms  med=11.98ms max=265.4ms  p(90)=15.47ms p(95)=16.88ms  p(99.9)=24.76ms
     http_reqs......................: 468400  3873.260609/s
     iteration_duration.............: avg=12.8ms  min=8.1ms   med=12.27ms max=299.94ms p(90)=15.81ms p(95)=17.24ms  p(99.9)=25.24ms
     iterations.....................: 468300  3872.433696/s
     success_rate...................: 100.00% ✓ 468300      ✗ 0     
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

     checks.........................: 100.00% ✓ 1311138     ✗ 0     
     data_received..................: 38 GB   316 MB/s
     data_sent......................: 525 MB  4.3 MB/s
     http_req_blocked...............: avg=3.36µs  min=862ns   med=2.35µs  max=9.21ms   p(90)=3.76µs  p(95)=4.53µs   p(99.9)=32.64µs
     http_req_connecting............: avg=641ns   min=0s      med=0s      max=8.72ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.52ms min=8.19ms  med=13.07ms max=277.56ms p(90)=16.56ms p(95)=17.9ms   p(99.9)=25.54ms
       { expected_response:true }...: avg=13.52ms min=8.19ms  med=13.07ms max=277.56ms p(90)=16.56ms p(95)=17.9ms   p(99.9)=25.54ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 437146
     http_req_receiving.............: avg=74.78µs min=24.79µs med=47.53µs max=156.73ms p(90)=96.49µs p(95)=188.85µs p(99.9)=1.87ms 
     http_req_sending...............: avg=34.86µs min=4.6µs   med=8.8µs   max=159.87ms p(90)=17.23µs p(95)=103.86µs p(99.9)=1.83ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.41ms min=8.14ms  med=12.96ms max=276.63ms p(90)=16.43ms p(95)=17.76ms  p(99.9)=25.3ms 
     http_reqs......................: 437146  3614.292411/s
     iteration_duration.............: avg=13.71ms min=8.35ms  med=13.26ms max=308.7ms  p(90)=16.76ms p(95)=18.09ms  p(99.9)=25.76ms
     iterations.....................: 437046  3613.465618/s
     success_rate...................: 100.00% ✓ 437046      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1305630     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 523 MB  4.3 MB/s
     http_req_blocked...............: avg=3.29µs  min=862ns  med=2.33µs  max=7.85ms   p(90)=3.77µs  p(95)=4.53µs   p(99.9)=31.37µs
     http_req_connecting............: avg=552ns   min=0s     med=0s      max=7.67ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.58ms min=8.16ms med=13.14ms max=271.42ms p(90)=16.65ms p(95)=17.94ms  p(99.9)=25.39ms
       { expected_response:true }...: avg=13.58ms min=8.16ms med=13.14ms max=271.42ms p(90)=16.65ms p(95)=17.94ms  p(99.9)=25.39ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 435310
     http_req_receiving.............: avg=71.61µs min=22.7µs med=44.4µs  max=154.94ms p(90)=95.44µs p(95)=185.01µs p(99.9)=1.8ms  
     http_req_sending...............: avg=34.24µs min=4.37µs med=8.83µs  max=127.63ms p(90)=17.86µs p(95)=102.06µs p(99.9)=1.96ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.47ms min=8.1ms  med=13.04ms max=269.04ms p(90)=16.53ms p(95)=17.81ms  p(99.9)=25.18ms
     http_reqs......................: 435310  3599.098299/s
     iteration_duration.............: avg=13.77ms min=8.33ms med=13.33ms max=301.89ms p(90)=16.84ms p(95)=18.14ms  p(99.9)=25.65ms
     iterations.....................: 435210  3598.271509/s
     success_rate...................: 100.00% ✓ 435210      ✗ 0     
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

     checks.........................: 100.00% ✓ 593766      ✗ 0     
     data_received..................: 17 GB   142 MB/s
     data_sent......................: 238 MB  2.0 MB/s
     http_req_blocked...............: avg=3.69µs  min=1.09µs  med=2.87µs  max=4.23ms   p(90)=4.51µs  p(95)=5.3µs    p(99.9)=38.67µs 
     http_req_connecting............: avg=502ns   min=0s      med=0s      max=4.18ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=30.08ms min=17.49ms med=29.6ms  max=308.39ms p(90)=34.82ms p(95)=36.74ms  p(99.9)=51.04ms 
       { expected_response:true }...: avg=30.08ms min=17.49ms med=29.6ms  max=308.39ms p(90)=34.82ms p(95)=36.74ms  p(99.9)=51.04ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 198022
     http_req_receiving.............: avg=74.13µs min=27.39µs med=60.01µs max=6.53ms   p(90)=99.91µs p(95)=121.75µs p(99.9)=962.35µs
     http_req_sending...............: avg=25.7µs  min=5.06µs  med=11.9µs  max=217.81ms p(90)=18.86µs p(95)=23.9µs   p(99.9)=834.74µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=29.98ms min=17.42ms med=29.5ms  max=307.89ms p(90)=34.72ms p(95)=36.63ms  p(99.9)=50.71ms 
     http_reqs......................: 198022  1624.155532/s
     iteration_duration.............: avg=30.3ms  min=19.3ms  med=29.81ms max=315.72ms p(90)=35.03ms p(95)=36.95ms  p(99.9)=51.31ms 
     iterations.....................: 197922  1623.335343/s
     success_rate...................: 100.00% ✓ 197922      ✗ 0     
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

     checks.........................: 100.00% ✓ 584319      ✗ 0     
     data_received..................: 17 GB   140 MB/s
     data_sent......................: 234 MB  1.9 MB/s
     http_req_blocked...............: avg=3.15µs  min=842ns   med=2.19µs  max=3.53ms   p(90)=4.41µs  p(95)=5.31µs   p(99.9)=30.37µs
     http_req_connecting............: avg=467ns   min=0s      med=0s      max=3.5ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.55ms min=16.36ms med=30.18ms max=280.74ms p(90)=35.33ms p(95)=36.86ms  p(99.9)=44.71ms
       { expected_response:true }...: avg=30.55ms min=16.36ms med=30.18ms max=280.74ms p(90)=35.33ms p(95)=36.86ms  p(99.9)=44.71ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 194873
     http_req_receiving.............: avg=78.3µs  min=26.32µs med=54.74µs max=140.48ms p(90)=115.9µs p(95)=154.61µs p(99.9)=1.24ms 
     http_req_sending...............: avg=27.18µs min=4.6µs   med=9.29µs  max=106.68ms p(90)=21.45µs p(95)=32.56µs  p(99.9)=1.12ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.44ms min=16.28ms med=30.08ms max=280.31ms p(90)=35.23ms p(95)=36.75ms  p(99.9)=44.45ms
     http_reqs......................: 194873  1598.853822/s
     iteration_duration.............: avg=30.79ms min=19ms    med=30.41ms max=314.08ms p(90)=35.55ms p(95)=37.08ms  p(99.9)=44.96ms
     iterations.....................: 194773  1598.033363/s
     success_rate...................: 100.00% ✓ 194773      ✗ 0     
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

     checks.........................: 100.00% ✓ 529686      ✗ 0     
     data_received..................: 16 GB   127 MB/s
     data_sent......................: 212 MB  1.7 MB/s
     http_req_blocked...............: avg=3.3µs   min=1.02µs  med=2.47µs  max=3.67ms   p(90)=3.96µs  p(95)=4.69µs   p(99.9)=34.26µs 
     http_req_connecting............: avg=503ns   min=0s      med=0s      max=3.64ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.76ms min=17.81ms med=33.08ms max=304.4ms  p(90)=40.65ms p(95)=43.06ms  p(99.9)=54.78ms 
       { expected_response:true }...: avg=33.76ms min=17.81ms med=33.08ms max=304.4ms  p(90)=40.65ms p(95)=43.06ms  p(99.9)=54.78ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 176662
     http_req_receiving.............: avg=72.72µs min=25.67µs med=59.8µs  max=121.24ms p(90)=97.97µs p(95)=116.42µs p(99.9)=788.46µs
     http_req_sending...............: avg=21.54µs min=4.89µs  med=10.81µs max=30.99ms  p(90)=17.25µs p(95)=21.35µs  p(99.9)=806.31µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.66ms min=17.69ms med=32.99ms max=299.2ms  p(90)=40.56ms p(95)=42.97ms  p(99.9)=54.7ms  
     http_reqs......................: 176662  1448.775634/s
     iteration_duration.............: avg=33.97ms min=20.6ms  med=33.28ms max=312.82ms p(90)=40.85ms p(95)=43.26ms  p(99.9)=55.22ms 
     iterations.....................: 176562  1447.95555/s
     success_rate...................: 100.00% ✓ 176562      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 221037     ✗ 0    
     data_received..................: 6.5 GB  53 MB/s
     data_sent......................: 89 MB   726 kB/s
     http_req_blocked...............: avg=6.55µs  min=962ns   med=2.79µs  max=8.57ms   p(90)=4.29µs   p(95)=4.89µs   p(99.9)=43.4µs  
     http_req_connecting............: avg=3.38µs  min=0s      med=0s      max=8.54ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=81.12ms min=19.37ms med=77.5ms  max=363.58ms p(90)=97.27ms  p(95)=109.72ms p(99.9)=237.92ms
       { expected_response:true }...: avg=81.12ms min=19.37ms med=77.5ms  max=363.58ms p(90)=97.27ms  p(95)=109.72ms p(99.9)=237.92ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 73779
     http_req_receiving.............: avg=81.18µs min=27.85µs med=71.22µs max=215.97ms p(90)=106.11µs p(95)=118.98µs p(99.9)=558.12µs
     http_req_sending...............: avg=18.38µs min=4.75µs  med=13.16µs max=61.83ms  p(90)=18.89µs  p(95)=20.84µs  p(99.9)=624.67µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=81.02ms min=19.21ms med=77.41ms max=357.65ms p(90)=97.18ms  p(95)=109.61ms p(99.9)=237.66ms
     http_reqs......................: 73779   604.046707/s
     iteration_duration.............: avg=81.44ms min=34.1ms  med=77.75ms max=386.1ms  p(90)=97.5ms   p(95)=110.03ms p(99.9)=238.94ms
     iterations.....................: 73679   603.227982/s
     success_rate...................: 100.00% ✓ 73679      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.9c62c75d)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 202203     ✗ 0    
     data_received..................: 5.9 GB  48 MB/s
     data_sent......................: 81 MB   663 kB/s
     http_req_blocked...............: avg=4.05µs  min=1.07µs  med=2.5µs   max=3.52ms   p(90)=3.95µs   p(95)=4.52µs   p(99.9)=46.56µs 
     http_req_connecting............: avg=1.29µs  min=0s      med=0s      max=3.48ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=88.69ms min=19.77ms med=87.81ms max=323.24ms p(90)=107.86ms p(95)=113.93ms p(99.9)=145.83ms
       { expected_response:true }...: avg=88.69ms min=19.77ms med=87.81ms max=323.24ms p(90)=107.86ms p(95)=113.93ms p(99.9)=145.83ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 67501
     http_req_receiving.............: avg=70.81µs min=26.55µs med=64.64µs max=29.58ms  p(90)=97.51µs  p(95)=109.74µs p(99.9)=462.18µs
     http_req_sending...............: avg=25.59µs min=5.05µs  med=12.93µs max=188.34ms p(90)=18.98µs  p(95)=21.1µs   p(99.9)=541.32µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=88.59ms min=19.7ms  med=87.72ms max=320.14ms p(90)=107.77ms p(95)=113.84ms p(99.9)=144.8ms 
     http_reqs......................: 67501   552.264514/s
     iteration_duration.............: avg=89.03ms min=27.02ms med=88.06ms max=330.32ms p(90)=108.09ms p(95)=114.17ms p(99.9)=147.77ms
     iterations.....................: 67401   551.446357/s
     success_rate...................: 100.00% ✓ 67401      ✗ 0    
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

     checks.........................: 100.00% ✓ 185223     ✗ 0    
     data_received..................: 5.4 GB  44 MB/s
     data_sent......................: 74 MB   608 kB/s
     http_req_blocked...............: avg=4.91µs  min=1.09µs  med=3.23µs  max=3.99ms   p(90)=4.68µs   p(95)=5.28µs   p(99.9)=54.18µs 
     http_req_connecting............: avg=1.46µs  min=0s      med=0s      max=3.95ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=96.83ms min=19.62ms med=95.97ms max=345.49ms p(90)=116.01ms p(95)=122.06ms p(99.9)=155.35ms
       { expected_response:true }...: avg=96.83ms min=19.62ms med=95.97ms max=345.49ms p(90)=116.01ms p(95)=122.06ms p(99.9)=155.35ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61841
     http_req_receiving.............: avg=75.05µs min=28.88µs med=68.7µs  max=7.39ms   p(90)=102.59µs p(95)=115.17µs p(99.9)=547.49µs
     http_req_sending...............: avg=24.29µs min=5.32µs  med=13.91µs max=139.64ms p(90)=19.72µs  p(95)=21.76µs  p(99.9)=523.61µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=96.73ms min=19.5ms  med=95.88ms max=345.36ms p(90)=115.91ms p(95)=121.96ms p(99.9)=153.8ms 
     http_reqs......................: 61841   506.09384/s
     iteration_duration.............: avg=97.2ms  min=45.19ms med=96.23ms max=355.85ms p(90)=116.27ms p(95)=122.32ms p(99.9)=156.35ms
     iterations.....................: 61741   505.275461/s
     success_rate...................: 100.00% ✓ 61741      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 111027     ✗ 0    
     data_received..................: 3.2 GB  27 MB/s
     data_sent......................: 45 MB   365 kB/s
     http_req_blocked...............: avg=5.94µs   min=1.08µs  med=3.08µs   max=3.63ms   p(90)=4.46µs   p(95)=5.02µs   p(99.9)=1.45ms  
     http_req_connecting............: avg=2.66µs   min=0s      med=0s       max=3.59ms   p(90)=0s       p(95)=0s       p(99.9)=1.42ms  
     http_req_duration..............: avg=161.56ms min=16.9ms  med=148.3ms  max=748.77ms p(90)=182.94ms p(95)=200.74ms p(99.9)=689.31ms
       { expected_response:true }...: avg=161.56ms min=16.9ms  med=148.3ms  max=748.77ms p(90)=182.94ms p(95)=200.74ms p(99.9)=689.31ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 37109
     http_req_receiving.............: avg=89.23µs  min=29.76µs med=83.29µs  max=70.2ms   p(90)=111.75µs p(95)=122.33µs p(99.9)=637.45µs
     http_req_sending...............: avg=21.55µs  min=5.19µs  med=15.76µs  max=48.98ms  p(90)=19.99µs  p(95)=21.73µs  p(99.9)=453.41µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=161.45ms min=16.73ms med=148.18ms max=748.69ms p(90)=182.84ms p(95)=200.61ms p(99.9)=689.21ms
     http_reqs......................: 37109   303.945436/s
     iteration_duration.............: avg=162.2ms  min=56.81ms med=148.61ms max=748.96ms p(90)=183.22ms p(95)=201.09ms p(99.9)=689.61ms
     iterations.....................: 37009   303.126374/s
     success_rate...................: 100.00% ✓ 37009      ✗ 0    
     vus............................: 48      min=0        max=50 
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

     checks.........................: 100.00% ✓ 99933      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   327 kB/s
     http_req_blocked...............: avg=6.8µs    min=1.37µs  med=3.6µs    max=3.5ms    p(90)=5.09µs   p(95)=5.67µs   p(99.9)=1.35ms  
     http_req_connecting............: avg=2.93µs   min=0s      med=0s       max=3.48ms   p(90)=0s       p(95)=0s       p(99.9)=1.33ms  
     http_req_duration..............: avg=179.45ms min=22.02ms med=179.3ms  max=357.44ms p(90)=203.91ms p(95)=208.38ms p(99.9)=281.43ms
       { expected_response:true }...: avg=179.45ms min=22.02ms med=179.3ms  max=357.44ms p(90)=203.91ms p(95)=208.38ms p(99.9)=281.43ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33411
     http_req_receiving.............: avg=92.87µs  min=34.58µs med=85.31µs  max=69.25ms  p(90)=115.17µs p(95)=125.87µs p(99.9)=461.81µs
     http_req_sending...............: avg=31.54µs  min=5.86µs  med=17.54µs  max=101.69ms p(90)=22.28µs  p(95)=24.14µs  p(99.9)=604.87µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=179.33ms min=21.89ms med=179.19ms max=357.01ms p(90)=203.79ms p(95)=208.26ms p(99.9)=280.82ms
     http_reqs......................: 33411   272.654421/s
     iteration_duration.............: avg=180.22ms min=53.73ms med=179.64ms max=396.11ms p(90)=204.2ms  p(95)=208.67ms p(99.9)=282.59ms
     iterations.....................: 33311   271.838359/s
     success_rate...................: 100.00% ✓ 33311      ✗ 0    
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

