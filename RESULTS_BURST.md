## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-aot-11 | 16.8.3 | 5,130 | 5,144 | 5,006 | 1.1% | 97 MB | 19.4 KB |  |
| fusion-net-11 | 16.8.3 | 5,124 | 5,183 | 5,045 | 1.2% | 363 MB | 72.5 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 5,079 | 5,097 | 4,976 | 1.0% | 96 MB | 19.3 KB |  |
| nitro-router | 16.8.3 | 5,052 | 5,062 | 5,016 | 0.4% | 128 MB | 25.9 KB |  |
| fusion-fed-net-11 | 16.8.3 | 4,974 | 4,997 | 4,970 | 0.2% | 355 MB | 73.1 KB |  |
| nitro-router-fed | 16.8.3 | 4,962 | 4,991 | 4,953 | 0.3% | 127 MB | 26.2 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,743 | 4,863 | 4,733 | 1.1% | 2,292 MB | 494.9 KB |  |
| hive-router-nightly | v0.6.2-nightly.afa2c420 | 4,708 | 4,712 | 4,698 | 0.1% | 130 MB | 28.2 KB |  |
| hive-router | v0.3.27 | 4,610 | 4,706 | 4,573 | 1.1% | 120 MB | 26.7 KB |  |
| caliban | 3.2.1 | 1,697 | 1,702 | 1,688 | 0.3% | 10,897 MB | 6,575.5 KB |  |
| cosmo | 0.382.0 | 1,342 | 1,349 | 1,338 | 0.3% | 569 MB | 434.4 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,024 | 1,030 | 1,020 | 0.4% | 2,588 MB | 2,588.4 KB |  |
| hive-gateway | 3.3.0 | 355 | 356 | 351 | 0.5% | 2,976 MB | 8,584.7 KB |  |
| apollo-gateway | 2.14.5 | 244 | 245 | 243 | 0.4% | 2,378 MB | 9,980.8 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (1958 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.9f19fcef | — | — | — | — | — | — | non-compatible response (1926 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (303254 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 932130      ✗ 0     
     data_received..................: 27 GB   449 MB/s
     data_sent......................: 375 MB  6.2 MB/s
     http_req_blocked...............: avg=73.35µs  min=811ns    med=2.12µs  max=170.29ms p(90)=3.55µs   p(95)=4.57µs   p(99.9)=30.12ms 
     http_req_connecting............: avg=69.36µs  min=0s       med=0s      max=151.25ms p(90)=0s       p(95)=0s       p(99.9)=28.26ms 
     http_req_duration..............: avg=43.19ms  min=584.34µs med=37.52ms max=297.74ms p(90)=88.51ms  p(95)=108.54ms p(99.9)=165.34ms
       { expected_response:true }...: avg=43.19ms  min=584.34µs med=37.52ms max=297.74ms p(90)=88.51ms  p(95)=108.54ms p(99.9)=165.34ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 311710
     http_req_receiving.............: avg=366.35µs min=25.78µs  med=50.95µs max=193.38ms p(90)=186.45µs p(95)=323.01µs p(99.9)=49.19ms 
     http_req_sending...............: avg=171.04µs min=4.13µs   med=8.59µs  max=242.23ms p(90)=15.69µs  p(95)=105.83µs p(99.9)=29.99ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.65ms  min=541.73µs med=37.12ms max=286.83ms p(90)=87.25ms  p(95)=107.12ms p(99.9)=160.96ms
     http_reqs......................: 311710  5130.552639/s
     iteration_duration.............: avg=45.84ms  min=850.42µs med=38.54ms max=321.05ms p(90)=96.03ms  p(95)=119.26ms p(99.9)=197.07ms
     iterations.....................: 310710  5114.093261/s
     success_rate...................: 100.00% ✓ 310710      ✗ 0     
     vus............................: 91      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 930657      ✗ 0     
     data_received..................: 27 GB   448 MB/s
     data_sent......................: 374 MB  6.2 MB/s
     http_req_blocked...............: avg=75.59µs  min=781ns    med=2.26µs  max=143.91ms p(90)=3.65µs   p(95)=4.62µs   p(99.9)=29.13ms 
     http_req_connecting............: avg=71.46µs  min=0s       med=0s      max=143.83ms p(90)=0s       p(95)=0s       p(99.9)=28.41ms 
     http_req_duration..............: avg=42.99ms  min=569.66µs med=36.29ms max=313.45ms p(90)=89.71ms  p(95)=110.95ms p(99.9)=166.07ms
       { expected_response:true }...: avg=42.99ms  min=569.66µs med=36.29ms max=313.45ms p(90)=89.71ms  p(95)=110.95ms p(99.9)=166.07ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 311219
     http_req_receiving.............: avg=371.39µs min=25.26µs  med=51.57µs max=176.45ms p(90)=192.79µs p(95)=329.28µs p(99.9)=48.48ms 
     http_req_sending...............: avg=174.11µs min=3.86µs   med=8.53µs  max=174.01ms p(90)=15.4µs   p(95)=107.84µs p(99.9)=30.64ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.44ms  min=523.77µs med=35.88ms max=313.17ms p(90)=88.47ms  p(95)=109.51ms p(99.9)=162.07ms
     http_reqs......................: 311219  5124.306123/s
     iteration_duration.............: avg=45.91ms  min=949.25µs med=37.68ms max=329.32ms p(90)=97.81ms  p(95)=121.07ms p(99.9)=202.66ms
     iterations.....................: 310219  5107.840849/s
     success_rate...................: 100.00% ✓ 310219      ✗ 0     
     vus............................: 90      min=50        max=498 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 923097      ✗ 0     
     data_received..................: 27 GB   445 MB/s
     data_sent......................: 371 MB  6.1 MB/s
     http_req_blocked...............: avg=75.98µs  min=761ns    med=2.03µs  max=284.47ms p(90)=3.5µs    p(95)=4.52µs   p(99.9)=29.73ms 
     http_req_connecting............: avg=71.63µs  min=0s       med=0s      max=159.02ms p(90)=0s       p(95)=0s       p(99.9)=29.26ms 
     http_req_duration..............: avg=43.99ms  min=596.27µs med=37.73ms max=298.23ms p(90)=90.82ms  p(95)=111.95ms p(99.9)=167.88ms
       { expected_response:true }...: avg=43.99ms  min=596.27µs med=37.73ms max=298.23ms p(90)=90.82ms  p(95)=111.95ms p(99.9)=167.88ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 308699
     http_req_receiving.............: avg=375.77µs min=26.02µs  med=52.64µs max=133.5ms  p(90)=191.15µs p(95)=329.37µs p(99.9)=51.18ms 
     http_req_sending...............: avg=169.53µs min=3.81µs   med=8.33µs  max=271.59ms p(90)=15.29µs  p(95)=105.24µs p(99.9)=30.27ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.45ms  min=560.79µs med=37.33ms max=279.47ms p(90)=89.55ms  p(95)=110.51ms p(99.9)=161.01ms
     http_reqs......................: 308699  5079.610695/s
     iteration_duration.............: avg=46.28ms  min=890.23µs med=38.72ms max=361.08ms p(90)=97.22ms  p(95)=120.67ms p(99.9)=192.62ms
     iterations.....................: 307699  5063.155797/s
     success_rate...................: 100.00% ✓ 307699      ✗ 0     
     vus............................: 91      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 917811      ✗ 0     
     data_received..................: 27 GB   442 MB/s
     data_sent......................: 369 MB  6.1 MB/s
     http_req_blocked...............: avg=75.22µs  min=841ns    med=2.4µs   max=161.94ms p(90)=3.77µs   p(95)=4.8µs    p(99.9)=28.29ms 
     http_req_connecting............: avg=71.28µs  min=0s       med=0s      max=161.87ms p(90)=0s       p(95)=0s       p(99.9)=27.24ms 
     http_req_duration..............: avg=44.17ms  min=568.76µs med=37.95ms max=242.53ms p(90)=90.45ms  p(95)=113.23ms p(99.9)=168.28ms
       { expected_response:true }...: avg=44.17ms  min=568.76µs med=37.95ms max=242.53ms p(90)=90.45ms  p(95)=113.23ms p(99.9)=168.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 306937
     http_req_receiving.............: avg=371.15µs min=24.72µs  med=51.94µs max=137.76ms p(90)=195.09µs p(95)=332.66µs p(99.9)=48.27ms 
     http_req_sending...............: avg=162.29µs min=3.98µs   med=8.84µs  max=156.42ms p(90)=15.37µs  p(95)=106.19µs p(99.9)=30.7ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.64ms  min=536.88µs med=37.52ms max=239.05ms p(90)=89.19ms  p(95)=111.78ms p(99.9)=164.66ms
     http_reqs......................: 306937  5052.52275/s
     iteration_duration.............: avg=46.55ms  min=947.98µs med=38.9ms  max=436.5ms  p(90)=97.69ms  p(95)=121.21ms p(99.9)=191.25ms
     iterations.....................: 305937  5036.061643/s
     success_rate...................: 100.00% ✓ 305937      ✗ 0     
     vus............................: 91      min=50        max=498 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 903768      ✗ 0     
     data_received..................: 26 GB   435 MB/s
     data_sent......................: 363 MB  6.0 MB/s
     http_req_blocked...............: avg=78.29µs  min=911ns    med=2.57µs  max=145.68ms p(90)=3.89µs   p(95)=4.91µs   p(99.9)=32.81ms 
     http_req_connecting............: avg=74.51µs  min=0s       med=0s      max=145.63ms p(90)=0s       p(95)=0s       p(99.9)=32.08ms 
     http_req_duration..............: avg=44.33ms  min=587.71µs med=38.25ms max=305ms    p(90)=90.62ms  p(95)=112.68ms p(99.9)=168.43ms
       { expected_response:true }...: avg=44.33ms  min=587.71µs med=38.25ms max=305ms    p(90)=90.62ms  p(95)=112.68ms p(99.9)=168.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 302256
     http_req_receiving.............: avg=385.51µs min=26.29µs  med=54.09µs max=155.07ms p(90)=202.68µs p(95)=341.97µs p(99.9)=49.26ms 
     http_req_sending...............: avg=171.7µs  min=4.04µs   med=9.08µs  max=107.18ms p(90)=16.03µs  p(95)=111.41µs p(99.9)=32.07ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.78ms  min=538.51µs med=37.82ms max=304.64ms p(90)=89.35ms  p(95)=111.25ms p(99.9)=161.42ms
     http_reqs......................: 302256  4974.669075/s
     iteration_duration.............: avg=47.28ms  min=956.45µs med=39.53ms max=357.7ms  p(90)=99.79ms  p(95)=122.72ms p(99.9)=207.83ms
     iterations.....................: 301256  4958.210613/s
     success_rate...................: 100.00% ✓ 301256      ✗ 0     
     vus............................: 91      min=50        max=498 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 902181      ✗ 0     
     data_received..................: 26 GB   434 MB/s
     data_sent......................: 363 MB  6.0 MB/s
     http_req_blocked...............: avg=79.64µs  min=961ns    med=2.59µs  max=174.48ms p(90)=3.99µs   p(95)=5.11µs   p(99.9)=30.5ms  
     http_req_connecting............: avg=74.47µs  min=0s       med=0s      max=174.42ms p(90)=0s       p(95)=0s       p(99.9)=29.46ms 
     http_req_duration..............: avg=44.33ms  min=592.32µs med=37.84ms max=247.09ms p(90)=91.03ms  p(95)=113.74ms p(99.9)=174.62ms
       { expected_response:true }...: avg=44.33ms  min=592.32µs med=37.84ms max=247.09ms p(90)=91.03ms  p(95)=113.74ms p(99.9)=174.62ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 301727
     http_req_receiving.............: avg=390.29µs min=22.17µs  med=54.01µs max=162.07ms p(90)=200.23µs p(95)=340.47µs p(99.9)=52.1ms  
     http_req_sending...............: avg=173.1µs  min=3.93µs   med=9.09µs  max=159.7ms  p(90)=16.13µs  p(95)=109.69µs p(99.9)=30.9ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.76ms  min=557.65µs med=37.41ms max=247.03ms p(90)=89.8ms   p(95)=112.17ms p(99.9)=169.16ms
     http_reqs......................: 301727  4962.972809/s
     iteration_duration.............: avg=47.36ms  min=970.43µs med=39.44ms max=364.92ms p(90)=98.95ms  p(95)=124.12ms p(99.9)=204.81ms
     iterations.....................: 300727  4946.524255/s
     success_rate...................: 100.00% ✓ 300727      ✗ 0     
     vus............................: 93      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 862551      ✗ 0     
     data_received..................: 25 GB   415 MB/s
     data_sent......................: 347 MB  5.7 MB/s
     http_req_blocked...............: avg=79.99µs  min=1µs      med=2.79µs  max=146.35ms p(90)=4.38µs   p(95)=5.57µs   p(99.9)=32.05ms 
     http_req_connecting............: avg=75.71µs  min=0s       med=0s      max=146.26ms p(90)=0s       p(95)=0s       p(99.9)=31.42ms 
     http_req_duration..............: avg=46.71ms  min=612.88µs med=39.8ms  max=283.94ms p(90)=96.82ms  p(95)=119.93ms p(99.9)=184.52ms
       { expected_response:true }...: avg=46.71ms  min=612.88µs med=39.8ms  max=283.94ms p(90)=96.82ms  p(95)=119.93ms p(99.9)=184.52ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 288517
     http_req_receiving.............: avg=375.36µs min=24.94µs  med=54.54µs max=140.11ms p(90)=208.64µs p(95)=365.43µs p(99.9)=49.11ms 
     http_req_sending...............: avg=183.61µs min=3.97µs   med=9.71µs  max=187.56ms p(90)=17.69µs  p(95)=119.22µs p(99.9)=32.5ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.15ms  min=572.41µs med=39.39ms max=261.08ms p(90)=95.53ms  p(95)=118.48ms p(99.9)=180.43ms
     http_reqs......................: 288517  4743.560377/s
     iteration_duration.............: avg=49.54ms  min=939.79µs med=40.94ms max=396.22ms p(90)=104.93ms p(95)=130.27ms p(99.9)=219.6ms 
     iterations.....................: 287517  4727.119195/s
     success_rate...................: 100.00% ✓ 287517      ✗ 0     
     vus............................: 93      min=50        max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.2-nightly.afa2c420)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 857274      ✗ 0     
     data_received..................: 25 GB   412 MB/s
     data_sent......................: 345 MB  5.7 MB/s
     http_req_blocked...............: avg=58.98µs  min=771ns    med=2.05µs  max=129.07ms p(90)=3.66µs   p(95)=4.81µs   p(99.9)=21.05ms 
     http_req_connecting............: avg=55.85µs  min=0s       med=0s      max=120.94ms p(90)=0s       p(95)=0s       p(99.9)=20.67ms 
     http_req_duration..............: avg=48.21ms  min=705.34µs med=40.3ms  max=328.66ms p(90)=102.75ms p(95)=126.89ms p(99.9)=176.58ms
       { expected_response:true }...: avg=48.21ms  min=705.34µs med=40.3ms  max=328.66ms p(90)=102.75ms p(95)=126.89ms p(99.9)=176.58ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 286758
     http_req_receiving.............: avg=304.65µs min=21.96µs  med=51.64µs max=177.99ms p(90)=205.62µs p(95)=368.33µs p(99.9)=42.77ms 
     http_req_sending...............: avg=140.64µs min=4.25µs   med=8.49µs  max=166.93ms p(90)=16.7µs   p(95)=119.57µs p(99.9)=26.03ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.77ms  min=662.92µs med=40.01ms max=320.13ms p(90)=101.67ms p(95)=125.85ms p(99.9)=172.67ms
     http_reqs......................: 286758  4708.725003/s
     iteration_duration.............: avg=49.85ms  min=1.26ms   med=41.21ms max=337.1ms  p(90)=105.69ms p(95)=131.66ms p(99.9)=205.9ms 
     iterations.....................: 285758  4692.30445/s
     success_rate...................: 100.00% ✓ 285758      ✗ 0     
     vus............................: 53      min=0         max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 839184      ✗ 0     
     data_received..................: 25 GB   403 MB/s
     data_sent......................: 337 MB  5.5 MB/s
     http_req_blocked...............: avg=67.9µs   min=802ns    med=2.64µs  max=126.3ms  p(90)=4.27µs   p(95)=5.47µs   p(99.9)=25.46ms 
     http_req_connecting............: avg=63.83µs  min=0s       med=0s      max=126.2ms  p(90)=0s       p(95)=0s       p(99.9)=25.06ms 
     http_req_duration..............: avg=48.72ms  min=701.17µs med=40.7ms  max=312.96ms p(90)=103.76ms p(95)=129.22ms p(99.9)=185.61ms
       { expected_response:true }...: avg=48.72ms  min=701.17µs med=40.7ms  max=312.96ms p(90)=103.76ms p(95)=129.22ms p(99.9)=185.61ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 280728
     http_req_receiving.............: avg=355.27µs min=25.73µs  med=54.15µs max=131.37ms p(90)=219.26µs p(95)=384.97µs p(99.9)=47.75ms 
     http_req_sending...............: avg=158.89µs min=4µs      med=9.24µs  max=238.78ms p(90)=17.41µs  p(95)=123.02µs p(99.9)=28.19ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.21ms  min=660.81µs med=40.36ms max=312.74ms p(90)=102.45ms p(95)=127.91ms p(99.9)=180.51ms
     http_reqs......................: 280728  4610.577058/s
     iteration_duration.............: avg=50.92ms  min=1.16ms   med=41.82ms max=374.75ms p(90)=108.98ms p(95)=136.89ms p(99.9)=220.4ms 
     iterations.....................: 279728  4594.153413/s
     success_rate...................: 100.00% ✓ 279728      ✗ 0     
     vus............................: 52      min=0         max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 312099      ✗ 0     
     data_received..................: 9.2 GB  149 MB/s
     data_sent......................: 126 MB  2.0 MB/s
     http_req_blocked...............: avg=7.86µs   min=1.11µs  med=3.2µs    max=35.87ms  p(90)=5.14µs   p(95)=6.28µs   p(99.9)=419.17µs
     http_req_connecting............: avg=3.97µs   min=0s      med=0s       max=35.8ms   p(90)=0s       p(95)=0s       p(99.9)=333.48µs
     http_req_duration..............: avg=135.67ms min=1.55ms  med=113.37ms max=725.85ms p(90)=284.89ms p(95)=336.41ms p(99.9)=545.35ms
       { expected_response:true }...: avg=135.67ms min=1.55ms  med=113.37ms max=725.85ms p(90)=284.89ms p(95)=336.41ms p(99.9)=545.35ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 105033
     http_req_receiving.............: avg=95.87µs  min=28.94µs med=63.42µs  max=142.85ms p(90)=107.78µs p(95)=154.5µs  p(99.9)=3.32ms  
     http_req_sending...............: avg=43.27µs  min=4.89µs  med=12.92µs  max=126.18ms p(90)=20.68µs  p(95)=29.34µs  p(99.9)=5.2ms   
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=135.53ms min=1.5ms   med=113.22ms max=725.77ms p(90)=284.67ms p(95)=336.26ms p(99.9)=545.22ms
     http_reqs......................: 105033  1697.934397/s
     iteration_duration.............: avg=137.23ms min=4.9ms   med=114.93ms max=726.08ms p(90)=285.96ms p(95)=337.43ms p(99.9)=545.6ms 
     iterations.....................: 104033  1681.768673/s
     success_rate...................: 100.00% ✓ 104033      ✗ 0     
     vus............................: 37      min=0         max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 247509      ✗ 0    
     data_received..................: 7.3 GB  117 MB/s
     data_sent......................: 100 MB  1.6 MB/s
     http_req_blocked...............: avg=4.93µs   min=922ns   med=2.31µs   max=13.46ms  p(90)=3.87µs   p(95)=4.7µs    p(99.9)=381.8µs 
     http_req_connecting............: avg=1.96µs   min=0s      med=0s       max=13.41ms  p(90)=0s       p(95)=0s       p(99.9)=227.25µs
     http_req_duration..............: avg=170.83ms min=1.78ms  med=168.95ms max=456.38ms p(90)=322.81ms p(95)=345.46ms p(99.9)=409.68ms
       { expected_response:true }...: avg=170.83ms min=1.78ms  med=168.95ms max=456.38ms p(90)=322.81ms p(95)=345.46ms p(99.9)=409.68ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 83503
     http_req_receiving.............: avg=79.18µs  min=27.92µs med=60.61µs  max=179.8ms  p(90)=95.38µs  p(95)=110.67µs p(99.9)=1.37ms  
     http_req_sending...............: avg=31.09µs  min=4.45µs  med=10.33µs  max=199.59ms p(90)=15.53µs  p(95)=18.73µs  p(99.9)=3.35ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=170.72ms min=1.74ms  med=168.81ms max=456.31ms p(90)=322.68ms p(95)=345.37ms p(99.9)=409.61ms
     http_reqs......................: 83503   1342.343876/s
     iteration_duration.............: avg=173.13ms min=4.24ms  med=171.56ms max=456.57ms p(90)=323.61ms p(95)=346.02ms p(99.9)=409.93ms
     iterations.....................: 82503   1326.268479/s
     success_rate...................: 100.00% ✓ 82503       ✗ 0    
     vus............................: 67      min=0         max=496
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 188952      ✗ 0    
     data_received..................: 5.6 GB  90 MB/s
     data_sent......................: 77 MB   1.2 MB/s
     http_req_blocked...............: avg=6.72µs   min=1.08µs  med=2.84µs   max=15.53ms p(90)=4.53µs   p(95)=5.56µs   p(99.9)=710.54µs
     http_req_connecting............: avg=3.17µs   min=0s      med=0s       max=15.47ms p(90)=0s       p(95)=0s       p(99.9)=631.79µs
     http_req_duration..............: avg=223.21ms min=1.85ms  med=203.84ms max=1.17s   p(90)=435.03ms p(95)=479.77ms p(99.9)=815.09ms
       { expected_response:true }...: avg=223.21ms min=1.85ms  med=203.84ms max=1.17s   p(90)=435.03ms p(95)=479.77ms p(99.9)=815.09ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 63984
     http_req_receiving.............: avg=75.78µs  min=29.3µs  med=62.78µs  max=85.97ms p(90)=98.14µs  p(95)=111.65µs p(99.9)=1.07ms  
     http_req_sending...............: avg=27.61µs  min=4.55µs  med=12.39µs  max=96.01ms p(90)=18.66µs  p(95)=21.62µs  p(99.9)=2.71ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=223.11ms min=1.8ms   med=203.74ms max=1.17s   p(90)=434.88ms p(95)=479.69ms p(99.9)=814.99ms
     http_reqs......................: 63984   1024.770886/s
     iteration_duration.............: avg=226.99ms min=14.53ms med=207.88ms max=1.18s   p(90)=436.62ms p(95)=481.11ms p(99.9)=818.37ms
     iterations.....................: 62984   1008.754837/s
     success_rate...................: 100.00% ✓ 62984       ✗ 0    
     vus............................: 76      min=0         max=494
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 67317      ✗ 0    
     data_received..................: 2.1 GB  31 MB/s
     data_sent......................: 28 MB   427 kB/s
     http_req_blocked...............: avg=10.04µs  min=1.02µs  med=2.57µs   max=7.44ms   p(90)=4.18µs  p(95)=5.25µs   p(99.9)=1.67ms
     http_req_connecting............: avg=6.27µs   min=0s      med=0s       max=7.37ms   p(90)=0s      p(95)=0s       p(99.9)=1.65ms
     http_req_duration..............: avg=615.12ms min=4.83ms  med=572.41ms max=3.26s    p(90)=1.21s   p(95)=1.32s    p(99.9)=2.35s 
       { expected_response:true }...: avg=615.12ms min=4.83ms  med=572.41ms max=3.26s    p(90)=1.21s   p(95)=1.32s    p(99.9)=2.35s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 23439
     http_req_receiving.............: avg=89.11µs  min=30.88µs med=73.85µs  max=126.14ms p(90)=112.6µs p(95)=126.61µs p(99.9)=1.07ms
     http_req_sending...............: avg=37.63µs  min=5.11µs  med=13.15µs  max=134.59ms p(90)=18.97µs p(95)=21.5µs   p(99.9)=3ms   
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=615ms    min=4.72ms  med=572.33ms max=3.26s    p(90)=1.21s   p(95)=1.32s    p(99.9)=2.35s 
     http_reqs......................: 23439   355.559093/s
     iteration_duration.............: avg=642.67ms min=17.66ms med=605.51ms max=3.26s    p(90)=1.22s   p(95)=1.33s    p(99.9)=2.38s 
     iterations.....................: 22439   340.389543/s
     success_rate...................: 100.00% ✓ 22439      ✗ 0    
     vus............................: 31      min=0        max=500
     vus_max........................: 500     min=500      max=500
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

     checks.........................: 100.00% ✓ 47097      ✗ 0    
     data_received..................: 1.5 GB  21 MB/s
     data_sent......................: 20 MB   294 kB/s
     http_req_blocked...............: avg=13.21µs  min=1.06µs  med=3.41µs   max=7.64ms  p(90)=5.15µs   p(95)=6.62µs   p(99.9)=1.83ms
     http_req_connecting............: avg=8.1µs    min=0s      med=0s       max=7.58ms  p(90)=0s       p(95)=0s       p(99.9)=1.8ms 
     http_req_duration..............: avg=868.99ms min=7.44ms  med=810.03ms max=2.88s   p(90)=1.77s    p(95)=1.88s    p(99.9)=2.6s  
       { expected_response:true }...: avg=868.99ms min=7.44ms  med=810.03ms max=2.88s   p(90)=1.77s    p(95)=1.88s    p(99.9)=2.6s  
     http_req_failed................: 0.00%   ✓ 0          ✗ 16699
     http_req_receiving.............: avg=94.77µs  min=35.2µs  med=86.58µs  max=13.92ms p(90)=123.38µs p(95)=139.91µs p(99.9)=1.16ms
     http_req_sending...............: avg=30.62µs  min=5.72µs  med=16.53µs  max=33.91ms p(90)=22.03µs  p(95)=25.58µs  p(99.9)=2.85ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=868.86ms min=7.34ms  med=809.93ms max=2.88s   p(90)=1.77s    p(95)=1.88s    p(99.9)=2.6s  
     http_reqs......................: 16699   244.560948/s
     iteration_duration.............: avg=924.38ms min=15.42ms med=871.74ms max=2.89s   p(90)=1.78s    p(95)=1.89s    p(99.9)=2.61s 
     iterations.....................: 15699   229.915703/s
     success_rate...................: 100.00% ✓ 15699      ✗ 0    
     vus............................: 68      min=0        max=498
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

