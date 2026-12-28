## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.3 | 3,989 | 3,997 | 3,984 | 0.1% | 114 MB | 29.2 KB |  |
| fusion-aot-11 | 16.8.3 | 3,959 | 3,980 | 3,957 | 0.3% | 88 MB | 22.6 KB |  |
| fusion-net-11 | 16.8.3 | 3,959 | 3,974 | 3,950 | 0.3% | 344 MB | 88.9 KB |  |
| fusion-fed-net-11 | 16.8.3 | 3,933 | 3,944 | 3,922 | 0.2% | 346 MB | 90.1 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,932 | 3,945 | 3,918 | 0.3% | 2,299 MB | 598.8 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 3,924 | 3,944 | 3,922 | 0.2% | 86 MB | 22.4 KB |  |
| nitro-router-fed | 16.8.3 | 3,905 | 3,939 | 3,875 | 0.7% | 116 MB | 30.5 KB |  |
| hive-router-nightly | v0.6.2-nightly.790a87bd | 3,676 | 3,687 | 3,674 | 0.1% | 81 MB | 22.5 KB |  |
| caliban | 3.2.1 | 1,644 | 1,648 | 1,642 | 0.1% | 6,047 MB | 3,766.3 KB |  |
| grafbase | 0.53.5 | 1,591 | 1,599 | 1,587 | 0.3% | 100 MB | 64.3 KB |  |
| cosmo | 0.382.0 | 1,454 | 1,455 | 1,452 | 0.1% | 161 MB | 113.1 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,009 | 1,014 | 1,006 | 0.4% | 2,489 MB | 2,525.9 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.f5a9ce3e | 578 | 578 | 577 | 0.1% | 174 MB | 308.8 KB |  |
| apollo-router | v2.19.2 | 560 | 560 | 559 | 0.1% | 185 MB | 338.0 KB |  |
| hive-gateway | 3.3.0 | 392 | 394 | 388 | 0.6% | 3,160 MB | 8,255.6 KB |  |
| apollo-gateway | 2.14.5 | 271 | 272 | 269 | 0.4% | 2,055 MB | 7,766.7 KB |  |
| hive-router | — | — | — | — | — | — | — | benchmark run failed |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1446966     ✗ 0     
     data_received..................: 42 GB   349 MB/s
     data_sent......................: 580 MB  4.8 MB/s
     http_req_blocked...............: avg=2.39µs  min=821ns   med=1.86µs  max=4.33ms   p(90)=2.98µs  p(95)=3.64µs   p(99.9)=22.98µs
     http_req_connecting............: avg=212ns   min=0s      med=0s      max=4.28ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.24ms min=7.96ms  med=11.76ms max=282.15ms p(90)=14.96ms p(95)=16.28ms  p(99.9)=23.61ms
       { expected_response:true }...: avg=12.24ms min=7.96ms  med=11.76ms max=282.15ms p(90)=14.96ms p(95)=16.28ms  p(99.9)=23.61ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 482422
     http_req_receiving.............: avg=69.16µs min=24.18µs med=43.1µs  max=148.28ms p(90)=87.74µs p(95)=178.26µs p(99.9)=2ms    
     http_req_sending...............: avg=32.96µs min=4.35µs  med=7.83µs  max=207.29ms p(90)=15.08µs p(95)=94.18µs  p(99.9)=1.96ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.14ms min=7.89ms  med=11.67ms max=282ms    p(90)=14.83ms p(95)=16.13ms  p(99.9)=23.3ms 
     http_reqs......................: 482422  3989.350532/s
     iteration_duration.............: avg=12.43ms min=8.1ms   med=11.95ms max=302.16ms p(90)=15.15ms p(95)=16.48ms  p(99.9)=23.8ms 
     iterations.....................: 482322  3988.523589/s
     success_rate...................: 100.00% ✓ 482322      ✗ 0     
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

     checks.........................: 100.00% ✓ 1436148     ✗ 0     
     data_received..................: 42 GB   347 MB/s
     data_sent......................: 575 MB  4.8 MB/s
     http_req_blocked...............: avg=2.38µs  min=811ns   med=1.85µs  max=6.64ms   p(90)=2.96µs  p(95)=3.62µs   p(99.9)=24.39µs
     http_req_connecting............: avg=192ns   min=0s      med=0s      max=4.05ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.33ms min=7.91ms  med=11.84ms max=273.18ms p(90)=15.17ms p(95)=16.49ms  p(99.9)=23.63ms
       { expected_response:true }...: avg=12.33ms min=7.91ms  med=11.84ms max=273.18ms p(90)=15.17ms p(95)=16.49ms  p(99.9)=23.63ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 478816
     http_req_receiving.............: avg=67.49µs min=23.62µs med=41.55µs max=51.02ms  p(90)=87.1µs  p(95)=175.14µs p(99.9)=1.99ms 
     http_req_sending...............: avg=32.17µs min=4.4µs   med=7.79µs  max=94.59ms  p(90)=15.55µs p(95)=93.56µs  p(99.9)=1.92ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.23ms min=7.85ms  med=11.75ms max=272.8ms  p(90)=15.04ms p(95)=16.35ms  p(99.9)=23.43ms
     http_reqs......................: 478816  3959.630242/s
     iteration_duration.............: avg=12.52ms min=8.09ms  med=12.03ms max=286.54ms p(90)=15.36ms p(95)=16.69ms  p(99.9)=23.83ms
     iterations.....................: 478716  3958.803279/s
     success_rate...................: 100.00% ✓ 478716      ✗ 0     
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

     checks.........................: 100.00% ✓ 1436166     ✗ 0     
     data_received..................: 42 GB   347 MB/s
     data_sent......................: 575 MB  4.8 MB/s
     http_req_blocked...............: avg=2.27µs  min=792ns   med=1.84µs  max=3.04ms   p(90)=3µs     p(95)=3.69µs  p(99.9)=24.45µs
     http_req_connecting............: avg=81ns    min=0s      med=0s      max=1.82ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=12.33ms min=7.84ms  med=11.83ms max=285.22ms p(90)=15.16ms p(95)=16.48ms p(99.9)=23.96ms
       { expected_response:true }...: avg=12.33ms min=7.84ms  med=11.83ms max=285.22ms p(90)=15.16ms p(95)=16.48ms p(99.9)=23.96ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 478822
     http_req_receiving.............: avg=69.24µs min=23.77µs med=42.3µs  max=191.07ms p(90)=88.33µs p(95)=173.7µs p(99.9)=2.1ms  
     http_req_sending...............: avg=32.34µs min=4.32µs  med=7.86µs  max=112.12ms p(90)=16.19µs p(95)=93.56µs p(99.9)=2.01ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=12.22ms min=7.79ms  med=11.74ms max=284.93ms p(90)=15.03ms p(95)=16.33ms p(99.9)=23.61ms
     http_reqs......................: 478822  3959.645569/s
     iteration_duration.............: avg=12.52ms min=8.01ms  med=12.02ms max=293.96ms p(90)=15.35ms p(95)=16.67ms p(99.9)=24.17ms
     iterations.....................: 478722  3958.818613/s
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
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1426749     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 572 MB  4.7 MB/s
     http_req_blocked...............: avg=2.4µs   min=812ns   med=1.86µs  max=4.17ms   p(90)=3.01µs  p(95)=3.74µs  p(99.9)=23.4µs 
     http_req_connecting............: avg=201ns   min=0s      med=0s      max=4.13ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=12.41ms min=7.98ms  med=11.92ms max=278.16ms p(90)=15.27ms p(95)=16.61ms p(99.9)=24.06ms
       { expected_response:true }...: avg=12.41ms min=7.98ms  med=11.92ms max=278.16ms p(90)=15.27ms p(95)=16.61ms p(99.9)=24.06ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 475683
     http_req_receiving.............: avg=71µs    min=24.26µs med=44.2µs  max=44.43ms  p(90)=92.01µs p(95)=178.6µs p(99.9)=2.16ms 
     http_req_sending...............: avg=33.78µs min=4.41µs  med=7.98µs  max=197.34ms p(90)=16.53µs p(95)=94.56µs p(99.9)=2.11ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=12.3ms  min=7.93ms  med=11.83ms max=277.53ms p(90)=15.14ms p(95)=16.46ms p(99.9)=23.8ms 
     http_reqs......................: 475683  3933.399574/s
     iteration_duration.............: avg=12.6ms  min=8.1ms   med=12.11ms max=298.6ms  p(90)=15.46ms p(95)=16.81ms p(99.9)=24.3ms 
     iterations.....................: 475583  3932.572679/s
     success_rate...................: 100.00% ✓ 475583      ✗ 0     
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

     checks.........................: 100.00% ✓ 1426305     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 572 MB  4.7 MB/s
     http_req_blocked...............: avg=2.46µs  min=772ns   med=1.93µs  max=3.73ms   p(90)=3.08µs  p(95)=3.74µs   p(99.9)=26.17µs
     http_req_connecting............: avg=206ns   min=0s      med=0s      max=3.69ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.42ms min=7.99ms  med=11.94ms max=279.8ms  p(90)=15.12ms p(95)=16.45ms  p(99.9)=23.83ms
       { expected_response:true }...: avg=12.42ms min=7.99ms  med=11.94ms max=279.8ms  p(90)=15.12ms p(95)=16.45ms  p(99.9)=23.83ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 475535
     http_req_receiving.............: avg=70.51µs min=23.77µs med=44.32µs max=123.52ms p(90)=90.45µs p(95)=180.15µs p(99.9)=1.88ms 
     http_req_sending...............: avg=32.56µs min=4.47µs  med=8.29µs  max=120.93ms p(90)=16.17µs p(95)=97.19µs  p(99.9)=1.89ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.31ms min=7.93ms  med=11.85ms max=279.45ms p(90)=14.98ms p(95)=16.3ms   p(99.9)=23.58ms
     http_reqs......................: 475535  3932.168256/s
     iteration_duration.............: avg=12.61ms min=8.13ms  med=12.13ms max=289.15ms p(90)=15.31ms p(95)=16.65ms  p(99.9)=24.04ms
     iterations.....................: 475435  3931.341363/s
     success_rate...................: 100.00% ✓ 475435      ✗ 0     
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

     checks.........................: 100.00% ✓ 1423350     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.71µs  min=841ns   med=2.13µs  max=4.89ms   p(90)=3.46µs  p(95)=4.25µs   p(99.9)=31.21µs
     http_req_connecting............: avg=196ns   min=0s      med=0s      max=4.03ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.44ms min=7.9ms   med=11.92ms max=285.2ms  p(90)=15.38ms p(95)=16.8ms   p(99.9)=24.35ms
       { expected_response:true }...: avg=12.44ms min=7.9ms   med=11.92ms max=285.2ms  p(90)=15.38ms p(95)=16.8ms   p(99.9)=24.35ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474550
     http_req_receiving.............: avg=73.54µs min=24.26µs med=45.03µs max=124.24ms p(90)=94.05µs p(95)=186.54µs p(99.9)=2.19ms 
     http_req_sending...............: avg=34.63µs min=4.21µs  med=8.13µs  max=168.25ms p(90)=16.85µs p(95)=99.4µs   p(99.9)=2.27ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.33ms min=7.85ms  med=11.82ms max=285.1ms  p(90)=15.23ms p(95)=16.64ms  p(99.9)=24.1ms 
     http_reqs......................: 474550  3924.291086/s
     iteration_duration.............: avg=12.63ms min=8.03ms  med=12.11ms max=298.04ms p(90)=15.57ms p(95)=17ms     p(99.9)=24.56ms
     iterations.....................: 474450  3923.464136/s
     success_rate...................: 100.00% ✓ 474450      ✗ 0     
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

     checks.........................: 100.00% ✓ 1416459     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.44µs  min=802ns   med=1.87µs  max=4.06ms   p(90)=3µs     p(95)=3.7µs    p(99.9)=26.91µs
     http_req_connecting............: avg=196ns   min=0s      med=0s      max=4.01ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.5ms  min=7.82ms  med=12.02ms max=268.5ms  p(90)=15.35ms p(95)=16.65ms  p(99.9)=24.27ms
       { expected_response:true }...: avg=12.5ms  min=7.82ms  med=12.02ms max=268.5ms  p(90)=15.35ms p(95)=16.65ms  p(99.9)=24.27ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472253
     http_req_receiving.............: avg=69.98µs min=24.35µs med=42.56µs max=118.69ms p(90)=89.99µs p(95)=174.08µs p(99.9)=2.13ms 
     http_req_sending...............: avg=32.75µs min=4.18µs  med=7.9µs   max=183.27ms p(90)=16.5µs  p(95)=94.73µs  p(99.9)=1.97ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.4ms  min=7.77ms  med=11.93ms max=258.5ms  p(90)=15.22ms p(95)=16.51ms  p(99.9)=24.1ms 
     http_reqs......................: 472253  3905.207251/s
     iteration_duration.............: avg=12.69ms min=8.02ms  med=12.21ms max=295.62ms p(90)=15.54ms p(95)=16.85ms  p(99.9)=24.48ms
     iterations.....................: 472153  3904.38032/s
     success_rate...................: 100.00% ✓ 472153      ✗ 0     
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

     checks.........................: 100.00% ✓ 1333788     ✗ 0     
     data_received..................: 39 GB   322 MB/s
     data_sent......................: 534 MB  4.4 MB/s
     http_req_blocked...............: avg=2.8µs   min=842ns   med=2.23µs  max=3.73ms   p(90)=3.62µs  p(95)=4.39µs   p(99.9)=27.78µs
     http_req_connecting............: avg=204ns   min=0s      med=0s      max=3.57ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.29ms min=8.14ms  med=12.83ms max=276.91ms p(90)=16.29ms p(95)=17.6ms   p(99.9)=25.33ms
       { expected_response:true }...: avg=13.29ms min=8.14ms  med=12.83ms max=276.91ms p(90)=16.29ms p(95)=17.6ms   p(99.9)=25.33ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 444696
     http_req_receiving.............: avg=72.29µs min=24.39µs med=45.68µs max=68.24ms  p(90)=95.57µs p(95)=188.02µs p(99.9)=1.84ms 
     http_req_sending...............: avg=33.28µs min=4.29µs  med=8.26µs  max=174.3ms  p(90)=16.61µs p(95)=101.53µs p(99.9)=1.88ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.19ms min=8.08ms  med=12.73ms max=276.43ms p(90)=16.16ms p(95)=17.46ms  p(99.9)=25.12ms
     http_reqs......................: 444696  3676.832286/s
     iteration_duration.............: avg=13.48ms min=8.28ms  med=13.02ms max=292.02ms p(90)=16.48ms p(95)=17.8ms   p(99.9)=25.52ms
     iterations.....................: 444596  3676.005467/s
     success_rate...................: 100.00% ✓ 444596      ✗ 0     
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

     checks.........................: 100.00% ✓ 601125      ✗ 0     
     data_received..................: 18 GB   144 MB/s
     data_sent......................: 241 MB  2.0 MB/s
     http_req_blocked...............: avg=3.68µs  min=1.02µs  med=2.92µs  max=5.39ms   p(90)=4.62µs  p(95)=5.4µs    p(99.9)=37.65µs 
     http_req_connecting............: avg=425ns   min=0s      med=0s      max=5.34ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=29.71ms min=17.36ms med=29.24ms max=293.3ms  p(90)=34.36ms p(95)=36.25ms  p(99.9)=48.96ms 
       { expected_response:true }...: avg=29.71ms min=17.36ms med=29.24ms max=293.3ms  p(90)=34.36ms p(95)=36.25ms  p(99.9)=48.96ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 200475
     http_req_receiving.............: avg=74.2µs  min=24.71µs med=58.62µs max=135.26ms p(90)=99.31µs p(95)=120.82µs p(99.9)=961.25µs
     http_req_sending...............: avg=24.69µs min=4.74µs  med=11.53µs max=160.37ms p(90)=18.51µs p(95)=23.37µs  p(99.9)=853.02µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=29.61ms min=17.31ms med=29.14ms max=291.86ms p(90)=34.26ms p(95)=36.14ms  p(99.9)=48.81ms 
     http_reqs......................: 200475  1644.259089/s
     iteration_duration.............: avg=29.93ms min=19.93ms med=29.45ms max=311.84ms p(90)=34.57ms p(95)=36.46ms  p(99.9)=49.2ms  
     iterations.....................: 200375  1643.438907/s
     success_rate...................: 100.00% ✓ 200375      ✗ 0     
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

     checks.........................: 100.00% ✓ 581754      ✗ 0     
     data_received..................: 17 GB   139 MB/s
     data_sent......................: 233 MB  1.9 MB/s
     http_req_blocked...............: avg=4.2µs   min=792ns   med=2.2µs   max=8.29ms   p(90)=4.53µs   p(95)=5.46µs   p(99.9)=35.25µs
     http_req_connecting............: avg=1.45µs  min=0s      med=0s      max=8.24ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.69ms min=18.05ms med=30.35ms max=298.7ms  p(90)=35.47ms  p(95)=36.95ms  p(99.9)=44.4ms 
       { expected_response:true }...: avg=30.69ms min=18.05ms med=30.35ms max=298.7ms  p(90)=35.47ms  p(95)=36.95ms  p(99.9)=44.4ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 194018
     http_req_receiving.............: avg=78.11µs min=25.7µs  med=54.64µs max=207.76ms p(90)=115.22µs p(95)=153.07µs p(99.9)=1.21ms 
     http_req_sending...............: avg=27.45µs min=4.23µs  med=9.15µs  max=155.62ms p(90)=20.5µs   p(95)=30.92µs  p(99.9)=1.3ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.58ms min=17.99ms med=30.25ms max=298.11ms p(90)=35.37ms  p(95)=36.85ms  p(99.9)=44.27ms
     http_reqs......................: 194018  1591.621037/s
     iteration_duration.............: avg=30.93ms min=20.04ms med=30.58ms max=320.01ms p(90)=35.69ms  p(95)=37.16ms  p(99.9)=44.64ms
     iterations.....................: 193918  1590.80069/s
     success_rate...................: 100.00% ✓ 193918      ✗ 0     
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

     checks.........................: 100.00% ✓ 531669      ✗ 0     
     data_received..................: 16 GB   127 MB/s
     data_sent......................: 213 MB  1.7 MB/s
     http_req_blocked...............: avg=3.35µs  min=931ns   med=2.51µs  max=4.1ms    p(90)=4.07µs  p(95)=4.81µs   p(99.9)=35.4µs  
     http_req_connecting............: avg=515ns   min=0s      med=0s      max=4.07ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.63ms min=17.76ms med=32.95ms max=288.03ms p(90)=40.47ms p(95)=42.85ms  p(99.9)=54.79ms 
       { expected_response:true }...: avg=33.63ms min=17.76ms med=32.95ms max=288.03ms p(90)=40.47ms p(95)=42.85ms  p(99.9)=54.79ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 177323
     http_req_receiving.............: avg=74.55µs min=26.45µs med=61.66µs max=129.21ms p(90)=99.59µs p(95)=118.11µs p(99.9)=725.54µs
     http_req_sending...............: avg=22.49µs min=4.63µs  med=10.68µs max=153.53ms p(90)=17.13µs p(95)=21.39µs  p(99.9)=787.68µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.53ms min=17.65ms med=32.86ms max=287.31ms p(90)=40.37ms p(95)=42.75ms  p(99.9)=54.68ms 
     http_reqs......................: 177323  1454.347677/s
     iteration_duration.............: avg=33.84ms min=20.16ms med=33.14ms max=302.24ms p(90)=40.67ms p(95)=43.04ms  p(99.9)=55.11ms 
     iterations.....................: 177223  1453.527508/s
     success_rate...................: 100.00% ✓ 177223      ✗ 0     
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

     checks.........................: 100.00% ✓ 366594      ✗ 0     
     data_received..................: 11 GB   88 MB/s
     data_sent......................: 147 MB  1.2 MB/s
     http_req_blocked...............: avg=3.42µs  min=922ns   med=2.36µs  max=3.97ms   p(90)=3.95µs  p(95)=4.59µs   p(99.9)=38.05µs 
     http_req_connecting............: avg=743ns   min=0s      med=0s      max=3.93ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=48.85ms min=10.42ms med=44.82ms max=308.97ms p(90)=68.15ms p(95)=76.35ms  p(99.9)=139.36ms
       { expected_response:true }...: avg=48.85ms min=10.42ms med=44.82ms max=308.97ms p(90)=68.15ms p(95)=76.35ms  p(99.9)=139.36ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 122298
     http_req_receiving.............: avg=70.72µs min=27.38µs med=60.5µs  max=102.16ms p(90)=94.03µs p(95)=106.79µs p(99.9)=630.25µs
     http_req_sending...............: avg=17.78µs min=4.71µs  med=11.19µs max=84.7ms   p(90)=16.95µs p(95)=19.32µs  p(99.9)=610.24µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.76ms min=10.3ms  med=44.73ms max=286.85ms p(90)=68.06ms p(95)=76.28ms  p(99.9)=139.16ms
     http_reqs......................: 122298  1009.42096/s
     iteration_duration.............: avg=49.09ms min=19.59ms med=45.04ms max=320.7ms  p(90)=68.36ms p(95)=76.6ms   p(99.9)=139.67ms
     iterations.....................: 122198  1008.595582/s
     success_rate...................: 100.00% ✓ 122198      ✗ 0     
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

     checks.........................: 100.00% ✓ 211626     ✗ 0    
     data_received..................: 6.2 GB  51 MB/s
     data_sent......................: 85 MB   695 kB/s
     http_req_blocked...............: avg=4.87µs  min=1.21µs  med=3.22µs  max=3.61ms   p(90)=4.66µs   p(95)=5.25µs   p(99.9)=41.47µs 
     http_req_connecting............: avg=1.41µs  min=0s      med=0s      max=3.57ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=84.71ms min=18.96ms med=83.53ms max=315.39ms p(90)=103.99ms p(95)=110.68ms p(99.9)=140.53ms
       { expected_response:true }...: avg=84.71ms min=18.96ms med=83.53ms max=315.39ms p(90)=103.99ms p(95)=110.68ms p(99.9)=140.53ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 70642
     http_req_receiving.............: avg=82.84µs min=29.78µs med=75.55µs max=81.81ms  p(90)=106.43µs p(95)=118.08µs p(99.9)=601.62µs
     http_req_sending...............: avg=20.97µs min=5.43µs  med=15.41µs max=63.37ms  p(90)=20.63µs  p(95)=22.69µs  p(99.9)=530.82µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=84.61ms min=18.84ms med=83.42ms max=315.23ms p(90)=103.9ms  p(95)=110.57ms p(99.9)=140.26ms
     http_reqs......................: 70642   578.498346/s
     iteration_duration.............: avg=85.06ms min=24.78ms med=83.79ms max=324.47ms p(90)=104.26ms p(95)=110.94ms p(99.9)=141.76ms
     iterations.....................: 70542   577.67943/s
     success_rate...................: 100.00% ✓ 70542      ✗ 0    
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

     checks.........................: 100.00% ✓ 204969     ✗ 0    
     data_received..................: 6.0 GB  49 MB/s
     data_sent......................: 82 MB   673 kB/s
     http_req_blocked...............: avg=4.59µs  min=922ns   med=2.87µs  max=3.93ms   p(90)=4.33µs   p(95)=4.87µs   p(99.9)=49.05µs 
     http_req_connecting............: avg=1.49µs  min=0s      med=0s      max=3.9ms    p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.49ms min=19.25ms med=86.65ms max=327.11ms p(90)=104.24ms p(95)=109.86ms p(99.9)=136.11ms
       { expected_response:true }...: avg=87.49ms min=19.25ms med=86.65ms max=327.11ms p(90)=104.24ms p(95)=109.86ms p(99.9)=136.11ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 68423
     http_req_receiving.............: avg=74.95µs min=25.33µs med=70.07µs max=3.42ms   p(90)=102.99µs p(95)=115.93µs p(99.9)=570.47µs
     http_req_sending...............: avg=18.95µs min=4.7µs   med=14.35µs max=32.88ms  p(90)=19.99µs  p(95)=21.97µs  p(99.9)=545.32µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.39ms min=19.19ms med=86.56ms max=326.78ms p(90)=104.14ms p(95)=109.77ms p(99.9)=135.86ms
     http_reqs......................: 68423   560.020374/s
     iteration_duration.............: avg=87.83ms min=45.27ms med=86.9ms  max=334.98ms p(90)=104.49ms p(95)=110.12ms p(99.9)=137.33ms
     iterations.....................: 68323   559.201906/s
     success_rate...................: 100.00% ✓ 68323      ✗ 0    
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

     checks.........................: 100.00% ✓ 143364     ✗ 0    
     data_received..................: 4.2 GB  34 MB/s
     data_sent......................: 58 MB   471 kB/s
     http_req_blocked...............: avg=8.28µs   min=1.19µs  med=2.86µs   max=9.38ms   p(90)=4.35µs   p(95)=4.97µs   p(99.9)=393.21µs
     http_req_connecting............: avg=5.04µs   min=0s      med=0s       max=9.15ms   p(90)=0s       p(95)=0s       p(99.9)=225.98µs
     http_req_duration..............: avg=125.13ms min=17.46ms med=122.14ms max=333.56ms p(90)=150.96ms p(95)=164.54ms p(99.9)=301.27ms
       { expected_response:true }...: avg=125.13ms min=17.46ms med=122.14ms max=333.56ms p(90)=150.96ms p(95)=164.54ms p(99.9)=301.27ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 47888
     http_req_receiving.............: avg=77.34µs  min=29.84µs med=65.51µs  max=87.8ms   p(90)=99.16µs  p(95)=111.81µs p(99.9)=706.81µs
     http_req_sending...............: avg=29.47µs  min=5.11µs  med=12.9µs   max=160.41ms p(90)=18.65µs  p(95)=20.76µs  p(99.9)=975.71µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=125.02ms min=17.28ms med=122.03ms max=333.49ms p(90)=150.86ms p(95)=164.36ms p(99.9)=301.13ms
     http_reqs......................: 47888   392.483107/s
     iteration_duration.............: avg=125.6ms  min=32.38ms med=122.41ms max=334.48ms p(90)=151.22ms p(95)=164.89ms p(99.9)=303.06ms
     iterations.....................: 47788   391.663522/s
     success_rate...................: 100.00% ✓ 47788      ✗ 0    
     vus............................: 17      min=0        max=50 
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

     checks.........................: 100.00% ✓ 99687      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   327 kB/s
     http_req_blocked...............: avg=9.63µs   min=1.36µs  med=3.49µs   max=8.17ms   p(90)=4.87µs   p(95)=5.47µs   p(99.9)=2.25ms  
     http_req_connecting............: avg=5.55µs   min=0s      med=0s       max=8.04ms   p(90)=0s       p(95)=0s       p(99.9)=1.81ms  
     http_req_duration..............: avg=179.87ms min=22.35ms med=184.38ms max=365.01ms p(90)=226.39ms p(95)=230.52ms p(99.9)=292.98ms
       { expected_response:true }...: avg=179.87ms min=22.35ms med=184.38ms max=365.01ms p(90)=226.39ms p(95)=230.52ms p(99.9)=292.98ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33329
     http_req_receiving.............: avg=91.53µs  min=37.25µs med=86.13µs  max=64.18ms  p(90)=116.34µs p(95)=127.49µs p(99.9)=391.96µs
     http_req_sending...............: avg=26.71µs  min=6.06µs  med=16.99µs  max=82.52ms  p(90)=21.59µs  p(95)=23.47µs  p(99.9)=1.51ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=179.75ms min=22.27ms med=184.21ms max=362.62ms p(90)=226.28ms p(95)=230.41ms p(99.9)=292.88ms
     http_reqs......................: 33329   271.98115/s
     iteration_duration.............: avg=180.63ms min=40.83ms med=185.11ms max=376.8ms  p(90)=226.68ms p(95)=230.81ms p(99.9)=298.9ms 
     iterations.....................: 33229   271.165101/s
     success_rate...................: 100.00% ✓ 33229      ✗ 0    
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

