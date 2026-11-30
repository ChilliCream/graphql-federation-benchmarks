## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-nightly-net-11 | 16.8.0-p.25 | 5,569 | 5,609 | 5,548 | 0.5% | 346 MB | 63.6 KB |  |
| fusion-nightly-fed-net-11 | 16.8.0-p.25 | 5,567 | 5,575 | 5,557 | 0.1% | 341 MB | 62.7 KB |  |
| fusion-nightly-aot-11 | 16.8.0-p.25 | 5,556 | 5,596 | 5,518 | 0.5% | 90 MB | 16.5 KB |  |
| nitro-router-fed | 16.8.0-p.25 | 5,531 | 5,550 | 5,511 | 0.3% | 133 MB | 24.6 KB |  |
| nitro-router | 16.8.0-p.25 | 5,474 | 5,500 | 5,464 | 0.3% | 126 MB | 23.5 KB |  |
| fusion-fed-net-11 | 16.7.7 | 5,438 | 5,471 | 5,406 | 0.5% | 373 MB | 70.3 KB |  |
| fusion-nightly-fed-aot-11 | 16.8.0-p.25 | 5,418 | 5,465 | 5,407 | 0.4% | 90 MB | 17.0 KB |  |
| fusion-net-11 | 16.7.7 | 5,372 | 5,419 | 5,353 | 0.5% | 369 MB | 70.4 KB |  |
| fusion-aot-11 | 16.7.7 | 5,239 | 5,258 | 5,197 | 0.5% | 107 MB | 20.9 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,164 | 5,171 | 5,157 | 0.1% | 2,311 MB | 458.3 KB |  |
| fusion-fed-aot-11 | 16.7.7 | 5,107 | 5,123 | 5,101 | 0.2% | 122 MB | 24.5 KB |  |
| hive-router-nightly | v0.3.21-nightly.ea594d00 | 4,780 | 4,789 | 4,767 | 0.2% | 95 MB | 20.4 KB |  |
| hive-router | v0.3.21 | 4,675 | 4,689 | 4,648 | 0.4% | 95 MB | 20.8 KB |  |
| grafbase | 0.53.5 | 1,833 | 1,836 | 1,829 | 0.2% | 105 MB | 58.6 KB |  |
| caliban | 3.2.1 | 1,474 | 1,476 | 1,472 | 0.1% | 5,808 MB | 4,034.5 KB |  |
| cosmo | 0.378.1 | 1,435 | 1,437 | 1,433 | 0.1% | 167 MB | 118.9 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 602 | 604 | 602 | 0.1% | 2,620 MB | 4,457.3 KB |  |
| apollo-router | v2.19.1 | 535 | 536 | 535 | 0.1% | 178 MB | 341.0 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.77e41c87 | 525 | 525 | 524 | 0.1% | 189 MB | 369.3 KB |  |
| hive-gateway | 2.15.10 | 300 | 301 | 299 | 0.2% | 3,309 MB | 11,294.0 KB |  |
| apollo-gateway | 2.14.4 | 273 | 274 | 271 | 0.4% | 2,158 MB | 8,092.7 KB |  |


### Details

