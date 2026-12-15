## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-fed-aot-11 | 16.8.2 | 6,090 | 6,100 | 5,952 | 1.0% | 77 MB | 12.9 KB |  |
| fusion-fed-net-11 | 16.8.2 | 5,990 | 6,077 | 5,956 | 1.0% | 335 MB | 57.2 KB |  |
| fusion-aot-11 | 16.8.2 | 5,987 | 6,031 | 5,899 | 0.8% | 84 MB | 14.4 KB |  |
| nitro-router | 16.8.2 | 5,953 | 6,010 | 5,949 | 0.4% | 109 MB | 18.7 KB |  |
| fusion-net-11 | 16.8.2 | 5,944 | 5,963 | 5,904 | 0.4% | 345 MB | 59.5 KB |  |
| nitro-router-fed | 16.8.2 | 5,912 | 5,948 | 5,894 | 0.3% | 106 MB | 18.3 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,497 | 5,546 | 5,484 | 0.4% | 2,300 MB | 428.5 KB |  |
| hive-router | v0.3.27 | 5,332 | 5,356 | 5,323 | 0.2% | 84 MB | 16.1 KB |  |
| hive-router-nightly | v0.4.0-nightly.55f53b5e | 5,331 | 5,345 | 5,318 | 0.2% | 82 MB | 15.7 KB |  |
| grafbase | 0.53.5 | 1,935 | 1,971 | 1,934 | 0.8% | 97 MB | 51.1 KB |  |
| caliban | 3.2.1 | 1,883 | 1,886 | 1,882 | 0.1% | 6,840 MB | 3,719.5 KB |  |
| cosmo | 0.382.0 | 1,517 | 1,530 | 1,498 | 0.8% | 174 MB | 117.7 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 1,045 | 1,046 | 1,042 | 0.2% | 2,307 MB | 2,260.5 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.b599dcc2 | 555 | 556 | 554 | 0.1% | 182 MB | 336.7 KB |  |
| apollo-router | v2.19.2 | 512 | 512 | 511 | 0.1% | 178 MB | 356.3 KB |  |
| hive-gateway | 3.1.0 | 365 | 369 | 360 | 0.9% | 3,107 MB | 8,717.6 KB |  |
| apollo-gateway | 2.14.5 | 278 | 279 | 276 | 0.5% | 2,072 MB | 7,633.6 KB |  |


