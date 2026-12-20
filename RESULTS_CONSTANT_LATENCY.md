## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-aot-11 | 16.8.3 | 3,958 | 3,960 | 3,952 | 0.1% | 86 MB | 22.2 KB |  |
| nitro-router | 16.8.3 | 3,949 | 3,960 | 3,929 | 0.3% | 120 MB | 31.1 KB |  |
| fusion-net-11 | 16.8.3 | 3,931 | 3,947 | 3,925 | 0.3% | 340 MB | 88.4 KB |  |
| nitro-router-fed | 16.8.3 | 3,915 | 3,928 | 3,907 | 0.2% | 118 MB | 30.7 KB |  |
| fusion-fed-net-11 | 16.8.3 | 3,902 | 3,906 | 3,885 | 0.2% | 347 MB | 91.1 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,891 | 3,914 | 3,876 | 0.4% | 2,305 MB | 606.6 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 3,889 | 3,915 | 3,842 | 0.7% | 86 MB | 22.8 KB |  |
| hive-router-nightly | v0.6.2-nightly.71ceeead | 3,657 | 3,663 | 3,652 | 0.1% | 81 MB | 22.7 KB |  |
| hive-router | v0.3.27 | 3,635 | 3,645 | 3,623 | 0.2% | 81 MB | 22.7 KB |  |
| caliban | 3.2.1 | 1,623 | 1,628 | 1,619 | 0.2% | 6,251 MB | 3,944.1 KB |  |
| grafbase | 0.53.5 | 1,600 | 1,610 | 1,594 | 0.4% | 100 MB | 64.2 KB |  |
| cosmo | 0.382.0 | 1,406 | 1,409 | 1,401 | 0.2% | 159 MB | 115.7 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 964 | 966 | 962 | 0.2% | 2,373 MB | 2,520.3 KB |  |
| apollo-router | v2.19.2 | 557 | 558 | 551 | 0.5% | 184 MB | 338.9 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.79fe2dd6 | 503 | 503 | 502 | 0.1% | 180 MB | 365.6 KB |  |
| hive-gateway | 3.1.0 | 359 | 361 | 358 | 0.3% | 3,175 MB | 9,057.6 KB |  |
| apollo-gateway | 2.14.5 | 269 | 270 | 268 | 0.4% | 2,097 MB | 7,983.9 KB |  |


