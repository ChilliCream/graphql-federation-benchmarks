## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.3 | 6,028 | 6,045 | 6,013 | 0.2% | 350 MB | 59.5 KB |  |
| fusion-fed-net-11 | 16.8.3 | 6,005 | 6,035 | 5,984 | 0.3% | 335 MB | 57.1 KB |  |
| fusion-aot-11 | 16.8.3 | 5,996 | 6,006 | 5,974 | 0.2% | 82 MB | 14.0 KB |  |
| nitro-router | 16.8.3 | 5,987 | 6,032 | 5,947 | 0.7% | 117 MB | 19.9 KB |  |
| nitro-router-fed | 16.8.3 | 5,980 | 6,010 | 5,935 | 0.5% | 110 MB | 18.9 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 5,903 | 5,940 | 5,885 | 0.4% | 80 MB | 13.9 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,440 | 5,455 | 5,400 | 0.5% | 2,310 MB | 434.8 KB |  |
| hive-router-nightly | v0.6.2-nightly.afa2c420 | 5,401 | 5,426 | 5,385 | 0.3% | 83 MB | 15.6 KB |  |
| hive-router | v0.3.27 | 5,358 | 5,385 | 5,327 | 0.5% | 83 MB | 15.8 KB |  |
| grafbase | 0.53.5 | 1,948 | 1,951 | 1,942 | 0.2% | 97 MB | 50.9 KB |  |
| caliban | 3.2.1 | 1,712 | 1,714 | 1,710 | 0.1% | 5,007 MB | 2,994.8 KB |  |
| cosmo | 0.382.0 | 1,496 | 1,505 | 1,478 | 0.7% | 174 MB | 119.3 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,050 | 1,061 | 1,043 | 0.6% | 2,506 MB | 2,443.5 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.9f19fcef | 576 | 577 | 576 | 0.1% | 175 MB | 311.0 KB |  |
| apollo-router | v2.19.2 | 508 | 508 | 508 | 0.0% | 179 MB | 360.4 KB |  |
| hive-gateway | 3.3.0 | 397 | 404 | 395 | 0.9% | 3,047 MB | 7,860.1 KB |  |
| apollo-gateway | 2.14.5 | 279 | 280 | 277 | 0.5% | 2,068 MB | 7,591.3 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2171436     ✗ 0     
     data_received..................: 63 GB   528 MB/s
     data_sent......................: 870 MB  7.2 MB/s
     http_req_blocked...............: avg=3.32µs   min=762ns    med=1.88µs  max=71.9ms   p(90)=2.87µs  p(95)=3.43µs   p(99.9)=27.33µs
     http_req_connecting............: avg=1.05µs   min=0s       med=0s      max=71.86ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.08ms   min=582.58µs med=7.13ms  max=270.82ms p(90)=13.61ms p(95)=16.85ms  p(99.9)=29.57ms
       { expected_response:true }...: avg=8.08ms   min=582.58µs med=7.13ms  max=270.82ms p(90)=13.61ms p(95)=16.85ms  p(99.9)=29.57ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 723912
     http_req_receiving.............: avg=102.47µs min=25.52µs  med=46.35µs max=199.48ms p(90)=82.58µs p(95)=177.86µs p(99.9)=7.71ms 
     http_req_sending...............: avg=44.15µs  min=4.22µs   med=8.02µs  max=122.23ms p(90)=12.73µs p(95)=90.45µs  p(99.9)=5.8ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.93ms   min=541.91µs med=7.02ms  max=233.85ms p(90)=13.34ms p(95)=16.53ms  p(99.9)=28.93ms
     http_reqs......................: 723912  6028.344577/s
     iteration_duration.............: avg=8.28ms   min=828.31µs med=7.32ms  max=288.27ms p(90)=13.82ms p(95)=17.08ms  p(99.9)=29.89ms
     iterations.....................: 723812  6027.511831/s
     success_rate...................: 100.00% ✓ 723812      ✗ 0     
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

     checks.........................: 100.00% ✓ 2163087     ✗ 0     
     data_received..................: 63 GB   526 MB/s
     data_sent......................: 867 MB  7.2 MB/s
     http_req_blocked...............: avg=2.71µs   min=811ns    med=1.94µs  max=13.1ms   p(90)=2.91µs  p(95)=3.47µs   p(99.9)=27.46µs
     http_req_connecting............: avg=335ns    min=0s       med=0s      max=7.61ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.11ms   min=632.55µs med=7.18ms  max=270.86ms p(90)=13.81ms p(95)=16.81ms  p(99.9)=29.21ms
       { expected_response:true }...: avg=8.11ms   min=632.55µs med=7.18ms  max=270.86ms p(90)=13.81ms p(95)=16.81ms  p(99.9)=29.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 721129
     http_req_receiving.............: avg=108.31µs min=24.35µs  med=47.31µs max=112.34ms p(90)=84.79µs p(95)=178.99µs p(99.9)=8.52ms 
     http_req_sending...............: avg=47.08µs  min=4.2µs    med=8.14µs  max=67.45ms  p(90)=12.89µs p(95)=89.54µs  p(99.9)=6.2ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.95ms   min=587.48µs med=7.07ms  max=245.79ms p(90)=13.53ms p(95)=16.46ms  p(99.9)=28.44ms
     http_reqs......................: 721129  6005.087565/s
     iteration_duration.............: avg=8.31ms   min=891.35µs med=7.37ms  max=282.92ms p(90)=14.02ms p(95)=17.04ms  p(99.9)=29.54ms
     iterations.....................: 721029  6004.254831/s
     success_rate...................: 100.00% ✓ 721029      ✗ 0     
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

     checks.........................: 100.00% ✓ 2159895     ✗ 0     
     data_received..................: 63 GB   525 MB/s
     data_sent......................: 866 MB  7.2 MB/s
     http_req_blocked...............: avg=6.05µs   min=822ns    med=2.25µs  max=141.4ms  p(90)=3.39µs  p(95)=4.03µs   p(99.9)=30.02µs
     http_req_connecting............: avg=3.2µs    min=0s       med=0s      max=128.02ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.12ms   min=626.91µs med=7.16ms  max=199.4ms  p(90)=13.83ms p(95)=17.02ms  p(99.9)=29.89ms
       { expected_response:true }...: avg=8.12ms   min=626.91µs med=7.16ms  max=199.4ms  p(90)=13.83ms p(95)=17.02ms  p(99.9)=29.89ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 720065
     http_req_receiving.............: avg=107.84µs min=24.51µs  med=46.65µs max=86.14ms  p(90)=85.07µs p(95)=188.34µs p(99.9)=8.34ms 
     http_req_sending...............: avg=47.91µs  min=4.36µs   med=8.34µs  max=124.06ms p(90)=13.39µs p(95)=92.36µs  p(99.9)=6.18ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.96ms   min=579.25µs med=7.04ms  max=156.47ms p(90)=13.55ms p(95)=16.67ms  p(99.9)=29.19ms
     http_reqs......................: 720065  5996.107004/s
     iteration_duration.............: avg=8.32ms   min=893.85µs med=7.35ms  max=293.74ms p(90)=14.05ms p(95)=17.24ms  p(99.9)=30.24ms
     iterations.....................: 719965  5995.274286/s
     success_rate...................: 100.00% ✓ 719965      ✗ 0     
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

     checks.........................: 100.00% ✓ 2156880     ✗ 0     
     data_received..................: 63 GB   524 MB/s
     data_sent......................: 864 MB  7.2 MB/s
     http_req_blocked...............: avg=2.87µs   min=842ns    med=2.28µs  max=10.2ms   p(90)=3.33µs  p(95)=3.91µs   p(99.9)=30.56µs
     http_req_connecting............: avg=122ns    min=0s       med=0s      max=3.31ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.13ms   min=624.4µs  med=7.17ms  max=247.02ms p(90)=13.96ms p(95)=17.04ms  p(99.9)=29.66ms
       { expected_response:true }...: avg=8.13ms   min=624.4µs  med=7.17ms  max=247.02ms p(90)=13.96ms p(95)=17.04ms  p(99.9)=29.66ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 719060
     http_req_receiving.............: avg=107.46µs min=24.52µs  med=46.52µs max=65.93ms  p(90)=83.9µs  p(95)=185.63µs p(99.9)=8.15ms 
     http_req_sending...............: avg=46.05µs  min=4.43µs   med=8.57µs  max=38.91ms  p(90)=13.51µs p(95)=93.6µs   p(99.9)=5.98ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.98ms   min=572.55µs med=7.06ms  max=246.63ms p(90)=13.68ms p(95)=16.7ms   p(99.9)=28.99ms
     http_reqs......................: 719060  5987.852913/s
     iteration_duration.............: avg=8.33ms   min=866.62µs med=7.36ms  max=320.68ms p(90)=14.17ms p(95)=17.27ms  p(99.9)=30.07ms
     iterations.....................: 718960  5987.02018/s
     success_rate...................: 100.00% ✓ 718960      ✗ 0     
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

     checks.........................: 100.00% ✓ 2154405     ✗ 0     
     data_received..................: 63 GB   523 MB/s
     data_sent......................: 863 MB  7.2 MB/s
     http_req_blocked...............: avg=2.5µs    min=812ns    med=1.97µs  max=8.64ms   p(90)=2.93µs  p(95)=3.5µs    p(99.9)=27.11µs
     http_req_connecting............: avg=117ns    min=0s       med=0s      max=3.44ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.14ms   min=657.56µs med=7.19ms  max=270.04ms p(90)=13.71ms p(95)=16.88ms  p(99.9)=29.17ms
       { expected_response:true }...: avg=8.14ms   min=657.56µs med=7.19ms  max=270.04ms p(90)=13.71ms p(95)=16.88ms  p(99.9)=29.17ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 718235
     http_req_receiving.............: avg=102.15µs min=24.23µs  med=46.87µs max=69.35ms  p(90)=83.33µs p(95)=177.01µs p(99.9)=7.74ms 
     http_req_sending...............: avg=46.19µs  min=4.4µs    med=8.23µs  max=122.14ms p(90)=12.92µs p(95)=90.81µs  p(99.9)=6.01ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.99ms   min=590.67µs med=7.09ms  max=268.34ms p(90)=13.45ms p(95)=16.55ms  p(99.9)=28.66ms
     http_reqs......................: 718235  5980.646621/s
     iteration_duration.............: avg=8.34ms   min=859.34µs med=7.38ms  max=280.26ms p(90)=13.93ms p(95)=17.1ms   p(99.9)=29.55ms
     iterations.....................: 718135  5979.813934/s
     success_rate...................: 100.00% ✓ 718135      ✗ 0     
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

     checks.........................: 100.00% ✓ 2126361     ✗ 0     
     data_received..................: 62 GB   517 MB/s
     data_sent......................: 852 MB  7.1 MB/s
     http_req_blocked...............: avg=2.92µs   min=732ns    med=2.18µs  max=9.47ms   p(90)=3.31µs  p(95)=3.95µs   p(99.9)=30.67µs
     http_req_connecting............: avg=331ns    min=0s       med=0s      max=9.31ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.25ms   min=662.01µs med=7.3ms   max=221.53ms p(90)=13.91ms p(95)=17.15ms  p(99.9)=29.88ms
       { expected_response:true }...: avg=8.25ms   min=662.01µs med=7.3ms   max=221.53ms p(90)=13.91ms p(95)=17.15ms  p(99.9)=29.88ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 708887
     http_req_receiving.............: avg=103.69µs min=24.62µs  med=47.62µs max=48.37ms  p(90)=86.92µs p(95)=187.55µs p(99.9)=7.45ms 
     http_req_sending...............: avg=45.99µs  min=4.13µs   med=8.42µs  max=134.53ms p(90)=13.5µs  p(95)=94.22µs  p(99.9)=5.82ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.1ms    min=607.33µs med=7.18ms  max=221.2ms  p(90)=13.64ms p(95)=16.82ms  p(99.9)=29.36ms
     http_reqs......................: 708887  5903.064623/s
     iteration_duration.............: avg=8.45ms   min=945.88µs med=7.48ms  max=368.84ms p(90)=14.13ms p(95)=17.38ms  p(99.9)=30.28ms
     iterations.....................: 708787  5902.2319/s
     success_rate...................: 100.00% ✓ 708787      ✗ 0     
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

     checks.........................: 100.00% ✓ 1959909     ✗ 0     
     data_received..................: 57 GB   476 MB/s
     data_sent......................: 785 MB  6.5 MB/s
     http_req_blocked...............: avg=2.69µs   min=802ns    med=2.14µs  max=7.92ms   p(90)=3.41µs  p(95)=4.06µs   p(99.9)=30.95µs
     http_req_connecting............: avg=137ns    min=0s       med=0s      max=3.82ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.97ms   min=644.49µs med=7.9ms   max=268.74ms p(90)=14.76ms p(95)=18.3ms   p(99.9)=31.42ms
       { expected_response:true }...: avg=8.97ms   min=644.49µs med=7.9ms   max=268.74ms p(90)=14.76ms p(95)=18.3ms   p(99.9)=31.42ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 653403
     http_req_receiving.............: avg=105.95µs min=24.23µs  med=46.47µs max=161.5ms  p(90)=88.23µs p(95)=200.83µs p(99.9)=7.15ms 
     http_req_sending...............: avg=43.81µs  min=4.3µs    med=8.5µs   max=182.74ms p(90)=14.49µs p(95)=105.02µs p(99.9)=5.13ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.82ms   min=600.03µs med=7.77ms  max=266.45ms p(90)=14.48ms p(95)=18ms     p(99.9)=31.01ms
     http_reqs......................: 653403  5440.770024/s
     iteration_duration.............: avg=9.17ms   min=1.04ms   med=8.09ms  max=287.81ms p(90)=14.98ms p(95)=18.53ms  p(99.9)=31.68ms
     iterations.....................: 653303  5439.937342/s
     success_rate...................: 100.00% ✓ 653303      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1945836     ✗ 0     
     data_received..................: 57 GB   472 MB/s
     data_sent......................: 780 MB  6.5 MB/s
     http_req_blocked...............: avg=2.62µs  min=782ns    med=1.97µs  max=6.12ms   p(90)=3.18µs  p(95)=3.85µs   p(99.9)=28.59µs
     http_req_connecting............: avg=172ns   min=0s       med=0s      max=3.98ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.04ms  min=746.03µs med=8.16ms  max=262.64ms p(90)=13.87ms p(95)=17.34ms  p(99.9)=28.76ms
       { expected_response:true }...: avg=9.04ms  min=746.03µs med=8.16ms  max=262.64ms p(90)=13.87ms p(95)=17.34ms  p(99.9)=28.76ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 648712
     http_req_receiving.............: avg=93.58µs min=23.87µs  med=45.97µs max=188.15ms p(90)=88.86µs p(95)=187.2µs  p(99.9)=6.53ms 
     http_req_sending...............: avg=43.18µs min=4.33µs   med=8.12µs  max=130.07ms p(90)=14.25µs p(95)=101.68µs p(99.9)=4.98ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.9ms   min=700.68µs med=8.07ms  max=262.13ms p(90)=13.59ms p(95)=17.04ms  p(99.9)=28.25ms
     http_reqs......................: 648712  5401.508316/s
     iteration_duration.............: avg=9.24ms  min=1.09ms   med=8.34ms  max=278.72ms p(90)=14.08ms p(95)=17.57ms  p(99.9)=29.04ms
     iterations.....................: 648612  5400.675665/s
     success_rate...................: 100.00% ✓ 648612      ✗ 0     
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

     checks.........................: 100.00% ✓ 1930404     ✗ 0     
     data_received..................: 56 GB   469 MB/s
     data_sent......................: 774 MB  6.4 MB/s
     http_req_blocked...............: avg=2.56µs  min=831ns    med=2.03µs  max=5.49ms   p(90)=3.21µs  p(95)=3.85µs   p(99.9)=28.26µs
     http_req_connecting............: avg=141ns   min=0s       med=0s      max=3.26ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.11ms  min=776.58µs med=8.21ms  max=279.87ms p(90)=14.04ms p(95)=17.52ms  p(99.9)=28.98ms
       { expected_response:true }...: avg=9.11ms  min=776.58µs med=8.21ms  max=279.87ms p(90)=14.04ms p(95)=17.52ms  p(99.9)=28.98ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 643568
     http_req_receiving.............: avg=95.75µs min=25.25µs  med=47.33µs max=223.45ms p(90)=90.52µs p(95)=190.01µs p(99.9)=6.59ms 
     http_req_sending...............: avg=43.63µs min=4.52µs   med=8.44µs  max=86.23ms  p(90)=14.48µs p(95)=102.79µs p(99.9)=5.06ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.97ms  min=700.25µs med=8.12ms  max=279.49ms p(90)=13.76ms p(95)=17.21ms  p(99.9)=28.55ms
     http_reqs......................: 643568  5358.415577/s
     iteration_duration.............: avg=9.31ms  min=1.19ms   med=8.4ms   max=288.15ms p(90)=14.26ms p(95)=17.75ms  p(99.9)=29.28ms
     iterations.....................: 643468  5357.582967/s
     success_rate...................: 100.00% ✓ 643468      ✗ 0     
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

     checks.........................: 100.00% ✓ 702480      ✗ 0     
     data_received..................: 21 GB   171 MB/s
     data_sent......................: 282 MB  2.3 MB/s
     http_req_blocked...............: avg=3µs     min=922ns   med=2.22µs  max=4.02ms   p(90)=3.89µs   p(95)=4.85µs   p(99.9)=30.15µs
     http_req_connecting............: avg=392ns   min=0s      med=0s      max=3.98ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=25.39ms min=1.54ms  med=25.18ms max=295.47ms p(90)=30.07ms  p(95)=31.61ms  p(99.9)=39.83ms
       { expected_response:true }...: avg=25.39ms min=1.54ms  med=25.18ms max=295.47ms p(90)=30.07ms  p(95)=31.61ms  p(99.9)=39.83ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 234260
     http_req_receiving.............: avg=77.9µs  min=28.44µs med=60.4µs  max=88.01ms  p(90)=104.86µs p(95)=133.48µs p(99.9)=1ms    
     http_req_sending...............: avg=27.29µs min=4.76µs  med=10.26µs max=121.94ms p(90)=18µs     p(95)=26.82µs  p(99.9)=1.02ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=25.29ms min=1.49ms  med=25.08ms max=295.18ms p(90)=29.96ms  p(95)=31.5ms   p(99.9)=39.7ms 
     http_reqs......................: 234260  1948.558303/s
     iteration_duration.............: avg=25.61ms min=3.79ms  med=25.38ms max=307.74ms p(90)=30.27ms  p(95)=31.81ms  p(99.9)=40.06ms
     iterations.....................: 234160  1947.72651/s
     success_rate...................: 100.00% ✓ 234160      ✗ 0     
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

     checks.........................: 100.00% ✓ 617589      ✗ 0     
     data_received..................: 18 GB   150 MB/s
     data_sent......................: 248 MB  2.1 MB/s
     http_req_blocked...............: avg=3.63µs  min=1.1µs   med=2.88µs  max=4.21ms   p(90)=4.38µs  p(95)=5.07µs   p(99.9)=37.27µs 
     http_req_connecting............: avg=457ns   min=0s      med=0s      max=4.17ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=28.9ms  min=1.74ms  med=28.09ms max=293.08ms p(90)=40.89ms p(95)=45.09ms  p(99.9)=67.36ms 
       { expected_response:true }...: avg=28.9ms  min=1.74ms  med=28.09ms max=293.08ms p(90)=40.89ms p(95)=45.09ms  p(99.9)=67.36ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 205963
     http_req_receiving.............: avg=74.33µs min=27.05µs med=59.51µs max=134.45ms p(90)=95.91µs p(95)=112.38µs p(99.9)=948.69µs
     http_req_sending...............: avg=24.89µs min=5.06µs  med=11.86µs max=170.94ms p(90)=17.86µs p(95)=22.13µs  p(99.9)=818.66µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.8ms  min=1.65ms  med=28ms    max=292.77ms p(90)=40.79ms p(95)=44.99ms  p(99.9)=67.21ms 
     http_reqs......................: 205963  1712.938204/s
     iteration_duration.............: avg=29.13ms min=4.71ms  med=28.3ms  max=310.35ms p(90)=41.09ms p(95)=45.29ms  p(99.9)=67.86ms 
     iterations.....................: 205863  1712.106531/s
     success_rate...................: 100.00% ✓ 205863      ✗ 0     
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

     checks.........................: 100.00% ✓ 539730      ✗ 0     
     data_received..................: 16 GB   131 MB/s
     data_sent......................: 216 MB  1.8 MB/s
     http_req_blocked...............: avg=3.3µs   min=1.03µs  med=2.45µs  max=4.2ms    p(90)=3.9µs   p(95)=4.61µs   p(99.9)=33.94µs 
     http_req_connecting............: avg=541ns   min=0s      med=0s      max=4.15ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.12ms min=1.9ms   med=32.16ms max=288.63ms p(90)=48.61ms p(95)=53.78ms  p(99.9)=78.22ms 
       { expected_response:true }...: avg=33.12ms min=1.9ms   med=32.16ms max=288.63ms p(90)=48.61ms p(95)=53.78ms  p(99.9)=78.22ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 180010
     http_req_receiving.............: avg=72.22µs min=25.25µs med=59.39µs max=173.24ms p(90)=95.01µs p(95)=111.13µs p(99.9)=732.95µs
     http_req_sending...............: avg=20.45µs min=4.71µs  med=10.53µs max=66.18ms  p(90)=16.14µs p(95)=20.07µs  p(99.9)=765.88µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.03ms min=1.82ms  med=32.07ms max=288.32ms p(90)=48.51ms p(95)=53.68ms  p(99.9)=77.98ms 
     http_reqs......................: 180010  1496.967049/s
     iteration_duration.............: avg=33.34ms min=3.71ms  med=32.36ms max=297.78ms p(90)=48.81ms p(95)=53.97ms  p(99.9)=78.72ms 
     iterations.....................: 179910  1496.135447/s
     success_rate...................: 100.00% ✓ 179910      ✗ 0     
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

     checks.........................: 100.00% ✓ 378966      ✗ 0     
     data_received..................: 11 GB   92 MB/s
     data_sent......................: 152 MB  1.3 MB/s
     http_req_blocked...............: avg=3.02µs  min=912ns   med=2.21µs  max=3.5ms    p(90)=3.59µs  p(95)=4.19µs   p(99.9)=31.88µs 
     http_req_connecting............: avg=538ns   min=0s      med=0s      max=3.45ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=47.25ms min=1.91ms  med=41.99ms max=291.2ms  p(90)=63.89ms p(95)=71.55ms  p(99.9)=138.86ms
       { expected_response:true }...: avg=47.25ms min=1.91ms  med=41.99ms max=291.2ms  p(90)=63.89ms p(95)=71.55ms  p(99.9)=138.86ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 126422
     http_req_receiving.............: avg=68.32µs min=26.15µs med=57.41µs max=197.32ms p(90)=89.51µs p(95)=101.66µs p(99.9)=579.92µs
     http_req_sending...............: avg=17.31µs min=4.64µs  med=10.57µs max=82.9ms   p(90)=16.55µs p(95)=18.75µs  p(99.9)=620.31µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.17ms min=1.84ms  med=41.91ms max=286.98ms p(90)=63.8ms  p(95)=71.45ms  p(99.9)=138.58ms
     http_reqs......................: 126422  1050.962107/s
     iteration_duration.............: avg=47.49ms min=19.64ms med=42.19ms max=297.57ms p(90)=64.09ms p(95)=71.77ms  p(99.9)=139.76ms
     iterations.....................: 126322  1050.130795/s
     success_rate...................: 100.00% ✓ 126322      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.9f19fcef)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 208257     ✗ 0    
     data_received..................: 6.1 GB  50 MB/s
     data_sent......................: 84 MB   693 kB/s
     http_req_blocked...............: avg=7.08µs  min=1.1µs   med=3.06µs  max=8.53ms   p(90)=4.49µs   p(95)=5.07µs   p(99.9)=41.89µs 
     http_req_connecting............: avg=3.45µs  min=0s      med=0s      max=8.46ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=86.06ms min=3.82ms  med=84.87ms max=308.72ms p(90)=110.62ms p(95)=118.55ms p(99.9)=155.85ms
       { expected_response:true }...: avg=86.06ms min=3.82ms  med=84.87ms max=308.72ms p(90)=110.62ms p(95)=118.55ms p(99.9)=155.85ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 69519
     http_req_receiving.............: avg=81.17µs min=28.15µs med=73.29µs max=159.64ms p(90)=103.49µs p(95)=115.09µs p(99.9)=533.78µs
     http_req_sending...............: avg=21.59µs min=4.92µs  med=14.9µs  max=129.32ms p(90)=19.95µs  p(95)=21.85µs  p(99.9)=635.89µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=85.96ms min=3.75ms  med=84.77ms max=298.79ms p(90)=110.52ms p(95)=118.45ms p(99.9)=155.57ms
     http_reqs......................: 69519   576.825796/s
     iteration_duration.............: avg=86.44ms min=12.85ms med=85.14ms max=326.04ms p(90)=110.88ms p(95)=118.81ms p(99.9)=156.77ms
     iterations.....................: 69419   575.996058/s
     success_rate...................: 100.00% ✓ 69419      ✗ 0    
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

     checks.........................: 100.00% ✓ 183441     ✗ 0    
     data_received..................: 5.4 GB  44 MB/s
     data_sent......................: 74 MB   610 kB/s
     http_req_blocked...............: avg=4.71µs   min=1.24µs  med=2.99µs  max=4.2ms    p(90)=4.35µs   p(95)=4.9µs    p(99.9)=51.02µs 
     http_req_connecting............: avg=1.49µs   min=0s      med=0s      max=4.15ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=97.75ms  min=4.11ms  med=97.21ms max=342.97ms p(90)=120.68ms p(95)=127.8ms  p(99.9)=162.86ms
       { expected_response:true }...: avg=97.75ms  min=4.11ms  med=97.21ms max=342.97ms p(90)=120.68ms p(95)=127.8ms  p(99.9)=162.86ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61247
     http_req_receiving.............: avg=113.02µs min=30.05µs med=70.94µs max=171.11ms p(90)=102.95µs p(95)=114.92µs p(99.9)=623.14µs
     http_req_sending...............: avg=28.22µs  min=5.19µs  med=13.87µs max=238.28ms p(90)=19.2µs   p(95)=21.12µs  p(99.9)=535.84µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=97.61ms  min=3.96ms  med=97.11ms max=298.3ms  p(90)=120.57ms p(95)=127.67ms p(99.9)=160.62ms
     http_reqs......................: 61247   508.050688/s
     iteration_duration.............: avg=98.14ms  min=9.93ms  med=97.48ms max=345.53ms p(90)=120.93ms p(95)=128.06ms p(99.9)=164.5ms 
     iterations.....................: 61147   507.221177/s
     success_rate...................: 100.00% ✓ 61147      ✗ 0    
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

     checks.........................: 100.00% ✓ 143751     ✗ 0    
     data_received..................: 4.2 GB  35 MB/s
     data_sent......................: 58 MB   478 kB/s
     http_req_blocked...............: avg=3.87µs   min=1.06µs  med=2.68µs   max=2.73ms   p(90)=4.1µs    p(95)=4.63µs   p(99.9)=147.53µs
     http_req_connecting............: avg=983ns    min=0s      med=0s       max=2.69ms   p(90)=0s       p(95)=0s       p(99.9)=50.63µs 
     http_req_duration..............: avg=124.77ms min=4.88ms  med=120.64ms max=331.52ms p(90)=141.68ms p(95)=153.62ms p(99.9)=299.67ms
       { expected_response:true }...: avg=124.77ms min=4.88ms  med=120.64ms max=331.52ms p(90)=141.68ms p(95)=153.62ms p(99.9)=299.67ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 48017
     http_req_receiving.............: avg=81.68µs  min=29.47µs med=72.86µs  max=78.65ms  p(90)=106.66µs p(95)=119.95µs p(99.9)=662.2µs 
     http_req_sending...............: avg=25.89µs  min=4.94µs  med=13.66µs  max=107.32ms p(90)=19.12µs  p(95)=20.88µs  p(99.9)=434.18µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=124.66ms min=4.8ms   med=120.55ms max=331.4ms  p(90)=141.57ms p(95)=153.46ms p(99.9)=299.61ms
     http_reqs......................: 48017   397.648422/s
     iteration_duration.............: avg=125.27ms min=30.57ms med=120.9ms  max=331.77ms p(90)=141.93ms p(95)=153.94ms p(99.9)=300.11ms
     iterations.....................: 47917   396.820281/s
     success_rate...................: 100.00% ✓ 47917      ✗ 0    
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

     checks.........................: 100.00% ✓ 100956     ✗ 0    
     data_received..................: 3.0 GB  24 MB/s
     data_sent......................: 41 MB   335 kB/s
     http_req_blocked...............: avg=5.4µs    min=1.31µs  med=3.29µs   max=6.05ms   p(90)=4.63µs   p(95)=5.18µs   p(99.9)=665.73µs
     http_req_connecting............: avg=1.51µs   min=0s      med=0s       max=2.71ms   p(90)=0s       p(95)=0s       p(99.9)=522.7µs 
     http_req_duration..............: avg=177.6ms  min=7.53ms  med=170.71ms max=330.51ms p(90)=211.71ms p(95)=216.58ms p(99.9)=278.29ms
       { expected_response:true }...: avg=177.6ms  min=7.53ms  med=170.71ms max=330.51ms p(90)=211.71ms p(95)=216.58ms p(99.9)=278.29ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33752
     http_req_receiving.............: avg=89.68µs  min=33.47µs med=84.22µs  max=36.58ms  p(90)=114.26µs p(95)=125.43µs p(99.9)=480.65µs
     http_req_sending...............: avg=25.43µs  min=5.52µs  med=16.55µs  max=68.68ms  p(90)=20.91µs  p(95)=22.68µs  p(99.9)=393.42µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=177.48ms min=7.44ms  med=170.61ms max=330.41ms p(90)=211.58ms p(95)=216.47ms p(99.9)=278.17ms
     http_reqs......................: 33752   279.036392/s
     iteration_duration.............: avg=178.38ms min=65.58ms med=171ms    max=342.55ms p(90)=211.98ms p(95)=216.87ms p(99.9)=279.21ms
     iterations.....................: 33652   278.209667/s
     success_rate...................: 100.00% ✓ 33652      ✗ 0    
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

