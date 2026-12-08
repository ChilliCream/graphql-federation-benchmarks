## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-aot-11 | 16.8.0 | 3,951 | 3,966 | 3,942 | 0.2% | 89 MB | 23.2 KB |  |
| nitro-router | 16.8.0-rc.1 | 3,951 | 3,966 | 3,911 | 0.6% | 120 MB | 31.0 KB |  |
| fusion-net-11 | 16.8.0 | 3,947 | 3,950 | 3,934 | 0.2% | 339 MB | 88.0 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,911 | 3,918 | 3,905 | 0.1% | 2,318 MB | 606.8 KB |  |
| fusion-fed-aot-11 | 16.8.0 | 3,911 | 3,913 | 3,881 | 0.3% | 84 MB | 22.1 KB |  |
| fusion-fed-net-11 | 16.8.0 | 3,900 | 3,921 | 3,880 | 0.4% | 352 MB | 92.5 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 3,862 | 3,920 | 3,852 | 0.7% | 120 MB | 31.9 KB |  |
| hive-router-nightly | v0.3.26-nightly.839faefe | 3,679 | 3,684 | 3,675 | 0.1% | 84 MB | 23.4 KB |  |
| hive-router | v0.3.21 | 3,671 | 3,679 | 3,665 | 0.1% | 85 MB | 23.7 KB |  |
| grafbase | 0.53.5 | 1,594 | 1,601 | 1,585 | 0.4% | 100 MB | 64.5 KB |  |
| caliban | 3.2.1 | 1,568 | 1,568 | 1,567 | 0.0% | 4,795 MB | 3,131.7 KB |  |
| cosmo | 0.378.1 | 1,404 | 1,406 | 1,402 | 0.1% | 152 MB | 110.8 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 600 | 600 | 598 | 0.1% | 2,586 MB | 4,414.2 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.4033990b | 569 | 570 | 569 | 0.1% | 194 MB | 348.6 KB |  |
| apollo-router | v2.19.1 | 561 | 561 | 560 | 0.1% | 180 MB | 329.3 KB |  |
| hive-gateway | 2.15.10 | 298 | 298 | 297 | 0.2% | 3,276 MB | 11,256.1 KB |  |
| apollo-gateway | 2.14.4 | 273 | 275 | 271 | 0.5% | 2,171 MB | 8,141.5 KB |  |


