## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.3 | 5,169 | 5,178 | 5,080 | 0.8% | 365 MB | 72.3 KB |  |
| fusion-fed-net-11 | 16.8.3 | 5,103 | 5,145 | 5,088 | 0.5% | 365 MB | 73.2 KB |  |
| nitro-router | 16.8.3 | 5,083 | 5,097 | 5,077 | 0.2% | 126 MB | 25.3 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 5,021 | 5,083 | 4,969 | 1.0% | 98 MB | 19.9 KB |  |
| fusion-aot-11 | 16.8.3 | 4,972 | 4,980 | 4,959 | 0.2% | 109 MB | 22.5 KB |  |
| nitro-router-fed | 16.8.3 | 4,968 | 4,973 | 4,948 | 0.2% | 133 MB | 27.4 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,857 | 4,867 | 4,856 | 0.1% | 2,304 MB | 485.7 KB |  |
| hive-router | v0.3.27 | 4,707 | 4,748 | 4,535 | 2.0% | 123 MB | 26.8 KB |  |
| hive-router-nightly | v0.6.2-nightly.afa2c420 | 4,591 | 4,635 | 4,572 | 0.5% | 120 MB | 26.8 KB |  |
| caliban | 3.2.1 | 1,679 | 1,680 | 1,675 | 0.1% | 10,732 MB | 6,545.2 KB |  |
| cosmo | 0.382.0 | 1,387 | 1,388 | 1,383 | 0.2% | 590 MB | 435.9 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,021 | 1,025 | 1,016 | 0.4% | 2,512 MB | 2,519.9 KB |  |
| hive-gateway | 3.3.0 | 357 | 358 | 354 | 0.5% | 2,977 MB | 8,540.0 KB |  |
| apollo-gateway | 2.14.5 | 243 | 244 | 242 | 0.3% | 2,367 MB | 9,972.8 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (1950 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.52088f6f | — | — | — | — | — | — | non-compatible response (4834 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (315815 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 939060      ✗ 0     
     data_received..................: 28 GB   452 MB/s
     data_sent......................: 377 MB  6.2 MB/s
     http_req_blocked...............: avg=77.7µs   min=811ns    med=2.07µs  max=153.55ms p(90)=3.52µs   p(95)=4.5µs    p(99.9)=29.9ms  
     http_req_connecting............: avg=74.79µs  min=0s       med=0s      max=153.53ms p(90)=0s       p(95)=0s       p(99.9)=29.43ms 
     http_req_duration..............: avg=42.44ms  min=567.54µs med=36.49ms max=234.55ms p(90)=87.15ms  p(95)=106.87ms p(99.9)=161.43ms
       { expected_response:true }...: avg=42.44ms  min=567.54µs med=36.49ms max=234.55ms p(90)=87.15ms  p(95)=106.87ms p(99.9)=161.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 314020
     http_req_receiving.............: avg=361.94µs min=23.09µs  med=51.39µs max=141.45ms p(90)=191.38µs p(95)=323.91µs p(99.9)=46.03ms 
     http_req_sending...............: avg=170.48µs min=3.92µs   med=8.42µs  max=150.89ms p(90)=15.29µs  p(95)=104.13µs p(99.9)=31.24ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=41.91ms  min=528.41µs med=36.06ms max=232.62ms p(90)=85.88ms  p(95)=105.53ms p(99.9)=157.06ms
     http_reqs......................: 314020  5169.855675/s
     iteration_duration.............: avg=45.5ms   min=894.28µs med=37.91ms max=341.25ms p(90)=95.9ms   p(95)=118.8ms  p(99.9)=208.86ms
     iterations.....................: 313020  5153.392215/s
     success_rate...................: 100.00% ✓ 313020      ✗ 0     
     vus............................: 91      min=50        max=499 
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

     checks.........................: 100.00% ✓ 927246      ✗ 0     
     data_received..................: 27 GB   447 MB/s
     data_sent......................: 373 MB  6.1 MB/s
     http_req_blocked...............: avg=74.67µs  min=761ns    med=2.09µs  max=153.33ms p(90)=3.55µs  p(95)=4.59µs   p(99.9)=28.74ms 
     http_req_connecting............: avg=71.38µs  min=0s       med=0s      max=153.26ms p(90)=0s      p(95)=0s       p(99.9)=28.3ms  
     http_req_duration..............: avg=43.32ms  min=579.69µs med=36.99ms max=245.53ms p(90)=88.91ms p(95)=110.55ms p(99.9)=162.29ms
       { expected_response:true }...: avg=43.32ms  min=579.69µs med=36.99ms max=245.53ms p(90)=88.91ms p(95)=110.55ms p(99.9)=162.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 310082
     http_req_receiving.............: avg=392.54µs min=24.75µs  med=52.23µs max=173.26ms p(90)=190.4µs p(95)=325.76µs p(99.9)=51.72ms 
     http_req_sending...............: avg=165.22µs min=4.03µs   med=8.5µs   max=99.13ms  p(90)=15.47µs p(95)=104.49µs p(99.9)=28.59ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.77ms  min=544.53µs med=36.61ms max=241.7ms  p(90)=87.62ms p(95)=108.87ms p(99.9)=158.2ms 
     http_reqs......................: 310082  5103.182845/s
     iteration_duration.............: avg=46.07ms  min=939.13µs med=38.36ms max=366ms    p(90)=96.59ms p(95)=120.19ms p(99.9)=196.18ms
     iterations.....................: 309082  5086.725318/s
     success_rate...................: 100.00% ✓ 309082      ✗ 0     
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

     checks.........................: 100.00% ✓ 923532      ✗ 0     
     data_received..................: 27 GB   445 MB/s
     data_sent......................: 371 MB  6.1 MB/s
     http_req_blocked...............: avg=74.4µs   min=811ns    med=2.1µs   max=150.32ms p(90)=3.61µs   p(95)=4.67µs   p(99.9)=30.39ms 
     http_req_connecting............: avg=70.51µs  min=0s       med=0s      max=150.26ms p(90)=0s       p(95)=0s       p(99.9)=29.17ms 
     http_req_duration..............: avg=43.32ms  min=594.68µs med=37.81ms max=298.98ms p(90)=87.85ms  p(95)=108.17ms p(99.9)=165.3ms 
       { expected_response:true }...: avg=43.32ms  min=594.68µs med=37.81ms max=298.98ms p(90)=87.85ms  p(95)=108.17ms p(99.9)=165.3ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 308844
     http_req_receiving.............: avg=370.87µs min=24.51µs  med=51.06µs max=138.48ms p(90)=189.72µs p(95)=324.82µs p(99.9)=47.17ms 
     http_req_sending...............: avg=167.64µs min=3.77µs   med=8.54µs  max=121.13ms p(90)=15.67µs  p(95)=105.75µs p(99.9)=29.69ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.78ms  min=552.66µs med=37.42ms max=282.79ms p(90)=86.66ms  p(95)=106.81ms p(99.9)=162.22ms
     http_reqs......................: 308844  5083.114619/s
     iteration_duration.............: avg=46.26ms  min=916.81µs med=38.81ms max=427.38ms p(90)=96.49ms  p(95)=119.65ms p(99.9)=207.05ms
     iterations.....................: 307844  5066.656101/s
     success_rate...................: 100.00% ✓ 307844      ✗ 0     
     vus............................: 91      min=50        max=499 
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

     checks.........................: 100.00% ✓ 912375      ✗ 0     
     data_received..................: 27 GB   439 MB/s
     data_sent......................: 367 MB  6.0 MB/s
     http_req_blocked...............: avg=77.02µs  min=791ns    med=2.38µs  max=159.08ms p(90)=3.74µs   p(95)=4.79µs   p(99.9)=30.5ms  
     http_req_connecting............: avg=73.57µs  min=0s       med=0s      max=158.99ms p(90)=0s       p(95)=0s       p(99.9)=30.2ms  
     http_req_duration..............: avg=43.77ms  min=598.34µs med=37.14ms max=279.58ms p(90)=90.74ms  p(95)=111.93ms p(99.9)=170.9ms 
       { expected_response:true }...: avg=43.77ms  min=598.34µs med=37.14ms max=279.58ms p(90)=90.74ms  p(95)=111.93ms p(99.9)=170.9ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 305125
     http_req_receiving.............: avg=390.25µs min=22.68µs  med=53.31µs max=143.31ms p(90)=201.18µs p(95)=340.35µs p(99.9)=51.55ms 
     http_req_sending...............: avg=174.58µs min=3.95µs   med=8.65µs  max=109.84ms p(90)=15.63µs  p(95)=110.59µs p(99.9)=31.19ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.21ms  min=556.61µs med=36.72ms max=279.19ms p(90)=89.52ms  p(95)=110.46ms p(99.9)=165.37ms
     http_reqs......................: 305125  5021.495907/s
     iteration_duration.............: avg=46.83ms  min=930.73µs med=38.47ms max=353.95ms p(90)=99.13ms  p(95)=122.7ms  p(99.9)=211.6ms 
     iterations.....................: 304125  5005.038731/s
     success_rate...................: 100.00% ✓ 304125      ✗ 0     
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

     checks.........................: 100.00% ✓ 903564      ✗ 0     
     data_received..................: 26 GB   435 MB/s
     data_sent......................: 363 MB  6.0 MB/s
     http_req_blocked...............: avg=78.85µs  min=883ns    med=2.6µs   max=156.12ms p(90)=4.05µs   p(95)=5.18µs   p(99.9)=32.57ms 
     http_req_connecting............: avg=74.31µs  min=0s       med=0s      max=156.03ms p(90)=0s       p(95)=0s       p(99.9)=31.11ms 
     http_req_duration..............: avg=44.31ms  min=594.55µs med=38.52ms max=252.97ms p(90)=89.7ms   p(95)=111.77ms p(99.9)=169.45ms
       { expected_response:true }...: avg=44.31ms  min=594.55µs med=38.52ms max=252.97ms p(90)=89.7ms   p(95)=111.77ms p(99.9)=169.45ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 302188
     http_req_receiving.............: avg=388.75µs min=26.5µs   med=53.81µs max=156.52ms p(90)=195.97µs p(95)=336.23µs p(99.9)=49.95ms 
     http_req_sending...............: avg=179.56µs min=3.86µs   med=9.19µs  max=132.28ms p(90)=16.32µs  p(95)=109.86µs p(99.9)=31.7ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.74ms  min=550.1µs  med=38.08ms max=252.51ms p(90)=88.26ms  p(95)=110.3ms  p(99.9)=166.07ms
     http_reqs......................: 302188  4972.062836/s
     iteration_duration.............: avg=47.28ms  min=970µs    med=39.58ms max=310.6ms  p(90)=98.56ms  p(95)=124.04ms p(99.9)=213.47ms
     iterations.....................: 301188  4955.609295/s
     success_rate...................: 100.00% ✓ 301188      ✗ 0     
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

     checks.........................: 100.00% ✓ 903018      ✗ 0     
     data_received..................: 26 GB   435 MB/s
     data_sent......................: 363 MB  6.0 MB/s
     http_req_blocked...............: avg=79.97µs  min=932ns    med=2.58µs  max=202.04ms p(90)=3.95µs   p(95)=5.01µs   p(99.9)=33.25ms 
     http_req_connecting............: avg=75.65µs  min=0s       med=0s      max=164.87ms p(90)=0s       p(95)=0s       p(99.9)=32.83ms 
     http_req_duration..............: avg=44.25ms  min=600.05µs med=37.9ms  max=280.98ms p(90)=91.09ms  p(95)=112.9ms  p(99.9)=169.24ms
       { expected_response:true }...: avg=44.25ms  min=600.05µs med=37.9ms  max=280.98ms p(90)=91.09ms  p(95)=112.9ms  p(99.9)=169.24ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 302006
     http_req_receiving.............: avg=371.75µs min=22.61µs  med=53.69µs max=148.87ms p(90)=199.61µs p(95)=343.25µs p(99.9)=50.08ms 
     http_req_sending...............: avg=173.01µs min=3.91µs   med=9.17µs  max=91.48ms  p(90)=16.72µs  p(95)=113.77µs p(99.9)=30.4ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.71ms  min=555.63µs med=37.5ms  max=255.87ms p(90)=89.85ms  p(95)=111.42ms p(99.9)=165.29ms
     http_reqs......................: 302006  4968.98236/s
     iteration_duration.............: avg=47.29ms  min=998µs    med=39.23ms max=365.33ms p(90)=100.07ms p(95)=124.08ms p(99.9)=204.5ms 
     iterations.....................: 301006  4952.529103/s
     success_rate...................: 100.00% ✓ 301006      ✗ 0     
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

     checks.........................: 100.00% ✓ 883302      ✗ 0     
     data_received..................: 26 GB   425 MB/s
     data_sent......................: 355 MB  5.8 MB/s
     http_req_blocked...............: avg=69.26µs  min=772ns    med=2.17µs  max=143.6ms  p(90)=3.87µs   p(95)=5.04µs   p(99.9)=27.03ms 
     http_req_connecting............: avg=65.71µs  min=0s       med=0s      max=126.72ms p(90)=0s       p(95)=0s       p(99.9)=26.74ms 
     http_req_duration..............: avg=46.14ms  min=620.7µs  med=38.63ms max=310.25ms p(90)=96.63ms  p(95)=120.69ms p(99.9)=180.79ms
       { expected_response:true }...: avg=46.14ms  min=620.7µs  med=38.63ms max=310.25ms p(90)=96.63ms  p(95)=120.69ms p(99.9)=180.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 295434
     http_req_receiving.............: avg=354.56µs min=24.35µs  med=52.53µs max=167.37ms p(90)=198.34µs p(95)=353.79µs p(99.9)=48.14ms 
     http_req_sending...............: avg=157.09µs min=4.1µs    med=8.79µs  max=92.8ms   p(90)=16.49µs  p(95)=112.34µs p(99.9)=27.87ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.63ms  min=583.23µs med=38.3ms  max=309.84ms p(90)=95.44ms  p(95)=119.19ms p(99.9)=175.1ms 
     http_reqs......................: 295434  4857.599117/s
     iteration_duration.............: avg=48.38ms  min=1.02ms   med=39.66ms max=341.59ms p(90)=102.56ms p(95)=128.82ms p(99.9)=208.26ms
     iterations.....................: 294434  4841.156869/s
     success_rate...................: 100.00% ✓ 294434      ✗ 0     
     vus............................: 93      min=50        max=500 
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

     checks.........................: 100.00% ✓ 857121      ✗ 0     
     data_received..................: 25 GB   412 MB/s
     data_sent......................: 345 MB  5.7 MB/s
     http_req_blocked...............: avg=61.78µs  min=791ns    med=2.14µs  max=137.28ms p(90)=3.79µs   p(95)=4.98µs   p(99.9)=22.24ms 
     http_req_connecting............: avg=58.57µs  min=0s       med=0s      max=137.2ms  p(90)=0s       p(95)=0s       p(99.9)=21.78ms 
     http_req_duration..............: avg=47.86ms  min=706.97µs med=40.06ms max=289.16ms p(90)=101.6ms  p(95)=126.36ms p(99.9)=183.17ms
       { expected_response:true }...: avg=47.86ms  min=706.97µs med=40.06ms max=289.16ms p(90)=101.6ms  p(95)=126.36ms p(99.9)=183.17ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 286707
     http_req_receiving.............: avg=346.92µs min=23.57µs  med=52.61µs max=119.61ms p(90)=206.72µs p(95)=369.46µs p(99.9)=50.4ms  
     http_req_sending...............: avg=145.39µs min=4.23µs   med=8.79µs  max=105.72ms p(90)=16.96µs  p(95)=118.24µs p(99.9)=26.21ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.37ms  min=660.53µs med=39.76ms max=288.56ms p(90)=100.5ms  p(95)=124.94ms p(99.9)=174.72ms
     http_reqs......................: 286707  4707.15166/s
     iteration_duration.............: avg=49.85ms  min=1.28ms   med=41.24ms max=329.49ms p(90)=105.62ms p(95)=132.09ms p(99.9)=212.26ms
     iterations.....................: 285707  4690.733673/s
     success_rate...................: 100.00% ✓ 285707      ✗ 0     
     vus............................: 52      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.2-nightly.afa2c420)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 835899      ✗ 0     
     data_received..................: 25 GB   402 MB/s
     data_sent......................: 336 MB  5.5 MB/s
     http_req_blocked...............: avg=72.54µs  min=872ns    med=2.64µs  max=144.25ms p(90)=4.29µs   p(95)=5.53µs   p(99.9)=27.02ms 
     http_req_connecting............: avg=68.24µs  min=0s       med=0s      max=144.03ms p(90)=0s       p(95)=0s       p(99.9)=26.24ms 
     http_req_duration..............: avg=48.63ms  min=714.25µs med=40.82ms max=332.21ms p(90)=103.14ms p(95)=128.46ms p(99.9)=184.4ms 
       { expected_response:true }...: avg=48.63ms  min=714.25µs med=40.82ms max=332.21ms p(90)=103.14ms p(95)=128.46ms p(99.9)=184.4ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 279633
     http_req_receiving.............: avg=377.95µs min=22.52µs  med=55.59µs max=197.31ms p(90)=210.35µs p(95)=382.89µs p(99.9)=51.4ms  
     http_req_sending...............: avg=168.85µs min=4.07µs   med=9.34µs  max=236.49ms p(90)=17.73µs  p(95)=123.14µs p(99.9)=29.96ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.09ms  min=658.92µs med=40.46ms max=267.56ms p(90)=101.67ms p(95)=127.1ms  p(99.9)=178ms   
     http_reqs......................: 279633  4591.758815/s
     iteration_duration.............: avg=51.12ms  min=1.22ms   med=41.98ms max=365.17ms p(90)=109.42ms p(95)=137.2ms  p(99.9)=218.97ms
     iterations.....................: 278633  4575.338154/s
     success_rate...................: 100.00% ✓ 278633      ✗ 0     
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

     checks.........................: 100.00% ✓ 308889      ✗ 0     
     data_received..................: 9.1 GB  147 MB/s
     data_sent......................: 125 MB  2.0 MB/s
     http_req_blocked...............: avg=5.27µs   min=812ns   med=2.31µs   max=14.7ms   p(90)=3.98µs   p(95)=4.98µs   p(99.9)=251.62µs
     http_req_connecting............: avg=2.38µs   min=0s      med=0s       max=14.47ms  p(90)=0s       p(95)=0s       p(99.9)=193.37µs
     http_req_duration..............: avg=137.06ms min=1.58ms  med=117.82ms max=831.39ms p(90)=280.06ms p(95)=329.4ms  p(99.9)=542.02ms
       { expected_response:true }...: avg=137.06ms min=1.58ms  med=117.82ms max=831.39ms p(90)=280.06ms p(95)=329.4ms  p(99.9)=542.02ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 103963
     http_req_receiving.............: avg=74.32µs  min=28.24µs med=56.39µs  max=17.57ms  p(90)=92.27µs  p(95)=111.44µs p(99.9)=2.13ms  
     http_req_sending...............: avg=34.69µs  min=4.39µs  med=10.35µs  max=133.81ms p(90)=16.06µs  p(95)=20.86µs  p(99.9)=4.28ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=136.95ms min=1.53ms  med=117.7ms  max=831.33ms p(90)=279.98ms p(95)=329.33ms p(99.9)=541.77ms
     http_reqs......................: 103963  1679.908068/s
     iteration_duration.............: avg=138.62ms min=7ms     med=119.54ms max=831.54ms p(90)=281.23ms p(95)=330.4ms  p(99.9)=542.63ms
     iterations.....................: 102963  1663.749357/s
     success_rate...................: 100.00% ✓ 102963      ✗ 0     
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

     checks.........................: 100.00% ✓ 255993      ✗ 0    
     data_received..................: 7.6 GB  121 MB/s
     data_sent......................: 104 MB  1.7 MB/s
     http_req_blocked...............: avg=5.53µs   min=1.1µs   med=2.78µs   max=17.49ms  p(90)=4.53µs   p(95)=5.51µs   p(99.9)=426.18µs
     http_req_connecting............: avg=2.15µs   min=0s      med=0s       max=17.42ms  p(90)=0s       p(95)=0s       p(99.9)=383.79µs
     http_req_duration..............: avg=165.13ms min=1.82ms  med=164.44ms max=452.14ms p(90)=313.87ms p(95)=336.7ms  p(99.9)=397.69ms
       { expected_response:true }...: avg=165.13ms min=1.82ms  med=164.44ms max=452.14ms p(90)=313.87ms p(95)=336.7ms  p(99.9)=397.69ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 86331
     http_req_receiving.............: avg=76.9µs   min=26.87µs med=61.36µs  max=66.99ms  p(90)=97.72µs  p(95)=113.19µs p(99.9)=1.44ms  
     http_req_sending...............: avg=31.07µs  min=4.53µs  med=11.37µs  max=256.92ms p(90)=17.61µs  p(95)=21.39µs  p(99.9)=3.29ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=165.02ms min=1.76ms  med=164.32ms max=452.07ms p(90)=313.79ms p(95)=336.62ms p(99.9)=397.58ms
     http_reqs......................: 86331   1387.579703/s
     iteration_duration.............: avg=167.31ms min=4.37ms  med=166.69ms max=452.34ms p(90)=314.62ms p(95)=337.25ms p(99.9)=398ms   
     iterations.....................: 85331   1371.506917/s
     success_rate...................: 100.00% ✓ 85331       ✗ 0    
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

     checks.........................: 100.00% ✓ 188421      ✗ 0    
     data_received..................: 5.6 GB  90 MB/s
     data_sent......................: 77 MB   1.2 MB/s
     http_req_blocked...............: avg=5.24µs   min=931ns   med=2.59µs   max=13.79ms  p(90)=4.26µs   p(95)=5.17µs   p(99.9)=254.94µs
     http_req_connecting............: avg=1.93µs   min=0s      med=0s       max=13.72ms  p(90)=0s       p(95)=0s       p(99.9)=208.56µs
     http_req_duration..............: avg=223.91ms min=1.89ms  med=204.8ms  max=1.42s    p(90)=434.96ms p(95)=483.46ms p(99.9)=822.76ms
       { expected_response:true }...: avg=223.91ms min=1.89ms  med=204.8ms  max=1.42s    p(90)=434.96ms p(95)=483.46ms p(99.9)=822.76ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 63807
     http_req_receiving.............: avg=73.28µs  min=27.65µs med=58.77µs  max=110.88ms p(90)=93.48µs  p(95)=106.9µs  p(99.9)=968.36µs
     http_req_sending...............: avg=26.86µs  min=4.8µs   med=11.43µs  max=113.23ms p(90)=17.56µs  p(95)=20.46µs  p(99.9)=2.7ms   
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=223.81ms min=1.84ms  med=204.67ms max=1.42s    p(90)=434.87ms p(95)=483.36ms p(99.9)=822.62ms
     http_reqs......................: 63807   1021.779307/s
     iteration_duration.............: avg=227.7ms  min=13.01ms med=209.31ms max=1.43s    p(90)=436.18ms p(95)=484.57ms p(99.9)=831.45ms
     iterations.....................: 62807   1005.765714/s
     success_rate...................: 100.00% ✓ 62807       ✗ 0    
     vus............................: 76      min=0         max=495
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

     checks.........................: 100.00% ✓ 67854      ✗ 0    
     data_received..................: 2.1 GB  31 MB/s
     data_sent......................: 28 MB   429 kB/s
     http_req_blocked...............: avg=11.09µs  min=1.37µs  med=3.45µs   max=6.32ms   p(90)=5.23µs   p(95)=6.34µs   p(99.9)=2ms   
     http_req_connecting............: avg=6.38µs   min=0s      med=0s       max=6.26ms   p(90)=0s       p(95)=0s       p(99.9)=1.98ms
     http_req_duration..............: avg=610.58ms min=4.89ms  med=565.05ms max=2.71s    p(90)=1.21s    p(95)=1.32s    p(99.9)=2.22s 
       { expected_response:true }...: avg=610.58ms min=4.89ms  med=565.05ms max=2.71s    p(90)=1.21s    p(95)=1.32s    p(99.9)=2.22s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 23618
     http_req_receiving.............: avg=97.55µs  min=32.7µs  med=81.27µs  max=61.87ms  p(90)=118.89µs p(95)=134.73µs p(99.9)=1.21ms
     http_req_sending...............: avg=35.19µs  min=6.31µs  med=15.85µs  max=103.54ms p(90)=21.59µs  p(95)=24.45µs  p(99.9)=2.23ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=610.45ms min=4.83ms  med=564.95ms max=2.71s    p(90)=1.21s    p(95)=1.32s    p(99.9)=2.22s 
     http_reqs......................: 23618   357.045288/s
     iteration_duration.............: avg=637.75ms min=25.81ms med=602.14ms max=2.71s    p(90)=1.22s    p(95)=1.33s    p(99.9)=2.24s 
     iterations.....................: 22618   341.927781/s
     success_rate...................: 100.00% ✓ 22618      ✗ 0    
     vus............................: 63      min=0        max=498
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

     checks.........................: 100.00% ✓ 46986      ✗ 0    
     data_received..................: 1.5 GB  21 MB/s
     data_sent......................: 20 MB   292 kB/s
     http_req_blocked...............: avg=14.9µs   min=1.34µs  med=3.51µs   max=10.35ms  p(90)=5.26µs   p(95)=6.64µs   p(99.9)=2.3ms 
     http_req_connecting............: avg=9.72µs   min=0s      med=0s       max=10.3ms   p(90)=0s       p(95)=0s       p(99.9)=2.27ms
     http_req_duration..............: avg=870.93ms min=7.53ms  med=810.18ms max=2.89s    p(90)=1.78s    p(95)=1.87s    p(99.9)=2.54s 
       { expected_response:true }...: avg=870.93ms min=7.53ms  med=810.18ms max=2.89s    p(90)=1.78s    p(95)=1.87s    p(99.9)=2.54s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 16662
     http_req_receiving.............: avg=98.29µs  min=34.32µs med=87.23µs  max=20.63ms  p(90)=125.22µs p(95)=141.91µs p(99.9)=1.05ms
     http_req_sending...............: avg=39.98µs  min=5.99µs  med=16.98µs  max=133.19ms p(90)=22.57µs  p(95)=26.18µs  p(99.9)=2.47ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=870.79ms min=7.42ms  med=810.07ms max=2.89s    p(90)=1.78s    p(95)=1.87s    p(99.9)=2.54s 
     http_reqs......................: 16662   243.517084/s
     iteration_duration.............: avg=926.57ms min=30.26ms med=862.23ms max=2.89s    p(90)=1.79s    p(95)=1.87s    p(99.9)=2.55s 
     iterations.....................: 15662   228.901967/s
     success_rate...................: 100.00% ✓ 15662      ✗ 0    
     vus............................: 75      min=0        max=499
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

