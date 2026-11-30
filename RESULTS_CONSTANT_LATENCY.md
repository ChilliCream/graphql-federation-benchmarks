## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.0-p.25 | 3,612 | 3,631 | 3,588 | 0.5% | 151 MB | 42.9 KB |  |
| fusion-nightly-fed-net-11 | 16.8.0-p.25 | 3,600 | 3,610 | 3,592 | 0.2% | 352 MB | 100.2 KB |  |
| fusion-nightly-aot-11 | 16.8.0-p.25 | 3,599 | 3,616 | 3,596 | 0.2% | 90 MB | 25.7 KB |  |
| fusion-fed-aot-11 | 16.7.7 | 3,598 | 3,605 | 3,595 | 0.1% | 116 MB | 32.9 KB |  |
| fusion-nightly-net-11 | 16.8.0-p.25 | 3,598 | 3,619 | 3,589 | 0.3% | 355 MB | 100.9 KB |  |
| fusion-aot-11 | 16.7.7 | 3,589 | 3,594 | 3,538 | 0.7% | 111 MB | 31.5 KB |  |
| fusion-nightly-fed-aot-11 | 16.8.0-p.25 | 3,581 | 3,592 | 3,570 | 0.3% | 97 MB | 27.8 KB |  |
| fusion-net-11 | 16.7.7 | 3,572 | 3,594 | 3,567 | 0.3% | 362 MB | 103.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,549 | 3,558 | 3,520 | 0.5% | 2,310 MB | 666.6 KB |  |
| nitro-router-fed | 16.8.0-p.25 | 3,540 | 3,559 | 3,529 | 0.3% | 147 MB | 42.6 KB |  |
| fusion-fed-net-11 | 16.7.7 | 3,514 | 3,519 | 3,502 | 0.2% | 361 MB | 105.2 KB |  |
| hive-router | v0.3.21 | 3,392 | 3,397 | 3,373 | 0.4% | 90 MB | 27.0 KB |  |
| hive-router-nightly | v0.3.21-nightly.ea594d00 | 3,368 | 3,382 | 3,352 | 0.3% | 89 MB | 27.2 KB |  |
| grafbase | 0.53.5 | 1,451 | 1,464 | 1,444 | 0.5% | 101 MB | 71.2 KB |  |
| cosmo | 0.378.1 | 1,406 | 1,407 | 1,405 | 0.1% | 150 MB | 109.4 KB |  |
| caliban | 3.2.1 | 1,397 | 1,408 | 1,393 | 0.5% | 5,570 MB | 4,082.9 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 589 | 591 | 588 | 0.2% | 2,599 MB | 4,517.7 KB |  |
| apollo-router | v2.19.1 | 490 | 491 | 489 | 0.2% | 179 MB | 373.9 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.77e41c87 | 478 | 479 | 477 | 0.2% | 197 MB | 421.2 KB |  |
| hive-gateway | 2.15.10 | 287 | 289 | 286 | 0.4% | 3,283 MB | 11,712.8 KB |  |
| apollo-gateway | 2.14.4 | 267 | 270 | 267 | 0.5% | 2,172 MB | 8,329.9 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1310433     ✗ 0     
     data_received..................: 38 GB   316 MB/s
     data_sent......................: 525 MB  4.3 MB/s
     http_req_blocked...............: avg=2.43µs  min=801ns   med=1.82µs  max=4.34ms   p(90)=3.04µs  p(95)=3.87µs   p(99.9)=24.58µs
     http_req_connecting............: avg=231ns   min=0s      med=0s      max=4.28ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.53ms min=8.08ms  med=13.12ms max=267.28ms p(90)=16.64ms p(95)=17.9ms   p(99.9)=25.07ms
       { expected_response:true }...: avg=13.53ms min=8.08ms  med=13.12ms max=267.28ms p(90)=16.64ms p(95)=17.9ms   p(99.9)=25.07ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 436911
     http_req_receiving.............: avg=67.72µs min=23.72µs med=43.99µs max=115.66ms p(90)=91.81µs p(95)=166.11µs p(99.9)=1.65ms 
     http_req_sending...............: avg=31.53µs min=4.25µs  med=7.83µs  max=192.07ms p(90)=16.42µs p(95)=91.12µs  p(99.9)=1.73ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.43ms min=8.04ms  med=13.02ms max=267.1ms  p(90)=16.54ms p(95)=17.78ms  p(99.9)=24.89ms
     http_reqs......................: 436911  3612.403002/s
     iteration_duration.............: avg=13.72ms min=8.25ms  med=13.31ms max=284.78ms p(90)=16.83ms p(95)=18.08ms  p(99.9)=25.31ms
     iterations.....................: 436811  3611.576197/s
     success_rate...................: 100.00% ✓ 436811      ✗ 0     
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

     checks.........................: 100.00% ✓ 1306065     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 523 MB  4.3 MB/s
     http_req_blocked...............: avg=2.91µs  min=891ns   med=2.28µs  max=4.17ms   p(90)=3.71µs  p(95)=4.56µs   p(99.9)=30.48µs
     http_req_connecting............: avg=232ns   min=0s      med=0s      max=4.12ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.57ms min=7.96ms  med=13.12ms max=286.34ms p(90)=16.82ms p(95)=18.14ms  p(99.9)=25.76ms
       { expected_response:true }...: avg=13.57ms min=7.96ms  med=13.12ms max=286.34ms p(90)=16.82ms p(95)=18.14ms  p(99.9)=25.76ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 435455
     http_req_receiving.............: avg=74.32µs min=24.42µs med=46.08µs max=111.12ms p(90)=98.62µs p(95)=186.14µs p(99.9)=2.05ms 
     http_req_sending...............: avg=34.88µs min=4.46µs  med=8.63µs  max=159.43ms p(90)=17.88µs p(95)=99.3µs   p(99.9)=2.09ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.46ms min=7.9ms   med=13.02ms max=273.69ms p(90)=16.7ms  p(95)=18.01ms  p(99.9)=25.56ms
     http_reqs......................: 435455  3600.332675/s
     iteration_duration.............: avg=13.77ms min=8.09ms  med=13.32ms max=313.68ms p(90)=17.02ms p(95)=18.34ms  p(99.9)=25.97ms
     iterations.....................: 435355  3599.505877/s
     success_rate...................: 100.00% ✓ 435355      ✗ 0     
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

     checks.........................: 100.00% ✓ 1305834     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 523 MB  4.3 MB/s
     http_req_blocked...............: avg=2.41µs  min=771ns  med=1.84µs  max=4.82ms   p(90)=3.07µs  p(95)=3.82µs   p(99.9)=23.68µs
     http_req_connecting............: avg=217ns   min=0s     med=0s      max=3.63ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.58ms min=8.08ms med=13.18ms max=285.18ms p(90)=16.71ms p(95)=17.96ms  p(99.9)=25.27ms
       { expected_response:true }...: avg=13.58ms min=8.08ms med=13.18ms max=285.18ms p(90)=16.71ms p(95)=17.96ms  p(99.9)=25.27ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 435378
     http_req_receiving.............: avg=68.9µs  min=24µs   med=43.77µs max=129.22ms p(90)=92.53µs p(95)=169.72µs p(99.9)=1.77ms 
     http_req_sending...............: avg=30.37µs min=4.04µs med=7.85µs  max=68.64ms  p(90)=16.28µs p(95)=91.72µs  p(99.9)=1.8ms  
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.48ms min=8.04ms med=13.08ms max=284.92ms p(90)=16.6ms  p(95)=17.84ms  p(99.9)=25.07ms
     http_reqs......................: 435378  3599.66915/s
     iteration_duration.............: avg=13.77ms min=8.24ms med=13.37ms max=294.16ms p(90)=16.9ms  p(95)=18.15ms  p(99.9)=25.47ms
     iterations.....................: 435278  3598.842358/s
     success_rate...................: 100.00% ✓ 435278      ✗ 0     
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

     checks.........................: 100.00% ✓ 1305312     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 523 MB  4.3 MB/s
     http_req_blocked...............: avg=2.45µs  min=821ns   med=1.9µs   max=4.07ms   p(90)=3.11µs  p(95)=3.86µs   p(99.9)=24.51µs
     http_req_connecting............: avg=212ns   min=0s      med=0s      max=4.02ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.58ms min=8.1ms   med=13.18ms max=281.81ms p(90)=16.63ms p(95)=17.86ms  p(99.9)=24.96ms
       { expected_response:true }...: avg=13.58ms min=8.1ms   med=13.18ms max=281.81ms p(90)=16.63ms p(95)=17.86ms  p(99.9)=24.96ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 435204
     http_req_receiving.............: avg=69.65µs min=25.04µs med=44.78µs max=80.54ms  p(90)=93.07µs p(95)=175.07µs p(99.9)=1.68ms 
     http_req_sending...............: avg=32.09µs min=4.43µs  med=8.04µs  max=184.07ms p(90)=15.94µs p(95)=94.98µs  p(99.9)=1.7ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.48ms min=8.05ms  med=13.08ms max=281.74ms p(90)=16.52ms p(95)=17.73ms  p(99.9)=24.73ms
     http_reqs......................: 435204  3598.167577/s
     iteration_duration.............: avg=13.78ms min=8.24ms  med=13.37ms max=293.53ms p(90)=16.82ms p(95)=18.05ms  p(99.9)=25.17ms
     iterations.....................: 435104  3597.340799/s
     success_rate...................: 100.00% ✓ 435104      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-net-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1305507     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 523 MB  4.3 MB/s
     http_req_blocked...............: avg=2.76µs  min=792ns   med=2.2µs   max=4.04ms   p(90)=3.53µs  p(95)=4.3µs    p(99.9)=28.96µs
     http_req_connecting............: avg=210ns   min=0s      med=0s      max=4ms      p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.57ms min=8.08ms  med=13.13ms max=284.26ms p(90)=16.83ms p(95)=18.16ms  p(99.9)=25.86ms
       { expected_response:true }...: avg=13.57ms min=8.08ms  med=13.13ms max=284.26ms p(90)=16.83ms p(95)=18.16ms  p(99.9)=25.86ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 435269
     http_req_receiving.............: avg=72.36µs min=24.19µs med=44.21µs max=167.68ms p(90)=95.66µs p(95)=184.47µs p(99.9)=1.97ms 
     http_req_sending...............: avg=33.47µs min=4.31µs  med=8.28µs  max=162.01ms p(90)=17.27µs p(95)=99.43µs  p(99.9)=2.03ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.47ms min=8.01ms  med=13.03ms max=283.63ms p(90)=16.72ms p(95)=18.03ms  p(99.9)=25.59ms
     http_reqs......................: 435269  3598.843424/s
     iteration_duration.............: avg=13.77ms min=8.35ms  med=13.33ms max=298.21ms p(90)=17.03ms p(95)=18.36ms  p(99.9)=26.08ms
     iterations.....................: 435169  3598.016615/s
     success_rate...................: 100.00% ✓ 435169      ✗ 0     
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

     checks.........................: 100.00% ✓ 1302195     ✗ 0     
     data_received..................: 38 GB   314 MB/s
     data_sent......................: 522 MB  4.3 MB/s
     http_req_blocked...............: avg=3.06µs  min=791ns   med=2.16µs  max=7.92ms   p(90)=3.52µs  p(95)=4.27µs   p(99.9)=26.03µs
     http_req_connecting............: avg=541ns   min=0s      med=0s      max=7.87ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.61ms min=8.1ms   med=13.18ms max=280.09ms p(90)=16.72ms p(95)=18.03ms  p(99.9)=25.71ms
       { expected_response:true }...: avg=13.61ms min=8.1ms   med=13.18ms max=280.09ms p(90)=16.72ms p(95)=18.03ms  p(99.9)=25.71ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 434165
     http_req_receiving.............: avg=70.85µs min=23.99µs med=44.17µs max=98.89ms  p(90)=92.89µs p(95)=183.55µs p(99.9)=1.85ms 
     http_req_sending...............: avg=33.18µs min=4.34µs  med=8.62µs  max=168.9ms  p(90)=17.11µs p(95)=100µs    p(99.9)=1.84ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.51ms min=8.01ms  med=13.08ms max=279.29ms p(90)=16.6ms  p(95)=17.9ms   p(99.9)=25.43ms
     http_reqs......................: 434165  3589.310479/s
     iteration_duration.............: avg=13.81ms min=8.33ms  med=13.37ms max=307.29ms p(90)=16.92ms p(95)=18.23ms  p(99.9)=25.95ms
     iterations.....................: 434065  3588.483763/s
     success_rate...................: 100.00% ✓ 434065      ✗ 0     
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

     checks.........................: 100.00% ✓ 1299354     ✗ 0     
     data_received..................: 38 GB   313 MB/s
     data_sent......................: 521 MB  4.3 MB/s
     http_req_blocked...............: avg=2.92µs  min=772ns   med=1.9µs   max=8.99ms   p(90)=3.21µs  p(95)=4µs      p(99.9)=25.76µs
     http_req_connecting............: avg=603ns   min=0s      med=0s      max=8.92ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.64ms min=7.98ms  med=13.24ms max=268.7ms  p(90)=16.77ms p(95)=18.02ms  p(99.9)=25.64ms
       { expected_response:true }...: avg=13.64ms min=7.98ms  med=13.24ms max=268.7ms  p(90)=16.77ms p(95)=18.02ms  p(99.9)=25.64ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 433218
     http_req_receiving.............: avg=69.86µs min=24.03µs med=42.58µs max=159ms    p(90)=93.01µs p(95)=170.91µs p(99.9)=1.95ms 
     http_req_sending...............: avg=33.37µs min=3.99µs  med=7.81µs  max=170.89ms p(90)=16.79µs p(95)=93.71µs  p(99.9)=1.92ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.54ms min=7.92ms  med=13.15ms max=268.47ms p(90)=16.66ms p(95)=17.89ms  p(99.9)=25.36ms
     http_reqs......................: 433218  3581.779298/s
     iteration_duration.............: avg=13.84ms min=8.14ms  med=13.43ms max=287.67ms p(90)=16.96ms p(95)=18.21ms  p(99.9)=25.83ms
     iterations.....................: 433118  3580.952513/s
     success_rate...................: 100.00% ✓ 433118      ✗ 0     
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

     checks.........................: 100.00% ✓ 1295946     ✗ 0     
     data_received..................: 38 GB   313 MB/s
     data_sent......................: 519 MB  4.3 MB/s
     http_req_blocked...............: avg=2.83µs  min=841ns   med=2.27µs  max=3.4ms    p(90)=3.58µs  p(95)=4.31µs   p(99.9)=31.12µs
     http_req_connecting............: avg=204ns   min=0s      med=0s      max=3.36ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.67ms min=8.2ms   med=13.23ms max=281.36ms p(90)=16.94ms p(95)=18.26ms  p(99.9)=26.14ms
       { expected_response:true }...: avg=13.67ms min=8.2ms   med=13.23ms max=281.36ms p(90)=16.94ms p(95)=18.26ms  p(99.9)=26.14ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 432082
     http_req_receiving.............: avg=73.07µs min=24.26µs med=45.44µs max=169.47ms p(90)=95.52µs p(95)=183.44µs p(99.9)=1.91ms 
     http_req_sending...............: avg=34.34µs min=4.52µs  med=8.6µs   max=159.5ms  p(90)=17.45µs p(95)=100.35µs p(99.9)=1.98ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.57ms min=8.08ms  med=13.12ms max=262.98ms p(90)=16.82ms p(95)=18.13ms  p(99.9)=25.89ms
     http_reqs......................: 432082  3572.361119/s
     iteration_duration.............: avg=13.88ms min=8.39ms  med=13.42ms max=291.35ms p(90)=17.14ms p(95)=18.46ms  p(99.9)=26.37ms
     iterations.....................: 431982  3571.534341/s
     success_rate...................: 100.00% ✓ 431982      ✗ 0     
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

     checks.........................: 100.00% ✓ 1287927     ✗ 0     
     data_received..................: 38 GB   310 MB/s
     data_sent......................: 516 MB  4.3 MB/s
     http_req_blocked...............: avg=2.73µs  min=802ns   med=1.95µs  max=7.11ms   p(90)=3.25µs  p(95)=4.05µs   p(99.9)=26.81µs
     http_req_connecting............: avg=406ns   min=0s      med=0s      max=6.95ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.76ms min=8.28ms  med=13.34ms max=281.48ms p(90)=16.89ms p(95)=18.17ms  p(99.9)=25.81ms
       { expected_response:true }...: avg=13.76ms min=8.28ms  med=13.34ms max=281.48ms p(90)=16.89ms p(95)=18.17ms  p(99.9)=25.81ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 429409
     http_req_receiving.............: avg=70.55µs min=23.68µs med=44.5µs  max=122.94ms p(90)=96.23µs p(95)=178.09µs p(99.9)=1.84ms 
     http_req_sending...............: avg=32.85µs min=4.5µs   med=8.32µs  max=131.65ms p(90)=17.56µs p(95)=96.43µs  p(99.9)=1.95ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.66ms min=8.23ms  med=13.24ms max=278.79ms p(90)=16.77ms p(95)=18.04ms  p(99.9)=25.56ms
     http_reqs......................: 429409  3549.86285/s
     iteration_duration.............: avg=13.96ms min=8.46ms  med=13.53ms max=292.77ms p(90)=17.08ms p(95)=18.36ms  p(99.9)=26.02ms
     iterations.....................: 429309  3549.036164/s
     success_rate...................: 100.00% ✓ 429309      ✗ 0     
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

     checks.........................: 100.00% ✓ 1284531     ✗ 0     
     data_received..................: 38 GB   310 MB/s
     data_sent......................: 515 MB  4.3 MB/s
     http_req_blocked...............: avg=2.92µs  min=831ns  med=2.32µs  max=5.3ms    p(90)=3.66µs  p(95)=4.39µs   p(99.9)=29.13µs
     http_req_connecting............: avg=234ns   min=0s     med=0s      max=4.17ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.8ms  min=8.07ms med=13.37ms max=311.4ms  p(90)=17.06ms p(95)=18.39ms  p(99.9)=25.98ms
       { expected_response:true }...: avg=13.8ms  min=8.07ms med=13.37ms max=311.4ms  p(90)=17.06ms p(95)=18.39ms  p(99.9)=25.98ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 428277
     http_req_receiving.............: avg=72.23µs min=24.1µs med=45.4µs  max=19.76ms  p(90)=95.45µs p(95)=182.71µs p(99.9)=1.97ms 
     http_req_sending...............: avg=32.77µs min=4.28µs med=8.6µs   max=166.88ms p(90)=17.18µs p(95)=99.37µs  p(99.9)=1.81ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.7ms  min=7.79ms med=13.27ms max=305.55ms p(90)=16.94ms p(95)=18.26ms  p(99.9)=25.71ms
     http_reqs......................: 428277  3540.778322/s
     iteration_duration.............: avg=14ms    min=8.26ms med=13.57ms max=320.78ms p(90)=17.26ms p(95)=18.59ms  p(99.9)=26.21ms
     iterations.....................: 428177  3539.951572/s
     success_rate...................: 100.00% ✓ 428177      ✗ 0     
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

     checks.........................: 100.00% ✓ 1274979     ✗ 0     
     data_received..................: 37 GB   308 MB/s
     data_sent......................: 511 MB  4.2 MB/s
     http_req_blocked...............: avg=2.5µs   min=832ns   med=1.92µs  max=3.92ms   p(90)=3.1µs   p(95)=3.85µs   p(99.9)=25.49µs
     http_req_connecting............: avg=243ns   min=0s      med=0s      max=3.87ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.91ms min=8.22ms  med=13.51ms max=266.92ms p(90)=17.09ms p(95)=18.36ms  p(99.9)=25.99ms
       { expected_response:true }...: avg=13.91ms min=8.22ms  med=13.51ms max=266.92ms p(90)=17.09ms p(95)=18.36ms  p(99.9)=25.99ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 425093
     http_req_receiving.............: avg=70.58µs min=24.07µs med=44.07µs max=239.32ms p(90)=92.4µs  p(95)=170.12µs p(99.9)=1.86ms 
     http_req_sending...............: avg=31.01µs min=4.45µs  med=8.09µs  max=215.86ms p(90)=16µs    p(95)=91.21µs  p(99.9)=1.73ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.81ms min=8.17ms  med=13.42ms max=266.75ms p(90)=16.98ms p(95)=18.24ms  p(99.9)=25.78ms
     http_reqs......................: 425093  3514.467504/s
     iteration_duration.............: avg=14.1ms  min=8.39ms  med=13.71ms max=314.95ms p(90)=17.28ms p(95)=18.55ms  p(99.9)=26.22ms
     iterations.....................: 424993  3513.640752/s
     success_rate...................: 100.00% ✓ 424993      ✗ 0     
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

     checks.........................: 100.00% ✓ 1230765     ✗ 0     
     data_received..................: 36 GB   297 MB/s
     data_sent......................: 493 MB  4.1 MB/s
     http_req_blocked...............: avg=2.59µs  min=791ns   med=1.92µs  max=3.9ms    p(90)=3.44µs  p(95)=4.37µs   p(99.9)=29.75µs
     http_req_connecting............: avg=249ns   min=0s      med=0s      max=3.87ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=14.42ms min=8.34ms  med=14.06ms max=290.06ms p(90)=17.47ms p(95)=18.69ms  p(99.9)=26.46ms
       { expected_response:true }...: avg=14.42ms min=8.34ms  med=14.06ms max=290.06ms p(90)=17.47ms p(95)=18.69ms  p(99.9)=26.46ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 410355
     http_req_receiving.............: avg=69.61µs min=23.73µs med=45.07µs max=18.52ms  p(90)=98.8µs  p(95)=176.97µs p(99.9)=1.6ms  
     http_req_sending...............: avg=32.15µs min=4.07µs  med=8.17µs  max=187.01ms p(90)=17.83µs p(95)=96.84µs  p(99.9)=1.8ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=14.32ms min=8.27ms  med=13.97ms max=289.67ms p(90)=17.36ms p(95)=18.57ms  p(99.9)=26.26ms
     http_reqs......................: 410355  3392.233764/s
     iteration_duration.............: avg=14.61ms min=8.5ms   med=14.25ms max=303.41ms p(90)=17.66ms p(95)=18.88ms  p(99.9)=26.71ms
     iterations.....................: 410255  3391.407105/s
     success_rate...................: 100.00% ✓ 410255      ✗ 0     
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

     checks.........................: 100.00% ✓ 1222278     ✗ 0     
     data_received..................: 36 GB   295 MB/s
     data_sent......................: 490 MB  4.0 MB/s
     http_req_blocked...............: avg=2.56µs  min=842ns   med=1.93µs  max=4.27ms   p(90)=3.37µs  p(95)=4.25µs   p(99.9)=27.02µs
     http_req_connecting............: avg=242ns   min=0s      med=0s      max=4.21ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=14.51ms min=8.55ms  med=14.16ms max=273.67ms p(90)=17.59ms p(95)=18.83ms  p(99.9)=26.34ms
       { expected_response:true }...: avg=14.51ms min=8.55ms  med=14.16ms max=273.67ms p(90)=17.59ms p(95)=18.83ms  p(99.9)=26.34ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 407526
     http_req_receiving.............: avg=70.88µs min=23.77µs med=44.44µs max=156.32ms p(90)=98.39µs p(95)=179.41µs p(99.9)=1.66ms 
     http_req_sending...............: avg=31.96µs min=4.46µs  med=8.35µs  max=150.78ms p(90)=18.38µs p(95)=97.98µs  p(99.9)=1.69ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=14.41ms min=8.5ms   med=14.07ms max=273.55ms p(90)=17.48ms p(95)=18.71ms  p(99.9)=26.07ms
     http_reqs......................: 407526  3368.817374/s
     iteration_duration.............: avg=14.71ms min=8.7ms   med=14.36ms max=293.55ms p(90)=17.78ms p(95)=19.02ms  p(99.9)=26.6ms 
     iterations.....................: 407426  3367.990723/s
     success_rate...................: 100.00% ✓ 407426      ✗ 0     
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

     checks.........................: 100.00% ✓ 530661      ✗ 0     
     data_received..................: 16 GB   127 MB/s
     data_sent......................: 213 MB  1.7 MB/s
     http_req_blocked...............: avg=3.13µs  min=842ns   med=2.18µs  max=3.32ms   p(90)=4.48µs   p(95)=5.42µs   p(99.9)=31.21µs
     http_req_connecting............: avg=405ns   min=0s      med=0s      max=3.28ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=33.66ms min=17.46ms med=33.4ms  max=325.04ms p(90)=39.33ms  p(95)=41.02ms  p(99.9)=48.78ms
       { expected_response:true }...: avg=33.66ms min=17.46ms med=33.4ms  max=325.04ms p(90)=39.33ms  p(95)=41.02ms  p(99.9)=48.78ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 176987
     http_req_receiving.............: avg=78.16µs min=25.31µs med=54.96µs max=32.19ms  p(90)=117.42µs p(95)=156.39µs p(99.9)=1.28ms 
     http_req_sending...............: avg=27.06µs min=4.41µs  med=9.26µs  max=178.29ms p(90)=21.56µs  p(95)=32.33µs  p(99.9)=1.15ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=33.56ms min=17.39ms med=33.29ms max=324.62ms p(90)=39.22ms  p(95)=40.91ms  p(99.9)=48.47ms
     http_reqs......................: 176987  1451.445463/s
     iteration_duration.............: avg=33.91ms min=20.22ms med=33.63ms max=344.38ms p(90)=39.55ms  p(95)=41.24ms  p(99.9)=49.03ms
     iterations.....................: 176887  1450.625377/s
     success_rate...................: 100.00% ✓ 176887      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 514269      ✗ 0     
     data_received..................: 15 GB   123 MB/s
     data_sent......................: 206 MB  1.7 MB/s
     http_req_blocked...............: avg=3.5µs   min=1.02µs  med=2.67µs  max=3.54ms   p(90)=4.28µs  p(95)=5.02µs   p(99.9)=34.97µs 
     http_req_connecting............: avg=518ns   min=0s      med=0s      max=3.51ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=34.77ms min=18.21ms med=34.21ms max=296.24ms p(90)=41.5ms  p(95)=43.84ms  p(99.9)=56.08ms 
       { expected_response:true }...: avg=34.77ms min=18.21ms med=34.21ms max=296.24ms p(90)=41.5ms  p(95)=43.84ms  p(99.9)=56.08ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 171523
     http_req_receiving.............: avg=72µs    min=24.01µs med=60.07µs max=77.76ms  p(90)=98.35µs p(95)=115.57µs p(99.9)=728.33µs
     http_req_sending...............: avg=25.59µs min=4.83µs  med=11.17µs max=191.4ms  p(90)=17.8µs  p(95)=21.79µs  p(99.9)=782.12µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=34.67ms min=18.07ms med=34.12ms max=295.77ms p(90)=41.41ms p(95)=43.75ms  p(99.9)=55.87ms 
     http_reqs......................: 171523  1406.299596/s
     iteration_duration.............: avg=34.99ms min=20.61ms med=34.42ms max=304.51ms p(90)=41.71ms p(95)=44.03ms  p(99.9)=56.41ms 
     iterations.....................: 171423  1405.479706/s
     success_rate...................: 100.00% ✓ 171423      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 511104      ✗ 0     
     data_received..................: 15 GB   122 MB/s
     data_sent......................: 205 MB  1.7 MB/s
     http_req_blocked...............: avg=3.7µs   min=1.04µs  med=2.77µs  max=4.38ms   p(90)=4.4µs   p(95)=5.13µs   p(99.9)=35µs    
     http_req_connecting............: avg=618ns   min=0s      med=0s      max=4.33ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=34.98ms min=18.21ms med=34.47ms max=309.52ms p(90)=41.34ms p(95)=43.62ms  p(99.9)=56.16ms 
       { expected_response:true }...: avg=34.98ms min=18.21ms med=34.47ms max=309.52ms p(90)=41.34ms p(95)=43.62ms  p(99.9)=56.16ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 170468
     http_req_receiving.............: avg=72.32µs min=26.74µs med=60.2µs  max=159.68ms p(90)=96.17µs p(95)=112.12µs p(99.9)=784.29µs
     http_req_sending...............: avg=24.32µs min=4.91µs  med=11.67µs max=191.85ms p(90)=17.4µs  p(95)=20.96µs  p(99.9)=753.75µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=34.88ms min=18.11ms med=34.38ms max=298.35ms p(90)=41.25ms p(95)=43.52ms  p(99.9)=56.03ms 
     http_reqs......................: 170468  1397.703674/s
     iteration_duration.............: avg=35.2ms  min=20.57ms med=34.68ms max=316.36ms p(90)=41.55ms p(95)=43.82ms  p(99.9)=56.41ms 
     iterations.....................: 170368  1396.883753/s
     success_rate...................: 100.00% ✓ 170368      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 215745     ✗ 0    
     data_received..................: 6.3 GB  52 MB/s
     data_sent......................: 87 MB   708 kB/s
     http_req_blocked...............: avg=4.36µs  min=1.06µs  med=2.72µs  max=4.08ms   p(90)=4.21µs   p(95)=4.87µs   p(99.9)=43.88µs 
     http_req_connecting............: avg=1.4µs   min=0s      med=0s      max=4.04ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=83.11ms min=20.53ms med=80.84ms max=336.46ms p(90)=98.11ms  p(95)=106.58ms p(99.9)=206.31ms
       { expected_response:true }...: avg=83.11ms min=20.53ms med=80.84ms max=336.46ms p(90)=98.11ms  p(95)=106.58ms p(99.9)=206.31ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 72015
     http_req_receiving.............: avg=79.15µs min=28.12µs med=69.62µs max=139.29ms p(90)=103.97µs p(95)=116.62µs p(99.9)=563.12µs
     http_req_sending...............: avg=23.97µs min=4.96µs  med=13.66µs max=190.21ms p(90)=19.72µs  p(95)=21.85µs  p(99.9)=564.89µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=83.01ms min=20.39ms med=80.75ms max=335.99ms p(90)=98.02ms  p(95)=106.47ms p(99.9)=206ms   
     http_reqs......................: 72015   589.396777/s
     iteration_duration.............: avg=83.44ms min=32.12ms med=81.08ms max=357.36ms p(90)=98.35ms  p(95)=106.84ms p(99.9)=207.77ms
     iterations.....................: 71915   588.578341/s
     success_rate...................: 100.00% ✓ 71915      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 179427     ✗ 0    
     data_received..................: 5.2 GB  43 MB/s
     data_sent......................: 72 MB   589 kB/s
     http_req_blocked...............: avg=4.58µs   min=1.09µs  med=2.78µs  max=4.16ms   p(90)=4.23µs   p(95)=4.77µs   p(99.9)=64.7µs  
     http_req_connecting............: avg=1.6µs    min=0s      med=0s      max=4.12ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=99.96ms  min=19.72ms med=98.12ms max=311.08ms p(90)=126.71ms p(95)=135.89ms p(99.9)=178.01ms
       { expected_response:true }...: avg=99.96ms  min=19.72ms med=98.12ms max=311.08ms p(90)=126.71ms p(95)=135.89ms p(99.9)=178.01ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 59909
     http_req_receiving.............: avg=76.53µs  min=28.24µs med=69.63µs max=99.55ms  p(90)=102.14µs p(95)=114.27µs p(99.9)=517µs   
     http_req_sending...............: avg=20.55µs  min=5µs     med=13.83µs max=73.06ms  p(90)=19.4µs   p(95)=21.29µs  p(99.9)=511.06µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=99.86ms  min=19.64ms med=98.02ms max=310.72ms p(90)=126.6ms  p(95)=135.79ms p(99.9)=176.58ms
     http_reqs......................: 59909   490.231521/s
     iteration_duration.............: avg=100.34ms min=31.1ms  med=98.38ms max=320.16ms p(90)=126.96ms p(95)=136.15ms p(99.9)=180.88ms
     iterations.....................: 59809   489.413228/s
     success_rate...................: 100.00% ✓ 59809      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 175092     ✗ 0    
     data_received..................: 5.1 GB  42 MB/s
     data_sent......................: 70 MB   575 kB/s
     http_req_blocked...............: avg=4.15µs   min=1.01µs  med=2.45µs   max=3.44ms   p(90)=3.94µs   p(95)=4.51µs   p(99.9)=54.95µs 
     http_req_connecting............: avg=1.43µs   min=0s      med=0s       max=3.4ms    p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=102.44ms min=20.1ms  med=100.88ms max=334.12ms p(90)=128.42ms p(95)=137.37ms p(99.9)=179.93ms
       { expected_response:true }...: avg=102.44ms min=20.1ms  med=100.88ms max=334.12ms p(90)=128.42ms p(95)=137.37ms p(99.9)=179.93ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 58464
     http_req_receiving.............: avg=74.64µs  min=28.84µs med=65.45µs  max=143.02ms p(90)=98.88µs  p(95)=111.48µs p(99.9)=497.76µs
     http_req_sending...............: avg=18.48µs  min=4.94µs  med=12.38µs  max=44.82ms  p(90)=18.44µs  p(95)=20.34µs  p(99.9)=479.88µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=102.34ms min=19.95ms med=100.79ms max=333.55ms p(90)=128.33ms p(95)=137.29ms p(99.9)=179.87ms
     http_reqs......................: 58464   478.395194/s
     iteration_duration.............: avg=102.81ms min=36.14ms med=101.14ms max=350.31ms p(90)=128.67ms p(95)=137.64ms p(99.9)=181.03ms
     iterations.....................: 58364   477.576921/s
     success_rate...................: 100.00% ✓ 58364      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 104838     ✗ 0    
     data_received..................: 3.1 GB  25 MB/s
     data_sent......................: 42 MB   345 kB/s
     http_req_blocked...............: avg=6.16µs   min=1.06µs  med=3.07µs   max=4.11ms   p(90)=4.41µs   p(95)=4.99µs   p(99.9)=1.51ms  
     http_req_connecting............: avg=2.91µs   min=0s      med=0s       max=4.04ms   p(90)=0s       p(95)=0s       p(99.9)=1.48ms  
     http_req_duration..............: avg=171.12ms min=16.95ms med=176.52ms max=794.85ms p(90)=231.03ms p(95)=251.65ms p(99.9)=713.65ms
       { expected_response:true }...: avg=171.12ms min=16.95ms med=176.52ms max=794.85ms p(90)=231.03ms p(95)=251.65ms p(99.9)=713.65ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 35046
     http_req_receiving.............: avg=89.13µs  min=31.38µs med=85.43µs  max=9.18ms   p(90)=115.19µs p(95)=126.88µs p(99.9)=792.24µs
     http_req_sending...............: avg=22.14µs  min=5.01µs  med=16.11µs  max=31.7ms   p(90)=20.47µs  p(95)=22.22µs  p(99.9)=408.2µs 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=171ms    min=16.83ms med=176.4ms  max=794.76ms p(90)=230.91ms p(95)=251.56ms p(99.9)=713.54ms
     http_reqs......................: 35046   287.176287/s
     iteration_duration.............: avg=171.81ms min=32.03ms med=176.92ms max=795.06ms p(90)=231.35ms p(95)=252.03ms p(99.9)=713.92ms
     iterations.....................: 34946   286.356861/s
     success_rate...................: 100.00% ✓ 34946      ✗ 0    
     vus............................: 13      min=0        max=50 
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

     checks.........................: 100.00% ✓ 98076      ✗ 0    
     data_received..................: 2.9 GB  23 MB/s
     data_sent......................: 39 MB   321 kB/s
     http_req_blocked...............: avg=6.56µs   min=1.33µs  med=3.33µs   max=3.64ms   p(90)=4.7µs    p(95)=5.31µs   p(99.9)=1.7ms   
     http_req_connecting............: avg=2.95µs   min=0s      med=0s       max=3.6ms    p(90)=0s       p(95)=0s       p(99.9)=1.67ms  
     http_req_duration..............: avg=182.85ms min=22.31ms med=182.3ms  max=371.67ms p(90)=194.79ms p(95)=199.67ms p(99.9)=265.1ms 
       { expected_response:true }...: avg=182.85ms min=22.31ms med=182.3ms  max=371.67ms p(90)=194.79ms p(95)=199.67ms p(99.9)=265.1ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 32792
     http_req_receiving.............: avg=97.06µs  min=33.74µs med=86.12µs  max=82ms     p(90)=115.85µs p(95)=126.55µs p(99.9)=412.53µs
     http_req_sending...............: avg=25.41µs  min=5.77µs  med=16.84µs  max=72.62ms  p(90)=21.29µs  p(95)=23.1µs   p(99.9)=480.34µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=182.73ms min=22.18ms med=182.18ms max=371.02ms p(90)=194.66ms p(95)=199.57ms p(99.9)=264.95ms
     http_reqs......................: 32792   267.495016/s
     iteration_duration.............: avg=183.62ms min=65.61ms med=182.64ms max=398.72ms p(90)=195.06ms p(95)=199.96ms p(99.9)=266.95ms
     iterations.....................: 32692   266.679284/s
     success_rate...................: 100.00% ✓ 32692      ✗ 0    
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

