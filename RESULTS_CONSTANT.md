## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-fed-aot-11 | 16.8.2 | 6,052 | 6,077 | 6,034 | 0.3% | 80 MB | 13.5 KB |  |
| fusion-aot-11 | 16.8.2 | 6,051 | 6,075 | 6,026 | 0.3% | 85 MB | 14.3 KB |  |
| fusion-net-11 | 16.8.2 | 6,025 | 6,034 | 5,973 | 0.4% | 346 MB | 58.9 KB |  |
| nitro-router-fed | 16.8.2 | 5,996 | 6,013 | 5,970 | 0.3% | 110 MB | 18.8 KB |  |
| nitro-router | 16.8.2 | 5,985 | 5,989 | 5,943 | 0.3% | 106 MB | 18.2 KB |  |
| fusion-fed-net-11 | 16.8.2 | 5,968 | 6,054 | 5,964 | 0.7% | 344 MB | 58.9 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,581 | 5,636 | 5,574 | 0.5% | 2,305 MB | 422.9 KB |  |
| hive-router | v0.3.27 | 5,419 | 5,445 | 5,408 | 0.3% | 84 MB | 16.0 KB |  |
| hive-router-nightly | v0.6.1-nightly.9a66ed4a | 5,285 | 5,306 | 5,278 | 0.2% | 84 MB | 16.2 KB |  |
| grafbase | 0.53.5 | 1,990 | 1,999 | 1,970 | 0.6% | 100 MB | 51.6 KB |  |
| caliban | 3.2.1 | 1,658 | 1,660 | 1,657 | 0.1% | 5,979 MB | 3,692.4 KB |  |
| cosmo | 0.382.0 | 1,519 | 1,529 | 1,513 | 0.4% | 175 MB | 118.2 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 1,017 | 1,018 | 1,016 | 0.1% | 2,262 MB | 2,277.1 KB |  |
| apollo-router | v2.19.2 | 531 | 534 | 529 | 0.4% | 182 MB | 351.8 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.854a45ad | 500 | 522 | 499 | 2.0% | 186 MB | 380.7 KB |  |
| hive-gateway | 3.1.0 | 367 | 372 | 362 | 1.2% | 3,115 MB | 8,692.5 KB |  |
| apollo-gateway | 2.14.5 | 277 | 279 | 276 | 0.4% | 2,075 MB | 7,670.1 KB |  |