<details>
  <summary>Summary for: fusion-nightly-net-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2006538     ✗ 0     
     data_received..................: 59 GB   487 MB/s
     data_sent......................: 804 MB  6.7 MB/s
     http_req_blocked...............: avg=2.53µs  min=752ns    med=2µs     max=6.63ms   p(90)=3.1µs   p(95)=3.68µs  p(99.9)=26.96µs
     http_req_connecting............: avg=132ns   min=0s       med=0s      max=3.39ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=8.76ms  min=753.73µs med=7.83ms  max=256.31ms p(90)=14.16ms p(95)=17.31ms p(99.9)=29.9ms 
       { expected_response:true }...: avg=8.76ms  min=753.73µs med=7.83ms  max=256.31ms p(90)=14.16ms p(95)=17.31ms p(99.9)=29.9ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 668946
     http_req_receiving.............: avg=94.51µs min=25.31µs  med=46.79µs max=65.54ms  p(90)=84.78µs p(95)=185.2µs p(99.9)=6.48ms 
     http_req_sending...............: avg=42.2µs  min=4.02µs   med=8.02µs  max=72.38ms  p(90)=13.28µs p(95)=96.71µs p(99.9)=4.99ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=8.63ms  min=693.49µs med=7.72ms  max=255.72ms p(90)=13.92ms p(95)=17.03ms p(99.9)=29.37ms
     http_reqs......................: 668946  5569.933843/s
     iteration_duration.............: avg=8.96ms  min=1.11ms   med=8.01ms  max=280.62ms p(90)=14.36ms p(95)=17.53ms p(99.9)=30.18ms
     iterations.....................: 668846  5569.1012/s
     success_rate...................: 100.00% ✓ 668846      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-net-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2005881     ✗ 0     
     data_received..................: 59 GB   487 MB/s
     data_sent......................: 804 MB  6.7 MB/s
     http_req_blocked...............: avg=2.51µs  min=761ns    med=1.87µs  max=9.55ms   p(90)=2.9µs   p(95)=3.47µs   p(99.9)=25.37µs
     http_req_connecting............: avg=224ns   min=0s       med=0s      max=5.85ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.77ms  min=771.69µs med=7.85ms  max=257.54ms p(90)=14.05ms p(95)=17.14ms  p(99.9)=29.55ms
       { expected_response:true }...: avg=8.77ms  min=771.69µs med=7.85ms  max=257.54ms p(90)=14.05ms p(95)=17.14ms  p(99.9)=29.55ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 668727
     http_req_receiving.............: avg=91.32µs min=24.2µs   med=46.33µs max=48.35ms  p(90)=84.62µs p(95)=181.13µs p(99.9)=6.12ms 
     http_req_sending...............: avg=43.57µs min=4.33µs   med=8.04µs  max=196.93ms p(90)=13.35µs p(95)=94.72µs  p(99.9)=5.22ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.63ms  min=728.15µs med=7.75ms  max=253.7ms  p(90)=13.83ms p(95)=16.85ms  p(99.9)=29.12ms
     http_reqs......................: 668727  5567.930504/s
     iteration_duration.............: avg=8.96ms  min=1.13ms   med=8.04ms  max=287.92ms p(90)=14.26ms p(95)=17.35ms  p(99.9)=29.81ms
     iterations.....................: 668627  5567.097888/s
     success_rate...................: 100.00% ✓ 668627      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-aot-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2001918     ✗ 0     
     data_received..................: 58 GB   486 MB/s
     data_sent......................: 802 MB  6.7 MB/s
     http_req_blocked...............: avg=2.79µs  min=811ns    med=2.21µs  max=7.74ms   p(90)=3.42µs  p(95)=4.09µs   p(99.9)=31.26µs
     http_req_connecting............: avg=132ns   min=0s       med=0s      max=3.53ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.78ms  min=787.34µs med=7.8ms   max=266.07ms p(90)=14.27ms p(95)=17.63ms  p(99.9)=30.5ms 
       { expected_response:true }...: avg=8.78ms  min=787.34µs med=7.8ms   max=266.07ms p(90)=14.27ms p(95)=17.63ms  p(99.9)=30.5ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 667406
     http_req_receiving.............: avg=96.72µs min=25.06µs  med=46.71µs max=81.75ms  p(90)=88.6µs  p(95)=191.65µs p(99.9)=6.6ms  
     http_req_sending...............: avg=43.03µs min=4.34µs   med=8.33µs  max=107.74ms p(90)=14.05µs p(95)=99.75µs  p(99.9)=5ms    
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.64ms  min=716.16µs med=7.69ms  max=265.48ms p(90)=14.02ms p(95)=17.34ms  p(99.9)=29.89ms
     http_reqs......................: 667406  5556.867944/s
     iteration_duration.............: avg=8.98ms  min=928.6µs  med=7.99ms  max=281.36ms p(90)=14.48ms p(95)=17.85ms  p(99.9)=30.75ms
     iterations.....................: 667306  5556.035337/s
     success_rate...................: 100.00% ✓ 667306      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1992768     ✗ 0     
     data_received..................: 58 GB   484 MB/s
     data_sent......................: 799 MB  6.6 MB/s
     http_req_blocked...............: avg=2.52µs  min=781ns    med=1.94µs  max=7.4ms    p(90)=3.08µs  p(95)=3.71µs   p(99.9)=28µs   
     http_req_connecting............: avg=155ns   min=0s       med=0s      max=4.51ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.82ms  min=790.94µs med=7.88ms  max=250.48ms p(90)=14.16ms p(95)=17.46ms  p(99.9)=29.87ms
       { expected_response:true }...: avg=8.82ms  min=790.94µs med=7.88ms  max=250.48ms p(90)=14.16ms p(95)=17.46ms  p(99.9)=29.87ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 664356
     http_req_receiving.............: avg=92.99µs min=24.69µs  med=46.36µs max=185.73ms p(90)=87.28µs p(95)=186.12µs p(99.9)=5.92ms 
     http_req_sending...............: avg=42.63µs min=4.37µs   med=8.19µs  max=116.42ms p(90)=13.89µs p(95)=98.04µs  p(99.9)=4.97ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.69ms  min=729.56µs med=7.77ms  max=249.28ms p(90)=13.94ms p(95)=17.17ms  p(99.9)=29.44ms
     http_reqs......................: 664356  5531.503356/s
     iteration_duration.............: avg=9.02ms  min=1.11ms   med=8.07ms  max=289.28ms p(90)=14.37ms p(95)=17.68ms  p(99.9)=30.15ms
     iterations.....................: 664256  5530.670744/s
     success_rate...................: 100.00% ✓ 664256      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1972197     ✗ 0     
     data_received..................: 58 GB   479 MB/s
     data_sent......................: 790 MB  6.6 MB/s
     http_req_blocked...............: avg=3.2µs    min=872ns    med=2.36µs  max=238.06ms p(90)=3.54µs  p(95)=4.17µs   p(99.9)=30.87µs
     http_req_connecting............: avg=438ns    min=0s       med=0s      max=238.02ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.92ms   min=783.89µs med=7.95ms  max=269.57ms p(90)=14.5ms  p(95)=17.88ms  p(99.9)=30.6ms 
       { expected_response:true }...: avg=8.92ms   min=783.89µs med=7.95ms  max=269.57ms p(90)=14.5ms  p(95)=17.88ms  p(99.9)=30.6ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 657499
     http_req_receiving.............: avg=101.23µs min=24.87µs  med=47.72µs max=103.58ms p(90)=89.03µs p(95)=200.57µs p(99.9)=7.06ms 
     http_req_sending...............: avg=44.12µs  min=4.43µs   med=8.67µs  max=128.47ms p(90)=14.16µs p(95)=101.92µs p(99.9)=5.15ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.77ms   min=713.2µs  med=7.84ms  max=250.65ms p(90)=14.25ms p(95)=17.57ms  p(99.9)=30.14ms
     http_reqs......................: 657499  5474.180173/s
     iteration_duration.............: avg=9.11ms   min=1.11ms   med=8.13ms  max=278.19ms p(90)=14.71ms p(95)=18.1ms   p(99.9)=30.88ms
     iterations.....................: 657399  5473.347596/s
     success_rate...................: 100.00% ✓ 657399      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.7.7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1959315     ✗ 0     
     data_received..................: 57 GB   476 MB/s
     data_sent......................: 785 MB  6.5 MB/s
     http_req_blocked...............: avg=2.95µs  min=862ns    med=2.34µs  max=7.37ms   p(90)=3.57µs  p(95)=4.23µs   p(99.9)=31.43µs
     http_req_connecting............: avg=134ns   min=0s       med=0s      max=3.44ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.97ms  min=788.34µs med=7.97ms  max=274.78ms p(90)=14.54ms p(95)=17.98ms  p(99.9)=30.76ms
       { expected_response:true }...: avg=8.97ms  min=788.34µs med=7.97ms  max=274.78ms p(90)=14.54ms p(95)=17.98ms  p(99.9)=30.76ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 653205
     http_req_receiving.............: avg=99.08µs min=26.57µs  med=47.98µs max=117.75ms p(90)=89.69µs p(95)=194.57µs p(99.9)=6.52ms 
     http_req_sending...............: avg=44.67µs min=4.54µs   med=8.81µs  max=116.38ms p(90)=14.79µs p(95)=102.75µs p(99.9)=5.11ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.83ms  min=749.6µs  med=7.86ms  max=274.12ms p(90)=14.29ms p(95)=17.68ms  p(99.9)=30.28ms
     http_reqs......................: 653205  5438.390483/s
     iteration_duration.............: avg=9.17ms  min=1.18ms   med=8.16ms  max=298.85ms p(90)=14.76ms p(95)=18.21ms  p(99.9)=31.07ms
     iterations.....................: 653105  5437.557912/s
     success_rate...................: 100.00% ✓ 653105      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-aot-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1952142     ✗ 0     
     data_received..................: 57 GB   474 MB/s
     data_sent......................: 782 MB  6.5 MB/s
     http_req_blocked...............: avg=3.41µs  min=902ns    med=2.33µs  max=210.61ms p(90)=3.56µs  p(95)=4.22µs   p(99.9)=32.58µs
     http_req_connecting............: avg=664ns   min=0s       med=0s      max=207.41ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9ms     min=806.49µs med=8.01ms  max=268.45ms p(90)=14.58ms p(95)=17.98ms  p(99.9)=30.94ms
       { expected_response:true }...: avg=9ms     min=806.49µs med=8.01ms  max=268.45ms p(90)=14.58ms p(95)=17.98ms  p(99.9)=30.94ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 650814
     http_req_receiving.............: avg=98.72µs min=24.62µs  med=47.18µs max=152.87ms p(90)=89.74µs p(95)=194.13µs p(99.9)=6.62ms 
     http_req_sending...............: avg=45.32µs min=4.44µs   med=8.52µs  max=181.2ms  p(90)=14.51µs p(95)=102.35µs p(99.9)=5.26ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.86ms  min=717.46µs med=7.9ms   max=259.33ms p(90)=14.33ms p(95)=17.69ms  p(99.9)=30.44ms
     http_reqs......................: 650814  5418.651941/s
     iteration_duration.............: avg=9.21ms  min=1.07ms   med=8.2ms   max=293.97ms p(90)=14.79ms p(95)=18.2ms   p(99.9)=31.19ms
     iterations.....................: 650714  5417.819345/s
     success_rate...................: 100.00% ✓ 650714      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.7.7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1935636     ✗ 0     
     data_received..................: 57 GB   470 MB/s
     data_sent......................: 776 MB  6.5 MB/s
     http_req_blocked...............: avg=3.13µs  min=862ns    med=2.37µs  max=8.87ms   p(90)=3.57µs  p(95)=4.21µs   p(99.9)=30.74µs
     http_req_connecting............: avg=364ns   min=0s       med=0s      max=8.74ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.09ms  min=807.63µs med=8.12ms  max=266.68ms p(90)=14.72ms p(95)=18.05ms  p(99.9)=30.67ms
       { expected_response:true }...: avg=9.09ms  min=807.63µs med=8.12ms  max=266.68ms p(90)=14.72ms p(95)=18.05ms  p(99.9)=30.67ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 645312
     http_req_receiving.............: avg=95.92µs min=24.46µs  med=47.34µs max=193.44ms p(90)=87.43µs p(95)=198.42µs p(99.9)=6.07ms 
     http_req_sending...............: avg=43.15µs min=4.2µs    med=8.65µs  max=80.33ms  p(90)=14.33µs p(95)=102.05µs p(99.9)=4.91ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.95ms  min=737.54µs med=8.01ms  max=231.85ms p(90)=14.49ms p(95)=17.77ms  p(99.9)=30.18ms
     http_reqs......................: 645312  5372.907003/s
     iteration_duration.............: avg=9.28ms  min=1.18ms   med=8.31ms  max=282.09ms p(90)=14.93ms p(95)=18.26ms  p(99.9)=30.96ms
     iterations.....................: 645212  5372.074397/s
     success_rate...................: 100.00% ✓ 645212      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.7.7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1887672     ✗ 0     
     data_received..................: 55 GB   459 MB/s
     data_sent......................: 756 MB  6.3 MB/s
     http_req_blocked...............: avg=2.51µs  min=751ns    med=2µs     max=6.42ms   p(90)=3.11µs  p(95)=3.68µs  p(99.9)=28.12µs
     http_req_connecting............: avg=138ns   min=0s       med=0s      max=3.39ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=9.33ms  min=816.79µs med=8.45ms  max=274.43ms p(90)=14.89ms p(95)=17.91ms p(99.9)=30.27ms
       { expected_response:true }...: avg=9.33ms  min=816.79µs med=8.45ms  max=274.43ms p(90)=14.89ms p(95)=17.91ms p(99.9)=30.27ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 629324
     http_req_receiving.............: avg=92.46µs min=25.5µs   med=45.95µs max=156.43ms p(90)=86.82µs p(95)=192.9µs p(99.9)=6ms    
     http_req_sending...............: avg=41.46µs min=4.23µs   med=8.07µs  max=189.12ms p(90)=13.56µs p(95)=100.5µs p(99.9)=4.69ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=9.2ms   min=775.45µs med=8.34ms  max=255.77ms p(90)=14.68ms p(95)=17.66ms p(99.9)=29.94ms
     http_reqs......................: 629324  5239.402731/s
     iteration_duration.............: avg=9.52ms  min=1.23ms   med=8.63ms  max=284.52ms p(90)=15.09ms p(95)=18.12ms p(99.9)=30.57ms
     iterations.....................: 629224  5238.570186/s
     success_rate...................: 100.00% ✓ 629224      ✗ 0     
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

     checks.........................: 100.00% ✓ 1860738     ✗ 0     
     data_received..................: 54 GB   451 MB/s
     data_sent......................: 746 MB  6.2 MB/s
     http_req_blocked...............: avg=3.2µs   min=782ns    med=2.03µs  max=17.75ms  p(90)=3.35µs  p(95)=4.06µs   p(99.9)=30.47µs
     http_req_connecting............: avg=647ns   min=0s       med=0s      max=17.73ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.46ms  min=820.81µs med=8.49ms  max=246.52ms p(90)=15.21ms p(95)=18.53ms  p(99.9)=31.63ms
       { expected_response:true }...: avg=9.46ms  min=820.81µs med=8.49ms  max=246.52ms p(90)=15.21ms p(95)=18.53ms  p(99.9)=31.63ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 620346
     http_req_receiving.............: avg=99.25µs min=24.7µs   med=46.64µs max=173.91ms p(90)=92.65µs p(95)=204.38µs p(99.9)=6.55ms 
     http_req_sending...............: avg=44.36µs min=4.35µs   med=8.47µs  max=74.26ms  p(90)=15.08µs p(95)=108.12µs p(99.9)=5.17ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.32ms  min=756.89µs med=8.37ms  max=238.2ms  p(90)=14.97ms p(95)=18.25ms  p(99.9)=31.11ms
     http_reqs......................: 620346  5164.8935/s
     iteration_duration.............: avg=9.66ms  min=1.3ms    med=8.68ms  max=276.96ms p(90)=15.42ms p(95)=18.76ms  p(99.9)=31.92ms
     iterations.....................: 620246  5164.060917/s
     success_rate...................: 100.00% ✓ 620246      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.7.7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1839975     ✗ 0     
     data_received..................: 54 GB   447 MB/s
     data_sent......................: 737 MB  6.1 MB/s
     http_req_blocked...............: avg=3.09µs  min=952ns    med=2.41µs  max=16.06ms  p(90)=3.72µs  p(95)=4.4µs    p(99.9)=34.05µs
     http_req_connecting............: avg=189ns   min=0s       med=0s      max=4.11ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.57ms  min=835.02µs med=8.59ms  max=281.46ms p(90)=15.46ms p(95)=18.8ms   p(99.9)=31.71ms
       { expected_response:true }...: avg=9.57ms  min=835.02µs med=8.59ms  max=281.46ms p(90)=15.46ms p(95)=18.8ms   p(99.9)=31.71ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 613425
     http_req_receiving.............: avg=99.71µs min=25.88µs  med=48.51µs max=167.78ms p(90)=93.86µs p(95)=208.14µs p(99.9)=6.3ms  
     http_req_sending...............: avg=44.02µs min=4.47µs   med=8.8µs   max=137.12ms p(90)=15.09µs p(95)=108.2µs  p(99.9)=4.88ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.42ms  min=789.9µs  med=8.47ms  max=280.99ms p(90)=15.22ms p(95)=18.52ms  p(99.9)=31.28ms
     http_reqs......................: 613425  5107.026895/s
     iteration_duration.............: avg=9.77ms  min=1.25ms   med=8.78ms  max=300.09ms p(90)=15.67ms p(95)=19.03ms  p(99.9)=32.03ms
     iterations.....................: 613325  5106.194352/s
     success_rate...................: 100.00% ✓ 613325      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.21-nightly.ea594d00)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1722441     ✗ 0     
     data_received..................: 50 GB   418 MB/s
     data_sent......................: 690 MB  5.7 MB/s
     http_req_blocked...............: avg=2.64µs  min=832ns    med=2.09µs  max=5.79ms   p(90)=3.29µs  p(95)=3.96µs   p(99.9)=31.18µs
     http_req_connecting............: avg=148ns   min=0s       med=0s      max=3.46ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=10.24ms min=908.05µs med=9.52ms  max=280.3ms  p(90)=14.69ms p(95)=17.95ms  p(99.9)=29.27ms
       { expected_response:true }...: avg=10.24ms min=908.05µs med=9.52ms  max=280.3ms  p(90)=14.69ms p(95)=17.95ms  p(99.9)=29.27ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 574247
     http_req_receiving.............: avg=95.5µs  min=24.49µs  med=49.14µs max=130.23ms p(90)=96.78µs p(95)=206.49µs p(99.9)=5.9ms  
     http_req_sending...............: avg=43.52µs min=4.68µs   med=8.81µs  max=138.63ms p(90)=15.4µs  p(95)=108.71µs p(99.9)=4.67ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=10.1ms  min=835.12µs med=9.42ms  max=259.63ms p(90)=14.44ms p(95)=17.66ms  p(99.9)=28.62ms
     http_reqs......................: 574247  4780.533628/s
     iteration_duration.............: avg=10.44ms min=1.56ms   med=9.7ms   max=292.82ms p(90)=14.91ms p(95)=18.17ms  p(99.9)=29.58ms
     iterations.....................: 574147  4779.70114/s
     success_rate...................: 100.00% ✓ 574147      ✗ 0     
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

     checks.........................: 100.00% ✓ 1684533     ✗ 0     
     data_received..................: 49 GB   409 MB/s
     data_sent......................: 675 MB  5.6 MB/s
     http_req_blocked...............: avg=2.69µs  min=781ns    med=2.13µs  max=4.97ms   p(90)=3.44µs  p(95)=4.13µs   p(99.9)=30.5µs 
     http_req_connecting............: avg=163ns   min=0s       med=0s      max=4.06ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=10.47ms min=916.81µs med=9.75ms  max=275.56ms p(90)=15.01ms p(95)=18.36ms  p(99.9)=29.95ms
       { expected_response:true }...: avg=10.47ms min=916.81µs med=9.75ms  max=275.56ms p(90)=15.01ms p(95)=18.36ms  p(99.9)=29.95ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 561611
     http_req_receiving.............: avg=96.35µs min=24.11µs  med=48.97µs max=249.36ms p(90)=97.04µs p(95)=208.64µs p(99.9)=6.17ms 
     http_req_sending...............: avg=44.16µs min=4.66µs   med=9.02µs  max=97.86ms  p(90)=15.78µs p(95)=110.18µs p(99.9)=4.6ms  
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=10.33ms min=872.17µs med=9.65ms  max=260.27ms p(90)=14.75ms p(95)=18.07ms  p(99.9)=29.5ms 
     http_reqs......................: 561611  4675.391236/s
     iteration_duration.............: avg=10.67ms min=1.53ms   med=9.93ms  max=285.57ms p(90)=15.23ms p(95)=18.59ms  p(99.9)=30.24ms
     iterations.....................: 561511  4674.55874/s
     success_rate...................: 100.00% ✓ 561511      ✗ 0     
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

     checks.........................: 100.00% ✓ 661194      ✗ 0     
     data_received..................: 19 GB   161 MB/s
     data_sent......................: 265 MB  2.2 MB/s
     http_req_blocked...............: avg=3.24µs  min=801ns   med=2.29µs  max=3.61ms   p(90)=4.46µs   p(95)=5.48µs   p(99.9)=38.82µs
     http_req_connecting............: avg=442ns   min=0s      med=0s      max=3.57ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=26.98ms min=1.93ms  med=26.37ms max=295.2ms  p(90)=34.84ms  p(95)=37.68ms  p(99.9)=52.27ms
       { expected_response:true }...: avg=26.98ms min=1.93ms  med=26.37ms max=295.2ms  p(90)=34.84ms  p(95)=37.68ms  p(99.9)=52.27ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 220498
     http_req_receiving.............: avg=82.59µs min=27.07µs med=58.62µs max=151.56ms p(90)=116.84µs p(95)=165.16µs p(99.9)=1.31ms 
     http_req_sending...............: avg=31.67µs min=4.57µs  med=10.01µs max=122.54ms p(90)=21.61µs  p(95)=83.42µs  p(99.9)=1.22ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=26.87ms min=1.85ms  med=26.26ms max=294.91ms p(90)=34.72ms  p(95)=37.55ms  p(99.9)=52.13ms
     http_reqs......................: 220498  1833.443805/s
     iteration_duration.............: avg=27.21ms min=8.89ms  med=26.58ms max=308.54ms p(90)=35.05ms  p(95)=37.9ms   p(99.9)=52.64ms
     iterations.....................: 220398  1832.612303/s
     success_rate...................: 100.00% ✓ 220398      ✗ 0     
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

     checks.........................: 100.00% ✓ 531651      ✗ 0     
     data_received..................: 16 GB   129 MB/s
     data_sent......................: 213 MB  1.8 MB/s
     http_req_blocked...............: avg=3.78µs  min=1.16µs  med=2.95µs  max=4.05ms   p(90)=4.51µs  p(95)=5.22µs   p(99.9)=34.01µs 
     http_req_connecting............: avg=549ns   min=0s      med=0s      max=4.01ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.6ms  min=2.01ms  med=32.63ms max=288.19ms p(90)=47.83ms p(95)=52.8ms   p(99.9)=78.36ms 
       { expected_response:true }...: avg=33.6ms  min=2.01ms  med=32.63ms max=288.19ms p(90)=47.83ms p(95)=52.8ms   p(99.9)=78.36ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 177317
     http_req_receiving.............: avg=73.14µs min=27.37µs med=61.45µs max=78.19ms  p(90)=97.09µs p(95)=112.74µs p(99.9)=819.22µs
     http_req_sending...............: avg=23.42µs min=5.25µs  med=12.45µs max=233.28ms p(90)=18.6µs  p(95)=22.49µs  p(99.9)=787.51µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.51ms min=1.95ms  med=32.54ms max=284.09ms p(90)=47.74ms p(95)=52.71ms  p(99.9)=78.12ms 
     http_reqs......................: 177317  1474.290741/s
     iteration_duration.............: avg=33.84ms min=4.68ms  med=32.85ms max=305.23ms p(90)=48.05ms p(95)=53.03ms  p(99.9)=79.01ms 
     iterations.....................: 177217  1473.459297/s
     success_rate...................: 100.00% ✓ 177217      ✗ 0     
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

     checks.........................: 100.00% ✓ 517764      ✗ 0     
     data_received..................: 15 GB   126 MB/s
     data_sent......................: 208 MB  1.7 MB/s
     http_req_blocked...............: avg=3.45µs  min=1.03µs  med=2.61µs  max=3.67ms   p(90)=4.1µs   p(95)=4.77µs   p(99.9)=33.97µs 
     http_req_connecting............: avg=534ns   min=0s      med=0s      max=3.63ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=34.53ms min=2.02ms  med=33.56ms max=271.56ms p(90)=50.09ms p(95)=55.33ms  p(99.9)=79.58ms 
       { expected_response:true }...: avg=34.53ms min=2.02ms  med=33.56ms max=271.56ms p(90)=50.09ms p(95)=55.33ms  p(99.9)=79.58ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 172688
     http_req_receiving.............: avg=70.99µs min=26.44µs med=59.94µs max=55.01ms  p(90)=95.94µs p(95)=111.88µs p(99.9)=677.19µs
     http_req_sending...............: avg=21.06µs min=4.88µs  med=10.85µs max=70.48ms  p(90)=16.64µs p(95)=20.47µs  p(99.9)=764.48µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=34.44ms min=1.97ms  med=33.47ms max=270.97ms p(90)=50.01ms p(95)=55.25ms  p(99.9)=79.39ms 
     http_reqs......................: 172688  1435.728963/s
     iteration_duration.............: avg=34.75ms min=3.88ms  med=33.76ms max=298.84ms p(90)=50.29ms p(95)=55.53ms  p(99.9)=80.17ms 
     iterations.....................: 172588  1434.897562/s
     success_rate...................: 100.00% ✓ 172588      ✗ 0     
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

     checks.........................: 100.00% ✓ 217347     ✗ 0    
     data_received..................: 6.4 GB  53 MB/s
     data_sent......................: 87 MB   723 kB/s
     http_req_blocked...............: avg=3.94µs  min=981ns   med=2.38µs  max=4.21ms   p(90)=3.8µs    p(95)=4.36µs   p(99.9)=42.72µs 
     http_req_connecting............: avg=1.27µs  min=0s      med=0s      max=4.16ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=82.5ms  min=3.43ms  med=79.75ms max=313.94ms p(90)=101.73ms p(95)=113.28ms p(99.9)=208ms   
       { expected_response:true }...: avg=82.5ms  min=3.43ms  med=79.75ms max=313.94ms p(90)=101.73ms p(95)=113.28ms p(99.9)=208ms   
     http_req_failed................: 0.00%   ✓ 0          ✗ 72549
     http_req_receiving.............: avg=74.75µs min=26.48µs med=64.77µs max=78.01ms  p(90)=97.63µs  p(95)=109.79µs p(99.9)=585.17µs
     http_req_sending...............: avg=21.91µs min=4.44µs  med=11.42µs max=153.8ms  p(90)=17.16µs  p(95)=18.97µs  p(99.9)=558.73µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=82.4ms  min=3.32ms  med=79.67ms max=313.83ms p(90)=101.64ms p(95)=113.14ms p(99.9)=207.8ms 
     http_reqs......................: 72549   602.14499/s
     iteration_duration.............: avg=82.83ms min=21.36ms med=79.97ms max=329.61ms p(90)=101.97ms p(95)=113.54ms p(99.9)=209.79ms
     iterations.....................: 72449   601.315006/s
     success_rate...................: 100.00% ✓ 72449      ✗ 0    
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

     checks.........................: 100.00% ✓ 193269     ✗ 0    
     data_received..................: 5.6 GB  47 MB/s
     data_sent......................: 78 MB   643 kB/s
     http_req_blocked...............: avg=4.58µs  min=1.03µs  med=2.95µs  max=3.62ms   p(90)=4.39µs   p(95)=4.92µs   p(99.9)=47.42µs 
     http_req_connecting............: avg=1.46µs  min=0s      med=0s      max=3.58ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=92.75ms min=4.23ms  med=90.76ms max=316.06ms p(90)=125.45ms p(95)=135.48ms p(99.9)=178.96ms
       { expected_response:true }...: avg=92.75ms min=4.23ms  med=90.76ms max=316.06ms p(90)=125.45ms p(95)=135.48ms p(99.9)=178.96ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 64523
     http_req_receiving.............: avg=75.2µs  min=28.5µs  med=71.02µs max=2.02ms   p(90)=101.96µs p(95)=114.57µs p(99.9)=548.5µs 
     http_req_sending...............: avg=19.99µs min=5.07µs  med=14.64µs max=94.37ms  p(90)=19.97µs  p(95)=21.77µs  p(99.9)=499.24µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=92.66ms min=4.17ms  med=90.67ms max=315.57ms p(90)=125.35ms p(95)=135.39ms p(99.9)=178.76ms
     http_reqs......................: 64523   535.152898/s
     iteration_duration.............: avg=93.15ms min=23.07ms med=91.03ms max=323.93ms p(90)=125.72ms p(95)=135.78ms p(99.9)=180.69ms
     iterations.....................: 64423   534.323499/s
     success_rate...................: 100.00% ✓ 64423      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.77e41c87)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 189672     ✗ 0    
     data_received..................: 5.5 GB  46 MB/s
     data_sent......................: 76 MB   631 kB/s
     http_req_blocked...............: avg=4.55µs  min=1.01µs  med=2.74µs  max=3.78ms   p(90)=4.13µs   p(95)=4.69µs   p(99.9)=50.58µs 
     http_req_connecting............: avg=1.59µs  min=0s      med=0s      max=3.73ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=94.52ms min=4.58ms  med=92.63ms max=312.61ms p(90)=125.35ms p(95)=135.51ms p(99.9)=177.74ms
       { expected_response:true }...: avg=94.52ms min=4.58ms  med=92.63ms max=312.61ms p(90)=125.35ms p(95)=135.51ms p(99.9)=177.74ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 63324
     http_req_receiving.............: avg=76.32µs min=28.72µs med=71.19µs max=30.75ms  p(90)=103.5µs  p(95)=115.7µs  p(99.9)=476.9µs 
     http_req_sending...............: avg=20.97µs min=4.79µs  med=13.42µs max=174.91ms p(90)=19.09µs  p(95)=21.01µs  p(99.9)=536.53µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=94.43ms min=4.46ms  med=92.54ms max=312.51ms p(90)=125.27ms p(95)=135.43ms p(99.9)=177.44ms
     http_reqs......................: 63324   525.10411/s
     iteration_duration.............: avg=94.91ms min=10.23ms med=92.9ms  max=331.41ms p(90)=125.62ms p(95)=135.78ms p(99.9)=179.5ms 
     iterations.....................: 63224   524.274876/s
     success_rate...................: 100.00% ✓ 63224      ✗ 0    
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

     checks.........................: 100.00% ✓ 108618     ✗ 0    
     data_received..................: 3.2 GB  26 MB/s
     data_sent......................: 44 MB   361 kB/s
     http_req_blocked...............: avg=8.01µs   min=1.1µs   med=3.1µs    max=10.15ms  p(90)=4.48µs   p(95)=5.04µs   p(99.9)=1.4ms   
     http_req_connecting............: avg=4.7µs    min=0s      med=0s       max=9.97ms   p(90)=0s       p(95)=0s       p(99.9)=1.38ms  
     http_req_duration..............: avg=165.1ms  min=5.17ms  med=146.89ms max=886.25ms p(90)=196.93ms p(95)=220.68ms p(99.9)=701.02ms
       { expected_response:true }...: avg=165.1ms  min=5.17ms  med=146.89ms max=886.25ms p(90)=196.93ms p(95)=220.68ms p(99.9)=701.02ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 36306
     http_req_receiving.............: avg=87.54µs  min=30.55µs med=84.86µs  max=10.27ms  p(90)=114.55µs p(95)=125.63µs p(99.9)=674.16µs
     http_req_sending...............: avg=26.23µs  min=5.2µs   med=16.3µs   max=65.81ms  p(90)=20.52µs  p(95)=22.24µs  p(99.9)=2.27ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=164.99ms min=5.09ms  med=146.78ms max=886.17ms p(90)=196.81ms p(95)=220.58ms p(99.9)=700.94ms
     http_reqs......................: 36306   300.627625/s
     iteration_duration.............: avg=165.81ms min=27.53ms med=147.27ms max=886.44ms p(90)=197.36ms p(95)=221.12ms p(99.9)=701.26ms
     iterations.....................: 36206   299.799587/s
     success_rate...................: 100.00% ✓ 36206      ✗ 0    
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

     checks.........................: 100.00% ✓ 98886      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   328 kB/s
     http_req_blocked...............: avg=7.54µs   min=1.1µs   med=3µs      max=9.05ms   p(90)=4.23µs   p(95)=4.72µs   p(99.9)=1.09ms  
     http_req_connecting............: avg=3.88µs   min=0s      med=0s       max=6.9ms    p(90)=0s       p(95)=0s       p(99.9)=950.51µs
     http_req_duration..............: avg=181.36ms min=7.57ms  med=180.31ms max=317.99ms p(90)=193.29ms p(95)=198.08ms p(99.9)=263.96ms
       { expected_response:true }...: avg=181.36ms min=7.57ms  med=180.31ms max=317.99ms p(90)=193.29ms p(95)=198.08ms p(99.9)=263.96ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33062
     http_req_receiving.............: avg=86.03µs  min=32.96µs med=80.96µs  max=68.18ms  p(90)=109.85µs p(95)=120.51µs p(99.9)=441.1µs 
     http_req_sending...............: avg=22.34µs  min=4.94µs  med=15.33µs  max=47.06ms  p(90)=19.3µs   p(95)=21.01µs  p(99.9)=1.21ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=181.25ms min=7.48ms  med=180.21ms max=317.86ms p(90)=193.19ms p(95)=197.97ms p(99.9)=263.89ms
     http_reqs......................: 33062   273.275617/s
     iteration_duration.............: avg=182.15ms min=43.9ms  med=180.66ms max=326.96ms p(90)=193.56ms p(95)=198.4ms  p(99.9)=265.1ms 
     iterations.....................: 32962   272.449062/s
     success_rate...................: 100.00% ✓ 32962      ✗ 0    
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

