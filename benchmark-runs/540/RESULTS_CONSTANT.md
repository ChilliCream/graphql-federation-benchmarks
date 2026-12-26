## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.3 | 6,129 | 6,150 | 6,112 | 0.3% | 355 MB | 59.3 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 6,058 | 6,062 | 6,038 | 0.2% | 82 MB | 13.9 KB |  |
| fusion-fed-net-11 | 16.8.3 | 5,986 | 6,009 | 5,904 | 0.7% | 337 MB | 57.6 KB |  |
| nitro-router-fed | 16.8.3 | 5,916 | 5,953 | 5,894 | 0.4% | 108 MB | 18.7 KB |  |
| nitro-router | 16.8.3 | 5,902 | 5,937 | 5,884 | 0.3% | 108 MB | 18.8 KB |  |
| fusion-aot-11 | 16.8.3 | 5,897 | 5,918 | 5,885 | 0.2% | 81 MB | 14.1 KB |  |
| hive-router-nightly | v0.6.2-nightly.790a87bd | 5,343 | 5,389 | 5,326 | 0.5% | 82 MB | 15.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,333 | 5,349 | 5,303 | 0.3% | 2,308 MB | 443.2 KB |  |
| hive-router | v0.3.27 | 5,276 | 5,290 | 5,252 | 0.3% | 82 MB | 16.0 KB |  |
| grafbase | 0.53.5 | 1,973 | 2,006 | 1,966 | 0.8% | 99 MB | 51.6 KB |  |
| caliban | 3.2.1 | 1,656 | 1,660 | 1,656 | 0.1% | 6,371 MB | 3,939.3 KB |  |
| cosmo | 0.382.0 | 1,534 | 1,535 | 1,530 | 0.1% | 176 MB | 117.6 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,052 | 1,054 | 1,043 | 0.4% | 2,528 MB | 2,460.5 KB |  |
| apollo-router | v2.19.2 | 560 | 561 | 550 | 0.8% | 184 MB | 336.3 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.565184b0 | 547 | 547 | 546 | 0.1% | 172 MB | 322.5 KB |  |
| hive-gateway | 3.3.0 | 396 | 402 | 395 | 0.7% | 3,113 MB | 8,050.2 KB |  |
| apollo-gateway | 2.14.5 | 279 | 280 | 278 | 0.3% | 2,089 MB | 7,668.2 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2207718     ✗ 0     
     data_received..................: 64 GB   536 MB/s
     data_sent......................: 885 MB  7.4 MB/s
     http_req_blocked...............: avg=2.45µs   min=781ns    med=1.92µs  max=14.09ms  p(90)=2.81µs  p(95)=3.33µs   p(99.9)=25.83µs
     http_req_connecting............: avg=130ns    min=0s       med=0s      max=3.71ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=7.94ms   min=577.89µs med=7.03ms  max=279.6ms  p(90)=13.65ms p(95)=16.54ms  p(99.9)=29.05ms
       { expected_response:true }...: avg=7.94ms   min=577.89µs med=7.03ms  max=279.6ms  p(90)=13.65ms p(95)=16.54ms  p(99.9)=29.05ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 736006
     http_req_receiving.............: avg=103.91µs min=25.3µs   med=46.45µs max=20.47ms  p(90)=80.51µs p(95)=176.41µs p(99.9)=7.98ms 
     http_req_sending...............: avg=45.32µs  min=4.11µs   med=7.98µs  max=120.01ms p(90)=12.43µs p(95)=87.49µs  p(99.9)=6.08ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.79ms   min=532.85µs med=6.92ms  max=278.05ms p(90)=13.38ms p(95)=16.23ms  p(99.9)=28.41ms
     http_reqs......................: 736006  6129.018866/s
     iteration_duration.............: avg=8.14ms   min=874.15µs med=7.22ms  max=289.88ms p(90)=13.85ms p(95)=16.76ms  p(99.9)=29.37ms
     iterations.....................: 735906  6128.186126/s
     success_rate...................: 100.00% ✓ 735906      ✗ 0     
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

     checks.........................: 100.00% ✓ 2182293     ✗ 0     
     data_received..................: 64 GB   530 MB/s
     data_sent......................: 875 MB  7.3 MB/s
     http_req_blocked...............: avg=4.29µs   min=772ns    med=1.83µs  max=107.63ms p(90)=2.85µs  p(95)=3.42µs   p(99.9)=28.76µs
     http_req_connecting............: avg=1.78µs   min=0s       med=0s      max=107.59ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.04ms   min=608.84µs med=7.09ms  max=267.22ms p(90)=13.59ms p(95)=16.79ms  p(99.9)=29.57ms
       { expected_response:true }...: avg=8.04ms   min=608.84µs med=7.09ms  max=267.22ms p(90)=13.59ms p(95)=16.79ms  p(99.9)=29.57ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 727531
     http_req_receiving.............: avg=102.31µs min=24.68µs  med=46.55µs max=26ms     p(90)=84.72µs p(95)=178.95µs p(99.9)=7.78ms 
     http_req_sending...............: avg=47.31µs  min=4.22µs   med=8.07µs  max=92.34ms  p(90)=12.92µs p(95)=90.74µs  p(99.9)=6.27ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.89ms   min=563.31µs med=6.98ms  max=178.22ms p(90)=13.32ms p(95)=16.45ms  p(99.9)=28.92ms
     http_reqs......................: 727531  6058.410507/s
     iteration_duration.............: avg=8.23ms   min=942.85µs med=7.27ms  max=293.07ms p(90)=13.81ms p(95)=17.01ms  p(99.9)=29.89ms
     iterations.....................: 727431  6057.577771/s
     success_rate...................: 100.00% ✓ 727431      ✗ 0     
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

     checks.........................: 100.00% ✓ 2156568     ✗ 0     
     data_received..................: 63 GB   524 MB/s
     data_sent......................: 864 MB  7.2 MB/s
     http_req_blocked...............: avg=2.49µs   min=801ns    med=1.93µs  max=14.34ms  p(90)=2.91µs  p(95)=3.49µs   p(99.9)=25.91µs
     http_req_connecting............: avg=166ns    min=0s       med=0s      max=4.42ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.13ms   min=601.33µs med=7.21ms  max=264.48ms p(90)=13.77ms p(95)=16.84ms  p(99.9)=29.45ms
       { expected_response:true }...: avg=8.13ms   min=601.33µs med=7.21ms  max=264.48ms p(90)=13.77ms p(95)=16.84ms  p(99.9)=29.45ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 718956
     http_req_receiving.............: avg=103.33µs min=24.49µs  med=47.73µs max=98.69ms  p(90)=84µs    p(95)=178.38µs p(99.9)=7.55ms 
     http_req_sending...............: avg=45.38µs  min=4.1µs    med=8.08µs  max=135.06ms p(90)=12.74µs p(95)=88.54µs  p(99.9)=5.99ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.98ms   min=552.26µs med=7.1ms   max=264.38ms p(90)=13.5ms  p(95)=16.52ms  p(99.9)=28.85ms
     http_reqs......................: 718956  5986.98997/s
     iteration_duration.............: avg=8.33ms   min=851.98µs med=7.4ms   max=276.91ms p(90)=13.98ms p(95)=17.06ms  p(99.9)=29.79ms
     iterations.....................: 718856  5986.157236/s
     success_rate...................: 100.00% ✓ 718856      ✗ 0     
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

     checks.........................: 100.00% ✓ 2131302     ✗ 0     
     data_received..................: 62 GB   518 MB/s
     data_sent......................: 854 MB  7.1 MB/s
     http_req_blocked...............: avg=2.93µs   min=922ns    med=2.29µs  max=12.12ms  p(90)=3.36µs  p(95)=3.97µs   p(99.9)=32.3µs 
     http_req_connecting............: avg=145ns    min=0s       med=0s      max=3.62ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.23ms   min=669.8µs  med=7.26ms  max=291.08ms p(90)=14.08ms p(95)=17.13ms  p(99.9)=29.91ms
       { expected_response:true }...: avg=8.23ms   min=669.8µs  med=7.26ms  max=291.08ms p(90)=14.08ms p(95)=17.13ms  p(99.9)=29.91ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 710534
     http_req_receiving.............: avg=113.73µs min=26.96µs  med=47.66µs max=211.8ms  p(90)=88.08µs p(95)=190.89µs p(99.9)=8.95ms 
     http_req_sending...............: avg=48.36µs  min=4.37µs   med=8.45µs  max=57.29ms  p(90)=13.48µs p(95)=95.51µs  p(99.9)=6.43ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.06ms   min=608.93µs med=7.14ms  max=290.68ms p(90)=13.79ms p(95)=16.74ms  p(99.9)=29.22ms
     http_reqs......................: 710534  5916.526174/s
     iteration_duration.............: avg=8.43ms   min=894.65µs med=7.45ms  max=301.63ms p(90)=14.3ms  p(95)=17.36ms  p(99.9)=30.31ms
     iterations.....................: 710434  5915.693487/s
     success_rate...................: 100.00% ✓ 710434      ✗ 0     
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

     checks.........................: 100.00% ✓ 2126223     ✗ 0     
     data_received..................: 62 GB   517 MB/s
     data_sent......................: 852 MB  7.1 MB/s
     http_req_blocked...............: avg=2.81µs   min=831ns    med=2.26µs  max=18.06ms  p(90)=3.34µs  p(95)=3.92µs   p(99.9)=29.93µs
     http_req_connecting............: avg=122ns    min=0s       med=0s      max=3.36ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.25ms   min=663.99µs med=7.28ms  max=199.72ms p(90)=13.9ms  p(95)=17.3ms   p(99.9)=30.42ms
       { expected_response:true }...: avg=8.25ms   min=663.99µs med=7.28ms  max=199.72ms p(90)=13.9ms  p(95)=17.3ms   p(99.9)=30.42ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 708841
     http_req_receiving.............: avg=100.57µs min=24.33µs  med=46.34µs max=31.14ms  p(90)=82.28µs p(95)=183.68µs p(99.9)=7.29ms 
     http_req_sending...............: avg=44.48µs  min=4.08µs   med=8.28µs  max=175.63ms p(90)=13.21µs p(95)=95.38µs  p(99.9)=5.52ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.11ms   min=593.71µs med=7.17ms  max=199.24ms p(90)=13.64ms p(95)=16.98ms  p(99.9)=29.81ms
     http_reqs......................: 708841  5902.449536/s
     iteration_duration.............: avg=8.45ms   min=939.59µs med=7.47ms  max=322.14ms p(90)=14.11ms p(95)=17.52ms  p(99.9)=30.78ms
     iterations.....................: 708741  5901.616846/s
     success_rate...................: 100.00% ✓ 708741      ✗ 0     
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

     checks.........................: 100.00% ✓ 2124270     ✗ 0     
     data_received..................: 62 GB   516 MB/s
     data_sent......................: 851 MB  7.1 MB/s
     http_req_blocked...............: avg=3.11µs   min=941ns    med=2.3µs   max=13.8ms   p(90)=3.39µs  p(95)=3.99µs   p(99.9)=31.7µs 
     http_req_connecting............: avg=308ns    min=0s       med=0s      max=8.65ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.26ms   min=625.16µs med=7.29ms  max=274.75ms p(90)=14.04ms p(95)=17.23ms  p(99.9)=30.09ms
       { expected_response:true }...: avg=8.26ms   min=625.16µs med=7.29ms  max=274.75ms p(90)=14.04ms p(95)=17.23ms  p(99.9)=30.09ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 708190
     http_req_receiving.............: avg=108.05µs min=25.81µs  med=47.34µs max=135.93ms p(90)=86.38µs p(95)=188.29µs p(99.9)=8.02ms 
     http_req_sending...............: avg=45.93µs  min=4.25µs   med=8.41µs  max=97.02ms  p(90)=13.41µs p(95)=94.39µs  p(99.9)=5.95ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.1ms    min=580.13µs med=7.18ms  max=272.55ms p(90)=13.75ms p(95)=16.89ms  p(99.9)=29.44ms
     http_reqs......................: 708190  5897.156806/s
     iteration_duration.............: avg=8.46ms   min=871.93µs med=7.49ms  max=286.6ms  p(90)=14.25ms p(95)=17.46ms  p(99.9)=30.38ms
     iterations.....................: 708090  5896.324098/s
     success_rate...................: 100.00% ✓ 708090      ✗ 0     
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

     checks.........................: 100.00% ✓ 1925202     ✗ 0     
     data_received..................: 56 GB   467 MB/s
     data_sent......................: 772 MB  6.4 MB/s
     http_req_blocked...............: avg=3.88µs  min=831ns    med=2.37µs max=47.69ms  p(90)=3.69µs  p(95)=4.39µs   p(99.9)=34.79µs
     http_req_connecting............: avg=1.03µs  min=0s       med=0s     max=47.55ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.13ms  min=786.29µs med=8.17ms max=267.77ms p(90)=14.23ms p(95)=17.85ms  p(99.9)=29.69ms
       { expected_response:true }...: avg=9.13ms  min=786.29µs med=8.17ms max=267.77ms p(90)=14.23ms p(95)=17.85ms  p(99.9)=29.69ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 641834
     http_req_receiving.............: avg=98.53µs min=23.79µs  med=47.5µs max=105.46ms p(90)=93.2µs  p(95)=198.9µs  p(99.9)=6.58ms 
     http_req_sending...............: avg=45.64µs min=4.51µs   med=8.81µs max=199.34ms p(90)=15µs    p(95)=105.65µs p(99.9)=5.4ms  
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.99ms  min=695.07µs med=8.07ms max=265.57ms p(90)=13.94ms p(95)=17.51ms  p(99.9)=29.2ms 
     http_reqs......................: 641834  5343.878395/s
     iteration_duration.............: avg=9.34ms  min=1.19ms   med=8.36ms max=287.29ms p(90)=14.45ms p(95)=18.08ms  p(99.9)=29.99ms
     iterations.....................: 641734  5343.0458/s
     success_rate...................: 100.00% ✓ 641734      ✗ 0     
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

     checks.........................: 100.00% ✓ 1921263     ✗ 0     
     data_received..................: 56 GB   466 MB/s
     data_sent......................: 770 MB  6.4 MB/s
     http_req_blocked...............: avg=3.34µs   min=881ns    med=2.43µs  max=8.6ms    p(90)=3.76µs  p(95)=4.44µs   p(99.9)=32.95µs
     http_req_connecting............: avg=420ns    min=0s       med=0s      max=8.52ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.15ms   min=684.2µs  med=8.1ms   max=303.01ms p(90)=15.12ms p(95)=18.75ms  p(99.9)=32.06ms
       { expected_response:true }...: avg=9.15ms   min=684.2µs  med=8.1ms   max=303.01ms p(90)=15.12ms p(95)=18.75ms  p(99.9)=32.06ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 640521
     http_req_receiving.............: avg=113.64µs min=26.44µs  med=48.64µs max=39.36ms  p(90)=93.46µs p(95)=216.45µs p(99.9)=7.85ms 
     http_req_sending...............: avg=45.92µs  min=4.23µs   med=8.79µs  max=229.42ms p(90)=15µs    p(95)=109.1µs  p(99.9)=5.3ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.99ms   min=617.76µs med=7.95ms  max=302.2ms  p(90)=14.82ms p(95)=18.41ms  p(99.9)=31.58ms
     http_reqs......................: 640521  5333.15363/s
     iteration_duration.............: avg=9.35ms   min=1.04ms   med=8.29ms  max=326.44ms p(90)=15.34ms p(95)=18.97ms  p(99.9)=32.39ms
     iterations.....................: 640421  5332.321002/s
     success_rate...................: 100.00% ✓ 640421      ✗ 0     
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

     checks.........................: 100.00% ✓ 1901031     ✗ 0     
     data_received..................: 55 GB   462 MB/s
     data_sent......................: 762 MB  6.3 MB/s
     http_req_blocked...............: avg=4.49µs  min=881ns    med=2.41µs  max=106.71ms p(90)=3.68µs  p(95)=4.32µs   p(99.9)=33.95µs
     http_req_connecting............: avg=1.65µs  min=0s       med=0s      max=106.69ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.25ms  min=769.59µs med=8.37ms  max=220ms    p(90)=14.23ms p(95)=17.89ms  p(99.9)=29.26ms
       { expected_response:true }...: avg=9.25ms  min=769.59µs med=8.37ms  max=220ms    p(90)=14.23ms p(95)=17.89ms  p(99.9)=29.26ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 633777
     http_req_receiving.............: avg=97.78µs min=24.21µs  med=47.63µs max=117.35ms p(90)=90.33µs p(95)=196.31µs p(99.9)=6.81ms 
     http_req_sending...............: avg=46.51µs min=4.46µs   med=8.82µs  max=113.73ms p(90)=14.88µs p(95)=106.47µs p(99.9)=5.34ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.11ms  min=711.83µs med=8.28ms  max=219.58ms p(90)=13.94ms p(95)=17.57ms  p(99.9)=28.65ms
     http_reqs......................: 633777  5276.943245/s
     iteration_duration.............: avg=9.45ms  min=1.06ms   med=8.56ms  max=293.08ms p(90)=14.45ms p(95)=18.12ms  p(99.9)=29.57ms
     iterations.....................: 633677  5276.110627/s
     success_rate...................: 100.00% ✓ 633677      ✗ 0     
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

     checks.........................: 100.00% ✓ 711354      ✗ 0     
     data_received..................: 21 GB   173 MB/s
     data_sent......................: 285 MB  2.4 MB/s
     http_req_blocked...............: avg=3.25µs  min=862ns   med=2.41µs  max=4.54ms   p(90)=4.2µs    p(95)=5.13µs   p(99.9)=37.63µs
     http_req_connecting............: avg=434ns   min=0s      med=0s      max=4.48ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=25.07ms min=1.53ms  med=24.82ms max=294.96ms p(90)=30.03ms  p(95)=31.72ms  p(99.9)=41.43ms
       { expected_response:true }...: avg=25.07ms min=1.53ms  med=24.82ms max=294.96ms p(90)=30.03ms  p(95)=31.72ms  p(99.9)=41.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 237218
     http_req_receiving.............: avg=79.11µs min=27.57µs med=60.05µs max=69.63ms  p(90)=109.55µs p(95)=145.61µs p(99.9)=1.13ms 
     http_req_sending...............: avg=30.55µs min=4.87µs  med=10.53µs max=158.12ms p(90)=19.21µs  p(95)=36.57µs  p(99.9)=1.08ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=24.96ms min=1.47ms  med=24.71ms max=294.38ms p(90)=29.92ms  p(95)=31.59ms  p(99.9)=41.06ms
     http_reqs......................: 237218  1973.0428/s
     iteration_duration.............: avg=25.29ms min=9.19ms  med=25.02ms max=316.46ms p(90)=30.23ms  p(95)=31.92ms  p(99.9)=41.7ms 
     iterations.....................: 237118  1972.211057/s
     success_rate...................: 100.00% ✓ 237118      ✗ 0     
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

     checks.........................: 100.00% ✓ 597213      ✗ 0     
     data_received..................: 17 GB   145 MB/s
     data_sent......................: 239 MB  2.0 MB/s
     http_req_blocked...............: avg=4.25µs  min=1.08µs  med=2.67µs  max=154.34ms p(90)=4.16µs  p(95)=4.84µs   p(99.9)=32.27µs 
     http_req_connecting............: avg=508ns   min=0s      med=0s      max=3.99ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=29.91ms min=1.64ms  med=29.05ms max=266.96ms p(90)=42.67ms p(95)=47.11ms  p(99.9)=70.71ms 
       { expected_response:true }...: avg=29.91ms min=1.64ms  med=29.05ms max=266.96ms p(90)=42.67ms p(95)=47.11ms  p(99.9)=70.71ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 199171
     http_req_receiving.............: avg=69.31µs min=26.77µs med=57.13µs max=160.84ms p(90)=90.91µs p(95)=105.32µs p(99.9)=823.24µs
     http_req_sending...............: avg=23.56µs min=4.93µs  med=11.23µs max=148.23ms p(90)=16.42µs p(95)=20.14µs  p(99.9)=796.76µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=29.81ms min=1.55ms  med=28.96ms max=266.82ms p(90)=42.58ms p(95)=47.02ms  p(99.9)=70.2ms  
     http_reqs......................: 199171  1656.583593/s
     iteration_duration.............: avg=30.13ms min=3.62ms  med=29.25ms max=293.21ms p(90)=42.87ms p(95)=47.33ms  p(99.9)=71.12ms 
     iterations.....................: 199071  1655.751853/s
     success_rate...................: 100.00% ✓ 199071      ✗ 0     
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

     checks.........................: 100.00% ✓ 553176      ✗ 0     
     data_received..................: 16 GB   134 MB/s
     data_sent......................: 222 MB  1.8 MB/s
     http_req_blocked...............: avg=11.14µs min=932ns   med=2.16µs  max=161.48ms p(90)=3.58µs  p(95)=4.25µs   p(99.9)=33.98µs 
     http_req_connecting............: avg=8.16µs  min=0s      med=0s      max=151.91ms p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.31ms min=1.88ms  med=31.4ms  max=241.88ms p(90)=47.28ms p(95)=52.41ms  p(99.9)=74.93ms 
       { expected_response:true }...: avg=32.31ms min=1.88ms  med=31.4ms  max=241.88ms p(90)=47.28ms p(95)=52.41ms  p(99.9)=74.93ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 184492
     http_req_receiving.............: avg=66.94µs min=26.01µs med=56.64µs max=12.01ms  p(90)=92.19µs p(95)=106.85µs p(99.9)=715.73µs
     http_req_sending...............: avg=30.17µs min=4.62µs  med=10.37µs max=124.44ms p(90)=16.79µs p(95)=20.35µs  p(99.9)=777.08µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.21ms min=1.79ms  med=31.31ms max=140.26ms p(90)=47.19ms p(95)=52.32ms  p(99.9)=74.54ms 
     http_reqs......................: 184492  1534.15631/s
     iteration_duration.............: avg=32.53ms min=3.74ms  med=31.6ms  max=289.68ms p(90)=47.48ms p(95)=52.61ms  p(99.9)=75.37ms 
     iterations.....................: 184392  1533.324753/s
     success_rate...................: 100.00% ✓ 184392      ✗ 0     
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

     checks.........................: 100.00% ✓ 379707      ✗ 0     
     data_received..................: 11 GB   92 MB/s
     data_sent......................: 152 MB  1.3 MB/s
     http_req_blocked...............: avg=3.17µs  min=932ns   med=2.17µs  max=3.76ms   p(90)=3.57µs  p(95)=4.19µs   p(99.9)=32.81µs 
     http_req_connecting............: avg=722ns   min=0s      med=0s      max=3.71ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=47.17ms min=1.94ms  med=43.37ms max=281.8ms  p(90)=74.01ms p(95)=84.03ms  p(99.9)=151.33ms
       { expected_response:true }...: avg=47.17ms min=1.94ms  med=43.37ms max=281.8ms  p(90)=74.01ms p(95)=84.03ms  p(99.9)=151.33ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 126669
     http_req_receiving.............: avg=65.74µs min=26.23µs med=57.13µs max=68.23ms  p(90)=88.49µs p(95)=100.55µs p(99.9)=581.51µs
     http_req_sending...............: avg=17.41µs min=4.71µs  med=10.53µs max=81.15ms  p(90)=16.61µs p(95)=18.96µs  p(99.9)=624.28µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.08ms min=1.85ms  med=43.29ms max=281.29ms p(90)=73.93ms p(95)=83.95ms  p(99.9)=151.14ms
     http_reqs......................: 126669  1052.744773/s
     iteration_duration.............: avg=47.4ms  min=7.52ms  med=43.58ms max=294.21ms p(90)=74.22ms p(95)=84.25ms  p(99.9)=152.63ms
     iterations.....................: 126569  1051.913674/s
     success_rate...................: 100.00% ✓ 126569      ✗ 0     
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

     checks.........................: 100.00% ✓ 202539     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 81 MB   674 kB/s
     http_req_blocked...............: avg=4.77µs  min=1.25µs  med=3.15µs  max=4.22ms   p(90)=4.61µs   p(95)=5.22µs   p(99.9)=49.74µs 
     http_req_connecting............: avg=1.37µs  min=0s      med=0s      max=4.17ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=88.51ms min=4.1ms   med=87.89ms max=311.55ms p(90)=109.1ms  p(95)=115.63ms p(99.9)=148.16ms
       { expected_response:true }...: avg=88.51ms min=4.1ms   med=87.89ms max=311.55ms p(90)=109.1ms  p(95)=115.63ms p(99.9)=148.16ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 67613
     http_req_receiving.............: avg=80.53µs min=28.93µs med=72.54µs max=101.84ms p(90)=104.82µs p(95)=117.34µs p(99.9)=571.67µs
     http_req_sending...............: avg=24µs    min=5.4µs   med=14.36µs max=174.85ms p(90)=19.76µs  p(95)=21.73µs  p(99.9)=568.7µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=88.41ms min=3.98ms  med=87.79ms max=311.42ms p(90)=109.01ms p(95)=115.54ms p(99.9)=146.97ms
     http_reqs......................: 67613   560.911778/s
     iteration_duration.............: avg=88.89ms min=10.94ms med=88.15ms max=319.4ms  p(90)=109.36ms p(95)=115.89ms p(99.9)=149.64ms
     iterations.....................: 67513   560.082186/s
     success_rate...................: 100.00% ✓ 67513      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.565184b0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 197757     ✗ 0    
     data_received..................: 5.8 GB  48 MB/s
     data_sent......................: 79 MB   658 kB/s
     http_req_blocked...............: avg=4.72µs  min=1.03µs  med=3.03µs  max=3.71ms   p(90)=4.34µs   p(95)=4.88µs   p(99.9)=44.84µs 
     http_req_connecting............: avg=1.49µs  min=0s      med=0s      max=3.67ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=90.65ms min=3.96ms  med=89.46ms max=318.68ms p(90)=116.68ms p(95)=125.14ms p(99.9)=166.29ms
       { expected_response:true }...: avg=90.65ms min=3.96ms  med=89.46ms max=318.68ms p(90)=116.68ms p(95)=125.14ms p(99.9)=166.29ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 66019
     http_req_receiving.............: avg=79.77µs min=30.77µs med=74.36µs max=59.01ms  p(90)=103.85µs p(95)=115.08µs p(99.9)=477.5µs 
     http_req_sending...............: avg=28.02µs min=5.11µs  med=14.57µs max=195.74ms p(90)=19.18µs  p(95)=20.94µs  p(99.9)=506.34µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=90.55ms min=3.85ms  med=89.36ms max=318.38ms p(90)=116.59ms p(95)=125.03ms p(99.9)=165.19ms
     http_reqs......................: 66019   547.730913/s
     iteration_duration.............: avg=91.03ms min=12.54ms med=89.73ms max=328.07ms p(90)=116.95ms p(95)=125.41ms p(99.9)=166.97ms
     iterations.....................: 65919   546.901256/s
     success_rate...................: 100.00% ✓ 65919      ✗ 0    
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

     checks.........................: 100.00% ✓ 143316     ✗ 0    
     data_received..................: 4.2 GB  35 MB/s
     data_sent......................: 58 MB   476 kB/s
     http_req_blocked...............: avg=5.38µs   min=1.03µs  med=3.02µs   max=4.51ms   p(90)=4.45µs   p(95)=5.04µs   p(99.9)=474.28µs
     http_req_connecting............: avg=2.12µs   min=0s      med=0s       max=4.45ms   p(90)=0s       p(95)=0s       p(99.9)=370.22µs
     http_req_duration..............: avg=125.14ms min=4.95ms  med=119.65ms max=352.95ms p(90)=141.18ms p(95)=155.01ms p(99.9)=306.23ms
       { expected_response:true }...: avg=125.14ms min=4.95ms  med=119.65ms max=352.95ms p(90)=141.18ms p(95)=155.01ms p(99.9)=306.23ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 47872
     http_req_receiving.............: avg=78.71µs  min=27.89µs med=71.54µs  max=35.95ms  p(90)=104.59µs p(95)=117µs    p(99.9)=568.94µs
     http_req_sending...............: avg=18.99µs  min=4.98µs  med=14.19µs  max=22.38ms  p(90)=19.79µs  p(95)=21.71µs  p(99.9)=559.38µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=125.04ms min=4.84ms  med=119.55ms max=352.58ms p(90)=141.06ms p(95)=154.91ms p(99.9)=306.1ms 
     http_reqs......................: 47872   396.582619/s
     iteration_duration.............: avg=125.63ms min=37.41ms med=119.9ms  max=362.85ms p(90)=141.43ms p(95)=155.27ms p(99.9)=306.83ms
     iterations.....................: 47772   395.754196/s
     success_rate...................: 100.00% ✓ 47772      ✗ 0    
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

     checks.........................: 100.00% ✓ 101022     ✗ 0    
     data_received..................: 3.0 GB  25 MB/s
     data_sent......................: 41 MB   335 kB/s
     http_req_blocked...............: avg=5.95µs   min=1.09µs  med=3.06µs   max=3.89ms   p(90)=4.3µs    p(95)=4.79µs   p(99.9)=1.29ms  
     http_req_connecting............: avg=2.73µs   min=0s      med=0s       max=3.85ms   p(90)=0s       p(95)=0s       p(99.9)=1.27ms  
     http_req_duration..............: avg=177.48ms min=7.27ms  med=190.82ms max=378.07ms p(90)=202.58ms p(95)=207.56ms p(99.9)=270.34ms
       { expected_response:true }...: avg=177.48ms min=7.27ms  med=190.82ms max=378.07ms p(90)=202.58ms p(95)=207.56ms p(99.9)=270.34ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33774
     http_req_receiving.............: avg=91µs     min=31.27µs med=85.15µs  max=87.26ms  p(90)=113.73µs p(95)=123.71µs p(99.9)=481.58µs
     http_req_sending...............: avg=21.57µs  min=5.19µs  med=15.77µs  max=87.13ms  p(90)=19.55µs  p(95)=21.28µs  p(99.9)=389.19µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=177.37ms min=7.17ms  med=190.72ms max=377.32ms p(90)=202.47ms p(95)=207.44ms p(99.9)=270.22ms
     http_reqs......................: 33774   279.305712/s
     iteration_duration.............: avg=178.26ms min=40.65ms med=191.16ms max=404.09ms p(90)=202.84ms p(95)=207.85ms p(99.9)=271.29ms
     iterations.....................: 33674   278.478727/s
     success_rate...................: 100.00% ✓ 33674      ✗ 0    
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