### Details

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1433112     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 574 MB  4.7 MB/s
     http_req_blocked...............: avg=2.61µs  min=781ns   med=1.83µs  max=7.81ms   p(90)=2.93µs  p(95)=3.57µs   p(99.9)=22.28µs
     http_req_connecting............: avg=446ns   min=0s      med=0s      max=7.78ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.36ms min=7.78ms  med=11.86ms max=272.63ms p(90)=15.2ms  p(95)=16.51ms  p(99.9)=23.71ms
       { expected_response:true }...: avg=12.36ms min=7.78ms  med=11.86ms max=272.63ms p(90)=15.2ms  p(95)=16.51ms  p(99.9)=23.71ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 477804
     http_req_receiving.............: avg=69.56µs min=23.42µs med=44.31µs max=104.8ms  p(90)=89.88µs p(95)=174.08µs p(99.9)=1.84ms 
     http_req_sending...............: avg=31.94µs min=4.25µs  med=7.87µs  max=144.71ms p(90)=15.86µs p(95)=92.43µs  p(99.9)=1.93ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.26ms min=7.72ms  med=11.77ms max=269.87ms p(90)=15.07ms p(95)=16.37ms  p(99.9)=23.52ms
     http_reqs......................: 477804  3951.177264/s
     iteration_duration.............: avg=12.55ms min=7.9ms   med=12.05ms max=294.54ms p(90)=15.39ms p(95)=16.7ms   p(99.9)=23.92ms
     iterations.....................: 477704  3950.350319/s
     success_rate...................: 100.00% ✓ 477704      ✗ 0     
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

     checks.........................: 100.00% ✓ 1433118     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 574 MB  4.7 MB/s
     http_req_blocked...............: avg=2.65µs  min=782ns   med=2.11µs  max=4.14ms   p(90)=3.44µs  p(95)=4.16µs   p(99.9)=27.66µs
     http_req_connecting............: avg=192ns   min=0s      med=0s      max=4.1ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.35ms min=7.86ms  med=11.85ms max=277.58ms p(90)=15.18ms p(95)=16.58ms  p(99.9)=24.36ms
       { expected_response:true }...: avg=12.35ms min=7.86ms  med=11.85ms max=277.58ms p(90)=15.18ms p(95)=16.58ms  p(99.9)=24.36ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 477806
     http_req_receiving.............: avg=70.33µs min=23.42µs med=42.96µs max=30.75ms  p(90)=91.02µs p(95)=184.43µs p(99.9)=2.06ms 
     http_req_sending...............: avg=33.38µs min=4.25µs  med=8.16µs  max=131.67ms p(90)=16.53µs p(95)=99.07µs  p(99.9)=2.08ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.25ms min=7.8ms   med=11.75ms max=277.2ms  p(90)=15.04ms p(95)=16.43ms  p(99.9)=24.12ms
     http_reqs......................: 477806  3951.239309/s
     iteration_duration.............: avg=12.55ms min=8.01ms  med=12.04ms max=293.11ms p(90)=15.38ms p(95)=16.78ms  p(99.9)=24.57ms
     iterations.....................: 477706  3950.412355/s
     success_rate...................: 100.00% ✓ 477706      ✗ 0     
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

     checks.........................: 100.00% ✓ 1431930     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 574 MB  4.7 MB/s
     http_req_blocked...............: avg=2.85µs  min=851ns   med=2.26µs  max=4.49ms   p(90)=3.6µs   p(95)=4.34µs   p(99.9)=33.08µs
     http_req_connecting............: avg=214ns   min=0s      med=0s      max=4.43ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.36ms min=7.94ms  med=11.84ms max=273.61ms p(90)=15.28ms p(95)=16.68ms  p(99.9)=24.32ms
       { expected_response:true }...: avg=12.36ms min=7.94ms  med=11.84ms max=273.61ms p(90)=15.28ms p(95)=16.68ms  p(99.9)=24.32ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 477410
     http_req_receiving.............: avg=72.78µs min=23.23µs med=43.64µs max=116.43ms p(90)=93.52µs p(95)=190.11µs p(99.9)=2.21ms 
     http_req_sending...............: avg=34.5µs  min=4.3µs   med=8.49µs  max=184.63ms p(90)=17.23µs p(95)=101µs    p(99.9)=2.12ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.26ms min=7.89ms  med=11.74ms max=267.85ms p(90)=15.14ms p(95)=16.52ms  p(99.9)=24.05ms
     http_reqs......................: 477410  3947.917245/s
     iteration_duration.............: avg=12.56ms min=8.06ms  med=12.03ms max=292.09ms p(90)=15.48ms p(95)=16.89ms  p(99.9)=24.53ms
     iterations.....................: 477310  3947.090301/s
     success_rate...................: 100.00% ✓ 477310      ✗ 0     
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

     checks.........................: 100.00% ✓ 1419102     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 569 MB  4.7 MB/s
     http_req_blocked...............: avg=2.8µs   min=922ns   med=2.36µs  max=3.71ms   p(90)=3.7µs   p(95)=4.44µs   p(99.9)=31.27µs
     http_req_connecting............: avg=87ns    min=0s      med=0s      max=2.2ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.47ms min=7.98ms  med=11.93ms max=286.04ms p(90)=15.34ms p(95)=16.86ms  p(99.9)=24.67ms
       { expected_response:true }...: avg=12.47ms min=7.98ms  med=11.93ms max=286.04ms p(90)=15.34ms p(95)=16.86ms  p(99.9)=24.67ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473134
     http_req_receiving.............: avg=75.23µs min=23.93µs med=46.02µs max=147.26ms p(90)=94.65µs p(95)=197.9µs  p(99.9)=2.07ms 
     http_req_sending...............: avg=35.33µs min=4.51µs  med=8.78µs  max=161.95ms p(90)=16.91µs p(95)=105.73µs p(99.9)=2.07ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.36ms min=7.93ms  med=11.84ms max=284.04ms p(90)=15.18ms p(95)=16.68ms  p(99.9)=24.5ms 
     http_reqs......................: 473134  3911.831487/s
     iteration_duration.............: avg=12.67ms min=8.14ms  med=12.12ms max=295.39ms p(90)=15.54ms p(95)=17.07ms  p(99.9)=24.91ms
     iterations.....................: 473034  3911.004695/s
     success_rate...................: 100.00% ✓ 473034      ✗ 0     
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

     checks.........................: 100.00% ✓ 1418946     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 569 MB  4.7 MB/s
     http_req_blocked...............: avg=2.42µs  min=771ns   med=1.87µs  max=3.63ms   p(90)=3µs     p(95)=3.71µs   p(99.9)=25.2µs 
     http_req_connecting............: avg=204ns   min=0s      med=0s      max=3.56ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.48ms min=7.92ms  med=12ms    max=288.76ms p(90)=15.32ms p(95)=16.64ms  p(99.9)=24.12ms
       { expected_response:true }...: avg=12.48ms min=7.92ms  med=12ms    max=288.76ms p(90)=15.32ms p(95)=16.64ms  p(99.9)=24.12ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473082
     http_req_receiving.............: avg=69.71µs min=23.72µs med=42.8µs  max=246.35ms p(90)=91.18µs p(95)=178.52µs p(99.9)=2.04ms 
     http_req_sending...............: avg=32.52µs min=4.14µs  med=7.95µs  max=97.29ms  p(90)=16.92µs p(95)=95.34µs  p(99.9)=1.95ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.38ms min=7.86ms  med=11.9ms  max=288.33ms p(90)=15.19ms p(95)=16.49ms  p(99.9)=23.87ms
     http_reqs......................: 473082  3911.958734/s
     iteration_duration.............: avg=12.67ms min=8.06ms  med=12.19ms max=297.06ms p(90)=15.51ms p(95)=16.84ms  p(99.9)=24.32ms
     iterations.....................: 472982  3911.131824/s
     success_rate...................: 100.00% ✓ 472982      ✗ 0     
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

     checks.........................: 100.00% ✓ 1414863     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 567 MB  4.7 MB/s
     http_req_blocked...............: avg=2.29µs  min=782ns   med=1.8µs   max=3.27ms   p(90)=3.01µs  p(95)=3.76µs   p(99.9)=24.45µs
     http_req_connecting............: avg=137ns   min=0s      med=0s      max=3.22ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.52ms min=7.96ms  med=12.05ms max=262.86ms p(90)=15.38ms p(95)=16.67ms  p(99.9)=23.87ms
       { expected_response:true }...: avg=12.52ms min=7.96ms  med=12.05ms max=262.86ms p(90)=15.38ms p(95)=16.67ms  p(99.9)=23.87ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 471721
     http_req_receiving.............: avg=70.35µs min=23.54µs med=42.96µs max=179.9ms  p(90)=90.9µs  p(95)=175.24µs p(99.9)=2.07ms 
     http_req_sending...............: avg=31.68µs min=4.11µs  med=7.56µs  max=219.66ms p(90)=15.73µs p(95)=93.64µs  p(99.9)=1.89ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.41ms min=7.92ms  med=11.95ms max=262.48ms p(90)=15.25ms p(95)=16.52ms  p(99.9)=23.6ms 
     http_reqs......................: 471721  3900.947352/s
     iteration_duration.............: avg=12.71ms min=8.12ms  med=12.24ms max=280.44ms p(90)=15.57ms p(95)=16.86ms  p(99.9)=24.1ms 
     iterations.....................: 471621  3900.120392/s
     success_rate...................: 100.00% ✓ 471621      ✗ 0     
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

     checks.........................: 100.00% ✓ 1400883     ✗ 0     
     data_received..................: 41 GB   338 MB/s
     data_sent......................: 561 MB  4.6 MB/s
     http_req_blocked...............: avg=2.85µs  min=861ns   med=2.28µs  max=3.97ms   p(90)=3.74µs  p(95)=4.59µs   p(99.9)=28.23µs
     http_req_connecting............: avg=192ns   min=0s      med=0s      max=3.93ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.64ms min=7.92ms  med=12.1ms  max=280.27ms p(90)=15.67ms p(95)=17.15ms  p(99.9)=25.13ms
       { expected_response:true }...: avg=12.64ms min=7.92ms  med=12.1ms  max=280.27ms p(90)=15.67ms p(95)=17.15ms  p(99.9)=25.13ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 467061
     http_req_receiving.............: avg=75.15µs min=24.25µs med=45.07µs max=105.97ms p(90)=98.01µs p(95)=193.98µs p(99.9)=2.35ms 
     http_req_sending...............: avg=35.26µs min=4.31µs  med=8.73µs  max=136.54ms p(90)=18.52µs p(95)=103.55µs p(99.9)=2.22ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.52ms min=7.85ms  med=12ms    max=279.73ms p(90)=15.52ms p(95)=16.97ms  p(99.9)=24.83ms
     http_reqs......................: 467061  3862.279177/s
     iteration_duration.............: avg=12.83ms min=8.11ms  med=12.3ms  max=288.95ms p(90)=15.87ms p(95)=17.35ms  p(99.9)=25.35ms
     iterations.....................: 466961  3861.452245/s
     success_rate...................: 100.00% ✓ 466961      ✗ 0     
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

     checks.........................: 100.00% ✓ 1334721     ✗ 0     
     data_received..................: 39 GB   322 MB/s
     data_sent......................: 535 MB  4.4 MB/s
     http_req_blocked...............: avg=2.29µs  min=782ns  med=1.83µs  max=5.34ms   p(90)=3.06µs  p(95)=3.8µs    p(99.9)=27.36µs
     http_req_connecting............: avg=97ns    min=0s     med=0s      max=2.11ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.29ms min=7.96ms med=12.88ms max=274.68ms p(90)=16.16ms p(95)=17.38ms  p(99.9)=24.36ms
       { expected_response:true }...: avg=13.29ms min=7.96ms med=12.88ms max=274.68ms p(90)=16.16ms p(95)=17.38ms  p(99.9)=24.36ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 445007
     http_req_receiving.............: avg=66.16µs min=23.6µs med=42.4µs  max=121.82ms p(90)=88.41µs p(95)=168.15µs p(99.9)=1.58ms 
     http_req_sending...............: avg=30.97µs min=4.29µs med=7.91µs  max=216.74ms p(90)=15.7µs  p(95)=93.84µs  p(99.9)=1.78ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.19ms min=7.91ms med=12.78ms max=274.06ms p(90)=16.05ms p(95)=17.25ms  p(99.9)=24.17ms
     http_reqs......................: 445007  3679.449683/s
     iteration_duration.............: avg=13.47ms min=8.1ms  med=13.06ms max=288.16ms p(90)=16.34ms p(95)=17.56ms  p(99.9)=24.56ms
     iterations.....................: 444907  3678.622854/s
     success_rate...................: 100.00% ✓ 444907      ✗ 0     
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

     checks.........................: 100.00% ✓ 1332114     ✗ 0     
     data_received..................: 39 GB   321 MB/s
     data_sent......................: 534 MB  4.4 MB/s
     http_req_blocked...............: avg=2.34µs  min=762ns   med=1.82µs  max=3.37ms   p(90)=2.94µs  p(95)=3.57µs   p(99.9)=22.49µs
     http_req_connecting............: avg=196ns   min=0s      med=0s      max=3.33ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.31ms min=8.08ms  med=12.91ms max=248.82ms p(90)=16.2ms  p(95)=17.38ms  p(99.9)=24.49ms
       { expected_response:true }...: avg=13.31ms min=8.08ms  med=12.91ms max=248.82ms p(90)=16.2ms  p(95)=17.38ms  p(99.9)=24.49ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 444138
     http_req_receiving.............: avg=66.36µs min=24.05µs med=43.37µs max=138.19ms p(90)=85.95µs p(95)=164.41µs p(99.9)=1.64ms 
     http_req_sending...............: avg=30.95µs min=4.17µs  med=7.81µs  max=210.26ms p(90)=14.54µs p(95)=91.72µs  p(99.9)=1.71ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.22ms min=8.04ms  med=12.82ms max=248.28ms p(90)=16.09ms p(95)=17.26ms  p(99.9)=24.26ms
     http_reqs......................: 444138  3671.98587/s
     iteration_duration.............: avg=13.5ms  min=8.26ms  med=13.09ms max=285.76ms p(90)=16.38ms p(95)=17.56ms  p(99.9)=24.74ms
     iterations.....................: 444038  3671.159104/s
     success_rate...................: 100.00% ✓ 444038      ✗ 0     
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

     checks.........................: 100.00% ✓ 582852      ✗ 0     
     data_received..................: 17 GB   140 MB/s
     data_sent......................: 234 MB  1.9 MB/s
     http_req_blocked...............: avg=3.12µs  min=811ns   med=2.18µs  max=3.47ms   p(90)=4.31µs   p(95)=5.21µs   p(99.9)=36.61µs
     http_req_connecting............: avg=440ns   min=0s      med=0s      max=3.43ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.63ms min=17.36ms med=30.29ms max=298.72ms p(90)=35.41ms  p(95)=36.89ms  p(99.9)=44.83ms
       { expected_response:true }...: avg=30.63ms min=17.36ms med=30.29ms max=298.72ms p(90)=35.41ms  p(95)=36.89ms  p(99.9)=44.83ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 194384
     http_req_receiving.............: avg=78.88µs min=25.76µs med=54.96µs max=248.17ms p(90)=115.32µs p(95)=151.92µs p(99.9)=1.24ms 
     http_req_sending...............: avg=28.45µs min=4.33µs  med=9.22µs  max=123.66ms p(90)=20.86µs  p(95)=30.07µs  p(99.9)=1.21ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.52ms min=17.23ms med=30.19ms max=294.24ms p(90)=35.3ms   p(95)=36.79ms  p(99.9)=44.58ms
     http_reqs......................: 194384  1594.517849/s
     iteration_duration.............: avg=30.87ms min=19.33ms med=30.52ms max=309.45ms p(90)=35.63ms  p(95)=37.1ms   p(99.9)=45.15ms
     iterations.....................: 194284  1593.697556/s
     success_rate...................: 100.00% ✓ 194284      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 573525      ✗ 0     
     data_received..................: 17 GB   137 MB/s
     data_sent......................: 230 MB  1.9 MB/s
     http_req_blocked...............: avg=3.37µs  min=1.03µs  med=2.53µs  max=4.28ms   p(90)=3.99µs  p(95)=4.66µs  p(99.9)=33.74µs 
     http_req_connecting............: avg=552ns   min=0s      med=0s      max=4.23ms   p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=31.17ms min=17.73ms med=30.68ms max=299.06ms p(90)=36.27ms p(95)=38.29ms p(99.9)=52.59ms 
       { expected_response:true }...: avg=31.17ms min=17.73ms med=30.68ms max=299.06ms p(90)=36.27ms p(95)=38.29ms p(99.9)=52.59ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 191275
     http_req_receiving.............: avg=69.18µs min=27.15µs med=57.1µs  max=49.02ms  p(90)=91.41µs p(95)=108.2µs p(99.9)=852.64µs
     http_req_sending...............: avg=22.43µs min=4.89µs  med=10.99µs max=141.1ms  p(90)=16.29µs p(95)=19.89µs p(99.9)=759.55µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=31.08ms min=17.63ms med=30.59ms max=291.56ms p(90)=36.18ms p(95)=38.2ms  p(99.9)=52.29ms 
     http_reqs......................: 191275  1568.664362/s
     iteration_duration.............: avg=31.37ms min=18.88ms med=30.88ms max=306.5ms  p(90)=36.47ms p(95)=38.49ms p(99.9)=52.97ms 
     iterations.....................: 191175  1567.844253/s
     success_rate...................: 100.00% ✓ 191175      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 513489      ✗ 0     
     data_received..................: 15 GB   123 MB/s
     data_sent......................: 206 MB  1.7 MB/s
     http_req_blocked...............: avg=2.58µs  min=891ns   med=2.03µs  max=2.37ms   p(90)=3.39µs  p(95)=4.04µs   p(99.9)=28.89µs 
     http_req_connecting............: avg=263ns   min=0s      med=0s      max=2.32ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=34.84ms min=17.66ms med=34.32ms max=291.09ms p(90)=41.69ms p(95)=44.07ms  p(99.9)=55.97ms 
       { expected_response:true }...: avg=34.84ms min=17.66ms med=34.32ms max=291.09ms p(90)=41.69ms p(95)=44.07ms  p(99.9)=55.97ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 171263
     http_req_receiving.............: avg=66.72µs min=23.87µs med=55.51µs max=73.43ms  p(90)=91.98µs p(95)=109.01µs p(99.9)=696.69µs
     http_req_sending...............: avg=22.06µs min=4.51µs  med=9.38µs  max=217.46ms p(90)=15.12µs p(95)=18.54µs  p(99.9)=704.33µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=34.75ms min=17.59ms med=34.24ms max=290.98ms p(90)=41.6ms  p(95)=43.98ms  p(99.9)=55.76ms 
     http_reqs......................: 171263  1404.555186/s
     iteration_duration.............: avg=35.04ms min=19.48ms med=34.51ms max=299.48ms p(90)=41.87ms p(95)=44.25ms  p(99.9)=56.31ms 
     iterations.....................: 171163  1403.73507/s
     success_rate...................: 100.00% ✓ 171163      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 219600     ✗ 0    
     data_received..................: 6.4 GB  53 MB/s
     data_sent......................: 88 MB   721 kB/s
     http_req_blocked...............: avg=3.84µs  min=1µs     med=2.36µs  max=3.5ms    p(90)=3.72µs   p(95)=4.28µs   p(99.9)=40.8µs  
     http_req_connecting............: avg=1.21µs  min=0s      med=0s      max=3.45ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=81.67ms min=19.5ms  med=78.62ms max=368.29ms p(90)=104.81ms p(95)=114.01ms p(99.9)=211.72ms
       { expected_response:true }...: avg=81.67ms min=19.5ms  med=78.62ms max=368.29ms p(90)=104.81ms p(95)=114.01ms p(99.9)=211.72ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 73300
     http_req_receiving.............: avg=73.92µs min=29.9µs  med=65.9µs  max=16.23ms  p(90)=98.63µs  p(95)=110.84µs p(99.9)=574.18µs
     http_req_sending...............: avg=18.63µs min=4.85µs  med=11.77µs max=83.4ms   p(90)=17.5µs   p(95)=19.44µs  p(99.9)=556.78µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=81.58ms min=19.37ms med=78.53ms max=367.69ms p(90)=104.71ms p(95)=113.9ms  p(99.9)=211.62ms
     http_reqs......................: 73300   600.074183/s
     iteration_duration.............: avg=81.97ms min=29.82ms med=78.86ms max=375.44ms p(90)=105.03ms p(95)=114.25ms p(99.9)=212.86ms
     iterations.....................: 73200   599.255528/s
     success_rate...................: 100.00% ✓ 73200      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.4033990b)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 208476     ✗ 0    
     data_received..................: 6.1 GB  50 MB/s
     data_sent......................: 84 MB   684 kB/s
     http_req_blocked...............: avg=4.64µs  min=1.18µs  med=3.03µs  max=4.17ms   p(90)=4.59µs   p(95)=5.21µs   p(99.9)=51.11µs 
     http_req_connecting............: avg=1.35µs  min=0s      med=0s      max=4.13ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=86.01ms min=19.68ms med=85.12ms max=344.68ms p(90)=104.46ms p(95)=110.35ms p(99.9)=135.77ms
       { expected_response:true }...: avg=86.01ms min=19.68ms med=85.12ms max=344.68ms p(90)=104.46ms p(95)=110.35ms p(99.9)=135.77ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 69592
     http_req_receiving.............: avg=79.4µs  min=28.39µs med=70.56µs max=87.16ms  p(90)=103.27µs p(95)=115.19µs p(99.9)=543.27µs
     http_req_sending...............: avg=20.65µs min=5.21µs  med=13.76µs max=96.47ms  p(90)=19.49µs  p(95)=21.62µs  p(99.9)=574.85µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=85.91ms min=19.53ms med=85.03ms max=344.29ms p(90)=104.36ms p(95)=110.25ms p(99.9)=135.15ms
     http_reqs......................: 69592   569.274342/s
     iteration_duration.............: avg=86.35ms min=30.25ms med=85.38ms max=355.56ms p(90)=104.71ms p(95)=110.58ms p(99.9)=136.68ms
     iterations.....................: 69492   568.456325/s
     success_rate...................: 100.00% ✓ 69492      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 205506     ✗ 0    
     data_received..................: 6.0 GB  49 MB/s
     data_sent......................: 82 MB   674 kB/s
     http_req_blocked...............: avg=4.56µs  min=1.01µs  med=3.09µs  max=3.41ms   p(90)=4.63µs   p(95)=5.23µs   p(99.9)=58.05µs 
     http_req_connecting............: avg=1.24µs  min=0s      med=0s      max=3.38ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.25ms min=20.26ms med=86.53ms max=327.81ms p(90)=103.74ms p(95)=109.26ms p(99.9)=136.74ms
       { expected_response:true }...: avg=87.25ms min=20.26ms med=86.53ms max=327.81ms p(90)=103.74ms p(95)=109.26ms p(99.9)=136.74ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 68602
     http_req_receiving.............: avg=79.73µs min=25.59µs med=69.47µs max=155.13ms p(90)=103.41µs p(95)=115.87µs p(99.9)=622.25µs
     http_req_sending...............: avg=25.24µs min=4.66µs  med=13.58µs max=121.32ms p(90)=19.43µs  p(95)=21.6µs   p(99.9)=555.31µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.14ms min=20.14ms med=86.43ms max=327.22ms p(90)=103.64ms p(95)=109.16ms p(99.9)=136.29ms
     http_reqs......................: 68602   561.298981/s
     iteration_duration.............: avg=87.59ms min=30.96ms med=86.79ms max=344.9ms  p(90)=103.99ms p(95)=109.5ms  p(99.9)=138.07ms
     iterations.....................: 68502   560.480785/s
     success_rate...................: 100.00% ✓ 68502      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 108930     ✗ 0    
     data_received..................: 3.2 GB  26 MB/s
     data_sent......................: 44 MB   358 kB/s
     http_req_blocked...............: avg=5.9µs    min=1.07µs  med=3.07µs   max=3.84ms   p(90)=4.42µs   p(95)=4.99µs   p(99.9)=955.39µs
     http_req_connecting............: avg=2.6µs    min=0s      med=0s       max=3.81ms   p(90)=0s       p(95)=0s       p(99.9)=838.04µs
     http_req_duration..............: avg=164.65ms min=17.17ms med=147.88ms max=782.64ms p(90)=197.87ms p(95)=214.6ms  p(99.9)=734.64ms
       { expected_response:true }...: avg=164.65ms min=17.17ms med=147.88ms max=782.64ms p(90)=197.87ms p(95)=214.6ms  p(99.9)=734.64ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 36410
     http_req_receiving.............: avg=92.77µs  min=31.08µs med=85.42µs  max=79.72ms  p(90)=114.82µs p(95)=126.93µs p(99.9)=591.22µs
     http_req_sending...............: avg=22.98µs  min=5.36µs  med=16.13µs  max=62.73ms  p(90)=20.52µs  p(95)=22.34µs  p(99.9)=479.22µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=164.54ms min=17.08ms med=147.76ms max=782.55ms p(90)=197.76ms p(95)=214.5ms  p(99.9)=734.54ms
     http_reqs......................: 36410   298.243461/s
     iteration_duration.............: avg=165.32ms min=33.91ms med=148.26ms max=782.92ms p(90)=198.19ms p(95)=215.04ms p(99.9)=734.85ms
     iterations.....................: 36310   297.424336/s
     success_rate...................: 100.00% ✓ 36310      ✗ 0    
     vus............................: 42      min=0        max=50 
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

     checks.........................: 100.00% ✓ 100395     ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   329 kB/s
     http_req_blocked...............: avg=6.96µs   min=1.19µs  med=3.54µs   max=4.02ms   p(90)=4.99µs   p(95)=5.57µs   p(99.9)=1.78ms  
     http_req_connecting............: avg=3.14µs   min=0s      med=0s       max=3.97ms   p(90)=0s       p(95)=0s       p(99.9)=1.76ms  
     http_req_duration..............: avg=178.64ms min=22.69ms med=176.48ms max=377.96ms p(90)=218.34ms p(95)=223.24ms p(99.9)=286.59ms
       { expected_response:true }...: avg=178.64ms min=22.69ms med=176.48ms max=377.96ms p(90)=218.34ms p(95)=223.24ms p(99.9)=286.59ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33565
     http_req_receiving.............: avg=92.52µs  min=36.8µs  med=86.2µs   max=66.91ms  p(90)=116.57µs p(95)=127.61µs p(99.9)=514.3µs 
     http_req_sending...............: avg=36.87µs  min=5.74µs  med=17.11µs  max=151.93ms p(90)=21.97µs  p(95)=23.85µs  p(99.9)=449.44µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=178.51ms min=22.6ms  med=176.37ms max=377.56ms p(90)=218.22ms p(95)=223.13ms p(99.9)=285.73ms
     http_reqs......................: 33565   273.854738/s
     iteration_duration.............: avg=179.41ms min=45.72ms med=177.07ms max=394.01ms p(90)=218.65ms p(95)=223.55ms p(99.9)=290.79ms
     iterations.....................: 33465   273.038844/s
     success_rate...................: 100.00% ✓ 33465      ✗ 0    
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

