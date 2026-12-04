## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-aot-11 | 16.8.0 | 5,622 | 5,645 | 5,611 | 0.3% | 85 MB | 15.4 KB |  |
| nitro-router | 16.8.0-rc.1 | 5,604 | 5,636 | 5,592 | 0.3% | 129 MB | 23.5 KB |  |
| fusion-net-11 | 16.8.0 | 5,589 | 5,656 | 5,580 | 0.6% | 343 MB | 62.9 KB |  |
| fusion-fed-net-11 | 16.8.0 | 5,579 | 5,589 | 5,526 | 0.5% | 332 MB | 61.0 KB |  |
| fusion-fed-aot-11 | 16.8.0 | 5,569 | 5,594 | 5,541 | 0.3% | 81 MB | 14.9 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 5,565 | 5,597 | 5,496 | 0.7% | 130 MB | 23.9 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,006 | 5,028 | 5,000 | 0.2% | 2,314 MB | 473.3 KB |  |
| hive-router-nightly | v0.3.25-nightly.c8e89a46 | 4,676 | 4,710 | 4,660 | 0.4% | 97 MB | 21.3 KB |  |
| hive-router | v0.3.21 | 4,560 | 4,582 | 4,514 | 0.6% | 90 MB | 20.3 KB |  |
| grafbase | 0.53.5 | 1,834 | 1,835 | 1,831 | 0.1% | 114 MB | 63.4 KB |  |
| caliban | 3.2.1 | 1,592 | 1,594 | 1,591 | 0.1% | 6,113 MB | 3,931.7 KB |  |
| cosmo | 0.378.1 | 1,490 | 1,492 | 1,489 | 0.1% | 168 MB | 115.7 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 623 | 624 | 620 | 0.3% | 2,596 MB | 4,267.5 KB |  |
| apollo-router | v2.19.1 | 535 | 535 | 534 | 0.1% | 177 MB | 339.2 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.15a30865 | 494 | 495 | 494 | 0.1% | 190 MB | 394.4 KB |  |
| hive-gateway | 2.15.10 | 297 | 298 | 296 | 0.2% | 3,350 MB | 11,550.8 KB |  |
| apollo-gateway | 2.14.4 | 277 | 277 | 276 | 0.2% | 2,135 MB | 7,893.6 KB |  |


