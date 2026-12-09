## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-aot-11 | 16.8.1 | 3,943 | 3,953 | 3,935 | 0.2% | 88 MB | 22.7 KB |  |
| nitro-router | 16.8.0-rc.1 | 3,941 | 3,954 | 3,934 | 0.2% | 122 MB | 31.6 KB |  |
| fusion-net-11 | 16.8.1 | 3,931 | 3,940 | 3,914 | 0.3% | 348 MB | 90.7 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,908 | 3,931 | 3,895 | 0.4% | 2,311 MB | 605.6 KB |  |
| fusion-fed-aot-11 | 16.8.1 | 3,898 | 3,904 | 3,858 | 0.5% | 85 MB | 22.3 KB |  |
| fusion-fed-net-11 | 16.8.1 | 3,895 | 3,916 | 3,881 | 0.3% | 341 MB | 89.6 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 3,880 | 3,884 | 3,860 | 0.2% | 118 MB | 31.0 KB |  |
| hive-router-nightly | v0.3.26-nightly.839faefe | 3,643 | 3,666 | 3,622 | 0.5% | 83 MB | 23.4 KB |  |
| hive-router | v0.3.26 | 3,634 | 3,648 | 3,620 | 0.3% | 82 MB | 23.2 KB |  |
| caliban | 3.2.1 | 1,726 | 1,727 | 1,723 | 0.1% | 5,412 MB | 3,210.5 KB |  |
| grafbase | 0.53.5 | 1,586 | 1,601 | 1,583 | 0.5% | 100 MB | 64.6 KB |  |
| cosmo | 0.382.0 | 1,448 | 1,451 | 1,447 | 0.1% | 159 MB | 112.8 KB |  |
| hive-gateway-router-runtime | 3.0.1 | 599 | 602 | 595 | 0.4% | 2,699 MB | 4,613.4 KB |  |
| apollo-router | v2.19.2 | 558 | 558 | 558 | 0.0% | 184 MB | 337.6 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.9b2d82f2 | 544 | 551 | 543 | 0.6% | 184 MB | 345.6 KB |  |
| hive-gateway | 3.0.1 | 315 | 316 | 313 | 0.4% | 3,328 MB | 10,817.6 KB |  |
| apollo-gateway | 2.14.5 | 266 | 267 | 264 | 0.5% | 2,062 MB | 7,936.6 KB |  |


