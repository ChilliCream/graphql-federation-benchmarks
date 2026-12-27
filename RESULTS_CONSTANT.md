## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-aot-11 | 16.8.3 | 6,019 | 6,086 | 6,002 | 0.6% | 81 MB | 13.8 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 6,014 | 6,051 | 5,998 | 0.3% | 83 MB | 14.1 KB |  |
| nitro-router | 16.8.3 | 5,980 | 6,035 | 5,958 | 0.5% | 110 MB | 18.8 KB |  |
| nitro-router-fed | 16.8.3 | 5,962 | 5,976 | 5,940 | 0.2% | 108 MB | 18.5 KB |  |
| fusion-net-11 | 16.8.3 | 5,958 | 6,001 | 5,917 | 0.5% | 331 MB | 56.9 KB |  |
| fusion-fed-net-11 | 16.8.3 | 5,930 | 5,953 | 5,904 | 0.3% | 347 MB | 60.0 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,444 | 5,520 | 5,418 | 0.7% | 2,306 MB | 433.8 KB |  |
| hive-router-nightly | v0.6.2-nightly.790a87bd | 5,392 | 5,408 | 5,383 | 0.2% | 82 MB | 15.5 KB |  |
| hive-router | v0.3.27 | 5,323 | 5,387 | 5,311 | 0.6% | 84 MB | 16.1 KB |  |
| grafbase | 0.53.5 | 2,076 | 2,083 | 2,050 | 0.7% | 101 MB | 49.6 KB |  |
| caliban | 3.2.1 | 1,723 | 1,726 | 1,721 | 0.1% | 6,730 MB | 3,999.7 KB |  |
| cosmo | 0.382.0 | 1,524 | 1,527 | 1,523 | 0.1% | 180 MB | 120.8 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,060 | 1,065 | 1,058 | 0.3% | 2,522 MB | 2,436.2 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.0395b421 | 545 | 546 | 543 | 0.2% | 176 MB | 330.8 KB |  |
| apollo-router | v2.19.2 | 514 | 516 | 514 | 0.2% | 181 MB | 361.2 KB |  |
| hive-gateway | 3.3.0 | 398 | 399 | 387 | 1.5% | 2,982 MB | 7,671.6 KB |  |
| apollo-gateway | 2.14.5 | 280 | 281 | 279 | 0.3% | 2,059 MB | 7,529.6 KB |  |


