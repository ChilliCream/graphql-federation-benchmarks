## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.3 | 3,960 | 3,965 | 3,954 | 0.1% | 346 MB | 89.5 KB |  |
| nitro-router | 16.8.3 | 3,954 | 3,969 | 3,947 | 0.2% | 115 MB | 29.8 KB |  |
| fusion-aot-11 | 16.8.3 | 3,940 | 3,952 | 3,935 | 0.2% | 87 MB | 22.7 KB |  |
| nitro-router-fed | 16.8.3 | 3,924 | 3,950 | 3,913 | 0.4% | 120 MB | 31.4 KB |  |
| fusion-fed-net-11 | 16.8.3 | 3,912 | 3,917 | 3,903 | 0.2% | 346 MB | 90.5 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 3,901 | 3,913 | 3,892 | 0.2% | 84 MB | 22.1 KB |  |
| hive-router | v0.3.27 | 3,623 | 3,653 | 3,619 | 0.4% | 80 MB | 22.5 KB |  |
| hive-router-nightly | v0.6.2-nightly.974ca37a | 3,611 | 3,628 | 3,601 | 0.3% | 80 MB | 22.7 KB |  |
| grafbase | 0.53.5 | 1,577 | 1,589 | 1,573 | 0.4% | 99 MB | 64.1 KB |  |
| cosmo | 0.382.0 | 1,390 | 1,393 | 1,390 | 0.1% | 165 MB | 121.8 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,010 | 1,013 | 1,007 | 0.2% | 2,514 MB | 2,548.8 KB |  |
| apollo-router | v2.19.2 | 557 | 557 | 557 | 0.0% | 188 MB | 344.9 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.565184b0 | 527 | 541 | 526 | 1.3% | 169 MB | 329.1 KB |  |
| hive-gateway | 3.3.0 | 395 | 395 | 392 | 0.3% | 2,970 MB | 7,699.0 KB |  |
| apollo-gateway | 2.14.5 | 271 | 272 | 269 | 0.4% | 2,068 MB | 7,814.6 KB |  |
| caliban | — | — | — | — | — | — | — | benchmark run failed |
| feddi-gateway | — | — | — | — | — | — | — | benchmark run failed |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1436340     ✗ 0     
     data_received..................: 42 GB   347 MB/s
     data_sent......................: 576 MB  4.8 MB/s
     http_req_blocked...............: avg=2.34µs  min=762ns   med=1.77µs  max=4ms      p(90)=2.9µs   p(95)=3.59µs   p(99.9)=24.65µs
     http_req_connecting............: avg=201ns   min=0s      med=0s      max=3.94ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.33ms min=7.78ms  med=11.84ms max=293.3ms  p(90)=15.15ms p(95)=16.46ms  p(99.9)=23.6ms 
       { expected_response:true }...: avg=12.33ms min=7.78ms  med=11.84ms max=293.3ms  p(90)=15.15ms p(95)=16.46ms  p(99.9)=23.6ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 478880
     http_req_receiving.............: avg=70.29µs min=24.64µs med=43.64µs max=143.87ms p(90)=89.31µs p(95)=174.47µs p(99.9)=1.95ms 
     http_req_sending...............: avg=32.03µs min=4.04µs  med=7.67µs  max=119.6ms  p(90)=15.61µs p(95)=93.51µs  p(99.9)=1.96ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.23ms min=7.75ms  med=11.75ms max=292.78ms p(90)=15.02ms p(95)=16.31ms  p(99.9)=23.4ms 
     http_reqs......................: 478880  3960.233739/s
     iteration_duration.............: avg=12.52ms min=7.95ms  med=12.03ms max=312.7ms  p(90)=15.34ms p(95)=16.65ms  p(99.9)=23.83ms
     iterations.....................: 478780  3959.406761/s
     success_rate...................: 100.00% ✓ 478780      ✗ 0     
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

     checks.........................: 100.00% ✓ 1434276     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 575 MB  4.8 MB/s
     http_req_blocked...............: avg=2.76µs  min=891ns   med=2.22µs  max=3.91ms   p(90)=3.5µs   p(95)=4.22µs   p(99.9)=33.15µs
     http_req_connecting............: avg=195ns   min=0s      med=0s      max=3.87ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.34ms min=7.92ms  med=11.82ms max=263.92ms p(90)=15.21ms p(95)=16.64ms  p(99.9)=24.67ms
       { expected_response:true }...: avg=12.34ms min=7.92ms  med=11.82ms max=263.92ms p(90)=15.21ms p(95)=16.64ms  p(99.9)=24.67ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 478192
     http_req_receiving.............: avg=73.95µs min=23.73µs med=44.25µs max=128.58ms p(90)=95.19µs p(95)=192.64µs p(99.9)=2.27ms 
     http_req_sending...............: avg=34.63µs min=4.28µs  med=8.24µs  max=152.86ms p(90)=16.78µs p(95)=101.52µs p(99.9)=2ms    
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.23ms min=7.87ms  med=11.72ms max=260.65ms p(90)=15.06ms p(95)=16.48ms  p(99.9)=24.37ms
     http_reqs......................: 478192  3954.303025/s
     iteration_duration.............: avg=12.54ms min=8.05ms  med=12.01ms max=296.26ms p(90)=15.4ms  p(95)=16.84ms  p(99.9)=24.88ms
     iterations.....................: 478092  3953.476097/s
     success_rate...................: 100.00% ✓ 478092      ✗ 0     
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

     checks.........................: 100.00% ✓ 1429074     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 573 MB  4.7 MB/s
     http_req_blocked...............: avg=2.39µs  min=801ns   med=1.87µs  max=3.63ms   p(90)=2.95µs  p(95)=3.58µs   p(99.9)=23.68µs
     http_req_connecting............: avg=194ns   min=0s      med=0s      max=3.57ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.39ms min=7.88ms  med=11.91ms max=323.77ms p(90)=15.24ms p(95)=16.55ms  p(99.9)=23.94ms
       { expected_response:true }...: avg=12.39ms min=7.88ms  med=11.91ms max=323.77ms p(90)=15.24ms p(95)=16.55ms  p(99.9)=23.94ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 476458
     http_req_receiving.............: avg=78.19µs min=23.05µs med=41.5µs  max=297.77ms p(90)=85.09µs p(95)=174.03µs p(99.9)=1.95ms 
     http_req_sending...............: avg=31.81µs min=4.25µs  med=7.86µs  max=39.69ms  p(90)=14.83µs p(95)=93.48µs  p(99.9)=2ms    
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.28ms min=7.83ms  med=11.82ms max=96.44ms  p(90)=15.11ms p(95)=16.41ms  p(99.9)=23.66ms
     http_reqs......................: 476458  3940.040227/s
     iteration_duration.............: avg=12.58ms min=8ms     med=12.1ms  max=333.47ms p(90)=15.43ms p(95)=16.75ms  p(99.9)=24.16ms
     iterations.....................: 476358  3939.213283/s
     success_rate...................: 100.00% ✓ 476358      ✗ 0     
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

     checks.........................: 100.00% ✓ 1423425     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.4µs   min=761ns   med=1.84µs  max=3.63ms   p(90)=3.15µs  p(95)=3.97µs   p(99.9)=25.39µs
     http_req_connecting............: avg=179ns   min=0s      med=0s      max=3.58ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.44ms min=7.87ms  med=11.97ms max=272.26ms p(90)=15.21ms p(95)=16.51ms  p(99.9)=24.14ms
       { expected_response:true }...: avg=12.44ms min=7.87ms  med=11.97ms max=272.26ms p(90)=15.21ms p(95)=16.51ms  p(99.9)=24.14ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474575
     http_req_receiving.............: avg=69.96µs min=23.12µs med=42.66µs max=191.7ms  p(90)=91.46µs p(95)=177.05µs p(99.9)=2.01ms 
     http_req_sending...............: avg=32.92µs min=4.26µs  med=7.88µs  max=185.63ms p(90)=16.49µs p(95)=96.46µs  p(99.9)=2.09ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.34ms min=7.81ms  med=11.88ms max=271.76ms p(90)=15.08ms p(95)=16.35ms  p(99.9)=23.93ms
     http_reqs......................: 474575  3924.419829/s
     iteration_duration.............: avg=12.63ms min=8.06ms  med=12.16ms max=286.33ms p(90)=15.4ms  p(95)=16.7ms   p(99.9)=24.35ms
     iterations.....................: 474475  3923.592896/s
     success_rate...................: 100.00% ✓ 474475      ✗ 0     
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

     checks.........................: 100.00% ✓ 1419021     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 569 MB  4.7 MB/s
     http_req_blocked...............: avg=2.82µs  min=821ns   med=2.23µs  max=4.58ms   p(90)=3.56µs  p(95)=4.3µs    p(99.9)=28.35µs
     http_req_connecting............: avg=217ns   min=0s      med=0s      max=4.53ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.48ms min=7.96ms  med=11.96ms max=275.59ms p(90)=15.45ms p(95)=16.87ms  p(99.9)=24.83ms
       { expected_response:true }...: avg=12.48ms min=7.96ms  med=11.96ms max=275.59ms p(90)=15.45ms p(95)=16.87ms  p(99.9)=24.83ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473107
     http_req_receiving.............: avg=71.61µs min=22.94µs med=43.38µs max=12.77ms  p(90)=91.66µs p(95)=186.74µs p(99.9)=2.32ms 
     http_req_sending...............: avg=34.29µs min=4.34µs  med=8.31µs  max=251.3ms  p(90)=16.53µs p(95)=100.41µs p(99.9)=2.11ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.37ms min=7.88ms  med=11.86ms max=274.79ms p(90)=15.3ms  p(95)=16.71ms  p(99.9)=24.54ms
     http_reqs......................: 473107  3912.259266/s
     iteration_duration.............: avg=12.67ms min=8.14ms  med=12.15ms max=299.84ms p(90)=15.64ms p(95)=17.07ms  p(99.9)=25.09ms
     iterations.....................: 473007  3911.432337/s
     success_rate...................: 100.00% ✓ 473007      ✗ 0     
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

     checks.........................: 100.00% ✓ 1415100     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=2.43µs  min=811ns   med=1.87µs  max=3.94ms   p(90)=3.08µs  p(95)=3.82µs   p(99.9)=24.37µs
     http_req_connecting............: avg=205ns   min=0s      med=0s      max=3.91ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.51ms min=8.03ms  med=12.03ms max=281.38ms p(90)=15.39ms p(95)=16.74ms  p(99.9)=24.29ms
       { expected_response:true }...: avg=12.51ms min=8.03ms  med=12.03ms max=281.38ms p(90)=15.39ms p(95)=16.74ms  p(99.9)=24.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471800
     http_req_receiving.............: avg=69.97µs min=22.84µs med=42.92µs max=103.64ms p(90)=91µs    p(95)=178.96µs p(99.9)=2.08ms 
     http_req_sending...............: avg=33.12µs min=4.37µs  med=7.91µs  max=129.26ms p(90)=16.56µs p(95)=96.1µs   p(99.9)=2.08ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.41ms min=7.92ms  med=11.93ms max=280.86ms p(90)=15.26ms p(95)=16.59ms  p(99.9)=24.01ms
     http_reqs......................: 471800  3901.461225/s
     iteration_duration.............: avg=12.71ms min=8.17ms  med=12.22ms max=290.9ms  p(90)=15.59ms p(95)=16.93ms  p(99.9)=24.52ms
     iterations.....................: 471700  3900.634294/s
     success_rate...................: 100.00% ✓ 471700      ✗ 0     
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

     checks.........................: 100.00% ✓ 1314519     ✗ 0     
     data_received..................: 38 GB   317 MB/s
     data_sent......................: 527 MB  4.4 MB/s
     http_req_blocked...............: avg=2.72µs  min=832ns   med=1.89µs  max=7.84ms   p(90)=3.07µs  p(95)=3.77µs   p(99.9)=24.04µs
     http_req_connecting............: avg=496ns   min=0s      med=0s      max=7.43ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.49ms min=8.05ms  med=13.09ms max=280.32ms p(90)=16.47ms p(95)=17.67ms  p(99.9)=24.66ms
       { expected_response:true }...: avg=13.49ms min=8.05ms  med=13.09ms max=280.32ms p(90)=16.47ms p(95)=17.67ms  p(99.9)=24.66ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 438273
     http_req_receiving.............: avg=65.89µs min=22.97µs med=41.87µs max=70.74ms  p(90)=88.22µs p(95)=168.55µs p(99.9)=1.64ms 
     http_req_sending...............: avg=31.53µs min=4.23µs  med=8.04µs  max=149.72ms p(90)=15.82µs p(95)=93.52µs  p(99.9)=1.73ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.39ms min=8ms     med=13ms    max=278.07ms p(90)=16.36ms p(95)=17.55ms  p(99.9)=24.51ms
     http_reqs......................: 438273  3623.813791/s
     iteration_duration.............: avg=13.68ms min=8.18ms  med=13.28ms max=291.44ms p(90)=16.65ms p(95)=17.86ms  p(99.9)=24.9ms 
     iterations.....................: 438173  3622.986951/s
     success_rate...................: 100.00% ✓ 438173      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.2-nightly.974ca37a)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1309977     ✗ 0     
     data_received..................: 38 GB   316 MB/s
     data_sent......................: 525 MB  4.3 MB/s
     http_req_blocked...............: avg=2.46µs  min=792ns   med=1.92µs  max=4.06ms   p(90)=3.07µs  p(95)=3.69µs   p(99.9)=26.01µs
     http_req_connecting............: avg=220ns   min=0s      med=0s      max=4.02ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.54ms min=8.19ms  med=13.12ms max=273.1ms  p(90)=16.51ms p(95)=17.74ms  p(99.9)=24.83ms
       { expected_response:true }...: avg=13.54ms min=8.19ms  med=13.12ms max=273.1ms  p(90)=16.51ms p(95)=17.74ms  p(99.9)=24.83ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 436759
     http_req_receiving.............: avg=67.65µs min=23.67µs med=43.83µs max=164.43ms p(90)=87.8µs  p(95)=170.06µs p(99.9)=1.62ms 
     http_req_sending...............: avg=31.59µs min=4.39µs  med=8.1µs   max=125.88ms p(90)=15.3µs  p(95)=94.68µs  p(99.9)=1.75ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.44ms min=8.13ms  med=13.03ms max=255.66ms p(90)=16.39ms p(95)=17.62ms  p(99.9)=24.62ms
     http_reqs......................: 436759  3611.063044/s
     iteration_duration.............: avg=13.73ms min=8.37ms  med=13.31ms max=282.38ms p(90)=16.69ms p(95)=17.93ms  p(99.9)=25.05ms
     iterations.....................: 436659  3610.236257/s
     success_rate...................: 100.00% ✓ 436659      ✗ 0     
     vus............................: 50      min=50        max=50  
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

     checks.........................: 100.00% ✓ 576612      ✗ 0     
     data_received..................: 17 GB   138 MB/s
     data_sent......................: 231 MB  1.9 MB/s
     http_req_blocked...............: avg=4.52µs  min=902ns   med=2.88µs  max=8.91ms   p(90)=4.98µs   p(95)=5.93µs   p(99.9)=45.31µs
     http_req_connecting............: avg=1.12µs  min=0s      med=0s      max=8.75ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.95ms min=17.42ms med=30.54ms max=297.77ms p(90)=35.84ms  p(95)=37.44ms  p(99.9)=45.33ms
       { expected_response:true }...: avg=30.95ms min=17.42ms med=30.54ms max=297.77ms p(90)=35.84ms  p(95)=37.44ms  p(99.9)=45.33ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 192304
     http_req_receiving.............: avg=84.59µs min=26.99µs med=61.14µs max=50.32ms  p(90)=119.61µs p(95)=163.48µs p(99.9)=1.33ms 
     http_req_sending...............: avg=31.71µs min=4.36µs  med=11.04µs max=133.11ms p(90)=22.1µs   p(95)=44.78µs  p(99.9)=1.39ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.83ms min=17.28ms med=30.43ms max=297.06ms p(90)=35.72ms  p(95)=37.33ms  p(99.9)=45.04ms
     http_reqs......................: 192304  1577.440888/s
     iteration_duration.............: avg=31.2ms  min=20.48ms med=30.78ms max=309.41ms p(90)=36.08ms  p(95)=37.66ms  p(99.9)=45.6ms 
     iterations.....................: 192204  1576.620603/s
     success_rate...................: 100.00% ✓ 192204      ✗ 0     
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

     checks.........................: 100.00% ✓ 508218      ✗ 0     
     data_received..................: 15 GB   122 MB/s
     data_sent......................: 204 MB  1.7 MB/s
     http_req_blocked...............: avg=3.41µs  min=1.04µs  med=2.53µs  max=4.23ms   p(90)=3.99µs  p(95)=4.69µs   p(99.9)=33.89µs 
     http_req_connecting............: avg=581ns   min=0s      med=0s      max=4.18ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=35.19ms min=17.06ms med=34.55ms max=299.31ms p(90)=42.49ms p(95)=45.03ms  p(99.9)=57.39ms 
       { expected_response:true }...: avg=35.19ms min=17.06ms med=34.55ms max=299.31ms p(90)=42.49ms p(95)=45.03ms  p(99.9)=57.39ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 169506
     http_req_receiving.............: avg=73.72µs min=26µs    med=60.3µs  max=159.62ms p(90)=99.03µs p(95)=118.67µs p(99.9)=731.48µs
     http_req_sending...............: avg=22.26µs min=4.77µs  med=10.75µs max=65.66ms  p(90)=16.7µs  p(95)=20.61µs  p(99.9)=764.48µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=35.1ms  min=16.93ms med=34.45ms max=289.26ms p(90)=42.4ms  p(95)=44.94ms  p(99.9)=57.25ms 
     http_reqs......................: 169506  1390.000144/s
     iteration_duration.............: avg=35.41ms min=20.74ms med=34.74ms max=308.94ms p(90)=42.69ms p(95)=45.24ms  p(99.9)=57.7ms  
     iterations.....................: 169406  1389.180114/s
     success_rate...................: 100.00% ✓ 169406      ✗ 0     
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

     checks.........................: 100.00% ✓ 366795      ✗ 0     
     data_received..................: 11 GB   88 MB/s
     data_sent......................: 147 MB  1.2 MB/s
     http_req_blocked...............: avg=3.21µs  min=921ns   med=2.18µs  max=4ms      p(90)=3.47µs  p(95)=4.08µs   p(99.9)=35.75µs 
     http_req_connecting............: avg=747ns   min=0s      med=0s      max=3.96ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=48.83ms min=10.41ms med=43.91ms max=305.63ms p(90)=66.44ms p(95)=73.51ms  p(99.9)=138.51ms
       { expected_response:true }...: avg=48.83ms min=10.41ms med=43.91ms max=305.63ms p(90)=66.44ms p(95)=73.51ms  p(99.9)=138.51ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 122365
     http_req_receiving.............: avg=71.94µs min=28.79µs med=59.55µs max=161.27ms p(90)=90.32µs p(95)=102.49µs p(99.9)=566µs   
     http_req_sending...............: avg=20.53µs min=4.86µs  med=10.56µs max=195.42ms p(90)=15.4µs  p(95)=17.8µs   p(99.9)=621.91µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.74ms min=10.36ms med=43.83ms max=305.48ms p(90)=66.36ms p(95)=73.42ms  p(99.9)=137.98ms
     http_reqs......................: 122365  1010.138958/s
     iteration_duration.............: avg=49.07ms min=14.96ms med=44.11ms max=315.98ms p(90)=66.63ms p(95)=73.71ms  p(99.9)=138.96ms
     iterations.....................: 122265  1009.313445/s
     success_rate...................: 100.00% ✓ 122265      ✗ 0     
     vus............................: 50      min=0         max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 204141     ✗ 0    
     data_received..................: 6.0 GB  49 MB/s
     data_sent......................: 82 MB   670 kB/s
     http_req_blocked...............: avg=4.24µs  min=952ns   med=2.67µs  max=4.03ms   p(90)=4.15µs   p(95)=4.71µs   p(99.9)=46.76µs 
     http_req_connecting............: avg=1.35µs  min=0s      med=0s      max=3.99ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.84ms min=19.28ms med=87ms    max=328.2ms  p(90)=104.68ms p(95)=110.4ms  p(99.9)=137.86ms
       { expected_response:true }...: avg=87.84ms min=19.28ms med=87ms    max=328.2ms  p(90)=104.68ms p(95)=110.4ms  p(99.9)=137.86ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 68147
     http_req_receiving.............: avg=81.57µs min=25.81µs med=68.73µs max=205.85ms p(90)=102.75µs p(95)=115.38µs p(99.9)=577.02µs
     http_req_sending...............: avg=20.14µs min=4.78µs  med=12.93µs max=98.2ms   p(90)=18.79µs  p(95)=20.86µs  p(99.9)=554.23µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.74ms min=19.15ms med=86.91ms max=327.71ms p(90)=104.59ms p(95)=110.32ms p(99.9)=137.27ms
     http_reqs......................: 68147   557.820765/s
     iteration_duration.............: avg=88.18ms min=29.27ms med=87.24ms max=337.46ms p(90)=104.91ms p(95)=110.65ms p(99.9)=138.99ms
     iterations.....................: 68047   557.00221/s
     success_rate...................: 100.00% ✓ 68047      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.565184b0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 192936     ✗ 0    
     data_received..................: 5.6 GB  46 MB/s
     data_sent......................: 77 MB   633 kB/s
     http_req_blocked...............: avg=4.18µs  min=1.27µs  med=3.08µs  max=3.36ms   p(90)=4.47µs   p(95)=5.05µs   p(99.9)=46.19µs 
     http_req_connecting............: avg=890ns   min=0s      med=0s      max=3.34ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=92.95ms min=19.11ms med=91.54ms max=327.93ms p(90)=115.02ms p(95)=122.56ms p(99.9)=159.6ms 
       { expected_response:true }...: avg=92.95ms min=19.11ms med=91.54ms max=327.93ms p(90)=115.02ms p(95)=122.56ms p(99.9)=159.6ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 64412
     http_req_receiving.............: avg=79.29µs min=32.05µs med=71.79µs max=93.37ms  p(90)=103.18µs p(95)=115.5µs  p(99.9)=522.45µs
     http_req_sending...............: avg=22.14µs min=5.52µs  med=14.51µs max=165.49ms p(90)=19.52µs  p(95)=21.45µs  p(99.9)=543.74µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=92.85ms min=19.04ms med=91.44ms max=327.15ms p(90)=114.93ms p(95)=122.46ms p(99.9)=158.75ms
     http_reqs......................: 64412   527.424666/s
     iteration_duration.............: avg=93.31ms min=38.37ms med=91.79ms max=338.77ms p(90)=115.26ms p(95)=122.83ms p(99.9)=160.94ms
     iterations.....................: 64312   526.605836/s
     success_rate...................: 100.00% ✓ 64312      ✗ 0    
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

     checks.........................: 100.00% ✓ 144432     ✗ 0    
     data_received..................: 4.2 GB  35 MB/s
     data_sent......................: 58 MB   475 kB/s
     http_req_blocked...............: avg=4.96µs   min=1.19µs  med=2.85µs   max=3.4ms    p(90)=4.25µs   p(95)=4.84µs   p(99.9)=210.44µs
     http_req_connecting............: avg=1.86µs   min=0s      med=0s       max=3.37ms   p(90)=0s       p(95)=0s       p(99.9)=145.96µs
     http_req_duration..............: avg=124.22ms min=16.83ms med=118.37ms max=329.09ms p(90)=144.5ms  p(95)=158.23ms p(99.9)=291.09ms
       { expected_response:true }...: avg=124.22ms min=16.83ms med=118.37ms max=329.09ms p(90)=144.5ms  p(95)=158.23ms p(99.9)=291.09ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 48244
     http_req_receiving.............: avg=78.68µs  min=30.83µs med=67.6µs   max=73.37ms  p(90)=101.1µs  p(95)=113.89µs p(99.9)=615.1µs 
     http_req_sending...............: avg=16.93µs  min=4.87µs  med=13.22µs  max=19.44ms  p(90)=18.76µs  p(95)=20.74µs  p(99.9)=508.44µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=124.12ms min=16.76ms med=118.28ms max=328.96ms p(90)=144.4ms  p(95)=158.09ms p(99.9)=291.01ms
     http_reqs......................: 48244   395.493189/s
     iteration_duration.............: avg=124.68ms min=33.64ms med=118.63ms max=333.69ms p(90)=144.77ms p(95)=158.62ms p(99.9)=291.49ms
     iterations.....................: 48144   394.673412/s
     success_rate...................: 100.00% ✓ 48144      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 99537      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   326 kB/s
     http_req_blocked...............: avg=6.83µs   min=1.46µs  med=3.55µs   max=3.64ms   p(90)=4.92µs   p(95)=5.5µs    p(99.9)=1.64ms  
     http_req_connecting............: avg=2.99µs   min=0s      med=0s       max=3.6ms    p(90)=0s       p(95)=0s       p(99.9)=1.61ms  
     http_req_duration..............: avg=180.14ms min=22.89ms med=173.56ms max=375.92ms p(90)=208.13ms p(95)=213.48ms p(99.9)=281.62ms
       { expected_response:true }...: avg=180.14ms min=22.89ms med=173.56ms max=375.92ms p(90)=208.13ms p(95)=213.48ms p(99.9)=281.62ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33279
     http_req_receiving.............: avg=91.9µs   min=32.84µs med=85.14µs  max=91.94ms  p(90)=115.02µs p(95)=125.69µs p(99.9)=569.86µs
     http_req_sending...............: avg=33.99µs  min=5.86µs  med=16.68µs  max=167.74ms p(90)=21.4µs   p(95)=23.22µs  p(99.9)=512.96µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=180.01ms min=22.7ms  med=173.45ms max=375.34ms p(90)=208.02ms p(95)=213.37ms p(99.9)=280.77ms
     http_reqs......................: 33279   271.549666/s
     iteration_duration.............: avg=180.91ms min=51.59ms med=173.86ms max=390.78ms p(90)=208.42ms p(95)=213.81ms p(99.9)=284.4ms 
     iterations.....................: 33179   270.733687/s
     success_rate...................: 100.00% ✓ 33179      ✗ 0    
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

