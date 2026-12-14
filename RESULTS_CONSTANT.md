## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-fed-aot-11 | 16.8.2 | 6,062 | 6,092 | 6,006 | 0.6% | 84 MB | 14.2 KB |  |
| nitro-router | 16.8.2 | 6,033 | 6,048 | 5,986 | 0.4% | 106 MB | 18.0 KB |  |
| fusion-net-11 | 16.8.2 | 6,030 | 6,053 | 6,013 | 0.2% | 341 MB | 57.9 KB |  |
| fusion-aot-11 | 16.8.2 | 6,017 | 6,047 | 5,927 | 0.9% | 83 MB | 14.1 KB |  |
| nitro-router-fed | 16.8.2 | 5,908 | 6,029 | 5,865 | 1.1% | 109 MB | 18.9 KB |  |
| fusion-fed-net-11 | 16.8.2 | 5,874 | 5,912 | 5,843 | 0.4% | 346 MB | 60.4 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,411 | 5,435 | 5,403 | 0.2% | 2,299 MB | 435.1 KB |  |
| hive-router-nightly | v0.3.27-nightly.4301bc25 | 5,333 | 5,356 | 5,297 | 0.4% | 82 MB | 15.7 KB |  |
| hive-router | v0.3.27 | 5,296 | 5,358 | 5,289 | 0.5% | 83 MB | 16.0 KB |  |
| grafbase | 0.53.5 | 2,013 | 2,029 | 2,001 | 0.5% | 103 MB | 52.6 KB |  |
| caliban | 3.2.1 | 1,839 | 1,842 | 1,837 | 0.1% | 5,553 MB | 3,091.9 KB |  |
| cosmo | 0.382.0 | 1,528 | 1,529 | 1,525 | 0.1% | 172 MB | 115.3 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 1,042 | 1,047 | 1,037 | 0.4% | 2,289 MB | 2,249.6 KB |  |
| apollo-router | v2.19.2 | 560 | 561 | 558 | 0.2% | 184 MB | 335.9 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.af8eb9af | 554 | 555 | 554 | 0.1% | 182 MB | 335.9 KB |  |
| hive-gateway | 3.1.0 | 365 | 368 | 364 | 0.5% | 3,300 MB | 9,258.7 KB |  |
| apollo-gateway | 2.14.5 | 275 | 276 | 274 | 0.3% | 2,072 MB | 7,716.1 KB |  |


