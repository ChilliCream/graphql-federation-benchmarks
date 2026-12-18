## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.2 | 3,977 | 3,994 | 3,966 | 0.3% | 120 MB | 30.8 KB |  |
| fusion-aot-11 | 16.8.2 | 3,971 | 3,972 | 3,936 | 0.4% | 85 MB | 22.0 KB |  |
| fusion-net-11 | 16.8.2 | 3,949 | 3,959 | 3,933 | 0.3% | 348 MB | 90.1 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,921 | 3,930 | 3,896 | 0.3% | 2,300 MB | 600.5 KB |  |
| fusion-fed-net-11 | 16.8.2 | 3,899 | 3,911 | 3,887 | 0.2% | 347 MB | 91.1 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 3,893 | 3,900 | 3,873 | 0.3% | 87 MB | 23.0 KB |  |
| nitro-router-fed | 16.8.2 | 3,874 | 3,878 | 3,873 | 0.1% | 120 MB | 31.8 KB |  |
| hive-router-nightly | v0.6.1-nightly.9a66ed4a | 3,639 | 3,642 | 3,606 | 0.5% | 83 MB | 23.4 KB |  |
| hive-router | v0.3.27 | 3,619 | 3,620 | 3,604 | 0.2% | 81 MB | 22.8 KB |  |
| caliban | 3.2.1 | 1,704 | 1,708 | 1,702 | 0.1% | 5,937 MB | 3,567.5 KB |  |
| grafbase | 0.53.5 | 1,571 | 1,584 | 1,565 | 0.5% | 100 MB | 65.0 KB |  |
| cosmo | 0.382.0 | 1,401 | 1,402 | 1,398 | 0.1% | 161 MB | 117.3 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 971 | 973 | 960 | 0.5% | 2,299 MB | 2,425.0 KB |  |
| apollo-router | v2.19.2 | 557 | 557 | 556 | 0.1% | 178 MB | 326.4 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.854a45ad | 548 | 549 | 548 | 0.1% | 182 MB | 339.6 KB |  |
| hive-gateway | 3.1.0 | 366 | 367 | 365 | 0.2% | 3,176 MB | 8,885.9 KB |  |
| apollo-gateway | 2.14.5 | 275 | 275 | 274 | 0.2% | 2,054 MB | 7,648.5 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1442766     ✗ 0     
     data_received..................: 42 GB   348 MB/s
     data_sent......................: 578 MB  4.8 MB/s
     http_req_blocked...............: avg=2.33µs  min=771ns   med=1.81µs  max=3.37ms   p(90)=2.98µs  p(95)=3.7µs    p(99.9)=24.28µs
     http_req_connecting............: avg=174ns   min=0s      med=0s      max=3.33ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.28ms min=7.89ms  med=11.8ms  max=278.53ms p(90)=14.99ms p(95)=16.29ms  p(99.9)=23.8ms 
       { expected_response:true }...: avg=12.28ms min=7.89ms  med=11.8ms  max=278.53ms p(90)=14.99ms p(95)=16.29ms  p(99.9)=23.8ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 481022
     http_req_receiving.............: avg=67.55µs min=23.51µs med=41.74µs max=101.39ms p(90)=87.77µs p(95)=176.86µs p(99.9)=1.92ms 
     http_req_sending...............: avg=32.26µs min=4.17µs  med=7.69µs  max=119.97ms p(90)=15.75µs p(95)=94.37µs  p(99.9)=1.94ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.18ms min=7.82ms  med=11.71ms max=278ms    p(90)=14.87ms p(95)=16.15ms  p(99.9)=23.6ms 
     http_reqs......................: 481022  3977.794537/s
     iteration_duration.............: avg=12.46ms min=8.03ms  med=11.99ms max=300.6ms  p(90)=15.19ms p(95)=16.48ms  p(99.9)=24.03ms
     iterations.....................: 480922  3976.96759/s
     success_rate...................: 100.00% ✓ 480922      ✗ 0     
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

     checks.........................: 100.00% ✓ 1440396     ✗ 0     
     data_received..................: 42 GB   348 MB/s
     data_sent......................: 577 MB  4.8 MB/s
     http_req_blocked...............: avg=2.71µs  min=792ns   med=1.87µs  max=8.84ms   p(90)=2.99µs  p(95)=3.64µs   p(99.9)=26.18µs
     http_req_connecting............: avg=451ns   min=0s      med=0s      max=8.76ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.29ms min=7.99ms  med=11.81ms max=268.26ms p(90)=15.09ms p(95)=16.4ms   p(99.9)=23.87ms
       { expected_response:true }...: avg=12.29ms min=7.99ms  med=11.81ms max=268.26ms p(90)=15.09ms p(95)=16.4ms   p(99.9)=23.87ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 480232
     http_req_receiving.............: avg=67.22µs min=23.75µs med=41.81µs max=58.01ms  p(90)=85.89µs p(95)=173.69µs p(99.9)=1.95ms 
     http_req_sending...............: avg=31.8µs  min=3.99µs  med=7.99µs  max=201.28ms p(90)=15.63µs p(95)=92.96µs  p(99.9)=1.77ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.19ms min=7.91ms  med=11.72ms max=268.16ms p(90)=14.96ms p(95)=16.25ms  p(99.9)=23.61ms
     http_reqs......................: 480232  3971.420104/s
     iteration_duration.............: avg=12.48ms min=8.16ms  med=12ms    max=287.62ms p(90)=15.28ms p(95)=16.59ms  p(99.9)=24.1ms 
     iterations.....................: 480132  3970.593125/s
     success_rate...................: 100.00% ✓ 480132      ✗ 0     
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

     checks.........................: 100.00% ✓ 1432491     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 574 MB  4.7 MB/s
     http_req_blocked...............: avg=3.19µs  min=931ns   med=2.25µs  max=8.79ms   p(90)=3.55µs  p(95)=4.3µs    p(99.9)=31.76µs
     http_req_connecting............: avg=543ns   min=0s      med=0s      max=8.73ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.35ms min=7.77ms  med=11.81ms max=258.96ms p(90)=15.3ms  p(95)=16.77ms  p(99.9)=24.54ms
       { expected_response:true }...: avg=12.35ms min=7.77ms  med=11.81ms max=258.96ms p(90)=15.3ms  p(95)=16.77ms  p(99.9)=24.54ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 477597
     http_req_receiving.............: avg=74.65µs min=24.35µs med=45.43µs max=156.05ms p(90)=94.89µs p(95)=190.24µs p(99.9)=2.17ms 
     http_req_sending...............: avg=34.13µs min=4.4µs   med=8.42µs  max=92.53ms  p(90)=17.54µs p(95)=101.3µs  p(99.9)=2.12ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.25ms min=7.71ms  med=11.72ms max=257.43ms p(90)=15.15ms p(95)=16.59ms  p(99.9)=24.29ms
     http_reqs......................: 477597  3949.540066/s
     iteration_duration.............: avg=12.55ms min=7.93ms  med=12.01ms max=291.88ms p(90)=15.5ms  p(95)=16.97ms  p(99.9)=24.77ms
     iterations.....................: 477497  3948.713105/s
     success_rate...................: 100.00% ✓ 477497      ✗ 0     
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

     checks.........................: 100.00% ✓ 1422609     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.42µs  min=771ns   med=1.86µs  max=3.63ms   p(90)=3.07µs  p(95)=3.76µs   p(99.9)=28.52µs
     http_req_connecting............: avg=205ns   min=0s      med=0s      max=3.57ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.45ms min=8.02ms  med=11.98ms max=323.71ms p(90)=15.16ms p(95)=16.47ms  p(99.9)=24.23ms
       { expected_response:true }...: avg=12.45ms min=8.02ms  med=11.98ms max=323.71ms p(90)=15.16ms p(95)=16.47ms  p(99.9)=24.23ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474303
     http_req_receiving.............: avg=80.16µs min=22.94µs med=42.27µs max=267.23ms p(90)=88.53µs p(95)=182.01µs p(99.9)=2.1ms  
     http_req_sending...............: avg=31.69µs min=4.16µs  med=7.97µs  max=26.61ms  p(90)=15.87µs p(95)=97.34µs  p(99.9)=1.85ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.34ms min=7.95ms  med=11.89ms max=57.09ms  p(90)=15.03ms p(95)=16.32ms  p(99.9)=23.91ms
     http_reqs......................: 474303  3921.851421/s
     iteration_duration.............: avg=12.64ms min=8.21ms  med=12.17ms max=348.02ms p(90)=15.35ms p(95)=16.66ms  p(99.9)=24.5ms 
     iterations.....................: 474203  3921.024555/s
     success_rate...................: 100.00% ✓ 474203      ✗ 0     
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

     checks.........................: 100.00% ✓ 1414455     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=2.38µs  min=801ns   med=1.86µs  max=4.27ms   p(90)=2.95µs  p(95)=3.58µs   p(99.9)=22.95µs
     http_req_connecting............: avg=197ns   min=0s      med=0s      max=4.22ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.52ms min=8ms     med=12.04ms max=277.89ms p(90)=15.41ms p(95)=16.71ms  p(99.9)=23.94ms
       { expected_response:true }...: avg=12.52ms min=8ms     med=12.04ms max=277.89ms p(90)=15.41ms p(95)=16.71ms  p(99.9)=23.94ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471585
     http_req_receiving.............: avg=69.02µs min=23.43µs med=43.18µs max=54.46ms  p(90)=87.89µs p(95)=174.22µs p(99.9)=2.13ms 
     http_req_sending...............: avg=32.32µs min=4.3µs   med=7.9µs   max=91.92ms  p(90)=15.06µs p(95)=93.08µs  p(99.9)=2ms    
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.42ms min=7.94ms  med=11.95ms max=277.69ms p(90)=15.28ms p(95)=16.57ms  p(99.9)=23.77ms
     http_reqs......................: 471585  3899.612477/s
     iteration_duration.............: avg=12.71ms min=8.13ms  med=12.23ms max=286.59ms p(90)=15.6ms  p(95)=16.91ms  p(99.9)=24.17ms
     iterations.....................: 471485  3898.785561/s
     success_rate...................: 100.00% ✓ 471485      ✗ 0     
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

     checks.........................: 100.00% ✓ 1412127     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 566 MB  4.7 MB/s
     http_req_blocked...............: avg=2.74µs  min=851ns   med=2.18µs  max=4.58ms   p(90)=3.41µs  p(95)=4.07µs   p(99.9)=30.35µs
     http_req_connecting............: avg=214ns   min=0s      med=0s      max=4.53ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.54ms min=7.91ms  med=12.02ms max=292.46ms p(90)=15.52ms p(95)=16.94ms  p(99.9)=24.67ms
       { expected_response:true }...: avg=12.54ms min=7.91ms  med=12.02ms max=292.46ms p(90)=15.52ms p(95)=16.94ms  p(99.9)=24.67ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 470809
     http_req_receiving.............: avg=72.63µs min=24.75µs med=44.92µs max=127.05ms p(90)=93.07µs p(95)=190.8µs  p(99.9)=2.02ms 
     http_req_sending...............: avg=34.42µs min=4.28µs  med=8.28µs  max=107.19ms p(90)=16.55µs p(95)=101.82µs p(99.9)=2.17ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.43ms min=7.86ms  med=11.92ms max=279.65ms p(90)=15.37ms p(95)=16.78ms  p(99.9)=24.46ms
     http_reqs......................: 470809  3893.079917/s
     iteration_duration.............: avg=12.73ms min=8.04ms  med=12.21ms max=301.31ms p(90)=15.72ms p(95)=17.14ms  p(99.9)=24.89ms
     iterations.....................: 470709  3892.253026/s
     success_rate...................: 100.00% ✓ 470709      ✗ 0     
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

     checks.........................: 100.00% ✓ 1405509     ✗ 0     
     data_received..................: 41 GB   339 MB/s
     data_sent......................: 563 MB  4.7 MB/s
     http_req_blocked...............: avg=2.82µs  min=862ns   med=2.24µs  max=4.29ms   p(90)=3.54µs  p(95)=4.26µs   p(99.9)=30.39µs
     http_req_connecting............: avg=216ns   min=0s      med=0s      max=4.25ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.6ms  min=7.91ms  med=12.09ms max=290.12ms p(90)=15.55ms p(95)=16.95ms  p(99.9)=24.63ms
       { expected_response:true }...: avg=12.6ms  min=7.91ms  med=12.09ms max=290.12ms p(90)=15.55ms p(95)=16.95ms  p(99.9)=24.63ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 468603
     http_req_receiving.............: avg=74.32µs min=24.56µs med=45.06µs max=178.16ms p(90)=94.44µs p(95)=189.76µs p(99.9)=2.16ms 
     http_req_sending...............: avg=34.11µs min=4.28µs  med=8.32µs  max=181.34ms p(90)=16.78µs p(95)=99.95µs  p(99.9)=2.1ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.49ms min=7.86ms  med=11.99ms max=289.63ms p(90)=15.41ms p(95)=16.79ms  p(99.9)=24.32ms
     http_reqs......................: 468603  3874.926882/s
     iteration_duration.............: avg=12.79ms min=8.04ms  med=12.28ms max=298.86ms p(90)=15.75ms p(95)=17.15ms  p(99.9)=24.87ms
     iterations.....................: 468503  3874.099971/s
     success_rate...................: 100.00% ✓ 468503      ✗ 0     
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

     checks.........................: 100.00% ✓ 1320144     ✗ 0     
     data_received..................: 39 GB   318 MB/s
     data_sent......................: 529 MB  4.4 MB/s
     http_req_blocked...............: avg=2.89µs  min=942ns  med=2.31µs  max=4.24ms   p(90)=3.68µs  p(95)=4.42µs   p(99.9)=34.2µs 
     http_req_connecting............: avg=211ns   min=0s     med=0s      max=4.19ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.43ms min=8.17ms med=12.97ms max=286.32ms p(90)=16.48ms p(95)=17.82ms  p(99.9)=25.46ms
       { expected_response:true }...: avg=13.43ms min=8.17ms med=12.97ms max=286.32ms p(90)=16.48ms p(95)=17.82ms  p(99.9)=25.46ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 440148
     http_req_receiving.............: avg=71.6µs  min=24.2µs med=44.54µs max=66.31ms  p(90)=94µs    p(95)=191.67µs p(99.9)=1.83ms 
     http_req_sending...............: avg=33.77µs min=4.54µs med=8.95µs  max=172.7ms  p(90)=17.74µs p(95)=104.53µs p(99.9)=1.85ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.32ms min=8.11ms med=12.87ms max=285.68ms p(90)=16.35ms p(95)=17.68ms  p(99.9)=25.27ms
     http_reqs......................: 440148  3639.137428/s
     iteration_duration.............: avg=13.62ms min=8.34ms med=13.16ms max=295.85ms p(90)=16.68ms p(95)=18.02ms  p(99.9)=25.7ms 
     iterations.....................: 440048  3638.310629/s
     success_rate...................: 100.00% ✓ 440048      ✗ 0     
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

     checks.........................: 100.00% ✓ 1312923     ✗ 0     
     data_received..................: 38 GB   317 MB/s
     data_sent......................: 526 MB  4.3 MB/s
     http_req_blocked...............: avg=2.44µs  min=802ns   med=1.88µs  max=4.01ms   p(90)=3.04µs  p(95)=3.68µs   p(99.9)=25.99µs
     http_req_connecting............: avg=228ns   min=0s      med=0s      max=3.95ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.51ms min=8.17ms  med=13.1ms  max=262.98ms p(90)=16.46ms p(95)=17.65ms  p(99.9)=24.79ms
       { expected_response:true }...: avg=13.51ms min=8.17ms  med=13.1ms  max=262.98ms p(90)=16.46ms p(95)=17.65ms  p(99.9)=24.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 437741
     http_req_receiving.............: avg=66.99µs min=23.75µs med=43.23µs max=113.86ms p(90)=85.9µs  p(95)=166.42µs p(99.9)=1.6ms  
     http_req_sending...............: avg=30.44µs min=4.32µs  med=8.06µs  max=138ms    p(90)=14.79µs p(95)=92.29µs  p(99.9)=1.61ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.41ms min=8.13ms  med=13.01ms max=262.64ms p(90)=16.36ms p(95)=17.53ms  p(99.9)=24.59ms
     http_reqs......................: 437741  3619.224665/s
     iteration_duration.............: avg=13.7ms  min=8.33ms  med=13.29ms max=283.99ms p(90)=16.64ms p(95)=17.84ms  p(99.9)=25ms   
     iterations.....................: 437641  3618.397869/s
     success_rate...................: 100.00% ✓ 437641      ✗ 0     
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

     checks.........................: 100.00% ✓ 623121      ✗ 0     
     data_received..................: 18 GB   149 MB/s
     data_sent......................: 250 MB  2.0 MB/s
     http_req_blocked...............: avg=3.85µs  min=1.01µs  med=3.01µs  max=3.94ms   p(90)=4.98µs   p(95)=5.87µs   p(99.9)=43.33µs 
     http_req_connecting............: avg=453ns   min=0s      med=0s      max=3.9ms    p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=28.64ms min=18.36ms med=28.15ms max=306.08ms p(90)=32.96ms  p(95)=34.82ms  p(99.9)=47.87ms 
       { expected_response:true }...: avg=28.64ms min=18.36ms med=28.15ms max=306.08ms p(90)=32.96ms  p(95)=34.82ms  p(99.9)=47.87ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 207807
     http_req_receiving.............: avg=79.8µs  min=26.43µs med=62.62µs max=22.87ms  p(90)=111.57µs p(95)=141.08µs p(99.9)=1.14ms  
     http_req_sending...............: avg=27.76µs min=4.86µs  med=12.45µs max=87.33ms  p(90)=21.59µs  p(95)=28.1µs   p(99.9)=953.05µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.53ms min=18.3ms  med=28.05ms max=305.56ms p(90)=32.85ms  p(95)=34.71ms  p(99.9)=47.78ms 
     http_reqs......................: 207807  1704.603155/s
     iteration_duration.............: avg=28.87ms min=19.2ms  med=28.38ms max=316.19ms p(90)=33.18ms  p(95)=35.04ms  p(99.9)=48.2ms  
     iterations.....................: 207707  1703.782873/s
     success_rate...................: 100.00% ✓ 207707      ✗ 0     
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

     checks.........................: 100.00% ✓ 574533      ✗ 0     
     data_received..................: 17 GB   138 MB/s
     data_sent......................: 230 MB  1.9 MB/s
     http_req_blocked...............: avg=3.24µs  min=821ns   med=2.18µs  max=4.42ms   p(90)=4.38µs   p(95)=5.34µs   p(99.9)=37.67µs
     http_req_connecting............: avg=539ns   min=0s      med=0s      max=4.34ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=31.08ms min=18.05ms med=30.77ms max=305.84ms p(90)=36.11ms  p(95)=37.64ms  p(99.9)=45ms   
       { expected_response:true }...: avg=31.08ms min=18.05ms med=30.77ms max=305.84ms p(90)=36.11ms  p(95)=37.64ms  p(99.9)=45ms   
     http_req_failed................: 0.00%   ✓ 0           ✗ 191611
     http_req_receiving.............: avg=77.16µs min=25.59µs med=53.79µs max=12.71ms  p(90)=114.37µs p(95)=155.48µs p(99.9)=1.47ms 
     http_req_sending...............: avg=28.38µs min=4.44µs  med=9.19µs  max=139.35ms p(90)=21.16µs  p(95)=35.01µs  p(99.9)=1.31ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.97ms min=17.94ms med=30.67ms max=305.31ms p(90)=36ms     p(95)=37.52ms  p(99.9)=44.76ms
     http_reqs......................: 191611  1571.880221/s
     iteration_duration.............: avg=31.32ms min=20.05ms med=31ms    max=313ms    p(90)=36.32ms  p(95)=37.85ms  p(99.9)=45.26ms
     iterations.....................: 191511  1571.059871/s
     success_rate...................: 100.00% ✓ 191511      ✗ 0     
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

     checks.........................: 100.00% ✓ 512424      ✗ 0     
     data_received..................: 15 GB   123 MB/s
     data_sent......................: 205 MB  1.7 MB/s
     http_req_blocked...............: avg=3.53µs  min=1.05µs  med=2.61µs  max=3.95ms   p(90)=4.16µs   p(95)=4.91µs   p(99.9)=27.65µs 
     http_req_connecting............: avg=593ns   min=0s      med=0s      max=3.9ms    p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=34.9ms  min=17.82ms med=34.24ms max=286.59ms p(90)=42.14ms  p(95)=44.72ms  p(99.9)=57.23ms 
       { expected_response:true }...: avg=34.9ms  min=17.82ms med=34.24ms max=286.59ms p(90)=42.14ms  p(95)=44.72ms  p(99.9)=57.23ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 170908
     http_req_receiving.............: avg=75.43µs min=27.68µs med=62.89µs max=66ms     p(90)=101.55µs p(95)=120.48µs p(99.9)=766.54µs
     http_req_sending...............: avg=23.07µs min=4.98µs  med=11.06µs max=170.58ms p(90)=17.28µs  p(95)=21.37µs  p(99.9)=778.5µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=34.8ms  min=17.76ms med=34.15ms max=286.22ms p(90)=42.05ms  p(95)=44.63ms  p(99.9)=56.97ms 
     http_reqs......................: 170908  1401.58809/s
     iteration_duration.............: avg=35.12ms min=19.52ms med=34.44ms max=306.18ms p(90)=42.34ms  p(95)=44.92ms  p(99.9)=57.5ms  
     iterations.....................: 170808  1400.768006/s
     success_rate...................: 100.00% ✓ 170808      ✗ 0     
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

     checks.........................: 100.00% ✓ 355338     ✗ 0     
     data_received..................: 10 GB   85 MB/s
     data_sent......................: 142 MB  1.2 MB/s
     http_req_blocked...............: avg=3.39µs  min=952ns   med=2.29µs  max=4.21ms   p(90)=3.77µs  p(95)=4.38µs   p(99.9)=36.04µs 
     http_req_connecting............: avg=797ns   min=0s      med=0s      max=4.15ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=50.41ms min=18.26ms med=42.86ms max=313.92ms p(90)=75.36ms p(95)=90.96ms  p(99.9)=137.23ms
       { expected_response:true }...: avg=50.41ms min=18.26ms med=42.86ms max=313.92ms p(90)=75.36ms p(95)=90.96ms  p(99.9)=137.23ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 118546
     http_req_receiving.............: avg=73.06µs min=28.03µs med=62.22µs max=71.12ms  p(90)=94.53µs p(95)=107.66µs p(99.9)=739µs   
     http_req_sending...............: avg=19.74µs min=4.78µs  med=11.73µs max=122.79ms p(90)=17.42µs p(95)=19.75µs  p(99.9)=662.13µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=50.31ms min=18.14ms med=42.78ms max=313.52ms p(90)=75.27ms p(95)=90.82ms  p(99.9)=136.67ms
     http_reqs......................: 118546  971.507553/s
     iteration_duration.............: avg=50.65ms min=27.42ms med=43.08ms max=334.84ms p(90)=75.6ms  p(95)=91.25ms  p(99.9)=138.59ms
     iterations.....................: 118446  970.688033/s
     success_rate...................: 100.00% ✓ 118446     ✗ 0     
     vus............................: 42      min=0        max=50  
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

     checks.........................: 100.00% ✓ 203889     ✗ 0    
     data_received..................: 6.0 GB  49 MB/s
     data_sent......................: 82 MB   669 kB/s
     http_req_blocked...............: avg=4.12µs  min=982ns   med=2.59µs  max=3.88ms   p(90)=4.06µs   p(95)=4.62µs   p(99.9)=42.21µs 
     http_req_connecting............: avg=1.29µs  min=0s      med=0s      max=3.84ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.95ms min=19.13ms med=87.16ms max=317.6ms  p(90)=105ms    p(95)=110.51ms p(99.9)=137.95ms
       { expected_response:true }...: avg=87.95ms min=19.13ms med=87.16ms max=317.6ms  p(90)=105ms    p(95)=110.51ms p(99.9)=137.95ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 68063
     http_req_receiving.............: avg=78.91µs min=26.34µs med=67.86µs max=139.33ms p(90)=101.71µs p(95)=114.85µs p(99.9)=638.28µs
     http_req_sending...............: avg=19.79µs min=4.9µs   med=13.16µs max=67.53ms  p(90)=19.26µs  p(95)=21.3µs   p(99.9)=530.15µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.85ms min=19.01ms med=87.06ms max=312.51ms p(90)=104.92ms p(95)=110.41ms p(99.9)=137.53ms
     http_reqs......................: 68063   557.119601/s
     iteration_duration.............: avg=88.29ms min=41.85ms med=87.41ms max=327.62ms p(90)=105.24ms p(95)=110.74ms p(99.9)=140.23ms
     iterations.....................: 67963   556.301066/s
     success_rate...................: 100.00% ✓ 67963      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.854a45ad)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 200676     ✗ 0    
     data_received..................: 5.9 GB  48 MB/s
     data_sent......................: 81 MB   658 kB/s
     http_req_blocked...............: avg=4.44µs  min=1.02µs  med=2.76µs  max=3.86ms   p(90)=4.17µs   p(95)=4.72µs   p(99.9)=41.1µs  
     http_req_connecting............: avg=1.48µs  min=0s      med=0s      max=3.82ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=89.35ms min=19.34ms med=88.32ms max=319.28ms p(90)=108.5ms  p(95)=114.64ms p(99.9)=144.56ms
       { expected_response:true }...: avg=89.35ms min=19.34ms med=88.32ms max=319.28ms p(90)=108.5ms  p(95)=114.64ms p(99.9)=144.56ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 66992
     http_req_receiving.............: avg=76.54µs min=26.36µs med=69.24µs max=154.98ms p(90)=102.16µs p(95)=114.32µs p(99.9)=501.77µs
     http_req_sending...............: avg=21.07µs min=4.74µs  med=13.54µs max=128.75ms p(90)=19.2µs   p(95)=21.26µs  p(99.9)=549.9µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=89.25ms min=19.21ms med=88.22ms max=319.12ms p(90)=108.42ms p(95)=114.56ms p(99.9)=144.02ms
     http_reqs......................: 66992   548.125145/s
     iteration_duration.............: avg=89.7ms  min=37.16ms med=88.58ms max=346.08ms p(90)=108.75ms p(95)=114.89ms p(99.9)=145.96ms
     iterations.....................: 66892   547.306951/s
     success_rate...................: 100.00% ✓ 66892      ✗ 0    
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

     checks.........................: 100.00% ✓ 133716     ✗ 0    
     data_received..................: 3.9 GB  32 MB/s
     data_sent......................: 54 MB   440 kB/s
     http_req_blocked...............: avg=5.31µs   min=1.08µs  med=2.86µs   max=4.1ms    p(90)=4.36µs   p(95)=4.9µs    p(99.9)=1ms     
     http_req_connecting............: avg=2.24µs   min=0s      med=0s       max=4.06ms   p(90)=0s       p(95)=0s       p(99.9)=982.47µs
     http_req_duration..............: avg=134.14ms min=17.5ms  med=130.75ms max=357.49ms p(90)=151.47ms p(95)=164.21ms p(99.9)=325.61ms
       { expected_response:true }...: avg=134.14ms min=17.5ms  med=130.75ms max=357.49ms p(90)=151.47ms p(95)=164.21ms p(99.9)=325.61ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 44672
     http_req_receiving.............: avg=86.09µs  min=28.95µs med=76.39µs  max=56.46ms  p(90)=111.52µs p(95)=125.36µs p(99.9)=674.39µs
     http_req_sending...............: avg=23.47µs  min=5.37µs  med=14.39µs  max=107.43ms p(90)=19.82µs  p(95)=21.8µs   p(99.9)=507.8µs 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=134.03ms min=17.32ms med=130.64ms max=357.42ms p(90)=151.36ms p(95)=164.08ms p(99.9)=325.54ms
     http_reqs......................: 44672   366.021277/s
     iteration_duration.............: avg=134.66ms min=28.66ms med=131.02ms max=357.66ms p(90)=151.73ms p(95)=164.51ms p(99.9)=327.05ms
     iterations.....................: 44572   365.201924/s
     success_rate...................: 100.00% ✓ 44572      ✗ 0    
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

     checks.........................: 100.00% ✓ 101124     ✗ 0    
     data_received..................: 3.0 GB  24 MB/s
     data_sent......................: 41 MB   331 kB/s
     http_req_blocked...............: avg=6.42µs   min=1.1µs   med=3.13µs   max=3.97ms   p(90)=4.48µs   p(95)=5.02µs   p(99.9)=1.66ms  
     http_req_connecting............: avg=3.07µs   min=0s      med=0s       max=3.94ms   p(90)=0s       p(95)=0s       p(99.9)=1.63ms  
     http_req_duration..............: avg=177.34ms min=22.83ms med=178.01ms max=381.76ms p(90)=188.88ms p(95)=193.2ms  p(99.9)=268.7ms 
       { expected_response:true }...: avg=177.34ms min=22.83ms med=178.01ms max=381.76ms p(90)=188.88ms p(95)=193.2ms  p(99.9)=268.7ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 33808
     http_req_receiving.............: avg=89.42µs  min=29.37µs med=83.52µs  max=108.55ms p(90)=112.94µs p(95)=124.33µs p(99.9)=453.66µs
     http_req_sending...............: avg=33.17µs  min=5.31µs  med=16.4µs   max=134.8ms  p(90)=20.73µs  p(95)=22.48µs  p(99.9)=451.59µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=177.21ms min=22.7ms  med=177.9ms  max=381.44ms p(90)=188.77ms p(95)=193.09ms p(99.9)=268.15ms
     http_reqs......................: 33808   275.8856/s
     iteration_duration.............: avg=178.08ms min=38.93ms med=178.43ms max=396.72ms p(90)=189.16ms p(95)=193.48ms p(99.9)=269.95ms
     iterations.....................: 33708   275.069563/s
     success_rate...................: 100.00% ✓ 33708      ✗ 0    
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