### Details

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2168463     ✗ 0     
     data_received..................: 63 GB   527 MB/s
     data_sent......................: 869 MB  7.2 MB/s
     http_req_blocked...............: avg=2.8µs    min=861ns    med=2.23µs  max=7.26ms   p(90)=3.33µs  p(95)=3.93µs   p(99.9)=31.87µs
     http_req_connecting............: avg=115ns    min=0s       med=0s      max=3.3ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.09ms   min=619.88µs med=7.13ms  max=296.52ms p(90)=13.89ms p(95)=16.99ms  p(99.9)=29.6ms 
       { expected_response:true }...: avg=8.09ms   min=619.88µs med=7.13ms  max=296.52ms p(90)=13.89ms p(95)=16.99ms  p(99.9)=29.6ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 722921
     http_req_receiving.............: avg=115.22µs min=25.13µs  med=46.37µs max=266.3ms  p(90)=85.67µs p(95)=187.68µs p(99.9)=8.35ms 
     http_req_sending...............: avg=47.13µs  min=4.32µs   med=8.32µs  max=45.96ms  p(90)=13.33µs p(95)=93.45µs  p(99.9)=6.29ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.93ms   min=570.54µs med=7.01ms  max=99.76ms  p(90)=13.61ms p(95)=16.64ms  p(99.9)=29.03ms
     http_reqs......................: 722921  6019.937075/s
     iteration_duration.............: avg=8.29ms   min=894.73µs med=7.32ms  max=318.4ms  p(90)=14.11ms p(95)=17.21ms  p(99.9)=29.94ms
     iterations.....................: 722821  6019.104351/s
     success_rate...................: 100.00% ✓ 722821      ✗ 0     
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

     checks.........................: 100.00% ✓ 2166390     ✗ 0     
     data_received..................: 63 GB   526 MB/s
     data_sent......................: 868 MB  7.2 MB/s
     http_req_blocked...............: avg=4.11µs   min=882ns    med=2.2µs   max=98.41ms  p(90)=3.24µs  p(95)=3.82µs   p(99.9)=31.43µs
     http_req_connecting............: avg=1.43µs   min=0s       med=0s      max=98.31ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.09ms   min=634.83µs med=7.14ms  max=243.12ms p(90)=13.88ms p(95)=16.92ms  p(99.9)=29.95ms
       { expected_response:true }...: avg=8.09ms   min=634.83µs med=7.14ms  max=243.12ms p(90)=13.88ms p(95)=16.92ms  p(99.9)=29.95ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 722230
     http_req_receiving.............: avg=110.34µs min=24.84µs  med=47.18µs max=138.31ms p(90)=85.92µs p(95)=186.08µs p(99.9)=8.73ms 
     http_req_sending...............: avg=50.91µs  min=4.32µs   med=8.26µs  max=159.15ms p(90)=13.15µs p(95)=93.93µs  p(99.9)=6.61ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.93ms   min=592.27µs med=7.03ms  max=186.56ms p(90)=13.59ms p(95)=16.57ms  p(99.9)=29.2ms 
     http_reqs......................: 722230  6014.317097/s
     iteration_duration.............: avg=8.29ms   min=914.1µs  med=7.33ms  max=278.49ms p(90)=14.1ms  p(95)=17.15ms  p(99.9)=30.35ms
     iterations.....................: 722130  6013.484354/s
     success_rate...................: 100.00% ✓ 722130      ✗ 0     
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

     checks.........................: 100.00% ✓ 2154384     ✗ 0     
     data_received..................: 63 GB   523 MB/s
     data_sent......................: 863 MB  7.2 MB/s
     http_req_blocked...............: avg=2.28µs  min=771ns    med=1.82µs  max=6.81ms   p(90)=2.75µs  p(95)=3.27µs   p(99.9)=24.72µs
     http_req_connecting............: avg=124ns   min=0s       med=0s      max=3.98ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.15ms  min=627.76µs med=7.23ms  max=273.13ms p(90)=13.64ms p(95)=16.87ms  p(99.9)=29.49ms
       { expected_response:true }...: avg=8.15ms  min=627.76µs med=7.23ms  max=273.13ms p(90)=13.64ms p(95)=16.87ms  p(99.9)=29.49ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 718228
     http_req_receiving.............: avg=93.62µs min=23.78µs  med=45.08µs max=171.99ms p(90)=79.05µs p(95)=175.92µs p(99.9)=6.55ms 
     http_req_sending...............: avg=41.43µs min=4.07µs   med=7.84µs  max=251.28ms p(90)=12.52µs p(95)=89.9µs   p(99.9)=5.11ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.02ms  min=587.73µs med=7.12ms  max=264.22ms p(90)=13.4ms  p(95)=16.59ms  p(99.9)=29.05ms
     http_reqs......................: 718228  5980.596225/s
     iteration_duration.............: avg=8.34ms  min=880.06µs med=7.41ms  max=312.42ms p(90)=13.84ms p(95)=17.09ms  p(99.9)=29.8ms 
     iterations.....................: 718128  5979.763537/s
     success_rate...................: 100.00% ✓ 718128      ✗ 0     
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

     checks.........................: 100.00% ✓ 2147829     ✗ 0     
     data_received..................: 63 GB   522 MB/s
     data_sent......................: 861 MB  7.2 MB/s
     http_req_blocked...............: avg=2.84µs   min=882ns    med=2.31µs  max=9.15ms   p(90)=3.4µs   p(95)=4µs      p(99.9)=31.01µs
     http_req_connecting............: avg=139ns    min=0s       med=0s      max=3.8ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.17ms   min=670.13µs med=7.19ms  max=274.58ms p(90)=13.88ms p(95)=17.12ms  p(99.9)=29.98ms
       { expected_response:true }...: avg=8.17ms   min=670.13µs med=7.19ms  max=274.58ms p(90)=13.88ms p(95)=17.12ms  p(99.9)=29.98ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 716043
     http_req_receiving.............: avg=106.77µs min=26.2µs   med=46.43µs max=123.82ms p(90)=85.14µs p(95)=185.28µs p(99.9)=8.15ms 
     http_req_sending...............: avg=47.22µs  min=4.28µs   med=8.41µs  max=243.51ms p(90)=13.4µs  p(95)=94.08µs  p(99.9)=6.04ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.01ms   min=596.14µs med=7.07ms  max=270.02ms p(90)=13.6ms  p(95)=16.79ms  p(99.9)=29.32ms
     http_reqs......................: 716043  5962.494288/s
     iteration_duration.............: avg=8.37ms   min=900.74µs med=7.37ms  max=284.95ms p(90)=14.09ms p(95)=17.34ms  p(99.9)=30.27ms
     iterations.....................: 715943  5961.661587/s
     success_rate...................: 100.00% ✓ 715943      ✗ 0     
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

     checks.........................: 100.00% ✓ 2146263     ✗ 0     
     data_received..................: 63 GB   521 MB/s
     data_sent......................: 860 MB  7.2 MB/s
     http_req_blocked...............: avg=2.8µs    min=841ns    med=2.21µs max=8.14ms   p(90)=3.3µs   p(95)=3.9µs    p(99.9)=32.47µs
     http_req_connecting............: avg=136ns    min=0s       med=0s     max=3.53ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.17ms   min=624.24µs med=7.21ms max=270.83ms p(90)=14.01ms p(95)=17.09ms  p(99.9)=30.06ms
       { expected_response:true }...: avg=8.17ms   min=624.24µs med=7.21ms max=270.83ms p(90)=14.01ms p(95)=17.09ms  p(99.9)=30.06ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 715521
     http_req_receiving.............: avg=110.88µs min=24.72µs  med=47.3µs max=119.64ms p(90)=87.08µs p(95)=188.05µs p(99.9)=8.65ms 
     http_req_sending...............: avg=47.46µs  min=4.11µs   med=8.22µs max=144.77ms p(90)=13.23µs p(95)=93.49µs  p(99.9)=6.34ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.01ms   min=556.35µs med=7.09ms max=270.45ms p(90)=13.73ms p(95)=16.75ms  p(99.9)=29.34ms
     http_reqs......................: 715521  5958.31919/s
     iteration_duration.............: avg=8.37ms   min=832.5µs  med=7.4ms  max=280.32ms p(90)=14.23ms p(95)=17.32ms  p(99.9)=30.34ms
     iterations.....................: 715421  5957.486465/s
     success_rate...................: 100.00% ✓ 715421      ✗ 0     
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

     checks.........................: 100.00% ✓ 2136210     ✗ 0     
     data_received..................: 62 GB   519 MB/s
     data_sent......................: 856 MB  7.1 MB/s
     http_req_blocked...............: avg=2.92µs   min=861ns    med=2.35µs  max=9.61ms   p(90)=3.4µs   p(95)=4µs      p(99.9)=32.13µs
     http_req_connecting............: avg=131ns    min=0s       med=0s      max=3.59ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.21ms   min=637.69µs med=7.25ms  max=276.53ms p(90)=14.11ms p(95)=17.11ms  p(99.9)=29.82ms
       { expected_response:true }...: avg=8.21ms   min=637.69µs med=7.25ms  max=276.53ms p(90)=14.11ms p(95)=17.11ms  p(99.9)=29.82ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 712170
     http_req_receiving.............: avg=116.39µs min=26.09µs  med=47.79µs max=102.8ms  p(90)=88.28µs p(95)=191.13µs p(99.9)=9.3ms  
     http_req_sending...............: avg=48.83µs  min=4.2µs    med=8.68µs  max=138.24ms p(90)=13.55µs p(95)=93.09µs  p(99.9)=6.59ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.04ms   min=581.54µs med=7.13ms  max=276.04ms p(90)=13.81ms p(95)=16.73ms  p(99.9)=29.05ms
     http_reqs......................: 712170  5930.029827/s
     iteration_duration.............: avg=8.41ms   min=891.08µs med=7.44ms  max=286.52ms p(90)=14.33ms p(95)=17.34ms  p(99.9)=30.17ms
     iterations.....................: 712070  5929.197156/s
     success_rate...................: 100.00% ✓ 712070      ✗ 0     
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

     checks.........................: 100.00% ✓ 1961403     ✗ 0     
     data_received..................: 57 GB   476 MB/s
     data_sent......................: 786 MB  6.5 MB/s
     http_req_blocked...............: avg=3.36µs   min=982ns    med=2.52µs  max=8.56ms   p(90)=3.85µs  p(95)=4.56µs   p(99.9)=34.66µs
     http_req_connecting............: avg=427ns    min=0s       med=0s      max=8.46ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.96ms   min=666.17µs med=7.87ms  max=277.2ms  p(90)=14.94ms p(95)=18.59ms  p(99.9)=32.2ms 
       { expected_response:true }...: avg=8.96ms   min=666.17µs med=7.87ms  max=277.2ms  p(90)=14.94ms p(95)=18.59ms  p(99.9)=32.2ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 653901
     http_req_receiving.............: avg=111.72µs min=24.82µs  med=47.76µs max=197.91ms p(90)=90.68µs p(95)=209.16µs p(99.9)=8.17ms 
     http_req_sending...............: avg=46.95µs  min=4.57µs   med=9µs     max=124.33ms p(90)=14.94µs p(95)=107.74µs p(99.9)=5.56ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.8ms    min=626.27µs med=7.74ms  max=276.2ms  p(90)=14.64ms p(95)=18.26ms  p(99.9)=31.55ms
     http_reqs......................: 653901  5444.877709/s
     iteration_duration.............: avg=9.16ms   min=1.05ms   med=8.06ms  max=291.43ms p(90)=15.16ms p(95)=18.82ms  p(99.9)=32.48ms
     iterations.....................: 653801  5444.045033/s
     success_rate...................: 100.00% ✓ 653801      ✗ 0     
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

     checks.........................: 100.00% ✓ 1942464     ✗ 0     
     data_received..................: 57 GB   472 MB/s
     data_sent......................: 778 MB  6.5 MB/s
     http_req_blocked...............: avg=2.78µs  min=822ns    med=2µs     max=9ms      p(90)=3.17µs  p(95)=3.79µs   p(99.9)=29.32µs
     http_req_connecting............: avg=371ns   min=0s       med=0s      max=8.95ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.05ms  min=734.36µs med=8.21ms  max=279.97ms p(90)=13.85ms p(95)=17.39ms  p(99.9)=28.77ms
       { expected_response:true }...: avg=9.05ms  min=734.36µs med=8.21ms  max=279.97ms p(90)=13.85ms p(95)=17.39ms  p(99.9)=28.77ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 647588
     http_req_receiving.............: avg=93.13µs min=24.83µs  med=46.82µs max=81.99ms  p(90)=87.83µs p(95)=188.61µs p(99.9)=6.38ms 
     http_req_sending...............: avg=43.26µs min=4.44µs   med=8.37µs  max=237.52ms p(90)=14.21µs p(95)=101.25µs p(99.9)=4.99ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.92ms  min=688.26µs med=8.11ms  max=261.96ms p(90)=13.57ms p(95)=17.08ms  p(99.9)=28.17ms
     http_reqs......................: 647588  5392.094515/s
     iteration_duration.............: avg=9.25ms  min=1.13ms   med=8.39ms  max=304.98ms p(90)=14.07ms p(95)=17.62ms  p(99.9)=29.05ms
     iterations.....................: 647488  5391.261873/s
     success_rate...................: 100.00% ✓ 647488      ✗ 0     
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

     checks.........................: 100.00% ✓ 1917792     ✗ 0     
     data_received..................: 56 GB   466 MB/s
     data_sent......................: 769 MB  6.4 MB/s
     http_req_blocked...............: avg=3.31µs   min=862ns    med=2.47µs max=8.22ms   p(90)=3.81µs  p(95)=4.54µs   p(99.9)=35.49µs
     http_req_connecting............: avg=352ns    min=0s       med=0s     max=8.18ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.16ms   min=767.03µs med=8.14ms max=302.07ms p(90)=14.48ms p(95)=18.24ms  p(99.9)=30.53ms
       { expected_response:true }...: avg=9.16ms   min=767.03µs med=8.14ms max=302.07ms p(90)=14.48ms p(95)=18.24ms  p(99.9)=30.53ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 639364
     http_req_receiving.............: avg=102.43µs min=24.06µs  med=49.1µs max=96.86ms  p(90)=93.9µs  p(95)=202.14µs p(99.9)=7.03ms 
     http_req_sending...............: avg=47.35µs  min=4.49µs   med=9.12µs max=116.72ms p(90)=15.56µs p(95)=108.55µs p(99.9)=5.59ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.01ms   min=691.8µs  med=8.04ms max=301.32ms p(90)=14.18ms p(95)=17.91ms  p(99.9)=29.85ms
     http_reqs......................: 639364  5323.649026/s
     iteration_duration.............: avg=9.37ms   min=1.14ms   med=8.33ms max=316.39ms p(90)=14.72ms p(95)=18.49ms  p(99.9)=30.86ms
     iterations.....................: 639264  5322.816378/s
     success_rate...................: 100.00% ✓ 639264      ✗ 0     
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

     checks.........................: 100.00% ✓ 748611      ✗ 0     
     data_received..................: 22 GB   182 MB/s
     data_sent......................: 300 MB  2.5 MB/s
     http_req_blocked...............: avg=3.16µs  min=922ns   med=2.36µs  max=3.44ms   p(90)=4.32µs   p(95)=5.35µs   p(99.9)=35.22µs
     http_req_connecting............: avg=348ns   min=0s      med=0s      max=3.4ms    p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=23.81ms min=1.56ms  med=23.57ms max=285.84ms p(90)=28.56ms  p(95)=30.24ms  p(99.9)=39.2ms 
       { expected_response:true }...: avg=23.81ms min=1.56ms  med=23.57ms max=285.84ms p(90)=28.56ms  p(95)=30.24ms  p(99.9)=39.2ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 249637
     http_req_receiving.............: avg=78.44µs min=27.02µs med=57.32µs max=142.87ms p(90)=109.98µs p(95)=149.28µs p(99.9)=1.15ms 
     http_req_sending...............: avg=31.38µs min=4.67µs  med=10.48µs max=180.32ms p(90)=21.03µs  p(95)=55.15µs  p(99.9)=1.16ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=23.7ms  min=1.48ms  med=23.46ms max=285.23ms p(90)=28.44ms  p(95)=30.12ms  p(99.9)=38.97ms
     http_reqs......................: 249637  2076.475614/s
     iteration_duration.............: avg=24.03ms min=6.09ms  med=23.77ms max=328.58ms p(90)=28.77ms  p(95)=30.45ms  p(99.9)=39.43ms
     iterations.....................: 249537  2075.643816/s
     success_rate...................: 100.00% ✓ 249537      ✗ 0     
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

     checks.........................: 100.00% ✓ 621318      ✗ 0     
     data_received..................: 18 GB   151 MB/s
     data_sent......................: 249 MB  2.1 MB/s
     http_req_blocked...............: avg=3.24µs  min=872ns   med=2.49µs  max=6.85ms   p(90)=3.94µs  p(95)=4.58µs   p(99.9)=24.74µs 
     http_req_connecting............: avg=467ns   min=0s      med=0s      max=6.67ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=28.74ms min=1.83ms  med=27.95ms max=284ms    p(90)=40.64ms p(95)=44.89ms  p(99.9)=67.2ms  
       { expected_response:true }...: avg=28.74ms min=1.83ms  med=27.95ms max=284ms    p(90)=40.64ms p(95)=44.89ms  p(99.9)=67.2ms  
     http_req_failed................: 0.00%   ✓ 0           ✗ 207206
     http_req_receiving.............: avg=71.07µs min=26.26µs med=56.85µs max=95.32ms  p(90)=91.73µs p(95)=107.07µs p(99.9)=967.89µs
     http_req_sending...............: avg=24.33µs min=4.72µs  med=11.06µs max=243.27ms p(90)=16.89µs p(95)=20.93µs  p(99.9)=798.56µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.65ms min=1.76ms  med=27.86ms max=282.7ms  p(90)=40.55ms p(95)=44.79ms  p(99.9)=66.84ms 
     http_reqs......................: 207206  1723.304247/s
     iteration_duration.............: avg=28.96ms min=4.83ms  med=28.15ms max=294.78ms p(90)=40.84ms p(95)=45.09ms  p(99.9)=67.47ms 
     iterations.....................: 207106  1722.47256/s
     success_rate...................: 100.00% ✓ 207106      ✗ 0     
     vus............................: 50      min=50        max=50  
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

     checks.........................: 100.00% ✓ 549576      ✗ 0     
     data_received..................: 16 GB   133 MB/s
     data_sent......................: 220 MB  1.8 MB/s
     http_req_blocked...............: avg=3.26µs  min=941ns   med=2.47µs  max=3.59ms   p(90)=3.98µs  p(95)=4.68µs   p(99.9)=32.68µs 
     http_req_connecting............: avg=478ns   min=0s      med=0s      max=3.54ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.52ms min=1.88ms  med=31.61ms max=319.82ms p(90)=47.68ms p(95)=52.75ms  p(99.9)=76.21ms 
       { expected_response:true }...: avg=32.52ms min=1.88ms  med=31.61ms max=319.82ms p(90)=47.68ms p(95)=52.75ms  p(99.9)=76.21ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 183292
     http_req_receiving.............: avg=69.47µs min=25.44µs med=58.55µs max=34.92ms  p(90)=93.58µs p(95)=108.49µs p(99.9)=751.91µs
     http_req_sending...............: avg=22.36µs min=4.74µs  med=10.65µs max=136.87ms p(90)=16.59µs p(95)=20.48µs  p(99.9)=780.87µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.43ms min=1.78ms  med=31.52ms max=304.45ms p(90)=47.58ms p(95)=52.66ms  p(99.9)=75.96ms 
     http_reqs......................: 183292  1524.335269/s
     iteration_duration.............: avg=32.74ms min=3.57ms  med=31.81ms max=328.89ms p(90)=47.88ms p(95)=52.94ms  p(99.9)=76.52ms 
     iterations.....................: 183192  1523.503626/s
     success_rate...................: 100.00% ✓ 183192      ✗ 0     
     vus............................: 50      min=50        max=50  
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

     checks.........................: 100.00% ✓ 382233      ✗ 0     
     data_received..................: 11 GB   93 MB/s
     data_sent......................: 153 MB  1.3 MB/s
     http_req_blocked...............: avg=3.27µs  min=961ns   med=2.22µs  max=3.6ms    p(90)=3.64µs  p(95)=4.25µs   p(99.9)=36.87µs 
     http_req_connecting............: avg=729ns   min=0s      med=0s      max=3.56ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=46.84ms min=1.92ms  med=41.83ms max=297.44ms p(90)=63.14ms p(95)=70.64ms  p(99.9)=137.8ms 
       { expected_response:true }...: avg=46.84ms min=1.92ms  med=41.83ms max=297.44ms p(90)=63.14ms p(95)=70.64ms  p(99.9)=137.8ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 127511
     http_req_receiving.............: avg=70.25µs min=25.12µs med=58.35µs max=183.92ms p(90)=90.46µs p(95)=103.23µs p(99.9)=620.17µs
     http_req_sending...............: avg=18.23µs min=4.54µs  med=10.99µs max=105.91ms p(90)=16.82µs p(95)=19.17µs  p(99.9)=628.43µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.75ms min=1.87ms  med=41.75ms max=282.2ms  p(90)=63.06ms p(95)=70.54ms  p(99.9)=137.66ms
     http_reqs......................: 127511  1060.001146/s
     iteration_duration.............: avg=47.08ms min=10.04ms med=42.04ms max=309.09ms p(90)=63.35ms p(95)=70.87ms  p(99.9)=138.44ms
     iterations.....................: 127411  1059.169844/s
     success_rate...................: 100.00% ✓ 127411      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.0395b421)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 197097     ✗ 0    
     data_received..................: 5.8 GB  48 MB/s
     data_sent......................: 79 MB   656 kB/s
     http_req_blocked...............: avg=4.85µs  min=981ns   med=3.32µs  max=3.92ms   p(90)=4.66µs   p(95)=5.22µs   p(99.9)=45.07µs 
     http_req_connecting............: avg=1.34µs  min=0s      med=0s      max=3.87ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=90.95ms min=3.79ms  med=89.71ms max=327.05ms p(90)=117.28ms p(95)=125.56ms p(99.9)=164.4ms 
       { expected_response:true }...: avg=90.95ms min=3.79ms  med=89.71ms max=327.05ms p(90)=117.28ms p(95)=125.56ms p(99.9)=164.4ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 65799
     http_req_receiving.............: avg=81.29µs min=29.45µs med=72.99µs max=120.31ms p(90)=103.27µs p(95)=114.56µs p(99.9)=578.67µs
     http_req_sending...............: avg=21.66µs min=5.53µs  med=14.86µs max=82.29ms  p(90)=19.51µs  p(95)=21.2µs   p(99.9)=546.42µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=90.85ms min=3.68ms  med=89.61ms max=317.03ms p(90)=117.17ms p(95)=125.46ms p(99.9)=164.07ms
     http_reqs......................: 65799   545.975095/s
     iteration_duration.............: avg=91.33ms min=26.21ms med=89.97ms max=335.79ms p(90)=117.53ms p(95)=125.82ms p(99.9)=165.4ms 
     iterations.....................: 65699   545.145333/s
     success_rate...................: 100.00% ✓ 65699      ✗ 0    
     vus............................: 50      min=50       max=50 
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

     checks.........................: 100.00% ✓ 185850     ✗ 0    
     data_received..................: 5.4 GB  45 MB/s
     data_sent......................: 75 MB   618 kB/s
     http_req_blocked...............: avg=4.8µs   min=1.28µs  med=3.19µs  max=3.56ms   p(90)=4.56µs   p(95)=5.1µs    p(99.9)=51.1µs  
     http_req_connecting............: avg=1.39µs  min=0s      med=0s      max=3.52ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=96.47ms min=4.11ms  med=95.94ms max=313.91ms p(90)=119.02ms p(95)=126ms    p(99.9)=159.87ms
       { expected_response:true }...: avg=96.47ms min=4.11ms  med=95.94ms max=313.91ms p(90)=119.02ms p(95)=126ms    p(99.9)=159.87ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 62050
     http_req_receiving.............: avg=78.71µs min=30.55µs med=71.48µs max=118.32ms p(90)=102.69µs p(95)=114.28µs p(99.9)=554.03µs
     http_req_sending...............: avg=29.97µs min=5.48µs  med=14.45µs max=183.26ms p(90)=19.55µs  p(95)=21.39µs  p(99.9)=552.13µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=96.36ms min=3.98ms  med=95.84ms max=303.34ms p(90)=118.93ms p(95)=125.9ms  p(99.9)=159.02ms
     http_reqs......................: 62050   514.723762/s
     iteration_duration.............: avg=96.87ms min=18.72ms med=96.2ms  max=326.6ms  p(90)=119.26ms p(95)=126.26ms p(99.9)=161.38ms
     iterations.....................: 61950   513.894231/s
     success_rate...................: 100.00% ✓ 61950      ✗ 0    
     vus............................: 50      min=50       max=50 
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

     checks.........................: 100.00% ✓ 144156     ✗ 0    
     data_received..................: 4.2 GB  35 MB/s
     data_sent......................: 58 MB   479 kB/s
     http_req_blocked...............: avg=5.18µs   min=1.16µs  med=2.87µs   max=3.93ms   p(90)=4.3µs    p(95)=4.88µs   p(99.9)=697.42µs
     http_req_connecting............: avg=2.06µs   min=0s      med=0s       max=3.9ms    p(90)=0s       p(95)=0s       p(99.9)=675.28µs
     http_req_duration..............: avg=124.41ms min=4.96ms  med=118.06ms max=335.07ms p(90)=138.52ms p(95)=150.69ms p(99.9)=307.37ms
       { expected_response:true }...: avg=124.41ms min=4.96ms  med=118.06ms max=335.07ms p(90)=138.52ms p(95)=150.69ms p(99.9)=307.37ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 48152
     http_req_receiving.............: avg=75.58µs  min=32.2µs  med=67.71µs  max=8.65ms   p(90)=100.47µs p(95)=112.4µs  p(99.9)=606.82µs
     http_req_sending...............: avg=18.76µs  min=5.33µs  med=13.4µs   max=39.3ms   p(90)=19.15µs  p(95)=21.11µs  p(99.9)=467.17µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=124.32ms min=4.81ms  med=117.96ms max=334.98ms p(90)=138.41ms p(95)=150.58ms p(99.9)=307.28ms
     http_reqs......................: 48152   398.975285/s
     iteration_duration.............: avg=124.9ms  min=37.03ms med=118.31ms max=335.27ms p(90)=138.79ms p(95)=151ms    p(99.9)=308.02ms
     iterations.....................: 48052   398.14671/s
     success_rate...................: 100.00% ✓ 48052      ✗ 0    
     vus............................: 50      min=50       max=50 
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

     checks.........................: 100.00% ✓ 101541     ✗ 0    
     data_received..................: 3.0 GB  25 MB/s
     data_sent......................: 41 MB   337 kB/s
     http_req_blocked...............: avg=5.54µs   min=1.42µs  med=3.44µs   max=3.76ms   p(90)=4.82µs   p(95)=5.39µs   p(99.9)=659.75µs
     http_req_connecting............: avg=1.67µs   min=0s      med=0s       max=3.48ms   p(90)=0s       p(95)=0s       p(99.9)=541.06µs
     http_req_duration..............: avg=176.55ms min=7.32ms  med=176.62ms max=326.07ms p(90)=187.8ms  p(95)=193.43ms p(99.9)=262.1ms 
       { expected_response:true }...: avg=176.55ms min=7.32ms  med=176.62ms max=326.07ms p(90)=187.8ms  p(95)=193.43ms p(99.9)=262.1ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 33947
     http_req_receiving.............: avg=88.91µs  min=34.52µs med=84.45µs  max=35.9ms   p(90)=114.66µs p(95)=125.34µs p(99.9)=474.83µs
     http_req_sending...............: avg=23.87µs  min=6.16µs  med=17.21µs  max=42.39ms  p(90)=21.71µs  p(95)=23.54µs  p(99.9)=913.15µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=176.44ms min=7.19ms  med=176.52ms max=325.91ms p(90)=187.7ms  p(95)=193.33ms p(99.9)=262.01ms
     http_reqs......................: 33947   280.722259/s
     iteration_duration.............: avg=177.34ms min=57.1ms  med=176.96ms max=346.69ms p(90)=188.08ms p(95)=193.74ms p(99.9)=263.89ms
     iterations.....................: 33847   279.895316/s
     success_rate...................: 100.00% ✓ 33847      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

