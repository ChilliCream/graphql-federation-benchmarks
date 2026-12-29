## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-fed-aot-11 | 16.8.3 | 6,020 | 6,048 | 5,901 | 1.1% | 77 MB | 13.1 KB |  |
| fusion-aot-11 | 16.8.3 | 6,019 | 6,066 | 6,001 | 0.5% | 87 MB | 14.7 KB |  |
| fusion-fed-net-11 | 16.8.3 | 6,012 | 6,015 | 5,990 | 0.2% | 334 MB | 56.8 KB |  |
| nitro-router | 16.8.3 | 6,011 | 6,042 | 5,977 | 0.4% | 106 MB | 18.1 KB |  |
| nitro-router-fed | 16.8.3 | 5,990 | 5,997 | 5,959 | 0.3% | 100 MB | 17.1 KB |  |
| fusion-net-11 | 16.8.3 | 5,938 | 5,948 | 5,874 | 0.5% | 353 MB | 60.8 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,542 | 5,543 | 5,516 | 0.2% | 2,309 MB | 426.7 KB |  |
| hive-router | v0.3.27 | 5,365 | 5,378 | 5,355 | 0.2% | 83 MB | 15.8 KB |  |
| hive-router-nightly | v0.6.2-nightly.790a87bd | 5,354 | 5,377 | 5,346 | 0.3% | 83 MB | 15.9 KB |  |
| grafbase | 0.53.5 | 2,072 | 2,077 | 2,063 | 0.3% | 101 MB | 50.1 KB |  |
| caliban | 3.2.1 | 1,726 | 1,735 | 1,695 | 0.9% | 6,867 MB | 4,074.1 KB |  |
| cosmo | 0.382.0 | 1,528 | 1,529 | 1,526 | 0.1% | 179 MB | 119.9 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,040 | 1,044 | 1,036 | 0.3% | 2,515 MB | 2,476.2 KB |  |
| apollo-router | v2.19.2 | 559 | 560 | 559 | 0.1% | 179 MB | 327.6 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.f5a9ce3e | 545 | 545 | 543 | 0.2% | 171 MB | 322.1 KB |  |
| hive-gateway | 3.3.0 | 396 | 400 | 394 | 0.6% | 3,029 MB | 7,831.3 KB |  |
| apollo-gateway | 2.14.5 | 278 | 279 | 277 | 0.3% | 2,075 MB | 7,644.8 KB |  |


