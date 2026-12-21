## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.3 | 3,990 | 3,998 | 3,980 | 0.2% | 117 MB | 30.0 KB |  |
| fusion-net-11 | 16.8.3 | 3,936 | 3,957 | 3,926 | 0.3% | 349 MB | 90.9 KB |  |
| fusion-aot-11 | 16.8.3 | 3,928 | 3,935 | 3,907 | 0.3% | 89 MB | 23.1 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 3,918 | 3,927 | 3,911 | 0.1% | 85 MB | 22.2 KB |  |
| nitro-router-fed | 16.8.3 | 3,907 | 3,922 | 3,904 | 0.2% | 119 MB | 31.3 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,903 | 3,906 | 3,890 | 0.2% | 2,319 MB | 608.4 KB |  |
| fusion-fed-net-11 | 16.8.3 | 3,903 | 3,909 | 3,886 | 0.3% | 343 MB | 90.1 KB |  |
| hive-router | v0.3.27 | 3,658 | 3,665 | 3,648 | 0.2% | 82 MB | 22.9 KB |  |
| hive-router-nightly | v0.6.2-nightly.71ceeead | 3,616 | 3,625 | 3,612 | 0.2% | 80 MB | 22.8 KB |  |
| caliban | 3.2.1 | 1,717 | 1,719 | 1,710 | 0.2% | 6,087 MB | 3,630.2 KB |  |
| grafbase | 0.53.5 | 1,591 | 1,596 | 1,582 | 0.4% | 100 MB | 64.1 KB |  |
| cosmo | 0.382.0 | 1,464 | 1,466 | 1,463 | 0.1% | 159 MB | 111.3 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 977 | 979 | 973 | 0.2% | 2,298 MB | 2,408.1 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.79fe2dd6 | 545 | 548 | 535 | 1.0% | 179 MB | 336.7 KB |  |
| apollo-router | v2.19.2 | 524 | 531 | 523 | 0.6% | 182 MB | 355.9 KB |  |
| hive-gateway | 3.1.0 | 366 | 367 | 365 | 0.2% | 3,179 MB | 8,894.0 KB |  |
| apollo-gateway | 2.14.5 | 271 | 272 | 269 | 0.5% | 2,062 MB | 7,791.9 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1447296     ✗ 0     
     data_received..................: 42 GB   349 MB/s
     data_sent......................: 580 MB  4.8 MB/s
     http_req_blocked...............: avg=2.43µs  min=812ns   med=1.86µs  max=6.35ms   p(90)=3.01µs  p(95)=3.71µs   p(99.9)=23.52µs
     http_req_connecting............: avg=218ns   min=0s      med=0s      max=4.33ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.23ms min=7.8ms   med=11.75ms max=285.22ms p(90)=14.95ms p(95)=16.29ms  p(99.9)=23.69ms
       { expected_response:true }...: avg=12.23ms min=7.8ms   med=11.75ms max=285.22ms p(90)=14.95ms p(95)=16.29ms  p(99.9)=23.69ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 482532
     http_req_receiving.............: avg=69.02µs min=24.43µs med=43.74µs max=10.02ms  p(90)=89.33µs p(95)=176.97µs p(99.9)=1.97ms 
     http_req_sending...............: avg=33.41µs min=4.34µs  med=7.9µs   max=176.99ms p(90)=15.97µs p(95)=94.58µs  p(99.9)=1.99ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.13ms min=7.74ms  med=11.66ms max=275.01ms p(90)=14.82ms p(95)=16.14ms  p(99.9)=23.42ms
     http_reqs......................: 482532  3990.252167/s
     iteration_duration.............: avg=12.42ms min=7.96ms  med=11.94ms max=295.46ms p(90)=15.14ms p(95)=16.49ms  p(99.9)=23.91ms
     iterations.....................: 482432  3989.425227/s
     success_rate...................: 100.00% ✓ 482432      ✗ 0     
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

     checks.........................: 100.00% ✓ 1427730     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 572 MB  4.7 MB/s
     http_req_blocked...............: avg=2.99µs  min=831ns   med=2.18µs  max=8.29ms   p(90)=3.5µs   p(95)=4.25µs   p(99.9)=30.22µs
     http_req_connecting............: avg=413ns   min=0s      med=0s      max=8.14ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.4ms  min=7.92ms  med=11.88ms max=274.87ms p(90)=15.32ms p(95)=16.72ms  p(99.9)=24.29ms
       { expected_response:true }...: avg=12.4ms  min=7.92ms  med=11.88ms max=274.87ms p(90)=15.32ms p(95)=16.72ms  p(99.9)=24.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 476010
     http_req_receiving.............: avg=72.64µs min=23.62µs med=43.38µs max=107.91ms p(90)=92.4µs  p(95)=187.91µs p(99.9)=2.31ms 
     http_req_sending...............: avg=33.95µs min=4.19µs  med=8.15µs  max=46.99ms  p(90)=16.63µs p(95)=100.23µs p(99.9)=2.29ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.29ms min=7.24ms  med=11.79ms max=273.26ms p(90)=15.18ms p(95)=16.56ms  p(99.9)=23.94ms
     http_reqs......................: 476010  3936.407058/s
     iteration_duration.............: avg=12.59ms min=8.04ms  med=12.07ms max=294.32ms p(90)=15.52ms p(95)=16.92ms  p(99.9)=24.52ms
     iterations.....................: 475910  3935.580099/s
     success_rate...................: 100.00% ✓ 475910      ✗ 0     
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

     checks.........................: 100.00% ✓ 1425054     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 571 MB  4.7 MB/s
     http_req_blocked...............: avg=2.72µs  min=801ns   med=1.83µs  max=8.57ms   p(90)=2.86µs  p(95)=3.46µs   p(99.9)=23.67µs
     http_req_connecting............: avg=547ns   min=0s      med=0s      max=8.44ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.43ms min=7.88ms  med=11.94ms max=282.22ms p(90)=15.31ms p(95)=16.63ms  p(99.9)=24.05ms
       { expected_response:true }...: avg=12.43ms min=7.88ms  med=11.94ms max=282.22ms p(90)=15.31ms p(95)=16.63ms  p(99.9)=24.05ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 475118
     http_req_receiving.............: avg=69.03µs min=24.68µs med=43.81µs max=19.1ms   p(90)=88.79µs p(95)=178.02µs p(99.9)=1.89ms 
     http_req_sending...............: avg=32.24µs min=4.39µs  med=7.86µs  max=158.57ms p(90)=15.41µs p(95)=94.19µs  p(99.9)=1.99ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.32ms min=7.84ms  med=11.84ms max=281.5ms  p(90)=15.18ms p(95)=16.49ms  p(99.9)=23.8ms 
     http_reqs......................: 475118  3928.91391/s
     iteration_duration.............: avg=12.62ms min=8.01ms  med=12.12ms max=292.42ms p(90)=15.5ms  p(95)=16.83ms  p(99.9)=24.28ms
     iterations.....................: 475018  3928.086976/s
     success_rate...................: 100.00% ✓ 475018      ✗ 0     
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

     checks.........................: 100.00% ✓ 1421409     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.38µs  min=761ns   med=1.85µs  max=3.55ms   p(90)=3.04µs  p(95)=3.77µs   p(99.9)=22.8µs 
     http_req_connecting............: avg=186ns   min=0s      med=0s      max=3.51ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.46ms min=7.85ms  med=11.98ms max=266.73ms p(90)=15.29ms p(95)=16.62ms  p(99.9)=24.25ms
       { expected_response:true }...: avg=12.46ms min=7.85ms  med=11.98ms max=266.73ms p(90)=15.29ms p(95)=16.62ms  p(99.9)=24.25ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473903
     http_req_receiving.............: avg=74.97µs min=23.54µs med=42.85µs max=195.18ms p(90)=90.15µs p(95)=175.72µs p(99.9)=2.15ms 
     http_req_sending...............: avg=32.32µs min=4.25µs  med=7.83µs  max=147.28ms p(90)=16.27µs p(95)=94.13µs  p(99.9)=1.97ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.35ms min=7.81ms  med=11.88ms max=266.2ms  p(90)=15.17ms p(95)=16.47ms  p(99.9)=24.01ms
     http_reqs......................: 473903  3918.928038/s
     iteration_duration.............: avg=12.65ms min=7.98ms  med=12.17ms max=294.7ms  p(90)=15.49ms p(95)=16.81ms  p(99.9)=24.49ms
     iterations.....................: 473803  3918.101091/s
     success_rate...................: 100.00% ✓ 473803      ✗ 0     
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

     checks.........................: 100.00% ✓ 1417263     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.93µs  min=871ns   med=2.24µs  max=7.35ms   p(90)=3.47µs  p(95)=4.14µs   p(99.9)=28.77µs
     http_req_connecting............: avg=313ns   min=0s      med=0s      max=6.27ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.49ms min=7.97ms  med=11.98ms max=269.69ms p(90)=15.4ms  p(95)=16.82ms  p(99.9)=24.15ms
       { expected_response:true }...: avg=12.49ms min=7.97ms  med=11.98ms max=269.69ms p(90)=15.4ms  p(95)=16.82ms  p(99.9)=24.15ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472521
     http_req_receiving.............: avg=75.01µs min=24.13µs med=45.56µs max=153.21ms p(90)=93.36µs p(95)=189.67µs p(99.9)=2.24ms 
     http_req_sending...............: avg=34.16µs min=4.29µs  med=8.32µs  max=122.94ms p(90)=15.75µs p(95)=99.71µs  p(99.9)=2.23ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.38ms min=7.93ms  med=11.89ms max=235.5ms  p(90)=15.26ms p(95)=16.65ms  p(99.9)=23.89ms
     http_reqs......................: 472521  3907.527953/s
     iteration_duration.............: avg=12.69ms min=8.16ms  med=12.17ms max=285.35ms p(90)=15.6ms  p(95)=17.02ms  p(99.9)=24.38ms
     iterations.....................: 472421  3906.700999/s
     success_rate...................: 100.00% ✓ 472421      ✗ 0     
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

     checks.........................: 100.00% ✓ 1415886     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=3.31µs  min=861ns   med=2.41µs  max=9.07ms   p(90)=3.77µs  p(95)=4.51µs   p(99.9)=31.45µs
     http_req_connecting............: avg=533ns   min=0s      med=0s      max=8.93ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.5ms  min=7.97ms  med=11.97ms max=271.25ms p(90)=15.36ms p(95)=16.87ms  p(99.9)=24.83ms
       { expected_response:true }...: avg=12.5ms  min=7.97ms  med=11.97ms max=271.25ms p(90)=15.36ms p(95)=16.87ms  p(99.9)=24.83ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472062
     http_req_receiving.............: avg=74.49µs min=23.26µs med=44.42µs max=114.31ms p(90)=95.18µs p(95)=197.72µs p(99.9)=2.25ms 
     http_req_sending...............: avg=35.88µs min=4.41µs  med=9.01µs  max=130.73ms p(90)=18.28µs p(95)=106.05µs p(99.9)=2.02ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.39ms min=7.92ms  med=11.87ms max=256.77ms p(90)=15.21ms p(95)=16.7ms   p(99.9)=24.49ms
     http_reqs......................: 472062  3903.383333/s
     iteration_duration.............: avg=12.7ms  min=8.15ms  med=12.16ms max=288.38ms p(90)=15.56ms p(95)=17.07ms  p(99.9)=25.04ms
     iterations.....................: 471962  3902.556453/s
     success_rate...................: 100.00% ✓ 471962      ✗ 0     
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

     checks.........................: 100.00% ✓ 1415925     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=2.31µs  min=751ns   med=1.77µs  max=5.5ms    p(90)=2.8µs   p(95)=3.44µs   p(99.9)=23.02µs
     http_req_connecting............: avg=211ns   min=0s      med=0s      max=4.08ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.51ms min=7.89ms  med=12.04ms max=279.75ms p(90)=15.38ms p(95)=16.68ms  p(99.9)=24.05ms
       { expected_response:true }...: avg=12.51ms min=7.89ms  med=12.04ms max=279.75ms p(90)=15.38ms p(95)=16.68ms  p(99.9)=24.05ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472075
     http_req_receiving.............: avg=67.89µs min=23.81µs med=42.99µs max=116.71ms p(90)=87.09µs p(95)=171.98µs p(99.9)=1.83ms 
     http_req_sending...............: avg=32.11µs min=4.02µs  med=7.51µs  max=182.95ms p(90)=14.69µs p(95)=91.42µs  p(99.9)=1.96ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.41ms min=7.83ms  med=11.94ms max=279.33ms p(90)=15.26ms p(95)=16.54ms  p(99.9)=23.81ms
     http_reqs......................: 472075  3903.491385/s
     iteration_duration.............: avg=12.7ms  min=8.03ms  med=12.22ms max=288.72ms p(90)=15.57ms p(95)=16.87ms  p(99.9)=24.27ms
     iterations.....................: 471975  3902.664506/s
     success_rate...................: 100.00% ✓ 471975      ✗ 0     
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

     checks.........................: 100.00% ✓ 1327170     ✗ 0     
     data_received..................: 39 GB   320 MB/s
     data_sent......................: 532 MB  4.4 MB/s
     http_req_blocked...............: avg=2.52µs  min=762ns   med=2.01µs  max=3.79ms   p(90)=3.26µs  p(95)=3.95µs   p(99.9)=25.52µs
     http_req_connecting............: avg=151ns   min=0s      med=0s      max=3.66ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.36ms min=8.02ms  med=12.92ms max=283.31ms p(90)=16.33ms p(95)=17.58ms  p(99.9)=24.99ms
       { expected_response:true }...: avg=13.36ms min=8.02ms  med=12.92ms max=283.31ms p(90)=16.33ms p(95)=17.58ms  p(99.9)=24.99ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 442490
     http_req_receiving.............: avg=69.28µs min=23.37µs med=44.77µs max=92.22ms  p(90)=90.01µs p(95)=176.27µs p(99.9)=1.69ms 
     http_req_sending...............: avg=31.76µs min=3.8µs   med=7.98µs  max=166.55ms p(90)=15.24µs p(95)=96.49µs  p(99.9)=1.78ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.26ms min=7.97ms  med=12.83ms max=282.7ms  p(90)=16.22ms p(95)=17.45ms  p(99.9)=24.78ms
     http_reqs......................: 442490  3658.492411/s
     iteration_duration.............: avg=13.55ms min=8.15ms  med=13.11ms max=296.58ms p(90)=16.52ms p(95)=17.77ms  p(99.9)=25.22ms
     iterations.....................: 442390  3657.665614/s
     success_rate...................: 100.00% ✓ 442390      ✗ 0     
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

     checks.........................: 100.00% ✓ 1311960     ✗ 0     
     data_received..................: 38 GB   316 MB/s
     data_sent......................: 526 MB  4.3 MB/s
     http_req_blocked...............: avg=2.34µs  min=811ns   med=1.81µs  max=3.43ms   p(90)=2.95µs  p(95)=3.59µs   p(99.9)=25.41µs
     http_req_connecting............: avg=200ns   min=0s      med=0s      max=3.39ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.52ms min=8.12ms  med=13.12ms max=280.62ms p(90)=16.47ms p(95)=17.68ms  p(99.9)=24.33ms
       { expected_response:true }...: avg=13.52ms min=8.12ms  med=13.12ms max=280.62ms p(90)=16.47ms p(95)=17.68ms  p(99.9)=24.33ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 437420
     http_req_receiving.............: avg=68.4µs  min=24.56µs med=44.39µs max=111.19ms p(90)=88.72µs p(95)=171.42µs p(99.9)=1.51ms 
     http_req_sending...............: avg=30.3µs  min=4.22µs  med=7.82µs  max=167.44ms p(90)=15.41µs p(95)=93.79µs  p(99.9)=1.53ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.42ms min=8.04ms  med=13.03ms max=280.1ms  p(90)=16.36ms p(95)=17.56ms  p(99.9)=24.13ms
     http_reqs......................: 437420  3616.559204/s
     iteration_duration.............: avg=13.71ms min=8.28ms  med=13.31ms max=302.19ms p(90)=16.65ms p(95)=17.86ms  p(99.9)=24.56ms
     iterations.....................: 437320  3615.732411/s
     success_rate...................: 100.00% ✓ 437320      ✗ 0     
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

     checks.........................: 100.00% ✓ 627843      ✗ 0     
     data_received..................: 18 GB   150 MB/s
     data_sent......................: 252 MB  2.1 MB/s
     http_req_blocked...............: avg=3.07µs  min=861ns   med=2.29µs  max=3.59ms   p(90)=4.25µs   p(95)=5.12µs   p(99.9)=30.75µs
     http_req_connecting............: avg=373ns   min=0s      med=0s      max=3.54ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=28.43ms min=17.56ms med=27.95ms max=302.09ms p(90)=32.71ms  p(95)=34.5ms   p(99.9)=46.52ms
       { expected_response:true }...: avg=28.43ms min=17.56ms med=27.95ms max=302.09ms p(90)=32.71ms  p(95)=34.5ms   p(99.9)=46.52ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 209381
     http_req_receiving.............: avg=73.23µs min=25.61µs med=57.23µs max=104.52ms p(90)=104.27µs p(95)=129.83µs p(99.9)=1ms    
     http_req_sending...............: avg=25.88µs min=4.58µs  med=10.4µs  max=223.72ms p(90)=19.61µs  p(95)=24.9µs   p(99.9)=868.9µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=28.33ms min=17.47ms med=27.86ms max=301.15ms p(90)=32.61ms  p(95)=34.39ms  p(99.9)=46.28ms
     http_reqs......................: 209381  1717.614191/s
     iteration_duration.............: avg=28.65ms min=18.72ms med=28.16ms max=310.46ms p(90)=32.92ms  p(95)=34.7ms   p(99.9)=46.82ms
     iterations.....................: 209281  1716.793862/s
     success_rate...................: 100.00% ✓ 209281      ✗ 0     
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

     checks.........................: 100.00% ✓ 581646      ✗ 0     
     data_received..................: 17 GB   139 MB/s
     data_sent......................: 233 MB  1.9 MB/s
     http_req_blocked...............: avg=3.88µs  min=982ns   med=2.91µs  max=4.37ms   p(90)=5.13µs  p(95)=6.1µs    p(99.9)=40.85µs
     http_req_connecting............: avg=501ns   min=0s      med=0s      max=4.31ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.67ms min=17.12ms med=30.32ms max=296.42ms p(90)=35.47ms p(95)=36.98ms  p(99.9)=44.29ms
       { expected_response:true }...: avg=30.67ms min=17.12ms med=30.32ms max=296.42ms p(90)=35.47ms p(95)=36.98ms  p(99.9)=44.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 193982
     http_req_receiving.............: avg=86.64µs min=27.14µs med=61.03µs max=160.01ms p(90)=121.1µs p(95)=162.21µs p(99.9)=1.44ms 
     http_req_sending...............: avg=30.12µs min=4.63µs  med=11.21µs max=122.07ms p(90)=22.78µs p(95)=37.55µs  p(99.9)=1.29ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.56ms min=16.99ms med=30.21ms max=290.09ms p(90)=35.36ms p(95)=36.87ms  p(99.9)=44ms   
     http_reqs......................: 193982  1591.409104/s
     iteration_duration.............: avg=30.93ms min=20.37ms med=30.56ms max=305.79ms p(90)=35.7ms  p(95)=37.2ms   p(99.9)=44.52ms
     iterations.....................: 193882  1590.588714/s
     success_rate...................: 100.00% ✓ 193882      ✗ 0     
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

     checks.........................: 100.00% ✓ 535350      ✗ 0     
     data_received..................: 16 GB   128 MB/s
     data_sent......................: 215 MB  1.8 MB/s
     http_req_blocked...............: avg=2.99µs  min=852ns   med=2.12µs  max=3.48ms   p(90)=3.65µs  p(95)=4.38µs   p(99.9)=27.44µs 
     http_req_connecting............: avg=532ns   min=0s      med=0s      max=3.41ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.41ms min=17.83ms med=32.73ms max=284.23ms p(90)=40.2ms  p(95)=42.52ms  p(99.9)=53.97ms 
       { expected_response:true }...: avg=33.41ms min=17.83ms med=32.73ms max=284.23ms p(90)=40.2ms  p(95)=42.52ms  p(99.9)=53.97ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 178550
     http_req_receiving.............: avg=68.22µs min=25.92µs med=56.75µs max=86.91ms  p(90)=94.81µs p(95)=112.47µs p(99.9)=710.25µs
     http_req_sending...............: avg=23.2µs  min=4.48µs  med=9.8µs   max=241.41ms p(90)=16.66µs p(95)=20.51µs  p(99.9)=749.43µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.32ms min=17.76ms med=32.64ms max=283.97ms p(90)=40.11ms p(95)=42.44ms  p(99.9)=53.81ms 
     http_reqs......................: 178550  1464.290612/s
     iteration_duration.............: avg=33.61ms min=20.02ms med=32.92ms max=302.44ms p(90)=40.39ms p(95)=42.71ms  p(99.9)=54.35ms 
     iterations.....................: 178450  1463.470511/s
     success_rate...................: 100.00% ✓ 178450      ✗ 0     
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

     checks.........................: 100.00% ✓ 357660     ✗ 0     
     data_received..................: 10 GB   86 MB/s
     data_sent......................: 143 MB  1.2 MB/s
     http_req_blocked...............: avg=3.78µs  min=982ns   med=2.82µs  max=3.38ms   p(90)=4.4µs   p(95)=5.08µs   p(99.9)=36.16µs 
     http_req_connecting............: avg=683ns   min=0s      med=0s      max=3.33ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=50.07ms min=18.31ms med=42.82ms max=319.96ms p(90)=75.21ms p(95)=92.01ms  p(99.9)=140.18ms
       { expected_response:true }...: avg=50.07ms min=18.31ms med=42.82ms max=319.96ms p(90)=75.21ms p(95)=92.01ms  p(99.9)=140.18ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 119320
     http_req_receiving.............: avg=76.21µs min=25.94µs med=63.45µs max=130.94ms p(90)=96.89µs p(95)=110.97µs p(99.9)=790.46µs
     http_req_sending...............: avg=21.72µs min=4.65µs  med=12.36µs max=118.73ms p(90)=18.32µs p(95)=20.79µs  p(99.9)=717.69µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=49.97ms min=18.18ms med=42.73ms max=319.42ms p(90)=75.1ms  p(95)=91.89ms  p(99.9)=139.66ms
     http_reqs......................: 119320  977.999954/s
     iteration_duration.............: avg=50.32ms min=23.11ms med=43.03ms max=336.55ms p(90)=75.44ms p(95)=92.28ms  p(99.9)=141.3ms 
     iterations.....................: 119220  977.18031/s
     success_rate...................: 100.00% ✓ 119220     ✗ 0     
     vus............................: 36      min=0        max=50  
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

     checks.........................: 100.00% ✓ 199827    ✗ 0    
     data_received..................: 5.8 GB  48 MB/s
     data_sent......................: 80 MB   656 kB/s
     http_req_blocked...............: avg=4.83µs  min=1.22µs  med=3.13µs  max=4.1ms    p(90)=4.56µs   p(95)=5.17µs   p(99.9)=48.91µs 
     http_req_connecting............: avg=1.45µs  min=0s      med=0s      max=4.06ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=89.73ms min=19.49ms med=88.78ms max=344.02ms p(90)=109.09ms p(95)=115.08ms p(99.9)=147.88ms
       { expected_response:true }...: avg=89.73ms min=19.49ms med=88.78ms max=344.02ms p(90)=109.09ms p(95)=115.08ms p(99.9)=147.88ms
     http_req_failed................: 0.00%   ✓ 0         ✗ 66709
     http_req_receiving.............: avg=76.85µs min=28.67µs med=71.09µs max=36.77ms  p(90)=103.52µs p(95)=115.89µs p(99.9)=506.16µs
     http_req_sending...............: avg=27.21µs min=5.02µs  med=14.88µs max=213.66ms p(90)=20.4µs   p(95)=22.52µs  p(99.9)=539.75µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=89.62ms min=19.35ms med=88.68ms max=343.85ms p(90)=108.99ms p(95)=114.98ms p(99.9)=147.19ms
     http_reqs......................: 66709   545.79932/s
     iteration_duration.............: avg=90.08ms min=27.88ms med=89.04ms max=357.88ms p(90)=109.35ms p(95)=115.32ms p(99.9)=149.13ms
     iterations.....................: 66609   544.98114/s
     success_rate...................: 100.00% ✓ 66609     ✗ 0    
     vus............................: 50      min=0       max=50 
     vus_max........................: 50      min=50      max=50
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

     checks.........................: 100.00% ✓ 191820     ✗ 0    
     data_received..................: 5.6 GB  46 MB/s
     data_sent......................: 77 MB   629 kB/s
     http_req_blocked...............: avg=4.91µs  min=1.18µs  med=3.1µs   max=3.71ms   p(90)=4.55µs   p(95)=5.15µs   p(99.9)=47.21µs 
     http_req_connecting............: avg=1.56µs  min=0s      med=0s      max=3.66ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=93.48ms min=19.28ms med=92.55ms max=331.96ms p(90)=112.37ms p(95)=118.69ms p(99.9)=147.37ms
       { expected_response:true }...: avg=93.48ms min=19.28ms med=92.55ms max=331.96ms p(90)=112.37ms p(95)=118.69ms p(99.9)=147.37ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 64040
     http_req_receiving.............: avg=81.36µs min=27.76µs med=71.44µs max=116.83ms p(90)=104.07µs p(95)=117.07µs p(99.9)=580.26µs
     http_req_sending...............: avg=24.62µs min=5.4µs   med=14.85µs max=169.28ms p(90)=20.77µs  p(95)=22.9µs   p(99.9)=561.23µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=93.37ms min=19.2ms  med=92.45ms max=331.42ms p(90)=112.26ms p(95)=118.59ms p(99.9)=146.09ms
     http_reqs......................: 64040   524.110769/s
     iteration_duration.............: avg=93.85ms min=33.35ms med=92.82ms max=340.21ms p(90)=112.63ms p(95)=118.95ms p(99.9)=148.58ms
     iterations.....................: 63940   523.292357/s
     success_rate...................: 100.00% ✓ 63940      ✗ 0    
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

     checks.........................: 100.00% ✓ 133827     ✗ 0    
     data_received..................: 3.9 GB  32 MB/s
     data_sent......................: 54 MB   440 kB/s
     http_req_blocked...............: avg=5.75µs   min=1.09µs  med=3.25µs   max=4.3ms    p(90)=4.75µs   p(95)=5.39µs   p(99.9)=1.03ms  
     http_req_connecting............: avg=2.27µs   min=0s      med=0s       max=4.25ms   p(90)=0s       p(95)=0s       p(99.9)=1.01ms  
     http_req_duration..............: avg=134.04ms min=18.22ms med=125.41ms max=370.58ms p(90)=182.14ms p(95)=197.09ms p(99.9)=327.65ms
       { expected_response:true }...: avg=134.04ms min=18.22ms med=125.41ms max=370.58ms p(90)=182.14ms p(95)=197.09ms p(99.9)=327.65ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 44709
     http_req_receiving.............: avg=85.91µs  min=32.12µs med=75.51µs  max=78.02ms  p(90)=108.93µs p(95)=121.64µs p(99.9)=721.34µs
     http_req_sending...............: avg=29.23µs  min=5.62µs  med=15.12µs  max=85.98ms  p(90)=21.12µs  p(95)=23.2µs   p(99.9)=562.83µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=133.93ms min=18.14ms med=125.31ms max=370.48ms p(90)=182.05ms p(95)=196.97ms p(99.9)=327.57ms
     http_reqs......................: 44709   366.345978/s
     iteration_duration.............: avg=134.56ms min=34.17ms med=125.72ms max=370.8ms  p(90)=182.42ms p(95)=197.47ms p(99.9)=328.3ms 
     iterations.....................: 44609   365.526577/s
     success_rate...................: 100.00% ✓ 44609      ✗ 0    
     vus............................: 22      min=0        max=50 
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

     checks.........................: 100.00% ✓ 99516      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   326 kB/s
     http_req_blocked...............: avg=5.17µs   min=1.17µs  med=3.07µs   max=3.02ms   p(90)=4.38µs   p(95)=4.93µs   p(99.9)=866.38µs
     http_req_connecting............: avg=1.9µs    min=0s      med=0s       max=2.98ms   p(90)=0s       p(95)=0s       p(99.9)=842.49µs
     http_req_duration..............: avg=180.19ms min=22.13ms med=180.39ms max=377.68ms p(90)=191.8ms  p(95)=196.8ms  p(99.9)=262.59ms
       { expected_response:true }...: avg=180.19ms min=22.13ms med=180.39ms max=377.68ms p(90)=191.8ms  p(95)=196.8ms  p(99.9)=262.59ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33272
     http_req_receiving.............: avg=91.18µs  min=32.73µs med=86.41µs  max=88.87ms  p(90)=115.59µs p(95)=126.38µs p(99.9)=460.77µs
     http_req_sending...............: avg=24.14µs  min=5.35µs  med=16.59µs  max=87.6ms   p(90)=20.82µs  p(95)=22.53µs  p(99.9)=463.28µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=180.08ms min=22.05ms med=180.29ms max=377.14ms p(90)=191.69ms p(95)=196.68ms p(99.9)=262.03ms
     http_reqs......................: 33272   271.478563/s
     iteration_duration.............: avg=180.97ms min=49.47ms med=180.71ms max=386.64ms p(90)=192.08ms p(95)=197.12ms p(99.9)=265.45ms
     iterations.....................: 33172   270.662626/s
     success_rate...................: 100.00% ✓ 33172      ✗ 0    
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