### Details

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1430478     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 573 MB  4.7 MB/s
     http_req_blocked...............: avg=2.73µs  min=832ns   med=2.18µs  max=3.77ms   p(90)=3.48µs  p(95)=4.21µs   p(99.9)=29.98µs
     http_req_connecting............: avg=193ns   min=0s      med=0s      max=3.72ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.38ms min=7.93ms  med=11.84ms max=284.09ms p(90)=15.31ms p(95)=16.76ms  p(99.9)=25.01ms
       { expected_response:true }...: avg=12.38ms min=7.93ms  med=11.84ms max=284.09ms p(90)=15.31ms p(95)=16.76ms  p(99.9)=25.01ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 476926
     http_req_receiving.............: avg=72.73µs min=23.75µs med=43.36µs max=235.37ms p(90)=92.43µs p(95)=192.81µs p(99.9)=2.13ms 
     http_req_sending...............: avg=34.2µs  min=4.29µs  med=8.21µs  max=234.64ms p(90)=16.63µs p(95)=101.86µs p(99.9)=2.1ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.27ms min=7.87ms  med=11.75ms max=277.25ms p(90)=15.17ms p(95)=16.59ms  p(99.9)=24.8ms 
     http_reqs......................: 476926  3943.851655/s
     iteration_duration.............: avg=12.57ms min=8.15ms  med=12.03ms max=312.95ms p(90)=15.51ms p(95)=16.96ms  p(99.9)=25.29ms
     iterations.....................: 476826  3943.024723/s
     success_rate...................: 100.00% ✓ 476826      ✗ 0     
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

     checks.........................: 100.00% ✓ 1429818     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 573 MB  4.7 MB/s
     http_req_blocked...............: avg=2.4µs   min=801ns   med=1.85µs  max=4.53ms   p(90)=2.95µs  p(95)=3.58µs  p(99.9)=24.29µs
     http_req_connecting............: avg=202ns   min=0s      med=0s      max=4.48ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=12.38ms min=7.97ms  med=11.92ms max=266.38ms p(90)=15.14ms p(95)=16.45ms p(99.9)=23.8ms 
       { expected_response:true }...: avg=12.38ms min=7.97ms  med=11.92ms max=266.38ms p(90)=15.14ms p(95)=16.45ms p(99.9)=23.8ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 476706
     http_req_receiving.............: avg=69.02µs min=23.71µs med=43.11µs max=205.35ms p(90)=88.1µs  p(95)=177.5µs p(99.9)=1.91ms 
     http_req_sending...............: avg=32.47µs min=4.39µs  med=7.95µs  max=123.07ms p(90)=15.78µs p(95)=94.14µs p(99.9)=1.89ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=12.28ms min=7.87ms  med=11.82ms max=265.63ms p(90)=15.01ms p(95)=16.3ms  p(99.9)=23.57ms
     http_reqs......................: 476706  3941.780361/s
     iteration_duration.............: avg=12.58ms min=8.14ms  med=12.1ms  max=276.19ms p(90)=15.33ms p(95)=16.64ms p(99.9)=24.03ms
     iterations.....................: 476606  3940.953482/s
     success_rate...................: 100.00% ✓ 476606      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1426161     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 571 MB  4.7 MB/s
     http_req_blocked...............: avg=2.81µs  min=922ns   med=2.26µs  max=7.05ms   p(90)=3.55µs  p(95)=4.29µs   p(99.9)=30.65µs
     http_req_connecting............: avg=195ns   min=0s      med=0s      max=3.91ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.41ms min=7.84ms  med=11.86ms max=273.06ms p(90)=15.4ms  p(95)=16.9ms   p(99.9)=24.6ms 
       { expected_response:true }...: avg=12.41ms min=7.84ms  med=11.86ms max=273.06ms p(90)=15.4ms  p(95)=16.9ms   p(99.9)=24.6ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 475487
     http_req_receiving.............: avg=74.1µs  min=24.37µs med=44.77µs max=155.47ms p(90)=92.57µs p(95)=189.64µs p(99.9)=2.32ms 
     http_req_sending...............: avg=36.11µs min=4.57µs  med=8.54µs  max=145.86ms p(90)=16.65µs p(95)=102.43µs p(99.9)=2.21ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.3ms  min=7.75ms  med=11.76ms max=272.37ms p(90)=15.25ms p(95)=16.73ms  p(99.9)=24.37ms
     http_reqs......................: 475487  3931.963922/s
     iteration_duration.............: avg=12.61ms min=7.98ms  med=12.05ms max=291ms    p(90)=15.6ms  p(95)=17.11ms  p(99.9)=24.85ms
     iterations.....................: 475387  3931.136988/s
     success_rate...................: 100.00% ✓ 475387      ✗ 0     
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

     checks.........................: 100.00% ✓ 1417542     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.98µs  min=902ns   med=2.4µs   max=3.78ms   p(90)=3.79µs  p(95)=4.54µs   p(99.9)=34.77µs
     http_req_connecting............: avg=212ns   min=0s      med=0s      max=3.74ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.49ms min=7.92ms  med=11.95ms max=273.46ms p(90)=15.35ms p(95)=16.86ms  p(99.9)=24.78ms
       { expected_response:true }...: avg=12.49ms min=7.92ms  med=11.95ms max=273.46ms p(90)=15.35ms p(95)=16.86ms  p(99.9)=24.78ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472614
     http_req_receiving.............: avg=75.29µs min=23.65µs med=45.44µs max=191.92ms p(90)=95.03µs p(95)=196.29µs p(99.9)=2.17ms 
     http_req_sending...............: avg=35.19µs min=4.38µs  med=8.86µs  max=197ms    p(90)=17.22µs p(95)=105.36µs p(99.9)=1.89ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.38ms min=7.87ms  med=11.86ms max=266.6ms  p(90)=15.2ms  p(95)=16.68ms  p(99.9)=24.48ms
     http_reqs......................: 472614  3908.021423/s
     iteration_duration.............: avg=12.68ms min=8.1ms   med=12.14ms max=288.42ms p(90)=15.55ms p(95)=17.06ms  p(99.9)=25.02ms
     iterations.....................: 472514  3907.194528/s
     success_rate...................: 100.00% ✓ 472514      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1414104     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=2.67µs  min=791ns   med=1.85µs  max=7.38ms   p(90)=3.03µs  p(95)=3.77µs   p(99.9)=26µs   
     http_req_connecting............: avg=442ns   min=0s      med=0s      max=7.35ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.53ms min=7.93ms  med=12.05ms max=272.77ms p(90)=15.39ms p(95)=16.69ms  p(99.9)=24.17ms
       { expected_response:true }...: avg=12.53ms min=7.93ms  med=12.05ms max=272.77ms p(90)=15.39ms p(95)=16.69ms  p(99.9)=24.17ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471468
     http_req_receiving.............: avg=69.92µs min=23.59µs med=43.58µs max=199.52ms p(90)=89.05µs p(95)=172.65µs p(99.9)=1.95ms 
     http_req_sending...............: avg=32.24µs min=3.99µs  med=7.74µs  max=202.21ms p(90)=15.06µs p(95)=91.83µs  p(99.9)=2ms    
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.42ms min=7.89ms  med=11.96ms max=271.04ms p(90)=15.26ms p(95)=16.54ms  p(99.9)=23.91ms
     http_reqs......................: 471468  3898.695251/s
     iteration_duration.............: avg=12.72ms min=8.09ms  med=12.24ms max=286.95ms p(90)=15.58ms p(95)=16.88ms  p(99.9)=24.4ms 
     iterations.....................: 471368  3897.868324/s
     success_rate...................: 100.00% ✓ 471368      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1412898     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 566 MB  4.7 MB/s
     http_req_blocked...............: avg=2.77µs  min=911ns   med=2.24µs  max=3.74ms   p(90)=3.55µs  p(95)=4.28µs   p(99.9)=28.78µs
     http_req_connecting............: avg=188ns   min=0s      med=0s      max=3.69ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.53ms min=8ms     med=12.01ms max=286.01ms p(90)=15.54ms p(95)=16.97ms  p(99.9)=24.73ms
       { expected_response:true }...: avg=12.53ms min=8ms     med=12.01ms max=286.01ms p(90)=15.54ms p(95)=16.97ms  p(99.9)=24.73ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471066
     http_req_receiving.............: avg=74.09µs min=24.12µs med=45.34µs max=195.27ms p(90)=94.21µs p(95)=190.52µs p(99.9)=2.17ms 
     http_req_sending...............: avg=34.83µs min=4.21µs  med=8.42µs  max=190.45ms p(90)=16.67µs p(95)=100.75µs p(99.9)=2.17ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.42ms min=7.94ms  med=11.91ms max=277.46ms p(90)=15.4ms  p(95)=16.8ms   p(99.9)=24.51ms
     http_reqs......................: 471066  3895.406326/s
     iteration_duration.............: avg=12.73ms min=8.14ms  med=12.2ms  max=296.84ms p(90)=15.74ms p(95)=17.17ms  p(99.9)=25ms   
     iterations.....................: 470966  3894.579392/s
     success_rate...................: 100.00% ✓ 470966      ✗ 0     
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

     checks.........................: 100.00% ✓ 1407738     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 564 MB  4.7 MB/s
     http_req_blocked...............: avg=2.85µs  min=852ns   med=2.29µs  max=3.63ms   p(90)=3.58µs  p(95)=4.3µs    p(99.9)=31.05µs
     http_req_connecting............: avg=216ns   min=0s      med=0s      max=3.57ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.58ms min=7.94ms  med=12.07ms max=300.93ms p(90)=15.5ms  p(95)=16.92ms  p(99.9)=25.01ms
       { expected_response:true }...: avg=12.58ms min=7.94ms  med=12.07ms max=300.93ms p(90)=15.5ms  p(95)=16.92ms  p(99.9)=25.01ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 469346
     http_req_receiving.............: avg=83.53µs min=24.08µs med=45.13µs max=244.26ms p(90)=94.21µs p(95)=190.58µs p(99.9)=2.16ms 
     http_req_sending...............: avg=34.12µs min=4.31µs  med=8.49µs  max=179.68ms p(90)=16.67µs p(95)=101.28µs p(99.9)=2ms    
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.46ms min=7.88ms  med=11.97ms max=76.7ms   p(90)=15.35ms p(95)=16.76ms  p(99.9)=24.74ms
     http_reqs......................: 469346  3880.831414/s
     iteration_duration.............: avg=12.77ms min=8.11ms  med=12.26ms max=313.64ms p(90)=15.69ms p(95)=17.12ms  p(99.9)=25.31ms
     iterations.....................: 469246  3880.004555/s
     success_rate...................: 100.00% ✓ 469246      ✗ 0     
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

     checks.........................: 100.00% ✓ 1321773     ✗ 0     
     data_received..................: 39 GB   319 MB/s
     data_sent......................: 530 MB  4.4 MB/s
     http_req_blocked...............: avg=2.48µs  min=801ns   med=1.89µs  max=4.44ms   p(90)=3.19µs  p(95)=3.93µs   p(99.9)=27.65µs
     http_req_connecting............: avg=222ns   min=0s      med=0s      max=4.39ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.42ms min=8.1ms   med=13.02ms max=266.62ms p(90)=16.3ms  p(95)=17.5ms   p(99.9)=24.26ms
       { expected_response:true }...: avg=13.42ms min=8.1ms   med=13.02ms max=266.62ms p(90)=16.3ms  p(95)=17.5ms   p(99.9)=24.26ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 440691
     http_req_receiving.............: avg=78.81µs min=23.48µs med=42.89µs max=239.96ms p(90)=88.5µs  p(95)=167.95µs p(99.9)=1.65ms 
     http_req_sending...............: avg=30.21µs min=4.04µs  med=7.96µs  max=32.15ms  p(90)=15.61µs p(95)=93.62µs  p(99.9)=1.63ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.31ms min=8.05ms  med=12.93ms max=134.37ms p(90)=16.19ms p(95)=17.38ms  p(99.9)=24.07ms
     http_reqs......................: 440691  3643.623525/s
     iteration_duration.............: avg=13.6ms  min=8.31ms  med=13.2ms  max=304.44ms p(90)=16.48ms p(95)=17.68ms  p(99.9)=24.47ms
     iterations.....................: 440591  3642.796727/s
     success_rate...................: 100.00% ✓ 440591      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router (HotChocolate subgraphs) (v0.3.26)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1318530     ✗ 0     
     data_received..................: 38 GB   318 MB/s
     data_sent......................: 528 MB  4.4 MB/s
     http_req_blocked...............: avg=2.92µs  min=922ns  med=2.32µs  max=4.52ms   p(90)=3.74µs  p(95)=4.48µs   p(99.9)=31.45µs
     http_req_connecting............: avg=232ns   min=0s     med=0s      max=4.46ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.44ms min=8.16ms med=12.97ms max=290.84ms p(90)=16.5ms  p(95)=17.86ms  p(99.9)=25.64ms
       { expected_response:true }...: avg=13.44ms min=8.16ms med=12.97ms max=290.84ms p(90)=16.5ms  p(95)=17.86ms  p(99.9)=25.64ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 439610
     http_req_receiving.............: avg=75.26µs min=25.2µs med=46.84µs max=163.73ms p(90)=97.71µs p(95)=189.84µs p(99.9)=2.06ms 
     http_req_sending...............: avg=36.33µs min=4.41µs med=8.78µs  max=229.92ms p(90)=17.75µs p(95)=103.7µs  p(99.9)=1.96ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.33ms min=8.05ms med=12.87ms max=290.24ms p(90)=16.37ms p(95)=17.72ms  p(99.9)=25.35ms
     http_reqs......................: 439610  3634.645025/s
     iteration_duration.............: avg=13.64ms min=8.34ms med=13.16ms max=300.46ms p(90)=16.7ms  p(95)=18.06ms  p(99.9)=25.87ms
     iterations.....................: 439510  3633.818236/s
     success_rate...................: 100.00% ✓ 439510      ✗ 0     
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

     checks.........................: 100.00% ✓ 631290      ✗ 0     
     data_received..................: 18 GB   151 MB/s
     data_sent......................: 253 MB  2.1 MB/s
     http_req_blocked...............: avg=3.23µs  min=882ns   med=2.35µs  max=4.06ms   p(90)=4.26µs   p(95)=5.15µs   p(99.9)=36.23µs 
     http_req_connecting............: avg=472ns   min=0s      med=0s      max=4.01ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=28.28ms min=17.64ms med=27.82ms max=298.96ms p(90)=32.52ms  p(95)=34.25ms  p(99.9)=44.09ms 
       { expected_response:true }...: avg=28.28ms min=17.64ms med=27.82ms max=298.96ms p(90)=32.52ms  p(95)=34.25ms  p(99.9)=44.09ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 210530
     http_req_receiving.............: avg=70.85µs min=23.69µs med=54.62µs max=106.8ms  p(90)=100.18µs p(95)=124.45µs p(99.9)=913µs   
     http_req_sending...............: avg=24.26µs min=4.62µs  med=10.79µs max=143.32ms p(90)=20.05µs  p(95)=25.17µs  p(99.9)=847.12µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.18ms min=17.49ms med=27.73ms max=298.72ms p(90)=32.43ms  p(95)=34.15ms  p(99.9)=43.87ms 
     http_reqs......................: 210530  1726.97022/s
     iteration_duration.............: avg=28.5ms  min=18.94ms med=28.03ms max=309.36ms p(90)=32.73ms  p(95)=34.46ms  p(99.9)=44.38ms 
     iterations.....................: 210430  1726.149924/s
     success_rate...................: 100.00% ✓ 210430      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 579891      ✗ 0     
     data_received..................: 17 GB   139 MB/s
     data_sent......................: 232 MB  1.9 MB/s
     http_req_blocked...............: avg=3.32µs  min=851ns   med=2.24µs  max=9.11ms   p(90)=4.52µs   p(95)=5.45µs  p(99.9)=30.64µs
     http_req_connecting............: avg=494ns   min=0s      med=0s      max=5.42ms   p(90)=0s       p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=30.78ms min=17.35ms med=30.42ms max=292.18ms p(90)=35.68ms  p(95)=37.17ms p(99.9)=44.8ms 
       { expected_response:true }...: avg=30.78ms min=17.35ms med=30.42ms max=292.18ms p(90)=35.68ms  p(95)=37.17ms p(99.9)=44.8ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 193397
     http_req_receiving.............: avg=76.81µs min=25.68µs med=54.51µs max=111.43ms p(90)=114.39µs p(95)=150.4µs p(99.9)=1.21ms 
     http_req_sending...............: avg=26.64µs min=4.56µs  med=9.35µs  max=155.34ms p(90)=21.38µs  p(95)=29.92µs p(99.9)=1.13ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=30.68ms min=17.2ms  med=30.33ms max=291.39ms p(90)=35.58ms  p(95)=37.07ms p(99.9)=44.51ms
     http_reqs......................: 193397  1586.506374/s
     iteration_duration.............: avg=31.03ms min=19.91ms med=30.65ms max=301.11ms p(90)=35.9ms   p(95)=37.39ms p(99.9)=45.09ms
     iterations.....................: 193297  1585.686037/s
     success_rate...................: 100.00% ✓ 193297      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 529725      ✗ 0     
     data_received..................: 16 GB   127 MB/s
     data_sent......................: 212 MB  1.7 MB/s
     http_req_blocked...............: avg=4.21µs  min=1.02µs  med=2.58µs  max=9.04ms   p(90)=4.17µs  p(95)=4.94µs   p(99.9)=35µs    
     http_req_connecting............: avg=1.28µs  min=0s      med=0s      max=9.01ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.76ms min=17.99ms med=33.1ms  max=294.28ms p(90)=40.6ms  p(95)=42.97ms  p(99.9)=55.47ms 
       { expected_response:true }...: avg=33.76ms min=17.99ms med=33.1ms  max=294.28ms p(90)=40.6ms  p(95)=42.97ms  p(99.9)=55.47ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 176675
     http_req_receiving.............: avg=74.28µs min=25.26µs med=59.46µs max=192.03ms p(90)=98.12µs p(95)=116.58µs p(99.9)=780.67µs
     http_req_sending...............: avg=24.58µs min=4.8µs   med=11.05µs max=183.87ms p(90)=17.63µs p(95)=21.73µs  p(99.9)=832.68µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.66ms min=17.91ms med=33.01ms max=293.19ms p(90)=40.51ms p(95)=42.87ms  p(99.9)=55.23ms 
     http_reqs......................: 176675  1448.909269/s
     iteration_duration.............: avg=33.97ms min=20.24ms med=33.3ms  max=310.29ms p(90)=40.81ms p(95)=43.17ms  p(99.9)=55.77ms 
     iterations.....................: 176575  1448.08917/s
     success_rate...................: 100.00% ✓ 176575      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 219417     ✗ 0    
     data_received..................: 6.4 GB  53 MB/s
     data_sent......................: 88 MB   720 kB/s
     http_req_blocked...............: avg=5.96µs  min=1.13µs  med=3.11µs  max=8.72ms   p(90)=4.69µs   p(95)=5.38µs   p(99.9)=40.42µs 
     http_req_connecting............: avg=2.46µs  min=0s      med=0s      max=8.67ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=81.7ms  min=19.18ms med=78ms    max=322.65ms p(90)=98.81ms  p(95)=111.88ms p(99.9)=244.48ms
       { expected_response:true }...: avg=81.7ms  min=19.18ms med=78ms    max=322.65ms p(90)=98.81ms  p(95)=111.88ms p(99.9)=244.48ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 73239
     http_req_receiving.............: avg=80.61µs min=29.43µs med=73.12µs max=35.65ms  p(90)=107.22µs p(95)=120.26µs p(99.9)=636.83µs
     http_req_sending...............: avg=24.97µs min=5.11µs  med=14.62µs max=166.15ms p(90)=20.42µs  p(95)=22.61µs  p(99.9)=650.37µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=81.59ms min=19.11ms med=77.91ms max=317.91ms p(90)=98.71ms  p(95)=111.76ms p(99.9)=244.39ms
     http_reqs......................: 73239   599.724135/s
     iteration_duration.............: avg=82.02ms min=38.83ms med=78.25ms max=334.4ms  p(90)=99.07ms  p(95)=112.17ms p(99.9)=245.55ms
     iterations.....................: 73139   598.905276/s
     success_rate...................: 100.00% ✓ 73139      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 204486     ✗ 0    
     data_received..................: 6.0 GB  49 MB/s
     data_sent......................: 82 MB   671 kB/s
     http_req_blocked...............: avg=3.91µs  min=992ns   med=2.59µs  max=3.44ms   p(90)=4.1µs    p(95)=4.67µs   p(99.9)=45.31µs 
     http_req_connecting............: avg=1.07µs  min=0s      med=0s      max=3.41ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.69ms min=19.93ms med=86.91ms max=320.41ms p(90)=104.73ms p(95)=110.29ms p(99.9)=137.21ms
       { expected_response:true }...: avg=87.69ms min=19.93ms med=86.91ms max=320.41ms p(90)=104.73ms p(95)=110.29ms p(99.9)=137.21ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 68262
     http_req_receiving.............: avg=79.37µs min=26.7µs  med=68.05µs max=151.49ms p(90)=103.4µs  p(95)=116.73µs p(99.9)=582.11µs
     http_req_sending...............: avg=24.7µs  min=4.79µs  med=12.95µs max=135.17ms p(90)=19.54µs  p(95)=21.63µs  p(99.9)=537.34µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.59ms min=19.8ms  med=86.82ms max=296.48ms p(90)=104.64ms p(95)=110.2ms  p(99.9)=136.55ms
     http_reqs......................: 68262   558.71219/s
     iteration_duration.............: avg=88.03ms min=34.13ms med=87.16ms max=328.57ms p(90)=104.96ms p(95)=110.53ms p(99.9)=139.34ms
     iterations.....................: 68162   557.893708/s
     success_rate...................: 100.00% ✓ 68162      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.9b2d82f2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 199422     ✗ 0    
     data_received..................: 5.8 GB  48 MB/s
     data_sent......................: 80 MB   654 kB/s
     http_req_blocked...............: avg=3.55µs  min=1.05µs  med=2.66µs  max=1.99ms   p(90)=4.14µs   p(95)=4.71µs   p(99.9)=43.28µs 
     http_req_connecting............: avg=679ns   min=0s      med=0s      max=1.97ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=89.92ms min=19.47ms med=89.02ms max=323.42ms p(90)=109.89ms p(95)=116.11ms p(99.9)=146.78ms
       { expected_response:true }...: avg=89.92ms min=19.47ms med=89.02ms max=323.42ms p(90)=109.89ms p(95)=116.11ms p(99.9)=146.78ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 66574
     http_req_receiving.............: avg=81.23µs min=28.37µs med=69.4µs  max=122.4ms  p(90)=102.02µs p(95)=114.32µs p(99.9)=547.04µs
     http_req_sending...............: avg=20.07µs min=4.94µs  med=13µs    max=89.64ms  p(90)=18.84µs  p(95)=20.8µs   p(99.9)=519.47µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=89.82ms min=19.33ms med=88.92ms max=323.15ms p(90)=109.8ms  p(95)=116.02ms p(99.9)=146.1ms 
     http_reqs......................: 66574   544.625824/s
     iteration_duration.............: avg=90.27ms min=23.02ms med=89.27ms max=335.28ms p(90)=110.12ms p(95)=116.37ms p(99.9)=148.51ms
     iterations.....................: 66474   543.807748/s
     success_rate...................: 100.00% ✓ 66474      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 115374     ✗ 0    
     data_received..................: 3.4 GB  28 MB/s
     data_sent......................: 46 MB   379 kB/s
     http_req_blocked...............: avg=6.48µs   min=1.37µs  med=3.66µs   max=4.03ms   p(90)=5.23µs   p(95)=5.89µs   p(99.9)=1.25ms  
     http_req_connecting............: avg=2.53µs   min=0s      med=0s       max=3.99ms   p(90)=0s       p(95)=0s       p(99.9)=1.22ms  
     http_req_duration..............: avg=155.44ms min=17ms    med=142.68ms max=772.09ms p(90)=173.64ms p(95)=188.48ms p(99.9)=671.66ms
       { expected_response:true }...: avg=155.44ms min=17ms    med=142.68ms max=772.09ms p(90)=173.64ms p(95)=188.48ms p(99.9)=671.66ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 38558
     http_req_receiving.............: avg=93.32µs  min=34.57µs med=87.65µs  max=37.31ms  p(90)=117.86µs p(95)=129.76µs p(99.9)=621.11µs
     http_req_sending...............: avg=23.65µs  min=6.02µs  med=17.44µs  max=59.12ms  p(90)=22.23µs  p(95)=24.16µs  p(99.9)=447.57µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=155.32ms min=16.91ms med=142.57ms max=771.93ms p(90)=173.53ms p(95)=188.37ms p(99.9)=671.56ms
     http_reqs......................: 38558   315.912422/s
     iteration_duration.............: avg=156.07ms min=42.23ms med=143ms    max=772.4ms  p(90)=173.93ms p(95)=188.91ms p(99.9)=671.91ms
     iterations.....................: 38458   315.093105/s
     success_rate...................: 100.00% ✓ 38458      ✗ 0    
     vus............................: 34      min=0        max=50 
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

     checks.........................: 100.00% ✓ 97629      ✗ 0    
     data_received..................: 2.9 GB  23 MB/s
     data_sent......................: 39 MB   320 kB/s
     http_req_blocked...............: avg=4.94µs   min=1.23µs  med=3.45µs   max=2.08ms   p(90)=4.73µs   p(95)=5.32µs   p(99.9)=468.57µs
     http_req_connecting............: avg=1.23µs   min=0s      med=0s       max=2.06ms   p(90)=0s       p(95)=0s       p(99.9)=446.63µs
     http_req_duration..............: avg=183.67ms min=22.17ms med=183.42ms max=346.11ms p(90)=194.52ms p(95)=198.55ms p(99.9)=265ms   
       { expected_response:true }...: avg=183.67ms min=22.17ms med=183.42ms max=346.11ms p(90)=194.52ms p(95)=198.55ms p(99.9)=265ms   
     http_req_failed................: 0.00%   ✓ 0          ✗ 32643
     http_req_receiving.............: avg=90.73µs  min=36.93µs med=84.53µs  max=97.4ms   p(90)=113.42µs p(95)=123.86µs p(99.9)=465.68µs
     http_req_sending...............: avg=24.49µs  min=5.88µs  med=16.51µs  max=119.74ms p(90)=20.84µs  p(95)=22.6µs   p(99.9)=371.75µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=183.55ms min=22.07ms med=183.31ms max=345.86ms p(90)=194.41ms p(95)=198.42ms p(99.9)=264.89ms
     http_reqs......................: 32643   266.370394/s
     iteration_duration.............: avg=184.46ms min=51.68ms med=183.74ms max=356.26ms p(90)=194.81ms p(95)=198.84ms p(99.9)=268.88ms
     iterations.....................: 32543   265.554383/s
     success_rate...................: 100.00% ✓ 32543      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

