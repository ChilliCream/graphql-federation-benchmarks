## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-fed-net-11 | 16.8.2 | 5,997 | 6,016 | 5,969 | 0.3% | 330 MB | 56.4 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 5,995 | 6,012 | 5,966 | 0.3% | 83 MB | 14.1 KB |  |
| fusion-net-11 | 16.8.2 | 5,990 | 6,016 | 5,951 | 0.4% | 349 MB | 59.6 KB |  |
| nitro-router-fed | 16.8.2 | 5,990 | 5,999 | 5,986 | 0.1% | 105 MB | 17.9 KB |  |
| fusion-aot-11 | 16.8.2 | 5,975 | 6,010 | 5,947 | 0.5% | 84 MB | 14.3 KB |  |
| nitro-router | 16.8.2 | 5,958 | 6,033 | 5,942 | 0.6% | 111 MB | 19.1 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,563 | 5,589 | 5,480 | 0.8% | 2,308 MB | 424.9 KB |  |
| hive-router | v0.3.27 | 5,404 | 5,428 | 5,384 | 0.3% | 83 MB | 15.7 KB |  |
| hive-router-nightly | v0.3.27-nightly.4301bc25 | 5,259 | 5,268 | 5,251 | 0.2% | 82 MB | 16.0 KB |  |
| grafbase | 0.53.5 | 1,956 | 1,959 | 1,932 | 0.6% | 97 MB | 50.7 KB |  |
| caliban | 3.2.1 | 1,860 | 1,863 | 1,859 | 0.1% | 6,506 MB | 3,582.0 KB |  |
| cosmo | 0.382.0 | 1,542 | 1,543 | 1,541 | 0.0% | 172 MB | 114.3 KB |  |
| hive-gateway-router-runtime | 3.0.1 | 610 | 612 | 608 | 0.2% | 2,713 MB | 4,553.8 KB |  |
| apollo-router | v2.19.2 | 561 | 562 | 560 | 0.1% | 181 MB | 329.8 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.951e41e1 | 512 | 514 | 510 | 0.3% | 182 MB | 363.6 KB |  |
| hive-gateway | 3.0.1 | 312 | 313 | 309 | 0.5% | 3,292 MB | 10,805.6 KB |  |
| apollo-gateway | 2.14.5 | 278 | 278 | 276 | 0.3% | 2,077 MB | 7,651.1 KB |  |


