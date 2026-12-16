## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router | 16.8.2 | 3,991 | 4,001 | 3,976 | 0.3% | 115 MB | 29.5 KB |  |
| fusion-net-11 | 16.8.2 | 3,966 | 3,976 | 3,958 | 0.2% | 337 MB | 87.0 KB |  |
| fusion-aot-11 | 16.8.2 | 3,942 | 3,951 | 3,939 | 0.1% | 86 MB | 22.4 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,911 | 3,935 | 3,897 | 0.4% | 2,319 MB | 607.1 KB |  |
| nitro-router-fed | 16.8.2 | 3,909 | 3,918 | 3,901 | 0.2% | 113 MB | 29.5 KB |  |
| fusion-fed-net-11 | 16.8.2 | 3,905 | 3,919 | 3,900 | 0.2% | 347 MB | 90.9 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 3,894 | 3,908 | 3,872 | 0.4% | 84 MB | 22.1 KB |  |
| hive-router-nightly | v0.5.0-nightly.2dee806b | 3,641 | 3,660 | 3,601 | 0.7% | 81 MB | 22.9 KB |  |
| hive-router | v0.3.27 | 3,638 | 3,651 | 3,629 | 0.2% | 83 MB | 23.4 KB |  |
| caliban | 3.2.1 | 1,612 | 1,615 | 1,611 | 0.1% | 6,022 MB | 3,825.6 KB |  |
| grafbase | 0.53.5 | 1,574 | 1,589 | 1,570 | 0.5% | 100 MB | 65.2 KB |  |
| cosmo | 0.382.0 | 1,396 | 1,401 | 1,395 | 0.2% | 162 MB | 118.5 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 983 | 985 | 980 | 0.2% | 2,235 MB | 2,328.5 KB |  |
| apollo-router | v2.19.2 | 559 | 559 | 559 | 0.0% | 182 MB | 334.1 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.6b24a116 | 499 | 500 | 499 | 0.1% | 182 MB | 374.0 KB |  |
| hive-gateway | 3.1.0 | 361 | 362 | 357 | 0.5% | 3,191 MB | 9,050.5 KB |  |
| apollo-gateway | 2.14.5 | 271 | 272 | 269 | 0.4% | 2,093 MB | 7,908.2 KB |  |


