## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.0 | 4,904 | 4,933 | 4,776 | 1.2% | 371 MB | 77.4 KB |  |
| fusion-fed-net-11 | 16.8.0 | 4,834 | 4,853 | 4,821 | 0.2% | 361 MB | 76.4 KB |  |
| fusion-aot-11 | 16.8.0 | 4,820 | 4,886 | 4,811 | 0.6% | 119 MB | 25.3 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 4,785 | 4,894 | 4,744 | 1.3% | 150 MB | 32.1 KB |  |
| fusion-fed-aot-11 | 16.8.0 | 4,774 | 4,817 | 4,757 | 0.6% | 109 MB | 23.5 KB |  |
| nitro-router | 16.8.0-rc.1 | 4,768 | 4,879 | 4,738 | 1.2% | 159 MB | 34.2 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,662 | 4,678 | 4,574 | 1.0% | 2,307 MB | 506.6 KB |  |
| hive-router | v0.3.21 | 4,034 | 4,071 | 4,015 | 0.6% | 193 MB | 49.1 KB |  |
| hive-router-nightly | v0.3.25-nightly.c8e89a46 | 3,981 | 3,986 | 3,976 | 0.1% | 186 MB | 47.8 KB |  |
| caliban | 3.2.1 | 1,402 | 1,402 | 1,399 | 0.1% | 10,952 MB | 7,998.9 KB |  |
| cosmo | 0.378.1 | 1,285 | 1,287 | 1,284 | 0.1% | 588 MB | 468.4 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 553 | 554 | 547 | 0.5% | 3,009 MB | 5,571.7 KB |  |
| hive-gateway | 2.15.10 | 270 | 271 | 268 | 0.5% | 3,754 MB | 14,238.9 KB |  |
| apollo-gateway | 2.14.4 | 242 | 243 | 242 | 0.2% | 2,475 MB | 10,471.2 KB |  |
| apollo-router | v2.19.1 | — | — | — | — | — | — | non-compatible response (5101 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.0-nightly.15a30865 | — | — | — | — | — | — | non-compatible response (3935 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (116699 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 892593      ✗ 0     
     data_received..................: 26 GB   429 MB/s
     data_sent......................: 359 MB  5.9 MB/s
     http_req_blocked...............: avg=71.61µs  min=791ns    med=2.11µs  max=152.04ms p(90)=3.66µs   p(95)=4.74µs   p(99.9)=28.13ms 
     http_req_connecting............: avg=67.89µs  min=0s       med=0s      max=151.99ms p(90)=0s       p(95)=0s       p(99.9)=27.01ms 
     http_req_duration..............: avg=45.62ms  min=695.28µs med=39.07ms max=248.86ms p(90)=93.91ms  p(95)=116.79ms p(99.9)=170.88ms
       { expected_response:true }...: avg=45.62ms  min=695.28µs med=39.07ms max=248.86ms p(90)=93.91ms  p(95)=116.79ms p(99.9)=170.88ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 298531
     http_req_receiving.............: avg=353.26µs min=21.35µs  med=53.27µs max=141.25ms p(90)=200.52µs p(95)=341.11µs p(99.9)=48.62ms 
     http_req_sending...............: avg=165.35µs min=4.18µs   med=8.71µs  max=103.08ms p(90)=15.95µs  p(95)=109.23µs p(99.9)=30.65ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.1ms   min=652.57µs med=38.71ms max=237.6ms  p(90)=92.66ms  p(95)=115.45ms p(99.9)=164.76ms
     http_reqs......................: 298531  4904.614146/s
     iteration_duration.............: avg=47.87ms  min=1.1ms    med=39.9ms  max=380.32ms p(90)=100.09ms p(95)=125.28ms p(99.9)=203.53ms
     iterations.....................: 297531  4888.184985/s
     success_rate...................: 100.00% ✓ 297531      ✗ 0     
     vus............................: 51      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 880491      ✗ 0     
     data_received..................: 26 GB   423 MB/s
     data_sent......................: 354 MB  5.8 MB/s
     http_req_blocked...............: avg=77.09µs  min=922ns    med=2.55µs  max=164.66ms p(90)=4µs      p(95)=5.12µs   p(99.9)=29.65ms 
     http_req_connecting............: avg=73.55µs  min=0s       med=0s      max=164.58ms p(90)=0s       p(95)=0s       p(99.9)=29.33ms 
     http_req_duration..............: avg=46.03ms  min=718.25µs med=39.68ms max=336.6ms  p(90)=94.1ms   p(95)=116.76ms p(99.9)=172.91ms
       { expected_response:true }...: avg=46.03ms  min=718.25µs med=39.68ms max=336.6ms  p(90)=94.1ms   p(95)=116.76ms p(99.9)=172.91ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 294497
     http_req_receiving.............: avg=400.43µs min=25.53µs  med=54.06µs max=245.54ms p(90)=202.81µs p(95)=351.33µs p(99.9)=52.26ms 
     http_req_sending...............: avg=176.25µs min=4.04µs   med=9.17µs  max=282.88ms p(90)=17.3µs   p(95)=114.31µs p(99.9)=31.81ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.45ms  min=683.3µs  med=39.29ms max=328.14ms p(90)=92.78ms  p(95)=115.29ms p(99.9)=165.37ms
     http_reqs......................: 294497  4834.779716/s
     iteration_duration.............: avg=48.53ms  min=1.09ms   med=40.78ms max=368.43ms p(90)=101.13ms p(95)=125.14ms p(99.9)=204.46ms
     iterations.....................: 293497  4818.362639/s
     success_rate...................: 100.00% ✓ 293497      ✗ 0     
     vus............................: 53      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 877647      ✗ 0     
     data_received..................: 26 GB   422 MB/s
     data_sent......................: 353 MB  5.8 MB/s
     http_req_blocked...............: avg=71.68µs  min=962ns    med=2.57µs  max=136.14ms p(90)=3.98µs   p(95)=5.04µs   p(99.9)=27.57ms 
     http_req_connecting............: avg=68.09µs  min=0s       med=0s      max=135.72ms p(90)=0s       p(95)=0s       p(99.9)=27.36ms 
     http_req_duration..............: avg=46.45ms  min=714.45µs med=39.34ms max=321.52ms p(90)=97.19ms  p(95)=121.12ms p(99.9)=176.07ms
       { expected_response:true }...: avg=46.45ms  min=714.45µs med=39.34ms max=321.52ms p(90)=97.19ms  p(95)=121.12ms p(99.9)=176.07ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 293549
     http_req_receiving.............: avg=342.82µs min=25.24µs  med=53.24µs max=147.62ms p(90)=207.72µs p(95)=358.38µs p(99.9)=46.51ms 
     http_req_sending...............: avg=162.77µs min=4.02µs   med=8.95µs  max=144.52ms p(90)=16.36µs  p(95)=114.9µs  p(99.9)=29.42ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.94ms  min=671.31µs med=38.99ms max=312.73ms p(90)=95.99ms  p(95)=119.77ms p(99.9)=172.31ms
     http_reqs......................: 293549  4820.259621/s
     iteration_duration.............: avg=48.68ms  min=1.12ms   med=40.22ms max=348.02ms p(90)=103.25ms p(95)=129.15ms p(99.9)=216.69ms
     iterations.....................: 292549  4803.83899/s
     success_rate...................: 100.00% ✓ 292549      ✗ 0     
     vus............................: 53      min=0         max=499 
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

     checks.........................: 100.00% ✓ 871536      ✗ 0     
     data_received..................: 26 GB   419 MB/s
     data_sent......................: 350 MB  5.7 MB/s
     http_req_blocked...............: avg=78.53µs  min=802ns    med=2.41µs  max=190.46ms p(90)=3.95µs   p(95)=5.05µs   p(99.9)=30.57ms 
     http_req_connecting............: avg=74.51µs  min=0s       med=0s      max=152.33ms p(90)=0s       p(95)=0s       p(99.9)=29.63ms 
     http_req_duration..............: avg=46.56ms  min=736.76µs med=39.74ms max=322.77ms p(90)=96.67ms  p(95)=119.01ms p(99.9)=176.72ms
       { expected_response:true }...: avg=46.56ms  min=736.76µs med=39.74ms max=322.77ms p(90)=96.67ms  p(95)=119.01ms p(99.9)=176.72ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 291512
     http_req_receiving.............: avg=362.71µs min=22.84µs  med=54.76µs max=201.8ms  p(90)=202.67µs p(95)=352.01µs p(99.9)=48.38ms 
     http_req_sending...............: avg=174.65µs min=3.97µs   med=8.76µs  max=200.8ms  p(90)=16.81µs  p(95)=116.46µs p(99.9)=30.97ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.02ms  min=694.54µs med=39.35ms max=291.71ms p(90)=95.37ms  p(95)=117.58ms p(99.9)=169.44ms
     http_reqs......................: 291512  4785.248541/s
     iteration_duration.............: avg=49.03ms  min=1.22ms   med=40.58ms max=332.8ms  p(90)=103.94ms p(95)=128.28ms p(99.9)=206.37ms
     iterations.....................: 290512  4768.833269/s
     success_rate...................: 100.00% ✓ 290512      ✗ 0     
     vus............................: 53      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 869490      ✗ 0     
     data_received..................: 25 GB   418 MB/s
     data_sent......................: 349 MB  5.7 MB/s
     http_req_blocked...............: avg=75.43µs  min=911ns    med=2.63µs  max=187.61ms p(90)=4.13µs   p(95)=5.29µs   p(99.9)=28.78ms 
     http_req_connecting............: avg=71.02µs  min=0s       med=0s      max=187.47ms p(90)=0s       p(95)=0s       p(99.9)=28.54ms 
     http_req_duration..............: avg=46.63ms  min=719.84µs med=39.82ms max=312.88ms p(90)=95.91ms  p(95)=118.88ms p(99.9)=180.81ms
       { expected_response:true }...: avg=46.63ms  min=719.84µs med=39.82ms max=312.88ms p(90)=95.91ms  p(95)=118.88ms p(99.9)=180.81ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 290830
     http_req_receiving.............: avg=386.46µs min=26.33µs  med=54.45µs max=148.83ms p(90)=215.44µs p(95)=360.68µs p(99.9)=52.97ms 
     http_req_sending...............: avg=170µs    min=3.99µs   med=9.19µs  max=268.89ms p(90)=16.4µs   p(95)=115.83µs p(99.9)=30.23ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.08ms  min=676.39µs med=39.46ms max=292.1ms  p(90)=94.69ms  p(95)=117.35ms p(99.9)=172.87ms
     http_reqs......................: 290830  4774.365782/s
     iteration_duration.............: avg=49.14ms  min=1.13ms   med=40.84ms max=366.49ms p(90)=102.37ms p(95)=129.23ms p(99.9)=209.74ms
     iterations.....................: 289830  4757.949437/s
     success_rate...................: 100.00% ✓ 289830      ✗ 0     
     vus............................: 53      min=0         max=500 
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

     checks.........................: 100.00% ✓ 868248      ✗ 0     
     data_received..................: 25 GB   417 MB/s
     data_sent......................: 349 MB  5.7 MB/s
     http_req_blocked...............: avg=75.94µs  min=792ns    med=2.48µs  max=142.05ms p(90)=3.99µs   p(95)=5.07µs   p(99.9)=31.04ms 
     http_req_connecting............: avg=72.31µs  min=0s       med=0s      max=141.98ms p(90)=0s       p(95)=0s       p(99.9)=30.39ms 
     http_req_duration..............: avg=47.01ms  min=720.19µs med=39.95ms max=276.04ms p(90)=97.79ms  p(95)=123.05ms p(99.9)=178.2ms 
       { expected_response:true }...: avg=47.01ms  min=720.19µs med=39.95ms max=276.04ms p(90)=97.79ms  p(95)=123.05ms p(99.9)=178.2ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 290416
     http_req_receiving.............: avg=378.56µs min=24.75µs  med=54.3µs  max=176.85ms p(90)=207.19µs p(95)=361.31µs p(99.9)=48.38ms 
     http_req_sending...............: avg=163.01µs min=4.07µs   med=9.02µs  max=132.97ms p(90)=16.68µs  p(95)=116.86µs p(99.9)=30ms    
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.47ms  min=682.63µs med=39.57ms max=264.15ms p(90)=96.52ms  p(95)=121.79ms p(99.9)=172.82ms
     http_reqs......................: 290416  4768.370748/s
     iteration_duration.............: avg=49.21ms  min=1.17ms   med=41.07ms max=364.61ms p(90)=103.55ms p(95)=130.27ms p(99.9)=205.56ms
     iterations.....................: 289416  4751.951643/s
     success_rate...................: 100.00% ✓ 289416      ✗ 0     
     vus............................: 53      min=0         max=499 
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

     checks.........................: 100.00% ✓ 849633      ✗ 0     
     data_received..................: 25 GB   408 MB/s
     data_sent......................: 342 MB  5.6 MB/s
     http_req_blocked...............: avg=68.34µs  min=842ns    med=2.22µs  max=139.87ms p(90)=3.98µs   p(95)=5.16µs   p(99.9)=25.73ms 
     http_req_connecting............: avg=64.37µs  min=0s       med=0s      max=139.81ms p(90)=0s       p(95)=0s       p(99.9)=25.01ms 
     http_req_duration..............: avg=48.37ms  min=763.25µs med=40.56ms max=304.22ms p(90)=102.23ms p(95)=127.07ms p(99.9)=189.05ms
       { expected_response:true }...: avg=48.37ms  min=763.25µs med=40.56ms max=304.22ms p(90)=102.23ms p(95)=127.07ms p(99.9)=189.05ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 284211
     http_req_receiving.............: avg=356.84µs min=23.85µs  med=52.72µs max=145.18ms p(90)=213.63µs p(95)=375.89µs p(99.9)=47.26ms 
     http_req_sending...............: avg=154.13µs min=4.03µs   med=9.12µs  max=191.2ms  p(90)=17.24µs  p(95)=118.23µs p(99.9)=27.35ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.86ms  min=727.7µs  med=40.22ms max=300.64ms p(90)=100.93ms p(95)=125.7ms  p(99.9)=182.95ms
     http_reqs......................: 284211  4662.335992/s
     iteration_duration.............: avg=50.29ms  min=1.26ms   med=41.63ms max=356.47ms p(90)=106.71ms p(95)=133.1ms  p(99.9)=214.29ms
     iterations.....................: 283211  4645.931504/s
     success_rate...................: 100.00% ✓ 283211      ✗ 0     
     vus............................: 55      min=0         max=498 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router (HotChocolate subgraphs) (v0.3.21)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 736089      ✗ 0     
     data_received..................: 22 GB   353 MB/s
     data_sent......................: 296 MB  4.8 MB/s
     http_req_blocked...............: avg=42.03µs  min=791ns    med=2.15µs  max=104.85ms p(90)=3.84µs   p(95)=5.08µs   p(99.9)=8.14ms  
     http_req_connecting............: avg=38.69µs  min=0s       med=0s      max=102.63ms p(90)=0s       p(95)=0s       p(99.9)=7.59ms  
     http_req_duration..............: avg=56.84ms  min=859.81µs med=47.83ms max=270.69ms p(90)=120.06ms p(95)=147.74ms p(99.9)=207.4ms 
       { expected_response:true }...: avg=56.84ms  min=859.81µs med=47.83ms max=270.69ms p(90)=120.06ms p(95)=147.74ms p(99.9)=207.4ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 246363
     http_req_receiving.............: avg=252.95µs min=25.21µs  med=53.24µs max=137.97ms p(90)=212.16µs p(95)=377.4µs  p(99.9)=35.96ms 
     http_req_sending...............: avg=114.37µs min=4.17µs   med=9.03µs  max=214.04ms p(90)=17.9µs   p(95)=124.79µs p(99.9)=19.88ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=56.47ms  min=815.25µs med=47.55ms max=270.52ms p(90)=119.35ms p(95)=146.76ms p(99.9)=202.9ms 
     http_reqs......................: 246363  4034.483068/s
     iteration_duration.............: avg=58.07ms  min=1.43ms   med=48.93ms max=314.1ms  p(90)=122.7ms  p(95)=150.84ms p(99.9)=221.06ms
     iterations.....................: 245363  4018.106895/s
     success_rate...................: 100.00% ✓ 245363      ✗ 0     
     vus............................: 61      min=0         max=497 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.25-nightly.c8e89a46)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 726762      ✗ 0     
     data_received..................: 21 GB   348 MB/s
     data_sent......................: 292 MB  4.8 MB/s
     http_req_blocked...............: avg=42.21µs  min=861ns    med=2.2µs   max=93.47ms  p(90)=3.83µs   p(95)=5.02µs   p(99.9)=7ms     
     http_req_connecting............: avg=39.14µs  min=0s       med=0s      max=93.39ms  p(90)=0s       p(95)=0s       p(99.9)=6.86ms  
     http_req_duration..............: avg=57.67ms  min=889.18µs med=49.21ms max=311.95ms p(90)=119.7ms  p(95)=146.89ms p(99.9)=207.07ms
       { expected_response:true }...: avg=57.67ms  min=889.18µs med=49.21ms max=311.95ms p(90)=119.7ms  p(95)=146.89ms p(99.9)=207.07ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 243254
     http_req_receiving.............: avg=271.78µs min=24.99µs  med=52.84µs max=112.33ms p(90)=219.54µs p(95)=382.55µs p(99.9)=40.41ms 
     http_req_sending...............: avg=112.83µs min=4.03µs   med=9.03µs  max=157.23ms p(90)=17.56µs  p(95)=125.91µs p(99.9)=20.46ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=57.28ms  min=842.5µs  med=48.94ms max=289.63ms p(90)=118.9ms  p(95)=145.95ms p(99.9)=202.02ms
     http_reqs......................: 243254  3981.439662/s
     iteration_duration.............: avg=58.81ms  min=1.52ms   med=50.15ms max=320.65ms p(90)=121.77ms p(95)=149.64ms p(99.9)=224.42ms
     iterations.....................: 242254  3965.072245/s
     success_rate...................: 100.00% ✓ 242254      ✗ 0     
     vus............................: 61      min=0         max=497 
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

     checks.........................: 100.00% ✓ 259341      ✗ 0    
     data_received..................: 7.6 GB  123 MB/s
     data_sent......................: 105 MB  1.7 MB/s
     http_req_blocked...............: avg=5.28µs   min=942ns   med=2.38µs   max=10.8ms  p(90)=4.1µs    p(95)=5.11µs   p(99.9)=431.63µs
     http_req_connecting............: avg=2.23µs   min=0s      med=0s       max=10.74ms p(90)=0s       p(95)=0s       p(99.9)=292.42µs
     http_req_duration..............: avg=163.1ms  min=1.95ms  med=136.66ms max=1.03s   p(90)=338.22ms p(95)=403.22ms p(99.9)=697ms   
       { expected_response:true }...: avg=163.1ms  min=1.95ms  med=136.66ms max=1.03s   p(90)=338.22ms p(95)=403.22ms p(99.9)=697ms   
     http_req_failed................: 0.00%   ✓ 0           ✗ 87447
     http_req_receiving.............: avg=72.25µs  min=26.26µs med=57.35µs  max=170.6ms p(90)=93.08µs  p(95)=108.42µs p(99.9)=1.55ms  
     http_req_sending...............: avg=29.08µs  min=4.73µs  med=10.9µs   max=99.35ms p(90)=17.02µs  p(95)=20.76µs  p(99.9)=3.57ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=163ms    min=1.91ms  med=136.54ms max=1.03s   p(90)=338.08ms p(95)=403.16ms p(99.9)=696.91ms
     http_reqs......................: 87447   1402.36167/s
     iteration_duration.............: avg=165.25ms min=6.54ms  med=138.93ms max=1.03s   p(90)=339.66ms p(95)=404.63ms p(99.9)=697.5ms 
     iterations.....................: 86447   1386.324966/s
     success_rate...................: 100.00% ✓ 86447       ✗ 0    
     vus............................: 73      min=0         max=494
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: cosmo (HotChocolate subgraphs) (0.378.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 237954      ✗ 0    
     data_received..................: 7.0 GB  112 MB/s
     data_sent......................: 96 MB   1.5 MB/s
     http_req_blocked...............: avg=5.38µs   min=902ns  med=2.06µs   max=12.29ms  p(90)=3.58µs   p(95)=4.52µs   p(99.9)=449.64µs
     http_req_connecting............: avg=2.68µs   min=0s     med=0s       max=12.23ms  p(90)=0s       p(95)=0s       p(99.9)=370.85µs
     http_req_duration..............: avg=177.61ms min=2.02ms med=175.16ms max=480.31ms p(90)=337.5ms  p(95)=361.74ms p(99.9)=429.42ms
       { expected_response:true }...: avg=177.61ms min=2.02ms med=175.16ms max=480.31ms p(90)=337.5ms  p(95)=361.74ms p(99.9)=429.42ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 80318
     http_req_receiving.............: avg=69.64µs  min=27µs   med=59.55µs  max=17.32ms  p(90)=95.9µs   p(95)=110.18µs p(99.9)=750.69µs
     http_req_sending...............: avg=28.09µs  min=4.48µs med=10.23µs  max=177.69ms p(90)=16.29µs  p(95)=19.51µs  p(99.9)=3ms     
     http_req_tls_handshaking.......: avg=0s       min=0s     med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=177.51ms min=1.96ms med=175.01ms max=480.23ms p(90)=337.42ms p(95)=361.65ms p(99.9)=429.35ms
     http_reqs......................: 80318   1285.296369/s
     iteration_duration.............: avg=180.07ms min=4.85ms med=177.93ms max=480.49ms p(90)=338.27ms p(95)=362.35ms p(99.9)=429.63ms
     iterations.....................: 79318   1269.293775/s
     success_rate...................: 100.00% ✓ 79318       ✗ 0    
     vus............................: 80      min=0         max=493
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway-router-runtime (HotChocolate subgraphs) (2.15.10)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 103413     ✗ 0    
     data_received..................: 3.1 GB  48 MB/s
     data_sent......................: 43 MB   664 kB/s
     http_req_blocked...............: avg=7.84µs   min=1.04µs  med=2.33µs   max=12.91ms  p(90)=3.95µs   p(95)=4.9µs    p(99.9)=1.44ms  
     http_req_connecting............: avg=4.56µs   min=0s      med=0s       max=12.85ms  p(90)=0s       p(95)=0s       p(99.9)=1.36ms  
     http_req_duration..............: avg=404.54ms min=3.36ms  med=374ms    max=1.58s    p(90)=803.23ms p(95)=874.83ms p(99.9)=1.28s   
       { expected_response:true }...: avg=404.54ms min=3.36ms  med=374ms    max=1.58s    p(90)=803.23ms p(95)=874.83ms p(99.9)=1.28s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 35471
     http_req_receiving.............: avg=77.23µs  min=27.51µs med=64.58µs  max=92.52ms  p(90)=100.66µs p(95)=114.81µs p(99.9)=887.08µs
     http_req_sending...............: avg=31.53µs  min=4.71µs  med=11.75µs  max=176.58ms p(90)=18.36µs  p(95)=20.62µs  p(99.9)=2.1ms   
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=404.43ms min=3.28ms  med=373.87ms max=1.58s    p(90)=803.17ms p(95)=874.73ms p(99.9)=1.28s   
     http_reqs......................: 35471   553.025147/s
     iteration_duration.............: avg=416.48ms min=16.59ms med=387.96ms max=1.58s    p(90)=806.8ms  p(95)=877.7ms  p(99.9)=1.28s   
     iterations.....................: 34471   537.434237/s
     success_rate...................: 100.00% ✓ 34471      ✗ 0    
     vus............................: 62      min=0        max=497
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway (HotChocolate subgraphs) (2.15.10)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 51552      ✗ 0    
     data_received..................: 1.6 GB  24 MB/s
     data_sent......................: 22 MB   325 kB/s
     http_req_blocked...............: avg=17.52µs  min=1.39µs  med=3.62µs   max=14.58ms p(90)=5.48µs  p(95)=7.1µs    p(99.9)=3.51ms
     http_req_connecting............: avg=11.88µs  min=0s      med=0s       max=14.52ms p(90)=0s      p(95)=0s       p(99.9)=3.11ms
     http_req_duration..............: avg=797.17ms min=5.4ms   med=719.08ms max=3.93s   p(90)=1.6s    p(95)=1.86s    p(99.9)=3.13s 
       { expected_response:true }...: avg=797.17ms min=5.4ms   med=719.08ms max=3.93s   p(90)=1.6s    p(95)=1.86s    p(99.9)=3.13s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 18184
     http_req_receiving.............: avg=99.55µs  min=36.22µs med=88.87µs  max=55.28ms p(90)=126.3µs p(95)=143.03µs p(99.9)=1.27ms
     http_req_sending...............: avg=30.3µs   min=5.43µs  med=17.96µs  max=21.86ms p(90)=23.49µs p(95)=26.95µs  p(99.9)=2.39ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s      p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=797.04ms min=5.32ms  med=718.98ms max=3.93s   p(90)=1.6s    p(95)=1.86s    p(99.9)=3.13s 
     http_reqs......................: 18184   270.477553/s
     iteration_duration.............: avg=843.61ms min=45.26ms med=779.8ms  max=3.93s   p(90)=1.61s   p(95)=1.88s    p(99.9)=3.14s 
     iterations.....................: 17184   255.603073/s
     success_rate...................: 100.00% ✓ 17184      ✗ 0    
     vus............................: 67      min=0        max=498
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-gateway (HotChocolate subgraphs) (2.14.4)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 46752      ✗ 0    
     data_received..................: 1.5 GB  21 MB/s
     data_sent......................: 20 MB   291 kB/s
     http_req_blocked...............: avg=14.23µs  min=1.38µs  med=3.53µs   max=9.27ms   p(90)=5.35µs   p(95)=6.92µs   p(99.9)=2.18ms
     http_req_connecting............: avg=9.02µs   min=0s      med=0s       max=9.22ms   p(90)=0s       p(95)=0s       p(99.9)=2.16ms
     http_req_duration..............: avg=875.14ms min=7.46ms  med=803.5ms  max=3.05s    p(90)=1.78s    p(95)=1.91s    p(99.9)=2.76s 
       { expected_response:true }...: avg=875.14ms min=7.46ms  med=803.5ms  max=3.05s    p(90)=1.78s    p(95)=1.91s    p(99.9)=2.76s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 16584
     http_req_receiving.............: avg=108.01µs min=37.11µs med=86.7µs   max=158.91ms p(90)=124.63µs p(95)=140.97µs p(99.9)=1.4ms 
     http_req_sending...............: avg=41.01µs  min=6.13µs  med=17.3µs   max=88.29ms  p(90)=23.09µs  p(95)=26.49µs  p(99.9)=3.16ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=874.99ms min=7.34ms  med=803.42ms max=3.05s    p(90)=1.78s    p(95)=1.91s    p(99.9)=2.76s 
     http_reqs......................: 16584   242.28661/s
     iteration_duration.............: avg=931.32ms min=26.2ms  med=874.51ms max=3.05s    p(90)=1.8s     p(95)=1.91s    p(99.9)=2.76s 
     iterations.....................: 15584   227.676949/s
     success_rate...................: 100.00% ✓ 15584      ✗ 0    
     vus............................: 80      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