### Details

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2193951     ✗ 0     
     data_received..................: 64 GB   533 MB/s
     data_sent......................: 879 MB  7.3 MB/s
     http_req_blocked...............: avg=2.52µs   min=822ns    med=1.93µs  max=14.6ms   p(90)=2.87µs  p(95)=3.43µs   p(99.9)=26.76µs
     http_req_connecting............: avg=165ns    min=0s       med=0s      max=4.35ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=7.99ms   min=607.5µs  med=7.06ms  max=271.45ms p(90)=13.58ms p(95)=16.64ms  p(99.9)=29ms   
       { expected_response:true }...: avg=7.99ms   min=607.5µs  med=7.06ms  max=271.45ms p(90)=13.58ms p(95)=16.64ms  p(99.9)=29ms   
     http_req_failed................: 0.00%   ✓ 0           ✗ 731417
     http_req_receiving.............: avg=106.95µs min=25.4µs   med=46.12µs max=118.83ms p(90)=83.29µs p(95)=176.78µs p(99.9)=8.51ms 
     http_req_sending...............: avg=46.22µs  min=3.97µs   med=8.16µs  max=120.32ms p(90)=12.73µs p(95)=89.83µs  p(99.9)=6.01ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.84ms   min=571.27µs med=6.94ms  max=264.56ms p(90)=13.29ms p(95)=16.29ms  p(99.9)=28.37ms
     http_reqs......................: 731417  6090.847803/s
     iteration_duration.............: avg=8.19ms   min=796.55µs med=7.24ms  max=282.6ms  p(90)=13.8ms  p(95)=16.87ms  p(99.9)=29.36ms
     iterations.....................: 731317  6090.015057/s
     success_rate...................: 100.00% ✓ 731317      ✗ 0     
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

     checks.........................: 100.00% ✓ 2157816     ✗ 0     
     data_received..................: 63 GB   524 MB/s
     data_sent......................: 865 MB  7.2 MB/s
     http_req_blocked...............: avg=4.09µs   min=912ns    med=2.27µs  max=169.25ms p(90)=3.32µs  p(95)=3.91µs   p(99.9)=32.6µs 
     http_req_connecting............: avg=1.18µs   min=0s       med=0s      max=80.44ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.12ms   min=620.51µs med=7.2ms   max=264.13ms p(90)=14.11ms p(95)=16.93ms  p(99.9)=29.29ms
       { expected_response:true }...: avg=8.12ms   min=620.51µs med=7.2ms   max=264.13ms p(90)=14.11ms p(95)=16.93ms  p(99.9)=29.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 719372
     http_req_receiving.............: avg=118.34µs min=25.06µs  med=47.51µs max=34.86ms  p(90)=86.7µs  p(95)=190.14µs p(99.9)=9.98ms 
     http_req_sending...............: avg=53.39µs  min=4.23µs   med=8.41µs  max=151.08ms p(90)=13.23µs p(95)=92.91µs  p(99.9)=6.89ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.95ms   min=570.78µs med=7.07ms  max=159.4ms  p(90)=13.82ms p(95)=16.55ms  p(99.9)=28.48ms
     http_reqs......................: 719372  5990.318527/s
     iteration_duration.............: avg=8.33ms   min=883.09µs med=7.39ms  max=345.93ms p(90)=14.33ms p(95)=17.16ms  p(99.9)=29.72ms
     iterations.....................: 719272  5989.485812/s
     success_rate...................: 100.00% ✓ 719272      ✗ 0     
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

     checks.........................: 100.00% ✓ 2156916     ✗ 0     
     data_received..................: 63 GB   524 MB/s
     data_sent......................: 864 MB  7.2 MB/s
     http_req_blocked...............: avg=2.39µs  min=812ns    med=1.88µs  max=7.73ms   p(90)=2.82µs  p(95)=3.36µs   p(99.9)=27.07µs
     http_req_connecting............: avg=123ns   min=0s       med=0s      max=3.38ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.14ms  min=653.15µs med=7.21ms  max=266.51ms p(90)=13.67ms p(95)=16.89ms  p(99.9)=29.64ms
       { expected_response:true }...: avg=8.14ms  min=653.15µs med=7.21ms  max=266.51ms p(90)=13.67ms p(95)=16.89ms  p(99.9)=29.64ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 719072
     http_req_receiving.............: avg=98.76µs min=25.1µs   med=46.41µs max=172.02ms p(90)=82.51µs p(95)=174.57µs p(99.9)=7.1ms  
     http_req_sending...............: avg=44.15µs min=4.41µs   med=8.08µs  max=73.33ms  p(90)=12.77µs p(95)=89.28µs  p(99.9)=5.73ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.99ms  min=580.05µs med=7.09ms  max=259.51ms p(90)=13.41ms p(95)=16.58ms  p(99.9)=29.12ms
     http_reqs......................: 719072  5987.940903/s
     iteration_duration.............: avg=8.33ms  min=901.77µs med=7.39ms  max=277.14ms p(90)=13.88ms p(95)=17.11ms  p(99.9)=29.89ms
     iterations.....................: 718972  5987.108171/s
     success_rate...................: 100.00% ✓ 718972      ✗ 0     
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

     checks.........................: 100.00% ✓ 2144349     ✗ 0     
     data_received..................: 63 GB   521 MB/s
     data_sent......................: 859 MB  7.2 MB/s
     http_req_blocked...............: avg=2.43µs  min=801ns    med=1.89µs max=10.03ms  p(90)=2.89µs  p(95)=3.47µs   p(99.9)=27.06µs
     http_req_connecting............: avg=157ns   min=0s       med=0s     max=4.66ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.18ms  min=636.15µs med=7.23ms max=289.22ms p(90)=13.77ms p(95)=17.05ms  p(99.9)=30.03ms
       { expected_response:true }...: avg=8.18ms  min=636.15µs med=7.23ms max=289.22ms p(90)=13.77ms p(95)=17.05ms  p(99.9)=30.03ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 714883
     http_req_receiving.............: avg=98.94µs min=23.36µs  med=46.1µs max=129.78ms p(90)=83.32µs p(95)=179.33µs p(99.9)=7.25ms 
     http_req_sending...............: avg=44.92µs min=4.33µs   med=8.03µs max=94.84ms  p(90)=12.85µs p(95)=92.93µs  p(99.9)=5.71ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.04ms  min=591.96µs med=7.11ms max=288.59ms p(90)=13.51ms p(95)=16.73ms  p(99.9)=29.46ms
     http_reqs......................: 714883  5953.068793/s
     iteration_duration.............: avg=8.38ms  min=896.19µs med=7.41ms max=304.85ms p(90)=13.98ms p(95)=17.27ms  p(99.9)=30.34ms
     iterations.....................: 714783  5952.23606/s
     success_rate...................: 100.00% ✓ 714783      ✗ 0     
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

     checks.........................: 100.00% ✓ 2141301     ✗ 0     
     data_received..................: 63 GB   520 MB/s
     data_sent......................: 858 MB  7.1 MB/s
     http_req_blocked...............: avg=6.19µs   min=912ns    med=2.25µs  max=130ms    p(90)=3.35µs  p(95)=3.99µs   p(99.9)=28.82µs
     http_req_connecting............: avg=3.45µs   min=0s       med=0s      max=129.59ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.19ms   min=623.92µs med=7.26ms  max=251.49ms p(90)=14.1ms  p(95)=16.98ms  p(99.9)=29.76ms
       { expected_response:true }...: avg=8.19ms   min=623.92µs med=7.26ms  max=251.49ms p(90)=14.1ms  p(95)=16.98ms  p(99.9)=29.76ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 713867
     http_req_receiving.............: avg=116.88µs min=25.82µs  med=48.42µs max=212.43ms p(90)=87.02µs p(95)=189.59µs p(99.9)=9.26ms 
     http_req_sending...............: avg=49.49µs  min=4.32µs   med=8.37µs  max=155.66ms p(90)=13.45µs p(95)=92.61µs  p(99.9)=6.54ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.02ms   min=574.28µs med=7.14ms  max=177.41ms p(90)=13.81ms p(95)=16.63ms  p(99.9)=28.99ms
     http_reqs......................: 713867  5944.54081/s
     iteration_duration.............: avg=8.39ms   min=871.21µs med=7.46ms  max=271.1ms  p(90)=14.32ms p(95)=17.21ms  p(99.9)=30.12ms
     iterations.....................: 713767  5943.708086/s
     success_rate...................: 100.00% ✓ 713767      ✗ 0     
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

     checks.........................: 100.00% ✓ 2129529     ✗ 0     
     data_received..................: 62 GB   517 MB/s
     data_sent......................: 853 MB  7.1 MB/s
     http_req_blocked...............: avg=3.08µs   min=922ns    med=2.28µs  max=8.54ms   p(90)=3.35µs  p(95)=3.95µs   p(99.9)=32.69µs
     http_req_connecting............: avg=321ns    min=0s       med=0s      max=8.33ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.24ms   min=625.59µs med=7.28ms  max=264.1ms  p(90)=14.08ms p(95)=17.12ms  p(99.9)=30.03ms
       { expected_response:true }...: avg=8.24ms   min=625.59µs med=7.28ms  max=264.1ms  p(90)=14.08ms p(95)=17.12ms  p(99.9)=30.03ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 709943
     http_req_receiving.............: avg=114.05µs min=24.38µs  med=48.24µs max=76.75ms  p(90)=88.22µs p(95)=188.34µs p(99.9)=8.93ms 
     http_req_sending...............: avg=50.5µs   min=4.03µs   med=8.36µs  max=177.11ms p(90)=13.35µs p(95)=92.73µs  p(99.9)=6.59ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.07ms   min=563.06µs med=7.16ms  max=225.49ms p(90)=13.77ms p(95)=16.75ms  p(99.9)=29.31ms
     http_reqs......................: 709943  5912.058831/s
     iteration_duration.............: avg=8.44ms   min=873.1µs  med=7.47ms  max=285.71ms p(90)=14.29ms p(95)=17.35ms  p(99.9)=30.36ms
     iterations.....................: 709843  5911.22608/s
     success_rate...................: 100.00% ✓ 709843      ✗ 0     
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

     checks.........................: 100.00% ✓ 1980282     ✗ 0     
     data_received..................: 58 GB   481 MB/s
     data_sent......................: 794 MB  6.6 MB/s
     http_req_blocked...............: avg=2.81µs   min=752ns    med=2.2µs   max=12.24ms  p(90)=3.44µs  p(95)=4.08µs   p(99.9)=29.87µs
     http_req_connecting............: avg=187ns    min=0s       med=0s      max=4.25ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.88ms   min=666.22µs med=7.81ms  max=278.05ms p(90)=14.7ms  p(95)=18.18ms  p(99.9)=31.13ms
       { expected_response:true }...: avg=8.88ms   min=666.22µs med=7.81ms  max=278.05ms p(90)=14.7ms  p(95)=18.18ms  p(99.9)=31.13ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 660194
     http_req_receiving.............: avg=105.32µs min=24.48µs  med=46.38µs max=152.28ms p(90)=85.62µs p(95)=198.01µs p(99.9)=7.42ms 
     http_req_sending...............: avg=44.4µs   min=4.58µs   med=8.61µs  max=138.57ms p(90)=14.09µs p(95)=102.63µs p(99.9)=5.19ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.73ms   min=589.89µs med=7.68ms  max=274.95ms p(90)=14.42ms p(95)=17.87ms  p(99.9)=30.65ms
     http_reqs......................: 660194  5497.385166/s
     iteration_duration.............: avg=9.08ms   min=971.22µs med=8ms     max=287.83ms p(90)=14.91ms p(95)=18.4ms   p(99.9)=31.46ms
     iterations.....................: 660094  5496.552474/s
     success_rate...................: 100.00% ✓ 660094      ✗ 0     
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

     checks.........................: 100.00% ✓ 1921071     ✗ 0     
     data_received..................: 56 GB   466 MB/s
     data_sent......................: 770 MB  6.4 MB/s
     http_req_blocked...............: avg=2.44µs  min=801ns    med=1.91µs  max=5.88ms   p(90)=3.03µs  p(95)=3.61µs   p(99.9)=26.41µs
     http_req_connecting............: avg=147ns   min=0s       med=0s      max=3.97ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.16ms  min=721.81µs med=8.36ms  max=272.31ms p(90)=13.78ms p(95)=17.07ms  p(99.9)=27.92ms
       { expected_response:true }...: avg=9.16ms  min=721.81µs med=8.36ms  max=272.31ms p(90)=13.78ms p(95)=17.07ms  p(99.9)=27.92ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 640457
     http_req_receiving.............: avg=88.89µs min=23.23µs  med=46.18µs max=102.85ms p(90)=86.1µs  p(95)=187.21µs p(99.9)=5.72ms 
     http_req_sending...............: avg=40.86µs min=4.18µs   med=8.02µs  max=131.1ms  p(90)=13.84µs p(95)=100.74µs p(99.9)=4.5ms  
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.03ms  min=663.74µs med=8.28ms  max=254.32ms p(90)=13.52ms p(95)=16.79ms  p(99.9)=27.54ms
     http_reqs......................: 640457  5332.719771/s
     iteration_duration.............: avg=9.36ms  min=1.29ms   med=8.54ms  max=281.24ms p(90)=13.99ms p(95)=17.29ms  p(99.9)=28.2ms 
     iterations.....................: 640357  5331.887128/s
     success_rate...................: 100.00% ✓ 640357      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.4.0-nightly.55f53b5e)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1920513     ✗ 0     
     data_received..................: 56 GB   466 MB/s
     data_sent......................: 770 MB  6.4 MB/s
     http_req_blocked...............: avg=2.48µs  min=792ns    med=1.93µs  max=6.83ms   p(90)=3.07µs  p(95)=3.68µs   p(99.9)=27.85µs
     http_req_connecting............: avg=132ns   min=0s       med=0s      max=3.35ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.16ms  min=724.72µs med=8.35ms  max=270.58ms p(90)=13.82ms p(95)=17.16ms  p(99.9)=28.47ms
       { expected_response:true }...: avg=9.16ms  min=724.72µs med=8.35ms  max=270.58ms p(90)=13.82ms p(95)=17.16ms  p(99.9)=28.47ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 640271
     http_req_receiving.............: avg=90.25µs min=23.72µs  med=46.11µs max=111.88ms p(90)=86.99µs p(95)=186.49µs p(99.9)=6.06ms 
     http_req_sending...............: avg=41.67µs min=4.31µs   med=8.14µs  max=101.13ms p(90)=13.94µs p(95)=100.02µs p(99.9)=4.9ms  
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.03ms  min=671.77µs med=8.26ms  max=253.36ms p(90)=13.55ms p(95)=16.88ms  p(99.9)=27.99ms
     http_reqs......................: 640271  5331.276125/s
     iteration_duration.............: avg=9.36ms  min=1.2ms    med=8.53ms  max=292.81ms p(90)=14.04ms p(95)=17.39ms  p(99.9)=28.72ms
     iterations.....................: 640171  5330.443466/s
     success_rate...................: 100.00% ✓ 640171      ✗ 0     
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

     checks.........................: 100.00% ✓ 697791      ✗ 0     
     data_received..................: 20 GB   170 MB/s
     data_sent......................: 280 MB  2.3 MB/s
     http_req_blocked...............: avg=3.9µs   min=912ns   med=2.4µs   max=7.43ms   p(90)=4.2µs    p(95)=5.12µs   p(99.9)=40.26µs
     http_req_connecting............: avg=1.03µs  min=0s      med=0s      max=7.38ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=25.55ms min=1.65ms  med=25.33ms max=277.32ms p(90)=30.3ms   p(95)=31.89ms  p(99.9)=40.27ms
       { expected_response:true }...: avg=25.55ms min=1.65ms  med=25.33ms max=277.32ms p(90)=30.3ms   p(95)=31.89ms  p(99.9)=40.27ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 232697
     http_req_receiving.............: avg=79.09µs min=27.12µs med=61.43µs max=156.34ms p(90)=109.53µs p(95)=138.47µs p(99.9)=1.03ms 
     http_req_sending...............: avg=29.96µs min=4.74µs  med=10.96µs max=111.37ms p(90)=20.01µs  p(95)=28.36µs  p(99.9)=1.15ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=25.45ms min=1.56ms  med=25.22ms max=275.08ms p(90)=30.19ms  p(95)=31.77ms  p(99.9)=40.07ms
     http_reqs......................: 232697  1935.595077/s
     iteration_duration.............: avg=25.78ms min=8.14ms  med=25.54ms max=308.87ms p(90)=30.51ms  p(95)=32.1ms   p(99.9)=40.49ms
     iterations.....................: 232597  1934.763267/s
     success_rate...................: 100.00% ✓ 232597      ✗ 0     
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

     checks.........................: 100.00% ✓ 679149      ✗ 0     
     data_received..................: 20 GB   165 MB/s
     data_sent......................: 272 MB  2.3 MB/s
     http_req_blocked...............: avg=14.27µs min=871ns   med=2.37µs  max=221.04ms p(90)=4.08µs  p(95)=4.88µs   p(99.9)=26.97µs 
     http_req_connecting............: avg=11.5µs  min=0s      med=0s      max=220.91ms p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=26.26ms min=1.64ms  med=25.6ms  max=223.27ms p(90)=36.76ms p(95)=40.37ms  p(99.9)=58.58ms 
       { expected_response:true }...: avg=26.26ms min=1.64ms  med=25.6ms  max=223.27ms p(90)=36.76ms p(95)=40.37ms  p(99.9)=58.58ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 226483
     http_req_receiving.............: avg=77.68µs min=25.53µs med=58.47µs max=144.55ms p(90)=97.33µs p(95)=116.83µs p(99.9)=1.09ms  
     http_req_sending...............: avg=26.56µs min=4.76µs  med=11.03µs max=160.24ms p(90)=18.75µs p(95)=23.58µs  p(99.9)=866.12µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=26.16ms min=1.58ms  med=25.5ms  max=220.6ms  p(90)=36.67ms p(95)=40.27ms  p(99.9)=57.94ms 
     http_reqs......................: 226483  1883.877355/s
     iteration_duration.............: avg=26.49ms min=3.99ms  med=25.81ms max=338.44ms p(90)=36.97ms p(95)=40.58ms  p(99.9)=59.02ms 
     iterations.....................: 226383  1883.045558/s
     success_rate...................: 100.00% ✓ 226383      ✗ 0     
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

     checks.........................: 100.00% ✓ 547287      ✗ 0     
     data_received..................: 16 GB   133 MB/s
     data_sent......................: 219 MB  1.8 MB/s
     http_req_blocked...............: avg=2.87µs  min=861ns   med=2.11µs  max=3.42ms   p(90)=3.46µs  p(95)=4.14µs   p(99.9)=32.46µs 
     http_req_connecting............: avg=467ns   min=0s      med=0s      max=3.39ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.67ms min=1.86ms  med=31.7ms  max=278.9ms  p(90)=47.85ms p(95)=52.97ms  p(99.9)=77.46ms 
       { expected_response:true }...: avg=32.67ms min=1.86ms  med=31.7ms  max=278.9ms  p(90)=47.85ms p(95)=52.97ms  p(99.9)=77.46ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 182529
     http_req_receiving.............: avg=70.17µs min=25.66µs med=59.85µs max=140.95ms p(90)=95.11µs p(95)=110.29µs p(99.9)=684.22µs
     http_req_sending...............: avg=20.16µs min=4.66µs  med=9.78µs  max=174.56ms p(90)=15.41µs p(95)=19.18µs  p(99.9)=745.79µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.58ms min=1.81ms  med=31.62ms max=278.46ms p(90)=47.76ms p(95)=52.88ms  p(99.9)=77.36ms 
     http_reqs......................: 182529  1517.855169/s
     iteration_duration.............: avg=32.88ms min=3.58ms  med=31.89ms max=288.62ms p(90)=48.05ms p(95)=53.17ms  p(99.9)=77.75ms 
     iterations.....................: 182429  1517.0236/s
     success_rate...................: 100.00% ✓ 182429      ✗ 0     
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

     checks.........................: 100.00% ✓ 377052      ✗ 0     
     data_received..................: 11 GB   92 MB/s
     data_sent......................: 151 MB  1.3 MB/s
     http_req_blocked...............: avg=3.23µs  min=972ns   med=2.24µs  max=3.45ms   p(90)=3.76µs  p(95)=4.36µs   p(99.9)=35.59µs 
     http_req_connecting............: avg=677ns   min=0s      med=0s      max=3.41ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=47.48ms min=2.21ms  med=40.83ms max=307.7ms  p(90)=72.5ms  p(95)=90.64ms  p(99.9)=137.86ms
       { expected_response:true }...: avg=47.48ms min=2.21ms  med=40.83ms max=307.7ms  p(90)=72.5ms  p(95)=90.64ms  p(99.9)=137.86ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 125784
     http_req_receiving.............: avg=70.31µs min=25.33µs med=58.64µs max=50.6ms   p(90)=92.06µs p(95)=106.06µs p(99.9)=787.76µs
     http_req_sending...............: avg=20.06µs min=4.66µs  med=10.84µs max=169.1ms  p(90)=17.23µs p(95)=19.48µs  p(99.9)=638.24µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.39ms min=2.15ms  med=40.75ms max=307.2ms  p(90)=72.42ms p(95)=90.53ms  p(99.9)=137.35ms
     http_reqs......................: 125784  1045.265489/s
     iteration_duration.............: avg=47.73ms min=16.07ms med=41.04ms max=317.99ms p(90)=72.72ms p(95)=90.91ms  p(99.9)=139.35ms
     iterations.....................: 125684  1044.434489/s
     success_rate...................: 100.00% ✓ 125684      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.b599dcc2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 200685     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 81 MB   668 kB/s
     http_req_blocked...............: avg=4.29µs  min=1µs     med=2.8µs   max=3.53ms   p(90)=4.16µs   p(95)=4.66µs   p(99.9)=44.78µs 
     http_req_connecting............: avg=1.29µs  min=0s      med=0s      max=3.49ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=89.34ms min=4.21ms  med=88.79ms max=324.96ms p(90)=111.26ms p(95)=117.96ms p(99.9)=148.44ms
       { expected_response:true }...: avg=89.34ms min=4.21ms  med=88.79ms max=324.96ms p(90)=111.26ms p(95)=117.96ms p(99.9)=148.44ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 66995
     http_req_receiving.............: avg=74.66µs min=26.85µs med=67.33µs max=91.2ms   p(90)=97.69µs  p(95)=110.41µs p(99.9)=506.25µs
     http_req_sending...............: avg=18.33µs min=4.85µs  med=13.47µs max=44.22ms  p(90)=18.85µs  p(95)=20.65µs  p(99.9)=522.68µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=89.25ms min=4.14ms  med=88.7ms  max=324.32ms p(90)=111.17ms p(95)=117.87ms p(99.9)=148.34ms
     http_reqs......................: 66995   555.756981/s
     iteration_duration.............: avg=89.7ms  min=11.32ms med=89.05ms max=333.08ms p(90)=111.5ms  p(95)=118.2ms  p(99.9)=149.75ms
     iterations.....................: 66895   554.927431/s
     success_rate...................: 100.00% ✓ 66895      ✗ 0    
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

     checks.........................: 100.00% ✓ 185031     ✗ 0    
     data_received..................: 5.4 GB  45 MB/s
     data_sent......................: 74 MB   615 kB/s
     http_req_blocked...............: avg=3.42µs  min=992ns   med=2.47µs  max=2.57ms   p(90)=3.86µs   p(95)=4.38µs   p(99.9)=49.17µs 
     http_req_connecting............: avg=672ns   min=0s      med=0s      max=2.53ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=96.91ms min=4.09ms  med=96.22ms max=319.1ms  p(90)=119.68ms p(95)=126.9ms  p(99.9)=160.9ms 
       { expected_response:true }...: avg=96.91ms min=4.09ms  med=96.22ms max=319.1ms  p(90)=119.68ms p(95)=126.9ms  p(99.9)=160.9ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 61777
     http_req_receiving.............: avg=71.74µs min=27.55µs med=64.97µs max=48.66ms  p(90)=96.5µs   p(95)=108.9µs  p(99.9)=451.09µs
     http_req_sending...............: avg=23.29µs min=4.9µs   med=12.38µs max=82.46ms  p(90)=18.28µs  p(95)=20µs     p(99.9)=457.46µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=96.82ms min=3.94ms  med=96.13ms max=318.76ms p(90)=119.58ms p(95)=126.79ms p(99.9)=160.78ms
     http_reqs......................: 61777   512.470621/s
     iteration_duration.............: avg=97.29ms min=17.79ms med=96.47ms max=334.39ms p(90)=119.92ms p(95)=127.13ms p(99.9)=161.97ms
     iterations.....................: 61677   511.641072/s
     success_rate...................: 100.00% ✓ 61677      ✗ 0    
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

     checks.........................: 100.00% ✓ 132027     ✗ 0    
     data_received..................: 3.9 GB  32 MB/s
     data_sent......................: 53 MB   439 kB/s
     http_req_blocked...............: avg=5.34µs   min=1.26µs  med=3.14µs   max=3.49ms   p(90)=4.49µs   p(95)=5.07µs   p(99.9)=379.2µs 
     http_req_connecting............: avg=1.99µs   min=0s      med=0s       max=3.45ms   p(90)=0s       p(95)=0s       p(99.9)=348.04µs
     http_req_duration..............: avg=135.86ms min=5.23ms  med=143.12ms max=357.57ms p(90)=175.97ms p(95)=190.17ms p(99.9)=335.03ms
       { expected_response:true }...: avg=135.86ms min=5.23ms  med=143.12ms max=357.57ms p(90)=175.97ms p(95)=190.17ms p(99.9)=335.03ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 44109
     http_req_receiving.............: avg=79.94µs  min=33.24µs med=71.72µs  max=24.8ms   p(90)=103.54µs p(95)=115.52µs p(99.9)=743.01µs
     http_req_sending...............: avg=20.29µs  min=5.3µs   med=13.99µs  max=34.95ms  p(90)=19.33µs  p(95)=21.19µs  p(99.9)=582.11µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=135.76ms min=5.15ms  med=143.01ms max=357.5ms  p(90)=175.85ms p(95)=190.03ms p(99.9)=334.96ms
     http_reqs......................: 44109   365.169247/s
     iteration_duration.............: avg=136.39ms min=39.3ms  med=143.58ms max=357.76ms p(90)=176.24ms p(95)=190.46ms p(99.9)=335.22ms
     iterations.....................: 44009   364.341368/s
     success_rate...................: 100.00% ✓ 44009      ✗ 0    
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

     checks.........................: 100.00% ✓ 100812     ✗ 0    
     data_received..................: 3.0 GB  24 MB/s
     data_sent......................: 41 MB   335 kB/s
     http_req_blocked...............: avg=6.47µs   min=1.38µs  med=3.48µs   max=3.66ms   p(90)=4.89µs   p(95)=5.47µs   p(99.9)=1.34ms  
     http_req_connecting............: avg=2.76µs   min=0s      med=0s       max=3.62ms   p(90)=0s       p(95)=0s       p(99.9)=1.32ms  
     http_req_duration..............: avg=177.86ms min=7.28ms  med=177.81ms max=382.31ms p(90)=191.42ms p(95)=195.02ms p(99.9)=264.86ms
       { expected_response:true }...: avg=177.86ms min=7.28ms  med=177.81ms max=382.31ms p(90)=191.42ms p(95)=195.02ms p(99.9)=264.86ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33704
     http_req_receiving.............: avg=86.71µs  min=35.05µs med=83.61µs  max=8.79ms   p(90)=112.93µs p(95)=123.08µs p(99.9)=422.91µs
     http_req_sending...............: avg=23.27µs  min=6.29µs  med=16.75µs  max=48.06ms  p(90)=21.31µs  p(95)=23.18µs  p(99.9)=488.58µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=177.75ms min=7.2ms   med=177.72ms max=381.8ms  p(90)=191.32ms p(95)=194.92ms p(99.9)=264.75ms
     http_reqs......................: 33704   278.718636/s
     iteration_duration.............: avg=178.66ms min=22.82ms med=178.29ms max=389.57ms p(90)=191.68ms p(95)=195.32ms p(99.9)=267.82ms
     iterations.....................: 33604   277.891676/s
     success_rate...................: 100.00% ✓ 33604      ✗ 0    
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