### Details

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2183979     ✗ 0     
     data_received..................: 64 GB   531 MB/s
     data_sent......................: 875 MB  7.3 MB/s
     http_req_blocked...............: avg=2.38µs   min=761ns    med=1.86µs  max=7.21ms   p(90)=2.85µs  p(95)=3.42µs   p(99.9)=27.03µs
     http_req_connecting............: avg=128ns    min=0s       med=0s      max=3.76ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.03ms   min=638.86µs med=7.08ms  max=261.55ms p(90)=13.59ms p(95)=16.74ms  p(99.9)=29.39ms
       { expected_response:true }...: avg=8.03ms   min=638.86µs med=7.08ms  max=261.55ms p(90)=13.59ms p(95)=16.74ms  p(99.9)=29.39ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 728093
     http_req_receiving.............: avg=102.71µs min=23.74µs  med=46.64µs max=142.8ms  p(90)=83.17µs p(95)=179.47µs p(99.9)=7.81ms 
     http_req_sending...............: avg=45.56µs  min=4.26µs   med=7.96µs  max=168.44ms p(90)=12.71µs p(95)=91.85µs  p(99.9)=5.83ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.88ms   min=601.65µs med=6.97ms  max=261.06ms p(90)=13.31ms p(95)=16.4ms   p(99.9)=28.86ms
     http_reqs......................: 728093  6062.751382/s
     iteration_duration.............: avg=8.23ms   min=926.95µs med=7.27ms  max=270.29ms p(90)=13.8ms  p(95)=16.96ms  p(99.9)=29.74ms
     iterations.....................: 727993  6061.918693/s
     success_rate...................: 100.00% ✓ 727993      ✗ 0     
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

     checks.........................: 100.00% ✓ 2173218     ✗ 0     
     data_received..................: 63 GB   528 MB/s
     data_sent......................: 871 MB  7.3 MB/s
     http_req_blocked...............: avg=2.3µs   min=782ns    med=1.81µs  max=6.63ms   p(90)=2.76µs  p(95)=3.29µs   p(99.9)=27.29µs
     http_req_connecting............: avg=116ns   min=0s       med=0s      max=3.16ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.08ms  min=612.53µs med=7.14ms  max=261.59ms p(90)=13.55ms p(95)=16.81ms  p(99.9)=29.61ms
       { expected_response:true }...: avg=8.08ms  min=612.53µs med=7.14ms  max=261.59ms p(90)=13.55ms p(95)=16.81ms  p(99.9)=29.61ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 724506
     http_req_receiving.............: avg=98.29µs min=24.22µs  med=44.78µs max=169.78ms p(90)=80.41µs p(95)=175.13µs p(99.9)=7.45ms 
     http_req_sending...............: avg=42.59µs min=4.13µs   med=7.65µs  max=153.47ms p(90)=12.35µs p(95)=90.29µs  p(99.9)=5.34ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.94ms  min=571.09µs med=7.04ms  max=261.08ms p(90)=13.3ms  p(95)=16.51ms  p(99.9)=29.04ms
     http_reqs......................: 724506  6033.032741/s
     iteration_duration.............: avg=8.27ms  min=911.29µs med=7.32ms  max=281.56ms p(90)=13.76ms p(95)=17.03ms  p(99.9)=29.87ms
     iterations.....................: 724406  6032.200031/s
     success_rate...................: 100.00% ✓ 724406      ✗ 0     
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

     checks.........................: 100.00% ✓ 2172426     ✗ 0     
     data_received..................: 63 GB   528 MB/s
     data_sent......................: 871 MB  7.2 MB/s
     http_req_blocked...............: avg=2.78µs   min=872ns    med=2.21µs  max=15.34ms  p(90)=3.24µs  p(95)=3.82µs   p(99.9)=31.13µs
     http_req_connecting............: avg=133ns    min=0s       med=0s      max=3.51ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.07ms   min=581.77µs med=7.12ms  max=316.01ms p(90)=13.88ms p(95)=16.91ms  p(99.9)=29.74ms
       { expected_response:true }...: avg=8.07ms   min=581.77µs med=7.12ms  max=316.01ms p(90)=13.88ms p(95)=16.91ms  p(99.9)=29.74ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 724242
     http_req_receiving.............: avg=118.65µs min=25.18µs  med=47.17µs max=295.08ms p(90)=84.83µs p(95)=186.11µs p(99.9)=8.95ms 
     http_req_sending...............: avg=47.16µs  min=4.13µs   med=8.15µs  max=28.38ms  p(90)=12.93µs p(95)=92.96µs  p(99.9)=6.36ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.91ms   min=545.02µs med=7.01ms  max=184.2ms  p(90)=13.58ms p(95)=16.54ms  p(99.9)=28.88ms
     http_reqs......................: 724242  6030.974434/s
     iteration_duration.............: avg=8.27ms   min=836.34µs med=7.31ms  max=327.6ms  p(90)=14.09ms p(95)=17.14ms  p(99.9)=30.1ms 
     iterations.....................: 724142  6030.141705/s
     success_rate...................: 100.00% ✓ 724142      ✗ 0     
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

     checks.........................: 100.00% ✓ 2167635     ✗ 0     
     data_received..................: 63 GB   527 MB/s
     data_sent......................: 869 MB  7.2 MB/s
     http_req_blocked...............: avg=2.41µs   min=762ns    med=1.88µs  max=17.74ms  p(90)=2.86µs  p(95)=3.43µs   p(99.9)=27.08µs
     http_req_connecting............: avg=123ns    min=0s       med=0s      max=4.02ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.09ms   min=610.45µs med=7.15ms  max=256.44ms p(90)=13.7ms  p(95)=16.81ms  p(99.9)=29.49ms
       { expected_response:true }...: avg=8.09ms   min=610.45µs med=7.15ms  max=256.44ms p(90)=13.7ms  p(95)=16.81ms  p(99.9)=29.49ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 722645
     http_req_receiving.............: avg=103.92µs min=25.22µs  med=46.49µs max=211.2ms  p(90)=84.04µs p(95)=179.08µs p(99.9)=7.89ms 
     http_req_sending...............: avg=44.99µs  min=4.23µs   med=8.02µs  max=154.69ms p(90)=12.76µs p(95)=89.79µs  p(99.9)=5.85ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.94ms   min=569.85µs med=7.04ms  max=255.92ms p(90)=13.44ms p(95)=16.47ms  p(99.9)=28.76ms
     http_reqs......................: 722645  6017.750126/s
     iteration_duration.............: avg=8.29ms   min=938.28µs med=7.34ms  max=288.2ms  p(90)=13.91ms p(95)=17.03ms  p(99.9)=29.83ms
     iterations.....................: 722545  6016.917387/s
     success_rate...................: 100.00% ✓ 722545      ✗ 0     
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

     checks.........................: 100.00% ✓ 2128284     ✗ 0     
     data_received..................: 62 GB   517 MB/s
     data_sent......................: 853 MB  7.1 MB/s
     http_req_blocked...............: avg=2.81µs   min=862ns    med=2.25µs  max=9.7ms    p(90)=3.37µs  p(95)=4.01µs   p(99.9)=31.55µs
     http_req_connecting............: avg=118ns    min=0s       med=0s      max=3.36ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.24ms   min=620.6µs  med=7.28ms  max=264.35ms p(90)=14.03ms p(95)=17.14ms  p(99.9)=30.11ms
       { expected_response:true }...: avg=8.24ms   min=620.6µs  med=7.28ms  max=264.35ms p(90)=14.03ms p(95)=17.14ms  p(99.9)=30.11ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 709528
     http_req_receiving.............: avg=112.33µs min=25.61µs  med=48.11µs max=107.88ms p(90)=88.18µs p(95)=190.72µs p(99.9)=8.59ms 
     http_req_sending...............: avg=48.42µs  min=4.26µs   med=8.34µs  max=238.89ms p(90)=13.45µs p(95)=94.78µs  p(99.9)=6.07ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.08ms   min=577.57µs med=7.16ms  max=256.4ms  p(90)=13.74ms p(95)=16.79ms  p(99.9)=29.45ms
     http_reqs......................: 709528  5908.361476/s
     iteration_duration.............: avg=8.44ms   min=950.49µs med=7.47ms  max=267.26ms p(90)=14.24ms p(95)=17.37ms  p(99.9)=30.5ms 
     iterations.....................: 709428  5907.528759/s
     success_rate...................: 100.00% ✓ 709428      ✗ 0     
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

     checks.........................: 100.00% ✓ 2116170     ✗ 0     
     data_received..................: 62 GB   514 MB/s
     data_sent......................: 848 MB  7.1 MB/s
     http_req_blocked...............: avg=3.16µs   min=951ns    med=2.32µs max=17.32ms  p(90)=3.42µs  p(95)=4.05µs   p(99.9)=33.44µs
     http_req_connecting............: avg=332ns    min=0s       med=0s     max=15.97ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.29ms   min=642.96µs med=7.34ms max=268.89ms p(90)=14.31ms p(95)=17.25ms  p(99.9)=29.9ms 
       { expected_response:true }...: avg=8.29ms   min=642.96µs med=7.34ms max=268.89ms p(90)=14.31ms p(95)=17.25ms  p(99.9)=29.9ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 705490
     http_req_receiving.............: avg=117.23µs min=25.5µs   med=49.2µs max=65.89ms  p(90)=90.96µs p(95)=193.03µs p(99.9)=9.26ms 
     http_req_sending...............: avg=50.68µs  min=4.45µs   med=8.48µs max=102.74ms p(90)=13.5µs  p(95)=93.83µs  p(99.9)=7.17ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.12ms   min=573.58µs med=7.21ms max=268.25ms p(90)=14.01ms p(95)=16.87ms  p(99.9)=29.02ms
     http_reqs......................: 705490  5874.665975/s
     iteration_duration.............: avg=8.49ms   min=904.19µs med=7.53ms max=280.97ms p(90)=14.53ms p(95)=17.48ms  p(99.9)=30.23ms
     iterations.....................: 705390  5873.833268/s
     success_rate...................: 100.00% ✓ 705390      ✗ 0     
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

     checks.........................: 100.00% ✓ 1949463     ✗ 0     
     data_received..................: 57 GB   473 MB/s
     data_sent......................: 781 MB  6.5 MB/s
     http_req_blocked...............: avg=2.95µs   min=922ns    med=2.41µs  max=7.14ms   p(90)=3.69µs  p(95)=4.34µs   p(99.9)=34.68µs
     http_req_connecting............: avg=110ns    min=0s       med=0s      max=3.39ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.02ms   min=658.95µs med=7.94ms  max=322.7ms  p(90)=14.95ms p(95)=18.63ms  p(99.9)=32.09ms
       { expected_response:true }...: avg=9.02ms   min=658.95µs med=7.94ms  max=322.7ms  p(90)=14.95ms p(95)=18.63ms  p(99.9)=32.09ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 649921
     http_req_receiving.............: avg=118.91µs min=26.63µs  med=47.79µs max=299.51ms p(90)=90.37µs p(95)=208.52µs p(99.9)=7.32ms 
     http_req_sending...............: avg=44.23µs  min=4.47µs   med=8.64µs  max=53.37ms  p(90)=14.56µs p(95)=106.96µs p(99.9)=5.21ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.86ms   min=588.41µs med=7.8ms   max=84.85ms  p(90)=14.67ms p(95)=18.33ms  p(99.9)=31.37ms
     http_reqs......................: 649921  5411.639503/s
     iteration_duration.............: avg=9.22ms   min=991.4µs  med=8.13ms  max=341.38ms p(90)=15.17ms p(95)=18.86ms  p(99.9)=32.4ms 
     iterations.....................: 649821  5410.806842/s
     success_rate...................: 100.00% ✓ 649821      ✗ 0     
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

     checks.........................: 100.00% ✓ 1921209     ✗ 0     
     data_received..................: 56 GB   466 MB/s
     data_sent......................: 770 MB  6.4 MB/s
     http_req_blocked...............: avg=3.44µs  min=902ns    med=2.32µs  max=15.69ms  p(90)=3.58µs  p(95)=4.25µs   p(99.9)=35.84µs
     http_req_connecting............: avg=608ns   min=0s       med=0s      max=13.98ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.15ms  min=757.89µs med=8.23ms  max=267.51ms p(90)=14.19ms p(95)=17.95ms  p(99.9)=29.71ms
       { expected_response:true }...: avg=9.15ms  min=757.89µs med=8.23ms  max=267.51ms p(90)=14.19ms p(95)=17.95ms  p(99.9)=29.71ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 640503
     http_req_receiving.............: avg=97.2µs  min=24.39µs  med=48.24µs max=107.83ms p(90)=92.1µs  p(95)=198.93µs p(99.9)=6.31ms 
     http_req_sending...............: avg=47.08µs min=4.31µs   med=8.56µs  max=185.83ms p(90)=14.86µs p(95)=106.27µs p(99.9)=5.57ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.01ms  min=706.77µs med=8.13ms  max=225.4ms  p(90)=13.9ms  p(95)=17.64ms  p(99.9)=29.16ms
     http_reqs......................: 640503  5333.03029/s
     iteration_duration.............: avg=9.35ms  min=1.17ms   med=8.42ms  max=284.18ms p(90)=14.42ms p(95)=18.18ms  p(99.9)=30.02ms
     iterations.....................: 640403  5332.197658/s
     success_rate...................: 100.00% ✓ 640403      ✗ 0     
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

     checks.........................: 100.00% ✓ 1908006     ✗ 0     
     data_received..................: 56 GB   463 MB/s
     data_sent......................: 765 MB  6.4 MB/s
     http_req_blocked...............: avg=3.05µs   min=921ns    med=2.44µs  max=6.41ms   p(90)=3.79µs  p(95)=4.49µs   p(99.9)=34.3µs 
     http_req_connecting............: avg=131ns    min=0s       med=0s      max=3.32ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.22ms   min=773.63µs med=8.26ms  max=267.98ms p(90)=14.35ms p(95)=18.04ms  p(99.9)=30.03ms
       { expected_response:true }...: avg=9.22ms   min=773.63µs med=8.26ms  max=267.98ms p(90)=14.35ms p(95)=18.04ms  p(99.9)=30.03ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 636102
     http_req_receiving.............: avg=100.57µs min=23.57µs  med=47.76µs max=152.9ms  p(90)=93.26µs p(95)=202.39µs p(99.9)=7.17ms 
     http_req_sending...............: avg=44.18µs  min=4.48µs   med=8.72µs  max=156.87ms p(90)=14.99µs p(95)=107µs    p(99.9)=5.05ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.08ms   min=708.7µs  med=8.17ms  max=267.45ms p(90)=14.05ms p(95)=17.71ms  p(99.9)=29.37ms
     http_reqs......................: 636102  5296.156296/s
     iteration_duration.............: avg=9.42ms   min=1.18ms   med=8.45ms  max=284.29ms p(90)=14.57ms p(95)=18.27ms  p(99.9)=30.3ms 
     iterations.....................: 636002  5295.3237/s
     success_rate...................: 100.00% ✓ 636002      ✗ 0     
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

     checks.........................: 100.00% ✓ 726069      ✗ 0     
     data_received..................: 21 GB   176 MB/s
     data_sent......................: 291 MB  2.4 MB/s
     http_req_blocked...............: avg=3.24µs  min=922ns   med=2.4µs   max=3.92ms   p(90)=4.32µs   p(95)=5.31µs   p(99.9)=37.29µs
     http_req_connecting............: avg=383ns   min=0s      med=0s      max=3.88ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=24.55ms min=1.63ms  med=24.32ms max=312.76ms p(90)=29.34ms  p(95)=30.96ms  p(99.9)=40.36ms
       { expected_response:true }...: avg=24.55ms min=1.63ms  med=24.32ms max=312.76ms p(90)=29.34ms  p(95)=30.96ms  p(99.9)=40.36ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 242123
     http_req_receiving.............: avg=78.08µs min=26.76µs med=59.49µs max=10.26ms  p(90)=108.19µs p(95)=141.31µs p(99.9)=1.15ms 
     http_req_sending...............: avg=29.33µs min=4.76µs  med=10.8µs  max=121.57ms p(90)=20.54µs  p(95)=33.49µs  p(99.9)=1.11ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=24.45ms min=1.56ms  med=24.22ms max=312.42ms p(90)=29.22ms  p(95)=30.85ms  p(99.9)=40.07ms
     http_reqs......................: 242123  2013.993865/s
     iteration_duration.............: avg=24.78ms min=3.45ms  med=24.53ms max=322.2ms  p(90)=29.55ms  p(95)=31.17ms  p(99.9)=40.68ms
     iterations.....................: 242023  2013.162059/s
     success_rate...................: 100.00% ✓ 242023      ✗ 0     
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

     checks.........................: 100.00% ✓ 663267      ✗ 0     
     data_received..................: 19 GB   161 MB/s
     data_sent......................: 266 MB  2.2 MB/s
     http_req_blocked...............: avg=3.83µs  min=1.02µs  med=3.11µs  max=3.34ms   p(90)=4.87µs   p(95)=5.69µs   p(99.9)=40.04µs 
     http_req_connecting............: avg=396ns   min=0s      med=0s      max=3.3ms    p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=26.89ms min=1.66ms  med=26.17ms max=276.53ms p(90)=37.69ms  p(95)=41.39ms  p(99.9)=61.04ms 
       { expected_response:true }...: avg=26.89ms min=1.66ms  med=26.17ms max=276.53ms p(90)=37.69ms  p(95)=41.39ms  p(99.9)=61.04ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 221189
     http_req_receiving.............: avg=76.97µs min=26.62µs med=62.2µs  max=139.58ms p(90)=103.76µs p(95)=125.66µs p(99.9)=996.07µs
     http_req_sending...............: avg=27.94µs min=5.13µs  med=12.66µs max=157.26ms p(90)=19.91µs  p(95)=25.65µs  p(99.9)=940.67µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=26.79ms min=1.58ms  med=26.07ms max=275.88ms p(90)=37.59ms  p(95)=41.28ms  p(99.9)=60.78ms 
     http_reqs......................: 221189  1839.834414/s
     iteration_duration.............: avg=27.12ms min=3.17ms  med=26.39ms max=296.46ms p(90)=37.91ms  p(95)=41.6ms   p(99.9)=61.39ms 
     iterations.....................: 221089  1839.002621/s
     success_rate...................: 100.00% ✓ 221089      ✗ 0     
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

     checks.........................: 100.00% ✓ 551208      ✗ 0     
     data_received..................: 16 GB   134 MB/s
     data_sent......................: 221 MB  1.8 MB/s
     http_req_blocked...............: avg=3.02µs  min=942ns   med=2.11µs  max=4.46ms   p(90)=3.52µs  p(95)=4.22µs   p(99.9)=30.89µs 
     http_req_connecting............: avg=596ns   min=0s      med=0s      max=4.42ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.43ms min=1.82ms  med=31.51ms max=298.92ms p(90)=47.53ms p(95)=52.62ms  p(99.9)=76.43ms 
       { expected_response:true }...: avg=32.43ms min=1.82ms  med=31.51ms max=298.92ms p(90)=47.53ms p(95)=52.62ms  p(99.9)=76.43ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 183836
     http_req_receiving.............: avg=71.94µs min=26.34µs med=59.14µs max=186.63ms p(90)=94.63µs p(95)=109.93µs p(99.9)=671.19µs
     http_req_sending...............: avg=21.36µs min=4.57µs  med=9.89µs  max=173.74ms p(90)=15.98µs p(95)=19.82µs  p(99.9)=728.32µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.33ms min=1.77ms  med=31.43ms max=274.21ms p(90)=47.45ms p(95)=52.52ms  p(99.9)=76.11ms 
     http_reqs......................: 183836  1528.808482/s
     iteration_duration.............: avg=32.64ms min=3.61ms  med=31.71ms max=307.77ms p(90)=47.73ms p(95)=52.81ms  p(99.9)=76.79ms 
     iterations.....................: 183736  1527.976866/s
     success_rate...................: 100.00% ✓ 183736      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway-router-runtime (HotChocolate subgraphs) (3.1.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 375957      ✗ 0     
     data_received..................: 11 GB   91 MB/s
     data_sent......................: 151 MB  1.3 MB/s
     http_req_blocked...............: avg=3.33µs  min=972ns   med=2.35µs  max=3.49ms   p(90)=3.87µs  p(95)=4.47µs   p(99.9)=35.37µs 
     http_req_connecting............: avg=679ns   min=0s      med=0s      max=3.44ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=47.62ms min=2.14ms  med=41.48ms max=290.15ms p(90)=73.96ms p(95)=90.51ms  p(99.9)=138.21ms
       { expected_response:true }...: avg=47.62ms min=2.14ms  med=41.48ms max=290.15ms p(90)=73.96ms p(95)=90.51ms  p(99.9)=138.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 125419
     http_req_receiving.............: avg=69.88µs min=25.77µs med=59.18µs max=98.19ms  p(90)=93.1µs  p(95)=106.58µs p(99.9)=660.31µs
     http_req_sending...............: avg=21.37µs min=4.72µs  med=11.22µs max=171.65ms p(90)=17.83µs p(95)=20.14µs  p(99.9)=647.45µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.53ms min=2.09ms  med=41.4ms  max=289.65ms p(90)=73.86ms p(95)=90.42ms  p(99.9)=137.88ms
     http_reqs......................: 125419  1042.31429/s
     iteration_duration.............: avg=47.87ms min=13.48ms med=41.7ms  max=307.04ms p(90)=74.18ms p(95)=90.76ms  p(99.9)=138.68ms
     iterations.....................: 125319  1041.483225/s
     success_rate...................: 100.00% ✓ 125319      ✗ 0     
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

     checks.........................: 100.00% ✓ 202395     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 81 MB   673 kB/s
     http_req_blocked...............: avg=4.89µs   min=1.22µs  med=3.2µs   max=3.61ms   p(90)=4.64µs   p(95)=5.22µs   p(99.9)=51.99µs 
     http_req_connecting............: avg=1.46µs   min=0s      med=0s      max=3.56ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=88.58ms  min=4.09ms  med=88.04ms max=313.44ms p(90)=108.95ms p(95)=115.47ms p(99.9)=146.21ms
       { expected_response:true }...: avg=88.58ms  min=4.09ms  med=88.04ms max=313.44ms p(90)=108.95ms p(95)=115.47ms p(99.9)=146.21ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 67565
     http_req_receiving.............: avg=134.45µs min=28.93µs med=71.87µs max=182ms    p(90)=104.1µs  p(95)=117.17µs p(99.9)=728µs   
     http_req_sending...............: avg=21.15µs  min=5.47µs  med=14.75µs max=83.62ms  p(90)=20.19µs  p(95)=22.22µs  p(99.9)=526.67µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=88.42ms  min=3.95ms  med=87.94ms max=176.06ms p(90)=108.84ms p(95)=115.36ms p(99.9)=141.42ms
     http_reqs......................: 67565   560.528206/s
     iteration_duration.............: avg=88.95ms  min=9.45ms  med=88.29ms max=333.9ms  p(90)=109.2ms  p(95)=115.73ms p(99.9)=146.84ms
     iterations.....................: 67465   559.698592/s
     success_rate...................: 100.00% ✓ 67465      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.af8eb9af)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 200421     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 80 MB   667 kB/s
     http_req_blocked...............: avg=6.74µs  min=992ns   med=2.73µs  max=10.66ms  p(90)=4.08µs   p(95)=4.6µs    p(99.9)=42.25µs 
     http_req_connecting............: avg=3.7µs   min=0s      med=0s      max=10.62ms  p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=89.45ms min=4.27ms  med=88.82ms max=290.37ms p(90)=111.37ms p(95)=118.36ms p(99.9)=148.78ms
       { expected_response:true }...: avg=89.45ms min=4.27ms  med=88.82ms max=290.37ms p(90)=111.37ms p(95)=118.36ms p(99.9)=148.78ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 66907
     http_req_receiving.............: avg=75.2µs  min=28.13µs med=70.18µs max=8.13ms   p(90)=100.93µs p(95)=113.76µs p(99.9)=480.24µs
     http_req_sending...............: avg=23.3µs  min=4.8µs   med=13.3µs  max=138.86ms p(90)=18.6µs   p(95)=20.38µs  p(99.9)=608.49µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=89.35ms min=4.18ms  med=88.73ms max=289.83ms p(90)=111.27ms p(95)=118.26ms p(99.9)=148.5ms 
     http_reqs......................: 66907   554.993994/s
     iteration_duration.............: avg=89.82ms min=13.22ms med=89.07ms max=315.53ms p(90)=111.62ms p(95)=118.61ms p(99.9)=150.62ms
     iterations.....................: 66807   554.164494/s
     success_rate...................: 100.00% ✓ 66807      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway (HotChocolate subgraphs) (3.1.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 132138     ✗ 0    
     data_received..................: 3.9 GB  32 MB/s
     data_sent......................: 53 MB   439 kB/s
     http_req_blocked...............: avg=5.82µs   min=1.36µs  med=3.49µs   max=4.16ms   p(90)=4.98µs   p(95)=5.64µs   p(99.9)=640.02µs
     http_req_connecting............: avg=2.06µs   min=0s      med=0s       max=4.11ms   p(90)=0s       p(95)=0s       p(99.9)=498.61µs
     http_req_duration..............: avg=135.73ms min=5.29ms  med=135.51ms max=346.22ms p(90)=163.9ms  p(95)=178.92ms p(99.9)=327.21ms
       { expected_response:true }...: avg=135.73ms min=5.29ms  med=135.51ms max=346.22ms p(90)=163.9ms  p(95)=178.92ms p(99.9)=327.21ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 44146
     http_req_receiving.............: avg=88.4µs   min=32.88µs med=81.51µs  max=31.48ms  p(90)=114.73µs p(95)=129.41µs p(99.9)=604.26µs
     http_req_sending...............: avg=23.23µs  min=6.27µs  med=16.55µs  max=78.71ms  p(90)=21.95µs  p(95)=23.72µs  p(99.9)=471.73µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=135.62ms min=5.18ms  med=135.4ms  max=346.12ms p(90)=163.77ms p(95)=178.8ms  p(99.9)=327.07ms
     http_reqs......................: 44146   365.338255/s
     iteration_duration.............: avg=136.29ms min=20.09ms med=135.81ms max=346.43ms p(90)=164.22ms p(95)=179.26ms p(99.9)=327.5ms 
     iterations.....................: 44046   364.510686/s
     success_rate...................: 100.00% ✓ 44046      ✗ 0    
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

     checks.........................: 100.00% ✓ 99594      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   331 kB/s
     http_req_blocked...............: avg=7µs      min=1.33µs  med=3.36µs   max=4.42ms   p(90)=4.69µs   p(95)=5.27µs   p(99.9)=1.68ms  
     http_req_connecting............: avg=3.34µs   min=0s      med=0s       max=4.38ms   p(90)=0s       p(95)=0s       p(99.9)=1.52ms  
     http_req_duration..............: avg=180.03ms min=7.41ms  med=179.99ms max=367.9ms  p(90)=190.92ms p(95)=195.41ms p(99.9)=265.91ms
       { expected_response:true }...: avg=180.03ms min=7.41ms  med=179.99ms max=367.9ms  p(90)=190.92ms p(95)=195.41ms p(99.9)=265.91ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33298
     http_req_receiving.............: avg=89.55µs  min=35.58µs med=83.78µs  max=50.41ms  p(90)=113.73µs p(95)=124.8µs  p(99.9)=564.72µs
     http_req_sending...............: avg=32.49µs  min=6.12µs  med=16.4µs   max=171.88ms p(90)=20.69µs  p(95)=22.41µs  p(99.9)=2.54ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=179.9ms  min=7.29ms  med=179.87ms max=359.76ms p(90)=190.81ms p(95)=195.29ms p(99.9)=265.36ms
     http_reqs......................: 33298   275.252911/s
     iteration_duration.............: avg=180.84ms min=38.76ms med=180.39ms max=390.66ms p(90)=191.21ms p(95)=195.71ms p(99.9)=267.39ms
     iterations.....................: 33198   274.426276/s
     success_rate...................: 100.00% ✓ 33198      ✗ 0    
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

