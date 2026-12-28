## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.3 | 5,185 | 5,186 | 5,089 | 0.8% | 354 MB | 70.0 KB |  |
| nitro-router | 16.8.3 | 5,152 | 5,173 | 5,038 | 1.2% | 129 MB | 25.7 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 5,107 | 5,133 | 5,100 | 0.3% | 95 MB | 19.0 KB |  |
| fusion-aot-11 | 16.8.3 | 5,093 | 5,097 | 5,027 | 0.6% | 104 MB | 20.8 KB |  |
| fusion-fed-net-11 | 16.8.3 | 5,031 | 5,146 | 4,983 | 1.3% | 359 MB | 73.0 KB |  |
| nitro-router-fed | 16.8.3 | 5,015 | 5,078 | 4,985 | 0.7% | 126 MB | 25.7 KB |  |
| hive-router-nightly | v0.6.2-nightly.790a87bd | 4,761 | 4,777 | 4,653 | 1.1% | 128 MB | 27.5 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,739 | 4,873 | 4,728 | 1.3% | 2,297 MB | 496.3 KB |  |
| caliban | 3.2.1 | 1,622 | 1,642 | 1,612 | 0.7% | 11,224 MB | 7,085.6 KB |  |
| cosmo | 0.382.0 | 1,388 | 1,388 | 1,385 | 0.1% | 659 MB | 486.0 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,046 | 1,050 | 1,041 | 0.3% | 2,537 MB | 2,483.3 KB |  |
| hive-gateway | 3.3.0 | 358 | 359 | 355 | 0.5% | 2,997 MB | 8,572.0 KB |  |
| apollo-gateway | 2.14.5 | 243 | 244 | 242 | 0.3% | 2,391 MB | 10,077.3 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (1723 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.f5a9ce3e | — | — | — | — | — | — | non-compatible response (1869 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (253232 across 5/5 runs) |
| hive-router | — | — | — | — | — | — | — | benchmark run failed |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 941835      ✗ 0     
     data_received..................: 28 GB   454 MB/s
     data_sent......................: 378 MB  6.2 MB/s
     http_req_blocked...............: avg=72.63µs  min=782ns    med=2.06µs  max=140.99ms p(90)=3.51µs   p(95)=4.49µs   p(99.9)=27.88ms 
     http_req_connecting............: avg=69.49µs  min=0s       med=0s      max=140.94ms p(90)=0s       p(95)=0s       p(99.9)=27.41ms 
     http_req_duration..............: avg=42.38ms  min=567.52µs med=36.41ms max=330.08ms p(90)=87.03ms  p(95)=108.12ms p(99.9)=164.44ms
       { expected_response:true }...: avg=42.38ms  min=567.52µs med=36.41ms max=330.08ms p(90)=87.03ms  p(95)=108.12ms p(99.9)=164.44ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 314945
     http_req_receiving.............: avg=370.07µs min=22.38µs  med=51.5µs  max=211.31ms p(90)=191.82µs p(95)=322.91µs p(99.9)=47.98ms 
     http_req_sending...............: avg=167.8µs  min=3.82µs   med=8.46µs  max=155.4ms  p(90)=15.49µs  p(95)=104.18µs p(99.9)=30.98ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=41.84ms  min=524.65µs med=35.99ms max=329.73ms p(90)=85.78ms  p(95)=106.79ms p(99.9)=158.57ms
     http_reqs......................: 314945  5185.057758/s
     iteration_duration.............: avg=45.36ms  min=818.49µs med=37.73ms max=343.5ms  p(90)=95.87ms  p(95)=118.2ms  p(99.9)=204.99ms
     iterations.....................: 313945  5168.594383/s
     success_rate...................: 100.00% ✓ 313945      ✗ 0     
     vus............................: 90      min=50        max=496 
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

     checks.........................: 100.00% ✓ 935907      ✗ 0     
     data_received..................: 27 GB   451 MB/s
     data_sent......................: 376 MB  6.2 MB/s
     http_req_blocked...............: avg=72.64µs  min=822ns    med=2.11µs  max=143.96ms p(90)=3.57µs   p(95)=4.59µs   p(99.9)=28.82ms 
     http_req_connecting............: avg=68.94µs  min=0s       med=0s      max=143.9ms  p(90)=0s       p(95)=0s       p(99.9)=27.61ms 
     http_req_duration..............: avg=42.8ms   min=578.56µs med=36.66ms max=303.18ms p(90)=87.84ms  p(95)=108.9ms  p(99.9)=164.62ms
       { expected_response:true }...: avg=42.8ms   min=578.56µs med=36.66ms max=303.18ms p(90)=87.84ms  p(95)=108.9ms  p(99.9)=164.62ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 312969
     http_req_receiving.............: avg=355.76µs min=24.99µs  med=50.69µs max=204.46ms p(90)=181.43µs p(95)=318.67µs p(99.9)=47.18ms 
     http_req_sending...............: avg=173.01µs min=3.91µs   med=8.49µs  max=270.39ms p(90)=15.42µs  p(95)=104.31µs p(99.9)=30.92ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.27ms  min=534.27µs med=36.28ms max=293.27ms p(90)=86.69ms  p(95)=107.32ms p(99.9)=159.94ms
     http_reqs......................: 312969  5152.295381/s
     iteration_duration.............: avg=45.61ms  min=901.14µs med=37.85ms max=344.52ms p(90)=95.82ms  p(95)=119ms    p(99.9)=205.18ms
     iterations.....................: 311969  5135.832743/s
     success_rate...................: 100.00% ✓ 311969      ✗ 0     
     vus............................: 90      min=50        max=500 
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

     checks.........................: 100.00% ✓ 928194      ✗ 0     
     data_received..................: 27 GB   447 MB/s
     data_sent......................: 373 MB  6.1 MB/s
     http_req_blocked...............: avg=76.88µs  min=812ns    med=2.12µs  max=165.33ms p(90)=3.58µs   p(95)=4.58µs   p(99.9)=30.02ms 
     http_req_connecting............: avg=72.57µs  min=0s       med=0s      max=146.26ms p(90)=0s       p(95)=0s       p(99.9)=29.62ms 
     http_req_duration..............: avg=43.4ms   min=597.83µs med=37.36ms max=305.66ms p(90)=88.73ms  p(95)=109.4ms  p(99.9)=163.01ms
       { expected_response:true }...: avg=43.4ms   min=597.83µs med=37.36ms max=305.66ms p(90)=88.73ms  p(95)=109.4ms  p(99.9)=163.01ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 310398
     http_req_receiving.............: avg=388.83µs min=21.59µs  med=51.83µs max=143.73ms p(90)=194.97µs p(95)=327.3µs  p(99.9)=50.87ms 
     http_req_sending...............: avg=171.61µs min=3.93µs   med=8.53µs  max=136.63ms p(90)=15.8µs   p(95)=105.55µs p(99.9)=30.33ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.84ms  min=562.65µs med=36.94ms max=235.13ms p(90)=87.48ms  p(95)=107.76ms p(99.9)=159.45ms
     http_reqs......................: 310398  5107.914379/s
     iteration_duration.............: avg=46.02ms  min=914.15µs med=38.49ms max=345.51ms p(90)=96.24ms  p(95)=119.23ms p(99.9)=188.6ms 
     iterations.....................: 309398  5091.458363/s
     success_rate...................: 100.00% ✓ 309398      ✗ 0     
     vus............................: 92      min=50        max=498 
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

     checks.........................: 100.00% ✓ 925392      ✗ 0     
     data_received..................: 27 GB   446 MB/s
     data_sent......................: 372 MB  6.1 MB/s
     http_req_blocked...............: avg=74.74µs  min=821ns    med=2.32µs  max=228.05ms p(90)=3.72µs   p(95)=4.75µs   p(99.9)=31.64ms 
     http_req_connecting............: avg=71.04µs  min=0s       med=0s      max=227.96ms p(90)=0s       p(95)=0s       p(99.9)=30.41ms 
     http_req_duration..............: avg=43.3ms   min=583.38µs med=37.27ms max=306.72ms p(90)=88.84ms  p(95)=110.84ms p(99.9)=167.82ms
       { expected_response:true }...: avg=43.3ms   min=583.38µs med=37.27ms max=306.72ms p(90)=88.84ms  p(95)=110.84ms p(99.9)=167.82ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 309464
     http_req_receiving.............: avg=377.26µs min=25.89µs  med=52.21µs max=156.49ms p(90)=196.21µs p(95)=330.22µs p(99.9)=49.87ms 
     http_req_sending...............: avg=175.43µs min=3.89µs   med=8.71µs  max=218.66ms p(90)=15.42µs  p(95)=107.76µs p(99.9)=32.73ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.74ms  min=543.15µs med=36.86ms max=306.51ms p(90)=87.55ms  p(95)=109.3ms  p(99.9)=162.01ms
     http_reqs......................: 309464  5093.539762/s
     iteration_duration.............: avg=46.17ms  min=967.83µs med=38.44ms max=430.09ms p(90)=96.72ms  p(95)=121.45ms p(99.9)=208.01ms
     iterations.....................: 308464  5077.08053/s
     success_rate...................: 100.00% ✓ 308464      ✗ 0     
     vus............................: 90      min=50        max=500 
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

     checks.........................: 100.00% ✓ 914040      ✗ 0     
     data_received..................: 27 GB   440 MB/s
     data_sent......................: 367 MB  6.0 MB/s
     http_req_blocked...............: avg=79.42µs  min=812ns    med=2.39µs  max=155ms    p(90)=3.79µs   p(95)=4.82µs   p(99.9)=33.19ms 
     http_req_connecting............: avg=74.89µs  min=0s       med=0s      max=154.94ms p(90)=0s       p(95)=0s       p(99.9)=30.86ms 
     http_req_duration..............: avg=43.83ms  min=577.71µs med=37.47ms max=293.06ms p(90)=89.66ms  p(95)=111.77ms p(99.9)=170.19ms
       { expected_response:true }...: avg=43.83ms  min=577.71µs med=37.47ms max=293.06ms p(90)=89.66ms  p(95)=111.77ms p(99.9)=170.19ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 305680
     http_req_receiving.............: avg=395.47µs min=24.3µs   med=52.86µs max=192.59ms p(90)=198.06µs p(95)=335.93µs p(99.9)=49.5ms  
     http_req_sending...............: avg=179.92µs min=3.97µs   med=8.84µs  max=155.44ms p(90)=15.7µs   p(95)=108.62µs p(99.9)=33.55ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.25ms  min=538.41µs med=37.06ms max=253.15ms p(90)=88.33ms  p(95)=110.14ms p(99.9)=166.99ms
     http_reqs......................: 305680  5031.268231/s
     iteration_duration.............: avg=46.74ms  min=876.98µs med=38.7ms  max=384.64ms p(90)=98.16ms  p(95)=123.14ms p(99.9)=216.24ms
     iterations.....................: 304680  5014.808966/s
     success_rate...................: 100.00% ✓ 304680      ✗ 0     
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

     checks.........................: 100.00% ✓ 911316      ✗ 0     
     data_received..................: 27 GB   439 MB/s
     data_sent......................: 366 MB  6.0 MB/s
     http_req_blocked...............: avg=77.02µs  min=921ns    med=2.53µs  max=157.09ms p(90)=3.86µs   p(95)=4.88µs   p(99.9)=30.81ms 
     http_req_connecting............: avg=73.47µs  min=0s       med=0s      max=157.01ms p(90)=0s       p(95)=0s       p(99.9)=30.46ms 
     http_req_duration..............: avg=44.11ms  min=598.54µs med=37.78ms max=256.74ms p(90)=91.28ms  p(95)=112.11ms p(99.9)=170.22ms
       { expected_response:true }...: avg=44.11ms  min=598.54µs med=37.78ms max=256.74ms p(90)=91.28ms  p(95)=112.11ms p(99.9)=170.22ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 304772
     http_req_receiving.............: avg=400.08µs min=23.25µs  med=53.58µs max=158.69ms p(90)=200.72µs p(95)=340.69µs p(99.9)=49.51ms 
     http_req_sending...............: avg=172.52µs min=3.95µs   med=8.98µs  max=213.01ms p(90)=15.72µs  p(95)=108.3µs  p(99.9)=30.91ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.54ms  min=557.29µs med=37.34ms max=256.38ms p(90)=90.15ms  p(95)=110.46ms p(99.9)=166.06ms
     http_reqs......................: 304772  5015.049683/s
     iteration_duration.............: avg=46.85ms  min=930.04µs med=38.98ms max=319.17ms p(90)=98.38ms  p(95)=121.93ms p(99.9)=209.35ms
     iterations.....................: 303772  4998.594596/s
     success_rate...................: 100.00% ✓ 303772      ✗ 0     
     vus............................: 92      min=50        max=500 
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

     checks.........................: 100.00% ✓ 867006      ✗ 0     
     data_received..................: 25 GB   417 MB/s
     data_sent......................: 348 MB  5.7 MB/s
     http_req_blocked...............: avg=60.95µs  min=801ns    med=2.06µs  max=127.28ms p(90)=3.71µs   p(95)=4.9µs    p(99.9)=21.29ms 
     http_req_connecting............: avg=57.19µs  min=0s       med=0s      max=127.23ms p(90)=0s       p(95)=0s       p(99.9)=20.58ms 
     http_req_duration..............: avg=47.9ms   min=702.27µs med=40.41ms max=313.17ms p(90)=101.7ms  p(95)=126.35ms p(99.9)=176.21ms
       { expected_response:true }...: avg=47.9ms   min=702.27µs med=40.41ms max=313.17ms p(90)=101.7ms  p(95)=126.35ms p(99.9)=176.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 290002
     http_req_receiving.............: avg=311.58µs min=24.2µs   med=52.1µs  max=166.05ms p(90)=205.13µs p(95)=367.53µs p(99.9)=43.32ms 
     http_req_sending...............: avg=144.61µs min=4.07µs   med=8.48µs  max=169.48ms p(90)=17.02µs  p(95)=118.87µs p(99.9)=26.14ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.44ms  min=648.05µs med=40.12ms max=305.48ms p(90)=100.69ms p(95)=125.05ms p(99.9)=172.07ms
     http_reqs......................: 290002  4761.625677/s
     iteration_duration.............: avg=49.29ms  min=1.22ms   med=41.03ms max=327.68ms p(90)=104.38ms p(95)=130.2ms  p(99.9)=198.01ms
     iterations.....................: 289002  4745.206391/s
     success_rate...................: 100.00% ✓ 289002      ✗ 0     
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

     checks.........................: 100.00% ✓ 861522      ✗ 0     
     data_received..................: 25 GB   414 MB/s
     data_sent......................: 346 MB  5.7 MB/s
     http_req_blocked...............: avg=83.23µs  min=832ns    med=2.69µs  max=200.47ms p(90)=4.25µs   p(95)=5.43µs   p(99.9)=33.11ms 
     http_req_connecting............: avg=78.81µs  min=0s       med=0s      max=200.35ms p(90)=0s       p(95)=0s       p(99.9)=32.38ms 
     http_req_duration..............: avg=47.21ms  min=611.46µs med=40.26ms max=302.51ms p(90)=97.78ms  p(95)=121.21ms p(99.9)=181.87ms
       { expected_response:true }...: avg=47.21ms  min=611.46µs med=40.26ms max=302.51ms p(90)=97.78ms  p(95)=121.21ms p(99.9)=181.87ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 288174
     http_req_receiving.............: avg=396.09µs min=22.83µs  med=55.26µs max=204.58ms p(90)=218.14µs p(95)=369.56µs p(99.9)=51.85ms 
     http_req_sending...............: avg=171.46µs min=3.98µs   med=9.37µs  max=145.07ms p(90)=17.39µs  p(95)=118.73µs p(99.9)=30.86ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.64ms  min=569.59µs med=39.83ms max=299.16ms p(90)=96.48ms  p(95)=119.73ms p(99.9)=174.47ms
     http_reqs......................: 288174  4739.879137/s
     iteration_duration.............: avg=49.6ms   min=1.06ms   med=41.19ms max=344.86ms p(90)=104.32ms p(95)=130.88ms p(99.9)=211.99ms
     iterations.....................: 287174  4723.431161/s
     success_rate...................: 100.00% ✓ 287174      ✗ 0     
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

     checks.........................: 100.00% ✓ 298392      ✗ 0     
     data_received..................: 8.8 GB  142 MB/s
     data_sent......................: 121 MB  1.9 MB/s
     http_req_blocked...............: avg=4.45µs   min=912ns   med=2.22µs   max=11.23ms  p(90)=3.84µs   p(95)=4.83µs   p(99.9)=218.8µs 
     http_req_connecting............: avg=1.64µs   min=0s      med=0s       max=11.15ms  p(90)=0s       p(95)=0s       p(99.9)=166.91µs
     http_req_duration..............: avg=141.86ms min=1.6ms   med=119.1ms  max=685.79ms p(90)=293.32ms p(95)=342.24ms p(99.9)=539.07ms
       { expected_response:true }...: avg=141.86ms min=1.6ms   med=119.1ms  max=685.79ms p(90)=293.32ms p(95)=342.24ms p(99.9)=539.07ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 100464
     http_req_receiving.............: avg=72.03µs  min=27.66µs med=55.47µs  max=16.9ms   p(90)=91.6µs   p(95)=109.17µs p(99.9)=1.98ms  
     http_req_sending...............: avg=31.69µs  min=4.49µs  med=10.46µs  max=146.45ms p(90)=16.69µs  p(95)=20.83µs  p(99.9)=4.07ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=141.76ms min=1.56ms  med=118.98ms max=685.72ms p(90)=293.26ms p(95)=342.13ms p(99.9)=539ms   
     http_reqs......................: 100464  1622.138344/s
     iteration_duration.............: avg=143.52ms min=4.84ms  med=120.92ms max=685.97ms p(90)=294.27ms p(95)=343.1ms  p(99.9)=540.26ms
     iterations.....................: 99464   1605.991881/s
     success_rate...................: 100.00% ✓ 99464       ✗ 0     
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

     checks.........................: 100.00% ✓ 256215      ✗ 0    
     data_received..................: 7.6 GB  122 MB/s
     data_sent......................: 104 MB  1.7 MB/s
     http_req_blocked...............: avg=6.8µs    min=1.11µs  med=2.73µs   max=20.97ms  p(90)=4.4µs    p(95)=5.38µs   p(99.9)=524.09µs
     http_req_connecting............: avg=3.41µs   min=0s      med=0s       max=20.92ms  p(90)=0s       p(95)=0s       p(99.9)=422.21µs
     http_req_duration..............: avg=165.03ms min=1.79ms  med=163.16ms max=427.94ms p(90)=312.35ms p(95)=333.21ms p(99.9)=391.79ms
       { expected_response:true }...: avg=165.03ms min=1.79ms  med=163.16ms max=427.94ms p(90)=312.35ms p(95)=333.21ms p(99.9)=391.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 86405
     http_req_receiving.............: avg=86.96µs  min=27.69µs med=62.27µs  max=119.39ms p(90)=100.29µs p(95)=119.39µs p(99.9)=2.25ms  
     http_req_sending...............: avg=37.21µs  min=4.8µs   med=11.66µs  max=153.43ms p(90)=18.11µs  p(95)=22.38µs  p(99.9)=4.02ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=164.91ms min=1.74ms  med=163.03ms max=427.88ms p(90)=312.24ms p(95)=333.13ms p(99.9)=391.52ms
     http_reqs......................: 86405   1388.879751/s
     iteration_duration.............: avg=167.19ms min=4.64ms  med=165.67ms max=428.15ms p(90)=313ms    p(95)=333.82ms p(99.9)=392.11ms
     iterations.....................: 85405   1372.805684/s
     success_rate...................: 100.00% ✓ 85405       ✗ 0    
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

     checks.........................: 100.00% ✓ 192984      ✗ 0    
     data_received..................: 5.7 GB  92 MB/s
     data_sent......................: 78 MB   1.3 MB/s
     http_req_blocked...............: avg=5.72µs   min=901ns   med=2.41µs   max=12.23ms  p(90)=4.14µs   p(95)=5.1µs    p(99.9)=534.81µs
     http_req_connecting............: avg=2.64µs   min=0s      med=0s       max=12.17ms  p(90)=0s       p(95)=0s       p(99.9)=443.45µs
     http_req_duration..............: avg=218.63ms min=1.87ms  med=201.63ms max=1.01s    p(90)=420.42ms p(95)=468.12ms p(99.9)=787.8ms 
       { expected_response:true }...: avg=218.63ms min=1.87ms  med=201.63ms max=1.01s    p(90)=420.42ms p(95)=468.12ms p(99.9)=787.8ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 65328
     http_req_receiving.............: avg=71.62µs  min=27.14µs med=58.87µs  max=151.2ms  p(90)=93.87µs  p(95)=106.44µs p(99.9)=917.15µs
     http_req_sending...............: avg=24.42µs  min=4.62µs  med=11.34µs  max=133.05ms p(90)=17.69µs  p(95)=20.45µs  p(99.9)=2.35ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=218.53ms min=1.82ms  med=201.54ms max=1.01s    p(90)=420.35ms p(95)=467.9ms  p(99.9)=787.68ms
     http_reqs......................: 65328   1046.272188/s
     iteration_duration.............: avg=222.26ms min=9.26ms  med=205.86ms max=1.01s    p(90)=421.53ms p(95)=469.88ms p(99.9)=796.92ms
     iterations.....................: 64328   1030.25651/s
     success_rate...................: 100.00% ✓ 64328       ✗ 0    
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

     checks.........................: 100.00% ✓ 68058      ✗ 0    
     data_received..................: 2.1 GB  31 MB/s
     data_sent......................: 28 MB   431 kB/s
     http_req_blocked...............: avg=11.1µs   min=1.08µs  med=2.85µs   max=14.62ms  p(90)=4.56µs   p(95)=5.62µs   p(99.9)=2.12ms
     http_req_connecting............: avg=7.11µs   min=0s      med=0s       max=14.56ms  p(90)=0s       p(95)=0s       p(99.9)=2.1ms 
     http_req_duration..............: avg=609.09ms min=4.93ms  med=563.19ms max=2.87s    p(90)=1.2s     p(95)=1.32s    p(99.9)=2.26s 
       { expected_response:true }...: avg=609.09ms min=4.93ms  med=563.19ms max=2.87s    p(90)=1.2s     p(95)=1.32s    p(99.9)=2.26s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 23686
     http_req_receiving.............: avg=120.68µs min=31.75µs med=77.15µs  max=205.68ms p(90)=115.59µs p(95)=130.55µs p(99.9)=1.19ms
     http_req_sending...............: avg=31.76µs  min=5.15µs  med=14.33µs  max=169.63ms p(90)=19.9µs   p(95)=22.58µs  p(99.9)=1.7ms 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=608.94ms min=4.86ms  med=563.06ms max=2.87s    p(90)=1.2s     p(95)=1.32s    p(99.9)=2.26s 
     http_reqs......................: 23686   358.690679/s
     iteration_duration.............: avg=636.09ms min=26.03ms med=595.42ms max=2.88s    p(90)=1.21s    p(95)=1.32s    p(99.9)=2.27s 
     iterations.....................: 22686   343.547106/s
     success_rate...................: 100.00% ✓ 22686      ✗ 0    
     vus............................: 56      min=0        max=499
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

     checks.........................: 100.00% ✓ 46911      ✗ 0    
     data_received..................: 1.5 GB  21 MB/s
     data_sent......................: 20 MB   292 kB/s
     http_req_blocked...............: avg=13.34µs  min=1.13µs  med=2.86µs   max=6.01ms  p(90)=4.47µs   p(95)=5.92µs   p(99.9)=2.13ms
     http_req_connecting............: avg=8.93µs   min=0s      med=0s       max=5.94ms  p(90)=0s       p(95)=0s       p(99.9)=2.11ms
     http_req_duration..............: avg=872.69ms min=7.35ms  med=799ms    max=2.9s    p(90)=1.77s    p(95)=1.91s    p(99.9)=2.6s  
       { expected_response:true }...: avg=872.69ms min=7.35ms  med=799ms    max=2.9s    p(90)=1.77s    p(95)=1.91s    p(99.9)=2.6s  
     http_req_failed................: 0.00%   ✓ 0          ✗ 16637
     http_req_receiving.............: avg=94.92µs  min=31.52µs med=81.01µs  max=44.18ms p(90)=118.85µs p(95)=132.61µs p(99.9)=1.09ms
     http_req_sending...............: avg=30.55µs  min=5.24µs  med=14.8µs   max=87.72ms p(90)=19.94µs  p(95)=23.08µs  p(99.9)=1.95ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=872.56ms min=7.29ms  med=798.87ms max=2.9s    p(90)=1.77s    p(95)=1.91s    p(99.9)=2.6s  
     http_reqs......................: 16637   243.479439/s
     iteration_duration.............: avg=928.43ms min=28.62ms med=871.43ms max=2.9s    p(90)=1.78s    p(95)=1.92s    p(99.9)=2.62s 
     iterations.....................: 15637   228.844623/s
     success_rate...................: 100.00% ✓ 15637      ✗ 0    
     vus............................: 70      min=0        max=498
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

