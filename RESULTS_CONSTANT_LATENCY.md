## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.2 | 3,966 | 3,971 | 3,957 | 0.1% | 119 MB | 30.8 KB |  |
| fusion-net-11 | 16.8.2 | 3,957 | 3,966 | 3,949 | 0.2% | 345 MB | 89.4 KB |  |
| fusion-aot-11 | 16.8.2 | 3,937 | 3,950 | 3,919 | 0.3% | 90 MB | 23.4 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 3,922 | 3,929 | 3,910 | 0.2% | 86 MB | 22.5 KB |  |
| nitro-router-fed | 16.8.2 | 3,910 | 3,917 | 3,902 | 0.2% | 117 MB | 30.7 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,897 | 3,898 | 3,885 | 0.2% | 2,303 MB | 605.2 KB |  |
| fusion-fed-net-11 | 16.8.2 | 3,886 | 3,893 | 3,878 | 0.2% | 348 MB | 91.7 KB |  |
| hive-router | v0.3.27 | 3,628 | 3,634 | 3,622 | 0.1% | 81 MB | 22.8 KB |  |
| hive-router-nightly | v0.3.27-nightly.4301bc25 | 3,619 | 3,630 | 3,588 | 0.5% | 79 MB | 22.3 KB |  |
| caliban | 3.2.1 | 1,710 | 1,713 | 1,707 | 0.1% | 6,185 MB | 3,703.7 KB |  |
| grafbase | 0.53.5 | 1,591 | 1,605 | 1,584 | 0.5% | 100 MB | 64.4 KB |  |
| cosmo | 0.382.0 | 1,458 | 1,459 | 1,456 | 0.1% | 164 MB | 115.2 KB |  |
| hive-gateway-router-runtime | 3.0.1 | 591 | 594 | 589 | 0.4% | 2,723 MB | 4,718.4 KB |  |
| apollo-router | v2.19.2 | 511 | 512 | 511 | 0.1% | 181 MB | 362.6 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.8bed4f1f | 508 | 513 | 505 | 0.7% | 182 MB | 367.1 KB |  |
| hive-gateway | 3.0.1 | 306 | 306 | 304 | 0.3% | 3,383 MB | 11,319.8 KB |  |
| apollo-gateway | 2.14.5 | 270 | 271 | 269 | 0.3% | 2,087 MB | 7,916.5 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1438512     ✗ 0     
     data_received..................: 42 GB   347 MB/s
     data_sent......................: 576 MB  4.8 MB/s
     http_req_blocked...............: avg=2.73µs  min=842ns   med=2.1µs   max=9.84ms   p(90)=3.35µs  p(95)=4.06µs   p(99.9)=27.46µs
     http_req_connecting............: avg=264ns   min=0s      med=0s      max=6.55ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.31ms min=7.83ms  med=11.8ms  max=272.72ms p(90)=15.14ms p(95)=16.56ms  p(99.9)=23.97ms
       { expected_response:true }...: avg=12.31ms min=7.83ms  med=11.8ms  max=272.72ms p(90)=15.14ms p(95)=16.56ms  p(99.9)=23.97ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 479604
     http_req_receiving.............: avg=71.61µs min=24.41µs med=44.52µs max=115.13ms p(90)=91.8µs  p(95)=186.82µs p(99.9)=1.99ms 
     http_req_sending...............: avg=34.05µs min=4.19µs  med=8.1µs   max=151.37ms p(90)=16.18µs p(95)=99.59µs  p(99.9)=2.1ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.2ms  min=7.78ms  med=11.7ms  max=270.43ms p(90)=15ms    p(95)=16.4ms   p(99.9)=23.73ms
     http_reqs......................: 479604  3966.128088/s
     iteration_duration.............: avg=12.5ms  min=7.95ms  med=11.99ms max=301.71ms p(90)=15.33ms p(95)=16.76ms  p(99.9)=24.19ms
     iterations.....................: 479504  3965.301129/s
     success_rate...................: 100.00% ✓ 479504      ✗ 0     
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

     checks.........................: 100.00% ✓ 1435524     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 575 MB  4.8 MB/s
     http_req_blocked...............: avg=2.32µs  min=781ns  med=1.81µs  max=3.97ms   p(90)=2.99µs  p(95)=3.72µs   p(99.9)=25.64µs
     http_req_connecting............: avg=143ns   min=0s     med=0s      max=3.91ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.34ms min=7.94ms med=11.85ms max=291.46ms p(90)=15.15ms p(95)=16.46ms  p(99.9)=24ms   
       { expected_response:true }...: avg=12.34ms min=7.94ms med=11.85ms max=291.46ms p(90)=15.15ms p(95)=16.46ms  p(99.9)=24ms   
     http_req_failed................: 0.00%   ✓ 0           ✗ 478608
     http_req_receiving.............: avg=68.55µs min=24µs   med=42.65µs max=36.94ms  p(90)=89.61µs p(95)=173.24µs p(99.9)=2.04ms 
     http_req_sending...............: avg=31.74µs min=4.24µs med=7.76µs  max=189.83ms p(90)=16.06µs p(95)=94.4µs   p(99.9)=1.98ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.24ms min=7.89ms med=11.76ms max=291.15ms p(90)=15.02ms p(95)=16.31ms  p(99.9)=23.69ms
     http_reqs......................: 478608  3957.800246/s
     iteration_duration.............: avg=12.53ms min=8.06ms med=12.04ms max=308.61ms p(90)=15.34ms p(95)=16.65ms  p(99.9)=24.22ms
     iterations.....................: 478508  3956.973306/s
     success_rate...................: 100.00% ✓ 478508      ✗ 0     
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

     checks.........................: 100.00% ✓ 1428069     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 572 MB  4.7 MB/s
     http_req_blocked...............: avg=2.8µs   min=841ns   med=2.22µs  max=3.68ms   p(90)=3.55µs  p(95)=4.31µs   p(99.9)=30.71µs
     http_req_connecting............: avg=212ns   min=0s      med=0s      max=3.64ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.39ms min=7.85ms  med=11.86ms max=277.57ms p(90)=15.33ms p(95)=16.79ms  p(99.9)=24.62ms
       { expected_response:true }...: avg=12.39ms min=7.85ms  med=11.86ms max=277.57ms p(90)=15.33ms p(95)=16.79ms  p(99.9)=24.62ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 476123
     http_req_receiving.............: avg=74.33µs min=23.79µs med=45.39µs max=90ms     p(90)=96.53µs p(95)=190.66µs p(99.9)=2.22ms 
     http_req_sending...............: avg=34.93µs min=4.39µs  med=8.51µs  max=115.03ms p(90)=17.52µs p(95)=102.23µs p(99.9)=2.17ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.29ms min=7.79ms  med=11.76ms max=277.31ms p(90)=15.18ms p(95)=16.63ms  p(99.9)=24.37ms
     http_reqs......................: 476123  3937.326913/s
     iteration_duration.............: avg=12.59ms min=8.03ms  med=12.05ms max=297.02ms p(90)=15.53ms p(95)=16.99ms  p(99.9)=24.85ms
     iterations.....................: 476023  3936.499957/s
     success_rate...................: 100.00% ✓ 476023      ✗ 0     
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

     checks.........................: 100.00% ✓ 1422738     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.39µs  min=801ns   med=1.82µs  max=3.96ms   p(90)=3.05µs  p(95)=3.8µs    p(99.9)=25.42µs
     http_req_connecting............: avg=190ns   min=0s      med=0s      max=3.92ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.45ms min=7.96ms  med=11.98ms max=272.53ms p(90)=15.26ms p(95)=16.52ms  p(99.9)=23.79ms
       { expected_response:true }...: avg=12.45ms min=7.96ms  med=11.98ms max=272.53ms p(90)=15.26ms p(95)=16.52ms  p(99.9)=23.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474346
     http_req_receiving.............: avg=69.89µs min=23.88µs med=43.19µs max=139.66ms p(90)=91.53µs p(95)=176.83µs p(99.9)=1.9ms  
     http_req_sending...............: avg=32.14µs min=4.13µs  med=7.7µs   max=230.45ms p(90)=15.95µs p(95)=94.84µs  p(99.9)=1.94ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.35ms min=7.91ms  med=11.89ms max=272.25ms p(90)=15.13ms p(95)=16.38ms  p(99.9)=23.54ms
     http_reqs......................: 474346  3922.307069/s
     iteration_duration.............: avg=12.64ms min=8.11ms  med=12.17ms max=281.88ms p(90)=15.44ms p(95)=16.71ms  p(99.9)=23.98ms
     iterations.....................: 474246  3921.480182/s
     success_rate...................: 100.00% ✓ 474246      ✗ 0     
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

     checks.........................: 100.00% ✓ 1418274     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.67µs  min=791ns   med=1.8µs   max=8.6ms    p(90)=2.82µs  p(95)=3.42µs   p(99.9)=23.1µs 
     http_req_connecting............: avg=549ns   min=0s      med=0s      max=8.54ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.49ms min=7.91ms  med=12.04ms max=254.79ms p(90)=15.26ms p(95)=16.53ms  p(99.9)=23.83ms
       { expected_response:true }...: avg=12.49ms min=7.91ms  med=12.04ms max=254.79ms p(90)=15.26ms p(95)=16.53ms  p(99.9)=23.83ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472858
     http_req_receiving.............: avg=69µs    min=24.38µs med=43.89µs max=157.88ms p(90)=87.63µs p(95)=172.38µs p(99.9)=1.95ms 
     http_req_sending...............: avg=30.56µs min=3.92µs  med=7.6µs   max=150.74ms p(90)=14.71µs p(95)=91.13µs  p(99.9)=1.82ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.39ms min=7.86ms  med=11.95ms max=252.44ms p(90)=15.14ms p(95)=16.39ms  p(99.9)=23.6ms 
     http_reqs......................: 472858  3910.280728/s
     iteration_duration.............: avg=12.68ms min=8.04ms  med=12.22ms max=327.06ms p(90)=15.45ms p(95)=16.72ms  p(99.9)=24.04ms
     iterations.....................: 472758  3909.453782/s
     success_rate...................: 100.00% ✓ 472758      ✗ 0     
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

     checks.........................: 100.00% ✓ 1414005     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=2.41µs  min=831ns   med=1.95µs  max=2.57ms   p(90)=3.13µs  p(95)=3.83µs   p(99.9)=26.72µs
     http_req_connecting............: avg=122ns   min=0s      med=0s      max=2.54ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.53ms min=8.02ms  med=12.04ms max=292.46ms p(90)=15.28ms p(95)=16.62ms  p(99.9)=24ms   
       { expected_response:true }...: avg=12.53ms min=8.02ms  med=12.04ms max=292.46ms p(90)=15.28ms p(95)=16.62ms  p(99.9)=24ms   
     http_req_failed................: 0.00%   ✓ 0           ✗ 471435
     http_req_receiving.............: avg=81.98µs min=23.99µs med=44.09µs max=252.38ms p(90)=90.3µs  p(95)=185.12µs p(99.9)=2.07ms 
     http_req_sending...............: avg=33.93µs min=4.48µs  med=8.42µs  max=265.08ms p(90)=16.34µs p(95)=98.8µs   p(99.9)=2.05ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.41ms min=7.97ms  med=11.95ms max=124.17ms p(90)=15.14ms p(95)=16.47ms  p(99.9)=23.73ms
     http_reqs......................: 471435  3897.775211/s
     iteration_duration.............: avg=12.72ms min=8.16ms  med=12.23ms max=310.01ms p(90)=15.47ms p(95)=16.82ms  p(99.9)=24.25ms
     iterations.....................: 471335  3896.948422/s
     success_rate...................: 100.00% ✓ 471335      ✗ 0     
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

     checks.........................: 100.00% ✓ 1409832     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 565 MB  4.7 MB/s
     http_req_blocked...............: avg=2.45µs  min=782ns   med=1.86µs  max=4.55ms   p(90)=3.15µs  p(95)=3.96µs   p(99.9)=25.02µs
     http_req_connecting............: avg=192ns   min=0s      med=0s      max=3.98ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.56ms min=7.98ms  med=12.09ms max=280.38ms p(90)=15.42ms p(95)=16.73ms  p(99.9)=24.2ms 
       { expected_response:true }...: avg=12.56ms min=7.98ms  med=12.09ms max=280.38ms p(90)=15.42ms p(95)=16.73ms  p(99.9)=24.2ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 470044
     http_req_receiving.............: avg=70.58µs min=22.59µs med=43.52µs max=138.87ms p(90)=94.34µs p(95)=178.24µs p(99.9)=2.04ms 
     http_req_sending...............: avg=31.9µs  min=4.21µs  med=7.86µs  max=18.84ms  p(90)=17.19µs p(95)=95.01µs  p(99.9)=2.09ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.46ms min=7.93ms  med=12ms    max=279.83ms p(90)=15.3ms  p(95)=16.58ms  p(99.9)=23.93ms
     http_reqs......................: 470044  3886.786276/s
     iteration_duration.............: avg=12.75ms min=8.11ms  med=12.28ms max=293.24ms p(90)=15.61ms p(95)=16.92ms  p(99.9)=24.42ms
     iterations.....................: 469944  3885.959378/s
     success_rate...................: 100.00% ✓ 469944      ✗ 0     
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

     checks.........................: 100.00% ✓ 1316232     ✗ 0     
     data_received..................: 38 GB   317 MB/s
     data_sent......................: 527 MB  4.4 MB/s
     http_req_blocked...............: avg=2.44µs  min=791ns   med=1.87µs  max=3.86ms   p(90)=3.12µs  p(95)=3.83µs   p(99.9)=23.53µs
     http_req_connecting............: avg=227ns   min=0s      med=0s      max=3.82ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.47ms min=8.19ms  med=13.07ms max=269.98ms p(90)=16.4ms  p(95)=17.6ms   p(99.9)=24.97ms
       { expected_response:true }...: avg=13.47ms min=8.19ms  med=13.07ms max=269.98ms p(90)=16.4ms  p(95)=17.6ms   p(99.9)=24.97ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 438844
     http_req_receiving.............: avg=68.12µs min=22.96µs med=42.82µs max=152.92ms p(90)=89.26µs p(95)=171.37µs p(99.9)=1.63ms 
     http_req_sending...............: avg=30.97µs min=4.23µs  med=7.97µs  max=95.8ms   p(90)=15.88µs p(95)=94.54µs  p(99.9)=1.67ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.37ms min=8.14ms  med=12.97ms max=269.64ms p(90)=16.29ms p(95)=17.48ms  p(99.9)=24.68ms
     http_reqs......................: 438844  3628.504841/s
     iteration_duration.............: avg=13.66ms min=8.31ms  med=13.25ms max=279.75ms p(90)=16.58ms p(95)=17.79ms  p(99.9)=25.19ms
     iterations.....................: 438744  3627.678008/s
     success_rate...................: 100.00% ✓ 438744      ✗ 0     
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

     checks.........................: 100.00% ✓ 1313007     ✗ 0     
     data_received..................: 38 GB   317 MB/s
     data_sent......................: 526 MB  4.3 MB/s
     http_req_blocked...............: avg=2.26µs  min=831ns  med=1.85µs  max=2.66ms   p(90)=2.93µs  p(95)=3.52µs   p(99.9)=22.93µs
     http_req_connecting............: avg=118ns   min=0s     med=0s      max=2.62ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.51ms min=8.14ms med=13.11ms max=271.7ms  p(90)=16.45ms p(95)=17.64ms  p(99.9)=24.99ms
       { expected_response:true }...: avg=13.51ms min=8.14ms med=13.11ms max=271.7ms  p(90)=16.45ms p(95)=17.64ms  p(99.9)=24.99ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 437769
     http_req_receiving.............: avg=64.98µs min=23.1µs med=43.06µs max=63.64ms  p(90)=84.86µs p(95)=164.38µs p(99.9)=1.4ms  
     http_req_sending...............: avg=30.67µs min=4.36µs med=7.96µs  max=192.2ms  p(90)=14.67µs p(95)=92.8µs   p(99.9)=1.59ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.42ms min=8.09ms med=13.01ms max=270.84ms p(90)=16.34ms p(95)=17.53ms  p(99.9)=24.78ms
     http_reqs......................: 437769  3619.409095/s
     iteration_duration.............: avg=13.7ms  min=8.36ms med=13.29ms max=280.62ms p(90)=16.63ms p(95)=17.82ms  p(99.9)=25.19ms
     iterations.....................: 437669  3618.58231/s
     success_rate...................: 100.00% ✓ 437669      ✗ 0     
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

     checks.........................: 100.00% ✓ 625140      ✗ 0     
     data_received..................: 18 GB   150 MB/s
     data_sent......................: 251 MB  2.1 MB/s
     http_req_blocked...............: avg=3.14µs  min=891ns   med=2.28µs  max=3.72ms   p(90)=4.22µs   p(95)=5.07µs   p(99.9)=34.33µs 
     http_req_connecting............: avg=454ns   min=0s      med=0s      max=3.68ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=28.56ms min=17.77ms med=28.07ms max=301.13ms p(90)=32.83ms  p(95)=34.68ms  p(99.9)=48.36ms 
       { expected_response:true }...: avg=28.56ms min=17.77ms med=28.07ms max=301.13ms p(90)=32.83ms  p(95)=34.68ms  p(99.9)=48.36ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 208480
     http_req_receiving.............: avg=75.03µs min=26.11µs med=56.82µs max=171.91ms p(90)=103.41µs p(95)=129.28µs p(99.9)=1ms     
     http_req_sending...............: avg=23.11µs min=4.45µs  med=10.25µs max=168.95ms p(90)=19.38µs  p(95)=24.9µs   p(99.9)=856.98µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.46ms min=17.6ms  med=27.98ms max=261.18ms p(90)=32.74ms  p(95)=34.58ms  p(99.9)=48.2ms  
     http_reqs......................: 208480  1710.224177/s
     iteration_duration.............: avg=28.78ms min=19.91ms med=28.28ms max=307.91ms p(90)=33.04ms  p(95)=34.89ms  p(99.9)=48.83ms 
     iterations.....................: 208380  1709.403846/s
     success_rate...................: 100.00% ✓ 208380      ✗ 0     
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

     checks.........................: 100.00% ✓ 581841      ✗ 0     
     data_received..................: 17 GB   139 MB/s
     data_sent......................: 233 MB  1.9 MB/s
     http_req_blocked...............: avg=2.89µs  min=802ns   med=2.14µs  max=2.15ms   p(90)=4.39µs   p(95)=5.29µs   p(99.9)=36.44µs
     http_req_connecting............: avg=212ns   min=0s      med=0s      max=2.1ms    p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.68ms min=17.12ms med=30.33ms max=324.23ms p(90)=35.48ms  p(95)=37ms     p(99.9)=44.67ms
       { expected_response:true }...: avg=30.68ms min=17.12ms med=30.33ms max=324.23ms p(90)=35.48ms  p(95)=37ms     p(99.9)=44.67ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 194047
     http_req_receiving.............: avg=77.6µs  min=26.46µs med=55.03µs max=28.13ms  p(90)=116.12µs p(95)=153.64µs p(99.9)=1.26ms 
     http_req_sending...............: avg=27.78µs min=4.34µs  med=9.26µs  max=177.98ms p(90)=21.58µs  p(95)=31.64µs  p(99.9)=1.13ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.57ms min=17ms    med=30.23ms max=323.82ms p(90)=35.38ms  p(95)=36.89ms  p(99.9)=44.32ms
     http_reqs......................: 194047  1591.776956/s
     iteration_duration.............: avg=30.92ms min=19.52ms med=30.56ms max=331.16ms p(90)=35.7ms   p(95)=37.21ms  p(99.9)=44.98ms
     iterations.....................: 193947  1590.956651/s
     success_rate...................: 100.00% ✓ 193947      ✗ 0     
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

     checks.........................: 100.00% ✓ 533217      ✗ 0     
     data_received..................: 16 GB   128 MB/s
     data_sent......................: 214 MB  1.8 MB/s
     http_req_blocked...............: avg=3.48µs  min=1.07µs  med=2.6µs   max=4.47ms   p(90)=4.17µs   p(95)=4.93µs   p(99.9)=35.91µs
     http_req_connecting............: avg=564ns   min=0s      med=0s      max=4.43ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=33.53ms min=18.07ms med=32.88ms max=293.94ms p(90)=40.3ms   p(95)=42.69ms  p(99.9)=54.02ms
       { expected_response:true }...: avg=33.53ms min=18.07ms med=32.88ms max=293.94ms p(90)=40.3ms   p(95)=42.69ms  p(99.9)=54.02ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 177839
     http_req_receiving.............: avg=74.66µs min=27.23µs med=60.84µs max=162.17ms p(90)=100.37µs p(95)=119.72µs p(99.9)=789.5µs
     http_req_sending...............: avg=23.59µs min=4.84µs  med=10.88µs max=105.28ms p(90)=17.68µs  p(95)=22.04µs  p(99.9)=804.3µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=33.43ms min=17.92ms med=32.79ms max=279.19ms p(90)=40.2ms   p(95)=42.59ms  p(99.9)=53.89ms
     http_reqs......................: 177839  1458.512681/s
     iteration_duration.............: avg=33.75ms min=19.63ms med=33.08ms max=309.73ms p(90)=40.5ms   p(95)=42.89ms  p(99.9)=54.32ms
     iterations.....................: 177739  1457.69255/s
     success_rate...................: 100.00% ✓ 177739      ✗ 0     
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

     checks.........................: 100.00% ✓ 216564     ✗ 0    
     data_received..................: 6.3 GB  52 MB/s
     data_sent......................: 87 MB   711 kB/s
     http_req_blocked...............: avg=4.03µs  min=971ns   med=2.53µs  max=3.92ms   p(90)=4.06µs   p(95)=4.65µs   p(99.9)=40.18µs 
     http_req_connecting............: avg=1.23µs  min=0s      med=0s      max=3.88ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=82.82ms min=19.49ms med=79.01ms max=342.65ms p(90)=100.15ms p(95)=113.35ms p(99.9)=245.72ms
       { expected_response:true }...: avg=82.82ms min=19.49ms med=79.01ms max=342.65ms p(90)=100.15ms p(95)=113.35ms p(99.9)=245.72ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 72288
     http_req_receiving.............: avg=78.75µs min=27.7µs  med=68.65µs max=111.49ms p(90)=102.75µs p(95)=115.33µs p(99.9)=591.68µs
     http_req_sending...............: avg=23.56µs min=4.77µs  med=12.22µs max=121.42ms p(90)=18.25µs  p(95)=20.22µs  p(99.9)=567.37µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=82.72ms min=19.36ms med=78.91ms max=342.27ms p(90)=100.03ms p(95)=113.2ms  p(99.9)=245.49ms
     http_reqs......................: 72288   591.618035/s
     iteration_duration.............: avg=83.13ms min=22.24ms med=79.24ms max=352.03ms p(90)=100.4ms  p(95)=113.63ms p(99.9)=247.16ms
     iterations.....................: 72188   590.799617/s
     success_rate...................: 100.00% ✓ 72188      ✗ 0    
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

     checks.........................: 100.00% ✓ 187353     ✗ 0    
     data_received..................: 5.5 GB  45 MB/s
     data_sent......................: 75 MB   615 kB/s
     http_req_blocked...............: avg=4.77µs  min=1.16µs  med=3.11µs  max=3.69ms   p(90)=4.54µs   p(95)=5.16µs   p(99.9)=54.88µs 
     http_req_connecting............: avg=1.44µs  min=0s      med=0s      max=3.64ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=95.73ms min=19.39ms med=94.93ms max=323.52ms p(90)=114.45ms p(95)=120.72ms p(99.9)=149.09ms
       { expected_response:true }...: avg=95.73ms min=19.39ms med=94.93ms max=323.52ms p(90)=114.45ms p(95)=120.72ms p(99.9)=149.09ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 62551
     http_req_receiving.............: avg=78.88µs min=27.93µs med=72.51µs max=63.61ms  p(90)=105.18µs p(95)=117.25µs p(99.9)=529.2µs 
     http_req_sending...............: avg=23.62µs min=5.09µs  med=14.42µs max=130.02ms p(90)=20.05µs  p(95)=22.03µs  p(99.9)=505.27µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=95.63ms min=19.27ms med=94.84ms max=322.94ms p(90)=114.34ms p(95)=120.6ms  p(99.9)=148.78ms
     http_reqs......................: 62551   511.960832/s
     iteration_duration.............: avg=96.09ms min=34.69ms med=95.19ms max=355.94ms p(90)=114.7ms  p(95)=120.98ms p(99.9)=150.04ms
     iterations.....................: 62451   511.142362/s
     success_rate...................: 100.00% ✓ 62451      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.8bed4f1f)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 186102     ✗ 0    
     data_received..................: 5.4 GB  45 MB/s
     data_sent......................: 75 MB   611 kB/s
     http_req_blocked...............: avg=4.32µs  min=1.07µs  med=2.62µs  max=4ms      p(90)=4.07µs   p(95)=4.6µs    p(99.9)=49.01µs 
     http_req_connecting............: avg=1.47µs  min=0s      med=0s      max=3.96ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=96.37ms min=19.57ms med=95.41ms max=323.66ms p(90)=117.61ms p(95)=124.38ms p(99.9)=158.65ms
       { expected_response:true }...: avg=96.37ms min=19.57ms med=95.41ms max=323.66ms p(90)=117.61ms p(95)=124.38ms p(99.9)=158.65ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 62134
     http_req_receiving.............: avg=73.82µs min=27.12µs med=65.28µs max=98.28ms  p(90)=97.75µs  p(95)=110.07µs p(99.9)=494.58µs
     http_req_sending...............: avg=19.88µs min=4.98µs  med=12.67µs max=88.35ms  p(90)=18.37µs  p(95)=20.2µs   p(99.9)=445.46µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=96.27ms min=19.37ms med=95.32ms max=323.14ms p(90)=117.53ms p(95)=124.3ms  p(99.9)=158.57ms
     http_reqs......................: 62134   508.427138/s
     iteration_duration.............: avg=96.73ms min=29.67ms med=95.65ms max=348.63ms p(90)=117.85ms p(95)=124.59ms p(99.9)=159.64ms
     iterations.....................: 62034   507.608862/s
     success_rate...................: 100.00% ✓ 62034      ✗ 0    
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

     checks.........................: 100.00% ✓ 111789     ✗ 0    
     data_received..................: 3.3 GB  27 MB/s
     data_sent......................: 45 MB   368 kB/s
     http_req_blocked...............: avg=5.66µs   min=1.06µs  med=2.98µs   max=4.09ms   p(90)=4.27µs   p(95)=4.81µs   p(99.9)=1.2ms   
     http_req_connecting............: avg=2.49µs   min=0s      med=0s       max=4.05ms   p(90)=0s       p(95)=0s       p(99.9)=1.12ms  
     http_req_duration..............: avg=160.45ms min=17.14ms med=147.49ms max=745.5ms  p(90)=182.42ms p(95)=198.75ms p(99.9)=689.4ms 
       { expected_response:true }...: avg=160.45ms min=17.14ms med=147.49ms max=745.5ms  p(90)=182.42ms p(95)=198.75ms p(99.9)=689.4ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 37363
     http_req_receiving.............: avg=87.69µs  min=33.36µs med=82.34µs  max=26.95ms  p(90)=111.2µs  p(95)=122.36µs p(99.9)=564.09µs
     http_req_sending...............: avg=23.23µs  min=5.03µs  med=15.98µs  max=58.22ms  p(90)=20.06µs  p(95)=21.77µs  p(99.9)=508.21µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=160.34ms min=17.03ms med=147.38ms max=745.35ms p(90)=182.31ms p(95)=198.62ms p(99.9)=689.28ms
     http_reqs......................: 37363   306.260371/s
     iteration_duration.............: avg=161.09ms min=66.83ms med=147.81ms max=745.75ms p(90)=182.75ms p(95)=199.12ms p(99.9)=689.66ms
     iterations.....................: 37263   305.440682/s
     success_rate...................: 100.00% ✓ 37263      ✗ 0    
     vus............................: 7       min=0        max=50 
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

     checks.........................: 100.00% ✓ 99324      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   325 kB/s
     http_req_blocked...............: avg=6.63µs   min=1.31µs  med=3.45µs   max=3.46ms   p(90)=4.87µs   p(95)=5.47µs   p(99.9)=1.57ms  
     http_req_connecting............: avg=2.87µs   min=0s      med=0s       max=3.42ms   p(90)=0s       p(95)=0s       p(99.9)=1.5ms   
     http_req_duration..............: avg=180.5ms  min=22.42ms med=180.7ms  max=392.82ms p(90)=191.08ms p(95)=195.87ms p(99.9)=267.2ms 
       { expected_response:true }...: avg=180.5ms  min=22.42ms med=180.7ms  max=392.82ms p(90)=191.08ms p(95)=195.87ms p(99.9)=267.2ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 33208
     http_req_receiving.............: avg=96.77µs  min=33.55µs med=87.7µs   max=119.29ms p(90)=118.12µs p(95)=130.41µs p(99.9)=696.88µs
     http_req_sending...............: avg=33.35µs  min=5.8µs   med=17.3µs   max=189.93ms p(90)=21.82µs  p(95)=23.67µs  p(99.9)=547.82µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=180.37ms min=22.25ms med=180.58ms max=392.22ms p(90)=190.96ms p(95)=195.74ms p(99.9)=266.31ms
     http_reqs......................: 33208   270.961287/s
     iteration_duration.............: avg=181.27ms min=49.14ms med=181.02ms max=404.31ms p(90)=191.36ms p(95)=196.16ms p(99.9)=270.38ms
     iterations.....................: 33108   270.145335/s
     success_rate...................: 100.00% ✓ 33108      ✗ 0    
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

