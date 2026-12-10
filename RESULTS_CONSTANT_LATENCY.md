## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.0-rc.1 | 3,953 | 3,958 | 3,938 | 0.2% | 121 MB | 31.4 KB |  |
| fusion-net-11 | 16.8.1 | 3,940 | 3,945 | 3,892 | 0.6% | 349 MB | 90.6 KB |  |
| fusion-aot-11 | 16.8.1 | 3,931 | 3,939 | 3,925 | 0.2% | 90 MB | 23.3 KB |  |
| fusion-fed-net-11 | 16.8.1 | 3,923 | 3,927 | 3,910 | 0.2% | 349 MB | 91.2 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 3,914 | 3,927 | 3,900 | 0.2% | 120 MB | 31.5 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,899 | 3,906 | 3,890 | 0.2% | 2,300 MB | 604.1 KB |  |
| fusion-fed-aot-11 | 16.8.1 | 3,868 | 3,891 | 3,864 | 0.3% | 89 MB | 23.5 KB |  |
| hive-router | v0.3.26 | 3,660 | 3,668 | 3,641 | 0.3% | 84 MB | 23.4 KB |  |
| hive-router-nightly | v0.3.27-nightly.dc090e53 | 3,609 | 3,641 | 3,603 | 0.4% | 79 MB | 22.3 KB |  |
| caliban | 3.2.1 | 1,687 | 1,689 | 1,681 | 0.2% | 6,001 MB | 3,642.5 KB |  |
| grafbase | 0.53.5 | 1,567 | 1,570 | 1,559 | 0.3% | 99 MB | 64.8 KB |  |
| cosmo | 0.382.0 | 1,454 | 1,455 | 1,453 | 0.1% | 164 MB | 115.6 KB |  |
| hive-gateway-router-runtime | 3.0.1 | 587 | 590 | 586 | 0.3% | 2,713 MB | 4,732.9 KB |  |
| apollo-router | v2.19.2 | 523 | 531 | 521 | 0.8% | 184 MB | 359.7 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.1892d745 | 511 | 520 | 510 | 0.8% | 183 MB | 366.2 KB |  |
| hive-gateway | 3.0.1 | 314 | 316 | 313 | 0.4% | 3,197 MB | 10,426.4 KB |  |
| apollo-gateway | 2.14.5 | 271 | 271 | 269 | 0.3% | 2,063 MB | 7,794.3 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.0-rc.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1434015     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 575 MB  4.8 MB/s
     http_req_blocked...............: avg=2.89µs  min=941ns   med=2.32µs  max=5.06ms   p(90)=3.66µs  p(95)=4.39µs   p(99.9)=32.05µs
     http_req_connecting............: avg=200ns   min=0s      med=0s      max=3.7ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.34ms min=7.9ms   med=11.78ms max=267.08ms p(90)=15.24ms p(95)=16.8ms   p(99.9)=24.77ms
       { expected_response:true }...: avg=12.34ms min=7.9ms   med=11.78ms max=267.08ms p(90)=15.24ms p(95)=16.8ms   p(99.9)=24.77ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 478105
     http_req_receiving.............: avg=76.53µs min=24.82µs med=46.12µs max=166.42ms p(90)=98.15µs p(95)=196.95µs p(99.9)=2.4ms  
     http_req_sending...............: avg=35.7µs  min=4.57µs  med=8.69µs  max=180.97ms p(90)=17.69µs p(95)=105.07µs p(99.9)=2.11ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.23ms min=7.85ms  med=11.69ms max=266.69ms p(90)=15.08ms p(95)=16.62ms  p(99.9)=24.52ms
     http_reqs......................: 478105  3953.669556/s
     iteration_duration.............: avg=12.54ms min=8.08ms  med=11.98ms max=299.46ms p(90)=15.44ms p(95)=17.01ms  p(99.9)=24.98ms
     iterations.....................: 478005  3952.84261/s
     success_rate...................: 100.00% ✓ 478005      ✗ 0     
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

     checks.........................: 100.00% ✓ 1429089     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 573 MB  4.7 MB/s
     http_req_blocked...............: avg=2.35µs  min=762ns   med=1.81µs  max=4.07ms   p(90)=2.98µs  p(95)=3.66µs   p(99.9)=23.91µs
     http_req_connecting............: avg=204ns   min=0s      med=0s      max=4.03ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.39ms min=7.92ms  med=11.91ms max=265.12ms p(90)=15.21ms p(95)=16.51ms  p(99.9)=24.1ms 
       { expected_response:true }...: avg=12.39ms min=7.92ms  med=11.91ms max=265.12ms p(90)=15.21ms p(95)=16.51ms  p(99.9)=24.1ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 476463
     http_req_receiving.............: avg=68.06µs min=23.77µs med=42.12µs max=102.66ms p(90)=88.38µs p(95)=174.17µs p(99.9)=1.94ms 
     http_req_sending...............: avg=31.4µs  min=4.06µs  med=7.72µs  max=122.55ms p(90)=15.86µs p(95)=93.21µs  p(99.9)=1.88ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.29ms min=7.87ms  med=11.82ms max=262.07ms p(90)=15.08ms p(95)=16.36ms  p(99.9)=23.77ms
     http_reqs......................: 476463  3940.145994/s
     iteration_duration.............: avg=12.58ms min=8.06ms  med=12.1ms  max=289.62ms p(90)=15.4ms  p(95)=16.71ms  p(99.9)=24.34ms
     iterations.....................: 476363  3939.319037/s
     success_rate...................: 100.00% ✓ 476363      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1425915     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 571 MB  4.7 MB/s
     http_req_blocked...............: avg=2.76µs  min=892ns   med=2.24µs  max=4.04ms   p(90)=3.54µs  p(95)=4.29µs   p(99.9)=28.62µs
     http_req_connecting............: avg=189ns   min=0s      med=0s      max=3.99ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.42ms min=7.85ms  med=11.88ms max=283.6ms  p(90)=15.38ms p(95)=16.81ms  p(99.9)=24.51ms
       { expected_response:true }...: avg=12.42ms min=7.85ms  med=11.88ms max=283.6ms  p(90)=15.38ms p(95)=16.81ms  p(99.9)=24.51ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 475405
     http_req_receiving.............: avg=73.97µs min=23.92µs med=45.81µs max=69.48ms  p(90)=94.59µs p(95)=190.15µs p(99.9)=2.19ms 
     http_req_sending...............: avg=34.34µs min=4.18µs  med=8.45µs  max=146.36ms p(90)=17.03µs p(95)=100.01µs p(99.9)=2.08ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.31ms min=7.8ms   med=11.78ms max=275.27ms p(90)=15.24ms p(95)=16.64ms  p(99.9)=24.23ms
     http_reqs......................: 475405  3931.122893/s
     iteration_duration.............: avg=12.61ms min=8.03ms  med=12.07ms max=294.38ms p(90)=15.58ms p(95)=17.01ms  p(99.9)=24.71ms
     iterations.....................: 475305  3930.295993/s
     success_rate...................: 100.00% ✓ 475305      ✗ 0     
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

     checks.........................: 100.00% ✓ 1422876     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.36µs  min=801ns   med=1.86µs  max=4.07ms   p(90)=2.99µs  p(95)=3.69µs   p(99.9)=23.25µs
     http_req_connecting............: avg=166ns   min=0s      med=0s      max=4.02ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.44ms min=7.89ms  med=11.96ms max=281.46ms p(90)=15.32ms p(95)=16.63ms  p(99.9)=24.28ms
       { expected_response:true }...: avg=12.44ms min=7.89ms  med=11.96ms max=281.46ms p(90)=15.32ms p(95)=16.63ms  p(99.9)=24.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474392
     http_req_receiving.............: avg=69.11µs min=23.52µs med=42.51µs max=80.83ms  p(90)=90.02µs p(95)=175.87µs p(99.9)=2.13ms 
     http_req_sending...............: avg=33.05µs min=3.99µs  med=7.93µs  max=176.19ms p(90)=15.53µs p(95)=93.2µs   p(99.9)=2.18ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.34ms min=7.82ms  med=11.87ms max=281.2ms  p(90)=15.19ms p(95)=16.49ms  p(99.9)=23.94ms
     http_reqs......................: 474392  3923.019829/s
     iteration_duration.............: avg=12.64ms min=8.03ms  med=12.15ms max=291.68ms p(90)=15.51ms p(95)=16.83ms  p(99.9)=24.5ms 
     iterations.....................: 474292  3922.192871/s
     success_rate...................: 100.00% ✓ 474292      ✗ 0     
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

     checks.........................: 100.00% ✓ 1420014     ✗ 0     
     data_received..................: 41 GB   343 MB/s
     data_sent......................: 569 MB  4.7 MB/s
     http_req_blocked...............: avg=2.47µs  min=751ns   med=1.83µs  max=7.4ms    p(90)=2.97µs  p(95)=3.65µs   p(99.9)=24.08µs
     http_req_connecting............: avg=300ns   min=0s      med=0s      max=5.23ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.47ms min=7.98ms  med=12.01ms max=270.42ms p(90)=15.25ms p(95)=16.53ms  p(99.9)=24.07ms
       { expected_response:true }...: avg=12.47ms min=7.98ms  med=12.01ms max=270.42ms p(90)=15.25ms p(95)=16.53ms  p(99.9)=24.07ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473438
     http_req_receiving.............: avg=70.91µs min=24.41µs med=44.53µs max=123.85ms p(90)=92.37µs p(95)=178.53µs p(99.9)=1.93ms 
     http_req_sending...............: avg=32.13µs min=4.3µs   med=7.82µs  max=75.93ms  p(90)=16.7µs  p(95)=94.63µs  p(99.9)=2.05ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.37ms min=7.92ms  med=11.91ms max=270.24ms p(90)=15.12ms p(95)=16.38ms  p(99.9)=23.82ms
     http_reqs......................: 473438  3914.955733/s
     iteration_duration.............: avg=12.66ms min=8.16ms  med=12.2ms  max=290.76ms p(90)=15.44ms p(95)=16.72ms  p(99.9)=24.29ms
     iterations.....................: 473338  3914.128813/s
     success_rate...................: 100.00% ✓ 473338      ✗ 0     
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

     checks.........................: 100.00% ✓ 1414527     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=2.66µs  min=741ns  med=1.88µs  max=9.49ms   p(90)=3.08µs  p(95)=3.74µs   p(99.9)=25.73µs
     http_req_connecting............: avg=409ns   min=0s     med=0s      max=9.16ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.52ms min=7.98ms med=12.05ms max=283.92ms p(90)=15.27ms p(95)=16.6ms   p(99.9)=24.25ms
       { expected_response:true }...: avg=12.52ms min=7.98ms med=12.05ms max=283.92ms p(90)=15.27ms p(95)=16.6ms   p(99.9)=24.25ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471609
     http_req_receiving.............: avg=70µs    min=22.5µs med=43.5µs  max=97.73ms  p(90)=90.13µs p(95)=183.41µs p(99.9)=1.95ms 
     http_req_sending...............: avg=34.19µs min=4.15µs med=8.07µs  max=240.7ms  p(90)=16.01µs p(95)=97.55µs  p(99.9)=1.83ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.42ms min=7.92ms med=11.96ms max=281.39ms p(90)=15.13ms p(95)=16.45ms  p(99.9)=24.02ms
     http_reqs......................: 471609  3899.564695/s
     iteration_duration.............: avg=12.71ms min=8.11ms med=12.24ms max=299.84ms p(90)=15.46ms p(95)=16.8ms   p(99.9)=24.5ms 
     iterations.....................: 471509  3898.737831/s
     success_rate...................: 100.00% ✓ 471509      ✗ 0     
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

     checks.........................: 100.00% ✓ 1403316     ✗ 0     
     data_received..................: 41 GB   339 MB/s
     data_sent......................: 562 MB  4.6 MB/s
     http_req_blocked...............: avg=2.32µs  min=762ns  med=1.8µs   max=3.84ms   p(90)=2.92µs  p(95)=3.6µs    p(99.9)=23.27µs
     http_req_connecting............: avg=192ns   min=0s     med=0s      max=3.8ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.62ms min=8ms    med=12.17ms max=301.89ms p(90)=15.5ms  p(95)=16.77ms  p(99.9)=24.45ms
       { expected_response:true }...: avg=12.62ms min=8ms    med=12.17ms max=301.89ms p(90)=15.5ms  p(95)=16.77ms  p(99.9)=24.45ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 467872
     http_req_receiving.............: avg=69.42µs min=24.1µs med=43.75µs max=89.44ms  p(90)=90µs    p(95)=176.99µs p(99.9)=1.92ms 
     http_req_sending...............: avg=31.41µs min=4.11µs med=7.68µs  max=120.33ms p(90)=15.27µs p(95)=93.34µs  p(99.9)=1.81ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.52ms min=7.96ms med=12.07ms max=284.69ms p(90)=15.38ms p(95)=16.63ms  p(99.9)=24.22ms
     http_reqs......................: 467872  3868.643323/s
     iteration_duration.............: avg=12.81ms min=8.13ms med=12.35ms max=311.91ms p(90)=15.68ms p(95)=16.96ms  p(99.9)=24.65ms
     iterations.....................: 467772  3867.816463/s
     success_rate...................: 100.00% ✓ 467772      ✗ 0     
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

     checks.........................: 100.00% ✓ 1327740     ✗ 0     
     data_received..................: 39 GB   320 MB/s
     data_sent......................: 532 MB  4.4 MB/s
     http_req_blocked...............: avg=2.35µs  min=791ns   med=1.83µs  max=4.14ms   p(90)=2.92µs  p(95)=3.55µs   p(99.9)=23.01µs
     http_req_connecting............: avg=209ns   min=0s      med=0s      max=4.09ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.36ms min=7.77ms  med=12.96ms max=280.94ms p(90)=16.26ms p(95)=17.46ms  p(99.9)=24.88ms
       { expected_response:true }...: avg=13.36ms min=7.77ms  med=12.96ms max=280.94ms p(90)=16.26ms p(95)=17.46ms  p(99.9)=24.88ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 442680
     http_req_receiving.............: avg=66.31µs min=24.19µs med=43.74µs max=31.87ms  p(90)=86.6µs  p(95)=164.09µs p(99.9)=1.61ms 
     http_req_sending...............: avg=30.37µs min=3.47µs  med=7.82µs  max=90.67ms  p(90)=14.53µs p(95)=92.28µs  p(99.9)=1.71ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.26ms min=7.63ms  med=12.86ms max=280.83ms p(90)=16.15ms p(95)=17.35ms  p(99.9)=24.66ms
     http_reqs......................: 442680  3660.164896/s
     iteration_duration.............: avg=13.54ms min=7.93ms  med=13.14ms max=289.38ms p(90)=16.44ms p(95)=17.65ms  p(99.9)=25.08ms
     iterations.....................: 442580  3659.338077/s
     success_rate...................: 100.00% ✓ 442580      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.27-nightly.dc090e53)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1309392     ✗ 0     
     data_received..................: 38 GB   316 MB/s
     data_sent......................: 525 MB  4.3 MB/s
     http_req_blocked...............: avg=2.47µs  min=811ns   med=1.91µs  max=4.25ms   p(90)=3.09µs  p(95)=3.8µs    p(99.9)=27.47µs
     http_req_connecting............: avg=226ns   min=0s      med=0s      max=4.15ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.54ms min=8.14ms  med=13.13ms max=291.93ms p(90)=16.56ms p(95)=17.81ms  p(99.9)=24.9ms 
       { expected_response:true }...: avg=13.54ms min=8.14ms  med=13.13ms max=291.93ms p(90)=16.56ms p(95)=17.81ms  p(99.9)=24.9ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 436564
     http_req_receiving.............: avg=67.88µs min=23.95µs med=44.01µs max=109.18ms p(90)=89.81µs p(95)=169.62µs p(99.9)=1.6ms  
     http_req_sending...............: avg=30.94µs min=4.45µs  med=8.06µs  max=157.62ms p(90)=16.02µs p(95)=93.61µs  p(99.9)=1.66ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.44ms min=8.07ms  med=13.04ms max=291.52ms p(90)=16.46ms p(95)=17.69ms  p(99.9)=24.69ms
     http_reqs......................: 436564  3609.480927/s
     iteration_duration.............: avg=13.73ms min=8.28ms  med=13.32ms max=302.35ms p(90)=16.75ms p(95)=17.99ms  p(99.9)=25.12ms
     iterations.....................: 436464  3608.654134/s
     success_rate...................: 100.00% ✓ 436464      ✗ 0     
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

     checks.........................: 100.00% ✓ 616770      ✗ 0     
     data_received..................: 18 GB   148 MB/s
     data_sent......................: 247 MB  2.0 MB/s
     http_req_blocked...............: avg=3.66µs  min=862ns   med=2.24µs  max=9.07ms   p(90)=4.07µs  p(95)=4.88µs   p(99.9)=33.27µs 
     http_req_connecting............: avg=994ns   min=0s      med=0s      max=9.05ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=28.95ms min=17.57ms med=28.46ms max=285.72ms p(90)=33.36ms p(95)=35.26ms  p(99.9)=50.86ms 
       { expected_response:true }...: avg=28.95ms min=17.57ms med=28.46ms max=285.72ms p(90)=33.36ms p(95)=35.26ms  p(99.9)=50.86ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 205690
     http_req_receiving.............: avg=72.47µs min=25.22µs med=55.57µs max=193.89ms p(90)=99.31µs p(95)=122.39µs p(99.9)=996.61µs
     http_req_sending...............: avg=23.14µs min=4.49µs  med=10.19µs max=171.42ms p(90)=18.78µs p(95)=23.66µs  p(99.9)=845.61µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.85ms min=17.45ms med=28.37ms max=266.67ms p(90)=33.26ms p(95)=35.16ms  p(99.9)=50.62ms 
     http_reqs......................: 205690  1687.193513/s
     iteration_duration.............: avg=29.17ms min=19.37ms med=28.67ms max=300.76ms p(90)=33.56ms p(95)=35.46ms  p(99.9)=51.1ms  
     iterations.....................: 205590  1686.373252/s
     success_rate...................: 100.00% ✓ 205590      ✗ 0     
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

     checks.........................: 100.00% ✓ 572988      ✗ 0     
     data_received..................: 17 GB   137 MB/s
     data_sent......................: 230 MB  1.9 MB/s
     http_req_blocked...............: avg=3.86µs  min=962ns   med=2.92µs  max=3.76ms   p(90)=5.14µs   p(95)=6.1µs    p(99.9)=40.85µs
     http_req_connecting............: avg=464ns   min=0s      med=0s      max=3.7ms    p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=31.14ms min=17.29ms med=30.8ms  max=284.45ms p(90)=36.07ms  p(95)=37.62ms  p(99.9)=44.97ms
       { expected_response:true }...: avg=31.14ms min=17.29ms med=30.8ms  max=284.45ms p(90)=36.07ms  p(95)=37.62ms  p(99.9)=44.97ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 191096
     http_req_receiving.............: avg=84.9µs  min=26.31µs med=60.96µs max=85.25ms  p(90)=122.91µs p(95)=166.99µs p(99.9)=1.36ms 
     http_req_sending...............: avg=31.92µs min=4.52µs  med=10.95µs max=166.91ms p(90)=22.42µs  p(95)=52.91µs  p(99.9)=1.25ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=31.02ms min=17.13ms med=30.69ms max=284.31ms p(90)=35.96ms  p(95)=37.5ms   p(99.9)=44.66ms
     http_reqs......................: 191096  1567.622095/s
     iteration_duration.............: avg=31.4ms  min=19.73ms med=31.04ms max=320.57ms p(90)=36.3ms   p(95)=37.84ms  p(99.9)=45.29ms
     iterations.....................: 190996  1566.801763/s
     success_rate...................: 100.00% ✓ 190996      ✗ 0     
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

     checks.........................: 100.00% ✓ 531750      ✗ 0     
     data_received..................: 16 GB   127 MB/s
     data_sent......................: 213 MB  1.7 MB/s
     http_req_blocked...............: avg=3.4µs   min=1.03µs  med=2.53µs  max=4ms      p(90)=4.09µs   p(95)=4.83µs   p(99.9)=34.54µs 
     http_req_connecting............: avg=539ns   min=0s      med=0s      max=3.96ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.62ms min=18.24ms med=32.97ms max=301.21ms p(90)=40.47ms  p(95)=42.8ms   p(99.9)=54.34ms 
       { expected_response:true }...: avg=33.62ms min=18.24ms med=32.97ms max=301.21ms p(90)=40.47ms  p(95)=42.8ms   p(99.9)=54.34ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 177350
     http_req_receiving.............: avg=75.68µs min=27.04µs med=61.82µs max=201.17ms p(90)=101.33µs p(95)=120.25µs p(99.9)=734.11µs
     http_req_sending...............: avg=25.46µs min=4.83µs  med=11.3µs  max=234.92ms p(90)=18.37µs  p(95)=22.49µs  p(99.9)=807.01µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.52ms min=18.11ms med=32.87ms max=300.33ms p(90)=40.37ms  p(95)=42.7ms   p(99.9)=54.18ms 
     http_reqs......................: 177350  1454.449969/s
     iteration_duration.............: avg=33.84ms min=20.02ms med=33.17ms max=312.38ms p(90)=40.67ms  p(95)=43ms     p(99.9)=54.64ms 
     iterations.....................: 177250  1453.629867/s
     success_rate...................: 100.00% ✓ 177250      ✗ 0     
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

     checks.........................: 100.00% ✓ 214926     ✗ 0    
     data_received..................: 6.3 GB  51 MB/s
     data_sent......................: 86 MB   705 kB/s
     http_req_blocked...............: avg=4.24µs  min=982ns   med=2.67µs  max=4.27ms   p(90)=4.13µs   p(95)=4.72µs   p(99.9)=49.33µs 
     http_req_connecting............: avg=1.32µs  min=0s      med=0s      max=4.23ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=83.43ms min=19.46ms med=79.39ms max=308.93ms p(90)=100.55ms p(95)=113.24ms p(99.9)=257.62ms
       { expected_response:true }...: avg=83.43ms min=19.46ms med=79.39ms max=308.93ms p(90)=100.55ms p(95)=113.24ms p(99.9)=257.62ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 71742
     http_req_receiving.............: avg=76.5µs  min=27.93µs med=68.31µs max=36.94ms  p(90)=101.81µs p(95)=114.02µs p(99.9)=608.76µs
     http_req_sending...............: avg=23.39µs min=4.62µs  med=12.95µs max=158.11ms p(90)=18.66µs  p(95)=20.59µs  p(99.9)=556.95µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=83.33ms min=19.32ms med=79.3ms  max=308.52ms p(90)=100.45ms p(95)=113.1ms  p(99.9)=257.27ms
     http_reqs......................: 71742   587.300431/s
     iteration_duration.............: avg=83.75ms min=34.7ms  med=79.64ms max=347.57ms p(90)=100.78ms p(95)=113.59ms p(99.9)=259.01ms
     iterations.....................: 71642   586.481802/s
     success_rate...................: 100.00% ✓ 71642      ✗ 0    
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

     checks.........................: 100.00% ✓ 191481     ✗ 0    
     data_received..................: 5.6 GB  46 MB/s
     data_sent......................: 77 MB   628 kB/s
     http_req_blocked...............: avg=4.22µs  min=952ns   med=2.59µs  max=4.06ms   p(90)=3.98µs   p(95)=4.5µs    p(99.9)=70.1µs  
     http_req_connecting............: avg=1.41µs  min=0s      med=0s      max=4.02ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=93.65ms min=18.93ms med=92.77ms max=326.83ms p(90)=112.61ms p(95)=118.62ms p(99.9)=149.42ms
       { expected_response:true }...: avg=93.65ms min=18.93ms med=92.77ms max=326.83ms p(90)=112.61ms p(95)=118.62ms p(99.9)=149.42ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 63927
     http_req_receiving.............: avg=77.29µs min=27.5µs  med=68.96µs max=110.66ms p(90)=102.11µs p(95)=115.02µs p(99.9)=546.24µs
     http_req_sending...............: avg=19.92µs min=4.71µs  med=12.68µs max=186.89ms p(90)=18.5µs   p(95)=20.33µs  p(99.9)=505.74µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=93.56ms min=18.81ms med=92.67ms max=326.29ms p(90)=112.52ms p(95)=118.53ms p(99.9)=148.99ms
     http_reqs......................: 63927   523.236916/s
     iteration_duration.............: avg=94.01ms min=27.3ms  med=93.02ms max=337.52ms p(90)=112.85ms p(95)=118.85ms p(99.9)=150.97ms
     iterations.....................: 63827   522.418425/s
     success_rate...................: 100.00% ✓ 63827      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.1892d745)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 187281     ✗ 0    
     data_received..................: 5.5 GB  45 MB/s
     data_sent......................: 75 MB   614 kB/s
     http_req_blocked...............: avg=4.76µs  min=1.12µs  med=2.93µs  max=3.86ms   p(90)=4.34µs   p(95)=4.92µs   p(99.9)=43.83µs 
     http_req_connecting............: avg=1.59µs  min=0s      med=0s      max=3.82ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=95.76ms min=19.59ms med=94.83ms max=327.47ms p(90)=116.73ms p(95)=123.27ms p(99.9)=157.55ms
       { expected_response:true }...: avg=95.76ms min=19.59ms med=94.83ms max=327.47ms p(90)=116.73ms p(95)=123.27ms p(99.9)=157.55ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 62527
     http_req_receiving.............: avg=78.07µs min=29.4µs  med=70.34µs max=80.24ms  p(90)=102.29µs p(95)=114.61µs p(99.9)=511.88µs
     http_req_sending...............: avg=23.87µs min=5.08µs  med=13.8µs  max=93.67ms  p(90)=19.38µs  p(95)=21.41µs  p(99.9)=542.82µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=95.65ms min=19.44ms med=94.73ms max=314.31ms p(90)=116.62ms p(95)=123.18ms p(99.9)=156.97ms
     http_reqs......................: 62527   511.618514/s
     iteration_duration.............: avg=96.12ms min=27.1ms  med=95.09ms max=336.09ms p(90)=116.96ms p(95)=123.5ms  p(99.9)=159.23ms
     iterations.....................: 62427   510.800278/s
     success_rate...................: 100.00% ✓ 62427      ✗ 0    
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

     checks.........................: 100.00% ✓ 114708     ✗ 0    
     data_received..................: 3.4 GB  28 MB/s
     data_sent......................: 46 MB   378 kB/s
     http_req_blocked...............: avg=6.49µs   min=1.12µs  med=3.55µs   max=3.77ms   p(90)=5.02µs   p(95)=5.66µs   p(99.9)=1.28ms  
     http_req_connecting............: avg=2.65µs   min=0s      med=0s       max=3.73ms   p(90)=0s       p(95)=0s       p(99.9)=1.19ms  
     http_req_duration..............: avg=156.31ms min=16.73ms med=143.5ms  max=743.39ms p(90)=175.74ms p(95)=191.06ms p(99.9)=677.22ms
       { expected_response:true }...: avg=156.31ms min=16.73ms med=143.5ms  max=743.39ms p(90)=175.74ms p(95)=191.06ms p(99.9)=677.22ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 38336
     http_req_receiving.............: avg=94.45µs  min=34.32µs med=87.46µs  max=71.15ms  p(90)=118.14µs p(95)=130.56µs p(99.9)=619.82µs
     http_req_sending...............: avg=30.91µs  min=5.24µs  med=17.45µs  max=138.03ms p(90)=22.02µs  p(95)=23.91µs  p(99.9)=486.31µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=156.18ms min=16.6ms  med=143.39ms max=743.26ms p(90)=175.64ms p(95)=190.91ms p(99.9)=677.12ms
     http_reqs......................: 38336   314.482777/s
     iteration_duration.............: avg=156.96ms min=54.69ms med=143.87ms max=743.71ms p(90)=176.07ms p(95)=191.57ms p(99.9)=677.59ms
     iterations.....................: 38236   313.662444/s
     success_rate...................: 100.00% ✓ 38236      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 99639      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   326 kB/s
     http_req_blocked...............: avg=12.99µs  min=1.39µs  med=3.56µs   max=8.65ms   p(90)=5µs      p(95)=5.64µs   p(99.9)=5.25ms  
     http_req_connecting............: avg=8.96µs   min=0s      med=0s       max=8.57ms   p(90)=0s       p(95)=0s       p(99.9)=5.12ms  
     http_req_duration..............: avg=179.98ms min=22.66ms med=179.52ms max=403.39ms p(90)=190.81ms p(95)=195.07ms p(99.9)=265.15ms
       { expected_response:true }...: avg=179.98ms min=22.66ms med=179.52ms max=403.39ms p(90)=190.81ms p(95)=195.07ms p(99.9)=265.15ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33313
     http_req_receiving.............: avg=91.62µs  min=33.42µs med=85.08µs  max=63.79ms  p(90)=115.54µs p(95)=126.83µs p(99.9)=556.32µs
     http_req_sending...............: avg=28.67µs  min=6.39µs  med=16.87µs  max=90.12ms  p(90)=21.31µs  p(95)=23.11µs  p(99.9)=690.75µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=179.86ms min=22.57ms med=179.4ms  max=402.74ms p(90)=190.71ms p(95)=194.96ms p(99.9)=264.87ms
     http_reqs......................: 33313   271.831236/s
     iteration_duration.............: avg=180.75ms min=41.17ms med=179.81ms max=423.45ms p(90)=191.09ms p(95)=195.39ms p(99.9)=274.9ms 
     iterations.....................: 33213   271.015245/s
     success_rate...................: 100.00% ✓ 33213      ✗ 0    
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

