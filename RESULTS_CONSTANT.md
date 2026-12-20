## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-fed-net-11 | 16.8.3 | 6,128 | 6,143 | 6,100 | 0.3% | 342 MB | 57.1 KB |  |
| fusion-aot-11 | 16.8.3 | 6,121 | 6,136 | 6,119 | 0.1% | 83 MB | 13.9 KB |  |
| nitro-router | 16.8.3 | 6,013 | 6,049 | 5,971 | 0.6% | 106 MB | 18.0 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 5,997 | 6,005 | 5,965 | 0.3% | 84 MB | 14.3 KB |  |
| fusion-net-11 | 16.8.3 | 5,953 | 6,015 | 5,947 | 0.5% | 332 MB | 57.1 KB |  |
| nitro-router-fed | 16.8.3 | 5,948 | 6,052 | 5,900 | 1.0% | 112 MB | 19.3 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,618 | 5,620 | 5,616 | 0.0% | 2,296 MB | 418.5 KB |  |
| hive-router | v0.3.27 | 5,390 | 5,402 | 5,366 | 0.3% | 84 MB | 16.0 KB |  |
| hive-router-nightly | v0.6.2-nightly.71ceeead | 5,286 | 5,307 | 5,269 | 0.3% | 82 MB | 15.8 KB |  |
| grafbase | 0.53.5 | 1,979 | 1,990 | 1,972 | 0.4% | 101 MB | 52.1 KB |  |
| caliban | 3.2.1 | 1,877 | 1,877 | 1,876 | 0.0% | 6,118 MB | 3,337.5 KB |  |
| cosmo | 0.382.0 | 1,477 | 1,479 | 1,476 | 0.1% | 177 MB | 123.0 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 1,022 | 1,024 | 1,019 | 0.2% | 2,264 MB | 2,268.5 KB |  |
| apollo-router | v2.19.2 | 560 | 561 | 549 | 1.0% | 179 MB | 328.2 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.79fe2dd6 | 543 | 545 | 531 | 1.0% | 182 MB | 342.4 KB |  |
| hive-gateway | 3.1.0 | 370 | 374 | 368 | 0.6% | 3,159 MB | 8,742.6 KB |  |
| apollo-gateway | 2.14.5 | 276 | 278 | 276 | 0.3% | 2,091 MB | 7,757.3 KB |  |


