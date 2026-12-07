## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.0-rc.1 | 3,946 | 3,961 | 3,938 | 0.2% | 124 MB | 32.2 KB |  |
| fusion-fed-aot-11 | 16.8.0 | 3,935 | 3,940 | 3,929 | 0.1% | 88 MB | 23.0 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 3,926 | 3,933 | 3,915 | 0.2% | 122 MB | 31.9 KB |  |
| fusion-net-11 | 16.8.0 | 3,922 | 3,938 | 3,910 | 0.3% | 347 MB | 90.5 KB |  |
| fusion-aot-11 | 16.8.0 | 3,919 | 3,930 | 3,908 | 0.2% | 89 MB | 23.2 KB |  |
| fusion-fed-net-11 | 16.8.0 | 3,911 | 3,920 | 3,902 | 0.2% | 341 MB | 89.2 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,896 | 3,905 | 3,880 | 0.3% | 2,303 MB | 605.4 KB |  |
| hive-router-nightly | v0.3.26-nightly.839faefe | 3,668 | 3,677 | 3,629 | 0.6% | 83 MB | 23.2 KB |  |
| hive-router | v0.3.21 | 3,653 | 3,677 | 3,630 | 0.5% | 89 MB | 25.1 KB |  |
| caliban | 3.2.1 | 1,618 | 1,620 | 1,618 | 0.1% | 5,713 MB | 3,615.4 KB |  |
| grafbase | 0.53.5 | 1,591 | 1,602 | 1,586 | 0.4% | 99 MB | 63.7 KB |  |
| cosmo | 0.378.1 | 1,462 | 1,464 | 1,461 | 0.1% | 149 MB | 104.7 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 595 | 596 | 592 | 0.3% | 2,595 MB | 4,465.9 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.5b0c76b9 | 564 | 565 | 563 | 0.1% | 190 MB | 345.5 KB |  |
| apollo-router | v2.19.1 | 508 | 508 | 507 | 0.1% | 177 MB | 357.0 KB |  |
| hive-gateway | 2.15.10 | 281 | 282 | 280 | 0.3% | 3,397 MB | 12,377.5 KB |  |
| apollo-gateway | 2.14.4 | 275 | 276 | 275 | 0.2% | 2,201 MB | 8,194.6 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.0-rc.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1431513     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 574 MB  4.7 MB/s
     http_req_blocked...............: avg=2.81µs  min=892ns   med=2.24µs  max=5.58ms   p(90)=3.51µs  p(95)=4.2µs    p(99.9)=30.85µs
     http_req_connecting............: avg=201ns   min=0s      med=0s      max=4.33ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.36ms min=7.87ms  med=11.83ms max=279.68ms p(90)=15.24ms p(95)=16.76ms  p(99.9)=24.67ms
       { expected_response:true }...: avg=12.36ms min=7.87ms  med=11.83ms max=279.68ms p(90)=15.24ms p(95)=16.76ms  p(99.9)=24.67ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 477271
     http_req_receiving.............: avg=75.08µs min=24.44µs med=45.31µs max=103.8ms  p(90)=94.72µs p(95)=192.68µs p(99.9)=2.21ms 
     http_req_sending...............: avg=34.5µs  min=4.6µs   med=8.53µs  max=155.97ms p(90)=16.81µs p(95)=102.41µs p(99.9)=2.05ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.25ms min=7.83ms  med=11.73ms max=269.85ms p(90)=15.09ms p(95)=16.58ms  p(99.9)=24.25ms
     http_reqs......................: 477271  3946.739451/s
     iteration_duration.............: avg=12.56ms min=8ms     med=12.02ms max=298.35ms p(90)=15.44ms p(95)=16.96ms  p(99.9)=24.89ms
     iterations.....................: 477171  3945.912512/s
     success_rate...................: 100.00% ✓ 477171      ✗ 0     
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

     checks.........................: 100.00% ✓ 1427532     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 572 MB  4.7 MB/s
     http_req_blocked...............: avg=2.36µs  min=812ns   med=1.82µs  max=5.54ms   p(90)=2.94µs  p(95)=3.62µs   p(99.9)=24.52µs
     http_req_connecting............: avg=196ns   min=0s      med=0s      max=3.95ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.41ms min=7.75ms  med=11.93ms max=300.13ms p(90)=15.26ms p(95)=16.55ms  p(99.9)=24.1ms 
       { expected_response:true }...: avg=12.41ms min=7.75ms  med=11.93ms max=300.13ms p(90)=15.26ms p(95)=16.55ms  p(99.9)=24.1ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 475944
     http_req_receiving.............: avg=69.46µs min=24.58µs med=43.74µs max=193.79ms p(90)=89.51µs p(95)=175.31µs p(99.9)=1.94ms 
     http_req_sending...............: avg=31.95µs min=4.37µs  med=7.79µs  max=155.77ms p(90)=15.96µs p(95)=94.08µs  p(99.9)=1.94ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.3ms  min=7.7ms   med=11.83ms max=299.84ms p(90)=15.13ms p(95)=16.41ms  p(99.9)=23.85ms
     http_reqs......................: 475944  3935.756082/s
     iteration_duration.............: avg=12.6ms  min=8.05ms  med=12.11ms max=309.7ms  p(90)=15.45ms p(95)=16.74ms  p(99.9)=24.35ms
     iterations.....................: 475844  3934.929145/s
     success_rate...................: 100.00% ✓ 475844      ✗ 0     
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

     checks.........................: 100.00% ✓ 1424280     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 571 MB  4.7 MB/s
     http_req_blocked...............: avg=2.82µs  min=902ns   med=2.26µs  max=3.72ms   p(90)=3.55µs  p(95)=4.27µs   p(99.9)=30.39µs
     http_req_connecting............: avg=201ns   min=0s      med=0s      max=3.67ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.43ms min=7.8ms   med=11.91ms max=287.66ms p(90)=15.33ms p(95)=16.78ms  p(99.9)=24.43ms
       { expected_response:true }...: avg=12.43ms min=7.8ms   med=11.91ms max=287.66ms p(90)=15.33ms p(95)=16.78ms  p(99.9)=24.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474860
     http_req_receiving.............: avg=71.79µs min=23.16µs med=43.26µs max=168.38ms p(90)=91.26µs p(95)=189.69µs p(99.9)=2.12ms 
     http_req_sending...............: avg=34.65µs min=4.15µs  med=8.44µs  max=171.38ms p(90)=16.59µs p(95)=102.05µs p(99.9)=2.09ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.32ms min=7.75ms  med=11.81ms max=278.96ms p(90)=15.19ms p(95)=16.62ms  p(99.9)=24.24ms
     http_reqs......................: 474860  3926.856161/s
     iteration_duration.............: avg=12.62ms min=7.93ms  med=12.1ms  max=296.31ms p(90)=15.53ms p(95)=16.99ms  p(99.9)=24.68ms
     iterations.....................: 474760  3926.029211/s
     success_rate...................: 100.00% ✓ 474760      ✗ 0     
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

     checks.........................: 100.00% ✓ 1422825     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.34µs  min=751ns   med=1.79µs  max=5.39ms   p(90)=2.91µs  p(95)=3.58µs   p(99.9)=26.65µs
     http_req_connecting............: avg=200ns   min=0s      med=0s      max=5.28ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.45ms min=7.85ms  med=11.96ms max=270.94ms p(90)=15.3ms  p(95)=16.63ms  p(99.9)=24.09ms
       { expected_response:true }...: avg=12.45ms min=7.85ms  med=11.96ms max=270.94ms p(90)=15.3ms  p(95)=16.63ms  p(99.9)=24.09ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474375
     http_req_receiving.............: avg=68.61µs min=23.46µs med=42.33µs max=17.61ms  p(90)=89.52µs p(95)=177.28µs p(99.9)=2.05ms 
     http_req_sending...............: avg=32.45µs min=4.19µs  med=7.71µs  max=202.57ms p(90)=15.96µs p(95)=94.7µs   p(99.9)=2.03ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.34ms min=7.8ms   med=11.87ms max=270.68ms p(90)=15.17ms p(95)=16.48ms  p(99.9)=23.79ms
     http_reqs......................: 474375  3922.763871/s
     iteration_duration.............: avg=12.64ms min=7.97ms  med=12.15ms max=278.57ms p(90)=15.49ms p(95)=16.82ms  p(99.9)=24.29ms
     iterations.....................: 474275  3921.936938/s
     success_rate...................: 100.00% ✓ 474275      ✗ 0     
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

     checks.........................: 100.00% ✓ 1421454     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.42µs  min=782ns   med=1.8µs   max=5.11ms   p(90)=2.91µs  p(95)=3.55µs   p(99.9)=24.12µs
     http_req_connecting............: avg=301ns   min=0s      med=0s      max=5.07ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.46ms min=7.77ms  med=11.99ms max=277.02ms p(90)=15.31ms p(95)=16.59ms  p(99.9)=24.05ms
       { expected_response:true }...: avg=12.46ms min=7.77ms  med=11.99ms max=277.02ms p(90)=15.31ms p(95)=16.59ms  p(99.9)=24.05ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473918
     http_req_receiving.............: avg=69.56µs min=24.07µs med=43.81µs max=171.22ms p(90)=89µs    p(95)=175.23µs p(99.9)=1.81ms 
     http_req_sending...............: avg=30.9µs  min=4.23µs  med=7.7µs   max=85.62ms  p(90)=15.51µs p(95)=92.92µs  p(99.9)=1.98ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.36ms min=7.72ms  med=11.89ms max=257.49ms p(90)=15.19ms p(95)=16.45ms  p(99.9)=23.79ms
     http_reqs......................: 473918  3919.078567/s
     iteration_duration.............: avg=12.65ms min=7.93ms  med=12.17ms max=294.18ms p(90)=15.5ms  p(95)=16.78ms  p(99.9)=24.25ms
     iterations.....................: 473818  3918.251614/s
     success_rate...................: 100.00% ✓ 473818      ✗ 0     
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

     checks.........................: 100.00% ✓ 1418643     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.42µs  min=792ns   med=1.84µs  max=3.89ms   p(90)=3.05µs  p(95)=3.79µs   p(99.9)=24.71µs
     http_req_connecting............: avg=214ns   min=0s      med=0s      max=3.82ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.48ms min=7.94ms  med=12ms    max=279.38ms p(90)=15.36ms p(95)=16.7ms   p(99.9)=23.8ms 
       { expected_response:true }...: avg=12.48ms min=7.94ms  med=12ms    max=279.38ms p(90)=15.36ms p(95)=16.7ms   p(99.9)=23.8ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 472981
     http_req_receiving.............: avg=70.81µs min=23.91µs med=43.93µs max=86.53ms  p(90)=92.1µs  p(95)=175.78µs p(99.9)=2.09ms 
     http_req_sending...............: avg=32.37µs min=4.16µs  med=7.81µs  max=106.8ms  p(90)=16.47µs p(95)=93.81µs  p(99.9)=2.12ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.38ms min=7.89ms  med=11.9ms  max=252.23ms p(90)=15.23ms p(95)=16.55ms  p(99.9)=23.56ms
     http_reqs......................: 472981  3911.318606/s
     iteration_duration.............: avg=12.67ms min=8.05ms  med=12.19ms max=292.45ms p(90)=15.55ms p(95)=16.89ms  p(99.9)=24.05ms
     iterations.....................: 472881  3910.491656/s
     success_rate...................: 100.00% ✓ 472881      ✗ 0     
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

     checks.........................: 100.00% ✓ 1413324     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 566 MB  4.7 MB/s
     http_req_blocked...............: avg=2.35µs  min=771ns   med=1.86µs  max=3.29ms   p(90)=2.97µs  p(95)=3.59µs   p(99.9)=25.34µs
     http_req_connecting............: avg=179ns   min=0s      med=0s      max=3.26ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.54ms min=8.08ms  med=12.08ms max=285.16ms p(90)=15.24ms p(95)=16.54ms  p(99.9)=23.85ms
       { expected_response:true }...: avg=12.54ms min=8.08ms  med=12.08ms max=285.16ms p(90)=15.24ms p(95)=16.54ms  p(99.9)=23.85ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471208
     http_req_receiving.............: avg=69.02µs min=23.08µs med=43.19µs max=179.96ms p(90)=87.68µs p(95)=183.09µs p(99.9)=1.93ms 
     http_req_sending...............: avg=32.44µs min=4.15µs  med=7.98µs  max=185.02ms p(90)=15.09µs p(95)=96.73µs  p(99.9)=1.83ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.44ms min=8ms     med=11.99ms max=284.72ms p(90)=15.11ms p(95)=16.39ms  p(99.9)=23.61ms
     http_reqs......................: 471208  3896.150402/s
     iteration_duration.............: avg=12.72ms min=8.26ms  med=12.26ms max=297.34ms p(90)=15.43ms p(95)=16.73ms  p(99.9)=24.08ms
     iterations.....................: 471108  3895.323559/s
     success_rate...................: 100.00% ✓ 471108      ✗ 0     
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

     checks.........................: 100.00% ✓ 1330887     ✗ 0     
     data_received..................: 39 GB   321 MB/s
     data_sent......................: 533 MB  4.4 MB/s
     http_req_blocked...............: avg=2.78µs  min=801ns   med=1.92µs  max=9.52ms   p(90)=3.14µs  p(95)=3.82µs   p(99.9)=25.09µs
     http_req_connecting............: avg=457ns   min=0s      med=0s      max=9.42ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.32ms min=8.17ms  med=12.89ms max=272.48ms p(90)=16.24ms p(95)=17.49ms  p(99.9)=24.46ms
       { expected_response:true }...: avg=13.32ms min=8.17ms  med=12.89ms max=272.48ms p(90)=16.24ms p(95)=17.49ms  p(99.9)=24.46ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 443729
     http_req_receiving.............: avg=69.41µs min=23.43µs med=44.63µs max=156.44ms p(90)=90.64µs p(95)=173.19µs p(99.9)=1.78ms 
     http_req_sending...............: avg=32.6µs  min=4.35µs  med=8.19µs  max=160.15ms p(90)=15.86µs p(95)=94.36µs  p(99.9)=1.69ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.22ms min=8.1ms   med=12.8ms  max=263.34ms p(90)=16.13ms p(95)=17.36ms  p(99.9)=24.2ms 
     http_reqs......................: 443729  3668.75589/s
     iteration_duration.............: avg=13.51ms min=8.33ms  med=13.08ms max=287.34ms p(90)=16.43ms p(95)=17.68ms  p(99.9)=24.7ms 
     iterations.....................: 443629  3667.929089/s
     success_rate...................: 100.00% ✓ 443629      ✗ 0     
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

     checks.........................: 100.00% ✓ 1325298     ✗ 0     
     data_received..................: 39 GB   320 MB/s
     data_sent......................: 531 MB  4.4 MB/s
     http_req_blocked...............: avg=2.41µs  min=812ns   med=1.87µs  max=4.02ms   p(90)=3.03µs  p(95)=3.69µs   p(99.9)=23.74µs
     http_req_connecting............: avg=204ns   min=0s      med=0s      max=3.97ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.38ms min=8.11ms  med=12.97ms max=266.51ms p(90)=16.32ms p(95)=17.54ms  p(99.9)=25.04ms
       { expected_response:true }...: avg=13.38ms min=8.11ms  med=12.97ms max=266.51ms p(90)=16.32ms p(95)=17.54ms  p(99.9)=25.04ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 441866
     http_req_receiving.............: avg=68.31µs min=24.68µs med=44.03µs max=81.58ms  p(90)=88.95µs p(95)=171.11µs p(99.9)=1.7ms  
     http_req_sending...............: avg=31.36µs min=4.3µs   med=7.97µs  max=170.56ms p(90)=15.8µs  p(95)=94.51µs  p(99.9)=1.65ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.28ms min=8.06ms  med=12.87ms max=266.35ms p(90)=16.21ms p(95)=17.42ms  p(99.9)=24.82ms
     http_reqs......................: 441866  3653.50557/s
     iteration_duration.............: avg=13.57ms min=8.24ms  med=13.15ms max=299.67ms p(90)=16.51ms p(95)=17.73ms  p(99.9)=25.25ms
     iterations.....................: 441766  3652.678734/s
     success_rate...................: 100.00% ✓ 441766      ✗ 0     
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

     checks.........................: 100.00% ✓ 591531      ✗ 0     
     data_received..................: 17 GB   142 MB/s
     data_sent......................: 237 MB  1.9 MB/s
     http_req_blocked...............: avg=3µs     min=852ns   med=2.18µs  max=4.1ms    p(90)=3.72µs  p(95)=4.45µs   p(99.9)=31.67µs 
     http_req_connecting............: avg=500ns   min=0s      med=0s      max=4.05ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=30.21ms min=17.65ms med=29.75ms max=287.97ms p(90)=34.97ms p(95)=36.85ms  p(99.9)=48.75ms 
       { expected_response:true }...: avg=30.21ms min=17.65ms med=29.75ms max=287.97ms p(90)=34.97ms p(95)=36.85ms  p(99.9)=48.75ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 197277
     http_req_receiving.............: avg=69.46µs min=25.81µs med=56.03µs max=69.08ms  p(90)=93.75µs p(95)=113.38µs p(99.9)=906.16µs
     http_req_sending...............: avg=20.4µs  min=4.53µs  med=9.8µs   max=114.83ms p(90)=16.24µs p(95)=20.48µs  p(99.9)=760.31µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=30.12ms min=17.57ms med=29.67ms max=287.22ms p(90)=34.88ms p(95)=36.75ms  p(99.9)=48.66ms 
     http_reqs......................: 197277  1618.142002/s
     iteration_duration.............: avg=30.42ms min=20.12ms med=29.95ms max=305.7ms  p(90)=35.16ms p(95)=37.05ms  p(99.9)=49.16ms 
     iterations.....................: 197177  1617.321764/s
     success_rate...................: 100.00% ✓ 197177      ✗ 0     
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

     checks.........................: 100.00% ✓ 581844      ✗ 0     
     data_received..................: 17 GB   140 MB/s
     data_sent......................: 233 MB  1.9 MB/s
     http_req_blocked...............: avg=3.17µs  min=811ns   med=2.19µs  max=4.35ms   p(90)=4.44µs   p(95)=5.39µs  p(99.9)=32.6µs 
     http_req_connecting............: avg=447ns   min=0s      med=0s      max=3.56ms   p(90)=0s       p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=30.68ms min=17.19ms med=30.33ms max=324.21ms p(90)=35.55ms  p(95)=37.07ms p(99.9)=44.93ms
       { expected_response:true }...: avg=30.68ms min=17.19ms med=30.33ms max=324.21ms p(90)=35.55ms  p(95)=37.07ms p(99.9)=44.93ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 194048
     http_req_receiving.............: avg=79.05µs min=26.41µs med=55.42µs max=181.9ms  p(90)=116.63µs p(95)=154.4µs p(99.9)=1.25ms 
     http_req_sending...............: avg=28.15µs min=4.34µs  med=9.19µs  max=156.12ms p(90)=21.79µs  p(95)=33.73µs p(99.9)=1.14ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=30.58ms min=17.13ms med=30.23ms max=323.72ms p(90)=35.44ms  p(95)=36.96ms p(99.9)=44.76ms
     http_reqs......................: 194048  1591.883939/s
     iteration_duration.............: avg=30.92ms min=19.59ms med=30.56ms max=331.92ms p(90)=35.76ms  p(95)=37.28ms p(99.9)=45.2ms 
     iterations.....................: 193948  1591.063584/s
     success_rate...................: 100.00% ✓ 193948      ✗ 0     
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

     checks.........................: 100.00% ✓ 534621      ✗ 0     
     data_received..................: 16 GB   128 MB/s
     data_sent......................: 214 MB  1.8 MB/s
     http_req_blocked...............: avg=3.44µs  min=842ns   med=2.11µs  max=8.09ms   p(90)=3.64µs  p(95)=4.33µs   p(99.9)=28.82µs 
     http_req_connecting............: avg=972ns   min=0s      med=0s      max=7.82ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.45ms min=17.65ms med=32.91ms max=296.51ms p(90)=39.87ms p(95)=42.11ms  p(99.9)=53.36ms 
       { expected_response:true }...: avg=33.45ms min=17.65ms med=32.91ms max=296.51ms p(90)=39.87ms p(95)=42.11ms  p(99.9)=53.36ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 178307
     http_req_receiving.............: avg=70.6µs  min=24.85µs med=58.63µs max=160.83ms p(90)=96.24µs p(95)=112.57µs p(99.9)=704.2µs 
     http_req_sending...............: avg=20.71µs min=4.55µs  med=9.74µs  max=158.71ms p(90)=16.02µs p(95)=19.68µs  p(99.9)=769.72µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.36ms min=17.58ms med=32.82ms max=295.17ms p(90)=39.79ms p(95)=42.03ms  p(99.9)=53.22ms 
     http_reqs......................: 178307  1462.290407/s
     iteration_duration.............: avg=33.66ms min=19.9ms  med=33.11ms max=305.22ms p(90)=40.06ms p(95)=42.31ms  p(99.9)=53.71ms 
     iterations.....................: 178207  1461.47031/s
     success_rate...................: 100.00% ✓ 178207      ✗ 0     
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

     checks.........................: 100.00% ✓ 217911     ✗ 0    
     data_received..................: 6.4 GB  52 MB/s
     data_sent......................: 87 MB   715 kB/s
     http_req_blocked...............: avg=4.31µs  min=1.1µs   med=3.13µs  max=2.95ms   p(90)=4.62µs   p(95)=5.26µs   p(99.9)=46.47µs 
     http_req_connecting............: avg=951ns   min=0s      med=0s      max=2.92ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=82.29ms min=19.72ms med=80.45ms max=326.41ms p(90)=100.88ms p(95)=109.6ms  p(99.9)=209.39ms
       { expected_response:true }...: avg=82.29ms min=19.72ms med=80.45ms max=326.41ms p(90)=100.88ms p(95)=109.6ms  p(99.9)=209.39ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 72737
     http_req_receiving.............: avg=77.8µs  min=27.56µs med=69.51µs max=63.34ms  p(90)=102.53µs p(95)=115.1µs  p(99.9)=581.55µs
     http_req_sending...............: avg=22.23µs min=5.59µs  med=13.95µs max=89.63ms  p(90)=19.71µs  p(95)=21.9µs   p(99.9)=564.12µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=82.19ms min=19.57ms med=80.36ms max=325.8ms  p(90)=100.78ms p(95)=109.47ms p(99.9)=209.3ms 
     http_reqs......................: 72737   595.4942/s
     iteration_duration.............: avg=82.61ms min=32.75ms med=80.71ms max=340.84ms p(90)=101.13ms p(95)=109.86ms p(99.9)=211ms   
     iterations.....................: 72637   594.675505/s
     success_rate...................: 100.00% ✓ 72637      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.5b0c76b9)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 206691     ✗ 0    
     data_received..................: 6.0 GB  49 MB/s
     data_sent......................: 83 MB   678 kB/s
     http_req_blocked...............: avg=6.08µs  min=1.04µs  med=2.73µs  max=8.72ms   p(90)=4.26µs   p(95)=4.83µs   p(99.9)=49.25µs 
     http_req_connecting............: avg=2.94µs  min=0s      med=0s      max=8.65ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=86.75ms min=19.87ms med=85.82ms max=323.34ms p(90)=105.1ms  p(95)=111.17ms p(99.9)=138.6ms 
       { expected_response:true }...: avg=86.75ms min=19.87ms med=85.82ms max=323.34ms p(90)=105.1ms  p(95)=111.17ms p(99.9)=138.6ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 68997
     http_req_receiving.............: avg=79.33µs min=26.67µs med=68.07µs max=239.37ms p(90)=101µs    p(95)=113.98µs p(99.9)=517.69µs
     http_req_sending...............: avg=19.12µs min=4.94µs  med=13.23µs max=77.5ms   p(90)=19.19µs  p(95)=21.24µs  p(99.9)=626.75µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=86.65ms min=19.72ms med=85.72ms max=321.27ms p(90)=105.01ms p(95)=111.07ms p(99.9)=137.97ms
     http_reqs......................: 68997   564.4538/s
     iteration_duration.............: avg=87.09ms min=37.46ms med=86.06ms max=346.4ms  p(90)=105.34ms p(95)=111.43ms p(99.9)=139.66ms
     iterations.....................: 68897   563.635716/s
     success_rate...................: 100.00% ✓ 68897      ✗ 0    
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

     checks.........................: 100.00% ✓ 186108     ✗ 0    
     data_received..................: 5.4 GB  44 MB/s
     data_sent......................: 75 MB   610 kB/s
     http_req_blocked...............: avg=4.31µs  min=1µs     med=2.52µs  max=4.18ms   p(90)=4.05µs   p(95)=4.58µs   p(99.9)=52.5µs  
     http_req_connecting............: avg=1.51µs  min=0s      med=0s      max=4.14ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=96.39ms min=20.14ms med=95.57ms max=342.18ms p(90)=115.27ms p(95)=121.43ms p(99.9)=149.5ms 
       { expected_response:true }...: avg=96.39ms min=20.14ms med=95.57ms max=342.18ms p(90)=115.27ms p(95)=121.43ms p(99.9)=149.5ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 62136
     http_req_receiving.............: avg=77.11µs min=27.32µs med=66.6µs  max=215.68ms p(90)=100.99µs p(95)=113.96µs p(99.9)=607.6µs 
     http_req_sending...............: avg=21.37µs min=4.39µs  med=12.16µs max=143.29ms p(90)=18.28µs  p(95)=20.03µs  p(99.9)=480.98µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=96.29ms min=20.01ms med=95.48ms max=341.83ms p(90)=115.18ms p(95)=121.34ms p(99.9)=149.3ms 
     http_reqs......................: 62136   508.272866/s
     iteration_duration.............: avg=96.74ms min=32.64ms med=95.81ms max=357.87ms p(90)=115.51ms p(95)=121.65ms p(99.9)=150.16ms
     iterations.....................: 62036   507.454866/s
     success_rate...................: 100.00% ✓ 62036      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 102684     ✗ 0    
     data_received..................: 3.0 GB  25 MB/s
     data_sent......................: 41 MB   338 kB/s
     http_req_blocked...............: avg=5.64µs   min=1.09µs  med=3µs      max=3.37ms   p(90)=4.28µs   p(95)=4.82µs   p(99.9)=1.13ms  
     http_req_connecting............: avg=2.48µs   min=0s      med=0s       max=3.33ms   p(90)=0s       p(95)=0s       p(99.9)=1.11ms  
     http_req_duration..............: avg=174.74ms min=17.48ms med=160.13ms max=786.47ms p(90)=197.99ms p(95)=214.9ms  p(99.9)=718.35ms
       { expected_response:true }...: avg=174.74ms min=17.48ms med=160.13ms max=786.47ms p(90)=197.99ms p(95)=214.9ms  p(99.9)=718.35ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 34328
     http_req_receiving.............: avg=88.47µs  min=30.13µs med=78.88µs  max=66.42ms  p(90)=109.35µs p(95)=120.7µs  p(99.9)=684.33µs
     http_req_sending...............: avg=22.07µs  min=5.15µs  med=15.24µs  max=70.1ms   p(90)=19.73µs  p(95)=21.38µs  p(99.9)=440.5µs 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=174.63ms min=17.35ms med=160.03ms max=786.38ms p(90)=197.9ms  p(95)=214.79ms p(99.9)=718.24ms
     http_reqs......................: 34328   281.1785/s
     iteration_duration.............: avg=175.45ms min=29.26ms med=160.46ms max=786.69ms p(90)=198.33ms p(95)=215.25ms p(99.9)=718.59ms
     iterations.....................: 34228   280.359406/s
     success_rate...................: 100.00% ✓ 34228      ✗ 0    
     vus............................: 28      min=0        max=50 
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

     checks.........................: 100.00% ✓ 100806     ✗ 0    
     data_received..................: 3.0 GB  24 MB/s
     data_sent......................: 41 MB   330 kB/s
     http_req_blocked...............: avg=6.17µs   min=1.08µs  med=3.03µs   max=4.37ms   p(90)=4.34µs   p(95)=4.88µs   p(99.9)=1.33ms  
     http_req_connecting............: avg=2.97µs   min=0s      med=0s       max=4.32ms   p(90)=0s       p(95)=0s       p(99.9)=1.3ms   
     http_req_duration..............: avg=177.89ms min=22.79ms med=182.27ms max=391.46ms p(90)=191.95ms p(95)=196.24ms p(99.9)=265.77ms
       { expected_response:true }...: avg=177.89ms min=22.79ms med=182.27ms max=391.46ms p(90)=191.95ms p(95)=196.24ms p(99.9)=265.77ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33702
     http_req_receiving.............: avg=85.57µs  min=27.96µs med=83.19µs  max=5.75ms   p(90)=112.64µs p(95)=122.8µs  p(99.9)=494.29µs
     http_req_sending...............: avg=33.15µs  min=4.95µs  med=15.71µs  max=109.3ms  p(90)=19.86µs  p(95)=21.57µs  p(99.9)=577.64µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=177.77ms min=22.68ms med=182.16ms max=391.32ms p(90)=191.85ms p(95)=196.12ms p(99.9)=265.66ms
     http_reqs......................: 33702   275.028385/s
     iteration_duration.............: avg=178.65ms min=49.42ms med=182.55ms max=399.49ms p(90)=192.22ms p(95)=196.53ms p(99.9)=272.64ms
     iterations.....................: 33602   274.212325/s
     success_rate...................: 100.00% ✓ 33602      ✗ 0    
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

