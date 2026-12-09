## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.1 | 6,123 | 6,138 | 6,118 | 0.1% | 343 MB | 57.3 KB |  |
| nitro-router | 16.8.0-rc.1 | 6,105 | 6,131 | 6,072 | 0.4% | 115 MB | 19.3 KB |  |
| fusion-aot-11 | 16.8.1 | 6,076 | 6,096 | 6,071 | 0.2% | 82 MB | 13.8 KB |  |
| fusion-fed-aot-11 | 16.8.1 | 6,012 | 6,039 | 5,977 | 0.4% | 83 MB | 14.2 KB |  |
| fusion-fed-net-11 | 16.8.1 | 5,964 | 6,038 | 5,957 | 0.6% | 344 MB | 59.1 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 5,957 | 5,991 | 5,944 | 0.4% | 116 MB | 19.9 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,398 | 5,413 | 5,357 | 0.5% | 2,303 MB | 436.8 KB |  |
| hive-router | v0.3.26 | 5,345 | 5,393 | 5,337 | 0.4% | 88 MB | 16.9 KB |  |
| hive-router-nightly | v0.3.26-nightly.839faefe | 5,244 | 5,278 | 5,231 | 0.3% | 87 MB | 16.9 KB |  |
| grafbase | 0.53.5 | 2,057 | 2,061 | 2,053 | 0.2% | 100 MB | 49.6 KB |  |
| caliban | 3.2.1 | 1,708 | 1,713 | 1,705 | 0.2% | 5,301 MB | 3,177.9 KB |  |
| cosmo | 0.382.0 | 1,542 | 1,544 | 1,540 | 0.1% | 178 MB | 118.0 KB |  |
| hive-gateway-router-runtime | 3.0.1 | 617 | 621 | 615 | 0.4% | 2,720 MB | 4,514.7 KB |  |
| apollo-router | v2.19.2 | 513 | 513 | 511 | 0.2% | 184 MB | 366.6 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.9b2d82f2 | 507 | 507 | 507 | 0.0% | 182 MB | 367.6 KB |  |
| hive-gateway | 3.0.1 | 312 | 312 | 309 | 0.4% | 3,348 MB | 10,988.1 KB |  |
| apollo-gateway | 2.14.5 | 274 | 275 | 273 | 0.3% | 2,111 MB | 7,888.7 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2205774     ✗ 0     
     data_received..................: 64 GB   536 MB/s
     data_sent......................: 884 MB  7.4 MB/s
     http_req_blocked...............: avg=3.37µs   min=781ns    med=1.86µs  max=159.41ms p(90)=2.83µs  p(95)=3.38µs   p(99.9)=26.93µs
     http_req_connecting............: avg=1.05µs   min=0s       med=0s      max=159.38ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=7.95ms   min=600.43µs med=7.02ms  max=243.99ms p(90)=13.5ms  p(95)=16.62ms  p(99.9)=29.1ms 
       { expected_response:true }...: avg=7.95ms   min=600.43µs med=7.02ms  max=243.99ms p(90)=13.5ms  p(95)=16.62ms  p(99.9)=29.1ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 735358
     http_req_receiving.............: avg=102.67µs min=23.6µs   med=46.21µs max=75.05ms  p(90)=82.8µs  p(95)=175.37µs p(99.9)=8.06ms 
     http_req_sending...............: avg=46.32µs  min=3.99µs   med=7.95µs  max=89.39ms  p(90)=12.58µs p(95)=89.57µs  p(99.9)=6.08ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.8ms    min=551.45µs med=6.91ms  max=241.8ms  p(90)=13.24ms p(95)=16.29ms  p(99.9)=28.51ms
     http_reqs......................: 735358  6123.720228/s
     iteration_duration.............: avg=8.15ms   min=831.21µs med=7.2ms   max=274.28ms p(90)=13.71ms p(95)=16.84ms  p(99.9)=29.45ms
     iterations.....................: 735258  6122.887474/s
     success_rate...................: 100.00% ✓ 735258      ✗ 0     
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

     checks.........................: 100.00% ✓ 2199147     ✗ 0     
     data_received..................: 64 GB   534 MB/s
     data_sent......................: 881 MB  7.3 MB/s
     http_req_blocked...............: avg=2.43µs   min=772ns    med=1.89µs  max=12.06ms  p(90)=2.84µs  p(95)=3.38µs   p(99.9)=26.68µs
     http_req_connecting............: avg=164ns    min=0s       med=0s      max=3.96ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=7.98ms   min=622.94µs med=7.04ms  max=271.64ms p(90)=13.53ms p(95)=16.63ms  p(99.9)=29.34ms
       { expected_response:true }...: avg=7.98ms   min=622.94µs med=7.04ms  max=271.64ms p(90)=13.53ms p(95)=16.63ms  p(99.9)=29.34ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 733149
     http_req_receiving.............: avg=101.29µs min=25.02µs  med=45.86µs max=171.53ms p(90)=81.13µs p(95)=172.76µs p(99.9)=7.75ms 
     http_req_sending...............: avg=43.79µs  min=4.04µs   med=7.85µs  max=154.81ms p(90)=12.41µs p(95)=88.53µs  p(99.9)=5.69ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.83ms   min=582.68µs med=6.93ms  max=258.58ms p(90)=13.26ms p(95)=16.31ms  p(99.9)=28.7ms 
     http_reqs......................: 733149  6105.145515/s
     iteration_duration.............: avg=8.17ms   min=897.95µs med=7.23ms  max=282.41ms p(90)=13.73ms p(95)=16.85ms  p(99.9)=29.61ms
     iterations.....................: 733049  6104.312785/s
     success_rate...................: 100.00% ✓ 733049      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2188782     ✗ 0     
     data_received..................: 64 GB   532 MB/s
     data_sent......................: 877 MB  7.3 MB/s
     http_req_blocked...............: avg=2.37µs  min=781ns    med=1.86µs  max=12.03ms  p(90)=2.81µs  p(95)=3.34µs  p(99.9)=25.63µs
     http_req_connecting............: avg=122ns   min=0s       med=0s      max=3.72ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=8.01ms  min=620.95µs med=7.08ms  max=290.04ms p(90)=13.56ms p(95)=16.74ms p(99.9)=29.38ms
       { expected_response:true }...: avg=8.01ms  min=620.95µs med=7.08ms  max=290.04ms p(90)=13.56ms p(95)=16.74ms p(99.9)=29.38ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 729694
     http_req_receiving.............: avg=99.94µs min=24.21µs  med=45.07µs max=94.45ms  p(90)=80.71µs p(95)=176.3µs p(99.9)=7.66ms 
     http_req_sending...............: avg=45.27µs min=4.27µs   med=7.96µs  max=258ms    p(90)=12.59µs p(95)=90.67µs p(99.9)=5.95ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=7.87ms  min=564.12µs med=6.97ms  max=265.58ms p(90)=13.3ms  p(95)=16.41ms p(99.9)=28.65ms
     http_reqs......................: 729694  6076.360358/s
     iteration_duration.............: avg=8.21ms  min=863.1µs  med=7.26ms  max=314.12ms p(90)=13.77ms p(95)=16.96ms p(99.9)=29.68ms
     iterations.....................: 729594  6075.527631/s
     success_rate...................: 100.00% ✓ 729594      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2165721     ✗ 0     
     data_received..................: 63 GB   526 MB/s
     data_sent......................: 868 MB  7.2 MB/s
     http_req_blocked...............: avg=3.52µs   min=802ns    med=1.89µs  max=109.41ms p(90)=2.85µs  p(95)=3.4µs   p(99.9)=26.3µs 
     http_req_connecting............: avg=1.09µs   min=0s       med=0s      max=109.29ms p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=8.1ms    min=625.47µs med=7.17ms  max=247.66ms p(90)=13.64ms p(95)=16.81ms p(99.9)=29.42ms
       { expected_response:true }...: avg=8.1ms    min=625.47µs med=7.17ms  max=247.66ms p(90)=13.64ms p(95)=16.81ms p(99.9)=29.42ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 722007
     http_req_receiving.............: avg=103.25µs min=25.82µs  med=46.82µs max=103.97ms p(90)=82.98µs p(95)=180µs   p(99.9)=8.03ms 
     http_req_sending...............: avg=47.17µs  min=4.31µs   med=8.14µs  max=135.6ms  p(90)=12.87µs p(95)=90.85µs p(99.9)=5.92ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=7.95ms   min=571.73µs med=7.06ms  max=183.89ms p(90)=13.38ms p(95)=16.48ms p(99.9)=28.68ms
     http_reqs......................: 722007  6012.279311/s
     iteration_duration.............: avg=8.3ms    min=934.43µs med=7.36ms  max=280.99ms p(90)=13.86ms p(95)=17.03ms p(99.9)=29.75ms
     iterations.....................: 721907  6011.446593/s
     success_rate...................: 100.00% ✓ 721907      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2148639     ✗ 0     
     data_received..................: 63 GB   522 MB/s
     data_sent......................: 861 MB  7.2 MB/s
     http_req_blocked...............: avg=2.93µs   min=871ns    med=2.3µs   max=12.83ms  p(90)=3.37µs  p(95)=3.97µs   p(99.9)=33.43µs
     http_req_connecting............: avg=122ns    min=0s       med=0s      max=3.42ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.16ms   min=631.01µs med=7.21ms  max=285.76ms p(90)=13.99ms p(95)=17.01ms  p(99.9)=29.6ms 
       { expected_response:true }...: avg=8.16ms   min=631.01µs med=7.21ms  max=285.76ms p(90)=13.99ms p(95)=17.01ms  p(99.9)=29.6ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 716313
     http_req_receiving.............: avg=117.97µs min=23.68µs  med=46.87µs max=258.85ms p(90)=87.39µs p(95)=187.45µs p(99.9)=8.86ms 
     http_req_sending...............: avg=48.02µs  min=4.42µs   med=8.45µs  max=175.84ms p(90)=13.48µs p(95)=94.68µs  p(99.9)=6.48ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8ms      min=574.86µs med=7.1ms   max=218.16ms p(90)=13.7ms  p(95)=16.65ms  p(99.9)=28.58ms
     http_reqs......................: 716313  5964.674762/s
     iteration_duration.............: avg=8.36ms   min=871.28µs med=7.4ms   max=295.82ms p(90)=14.21ms p(95)=17.24ms  p(99.9)=30ms   
     iterations.....................: 716213  5963.842071/s
     success_rate...................: 100.00% ✓ 716213      ✗ 0     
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

     checks.........................: 100.00% ✓ 2146134     ✗ 0     
     data_received..................: 63 GB   521 MB/s
     data_sent......................: 860 MB  7.2 MB/s
     http_req_blocked...............: avg=2.72µs   min=771ns    med=1.98µs  max=16.48ms  p(90)=3.03µs  p(95)=3.61µs   p(99.9)=26.92µs
     http_req_connecting............: avg=354ns    min=0s       med=0s      max=16.45ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.18ms   min=622.31µs med=7.24ms  max=233.2ms  p(90)=13.7ms  p(95)=17.02ms  p(99.9)=29.72ms
       { expected_response:true }...: avg=8.18ms   min=622.31µs med=7.24ms  max=233.2ms  p(90)=13.7ms  p(95)=17.02ms  p(99.9)=29.72ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 715478
     http_req_receiving.............: avg=101.31µs min=22.82µs  med=46.76µs max=92.09ms  p(90)=83.45µs p(95)=184.09µs p(99.9)=7.47ms 
     http_req_sending...............: avg=43.02µs  min=3.99µs   med=8.06µs  max=96.69ms  p(90)=12.98µs p(95)=90.66µs  p(99.9)=5.35ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.03ms   min=581.84µs med=7.13ms  max=211.42ms p(90)=13.44ms p(95)=16.71ms  p(99.9)=29.16ms
     http_reqs......................: 715478  5957.68936/s
     iteration_duration.............: avg=8.37ms   min=941.81µs med=7.42ms  max=284.43ms p(90)=13.9ms  p(95)=17.24ms  p(99.9)=30.04ms
     iterations.....................: 715378  5956.856674/s
     success_rate...................: 100.00% ✓ 715378      ✗ 0     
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

     checks.........................: 100.00% ✓ 1944729     ✗ 0     
     data_received..................: 57 GB   472 MB/s
     data_sent......................: 779 MB  6.5 MB/s
     http_req_blocked...............: avg=2.43µs   min=741ns    med=1.87µs  max=6.42ms   p(90)=3µs     p(95)=3.6µs    p(99.9)=28.53µs
     http_req_connecting............: avg=136ns    min=0s       med=0s      max=3.75ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.05ms   min=692.46µs med=8.04ms  max=244.51ms p(90)=14.77ms p(95)=18.08ms  p(99.9)=30.67ms
       { expected_response:true }...: avg=9.05ms   min=692.46µs med=8.04ms  max=244.51ms p(90)=14.77ms p(95)=18.08ms  p(99.9)=30.67ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 648343
     http_req_receiving.............: avg=104.06µs min=24.88µs  med=46.21µs max=178.89ms p(90)=87.21µs p(95)=202.33µs p(99.9)=6.97ms 
     http_req_sending...............: avg=42.87µs  min=4.18µs   med=8.08µs  max=197.5ms  p(90)=13.83µs p(95)=102.32µs p(99.9)=5.16ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.9ms    min=643.66µs med=7.9ms   max=241.57ms p(90)=14.51ms p(95)=17.8ms   p(99.9)=30.21ms
     http_reqs......................: 648343  5398.362221/s
     iteration_duration.............: avg=9.24ms   min=1.12ms   med=8.23ms  max=313.05ms p(90)=14.98ms p(95)=18.3ms   p(99.9)=30.95ms
     iterations.....................: 648243  5397.529581/s
     success_rate...................: 100.00% ✓ 648243      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router (HotChocolate subgraphs) (v0.3.26)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1925868     ✗ 0     
     data_received..................: 56 GB   468 MB/s
     data_sent......................: 772 MB  6.4 MB/s
     http_req_blocked...............: avg=3.04µs  min=821ns    med=2.43µs  max=9.17ms   p(90)=3.71µs  p(95)=4.4µs    p(99.9)=32.86µs
     http_req_connecting............: avg=147ns   min=0s       med=0s      max=3.94ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.13ms  min=777.15µs med=8.13ms  max=265.25ms p(90)=14.31ms p(95)=18.04ms  p(99.9)=30.3ms 
       { expected_response:true }...: avg=9.13ms  min=777.15µs med=8.13ms  max=265.25ms p(90)=14.31ms p(95)=18.04ms  p(99.9)=30.3ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 642056
     http_req_receiving.............: avg=98.67µs min=24.29µs  med=48.46µs max=227.29ms p(90)=92.15µs p(95)=198.32µs p(99.9)=6.5ms  
     http_req_sending...............: avg=46.03µs min=4.5µs    med=8.95µs  max=131.71ms p(90)=15.19µs p(95)=107.13µs p(99.9)=5.47ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.98ms  min=693.92µs med=8.03ms  max=261.62ms p(90)=14.03ms p(95)=17.72ms  p(99.9)=29.69ms
     http_reqs......................: 642056  5345.699492/s
     iteration_duration.............: avg=9.33ms  min=1.18ms   med=8.32ms  max=286.99ms p(90)=14.54ms p(95)=18.27ms  p(99.9)=30.6ms 
     iterations.....................: 641956  5344.866902/s
     success_rate...................: 100.00% ✓ 641956      ✗ 0     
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

     checks.........................: 100.00% ✓ 1889394     ✗ 0     
     data_received..................: 55 GB   459 MB/s
     data_sent......................: 757 MB  6.3 MB/s
     http_req_blocked...............: avg=2.58µs  min=791ns    med=2.01µs  max=7.25ms   p(90)=3.18µs  p(95)=3.8µs    p(99.9)=29.56µs
     http_req_connecting............: avg=136ns   min=0s       med=0s      max=3.42ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.32ms  min=773.33µs med=8.56ms  max=279.41ms p(90)=13.93ms p(95)=17.32ms  p(99.9)=28.44ms
       { expected_response:true }...: avg=9.32ms  min=773.33µs med=8.56ms  max=279.41ms p(90)=13.93ms p(95)=17.32ms  p(99.9)=28.44ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 629898
     http_req_receiving.............: avg=91.36µs min=24.2µs   med=46.37µs max=160.86ms p(90)=89.67µs p(95)=188.51µs p(99.9)=6.05ms 
     http_req_sending...............: avg=42.41µs min=4.28µs   med=8.2µs   max=156.57ms p(90)=14.06µs p(95)=101.28µs p(99.9)=4.93ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.19ms  min=698.91µs med=8.47ms  max=267.51ms p(90)=13.67ms p(95)=17.03ms  p(99.9)=27.95ms
     http_reqs......................: 629898  5244.286477/s
     iteration_duration.............: avg=9.51ms  min=1.29ms   med=8.74ms  max=289.04ms p(90)=14.15ms p(95)=17.54ms  p(99.9)=28.75ms
     iterations.....................: 629798  5243.453916/s
     success_rate...................: 100.00% ✓ 629798      ✗ 0     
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

     checks.........................: 100.00% ✓ 741816      ✗ 0     
     data_received..................: 22 GB   180 MB/s
     data_sent......................: 297 MB  2.5 MB/s
     http_req_blocked...............: avg=3.23µs  min=861ns   med=2.42µs  max=3.48ms   p(90)=4.38µs   p(95)=5.33µs   p(99.9)=38.22µs
     http_req_connecting............: avg=354ns   min=0s      med=0s      max=3.44ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=24.02ms min=1.61ms  med=23.78ms max=296.41ms p(90)=28.75ms  p(95)=30.4ms   p(99.9)=40.6ms 
       { expected_response:true }...: avg=24.02ms min=1.61ms  med=23.78ms max=296.41ms p(90)=28.75ms  p(95)=30.4ms   p(99.9)=40.6ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 247372
     http_req_receiving.............: avg=81.67µs min=28.13µs med=59.87µs max=92.44ms  p(90)=111.31µs p(95)=151.96µs p(99.9)=1.32ms 
     http_req_sending...............: avg=32.47µs min=4.72µs  med=10.6µs  max=167.99ms p(90)=21.35µs  p(95)=69.67µs  p(99.9)=1.18ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=23.91ms min=1.51ms  med=23.68ms max=295.9ms  p(90)=28.63ms  p(95)=30.28ms  p(99.9)=40.18ms
     http_reqs......................: 247372  2057.471427/s
     iteration_duration.............: avg=24.25ms min=7.94ms  med=23.99ms max=307.74ms p(90)=28.96ms  p(95)=30.61ms  p(99.9)=40.84ms
     iterations.....................: 247272  2056.639696/s
     success_rate...................: 100.00% ✓ 247272      ✗ 0     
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

     checks.........................: 100.00% ✓ 615882      ✗ 0     
     data_received..................: 18 GB   149 MB/s
     data_sent......................: 247 MB  2.1 MB/s
     http_req_blocked...............: avg=3.93µs  min=1.02µs  med=2.87µs  max=11.06ms  p(90)=4.46µs  p(95)=5.19µs   p(99.9)=36.64µs 
     http_req_connecting............: avg=701ns   min=0s      med=0s      max=10.92ms  p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=28.99ms min=1.71ms  med=28.21ms max=265.36ms p(90)=41.05ms p(95)=45.2ms   p(99.9)=67.64ms 
       { expected_response:true }...: avg=28.99ms min=1.71ms  med=28.21ms max=265.36ms p(90)=41.05ms p(95)=45.2ms   p(99.9)=67.64ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 205394
     http_req_receiving.............: avg=74.48µs min=27.64µs med=60.14µs max=180.52ms p(90)=96.11µs p(95)=112.11µs p(99.9)=931.15µs
     http_req_sending...............: avg=25.45µs min=4.86µs  med=12µs    max=116.03ms p(90)=18.29µs p(95)=22.46µs  p(99.9)=837.76µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.89ms min=1.62ms  med=28.12ms max=265.07ms p(90)=40.95ms p(95)=45.1ms   p(99.9)=67.39ms 
     http_reqs......................: 205394  1708.272676/s
     iteration_duration.............: avg=29.21ms min=4.42ms  med=28.42ms max=283.67ms p(90)=41.26ms p(95)=45.41ms  p(99.9)=67.99ms 
     iterations.....................: 205294  1707.440971/s
     success_rate...................: 100.00% ✓ 205294      ✗ 0     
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

     checks.........................: 100.00% ✓ 556002      ✗ 0     
     data_received..................: 16 GB   135 MB/s
     data_sent......................: 223 MB  1.9 MB/s
     http_req_blocked...............: avg=3.34µs  min=1µs    med=2.55µs  max=3.6ms    p(90)=4.02µs  p(95)=4.74µs   p(99.9)=35.62µs 
     http_req_connecting............: avg=482ns   min=0s     med=0s      max=3.57ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.14ms min=1.87ms med=31.25ms max=286.9ms  p(90)=46.96ms p(95)=51.93ms  p(99.9)=75ms    
       { expected_response:true }...: avg=32.14ms min=1.87ms med=31.25ms max=286.9ms  p(90)=46.96ms p(95)=51.93ms  p(99.9)=75ms    
     http_req_failed................: 0.00%   ✓ 0           ✗ 185434
     http_req_receiving.............: avg=73.17µs min=26.4µs med=61.04µs max=112.05ms p(90)=96.93µs p(95)=112.77µs p(99.9)=769.45µs
     http_req_sending...............: avg=22.53µs min=4.67µs med=10.69µs max=96ms     p(90)=16.68µs p(95)=20.81µs  p(99.9)=813.74µs
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.05ms min=1.81ms med=31.16ms max=286.32ms p(90)=46.87ms p(95)=51.84ms  p(99.9)=74.71ms 
     http_reqs......................: 185434  1542.061898/s
     iteration_duration.............: avg=32.36ms min=3.69ms med=31.46ms max=295.73ms p(90)=47.15ms p(95)=52.14ms  p(99.9)=75.43ms 
     iterations.....................: 185334  1541.230302/s
     success_rate...................: 100.00% ✓ 185334      ✗ 0     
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

     checks.........................: 100.00% ✓ 222822     ✗ 0    
     data_received..................: 6.5 GB  54 MB/s
     data_sent......................: 89 MB   742 kB/s
     http_req_blocked...............: avg=4.5µs   min=1.09µs  med=2.93µs  max=3.96ms   p(90)=4.37µs   p(95)=5µs      p(99.9)=43.44µs 
     http_req_connecting............: avg=1.3µs   min=0s      med=0s      max=3.93ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=80.45ms min=3.09ms  med=77.54ms max=307.74ms p(90)=114.79ms p(95)=127.77ms p(99.9)=260.09ms
       { expected_response:true }...: avg=80.45ms min=3.09ms  med=77.54ms max=307.74ms p(90)=114.79ms p(95)=127.77ms p(99.9)=260.09ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 74374
     http_req_receiving.............: avg=81.45µs min=30.62µs med=68.66µs max=147.45ms p(90)=101.67µs p(95)=113.82µs p(99.9)=637.22µs
     http_req_sending...............: avg=20.39µs min=4.95µs  med=13.31µs max=95.49ms  p(90)=19.15µs  p(95)=21.19µs  p(99.9)=596.5µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=80.35ms min=3.03ms  med=77.44ms max=307.23ms p(90)=114.69ms p(95)=127.67ms p(99.9)=259.44ms
     http_reqs......................: 74374   617.338703/s
     iteration_duration.............: avg=80.79ms min=22.17ms med=77.84ms max=331.58ms p(90)=115.03ms p(95)=128.11ms p(99.9)=262.31ms
     iterations.....................: 74274   616.508656/s
     success_rate...................: 100.00% ✓ 74274      ✗ 0    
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

     checks.........................: 100.00% ✓ 185250     ✗ 0    
     data_received..................: 5.4 GB  45 MB/s
     data_sent......................: 74 MB   616 kB/s
     http_req_blocked...............: avg=7.12µs  min=1.2µs   med=3.13µs  max=7.71ms   p(90)=4.53µs   p(95)=5.1µs    p(99.9)=48.66µs 
     http_req_connecting............: avg=3.65µs  min=0s      med=0s      max=7.65ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=96.79ms min=3.93ms  med=96.11ms max=313.84ms p(90)=119.44ms p(95)=126.37ms p(99.9)=162.09ms
       { expected_response:true }...: avg=96.79ms min=3.93ms  med=96.11ms max=313.84ms p(90)=119.44ms p(95)=126.37ms p(99.9)=162.09ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61850
     http_req_receiving.............: avg=79.37µs min=28.48µs med=70.5µs  max=128.81ms p(90)=102.06µs p(95)=114.38µs p(99.9)=523.51µs
     http_req_sending...............: avg=24.91µs min=5.5µs   med=14.06µs max=100.24ms p(90)=19.35µs  p(95)=21.17µs  p(99.9)=627.67µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=96.68ms min=3.88ms  med=96.01ms max=310.91ms p(90)=119.34ms p(95)=126.25ms p(99.9)=160.71ms
     http_reqs......................: 61850   513.070983/s
     iteration_duration.............: avg=97.18ms min=18.4ms  med=96.36ms max=324.89ms p(90)=119.7ms  p(95)=126.63ms p(99.9)=164.28ms
     iterations.....................: 61750   512.241442/s
     success_rate...................: 100.00% ✓ 61750      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.9b2d82f2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 183228     ✗ 0    
     data_received..................: 5.3 GB  44 MB/s
     data_sent......................: 74 MB   609 kB/s
     http_req_blocked...............: avg=4.84µs  min=1.14µs  med=3.16µs  max=4.04ms   p(90)=4.48µs   p(95)=5.01µs   p(99.9)=46.61µs 
     http_req_connecting............: avg=1.49µs  min=0s      med=0s      max=4ms      p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=97.85ms min=4.22ms  med=97.01ms max=304.41ms p(90)=122.89ms p(95)=130.81ms p(99.9)=168.4ms 
       { expected_response:true }...: avg=97.85ms min=4.22ms  med=97.01ms max=304.41ms p(90)=122.89ms p(95)=130.81ms p(99.9)=168.4ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 61176
     http_req_receiving.............: avg=80.18µs min=29.22µs med=71.67µs max=167.86ms p(90)=101.49µs p(95)=113.24µs p(99.9)=517.2µs 
     http_req_sending...............: avg=22.88µs min=5.42µs  med=14.6µs  max=162.59ms p(90)=19.54µs  p(95)=21.26µs  p(99.9)=471.55µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=97.74ms min=4.14ms  med=96.92ms max=296.04ms p(90)=122.8ms  p(95)=130.72ms p(99.9)=167.95ms
     http_reqs......................: 61176   507.421662/s
     iteration_duration.............: avg=98.25ms min=20.84ms med=97.28ms max=319.27ms p(90)=123.17ms p(95)=131.09ms p(99.9)=169.43ms
     iterations.....................: 61076   506.592217/s
     success_rate...................: 100.00% ✓ 61076      ✗ 0    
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

     checks.........................: 100.00% ✓ 112854     ✗ 0    
     data_received..................: 3.3 GB  27 MB/s
     data_sent......................: 45 MB   375 kB/s
     http_req_blocked...............: avg=6.04µs   min=1.39µs  med=3.33µs   max=4.08ms   p(90)=4.64µs   p(95)=5.26µs   p(99.9)=1.15ms  
     http_req_connecting............: avg=2.48µs   min=0s      med=0s       max=4.04ms   p(90)=0s       p(95)=0s       p(99.9)=1.12ms  
     http_req_duration..............: avg=158.93ms min=5.03ms  med=141.74ms max=769.12ms p(90)=184.13ms p(95)=206.6ms  p(99.9)=660.23ms
       { expected_response:true }...: avg=158.93ms min=5.03ms  med=141.74ms max=769.12ms p(90)=184.13ms p(95)=206.6ms  p(99.9)=660.23ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 37718
     http_req_receiving.............: avg=94.04µs  min=34.08µs med=84.25µs  max=134.35ms p(90)=113.86µs p(95)=124.85µs p(99.9)=584.09µs
     http_req_sending...............: avg=22.64µs  min=5.91µs  med=16.74µs  max=39.61ms  p(90)=21.12µs  p(95)=22.82µs  p(99.9)=476.46µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=158.81ms min=4.92ms  med=141.63ms max=769.03ms p(90)=184.01ms p(95)=206.46ms p(99.9)=660.13ms
     http_reqs......................: 37718   312.26558/s
     iteration_duration.............: avg=159.59ms min=19.75ms med=142.05ms max=769.33ms p(90)=184.44ms p(95)=206.95ms p(99.9)=660.78ms
     iterations.....................: 37618   311.437684/s
     success_rate...................: 100.00% ✓ 37618      ✗ 0    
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

     checks.........................: 100.00% ✓ 99306      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   330 kB/s
     http_req_blocked...............: avg=6.61µs   min=1.36µs  med=3.38µs   max=4.14ms   p(90)=4.7µs    p(95)=5.25µs   p(99.9)=1.43ms  
     http_req_connecting............: avg=3µs      min=0s      med=0s       max=4.1ms    p(90)=0s       p(95)=0s       p(99.9)=1.41ms  
     http_req_duration..............: avg=180.56ms min=7.25ms  med=179.63ms max=413.55ms p(90)=193.37ms p(95)=200.11ms p(99.9)=267.82ms
       { expected_response:true }...: avg=180.56ms min=7.25ms  med=179.63ms max=413.55ms p(90)=193.37ms p(95)=200.11ms p(99.9)=267.82ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33202
     http_req_receiving.............: avg=86.01µs  min=34.6µs  med=82.39µs  max=3.03ms   p(90)=112.65µs p(95)=123.34µs p(99.9)=504.89µs
     http_req_sending...............: avg=23.1µs   min=5.94µs  med=16.4µs   max=41.17ms  p(90)=20.8µs   p(95)=22.61µs  p(99.9)=516.6µs 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=180.45ms min=7.17ms  med=179.52ms max=413.37ms p(90)=193.26ms p(95)=200.01ms p(99.9)=267.73ms
     http_reqs......................: 33202   274.513694/s
     iteration_duration.............: avg=181.36ms min=53.29ms med=180.02ms max=423.46ms p(90)=193.64ms p(95)=200.42ms p(99.9)=268.74ms
     iterations.....................: 33102   273.686895/s
     success_rate...................: 100.00% ✓ 33102      ✗ 0    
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

