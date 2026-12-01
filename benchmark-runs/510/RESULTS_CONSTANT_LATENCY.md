## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-nightly-net-11 | 16.8.0-p.25 | 3,620 | 3,627 | 3,604 | 0.3% | 343 MB | 96.9 KB |  |
| fusion-aot-11 | 16.7.8 | 3,617 | 3,623 | 3,598 | 0.3% | 111 MB | 31.3 KB |  |
| fusion-nightly-aot-11 | 16.8.0-p.25 | 3,612 | 3,625 | 3,601 | 0.2% | 94 MB | 26.6 KB |  |
| fusion-fed-aot-11 | 16.7.8 | 3,604 | 3,611 | 3,574 | 0.4% | 112 MB | 31.8 KB |  |
| nitro-router | 16.8.0-p.25 | 3,601 | 3,617 | 3,586 | 0.3% | 151 MB | 42.9 KB |  |
| fusion-nightly-fed-aot-11 | 16.8.0-p.25 | 3,589 | 3,609 | 3,587 | 0.3% | 95 MB | 27.0 KB |  |
| fusion-net-11 | 16.7.8 | 3,582 | 3,594 | 3,566 | 0.3% | 364 MB | 104.0 KB |  |
| fusion-fed-net-11 | 16.7.8 | 3,579 | 3,595 | 3,559 | 0.4% | 368 MB | 105.2 KB |  |
| fusion-nightly-fed-net-11 | 16.8.0-p.25 | 3,565 | 3,586 | 3,562 | 0.3% | 351 MB | 100.9 KB |  |
| nitro-router-fed | 16.8.0-p.25 | 3,560 | 3,568 | 3,556 | 0.1% | 150 MB | 43.3 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,513 | 3,540 | 3,498 | 0.4% | 2,319 MB | 676.0 KB |  |
| hive-router | v0.3.21 | 3,399 | 3,401 | 3,377 | 0.3% | 90 MB | 27.2 KB |  |
| hive-router-nightly | v0.3.21-nightly.de73d7f3 | 3,371 | 3,389 | 3,364 | 0.3% | 88 MB | 26.8 KB |  |
| grafbase | 0.53.5 | 1,433 | 1,437 | 1,424 | 0.4% | 100 MB | 71.6 KB |  |
| caliban | 3.2.1 | 1,417 | 1,419 | 1,417 | 0.1% | 5,899 MB | 4,262.9 KB |  |
| cosmo | 0.378.1 | 1,351 | 1,355 | 1,350 | 0.2% | 152 MB | 115.1 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 601 | 602 | 599 | 0.2% | 2,593 MB | 4,418.5 KB |  |
| apollo-router | v2.19.1 | 490 | 490 | 489 | 0.1% | 179 MB | 374.5 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.c39036c7 | 487 | 498 | 484 | 1.3% | 194 MB | 407.7 KB |  |
| hive-gateway | 2.15.10 | 288 | 288 | 287 | 0.2% | 3,397 MB | 12,078.2 KB |  |
| apollo-gateway | 2.14.4 | 270 | 270 | 268 | 0.3% | 2,161 MB | 8,196.6 KB |  |


### Details