### Details

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2207499     ✗ 0     
     data_received..................: 64 GB   536 MB/s
     data_sent......................: 885 MB  7.4 MB/s
     http_req_blocked...............: avg=2.42µs  min=761ns    med=1.84µs  max=16.52ms  p(90)=2.77µs  p(95)=3.3µs    p(99.9)=27.15µs
     http_req_connecting............: avg=131ns   min=0s       med=0s      max=4.03ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=7.94ms  min=622.56µs med=7.02ms  max=260.37ms p(90)=13.54ms p(95)=16.54ms  p(99.9)=28.79ms
       { expected_response:true }...: avg=7.94ms  min=622.56µs med=7.02ms  max=260.37ms p(90)=13.54ms p(95)=16.54ms  p(99.9)=28.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 735933
     http_req_receiving.............: avg=107.9µs min=25.22µs  med=46.32µs max=123ms    p(90)=83.32µs p(95)=178.05µs p(99.9)=8.84ms 
     http_req_sending...............: avg=45.72µs min=4.06µs   med=7.84µs  max=95.11ms  p(90)=12.46µs p(95)=89.64µs  p(99.9)=6.24ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.79ms  min=559.02µs med=6.91ms  max=257.07ms p(90)=13.26ms p(95)=16.19ms  p(99.9)=28.07ms
     http_reqs......................: 735933  6128.367605/s
     iteration_duration.............: avg=8.14ms  min=883.68µs med=7.21ms  max=283.97ms p(90)=13.75ms p(95)=16.77ms  p(99.9)=29.12ms
     iterations.....................: 735833  6127.534871/s
     success_rate...................: 100.00% ✓ 735833      ✗ 0     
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

     checks.........................: 100.00% ✓ 2205084     ✗ 0     
     data_received..................: 64 GB   536 MB/s
     data_sent......................: 884 MB  7.4 MB/s
     http_req_blocked...............: avg=2.43µs  min=762ns    med=1.89µs  max=22.99ms  p(90)=2.85µs  p(95)=3.39µs   p(99.9)=27.44µs
     http_req_connecting............: avg=121ns   min=0s       med=0s      max=3.54ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=7.95ms  min=638.17µs med=7.02ms  max=244.12ms p(90)=13.48ms p(95)=16.61ms  p(99.9)=29.09ms
       { expected_response:true }...: avg=7.95ms  min=638.17µs med=7.02ms  max=244.12ms p(90)=13.48ms p(95)=16.61ms  p(99.9)=29.09ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 735128
     http_req_receiving.............: avg=100.8µs min=23.75µs  med=45.23µs max=63.66ms  p(90)=80.67µs p(95)=172.51µs p(99.9)=7.83ms 
     http_req_sending...............: avg=47.08µs min=4.21µs   med=8.05µs  max=182.6ms  p(90)=12.65µs p(95)=89.99µs  p(99.9)=6.14ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.81ms  min=578.94µs med=6.91ms  max=243.6ms  p(90)=13.21ms p(95)=16.28ms  p(99.9)=28.57ms
     http_reqs......................: 735128  6121.550127/s
     iteration_duration.............: avg=8.15ms  min=900.98µs med=7.21ms  max=314.36ms p(90)=13.69ms p(95)=16.83ms  p(99.9)=29.42ms
     iterations.....................: 735028  6120.717408/s
     success_rate...................: 100.00% ✓ 735028      ✗ 0     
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

     checks.........................: 100.00% ✓ 2166246     ✗ 0     
     data_received..................: 63 GB   526 MB/s
     data_sent......................: 868 MB  7.2 MB/s
     http_req_blocked...............: avg=5.44µs   min=871ns    med=2.24µs  max=159.91ms p(90)=3.28µs  p(95)=3.86µs   p(99.9)=29.4µs 
     http_req_connecting............: avg=2.66µs   min=0s       med=0s      max=159.81ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.1ms    min=625.55µs med=7.13ms  max=206.21ms p(90)=13.8ms  p(95)=17.06ms  p(99.9)=30.15ms
       { expected_response:true }...: avg=8.1ms    min=625.55µs med=7.13ms  max=206.21ms p(90)=13.8ms  p(95)=17.06ms  p(99.9)=30.15ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 722182
     http_req_receiving.............: avg=102.54µs min=23.64µs  med=45.86µs max=32.94ms  p(90)=80.82µs p(95)=181.48µs p(99.9)=7.92ms 
     http_req_sending...............: avg=46.42µs  min=4.45µs   med=8.28µs  max=163.68ms p(90)=13.1µs  p(95)=92.59µs  p(99.9)=5.85ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.95ms   min=576.96µs med=7.02ms  max=170.75ms p(90)=13.53ms p(95)=16.73ms  p(99.9)=29.58ms
     http_reqs......................: 722182  6013.8699/s
     iteration_duration.............: avg=8.29ms   min=880.46µs med=7.32ms  max=295.21ms p(90)=14ms    p(95)=17.29ms  p(99.9)=30.44ms
     iterations.....................: 722082  6013.037164/s
     success_rate...................: 100.00% ✓ 722082      ✗ 0     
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

     checks.........................: 100.00% ✓ 2160528     ✗ 0     
     data_received..................: 63 GB   525 MB/s
     data_sent......................: 866 MB  7.2 MB/s
     http_req_blocked...............: avg=2.9µs    min=871ns    med=2.3µs   max=15.57ms  p(90)=3.37µs  p(95)=3.98µs   p(99.9)=31.74µs
     http_req_connecting............: avg=130ns    min=0s       med=0s      max=4.16ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.12ms   min=640.71µs med=7.16ms  max=277.08ms p(90)=13.89ms p(95)=16.96ms  p(99.9)=29.56ms
       { expected_response:true }...: avg=8.12ms   min=640.71µs med=7.16ms  max=277.08ms p(90)=13.89ms p(95)=16.96ms  p(99.9)=29.56ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 720276
     http_req_receiving.............: avg=109.08µs min=26.07µs  med=46.88µs max=183.87ms p(90)=86.15µs p(95)=184.83µs p(99.9)=8.41ms 
     http_req_sending...............: avg=46.72µs  min=4.17µs   med=8.45µs  max=113.86ms p(90)=13.41µs p(95)=92.12µs  p(99.9)=6.22ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.96ms   min=588.84µs med=7.04ms  max=276.43ms p(90)=13.61ms p(95)=16.61ms  p(99.9)=28.94ms
     http_reqs......................: 720276  5997.976397/s
     iteration_duration.............: avg=8.32ms   min=881.17µs med=7.35ms  max=286.37ms p(90)=14.11ms p(95)=17.19ms  p(99.9)=29.94ms
     iterations.....................: 720176  5997.143664/s
     success_rate...................: 100.00% ✓ 720176      ✗ 0     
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

     checks.........................: 100.00% ✓ 2144547     ✗ 0     
     data_received..................: 63 GB   521 MB/s
     data_sent......................: 859 MB  7.2 MB/s
     http_req_blocked...............: avg=2.39µs   min=811ns    med=1.89µs  max=7.18ms   p(90)=2.86µs  p(95)=3.42µs   p(99.9)=26.33µs
     http_req_connecting............: avg=128ns    min=0s       med=0s      max=3.96ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.18ms   min=619.09µs med=7.26ms  max=267.39ms p(90)=13.85ms p(95)=16.96ms  p(99.9)=29.47ms
       { expected_response:true }...: avg=8.18ms   min=619.09µs med=7.26ms  max=267.39ms p(90)=13.85ms p(95)=16.96ms  p(99.9)=29.47ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 714949
     http_req_receiving.............: avg=102.92µs min=25.45µs  med=47.15µs max=112.18ms p(90)=83.32µs p(95)=181.11µs p(99.9)=7.65ms 
     http_req_sending...............: avg=44.14µs  min=4.32µs   med=8.02µs  max=186.73ms p(90)=12.84µs p(95)=90.29µs  p(99.9)=5.68ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.03ms   min=559.25µs med=7.15ms  max=248.73ms p(90)=13.59ms p(95)=16.65ms  p(99.9)=28.95ms
     http_reqs......................: 714949  5953.554145/s
     iteration_duration.............: avg=8.38ms   min=888.31µs med=7.45ms  max=281.26ms p(90)=14.06ms p(95)=17.19ms  p(99.9)=29.77ms
     iterations.....................: 714849  5952.721421/s
     success_rate...................: 100.00% ✓ 714849      ✗ 0     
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

     checks.........................: 100.00% ✓ 2142777     ✗ 0     
     data_received..................: 63 GB   521 MB/s
     data_sent......................: 859 MB  7.2 MB/s
     http_req_blocked...............: avg=2.87µs  min=912ns    med=2.3µs   max=13.09ms  p(90)=3.35µs  p(95)=3.94µs   p(99.9)=30.88µs
     http_req_connecting............: avg=137ns   min=0s       med=0s      max=3.91ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.19ms  min=647.92µs med=7.22ms  max=267.86ms p(90)=13.87ms p(95)=17.08ms  p(99.9)=30.16ms
       { expected_response:true }...: avg=8.19ms  min=647.92µs med=7.22ms  max=267.86ms p(90)=13.87ms p(95)=17.08ms  p(99.9)=30.16ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 714359
     http_req_receiving.............: avg=105.5µs min=26.23µs  med=46.81µs max=161.01ms p(90)=83.61µs p(95)=182.49µs p(99.9)=7.8ms  
     http_req_sending...............: avg=46.77µs min=4.51µs   med=8.63µs  max=113.59ms p(90)=13.49µs p(95)=93.06µs  p(99.9)=6.09ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.03ms  min=584.97µs med=7.11ms  max=267.41ms p(90)=13.59ms p(95)=16.74ms  p(99.9)=29.46ms
     http_reqs......................: 714359  5948.574682/s
     iteration_duration.............: avg=8.39ms  min=906.09µs med=7.41ms  max=281.28ms p(90)=14.08ms p(95)=17.31ms  p(99.9)=30.46ms
     iterations.....................: 714259  5947.741967/s
     success_rate...................: 100.00% ✓ 714259      ✗ 0     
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

     checks.........................: 100.00% ✓ 2023983     ✗ 0     
     data_received..................: 59 GB   491 MB/s
     data_sent......................: 811 MB  6.8 MB/s
     http_req_blocked...............: avg=2.79µs   min=821ns    med=2.03µs  max=14.85ms  p(90)=3.2µs   p(95)=3.83µs   p(99.9)=27.3µs 
     http_req_connecting............: avg=339ns    min=0s       med=0s      max=14.66ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.68ms   min=665.14µs med=7.62ms  max=325.23ms p(90)=14.4ms  p(95)=17.94ms  p(99.9)=30.96ms
       { expected_response:true }...: avg=8.68ms   min=665.14µs med=7.62ms  max=325.23ms p(90)=14.4ms  p(95)=17.94ms  p(99.9)=30.96ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 674761
     http_req_receiving.............: avg=105.81µs min=25.95µs  med=46.92µs max=199.76ms p(90)=86.88µs p(95)=196µs    p(99.9)=7.33ms 
     http_req_sending...............: avg=45.25µs  min=4.42µs   med=8.5µs   max=298.64ms p(90)=13.95µs p(95)=100.85µs p(99.9)=5.29ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.53ms   min=609.03µs med=7.5ms   max=316.49ms p(90)=14.13ms p(95)=17.63ms  p(99.9)=30.42ms
     http_reqs......................: 674761  5618.684399/s
     iteration_duration.............: avg=8.88ms   min=979.71µs med=7.81ms  max=343.62ms p(90)=14.62ms p(95)=18.16ms  p(99.9)=31.3ms 
     iterations.....................: 674661  5617.851707/s
     success_rate...................: 100.00% ✓ 674661      ✗ 0     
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

     checks.........................: 100.00% ✓ 1942104     ✗ 0     
     data_received..................: 57 GB   472 MB/s
     data_sent......................: 778 MB  6.5 MB/s
     http_req_blocked...............: avg=2.47µs  min=772ns    med=1.93µs  max=5.63ms   p(90)=3.13µs  p(95)=3.77µs   p(99.9)=27.56µs
     http_req_connecting............: avg=132ns   min=0s       med=0s      max=3.28ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.06ms  min=785.26µs med=8.21ms  max=261.11ms p(90)=13.82ms p(95)=17.27ms  p(99.9)=28.61ms
       { expected_response:true }...: avg=9.06ms  min=785.26µs med=8.21ms  max=261.11ms p(90)=13.82ms p(95)=17.27ms  p(99.9)=28.61ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 647468
     http_req_receiving.............: avg=91.71µs min=23.87µs  med=46.03µs max=127.41ms p(90)=89.42µs p(95)=188.06µs p(99.9)=6.14ms 
     http_req_sending...............: avg=42.58µs min=4.36µs   med=8.05µs  max=80.05ms  p(90)=13.93µs p(95)=101.25µs p(99.9)=5.03ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.93ms  min=701.23µs med=8.12ms  max=260.61ms p(90)=13.55ms p(95)=16.98ms  p(99.9)=28.1ms 
     http_reqs......................: 647468  5390.758256/s
     iteration_duration.............: avg=9.25ms  min=1.12ms   med=8.39ms  max=276.31ms p(90)=14.04ms p(95)=17.5ms   p(99.9)=28.86ms
     iterations.....................: 647368  5389.925665/s
     success_rate...................: 100.00% ✓ 647368      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.2-nightly.71ceeead)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1904460     ✗ 0     
     data_received..................: 56 GB   462 MB/s
     data_sent......................: 763 MB  6.4 MB/s
     http_req_blocked...............: avg=3.01µs  min=882ns    med=2.39µs  max=7.48ms   p(90)=3.66µs  p(95)=4.32µs   p(99.9)=34.5µs 
     http_req_connecting............: avg=149ns   min=0s       med=0s      max=4.09ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.23ms  min=738.29µs med=8.31ms  max=272.58ms p(90)=14.31ms p(95)=18.06ms  p(99.9)=29.95ms
       { expected_response:true }...: avg=9.23ms  min=738.29µs med=8.31ms  max=272.58ms p(90)=14.31ms p(95)=18.06ms  p(99.9)=29.95ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 634920
     http_req_receiving.............: avg=96.07µs min=25.36µs  med=48.19µs max=71.25ms  p(90)=91.38µs p(95)=194.83µs p(99.9)=6.45ms 
     http_req_sending...............: avg=45.95µs min=4.57µs   med=8.69µs  max=180.19ms p(90)=14.72µs p(95)=106.63µs p(99.9)=5.49ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.09ms  min=679.63µs med=8.21ms  max=272.02ms p(90)=14.02ms p(95)=17.75ms  p(99.9)=29.44ms
     http_reqs......................: 634920  5286.471147/s
     iteration_duration.............: avg=9.44ms  min=1.2ms    med=8.5ms   max=291.78ms p(90)=14.53ms p(95)=18.29ms  p(99.9)=30.32ms
     iterations.....................: 634820  5285.638527/s
     success_rate...................: 100.00% ✓ 634820      ✗ 0     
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

     checks.........................: 100.00% ✓ 713592      ✗ 0     
     data_received..................: 21 GB   173 MB/s
     data_sent......................: 286 MB  2.4 MB/s
     http_req_blocked...............: avg=3.63µs  min=861ns   med=2.31µs  max=7.86ms   p(90)=4.1µs    p(95)=5.1µs    p(99.9)=34.81µs
     http_req_connecting............: avg=879ns   min=0s      med=0s      max=7.82ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=24.99ms min=1.61ms  med=24.74ms max=263.51ms p(90)=29.95ms  p(95)=31.64ms  p(99.9)=40.92ms
       { expected_response:true }...: avg=24.99ms min=1.61ms  med=24.74ms max=263.51ms p(90)=29.95ms  p(95)=31.64ms  p(99.9)=40.92ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 237964
     http_req_receiving.............: avg=77.49µs min=26.38µs med=58.55µs max=99.47ms  p(90)=108.11µs p(95)=142.63µs p(99.9)=1.05ms 
     http_req_sending...............: avg=29.98µs min=4.56µs  med=10.27µs max=250.71ms p(90)=19.92µs  p(95)=35.83µs  p(99.9)=1.15ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=24.88ms min=1.55ms  med=24.64ms max=258.19ms p(90)=29.83ms  p(95)=31.52ms  p(99.9)=40.83ms
     http_reqs......................: 237964  1979.313139/s
     iteration_duration.............: avg=25.21ms min=9.78ms  med=24.94ms max=294.27ms p(90)=30.15ms  p(95)=31.85ms  p(99.9)=41.21ms
     iterations.....................: 237864  1978.481369/s
     success_rate...................: 100.00% ✓ 237864      ✗ 0     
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

     checks.........................: 100.00% ✓ 676974      ✗ 0     
     data_received..................: 20 GB   164 MB/s
     data_sent......................: 271 MB  2.3 MB/s
     http_req_blocked...............: avg=5.76µs  min=832ns   med=2.3µs   max=51.31ms  p(90)=3.91µs  p(95)=4.7µs    p(99.9)=26.12µs 
     http_req_connecting............: avg=3.11µs  min=0s      med=0s      max=51.28ms  p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=26.36ms min=1.62ms  med=25.67ms max=236.51ms p(90)=37ms    p(95)=40.65ms  p(99.9)=61.19ms 
       { expected_response:true }...: avg=26.36ms min=1.62ms  med=25.67ms max=236.51ms p(90)=37ms    p(95)=40.65ms  p(99.9)=61.19ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 225758
     http_req_receiving.............: avg=70.81µs min=25.63µs med=58.17µs max=33.9ms   p(90)=95.99µs p(95)=114.09µs p(99.9)=968.4µs 
     http_req_sending...............: avg=24.96µs min=4.78µs  med=10.83µs max=98.04ms  p(90)=17.68µs p(95)=22.3µs   p(99.9)=854.13µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=26.26ms min=1.54ms  med=25.58ms max=227.48ms p(90)=36.91ms p(95)=40.55ms  p(99.9)=60.96ms 
     http_reqs......................: 225758  1877.89787/s
     iteration_duration.............: avg=26.57ms min=4.1ms   med=25.87ms max=289.54ms p(90)=37.2ms  p(95)=40.85ms  p(99.9)=61.79ms 
     iterations.....................: 225658  1877.066051/s
     success_rate...................: 100.00% ✓ 225658      ✗ 0     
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

     checks.........................: 100.00% ✓ 532830      ✗ 0     
     data_received..................: 16 GB   129 MB/s
     data_sent......................: 214 MB  1.8 MB/s
     http_req_blocked...............: avg=2.86µs  min=941ns   med=2.03µs  max=4.02ms   p(90)=3.34µs  p(95)=3.98µs   p(99.9)=31.41µs 
     http_req_connecting............: avg=541ns   min=0s      med=0s      max=3.98ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.56ms min=1.87ms  med=32.57ms max=285.31ms p(90)=49.3ms  p(95)=54.58ms  p(99.9)=79.55ms 
       { expected_response:true }...: avg=33.56ms min=1.87ms  med=32.57ms max=285.31ms p(90)=49.3ms  p(95)=54.58ms  p(99.9)=79.55ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 177710
     http_req_receiving.............: avg=66.86µs min=25.28µs med=55.82µs max=110.56ms p(90)=89.95µs p(95)=104.93µs p(99.9)=658.25µs
     http_req_sending...............: avg=20.19µs min=4.54µs  med=9.45µs  max=237.01ms p(90)=14.87µs p(95)=18.25µs  p(99.9)=714.16µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.48ms min=1.8ms   med=32.49ms max=277.43ms p(90)=49.22ms p(95)=54.5ms   p(99.9)=79.31ms 
     http_reqs......................: 177710  1477.830334/s
     iteration_duration.............: avg=33.77ms min=3.52ms  med=32.76ms max=294.49ms p(90)=49.49ms p(95)=54.76ms  p(99.9)=79.86ms 
     iterations.....................: 177610  1476.998737/s
     success_rate...................: 100.00% ✓ 177610      ✗ 0     
     vus............................: 50      min=50        max=50  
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

     checks.........................: 100.00% ✓ 368877      ✗ 0     
     data_received..................: 11 GB   90 MB/s
     data_sent......................: 148 MB  1.2 MB/s
     http_req_blocked...............: avg=3.95µs  min=1.07µs  med=2.86µs  max=3.64ms   p(90)=4.33µs  p(95)=4.95µs   p(99.9)=38.41µs 
     http_req_connecting............: avg=799ns   min=0s      med=0s      max=3.45ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=48.53ms min=2.24ms  med=41.82ms max=296.02ms p(90)=73.8ms  p(95)=91.62ms  p(99.9)=143.52ms
       { expected_response:true }...: avg=48.53ms min=2.24ms  med=41.82ms max=296.02ms p(90)=73.8ms  p(95)=91.62ms  p(99.9)=143.52ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 123059
     http_req_receiving.............: avg=73.97µs min=26.41µs med=62.49µs max=64.77ms  p(90)=95.5µs  p(95)=109.84µs p(99.9)=730.47µs
     http_req_sending...............: avg=22.33µs min=4.82µs  med=12.44µs max=87.59ms  p(90)=18.83µs p(95)=21.32µs  p(99.9)=710.48µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.44ms min=2.12ms  med=41.72ms max=295.34ms p(90)=73.69ms p(95)=91.47ms  p(99.9)=143.42ms
     http_reqs......................: 123059  1022.772748/s
     iteration_duration.............: avg=48.79ms min=13.4ms  med=42.03ms max=304.66ms p(90)=74.04ms p(95)=91.85ms  p(99.9)=144.12ms
     iterations.....................: 122959  1021.941624/s
     success_rate...................: 100.00% ✓ 122959      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 202545     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 81 MB   674 kB/s
     http_req_blocked...............: avg=4.44µs  min=1.06µs  med=2.76µs  max=4.08ms   p(90)=4.25µs   p(95)=4.81µs   p(99.9)=44.73µs 
     http_req_connecting............: avg=1.46µs  min=0s      med=0s      max=4.05ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=88.52ms min=3.96ms  med=87.86ms max=327.15ms p(90)=109.24ms p(95)=115.86ms p(99.9)=149.36ms
       { expected_response:true }...: avg=88.52ms min=3.96ms  med=87.86ms max=327.15ms p(90)=109.24ms p(95)=115.86ms p(99.9)=149.36ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 67615
     http_req_receiving.............: avg=77.1µs  min=26.48µs med=69.22µs max=66.77ms  p(90)=101.17µs p(95)=114.12µs p(99.9)=522.63µs
     http_req_sending...............: avg=22µs    min=4.96µs  med=13.68µs max=115.94ms p(90)=19.41µs  p(95)=21.27µs  p(99.9)=521.17µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=88.42ms min=3.86ms  med=87.77ms max=326.75ms p(90)=109.15ms p(95)=115.75ms p(99.9)=148.98ms
     http_reqs......................: 67615   560.934347/s
     iteration_duration.............: avg=88.89ms min=18.4ms  med=88.11ms max=339.22ms p(90)=109.49ms p(95)=116.1ms  p(99.9)=150.86ms
     iterations.....................: 67515   560.104747/s
     success_rate...................: 100.00% ✓ 67515      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.79fe2dd6)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 196197     ✗ 0    
     data_received..................: 5.7 GB  48 MB/s
     data_sent......................: 79 MB   653 kB/s
     http_req_blocked...............: avg=4.88µs  min=1.22µs  med=3.23µs  max=3.95ms   p(90)=4.63µs   p(95)=5.22µs   p(99.9)=42.24µs 
     http_req_connecting............: avg=1.46µs  min=0s      med=0s      max=3.9ms    p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=91.36ms min=4.28ms  med=90.63ms max=331.8ms  p(90)=113.97ms p(95)=120.92ms p(99.9)=156.87ms
       { expected_response:true }...: avg=91.36ms min=4.28ms  med=90.63ms max=331.8ms  p(90)=113.97ms p(95)=120.92ms p(99.9)=156.87ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 65499
     http_req_receiving.............: avg=83.42µs min=28.39µs med=70µs    max=157.11ms p(90)=101.26µs p(95)=113.76µs p(99.9)=551.39µs
     http_req_sending...............: avg=25.95µs min=5.31µs  med=14.78µs max=197.97ms p(90)=20.05µs  p(95)=21.98µs  p(99.9)=547.98µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=91.25ms min=4.19ms  med=90.54ms max=321.55ms p(90)=113.88ms p(95)=120.83ms p(99.9)=156.39ms
     http_reqs......................: 65499   543.322165/s
     iteration_duration.............: avg=91.75ms min=20.21ms med=90.9ms  max=340.2ms  p(90)=114.23ms p(95)=121.18ms p(99.9)=157.81ms
     iterations.....................: 65399   542.492653/s
     success_rate...................: 100.00% ✓ 65399      ✗ 0    
     vus............................: 50      min=50       max=50 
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

     checks.........................: 100.00% ✓ 133893     ✗ 0    
     data_received..................: 3.9 GB  32 MB/s
     data_sent......................: 54 MB   445 kB/s
     http_req_blocked...............: avg=5.22µs   min=1.11µs  med=2.86µs   max=3.88ms   p(90)=4.31µs   p(95)=4.88µs   p(99.9)=1.06ms  
     http_req_connecting............: avg=2.16µs   min=0s      med=0s       max=3.84ms   p(90)=0s       p(95)=0s       p(99.9)=1.04ms  
     http_req_duration..............: avg=133.94ms min=5.29ms  med=129.54ms max=359.84ms p(90)=144.39ms p(95)=160.64ms p(99.9)=328.15ms
       { expected_response:true }...: avg=133.94ms min=5.29ms  med=129.54ms max=359.84ms p(90)=144.39ms p(95)=160.64ms p(99.9)=328.15ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 44731
     http_req_receiving.............: avg=112.22µs min=29.01µs med=80.39µs  max=183.91ms p(90)=113µs    p(95)=126.88µs p(99.9)=647.73µs
     http_req_sending...............: avg=21.36µs  min=5.06µs  med=15.07µs  max=68.25ms  p(90)=20.02µs  p(95)=21.76µs  p(99.9)=390.37µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=133.81ms min=5.21ms  med=129.43ms max=359.73ms p(90)=144.25ms p(95)=160.42ms p(99.9)=328.06ms
     http_reqs......................: 44731   370.448002/s
     iteration_duration.............: avg=134.49ms min=27.7ms  med=129.8ms  max=360.09ms p(90)=144.68ms p(95)=161.02ms p(99.9)=329.32ms
     iterations.....................: 44631   369.619834/s
     success_rate...................: 100.00% ✓ 44631      ✗ 0    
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

     checks.........................: 100.00% ✓ 100095     ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   332 kB/s
     http_req_blocked...............: avg=10.57µs  min=1.31µs  med=3.28µs   max=7.64ms   p(90)=4.54µs   p(95)=5.1µs    p(99.9)=3.73ms  
     http_req_connecting............: avg=6.98µs   min=0s      med=0s       max=7.61ms   p(90)=0s       p(95)=0s       p(99.9)=3.66ms  
     http_req_duration..............: avg=179.12ms min=7.41ms  med=180.25ms max=392.01ms p(90)=191.54ms p(95)=195.91ms p(99.9)=269.13ms
       { expected_response:true }...: avg=179.12ms min=7.41ms  med=180.25ms max=392.01ms p(90)=191.54ms p(95)=195.91ms p(99.9)=269.13ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33465
     http_req_receiving.............: avg=90.66µs  min=34.46µs med=84.1µs   max=72.68ms  p(90)=113.56µs p(95)=124.54µs p(99.9)=461.63µs
     http_req_sending...............: avg=24.01µs  min=6.22µs  med=16.34µs  max=38.58ms  p(90)=20.7µs   p(95)=22.42µs  p(99.9)=1.99ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=179ms    min=7.34ms  med=180.15ms max=389.34ms p(90)=191.42ms p(95)=195.79ms p(99.9)=269.03ms
     http_reqs......................: 33465   276.688844/s
     iteration_duration.............: avg=179.93ms min=31.21ms med=180.53ms max=407.38ms p(90)=191.8ms  p(95)=196.24ms p(99.9)=270.78ms
     iterations.....................: 33365   275.862043/s
     success_rate...................: 100.00% ✓ 33365      ✗ 0    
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