### Details

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1435857     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 575 MB  4.8 MB/s
     http_req_blocked...............: avg=2.38µs  min=762ns   med=1.84µs  max=3.69ms   p(90)=2.95µs  p(95)=3.59µs   p(99.9)=24.77µs
     http_req_connecting............: avg=205ns   min=0s      med=0s      max=3.65ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.33ms min=7.91ms  med=11.84ms max=304.67ms p(90)=15.16ms p(95)=16.49ms  p(99.9)=24.04ms
       { expected_response:true }...: avg=12.33ms min=7.91ms  med=11.84ms max=304.67ms p(90)=15.16ms p(95)=16.49ms  p(99.9)=24.04ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 478719
     http_req_receiving.............: avg=69.83µs min=25.37µs med=43.77µs max=52.59ms  p(90)=89.64µs p(95)=178.33µs p(99.9)=2.04ms 
     http_req_sending...............: avg=32.03µs min=4.31µs  med=7.95µs  max=46.17ms  p(90)=16.14µs p(95)=94.36µs  p(99.9)=1.96ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.23ms min=7.83ms  med=11.75ms max=304.38ms p(90)=15.03ms p(95)=16.34ms  p(99.9)=23.76ms
     http_reqs......................: 478719  3958.802732/s
     iteration_duration.............: avg=12.52ms min=8.07ms  med=12.03ms max=323.13ms p(90)=15.35ms p(95)=16.69ms  p(99.9)=24.28ms
     iterations.....................: 478619  3957.975774/s
     success_rate...................: 100.00% ✓ 478619      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1432599     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 574 MB  4.7 MB/s
     http_req_blocked...............: avg=2.36µs  min=802ns   med=1.86µs  max=3.44ms   p(90)=3.02µs  p(95)=3.72µs   p(99.9)=25.23µs
     http_req_connecting............: avg=176ns   min=0s      med=0s      max=3.39ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.36ms min=7.91ms  med=11.9ms  max=304.76ms p(90)=15.1ms  p(95)=16.39ms  p(99.9)=24.12ms
       { expected_response:true }...: avg=12.36ms min=7.91ms  med=11.9ms  max=304.76ms p(90)=15.1ms  p(95)=16.39ms  p(99.9)=24.12ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 477633
     http_req_receiving.............: avg=67.33µs min=23.18µs med=41.89µs max=94.08ms  p(90)=86.86µs p(95)=176.79µs p(99.9)=1.9ms  
     http_req_sending...............: avg=31.19µs min=4.22µs  med=7.79µs  max=121.61ms p(90)=15.64µs p(95)=93.37µs  p(99.9)=1.84ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.26ms min=7.86ms  med=11.81ms max=304.23ms p(90)=14.98ms p(95)=16.25ms  p(99.9)=23.8ms 
     http_reqs......................: 477633  3949.704696/s
     iteration_duration.............: avg=12.55ms min=8.07ms  med=12.09ms max=316.24ms p(90)=15.29ms p(95)=16.58ms  p(99.9)=24.32ms
     iterations.....................: 477533  3948.877763/s
     success_rate...................: 100.00% ✓ 477533      ✗ 0     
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

     checks.........................: 100.00% ✓ 1425951     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 571 MB  4.7 MB/s
     http_req_blocked...............: avg=2.66µs  min=871ns   med=2.21µs  max=3.24ms   p(90)=3.42µs  p(95)=4.07µs   p(99.9)=28.02µs
     http_req_connecting............: avg=121ns   min=0s      med=0s      max=3.19ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.42ms min=7.83ms  med=11.91ms max=268.28ms p(90)=15.35ms p(95)=16.74ms  p(99.9)=24.21ms
       { expected_response:true }...: avg=12.42ms min=7.83ms  med=11.91ms max=268.28ms p(90)=15.35ms p(95)=16.74ms  p(99.9)=24.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 475417
     http_req_receiving.............: avg=72.53µs min=23.93µs med=45.33µs max=81.32ms  p(90)=91.26µs p(95)=184.24µs p(99.9)=2.09ms 
     http_req_sending...............: avg=33.97µs min=4.19µs  med=8.39µs  max=98.39ms  p(90)=15.76µs p(95)=98.61µs  p(99.9)=2.15ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.31ms min=7.78ms  med=11.81ms max=268.16ms p(90)=15.21ms p(95)=16.59ms  p(99.9)=23.88ms
     http_reqs......................: 475417  3931.263118/s
     iteration_duration.............: avg=12.61ms min=7.97ms  med=12.1ms  max=289.53ms p(90)=15.54ms p(95)=16.94ms  p(99.9)=24.42ms
     iterations.....................: 475317  3930.43621/s
     success_rate...................: 100.00% ✓ 475317      ✗ 0     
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

     checks.........................: 100.00% ✓ 1420305     ✗ 0     
     data_received..................: 41 GB   343 MB/s
     data_sent......................: 569 MB  4.7 MB/s
     http_req_blocked...............: avg=2.79µs  min=841ns  med=2.19µs  max=7.25ms   p(90)=3.54µs  p(95)=4.31µs   p(99.9)=32.16µs
     http_req_connecting............: avg=210ns   min=0s     med=0s      max=4.23ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.46ms min=7.91ms med=11.94ms max=276.06ms p(90)=15.38ms p(95)=16.83ms  p(99.9)=24.41ms
       { expected_response:true }...: avg=12.46ms min=7.91ms med=11.94ms max=276.06ms p(90)=15.38ms p(95)=16.83ms  p(99.9)=24.41ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473535
     http_req_receiving.............: avg=78.25µs min=23.5µs med=43.65µs max=230.18ms p(90)=94.46µs p(95)=189.76µs p(99.9)=2.21ms 
     http_req_sending...............: avg=33.8µs  min=4.24µs med=8.2µs   max=121.62ms p(90)=17.19µs p(95)=101.49µs p(99.9)=2.12ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.35ms min=7.87ms med=11.84ms max=249.47ms p(90)=15.24ms p(95)=16.66ms  p(99.9)=24.21ms
     http_reqs......................: 473535  3915.914844/s
     iteration_duration.............: avg=12.66ms min=8.04ms med=12.13ms max=299.67ms p(90)=15.58ms p(95)=17.03ms  p(99.9)=24.64ms
     iterations.....................: 473435  3915.087891/s
     success_rate...................: 100.00% ✓ 473435      ✗ 0     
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

     checks.........................: 100.00% ✓ 1415466     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=2.28µs  min=761ns   med=1.83µs  max=2.59ms   p(90)=3µs     p(95)=3.71µs   p(99.9)=23.71µs
     http_req_connecting............: avg=105ns   min=0s      med=0s      max=2.56ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.51ms min=7.8ms   med=12.04ms max=267.6ms  p(90)=15.38ms p(95)=16.68ms  p(99.9)=24.28ms
       { expected_response:true }...: avg=12.51ms min=7.8ms   med=12.04ms max=267.6ms  p(90)=15.38ms p(95)=16.68ms  p(99.9)=24.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471922
     http_req_receiving.............: avg=69.14µs min=23.63µs med=42.31µs max=63.82ms  p(90)=89.51µs p(95)=178.09µs p(99.9)=2.13ms 
     http_req_sending...............: avg=32.27µs min=4.11µs  med=7.73µs  max=94.34ms  p(90)=16µs    p(95)=94.28µs  p(99.9)=2.05ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.41ms min=7.77ms  med=11.94ms max=267.32ms p(90)=15.25ms p(95)=16.53ms  p(99.9)=23.99ms
     http_reqs......................: 471922  3902.420146/s
     iteration_duration.............: avg=12.7ms  min=7.97ms  med=12.23ms max=277.71ms p(90)=15.57ms p(95)=16.87ms  p(99.9)=24.51ms
     iterations.....................: 471822  3901.593225/s
     success_rate...................: 100.00% ✓ 471822      ✗ 0     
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

     checks.........................: 100.00% ✓ 1411560     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 566 MB  4.7 MB/s
     http_req_blocked...............: avg=2.44µs  min=831ns   med=1.93µs  max=3.56ms   p(90)=3.03µs  p(95)=3.67µs   p(99.9)=27.69µs
     http_req_connecting............: avg=189ns   min=0s      med=0s      max=3.52ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.55ms min=7.98ms  med=12.08ms max=278.9ms  p(90)=15.29ms p(95)=16.61ms  p(99.9)=24.16ms
       { expected_response:true }...: avg=12.55ms min=7.98ms  med=12.08ms max=278.9ms  p(90)=15.29ms p(95)=16.61ms  p(99.9)=24.16ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 470620
     http_req_receiving.............: avg=69.29µs min=23.67µs med=43.3µs  max=60.31ms  p(90)=88.34µs p(95)=181.53µs p(99.9)=1.97ms 
     http_req_sending...............: avg=32.76µs min=4.33µs  med=8.15µs  max=211.88ms p(90)=15.18µs p(95)=96.77µs  p(99.9)=1.83ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.45ms min=7.91ms  med=11.99ms max=278.26ms p(90)=15.15ms p(95)=16.46ms  p(99.9)=23.88ms
     http_reqs......................: 470620  3891.467051/s
     iteration_duration.............: avg=12.74ms min=8.18ms  med=12.27ms max=289.48ms p(90)=15.48ms p(95)=16.81ms  p(99.9)=24.38ms
     iterations.....................: 470520  3890.64017/s
     success_rate...................: 100.00% ✓ 470520      ✗ 0     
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

     checks.........................: 100.00% ✓ 1410885     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 565 MB  4.7 MB/s
     http_req_blocked...............: avg=2.73µs  min=891ns   med=2.18µs  max=3.55ms   p(90)=3.44µs  p(95)=4.15µs   p(99.9)=28.2µs 
     http_req_connecting............: avg=187ns   min=0s      med=0s      max=3.51ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.55ms min=7.74ms  med=12.01ms max=291.06ms p(90)=15.57ms p(95)=17.02ms  p(99.9)=24.72ms
       { expected_response:true }...: avg=12.55ms min=7.74ms  med=12.01ms max=291.06ms p(90)=15.57ms p(95)=17.02ms  p(99.9)=24.72ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 470395
     http_req_receiving.............: avg=75.89µs min=24.45µs med=46.79µs max=166.78ms p(90)=95.33µs p(95)=192.41µs p(99.9)=2.17ms 
     http_req_sending...............: avg=34.45µs min=4.46µs  med=8.37µs  max=186.61ms p(90)=16.16µs p(95)=100.69µs p(99.9)=2.04ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.44ms min=7.69ms  med=11.91ms max=290.44ms p(90)=15.43ms p(95)=16.85ms  p(99.9)=24.49ms
     http_reqs......................: 470395  3889.832053/s
     iteration_duration.............: avg=12.74ms min=7.85ms  med=12.2ms  max=308.2ms  p(90)=15.76ms p(95)=17.22ms  p(99.9)=24.94ms
     iterations.....................: 470295  3889.005125/s
     success_rate...................: 100.00% ✓ 470295      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.2-nightly.71ceeead)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1326777     ✗ 0     
     data_received..................: 39 GB   320 MB/s
     data_sent......................: 532 MB  4.4 MB/s
     http_req_blocked...............: avg=2.46µs  min=811ns   med=1.9µs   max=3.67ms   p(90)=3.15µs  p(95)=3.85µs   p(99.9)=25.56µs
     http_req_connecting............: avg=214ns   min=0s      med=0s      max=3.64ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.36ms min=8.18ms  med=12.95ms max=284.24ms p(90)=16.27ms p(95)=17.46ms  p(99.9)=24.65ms
       { expected_response:true }...: avg=13.36ms min=8.18ms  med=12.95ms max=284.24ms p(90)=16.27ms p(95)=17.46ms  p(99.9)=24.65ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 442359
     http_req_receiving.............: avg=67.64µs min=23.98µs med=42.81µs max=60.36ms  p(90)=90.71µs p(95)=176.52µs p(99.9)=1.71ms 
     http_req_sending...............: avg=32.85µs min=4.37µs  med=8.19µs  max=213.5ms  p(90)=16.78µs p(95)=96.94µs  p(99.9)=1.7ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.26ms min=8.12ms  med=12.86ms max=283.87ms p(90)=16.15ms p(95)=17.34ms  p(99.9)=24.42ms
     http_reqs......................: 442359  3657.329883/s
     iteration_duration.............: avg=13.55ms min=8.31ms  med=13.14ms max=299.28ms p(90)=16.46ms p(95)=17.66ms  p(99.9)=24.86ms
     iterations.....................: 442259  3656.503104/s
     success_rate...................: 100.00% ✓ 442259      ✗ 0     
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

     checks.........................: 100.00% ✓ 1318683     ✗ 0     
     data_received..................: 39 GB   318 MB/s
     data_sent......................: 528 MB  4.4 MB/s
     http_req_blocked...............: avg=2.47µs  min=782ns   med=1.92µs  max=4.91ms   p(90)=3.13µs  p(95)=3.8µs    p(99.9)=26.95µs
     http_req_connecting............: avg=204ns   min=0s      med=0s      max=3.63ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.45ms min=8.21ms  med=13.04ms max=277.65ms p(90)=16.39ms p(95)=17.61ms  p(99.9)=24.47ms
       { expected_response:true }...: avg=13.45ms min=8.21ms  med=13.04ms max=277.65ms p(90)=16.39ms p(95)=17.61ms  p(99.9)=24.47ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 439661
     http_req_receiving.............: avg=67.32µs min=22.99µs med=42.79µs max=205.61ms p(90)=88.77µs p(95)=169.97µs p(99.9)=1.57ms 
     http_req_sending...............: avg=31.18µs min=4.35µs  med=8.11µs  max=124.35ms p(90)=15.83µs p(95)=94.59µs  p(99.9)=1.7ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.35ms min=8.16ms  med=12.94ms max=261.32ms p(90)=16.28ms p(95)=17.49ms  p(99.9)=24.24ms
     http_reqs......................: 439661  3635.144893/s
     iteration_duration.............: avg=13.64ms min=8.34ms  med=13.22ms max=286.56ms p(90)=16.58ms p(95)=17.8ms   p(99.9)=24.69ms
     iterations.....................: 439561  3634.318087/s
     success_rate...................: 100.00% ✓ 439561      ✗ 0     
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

     checks.........................: 100.00% ✓ 593304      ✗ 0     
     data_received..................: 17 GB   142 MB/s
     data_sent......................: 238 MB  2.0 MB/s
     http_req_blocked...............: avg=3.66µs  min=1.09µs  med=2.88µs  max=3.98ms   p(90)=4.5µs    p(95)=5.25µs   p(99.9)=37.35µs 
     http_req_connecting............: avg=470ns   min=0s      med=0s      max=3.95ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=30.1ms  min=17.6ms  med=29.64ms max=280.11ms p(90)=34.8ms   p(95)=36.74ms  p(99.9)=50.41ms 
       { expected_response:true }...: avg=30.1ms  min=17.6ms  med=29.64ms max=280.11ms p(90)=34.8ms   p(95)=36.74ms  p(99.9)=50.41ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 197868
     http_req_receiving.............: avg=75.78µs min=27.22µs med=60.58µs max=84.82ms  p(90)=101.03µs p(95)=123.09µs p(99.9)=1.02ms  
     http_req_sending...............: avg=25.63µs min=4.93µs  med=11.69µs max=140.27ms p(90)=17.93µs  p(95)=22.55µs  p(99.9)=840.36µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=30ms    min=17.49ms med=29.54ms max=279.46ms p(90)=34.7ms   p(95)=36.64ms  p(99.9)=50.16ms 
     http_reqs......................: 197868  1623.028106/s
     iteration_duration.............: avg=30.33ms min=19.7ms  med=29.84ms max=316.33ms p(90)=35.02ms  p(95)=36.95ms  p(99.9)=50.7ms  
     iterations.....................: 197768  1622.207848/s
     success_rate...................: 100.00% ✓ 197768      ✗ 0     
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

     checks.........................: 100.00% ✓ 585066      ✗ 0     
     data_received..................: 17 GB   140 MB/s
     data_sent......................: 234 MB  1.9 MB/s
     http_req_blocked...............: avg=3.24µs  min=822ns   med=2.22µs  max=5.69ms   p(90)=4.49µs   p(95)=5.44µs   p(99.9)=35.52µs
     http_req_connecting............: avg=476ns   min=0s      med=0s      max=3.83ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.51ms min=17.48ms med=30.15ms max=298.66ms p(90)=35.34ms  p(95)=36.88ms  p(99.9)=44.74ms
       { expected_response:true }...: avg=30.51ms min=17.48ms med=30.15ms max=298.66ms p(90)=35.34ms  p(95)=36.88ms  p(99.9)=44.74ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 195122
     http_req_receiving.............: avg=77.26µs min=25.46µs med=53.86µs max=159.89ms p(90)=113.89µs p(95)=152.27µs p(99.9)=1.41ms 
     http_req_sending...............: avg=28.11µs min=4.53µs  med=9.46µs  max=174.8ms  p(90)=21.73µs  p(95)=32.69µs  p(99.9)=1.09ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.4ms  min=17.36ms med=30.04ms max=298.42ms p(90)=35.24ms  p(95)=36.76ms  p(99.9)=44.54ms
     http_reqs......................: 195122  1600.780821/s
     iteration_duration.............: avg=30.75ms min=19.45ms med=30.38ms max=308.31ms p(90)=35.55ms  p(95)=37.08ms  p(99.9)=44.96ms
     iterations.....................: 195022  1599.960421/s
     success_rate...................: 100.00% ✓ 195022      ✗ 0     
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

     checks.........................: 100.00% ✓ 514233      ✗ 0     
     data_received..................: 15 GB   123 MB/s
     data_sent......................: 206 MB  1.7 MB/s
     http_req_blocked...............: avg=2.88µs  min=892ns   med=2.03µs  max=4.15ms   p(90)=3.38µs  p(95)=4.05µs   p(99.9)=29.8µs  
     http_req_connecting............: avg=531ns   min=0s      med=0s      max=4.09ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=34.79ms min=17.78ms med=34.13ms max=292.94ms p(90)=42.02ms p(95)=44.55ms  p(99.9)=56.59ms 
       { expected_response:true }...: avg=34.79ms min=17.78ms med=34.13ms max=292.94ms p(90)=42.02ms p(95)=44.55ms  p(99.9)=56.59ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 171511
     http_req_receiving.............: avg=67.98µs min=26.42µs med=57.27µs max=9.07ms   p(90)=93.47µs p(95)=111.07µs p(99.9)=668.24µs
     http_req_sending...............: avg=21.45µs min=4.45µs  med=9.5µs   max=168.36ms p(90)=15.6µs  p(95)=19.38µs  p(99.9)=721.04µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=34.7ms  min=17.67ms med=34.05ms max=292.4ms  p(90)=41.94ms p(95)=44.46ms  p(99.9)=56.41ms 
     http_reqs......................: 171511  1406.536264/s
     iteration_duration.............: avg=34.99ms min=20.01ms med=34.32ms max=306.31ms p(90)=42.21ms p(95)=44.73ms  p(99.9)=56.91ms 
     iterations.....................: 171411  1405.716179/s
     success_rate...................: 100.00% ✓ 171411      ✗ 0     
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

     checks.........................: 100.00% ✓ 352752     ✗ 0     
     data_received..................: 10 GB   84 MB/s
     data_sent......................: 141 MB  1.2 MB/s
     http_req_blocked...............: avg=3.61µs  min=992ns   med=2.51µs  max=4.12ms   p(90)=4.01µs  p(95)=4.62µs   p(99.9)=32.74µs 
     http_req_connecting............: avg=832ns   min=0s      med=0s      max=4.08ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=50.78ms min=18.83ms med=44.1ms  max=318.57ms p(90)=76.09ms p(95)=93.18ms  p(99.9)=142.78ms
       { expected_response:true }...: avg=50.78ms min=18.83ms med=44.1ms  max=318.57ms p(90)=76.09ms p(95)=93.18ms  p(99.9)=142.78ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 117684
     http_req_receiving.............: avg=71.4µs  min=26.89µs med=61.1µs  max=110.5ms  p(90)=93.82µs p(95)=106.88µs p(99.9)=665.52µs
     http_req_sending...............: avg=18.17µs min=4.77µs  med=11.42µs max=77.39ms  p(90)=17.26µs p(95)=19.53µs  p(99.9)=650.8µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=50.69ms min=18.7ms  med=44.01ms max=318.32ms p(90)=76ms    p(95)=93.07ms  p(99.9)=142.02ms
     http_reqs......................: 117684  964.497616/s
     iteration_duration.............: avg=51.02ms min=24.38ms med=44.31ms max=330.47ms p(90)=76.32ms p(95)=93.42ms  p(99.9)=143.48ms
     iterations.....................: 117584  963.67805/s
     success_rate...................: 100.00% ✓ 117584     ✗ 0     
     vus............................: 47      min=0        max=50  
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

     checks.........................: 100.00% ✓ 203916     ✗ 0    
     data_received..................: 6.0 GB  49 MB/s
     data_sent......................: 82 MB   669 kB/s
     http_req_blocked...............: avg=4.33µs  min=952ns   med=2.79µs  max=3.62ms   p(90)=4.38µs   p(95)=4.98µs   p(99.9)=47.3µs  
     http_req_connecting............: avg=1.29µs  min=0s      med=0s      max=3.58ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.95ms min=19.14ms med=87.17ms max=315.29ms p(90)=104.92ms p(95)=110.6ms  p(99.9)=139.07ms
       { expected_response:true }...: avg=87.95ms min=19.14ms med=87.17ms max=315.29ms p(90)=104.92ms p(95)=110.6ms  p(99.9)=139.07ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 68072
     http_req_receiving.............: avg=74.41µs min=28.25µs med=67.92µs max=30.91ms  p(90)=102.54µs p(95)=115.56µs p(99.9)=563.82µs
     http_req_sending...............: avg=21.18µs min=4.87µs  med=13.02µs max=82.39ms  p(90)=19.29µs  p(95)=21.45µs  p(99.9)=550.93µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.85ms min=19.05ms med=87.08ms max=314.73ms p(90)=104.82ms p(95)=110.5ms  p(99.9)=138.33ms
     http_reqs......................: 68072   557.093646/s
     iteration_duration.............: avg=88.29ms min=28.67ms med=87.42ms max=326.06ms p(90)=105.16ms p(95)=110.85ms p(99.9)=140.24ms
     iterations.....................: 67972   556.275257/s
     success_rate...................: 100.00% ✓ 67972      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.79fe2dd6)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 184257     ✗ 0    
     data_received..................: 5.4 GB  44 MB/s
     data_sent......................: 74 MB   604 kB/s
     http_req_blocked...............: avg=6.59µs  min=1.06µs  med=2.34µs  max=9.38ms   p(90)=3.8µs    p(95)=4.35µs   p(99.9)=48.66µs 
     http_req_connecting............: avg=3.81µs  min=0s      med=0s      max=9.33ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=97.36ms min=19.41ms med=96.41ms max=331.48ms p(90)=118.57ms p(95)=125.29ms p(99.9)=159.66ms
       { expected_response:true }...: avg=97.36ms min=19.41ms med=96.41ms max=331.48ms p(90)=118.57ms p(95)=125.29ms p(99.9)=159.66ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61519
     http_req_receiving.............: avg=74.42µs min=27.84µs med=63.52µs max=128.46ms p(90)=96.61µs  p(95)=109.47µs p(99.9)=502.65µs
     http_req_sending...............: avg=21.95µs min=4.9µs   med=11.76µs max=148.67ms p(90)=17.85µs  p(95)=19.83µs  p(99.9)=561.13µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=97.26ms min=19.26ms med=96.32ms max=320.29ms p(90)=118.49ms p(95)=125.19ms p(99.9)=158.48ms
     http_reqs......................: 61519   503.25898/s
     iteration_duration.............: avg=97.71ms min=33.43ms med=96.66ms max=341.88ms p(90)=118.81ms p(95)=125.52ms p(99.9)=160.75ms
     iterations.....................: 61419   502.440925/s
     success_rate...................: 100.00% ✓ 61419      ✗ 0    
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

     checks.........................: 100.00% ✓ 131292     ✗ 0    
     data_received..................: 3.8 GB  32 MB/s
     data_sent......................: 53 MB   431 kB/s
     http_req_blocked...............: avg=4.03µs   min=1.06µs  med=2.8µs    max=2.98ms   p(90)=4.2µs    p(95)=4.82µs   p(99.9)=199.95µs
     http_req_connecting............: avg=926ns    min=0s      med=0s       max=1.85ms   p(90)=0s       p(95)=0s       p(99.9)=165.97µs
     http_req_duration..............: avg=136.66ms min=17.41ms med=141.78ms max=349.27ms p(90)=163.38ms p(95)=176.5ms  p(99.9)=323.24ms
       { expected_response:true }...: avg=136.66ms min=17.41ms med=141.78ms max=349.27ms p(90)=163.38ms p(95)=176.5ms  p(99.9)=323.24ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 43864
     http_req_receiving.............: avg=77.99µs  min=31.38µs med=69.77µs  max=16.91ms  p(90)=103.3µs  p(95)=116.01µs p(99.9)=644.34µs
     http_req_sending...............: avg=19.94µs  min=5.15µs  med=13.41µs  max=21.4ms   p(90)=18.99µs  p(95)=21.02µs  p(99.9)=464.44µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=136.56ms min=17.29ms med=141.67ms max=349.14ms p(90)=163.29ms p(95)=176.4ms  p(99.9)=323.12ms
     http_reqs......................: 43864   359.294994/s
     iteration_duration.............: avg=137.16ms min=41.73ms med=142.04ms max=349.51ms p(90)=163.64ms p(95)=176.8ms  p(99.9)=323.96ms
     iterations.....................: 43764   358.475883/s
     success_rate...................: 100.00% ✓ 43764      ✗ 0    
     vus............................: 42      min=0        max=50 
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

     checks.........................: 100.00% ✓ 98781      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   324 kB/s
     http_req_blocked...............: avg=6.25µs   min=1.15µs  med=2.95µs   max=4.29ms   p(90)=4.21µs   p(95)=4.73µs   p(99.9)=1.65ms  
     http_req_connecting............: avg=3.12µs   min=0s      med=0s       max=4.25ms   p(90)=0s       p(95)=0s       p(99.9)=1.62ms  
     http_req_duration..............: avg=181.58ms min=22.33ms med=186.18ms max=384.73ms p(90)=195.04ms p(95)=199.34ms p(99.9)=267.98ms
       { expected_response:true }...: avg=181.58ms min=22.33ms med=186.18ms max=384.73ms p(90)=195.04ms p(95)=199.34ms p(99.9)=267.98ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33027
     http_req_receiving.............: avg=89.51µs  min=31.63µs med=82.21µs  max=83.12ms  p(90)=112.65µs p(95)=123.76µs p(99.9)=435.07µs
     http_req_sending...............: avg=23.79µs  min=5.07µs  med=16.07µs  max=79.65ms  p(90)=20.1µs   p(95)=21.77µs  p(99.9)=449.14µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=181.47ms min=22.19ms med=186.08ms max=384.03ms p(90)=194.93ms p(95)=199.26ms p(99.9)=267.87ms
     http_reqs......................: 33027   269.457826/s
     iteration_duration.............: avg=182.34ms min=33.5ms  med=186.44ms max=394.11ms p(90)=195.31ms p(95)=199.64ms p(99.9)=269.21ms
     iterations.....................: 32927   268.641955/s
     success_rate...................: 100.00% ✓ 32927      ✗ 0    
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

