## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.0 | 6,186 | 6,223 | 6,146 | 0.4% | 345 MB | 57.1 KB |  |
| nitro-router | 16.8.0-rc.1 | 6,092 | 6,114 | 6,089 | 0.2% | 116 MB | 19.6 KB |  |
| fusion-fed-net-11 | 16.8.0 | 6,052 | 6,071 | 5,963 | 0.8% | 343 MB | 58.1 KB |  |
| fusion-fed-aot-11 | 16.8.0 | 6,051 | 6,079 | 5,937 | 1.2% | 83 MB | 14.0 KB |  |
| fusion-aot-11 | 16.8.0 | 5,994 | 6,018 | 5,925 | 0.7% | 86 MB | 14.8 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 5,975 | 5,990 | 5,917 | 0.5% | 118 MB | 20.3 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,452 | 5,478 | 5,436 | 0.3% | 2,305 MB | 432.9 KB |  |
| hive-router-nightly | v0.3.26-nightly.839faefe | 5,330 | 5,364 | 5,289 | 0.5% | 87 MB | 16.8 KB |  |
| hive-router | v0.3.21 | 5,285 | 5,305 | 5,259 | 0.4% | 92 MB | 17.8 KB |  |
| grafbase | 0.53.5 | 1,981 | 1,997 | 1,974 | 0.5% | 100 MB | 51.9 KB |  |
| caliban | 3.2.1 | 1,701 | 1,702 | 1,697 | 0.2% | 5,293 MB | 3,186.1 KB |  |
| cosmo | 0.378.1 | 1,480 | 1,483 | 1,474 | 0.2% | 167 MB | 115.6 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 622 | 623 | 619 | 0.2% | 2,616 MB | 4,306.0 KB |  |
| apollo-router | v2.19.1 | 566 | 567 | 566 | 0.1% | 175 MB | 317.3 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.5b0c76b9 | 517 | 518 | 517 | 0.1% | 189 MB | 374.9 KB |  |
| hive-gateway | 2.15.10 | 304 | 306 | 303 | 0.4% | 3,380 MB | 11,383.8 KB |  |
| apollo-gateway | 2.14.4 | 278 | 279 | 277 | 0.3% | 2,152 MB | 7,927.1 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2228214     ✗ 0     
     data_received..................: 65 GB   541 MB/s
     data_sent......................: 893 MB  7.4 MB/s
     http_req_blocked...............: avg=2.4µs    min=752ns    med=1.83µs  max=8.53ms   p(90)=2.79µs  p(95)=3.35µs   p(99.9)=26.52µs
     http_req_connecting............: avg=118ns    min=0s       med=0s      max=3.84ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=7.87ms   min=598.89µs med=6.95ms  max=263.12ms p(90)=13.43ms p(95)=16.42ms  p(99.9)=28.57ms
       { expected_response:true }...: avg=7.87ms   min=598.89µs med=6.95ms  max=263.12ms p(90)=13.43ms p(95)=16.42ms  p(99.9)=28.57ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 742838
     http_req_receiving.............: avg=104.65µs min=23.72µs  med=46.12µs max=210.67ms p(90)=82.68µs p(95)=175.12µs p(99.9)=8.2ms  
     http_req_sending...............: avg=44.43µs  min=4.05µs   med=7.75µs  max=77.94ms  p(90)=12.37µs p(95)=88.36µs  p(99.9)=5.88ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.72ms   min=542.3µs  med=6.84ms  max=262.95ms p(90)=13.16ms p(95)=16.09ms  p(99.9)=27.9ms 
     http_reqs......................: 742838  6186.015051/s
     iteration_duration.............: avg=8.06ms   min=845.24µs med=7.14ms  max=274.14ms p(90)=13.64ms p(95)=16.65ms  p(99.9)=28.97ms
     iterations.....................: 742738  6185.182297/s
     success_rate...................: 100.00% ✓ 742738      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2194623     ✗ 0     
     data_received..................: 64 GB   533 MB/s
     data_sent......................: 880 MB  7.3 MB/s
     http_req_blocked...............: avg=2.34µs  min=771ns    med=1.81µs  max=6.71ms   p(90)=2.77µs  p(95)=3.32µs   p(99.9)=26.73µs
     http_req_connecting............: avg=125ns   min=0s       med=0s      max=4.06ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8ms     min=629.13µs med=7.06ms  max=289.66ms p(90)=13.45ms p(95)=16.68ms  p(99.9)=29.5ms 
       { expected_response:true }...: avg=8ms     min=629.13µs med=7.06ms  max=289.66ms p(90)=13.45ms p(95)=16.68ms  p(99.9)=29.5ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 731641
     http_req_receiving.............: avg=96.18µs min=23.03µs  med=45.14µs max=152.15ms p(90)=80.87µs p(95)=171.92µs p(99.9)=7.07ms 
     http_req_sending...............: avg=42.37µs min=4.09µs   med=7.78µs  max=93.48ms  p(90)=12.58µs p(95)=88.69µs  p(99.9)=5.33ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.86ms  min=583.68µs med=6.95ms  max=289.55ms p(90)=13.19ms p(95)=16.38ms  p(99.9)=28.91ms
     http_reqs......................: 731641  6092.618752/s
     iteration_duration.............: avg=8.19ms  min=899.73µs med=7.24ms  max=299.12ms p(90)=13.65ms p(95)=16.89ms  p(99.9)=29.78ms
     iterations.....................: 731541  6091.786019/s
     success_rate...................: 100.00% ✓ 731541      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2180253     ✗ 0     
     data_received..................: 64 GB   530 MB/s
     data_sent......................: 874 MB  7.3 MB/s
     http_req_blocked...............: avg=2.52µs   min=782ns    med=1.93µs  max=8.75ms   p(90)=2.86µs  p(95)=3.42µs   p(99.9)=25.86µs
     http_req_connecting............: avg=189ns    min=0s       med=0s      max=8.7ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.05ms   min=602.14µs med=7.13ms  max=255.77ms p(90)=13.64ms p(95)=16.66ms  p(99.9)=28.97ms
       { expected_response:true }...: avg=8.05ms   min=602.14µs med=7.13ms  max=255.77ms p(90)=13.64ms p(95)=16.66ms  p(99.9)=28.97ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 726851
     http_req_receiving.............: avg=110.28µs min=23.32µs  med=47.74µs max=187.04ms p(90)=83.71µs p(95)=181.27µs p(99.9)=8.81ms 
     http_req_sending...............: avg=45.98µs  min=4.01µs   med=8.06µs  max=104.27ms p(90)=12.71µs p(95)=88.02µs  p(99.9)=6.13ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.89ms   min=563.06µs med=7.02ms  max=252.48ms p(90)=13.35ms p(95)=16.31ms  p(99.9)=28.35ms
     http_reqs......................: 726851  6052.788886/s
     iteration_duration.............: avg=8.24ms   min=845.81µs med=7.32ms  max=277.85ms p(90)=13.85ms p(95)=16.88ms  p(99.9)=29.32ms
     iterations.....................: 726751  6051.956145/s
     success_rate...................: 100.00% ✓ 726751      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2179800     ✗ 0     
     data_received..................: 64 GB   530 MB/s
     data_sent......................: 874 MB  7.3 MB/s
     http_req_blocked...............: avg=2.69µs   min=771ns    med=1.94µs  max=9.31ms   p(90)=2.99µs  p(95)=3.57µs   p(99.9)=29.21µs
     http_req_connecting............: avg=333ns    min=0s       med=0s      max=9.05ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.05ms   min=640.52µs med=7.11ms  max=290.17ms p(90)=13.62ms p(95)=16.74ms  p(99.9)=29.1ms 
       { expected_response:true }...: avg=8.05ms   min=640.52µs med=7.11ms  max=290.17ms p(90)=13.62ms p(95)=16.74ms  p(99.9)=29.1ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 726700
     http_req_receiving.............: avg=103.29µs min=25.36µs  med=46.88µs max=118.89ms p(90)=84.88µs p(95)=179.46µs p(99.9)=7.75ms 
     http_req_sending...............: avg=45.8µs   min=4.17µs   med=8.05µs  max=143.08ms p(90)=12.99µs p(95)=91.52µs  p(99.9)=6ms    
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.9ms    min=589.8µs  med=7ms     max=289ms    p(90)=13.35ms p(95)=16.4ms   p(99.9)=28.47ms
     http_reqs......................: 726700  6051.33669/s
     iteration_duration.............: avg=8.24ms   min=910.42µs med=7.3ms   max=304.1ms  p(90)=13.83ms p(95)=16.96ms  p(99.9)=29.42ms
     iterations.....................: 726600  6050.503976/s
     success_rate...................: 100.00% ✓ 726600      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2159400     ✗ 0     
     data_received..................: 63 GB   525 MB/s
     data_sent......................: 865 MB  7.2 MB/s
     http_req_blocked...............: avg=2.37µs  min=781ns    med=1.85µs  max=12.28ms  p(90)=2.85µs  p(95)=3.41µs   p(99.9)=26.91µs
     http_req_connecting............: avg=123ns   min=0s       med=0s      max=3.93ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.13ms  min=589.06µs med=7.19ms  max=271.36ms p(90)=13.64ms p(95)=16.9ms   p(99.9)=29.61ms
       { expected_response:true }...: avg=8.13ms  min=589.06µs med=7.19ms  max=271.36ms p(90)=13.64ms p(95)=16.9ms   p(99.9)=29.61ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 719900
     http_req_receiving.............: avg=93.78µs min=25.09µs  med=45.54µs max=39.72ms  p(90)=81.97µs p(95)=174.33µs p(99.9)=6.37ms 
     http_req_sending...............: avg=42.89µs min=4.21µs   med=7.81µs  max=118.71ms p(90)=12.57µs p(95)=91.01µs  p(99.9)=5.36ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.99ms  min=549.6µs  med=7.09ms  max=270.85ms p(90)=13.4ms  p(95)=16.62ms  p(99.9)=29.12ms
     http_reqs......................: 719900  5994.863135/s
     iteration_duration.............: avg=8.32ms  min=910.16µs med=7.38ms  max=279.67ms p(90)=13.85ms p(95)=17.12ms  p(99.9)=29.93ms
     iterations.....................: 719800  5994.030399/s
     success_rate...................: 100.00% ✓ 719800      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2152581     ✗ 0     
     data_received..................: 63 GB   523 MB/s
     data_sent......................: 863 MB  7.2 MB/s
     http_req_blocked...............: avg=2.6µs   min=751ns    med=1.99µs  max=10.03ms  p(90)=3.05µs  p(95)=3.62µs   p(99.9)=27.14µs
     http_req_connecting............: avg=122ns   min=0s       med=0s      max=3.51ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.15ms  min=628.83µs med=7.21ms  max=267.99ms p(90)=13.69ms p(95)=16.98ms  p(99.9)=29.65ms
       { expected_response:true }...: avg=8.15ms  min=628.83µs med=7.21ms  max=267.99ms p(90)=13.69ms p(95)=16.98ms  p(99.9)=29.65ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 717627
     http_req_receiving.............: avg=98.07µs min=24.53µs  med=46.82µs max=47.71ms  p(90)=82.15µs p(95)=181.11µs p(99.9)=6.95ms 
     http_req_sending...............: avg=43.19µs min=4.06µs   med=8.02µs  max=116.95ms p(90)=12.81µs p(95)=90.73µs  p(99.9)=5.61ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.01ms  min=593.06µs med=7.1ms   max=267.44ms p(90)=13.43ms p(95)=16.67ms  p(99.9)=29.17ms
     http_reqs......................: 717627  5975.707239/s
     iteration_duration.............: avg=8.35ms  min=855.2µs  med=7.39ms  max=284.01ms p(90)=13.9ms  p(95)=17.2ms   p(99.9)=29.94ms
     iterations.....................: 717527  5974.874535/s
     success_rate...................: 100.00% ✓ 717527      ✗ 0     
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

     checks.........................: 100.00% ✓ 1964073     ✗ 0     
     data_received..................: 57 GB   477 MB/s
     data_sent......................: 787 MB  6.6 MB/s
     http_req_blocked...............: avg=2.43µs   min=772ns    med=1.94µs  max=5.95ms   p(90)=3.08µs  p(95)=3.68µs   p(99.9)=27.06µs
     http_req_connecting............: avg=133ns    min=0s       med=0s      max=3.35ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.96ms   min=691.25µs med=7.93ms  max=266.34ms p(90)=14.67ms p(95)=18.04ms  p(99.9)=30.67ms
       { expected_response:true }...: avg=8.96ms   min=691.25µs med=7.93ms  max=266.34ms p(90)=14.67ms p(95)=18.04ms  p(99.9)=30.67ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 654791
     http_req_receiving.............: avg=104.16µs min=25.32µs  med=46.76µs max=230.24ms p(90)=87.74µs p(95)=198.15µs p(99.9)=6.69ms 
     http_req_sending...............: avg=43µs     min=4.39µs   med=8.27µs  max=99.65ms  p(90)=13.87µs p(95)=101.33µs p(99.9)=5.19ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.81ms   min=617.62µs med=7.8ms   max=257.01ms p(90)=14.41ms p(95)=17.77ms  p(99.9)=30.25ms
     http_reqs......................: 654791  5452.15554/s
     iteration_duration.............: avg=9.15ms   min=1.12ms   med=8.12ms  max=279.34ms p(90)=14.88ms p(95)=18.27ms  p(99.9)=30.95ms
     iterations.....................: 654691  5451.322884/s
     success_rate...................: 100.00% ✓ 654691      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1920189     ✗ 0     
     data_received..................: 56 GB   466 MB/s
     data_sent......................: 769 MB  6.4 MB/s
     http_req_blocked...............: avg=2.45µs  min=791ns    med=1.88µs  max=6.54ms   p(90)=3µs     p(95)=3.58µs   p(99.9)=25.42µs
     http_req_connecting............: avg=136ns   min=0s       med=0s      max=3.43ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.17ms  min=746.8µs  med=8.4ms   max=254.51ms p(90)=13.77ms p(95)=17.1ms   p(99.9)=28.05ms
       { expected_response:true }...: avg=9.17ms  min=746.8µs  med=8.4ms   max=254.51ms p(90)=13.77ms p(95)=17.1ms   p(99.9)=28.05ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 640163
     http_req_receiving.............: avg=91.58µs min=25.39µs  med=46.74µs max=35.88ms  p(90)=87.28µs p(95)=187.25µs p(99.9)=6.33ms 
     http_req_sending...............: avg=41.67µs min=3.9µs    med=7.92µs  max=193.15ms p(90)=13.68µs p(95)=100.93µs p(99.9)=4.75ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.03ms  min=696.27µs med=8.31ms  max=250.4ms  p(90)=13.51ms p(95)=16.79ms  p(99.9)=27.46ms
     http_reqs......................: 640163  5330.091162/s
     iteration_duration.............: avg=9.36ms  min=1.19ms   med=8.58ms  max=283.28ms p(90)=13.97ms p(95)=17.31ms  p(99.9)=28.3ms 
     iterations.....................: 640063  5329.258547/s
     success_rate...................: 100.00% ✓ 640063      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1904136     ✗ 0     
     data_received..................: 56 GB   462 MB/s
     data_sent......................: 763 MB  6.4 MB/s
     http_req_blocked...............: avg=2.41µs  min=761ns    med=1.91µs  max=6.84ms   p(90)=3.06µs  p(95)=3.66µs   p(99.9)=26.91µs
     http_req_connecting............: avg=110ns   min=0s       med=0s      max=3.71ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.25ms  min=736.39µs med=8.51ms  max=258.38ms p(90)=13.84ms p(95)=17.23ms  p(99.9)=28.23ms
       { expected_response:true }...: avg=9.25ms  min=736.39µs med=8.51ms  max=258.38ms p(90)=13.84ms p(95)=17.23ms  p(99.9)=28.23ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 634812
     http_req_receiving.............: avg=91.32µs min=23.92µs  med=47.12µs max=132.21ms p(90)=90.08µs p(95)=189.34µs p(99.9)=6.11ms 
     http_req_sending...............: avg=42.5µs  min=4.36µs   med=8.23µs  max=155.44ms p(90)=14.25µs p(95)=101.43µs p(99.9)=4.87ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.11ms  min=682.82µs med=8.42ms  max=258.08ms p(90)=13.58ms p(95)=16.94ms  p(99.9)=27.78ms
     http_reqs......................: 634812  5285.449859/s
     iteration_duration.............: avg=9.44ms  min=1.23ms   med=8.69ms  max=291.77ms p(90)=14.06ms p(95)=17.44ms  p(99.9)=28.53ms
     iterations.....................: 634712  5284.617258/s
     success_rate...................: 100.00% ✓ 634712      ✗ 0     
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

     checks.........................: 100.00% ✓ 714312      ✗ 0     
     data_received..................: 21 GB   174 MB/s
     data_sent......................: 286 MB  2.4 MB/s
     http_req_blocked...............: avg=6.74µs  min=911ns   med=2.37µs  max=108.28ms p(90)=4.2µs   p(95)=5.18µs  p(99.9)=40.25µs
     http_req_connecting............: avg=3.91µs  min=0s      med=0s      max=108.14ms p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=24.96ms min=1.65ms  med=24.73ms max=225.89ms p(90)=29.83ms p(95)=31.51ms p(99.9)=40.79ms
       { expected_response:true }...: avg=24.96ms min=1.65ms  med=24.73ms max=225.89ms p(90)=29.83ms p(95)=31.51ms p(99.9)=40.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 238204
     http_req_receiving.............: avg=79.59µs min=27.87µs med=59.63µs max=145.6ms  p(90)=108µs   p(95)=144.9µs p(99.9)=1.11ms 
     http_req_sending...............: avg=34.3µs  min=4.76µs  med=10.57µs max=168.96ms p(90)=19.75µs p(95)=48.35µs p(99.9)=1.15ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=24.84ms min=1.55ms  med=24.63ms max=196.84ms p(90)=29.71ms p(95)=31.39ms p(99.9)=40.45ms
     http_reqs......................: 238204  1981.395607/s
     iteration_duration.............: avg=25.18ms min=7.8ms   med=24.94ms max=309.42ms p(90)=30.04ms p(95)=31.72ms p(99.9)=41.17ms
     iterations.....................: 238104  1980.563801/s
     success_rate...................: 100.00% ✓ 238104      ✗ 0     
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

     checks.........................: 100.00% ✓ 613509      ✗ 0     
     data_received..................: 18 GB   149 MB/s
     data_sent......................: 246 MB  2.0 MB/s
     http_req_blocked...............: avg=3.36µs  min=1.07µs  med=2.72µs  max=3.79ms   p(90)=4.22µs  p(95)=4.93µs   p(99.9)=36.99µs 
     http_req_connecting............: avg=345ns   min=0s      med=0s      max=3.75ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=29.11ms min=1.65ms  med=28.31ms max=312.31ms p(90)=41.29ms p(95)=45.5ms   p(99.9)=67.3ms  
       { expected_response:true }...: avg=29.11ms min=1.65ms  med=28.31ms max=312.31ms p(90)=41.29ms p(95)=45.5ms   p(99.9)=67.3ms  
     http_req_failed................: 0.00%   ✓ 0           ✗ 204603
     http_req_receiving.............: avg=69.66µs min=26.67µs med=57.55µs max=5.72ms   p(90)=93.1µs  p(95)=109.66µs p(99.9)=881.76µs
     http_req_sending...............: avg=21.84µs min=4.62µs  med=11.64µs max=22.59ms  p(90)=17.22µs p(95)=21.17µs  p(99.9)=799.54µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=29.01ms min=1.61ms  med=28.22ms max=312.05ms p(90)=41.19ms p(95)=45.4ms   p(99.9)=67.21ms 
     http_reqs......................: 204603  1701.744084/s
     iteration_duration.............: avg=29.33ms min=4ms     med=28.52ms max=324.63ms p(90)=41.49ms p(95)=45.7ms   p(99.9)=67.78ms 
     iterations.....................: 204503  1700.912354/s
     success_rate...................: 100.00% ✓ 204503      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 533850      ✗ 0     
     data_received..................: 16 GB   130 MB/s
     data_sent......................: 214 MB  1.8 MB/s
     http_req_blocked...............: avg=2.94µs  min=911ns   med=2.14µs  max=4.06ms   p(90)=3.57µs  p(95)=4.23µs   p(99.9)=30.82µs 
     http_req_connecting............: avg=508ns   min=0s      med=0s      max=4.02ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.49ms min=1.85ms  med=32.56ms max=274.01ms p(90)=49.09ms p(95)=54.24ms  p(99.9)=79.08ms 
       { expected_response:true }...: avg=33.49ms min=1.85ms  med=32.56ms max=274.01ms p(90)=49.09ms p(95)=54.24ms  p(99.9)=79.08ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 178050
     http_req_receiving.............: avg=69.04µs min=27.25µs med=58.1µs  max=102.66ms p(90)=93.01µs p(95)=108.03µs p(99.9)=643.51µs
     http_req_sending...............: avg=20.02µs min=4.7µs   med=9.77µs  max=129.62ms p(90)=15.35µs p(95)=18.98µs  p(99.9)=711.56µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.4ms  min=1.79ms  med=32.48ms max=267.11ms p(90)=49.01ms p(95)=54.16ms  p(99.9)=78.85ms 
     http_reqs......................: 178050  1480.695855/s
     iteration_duration.............: avg=33.71ms min=3.41ms  med=32.76ms max=298.84ms p(90)=49.29ms p(95)=54.44ms  p(99.9)=79.46ms 
     iterations.....................: 177950  1479.864237/s
     success_rate...................: 100.00% ✓ 177950      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 224553     ✗ 0    
     data_received..................: 6.6 GB  55 MB/s
     data_sent......................: 90 MB   747 kB/s
     http_req_blocked...............: avg=4.93µs  min=1.12µs  med=3.08µs  max=4.26ms   p(90)=4.55µs   p(95)=5.21µs   p(99.9)=43.31µs 
     http_req_connecting............: avg=1.56µs  min=0s      med=0s      max=4.21ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=79.83ms min=3.3ms   med=77.04ms max=311.27ms p(90)=96.18ms  p(95)=105.69ms p(99.9)=201.84ms
       { expected_response:true }...: avg=79.83ms min=3.3ms   med=77.04ms max=311.27ms p(90)=96.18ms  p(95)=105.69ms p(99.9)=201.84ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 74951
     http_req_receiving.............: avg=76.84µs min=27.43µs med=68.25µs max=47.01ms  p(90)=101.32µs p(95)=113.83µs p(99.9)=563.6µs 
     http_req_sending...............: avg=21.81µs min=4.81µs  med=13.8µs  max=106.86ms p(90)=19.33µs  p(95)=21.41µs  p(99.9)=602.03µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=79.73ms min=3.24ms  med=76.95ms max=310.41ms p(90)=96.09ms  p(95)=105.57ms p(99.9)=201.77ms
     http_reqs......................: 74951   622.134061/s
     iteration_duration.............: avg=80.16ms min=25.64ms med=77.27ms max=331.64ms p(90)=96.43ms  p(95)=105.96ms p(99.9)=202.81ms
     iterations.....................: 74851   621.304006/s
     success_rate...................: 100.00% ✓ 74851      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router (HotChocolate subgraphs) (v2.19.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 204420     ✗ 0    
     data_received..................: 6.0 GB  50 MB/s
     data_sent......................: 82 MB   680 kB/s
     http_req_blocked...............: avg=4.33µs  min=1.03µs  med=2.76µs  max=3.83ms   p(90)=4.18µs   p(95)=4.72µs   p(99.9)=47.61µs 
     http_req_connecting............: avg=1.36µs  min=0s      med=0s      max=3.79ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.7ms  min=4.05ms  med=87.08ms max=317.11ms p(90)=107.53ms p(95)=113.75ms p(99.9)=143.97ms
       { expected_response:true }...: avg=87.7ms  min=4.05ms  med=87.08ms max=317.11ms p(90)=107.53ms p(95)=113.75ms p(99.9)=143.97ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 68240
     http_req_receiving.............: avg=79.14µs min=27.53µs med=71.85µs max=89.61ms  p(90)=103.68µs p(95)=116.49µs p(99.9)=566.68µs
     http_req_sending...............: avg=20.62µs min=4.99µs  med=13.77µs max=99.78ms  p(90)=19.49µs  p(95)=21.33µs  p(99.9)=516.85µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.6ms  min=3.95ms  med=86.99ms max=316.72ms p(90)=107.43ms p(95)=113.66ms p(99.9)=143.6ms 
     http_reqs......................: 68240   566.124141/s
     iteration_duration.............: avg=88.07ms min=19.94ms med=87.32ms max=334.03ms p(90)=107.78ms p(95)=114.01ms p(99.9)=144.33ms
     iterations.....................: 68140   565.294534/s
     success_rate...................: 100.00% ✓ 68140      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.5b0c76b9)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 186879     ✗ 0    
     data_received..................: 5.5 GB  45 MB/s
     data_sent......................: 75 MB   622 kB/s
     http_req_blocked...............: avg=4.86µs  min=1.16µs  med=3.09µs  max=4.15ms   p(90)=4.44µs   p(95)=4.99µs   p(99.9)=56.76µs 
     http_req_connecting............: avg=1.55µs  min=0s      med=0s      max=4.11ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=95.95ms min=4.13ms  med=95.22ms max=320.66ms p(90)=119.35ms p(95)=126.87ms p(99.9)=161.93ms
       { expected_response:true }...: avg=95.95ms min=4.13ms  med=95.22ms max=320.66ms p(90)=119.35ms p(95)=126.87ms p(99.9)=161.93ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 62393
     http_req_receiving.............: avg=77.3µs  min=28.64µs med=67.38µs max=86.94ms  p(90)=99.64µs  p(95)=112.26µs p(99.9)=556.3µs 
     http_req_sending...............: avg=24.55µs min=5.08µs  med=13.73µs max=127.29ms p(90)=18.85µs  p(95)=20.83µs  p(99.9)=545.96µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=95.85ms min=4.07ms  med=95.12ms max=300.55ms p(90)=119.25ms p(95)=126.78ms p(99.9)=160.5ms 
     http_reqs......................: 62393   517.573165/s
     iteration_duration.............: avg=96.33ms min=25.55ms med=95.48ms max=333ms    p(90)=119.59ms p(95)=127.12ms p(99.9)=164.63ms
     iterations.....................: 62293   516.743628/s
     success_rate...................: 100.00% ✓ 62293      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 109935     ✗ 0    
     data_received..................: 3.2 GB  27 MB/s
     data_sent......................: 44 MB   366 kB/s
     http_req_blocked...............: avg=5.16µs   min=1.12µs  med=2.98µs   max=3.86ms   p(90)=4.29µs   p(95)=4.82µs   p(99.9)=744.4µs 
     http_req_connecting............: avg=1.93µs   min=0s      med=0s       max=3.83ms   p(90)=0s       p(95)=0s       p(99.9)=665.99µs
     http_req_duration..............: avg=163.11ms min=5.2ms   med=145.48ms max=774.72ms p(90)=184.53ms p(95)=205.57ms p(99.9)=709.86ms
       { expected_response:true }...: avg=163.11ms min=5.2ms   med=145.48ms max=774.72ms p(90)=184.53ms p(95)=205.57ms p(99.9)=709.86ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 36745
     http_req_receiving.............: avg=90.08µs  min=29.84µs med=85.1µs   max=77.82ms  p(90)=113.35µs p(95)=124.43µs p(99.9)=760.05µs
     http_req_sending...............: avg=20.72µs  min=5.17µs  med=15.58µs  max=51.73ms  p(90)=19.74µs  p(95)=21.5µs   p(99.9)=584.84µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=163ms    min=5.12ms  med=145.38ms max=774.65ms p(90)=184.42ms p(95)=205.39ms p(99.9)=709.75ms
     http_reqs......................: 36745   304.386201/s
     iteration_duration.............: avg=163.8ms  min=23.97ms med=145.78ms max=774.95ms p(90)=184.84ms p(95)=206.12ms p(99.9)=710.17ms
     iterations.....................: 36645   303.557827/s
     success_rate...................: 100.00% ✓ 36645      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 100869     ✗ 0    
     data_received..................: 3.0 GB  24 MB/s
     data_sent......................: 41 MB   335 kB/s
     http_req_blocked...............: avg=7.26µs   min=1.1µs   med=2.96µs   max=4.86ms   p(90)=4.18µs   p(95)=4.7µs    p(99.9)=2.37ms  
     http_req_connecting............: avg=4.11µs   min=0s      med=0s       max=4.83ms   p(90)=0s       p(95)=0s       p(99.9)=2.33ms  
     http_req_duration..............: avg=177.78ms min=7.47ms  med=177.06ms max=400.37ms p(90)=190.38ms p(95)=195.35ms p(99.9)=265.03ms
       { expected_response:true }...: avg=177.78ms min=7.47ms  med=177.06ms max=400.37ms p(90)=190.38ms p(95)=195.35ms p(99.9)=265.03ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33723
     http_req_receiving.............: avg=90.02µs  min=30.22µs med=83.45µs  max=154.01ms p(90)=112.65µs p(95)=123.15µs p(99.9)=468.56µs
     http_req_sending...............: avg=24.28µs  min=4.97µs  med=15.76µs  max=37.37ms  p(90)=19.66µs  p(95)=21.38µs  p(99.9)=2.49ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=177.66ms min=7.39ms  med=176.96ms max=397.39ms p(90)=190.26ms p(95)=195.23ms p(99.9)=264.67ms
     http_reqs......................: 33723   278.810976/s
     iteration_duration.............: avg=178.55ms min=41.67ms med=177.37ms max=411.07ms p(90)=190.64ms p(95)=195.63ms p(99.9)=265.38ms
     iterations.....................: 33623   277.984208/s
     success_rate...................: 100.00% ✓ 33623      ✗ 0    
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