<details>
  <summary>Summary for: fusion-nightly-net-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1313259     ✗ 0     
     data_received..................: 38 GB   317 MB/s
     data_sent......................: 526 MB  4.4 MB/s
     http_req_blocked...............: avg=2.45µs  min=811ns   med=1.86µs  max=4.35ms   p(90)=3.08µs  p(95)=3.88µs   p(99.9)=24.76µs
     http_req_connecting............: avg=227ns   min=0s      med=0s      max=4.31ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.49ms min=8.11ms  med=13.09ms max=69.47ms  p(90)=16.63ms p(95)=17.88ms  p(99.9)=25.8ms 
       { expected_response:true }...: avg=13.49ms min=8.11ms  med=13.09ms max=69.47ms  p(90)=16.63ms p(95)=17.88ms  p(99.9)=25.8ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 437853
     http_req_receiving.............: avg=68.04µs min=23.68µs med=42.44µs max=15ms     p(90)=92.05µs p(95)=173.05µs p(99.9)=1.95ms 
     http_req_sending...............: avg=30.86µs min=4.36µs  med=7.88µs  max=22.76ms  p(90)=16.58µs p(95)=92.87µs  p(99.9)=1.91ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.39ms min=8.06ms  med=13ms    max=68.73ms  p(90)=16.52ms p(95)=17.76ms  p(99.9)=25.55ms
     http_reqs......................: 437853  3620.243279/s
     iteration_duration.............: avg=13.69ms min=8.26ms  med=13.29ms max=359.22ms p(90)=16.82ms p(95)=18.07ms  p(99.9)=26.01ms
     iterations.....................: 437753  3619.416462/s
     success_rate...................: 100.00% ✓ 437753      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1312308     ✗ 0     
     data_received..................: 38 GB   317 MB/s
     data_sent......................: 526 MB  4.3 MB/s
     http_req_blocked...............: avg=2.43µs  min=791ns   med=1.89µs  max=3.41ms   p(90)=3.14µs  p(95)=3.9µs    p(99.9)=24.37µs
     http_req_connecting............: avg=196ns   min=0s      med=0s      max=3.38ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.52ms min=8.07ms  med=13.11ms max=270.88ms p(90)=16.5ms  p(95)=17.71ms  p(99.9)=25.37ms
       { expected_response:true }...: avg=13.52ms min=8.07ms  med=13.11ms max=270.88ms p(90)=16.5ms  p(95)=17.71ms  p(99.9)=25.37ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 437536
     http_req_receiving.............: avg=67.36µs min=23.12µs med=43.56µs max=112.1ms  p(90)=90.41µs p(95)=168.99µs p(99.9)=1.58ms 
     http_req_sending...............: avg=30.19µs min=4.01µs  med=8.01µs  max=146.38ms p(90)=15.74µs p(95)=92.54µs  p(99.9)=1.53ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.42ms min=8.03ms  med=13.01ms max=269.97ms p(90)=16.39ms p(95)=17.6ms   p(99.9)=25.12ms
     http_reqs......................: 437536  3617.25674/s
     iteration_duration.............: avg=13.7ms  min=8.25ms  med=13.29ms max=302.82ms p(90)=16.68ms p(95)=17.89ms  p(99.9)=25.57ms
     iterations.....................: 437436  3616.430006/s
     success_rate...................: 100.00% ✓ 437436      ✗ 0     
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

     checks.........................: 100.00% ✓ 1310346     ✗ 0     
     data_received..................: 38 GB   316 MB/s
     data_sent......................: 525 MB  4.3 MB/s
     http_req_blocked...............: avg=2.4µs   min=801ns   med=1.83µs  max=4.51ms   p(90)=3.04µs  p(95)=3.76µs   p(99.9)=25.48µs
     http_req_connecting............: avg=199ns   min=0s      med=0s      max=3.4ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.53ms min=8.09ms  med=13.12ms max=281.9ms  p(90)=16.65ms p(95)=17.91ms  p(99.9)=25.75ms
       { expected_response:true }...: avg=13.53ms min=8.09ms  med=13.12ms max=281.9ms  p(90)=16.65ms p(95)=17.91ms  p(99.9)=25.75ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 436882
     http_req_receiving.............: avg=67.42µs min=23.33µs med=42.15µs max=100.55ms p(90)=90.76µs p(95)=169.12µs p(99.9)=1.87ms 
     http_req_sending...............: avg=31.6µs  min=4.13µs  med=7.82µs  max=225.93ms p(90)=16.9µs  p(95)=92.21µs  p(99.9)=1.74ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.43ms min=8.02ms  med=13.02ms max=281.43ms p(90)=16.54ms p(95)=17.79ms  p(99.9)=25.52ms
     http_reqs......................: 436882  3612.182616/s
     iteration_duration.............: avg=13.72ms min=8.23ms  med=13.31ms max=308.26ms p(90)=16.83ms p(95)=18.1ms   p(99.9)=26ms   
     iterations.....................: 436782  3611.355807/s
     success_rate...................: 100.00% ✓ 436782      ✗ 0     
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

     checks.........................: 100.00% ✓ 1307661     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 524 MB  4.3 MB/s
     http_req_blocked...............: avg=2.82µs  min=801ns   med=1.89µs  max=8.53ms   p(90)=3.01µs  p(95)=3.67µs   p(99.9)=24.88µs
     http_req_connecting............: avg=584ns   min=0s      med=0s      max=8.49ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.56ms min=8.08ms  med=13.14ms max=276.29ms p(90)=16.59ms p(95)=17.85ms  p(99.9)=25.15ms
       { expected_response:true }...: avg=13.56ms min=8.08ms  med=13.14ms max=276.29ms p(90)=16.59ms p(95)=17.85ms  p(99.9)=25.15ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 435987
     http_req_receiving.............: avg=68.62µs min=24.28µs med=43.93µs max=151.96ms p(90)=90.2µs  p(95)=168.66µs p(99.9)=1.81ms 
     http_req_sending...............: avg=31.7µs  min=4.52µs  med=8.18µs  max=219.29ms p(90)=15.87µs p(95)=92.22µs  p(99.9)=1.74ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.46ms min=8.02ms  med=13.05ms max=275.39ms p(90)=16.48ms p(95)=17.72ms  p(99.9)=24.92ms
     http_reqs......................: 435987  3604.60132/s
     iteration_duration.............: avg=13.75ms min=8.21ms  med=13.33ms max=292.11ms p(90)=16.78ms p(95)=18.04ms  p(99.9)=25.38ms
     iterations.....................: 435887  3603.774552/s
     success_rate...................: 100.00% ✓ 435887      ✗ 0     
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

     checks.........................: 100.00% ✓ 1306437     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 523 MB  4.3 MB/s
     http_req_blocked...............: avg=2.72µs  min=791ns   med=2.14µs  max=6.77ms   p(90)=3.58µs  p(95)=4.41µs   p(99.9)=30.02µs
     http_req_connecting............: avg=192ns   min=0s      med=0s      max=3.37ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.57ms min=8.09ms  med=13.14ms max=275.83ms p(90)=16.7ms  p(95)=17.97ms  p(99.9)=25.91ms
       { expected_response:true }...: avg=13.57ms min=8.09ms  med=13.14ms max=275.83ms p(90)=16.7ms  p(95)=17.97ms  p(99.9)=25.91ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 435579
     http_req_receiving.............: avg=71.58µs min=24.12µs med=44.06µs max=252.24ms p(90)=95.68µs p(95)=175.96µs p(99.9)=1.93ms 
     http_req_sending...............: avg=31.98µs min=4.32µs  med=8.34µs  max=26.61ms  p(90)=17.91µs p(95)=97.09µs  p(99.9)=1.82ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.46ms min=8.01ms  med=13.04ms max=271.09ms p(90)=16.58ms p(95)=17.85ms  p(99.9)=25.76ms
     http_reqs......................: 435579  3601.329446/s
     iteration_duration.............: avg=13.76ms min=8.23ms  med=13.34ms max=284.39ms p(90)=16.89ms p(95)=18.16ms  p(99.9)=26.13ms
     iterations.....................: 435479  3600.502655/s
     success_rate...................: 100.00% ✓ 435479      ✗ 0     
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

     checks.........................: 100.00% ✓ 1302069     ✗ 0     
     data_received..................: 38 GB   314 MB/s
     data_sent......................: 522 MB  4.3 MB/s
     http_req_blocked...............: avg=2.43µs  min=771ns   med=1.85µs  max=4.16ms   p(90)=3.05µs  p(95)=3.83µs   p(99.9)=24.82µs
     http_req_connecting............: avg=221ns   min=0s      med=0s      max=4.11ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.62ms min=8.08ms  med=13.23ms max=274.6ms  p(90)=16.72ms p(95)=17.93ms  p(99.9)=25.4ms 
       { expected_response:true }...: avg=13.62ms min=8.08ms  med=13.23ms max=274.6ms  p(90)=16.72ms p(95)=17.93ms  p(99.9)=25.4ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 434123
     http_req_receiving.............: avg=66.77µs min=23.63µs med=41.96µs max=116.5ms  p(90)=90.41µs p(95)=166.69µs p(99.9)=1.76ms 
     http_req_sending...............: avg=31.16µs min=4.16µs  med=7.79µs  max=164.48ms p(90)=16.09µs p(95)=91.26µs  p(99.9)=1.86ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.52ms min=8.04ms  med=13.13ms max=274.13ms p(90)=16.62ms p(95)=17.82ms  p(99.9)=25.21ms
     http_reqs......................: 434123  3589.281593/s
     iteration_duration.............: avg=13.81ms min=8.21ms  med=13.42ms max=284.22ms p(90)=16.9ms  p(95)=18.12ms  p(99.9)=25.62ms
     iterations.....................: 434023  3588.454804/s
     success_rate...................: 100.00% ✓ 434023      ✗ 0     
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

     checks.........................: 100.00% ✓ 1299666     ✗ 0     
     data_received..................: 38 GB   314 MB/s
     data_sent......................: 521 MB  4.3 MB/s
     http_req_blocked...............: avg=2.43µs  min=822ns   med=1.87µs  max=3.9ms    p(90)=3.02µs  p(95)=3.74µs   p(99.9)=25.74µs
     http_req_connecting............: avg=214ns   min=0s      med=0s      max=3.86ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.64ms min=8.21ms  med=13.25ms max=277.7ms  p(90)=16.76ms p(95)=18ms     p(99.9)=25.29ms
       { expected_response:true }...: avg=13.64ms min=8.21ms  med=13.25ms max=277.7ms  p(90)=16.76ms p(95)=18ms     p(99.9)=25.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 433322
     http_req_receiving.............: avg=70.08µs min=25.03µs med=43.99µs max=173.06ms p(90)=90.67µs p(95)=168.31µs p(99.9)=1.92ms 
     http_req_sending...............: avg=30.88µs min=4.46µs  med=7.96µs  max=111.04ms p(90)=15.78µs p(95)=92.19µs  p(99.9)=1.77ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.54ms min=8.15ms  med=13.15ms max=277.5ms  p(90)=16.65ms p(95)=17.88ms  p(99.9)=25.01ms
     http_reqs......................: 433322  3582.724595/s
     iteration_duration.............: avg=13.84ms min=8.37ms  med=13.44ms max=286.54ms p(90)=16.95ms p(95)=18.19ms  p(99.9)=25.51ms
     iterations.....................: 433222  3581.897791/s
     success_rate...................: 100.00% ✓ 433222      ✗ 0     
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

     checks.........................: 100.00% ✓ 1298331     ✗ 0     
     data_received..................: 38 GB   313 MB/s
     data_sent......................: 520 MB  4.3 MB/s
     http_req_blocked...............: avg=2.7µs   min=792ns   med=2.1µs   max=4.85ms   p(90)=3.53µs  p(95)=4.38µs  p(99.9)=27.25µs
     http_req_connecting............: avg=213ns   min=0s      med=0s      max=4.08ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=13.66ms min=7.88ms  med=13.24ms max=256.81ms p(90)=16.81ms p(95)=18.07ms p(99.9)=25.56ms
       { expected_response:true }...: avg=13.66ms min=7.88ms  med=13.24ms max=256.81ms p(90)=16.81ms p(95)=18.07ms p(99.9)=25.56ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 432877
     http_req_receiving.............: avg=70.22µs min=22.88µs med=43.58µs max=182.21ms p(90)=94.63µs p(95)=178.9µs p(99.9)=1.95ms 
     http_req_sending...............: avg=32.75µs min=4.26µs  med=8.37µs  max=124.85ms p(90)=17.63µs p(95)=97.37µs p(99.9)=1.98ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=13.55ms min=7.81ms  med=13.14ms max=256.26ms p(90)=16.69ms p(95)=17.94ms p(99.9)=25.37ms
     http_reqs......................: 432877  3579.000181/s
     iteration_duration.............: avg=13.85ms min=8.06ms  med=13.43ms max=272.43ms p(90)=17ms    p(95)=18.26ms p(99.9)=25.79ms
     iterations.....................: 432777  3578.173387/s
     success_rate...................: 100.00% ✓ 432777      ✗ 0     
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

     checks.........................: 100.00% ✓ 1293414     ✗ 0     
     data_received..................: 38 GB   312 MB/s
     data_sent......................: 518 MB  4.3 MB/s
     http_req_blocked...............: avg=2.47µs  min=821ns  med=1.87µs  max=4.39ms   p(90)=3.11µs  p(95)=3.9µs    p(99.9)=24.34µs
     http_req_connecting............: avg=244ns   min=0s     med=0s      max=4.34ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.71ms min=8.04ms med=13.32ms max=272.28ms p(90)=16.88ms p(95)=18.12ms  p(99.9)=25.36ms
       { expected_response:true }...: avg=13.71ms min=8.04ms med=13.32ms max=272.28ms p(90)=16.88ms p(95)=18.12ms  p(99.9)=25.36ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 431238
     http_req_receiving.............: avg=69.6µs  min=23.1µs med=42.98µs max=229ms    p(90)=93.99µs p(95)=173.88µs p(99.9)=2.01ms 
     http_req_sending...............: avg=31.29µs min=4.33µs med=8.01µs  max=127.65ms p(90)=16.78µs p(95)=92.66µs  p(99.9)=1.91ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.61ms min=7.99ms med=13.22ms max=271.82ms p(90)=16.77ms p(95)=17.99ms  p(99.9)=25.1ms 
     http_reqs......................: 431238  3565.504349/s
     iteration_duration.............: avg=13.9ms  min=8.18ms med=13.51ms max=280.74ms p(90)=17.07ms p(95)=18.31ms  p(99.9)=25.58ms
     iterations.....................: 431138  3564.677543/s
     success_rate...................: 100.00% ✓ 431138      ✗ 0     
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

     checks.........................: 100.00% ✓ 1291716     ✗ 0     
     data_received..................: 38 GB   312 MB/s
     data_sent......................: 518 MB  4.3 MB/s
     http_req_blocked...............: avg=2.82µs  min=802ns   med=2.21µs  max=3.55ms   p(90)=3.6µs   p(95)=4.39µs   p(99.9)=31µs   
     http_req_connecting............: avg=211ns   min=0s      med=0s      max=3.5ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.72ms min=8.28ms  med=13.28ms max=281.28ms p(90)=16.95ms p(95)=18.29ms  p(99.9)=26.13ms
       { expected_response:true }...: avg=13.72ms min=8.28ms  med=13.28ms max=281.28ms p(90)=16.95ms p(95)=18.29ms  p(99.9)=26.13ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 430672
     http_req_receiving.............: avg=72.6µs  min=24.86µs med=46.27µs max=87.26ms  p(90)=98.39µs p(95)=181.34µs p(99.9)=1.77ms 
     http_req_sending...............: avg=33.95µs min=4.24µs  med=8.54µs  max=158.59ms p(90)=17.99µs p(95)=99.01µs  p(99.9)=1.94ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.62ms min=8.2ms   med=13.18ms max=266.41ms p(90)=16.83ms p(95)=18.15ms  p(99.9)=25.85ms
     http_reqs......................: 430672  3560.446865/s
     iteration_duration.............: avg=13.92ms min=8.43ms  med=13.48ms max=298.37ms p(90)=17.15ms p(95)=18.48ms  p(99.9)=26.36ms
     iterations.....................: 430572  3559.620146/s
     success_rate...................: 100.00% ✓ 430572      ✗ 0     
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

     checks.........................: 100.00% ✓ 1274580     ✗ 0     
     data_received..................: 37 GB   307 MB/s
     data_sent......................: 511 MB  4.2 MB/s
     http_req_blocked...............: avg=2.5µs   min=821ns   med=1.92µs  max=4.54ms   p(90)=3.1µs   p(95)=3.84µs   p(99.9)=27.46µs
     http_req_connecting............: avg=226ns   min=0s      med=0s      max=3.73ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.91ms min=8.09ms  med=13.49ms max=279.18ms p(90)=17.12ms p(95)=18.41ms  p(99.9)=26.42ms
       { expected_response:true }...: avg=13.91ms min=8.09ms  med=13.49ms max=279.18ms p(90)=17.12ms p(95)=18.41ms  p(99.9)=26.42ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 424960
     http_req_receiving.............: avg=71.23µs min=24.73µs med=45.58µs max=166.05ms p(90)=94.39µs p(95)=176.14µs p(99.9)=1.79ms 
     http_req_sending...............: avg=31.35µs min=4.12µs  med=8.17µs  max=104.11ms p(90)=16.73µs p(95)=95.42µs  p(99.9)=1.71ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.81ms min=8.04ms  med=13.39ms max=278.8ms  p(90)=17ms    p(95)=18.29ms  p(99.9)=26.16ms
     http_reqs......................: 424960  3513.162159/s
     iteration_duration.............: avg=14.11ms min=8.21ms  med=13.68ms max=298.76ms p(90)=17.31ms p(95)=18.6ms   p(99.9)=26.61ms
     iterations.....................: 424860  3512.335455/s
     success_rate...................: 100.00% ✓ 424860      ✗ 0     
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

     checks.........................: 100.00% ✓ 1233246     ✗ 0     
     data_received..................: 36 GB   297 MB/s
     data_sent......................: 494 MB  4.1 MB/s
     http_req_blocked...............: avg=3.09µs  min=782ns   med=1.99µs  max=9.07ms   p(90)=3.41µs  p(95)=4.33µs   p(99.9)=26.96µs
     http_req_connecting............: avg=699ns   min=0s      med=0s      max=9.01ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=14.39ms min=8.69ms  med=14.04ms max=276.9ms  p(90)=17.43ms p(95)=18.63ms  p(99.9)=25.71ms
       { expected_response:true }...: avg=14.39ms min=8.69ms  med=14.04ms max=276.9ms  p(90)=17.43ms p(95)=18.63ms  p(99.9)=25.71ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 411182
     http_req_receiving.............: avg=70.18µs min=22.76µs med=43.92µs max=137.71ms p(90)=98.41µs p(95)=177.81µs p(99.9)=1.7ms  
     http_req_sending...............: avg=32.11µs min=4.44µs  med=8.37µs  max=123.59ms p(90)=18.57µs p(95)=97.14µs  p(99.9)=1.72ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=14.28ms min=8.63ms  med=13.94ms max=275.97ms p(90)=17.32ms p(95)=18.51ms  p(99.9)=25.49ms
     http_reqs......................: 411182  3399.124746/s
     iteration_duration.............: avg=14.58ms min=8.84ms  med=14.23ms max=296.42ms p(90)=17.61ms p(95)=18.83ms  p(99.9)=25.98ms
     iterations.....................: 411082  3398.298074/s
     success_rate...................: 100.00% ✓ 411082      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.21-nightly.de73d7f3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1223151     ✗ 0     
     data_received..................: 36 GB   295 MB/s
     data_sent......................: 490 MB  4.1 MB/s
     http_req_blocked...............: avg=2.53µs  min=781ns   med=1.92µs  max=4.02ms   p(90)=3.43µs   p(95)=4.36µs   p(99.9)=26.22µs
     http_req_connecting............: avg=221ns   min=0s      med=0s      max=3.98ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=14.51ms min=8.61ms  med=14.16ms max=282.5ms  p(90)=17.59ms  p(95)=18.82ms  p(99.9)=26.16ms
       { expected_response:true }...: avg=14.51ms min=8.61ms  med=14.16ms max=282.5ms  p(90)=17.59ms  p(95)=18.82ms  p(99.9)=26.16ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 407817
     http_req_receiving.............: avg=70.59µs min=23.68µs med=45.08µs max=107.1ms  p(90)=100.73µs p(95)=175.63µs p(99.9)=1.66ms 
     http_req_sending...............: avg=32.81µs min=4.11µs  med=8.22µs  max=226.7ms  p(90)=18.82µs  p(95)=95.82µs  p(99.9)=1.81ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=14.4ms  min=8.53ms  med=14.06ms max=282.07ms p(90)=17.48ms  p(95)=18.7ms   p(99.9)=25.92ms
     http_reqs......................: 407817  3371.191746/s
     iteration_duration.............: avg=14.7ms  min=8.83ms  med=14.35ms max=296.12ms p(90)=17.78ms  p(95)=19.01ms  p(99.9)=26.41ms
     iterations.....................: 407717  3370.365102/s
     success_rate...................: 100.00% ✓ 407717      ✗ 0     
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

     checks.........................: 100.00% ✓ 524121      ✗ 0     
     data_received..................: 15 GB   126 MB/s
     data_sent......................: 210 MB  1.7 MB/s
     http_req_blocked...............: avg=3.29µs  min=832ns   med=2.2µs   max=4.38ms   p(90)=4.29µs   p(95)=5.21µs   p(99.9)=36.92µs
     http_req_connecting............: avg=576ns   min=0s      med=0s      max=4.32ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=34.08ms min=17.31ms med=33.7ms  max=312.25ms p(90)=39.76ms  p(95)=41.55ms  p(99.9)=50.03ms
       { expected_response:true }...: avg=34.08ms min=17.31ms med=33.7ms  max=312.25ms p(90)=39.76ms  p(95)=41.55ms  p(99.9)=50.03ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 174807
     http_req_receiving.............: avg=82µs    min=25.98µs med=56.16µs max=213.76ms p(90)=116.31µs p(95)=157.31µs p(99.9)=1.24ms 
     http_req_sending...............: avg=28.78µs min=4.34µs  med=9.5µs   max=200.61ms p(90)=21.98µs  p(95)=34.29µs  p(99.9)=1.11ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=33.97ms min=17.18ms med=33.6ms  max=309.77ms p(90)=39.65ms  p(95)=41.44ms  p(99.9)=49.7ms 
     http_reqs......................: 174807  1433.61734/s
     iteration_duration.............: avg=34.33ms min=20.36ms med=33.93ms max=322.02ms p(90)=39.98ms  p(95)=41.76ms  p(99.9)=50.34ms
     iterations.....................: 174707  1432.797226/s
     success_rate...................: 100.00% ✓ 174707      ✗ 0     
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

     checks.........................: 100.00% ✓ 518232      ✗ 0     
     data_received..................: 15 GB   124 MB/s
     data_sent......................: 208 MB  1.7 MB/s
     http_req_blocked...............: avg=2.93µs  min=912ns   med=2.32µs  max=3.06ms   p(90)=4.01µs  p(95)=4.75µs   p(99.9)=31.23µs 
     http_req_connecting............: avg=258ns   min=0s      med=0s      max=2.31ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=34.5ms  min=19.01ms med=33.99ms max=286.39ms p(90)=40.65ms p(95)=42.9ms   p(99.9)=56.8ms  
       { expected_response:true }...: avg=34.5ms  min=19.01ms med=33.99ms max=286.39ms p(90)=40.65ms p(95)=42.9ms   p(99.9)=56.8ms  
     http_req_failed................: 0.00%   ✓ 0           ✗ 172844
     http_req_receiving.............: avg=68.89µs min=26.73µs med=56.88µs max=220.44ms p(90)=92.41µs p(95)=107.58µs p(99.9)=711.93µs
     http_req_sending...............: avg=20.62µs min=4.57µs  med=10.58µs max=139.81ms p(90)=17.02µs p(95)=20.47µs  p(99.9)=705.2µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=34.42ms min=18.92ms med=33.9ms  max=285.6ms  p(90)=40.57ms p(95)=42.81ms  p(99.9)=56.6ms  
     http_reqs......................: 172844  1417.015162/s
     iteration_duration.............: avg=34.72ms min=20.94ms med=34.19ms max=310.63ms p(90)=40.86ms p(95)=43.1ms   p(99.9)=57.15ms 
     iterations.....................: 172744  1416.195339/s
     success_rate...................: 100.00% ✓ 172744      ✗ 0     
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

     checks.........................: 100.00% ✓ 494205      ✗ 0     
     data_received..................: 14 GB   118 MB/s
     data_sent......................: 198 MB  1.6 MB/s
     http_req_blocked...............: avg=3.53µs  min=1.07µs  med=2.69µs  max=3.66ms   p(90)=4.24µs   p(95)=4.95µs  p(99.9)=33.17µs 
     http_req_connecting............: avg=553ns   min=0s      med=0s      max=3.62ms   p(90)=0s       p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=36.19ms min=18ms    med=35.63ms max=301.08ms p(90)=43.37ms  p(95)=45.87ms p(99.9)=57.95ms 
       { expected_response:true }...: avg=36.19ms min=18ms    med=35.63ms max=301.08ms p(90)=43.37ms  p(95)=45.87ms p(99.9)=57.95ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 164835
     http_req_receiving.............: avg=78.91µs min=27.63µs med=65.98µs max=122.31ms p(90)=105.62µs p(95)=124.1µs p(99.9)=724.87µs
     http_req_sending...............: avg=25.09µs min=5.02µs  med=11.3µs  max=229.01ms p(90)=17.57µs  p(95)=21.43µs p(99.9)=771.27µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=36.08ms min=17.89ms med=35.54ms max=300.99ms p(90)=43.27ms  p(95)=45.77ms p(99.9)=57.78ms 
     http_reqs......................: 164835  1351.44066/s
     iteration_duration.............: avg=36.41ms min=21.23ms med=35.84ms max=311.57ms p(90)=43.57ms  p(95)=46.07ms p(99.9)=58.18ms 
     iterations.....................: 164735  1350.620785/s
     success_rate...................: 100.00% ✓ 164735      ✗ 0     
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

     checks.........................: 100.00% ✓ 220275     ✗ 0    
     data_received..................: 6.4 GB  53 MB/s
     data_sent......................: 88 MB   723 kB/s
     http_req_blocked...............: avg=4.24µs  min=1µs     med=2.73µs  max=3.56ms   p(90)=4.2µs    p(95)=4.8µs    p(99.9)=43.01µs 
     http_req_connecting............: avg=1.27µs  min=0s      med=0s      max=3.52ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=81.4ms  min=20.43ms med=78.76ms max=325.15ms p(90)=98.72ms  p(95)=107.03ms p(99.9)=201.26ms
       { expected_response:true }...: avg=81.4ms  min=20.43ms med=78.76ms max=325.15ms p(90)=98.72ms  p(95)=107.03ms p(99.9)=201.26ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 73525
     http_req_receiving.............: avg=78.8µs  min=27.93µs med=72.71µs max=18.79ms  p(90)=106.31µs p(95)=118.39µs p(99.9)=530.21µs
     http_req_sending...............: avg=19.99µs min=4.47µs  med=13.28µs max=118.46ms p(90)=19.14µs  p(95)=21.16µs  p(99.9)=557.99µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=81.3ms  min=20.31ms med=78.67ms max=306.07ms p(90)=98.62ms  p(95)=106.93ms p(99.9)=201.19ms
     http_reqs......................: 73525   601.702152/s
     iteration_duration.............: avg=81.72ms min=26.33ms med=79.01ms max=333.53ms p(90)=98.96ms  p(95)=107.28ms p(99.9)=202.44ms
     iterations.....................: 73425   600.883788/s
     success_rate...................: 100.00% ✓ 73425      ✗ 0    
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

     checks.........................: 100.00% ✓ 179604     ✗ 0    
     data_received..................: 5.2 GB  43 MB/s
     data_sent......................: 72 MB   589 kB/s
     http_req_blocked...............: avg=4.05µs   min=1.05µs  med=2.7µs   max=2.95ms   p(90)=4.08µs   p(95)=4.62µs   p(99.9)=52.93µs 
     http_req_connecting............: avg=1.13µs   min=0s      med=0s      max=2.93ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=99.87ms  min=19.54ms med=98.07ms max=321.3ms  p(90)=126.64ms p(95)=135.62ms p(99.9)=174.11ms
       { expected_response:true }...: avg=99.87ms  min=19.54ms med=98.07ms max=321.3ms  p(90)=126.64ms p(95)=135.62ms p(99.9)=174.11ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 59968
     http_req_receiving.............: avg=74.52µs  min=29.04µs med=68.95µs max=24.53ms  p(90)=101.23µs p(95)=113.46µs p(99.9)=508.17µs
     http_req_sending...............: avg=21.17µs  min=5µs     med=13.02µs max=73.62ms  p(90)=18.68µs  p(95)=20.63µs  p(99.9)=451µs   
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=99.77ms  min=19.4ms  med=97.98ms max=320.92ms p(90)=126.54ms p(95)=135.51ms p(99.9)=174.04ms
     http_reqs......................: 59968   490.636042/s
     iteration_duration.............: avg=100.25ms min=28.23ms med=98.34ms max=329.97ms p(90)=126.89ms p(95)=135.91ms p(99.9)=175.97ms
     iterations.....................: 59868   489.817879/s
     success_rate...................: 100.00% ✓ 59868      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.c39036c7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 178377     ✗ 0    
     data_received..................: 5.2 GB  43 MB/s
     data_sent......................: 72 MB   585 kB/s
     http_req_blocked...............: avg=4.07µs   min=1.26µs  med=3.18µs  max=3.42ms   p(90)=4.67µs   p(95)=5.29µs   p(99.9)=51.75µs 
     http_req_connecting............: avg=595ns    min=0s      med=0s      max=1.75ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=100.54ms min=19.88ms med=98.96ms max=315.91ms p(90)=125.99ms p(95)=134.74ms p(99.9)=177.29ms
       { expected_response:true }...: avg=100.54ms min=19.88ms med=98.96ms max=315.91ms p(90)=125.99ms p(95)=134.74ms p(99.9)=177.29ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 59559
     http_req_receiving.............: avg=81.56µs  min=30.08µs med=72.25µs max=180.94ms p(90)=104.57µs p(95)=116.26µs p(99.9)=506.44µs
     http_req_sending...............: avg=20.34µs  min=5.29µs  med=14.55µs max=97.31ms  p(90)=20.28µs  p(95)=22.38µs  p(99.9)=459.43µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=100.44ms min=19.77ms med=98.86ms max=315.56ms p(90)=125.88ms p(95)=134.64ms p(99.9)=176.92ms
     http_reqs......................: 59559   487.344129/s
     iteration_duration.............: avg=100.93ms min=36.56ms med=99.23ms max=345.35ms p(90)=126.24ms p(95)=135ms    p(99.9)=178.32ms
     iterations.....................: 59459   486.525875/s
     success_rate...................: 100.00% ✓ 59459      ✗ 0    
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

     checks.........................: 100.00% ✓ 105471     ✗ 0    
     data_received..................: 3.1 GB  25 MB/s
     data_sent......................: 42 MB   347 kB/s
     http_req_blocked...............: avg=5.93µs   min=1.14µs  med=3.08µs   max=4.11ms   p(90)=4.41µs   p(95)=5µs      p(99.9)=1.22ms  
     http_req_connecting............: avg=2.66µs   min=0s      med=0s       max=4.07ms   p(90)=0s       p(95)=0s       p(99.9)=1.2ms   
     http_req_duration..............: avg=170.05ms min=17.61ms med=156.43ms max=807.28ms p(90)=193ms    p(95)=207.96ms p(99.9)=704.56ms
       { expected_response:true }...: avg=170.05ms min=17.61ms med=156.43ms max=807.28ms p(90)=193ms    p(95)=207.96ms p(99.9)=704.56ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 35257
     http_req_receiving.............: avg=93.26µs  min=31.25µs med=85.56µs  max=73.49ms  p(90)=114.8µs  p(95)=125.6µs  p(99.9)=604.3µs 
     http_req_sending...............: avg=35.72µs  min=5.46µs  med=16.23µs  max=220.63ms p(90)=20.54µs  p(95)=22.34µs  p(99.9)=568.14µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=169.92ms min=17.48ms med=156.31ms max=807.17ms p(90)=192.9ms  p(95)=207.86ms p(99.9)=704.46ms
     http_reqs......................: 35257   288.915142/s
     iteration_duration.............: avg=170.75ms min=39.52ms med=156.75ms max=807.52ms p(90)=193.33ms p(95)=208.39ms p(99.9)=704.86ms
     iterations.....................: 35157   288.095687/s
     success_rate...................: 100.00% ✓ 35157      ✗ 0    
     vus............................: 25      min=0        max=50 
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

     checks.........................: 100.00% ✓ 99096      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   325 kB/s
     http_req_blocked...............: avg=8.49µs   min=1.12µs  med=2.96µs   max=10.31ms  p(90)=4.26µs   p(95)=4.78µs   p(99.9)=2.06ms  
     http_req_connecting............: avg=4.59µs   min=0s      med=0s       max=7.14ms   p(90)=0s       p(95)=0s       p(99.9)=1.72ms  
     http_req_duration..............: avg=180.98ms min=21.87ms med=180.55ms max=388.36ms p(90)=195.42ms p(95)=200.24ms p(99.9)=272.99ms
       { expected_response:true }...: avg=180.98ms min=21.87ms med=180.55ms max=388.36ms p(90)=195.42ms p(95)=200.24ms p(99.9)=272.99ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33132
     http_req_receiving.............: avg=87.36µs  min=32.64µs med=84.74µs  max=17.66ms  p(90)=113.62µs p(95)=124.52µs p(99.9)=389.61µs
     http_req_sending...............: avg=31.84µs  min=4.99µs  med=16.62µs  max=124.57ms p(90)=20.89µs  p(95)=22.59µs  p(99.9)=2.27ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=180.86ms min=21.74ms med=180.44ms max=382.76ms p(90)=195.3ms  p(95)=200.11ms p(99.9)=272.87ms
     http_reqs......................: 33132   270.373255/s
     iteration_duration.............: avg=181.74ms min=53.68ms med=181.02ms max=400.93ms p(90)=195.68ms p(95)=200.55ms p(99.9)=273.82ms
     iterations.....................: 33032   269.557206/s
     success_rate...................: 100.00% ✓ 33032      ✗ 0    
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

