## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.2 | 3,976 | 3,977 | 3,968 | 0.1% | 120 MB | 30.8 KB |  |
| fusion-aot-11 | 16.8.2 | 3,953 | 3,963 | 3,921 | 0.4% | 84 MB | 21.8 KB |  |
| fusion-net-11 | 16.8.2 | 3,941 | 3,946 | 3,922 | 0.2% | 342 MB | 88.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,928 | 3,932 | 3,915 | 0.2% | 2,318 MB | 604.4 KB |  |
| nitro-router-fed | 16.8.2 | 3,906 | 3,909 | 3,904 | 0.1% | 116 MB | 30.4 KB |  |
| fusion-fed-net-11 | 16.8.2 | 3,894 | 3,913 | 3,879 | 0.3% | 347 MB | 91.3 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 3,876 | 3,886 | 3,852 | 0.3% | 85 MB | 22.5 KB |  |
| hive-router-nightly | v0.3.27-nightly.4301bc25 | 3,636 | 3,647 | 3,612 | 0.4% | 80 MB | 22.5 KB |  |
| hive-router | v0.3.27 | 3,627 | 3,649 | 3,594 | 0.6% | 80 MB | 22.7 KB |  |
| caliban | 3.2.1 | 1,627 | 1,627 | 1,624 | 0.1% | 4,964 MB | 3,124.0 KB |  |
| grafbase | 0.53.5 | 1,588 | 1,595 | 1,585 | 0.2% | 100 MB | 64.4 KB |  |
| cosmo | 0.382.0 | 1,463 | 1,465 | 1,460 | 0.1% | 157 MB | 110.2 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 987 | 987 | 984 | 0.1% | 2,296 MB | 2,382.4 KB |  |
| apollo-router | v2.19.2 | 556 | 557 | 555 | 0.1% | 179 MB | 329.4 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.af8eb9af | 525 | 528 | 515 | 1.0% | 179 MB | 349.1 KB |  |
| hive-gateway | 3.1.0 | 364 | 365 | 351 | 1.6% | 3,061 MB | 8,612.0 KB |  |
| apollo-gateway | 2.14.5 | 267 | 267 | 266 | 0.2% | 2,079 MB | 7,975.2 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1442304     ✗ 0     
     data_received..................: 42 GB   348 MB/s
     data_sent......................: 578 MB  4.8 MB/s
     http_req_blocked...............: avg=2.39µs  min=772ns   med=1.83µs  max=4.3ms    p(90)=2.97µs  p(95)=3.64µs   p(99.9)=26.2µs 
     http_req_connecting............: avg=204ns   min=0s      med=0s      max=3.61ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.28ms min=8.01ms  med=11.81ms max=280.26ms p(90)=14.98ms p(95)=16.29ms  p(99.9)=24.08ms
       { expected_response:true }...: avg=12.28ms min=8.01ms  med=11.81ms max=280.26ms p(90)=14.98ms p(95)=16.29ms  p(99.9)=24.08ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 480868
     http_req_receiving.............: avg=68.79µs min=23.04µs med=42.04µs max=102.97ms p(90)=89.33µs p(95)=176.57µs p(99.9)=2.06ms 
     http_req_sending...............: avg=31.61µs min=4.11µs  med=7.86µs  max=68.59ms  p(90)=16.44µs p(95)=94.16µs  p(99.9)=1.88ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.18ms min=7.97ms  med=11.72ms max=279.44ms p(90)=14.85ms p(95)=16.14ms  p(99.9)=23.74ms
     http_reqs......................: 480868  3976.498131/s
     iteration_duration.............: avg=12.47ms min=8.18ms  med=11.99ms max=299.84ms p(90)=15.17ms p(95)=16.48ms  p(99.9)=24.32ms
     iterations.....................: 480768  3975.671189/s
     success_rate...................: 100.00% ✓ 480768      ✗ 0     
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

     checks.........................: 100.00% ✓ 1433805     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 575 MB  4.8 MB/s
     http_req_blocked...............: avg=2.37µs  min=781ns   med=1.81µs  max=3.75ms   p(90)=3.01µs  p(95)=3.73µs   p(99.9)=23.65µs
     http_req_connecting............: avg=199ns   min=0s      med=0s      max=3.7ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.35ms min=7.87ms  med=11.87ms max=273.48ms p(90)=15.15ms p(95)=16.46ms  p(99.9)=23.52ms
       { expected_response:true }...: avg=12.35ms min=7.87ms  med=11.87ms max=273.48ms p(90)=15.15ms p(95)=16.46ms  p(99.9)=23.52ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 478035
     http_req_receiving.............: avg=70.49µs min=23.92µs med=43.33µs max=154.3ms  p(90)=90.55µs p(95)=175.89µs p(99.9)=2.04ms 
     http_req_sending...............: avg=32.27µs min=4.05µs  med=7.74µs  max=152.86ms p(90)=15.92µs p(95)=94.36µs  p(99.9)=1.89ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.25ms min=7.81ms  med=11.77ms max=260.24ms p(90)=15.02ms p(95)=16.3ms   p(99.9)=23.33ms
     http_reqs......................: 478035  3953.055155/s
     iteration_duration.............: avg=12.54ms min=8.02ms  med=12.06ms max=287.38ms p(90)=15.34ms p(95)=16.65ms  p(99.9)=23.73ms
     iterations.....................: 477935  3952.228216/s
     success_rate...................: 100.00% ✓ 477935      ✗ 0     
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

     checks.........................: 100.00% ✓ 1429704     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 573 MB  4.7 MB/s
     http_req_blocked...............: avg=2.69µs  min=791ns   med=1.78µs  max=9.46ms   p(90)=2.9µs   p(95)=3.55µs   p(99.9)=24.01µs
     http_req_connecting............: avg=571ns   min=0s      med=0s      max=9.34ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.39ms min=7.61ms  med=11.91ms max=285.23ms p(90)=15.22ms p(95)=16.52ms  p(99.9)=24.12ms
       { expected_response:true }...: avg=12.39ms min=7.61ms  med=11.91ms max=285.23ms p(90)=15.22ms p(95)=16.52ms  p(99.9)=24.12ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 476668
     http_req_receiving.............: avg=71.27µs min=22.99µs med=41.83µs max=214.14ms p(90)=86.87µs p(95)=173.58µs p(99.9)=1.99ms 
     http_req_sending...............: avg=32.07µs min=4.29µs  med=7.8µs   max=154.87ms p(90)=15.77µs p(95)=93.59µs  p(99.9)=2.08ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.28ms min=7.5ms   med=11.81ms max=250.09ms p(90)=15.09ms p(95)=16.38ms  p(99.9)=23.9ms 
     http_reqs......................: 476668  3941.725074/s
     iteration_duration.............: avg=12.58ms min=7.93ms  med=12.09ms max=311.07ms p(90)=15.41ms p(95)=16.71ms  p(99.9)=24.34ms
     iterations.....................: 476568  3940.898141/s
     success_rate...................: 100.00% ✓ 476568      ✗ 0     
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

     checks.........................: 100.00% ✓ 1425159     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 571 MB  4.7 MB/s
     http_req_blocked...............: avg=2.76µs  min=811ns   med=1.91µs  max=9.08ms   p(90)=3.01µs  p(95)=3.64µs   p(99.9)=25.8µs 
     http_req_connecting............: avg=493ns   min=0s      med=0s      max=8.9ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.43ms min=8.02ms  med=11.96ms max=265.77ms p(90)=15.11ms p(95)=16.42ms  p(99.9)=23.99ms
       { expected_response:true }...: avg=12.43ms min=8.02ms  med=11.96ms max=265.77ms p(90)=15.11ms p(95)=16.42ms  p(99.9)=23.99ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 475153
     http_req_receiving.............: avg=69.57µs min=24.15µs med=44.5µs  max=133.69ms p(90)=88.61µs p(95)=181.29µs p(99.9)=1.77ms 
     http_req_sending...............: avg=33.6µs  min=4.47µs  med=8.31µs  max=207.58ms p(90)=15.61µs p(95)=96.64µs  p(99.9)=1.9ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.32ms min=7.95ms  med=11.87ms max=265.29ms p(90)=14.98ms p(95)=16.27ms  p(99.9)=23.73ms
     http_reqs......................: 475153  3928.78384/s
     iteration_duration.............: avg=12.62ms min=8.18ms  med=12.15ms max=296.73ms p(90)=15.31ms p(95)=16.61ms  p(99.9)=24.18ms
     iterations.....................: 475053  3927.956994/s
     success_rate...................: 100.00% ✓ 475053      ✗ 0     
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

     checks.........................: 100.00% ✓ 1417134     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.82µs  min=832ns   med=2.19µs  max=13.92ms  p(90)=3.53µs  p(95)=4.28µs   p(99.9)=33.02µs
     http_req_connecting............: avg=192ns   min=0s      med=0s      max=3.72ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.49ms min=7.94ms  med=11.97ms max=286.89ms p(90)=15.41ms p(95)=16.84ms  p(99.9)=24.89ms
       { expected_response:true }...: avg=12.49ms min=7.94ms  med=11.97ms max=286.89ms p(90)=15.41ms p(95)=16.84ms  p(99.9)=24.89ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472478
     http_req_receiving.............: avg=74.49µs min=24.52µs med=45.44µs max=158.83ms p(90)=96.36µs p(95)=189.28µs p(99.9)=2.22ms 
     http_req_sending...............: avg=35.73µs min=4.42µs  med=8.35µs  max=169.22ms p(90)=17.8µs  p(95)=102.07µs p(99.9)=2.25ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.38ms min=7.87ms  med=11.87ms max=244.29ms p(90)=15.27ms p(95)=16.68ms  p(99.9)=24.58ms
     http_reqs......................: 472478  3906.983001/s
     iteration_duration.............: avg=12.69ms min=8.07ms  med=12.16ms max=294.71ms p(90)=15.61ms p(95)=17.05ms  p(99.9)=25.11ms
     iterations.....................: 472378  3906.156088/s
     success_rate...................: 100.00% ✓ 472378      ✗ 0     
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

     checks.........................: 100.00% ✓ 1412733     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 566 MB  4.7 MB/s
     http_req_blocked...............: avg=2.82µs  min=831ns   med=2.26µs  max=4.1ms    p(90)=3.57µs  p(95)=4.29µs   p(99.9)=29.98µs
     http_req_connecting............: avg=204ns   min=0s      med=0s      max=4.06ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.53ms min=7.84ms  med=12ms    max=278.46ms p(90)=15.52ms p(95)=16.96ms  p(99.9)=24.66ms
       { expected_response:true }...: avg=12.53ms min=7.84ms  med=12ms    max=278.46ms p(90)=15.52ms p(95)=16.96ms  p(99.9)=24.66ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471011
     http_req_receiving.............: avg=76.69µs min=24.03µs med=46.37µs max=167.72ms p(90)=97.9µs  p(95)=190.8µs  p(99.9)=2.4ms  
     http_req_sending...............: avg=34.44µs min=4.24µs  med=8.52µs  max=143.85ms p(90)=17.58µs p(95)=100.51µs p(99.9)=2.12ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.42ms min=7.79ms  med=11.9ms  max=262.47ms p(90)=15.38ms p(95)=16.8ms   p(99.9)=24.42ms
     http_reqs......................: 471011  3894.96267/s
     iteration_duration.............: avg=12.73ms min=7.97ms  med=12.2ms  max=289.55ms p(90)=15.72ms p(95)=17.16ms  p(99.9)=24.89ms
     iterations.....................: 470911  3894.135734/s
     success_rate...................: 100.00% ✓ 470911      ✗ 0     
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

     checks.........................: 100.00% ✓ 1406007     ✗ 0     
     data_received..................: 41 GB   339 MB/s
     data_sent......................: 563 MB  4.7 MB/s
     http_req_blocked...............: avg=2.93µs  min=821ns   med=2.27µs  max=5.73ms   p(90)=3.56µs  p(95)=4.26µs   p(99.9)=29.28µs
     http_req_connecting............: avg=284ns   min=0s      med=0s      max=5.7ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.59ms min=7.67ms  med=12.07ms max=273.91ms p(90)=15.61ms p(95)=17.03ms  p(99.9)=24.76ms
       { expected_response:true }...: avg=12.59ms min=7.67ms  med=12.07ms max=273.91ms p(90)=15.61ms p(95)=17.03ms  p(99.9)=24.76ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 468769
     http_req_receiving.............: avg=74.29µs min=23.82µs med=44.62µs max=194.32ms p(90)=93.66µs p(95)=192.18µs p(99.9)=2.19ms 
     http_req_sending...............: avg=34.62µs min=4.3µs   med=8.38µs  max=115.92ms p(90)=16.62µs p(95)=101.26µs p(99.9)=2.28ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.48ms min=7.62ms  med=11.97ms max=270.23ms p(90)=15.47ms p(95)=16.86ms  p(99.9)=24.5ms 
     http_reqs......................: 468769  3876.347626/s
     iteration_duration.............: avg=12.79ms min=7.84ms  med=12.26ms max=284.81ms p(90)=15.8ms  p(95)=17.23ms  p(99.9)=24.97ms
     iterations.....................: 468669  3875.520706/s
     success_rate...................: 100.00% ✓ 468669      ✗ 0     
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

     checks.........................: 100.00% ✓ 1319064     ✗ 0     
     data_received..................: 39 GB   318 MB/s
     data_sent......................: 529 MB  4.4 MB/s
     http_req_blocked...............: avg=2.45µs  min=851ns  med=1.93µs  max=3.95ms   p(90)=3.05µs  p(95)=3.68µs   p(99.9)=25.09µs
     http_req_connecting............: avg=196ns   min=0s     med=0s      max=3.91ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.44ms min=8.11ms med=13.03ms max=274.89ms p(90)=16.41ms p(95)=17.63ms  p(99.9)=24.78ms
       { expected_response:true }...: avg=13.44ms min=8.11ms med=13.03ms max=274.89ms p(90)=16.41ms p(95)=17.63ms  p(99.9)=24.78ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 439788
     http_req_receiving.............: avg=65.89µs min=23.2µs med=42.77µs max=46.5ms   p(90)=86.01µs p(95)=167.92µs p(99.9)=1.55ms 
     http_req_sending...............: avg=31.57µs min=4.42µs med=8.12µs  max=185.84ms p(90)=14.98µs p(95)=94.21µs  p(99.9)=1.64ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.35ms min=8.03ms med=12.94ms max=274.71ms p(90)=16.29ms p(95)=17.51ms  p(99.9)=24.6ms 
     http_reqs......................: 439788  3636.182966/s
     iteration_duration.............: avg=13.63ms min=8.28ms med=13.21ms max=292.57ms p(90)=16.59ms p(95)=17.82ms  p(99.9)=25.01ms
     iterations.....................: 439688  3635.356162/s
     success_rate...................: 100.00% ✓ 439688      ✗ 0     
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

     checks.........................: 100.00% ✓ 1315947     ✗ 0     
     data_received..................: 38 GB   317 MB/s
     data_sent......................: 527 MB  4.4 MB/s
     http_req_blocked...............: avg=2.45µs  min=841ns  med=1.92µs  max=3.98ms   p(90)=3.13µs  p(95)=3.82µs   p(99.9)=26.58µs
     http_req_connecting............: avg=204ns   min=0s     med=0s      max=3.94ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.48ms min=8.14ms med=13.06ms max=275.92ms p(90)=16.43ms p(95)=17.67ms  p(99.9)=25.01ms
       { expected_response:true }...: avg=13.48ms min=8.14ms med=13.06ms max=275.92ms p(90)=16.43ms p(95)=17.67ms  p(99.9)=25.01ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 438749
     http_req_receiving.............: avg=67.21µs min=23.8µs med=43.39µs max=103.99ms p(90)=88.88µs p(95)=169.75µs p(99.9)=1.58ms 
     http_req_sending...............: avg=31.17µs min=4.47µs med=8.2µs   max=94.49ms  p(90)=16.11µs p(95)=94.22µs  p(99.9)=1.64ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.38ms min=8.07ms med=12.96ms max=267.46ms p(90)=16.32ms p(95)=17.55ms  p(99.9)=24.78ms
     http_reqs......................: 438749  3627.727437/s
     iteration_duration.............: avg=13.66ms min=8.3ms  med=13.24ms max=291.62ms p(90)=16.62ms p(95)=17.86ms  p(99.9)=25.22ms
     iterations.....................: 438649  3626.900602/s
     success_rate...................: 100.00% ✓ 438649      ✗ 0     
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

     checks.........................: 100.00% ✓ 594954      ✗ 0     
     data_received..................: 17 GB   142 MB/s
     data_sent......................: 238 MB  2.0 MB/s
     http_req_blocked...............: avg=3.55µs  min=891ns   med=2.25µs  max=7.26ms   p(90)=3.85µs  p(95)=4.59µs  p(99.9)=31.4µs  
     http_req_connecting............: avg=938ns   min=0s      med=0s      max=7.23ms   p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=30.03ms min=17.52ms med=29.57ms max=285.49ms p(90)=34.71ms p(95)=36.56ms p(99.9)=51.07ms 
       { expected_response:true }...: avg=30.03ms min=17.52ms med=29.57ms max=285.49ms p(90)=34.71ms p(95)=36.56ms p(99.9)=51.07ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 198418
     http_req_receiving.............: avg=69.64µs min=25.19µs med=55.2µs  max=150ms    p(90)=93.39µs p(95)=113µs   p(99.9)=896.42µs
     http_req_sending...............: avg=21.32µs min=4.72µs  med=10.18µs max=74.67ms  p(90)=16.54µs p(95)=20.98µs p(99.9)=779.74µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=29.94ms min=17.46ms med=29.48ms max=274.48ms p(90)=34.62ms p(95)=36.47ms p(99.9)=50.89ms 
     http_reqs......................: 198418  1627.592009/s
     iteration_duration.............: avg=30.24ms min=19.65ms med=29.77ms max=301.84ms p(90)=34.9ms  p(95)=36.77ms p(99.9)=51.32ms 
     iterations.....................: 198318  1626.771724/s
     success_rate...................: 100.00% ✓ 198318      ✗ 0     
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

     checks.........................: 100.00% ✓ 580638      ✗ 0     
     data_received..................: 17 GB   139 MB/s
     data_sent......................: 233 MB  1.9 MB/s
     http_req_blocked...............: avg=3.21µs  min=801ns   med=2.22µs  max=3.48ms   p(90)=4.52µs   p(95)=5.4µs    p(99.9)=39.44µs
     http_req_connecting............: avg=453ns   min=0s      med=0s      max=3.45ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.75ms min=17.93ms med=30.41ms max=300.39ms p(90)=35.66ms  p(95)=37.15ms  p(99.9)=44.85ms
       { expected_response:true }...: avg=30.75ms min=17.93ms med=30.41ms max=300.39ms p(90)=35.66ms  p(95)=37.15ms  p(99.9)=44.85ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 193646
     http_req_receiving.............: avg=76.43µs min=25.7µs  med=53.69µs max=42.53ms  p(90)=114.78µs p(95)=152.73µs p(99.9)=1.23ms 
     http_req_sending...............: avg=26.76µs min=4.19µs  med=9.22µs  max=199.11ms p(90)=21.4µs   p(95)=31.67µs  p(99.9)=1.13ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.64ms min=17.84ms med=30.31ms max=299.84ms p(90)=35.57ms  p(95)=37.04ms  p(99.9)=44.56ms
     http_reqs......................: 193646  1588.610366/s
     iteration_duration.............: avg=30.99ms min=19.56ms med=30.64ms max=314ms    p(90)=35.88ms  p(95)=37.36ms  p(99.9)=45.16ms
     iterations.....................: 193546  1587.789998/s
     success_rate...................: 100.00% ✓ 193546      ✗ 0     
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

     checks.........................: 100.00% ✓ 535143      ✗ 0     
     data_received..................: 16 GB   128 MB/s
     data_sent......................: 214 MB  1.8 MB/s
     http_req_blocked...............: avg=3.47µs  min=1.01µs  med=2.59µs  max=5.5ms    p(90)=4.18µs   p(95)=4.94µs   p(99.9)=36.32µs 
     http_req_connecting............: avg=530ns   min=0s      med=0s      max=4.11ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.41ms min=18.64ms med=32.73ms max=300.93ms p(90)=40.15ms  p(95)=42.55ms  p(99.9)=55.59ms 
       { expected_response:true }...: avg=33.41ms min=18.64ms med=32.73ms max=300.93ms p(90)=40.15ms  p(95)=42.55ms  p(99.9)=55.59ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 178481
     http_req_receiving.............: avg=76.01µs min=23.13µs med=61.93µs max=182.34ms p(90)=102.43µs p(95)=121.94µs p(99.9)=796.84µs
     http_req_sending...............: avg=24.41µs min=4.72µs  med=11.15µs max=170.01ms p(90)=17.89µs  p(95)=22.17µs  p(99.9)=820.44µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.31ms min=18.54ms med=32.63ms max=298.32ms p(90)=40.05ms  p(95)=42.45ms  p(99.9)=55.3ms  
     http_reqs......................: 178481  1463.739869/s
     iteration_duration.............: avg=33.62ms min=19.12ms med=32.93ms max=312.49ms p(90)=40.35ms  p(95)=42.75ms  p(99.9)=56ms    
     iterations.....................: 178381  1462.91976/s
     success_rate...................: 100.00% ✓ 178381      ✗ 0     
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

     checks.........................: 100.00% ✓ 361170     ✗ 0     
     data_received..................: 11 GB   87 MB/s
     data_sent......................: 145 MB  1.2 MB/s
     http_req_blocked...............: avg=3.47µs  min=1.08µs  med=2.84µs  max=1.83ms   p(90)=4.37µs   p(95)=5.08µs   p(99.9)=37.09µs 
     http_req_connecting............: avg=343ns   min=0s      med=0s      max=1.79ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=49.58ms min=18.32ms med=42.32ms max=310.22ms p(90)=75.65ms  p(95)=92.23ms  p(99.9)=143.66ms
       { expected_response:true }...: avg=49.58ms min=18.32ms med=42.32ms max=310.22ms p(90)=75.65ms  p(95)=92.23ms  p(99.9)=143.66ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 120490
     http_req_receiving.............: avg=79.04µs min=28.31µs med=66.12µs max=146.13ms p(90)=100.13µs p(95)=114.37µs p(99.9)=800.85µs
     http_req_sending...............: avg=24.32µs min=4.89µs  med=12.93µs max=130.87ms p(90)=19.1µs   p(95)=21.88µs  p(99.9)=710.1µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=49.48ms min=18.21ms med=42.23ms max=310ms    p(90)=75.53ms  p(95)=92.1ms   p(99.9)=143.33ms
     http_reqs......................: 120490  987.413345/s
     iteration_duration.............: avg=49.83ms min=24.08ms med=42.55ms max=318.71ms p(90)=75.88ms  p(95)=92.51ms  p(99.9)=144.84ms
     iterations.....................: 120390  986.593846/s
     success_rate...................: 100.00% ✓ 120390     ✗ 0     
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

     checks.........................: 100.00% ✓ 203592     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 82 MB   668 kB/s
     http_req_blocked...............: avg=4.36µs  min=942ns   med=2.78µs  max=4.06ms   p(90)=4.19µs   p(95)=4.74µs   p(99.9)=45.56µs 
     http_req_connecting............: avg=1.37µs  min=0s      med=0s      max=4.02ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=88.07ms min=19.43ms med=87.25ms max=326.17ms p(90)=105.02ms p(95)=110.63ms p(99.9)=138.31ms
       { expected_response:true }...: avg=88.07ms min=19.43ms med=87.25ms max=326.17ms p(90)=105.02ms p(95)=110.63ms p(99.9)=138.31ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 67964
     http_req_receiving.............: avg=76.47µs min=26.68µs med=70.57µs max=52.19ms  p(90)=103.78µs p(95)=116.17µs p(99.9)=619.96µs
     http_req_sending...............: avg=26.2µs  min=4.79µs  med=13.69µs max=188.73ms p(90)=19.86µs  p(95)=21.91µs  p(99.9)=553.03µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.97ms min=19.34ms med=87.15ms max=325.74ms p(90)=104.92ms p(95)=110.54ms p(99.9)=136.36ms
     http_reqs......................: 67964   556.272745/s
     iteration_duration.............: avg=88.42ms min=39.16ms med=87.49ms max=351.16ms p(90)=105.28ms p(95)=110.88ms p(99.9)=139.93ms
     iterations.....................: 67864   555.454264/s
     success_rate...................: 100.00% ✓ 67864      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.af8eb9af)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 192348     ✗ 0    
     data_received..................: 5.6 GB  46 MB/s
     data_sent......................: 77 MB   631 kB/s
     http_req_blocked...............: avg=6.57µs  min=1.04µs  med=2.93µs  max=8.66ms   p(90)=4.41µs   p(95)=5.04µs   p(99.9)=53.46µs 
     http_req_connecting............: avg=3.33µs  min=0s      med=0s      max=8.61ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=93.23ms min=19.94ms med=92.36ms max=323.04ms p(90)=113.78ms p(95)=120.24ms p(99.9)=152.66ms
       { expected_response:true }...: avg=93.23ms min=19.94ms med=92.36ms max=323.04ms p(90)=113.78ms p(95)=120.24ms p(99.9)=152.66ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 64216
     http_req_receiving.............: avg=77.75µs min=27.64µs med=67.16µs max=93.73ms  p(90)=100.06µs p(95)=112.88µs p(99.9)=572.22µs
     http_req_sending...............: avg=25.6µs  min=5.18µs  med=13.26µs max=123.23ms p(90)=19.04µs  p(95)=21.16µs  p(99.9)=640.41µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=93.13ms min=19.74ms med=92.26ms max=310.08ms p(90)=113.68ms p(95)=120.12ms p(99.9)=151.57ms
     http_reqs......................: 64216   525.408525/s
     iteration_duration.............: avg=93.59ms min=30.39ms med=92.62ms max=335.74ms p(90)=114.03ms p(95)=120.49ms p(99.9)=154.34ms
     iterations.....................: 64116   524.590336/s
     success_rate...................: 100.00% ✓ 64116      ✗ 0    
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

     checks.........................: 100.00% ✓ 133068     ✗ 0    
     data_received..................: 3.9 GB  32 MB/s
     data_sent......................: 53 MB   437 kB/s
     http_req_blocked...............: avg=8.19µs   min=1.02µs  med=2.53µs   max=8.26ms   p(90)=3.95µs   p(95)=4.53µs   p(99.9)=3.03ms  
     http_req_connecting............: avg=5.19µs   min=0s      med=0s       max=7.01ms   p(90)=0s       p(95)=0s       p(99.9)=2.87ms  
     http_req_duration..............: avg=134.82ms min=17.58ms med=130.76ms max=365.41ms p(90)=150.83ms p(95)=164.32ms p(99.9)=322.63ms
       { expected_response:true }...: avg=134.82ms min=17.58ms med=130.76ms max=365.41ms p(90)=150.83ms p(95)=164.32ms p(99.9)=322.63ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 44456
     http_req_receiving.............: avg=75.38µs  min=30.36µs med=65.72µs  max=27.66ms  p(90)=101.55µs p(95)=115.26µs p(99.9)=652.31µs
     http_req_sending...............: avg=20.6µs   min=4.84µs  med=12.49µs  max=32.95ms  p(90)=18.87µs  p(95)=20.69µs  p(99.9)=1.4ms   
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=134.72ms min=17.48ms med=130.67ms max=365.36ms p(90)=150.74ms p(95)=164.2ms  p(99.9)=322.57ms
     http_reqs......................: 44456   364.09743/s
     iteration_duration.............: avg=135.32ms min=40.83ms med=131.02ms max=365.61ms p(90)=151.09ms p(95)=164.65ms p(99.9)=325.61ms
     iterations.....................: 44356   363.278424/s
     success_rate...................: 100.00% ✓ 44356      ✗ 0    
     vus............................: 40      min=0        max=50 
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

     checks.........................: 100.00% ✓ 98214      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 39 MB   322 kB/s
     http_req_blocked...............: avg=6.41µs   min=1.39µs  med=3.36µs   max=3.63ms   p(90)=4.68µs   p(95)=5.21µs   p(99.9)=1.25ms  
     http_req_connecting............: avg=2.8µs    min=0s      med=0s       max=3.59ms   p(90)=0s       p(95)=0s       p(99.9)=1.21ms  
     http_req_duration..............: avg=182.6ms  min=22.76ms med=183.5ms  max=393.61ms p(90)=205.23ms p(95)=210.05ms p(99.9)=276.64ms
       { expected_response:true }...: avg=182.6ms  min=22.76ms med=183.5ms  max=393.61ms p(90)=205.23ms p(95)=210.05ms p(99.9)=276.64ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 32838
     http_req_receiving.............: avg=94.27µs  min=35.38µs med=84.58µs  max=95.85ms  p(90)=114.92µs p(95)=125.52µs p(99.9)=522.49µs
     http_req_sending...............: avg=32.1µs   min=6.31µs  med=16.65µs  max=102.38ms p(90)=21.07µs  p(95)=22.84µs  p(99.9)=607.06µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=182.47ms min=22.64ms med=183.38ms max=392.85ms p(90)=205.12ms p(95)=209.94ms p(99.9)=276.17ms
     http_reqs......................: 32838   267.951825/s
     iteration_duration.............: avg=183.37ms min=53.69ms med=183.97ms max=403.08ms p(90)=205.52ms p(95)=210.36ms p(99.9)=280.6ms 
     iterations.....................: 32738   267.135845/s
     success_rate...................: 100.00% ✓ 32738      ✗ 0    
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

