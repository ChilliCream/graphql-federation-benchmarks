## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.3 | 6,075 | 6,086 | 6,022 | 0.4% | 329 MB | 55.4 KB |  |
| fusion-fed-net-11 | 16.8.3 | 6,051 | 6,057 | 6,020 | 0.2% | 349 MB | 59.0 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 6,030 | 6,066 | 6,015 | 0.4% | 75 MB | 12.8 KB |  |
| nitro-router-fed | 16.8.3 | 6,026 | 6,032 | 6,023 | 0.1% | 105 MB | 17.9 KB |  |
| nitro-router | 16.8.3 | 5,994 | 6,052 | 5,938 | 0.7% | 111 MB | 18.9 KB |  |
| fusion-aot-11 | 16.8.3 | 5,900 | 5,921 | 5,863 | 0.4% | 85 MB | 14.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,466 | 5,474 | 5,416 | 0.4% | 2,315 MB | 433.8 KB |  |
| hive-router-nightly | v0.6.2-nightly.afa2c420 | 5,273 | 5,297 | 5,205 | 0.7% | 83 MB | 16.2 KB |  |
| hive-router | v0.3.27 | 5,244 | 5,276 | 5,225 | 0.4% | 83 MB | 16.1 KB |  |
| grafbase | 0.53.5 | 2,001 | 2,004 | 2,000 | 0.1% | 100 MB | 51.2 KB |  |
| caliban | 3.2.1 | 1,865 | 1,868 | 1,864 | 0.1% | 5,355 MB | 2,940.2 KB |  |
| cosmo | 0.382.0 | 1,535 | 1,536 | 1,534 | 0.1% | 176 MB | 117.3 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,048 | 1,058 | 1,042 | 0.6% | 2,468 MB | 2,411.5 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.52088f6f | 582 | 588 | 574 | 1.0% | 171 MB | 301.4 KB |  |
| apollo-router | v2.19.2 | 558 | 559 | 555 | 0.3% | 181 MB | 332.6 KB |  |
| hive-gateway | 3.3.0 | 399 | 402 | 398 | 0.4% | 3,041 MB | 7,805.1 KB |  |
| apollo-gateway | 2.14.5 | 272 | 272 | 271 | 0.2% | 2,069 MB | 7,788.8 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2188344     ✗ 0     
     data_received..................: 64 GB   532 MB/s
     data_sent......................: 877 MB  7.3 MB/s
     http_req_blocked...............: avg=4.02µs   min=772ns    med=1.88µs  max=199.86ms p(90)=2.81µs  p(95)=3.35µs   p(99.9)=26.17µs
     http_req_connecting............: avg=1.72µs   min=0s       med=0s      max=199.46ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.01ms   min=593.08µs med=7.08ms  max=237.27ms p(90)=13.71ms p(95)=16.76ms  p(99.9)=29.37ms
       { expected_response:true }...: avg=8.01ms   min=593.08µs med=7.08ms  max=237.27ms p(90)=13.71ms p(95)=16.76ms  p(99.9)=29.37ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 729548
     http_req_receiving.............: avg=108.48µs min=25.34µs  med=46.39µs max=135.03ms p(90)=82.03µs p(95)=178.06µs p(99.9)=8.46ms 
     http_req_sending...............: avg=46.05µs  min=4.13µs   med=8.03µs  max=154.72ms p(90)=12.55µs p(95)=88.39µs  p(99.9)=6.15ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.86ms   min=553.57µs med=6.97ms  max=233.33ms p(90)=13.44ms p(95)=16.42ms  p(99.9)=28.71ms
     http_reqs......................: 729548  6075.393473/s
     iteration_duration.............: avg=8.21ms   min=853.46µs med=7.27ms  max=271.95ms p(90)=13.92ms p(95)=16.98ms  p(99.9)=29.69ms
     iterations.....................: 729448  6074.560711/s
     success_rate...................: 100.00% ✓ 729448      ✗ 0     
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

     checks.........................: 100.00% ✓ 2179884     ✗ 0     
     data_received..................: 64 GB   530 MB/s
     data_sent......................: 874 MB  7.3 MB/s
     http_req_blocked...............: avg=2.49µs   min=741ns    med=1.86µs  max=15.33ms  p(90)=2.83µs  p(95)=3.39µs   p(99.9)=26.83µs
     http_req_connecting............: avg=120ns    min=0s       med=0s      max=3.41ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.05ms   min=626.26µs med=7.11ms  max=286.65ms p(90)=13.68ms p(95)=16.79ms  p(99.9)=29.26ms
       { expected_response:true }...: avg=8.05ms   min=626.26µs med=7.11ms  max=286.65ms p(90)=13.68ms p(95)=16.79ms  p(99.9)=29.26ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 726728
     http_req_receiving.............: avg=106.32µs min=25.18µs  med=47.35µs max=161.65ms p(90)=83.71µs p(95)=181.04µs p(99.9)=8.27ms 
     http_req_sending...............: avg=46.34µs  min=4.19µs   med=8µs     max=177.28ms p(90)=12.79µs p(95)=90.41µs  p(99.9)=6.17ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.89ms   min=559.61µs med=6.99ms  max=285.84ms p(90)=13.4ms  p(95)=16.44ms  p(99.9)=28.54ms
     http_reqs......................: 726728  6051.664827/s
     iteration_duration.............: avg=8.24ms   min=882.62µs med=7.29ms  max=301.29ms p(90)=13.89ms p(95)=17.01ms  p(99.9)=29.54ms
     iterations.....................: 726628  6050.832099/s
     success_rate...................: 100.00% ✓ 726628      ✗ 0     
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

     checks.........................: 100.00% ✓ 2172102     ✗ 0     
     data_received..................: 63 GB   528 MB/s
     data_sent......................: 870 MB  7.2 MB/s
     http_req_blocked...............: avg=2.3µs   min=791ns    med=1.84µs  max=5.99ms   p(90)=2.79µs  p(95)=3.34µs   p(99.9)=26.11µs
     http_req_connecting............: avg=118ns   min=0s       med=0s      max=3.47ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.08ms  min=607.71µs med=7.16ms  max=258.42ms p(90)=13.51ms p(95)=16.7ms   p(99.9)=29.42ms
       { expected_response:true }...: avg=8.08ms  min=607.71µs med=7.16ms  max=258.42ms p(90)=13.51ms p(95)=16.7ms   p(99.9)=29.42ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 724134
     http_req_receiving.............: avg=97.97µs min=25.6µs   med=45.56µs max=145.71ms p(90)=81.24µs p(95)=174.14µs p(99.9)=7.18ms 
     http_req_sending...............: avg=44.07µs min=4.1µs    med=7.82µs  max=209.24ms p(90)=12.45µs p(95)=89.26µs  p(99.9)=5.59ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.94ms  min=563.83µs med=7.06ms  max=257.92ms p(90)=13.26ms p(95)=16.38ms  p(99.9)=28.82ms
     http_reqs......................: 724134  6030.308372/s
     iteration_duration.............: avg=8.27ms  min=800.32µs med=7.35ms  max=274.07ms p(90)=13.72ms p(95)=16.92ms  p(99.9)=29.71ms
     iterations.....................: 724034  6029.475611/s
     success_rate...................: 100.00% ✓ 724034      ✗ 0     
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

     checks.........................: 100.00% ✓ 2170785     ✗ 0     
     data_received..................: 63 GB   527 MB/s
     data_sent......................: 870 MB  7.2 MB/s
     http_req_blocked...............: avg=2.4µs   min=792ns    med=1.93µs  max=8ms      p(90)=2.84µs  p(95)=3.35µs   p(99.9)=26.84µs
     http_req_connecting............: avg=135ns   min=0s       med=0s      max=3.92ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.08ms  min=648.46µs med=7.15ms  max=266.85ms p(90)=13.57ms p(95)=16.8ms   p(99.9)=29.45ms
       { expected_response:true }...: avg=8.08ms  min=648.46µs med=7.15ms  max=266.85ms p(90)=13.57ms p(95)=16.8ms   p(99.9)=29.45ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 723695
     http_req_receiving.............: avg=100.3µs min=25.28µs  med=46.39µs max=93.19ms  p(90)=80.62µs p(95)=176.87µs p(99.9)=7.38ms 
     http_req_sending...............: avg=43.36µs min=4.2µs    med=8.04µs  max=148.58ms p(90)=12.51µs p(95)=89.73µs  p(99.9)=5.5ms  
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.94ms  min=580.3µs  med=7.04ms  max=255.49ms p(90)=13.32ms p(95)=16.48ms  p(99.9)=28.84ms
     http_reqs......................: 723695  6026.180818/s
     iteration_duration.............: avg=8.28ms  min=926.79µs med=7.34ms  max=277.95ms p(90)=13.78ms p(95)=17.02ms  p(99.9)=29.74ms
     iterations.....................: 723595  6025.348122/s
     success_rate...................: 100.00% ✓ 723595      ✗ 0     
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

     checks.........................: 100.00% ✓ 2159196     ✗ 0     
     data_received..................: 63 GB   525 MB/s
     data_sent......................: 865 MB  7.2 MB/s
     http_req_blocked...............: avg=2.4µs   min=811ns    med=1.89µs  max=6.99ms   p(90)=2.87µs  p(95)=3.42µs   p(99.9)=26.16µs
     http_req_connecting............: avg=131ns   min=0s       med=0s      max=4.14ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.13ms  min=648.11µs med=7.18ms  max=271.17ms p(90)=13.66ms p(95)=16.97ms  p(99.9)=29.66ms
       { expected_response:true }...: avg=8.13ms  min=648.11µs med=7.18ms  max=271.17ms p(90)=13.66ms p(95)=16.97ms  p(99.9)=29.66ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 719832
     http_req_receiving.............: avg=98.58µs min=24.12µs  med=45.42µs max=112.77ms p(90)=81.11µs p(95)=174.55µs p(99.9)=7.41ms 
     http_req_sending...............: avg=43.28µs min=4.24µs   med=7.91µs  max=156.81ms p(90)=12.55µs p(95)=90.14µs  p(99.9)=5.45ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.99ms  min=571.09µs med=7.07ms  max=270.86ms p(90)=13.41ms p(95)=16.65ms  p(99.9)=29.1ms 
     http_reqs......................: 719832  5994.129079/s
     iteration_duration.............: avg=8.32ms  min=892.7µs  med=7.36ms  max=281.13ms p(90)=13.87ms p(95)=17.19ms  p(99.9)=29.97ms
     iterations.....................: 719732  5993.296367/s
     success_rate...................: 100.00% ✓ 719732      ✗ 0     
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

     checks.........................: 100.00% ✓ 2125428     ✗ 0     
     data_received..................: 62 GB   516 MB/s
     data_sent......................: 852 MB  7.1 MB/s
     http_req_blocked...............: avg=4.75µs   min=941ns    med=2.25µs max=225.13ms p(90)=3.33µs  p(95)=3.93µs   p(99.9)=30.46µs
     http_req_connecting............: avg=2.04µs   min=0s       med=0s     max=219.43ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.25ms   min=619.95µs med=7.29ms max=235.76ms p(90)=14.03ms p(95)=17.28ms  p(99.9)=30.37ms
       { expected_response:true }...: avg=8.25ms   min=619.95µs med=7.29ms max=235.76ms p(90)=14.03ms p(95)=17.28ms  p(99.9)=30.37ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 708576
     http_req_receiving.............: avg=107.14µs min=25.78µs  med=46.6µs max=121.72ms p(90)=84.42µs p(95)=189.96µs p(99.9)=7.72ms 
     http_req_sending...............: avg=46.84µs  min=4.19µs   med=8.46µs max=154.21ms p(90)=13.5µs  p(95)=97.44µs  p(99.9)=5.88ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.1ms    min=574.15µs med=7.17ms max=114.53ms p(90)=13.75ms p(95)=16.95ms  p(99.9)=29.75ms
     http_reqs......................: 708576  5900.607124/s
     iteration_duration.............: avg=8.45ms   min=919.61µs med=7.48ms max=332.22ms p(90)=14.25ms p(95)=17.51ms  p(99.9)=30.78ms
     iterations.....................: 708476  5899.774382/s
     success_rate...................: 100.00% ✓ 708476      ✗ 0     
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

     checks.........................: 100.00% ✓ 1969311     ✗ 0     
     data_received..................: 57 GB   478 MB/s
     data_sent......................: 789 MB  6.6 MB/s
     http_req_blocked...............: avg=2.77µs   min=801ns    med=1.97µs  max=15.65ms  p(90)=3.12µs  p(95)=3.72µs   p(99.9)=27.53µs
     http_req_connecting............: avg=335ns    min=0s       med=0s      max=11.03ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.93ms   min=660.31µs med=7.89ms  max=284.81ms p(90)=14.64ms p(95)=18.06ms  p(99.9)=30.96ms
       { expected_response:true }...: avg=8.93ms   min=660.31µs med=7.89ms  max=284.81ms p(90)=14.64ms p(95)=18.06ms  p(99.9)=30.96ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 656537
     http_req_receiving.............: avg=103.65µs min=24.9µs   med=46.28µs max=149.63ms p(90)=86.53µs p(95)=194.79µs p(99.9)=6.8ms  
     http_req_sending...............: avg=42.7µs   min=4.33µs   med=8.39µs  max=112.11ms p(90)=14.04µs p(95)=101.19µs p(99.9)=4.97ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.78ms   min=610.55µs med=7.76ms  max=279.86ms p(90)=14.36ms p(95)=17.77ms  p(99.9)=30.53ms
     http_reqs......................: 656537  5466.923611/s
     iteration_duration.............: avg=9.13ms   min=1.05ms   med=8.08ms  max=295.8ms  p(90)=14.86ms p(95)=18.29ms  p(99.9)=31.25ms
     iterations.....................: 656437  5466.09092/s
     success_rate...................: 100.00% ✓ 656437      ✗ 0     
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

     checks.........................: 100.00% ✓ 1899999     ✗ 0     
     data_received..................: 55 GB   461 MB/s
     data_sent......................: 761 MB  6.3 MB/s
     http_req_blocked...............: avg=2.52µs  min=731ns    med=1.96µs  max=6.55ms   p(90)=3.08µs  p(95)=3.66µs   p(99.9)=26.71µs
     http_req_connecting............: avg=137ns   min=0s       med=0s      max=3.34ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.27ms  min=777.68µs med=8.49ms  max=276.58ms p(90)=13.84ms p(95)=17.16ms  p(99.9)=28.13ms
       { expected_response:true }...: avg=9.27ms  min=777.68µs med=8.49ms  max=276.58ms p(90)=13.84ms p(95)=17.16ms  p(99.9)=28.13ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 633433
     http_req_receiving.............: avg=90.63µs min=23.7µs   med=46.18µs max=182.9ms  p(90)=87.42µs p(95)=188.34µs p(99.9)=6ms    
     http_req_sending...............: avg=42.91µs min=4.46µs   med=8.3µs   max=190.55ms p(90)=14.27µs p(95)=101.06µs p(99.9)=4.89ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.13ms  min=701.66µs med=8.4ms   max=276.01ms p(90)=13.57ms p(95)=16.88ms  p(99.9)=27.67ms
     http_reqs......................: 633433  5273.965391/s
     iteration_duration.............: avg=9.46ms  min=1.1ms    med=8.67ms  max=290.2ms  p(90)=14.06ms p(95)=17.38ms  p(99.9)=28.4ms 
     iterations.....................: 633333  5273.13279/s
     success_rate...................: 100.00% ✓ 633333      ✗ 0     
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

     checks.........................: 100.00% ✓ 1889241     ✗ 0     
     data_received..................: 55 GB   459 MB/s
     data_sent......................: 757 MB  6.3 MB/s
     http_req_blocked...............: avg=3.26µs  min=812ns    med=2.39µs  max=8.74ms   p(90)=3.68µs  p(95)=4.35µs   p(99.9)=34.78µs
     http_req_connecting............: avg=373ns   min=0s       med=0s      max=8.59ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.31ms  min=705.3µs  med=8.41ms  max=279.62ms p(90)=14.35ms p(95)=17.99ms  p(99.9)=29.5ms 
       { expected_response:true }...: avg=9.31ms  min=705.3µs  med=8.41ms  max=279.62ms p(90)=14.35ms p(95)=17.99ms  p(99.9)=29.5ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 629847
     http_req_receiving.............: avg=97.6µs  min=24.86µs  med=48.23µs max=97.07ms  p(90)=91.12µs p(95)=200.53µs p(99.9)=6.46ms 
     http_req_sending...............: avg=44.73µs min=4.23µs   med=8.71µs  max=67ms     p(90)=14.9µs  p(95)=108.05µs p(99.9)=5.27ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.17ms  min=664.06µs med=8.31ms  max=278.37ms p(90)=14.05ms p(95)=17.68ms  p(99.9)=28.99ms
     http_reqs......................: 629847  5244.399552/s
     iteration_duration.............: avg=9.51ms  min=1.22ms   med=8.59ms  max=300.75ms p(90)=14.57ms p(95)=18.22ms  p(99.9)=29.81ms
     iterations.....................: 629747  5243.566905/s
     success_rate...................: 100.00% ✓ 629747      ✗ 0     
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

     checks.........................: 100.00% ✓ 721704      ✗ 0     
     data_received..................: 21 GB   175 MB/s
     data_sent......................: 289 MB  2.4 MB/s
     http_req_blocked...............: avg=3.93µs  min=812ns   med=2.35µs  max=9.16ms   p(90)=4.33µs   p(95)=5.35µs   p(99.9)=36.31µs
     http_req_connecting............: avg=1.09µs  min=0s      med=0s      max=9.06ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=24.7ms  min=1.61ms  med=24.48ms max=290.85ms p(90)=29.33ms  p(95)=30.93ms  p(99.9)=39.63ms
       { expected_response:true }...: avg=24.7ms  min=1.61ms  med=24.48ms max=290.85ms p(90)=29.33ms  p(95)=30.93ms  p(99.9)=39.63ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 240668
     http_req_receiving.............: avg=77.91µs min=27.51µs med=60.85µs max=111.32ms p(90)=107.92µs p(95)=137.67µs p(99.9)=1.01ms 
     http_req_sending...............: avg=27.63µs min=4.75µs  med=10.28µs max=47.99ms  p(90)=19.69µs  p(95)=29.15µs  p(99.9)=1.08ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=24.6ms  min=1.53ms  med=24.38ms max=290.4ms  p(90)=29.22ms  p(95)=30.82ms  p(99.9)=39.43ms
     http_reqs......................: 240668  2001.850633/s
     iteration_duration.............: avg=24.93ms min=7.8ms   med=24.68ms max=307.45ms p(90)=29.54ms  p(95)=31.15ms  p(99.9)=39.85ms
     iterations.....................: 240568  2001.018843/s
     success_rate...................: 100.00% ✓ 240568      ✗ 0     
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

     checks.........................: 100.00% ✓ 672402      ✗ 0     
     data_received..................: 20 GB   163 MB/s
     data_sent......................: 269 MB  2.2 MB/s
     http_req_blocked...............: avg=3.18µs  min=932ns   med=2.42µs  max=4.09ms   p(90)=4.18µs  p(95)=4.98µs  p(99.9)=33.44µs 
     http_req_connecting............: avg=406ns   min=0s      med=0s      max=4.05ms   p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=26.53ms min=1.64ms  med=25.83ms max=290.46ms p(90)=37.26ms p(95)=40.93ms p(99.9)=60.64ms 
       { expected_response:true }...: avg=26.53ms min=1.64ms  med=25.83ms max=290.46ms p(90)=37.26ms p(95)=40.93ms p(99.9)=60.64ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 224234
     http_req_receiving.............: avg=71.35µs min=23.55µs med=56.85µs max=154.81ms p(90)=95.98µs p(95)=115.3µs p(99.9)=1.02ms  
     http_req_sending...............: avg=24.29µs min=4.65µs  med=11.15µs max=70.51ms  p(90)=18.93µs p(95)=23.67µs p(99.9)=859.32µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=26.44ms min=1.59ms  med=25.74ms max=290.05ms p(90)=37.16ms p(95)=40.83ms p(99.9)=60.55ms 
     http_reqs......................: 224234  1865.202701/s
     iteration_duration.............: avg=26.76ms min=3.65ms  med=26.03ms max=301.2ms  p(90)=37.47ms p(95)=41.13ms p(99.9)=60.95ms 
     iterations.....................: 224134  1864.37089/s
     success_rate...................: 100.00% ✓ 224134      ✗ 0     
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

     checks.........................: 100.00% ✓ 553389      ✗ 0     
     data_received..................: 16 GB   134 MB/s
     data_sent......................: 222 MB  1.8 MB/s
     http_req_blocked...............: avg=2.95µs  min=931ns   med=2.14µs  max=4.08ms   p(90)=3.63µs  p(95)=4.33µs   p(99.9)=30.37µs 
     http_req_connecting............: avg=487ns   min=0s      med=0s      max=4.03ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.3ms  min=1.86ms  med=31.45ms max=290.45ms p(90)=47.17ms p(95)=52.17ms  p(99.9)=75.68ms 
       { expected_response:true }...: avg=32.3ms  min=1.86ms  med=31.45ms max=290.45ms p(90)=47.17ms p(95)=52.17ms  p(99.9)=75.68ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 184563
     http_req_receiving.............: avg=72.24µs min=25.51µs med=59.84µs max=166.27ms p(90)=95.73µs p(95)=110.82µs p(99.9)=704.74µs
     http_req_sending...............: avg=20.84µs min=4.66µs  med=9.95µs  max=177.4ms  p(90)=15.72µs p(95)=19.39µs  p(99.9)=752.62µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.2ms  min=1.78ms  med=31.36ms max=289.87ms p(90)=47.07ms p(95)=52.08ms  p(99.9)=75.5ms  
     http_reqs......................: 184563  1535.043278/s
     iteration_duration.............: avg=32.52ms min=3.75ms  med=31.65ms max=303.36ms p(90)=47.36ms p(95)=52.37ms  p(99.9)=76.27ms 
     iterations.....................: 184463  1534.21156/s
     success_rate...................: 100.00% ✓ 184463      ✗ 0     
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

     checks.........................: 100.00% ✓ 378003      ✗ 0     
     data_received..................: 11 GB   92 MB/s
     data_sent......................: 152 MB  1.3 MB/s
     http_req_blocked...............: avg=4.41µs  min=841ns   med=2.11µs  max=9.48ms   p(90)=3.55µs  p(95)=4.14µs  p(99.9)=33.16µs 
     http_req_connecting............: avg=1.95µs  min=0s      med=0s      max=9.4ms    p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=47.38ms min=1.97ms  med=43.1ms  max=334.45ms p(90)=66.65ms p(95)=76.01ms p(99.9)=144.69ms
       { expected_response:true }...: avg=47.38ms min=1.97ms  med=43.1ms  max=334.45ms p(90)=66.65ms p(95)=76.01ms p(99.9)=144.69ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 126101
     http_req_receiving.............: avg=66.89µs min=26.72µs med=56.89µs max=104.83ms p(90)=87.08µs p(95)=98.82µs p(99.9)=556.69µs
     http_req_sending...............: avg=16.07µs min=4.64µs  med=9.8µs   max=74.41ms  p(90)=15.09µs p(95)=17.48µs p(99.9)=621.61µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=47.3ms  min=1.88ms  med=43.02ms max=322.36ms p(90)=66.58ms p(95)=75.91ms p(99.9)=144.43ms
     http_reqs......................: 126101  1048.349002/s
     iteration_duration.............: avg=47.61ms min=15.81ms med=43.3ms  max=349.96ms p(90)=66.84ms p(95)=76.22ms p(99.9)=145.13ms
     iterations.....................: 126001  1047.517645/s
     success_rate...................: 100.00% ✓ 126001      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.52088f6f)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 210318     ✗ 0    
     data_received..................: 6.1 GB  51 MB/s
     data_sent......................: 84 MB   700 kB/s
     http_req_blocked...............: avg=4.83µs  min=1.27µs  med=3.37µs  max=3.6ms    p(90)=4.74µs   p(95)=5.31µs   p(99.9)=44.07µs 
     http_req_connecting............: avg=1.24µs  min=0s      med=0s      max=3.57ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=85.21ms min=3.91ms  med=84.04ms max=294.12ms p(90)=109.66ms p(95)=117.19ms p(99.9)=155.63ms
       { expected_response:true }...: avg=85.21ms min=3.91ms  med=84.04ms max=294.12ms p(90)=109.66ms p(95)=117.19ms p(99.9)=155.63ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 70206
     http_req_receiving.............: avg=81.75µs min=28.8µs  med=74.55µs max=127.26ms p(90)=104.73µs p(95)=116.77µs p(99.9)=561.99µs
     http_req_sending...............: avg=30.08µs min=5.5µs   med=15.8µs  max=187.73ms p(90)=20.68µs  p(95)=22.48µs  p(99.9)=578.22µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=85.1ms  min=3.79ms  med=83.94ms max=293.52ms p(90)=109.55ms p(95)=117.08ms p(99.9)=153.72ms
     http_reqs......................: 70206   582.517541/s
     iteration_duration.............: avg=85.59ms min=15.14ms med=84.31ms max=319.4ms  p(90)=109.91ms p(95)=117.44ms p(99.9)=156.43ms
     iterations.....................: 70106   581.687815/s
     success_rate...................: 100.00% ✓ 70106      ✗ 0    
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

     checks.........................: 100.00% ✓ 201729     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 81 MB   671 kB/s
     http_req_blocked...............: avg=4.6µs   min=1.25µs  med=3.25µs  max=3.61ms   p(90)=4.73µs   p(95)=5.32µs   p(99.9)=53.28µs 
     http_req_connecting............: avg=1.11µs  min=0s      med=0s      max=3.58ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=88.85ms min=4.13ms  med=88.27ms max=314.56ms p(90)=109.34ms p(95)=115.73ms p(99.9)=148.72ms
       { expected_response:true }...: avg=88.85ms min=4.13ms  med=88.27ms max=314.56ms p(90)=109.34ms p(95)=115.73ms p(99.9)=148.72ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 67343
     http_req_receiving.............: avg=81.88µs min=30.18µs med=74.68µs max=121.96ms p(90)=106.97µs p(95)=119.45µs p(99.9)=533.01µs
     http_req_sending...............: avg=25.04µs min=5.24µs  med=15.59µs max=121.44ms p(90)=21.21µs  p(95)=23.2µs   p(99.9)=592.49µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=88.75ms min=4.06ms  med=88.16ms max=313.8ms  p(90)=109.24ms p(95)=115.62ms p(99.9)=148.35ms
     http_reqs......................: 67343   558.612859/s
     iteration_duration.............: avg=89.24ms min=11.45ms med=88.53ms max=324.25ms p(90)=109.61ms p(95)=115.98ms p(99.9)=149.82ms
     iterations.....................: 67243   557.783355/s
     success_rate...................: 100.00% ✓ 67243      ✗ 0    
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

     checks.........................: 100.00% ✓ 144414     ✗ 0    
     data_received..................: 4.2 GB  35 MB/s
     data_sent......................: 58 MB   480 kB/s
     http_req_blocked...............: avg=4.73µs   min=1.05µs  med=2.68µs   max=3.49ms   p(90)=4.06µs   p(95)=4.61µs   p(99.9)=205.57µs
     http_req_connecting............: avg=1.84µs   min=0s      med=0s       max=3.46ms   p(90)=0s       p(95)=0s       p(99.9)=186.59µs
     http_req_duration..............: avg=124.19ms min=4.97ms  med=118.3ms  max=337.62ms p(90)=145.81ms p(95)=159.46ms p(99.9)=303.51ms
       { expected_response:true }...: avg=124.19ms min=4.97ms  med=118.3ms  max=337.62ms p(90)=145.81ms p(95)=159.46ms p(99.9)=303.51ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 48238
     http_req_receiving.............: avg=79.84µs  min=28.74µs med=69.53µs  max=171.35ms p(90)=103.46µs p(95)=116.76µs p(99.9)=518.97µs
     http_req_sending...............: avg=18.77µs  min=5.15µs  med=13.31µs  max=73.64ms  p(90)=18.94µs  p(95)=20.72µs  p(99.9)=483.1µs 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=124.09ms min=4.87ms  med=118.21ms max=337.5ms  p(90)=145.72ms p(95)=159.37ms p(99.9)=303.43ms
     http_reqs......................: 48238   399.695316/s
     iteration_duration.............: avg=124.68ms min=15.89ms med=118.57ms max=337.89ms p(90)=146.06ms p(95)=159.81ms p(99.9)=304.27ms
     iterations.....................: 48138   398.866726/s
     success_rate...................: 100.00% ✓ 48138      ✗ 0    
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

     checks.........................: 100.00% ✓ 98598      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   327 kB/s
     http_req_blocked...............: avg=10.37µs  min=1.29µs  med=3.28µs   max=9.22ms   p(90)=4.58µs   p(95)=5.14µs   p(99.9)=3.93ms  
     http_req_connecting............: avg=6.46µs   min=0s      med=0s       max=8.74ms   p(90)=0s       p(95)=0s       p(99.9)=3.76ms  
     http_req_duration..............: avg=181.81ms min=7.43ms  med=181.67ms max=356.17ms p(90)=193.8ms  p(95)=199.92ms p(99.9)=263.72ms
       { expected_response:true }...: avg=181.81ms min=7.43ms  med=181.67ms max=356.17ms p(90)=193.8ms  p(95)=199.92ms p(99.9)=263.72ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 32966
     http_req_receiving.............: avg=87µs     min=37.04µs med=82.57µs  max=40.77ms  p(90)=112.12µs p(95)=121.74µs p(99.9)=401.15µs
     http_req_sending...............: avg=30.84µs  min=5.87µs  med=15.48µs  max=83.29ms  p(90)=19.66µs  p(95)=21.46µs  p(99.9)=530.16µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=181.7ms  min=7.34ms  med=181.56ms max=355.53ms p(90)=193.69ms p(95)=199.79ms p(99.9)=263.61ms
     http_reqs......................: 32966   272.628652/s
     iteration_duration.............: avg=182.63ms min=41.72ms med=181.99ms max=375.74ms p(90)=194.07ms p(95)=200.28ms p(99.9)=264.46ms
     iterations.....................: 32866   271.801653/s
     success_rate...................: 100.00% ✓ 32866      ✗ 0    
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

