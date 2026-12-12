## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-fed-aot-11 | 16.8.2 | 6,081 | 6,100 | 6,061 | 0.3% | 81 MB | 13.7 KB |  |
| nitro-router | 16.8.2 | 6,074 | 6,119 | 6,052 | 0.5% | 108 MB | 18.2 KB |  |
| fusion-aot-11 | 16.8.2 | 6,067 | 6,085 | 6,063 | 0.2% | 86 MB | 14.6 KB |  |
| fusion-net-11 | 16.8.2 | 6,033 | 6,067 | 5,981 | 0.6% | 350 MB | 59.4 KB |  |
| nitro-router-fed | 16.8.2 | 5,948 | 5,961 | 5,932 | 0.2% | 103 MB | 17.7 KB |  |
| fusion-fed-net-11 | 16.8.2 | 5,913 | 5,924 | 5,887 | 0.3% | 327 MB | 56.7 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,590 | 5,596 | 5,585 | 0.1% | 2,312 MB | 423.5 KB |  |
| hive-router | v0.3.27 | 5,383 | 5,421 | 5,352 | 0.5% | 82 MB | 15.6 KB |  |
| hive-router-nightly | v0.3.27-nightly.4301bc25 | 5,247 | 5,274 | 5,244 | 0.3% | 81 MB | 15.8 KB |  |
| grafbase | 0.53.5 | 2,023 | 2,047 | 2,005 | 0.7% | 102 MB | 51.5 KB |  |
| caliban | 3.2.1 | 1,684 | 1,690 | 1,683 | 0.2% | 5,934 MB | 3,608.4 KB |  |
| cosmo | 0.382.0 | 1,536 | 1,540 | 1,534 | 0.1% | 177 MB | 118.2 KB |  |
| hive-gateway-router-runtime | 3.0.1 | 612 | 615 | 609 | 0.4% | 2,712 MB | 4,537.5 KB |  |
| apollo-router | v2.19.2 | 558 | 559 | 557 | 0.1% | 179 MB | 329.3 KB |  |
| hive-gateway | 3.0.1 | 322 | 323 | 321 | 0.3% | 3,243 MB | 10,313.2 KB |  |
| apollo-gateway | 2.14.5 | 275 | 277 | 274 | 0.5% | 2,078 MB | 7,737.0 KB |  |
| apollo-router-nightly | — | — | — | — | — | — | — | benchmark run failed |


