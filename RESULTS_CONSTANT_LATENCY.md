## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.3 | 3,965 | 3,973 | 3,951 | 0.2% | 122 MB | 31.5 KB |  |
| fusion-net-11 | 16.8.3 | 3,938 | 3,949 | 3,926 | 0.2% | 347 MB | 90.1 KB |  |
| fusion-aot-11 | 16.8.3 | 3,935 | 3,942 | 3,917 | 0.2% | 85 MB | 22.1 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 3,904 | 3,905 | 3,894 | 0.1% | 87 MB | 22.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,886 | 3,909 | 3,874 | 0.4% | 2,330 MB | 613.9 KB |  |
| fusion-fed-net-11 | 16.8.3 | 3,886 | 3,887 | 3,868 | 0.2% | 345 MB | 91.0 KB |  |
| nitro-router-fed | 16.8.3 | 3,882 | 3,890 | 3,862 | 0.3% | 116 MB | 30.5 KB |  |
| hive-router | v0.3.27 | 3,651 | 3,660 | 3,630 | 0.3% | 80 MB | 22.4 KB |  |
| hive-router-nightly | v0.6.2-nightly.afa2c420 | 3,624 | 3,629 | 3,617 | 0.2% | 80 MB | 22.5 KB |  |
| caliban | 3.2.1 | 1,617 | 1,620 | 1,616 | 0.1% | 5,628 MB | 3,564.2 KB |  |
| grafbase | 0.53.5 | 1,571 | 1,583 | 1,567 | 0.4% | 100 MB | 65.0 KB |  |
| cosmo | 0.382.0 | 1,468 | 1,471 | 1,466 | 0.1% | 159 MB | 111.1 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,016 | 1,018 | 1,012 | 0.2% | 2,528 MB | 2,547.8 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.9f19fcef | 513 | 513 | 512 | 0.1% | 171 MB | 340.4 KB |  |
| apollo-router | v2.19.2 | 506 | 507 | 505 | 0.1% | 181 MB | 366.5 KB |  |
| hive-gateway | 3.3.0 | 400 | 400 | 394 | 0.8% | 2,975 MB | 7,616.3 KB |  |
| apollo-gateway | 2.14.5 | 269 | 269 | 267 | 0.3% | 2,066 MB | 7,865.9 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1438329     ✗ 0     
     data_received..................: 42 GB   347 MB/s
     data_sent......................: 576 MB  4.8 MB/s
     http_req_blocked...............: avg=2.67µs  min=862ns   med=2.22µs  max=5.05ms   p(90)=3.52µs  p(95)=4.21µs   p(99.9)=29.66µs
     http_req_connecting............: avg=90ns    min=0s      med=0s      max=2.09ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.31ms min=7.92ms  med=11.79ms max=269.62ms p(90)=15.15ms p(95)=16.6ms   p(99.9)=24.25ms
       { expected_response:true }...: avg=12.31ms min=7.92ms  med=11.79ms max=269.62ms p(90)=15.15ms p(95)=16.6ms   p(99.9)=24.25ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 479543
     http_req_receiving.............: avg=72.94µs min=23.87µs med=44.41µs max=13.22ms  p(90)=94.1µs  p(95)=192.61µs p(99.9)=2.14ms 
     http_req_sending...............: avg=34.15µs min=4.31µs  med=8.31µs  max=122.39ms p(90)=16.65µs p(95)=101.31µs p(99.9)=1.99ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.2ms  min=7.87ms  med=11.69ms max=269.33ms p(90)=15ms    p(95)=16.43ms  p(99.9)=23.97ms
     http_reqs......................: 479543  3965.552103/s
     iteration_duration.............: avg=12.5ms  min=8.05ms  med=11.98ms max=291.31ms p(90)=15.35ms p(95)=16.8ms   p(99.9)=24.46ms
     iterations.....................: 479443  3964.725159/s
     success_rate...................: 100.00% ✓ 479443      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1428459     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 572 MB  4.7 MB/s
     http_req_blocked...............: avg=2.42µs  min=781ns   med=1.89µs  max=4.29ms   p(90)=3.07µs  p(95)=3.77µs   p(99.9)=25.54µs
     http_req_connecting............: avg=199ns   min=0s      med=0s      max=4.24ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.4ms  min=7.91ms  med=11.91ms max=280.94ms p(90)=15.25ms p(95)=16.58ms  p(99.9)=23.97ms
       { expected_response:true }...: avg=12.4ms  min=7.91ms  med=11.91ms max=280.94ms p(90)=15.25ms p(95)=16.58ms  p(99.9)=23.97ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 476253
     http_req_receiving.............: avg=68.97µs min=23.58µs med=42.52µs max=121.86ms p(90)=88.98µs p(95)=176.46µs p(99.9)=1.96ms 
     http_req_sending...............: avg=31.75µs min=4.11µs  med=7.76µs  max=120.51ms p(90)=15.81µs p(95)=93.64µs  p(99.9)=1.93ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.3ms  min=7.86ms  med=11.82ms max=280.4ms  p(90)=15.13ms p(95)=16.44ms  p(99.9)=23.74ms
     http_reqs......................: 476253  3938.27396/s
     iteration_duration.............: avg=12.59ms min=8.05ms  med=12.1ms  max=290.37ms p(90)=15.44ms p(95)=16.78ms  p(99.9)=24.18ms
     iterations.....................: 476153  3937.447031/s
     success_rate...................: 100.00% ✓ 476153      ✗ 0     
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

     checks.........................: 100.00% ✓ 1427601     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 572 MB  4.7 MB/s
     http_req_blocked...............: avg=2.34µs  min=781ns   med=1.82µs  max=4.02ms   p(90)=2.91µs  p(95)=3.55µs   p(99.9)=25.09µs
     http_req_connecting............: avg=196ns   min=0s      med=0s      max=3.99ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.41ms min=7.89ms  med=11.93ms max=272.18ms p(90)=15.24ms p(95)=16.55ms  p(99.9)=24.09ms
       { expected_response:true }...: avg=12.41ms min=7.89ms  med=11.93ms max=272.18ms p(90)=15.24ms p(95)=16.55ms  p(99.9)=24.09ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 475967
     http_req_receiving.............: avg=67.9µs  min=22.33µs med=41.85µs max=226.1ms  p(90)=87.06µs p(95)=174.51µs p(99.9)=1.89ms 
     http_req_sending...............: avg=32.18µs min=4.14µs  med=7.86µs  max=223.9ms  p(90)=16.25µs p(95)=93.7µs   p(99.9)=1.89ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.31ms min=7.85ms  med=11.83ms max=271.67ms p(90)=15.11ms p(95)=16.41ms  p(99.9)=23.83ms
     http_reqs......................: 475967  3935.70248/s
     iteration_duration.............: avg=12.6ms  min=8.06ms  med=12.11ms max=283.33ms p(90)=15.43ms p(95)=16.74ms  p(99.9)=24.32ms
     iterations.....................: 475867  3934.875595/s
     success_rate...................: 100.00% ✓ 475867      ✗ 0     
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

     checks.........................: 100.00% ✓ 1416243     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=3µs     min=911ns  med=2.24µs  max=9.23ms   p(90)=3.56µs  p(95)=4.31µs   p(99.9)=28.07µs
     http_req_connecting............: avg=405ns   min=0s     med=0s      max=8.98ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.5ms  min=7.82ms med=11.97ms max=282.15ms p(90)=15.51ms p(95)=16.92ms  p(99.9)=24.39ms
       { expected_response:true }...: avg=12.5ms  min=7.82ms med=11.97ms max=282.15ms p(90)=15.51ms p(95)=16.92ms  p(99.9)=24.39ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472181
     http_req_receiving.............: avg=73.95µs min=24.3µs med=44.82µs max=188.29ms p(90)=93.01µs p(95)=191.44µs p(99.9)=2.3ms  
     http_req_sending...............: avg=34.41µs min=4.46µs med=8.42µs  max=94.31ms  p(90)=16.51µs p(95)=101.44µs p(99.9)=2.13ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.39ms min=7.77ms med=11.87ms max=269.34ms p(90)=15.36ms p(95)=16.76ms  p(99.9)=24.14ms
     http_reqs......................: 472181  3904.464077/s
     iteration_duration.............: avg=12.7ms  min=7.95ms med=12.17ms max=293.15ms p(90)=15.7ms  p(95)=17.12ms  p(99.9)=24.6ms 
     iterations.....................: 472081  3903.637177/s
     success_rate...................: 100.00% ✓ 472081      ✗ 0     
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

     checks.........................: 100.00% ✓ 1409871     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 565 MB  4.7 MB/s
     http_req_blocked...............: avg=2.82µs  min=962ns   med=2.24µs  max=3.79ms   p(90)=3.53µs  p(95)=4.22µs   p(99.9)=31.34µs
     http_req_connecting............: avg=220ns   min=0s      med=0s      max=3.7ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.56ms min=7.99ms  med=12.05ms max=286.35ms p(90)=15.41ms p(95)=16.88ms  p(99.9)=24.38ms
       { expected_response:true }...: avg=12.56ms min=7.99ms  med=12.05ms max=286.35ms p(90)=15.41ms p(95)=16.88ms  p(99.9)=24.38ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 470057
     http_req_receiving.............: avg=73.39µs min=23.89µs med=43.91µs max=126.57ms p(90)=93.33µs p(95)=197.73µs p(99.9)=2.06ms 
     http_req_sending...............: avg=34.73µs min=4.42µs  med=8.59µs  max=94.41ms  p(90)=16.55µs p(95)=105.86µs p(99.9)=2.04ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.45ms min=7.9ms   med=11.95ms max=268.86ms p(90)=15.26ms p(95)=16.71ms  p(99.9)=24.15ms
     http_reqs......................: 470057  3886.788037/s
     iteration_duration.............: avg=12.75ms min=8.16ms  med=12.24ms max=294.83ms p(90)=15.6ms  p(95)=17.08ms  p(99.9)=24.61ms
     iterations.....................: 469957  3885.961161/s
     success_rate...................: 100.00% ✓ 469957      ✗ 0     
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

     checks.........................: 100.00% ✓ 1409550     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 565 MB  4.7 MB/s
     http_req_blocked...............: avg=2.8µs   min=902ns   med=2.24µs  max=4.72ms   p(90)=3.52µs  p(95)=4.25µs   p(99.9)=32.2µs 
     http_req_connecting............: avg=188ns   min=0s      med=0s      max=3.61ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.56ms min=7.93ms  med=12.02ms max=273.98ms p(90)=15.59ms p(95)=17.06ms  p(99.9)=24.92ms
       { expected_response:true }...: avg=12.56ms min=7.93ms  med=12.02ms max=273.98ms p(90)=15.59ms p(95)=17.06ms  p(99.9)=24.92ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 469950
     http_req_receiving.............: avg=74.21µs min=24.94µs med=45.44µs max=128.62ms p(90)=94.3µs  p(95)=190.44µs p(99.9)=2.22ms 
     http_req_sending...............: avg=35.34µs min=4.42µs  med=8.42µs  max=197.39ms p(90)=16.52µs p(95)=101.32µs p(99.9)=2.16ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.45ms min=7.85ms  med=11.92ms max=273.3ms  p(90)=15.45ms p(95)=16.89ms  p(99.9)=24.71ms
     http_reqs......................: 469950  3886.141355/s
     iteration_duration.............: avg=12.76ms min=8.09ms  med=12.21ms max=303.3ms  p(90)=15.79ms p(95)=17.26ms  p(99.9)=25.18ms
     iterations.....................: 469850  3885.314429/s
     success_rate...................: 100.00% ✓ 469850      ✗ 0     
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

     checks.........................: 100.00% ✓ 1408299     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 564 MB  4.7 MB/s
     http_req_blocked...............: avg=3.07µs  min=862ns  med=2.24µs  max=133.89ms p(90)=3.59µs  p(95)=4.38µs   p(99.9)=29.27µs
     http_req_connecting............: avg=192ns   min=0s     med=0s      max=4.17ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.57ms min=7.95ms med=12.04ms max=271.64ms p(90)=15.58ms p(95)=17ms     p(99.9)=24.66ms
       { expected_response:true }...: avg=12.57ms min=7.95ms med=12.04ms max=271.64ms p(90)=15.58ms p(95)=17ms     p(99.9)=24.66ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 469533
     http_req_receiving.............: avg=74.99µs min=24µs   med=45.64µs max=162.36ms p(90)=96.64µs p(95)=190.54µs p(99.9)=2.16ms 
     http_req_sending...............: avg=35µs    min=4.3µs  med=8.42µs  max=161.94ms p(90)=17.44µs p(95)=102.04µs p(99.9)=2.19ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.46ms min=7.9ms  med=11.94ms max=271.28ms p(90)=15.44ms p(95)=16.84ms  p(99.9)=24.44ms
     http_reqs......................: 469533  3882.683144/s
     iteration_duration.............: avg=12.77ms min=8.15ms med=12.24ms max=293.68ms p(90)=15.78ms p(95)=17.2ms   p(99.9)=24.89ms
     iterations.....................: 469433  3881.856219/s
     success_rate...................: 100.00% ✓ 469433      ✗ 0     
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

     checks.........................: 100.00% ✓ 1324755     ✗ 0     
     data_received..................: 39 GB   319 MB/s
     data_sent......................: 531 MB  4.4 MB/s
     http_req_blocked...............: avg=2.5µs   min=782ns   med=1.83µs  max=4.73ms   p(90)=3.03µs  p(95)=3.72µs   p(99.9)=23.78µs
     http_req_connecting............: avg=335ns   min=0s      med=0s      max=4.71ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.39ms min=8.06ms  med=12.97ms max=282.6ms  p(90)=16.29ms p(95)=17.53ms  p(99.9)=24.39ms
       { expected_response:true }...: avg=13.39ms min=8.06ms  med=12.97ms max=282.6ms  p(90)=16.29ms p(95)=17.53ms  p(99.9)=24.39ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 441685
     http_req_receiving.............: avg=66.27µs min=23.46µs med=42.41µs max=79.19ms  p(90)=88.42µs p(95)=170.93µs p(99.9)=1.57ms 
     http_req_sending...............: avg=31.21µs min=4.11µs  med=7.87µs  max=184.04ms p(90)=15.98µs p(95)=94.92µs  p(99.9)=1.71ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.29ms min=8ms     med=12.88ms max=280.61ms p(90)=16.19ms p(95)=17.4ms   p(99.9)=24.2ms 
     http_reqs......................: 441685  3651.936504/s
     iteration_duration.............: avg=13.57ms min=8.25ms  med=13.15ms max=291.48ms p(90)=16.48ms p(95)=17.71ms  p(99.9)=24.6ms 
     iterations.....................: 441585  3651.109685/s
     success_rate...................: 100.00% ✓ 441585      ✗ 0     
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

     checks.........................: 100.00% ✓ 1314729     ✗ 0     
     data_received..................: 38 GB   317 MB/s
     data_sent......................: 527 MB  4.4 MB/s
     http_req_blocked...............: avg=3.12µs  min=872ns   med=2.28µs  max=9.6ms    p(90)=3.56µs  p(95)=4.25µs   p(99.9)=28.49µs
     http_req_connecting............: avg=467ns   min=0s      med=0s      max=9.1ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.49ms min=8.19ms  med=13.04ms max=283.93ms p(90)=16.52ms p(95)=17.82ms  p(99.9)=25.57ms
       { expected_response:true }...: avg=13.49ms min=8.19ms  med=13.04ms max=283.93ms p(90)=16.52ms p(95)=17.82ms  p(99.9)=25.57ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 438343
     http_req_receiving.............: avg=78.24µs min=23.18µs med=45.01µs max=171.41ms p(90)=90.91µs p(95)=185.83µs p(99.9)=1.9ms  
     http_req_sending...............: avg=32.83µs min=4.33µs  med=8.53µs  max=120.94ms p(90)=15.86µs p(95)=101.56µs p(99.9)=1.78ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.38ms min=8.13ms  med=12.95ms max=206.03ms p(90)=16.4ms  p(95)=17.68ms  p(99.9)=25.38ms
     http_reqs......................: 438343  3624.215452/s
     iteration_duration.............: avg=13.68ms min=8.31ms  med=13.23ms max=304.95ms p(90)=16.71ms p(95)=18.01ms  p(99.9)=25.78ms
     iterations.....................: 438243  3623.388653/s
     success_rate...................: 100.00% ✓ 438243      ✗ 0     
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

     checks.........................: 100.00% ✓ 591459      ✗ 0     
     data_received..................: 17 GB   142 MB/s
     data_sent......................: 237 MB  1.9 MB/s
     http_req_blocked...............: avg=3.62µs   min=1.06µs  med=2.82µs  max=4.03ms   p(90)=4.48µs  p(95)=5.25µs  p(99.9)=36.21µs 
     http_req_connecting............: avg=462ns    min=0s      med=0s      max=3.69ms   p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=30.21ms  min=18.44ms med=29.75ms max=303.87ms p(90)=34.96ms p(95)=36.83ms p(99.9)=48.67ms 
       { expected_response:true }...: avg=30.21ms  min=18.44ms med=29.75ms max=303.87ms p(90)=34.96ms p(95)=36.83ms p(99.9)=48.67ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 197253
     http_req_receiving.............: avg=102.22µs min=25.92µs med=59.5µs  max=260.37ms p(90)=98.02µs p(95)=118.2µs p(99.9)=1.17ms  
     http_req_sending...............: avg=23.66µs  min=4.74µs  med=11.24µs max=243.14ms p(90)=17.52µs p(95)=21.99µs p(99.9)=820.11µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=30.08ms  min=18.33ms med=29.65ms max=120.41ms p(90)=34.86ms p(95)=36.73ms p(99.9)=47.66ms 
     http_reqs......................: 197253  1617.89539/s
     iteration_duration.............: avg=30.42ms  min=19.74ms med=29.96ms max=319.32ms p(90)=35.17ms p(95)=37.04ms p(99.9)=48.98ms 
     iterations.....................: 197153  1617.075177/s
     success_rate...................: 100.00% ✓ 197153      ✗ 0     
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

     checks.........................: 100.00% ✓ 574521      ✗ 0     
     data_received..................: 17 GB   138 MB/s
     data_sent......................: 230 MB  1.9 MB/s
     http_req_blocked...............: avg=4.19µs  min=831ns   med=2.15µs  max=8.66ms   p(90)=4.29µs   p(95)=5.19µs   p(99.9)=32.95µs
     http_req_connecting............: avg=1.49µs  min=0s      med=0s      max=8.6ms    p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=31.08ms min=17.33ms med=30.77ms max=304.47ms p(90)=36.12ms  p(95)=37.62ms  p(99.9)=45.59ms
       { expected_response:true }...: avg=31.08ms min=17.33ms med=30.77ms max=304.47ms p(90)=36.12ms  p(95)=37.62ms  p(99.9)=45.59ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 191607
     http_req_receiving.............: avg=75.08µs min=25.94µs med=51.99µs max=56.9ms   p(90)=111.47µs p(95)=151.16µs p(99.9)=1.39ms 
     http_req_sending...............: avg=26.78µs min=4.62µs  med=9.04µs  max=93.91ms  p(90)=20.91µs  p(95)=31.92µs  p(99.9)=1.18ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.98ms min=17.26ms med=30.67ms max=288.65ms p(90)=36.01ms  p(95)=37.52ms  p(99.9)=45.34ms
     http_reqs......................: 191607  1571.902668/s
     iteration_duration.............: avg=31.32ms min=19.56ms med=31ms    max=320.15ms p(90)=36.33ms  p(95)=37.83ms  p(99.9)=45.9ms 
     iterations.....................: 191507  1571.08229/s
     success_rate...................: 100.00% ✓ 191507      ✗ 0     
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

     checks.........................: 100.00% ✓ 536826      ✗ 0     
     data_received..................: 16 GB   129 MB/s
     data_sent......................: 215 MB  1.8 MB/s
     http_req_blocked...............: avg=3.42µs  min=1.02µs  med=2.58µs  max=3.8ms    p(90)=4.2µs   p(95)=4.95µs   p(99.9)=34.3µs  
     http_req_connecting............: avg=512ns   min=0s      med=0s      max=3.74ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.3ms  min=17.8ms  med=32.61ms max=311.03ms p(90)=40.09ms p(95)=42.45ms  p(99.9)=54.94ms 
       { expected_response:true }...: avg=33.3ms  min=17.8ms  med=32.61ms max=311.03ms p(90)=40.09ms p(95)=42.45ms  p(99.9)=54.94ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 179042
     http_req_receiving.............: avg=74.15µs min=25.53µs med=60.87µs max=98.21ms  p(90)=100.4µs p(95)=119.72µs p(99.9)=763.71µs
     http_req_sending...............: avg=23.47µs min=4.79µs  med=11.15µs max=146.08ms p(90)=18.31µs p(95)=22.74µs  p(99.9)=808.55µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.2ms  min=17.72ms med=32.52ms max=310.76ms p(90)=39.98ms p(95)=42.35ms  p(99.9)=54.79ms 
     http_reqs......................: 179042  1468.32683/s
     iteration_duration.............: avg=33.52ms min=19.39ms med=32.82ms max=318.38ms p(90)=40.29ms p(95)=42.65ms  p(99.9)=55.29ms 
     iterations.....................: 178942  1467.506728/s
     success_rate...................: 100.00% ✓ 178942      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 368991      ✗ 0     
     data_received..................: 11 GB   89 MB/s
     data_sent......................: 148 MB  1.2 MB/s
     http_req_blocked...............: avg=2.89µs   min=951ns   med=2.23µs  max=2.53ms   p(90)=3.78µs  p(95)=4.43µs   p(99.9)=34.76µs 
     http_req_connecting............: avg=334ns    min=0s      med=0s      max=2.49ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=48.53ms  min=9.98ms  med=46.35ms max=311.03ms p(90)=70.59ms p(95)=78.45ms  p(99.9)=142.61ms
       { expected_response:true }...: avg=48.53ms  min=9.98ms  med=46.35ms max=311.03ms p(90)=70.59ms p(95)=78.45ms  p(99.9)=142.61ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 123097
     http_req_receiving.............: avg=105.44µs min=27.67µs med=60.09µs max=240.88ms p(90)=93.24µs p(95)=106.13µs p(99.9)=782.86µs
     http_req_sending...............: avg=16.81µs  min=4.68µs  med=11.16µs max=42.62ms  p(90)=16.96µs p(95)=19.33µs  p(99.9)=605.03µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.41ms  min=9.88ms  med=46.27ms max=176.22ms p(90)=70.49ms p(95)=78.35ms  p(99.9)=140.53ms
     http_reqs......................: 123097  1016.109771/s
     iteration_duration.............: avg=48.77ms  min=12.66ms med=46.57ms max=320.76ms p(90)=70.8ms  p(95)=78.66ms  p(99.9)=144.43ms
     iterations.....................: 122997  1015.284316/s
     success_rate...................: 100.00% ✓ 122997      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 187833     ✗ 0    
     data_received..................: 5.5 GB  45 MB/s
     data_sent......................: 75 MB   617 kB/s
     http_req_blocked...............: avg=4.64µs  min=1.25µs  med=3.08µs  max=3.5ms    p(90)=4.43µs   p(95)=4.98µs   p(99.9)=49.21µs 
     http_req_connecting............: avg=1.35µs  min=0s      med=0s      max=3.46ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=95.48ms min=19.34ms med=94.2ms  max=316.49ms p(90)=118.13ms p(95)=125.58ms p(99.9)=162.24ms
       { expected_response:true }...: avg=95.48ms min=19.34ms med=94.2ms  max=316.49ms p(90)=118.13ms p(95)=125.58ms p(99.9)=162.24ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 62711
     http_req_receiving.............: avg=78.72µs min=30.82µs med=70.34µs max=145.12ms p(90)=100.08µs p(95)=110.93µs p(99.9)=468.74µs
     http_req_sending...............: avg=20.15µs min=5.34µs  med=13.92µs max=74.75ms  p(90)=19.1µs   p(95)=21.02µs  p(99.9)=496.28µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=95.39ms min=19.18ms med=94.1ms  max=315.92ms p(90)=118.04ms p(95)=125.45ms p(99.9)=161.78ms
     http_reqs......................: 62711   513.480312/s
     iteration_duration.............: avg=95.84ms min=29.52ms med=94.45ms max=324.51ms p(90)=118.37ms p(95)=125.85ms p(99.9)=162.91ms
     iterations.....................: 62611   512.661508/s
     success_rate...................: 100.00% ✓ 62611      ✗ 0    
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

     checks.........................: 100.00% ✓ 185310     ✗ 0    
     data_received..................: 5.4 GB  44 MB/s
     data_sent......................: 74 MB   608 kB/s
     http_req_blocked...............: avg=4.24µs  min=972ns   med=2.45µs  max=3.75ms   p(90)=3.87µs   p(95)=4.43µs   p(99.9)=50.46µs 
     http_req_connecting............: avg=1.54µs  min=0s      med=0s      max=3.7ms    p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=96.79ms min=19.37ms med=95.92ms max=322.83ms p(90)=116.02ms p(95)=122.38ms p(99.9)=153.78ms
       { expected_response:true }...: avg=96.79ms min=19.37ms med=95.92ms max=322.83ms p(90)=116.02ms p(95)=122.38ms p(99.9)=153.78ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61870
     http_req_receiving.............: avg=72.35µs min=26.95µs med=64.25µs max=66ms     p(90)=97.84µs  p(95)=110.87µs p(99.9)=470.42µs
     http_req_sending...............: avg=23.39µs min=4.66µs  med=12.24µs max=144.96ms p(90)=18.25µs  p(95)=20.08µs  p(99.9)=509.35µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=96.69ms min=19.28ms med=95.83ms max=322.42ms p(90)=115.94ms p(95)=122.28ms p(99.9)=152.76ms
     http_reqs......................: 61870   506.42784/s
     iteration_duration.............: avg=97.15ms min=27.36ms med=96.16ms max=332.8ms  p(90)=116.26ms p(95)=122.61ms p(99.9)=155.03ms
     iterations.....................: 61770   505.609304/s
     success_rate...................: 100.00% ✓ 61770      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 146304     ✗ 0    
     data_received..................: 4.3 GB  35 MB/s
     data_sent......................: 59 MB   481 kB/s
     http_req_blocked...............: avg=5.4µs    min=1.14µs  med=3.1µs    max=4.2ms    p(90)=4.52µs   p(95)=5.13µs   p(99.9)=349.14µs
     http_req_connecting............: avg=2.05µs   min=0s      med=0s       max=4.16ms   p(90)=0s       p(95)=0s       p(99.9)=324.95µs
     http_req_duration..............: avg=122.59ms min=17.67ms med=117.83ms max=342.55ms p(90)=139.99ms p(95)=152.48ms p(99.9)=293.12ms
       { expected_response:true }...: avg=122.59ms min=17.67ms med=117.83ms max=342.55ms p(90)=139.99ms p(95)=152.48ms p(99.9)=293.12ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 48868
     http_req_receiving.............: avg=84.81µs  min=31.92µs med=74.85µs  max=70.63ms  p(90)=108.71µs p(95)=121.67µs p(99.9)=650.86µs
     http_req_sending...............: avg=20.92µs  min=5.4µs   med=14.89µs  max=80.68ms  p(90)=20.8µs   p(95)=22.77µs  p(99.9)=477µs   
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=122.48ms min=17.6ms  med=117.73ms max=342.48ms p(90)=139.9ms  p(95)=152.37ms p(99.9)=293.04ms
     http_reqs......................: 48868   400.677177/s
     iteration_duration.............: avg=123.06ms min=38.01ms med=118.09ms max=342.7ms  p(90)=140.29ms p(95)=152.76ms p(99.9)=294.91ms
     iterations.....................: 48768   399.85726/s
     success_rate...................: 100.00% ✓ 48768      ✗ 0    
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

     checks.........................: 100.00% ✓ 98757      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   324 kB/s
     http_req_blocked...............: avg=5.94µs   min=1.11µs  med=3.04µs   max=3.51ms   p(90)=4.36µs   p(95)=4.92µs   p(99.9)=1.24ms  
     http_req_connecting............: avg=2.68µs   min=0s      med=0s       max=3.47ms   p(90)=0s       p(95)=0s       p(99.9)=1.22ms  
     http_req_duration..............: avg=181.6ms  min=22.47ms med=191.96ms max=384.07ms p(90)=201.02ms p(95)=204.78ms p(99.9)=273.47ms
       { expected_response:true }...: avg=181.6ms  min=22.47ms med=191.96ms max=384.07ms p(90)=201.02ms p(95)=204.78ms p(99.9)=273.47ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33019
     http_req_receiving.............: avg=93.6µs   min=33.12µs med=85.65µs  max=82.26ms  p(90)=114.85µs p(95)=125.68µs p(99.9)=543.81µs
     http_req_sending...............: avg=24.56µs  min=5.34µs  med=16.55µs  max=57.92ms  p(90)=20.68µs  p(95)=22.43µs  p(99.9)=538.29µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=181.48ms min=22.34ms med=191.85ms max=383.48ms p(90)=200.91ms p(95)=204.67ms p(99.9)=273.29ms
     http_reqs......................: 33019   269.409265/s
     iteration_duration.............: avg=182.36ms min=58.02ms med=192.24ms max=398.86ms p(90)=201.3ms  p(95)=205.06ms p(99.9)=274.46ms
     iterations.....................: 32919   268.593343/s
     success_rate...................: 100.00% ✓ 32919      ✗ 0    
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

