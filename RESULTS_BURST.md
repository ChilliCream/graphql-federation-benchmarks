## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-nightly-aot-11 | 16.8.0-p.31 | 4,983 | 4,992 | 4,973 | 0.1% | 123 MB | 25.4 KB |  |
| fusion-nightly-net-11 | 16.8.0-p.31 | 4,943 | 4,962 | 4,923 | 0.3% | 377 MB | 78.1 KB |  |
| fusion-net-11 | 16.7.8 | 4,851 | 4,868 | 4,847 | 0.2% | 386 MB | 81.5 KB |  |
| fusion-nightly-fed-net-11 | 16.8.0-p.31 | 4,833 | 4,980 | 4,827 | 1.4% | 365 MB | 77.2 KB |  |
| fusion-fed-net-11 | 16.7.8 | 4,828 | 4,833 | 4,819 | 0.1% | 407 MB | 86.2 KB |  |
| fusion-fed-aot-11 | 16.7.8 | 4,799 | 4,820 | 4,780 | 0.3% | 150 MB | 32.0 KB |  |
| nitro-router | 16.8.0-p.31 | 4,786 | 4,790 | 4,762 | 0.3% | 155 MB | 33.2 KB |  |
| fusion-nightly-fed-aot-11 | 16.8.0-p.31 | 4,754 | 4,760 | 4,718 | 0.4% | 115 MB | 24.7 KB |  |
| fusion-aot-11 | 16.7.8 | 4,705 | 4,756 | 4,528 | 1.9% | 144 MB | 31.4 KB |  |
| nitro-router-fed | 16.8.0-p.31 | 4,680 | 4,707 | 4,672 | 0.3% | 146 MB | 32.0 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,509 | 4,615 | 4,490 | 1.1% | 2,324 MB | 527.7 KB |  |
| hive-router-nightly | v0.3.24-nightly.642180d7 | 4,084 | 4,093 | 4,082 | 0.1% | 183 MB | 45.8 KB |  |
| hive-router | v0.3.21 | 3,942 | 3,953 | 3,940 | 0.1% | 181 MB | 47.1 KB |  |
| caliban | 3.2.1 | 1,354 | 1,359 | 1,352 | 0.2% | 11,146 MB | 8,429.5 KB |  |
| cosmo | 0.378.1 | 1,348 | 1,350 | 1,347 | 0.1% | 699 MB | 530.6 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 562 | 564 | 560 | 0.3% | 3,009 MB | 5,482.2 KB |  |
| hive-gateway | 2.15.10 | 264 | 265 | 261 | 0.6% | 3,697 MB | 14,339.7 KB |  |
| apollo-gateway | 2.14.4 | 240 | 241 | 238 | 0.5% | 2,471 MB | 10,541.0 KB |  |
| apollo-router | v2.19.1 | — | — | — | — | — | — | non-compatible response (12022 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.0-nightly.ddc9ae00 | — | — | — | — | — | — | non-compatible response (4070 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (181310 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-nightly-aot-11 (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 907719      ✗ 0     
     data_received..................: 27 GB   436 MB/s
     data_sent......................: 365 MB  6.0 MB/s
     http_req_blocked...............: avg=68.14µs  min=802ns    med=2.04µs  max=152.31ms p(90)=3.57µs   p(95)=4.65µs   p(99.9)=25.45ms 
     http_req_connecting............: avg=64.94µs  min=0s       med=0s      max=140.08ms p(90)=0s       p(95)=0s       p(99.9)=24.25ms 
     http_req_duration..............: avg=44.86ms  min=727.98µs med=37.88ms max=266.26ms p(90)=93.65ms  p(95)=116ms    p(99.9)=171.82ms
       { expected_response:true }...: avg=44.86ms  min=727.98µs med=37.88ms max=266.26ms p(90)=93.65ms  p(95)=116ms    p(99.9)=171.82ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 303573
     http_req_receiving.............: avg=370.54µs min=22.68µs  med=51.19µs max=165.84ms p(90)=193.51µs p(95)=339.65µs p(99.9)=49.19ms 
     http_req_sending...............: avg=157.99µs min=4.04µs   med=8.59µs  max=212.28ms p(90)=15.93µs  p(95)=108.84µs p(99.9)=28.4ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=44.34ms  min=682.85µs med=37.53ms max=248.98ms p(90)=92.41ms  p(95)=114.43ms p(99.9)=166.01ms
     http_reqs......................: 303573  4983.744704/s
     iteration_duration.............: avg=47.07ms  min=1.14ms   med=38.93ms max=352.35ms p(90)=99.22ms  p(95)=123.57ms p(99.9)=201.38ms
     iterations.....................: 302573  4967.327748/s
     success_rate...................: 100.00% ✓ 302573      ✗ 0     
     vus............................: 53      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-net-11 (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 899943      ✗ 0     
     data_received..................: 26 GB   433 MB/s
     data_sent......................: 362 MB  5.9 MB/s
     http_req_blocked...............: avg=67.88µs  min=781ns    med=2.01µs  max=131.58ms p(90)=3.61µs   p(95)=4.71µs   p(99.9)=26.71ms 
     http_req_connecting............: avg=64.54µs  min=0s       med=0s      max=131.54ms p(90)=0s       p(95)=0s       p(99.9)=26.38ms 
     http_req_duration..............: avg=45.21ms  min=698.45µs med=38.43ms max=301.95ms p(90)=93.94ms  p(95)=116.45ms p(99.9)=172.5ms 
       { expected_response:true }...: avg=45.21ms  min=698.45µs med=38.43ms max=301.95ms p(90)=93.94ms  p(95)=116.45ms p(99.9)=172.5ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 300981
     http_req_receiving.............: avg=340.94µs min=23.25µs  med=52.12µs max=179.5ms  p(90)=196.55µs p(95)=340.42µs p(99.9)=47.18ms 
     http_req_sending...............: avg=155.11µs min=4.06µs   med=8.51µs  max=131.91ms p(90)=15.75µs  p(95)=109.79µs p(99.9)=28.03ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=44.71ms  min=658.58µs med=38.07ms max=281.17ms p(90)=92.77ms  p(95)=115.05ms p(99.9)=165.83ms
     http_reqs......................: 300981  4943.165301/s
     iteration_duration.............: avg=47.47ms  min=921.8µs  med=39.42ms max=333.29ms p(90)=99.91ms  p(95)=124.47ms p(99.9)=206.96ms
     iterations.....................: 299981  4926.741788/s
     success_rate...................: 100.00% ✓ 299981      ✗ 0     
     vus............................: 52      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 883362      ✗ 0     
     data_received..................: 26 GB   425 MB/s
     data_sent......................: 355 MB  5.8 MB/s
     http_req_blocked...............: avg=68.61µs  min=781ns    med=2.09µs  max=130.7ms  p(90)=3.69µs   p(95)=4.77µs   p(99.9)=25.31ms 
     http_req_connecting............: avg=65.13µs  min=0s       med=0s      max=130.63ms p(90)=0s       p(95)=0s       p(99.9)=24.69ms 
     http_req_duration..............: avg=46.43ms  min=733.29µs med=39.28ms max=321.66ms p(90)=97.53ms  p(95)=120.15ms p(99.9)=174.91ms
       { expected_response:true }...: avg=46.43ms  min=733.29µs med=39.28ms max=321.66ms p(90)=97.53ms  p(95)=120.15ms p(99.9)=174.91ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 295454
     http_req_receiving.............: avg=345.53µs min=25.89µs  med=52.29µs max=131.11ms p(90)=201.13µs p(95)=350.37µs p(99.9)=49.47ms 
     http_req_sending...............: avg=155.13µs min=4.03µs   med=8.75µs  max=163.72ms p(90)=16.45µs  p(95)=112.14µs p(99.9)=27.5ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.93ms  min=691.57µs med=38.95ms max=312.49ms p(90)=96.32ms  p(95)=118.88ms p(99.9)=170.15ms
     http_reqs......................: 295454  4851.182656/s
     iteration_duration.............: avg=48.37ms  min=1.11ms   med=40.2ms  max=332.37ms p(90)=102.63ms p(95)=126.38ms p(99.9)=200.07ms
     iterations.....................: 294454  4834.763238/s
     success_rate...................: 100.00% ✓ 294454      ✗ 0     
     vus............................: 52      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-net-11 (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 880068      ✗ 0     
     data_received..................: 26 GB   423 MB/s
     data_sent......................: 354 MB  5.8 MB/s
     http_req_blocked...............: avg=79.51µs  min=902ns    med=2.57µs  max=162.98ms p(90)=4.04µs   p(95)=5.2µs    p(99.9)=31.8ms  
     http_req_connecting............: avg=75.08µs  min=0s       med=0s      max=162.88ms p(90)=0s       p(95)=0s       p(99.9)=30.49ms 
     http_req_duration..............: avg=45.83ms  min=700.54µs med=39.52ms max=289.88ms p(90)=93.8ms   p(95)=115.96ms p(99.9)=181.73ms
       { expected_response:true }...: avg=45.83ms  min=700.54µs med=39.52ms max=289.88ms p(90)=93.8ms   p(95)=115.96ms p(99.9)=181.73ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 294356
     http_req_receiving.............: avg=439.35µs min=25.72µs  med=54.51µs max=200.96ms p(90)=208.79µs p(95)=358.85µs p(99.9)=58.77ms 
     http_req_sending...............: avg=178.62µs min=3.95µs   med=9.09µs  max=229.04ms p(90)=16.78µs  p(95)=114.6µs  p(99.9)=32.78ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.22ms  min=661.44µs med=39.11ms max=289.49ms p(90)=92.51ms  p(95)=114.23ms p(99.9)=169.07ms
     http_reqs......................: 294356  4833.521346/s
     iteration_duration.............: avg=48.55ms  min=1.17ms   med=40.43ms max=415.76ms p(90)=101.6ms  p(95)=126.38ms p(99.9)=213.39ms
     iterations.....................: 293356  4817.100681/s
     success_rate...................: 100.00% ✓ 293356      ✗ 0     
     vus............................: 52      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 879558      ✗ 0     
     data_received..................: 26 GB   423 MB/s
     data_sent......................: 353 MB  5.8 MB/s
     http_req_blocked...............: avg=69.26µs  min=802ns    med=2.13µs  max=156.93ms p(90)=3.78µs   p(95)=4.89µs   p(99.9)=25.9ms  
     http_req_connecting............: avg=65.47µs  min=0s       med=0s      max=146.95ms p(90)=0s       p(95)=0s       p(99.9)=25.67ms 
     http_req_duration..............: avg=46.41ms  min=741.91µs med=39.39ms max=309.17ms p(90)=96.38ms  p(95)=118.94ms p(99.9)=172.57ms
       { expected_response:true }...: avg=46.41ms  min=741.91µs med=39.39ms max=309.17ms p(90)=96.38ms  p(95)=118.94ms p(99.9)=172.57ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 294186
     http_req_receiving.............: avg=341.85µs min=24.89µs  med=52.45µs max=191.61ms p(90)=204.75µs p(95)=352.22µs p(99.9)=44.91ms 
     http_req_sending...............: avg=157.45µs min=4.15µs   med=8.72µs  max=120.13ms p(90)=16.25µs  p(95)=111.75µs p(99.9)=28.75ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.91ms  min=690.37µs med=39.04ms max=308.95ms p(90)=95.21ms  p(95)=117.7ms  p(99.9)=169.82ms
     http_reqs......................: 294186  4828.760703/s
     iteration_duration.............: avg=48.58ms  min=1.14ms   med=40.23ms max=343.9ms  p(90)=102.25ms p(95)=127.81ms p(99.9)=202.47ms
     iterations.....................: 293186  4812.346732/s
     success_rate...................: 100.00% ✓ 293186      ✗ 0     
     vus............................: 54      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 874887      ✗ 0     
     data_received..................: 26 GB   420 MB/s
     data_sent......................: 352 MB  5.8 MB/s
     http_req_blocked...............: avg=64.83µs  min=752ns    med=2.06µs  max=139.09ms p(90)=3.67µs   p(95)=4.82µs   p(99.9)=23.05ms 
     http_req_connecting............: avg=61.23µs  min=0s       med=0s      max=138.77ms p(90)=0s       p(95)=0s       p(99.9)=22.44ms 
     http_req_duration..............: avg=47.01ms  min=781.18µs med=39.71ms max=256.36ms p(90)=99.35ms  p(95)=123.36ms p(99.9)=177.05ms
       { expected_response:true }...: avg=47.01ms  min=781.18µs med=39.71ms max=256.36ms p(90)=99.35ms  p(95)=123.36ms p(99.9)=177.05ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 292629
     http_req_receiving.............: avg=332.53µs min=24.74µs  med=51.6µs  max=106.48ms p(90)=205.47µs p(95)=362.36µs p(99.9)=46.05ms 
     http_req_sending...............: avg=150.28µs min=3.99µs   med=8.63µs  max=154.05ms p(90)=16.84µs  p(95)=115.7µs  p(99.9)=27.34ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.53ms  min=732.26µs med=39.4ms  max=240.96ms p(90)=98.14ms  p(95)=122.13ms p(99.9)=172.81ms
     http_reqs......................: 292629  4799.431752/s
     iteration_duration.............: avg=48.84ms  min=1.29ms   med=40.42ms max=358.78ms p(90)=103.89ms p(95)=129.72ms p(99.9)=211.34ms
     iterations.....................: 291629  4783.030671/s
     success_rate...................: 100.00% ✓ 291629      ✗ 0     
     vus............................: 55      min=0         max=498 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 871437      ✗ 0     
     data_received..................: 26 GB   419 MB/s
     data_sent......................: 350 MB  5.8 MB/s
     http_req_blocked...............: avg=77.18µs  min=932ns    med=2.58µs  max=162.58ms p(90)=4.04µs   p(95)=5.17µs   p(99.9)=31.62ms 
     http_req_connecting............: avg=72.62µs  min=0s       med=0s      max=139.7ms  p(90)=0s       p(95)=0s       p(99.9)=30.75ms 
     http_req_duration..............: avg=46.76ms  min=725.58µs med=39.95ms max=321.88ms p(90)=97.05ms  p(95)=120.83ms p(99.9)=178.62ms
       { expected_response:true }...: avg=46.76ms  min=725.58µs med=39.95ms max=321.88ms p(90)=97.05ms  p(95)=120.83ms p(99.9)=178.62ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 291479
     http_req_receiving.............: avg=367.7µs  min=22.77µs  med=53.79µs max=134.92ms p(90)=214.25µs p(95)=361.35µs p(99.9)=50.78ms 
     http_req_sending...............: avg=168.03µs min=3.88µs   med=8.87µs  max=85.59ms  p(90)=16.6µs   p(95)=117.68µs p(99.9)=30.31ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.22ms  min=680.26µs med=39.59ms max=313.37ms p(90)=95.77ms  p(95)=119.38ms p(99.9)=175.07ms
     http_reqs......................: 291479  4786.45063/s
     iteration_duration.............: avg=49.03ms  min=1.11ms   med=40.85ms max=337.2ms  p(90)=103.42ms p(95)=129.51ms p(99.9)=209.68ms
     iterations.....................: 290479  4770.029376/s
     success_rate...................: 100.00% ✓ 290479      ✗ 0     
     vus............................: 52      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-aot-11 (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 865968      ✗ 0     
     data_received..................: 25 GB   416 MB/s
     data_sent......................: 348 MB  5.7 MB/s
     http_req_blocked...............: avg=73.42µs  min=851ns    med=2.58µs  max=222.71ms p(90)=4.06µs   p(95)=5.2µs    p(99.9)=28.16ms 
     http_req_connecting............: avg=69.36µs  min=0s       med=0s      max=222.64ms p(90)=0s       p(95)=0s       p(99.9)=27.29ms 
     http_req_duration..............: avg=46.91ms  min=734.2µs  med=39.71ms max=321.46ms p(90)=97.84ms  p(95)=120.77ms p(99.9)=182.11ms
       { expected_response:true }...: avg=46.91ms  min=734.2µs  med=39.71ms max=321.46ms p(90)=97.84ms  p(95)=120.77ms p(99.9)=182.11ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 289656
     http_req_receiving.............: avg=394.1µs  min=24.64µs  med=54.57µs max=182.14ms p(90)=214.79µs p(95)=362.97µs p(99.9)=51.26ms 
     http_req_sending...............: avg=172.47µs min=4µs      med=9.12µs  max=244.94ms p(90)=16.91µs  p(95)=116.45µs p(99.9)=31.42ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.35ms  min=689.94µs med=39.32ms max=312.61ms p(90)=96.49ms  p(95)=119.37ms p(99.9)=173.5ms 
     http_reqs......................: 289656  4754.228281/s
     iteration_duration.............: avg=49.35ms  min=908.8µs  med=40.98ms max=329.32ms p(90)=104.12ms p(95)=128.9ms  p(99.9)=211.34ms
     iterations.....................: 288656  4737.81492/s
     success_rate...................: 100.00% ✓ 288656      ✗ 0     
     vus............................: 54      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 857637     ✗ 0     
     data_received..................: 25 GB   412 MB/s
     data_sent......................: 345 MB  5.7 MB/s
     http_req_blocked...............: avg=58.46µs  min=792ns    med=2.23µs  max=126.32ms p(90)=3.81µs   p(95)=4.93µs   p(99.9)=19.3ms  
     http_req_connecting............: avg=55.33µs  min=0s       med=0s      max=126.27ms p(90)=0s       p(95)=0s       p(99.9)=18.94ms 
     http_req_duration..............: avg=48.4ms   min=788.57µs med=40.3ms  max=317.63ms p(90)=104.23ms p(95)=130.6ms  p(99.9)=183.22ms
       { expected_response:true }...: avg=48.4ms   min=788.57µs med=40.3ms  max=317.63ms p(90)=104.23ms p(95)=130.6ms  p(99.9)=183.22ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 286879
     http_req_receiving.............: avg=314.63µs min=22.35µs  med=50.55µs max=104.62ms p(90)=211.51µs p(95)=373.77µs p(99.9)=42.58ms 
     http_req_sending...............: avg=140.7µs  min=3.99µs   med=8.67µs  max=150.25ms p(90)=16.98µs  p(95)=119.69µs p(99.9)=25.37ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.94ms  min=747.25µs med=40.01ms max=297.26ms p(90)=103.1ms  p(95)=129.48ms p(99.9)=178.66ms
     http_reqs......................: 286879  4705.05939/s
     iteration_duration.............: avg=49.83ms  min=1.3ms    med=41.03ms max=334.27ms p(90)=107.19ms p(95)=135.08ms p(99.9)=204.15ms
     iterations.....................: 285879  4688.65854/s
     success_rate...................: 100.00% ✓ 285879     ✗ 0     
     vus............................: 56      min=0        max=498 
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 852732      ✗ 0     
     data_received..................: 25 GB   410 MB/s
     data_sent......................: 343 MB  5.6 MB/s
     http_req_blocked...............: avg=78.59µs  min=992ns    med=2.68µs  max=140.72ms p(90)=4.16µs   p(95)=5.29µs   p(99.9)=32.63ms 
     http_req_connecting............: avg=74.54µs  min=0s       med=0s      max=140.66ms p(90)=0s       p(95)=0s       p(99.9)=31.83ms 
     http_req_duration..............: avg=47.56ms  min=742.49µs med=40.86ms max=276.42ms p(90)=98.01ms  p(95)=120.89ms p(99.9)=180.27ms
       { expected_response:true }...: avg=47.56ms  min=742.49µs med=40.86ms max=276.42ms p(90)=98.01ms  p(95)=120.89ms p(99.9)=180.27ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 285244
     http_req_receiving.............: avg=389.22µs min=22.66µs  med=56.92µs max=242.96ms p(90)=211.16µs p(95)=363.22µs p(99.9)=51.5ms  
     http_req_sending...............: avg=177.16µs min=4.13µs   med=9.5µs   max=242.89ms p(90)=17.21µs  p(95)=117.89µs p(99.9)=31.69ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.99ms  min=698.21µs med=40.45ms max=251.83ms p(90)=96.78ms  p(95)=119.39ms p(99.9)=174.75ms
     http_reqs......................: 285244  4680.718281/s
     iteration_duration.............: avg=50.11ms  min=1.09ms   med=41.89ms max=380.17ms p(90)=105.1ms  p(95)=130.17ms p(99.9)=212.67ms
     iterations.....................: 284244  4664.308757/s
     success_rate...................: 100.00% ✓ 284244      ✗ 0     
     vus............................: 54      min=0         max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 821448      ✗ 0     
     data_received..................: 24 GB   394 MB/s
     data_sent......................: 330 MB  5.4 MB/s
     http_req_blocked...............: avg=68.49µs  min=942ns    med=2.79µs  max=133.69ms p(90)=4.48µs   p(95)=5.63µs   p(99.9)=23.98ms 
     http_req_connecting............: avg=64.61µs  min=0s       med=0s      max=133.48ms p(90)=0s       p(95)=0s       p(99.9)=23.64ms 
     http_req_duration..............: avg=50.06ms  min=744.96µs med=41.48ms max=263.17ms p(90)=106.39ms p(95)=132.93ms p(99.9)=200.25ms
       { expected_response:true }...: avg=50.06ms  min=744.96µs med=41.48ms max=263.17ms p(90)=106.39ms p(95)=132.93ms p(99.9)=200.25ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 274816
     http_req_receiving.............: avg=397.64µs min=21.47µs  med=54.57µs max=187.55ms p(90)=225.93µs p(95)=404.33µs p(99.9)=56.98ms 
     http_req_sending...............: avg=155.67µs min=3.95µs   med=9.69µs  max=147.36ms p(90)=18.48µs  p(95)=127.94µs p(99.9)=28.7ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=49.51ms  min=702.75µs med=41.14ms max=263.09ms p(90)=104.98ms p(95)=131.26ms p(99.9)=194.1ms 
     http_reqs......................: 274816  4509.26154/s
     iteration_duration.............: avg=52.03ms  min=1.23ms   med=42.43ms max=367.92ms p(90)=110.84ms p(95)=139.77ms p(99.9)=225.54ms
     iterations.....................: 273816  4492.853247/s
     success_rate...................: 100.00% ✓ 273816      ✗ 0     
     vus............................: 54      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.24-nightly.642180d7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 745527      ✗ 0     
     data_received..................: 22 GB   357 MB/s
     data_sent......................: 300 MB  4.9 MB/s
     http_req_blocked...............: avg=58.85µs  min=1.03µs   med=2.88µs  max=179.21ms p(90)=4.73µs   p(95)=6.09µs   p(99.9)=18.43ms 
     http_req_connecting............: avg=54.51µs  min=0s       med=0s      max=178.92ms p(90)=0s       p(95)=0s       p(99.9)=18ms    
     http_req_duration..............: avg=55.92ms  min=895.49µs med=47.64ms max=315.75ms p(90)=119.4ms  p(95)=152.22ms p(99.9)=217.93ms
       { expected_response:true }...: avg=55.92ms  min=895.49µs med=47.64ms max=315.75ms p(90)=119.4ms  p(95)=152.22ms p(99.9)=217.93ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 249509
     http_req_receiving.............: avg=337.69µs min=23.16µs  med=56.35µs max=145.52ms p(90)=228.44µs p(95)=414µs    p(99.9)=49.1ms  
     http_req_sending...............: avg=140.91µs min=4.17µs   med=10.17µs max=222.76ms p(90)=19.78µs  p(95)=134.89µs p(99.9)=24.64ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=55.44ms  min=848.65µs med=47.35ms max=289.44ms p(90)=118.38ms p(95)=151.02ms p(99.9)=206.4ms 
     http_reqs......................: 249509  4084.742337/s
     iteration_duration.............: avg=57.32ms  min=1.59ms   med=48.42ms max=359.82ms p(90)=122.2ms  p(95)=156.11ms p(99.9)=230.25ms
     iterations.....................: 248509  4068.371214/s
     success_rate...................: 100.00% ✓ 248509      ✗ 0     
     vus............................: 61      min=0         max=497 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 719430      ✗ 0     
     data_received..................: 21 GB   345 MB/s
     data_sent......................: 289 MB  4.7 MB/s
     http_req_blocked...............: avg=49.93µs  min=841ns    med=2.7µs   max=117.74ms p(90)=4.45µs   p(95)=5.72µs   p(99.9)=9.52ms  
     http_req_connecting............: avg=45.68µs  min=0s       med=0s      max=117.44ms p(90)=0s       p(95)=0s       p(99.9)=8.81ms  
     http_req_duration..............: avg=58.06ms  min=863µs    med=49.01ms max=325.17ms p(90)=123.65ms p(95)=154.14ms p(99.9)=218.06ms
       { expected_response:true }...: avg=58.06ms  min=863µs    med=49.01ms max=325.17ms p(90)=123.65ms p(95)=154.14ms p(99.9)=218.06ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 240810
     http_req_receiving.............: avg=280.39µs min=25.96µs  med=55.36µs max=201.02ms p(90)=227µs    p(95)=409.33µs p(99.9)=42.34ms 
     http_req_sending...............: avg=123.22µs min=4.18µs   med=9.42µs  max=136.09ms p(90)=18.47µs  p(95)=136.22µs p(99.9)=22.36ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=57.65ms  min=818.75µs med=48.71ms max=302.99ms p(90)=122.67ms p(95)=153.23ms p(99.9)=213.5ms 
     http_reqs......................: 240810  3942.629331/s
     iteration_duration.............: avg=59.42ms  min=1.49ms   med=50.04ms max=335.32ms p(90)=126.53ms p(95)=157.95ms p(99.9)=231.03ms
     iterations.....................: 239810  3926.256965/s
     success_rate...................: 100.00% ✓ 239810      ✗ 0     
     vus............................: 60      min=0         max=497 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 250194      ✗ 0    
     data_received..................: 7.4 GB  118 MB/s
     data_sent......................: 101 MB  1.6 MB/s
     http_req_blocked...............: avg=5.14µs   min=1.08µs  med=2.85µs   max=11.61ms  p(90)=4.48µs   p(95)=5.39µs   p(99.9)=245.52µs
     http_req_connecting............: avg=1.66µs   min=0s      med=0s       max=11.55ms  p(90)=0s       p(95)=0s       p(99.9)=175.6µs 
     http_req_duration..............: avg=169.02ms min=1.95ms  med=141.13ms max=793.5ms  p(90)=353.82ms p(95)=413.01ms p(99.9)=653.02ms
       { expected_response:true }...: avg=169.02ms min=1.95ms  med=141.13ms max=793.5ms  p(90)=353.82ms p(95)=413.01ms p(99.9)=653.02ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 84398
     http_req_receiving.............: avg=72.91µs  min=29.96µs med=59.93µs  max=5.85ms   p(90)=94.46µs  p(95)=108.34µs p(99.9)=1.58ms  
     http_req_sending...............: avg=31.32µs  min=5.15µs  med=11.78µs  max=135.28ms p(90)=17.32µs  p(95)=20.48µs  p(99.9)=3.42ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=168.92ms min=1.89ms  med=141.02ms max=793.43ms p(90)=353.71ms p(95)=412.93ms p(99.9)=652.95ms
     http_reqs......................: 84398   1354.306878/s
     iteration_duration.............: avg=171.28ms min=7.47ms  med=143.71ms max=793.77ms p(90)=355.19ms p(95)=413.99ms p(99.9)=654.02ms
     iterations.....................: 83398   1338.260208/s
     success_rate...................: 100.00% ✓ 83398       ✗ 0    
     vus............................: 72      min=0         max=495
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 249720      ✗ 0    
     data_received..................: 7.4 GB  118 MB/s
     data_sent......................: 101 MB  1.6 MB/s
     http_req_blocked...............: avg=4.46µs   min=961ns  med=2.24µs   max=8.96ms   p(90)=3.88µs   p(95)=4.82µs   p(99.9)=266.73µs
     http_req_connecting............: avg=1.59µs   min=0s     med=0s       max=8.91ms   p(90)=0s       p(95)=0s       p(99.9)=209.03µs
     http_req_duration..............: avg=169.28ms min=2.03ms med=169.26ms max=459.07ms p(90)=319.84ms p(95)=343.09ms p(99.9)=413.24ms
       { expected_response:true }...: avg=169.28ms min=2.03ms med=169.26ms max=459.07ms p(90)=319.84ms p(95)=343.09ms p(99.9)=413.24ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 84240
     http_req_receiving.............: avg=73µs     min=25.9µs med=59.25µs  max=39.73ms  p(90)=96.33µs  p(95)=110.55µs p(99.9)=1.51ms  
     http_req_sending...............: avg=27.92µs  min=4.98µs med=10.76µs  max=108.26ms p(90)=17.42µs  p(95)=20.93µs  p(99.9)=3.01ms  
     http_req_tls_handshaking.......: avg=0s       min=0s     med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=169.18ms min=1.95ms med=169.16ms max=459ms    p(90)=319.74ms p(95)=342.98ms p(99.9)=413.18ms
     http_reqs......................: 84240   1348.39039/s
     iteration_duration.............: avg=171.54ms min=4.49ms med=171.76ms max=459.28ms p(90)=320.5ms  p(95)=343.7ms  p(99.9)=413.47ms
     iterations.....................: 83240   1332.383856/s
     success_rate...................: 100.00% ✓ 83240       ✗ 0    
     vus............................: 78      min=0         max=493
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 105273     ✗ 0    
     data_received..................: 3.2 GB  49 MB/s
     data_sent......................: 43 MB   676 kB/s
     http_req_blocked...............: avg=7.53µs   min=1.18µs  med=3.23µs   max=16.91ms  p(90)=4.92µs   p(95)=5.96µs   p(99.9)=459.14µs
     http_req_connecting............: avg=3.36µs   min=0s      med=0s       max=16.86ms  p(90)=0s       p(95)=0s       p(99.9)=428.28µs
     http_req_duration..............: avg=397.53ms min=3.33ms  med=367.1ms  max=1.47s    p(90)=792.28ms p(95)=865.85ms p(99.9)=1.24s   
       { expected_response:true }...: avg=397.53ms min=3.33ms  med=367.1ms  max=1.47s    p(90)=792.28ms p(95)=865.85ms p(99.9)=1.24s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 36091
     http_req_receiving.............: avg=93.13µs  min=29.64µs med=70.4µs   max=190.97ms p(90)=107.91µs p(95)=121.62µs p(99.9)=1.07ms  
     http_req_sending...............: avg=28.53µs  min=5.45µs  med=14.28µs  max=79.07ms  p(90)=20.76µs  p(95)=23.33µs  p(99.9)=2.69ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=397.4ms  min=3.28ms  med=366.96ms max=1.47s    p(90)=792.22ms p(95)=865.75ms p(99.9)=1.24s   
     http_reqs......................: 36091   562.878471/s
     iteration_duration.............: avg=409.11ms min=24.39ms med=381.6ms  max=1.47s    p(90)=795.44ms p(95)=868.59ms p(99.9)=1.25s   
     iterations.....................: 35091   547.282382/s
     success_rate...................: 100.00% ✓ 35091      ✗ 0    
     vus............................: 63      min=0        max=497
     vus_max........................: 500     min=500      max=500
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

     checks.........................: 100.00% ✓ 50337      ✗ 0    
     data_received..................: 1.6 GB  23 MB/s
     data_sent......................: 21 MB   318 kB/s
     http_req_blocked...............: avg=13.02µs  min=1.11µs  med=2.98µs   max=10.53ms p(90)=4.61µs   p(95)=6.02µs   p(99.9)=2.18ms
     http_req_connecting............: avg=8.55µs   min=0s      med=0s       max=10.47ms p(90)=0s       p(95)=0s       p(99.9)=2.16ms
     http_req_duration..............: avg=816.7ms  min=5.27ms  med=722.5ms  max=4.65s   p(90)=1.62s    p(95)=1.92s    p(99.9)=3.42s 
       { expected_response:true }...: avg=816.7ms  min=5.27ms  med=722.5ms  max=4.65s   p(90)=1.62s    p(95)=1.92s    p(99.9)=3.42s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 17779
     http_req_receiving.............: avg=101.54µs min=34.14µs med=84.2µs   max=74.35ms p(90)=121.18µs p(95)=136.36µs p(99.9)=1.09ms
     http_req_sending...............: avg=30.09µs  min=5.34µs  med=15.51µs  max=64.14ms p(90)=20.47µs  p(95)=23.45µs  p(99.9)=2.62ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=816.57ms min=5.19ms  med=722.39ms max=4.65s   p(90)=1.62s    p(95)=1.92s    p(99.9)=3.42s 
     http_reqs......................: 17779   264.912664/s
     iteration_duration.............: avg=865.41ms min=33.96ms med=793.84ms max=4.66s   p(90)=1.63s    p(95)=1.94s    p(99.9)=3.44s 
     iterations.....................: 16779   250.012351/s
     success_rate...................: 100.00% ✓ 16779      ✗ 0    
     vus............................: 60      min=0        max=500
     vus_max........................: 500     min=500      max=500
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

     checks.........................: 100.00% ✓ 46422      ✗ 0    
     data_received..................: 1.4 GB  21 MB/s
     data_sent......................: 20 MB   289 kB/s
     http_req_blocked...............: avg=14.49µs  min=952ns   med=3.35µs   max=6.1ms   p(90)=5.07µs   p(95)=6.53µs   p(99.9)=2.2ms 
     http_req_connecting............: avg=9.46µs   min=0s      med=0s       max=6.04ms  p(90)=0s       p(95)=0s       p(99.9)=2.18ms
     http_req_duration..............: avg=880.64ms min=7.53ms  med=809.81ms max=2.99s   p(90)=1.79s    p(95)=1.92s    p(99.9)=2.71s 
       { expected_response:true }...: avg=880.64ms min=7.53ms  med=809.81ms max=2.99s   p(90)=1.79s    p(95)=1.92s    p(99.9)=2.71s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 16474
     http_req_receiving.............: avg=111.34µs min=35.51µs med=87.51µs  max=94.46ms p(90)=126.95µs p(95)=143.12µs p(99.9)=1.02ms
     http_req_sending...............: avg=33.6µs   min=6.09µs  med=16.84µs  max=61.38ms p(90)=22.26µs  p(95)=25.74µs  p(99.9)=2.96ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=880.49ms min=7.43ms  med=809.72ms max=2.99s   p(90)=1.79s    p(95)=1.92s    p(99.9)=2.71s 
     http_reqs......................: 16474   240.791982/s
     iteration_duration.............: avg=937.55ms min=62.66ms med=873.91ms max=3s      p(90)=1.81s    p(95)=1.93s    p(99.9)=2.75s 
     iterations.....................: 15474   226.175496/s
     success_rate...................: 100.00% ✓ 15474      ✗ 0    
     vus............................: 76      min=0        max=499
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

