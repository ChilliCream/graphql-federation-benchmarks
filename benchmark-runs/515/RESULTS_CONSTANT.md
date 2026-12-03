## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.0-p.31 | 5,661 | 5,671 | 5,626 | 0.3% | 129 MB | 23.4 KB |  |
| fusion-nightly-net-11 | 16.8.0-p.31 | 5,625 | 5,702 | 5,571 | 1.0% | 347 MB | 63.1 KB |  |
| fusion-nightly-aot-11 | 16.8.0-p.31 | 5,586 | 5,592 | 5,564 | 0.2% | 83 MB | 15.3 KB |  |
| fusion-nightly-fed-net-11 | 16.8.0-p.31 | 5,488 | 5,520 | 5,465 | 0.4% | 346 MB | 64.6 KB |  |
| fusion-net-11 | 16.7.8 | 5,468 | 5,515 | 5,440 | 0.5% | 363 MB | 67.9 KB |  |
| fusion-nightly-fed-aot-11 | 16.8.0-p.31 | 5,468 | 5,496 | 5,457 | 0.3% | 79 MB | 14.8 KB |  |
| nitro-router-fed | 16.8.0-p.31 | 5,425 | 5,457 | 5,382 | 0.7% | 124 MB | 23.4 KB |  |
| fusion-aot-11 | 16.7.8 | 5,352 | 5,375 | 5,345 | 0.2% | 117 MB | 22.5 KB |  |
| fusion-fed-net-11 | 16.7.8 | 5,316 | 5,346 | 5,273 | 0.5% | 369 MB | 71.1 KB |  |
| fusion-fed-aot-11 | 16.7.8 | 5,223 | 5,237 | 5,214 | 0.2% | 111 MB | 21.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,142 | 5,163 | 5,110 | 0.4% | 2,302 MB | 458.4 KB |  |
| hive-router | v0.3.21 | 4,655 | 4,684 | 4,610 | 0.7% | 93 MB | 20.4 KB |  |
| hive-router-nightly | v0.3.24-nightly.642180d7 | 4,599 | 4,611 | 4,575 | 0.3% | 94 MB | 20.9 KB |  |
| grafbase | 0.53.5 | 1,897 | 1,898 | 1,895 | 0.1% | 111 MB | 59.9 KB |  |
| caliban | 3.2.1 | 1,489 | 1,492 | 1,488 | 0.1% | 5,876 MB | 4,041.0 KB |  |
| cosmo | 0.378.1 | 1,474 | 1,477 | 1,472 | 0.1% | 168 MB | 116.9 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 618 | 619 | 616 | 0.2% | 2,612 MB | 4,327.4 KB |  |
| apollo-router | v2.19.1 | 535 | 535 | 533 | 0.2% | 174 MB | 333.7 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.ddc9ae00 | 516 | 539 | 513 | 2.4% | 190 MB | 376.8 KB |  |
| hive-gateway | 2.15.10 | 303 | 303 | 301 | 0.3% | 3,225 MB | 10,900.5 KB |  |
| apollo-gateway | 2.14.4 | 269 | 270 | 267 | 0.4% | 2,172 MB | 8,269.7 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2039724     ✗ 0     
     data_received..................: 60 GB   495 MB/s
     data_sent......................: 817 MB  6.8 MB/s
     http_req_blocked...............: avg=2.44µs  min=821ns    med=1.91µs  max=5.86ms   p(90)=2.95µs  p(95)=3.54µs   p(99.9)=26.8µs 
     http_req_connecting............: avg=149ns   min=0s       med=0s      max=3.86ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.61ms  min=778.84µs med=7.67ms  max=281.61ms p(90)=13.94ms p(95)=17.27ms  p(99.9)=29.85ms
       { expected_response:true }...: avg=8.61ms  min=778.84µs med=7.67ms  max=281.61ms p(90)=13.94ms p(95)=17.27ms  p(99.9)=29.85ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 680008
     http_req_receiving.............: avg=93.73µs min=24.77µs  med=45.52µs max=37.88ms  p(90)=85.33µs p(95)=182.69µs p(99.9)=6.59ms 
     http_req_sending...............: avg=42.83µs min=4.36µs   med=8.08µs  max=175.56ms p(90)=13.33µs p(95)=95.46µs  p(99.9)=4.87ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.48ms  min=714.33µs med=7.57ms  max=263.63ms p(90)=13.69ms p(95)=16.96ms  p(99.9)=29.32ms
     http_reqs......................: 680008  5661.721115/s
     iteration_duration.............: avg=8.81ms  min=1.1ms    med=7.86ms  max=292.1ms  p(90)=14.15ms p(95)=17.49ms  p(99.9)=30.17ms
     iterations.....................: 679908  5660.888519/s
     success_rate...................: 100.00% ✓ 679908      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-net-11 (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2026527     ✗ 0     
     data_received..................: 59 GB   492 MB/s
     data_sent......................: 812 MB  6.8 MB/s
     http_req_blocked...............: avg=2.83µs   min=882ns    med=2.25µs  max=6.72ms   p(90)=3.43µs  p(95)=4.09µs   p(99.9)=32.17µs
     http_req_connecting............: avg=127ns    min=0s       med=0s      max=3.49ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.67ms   min=737.32µs med=7.67ms  max=267.07ms p(90)=14.18ms p(95)=17.61ms  p(99.9)=30.6ms 
       { expected_response:true }...: avg=8.67ms   min=737.32µs med=7.67ms  max=267.07ms p(90)=14.18ms p(95)=17.61ms  p(99.9)=30.6ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 675609
     http_req_receiving.............: avg=101.31µs min=25.01µs  med=47.37µs max=146.69ms p(90)=89.46µs p(95)=192.07µs p(99.9)=7.16ms 
     http_req_sending...............: avg=44.72µs  min=4.29µs   med=8.44µs  max=130.57ms p(90)=14.25µs p(95)=100.13µs p(99.9)=5.2ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.52ms   min=691.19µs med=7.56ms  max=266.6ms  p(90)=13.91ms p(95)=17.29ms  p(99.9)=30.02ms
     http_reqs......................: 675609  5625.290942/s
     iteration_duration.............: avg=8.87ms   min=964.85µs med=7.86ms  max=297.25ms p(90)=14.39ms p(95)=17.83ms  p(99.9)=30.88ms
     iterations.....................: 675509  5624.458317/s
     success_rate...................: 100.00% ✓ 675509      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-aot-11 (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2012571     ✗ 0     
     data_received..................: 59 GB   489 MB/s
     data_sent......................: 807 MB  6.7 MB/s
     http_req_blocked...............: avg=2.45µs  min=791ns    med=1.87µs  max=7ms      p(90)=2.98µs  p(95)=3.57µs   p(99.9)=26.75µs
     http_req_connecting............: avg=166ns   min=0s       med=0s      max=5.78ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.74ms  min=781.11µs med=7.8ms   max=271.91ms p(90)=14.08ms p(95)=17.26ms  p(99.9)=29.51ms
       { expected_response:true }...: avg=8.74ms  min=781.11µs med=7.8ms   max=271.91ms p(90)=14.08ms p(95)=17.26ms  p(99.9)=29.51ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 670957
     http_req_receiving.............: avg=90.03µs min=25.62µs  med=45.84µs max=154.57ms p(90)=84.44µs p(95)=181.98µs p(99.9)=5.85ms 
     http_req_sending...............: avg=42.25µs min=4.23µs   med=7.89µs  max=150.18ms p(90)=13.34µs p(95)=96.83µs  p(99.9)=4.87ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.6ms   min=707µs    med=7.7ms   max=266.54ms p(90)=13.86ms p(95)=16.99ms  p(99.9)=29.01ms
     http_reqs......................: 670957  5586.29564/s
     iteration_duration.............: avg=8.93ms  min=964.72µs med=7.98ms  max=290.34ms p(90)=14.29ms p(95)=17.47ms  p(99.9)=29.82ms
     iterations.....................: 670857  5585.463054/s
     success_rate...................: 100.00% ✓ 670857      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-net-11 (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1977111     ✗ 0     
     data_received..................: 58 GB   480 MB/s
     data_sent......................: 792 MB  6.6 MB/s
     http_req_blocked...............: avg=3.04µs   min=921ns    med=2.39µs  max=9.8ms    p(90)=3.62µs  p(95)=4.32µs   p(99.9)=32.45µs
     http_req_connecting............: avg=139ns    min=0s       med=0s      max=3.36ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.88ms   min=765.11µs med=7.87ms  max=278.82ms p(90)=14.53ms p(95)=17.96ms  p(99.9)=30.91ms
       { expected_response:true }...: avg=8.88ms   min=765.11µs med=7.87ms  max=278.82ms p(90)=14.53ms p(95)=17.96ms  p(99.9)=30.91ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 659137
     http_req_receiving.............: avg=104.86µs min=26.13µs  med=48.91µs max=135.13ms p(90)=92.41µs p(95)=197.48µs p(99.9)=7.18ms 
     http_req_sending...............: avg=47.3µs   min=4.42µs   med=8.64µs  max=203.16ms p(90)=14.58µs p(95)=102.76µs p(99.9)=5.65ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.73ms   min=699.2µs  med=7.76ms  max=261.63ms p(90)=14.25ms p(95)=17.62ms  p(99.9)=30.37ms
     http_reqs......................: 659137  5488.164238/s
     iteration_duration.............: avg=9.09ms   min=1.07ms   med=8.06ms  max=289.76ms p(90)=14.75ms p(95)=18.19ms  p(99.9)=31.26ms
     iterations.....................: 659037  5487.331609/s
     success_rate...................: 100.00% ✓ 659037      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1970115     ✗ 0     
     data_received..................: 58 GB   479 MB/s
     data_sent......................: 790 MB  6.6 MB/s
     http_req_blocked...............: avg=2.88µs  min=932ns    med=2.3µs   max=7.33ms   p(90)=3.5µs   p(95)=4.14µs   p(99.9)=33.1µs 
     http_req_connecting............: avg=136ns   min=0s       med=0s      max=3.92ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.92ms  min=787.88µs med=7.92ms  max=281.36ms p(90)=14.51ms p(95)=17.96ms  p(99.9)=31.06ms
       { expected_response:true }...: avg=8.92ms  min=787.88µs med=7.92ms  max=281.36ms p(90)=14.51ms p(95)=17.96ms  p(99.9)=31.06ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 656805
     http_req_receiving.............: avg=98.34µs min=25.19µs  med=46.68µs max=27.75ms  p(90)=89.61µs p(95)=196.52µs p(99.9)=6.68ms 
     http_req_sending...............: avg=44.67µs min=4.3µs    med=8.33µs  max=139.1ms  p(90)=14.1µs  p(95)=102.77µs p(99.9)=5.14ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.78ms  min=703.28µs med=7.82ms  max=280.91ms p(90)=14.26ms p(95)=17.66ms  p(99.9)=30.57ms
     http_reqs......................: 656805  5468.315648/s
     iteration_duration.............: avg=9.12ms  min=1.14ms   med=8.11ms  max=289.48ms p(90)=14.72ms p(95)=18.19ms  p(99.9)=31.35ms
     iterations.....................: 656705  5467.483085/s
     success_rate...................: 100.00% ✓ 656705      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-aot-11 (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1970136     ✗ 0     
     data_received..................: 58 GB   479 MB/s
     data_sent......................: 790 MB  6.6 MB/s
     http_req_blocked...............: avg=3.16µs  min=952ns    med=2.36µs  max=30.47ms  p(90)=3.49µs  p(95)=4.12µs   p(99.9)=30.12µs
     http_req_connecting............: avg=414ns   min=0s       med=0s      max=30.31ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.92ms  min=792.61µs med=7.94ms  max=253.42ms p(90)=14.46ms p(95)=17.86ms  p(99.9)=30.65ms
       { expected_response:true }...: avg=8.92ms  min=792.61µs med=7.94ms  max=253.42ms p(90)=14.46ms p(95)=17.86ms  p(99.9)=30.65ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 656812
     http_req_receiving.............: avg=98.07µs min=25.8µs   med=48.28µs max=55.79ms  p(90)=87.46µs p(95)=193.12µs p(99.9)=6.57ms 
     http_req_sending...............: avg=46.36µs min=4.4µs    med=8.58µs  max=195.54ms p(90)=14.07µs p(95)=99.67µs  p(99.9)=5.49ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.78ms  min=730.51µs med=7.83ms  max=251.17ms p(90)=14.21ms p(95)=17.56ms  p(99.9)=30.29ms
     http_reqs......................: 656812  5468.565992/s
     iteration_duration.............: avg=9.12ms  min=1.04ms   med=8.14ms  max=292.62ms p(90)=14.68ms p(95)=18.09ms  p(99.9)=30.92ms
     iterations.....................: 656712  5467.733399/s
     success_rate...................: 100.00% ✓ 656712      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1954527    ✗ 0     
     data_received..................: 57 GB   475 MB/s
     data_sent......................: 783 MB  6.5 MB/s
     http_req_blocked...............: avg=3.04µs  min=781ns    med=1.95µs  max=43.34ms  p(90)=3.06µs  p(95)=3.66µs   p(99.9)=27.5µs 
     http_req_connecting............: avg=611ns   min=0s       med=0s      max=43.19ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9ms     min=807.8µs  med=8.09ms  max=267.83ms p(90)=14.39ms p(95)=17.55ms  p(99.9)=29.96ms
       { expected_response:true }...: avg=9ms     min=807.8µs  med=8.09ms  max=267.83ms p(90)=14.39ms p(95)=17.55ms  p(99.9)=29.96ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 651609
     http_req_receiving.............: avg=93.04µs min=25.54µs  med=47.24µs max=105.25ms p(90)=87.63µs p(95)=190.62µs p(99.9)=5.97ms 
     http_req_sending...............: avg=43.7µs  min=4.11µs   med=8.11µs  max=123.11ms p(90)=13.61µs p(95)=98.78µs  p(99.9)=5.03ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.86ms  min=750.18µs med=7.98ms  max=263.05ms p(90)=14.16ms p(95)=17.28ms  p(99.9)=29.52ms
     http_reqs......................: 651609  5425.16518/s
     iteration_duration.............: avg=9.2ms   min=1.18ms   med=8.27ms  max=279.82ms p(90)=14.59ms p(95)=17.77ms  p(99.9)=30.28ms
     iterations.....................: 651509  5424.3326/s
     success_rate...................: 100.00% ✓ 651509     ✗ 0     
     vus............................: 50      min=50       max=50  
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1928586     ✗ 0     
     data_received..................: 56 GB   468 MB/s
     data_sent......................: 773 MB  6.4 MB/s
     http_req_blocked...............: avg=2.45µs  min=811ns   med=1.95µs  max=4.55ms   p(90)=3.07µs  p(95)=3.66µs   p(99.9)=26.38µs
     http_req_connecting............: avg=141ns   min=0s      med=0s      max=3.49ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.13ms  min=855µs   med=8.22ms  max=255.2ms  p(90)=14.68ms p(95)=17.79ms  p(99.9)=30.01ms
       { expected_response:true }...: avg=9.13ms  min=855µs   med=8.22ms  max=255.2ms  p(90)=14.68ms p(95)=17.79ms  p(99.9)=30.01ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 642962
     http_req_receiving.............: avg=90.83µs min=23.31µs med=44.47µs max=152.39ms p(90)=85.22µs p(95)=190.25µs p(99.9)=5.97ms 
     http_req_sending...............: avg=41.66µs min=4.39µs  med=8.18µs  max=211.41ms p(90)=13.86µs p(95)=100.43µs p(99.9)=4.67ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.99ms  min=783.2µs med=8.11ms  max=254.5ms  p(90)=14.46ms p(95)=17.53ms  p(99.9)=29.6ms 
     http_reqs......................: 642962  5352.975998/s
     iteration_duration.............: avg=9.32ms  min=1.27ms  med=8.4ms   max=281.92ms p(90)=14.89ms p(95)=18.01ms  p(99.9)=30.27ms
     iterations.....................: 642862  5352.143449/s
     success_rate...................: 100.00% ✓ 642862      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1915416     ✗ 0     
     data_received..................: 56 GB   465 MB/s
     data_sent......................: 768 MB  6.4 MB/s
     http_req_blocked...............: avg=2.97µs  min=811ns    med=2.38µs  max=6.07ms   p(90)=3.63µs  p(95)=4.29µs   p(99.9)=33.33µs
     http_req_connecting............: avg=141ns   min=0s       med=0s      max=3.78ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.18ms  min=818.28µs med=8.2ms   max=265.8ms  p(90)=14.81ms p(95)=18.13ms  p(99.9)=31.23ms
       { expected_response:true }...: avg=9.18ms  min=818.28µs med=8.2ms   max=265.8ms  p(90)=14.81ms p(95)=18.13ms  p(99.9)=31.23ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 638572
     http_req_receiving.............: avg=97.45µs min=25.05µs  med=48.31µs max=101.74ms p(90)=91.64µs p(95)=197.88µs p(99.9)=6.32ms 
     http_req_sending...............: avg=45.22µs min=4.36µs   med=8.85µs  max=101.23ms p(90)=15.02µs p(95)=104.55µs p(99.9)=5.25ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.04ms  min=741.98µs med=8.09ms  max=265.63ms p(90)=14.57ms p(95)=17.84ms  p(99.9)=30.72ms
     http_reqs......................: 638572  5316.628894/s
     iteration_duration.............: avg=9.38ms  min=962.13µs med=8.39ms  max=281.54ms p(90)=15.02ms p(95)=18.35ms  p(99.9)=31.5ms 
     iterations.....................: 638472  5315.796313/s
     success_rate...................: 100.00% ✓ 638472      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1881789     ✗ 0     
     data_received..................: 55 GB   457 MB/s
     data_sent......................: 754 MB  6.3 MB/s
     http_req_blocked...............: avg=2.41µs  min=771ns    med=1.86µs  max=4.89ms   p(90)=2.89µs  p(95)=3.43µs   p(99.9)=25.8µs 
     http_req_connecting............: avg=143ns   min=0s       med=0s      max=3.26ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.36ms  min=825.65µs med=8.52ms  max=183.12ms p(90)=14.83ms p(95)=17.74ms  p(99.9)=29.68ms
       { expected_response:true }...: avg=9.36ms  min=825.65µs med=8.52ms  max=183.12ms p(90)=14.83ms p(95)=17.74ms  p(99.9)=29.68ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 627363
     http_req_receiving.............: avg=91.9µs  min=26.27µs  med=47.04µs max=26.53ms  p(90)=85.68µs p(95)=194.91µs p(99.9)=5.64ms 
     http_req_sending...............: avg=38.87µs min=4.22µs   med=7.97µs  max=28.35ms  p(90)=13.25µs p(95)=97.79µs  p(99.9)=4.25ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.23ms  min=784.97µs med=8.41ms  max=182.96ms p(90)=14.62ms p(95)=17.49ms  p(99.9)=29.16ms
     http_reqs......................: 627363  5223.125859/s
     iteration_duration.............: avg=9.55ms  min=1.06ms   med=8.7ms   max=361.19ms p(90)=15.03ms p(95)=17.97ms  p(99.9)=30.03ms
     iterations.....................: 627263  5222.293306/s
     success_rate...................: 100.00% ✓ 627263      ✗ 0     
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

     checks.........................: 100.00% ✓ 1852638     ✗ 0     
     data_received..................: 54 GB   449 MB/s
     data_sent......................: 742 MB  6.2 MB/s
     http_req_blocked...............: avg=2.65µs  min=781ns    med=2.03µs  max=6.31ms   p(90)=3.27µs  p(95)=3.93µs   p(99.9)=27.53µs
     http_req_connecting............: avg=156ns   min=0s       med=0s      max=3.67ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.5ms   min=811.87µs med=8.54ms  max=234.11ms p(90)=15.26ms p(95)=18.56ms  p(99.9)=31.59ms
       { expected_response:true }...: avg=9.5ms   min=811.87µs med=8.54ms  max=234.11ms p(90)=15.26ms p(95)=18.56ms  p(99.9)=31.59ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 617646
     http_req_receiving.............: avg=99.51µs min=24.79µs  med=46.99µs max=50.23ms  p(90)=92.24µs p(95)=202.67µs p(99.9)=6.88ms 
     http_req_sending...............: avg=43.32µs min=4.32µs   med=8.54µs  max=197.23ms p(90)=14.85µs p(95)=105.75µs p(99.9)=4.9ms  
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.36ms  min=738.23µs med=8.42ms  max=231.86ms p(90)=15.02ms p(95)=18.28ms  p(99.9)=31.17ms
     http_reqs......................: 617646  5142.198162/s
     iteration_duration.............: avg=9.7ms   min=1.28ms   med=8.73ms  max=316.38ms p(90)=15.47ms p(95)=18.78ms  p(99.9)=31.89ms
     iterations.....................: 617546  5141.365614/s
     success_rate...................: 100.00% ✓ 617546      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router (HotChocolate subgraphs) (v0.3.21)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1677489     ✗ 0     
     data_received..................: 49 GB   407 MB/s
     data_sent......................: 672 MB  5.6 MB/s
     http_req_blocked...............: avg=2.76µs  min=832ns    med=2.14µs  max=8.87ms   p(90)=3.53µs  p(95)=4.26µs   p(99.9)=34.47µs
     http_req_connecting............: avg=156ns   min=0s       med=0s      max=3.4ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=10.51ms min=946.5µs  med=9.79ms  max=274.75ms p(90)=15.06ms p(95)=18.53ms  p(99.9)=29.8ms 
       { expected_response:true }...: avg=10.51ms min=946.5µs  med=9.79ms  max=274.75ms p(90)=15.06ms p(95)=18.53ms  p(99.9)=29.8ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 559263
     http_req_receiving.............: avg=97.44µs min=24.2µs   med=49.05µs max=119.05ms p(90)=98.26µs p(95)=210.17µs p(99.9)=6.12ms 
     http_req_sending...............: avg=44.33µs min=4.46µs   med=9µs     max=197.19ms p(90)=16.53µs p(95)=113.36µs p(99.9)=4.63ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=10.37ms min=862.82µs med=9.69ms  max=274.18ms p(90)=14.79ms p(95)=18.23ms  p(99.9)=29.29ms
     http_reqs......................: 559263  4655.592246/s
     iteration_duration.............: avg=10.72ms min=1.53ms   med=9.98ms  max=298.49ms p(90)=15.28ms p(95)=18.76ms  p(99.9)=30.09ms
     iterations.....................: 559163  4654.759794/s
     success_rate...................: 100.00% ✓ 559163      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.24-nightly.642180d7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1657191     ✗ 0     
     data_received..................: 48 GB   402 MB/s
     data_sent......................: 664 MB  5.5 MB/s
     http_req_blocked...............: avg=2.65µs  min=822ns    med=2.07µs  max=4.62ms   p(90)=3.29µs  p(95)=3.95µs   p(99.9)=29.92µs
     http_req_connecting............: avg=174ns   min=0s       med=0s      max=4.06ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=10.65ms min=882.99µs med=10.17ms max=272.75ms p(90)=14.58ms p(95)=17.67ms  p(99.9)=28.26ms
       { expected_response:true }...: avg=10.65ms min=882.99µs med=10.17ms max=272.75ms p(90)=14.58ms p(95)=17.67ms  p(99.9)=28.26ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 552497
     http_req_receiving.............: avg=91.97µs min=26.01µs  med=49.53µs max=120.16ms p(90)=95.43µs p(95)=203.92µs p(99.9)=5.34ms 
     http_req_sending...............: avg=41.5µs  min=4.46µs   med=8.66µs  max=209.07ms p(90)=15.19µs p(95)=108.03µs p(99.9)=4.19ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=10.52ms min=848.49µs med=10.08ms max=272.05ms p(90)=14.33ms p(95)=17.4ms   p(99.9)=27.91ms
     http_reqs......................: 552497  4599.471217/s
     iteration_duration.............: avg=10.85ms min=1.47ms   med=10.36ms max=292.56ms p(90)=14.79ms p(95)=17.89ms  p(99.9)=28.51ms
     iterations.....................: 552397  4598.638729/s
     success_rate...................: 100.00% ✓ 552397      ✗ 0     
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

     checks.........................: 100.00% ✓ 684144      ✗ 0     
     data_received..................: 20 GB   166 MB/s
     data_sent......................: 274 MB  2.3 MB/s
     http_req_blocked...............: avg=3.28µs  min=821ns   med=2.32µs  max=4.13ms   p(90)=4.55µs   p(95)=5.55µs   p(99.9)=41.94µs
     http_req_connecting............: avg=418ns   min=0s      med=0s      max=4.08ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=26.07ms min=1.85ms  med=25.51ms max=319.82ms p(90)=33.8ms   p(95)=36.47ms  p(99.9)=49.51ms
       { expected_response:true }...: avg=26.07ms min=1.85ms  med=25.51ms max=319.82ms p(90)=33.8ms   p(95)=36.47ms  p(99.9)=49.51ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 228148
     http_req_receiving.............: avg=82.42µs min=25.23µs med=55.69µs max=154.22ms p(90)=116.81µs p(95)=178.06µs p(99.9)=1.39ms 
     http_req_sending...............: avg=33.78µs min=4.19µs  med=9.79µs  max=176.67ms p(90)=22.42µs  p(95)=99.62µs  p(99.9)=1.46ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=25.95ms min=1.79ms  med=25.4ms  max=313.64ms p(90)=33.68ms  p(95)=36.34ms  p(99.9)=49.21ms
     http_reqs......................: 228148  1897.162807/s
     iteration_duration.............: avg=26.3ms  min=7.47ms  med=25.73ms max=331.14ms p(90)=34.01ms  p(95)=36.69ms  p(99.9)=49.86ms
     iterations.....................: 228048  1896.331258/s
     success_rate...................: 100.00% ✓ 228048      ✗ 0     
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

     checks.........................: 100.00% ✓ 537045      ✗ 0     
     data_received..................: 16 GB   130 MB/s
     data_sent......................: 215 MB  1.8 MB/s
     http_req_blocked...............: avg=3.07µs  min=872ns  med=2.24µs  max=3.99ms   p(90)=3.82µs  p(95)=4.5µs    p(99.9)=25.61µs 
     http_req_connecting............: avg=514ns   min=0s     med=0s      max=3.95ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.28ms min=1.95ms med=32.34ms max=276.31ms p(90)=47.38ms p(95)=52.21ms  p(99.9)=79.48ms 
       { expected_response:true }...: avg=33.28ms min=1.95ms med=32.34ms max=276.31ms p(90)=47.38ms p(95)=52.21ms  p(99.9)=79.48ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 179115
     http_req_receiving.............: avg=68.87µs min=27.3µs med=56.66µs max=178.01ms p(90)=90.94µs p(95)=105.61µs p(99.9)=753.96µs
     http_req_sending...............: avg=20.51µs min=4.66µs med=10.63µs max=133.67ms p(90)=16.99µs p(95)=20.57µs  p(99.9)=704.33µs
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.19ms min=1.89ms med=32.26ms max=275.94ms p(90)=47.29ms p(95)=52.11ms  p(99.9)=78.96ms 
     http_reqs......................: 179115  1489.209588/s
     iteration_duration.............: avg=33.51ms min=5.73ms med=32.55ms max=292.47ms p(90)=47.58ms p(95)=52.41ms  p(99.9)=79.89ms 
     iterations.....................: 179015  1488.378162/s
     success_rate...................: 100.00% ✓ 179015      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: cosmo (HotChocolate subgraphs) (0.378.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 531729      ✗ 0     
     data_received..................: 16 GB   129 MB/s
     data_sent......................: 213 MB  1.8 MB/s
     http_req_blocked...............: avg=3.33µs  min=962ns   med=2.48µs  max=3.74ms   p(90)=4.03µs  p(95)=4.72µs   p(99.9)=33.15µs 
     http_req_connecting............: avg=532ns   min=0s      med=0s      max=3.71ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.62ms min=2.03ms  med=32.7ms  max=304.15ms p(90)=48.56ms p(95)=53.56ms  p(99.9)=77.25ms 
       { expected_response:true }...: avg=33.62ms min=2.03ms  med=32.7ms  max=304.15ms p(90)=48.56ms p(95)=53.56ms  p(99.9)=77.25ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 177343
     http_req_receiving.............: avg=88.96µs min=27.03µs med=61.89µs max=164.34ms p(90)=98.01µs p(95)=113.39µs p(99.9)=755.5µs 
     http_req_sending...............: avg=21.36µs min=4.76µs  med=11.07µs max=25.28ms  p(90)=17.33µs p(95)=21.23µs  p(99.9)=765.97µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.5ms  min=1.98ms  med=32.61ms max=193.59ms p(90)=48.46ms p(95)=53.45ms  p(99.9)=76.68ms 
     http_reqs......................: 177343  1474.485272/s
     iteration_duration.............: avg=33.84ms min=3.98ms  med=32.91ms max=312.56ms p(90)=48.76ms p(95)=53.77ms  p(99.9)=77.71ms 
     iterations.....................: 177243  1473.653841/s
     success_rate...................: 100.00% ✓ 177243      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway-router-runtime (HotChocolate subgraphs) (2.15.10)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 223074     ✗ 0    
     data_received..................: 6.5 GB  54 MB/s
     data_sent......................: 89 MB   742 kB/s
     http_req_blocked...............: avg=5.32µs  min=982ns   med=2.54µs  max=9.68ms   p(90)=4.03µs   p(95)=4.61µs   p(99.9)=40.27µs 
     http_req_connecting............: avg=2.5µs   min=0s      med=0s      max=9.64ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=80.37ms min=3.42ms  med=77.83ms max=323.16ms p(90)=97.96ms  p(95)=108.25ms p(99.9)=199.91ms
       { expected_response:true }...: avg=80.37ms min=3.42ms  med=77.83ms max=323.16ms p(90)=97.96ms  p(95)=108.25ms p(99.9)=199.91ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 74458
     http_req_receiving.............: avg=76.64µs min=27.89µs med=68.98µs max=24.56ms  p(90)=103.09µs p(95)=116.4µs  p(99.9)=601.03µs
     http_req_sending...............: avg=22.64µs min=4.4µs   med=12.35µs max=117.75ms p(90)=18.17µs  p(95)=20.06µs  p(99.9)=627.84µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=80.27ms min=3.33ms  med=77.74ms max=320.4ms  p(90)=97.85ms  p(95)=108.17ms p(99.9)=199.82ms
     http_reqs......................: 74458   618.107345/s
     iteration_duration.............: avg=80.7ms  min=9.3ms   med=78.06ms max=331.6ms  p(90)=98.19ms  p(95)=108.55ms p(99.9)=200.7ms 
     iterations.....................: 74358   617.277203/s
     success_rate...................: 100.00% ✓ 74358      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router (HotChocolate subgraphs) (v2.19.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 193470     ✗ 0    
     data_received..................: 5.6 GB  47 MB/s
     data_sent......................: 78 MB   643 kB/s
     http_req_blocked...............: avg=4.23µs  min=1.04µs  med=2.7µs   max=3.47ms   p(90)=4.14µs   p(95)=4.69µs   p(99.9)=45.43µs 
     http_req_connecting............: avg=1.32µs  min=0s      med=0s      max=3.42ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=92.66ms min=4.36ms  med=90.78ms max=298.66ms p(90)=124.77ms p(95)=134.7ms  p(99.9)=175.16ms
       { expected_response:true }...: avg=92.66ms min=4.36ms  med=90.78ms max=298.66ms p(90)=124.77ms p(95)=134.7ms  p(99.9)=175.16ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 64590
     http_req_receiving.............: avg=77.3µs  min=27.12µs med=69.76µs max=126.01ms p(90)=101.35µs p(95)=114.24µs p(99.9)=540.73µs
     http_req_sending...............: avg=20.6µs  min=4.95µs  med=13.82µs max=98.02ms  p(90)=19.67µs  p(95)=21.61µs  p(99.9)=486.18µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=92.57ms min=4.23ms  med=90.68ms max=298.19ms p(90)=124.67ms p(95)=134.61ms p(99.9)=174.63ms
     http_reqs......................: 64590   535.695793/s
     iteration_duration.............: avg=93.05ms min=21.23ms med=91.05ms max=317.33ms p(90)=125.02ms p(95)=135ms    p(99.9)=177.87ms
     iterations.....................: 64490   534.866414/s
     success_rate...................: 100.00% ✓ 64490      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.ddc9ae00)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 186477     ✗ 0    
     data_received..................: 5.4 GB  45 MB/s
     data_sent......................: 75 MB   620 kB/s
     http_req_blocked...............: avg=5.06µs  min=1.01µs  med=2.48µs  max=48.72ms  p(90)=3.91µs   p(95)=4.41µs   p(99.9)=44.72µs 
     http_req_connecting............: avg=1.55µs  min=0s      med=0s      max=4.01ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=96.17ms min=4.42ms  med=94.03ms max=324.48ms p(90)=128.11ms p(95)=138.78ms p(99.9)=185.35ms
       { expected_response:true }...: avg=96.17ms min=4.42ms  med=94.03ms max=324.48ms p(90)=128.11ms p(95)=138.78ms p(99.9)=185.35ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 62259
     http_req_receiving.............: avg=72.11µs min=26.73µs med=66.25µs max=7.37ms   p(90)=97.79µs  p(95)=110.78µs p(99.9)=477.15µs
     http_req_sending...............: avg=18.73µs min=4.82µs  med=12.46µs max=87.84ms  p(90)=18.26µs  p(95)=19.96µs  p(99.9)=439.25µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=96.08ms min=4.35ms  med=93.94ms max=324ms    p(90)=128.03ms p(95)=138.69ms p(99.9)=185.25ms
     http_reqs......................: 62259   516.236331/s
     iteration_duration.............: avg=96.54ms min=16.66ms med=94.29ms max=336.09ms p(90)=128.37ms p(95)=139.04ms p(99.9)=186.62ms
     iterations.....................: 62159   515.407155/s
     success_rate...................: 100.00% ✓ 62159      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway (HotChocolate subgraphs) (2.15.10)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 109719     ✗ 0    
     data_received..................: 3.2 GB  27 MB/s
     data_sent......................: 44 MB   365 kB/s
     http_req_blocked...............: avg=6.53µs   min=1.4µs   med=3.66µs   max=4.2ms    p(90)=5.14µs   p(95)=5.79µs   p(99.9)=1.11ms  
     http_req_connecting............: avg=2.59µs   min=0s      med=0s       max=4.16ms   p(90)=0s       p(95)=0s       p(99.9)=1.09ms  
     http_req_duration..............: avg=163.42ms min=5.43ms  med=146.87ms max=765.51ms p(90)=187.44ms p(95)=211.76ms p(99.9)=687.1ms 
       { expected_response:true }...: avg=163.42ms min=5.43ms  med=146.87ms max=765.51ms p(90)=187.44ms p(95)=211.76ms p(99.9)=687.1ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 36673
     http_req_receiving.............: avg=95.07µs  min=33.86µs med=88.07µs  max=69.54ms  p(90)=117.83µs p(95)=129.79µs p(99.9)=716.74µs
     http_req_sending...............: avg=29.71µs  min=6.29µs  med=17.66µs  max=117.4ms  p(90)=22.4µs   p(95)=24.31µs  p(99.9)=532.7µs 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=163.29ms min=5.31ms  med=146.75ms max=765.43ms p(90)=187.32ms p(95)=211.63ms p(99.9)=687ms   
     http_reqs......................: 36673   303.676954/s
     iteration_duration.............: avg=164.13ms min=27.51ms med=147.23ms max=765.73ms p(90)=187.79ms p(95)=212.4ms  p(99.9)=687.39ms
     iterations.....................: 36573   302.848888/s
     success_rate...................: 100.00% ✓ 36573      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-gateway (HotChocolate subgraphs) (2.14.4)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 97338      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 39 MB   323 kB/s
     http_req_blocked...............: avg=5.81µs   min=1.07µs  med=2.87µs   max=3.85ms   p(90)=4.09µs   p(95)=4.58µs   p(99.9)=1.22ms  
     http_req_connecting............: avg=2.76µs   min=0s      med=0s       max=3.8ms    p(90)=0s       p(95)=0s       p(99.9)=1.2ms   
     http_req_duration..............: avg=184.24ms min=7.49ms  med=184.08ms max=338.38ms p(90)=194.97ms p(95)=199.39ms p(99.9)=268.13ms
       { expected_response:true }...: avg=184.24ms min=7.49ms  med=184.08ms max=338.38ms p(90)=194.97ms p(95)=199.39ms p(99.9)=268.13ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 32546
     http_req_receiving.............: avg=82.73µs  min=29.94µs med=79.33µs  max=23.35ms  p(90)=108.26µs p(95)=118.9µs  p(99.9)=526.96µs
     http_req_sending...............: avg=20.68µs  min=5.2µs   med=14.93µs  max=50.22ms  p(90)=19.13µs  p(95)=20.8µs   p(99.9)=428.53µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=184.13ms min=7.4ms   med=183.98ms max=338.21ms p(90)=194.88ms p(95)=199.3ms  p(99.9)=268.02ms
     http_reqs......................: 32546   269.031884/s
     iteration_duration.............: avg=185.05ms min=38.84ms med=184.39ms max=351.81ms p(90)=195.23ms p(95)=199.65ms p(99.9)=269.91ms
     iterations.....................: 32446   268.205264/s
     success_rate...................: 100.00% ✓ 32446      ✗ 0    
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