### Details

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2168862     ✗ 0     
     data_received..................: 63 GB   527 MB/s
     data_sent......................: 869 MB  7.2 MB/s
     http_req_blocked...............: avg=2.48µs   min=772ns    med=1.93µs  max=12.65ms  p(90)=2.93µs  p(95)=3.5µs    p(99.9)=27.53µs
     http_req_connecting............: avg=129ns    min=0s       med=0s      max=3.6ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.09ms   min=653.3µs  med=7.13ms  max=270.4ms  p(90)=13.66ms p(95)=16.86ms  p(99.9)=29.77ms
       { expected_response:true }...: avg=8.09ms   min=653.3µs  med=7.13ms  max=270.4ms  p(90)=13.66ms p(95)=16.86ms  p(99.9)=29.77ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 723054
     http_req_receiving.............: avg=105.35µs min=24.66µs  med=46.83µs max=54.81ms  p(90)=83.28µs p(95)=177.51µs p(99.9)=8.03ms 
     http_req_sending...............: avg=45.34µs  min=4.33µs   med=8.16µs  max=131.94ms p(90)=12.87µs p(95)=90.52µs  p(99.9)=6.03ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.94ms   min=592.09µs med=7.02ms  max=269.9ms  p(90)=13.38ms p(95)=16.53ms  p(99.9)=29.03ms
     http_reqs......................: 723054  6020.941939/s
     iteration_duration.............: avg=8.28ms   min=895.08µs med=7.32ms  max=295.03ms p(90)=13.87ms p(95)=17.09ms  p(99.9)=30.13ms
     iterations.....................: 722954  6020.109229/s
     success_rate...................: 100.00% ✓ 722954      ✗ 0     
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

     checks.........................: 100.00% ✓ 2168487     ✗ 0     
     data_received..................: 63 GB   527 MB/s
     data_sent......................: 869 MB  7.2 MB/s
     http_req_blocked...............: avg=2.8µs    min=811ns    med=2.22µs  max=9.41ms   p(90)=3.28µs  p(95)=3.86µs   p(99.9)=30.7µs 
     http_req_connecting............: avg=125ns    min=0s       med=0s      max=4.07ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.09ms   min=636.01µs med=7.13ms  max=245.52ms p(90)=13.83ms p(95)=17.02ms  p(99.9)=29.69ms
       { expected_response:true }...: avg=8.09ms   min=636.01µs med=7.13ms  max=245.52ms p(90)=13.83ms p(95)=17.02ms  p(99.9)=29.69ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 722929
     http_req_receiving.............: avg=103.95µs min=24.72µs  med=45.59µs max=173.37ms p(90)=83.32µs p(95)=183.49µs p(99.9)=7.89ms 
     http_req_sending...............: avg=44.79µs  min=4.39µs   med=8.24µs  max=63.03ms  p(90)=13.12µs p(95)=93.17µs  p(99.9)=5.68ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.94ms   min=584.68µs med=7.02ms  max=244.56ms p(90)=13.55ms p(95)=16.68ms  p(99.9)=29.24ms
     http_reqs......................: 722929  6019.830276/s
     iteration_duration.............: avg=8.29ms   min=909.06µs med=7.32ms  max=343.17ms p(90)=14.04ms p(95)=17.25ms  p(99.9)=30.04ms
     iterations.....................: 722829  6018.997576/s
     success_rate...................: 100.00% ✓ 722829      ✗ 0     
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

     checks.........................: 100.00% ✓ 2165934     ✗ 0     
     data_received..................: 63 GB   526 MB/s
     data_sent......................: 868 MB  7.2 MB/s
     http_req_blocked...............: avg=2.4µs    min=752ns    med=1.85µs  max=6.17ms   p(90)=2.85µs  p(95)=3.43µs  p(99.9)=26.03µs
     http_req_connecting............: avg=123ns    min=0s       med=0s      max=3.48ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=8.1ms    min=613.38µs med=7.17ms  max=265.33ms p(90)=13.67ms p(95)=16.76ms p(99.9)=29.02ms
       { expected_response:true }...: avg=8.1ms    min=613.38µs med=7.17ms  max=265.33ms p(90)=13.67ms p(95)=16.76ms p(99.9)=29.02ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 722078
     http_req_receiving.............: avg=107.27µs min=23.42µs  med=47.09µs max=247.43ms p(90)=84.81µs p(95)=179.9µs p(99.9)=8.34ms 
     http_req_sending...............: avg=46.32µs  min=4.12µs   med=7.93µs  max=116.29ms p(90)=12.74µs p(95)=90.9µs  p(99.9)=6.12ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=7.95ms   min=556.4µs  med=7.05ms  max=256.78ms p(90)=13.39ms p(95)=16.4ms  p(99.9)=28.43ms
     http_reqs......................: 722078  6012.999253/s
     iteration_duration.............: avg=8.3ms    min=895.01µs med=7.35ms  max=275.15ms p(90)=13.88ms p(95)=16.98ms p(99.9)=29.33ms
     iterations.....................: 721978  6012.166517/s
     success_rate...................: 100.00% ✓ 721978      ✗ 0     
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

     checks.........................: 100.00% ✓ 2165385     ✗ 0     
     data_received..................: 63 GB   526 MB/s
     data_sent......................: 868 MB  7.2 MB/s
     http_req_blocked...............: avg=2.89µs   min=831ns    med=2.18µs  max=10.44ms  p(90)=3.25µs  p(95)=3.84µs  p(99.9)=31.43µs
     http_req_connecting............: avg=243ns    min=0s       med=0s      max=10.41ms  p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=8.1ms    min=621.87µs med=7.13ms  max=277.9ms  p(90)=13.77ms p(95)=17.03ms p(99.9)=30.21ms
       { expected_response:true }...: avg=8.1ms    min=621.87µs med=7.13ms  max=277.9ms  p(90)=13.77ms p(95)=17.03ms p(99.9)=30.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 721895
     http_req_receiving.............: avg=105.27µs min=23.64µs  med=46.19µs max=140.79ms p(90)=84.11µs p(95)=182.6µs p(99.9)=7.88ms 
     http_req_sending...............: avg=45.89µs  min=4.17µs   med=8.09µs  max=99.51ms  p(90)=13µs    p(95)=93.34µs p(99.9)=5.85ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=7.95ms   min=579.17µs med=7.02ms  max=276.15ms p(90)=13.49ms p(95)=16.69ms p(99.9)=29.47ms
     http_reqs......................: 721895  6011.476627/s
     iteration_duration.............: avg=8.3ms    min=875.15µs med=7.32ms  max=286.15ms p(90)=13.98ms p(95)=17.26ms p(99.9)=30.5ms 
     iterations.....................: 721795  6010.643891/s
     success_rate...................: 100.00% ✓ 721795      ✗ 0     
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

     checks.........................: 100.00% ✓ 2157870     ✗ 0     
     data_received..................: 63 GB   524 MB/s
     data_sent......................: 865 MB  7.2 MB/s
     http_req_blocked...............: avg=2.45µs   min=762ns    med=1.89µs  max=8.74ms   p(90)=2.83µs  p(95)=3.36µs   p(99.9)=26.54µs
     http_req_connecting............: avg=132ns    min=0s       med=0s      max=3.72ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.13ms   min=660.73µs med=7.19ms  max=266.38ms p(90)=13.68ms p(95)=16.82ms  p(99.9)=29.56ms
       { expected_response:true }...: avg=8.13ms   min=660.73µs med=7.19ms  max=266.38ms p(90)=13.68ms p(95)=16.82ms  p(99.9)=29.56ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 719390
     http_req_receiving.............: avg=104.23µs min=25.59µs  med=46.68µs max=173.62ms p(90)=83.27µs p(95)=177.88µs p(99.9)=8.03ms 
     http_req_sending...............: avg=45.13µs  min=4.38µs   med=8.03µs  max=122.89ms p(90)=12.81µs p(95)=90.18µs  p(99.9)=5.91ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.98ms   min=593.82µs med=7.08ms  max=266.14ms p(90)=13.41ms p(95)=16.5ms   p(99.9)=28.93ms
     http_reqs......................: 719390  5990.284306/s
     iteration_duration.............: avg=8.33ms   min=847.34µs med=7.38ms  max=281.43ms p(90)=13.89ms p(95)=17.04ms  p(99.9)=29.89ms
     iterations.....................: 719290  5989.451617/s
     success_rate...................: 100.00% ✓ 719290      ✗ 0     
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

     checks.........................: 100.00% ✓ 2139243     ✗ 0     
     data_received..................: 62 GB   520 MB/s
     data_sent......................: 857 MB  7.1 MB/s
     http_req_blocked...............: avg=2.81µs   min=852ns    med=2.24µs  max=10.25ms  p(90)=3.33µs  p(95)=3.95µs   p(99.9)=28.11µs
     http_req_connecting............: avg=138ns    min=0s       med=0s      max=4.49ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.2ms    min=625.09µs med=7.24ms  max=264.44ms p(90)=14.03ms p(95)=17.16ms  p(99.9)=30.23ms
       { expected_response:true }...: avg=8.2ms    min=625.09µs med=7.24ms  max=264.44ms p(90)=14.03ms p(95)=17.16ms  p(99.9)=30.23ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 713181
     http_req_receiving.............: avg=109.49µs min=24.98µs  med=48.24µs max=129.01ms p(90)=85.7µs  p(95)=187.73µs p(99.9)=8.38ms 
     http_req_sending...............: avg=46.55µs  min=3.95µs   med=8.15µs  max=49.16ms  p(90)=13.06µs p(95)=93.3µs   p(99.9)=6.24ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.04ms   min=575.74µs med=7.12ms  max=257.76ms p(90)=13.74ms p(95)=16.81ms  p(99.9)=29.62ms
     http_reqs......................: 713181  5938.797047/s
     iteration_duration.............: avg=8.4ms    min=832.38µs med=7.43ms  max=283.96ms p(90)=14.24ms p(95)=17.39ms  p(99.9)=30.51ms
     iterations.....................: 713081  5937.964328/s
     success_rate...................: 100.00% ✓ 713081      ✗ 0     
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

     checks.........................: 100.00% ✓ 1996698     ✗ 0     
     data_received..................: 58 GB   485 MB/s
     data_sent......................: 800 MB  6.7 MB/s
     http_req_blocked...............: avg=3.27µs   min=872ns    med=2.38µs  max=8.64ms   p(90)=3.65µs  p(95)=4.32µs   p(99.9)=35.28µs
     http_req_connecting............: avg=389ns    min=0s       med=0s      max=8.58ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.8ms    min=667µs    med=7.68ms  max=283.54ms p(90)=14.79ms p(95)=18.51ms  p(99.9)=31.91ms
       { expected_response:true }...: avg=8.8ms    min=667µs    med=7.68ms  max=283.54ms p(90)=14.79ms p(95)=18.51ms  p(99.9)=31.91ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 665666
     http_req_receiving.............: avg=113.96µs min=24.47µs  med=47.84µs max=49.92ms  p(90)=92.09µs p(95)=209.38µs p(99.9)=8.19ms 
     http_req_sending...............: avg=47.62µs  min=4.52µs   med=8.88µs  max=222.2ms  p(90)=15.01µs p(95)=107.41µs p(99.9)=5.73ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.63ms   min=600.9µs  med=7.55ms  max=281.26ms p(90)=14.49ms p(95)=18.17ms  p(99.9)=31.38ms
     http_reqs......................: 665666  5542.916264/s
     iteration_duration.............: avg=9ms      min=895.58µs med=7.87ms  max=298.1ms  p(90)=15.01ms p(95)=18.75ms  p(99.9)=32.28ms
     iterations.....................: 665566  5542.083577/s
     success_rate...................: 100.00% ✓ 665566      ✗ 0     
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

     checks.........................: 100.00% ✓ 1932900     ✗ 0     
     data_received..................: 56 GB   469 MB/s
     data_sent......................: 775 MB  6.4 MB/s
     http_req_blocked...............: avg=4.02µs  min=771ns    med=1.93µs  max=52.79ms  p(90)=3.12µs  p(95)=3.74µs   p(99.9)=27.34µs
     http_req_connecting............: avg=1.62µs  min=0s       med=0s      max=52.77ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.1ms   min=768.21µs med=8.29ms  max=221.48ms p(90)=13.82ms p(95)=17.27ms  p(99.9)=28.53ms
       { expected_response:true }...: avg=9.1ms   min=768.21µs med=8.29ms  max=221.48ms p(90)=13.82ms p(95)=17.27ms  p(99.9)=28.53ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 644400
     http_req_receiving.............: avg=93.02µs min=24.47µs  med=46.86µs max=96.25ms  p(90)=88.52µs p(95)=188.15µs p(99.9)=6.29ms 
     http_req_sending...............: avg=43.56µs min=4.39µs   med=8.15µs  max=141.12ms p(90)=13.94µs p(95)=100.12µs p(99.9)=5.1ms  
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.96ms  min=685.08µs med=8.19ms  max=221.08ms p(90)=13.54ms p(95)=16.98ms  p(99.9)=27.98ms
     http_reqs......................: 644400  5365.525157/s
     iteration_duration.............: avg=9.3ms   min=1.17ms   med=8.47ms  max=291.9ms  p(90)=14.04ms p(95)=17.5ms   p(99.9)=28.87ms
     iterations.....................: 644300  5364.692518/s
     success_rate...................: 100.00% ✓ 644300      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.2-nightly.790a87bd)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1928901     ✗ 0     
     data_received..................: 56 GB   468 MB/s
     data_sent......................: 773 MB  6.4 MB/s
     http_req_blocked...............: avg=2.46µs  min=761ns    med=1.9µs  max=14.8ms   p(90)=3.03µs  p(95)=3.62µs   p(99.9)=27.15µs
     http_req_connecting............: avg=161ns   min=0s       med=0s     max=4.35ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.12ms  min=775µs    med=8.32ms max=285.03ms p(90)=13.77ms p(95)=17.24ms  p(99.9)=28.2ms 
       { expected_response:true }...: avg=9.12ms  min=775µs    med=8.32ms max=285.03ms p(90)=13.77ms p(95)=17.24ms  p(99.9)=28.2ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 643067
     http_req_receiving.............: avg=90.74µs min=23.12µs  med=46.1µs max=54.54ms  p(90)=88.58µs p(95)=189.07µs p(99.9)=6.06ms 
     http_req_sending...............: avg=40.95µs min=4.35µs   med=8.01µs max=141.36ms p(90)=13.98µs p(95)=100.82µs p(99.9)=4.72ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.99ms  min=696.71µs med=8.23ms max=284.82ms p(90)=13.5ms  p(95)=16.93ms  p(99.9)=27.75ms
     http_reqs......................: 643067  5354.117418/s
     iteration_duration.............: avg=9.32ms  min=1.26ms   med=8.5ms  max=307.28ms p(90)=13.99ms p(95)=17.46ms  p(99.9)=28.47ms
     iterations.....................: 642967  5353.284827/s
     success_rate...................: 100.00% ✓ 642967      ✗ 0     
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

     checks.........................: 100.00% ✓ 747216      ✗ 0     
     data_received..................: 22 GB   182 MB/s
     data_sent......................: 299 MB  2.5 MB/s
     http_req_blocked...............: avg=3.83µs  min=931ns   med=2.37µs  max=7.61ms   p(90)=4.36µs   p(95)=5.32µs   p(99.9)=40.25µs
     http_req_connecting............: avg=924ns   min=0s      med=0s      max=7.4ms    p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=23.85ms min=1.57ms  med=23.61ms max=273.45ms p(90)=28.68ms  p(95)=30.38ms  p(99.9)=39.9ms 
       { expected_response:true }...: avg=23.85ms min=1.57ms  med=23.61ms max=273.45ms p(90)=28.68ms  p(95)=30.38ms  p(99.9)=39.9ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 249172
     http_req_receiving.............: avg=80.28µs min=26.66µs med=57.52µs max=156.36ms p(90)=110.83µs p(95)=151.63µs p(99.9)=1.26ms 
     http_req_sending...............: avg=32.85µs min=4.54µs  med=10.4µs  max=141.18ms p(90)=21.57µs  p(95)=76.84µs  p(99.9)=1.3ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=23.74ms min=1.52ms  med=23.5ms  max=250.54ms p(90)=28.57ms  p(95)=30.25ms  p(99.9)=39.72ms
     http_reqs......................: 249172  2072.625908/s
     iteration_duration.............: avg=24.08ms min=7.89ms  med=23.81ms max=287.17ms p(90)=28.9ms   p(95)=30.6ms   p(99.9)=40.22ms
     iterations.....................: 249072  2071.794102/s
     success_rate...................: 100.00% ✓ 249072      ✗ 0     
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

     checks.........................: 100.00% ✓ 622824      ✗ 0     
     data_received..................: 18 GB   151 MB/s
     data_sent......................: 250 MB  2.1 MB/s
     http_req_blocked...............: avg=2.89µs  min=832ns   med=2.18µs  max=3.99ms   p(90)=3.5µs   p(95)=4.15µs   p(99.9)=23.45µs 
     http_req_connecting............: avg=440ns   min=0s      med=0s      max=3.94ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=28.68ms min=1.83ms  med=27.89ms max=297.31ms p(90)=40.53ms p(95)=44.69ms  p(99.9)=66.35ms 
       { expected_response:true }...: avg=28.68ms min=1.83ms  med=27.89ms max=297.31ms p(90)=40.53ms p(95)=44.69ms  p(99.9)=66.35ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 207708
     http_req_receiving.............: avg=67.23µs min=27.05µs med=55.31µs max=130.71ms p(90)=87.73µs p(95)=102.66µs p(99.9)=884.63µs
     http_req_sending...............: avg=20.84µs min=4.88µs  med=10.18µs max=154.3ms  p(90)=15.07µs p(95)=18.65µs  p(99.9)=760.27µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.59ms min=1.78ms  med=27.81ms max=296.81ms p(90)=40.44ms p(95)=44.6ms   p(99.9)=66.23ms 
     http_reqs......................: 207708  1726.842664/s
     iteration_duration.............: avg=28.89ms min=4.6ms   med=28.08ms max=316.65ms p(90)=40.72ms p(95)=44.87ms  p(99.9)=66.87ms 
     iterations.....................: 207608  1726.011285/s
     success_rate...................: 100.00% ✓ 207608      ✗ 0     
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

     checks.........................: 100.00% ✓ 551064      ✗ 0     
     data_received..................: 16 GB   134 MB/s
     data_sent......................: 221 MB  1.8 MB/s
     http_req_blocked...............: avg=3.34µs  min=1.06µs  med=2.51µs  max=4.17ms   p(90)=3.95µs  p(95)=4.63µs  p(99.9)=35.42µs 
     http_req_connecting............: avg=528ns   min=0s      med=0s      max=4.13ms   p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=32.43ms min=1.85ms  med=31.56ms max=290.98ms p(90)=47.36ms p(95)=52.36ms p(99.9)=76.47ms 
       { expected_response:true }...: avg=32.43ms min=1.85ms  med=31.56ms max=290.98ms p(90)=47.36ms p(95)=52.36ms p(99.9)=76.47ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 183788
     http_req_receiving.............: avg=71.13µs min=26.14µs med=58.61µs max=111.39ms p(90)=93.65µs p(95)=108.8µs p(99.9)=728.47µs
     http_req_sending...............: avg=21.25µs min=4.77µs  med=10.71µs max=29.42ms  p(90)=16.61µs p(95)=20.73µs p(99.9)=781.92µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=32.34ms min=1.79ms  med=31.46ms max=283.89ms p(90)=47.27ms p(95)=52.28ms p(99.9)=76.32ms 
     http_reqs......................: 183788  1528.397191/s
     iteration_duration.............: avg=32.65ms min=4.05ms  med=31.75ms max=302.31ms p(90)=47.56ms p(95)=52.57ms p(99.9)=77.1ms  
     iterations.....................: 183688  1527.565582/s
     success_rate...................: 100.00% ✓ 183688      ✗ 0     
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

     checks.........................: 100.00% ✓ 375219      ✗ 0     
     data_received..................: 11 GB   91 MB/s
     data_sent......................: 150 MB  1.3 MB/s
     http_req_blocked...............: avg=4.35µs  min=851ns   med=2.17µs  max=8.31ms   p(90)=3.54µs  p(95)=4.15µs  p(99.9)=35.47µs 
     http_req_connecting............: avg=1.81µs  min=0s      med=0s      max=8.23ms   p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=47.72ms min=1.9ms   med=43.9ms  max=280.86ms p(90)=67.09ms p(95)=75.23ms p(99.9)=140.07ms
       { expected_response:true }...: avg=47.72ms min=1.9ms   med=43.9ms  max=280.86ms p(90)=67.09ms p(95)=75.23ms p(99.9)=140.07ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 125173
     http_req_receiving.............: avg=68.81µs min=27.19µs med=58.65µs max=99.43ms  p(90)=90.88µs p(95)=103.7µs p(99.9)=606.74µs
     http_req_sending...............: avg=19.81µs min=4.68µs  med=10.7µs  max=152.35ms p(90)=16.51µs p(95)=18.8µs  p(99.9)=674.61µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=47.63ms min=1.81ms  med=43.82ms max=278.15ms p(90)=67ms    p(95)=75.13ms p(99.9)=139.47ms
     http_reqs......................: 125173  1040.590369/s
     iteration_duration.............: avg=47.96ms min=10.88ms med=44.11ms max=294.36ms p(90)=67.3ms  p(95)=75.45ms p(99.9)=141.27ms
     iterations.....................: 125073  1039.759047/s
     success_rate...................: 100.00% ✓ 125073      ✗ 0     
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

     checks.........................: 100.00% ✓ 202008     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 81 MB   672 kB/s
     http_req_blocked...............: avg=4.31µs  min=1.01µs  med=2.84µs  max=3.34ms   p(90)=4.29µs   p(95)=4.85µs   p(99.9)=41.92µs 
     http_req_connecting............: avg=1.28µs  min=0s      med=0s      max=3.31ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=88.74ms min=4.08ms  med=88.19ms max=310.98ms p(90)=109.34ms p(95)=115.9ms  p(99.9)=149.7ms 
       { expected_response:true }...: avg=88.74ms min=4.08ms  med=88.19ms max=310.98ms p(90)=109.34ms p(95)=115.9ms  p(99.9)=149.7ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 67436
     http_req_receiving.............: avg=76.68µs min=27.32µs med=69.2µs  max=139.47ms p(90)=101.29µs p(95)=114.36µs p(99.9)=561.22µs
     http_req_sending...............: avg=23.85µs min=4.81µs  med=13.87µs max=162.59ms p(90)=19.44µs  p(95)=21.24µs  p(99.9)=538.51µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=88.64ms min=3.96ms  med=88.09ms max=310.46ms p(90)=109.25ms p(95)=115.81ms p(99.9)=148.08ms
     http_reqs......................: 67436   559.451223/s
     iteration_duration.............: avg=89.12ms min=19.96ms med=88.44ms max=327.35ms p(90)=109.58ms p(95)=116.15ms p(99.9)=151.14ms
     iterations.....................: 67336   558.621619/s
     success_rate...................: 100.00% ✓ 67336      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.f5a9ce3e)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 196833     ✗ 0    
     data_received..................: 5.7 GB  48 MB/s
     data_sent......................: 79 MB   655 kB/s
     http_req_blocked...............: avg=4.43µs   min=1.03µs  med=2.66µs  max=3.83ms   p(90)=4.04µs   p(95)=4.54µs   p(99.9)=41.63µs 
     http_req_connecting............: avg=1.56µs   min=0s      med=0s      max=3.79ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=91.09ms  min=3.99ms  med=89.89ms max=334.31ms p(90)=117.41ms p(95)=125.84ms p(99.9)=164.6ms 
       { expected_response:true }...: avg=91.09ms  min=3.99ms  med=89.89ms max=334.31ms p(90)=117.41ms p(95)=125.84ms p(99.9)=164.6ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 65711
     http_req_receiving.............: avg=131.09µs min=28.41µs med=67.55µs max=203.38ms p(90)=97.23µs  p(95)=109.52µs p(99.9)=631.56µs
     http_req_sending...............: avg=17.72µs  min=4.98µs  med=13.33µs max=84.54ms  p(90)=18.33µs  p(95)=19.87µs  p(99.9)=406.01µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=90.94ms  min=3.81ms  med=89.78ms max=183.37ms p(90)=117.31ms p(95)=125.73ms p(99.9)=159.39ms
     http_reqs......................: 65711   545.155819/s
     iteration_duration.............: avg=91.45ms  min=11.87ms med=90.13ms max=352.49ms p(90)=117.65ms p(95)=126.06ms p(99.9)=165.03ms
     iterations.....................: 65611   544.326193/s
     success_rate...................: 100.00% ✓ 65611      ✗ 0    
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

     checks.........................: 100.00% ✓ 143214     ✗ 0    
     data_received..................: 4.2 GB  35 MB/s
     data_sent......................: 57 MB   476 kB/s
     http_req_blocked...............: avg=4.89µs   min=902ns   med=2.54µs   max=3.82ms   p(90)=3.98µs   p(95)=4.55µs   p(99.9)=176.08µs
     http_req_connecting............: avg=2.09µs   min=0s      med=0s       max=3.77ms   p(90)=0s       p(95)=0s       p(99.9)=136.91µs
     http_req_duration..............: avg=125.25ms min=4.98ms  med=119.11ms max=322.89ms p(90)=143.2ms  p(95)=154.66ms p(99.9)=304.97ms
       { expected_response:true }...: avg=125.25ms min=4.98ms  med=119.11ms max=322.89ms p(90)=143.2ms  p(95)=154.66ms p(99.9)=304.97ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 47838
     http_req_receiving.............: avg=75.72µs  min=28.79µs med=68.31µs  max=12.05ms  p(90)=102.98µs p(95)=116.38µs p(99.9)=544.05µs
     http_req_sending...............: avg=21.55µs  min=5.07µs  med=12.95µs  max=94.25ms  p(90)=18.62µs  p(95)=20.4µs   p(99.9)=496.33µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=125.15ms min=4.87ms  med=119.02ms max=322.82ms p(90)=143.11ms p(95)=154.5ms  p(99.9)=304.9ms 
     http_reqs......................: 47838   396.178658/s
     iteration_duration.............: avg=125.73ms min=35.52ms med=119.37ms max=331.5ms  p(90)=143.44ms p(95)=154.96ms p(99.9)=305.47ms
     iterations.....................: 47738   395.350491/s
     success_rate...................: 100.00% ✓ 47738      ✗ 0    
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

     checks.........................: 100.00% ✓ 100674     ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   334 kB/s
     http_req_blocked...............: avg=8.09µs   min=1.24µs  med=3.38µs   max=7.24ms   p(90)=4.72µs   p(95)=5.31µs   p(99.9)=2.02ms  
     http_req_connecting............: avg=4.09µs   min=0s      med=0s       max=5.9ms    p(90)=0s       p(95)=0s       p(99.9)=1.97ms  
     http_req_duration..............: avg=178.1ms  min=7.36ms  med=171.71ms max=333.02ms p(90)=198.74ms p(95)=203.18ms p(99.9)=268.12ms
       { expected_response:true }...: avg=178.1ms  min=7.36ms  med=171.71ms max=333.02ms p(90)=198.74ms p(95)=203.18ms p(99.9)=268.12ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33658
     http_req_receiving.............: avg=88.76µs  min=31.96µs med=84.99µs  max=34.05ms  p(90)=114.64µs p(95)=125.71µs p(99.9)=467.58µs
     http_req_sending...............: avg=25.13µs  min=5.71µs  med=16.86µs  max=38.1ms   p(90)=21.31µs  p(95)=23.14µs  p(99.9)=1ms     
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=177.99ms min=7.26ms  med=171.6ms  max=321.88ms p(90)=198.64ms p(95)=203.08ms p(99.9)=268.02ms
     http_reqs......................: 33658   278.338873/s
     iteration_duration.............: avg=178.89ms min=77.53ms med=171.97ms max=342.05ms p(90)=199ms    p(95)=203.45ms p(99.9)=269.86ms
     iterations.....................: 33558   277.511911/s
     success_rate...................: 100.00% ✓ 33558      ✗ 0    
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

