## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.3 | 3,975 | 3,978 | 3,961 | 0.2% | 116 MB | 29.9 KB |  |
| fusion-net-11 | 16.8.3 | 3,967 | 3,981 | 3,963 | 0.2% | 339 MB | 87.6 KB |  |
| fusion-aot-11 | 16.8.3 | 3,958 | 3,971 | 3,958 | 0.1% | 88 MB | 22.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,935 | 3,949 | 3,915 | 0.3% | 2,297 MB | 597.7 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 3,903 | 3,918 | 3,885 | 0.4% | 87 MB | 22.8 KB |  |
| fusion-fed-net-11 | 16.8.3 | 3,896 | 3,899 | 3,885 | 0.1% | 341 MB | 89.6 KB |  |
| nitro-router-fed | 16.8.3 | 3,889 | 3,913 | 3,869 | 0.4% | 112 MB | 29.5 KB |  |
| hive-router-nightly | v0.6.2-nightly.790a87bd | 3,667 | 3,677 | 3,659 | 0.2% | 81 MB | 22.5 KB |  |
| hive-router | v0.3.27 | 3,571 | 3,579 | 3,556 | 0.3% | 81 MB | 23.2 KB |  |
| caliban | 3.2.1 | 1,618 | 1,623 | 1,618 | 0.1% | 6,214 MB | 3,932.8 KB |  |
| grafbase | 0.53.5 | 1,598 | 1,608 | 1,595 | 0.3% | 100 MB | 63.9 KB |  |
| cosmo | 0.382.0 | 1,392 | 1,399 | 1,386 | 0.4% | 162 MB | 119.3 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,024 | 1,030 | 1,017 | 0.5% | 2,513 MB | 2,513.5 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.f5a9ce3e | 567 | 579 | 566 | 1.1% | 169 MB | 305.7 KB |  |
| apollo-router | v2.19.2 | 560 | 560 | 559 | 0.1% | 183 MB | 334.1 KB |  |
| hive-gateway | 3.3.0 | 394 | 394 | 392 | 0.2% | 2,995 MB | 7,784.6 KB |  |
| apollo-gateway | 2.14.5 | 269 | 269 | 267 | 0.3% | 2,081 MB | 7,922.5 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1441941     ✗ 0     
     data_received..................: 42 GB   348 MB/s
     data_sent......................: 578 MB  4.8 MB/s
     http_req_blocked...............: avg=2.91µs  min=912ns  med=2.21µs  max=10.49ms  p(90)=3.43µs  p(95)=4.11µs   p(99.9)=26.89µs
     http_req_connecting............: avg=348ns   min=0s     med=0s      max=10.45ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.27ms min=7.89ms med=11.75ms max=272.26ms p(90)=15.12ms p(95)=16.57ms  p(99.9)=24.48ms
       { expected_response:true }...: avg=12.27ms min=7.89ms med=11.75ms max=272.26ms p(90)=15.12ms p(95)=16.57ms  p(99.9)=24.48ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 480747
     http_req_receiving.............: avg=73.69µs min=24.4µs med=45.89µs max=137.79ms p(90)=92.2µs  p(95)=189.23µs p(99.9)=2.11ms 
     http_req_sending...............: avg=34.79µs min=4.46µs med=8.49µs  max=186.85ms p(90)=16.12µs p(95)=100.13µs p(99.9)=2.14ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.17ms min=7.81ms med=11.65ms max=266.03ms p(90)=14.97ms p(95)=16.41ms  p(99.9)=24.18ms
     http_reqs......................: 480747  3975.375959/s
     iteration_duration.............: avg=12.47ms min=8.06ms med=11.94ms max=290.76ms p(90)=15.31ms p(95)=16.78ms  p(99.9)=24.71ms
     iterations.....................: 480647  3974.549042/s
     success_rate...................: 100.00% ✓ 480647      ✗ 0     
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

     checks.........................: 100.00% ✓ 1439199     ✗ 0     
     data_received..................: 42 GB   347 MB/s
     data_sent......................: 577 MB  4.8 MB/s
     http_req_blocked...............: avg=2.38µs  min=772ns   med=1.82µs  max=4ms      p(90)=2.94µs  p(95)=3.62µs   p(99.9)=24.65µs
     http_req_connecting............: avg=210ns   min=0s      med=0s      max=3.95ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.3ms  min=7.9ms   med=11.82ms max=229.77ms p(90)=15.1ms  p(95)=16.42ms  p(99.9)=23.99ms
       { expected_response:true }...: avg=12.3ms  min=7.9ms   med=11.82ms max=229.77ms p(90)=15.1ms  p(95)=16.42ms  p(99.9)=23.99ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 479833
     http_req_receiving.............: avg=69.8µs  min=24.89µs med=43.95µs max=40.44ms  p(90)=90.64µs p(95)=179.21µs p(99.9)=1.87ms 
     http_req_sending...............: avg=32.73µs min=4.28µs  med=7.77µs  max=166.95ms p(90)=16.01µs p(95)=96.76µs  p(99.9)=1.96ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.2ms  min=7.85ms  med=11.73ms max=229.45ms p(90)=14.97ms p(95)=16.27ms  p(99.9)=23.76ms
     http_reqs......................: 479833  3967.940002/s
     iteration_duration.............: avg=12.49ms min=8.05ms  med=12.01ms max=320.99ms p(90)=15.29ms p(95)=16.62ms  p(99.9)=24.35ms
     iterations.....................: 479733  3967.11306/s
     success_rate...................: 100.00% ✓ 479733      ✗ 0     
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

     checks.........................: 100.00% ✓ 1435944     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 575 MB  4.8 MB/s
     http_req_blocked...............: avg=2.24µs  min=801ns  med=1.8µs   max=2.52ms   p(90)=2.88µs  p(95)=3.57µs   p(99.9)=23.52µs
     http_req_connecting............: avg=121ns   min=0s     med=0s      max=2.5ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.33ms min=7.78ms med=11.86ms max=286.53ms p(90)=15.13ms p(95)=16.41ms  p(99.9)=24.23ms
       { expected_response:true }...: avg=12.33ms min=7.78ms med=11.86ms max=286.53ms p(90)=15.13ms p(95)=16.41ms  p(99.9)=24.23ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 478748
     http_req_receiving.............: avg=68.75µs min=24.5µs med=43.45µs max=160.5ms  p(90)=88.63µs p(95)=175.53µs p(99.9)=1.76ms 
     http_req_sending...............: avg=31.72µs min=4.13µs med=7.68µs  max=219.61ms p(90)=15.01µs p(95)=93.29µs  p(99.9)=1.86ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.23ms min=7.72ms med=11.76ms max=285.78ms p(90)=15ms    p(95)=16.27ms  p(99.9)=23.96ms
     http_reqs......................: 478748  3958.957684/s
     iteration_duration.............: avg=12.52ms min=7.9ms  med=12.04ms max=303.2ms  p(90)=15.32ms p(95)=16.6ms   p(99.9)=24.45ms
     iterations.....................: 478648  3958.130744/s
     success_rate...................: 100.00% ✓ 478648      ✗ 0     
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

     checks.........................: 100.00% ✓ 1427604     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 572 MB  4.7 MB/s
     http_req_blocked...............: avg=2.47µs  min=851ns   med=1.95µs  max=4.07ms   p(90)=3.06µs  p(95)=3.72µs   p(99.9)=26.17µs
     http_req_connecting............: avg=203ns   min=0s      med=0s      max=4.03ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.41ms min=7.99ms  med=11.93ms max=277.19ms p(90)=15.11ms p(95)=16.45ms  p(99.9)=23.85ms
       { expected_response:true }...: avg=12.41ms min=7.99ms  med=11.93ms max=277.19ms p(90)=15.11ms p(95)=16.45ms  p(99.9)=23.85ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 475968
     http_req_receiving.............: avg=69.39µs min=23.44µs med=43.31µs max=168.02ms p(90)=87.76µs p(95)=177.81µs p(99.9)=1.9ms  
     http_req_sending...............: avg=32.35µs min=4.45µs  med=8.23µs  max=159.26ms p(90)=15.63µs p(95)=96.5µs   p(99.9)=1.86ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.3ms  min=7.92ms  med=11.84ms max=274.95ms p(90)=14.98ms p(95)=16.3ms   p(99.9)=23.63ms
     http_reqs......................: 475968  3935.73439/s
     iteration_duration.............: avg=12.6ms  min=8.14ms  med=12.11ms max=286.29ms p(90)=15.31ms p(95)=16.65ms  p(99.9)=24.07ms
     iterations.....................: 475868  3934.907499/s
     success_rate...................: 100.00% ✓ 475868      ✗ 0     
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

     checks.........................: 100.00% ✓ 1415838     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=2.4µs   min=791ns  med=1.86µs  max=4.12ms   p(90)=2.91µs  p(95)=3.5µs    p(99.9)=23.23µs
     http_req_connecting............: avg=212ns   min=0s     med=0s      max=4.06ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.51ms min=7.94ms med=12.03ms max=293.44ms p(90)=15.41ms p(95)=16.71ms  p(99.9)=24.37ms
       { expected_response:true }...: avg=12.51ms min=7.94ms med=12.03ms max=293.44ms p(90)=15.41ms p(95)=16.71ms  p(99.9)=24.37ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472046
     http_req_receiving.............: avg=68.19µs min=23.6µs med=43.95µs max=40.18ms  p(90)=87.09µs p(95)=173.35µs p(99.9)=1.86ms 
     http_req_sending...............: avg=31.82µs min=4.33µs med=7.93µs  max=239.76ms p(90)=14.68µs p(95)=91.6µs   p(99.9)=1.91ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.41ms min=7.89ms med=11.94ms max=293.23ms p(90)=15.28ms p(95)=16.57ms  p(99.9)=24.18ms
     http_reqs......................: 472046  3903.346327/s
     iteration_duration.............: avg=12.7ms  min=8.11ms med=12.22ms max=304.12ms p(90)=15.6ms  p(95)=16.9ms   p(99.9)=24.59ms
     iterations.....................: 471946  3902.519427/s
     success_rate...................: 100.00% ✓ 471946      ✗ 0     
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

     checks.........................: 100.00% ✓ 1413537     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 566 MB  4.7 MB/s
     http_req_blocked...............: avg=2.81µs  min=882ns   med=2.24µs  max=8.55ms   p(90)=3.56µs  p(95)=4.3µs    p(99.9)=30.3µs 
     http_req_connecting............: avg=200ns   min=0s      med=0s      max=4.41ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.52ms min=7.89ms  med=12ms    max=275.47ms p(90)=15.53ms p(95)=16.98ms  p(99.9)=24.98ms
       { expected_response:true }...: avg=12.52ms min=7.89ms  med=12ms    max=275.47ms p(90)=15.53ms p(95)=16.98ms  p(99.9)=24.98ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471279
     http_req_receiving.............: avg=74.15µs min=24.43µs med=46.15µs max=34.04ms  p(90)=94.02µs p(95)=188.79µs p(99.9)=2.13ms 
     http_req_sending...............: avg=34.5µs  min=4.29µs  med=8.36µs  max=132.74ms p(90)=16.4µs  p(95)=100.3µs  p(99.9)=2.06ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.41ms min=7.84ms  med=11.9ms  max=274.93ms p(90)=15.39ms p(95)=16.82ms  p(99.9)=24.76ms
     http_reqs......................: 471279  3896.985048/s
     iteration_duration.............: avg=12.72ms min=8.05ms  med=12.19ms max=295.97ms p(90)=15.73ms p(95)=17.18ms  p(99.9)=25.19ms
     iterations.....................: 471179  3896.158152/s
     success_rate...................: 100.00% ✓ 471179      ✗ 0     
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

     checks.........................: 100.00% ✓ 1410807     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 565 MB  4.7 MB/s
     http_req_blocked...............: avg=2.85µs  min=841ns   med=2.25µs  max=6.01ms   p(90)=3.57µs  p(95)=4.3µs    p(99.9)=29.47µs
     http_req_connecting............: avg=231ns   min=0s      med=0s      max=5.58ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.55ms min=7.97ms  med=12.03ms max=267.58ms p(90)=15.53ms p(95)=16.94ms  p(99.9)=24.77ms
       { expected_response:true }...: avg=12.55ms min=7.97ms  med=12.03ms max=267.58ms p(90)=15.53ms p(95)=16.94ms  p(99.9)=24.77ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 470369
     http_req_receiving.............: avg=72.76µs min=23.28µs med=43.36µs max=193.26ms p(90)=92.51µs p(95)=188.27µs p(99.9)=2.33ms 
     http_req_sending...............: avg=33.87µs min=4.16µs  med=8.43µs  max=70.97ms  p(90)=17.08µs p(95)=100.22µs p(99.9)=2.1ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.44ms min=7.9ms   med=11.93ms max=266.34ms p(90)=15.39ms p(95)=16.78ms  p(99.9)=24.5ms 
     http_reqs......................: 470369  3889.742437/s
     iteration_duration.............: avg=12.74ms min=8.12ms  med=12.22ms max=285.69ms p(90)=15.73ms p(95)=17.14ms  p(99.9)=25ms   
     iterations.....................: 470269  3888.915482/s
     success_rate...................: 100.00% ✓ 470269      ✗ 0     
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

     checks.........................: 100.00% ✓ 1330464     ✗ 0     
     data_received..................: 39 GB   321 MB/s
     data_sent......................: 533 MB  4.4 MB/s
     http_req_blocked...............: avg=2.46µs  min=831ns   med=1.91µs  max=4.13ms   p(90)=3.15µs  p(95)=3.89µs   p(99.9)=25.29µs
     http_req_connecting............: avg=203ns   min=0s      med=0s      max=4.06ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.33ms min=8.13ms  med=12.91ms max=282.27ms p(90)=16.24ms p(95)=17.47ms  p(99.9)=24.42ms
       { expected_response:true }...: avg=13.33ms min=8.13ms  med=12.91ms max=282.27ms p(90)=16.24ms p(95)=17.47ms  p(99.9)=24.42ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 443588
     http_req_receiving.............: avg=67.68µs min=23.59µs med=42.53µs max=99.67ms  p(90)=89.11µs p(95)=169.96µs p(99.9)=1.89ms 
     http_req_sending...............: avg=31.21µs min=4.39µs  med=8.07µs  max=92.04ms  p(90)=16.29µs p(95)=95.09µs  p(99.9)=1.81ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.23ms min=8.09ms  med=12.82ms max=281.43ms p(90)=16.13ms p(95)=17.34ms  p(99.9)=24.18ms
     http_reqs......................: 443588  3667.597194/s
     iteration_duration.............: avg=13.52ms min=8.3ms   med=13.1ms  max=308.59ms p(90)=16.43ms p(95)=17.66ms  p(99.9)=24.66ms
     iterations.....................: 443488  3666.770392/s
     success_rate...................: 100.00% ✓ 443488      ✗ 0     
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

     checks.........................: 100.00% ✓ 1295430     ✗ 0     
     data_received..................: 38 GB   312 MB/s
     data_sent......................: 519 MB  4.3 MB/s
     http_req_blocked...............: avg=2.95µs  min=902ns   med=2.33µs  max=5.09ms   p(90)=3.7µs   p(95)=4.4µs    p(99.9)=28.77µs
     http_req_connecting............: avg=245ns   min=0s      med=0s      max=5.04ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.69ms min=8.24ms  med=13.24ms max=280.42ms p(90)=16.8ms  p(95)=18.12ms  p(99.9)=25.59ms
       { expected_response:true }...: avg=13.69ms min=8.24ms  med=13.24ms max=280.42ms p(90)=16.8ms  p(95)=18.12ms  p(99.9)=25.59ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 431910
     http_req_receiving.............: avg=72.29µs min=22.94µs med=45.42µs max=138.32ms p(90)=94.98µs p(95)=187.59µs p(99.9)=1.78ms 
     http_req_sending...............: avg=33.23µs min=4.42µs  med=8.74µs  max=156.63ms p(90)=17.36µs p(95)=101.8µs  p(99.9)=1.75ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.58ms min=8.17ms  med=13.14ms max=279.71ms p(90)=16.68ms p(95)=17.98ms  p(99.9)=25.32ms
     http_reqs......................: 431910  3571.002807/s
     iteration_duration.............: avg=13.88ms min=8.39ms  med=13.43ms max=299.34ms p(90)=16.99ms p(95)=18.31ms  p(99.9)=25.82ms
     iterations.....................: 431810  3570.176014/s
     success_rate...................: 100.00% ✓ 431810      ✗ 0     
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

     checks.........................: 100.00% ✓ 591831      ✗ 0     
     data_received..................: 17 GB   142 MB/s
     data_sent......................: 237 MB  1.9 MB/s
     http_req_blocked...............: avg=3.97µs  min=1.06µs  med=2.75µs  max=6.88ms   p(90)=4.36µs  p(95)=5.12µs   p(99.9)=37.82µs 
     http_req_connecting............: avg=868ns   min=0s      med=0s      max=6.65ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=30.18ms min=17.57ms med=29.73ms max=274.31ms p(90)=34.94ms p(95)=36.85ms  p(99.9)=48.65ms 
       { expected_response:true }...: avg=30.18ms min=17.57ms med=29.73ms max=274.31ms p(90)=34.94ms p(95)=36.85ms  p(99.9)=48.65ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 197377
     http_req_receiving.............: avg=73.99µs min=28.18µs med=59.7µs  max=38.07ms  p(90)=99.51µs p(95)=120.78µs p(99.9)=1.08ms  
     http_req_sending...............: avg=24.18µs min=4.78µs  med=11.18µs max=89.41ms  p(90)=17.42µs p(95)=21.87µs  p(99.9)=859.51µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=30.08ms min=17.44ms med=29.63ms max=273.06ms p(90)=34.84ms p(95)=36.74ms  p(99.9)=48.53ms 
     http_reqs......................: 197377  1618.971679/s
     iteration_duration.............: avg=30.4ms  min=19.31ms med=29.93ms max=293.32ms p(90)=35.15ms p(95)=37.06ms  p(99.9)=48.96ms 
     iterations.....................: 197277  1618.151435/s
     success_rate...................: 100.00% ✓ 197277      ✗ 0     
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

     checks.........................: 100.00% ✓ 584151      ✗ 0     
     data_received..................: 17 GB   140 MB/s
     data_sent......................: 234 MB  1.9 MB/s
     http_req_blocked...............: avg=3.17µs  min=831ns   med=2.19µs  max=4.29ms   p(90)=4.33µs  p(95)=5.2µs    p(99.9)=33.02µs
     http_req_connecting............: avg=488ns   min=0s      med=0s      max=4.24ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.56ms min=17.44ms med=30.24ms max=287.35ms p(90)=35.41ms p(95)=36.95ms  p(99.9)=44.46ms
       { expected_response:true }...: avg=30.56ms min=17.44ms med=30.24ms max=287.35ms p(90)=35.41ms p(95)=36.95ms  p(99.9)=44.46ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 194817
     http_req_receiving.............: avg=78.2µs  min=26.72µs med=54.08µs max=154.59ms p(90)=115.7µs p(95)=155.53µs p(99.9)=1.3ms  
     http_req_sending...............: avg=26.97µs min=4.53µs  med=9.12µs  max=154.16ms p(90)=20.86µs p(95)=32.75µs  p(99.9)=1.17ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.45ms min=17.32ms med=30.14ms max=287.2ms  p(90)=35.31ms p(95)=36.84ms  p(99.9)=44.28ms
     http_reqs......................: 194817  1598.227672/s
     iteration_duration.............: avg=30.8ms  min=19.22ms med=30.47ms max=309.05ms p(90)=35.63ms p(95)=37.16ms  p(99.9)=44.79ms
     iterations.....................: 194717  1597.407298/s
     success_rate...................: 100.00% ✓ 194717      ✗ 0     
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

     checks.........................: 100.00% ✓ 508992      ✗ 0     
     data_received..................: 15 GB   122 MB/s
     data_sent......................: 204 MB  1.7 MB/s
     http_req_blocked...............: avg=2.83µs  min=922ns   med=2.03µs  max=3.63ms   p(90)=3.38µs  p(95)=4.06µs   p(99.9)=26.62µs 
     http_req_connecting............: avg=508ns   min=0s      med=0s      max=3.58ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=35.15ms min=17.74ms med=34.49ms max=294.38ms p(90)=42.48ms p(95)=45.02ms  p(99.9)=57.63ms 
       { expected_response:true }...: avg=35.15ms min=17.74ms med=34.49ms max=294.38ms p(90)=42.48ms p(95)=45.02ms  p(99.9)=57.63ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 169764
     http_req_receiving.............: avg=68.47µs min=26.37µs med=56.6µs  max=83.22ms  p(90)=93.36µs p(95)=110.57µs p(99.9)=663.9µs 
     http_req_sending...............: avg=19.46µs min=4.66µs  med=9.51µs  max=176.72ms p(90)=15.35µs p(95)=18.89µs  p(99.9)=719.28µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=35.06ms min=17.62ms med=34.41ms max=293.84ms p(90)=42.39ms p(95)=44.93ms  p(99.9)=57.48ms 
     http_reqs......................: 169764  1392.287917/s
     iteration_duration.............: avg=35.35ms min=20.15ms med=34.68ms max=314.81ms p(90)=42.67ms p(95)=45.2ms   p(99.9)=57.87ms 
     iterations.....................: 169664  1391.467786/s
     success_rate...................: 100.00% ✓ 169664      ✗ 0     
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

     checks.........................: 100.00% ✓ 372084      ✗ 0     
     data_received..................: 11 GB   90 MB/s
     data_sent......................: 149 MB  1.2 MB/s
     http_req_blocked...............: avg=4.23µs  min=1.09µs  med=2.85µs  max=5.92ms   p(90)=4.45µs  p(95)=5.19µs   p(99.9)=36.52µs 
     http_req_connecting............: avg=1.05µs  min=0s      med=0s      max=5.9ms    p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=48.12ms min=10.44ms med=43.44ms max=303.93ms p(90)=65.28ms p(95)=72.88ms  p(99.9)=133.94ms
       { expected_response:true }...: avg=48.12ms min=10.44ms med=43.44ms max=303.93ms p(90)=65.28ms p(95)=72.88ms  p(99.9)=133.94ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 124128
     http_req_receiving.............: avg=74.02µs min=29.1µs  med=64.16µs max=26.12ms  p(90)=97.5µs  p(95)=110.22µs p(99.9)=658.13µs
     http_req_sending...............: avg=19.92µs min=5.12µs  med=12.67µs max=35.1ms   p(90)=18.36µs p(95)=21.2µs   p(99.9)=693.69µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.02ms min=10.38ms med=43.35ms max=300.98ms p(90)=65.18ms p(95)=72.78ms  p(99.9)=133.86ms
     http_reqs......................: 124128  1024.349301/s
     iteration_duration.............: avg=48.37ms min=15.06ms med=43.66ms max=312.73ms p(90)=65.5ms  p(95)=73.11ms  p(99.9)=134.32ms
     iterations.....................: 124028  1023.524065/s
     success_rate...................: 100.00% ✓ 124028      ✗ 0     
     vus............................: 50      min=0         max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.f5a9ce3e)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 207567     ✗ 0    
     data_received..................: 6.1 GB  50 MB/s
     data_sent......................: 83 MB   682 kB/s
     http_req_blocked...............: avg=4.1µs   min=1.11µs  med=2.74µs  max=4.07ms   p(90)=4.13µs   p(95)=4.66µs   p(99.9)=39.1µs  
     http_req_connecting............: avg=1.09µs  min=0s      med=0s      max=4.03ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=86.38ms min=18.73ms med=85.08ms max=311.1ms  p(90)=106.34ms p(95)=113.16ms p(99.9)=148.72ms
       { expected_response:true }...: avg=86.38ms min=18.73ms med=85.08ms max=311.1ms  p(90)=106.34ms p(95)=113.16ms p(99.9)=148.72ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 69289
     http_req_receiving.............: avg=80.04µs min=28.34µs med=72.63µs max=110.87ms p(90)=102.41µs p(95)=113.56µs p(99.9)=507.57µs
     http_req_sending...............: avg=23.27µs min=4.85µs  med=14.26µs max=165.95ms p(90)=19.22µs  p(95)=20.99µs  p(99.9)=515.92µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=86.28ms min=18.62ms med=84.98ms max=303.98ms p(90)=106.24ms p(95)=113.05ms p(99.9)=148.05ms
     http_reqs......................: 69289   567.445014/s
     iteration_duration.............: avg=86.72ms min=28.3ms  med=85.34ms max=327.09ms p(90)=106.58ms p(95)=113.42ms p(99.9)=149.18ms
     iterations.....................: 69189   566.62606/s
     success_rate...................: 100.00% ✓ 69189      ✗ 0    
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

     checks.........................: 100.00% ✓ 205122     ✗ 0    
     data_received..................: 6.0 GB  49 MB/s
     data_sent......................: 82 MB   673 kB/s
     http_req_blocked...............: avg=5.02µs  min=1.17µs  med=3.43µs  max=3.84ms   p(90)=4.98µs   p(95)=5.61µs   p(99.9)=41.46µs 
     http_req_connecting............: avg=1.36µs  min=0s      med=0s      max=3.8ms    p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.39ms min=19.29ms med=86.61ms max=331.46ms p(90)=104.23ms p(95)=109.9ms  p(99.9)=136.11ms
       { expected_response:true }...: avg=87.39ms min=19.29ms med=86.61ms max=331.46ms p(90)=104.23ms p(95)=109.9ms  p(99.9)=136.11ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 68474
     http_req_receiving.............: avg=82.09µs min=29.28µs med=74.96µs max=69.18ms  p(90)=108.78µs p(95)=121.39µs p(99.9)=558.22µs
     http_req_sending...............: avg=25.01µs min=5.6µs   med=15.46µs max=110.79ms p(90)=21.27µs  p(95)=23.57µs  p(99.9)=585.89µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.29ms min=19.14ms med=86.51ms max=331.11ms p(90)=104.13ms p(95)=109.78ms p(99.9)=135.72ms
     http_reqs......................: 68474   560.475292/s
     iteration_duration.............: avg=87.75ms min=22.82ms med=86.88ms max=341.4ms  p(90)=104.49ms p(95)=110.18ms p(99.9)=138.1ms 
     iterations.....................: 68374   559.656769/s
     success_rate...................: 100.00% ✓ 68374      ✗ 0    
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

     checks.........................: 100.00% ✓ 144159     ✗ 0    
     data_received..................: 4.2 GB  35 MB/s
     data_sent......................: 58 MB   474 kB/s
     http_req_blocked...............: avg=5.32µs   min=1.12µs  med=3.06µs   max=3.6ms    p(90)=4.49µs   p(95)=5.09µs   p(99.9)=617.6µs 
     http_req_connecting............: avg=1.91µs   min=0s      med=0s       max=3.55ms   p(90)=0s       p(95)=0s       p(99.9)=435µs   
     http_req_duration..............: avg=124.44ms min=17.71ms med=119.72ms max=346.07ms p(90)=142.18ms p(95)=154.32ms p(99.9)=297.44ms
       { expected_response:true }...: avg=124.44ms min=17.71ms med=119.72ms max=346.07ms p(90)=142.18ms p(95)=154.32ms p(99.9)=297.44ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 48153
     http_req_receiving.............: avg=80.27µs  min=29.64µs med=70.18µs  max=46.27ms  p(90)=105.1µs  p(95)=118.65µs p(99.9)=572.07µs
     http_req_sending...............: avg=20.69µs  min=5.41µs  med=14.45µs  max=52.72ms  p(90)=20.3µs   p(95)=22.34µs  p(99.9)=425.44µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=124.34ms min=17.57ms med=119.62ms max=326.39ms p(90)=142.07ms p(95)=154.21ms p(99.9)=297.37ms
     http_reqs......................: 48153   394.566215/s
     iteration_duration.............: avg=124.9ms  min=41.24ms med=119.97ms max=355.62ms p(90)=142.44ms p(95)=154.66ms p(99.9)=299.37ms
     iterations.....................: 48053   393.746814/s
     success_rate...................: 100.00% ✓ 48053      ✗ 0    
     vus............................: 29      min=0        max=50 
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

     checks.........................: 100.00% ✓ 98805      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   324 kB/s
     http_req_blocked...............: avg=8.28µs   min=1.11µs  med=3.02µs   max=9.24ms   p(90)=4.27µs   p(95)=4.8µs    p(99.9)=2.31ms  
     http_req_connecting............: avg=4.26µs   min=0s      med=0s       max=7.1ms    p(90)=0s       p(95)=0s       p(99.9)=1.8ms   
     http_req_duration..............: avg=181.5ms  min=22.1ms  med=181.81ms max=366.49ms p(90)=203.92ms p(95)=208.8ms  p(99.9)=276.73ms
       { expected_response:true }...: avg=181.5ms  min=22.1ms  med=181.81ms max=366.49ms p(90)=203.92ms p(95)=208.8ms  p(99.9)=276.73ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33035
     http_req_receiving.............: avg=88.57µs  min=30.92µs med=80.88µs  max=67.56ms  p(90)=110.89µs p(95)=121.77µs p(99.9)=630.52µs
     http_req_sending...............: avg=22.41µs  min=5.38µs  med=15.54µs  max=54.99ms  p(90)=19.8µs   p(95)=21.46µs  p(99.9)=666.14µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=181.39ms min=21.96ms med=181.71ms max=366.22ms p(90)=203.81ms p(95)=208.67ms p(99.9)=276.62ms
     http_reqs......................: 33035   269.544212/s
     iteration_duration.............: avg=182.26ms min=61.11ms med=182.24ms max=382.14ms p(90)=204.21ms p(95)=209.08ms p(99.9)=279.31ms
     iterations.....................: 32935   268.728276/s
     success_rate...................: 100.00% ✓ 32935      ✗ 0    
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

