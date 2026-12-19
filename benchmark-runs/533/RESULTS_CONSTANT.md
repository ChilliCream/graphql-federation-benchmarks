## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.2 | 6,134 | 6,154 | 5,996 | 1.0% | 353 MB | 59.0 KB |  |
| fusion-aot-11 | 16.8.2 | 6,112 | 6,136 | 6,020 | 0.7% | 80 MB | 13.4 KB |  |
| nitro-router | 16.8.3-p.1 | 6,073 | 6,094 | 6,041 | 0.4% | 109 MB | 18.4 KB |  |
| nitro-router-fed | 16.8.3-p.1 | 6,054 | 6,069 | 6,051 | 0.1% | 109 MB | 18.5 KB |  |
| fusion-nightly-fed-aot-11 | 16.8.3-p.1 | 6,047 | 6,058 | 6,036 | 0.1% | 84 MB | 14.2 KB |  |
| fusion-nightly-fed-net-11 | 16.8.3-p.1 | 6,027 | 6,084 | 6,000 | 0.6% | 332 MB | 56.4 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 6,020 | 6,052 | 5,989 | 0.4% | 82 MB | 13.9 KB |  |
| fusion-nightly-aot-11 | 16.8.3-p.1 | 6,006 | 6,044 | 5,987 | 0.4% | 82 MB | 14.1 KB |  |
| fusion-fed-net-11 | 16.8.2 | 5,980 | 5,989 | 5,964 | 0.2% | 346 MB | 59.3 KB |  |
| fusion-nightly-net-11 | 16.8.3-p.1 | 5,949 | 5,968 | 5,946 | 0.2% | 343 MB | 59.1 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,556 | 5,563 | 5,486 | 0.7% | 2,298 MB | 423.6 KB |  |
| hive-router | v0.3.27 | 5,276 | 5,306 | 5,238 | 0.5% | 84 MB | 16.3 KB |  |
| hive-router-nightly | v0.6.1-nightly.9a66ed4a | 5,259 | 5,279 | 5,236 | 0.4% | 83 MB | 16.2 KB |  |
| grafbase | 0.53.5 | 2,004 | 2,005 | 1,994 | 0.2% | 100 MB | 50.8 KB |  |
| caliban | 3.2.1 | 1,856 | 1,861 | 1,845 | 0.3% | 5,262 MB | 2,903.1 KB |  |
| cosmo | 0.382.0 | 1,527 | 1,528 | 1,526 | 0.1% | 178 MB | 119.5 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 1,012 | 1,013 | 1,006 | 0.3% | 2,250 MB | 2,276.4 KB |  |
| apollo-router | v2.19.2 | 545 | 555 | 535 | 1.6% | 180 MB | 338.3 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.1243adc2 | 544 | 545 | 544 | 0.1% | 182 MB | 342.2 KB |  |
| hive-gateway | 3.1.0 | 367 | 369 | 361 | 0.9% | 3,180 MB | 8,872.0 KB |  |
| apollo-gateway | 2.14.5 | 274 | 274 | 274 | 0.0% | 2,076 MB | 7,758.3 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2209533     ✗ 0     
     data_received..................: 65 GB   537 MB/s
     data_sent......................: 886 MB  7.4 MB/s
     http_req_blocked...............: avg=3.09µs   min=792ns    med=1.92µs  max=157.14ms p(90)=2.83µs  p(95)=3.36µs  p(99.9)=26.49µs
     http_req_connecting............: avg=788ns    min=0s       med=0s      max=157.1ms  p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=7.94ms   min=602.46µs med=7.02ms  max=258.41ms p(90)=13.55ms p(95)=16.58ms p(99.9)=28.91ms
       { expected_response:true }...: avg=7.94ms   min=602.46µs med=7.02ms  max=258.41ms p(90)=13.55ms p(95)=16.58ms p(99.9)=28.91ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 736611
     http_req_receiving.............: avg=103.34µs min=24.62µs  med=46.37µs max=83.51ms  p(90)=80.27µs p(95)=173.3µs p(99.9)=7.97ms 
     http_req_sending...............: avg=47.34µs  min=4.33µs   med=8.02µs  max=174.44ms p(90)=12.5µs  p(95)=86.5µs  p(99.9)=6.39ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=7.79ms   min=550.62µs med=6.91ms  max=237.11ms p(90)=13.28ms p(95)=16.24ms p(99.9)=28.33ms
     http_reqs......................: 736611  6134.052961/s
     iteration_duration.............: avg=8.13ms   min=780.23µs med=7.21ms  max=300.42ms p(90)=13.76ms p(95)=16.81ms p(99.9)=29.22ms
     iterations.....................: 736511  6133.220221/s
     success_rate...................: 100.00% ✓ 736511      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2201802     ✗ 0     
     data_received..................: 64 GB   535 MB/s
     data_sent......................: 882 MB  7.3 MB/s
     http_req_blocked...............: avg=4.7µs   min=782ns    med=1.85µs  max=182.54ms p(90)=2.84µs  p(95)=3.4µs    p(99.9)=26.42µs
     http_req_connecting............: avg=2.36µs  min=0s       med=0s      max=182.45ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=7.97ms  min=617.49µs med=7.04ms  max=234.55ms p(90)=13.47ms p(95)=16.66ms  p(99.9)=29.26ms
       { expected_response:true }...: avg=7.97ms  min=617.49µs med=7.04ms  max=234.55ms p(90)=13.47ms p(95)=16.66ms  p(99.9)=29.26ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 734034
     http_req_receiving.............: avg=96.51µs min=25.27µs  med=45.01µs max=84.57ms  p(90)=80.66µs p(95)=172.82µs p(99.9)=7.06ms 
     http_req_sending...............: avg=44.8µs  min=4.15µs   med=7.85µs  max=116.83ms p(90)=12.5µs  p(95)=88.91µs  p(99.9)=5.6ms  
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.83ms  min=577.54µs med=6.93ms  max=157.66ms p(90)=13.21ms p(95)=16.34ms  p(99.9)=28.71ms
     http_reqs......................: 734034  6112.623806/s
     iteration_duration.............: avg=8.16ms  min=899.2µs  med=7.22ms  max=279.34ms p(90)=13.68ms p(95)=16.88ms  p(99.9)=29.51ms
     iterations.....................: 733934  6111.791062/s
     success_rate...................: 100.00% ✓ 733934      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2187579     ✗ 0     
     data_received..................: 64 GB   531 MB/s
     data_sent......................: 877 MB  7.3 MB/s
     http_req_blocked...............: avg=2.44µs  min=782ns    med=1.87µs  max=7.33ms   p(90)=2.85µs  p(95)=3.4µs    p(99.9)=26.9µs 
     http_req_connecting............: avg=118ns   min=0s       med=0s      max=3.41ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.02ms  min=608.13µs med=7.08ms  max=288.88ms p(90)=13.52ms p(95)=16.77ms  p(99.9)=29.46ms
       { expected_response:true }...: avg=8.02ms  min=608.13µs med=7.08ms  max=288.88ms p(90)=13.52ms p(95)=16.77ms  p(99.9)=29.46ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 729293
     http_req_receiving.............: avg=96.59µs min=24.08µs  med=45.58µs max=110.1ms  p(90)=80.86µs p(95)=174.94µs p(99.9)=6.89ms 
     http_req_sending...............: avg=44.9µs  min=4.2µs    med=7.87µs  max=203.93ms p(90)=12.57µs p(95)=90.92µs  p(99.9)=5.79ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.88ms  min=566.57µs med=6.97ms  max=288.13ms p(90)=13.26ms p(95)=16.45ms  p(99.9)=28.89ms
     http_reqs......................: 729293  6073.005952/s
     iteration_duration.............: avg=8.21ms  min=925.56µs med=7.26ms  max=333.06ms p(90)=13.74ms p(95)=17ms     p(99.9)=29.83ms
     iterations.....................: 729193  6072.173227/s
     success_rate...................: 100.00% ✓ 729193      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2180892     ✗ 0     
     data_received..................: 64 GB   530 MB/s
     data_sent......................: 874 MB  7.3 MB/s
     http_req_blocked...............: avg=2.55µs   min=781ns    med=1.93µs  max=10.87ms  p(90)=2.92µs  p(95)=3.48µs   p(99.9)=26.69µs
     http_req_connecting............: avg=129ns    min=0s       med=0s      max=4.12ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.04ms   min=633.75µs med=7.09ms  max=269.15ms p(90)=13.61ms p(95)=16.73ms  p(99.9)=29.49ms
       { expected_response:true }...: avg=8.04ms   min=633.75µs med=7.09ms  max=269.15ms p(90)=13.61ms p(95)=16.73ms  p(99.9)=29.49ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 727064
     http_req_receiving.............: avg=103.55µs min=24.99µs  med=46.41µs max=25.95ms  p(90)=82.95µs p(95)=175.01µs p(99.9)=8.02ms 
     http_req_sending...............: avg=45.11µs  min=4.5µs    med=8.17µs  max=172.43ms p(90)=12.87µs p(95)=89.15µs  p(99.9)=5.93ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.89ms   min=582.84µs med=6.98ms  max=268.69ms p(90)=13.34ms p(95)=16.39ms  p(99.9)=28.91ms
     http_reqs......................: 727064  6054.220826/s
     iteration_duration.............: avg=8.24ms   min=901.67µs med=7.28ms  max=278.75ms p(90)=13.82ms p(95)=16.96ms  p(99.9)=29.84ms
     iterations.....................: 726964  6053.388132/s
     success_rate...................: 100.00% ✓ 726964      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-aot-11 (HotChocolate subgraphs) (16.8.3-p.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2178360     ✗ 0     
     data_received..................: 64 GB   529 MB/s
     data_sent......................: 873 MB  7.3 MB/s
     http_req_blocked...............: avg=2.53µs   min=772ns    med=1.89µs  max=12.4ms   p(90)=2.82µs  p(95)=3.35µs   p(99.9)=26.24µs
     http_req_connecting............: avg=172ns    min=0s       med=0s      max=4.36ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.05ms   min=649.02µs med=7.13ms  max=256.52ms p(90)=13.53ms p(95)=16.74ms  p(99.9)=29.15ms
       { expected_response:true }...: avg=8.05ms   min=649.02µs med=7.13ms  max=256.52ms p(90)=13.53ms p(95)=16.74ms  p(99.9)=29.15ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 726220
     http_req_receiving.............: avg=101.02µs min=23.65µs  med=46.32µs max=95.54ms  p(90)=80.61µs p(95)=175.86µs p(99.9)=7.9ms  
     http_req_sending...............: avg=43.2µs   min=4.52µs   med=7.97µs  max=174.05ms p(90)=12.44µs p(95)=89.23µs  p(99.9)=5.58ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.91ms   min=578.8µs  med=7.02ms  max=256ms    p(90)=13.27ms p(95)=16.4ms   p(99.9)=28.52ms
     http_reqs......................: 726220  6047.324178/s
     iteration_duration.............: avg=8.25ms   min=902.82µs med=7.31ms  max=283.55ms p(90)=13.74ms p(95)=16.96ms  p(99.9)=29.46ms
     iterations.....................: 726120  6046.491466/s
     success_rate...................: 100.00% ✓ 726120      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2171046     ✗ 0     
     data_received..................: 63 GB   527 MB/s
     data_sent......................: 870 MB  7.2 MB/s
     http_req_blocked...............: avg=2.5µs    min=792ns    med=1.93µs  max=10.08ms  p(90)=2.95µs  p(95)=3.53µs   p(99.9)=28.6µs 
     http_req_connecting............: avg=123ns    min=0s       med=0s      max=3.63ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.08ms   min=597.26µs med=7.16ms  max=300.73ms p(90)=13.71ms p(95)=16.74ms  p(99.9)=29.28ms
       { expected_response:true }...: avg=8.08ms   min=597.26µs med=7.16ms  max=300.73ms p(90)=13.71ms p(95)=16.74ms  p(99.9)=29.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 723782
     http_req_receiving.............: avg=104.03µs min=24.05µs  med=47.11µs max=21.4ms   p(90)=83.95µs p(95)=177.54µs p(99.9)=7.78ms 
     http_req_sending...............: avg=45.59µs  min=4.23µs   med=8.12µs  max=103.13ms p(90)=12.85µs p(95)=89.53µs  p(99.9)=6.1ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.93ms   min=552.89µs med=7.05ms  max=284.4ms  p(90)=13.44ms p(95)=16.41ms  p(99.9)=28.66ms
     http_reqs......................: 723782  6027.094365/s
     iteration_duration.............: avg=8.28ms   min=877.04µs med=7.35ms  max=313.84ms p(90)=13.92ms p(95)=16.97ms  p(99.9)=29.61ms
     iterations.....................: 723682  6026.261643/s
     success_rate...................: 100.00% ✓ 723682      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2168796     ✗ 0     
     data_received..................: 63 GB   527 MB/s
     data_sent......................: 869 MB  7.2 MB/s
     http_req_blocked...............: avg=2.45µs   min=831ns    med=1.92µs  max=11.26ms  p(90)=2.91µs  p(95)=3.47µs   p(99.9)=26.79µs
     http_req_connecting............: avg=145ns    min=0s       med=0s      max=3.79ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.09ms   min=639.26µs med=7.16ms  max=267.6ms  p(90)=13.72ms p(95)=16.76ms  p(99.9)=29.29ms
       { expected_response:true }...: avg=8.09ms   min=639.26µs med=7.16ms  max=267.6ms  p(90)=13.72ms p(95)=16.76ms  p(99.9)=29.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 723032
     http_req_receiving.............: avg=106.98µs min=25.67µs  med=47.41µs max=181.26ms p(90)=84.62µs p(95)=181.58µs p(99.9)=8.12ms 
     http_req_sending...............: avg=45.98µs  min=4.46µs   med=8.1µs   max=103.71ms p(90)=12.84µs p(95)=90.74µs  p(99.9)=6.13ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.93ms   min=600.61µs med=7.04ms  max=259.68ms p(90)=13.44ms p(95)=16.42ms  p(99.9)=28.61ms
     http_reqs......................: 723032  6020.76148/s
     iteration_duration.............: avg=8.29ms   min=928.03µs med=7.34ms  max=279ms    p(90)=13.93ms p(95)=16.98ms  p(99.9)=29.6ms 
     iterations.....................: 722932  6019.928769/s
     success_rate...................: 100.00% ✓ 722932      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2163612     ✗ 0     
     data_received..................: 63 GB   526 MB/s
     data_sent......................: 867 MB  7.2 MB/s
     http_req_blocked...............: avg=2.42µs  min=792ns    med=1.91µs  max=6.99ms   p(90)=2.85µs  p(95)=3.38µs  p(99.9)=25.21µs
     http_req_connecting............: avg=130ns   min=0s       med=0s      max=3.89ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=8.11ms  min=639.72µs med=7.18ms  max=273.47ms p(90)=13.64ms p(95)=16.82ms p(99.9)=29.42ms
       { expected_response:true }...: avg=8.11ms  min=639.72µs med=7.18ms  max=273.47ms p(90)=13.64ms p(95)=16.82ms p(99.9)=29.42ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 721304
     http_req_receiving.............: avg=98.93µs min=24.38µs  med=45.94µs max=185.07ms p(90)=80.63µs p(95)=172.6µs p(99.9)=7.29ms 
     http_req_sending...............: avg=43.26µs min=4.2µs    med=8.05µs  max=84.42ms  p(90)=12.59µs p(95)=88.02µs p(99.9)=5.56ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=7.97ms  min=570.04µs med=7.07ms  max=257.37ms p(90)=13.4ms  p(95)=16.52ms p(99.9)=28.77ms
     http_reqs......................: 721304  6006.644721/s
     iteration_duration.............: avg=8.31ms  min=866.55µs med=7.37ms  max=283.85ms p(90)=13.85ms p(95)=17.04ms p(99.9)=29.71ms
     iterations.....................: 721204  6005.811973/s
     success_rate...................: 100.00% ✓ 721204      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2154381     ✗ 0     
     data_received..................: 63 GB   523 MB/s
     data_sent......................: 863 MB  7.2 MB/s
     http_req_blocked...............: avg=4.15µs   min=912ns    med=2.31µs  max=63.35ms  p(90)=3.35µs  p(95)=3.94µs  p(99.9)=31.52µs
     http_req_connecting............: avg=1.3µs    min=0s       med=0s      max=63.23ms  p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=8.14ms   min=644.25µs med=7.2ms   max=242.85ms p(90)=13.99ms p(95)=16.94ms p(99.9)=29.72ms
       { expected_response:true }...: avg=8.14ms   min=644.25µs med=7.2ms   max=242.85ms p(90)=13.99ms p(95)=16.94ms p(99.9)=29.72ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 718227
     http_req_receiving.............: avg=117.78µs min=25.26µs  med=47.28µs max=91.46ms  p(90)=86.36µs p(95)=188.3µs p(99.9)=9.54ms 
     http_req_sending...............: avg=49.97µs  min=4.2µs    med=8.55µs  max=100.45ms p(90)=13.4µs  p(95)=92.79µs p(99.9)=6.94ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=7.97ms   min=592.24µs med=7.08ms  max=239.09ms p(90)=13.68ms p(95)=16.56ms p(99.9)=28.98ms
     http_reqs......................: 718227  5980.837687/s
     iteration_duration.............: avg=8.34ms   min=877.94µs med=7.39ms  max=276.04ms p(90)=14.21ms p(95)=17.18ms p(99.9)=30.1ms 
     iterations.....................: 718127  5980.004964/s
     success_rate...................: 100.00% ✓ 718127      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2142978     ✗ 0     
     data_received..................: 63 GB   521 MB/s
     data_sent......................: 859 MB  7.2 MB/s
     http_req_blocked...............: avg=3.17µs  min=921ns    med=2.28µs  max=26.62ms  p(90)=3.35µs  p(95)=3.96µs   p(99.9)=31.64µs
     http_req_connecting............: avg=363ns   min=0s       med=0s      max=26.48ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.18ms  min=577.31µs med=7.23ms  max=277.75ms p(90)=14.07ms p(95)=17.13ms  p(99.9)=30.06ms
       { expected_response:true }...: avg=8.18ms  min=577.31µs med=7.23ms  max=277.75ms p(90)=14.07ms p(95)=17.13ms  p(99.9)=30.06ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 714426
     http_req_receiving.............: avg=110.9µs min=25.56µs  med=48.02µs max=85.09ms  p(90)=85.99µs p(95)=187.16µs p(99.9)=8.45ms 
     http_req_sending...............: avg=49.62µs min=4.16µs   med=8.42µs  max=204.18ms p(90)=13.45µs p(95)=93.83µs  p(99.9)=6.63ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.02ms  min=537.83µs med=7.11ms  max=259.46ms p(90)=13.79ms p(95)=16.78ms  p(99.9)=29.41ms
     http_reqs......................: 714426  5949.544545/s
     iteration_duration.............: avg=8.39ms  min=828.46µs med=7.42ms  max=287.83ms p(90)=14.29ms p(95)=17.37ms  p(99.9)=30.44ms
     iterations.....................: 714326  5948.711772/s
     success_rate...................: 100.00% ✓ 714326      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2001480     ✗ 0     
     data_received..................: 58 GB   486 MB/s
     data_sent......................: 802 MB  6.7 MB/s
     http_req_blocked...............: avg=2.74µs   min=791ns    med=1.97µs  max=17.54ms  p(90)=3.2µs   p(95)=3.86µs   p(99.9)=29.88µs
     http_req_connecting............: avg=331ns    min=0s       med=0s      max=15.77ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.78ms   min=653.73µs med=7.71ms  max=195.12ms p(90)=14.57ms p(95)=18.07ms  p(99.9)=30.89ms
       { expected_response:true }...: avg=8.78ms   min=653.73µs med=7.71ms  max=195.12ms p(90)=14.57ms p(95)=18.07ms  p(99.9)=30.89ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 667260
     http_req_receiving.............: avg=104.94µs min=24.5µs   med=46.31µs max=41.53ms  p(90)=88.91µs p(95)=199.98µs p(99.9)=7.58ms 
     http_req_sending...............: avg=45.01µs  min=4.31µs   med=8.33µs  max=136.8ms  p(90)=14.03µs p(95)=102.29µs p(99.9)=5.39ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.63ms   min=612.26µs med=7.59ms  max=190.11ms p(90)=14.28ms p(95)=17.75ms  p(99.9)=30.43ms
     http_reqs......................: 667260  5556.382048/s
     iteration_duration.............: avg=8.98ms   min=993.99µs med=7.9ms   max=367.04ms p(90)=14.78ms p(95)=18.3ms   p(99.9)=31.28ms
     iterations.....................: 667160  5555.549332/s
     success_rate...................: 100.00% ✓ 667160      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1900722     ✗ 0     
     data_received..................: 55 GB   461 MB/s
     data_sent......................: 762 MB  6.3 MB/s
     http_req_blocked...............: avg=2.73µs  min=831ns    med=2.17µs  max=7.78ms   p(90)=3.43µs  p(95)=4.08µs   p(99.9)=30.51µs
     http_req_connecting............: avg=142ns   min=0s       med=0s      max=4.1ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.26ms  min=770.92µs med=8.44ms  max=276.36ms p(90)=14.07ms p(95)=17.63ms  p(99.9)=29.28ms
       { expected_response:true }...: avg=9.26ms  min=770.92µs med=8.44ms  max=276.36ms p(90)=14.07ms p(95)=17.63ms  p(99.9)=29.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 633674
     http_req_receiving.............: avg=95.99µs min=25.15µs  med=47.83µs max=105.21ms p(90)=91.17µs p(95)=194.21µs p(99.9)=6.39ms 
     http_req_sending...............: avg=43.61µs min=4.41µs   med=8.41µs  max=222.74ms p(90)=14.49µs p(95)=104.41µs p(99.9)=5.11ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.12ms  min=714.42µs med=8.35ms  max=275.97ms p(90)=13.79ms p(95)=17.33ms  p(99.9)=28.71ms
     http_reqs......................: 633674  5276.03907/s
     iteration_duration.............: avg=9.46ms  min=1.2ms    med=8.62ms  max=286.68ms p(90)=14.29ms p(95)=17.86ms  p(99.9)=29.59ms
     iterations.....................: 633574  5275.206459/s
     success_rate...................: 100.00% ✓ 633574      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1894614     ✗ 0     
     data_received..................: 55 GB   460 MB/s
     data_sent......................: 759 MB  6.3 MB/s
     http_req_blocked...............: avg=2.63µs  min=801ns    med=2.03µs  max=5.66ms   p(90)=3.19µs  p(95)=3.81µs   p(99.9)=27µs   
     http_req_connecting............: avg=184ns   min=0s       med=0s      max=4.33ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.29ms  min=793.53µs med=8.48ms  max=286.98ms p(90)=13.99ms p(95)=17.38ms  p(99.9)=28.65ms
       { expected_response:true }...: avg=9.29ms  min=793.53µs med=8.48ms  max=286.98ms p(90)=13.99ms p(95)=17.38ms  p(99.9)=28.65ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 631638
     http_req_receiving.............: avg=93.39µs min=24.49µs  med=46.85µs max=127.85ms p(90)=87.63µs p(95)=187.67µs p(99.9)=6.52ms 
     http_req_sending...............: avg=42.84µs min=4.61µs   med=8.54µs  max=169.25ms p(90)=14.4µs  p(95)=101.1µs  p(99.9)=4.91ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.15ms  min=708.23µs med=8.39ms  max=277.92ms p(90)=13.72ms p(95)=17.08ms  p(99.9)=28.06ms
     http_reqs......................: 631638  5259.003461/s
     iteration_duration.............: avg=9.49ms  min=1.17ms   med=8.66ms  max=335.64ms p(90)=14.21ms p(95)=17.6ms   p(99.9)=29.07ms
     iterations.....................: 631538  5258.170864/s
     success_rate...................: 100.00% ✓ 631538      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: grafbase (HotChocolate subgraphs) (0.53.5)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 722712      ✗ 0     
     data_received..................: 21 GB   176 MB/s
     data_sent......................: 290 MB  2.4 MB/s
     http_req_blocked...............: avg=3.69µs  min=961ns   med=2.93µs  max=3.49ms   p(90)=4.81µs   p(95)=5.8µs    p(99.9)=40.84µs
     http_req_connecting............: avg=361ns   min=0s      med=0s      max=3.45ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=24.66ms min=1.63ms  med=24.41ms max=315.13ms p(90)=29.53ms  p(95)=31.23ms  p(99.9)=40.2ms 
       { expected_response:true }...: avg=24.66ms min=1.63ms  med=24.41ms max=315.13ms p(90)=29.53ms  p(95)=31.23ms  p(99.9)=40.2ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 241004
     http_req_receiving.............: avg=98.51µs min=28.27µs med=64.03µs max=225.82ms p(90)=114.52µs p(95)=159.24µs p(99.9)=1.28ms 
     http_req_sending...............: avg=33.85µs min=5.11µs  med=12.04µs max=109.87ms p(90)=21.84µs  p(95)=87.69µs  p(99.9)=1.24ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=24.53ms min=1.54ms  med=24.29ms max=276.01ms p(90)=29.4ms   p(95)=31.11ms  p(99.9)=40.02ms
     http_reqs......................: 241004  2004.663338/s
     iteration_duration.............: avg=24.89ms min=6.53ms  med=24.62ms max=324.85ms p(90)=29.75ms  p(95)=31.45ms  p(99.9)=40.44ms
     iterations.....................: 240904  2003.831542/s
     success_rate...................: 100.00% ✓ 240904      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 669438      ✗ 0     
     data_received..................: 20 GB   162 MB/s
     data_sent......................: 268 MB  2.2 MB/s
     http_req_blocked...............: avg=3.68µs  min=912ns   med=2.92µs  max=4.58ms   p(90)=4.72µs   p(95)=5.53µs   p(99.9)=38.23µs 
     http_req_connecting............: avg=451ns   min=0s      med=0s      max=4.55ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=26.65ms min=1.61ms  med=25.93ms max=308.12ms p(90)=37.39ms  p(95)=41.11ms  p(99.9)=60.49ms 
       { expected_response:true }...: avg=26.65ms min=1.61ms  med=25.93ms max=308.12ms p(90)=37.39ms  p(95)=41.11ms  p(99.9)=60.49ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 223246
     http_req_receiving.............: avg=77.29µs min=27.37µs med=61.02µs max=142.55ms p(90)=100.82µs p(95)=121.04µs p(99.9)=1.01ms  
     http_req_sending...............: avg=27.91µs min=4.77µs  med=12.7µs  max=192.99ms p(90)=20.22µs  p(95)=25.24µs  p(99.9)=912.96µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=26.54ms min=1.56ms  med=25.83ms max=307.31ms p(90)=37.29ms  p(95)=41.01ms  p(99.9)=60.32ms 
     http_reqs......................: 223246  1856.961964/s
     iteration_duration.............: avg=26.87ms min=4.48ms  med=26.14ms max=317.14ms p(90)=37.61ms  p(95)=41.33ms  p(99.9)=60.72ms 
     iterations.....................: 223146  1856.130163/s
     success_rate...................: 100.00% ✓ 223146      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 550635      ✗ 0     
     data_received..................: 16 GB   134 MB/s
     data_sent......................: 221 MB  1.8 MB/s
     http_req_blocked...............: avg=2.88µs  min=911ns   med=2.07µs  max=4.09ms   p(90)=3.51µs  p(95)=4.18µs   p(99.9)=30.96µs 
     http_req_connecting............: avg=500ns   min=0s      med=0s      max=4.05ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.47ms min=1.89ms  med=31.55ms max=270.77ms p(90)=47.52ms p(95)=52.49ms  p(99.9)=76.7ms  
       { expected_response:true }...: avg=32.47ms min=1.89ms  med=31.55ms max=270.77ms p(90)=47.52ms p(95)=52.49ms  p(99.9)=76.7ms  
     http_req_failed................: 0.00%   ✓ 0           ✗ 183645
     http_req_receiving.............: avg=66.46µs min=25.07µs med=55.8µs  max=104.57ms p(90)=89.79µs p(95)=104.11µs p(99.9)=653.16µs
     http_req_sending...............: avg=21.12µs min=4.48µs  med=9.67µs  max=176.75ms p(90)=15.52µs p(95)=19.13µs  p(99.9)=733.93µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.38ms min=1.8ms   med=31.46ms max=270.39ms p(90)=47.44ms p(95)=52.39ms  p(99.9)=76.34ms 
     http_reqs......................: 183645  1527.174498/s
     iteration_duration.............: avg=32.68ms min=3.55ms  med=31.74ms max=297.81ms p(90)=47.72ms p(95)=52.67ms  p(99.9)=77.2ms  
     iterations.....................: 183545  1526.342907/s
     success_rate...................: 100.00% ✓ 183545      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 365304      ✗ 0     
     data_received..................: 11 GB   89 MB/s
     data_sent......................: 146 MB  1.2 MB/s
     http_req_blocked...............: avg=4.82µs  min=912ns   med=2.16µs  max=9ms      p(90)=3.65µs  p(95)=4.23µs   p(99.9)=35.12µs 
     http_req_connecting............: avg=2.33µs  min=0s      med=0s      max=8.96ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=49.02ms min=2.21ms  med=42.1ms  max=294.33ms p(90)=74.6ms  p(95)=92.34ms  p(99.9)=139.21ms
       { expected_response:true }...: avg=49.02ms min=2.21ms  med=42.1ms  max=294.33ms p(90)=74.6ms  p(95)=92.34ms  p(99.9)=139.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 121868
     http_req_receiving.............: avg=73.66µs min=25.62µs med=58.35µs max=200.81ms p(90)=90.92µs p(95)=103.97µs p(99.9)=665.77µs
     http_req_sending...............: avg=20.76µs min=4.59µs  med=10.69µs max=149.99ms p(90)=17.13µs p(95)=19.34µs  p(99.9)=667.07µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.93ms min=2.13ms  med=42.02ms max=293.73ms p(90)=74.49ms p(95)=92.23ms  p(99.9)=138.58ms
     http_reqs......................: 121868  1012.868819/s
     iteration_duration.............: avg=49.26ms min=8.79ms  med=42.31ms max=312.65ms p(90)=74.81ms p(95)=92.59ms  p(99.9)=139.93ms
     iterations.....................: 121768  1012.037699/s
     success_rate...................: 100.00% ✓ 121768      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router (HotChocolate subgraphs) (v2.19.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 196959     ✗ 0    
     data_received..................: 5.8 GB  48 MB/s
     data_sent......................: 79 MB   655 kB/s
     http_req_blocked...............: avg=4.28µs  min=1.01µs  med=2.73µs  max=3.51ms   p(90)=4.16µs   p(95)=4.69µs   p(99.9)=48.64µs 
     http_req_connecting............: avg=1.32µs  min=0s      med=0s      max=3.48ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=91.02ms min=4.09ms  med=90.37ms max=324.34ms p(90)=112.39ms p(95)=119.04ms p(99.9)=149.7ms 
       { expected_response:true }...: avg=91.02ms min=4.09ms  med=90.37ms max=324.34ms p(90)=112.39ms p(95)=119.04ms p(99.9)=149.7ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 65753
     http_req_receiving.............: avg=76.66µs min=29.01µs med=69.89µs max=63.97ms  p(90)=101.36µs p(95)=113.59µs p(99.9)=555.32µs
     http_req_sending...............: avg=19.18µs min=5µs     med=13.2µs  max=87.78ms  p(90)=18.72µs  p(95)=20.56µs  p(99.9)=518µs   
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=90.93ms min=3.98ms  med=90.28ms max=323.87ms p(90)=112.3ms  p(95)=118.95ms p(99.9)=149.64ms
     http_reqs......................: 65753   545.497653/s
     iteration_duration.............: avg=91.4ms  min=19.07ms med=90.62ms max=333.96ms p(90)=112.63ms p(95)=119.29ms p(99.9)=150.8ms 
     iterations.....................: 65653   544.668037/s
     success_rate...................: 100.00% ✓ 65653      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.1243adc2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 196512     ✗ 0    
     data_received..................: 5.7 GB  48 MB/s
     data_sent......................: 79 MB   654 kB/s
     http_req_blocked...............: avg=4.31µs  min=1µs     med=2.65µs  max=4.11ms   p(90)=4.06µs   p(95)=4.55µs   p(99.9)=45.86µs 
     http_req_connecting............: avg=1.41µs  min=0s      med=0s      max=4.07ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=91.23ms min=4.29ms  med=90.54ms max=325.82ms p(90)=113.61ms p(95)=120.42ms p(99.9)=154.07ms
       { expected_response:true }...: avg=91.23ms min=4.29ms  med=90.54ms max=325.82ms p(90)=113.61ms p(95)=120.42ms p(99.9)=154.07ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 65604
     http_req_receiving.............: avg=71.24µs min=27.04µs med=65.81µs max=16.62ms  p(90)=96.62µs  p(95)=109.48µs p(99.9)=481.3µs 
     http_req_sending...............: avg=24.17µs min=4.91µs  med=12.98µs max=145.85ms p(90)=18.52µs  p(95)=20.39µs  p(99.9)=516.63µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=91.14ms min=4.19ms  med=90.44ms max=319.45ms p(90)=113.52ms p(95)=120.34ms p(99.9)=153.52ms
     http_reqs......................: 65604   544.21937/s
     iteration_duration.............: avg=91.61ms min=21.59ms med=90.78ms max=332.66ms p(90)=113.85ms p(95)=120.69ms p(99.9)=156.85ms
     iterations.....................: 65504   543.389817/s
     success_rate...................: 100.00% ✓ 65504      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 132867    ✗ 0    
     data_received..................: 3.9 GB  32 MB/s
     data_sent......................: 53 MB   441 kB/s
     http_req_blocked...............: avg=4.85µs   min=1.03µs  med=2.44µs   max=4.06ms   p(90)=3.93µs   p(95)=4.49µs   p(99.9)=708.39µs
     http_req_connecting............: avg=2.11µs   min=0s      med=0s       max=4.02ms   p(90)=0s       p(95)=0s       p(99.9)=686µs   
     http_req_duration..............: avg=135ms    min=5.27ms  med=130.37ms max=366.49ms p(90)=147.57ms p(95)=159.91ms p(99.9)=340.12ms
       { expected_response:true }...: avg=135ms    min=5.27ms  med=130.37ms max=366.49ms p(90)=147.57ms p(95)=159.91ms p(99.9)=340.12ms
     http_req_failed................: 0.00%   ✓ 0         ✗ 44389
     http_req_receiving.............: avg=75.63µs  min=30.38µs med=67.05µs  max=56.15ms  p(90)=100.22µs p(95)=112.77µs p(99.9)=663.57µs
     http_req_sending...............: avg=23.91µs  min=5.09µs  med=12.6µs   max=75.98ms  p(90)=18.13µs  p(95)=19.76µs  p(99.9)=512.47µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=134.9ms  min=5.13ms  med=130.27ms max=366.41ms p(90)=147.48ms p(95)=159.79ms p(99.9)=340.04ms
     http_reqs......................: 44389   367.47024/s
     iteration_duration.............: avg=135.52ms min=39.75ms med=130.63ms max=366.7ms  p(90)=147.8ms  p(95)=160.18ms p(99.9)=340.34ms
     iterations.....................: 44289   366.6424/s
     success_rate...................: 100.00% ✓ 44289     ✗ 0    
     vus............................: 50      min=50      max=50 
     vus_max........................: 50      min=50      max=50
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

     checks.........................: 100.00% ✓ 99429      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   330 kB/s
     http_req_blocked...............: avg=6.39µs   min=1.32µs  med=3.27µs   max=3.62ms   p(90)=4.54µs   p(95)=5.09µs   p(99.9)=1.42ms  
     http_req_connecting............: avg=2.8µs    min=0s      med=0s       max=3.59ms   p(90)=0s       p(95)=0s       p(99.9)=1.35ms  
     http_req_duration..............: avg=180.33ms min=7.4ms   med=178.96ms max=418.58ms p(90)=192.36ms p(95)=197.76ms p(99.9)=276.18ms
       { expected_response:true }...: avg=180.33ms min=7.4ms   med=178.96ms max=418.58ms p(90)=192.36ms p(95)=197.76ms p(99.9)=276.18ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33243
     http_req_receiving.............: avg=83.44µs  min=34.23µs med=78.21µs  max=27.62ms  p(90)=108.3µs  p(95)=119.07µs p(99.9)=545.92µs
     http_req_sending...............: avg=28.23µs  min=5.61µs  med=15.7µs   max=86.41ms  p(90)=20.09µs  p(95)=21.86µs  p(99.9)=488.32µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=180.22ms min=7.32ms  med=178.83ms max=418.04ms p(90)=192.26ms p(95)=197.66ms p(99.9)=276.06ms
     http_reqs......................: 33243   274.85052/s
     iteration_duration.............: avg=181.14ms min=31.72ms med=179.36ms max=425.35ms p(90)=192.63ms p(95)=198.05ms p(99.9)=277.85ms
     iterations.....................: 33143   274.023728/s
     success_rate...................: 100.00% ✓ 33143      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