### Details

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2025906     ✗ 0     
     data_received..................: 59 GB   492 MB/s
     data_sent......................: 812 MB  6.8 MB/s
     http_req_blocked...............: avg=2.51µs  min=772ns    med=1.87µs max=6.53ms   p(90)=2.98µs  p(95)=3.58µs   p(99.9)=28.73µs
     http_req_connecting............: avg=132ns   min=0s       med=0s     max=3.86ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.68ms  min=781.89µs med=7.74ms max=302.27ms p(90)=14.02ms p(95)=17.23ms  p(99.9)=29.89ms
       { expected_response:true }...: avg=8.68ms  min=781.89µs med=7.74ms max=302.27ms p(90)=14.02ms p(95)=17.23ms  p(99.9)=29.89ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 675402
     http_req_receiving.............: avg=91.65µs min=24.62µs  med=44.8µs max=33.99ms  p(90)=84.33µs p(95)=181.83µs p(99.9)=6.32ms 
     http_req_sending...............: avg=42.45µs min=4.27µs   med=7.93µs max=182.45ms p(90)=13.4µs  p(95)=96.12µs  p(99.9)=4.98ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.54ms  min=709.7µs  med=7.63ms max=301.96ms p(90)=13.78ms p(95)=16.94ms  p(99.9)=29.52ms
     http_reqs......................: 675402  5622.957436/s
     iteration_duration.............: avg=8.87ms  min=904.55µs med=7.92ms max=339.55ms p(90)=14.23ms p(95)=17.46ms  p(99.9)=30.27ms
     iterations.....................: 675302  5622.124901/s
     success_rate...................: 100.00% ✓ 675302      ✗ 0     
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

     checks.........................: 100.00% ✓ 2018994     ✗ 0     
     data_received..................: 59 GB   490 MB/s
     data_sent......................: 809 MB  6.7 MB/s
     http_req_blocked...............: avg=3.11µs  min=912ns    med=2.29µs  max=9.98ms   p(90)=3.45µs  p(95)=4.08µs   p(99.9)=31µs   
     http_req_connecting............: avg=366ns   min=0s       med=0s      max=8.7ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.7ms   min=747.96µs med=7.73ms  max=273.79ms p(90)=14.13ms p(95)=17.52ms  p(99.9)=30.07ms
       { expected_response:true }...: avg=8.7ms   min=747.96µs med=7.73ms  max=273.79ms p(90)=14.13ms p(95)=17.52ms  p(99.9)=30.07ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 673098
     http_req_receiving.............: avg=95.11µs min=23.28µs  med=46.52µs max=139.48ms p(90)=86.37µs p(95)=191.38µs p(99.9)=6.22ms 
     http_req_sending...............: avg=43.49µs min=4.14µs   med=8.35µs  max=155ms    p(90)=13.77µs p(95)=100.34µs p(99.9)=5.1ms  
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.57ms  min=706.11µs med=7.63ms  max=270.1ms  p(90)=13.88ms p(95)=17.23ms  p(99.9)=29.51ms
     http_reqs......................: 673098  5604.431338/s
     iteration_duration.............: avg=8.9ms   min=1.11ms   med=7.92ms  max=298.05ms p(90)=14.34ms p(95)=17.73ms  p(99.9)=30.4ms 
     iterations.....................: 672998  5603.598706/s
     success_rate...................: 100.00% ✓ 672998      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2013702     ✗ 0     
     data_received..................: 59 GB   489 MB/s
     data_sent......................: 807 MB  6.7 MB/s
     http_req_blocked...............: avg=2.45µs  min=742ns    med=1.89µs  max=11.24ms  p(90)=2.95µs  p(95)=3.55µs   p(99.9)=26.74µs
     http_req_connecting............: avg=136ns   min=0s       med=0s      max=3.89ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.73ms  min=754.9µs  med=7.78ms  max=279.96ms p(90)=14.08ms p(95)=17.29ms  p(99.9)=29.81ms
       { expected_response:true }...: avg=8.73ms  min=754.9µs  med=7.78ms  max=279.96ms p(90)=14.08ms p(95)=17.29ms  p(99.9)=29.81ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 671334
     http_req_receiving.............: avg=93.88µs min=23.97µs  med=46.16µs max=164.31ms p(90)=86.11µs p(95)=184.53µs p(99.9)=6.44ms 
     http_req_sending...............: avg=41.7µs  min=4.37µs   med=7.98µs  max=113.94ms p(90)=13.44µs p(95)=95.8µs   p(99.9)=5.03ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.59ms  min=703.63µs med=7.68ms  max=279.74ms p(90)=13.84ms p(95)=17ms     p(99.9)=29.31ms
     http_reqs......................: 671334  5589.520067/s
     iteration_duration.............: avg=8.92ms  min=1.08ms   med=7.97ms  max=291.25ms p(90)=14.29ms p(95)=17.5ms   p(99.9)=30.12ms
     iterations.....................: 671234  5588.687468/s
     success_rate...................: 100.00% ✓ 671234      ✗ 0     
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

     checks.........................: 100.00% ✓ 2009922     ✗ 0     
     data_received..................: 59 GB   488 MB/s
     data_sent......................: 805 MB  6.7 MB/s
     http_req_blocked...............: avg=5.23µs  min=801ns    med=1.88µs  max=65.64ms  p(90)=2.99µs  p(95)=3.63µs   p(99.9)=29.75µs
     http_req_connecting............: avg=2.92µs  min=0s       med=0s      max=65.48ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.74ms  min=755.1µs  med=7.77ms  max=220.68ms p(90)=14.12ms p(95)=17.4ms   p(99.9)=30.29ms
       { expected_response:true }...: avg=8.74ms  min=755.1µs  med=7.77ms  max=220.68ms p(90)=14.12ms p(95)=17.4ms   p(99.9)=30.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 670074
     http_req_receiving.............: avg=96.21µs min=25.1µs   med=47.06µs max=23.17ms  p(90)=88.69µs p(95)=185.56µs p(99.9)=6.59ms 
     http_req_sending...............: avg=45.19µs min=4.29µs   med=8.31µs  max=81.76ms  p(90)=14.16µs p(95)=98.21µs  p(99.9)=5.43ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.6ms   min=703.61µs med=7.67ms  max=200.9ms  p(90)=13.87ms p(95)=17.11ms  p(99.9)=29.76ms
     http_reqs......................: 670074  5579.270133/s
     iteration_duration.............: avg=8.94ms  min=1.15ms   med=7.96ms  max=288.15ms p(90)=14.32ms p(95)=17.62ms  p(99.9)=30.57ms
     iterations.....................: 669974  5578.437498/s
     success_rate...................: 100.00% ✓ 669974      ✗ 0     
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

     checks.........................: 100.00% ✓ 2006535     ✗ 0     
     data_received..................: 59 GB   487 MB/s
     data_sent......................: 804 MB  6.7 MB/s
     http_req_blocked...............: avg=2.45µs  min=791ns    med=1.9µs   max=5.78ms   p(90)=2.99µs  p(95)=3.61µs   p(99.9)=27.33µs
     http_req_connecting............: avg=147ns   min=0s       med=0s      max=3.87ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.76ms  min=783.64µs med=7.82ms  max=260.81ms p(90)=14.09ms p(95)=17.26ms  p(99.9)=29.86ms
       { expected_response:true }...: avg=8.76ms  min=783.64µs med=7.82ms  max=260.81ms p(90)=14.09ms p(95)=17.26ms  p(99.9)=29.86ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 668945
     http_req_receiving.............: avg=93.64µs min=23.16µs  med=45.56µs max=155.78ms p(90)=85.94µs p(95)=182.61µs p(99.9)=6.42ms 
     http_req_sending...............: avg=42.51µs min=4.23µs   med=8.02µs  max=128.8ms  p(90)=13.65µs p(95)=97.52µs  p(99.9)=5.08ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.63ms  min=739.09µs med=7.71ms  max=255.18ms p(90)=13.85ms p(95)=16.97ms  p(99.9)=29.42ms
     http_reqs......................: 668945  5569.397154/s
     iteration_duration.............: avg=8.96ms  min=1.17ms   med=8ms     max=277.69ms p(90)=14.3ms  p(95)=17.49ms  p(99.9)=30.16ms
     iterations.....................: 668845  5568.564589/s
     success_rate...................: 100.00% ✓ 668845      ✗ 0     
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

     checks.........................: 100.00% ✓ 2005056     ✗ 0     
     data_received..................: 59 GB   487 MB/s
     data_sent......................: 804 MB  6.7 MB/s
     http_req_blocked...............: avg=2.43µs  min=792ns    med=1.91µs max=6.35ms   p(90)=2.96µs  p(95)=3.54µs   p(99.9)=25.99µs
     http_req_connecting............: avg=143ns   min=0s       med=0s     max=4.12ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.77ms  min=799.72µs med=7.83ms max=273.76ms p(90)=14.07ms p(95)=17.35ms  p(99.9)=29.84ms
       { expected_response:true }...: avg=8.77ms  min=799.72µs med=7.83ms max=273.76ms p(90)=14.07ms p(95)=17.35ms  p(99.9)=29.84ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 668452
     http_req_receiving.............: avg=93.5µs  min=25.15µs  med=46.2µs max=173.16ms p(90)=84.75µs p(95)=183.34µs p(99.9)=6.32ms 
     http_req_sending...............: avg=42.78µs min=4.44µs   med=8.19µs max=173.11ms p(90)=13.64µs p(95)=97.57µs  p(99.9)=4.89ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.63ms  min=729.53µs med=7.72ms max=273.31ms p(90)=13.83ms p(95)=17.06ms  p(99.9)=29.34ms
     http_reqs......................: 668452  5565.306512/s
     iteration_duration.............: avg=8.96ms  min=1.12ms   med=8.02ms max=305.73ms p(90)=14.28ms p(95)=17.57ms  p(99.9)=30.13ms
     iterations.....................: 668352  5564.473946/s
     success_rate...................: 100.00% ✓ 668352      ✗ 0     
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

     checks.........................: 100.00% ✓ 1803588     ✗ 0     
     data_received..................: 53 GB   438 MB/s
     data_sent......................: 723 MB  6.0 MB/s
     http_req_blocked...............: avg=3.17µs   min=972ns    med=2.56µs max=6.5ms    p(90)=3.91µs  p(95)=4.58µs   p(99.9)=33.24µs
     http_req_connecting............: avg=157ns    min=0s       med=0s     max=4.08ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.76ms   min=809.63µs med=8.81ms max=283.48ms p(90)=15.76ms p(95)=19.14ms  p(99.9)=32.41ms
       { expected_response:true }...: avg=9.76ms   min=809.63µs med=8.81ms max=283.48ms p(90)=15.76ms p(95)=19.14ms  p(99.9)=32.41ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 601296
     http_req_receiving.............: avg=104.75µs min=25.25µs  med=48.8µs max=109.12ms p(90)=93.94µs p(95)=218.7µs  p(99.9)=6.74ms 
     http_req_sending...............: avg=45.37µs  min=4.54µs   med=9.31µs max=197.9ms  p(90)=15.77µs p(95)=113.09µs p(99.9)=5.09ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.61ms   min=737.95µs med=8.68ms max=273.91ms p(90)=15.51ms p(95)=18.85ms  p(99.9)=32ms   
     http_reqs......................: 601296  5006.122328/s
     iteration_duration.............: avg=9.96ms   min=1.23ms   med=9ms    max=296.67ms p(90)=15.98ms p(95)=19.37ms  p(99.9)=32.69ms
     iterations.....................: 601196  5005.289772/s
     success_rate...................: 100.00% ✓ 601196      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1684842     ✗ 0     
     data_received..................: 49 GB   409 MB/s
     data_sent......................: 675 MB  5.6 MB/s
     http_req_blocked...............: avg=3.37µs   min=992ns    med=2.69µs  max=5.85ms   p(90)=4.19µs   p(95)=4.95µs   p(99.9)=41.28µs
     http_req_connecting............: avg=169ns    min=0s       med=0s      max=3.79ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=10.46ms  min=951.83µs med=9.6ms   max=286.94ms p(90)=15.42ms  p(95)=19.27ms  p(99.9)=31.31ms
       { expected_response:true }...: avg=10.46ms  min=951.83µs med=9.6ms   max=286.94ms p(90)=15.42ms  p(95)=19.27ms  p(99.9)=31.31ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 561714
     http_req_receiving.............: avg=104.87µs min=25.96µs  med=51.42µs max=147.64ms p(90)=103.58µs p(95)=222.18µs p(99.9)=6.72ms 
     http_req_sending...............: avg=47.94µs  min=4.62µs   med=9.74µs  max=130.64ms p(90)=17.35µs  p(95)=118.31µs p(99.9)=5.08ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=10.3ms   min=860.03µs med=9.5ms   max=256.5ms  p(90)=15.12ms  p(95)=18.94ms  p(99.9)=30.72ms
     http_reqs......................: 561714  4676.106298/s
     iteration_duration.............: avg=10.67ms  min=1.59ms   med=9.8ms   max=296.79ms p(90)=15.65ms  p(95)=19.51ms  p(99.9)=31.6ms 
     iterations.....................: 561614  4675.273827/s
     success_rate...................: 100.00% ✓ 561614      ✗ 0     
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

     checks.........................: 100.00% ✓ 1643247     ✗ 0     
     data_received..................: 48 GB   399 MB/s
     data_sent......................: 658 MB  5.5 MB/s
     http_req_blocked...............: avg=3.13µs  min=942ns    med=2.55µs  max=5.6ms    p(90)=3.91µs   p(95)=4.61µs   p(99.9)=37.43µs
     http_req_connecting............: avg=155ns   min=0s       med=0s      max=3.33ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=10.74ms min=940.13µs med=10.13ms max=261.21ms p(90)=15.19ms  p(95)=18.63ms  p(99.9)=29.82ms
       { expected_response:true }...: avg=10.74ms min=940.13µs med=10.13ms max=261.21ms p(90)=15.19ms  p(95)=18.63ms  p(99.9)=29.82ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 547849
     http_req_receiving.............: avg=98.31µs min=25.07µs  med=51.57µs max=160.27ms p(90)=101.01µs p(95)=215.42µs p(99.9)=5.59ms 
     http_req_sending...............: avg=45.12µs min=4.53µs   med=9.32µs  max=193.85ms p(90)=16.09µs  p(95)=114.28µs p(99.9)=4.64ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=10.59ms min=882.98µs med=10.03ms max=260.67ms p(90)=14.92ms  p(95)=18.35ms  p(99.9)=29.4ms 
     http_reqs......................: 547849  4560.560096/s
     iteration_duration.............: avg=10.94ms min=1.46ms   med=10.31ms max=290.05ms p(90)=15.41ms  p(95)=18.86ms  p(99.9)=30.12ms
     iterations.....................: 547749  4559.727648/s
     success_rate...................: 100.00% ✓ 547749      ✗ 0     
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

     checks.........................: 100.00% ✓ 661689      ✗ 0     
     data_received..................: 19 GB   161 MB/s
     data_sent......................: 265 MB  2.2 MB/s
     http_req_blocked...............: avg=3.18µs  min=832ns  med=2.27µs  max=4.01ms   p(90)=4.32µs   p(95)=5.33µs   p(99.9)=34.31µs
     http_req_connecting............: avg=417ns   min=0s     med=0s      max=3.98ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=26.96ms min=1.89ms med=26.35ms max=290.64ms p(90)=34.98ms  p(95)=37.78ms  p(99.9)=51.92ms
       { expected_response:true }...: avg=26.96ms min=1.89ms med=26.35ms max=290.64ms p(90)=34.98ms  p(95)=37.78ms  p(99.9)=51.92ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 220663
     http_req_receiving.............: avg=81.54µs min=26.3µs med=56.22µs max=149.97ms p(90)=115.54µs p(95)=176.14µs p(99.9)=1.32ms 
     http_req_sending...............: avg=32.09µs min=4.55µs med=9.68µs  max=212.65ms p(90)=21.28µs  p(95)=95.06µs  p(99.9)=1.3ms  
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=26.85ms min=1.83ms med=26.24ms max=289.9ms  p(90)=34.86ms  p(95)=37.66ms  p(99.9)=51.57ms
     http_reqs......................: 220663  1834.784937/s
     iteration_duration.............: avg=27.19ms min=7.3ms  med=26.56ms max=309.4ms  p(90)=35.19ms  p(95)=38ms     p(99.9)=52.19ms
     iterations.....................: 220563  1833.95345/s
     success_rate...................: 100.00% ✓ 220563      ✗ 0     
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

     checks.........................: 100.00% ✓ 574122      ✗ 0     
     data_received..................: 17 GB   139 MB/s
     data_sent......................: 230 MB  1.9 MB/s
     http_req_blocked...............: avg=3.5µs   min=902ns   med=2.68µs  max=3.91ms   p(90)=4.5µs   p(95)=5.26µs   p(99.9)=34.74µs 
     http_req_connecting............: avg=495ns   min=0s      med=0s      max=3.87ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=31.1ms  min=2.01ms  med=30.27ms max=291.38ms p(90)=43.89ms p(95)=48.36ms  p(99.9)=72.56ms 
       { expected_response:true }...: avg=31.1ms  min=2.01ms  med=30.27ms max=291.38ms p(90)=43.89ms p(95)=48.36ms  p(99.9)=72.56ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 191474
     http_req_receiving.............: avg=72.81µs min=25.85µs med=59.23µs max=127.84ms p(90)=99.3µs  p(95)=117.88µs p(99.9)=831.45µs
     http_req_sending...............: avg=22.91µs min=4.93µs  med=11.88µs max=186.12ms p(90)=19.82µs p(95)=23.98µs  p(99.9)=796.5µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=31.01ms min=1.94ms  med=30.18ms max=291.17ms p(90)=43.79ms p(95)=48.26ms  p(99.9)=72.28ms 
     http_reqs......................: 191474  1592.119295/s
     iteration_duration.............: avg=31.34ms min=4.98ms  med=30.49ms max=299.94ms p(90)=44.1ms  p(95)=48.58ms  p(99.9)=72.98ms 
     iterations.....................: 191374  1591.287789/s
     success_rate...................: 100.00% ✓ 191374      ✗ 0     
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

     checks.........................: 100.00% ✓ 537555      ✗ 0     
     data_received..................: 16 GB   130 MB/s
     data_sent......................: 215 MB  1.8 MB/s
     http_req_blocked...............: avg=2.92µs  min=862ns   med=2.08µs  max=4.17ms   p(90)=3.54µs  p(95)=4.21µs   p(99.9)=29.83µs 
     http_req_connecting............: avg=528ns   min=0s      med=0s      max=4.13ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.26ms min=2.04ms  med=32.4ms  max=285.04ms p(90)=47.98ms p(95)=52.92ms  p(99.9)=77.04ms 
       { expected_response:true }...: avg=33.26ms min=2.04ms  med=32.4ms  max=285.04ms p(90)=47.98ms p(95)=52.92ms  p(99.9)=77.04ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 179285
     http_req_receiving.............: avg=67.3µs  min=25.32µs med=56.8µs  max=82.82ms  p(90)=92.49µs p(95)=107.22µs p(99.9)=706.29µs
     http_req_sending...............: avg=20.22µs min=4.56µs  med=9.65µs  max=105.42ms p(90)=15.64µs p(95)=19.3µs   p(99.9)=734.52µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.17ms min=1.98ms  med=32.31ms max=284.81ms p(90)=47.89ms p(95)=52.83ms  p(99.9)=76.96ms 
     http_reqs......................: 179285  1490.689273/s
     iteration_duration.............: avg=33.47ms min=3.73ms  med=32.6ms  max=295.07ms p(90)=48.16ms p(95)=53.12ms  p(99.9)=77.43ms 
     iterations.....................: 179185  1489.857809/s
     success_rate...................: 100.00% ✓ 179185      ✗ 0     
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

     checks.........................: 100.00% ✓ 225138     ✗ 0    
     data_received..................: 6.6 GB  55 MB/s
     data_sent......................: 90 MB   749 kB/s
     http_req_blocked...............: avg=4.69µs  min=1.19µs  med=3.22µs  max=4.09ms   p(90)=4.67µs   p(95)=5.3µs    p(99.9)=44.43µs 
     http_req_connecting............: avg=1.23µs  min=0s      med=0s      max=4.05ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=79.61ms min=3.42ms  med=76.87ms max=322.84ms p(90)=96.34ms  p(95)=106.16ms p(99.9)=194.89ms
       { expected_response:true }...: avg=79.61ms min=3.42ms  med=76.87ms max=322.84ms p(90)=96.34ms  p(95)=106.16ms p(99.9)=194.89ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 75146
     http_req_receiving.............: avg=83.24µs min=30.07µs med=72.73µs max=162.76ms p(90)=106.28µs p(95)=119.19µs p(99.9)=622.5µs 
     http_req_sending...............: avg=20.02µs min=5.14µs  med=14.06µs max=81.5ms   p(90)=19.97µs  p(95)=22.18µs  p(99.9)=578.29µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=79.51ms min=3.33ms  med=76.78ms max=322.31ms p(90)=96.22ms  p(95)=106.04ms p(99.9)=194.7ms 
     http_reqs......................: 75146   623.756024/s
     iteration_duration.............: avg=79.95ms min=10.18ms med=77.12ms max=332.21ms p(90)=96.59ms  p(95)=106.41ms p(99.9)=196.19ms
     iterations.....................: 75046   622.925965/s
     success_rate...................: 100.00% ✓ 75046      ✗ 0    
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

     checks.........................: 100.00% ✓ 193293     ✗ 0    
     data_received..................: 5.6 GB  47 MB/s
     data_sent......................: 78 MB   643 kB/s
     http_req_blocked...............: avg=4.65µs  min=1.25µs  med=3.48µs  max=3.15ms   p(90)=5.01µs   p(95)=5.61µs   p(99.9)=47.62µs 
     http_req_connecting............: avg=922ns   min=0s      med=0s      max=3.12ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=92.73ms min=4.4ms   med=90.81ms max=301.52ms p(90)=125.03ms p(95)=134.92ms p(99.9)=175.91ms
       { expected_response:true }...: avg=92.73ms min=4.4ms   med=90.81ms max=301.52ms p(90)=125.03ms p(95)=134.92ms p(99.9)=175.91ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 64531
     http_req_receiving.............: avg=82.68µs min=30.12µs med=75.2µs  max=111.12ms p(90)=105.91µs p(95)=117.82µs p(99.9)=565.9µs 
     http_req_sending...............: avg=22.27µs min=5.92µs  med=15.97µs max=71.39ms  p(90)=21.15µs  p(95)=23.11µs  p(99.9)=564.74µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=92.63ms min=4.33ms  med=90.71ms max=300.69ms p(90)=124.93ms p(95)=134.82ms p(99.9)=175.07ms
     http_reqs......................: 64531   535.17137/s
     iteration_duration.............: avg=93.13ms min=22.48ms med=91.1ms  max=324.46ms p(90)=125.29ms p(95)=135.21ms p(99.9)=177.52ms
     iterations.....................: 64431   534.342045/s
     success_rate...................: 100.00% ✓ 64431      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.15a30865)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 178650     ✗ 0    
     data_received..................: 5.2 GB  43 MB/s
     data_sent......................: 72 MB   594 kB/s
     http_req_blocked...............: avg=7.61µs   min=1.06µs  med=2.57µs  max=9.62ms   p(90)=3.95µs   p(95)=4.47µs   p(99.9)=46.06µs 
     http_req_connecting............: avg=4.65µs   min=0s      med=0s      max=9.58ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=100.37ms min=4.5ms   med=98.27ms max=316.08ms p(90)=133.32ms p(95)=144.33ms p(99.9)=192.12ms
       { expected_response:true }...: avg=100.37ms min=4.5ms   med=98.27ms max=316.08ms p(90)=133.32ms p(95)=144.33ms p(99.9)=192.12ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 59650
     http_req_receiving.............: avg=72.63µs  min=27.89µs med=67.25µs max=22.01ms  p(90)=97.83µs  p(95)=110.49µs p(99.9)=425.38µs
     http_req_sending...............: avg=23.64µs  min=4.8µs   med=12.94µs max=149.22ms p(90)=18.58µs  p(95)=20.38µs  p(99.9)=634.47µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=100.28ms min=4.42ms  med=98.19ms max=307.34ms p(90)=133.22ms p(95)=144.23ms p(99.9)=191.69ms
     http_reqs......................: 59650   494.598298/s
     iteration_duration.............: avg=100.78ms min=17.62ms med=98.53ms max=326.93ms p(90)=133.58ms p(95)=144.61ms p(99.9)=193.72ms
     iterations.....................: 59550   493.76913/s
     success_rate...................: 100.00% ✓ 59550      ✗ 0    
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

     checks.........................: 100.00% ✓ 107754     ✗ 0    
     data_received..................: 3.2 GB  26 MB/s
     data_sent......................: 43 MB   358 kB/s
     http_req_blocked...............: avg=5.72µs   min=1.05µs  med=3.01µs   max=4.17ms   p(90)=4.31µs   p(95)=4.87µs   p(99.9)=983.45µs
     http_req_connecting............: avg=2.57µs   min=0s      med=0s       max=4.13ms   p(90)=0s       p(95)=0s       p(99.9)=955.3µs 
     http_req_duration..............: avg=166.4ms  min=5.22ms  med=148.26ms max=812.21ms p(90)=187.26ms p(95)=212.7ms  p(99.9)=678.92ms
       { expected_response:true }...: avg=166.4ms  min=5.22ms  med=148.26ms max=812.21ms p(90)=187.26ms p(95)=212.7ms  p(99.9)=678.92ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 36018
     http_req_receiving.............: avg=90.26µs  min=32.98µs med=85.51µs  max=42.03ms  p(90)=115.72µs p(95)=127.45µs p(99.9)=737.12µs
     http_req_sending...............: avg=31.8µs   min=5.34µs  med=16.44µs  max=124.19ms p(90)=20.7µs   p(95)=22.47µs  p(99.9)=541.32µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=166.28ms min=5.12ms  med=148.14ms max=812.07ms p(90)=187.16ms p(95)=212.59ms p(99.9)=678.84ms
     http_reqs......................: 36018   297.850143/s
     iteration_duration.............: avg=167.11ms min=42.4ms  med=148.58ms max=812.54ms p(90)=187.67ms p(95)=213.69ms p(99.9)=679.16ms
     iterations.....................: 35918   297.023195/s
     success_rate...................: 100.00% ✓ 35918      ✗ 0    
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

     checks.........................: 100.00% ✓ 100539     ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   334 kB/s
     http_req_blocked...............: avg=5.71µs   min=1.12µs  med=3.02µs   max=3.37ms   p(90)=4.32µs   p(95)=4.84µs   p(99.9)=1.14ms  
     http_req_connecting............: avg=2.52µs   min=0s      med=0s       max=3.33ms   p(90)=0s       p(95)=0s       p(99.9)=1.12ms  
     http_req_duration..............: avg=178.31ms min=7.39ms  med=183.31ms max=385.94ms p(90)=191.52ms p(95)=195.16ms p(99.9)=266.55ms
       { expected_response:true }...: avg=178.31ms min=7.39ms  med=183.31ms max=385.94ms p(90)=191.52ms p(95)=195.16ms p(99.9)=266.55ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33613
     http_req_receiving.............: avg=90.39µs  min=30.64µs med=85.07µs  max=74.53ms  p(90)=113.07µs p(95)=123.59µs p(99.9)=478.61µs
     http_req_sending...............: avg=24.79µs  min=5.26µs  med=16.17µs  max=74.48ms  p(90)=20.26µs  p(95)=22.06µs  p(99.9)=503.37µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=178.2ms  min=7.26ms  med=183.2ms  max=385.38ms p(90)=191.4ms  p(95)=195.06ms p(99.9)=266.41ms
     http_reqs......................: 33613   277.944979/s
     iteration_duration.............: avg=179.12ms min=32.37ms med=183.57ms max=393.66ms p(90)=191.79ms p(95)=195.44ms p(99.9)=268.59ms
     iterations.....................: 33513   277.118082/s
     success_rate...................: 100.00% ✓ 33513      ✗ 0    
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

