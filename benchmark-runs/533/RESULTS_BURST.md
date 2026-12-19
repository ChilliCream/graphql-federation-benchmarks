## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-nightly-fed-aot-11 | 16.8.3-p.1 | 5,136 | 5,139 | 5,115 | 0.2% | 102 MB | 20.3 KB |  |
| fusion-net-11 | 16.8.2 | 5,133 | 5,146 | 5,122 | 0.2% | 363 MB | 72.3 KB |  |
| fusion-nightly-fed-net-11 | 16.8.3-p.1 | 5,130 | 5,147 | 5,119 | 0.3% | 353 MB | 70.5 KB |  |
| fusion-fed-net-11 | 16.8.2 | 5,129 | 5,132 | 5,068 | 0.5% | 349 MB | 69.7 KB |  |
| nitro-router | 16.8.3-p.1 | 5,123 | 5,131 | 5,083 | 0.4% | 125 MB | 25.0 KB |  |
| fusion-aot-11 | 16.8.2 | 5,109 | 5,112 | 4,998 | 1.0% | 97 MB | 19.5 KB |  |
| nitro-router-fed | 16.8.3-p.1 | 5,108 | 5,125 | 5,065 | 0.4% | 132 MB | 26.4 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 5,091 | 5,107 | 5,035 | 0.6% | 106 MB | 21.3 KB |  |
| fusion-nightly-net-11 | 16.8.3-p.1 | 5,060 | 5,123 | 5,042 | 0.6% | 347 MB | 70.1 KB |  |
| fusion-nightly-aot-11 | 16.8.3-p.1 | 5,057 | 5,068 | 5,011 | 0.5% | 107 MB | 21.7 KB |  |
| hive-router | v0.3.27 | 4,740 | 4,749 | 4,721 | 0.2% | 124 MB | 26.7 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,710 | 4,811 | 4,701 | 1.0% | 2,290 MB | 497.9 KB |  |
| hive-router-nightly | v0.6.1-nightly.9a66ed4a | 4,699 | 4,767 | 4,640 | 1.2% | 122 MB | 26.5 KB |  |
| caliban | 3.2.1 | 1,788 | 1,790 | 1,787 | 0.1% | 10,808 MB | 6,189.7 KB |  |
| cosmo | 0.382.0 | 1,388 | 1,393 | 1,385 | 0.2% | 612 MB | 451.5 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 982 | 984 | 980 | 0.2% | 2,441 MB | 2,545.5 KB |  |
| hive-gateway | 3.1.0 | 334 | 336 | 329 | 0.8% | 3,059 MB | 9,379.1 KB |  |
| apollo-gateway | 2.14.5 | 240 | 241 | 237 | 0.7% | 2,384 MB | 10,172.1 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (1162 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.1243adc2 | — | — | — | — | — | — | non-compatible response (3756 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (296193 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-nightly-fed-aot-11 (HotChocolate subgraphs) (16.8.3-p.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 933399      ✗ 0     
     data_received..................: 27 GB   450 MB/s
     data_sent......................: 375 MB  6.2 MB/s
     http_req_blocked...............: avg=72.91µs  min=762ns    med=2.09µs  max=149.83ms p(90)=3.57µs   p(95)=4.61µs   p(99.9)=29.51ms 
     http_req_connecting............: avg=69.28µs  min=0s       med=0s      max=142.93ms p(90)=0s       p(95)=0s       p(99.9)=28.83ms 
     http_req_duration..............: avg=43.15ms  min=583.59µs med=36.95ms max=301.01ms p(90)=88.59ms  p(95)=108.92ms p(99.9)=171.29ms
       { expected_response:true }...: avg=43.15ms  min=583.59µs med=36.95ms max=301.01ms p(90)=88.59ms  p(95)=108.92ms p(99.9)=171.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 312133
     http_req_receiving.............: avg=379.19µs min=23.83µs  med=52.43µs max=148.17ms p(90)=186.44µs p(95)=324µs    p(99.9)=54.23ms 
     http_req_sending...............: avg=171.77µs min=3.97µs   med=8.57µs  max=206.99ms p(90)=15.75µs  p(95)=104.55µs p(99.9)=31.02ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.6ms   min=550.8µs  med=36.54ms max=296.72ms p(90)=87.39ms  p(95)=107.45ms p(99.9)=159.55ms
     http_reqs......................: 312133  5136.58036/s
     iteration_duration.............: avg=45.77ms  min=955.91µs med=38.18ms max=325ms    p(90)=95.67ms  p(95)=118.05ms p(99.9)=207.45ms
     iterations.....................: 311133  5120.123977/s
     success_rate...................: 100.00% ✓ 311133      ✗ 0     
     vus............................: 91      min=50        max=499 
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

     checks.........................: 100.00% ✓ 932283      ✗ 0     
     data_received..................: 27 GB   449 MB/s
     data_sent......................: 375 MB  6.2 MB/s
     http_req_blocked...............: avg=72.19µs  min=791ns    med=2.06µs  max=151.33ms p(90)=3.57µs   p(95)=4.64µs   p(99.9)=27.91ms 
     http_req_connecting............: avg=68.62µs  min=0s       med=0s      max=151.26ms p(90)=0s       p(95)=0s       p(99.9)=26.87ms 
     http_req_duration..............: avg=42.66ms  min=570.52µs med=36.43ms max=338.34ms p(90)=87.58ms  p(95)=107.69ms p(99.9)=162.68ms
       { expected_response:true }...: avg=42.66ms  min=570.52µs med=36.43ms max=338.34ms p(90)=87.58ms  p(95)=107.69ms p(99.9)=162.68ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 311761
     http_req_receiving.............: avg=383.07µs min=24.47µs  med=52.68µs max=165.3ms  p(90)=195.35µs p(95)=324.99µs p(99.9)=50.44ms 
     http_req_sending...............: avg=165.77µs min=4.03µs   med=8.53µs  max=164.08ms p(90)=15.31µs  p(95)=102.75µs p(99.9)=29.49ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.11ms  min=528.46µs med=36.03ms max=337.86ms p(90)=86.3ms   p(95)=106.24ms p(99.9)=158.77ms
     http_reqs......................: 311761  5133.452098/s
     iteration_duration.............: avg=45.83ms  min=871.71µs med=38.02ms max=378.23ms p(90)=95.72ms  p(95)=119.44ms p(99.9)=207.57ms
     iterations.....................: 310761  5116.986112/s
     success_rate...................: 100.00% ✓ 310761      ✗ 0     
     vus............................: 91      min=50        max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-net-11 (HotChocolate subgraphs) (16.8.3-p.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 932247      ✗ 0     
     data_received..................: 27 GB   449 MB/s
     data_sent......................: 375 MB  6.2 MB/s
     http_req_blocked...............: avg=73.5µs   min=792ns    med=2.07µs  max=148.22ms p(90)=3.55µs   p(95)=4.59µs   p(99.9)=28.95ms 
     http_req_connecting............: avg=69.88µs  min=0s       med=0s      max=148.13ms p(90)=0s       p(95)=0s       p(99.9)=28.48ms 
     http_req_duration..............: avg=43.22ms  min=568.3µs  med=36.8ms  max=254.42ms p(90)=89.48ms  p(95)=110.25ms p(99.9)=164.23ms
       { expected_response:true }...: avg=43.22ms  min=568.3µs  med=36.8ms  max=254.42ms p(90)=89.48ms  p(95)=110.25ms p(99.9)=164.23ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 311749
     http_req_receiving.............: avg=366.13µs min=22.98µs  med=52.43µs max=135.03ms p(90)=189.93µs p(95)=323.92µs p(99.9)=47.75ms 
     http_req_sending...............: avg=163.83µs min=3.9µs    med=8.42µs  max=102.63ms p(90)=15.16µs  p(95)=104.17µs p(99.9)=28.32ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.69ms  min=532.52µs med=36.37ms max=236.73ms p(90)=88.24ms  p(95)=108.89ms p(99.9)=160.81ms
     http_reqs......................: 311749  5130.795012/s
     iteration_duration.............: avg=45.84ms  min=886.09µs med=38.06ms max=406.35ms p(90)=96.75ms  p(95)=119.28ms p(99.9)=196.01ms
     iterations.....................: 310749  5114.336916/s
     success_rate...................: 100.00% ✓ 310749      ✗ 0     
     vus............................: 91      min=50        max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 932016      ✗ 0     
     data_received..................: 27 GB   449 MB/s
     data_sent......................: 375 MB  6.2 MB/s
     http_req_blocked...............: avg=74.84µs  min=771ns    med=2.1µs   max=150.56ms p(90)=3.56µs   p(95)=4.59µs   p(99.9)=28.66ms 
     http_req_connecting............: avg=71.46µs  min=0s       med=0s      max=150.5ms  p(90)=0s       p(95)=0s       p(99.9)=27.75ms 
     http_req_duration..............: avg=43.35ms  min=580.55µs med=37.21ms max=306.76ms p(90)=88.98ms  p(95)=109.17ms p(99.9)=163.92ms
       { expected_response:true }...: avg=43.35ms  min=580.55µs med=37.21ms max=306.76ms p(90)=88.98ms  p(95)=109.17ms p(99.9)=163.92ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 311672
     http_req_receiving.............: avg=382.55µs min=24.7µs   med=53.07µs max=144.31ms p(90)=191.21µs p(95)=325.52µs p(99.9)=50.49ms 
     http_req_sending...............: avg=164.62µs min=3.99µs   med=8.58µs  max=171.93ms p(90)=15.38µs  p(95)=104.19µs p(99.9)=29.67ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.8ms   min=538.18µs med=36.77ms max=306.6ms  p(90)=87.82ms  p(95)=107.79ms p(99.9)=158.6ms 
     http_reqs......................: 311672  5129.415981/s
     iteration_duration.............: avg=45.85ms  min=892.21µs med=38.35ms max=328.25ms p(90)=96.07ms  p(95)=118.48ms p(99.9)=191.2ms 
     iterations.....................: 310672  5112.958243/s
     success_rate...................: 100.00% ✓ 310672      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.3-p.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 930945      ✗ 0     
     data_received..................: 27 GB   448 MB/s
     data_sent......................: 374 MB  6.2 MB/s
     http_req_blocked...............: avg=70.77µs  min=781ns    med=2.02µs  max=152.24ms p(90)=3.5µs    p(95)=4.54µs   p(99.9)=27.41ms 
     http_req_connecting............: avg=66.65µs  min=0s       med=0s      max=152.13ms p(90)=0s       p(95)=0s       p(99.9)=26.6ms  
     http_req_duration..............: avg=43.13ms  min=581.66µs med=36.68ms max=255.91ms p(90)=89.45ms  p(95)=110.51ms p(99.9)=171.52ms
       { expected_response:true }...: avg=43.13ms  min=581.66µs med=36.68ms max=255.91ms p(90)=89.45ms  p(95)=110.51ms p(99.9)=171.52ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 311315
     http_req_receiving.............: avg=418.1µs  min=21.66µs  med=50.65µs max=141.87ms p(90)=189.68µs p(95)=328.06µs p(99.9)=62.81ms 
     http_req_sending...............: avg=158.75µs min=3.87µs   med=8.43µs  max=154.84ms p(90)=15.4µs   p(95)=103.09µs p(99.9)=29.51ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.55ms  min=538.24µs med=36.31ms max=255.65ms p(90)=88.17ms  p(95)=108.95ms p(99.9)=161.59ms
     http_reqs......................: 311315  5123.592487/s
     iteration_duration.............: avg=45.89ms  min=936.56µs med=37.99ms max=361.43ms p(90)=96.86ms  p(95)=120.21ms p(99.9)=201.52ms
     iterations.....................: 310315  5107.134582/s
     success_rate...................: 100.00% ✓ 310315      ✗ 0     
     vus............................: 91      min=50        max=500 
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

     checks.........................: 100.00% ✓ 928191      ✗ 0     
     data_received..................: 27 GB   447 MB/s
     data_sent......................: 373 MB  6.1 MB/s
     http_req_blocked...............: avg=71.02µs  min=801ns    med=2.08µs  max=173.66ms p(90)=3.51µs  p(95)=4.49µs   p(99.9)=28.57ms 
     http_req_connecting............: avg=67.76µs  min=0s       med=0s      max=173.6ms  p(90)=0s      p(95)=0s       p(99.9)=27.54ms 
     http_req_duration..............: avg=43.67ms  min=594.11µs med=37.08ms max=254.56ms p(90)=90.61ms p(95)=111.99ms p(99.9)=170.33ms
       { expected_response:true }...: avg=43.67ms  min=594.11µs med=37.08ms max=254.56ms p(90)=90.61ms p(95)=111.99ms p(99.9)=170.33ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 310397
     http_req_receiving.............: avg=355.55µs min=22.85µs  med=50.8µs  max=135.14ms p(90)=186.6µs p(95)=325.93µs p(99.9)=49.31ms 
     http_req_sending...............: avg=158.24µs min=3.9µs    med=8.36µs  max=123.34ms p(90)=15.24µs p(95)=104.37µs p(99.9)=29.08ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.16ms  min=555.28µs med=36.72ms max=237.23ms p(90)=89.49ms p(95)=110.68ms p(99.9)=163.86ms
     http_reqs......................: 310397  5109.185787/s
     iteration_duration.............: avg=46.03ms  min=913.69µs med=38.3ms  max=348.19ms p(90)=96.93ms p(95)=120.61ms p(99.9)=194.66ms
     iterations.....................: 309397  5092.725622/s
     success_rate...................: 100.00% ✓ 309397      ✗ 0     
     vus............................: 90      min=50        max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.3-p.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 928143      ✗ 0     
     data_received..................: 27 GB   447 MB/s
     data_sent......................: 373 MB  6.1 MB/s
     http_req_blocked...............: avg=74.38µs  min=802ns    med=2.13µs  max=140.18ms p(90)=3.62µs   p(95)=4.64µs   p(99.9)=28.31ms 
     http_req_connecting............: avg=70.92µs  min=0s       med=0s      max=140.03ms p(90)=0s       p(95)=0s       p(99.9)=28.02ms 
     http_req_duration..............: avg=43.07ms  min=590.6µs  med=37.39ms max=290.34ms p(90)=87.52ms  p(95)=109.19ms p(99.9)=172.15ms
       { expected_response:true }...: avg=43.07ms  min=590.6µs  med=37.39ms max=290.34ms p(90)=87.52ms  p(95)=109.19ms p(99.9)=172.15ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 310381
     http_req_receiving.............: avg=415.26µs min=22.59µs  med=52.1µs  max=149.5ms  p(90)=191.28µs p(95)=326.75µs p(99.9)=60.46ms 
     http_req_sending...............: avg=173.78µs min=3.97µs   med=8.59µs  max=158.23ms p(90)=15.25µs  p(95)=104.23µs p(99.9)=31.15ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.48ms  min=557.33µs med=36.97ms max=289.78ms p(90)=86.22ms  p(95)=107.62ms p(99.9)=160.11ms
     http_reqs......................: 310381  5108.162434/s
     iteration_duration.............: avg=46.03ms  min=891.76µs med=38.53ms max=326.73ms p(90)=97.28ms  p(95)=120.02ms p(99.9)=209.6ms 
     iterations.....................: 309381  5091.704718/s
     success_rate...................: 100.00% ✓ 309381      ✗ 0     
     vus............................: 92      min=50        max=500 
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

     checks.........................: 100.00% ✓ 925569      ✗ 0     
     data_received..................: 27 GB   446 MB/s
     data_sent......................: 372 MB  6.1 MB/s
     http_req_blocked...............: avg=73.23µs  min=791ns    med=2.08µs  max=151.23ms p(90)=3.5µs    p(95)=4.48µs   p(99.9)=27.84ms 
     http_req_connecting............: avg=69.59µs  min=0s       med=0s      max=151.14ms p(90)=0s       p(95)=0s       p(99.9)=27.08ms 
     http_req_duration..............: avg=43.23ms  min=588.96µs med=37.3ms  max=306.01ms p(90)=88.26ms  p(95)=110.77ms p(99.9)=168.49ms
       { expected_response:true }...: avg=43.23ms  min=588.96µs med=37.3ms  max=306.01ms p(90)=88.26ms  p(95)=110.77ms p(99.9)=168.49ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 309523
     http_req_receiving.............: avg=375.92µs min=25.97µs  med=51.64µs max=143.95ms p(90)=188.81µs p(95)=326.16µs p(99.9)=49.63ms 
     http_req_sending...............: avg=162.83µs min=3.92µs   med=8.59µs  max=246.91ms p(90)=15.09µs  p(95)=103.5µs  p(99.9)=30.14ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.69ms  min=552.84µs med=36.92ms max=305.52ms p(90)=87.01ms  p(95)=109.41ms p(99.9)=162.74ms
     http_reqs......................: 309523  5091.739882/s
     iteration_duration.............: avg=46.16ms  min=944.59µs med=38.66ms max=364.96ms p(90)=96.55ms  p(95)=121.19ms p(99.9)=210.69ms
     iterations.....................: 308523  5075.289602/s
     success_rate...................: 100.00% ✓ 308523      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-net-11 (HotChocolate subgraphs) (16.8.3-p.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 918957      ✗ 0     
     data_received..................: 27 GB   443 MB/s
     data_sent......................: 369 MB  6.1 MB/s
     http_req_blocked...............: avg=75.65µs  min=872ns    med=2.54µs  max=154.26ms p(90)=3.86µs   p(95)=4.86µs   p(99.9)=27.71ms 
     http_req_connecting............: avg=72.18µs  min=0s       med=0s      max=154.13ms p(90)=0s       p(95)=0s       p(99.9)=27.16ms 
     http_req_duration..............: avg=43.43ms  min=557.39µs med=36.87ms max=316.41ms p(90)=89.15ms  p(95)=111.26ms p(99.9)=167.93ms
       { expected_response:true }...: avg=43.43ms  min=557.39µs med=36.87ms max=316.41ms p(90)=89.15ms  p(95)=111.26ms p(99.9)=167.93ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 307319
     http_req_receiving.............: avg=373.03µs min=24.59µs  med=51.79µs max=171.62ms p(90)=198.82µs p(95)=338.8µs  p(99.9)=47.55ms 
     http_req_sending...............: avg=179.01µs min=3.94µs   med=8.95µs  max=233.97ms p(90)=15.97µs  p(95)=110.3µs  p(99.9)=31.57ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.88ms  min=521.77µs med=36.44ms max=302.1ms  p(90)=87.93ms  p(95)=109.72ms p(99.9)=163ms   
     http_reqs......................: 307319  5060.046993/s
     iteration_duration.............: avg=46.49ms  min=894.45µs med=38.46ms max=325.81ms p(90)=97.74ms  p(95)=122.78ms p(99.9)=204.8ms 
     iterations.....................: 306319  5043.581864/s
     success_rate...................: 100.00% ✓ 306319      ✗ 0     
     vus............................: 90      min=50        max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-aot-11 (HotChocolate subgraphs) (16.8.3-p.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 918870      ✗ 0     
     data_received..................: 27 GB   443 MB/s
     data_sent......................: 369 MB  6.1 MB/s
     http_req_blocked...............: avg=80.42µs  min=801ns    med=2.1µs   max=152.2ms  p(90)=3.56µs   p(95)=4.6µs    p(99.9)=32.7ms  
     http_req_connecting............: avg=77.15µs  min=0s       med=0s      max=152.14ms p(90)=0s       p(95)=0s       p(99.9)=32.39ms 
     http_req_duration..............: avg=44.1ms   min=588.1µs  med=37.84ms max=249.98ms p(90)=90.7ms   p(95)=111.75ms p(99.9)=167.79ms
       { expected_response:true }...: avg=44.1ms   min=588.1µs  med=37.84ms max=249.98ms p(90)=90.7ms   p(95)=111.75ms p(99.9)=167.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 307290
     http_req_receiving.............: avg=354.84µs min=26.29µs  med=52.26µs max=139.73ms p(90)=191.92µs p(95)=327.73µs p(99.9)=46.37ms 
     http_req_sending...............: avg=165.91µs min=3.88µs   med=8.66µs  max=108.92ms p(90)=15.4µs   p(95)=104.99µs p(99.9)=29.93ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.58ms  min=545.97µs med=37.45ms max=249.89ms p(90)=89.61ms  p(95)=110.36ms p(99.9)=163.36ms
     http_reqs......................: 307290  5057.260791/s
     iteration_duration.............: avg=46.5ms   min=905.13µs med=38.85ms max=329.27ms p(90)=96.87ms  p(95)=120.93ms p(99.9)=197.12ms
     iterations.....................: 306290  5040.803175/s
     success_rate...................: 100.00% ✓ 306290      ✗ 0     
     vus............................: 91      min=50        max=498 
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

     checks.........................: 100.00% ✓ 862638      ✗ 0     
     data_received..................: 25 GB   415 MB/s
     data_sent......................: 347 MB  5.7 MB/s
     http_req_blocked...............: avg=65.31µs  min=761ns    med=2.11µs  max=129.29ms p(90)=3.89µs   p(95)=5.13µs   p(99.9)=25.04ms 
     http_req_connecting............: avg=61.26µs  min=0s       med=0s      max=128.97ms p(90)=0s       p(95)=0s       p(99.9)=23.42ms 
     http_req_duration..............: avg=47.7ms   min=693.24µs med=40.25ms max=286.3ms  p(90)=99.97ms  p(95)=125.48ms p(99.9)=179.45ms
       { expected_response:true }...: avg=47.7ms   min=693.24µs med=40.25ms max=286.3ms  p(90)=99.97ms  p(95)=125.48ms p(99.9)=179.45ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 288546
     http_req_receiving.............: avg=324.42µs min=24.85µs  med=52.96µs max=137.55ms p(90)=203.15µs p(95)=361.28µs p(99.9)=45.09ms 
     http_req_sending...............: avg=149.85µs min=3.93µs   med=8.74µs  max=154.55ms p(90)=16.56µs  p(95)=115.44µs p(99.9)=27.11ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.23ms  min=651.97µs med=39.93ms max=285.83ms p(90)=98.85ms  p(95)=124.26ms p(99.9)=174.16ms
     http_reqs......................: 288546  4740.311944/s
     iteration_duration.............: avg=49.54ms  min=1.17ms   med=41.14ms max=330.41ms p(90)=104.26ms p(95)=131.01ms p(99.9)=204.35ms
     iterations.....................: 287546  4723.883673/s
     success_rate...................: 100.00% ✓ 287546      ✗ 0     
     vus............................: 51      min=0         max=500 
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

     checks.........................: 100.00% ✓ 856725      ✗ 0     
     data_received..................: 25 GB   412 MB/s
     data_sent......................: 344 MB  5.7 MB/s
     http_req_blocked...............: avg=76.2µs   min=962ns    med=2.66µs  max=152.21ms p(90)=4.25µs   p(95)=5.45µs   p(99.9)=30.44ms 
     http_req_connecting............: avg=71.35µs  min=0s       med=0s      max=152.1ms  p(90)=0s       p(95)=0s       p(99.9)=29.44ms 
     http_req_duration..............: avg=47.65ms  min=620.77µs med=40.35ms max=298.63ms p(90)=100.66ms p(95)=124.65ms p(99.9)=183.61ms
       { expected_response:true }...: avg=47.65ms  min=620.77µs med=40.35ms max=298.63ms p(90)=100.66ms p(95)=124.65ms p(99.9)=183.61ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 286575
     http_req_receiving.............: avg=380.22µs min=22.83µs  med=54.86µs max=170.57ms p(90)=216.83µs p(95)=377.19µs p(99.9)=49.36ms 
     http_req_sending...............: avg=171.13µs min=3.98µs   med=9.24µs  max=184.35ms p(90)=17.43µs  p(95)=121.65µs p(99.9)=31.7ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.1ms   min=580.08µs med=39.95ms max=298.18ms p(90)=99.41ms  p(95)=123.18ms p(99.9)=178.53ms
     http_reqs......................: 286575  4710.602957/s
     iteration_duration.............: avg=49.88ms  min=1.05ms   med=41.28ms max=396.55ms p(90)=106.17ms p(95)=133.15ms p(99.9)=212.97ms
     iterations.....................: 285575  4694.165365/s
     success_rate...................: 100.00% ✓ 285575      ✗ 0     
     vus............................: 95      min=50        max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.1-nightly.9a66ed4a)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 855189      ✗ 0     
     data_received..................: 25 GB   411 MB/s
     data_sent......................: 344 MB  5.6 MB/s
     http_req_blocked...............: avg=71.65µs  min=812ns    med=2.4µs   max=142.62ms p(90)=4.05µs   p(95)=5.25µs   p(99.9)=26.63ms 
     http_req_connecting............: avg=68.1µs   min=0s       med=0s      max=136.42ms p(90)=0s       p(95)=0s       p(99.9)=26.22ms 
     http_req_duration..............: avg=47.68ms  min=693.92µs med=39.61ms max=333.96ms p(90)=100ms    p(95)=124.54ms p(99.9)=182.6ms 
       { expected_response:true }...: avg=47.68ms  min=693.92µs med=39.61ms max=333.96ms p(90)=100ms    p(95)=124.54ms p(99.9)=182.6ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 286063
     http_req_receiving.............: avg=350.4µs  min=25.24µs  med=53.25µs max=130.02ms p(90)=207.65µs p(95)=363.05µs p(99.9)=48.79ms 
     http_req_sending...............: avg=162.83µs min=3.88µs   med=9.13µs  max=133.47ms p(90)=17.11µs  p(95)=118.94µs p(99.9)=29.74ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.17ms  min=642.91µs med=39.28ms max=333.49ms p(90)=98.74ms  p(95)=123.08ms p(99.9)=179.02ms
     http_reqs......................: 286063  4699.453375/s
     iteration_duration.............: avg=49.96ms  min=1.17ms   med=40.68ms max=353.67ms p(90)=105.24ms p(95)=133.32ms p(99.9)=205.17ms
     iterations.....................: 285063  4683.025339/s
     success_rate...................: 100.00% ✓ 285063      ✗ 0     
     vus............................: 51      min=0         max=499 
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

     checks.........................: 100.00% ✓ 329151      ✗ 0     
     data_received..................: 9.7 GB  156 MB/s
     data_sent......................: 133 MB  2.1 MB/s
     http_req_blocked...............: avg=10.59µs  min=1.21µs  med=3.36µs   max=44.33ms  p(90)=5.49µs   p(95)=6.75µs   p(99.9)=715.16µs
     http_req_connecting............: avg=6.34µs   min=0s      med=0s       max=44.11ms  p(90)=0s       p(95)=0s       p(99.9)=670.51µs
     http_req_duration..............: avg=128.65ms min=1.55ms  med=107.53ms max=805.02ms p(90)=265.86ms p(95)=312.25ms p(99.9)=540.7ms 
       { expected_response:true }...: avg=128.65ms min=1.55ms  med=107.53ms max=805.02ms p(90)=265.86ms p(95)=312.25ms p(99.9)=540.7ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 110717
     http_req_receiving.............: avg=109.87µs min=27.13µs med=62.49µs  max=143.16ms p(90)=119.95µs p(95)=311.01µs p(99.9)=5.08ms  
     http_req_sending...............: avg=56.78µs  min=4.6µs   med=13.36µs  max=143.53ms p(90)=22.93µs  p(95)=114.39µs p(99.9)=6.58ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=128.49ms min=1.51ms  med=107.34ms max=804.94ms p(90)=265.7ms  p(95)=312ms    p(99.9)=540.64ms
     http_reqs......................: 110717  1788.992615/s
     iteration_duration.............: avg=130.09ms min=6.23ms  med=109.09ms max=805.21ms p(90)=266.79ms p(95)=313.02ms p(99.9)=541.66ms
     iterations.....................: 109717  1772.834368/s
     success_rate...................: 100.00% ✓ 109717      ✗ 0     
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

     checks.........................: 100.00% ✓ 256338      ✗ 0    
     data_received..................: 7.6 GB  122 MB/s
     data_sent......................: 104 MB  1.7 MB/s
     http_req_blocked...............: avg=5.88µs   min=1.06µs  med=2.8µs    max=11.18ms  p(90)=4.5µs    p(95)=5.41µs   p(99.9)=446.48µs
     http_req_connecting............: avg=2.43µs   min=0s      med=0s       max=10.85ms  p(90)=0s       p(95)=0s       p(99.9)=341.49µs
     http_req_duration..............: avg=164.96ms min=1.84ms  med=164.31ms max=435.31ms p(90)=312.36ms p(95)=334.72ms p(99.9)=400.1ms 
       { expected_response:true }...: avg=164.96ms min=1.84ms  med=164.31ms max=435.31ms p(90)=312.36ms p(95)=334.72ms p(99.9)=400.1ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 86446
     http_req_receiving.............: avg=76.58µs  min=27.21µs med=61.54µs  max=53.54ms  p(90)=98.12µs  p(95)=113.71µs p(99.9)=1.33ms  
     http_req_sending...............: avg=30.65µs  min=4.74µs  med=11.42µs  max=232.27ms p(90)=17.9µs   p(95)=21.43µs  p(99.9)=3.01ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=164.85ms min=1.77ms  med=164.2ms  max=435.26ms p(90)=312.25ms p(95)=334.62ms p(99.9)=400.04ms
     http_reqs......................: 86446   1388.573474/s
     iteration_duration.............: avg=167.12ms min=4.9ms   med=166.79ms max=435.47ms p(90)=313.12ms p(95)=335.23ms p(99.9)=400.9ms 
     iterations.....................: 85446   1372.510574/s
     success_rate...................: 100.00% ✓ 85446       ✗ 0    
     vus............................: 69      min=0         max=495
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

     checks.........................: 100.00% ✓ 181833     ✗ 0    
     data_received..................: 5.4 GB  86 MB/s
     data_sent......................: 74 MB   1.2 MB/s
     http_req_blocked...............: avg=5.69µs   min=952ns   med=2.26µs   max=9.88ms   p(90)=3.88µs   p(95)=4.74µs   p(99.9)=507.31µs
     http_req_connecting............: avg=2.72µs   min=0s      med=0s       max=9.83ms   p(90)=0s       p(95)=0s       p(99.9)=462.12µs
     http_req_duration..............: avg=231.86ms min=2.14ms  med=220.26ms max=973.26ms p(90)=440.56ms p(95)=488.6ms  p(99.9)=692.63ms
       { expected_response:true }...: avg=231.86ms min=2.14ms  med=220.26ms max=973.26ms p(90)=440.56ms p(95)=488.6ms  p(99.9)=692.63ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61611
     http_req_receiving.............: avg=71.69µs  min=28.15µs med=58.46µs  max=15.03ms  p(90)=94.52µs  p(95)=107.68µs p(99.9)=1.22ms  
     http_req_sending...............: avg=34.18µs  min=4.82µs  med=10.66µs  max=187.75ms p(90)=17.89µs  p(95)=20.26µs  p(99.9)=2.73ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=231.76ms min=2.09ms  med=220.17ms max=973.21ms p(90)=440.48ms p(95)=488.47ms p(99.9)=692.52ms
     http_reqs......................: 61611   982.512169/s
     iteration_duration.............: avg=235.91ms min=12.03ms med=225.35ms max=973.43ms p(90)=442.35ms p(95)=490.12ms p(99.9)=695.75ms
     iterations.....................: 60611   966.565144/s
     success_rate...................: 100.00% ✓ 60611      ✗ 0    
     vus............................: 89      min=0        max=499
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

     checks.........................: 100.00% ✓ 63525      ✗ 0    
     data_received..................: 1.9 GB  29 MB/s
     data_sent......................: 27 MB   402 kB/s
     http_req_blocked...............: avg=9.16µs   min=1.06µs  med=2.94µs   max=14.05ms  p(90)=4.66µs   p(95)=5.82µs   p(99.9)=800.75µs
     http_req_connecting............: avg=4.97µs   min=0s      med=0s       max=13.98ms  p(90)=0s       p(95)=0s       p(99.9)=777.45µs
     http_req_duration..............: avg=650.93ms min=5.05ms  med=603ms    max=3.43s    p(90)=1.27s    p(95)=1.39s    p(99.9)=2.45s   
       { expected_response:true }...: avg=650.93ms min=5.05ms  med=603ms    max=3.43s    p(90)=1.27s    p(95)=1.39s    p(99.9)=2.45s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 22175
     http_req_receiving.............: avg=93.95µs  min=30.62µs med=82.74µs  max=59.28ms  p(90)=120.62µs p(95)=137.12µs p(99.9)=1.1ms   
     http_req_sending...............: avg=34.91µs  min=5.37µs  med=15.28µs  max=100.43ms p(90)=21.17µs  p(95)=23.82µs  p(99.9)=3.34ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=650.8ms  min=5ms     med=602.92ms max=3.43s    p(90)=1.27s    p(95)=1.39s    p(99.9)=2.45s   
     http_reqs......................: 22175   334.573113/s
     iteration_duration.............: avg=681.79ms min=17.82ms med=644.63ms max=3.44s    p(90)=1.28s    p(95)=1.4s     p(99.9)=2.48s   
     iterations.....................: 21175   319.485261/s
     success_rate...................: 100.00% ✓ 21175      ✗ 0    
     vus............................: 67      min=0        max=498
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

     checks.........................: 100.00% ✓ 46293      ✗ 0    
     data_received..................: 1.4 GB  21 MB/s
     data_sent......................: 20 MB   289 kB/s
     http_req_blocked...............: avg=14.83µs  min=1.29µs med=3.25µs   max=7.78ms   p(90)=4.88µs   p(95)=6.45µs  p(99.9)=2.24ms
     http_req_connecting............: avg=9.81µs   min=0s     med=0s       max=7.55ms   p(90)=0s       p(95)=0s      p(99.9)=2.22ms
     http_req_duration..............: avg=883.02ms min=7.4ms  med=816.91ms max=2.93s    p(90)=1.79s    p(95)=1.91s   p(99.9)=2.6s  
       { expected_response:true }...: avg=883.02ms min=7.4ms  med=816.91ms max=2.93s    p(90)=1.79s    p(95)=1.91s   p(99.9)=2.6s  
     http_req_failed................: 0.00%   ✓ 0          ✗ 16431
     http_req_receiving.............: avg=105.39µs min=33µs   med=83.75µs  max=147.75ms p(90)=122.59µs p(95)=138.9µs p(99.9)=1.18ms
     http_req_sending...............: avg=34.88µs  min=5.4µs  med=16.04µs  max=87.48ms  p(90)=21.62µs  p(95)=24.81µs p(99.9)=2.6ms 
     http_req_tls_handshaking.......: avg=0s       min=0s     med=0s       max=0s       p(90)=0s       p(95)=0s      p(99.9)=0s    
     http_req_waiting...............: avg=882.88ms min=7.29ms med=816.78ms max=2.93s    p(90)=1.79s    p(95)=1.91s   p(99.9)=2.6s  
     http_reqs......................: 16431   240.526729/s
     iteration_duration.............: avg=940.23ms min=25.7ms med=891.97ms max=2.94s    p(90)=1.8s     p(95)=1.93s   p(99.9)=2.61s 
     iterations.....................: 15431   225.888136/s
     success_rate...................: 100.00% ✓ 15431      ✗ 0    
     vus............................: 70      min=0        max=497
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

