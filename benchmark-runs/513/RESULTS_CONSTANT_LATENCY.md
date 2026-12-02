## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-nightly-net-11 | 16.8.0-p.30 | 3,629 | 3,655 | 3,621 | 0.4% | 353 MB | 99.7 KB |  |
| fusion-nightly-aot-11 | 16.8.0-p.30 | 3,616 | 3,630 | 3,589 | 0.4% | 97 MB | 27.4 KB |  |
| fusion-nightly-fed-aot-11 | 16.8.0-p.30 | 3,584 | 3,595 | 3,582 | 0.1% | 98 MB | 28.0 KB |  |
| fusion-net-11 | 16.7.8 | 3,581 | 3,611 | 3,562 | 0.5% | 368 MB | 105.2 KB |  |
| fusion-nightly-fed-net-11 | 16.8.0-p.30 | 3,578 | 3,595 | 3,568 | 0.3% | 349 MB | 99.8 KB |  |
| fusion-aot-11 | 16.7.8 | 3,569 | 3,602 | 3,550 | 0.6% | 111 MB | 31.8 KB |  |
| fusion-fed-aot-11 | 16.7.8 | 3,568 | 3,577 | 3,562 | 0.2% | 115 MB | 33.0 KB |  |
| fusion-fed-net-11 | 16.7.8 | 3,563 | 3,583 | 3,557 | 0.3% | 367 MB | 105.5 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,536 | 3,552 | 3,508 | 0.5% | 2,308 MB | 668.4 KB |  |
| hive-router-nightly | v0.3.22-nightly.dcebddc2 | 3,395 | 3,411 | 3,391 | 0.2% | 87 MB | 26.3 KB |  |
| hive-router | v0.3.21 | 3,334 | 3,346 | 3,323 | 0.3% | 90 MB | 27.5 KB |  |
| caliban | 3.2.1 | 1,445 | 1,447 | 1,438 | 0.2% | 5,515 MB | 3,908.1 KB |  |
| grafbase | 0.53.5 | 1,434 | 1,438 | 1,426 | 0.3% | 99 MB | 71.0 KB |  |
| cosmo | 0.378.1 | 1,401 | 1,404 | 1,401 | 0.1% | 150 MB | 109.8 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 588 | 591 | 587 | 0.3% | 2,603 MB | 4,533.4 KB |  |
| apollo-router | v2.19.1 | 535 | 536 | 534 | 0.1% | 181 MB | 346.3 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.ea2b4e0f | 525 | 526 | 524 | 0.2% | 194 MB | 378.2 KB |  |
| hive-gateway | 2.15.10 | 289 | 290 | 289 | 0.2% | 3,429 MB | 12,150.5 KB |  |
| apollo-gateway | 2.14.4 | 266 | 267 | 264 | 0.5% | 2,156 MB | 8,298.7 KB |  |
| nitro-router | — | — | — | — | — | — | — | benchmark run failed |
| nitro-router-fed | — | — | — | — | — | — | — | benchmark run failed |


### Details

