## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.2 | 3,985 | 3,991 | 3,977 | 0.1% | 351 MB | 90.3 KB |  |
| nitro-router | 16.8.2 | 3,964 | 3,967 | 3,952 | 0.2% | 120 MB | 30.9 KB |  |
| fusion-aot-11 | 16.8.2 | 3,924 | 3,946 | 3,899 | 0.4% | 86 MB | 22.4 KB |  |
| nitro-router-fed | 16.8.2 | 3,916 | 3,931 | 3,895 | 0.4% | 119 MB | 31.2 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 3,912 | 3,927 | 3,871 | 0.6% | 83 MB | 21.6 KB |  |
| fusion-fed-net-11 | 16.8.2 | 3,896 | 3,906 | 3,879 | 0.3% | 344 MB | 90.5 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,886 | 3,899 | 3,880 | 0.2% | 2,305 MB | 607.3 KB |  |
| hive-router-nightly | v0.6.0-nightly.5a497df9 | 3,646 | 3,649 | 3,630 | 0.2% | 80 MB | 22.5 KB |  |
| hive-router | v0.3.27 | 3,613 | 3,625 | 3,595 | 0.3% | 79 MB | 22.4 KB |  |
| caliban | 3.2.1 | 1,709 | 1,715 | 1,703 | 0.3% | 6,862 MB | 4,111.4 KB |  |
| grafbase | 0.53.5 | 1,559 | 1,571 | 1,555 | 0.5% | 99 MB | 65.2 KB |  |
| cosmo | 0.382.0 | 1,464 | 1,467 | 1,464 | 0.1% | 160 MB | 111.8 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 1,009 | 1,011 | 1,006 | 0.2% | 2,313 MB | 2,346.9 KB |  |
| apollo-router | v2.19.2 | 556 | 557 | 555 | 0.2% | 183 MB | 336.9 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.a59c31d6 | 504 | 506 | 502 | 0.3% | 180 MB | 365.7 KB |  |
| hive-gateway | 3.1.0 | 364 | 366 | 361 | 0.6% | 3,075 MB | 8,650.1 KB |  |
| apollo-gateway | 2.14.5 | 271 | 273 | 271 | 0.3% | 2,065 MB | 7,801.5 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1445550     ✗ 0     
     data_received..................: 42 GB   349 MB/s
     data_sent......................: 579 MB  4.8 MB/s
     http_req_blocked...............: avg=2.41µs  min=791ns   med=1.87µs  max=4.33ms   p(90)=3.01µs  p(95)=3.69µs   p(99.9)=24.27µs
     http_req_connecting............: avg=182ns   min=0s      med=0s      max=3.67ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.25ms min=7.86ms  med=11.75ms max=281.4ms  p(90)=15.06ms p(95)=16.41ms  p(99.9)=23.71ms
       { expected_response:true }...: avg=12.25ms min=7.86ms  med=11.75ms max=281.4ms  p(90)=15.06ms p(95)=16.41ms  p(99.9)=23.71ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 481950
     http_req_receiving.............: avg=68.73µs min=22.76µs med=42.1µs  max=197.29ms p(90)=87.69µs p(95)=175.66µs p(99.9)=2.04ms 
     http_req_sending...............: avg=32.56µs min=4.11µs  med=7.94µs  max=144.59ms p(90)=15.84µs p(95)=94.05µs  p(99.9)=2.11ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.15ms min=7.8ms   med=11.65ms max=280.91ms p(90)=14.92ms p(95)=16.26ms  p(99.9)=23.46ms
     http_reqs......................: 481950  3985.727018/s
     iteration_duration.............: avg=12.44ms min=8.02ms  med=11.94ms max=291.86ms p(90)=15.25ms p(95)=16.6ms   p(99.9)=23.92ms
     iterations.....................: 481850  3984.900018/s
     success_rate...................: 100.00% ✓ 481850      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1438074     ✗ 0     
     data_received..................: 42 GB   347 MB/s
     data_sent......................: 576 MB  4.8 MB/s
     http_req_blocked...............: avg=2.42µs  min=771ns   med=1.85µs  max=6.19ms   p(90)=2.91µs  p(95)=3.53µs  p(99.9)=22.93µs
     http_req_connecting............: avg=231ns   min=0s      med=0s      max=5.93ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=12.32ms min=7.97ms  med=11.85ms max=261.62ms p(90)=15.04ms p(95)=16.32ms p(99.9)=23.56ms
       { expected_response:true }...: avg=12.32ms min=7.97ms  med=11.85ms max=261.62ms p(90)=15.04ms p(95)=16.32ms p(99.9)=23.56ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 479458
     http_req_receiving.............: avg=68.93µs min=22.91µs med=42.69µs max=205.43ms p(90)=87.42µs p(95)=176.1µs p(99.9)=1.85ms 
     http_req_sending...............: avg=32.63µs min=4.14µs  med=7.71µs  max=200.62ms p(90)=14.7µs  p(95)=93.7µs  p(99.9)=1.89ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=12.21ms min=7.92ms  med=11.76ms max=260.59ms p(90)=14.91ms p(95)=16.18ms p(99.9)=23.31ms
     http_reqs......................: 479458  3964.873611/s
     iteration_duration.............: avg=12.5ms  min=8.1ms   med=12.03ms max=279.6ms  p(90)=15.23ms p(95)=16.51ms p(99.9)=23.76ms
     iterations.....................: 479358  3964.046662/s
     success_rate...................: 100.00% ✓ 479358      ✗ 0     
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

     checks.........................: 100.00% ✓ 1423539     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.71µs  min=871ns   med=2.18µs  max=4.07ms   p(90)=3.4µs   p(95)=4.05µs   p(99.9)=29.16µs
     http_req_connecting............: avg=194ns   min=0s      med=0s      max=4.02ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.44ms min=7.88ms  med=11.89ms max=273.19ms p(90)=15.42ms p(95)=16.88ms  p(99.9)=24.41ms
       { expected_response:true }...: avg=12.44ms min=7.88ms  med=11.89ms max=273.19ms p(90)=15.42ms p(95)=16.88ms  p(99.9)=24.41ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474613
     http_req_receiving.............: avg=76.81µs min=24.52µs med=44.41µs max=170.76ms p(90)=89.45µs p(95)=188.74µs p(99.9)=2.2ms  
     http_req_sending...............: avg=34.86µs min=4.55µs  med=8.3µs   max=181.3ms  p(90)=15.55µs p(95)=99.9µs   p(99.9)=2.18ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.33ms min=7.83ms  med=11.79ms max=272.01ms p(90)=15.28ms p(95)=16.72ms  p(99.9)=24.21ms
     http_reqs......................: 474613  3924.829255/s
     iteration_duration.............: avg=12.63ms min=8.05ms  med=12.08ms max=286.85ms p(90)=15.61ms p(95)=17.08ms  p(99.9)=24.64ms
     iterations.....................: 474513  3924.002301/s
     success_rate...................: 100.00% ✓ 474513      ✗ 0     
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

     checks.........................: 100.00% ✓ 1420503     ✗ 0     
     data_received..................: 41 GB   343 MB/s
     data_sent......................: 569 MB  4.7 MB/s
     http_req_blocked...............: avg=2.79µs  min=801ns   med=2.2µs   max=4.04ms   p(90)=3.59µs  p(95)=4.4µs    p(99.9)=30.07µs
     http_req_connecting............: avg=196ns   min=0s      med=0s      max=4ms      p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.46ms min=7.93ms  med=11.93ms max=290.4ms  p(90)=15.36ms p(95)=16.83ms  p(99.9)=24.86ms
       { expected_response:true }...: avg=12.46ms min=7.93ms  med=11.93ms max=290.4ms  p(90)=15.36ms p(95)=16.83ms  p(99.9)=24.86ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473601
     http_req_receiving.............: avg=73.31µs min=23.61µs med=44.2µs  max=69.86ms  p(90)=95.68µs p(95)=189.56µs p(99.9)=2.25ms 
     http_req_sending...............: avg=34.93µs min=4.37µs  med=8.39µs  max=186.7ms  p(90)=17.55µs p(95)=101.16µs p(99.9)=2.12ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.35ms min=7.85ms  med=11.84ms max=290.12ms p(90)=15.22ms p(95)=16.66ms  p(99.9)=24.5ms 
     http_reqs......................: 473601  3916.347691/s
     iteration_duration.............: avg=12.66ms min=8.06ms  med=12.13ms max=301.13ms p(90)=15.56ms p(95)=17.04ms  p(99.9)=25.12ms
     iterations.....................: 473501  3915.520761/s
     success_rate...................: 100.00% ✓ 473501      ✗ 0     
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

     checks.........................: 100.00% ✓ 1419207     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 569 MB  4.7 MB/s
     http_req_blocked...............: avg=2.37µs  min=811ns   med=1.85µs  max=3.54ms   p(90)=3.02µs  p(95)=3.68µs   p(99.9)=23.85µs
     http_req_connecting............: avg=182ns   min=0s      med=0s      max=3.49ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.48ms min=7.99ms  med=12ms    max=288.16ms p(90)=15.33ms p(95)=16.65ms  p(99.9)=24.28ms
       { expected_response:true }...: avg=12.48ms min=7.99ms  med=12ms    max=288.16ms p(90)=15.33ms p(95)=16.65ms  p(99.9)=24.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473169
     http_req_receiving.............: avg=68.63µs min=24.17µs med=42.13µs max=23.65ms  p(90)=88.24µs p(95)=177.34µs p(99.9)=2.03ms 
     http_req_sending...............: avg=33.36µs min=4.42µs  med=7.9µs   max=198.1ms  p(90)=15.68µs p(95)=95.09µs  p(99.9)=2.05ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.38ms min=7.93ms  med=11.9ms  max=287.59ms p(90)=15.2ms  p(95)=16.5ms   p(99.9)=24.09ms
     http_reqs......................: 473169  3912.878063/s
     iteration_duration.............: avg=12.67ms min=8.12ms  med=12.19ms max=297.27ms p(90)=15.52ms p(95)=16.84ms  p(99.9)=24.47ms
     iterations.....................: 473069  3912.051111/s
     success_rate...................: 100.00% ✓ 473069      ✗ 0     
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

     checks.........................: 100.00% ✓ 1413189     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 566 MB  4.7 MB/s
     http_req_blocked...............: avg=2.87µs  min=871ns   med=2.35µs  max=3.16ms   p(90)=3.79µs  p(95)=4.56µs   p(99.9)=30.54µs
     http_req_connecting............: avg=141ns   min=0s      med=0s      max=3.14ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.52ms min=7.84ms  med=11.98ms max=281.65ms p(90)=15.55ms p(95)=17.01ms  p(99.9)=25.29ms
       { expected_response:true }...: avg=12.52ms min=7.84ms  med=11.98ms max=281.65ms p(90)=15.55ms p(95)=17.01ms  p(99.9)=25.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471163
     http_req_receiving.............: avg=74.62µs min=23.81µs med=44.98µs max=15.29ms  p(90)=97.39µs p(95)=194.03µs p(99.9)=2.33ms 
     http_req_sending...............: avg=36.04µs min=4.38µs  med=8.75µs  max=210.55ms p(90)=18.16µs p(95)=103.7µs  p(99.9)=2.18ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.41ms min=7.77ms  med=11.88ms max=281.54ms p(90)=15.4ms  p(95)=16.83ms  p(99.9)=25.04ms
     http_reqs......................: 471163  3896.158138/s
     iteration_duration.............: avg=12.72ms min=7.99ms  med=12.18ms max=306.44ms p(90)=15.75ms p(95)=17.21ms  p(99.9)=25.52ms
     iterations.....................: 471063  3895.331214/s
     success_rate...................: 100.00% ✓ 471063      ✗ 0     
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

     checks.........................: 100.00% ✓ 1409997     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 565 MB  4.7 MB/s
     http_req_blocked...............: avg=2.54µs  min=801ns   med=1.97µs  max=6.54ms   p(90)=3.32µs  p(95)=4.11µs  p(99.9)=26.92µs
     http_req_connecting............: avg=191ns   min=0s      med=0s      max=3.94ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=12.56ms min=8.03ms  med=12.08ms max=279.78ms p(90)=15.32ms p(95)=16.66ms p(99.9)=24.42ms
       { expected_response:true }...: avg=12.56ms min=8.03ms  med=12.08ms max=279.78ms p(90)=15.32ms p(95)=16.66ms p(99.9)=24.42ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 470099
     http_req_receiving.............: avg=70.07µs min=22.74µs med=42.93µs max=116.34ms p(90)=92.32µs p(95)=182.6µs p(99.9)=1.99ms 
     http_req_sending...............: avg=33.05µs min=4.16µs  med=8.19µs  max=76.95ms  p(90)=17.33µs p(95)=99.21µs p(99.9)=1.95ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=12.46ms min=7.98ms  med=11.98ms max=279.22ms p(90)=15.18ms p(95)=16.51ms p(99.9)=24.16ms
     http_reqs......................: 470099  3886.996771/s
     iteration_duration.............: avg=12.75ms min=8.16ms  med=12.27ms max=298.52ms p(90)=15.51ms p(95)=16.86ms p(99.9)=24.66ms
     iterations.....................: 469999  3886.169924/s
     success_rate...................: 100.00% ✓ 469999      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.0-nightly.5a497df9)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1322691     ✗ 0     
     data_received..................: 39 GB   319 MB/s
     data_sent......................: 530 MB  4.4 MB/s
     http_req_blocked...............: avg=2.41µs  min=811ns   med=1.86µs  max=4.02ms   p(90)=3.02µs  p(95)=3.67µs   p(99.9)=25.18µs
     http_req_connecting............: avg=205ns   min=0s      med=0s      max=3.98ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.41ms min=8.12ms  med=13ms    max=285.2ms  p(90)=16.33ms p(95)=17.53ms  p(99.9)=24.54ms
       { expected_response:true }...: avg=13.41ms min=8.12ms  med=13ms    max=285.2ms  p(90)=16.33ms p(95)=17.53ms  p(99.9)=24.54ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 440997
     http_req_receiving.............: avg=66.49µs min=22.91µs med=42.4µs  max=114.23ms p(90)=88.03µs p(95)=174.49µs p(99.9)=1.58ms 
     http_req_sending...............: avg=31.65µs min=4.2µs   med=8.05µs  max=165.35ms p(90)=15.91µs p(95)=95.47µs  p(99.9)=1.59ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.31ms min=8.03ms  med=12.91ms max=284.67ms p(90)=16.22ms p(95)=17.41ms  p(99.9)=24.32ms
     http_reqs......................: 440997  3646.203837/s
     iteration_duration.............: avg=13.6ms  min=8.42ms  med=13.19ms max=299.9ms  p(90)=16.51ms p(95)=17.72ms  p(99.9)=24.74ms
     iterations.....................: 440897  3645.377028/s
     success_rate...................: 100.00% ✓ 440897      ✗ 0     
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

     checks.........................: 100.00% ✓ 1310958     ✗ 0     
     data_received..................: 38 GB   316 MB/s
     data_sent......................: 525 MB  4.3 MB/s
     http_req_blocked...............: avg=2.37µs  min=781ns   med=1.84µs  max=4.06ms   p(90)=3.01µs  p(95)=3.66µs   p(99.9)=25.43µs
     http_req_connecting............: avg=209ns   min=0s      med=0s      max=4.03ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.53ms min=8.25ms  med=13.12ms max=286.56ms p(90)=16.47ms p(95)=17.67ms  p(99.9)=24.97ms
       { expected_response:true }...: avg=13.53ms min=8.25ms  med=13.12ms max=286.56ms p(90)=16.47ms p(95)=17.67ms  p(99.9)=24.97ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 437086
     http_req_receiving.............: avg=67.99µs min=23.46µs med=43.54µs max=227.97ms p(90)=88.65µs p(95)=169.47µs p(99.9)=1.54ms 
     http_req_sending...............: avg=30.76µs min=4.24µs  med=7.94µs  max=113.2ms  p(90)=15.46µs p(95)=93.39µs  p(99.9)=1.58ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.43ms min=8.02ms  med=13.03ms max=252.32ms p(90)=16.36ms p(95)=17.56ms  p(99.9)=24.76ms
     http_reqs......................: 437086  3613.695522/s
     iteration_duration.............: avg=13.72ms min=8.47ms  med=13.3ms  max=301.42ms p(90)=16.65ms p(95)=17.86ms  p(99.9)=25.17ms
     iterations.....................: 436986  3612.868752/s
     success_rate...................: 100.00% ✓ 436986      ✗ 0     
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

     checks.........................: 100.00% ✓ 624786      ✗ 0     
     data_received..................: 18 GB   150 MB/s
     data_sent......................: 250 MB  2.1 MB/s
     http_req_blocked...............: avg=3.14µs  min=801ns   med=2.33µs  max=3.82ms   p(90)=4.22µs   p(95)=5.02µs   p(99.9)=29.27µs 
     http_req_connecting............: avg=430ns   min=0s      med=0s      max=3.76ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=28.57ms min=17.41ms med=28.14ms max=284.89ms p(90)=32.81ms  p(95)=34.58ms  p(99.9)=44.83ms 
       { expected_response:true }...: avg=28.57ms min=17.41ms med=28.14ms max=284.89ms p(90)=32.81ms  p(95)=34.58ms  p(99.9)=44.83ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 208362
     http_req_receiving.............: avg=74.15µs min=24.88µs med=56.29µs max=175.11ms p(90)=103.47µs p(95)=129.37µs p(99.9)=1ms     
     http_req_sending...............: avg=26.17µs min=4.54µs  med=10.56µs max=145.61ms p(90)=20.06µs  p(95)=25.61µs  p(99.9)=851.22µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.47ms min=17.27ms med=28.04ms max=273.99ms p(90)=32.71ms  p(95)=34.48ms  p(99.9)=44.68ms 
     http_reqs......................: 208362  1709.227033/s
     iteration_duration.............: avg=28.8ms  min=19.2ms  med=28.35ms max=303.24ms p(90)=33.02ms  p(95)=34.8ms   p(99.9)=45.11ms 
     iterations.....................: 208262  1708.406717/s
     success_rate...................: 100.00% ✓ 208262      ✗ 0     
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

     checks.........................: 100.00% ✓ 569904      ✗ 0     
     data_received..................: 17 GB   137 MB/s
     data_sent......................: 228 MB  1.9 MB/s
     http_req_blocked...............: avg=3.9µs   min=992ns   med=2.97µs  max=3.59ms   p(90)=5.15µs   p(95)=6.11µs   p(99.9)=41.17µs
     http_req_connecting............: avg=461ns   min=0s      med=0s      max=3.55ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=31.31ms min=17.49ms med=30.96ms max=300.57ms p(90)=36.3ms   p(95)=37.86ms  p(99.9)=46.32ms
       { expected_response:true }...: avg=31.31ms min=17.49ms med=30.96ms max=300.57ms p(90)=36.3ms   p(95)=37.86ms  p(99.9)=46.32ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 190068
     http_req_receiving.............: avg=84.9µs  min=26.3µs  med=61.35µs max=69.62ms  p(90)=122.14µs p(95)=168.26µs p(99.9)=1.29ms 
     http_req_sending...............: avg=31.89µs min=4.83µs  med=11.35µs max=180.7ms  p(90)=22.88µs  p(95)=67.07µs  p(99.9)=1.65ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=31.19ms min=17.37ms med=30.85ms max=299.96ms p(90)=36.18ms  p(95)=37.74ms  p(99.9)=45.92ms
     http_reqs......................: 190068  1559.13614/s
     iteration_duration.............: avg=31.57ms min=19.59ms med=31.21ms max=321.83ms p(90)=36.54ms  p(95)=38.1ms   p(99.9)=46.57ms
     iterations.....................: 189968  1558.315836/s
     success_rate...................: 100.00% ✓ 189968      ✗ 0     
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

     checks.........................: 100.00% ✓ 535311      ✗ 0     
     data_received..................: 16 GB   128 MB/s
     data_sent......................: 215 MB  1.8 MB/s
     http_req_blocked...............: avg=3.49µs  min=1.05µs  med=2.67µs  max=3.55ms   p(90)=4.34µs  p(95)=5.13µs   p(99.9)=37.11µs 
     http_req_connecting............: avg=486ns   min=0s      med=0s      max=3.5ms    p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.4ms  min=17.69ms med=32.72ms max=298.08ms p(90)=40.14ms p(95)=42.54ms  p(99.9)=54.27ms 
       { expected_response:true }...: avg=33.4ms  min=17.69ms med=32.72ms max=298.08ms p(90)=40.14ms p(95)=42.54ms  p(99.9)=54.27ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 178537
     http_req_receiving.............: avg=74.75µs min=24.64µs med=60.78µs max=166.58ms p(90)=101.4µs p(95)=121.75µs p(99.9)=779.26µs
     http_req_sending...............: avg=25.14µs min=4.85µs  med=11.15µs max=161.02ms p(90)=18.06µs p(95)=22.57µs  p(99.9)=812.25µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.3ms  min=17.61ms med=32.62ms max=297.45ms p(90)=40.05ms p(95)=42.44ms  p(99.9)=54.02ms 
     http_reqs......................: 178537  1464.118383/s
     iteration_duration.............: avg=33.61ms min=20.28ms med=32.92ms max=317.39ms p(90)=40.34ms p(95)=42.74ms  p(99.9)=54.58ms 
     iterations.....................: 178437  1463.298318/s
     success_rate...................: 100.00% ✓ 178437      ✗ 0     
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

     checks.........................: 100.00% ✓ 369168      ✗ 0     
     data_received..................: 11 GB   88 MB/s
     data_sent......................: 148 MB  1.2 MB/s
     http_req_blocked...............: avg=3.83µs  min=1.15µs  med=2.91µs  max=3.95ms   p(90)=4.44µs  p(95)=5.14µs   p(99.9)=36.98µs 
     http_req_connecting............: avg=642ns   min=0s      med=0s      max=3.89ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=48.51ms min=18.48ms med=41.64ms max=324.55ms p(90)=73.81ms p(95)=89.51ms  p(99.9)=144.3ms 
       { expected_response:true }...: avg=48.51ms min=18.48ms med=41.64ms max=324.55ms p(90)=73.81ms p(95)=89.51ms  p(99.9)=144.3ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 123156
     http_req_receiving.............: avg=75.33µs min=27.95µs med=64.67µs max=16.14ms  p(90)=98.46µs p(95)=112.83µs p(99.9)=758.59µs
     http_req_sending...............: avg=24.23µs min=5.08µs  med=12.65µs max=194.04ms p(90)=19.03µs p(95)=21.85µs  p(99.9)=705.29µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.41ms min=18.39ms med=41.54ms max=324.26ms p(90)=73.7ms  p(95)=89.4ms   p(99.9)=143.81ms
     http_reqs......................: 123156  1009.360773/s
     iteration_duration.............: avg=48.75ms min=21.91ms med=41.87ms max=343.29ms p(90)=74.03ms p(95)=89.76ms  p(99.9)=145.21ms
     iterations.....................: 123056  1008.541194/s
     success_rate...................: 100.00% ✓ 123056      ✗ 0     
     vus............................: 39      min=0         max=50  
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

     checks.........................: 100.00% ✓ 203799     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 82 MB   669 kB/s
     http_req_blocked...............: avg=4.3µs   min=972ns   med=2.74µs  max=3.87ms   p(90)=4.27µs   p(95)=4.85µs   p(99.9)=47.85µs 
     http_req_connecting............: avg=1.32µs  min=0s      med=0s      max=3.84ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.98ms min=19.46ms med=87.15ms max=330.18ms p(90)=105ms    p(95)=110.79ms p(99.9)=136.46ms
       { expected_response:true }...: avg=87.98ms min=19.46ms med=87.15ms max=330.18ms p(90)=105ms    p(95)=110.79ms p(99.9)=136.46ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 68033
     http_req_receiving.............: avg=74.53µs min=25.34µs med=68.95µs max=2.57ms   p(90)=102.63µs p(95)=115.62µs p(99.9)=540.46µs
     http_req_sending...............: avg=21.01µs min=4.47µs  med=13.65µs max=84.57ms  p(90)=19.53µs  p(95)=21.68µs  p(99.9)=508.27µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.89ms min=19.13ms med=87.05ms max=329.56ms p(90)=104.9ms  p(95)=110.69ms p(99.9)=136.19ms
     http_reqs......................: 68033   556.89928/s
     iteration_duration.............: avg=88.33ms min=28.94ms med=87.4ms  max=338.11ms p(90)=105.25ms p(95)=111.06ms p(99.9)=138.09ms
     iterations.....................: 67933   556.080708/s
     success_rate...................: 100.00% ✓ 67933      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.a59c31d6)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 184593     ✗ 0    
     data_received..................: 5.4 GB  44 MB/s
     data_sent......................: 74 MB   606 kB/s
     http_req_blocked...............: avg=4.82µs  min=1.16µs  med=2.96µs  max=3.7ms    p(90)=4.36µs   p(95)=4.93µs   p(99.9)=43.28µs 
     http_req_connecting............: avg=1.64µs  min=0s      med=0s      max=3.66ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=97.17ms min=18ms    med=96.26ms max=346.63ms p(90)=118.31ms p(95)=124.78ms p(99.9)=157.46ms
       { expected_response:true }...: avg=97.17ms min=18ms    med=96.26ms max=346.63ms p(90)=118.31ms p(95)=124.78ms p(99.9)=157.46ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61631
     http_req_receiving.............: avg=74.93µs min=27.13µs med=68.25µs max=74.48ms  p(90)=100.17µs p(95)=112.24µs p(99.9)=496.06µs
     http_req_sending...............: avg=23.35µs min=5.19µs  med=13.72µs max=224.53ms p(90)=19.17µs  p(95)=21.16µs  p(99.9)=519.17µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=97.07ms min=17.93ms med=96.17ms max=327.92ms p(90)=118.22ms p(95)=124.69ms p(99.9)=157.12ms
     http_reqs......................: 61631   504.199213/s
     iteration_duration.............: avg=97.53ms min=37.25ms med=96.51ms max=360.04ms p(90)=118.55ms p(95)=125ms    p(99.9)=158.55ms
     iterations.....................: 61531   503.381119/s
     success_rate...................: 100.00% ✓ 61531      ✗ 0    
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

     checks.........................: 100.00% ✓ 133035     ✗ 0    
     data_received..................: 3.9 GB  32 MB/s
     data_sent......................: 53 MB   437 kB/s
     http_req_blocked...............: avg=5.33µs   min=1.31µs  med=3.53µs   max=2.98ms   p(90)=5.13µs   p(95)=5.79µs   p(99.9)=237.43µs
     http_req_connecting............: avg=1.56µs   min=0s      med=0s       max=2.94ms   p(90)=0s       p(95)=0s       p(99.9)=201.11µs
     http_req_duration..............: avg=134.83ms min=17.99ms med=131.09ms max=359.36ms p(90)=155.87ms p(95)=169.41ms p(99.9)=322.27ms
       { expected_response:true }...: avg=134.83ms min=17.99ms med=131.09ms max=359.36ms p(90)=155.87ms p(95)=169.41ms p(99.9)=322.27ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 44445
     http_req_receiving.............: avg=84.54µs  min=34.61µs med=77.64µs  max=16.76ms  p(90)=110.32µs p(95)=123.71µs p(99.9)=670.76µs
     http_req_sending...............: avg=18.96µs  min=5.85µs  med=15.67µs  max=12.29ms  p(90)=21.32µs  p(95)=23.26µs  p(99.9)=500.94µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=134.72ms min=17.9ms  med=130.98ms max=359.26ms p(90)=155.76ms p(95)=169.33ms p(99.9)=322.2ms 
     http_reqs......................: 44445   364.2085/s
     iteration_duration.............: avg=135.35ms min=36.74ms med=131.37ms max=359.67ms p(90)=156.15ms p(95)=169.81ms p(99.9)=324.18ms
     iterations.....................: 44345   363.389041/s
     success_rate...................: 100.00% ✓ 44345      ✗ 0    
     vus............................: 21      min=0        max=50 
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

     checks.........................: 100.00% ✓ 99591      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   326 kB/s
     http_req_blocked...............: avg=6.64µs   min=1.19µs  med=3.44µs   max=4.06ms   p(90)=4.83µs   p(95)=5.42µs   p(99.9)=1.37ms  
     http_req_connecting............: avg=2.88µs   min=0s      med=0s       max=4.01ms   p(90)=0s       p(95)=0s       p(99.9)=1.3ms   
     http_req_duration..............: avg=180.07ms min=21.81ms med=179.17ms max=370.72ms p(90)=204.75ms p(95)=208.82ms p(99.9)=275.66ms
       { expected_response:true }...: avg=180.07ms min=21.81ms med=179.17ms max=370.72ms p(90)=204.75ms p(95)=208.82ms p(99.9)=275.66ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33297
     http_req_receiving.............: avg=90.23µs  min=34.59µs med=84.98µs  max=68.45ms  p(90)=114.11µs p(95)=124.53µs p(99.9)=492.73µs
     http_req_sending...............: avg=29.33µs  min=5.31µs  med=16.91µs  max=71.87ms  p(90)=21.56µs  p(95)=23.4µs   p(99.9)=470.19µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=179.95ms min=21.74ms med=179.07ms max=370.29ms p(90)=204.63ms p(95)=208.71ms p(99.9)=275.57ms
     http_reqs......................: 33297   271.696374/s
     iteration_duration.............: avg=180.82ms min=40.37ms med=179.65ms max=385.5ms  p(90)=205.02ms p(95)=209.13ms p(99.9)=284.02ms
     iterations.....................: 33197   270.880396/s
     success_rate...................: 100.00% ✓ 33197      ✗ 0    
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

