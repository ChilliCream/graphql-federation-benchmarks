## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.3 | 3,963 | 3,976 | 3,956 | 0.2% | 118 MB | 30.4 KB |  |
| fusion-net-11 | 16.8.3 | 3,938 | 3,948 | 3,917 | 0.3% | 347 MB | 90.4 KB |  |
| fusion-aot-11 | 16.8.3 | 3,928 | 3,942 | 3,926 | 0.2% | 87 MB | 22.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,924 | 3,935 | 3,920 | 0.2% | 2,301 MB | 600.5 KB |  |
| fusion-fed-net-11 | 16.8.3 | 3,909 | 3,914 | 3,906 | 0.1% | 343 MB | 89.7 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 3,898 | 3,907 | 3,871 | 0.4% | 84 MB | 22.1 KB |  |
| nitro-router-fed | 16.8.3 | 3,878 | 3,886 | 3,869 | 0.2% | 116 MB | 30.6 KB |  |
| hive-router | v0.3.27 | 3,622 | 3,634 | 3,589 | 0.5% | 81 MB | 22.8 KB |  |
| hive-router-nightly | v0.6.2-nightly.790a87bd | 3,589 | 3,598 | 3,562 | 0.4% | 80 MB | 22.9 KB |  |
| caliban | 3.2.1 | 1,725 | 1,728 | 1,722 | 0.1% | 6,044 MB | 3,587.6 KB |  |
| grafbase | 0.53.5 | 1,588 | 1,603 | 1,582 | 0.5% | 100 MB | 64.4 KB |  |
| cosmo | 0.382.0 | 1,455 | 1,456 | 1,449 | 0.3% | 158 MB | 111.4 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,003 | 1,005 | 1,000 | 0.2% | 2,495 MB | 2,547.3 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.565184b0 | 578 | 579 | 578 | 0.1% | 172 MB | 305.3 KB |  |
| apollo-router | v2.19.2 | 555 | 555 | 554 | 0.1% | 187 MB | 344.7 KB |  |
| hive-gateway | 3.3.0 | 394 | 394 | 393 | 0.1% | 2,920 MB | 7,590.0 KB |  |
| apollo-gateway | 2.14.5 | 268 | 269 | 268 | 0.2% | 2,062 MB | 7,880.4 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1437468     ✗ 0     
     data_received..................: 42 GB   347 MB/s
     data_sent......................: 576 MB  4.8 MB/s
     http_req_blocked...............: avg=2.75µs  min=852ns   med=2.17µs  max=5.56ms   p(90)=3.39µs  p(95)=4.05µs   p(99.9)=28.27µs
     http_req_connecting............: avg=230ns   min=0s      med=0s      max=5.21ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.32ms min=7.96ms  med=11.8ms  max=281.67ms p(90)=15.15ms p(95)=16.6ms   p(99.9)=24.22ms
       { expected_response:true }...: avg=12.32ms min=7.96ms  med=11.8ms  max=281.67ms p(90)=15.15ms p(95)=16.6ms   p(99.9)=24.22ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 479256
     http_req_receiving.............: avg=71.94µs min=23.38µs med=44.25µs max=127.76ms p(90)=92.01µs p(95)=189.7µs  p(99.9)=2ms    
     http_req_sending...............: avg=33.83µs min=4.36µs  med=8.2µs   max=203.28ms p(90)=15.83µs p(95)=100.37µs p(99.9)=2.05ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.21ms min=7.91ms  med=11.71ms max=270.41ms p(90)=15.01ms p(95)=16.44ms  p(99.9)=24.01ms
     http_reqs......................: 479256  3963.196277/s
     iteration_duration.............: avg=12.51ms min=8.11ms  med=11.99ms max=292.13ms p(90)=15.35ms p(95)=16.8ms   p(99.9)=24.47ms
     iterations.....................: 479156  3962.36933/s
     success_rate...................: 100.00% ✓ 479156      ✗ 0     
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

     checks.........................: 100.00% ✓ 1428474     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 572 MB  4.7 MB/s
     http_req_blocked...............: avg=2.7µs   min=792ns   med=1.86µs  max=8.62ms   p(90)=3.01µs  p(95)=3.68µs   p(99.9)=26.25µs
     http_req_connecting............: avg=479ns   min=0s      med=0s      max=8.56ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.39ms min=7.78ms  med=11.91ms max=276.69ms p(90)=15.23ms p(95)=16.55ms  p(99.9)=23.92ms
       { expected_response:true }...: avg=12.39ms min=7.78ms  med=11.91ms max=276.69ms p(90)=15.23ms p(95)=16.55ms  p(99.9)=23.92ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 476258
     http_req_receiving.............: avg=68.55µs min=23.71µs med=42.44µs max=61.27ms  p(90)=89.05µs p(95)=178.19µs p(99.9)=2.05ms 
     http_req_sending...............: avg=33.16µs min=4.24µs  med=7.84µs  max=163.44ms p(90)=16.1µs  p(95)=96.4µs   p(99.9)=1.96ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.29ms min=7.7ms   med=11.82ms max=251.85ms p(90)=15.1ms  p(95)=16.4ms   p(99.9)=23.67ms
     http_reqs......................: 476258  3938.42779/s
     iteration_duration.............: avg=12.59ms min=7.91ms  med=12.1ms  max=292.66ms p(90)=15.42ms p(95)=16.74ms  p(99.9)=24.14ms
     iterations.....................: 476158  3937.600837/s
     success_rate...................: 100.00% ✓ 476158      ✗ 0     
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

     checks.........................: 100.00% ✓ 1424781     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 571 MB  4.7 MB/s
     http_req_blocked...............: avg=2.72µs  min=841ns   med=2.17µs  max=4.01ms   p(90)=3.35µs  p(95)=3.99µs   p(99.9)=29.29µs
     http_req_connecting............: avg=192ns   min=0s      med=0s      max=3.97ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.43ms min=7.85ms  med=11.89ms max=296.12ms p(90)=15.41ms p(95)=16.83ms  p(99.9)=24.54ms
       { expected_response:true }...: avg=12.43ms min=7.85ms  med=11.89ms max=296.12ms p(90)=15.41ms p(95)=16.83ms  p(99.9)=24.54ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 475027
     http_req_receiving.............: avg=72.33µs min=24.45µs med=44.86µs max=73.25ms  p(90)=90.35µs p(95)=185.85µs p(99.9)=2.14ms 
     http_req_sending...............: avg=33.64µs min=4.45µs  med=8.35µs  max=102.07ms p(90)=15.87µs p(95)=99.06µs  p(99.9)=2.09ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.32ms min=7.81ms  med=11.8ms  max=295.45ms p(90)=15.27ms p(95)=16.67ms  p(99.9)=24.31ms
     http_reqs......................: 475027  3928.149445/s
     iteration_duration.............: avg=12.62ms min=8.03ms  med=12.08ms max=317.25ms p(90)=15.61ms p(95)=17.03ms  p(99.9)=24.75ms
     iterations.....................: 474927  3927.322513/s
     success_rate...................: 100.00% ✓ 474927      ✗ 0     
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

     checks.........................: 100.00% ✓ 1423635     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.35µs  min=772ns   med=1.84µs  max=3.4ms    p(90)=2.98µs  p(95)=3.62µs  p(99.9)=26.24µs
     http_req_connecting............: avg=177ns   min=0s      med=0s      max=3.33ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=12.44ms min=7.88ms  med=11.98ms max=290.72ms p(90)=15.14ms p(95)=16.43ms p(99.9)=23.84ms
       { expected_response:true }...: avg=12.44ms min=7.88ms  med=11.98ms max=290.72ms p(90)=15.14ms p(95)=16.43ms p(99.9)=23.84ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474645
     http_req_receiving.............: avg=79.9µs  min=22.85µs med=42.02µs max=256.2ms  p(90)=88.12µs p(95)=182.5µs p(99.9)=2.07ms 
     http_req_sending...............: avg=31.86µs min=4.11µs  med=7.96µs  max=225.39ms p(90)=15.72µs p(95)=96.72µs p(99.9)=1.78ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=12.33ms min=7.82ms  med=11.89ms max=135.85ms p(90)=15ms    p(95)=16.28ms p(99.9)=23.56ms
     http_reqs......................: 474645  3924.688485/s
     iteration_duration.............: avg=12.63ms min=8.06ms  med=12.16ms max=302.61ms p(90)=15.33ms p(95)=16.62ms p(99.9)=24.05ms
     iterations.....................: 474545  3923.861617/s
     success_rate...................: 100.00% ✓ 474545      ✗ 0     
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

     checks.........................: 100.00% ✓ 1418163     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.37µs  min=792ns   med=1.81µs  max=8.27ms   p(90)=2.9µs   p(95)=3.53µs   p(99.9)=23.08µs
     http_req_connecting............: avg=200ns   min=0s      med=0s      max=3.99ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.49ms min=7.9ms   med=12.01ms max=285.92ms p(90)=15.36ms p(95)=16.66ms  p(99.9)=23.88ms
       { expected_response:true }...: avg=12.49ms min=7.9ms   med=12.01ms max=285.92ms p(90)=15.36ms p(95)=16.66ms  p(99.9)=23.88ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472821
     http_req_receiving.............: avg=68.88µs min=23.48µs med=42.72µs max=179.39ms p(90)=87.82µs p(95)=176.76µs p(99.9)=2.03ms 
     http_req_sending...............: avg=31.69µs min=4.03µs  med=7.74µs  max=160.31ms p(90)=14.75µs p(95)=92.39µs  p(99.9)=1.93ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.39ms min=7.84ms  med=11.92ms max=285.47ms p(90)=15.24ms p(95)=16.52ms  p(99.9)=23.66ms
     http_reqs......................: 472821  3909.967094/s
     iteration_duration.............: avg=12.68ms min=8.03ms  med=12.2ms  max=295.12ms p(90)=15.55ms p(95)=16.85ms  p(99.9)=24.13ms
     iterations.....................: 472721  3909.140149/s
     success_rate...................: 100.00% ✓ 472721      ✗ 0     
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

     checks.........................: 100.00% ✓ 1413897     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=2.66µs  min=861ns   med=2.2µs   max=4.5ms    p(90)=3.48µs  p(95)=4.18µs   p(99.9)=29.29µs
     http_req_connecting............: avg=103ns   min=0s      med=0s      max=2.69ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.52ms min=7.86ms  med=11.99ms max=298.24ms p(90)=15.53ms p(95)=16.97ms  p(99.9)=25.27ms
       { expected_response:true }...: avg=12.52ms min=7.86ms  med=11.99ms max=298.24ms p(90)=15.53ms p(95)=16.97ms  p(99.9)=25.27ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471399
     http_req_receiving.............: avg=85.32µs min=22.75µs med=44.76µs max=271.09ms p(90)=92.27µs p(95)=188.26µs p(99.9)=2.26ms 
     http_req_sending...............: avg=33.7µs  min=4.52µs  med=8.49µs  max=30.8ms   p(90)=16.93µs p(95)=99.78µs  p(99.9)=2.14ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.4ms  min=7.78ms  med=11.9ms  max=72.16ms  p(90)=15.39ms p(95)=16.81ms  p(99.9)=24.98ms
     http_reqs......................: 471399  3898.034198/s
     iteration_duration.............: avg=12.72ms min=8.03ms  med=12.19ms max=306.77ms p(90)=15.73ms p(95)=17.17ms  p(99.9)=25.49ms
     iterations.....................: 471299  3897.20729/s
     success_rate...................: 100.00% ✓ 471299      ✗ 0     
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

     checks.........................: 100.00% ✓ 1406934     ✗ 0     
     data_received..................: 41 GB   339 MB/s
     data_sent......................: 564 MB  4.7 MB/s
     http_req_blocked...............: avg=2.43µs  min=791ns   med=1.89µs  max=3.88ms   p(90)=3.04µs  p(95)=3.73µs   p(99.9)=24.28µs
     http_req_connecting............: avg=199ns   min=0s      med=0s      max=3.82ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.59ms min=7.97ms  med=12.1ms  max=281.67ms p(90)=15.48ms p(95)=16.8ms   p(99.9)=24.46ms
       { expected_response:true }...: avg=12.59ms min=7.97ms  med=12.1ms  max=281.67ms p(90)=15.48ms p(95)=16.8ms   p(99.9)=24.46ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 469078
     http_req_receiving.............: avg=70.71µs min=24.06µs med=43.94µs max=114.78ms p(90)=91.74µs p(95)=179.74µs p(99.9)=2.01ms 
     http_req_sending...............: avg=33.01µs min=4.31µs  med=7.95µs  max=208.97ms p(90)=16.2µs  p(95)=95.32µs  p(99.9)=1.93ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.48ms min=7.92ms  med=12ms    max=281.35ms p(90)=15.36ms p(95)=16.66ms  p(99.9)=24.14ms
     http_reqs......................: 469078  3878.860452/s
     iteration_duration.............: avg=12.78ms min=8.12ms  med=12.29ms max=291.46ms p(90)=15.68ms p(95)=17ms     p(99.9)=24.67ms
     iterations.....................: 468978  3878.033541/s
     success_rate...................: 100.00% ✓ 468978      ✗ 0     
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

     checks.........................: 100.00% ✓ 1314114     ✗ 0     
     data_received..................: 38 GB   317 MB/s
     data_sent......................: 527 MB  4.4 MB/s
     http_req_blocked...............: avg=2.45µs  min=781ns   med=1.93µs  max=3.59ms   p(90)=3.07µs  p(95)=3.7µs    p(99.9)=25.28µs
     http_req_connecting............: avg=193ns   min=0s      med=0s      max=3.55ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.5ms  min=8.21ms  med=13.09ms max=294.54ms p(90)=16.45ms p(95)=17.63ms  p(99.9)=24.96ms
       { expected_response:true }...: avg=13.5ms  min=8.21ms  med=13.09ms max=294.54ms p(90)=16.45ms p(95)=17.63ms  p(99.9)=24.96ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 438138
     http_req_receiving.............: avg=66.03µs min=23.62µs med=42.99µs max=132.54ms p(90)=85.76µs p(95)=164.98µs p(99.9)=1.55ms 
     http_req_sending...............: avg=31.58µs min=4.45µs  med=8.18µs  max=145.26ms p(90)=15.32µs p(95)=93.48µs  p(99.9)=1.67ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.4ms  min=8.15ms  med=13ms    max=294.08ms p(90)=16.34ms p(95)=17.52ms  p(99.9)=24.73ms
     http_reqs......................: 438138  3622.556518/s
     iteration_duration.............: avg=13.68ms min=8.35ms  med=13.28ms max=305.51ms p(90)=16.63ms p(95)=17.82ms  p(99.9)=25.2ms 
     iterations.....................: 438038  3621.729711/s
     success_rate...................: 100.00% ✓ 438038      ✗ 0     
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

     checks.........................: 100.00% ✓ 1302042     ✗ 0     
     data_received..................: 38 GB   314 MB/s
     data_sent......................: 522 MB  4.3 MB/s
     http_req_blocked...............: avg=2.84µs  min=932ns   med=2.28µs  max=4.29ms   p(90)=3.61µs  p(95)=4.31µs   p(99.9)=31.51µs
     http_req_connecting............: avg=217ns   min=0s      med=0s      max=4.24ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.61ms min=8.12ms  med=13.16ms max=284.62ms p(90)=16.73ms p(95)=18.06ms  p(99.9)=25.25ms
       { expected_response:true }...: avg=13.61ms min=8.12ms  med=13.16ms max=284.62ms p(90)=16.73ms p(95)=18.06ms  p(99.9)=25.25ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 434114
     http_req_receiving.............: avg=74.11µs min=23.49µs med=46.14µs max=135.52ms p(90)=96.47µs p(95)=192.1µs  p(99.9)=2ms    
     http_req_sending...............: avg=34.22µs min=4.43µs  med=8.65µs  max=143.27ms p(90)=17.04µs p(95)=104.66µs p(99.9)=1.9ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.51ms min=8.07ms  med=13.06ms max=284.13ms p(90)=16.6ms  p(95)=17.91ms  p(99.9)=24.96ms
     http_reqs......................: 434114  3589.180027/s
     iteration_duration.............: avg=13.81ms min=8.27ms  med=13.35ms max=293ms    p(90)=16.92ms p(95)=18.25ms  p(99.9)=25.48ms
     iterations.....................: 434014  3588.353245/s
     success_rate...................: 100.00% ✓ 434014      ✗ 0     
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

     checks.........................: 100.00% ✓ 630702      ✗ 0     
     data_received..................: 18 GB   151 MB/s
     data_sent......................: 253 MB  2.1 MB/s
     http_req_blocked...............: avg=3.16µs  min=852ns   med=2.33µs  max=3.35ms   p(90)=4.4µs    p(95)=5.3µs    p(99.9)=31.61µs 
     http_req_connecting............: avg=405ns   min=0s      med=0s      max=3.31ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=28.31ms min=18.38ms med=27.84ms max=292.34ms p(90)=32.55ms  p(95)=34.32ms  p(99.9)=45.89ms 
       { expected_response:true }...: avg=28.31ms min=18.38ms med=27.84ms max=292.34ms p(90)=32.55ms  p(95)=34.32ms  p(99.9)=45.89ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 210334
     http_req_receiving.............: avg=74.37µs min=24.69µs med=57.02µs max=191.57ms p(90)=103.59µs p(95)=129.35µs p(99.9)=986.43µs
     http_req_sending...............: avg=24.44µs min=4.47µs  med=10.27µs max=153.04ms p(90)=19.09µs  p(95)=24.84µs  p(99.9)=857.63µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.21ms min=18.33ms med=27.74ms max=281.3ms  p(90)=32.45ms  p(95)=34.21ms  p(99.9)=45.79ms 
     http_reqs......................: 210334  1725.216862/s
     iteration_duration.............: avg=28.53ms min=19.14ms med=28.05ms max=301.45ms p(90)=32.76ms  p(95)=34.52ms  p(99.9)=46.21ms 
     iterations.....................: 210234  1724.396634/s
     success_rate...................: 100.00% ✓ 210234      ✗ 0     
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

     checks.........................: 100.00% ✓ 580425      ✗ 0     
     data_received..................: 17 GB   139 MB/s
     data_sent......................: 233 MB  1.9 MB/s
     http_req_blocked...............: avg=3.2µs   min=791ns   med=2.17µs  max=3.69ms   p(90)=4.34µs   p(95)=5.24µs   p(99.9)=36.17µs
     http_req_connecting............: avg=481ns   min=0s      med=0s      max=3.55ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.76ms min=17.64ms med=30.43ms max=287.06ms p(90)=35.61ms  p(95)=37.11ms  p(99.9)=44.34ms
       { expected_response:true }...: avg=30.76ms min=17.64ms med=30.43ms max=287.06ms p(90)=35.61ms  p(95)=37.11ms  p(99.9)=44.34ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 193575
     http_req_receiving.............: avg=77.7µs  min=25.78µs med=53.93µs max=98.52ms  p(90)=114.75µs p(95)=153.15µs p(99.9)=1.29ms 
     http_req_sending...............: avg=27.25µs min=4.11µs  med=9.21µs  max=177.56ms p(90)=21.22µs  p(95)=31.75µs  p(99.9)=1.09ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.65ms min=17.55ms med=30.33ms max=278ms    p(90)=35.5ms   p(95)=37ms     p(99.9)=44.13ms
     http_reqs......................: 193575  1588.109688/s
     iteration_duration.............: avg=31ms    min=20.47ms med=30.66ms max=318.09ms p(90)=35.83ms  p(95)=37.32ms  p(99.9)=44.61ms
     iterations.....................: 193475  1587.289277/s
     success_rate...................: 100.00% ✓ 193475      ✗ 0     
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

     checks.........................: 100.00% ✓ 532302      ✗ 0     
     data_received..................: 16 GB   127 MB/s
     data_sent......................: 213 MB  1.7 MB/s
     http_req_blocked...............: avg=3.47µs  min=971ns   med=2.61µs  max=3.99ms   p(90)=4.25µs  p(95)=5.03µs   p(99.9)=36.49µs 
     http_req_connecting............: avg=528ns   min=0s      med=0s      max=3.95ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.59ms min=17.67ms med=32.93ms max=301ms    p(90)=40.38ms p(95)=42.77ms  p(99.9)=53.86ms 
       { expected_response:true }...: avg=33.59ms min=17.67ms med=32.93ms max=301ms    p(90)=40.38ms p(95)=42.77ms  p(99.9)=53.86ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 177534
     http_req_receiving.............: avg=73.75µs min=26.5µs  med=61.24µs max=41.6ms   p(90)=99.98µs p(95)=118.39µs p(99.9)=749.26µs
     http_req_sending...............: avg=24.71µs min=4.78µs  med=10.95µs max=170.42ms p(90)=17.91µs p(95)=22.24µs  p(99.9)=803.1µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.49ms min=17.56ms med=32.84ms max=300.58ms p(90)=40.29ms p(95)=42.67ms  p(99.9)=53.63ms 
     http_reqs......................: 177534  1455.994541/s
     iteration_duration.............: avg=33.8ms  min=19.72ms med=33.14ms max=309.68ms p(90)=40.58ms p(95)=42.97ms  p(99.9)=54.17ms 
     iterations.....................: 177434  1455.17442/s
     success_rate...................: 100.00% ✓ 177434      ✗ 0     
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

     checks.........................: 100.00% ✓ 364437      ✗ 0     
     data_received..................: 11 GB   88 MB/s
     data_sent......................: 146 MB  1.2 MB/s
     http_req_blocked...............: avg=4.6µs   min=982ns   med=2.4µs   max=122.61ms p(90)=3.96µs  p(95)=4.59µs   p(99.9)=36.59µs 
     http_req_connecting............: avg=869ns   min=0s      med=0s      max=4.41ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=49.14ms min=9.92ms  med=44.46ms max=292.08ms p(90)=66.55ms p(95)=73.78ms  p(99.9)=138.21ms
       { expected_response:true }...: avg=49.14ms min=9.92ms  med=44.46ms max=292.08ms p(90)=66.55ms p(95)=73.78ms  p(99.9)=138.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 121579
     http_req_receiving.............: avg=69.07µs min=27.07µs med=59.66µs max=81.25ms  p(90)=92.43µs p(95)=104.95µs p(99.9)=583.88µs
     http_req_sending...............: avg=17.23µs min=4.71µs  med=11.22µs max=76.89ms  p(90)=17.02µs p(95)=19.4µs   p(99.9)=618.36µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=49.05ms min=9.81ms  med=44.38ms max=291.54ms p(90)=66.47ms p(95)=73.69ms  p(99.9)=138.1ms 
     http_reqs......................: 121579  1003.643643/s
     iteration_duration.............: avg=49.38ms min=18.21ms med=44.67ms max=316.97ms p(90)=66.76ms p(95)=74.01ms  p(99.9)=138.89ms
     iterations.....................: 121479  1002.818135/s
     success_rate...................: 100.00% ✓ 121479      ✗ 0     
     vus............................: 50      min=0         max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 211629     ✗ 0    
     data_received..................: 6.2 GB  51 MB/s
     data_sent......................: 85 MB   695 kB/s
     http_req_blocked...............: avg=4.82µs  min=1.17µs  med=3.19µs  max=4.23ms   p(90)=4.61µs   p(95)=5.2µs    p(99.9)=45.02µs 
     http_req_connecting............: avg=1.4µs   min=0s      med=0s      max=4.18ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=84.72ms min=18.92ms med=83.51ms max=326.38ms p(90)=104.15ms p(95)=110.77ms p(99.9)=141.64ms
       { expected_response:true }...: avg=84.72ms min=18.92ms med=83.51ms max=326.38ms p(90)=104.15ms p(95)=110.77ms p(99.9)=141.64ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 70643
     http_req_receiving.............: avg=81.69µs min=31.15µs med=74.94µs max=60.84ms  p(90)=105.79µs p(95)=116.94µs p(99.9)=512.76µs
     http_req_sending...............: avg=23.38µs min=5.26µs  med=15.18µs max=134.9ms  p(90)=20.21µs  p(95)=22.23µs  p(99.9)=558.01µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=84.61ms min=18.85ms med=83.41ms max=324.53ms p(90)=104.04ms p(95)=110.65ms p(99.9)=141.22ms
     http_reqs......................: 70643   578.528343/s
     iteration_duration.............: avg=85.06ms min=26.23ms med=83.77ms max=335.36ms p(90)=104.41ms p(95)=111.04ms p(99.9)=143.36ms
     iterations.....................: 70543   577.709396/s
     success_rate...................: 100.00% ✓ 70543      ✗ 0    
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

     checks.........................: 100.00% ✓ 203319     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 82 MB   667 kB/s
     http_req_blocked...............: avg=4.29µs  min=972ns   med=2.85µs  max=3.36ms   p(90)=4.32µs   p(95)=4.87µs   p(99.9)=46.17µs 
     http_req_connecting............: avg=1.23µs  min=0s      med=0s      max=3.33ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=88.19ms min=19.39ms med=87.35ms max=330.16ms p(90)=105.07ms p(95)=110.61ms p(99.9)=139.6ms 
       { expected_response:true }...: avg=88.19ms min=19.39ms med=87.35ms max=330.16ms p(90)=105.07ms p(95)=110.61ms p(99.9)=139.6ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 67873
     http_req_receiving.............: avg=75.52µs min=26.04µs med=68.16µs max=69.41ms  p(90)=102.24µs p(95)=115.22µs p(99.9)=578.12µs
     http_req_sending...............: avg=24.39µs min=4.68µs  med=13.61µs max=144.89ms p(90)=19.6µs   p(95)=21.7µs   p(99.9)=542.51µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=88.09ms min=19.3ms  med=87.26ms max=330.07ms p(90)=104.97ms p(95)=110.49ms p(99.9)=138.08ms
     http_reqs......................: 67873   555.507579/s
     iteration_duration.............: avg=88.54ms min=22.29ms med=87.6ms  max=339.41ms p(90)=105.32ms p(95)=110.84ms p(99.9)=140.32ms
     iterations.....................: 67773   554.689127/s
     success_rate...................: 100.00% ✓ 67773      ✗ 0    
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

     checks.........................: 100.00% ✓ 144006     ✗ 0    
     data_received..................: 4.2 GB  35 MB/s
     data_sent......................: 58 MB   473 kB/s
     http_req_blocked...............: avg=8.52µs   min=1.06µs  med=2.34µs   max=8.81ms   p(90)=3.86µs   p(95)=4.42µs   p(99.9)=2ms     
     http_req_connecting............: avg=5.76µs   min=0s      med=0s       max=8.79ms   p(90)=0s       p(95)=0s       p(99.9)=1.72ms  
     http_req_duration..............: avg=124.59ms min=17.76ms med=119.59ms max=337.73ms p(90)=142.63ms p(95)=154.65ms p(99.9)=295.99ms
       { expected_response:true }...: avg=124.59ms min=17.76ms med=119.59ms max=337.73ms p(90)=142.63ms p(95)=154.65ms p(99.9)=295.99ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 48102
     http_req_receiving.............: avg=128.55µs min=29.89µs med=63.92µs  max=144.59ms p(90)=99.21µs  p(95)=111.48µs p(99.9)=1.33ms  
     http_req_sending...............: avg=17.33µs  min=5.09µs  med=11.82µs  max=31.64ms  p(90)=18.18µs  p(95)=20.07µs  p(99.9)=555.53µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=124.44ms min=17.66ms med=119.5ms  max=337.61ms p(90)=142.51ms p(95)=154.52ms p(99.9)=294.82ms
     http_reqs......................: 48102   394.262556/s
     iteration_duration.............: avg=125.04ms min=32.47ms med=119.84ms max=337.97ms p(90)=142.88ms p(95)=154.9ms  p(99.9)=297.5ms 
     iterations.....................: 48002   393.442917/s
     success_rate...................: 100.00% ✓ 48002      ✗ 0    
     vus............................: 8       min=0        max=50 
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

     checks.........................: 100.00% ✓ 98274      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   322 kB/s
     http_req_blocked...............: avg=6.32µs   min=1.12µs  med=2.87µs   max=4.41ms   p(90)=4.12µs   p(95)=4.64µs   p(99.9)=1.49ms  
     http_req_connecting............: avg=3.24µs   min=0s      med=0s       max=4.36ms   p(90)=0s       p(95)=0s       p(99.9)=1.46ms  
     http_req_duration..............: avg=182.48ms min=22.61ms med=182.24ms max=375.33ms p(90)=222.38ms p(95)=227.68ms p(99.9)=298.39ms
       { expected_response:true }...: avg=182.48ms min=22.61ms med=182.24ms max=375.33ms p(90)=222.38ms p(95)=227.68ms p(99.9)=298.39ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 32858
     http_req_receiving.............: avg=91.58µs  min=30.12µs med=82.82µs  max=138.83ms p(90)=111.83µs p(95)=121.88µs p(99.9)=542.96µs
     http_req_sending...............: avg=29.5µs   min=5.36µs  med=16.11µs  max=131.74ms p(90)=20.25µs  p(95)=22.03µs  p(99.9)=479.36µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=182.36ms min=22.54ms med=182.15ms max=374.76ms p(90)=222.26ms p(95)=227.56ms p(99.9)=298.06ms
     http_reqs......................: 32858   268.08141/s
     iteration_duration.............: avg=183.25ms min=55.93ms med=182.9ms  max=387.71ms p(90)=222.65ms p(95)=227.95ms p(99.9)=300.91ms
     iterations.....................: 32758   267.265532/s
     success_rate...................: 100.00% ✓ 32758      ✗ 0    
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