### Details

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1447674     ✗ 0     
     data_received..................: 42 GB   349 MB/s
     data_sent......................: 580 MB  4.8 MB/s
     http_req_blocked...............: avg=2.66µs  min=781ns   med=2.12µs  max=6.32ms   p(90)=3.32µs  p(95)=3.98µs   p(99.9)=29.27µs
     http_req_connecting............: avg=194ns   min=0s      med=0s      max=3.55ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.23ms min=8ms     med=11.72ms max=276.45ms p(90)=14.99ms p(95)=16.4ms   p(99.9)=23.93ms
       { expected_response:true }...: avg=12.23ms min=8ms     med=11.72ms max=276.45ms p(90)=14.99ms p(95)=16.4ms   p(99.9)=23.93ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 482658
     http_req_receiving.............: avg=72.22µs min=24.08µs med=45.07µs max=119.59ms p(90)=90.95µs p(95)=186.88µs p(99.9)=2.12ms 
     http_req_sending...............: avg=33.15µs min=4.23µs  med=8.12µs  max=158.33ms p(90)=15.4µs  p(95)=98.12µs  p(99.9)=1.95ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.12ms min=7.95ms  med=11.63ms max=260.71ms p(90)=14.86ms p(95)=16.24ms  p(99.9)=23.68ms
     http_reqs......................: 482658  3991.349608/s
     iteration_duration.............: avg=12.42ms min=8.12ms  med=11.91ms max=287ms    p(90)=15.19ms p(95)=16.6ms   p(99.9)=24.17ms
     iterations.....................: 482558  3990.522656/s
     success_rate...................: 100.00% ✓ 482558      ✗ 0     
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

     checks.........................: 100.00% ✓ 1438860     ✗ 0     
     data_received..................: 42 GB   347 MB/s
     data_sent......................: 577 MB  4.8 MB/s
     http_req_blocked...............: avg=2.57µs  min=812ns   med=1.82µs  max=8.69ms   p(90)=2.91µs  p(95)=3.56µs   p(99.9)=22.91µs
     http_req_connecting............: avg=424ns   min=0s      med=0s      max=8.47ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.31ms min=7.88ms  med=11.83ms max=285.28ms p(90)=15.11ms p(95)=16.43ms  p(99.9)=23.52ms
       { expected_response:true }...: avg=12.31ms min=7.88ms  med=11.83ms max=285.28ms p(90)=15.11ms p(95)=16.43ms  p(99.9)=23.52ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 479720
     http_req_receiving.............: avg=68.83µs min=24.52µs med=43.44µs max=137.44ms p(90)=87.76µs p(95)=174.93µs p(99.9)=1.95ms 
     http_req_sending...............: avg=32.69µs min=4.29µs  med=7.76µs  max=174.38ms p(90)=15.22µs p(95)=93.02µs  p(99.9)=1.91ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.2ms  min=7.84ms  med=11.73ms max=285.1ms  p(90)=14.98ms p(95)=16.29ms  p(99.9)=23.3ms 
     http_reqs......................: 479720  3966.942952/s
     iteration_duration.............: avg=12.5ms  min=8.06ms  med=12.02ms max=293.61ms p(90)=15.3ms  p(95)=16.62ms  p(99.9)=23.73ms
     iterations.....................: 479620  3966.116024/s
     success_rate...................: 100.00% ✓ 479620      ✗ 0     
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

     checks.........................: 100.00% ✓ 1430061     ✗ 0     
     data_received..................: 42 GB   345 MB/s
     data_sent......................: 573 MB  4.7 MB/s
     http_req_blocked...............: avg=2.69µs  min=872ns   med=2.15µs  max=4.08ms   p(90)=3.36µs  p(95)=4.02µs   p(99.9)=29.57µs
     http_req_connecting............: avg=210ns   min=0s      med=0s      max=4.03ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.38ms min=7.93ms  med=11.85ms max=289.21ms p(90)=15.32ms p(95)=16.75ms  p(99.9)=24.43ms
       { expected_response:true }...: avg=12.38ms min=7.93ms  med=11.85ms max=289.21ms p(90)=15.32ms p(95)=16.75ms  p(99.9)=24.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 476787
     http_req_receiving.............: avg=73.74µs min=24.47µs med=45.14µs max=201.09ms p(90)=92.11µs p(95)=189.36µs p(99.9)=2.09ms 
     http_req_sending...............: avg=33.47µs min=4.29µs  med=8.15µs  max=176.39ms p(90)=15.81µs p(95)=100.35µs p(99.9)=2ms    
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.27ms min=7.88ms  med=11.76ms max=279.79ms p(90)=15.18ms p(95)=16.58ms  p(99.9)=24.1ms 
     http_reqs......................: 476787  3942.844776/s
     iteration_duration.............: avg=12.57ms min=8.07ms  med=12.04ms max=301.06ms p(90)=15.51ms p(95)=16.95ms  p(99.9)=24.65ms
     iterations.....................: 476687  3942.017815/s
     success_rate...................: 100.00% ✓ 476687      ✗ 0     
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

     checks.........................: 100.00% ✓ 1418724     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.93µs  min=882ns   med=2.32µs  max=7.13ms   p(90)=3.64µs  p(95)=4.34µs   p(99.9)=32.34µs
     http_req_connecting............: avg=266ns   min=0s      med=0s      max=7.07ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.48ms min=7.98ms  med=11.96ms max=280.05ms p(90)=15.33ms p(95)=16.8ms   p(99.9)=24.6ms 
       { expected_response:true }...: avg=12.48ms min=7.98ms  med=11.96ms max=280.05ms p(90)=15.33ms p(95)=16.8ms   p(99.9)=24.6ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 473008
     http_req_receiving.............: avg=74.11µs min=23.94µs med=45.39µs max=12.54ms  p(90)=94.32µs p(95)=196.34µs p(99.9)=2.16ms 
     http_req_sending...............: avg=35.04µs min=4.12µs  med=8.67µs  max=119.4ms  p(90)=17.01µs p(95)=104.3µs  p(99.9)=2ms    
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.37ms min=7.93ms  med=11.86ms max=272ms    p(90)=15.17ms p(95)=16.62ms  p(99.9)=24.3ms 
     http_reqs......................: 473008  3911.171655/s
     iteration_duration.............: avg=12.67ms min=8.15ms  med=12.15ms max=295.26ms p(90)=15.52ms p(95)=17ms     p(99.9)=24.81ms
     iterations.....................: 472908  3910.344783/s
     success_rate...................: 100.00% ✓ 472908      ✗ 0     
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

     checks.........................: 100.00% ✓ 1417986     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.67µs  min=811ns   med=2.1µs   max=6.42ms   p(90)=3.37µs  p(95)=4.06µs   p(99.9)=27.29µs
     http_req_connecting............: avg=232ns   min=0s      med=0s      max=6.39ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.49ms min=7.86ms  med=11.98ms max=296.65ms p(90)=15.42ms p(95)=16.81ms  p(99.9)=24.37ms
       { expected_response:true }...: avg=12.49ms min=7.86ms  med=11.98ms max=296.65ms p(90)=15.42ms p(95)=16.81ms  p(99.9)=24.37ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472762
     http_req_receiving.............: avg=69.54µs min=23.62µs med=42.47µs max=85.52ms  p(90)=88.31µs p(95)=180.68µs p(99.9)=2.07ms 
     http_req_sending...............: avg=34.1µs  min=4.1µs   med=8.16µs  max=195.06ms p(90)=15.84µs p(95)=97.21µs  p(99.9)=2.1ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.39ms min=7.81ms  med=11.89ms max=296.13ms p(90)=15.29ms p(95)=16.66ms  p(99.9)=24.17ms
     http_reqs......................: 472762  3909.50022/s
     iteration_duration.............: avg=12.68ms min=8ms     med=12.17ms max=306.19ms p(90)=15.62ms p(95)=17.01ms  p(99.9)=24.57ms
     iterations.....................: 472662  3908.673271/s
     success_rate...................: 100.00% ✓ 472662      ✗ 0     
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

     checks.........................: 100.00% ✓ 1416375     ✗ 0     
     data_received..................: 41 GB   342 MB/s
     data_sent......................: 568 MB  4.7 MB/s
     http_req_blocked...............: avg=2.81µs  min=842ns   med=2.22µs  max=7.43ms   p(90)=3.6µs   p(95)=4.4µs    p(99.9)=29.27µs
     http_req_connecting............: avg=196ns   min=0s      med=0s      max=4.03ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.5ms  min=7.94ms  med=11.97ms max=279.86ms p(90)=15.48ms p(95)=16.93ms  p(99.9)=25.12ms
       { expected_response:true }...: avg=12.5ms  min=7.94ms  med=11.97ms max=279.86ms p(90)=15.48ms p(95)=16.93ms  p(99.9)=25.12ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 472225
     http_req_receiving.............: avg=85.42µs min=23.95µs med=45.71µs max=229.77ms p(90)=97.03µs p(95)=187.29µs p(99.9)=2.42ms 
     http_req_sending...............: avg=34.71µs min=4.34µs  med=8.45µs  max=253.85ms p(90)=17.71µs p(95)=100.78µs p(99.9)=2.19ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.38ms min=7.88ms  med=11.87ms max=99.26ms  p(90)=15.33ms p(95)=16.76ms  p(99.9)=24.84ms
     http_reqs......................: 472225  3905.030857/s
     iteration_duration.............: avg=12.69ms min=8.15ms  med=12.16ms max=299.3ms  p(90)=15.67ms p(95)=17.13ms  p(99.9)=25.38ms
     iterations.....................: 472125  3904.203914/s
     success_rate...................: 100.00% ✓ 472125      ✗ 0     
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

     checks.........................: 100.00% ✓ 1412460     ✗ 0     
     data_received..................: 41 GB   341 MB/s
     data_sent......................: 566 MB  4.7 MB/s
     http_req_blocked...............: avg=2.79µs  min=902ns   med=2.26µs  max=3.96ms   p(90)=3.56µs  p(95)=4.29µs   p(99.9)=28.06µs
     http_req_connecting............: avg=203ns   min=0s      med=0s      max=3.59ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=12.53ms min=7.87ms  med=12.02ms max=307.54ms p(90)=15.51ms p(95)=16.9ms   p(99.9)=24.79ms
       { expected_response:true }...: avg=12.53ms min=7.87ms  med=12.02ms max=307.54ms p(90)=15.51ms p(95)=16.9ms   p(99.9)=24.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 470920
     http_req_receiving.............: avg=74.62µs min=24.29µs med=46.75µs max=42.58ms  p(90)=95.89µs p(95)=188.7µs  p(99.9)=2.14ms 
     http_req_sending...............: avg=34.04µs min=4.44µs  med=8.66µs  max=144.78ms p(90)=17.41µs p(95)=100.87µs p(99.9)=2.12ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=12.42ms min=7.81ms  med=11.92ms max=307.25ms p(90)=15.37ms p(95)=16.74ms  p(99.9)=24.53ms
     http_reqs......................: 470920  3894.255576/s
     iteration_duration.............: avg=12.73ms min=8.01ms  med=12.21ms max=316.16ms p(90)=15.71ms p(95)=17.1ms   p(99.9)=25.05ms
     iterations.....................: 470820  3893.428629/s
     success_rate...................: 100.00% ✓ 470820      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.5.0-nightly.2dee806b)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1321026     ✗ 0     
     data_received..................: 39 GB   319 MB/s
     data_sent......................: 529 MB  4.4 MB/s
     http_req_blocked...............: avg=2.46µs  min=781ns   med=1.9µs   max=4.02ms   p(90)=3.16µs  p(95)=3.87µs   p(99.9)=25.95µs
     http_req_connecting............: avg=209ns   min=0s      med=0s      max=3.98ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.42ms min=8.25ms  med=13ms    max=267.33ms p(90)=16.35ms p(95)=17.59ms  p(99.9)=24.84ms
       { expected_response:true }...: avg=13.42ms min=8.25ms  med=13ms    max=267.33ms p(90)=16.35ms p(95)=17.59ms  p(99.9)=24.84ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 440442
     http_req_receiving.............: avg=71.4µs  min=23.71µs med=43.09µs max=164.83ms p(90)=89.26µs p(95)=169.34µs p(99.9)=1.73ms 
     http_req_sending...............: avg=31.52µs min=4.28µs  med=8.24µs  max=133.59ms p(90)=16.66µs p(95)=95µs     p(99.9)=1.76ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.32ms min=8.19ms  med=12.91ms max=258.66ms p(90)=16.23ms p(95)=17.47ms  p(99.9)=24.61ms
     http_reqs......................: 440442  3641.646184/s
     iteration_duration.............: avg=13.61ms min=8.39ms  med=13.19ms max=286.65ms p(90)=16.54ms p(95)=17.78ms  p(99.9)=25.04ms
     iterations.....................: 440342  3640.819368/s
     success_rate...................: 100.00% ✓ 440342      ✗ 0     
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

     checks.........................: 100.00% ✓ 1320009     ✗ 0     
     data_received..................: 39 GB   318 MB/s
     data_sent......................: 529 MB  4.4 MB/s
     http_req_blocked...............: avg=2.59µs  min=811ns   med=1.87µs  max=7.31ms   p(90)=3.02µs  p(95)=3.65µs   p(99.9)=25.25µs
     http_req_connecting............: avg=384ns   min=0s      med=0s      max=7.17ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.44ms min=8.18ms  med=13.03ms max=284.47ms p(90)=16.38ms p(95)=17.61ms  p(99.9)=25.35ms
       { expected_response:true }...: avg=13.44ms min=8.18ms  med=13.03ms max=284.47ms p(90)=16.38ms p(95)=17.61ms  p(99.9)=25.35ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 440103
     http_req_receiving.............: avg=66.75µs min=23.22µs med=42.25µs max=68.24ms  p(90)=86.95µs p(95)=170.44µs p(99.9)=1.67ms 
     http_req_sending...............: avg=31.22µs min=4.31µs  med=8.01µs  max=111.32ms p(90)=15.17µs p(95)=93.94µs  p(99.9)=1.81ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.34ms min=8.13ms  med=12.94ms max=276.43ms p(90)=16.27ms p(95)=17.49ms  p(99.9)=24.97ms
     http_reqs......................: 440103  3638.741471/s
     iteration_duration.............: avg=13.62ms min=8.32ms  med=13.21ms max=299.9ms  p(90)=16.56ms p(95)=17.8ms   p(99.9)=25.58ms
     iterations.....................: 440003  3637.914678/s
     success_rate...................: 100.00% ✓ 440003      ✗ 0     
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

     checks.........................: 100.00% ✓ 589500      ✗ 0     
     data_received..................: 17 GB   141 MB/s
     data_sent......................: 236 MB  1.9 MB/s
     http_req_blocked...............: avg=2.94µs  min=871ns   med=2.12µs  max=3.94ms   p(90)=3.61µs  p(95)=4.34µs   p(99.9)=28.49µs 
     http_req_connecting............: avg=514ns   min=0s      med=0s      max=3.9ms    p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=30.32ms min=18.06ms med=29.87ms max=293.76ms p(90)=35.08ms p(95)=36.94ms  p(99.9)=49.87ms 
       { expected_response:true }...: avg=30.32ms min=18.06ms med=29.87ms max=293.76ms p(90)=35.08ms p(95)=36.94ms  p(99.9)=49.87ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 196600
     http_req_receiving.............: avg=68.35µs min=24.62µs med=54.92µs max=169.26ms p(90)=90.32µs p(95)=108.28µs p(99.9)=857.44µs
     http_req_sending...............: avg=20µs    min=4.49µs  med=9.54µs  max=175.74ms p(90)=15.22µs p(95)=19.23µs  p(99.9)=735.09µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=30.23ms min=17.91ms med=29.78ms max=278.47ms p(90)=34.99ms p(95)=36.85ms  p(99.9)=49.69ms 
     http_reqs......................: 196600  1612.577673/s
     iteration_duration.............: avg=30.52ms min=19.49ms med=30.06ms max=308.84ms p(90)=35.27ms p(95)=37.13ms  p(99.9)=50.4ms  
     iterations.....................: 196500  1611.75744/s
     success_rate...................: 100.00% ✓ 196500      ✗ 0     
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

     checks.........................: 100.00% ✓ 575646     ✗ 0     
     data_received..................: 17 GB   138 MB/s
     data_sent......................: 231 MB  1.9 MB/s
     http_req_blocked...............: avg=3.82µs  min=982ns   med=2.92µs  max=7.23ms   p(90)=5.05µs   p(95)=5.99µs   p(99.9)=43.2µs 
     http_req_connecting............: avg=388ns   min=0s      med=0s      max=3.91ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=31ms    min=17.44ms med=30.65ms max=298.74ms p(90)=35.95ms  p(95)=37.48ms  p(99.9)=45.69ms
       { expected_response:true }...: avg=31ms    min=17.44ms med=30.65ms max=298.74ms p(90)=35.95ms  p(95)=37.48ms  p(99.9)=45.69ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 191982
     http_req_receiving.............: avg=85.9µs  min=26.49µs med=60.17µs max=169.5ms  p(90)=119.34µs p(95)=160.65µs p(99.9)=1.31ms 
     http_req_sending...............: avg=31.83µs min=4.46µs  med=11.15µs max=165.24ms p(90)=22.49µs  p(95)=37.3µs   p(99.9)=1.36ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=30.88ms min=17.34ms med=30.54ms max=292.23ms p(90)=35.84ms  p(95)=37.37ms  p(99.9)=45.44ms
     http_reqs......................: 191982  1574.94362/s
     iteration_duration.............: avg=31.25ms min=20.04ms med=30.89ms max=310.78ms p(90)=36.18ms  p(95)=37.7ms   p(99.9)=45.9ms 
     iterations.....................: 191882  1574.12326/s
     success_rate...................: 100.00% ✓ 191882     ✗ 0     
     vus............................: 50      min=0        max=50  
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 510528      ✗ 0     
     data_received..................: 15 GB   122 MB/s
     data_sent......................: 205 MB  1.7 MB/s
     http_req_blocked...............: avg=3.32µs  min=972ns   med=2.45µs  max=4.08ms   p(90)=3.98µs   p(95)=4.71µs   p(99.9)=35.5µs  
     http_req_connecting............: avg=559ns   min=0s      med=0s      max=4.03ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=35.04ms min=17.8ms  med=34.38ms max=298.99ms p(90)=42.33ms  p(95)=44.83ms  p(99.9)=57.24ms 
       { expected_response:true }...: avg=35.04ms min=17.8ms  med=34.38ms max=298.99ms p(90)=42.33ms  p(95)=44.83ms  p(99.9)=57.24ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 170276
     http_req_receiving.............: avg=72.53µs min=25.49µs med=60.62µs max=74.65ms  p(90)=100.11µs p(95)=119.09µs p(99.9)=712.91µs
     http_req_sending...............: avg=21.85µs min=4.39µs  med=10.57µs max=98.74ms  p(90)=16.72µs  p(95)=20.51µs  p(99.9)=760.97µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=34.94ms min=17.69ms med=34.29ms max=285.54ms p(90)=42.24ms  p(95)=44.73ms  p(99.9)=57.09ms 
     http_reqs......................: 170276  1396.371676/s
     iteration_duration.............: avg=35.25ms min=20.61ms med=34.58ms max=305.44ms p(90)=42.53ms  p(95)=45.02ms  p(99.9)=57.55ms 
     iterations.....................: 170176  1395.551613/s
     success_rate...................: 100.00% ✓ 170176      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 359907     ✗ 0     
     data_received..................: 11 GB   86 MB/s
     data_sent......................: 144 MB  1.2 MB/s
     http_req_blocked...............: avg=4.06µs  min=1.13µs  med=2.94µs  max=4.3ms    p(90)=4.43µs  p(95)=5.12µs   p(99.9)=36.98µs 
     http_req_connecting............: avg=839ns   min=0s      med=0s      max=4.25ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=49.76ms min=18.56ms med=42.93ms max=315.81ms p(90)=75.25ms p(95)=91.67ms  p(99.9)=142.37ms
       { expected_response:true }...: avg=49.76ms min=18.56ms med=42.93ms max=315.81ms p(90)=75.25ms p(95)=91.67ms  p(99.9)=142.37ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 120069
     http_req_receiving.............: avg=78.52µs min=28.75µs med=65.4µs  max=114.99ms p(90)=98.72µs p(95)=112.28µs p(99.9)=823.03µs
     http_req_sending...............: avg=21.52µs min=5.25µs  med=12.77µs max=78.61ms  p(90)=18.84µs p(95)=21.49µs  p(99.9)=706.91µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=49.66ms min=18.47ms med=42.83ms max=315.47ms p(90)=75.14ms p(95)=91.55ms  p(99.9)=142.11ms
     http_reqs......................: 120069  983.985975/s
     iteration_duration.............: avg=50ms    min=24.12ms med=43.14ms max=326.16ms p(90)=75.49ms p(95)=91.9ms   p(99.9)=143.04ms
     iterations.....................: 119969  983.166458/s
     success_rate...................: 100.00% ✓ 119969     ✗ 0     
     vus............................: 43      min=0        max=50  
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

     checks.........................: 100.00% ✓ 204876     ✗ 0    
     data_received..................: 6.0 GB  49 MB/s
     data_sent......................: 82 MB   672 kB/s
     http_req_blocked...............: avg=4.78µs  min=1.17µs  med=3.13µs  max=4.24ms   p(90)=4.7µs    p(95)=5.34µs   p(99.9)=47.13µs 
     http_req_connecting............: avg=1.41µs  min=0s      med=0s      max=4.2ms    p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.51ms min=19.57ms med=86.71ms max=323.39ms p(90)=104.41ms p(95)=110.05ms p(99.9)=134.6ms 
       { expected_response:true }...: avg=87.51ms min=19.57ms med=86.71ms max=323.39ms p(90)=104.41ms p(95)=110.05ms p(99.9)=134.6ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 68392
     http_req_receiving.............: avg=78.91µs min=27.51µs med=72.6µs  max=76.25ms  p(90)=105.37µs p(95)=117.71µs p(99.9)=590.82µs
     http_req_sending...............: avg=22.27µs min=4.87µs  med=14µs    max=106.13ms p(90)=19.9µs   p(95)=22.11µs  p(99.9)=560.59µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.41ms min=19.44ms med=86.61ms max=322.92ms p(90)=104.31ms p(95)=109.95ms p(99.9)=133.97ms
     http_reqs......................: 68392   559.795792/s
     iteration_duration.............: avg=87.86ms min=27.07ms med=86.98ms max=344.99ms p(90)=104.67ms p(95)=110.31ms p(99.9)=135.95ms
     iterations.....................: 68292   558.977281/s
     success_rate...................: 100.00% ✓ 68292      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.6b24a116)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 182895     ✗ 0    
     data_received..................: 5.3 GB  44 MB/s
     data_sent......................: 73 MB   600 kB/s
     http_req_blocked...............: avg=4.77µs  min=1.12µs  med=2.89µs  max=3.65ms   p(90)=4.35µs   p(95)=4.94µs   p(99.9)=45.81µs 
     http_req_connecting............: avg=1.63µs  min=0s      med=0s      max=3.61ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=98.07ms min=20.05ms med=97.03ms max=358.69ms p(90)=119.64ms p(95)=126.18ms p(99.9)=160.27ms
       { expected_response:true }...: avg=98.07ms min=20.05ms med=97.03ms max=358.69ms p(90)=119.64ms p(95)=126.18ms p(99.9)=160.27ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61065
     http_req_receiving.............: avg=80.1µs  min=27.45µs med=66.57µs max=120.31ms p(90)=99.29µs  p(95)=111.82µs p(99.9)=561.25µs
     http_req_sending...............: avg=30.65µs min=5.18µs  med=13.26µs max=244.7ms  p(90)=19.02µs  p(95)=21.14µs  p(99.9)=543.68µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=97.96ms min=19.95ms med=96.94ms max=343ms    p(90)=119.54ms p(95)=126.08ms p(99.9)=158.5ms 
     http_reqs......................: 61065   499.560577/s
     iteration_duration.............: avg=98.43ms min=27.87ms med=97.28ms max=362.9ms  p(90)=119.88ms p(95)=126.42ms p(99.9)=161.43ms
     iterations.....................: 60965   498.742497/s
     success_rate...................: 100.00% ✓ 60965      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 132279     ✗ 0    
     data_received..................: 3.9 GB  32 MB/s
     data_sent......................: 53 MB   434 kB/s
     http_req_blocked...............: avg=7.88µs   min=1.02µs  med=2.42µs   max=8.68ms   p(90)=3.93µs   p(95)=4.48µs   p(99.9)=1.8ms   
     http_req_connecting............: avg=5.05µs   min=0s      med=0s       max=8.48ms   p(90)=0s       p(95)=0s       p(99.9)=1.59ms  
     http_req_duration..............: avg=135.67ms min=18.04ms med=131.49ms max=359.07ms p(90)=151.93ms p(95)=166.05ms p(99.9)=330.88ms
       { expected_response:true }...: avg=135.67ms min=18.04ms med=131.49ms max=359.07ms p(90)=151.93ms p(95)=166.05ms p(99.9)=330.88ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 44193
     http_req_receiving.............: avg=75.5µs   min=27.78µs med=64.58µs  max=59.96ms  p(90)=99.49µs  p(95)=112.21µs p(99.9)=649.19µs
     http_req_sending...............: avg=25.24µs  min=4.69µs  med=11.88µs  max=91.05ms  p(90)=17.52µs  p(95)=19.34µs  p(99.9)=605.62µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=135.57ms min=17.93ms med=131.4ms  max=358.97ms p(90)=151.83ms p(95)=165.86ms p(99.9)=330.75ms
     http_reqs......................: 44193   361.794536/s
     iteration_duration.............: avg=136.17ms min=39.59ms med=131.73ms max=359.33ms p(90)=152.17ms p(95)=166.36ms p(99.9)=331.79ms
     iterations.....................: 44093   360.975866/s
     success_rate...................: 100.00% ✓ 44093      ✗ 0    
     vus............................: 45      min=0        max=50 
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

     checks.........................: 100.00% ✓ 99399      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   326 kB/s
     http_req_blocked...............: avg=6.46µs   min=1.23µs  med=3.43µs   max=4.15ms   p(90)=4.82µs   p(95)=5.39µs   p(99.9)=1.25ms  
     http_req_connecting............: avg=2.8µs    min=0s      med=0s       max=4.11ms   p(90)=0s       p(95)=0s       p(99.9)=1.23ms  
     http_req_duration..............: avg=180.43ms min=22.75ms med=179.89ms max=382.82ms p(90)=187.66ms p(95)=192.06ms p(99.9)=262ms   
       { expected_response:true }...: avg=180.43ms min=22.75ms med=179.89ms max=382.82ms p(90)=187.66ms p(95)=192.06ms p(99.9)=262ms   
     http_req_failed................: 0.00%   ✓ 0          ✗ 33233
     http_req_receiving.............: avg=92.51µs  min=30.72µs med=84.37µs  max=91.21ms  p(90)=115.39µs p(95)=126.3µs  p(99.9)=580.28µs
     http_req_sending...............: avg=27.8µs   min=5.97µs  med=16.59µs  max=87.53ms  p(90)=21.32µs  p(95)=23.24µs  p(99.9)=556.99µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=180.31ms min=22.63ms med=179.78ms max=381.76ms p(90)=187.55ms p(95)=191.95ms p(99.9)=261.88ms
     http_reqs......................: 33233   271.103014/s
     iteration_duration.............: avg=181.2ms  min=40.56ms med=180.17ms max=390.17ms p(90)=187.95ms p(95)=192.44ms p(99.9)=263.15ms
     iterations.....................: 33133   270.287249/s
     success_rate...................: 100.00% ✓ 33133      ✗ 0    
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

