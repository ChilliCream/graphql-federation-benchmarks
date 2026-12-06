## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.0 | 3,958 | 3,972 | 3,954 | 0.2% | 346 MB | 89.5 KB |  |
| nitro-router | 16.8.0-rc.1 | 3,951 | 3,970 | 3,943 | 0.3% | 127 MB | 32.9 KB |  |
| fusion-aot-11 | 16.8.0 | 3,944 | 3,963 | 3,934 | 0.3% | 85 MB | 22.2 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 3,911 | 3,924 | 3,899 | 0.2% | 121 MB | 31.6 KB |  |
| fusion-fed-net-11 | 16.8.0 | 3,906 | 3,920 | 3,893 | 0.2% | 345 MB | 90.4 KB |  |
| fusion-fed-aot-11 | 16.8.0 | 3,890 | 3,902 | 3,880 | 0.2% | 86 MB | 22.6 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,887 | 3,889 | 3,883 | 0.1% | 2,304 MB | 607.1 KB |  |
| hive-router | v0.3.21 | 3,657 | 3,670 | 3,651 | 0.2% | 83 MB | 23.3 KB |  |
| hive-router-nightly | v0.3.26-nightly.839faefe | 3,652 | 3,673 | 3,616 | 0.6% | 85 MB | 23.9 KB |  |
| caliban | 3.2.1 | 1,615 | 1,619 | 1,614 | 0.1% | 5,763 MB | 3,654.2 KB |  |
| grafbase | 0.53.5 | 1,576 | 1,583 | 1,571 | 0.3% | 101 MB | 65.7 KB |  |
| cosmo | 0.378.1 | 1,447 | 1,451 | 1,446 | 0.1% | 148 MB | 105.1 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 594 | 597 | 594 | 0.2% | 2,590 MB | 4,464.6 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.acd79c9e | 573 | 574 | 573 | 0.1% | 195 MB | 349.1 KB |  |
| apollo-router | v2.19.1 | 513 | 532 | 512 | 2.0% | 179 MB | 357.9 KB |  |
| hive-gateway | 2.15.10 | 298 | 299 | 297 | 0.2% | 3,350 MB | 11,511.1 KB |  |
| apollo-gateway | 2.14.4 | 272 | 274 | 272 | 0.3% | 2,153 MB | 8,105.7 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1435788     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 575 MB  4.8 MB/s
     http_req_blocked...............: avg=2.72µs  min=811ns  med=1.9µs   max=8.51ms   p(90)=3.09µs  p(95)=3.82µs  p(99.9)=25.72µs
     http_req_connecting............: avg=461ns   min=0s     med=0s      max=8.27ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=12.33ms min=7.87ms med=11.83ms max=274.54ms p(90)=15.19ms p(95)=16.55ms p(99.9)=24.26ms
       { expected_response:true }...: avg=12.33ms min=7.87ms med=11.83ms max=274.54ms p(90)=15.19ms p(95)=16.55ms p(99.9)=24.26ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 478696
     http_req_receiving.............: avg=72.16µs min=24.6µs med=44.76µs max=176.05ms p(90)=91.61µs p(95)=178.1µs p(99.9)=2.06ms 
     http_req_sending...............: avg=32.62µs min=4.13µs med=8µs     max=186.67ms p(90)=16.31µs p(95)=95.08µs p(99.9)=2ms    
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=12.23ms min=7.81ms med=11.73ms max=273.84ms p(90)=15.06ms p(95)=16.39ms p(99.9)=24.02ms
     http_reqs......................: 478696  3958.557015/s
     iteration_duration.............: avg=12.52ms min=8.04ms med=12.02ms max=288.26ms p(90)=15.39ms p(95)=16.74ms p(99.9)=24.47ms
     iterations.....................: 478596  3957.730069/s
     success_rate...................: 100.00% ✓ 478596      ✗ 0     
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

     checks.........................: 100.00% ✓ 1433247     ✗ 0     
     data_received..................: 42 GB   346 MB/s
     data_sent......................: 574 MB  4.7 MB/s
     http_req_blocked...............: avg=2.49µs  min=772ns  med=1.97µs  max=3.63ms   p(90)=3.17µs  p(95)=3.83µs   p(99.9)=25.11µs
     http_req_connecting............: avg=181ns   min=0s     med=0s      max=3.58ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.35ms min=7.92ms med=11.86ms max=209.23ms p(90)=15.17ms p(95)=16.57ms  p(99.9)=25ms   
       { expected_response:true }...: avg=12.35ms min=7.92ms med=11.86ms max=209.23ms p(90)=15.17ms p(95)=16.57ms  p(99.9)=25ms   
     http_req_failed................: 0.00%   ✓ 0           ✗ 477849
     http_req_receiving.............: avg=82.71µs min=24.1µs med=44.14µs max=179.7ms  p(90)=89.94µs p(95)=184.66µs p(99.9)=2.2ms  
     http_req_sending...............: avg=32.82µs min=4.16µs med=8.1µs   max=34.36ms  p(90)=16.2µs  p(95)=97.81µs  p(99.9)=1.99ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.24ms min=7.85ms med=11.76ms max=76.37ms  p(90)=15.04ms p(95)=16.42ms  p(99.9)=24.63ms
     http_reqs......................: 477849  3951.488766/s
     iteration_duration.............: avg=12.55ms min=8.06ms med=12.04ms max=331.11ms p(90)=15.37ms p(95)=16.77ms  p(99.9)=25.26ms
     iterations.....................: 477749  3950.661834/s
     success_rate...................: 100.00% ✓ 477749      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1430769     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 573 MB  4.7 MB/s
     http_req_blocked...............: avg=2.65µs  min=791ns   med=1.88µs  max=8.37ms   p(90)=3.08µs  p(95)=3.81µs   p(99.9)=25.73µs
     http_req_connecting............: avg=388ns   min=0s      med=0s      max=8.33ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.38ms min=7.96ms  med=11.88ms max=272.13ms p(90)=15.22ms p(95)=16.55ms  p(99.9)=24.14ms
       { expected_response:true }...: avg=12.38ms min=7.96ms  med=11.88ms max=272.13ms p(90)=15.22ms p(95)=16.55ms  p(99.9)=24.14ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 477023
     http_req_receiving.............: avg=69.98µs min=24.04µs med=43.82µs max=8.69ms   p(90)=91.32µs p(95)=177.33µs p(99.9)=2.06ms 
     http_req_sending...............: avg=33.39µs min=4.39µs  med=8.05µs  max=150.59ms p(90)=16.59µs p(95)=95.65µs  p(99.9)=2.12ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.27ms min=7.88ms  med=11.78ms max=271.32ms p(90)=15.08ms p(95)=16.4ms   p(99.9)=23.86ms
     http_reqs......................: 477023  3944.662993/s
     iteration_duration.............: avg=12.57ms min=8.14ms  med=12.07ms max=289.67ms p(90)=15.41ms p(95)=16.74ms  p(99.9)=24.35ms
     iterations.....................: 476923  3943.83606/s
     success_rate...................: 100.00% ✓ 476923      ✗ 0     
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

     checks.........................: 100.00% ✓ 1418829     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 569 MB  4.7 MB/s
     http_req_blocked...............: avg=2.39µs  min=811ns  med=1.85µs  max=4.58ms   p(90)=2.93µs  p(95)=3.57µs  p(99.9)=23.69µs
     http_req_connecting............: avg=226ns   min=0s     med=0s      max=4.53ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=12.48ms min=7.9ms  med=12.01ms max=283.53ms p(90)=15.29ms p(95)=16.57ms p(99.9)=23.91ms
       { expected_response:true }...: avg=12.48ms min=7.9ms  med=12.01ms max=283.53ms p(90)=15.29ms p(95)=16.57ms p(99.9)=23.91ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 473043
     http_req_receiving.............: avg=68.71µs min=23.4µs med=43.74µs max=181.62ms p(90)=87.34µs p(95)=173.7µs p(99.9)=1.8ms  
     http_req_sending...............: avg=32.1µs  min=4.34µs med=7.96µs  max=131.09ms p(90)=15.18µs p(95)=93.1µs  p(99.9)=2.04ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=12.38ms min=7.84ms med=11.92ms max=249.07ms p(90)=15.16ms p(95)=16.43ms p(99.9)=23.68ms
     http_reqs......................: 473043  3911.51457/s
     iteration_duration.............: avg=12.67ms min=8.08ms med=12.2ms  max=293.28ms p(90)=15.47ms p(95)=16.76ms p(99.9)=24.13ms
     iterations.....................: 472943  3910.687687/s
     success_rate...................: 100.00% ✓ 472943      ✗ 0     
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

     checks.........................: 100.00% ✓ 1416906     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.71µs  min=852ns   med=2.16µs  max=4.09ms   p(90)=3.5µs   p(95)=4.28µs   p(99.9)=30.76µs
     http_req_connecting............: avg=193ns   min=0s      med=0s      max=4.04ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.49ms min=7.94ms  med=11.97ms max=272.05ms p(90)=15.49ms p(95)=16.92ms  p(99.9)=24.55ms
       { expected_response:true }...: avg=12.49ms min=7.94ms  med=11.97ms max=272.05ms p(90)=15.49ms p(95)=16.92ms  p(99.9)=24.55ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472402
     http_req_receiving.............: avg=74.07µs min=24.34µs med=45.21µs max=122.75ms p(90)=95.31µs p(95)=188.08µs p(99.9)=2.29ms 
     http_req_sending...............: avg=34.27µs min=4.23µs  med=8.11µs  max=154.81ms p(90)=16.56µs p(95)=99.06µs  p(99.9)=2.13ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.39ms min=7.9ms   med=11.88ms max=271.7ms  p(90)=15.34ms p(95)=16.75ms  p(99.9)=24.35ms
     http_reqs......................: 472402  3906.485843/s
     iteration_duration.............: avg=12.69ms min=8.06ms  med=12.16ms max=281.82ms p(90)=15.68ms p(95)=17.11ms  p(99.9)=24.76ms
     iterations.....................: 472302  3905.658902/s
     success_rate...................: 100.00% ✓ 472302      ✗ 0     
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

     checks.........................: 100.00% ✓ 1411011     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 565 MB  4.7 MB/s
     http_req_blocked...............: avg=2.35µs  min=781ns   med=1.79µs  max=5.21ms   p(90)=2.93µs  p(95)=3.61µs   p(99.9)=23.25µs
     http_req_connecting............: avg=189ns   min=0s      med=0s      max=3.89ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.55ms min=7.96ms  med=12.08ms max=273.16ms p(90)=15.43ms p(95)=16.73ms  p(99.9)=24.22ms
       { expected_response:true }...: avg=12.55ms min=7.96ms  med=12.08ms max=273.16ms p(90)=15.43ms p(95)=16.73ms  p(99.9)=24.22ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 470437
     http_req_receiving.............: avg=67.37µs min=23.25µs med=41.71µs max=19.1ms   p(90)=87.37µs p(95)=171.84µs p(99.9)=2.03ms 
     http_req_sending...............: avg=31.15µs min=4.17µs  med=7.65µs  max=141.44ms p(90)=15.34µs p(95)=92.69µs  p(99.9)=1.91ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.46ms min=7.91ms  med=11.99ms max=272.75ms p(90)=15.3ms  p(95)=16.58ms  p(99.9)=24ms   
     http_reqs......................: 470437  3890.169547/s
     iteration_duration.............: avg=12.74ms min=8.16ms  med=12.27ms max=285.22ms p(90)=15.61ms p(95)=16.92ms  p(99.9)=24.46ms
     iterations.....................: 470337  3889.34262/s
     success_rate...................: 100.00% ✓ 470337      ✗ 0     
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

     checks.........................: 100.00% ✓ 1410000     ✗ 0     
     data_received..................: 41 GB   340 MB/s
     data_sent......................: 565 MB  4.7 MB/s
     http_req_blocked...............: avg=2.49µs  min=811ns   med=1.93µs  max=4.32ms   p(90)=3.12µs  p(95)=3.79µs   p(99.9)=26.7µs 
     http_req_connecting............: avg=215ns   min=0s      med=0s      max=4.28ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.56ms min=8.03ms  med=12.1ms  max=287.62ms p(90)=15.3ms  p(95)=16.58ms  p(99.9)=23.73ms
       { expected_response:true }...: avg=12.56ms min=8.03ms  med=12.1ms  max=287.62ms p(90)=15.3ms  p(95)=16.58ms  p(99.9)=23.73ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 470100
     http_req_receiving.............: avg=69.54µs min=23.52µs med=43.61µs max=154.8ms  p(90)=89.07µs p(95)=184.09µs p(99.9)=1.83ms 
     http_req_sending...............: avg=31.96µs min=4.1µs   med=8.16µs  max=97.21ms  p(90)=15.4µs  p(95)=97.93µs  p(99.9)=1.82ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.46ms min=7.98ms  med=12.01ms max=287.24ms p(90)=15.16ms p(95)=16.44ms  p(99.9)=23.55ms
     http_reqs......................: 470100  3887.050279/s
     iteration_duration.............: avg=12.75ms min=8.21ms  med=12.29ms max=302.12ms p(90)=15.49ms p(95)=16.78ms  p(99.9)=23.94ms
     iterations.....................: 470000  3886.223423/s
     success_rate...................: 100.00% ✓ 470000      ✗ 0     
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

     checks.........................: 100.00% ✓ 1326759     ✗ 0     
     data_received..................: 39 GB   320 MB/s
     data_sent......................: 532 MB  4.4 MB/s
     http_req_blocked...............: avg=2.69µs  min=771ns   med=1.85µs  max=8.73ms   p(90)=2.96µs  p(95)=3.57µs   p(99.9)=22.23µs
     http_req_connecting............: avg=519ns   min=0s      med=0s      max=8.59ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.37ms min=8.08ms  med=12.95ms max=281.57ms p(90)=16.3ms  p(95)=17.54ms  p(99.9)=24.6ms 
       { expected_response:true }...: avg=13.37ms min=8.08ms  med=12.95ms max=281.57ms p(90)=16.3ms  p(95)=17.54ms  p(99.9)=24.6ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 442353
     http_req_receiving.............: avg=67.2µs  min=23.22µs med=43.5µs  max=95.4ms   p(90)=88.24µs p(95)=170.32µs p(99.9)=1.65ms 
     http_req_sending...............: avg=31.48µs min=4.27µs  med=7.94µs  max=172.41ms p(90)=14.94µs p(95)=92.73µs  p(99.9)=1.68ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.27ms min=8.03ms  med=12.86ms max=280.95ms p(90)=16.19ms p(95)=17.41ms  p(99.9)=24.35ms
     http_reqs......................: 442353  3657.380659/s
     iteration_duration.............: avg=13.55ms min=8.24ms  med=13.13ms max=298.61ms p(90)=16.49ms p(95)=17.73ms  p(99.9)=24.84ms
     iterations.....................: 442253  3656.553858/s
     success_rate...................: 100.00% ✓ 442253      ✗ 0     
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

     checks.........................: 100.00% ✓ 1325016     ✗ 0     
     data_received..................: 39 GB   320 MB/s
     data_sent......................: 531 MB  4.4 MB/s
     http_req_blocked...............: avg=2.4µs   min=801ns  med=1.88µs  max=3.8ms    p(90)=3µs     p(95)=3.61µs   p(99.9)=24.01µs
     http_req_connecting............: avg=205ns   min=0s     med=0s      max=3.52ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.38ms min=8.17ms med=12.96ms max=296.25ms p(90)=16.34ms p(95)=17.57ms  p(99.9)=25.12ms
       { expected_response:true }...: avg=13.38ms min=8.17ms med=12.96ms max=296.25ms p(90)=16.34ms p(95)=17.57ms  p(99.9)=25.12ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 441772
     http_req_receiving.............: avg=67.6µs  min=23.4µs med=43.95µs max=223.07ms p(90)=87.67µs p(95)=172.47µs p(99.9)=1.57ms 
     http_req_sending...............: avg=31.21µs min=4.37µs med=8.06µs  max=92.44ms  p(90)=14.73µs p(95)=93.93µs  p(99.9)=1.7ms  
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.29ms min=8.08ms med=12.87ms max=295.63ms p(90)=16.23ms p(95)=17.45ms  p(99.9)=24.86ms
     http_reqs......................: 441772  3652.655189/s
     iteration_duration.............: avg=13.57ms min=8.35ms med=13.15ms max=307.46ms p(90)=16.52ms p(95)=17.76ms  p(99.9)=25.37ms
     iterations.....................: 441672  3651.82837/s
     success_rate...................: 100.00% ✓ 441672      ✗ 0     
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

     checks.........................: 100.00% ✓ 590559      ✗ 0     
     data_received..................: 17 GB   141 MB/s
     data_sent......................: 237 MB  1.9 MB/s
     http_req_blocked...............: avg=3.49µs  min=1.04µs  med=2.83µs  max=2.99ms   p(90)=4.48µs  p(95)=5.25µs  p(99.9)=37.46µs 
     http_req_connecting............: avg=335ns   min=0s      med=0s      max=2.95ms   p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=30.25ms min=17.41ms med=29.8ms  max=295.05ms p(90)=35.04ms p(95)=36.9ms  p(99.9)=48.88ms 
       { expected_response:true }...: avg=30.25ms min=17.41ms med=29.8ms  max=295.05ms p(90)=35.04ms p(95)=36.9ms  p(99.9)=48.88ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 196953
     http_req_receiving.............: avg=72.9µs  min=26.44µs med=58.57µs max=89.74ms  p(90)=98.47µs p(95)=119.6µs p(99.9)=921.82µs
     http_req_sending...............: avg=24.53µs min=4.86µs  med=11.48µs max=111.55ms p(90)=18.04µs p(95)=22.68µs p(99.9)=836.25µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=30.15ms min=17.36ms med=29.7ms  max=294.85ms p(90)=34.94ms p(95)=36.79ms p(99.9)=48.76ms 
     http_reqs......................: 196953  1615.343044/s
     iteration_duration.............: avg=30.47ms min=19.89ms med=30ms    max=313.09ms p(90)=35.25ms p(95)=37.11ms p(99.9)=49.11ms 
     iterations.....................: 196853  1614.522878/s
     success_rate...................: 100.00% ✓ 196853      ✗ 0     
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

     checks.........................: 100.00% ✓ 576387      ✗ 0     
     data_received..................: 17 GB   138 MB/s
     data_sent......................: 231 MB  1.9 MB/s
     http_req_blocked...............: avg=2.98µs  min=821ns   med=2.11µs  max=2.94ms   p(90)=4.22µs   p(95)=5.12µs   p(99.9)=32.46µs
     http_req_connecting............: avg=379ns   min=0s      med=0s      max=2.88ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=30.98ms min=17.38ms med=30.65ms max=291.29ms p(90)=35.85ms  p(95)=37.34ms  p(99.9)=44.82ms
       { expected_response:true }...: avg=30.98ms min=17.38ms med=30.65ms max=291.29ms p(90)=35.85ms  p(95)=37.34ms  p(99.9)=44.82ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 192229
     http_req_receiving.............: avg=77.13µs min=25.85µs med=53.09µs max=110.66ms p(90)=112.85µs p(95)=152.69µs p(99.9)=1.32ms 
     http_req_sending...............: avg=27.02µs min=4.25µs  med=8.9µs   max=115.05ms p(90)=21.02µs  p(95)=31.81µs  p(99.9)=1.06ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.87ms min=17.3ms  med=30.55ms max=290.03ms p(90)=35.75ms  p(95)=37.22ms  p(99.9)=44.6ms 
     http_reqs......................: 192229  1576.974747/s
     iteration_duration.............: avg=31.22ms min=20.34ms med=30.88ms max=310.61ms p(90)=36.06ms  p(95)=37.55ms  p(99.9)=45.05ms
     iterations.....................: 192129  1576.154385/s
     success_rate...................: 100.00% ✓ 192129      ✗ 0     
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

     checks.........................: 100.00% ✓ 529095      ✗ 0     
     data_received..................: 15 GB   127 MB/s
     data_sent......................: 212 MB  1.7 MB/s
     http_req_blocked...............: avg=2.99µs  min=921ns   med=2.12µs  max=3.75ms   p(90)=3.61µs  p(95)=4.3µs    p(99.9)=30.92µs 
     http_req_connecting............: avg=554ns   min=0s      med=0s      max=3.71ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=33.8ms  min=17.06ms med=33.28ms max=287.52ms p(90)=40.24ms p(95)=42.48ms  p(99.9)=53.58ms 
       { expected_response:true }...: avg=33.8ms  min=17.06ms med=33.28ms max=287.52ms p(90)=40.24ms p(95)=42.48ms  p(99.9)=53.58ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 176465
     http_req_receiving.............: avg=69.28µs min=26.52µs med=58.7µs  max=7.42ms   p(90)=96.39µs p(95)=112.64µs p(99.9)=696.26µs
     http_req_sending...............: avg=21.41µs min=4.64µs  med=9.86µs  max=115.08ms p(90)=16.58µs p(95)=20.26µs  p(99.9)=728.99µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=33.71ms min=16.93ms med=33.19ms max=287.24ms p(90)=40.15ms p(95)=42.38ms  p(99.9)=53.37ms 
     http_reqs......................: 176465  1447.218871/s
     iteration_duration.............: avg=34.01ms min=20.82ms med=33.47ms max=301.19ms p(90)=40.44ms p(95)=42.68ms  p(99.9)=53.93ms 
     iterations.....................: 176365  1446.398754/s
     success_rate...................: 100.00% ✓ 176365      ✗ 0     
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

     checks.........................: 100.00% ✓ 217494     ✗ 0    
     data_received..................: 6.4 GB  52 MB/s
     data_sent......................: 87 MB   714 kB/s
     http_req_blocked...............: avg=4.15µs  min=1.01µs  med=2.55µs  max=3.78ms   p(90)=3.97µs  p(95)=4.55µs   p(99.9)=43.12µs 
     http_req_connecting............: avg=1.35µs  min=0s      med=0s      max=3.73ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=82.44ms min=20.23ms med=80.46ms max=338.4ms  p(90)=95.75ms p(95)=103.4ms  p(99.9)=211.99ms
       { expected_response:true }...: avg=82.44ms min=20.23ms med=80.46ms max=338.4ms  p(90)=95.75ms p(95)=103.4ms  p(99.9)=211.99ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 72598
     http_req_receiving.............: avg=75.22µs min=28.53µs med=65.97µs max=81.69ms  p(90)=98.92µs p(95)=112.07µs p(99.9)=526.03µs
     http_req_sending...............: avg=22.84µs min=5.05µs  med=13.09µs max=178.7ms  p(90)=18.56µs p(95)=20.43µs  p(99.9)=519.29µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=82.34ms min=20.07ms med=80.37ms max=337.85ms p(90)=95.66ms p(95)=103.3ms  p(99.9)=211.37ms
     http_reqs......................: 72598   594.296149/s
     iteration_duration.............: avg=82.76ms min=36.67ms med=80.69ms max=345.67ms p(90)=95.96ms p(95)=103.68ms p(99.9)=214.51ms
     iterations.....................: 72498   593.477536/s
     success_rate...................: 100.00% ✓ 72498      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.acd79c9e)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 209877     ✗ 0    
     data_received..................: 6.1 GB  50 MB/s
     data_sent......................: 84 MB   688 kB/s
     http_req_blocked...............: avg=4.28µs  min=1.05µs  med=2.78µs  max=3.93ms   p(90)=4.28µs   p(95)=4.86µs   p(99.9)=44.3µs  
     http_req_connecting............: avg=1.27µs  min=0s      med=0s      max=3.89ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=85.44ms min=19.39ms med=84.61ms max=315.36ms p(90)=103.85ms p(95)=109.69ms p(99.9)=138.51ms
       { expected_response:true }...: avg=85.44ms min=19.39ms med=84.61ms max=315.36ms p(90)=103.85ms p(95)=109.69ms p(99.9)=138.51ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 70059
     http_req_receiving.............: avg=82.66µs min=27.91µs med=69.27µs max=172.19ms p(90)=102.61µs p(95)=115.03µs p(99.9)=514.73µs
     http_req_sending...............: avg=22.06µs min=4.6µs   med=12.98µs max=106.05ms p(90)=18.87µs  p(95)=20.95µs  p(99.9)=519.33µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=85.34ms min=19.15ms med=84.51ms max=314.85ms p(90)=103.74ms p(95)=109.59ms p(99.9)=137.3ms 
     http_reqs......................: 70059   573.178308/s
     iteration_duration.............: avg=85.77ms min=29.45ms med=84.86ms max=324.18ms p(90)=104.09ms p(95)=109.91ms p(99.9)=139.12ms
     iterations.....................: 69959   572.360172/s
     success_rate...................: 100.00% ✓ 69959      ✗ 0    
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

     checks.........................: 100.00% ✓ 187953     ✗ 0    
     data_received..................: 5.5 GB  45 MB/s
     data_sent......................: 75 MB   617 kB/s
     http_req_blocked...............: avg=4.87µs  min=1.18µs  med=3.14µs  max=4.21ms   p(90)=4.57µs   p(95)=5.17µs   p(99.9)=60.06µs 
     http_req_connecting............: avg=1.5µs   min=0s      med=0s      max=4.16ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=95.4ms  min=19.31ms med=94.6ms  max=337.96ms p(90)=114.11ms p(95)=120.28ms p(99.9)=149.78ms
       { expected_response:true }...: avg=95.4ms  min=19.31ms med=94.6ms  max=337.96ms p(90)=114.11ms p(95)=120.28ms p(99.9)=149.78ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 62751
     http_req_receiving.............: avg=81.19µs min=27.46µs med=70.4µs  max=97.04ms  p(90)=103.28µs p(95)=115.95µs p(99.9)=637.05µs
     http_req_sending...............: avg=23.25µs min=5.1µs   med=14.28µs max=154.06ms p(90)=20.08µs  p(95)=22.17µs  p(99.9)=567.66µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=95.3ms  min=19.18ms med=94.51ms max=337.43ms p(90)=114.01ms p(95)=120.18ms p(99.9)=149.2ms 
     http_reqs......................: 62751   513.355135/s
     iteration_duration.............: avg=95.78ms min=33.83ms med=94.85ms max=346.15ms p(90)=114.37ms p(95)=120.54ms p(99.9)=152.32ms
     iterations.....................: 62651   512.537052/s
     success_rate...................: 100.00% ✓ 62651      ✗ 0    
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

     checks.........................: 100.00% ✓ 109020     ✗ 0    
     data_received..................: 3.2 GB  26 MB/s
     data_sent......................: 44 MB   358 kB/s
     http_req_blocked...............: avg=6.36µs   min=1.09µs  med=3.27µs   max=4.27ms   p(90)=4.69µs   p(95)=5.25µs   p(99.9)=1.4ms   
     http_req_connecting............: avg=2.86µs   min=0s      med=0s       max=4.22ms   p(90)=0s       p(95)=0s       p(99.9)=1.37ms  
     http_req_duration..............: avg=164.51ms min=17.31ms med=155.84ms max=778.47ms p(90)=196.38ms p(95)=211.01ms p(99.9)=730.95ms
       { expected_response:true }...: avg=164.51ms min=17.31ms med=155.84ms max=778.47ms p(90)=196.38ms p(95)=211.01ms p(99.9)=730.95ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 36440
     http_req_receiving.............: avg=86.88µs  min=30.71µs med=85.53µs  max=6.06ms   p(90)=115.01µs p(95)=126.51µs p(99.9)=463.91µs
     http_req_sending...............: avg=18.66µs  min=5.28µs  med=16.72µs  max=7.19ms   p(90)=21.24µs  p(95)=23.06µs  p(99.9)=386.28µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=164.41ms min=17.21ms med=155.74ms max=778.35ms p(90)=196.27ms p(95)=210.92ms p(99.9)=730.84ms
     http_reqs......................: 36440   298.408588/s
     iteration_duration.............: avg=165.17ms min=55.69ms med=156.23ms max=778.68ms p(90)=196.65ms p(95)=211.37ms p(99.9)=731.16ms
     iterations.....................: 36340   297.589684/s
     success_rate...................: 100.00% ✓ 36340      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 100083     ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   328 kB/s
     http_req_blocked...............: avg=6.9µs    min=1.29µs  med=3.66µs   max=3.77ms   p(90)=5.11µs   p(95)=5.7µs    p(99.9)=1.72ms  
     http_req_connecting............: avg=2.98µs   min=0s      med=0s       max=3.73ms   p(90)=0s       p(95)=0s       p(99.9)=1.69ms  
     http_req_duration..............: avg=179.18ms min=22.27ms med=179.63ms max=380.39ms p(90)=205.51ms p(95)=210.75ms p(99.9)=283.1ms 
       { expected_response:true }...: avg=179.18ms min=22.27ms med=179.63ms max=380.39ms p(90)=205.51ms p(95)=210.75ms p(99.9)=283.1ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 33461
     http_req_receiving.............: avg=96.18µs  min=35.07µs med=84.38µs  max=126.18ms p(90)=114.09µs p(95)=125.03µs p(99.9)=478.88µs
     http_req_sending...............: avg=32.43µs  min=5.1µs   med=17.19µs  max=134.57ms p(90)=21.88µs  p(95)=23.81µs  p(99.9)=409.57µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=179.05ms min=22.12ms med=179.53ms max=379.03ms p(90)=205.4ms  p(95)=210.65ms p(99.9)=282.72ms
     http_reqs......................: 33461   272.99294/s
     iteration_duration.............: avg=179.95ms min=54.34ms med=179.93ms max=396.38ms p(90)=205.78ms p(95)=211.09ms p(99.9)=285ms   
     iterations.....................: 33361   272.177086/s
     success_rate...................: 100.00% ✓ 33361      ✗ 0    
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

