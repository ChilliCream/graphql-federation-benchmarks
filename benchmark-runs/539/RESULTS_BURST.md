## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-fed-net-11 | 16.8.3 | 5,123 | 5,137 | 5,021 | 0.9% | 363 MB | 72.6 KB |  |
| nitro-router | 16.8.3 | 5,112 | 5,141 | 5,098 | 0.3% | 124 MB | 24.8 KB |  |
| fusion-aot-11 | 16.8.3 | 5,079 | 5,110 | 5,014 | 0.8% | 99 MB | 20.0 KB |  |
| fusion-net-11 | 16.8.3 | 5,058 | 5,064 | 5,028 | 0.3% | 358 MB | 72.5 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 4,987 | 4,991 | 4,975 | 0.2% | 97 MB | 20.0 KB |  |
| nitro-router-fed | 16.8.3 | 4,954 | 4,969 | 4,934 | 0.3% | 129 MB | 26.7 KB |  |
| hive-router-nightly | v0.6.2-nightly.974ca37a | 4,674 | 4,681 | 4,668 | 0.1% | 123 MB | 26.9 KB |  |
| hive-router | v0.3.27 | 4,670 | 4,675 | 4,666 | 0.1% | 123 MB | 26.9 KB |  |
| cosmo | 0.382.0 | 1,339 | 1,344 | 1,337 | 0.2% | 715 MB | 546.9 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,026 | 1,030 | 1,021 | 0.4% | 2,535 MB | 2,529.7 KB |  |
| hive-gateway | 3.3.0 | 354 | 355 | 348 | 0.8% | 2,980 MB | 8,621.1 KB |  |
| apollo-gateway | 2.14.5 | 241 | 242 | 241 | 0.2% | 2,369 MB | 10,065.4 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (1767 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.565184b0 | — | — | — | — | — | — | non-compatible response (1402 across 5/5 runs) |
| caliban | — | — | — | — | — | — | — | benchmark run failed |
| feddi-gateway | — | — | — | — | — | — | — | benchmark run failed |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (319398 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 930705      ✗ 0     
     data_received..................: 27 GB   448 MB/s
     data_sent......................: 374 MB  6.2 MB/s
     http_req_blocked...............: avg=75.62µs  min=781ns    med=2.15µs  max=156.77ms p(90)=3.62µs   p(95)=4.64µs   p(99.9)=28.31ms 
     http_req_connecting............: avg=72.16µs  min=0s       med=0s      max=156.71ms p(90)=0s       p(95)=0s       p(99.9)=28.23ms 
     http_req_duration..............: avg=43.15ms  min=588.39µs med=36.82ms max=303.27ms p(90)=88.66ms  p(95)=110.2ms  p(99.9)=168.15ms
       { expected_response:true }...: avg=43.15ms  min=588.39µs med=36.82ms max=303.27ms p(90)=88.66ms  p(95)=110.2ms  p(99.9)=168.15ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 311235
     http_req_receiving.............: avg=369.09µs min=23.86µs  med=52.58µs max=232.57ms p(90)=193.75µs p(95)=327.3µs  p(99.9)=48.02ms 
     http_req_sending...............: avg=166.22µs min=3.9µs    med=8.5µs   max=226.45ms p(90)=15.54µs  p(95)=106.99µs p(99.9)=29.7ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.62ms  min=547.18µs med=36.4ms  max=303.1ms  p(90)=87.42ms  p(95)=108.64ms p(99.9)=165.08ms
     http_reqs......................: 311235  5123.385469/s
     iteration_duration.............: avg=45.91ms  min=886.63µs med=38.11ms max=368.53ms p(90)=96.34ms  p(95)=120.57ms p(99.9)=196.96ms
     iterations.....................: 310235  5106.923999/s
     success_rate...................: 100.00% ✓ 310235      ✗ 0     
     vus............................: 90      min=50        max=498 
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

     checks.........................: 100.00% ✓ 929094      ✗ 0     
     data_received..................: 27 GB   447 MB/s
     data_sent......................: 373 MB  6.1 MB/s
     http_req_blocked...............: avg=74.05µs  min=791ns    med=2.08µs  max=149.96ms p(90)=3.53µs   p(95)=4.52µs   p(99.9)=30.8ms  
     http_req_connecting............: avg=70.43µs  min=0s       med=0s      max=149.88ms p(90)=0s       p(95)=0s       p(99.9)=29.28ms 
     http_req_duration..............: avg=43.15ms  min=593.46µs med=37.25ms max=269.24ms p(90)=88.08ms  p(95)=109.41ms p(99.9)=164.96ms
       { expected_response:true }...: avg=43.15ms  min=593.46µs med=37.25ms max=269.24ms p(90)=88.08ms  p(95)=109.41ms p(99.9)=164.96ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 310698
     http_req_receiving.............: avg=353.79µs min=24.82µs  med=51.53µs max=165.05ms p(90)=186.75µs p(95)=323.81µs p(99.9)=47.76ms 
     http_req_sending...............: avg=166.81µs min=3.93µs   med=8.56µs  max=179.89ms p(90)=15.36µs  p(95)=104.07µs p(99.9)=29.78ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.63ms  min=558.15µs med=36.87ms max=268.73ms p(90)=86.82ms  p(95)=107.97ms p(99.9)=160.24ms
     http_reqs......................: 310698  5112.444074/s
     iteration_duration.............: avg=45.99ms  min=965.9µs  med=38.52ms max=366.62ms p(90)=96.85ms  p(95)=119.92ms p(99.9)=202.45ms
     iterations.....................: 309698  5095.989369/s
     success_rate...................: 100.00% ✓ 309698      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 923130      ✗ 0     
     data_received..................: 27 GB   444 MB/s
     data_sent......................: 371 MB  6.1 MB/s
     http_req_blocked...............: avg=73.02µs  min=811ns    med=2.28µs  max=169.4ms  p(90)=3.66µs  p(95)=4.68µs   p(99.9)=28.23ms 
     http_req_connecting............: avg=69.95µs  min=0s       med=0s      max=169.35ms p(90)=0s      p(95)=0s       p(99.9)=28.03ms 
     http_req_duration..............: avg=43.55ms  min=589.27µs med=37.38ms max=312.35ms p(90)=89.95ms p(95)=112.37ms p(99.9)=168.41ms
       { expected_response:true }...: avg=43.55ms  min=589.27µs med=37.38ms max=312.35ms p(90)=89.95ms p(95)=112.37ms p(99.9)=168.41ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 308710
     http_req_receiving.............: avg=370.06µs min=25.58µs  med=51.74µs max=175.4ms  p(90)=192.9µs p(95)=332.28µs p(99.9)=48.52ms 
     http_req_sending...............: avg=170.22µs min=4.01µs   med=8.6µs   max=193.75ms p(90)=15.55µs p(95)=107.68µs p(99.9)=30.79ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.01ms  min=554.96µs med=36.96ms max=300.35ms p(90)=88.63ms p(95)=110.97ms p(99.9)=162.01ms
     http_reqs......................: 308710  5079.226028/s
     iteration_duration.............: avg=46.28ms  min=957.59µs med=38.62ms max=320.2ms  p(90)=98.45ms p(95)=121.75ms p(99.9)=204.58ms
     iterations.....................: 307710  5062.772962/s
     success_rate...................: 100.00% ✓ 307710      ✗ 0     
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

     checks.........................: 100.00% ✓ 919080      ✗ 0     
     data_received..................: 27 GB   443 MB/s
     data_sent......................: 369 MB  6.1 MB/s
     http_req_blocked...............: avg=77.87µs  min=912ns    med=2.54µs  max=161.04ms p(90)=3.85µs   p(95)=4.87µs   p(99.9)=30ms    
     http_req_connecting............: avg=74.22µs  min=0s       med=0s      max=160.95ms p(90)=0s       p(95)=0s       p(99.9)=29.74ms 
     http_req_duration..............: avg=43.65ms  min=573.54µs med=37.36ms max=305.4ms  p(90)=89.71ms  p(95)=111.34ms p(99.9)=169.67ms
       { expected_response:true }...: avg=43.65ms  min=573.54µs med=37.36ms max=305.4ms  p(90)=89.71ms  p(95)=111.34ms p(99.9)=169.67ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 307360
     http_req_receiving.............: avg=411.91µs min=25.3µs   med=52.66µs max=172.51ms p(90)=201.16µs p(95)=341.96µs p(99.9)=55.19ms 
     http_req_sending...............: avg=175.49µs min=3.94µs   med=9.08µs  max=119.61ms p(90)=16.22µs  p(95)=110.3µs  p(99.9)=31.07ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.06ms  min=531.66µs med=36.94ms max=277.68ms p(90)=88.36ms  p(95)=109.85ms p(99.9)=160.52ms
     http_reqs......................: 307360  5058.798806/s
     iteration_duration.............: avg=46.49ms  min=869.6µs  med=38.6ms  max=330.11ms p(90)=98.37ms  p(95)=121.74ms p(99.9)=199.82ms
     iterations.....................: 306360  5042.339935/s
     success_rate...................: 100.00% ✓ 306360      ✗ 0     
     vus............................: 91      min=50        max=497 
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

     checks.........................: 100.00% ✓ 906252      ✗ 0     
     data_received..................: 27 GB   436 MB/s
     data_sent......................: 364 MB  6.0 MB/s
     http_req_blocked...............: avg=77.46µs  min=902ns    med=2.57µs  max=155.32ms p(90)=3.93µs   p(95)=4.98µs   p(99.9)=30.9ms  
     http_req_connecting............: avg=73.52µs  min=0s       med=0s      max=155.25ms p(90)=0s       p(95)=0s       p(99.9)=30.3ms  
     http_req_duration..............: avg=44.37ms  min=593.44µs med=37.8ms  max=289.18ms p(90)=91.68ms  p(95)=113.12ms p(99.9)=170.63ms
       { expected_response:true }...: avg=44.37ms  min=593.44µs med=37.8ms  max=289.18ms p(90)=91.68ms  p(95)=113.12ms p(99.9)=170.63ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 303084
     http_req_receiving.............: avg=388.79µs min=24.86µs  med=53.25µs max=133.83ms p(90)=200.85µs p(95)=342.89µs p(99.9)=49.41ms 
     http_req_sending...............: avg=175.18µs min=4.02µs   med=9.09µs  max=113.2ms  p(90)=16.29µs  p(95)=111.51µs p(99.9)=31.26ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.8ms   min=553.05µs med=37.39ms max=288.98ms p(90)=90.4ms   p(95)=111.41ms p(99.9)=166.7ms 
     http_reqs......................: 303084  4987.156423/s
     iteration_duration.............: avg=47.14ms  min=912.01µs med=39.09ms max=363.76ms p(90)=99.56ms  p(95)=123.66ms p(99.9)=202.44ms
     iterations.....................: 302084  4970.701722/s
     success_rate...................: 100.00% ✓ 302084      ✗ 0     
     vus............................: 92      min=50        max=500 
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

     checks.........................: 100.00% ✓ 900525      ✗ 0     
     data_received..................: 26 GB   434 MB/s
     data_sent......................: 362 MB  6.0 MB/s
     http_req_blocked...............: avg=77.28µs  min=932ns    med=2.55µs  max=158.7ms  p(90)=3.9µs    p(95)=4.95µs   p(99.9)=31.4ms  
     http_req_connecting............: avg=73.57µs  min=0s       med=0s      max=158.63ms p(90)=0s       p(95)=0s       p(99.9)=30.17ms 
     http_req_duration..............: avg=44.75ms  min=598.33µs med=38.5ms  max=317.3ms  p(90)=91.03ms  p(95)=113.71ms p(99.9)=171.87ms
       { expected_response:true }...: avg=44.75ms  min=598.33µs med=38.5ms  max=317.3ms  p(90)=91.03ms  p(95)=113.71ms p(99.9)=171.87ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 301175
     http_req_receiving.............: avg=379.02µs min=22.93µs  med=53.95µs max=186.38ms p(90)=203.73µs p(95)=341.13µs p(99.9)=50.08ms 
     http_req_sending...............: avg=180.92µs min=3.86µs   med=9.09µs  max=112.19ms p(90)=16.12µs  p(95)=112.13µs p(99.9)=32.8ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=44.19ms  min=561.4µs  med=38.07ms max=316.99ms p(90)=89.8ms   p(95)=112.22ms p(99.9)=167.6ms 
     http_reqs......................: 301175  4954.906644/s
     iteration_duration.............: avg=47.45ms  min=1.01ms   med=39.64ms max=333.22ms p(90)=99.38ms  p(95)=123.96ms p(99.9)=201.79ms
     iterations.....................: 300175  4938.454725/s
     success_rate...................: 100.00% ✓ 300175      ✗ 0     
     vus............................: 93      min=50        max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.2-nightly.974ca37a)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 850698      ✗ 0     
     data_received..................: 25 GB   409 MB/s
     data_sent......................: 342 MB  5.6 MB/s
     http_req_blocked...............: avg=77.64µs  min=872ns    med=2.64µs  max=151.86ms p(90)=4.27µs   p(95)=5.52µs   p(99.9)=29.07ms 
     http_req_connecting............: avg=73.35µs  min=0s       med=0s      max=151.81ms p(90)=0s       p(95)=0s       p(99.9)=27.73ms 
     http_req_duration..............: avg=48ms     min=690.67µs med=40.89ms max=324.77ms p(90)=100.33ms p(95)=123.99ms p(99.9)=180.57ms
       { expected_response:true }...: avg=48ms     min=690.67µs med=40.89ms max=324.77ms p(90)=100.33ms p(95)=123.99ms p(99.9)=180.57ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 284566
     http_req_receiving.............: avg=381µs    min=25.47µs  med=54.87µs max=196.42ms p(90)=213.4µs  p(95)=373.76µs p(99.9)=50.8ms  
     http_req_sending...............: avg=166.79µs min=4.13µs   med=9.34µs  max=174.95ms p(90)=17.49µs  p(95)=120.27µs p(99.9)=29ms    
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.46ms  min=646.21µs med=40.51ms max=301.87ms p(90)=98.94ms  p(95)=122.66ms p(99.9)=174.87ms
     http_reqs......................: 284566  4674.426059/s
     iteration_duration.............: avg=50.23ms  min=1.21ms   med=41.75ms max=369.78ms p(90)=106.3ms  p(95)=132.32ms p(99.9)=219.02ms
     iterations.....................: 283566  4657.99955/s
     success_rate...................: 100.00% ✓ 283566      ✗ 0     
     vus............................: 51      min=0         max=499 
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

     checks.........................: 100.00% ✓ 850209      ✗ 0     
     data_received..................: 25 GB   409 MB/s
     data_sent......................: 342 MB  5.6 MB/s
     http_req_blocked...............: avg=76.02µs  min=902ns    med=2.63µs  max=162.91ms p(90)=4.25µs   p(95)=5.52µs   p(99.9)=29.83ms 
     http_req_connecting............: avg=71.97µs  min=0s       med=0s      max=162.67ms p(90)=0s       p(95)=0s       p(99.9)=29.58ms 
     http_req_duration..............: avg=48.08ms  min=705.85µs med=40.51ms max=311.67ms p(90)=100.5ms  p(95)=124.55ms p(99.9)=180.83ms
       { expected_response:true }...: avg=48.08ms  min=705.85µs med=40.51ms max=311.67ms p(90)=100.5ms  p(95)=124.55ms p(99.9)=180.83ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 284403
     http_req_receiving.............: avg=374.34µs min=24.71µs  med=55.11µs max=198.23ms p(90)=214.23µs p(95)=372.42µs p(99.9)=50.75ms 
     http_req_sending...............: avg=167.22µs min=3.85µs   med=9.18µs  max=161.41ms p(90)=17.58µs  p(95)=121.96µs p(99.9)=30.57ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.53ms  min=660.87µs med=40.14ms max=299.71ms p(90)=99.28ms  p(95)=122.99ms p(99.9)=176.38ms
     http_reqs......................: 284403  4670.37741/s
     iteration_duration.............: avg=50.26ms  min=1.2ms    med=41.46ms max=340.4ms  p(90)=106.28ms p(95)=132.65ms p(99.9)=205.53ms
     iterations.....................: 283403  4653.955722/s
     success_rate...................: 100.00% ✓ 283403      ✗ 0     
     vus............................: 52      min=0         max=499 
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

     checks.........................: 100.00% ✓ 246963      ✗ 0    
     data_received..................: 7.3 GB  117 MB/s
     data_sent......................: 100 MB  1.6 MB/s
     http_req_blocked...............: avg=4.91µs   min=1.07µs  med=2.56µs   max=15.72ms  p(90)=4.08µs   p(95)=4.93µs   p(99.9)=287.24µs
     http_req_connecting............: avg=1.73µs   min=0s      med=0s       max=15.67ms  p(90)=0s       p(95)=0s       p(99.9)=217.42µs
     http_req_duration..............: avg=171.15ms min=1.81ms  med=169.99ms max=522.24ms p(90)=323.37ms p(95)=345.08ms p(99.9)=443.07ms
       { expected_response:true }...: avg=171.15ms min=1.81ms  med=169.99ms max=522.24ms p(90)=323.37ms p(95)=345.08ms p(99.9)=443.07ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 83321
     http_req_receiving.............: avg=80.78µs  min=28.46µs med=58.79µs  max=190ms    p(90)=92.96µs  p(95)=107.62µs p(99.9)=1.53ms  
     http_req_sending...............: avg=31.96µs  min=4.58µs  med=10.87µs  max=165.09ms p(90)=16.18µs  p(95)=19.28µs  p(99.9)=3.07ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=171.04ms min=1.75ms  med=169.89ms max=522.14ms p(90)=323.28ms p(95)=345ms    p(99.9)=442.99ms
     http_reqs......................: 83321   1339.513145/s
     iteration_duration.............: avg=173.47ms min=3.88ms  med=172.51ms max=522.45ms p(90)=324.14ms p(95)=345.6ms  p(99.9)=443.59ms
     iterations.....................: 82321   1323.436608/s
     success_rate...................: 100.00% ✓ 82321       ✗ 0    
     vus............................: 66      min=0         max=496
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

     checks.........................: 100.00% ✓ 189144      ✗ 0    
     data_received..................: 5.6 GB  90 MB/s
     data_sent......................: 77 MB   1.2 MB/s
     http_req_blocked...............: avg=6.22µs   min=1.03µs  med=2.77µs   max=9.95ms  p(90)=4.43µs   p(95)=5.47µs   p(99.9)=658.59µs
     http_req_connecting............: avg=2.69µs   min=0s      med=0s       max=9.9ms   p(90)=0s       p(95)=0s       p(99.9)=521.98µs
     http_req_duration..............: avg=223.03ms min=1.85ms  med=204.54ms max=1.16s   p(90)=428.7ms  p(95)=475.81ms p(99.9)=820.15ms
       { expected_response:true }...: avg=223.03ms min=1.85ms  med=204.54ms max=1.16s   p(90)=428.7ms  p(95)=475.81ms p(99.9)=820.15ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 64048
     http_req_receiving.............: avg=77.42µs  min=29.02µs med=61.31µs  max=169.2ms p(90)=95.82µs  p(95)=109.12µs p(99.9)=1.43ms  
     http_req_sending...............: avg=28.48µs  min=4.77µs  med=11.73µs  max=113.1ms p(90)=17.72µs  p(95)=20.63µs  p(99.9)=2.77ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=222.92ms min=1.8ms   med=204.44ms max=1.16s   p(90)=428.6ms  p(95)=475.74ms p(99.9)=820.06ms
     http_reqs......................: 64048   1026.031637/s
     iteration_duration.............: avg=226.8ms  min=17.73ms med=208.71ms max=1.17s   p(90)=430.19ms p(95)=477.43ms p(99.9)=829.2ms 
     iterations.....................: 63048   1010.011907/s
     success_rate...................: 100.00% ✓ 63048       ✗ 0    
     vus............................: 77      min=0         max=495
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

     checks.........................: 100.00% ✓ 67290      ✗ 0    
     data_received..................: 2.1 GB  31 MB/s
     data_sent......................: 28 MB   426 kB/s
     http_req_blocked...............: avg=10.79µs  min=1.08µs  med=2.96µs   max=7.42ms  p(90)=4.6µs    p(95)=5.73µs   p(99.9)=1.84ms  
     http_req_connecting............: avg=6.64µs   min=0s      med=0s       max=7.36ms  p(90)=0s       p(95)=0s       p(99.9)=1.81ms  
     http_req_duration..............: avg=615.84ms min=4.9ms   med=568.25ms max=2.99s   p(90)=1.22s    p(95)=1.34s    p(99.9)=2.4s    
       { expected_response:true }...: avg=615.84ms min=4.9ms   med=568.25ms max=2.99s   p(90)=1.22s    p(95)=1.34s    p(99.9)=2.4s    
     http_req_failed................: 0.00%   ✓ 0          ✗ 23430
     http_req_receiving.............: avg=83.11µs  min=31.58µs med=76.24µs  max=5.14ms  p(90)=113.66µs p(95)=128.32µs p(99.9)=834.13µs
     http_req_sending...............: avg=30.91µs  min=5.19µs  med=14.42µs  max=63.68ms p(90)=20.25µs  p(95)=22.89µs  p(99.9)=2.57ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=615.73ms min=4.84ms  med=568.14ms max=2.99s   p(90)=1.22s    p(95)=1.34s    p(99.9)=2.4s    
     http_reqs......................: 23430   354.76461/s
     iteration_duration.............: avg=643.43ms min=28.87ms med=601.9ms  max=2.99s   p(90)=1.23s    p(95)=1.35s    p(99.9)=2.42s   
     iterations.....................: 22430   339.623142/s
     success_rate...................: 100.00% ✓ 22430      ✗ 0    
     vus............................: 57      min=0        max=499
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

     checks.........................: 100.00% ✓ 46524      ✗ 0    
     data_received..................: 1.4 GB  21 MB/s
     data_sent......................: 20 MB   290 kB/s
     http_req_blocked...............: avg=13.46µs  min=1.08µs  med=2.89µs   max=8.26ms   p(90)=4.49µs   p(95)=5.9µs    p(99.9)=2.04ms
     http_req_connecting............: avg=9.06µs   min=0s      med=0s       max=8.18ms   p(90)=0s       p(95)=0s       p(99.9)=1.98ms
     http_req_duration..............: avg=879.4ms  min=7.53ms  med=802.14ms max=2.9s     p(90)=1.79s    p(95)=1.91s    p(99.9)=2.57s 
       { expected_response:true }...: avg=879.4ms  min=7.53ms  med=802.14ms max=2.9s     p(90)=1.79s    p(95)=1.91s    p(99.9)=2.57s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 16508
     http_req_receiving.............: avg=87.21µs  min=33.04µs med=79.01µs  max=17.77ms  p(90)=116.43µs p(95)=129.98µs p(99.9)=1.03ms
     http_req_sending...............: avg=33.6µs   min=4.93µs  med=14.85µs  max=104.41ms p(90)=20.01µs  p(95)=23.02µs  p(99.9)=2.87ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=879.28ms min=7.45ms  med=801.88ms max=2.9s     p(90)=1.79s    p(95)=1.91s    p(99.9)=2.57s 
     http_reqs......................: 16508   241.448426/s
     iteration_duration.............: avg=936.06ms min=27.53ms med=888.45ms max=2.91s    p(90)=1.8s     p(95)=1.92s    p(99.9)=2.58s 
     iterations.....................: 15508   226.822279/s
     success_rate...................: 100.00% ✓ 15508      ✗ 0    
     vus............................: 73      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

