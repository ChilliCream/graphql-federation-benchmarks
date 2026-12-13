## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.2 | 3,953 | 3,959 | 3,937 | 0.2% | 120 MB | 31.1 KB |  |
| fusion-net-11 | 16.8.2 | 3,952 | 3,976 | 3,935 | 0.4% | 350 MB | 90.6 KB |  |
| fusion-aot-11 | 16.8.2 | 3,933 | 3,936 | 3,924 | 0.1% | 86 MB | 22.3 KB |  |
| nitro-router-fed | 16.8.2 | 3,922 | 3,932 | 3,897 | 0.3% | 113 MB | 29.5 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 3,908 | 3,917 | 3,897 | 0.2% | 83 MB | 21.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,902 | 3,903 | 3,880 | 0.3% | 2,313 MB | 606.9 KB |  |
| fusion-fed-net-11 | 16.8.2 | 3,901 | 3,909 | 3,896 | 0.1% | 348 MB | 91.3 KB |  |
| hive-router | v0.3.27 | 3,596 | 3,643 | 3,592 | 0.6% | 82 MB | 23.2 KB |  |
| hive-router-nightly | v0.3.27-nightly.4301bc25 | 3,594 | 3,622 | 3,580 | 0.4% | 80 MB | 22.9 KB |  |
| caliban | 3.2.1 | 1,729 | 1,735 | 1,727 | 0.2% | 6,186 MB | 3,663.7 KB |  |
| grafbase | 0.53.5 | 1,592 | 1,598 | 1,583 | 0.4% | 99 MB | 63.7 KB |  |
| cosmo | 0.382.0 | 1,460 | 1,461 | 1,455 | 0.2% | 163 MB | 114.5 KB |  |
| hive-gateway-router-runtime | 3.0.1 | 606 | 607 | 602 | 0.3% | 2,704 MB | 4,569.3 KB |  |
| apollo-router | v2.19.2 | 559 | 560 | 558 | 0.1% | 179 MB | 327.6 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.951e41e1 | 554 | 555 | 554 | 0.1% | 178 MB | 329.4 KB |  |
| hive-gateway | 3.0.1 | 300 | 300 | 298 | 0.3% | 3,221 MB | 10,994.1 KB |  |
| apollo-gateway | 2.14.5 | 273 | 274 | 271 | 0.5% | 2,052 MB | 7,697.4 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1433799     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 575 MB  4.8 MB/s
     http_req_blocked...............: avg=2.37µs  min=791ns   med=1.84µs  max=4.95ms   p(90)=3µs     p(95)=3.68µs   p(99.9)=25.45µs
     http_req_connecting............: avg=182ns   min=0s      med=0s      max=3.24ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.35ms min=7.84ms  med=11.87ms max=273.96ms p(90)=15.11ms p(95)=16.44ms  p(99.9)=23.65ms
       { expected_response:true }...: avg=12.35ms min=7.84ms  med=11.87ms max=273.96ms p(90)=15.11ms p(95)=16.44ms  p(99.9)=23.65ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 478033
     http_req_receiving.............: avg=68.04µs min=23.94µs med=42.39µs max=51.42ms  p(90)=88.12µs p(95)=177.75µs p(99.9)=1.83ms 
     http_req_sending...............: avg=33.05µs min=4.29µs  med=7.91µs  max=164.08ms p(90)=15.97µs p(95)=94.92µs  p(99.9)=1.99ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.25ms min=7.8ms   med=11.78ms max=273.58ms p(90)=14.98ms p(95)=16.29ms  p(99.9)=23.39ms
     http_reqs......................: 478033  3953.006244/s
     iteration_duration.............: avg=12.54ms min=8.02ms  med=12.06ms max=287.84ms p(90)=15.3ms  p(95)=16.64ms  p(99.9)=23.89ms
     iterations.....................: 477933  3952.179312/s
     success_rate...................: 100.00% ✓ 477933      ✗ 0     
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

     checks.........................: 100.00% ✓ 1433490     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 574 MB  4.7 MB/s
     http_req_blocked...............: avg=2.63µs  min=781ns   med=2.09µs  max=4.21ms   p(90)=3.37µs  p(95)=4.07µs   p(99.9)=27.9µs 
     http_req_connecting............: avg=194ns   min=0s      med=0s      max=4.18ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.35ms min=7.5ms   med=11.84ms max=291.38ms p(90)=15.22ms p(95)=16.63ms  p(99.9)=24.39ms
       { expected_response:true }...: avg=12.35ms min=7.5ms   med=11.84ms max=291.38ms p(90)=15.22ms p(95)=16.63ms  p(99.9)=24.39ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 477930
     http_req_receiving.............: avg=72.08µs min=24.12µs med=44.96µs max=97.63ms  p(90)=93.15µs p(95)=181.04µs p(99.9)=2.1ms  
     http_req_sending...............: avg=32.94µs min=4.16µs  med=8.11µs  max=216.35ms p(90)=16.22µs p(95)=96.62µs  p(99.9)=2.01ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.24ms min=7.45ms  med=11.74ms max=291.12ms p(90)=15.08ms p(95)=16.48ms  p(99.9)=24.1ms 
     http_reqs......................: 477930  3952.159288/s
     iteration_duration.............: avg=12.54ms min=7.7ms   med=12.03ms max=302.33ms p(90)=15.42ms p(95)=16.82ms  p(99.9)=24.63ms
     iterations.....................: 477830  3951.332355/s
     success_rate...................: 100.00% ✓ 477830      ✗ 0     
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

     checks.........................: 100.00% ✓ 1426899     ✗ 0     
     data_received..................: 42 GB   344 MB/s
     data_sent......................: 572 MB  4.7 MB/s
     http_req_blocked...............: avg=2.77µs  min=841ns   med=2.21µs  max=4.09ms   p(90)=3.49µs  p(95)=4.17µs   p(99.9)=30.76µs
     http_req_connecting............: avg=208ns   min=0s      med=0s      max=4.06ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.41ms min=7.84ms  med=11.88ms max=275.67ms p(90)=15.33ms p(95)=16.76ms  p(99.9)=24.23ms
       { expected_response:true }...: avg=12.41ms min=7.84ms  med=11.88ms max=275.67ms p(90)=15.33ms p(95)=16.76ms  p(99.9)=24.23ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 475733
     http_req_receiving.............: avg=73.15µs min=24.47µs med=45.2µs  max=45.65ms  p(90)=94.09µs p(95)=189.86µs p(99.9)=2.05ms 
     http_req_sending...............: avg=33.44µs min=4.36µs  med=8.39µs  max=144.1ms  p(90)=16.55µs p(95)=101µs    p(99.9)=1.94ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.3ms  min=7.79ms  med=11.78ms max=275.38ms p(90)=15.19ms p(95)=16.59ms  p(99.9)=23.97ms
     http_reqs......................: 475733  3933.732629/s
     iteration_duration.............: avg=12.6ms  min=7.99ms  med=12.07ms max=302.97ms p(90)=15.53ms p(95)=16.96ms  p(99.9)=24.44ms
     iterations.....................: 475633  3932.905751/s
     success_rate...................: 100.00% ✓ 475633      ✗ 0     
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

     checks.........................: 100.00% ✓ 1422684     ✗ 0     
     data_received..................: 42 GB   343 MB/s
     data_sent......................: 570 MB  4.7 MB/s
     http_req_blocked...............: avg=2.41µs  min=821ns   med=1.87µs  max=4.44ms   p(90)=3.04µs  p(95)=3.75µs   p(99.9)=24.87µs
     http_req_connecting............: avg=202ns   min=0s      med=0s      max=4.39ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.45ms min=7.92ms  med=11.96ms max=295.6ms  p(90)=15.3ms  p(95)=16.61ms  p(99.9)=24.07ms
       { expected_response:true }...: avg=12.45ms min=7.92ms  med=11.96ms max=295.6ms  p(90)=15.3ms  p(95)=16.61ms  p(99.9)=24.07ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 474328
     http_req_receiving.............: avg=68.32µs min=23.76µs med=42.3µs  max=116.22ms p(90)=89.02µs p(95)=174.76µs p(99.9)=1.97ms 
     http_req_sending...............: avg=32.3µs  min=4.29µs  med=7.98µs  max=192ms    p(90)=16.17µs p(95)=94.18µs  p(99.9)=1.99ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.35ms min=7.84ms  med=11.87ms max=294.95ms p(90)=15.17ms p(95)=16.47ms  p(99.9)=23.87ms
     http_reqs......................: 474328  3922.335892/s
     iteration_duration.............: avg=12.64ms min=8.1ms   med=12.16ms max=310.77ms p(90)=15.49ms p(95)=16.8ms   p(99.9)=24.27ms
     iterations.....................: 474228  3921.508968/s
     success_rate...................: 100.00% ✓ 474228      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1417650     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.81µs  min=862ns   med=2.27µs  max=4.04ms   p(90)=3.61µs  p(95)=4.35µs   p(99.9)=29.39µs
     http_req_connecting............: avg=189ns   min=0s      med=0s      max=3.99ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.49ms min=7.88ms  med=11.96ms max=288.66ms p(90)=15.46ms p(95)=16.89ms  p(99.9)=24.49ms
       { expected_response:true }...: avg=12.49ms min=7.88ms  med=11.96ms max=288.66ms p(90)=15.46ms p(95)=16.89ms  p(99.9)=24.49ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472650
     http_req_receiving.............: avg=72.92µs min=23.41µs med=43.69µs max=63.04ms  p(90)=94.03µs p(95)=191.14µs p(99.9)=2.23ms 
     http_req_sending...............: avg=34.91µs min=4.3µs   med=8.49µs  max=224.75ms p(90)=17.53µs p(95)=102.51µs p(99.9)=2.15ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.38ms min=7.84ms  med=11.87ms max=288.4ms  p(90)=15.31ms p(95)=16.72ms  p(99.9)=24.22ms
     http_reqs......................: 472650  3908.342801/s
     iteration_duration.............: avg=12.68ms min=8ms     med=12.15ms max=310.08ms p(90)=15.65ms p(95)=17.09ms  p(99.9)=24.72ms
     iterations.....................: 472550  3907.515901/s
     success_rate...................: 100.00% ✓ 472550      ✗ 0     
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

     checks.........................: 100.00% ✓ 1415592     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=3.28µs  min=882ns   med=2.31µs  max=9.16ms   p(90)=3.62µs  p(95)=4.32µs   p(99.9)=33.63µs
     http_req_connecting............: avg=598ns   min=0s      med=0s      max=9.12ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.51ms min=8.01ms  med=11.98ms max=278.03ms p(90)=15.36ms p(95)=16.85ms  p(99.9)=24.53ms
       { expected_response:true }...: avg=12.51ms min=8.01ms  med=11.98ms max=278.03ms p(90)=15.36ms p(95)=16.85ms  p(99.9)=24.53ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471964
     http_req_receiving.............: avg=76.23µs min=23.61µs med=46.48µs max=215.52ms p(90)=95.85µs p(95)=197.03µs p(99.9)=1.99ms 
     http_req_sending...............: avg=34.52µs min=4.38µs  med=8.67µs  max=192.2ms  p(90)=16.93µs p(95)=104.28µs p(99.9)=1.87ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.4ms  min=7.95ms  med=11.89ms max=249.63ms p(90)=15.2ms  p(95)=16.68ms  p(99.9)=24.28ms
     http_reqs......................: 471964  3902.559004/s
     iteration_duration.............: avg=12.7ms  min=8.16ms  med=12.17ms max=293.69ms p(90)=15.56ms p(95)=17.05ms  p(99.9)=24.76ms
     iterations.....................: 471864  3901.732128/s
     success_rate...................: 100.00% ✓ 471864      ✗ 0     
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

     checks.........................: 100.00% ✓ 1415127     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=2.66µs  min=812ns   med=1.88µs  max=8.96ms   p(90)=3.16µs  p(95)=3.98µs   p(99.9)=26.63µs
     http_req_connecting............: avg=386ns   min=0s      med=0s      max=8.92ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.51ms min=7.88ms  med=12.03ms max=278.11ms p(90)=15.41ms p(95)=16.73ms  p(99.9)=24.09ms
       { expected_response:true }...: avg=12.51ms min=7.88ms  med=12.03ms max=278.11ms p(90)=15.41ms p(95)=16.73ms  p(99.9)=24.09ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471809
     http_req_receiving.............: avg=70.6µs  min=24.23µs med=44.19µs max=49.41ms  p(90)=93.16µs p(95)=179.69µs p(99.9)=2.03ms 
     http_req_sending...............: avg=33.02µs min=4.08µs  med=7.88µs  max=158.98ms p(90)=16.59µs p(95)=94.75µs  p(99.9)=2.18ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.41ms min=7.84ms  med=11.93ms max=277.02ms p(90)=15.27ms p(95)=16.58ms  p(99.9)=23.83ms
     http_reqs......................: 471809  3901.520003/s
     iteration_duration.............: avg=12.71ms min=8.08ms  med=12.22ms max=286.92ms p(90)=15.6ms  p(95)=16.92ms  p(99.9)=24.32ms
     iterations.....................: 471709  3900.693075/s
     success_rate...................: 100.00% ✓ 471709      ✗ 0     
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

     checks.........................: 100.00% ✓ 1304610     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 523 MB  4.3 MB/s
     http_req_blocked...............: avg=2.95µs  min=871ns   med=2.27µs  max=5.55ms   p(90)=3.72µs  p(95)=4.52µs   p(99.9)=31.92µs
     http_req_connecting............: avg=280ns   min=0s      med=0s      max=4.38ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.59ms min=8.16ms  med=13.14ms max=277.74ms p(90)=16.7ms  p(95)=18.02ms  p(99.9)=25.69ms
       { expected_response:true }...: avg=13.59ms min=8.16ms  med=13.14ms max=277.74ms p(90)=16.7ms  p(95)=18.02ms  p(99.9)=25.69ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 434970
     http_req_receiving.............: avg=74.56µs min=24.95µs med=46.63µs max=104.5ms  p(90)=98.3µs  p(95)=191.83µs p(99.9)=1.94ms 
     http_req_sending...............: avg=33.54µs min=4.3µs   med=8.64µs  max=101.04ms p(90)=18.12µs p(95)=104.37µs p(99.9)=1.83ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.48ms min=8.1ms   med=13.04ms max=277.08ms p(90)=16.57ms p(95)=17.88ms  p(99.9)=25.48ms
     http_reqs......................: 434970  3596.347186/s
     iteration_duration.............: avg=13.78ms min=8.34ms  med=13.33ms max=287.3ms  p(90)=16.89ms p(95)=18.22ms  p(99.9)=25.94ms
     iterations.....................: 434870  3595.520382/s
     success_rate...................: 100.00% ✓ 434870      ✗ 0     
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

     checks.........................: 100.00% ✓ 1304067     ✗ 0     
     data_received..................: 38 GB   314 MB/s
     data_sent......................: 523 MB  4.3 MB/s
     http_req_blocked...............: avg=3.02µs  min=811ns   med=2.16µs  max=8.58ms   p(90)=3.44µs  p(95)=4.13µs   p(99.9)=28.77µs
     http_req_connecting............: avg=514ns   min=0s      med=0s      max=8.4ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.6ms  min=8.06ms  med=13.16ms max=280.02ms p(90)=16.67ms p(95)=17.96ms  p(99.9)=25.31ms
       { expected_response:true }...: avg=13.6ms  min=8.06ms  med=13.16ms max=280.02ms p(90)=16.67ms p(95)=17.96ms  p(99.9)=25.31ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 434789
     http_req_receiving.............: avg=70.28µs min=24.33µs med=44.87µs max=101.71ms p(90)=91.63µs p(95)=179.95µs p(99.9)=1.73ms 
     http_req_sending...............: avg=34.37µs min=4.42µs  med=8.52µs  max=250.08ms p(90)=16.21µs p(95)=99.44µs  p(99.9)=1.79ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.49ms min=8ms     med=13.06ms max=279.53ms p(90)=16.55ms p(95)=17.83ms  p(99.9)=25.08ms
     http_reqs......................: 434789  3594.90159/s
     iteration_duration.............: avg=13.79ms min=8.18ms  med=13.35ms max=291.35ms p(90)=16.86ms p(95)=18.15ms  p(99.9)=25.53ms
     iterations.....................: 434689  3594.074775/s
     success_rate...................: 100.00% ✓ 434689      ✗ 0     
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

     checks.........................: 100.00% ✓ 632061      ✗ 0     
     data_received..................: 18 GB   151 MB/s
     data_sent......................: 253 MB  2.1 MB/s
     http_req_blocked...............: avg=3.15µs  min=811ns   med=2.3µs   max=3.94ms   p(90)=4.2µs    p(95)=5.06µs   p(99.9)=37.87µs
     http_req_connecting............: avg=455ns   min=0s      med=0s      max=3.9ms    p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=28.25ms min=17.4ms  med=27.75ms max=290.36ms p(90)=32.49ms  p(95)=34.38ms  p(99.9)=47.44ms
       { expected_response:true }...: avg=28.25ms min=17.4ms  med=27.75ms max=290.36ms p(90)=32.49ms  p(95)=34.38ms  p(99.9)=47.44ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 210787
     http_req_receiving.............: avg=82.21µs min=25.36µs med=56.71µs max=243.85ms p(90)=103.05µs p(95)=128.29µs p(99.9)=1.03ms 
     http_req_sending...............: avg=24.46µs min=4.56µs  med=10.31µs max=155.77ms p(90)=19.6µs   p(95)=24.99µs  p(99.9)=847.8µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=28.14ms min=17.3ms  med=27.66ms max=245.61ms p(90)=32.39ms  p(95)=34.28ms  p(99.9)=46.93ms
     http_reqs......................: 210787  1729.171365/s
     iteration_duration.............: avg=28.47ms min=19.08ms med=27.96ms max=316.9ms  p(90)=32.7ms   p(95)=34.6ms   p(99.9)=47.73ms
     iterations.....................: 210687  1728.351024/s
     success_rate...................: 100.00% ✓ 210687      ✗ 0     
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

     checks.........................: 100.00% ✓ 581976      ✗ 0     
     data_received..................: 17 GB   140 MB/s
     data_sent......................: 233 MB  1.9 MB/s
     http_req_blocked...............: avg=3.27µs  min=831ns   med=2.22µs  max=6.26ms   p(90)=4.52µs   p(95)=5.45µs   p(99.9)=33.46µs
     http_req_connecting............: avg=477ns   min=0s      med=0s      max=4.2ms    p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.67ms min=17.97ms med=30.3ms  max=301.35ms p(90)=35.41ms  p(95)=36.98ms  p(99.9)=44.73ms
       { expected_response:true }...: avg=30.67ms min=17.97ms med=30.3ms  max=301.35ms p(90)=35.41ms  p(95)=36.98ms  p(99.9)=44.73ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 194092
     http_req_receiving.............: avg=80.33µs min=26.67µs med=56.69µs max=182.59ms p(90)=118.11µs p(95)=157.41µs p(99.9)=1.19ms 
     http_req_sending...............: avg=29.51µs min=4.65µs  med=9.51µs  max=248.89ms p(90)=21.97µs  p(95)=34.39µs  p(99.9)=1.12ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.56ms min=17.84ms med=30.19ms max=301.21ms p(90)=35.3ms   p(95)=36.86ms  p(99.9)=44.35ms
     http_reqs......................: 194092  1592.228401/s
     iteration_duration.............: avg=30.91ms min=19.97ms med=30.53ms max=315.89ms p(90)=35.63ms  p(95)=37.2ms   p(99.9)=44.97ms
     iterations.....................: 193992  1591.408054/s
     success_rate...................: 100.00% ✓ 193992      ✗ 0     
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

     checks.........................: 100.00% ✓ 533805      ✗ 0     
     data_received..................: 16 GB   128 MB/s
     data_sent......................: 214 MB  1.8 MB/s
     http_req_blocked...............: avg=3.49µs   min=1µs     med=2.64µs  max=4.09ms   p(90)=4.27µs   p(95)=5.05µs  p(99.9)=34.8µs  
     http_req_connecting............: avg=532ns    min=0s      med=0s      max=4.05ms   p(90)=0s       p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=33.49ms  min=17.8ms  med=32.82ms max=302.42ms p(90)=40.35ms  p(95)=42.75ms p(99.9)=54.21ms 
       { expected_response:true }...: avg=33.49ms  min=17.8ms  med=32.82ms max=302.42ms p(90)=40.35ms  p(95)=42.75ms p(99.9)=54.21ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 178035
     http_req_receiving.............: avg=102.48µs min=25.44µs med=61.45µs max=241.48ms p(90)=101.28µs p(95)=121.4µs p(99.9)=831.64µs
     http_req_sending...............: avg=23.46µs  min=4.98µs  med=11.18µs max=69.01ms  p(90)=17.92µs  p(95)=22.57µs p(99.9)=818.12µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=33.37ms  min=17.64ms med=32.72ms max=173.77ms p(90)=40.25ms  p(95)=42.65ms p(99.9)=53.91ms 
     http_reqs......................: 178035  1460.039508/s
     iteration_duration.............: avg=33.71ms  min=19.57ms med=33.02ms max=314.34ms p(90)=40.55ms  p(95)=42.95ms p(99.9)=54.58ms 
     iterations.....................: 177935  1459.219422/s
     success_rate...................: 100.00% ✓ 177935      ✗ 0     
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

     checks.........................: 100.00% ✓ 221979     ✗ 0    
     data_received..................: 6.5 GB  53 MB/s
     data_sent......................: 89 MB   729 kB/s
     http_req_blocked...............: avg=4.67µs  min=1.24µs  med=3.27µs  max=3.56ms   p(90)=4.78µs   p(95)=5.45µs   p(99.9)=45.31µs 
     http_req_connecting............: avg=1.16µs  min=0s      med=0s      max=3.51ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=80.77ms min=20.23ms med=76.98ms max=346.29ms p(90)=97.17ms  p(95)=109.05ms p(99.9)=253.21ms
       { expected_response:true }...: avg=80.77ms min=20.23ms med=76.98ms max=346.29ms p(90)=97.17ms  p(95)=109.05ms p(99.9)=253.21ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 74093
     http_req_receiving.............: avg=79.96µs min=27.57µs med=72.06µs max=61.11ms  p(90)=106.42µs p(95)=119.13µs p(99.9)=585.55µs
     http_req_sending...............: avg=23.32µs min=5.28µs  med=14.89µs max=109.16ms p(90)=20.68µs  p(95)=22.79µs  p(99.9)=577µs   
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=80.66ms min=20.1ms  med=76.89ms max=345.72ms p(90)=97.07ms  p(95)=108.91ms p(99.9)=253.04ms
     http_reqs......................: 74093   606.56494/s
     iteration_duration.............: avg=81.09ms min=33.11ms med=77.24ms max=355.88ms p(90)=97.41ms  p(95)=109.38ms p(99.9)=254.19ms
     iterations.....................: 73993   605.746287/s
     success_rate...................: 100.00% ✓ 73993      ✗ 0    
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

     checks.........................: 100.00% ✓ 204726     ✗ 0    
     data_received..................: 6.0 GB  49 MB/s
     data_sent......................: 82 MB   672 kB/s
     http_req_blocked...............: avg=7.22µs  min=1µs     med=2.78µs  max=8.62ms   p(90)=4.32µs   p(95)=4.9µs    p(99.9)=52.3µs  
     http_req_connecting............: avg=4.09µs  min=0s      med=0s      max=8.58ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.58ms min=19.75ms med=86.75ms max=322.44ms p(90)=104.56ms p(95)=110.21ms p(99.9)=137.01ms
       { expected_response:true }...: avg=87.58ms min=19.75ms med=86.75ms max=322.44ms p(90)=104.56ms p(95)=110.21ms p(99.9)=137.01ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 68342
     http_req_receiving.............: avg=77.52µs min=25.84µs med=68.79µs max=73.09ms  p(90)=102.61µs p(95)=115.49µs p(99.9)=576.22µs
     http_req_sending...............: avg=21.15µs min=4.76µs  med=12.77µs max=65.32ms  p(90)=18.76µs  p(95)=20.88µs  p(99.9)=574.25µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.48ms min=19.63ms med=86.66ms max=321.81ms p(90)=104.47ms p(95)=110.1ms  p(99.9)=136.49ms
     http_reqs......................: 68342   559.437834/s
     iteration_duration.............: avg=87.93ms min=28.86ms med=87.02ms max=336.63ms p(90)=104.8ms  p(95)=110.44ms p(99.9)=138.11ms
     iterations.....................: 68242   558.619248/s
     success_rate...................: 100.00% ✓ 68242      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.951e41e1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 202830     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 81 MB   665 kB/s
     http_req_blocked...............: avg=4.31µs  min=1.04µs  med=2.63µs  max=3.76ms   p(90)=4.15µs   p(95)=4.7µs    p(99.9)=46.53µs 
     http_req_connecting............: avg=1.43µs  min=0s      med=0s      max=3.72ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=88.42ms min=19.74ms med=87.63ms max=298.14ms p(90)=107.33ms p(95)=113.27ms p(99.9)=143.08ms
       { expected_response:true }...: avg=88.42ms min=19.74ms med=87.63ms max=298.14ms p(90)=107.33ms p(95)=113.27ms p(99.9)=143.08ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 67710
     http_req_receiving.............: avg=74.86µs min=28.26µs med=66.41µs max=110.99ms p(90)=100.06µs p(95)=112.95µs p(99.9)=494.78µs
     http_req_sending...............: avg=18.25µs min=4.88µs  med=12.75µs max=78.56ms  p(90)=18.63µs  p(95)=20.73µs  p(99.9)=494.96µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=88.33ms min=19.64ms med=87.53ms max=297.67ms p(90)=107.24ms p(95)=113.19ms p(99.9)=142.73ms
     http_reqs......................: 67710   554.020081/s
     iteration_duration.............: avg=88.75ms min=39.49ms med=87.87ms max=328.57ms p(90)=107.57ms p(95)=113.5ms  p(99.9)=143.6ms 
     iterations.....................: 67610   553.201857/s
     success_rate...................: 100.00% ✓ 67610      ✗ 0    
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

     checks.........................: 100.00% ✓ 109539     ✗ 0    
     data_received..................: 3.2 GB  26 MB/s
     data_sent......................: 44 MB   361 kB/s
     http_req_blocked...............: avg=5.67µs   min=1.11µs  med=2.72µs   max=3.95ms   p(90)=3.97µs   p(95)=4.5µs    p(99.9)=1.51ms  
     http_req_connecting............: avg=2.76µs   min=0s      med=0s       max=3.91ms   p(90)=0s       p(95)=0s       p(99.9)=1.49ms  
     http_req_duration..............: avg=163.73ms min=17.23ms med=150.52ms max=725.53ms p(90)=194.47ms p(95)=210.26ms p(99.9)=682.64ms
       { expected_response:true }...: avg=163.73ms min=17.23ms med=150.52ms max=725.53ms p(90)=194.47ms p(95)=210.26ms p(99.9)=682.64ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 36613
     http_req_receiving.............: avg=89.11µs  min=31.29µs med=80.07µs  max=113.5ms  p(90)=109.52µs p(95)=120.17µs p(99.9)=564.98µs
     http_req_sending...............: avg=26.58µs  min=5.02µs  med=15.05µs  max=136.69ms p(90)=19.34µs  p(95)=20.99µs  p(99.9)=381.9µs 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=163.61ms min=17.13ms med=150.39ms max=725.42ms p(90)=194.35ms p(95)=210.11ms p(99.9)=682.56ms
     http_reqs......................: 36613   300.291822/s
     iteration_duration.............: avg=164.39ms min=28.87ms med=150.91ms max=725.74ms p(90)=194.76ms p(95)=210.64ms p(99.9)=682.84ms
     iterations.....................: 36513   299.471644/s
     success_rate...................: 100.00% ✓ 36513      ✗ 0    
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

     checks.........................: 100.00% ✓ 100203     ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   328 kB/s
     http_req_blocked...............: avg=5.01µs   min=1.11µs  med=3.11µs   max=2.98ms   p(90)=4.42µs   p(95)=4.96µs   p(99.9)=535.39µs
     http_req_connecting............: avg=1.71µs   min=0s      med=0s       max=2.95ms   p(90)=0s       p(95)=0s       p(99.9)=497.82µs
     http_req_duration..............: avg=179.01ms min=21.89ms med=179.37ms max=304.24ms p(90)=192.59ms p(95)=196.97ms p(99.9)=268.32ms
       { expected_response:true }...: avg=179.01ms min=21.89ms med=179.37ms max=304.24ms p(90)=192.59ms p(95)=196.97ms p(99.9)=268.32ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33501
     http_req_receiving.............: avg=88.02µs  min=30.95µs med=83.3µs   max=34.18ms  p(90)=111.72µs p(95)=121.94µs p(99.9)=482.31µs
     http_req_sending...............: avg=22.98µs  min=5.16µs  med=16.35µs  max=34.31ms  p(90)=20.6µs   p(95)=22.42µs  p(99.9)=455.23µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=178.9ms  min=21.71ms med=179.27ms max=303.77ms p(90)=192.48ms p(95)=196.87ms p(99.9)=268.22ms
     http_reqs......................: 33501   273.285246/s
     iteration_duration.............: avg=179.74ms min=52.86ms med=179.65ms max=312.33ms p(90)=192.85ms p(95)=197.25ms p(99.9)=268.87ms
     iterations.....................: 33401   272.469494/s
     success_rate...................: 100.00% ✓ 33401      ✗ 0    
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

