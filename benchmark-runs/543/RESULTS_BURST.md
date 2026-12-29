## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-aot-11 | 16.8.3 | 5,108 | 5,120 | 5,088 | 0.2% | 102 MB | 20.4 KB |  |
| nitro-router-fed | 16.8.3 | 5,096 | 5,112 | 5,093 | 0.2% | 131 MB | 26.4 KB |  |
| fusion-net-11 | 16.8.3 | 5,088 | 5,144 | 5,044 | 0.8% | 352 MB | 70.8 KB |  |
| nitro-router | 16.8.3 | 5,076 | 5,087 | 4,984 | 0.8% | 136 MB | 27.4 KB |  |
| fusion-fed-net-11 | 16.8.3 | 5,023 | 5,153 | 5,008 | 1.2% | 362 MB | 73.7 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 4,996 | 5,027 | 4,964 | 0.5% | 98 MB | 20.0 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,855 | 4,877 | 4,731 | 1.2% | 2,316 MB | 488.4 KB |  |
| hive-router | v0.3.27 | 4,751 | 4,766 | 4,641 | 1.3% | 122 MB | 26.4 KB |  |
| hive-router-nightly | v0.6.2-nightly.790a87bd | 4,584 | 4,615 | 4,581 | 0.3% | 125 MB | 27.9 KB |  |
| caliban | 3.2.1 | 1,624 | 1,649 | 1,596 | 1.3% | 11,402 MB | 7,189.7 KB |  |
| cosmo | 0.382.0 | 1,398 | 1,404 | 1,396 | 0.2% | 672 MB | 492.5 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,033 | 1,034 | 1,030 | 0.2% | 2,585 MB | 2,562.3 KB |  |
| hive-gateway | 3.3.0 | 351 | 352 | 345 | 0.8% | 3,051 MB | 8,900.2 KB |  |
| apollo-gateway | 2.14.5 | 240 | 240 | 238 | 0.4% | 2,355 MB | 10,046.7 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (1697 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.f5a9ce3e | — | — | — | — | — | — | non-compatible response (1172 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (277624 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 928608      ✗ 0     
     data_received..................: 27 GB   447 MB/s
     data_sent......................: 373 MB  6.1 MB/s
     http_req_blocked...............: avg=75.63µs  min=781ns    med=2.02µs  max=148.83ms p(90)=3.49µs  p(95)=4.54µs   p(99.9)=31.77ms 
     http_req_connecting............: avg=72.18µs  min=0s       med=0s      max=148.68ms p(90)=0s      p(95)=0s       p(99.9)=31.05ms 
     http_req_duration..............: avg=43.21ms  min=582.26µs med=36.85ms max=240.98ms p(90)=88.97ms p(95)=110.67ms p(99.9)=168.49ms
       { expected_response:true }...: avg=43.21ms  min=582.26µs med=36.85ms max=240.98ms p(90)=88.97ms p(95)=110.67ms p(99.9)=168.49ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 310536
     http_req_receiving.............: avg=367.67µs min=25.6µs   med=52.2µs  max=133.29ms p(90)=187.3µs p(95)=325.67µs p(99.9)=50.17ms 
     http_req_sending...............: avg=164.53µs min=3.91µs   med=8.45µs  max=126.92ms p(90)=15.76µs p(95)=105.11µs p(99.9)=29.73ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.68ms  min=546.22µs med=36.45ms max=235.12ms p(90)=87.72ms p(95)=109.25ms p(99.9)=160.26ms
     http_reqs......................: 310536  5108.997931/s
     iteration_duration.............: avg=46.01ms  min=862.67µs med=38.14ms max=344.12ms p(90)=96.62ms p(95)=119.65ms p(99.9)=213.25ms
     iterations.....................: 309536  5092.545739/s
     success_rate...................: 100.00% ✓ 309536      ✗ 0     
     vus............................: 92      min=50        max=498 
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

     checks.........................: 100.00% ✓ 926223      ✗ 0     
     data_received..................: 27 GB   446 MB/s
     data_sent......................: 372 MB  6.1 MB/s
     http_req_blocked...............: avg=73.71µs  min=811ns    med=2.06µs  max=157.84ms p(90)=3.52µs   p(95)=4.56µs   p(99.9)=30.21ms 
     http_req_connecting............: avg=70.53µs  min=0s       med=0s      max=157.8ms  p(90)=0s       p(95)=0s       p(99.9)=29.96ms 
     http_req_duration..............: avg=43.45ms  min=595.26µs med=37.1ms  max=287.75ms p(90)=89.55ms  p(95)=109.88ms p(99.9)=165.09ms
       { expected_response:true }...: avg=43.45ms  min=595.26µs med=37.1ms  max=287.75ms p(90)=89.55ms  p(95)=109.88ms p(99.9)=165.09ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 309741
     http_req_receiving.............: avg=367.92µs min=23.45µs  med=51.51µs max=210.45ms p(90)=191.83µs p(95)=328.08µs p(99.9)=49.2ms  
     http_req_sending...............: avg=169.81µs min=3.83µs   med=8.55µs  max=237.56ms p(90)=15.55µs  p(95)=105.67µs p(99.9)=30.27ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.91ms  min=555.49µs med=36.69ms max=274.05ms p(90)=88.34ms  p(95)=108.42ms p(99.9)=159.09ms
     http_reqs......................: 309741  5096.211985/s
     iteration_duration.............: avg=46.09ms  min=965.51µs med=38.43ms max=326.03ms p(90)=96.88ms  p(95)=119.77ms p(99.9)=198.7ms 
     iterations.....................: 308741  5079.758845/s
     success_rate...................: 100.00% ✓ 308741      ✗ 0     
     vus............................: 92      min=50        max=500 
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

     checks.........................: 100.00% ✓ 924417      ✗ 0     
     data_received..................: 27 GB   445 MB/s
     data_sent......................: 371 MB  6.1 MB/s
     http_req_blocked...............: avg=77.92µs  min=791ns    med=2.44µs  max=166.55ms p(90)=3.8µs    p(95)=4.83µs   p(99.9)=31.15ms 
     http_req_connecting............: avg=73.92µs  min=0s       med=0s      max=166.48ms p(90)=0s       p(95)=0s       p(99.9)=30.15ms 
     http_req_duration..............: avg=43.48ms  min=578.94µs med=37.42ms max=264.42ms p(90)=89.17ms  p(95)=110.8ms  p(99.9)=169.79ms
       { expected_response:true }...: avg=43.48ms  min=578.94µs med=37.42ms max=264.42ms p(90)=89.17ms  p(95)=110.8ms  p(99.9)=169.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 309139
     http_req_receiving.............: avg=407.82µs min=25.39µs  med=52.59µs max=187.38ms p(90)=197.37µs p(95)=333.14µs p(99.9)=52.6ms  
     http_req_sending...............: avg=183.15µs min=3.85µs   med=8.81µs  max=124.53ms p(90)=15.4µs   p(95)=108.17µs p(99.9)=33.38ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.88ms  min=525.02µs med=36.97ms max=239.35ms p(90)=87.79ms  p(95)=109.4ms  p(99.9)=161.99ms
     http_reqs......................: 309139  5088.930917/s
     iteration_duration.............: avg=46.22ms  min=897.78µs med=38.52ms max=375.86ms p(90)=97.18ms  p(95)=121ms    p(99.9)=199.36ms
     iterations.....................: 308139  5072.46929/s
     success_rate...................: 100.00% ✓ 308139      ✗ 0     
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

     checks.........................: 100.00% ✓ 922290      ✗ 0     
     data_received..................: 27 GB   444 MB/s
     data_sent......................: 371 MB  6.1 MB/s
     http_req_blocked...............: avg=74.1µs   min=801ns    med=2.15µs  max=165.4ms  p(90)=3.64µs   p(95)=4.74µs   p(99.9)=28.64ms 
     http_req_connecting............: avg=70.84µs  min=0s       med=0s      max=165.31ms p(90)=0s       p(95)=0s       p(99.9)=28.4ms  
     http_req_duration..............: avg=43.43ms  min=586.88µs med=37.23ms max=286.76ms p(90)=89.12ms  p(95)=110.78ms p(99.9)=164.84ms
       { expected_response:true }...: avg=43.43ms  min=586.88µs med=37.23ms max=286.76ms p(90)=89.12ms  p(95)=110.78ms p(99.9)=164.84ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 308430
     http_req_receiving.............: avg=349.68µs min=23.95µs  med=52.32µs max=160.08ms p(90)=188.24µs p(95)=321.85µs p(99.9)=46.47ms 
     http_req_sending...............: avg=168.25µs min=3.89µs   med=8.66µs  max=111.34ms p(90)=15.62µs  p(95)=103.57µs p(99.9)=29.25ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.91ms  min=549.2µs  med=36.82ms max=286.16ms p(90)=87.86ms  p(95)=109.45ms p(99.9)=161.06ms
     http_reqs......................: 308430  5076.666551/s
     iteration_duration.............: avg=46.29ms  min=848.35µs med=38.58ms max=385.32ms p(90)=97.83ms  p(95)=121.01ms p(99.9)=197.99ms
     iterations.....................: 307430  5060.206847/s
     success_rate...................: 100.00% ✓ 307430      ✗ 0     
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

     checks.........................: 100.00% ✓ 912543      ✗ 0     
     data_received..................: 27 GB   440 MB/s
     data_sent......................: 367 MB  6.0 MB/s
     http_req_blocked...............: avg=80.83µs  min=972ns    med=2.51µs  max=168.97ms p(90)=3.84µs   p(95)=4.86µs   p(99.9)=33.01ms 
     http_req_connecting............: avg=76.79µs  min=0s       med=0s      max=168.9ms  p(90)=0s       p(95)=0s       p(99.9)=32.39ms 
     http_req_duration..............: avg=43.71ms  min=577.72µs med=37.72ms max=321.05ms p(90)=89.27ms  p(95)=110.85ms p(99.9)=172.83ms
       { expected_response:true }...: avg=43.71ms  min=577.72µs med=37.72ms max=321.05ms p(90)=89.27ms  p(95)=110.85ms p(99.9)=172.83ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 305181
     http_req_receiving.............: avg=402.42µs min=22.63µs  med=53.24µs max=199.7ms  p(90)=204.45µs p(95)=342.51µs p(99.9)=50.99ms 
     http_req_sending...............: avg=170.32µs min=3.93µs   med=8.75µs  max=170.4ms  p(90)=15.47µs  p(95)=109.37µs p(99.9)=31.08ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.13ms  min=542.96µs med=37.29ms max=312.47ms p(90)=87.87ms  p(95)=109.24ms p(99.9)=167.91ms
     http_reqs......................: 305181  5023.410683/s
     iteration_duration.............: avg=46.81ms  min=879.37µs med=39.03ms max=363.68ms p(90)=97.53ms  p(95)=122.96ms p(99.9)=225.77ms
     iterations.....................: 304181  5006.950252/s
     success_rate...................: 100.00% ✓ 304181      ✗ 0     
     vus............................: 91      min=50        max=500 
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

     checks.........................: 100.00% ✓ 907926      ✗ 0     
     data_received..................: 27 GB   437 MB/s
     data_sent......................: 365 MB  6.0 MB/s
     http_req_blocked...............: avg=80.09µs  min=931ns    med=2.52µs  max=148.66ms p(90)=3.86µs   p(95)=4.9µs    p(99.9)=32.58ms 
     http_req_connecting............: avg=76.26µs  min=0s       med=0s      max=148.56ms p(90)=0s       p(95)=0s       p(99.9)=32.18ms 
     http_req_duration..............: avg=44.39ms  min=604.79µs med=38.08ms max=314.73ms p(90)=91.51ms  p(95)=113.28ms p(99.9)=168.41ms
       { expected_response:true }...: avg=44.39ms  min=604.79µs med=38.08ms max=314.73ms p(90)=91.51ms  p(95)=113.28ms p(99.9)=168.41ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 303642
     http_req_receiving.............: avg=368.36µs min=24.7µs   med=53.04µs max=206.65ms p(90)=201.56µs p(95)=340.44µs p(99.9)=48.78ms 
     http_req_sending...............: avg=169.92µs min=4.02µs   med=8.9µs   max=283.85ms p(90)=15.83µs  p(95)=110.44µs p(99.9)=29.68ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.85ms  min=558.86µs med=37.68ms max=314.33ms p(90)=90.29ms  p(95)=111.8ms  p(99.9)=163.79ms
     http_reqs......................: 303642  4996.616117/s
     iteration_duration.............: avg=47.06ms  min=903.34µs med=39.15ms max=383.65ms p(90)=99.3ms   p(95)=122.23ms p(99.9)=205.66ms
     iterations.....................: 302642  4980.160501/s
     success_rate...................: 100.00% ✓ 302642      ✗ 0     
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

     checks.........................: 100.00% ✓ 882687      ✗ 0     
     data_received..................: 26 GB   424 MB/s
     data_sent......................: 355 MB  5.8 MB/s
     http_req_blocked...............: avg=70.35µs  min=802ns    med=2.22µs  max=137.37ms p(90)=3.87µs   p(95)=5.03µs   p(99.9)=29.45ms 
     http_req_connecting............: avg=66.85µs  min=0s       med=0s      max=137.32ms p(90)=0s       p(95)=0s       p(99.9)=29.28ms 
     http_req_duration..............: avg=46.39ms  min=625.52µs med=39.49ms max=340.77ms p(90)=96.7ms   p(95)=119.97ms p(99.9)=179.04ms
       { expected_response:true }...: avg=46.39ms  min=625.52µs med=39.49ms max=340.77ms p(90)=96.7ms   p(95)=119.97ms p(99.9)=179.04ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 295229
     http_req_receiving.............: avg=366.07µs min=24.71µs  med=52.67µs max=139.68ms p(90)=205.81µs p(95)=360.3µs  p(99.9)=47.56ms 
     http_req_sending...............: avg=161.36µs min=4.05µs   med=8.81µs  max=128.3ms  p(90)=16.49µs  p(95)=113.18µs p(99.9)=29.82ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.87ms  min=586.79µs med=39.09ms max=332.35ms p(90)=95.49ms  p(95)=118.59ms p(99.9)=175.22ms
     http_reqs......................: 295229  4855.162283/s
     iteration_duration.............: avg=48.4ms   min=1.05ms   med=40.36ms max=351.06ms p(90)=101.85ms p(95)=127.18ms p(99.9)=203.79ms
     iterations.....................: 294229  4838.716872/s
     success_rate...................: 100.00% ✓ 294229      ✗ 0     
     vus............................: 94      min=50        max=500 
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

     checks.........................: 100.00% ✓ 864744      ✗ 0     
     data_received..................: 25 GB   416 MB/s
     data_sent......................: 348 MB  5.7 MB/s
     http_req_blocked...............: avg=64.88µs  min=811ns    med=2.08µs  max=137.52ms p(90)=3.69µs   p(95)=4.86µs   p(99.9)=23.08ms 
     http_req_connecting............: avg=61.42µs  min=0s       med=0s      max=137.29ms p(90)=0s       p(95)=0s       p(99.9)=22.38ms 
     http_req_duration..............: avg=47.55ms  min=689.77µs med=40.27ms max=324.74ms p(90)=100.08ms p(95)=123.38ms p(99.9)=174.36ms
       { expected_response:true }...: avg=47.55ms  min=689.77µs med=40.27ms max=324.74ms p(90)=100.08ms p(95)=123.38ms p(99.9)=174.36ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 289248
     http_req_receiving.............: avg=318.07µs min=22.68µs  med=52.67µs max=127.77ms p(90)=205.27µs p(95)=361.34µs p(99.9)=43.44ms 
     http_req_sending...............: avg=148.78µs min=4.02µs   med=8.67µs  max=160.01ms p(90)=16.41µs  p(95)=115.31µs p(99.9)=27.72ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.08ms  min=640.75µs med=39.94ms max=297.85ms p(90)=99.06ms  p(95)=122.16ms p(99.9)=169.84ms
     http_reqs......................: 289248  4751.588579/s
     iteration_duration.............: avg=49.41ms  min=1.36ms   med=41.03ms max=335.12ms p(90)=104.86ms p(95)=129.65ms p(99.9)=208.69ms
     iterations.....................: 288248  4735.161193/s
     success_rate...................: 100.00% ✓ 288248      ✗ 0     
     vus............................: 52      min=0         max=500 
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

     checks.........................: 100.00% ✓ 834843      ✗ 0     
     data_received..................: 24 GB   401 MB/s
     data_sent......................: 336 MB  5.5 MB/s
     http_req_blocked...............: avg=72.67µs  min=951ns    med=2.67µs  max=169.21ms p(90)=4.28µs   p(95)=5.5µs    p(99.9)=27.21ms 
     http_req_connecting............: avg=68.4µs   min=0s       med=0s      max=162.72ms p(90)=0s       p(95)=0s       p(99.9)=26.08ms 
     http_req_duration..............: avg=49.11ms  min=718.28µs med=41.22ms max=260.83ms p(90)=104ms    p(95)=129.45ms p(99.9)=188.45ms
       { expected_response:true }...: avg=49.11ms  min=718.28µs med=41.22ms max=260.83ms p(90)=104ms    p(95)=129.45ms p(99.9)=188.45ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 279281
     http_req_receiving.............: avg=386.09µs min=26.43µs  med=55.01µs max=137.58ms p(90)=221.26µs p(95)=389.94µs p(99.9)=51.27ms 
     http_req_sending...............: avg=168.54µs min=4.28µs   med=9.27µs  max=145.58ms p(90)=17.73µs  p(95)=124.95µs p(99.9)=30.54ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.55ms  min=671.69µs med=40.86ms max=257.83ms p(90)=102.63ms p(95)=128.12ms p(99.9)=182.33ms
     http_reqs......................: 279281  4584.167405/s
     iteration_duration.............: avg=51.19ms  min=1.31ms   med=42.28ms max=386.81ms p(90)=109.25ms p(95)=136.58ms p(99.9)=211.2ms 
     iterations.....................: 278281  4567.75323/s
     success_rate...................: 100.00% ✓ 278281      ✗ 0     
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

     checks.........................: 100.00% ✓ 298965      ✗ 0     
     data_received..................: 8.8 GB  142 MB/s
     data_sent......................: 121 MB  2.0 MB/s
     http_req_blocked...............: avg=4.25µs   min=932ns   med=2.19µs   max=10.5ms   p(90)=3.7µs    p(95)=4.62µs   p(99.9)=235.42µs
     http_req_connecting............: avg=1.46µs   min=0s      med=0s       max=10.43ms  p(90)=0s       p(95)=0s       p(99.9)=169.55µs
     http_req_duration..............: avg=141.6ms  min=1.62ms  med=117.2ms  max=982.37ms p(90)=297.78ms p(95)=359.49ms p(99.9)=669.67ms
       { expected_response:true }...: avg=141.6ms  min=1.62ms  med=117.2ms  max=982.37ms p(90)=297.78ms p(95)=359.49ms p(99.9)=669.67ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 100655
     http_req_receiving.............: avg=75.59µs  min=28.09µs med=57.27µs  max=78.27ms  p(90)=93.31µs  p(95)=111.27µs p(99.9)=2.08ms  
     http_req_sending...............: avg=33.36µs  min=4.72µs  med=10.48µs  max=264.22ms p(90)=16.51µs  p(95)=20.75µs  p(99.9)=3.66ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=141.5ms  min=1.58ms  med=117.07ms max=982.3ms  p(90)=297.66ms p(95)=359.39ms p(99.9)=669.6ms 
     http_reqs......................: 100655  1624.231656/s
     iteration_duration.............: avg=143.25ms min=6.71ms  med=118.97ms max=982.54ms p(90)=298.99ms p(95)=360.56ms p(99.9)=670.13ms
     iterations.....................: 99655   1608.095034/s
     success_rate...................: 100.00% ✓ 99655       ✗ 0     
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

     checks.........................: 100.00% ✓ 257991      ✗ 0    
     data_received..................: 7.6 GB  122 MB/s
     data_sent......................: 105 MB  1.7 MB/s
     http_req_blocked...............: avg=4.83µs   min=922ns   med=2.25µs   max=11.03ms  p(90)=3.86µs   p(95)=4.77µs   p(99.9)=320.14µs
     http_req_connecting............: avg=1.94µs   min=0s      med=0s       max=10.97ms  p(90)=0s       p(95)=0s       p(99.9)=207.58µs
     http_req_duration..............: avg=163.94ms min=1.8ms   med=163.3ms  max=442.15ms p(90)=308.99ms p(95)=329.66ms p(99.9)=387.71ms
       { expected_response:true }...: avg=163.94ms min=1.8ms   med=163.3ms  max=442.15ms p(90)=308.99ms p(95)=329.66ms p(99.9)=387.71ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 86997
     http_req_receiving.............: avg=71.75µs  min=26.94µs med=57.66µs  max=26.06ms  p(90)=94.01µs  p(95)=109.87µs p(99.9)=1.47ms  
     http_req_sending...............: avg=28.43µs  min=4.65µs  med=10.26µs  max=165.81ms p(90)=17.01µs  p(95)=20.62µs  p(99.9)=3.29ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=163.84ms min=1.75ms  med=163.2ms  max=442.1ms  p(90)=308.91ms p(95)=329.56ms p(99.9)=387.61ms
     http_reqs......................: 86997   1398.486447/s
     iteration_duration.............: avg=166.07ms min=3.95ms  med=165.85ms max=442.33ms p(90)=309.58ms p(95)=330.16ms p(99.9)=388.05ms
     iterations.....................: 85997   1382.411336/s
     success_rate...................: 100.00% ✓ 85997       ✗ 0    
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

     checks.........................: 100.00% ✓ 190680      ✗ 0    
     data_received..................: 5.7 GB  91 MB/s
     data_sent......................: 78 MB   1.2 MB/s
     http_req_blocked...............: avg=9.03µs   min=962ns   med=2.25µs   max=216.89ms p(90)=3.83µs   p(95)=4.75µs   p(99.9)=498.79µs
     http_req_connecting............: avg=2.7µs    min=0s      med=0s       max=15.84ms  p(90)=0s       p(95)=0s       p(99.9)=392.06µs
     http_req_duration..............: avg=221.25ms min=1.87ms  med=205.2ms  max=1.16s    p(90)=429.18ms p(95)=476.79ms p(99.9)=794.2ms 
       { expected_response:true }...: avg=221.25ms min=1.87ms  med=205.2ms  max=1.16s    p(90)=429.18ms p(95)=476.79ms p(99.9)=794.2ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 64560
     http_req_receiving.............: avg=72.92µs  min=27.23µs med=57.44µs  max=185.34ms p(90)=92.17µs  p(95)=105.1µs  p(99.9)=1.04ms  
     http_req_sending...............: avg=29.2µs   min=4.38µs  med=10.78µs  max=155.4ms  p(90)=17.41µs  p(95)=20.12µs  p(99.9)=2.86ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=221.14ms min=1.83ms  med=205.1ms  max=1.16s    p(90)=429.09ms p(95)=476.63ms p(99.9)=794.11ms
     http_reqs......................: 64560   1033.320108/s
     iteration_duration.............: avg=224.97ms min=13.06ms med=209.82ms max=1.17s    p(90)=430.66ms p(95)=477.98ms p(99.9)=802.43ms
     iterations.....................: 63560   1017.31453/s
     success_rate...................: 100.00% ✓ 63560       ✗ 0    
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

     checks.........................: 100.00% ✓ 66738      ✗ 0    
     data_received..................: 2.0 GB  31 MB/s
     data_sent......................: 28 MB   423 kB/s
     http_req_blocked...............: avg=12.05µs  min=1.19µs  med=3.17µs   max=14.47ms p(90)=4.77µs   p(95)=5.91µs   p(99.9)=2.13ms
     http_req_connecting............: avg=7.65µs   min=0s      med=0s       max=14.17ms p(90)=0s       p(95)=0s       p(99.9)=2.11ms
     http_req_duration..............: avg=620.73ms min=4.86ms  med=571.06ms max=3.3s    p(90)=1.22s    p(95)=1.34s    p(99.9)=2.38s 
       { expected_response:true }...: avg=620.73ms min=4.86ms  med=571.06ms max=3.3s    p(90)=1.22s    p(95)=1.34s    p(99.9)=2.38s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 23246
     http_req_receiving.............: avg=84.89µs  min=34.75µs med=75.77µs  max=6.19ms  p(90)=112.88µs p(95)=127.44µs p(99.9)=1.01ms
     http_req_sending...............: avg=23.91µs  min=5.74µs  med=14.34µs  max=28.51ms p(90)=19.93µs  p(95)=22.6µs   p(99.9)=1.82ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=620.62ms min=4.8ms   med=570.96ms max=3.3s    p(90)=1.22s    p(95)=1.34s    p(99.9)=2.38s 
     http_reqs......................: 23246   351.992961/s
     iteration_duration.............: avg=648.76ms min=32.75ms med=606.13ms max=3.3s    p(90)=1.23s    p(95)=1.35s    p(99.9)=2.39s 
     iterations.....................: 22246   336.850874/s
     success_rate...................: 100.00% ✓ 22246      ✗ 0    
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

     checks.........................: 100.00% ✓ 46533      ✗ 0    
     data_received..................: 1.4 GB  21 MB/s
     data_sent......................: 20 MB   289 kB/s
     http_req_blocked...............: avg=14.29µs  min=1.13µs  med=3.2µs    max=7.66ms  p(90)=4.92µs   p(95)=6.42µs   p(99.9)=2.18ms
     http_req_connecting............: avg=9.49µs   min=0s      med=0s       max=7.6ms   p(90)=0s       p(95)=0s       p(99.9)=2.16ms
     http_req_duration..............: avg=878.92ms min=7.56ms  med=807.16ms max=3.22s   p(90)=1.78s    p(95)=1.9s     p(99.9)=2.58s 
       { expected_response:true }...: avg=878.92ms min=7.56ms  med=807.16ms max=3.22s   p(90)=1.78s    p(95)=1.9s     p(99.9)=2.58s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 16511
     http_req_receiving.............: avg=95.92µs  min=32.83µs med=84.45µs  max=37.94ms p(90)=123.22µs p(95)=139.48µs p(99.9)=1.01ms
     http_req_sending...............: avg=35.57µs  min=5.48µs  med=16.16µs  max=139.4ms p(90)=21.43µs  p(95)=25.02µs  p(99.9)=3.33ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=878.79ms min=7.49ms  med=807.1ms  max=3.22s   p(90)=1.78s    p(95)=1.9s     p(99.9)=2.58s 
     http_reqs......................: 16511   240.958854/s
     iteration_duration.............: avg=935.55ms min=50.61ms med=876.83ms max=3.22s   p(90)=1.79s    p(95)=1.91s    p(99.9)=2.58s 
     iterations.....................: 15511   226.365017/s
     success_rate...................: 100.00% ✓ 15511      ✗ 0    
     vus............................: 84      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

