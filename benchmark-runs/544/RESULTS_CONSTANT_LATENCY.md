## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.3 | 3,945 | 3,971 | 3,941 | 0.4% | 343 MB | 89.1 KB |  |
| fusion-aot-11 | 16.8.3 | 3,927 | 3,934 | 3,910 | 0.3% | 81 MB | 21.2 KB |  |
| fusion-fed-net-11 | 16.8.3 | 3,923 | 3,933 | 3,903 | 0.3% | 343 MB | 89.6 KB |  |
| nitro-router | 16.8.3 | 3,922 | 3,937 | 3,917 | 0.2% | 119 MB | 31.0 KB |  |
| nitro-router-fed | 16.8.3 | 3,919 | 3,928 | 3,887 | 0.4% | 120 MB | 31.2 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,911 | 3,914 | 3,903 | 0.1% | 2,325 MB | 608.8 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 3,878 | 3,881 | 3,857 | 0.3% | 83 MB | 22.0 KB |  |
| hive-router-nightly | v0.7.0-nightly.7ec3183d | 3,630 | 3,634 | 3,620 | 0.2% | 82 MB | 23.1 KB |  |
| hive-router | v0.3.27 | 3,616 | 3,628 | 3,608 | 0.2% | 81 MB | 22.8 KB |  |
| caliban | 3.2.1 | 1,726 | 1,727 | 1,723 | 0.1% | 6,425 MB | 3,811.8 KB |  |
| grafbase | 0.53.5 | 1,570 | 1,576 | 1,558 | 0.4% | 100 MB | 65.3 KB |  |
| cosmo | 0.382.0 | 1,461 | 1,463 | 1,461 | 0.1% | 159 MB | 111.4 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,040 | 1,042 | 1,035 | 0.3% | 2,491 MB | 2,452.8 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.f5a9ce3e | 584 | 585 | 583 | 0.1% | 171 MB | 299.9 KB |  |
| apollo-router | v2.19.2 | 559 | 560 | 559 | 0.1% | 184 MB | 337.3 KB |  |
| hive-gateway | 3.3.0 | 393 | 394 | 391 | 0.3% | 2,967 MB | 7,730.9 KB |  |
| apollo-gateway | 2.14.5 | 276 | 277 | 275 | 0.3% | 2,083 MB | 7,728.8 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1430961     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 573 MB  4.7 MB/s
     http_req_blocked...............: avg=2.31µs  min=791ns   med=1.78µs  max=4.3ms    p(90)=2.87µs  p(95)=3.51µs  p(99.9)=23.79µs
     http_req_connecting............: avg=195ns   min=0s      med=0s      max=4.25ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=12.38ms min=7.86ms  med=11.9ms  max=280.47ms p(90)=15.2ms  p(95)=16.51ms p(99.9)=24.1ms 
       { expected_response:true }...: avg=12.38ms min=7.86ms  med=11.9ms  max=280.47ms p(90)=15.2ms  p(95)=16.51ms p(99.9)=24.1ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 477087
     http_req_receiving.............: avg=67.94µs min=23.45µs med=41.63µs max=126.05ms p(90)=86.46µs p(95)=177.5µs p(99.9)=2.01ms 
     http_req_sending...............: avg=31.48µs min=4.11µs  med=7.63µs  max=113.64ms p(90)=15.31µs p(95)=93.01µs p(99.9)=1.93ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=12.28ms min=7.81ms  med=11.81ms max=279.93ms p(90)=15.07ms p(95)=16.37ms p(99.9)=23.81ms
     http_reqs......................: 477087  3945.295707/s
     iteration_duration.............: avg=12.57ms min=7.99ms  med=12.08ms max=293.69ms p(90)=15.39ms p(95)=16.7ms  p(99.9)=24.34ms
     iterations.....................: 476987  3944.468751/s
     success_rate...................: 100.00% ✓ 476987      ✗ 0     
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

     checks.........................: 100.00% ✓ 1424538     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 571 MB  4.7 MB/s
     http_req_blocked...............: avg=3.11µs  min=892ns  med=2.25µs  max=9.51ms   p(90)=3.46µs  p(95)=4.1µs    p(99.9)=30.48µs
     http_req_connecting............: avg=513ns   min=0s     med=0s      max=9.47ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.43ms min=7.86ms med=11.89ms max=297.4ms  p(90)=15.41ms p(95)=16.86ms  p(99.9)=24.94ms
       { expected_response:true }...: avg=12.43ms min=7.86ms med=11.89ms max=297.4ms  p(90)=15.41ms p(95)=16.86ms  p(99.9)=24.94ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474946
     http_req_receiving.............: avg=73.36µs min=24µs   med=44.65µs max=18.32ms  p(90)=90.69µs p(95)=192.48µs p(99.9)=2.35ms 
     http_req_sending...............: avg=34.06µs min=4.52µs med=8.37µs  max=183.04ms p(90)=15.77µs p(95)=101.77µs p(99.9)=2.06ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.32ms min=7.8ms  med=11.79ms max=295.53ms p(90)=15.27ms p(95)=16.7ms   p(99.9)=24.58ms
     http_reqs......................: 474946  3927.413199/s
     iteration_duration.............: avg=12.62ms min=8.05ms med=12.08ms max=308.33ms p(90)=15.61ms p(95)=17.06ms  p(99.9)=25.14ms
     iterations.....................: 474846  3926.586281/s
     success_rate...................: 100.00% ✓ 474846      ✗ 0     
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

     checks.........................: 100.00% ✓ 1422894     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.4µs   min=781ns   med=1.85µs  max=3.58ms   p(90)=3.02µs  p(95)=3.75µs   p(99.9)=24.44µs
     http_req_connecting............: avg=187ns   min=0s      med=0s      max=3.55ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.45ms min=7.9ms   med=11.96ms max=286.22ms p(90)=15.28ms p(95)=16.59ms  p(99.9)=24.29ms
       { expected_response:true }...: avg=12.45ms min=7.9ms   med=11.96ms max=286.22ms p(90)=15.28ms p(95)=16.59ms  p(99.9)=24.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474398
     http_req_receiving.............: avg=70.85µs min=24.16µs med=44.05µs max=57.85ms  p(90)=92.26µs p(95)=175.33µs p(99.9)=2.12ms 
     http_req_sending...............: avg=32.13µs min=3.97µs  med=7.78µs  max=125.57ms p(90)=16.82µs p(95)=93.57µs  p(99.9)=1.99ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.34ms min=7.85ms  med=11.87ms max=285.76ms p(90)=15.15ms p(95)=16.44ms  p(99.9)=24.07ms
     http_reqs......................: 474398  3923.069769/s
     iteration_duration.............: avg=12.64ms min=8.04ms  med=12.16ms max=297.63ms p(90)=15.47ms p(95)=16.79ms  p(99.9)=24.49ms
     iterations.....................: 474298  3922.242812/s
     success_rate...................: 100.00% ✓ 474298      ✗ 0     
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

     checks.........................: 100.00% ✓ 1422819     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=3.19µs  min=942ns   med=2.25µs  max=8.17ms   p(90)=3.58µs  p(95)=4.32µs   p(99.9)=32.27µs
     http_req_connecting............: avg=536ns   min=0s      med=0s      max=8.14ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.44ms min=7.53ms  med=11.91ms max=290.3ms  p(90)=15.36ms p(95)=16.83ms  p(99.9)=24.75ms
       { expected_response:true }...: avg=12.44ms min=7.53ms  med=11.91ms max=290.3ms  p(90)=15.36ms p(95)=16.83ms  p(99.9)=24.75ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474373
     http_req_receiving.............: avg=72.94µs min=24.04µs med=44.27µs max=45.03ms  p(90)=93.63µs p(95)=192.7µs  p(99.9)=2.11ms 
     http_req_sending...............: avg=35.39µs min=4.44µs  med=8.58µs  max=145.91ms p(90)=17.52µs p(95)=103.16µs p(99.9)=2.14ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.33ms min=7.4ms   med=11.81ms max=271.35ms p(90)=15.21ms p(95)=16.66ms  p(99.9)=24.49ms
     http_reqs......................: 474373  3922.793123/s
     iteration_duration.............: avg=12.64ms min=7.7ms   med=12.1ms  max=309.92ms p(90)=15.56ms p(95)=17.03ms  p(99.9)=24.99ms
     iterations.....................: 474273  3921.96618/s
     success_rate...................: 100.00% ✓ 474273      ✗ 0     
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

     checks.........................: 100.00% ✓ 1421580     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.82µs  min=862ns   med=2.26µs  max=3.96ms   p(90)=3.52µs  p(95)=4.22µs   p(99.9)=29.37µs
     http_req_connecting............: avg=207ns   min=0s      med=0s      max=3.94ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.45ms min=7.91ms  med=11.94ms max=274.95ms p(90)=15.35ms p(95)=16.73ms  p(99.9)=24.39ms
       { expected_response:true }...: avg=12.45ms min=7.91ms  med=11.94ms max=274.95ms p(90)=15.35ms p(95)=16.73ms  p(99.9)=24.39ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473960
     http_req_receiving.............: avg=73.07µs min=23.08µs med=44.71µs max=38.16ms  p(90)=93.74µs p(95)=190.14µs p(99.9)=2.16ms 
     http_req_sending...............: avg=35.63µs min=4.32µs  med=8.41µs  max=247.12ms p(90)=16.71µs p(95)=101.1µs  p(99.9)=2.08ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.34ms min=7.87ms  med=11.84ms max=274.58ms p(90)=15.2ms  p(95)=16.56ms  p(99.9)=24.12ms
     http_reqs......................: 473960  3919.377334/s
     iteration_duration.............: avg=12.65ms min=8.03ms  med=12.13ms max=291.22ms p(90)=15.54ms p(95)=16.93ms  p(99.9)=24.61ms
     iterations.....................: 473860  3918.550391/s
     success_rate...................: 100.00% ✓ 473860      ✗ 0     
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

     checks.........................: 100.00% ✓ 1419021     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 569 MB  4.7 MB/s
     http_req_blocked...............: avg=2.43µs  min=811ns   med=1.9µs   max=3.53ms   p(90)=3.09µs  p(95)=3.76µs   p(99.9)=26.17µs
     http_req_connecting............: avg=199ns   min=0s      med=0s      max=3.5ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.48ms min=8.03ms  med=12.02ms max=276.39ms p(90)=15.19ms p(95)=16.5ms   p(99.9)=23.64ms
       { expected_response:true }...: avg=12.48ms min=8.03ms  med=12.02ms max=276.39ms p(90)=15.19ms p(95)=16.5ms   p(99.9)=23.64ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473107
     http_req_receiving.............: avg=70.91µs min=24.03µs med=44.31µs max=131.06ms p(90)=91.05µs p(95)=184.69µs p(99.9)=1.89ms 
     http_req_sending...............: avg=32.86µs min=4.05µs  med=8.08µs  max=149.4ms  p(90)=16.11µs p(95)=97.97µs  p(99.9)=1.9ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.38ms min=7.98ms  med=11.92ms max=260.84ms p(90)=15.06ms p(95)=16.35ms  p(99.9)=23.35ms
     http_reqs......................: 473107  3911.914484/s
     iteration_duration.............: avg=12.67ms min=8.17ms  med=12.2ms  max=287.1ms  p(90)=15.38ms p(95)=16.7ms   p(99.9)=23.84ms
     iterations.....................: 473007  3911.087628/s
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

     checks.........................: 100.00% ✓ 1406856     ✗ 0     
     data_received..................: 41 GB   339 MB/s
     data_sent......................: 564 MB  4.7 MB/s
     http_req_blocked...............: avg=2.8µs   min=861ns   med=2.22µs  max=4.75ms   p(90)=3.5µs   p(95)=4.19µs   p(99.9)=30.88µs
     http_req_connecting............: avg=219ns   min=0s      med=0s      max=4.4ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.59ms min=7.88ms  med=12.08ms max=303.14ms p(90)=15.57ms p(95)=16.96ms  p(99.9)=24.92ms
       { expected_response:true }...: avg=12.59ms min=7.88ms  med=12.08ms max=303.14ms p(90)=15.57ms p(95)=16.96ms  p(99.9)=24.92ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 469052
     http_req_receiving.............: avg=86.73µs min=24.91µs med=46.37µs max=277.71ms p(90)=94.31µs p(95)=190.56µs p(99.9)=2.28ms 
     http_req_sending...............: avg=33.73µs min=4.14µs  med=8.24µs  max=126.67ms p(90)=16.16µs p(95)=100.22µs p(99.9)=2.13ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.47ms min=7.82ms  med=11.98ms max=118.89ms p(90)=15.43ms p(95)=16.8ms   p(99.9)=24.42ms
     http_reqs......................: 469052  3878.798015/s
     iteration_duration.............: avg=12.78ms min=8ms     med=12.27ms max=311.93ms p(90)=15.77ms p(95)=17.16ms  p(99.9)=25.15ms
     iterations.....................: 468952  3877.971071/s
     success_rate...................: 100.00% ✓ 468952      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.7.0-nightly.7ec3183d)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1317090     ✗ 0     
     data_received..................: 38 GB   318 MB/s
     data_sent......................: 528 MB  4.4 MB/s
     http_req_blocked...............: avg=2.38µs  min=782ns   med=1.84µs  max=4.03ms   p(90)=2.98µs  p(95)=3.62µs   p(99.9)=25.44µs
     http_req_connecting............: avg=221ns   min=0s      med=0s      max=3.98ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.47ms min=8ms     med=13.06ms max=267.77ms p(90)=16.37ms p(95)=17.59ms  p(99.9)=24.5ms 
       { expected_response:true }...: avg=13.47ms min=8ms     med=13.06ms max=267.77ms p(90)=16.37ms p(95)=17.59ms  p(99.9)=24.5ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 439130
     http_req_receiving.............: avg=67.17µs min=23.99µs med=44.78µs max=8.92ms   p(90)=87.88µs p(95)=165.25µs p(99.9)=1.55ms 
     http_req_sending...............: avg=29.74µs min=4.22µs  med=7.87µs  max=124.14ms p(90)=15.44µs p(95)=92.57µs  p(99.9)=1.52ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.37ms min=7.96ms  med=12.97ms max=267.11ms p(90)=16.27ms p(95)=17.47ms  p(99.9)=24.31ms
     http_reqs......................: 439130  3630.764098/s
     iteration_duration.............: avg=13.65ms min=8.18ms  med=13.24ms max=293.55ms p(90)=16.56ms p(95)=17.78ms  p(99.9)=24.73ms
     iterations.....................: 439030  3629.93729/s
     success_rate...................: 100.00% ✓ 439030      ✗ 0     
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

     checks.........................: 100.00% ✓ 1311966     ✗ 0     
     data_received..................: 38 GB   316 MB/s
     data_sent......................: 526 MB  4.3 MB/s
     http_req_blocked...............: avg=2.36µs  min=822ns   med=1.84µs  max=4.11ms   p(90)=2.96µs  p(95)=3.57µs   p(99.9)=24.1µs 
     http_req_connecting............: avg=212ns   min=0s      med=0s      max=4.06ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.52ms min=8.28ms  med=13.1ms  max=277.25ms p(90)=16.5ms  p(95)=17.72ms  p(99.9)=24.64ms
       { expected_response:true }...: avg=13.52ms min=8.28ms  med=13.1ms  max=277.25ms p(90)=16.5ms  p(95)=17.72ms  p(99.9)=24.64ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 437422
     http_req_receiving.............: avg=66.61µs min=23.58µs med=43.17µs max=130.6ms  p(90)=86.04µs p(95)=166.23µs p(99.9)=1.53ms 
     http_req_sending...............: avg=31.02µs min=4.22µs  med=7.99µs  max=266.13ms p(90)=14.67µs p(95)=92.67µs  p(99.9)=1.68ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.42ms min=8.23ms  med=13.01ms max=262.01ms p(90)=16.39ms p(95)=17.6ms   p(99.9)=24.47ms
     http_reqs......................: 437422  3616.57191/s
     iteration_duration.............: avg=13.71ms min=8.4ms   med=13.28ms max=293.27ms p(90)=16.68ms p(95)=17.91ms  p(99.9)=24.87ms
     iterations.....................: 437322  3615.745117/s
     success_rate...................: 100.00% ✓ 437322      ✗ 0     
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

     checks.........................: 100.00% ✓ 630984      ✗ 0     
     data_received..................: 18 GB   151 MB/s
     data_sent......................: 253 MB  2.1 MB/s
     http_req_blocked...............: avg=3.25µs  min=841ns   med=2.38µs  max=4.03ms   p(90)=4.44µs  p(95)=5.27µs   p(99.9)=34.7µs  
     http_req_connecting............: avg=454ns   min=0s      med=0s      max=3.99ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=28.29ms min=17.44ms med=27.8ms  max=277.63ms p(90)=32.52ms p(95)=34.36ms  p(99.9)=46.39ms 
       { expected_response:true }...: avg=28.29ms min=17.44ms med=27.8ms  max=277.63ms p(90)=32.52ms p(95)=34.36ms  p(99.9)=46.39ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 210428
     http_req_receiving.............: avg=74.61µs min=26.27µs med=58.09µs max=132.6ms  p(90)=105.8µs p(95)=130.81µs p(99.9)=1.02ms  
     http_req_sending...............: avg=25.23µs min=4.51µs  med=10.63µs max=121.29ms p(90)=20.19µs p(95)=25.53µs  p(99.9)=874.03µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.19ms min=17.34ms med=27.71ms max=277.11ms p(90)=32.42ms p(95)=34.26ms  p(99.9)=46.15ms 
     http_reqs......................: 210428  1726.167713/s
     iteration_duration.............: avg=28.51ms min=19.23ms med=28.02ms max=315.88ms p(90)=32.73ms p(95)=34.57ms  p(99.9)=46.66ms 
     iterations.....................: 210328  1725.3474/s
     success_rate...................: 100.00% ✓ 210328      ✗ 0     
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

     checks.........................: 100.00% ✓ 573891      ✗ 0     
     data_received..................: 17 GB   138 MB/s
     data_sent......................: 230 MB  1.9 MB/s
     http_req_blocked...............: avg=3.16µs  min=781ns   med=2.13µs  max=3.98ms   p(90)=4.36µs   p(95)=5.31µs   p(99.9)=35.68µs
     http_req_connecting............: avg=491ns   min=0s      med=0s      max=3.93ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=31.11ms min=17.74ms med=30.81ms max=303.7ms  p(90)=36.1ms   p(95)=37.57ms  p(99.9)=45.02ms
       { expected_response:true }...: avg=31.11ms min=17.74ms med=30.81ms max=303.7ms  p(90)=36.1ms   p(95)=37.57ms  p(99.9)=45.02ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 191397
     http_req_receiving.............: avg=75.44µs min=24.33µs med=52.17µs max=161.28ms p(90)=111.62µs p(95)=149.25µs p(99.9)=1.29ms 
     http_req_sending...............: avg=30.22µs min=4.43µs  med=9.2µs   max=173.07ms p(90)=21.36µs  p(95)=31.22µs  p(99.9)=1.29ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=31.01ms min=17.6ms  med=30.71ms max=303.58ms p(90)=36ms     p(95)=37.47ms  p(99.9)=44.8ms 
     http_reqs......................: 191397  1570.081625/s
     iteration_duration.............: avg=31.35ms min=20.15ms med=31.04ms max=311.35ms p(90)=36.32ms  p(95)=37.79ms  p(99.9)=45.23ms
     iterations.....................: 191297  1569.261297/s
     success_rate...................: 100.00% ✓ 191297      ✗ 0     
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

     checks.........................: 100.00% ✓ 534195      ✗ 0     
     data_received..................: 16 GB   128 MB/s
     data_sent......................: 214 MB  1.8 MB/s
     http_req_blocked...............: avg=2.96µs  min=922ns   med=2.12µs  max=3.96ms   p(90)=3.65µs  p(95)=4.39µs   p(99.9)=28.93µs 
     http_req_connecting............: avg=515ns   min=0s      med=0s      max=3.92ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.48ms min=17.61ms med=32.81ms max=299.51ms p(90)=40.28ms p(95)=42.61ms  p(99.9)=54.38ms 
       { expected_response:true }...: avg=33.48ms min=17.61ms med=32.81ms max=299.51ms p(90)=40.28ms p(95)=42.61ms  p(99.9)=54.38ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 178165
     http_req_receiving.............: avg=70.56µs min=26.63µs med=59.39µs max=60ms     p(90)=98.33µs p(95)=116.04µs p(99.9)=676.84µs
     http_req_sending...............: avg=21.76µs min=4.55µs  med=9.7µs   max=141.53ms p(90)=16.27µs p(95)=20.02µs  p(99.9)=738.87µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.39ms min=17.5ms  med=32.72ms max=298.86ms p(90)=40.19ms p(95)=42.52ms  p(99.9)=54.15ms 
     http_reqs......................: 178165  1461.311147/s
     iteration_duration.............: avg=33.68ms min=20.04ms med=33ms    max=310.27ms p(90)=40.47ms p(95)=42.8ms   p(99.9)=54.7ms  
     iterations.....................: 178065  1460.490946/s
     success_rate...................: 100.00% ✓ 178065      ✗ 0     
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

     checks.........................: 100.00% ✓ 377886      ✗ 0     
     data_received..................: 11 GB   91 MB/s
     data_sent......................: 151 MB  1.3 MB/s
     http_req_blocked...............: avg=3.46µs  min=1.05µs  med=2.71µs  max=2.74ms   p(90)=4.29µs  p(95)=5.04µs   p(99.9)=37.4µs  
     http_req_connecting............: avg=443ns   min=0s      med=0s      max=2.7ms    p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=47.37ms min=10.11ms med=43.88ms max=313.25ms p(90)=65.55ms p(95)=72.61ms  p(99.9)=137.08ms
       { expected_response:true }...: avg=47.37ms min=10.11ms med=43.88ms max=313.25ms p(90)=65.55ms p(95)=72.61ms  p(99.9)=137.08ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 126062
     http_req_receiving.............: avg=76.47µs min=28.38µs med=65.4µs  max=150.97ms p(90)=99.56µs p(95)=112.93µs p(99.9)=624.15µs
     http_req_sending...............: avg=24.89µs min=4.78µs  med=12.91µs max=178.18ms p(90)=18.86µs p(95)=21.67µs  p(99.9)=664.77µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.27ms min=9.98ms  med=43.79ms max=312.92ms p(90)=65.45ms p(95)=72.49ms  p(99.9)=136.42ms
     http_reqs......................: 126062  1040.670164/s
     iteration_duration.............: avg=47.63ms min=15.89ms med=44.1ms  max=322.53ms p(90)=65.77ms p(95)=72.83ms  p(99.9)=137.64ms
     iterations.....................: 125962  1039.844641/s
     success_rate...................: 100.00% ✓ 125962      ✗ 0     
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

     checks.........................: 100.00% ✓ 213666     ✗ 0    
     data_received..................: 6.2 GB  51 MB/s
     data_sent......................: 86 MB   702 kB/s
     http_req_blocked...............: avg=3.94µs  min=1.09µs  med=2.87µs  max=3.05ms   p(90)=4.33µs   p(95)=4.87µs   p(99.9)=44.59µs 
     http_req_connecting............: avg=859ns   min=0s      med=0s      max=3.02ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=83.91ms min=18.22ms med=82.75ms max=293.34ms p(90)=102.97ms p(95)=109.29ms p(99.9)=140.02ms
       { expected_response:true }...: avg=83.91ms min=18.22ms med=82.75ms max=293.34ms p(90)=102.97ms p(95)=109.29ms p(99.9)=140.02ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 71322
     http_req_receiving.............: avg=78.06µs min=27.97µs med=72.54µs max=56.22ms  p(90)=103.26µs p(95)=114.96µs p(99.9)=526.56µs
     http_req_sending...............: avg=21.29µs min=4.83µs  med=14.95µs max=104.53ms p(90)=19.96µs  p(95)=21.87µs  p(99.9)=504.96µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=83.81ms min=18.14ms med=82.66ms max=288.26ms p(90)=102.88ms p(95)=109.2ms  p(99.9)=139.48ms
     http_reqs......................: 71322   584.120962/s
     iteration_duration.............: avg=84.25ms min=25.29ms med=83ms    max=314.23ms p(90)=103.22ms p(95)=109.55ms p(99.9)=141.69ms
     iterations.....................: 71222   583.301971/s
     success_rate...................: 100.00% ✓ 71222      ✗ 0    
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

     checks.........................: 100.00% ✓ 204681     ✗ 0    
     data_received..................: 6.0 GB  49 MB/s
     data_sent......................: 82 MB   672 kB/s
     http_req_blocked...............: avg=4.39µs  min=971ns   med=2.94µs  max=3.59ms   p(90)=4.43µs   p(95)=4.99µs   p(99.9)=42.82µs 
     http_req_connecting............: avg=1.28µs  min=0s      med=0s      max=3.55ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.61ms min=19.76ms med=86.82ms max=317.34ms p(90)=104.54ms p(95)=110.01ms p(99.9)=135.92ms
       { expected_response:true }...: avg=87.61ms min=19.76ms med=86.82ms max=317.34ms p(90)=104.54ms p(95)=110.01ms p(99.9)=135.92ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 68327
     http_req_receiving.............: avg=78.52µs min=27.41µs med=72.54µs max=39.55ms  p(90)=105.69µs p(95)=118.96µs p(99.9)=629.44µs
     http_req_sending...............: avg=24.24µs min=4.57µs  med=13.79µs max=120.24ms p(90)=19.44µs  p(95)=21.32µs  p(99.9)=538.67µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.5ms  min=19.64ms med=86.72ms max=316.79ms p(90)=104.44ms p(95)=109.92ms p(99.9)=135.64ms
     http_reqs......................: 68327   559.22181/s
     iteration_duration.............: avg=87.95ms min=30.14ms med=87.07ms max=336.35ms p(90)=104.79ms p(95)=110.26ms p(99.9)=137.38ms
     iterations.....................: 68227   558.403361/s
     success_rate...................: 100.00% ✓ 68227      ✗ 0    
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

     checks.........................: 100.00% ✓ 143721     ✗ 0    
     data_received..................: 4.2 GB  35 MB/s
     data_sent......................: 58 MB   473 kB/s
     http_req_blocked...............: avg=4.85µs   min=1.03µs  med=2.35µs   max=3.79ms   p(90)=3.87µs   p(95)=4.42µs   p(99.9)=601.43µs
     http_req_connecting............: avg=2.18µs   min=0s      med=0s       max=3.74ms   p(90)=0s       p(95)=0s       p(99.9)=573.04µs
     http_req_duration..............: avg=124.82ms min=17.43ms med=120.46ms max=328.61ms p(90)=143.04ms p(95)=155.06ms p(99.9)=303.71ms
       { expected_response:true }...: avg=124.82ms min=17.43ms med=120.46ms max=328.61ms p(90)=143.04ms p(95)=155.06ms p(99.9)=303.71ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 48007
     http_req_receiving.............: avg=76.79µs  min=28.5µs  med=64.16µs  max=131.46ms p(90)=98.39µs  p(95)=111.77µs p(99.9)=538.25µs
     http_req_sending...............: avg=21.25µs  min=4.65µs  med=11.92µs  max=197.98ms p(90)=17.96µs  p(95)=19.71µs  p(99.9)=439.04µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=124.73ms min=17.29ms med=120.38ms max=328.51ms p(90)=142.93ms p(95)=154.93ms p(99.9)=303.65ms
     http_reqs......................: 48007   393.561414/s
     iteration_duration.............: avg=125.28ms min=24.64ms med=120.71ms max=328.83ms p(90)=143.29ms p(95)=155.43ms p(99.9)=305.31ms
     iterations.....................: 47907   392.741614/s
     success_rate...................: 100.00% ✓ 47907      ✗ 0    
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

     checks.........................: 100.00% ✓ 101247     ✗ 0    
     data_received..................: 3.0 GB  24 MB/s
     data_sent......................: 41 MB   332 kB/s
     http_req_blocked...............: avg=6.76µs   min=1.52µs  med=3.66µs   max=4.38ms   p(90)=5.12µs   p(95)=5.7µs    p(99.9)=1.25ms  
     http_req_connecting............: avg=2.84µs   min=0s      med=0s       max=4.34ms   p(90)=0s       p(95)=0s       p(99.9)=1.23ms  
     http_req_duration..............: avg=177.11ms min=21.99ms med=184.34ms max=401.39ms p(90)=200.6ms  p(95)=205.41ms p(99.9)=275.64ms
       { expected_response:true }...: avg=177.11ms min=21.99ms med=184.34ms max=401.39ms p(90)=200.6ms  p(95)=205.41ms p(99.9)=275.64ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33849
     http_req_receiving.............: avg=182.86µs min=38.41µs med=87.59µs  max=187.98ms p(90)=117.74µs p(95)=129.65µs p(99.9)=792.36µs
     http_req_sending...............: avg=25.48µs  min=5.86µs  med=17.29µs  max=37.04ms  p(90)=22.02µs  p(95)=23.9µs   p(99.9)=593.54µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=176.9ms  min=21.87ms med=184.22ms max=289.52ms p(90)=200.48ms p(95)=205.29ms p(99.9)=271.03ms
     http_reqs......................: 33849   276.148068/s
     iteration_duration.............: avg=177.87ms min=35.97ms med=184.62ms max=410.09ms p(90)=200.89ms p(95)=205.7ms  p(99.9)=277.32ms
     iterations.....................: 33749   275.332245/s
     success_rate...................: 100.00% ✓ 33749      ✗ 0    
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