### Details

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2190633     ✗ 0     
     data_received..................: 64 GB   532 MB/s
     data_sent......................: 878 MB  7.3 MB/s
     http_req_blocked...............: avg=2.35µs  min=761ns    med=1.87µs  max=7.81ms   p(90)=2.82µs  p(95)=3.37µs   p(99.9)=26.48µs
     http_req_connecting............: avg=124ns   min=0s       med=0s      max=3.28ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.01ms  min=628.26µs med=7.08ms  max=261.63ms p(90)=13.42ms p(95)=16.69ms  p(99.9)=29.3ms 
       { expected_response:true }...: avg=8.01ms  min=628.26µs med=7.08ms  max=261.63ms p(90)=13.42ms p(95)=16.69ms  p(99.9)=29.3ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 730311
     http_req_receiving.............: avg=97.18µs min=24.81µs  med=45.78µs max=144.82ms p(90)=79.72µs p(95)=171.36µs p(99.9)=7.12ms 
     http_req_sending...............: avg=43.12µs min=4.31µs   med=7.93µs  max=117.92ms p(90)=12.51µs p(95)=88.75µs  p(99.9)=5.44ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.87ms  min=577.06µs med=6.97ms  max=261.25ms p(90)=13.18ms p(95)=16.39ms  p(99.9)=28.79ms
     http_reqs......................: 730311  6081.320077/s
     iteration_duration.............: avg=8.2ms   min=910.52µs med=7.26ms  max=286.9ms  p(90)=13.63ms p(95)=16.91ms  p(99.9)=29.62ms
     iterations.....................: 730211  6080.487374/s
     success_rate...................: 100.00% ✓ 730211      ✗ 0     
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

     checks.........................: 100.00% ✓ 2188233     ✗ 0     
     data_received..................: 64 GB   532 MB/s
     data_sent......................: 877 MB  7.3 MB/s
     http_req_blocked...............: avg=2.44µs  min=782ns    med=1.84µs  max=9.33ms   p(90)=2.8µs   p(95)=3.33µs   p(99.9)=26.12µs
     http_req_connecting............: avg=128ns   min=0s       med=0s      max=3.47ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.02ms  min=641.9µs  med=7.07ms  max=262.75ms p(90)=13.5ms  p(95)=16.76ms  p(99.9)=29.32ms
       { expected_response:true }...: avg=8.02ms  min=641.9µs  med=7.07ms  max=262.75ms p(90)=13.5ms  p(95)=16.76ms  p(99.9)=29.32ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 729511
     http_req_receiving.............: avg=95.96µs min=24.58µs  med=45.46µs max=192.05ms p(90)=80.29µs p(95)=172.98µs p(99.9)=6.69ms 
     http_req_sending...............: avg=42.38µs min=4.14µs   med=7.81µs  max=218.91ms p(90)=12.45µs p(95)=89.1µs   p(99.9)=5.42ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.88ms  min=589.78µs med=6.97ms  max=262.35ms p(90)=13.25ms p(95)=16.47ms  p(99.9)=28.83ms
     http_reqs......................: 729511  6074.693498/s
     iteration_duration.............: avg=8.21ms  min=907.39µs med=7.26ms  max=276.17ms p(90)=13.7ms  p(95)=16.99ms  p(99.9)=29.65ms
     iterations.....................: 729411  6073.86079/s
     success_rate...................: 100.00% ✓ 729411      ✗ 0     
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

     checks.........................: 100.00% ✓ 2185701     ✗ 0     
     data_received..................: 64 GB   531 MB/s
     data_sent......................: 876 MB  7.3 MB/s
     http_req_blocked...............: avg=2.38µs   min=792ns    med=1.87µs  max=7.06ms   p(90)=2.85µs  p(95)=3.42µs   p(99.9)=27.49µs
     http_req_connecting............: avg=136ns    min=0s       med=0s      max=4.27ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.02ms   min=621.22µs med=7.09ms  max=267.58ms p(90)=13.63ms p(95)=16.77ms  p(99.9)=29.52ms
       { expected_response:true }...: avg=8.02ms   min=621.22µs med=7.09ms  max=267.58ms p(90)=13.63ms p(95)=16.77ms  p(99.9)=29.52ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 728667
     http_req_receiving.............: avg=101.56µs min=25.47µs  med=46.07µs max=81.99ms  p(90)=83.06µs p(95)=175.69µs p(99.9)=7.53ms 
     http_req_sending...............: avg=44.16µs  min=4.36µs   med=7.98µs  max=115.28ms p(90)=12.7µs  p(95)=88.75µs  p(99.9)=5.72ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.88ms   min=567.03µs med=6.98ms  max=267.3ms  p(90)=13.37ms p(95)=16.46ms  p(99.9)=28.88ms
     http_reqs......................: 728667  6067.648213/s
     iteration_duration.............: avg=8.22ms   min=837.34µs med=7.27ms  max=286.36ms p(90)=13.84ms p(95)=17ms     p(99.9)=29.86ms
     iterations.....................: 728567  6066.815508/s
     success_rate...................: 100.00% ✓ 728567      ✗ 0     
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

     checks.........................: 100.00% ✓ 2173260     ✗ 0     
     data_received..................: 63 GB   528 MB/s
     data_sent......................: 871 MB  7.3 MB/s
     http_req_blocked...............: avg=4.37µs   min=842ns    med=2.26µs  max=126.79ms p(90)=3.3µs   p(95)=3.87µs   p(99.9)=31.04µs
     http_req_connecting............: avg=1.57µs   min=0s       med=0s      max=126.75ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.07ms   min=614.36µs med=7.11ms  max=278.01ms p(90)=13.92ms p(95)=16.95ms  p(99.9)=29.74ms
       { expected_response:true }...: avg=8.07ms   min=614.36µs med=7.11ms  max=278.01ms p(90)=13.92ms p(95)=16.95ms  p(99.9)=29.74ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 724520
     http_req_receiving.............: avg=108.73µs min=25.79µs  med=46.97µs max=64.4ms   p(90)=83.57µs p(95)=185.31µs p(99.9)=8.44ms 
     http_req_sending...............: avg=49.91µs  min=4.22µs   med=8.35µs  max=128.74ms p(90)=13.13µs p(95)=93.26µs  p(99.9)=6.58ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.91ms   min=538.82µs med=7ms     max=165.13ms p(90)=13.64ms p(95)=16.6ms   p(99.9)=29.1ms 
     http_reqs......................: 724520  6033.37348/s
     iteration_duration.............: avg=8.27ms   min=853.75µs med=7.3ms   max=313.45ms p(90)=14.13ms p(95)=17.18ms  p(99.9)=30.15ms
     iterations.....................: 724420  6032.540739/s
     success_rate...................: 100.00% ✓ 724420      ✗ 0     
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

     checks.........................: 100.00% ✓ 2142960     ✗ 0     
     data_received..................: 63 GB   521 MB/s
     data_sent......................: 859 MB  7.2 MB/s
     http_req_blocked...............: avg=2.51µs   min=762ns    med=1.99µs max=13.34ms  p(90)=3.04µs  p(95)=3.63µs   p(99.9)=27.95µs
     http_req_connecting............: avg=118ns    min=0s       med=0s     max=3.37ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.19ms   min=684.27µs med=7.25ms max=272.05ms p(90)=13.78ms p(95)=16.92ms  p(99.9)=29.64ms
       { expected_response:true }...: avg=8.19ms   min=684.27µs med=7.25ms max=272.05ms p(90)=13.78ms p(95)=16.92ms  p(99.9)=29.64ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 714420
     http_req_receiving.............: avg=101.08µs min=24.28µs  med=47µs   max=21.57ms  p(90)=84.1µs  p(95)=178.14µs p(99.9)=7.42ms 
     http_req_sending...............: avg=44.8µs   min=4.4µs    med=8.18µs max=110.76ms p(90)=13.1µs  p(95)=90.93µs  p(99.9)=5.78ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.04ms   min=611.14µs med=7.14ms max=271.47ms p(90)=13.52ms p(95)=16.6ms   p(99.9)=28.88ms
     http_reqs......................: 714420  5948.782386/s
     iteration_duration.............: avg=8.39ms   min=894.99µs med=7.44ms max=289.14ms p(90)=13.99ms p(95)=17.14ms  p(99.9)=29.96ms
     iterations.....................: 714320  5947.949713/s
     success_rate...................: 100.00% ✓ 714320      ✗ 0     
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

     checks.........................: 100.00% ✓ 2130114     ✗ 0     
     data_received..................: 62 GB   517 MB/s
     data_sent......................: 854 MB  7.1 MB/s
     http_req_blocked...............: avg=4.13µs   min=851ns    med=2.28µs  max=60.83ms  p(90)=3.41µs  p(95)=4.04µs   p(99.9)=32.07µs
     http_req_connecting............: avg=1.29µs   min=0s       med=0s      max=60.8ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.23ms   min=629.65µs med=7.28ms  max=251.46ms p(90)=14.05ms p(95)=17.15ms  p(99.9)=29.89ms
       { expected_response:true }...: avg=8.23ms   min=629.65µs med=7.28ms  max=251.46ms p(90)=14.05ms p(95)=17.15ms  p(99.9)=29.89ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 710138
     http_req_receiving.............: avg=112.11µs min=23.85µs  med=47.82µs max=119.85ms p(90)=87.73µs p(95)=189.16µs p(99.9)=8.54ms 
     http_req_sending...............: avg=49.03µs  min=4.08µs   med=8.39µs  max=169.38ms p(90)=13.51µs p(95)=94.04µs  p(99.9)=6.36ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.07ms   min=566.39µs med=7.16ms  max=218.71ms p(90)=13.75ms p(95)=16.79ms  p(99.9)=29.29ms
     http_reqs......................: 710138  5913.455383/s
     iteration_duration.............: avg=8.44ms   min=901.02µs med=7.47ms  max=275.99ms p(90)=14.26ms p(95)=17.38ms  p(99.9)=30.23ms
     iterations.....................: 710038  5912.622664/s
     success_rate...................: 100.00% ✓ 710038      ✗ 0     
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

     checks.........................: 100.00% ✓ 2013948     ✗ 0     
     data_received..................: 59 GB   489 MB/s
     data_sent......................: 807 MB  6.7 MB/s
     http_req_blocked...............: avg=2.87µs   min=781ns    med=2µs     max=9.36ms   p(90)=3.25µs  p(95)=3.92µs   p(99.9)=32.18µs
     http_req_connecting............: avg=400ns    min=0s       med=0s      max=8.64ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.73ms   min=664.39µs med=7.65ms  max=258.64ms p(90)=14.46ms p(95)=17.96ms  p(99.9)=30.78ms
       { expected_response:true }...: avg=8.73ms   min=664.39µs med=7.65ms  max=258.64ms p(90)=14.46ms p(95)=17.96ms  p(99.9)=30.78ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 671416
     http_req_receiving.............: avg=103.99µs min=25.2µs   med=46.02µs max=211.23ms p(90)=87.84µs p(95)=196.6µs  p(99.9)=6.83ms 
     http_req_sending...............: avg=43.57µs  min=4.21µs   med=8.32µs  max=82.11ms  p(90)=13.99µs p(95)=101.69µs p(99.9)=5.34ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.58ms   min=613.2µs  med=7.52ms  max=247.95ms p(90)=14.19ms p(95)=17.68ms  p(99.9)=30.22ms
     http_reqs......................: 671416  5590.819011/s
     iteration_duration.............: avg=8.92ms   min=986.12µs med=7.83ms  max=279.34ms p(90)=14.68ms p(95)=18.19ms  p(99.9)=31.1ms 
     iterations.....................: 671316  5589.98632/s
     success_rate...................: 100.00% ✓ 671316      ✗ 0     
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

     checks.........................: 100.00% ✓ 1939605     ✗ 0     
     data_received..................: 57 GB   471 MB/s
     data_sent......................: 777 MB  6.5 MB/s
     http_req_blocked...............: avg=2.59µs  min=842ns    med=2.02µs  max=11.36ms  p(90)=3.2µs   p(95)=3.86µs   p(99.9)=30.21µs
     http_req_connecting............: avg=135ns   min=0s       med=0s      max=3.75ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.07ms  min=777.1µs  med=8.18ms  max=281.17ms p(90)=13.98ms p(95)=17.49ms  p(99.9)=28.79ms
       { expected_response:true }...: avg=9.07ms  min=777.1µs  med=8.18ms  max=281.17ms p(90)=13.98ms p(95)=17.49ms  p(99.9)=28.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 646635
     http_req_receiving.............: avg=94.13µs min=23.74µs  med=46.54µs max=182.65ms p(90)=90.4µs  p(95)=189.69µs p(99.9)=6.53ms 
     http_req_sending...............: avg=43.26µs min=4.43µs   med=8.4µs   max=174.37ms p(90)=14.48µs p(95)=102.16µs p(99.9)=4.88ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.93ms  min=694.85µs med=8.09ms  max=268.15ms p(90)=13.71ms p(95)=17.19ms  p(99.9)=28.29ms
     http_reqs......................: 646635  5383.937885/s
     iteration_duration.............: avg=9.27ms  min=1.16ms   med=8.36ms  max=290.84ms p(90)=14.2ms  p(95)=17.72ms  p(99.9)=29.07ms
     iterations.....................: 646535  5383.105277/s
     success_rate...................: 100.00% ✓ 646535      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.27-nightly.4301bc25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1890528     ✗ 0     
     data_received..................: 55 GB   459 MB/s
     data_sent......................: 758 MB  6.3 MB/s
     http_req_blocked...............: avg=3µs     min=941ns    med=2.38µs  max=8.67ms   p(90)=3.68µs  p(95)=4.35µs   p(99.9)=33.38µs
     http_req_connecting............: avg=144ns   min=0s       med=0s      max=3.6ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.31ms  min=740.84µs med=8.41ms  max=272.93ms p(90)=14.32ms p(95)=18.08ms  p(99.9)=29.76ms
       { expected_response:true }...: avg=9.31ms  min=740.84µs med=8.41ms  max=272.93ms p(90)=14.32ms p(95)=18.08ms  p(99.9)=29.76ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 630276
     http_req_receiving.............: avg=95.96µs min=24.18µs  med=48.03µs max=184.01ms p(90)=92.25µs p(95)=197.93µs p(99.9)=6.29ms 
     http_req_sending...............: avg=45.11µs min=4.41µs   med=8.96µs  max=115.55ms p(90)=15.31µs p(95)=107.7µs  p(99.9)=5.21ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.17ms  min=693.26µs med=8.32ms  max=262.15ms p(90)=14.04ms p(95)=17.77ms  p(99.9)=29.26ms
     http_reqs......................: 630276  5247.647456/s
     iteration_duration.............: avg=9.51ms  min=1.24ms   med=8.6ms   max=282.47ms p(90)=14.54ms p(95)=18.3ms   p(99.9)=30.03ms
     iterations.....................: 630176  5246.81486/s
     success_rate...................: 100.00% ✓ 630176      ✗ 0     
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

     checks.........................: 100.00% ✓ 729384      ✗ 0     
     data_received..................: 21 GB   177 MB/s
     data_sent......................: 292 MB  2.4 MB/s
     http_req_blocked...............: avg=3.93µs  min=1.03µs  med=3.12µs  max=4.14ms   p(90)=5.08µs  p(95)=6.05µs   p(99.9)=42.27µs
     http_req_connecting............: avg=382ns   min=0s      med=0s      max=4.1ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=24.42ms min=1.62ms  med=24.16ms max=289.63ms p(90)=29.5ms  p(95)=31.31ms  p(99.9)=42.32ms
       { expected_response:true }...: avg=24.42ms min=1.62ms  med=24.16ms max=289.63ms p(90)=29.5ms  p(95)=31.31ms  p(99.9)=42.32ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 243228
     http_req_receiving.............: avg=86.99µs min=26.78µs med=63.3µs  max=68.82ms  p(90)=117.3µs p(95)=168.45µs p(99.9)=1.41ms 
     http_req_sending...............: avg=36.76µs min=5.07µs  med=11.93µs max=207.67ms p(90)=22.17µs p(95)=103.45µs p(99.9)=1.32ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=24.3ms  min=1.56ms  med=24.04ms max=289.3ms  p(90)=29.37ms p(95)=31.18ms  p(99.9)=42.01ms
     http_reqs......................: 243228  2023.172311/s
     iteration_duration.............: avg=24.66ms min=8.34ms  med=24.38ms max=309.11ms p(90)=29.73ms p(95)=31.54ms  p(99.9)=42.59ms
     iterations.....................: 243128  2022.34051/s
     success_rate...................: 100.00% ✓ 243128      ✗ 0     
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

     checks.........................: 100.00% ✓ 607116      ✗ 0     
     data_received..................: 18 GB   147 MB/s
     data_sent......................: 243 MB  2.0 MB/s
     http_req_blocked...............: avg=3.53µs  min=942ns   med=2.82µs  max=3.45ms   p(90)=4.27µs  p(95)=4.95µs   p(99.9)=37.96µs 
     http_req_connecting............: avg=431ns   min=0s      med=0s      max=3.41ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=29.41ms min=1.72ms  med=28.62ms max=316.08ms p(90)=41.54ms p(95)=45.75ms  p(99.9)=67.86ms 
       { expected_response:true }...: avg=29.41ms min=1.72ms  med=28.62ms max=316.08ms p(90)=41.54ms p(95)=45.75ms  p(99.9)=67.86ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 202472
     http_req_receiving.............: avg=70.8µs  min=27.13µs med=58.31µs max=55.48ms  p(90)=93.34µs p(95)=109.37µs p(99.9)=975.02µs
     http_req_sending...............: avg=22.42µs min=5µs     med=11.64µs max=54.29ms  p(90)=17.06µs p(95)=20.9µs   p(99.9)=811.58µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=29.31ms min=1.63ms  med=28.52ms max=315.48ms p(90)=41.45ms p(95)=45.66ms  p(99.9)=67.78ms 
     http_reqs......................: 202472  1684.060127/s
     iteration_duration.............: avg=29.64ms min=5ms     med=28.82ms max=325.85ms p(90)=41.75ms p(95)=45.96ms  p(99.9)=68.12ms 
     iterations.....................: 202372  1683.228377/s
     success_rate...................: 100.00% ✓ 202372      ✗ 0     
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

     checks.........................: 100.00% ✓ 553902      ✗ 0     
     data_received..................: 16 GB   134 MB/s
     data_sent......................: 222 MB  1.8 MB/s
     http_req_blocked...............: avg=3.23µs  min=1.04µs  med=2.5µs   max=3.37ms   p(90)=3.97µs  p(95)=4.65µs   p(99.9)=33.55µs 
     http_req_connecting............: avg=421ns   min=0s      med=0s      max=3.33ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.26ms min=1.84ms  med=31.32ms max=289.94ms p(90)=47.38ms p(95)=52.43ms  p(99.9)=75.51ms 
       { expected_response:true }...: avg=32.26ms min=1.84ms  med=31.32ms max=289.94ms p(90)=47.38ms p(95)=52.43ms  p(99.9)=75.51ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 184734
     http_req_receiving.............: avg=72.49µs min=26.24µs med=59.59µs max=227.72ms p(90)=95.77µs p(95)=112.27µs p(99.9)=772.09µs
     http_req_sending...............: avg=26.36µs min=4.8µs   med=11.09µs max=249.27ms p(90)=17.45µs p(95)=21.7µs   p(99.9)=805.2µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.16ms min=1.78ms  med=31.23ms max=288.45ms p(90)=47.28ms p(95)=52.34ms  p(99.9)=75.06ms 
     http_reqs......................: 184734  1536.574511/s
     iteration_duration.............: avg=32.48ms min=4.1ms   med=31.52ms max=317.76ms p(90)=47.57ms p(95)=52.63ms  p(99.9)=75.89ms 
     iterations.....................: 184634  1535.742734/s
     success_rate...................: 100.00% ✓ 184634      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 221220     ✗ 0    
     data_received..................: 6.5 GB  54 MB/s
     data_sent......................: 89 MB   736 kB/s
     http_req_blocked...............: avg=4.1µs   min=941ns   med=2.61µs  max=3.63ms   p(90)=4.12µs   p(95)=4.7µs    p(99.9)=41.06µs 
     http_req_connecting............: avg=1.23µs  min=0s      med=0s      max=3.59ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=81.05ms min=3.11ms  med=76.73ms max=321.53ms p(90)=99.95ms  p(95)=112.84ms p(99.9)=253.8ms 
       { expected_response:true }...: avg=81.05ms min=3.11ms  med=76.73ms max=321.53ms p(90)=99.95ms  p(95)=112.84ms p(99.9)=253.8ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 73840
     http_req_receiving.............: avg=77.21µs min=28.41µs med=65.89µs max=88.13ms  p(90)=100.76µs p(95)=114.1µs  p(99.9)=589.5µs 
     http_req_sending...............: avg=22.27µs min=4.76µs  med=12.22µs max=98.37ms  p(90)=18.29µs  p(95)=20.24µs  p(99.9)=585.16µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=80.95ms min=3.06ms  med=76.63ms max=320.98ms p(90)=99.85ms  p(95)=112.71ms p(99.9)=253.72ms
     http_reqs......................: 73840   612.951392/s
     iteration_duration.............: avg=81.38ms min=18.22ms med=76.97ms max=334.93ms p(90)=100.19ms p(95)=113.11ms p(99.9)=255.01ms
     iterations.....................: 73740   612.121285/s
     success_rate...................: 100.00% ✓ 73740      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 201801     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 81 MB   671 kB/s
     http_req_blocked...............: avg=6.41µs  min=1.04µs  med=2.78µs  max=8.39ms   p(90)=4.15µs   p(95)=4.67µs   p(99.9)=43.12µs 
     http_req_connecting............: avg=3.12µs  min=0s      med=0s      max=8.23ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=88.85ms min=4.08ms  med=88.22ms max=297.54ms p(90)=109.7ms  p(95)=116.26ms p(99.9)=146.18ms
       { expected_response:true }...: avg=88.85ms min=4.08ms  med=88.22ms max=297.54ms p(90)=109.7ms  p(95)=116.26ms p(99.9)=146.18ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 67367
     http_req_receiving.............: avg=77.51µs min=27.02µs med=70.97µs max=92.31ms  p(90)=102.38µs p(95)=115.57µs p(99.9)=497.68µs
     http_req_sending...............: avg=21.36µs min=4.61µs  med=13.36µs max=77.52ms  p(90)=19.14µs  p(95)=21.05µs  p(99.9)=655.23µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=88.75ms min=4.01ms  med=88.11ms max=295.01ms p(90)=109.6ms  p(95)=116.17ms p(99.9)=145.45ms
     http_reqs......................: 67367   558.83891/s
     iteration_duration.............: avg=89.21ms min=10.54ms med=88.46ms max=310.89ms p(90)=109.93ms p(95)=116.49ms p(99.9)=148.04ms
     iterations.....................: 67267   558.009366/s
     success_rate...................: 100.00% ✓ 67267      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 116697     ✗ 0    
     data_received..................: 3.4 GB  28 MB/s
     data_sent......................: 47 MB   387 kB/s
     http_req_blocked...............: avg=5.77µs   min=1.07µs  med=3.09µs   max=3.99ms   p(90)=4.43µs   p(95)=4.98µs   p(99.9)=1.19ms  
     http_req_connecting............: avg=2.53µs   min=0s      med=0s       max=3.94ms   p(90)=0s       p(95)=0s       p(99.9)=1.17ms  
     http_req_duration..............: avg=153.66ms min=4.92ms  med=136ms    max=763.2ms  p(90)=175.78ms p(95)=196.22ms p(99.9)=681.9ms 
       { expected_response:true }...: avg=153.66ms min=4.92ms  med=136ms    max=763.2ms  p(90)=175.78ms p(95)=196.22ms p(99.9)=681.9ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 38999
     http_req_receiving.............: avg=90.23µs  min=30.84µs med=84.78µs  max=127.61ms p(90)=113.76µs p(95)=125.25µs p(99.9)=549.85µs
     http_req_sending...............: avg=32.38µs  min=4.88µs  med=15.89µs  max=203.54ms p(90)=20.08µs  p(95)=21.76µs  p(99.9)=414.55µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=153.54ms min=4.83ms  med=135.88ms max=763.12ms p(90)=175.65ms p(95)=196.05ms p(99.9)=681.79ms
     http_reqs......................: 38999   322.585296/s
     iteration_duration.............: avg=154.31ms min=32.94ms med=136.29ms max=763.38ms p(90)=176.12ms p(95)=196.69ms p(99.9)=682.11ms
     iterations.....................: 38899   321.758133/s
     success_rate...................: 100.00% ✓ 38899      ✗ 0    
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

     checks.........................: 100.00% ✓ 99705      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   331 kB/s
     http_req_blocked...............: avg=10.57µs  min=1.23µs  med=3.38µs   max=9.47ms   p(90)=4.68µs   p(95)=5.24µs   p(99.9)=3.31ms  
     http_req_connecting............: avg=6.84µs   min=0s      med=0s       max=9.44ms   p(90)=0s       p(95)=0s       p(99.9)=3.28ms  
     http_req_duration..............: avg=179.83ms min=7.4ms   med=178.82ms max=340.41ms p(90)=189.75ms p(95)=194.05ms p(99.9)=266.51ms
       { expected_response:true }...: avg=179.83ms min=7.4ms   med=178.82ms max=340.41ms p(90)=189.75ms p(95)=194.05ms p(99.9)=266.51ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33335
     http_req_receiving.............: avg=91.81µs  min=32.83µs med=80.98µs  max=111.25ms p(90)=110.5µs  p(95)=120.57µs p(99.9)=519.18µs
     http_req_sending...............: avg=29.06µs  min=5.55µs  med=16.16µs  max=111ms    p(90)=20.38µs  p(95)=22.15µs  p(99.9)=766.47µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=179.71ms min=7.29ms  med=178.72ms max=340ms    p(90)=189.63ms p(95)=193.94ms p(99.9)=265.68ms
     http_reqs......................: 33335   275.671474/s
     iteration_duration.............: avg=180.62ms min=51.98ms med=179.09ms max=355.52ms p(90)=190.01ms p(95)=194.36ms p(99.9)=267.39ms
     iterations.....................: 33235   274.844501/s
     success_rate...................: 100.00% ✓ 33235      ✗ 0    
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

