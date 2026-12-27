## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.3 | 5,164 | 5,173 | 5,065 | 0.9% | 137 MB | 27.2 KB |  |
| fusion-net-11 | 16.8.3 | 5,061 | 5,153 | 5,035 | 0.9% | 360 MB | 72.9 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 5,054 | 5,143 | 4,988 | 1.1% | 97 MB | 19.7 KB |  |
| nitro-router-fed | 16.8.3 | 5,044 | 5,133 | 4,987 | 1.3% | 126 MB | 25.5 KB |  |
| fusion-aot-11 | 16.8.3 | 5,020 | 5,122 | 4,989 | 1.0% | 107 MB | 21.8 KB |  |
| fusion-fed-net-11 | 16.8.3 | 4,998 | 5,063 | 4,945 | 0.9% | 360 MB | 73.8 KB |  |
| hive-router-nightly | v0.6.2-nightly.790a87bd | 4,767 | 4,776 | 4,569 | 1.9% | 126 MB | 27.0 KB |  |
| hive-router | v0.3.27 | 4,742 | 4,759 | 4,717 | 0.3% | 123 MB | 26.6 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,654 | 4,793 | 4,638 | 1.7% | 2,311 MB | 508.4 KB |  |
| caliban | 3.2.1 | 1,584 | 1,585 | 1,563 | 0.6% | 10,959 MB | 7,084.6 KB |  |
| cosmo | 0.382.0 | 1,386 | 1,389 | 1,384 | 0.1% | 679 MB | 501.8 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,032 | 1,039 | 1,025 | 0.5% | 2,579 MB | 2,559.4 KB |  |
| hive-gateway | 3.3.0 | 355 | 357 | 352 | 0.5% | 3,059 MB | 8,824.2 KB |  |
| apollo-gateway | 2.14.5 | 244 | 245 | 244 | 0.2% | 2,383 MB | 10,000.6 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (777 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.0395b421 | — | — | — | — | — | — | non-compatible response (933 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (243480 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 938145      ✗ 0     
     data_received..................: 28 GB   452 MB/s
     data_sent......................: 377 MB  6.2 MB/s
     http_req_blocked...............: avg=70.49µs  min=791ns    med=2.02µs  max=157.41ms p(90)=3.48µs   p(95)=4.47µs   p(99.9)=29.43ms 
     http_req_connecting............: avg=67.27µs  min=0s       med=0s      max=157.33ms p(90)=0s       p(95)=0s       p(99.9)=29.31ms 
     http_req_duration..............: avg=42.8ms   min=590.83µs med=36.72ms max=306.52ms p(90)=88.1ms   p(95)=108.54ms p(99.9)=166.11ms
       { expected_response:true }...: avg=42.8ms   min=590.83µs med=36.72ms max=306.52ms p(90)=88.1ms   p(95)=108.54ms p(99.9)=166.11ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 313715
     http_req_receiving.............: avg=348.55µs min=22.2µs   med=51.03µs max=149.44ms p(90)=190.54µs p(95)=322.36µs p(99.9)=47.24ms 
     http_req_sending...............: avg=166.73µs min=3.88µs   med=8.31µs  max=226.83ms p(90)=15.12µs  p(95)=103.98µs p(99.9)=30.32ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.28ms  min=547.26µs med=36.31ms max=306.3ms  p(90)=86.91ms  p(95)=107.1ms  p(99.9)=160.8ms 
     http_reqs......................: 313715  5164.379188/s
     iteration_duration.............: avg=45.54ms  min=830.86µs med=37.78ms max=329.8ms  p(90)=95.89ms  p(95)=118.95ms p(99.9)=205.44ms
     iterations.....................: 312715  5147.917179/s
     success_rate...................: 100.00% ✓ 312715      ✗ 0     
     vus............................: 91      min=50        max=498 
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

     checks.........................: 100.00% ✓ 919359      ✗ 0     
     data_received..................: 27 GB   443 MB/s
     data_sent......................: 369 MB  6.1 MB/s
     http_req_blocked...............: avg=77.45µs  min=781ns    med=2.42µs  max=160.07ms p(90)=3.76µs   p(95)=4.78µs   p(99.9)=31.76ms 
     http_req_connecting............: avg=73.79µs  min=0s       med=0s      max=138.55ms p(90)=0s       p(95)=0s       p(99.9)=31.35ms 
     http_req_duration..............: avg=43.66ms  min=577.73µs med=37.52ms max=281.26ms p(90)=88.93ms  p(95)=110.51ms p(99.9)=166.7ms 
       { expected_response:true }...: avg=43.66ms  min=577.73µs med=37.52ms max=281.26ms p(90)=88.93ms  p(95)=110.51ms p(99.9)=166.7ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 307453
     http_req_receiving.............: avg=387.55µs min=22.65µs  med=52.93µs max=145.91ms p(90)=196.86µs p(95)=335.98µs p(99.9)=52.4ms  
     http_req_sending...............: avg=174.62µs min=3.98µs   med=8.69µs  max=129.93ms p(90)=15.68µs  p(95)=108.39µs p(99.9)=31.99ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.09ms  min=542.38µs med=37.08ms max=255.56ms p(90)=87.73ms  p(95)=109.01ms p(99.9)=160.92ms
     http_reqs......................: 307453  5061.420088/s
     iteration_duration.............: avg=46.47ms  min=861.16µs med=38.83ms max=325.8ms  p(90)=96.77ms  p(95)=121.09ms p(99.9)=206.57ms
     iterations.....................: 306453  5044.957669/s
     success_rate...................: 100.00% ✓ 306453      ✗ 0     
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

     checks.........................: 100.00% ✓ 918612      ✗ 0     
     data_received..................: 27 GB   442 MB/s
     data_sent......................: 369 MB  6.1 MB/s
     http_req_blocked...............: avg=78.79µs  min=802ns    med=2.33µs  max=159.01ms p(90)=3.74µs   p(95)=4.78µs   p(99.9)=32.36ms 
     http_req_connecting............: avg=74.88µs  min=0s       med=0s      max=158.93ms p(90)=0s       p(95)=0s       p(99.9)=31.58ms 
     http_req_duration..............: avg=43.61ms  min=596.3µs  med=37.32ms max=322.74ms p(90)=89.3ms   p(95)=111.11ms p(99.9)=167.18ms
       { expected_response:true }...: avg=43.61ms  min=596.3µs  med=37.32ms max=322.74ms p(90)=89.3ms   p(95)=111.11ms p(99.9)=167.18ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 307204
     http_req_receiving.............: avg=404.43µs min=23.96µs  med=53.05µs max=261.51ms p(90)=197.06µs p(95)=335.69µs p(99.9)=51.8ms  
     http_req_sending...............: avg=164.13µs min=3.96µs   med=8.75µs  max=284.22ms p(90)=15.65µs  p(95)=108.45µs p(99.9)=29.94ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.04ms  min=557.42µs med=36.89ms max=241.6ms  p(90)=88.07ms  p(95)=109.59ms p(99.9)=161.38ms
     http_reqs......................: 307204  5054.174046/s
     iteration_duration.............: avg=46.51ms  min=977.9µs  med=38.64ms max=365.67ms p(90)=97.99ms  p(95)=122.63ms p(99.9)=203.37ms
     iterations.....................: 306204  5037.721871/s
     success_rate...................: 100.00% ✓ 306204      ✗ 0     
     vus............................: 92      min=50        max=499 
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

     checks.........................: 100.00% ✓ 916737      ✗ 0     
     data_received..................: 27 GB   441 MB/s
     data_sent......................: 368 MB  6.1 MB/s
     http_req_blocked...............: avg=75.36µs  min=812ns    med=2.38µs  max=161.31ms p(90)=3.8µs    p(95)=4.84µs   p(99.9)=28.24ms 
     http_req_connecting............: avg=71.7µs   min=0s       med=0s      max=161.22ms p(90)=0s       p(95)=0s       p(99.9)=27.39ms 
     http_req_duration..............: avg=43.75ms  min=601.65µs med=37.62ms max=287.47ms p(90)=90.02ms  p(95)=110.68ms p(99.9)=169.59ms
       { expected_response:true }...: avg=43.75ms  min=601.65µs med=37.62ms max=287.47ms p(90)=90.02ms  p(95)=110.68ms p(99.9)=169.59ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 306579
     http_req_receiving.............: avg=382.76µs min=25.04µs  med=51.61µs max=192.63ms p(90)=195.26µs p(95)=337.69µs p(99.9)=51.47ms 
     http_req_sending...............: avg=169.27µs min=3.95µs   med=8.73µs  max=198.71ms p(90)=16.02µs  p(95)=108.21µs p(99.9)=29.61ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.2ms   min=565.77µs med=37.2ms  max=237.19ms p(90)=88.81ms  p(95)=109.19ms p(99.9)=164.85ms
     http_reqs......................: 306579  5044.483137/s
     iteration_duration.............: avg=46.6ms   min=917.73µs med=38.81ms max=358.94ms p(90)=98.28ms  p(95)=121.35ms p(99.9)=199.72ms
     iterations.....................: 305579  5028.029032/s
     success_rate...................: 100.00% ✓ 305579      ✗ 0     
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

     checks.........................: 100.00% ✓ 912528      ✗ 0     
     data_received..................: 27 GB   439 MB/s
     data_sent......................: 367 MB  6.0 MB/s
     http_req_blocked...............: avg=76.17µs  min=791ns    med=2.38µs  max=151.23ms p(90)=3.8µs    p(95)=4.88µs   p(99.9)=29.77ms 
     http_req_connecting............: avg=72.81µs  min=0s       med=0s      max=151.14ms p(90)=0s       p(95)=0s       p(99.9)=29.37ms 
     http_req_duration..............: avg=43.86ms  min=596.36µs med=37.5ms  max=294.63ms p(90)=90.38ms  p(95)=112.93ms p(99.9)=170.94ms
       { expected_response:true }...: avg=43.86ms  min=596.36µs med=37.5ms  max=294.63ms p(90)=90.38ms  p(95)=112.93ms p(99.9)=170.94ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 305176
     http_req_receiving.............: avg=402.18µs min=25.17µs  med=52.45µs max=154.25ms p(90)=198.64µs p(95)=338.72µs p(99.9)=52.56ms 
     http_req_sending...............: avg=177.59µs min=3.92µs   med=8.78µs  max=244.87ms p(90)=15.88µs  p(95)=110.27µs p(99.9)=32.18ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.28ms  min=559.98µs med=37.09ms max=258.2ms  p(90)=88.99ms  p(95)=111.39ms p(99.9)=166.07ms
     http_reqs......................: 305176  5020.553157/s
     iteration_duration.............: avg=46.78ms  min=916.84µs med=38.72ms max=326.66ms p(90)=99.37ms  p(95)=123.22ms p(99.9)=208.88ms
     iterations.....................: 304176  5004.10182/s
     success_rate...................: 100.00% ✓ 304176      ✗ 0     
     vus............................: 92      min=50        max=500 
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

     checks.........................: 100.00% ✓ 908406      ✗ 0     
     data_received..................: 27 GB   437 MB/s
     data_sent......................: 365 MB  6.0 MB/s
     http_req_blocked...............: avg=81.65µs  min=982ns    med=2.56µs  max=142.32ms p(90)=3.92µs  p(95)=4.99µs   p(99.9)=33.65ms 
     http_req_connecting............: avg=77.95µs  min=0s       med=0s      max=142.25ms p(90)=0s      p(95)=0s       p(99.9)=33.45ms 
     http_req_duration..............: avg=44.33ms  min=591.17µs med=38.05ms max=279.05ms p(90)=91.24ms p(95)=113.4ms  p(99.9)=168.23ms
       { expected_response:true }...: avg=44.33ms  min=591.17µs med=38.05ms max=279.05ms p(90)=91.24ms p(95)=113.4ms  p(99.9)=168.23ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 303802
     http_req_receiving.............: avg=374.56µs min=25.43µs  med=53.99µs max=145.97ms p(90)=199.8µs p(95)=341.1µs  p(99.9)=48.8ms  
     http_req_sending...............: avg=176.6µs  min=3.76µs   med=9.05µs  max=103.35ms p(90)=16.29µs p(95)=111.77µs p(99.9)=31.89ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.78ms  min=548.42µs med=37.61ms max=236.99ms p(90)=89.96ms p(95)=111.8ms  p(99.9)=163.84ms
     http_reqs......................: 303802  4998.572638/s
     iteration_duration.............: avg=47.04ms  min=950.34µs med=39.33ms max=432.41ms p(90)=99.04ms p(95)=122.3ms  p(99.9)=200ms   
     iterations.....................: 302802  4982.119248/s
     success_rate...................: 100.00% ✓ 302802      ✗ 0     
     vus............................: 92      min=50        max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.2-nightly.790a87bd)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 868110      ✗ 0     
     data_received..................: 25 GB   417 MB/s
     data_sent......................: 349 MB  5.7 MB/s
     http_req_blocked...............: avg=68.15µs  min=791ns    med=2.17µs  max=142.6ms  p(90)=3.85µs   p(95)=5.05µs   p(99.9)=26.45ms 
     http_req_connecting............: avg=64.47µs  min=0s       med=0s      max=142.55ms p(90)=0s       p(95)=0s       p(99.9)=25.86ms 
     http_req_duration..............: avg=46.93ms  min=706.7µs  med=39.84ms max=259.72ms p(90)=97.94ms  p(95)=120.87ms p(99.9)=175.32ms
       { expected_response:true }...: avg=46.93ms  min=706.7µs  med=39.84ms max=259.72ms p(90)=97.94ms  p(95)=120.87ms p(99.9)=175.32ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 290370
     http_req_receiving.............: avg=348.37µs min=22.73µs  med=53.8µs  max=139.81ms p(90)=197.58µs p(95)=355.74µs p(99.9)=48.41ms 
     http_req_sending...............: avg=161.5µs  min=4.2µs    med=9.01µs  max=133.74ms p(90)=17.34µs  p(95)=114.39µs p(99.9)=30.21ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.42ms  min=659.77µs med=39.51ms max=243.68ms p(90)=96.7ms   p(95)=119.44ms p(99.9)=171.09ms
     http_reqs......................: 290370  4767.136546/s
     iteration_duration.............: avg=49.22ms  min=1.21ms   med=40.77ms max=342.46ms p(90)=103.99ms p(95)=129.12ms p(99.9)=209.67ms
     iterations.....................: 289370  4750.71909/s
     success_rate...................: 100.00% ✓ 289370      ✗ 0     
     vus............................: 52      min=0         max=499 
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

     checks.........................: 100.00% ✓ 863364      ✗ 0     
     data_received..................: 25 GB   415 MB/s
     data_sent......................: 347 MB  5.7 MB/s
     http_req_blocked...............: avg=68.18µs  min=802ns    med=2.11µs  max=222.61ms p(90)=3.77µs   p(95)=4.95µs   p(99.9)=24.25ms 
     http_req_connecting............: avg=65.29µs  min=0s       med=0s      max=222.53ms p(90)=0s       p(95)=0s       p(99.9)=23.87ms 
     http_req_duration..............: avg=47.64ms  min=704.54µs med=40.21ms max=308.9ms  p(90)=100.16ms p(95)=123.88ms p(99.9)=180.79ms
       { expected_response:true }...: avg=47.64ms  min=704.54µs med=40.21ms max=308.9ms  p(90)=100.16ms p(95)=123.88ms p(99.9)=180.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 288788
     http_req_receiving.............: avg=367.39µs min=22.59µs  med=53.23µs max=116.31ms p(90)=211.18µs p(95)=362.79µs p(99.9)=52.34ms 
     http_req_sending...............: avg=157.06µs min=4.02µs   med=8.79µs  max=281.96ms p(90)=17.32µs  p(95)=116.86µs p(99.9)=28.1ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.12ms  min=660.37µs med=39.88ms max=303.62ms p(90)=99.06ms  p(95)=122.49ms p(99.9)=172.37ms
     http_reqs......................: 288788  4742.032795/s
     iteration_duration.............: avg=49.5ms   min=1.17ms   med=41.11ms max=339.48ms p(90)=104.54ms p(95)=130.13ms p(99.9)=195.49ms
     iterations.....................: 287788  4725.612332/s
     success_rate...................: 100.00% ✓ 287788      ✗ 0     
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

     checks.........................: 100.00% ✓ 846231      ✗ 0     
     data_received..................: 25 GB   407 MB/s
     data_sent......................: 340 MB  5.6 MB/s
     http_req_blocked...............: avg=78.32µs  min=901ns    med=2.74µs  max=139.93ms p(90)=4.28µs   p(95)=5.39µs   p(99.9)=31.8ms  
     http_req_connecting............: avg=74.19µs  min=0s       med=0s      max=139.8ms  p(90)=0s       p(95)=0s       p(99.9)=30.92ms 
     http_req_duration..............: avg=48.42ms  min=639.19µs med=40.91ms max=265.97ms p(90)=101.46ms p(95)=125.82ms p(99.9)=185.5ms 
       { expected_response:true }...: avg=48.42ms  min=639.19µs med=40.91ms max=265.97ms p(90)=101.46ms p(95)=125.82ms p(99.9)=185.5ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 283077
     http_req_receiving.............: avg=361.61µs min=23.23µs  med=55.57µs max=137.57ms p(90)=217.44µs p(95)=374.66µs p(99.9)=47.96ms 
     http_req_sending...............: avg=172.89µs min=4µs      med=9.78µs  max=99.77ms  p(90)=17.57µs  p(95)=120.46µs p(99.9)=31.28ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.89ms  min=588.33µs med=40.54ms max=251.75ms p(90)=100.23ms p(95)=124.46ms p(99.9)=181.02ms
     http_reqs......................: 283077  4654.769245/s
     iteration_duration.............: avg=50.49ms  min=991.99µs med=41.81ms max=387.71ms p(90)=106.85ms p(95)=133.18ms p(99.9)=216.66ms
     iterations.....................: 282077  4638.325771/s
     success_rate...................: 100.00% ✓ 282077      ✗ 0     
     vus............................: 93      min=50        max=500 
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

     checks.........................: 100.00% ✓ 292443      ✗ 0    
     data_received..................: 8.6 GB  139 MB/s
     data_sent......................: 118 MB  1.9 MB/s
     http_req_blocked...............: avg=4.1µs    min=891ns   med=2.08µs   max=10.7ms   p(90)=3.53µs   p(95)=4.37µs   p(99.9)=215.38µs
     http_req_connecting............: avg=1.37µs   min=0s      med=0s       max=10.63ms  p(90)=0s       p(95)=0s       p(99.9)=161.62µs
     http_req_duration..............: avg=144.74ms min=1.84ms  med=123.16ms max=842.15ms p(90)=298.41ms p(95)=353.7ms  p(99.9)=606.07ms
       { expected_response:true }...: avg=144.74ms min=1.84ms  med=123.16ms max=842.15ms p(90)=298.41ms p(95)=353.7ms  p(99.9)=606.07ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 98481
     http_req_receiving.............: avg=66.02µs  min=25.97µs med=51.76µs  max=141ms    p(90)=83.77µs  p(95)=98.32µs  p(99.9)=1.52ms  
     http_req_sending...............: avg=27.73µs  min=4.58µs  med=9.75µs   max=137.91ms p(90)=14.75µs  p(95)=18.3µs   p(99.9)=3.36ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=144.64ms min=1.79ms  med=123.07ms max=842.08ms p(90)=298.31ms p(95)=353.59ms p(99.9)=606.02ms
     http_reqs......................: 98481   1584.127884/s
     iteration_duration.............: avg=146.45ms min=5.73ms  med=124.9ms  max=842.34ms p(90)=299.62ms p(95)=354.77ms p(99.9)=607.05ms
     iterations.....................: 97481   1568.042265/s
     success_rate...................: 100.00% ✓ 97481       ✗ 0    
     vus............................: 64      min=0         max=496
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

     checks.........................: 100.00% ✓ 255738      ✗ 0    
     data_received..................: 7.5 GB  121 MB/s
     data_sent......................: 104 MB  1.7 MB/s
     http_req_blocked...............: avg=5.24µs   min=972ns   med=2.34µs   max=18.6ms   p(90)=4.06µs   p(95)=4.95µs   p(99.9)=346.09µs
     http_req_connecting............: avg=2.28µs   min=0s      med=0s       max=18.54ms  p(90)=0s       p(95)=0s       p(99.9)=249.12µs
     http_req_duration..............: avg=165.34ms min=1.8ms   med=165.61ms max=441.47ms p(90)=312.49ms p(95)=332.93ms p(99.9)=394.53ms
       { expected_response:true }...: avg=165.34ms min=1.8ms   med=165.61ms max=441.47ms p(90)=312.49ms p(95)=332.93ms p(99.9)=394.53ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 86246
     http_req_receiving.............: avg=72.21µs  min=26.52µs med=58.37µs  max=39.29ms  p(90)=94.78µs  p(95)=109.2µs  p(99.9)=1.31ms  
     http_req_sending...............: avg=27.93µs  min=4.67µs  med=10.68µs  max=94.09ms  p(90)=17.05µs  p(95)=20.28µs  p(99.9)=3.22ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=165.24ms min=1.74ms  med=165.52ms max=441.41ms p(90)=312.38ms p(95)=332.83ms p(99.9)=394.25ms
     http_reqs......................: 86246   1386.107077/s
     iteration_duration.............: avg=167.51ms min=4.07ms  med=168.09ms max=441.61ms p(90)=313.19ms p(95)=333.46ms p(99.9)=394.98ms
     iterations.....................: 85246   1370.035525/s
     success_rate...................: 100.00% ✓ 85246       ✗ 0    
     vus............................: 68      min=0         max=496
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

     checks.........................: 100.00% ✓ 190254      ✗ 0    
     data_received..................: 5.6 GB  90 MB/s
     data_sent......................: 77 MB   1.2 MB/s
     http_req_blocked...............: avg=5.81µs   min=1.02µs  med=2.27µs   max=10.69ms p(90)=3.96µs   p(95)=4.93µs   p(99.9)=557.89µs
     http_req_connecting............: avg=2.79µs   min=0s      med=0s       max=10.64ms p(90)=0s       p(95)=0s       p(99.9)=479.96µs
     http_req_duration..............: avg=221.77ms min=1.87ms  med=201.56ms max=1.16s   p(90)=431.55ms p(95)=483.7ms  p(99.9)=812.93ms
       { expected_response:true }...: avg=221.77ms min=1.87ms  med=201.56ms max=1.16s   p(90)=431.55ms p(95)=483.7ms  p(99.9)=812.93ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 64418
     http_req_receiving.............: avg=130.3µs  min=27.42µs med=59.09µs  max=229.8ms p(90)=92.95µs  p(95)=105.59µs p(99.9)=2.13ms  
     http_req_sending...............: avg=23.55µs  min=4.64µs  med=10.77µs  max=88.99ms p(90)=17.31µs  p(95)=20.04µs  p(99.9)=2.59ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=221.62ms min=1.81ms  med=201.28ms max=1.16s   p(90)=431.48ms p(95)=483.55ms p(99.9)=812.87ms
     http_reqs......................: 64418   1032.435282/s
     iteration_duration.............: avg=225.49ms min=4.44ms  med=205.59ms max=1.17s   p(90)=433.01ms p(95)=484.75ms p(99.9)=817.47ms
     iterations.....................: 63418   1016.408158/s
     success_rate...................: 100.00% ✓ 63418       ✗ 0    
     vus............................: 75      min=0         max=494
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

     checks.........................: 100.00% ✓ 67341      ✗ 0    
     data_received..................: 2.1 GB  31 MB/s
     data_sent......................: 28 MB   427 kB/s
     http_req_blocked...............: avg=12.77µs  min=1.36µs  med=3.23µs   max=23.5ms   p(90)=4.95µs   p(95)=6.15µs   p(99.9)=1.94ms 
     http_req_connecting............: avg=8.25µs   min=0s      med=0s       max=23.45ms  p(90)=0s       p(95)=0s       p(99.9)=1.91ms 
     http_req_duration..............: avg=615.07ms min=4.83ms  med=569.09ms max=3.31s    p(90)=1.21s    p(95)=1.33s    p(99.9)=2.38s  
       { expected_response:true }...: avg=615.07ms min=4.83ms  med=569.09ms max=3.31s    p(90)=1.21s    p(95)=1.33s    p(99.9)=2.38s  
     http_req_failed................: 0.00%   ✓ 0          ✗ 23447
     http_req_receiving.............: avg=184.81µs min=35.68µs med=80.06µs  max=169.24ms p(90)=115.91µs p(95)=129.83µs p(99.9)=30.76ms
     http_req_sending...............: avg=38.9µs   min=5.87µs  med=15.39µs  max=264.62ms p(90)=20.92µs  p(95)=23.8µs   p(99.9)=3.16ms 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=614.85ms min=4.76ms  med=568.86ms max=3.31s    p(90)=1.21s    p(95)=1.33s    p(99.9)=2.38s  
     http_reqs......................: 23447   355.303069/s
     iteration_duration.............: avg=642.65ms min=16.86ms med=605.12ms max=3.32s    p(90)=1.22s    p(95)=1.34s    p(99.9)=2.41s  
     iterations.....................: 22447   340.149613/s
     success_rate...................: 100.00% ✓ 22447      ✗ 0    
     vus............................: 55      min=0        max=499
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

     checks.........................: 100.00% ✓ 47247      ✗ 0    
     data_received..................: 1.5 GB  21 MB/s
     data_sent......................: 20 MB   294 kB/s
     http_req_blocked...............: avg=14.84µs  min=1.16µs  med=3.15µs   max=14.05ms  p(90)=4.8µs    p(95)=6.24µs   p(99.9)=2.25ms
     http_req_connecting............: avg=10.03µs  min=0s      med=0s       max=13.98ms  p(90)=0s       p(95)=0s       p(99.9)=2.22ms
     http_req_duration..............: avg=866.37ms min=7.41ms  med=791.32ms max=2.91s    p(90)=1.77s    p(95)=1.89s    p(99.9)=2.56s 
       { expected_response:true }...: avg=866.37ms min=7.41ms  med=791.32ms max=2.91s    p(90)=1.77s    p(95)=1.89s    p(99.9)=2.56s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 16749
     http_req_receiving.............: avg=153.72µs min=32.45µs med=87.13µs  max=129.74ms p(90)=124.59µs p(95)=141.12µs p(99.9)=2.39ms
     http_req_sending...............: avg=28.21µs  min=5.2µs   med=15.86µs  max=56.75ms  p(90)=20.93µs  p(95)=24.43µs  p(99.9)=2.01ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=866.19ms min=7.34ms  med=791.22ms max=2.91s    p(90)=1.77s    p(95)=1.89s    p(99.9)=2.56s 
     http_reqs......................: 16749   244.818465/s
     iteration_duration.............: avg=921.37ms min=30.37ms med=861.07ms max=2.92s    p(90)=1.78s    p(95)=1.9s     p(99.9)=2.58s 
     iterations.....................: 15749   230.201565/s
     success_rate...................: 100.00% ✓ 15749      ✗ 0    
     vus............................: 74      min=0        max=498
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