<details>
  <summary>Summary for: fusion-nightly-net-11 (HotChocolate subgraphs) (16.8.0-p.30)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1316589     ✗ 0     
     data_received..................: 38 GB   318 MB/s
     data_sent......................: 528 MB  4.4 MB/s
     http_req_blocked...............: avg=2.37µs  min=771ns   med=1.81µs  max=3.98ms   p(90)=2.94µs  p(95)=3.65µs   p(99.9)=24.79µs
     http_req_connecting............: avg=206ns   min=0s      med=0s      max=3.64ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.47ms min=8.08ms  med=13.05ms max=273.49ms p(90)=16.58ms p(95)=17.83ms  p(99.9)=25.44ms
       { expected_response:true }...: avg=13.47ms min=8.08ms  med=13.05ms max=273.49ms p(90)=16.58ms p(95)=17.83ms  p(99.9)=25.44ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 438963
     http_req_receiving.............: avg=66.99µs min=23.81µs med=42.8µs  max=12.56ms  p(90)=91.12µs p(95)=168.93µs p(99.9)=1.69ms 
     http_req_sending...............: avg=30.65µs min=3.98µs  med=7.63µs  max=176.83ms p(90)=15.84µs p(95)=91.12µs  p(99.9)=1.78ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.37ms min=8.04ms  med=12.96ms max=273.32ms p(90)=16.48ms p(95)=17.71ms  p(99.9)=25.28ms
     http_reqs......................: 438963  3629.28797/s
     iteration_duration.............: avg=13.66ms min=8.2ms   med=13.24ms max=289.39ms p(90)=16.77ms p(95)=18.02ms  p(99.9)=25.68ms
     iterations.....................: 438863  3628.461183/s
     success_rate...................: 100.00% ✓ 438863      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-aot-11 (HotChocolate subgraphs) (16.8.0-p.30)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1311915     ✗ 0     
     data_received..................: 38 GB   316 MB/s
     data_sent......................: 526 MB  4.3 MB/s
     http_req_blocked...............: avg=2.68µs  min=801ns   med=1.82µs  max=128.8ms  p(90)=2.98µs  p(95)=3.67µs   p(99.9)=22.99µs
     http_req_connecting............: avg=212ns   min=0s      med=0s      max=3.56ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.51ms min=8ms     med=13.11ms max=264.95ms p(90)=16.64ms p(95)=17.89ms  p(99.9)=25.2ms 
       { expected_response:true }...: avg=13.51ms min=8ms     med=13.11ms max=264.95ms p(90)=16.64ms p(95)=17.89ms  p(99.9)=25.2ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 437405
     http_req_receiving.............: avg=68.08µs min=23.93µs med=43.2µs  max=107.85ms p(90)=88.77µs p(95)=169.42µs p(99.9)=1.86ms 
     http_req_sending...............: avg=30.14µs min=4.32µs  med=7.74µs  max=97.65ms  p(90)=15.07µs p(95)=90.26µs  p(99.9)=1.81ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.42ms min=7.94ms  med=13.01ms max=264.49ms p(90)=16.53ms p(95)=17.77ms  p(99.9)=24.92ms
     http_reqs......................: 437405  3616.459126/s
     iteration_duration.............: avg=13.71ms min=8.17ms  med=13.3ms  max=294.95ms p(90)=16.82ms p(95)=18.08ms  p(99.9)=25.41ms
     iterations.....................: 437305  3615.632327/s
     success_rate...................: 100.00% ✓ 437305      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-aot-11 (HotChocolate subgraphs) (16.8.0-p.30)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1300200     ✗ 0     
     data_received..................: 38 GB   314 MB/s
     data_sent......................: 521 MB  4.3 MB/s
     http_req_blocked...............: avg=3.06µs  min=801ns  med=2.15µs  max=9.22ms   p(90)=3.55µs  p(95)=4.39µs   p(99.9)=29.95µs
     http_req_connecting............: avg=493ns   min=0s     med=0s      max=7.75ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.63ms min=8.03ms med=13.2ms  max=288.03ms p(90)=16.85ms p(95)=18.14ms  p(99.9)=26.24ms
       { expected_response:true }...: avg=13.63ms min=8.03ms med=13.2ms  max=288.03ms p(90)=16.85ms p(95)=18.14ms  p(99.9)=26.24ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 433500
     http_req_receiving.............: avg=73.28µs min=24.7µs med=45.72µs max=139.9ms  p(90)=98.85µs p(95)=179.73µs p(99.9)=2ms    
     http_req_sending...............: avg=33.87µs min=4.23µs med=8.3µs   max=181.59ms p(90)=17.88µs p(95)=97.7µs   p(99.9)=2.05ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.53ms min=7.99ms med=13.1ms  max=265.71ms p(90)=16.73ms p(95)=18ms     p(99.9)=26.05ms
     http_reqs......................: 433500  3584.084791/s
     iteration_duration.............: avg=13.83ms min=8.16ms med=13.4ms  max=315.57ms p(90)=17.04ms p(95)=18.33ms  p(99.9)=26.46ms
     iterations.....................: 433400  3583.258013/s
     success_rate...................: 100.00% ✓ 433400      ✗ 0     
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

     checks.........................: 100.00% ✓ 1299420     ✗ 0     
     data_received..................: 38 GB   313 MB/s
     data_sent......................: 521 MB  4.3 MB/s
     http_req_blocked...............: avg=2.75µs  min=822ns   med=2.21µs  max=4.14ms   p(90)=3.43µs  p(95)=4.08µs   p(99.9)=30.27µs
     http_req_connecting............: avg=222ns   min=0s      med=0s      max=4.1ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.64ms min=8.15ms  med=13.2ms  max=274.46ms p(90)=16.87ms p(95)=18.17ms  p(99.9)=25.88ms
       { expected_response:true }...: avg=13.64ms min=8.15ms  med=13.2ms  max=274.46ms p(90)=16.87ms p(95)=18.17ms  p(99.9)=25.88ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 433240
     http_req_receiving.............: avg=72.65µs min=24.53µs med=46.35µs max=11.33ms  p(90)=94.13µs p(95)=186.24µs p(99.9)=1.87ms 
     http_req_sending...............: avg=34.02µs min=4.23µs  med=8.39µs  max=189.86ms p(90)=16.48µs p(95)=99.66µs  p(99.9)=1.93ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.54ms min=8.09ms  med=13.1ms  max=273.91ms p(90)=16.75ms p(95)=18.04ms  p(99.9)=25.7ms 
     http_reqs......................: 433240  3581.897774/s
     iteration_duration.............: avg=13.84ms min=8.35ms  med=13.39ms max=297.51ms p(90)=17.06ms p(95)=18.37ms  p(99.9)=26.12ms
     iterations.....................: 433140  3581.071004/s
     success_rate...................: 100.00% ✓ 433140      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-net-11 (HotChocolate subgraphs) (16.8.0-p.30)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1298001     ✗ 0     
     data_received..................: 38 GB   313 MB/s
     data_sent......................: 520 MB  4.3 MB/s
     http_req_blocked...............: avg=2.45µs  min=751ns   med=1.86µs  max=4.22ms   p(90)=3.19µs  p(95)=4.09µs  p(99.9)=23.13µs
     http_req_connecting............: avg=219ns   min=0s      med=0s      max=4.15ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=13.66ms min=8.12ms  med=13.26ms max=285.35ms p(90)=16.81ms p(95)=18.06ms p(99.9)=25.54ms
       { expected_response:true }...: avg=13.66ms min=8.12ms  med=13.26ms max=285.35ms p(90)=16.81ms p(95)=18.06ms p(99.9)=25.54ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 432767
     http_req_receiving.............: avg=68.82µs min=23.64µs med=42.72µs max=140.8ms  p(90)=94.88µs p(95)=171.3µs p(99.9)=1.89ms 
     http_req_sending...............: avg=31.68µs min=4.22µs  med=7.83µs  max=130.27ms p(90)=17.21µs p(95)=92.25µs p(99.9)=1.91ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=13.56ms min=8.05ms  med=13.16ms max=284.6ms  p(90)=16.7ms  p(95)=17.93ms p(99.9)=25.3ms 
     http_reqs......................: 432767  3578.080587/s
     iteration_duration.............: avg=13.85ms min=8.29ms  med=13.45ms max=297.57ms p(90)=17ms    p(95)=18.25ms p(99.9)=25.76ms
     iterations.....................: 432667  3577.253795/s
     success_rate...................: 100.00% ✓ 432667      ✗ 0     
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

     checks.........................: 100.00% ✓ 1294839     ✗ 0     
     data_received..................: 38 GB   312 MB/s
     data_sent......................: 519 MB  4.3 MB/s
     http_req_blocked...............: avg=2.34µs  min=772ns   med=1.8µs   max=3.9ms    p(90)=2.94µs  p(95)=3.6µs    p(99.9)=24.63µs
     http_req_connecting............: avg=220ns   min=0s      med=0s      max=3.85ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.7ms  min=8.19ms  med=13.29ms max=275.37ms p(90)=16.83ms p(95)=18.05ms  p(99.9)=25.24ms
       { expected_response:true }...: avg=13.7ms  min=8.19ms  med=13.29ms max=275.37ms p(90)=16.83ms p(95)=18.05ms  p(99.9)=25.24ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 431713
     http_req_receiving.............: avg=67.37µs min=23.84µs med=43.23µs max=107.39ms p(90)=89.61µs p(95)=172.02µs p(99.9)=1.6ms  
     http_req_sending...............: avg=31.07µs min=4.19µs  med=7.86µs  max=109.94ms p(90)=15.7µs  p(95)=93.44µs  p(99.9)=1.72ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.6ms  min=8.14ms  med=13.19ms max=274.82ms p(90)=16.72ms p(95)=17.93ms  p(99.9)=25.01ms
     http_reqs......................: 431713  3569.160934/s
     iteration_duration.............: avg=13.89ms min=8.33ms  med=13.48ms max=296.65ms p(90)=17.01ms p(95)=18.23ms  p(99.9)=25.46ms
     iterations.....................: 431613  3568.33419/s
     success_rate...................: 100.00% ✓ 431613      ✗ 0     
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

     checks.........................: 100.00% ✓ 1294539     ✗ 0     
     data_received..................: 38 GB   312 MB/s
     data_sent......................: 519 MB  4.3 MB/s
     http_req_blocked...............: avg=2.48µs  min=751ns   med=1.88µs  max=5.78ms   p(90)=3.13µs  p(95)=3.93µs   p(99.9)=25.8µs 
     http_req_connecting............: avg=232ns   min=0s      med=0s      max=3.81ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.7ms  min=8.23ms  med=13.29ms max=278.69ms p(90)=16.76ms p(95)=17.98ms  p(99.9)=25.3ms 
       { expected_response:true }...: avg=13.7ms  min=8.23ms  med=13.29ms max=278.69ms p(90)=16.76ms p(95)=17.98ms  p(99.9)=25.3ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 431613
     http_req_receiving.............: avg=69.5µs  min=24.27µs med=44.19µs max=201.07ms p(90)=93.12µs p(95)=170.71µs p(99.9)=1.8ms  
     http_req_sending...............: avg=31.09µs min=4.13µs  med=8.02µs  max=90.66ms  p(90)=16.58µs p(95)=92.65µs  p(99.9)=1.79ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.6ms  min=8.15ms  med=13.19ms max=269.28ms p(90)=16.65ms p(95)=17.86ms  p(99.9)=24.97ms
     http_reqs......................: 431613  3568.323183/s
     iteration_duration.............: avg=13.89ms min=8.37ms  med=13.48ms max=288.26ms p(90)=16.95ms p(95)=18.17ms  p(99.9)=25.51ms
     iterations.....................: 431513  3567.496442/s
     success_rate...................: 100.00% ✓ 431513      ✗ 0     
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

     checks.........................: 100.00% ✓ 1292715     ✗ 0     
     data_received..................: 38 GB   312 MB/s
     data_sent......................: 518 MB  4.3 MB/s
     http_req_blocked...............: avg=2.49µs  min=812ns   med=1.9µs   max=3.99ms   p(90)=3.21µs  p(95)=4.05µs   p(99.9)=25.34µs
     http_req_connecting............: avg=206ns   min=0s      med=0s      max=3.91ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.72ms min=8.08ms  med=13.32ms max=283.91ms p(90)=16.84ms p(95)=18.08ms  p(99.9)=25.49ms
       { expected_response:true }...: avg=13.72ms min=8.08ms  med=13.32ms max=283.91ms p(90)=16.84ms p(95)=18.08ms  p(99.9)=25.49ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 431005
     http_req_receiving.............: avg=70.16µs min=23.46µs med=44.64µs max=120.64ms p(90)=95.45µs p(95)=174.89µs p(99.9)=1.8ms  
     http_req_sending...............: avg=31.81µs min=4.23µs  med=7.92µs  max=140.2ms  p(90)=16.48µs p(95)=93.88µs  p(99.9)=1.8ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.61ms min=8.03ms  med=13.22ms max=283.69ms p(90)=16.73ms p(95)=17.95ms  p(99.9)=25.26ms
     http_reqs......................: 431005  3563.484526/s
     iteration_duration.............: avg=13.91ms min=8.24ms  med=13.51ms max=294.79ms p(90)=17.03ms p(95)=18.26ms  p(99.9)=25.69ms
     iterations.....................: 430905  3562.657741/s
     success_rate...................: 100.00% ✓ 430905      ✗ 0     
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

     checks.........................: 100.00% ✓ 1283112     ✗ 0     
     data_received..................: 37 GB   309 MB/s
     data_sent......................: 514 MB  4.3 MB/s
     http_req_blocked...............: avg=2.49µs  min=812ns   med=1.94µs  max=4.18ms   p(90)=3.14µs  p(95)=3.87µs   p(99.9)=23.32µs
     http_req_connecting............: avg=220ns   min=0s      med=0s      max=3.39ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.82ms min=8.28ms  med=13.4ms  max=266.07ms p(90)=16.97ms p(95)=18.24ms  p(99.9)=25.99ms
       { expected_response:true }...: avg=13.82ms min=8.28ms  med=13.4ms  max=266.07ms p(90)=16.97ms p(95)=18.24ms  p(99.9)=25.99ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 427804
     http_req_receiving.............: avg=68.32µs min=22.98µs med=43.51µs max=129.23ms p(90)=90.8µs  p(95)=175.06µs p(99.9)=1.68ms 
     http_req_sending...............: avg=31.81µs min=4.34µs  med=8.31µs  max=172.88ms p(90)=15.77µs p(95)=94.72µs  p(99.9)=1.77ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.72ms min=8.22ms  med=13.31ms max=265.69ms p(90)=16.86ms p(95)=18.12ms  p(99.9)=25.79ms
     http_reqs......................: 427804  3536.752549/s
     iteration_duration.............: avg=14.02ms min=8.44ms  med=13.59ms max=291.23ms p(90)=17.16ms p(95)=18.43ms  p(99.9)=26.24ms
     iterations.....................: 427704  3535.925827/s
     success_rate...................: 100.00% ✓ 427704      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.22-nightly.dcebddc2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1232028     ✗ 0     
     data_received..................: 36 GB   297 MB/s
     data_sent......................: 494 MB  4.1 MB/s
     http_req_blocked...............: avg=3.08µs  min=922ns   med=2.4µs   max=4.3ms    p(90)=3.96µs   p(95)=4.81µs   p(99.9)=32.84µs
     http_req_connecting............: avg=278ns   min=0s      med=0s      max=4.26ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=14.39ms min=8.47ms  med=13.98ms max=265.08ms p(90)=17.58ms  p(95)=18.93ms  p(99.9)=26.67ms
       { expected_response:true }...: avg=14.39ms min=8.47ms  med=13.98ms max=265.08ms p(90)=17.58ms  p(95)=18.93ms  p(99.9)=26.67ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 410776
     http_req_receiving.............: avg=74.6µs  min=24.04µs med=47.45µs max=224.64ms p(90)=101.55µs p(95)=191.63µs p(99.9)=1.69ms 
     http_req_sending...............: avg=34.95µs min=4.38µs  med=9.15µs  max=115.06ms p(90)=19.25µs  p(95)=106.36µs p(99.9)=1.81ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=14.28ms min=8.33ms  med=13.88ms max=264.63ms p(90)=17.46ms  p(95)=18.79ms  p(99.9)=26.5ms 
     http_reqs......................: 410776  3395.615507/s
     iteration_duration.............: avg=14.6ms  min=8.68ms  med=14.18ms max=301.22ms p(90)=17.78ms  p(95)=19.13ms  p(99.9)=26.93ms
     iterations.....................: 410676  3394.788873/s
     success_rate...................: 100.00% ✓ 410676      ✗ 0     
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

     checks.........................: 100.00% ✓ 1209714     ✗ 0     
     data_received..................: 35 GB   292 MB/s
     data_sent......................: 485 MB  4.0 MB/s
     http_req_blocked...............: avg=2.47µs  min=811ns   med=1.87µs  max=4.13ms   p(90)=3.23µs  p(95)=4.1µs    p(99.9)=26.19µs
     http_req_connecting............: avg=228ns   min=0s      med=0s      max=4.07ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=14.67ms min=8.6ms   med=14.33ms max=269.11ms p(90)=17.81ms p(95)=19.06ms  p(99.9)=26.38ms
       { expected_response:true }...: avg=14.67ms min=8.6ms   med=14.33ms max=269.11ms p(90)=17.81ms p(95)=19.06ms  p(99.9)=26.38ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 403338
     http_req_receiving.............: avg=68.34µs min=23.57µs med=43.31µs max=183.91ms p(90)=94.4µs  p(95)=170.89µs p(99.9)=1.54ms 
     http_req_sending...............: avg=31.35µs min=4.21µs  med=8.04µs  max=151.57ms p(90)=17.28µs p(95)=93.44µs  p(99.9)=1.69ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=14.57ms min=8.55ms  med=14.24ms max=266.85ms p(90)=17.71ms p(95)=18.94ms  p(99.9)=26.12ms
     http_reqs......................: 403338  3334.392304/s
     iteration_duration.............: avg=14.87ms min=8.76ms  med=14.52ms max=286.6ms  p(90)=18ms    p(95)=19.25ms  p(99.9)=26.63ms
     iterations.....................: 403238  3333.565605/s
     success_rate...................: 100.00% ✓ 403238      ✗ 0     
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

     checks.........................: 100.00% ✓ 528483      ✗ 0     
     data_received..................: 15 GB   126 MB/s
     data_sent......................: 212 MB  1.7 MB/s
     http_req_blocked...............: avg=3.5µs   min=901ns   med=2.21µs  max=5.8ms    p(90)=3.59µs  p(95)=4.26µs  p(99.9)=30.13µs 
     http_req_connecting............: avg=987ns   min=0s      med=0s      max=5.46ms   p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=33.84ms min=18.49ms med=33.34ms max=278.31ms p(90)=39.68ms p(95)=41.86ms p(99.9)=58.25ms 
       { expected_response:true }...: avg=33.84ms min=18.49ms med=33.34ms max=278.31ms p(90)=39.68ms p(95)=41.86ms p(99.9)=58.25ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 176261
     http_req_receiving.............: avg=69.36µs min=27.11µs med=58.49µs max=10.18ms  p(90)=93.57µs p(95)=110.4µs p(99.9)=784.26µs
     http_req_sending...............: avg=19.95µs min=4.78µs  med=10.7µs  max=118.67ms p(90)=16.63µs p(95)=20.26µs p(99.9)=727.72µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=33.75ms min=18.35ms med=33.25ms max=276.36ms p(90)=39.59ms p(95)=41.77ms p(99.9)=58.14ms 
     http_reqs......................: 176261  1445.106877/s
     iteration_duration.............: avg=34.05ms min=20.15ms med=33.54ms max=313.94ms p(90)=39.88ms p(95)=42.06ms p(99.9)=58.51ms 
     iterations.....................: 176161  1444.28701/s
     success_rate...................: 100.00% ✓ 176161      ✗ 0     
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

     checks.........................: 100.00% ✓ 524295      ✗ 0     
     data_received..................: 15 GB   126 MB/s
     data_sent......................: 210 MB  1.7 MB/s
     http_req_blocked...............: avg=3.45µs  min=862ns   med=2.38µs  max=3.38ms   p(90)=4.62µs   p(95)=5.54µs   p(99.9)=43.77µs
     http_req_connecting............: avg=539ns   min=0s      med=0s      max=3.36ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=34.07ms min=17.85ms med=33.74ms max=311.97ms p(90)=39.77ms  p(95)=41.57ms  p(99.9)=50.51ms
       { expected_response:true }...: avg=34.07ms min=17.85ms med=33.74ms max=311.97ms p(90)=39.77ms  p(95)=41.57ms  p(99.9)=50.51ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 174865
     http_req_receiving.............: avg=81.32µs min=27.33µs med=56.65µs max=76.16ms  p(90)=119.77µs p(95)=163.95µs p(99.9)=1.52ms 
     http_req_sending...............: avg=29.04µs min=4.47µs  med=9.82µs  max=167.12ms p(90)=22.03µs  p(95)=54.18µs  p(99.9)=1.22ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=33.96ms min=17.71ms med=33.63ms max=311.77ms p(90)=39.67ms  p(95)=41.46ms  p(99.9)=50.22ms
     http_reqs......................: 174865  1434.078266/s
     iteration_duration.............: avg=34.32ms min=20.78ms med=33.98ms max=321.55ms p(90)=40ms     p(95)=41.79ms  p(99.9)=50.78ms
     iterations.....................: 174765  1433.25816/s
     success_rate...................: 100.00% ✓ 174765      ✗ 0     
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

     checks.........................: 100.00% ✓ 512520      ✗ 0     
     data_received..................: 15 GB   123 MB/s
     data_sent......................: 205 MB  1.7 MB/s
     http_req_blocked...............: avg=3.28µs  min=1.05µs  med=2.6µs   max=2.85ms   p(90)=4.18µs   p(95)=4.9µs    p(99.9)=34.19µs 
     http_req_connecting............: avg=377ns   min=0s      med=0s      max=2.83ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=34.89ms min=18.57ms med=34.33ms max=309.9ms  p(90)=41.63ms  p(95)=43.98ms  p(99.9)=56.59ms 
       { expected_response:true }...: avg=34.89ms min=18.57ms med=34.33ms max=309.9ms  p(90)=41.63ms  p(95)=43.98ms  p(99.9)=56.59ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 170940
     http_req_receiving.............: avg=76.17µs min=25.49µs med=62.65µs max=265.87ms p(90)=103.26µs p(95)=122.21µs p(99.9)=748.6µs 
     http_req_sending...............: avg=24.56µs min=4.86µs  med=11.58µs max=203.07ms p(90)=18.5µs   p(95)=22.69µs  p(99.9)=785.31µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=34.79ms min=18.4ms  med=34.24ms max=290.98ms p(90)=41.53ms  p(95)=43.88ms  p(99.9)=56.44ms 
     http_reqs......................: 170940  1401.486345/s
     iteration_duration.............: avg=35.11ms min=19.65ms med=34.54ms max=317.7ms  p(90)=41.84ms  p(95)=44.19ms  p(99.9)=56.88ms 
     iterations.....................: 170840  1400.666474/s
     success_rate...................: 100.00% ✓ 170840      ✗ 0     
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

     checks.........................: 100.00% ✓ 215514     ✗ 0    
     data_received..................: 6.3 GB  52 MB/s
     data_sent......................: 86 MB   707 kB/s
     http_req_blocked...............: avg=4.58µs  min=1.2µs   med=3.02µs  max=4.13ms   p(90)=4.52µs   p(95)=5.18µs   p(99.9)=43.41µs 
     http_req_connecting............: avg=1.31µs  min=0s      med=0s      max=4.07ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=83.19ms min=19.98ms med=81.4ms  max=362.87ms p(90)=96.76ms  p(95)=105.56ms p(99.9)=202.3ms 
       { expected_response:true }...: avg=83.19ms min=19.98ms med=81.4ms  max=362.87ms p(90)=96.76ms  p(95)=105.56ms p(99.9)=202.3ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 71938
     http_req_receiving.............: avg=81.89µs min=30.64µs med=72.88µs max=98.2ms   p(90)=105.45µs p(95)=117.28µs p(99.9)=573.16µs
     http_req_sending...............: avg=25.51µs min=5.03µs  med=13.93µs max=101.4ms  p(90)=19.54µs  p(95)=21.77µs  p(99.9)=592.84µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=83.08ms min=19.85ms med=81.3ms  max=362.22ms p(90)=96.66ms  p(95)=105.43ms p(99.9)=202.16ms
     http_reqs......................: 71938   588.765812/s
     iteration_duration.............: avg=83.52ms min=31.78ms med=81.64ms max=371.56ms p(90)=96.99ms  p(95)=105.83ms p(99.9)=203.83ms
     iterations.....................: 71838   587.947377/s
     success_rate...................: 100.00% ✓ 71838      ✗ 0    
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

     checks.........................: 100.00% ✓ 195948     ✗ 0    
     data_received..................: 5.7 GB  47 MB/s
     data_sent......................: 79 MB   643 kB/s
     http_req_blocked...............: avg=4.31µs  min=1.09µs  med=3.28µs  max=2.41ms   p(90)=4.8µs    p(95)=5.4µs    p(99.9)=49.79µs 
     http_req_connecting............: avg=833ns   min=0s      med=0s      max=2.39ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=91.5ms  min=18.69ms med=89.78ms max=324.43ms p(90)=115.05ms p(95)=123.16ms p(99.9)=161.1ms 
       { expected_response:true }...: avg=91.5ms  min=18.69ms med=89.78ms max=324.43ms p(90)=115.05ms p(95)=123.16ms p(99.9)=161.1ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 65416
     http_req_receiving.............: avg=80.47µs min=29.11µs med=76.28µs max=7.46ms   p(90)=108.05µs p(95)=119.82µs p(99.9)=549.93µs
     http_req_sending...............: avg=27.44µs min=4.94µs  med=15.03µs max=165.33ms p(90)=20.52µs  p(95)=22.62µs  p(99.9)=560.99µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=91.4ms  min=18.62ms med=89.68ms max=323.72ms p(90)=114.95ms p(95)=123.03ms p(99.9)=159.88ms
     http_reqs......................: 65416   535.340237/s
     iteration_duration.............: avg=91.87ms min=29.04ms med=90.04ms max=343.43ms p(90)=115.32ms p(95)=123.42ms p(99.9)=163.46ms
     iterations.....................: 65316   534.521874/s
     success_rate...................: 100.00% ✓ 65316      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.ea2b4e0f)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 192309     ✗ 0    
     data_received..................: 5.6 GB  46 MB/s
     data_sent......................: 77 MB   631 kB/s
     http_req_blocked...............: avg=4.91µs  min=1.03µs  med=2.87µs  max=5.91ms   p(90)=4.37µs   p(95)=4.98µs   p(99.9)=44.65µs 
     http_req_connecting............: avg=1.76µs  min=0s      med=0s      max=5.86ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=93.23ms min=19.69ms med=91.83ms max=301.67ms p(90)=116.33ms p(95)=124.09ms p(99.9)=163.57ms
       { expected_response:true }...: avg=93.23ms min=19.69ms med=91.83ms max=301.67ms p(90)=116.33ms p(95)=124.09ms p(99.9)=163.57ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 64203
     http_req_receiving.............: avg=78.83µs min=28.83µs med=72.71µs max=104.67ms p(90)=105.57µs p(95)=117.63µs p(99.9)=526.05µs
     http_req_sending...............: avg=25.07µs min=5.17µs  med=14.09µs max=192.95ms p(90)=19.99µs  p(95)=22.15µs  p(99.9)=558.31µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=93.13ms min=19.59ms med=91.73ms max=301.42ms p(90)=116.23ms p(95)=123.99ms p(99.9)=162.34ms
     http_reqs......................: 64203   525.40785/s
     iteration_duration.............: avg=93.6ms  min=34.95ms med=92.1ms  max=339.68ms p(90)=116.59ms p(95)=124.34ms p(99.9)=165.4ms 
     iterations.....................: 64103   524.589496/s
     success_rate...................: 100.00% ✓ 64103      ✗ 0    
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

     checks.........................: 100.00% ✓ 105708     ✗ 0    
     data_received..................: 3.1 GB  25 MB/s
     data_sent......................: 42 MB   348 kB/s
     http_req_blocked...............: avg=7.05µs   min=1.07µs  med=3.18µs   max=7.99ms   p(90)=4.61µs   p(95)=5.2µs    p(99.9)=1.02ms  
     http_req_connecting............: avg=3.6µs    min=0s      med=0s       max=7.95ms   p(90)=0s       p(95)=0s       p(99.9)=945.66µs
     http_req_duration..............: avg=169.67ms min=17.17ms med=154.35ms max=809.51ms p(90)=197.16ms p(95)=215.64ms p(99.9)=699.68ms
       { expected_response:true }...: avg=169.67ms min=17.17ms med=154.35ms max=809.51ms p(90)=197.16ms p(95)=215.64ms p(99.9)=699.68ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 35336
     http_req_receiving.............: avg=108.9µs  min=28.07µs med=85.99µs  max=69.61ms  p(90)=115.45µs p(95)=126.66µs p(99.9)=1.75ms  
     http_req_sending...............: avg=23.74µs  min=5.47µs  med=15.97µs  max=50.81ms  p(90)=20.4µs   p(95)=22.2µs   p(99.9)=793.71µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=169.54ms min=17.08ms med=154.24ms max=809.34ms p(90)=197.05ms p(95)=215.53ms p(99.9)=699.61ms
     http_reqs......................: 35336   289.691559/s
     iteration_duration.............: avg=170.36ms min=39.78ms med=154.69ms max=809.83ms p(90)=197.46ms p(95)=216.07ms p(99.9)=700.44ms
     iterations.....................: 35236   288.871739/s
     success_rate...................: 100.00% ✓ 35236      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 97770      ✗ 0    
     data_received..................: 2.9 GB  23 MB/s
     data_sent......................: 39 MB   320 kB/s
     http_req_blocked...............: avg=8.98µs   min=1.08µs  med=3.06µs   max=7.26ms   p(90)=4.4µs    p(95)=4.95µs   p(99.9)=2.73ms  
     http_req_connecting............: avg=5.61µs   min=0s      med=0s       max=7.23ms   p(90)=0s       p(95)=0s       p(99.9)=2.62ms  
     http_req_duration..............: avg=183.42ms min=22.74ms med=182.57ms max=379.43ms p(90)=194.65ms p(95)=199.7ms  p(99.9)=267.89ms
       { expected_response:true }...: avg=183.42ms min=22.74ms med=182.57ms max=379.43ms p(90)=194.65ms p(95)=199.7ms  p(99.9)=267.89ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 32690
     http_req_receiving.............: avg=94.71µs  min=33.35µs med=84.16µs  max=111.72ms p(90)=113.21µs p(95)=123.96µs p(99.9)=460.74µs
     http_req_sending...............: avg=29.5µs   min=5.3µs   med=16.36µs  max=85.77ms  p(90)=20.74µs  p(95)=22.61µs  p(99.9)=2.64ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=183.29ms min=22.66ms med=182.46ms max=378.45ms p(90)=194.54ms p(95)=199.58ms p(99.9)=267.46ms
     http_reqs......................: 32690   266.614399/s
     iteration_duration.............: avg=184.2ms  min=49.06ms med=182.85ms max=390.78ms p(90)=194.93ms p(95)=200ms    p(99.9)=272.69ms
     iterations.....................: 32590   265.798815/s
     success_rate...................: 100.00% ✓ 32590      ✗ 0    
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

