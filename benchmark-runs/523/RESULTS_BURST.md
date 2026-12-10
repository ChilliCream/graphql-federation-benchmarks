## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.1 | 5,194 | 5,201 | 5,165 | 0.3% | 360 MB | 70.9 KB |  |
| fusion-fed-aot-11 | 16.8.1 | 5,141 | 5,149 | 5,113 | 0.3% | 100 MB | 19.8 KB |  |
| fusion-fed-net-11 | 16.8.1 | 5,137 | 5,145 | 5,119 | 0.2% | 351 MB | 70.0 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 5,131 | 5,153 | 5,077 | 0.6% | 131 MB | 26.1 KB |  |
| nitro-router | 16.8.0-rc.1 | 5,002 | 5,023 | 4,974 | 0.4% | 137 MB | 28.0 KB |  |
| fusion-aot-11 | 16.8.1 | 4,936 | 5,047 | 4,929 | 1.2% | 99 MB | 20.6 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,840 | 4,846 | 4,830 | 0.1% | 2,293 MB | 485.2 KB |  |
| hive-router | v0.3.26 | 4,684 | 4,714 | 4,674 | 0.4% | 166 MB | 36.4 KB |  |
| hive-router-nightly | v0.3.27-nightly.dc090e53 | 4,577 | 4,676 | 4,570 | 1.0% | 157 MB | 35.2 KB |  |
| caliban | 3.2.1 | 1,752 | 1,774 | 1,723 | 1.2% | 11,261 MB | 6,581.9 KB |  |
| cosmo | 0.382.0 | 1,387 | 1,390 | 1,385 | 0.1% | 703 MB | 519.0 KB |  |
| hive-gateway-router-runtime | 3.0.1 | 566 | 566 | 561 | 0.4% | 2,787 MB | 5,042.3 KB |  |
| hive-gateway | 3.0.1 | 293 | 296 | 290 | 0.8% | 3,279 MB | 11,461.2 KB |  |
| apollo-gateway | 2.14.5 | 240 | 241 | 239 | 0.3% | 2,371 MB | 10,116.3 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (1910 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.1892d745 | — | — | — | — | — | — | non-compatible response (3534 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (272818 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 943848      ✗ 0     
     data_received..................: 28 GB   455 MB/s
     data_sent......................: 379 MB  6.2 MB/s
     http_req_blocked...............: avg=72.16µs  min=762ns    med=2.06µs  max=140.53ms p(90)=3.46µs   p(95)=4.42µs   p(99.9)=27.44ms 
     http_req_connecting............: avg=68.59µs  min=0s       med=0s      max=140.45ms p(90)=0s       p(95)=0s       p(99.9)=26.13ms 
     http_req_duration..............: avg=42.33ms  min=563.43µs med=36.3ms  max=258.36ms p(90)=86.86ms  p(95)=106.93ms p(99.9)=160.67ms
       { expected_response:true }...: avg=42.33ms  min=563.43µs med=36.3ms  max=258.36ms p(90)=86.86ms  p(95)=106.93ms p(99.9)=160.67ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 315616
     http_req_receiving.............: avg=350.59µs min=25.07µs  med=51.47µs max=150.15ms p(90)=184.86µs p(95)=319.09µs p(99.9)=47.4ms  
     http_req_sending...............: avg=166.87µs min=3.91µs   med=8.52µs  max=94.41ms  p(90)=15.19µs  p(95)=101.64µs p(99.9)=29.94ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=41.81ms  min=526.41µs med=35.91ms max=257.97ms p(90)=85.68ms  p(95)=105.66ms p(99.9)=156.89ms
     http_reqs......................: 315616  5194.336708/s
     iteration_duration.............: avg=45.26ms  min=870.03µs med=37.68ms max=325.45ms p(90)=94.74ms  p(95)=117.3ms  p(99.9)=204.72ms
     iterations.....................: 314616  5177.878934/s
     success_rate...................: 100.00% ✓ 314616      ✗ 0     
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

     checks.........................: 100.00% ✓ 934200      ✗ 0     
     data_received..................: 27 GB   450 MB/s
     data_sent......................: 375 MB  6.2 MB/s
     http_req_blocked...............: avg=73.12µs  min=791ns    med=2.06µs  max=157.02ms p(90)=3.54µs   p(95)=4.55µs   p(99.9)=29.01ms 
     http_req_connecting............: avg=69.87µs  min=0s       med=0s      max=156.96ms p(90)=0s       p(95)=0s       p(99.9)=28.7ms  
     http_req_duration..............: avg=43.09ms  min=593.92µs med=37.12ms max=296.72ms p(90)=88.83ms  p(95)=109.44ms p(99.9)=165.59ms
       { expected_response:true }...: avg=43.09ms  min=593.92µs med=37.12ms max=296.72ms p(90)=88.83ms  p(95)=109.44ms p(99.9)=165.59ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 312400
     http_req_receiving.............: avg=360.9µs  min=21.64µs  med=51.58µs max=167.88ms p(90)=188.31µs p(95)=325.46µs p(99.9)=47.68ms 
     http_req_sending...............: avg=166.78µs min=3.91µs   med=8.44µs  max=183.66ms p(90)=15.59µs  p(95)=105.37µs p(99.9)=29.74ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.56ms  min=557.88µs med=36.72ms max=296.32ms p(90)=87.56ms  p(95)=108.07ms p(99.9)=160.57ms
     http_reqs......................: 312400  5141.346891/s
     iteration_duration.............: avg=45.73ms  min=915.41µs med=38.08ms max=341.9ms  p(90)=96.04ms  p(95)=118.89ms p(99.9)=206.02ms
     iterations.....................: 311400  5124.889314/s
     success_rate...................: 100.00% ✓ 311400      ✗ 0     
     vus............................: 92      min=50        max=499 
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

     checks.........................: 100.00% ✓ 933687      ✗ 0     
     data_received..................: 27 GB   450 MB/s
     data_sent......................: 375 MB  6.2 MB/s
     http_req_blocked...............: avg=74.14µs  min=792ns    med=2.13µs  max=141.89ms p(90)=3.57µs   p(95)=4.54µs   p(99.9)=27.9ms  
     http_req_connecting............: avg=70.8µs   min=0s       med=0s      max=140.35ms p(90)=0s       p(95)=0s       p(99.9)=27.37ms 
     http_req_duration..............: avg=43ms     min=580.07µs med=36.87ms max=305.58ms p(90)=87.93ms  p(95)=107.97ms p(99.9)=165.35ms
       { expected_response:true }...: avg=43ms     min=580.07µs med=36.87ms max=305.58ms p(90)=87.93ms  p(95)=107.97ms p(99.9)=165.35ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 312229
     http_req_receiving.............: avg=389.25µs min=21.14µs  med=52.54µs max=206.92ms p(90)=193.28µs p(95)=327.58µs p(99.9)=50.11ms 
     http_req_sending...............: avg=164.75µs min=3.93µs   med=8.53µs  max=259.97ms p(90)=15.58µs  p(95)=103.97µs p(99.9)=29.56ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.45ms  min=542.48µs med=36.47ms max=295.58ms p(90)=86.76ms  p(95)=106.6ms  p(99.9)=158.68ms
     http_reqs......................: 312229  5137.900126/s
     iteration_duration.............: avg=45.76ms  min=993.07µs med=38.12ms max=324.91ms p(90)=95.29ms  p(95)=118.84ms p(99.9)=197.67ms
     iterations.....................: 311229  5121.444576/s
     success_rate...................: 100.00% ✓ 311229      ✗ 0     
     vus............................: 91      min=50        max=499 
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

     checks.........................: 100.00% ✓ 932598      ✗ 0     
     data_received..................: 27 GB   449 MB/s
     data_sent......................: 375 MB  6.2 MB/s
     http_req_blocked...............: avg=72.21µs  min=791ns    med=2.13µs  max=146.76ms p(90)=3.58µs   p(95)=4.6µs    p(99.9)=27.39ms 
     http_req_connecting............: avg=69.02µs  min=0s       med=0s      max=146.68ms p(90)=0s       p(95)=0s       p(99.9)=27.2ms  
     http_req_duration..............: avg=42.69ms  min=612.15µs med=36.7ms  max=296.25ms p(90)=87.39ms  p(95)=108.42ms p(99.9)=161.64ms
       { expected_response:true }...: avg=42.69ms  min=612.15µs med=36.7ms  max=296.25ms p(90)=87.39ms  p(95)=108.42ms p(99.9)=161.64ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 311866
     http_req_receiving.............: avg=358.78µs min=24.95µs  med=51.17µs max=189.92ms p(90)=186.27µs p(95)=323.31µs p(99.9)=45.7ms  
     http_req_sending...............: avg=169.47µs min=3.81µs   med=8.51µs  max=260.17ms p(90)=15.39µs  p(95)=103.91µs p(99.9)=30.67ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.16ms  min=555.8µs  med=36.3ms  max=278.32ms p(90)=86.28ms  p(95)=107.01ms p(99.9)=157.74ms
     http_reqs......................: 311866  5131.609833/s
     iteration_duration.............: avg=45.81ms  min=861.58µs med=38.09ms max=325.94ms p(90)=96.49ms  p(95)=120.32ms p(99.9)=200.87ms
     iterations.....................: 310866  5115.155298/s
     success_rate...................: 100.00% ✓ 310866      ✗ 0     
     vus............................: 92      min=50        max=500 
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

     checks.........................: 100.00% ✓ 909000      ✗ 0     
     data_received..................: 27 GB   438 MB/s
     data_sent......................: 365 MB  6.0 MB/s
     http_req_blocked...............: avg=77.58µs  min=832ns    med=2.46µs  max=165.43ms p(90)=3.88µs   p(95)=4.95µs   p(99.9)=31.55ms 
     http_req_connecting............: avg=74.15µs  min=0s       med=0s      max=153.57ms p(90)=0s       p(95)=0s       p(99.9)=31.47ms 
     http_req_duration..............: avg=44.26ms  min=596.12µs med=37.92ms max=327.36ms p(90)=90.82ms  p(95)=113.46ms p(99.9)=169.52ms
       { expected_response:true }...: avg=44.26ms  min=596.12µs med=37.92ms max=327.36ms p(90)=90.82ms  p(95)=113.46ms p(99.9)=169.52ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 304000
     http_req_receiving.............: avg=380.37µs min=25.43µs  med=52.47µs max=174.68ms p(90)=198.88µs p(95)=337.99µs p(99.9)=48.56ms 
     http_req_sending...............: avg=180.92µs min=3.89µs   med=8.92µs  max=146.82ms p(90)=15.95µs  p(95)=109.84µs p(99.9)=33.61ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.7ms   min=555.71µs med=37.5ms  max=220.9ms  p(90)=89.49ms  p(95)=111.95ms p(99.9)=160.85ms
     http_reqs......................: 304000  5002.799993/s
     iteration_duration.............: avg=47ms     min=960.66µs med=39.15ms max=335.19ms p(90)=98.95ms  p(95)=123.37ms p(99.9)=205.91ms
     iterations.....................: 303000  4986.343414/s
     success_rate...................: 100.00% ✓ 303000      ✗ 0     
     vus............................: 92      min=50        max=499 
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

     checks.........................: 100.00% ✓ 896715      ✗ 0     
     data_received..................: 26 GB   432 MB/s
     data_sent......................: 360 MB  5.9 MB/s
     http_req_blocked...............: avg=77.59µs  min=891ns    med=2.52µs  max=162.45ms p(90)=3.92µs   p(95)=5.06µs   p(99.9)=31.28ms 
     http_req_connecting............: avg=73.63µs  min=0s       med=0s      max=162.36ms p(90)=0s       p(95)=0s       p(99.9)=29.69ms 
     http_req_duration..............: avg=44.75ms  min=575.5µs  med=38.16ms max=267.82ms p(90)=92.11ms  p(95)=114.22ms p(99.9)=174.45ms
       { expected_response:true }...: avg=44.75ms  min=575.5µs  med=38.16ms max=267.82ms p(90)=92.11ms  p(95)=114.22ms p(99.9)=174.45ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 299905
     http_req_receiving.............: avg=387.44µs min=21.71µs  med=54.34µs max=193.33ms p(90)=203.76µs p(95)=342.25µs p(99.9)=53.08ms 
     http_req_sending...............: avg=165.86µs min=3.93µs   med=8.88µs  max=110.94ms p(90)=16µs     p(95)=110.29µs p(99.9)=30.79ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=44.2ms   min=541.7µs  med=37.77ms max=257.73ms p(90)=90.8ms   p(95)=112.63ms p(99.9)=168.12ms
     http_reqs......................: 299905  4936.031323/s
     iteration_duration.............: avg=47.65ms  min=949.61µs med=39.49ms max=379.06ms p(90)=99.78ms  p(95)=124.45ms p(99.9)=214.95ms
     iterations.....................: 298905  4919.572673/s
     success_rate...................: 100.00% ✓ 298905      ✗ 0     
     vus............................: 91      min=50        max=500 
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

     checks.........................: 100.00% ✓ 879795      ✗ 0     
     data_received..................: 26 GB   423 MB/s
     data_sent......................: 354 MB  5.8 MB/s
     http_req_blocked...............: avg=62.03µs  min=772ns    med=2.05µs  max=126.81ms p(90)=3.65µs   p(95)=4.7µs    p(99.9)=23.34ms 
     http_req_connecting............: avg=58.05µs  min=0s       med=0s      max=126.7ms  p(90)=0s       p(95)=0s       p(99.9)=22.52ms 
     http_req_duration..............: avg=46.72ms  min=616.34µs med=38.99ms max=288.28ms p(90)=99.02ms  p(95)=123.79ms p(99.9)=183.35ms
       { expected_response:true }...: avg=46.72ms  min=616.34µs med=38.99ms max=288.28ms p(90)=99.02ms  p(95)=123.79ms p(99.9)=183.35ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 294265
     http_req_receiving.............: avg=319.17µs min=24.7µs   med=51.79µs max=124.62ms p(90)=201.98µs p(95)=360.78µs p(99.9)=42.35ms 
     http_req_sending...............: avg=143.27µs min=3.96µs   med=8.74µs  max=85.47ms  p(90)=16.04µs  p(95)=113.71µs p(99.9)=25.69ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.26ms  min=578.5µs  med=38.68ms max=287.96ms p(90)=97.87ms  p(95)=122.7ms  p(99.9)=179.88ms
     http_reqs......................: 294265  4840.035414/s
     iteration_duration.............: avg=48.57ms  min=1.05ms   med=39.82ms max=338.45ms p(90)=103.85ms p(95)=130.32ms p(99.9)=207.44ms
     iterations.....................: 293265  4823.587534/s
     success_rate...................: 100.00% ✓ 293265      ✗ 0     
     vus............................: 93      min=50        max=500 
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

     checks.........................: 100.00% ✓ 853146      ✗ 0     
     data_received..................: 25 GB   410 MB/s
     data_sent......................: 343 MB  5.6 MB/s
     http_req_blocked...............: avg=58.54µs  min=802ns    med=2.09µs  max=122.52ms p(90)=3.69µs   p(95)=4.82µs   p(99.9)=22.11ms 
     http_req_connecting............: avg=55.07µs  min=0s       med=0s      max=122.04ms p(90)=0s       p(95)=0s       p(99.9)=21.52ms 
     http_req_duration..............: avg=48.55ms  min=693.37µs med=40.95ms max=250.05ms p(90)=103.15ms p(95)=127.57ms p(99.9)=180.53ms
       { expected_response:true }...: avg=48.55ms  min=693.37µs med=40.95ms max=250.05ms p(90)=103.15ms p(95)=127.57ms p(99.9)=180.53ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 285382
     http_req_receiving.............: avg=317.68µs min=24.8µs   med=51.73µs max=184.16ms p(90)=205.61µs p(95)=367.4µs  p(99.9)=44.83ms 
     http_req_sending...............: avg=140.19µs min=4.06µs   med=8.8µs   max=109.05ms p(90)=16.93µs  p(95)=117.62µs p(99.9)=26.03ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.1ms   min=655.86µs med=40.66ms max=249.99ms p(90)=102.02ms p(95)=126.41ms p(99.9)=176.88ms
     http_reqs......................: 285382  4684.922188/s
     iteration_duration.............: avg=50.09ms  min=1.33ms   med=41.69ms max=321.37ms p(90)=106.36ms p(95)=131.82ms p(99.9)=207.13ms
     iterations.....................: 284382  4668.505869/s
     success_rate...................: 100.00% ✓ 284382      ✗ 0     
     vus............................: 53      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.27-nightly.dc090e53)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 833070      ✗ 0     
     data_received..................: 24 GB   400 MB/s
     data_sent......................: 335 MB  5.5 MB/s
     http_req_blocked...............: avg=72.22µs  min=972ns    med=2.74µs  max=185.05ms p(90)=4.39µs   p(95)=5.6µs    p(99.9)=25.48ms 
     http_req_connecting............: avg=67.35µs  min=0s       med=0s      max=184.96ms p(90)=0s       p(95)=0s       p(99.9)=24.13ms 
     http_req_duration..............: avg=49.3ms   min=696.96µs med=41.5ms  max=303.54ms p(90)=103.77ms p(95)=128.86ms p(99.9)=187.19ms
       { expected_response:true }...: avg=49.3ms   min=696.96µs med=41.5ms  max=303.54ms p(90)=103.77ms p(95)=128.86ms p(99.9)=187.19ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 278690
     http_req_receiving.............: avg=390.82µs min=24.81µs  med=55.69µs max=191.07ms p(90)=220.42µs p(95)=385.05µs p(99.9)=50.44ms 
     http_req_sending...............: avg=156.22µs min=3.99µs   med=9.57µs  max=200.65ms p(90)=17.37µs  p(95)=121.7µs  p(99.9)=26.64ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.76ms  min=653.49µs med=41.13ms max=303.34ms p(90)=102.44ms p(95)=127.55ms p(99.9)=177.52ms
     http_reqs......................: 278690  4577.766084/s
     iteration_duration.............: avg=51.3ms   min=1.31ms   med=42.58ms max=360.24ms p(90)=108.34ms p(95)=136.18ms p(99.9)=214.5ms 
     iterations.....................: 277690  4561.340069/s
     success_rate...................: 100.00% ✓ 277690      ✗ 0     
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

     checks.........................: 100.00% ✓ 322689      ✗ 0     
     data_received..................: 9.5 GB  153 MB/s
     data_sent......................: 130 MB  2.1 MB/s
     http_req_blocked...............: avg=6.67µs   min=911ns   med=2.47µs   max=28.18ms  p(90)=4.39µs   p(95)=5.51µs   p(99.9)=370.81µs
     http_req_connecting............: avg=3.49µs   min=0s      med=0s       max=28.11ms  p(90)=0s       p(95)=0s       p(99.9)=306.48µs
     http_req_duration..............: avg=131.2ms  min=1.6ms   med=105.48ms max=958.75ms p(90)=278.45ms p(95)=327.12ms p(99.9)=554.8ms 
       { expected_response:true }...: avg=131.2ms  min=1.6ms   med=105.48ms max=958.75ms p(90)=278.45ms p(95)=327.12ms p(99.9)=554.8ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 108563
     http_req_receiving.............: avg=81.11µs  min=27.02µs med=57.21µs  max=26.61ms  p(90)=100.34µs p(95)=129.36µs p(99.9)=2.84ms  
     http_req_sending...............: avg=38.06µs  min=4.71µs  med=11.34µs  max=150.95ms p(90)=19.19µs  p(95)=25.04µs  p(99.9)=4.24ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=131.08ms min=1.56ms  med=105.36ms max=958.3ms  p(90)=278.31ms p(95)=326.99ms p(99.9)=554.71ms
     http_reqs......................: 108563  1752.508185/s
     iteration_duration.............: avg=132.67ms min=6.33ms  med=107.06ms max=959.04ms p(90)=279.57ms p(95)=328.03ms p(99.9)=555.84ms
     iterations.....................: 107563  1736.365409/s
     success_rate...................: 100.00% ✓ 107563      ✗ 0     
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

     checks.........................: 100.00% ✓ 255921      ✗ 0    
     data_received..................: 7.6 GB  121 MB/s
     data_sent......................: 104 MB  1.7 MB/s
     http_req_blocked...............: avg=5.33µs   min=952ns   med=2.39µs   max=20.07ms  p(90)=4.01µs   p(95)=4.97µs   p(99.9)=446.78µs
     http_req_connecting............: avg=2.29µs   min=0s      med=0s       max=20ms     p(90)=0s       p(95)=0s       p(99.9)=275.74µs
     http_req_duration..............: avg=165.2ms  min=1.8ms   med=164.38ms max=451.66ms p(90)=313.59ms p(95)=336.12ms p(99.9)=400.61ms
       { expected_response:true }...: avg=165.2ms  min=1.8ms   med=164.38ms max=451.66ms p(90)=313.59ms p(95)=336.12ms p(99.9)=400.61ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 86307
     http_req_receiving.............: avg=79.54µs  min=28.74µs med=61.97µs  max=133.06ms p(90)=98.47µs  p(95)=114.82µs p(99.9)=1.47ms  
     http_req_sending...............: avg=31.25µs  min=4.77µs  med=10.77µs  max=117.39ms p(90)=17.1µs   p(95)=20.69µs  p(99.9)=3.46ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=165.09ms min=1.73ms  med=164.26ms max=451.53ms p(90)=313.5ms  p(95)=335.99ms p(99.9)=400.52ms
     http_reqs......................: 86307   1387.410171/s
     iteration_duration.............: avg=167.36ms min=4.24ms  med=166.85ms max=451.86ms p(90)=314.34ms p(95)=336.62ms p(99.9)=401.35ms
     iterations.....................: 85307   1371.33488/s
     success_rate...................: 100.00% ✓ 85307       ✗ 0    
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

     checks.........................: 100.00% ✓ 105588     ✗ 0    
     data_received..................: 3.2 GB  50 MB/s
     data_sent......................: 44 MB   680 kB/s
     http_req_blocked...............: avg=7.96µs   min=962ns   med=2.55µs   max=9.25ms   p(90)=4.17µs   p(95)=5.05µs   p(99.9)=1.3ms 
     http_req_connecting............: avg=4.45µs   min=0s      med=0s       max=9.18ms   p(90)=0s       p(95)=0s       p(99.9)=1.15ms
     http_req_duration..............: avg=396.41ms min=3.02ms  med=359.93ms max=1.7s     p(90)=796.65ms p(95)=858.04ms p(99.9)=1.29s 
       { expected_response:true }...: avg=396.41ms min=3.02ms  med=359.93ms max=1.7s     p(90)=796.65ms p(95)=858.04ms p(99.9)=1.29s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 36196
     http_req_receiving.............: avg=86.62µs  min=28.26µs med=65.29µs  max=126.86ms p(90)=102.98µs p(95)=117.46µs p(99.9)=1.58ms
     http_req_sending...............: avg=25.39µs  min=4.91µs  med=12.16µs  max=71.74ms  p(90)=18.76µs  p(95)=21µs     p(99.9)=2.4ms 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=396.3ms  min=2.97ms  med=359.86ms max=1.7s     p(90)=796.58ms p(95)=857.83ms p(99.9)=1.29s 
     http_reqs......................: 36196   566.40146/s
     iteration_duration.............: avg=407.89ms min=11.27ms med=373.85ms max=1.7s     p(90)=800.02ms p(95)=860.53ms p(99.9)=1.3s  
     iterations.....................: 35196   550.753281/s
     success_rate...................: 100.00% ✓ 35196      ✗ 0    
     vus............................: 38      min=0        max=500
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

     checks.........................: 100.00% ✓ 55416      ✗ 0    
     data_received..................: 1.7 GB  26 MB/s
     data_sent......................: 23 MB   353 kB/s
     http_req_blocked...............: avg=13.45µs  min=1.15µs  med=3.31µs   max=11.71ms p(90)=4.99µs   p(95)=6.3µs    p(99.9)=2.07ms
     http_req_connecting............: avg=8.78µs   min=0s      med=0s       max=11.45ms p(90)=0s       p(95)=0s       p(99.9)=2.05ms
     http_req_duration..............: avg=743.83ms min=4.89ms  med=680.74ms max=3.84s   p(90)=1.51s    p(95)=1.7s     p(99.9)=2.81s 
       { expected_response:true }...: avg=743.83ms min=4.89ms  med=680.74ms max=3.84s   p(90)=1.51s    p(95)=1.7s     p(99.9)=2.81s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 19472
     http_req_receiving.............: avg=91µs     min=31.87µs med=85.19µs  max=7.37ms  p(90)=120.29µs p(95)=135.44µs p(99.9)=1.18ms
     http_req_sending...............: avg=29.86µs  min=5.58µs  med=16.67µs  max=61.62ms p(90)=21.72µs  p(95)=24.69µs  p(99.9)=2.29ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=743.71ms min=4.81ms  med=680.63ms max=3.84s   p(90)=1.51s    p(95)=1.7s     p(99.9)=2.81s 
     http_reqs......................: 19472   293.898648/s
     iteration_duration.............: avg=784.25ms min=40.32ms med=738.9ms  max=3.85s   p(90)=1.53s    p(95)=1.72s    p(99.9)=2.85s 
     iterations.....................: 18472   278.80525/s
     success_rate...................: 100.00% ✓ 18472      ✗ 0    
     vus............................: 70      min=0        max=500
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

     checks.........................: 100.00% ✓ 46368      ✗ 0    
     data_received..................: 1.4 GB  21 MB/s
     data_sent......................: 20 MB   288 kB/s
     http_req_blocked...............: avg=14.31µs  min=1.29µs  med=3.43µs   max=11.06ms  p(90)=5.02µs   p(95)=6.36µs   p(99.9)=2.27ms
     http_req_connecting............: avg=9.27µs   min=0s      med=0s       max=10.99ms  p(90)=0s       p(95)=0s       p(99.9)=2.22ms
     http_req_duration..............: avg=882.17ms min=7.52ms  med=808.45ms max=2.89s    p(90)=1.79s    p(95)=1.91s    p(99.9)=2.61s 
       { expected_response:true }...: avg=882.17ms min=7.52ms  med=808.45ms max=2.89s    p(90)=1.79s    p(95)=1.91s    p(99.9)=2.61s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 16456
     http_req_receiving.............: avg=101.62µs min=30.07µs med=83.12µs  max=46.68ms  p(90)=123.45µs p(95)=138.99µs p(99.9)=1.23ms
     http_req_sending...............: avg=41.71µs  min=5.69µs  med=16.56µs  max=147.95ms p(90)=21.64µs  p(95)=24.9µs   p(99.9)=2.22ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=882.03ms min=7.43ms  med=808.38ms max=2.89s    p(90)=1.79s    p(95)=1.91s    p(99.9)=2.61s 
     http_reqs......................: 16456   240.246127/s
     iteration_duration.............: avg=939.27ms min=31.41ms med=875.2ms  max=2.9s     p(90)=1.8s     p(95)=1.92s    p(99.9)=2.62s 
     iterations.....................: 15456   225.646824/s
     success_rate...................: 100.00% ✓ 15456      ✗ 0    
     vus............................: 81      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