### Details

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2180175     ✗ 0     
     data_received..................: 64 GB   530 MB/s
     data_sent......................: 874 MB  7.3 MB/s
     http_req_blocked...............: avg=2.53µs   min=772ns    med=1.89µs  max=14.67ms  p(90)=2.89µs  p(95)=3.46µs   p(99.9)=29.83µs
     http_req_connecting............: avg=168ns    min=0s       med=0s      max=4.27ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.04ms   min=629.25µs med=7.09ms  max=267.61ms p(90)=13.57ms p(95)=16.78ms  p(99.9)=29.62ms
       { expected_response:true }...: avg=8.04ms   min=629.25µs med=7.09ms  max=267.61ms p(90)=13.57ms p(95)=16.78ms  p(99.9)=29.62ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 726825
     http_req_receiving.............: avg=102.42µs min=24.54µs  med=46.81µs max=63.45ms  p(90)=83.56µs p(95)=176.55µs p(99.9)=7.79ms 
     http_req_sending...............: avg=45.24µs  min=4.3µs    med=8.12µs  max=173.44ms p(90)=12.87µs p(95)=91.53µs  p(99.9)=5.86ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.9ms    min=586.59µs med=6.98ms  max=267.5ms  p(90)=13.3ms  p(95)=16.45ms  p(99.9)=28.87ms
     http_reqs......................: 726825  6052.515788/s
     iteration_duration.............: avg=8.24ms   min=893.14µs med=7.27ms  max=291.98ms p(90)=13.78ms p(95)=17.01ms  p(99.9)=29.96ms
     iterations.....................: 726725  6051.683055/s
     success_rate...................: 100.00% ✓ 726725      ✗ 0     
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

     checks.........................: 100.00% ✓ 2179713     ✗ 0     
     data_received..................: 64 GB   530 MB/s
     data_sent......................: 874 MB  7.3 MB/s
     http_req_blocked...............: avg=2.82µs  min=791ns    med=1.89µs  max=186.65ms p(90)=2.83µs  p(95)=3.36µs   p(99.9)=25.72µs
     http_req_connecting............: avg=547ns   min=0s       med=0s      max=180.94ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.05ms  min=613.29µs med=7.11ms  max=257.74ms p(90)=13.6ms  p(95)=16.78ms  p(99.9)=29.63ms
       { expected_response:true }...: avg=8.05ms  min=613.29µs med=7.11ms  max=257.74ms p(90)=13.6ms  p(95)=16.78ms  p(99.9)=29.63ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 726671
     http_req_receiving.............: avg=101.2µs min=24.39µs  med=45.73µs max=94.72ms  p(90)=80.9µs  p(95)=176.35µs p(99.9)=7.81ms 
     http_req_sending...............: avg=44.43µs min=4.23µs   med=8µs     max=126.02ms p(90)=12.65µs p(95)=88.82µs  p(99.9)=5.85ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.9ms   min=563.14µs med=7ms     max=252.04ms p(90)=13.34ms p(95)=16.46ms  p(99.9)=28.97ms
     http_reqs......................: 726671  6051.350561/s
     iteration_duration.............: avg=8.24ms  min=896.46µs med=7.3ms   max=286.15ms p(90)=13.81ms p(95)=17.01ms  p(99.9)=29.92ms
     iterations.....................: 726571  6050.517811/s
     success_rate...................: 100.00% ✓ 726571      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2170596     ✗ 0     
     data_received..................: 63 GB   527 MB/s
     data_sent......................: 870 MB  7.2 MB/s
     http_req_blocked...............: avg=2.85µs   min=911ns    med=2.25µs  max=9.33ms   p(90)=3.29µs  p(95)=3.87µs   p(99.9)=30.82µs
     http_req_connecting............: avg=136ns    min=0s       med=0s      max=3.83ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.08ms   min=618.4µs  med=7.13ms  max=277.1ms  p(90)=13.92ms p(95)=16.87ms  p(99.9)=29.76ms
       { expected_response:true }...: avg=8.08ms   min=618.4µs  med=7.13ms  max=277.1ms  p(90)=13.92ms p(95)=16.87ms  p(99.9)=29.76ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 723632
     http_req_receiving.............: avg=111.64µs min=26.31µs  med=47.22µs max=121.31ms p(90)=85.46µs p(95)=187.24µs p(99.9)=8.78ms 
     http_req_sending...............: avg=47.81µs  min=4.28µs   med=8.14µs  max=79.2ms   p(90)=12.96µs p(95)=92.28µs  p(99.9)=6.62ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.92ms   min=563.97µs med=7.01ms  max=276.79ms p(90)=13.63ms p(95)=16.51ms  p(99.9)=28.98ms
     http_reqs......................: 723632  6025.881107/s
     iteration_duration.............: avg=8.28ms   min=851.21µs med=7.32ms  max=288.47ms p(90)=14.13ms p(95)=17.1ms   p(99.9)=30.22ms
     iterations.....................: 723532  6025.04838/s
     success_rate...................: 100.00% ✓ 723532      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2160159     ✗ 0     
     data_received..................: 63 GB   525 MB/s
     data_sent......................: 866 MB  7.2 MB/s
     http_req_blocked...............: avg=2.34µs  min=761ns    med=1.85µs  max=7.07ms   p(90)=2.82µs  p(95)=3.37µs   p(99.9)=25.67µs
     http_req_connecting............: avg=126ns   min=0s       med=0s      max=3.57ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.13ms  min=650.79µs med=7.18ms  max=271.24ms p(90)=13.62ms p(95)=16.93ms  p(99.9)=29.89ms
       { expected_response:true }...: avg=8.13ms  min=650.79µs med=7.18ms  max=271.24ms p(90)=13.62ms p(95)=16.93ms  p(99.9)=29.89ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 720153
     http_req_receiving.............: avg=99.45µs min=24.69µs  med=46.62µs max=179.12ms p(90)=82.03µs p(95)=178.08µs p(99.9)=7.17ms 
     http_req_sending...............: avg=42.52µs min=4.2µs    med=8µs     max=101.39ms p(90)=12.67µs p(95)=89.37µs  p(99.9)=5.37ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.98ms  min=589.18µs med=7.07ms  max=270.74ms p(90)=13.36ms p(95)=16.63ms  p(99.9)=29.37ms
     http_reqs......................: 720153  5996.579474/s
     iteration_duration.............: avg=8.32ms  min=921.93µs med=7.36ms  max=279.45ms p(90)=13.82ms p(95)=17.15ms  p(99.9)=30.21ms
     iterations.....................: 720053  5995.746792/s
     success_rate...................: 100.00% ✓ 720053      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2156148     ✗ 0     
     data_received..................: 63 GB   524 MB/s
     data_sent......................: 864 MB  7.2 MB/s
     http_req_blocked...............: avg=2.38µs  min=771ns    med=1.84µs max=8.87ms   p(90)=2.8µs   p(95)=3.32µs  p(99.9)=25.43µs
     http_req_connecting............: avg=138ns   min=0s       med=0s     max=4.13ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=8.14ms  min=649.53µs med=7.22ms max=269.29ms p(90)=13.63ms p(95)=16.84ms p(99.9)=29.55ms
       { expected_response:true }...: avg=8.14ms  min=649.53µs med=7.22ms max=269.29ms p(90)=13.63ms p(95)=16.84ms p(99.9)=29.55ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 718816
     http_req_receiving.............: avg=92.68µs min=23.94µs  med=45.3µs max=58.1ms   p(90)=79.5µs  p(95)=173.6µs p(99.9)=6.46ms 
     http_req_sending...............: avg=41.97µs min=4.27µs   med=7.89µs max=145.37ms p(90)=12.55µs p(95)=89.57µs p(99.9)=5.13ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=8.01ms  min=583.23µs med=7.11ms max=269.12ms p(90)=13.39ms p(95)=16.55ms p(99.9)=29.15ms
     http_reqs......................: 718816  5985.440474/s
     iteration_duration.............: avg=8.33ms  min=924.4µs  med=7.4ms  max=287.17ms p(90)=13.83ms p(95)=17.05ms p(99.9)=29.86ms
     iterations.....................: 718716  5984.607794/s
     success_rate...................: 100.00% ✓ 718716      ✗ 0     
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

     checks.........................: 100.00% ✓ 2149887     ✗ 0     
     data_received..................: 63 GB   522 MB/s
     data_sent......................: 862 MB  7.2 MB/s
     http_req_blocked...............: avg=2.87µs   min=982ns    med=2.28µs  max=9.39ms   p(90)=3.31µs  p(95)=3.88µs  p(99.9)=29.81µs
     http_req_connecting............: avg=124ns    min=0s       med=0s      max=3.2ms    p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=8.15ms   min=622.04µs med=7.22ms  max=270.8ms  p(90)=14.03ms p(95)=16.94ms p(99.9)=29.61ms
       { expected_response:true }...: avg=8.15ms   min=622.04µs med=7.22ms  max=270.8ms  p(90)=14.03ms p(95)=16.94ms p(99.9)=29.61ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 716729
     http_req_receiving.............: avg=113.12µs min=26.36µs  med=47.55µs max=111.67ms p(90)=85.52µs p(95)=187.2µs p(99.9)=8.96ms 
     http_req_sending...............: avg=48.04µs  min=4.52µs   med=8.33µs  max=80.3ms   p(90)=13.09µs p(95)=92.18µs p(99.9)=6.46ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=7.99ms   min=559.66µs med=7.1ms   max=270.2ms  p(90)=13.75ms p(95)=16.6ms  p(99.9)=28.88ms
     http_reqs......................: 716729  5968.139008/s
     iteration_duration.............: avg=8.36ms   min=853.83µs med=7.41ms  max=302.44ms p(90)=14.25ms p(95)=17.17ms p(99.9)=29.97ms
     iterations.....................: 716629  5967.306316/s
     success_rate...................: 100.00% ✓ 716629      ✗ 0     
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

     checks.........................: 100.00% ✓ 2010600     ✗ 0     
     data_received..................: 59 GB   488 MB/s
     data_sent......................: 806 MB  6.7 MB/s
     http_req_blocked...............: avg=2.63µs   min=802ns    med=2.06µs  max=9.53ms   p(90)=3.26µs  p(95)=3.91µs   p(99.9)=30.5µs 
     http_req_connecting............: avg=147ns    min=0s       med=0s      max=3.74ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.74ms   min=677.86µs med=7.65ms  max=274.76ms p(90)=14.5ms  p(95)=18.08ms  p(99.9)=30.98ms
       { expected_response:true }...: avg=8.74ms   min=677.86µs med=7.65ms  max=274.76ms p(90)=14.5ms  p(95)=18.08ms  p(99.9)=30.98ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 670300
     http_req_receiving.............: avg=106.85µs min=24.01µs  med=46.22µs max=101.87ms p(90)=87.65µs p(95)=198.08µs p(99.9)=7.74ms 
     http_req_sending...............: avg=44.38µs  min=4.41µs   med=8.54µs  max=185.48ms p(90)=14.16µs p(95)=101.45µs p(99.9)=5.37ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.59ms   min=611.99µs med=7.53ms  max=274.48ms p(90)=14.22ms p(95)=17.76ms  p(99.9)=30.46ms
     http_reqs......................: 670300  5581.521674/s
     iteration_duration.............: avg=8.94ms   min=1.03ms   med=7.84ms  max=308.99ms p(90)=14.72ms p(95)=18.3ms   p(99.9)=31.3ms 
     iterations.....................: 670200  5580.688984/s
     success_rate...................: 100.00% ✓ 670200      ✗ 0     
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

     checks.........................: 100.00% ✓ 1952307     ✗ 0     
     data_received..................: 57 GB   474 MB/s
     data_sent......................: 782 MB  6.5 MB/s
     http_req_blocked...............: avg=2.68µs  min=771ns    med=1.93µs  max=6.31ms   p(90)=3.12µs  p(95)=3.77µs   p(99.9)=27.89µs
     http_req_connecting............: avg=293ns   min=0s       med=0s      max=6.29ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.01ms  min=732.97µs med=8.14ms  max=284.31ms p(90)=13.8ms  p(95)=17.27ms  p(99.9)=28.43ms
       { expected_response:true }...: avg=9.01ms  min=732.97µs med=8.14ms  max=284.31ms p(90)=13.8ms  p(95)=17.27ms  p(99.9)=28.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 650869
     http_req_receiving.............: avg=93.66µs min=23.57µs  med=46.08µs max=239.42ms p(90)=87.86µs p(95)=187.86µs p(99.9)=6.32ms 
     http_req_sending...............: avg=42.73µs min=4.34µs   med=8.05µs  max=196.8ms  p(90)=13.89µs p(95)=100.87µs p(99.9)=4.88ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.87ms  min=686.83µs med=8.05ms  max=255.25ms p(90)=13.52ms p(95)=16.97ms  p(99.9)=27.94ms
     http_reqs......................: 650869  5419.500376/s
     iteration_duration.............: avg=9.21ms  min=1.17ms   med=8.33ms  max=318.52ms p(90)=14.02ms p(95)=17.5ms   p(99.9)=28.72ms
     iterations.....................: 650769  5418.66772/s
     success_rate...................: 100.00% ✓ 650769      ✗ 0     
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

     checks.........................: 100.00% ✓ 1904085     ✗ 0     
     data_received..................: 56 GB   462 MB/s
     data_sent......................: 763 MB  6.4 MB/s
     http_req_blocked...............: avg=3.1µs    min=981ns    med=2.49µs  max=8.98ms   p(90)=3.77µs  p(95)=4.45µs   p(99.9)=33.57µs
     http_req_connecting............: avg=142ns    min=0s       med=0s      max=3.56ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.24ms   min=767.92µs med=8.31ms  max=261.77ms p(90)=14.31ms p(95)=17.99ms  p(99.9)=29.7ms 
       { expected_response:true }...: avg=9.24ms   min=767.92µs med=8.31ms  max=261.77ms p(90)=14.31ms p(95)=17.99ms  p(99.9)=29.7ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 634795
     http_req_receiving.............: avg=100.38µs min=24.84µs  med=48.96µs max=163.6ms  p(90)=92.51µs p(95)=201µs    p(99.9)=6.83ms 
     http_req_sending...............: avg=45.63µs  min=4.52µs   med=9.12µs  max=84.07ms  p(90)=15.39µs p(95)=107.62µs p(99.9)=5.29ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.09ms   min=675.19µs med=8.21ms  max=261.1ms  p(90)=14.02ms p(95)=17.68ms  p(99.9)=29.17ms
     http_reqs......................: 634795  5285.299733/s
     iteration_duration.............: avg=9.44ms   min=1.18ms   med=8.5ms   max=287.24ms p(90)=14.54ms p(95)=18.23ms  p(99.9)=30.02ms
     iterations.....................: 634695  5284.467134/s
     success_rate...................: 100.00% ✓ 634695      ✗ 0     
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

     checks.........................: 100.00% ✓ 717513      ✗ 0     
     data_received..................: 21 GB   174 MB/s
     data_sent......................: 288 MB  2.4 MB/s
     http_req_blocked...............: avg=3.25µs  min=921ns   med=2.39µs  max=3.95ms   p(90)=4.33µs   p(95)=5.36µs   p(99.9)=37.42µs
     http_req_connecting............: avg=402ns   min=0s      med=0s      max=3.91ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=24.85ms min=1.62ms  med=24.62ms max=316.13ms p(90)=29.71ms  p(95)=31.35ms  p(99.9)=40.35ms
       { expected_response:true }...: avg=24.85ms min=1.62ms  med=24.62ms max=316.13ms p(90)=29.71ms  p(95)=31.35ms  p(99.9)=40.35ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 239271
     http_req_receiving.............: avg=80.93µs min=28.32µs med=60.38µs max=272.31ms p(90)=109.89µs p(95)=146.17µs p(99.9)=1.13ms 
     http_req_sending...............: avg=29.47µs min=4.91µs  med=10.65µs max=123.42ms p(90)=20.91µs  p(95)=45.28µs  p(99.9)=1.07ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=24.74ms min=1.53ms  med=24.51ms max=298.25ms p(90)=29.6ms   p(95)=31.23ms  p(99.9)=40.15ms
     http_reqs......................: 239271  1990.170909/s
     iteration_duration.............: avg=25.07ms min=9.14ms  med=24.82ms max=337.71ms p(90)=29.92ms  p(95)=31.56ms  p(99.9)=40.58ms
     iterations.....................: 239171  1989.339145/s
     success_rate...................: 100.00% ✓ 239171      ✗ 0     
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

     checks.........................: 100.00% ✓ 598011      ✗ 0     
     data_received..................: 17 GB   145 MB/s
     data_sent......................: 240 MB  2.0 MB/s
     http_req_blocked...............: avg=3.8µs   min=912ns   med=2.14µs  max=8.14ms   p(90)=3.45µs  p(95)=4.05µs  p(99.9)=23.09µs 
     http_req_connecting............: avg=1.35µs  min=0s      med=0s      max=8.04ms   p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=29.88ms min=1.81ms  med=29.01ms max=278.58ms p(90)=42.52ms p(95)=46.88ms p(99.9)=70.68ms 
       { expected_response:true }...: avg=29.88ms min=1.81ms  med=29.01ms max=278.58ms p(90)=42.52ms p(95)=46.88ms p(99.9)=70.68ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 199437
     http_req_receiving.............: avg=90.91µs min=27.24µs med=55.29µs max=243.38ms p(90)=85.67µs p(95)=99.84µs p(99.9)=909.36µs
     http_req_sending...............: avg=20.4µs  min=4.72µs  med=10.16µs max=112.25ms p(90)=15.12µs p(95)=18.5µs  p(99.9)=750.71µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=29.77ms min=1.75ms  med=28.92ms max=121.41ms p(90)=42.41ms p(95)=46.77ms p(99.9)=68.97ms 
     http_reqs......................: 199437  1658.680391/s
     iteration_duration.............: avg=30.09ms min=4.43ms  med=29.2ms  max=307.82ms p(90)=42.71ms p(95)=47.08ms p(99.9)=71.11ms 
     iterations.....................: 199337  1657.84871/s
     success_rate...................: 100.00% ✓ 199337      ✗ 0     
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

     checks.........................: 100.00% ✓ 547878      ✗ 0     
     data_received..................: 16 GB   133 MB/s
     data_sent......................: 220 MB  1.8 MB/s
     http_req_blocked...............: avg=3.4µs   min=1.06µs  med=2.68µs  max=3.23ms   p(90)=4.24µs  p(95)=4.95µs   p(99.9)=34.95µs 
     http_req_connecting............: avg=395ns   min=0s      med=0s      max=2.79ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.62ms min=1.89ms  med=31.7ms  max=287.86ms p(90)=47.69ms p(95)=52.79ms  p(99.9)=77.98ms 
       { expected_response:true }...: avg=32.62ms min=1.89ms  med=31.7ms  max=287.86ms p(90)=47.69ms p(95)=52.79ms  p(99.9)=77.98ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 182726
     http_req_receiving.............: avg=71.45µs min=26.71µs med=59.79µs max=99.29ms  p(90)=95.43µs p(95)=111.19µs p(99.9)=695.23µs
     http_req_sending...............: avg=24.45µs min=4.73µs  med=10.8µs  max=158.52ms p(90)=16.57µs p(95)=20.4µs   p(99.9)=809.09µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.53ms min=1.79ms  med=31.61ms max=287.75ms p(90)=47.59ms p(95)=52.7ms   p(99.9)=77.77ms 
     http_reqs......................: 182726  1519.63881/s
     iteration_duration.............: avg=32.84ms min=3.35ms  med=31.9ms  max=302.88ms p(90)=47.88ms p(95)=52.98ms  p(99.9)=78.4ms  
     iterations.....................: 182626  1518.807161/s
     success_rate...................: 100.00% ✓ 182626      ✗ 0     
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

     checks.........................: 100.00% ✓ 366801      ✗ 0     
     data_received..................: 11 GB   89 MB/s
     data_sent......................: 147 MB  1.2 MB/s
     http_req_blocked...............: avg=4.37µs  min=962ns   med=2.24µs  max=7.23ms   p(90)=3.77µs  p(95)=4.37µs   p(99.9)=35.54µs 
     http_req_connecting............: avg=1.72µs  min=0s      med=0s      max=7.2ms    p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=48.82ms min=2.23ms  med=41.81ms max=295.1ms  p(90)=74.74ms p(95)=93.54ms  p(99.9)=139.08ms
       { expected_response:true }...: avg=48.82ms min=2.23ms  med=41.81ms max=295.1ms  p(90)=74.74ms p(95)=93.54ms  p(99.9)=139.08ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 122367
     http_req_receiving.............: avg=70.63µs min=27.74µs med=58.45µs max=171.54ms p(90)=91.67µs p(95)=105.46µs p(99.9)=677.78µs
     http_req_sending...............: avg=22.9µs  min=4.45µs  med=10.98µs max=123.31ms p(90)=17.47µs p(95)=19.77µs  p(99.9)=703.69µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.73ms min=2.13ms  med=41.73ms max=292.92ms p(90)=74.64ms p(95)=93.43ms  p(99.9)=138.62ms
     http_reqs......................: 122367  1017.035054/s
     iteration_duration.............: avg=49.07ms min=13.16ms med=42.01ms max=307.44ms p(90)=74.96ms p(95)=93.77ms  p(99.9)=140.3ms 
     iterations.....................: 122267  1016.203919/s
     success_rate...................: 100.00% ✓ 122267      ✗ 0     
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

     checks.........................: 100.00% ✓ 191964     ✗ 0    
     data_received..................: 5.6 GB  47 MB/s
     data_sent......................: 77 MB   639 kB/s
     http_req_blocked...............: avg=4.89µs  min=1.16µs  med=3.15µs  max=3.66ms   p(90)=4.54µs   p(95)=5.11µs   p(99.9)=50.17µs 
     http_req_connecting............: avg=1.5µs   min=0s      med=0s      max=3.62ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=93.39ms min=4ms     med=92.78ms max=309.94ms p(90)=115.39ms p(95)=122.21ms p(99.9)=157.42ms
       { expected_response:true }...: avg=93.39ms min=4ms     med=92.78ms max=309.94ms p(90)=115.39ms p(95)=122.21ms p(99.9)=157.42ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 64088
     http_req_receiving.............: avg=80.35µs min=28.12µs med=70.45µs max=124.86ms p(90)=102.86µs p(95)=115.99µs p(99.9)=489.24µs
     http_req_sending...............: avg=29.15µs min=5.05µs  med=14.43µs max=170.6ms  p(90)=19.66µs  p(95)=21.53µs  p(99.9)=545.79µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=93.28ms min=3.89ms  med=92.69ms max=309.48ms p(90)=115.28ms p(95)=122.1ms  p(99.9)=155.6ms 
     http_reqs......................: 64088   531.663903/s
     iteration_duration.............: avg=93.78ms min=17.51ms med=93.05ms max=327.34ms p(90)=115.63ms p(95)=122.46ms p(99.9)=160.66ms
     iterations.....................: 63988   530.834318/s
     success_rate...................: 100.00% ✓ 63988      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.854a45ad)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 180846     ✗ 0    
     data_received..................: 5.3 GB  44 MB/s
     data_sent......................: 73 MB   601 kB/s
     http_req_blocked...............: avg=8.12µs  min=1.16µs  med=2.94µs  max=9.7ms    p(90)=4.27µs   p(95)=4.81µs   p(99.9)=47.43µs 
     http_req_connecting............: avg=4.88µs  min=0s      med=0s      max=9.64ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=99.16ms min=4.33ms  med=98.45ms max=317.11ms p(90)=123.65ms p(95)=131.31ms p(99.9)=169.11ms
       { expected_response:true }...: avg=99.16ms min=4.33ms  med=98.45ms max=317.11ms p(90)=123.65ms p(95)=131.31ms p(99.9)=169.11ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 60382
     http_req_receiving.............: avg=74.34µs min=28.45µs med=66.94µs max=49.65ms  p(90)=97.23µs  p(95)=108.89µs p(99.9)=510.05µs
     http_req_sending...............: avg=22.34µs min=5.29µs  med=13.18µs max=143.38ms p(90)=18.4µs   p(95)=20.2µs   p(99.9)=600.96µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=99.06ms min=4.21ms  med=98.35ms max=316.39ms p(90)=123.56ms p(95)=131.22ms p(99.9)=168.84ms
     http_reqs......................: 60382   500.789907/s
     iteration_duration.............: avg=99.55ms min=25.09ms med=98.69ms max=328.91ms p(90)=123.91ms p(95)=131.54ms p(99.9)=170.34ms
     iterations.....................: 60282   499.960537/s
     success_rate...................: 100.00% ✓ 60282      ✗ 0    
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

     checks.........................: 100.00% ✓ 132714     ✗ 0    
     data_received..................: 3.9 GB  32 MB/s
     data_sent......................: 53 MB   441 kB/s
     http_req_blocked...............: avg=9.77µs   min=1.02µs  med=2.79µs   max=9.95ms   p(90)=4.18µs   p(95)=4.73µs   p(99.9)=3.03ms  
     http_req_connecting............: avg=6.59µs   min=0s      med=0s       max=9.81ms   p(90)=0s       p(95)=0s       p(99.9)=2.66ms  
     http_req_duration..............: avg=135.17ms min=5.33ms  med=125.67ms max=405.04ms p(90)=166.87ms p(95)=187.68ms p(99.9)=338.73ms
       { expected_response:true }...: avg=135.17ms min=5.33ms  med=125.67ms max=405.04ms p(90)=166.87ms p(95)=187.68ms p(99.9)=338.73ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 44338
     http_req_receiving.............: avg=83.27µs  min=29.99µs med=77.27µs  max=11.42ms  p(90)=110.6µs  p(95)=123.54µs p(99.9)=654.61µs
     http_req_sending...............: avg=23.06µs  min=4.98µs  med=14.19µs  max=87.97ms  p(90)=19.19µs  p(95)=20.89µs  p(99.9)=685.41µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=135.07ms min=5.24ms  med=125.57ms max=404.94ms p(90)=166.75ms p(95)=187.57ms p(99.9)=338.62ms
     http_reqs......................: 44338   367.002338/s
     iteration_duration.............: avg=135.71ms min=39.02ms med=125.92ms max=405.26ms p(90)=167.16ms p(95)=188.07ms p(99.9)=340.66ms
     iterations.....................: 44238   366.174601/s
     success_rate...................: 100.00% ✓ 44238      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 100290     ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   333 kB/s
     http_req_blocked...............: avg=10.79µs  min=1.14µs  med=2.86µs   max=9.02ms   p(90)=4.13µs   p(95)=4.65µs   p(99.9)=4.47ms  
     http_req_connecting............: avg=7.58µs   min=0s      med=0s       max=7.92ms   p(90)=0s       p(95)=0s       p(99.9)=4.33ms  
     http_req_duration..............: avg=178.76ms min=7.46ms  med=178.91ms max=373.87ms p(90)=189.56ms p(95)=193.18ms p(99.9)=260.66ms
       { expected_response:true }...: avg=178.76ms min=7.46ms  med=178.91ms max=373.87ms p(90)=189.56ms p(95)=193.18ms p(99.9)=260.66ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33530
     http_req_receiving.............: avg=88.65µs  min=30.1µs  med=80.4µs   max=142.65ms p(90)=109.91µs p(95)=120.5µs  p(99.9)=496.99µs
     http_req_sending...............: avg=24.08µs  min=5.04µs  med=15.3µs   max=90.43ms  p(90)=19.46µs  p(95)=21.15µs  p(99.9)=1.08ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=178.65ms min=7.35ms  med=178.8ms  max=371.89ms p(90)=189.46ms p(95)=193.07ms p(99.9)=260.43ms
     http_reqs......................: 33530   277.262944/s
     iteration_duration.............: avg=179.56ms min=18.21ms med=179.17ms max=387.78ms p(90)=189.82ms p(95)=193.45ms p(99.9)=263.84ms
     iterations.....................: 33430   276.436034/s
     success_rate...................: 100.00% ✓ 33430      ✗ 0    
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

