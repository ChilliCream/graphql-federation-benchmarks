## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.1 | 5,171 | 5,176 | 5,148 | 0.2% | 365 MB | 72.3 KB |  |
| nitro-router | 16.8.0-rc.1 | 5,096 | 5,106 | 4,992 | 0.9% | 142 MB | 28.6 KB |  |
| fusion-fed-net-11 | 16.8.1 | 5,061 | 5,163 | 5,052 | 1.0% | 360 MB | 72.9 KB |  |
| fusion-aot-11 | 16.8.1 | 5,039 | 5,072 | 5,024 | 0.4% | 102 MB | 20.8 KB |  |
| fusion-fed-aot-11 | 16.8.1 | 5,036 | 5,124 | 4,982 | 1.1% | 97 MB | 19.7 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 4,945 | 5,028 | 4,911 | 0.9% | 126 MB | 26.0 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,768 | 4,803 | 4,702 | 0.9% | 2,296 MB | 493.0 KB |  |
| hive-router | v0.3.26 | 4,561 | 4,687 | 4,544 | 1.3% | 167 MB | 37.4 KB |  |
| hive-router-nightly | v0.3.26-nightly.839faefe | 4,546 | 4,582 | 4,527 | 0.5% | 170 MB | 38.2 KB |  |
| caliban | 3.2.1 | 1,719 | 1,721 | 1,696 | 0.6% | 11,079 MB | 6,599.5 KB |  |
| cosmo | 0.382.0 | 1,340 | 1,342 | 1,338 | 0.1% | 681 MB | 520.7 KB |  |
| hive-gateway-router-runtime | 3.0.1 | 567 | 569 | 562 | 0.5% | 2,785 MB | 5,029.8 KB |  |
| hive-gateway | 3.0.1 | 287 | 288 | 283 | 0.7% | 3,245 MB | 11,577.6 KB |  |
| apollo-gateway | 2.14.5 | 243 | 243 | 241 | 0.4% | 2,353 MB | 9,916.3 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (2495 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.0-nightly.9b2d82f2 | — | — | — | — | — | — | non-compatible response (2087 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (276412 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 939390      ✗ 0     
     data_received..................: 28 GB   453 MB/s
     data_sent......................: 377 MB  6.2 MB/s
     http_req_blocked...............: avg=71.71µs  min=761ns    med=2.04µs  max=139.18ms p(90)=3.5µs    p(95)=4.52µs   p(99.9)=28.6ms  
     http_req_connecting............: avg=68.54µs  min=0s       med=0s      max=139.12ms p(90)=0s       p(95)=0s       p(99.9)=27.96ms 
     http_req_duration..............: avg=42.79ms  min=554.84µs med=36.76ms max=281.55ms p(90)=87.59ms  p(95)=108.28ms p(99.9)=165.22ms
       { expected_response:true }...: avg=42.79ms  min=554.84µs med=36.76ms max=281.55ms p(90)=87.59ms  p(95)=108.28ms p(99.9)=165.22ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 314130
     http_req_receiving.............: avg=371.82µs min=21.57µs  med=52.2µs  max=230.27ms p(90)=187.25µs p(95)=322.26µs p(99.9)=49.63ms 
     http_req_sending...............: avg=171.1µs  min=3.98µs   med=8.44µs  max=236.01ms p(90)=15.43µs  p(95)=104.27µs p(99.9)=30.3ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.24ms  min=520.97µs med=36.35ms max=281.41ms p(90)=86.42ms  p(95)=106.79ms p(99.9)=157.09ms
     http_reqs......................: 314130  5171.834365/s
     iteration_duration.............: avg=45.48ms  min=814.39µs med=37.84ms max=395.42ms p(90)=95.28ms  p(95)=118.57ms p(99.9)=202.81ms
     iterations.....................: 313130  5155.370371/s
     success_rate...................: 100.00% ✓ 313130      ✗ 0     
     vus............................: 90      min=50        max=496 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 926412      ✗ 0     
     data_received..................: 27 GB   446 MB/s
     data_sent......................: 372 MB  6.1 MB/s
     http_req_blocked...............: avg=71.54µs  min=762ns    med=2.06µs  max=154.9ms  p(90)=3.55µs   p(95)=4.6µs    p(99.9)=27.45ms 
     http_req_connecting............: avg=68.34µs  min=0s       med=0s      max=154.84ms p(90)=0s       p(95)=0s       p(99.9)=27.04ms 
     http_req_duration..............: avg=43.71ms  min=604.9µs  med=37.33ms max=298.85ms p(90)=89.95ms  p(95)=111.26ms p(99.9)=166.28ms
       { expected_response:true }...: avg=43.71ms  min=604.9µs  med=37.33ms max=298.85ms p(90)=89.95ms  p(95)=111.26ms p(99.9)=166.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 309804
     http_req_receiving.............: avg=362.57µs min=22.44µs  med=51.9µs  max=246.1ms  p(90)=187.69µs p(95)=325.51µs p(99.9)=48.53ms 
     http_req_sending...............: avg=170.35µs min=3.88µs   med=8.38µs  max=246.06ms p(90)=15.47µs  p(95)=104.66µs p(99.9)=31.96ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.18ms  min=560.06µs med=36.95ms max=298.36ms p(90)=88.65ms  p(95)=109.68ms p(99.9)=160.88ms
     http_reqs......................: 309804  5096.254724/s
     iteration_duration.............: avg=46.12ms  min=1.02ms   med=38.37ms max=347.62ms p(90)=97.34ms  p(95)=119.69ms p(99.9)=191.13ms
     iterations.....................: 308804  5079.804792/s
     success_rate...................: 100.00% ✓ 308804      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 919464      ✗ 0     
     data_received..................: 27 GB   443 MB/s
     data_sent......................: 369 MB  6.1 MB/s
     http_req_blocked...............: avg=78.79µs  min=821ns    med=2.41µs  max=171.19ms p(90)=3.8µs    p(95)=4.81µs   p(99.9)=30.78ms 
     http_req_connecting............: avg=74.21µs  min=0s       med=0s      max=171.14ms p(90)=0s       p(95)=0s       p(99.9)=29.82ms 
     http_req_duration..............: avg=43.49ms  min=580.62µs med=37.17ms max=306.43ms p(90)=89.74ms  p(95)=111.25ms p(99.9)=169.54ms
       { expected_response:true }...: avg=43.49ms  min=580.62µs med=37.17ms max=306.43ms p(90)=89.74ms  p(95)=111.25ms p(99.9)=169.54ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 307488
     http_req_receiving.............: avg=380.56µs min=24.76µs  med=52.61µs max=156.98ms p(90)=195.93µs p(95)=336.1µs  p(99.9)=48.7ms  
     http_req_sending...............: avg=173.58µs min=4.01µs   med=8.62µs  max=186.16ms p(90)=15.66µs  p(95)=109.2µs  p(99.9)=30.9ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.94ms  min=542.42µs med=36.76ms max=306.25ms p(90)=88.47ms  p(95)=109.74ms p(99.9)=163.16ms
     http_reqs......................: 307488  5061.618337/s
     iteration_duration.............: avg=46.47ms  min=886.42µs med=38.52ms max=331.73ms p(90)=98.19ms  p(95)=122.19ms p(99.9)=206.14ms
     iterations.....................: 306488  5045.157148/s
     success_rate...................: 100.00% ✓ 306488      ✗ 0     
     vus............................: 91      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 915657      ✗ 0     
     data_received..................: 27 GB   441 MB/s
     data_sent......................: 368 MB  6.1 MB/s
     http_req_blocked...............: avg=77.46µs  min=812ns    med=2.43µs  max=213.79ms p(90)=3.78µs   p(95)=4.78µs   p(99.9)=31.26ms 
     http_req_connecting............: avg=73.49µs  min=0s       med=0s      max=213.73ms p(90)=0s       p(95)=0s       p(99.9)=30.23ms 
     http_req_duration..............: avg=43.5ms   min=575.71µs med=37.64ms max=257.63ms p(90)=89.3ms   p(95)=109.68ms p(99.9)=169.82ms
       { expected_response:true }...: avg=43.5ms   min=575.71µs med=37.64ms max=257.63ms p(90)=89.3ms   p(95)=109.68ms p(99.9)=169.82ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 306219
     http_req_receiving.............: avg=397.05µs min=22.79µs  med=53.44µs max=169.57ms p(90)=197.74µs p(95)=334.99µs p(99.9)=51.01ms 
     http_req_sending...............: avg=173.75µs min=3.96µs   med=8.78µs  max=211.49ms p(90)=15.47µs  p(95)=106.87µs p(99.9)=30.61ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.93ms  min=533.34µs med=37.23ms max=236.02ms p(90)=87.99ms  p(95)=108.17ms p(99.9)=159.65ms
     http_reqs......................: 306219  5039.295403/s
     iteration_duration.............: avg=46.66ms  min=913.08µs med=39.01ms max=316.1ms  p(90)=97.87ms  p(95)=122.19ms p(99.9)=213.6ms 
     iterations.....................: 305219  5022.838895/s
     success_rate...................: 100.00% ✓ 305219      ✗ 0     
     vus............................: 91      min=50        max=498 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 915204      ✗ 0     
     data_received..................: 27 GB   441 MB/s
     data_sent......................: 368 MB  6.1 MB/s
     http_req_blocked...............: avg=76.45µs  min=801ns    med=2.36µs  max=146.59ms p(90)=3.81µs   p(95)=4.88µs   p(99.9)=31.67ms 
     http_req_connecting............: avg=72.76µs  min=0s       med=0s      max=146.44ms p(90)=0s       p(95)=0s       p(99.9)=31.19ms 
     http_req_duration..............: avg=43.76ms  min=604.8µs  med=37.45ms max=371.2ms  p(90)=90.86ms  p(95)=113.1ms  p(99.9)=166.93ms
       { expected_response:true }...: avg=43.76ms  min=604.8µs  med=37.45ms max=371.2ms  p(90)=90.86ms  p(95)=113.1ms  p(99.9)=166.93ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 306068
     http_req_receiving.............: avg=389.56µs min=22.26µs  med=52.83µs max=229.62ms p(90)=197.66µs p(95)=337.77µs p(99.9)=49.58ms 
     http_req_sending...............: avg=178.87µs min=3.93µs   med=8.77µs  max=246.05ms p(90)=15.96µs  p(95)=109.69µs p(99.9)=32.2ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.19ms  min=566.5µs  med=37.03ms max=292.1ms  p(90)=89.59ms  p(95)=111.51ms p(99.9)=161.75ms
     http_reqs......................: 306068  5036.161001/s
     iteration_duration.............: avg=46.68ms  min=969.81µs med=38.66ms max=371.4ms  p(90)=99.36ms  p(95)=123.63ms p(99.9)=212.59ms
     iterations.....................: 305068  5019.706615/s
     success_rate...................: 100.00% ✓ 305068      ✗ 0     
     vus............................: 92      min=50        max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 898722      ✗ 0     
     data_received..................: 26 GB   433 MB/s
     data_sent......................: 361 MB  5.9 MB/s
     http_req_blocked...............: avg=77.62µs  min=861ns    med=2.57µs  max=151.06ms p(90)=4.02µs   p(95)=5.09µs   p(99.9)=32.04ms 
     http_req_connecting............: avg=74.25µs  min=0s       med=0s      max=151ms    p(90)=0s       p(95)=0s       p(99.9)=31.87ms 
     http_req_duration..............: avg=44.52ms  min=609.16µs med=38.41ms max=240.03ms p(90)=90.93ms  p(95)=112.82ms p(99.9)=167.75ms
       { expected_response:true }...: avg=44.52ms  min=609.16µs med=38.41ms max=240.03ms p(90)=90.93ms  p(95)=112.82ms p(99.9)=167.75ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 300574
     http_req_receiving.............: avg=414.51µs min=24.03µs  med=53.88µs max=146.06ms p(90)=195.22µs p(95)=335.19µs p(99.9)=58.74ms 
     http_req_sending...............: avg=175.38µs min=4.04µs   med=9.27µs  max=98.67ms  p(90)=16.19µs  p(95)=109.58µs p(99.9)=31.5ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.93ms  min=563.5µs  med=38.01ms max=238.71ms p(90)=89.57ms  p(95)=110.94ms p(99.9)=163.62ms
     http_reqs......................: 300574  4945.700711/s
     iteration_duration.............: avg=47.54ms  min=933.97µs med=39.85ms max=403.8ms  p(90)=98.98ms  p(95)=123.72ms p(99.9)=210.94ms
     iterations.....................: 299574  4929.246525/s
     success_rate...................: 100.00% ✓ 299574      ✗ 0     
     vus............................: 92      min=50        max=500 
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

     checks.........................: 100.00% ✓ 866727      ✗ 0     
     data_received..................: 25 GB   417 MB/s
     data_sent......................: 348 MB  5.7 MB/s
     http_req_blocked...............: avg=69.17µs  min=802ns    med=2.37µs  max=165.56ms p(90)=4µs      p(95)=5.07µs   p(99.9)=23.91ms 
     http_req_connecting............: avg=65.35µs  min=0s       med=0s      max=165.47ms p(90)=0s       p(95)=0s       p(99.9)=23.43ms 
     http_req_duration..............: avg=47.09ms  min=618.54µs med=38.52ms max=324.87ms p(90)=100.34ms p(95)=124.6ms  p(99.9)=182ms   
       { expected_response:true }...: avg=47.09ms  min=618.54µs med=38.52ms max=324.87ms p(90)=100.34ms p(95)=124.6ms  p(99.9)=182ms   
     http_req_failed................: 0.00%   ✓ 0           ✗ 289909
     http_req_receiving.............: avg=345.64µs min=25.28µs  med=53.35µs max=223.26ms p(90)=207.72µs p(95)=364.54µs p(99.9)=44.92ms 
     http_req_sending...............: avg=154.67µs min=4.06µs   med=9.09µs  max=199.09ms p(90)=16.48µs  p(95)=116.44µs p(99.9)=28.28ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.59ms  min=578.67µs med=38.18ms max=253.1ms  p(90)=99.18ms  p(95)=123.2ms  p(99.9)=178.53ms
     http_reqs......................: 289909  4768.566653/s
     iteration_duration.............: avg=49.3ms   min=1.13ms   med=39.65ms max=347.58ms p(90)=106.06ms p(95)=132.45ms p(99.9)=215.21ms
     iterations.....................: 288909  4752.118158/s
     success_rate...................: 100.00% ✓ 288909      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 830268      ✗ 0     
     data_received..................: 24 GB   399 MB/s
     data_sent......................: 334 MB  5.5 MB/s
     http_req_blocked...............: avg=71.75µs  min=982ns    med=2.65µs  max=153.49ms p(90)=4.26µs   p(95)=5.49µs   p(99.9)=26.83ms 
     http_req_connecting............: avg=67.71µs  min=0s       med=0s      max=136.92ms p(90)=0s       p(95)=0s       p(99.9)=26.66ms 
     http_req_duration..............: avg=49.66ms  min=708.84µs med=42.1ms  max=312.08ms p(90)=104.41ms p(95)=130.12ms p(99.9)=186.69ms
       { expected_response:true }...: avg=49.66ms  min=708.84µs med=42.1ms  max=312.08ms p(90)=104.41ms p(95)=130.12ms p(99.9)=186.69ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 277756
     http_req_receiving.............: avg=340.04µs min=23.56µs  med=54.83µs max=140.55ms p(90)=221.48µs p(95)=382.86µs p(99.9)=47.93ms 
     http_req_sending...............: avg=163.15µs min=3.89µs   med=9.3µs   max=302.47ms p(90)=17.58µs  p(95)=124.42µs p(99.9)=29.71ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=49.16ms  min=658.69µs med=41.77ms max=311.65ms p(90)=103.12ms p(95)=128.93ms p(99.9)=182.27ms
     http_reqs......................: 277756  4561.72277/s
     iteration_duration.............: avg=51.47ms  min=1.19ms   med=42.93ms max=345.96ms p(90)=108.8ms  p(95)=136.04ms p(99.9)=207.2ms 
     iterations.....................: 276756  4545.299281/s
     success_rate...................: 100.00% ✓ 276756      ✗ 0     
     vus............................: 52      min=0         max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 827784      ✗ 0     
     data_received..................: 24 GB   398 MB/s
     data_sent......................: 333 MB  5.5 MB/s
     http_req_blocked...............: avg=68.85µs min=902ns    med=2.63µs  max=125.77ms p(90)=4.23µs   p(95)=5.44µs   p(99.9)=27.28ms 
     http_req_connecting............: avg=64.72µs min=0s       med=0s      max=125.49ms p(90)=0s       p(95)=0s       p(99.9)=27.06ms 
     http_req_duration..............: avg=49.58ms min=718.51µs med=41.23ms max=288.95ms p(90)=104.4ms  p(95)=130.18ms p(99.9)=185.59ms
       { expected_response:true }...: avg=49.58ms min=718.51µs med=41.23ms max=288.95ms p(90)=104.4ms  p(95)=130.18ms p(99.9)=185.59ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 276928
     http_req_receiving.............: avg=354.4µs min=24.97µs  med=55.37µs max=145.08ms p(90)=218.86µs p(95)=385.57µs p(99.9)=48.49ms 
     http_req_sending...............: avg=158.5µs min=4.17µs   med=9.26µs  max=201.6ms  p(90)=17.46µs  p(95)=122.53µs p(99.9)=28.14ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=49.06ms min=658.08µs med=40.9ms  max=261.02ms p(90)=103.06ms p(95)=128.87ms p(99.9)=180.21ms
     http_reqs......................: 276928  4546.575154/s
     iteration_duration.............: avg=51.63ms min=1.21ms   med=42.42ms max=341.95ms p(90)=108.93ms p(95)=136.87ms p(99.9)=214.88ms
     iterations.....................: 275928  4530.157257/s
     success_rate...................: 100.00% ✓ 275928      ✗ 0     
     vus............................: 53      min=0         max=499 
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

     checks.........................: 100.00% ✓ 316542      ✗ 0     
     data_received..................: 9.3 GB  150 MB/s
     data_sent......................: 128 MB  2.1 MB/s
     http_req_blocked...............: avg=8.78µs   min=1.22µs med=3.33µs   max=30.4ms   p(90)=5.33µs   p(95)=6.5µs    p(99.9)=747.62µs
     http_req_connecting............: avg=4.51µs   min=0s     med=0s       max=30.31ms  p(90)=0s       p(95)=0s       p(99.9)=613.41µs
     http_req_duration..............: avg=133.72ms min=1.62ms med=107.43ms max=780.82ms p(90)=284.84ms p(95)=341.38ms p(99.9)=582.77ms
       { expected_response:true }...: avg=133.72ms min=1.62ms med=107.43ms max=780.82ms p(90)=284.84ms p(95)=341.38ms p(99.9)=582.77ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 106514
     http_req_receiving.............: avg=93.79µs  min=28.9µs med=61.66µs  max=22.72ms  p(90)=107.29µs p(95)=172.8µs  p(99.9)=3.49ms  
     http_req_sending...............: avg=50.55µs  min=4.89µs med=12.98µs  max=121.19ms p(90)=20.82µs  p(95)=36.9µs   p(99.9)=5.75ms  
     http_req_tls_handshaking.......: avg=0s       min=0s     med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=133.58ms min=1.56ms med=107.3ms  max=780.74ms p(90)=284.74ms p(95)=341.23ms p(99.9)=582.71ms
     http_reqs......................: 106514  1719.327068/s
     iteration_duration.............: avg=135.27ms min=5.71ms med=109.15ms max=781.06ms p(90)=286.09ms p(95)=342.5ms  p(99.9)=583.48ms
     iterations.....................: 105514  1703.185274/s
     success_rate...................: 100.00% ✓ 105514      ✗ 0     
     vus............................: 55      min=0         max=499 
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

     checks.........................: 100.00% ✓ 247263      ✗ 0    
     data_received..................: 7.3 GB  117 MB/s
     data_sent......................: 100 MB  1.6 MB/s
     http_req_blocked...............: avg=4.97µs   min=1.1µs   med=2.64µs   max=6.02ms   p(90)=4.29µs   p(95)=5.21µs   p(99.9)=332.58µs
     http_req_connecting............: avg=1.6µs    min=0s      med=0s       max=5.28ms   p(90)=0s       p(95)=0s       p(99.9)=292.04µs
     http_req_duration..............: avg=170.96ms min=1.81ms  med=170.14ms max=459.68ms p(90)=322.55ms p(95)=344.73ms p(99.9)=413.82ms
       { expected_response:true }...: avg=170.96ms min=1.81ms  med=170.14ms max=459.68ms p(90)=322.55ms p(95)=344.73ms p(99.9)=413.82ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 83421
     http_req_receiving.............: avg=78.15µs  min=27.82µs med=60.13µs  max=146.79ms p(90)=97.43µs  p(95)=114.13µs p(99.9)=1.41ms  
     http_req_sending...............: avg=28.42µs  min=4.49µs  med=10.78µs  max=74.91ms  p(90)=16.42µs  p(95)=19.83µs  p(99.9)=3.28ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=170.85ms min=1.73ms  med=170.02ms max=459.61ms p(90)=322.44ms p(95)=344.61ms p(99.9)=413.75ms
     http_reqs......................: 83421   1340.66531/s
     iteration_duration.............: avg=173.26ms min=3.64ms  med=172.86ms max=459.89ms p(90)=323.28ms p(95)=345.21ms p(99.9)=414.23ms
     iterations.....................: 82421   1324.594233/s
     success_rate...................: 100.00% ✓ 82421       ✗ 0    
     vus............................: 67      min=0         max=496
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 105888     ✗ 0    
     data_received..................: 3.2 GB  50 MB/s
     data_sent......................: 44 MB   681 kB/s
     http_req_blocked...............: avg=8.24µs   min=961ns   med=2.56µs   max=10.25ms  p(90)=4.25µs   p(95)=5.15µs   p(99.9)=1.44ms  
     http_req_connecting............: avg=4.76µs   min=0s      med=0s       max=10.05ms  p(90)=0s       p(95)=0s       p(99.9)=1.41ms  
     http_req_duration..............: avg=395.13ms min=3.1ms   med=363.49ms max=1.76s    p(90)=789.46ms p(95)=856.02ms p(99.9)=1.32s   
       { expected_response:true }...: avg=395.13ms min=3.1ms   med=363.49ms max=1.76s    p(90)=789.46ms p(95)=856.02ms p(99.9)=1.32s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 36296
     http_req_receiving.............: avg=76.49µs  min=28.47µs med=66.74µs  max=9.07ms   p(90)=103.43µs p(95)=117.49µs p(99.9)=922.29µs
     http_req_sending...............: avg=26.39µs  min=4.6µs   med=11.84µs  max=106.57ms p(90)=18.82µs  p(95)=21.08µs  p(99.9)=2.3ms   
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=395.03ms min=3.02ms  med=363.42ms max=1.76s    p(90)=789.4ms  p(95)=855.9ms  p(99.9)=1.32s   
     http_reqs......................: 36296   567.516098/s
     iteration_duration.............: avg=406.55ms min=13.85ms med=376.73ms max=1.76s    p(90)=793.22ms p(95)=858.51ms p(99.9)=1.32s   
     iterations.....................: 35296   551.880323/s
     success_rate...................: 100.00% ✓ 35296      ✗ 0    
     vus............................: 55      min=0        max=499
     vus_max........................: 500     min=500      max=500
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

     checks.........................: 100.00% ✓ 54540      ✗ 0    
     data_received..................: 1.7 GB  25 MB/s
     data_sent......................: 23 MB   345 kB/s
     http_req_blocked...............: avg=12.42µs  min=1.12µs  med=3.03µs   max=14.6ms  p(90)=4.63µs   p(95)=5.76µs   p(99.9)=1.89ms
     http_req_connecting............: avg=8µs      min=0s      med=0s       max=14.52ms p(90)=0s       p(95)=0s       p(99.9)=1.87ms
     http_req_duration..............: avg=755.51ms min=5.04ms  med=679.7ms  max=3.73s   p(90)=1.5s     p(95)=1.67s    p(99.9)=2.91s 
       { expected_response:true }...: avg=755.51ms min=5.04ms  med=679.7ms  max=3.73s   p(90)=1.5s     p(95)=1.67s    p(99.9)=2.91s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 19180
     http_req_receiving.............: avg=88.96µs  min=30.95µs med=81.05µs  max=22.37ms p(90)=115.94µs p(95)=129.24µs p(99.9)=1.24ms
     http_req_sending...............: avg=28.67µs  min=5.37µs  med=15.08µs  max=74.49ms p(90)=19.9µs   p(95)=22.62µs  p(99.9)=2.78ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=755.39ms min=4.89ms  med=679.59ms max=3.73s   p(90)=1.5s     p(95)=1.67s    p(99.9)=2.91s 
     http_reqs......................: 19180   287.352285/s
     iteration_duration.............: avg=797.14ms min=58.26ms med=730.87ms max=3.73s   p(90)=1.52s    p(95)=1.68s    p(99.9)=2.93s 
     iterations.....................: 18180   272.370414/s
     success_rate...................: 100.00% ✓ 18180      ✗ 0    
     vus............................: 92      min=0        max=500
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

     checks.........................: 100.00% ✓ 46776      ✗ 0    
     data_received..................: 1.5 GB  21 MB/s
     data_sent......................: 20 MB   292 kB/s
     http_req_blocked...............: avg=14.95µs  min=1.28µs  med=3.44µs   max=12.42ms  p(90)=5.11µs   p(95)=6.5µs    p(99.9)=2.21ms  
     http_req_connecting............: avg=9.84µs   min=0s      med=0s       max=12.36ms  p(90)=0s       p(95)=0s       p(99.9)=2.19ms  
     http_req_duration..............: avg=873.91ms min=7.38ms  med=792.76ms max=2.89s    p(90)=1.78s    p(95)=1.91s    p(99.9)=2.45s   
       { expected_response:true }...: avg=873.91ms min=7.38ms  med=792.76ms max=2.89s    p(90)=1.78s    p(95)=1.91s    p(99.9)=2.45s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 16592
     http_req_receiving.............: avg=96.72µs  min=35.72µs med=86.15µs  max=78.53ms  p(90)=123.44µs p(95)=139.43µs p(99.9)=889.06µs
     http_req_sending...............: avg=47.94µs  min=5.28µs  med=16.35µs  max=102.25ms p(90)=21.85µs  p(95)=25.39µs  p(99.9)=3.58ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=873.76ms min=7.3ms   med=792.68ms max=2.89s    p(90)=1.78s    p(95)=1.91s    p(99.9)=2.45s   
     http_reqs......................: 16592   243.004198/s
     iteration_duration.............: avg=929.93ms min=62.86ms med=867.95ms max=2.9s     p(90)=1.79s    p(95)=1.91s    p(99.9)=2.47s   
     iterations.....................: 15592   228.358332/s
     success_rate...................: 100.00% ✓ 15592      ✗ 0    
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