### Details

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2160237     ✗ 0     
     data_received..................: 63 GB   525 MB/s
     data_sent......................: 866 MB  7.2 MB/s
     http_req_blocked...............: avg=2.38µs   min=782ns    med=1.9µs   max=6.74ms   p(90)=2.91µs  p(95)=3.5µs    p(99.9)=26.68µs
     http_req_connecting............: avg=127ns    min=0s       med=0s      max=3.61ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.12ms   min=639.77µs med=7.19ms  max=262.66ms p(90)=13.62ms p(95)=16.82ms  p(99.9)=29.46ms
       { expected_response:true }...: avg=8.12ms   min=639.77µs med=7.19ms  max=262.66ms p(90)=13.62ms p(95)=16.82ms  p(99.9)=29.46ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 720179
     http_req_receiving.............: avg=103.28µs min=23.9µs   med=46.82µs max=171.14ms p(90)=83.92µs p(95)=179.08µs p(99.9)=7.86ms 
     http_req_sending...............: avg=44.16µs  min=4.19µs   med=7.99µs  max=179.07ms p(90)=12.69µs p(95)=90.7µs   p(99.9)=5.64ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.98ms   min=582.57µs med=7.08ms  max=262.37ms p(90)=13.34ms p(95)=16.48ms  p(99.9)=28.85ms
     http_reqs......................: 720179  5997.074561/s
     iteration_duration.............: avg=8.32ms   min=892.3µs  med=7.37ms  max=288.24ms p(90)=13.83ms p(95)=17.04ms  p(99.9)=29.76ms
     iterations.....................: 720079  5996.241841/s
     success_rate...................: 100.00% ✓ 720079      ✗ 0     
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

     checks.........................: 100.00% ✓ 2159544     ✗ 0     
     data_received..................: 63 GB   525 MB/s
     data_sent......................: 865 MB  7.2 MB/s
     http_req_blocked...............: avg=2.5µs    min=821ns    med=1.96µs  max=6.21ms   p(90)=2.96µs  p(95)=3.51µs   p(99.9)=28.03µs
     http_req_connecting............: avg=119ns    min=0s       med=0s      max=3.45ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.12ms   min=626.63µs med=7.18ms  max=295.11ms p(90)=13.72ms p(95)=16.91ms  p(99.9)=29.8ms 
       { expected_response:true }...: avg=8.12ms   min=626.63µs med=7.18ms  max=295.11ms p(90)=13.72ms p(95)=16.91ms  p(99.9)=29.8ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 719948
     http_req_receiving.............: avg=101.79µs min=25.02µs  med=46.69µs max=212.36ms p(90)=81.99µs p(95)=178.42µs p(99.9)=7.63ms 
     http_req_sending...............: avg=45.35µs  min=4.18µs   med=8.03µs  max=261.99ms p(90)=12.76µs p(95)=91.67µs  p(99.9)=5.91ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.98ms   min=575.02µs med=7.07ms  max=294.62ms p(90)=13.44ms p(95)=16.6ms   p(99.9)=29.3ms 
     http_reqs......................: 719948  5995.212081/s
     iteration_duration.............: avg=8.32ms   min=898.79µs med=7.37ms  max=305.53ms p(90)=13.93ms p(95)=17.14ms  p(99.9)=30.09ms
     iterations.....................: 719848  5994.379353/s
     success_rate...................: 100.00% ✓ 719848      ✗ 0     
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

     checks.........................: 100.00% ✓ 2157936     ✗ 0     
     data_received..................: 63 GB   524 MB/s
     data_sent......................: 865 MB  7.2 MB/s
     http_req_blocked...............: avg=3.07µs   min=802ns    med=2.18µs max=69.21ms  p(90)=3.23µs  p(95)=3.82µs   p(99.9)=29.92µs
     http_req_connecting............: avg=441ns    min=0s       med=0s     max=68.93ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.13ms   min=599.6µs  med=7.16ms max=259.6ms  p(90)=13.92ms p(95)=17.03ms  p(99.9)=29.97ms
       { expected_response:true }...: avg=8.13ms   min=599.6µs  med=7.16ms max=259.6ms  p(90)=13.92ms p(95)=17.03ms  p(99.9)=29.97ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 719412
     http_req_receiving.............: avg=110.82µs min=25.61µs  med=47.6µs max=108.09ms p(90)=85.64µs p(95)=191.22µs p(99.9)=8.57ms 
     http_req_sending...............: avg=48.09µs  min=4.18µs   med=8.11µs max=168.76ms p(90)=13.04µs p(95)=93.22µs  p(99.9)=6.31ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.97ms   min=562.74µs med=7.05ms max=213.83ms p(90)=13.63ms p(95)=16.67ms  p(99.9)=29.3ms 
     http_reqs......................: 719412  5990.88654/s
     iteration_duration.............: avg=8.33ms   min=870.33µs med=7.35ms max=293.25ms p(90)=14.12ms p(95)=17.25ms  p(99.9)=30.35ms
     iterations.....................: 719312  5990.053793/s
     success_rate...................: 100.00% ✓ 719312      ✗ 0     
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

     checks.........................: 100.00% ✓ 2157921     ✗ 0     
     data_received..................: 63 GB   524 MB/s
     data_sent......................: 865 MB  7.2 MB/s
     http_req_blocked...............: avg=4.18µs  min=781ns    med=1.83µs  max=83.4ms   p(90)=2.81µs  p(95)=3.36µs   p(99.9)=26.02µs
     http_req_connecting............: avg=1.88µs  min=0s       med=0s      max=83.38ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.13ms  min=642.7µs  med=7.19ms  max=220.3ms  p(90)=13.6ms  p(95)=16.91ms  p(99.9)=29.52ms
       { expected_response:true }...: avg=8.13ms  min=642.7µs  med=7.19ms  max=220.3ms  p(90)=13.6ms  p(95)=16.91ms  p(99.9)=29.52ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 719407
     http_req_receiving.............: avg=95.72µs min=24.71µs  med=46.09µs max=95.53ms  p(90)=81.37µs p(95)=175.99µs p(99.9)=6.9ms  
     http_req_sending...............: avg=44.25µs min=4.04µs   med=7.86µs  max=80.75ms  p(90)=12.61µs p(95)=90.92µs  p(99.9)=5.62ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.99ms  min=588.93µs med=7.09ms  max=163.88ms p(90)=13.35ms p(95)=16.59ms  p(99.9)=28.98ms
     http_reqs......................: 719407  5990.63259/s
     iteration_duration.............: avg=8.33ms  min=906.42µs med=7.37ms  max=288.57ms p(90)=13.81ms p(95)=17.13ms  p(99.9)=29.78ms
     iterations.....................: 719307  5989.799872/s
     success_rate...................: 100.00% ✓ 719307      ✗ 0     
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

     checks.........................: 100.00% ✓ 2152383     ✗ 0     
     data_received..................: 63 GB   523 MB/s
     data_sent......................: 863 MB  7.2 MB/s
     http_req_blocked...............: avg=2.79µs   min=902ns    med=2.21µs  max=15.86ms  p(90)=3.27µs  p(95)=3.86µs   p(99.9)=31.29µs
     http_req_connecting............: avg=128ns    min=0s       med=0s      max=3.75ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.15ms   min=641.08µs med=7.17ms  max=279.42ms p(90)=13.85ms p(95)=17.09ms  p(99.9)=30.13ms
       { expected_response:true }...: avg=8.15ms   min=641.08µs med=7.17ms  max=279.42ms p(90)=13.85ms p(95)=17.09ms  p(99.9)=30.13ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 717561
     http_req_receiving.............: avg=106.34µs min=23.66µs  med=46.49µs max=129.6ms  p(90)=84.86µs p(95)=184.68µs p(99.9)=8.07ms 
     http_req_sending...............: avg=46µs     min=4.05µs   med=8.15µs  max=127.37ms p(90)=13.15µs p(95)=93.87µs  p(99.9)=5.79ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8ms      min=574.4µs  med=7.06ms  max=278.95ms p(90)=13.58ms p(95)=16.74ms  p(99.9)=29.47ms
     http_reqs......................: 717561  5975.342407/s
     iteration_duration.............: avg=8.35ms   min=906.07µs med=7.36ms  max=288.54ms p(90)=14.07ms p(95)=17.32ms  p(99.9)=30.44ms
     iterations.....................: 717461  5974.509677/s
     success_rate...................: 100.00% ✓ 717461      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2146284     ✗ 0     
     data_received..................: 63 GB   521 MB/s
     data_sent......................: 860 MB  7.2 MB/s
     http_req_blocked...............: avg=2.97µs   min=852ns    med=2.21µs  max=8.86ms   p(90)=3.3µs   p(95)=3.89µs   p(99.9)=32.48µs
     http_req_connecting............: avg=303ns    min=0s       med=0s      max=8.46ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.17ms   min=630.74µs med=7.19ms  max=257.58ms p(90)=13.86ms p(95)=17.17ms  p(99.9)=30.49ms
       { expected_response:true }...: avg=8.17ms   min=630.74µs med=7.19ms  max=257.58ms p(90)=13.86ms p(95)=17.17ms  p(99.9)=30.49ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 715528
     http_req_receiving.............: avg=100.96µs min=23.82µs  med=46.29µs max=165.59ms p(90)=84.18µs p(95)=183.22µs p(99.9)=7.12ms 
     http_req_sending...............: avg=44.53µs  min=4.11µs   med=8.04µs  max=35.51ms  p(90)=13.15µs p(95)=94.69µs  p(99.9)=5.73ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.03ms   min=592.55µs med=7.08ms  max=256.95ms p(90)=13.59ms p(95)=16.84ms  p(99.9)=30.04ms
     http_reqs......................: 715528  5958.306689/s
     iteration_duration.............: avg=8.37ms   min=915.24µs med=7.38ms  max=345.72ms p(90)=14.07ms p(95)=17.4ms   p(99.9)=30.83ms
     iterations.....................: 715428  5957.473975/s
     success_rate...................: 100.00% ✓ 715428      ✗ 0     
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

     checks.........................: 100.00% ✓ 2004123     ✗ 0     
     data_received..................: 58 GB   486 MB/s
     data_sent......................: 803 MB  6.7 MB/s
     http_req_blocked...............: avg=2.55µs   min=821ns    med=2.03µs  max=6.28ms   p(90)=3.22µs  p(95)=3.87µs   p(99.9)=28.85µs
     http_req_connecting............: avg=108ns    min=0s       med=0s      max=3.1ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.77ms   min=656.5µs  med=7.69ms  max=266.89ms p(90)=14.54ms p(95)=18.09ms  p(99.9)=31.08ms
       { expected_response:true }...: avg=8.77ms   min=656.5µs  med=7.69ms  max=266.89ms p(90)=14.54ms p(95)=18.09ms  p(99.9)=31.08ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 668141
     http_req_receiving.............: avg=105.61µs min=24.2µs   med=46.72µs max=170.95ms p(90)=87.98µs p(95)=196.75µs p(99.9)=7.51ms 
     http_req_sending...............: avg=43.72µs  min=4.54µs   med=8.46µs  max=153.73ms p(90)=14.14µs p(95)=101.9µs  p(99.9)=5.26ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.62ms   min=607.45µs med=7.57ms  max=266.61ms p(90)=14.27ms p(95)=17.79ms  p(99.9)=30.5ms 
     http_reqs......................: 668141  5563.605403/s
     iteration_duration.............: avg=8.97ms   min=1.07ms   med=7.88ms  max=279.38ms p(90)=14.76ms p(95)=18.32ms  p(99.9)=31.37ms
     iterations.....................: 668041  5562.772704/s
     success_rate...................: 100.00% ✓ 668041      ✗ 0     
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

     checks.........................: 100.00% ✓ 1946931     ✗ 0     
     data_received..................: 57 GB   473 MB/s
     data_sent......................: 780 MB  6.5 MB/s
     http_req_blocked...............: avg=3.11µs  min=861ns    med=2.47µs  max=7.99ms   p(90)=3.75µs  p(95)=4.44µs   p(99.9)=33.44µs
     http_req_connecting............: avg=146ns   min=0s       med=0s      max=3.98ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.03ms  min=747.17µs med=8.04ms  max=275.37ms p(90)=14.24ms p(95)=17.89ms  p(99.9)=29.74ms
       { expected_response:true }...: avg=9.03ms  min=747.17µs med=8.04ms  max=275.37ms p(90)=14.24ms p(95)=17.89ms  p(99.9)=29.74ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 649077
     http_req_receiving.............: avg=97.78µs min=24.34µs  med=47.77µs max=95ms     p(90)=90.37µs p(95)=196.37µs p(99.9)=6.63ms 
     http_req_sending...............: avg=45.43µs min=4.6µs    med=9.02µs  max=104.1ms  p(90)=15.21µs p(95)=105.74µs p(99.9)=5.32ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.88ms  min=693.14µs med=7.94ms  max=275.14ms p(90)=13.95ms p(95)=17.57ms  p(99.9)=29.12ms
     http_reqs......................: 649077  5404.419645/s
     iteration_duration.............: avg=9.23ms  min=1.16ms   med=8.23ms  max=299.48ms p(90)=14.46ms p(95)=18.12ms  p(99.9)=30.08ms
     iterations.....................: 648977  5403.587013/s
     success_rate...................: 100.00% ✓ 648977      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.27-nightly.4301bc25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1894803     ✗ 0     
     data_received..................: 55 GB   460 MB/s
     data_sent......................: 759 MB  6.3 MB/s
     http_req_blocked...............: avg=3.21µs  min=892ns    med=2.45µs  max=8.69ms   p(90)=3.79µs  p(95)=4.48µs   p(99.9)=32.77µs
     http_req_connecting............: avg=286ns   min=0s       med=0s      max=6.67ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.28ms  min=761.08µs med=8.4ms   max=281.97ms p(90)=14.29ms p(95)=17.98ms  p(99.9)=29.65ms
       { expected_response:true }...: avg=9.28ms  min=761.08µs med=8.4ms   max=281.97ms p(90)=14.29ms p(95)=17.98ms  p(99.9)=29.65ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 631701
     http_req_receiving.............: avg=97.73µs min=24.42µs  med=48.79µs max=156.74ms p(90)=91.12µs p(95)=197.78µs p(99.9)=6.38ms 
     http_req_sending...............: avg=45.64µs min=4.5µs    med=8.72µs  max=167.22ms p(90)=14.65µs p(95)=106.06µs p(99.9)=5.27ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.14ms  min=716.84µs med=8.31ms  max=267.93ms p(90)=14ms    p(95)=17.67ms  p(99.9)=29.15ms
     http_reqs......................: 631701  5259.768658/s
     iteration_duration.............: avg=9.48ms  min=1.2ms    med=8.59ms  max=291.59ms p(90)=14.52ms p(95)=18.21ms  p(99.9)=29.95ms
     iterations.....................: 631601  5258.936022/s
     success_rate...................: 100.00% ✓ 631601      ✗ 0     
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

     checks.........................: 100.00% ✓ 705294      ✗ 0     
     data_received..................: 21 GB   171 MB/s
     data_sent......................: 283 MB  2.4 MB/s
     http_req_blocked...............: avg=3.82µs  min=902ns   med=2.38µs  max=8.92ms   p(90)=4.17µs   p(95)=5.1µs    p(99.9)=34.15µs
     http_req_connecting............: avg=1.01µs  min=0s      med=0s      max=8.57ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=25.28ms min=1.64ms  med=25.06ms max=285.8ms  p(90)=29.93ms  p(95)=31.47ms  p(99.9)=39.84ms
       { expected_response:true }...: avg=25.28ms min=1.64ms  med=25.06ms max=285.8ms  p(90)=29.93ms  p(95)=31.47ms  p(99.9)=39.84ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 235198
     http_req_receiving.............: avg=78.11µs min=27.42µs med=61.1µs  max=106.17ms p(90)=108.35µs p(95)=137.02µs p(99.9)=1ms    
     http_req_sending...............: avg=29.09µs min=4.56µs  med=11.1µs  max=139.77ms p(90)=20.27µs  p(95)=28.25µs  p(99.9)=1.08ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=25.18ms min=1.53ms  med=24.96ms max=284.06ms p(90)=29.82ms  p(95)=31.36ms  p(99.9)=39.68ms
     http_reqs......................: 235198  1956.338109/s
     iteration_duration.............: avg=25.51ms min=7.24ms  med=25.27ms max=301.67ms p(90)=30.14ms  p(95)=31.68ms  p(99.9)=40.08ms
     iterations.....................: 235098  1955.506326/s
     success_rate...................: 100.00% ✓ 235098      ✗ 0     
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

     checks.........................: 100.00% ✓ 670749      ✗ 0     
     data_received..................: 20 GB   163 MB/s
     data_sent......................: 269 MB  2.2 MB/s
     http_req_blocked...............: avg=3.26µs  min=902ns   med=2.49µs  max=4.16ms   p(90)=4.25µs  p(95)=5.04µs   p(99.9)=29.09µs 
     http_req_connecting............: avg=428ns   min=0s      med=0s      max=4.12ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=26.6ms  min=1.63ms  med=25.9ms  max=290.72ms p(90)=37.26ms p(95)=40.96ms  p(99.9)=59.72ms 
       { expected_response:true }...: avg=26.6ms  min=1.63ms  med=25.9ms  max=290.72ms p(90)=37.26ms p(95)=40.96ms  p(99.9)=59.72ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 223683
     http_req_receiving.............: avg=70.93µs min=26.26µs med=56.09µs max=103.31ms p(90)=94.3µs  p(95)=113.21µs p(99.9)=1.04ms  
     http_req_sending...............: avg=26µs    min=4.82µs  med=11.04µs max=233.37ms p(90)=18.02µs p(95)=22.9µs   p(99.9)=851.64µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=26.5ms  min=1.57ms  med=25.81ms max=290.12ms p(90)=37.16ms p(95)=40.85ms  p(99.9)=59.45ms 
     http_reqs......................: 223683  1860.554729/s
     iteration_duration.............: avg=26.82ms min=4.79ms  med=26.11ms max=310.66ms p(90)=37.46ms p(95)=41.16ms  p(99.9)=59.93ms 
     iterations.....................: 223583  1859.722947/s
     success_rate...................: 100.00% ✓ 223583      ✗ 0     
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

     checks.........................: 100.00% ✓ 555969      ✗ 0     
     data_received..................: 16 GB   135 MB/s
     data_sent......................: 223 MB  1.9 MB/s
     http_req_blocked...............: avg=2.84µs  min=902ns   med=2.04µs  max=4.07ms   p(90)=3.45µs  p(95)=4.15µs   p(99.9)=26.57µs 
     http_req_connecting............: avg=486ns   min=0s      med=0s      max=4.04ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.15ms min=1.84ms  med=31.25ms max=274.59ms p(90)=47.07ms p(95)=52.14ms  p(99.9)=76.56ms 
       { expected_response:true }...: avg=32.15ms min=1.84ms  med=31.25ms max=274.59ms p(90)=47.07ms p(95)=52.14ms  p(99.9)=76.56ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 185423
     http_req_receiving.............: avg=67.7µs  min=25.78µs med=56.74µs max=153.66ms p(90)=91.91µs p(95)=106.54µs p(99.9)=680.6µs 
     http_req_sending...............: avg=21.7µs  min=4.69µs  med=9.67µs  max=134.13ms p(90)=15.49µs p(95)=19.24µs  p(99.9)=764.48µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.06ms min=1.75ms  med=31.16ms max=274.48ms p(90)=46.99ms p(95)=52.05ms  p(99.9)=76.37ms 
     http_reqs......................: 185423  1542.20454/s
     iteration_duration.............: avg=32.37ms min=3.96ms  med=31.44ms max=292.22ms p(90)=47.26ms p(95)=52.34ms  p(99.9)=77.36ms 
     iterations.....................: 185323  1541.372818/s
     success_rate...................: 100.00% ✓ 185323      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway-router-runtime (HotChocolate subgraphs) (3.0.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 220548     ✗ 0    
     data_received..................: 6.4 GB  54 MB/s
     data_sent......................: 88 MB   734 kB/s
     http_req_blocked...............: avg=4.47µs  min=1.15µs  med=2.83µs  max=3.76ms   p(90)=4.29µs   p(95)=4.89µs   p(99.9)=42.44µs 
     http_req_connecting............: avg=1.34µs  min=0s      med=0s      max=3.72ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=81.3ms  min=3.28ms  med=77.3ms  max=313.04ms p(90)=99.73ms  p(95)=114.54ms p(99.9)=246.58ms
       { expected_response:true }...: avg=81.3ms  min=3.28ms  med=77.3ms  max=313.04ms p(90)=99.73ms  p(95)=114.54ms p(99.9)=246.58ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 73616
     http_req_receiving.............: avg=81.27µs min=29.33µs med=68.44µs max=193.01ms p(90)=101.17µs p(95)=113.65µs p(99.9)=646.41µs
     http_req_sending...............: avg=22.18µs min=5.02µs  med=12.54µs max=117.42ms p(90)=18.39µs  p(95)=20.43µs  p(99.9)=575.29µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=81.19ms min=3.19ms  med=77.2ms  max=310.93ms p(90)=99.61ms  p(95)=114.41ms p(99.9)=246.39ms
     http_reqs......................: 73616   610.88548/s
     iteration_duration.............: avg=81.63ms min=18.56ms med=77.54ms max=324.45ms p(90)=99.98ms  p(95)=114.82ms p(99.9)=247.8ms 
     iterations.....................: 73516   610.055653/s
     success_rate...................: 100.00% ✓ 73516      ✗ 0    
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

     checks.........................: 100.00% ✓ 202710     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 81 MB   674 kB/s
     http_req_blocked...............: avg=4.79µs  min=1.16µs  med=3.18µs  max=3.64ms   p(90)=4.66µs   p(95)=5.26µs   p(99.9)=45.84µs 
     http_req_connecting............: avg=1.37µs  min=0s      med=0s      max=3.6ms    p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=88.42ms min=4.06ms  med=87.83ms max=323.24ms p(90)=108.83ms p(95)=115.32ms p(99.9)=147.71ms
       { expected_response:true }...: avg=88.42ms min=4.06ms  med=87.83ms max=323.24ms p(90)=108.83ms p(95)=115.32ms p(99.9)=147.71ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 67670
     http_req_receiving.............: avg=85.27µs min=27.52µs med=73.86µs max=134.45ms p(90)=106.78µs p(95)=119.97µs p(99.9)=540.27µs
     http_req_sending...............: avg=20.42µs min=5.45µs  med=14.56µs max=47.57ms  p(90)=19.98µs  p(95)=21.97µs  p(99.9)=586.86µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=88.32ms min=3.95ms  med=87.74ms max=322.82ms p(90)=108.73ms p(95)=115.22ms p(99.9)=147.17ms
     http_reqs......................: 67670   561.440056/s
     iteration_duration.............: avg=88.8ms  min=21.51ms med=88.1ms  max=336.9ms  p(90)=109.09ms p(95)=115.57ms p(99.9)=149.83ms
     iterations.....................: 67570   560.610382/s
     success_rate...................: 100.00% ✓ 67570      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.951e41e1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 184992     ✗ 0    
     data_received..................: 5.4 GB  45 MB/s
     data_sent......................: 74 MB   615 kB/s
     http_req_blocked...............: avg=4.82µs  min=1.18µs  med=3.06µs  max=3.61ms   p(90)=4.37µs   p(95)=4.93µs   p(99.9)=45.24µs 
     http_req_connecting............: avg=1.54µs  min=0s      med=0s      max=3.52ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=96.93ms min=4.3ms   med=96.21ms max=320.98ms p(90)=121.1ms  p(95)=128.91ms p(99.9)=166.55ms
       { expected_response:true }...: avg=96.93ms min=4.3ms   med=96.21ms max=320.98ms p(90)=121.1ms  p(95)=128.91ms p(99.9)=166.55ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61764
     http_req_receiving.............: avg=79.62µs min=29.8µs  med=71.75µs max=102.31ms p(90)=102.39µs p(95)=114.56µs p(99.9)=506.89µs
     http_req_sending...............: avg=20.03µs min=5.33µs  med=14.45µs max=36.76ms  p(90)=19.57µs  p(95)=21.32µs  p(99.9)=566.39µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=96.83ms min=4.13ms  med=96.11ms max=320.77ms p(90)=121ms    p(95)=128.8ms  p(99.9)=166.18ms
     http_reqs......................: 61764   512.290066/s
     iteration_duration.............: avg=97.32ms min=18.13ms med=96.47ms max=330.97ms p(90)=121.35ms p(95)=129.16ms p(99.9)=168.08ms
     iterations.....................: 61664   511.460634/s
     success_rate...................: 100.00% ✓ 61664      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway (HotChocolate subgraphs) (3.0.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 113190     ✗ 0    
     data_received..................: 3.3 GB  27 MB/s
     data_sent......................: 45 MB   376 kB/s
     http_req_blocked...............: avg=8.49µs   min=1.12µs  med=3.01µs   max=9.29ms   p(90)=4.34µs   p(95)=4.88µs   p(99.9)=2.07ms  
     http_req_connecting............: avg=4.96µs   min=0s      med=0s       max=9.27ms   p(90)=0s       p(95)=0s       p(99.9)=1.8ms   
     http_req_duration..............: avg=158.5ms  min=5.02ms  med=140.73ms max=719.5ms  p(90)=182.11ms p(95)=203.67ms p(99.9)=667ms   
       { expected_response:true }...: avg=158.5ms  min=5.02ms  med=140.73ms max=719.5ms  p(90)=182.11ms p(95)=203.67ms p(99.9)=667ms   
     http_req_failed................: 0.00%   ✓ 0          ✗ 37830
     http_req_receiving.............: avg=83.64µs  min=31.31µs med=80.87µs  max=16.1ms   p(90)=109.24µs p(95)=120.44µs p(99.9)=458.74µs
     http_req_sending...............: avg=19.61µs  min=5.31µs  med=15.66µs  max=27.27ms  p(90)=19.68µs  p(95)=21.25µs  p(99.9)=592.48µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=158.4ms  min=4.93ms  med=140.62ms max=719.36ms p(90)=182.01ms p(95)=203.55ms p(99.9)=666.88ms
     http_reqs......................: 37830   312.716592/s
     iteration_duration.............: avg=159.15ms min=67.56ms med=141.03ms max=719.68ms p(90)=182.43ms p(95)=204.06ms p(99.9)=667.25ms
     iterations.....................: 37730   311.889956/s
     success_rate...................: 100.00% ✓ 37730      ✗ 0    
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

     checks.........................: 100.00% ✓ 100590     ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   334 kB/s
     http_req_blocked...............: avg=9.46µs   min=1.38µs  med=3.3µs    max=8.18ms   p(90)=4.61µs   p(95)=5.19µs   p(99.9)=2.95ms  
     http_req_connecting............: avg=5.83µs   min=0s      med=0s       max=7.82ms   p(90)=0s       p(95)=0s       p(99.9)=2.88ms  
     http_req_duration..............: avg=178.24ms min=7.27ms  med=177.03ms max=374.38ms p(90)=191.55ms p(95)=195.28ms p(99.9)=265.81ms
       { expected_response:true }...: avg=178.24ms min=7.27ms  med=177.03ms max=374.38ms p(90)=191.55ms p(95)=195.28ms p(99.9)=265.81ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33630
     http_req_receiving.............: avg=92.97µs  min=34.26µs med=86µs     max=89.24ms  p(90)=114.58µs p(95)=125.29µs p(99.9)=411.09µs
     http_req_sending...............: avg=26.32µs  min=5.99µs  med=16.42µs  max=83.11ms  p(90)=20.58µs  p(95)=22.3µs   p(99.9)=2.12ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=178.12ms min=7.13ms  med=176.92ms max=373.21ms p(90)=191.45ms p(95)=195.17ms p(99.9)=265.4ms 
     http_reqs......................: 33630   278.095732/s
     iteration_duration.............: avg=179.04ms min=49.66ms med=177.33ms max=389.34ms p(90)=191.83ms p(95)=195.6ms  p(99.9)=268.07ms
     iterations.....................: 33530   277.268804/s
     success_rate...................: 100.00% ✓ 33530      ✗ 0    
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

