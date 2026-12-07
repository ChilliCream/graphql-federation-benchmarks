## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.0 | 5,163 | 5,170 | 5,157 | 0.1% | 363 MB | 72.0 KB |  |
| nitro-router | 16.8.0-rc.1 | 5,072 | 5,179 | 5,039 | 1.2% | 133 MB | 26.9 KB |  |
| fusion-aot-11 | 16.8.0 | 5,018 | 5,082 | 4,932 | 1.2% | 102 MB | 20.9 KB |  |
| fusion-fed-aot-11 | 16.8.0 | 5,018 | 5,156 | 5,016 | 1.2% | 99 MB | 20.2 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 5,009 | 5,013 | 4,991 | 0.2% | 135 MB | 27.6 KB |  |
| fusion-fed-net-11 | 16.8.0 | 4,990 | 5,016 | 4,981 | 0.3% | 351 MB | 71.9 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,859 | 4,873 | 4,848 | 0.2% | 2,314 MB | 487.8 KB |  |
| hive-router-nightly | v0.3.26-nightly.839faefe | 4,725 | 4,755 | 4,609 | 1.4% | 166 MB | 36.0 KB |  |
| hive-router | v0.3.21 | 4,705 | 4,712 | 4,695 | 0.2% | 163 MB | 35.6 KB |  |
| caliban | 3.2.1 | 1,800 | 1,802 | 1,795 | 0.2% | 10,787 MB | 6,136.8 KB |  |
| cosmo | 0.378.1 | 1,389 | 1,392 | 1,386 | 0.2% | 596 MB | 439.2 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 565 | 567 | 560 | 0.5% | 2,996 MB | 5,430.8 KB |  |
| hive-gateway | 2.15.10 | 269 | 270 | 267 | 0.5% | 3,752 MB | 14,283.9 KB |  |
| apollo-gateway | 2.14.4 | 246 | 248 | 246 | 0.4% | 2,476 MB | 10,306.0 KB |  |
| apollo-router | v2.19.1 | — | — | — | — | — | — | non-compatible response (2639 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.0-nightly.5b0c76b9 | — | — | — | — | — | — | non-compatible response (2782 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (304454 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 938004      ✗ 0     
     data_received..................: 27 GB   452 MB/s
     data_sent......................: 377 MB  6.2 MB/s
     http_req_blocked...............: avg=75.81µs  min=781ns    med=2.07µs  max=151.49ms p(90)=3.53µs   p(95)=4.53µs   p(99.9)=30.66ms 
     http_req_connecting............: avg=72.31µs  min=0s       med=0s      max=151.44ms p(90)=0s       p(95)=0s       p(99.9)=29.81ms 
     http_req_duration..............: avg=43.08ms  min=562.45µs med=37.23ms max=248.99ms p(90)=88.72ms  p(95)=109.25ms p(99.9)=160.22ms
       { expected_response:true }...: avg=43.08ms  min=562.45µs med=37.23ms max=248.99ms p(90)=88.72ms  p(95)=109.25ms p(99.9)=160.22ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 313668
     http_req_receiving.............: avg=356.89µs min=21.35µs  med=51.72µs max=135.36ms p(90)=191.05µs p(95)=321.57µs p(99.9)=46.69ms 
     http_req_sending...............: avg=168.55µs min=3.94µs   med=8.5µs   max=122.35ms p(90)=15.14µs  p(95)=102.79µs p(99.9)=29.87ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.56ms  min=528.93µs med=36.82ms max=243.75ms p(90)=87.6ms   p(95)=107.94ms p(99.9)=155.79ms
     http_reqs......................: 313668  5163.231381/s
     iteration_duration.............: avg=45.55ms  min=880.46µs med=38.22ms max=357.96ms p(90)=96.08ms  p(95)=118.36ms p(99.9)=186.54ms
     iterations.....................: 312668  5146.770565/s
     success_rate...................: 100.00% ✓ 312668      ✗ 0     
     vus............................: 90      min=50        max=499 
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

     checks.........................: 100.00% ✓ 921417      ✗ 0     
     data_received..................: 27 GB   444 MB/s
     data_sent......................: 370 MB  6.1 MB/s
     http_req_blocked...............: avg=77.37µs  min=851ns    med=2.46µs  max=178.89ms p(90)=3.79µs  p(95)=4.8µs    p(99.9)=30.5ms  
     http_req_connecting............: avg=73.45µs  min=0s       med=0s      max=147.59ms p(90)=0s      p(95)=0s       p(99.9)=30.11ms 
     http_req_duration..............: avg=43.74ms  min=574.81µs med=37.52ms max=305.8ms  p(90)=89.79ms p(95)=111.91ms p(99.9)=170.57ms
       { expected_response:true }...: avg=43.74ms  min=574.81µs med=37.52ms max=305.8ms  p(90)=89.79ms p(95)=111.91ms p(99.9)=170.57ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 308139
     http_req_receiving.............: avg=390.05µs min=22.55µs  med=51.38µs max=191.31ms p(90)=201.4µs p(95)=336.07µs p(99.9)=52.5ms  
     http_req_sending...............: avg=172.13µs min=3.89µs   med=8.71µs  max=162.26ms p(90)=15.62µs p(95)=110.16µs p(99.9)=31.15ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.18ms  min=539.68µs med=37.13ms max=305.48ms p(90)=88.56ms p(95)=110.42ms p(99.9)=163.76ms
     http_reqs......................: 308139  5072.163033/s
     iteration_duration.............: avg=46.37ms  min=882.26µs med=38.66ms max=339.9ms  p(90)=97.09ms p(95)=121.99ms p(99.9)=208.46ms
     iterations.....................: 307139  5055.7024/s
     success_rate...................: 100.00% ✓ 307139      ✗ 0     
     vus............................: 90      min=50        max=500 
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

     checks.........................: 100.00% ✓ 911688      ✗ 0     
     data_received..................: 27 GB   439 MB/s
     data_sent......................: 366 MB  6.0 MB/s
     http_req_blocked...............: avg=75.46µs  min=801ns    med=2.22µs  max=140.35ms p(90)=3.68µs   p(95)=4.75µs   p(99.9)=29.84ms 
     http_req_connecting............: avg=71.65µs  min=0s       med=0s      max=140.3ms  p(90)=0s       p(95)=0s       p(99.9)=29.23ms 
     http_req_duration..............: avg=44.27ms  min=575.69µs med=37.96ms max=296.95ms p(90)=90.65ms  p(95)=113.6ms  p(99.9)=168.64ms
       { expected_response:true }...: avg=44.27ms  min=575.69µs med=37.96ms max=296.95ms p(90)=90.65ms  p(95)=113.6ms  p(99.9)=168.64ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 304896
     http_req_receiving.............: avg=361.57µs min=22.63µs  med=52.93µs max=158.31ms p(90)=195.79µs p(95)=334.84µs p(99.9)=48.05ms 
     http_req_sending...............: avg=170.9µs  min=4.08µs   med=8.67µs  max=153.44ms p(90)=15.66µs  p(95)=108.78µs p(99.9)=30.98ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.74ms  min=540.91µs med=37.55ms max=239.85ms p(90)=89.36ms  p(95)=112.05ms p(99.9)=163.48ms
     http_reqs......................: 304896  5018.297173/s
     iteration_duration.............: avg=46.86ms  min=973.86µs med=39.19ms max=331.06ms p(90)=98.39ms  p(95)=123.12ms p(99.9)=196.53ms
     iterations.....................: 303896  5001.838128/s
     success_rate...................: 100.00% ✓ 303896      ✗ 0     
     vus............................: 91      min=50        max=499 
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

     checks.........................: 100.00% ✓ 911769      ✗ 0     
     data_received..................: 27 GB   439 MB/s
     data_sent......................: 366 MB  6.0 MB/s
     http_req_blocked...............: avg=82.04µs  min=942ns    med=2.61µs  max=164.2ms  p(90)=3.98µs   p(95)=5.05µs   p(99.9)=33.79ms 
     http_req_connecting............: avg=78.05µs  min=0s       med=0s      max=164.14ms p(90)=0s       p(95)=0s       p(99.9)=32ms    
     http_req_duration..............: avg=44.01ms  min=593.75µs med=37.51ms max=258.44ms p(90)=90.37ms  p(95)=111.88ms p(99.9)=170.28ms
       { expected_response:true }...: avg=44.01ms  min=593.75µs med=37.51ms max=258.44ms p(90)=90.37ms  p(95)=111.88ms p(99.9)=170.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 304923
     http_req_receiving.............: avg=388.66µs min=23.67µs  med=52.43µs max=139.16ms p(90)=197.24µs p(95)=339.54µs p(99.9)=50.22ms 
     http_req_sending...............: avg=176.09µs min=3.93µs   med=9.15µs  max=163.28ms p(90)=16.47µs  p(95)=111.14µs p(99.9)=31.12ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.44ms  min=555.19µs med=37.08ms max=231.46ms p(90)=89.05ms  p(95)=110.24ms p(99.9)=164.73ms
     http_reqs......................: 304923  5018.101416/s
     iteration_duration.............: avg=46.85ms  min=896.14µs med=39.1ms  max=344.6ms  p(90)=98.35ms  p(95)=122.43ms p(99.9)=197.77ms
     iterations.....................: 303923  5001.64447/s
     success_rate...................: 100.00% ✓ 303923      ✗ 0     
     vus............................: 91      min=50        max=498 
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

     checks.........................: 100.00% ✓ 910263      ✗ 0     
     data_received..................: 27 GB   438 MB/s
     data_sent......................: 366 MB  6.0 MB/s
     http_req_blocked...............: avg=78.11µs  min=892ns    med=2.49µs  max=180.55ms p(90)=3.88µs   p(95)=4.94µs   p(99.9)=29.85ms 
     http_req_connecting............: avg=74.1µs   min=0s       med=0s      max=180.46ms p(90)=0s       p(95)=0s       p(99.9)=29.35ms 
     http_req_duration..............: avg=43.95ms  min=600.59µs med=37.87ms max=313.01ms p(90)=90.32ms  p(95)=111.35ms p(99.9)=167.09ms
       { expected_response:true }...: avg=43.95ms  min=600.59µs med=37.87ms max=313.01ms p(90)=90.32ms  p(95)=111.35ms p(99.9)=167.09ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 304421
     http_req_receiving.............: avg=385.26µs min=21.88µs  med=53.64µs max=150.91ms p(90)=201.62µs p(95)=340.87µs p(99.9)=50.46ms 
     http_req_sending...............: avg=174.89µs min=3.85µs   med=8.87µs  max=129.29ms p(90)=15.82µs  p(95)=110.29µs p(99.9)=32.06ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.39ms  min=558.35µs med=37.47ms max=296.94ms p(90)=89ms     p(95)=109.81ms p(99.9)=162.95ms
     http_reqs......................: 304421  5009.546592/s
     iteration_duration.............: avg=46.94ms  min=913.32µs med=39.16ms max=328.45ms p(90)=98.6ms   p(95)=122.57ms p(99.9)=208.24ms
     iterations.....................: 303421  4993.09061/s
     success_rate...................: 100.00% ✓ 303421      ✗ 0     
     vus............................: 92      min=50        max=500 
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

     checks.........................: 100.00% ✓ 906882      ✗ 0     
     data_received..................: 27 GB   437 MB/s
     data_sent......................: 364 MB  6.0 MB/s
     http_req_blocked...............: avg=81.29µs  min=961ns    med=2.55µs  max=164.54ms p(90)=3.93µs   p(95)=5µs      p(99.9)=33.5ms  
     http_req_connecting............: avg=76.91µs  min=0s       med=0s      max=164.48ms p(90)=0s       p(95)=0s       p(99.9)=32.58ms 
     http_req_duration..............: avg=44.29ms  min=574.3µs  med=38.16ms max=258.7ms  p(90)=90.5ms   p(95)=112.7ms  p(99.9)=170.03ms
       { expected_response:true }...: avg=44.29ms  min=574.3µs  med=38.16ms max=258.7ms  p(90)=90.5ms   p(95)=112.7ms  p(99.9)=170.03ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 303294
     http_req_receiving.............: avg=386.02µs min=24.02µs  med=54.14µs max=153.7ms  p(90)=199.21µs p(95)=341.32µs p(99.9)=51.66ms 
     http_req_sending...............: avg=182.57µs min=4.07µs   med=9.11µs  max=206.65ms p(90)=16.58µs  p(95)=110.69µs p(99.9)=33.49ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.72ms  min=537.65µs med=37.73ms max=234.1ms  p(90)=89.17ms  p(95)=110.99ms p(99.9)=165.74ms
     http_reqs......................: 303294  4990.884344/s
     iteration_duration.............: avg=47.11ms  min=845.95µs med=39.48ms max=331.3ms  p(90)=98.55ms  p(95)=122.75ms p(99.9)=197.59ms
     iterations.....................: 302294  4974.428745/s
     success_rate...................: 100.00% ✓ 302294      ✗ 0     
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

     checks.........................: 100.00% ✓ 883677      ✗ 0     
     data_received..................: 26 GB   425 MB/s
     data_sent......................: 355 MB  5.8 MB/s
     http_req_blocked...............: avg=74.84µs  min=791ns    med=2.19µs  max=139.67ms p(90)=3.84µs   p(95)=4.93µs   p(99.9)=30.56ms 
     http_req_connecting............: avg=71.21µs  min=0s       med=0s      max=139.62ms p(90)=0s       p(95)=0s       p(99.9)=29.19ms 
     http_req_duration..............: avg=45.88ms  min=625.12µs med=38.79ms max=262.78ms p(90)=95.89ms  p(95)=117.97ms p(99.9)=177.71ms
       { expected_response:true }...: avg=45.88ms  min=625.12µs med=38.79ms max=262.78ms p(90)=95.89ms  p(95)=117.97ms p(99.9)=177.71ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 295559
     http_req_receiving.............: avg=376.98µs min=24.03µs  med=52.75µs max=130.82ms p(90)=198.24µs p(95)=350.56µs p(99.9)=52.32ms 
     http_req_sending...............: avg=164.39µs min=3.98µs   med=8.9µs   max=178.3ms  p(90)=16.53µs  p(95)=112.37µs p(99.9)=28.92ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.34ms  min=578.8µs  med=38.39ms max=237.23ms p(90)=94.64ms  p(95)=116.65ms p(99.9)=171.98ms
     http_reqs......................: 295559  4859.878837/s
     iteration_duration.............: avg=48.35ms  min=1.09ms   med=40.01ms max=368.56ms p(90)=102.42ms p(95)=127.07ms p(99.9)=206.41ms
     iterations.....................: 294559  4843.435829/s
     success_rate...................: 100.00% ✓ 294559      ✗ 0     
     vus............................: 93      min=50        max=500 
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

     checks.........................: 100.00% ✓ 860016      ✗ 0     
     data_received..................: 25 GB   413 MB/s
     data_sent......................: 346 MB  5.7 MB/s
     http_req_blocked...............: avg=63.64µs  min=771ns    med=2.09µs  max=128.41ms p(90)=3.72µs   p(95)=4.88µs   p(99.9)=23.18ms 
     http_req_connecting............: avg=59.63µs  min=0s       med=0s      max=128.24ms p(90)=0s       p(95)=0s       p(99.9)=21.87ms 
     http_req_duration..............: avg=48.14ms  min=700.06µs med=40.7ms  max=289.95ms p(90)=102.1ms  p(95)=126.9ms  p(99.9)=180.89ms
       { expected_response:true }...: avg=48.14ms  min=700.06µs med=40.7ms  max=289.95ms p(90)=102.1ms  p(95)=126.9ms  p(99.9)=180.89ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 287672
     http_req_receiving.............: avg=336.92µs min=24.63µs  med=53.31µs max=200.64ms p(90)=208.85µs p(95)=365.86µs p(99.9)=45.96ms 
     http_req_sending...............: avg=142.25µs min=3.86µs   med=8.66µs  max=148.02ms p(90)=16.6µs   p(95)=116.76µs p(99.9)=25.63ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.66ms  min=657.85µs med=40.39ms max=262.22ms p(90)=100.84ms p(95)=125.6ms  p(99.9)=176.85ms
     http_reqs......................: 287672  4725.504627/s
     iteration_duration.............: avg=49.68ms  min=1.36ms   med=41.44ms max=363.31ms p(90)=105.34ms p(95)=131.88ms p(99.9)=203.18ms
     iterations.....................: 286672  4709.077917/s
     success_rate...................: 100.00% ✓ 286672      ✗ 0     
     vus............................: 52      min=0         max=499 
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

     checks.........................: 100.00% ✓ 856482      ✗ 0     
     data_received..................: 25 GB   412 MB/s
     data_sent......................: 344 MB  5.7 MB/s
     http_req_blocked...............: avg=55.83µs  min=792ns    med=2µs     max=147.76ms p(90)=3.62µs   p(95)=4.77µs   p(99.9)=17.58ms 
     http_req_connecting............: avg=52.52µs  min=0s       med=0s      max=119.35ms p(90)=0s       p(95)=0s       p(99.9)=17.23ms 
     http_req_duration..............: avg=48.55ms  min=695.65µs med=40.68ms max=300.25ms p(90)=103.14ms p(95)=129.6ms  p(99.9)=189.33ms
       { expected_response:true }...: avg=48.55ms  min=695.65µs med=40.68ms max=300.25ms p(90)=103.14ms p(95)=129.6ms  p(99.9)=189.33ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 286494
     http_req_receiving.............: avg=308.31µs min=22.47µs  med=51.7µs  max=150.6ms  p(90)=206.33µs p(95)=365.97µs p(99.9)=42.03ms 
     http_req_sending...............: avg=132.08µs min=4.07µs   med=8.35µs  max=175.25ms p(90)=16.29µs  p(95)=117.82µs p(99.9)=24.08ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.11ms  min=653.65µs med=40.38ms max=286.12ms p(90)=102.12ms p(95)=128.57ms p(99.9)=181.1ms 
     http_reqs......................: 286494  4705.373884/s
     iteration_duration.............: avg=49.89ms  min=1.14ms   med=41.44ms max=319.28ms p(90)=106.16ms p(95)=133.33ms p(99.9)=207.37ms
     iterations.....................: 285494  4688.949897/s
     success_rate...................: 100.00% ✓ 285494      ✗ 0     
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

     checks.........................: 100.00% ✓ 331518      ✗ 0     
     data_received..................: 9.7 GB  158 MB/s
     data_sent......................: 134 MB  2.2 MB/s
     http_req_blocked...............: avg=8.93µs   min=1.2µs   med=3.44µs   max=21.47ms  p(90)=5.51µs   p(95)=6.71µs   p(99.9)=569.48µs
     http_req_connecting............: avg=4.69µs   min=0s      med=0s       max=21.24ms  p(90)=0s       p(95)=0s       p(99.9)=466.13µs
     http_req_duration..............: avg=127.73ms min=1.58ms  med=105.8ms  max=980.19ms p(90)=267.68ms p(95)=320.44ms p(99.9)=564.94ms
       { expected_response:true }...: avg=127.73ms min=1.58ms  med=105.8ms  max=980.19ms p(90)=267.68ms p(95)=320.44ms p(99.9)=564.94ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 111506
     http_req_receiving.............: avg=103.98µs min=29.13µs med=64.22µs  max=23.17ms  p(90)=119.63µs p(95)=276.41µs p(99.9)=4.14ms  
     http_req_sending...............: avg=53.63µs  min=4.97µs  med=13.76µs  max=193.03ms p(90)=23.2µs   p(95)=102.13µs p(99.9)=6.33ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=127.58ms min=1.54ms  med=105.64ms max=980.08ms p(90)=267.56ms p(95)=320.21ms p(99.9)=564.87ms
     http_reqs......................: 111506  1800.863049/s
     iteration_duration.............: avg=129.16ms min=5.93ms  med=107.35ms max=980.37ms p(90)=268.81ms p(95)=321.3ms  p(99.9)=565.48ms
     iterations.....................: 110506  1784.71268/s
     success_rate...................: 100.00% ✓ 110506      ✗ 0     
     vus............................: 53      min=0         max=499 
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

     checks.........................: 100.00% ✓ 256284      ✗ 0    
     data_received..................: 7.6 GB  122 MB/s
     data_sent......................: 104 MB  1.7 MB/s
     http_req_blocked...............: avg=9.87µs   min=972ns   med=2.17µs   max=22.12ms  p(90)=3.79µs   p(95)=4.71µs   p(99.9)=335.76µs
     http_req_connecting............: avg=6.82µs   min=0s      med=0s       max=21.99ms  p(90)=0s       p(95)=0s       p(99.9)=260.7µs 
     http_req_duration..............: avg=164.98ms min=1.78ms  med=164.31ms max=445.24ms p(90)=313.3ms  p(95)=336.56ms p(99.9)=402.46ms
       { expected_response:true }...: avg=164.98ms min=1.78ms  med=164.31ms max=445.24ms p(90)=313.3ms  p(95)=336.56ms p(99.9)=402.46ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 86428
     http_req_receiving.............: avg=71.89µs  min=25.43µs med=56.4µs   max=59.18ms  p(90)=92.44µs  p(95)=107.56µs p(99.9)=1.5ms   
     http_req_sending...............: avg=28.66µs  min=4.54µs  med=10µs     max=136.12ms p(90)=16.44µs  p(95)=20.1µs   p(99.9)=3.64ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=164.88ms min=1.73ms  med=164.22ms max=445.02ms p(90)=313.22ms p(95)=336.45ms p(99.9)=402.24ms
     http_reqs......................: 86428   1389.168/s
     iteration_duration.............: avg=167.13ms min=4.53ms  med=166.82ms max=445.51ms p(90)=314.01ms p(95)=337ms    p(99.9)=403ms   
     iterations.....................: 85428   1373.094875/s
     success_rate...................: 100.00% ✓ 85428       ✗ 0    
     vus............................: 66      min=0         max=496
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

     checks.........................: 100.00% ✓ 105330     ✗ 0    
     data_received..................: 3.2 GB  50 MB/s
     data_sent......................: 43 MB   678 kB/s
     http_req_blocked...............: avg=8.37µs   min=1.02µs  med=2.56µs   max=28.96ms  p(90)=4.18µs   p(95)=5.06µs   p(99.9)=1.37ms  
     http_req_connecting............: avg=4.89µs   min=0s      med=0s       max=28.9ms   p(90)=0s       p(95)=0s       p(99.9)=1.27ms  
     http_req_duration..............: avg=397.19ms min=3.19ms  med=365.43ms max=1.79s    p(90)=791.12ms p(95)=854.09ms p(99.9)=1.25s   
       { expected_response:true }...: avg=397.19ms min=3.19ms  med=365.43ms max=1.79s    p(90)=791.12ms p(95)=854.09ms p(99.9)=1.25s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 36110
     http_req_receiving.............: avg=80.13µs  min=27.04µs med=66.99µs  max=38.49ms  p(90)=103.74µs p(95)=117.4µs  p(99.9)=866.87µs
     http_req_sending...............: avg=36.96µs  min=4.58µs  med=12.39µs  max=170.91ms p(90)=18.79µs  p(95)=21.22µs  p(99.9)=2.55ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=397.07ms min=3.14ms  med=365.32ms max=1.79s    p(90)=791.03ms p(95)=853.99ms p(99.9)=1.25s   
     http_reqs......................: 36110   565.006731/s
     iteration_duration.............: avg=408.73ms min=20.98ms med=379.08ms max=1.8s     p(90)=794.04ms p(95)=857.15ms p(99.9)=1.26s   
     iterations.....................: 35110   549.35991/s
     success_rate...................: 100.00% ✓ 35110      ✗ 0    
     vus............................: 51      min=0        max=500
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

     checks.........................: 100.00% ✓ 51219      ✗ 0    
     data_received..................: 1.6 GB  24 MB/s
     data_sent......................: 22 MB   324 kB/s
     http_req_blocked...............: avg=13.27µs  min=1.16µs  med=2.98µs   max=11.94ms p(90)=4.59µs  p(95)=5.84µs   p(99.9)=2.11ms  
     http_req_connecting............: avg=8.88µs   min=0s      med=0s       max=11.87ms p(90)=0s      p(95)=0s       p(99.9)=2.09ms  
     http_req_duration..............: avg=803.15ms min=5.38ms  med=728.17ms max=4s      p(90)=1.57s   p(95)=1.88s    p(99.9)=3.28s   
       { expected_response:true }...: avg=803.15ms min=5.38ms  med=728.17ms max=4s      p(90)=1.57s   p(95)=1.88s    p(99.9)=3.28s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 18073
     http_req_receiving.............: avg=88.29µs  min=32.34µs med=83.66µs  max=6.05ms  p(90)=119.5µs p(95)=133.04µs p(99.9)=753.47µs
     http_req_sending...............: avg=24.33µs  min=5.06µs  med=15.39µs  max=30.33ms p(90)=20.61µs p(95)=23.47µs  p(99.9)=1.36ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=803.03ms min=5.25ms  med=728.12ms max=4s      p(90)=1.57s   p(95)=1.88s    p(99.9)=3.27s   
     http_reqs......................: 18073   269.610532/s
     iteration_duration.............: avg=850.22ms min=35.2ms  med=789.71ms max=4.01s   p(90)=1.59s   p(95)=1.9s     p(99.9)=3.29s   
     iterations.....................: 17073   254.692669/s
     success_rate...................: 100.00% ✓ 17073      ✗ 0    
     vus............................: 58      min=0        max=499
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

     checks.........................: 100.00% ✓ 47523      ✗ 0    
     data_received..................: 1.5 GB  22 MB/s
     data_sent......................: 20 MB   296 kB/s
     http_req_blocked...............: avg=14.27µs  min=1.06µs  med=3.12µs   max=8.69ms   p(90)=4.79µs  p(95)=6.18µs   p(99.9)=2.29ms
     http_req_connecting............: avg=9.64µs   min=0s      med=0s       max=8.59ms   p(90)=0s      p(95)=0s       p(99.9)=2.27ms
     http_req_duration..............: avg=861.16ms min=7.38ms  med=788.51ms max=2.79s    p(90)=1.74s   p(95)=1.86s    p(99.9)=2.46s 
       { expected_response:true }...: avg=861.16ms min=7.38ms  med=788.51ms max=2.79s    p(90)=1.74s   p(95)=1.86s    p(99.9)=2.46s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 16841
     http_req_receiving.............: avg=103.75µs min=30.63µs med=84.25µs  max=212.65ms p(90)=121.5µs p(95)=135.88µs p(99.9)=1.14ms
     http_req_sending...............: avg=36.67µs  min=5.1µs   med=15.64µs  max=98.74ms  p(90)=20.49µs p(95)=23.98µs  p(99.9)=3.03ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=861.02ms min=7.26ms  med=788.4ms  max=2.79s    p(90)=1.74s   p(95)=1.86s    p(99.9)=2.46s 
     http_reqs......................: 16841   246.849021/s
     iteration_duration.............: avg=915.56ms min=35.35ms med=848.35ms max=2.8s     p(90)=1.75s   p(95)=1.87s    p(99.9)=2.47s 
     iterations.....................: 15841   232.191399/s
     success_rate...................: 100.00% ✓ 15841      ✗ 0    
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

