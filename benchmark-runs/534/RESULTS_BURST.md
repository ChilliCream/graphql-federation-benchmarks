## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.3 | 5,149 | 5,168 | 5,143 | 0.2% | 352 MB | 70.1 KB |  |
| fusion-fed-net-11 | 16.8.3 | 5,146 | 5,150 | 5,004 | 1.2% | 347 MB | 69.1 KB |  |
| fusion-aot-11 | 16.8.3 | 5,091 | 5,170 | 5,068 | 0.8% | 100 MB | 20.2 KB |  |
| nitro-router | 16.8.3 | 5,041 | 5,142 | 5,030 | 0.9% | 129 MB | 26.2 KB |  |
| nitro-router-fed | 16.8.3 | 5,012 | 5,079 | 4,943 | 1.2% | 125 MB | 25.6 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 4,993 | 5,023 | 4,979 | 0.3% | 98 MB | 20.1 KB |  |
| hive-router-nightly | v0.6.2-nightly.71ceeead | 4,767 | 4,778 | 4,748 | 0.3% | 120 MB | 25.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,766 | 4,777 | 4,745 | 0.3% | 2,288 MB | 491.6 KB |  |
| hive-router | v0.3.27 | 4,706 | 4,739 | 4,702 | 0.3% | 125 MB | 27.2 KB |  |
| caliban | 3.2.1 | 1,697 | 1,716 | 1,691 | 0.6% | 10,950 MB | 6,607.3 KB |  |
| cosmo | 0.382.0 | 1,346 | 1,356 | 1,337 | 0.6% | 572 MB | 435.1 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 980 | 988 | 973 | 0.6% | 2,425 MB | 2,533.7 KB |  |
| hive-gateway | 3.1.0 | 328 | 330 | 324 | 0.7% | 3,080 MB | 9,616.7 KB |  |
| apollo-gateway | 2.14.5 | 240 | 240 | 238 | 0.4% | 2,367 MB | 10,098.0 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (842 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.79fe2dd6 | — | — | — | — | — | — | non-compatible response (3604 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (293967 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 935649      ✗ 0     
     data_received..................: 27 GB   451 MB/s
     data_sent......................: 376 MB  6.2 MB/s
     http_req_blocked...............: avg=74.42µs  min=722ns    med=2.06µs  max=156.15ms p(90)=3.56µs   p(95)=4.61µs   p(99.9)=29.02ms 
     http_req_connecting............: avg=70.26µs  min=0s       med=0s      max=156.05ms p(90)=0s       p(95)=0s       p(99.9)=27.91ms 
     http_req_duration..............: avg=42.76ms  min=570.87µs med=36.73ms max=230.91ms p(90)=87.76ms  p(95)=108.02ms p(99.9)=163.41ms
       { expected_response:true }...: avg=42.76ms  min=570.87µs med=36.73ms max=230.91ms p(90)=87.76ms  p(95)=108.02ms p(99.9)=163.41ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 312883
     http_req_receiving.............: avg=371.04µs min=24.05µs  med=51.42µs max=142.93ms p(90)=191.35µs p(95)=322.72µs p(99.9)=49.62ms 
     http_req_sending...............: avg=165.03µs min=3.84µs   med=8.38µs  max=126.99ms p(90)=15.29µs  p(95)=104µs    p(99.9)=30.19ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.22ms  min=532.96µs med=36.33ms max=228.84ms p(90)=86.53ms  p(95)=106.55ms p(99.9)=159.83ms
     http_reqs......................: 312883  5149.230253/s
     iteration_duration.............: avg=45.66ms  min=950.62µs med=38.05ms max=438.58ms p(90)=96.16ms  p(95)=118.83ms p(99.9)=201.41ms
     iterations.....................: 311883  5132.772887/s
     success_rate...................: 100.00% ✓ 311883      ✗ 0     
     vus............................: 90      min=50        max=497 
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

     checks.........................: 100.00% ✓ 935457      ✗ 0     
     data_received..................: 27 GB   450 MB/s
     data_sent......................: 376 MB  6.2 MB/s
     http_req_blocked...............: avg=76.2µs   min=811ns    med=2.07µs  max=154.41ms p(90)=3.49µs   p(95)=4.48µs   p(99.9)=30.37ms 
     http_req_connecting............: avg=72.21µs  min=0s       med=0s      max=154.36ms p(90)=0s       p(95)=0s       p(99.9)=29.7ms  
     http_req_duration..............: avg=42.73ms  min=580.75µs med=36.49ms max=233.85ms p(90)=88.07ms  p(95)=108.19ms p(99.9)=163.47ms
       { expected_response:true }...: avg=42.73ms  min=580.75µs med=36.49ms max=233.85ms p(90)=88.07ms  p(95)=108.19ms p(99.9)=163.47ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 312819
     http_req_receiving.............: avg=364.43µs min=25.49µs  med=52.2µs  max=146.33ms p(90)=189.84µs p(95)=326.07µs p(99.9)=48.03ms 
     http_req_sending...............: avg=168.68µs min=3.97µs   med=8.42µs  max=95.34ms  p(90)=15.81µs  p(95)=105.26µs p(99.9)=29.66ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.19ms  min=545.88µs med=36.08ms max=232.63ms p(90)=86.76ms  p(95)=106.79ms p(99.9)=158.74ms
     http_reqs......................: 312819  5146.892061/s
     iteration_duration.............: avg=45.67ms  min=926.7µs  med=37.92ms max=307.04ms p(90)=95.88ms  p(95)=118.8ms  p(99.9)=208.02ms
     iterations.....................: 311819  5130.438801/s
     success_rate...................: 100.00% ✓ 311819      ✗ 0     
     vus............................: 92      min=50        max=499 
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

     checks.........................: 100.00% ✓ 924894      ✗ 0     
     data_received..................: 27 GB   446 MB/s
     data_sent......................: 372 MB  6.1 MB/s
     http_req_blocked...............: avg=74.04µs  min=822ns    med=2.48µs  max=148.74ms p(90)=3.81µs   p(95)=4.84µs   p(99.9)=29.25ms 
     http_req_connecting............: avg=69.51µs  min=0s       med=0s      max=148.67ms p(90)=0s       p(95)=0s       p(99.9)=28.55ms 
     http_req_duration..............: avg=43.36ms  min=585.19µs med=36.81ms max=307.51ms p(90)=89.75ms  p(95)=110.61ms p(99.9)=165.41ms
       { expected_response:true }...: avg=43.36ms  min=585.19µs med=36.81ms max=307.51ms p(90)=89.75ms  p(95)=110.61ms p(99.9)=165.41ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 309298
     http_req_receiving.............: avg=360.11µs min=26.42µs  med=51.07µs max=165.65ms p(90)=198.39µs p(95)=334.22µs p(99.9)=48.1ms  
     http_req_sending...............: avg=165.35µs min=3.93µs   med=8.78µs  max=203.79ms p(90)=15.45µs  p(95)=108.36µs p(99.9)=30.39ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.84ms  min=550.13µs med=36.43ms max=307.41ms p(90)=88.5ms   p(95)=109.14ms p(99.9)=161.96ms
     http_reqs......................: 309298  5091.193671/s
     iteration_duration.............: avg=46.19ms  min=855.7µs  med=38.12ms max=354.94ms p(90)=96.94ms  p(95)=121.76ms p(99.9)=205.95ms
     iterations.....................: 308298  5074.73319/s
     success_rate...................: 100.00% ✓ 308298      ✗ 0     
     vus............................: 91      min=50        max=497 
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

     checks.........................: 100.00% ✓ 916179      ✗ 0     
     data_received..................: 27 GB   441 MB/s
     data_sent......................: 368 MB  6.1 MB/s
     http_req_blocked...............: avg=77µs     min=832ns    med=2.49µs  max=199.22ms p(90)=3.86µs   p(95)=4.93µs   p(99.9)=30.69ms 
     http_req_connecting............: avg=73.82µs  min=0s       med=0s      max=199.14ms p(90)=0s       p(95)=0s       p(99.9)=30.46ms 
     http_req_duration..............: avg=43.49ms  min=596.96µs med=36.92ms max=252.66ms p(90)=90.11ms  p(95)=112.02ms p(99.9)=170.39ms
       { expected_response:true }...: avg=43.49ms  min=596.96µs med=36.92ms max=252.66ms p(90)=90.11ms  p(95)=112.02ms p(99.9)=170.39ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 306393
     http_req_receiving.............: avg=384.94µs min=22.62µs  med=51.7µs  max=159.55ms p(90)=197.39µs p(95)=337.34µs p(99.9)=49.73ms 
     http_req_sending...............: avg=176.79µs min=3.92µs   med=8.81µs  max=197.3ms  p(90)=15.84µs  p(95)=109.35µs p(99.9)=32.55ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.92ms  min=555.12µs med=36.5ms  max=252.37ms p(90)=88.73ms  p(95)=110.53ms p(99.9)=164.6ms 
     http_reqs......................: 306393  5041.146823/s
     iteration_duration.............: avg=46.63ms  min=999.23µs med=38.44ms max=340.23ms p(90)=98.78ms  p(95)=123.27ms p(99.9)=209.72ms
     iterations.....................: 305393  5024.693618/s
     success_rate...................: 100.00% ✓ 305393      ✗ 0     
     vus............................: 91      min=50        max=500 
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

     checks.........................: 100.00% ✓ 911115     ✗ 0     
     data_received..................: 27 GB   439 MB/s
     data_sent......................: 366 MB  6.0 MB/s
     http_req_blocked...............: avg=75.46µs  min=792ns    med=2.17µs  max=167.27ms p(90)=3.71µs   p(95)=4.8µs    p(99.9)=29.75ms 
     http_req_connecting............: avg=71.99µs  min=0s       med=0s      max=161.84ms p(90)=0s       p(95)=0s       p(99.9)=29.42ms 
     http_req_duration..............: avg=44.4ms   min=616.36µs med=38.11ms max=316.41ms p(90)=91.37ms  p(95)=113.23ms p(99.9)=167.95ms
       { expected_response:true }...: avg=44.4ms   min=616.36µs med=38.11ms max=316.41ms p(90)=91.37ms  p(95)=113.23ms p(99.9)=167.95ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 304705
     http_req_receiving.............: avg=364.99µs min=25.95µs  med=52.43µs max=208.05ms p(90)=195.12µs p(95)=336.11µs p(99.9)=48.74ms 
     http_req_sending...............: avg=171.13µs min=3.99µs   med=8.58µs  max=99.82ms  p(90)=15.77µs  p(95)=109.15µs p(99.9)=30.99ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.86ms  min=575.23µs med=37.74ms max=300.23ms p(90)=90.16ms  p(95)=111.81ms p(99.9)=164.14ms
     http_reqs......................: 304705  5012.44279/s
     iteration_duration.............: avg=46.89ms  min=993.24µs med=39.17ms max=357.03ms p(90)=98.28ms  p(95)=122.07ms p(99.9)=200.63ms
     iterations.....................: 303705  4995.99264/s
     success_rate...................: 100.00% ✓ 303705     ✗ 0     
     vus............................: 92      min=50       max=499 
     vus_max........................: 500     min=500      max=500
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

     checks.........................: 100.00% ✓ 907578      ✗ 0     
     data_received..................: 27 GB   437 MB/s
     data_sent......................: 365 MB  6.0 MB/s
     http_req_blocked...............: avg=77.54µs  min=841ns    med=2.55µs  max=168.63ms p(90)=3.93µs   p(95)=5µs      p(99.9)=29.39ms 
     http_req_connecting............: avg=74.06µs  min=0s       med=0s      max=168.54ms p(90)=0s       p(95)=0s       p(99.9)=28.89ms 
     http_req_duration..............: avg=44.15ms  min=598.02µs med=37.95ms max=245.41ms p(90)=91.51ms  p(95)=111.97ms p(99.9)=170.43ms
       { expected_response:true }...: avg=44.15ms  min=598.02µs med=37.95ms max=245.41ms p(90)=91.51ms  p(95)=111.97ms p(99.9)=170.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 303526
     http_req_receiving.............: avg=384.93µs min=22.82µs  med=53.35µs max=151.09ms p(90)=198.86µs p(95)=338.68µs p(99.9)=52.75ms 
     http_req_sending...............: avg=174.49µs min=4.02µs   med=9.13µs  max=124.65ms p(90)=16.14µs  p(95)=109.72µs p(99.9)=30.4ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.59ms  min=560.2µs  med=37.48ms max=244.96ms p(90)=90.27ms  p(95)=110.64ms p(99.9)=163.77ms
     http_reqs......................: 303526  4993.700881/s
     iteration_duration.............: avg=47.08ms  min=917.52µs med=39.24ms max=335.56ms p(90)=99.52ms  p(95)=122.88ms p(99.9)=204.22ms
     iterations.....................: 302526  4977.248581/s
     success_rate...................: 100.00% ✓ 302526      ✗ 0     
     vus............................: 92      min=50        max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 867810      ✗ 0     
     data_received..................: 25 GB   417 MB/s
     data_sent......................: 349 MB  5.7 MB/s
     http_req_blocked...............: avg=69.35µs  min=782ns    med=2.13µs  max=147.95ms p(90)=3.85µs   p(95)=5.04µs   p(99.9)=26.83ms 
     http_req_connecting............: avg=66.1µs   min=0s       med=0s      max=147.89ms p(90)=0s       p(95)=0s       p(99.9)=26.38ms 
     http_req_duration..............: avg=46.9ms   min=695.57µs med=39.47ms max=266.45ms p(90)=98.07ms  p(95)=120.59ms p(99.9)=180.44ms
       { expected_response:true }...: avg=46.9ms   min=695.57µs med=39.47ms max=266.45ms p(90)=98.07ms  p(95)=120.59ms p(99.9)=180.44ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 290270
     http_req_receiving.............: avg=372.75µs min=24.01µs  med=53.66µs max=140.09ms p(90)=206.18µs p(95)=362.16µs p(99.9)=53.28ms 
     http_req_sending...............: avg=157.37µs min=4µs      med=8.89µs  max=153.82ms p(90)=17.57µs  p(95)=116µs    p(99.9)=29.39ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.37ms  min=649.78µs med=39.12ms max=243.87ms p(90)=96.82ms  p(95)=119.31ms p(99.9)=171.67ms
     http_reqs......................: 290270  4767.161265/s
     iteration_duration.............: avg=49.24ms  min=1.17ms   med=40.68ms max=355.12ms p(90)=103.92ms p(95)=129.42ms p(99.9)=217.02ms
     iterations.....................: 289270  4750.738068/s
     success_rate...................: 100.00% ✓ 289270      ✗ 0     
     vus............................: 52      min=0         max=499 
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

     checks.........................: 100.00% ✓ 867018      ✗ 0     
     data_received..................: 25 GB   417 MB/s
     data_sent......................: 348 MB  5.7 MB/s
     http_req_blocked...............: avg=58.2µs   min=782ns    med=2.02µs  max=114.94ms p(90)=3.58µs   p(95)=4.64µs   p(99.9)=20.37ms 
     http_req_connecting............: avg=54.97µs  min=0s       med=0s      max=114.72ms p(90)=0s       p(95)=0s       p(99.9)=20.19ms 
     http_req_duration..............: avg=47.75ms  min=624.27µs med=39.78ms max=302.43ms p(90)=101.79ms p(95)=128.24ms p(99.9)=191.71ms
       { expected_response:true }...: avg=47.75ms  min=624.27µs med=39.78ms max=302.43ms p(90)=101.79ms p(95)=128.24ms p(99.9)=191.71ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 290006
     http_req_receiving.............: avg=310.58µs min=23.97µs  med=50.73µs max=132.09ms p(90)=207.89µs p(95)=370.35µs p(99.9)=41.48ms 
     http_req_sending...............: avg=140.77µs min=3.87µs   med=8.41µs  max=131.81ms p(90)=15.9µs   p(95)=116.95µs p(99.9)=25.28ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.3ms   min=587.64µs med=39.48ms max=294.75ms p(90)=100.8ms  p(95)=127.16ms p(99.9)=188.24ms
     http_reqs......................: 290006  4766.451381/s
     iteration_duration.............: avg=49.29ms  min=1.11ms   med=40.6ms  max=346.93ms p(90)=104.93ms p(95)=133.07ms p(99.9)=211.15ms
     iterations.....................: 289006  4750.015682/s
     success_rate...................: 100.00% ✓ 289006      ✗ 0     
     vus............................: 95      min=50        max=500 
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

     checks.........................: 100.00% ✓ 856737      ✗ 0     
     data_received..................: 25 GB   412 MB/s
     data_sent......................: 344 MB  5.7 MB/s
     http_req_blocked...............: avg=62.61µs  min=811ns    med=2.14µs  max=143.7ms  p(90)=3.82µs   p(95)=5µs      p(99.9)=23.26ms 
     http_req_connecting............: avg=58.73µs  min=0s       med=0s      max=125.04ms p(90)=0s       p(95)=0s       p(99.9)=23.17ms 
     http_req_duration..............: avg=47.88ms  min=696.11µs med=40.55ms max=305.99ms p(90)=101.89ms p(95)=125.08ms p(99.9)=178.4ms 
       { expected_response:true }...: avg=47.88ms  min=696.11µs med=40.55ms max=305.99ms p(90)=101.89ms p(95)=125.08ms p(99.9)=178.4ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 286579
     http_req_receiving.............: avg=319.34µs min=25.01µs  med=52.53µs max=162.51ms p(90)=204.63µs p(95)=365.49µs p(99.9)=43.46ms 
     http_req_sending...............: avg=154.95µs min=4.06µs   med=8.64µs  max=227.78ms p(90)=16.88µs  p(95)=118.83µs p(99.9)=27.36ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.4ms   min=645.58µs med=40.26ms max=305.63ms p(90)=100.75ms p(95)=123.91ms p(99.9)=172.97ms
     http_reqs......................: 286579  4706.969232/s
     iteration_duration.............: avg=49.87ms  min=1.24ms   med=41.32ms max=337.35ms p(90)=106.08ms p(95)=132ms    p(99.9)=219.82ms
     iterations.....................: 285579  4690.544549/s
     success_rate...................: 100.00% ✓ 285579      ✗ 0     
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

     checks.........................: 100.00% ✓ 312204      ✗ 0     
     data_received..................: 9.2 GB  148 MB/s
     data_sent......................: 126 MB  2.0 MB/s
     http_req_blocked...............: avg=5.82µs   min=852ns   med=2.43µs   max=17.66ms  p(90)=4.33µs   p(95)=5.4µs    p(99.9)=481.41µs
     http_req_connecting............: avg=2.78µs   min=0s      med=0s       max=17.58ms  p(90)=0s       p(95)=0s       p(99.9)=435.64µs
     http_req_duration..............: avg=135.62ms min=1.55ms  med=109.29ms max=821.71ms p(90)=289.07ms p(95)=342.03ms p(99.9)=586.52ms
       { expected_response:true }...: avg=135.62ms min=1.55ms  med=109.29ms max=821.71ms p(90)=289.07ms p(95)=342.03ms p(99.9)=586.52ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 105068
     http_req_receiving.............: avg=79.38µs  min=26.38µs med=56.36µs  max=101.6ms  p(90)=96.31µs  p(95)=121.46µs p(99.9)=2.59ms  
     http_req_sending...............: avg=35.77µs  min=4.64µs  med=10.81µs  max=138.8ms  p(90)=17.65µs  p(95)=23.35µs  p(99.9)=4.38ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=135.51ms min=1.51ms  med=109.19ms max=821.66ms p(90)=288.96ms p(95)=341.83ms p(99.9)=586.42ms
     http_reqs......................: 105068  1697.073857/s
     iteration_duration.............: avg=137.16ms min=5.1ms   med=110.99ms max=821.9ms  p(90)=290.15ms p(95)=342.82ms p(99.9)=587.22ms
     iterations.....................: 104068  1680.921709/s
     success_rate...................: 100.00% ✓ 104068      ✗ 0     
     vus............................: 53      min=0         max=499 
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

     checks.........................: 100.00% ✓ 248370      ✗ 0    
     data_received..................: 7.3 GB  118 MB/s
     data_sent......................: 101 MB  1.6 MB/s
     http_req_blocked...............: avg=4.71µs   min=892ns   med=2.16µs   max=14.37ms  p(90)=3.82µs   p(95)=4.74µs   p(99.9)=226.44µs
     http_req_connecting............: avg=1.89µs   min=0s      med=0s       max=14.3ms   p(90)=0s       p(95)=0s       p(99.9)=149.44µs
     http_req_duration..............: avg=170.21ms min=1.81ms  med=167.75ms max=492.74ms p(90)=324.07ms p(95)=348.55ms p(99.9)=420.36ms
       { expected_response:true }...: avg=170.21ms min=1.81ms  med=167.75ms max=492.74ms p(90)=324.07ms p(95)=348.55ms p(99.9)=420.36ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 83790
     http_req_receiving.............: avg=74.73µs  min=26.15µs med=58.82µs  max=196.69ms p(90)=96.29µs  p(95)=112.55µs p(99.9)=1.24ms  
     http_req_sending...............: avg=26.5µs   min=4.55µs  med=9.91µs   max=149.27ms p(90)=16.31µs  p(95)=19.83µs  p(99.9)=2.74ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=170.11ms min=1.73ms  med=167.64ms max=492.69ms p(90)=323.97ms p(95)=348.45ms p(99.9)=420.3ms 
     http_reqs......................: 83790   1346.924974/s
     iteration_duration.............: avg=172.5ms  min=3.93ms  med=170.48ms max=492.91ms p(90)=324.88ms p(95)=349.19ms p(99.9)=420.62ms
     iterations.....................: 82790   1330.849966/s
     success_rate...................: 100.00% ✓ 82790       ✗ 0    
     vus............................: 66      min=0         max=496
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 181374     ✗ 0    
     data_received..................: 5.4 GB  86 MB/s
     data_sent......................: 74 MB   1.2 MB/s
     http_req_blocked...............: avg=5.73µs   min=932ns   med=2.15µs   max=13.9ms   p(90)=3.84µs   p(95)=4.75µs   p(99.9)=530.11µs
     http_req_connecting............: avg=2.85µs   min=0s      med=0s       max=13.85ms  p(90)=0s       p(95)=0s       p(99.9)=485.09µs
     http_req_duration..............: avg=232.42ms min=2.1ms   med=220.99ms max=987.51ms p(90)=445.06ms p(95)=494.78ms p(99.9)=682.29ms
       { expected_response:true }...: avg=232.42ms min=2.1ms   med=220.99ms max=987.51ms p(90)=445.06ms p(95)=494.78ms p(99.9)=682.29ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61458
     http_req_receiving.............: avg=70.13µs  min=26.68µs med=56.76µs  max=25.59ms  p(90)=92.14µs  p(95)=104.66µs p(99.9)=1.27ms  
     http_req_sending...............: avg=26.54µs  min=4.76µs  med=9.95µs   max=108.34ms p(90)=17.48µs  p(95)=19.97µs  p(99.9)=2.38ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=232.33ms min=2.04ms  med=220.92ms max=987.43ms p(90)=444.99ms p(95)=494.7ms  p(99.9)=682.2ms 
     http_reqs......................: 61458   980.581026/s
     iteration_duration.............: avg=236.49ms min=8.83ms  med=225.86ms max=987.67ms p(90)=446.61ms p(95)=495.78ms p(99.9)=684.16ms
     iterations.....................: 60458   964.625723/s
     success_rate...................: 100.00% ✓ 60458      ✗ 0    
     vus............................: 89      min=0        max=500
     vus_max........................: 500     min=500      max=500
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

     checks.........................: 100.00% ✓ 62418      ✗ 0    
     data_received..................: 1.9 GB  29 MB/s
     data_sent......................: 26 MB   394 kB/s
     http_req_blocked...............: avg=12.92µs  min=1.27µs med=3.23µs   max=17.09ms  p(90)=4.92µs   p(95)=6.13µs   p(99.9)=1.98ms  
     http_req_connecting............: avg=8.23µs   min=0s     med=0s       max=17.01ms  p(90)=0s       p(95)=0s       p(99.9)=1.91ms  
     http_req_duration..............: avg=662.67ms min=5.15ms med=621.6ms  max=3.64s    p(90)=1.29s    p(95)=1.45s    p(99.9)=2.44s   
       { expected_response:true }...: avg=662.67ms min=5.15ms med=621.6ms  max=3.64s    p(90)=1.29s    p(95)=1.45s    p(99.9)=2.44s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 21806
     http_req_receiving.............: avg=100.02µs min=31.9µs med=77.78µs  max=153.58ms p(90)=115.14µs p(95)=129.02µs p(99.9)=748.68µs
     http_req_sending...............: avg=31.91µs  min=5.7µs  med=14.87µs  max=73.17ms  p(90)=20.51µs  p(95)=23.36µs  p(99.9)=2.95ms  
     http_req_tls_handshaking.......: avg=0s       min=0s     med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=662.53ms min=5.09ms med=621.49ms max=3.64s    p(90)=1.29s    p(95)=1.45s    p(99.9)=2.44s   
     http_reqs......................: 21806   328.46262/s
     iteration_duration.............: avg=694.66ms min=29.3ms med=656.73ms max=3.64s    p(90)=1.31s    p(95)=1.46s    p(99.9)=2.47s   
     iterations.....................: 20806   313.399673/s
     success_rate...................: 100.00% ✓ 20806      ✗ 0    
     vus............................: 74      min=0        max=498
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

     checks.........................: 100.00% ✓ 46362      ✗ 0    
     data_received..................: 1.4 GB  21 MB/s
     data_sent......................: 20 MB   289 kB/s
     http_req_blocked...............: avg=13.57µs  min=1.11µs  med=3.04µs   max=5.41ms  p(90)=4.67µs  p(95)=6.08µs   p(99.9)=2.16ms  
     http_req_connecting............: avg=8.98µs   min=0s      med=0s       max=5.34ms  p(90)=0s      p(95)=0s       p(99.9)=2.14ms  
     http_req_duration..............: avg=881.64ms min=7.57ms  med=799.1ms  max=2.82s   p(90)=1.79s   p(95)=1.9s     p(99.9)=2.56s   
       { expected_response:true }...: avg=881.64ms min=7.57ms  med=799.1ms  max=2.82s   p(90)=1.79s   p(95)=1.9s     p(99.9)=2.56s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 16454
     http_req_receiving.............: avg=89.86µs  min=32.52µs med=82.76µs  max=33.81ms p(90)=120.7µs p(95)=134.25µs p(99.9)=692.59µs
     http_req_sending...............: avg=47.8µs   min=5.33µs  med=14.79µs  max=139.4ms p(90)=19.81µs p(95)=22.97µs  p(99.9)=2.95ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=881.5ms  min=7.49ms  med=799.01ms max=2.82s   p(90)=1.79s   p(95)=1.9s     p(99.9)=2.56s   
     http_reqs......................: 16454   240.586272/s
     iteration_duration.............: avg=938.65ms min=27.99ms med=880.22ms max=2.84s   p(90)=1.81s   p(95)=1.92s    p(99.9)=2.58s   
     iterations.....................: 15454   225.964522/s
     success_rate...................: 100.00% ✓ 15454      ✗ 0    
     vus............................: 76      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

