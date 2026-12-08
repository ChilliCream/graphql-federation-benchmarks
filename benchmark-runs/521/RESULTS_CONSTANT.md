## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.0 | 6,092 | 6,108 | 6,030 | 0.5% | 332 MB | 55.8 KB |  |
| fusion-aot-11 | 16.8.0 | 6,007 | 6,054 | 5,974 | 0.5% | 90 MB | 15.3 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 5,989 | 6,038 | 5,984 | 0.4% | 116 MB | 19.9 KB |  |
| fusion-fed-aot-11 | 16.8.0 | 5,960 | 5,965 | 5,932 | 0.3% | 81 MB | 13.8 KB |  |
| nitro-router | 16.8.0-rc.1 | 5,915 | 5,940 | 5,897 | 0.3% | 114 MB | 19.8 KB |  |
| fusion-fed-net-11 | 16.8.0 | 5,839 | 5,897 | 5,826 | 0.5% | 342 MB | 60.0 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,466 | 5,477 | 5,461 | 0.1% | 2,311 MB | 433.0 KB |  |
| hive-router | v0.3.21 | 5,426 | 5,448 | 5,392 | 0.4% | 87 MB | 16.4 KB |  |
| hive-router-nightly | v0.3.26-nightly.839faefe | 5,271 | 5,306 | 5,241 | 0.4% | 87 MB | 16.9 KB |  |
| grafbase | 0.53.5 | 2,015 | 2,044 | 1,982 | 1.3% | 100 MB | 50.9 KB |  |
| caliban | 3.2.1 | 1,646 | 1,650 | 1,623 | 0.8% | 4,979 MB | 3,097.5 KB |  |
| cosmo | 0.378.1 | 1,470 | 1,472 | 1,467 | 0.1% | 166 MB | 115.3 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 632 | 632 | 631 | 0.1% | 2,595 MB | 4,205.3 KB |  |
| apollo-router | v2.19.1 | 567 | 568 | 566 | 0.1% | 175 MB | 315.3 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.4033990b | 522 | 522 | 521 | 0.1% | 195 MB | 382.8 KB |  |
| hive-gateway | 2.15.10 | 308 | 310 | 307 | 0.4% | 3,287 MB | 10,927.5 KB |  |
| apollo-gateway | 2.14.4 | 282 | 282 | 281 | 0.2% | 2,168 MB | 7,873.4 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2194626     ✗ 0     
     data_received..................: 64 GB   533 MB/s
     data_sent......................: 880 MB  7.3 MB/s
     http_req_blocked...............: avg=2.39µs   min=772ns    med=1.83µs  max=12.09ms  p(90)=2.79µs  p(95)=3.35µs   p(99.9)=27.45µs
     http_req_connecting............: avg=122ns    min=0s       med=0s      max=3.33ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=7.99ms   min=622.45µs med=7.07ms  max=184.55ms p(90)=13.57ms p(95)=16.63ms  p(99.9)=28.85ms
       { expected_response:true }...: avg=7.99ms   min=622.45µs med=7.07ms  max=184.55ms p(90)=13.57ms p(95)=16.63ms  p(99.9)=28.85ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 731642
     http_req_receiving.............: avg=101.12µs min=24.04µs  med=46.13µs max=164.96ms p(90)=82.54µs p(95)=172.67µs p(99.9)=7.67ms 
     http_req_sending...............: avg=45.49µs  min=3.95µs   med=7.8µs   max=94.61ms  p(90)=12.48µs p(95)=88.91µs  p(99.9)=6.16ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.84ms   min=569.7µs  med=6.96ms  max=181.15ms p(90)=13.3ms  p(95)=16.31ms  p(99.9)=28.29ms
     http_reqs......................: 731642  6092.498229/s
     iteration_duration.............: avg=8.19ms   min=752.3µs  med=7.26ms  max=302.73ms p(90)=13.79ms p(95)=16.86ms  p(99.9)=29.31ms
     iterations.....................: 731542  6091.665514/s
     success_rate...................: 100.00% ✓ 731542      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2163798     ✗ 0     
     data_received..................: 63 GB   526 MB/s
     data_sent......................: 867 MB  7.2 MB/s
     http_req_blocked...............: avg=3.3µs   min=771ns    med=1.91µs  max=242.3ms  p(90)=2.97µs  p(95)=3.54µs   p(99.9)=26.47µs
     http_req_connecting............: avg=923ns   min=0s       med=0s      max=242.08ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.11ms  min=639.92µs med=7.17ms  max=262.22ms p(90)=13.64ms p(95)=16.91ms  p(99.9)=29.61ms
       { expected_response:true }...: avg=8.11ms  min=639.92µs med=7.17ms  max=262.22ms p(90)=13.64ms p(95)=16.91ms  p(99.9)=29.61ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 721366
     http_req_receiving.............: avg=96.55µs min=24.69µs  med=45.83µs max=151.83ms p(90)=81.1µs  p(95)=177.25µs p(99.9)=6.89ms 
     http_req_sending...............: avg=43.45µs min=4.09µs   med=7.93µs  max=35.47ms  p(90)=12.76µs p(95)=91.8µs   p(99.9)=5.44ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.97ms  min=594.45µs med=7.07ms  max=262.07ms p(90)=13.38ms p(95)=16.61ms  p(99.9)=29.18ms
     http_reqs......................: 721366  6007.12172/s
     iteration_duration.............: avg=8.3ms   min=856.88µs med=7.36ms  max=282.58ms p(90)=13.85ms p(95)=17.13ms  p(99.9)=29.94ms
     iterations.....................: 721266  6006.288977/s
     success_rate...................: 100.00% ✓ 721266      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.0-rc.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2157720     ✗ 0     
     data_received..................: 63 GB   524 MB/s
     data_sent......................: 865 MB  7.2 MB/s
     http_req_blocked...............: avg=2.77µs   min=781ns    med=1.94µs  max=8.9ms    p(90)=2.92µs  p(95)=3.49µs   p(99.9)=27.48µs
     http_req_connecting............: avg=328ns    min=0s       med=0s      max=8.76ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.13ms   min=647.54µs med=7.18ms  max=296.93ms p(90)=13.76ms p(95)=16.91ms  p(99.9)=29.51ms
       { expected_response:true }...: avg=8.13ms   min=647.54µs med=7.18ms  max=296.93ms p(90)=13.76ms p(95)=16.91ms  p(99.9)=29.51ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 719340
     http_req_receiving.............: avg=101.97µs min=25.12µs  med=47.28µs max=69.66ms  p(90)=83.58µs p(95)=179.31µs p(99.9)=7.39ms 
     http_req_sending...............: avg=46.71µs  min=4.47µs   med=8.16µs  max=96.31ms  p(90)=12.84µs p(95)=90.5µs   p(99.9)=6.13ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.98ms   min=596.64µs med=7.07ms  max=272.01ms p(90)=13.49ms p(95)=16.57ms  p(99.9)=28.96ms
     http_reqs......................: 719340  5989.927049/s
     iteration_duration.............: avg=8.33ms   min=929.98µs med=7.37ms  max=311.25ms p(90)=13.97ms p(95)=17.13ms  p(99.9)=29.86ms
     iterations.....................: 719240  5989.094351/s
     success_rate...................: 100.00% ✓ 719240      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2147016     ✗ 0     
     data_received..................: 63 GB   522 MB/s
     data_sent......................: 860 MB  7.2 MB/s
     http_req_blocked...............: avg=2.91µs   min=912ns    med=2.29µs  max=11.77ms  p(90)=3.35µs  p(95)=3.94µs   p(99.9)=33.29µs
     http_req_connecting............: avg=132ns    min=0s       med=0s      max=4.02ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.17ms   min=642µs    med=7.2ms   max=276.24ms p(90)=13.83ms p(95)=17.07ms  p(99.9)=30.12ms
       { expected_response:true }...: avg=8.17ms   min=642µs    med=7.2ms   max=276.24ms p(90)=13.83ms p(95)=17.07ms  p(99.9)=30.12ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 715772
     http_req_receiving.............: avg=106.49µs min=25.08µs  med=47.21µs max=23.35ms  p(90)=85.68µs p(95)=184.79µs p(99.9)=8.09ms 
     http_req_sending...............: avg=46.25µs  min=4.31µs   med=8.47µs  max=80.83ms  p(90)=13.37µs p(95)=93.97µs  p(99.9)=5.96ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.02ms   min=585.96µs med=7.09ms  max=275.56ms p(90)=13.54ms p(95)=16.72ms  p(99.9)=29.48ms
     http_reqs......................: 715772  5960.244437/s
     iteration_duration.............: avg=8.37ms   min=937.48µs med=7.39ms  max=300.44ms p(90)=14.04ms p(95)=17.3ms   p(99.9)=30.42ms
     iterations.....................: 715672  5959.411735/s
     success_rate...................: 100.00% ✓ 715672      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.0-rc.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2130912     ✗ 0     
     data_received..................: 62 GB   518 MB/s
     data_sent......................: 854 MB  7.1 MB/s
     http_req_blocked...............: avg=2.83µs   min=902ns    med=2.27µs  max=10.3ms   p(90)=3.36µs  p(95)=3.96µs   p(99.9)=30.85µs
     http_req_connecting............: avg=123ns    min=0s       med=0s      max=3.45ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.23ms   min=648.17µs med=7.25ms  max=276.3ms  p(90)=14.05ms p(95)=17.26ms  p(99.9)=30.59ms
       { expected_response:true }...: avg=8.23ms   min=648.17µs med=7.25ms  max=276.3ms  p(90)=14.05ms p(95)=17.26ms  p(99.9)=30.59ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 710404
     http_req_receiving.............: avg=107.82µs min=24.52µs  med=47.07µs max=177.35ms p(90)=85.99µs p(95)=187.87µs p(99.9)=8.19ms 
     http_req_sending...............: avg=46.8µs   min=4.24µs   med=8.37µs  max=113.4ms  p(90)=13.45µs p(95)=95.38µs  p(99.9)=6.09ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.08ms   min=578.52µs med=7.13ms  max=275.66ms p(90)=13.77ms p(95)=16.92ms  p(99.9)=29.93ms
     http_reqs......................: 710404  5915.465964/s
     iteration_duration.............: avg=8.43ms   min=910.11µs med=7.44ms  max=296.31ms p(90)=14.26ms p(95)=17.49ms  p(99.9)=30.93ms
     iterations.....................: 710304  5914.633274/s
     success_rate...................: 100.00% ✓ 710304      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2103456     ✗ 0     
     data_received..................: 61 GB   511 MB/s
     data_sent......................: 843 MB  7.0 MB/s
     http_req_blocked...............: avg=5.66µs   min=862ns    med=2.31µs  max=181.6ms  p(90)=3.45µs  p(95)=4.11µs   p(99.9)=31.47µs
     http_req_connecting............: avg=2.87µs   min=0s       med=0s      max=181.55ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.34ms   min=623.07µs med=7.38ms  max=204.17ms p(90)=14.16ms p(95)=17.32ms  p(99.9)=30.6ms 
       { expected_response:true }...: avg=8.34ms   min=623.07µs med=7.38ms  max=204.17ms p(90)=14.16ms p(95)=17.32ms  p(99.9)=30.6ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 701252
     http_req_receiving.............: avg=113.54µs min=24.79µs  med=48.84µs max=91.94ms  p(90)=89.67µs p(95)=195.43µs p(99.9)=8.7ms  
     http_req_sending...............: avg=47.32µs  min=4.36µs   med=8.48µs  max=127.1ms  p(90)=13.63µs p(95)=94.97µs  p(99.9)=6.19ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.18ms   min=565.97µs med=7.26ms  max=203.86ms p(90)=13.87ms p(95)=16.96ms  p(99.9)=29.9ms 
     http_reqs......................: 701252  5839.60926/s
     iteration_duration.............: avg=8.54ms   min=894.87µs med=7.57ms  max=275.2ms  p(90)=14.38ms p(95)=17.54ms  p(99.9)=30.96ms
     iterations.....................: 701152  5838.776519/s
     success_rate...................: 100.00% ✓ 701152      ✗ 0     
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

     checks.........................: 100.00% ✓ 1969164     ✗ 0     
     data_received..................: 57 GB   478 MB/s
     data_sent......................: 789 MB  6.6 MB/s
     http_req_blocked...............: avg=2.52µs   min=762ns    med=1.95µs  max=6.79ms   p(90)=3.13µs  p(95)=3.75µs   p(99.9)=28.4µs 
     http_req_connecting............: avg=137ns    min=0s       med=0s      max=3.93ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.93ms   min=679.76µs med=7.87ms  max=264.62ms p(90)=14.69ms p(95)=18.16ms  p(99.9)=30.96ms
       { expected_response:true }...: avg=8.93ms   min=679.76µs med=7.87ms  max=264.62ms p(90)=14.69ms p(95)=18.16ms  p(99.9)=30.96ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 656488
     http_req_receiving.............: avg=104.56µs min=24.77µs  med=46.19µs max=111.21ms p(90)=87.52µs p(95)=198.37µs p(99.9)=6.95ms 
     http_req_sending...............: avg=43.14µs  min=4.42µs   med=8.39µs  max=145.61ms p(90)=14.27µs p(95)=103.42µs p(99.9)=5ms    
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.78ms   min=630.27µs med=7.74ms  max=264.03ms p(90)=14.42ms p(95)=17.86ms  p(99.9)=30.42ms
     http_reqs......................: 656488  5466.398607/s
     iteration_duration.............: avg=9.13ms   min=1.06ms   med=8.06ms  max=287.6ms  p(90)=14.91ms p(95)=18.38ms  p(99.9)=31.34ms
     iterations.....................: 656388  5465.565934/s
     success_rate...................: 100.00% ✓ 656388      ✗ 0     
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

     checks.........................: 100.00% ✓ 1954773     ✗ 0     
     data_received..................: 57 GB   475 MB/s
     data_sent......................: 783 MB  6.5 MB/s
     http_req_blocked...............: avg=3.65µs  min=791ns    med=2.04µs  max=120.9ms  p(90)=3.25µs  p(95)=3.9µs    p(99.9)=28.81µs
     http_req_connecting............: avg=1.15µs  min=0s       med=0s      max=120.87ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.99ms  min=762.05µs med=8.07ms  max=283.17ms p(90)=13.97ms p(95)=17.55ms  p(99.9)=29.23ms
       { expected_response:true }...: avg=8.99ms  min=762.05µs med=8.07ms  max=283.17ms p(90)=13.97ms p(95)=17.55ms  p(99.9)=29.23ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 651691
     http_req_receiving.............: avg=97.19µs min=24.21µs  med=47.02µs max=203.9ms  p(90)=89.53µs p(95)=191.47µs p(99.9)=6.78ms 
     http_req_sending...............: avg=46.52µs min=4.5µs    med=8.62µs  max=145.04ms p(90)=14.66µs p(95)=104.22µs p(99.9)=5.5ms  
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.85ms  min=707.14µs med=7.98ms  max=261.08ms p(90)=13.68ms p(95)=17.23ms  p(99.9)=28.63ms
     http_reqs......................: 651691  5426.038806/s
     iteration_duration.............: avg=9.19ms  min=1.13ms   med=8.26ms  max=305.9ms  p(90)=14.19ms p(95)=17.78ms  p(99.9)=29.5ms 
     iterations.....................: 651591  5425.206197/s
     success_rate...................: 100.00% ✓ 651591      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.26-nightly.839faefe)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1899108     ✗ 0     
     data_received..................: 55 GB   461 MB/s
     data_sent......................: 761 MB  6.3 MB/s
     http_req_blocked...............: avg=3.55µs  min=902ns    med=2.37µs  max=143.97ms p(90)=3.68µs  p(95)=4.34µs   p(99.9)=33.86µs
     http_req_connecting............: avg=696ns   min=0s       med=0s      max=142ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.26ms  min=777.76µs med=8.42ms  max=260.29ms p(90)=14.17ms p(95)=17.82ms  p(99.9)=29.17ms
       { expected_response:true }...: avg=9.26ms  min=777.76µs med=8.42ms  max=260.29ms p(90)=14.17ms p(95)=17.82ms  p(99.9)=29.17ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 633136
     http_req_receiving.............: avg=97.85µs min=24.12µs  med=47.47µs max=119.86ms p(90)=92.13µs p(95)=200.87µs p(99.9)=6.67ms 
     http_req_sending...............: avg=44.22µs min=4.5µs    med=8.62µs  max=187.44ms p(90)=14.81µs p(95)=106.97µs p(99.9)=4.91ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.12ms  min=703.08µs med=8.33ms  max=256.75ms p(90)=13.87ms p(95)=17.5ms   p(99.9)=28.67ms
     http_reqs......................: 633136  5271.584134/s
     iteration_duration.............: avg=9.46ms  min=1.13ms   med=8.61ms  max=311.36ms p(90)=14.39ms p(95)=18.05ms  p(99.9)=29.56ms
     iterations.....................: 633036  5270.751519/s
     success_rate...................: 100.00% ✓ 633036      ✗ 0     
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

     checks.........................: 100.00% ✓ 726501      ✗ 0     
     data_received..................: 21 GB   177 MB/s
     data_sent......................: 291 MB  2.4 MB/s
     http_req_blocked...............: avg=3.09µs  min=822ns   med=2.29µs  max=3.51ms   p(90)=4.13µs   p(95)=5.15µs   p(99.9)=31.95µs
     http_req_connecting............: avg=369ns   min=0s      med=0s      max=3.47ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=24.54ms min=1.59ms  med=24.29ms max=337.32ms p(90)=29.49ms  p(95)=31.23ms  p(99.9)=41.13ms
       { expected_response:true }...: avg=24.54ms min=1.59ms  med=24.29ms max=337.32ms p(90)=29.49ms  p(95)=31.23ms  p(99.9)=41.13ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 242267
     http_req_receiving.............: avg=79.5µs  min=28.19µs med=59.61µs max=65.04ms  p(90)=110.41µs p(95)=148.97µs p(99.9)=1.14ms 
     http_req_sending...............: avg=32.17µs min=4.67µs  med=10.19µs max=210.9ms  p(90)=20.17µs  p(95)=48.06µs  p(99.9)=1.14ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=24.43ms min=1.54ms  med=24.19ms max=336.79ms p(90)=29.38ms  p(95)=31.1ms   p(99.9)=40.75ms
     http_reqs......................: 242267  2015.186407/s
     iteration_duration.............: avg=24.76ms min=6.51ms  med=24.5ms  max=349.22ms p(90)=29.7ms   p(95)=31.44ms  p(99.9)=41.5ms 
     iterations.....................: 242167  2014.354603/s
     success_rate...................: 100.00% ✓ 242167      ✗ 0     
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

     checks.........................: 100.00% ✓ 593598      ✗ 0     
     data_received..................: 17 GB   144 MB/s
     data_sent......................: 238 MB  2.0 MB/s
     http_req_blocked...............: avg=2.8µs   min=931ns   med=2.05µs  max=4.24ms   p(90)=3.31µs  p(95)=3.92µs  p(99.9)=28.3µs  
     http_req_connecting............: avg=483ns   min=0s      med=0s      max=4.19ms   p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=30.1ms  min=1.68ms  med=29.26ms max=278.53ms p(90)=42.8ms  p(95)=47.22ms p(99.9)=71.3ms  
       { expected_response:true }...: avg=30.1ms  min=1.68ms  med=29.26ms max=278.53ms p(90)=42.8ms  p(95)=47.22ms p(99.9)=71.3ms  
     http_req_failed................: 0.00%   ✓ 0           ✗ 197966
     http_req_receiving.............: avg=63.59µs min=25.92µs med=52.63µs max=163.6ms  p(90)=82.8µs  p(95)=96.96µs p(99.9)=749.64µs
     http_req_sending...............: avg=19.52µs min=4.63µs  med=9.86µs  max=145.14ms p(90)=14.9µs  p(95)=18.18µs p(99.9)=706.94µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=30.02ms min=1.62ms  med=29.18ms max=267.73ms p(90)=42.72ms p(95)=47.15ms p(99.9)=71.1ms  
     http_reqs......................: 197966  1646.474164/s
     iteration_duration.............: avg=30.31ms min=5.18ms  med=29.45ms max=289.17ms p(90)=43ms    p(95)=47.42ms p(99.9)=71.66ms 
     iterations.....................: 197866  1645.642469/s
     success_rate...................: 100.00% ✓ 197866      ✗ 0     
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

     checks.........................: 100.00% ✓ 530394      ✗ 0     
     data_received..................: 16 GB   129 MB/s
     data_sent......................: 213 MB  1.8 MB/s
     http_req_blocked...............: avg=3.27µs  min=1.08µs  med=2.44µs  max=4.03ms   p(90)=3.87µs  p(95)=4.5µs    p(99.9)=34.65µs 
     http_req_connecting............: avg=543ns   min=0s      med=0s      max=3.99ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.71ms min=1.87ms  med=32.82ms max=290.57ms p(90)=49.42ms p(95)=54.67ms  p(99.9)=79.15ms 
       { expected_response:true }...: avg=33.71ms min=1.87ms  med=32.82ms max=290.57ms p(90)=49.42ms p(95)=54.67ms  p(99.9)=79.15ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 176898
     http_req_receiving.............: avg=69.55µs min=26.73µs med=58.49µs max=167.65ms p(90)=93.45µs p(95)=108.22µs p(99.9)=681.66µs
     http_req_sending...............: avg=20.61µs min=4.85µs  med=10.35µs max=54.21ms  p(90)=15.37µs p(95)=18.85µs  p(99.9)=741.91µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.62ms min=1.82ms  med=32.73ms max=290.25ms p(90)=49.33ms p(95)=54.58ms  p(99.9)=78.9ms  
     http_reqs......................: 176898  1470.989163/s
     iteration_duration.............: avg=33.93ms min=3.79ms  med=33.02ms max=316.12ms p(90)=49.62ms p(95)=54.86ms  p(99.9)=79.57ms 
     iterations.....................: 176798  1470.157616/s
     success_rate...................: 100.00% ✓ 176798      ✗ 0     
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

     checks.........................: 100.00% ✓ 228363     ✗ 0    
     data_received..................: 6.7 GB  55 MB/s
     data_sent......................: 92 MB   760 kB/s
     http_req_blocked...............: avg=5.11µs  min=1.16µs  med=3µs     max=9.52ms   p(90)=4.5µs    p(95)=5.15µs   p(99.9)=43.19µs 
     http_req_connecting............: avg=1.68µs  min=0s      med=0s      max=5.66ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=78.49ms min=3.37ms  med=75.75ms max=315.84ms p(90)=95.07ms  p(95)=104.38ms p(99.9)=200.42ms
       { expected_response:true }...: avg=78.49ms min=3.37ms  med=75.75ms max=315.84ms p(90)=95.07ms  p(95)=104.38ms p(99.9)=200.42ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 76221
     http_req_receiving.............: avg=77.89µs min=27.26µs med=70.18µs max=26.08ms  p(90)=104.12µs p(95)=117.1µs  p(99.9)=588.32µs
     http_req_sending...............: avg=24.01µs min=4.93µs  med=13.91µs max=96.64ms  p(90)=20µs     p(95)=22.09µs  p(99.9)=621.8µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=78.38ms min=3.27ms  med=75.66ms max=315.67ms p(90)=94.96ms  p(95)=104.23ms p(99.9)=200.17ms
     http_reqs......................: 76221   632.704256/s
     iteration_duration.............: avg=78.82ms min=28.5ms  med=75.99ms max=324.22ms p(90)=95.32ms  p(95)=104.67ms p(99.9)=202.71ms
     iterations.....................: 76121   631.874164/s
     success_rate...................: 100.00% ✓ 76121      ✗ 0    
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

     checks.........................: 100.00% ✓ 204765     ✗ 0    
     data_received..................: 6.0 GB  50 MB/s
     data_sent......................: 82 MB   681 kB/s
     http_req_blocked...............: avg=4.59µs  min=1µs     med=2.7µs   max=4.16ms   p(90)=4.17µs   p(95)=4.72µs   p(99.9)=44.89µs 
     http_req_connecting............: avg=1.67µs  min=0s      med=0s      max=4.11ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.55ms min=4.02ms  med=86.95ms max=326.84ms p(90)=107.34ms p(95)=113.63ms p(99.9)=141.9ms 
       { expected_response:true }...: avg=87.55ms min=4.02ms  med=86.95ms max=326.84ms p(90)=107.34ms p(95)=113.63ms p(99.9)=141.9ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 68355
     http_req_receiving.............: avg=77.21µs min=29.33µs med=70.62µs max=60.5ms   p(90)=103.04µs p(95)=115.6µs  p(99.9)=585.64µs
     http_req_sending...............: avg=19.67µs min=4.83µs  med=13.05µs max=110.09ms p(90)=18.74µs  p(95)=20.57µs  p(99.9)=463.49µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.46ms min=3.96ms  med=86.86ms max=326.51ms p(90)=107.24ms p(95)=113.54ms p(99.9)=141.66ms
     http_reqs......................: 68355   567.149911/s
     iteration_duration.............: avg=87.92ms min=9.95ms  med=87.21ms max=336.06ms p(90)=107.59ms p(95)=113.86ms p(99.9)=143.08ms
     iterations.....................: 68255   566.320198/s
     success_rate...................: 100.00% ✓ 68255      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.4033990b)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 188694     ✗ 0    
     data_received..................: 5.5 GB  46 MB/s
     data_sent......................: 76 MB   628 kB/s
     http_req_blocked...............: avg=4.83µs  min=1.17µs  med=3.13µs  max=3.53ms   p(90)=4.53µs   p(95)=5.1µs    p(99.9)=48.81µs 
     http_req_connecting............: avg=1.47µs  min=0s      med=0s      max=3.49ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=95.01ms min=4.15ms  med=94.21ms max=331.09ms p(90)=118.33ms p(95)=125.74ms p(99.9)=158.14ms
       { expected_response:true }...: avg=95.01ms min=4.15ms  med=94.21ms max=331.09ms p(90)=118.33ms p(95)=125.74ms p(99.9)=158.14ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 62998
     http_req_receiving.............: avg=81.49µs min=29.71µs med=72.15µs max=128.4ms  p(90)=102.92µs p(95)=115.28µs p(99.9)=504.09µs
     http_req_sending...............: avg=20.14µs min=5.15µs  med=14.06µs max=97.24ms  p(90)=19.45µs  p(95)=21.27µs  p(99.9)=515.87µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=94.91ms min=4.04ms  med=94.12ms max=314.12ms p(90)=118.23ms p(95)=125.64ms p(99.9)=158.06ms
     http_reqs......................: 62998   522.5774/s
     iteration_duration.............: avg=95.4ms  min=20.85ms med=94.47ms max=340.01ms p(90)=118.59ms p(95)=126ms    p(99.9)=160.49ms
     iterations.....................: 62898   521.747885/s
     success_rate...................: 100.00% ✓ 62898      ✗ 0    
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

     checks.........................: 100.00% ✓ 111402     ✗ 0    
     data_received..................: 3.3 GB  27 MB/s
     data_sent......................: 45 MB   370 kB/s
     http_req_blocked...............: avg=5.88µs   min=1.11µs  med=3.28µs   max=4.04ms   p(90)=4.62µs   p(95)=5.18µs   p(99.9)=1.06ms  
     http_req_connecting............: avg=2.45µs   min=0s      med=0s       max=4ms      p(90)=0s       p(95)=0s       p(99.9)=1.03ms  
     http_req_duration..............: avg=160.98ms min=5.12ms  med=142.75ms max=779.53ms p(90)=181.65ms p(95)=202.79ms p(99.9)=722.97ms
       { expected_response:true }...: avg=160.98ms min=5.12ms  med=142.75ms max=779.53ms p(90)=181.65ms p(95)=202.79ms p(99.9)=722.97ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 37234
     http_req_receiving.............: avg=87.79µs  min=31.14µs med=85.73µs  max=7.73ms   p(90)=114.75µs p(95)=125.72µs p(99.9)=663.57µs
     http_req_sending...............: avg=19.22µs  min=5.13µs  med=16.29µs  max=32.43ms  p(90)=20.38µs  p(95)=22.03µs  p(99.9)=432.95µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=160.87ms min=5.04ms  med=142.65ms max=779.09ms p(90)=181.52ms p(95)=202.7ms  p(99.9)=722.86ms
     http_reqs......................: 37234   308.433994/s
     iteration_duration.............: avg=161.64ms min=72.21ms med=143.06ms max=784.85ms p(90)=181.95ms p(95)=203.08ms p(99.9)=724.35ms
     iterations.....................: 37134   307.605628/s
     success_rate...................: 100.00% ✓ 37134      ✗ 0    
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

     checks.........................: 100.00% ✓ 102024     ✗ 0    
     data_received..................: 3.0 GB  25 MB/s
     data_sent......................: 41 MB   339 kB/s
     http_req_blocked...............: avg=10.34µs  min=1.12µs  med=3µs      max=8.79ms   p(90)=4.32µs   p(95)=4.85µs   p(99.9)=3.3ms   
     http_req_connecting............: avg=7.06µs   min=0s      med=0s       max=8.61ms   p(90)=0s       p(95)=0s       p(99.9)=3.21ms  
     http_req_duration..............: avg=175.74ms min=7.39ms  med=176.54ms max=384.74ms p(90)=184.91ms p(95)=189.19ms p(99.9)=257.72ms
       { expected_response:true }...: avg=175.74ms min=7.39ms  med=176.54ms max=384.74ms p(90)=184.91ms p(95)=189.19ms p(99.9)=257.72ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 34108
     http_req_receiving.............: avg=88.41µs  min=28.19µs med=82.7µs   max=90.99ms  p(90)=111.53µs p(95)=122.16µs p(99.9)=436.61µs
     http_req_sending...............: avg=25.91µs  min=5.1µs   med=16.15µs  max=76.55ms  p(90)=20.27µs  p(95)=21.98µs  p(99.9)=943.45µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=175.63ms min=7.29ms  med=176.42ms max=383.76ms p(90)=184.8ms  p(95)=189.09ms p(99.9)=257.48ms
     http_reqs......................: 34108   282.030939/s
     iteration_duration.............: avg=176.51ms min=47.92ms med=176.82ms max=400.06ms p(90)=185.16ms p(95)=189.47ms p(99.9)=258.86ms
     iterations.....................: 34008   281.204062/s
     success_rate...................: 100.00% ✓ 34008      ✗ 0    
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

