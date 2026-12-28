## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.3 | 6,121 | 6,162 | 6,038 | 0.8% | 344 MB | 57.6 KB |  |
| nitro-router-fed | 16.8.3 | 6,075 | 6,091 | 6,057 | 0.2% | 106 MB | 17.8 KB |  |
| fusion-aot-11 | 16.8.3 | 6,063 | 6,104 | 6,023 | 0.5% | 83 MB | 14.1 KB |  |
| fusion-fed-net-11 | 16.8.3 | 5,972 | 5,982 | 5,961 | 0.2% | 343 MB | 58.8 KB |  |
| nitro-router | 16.8.3 | 5,922 | 5,941 | 5,846 | 0.6% | 110 MB | 18.9 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 5,913 | 5,996 | 5,887 | 0.7% | 80 MB | 13.9 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,479 | 5,498 | 5,465 | 0.2% | 2,319 MB | 433.4 KB |  |
| hive-router-nightly | v0.6.2-nightly.790a87bd | 5,295 | 5,309 | 5,268 | 0.3% | 83 MB | 16.1 KB |  |
| grafbase | 0.53.5 | 1,996 | 2,003 | 1,991 | 0.2% | 99 MB | 50.8 KB |  |
| caliban | 3.2.1 | 1,655 | 1,658 | 1,650 | 0.2% | 5,388 MB | 3,334.0 KB |  |
| cosmo | 0.382.0 | 1,529 | 1,530 | 1,527 | 0.1% | 175 MB | 117.4 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,042 | 1,047 | 1,037 | 0.4% | 2,536 MB | 2,492.6 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.f5a9ce3e | 590 | 590 | 590 | 0.0% | 180 MB | 312.4 KB |  |
| apollo-router | v2.19.2 | 512 | 514 | 512 | 0.2% | 179 MB | 358.0 KB |  |
| hive-gateway | 3.3.0 | 392 | 399 | 386 | 1.3% | 2,979 MB | 7,782.6 KB |  |
| apollo-gateway | 2.14.5 | 278 | 279 | 277 | 0.3% | 2,092 MB | 7,706.4 KB |  |
| hive-router | — | — | — | — | — | — | — | benchmark run failed |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2204997     ✗ 0     
     data_received..................: 64 GB   536 MB/s
     data_sent......................: 884 MB  7.4 MB/s
     http_req_blocked...............: avg=3.13µs   min=762ns    med=2.03µs  max=58.03ms  p(90)=3.07µs  p(95)=3.64µs   p(99.9)=28.42µs
     http_req_connecting............: avg=601ns    min=0s       med=0s      max=57.74ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=7.95ms   min=613.09µs med=7.01ms  max=264.16ms p(90)=13.68ms p(95)=16.64ms  p(99.9)=29.13ms
       { expected_response:true }...: avg=7.95ms   min=613.09µs med=7.01ms  max=264.16ms p(90)=13.68ms p(95)=16.64ms  p(99.9)=29.13ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 735099
     http_req_receiving.............: avg=111.43µs min=24.56µs  med=46.09µs max=119.8ms  p(90)=84.18µs p(95)=181.65µs p(99.9)=9.19ms 
     http_req_sending...............: avg=47.14µs  min=4.18µs   med=7.99µs  max=217.46ms p(90)=12.71µs p(95)=90.59µs  p(99.9)=6.46ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.79ms   min=555.73µs med=6.9ms   max=263.2ms  p(90)=13.39ms p(95)=16.28ms  p(99.9)=28.24ms
     http_reqs......................: 735099  6121.555838/s
     iteration_duration.............: avg=8.15ms   min=841.69µs med=7.2ms   max=291.79ms p(90)=13.89ms p(95)=16.87ms  p(99.9)=29.46ms
     iterations.....................: 734999  6120.723085/s
     success_rate...................: 100.00% ✓ 734999      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2188623     ✗ 0     
     data_received..................: 64 GB   532 MB/s
     data_sent......................: 877 MB  7.3 MB/s
     http_req_blocked...............: avg=2.35µs   min=762ns    med=1.83µs  max=9.24ms   p(90)=2.8µs   p(95)=3.33µs   p(99.9)=24.64µs
     http_req_connecting............: avg=116ns    min=0s       med=0s      max=3.43ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.02ms   min=656.99µs med=7.08ms  max=271.53ms p(90)=13.49ms p(95)=16.7ms   p(99.9)=29.3ms 
       { expected_response:true }...: avg=8.02ms   min=656.99µs med=7.08ms  max=271.53ms p(90)=13.49ms p(95)=16.7ms   p(99.9)=29.3ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 729641
     http_req_receiving.............: avg=100.16µs min=25µs     med=45.97µs max=123.96ms p(90)=80.66µs p(95)=174.67µs p(99.9)=7.75ms 
     http_req_sending...............: avg=42.7µs   min=4.17µs   med=7.74µs  max=113.57ms p(90)=12.32µs p(95)=88.96µs  p(99.9)=5.6ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.87ms   min=589.37µs med=6.97ms  max=270.86ms p(90)=13.23ms p(95)=16.37ms  p(99.9)=28.72ms
     http_reqs......................: 729641  6075.855763/s
     iteration_duration.............: avg=8.21ms   min=885.06µs med=7.27ms  max=294.18ms p(90)=13.7ms  p(95)=16.93ms  p(99.9)=29.62ms
     iterations.....................: 729541  6075.023044/s
     success_rate...................: 100.00% ✓ 729541      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2184156     ✗ 0     
     data_received..................: 64 GB   531 MB/s
     data_sent......................: 875 MB  7.3 MB/s
     http_req_blocked...............: avg=2.59µs   min=752ns    med=2.08µs  max=6.44ms   p(90)=3.14µs  p(95)=3.73µs   p(99.9)=29.48µs
     http_req_connecting............: avg=132ns    min=0s       med=0s      max=4.07ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.03ms   min=637.34µs med=7.08ms  max=266.99ms p(90)=13.77ms p(95)=16.84ms  p(99.9)=29.28ms
       { expected_response:true }...: avg=8.03ms   min=637.34µs med=7.08ms  max=266.99ms p(90)=13.77ms p(95)=16.84ms  p(99.9)=29.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 728152
     http_req_receiving.............: avg=107.14µs min=24.15µs  med=46.45µs max=128.18ms p(90)=83.56µs p(95)=181.81µs p(99.9)=8.61ms 
     http_req_sending...............: avg=45.78µs  min=4.24µs   med=8.04µs  max=125.29ms p(90)=12.79µs p(95)=90.32µs  p(99.9)=6.16ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.88ms   min=573.29µs med=6.97ms  max=253.39ms p(90)=13.48ms p(95)=16.49ms  p(99.9)=28.64ms
     http_reqs......................: 728152  6063.459897/s
     iteration_duration.............: avg=8.23ms   min=903.2µs  med=7.27ms  max=278.49ms p(90)=13.97ms p(95)=17.06ms  p(99.9)=29.62ms
     iterations.....................: 728052  6062.627178/s
     success_rate...................: 100.00% ✓ 728052      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2151531     ✗ 0     
     data_received..................: 63 GB   523 MB/s
     data_sent......................: 862 MB  7.2 MB/s
     http_req_blocked...............: avg=4.33µs  min=862ns    med=2.29µs  max=192.17ms p(90)=3.35µs  p(95)=3.95µs  p(99.9)=32.43µs
     http_req_connecting............: avg=1.51µs  min=0s       med=0s      max=192.13ms p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=8.15ms  min=622.51µs med=7.2ms   max=270.51ms p(90)=14.02ms p(95)=17ms    p(99.9)=29.69ms
       { expected_response:true }...: avg=8.15ms  min=622.51µs med=7.2ms   max=270.51ms p(90)=14.02ms p(95)=17ms    p(99.9)=29.69ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 717277
     http_req_receiving.............: avg=116.4µs min=25.49µs  med=47.95µs max=210.75ms p(90)=87.63µs p(95)=191.5µs p(99.9)=9.4ms  
     http_req_sending...............: avg=49.21µs min=4.45µs   med=8.51µs  max=112.96ms p(90)=13.43µs p(95)=92.7µs  p(99.9)=6.55ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=7.99ms  min=583.73µs med=7.08ms  max=208.86ms p(90)=13.72ms p(95)=16.62ms p(99.9)=28.96ms
     http_reqs......................: 717277  5972.96018/s
     iteration_duration.............: avg=8.35ms  min=902.02µs med=7.39ms  max=298.82ms p(90)=14.23ms p(95)=17.23ms p(99.9)=30.06ms
     iterations.....................: 717177  5972.127453/s
     success_rate...................: 100.00% ✓ 717177      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2133231     ✗ 0     
     data_received..................: 62 GB   518 MB/s
     data_sent......................: 855 MB  7.1 MB/s
     http_req_blocked...............: avg=2.66µs  min=791ns    med=2.1µs   max=7.16ms   p(90)=3.2µs   p(95)=3.8µs    p(99.9)=26.86µs
     http_req_connecting............: avg=128ns   min=0s       med=0s      max=4.02ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.23ms  min=605.73µs med=7.29ms  max=262.6ms  p(90)=13.86ms p(95)=17.08ms  p(99.9)=29.71ms
       { expected_response:true }...: avg=8.23ms  min=605.73µs med=7.29ms  max=262.6ms  p(90)=13.86ms p(95)=17.08ms  p(99.9)=29.71ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 711177
     http_req_receiving.............: avg=99.4µs  min=25.39µs  med=46.47µs max=179.64ms p(90)=80.55µs p(95)=180.01µs p(99.9)=7.19ms 
     http_req_sending...............: avg=44.34µs min=4.31µs   med=8.25µs  max=117.22ms p(90)=13.17µs p(95)=91.12µs  p(99.9)=5.72ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.08ms  min=568.3µs  med=7.18ms  max=262.32ms p(90)=13.61ms p(95)=16.76ms  p(99.9)=29.27ms
     http_reqs......................: 711177  5922.053501/s
     iteration_duration.............: avg=8.42ms  min=902.27µs med=7.48ms  max=272.52ms p(90)=14.07ms p(95)=17.31ms  p(99.9)=30ms   
     iterations.....................: 711077  5921.220789/s
     success_rate...................: 100.00% ✓ 711077      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2130249     ✗ 0     
     data_received..................: 62 GB   518 MB/s
     data_sent......................: 854 MB  7.1 MB/s
     http_req_blocked...............: avg=2.87µs   min=802ns    med=2.3µs   max=16.79ms  p(90)=3.41µs  p(95)=4.03µs   p(99.9)=31.01µs
     http_req_connecting............: avg=120ns    min=0s       med=0s      max=3.4ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.23ms   min=648.35µs med=7.26ms  max=268.41ms p(90)=14.04ms p(95)=17.19ms  p(99.9)=30.21ms
       { expected_response:true }...: avg=8.23ms   min=648.35µs med=7.26ms  max=268.41ms p(90)=14.04ms p(95)=17.19ms  p(99.9)=30.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 710183
     http_req_receiving.............: avg=112.25µs min=25.98µs  med=47.59µs max=135.74ms p(90)=87.23µs p(95)=189.81µs p(99.9)=8.83ms 
     http_req_sending...............: avg=47.65µs  min=4.25µs   med=8.49µs  max=135.62ms p(90)=13.5µs  p(95)=94.11µs  p(99.9)=6.28ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.07ms   min=583.97µs med=7.14ms  max=267.79ms p(90)=13.75ms p(95)=16.83ms  p(99.9)=29.42ms
     http_reqs......................: 710183  5913.699403/s
     iteration_duration.............: avg=8.43ms   min=916.51µs med=7.45ms  max=277.62ms p(90)=14.26ms p(95)=17.41ms  p(99.9)=30.53ms
     iterations.....................: 710083  5912.866702/s
     success_rate...................: 100.00% ✓ 710083      ✗ 0     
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

     checks.........................: 100.00% ✓ 1973709     ✗ 0     
     data_received..................: 58 GB   479 MB/s
     data_sent......................: 791 MB  6.6 MB/s
     http_req_blocked...............: avg=2.49µs   min=791ns    med=1.97µs  max=8.09ms   p(90)=3.05µs  p(95)=3.61µs   p(99.9)=26.42µs
     http_req_connecting............: avg=134ns    min=0s       med=0s      max=3.83ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.91ms   min=683.05µs med=7.89ms  max=249.88ms p(90)=14.59ms p(95)=17.95ms  p(99.9)=30.8ms 
       { expected_response:true }...: avg=8.91ms   min=683.05µs med=7.89ms  max=249.88ms p(90)=14.59ms p(95)=17.95ms  p(99.9)=30.8ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 658003
     http_req_receiving.............: avg=103.06µs min=24.64µs  med=46.06µs max=114.58ms p(90)=85.55µs p(95)=195.49µs p(99.9)=6.97ms 
     http_req_sending...............: avg=42.61µs  min=4.55µs   med=8.3µs   max=125.73ms p(90)=13.79µs p(95)=99.32µs  p(99.9)=4.94ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.77ms   min=622.37µs med=7.76ms  max=215.92ms p(90)=14.31ms p(95)=17.66ms  p(99.9)=30.31ms
     http_reqs......................: 658003  5479.089713/s
     iteration_duration.............: avg=9.11ms   min=1.03ms   med=8.08ms  max=357.15ms p(90)=14.8ms  p(95)=18.17ms  p(99.9)=31.04ms
     iterations.....................: 657903  5478.257028/s
     success_rate...................: 100.00% ✓ 657903      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1907565     ✗ 0     
     data_received..................: 56 GB   463 MB/s
     data_sent......................: 764 MB  6.4 MB/s
     http_req_blocked...............: avg=2.58µs  min=802ns    med=1.97µs  max=5.8ms    p(90)=3.14µs  p(95)=3.76µs   p(99.9)=28.11µs
     http_req_connecting............: avg=142ns   min=0s       med=0s      max=3.96ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.22ms  min=716.79µs med=8.42ms  max=273.35ms p(90)=13.94ms p(95)=17.42ms  p(99.9)=28.53ms
       { expected_response:true }...: avg=9.22ms  min=716.79µs med=8.42ms  max=273.35ms p(90)=13.94ms p(95)=17.42ms  p(99.9)=28.53ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 635955
     http_req_receiving.............: avg=92.85µs min=23.98µs  med=46.62µs max=128.99ms p(90)=88.88µs p(95)=192.61µs p(99.9)=6.13ms 
     http_req_sending...............: avg=42.69µs min=4.29µs   med=8.34µs  max=83.97ms  p(90)=14.5µs  p(95)=102.85µs p(99.9)=4.97ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.09ms  min=671.2µs  med=8.33ms  max=250.04ms p(90)=13.66ms p(95)=17.13ms  p(99.9)=27.96ms
     http_reqs......................: 635955  5295.251404/s
     iteration_duration.............: avg=9.42ms  min=1.18ms   med=8.6ms   max=282.55ms p(90)=14.15ms p(95)=17.64ms  p(99.9)=28.81ms
     iterations.....................: 635855  5294.418758/s
     success_rate...................: 100.00% ✓ 635855      ✗ 0     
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

     checks.........................: 100.00% ✓ 719637      ✗ 0     
     data_received..................: 21 GB   175 MB/s
     data_sent......................: 288 MB  2.4 MB/s
     http_req_blocked...............: avg=4.05µs  min=1.1µs   med=3.22µs  max=4.11ms   p(90)=5.22µs   p(95)=6.21µs   p(99.9)=43.76µs
     http_req_connecting............: avg=414ns   min=0s      med=0s      max=4.08ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=24.76ms min=1.62ms  med=24.53ms max=292.77ms p(90)=29.39ms  p(95)=30.98ms  p(99.9)=39.53ms
       { expected_response:true }...: avg=24.76ms min=1.62ms  med=24.53ms max=292.77ms p(90)=29.39ms  p(95)=30.98ms  p(99.9)=39.53ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 239979
     http_req_receiving.............: avg=85.75µs min=25.61µs med=66.58µs max=123.39ms p(90)=114.99µs p(95)=150.99µs p(99.9)=1.19ms 
     http_req_sending...............: avg=32.81µs min=5.05µs  med=12.36µs max=99.74ms  p(90)=21.2µs   p(95)=59.01µs  p(99.9)=1.21ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=24.64ms min=1.54ms  med=24.42ms max=292.45ms p(90)=29.26ms  p(95)=30.85ms  p(99.9)=39.31ms
     http_reqs......................: 239979  1996.206164/s
     iteration_duration.............: avg=25ms    min=6.26ms  med=24.75ms max=322.22ms p(90)=29.61ms  p(95)=31.2ms   p(99.9)=39.77ms
     iterations.....................: 239879  1995.374339/s
     success_rate...................: 100.00% ✓ 239879      ✗ 0     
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

     checks.........................: 100.00% ✓ 597072      ✗ 0     
     data_received..................: 17 GB   145 MB/s
     data_sent......................: 239 MB  2.0 MB/s
     http_req_blocked...............: avg=3.38µs  min=1.09µs  med=2.62µs  max=4.1ms    p(90)=4.06µs  p(95)=4.72µs   p(99.9)=32.72µs 
     http_req_connecting............: avg=484ns   min=0s      med=0s      max=4.05ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=29.92ms min=1.82ms  med=29.07ms max=274.61ms p(90)=42.53ms p(95)=46.9ms   p(99.9)=70.85ms 
       { expected_response:true }...: avg=29.92ms min=1.82ms  med=29.07ms max=274.61ms p(90)=42.53ms p(95)=46.9ms   p(99.9)=70.85ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 199124
     http_req_receiving.............: avg=69.51µs min=26.97µs med=56.5µs  max=141.44ms p(90)=89.88µs p(95)=104.49µs p(99.9)=804.88µs
     http_req_sending...............: avg=22.39µs min=4.72µs  med=11.08µs max=128.38ms p(90)=16.36µs p(95)=19.86µs  p(99.9)=776.08µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=29.82ms min=1.77ms  med=28.99ms max=264.92ms p(90)=42.45ms p(95)=46.81ms  p(99.9)=70.58ms 
     http_reqs......................: 199124  1655.977965/s
     iteration_duration.............: avg=30.13ms min=3.82ms  med=29.28ms max=308.15ms p(90)=42.73ms p(95)=47.1ms   p(99.9)=71.42ms 
     iterations.....................: 199024  1655.146333/s
     success_rate...................: 100.00% ✓ 199024      ✗ 0     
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

     checks.........................: 100.00% ✓ 551496      ✗ 0     
     data_received..................: 16 GB   134 MB/s
     data_sent......................: 221 MB  1.8 MB/s
     http_req_blocked...............: avg=2.88µs  min=902ns   med=2.04µs  max=3.8ms    p(90)=3.48µs  p(95)=4.16µs   p(99.9)=26.42µs 
     http_req_connecting............: avg=524ns   min=0s      med=0s      max=3.77ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.42ms min=1.87ms  med=31.48ms max=312.73ms p(90)=47.56ms p(95)=52.6ms   p(99.9)=75.49ms 
       { expected_response:true }...: avg=32.42ms min=1.87ms  med=31.48ms max=312.73ms p(90)=47.56ms p(95)=52.6ms   p(99.9)=75.49ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 183932
     http_req_receiving.............: avg=68.32µs min=27.29µs med=57.89µs max=88.78ms  p(90)=92.55µs p(95)=106.96µs p(99.9)=692.83µs
     http_req_sending...............: avg=19.79µs min=4.56µs  med=9.69µs  max=69.89ms  p(90)=15.51µs p(95)=19.04µs  p(99.9)=732.77µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.33ms min=1.79ms  med=31.4ms  max=312.5ms  p(90)=47.48ms p(95)=52.51ms  p(99.9)=75.19ms 
     http_reqs......................: 183932  1529.590061/s
     iteration_duration.............: avg=32.63ms min=3.51ms  med=31.68ms max=327.62ms p(90)=47.76ms p(95)=52.79ms  p(99.9)=75.87ms 
     iterations.....................: 183832  1528.758455/s
     success_rate...................: 100.00% ✓ 183832      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 375831      ✗ 0     
     data_received..................: 11 GB   91 MB/s
     data_sent......................: 151 MB  1.3 MB/s
     http_req_blocked...............: avg=4.67µs  min=1.07µs  med=2.6µs   max=8.11ms   p(90)=4.02µs  p(95)=4.65µs   p(99.9)=38.14µs 
     http_req_connecting............: avg=1.75µs  min=0s      med=0s      max=8.08ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=47.64ms min=2ms     med=43.02ms max=297.09ms p(90)=66.07ms p(95)=73.89ms  p(99.9)=139.29ms
       { expected_response:true }...: avg=47.64ms min=2ms     med=43.02ms max=297.09ms p(90)=66.07ms p(95)=73.89ms  p(99.9)=139.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 125377
     http_req_receiving.............: avg=68.57µs min=27.74µs med=59.3µs  max=35.76ms  p(90)=90.12µs p(95)=101.92µs p(99.9)=631.33µs
     http_req_sending...............: avg=20.13µs min=5.14µs  med=11.47µs max=139.74ms p(90)=16.34µs p(95)=18.75µs  p(99.9)=669.86µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.55ms min=1.91ms  med=42.94ms max=292.78ms p(90)=65.99ms p(95)=73.77ms  p(99.9)=139.16ms
     http_reqs......................: 125377  1042.11204/s
     iteration_duration.............: avg=47.89ms min=10.9ms  med=43.23ms max=309.29ms p(90)=66.28ms p(95)=74.13ms  p(99.9)=140.1ms 
     iterations.....................: 125277  1041.280858/s
     success_rate...................: 100.00% ✓ 125277      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.f5a9ce3e)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 213177    ✗ 0    
     data_received..................: 6.2 GB  52 MB/s
     data_sent......................: 86 MB   709 kB/s
     http_req_blocked...............: avg=4.42µs  min=1.1µs   med=2.9µs   max=4.01ms   p(90)=4.28µs   p(95)=4.79µs   p(99.9)=44.59µs 
     http_req_connecting............: avg=1.32µs  min=0s      med=0s      max=3.97ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=84.08ms min=3.73ms  med=82.84ms max=328.91ms p(90)=108.1ms  p(95)=115.87ms p(99.9)=151.5ms 
       { expected_response:true }...: avg=84.08ms min=3.73ms  med=82.84ms max=328.91ms p(90)=108.1ms  p(95)=115.87ms p(99.9)=151.5ms 
     http_req_failed................: 0.00%   ✓ 0         ✗ 71159
     http_req_receiving.............: avg=78.28µs min=27.99µs med=73.69µs max=43.11ms  p(90)=103.18µs p(95)=115.2µs  p(99.9)=526.29µs
     http_req_sending...............: avg=21.66µs min=5.02µs  med=14.47µs max=150.14ms p(90)=19.3µs   p(95)=21.06µs  p(99.9)=484.04µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=83.98ms min=3.68ms  med=82.75ms max=328.39ms p(90)=108ms    p(95)=115.76ms p(99.9)=150.81ms
     http_reqs......................: 71159   590.47706/s
     iteration_duration.............: avg=84.44ms min=25.28ms med=83.11ms max=338.42ms p(90)=108.35ms p(95)=116.11ms p(99.9)=154.5ms 
     iterations.....................: 71059   589.64726/s
     success_rate...................: 100.00% ✓ 71059     ✗ 0    
     vus............................: 50      min=50      max=50 
     vus_max........................: 50      min=50      max=50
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

     checks.........................: 100.00% ✓ 184971     ✗ 0    
     data_received..................: 5.4 GB  45 MB/s
     data_sent......................: 74 MB   615 kB/s
     http_req_blocked...............: avg=4.6µs   min=1.14µs  med=3µs     max=3.71ms   p(90)=4.41µs   p(95)=4.98µs   p(99.9)=45.98µs 
     http_req_connecting............: avg=1.4µs   min=0s      med=0s      max=3.67ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=96.94ms min=4.04ms  med=96.34ms max=320.94ms p(90)=119.6ms  p(95)=126.59ms p(99.9)=161.54ms
       { expected_response:true }...: avg=96.94ms min=4.04ms  med=96.34ms max=320.94ms p(90)=119.6ms  p(95)=126.59ms p(99.9)=161.54ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61757
     http_req_receiving.............: avg=79.53µs min=29.05µs med=68.2µs  max=110.53ms p(90)=100.2µs  p(95)=112.18µs p(99.9)=535.6µs 
     http_req_sending...............: avg=22.04µs min=5.3µs   med=13.4µs  max=108.68ms p(90)=18.83µs  p(95)=20.71µs  p(99.9)=548.11µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=96.83ms min=3.96ms  med=96.25ms max=319.96ms p(90)=119.51ms p(95)=126.49ms p(99.9)=161.1ms 
     http_reqs......................: 61757   512.324114/s
     iteration_duration.............: avg=97.32ms min=14.02ms med=96.6ms  max=331.36ms p(90)=119.86ms p(95)=126.85ms p(99.9)=163.44ms
     iterations.....................: 61657   511.494533/s
     success_rate...................: 100.00% ✓ 61657      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 141939     ✗ 0    
     data_received..................: 4.2 GB  34 MB/s
     data_sent......................: 57 MB   472 kB/s
     http_req_blocked...............: avg=4.96µs   min=1.11µs  med=2.74µs   max=3.72ms   p(90)=4.05µs   p(95)=4.6µs    p(99.9)=256.89µs
     http_req_connecting............: avg=1.96µs   min=0s      med=0s       max=3.68ms   p(90)=0s       p(95)=0s       p(99.9)=158.67µs
     http_req_duration..............: avg=126.36ms min=4.96ms  med=120.65ms max=348.7ms  p(90)=141.29ms p(95)=152.76ms p(99.9)=315.35ms
       { expected_response:true }...: avg=126.36ms min=4.96ms  med=120.65ms max=348.7ms  p(90)=141.29ms p(95)=152.76ms p(99.9)=315.35ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 47413
     http_req_receiving.............: avg=73.78µs  min=30.93µs med=66.3µs   max=9.02ms   p(90)=97.75µs  p(95)=108.5µs  p(99.9)=552.13µs
     http_req_sending...............: avg=26.92µs  min=4.95µs  med=12.97µs  max=162.02ms p(90)=18.07µs  p(95)=19.88µs  p(99.9)=560.68µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=126.26ms min=4.85ms  med=120.56ms max=348.61ms p(90)=141.19ms p(95)=152.62ms p(99.9)=315.25ms
     http_reqs......................: 47413   392.759388/s
     iteration_duration.............: avg=126.85ms min=24.12ms med=120.88ms max=348.91ms p(90)=141.58ms p(95)=153.19ms p(99.9)=315.55ms
     iterations.....................: 47313   391.931009/s
     success_rate...................: 100.00% ✓ 47313      ✗ 0    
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

     checks.........................: 100.00% ✓ 100887     ✗ 0    
     data_received..................: 3.0 GB  24 MB/s
     data_sent......................: 41 MB   335 kB/s
     http_req_blocked...............: avg=6.8µs    min=1.24µs  med=3.51µs   max=3.64ms   p(90)=4.91µs   p(95)=5.52µs   p(99.9)=1.66ms  
     http_req_connecting............: avg=3.01µs   min=0s      med=0s       max=3.6ms    p(90)=0s       p(95)=0s       p(99.9)=1.64ms  
     http_req_duration..............: avg=177.69ms min=7.45ms  med=170.01ms max=395.2ms  p(90)=205.32ms p(95)=210.05ms p(99.9)=275.54ms
       { expected_response:true }...: avg=177.69ms min=7.45ms  med=170.01ms max=395.2ms  p(90)=205.32ms p(95)=210.05ms p(99.9)=275.54ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33729
     http_req_receiving.............: avg=91.71µs  min=30.8µs  med=86.51µs  max=60.03ms  p(90)=116.23µs p(95)=126.14µs p(99.9)=542.76µs
     http_req_sending...............: avg=26.76µs  min=5.42µs  med=17.11µs  max=94.68ms  p(90)=21.42µs  p(95)=23.21µs  p(99.9)=434.66µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=177.57ms min=7.36ms  med=169.9ms  max=394.93ms p(90)=205.21ms p(95)=209.92ms p(99.9)=275.4ms 
     http_reqs......................: 33729   278.856458/s
     iteration_duration.............: avg=178.5ms  min=21.06ms med=171.49ms max=403.17ms p(90)=205.62ms p(95)=210.39ms p(99.9)=279.82ms
     iterations.....................: 33629   278.029703/s
     success_rate...................: 100.00% ✓ 33629      ✗ 0    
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

