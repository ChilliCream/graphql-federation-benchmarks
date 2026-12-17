## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.2 | 6,124 | 6,158 | 6,093 | 0.4% | 335 MB | 56.0 KB |  |
| nitro-router | 16.8.2 | 6,089 | 6,099 | 6,079 | 0.1% | 109 MB | 18.3 KB |  |
| fusion-aot-11 | 16.8.2 | 6,026 | 6,121 | 6,011 | 0.8% | 84 MB | 14.3 KB |  |
| nitro-router-fed | 16.8.2 | 6,026 | 6,041 | 5,936 | 0.7% | 108 MB | 18.3 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 5,961 | 5,995 | 5,910 | 0.6% | 77 MB | 13.2 KB |  |
| fusion-fed-net-11 | 16.8.2 | 5,911 | 5,919 | 5,877 | 0.3% | 344 MB | 59.6 KB |  |
| hive-router-nightly | v0.6.0-nightly.5a497df9 | 5,420 | 5,437 | 5,413 | 0.2% | 85 MB | 16.0 KB |  |
| hive-router | v0.3.27 | 5,288 | 5,294 | 5,244 | 0.4% | 83 MB | 16.1 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,242 | 5,263 | 5,228 | 0.3% | 2,302 MB | 449.8 KB |  |
| grafbase | 0.53.5 | 2,073 | 2,080 | 2,063 | 0.3% | 102 MB | 50.2 KB |  |
| caliban | 3.2.1 | 1,880 | 1,884 | 1,844 | 1.1% | 5,936 MB | 3,233.3 KB |  |
| cosmo | 0.382.0 | 1,548 | 1,548 | 1,540 | 0.2% | 174 MB | 115.2 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 1,000 | 1,000 | 996 | 0.2% | 2,298 MB | 2,353.6 KB |  |
| apollo-router | v2.19.2 | 512 | 513 | 511 | 0.2% | 179 MB | 357.3 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.a59c31d6 | 504 | 505 | 502 | 0.2% | 182 MB | 368.8 KB |  |
| hive-gateway | 3.1.0 | 366 | 367 | 365 | 0.2% | 3,065 MB | 8,576.3 KB |  |
| apollo-gateway | 2.14.5 | 272 | 273 | 271 | 0.3% | 2,054 MB | 7,733.6 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2206329     ✗ 0     
     data_received..................: 64 GB   536 MB/s
     data_sent......................: 884 MB  7.4 MB/s
     http_req_blocked...............: avg=2.61µs   min=811ns    med=1.88µs  max=35.55ms  p(90)=2.82µs  p(95)=3.35µs  p(99.9)=26.66µs
     http_req_connecting............: avg=327ns    min=0s       med=0s      max=35.51ms  p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=7.95ms   min=601.19µs med=7.02ms  max=256ms    p(90)=13.6ms  p(95)=16.67ms p(99.9)=29.01ms
       { expected_response:true }...: avg=7.95ms   min=601.19µs med=7.02ms  max=256ms    p(90)=13.6ms  p(95)=16.67ms p(99.9)=29.01ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 735543
     http_req_receiving.............: avg=104.67µs min=24.3µs   med=45.93µs max=103.83ms p(90)=81.06µs p(95)=175.9µs p(99.9)=8.08ms 
     http_req_sending...............: avg=46.6µs   min=4.27µs   med=7.94µs  max=109.07ms p(90)=12.47µs p(95)=89.8µs  p(99.9)=6.17ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=7.8ms    min=543.69µs med=6.91ms  max=215.75ms p(90)=13.33ms p(95)=16.32ms p(99.9)=28.4ms 
     http_reqs......................: 735543  6124.953487/s
     iteration_duration.............: avg=8.14ms   min=835.36µs med=7.2ms   max=273.53ms p(90)=13.81ms p(95)=16.89ms p(99.9)=29.39ms
     iterations.....................: 735443  6124.120775/s
     success_rate...................: 100.00% ✓ 735443      ✗ 0     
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

     checks.........................: 100.00% ✓ 2193420     ✗ 0     
     data_received..................: 64 GB   533 MB/s
     data_sent......................: 879 MB  7.3 MB/s
     http_req_blocked...............: avg=2.37µs  min=751ns    med=1.86µs  max=6.32ms   p(90)=2.89µs  p(95)=3.44µs   p(99.9)=26.87µs
     http_req_connecting............: avg=131ns   min=0s       med=0s      max=3.63ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8ms     min=613.34µs med=7.05ms  max=270.07ms p(90)=13.53ms p(95)=16.81ms  p(99.9)=29.53ms
       { expected_response:true }...: avg=8ms     min=613.34µs med=7.05ms  max=270.07ms p(90)=13.53ms p(95)=16.81ms  p(99.9)=29.53ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 731240
     http_req_receiving.............: avg=98.73µs min=23.59µs  med=45.06µs max=176.23ms p(90)=81.7µs  p(95)=175.67µs p(99.9)=7.36ms 
     http_req_sending...............: avg=43.36µs min=3.94µs   med=7.9µs   max=176.88ms p(90)=12.62µs p(95)=90.31µs  p(99.9)=5.43ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.86ms  min=575.75µs med=6.94ms  max=269.86ms p(90)=13.26ms p(95)=16.5ms   p(99.9)=28.9ms 
     http_reqs......................: 731240  6089.297794/s
     iteration_duration.............: avg=8.19ms  min=879.12µs med=7.23ms  max=283.6ms  p(90)=13.74ms p(95)=17.03ms  p(99.9)=29.87ms
     iterations.....................: 731140  6088.465058/s
     success_rate...................: 100.00% ✓ 731140      ✗ 0     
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

     checks.........................: 100.00% ✓ 2170599     ✗ 0     
     data_received..................: 63 GB   527 MB/s
     data_sent......................: 870 MB  7.2 MB/s
     http_req_blocked...............: avg=3.02µs   min=901ns    med=2.27µs  max=11.74ms  p(90)=3.32µs  p(95)=3.91µs   p(99.9)=32.86µs
     http_req_connecting............: avg=333ns    min=0s       med=0s      max=8.09ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.08ms   min=642.81µs med=7.11ms  max=250.71ms p(90)=13.8ms  p(95)=17ms     p(99.9)=29.99ms
       { expected_response:true }...: avg=8.08ms   min=642.81µs med=7.11ms  max=250.71ms p(90)=13.8ms  p(95)=17ms     p(99.9)=29.99ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 723633
     http_req_receiving.............: avg=105.32µs min=25.08µs  med=45.76µs max=23.99ms  p(90)=83.28µs p(95)=184.21µs p(99.9)=8.09ms 
     http_req_sending...............: avg=47.07µs  min=3.99µs   med=8.43µs  max=183.5ms  p(90)=13.39µs p(95)=94.41µs  p(99.9)=6.14ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.93ms   min=565.93µs med=6.99ms  max=250.38ms p(90)=13.52ms p(95)=16.64ms  p(99.9)=29.36ms
     http_reqs......................: 723633  6026.010974/s
     iteration_duration.............: avg=8.28ms   min=904.84µs med=7.29ms  max=297.72ms p(90)=14.01ms p(95)=17.23ms  p(99.9)=30.3ms 
     iterations.....................: 723533  6025.17823/s
     success_rate...................: 100.00% ✓ 723533      ✗ 0     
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

     checks.........................: 100.00% ✓ 2170842     ✗ 0     
     data_received..................: 63 GB   527 MB/s
     data_sent......................: 870 MB  7.2 MB/s
     http_req_blocked...............: avg=2.46µs   min=801ns    med=1.92µs  max=12.14ms  p(90)=2.91µs  p(95)=3.47µs   p(99.9)=27.09µs
     http_req_connecting............: avg=133ns    min=0s       med=0s      max=3.58ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.08ms   min=645.57µs med=7.14ms  max=191.01ms p(90)=13.64ms p(95)=16.85ms  p(99.9)=29.45ms
       { expected_response:true }...: avg=8.08ms   min=645.57µs med=7.14ms  max=191.01ms p(90)=13.64ms p(95)=16.85ms  p(99.9)=29.45ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 723714
     http_req_receiving.............: avg=105.78µs min=24.21µs  med=46.09µs max=112.78ms p(90)=82.24µs p(95)=177.15µs p(99.9)=7.87ms 
     http_req_sending...............: avg=44.77µs  min=4.27µs   med=8.07µs  max=88.5ms   p(90)=12.7µs  p(95)=90.13µs  p(99.9)=5.89ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.93ms   min=592.48µs med=7.03ms  max=98.48ms  p(90)=13.37ms p(95)=16.52ms  p(99.9)=28.9ms 
     http_reqs......................: 723714  6026.32222/s
     iteration_duration.............: avg=8.28ms   min=822.33µs med=7.33ms  max=339.23ms p(90)=13.85ms p(95)=17.08ms  p(99.9)=29.82ms
     iterations.....................: 723614  6025.489526/s
     success_rate...................: 100.00% ✓ 723614      ✗ 0     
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

     checks.........................: 100.00% ✓ 2147496     ✗ 0     
     data_received..................: 63 GB   522 MB/s
     data_sent......................: 861 MB  7.2 MB/s
     http_req_blocked...............: avg=2.46µs  min=771ns    med=1.89µs  max=8.28ms   p(90)=2.89µs  p(95)=3.46µs   p(99.9)=25.5µs 
     http_req_connecting............: avg=142ns   min=0s       med=0s      max=4.19ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.17ms  min=654.06µs med=7.24ms  max=265.29ms p(90)=13.68ms p(95)=16.91ms  p(99.9)=29.63ms
       { expected_response:true }...: avg=8.17ms  min=654.06µs med=7.24ms  max=265.29ms p(90)=13.68ms p(95)=16.91ms  p(99.9)=29.63ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 715932
     http_req_receiving.............: avg=98.1µs  min=25.13µs  med=46.17µs max=158.91ms p(90)=83.58µs p(95)=177.12µs p(99.9)=7.17ms 
     http_req_sending...............: avg=42.96µs min=4.17µs   med=8.01µs  max=114.47ms p(90)=12.88µs p(95)=90.82µs  p(99.9)=5.52ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.03ms  min=601.58µs med=7.13ms  max=256.64ms p(90)=13.42ms p(95)=16.6ms   p(99.9)=29.14ms
     http_reqs......................: 715932  5961.645515/s
     iteration_duration.............: avg=8.37ms  min=913.98µs med=7.42ms  max=275.99ms p(90)=13.89ms p(95)=17.12ms  p(99.9)=29.9ms 
     iterations.....................: 715832  5960.812804/s
     success_rate...................: 100.00% ✓ 715832      ✗ 0     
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

     checks.........................: 100.00% ✓ 2129538     ✗ 0     
     data_received..................: 62 GB   517 MB/s
     data_sent......................: 853 MB  7.1 MB/s
     http_req_blocked...............: avg=2.8µs    min=862ns    med=2.24µs  max=10.42ms  p(90)=3.32µs  p(95)=3.93µs   p(99.9)=30.56µs
     http_req_connecting............: avg=125ns    min=0s       med=0s      max=3.33ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.24ms   min=635.2µs  med=7.27ms  max=268.27ms p(90)=14ms    p(95)=17.12ms  p(99.9)=30.33ms
       { expected_response:true }...: avg=8.24ms   min=635.2µs  med=7.27ms  max=268.27ms p(90)=14ms    p(95)=17.12ms  p(99.9)=30.33ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 709946
     http_req_receiving.............: avg=110.08µs min=25µs     med=48.26µs max=199.75ms p(90)=86.34µs p(95)=191.11µs p(99.9)=8.41ms 
     http_req_sending...............: avg=46.76µs  min=4.39µs   med=8.25µs  max=126.63ms p(90)=13.19µs p(95)=94.54µs  p(99.9)=6.14ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.08ms   min=568.69µs med=7.16ms  max=258.97ms p(90)=13.7ms  p(95)=16.77ms  p(99.9)=29.71ms
     http_reqs......................: 709946  5911.617617/s
     iteration_duration.............: avg=8.44ms   min=869.54µs med=7.46ms  max=280.36ms p(90)=14.21ms p(95)=17.35ms  p(99.9)=30.66ms
     iterations.....................: 709846  5910.784932/s
     success_rate...................: 100.00% ✓ 709846      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.0-nightly.5a497df9)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1952892    ✗ 0     
     data_received..................: 57 GB   474 MB/s
     data_sent......................: 783 MB  6.5 MB/s
     http_req_blocked...............: avg=3.48µs  min=821ns    med=1.99µs  max=92.54ms  p(90)=3.24µs  p(95)=3.91µs   p(99.9)=29.68µs
     http_req_connecting............: avg=1.01µs  min=0s       med=0s      max=92.37ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9ms     min=744.63µs med=8.11ms  max=255.06ms p(90)=13.9ms  p(95)=17.49ms  p(99.9)=28.91ms
       { expected_response:true }...: avg=9ms     min=744.63µs med=8.11ms  max=255.06ms p(90)=13.9ms  p(95)=17.49ms  p(99.9)=28.91ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 651064
     http_req_receiving.............: avg=93.43µs min=23.72µs  med=46.52µs max=88.65ms  p(90)=89.52µs p(95)=190.13µs p(99.9)=6.25ms 
     http_req_sending...............: avg=44.46µs min=4.37µs   med=8.34µs  max=150.76ms p(90)=14.49µs p(95)=103.04µs p(99.9)=5.23ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.87ms  min=671.03µs med=8.01ms  max=217.57ms p(90)=13.63ms p(95)=17.2ms   p(99.9)=28.34ms
     http_reqs......................: 651064  5420.8183/s
     iteration_duration.............: avg=9.2ms   min=1.13ms   med=8.29ms  max=298.07ms p(90)=14.12ms p(95)=17.72ms  p(99.9)=29.25ms
     iterations.....................: 650964  5419.98569/s
     success_rate...................: 100.00% ✓ 650964     ✗ 0     
     vus............................: 50      min=50       max=50  
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 1905378     ✗ 0     
     data_received..................: 56 GB   463 MB/s
     data_sent......................: 764 MB  6.4 MB/s
     http_req_blocked...............: avg=2.64µs  min=831ns    med=2.02µs  max=13.58ms  p(90)=3.21µs  p(95)=3.84µs   p(99.9)=29.4µs 
     http_req_connecting............: avg=145ns   min=0s       med=0s      max=4.06ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.23ms  min=789.92µs med=8.45ms  max=269.96ms p(90)=13.9ms  p(95)=17.42ms  p(99.9)=28.7ms 
       { expected_response:true }...: avg=9.23ms  min=789.92µs med=8.45ms  max=269.96ms p(90)=13.9ms  p(95)=17.42ms  p(99.9)=28.7ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 635226
     http_req_receiving.............: avg=92.61µs min=23.96µs  med=47.02µs max=105.45ms p(90)=89.34µs p(95)=188.86µs p(99.9)=6.09ms 
     http_req_sending...............: avg=42.71µs min=4.43µs   med=8.35µs  max=152.74ms p(90)=14.42µs p(95)=102.85µs p(99.9)=4.96ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.1ms   min=710.65µs med=8.36ms  max=269.81ms p(90)=13.63ms p(95)=17.12ms  p(99.9)=28.24ms
     http_reqs......................: 635226  5288.880019/s
     iteration_duration.............: avg=9.43ms  min=1.2ms    med=8.63ms  max=282.59ms p(90)=14.12ms p(95)=17.65ms  p(99.9)=28.97ms
     iterations.....................: 635126  5288.047421/s
     success_rate...................: 100.00% ✓ 635126      ✗ 0     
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

     checks.........................: 100.00% ✓ 1888533     ✗ 0     
     data_received..................: 55 GB   458 MB/s
     data_sent......................: 757 MB  6.3 MB/s
     http_req_blocked...............: avg=3.38µs   min=882ns    med=2.31µs max=137.75ms p(90)=3.58µs  p(95)=4.21µs   p(99.9)=31.9µs 
     http_req_connecting............: avg=606ns    min=0s       med=0s     max=137.66ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.32ms   min=682.45µs med=8.35ms max=248.74ms p(90)=15.32ms p(95)=18.71ms  p(99.9)=32.06ms
       { expected_response:true }...: avg=9.32ms   min=682.45µs med=8.35ms max=248.74ms p(90)=15.32ms p(95)=18.71ms  p(99.9)=32.06ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 629611
     http_req_receiving.............: avg=108.39µs min=25.16µs  med=47.3µs max=135.88ms p(90)=88.55µs p(95)=211.67µs p(99.9)=7.06ms 
     http_req_sending...............: avg=44.64µs  min=4.54µs   med=8.58µs max=138.9ms  p(90)=14.52µs p(95)=107.18µs p(99.9)=5.17ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.17ms   min=626.99µs med=8.19ms max=248.6ms  p(90)=15.03ms p(95)=18.42ms  p(99.9)=31.73ms
     http_reqs......................: 629611  5242.67835/s
     iteration_duration.............: avg=9.52ms   min=1.09ms   med=8.54ms max=288.11ms p(90)=15.53ms p(95)=18.93ms  p(99.9)=32.31ms
     iterations.....................: 629511  5241.845665/s
     success_rate...................: 100.00% ✓ 629511      ✗ 0     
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

     checks.........................: 100.00% ✓ 747612      ✗ 0     
     data_received..................: 22 GB   182 MB/s
     data_sent......................: 300 MB  2.5 MB/s
     http_req_blocked...............: avg=3.38µs  min=811ns   med=2.55µs  max=4.09ms   p(90)=4.52µs   p(95)=5.53µs   p(99.9)=38.61µs
     http_req_connecting............: avg=376ns   min=0s      med=0s      max=4.05ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=23.84ms min=1.54ms  med=23.59ms max=287.89ms p(90)=28.71ms  p(95)=30.42ms  p(99.9)=39.66ms
       { expected_response:true }...: avg=23.84ms min=1.54ms  med=23.59ms max=287.89ms p(90)=28.71ms  p(95)=30.42ms  p(99.9)=39.66ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 249304
     http_req_receiving.............: avg=81.32µs min=26.32µs med=58.81µs max=151.83ms p(90)=112.83µs p(95)=160.47µs p(99.9)=1.24ms 
     http_req_sending...............: avg=33.76µs min=4.71µs  med=11.06µs max=204.96ms p(90)=21.5µs   p(95)=84.2µs   p(99.9)=1.28ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=23.72ms min=1.5ms   med=23.49ms max=287.15ms p(90)=28.6ms   p(95)=30.29ms  p(99.9)=39.43ms
     http_reqs......................: 249304  2073.757664/s
     iteration_duration.............: avg=24.06ms min=6.27ms  med=23.8ms  max=302ms    p(90)=28.92ms  p(95)=30.63ms  p(99.9)=39.91ms
     iterations.....................: 249204  2072.925845/s
     success_rate...................: 100.00% ✓ 249204      ✗ 0     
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

     checks.........................: 100.00% ✓ 677766      ✗ 0     
     data_received..................: 20 GB   164 MB/s
     data_sent......................: 272 MB  2.3 MB/s
     http_req_blocked...............: avg=3.16µs  min=942ns   med=2.42µs  max=4.19ms   p(90)=4.11µs  p(95)=4.91µs   p(99.9)=29.58µs 
     http_req_connecting............: avg=414ns   min=0s      med=0s      max=4.15ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=26.32ms min=1.57ms  med=25.63ms max=280.65ms p(90)=36.92ms p(95)=40.57ms  p(99.9)=59.7ms  
       { expected_response:true }...: avg=26.32ms min=1.57ms  med=25.63ms max=280.65ms p(90)=36.92ms p(95)=40.57ms  p(99.9)=59.7ms  
     http_req_failed................: 0.00%   ✓ 0           ✗ 226022
     http_req_receiving.............: avg=72.18µs min=26.32µs med=58.62µs max=107.63ms p(90)=97.37µs p(95)=116.16µs p(99.9)=1ms     
     http_req_sending...............: avg=24.32µs min=4.92µs  med=11.16µs max=107.56ms p(90)=18.71µs p(95)=23.74µs  p(99.9)=864.97µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=26.22ms min=1.52ms  med=25.54ms max=279.91ms p(90)=36.82ms p(95)=40.47ms  p(99.9)=59.48ms 
     http_reqs......................: 226022  1880.295611/s
     iteration_duration.............: avg=26.54ms min=4.44ms  med=25.84ms max=298.56ms p(90)=37.12ms p(95)=40.78ms  p(99.9)=60.16ms 
     iterations.....................: 225922  1879.463702/s
     success_rate...................: 100.00% ✓ 225922      ✗ 0     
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

     checks.........................: 100.00% ✓ 558492      ✗ 0     
     data_received..................: 16 GB   136 MB/s
     data_sent......................: 224 MB  1.9 MB/s
     http_req_blocked...............: avg=4.17µs  min=1.11µs  med=2.59µs  max=8.99ms   p(90)=4.06µs  p(95)=4.77µs   p(99.9)=35.45µs 
     http_req_connecting............: avg=1.24µs  min=0s      med=0s      max=8.72ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32ms    min=1.87ms  med=31.09ms max=285.71ms p(90)=46.86ms p(95)=51.8ms   p(99.9)=75.1ms  
       { expected_response:true }...: avg=32ms    min=1.87ms  med=31.09ms max=285.71ms p(90)=46.86ms p(95)=51.8ms   p(99.9)=75.1ms  
     http_req_failed................: 0.00%   ✓ 0           ✗ 186264
     http_req_receiving.............: avg=74.4µs  min=26.54µs med=60.58µs max=189.47ms p(90)=96.23µs p(95)=112.02µs p(99.9)=763.92µs
     http_req_sending...............: avg=22.92µs min=4.8µs   med=10.58µs max=214.95ms p(90)=16.44µs p(95)=20.6µs   p(99.9)=798.51µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=31.9ms  min=1.79ms  med=31ms    max=275.33ms p(90)=46.77ms p(95)=51.71ms  p(99.9)=74.88ms 
     http_reqs......................: 186264  1548.944461/s
     iteration_duration.............: avg=32.22ms min=3.77ms  med=31.29ms max=300.55ms p(90)=47.05ms p(95)=51.99ms  p(99.9)=75.45ms 
     iterations.....................: 186164  1548.112875/s
     success_rate...................: 100.00% ✓ 186164      ✗ 0     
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

     checks.........................: 100.00% ✓ 361014      ✗ 0     
     data_received..................: 11 GB   88 MB/s
     data_sent......................: 145 MB  1.2 MB/s
     http_req_blocked...............: avg=4.83µs  min=1.11µs  med=2.7µs   max=7.66ms   p(90)=4.14µs  p(95)=4.78µs   p(99.9)=34.98µs 
     http_req_connecting............: avg=1.82µs  min=0s      med=0s      max=7.18ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=49.59ms min=2.28ms  med=43.5ms  max=310.51ms p(90)=76.92ms p(95)=95.91ms  p(99.9)=148.85ms
       { expected_response:true }...: avg=49.59ms min=2.28ms  med=43.5ms  max=310.51ms p(90)=76.92ms p(95)=95.91ms  p(99.9)=148.85ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 120438
     http_req_receiving.............: avg=74.86µs min=27.29µs med=62.9µs  max=183.4ms  p(90)=94.77µs p(95)=107.73µs p(99.9)=688.41µs
     http_req_sending...............: avg=20.23µs min=4.94µs  med=12.2µs  max=105.25ms p(90)=18.04µs p(95)=20.35µs  p(99.9)=713.93µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=49.5ms  min=2.22ms  med=43.41ms max=307.92ms p(90)=76.83ms p(95)=95.81ms  p(99.9)=148.16ms
     http_reqs......................: 120438  1000.921909/s
     iteration_duration.............: avg=49.85ms min=11.33ms med=43.71ms max=324.67ms p(90)=77.16ms p(95)=96.19ms  p(99.9)=149.78ms
     iterations.....................: 120338  1000.090841/s
     success_rate...................: 100.00% ✓ 120338      ✗ 0     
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

     checks.........................: 100.00% ✓ 185169     ✗ 0    
     data_received..................: 5.4 GB  45 MB/s
     data_sent......................: 74 MB   616 kB/s
     http_req_blocked...............: avg=4.16µs  min=982ns   med=2.45µs  max=3.78ms   p(90)=3.87µs   p(95)=4.38µs   p(99.9)=49.15µs 
     http_req_connecting............: avg=1.44µs  min=0s      med=0s      max=3.75ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=96.84ms min=4.02ms  med=96.24ms max=316.24ms p(90)=119.34ms p(95)=126.18ms p(99.9)=161.75ms
       { expected_response:true }...: avg=96.84ms min=4.02ms  med=96.24ms max=316.24ms p(90)=119.34ms p(95)=126.18ms p(99.9)=161.75ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61823
     http_req_receiving.............: avg=72.69µs min=28.3µs  med=65.22µs max=50.43ms  p(90)=97.11µs  p(95)=109.21µs p(99.9)=511.99µs
     http_req_sending...............: avg=23.34µs min=4.73µs  med=12.31µs max=95.97ms  p(90)=18.47µs  p(95)=20.16µs  p(99.9)=438.25µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=96.75ms min=3.91ms  med=96.15ms max=315.69ms p(90)=119.24ms p(95)=126.07ms p(99.9)=161.56ms
     http_reqs......................: 61823   512.871377/s
     iteration_duration.............: avg=97.22ms min=14.76ms med=96.48ms max=339.34ms p(90)=119.57ms p(95)=126.42ms p(99.9)=163.21ms
     iterations.....................: 61723   512.041796/s
     success_rate...................: 100.00% ✓ 61723      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.a59c31d6)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 182208     ✗ 0    
     data_received..................: 5.3 GB  44 MB/s
     data_sent......................: 73 MB   606 kB/s
     http_req_blocked...............: avg=4.79µs  min=1.23µs  med=3.1µs   max=3.41ms   p(90)=4.46µs   p(95)=4.99µs   p(99.9)=47.85µs 
     http_req_connecting............: avg=1.49µs  min=0s      med=0s      max=3.37ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=98.41ms min=4.35ms  med=97.71ms max=310.67ms p(90)=122.41ms p(95)=129.89ms p(99.9)=166.61ms
       { expected_response:true }...: avg=98.41ms min=4.35ms  med=97.71ms max=310.67ms p(90)=122.41ms p(95)=129.89ms p(99.9)=166.61ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 60836
     http_req_receiving.............: avg=75.79µs min=29.51µs med=70.93µs max=5.68ms   p(90)=101.01µs p(95)=112.78µs p(99.9)=485µs   
     http_req_sending...............: avg=23.73µs min=5.39µs  med=14.15µs max=128.21ms p(90)=19.1µs   p(95)=20.83µs  p(99.9)=499.37µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=98.31ms min=4.28ms  med=97.61ms max=310.25ms p(90)=122.31ms p(95)=129.79ms p(99.9)=166ms   
     http_reqs......................: 60836   504.541514/s
     iteration_duration.............: avg=98.81ms min=33.8ms  med=97.97ms max=330.27ms p(90)=122.66ms p(95)=130.14ms p(99.9)=168.06ms
     iterations.....................: 60736   503.712167/s
     success_rate...................: 100.00% ✓ 60736      ✗ 0    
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

     checks.........................: 100.00% ✓ 132339     ✗ 0    
     data_received..................: 3.9 GB  32 MB/s
     data_sent......................: 53 MB   440 kB/s
     http_req_blocked...............: avg=5.93µs   min=1.44µs  med=3.56µs   max=4.36ms   p(90)=5.13µs   p(95)=5.79µs   p(99.9)=526.11µs
     http_req_connecting............: avg=2.1µs    min=0s      med=0s       max=4.29ms   p(90)=0s       p(95)=0s       p(99.9)=503.79µs
     http_req_duration..............: avg=135.49ms min=5.47ms  med=131.99ms max=357.86ms p(90)=156.39ms p(95)=169.37ms p(99.9)=325.1ms 
       { expected_response:true }...: avg=135.49ms min=5.47ms  med=131.99ms max=357.86ms p(90)=156.39ms p(95)=169.37ms p(99.9)=325.1ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 44213
     http_req_receiving.............: avg=90.99µs  min=35.54µs med=84.59µs  max=56.94ms  p(90)=116.82µs p(95)=130.28µs p(99.9)=632.99µs
     http_req_sending...............: avg=23.63µs  min=6.41µs  med=17.15µs  max=56.46ms  p(90)=22.64µs  p(95)=24.54µs  p(99.9)=667.53µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=135.37ms min=5.33ms  med=131.87ms max=357.69ms p(90)=156.27ms p(95)=169.27ms p(99.9)=325.01ms
     http_reqs......................: 44213   366.014856/s
     iteration_duration.............: avg=136.06ms min=39.08ms med=132.3ms  max=358.14ms p(90)=156.71ms p(95)=169.93ms p(99.9)=325.77ms
     iterations.....................: 44113   365.187012/s
     success_rate...................: 100.00% ✓ 44113      ✗ 0    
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

     checks.........................: 100.00% ✓ 98409      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   327 kB/s
     http_req_blocked...............: avg=7.31µs   min=1.09µs  med=2.88µs   max=6.27ms   p(90)=4.11µs   p(95)=4.58µs   p(99.9)=1.35ms  
     http_req_connecting............: avg=4.21µs   min=0s      med=0s       max=6.24ms   p(90)=0s       p(95)=0s       p(99.9)=1.3ms   
     http_req_duration..............: avg=182.21ms min=7.42ms  med=182.42ms max=332.82ms p(90)=194.15ms p(95)=199.04ms p(99.9)=270.54ms
       { expected_response:true }...: avg=182.21ms min=7.42ms  med=182.42ms max=332.82ms p(90)=194.15ms p(95)=199.04ms p(99.9)=270.54ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 32903
     http_req_receiving.............: avg=83.38µs  min=31.05µs med=81.29µs  max=18.7ms   p(90)=108.54µs p(95)=118.65µs p(99.9)=442.17µs
     http_req_sending...............: avg=24.11µs  min=5.19µs  med=15.61µs  max=30.75ms  p(90)=19.21µs  p(95)=20.62µs  p(99.9)=2.28ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=182.11ms min=7.34ms  med=182.31ms max=332.59ms p(90)=194.05ms p(95)=198.93ms p(99.9)=270.39ms
     http_reqs......................: 32903   272.097817/s
     iteration_duration.............: avg=183ms    min=35.62ms med=182.92ms max=342.19ms p(90)=194.39ms p(95)=199.28ms p(99.9)=270.93ms
     iterations.....................: 32803   271.270847/s
     success_rate...................: 100.00% ✓ 32803      ✗ 0    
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

