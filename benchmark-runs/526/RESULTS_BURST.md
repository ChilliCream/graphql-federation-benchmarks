## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-fed-net-11 | 16.8.2 | 5,134 | 5,150 | 5,022 | 1.0% | 361 MB | 72.1 KB |  |
| fusion-net-11 | 16.8.2 | 5,080 | 5,090 | 5,010 | 0.7% | 365 MB | 73.6 KB |  |
| fusion-aot-11 | 16.8.2 | 5,044 | 5,058 | 5,021 | 0.3% | 102 MB | 20.7 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 5,023 | 5,035 | 4,996 | 0.3% | 100 MB | 20.4 KB |  |
| nitro-router-fed | 16.8.2 | 4,982 | 5,106 | 4,967 | 1.2% | 124 MB | 25.5 KB |  |
| nitro-router | 16.8.2 | 4,973 | 5,008 | 4,966 | 0.4% | 134 MB | 27.6 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,865 | 4,868 | 4,849 | 0.2% | 2,319 MB | 488.0 KB |  |
| hive-router-nightly | v0.3.27-nightly.4301bc25 | 4,776 | 4,784 | 4,702 | 0.7% | 127 MB | 27.2 KB |  |
| hive-router | v0.3.27 | 4,572 | 4,610 | 4,561 | 0.4% | 121 MB | 27.1 KB |  |
| caliban | 3.2.1 | 1,749 | 1,753 | 1,728 | 0.6% | 11,224 MB | 6,571.3 KB |  |
| cosmo | 0.382.0 | 1,390 | 1,391 | 1,389 | 0.1% | 570 MB | 420.0 KB |  |
| hive-gateway-router-runtime | 3.0.1 | 553 | 555 | 549 | 0.5% | 2,791 MB | 5,168.1 KB |  |
| hive-gateway | 3.0.1 | 295 | 297 | 293 | 0.5% | 3,248 MB | 11,275.9 KB |  |
| apollo-gateway | 2.14.5 | 239 | 240 | 238 | 0.3% | 2,382 MB | 10,204.3 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (1881 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.951e41e1 | — | — | — | — | — | — | non-compatible response (4289 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (295127 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 932922      ✗ 0     
     data_received..................: 27 GB   449 MB/s
     data_sent......................: 375 MB  6.2 MB/s
     http_req_blocked...............: avg=76.24µs  min=811ns    med=2.19µs  max=156.35ms p(90)=3.6µs    p(95)=4.61µs   p(99.9)=30.39ms 
     http_req_connecting............: avg=72.88µs  min=0s       med=0s      max=156.23ms p(90)=0s       p(95)=0s       p(99.9)=30.15ms 
     http_req_duration..............: avg=42.84ms  min=563.99µs med=36.52ms max=318ms    p(90)=88.02ms  p(95)=108.84ms p(99.9)=164.08ms
       { expected_response:true }...: avg=42.84ms  min=563.99µs med=36.52ms max=318ms    p(90)=88.02ms  p(95)=108.84ms p(99.9)=164.08ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 311974
     http_req_receiving.............: avg=385.89µs min=24.68µs  med=52.01µs max=135.7ms  p(90)=193.86µs p(95)=325.89µs p(99.9)=52.52ms 
     http_req_sending...............: avg=164.29µs min=3.84µs   med=8.51µs  max=139.03ms p(90)=15.41µs  p(95)=105.24µs p(99.9)=29.31ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.29ms  min=528.46µs med=36.07ms max=317.71ms p(90)=86.81ms  p(95)=107.38ms p(99.9)=155.15ms
     http_reqs......................: 311974  5134.319676/s
     iteration_duration.............: avg=45.8ms   min=861.42µs med=38.03ms max=332.57ms p(90)=96ms     p(95)=119.43ms p(99.9)=197.09ms
     iterations.....................: 310974  5117.862151/s
     success_rate...................: 100.00% ✓ 310974      ✗ 0     
     vus............................: 90      min=50        max=497 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 923220      ✗ 0     
     data_received..................: 27 GB   445 MB/s
     data_sent......................: 371 MB  6.1 MB/s
     http_req_blocked...............: avg=76.35µs  min=771ns    med=2.13µs  max=159.16ms p(90)=3.61µs   p(95)=4.66µs   p(99.9)=29.88ms 
     http_req_connecting............: avg=72.79µs  min=0s       med=0s      max=159.05ms p(90)=0s       p(95)=0s       p(99.9)=29.47ms 
     http_req_duration..............: avg=43.78ms  min=571.69µs med=37.72ms max=263.07ms p(90)=89.4ms   p(95)=109.89ms p(99.9)=166.31ms
       { expected_response:true }...: avg=43.78ms  min=571.69µs med=37.72ms max=263.07ms p(90)=89.4ms   p(95)=109.89ms p(99.9)=166.31ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 308740
     http_req_receiving.............: avg=385.43µs min=24.88µs  med=53.05µs max=184.91ms p(90)=190.82µs p(95)=323.56µs p(99.9)=49.31ms 
     http_req_sending...............: avg=163.97µs min=3.82µs   med=8.77µs  max=118.54ms p(90)=15.34µs  p(95)=102.34µs p(99.9)=29.52ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.23ms  min=530.01µs med=37.32ms max=241.8ms  p(90)=88.22ms  p(95)=108.41ms p(99.9)=162.02ms
     http_reqs......................: 308740  5080.606645/s
     iteration_duration.............: avg=46.28ms  min=900.46µs med=38.82ms max=337.29ms p(90)=96.6ms   p(95)=118.87ms p(99.9)=195.68ms
     iterations.....................: 307740  5064.150706/s
     success_rate...................: 100.00% ✓ 307740      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 916263      ✗ 0     
     data_received..................: 27 GB   441 MB/s
     data_sent......................: 368 MB  6.1 MB/s
     http_req_blocked...............: avg=75.74µs  min=911ns    med=2.56µs  max=148.78ms p(90)=3.91µs   p(95)=4.95µs   p(99.9)=30.79ms 
     http_req_connecting............: avg=72.19µs  min=0s       med=0s      max=148.7ms  p(90)=0s       p(95)=0s       p(99.9)=30.46ms 
     http_req_duration..............: avg=43.59ms  min=568.09µs med=37.17ms max=314.76ms p(90)=89.16ms  p(95)=112.19ms p(99.9)=166.51ms
       { expected_response:true }...: avg=43.59ms  min=568.09µs med=37.17ms max=314.76ms p(90)=89.16ms  p(95)=112.19ms p(99.9)=166.51ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 306421
     http_req_receiving.............: avg=364.53µs min=24.89µs  med=52.51µs max=188.97ms p(90)=194.41µs p(95)=333.63µs p(99.9)=47.5ms  
     http_req_sending...............: avg=171.96µs min=3.94µs   med=8.94µs  max=154.98ms p(90)=16.08µs  p(95)=109.77µs p(99.9)=31.62ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.05ms  min=532.89µs med=36.76ms max=302.05ms p(90)=87.89ms  p(95)=110.71ms p(99.9)=161.42ms
     http_reqs......................: 306421  5044.588286/s
     iteration_duration.............: avg=46.63ms  min=890.97µs med=38.52ms max=334.16ms p(90)=98.24ms  p(95)=122.84ms p(99.9)=209.18ms
     iterations.....................: 305421  5028.125354/s
     success_rate...................: 100.00% ✓ 305421      ✗ 0     
     vus............................: 91      min=50        max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 912822      ✗ 0     
     data_received..................: 27 GB   440 MB/s
     data_sent......................: 367 MB  6.0 MB/s
     http_req_blocked...............: avg=77.16µs  min=832ns    med=2.49µs  max=151.39ms p(90)=3.86µs   p(95)=4.88µs   p(99.9)=29.6ms  
     http_req_connecting............: avg=73.08µs  min=0s       med=0s      max=151.32ms p(90)=0s       p(95)=0s       p(99.9)=28.95ms 
     http_req_duration..............: avg=43.92ms  min=596.05µs med=37.65ms max=316.22ms p(90)=90.92ms  p(95)=111.83ms p(99.9)=167.29ms
       { expected_response:true }...: avg=43.92ms  min=596.05µs med=37.65ms max=316.22ms p(90)=90.92ms  p(95)=111.83ms p(99.9)=167.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 305274
     http_req_receiving.............: avg=377.56µs min=22.2µs   med=53µs    max=142.05ms p(90)=197.67µs p(95)=338.93µs p(99.9)=50.66ms 
     http_req_sending...............: avg=176.72µs min=3.89µs   med=8.86µs  max=117.79ms p(90)=16.18µs  p(95)=110.57µs p(99.9)=32.2ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.37ms  min=555.12µs med=37.2ms  max=315.95ms p(90)=89.59ms  p(95)=110.33ms p(99.9)=162.5ms 
     http_reqs......................: 305274  5023.169937/s
     iteration_duration.............: avg=46.81ms  min=912.55µs med=39.01ms max=353.52ms p(90)=98.76ms  p(95)=122.19ms p(99.9)=194.71ms
     iterations.....................: 304274  5006.71531/s
     success_rate...................: 100.00% ✓ 304274      ✗ 0     
     vus............................: 91      min=50        max=498 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 905592      ✗ 0     
     data_received..................: 27 GB   436 MB/s
     data_sent......................: 364 MB  6.0 MB/s
     http_req_blocked...............: avg=78.08µs  min=811ns    med=2.64µs  max=159.47ms p(90)=3.98µs   p(95)=5.03µs   p(99.9)=32.49ms 
     http_req_connecting............: avg=74.26µs  min=0s       med=0s      max=159.41ms p(90)=0s       p(95)=0s       p(99.9)=32.19ms 
     http_req_duration..............: avg=44.51ms  min=613.96µs med=38.55ms max=286.11ms p(90)=91ms     p(95)=112.29ms p(99.9)=172.43ms
       { expected_response:true }...: avg=44.51ms  min=613.96µs med=38.55ms max=286.11ms p(90)=91ms     p(95)=112.29ms p(99.9)=172.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 302864
     http_req_receiving.............: avg=394.44µs min=23.86µs  med=53.5µs  max=125.09ms p(90)=198.34µs p(95)=340.48µs p(99.9)=54.14ms 
     http_req_sending...............: avg=172.8µs  min=3.94µs   med=9.17µs  max=109.12ms p(90)=16.06µs  p(95)=111.32µs p(99.9)=31.68ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.94ms  min=568.77µs med=38.15ms max=285.73ms p(90)=89.75ms  p(95)=110.82ms p(99.9)=164.09ms
     http_reqs......................: 302864  4982.317006/s
     iteration_duration.............: avg=47.18ms  min=954.7µs  med=39.56ms max=338.95ms p(90)=99.07ms  p(95)=122.5ms  p(99.9)=205.33ms
     iterations.....................: 301864  4965.866332/s
     success_rate...................: 100.00% ✓ 301864      ✗ 0     
     vus............................: 93      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 903537      ✗ 0     
     data_received..................: 26 GB   435 MB/s
     data_sent......................: 363 MB  6.0 MB/s
     http_req_blocked...............: avg=78.48µs  min=941ns    med=2.54µs  max=154.24ms p(90)=3.88µs   p(95)=4.9µs    p(99.9)=29.93ms 
     http_req_connecting............: avg=74.22µs  min=0s       med=0s      max=154.13ms p(90)=0s       p(95)=0s       p(99.9)=28.94ms 
     http_req_duration..............: avg=44.82ms  min=591.25µs med=38.16ms max=312.45ms p(90)=92.42ms  p(95)=115.92ms p(99.9)=174.82ms
       { expected_response:true }...: avg=44.82ms  min=591.25µs med=38.16ms max=312.45ms p(90)=92.42ms  p(95)=115.92ms p(99.9)=174.82ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 302179
     http_req_receiving.............: avg=393.75µs min=25.89µs  med=53.19µs max=144.25ms p(90)=200.38µs p(95)=342.72µs p(99.9)=52.58ms 
     http_req_sending...............: avg=172.47µs min=3.84µs   med=8.84µs  max=250.91ms p(90)=15.94µs  p(95)=111.44µs p(99.9)=30.71ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=44.25ms  min=546.95µs med=37.73ms max=311.9ms  p(90)=91.02ms  p(95)=114.41ms p(99.9)=168.86ms
     http_reqs......................: 302179  4973.398606/s
     iteration_duration.............: avg=47.28ms  min=943.1µs  med=39.28ms max=338.78ms p(90)=100.28ms p(95)=124.94ms p(99.9)=200.78ms
     iterations.....................: 301179  4956.940154/s
     success_rate...................: 100.00% ✓ 301179      ✗ 0     
     vus............................: 92      min=50        max=499 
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

     checks.........................: 100.00% ✓ 884412      ✗ 0     
     data_received..................: 26 GB   425 MB/s
     data_sent......................: 355 MB  5.8 MB/s
     http_req_blocked...............: avg=71.6µs   min=811ns    med=2.16µs  max=139.02ms p(90)=3.79µs   p(95)=4.87µs   p(99.9)=26.79ms 
     http_req_connecting............: avg=68.1µs   min=0s       med=0s      max=138.97ms p(90)=0s       p(95)=0s       p(99.9)=26.67ms 
     http_req_duration..............: avg=45.79ms  min=617.5µs  med=38.74ms max=288.04ms p(90)=95.56ms  p(95)=118.12ms p(99.9)=179.23ms
       { expected_response:true }...: avg=45.79ms  min=617.5µs  med=38.74ms max=288.04ms p(90)=95.56ms  p(95)=118.12ms p(99.9)=179.23ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 295804
     http_req_receiving.............: avg=352.13µs min=21.38µs  med=52.49µs max=141.87ms p(90)=201.95µs p(95)=352.2µs  p(99.9)=46.91ms 
     http_req_sending...............: avg=166.48µs min=3.99µs   med=8.99µs  max=102.2ms  p(90)=16.57µs  p(95)=112.44µs p(99.9)=30.23ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.27ms  min=578.53µs med=38.37ms max=287.92ms p(90)=94.35ms  p(95)=116.8ms  p(99.9)=175.09ms
     http_reqs......................: 295804  4865.517448/s
     iteration_duration.............: avg=48.31ms  min=1.1ms    med=39.9ms  max=325.32ms p(90)=102.55ms p(95)=127.22ms p(99.9)=208.34ms
     iterations.....................: 294804  4849.068998/s
     success_rate...................: 100.00% ✓ 294804      ✗ 0     
     vus............................: 93      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 869979      ✗ 0     
     data_received..................: 26 GB   418 MB/s
     data_sent......................: 350 MB  5.7 MB/s
     http_req_blocked...............: avg=64.53µs  min=801ns    med=2.14µs  max=142.39ms p(90)=3.88µs   p(95)=5.13µs   p(99.9)=21.72ms 
     http_req_connecting............: avg=60.55µs  min=0s       med=0s      max=142.32ms p(90)=0s       p(95)=0s       p(99.9)=20.99ms 
     http_req_duration..............: avg=47.13ms  min=695.52µs med=39.64ms max=268.01ms p(90)=100.06ms p(95)=124.64ms p(99.9)=176.74ms
       { expected_response:true }...: avg=47.13ms  min=695.52µs med=39.64ms max=268.01ms p(90)=100.06ms p(95)=124.64ms p(99.9)=176.74ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 290993
     http_req_receiving.............: avg=337.69µs min=23.2µs   med=52.74µs max=121.15ms p(90)=200.44µs p(95)=363.12µs p(99.9)=45.56ms 
     http_req_sending...............: avg=149.72µs min=3.95µs   med=8.68µs  max=186.04ms p(90)=17.25µs  p(95)=116.37µs p(99.9)=26.08ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.64ms  min=655.33µs med=39.33ms max=248.44ms p(90)=98.85ms  p(95)=123.21ms p(99.9)=172.21ms
     http_reqs......................: 290993  4776.59223/s
     iteration_duration.............: avg=49.11ms  min=1.21ms   med=40.56ms max=413.25ms p(90)=104.87ms p(95)=130.54ms p(99.9)=210.2ms 
     iterations.....................: 289993  4760.177429/s
     success_rate...................: 100.00% ✓ 289993      ✗ 0     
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

     checks.........................: 100.00% ✓ 832608      ✗ 0     
     data_received..................: 24 GB   400 MB/s
     data_sent......................: 335 MB  5.5 MB/s
     http_req_blocked...............: avg=70.05µs  min=912ns    med=2.6µs   max=137.6ms  p(90)=4.25µs   p(95)=5.48µs   p(99.9)=26.5ms  
     http_req_connecting............: avg=66.05µs  min=0s       med=0s      max=137.34ms p(90)=0s       p(95)=0s       p(99.9)=26.31ms 
     http_req_duration..............: avg=49.47ms  min=707.3µs  med=41.72ms max=264.3ms  p(90)=105.16ms p(95)=130.43ms p(99.9)=183.28ms
       { expected_response:true }...: avg=49.47ms  min=707.3µs  med=41.72ms max=264.3ms  p(90)=105.16ms p(95)=130.43ms p(99.9)=183.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 278536
     http_req_receiving.............: avg=333.59µs min=22.38µs  med=55.16µs max=143.26ms p(90)=217.01µs p(95)=385.33µs p(99.9)=45.41ms 
     http_req_sending...............: avg=154.5µs  min=4µs      med=9.19µs  max=109.91ms p(90)=17.47µs  p(95)=124.95µs p(99.9)=28.31ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.98ms  min=661.04µs med=41.39ms max=252.66ms p(90)=103.86ms p(95)=129.18ms p(99.9)=178.73ms
     http_reqs......................: 278536  4572.138322/s
     iteration_duration.............: avg=51.29ms  min=1.26ms   med=42.5ms  max=357.12ms p(90)=109.44ms p(95)=136.67ms p(99.9)=210.22ms
     iterations.....................: 277536  4555.72343/s
     success_rate...................: 100.00% ✓ 277536      ✗ 0     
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

     checks.........................: 100.00% ✓ 322104      ✗ 0     
     data_received..................: 9.5 GB  153 MB/s
     data_sent......................: 130 MB  2.1 MB/s
     http_req_blocked...............: avg=7.4µs    min=912ns   med=3.14µs   max=28.92ms  p(90)=5.2µs    p(95)=6.39µs   p(99.9)=595.61µs
     http_req_connecting............: avg=3.58µs   min=0s      med=0s       max=28.76ms  p(90)=0s       p(95)=0s       p(99.9)=546µs   
     http_req_duration..............: avg=131.49ms min=1.63ms  med=105.29ms max=824.82ms p(90)=277.72ms p(95)=338.6ms  p(99.9)=610.94ms
       { expected_response:true }...: avg=131.49ms min=1.63ms  med=105.29ms max=824.82ms p(90)=277.72ms p(95)=338.6ms  p(99.9)=610.94ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 108368
     http_req_receiving.............: avg=96.7µs   min=25.65µs med=62.62µs  max=118.05ms p(90)=110µs    p(95)=177.18µs p(99.9)=3.56ms  
     http_req_sending...............: avg=46.57µs  min=4.47µs  med=12.37µs  max=152.1ms  p(90)=20.54µs  p(95)=32.29µs  p(99.9)=5.5ms   
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=131.35ms min=1.58ms  med=105.12ms max=824.29ms p(90)=277.51ms p(95)=338.44ms p(99.9)=610.84ms
     http_reqs......................: 108368  1749.602657/s
     iteration_duration.............: avg=132.97ms min=4.45ms  med=106.8ms  max=825.3ms  p(90)=278.86ms p(95)=339.73ms p(99.9)=611.51ms
     iterations.....................: 107368  1733.457645/s
     success_rate...................: 100.00% ✓ 107368      ✗ 0     
     vus............................: 54      min=0         max=499 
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

     checks.........................: 100.00% ✓ 256521      ✗ 0    
     data_received..................: 7.6 GB  122 MB/s
     data_sent......................: 104 MB  1.7 MB/s
     http_req_blocked...............: avg=7.38µs   min=1.01µs  med=2.21µs   max=20.65ms  p(90)=3.83µs   p(95)=4.73µs   p(99.9)=325.71µs
     http_req_connecting............: avg=4.51µs   min=0s      med=0s       max=20.59ms  p(90)=0s       p(95)=0s       p(99.9)=223.68µs
     http_req_duration..............: avg=164.81ms min=1.82ms  med=163.2ms  max=437.69ms p(90)=312.5ms  p(95)=333.59ms p(99.9)=394.62ms
       { expected_response:true }...: avg=164.81ms min=1.82ms  med=163.2ms  max=437.69ms p(90)=312.5ms  p(95)=333.59ms p(99.9)=394.62ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 86507
     http_req_receiving.............: avg=71.95µs  min=26.55µs med=56.59µs  max=151.62ms p(90)=92.94µs  p(95)=108.05µs p(99.9)=1.42ms  
     http_req_sending...............: avg=28.38µs  min=4.69µs  med=10.17µs  max=163.94ms p(90)=16.25µs  p(95)=19.72µs  p(99.9)=3.16ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=164.71ms min=1.77ms  med=163.11ms max=437.59ms p(90)=312.41ms p(95)=333.5ms  p(99.9)=394.16ms
     http_reqs......................: 86507   1390.954369/s
     iteration_duration.............: avg=166.98ms min=3.56ms  med=165.74ms max=437.91ms p(90)=313.19ms p(95)=334.15ms p(99.9)=394.97ms
     iterations.....................: 85507   1374.875273/s
     success_rate...................: 100.00% ✓ 85507       ✗ 0    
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

     checks.........................: 100.00% ✓ 103158     ✗ 0    
     data_received..................: 3.1 GB  49 MB/s
     data_sent......................: 43 MB   665 kB/s
     http_req_blocked...............: avg=7.37µs   min=951ns   med=2.45µs   max=3.57ms   p(90)=4.01µs   p(95)=4.84µs   p(99.9)=1.26ms
     http_req_connecting............: avg=4.04µs   min=0s      med=0s       max=3.53ms   p(90)=0s       p(95)=0s       p(99.9)=1.22ms
     http_req_duration..............: avg=405.52ms min=3.03ms  med=364.98ms max=1.76s    p(90)=814.89ms p(95)=892.79ms p(99.9)=1.3s  
       { expected_response:true }...: avg=405.52ms min=3.03ms  med=364.98ms max=1.76s    p(90)=814.89ms p(95)=892.79ms p(99.9)=1.3s  
     http_req_failed................: 0.00%   ✓ 0          ✗ 35386
     http_req_receiving.............: avg=78.83µs  min=28.79µs med=66.71µs  max=28.23ms  p(90)=103.42µs p(95)=117.17µs p(99.9)=1.61ms
     http_req_sending...............: avg=27.09µs  min=4.69µs  med=11.96µs  max=108.08ms p(90)=18.39µs  p(95)=20.53µs  p(99.9)=2.39ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=405.41ms min=2.98ms  med=364.9ms  max=1.76s    p(90)=814.8ms  p(95)=892.72ms p(99.9)=1.3s  
     http_reqs......................: 35386   553.788898/s
     iteration_duration.............: avg=417.52ms min=9.95ms  med=379.42ms max=1.76s    p(90)=818.87ms p(95)=896.29ms p(99.9)=1.31s 
     iterations.....................: 34386   538.138955/s
     success_rate...................: 100.00% ✓ 34386      ✗ 0    
     vus............................: 24      min=0        max=500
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

     checks.........................: 100.00% ✓ 55953      ✗ 0    
     data_received..................: 1.7 GB  26 MB/s
     data_sent......................: 24 MB   354 kB/s
     http_req_blocked...............: avg=12.59µs  min=1.13µs  med=3.09µs   max=10.44ms  p(90)=4.75µs   p(95)=5.97µs   p(99.9)=1.96ms
     http_req_connecting............: avg=8.14µs   min=0s      med=0s       max=10.37ms  p(90)=0s       p(95)=0s       p(99.9)=1.94ms
     http_req_duration..............: avg=736.66ms min=4.97ms  med=674.97ms max=3.3s     p(90)=1.46s    p(95)=1.65s    p(99.9)=2.78s 
       { expected_response:true }...: avg=736.66ms min=4.97ms  med=674.97ms max=3.3s     p(90)=1.46s    p(95)=1.65s    p(99.9)=2.78s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 19651
     http_req_receiving.............: avg=92.57µs  min=33.55µs med=86.95µs  max=7.49ms   p(90)=122.55µs p(95)=137.43µs p(99.9)=1.11ms
     http_req_sending...............: avg=35.68µs  min=5.02µs  med=15.98µs  max=117.67ms p(90)=20.88µs  p(95)=24.08µs  p(99.9)=2.73ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=736.54ms min=4.91ms  med=674.86ms max=3.3s     p(90)=1.46s    p(95)=1.65s    p(99.9)=2.78s 
     http_reqs......................: 19651   295.180536/s
     iteration_duration.............: avg=776.29ms min=30.92ms med=720ms    max=3.31s    p(90)=1.48s    p(95)=1.66s    p(99.9)=2.79s 
     iterations.....................: 18651   280.15939/s
     success_rate...................: 100.00% ✓ 18651      ✗ 0    
     vus............................: 85      min=0        max=500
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

     checks.........................: 100.00% ✓ 46023      ✗ 0    
     data_received..................: 1.4 GB  21 MB/s
     data_sent......................: 20 MB   287 kB/s
     http_req_blocked...............: avg=15.2µs   min=1.06µs  med=3.05µs   max=18.95ms  p(90)=4.68µs   p(95)=6.09µs   p(99.9)=2.45ms
     http_req_connecting............: avg=10.61µs  min=0s      med=0s       max=18.9ms   p(90)=0s       p(95)=0s       p(99.9)=2.43ms
     http_req_duration..............: avg=888.75ms min=7.48ms  med=814.96ms max=2.99s    p(90)=1.8s     p(95)=1.93s    p(99.9)=2.61s 
       { expected_response:true }...: avg=888.75ms min=7.48ms  med=814.96ms max=2.99s    p(90)=1.8s     p(95)=1.93s    p(99.9)=2.61s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 16341
     http_req_receiving.............: avg=96.23µs  min=27.73µs med=83.13µs  max=74.89ms  p(90)=122.02µs p(95)=137.82µs p(99.9)=1.2ms 
     http_req_sending...............: avg=60.77µs  min=5.13µs  med=15.74µs  max=160.08ms p(90)=20.31µs  p(95)=23.78µs  p(99.9)=2.42ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=888.59ms min=7.39ms  med=814.85ms max=2.99s    p(90)=1.8s     p(95)=1.93s    p(99.9)=2.6s  
     http_reqs......................: 16341   239.079859/s
     iteration_duration.............: avg=946.63ms min=34.45ms med=880.24ms max=3s       p(90)=1.82s    p(95)=1.94s    p(99.9)=2.61s 
     iterations.....................: 15341   224.449184/s
     success_rate...................: 100.00% ✓ 15341      ✗ 0    
     vus............................: 75      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

