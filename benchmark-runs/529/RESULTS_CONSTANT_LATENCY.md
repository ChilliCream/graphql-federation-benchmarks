## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.2 | 3,961 | 3,966 | 3,956 | 0.1% | 114 MB | 29.4 KB |  |
| fusion-net-11 | 16.8.2 | 3,931 | 3,948 | 3,919 | 0.3% | 350 MB | 91.0 KB |  |
| fusion-fed-net-11 | 16.8.2 | 3,925 | 3,933 | 3,907 | 0.3% | 339 MB | 88.4 KB |  |
| fusion-aot-11 | 16.8.2 | 3,917 | 3,927 | 3,899 | 0.3% | 86 MB | 22.4 KB |  |
| nitro-router-fed | 16.8.2 | 3,909 | 3,921 | 3,891 | 0.3% | 113 MB | 29.5 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 3,905 | 3,909 | 3,896 | 0.1% | 81 MB | 21.3 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,903 | 3,909 | 3,888 | 0.2% | 2,297 MB | 602.7 KB |  |
| hive-router-nightly | v0.4.0-nightly.55f53b5e | 3,611 | 3,619 | 3,593 | 0.3% | 80 MB | 22.8 KB |  |
| hive-router | v0.3.27 | 3,587 | 3,610 | 3,575 | 0.4% | 81 MB | 23.1 KB |  |
| caliban | 3.2.1 | 1,591 | 1,596 | 1,590 | 0.1% | 5,657 MB | 3,640.6 KB |  |
| grafbase | 0.53.5 | 1,570 | 1,593 | 1,569 | 0.6% | 100 MB | 65.1 KB |  |
| cosmo | 0.382.0 | 1,461 | 1,462 | 1,459 | 0.1% | 160 MB | 112.1 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 994 | 999 | 991 | 0.3% | 2,281 MB | 2,349.8 KB |  |
| apollo-router | v2.19.2 | 556 | 557 | 556 | 0.1% | 181 MB | 333.5 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.b599dcc2 | 553 | 554 | 553 | 0.1% | 181 MB | 336.0 KB |  |
| hive-gateway | 3.1.0 | 360 | 363 | 359 | 0.5% | 3,114 MB | 8,856.4 KB |  |
| apollo-gateway | 2.14.5 | 269 | 269 | 268 | 0.2% | 2,078 MB | 7,910.3 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1436841     ✗ 0     
     data_received..................: 42 GB   347 MB/s
     data_sent......................: 576 MB  4.8 MB/s
     http_req_blocked...............: avg=2.34µs  min=771ns   med=1.82µs  max=6.83ms   p(90)=2.87µs  p(95)=3.46µs   p(99.9)=24.78µs
     http_req_connecting............: avg=193ns   min=0s      med=0s      max=3.78ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.33ms min=7.93ms  med=11.86ms max=304.16ms p(90)=15.08ms p(95)=16.37ms  p(99.9)=23.89ms
       { expected_response:true }...: avg=12.33ms min=7.93ms  med=11.86ms max=304.16ms p(90)=15.08ms p(95)=16.37ms  p(99.9)=23.89ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 479047
     http_req_receiving.............: avg=78.93µs min=23.49µs med=40.81µs max=267.83ms p(90)=83.52µs p(95)=174.59µs p(99.9)=2.03ms 
     http_req_sending...............: avg=30.75µs min=4.2µs   med=7.72µs  max=27.91ms  p(90)=14.45µs p(95)=93.2µs   p(99.9)=1.83ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.22ms min=7.85ms  med=11.77ms max=103.14ms p(90)=14.96ms p(95)=16.23ms  p(99.9)=23.61ms
     http_reqs......................: 479047  3961.396768/s
     iteration_duration.............: avg=12.51ms min=8.07ms  med=12.05ms max=323.16ms p(90)=15.27ms p(95)=16.56ms  p(99.9)=24.09ms
     iterations.....................: 478947  3960.569835/s
     success_rate...................: 100.00% ✓ 478947      ✗ 0     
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

     checks.........................: 100.00% ✓ 1426023     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 571 MB  4.7 MB/s
     http_req_blocked...............: avg=2.74µs  min=822ns   med=2.19µs  max=4.1ms    p(90)=3.47µs  p(95)=4.18µs   p(99.9)=30.01µs
     http_req_connecting............: avg=197ns   min=0s      med=0s      max=4.04ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.42ms min=7.84ms  med=11.88ms max=276.64ms p(90)=15.38ms p(95)=16.84ms  p(99.9)=24.88ms
       { expected_response:true }...: avg=12.42ms min=7.84ms  med=11.88ms max=276.64ms p(90)=15.38ms p(95)=16.84ms  p(99.9)=24.88ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 475441
     http_req_receiving.............: avg=72.45µs min=23.63µs med=43.7µs  max=59.31ms  p(90)=93.94µs p(95)=191.82µs p(99.9)=2.16ms 
     http_req_sending...............: avg=35.64µs min=4.2µs   med=8.24µs  max=233.72ms p(90)=16.75µs p(95)=101.91µs p(99.9)=2.21ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.31ms min=7.8ms   med=11.78ms max=276.11ms p(90)=15.24ms p(95)=16.67ms  p(99.9)=24.6ms 
     http_reqs......................: 475441  3931.620266/s
     iteration_duration.............: avg=12.61ms min=7.96ms  med=12.07ms max=288.87ms p(90)=15.58ms p(95)=17.04ms  p(99.9)=25.12ms
     iterations.....................: 475341  3930.793324/s
     success_rate...................: 100.00% ✓ 475341      ✗ 0     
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

     checks.........................: 100.00% ✓ 1423785     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.29µs  min=792ns   med=1.76µs  max=4.44ms   p(90)=2.8µs   p(95)=3.41µs   p(99.9)=23.8µs 
     http_req_connecting............: avg=191ns   min=0s      med=0s      max=3.95ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.44ms min=7.76ms  med=11.98ms max=281.12ms p(90)=15.27ms p(95)=16.53ms  p(99.9)=24.48ms
       { expected_response:true }...: avg=12.44ms min=7.76ms  med=11.98ms max=281.12ms p(90)=15.27ms p(95)=16.53ms  p(99.9)=24.48ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474695
     http_req_receiving.............: avg=68.29µs min=24.15µs med=43.09µs max=79.04ms  p(90)=87.14µs p(95)=173.43µs p(99.9)=1.88ms 
     http_req_sending...............: avg=31.27µs min=4.05µs  med=7.65µs  max=147.28ms p(90)=14.94µs p(95)=92.08µs  p(99.9)=1.85ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.34ms min=7.71ms  med=11.88ms max=261.62ms p(90)=15.15ms p(95)=16.39ms  p(99.9)=24.29ms
     http_reqs......................: 474695  3925.456541/s
     iteration_duration.............: avg=12.63ms min=7.93ms  med=12.16ms max=290.11ms p(90)=15.46ms p(95)=16.72ms  p(99.9)=24.7ms 
     iterations.....................: 474595  3924.629598/s
     success_rate...................: 100.00% ✓ 474595      ✗ 0     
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

     checks.........................: 100.00% ✓ 1420902     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 569 MB  4.7 MB/s
     http_req_blocked...............: avg=2.44µs  min=762ns   med=1.8µs   max=81.63ms  p(90)=2.9µs   p(95)=3.57µs   p(99.9)=24.47µs
     http_req_connecting............: avg=125ns   min=0s      med=0s      max=2.46ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.46ms min=7.87ms  med=11.99ms max=266.96ms p(90)=15.32ms p(95)=16.61ms  p(99.9)=23.86ms
       { expected_response:true }...: avg=12.46ms min=7.87ms  med=11.99ms max=266.96ms p(90)=15.32ms p(95)=16.61ms  p(99.9)=23.86ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473734
     http_req_receiving.............: avg=69.19µs min=24.47µs med=43.41µs max=157.95ms p(90)=89.25µs p(95)=177.35µs p(99.9)=1.91ms 
     http_req_sending...............: avg=31.62µs min=4.22µs  med=7.66µs  max=165.41ms p(90)=15.13µs p(95)=93.94µs  p(99.9)=1.88ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.36ms min=7.83ms  med=11.9ms  max=266.44ms p(90)=15.19ms p(95)=16.47ms  p(99.9)=23.62ms
     http_reqs......................: 473734  3917.57667/s
     iteration_duration.............: avg=12.65ms min=8.04ms  med=12.18ms max=286.23ms p(90)=15.51ms p(95)=16.8ms   p(99.9)=24.09ms
     iterations.....................: 473634  3916.749713/s
     success_rate...................: 100.00% ✓ 473634      ✗ 0     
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

     checks.........................: 100.00% ✓ 1417968     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.61µs  min=752ns   med=1.82µs  max=7.82ms   p(90)=3.09µs  p(95)=3.85µs   p(99.9)=25.88µs
     http_req_connecting............: avg=392ns   min=0s      med=0s      max=7.8ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.49ms min=7.94ms  med=12.02ms max=259.88ms p(90)=15.33ms p(95)=16.65ms  p(99.9)=24.13ms
       { expected_response:true }...: avg=12.49ms min=7.94ms  med=12.02ms max=259.88ms p(90)=15.33ms p(95)=16.65ms  p(99.9)=24.13ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472756
     http_req_receiving.............: avg=70.07µs min=24.16µs med=43.71µs max=38.09ms  p(90)=93.08µs p(95)=178.76µs p(99.9)=2ms    
     http_req_sending...............: avg=32.34µs min=4.01µs  med=7.7µs   max=138.73ms p(90)=16.93µs p(95)=94.92µs  p(99.9)=2ms    
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.39ms min=7.88ms  med=11.92ms max=259.55ms p(90)=15.2ms  p(95)=16.5ms   p(99.9)=23.91ms
     http_reqs......................: 472756  3909.51685/s
     iteration_duration.............: avg=12.68ms min=8.09ms  med=12.2ms  max=283.83ms p(90)=15.52ms p(95)=16.84ms  p(99.9)=24.35ms
     iterations.....................: 472656  3908.689888/s
     success_rate...................: 100.00% ✓ 472656      ✗ 0     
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

     checks.........................: 100.00% ✓ 1416510     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.44µs  min=782ns   med=1.86µs  max=4.37ms   p(90)=3.05µs  p(95)=3.74µs   p(99.9)=25.12µs
     http_req_connecting............: avg=230ns   min=0s      med=0s      max=3.99ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.5ms  min=7.78ms  med=12.02ms max=270.65ms p(90)=15.36ms p(95)=16.67ms  p(99.9)=24.16ms
       { expected_response:true }...: avg=12.5ms  min=7.78ms  med=12.02ms max=270.65ms p(90)=15.36ms p(95)=16.67ms  p(99.9)=24.16ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472270
     http_req_receiving.............: avg=68.91µs min=23.13µs med=42.22µs max=170.66ms p(90)=88.32µs p(95)=175.12µs p(99.9)=2.01ms 
     http_req_sending...............: avg=32.42µs min=4.35µs  med=7.91µs  max=110.42ms p(90)=15.96µs p(95)=93.83µs  p(99.9)=2.05ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.4ms  min=7.74ms  med=11.93ms max=270.13ms p(90)=15.23ms p(95)=16.52ms  p(99.9)=23.91ms
     http_reqs......................: 472270  3905.234856/s
     iteration_duration.............: avg=12.69ms min=7.95ms  med=12.21ms max=286.93ms p(90)=15.55ms p(95)=16.87ms  p(99.9)=24.38ms
     iterations.....................: 472170  3904.407949/s
     success_rate...................: 100.00% ✓ 472170      ✗ 0     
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

     checks.........................: 100.00% ✓ 1415964     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=2.52µs  min=792ns   med=1.95µs  max=3.93ms   p(90)=3.31µs  p(95)=4.09µs   p(99.9)=25.11µs
     http_req_connecting............: avg=204ns   min=0s      med=0s      max=3.89ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.51ms min=8.02ms  med=12.03ms max=284.11ms p(90)=15.24ms p(95)=16.57ms  p(99.9)=24.02ms
       { expected_response:true }...: avg=12.51ms min=8.02ms  med=12.03ms max=284.11ms p(90)=15.24ms p(95)=16.57ms  p(99.9)=24.02ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472088
     http_req_receiving.............: avg=70.65µs min=23.09µs med=44.17µs max=85.14ms  p(90)=93.31µs p(95)=183.17µs p(99.9)=2ms    
     http_req_sending...............: avg=32.96µs min=4.28µs  med=8.21µs  max=138.82ms p(90)=16.82µs p(95)=98.55µs  p(99.9)=1.86ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.4ms  min=7.94ms  med=11.94ms max=283.62ms p(90)=15.11ms p(95)=16.42ms  p(99.9)=23.73ms
     http_reqs......................: 472088  3903.464107/s
     iteration_duration.............: avg=12.7ms  min=8.15ms  med=12.22ms max=295.01ms p(90)=15.44ms p(95)=16.77ms  p(99.9)=24.22ms
     iterations.....................: 471988  3902.637256/s
     success_rate...................: 100.00% ✓ 471988      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.4.0-nightly.55f53b5e)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1310172     ✗ 0     
     data_received..................: 38 GB   316 MB/s
     data_sent......................: 525 MB  4.3 MB/s
     http_req_blocked...............: avg=3.27µs  min=901ns   med=2.29µs  max=8.12ms   p(90)=3.64µs  p(95)=4.36µs   p(99.9)=29.33µs
     http_req_connecting............: avg=625ns   min=0s      med=0s      max=8.07ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.54ms min=8.13ms  med=13.1ms  max=271.38ms p(90)=16.59ms p(95)=17.88ms  p(99.9)=25.28ms
       { expected_response:true }...: avg=13.54ms min=8.13ms  med=13.1ms  max=271.38ms p(90)=16.59ms p(95)=17.88ms  p(99.9)=25.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 436824
     http_req_receiving.............: avg=71.64µs min=23.23µs med=44.92µs max=124.9ms  p(90)=92.92µs p(95)=187µs    p(99.9)=1.77ms 
     http_req_sending...............: avg=33.65µs min=4.34µs  med=8.6µs   max=213.07ms p(90)=16.59µs p(95)=101.51µs p(99.9)=1.72ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.43ms min=8.07ms  med=13ms    max=269.41ms p(90)=16.47ms p(95)=17.74ms  p(99.9)=24.95ms
     http_reqs......................: 436824  3611.736276/s
     iteration_duration.............: avg=13.73ms min=8.26ms  med=13.28ms max=286.22ms p(90)=16.78ms p(95)=18.07ms  p(99.9)=25.5ms 
     iterations.....................: 436724  3610.909459/s
     success_rate...................: 100.00% ✓ 436724      ✗ 0     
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

     checks.........................: 100.00% ✓ 1301646     ✗ 0     
     data_received..................: 38 GB   314 MB/s
     data_sent......................: 522 MB  4.3 MB/s
     http_req_blocked...............: avg=2.41µs  min=802ns   med=1.87µs  max=4.43ms   p(90)=3.08µs  p(95)=3.79µs   p(99.9)=25.42µs
     http_req_connecting............: avg=199ns   min=0s      med=0s      max=3.39ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.63ms min=8.19ms  med=13.23ms max=282.32ms p(90)=16.61ms p(95)=17.81ms  p(99.9)=24.75ms
       { expected_response:true }...: avg=13.63ms min=8.19ms  med=13.23ms max=282.32ms p(90)=16.61ms p(95)=17.81ms  p(99.9)=24.75ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 433982
     http_req_receiving.............: avg=67.74µs min=23.98µs med=44.83µs max=106.63ms p(90)=89.4µs  p(95)=164.78µs p(99.9)=1.53ms 
     http_req_sending...............: avg=31.28µs min=4.16µs  med=7.99µs  max=220.46ms p(90)=15.62µs p(95)=91.87µs  p(99.9)=1.6ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.53ms min=8.13ms  med=13.14ms max=259.77ms p(90)=16.51ms p(95)=17.69ms  p(99.9)=24.51ms
     http_reqs......................: 433982  3587.979848/s
     iteration_duration.............: avg=13.82ms min=8.34ms  med=13.41ms max=293.06ms p(90)=16.8ms  p(95)=17.99ms  p(99.9)=25.02ms
     iterations.....................: 433882  3587.15309/s
     success_rate...................: 100.00% ✓ 433882      ✗ 0     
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

     checks.........................: 100.00% ✓ 581706      ✗ 0     
     data_received..................: 17 GB   139 MB/s
     data_sent......................: 233 MB  1.9 MB/s
     http_req_blocked...............: avg=2.85µs  min=901ns   med=2.07µs  max=4.18ms   p(90)=3.41µs  p(95)=4.08µs   p(99.9)=29.67µs 
     http_req_connecting............: avg=495ns   min=0s      med=0s      max=4.14ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=30.73ms min=17.85ms med=30.25ms max=297.38ms p(90)=35.7ms  p(95)=37.67ms  p(99.9)=51.58ms 
       { expected_response:true }...: avg=30.73ms min=17.85ms med=30.25ms max=297.38ms p(90)=35.7ms  p(95)=37.67ms  p(99.9)=51.58ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 194002
     http_req_receiving.............: avg=62.83µs min=25.02µs med=51.58µs max=4.38ms   p(90)=85.97µs p(95)=103.38µs p(99.9)=826.46µs
     http_req_sending...............: avg=20.02µs min=4.39µs  med=9.42µs  max=104.15ms p(90)=14.95µs p(95)=18.64µs  p(99.9)=725.89µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=30.65ms min=17.7ms  med=30.17ms max=296.78ms p(90)=35.61ms p(95)=37.58ms  p(99.9)=51.39ms 
     http_reqs......................: 194002  1591.05877/s
     iteration_duration.............: avg=30.93ms min=19.6ms  med=30.44ms max=306.96ms p(90)=35.89ms p(95)=37.86ms  p(99.9)=51.86ms 
     iterations.....................: 193902  1590.238645/s
     success_rate...................: 100.00% ✓ 193902      ✗ 0     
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

     checks.........................: 100.00% ✓ 573903      ✗ 0     
     data_received..................: 17 GB   138 MB/s
     data_sent......................: 230 MB  1.9 MB/s
     http_req_blocked...............: avg=3.24µs  min=861ns   med=2.17µs  max=4.3ms    p(90)=4.38µs   p(95)=5.27µs   p(99.9)=38.68µs
     http_req_connecting............: avg=536ns   min=0s      med=0s      max=4.25ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=31.11ms min=17.46ms med=30.82ms max=304.08ms p(90)=36.17ms  p(95)=37.63ms  p(99.9)=44.73ms
       { expected_response:true }...: avg=31.11ms min=17.46ms med=30.82ms max=304.08ms p(90)=36.17ms  p(95)=37.63ms  p(99.9)=44.73ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 191401
     http_req_receiving.............: avg=77.24µs min=25.68µs med=52.3µs  max=170.81ms p(90)=112.61µs p(95)=151.46µs p(99.9)=1.36ms 
     http_req_sending...............: avg=28.25µs min=4.52µs  med=9.1µs   max=193.53ms p(90)=21.17µs  p(95)=30.83µs  p(99.9)=1.28ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=31ms    min=17.32ms med=30.72ms max=303.89ms p(90)=36.07ms  p(95)=37.53ms  p(99.9)=44.5ms 
     http_reqs......................: 191401  1570.00039/s
     iteration_duration.............: avg=31.35ms min=19.55ms med=31.05ms max=315.45ms p(90)=36.38ms  p(95)=37.85ms  p(99.9)=45.01ms
     iterations.....................: 191301  1569.180122/s
     success_rate...................: 100.00% ✓ 191301      ✗ 0     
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

     checks.........................: 100.00% ✓ 534234      ✗ 0     
     data_received..................: 16 GB   128 MB/s
     data_sent......................: 214 MB  1.8 MB/s
     http_req_blocked...............: avg=2.96µs  min=931ns   med=2.12µs  max=3.57ms   p(90)=3.69µs  p(95)=4.41µs   p(99.9)=30.68µs 
     http_req_connecting............: avg=501ns   min=0s      med=0s      max=3.52ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.48ms min=17.71ms med=32.81ms max=306.79ms p(90)=40.29ms p(95)=42.65ms  p(99.9)=54.34ms 
       { expected_response:true }...: avg=33.48ms min=17.71ms med=32.81ms max=306.79ms p(90)=40.29ms p(95)=42.65ms  p(99.9)=54.34ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 178178
     http_req_receiving.............: avg=71.31µs min=25.05µs med=58.93µs max=172.94ms p(90)=97.72µs p(95)=115.96µs p(99.9)=697.13µs
     http_req_sending...............: avg=22.22µs min=4.46µs  med=9.66µs  max=224.9ms  p(90)=16.08µs p(95)=19.96µs  p(99.9)=748.66µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.38ms min=17.64ms med=32.72ms max=298.64ms p(90)=40.2ms  p(95)=42.55ms  p(99.9)=54.1ms  
     http_reqs......................: 178178  1461.344035/s
     iteration_duration.............: avg=33.68ms min=19.61ms med=33ms    max=313.53ms p(90)=40.47ms p(95)=42.83ms  p(99.9)=54.59ms 
     iterations.....................: 178078  1460.523875/s
     success_rate...................: 100.00% ✓ 178078      ✗ 0     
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

     checks.........................: 100.00% ✓ 363636     ✗ 0     
     data_received..................: 11 GB   87 MB/s
     data_sent......................: 146 MB  1.2 MB/s
     http_req_blocked...............: avg=3.68µs  min=952ns   med=2.42µs  max=10.09ms  p(90)=3.98µs  p(95)=4.64µs   p(99.9)=36.69µs 
     http_req_connecting............: avg=935ns   min=0s      med=0s      max=10.04ms  p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=49.25ms min=18.26ms med=42.46ms max=314.52ms p(90)=74.13ms p(95)=90.15ms  p(99.9)=142.68ms
       { expected_response:true }...: avg=49.25ms min=18.26ms med=42.46ms max=314.52ms p(90)=74.13ms p(95)=90.15ms  p(99.9)=142.68ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 121312
     http_req_receiving.............: avg=74.56µs min=26.23µs med=62.25µs max=97.07ms  p(90)=94.89µs p(95)=108.18µs p(99.9)=726.42µs
     http_req_sending...............: avg=20.03µs min=4.67µs  med=11.84µs max=132.54ms p(90)=18.01µs p(95)=20.5µs   p(99.9)=677.76µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=49.16ms min=18.14ms med=42.37ms max=314.36ms p(90)=74.04ms p(95)=90.03ms  p(99.9)=142.38ms
     http_reqs......................: 121312  994.165791/s
     iteration_duration.............: avg=49.49ms min=22.5ms  med=42.66ms max=328.2ms  p(90)=74.38ms p(95)=90.37ms  p(99.9)=143.25ms
     iterations.....................: 121212  993.34628/s
     success_rate...................: 100.00% ✓ 121212     ✗ 0     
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

     checks.........................: 100.00% ✓ 203820     ✗ 0    
     data_received..................: 6.0 GB  49 MB/s
     data_sent......................: 82 MB   669 kB/s
     http_req_blocked...............: avg=7.41µs  min=1.14µs  med=3.16µs  max=176.19ms p(90)=4.7µs    p(95)=5.34µs   p(99.9)=46.04µs 
     http_req_connecting............: avg=1.43µs  min=0s      med=0s      max=4.06ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.97ms min=18.65ms med=87.16ms max=331.38ms p(90)=104.97ms p(95)=110.69ms p(99.9)=139.88ms
       { expected_response:true }...: avg=87.97ms min=18.65ms med=87.16ms max=331.38ms p(90)=104.97ms p(95)=110.69ms p(99.9)=139.88ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 68040
     http_req_receiving.............: avg=81.96µs min=26.48µs med=71.21µs max=166.5ms  p(90)=104.47µs p(95)=117.29µs p(99.9)=615.8µs 
     http_req_sending...............: avg=26.71µs min=5.26µs  med=14.27µs max=165.59ms p(90)=20.22µs  p(95)=22.38µs  p(99.9)=573.36µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.86ms min=18.56ms med=87.06ms max=330.91ms p(90)=104.88ms p(95)=110.6ms  p(99.9)=138.8ms 
     http_reqs......................: 68040   556.960325/s
     iteration_duration.............: avg=88.32ms min=29.42ms med=87.42ms max=342.15ms p(90)=105.22ms p(95)=110.95ms p(99.9)=141.56ms
     iterations.....................: 67940   556.141747/s
     success_rate...................: 100.00% ✓ 67940      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.b599dcc2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 202578     ✗ 0    
     data_received..................: 5.9 GB  48 MB/s
     data_sent......................: 81 MB   665 kB/s
     http_req_blocked...............: avg=3.55µs  min=1.04µs  med=2.6µs   max=2.76ms   p(90)=4.09µs   p(95)=4.68µs   p(99.9)=49.19µs 
     http_req_connecting............: avg=697ns   min=0s      med=0s      max=2.71ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=88.52ms min=19.29ms med=87.63ms max=327.48ms p(90)=107.78ms p(95)=113.79ms p(99.9)=144.84ms
       { expected_response:true }...: avg=88.52ms min=19.29ms med=87.63ms max=327.48ms p(90)=107.78ms p(95)=113.79ms p(99.9)=144.84ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 67626
     http_req_receiving.............: avg=75.52µs min=26.97µs med=66.66µs max=65.82ms  p(90)=100.55µs p(95)=112.84µs p(99.9)=488.26µs
     http_req_sending...............: avg=19.78µs min=4.69µs  med=12.42µs max=91.66ms  p(90)=18.8µs   p(95)=21.01µs  p(99.9)=523.23µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=88.43ms min=19.19ms med=87.54ms max=327.04ms p(90)=107.67ms p(95)=113.72ms p(99.9)=144.24ms
     http_reqs......................: 67626   553.316593/s
     iteration_duration.............: avg=88.86ms min=27.41ms med=87.87ms max=336.31ms p(90)=108ms    p(95)=114.03ms p(99.9)=145.72ms
     iterations.....................: 67526   552.498392/s
     success_rate...................: 100.00% ✓ 67526      ✗ 0    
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

     checks.........................: 100.00% ✓ 131730     ✗ 0    
     data_received..................: 3.9 GB  32 MB/s
     data_sent......................: 53 MB   433 kB/s
     http_req_blocked...............: avg=5.26µs   min=1.32µs  med=3.18µs   max=3.32ms   p(90)=4.6µs    p(95)=5.25µs   p(99.9)=229.56µs
     http_req_connecting............: avg=1.83µs   min=0s      med=0s       max=3.3ms    p(90)=0s       p(95)=0s       p(99.9)=200.07µs
     http_req_duration..............: avg=136.17ms min=18.03ms med=132.71ms max=382.18ms p(90)=158.72ms p(95)=173.68ms p(99.9)=329.7ms 
       { expected_response:true }...: avg=136.17ms min=18.03ms med=132.71ms max=382.18ms p(90)=158.72ms p(95)=173.68ms p(99.9)=329.7ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 44010
     http_req_receiving.............: avg=83.25µs  min=33.12µs med=73.71µs  max=73.62ms  p(90)=107.2µs  p(95)=119.78µs p(99.9)=658.43µs
     http_req_sending...............: avg=18.33µs  min=5.88µs  med=14.22µs  max=24.26ms  p(90)=19.81µs  p(95)=21.82µs  p(99.9)=517.25µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=136.07ms min=17.92ms med=132.62ms max=382.11ms p(90)=158.62ms p(95)=173.55ms p(99.9)=327.86ms
     http_reqs......................: 44010   360.544684/s
     iteration_duration.............: avg=136.68ms min=38.59ms med=132.98ms max=385.44ms p(90)=159ms    p(95)=174.05ms p(99.9)=331.06ms
     iterations.....................: 43910   359.725451/s
     success_rate...................: 100.00% ✓ 43910      ✗ 0    
     vus............................: 39      min=0        max=50 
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

     checks.........................: 100.00% ✓ 98697      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   323 kB/s
     http_req_blocked...............: avg=6.65µs   min=1.36µs  med=3.33µs   max=4.18ms   p(90)=4.63µs   p(95)=5.19µs   p(99.9)=1.52ms  
     http_req_connecting............: avg=3.08µs   min=0s      med=0s       max=4.14ms   p(90)=0s       p(95)=0s       p(99.9)=1.49ms  
     http_req_duration..............: avg=181.7ms  min=22.45ms med=186.57ms max=395.44ms p(90)=195.31ms p(95)=199.73ms p(99.9)=277.67ms
       { expected_response:true }...: avg=181.7ms  min=22.45ms med=186.57ms max=395.44ms p(90)=195.31ms p(95)=199.73ms p(99.9)=277.67ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 32999
     http_req_receiving.............: avg=86.08µs  min=34.07µs med=81.94µs  max=4.88ms   p(90)=112.49µs p(95)=123.27µs p(99.9)=462.13µs
     http_req_sending...............: avg=25.08µs  min=6.09µs  med=16.1µs   max=109.18ms p(90)=20.76µs  p(95)=22.54µs  p(99.9)=440.96µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=181.59ms min=22.35ms med=186.46ms max=395.01ms p(90)=195.21ms p(95)=199.62ms p(99.9)=277.45ms
     http_reqs......................: 32999   269.244123/s
     iteration_duration.............: avg=182.47ms min=56.78ms med=186.83ms max=426.56ms p(90)=195.57ms p(95)=200.02ms p(99.9)=283.76ms
     iterations.....................: 32899   268.428207/s
     success_rate...................: 100.00% ✓ 32899      ✗ 0    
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

