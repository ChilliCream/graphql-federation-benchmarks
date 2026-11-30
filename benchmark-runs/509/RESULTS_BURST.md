## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router-fed | 16.8.0-p.25 | 4,898 | 4,909 | 4,896 | 0.1% | 150 MB | 31.4 KB |  |
| fusion-nightly-fed-net-11 | 16.8.0-p.25 | 4,891 | 4,901 | 4,880 | 0.2% | 377 MB | 78.9 KB |  |
| fusion-nightly-fed-aot-11 | 16.8.0-p.25 | 4,871 | 4,920 | 4,772 | 1.3% | 127 MB | 26.7 KB |  |
| fusion-net-11 | 16.7.7 | 4,861 | 4,873 | 4,859 | 0.1% | 402 MB | 84.7 KB |  |
| fusion-nightly-aot-11 | 16.8.0-p.25 | 4,859 | 4,893 | 4,775 | 1.1% | 126 MB | 26.6 KB |  |
| fusion-fed-net-11 | 16.7.7 | 4,835 | 4,847 | 4,825 | 0.2% | 412 MB | 87.3 KB |  |
| nitro-router | 16.8.0-p.25 | 4,826 | 4,842 | 4,818 | 0.2% | 149 MB | 31.6 KB |  |
| fusion-aot-11 | 16.7.7 | 4,802 | 4,823 | 4,797 | 0.2% | 153 MB | 32.5 KB |  |
| fusion-nightly-net-11 | 16.8.0-p.25 | 4,799 | 4,808 | 4,794 | 0.1% | 379 MB | 80.8 KB |  |
| fusion-fed-aot-11 | 16.7.7 | 4,683 | 4,817 | 4,670 | 1.3% | 152 MB | 33.3 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,558 | 4,649 | 4,504 | 1.2% | 2,304 MB | 517.7 KB |  |
| hive-router-nightly | v0.3.21-nightly.ea594d00 | 4,159 | 4,170 | 4,139 | 0.3% | 188 MB | 46.3 KB |  |
| hive-router | v0.3.21 | 3,959 | 3,995 | 3,933 | 0.6% | 214 MB | 55.3 KB |  |
| caliban | 3.2.1 | 1,548 | 1,551 | 1,544 | 0.2% | 11,102 MB | 7,343.7 KB |  |
| cosmo | 0.378.1 | 1,339 | 1,341 | 1,337 | 0.1% | 592 MB | 452.6 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 556 | 562 | 550 | 0.8% | 3,040 MB | 5,598.0 KB |  |
| hive-gateway | 2.15.10 | 278 | 280 | 275 | 0.7% | 3,636 MB | 13,392.6 KB |  |
| apollo-gateway | 2.14.4 | 242 | 243 | 242 | 0.2% | 2,455 MB | 10,387.4 KB |  |
| apollo-router | v2.19.1 | — | — | — | — | — | — | non-compatible response (25006 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.0-nightly.77e41c87 | — | — | — | — | — | — | non-compatible response (2782 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (178411 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 892254      ✗ 0     
     data_received..................: 26 GB   429 MB/s
     data_sent......................: 359 MB  5.9 MB/s
     http_req_blocked...............: avg=71.73µs  min=811ns    med=2.14µs  max=199.47ms p(90)=3.71µs   p(95)=4.79µs   p(99.9)=26.55ms 
     http_req_connecting............: avg=68.45µs  min=0s       med=0s      max=199.29ms p(90)=0s       p(95)=0s       p(99.9)=26.01ms 
     http_req_duration..............: avg=45.56ms  min=732.75µs med=38.83ms max=253.87ms p(90)=94.08ms  p(95)=116.83ms p(99.9)=174.33ms
       { expected_response:true }...: avg=45.56ms  min=732.75µs med=38.83ms max=253.87ms p(90)=94.08ms  p(95)=116.83ms p(99.9)=174.33ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 298418
     http_req_receiving.............: avg=368.98µs min=22.77µs  med=52.68µs max=146.21ms p(90)=199.15µs p(95)=343.88µs p(99.9)=49.68ms 
     http_req_sending...............: avg=156.75µs min=4.04µs   med=8.99µs  max=207.24ms p(90)=16.54µs  p(95)=109.73µs p(99.9)=27.39ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.04ms  min=691.72µs med=38.47ms max=253.76ms p(90)=92.74ms  p(95)=115.55ms p(99.9)=168.44ms
     http_reqs......................: 298418  4898.716271/s
     iteration_duration.............: avg=47.89ms  min=1.25ms   med=39.87ms max=327.44ms p(90)=100.62ms p(95)=125.89ms p(99.9)=198.94ms
     iterations.....................: 297418  4882.300652/s
     success_rate...................: 100.00% ✓ 297418      ✗ 0     
     vus............................: 53      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-net-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 890712      ✗ 0     
     data_received..................: 26 GB   428 MB/s
     data_sent......................: 358 MB  5.9 MB/s
     http_req_blocked...............: avg=76.86µs  min=781ns    med=2.1µs   max=152ms    p(90)=3.65µs   p(95)=4.72µs   p(99.9)=30.09ms 
     http_req_connecting............: avg=73.7µs   min=0s       med=0s      max=151.92ms p(90)=0s       p(95)=0s       p(99.9)=29.91ms 
     http_req_duration..............: avg=45.88ms  min=728.15µs med=39.31ms max=293.67ms p(90)=94.61ms  p(95)=116.29ms p(99.9)=172.12ms
       { expected_response:true }...: avg=45.88ms  min=728.15µs med=39.31ms max=293.67ms p(90)=94.61ms  p(95)=116.29ms p(99.9)=172.12ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 297904
     http_req_receiving.............: avg=407.76µs min=21.63µs  med=53.36µs max=148.51ms p(90)=201.38µs p(95)=342.96µs p(99.9)=57.18ms 
     http_req_sending...............: avg=169.63µs min=3.97µs   med=8.68µs  max=130.02ms p(90)=15.64µs  p(95)=108.16µs p(99.9)=31.82ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.3ms   min=684.24µs med=38.92ms max=246.19ms p(90)=93.17ms  p(95)=114.39ms p(99.9)=165.61ms
     http_reqs......................: 297904  4891.21786/s
     iteration_duration.............: avg=47.97ms  min=1.14ms   med=40.29ms max=354.43ms p(90)=100.2ms  p(95)=124.39ms p(99.9)=202.42ms
     iterations.....................: 296904  4874.799088/s
     success_rate...................: 100.00% ✓ 296904      ✗ 0     
     vus............................: 53      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-aot-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 887568      ✗ 0     
     data_received..................: 26 GB   426 MB/s
     data_sent......................: 357 MB  5.9 MB/s
     http_req_blocked...............: avg=65.61µs  min=781ns    med=2.08µs  max=131.44ms p(90)=3.65µs   p(95)=4.72µs   p(99.9)=24.47ms 
     http_req_connecting............: avg=62.05µs  min=0s       med=0s      max=131.21ms p(90)=0s       p(95)=0s       p(99.9)=23.5ms  
     http_req_duration..............: avg=45.82ms  min=751.99µs med=38.62ms max=336.49ms p(90)=96.59ms  p(95)=119.4ms  p(99.9)=173.92ms
       { expected_response:true }...: avg=45.82ms  min=751.99µs med=38.62ms max=336.49ms p(90)=96.59ms  p(95)=119.4ms  p(99.9)=173.92ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 296856
     http_req_receiving.............: avg=337.67µs min=22.77µs  med=52.5µs  max=151.1ms  p(90)=199.12µs p(95)=348.09µs p(99.9)=47.93ms 
     http_req_sending...............: avg=153.17µs min=3.93µs   med=8.51µs  max=229.17ms p(90)=15.8µs   p(95)=111.61µs p(99.9)=28.81ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.33ms  min=707.17µs med=38.31ms max=327.87ms p(90)=95.3ms   p(95)=118.18ms p(99.9)=168.33ms
     http_reqs......................: 296856  4871.922419/s
     iteration_duration.............: avg=48.14ms  min=1.3ms    med=39.67ms max=346.47ms p(90)=102.34ms p(95)=127.34ms p(99.9)=204.14ms
     iterations.....................: 295856  4855.510683/s
     success_rate...................: 100.00% ✓ 295856      ✗ 0     
     vus............................: 53      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.7.7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 885546      ✗ 0     
     data_received..................: 26 GB   425 MB/s
     data_sent......................: 356 MB  5.8 MB/s
     http_req_blocked...............: avg=72.65µs  min=791ns    med=2.02µs  max=134.46ms p(90)=3.57µs   p(95)=4.66µs   p(99.9)=29.08ms 
     http_req_connecting............: avg=68.52µs  min=0s       med=0s      max=134.23ms p(90)=0s       p(95)=0s       p(99.9)=28.38ms 
     http_req_duration..............: avg=46.24ms  min=740.62µs med=39.26ms max=278.37ms p(90)=96.47ms  p(95)=119.31ms p(99.9)=176.62ms
       { expected_response:true }...: avg=46.24ms  min=740.62µs med=39.26ms max=278.37ms p(90)=96.47ms  p(95)=119.31ms p(99.9)=176.62ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 296182
     http_req_receiving.............: avg=349.16µs min=22.27µs  med=52.15µs max=112.58ms p(90)=203.85µs p(95)=353.51µs p(99.9)=48.57ms 
     http_req_sending...............: avg=154.68µs min=4.09µs   med=8.41µs  max=136.7ms  p(90)=15.95µs  p(95)=111.4µs  p(99.9)=28.18ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.74ms  min=695.01µs med=38.92ms max=227.16ms p(90)=95.29ms  p(95)=118.14ms p(99.9)=168.27ms
     http_reqs......................: 296182  4861.777717/s
     iteration_duration.............: avg=48.25ms  min=1.21ms   med=40.1ms  max=310.35ms p(90)=102.19ms p(95)=126.69ms p(99.9)=199.34ms
     iterations.....................: 295182  4845.362885/s
     success_rate...................: 100.00% ✓ 295182      ✗ 0     
     vus............................: 53      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-aot-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 885060      ✗ 0     
     data_received..................: 26 GB   425 MB/s
     data_sent......................: 356 MB  5.8 MB/s
     http_req_blocked...............: avg=68.47µs  min=811ns    med=2.2µs   max=134.63ms p(90)=3.74µs   p(95)=4.79µs   p(99.9)=25.44ms 
     http_req_connecting............: avg=65.02µs  min=0s       med=0s      max=130.02ms p(90)=0s       p(95)=0s       p(99.9)=24.2ms  
     http_req_duration..............: avg=46.03ms  min=715.13µs med=38.78ms max=261.66ms p(90)=96.32ms  p(95)=119.79ms p(99.9)=173.86ms
       { expected_response:true }...: avg=46.03ms  min=715.13µs med=38.78ms max=261.66ms p(90)=96.32ms  p(95)=119.79ms p(99.9)=173.86ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 296020
     http_req_receiving.............: avg=334.61µs min=22.82µs  med=52.36µs max=165.69ms p(90)=201.13µs p(95)=347.62µs p(99.9)=45.19ms 
     http_req_sending...............: avg=157.47µs min=3.84µs   med=8.71µs  max=121.26ms p(90)=15.75µs  p(95)=111.7µs  p(99.9)=28.06ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.54ms  min=680.58µs med=38.44ms max=259.58ms p(90)=95.1ms   p(95)=118.48ms p(99.9)=170.33ms
     http_reqs......................: 296020  4859.467694/s
     iteration_duration.............: avg=48.28ms  min=1.16ms   med=39.78ms max=415.46ms p(90)=102.19ms p(95)=127.04ms p(99.9)=207.25ms
     iterations.....................: 295020  4843.051683/s
     success_rate...................: 100.00% ✓ 295020      ✗ 0     
     vus............................: 53      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.7.7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 880746      ✗ 0     
     data_received..................: 26 GB   423 MB/s
     data_sent......................: 354 MB  5.8 MB/s
     http_req_blocked...............: avg=71.27µs  min=811ns    med=2.17µs  max=175.32ms p(90)=3.78µs   p(95)=4.88µs   p(99.9)=27.04ms 
     http_req_connecting............: avg=67.4µs   min=0s       med=0s      max=175.11ms p(90)=0s       p(95)=0s       p(99.9)=25.55ms 
     http_req_duration..............: avg=46.15ms  min=740.83µs med=38.96ms max=286.53ms p(90)=96.26ms  p(95)=119.18ms p(99.9)=172.76ms
       { expected_response:true }...: avg=46.15ms  min=740.83µs med=38.96ms max=286.53ms p(90)=96.26ms  p(95)=119.18ms p(99.9)=172.76ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 294582
     http_req_receiving.............: avg=351.35µs min=26.17µs  med=52.61µs max=125.56ms p(90)=196.22µs p(95)=347.9µs  p(99.9)=48.59ms 
     http_req_sending...............: avg=156.42µs min=4.21µs   med=8.94µs  max=174.23ms p(90)=16.48µs  p(95)=110.9µs  p(99.9)=28.3ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.64ms  min=694.02µs med=38.63ms max=285.96ms p(90)=95.02ms  p(95)=117.86ms p(99.9)=168.45ms
     http_reqs......................: 294582  4835.255927/s
     iteration_duration.............: avg=48.51ms  min=1.22ms   med=40.13ms max=347.11ms p(90)=102.36ms p(95)=127.53ms p(99.9)=202.28ms
     iterations.....................: 293582  4818.841971/s
     success_rate...................: 100.00% ✓ 293582      ✗ 0     
     vus............................: 54      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 878964      ✗ 0     
     data_received..................: 26 GB   422 MB/s
     data_sent......................: 353 MB  5.8 MB/s
     http_req_blocked...............: avg=75.7µs   min=881ns    med=2.56µs  max=143.21ms p(90)=4.01µs   p(95)=5.1µs    p(99.9)=29ms    
     http_req_connecting............: avg=71.49µs  min=0s       med=0s      max=143.1ms  p(90)=0s       p(95)=0s       p(99.9)=28.46ms 
     http_req_duration..............: avg=46.02ms  min=724.39µs med=38.84ms max=292.47ms p(90)=96.17ms  p(95)=118.97ms p(99.9)=182.09ms
       { expected_response:true }...: avg=46.02ms  min=724.39µs med=38.84ms max=292.47ms p(90)=96.17ms  p(95)=118.97ms p(99.9)=182.09ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 293988
     http_req_receiving.............: avg=387.97µs min=24.86µs  med=53.79µs max=200.1ms  p(90)=212.8µs  p(95)=358.24µs p(99.9)=55.12ms 
     http_req_sending...............: avg=170.78µs min=4.03µs   med=8.92µs  max=185.11ms p(90)=16.73µs  p(95)=116.18µs p(99.9)=30.25ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.46ms  min=688.23µs med=38.45ms max=283.56ms p(90)=94.87ms  p(95)=117.51ms p(99.9)=172.49ms
     http_reqs......................: 293988  4826.732373/s
     iteration_duration.............: avg=48.61ms  min=1.09ms   med=40.04ms max=329.44ms p(90)=103.09ms p(95)=128.26ms p(99.9)=214.19ms
     iterations.....................: 292988  4810.314246/s
     success_rate...................: 100.00% ✓ 292988      ✗ 0     
     vus............................: 53      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.7.7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 875091      ✗ 0     
     data_received..................: 26 GB   420 MB/s
     data_sent......................: 352 MB  5.8 MB/s
     http_req_blocked...............: avg=63.3µs   min=792ns    med=2.07µs  max=122.38ms p(90)=3.67µs   p(95)=4.8µs    p(99.9)=24.39ms 
     http_req_connecting............: avg=59.92µs  min=0s       med=0s      max=122.13ms p(90)=0s       p(95)=0s       p(99.9)=23.95ms 
     http_req_duration..............: avg=46.97ms  min=784.25µs med=39.44ms max=286.48ms p(90)=100.02ms p(95)=123.75ms p(99.9)=179.88ms
       { expected_response:true }...: avg=46.97ms  min=784.25µs med=39.44ms max=286.48ms p(90)=100.02ms p(95)=123.75ms p(99.9)=179.88ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 292697
     http_req_receiving.............: avg=313.88µs min=24.91µs  med=50.88µs max=179.97ms p(90)=201.59µs p(95)=359.64µs p(99.9)=42.08ms 
     http_req_sending...............: avg=154.18µs min=3.94µs   med=8.58µs  max=267.88ms p(90)=16.4µs   p(95)=116.6µs  p(99.9)=27.21ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.5ms   min=741.04µs med=39.14ms max=255.67ms p(90)=98.89ms  p(95)=122.55ms p(99.9)=174.93ms
     http_reqs......................: 292697  4802.024544/s
     iteration_duration.............: avg=48.83ms  min=1.27ms   med=40.35ms max=358.92ms p(90)=103.99ms p(95)=129.66ms p(99.9)=202.96ms
     iterations.....................: 291697  4785.618416/s
     success_rate...................: 100.00% ✓ 291697      ✗ 0     
     vus............................: 55      min=0         max=498 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-net-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 873930      ✗ 0     
     data_received..................: 26 GB   420 MB/s
     data_sent......................: 351 MB  5.8 MB/s
     http_req_blocked...............: avg=78.63µs  min=892ns    med=2.57µs  max=161.18ms p(90)=4.04µs  p(95)=5.2µs    p(99.9)=31.04ms 
     http_req_connecting............: avg=74.58µs  min=0s       med=0s      max=160.82ms p(90)=0s      p(95)=0s       p(99.9)=30.12ms 
     http_req_duration..............: avg=46.15ms  min=712.05µs med=39.51ms max=251.7ms  p(90)=94.86ms p(95)=118.12ms p(99.9)=175.06ms
       { expected_response:true }...: avg=46.15ms  min=712.05µs med=39.51ms max=251.7ms  p(90)=94.86ms p(95)=118.12ms p(99.9)=175.06ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 292310
     http_req_receiving.............: avg=381.19µs min=25.56µs  med=55.51µs max=124.51ms p(90)=208.3µs p(95)=352.65µs p(99.9)=48.78ms 
     http_req_sending...............: avg=171.07µs min=3.98µs   med=9.16µs  max=98.11ms  p(90)=16.74µs p(95)=113.79µs p(99.9)=31.31ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.59ms  min=672.02µs med=39.09ms max=251.64ms p(90)=93.57ms p(95)=116.68ms p(99.9)=169.19ms
     http_reqs......................: 292310  4799.744148/s
     iteration_duration.............: avg=48.89ms  min=1.09ms   med=40.57ms max=323.54ms p(90)=103.3ms p(95)=128.17ms p(99.9)=209.26ms
     iterations.....................: 291310  4783.324101/s
     success_rate...................: 100.00% ✓ 291310      ✗ 0     
     vus............................: 52      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.7.7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 853359      ✗ 0     
     data_received..................: 25 GB   410 MB/s
     data_sent......................: 343 MB  5.6 MB/s
     http_req_blocked...............: avg=76.65µs  min=841ns    med=2.51µs  max=135.25ms p(90)=4.06µs   p(95)=5.16µs   p(99.9)=30.56ms 
     http_req_connecting............: avg=72.55µs  min=0s       med=0s      max=135.18ms p(90)=0s       p(95)=0s       p(99.9)=29.83ms 
     http_req_duration..............: avg=47.77ms  min=777.56µs med=39.84ms max=326.53ms p(90)=101.68ms p(95)=126.78ms p(99.9)=182.2ms 
       { expected_response:true }...: avg=47.77ms  min=777.56µs med=39.84ms max=326.53ms p(90)=101.68ms p(95)=126.78ms p(99.9)=182.2ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 285453
     http_req_receiving.............: avg=363.94µs min=22.8µs   med=53.43µs max=260.97ms p(90)=212.41µs p(95)=371.01µs p(99.9)=49.98ms 
     http_req_sending...............: avg=163.53µs min=3.98µs   med=9.12µs  max=191.5ms  p(90)=16.91µs  p(95)=121.48µs p(99.9)=30.54ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.24ms  min=726.07µs med=39.49ms max=317.98ms p(90)=100.32ms p(95)=125.47ms p(99.9)=176.9ms 
     http_reqs......................: 285453  4683.170245/s
     iteration_duration.............: avg=50.07ms  min=1.29ms   med=41.03ms max=336.94ms p(90)=107.4ms  p(95)=133.59ms p(99.9)=219.57ms
     iterations.....................: 284453  4666.764146/s
     success_rate...................: 100.00% ✓ 284453      ✗ 0     
     vus............................: 55      min=0         max=498 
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

     checks.........................: 100.00% ✓ 830370      ✗ 0     
     data_received..................: 24 GB   398 MB/s
     data_sent......................: 334 MB  5.5 MB/s
     http_req_blocked...............: avg=63.98µs  min=811ns   med=2.52µs  max=138.66ms p(90)=4.2µs    p(95)=5.32µs   p(99.9)=22.8ms  
     http_req_connecting............: avg=59.83µs  min=0s      med=0s      max=128.67ms p(90)=0s       p(95)=0s       p(99.9)=22.23ms 
     http_req_duration..............: avg=49.71ms  min=750.7µs med=41.59ms max=310.87ms p(90)=105.86ms p(95)=133.22ms p(99.9)=193.3ms 
       { expected_response:true }...: avg=49.71ms  min=750.7µs med=41.59ms max=310.87ms p(90)=105.86ms p(95)=133.22ms p(99.9)=193.3ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 277790
     http_req_receiving.............: avg=351.04µs min=22.39µs med=53.57µs max=182.63ms p(90)=224.63µs p(95)=396.23µs p(99.9)=47.66ms 
     http_req_sending...............: avg=149.91µs min=4.05µs  med=9.35µs  max=239.86ms p(90)=17.42µs  p(95)=125.85µs p(99.9)=26.67ms 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=49.21ms  min=697.6µs med=41.24ms max=264.04ms p(90)=104.59ms p(95)=131.96ms p(99.9)=189.07ms
     http_reqs......................: 277790  4558.1705/s
     iteration_duration.............: avg=51.46ms  min=1.28ms  med=42.41ms max=340.02ms p(90)=109.9ms  p(95)=139.04ms p(99.9)=221.85ms
     iterations.....................: 276790  4541.761809/s
     success_rate...................: 100.00% ✓ 276790      ✗ 0     
     vus............................: 55      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.21-nightly.ea594d00)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 759234      ✗ 0     
     data_received..................: 22 GB   364 MB/s
     data_sent......................: 305 MB  5.0 MB/s
     http_req_blocked...............: avg=46.84µs  min=811ns    med=2.23µs  max=108.36ms p(90)=4.02µs   p(95)=5.32µs   p(99.9)=10.45ms 
     http_req_connecting............: avg=43.28µs  min=0s       med=0s      max=108.14ms p(90)=0s       p(95)=0s       p(99.9)=10ms    
     http_req_duration..............: avg=54.81ms  min=863.18µs med=46.29ms max=291.92ms p(90)=116.18ms p(95)=146.02ms p(99.9)=213.73ms
       { expected_response:true }...: avg=54.81ms  min=863.18µs med=46.29ms max=291.92ms p(90)=116.18ms p(95)=146.02ms p(99.9)=213.73ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 254078
     http_req_receiving.............: avg=268.07µs min=26.7µs   med=52.94µs max=104.69ms p(90)=205.9µs  p(95)=377.99µs p(99.9)=37.68ms 
     http_req_sending...............: avg=123.11µs min=4.09µs   med=9.17µs  max=74.7ms   p(90)=18.19µs  p(95)=124.68µs p(99.9)=22.43ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=54.42ms  min=806.67µs med=46.01ms max=291.54ms p(90)=115.32ms p(95)=145.12ms p(99.9)=210.15ms
     http_reqs......................: 254078  4159.740432/s
     iteration_duration.............: avg=56.3ms   min=1.53ms   med=47.34ms max=321.02ms p(90)=119.49ms p(95)=149.89ms p(99.9)=230.24ms
     iterations.....................: 253078  4143.368529/s
     success_rate...................: 100.00% ✓ 253078      ✗ 0     
     vus............................: 60      min=0         max=497 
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

     checks.........................: 100.00% ✓ 722484      ✗ 0     
     data_received..................: 21 GB   346 MB/s
     data_sent......................: 291 MB  4.8 MB/s
     http_req_blocked...............: avg=52.35µs  min=1.01µs   med=2.83µs  max=151.69ms p(90)=4.55µs   p(95)=5.78µs   p(99.9)=12.67ms 
     http_req_connecting............: avg=48.09µs  min=0s       med=0s      max=151.46ms p(90)=0s       p(95)=0s       p(99.9)=12.04ms 
     http_req_duration..............: avg=57.69ms  min=848.46µs med=49.05ms max=302.93ms p(90)=121.89ms p(95)=151.95ms p(99.9)=215.71ms
       { expected_response:true }...: avg=57.69ms  min=848.46µs med=49.05ms max=302.93ms p(90)=121.89ms p(95)=151.95ms p(99.9)=215.71ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 241828
     http_req_receiving.............: avg=318.07µs min=24.52µs  med=55.48µs max=128.09ms p(90)=228.8µs  p(95)=410.2µs  p(99.9)=45.03ms 
     http_req_sending...............: avg=125.49µs min=4.33µs   med=9.97µs  max=189.1ms  p(90)=19.3µs   p(95)=133.71µs p(99.9)=23.51ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=57.24ms  min=807.1µs  med=48.77ms max=302.85ms p(90)=120.91ms p(95)=150.6ms  p(99.9)=210.03ms
     http_reqs......................: 241828  3959.145154/s
     iteration_duration.............: avg=59.16ms  min=1.44ms   med=50.15ms max=335.27ms p(90)=125.24ms p(95)=156.17ms p(99.9)=234.68ms
     iterations.....................: 240828  3942.773414/s
     success_rate...................: 100.00% ✓ 240828      ✗ 0     
     vus............................: 61      min=0         max=497 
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

     checks.........................: 100.00% ✓ 286356      ✗ 0    
     data_received..................: 8.4 GB  135 MB/s
     data_sent......................: 116 MB  1.9 MB/s
     http_req_blocked...............: avg=6.3µs    min=902ns   med=2.67µs   max=16.15ms  p(90)=4.71µs   p(95)=5.77µs   p(99.9)=358.34µs
     http_req_connecting............: avg=2.96µs   min=0s      med=0s       max=16.09ms  p(90)=0s       p(95)=0s       p(99.9)=243.98µs
     http_req_duration..............: avg=147.88ms min=1.89ms  med=117.12ms max=960.95ms p(90)=315.55ms p(95)=372.04ms p(99.9)=606.73ms
       { expected_response:true }...: avg=147.88ms min=1.89ms  med=117.12ms max=960.95ms p(90)=315.55ms p(95)=372.04ms p(99.9)=606.73ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 96452
     http_req_receiving.............: avg=81.29µs  min=25.66µs med=60.64µs  max=100.97ms p(90)=103.14µs p(95)=124.1µs  p(99.9)=2.05ms  
     http_req_sending...............: avg=36.57µs  min=5.1µs   med=12.27µs  max=150.34ms p(90)=20.71µs  p(95)=25.22µs  p(99.9)=3.99ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=147.76ms min=1.84ms  med=116.97ms max=960.87ms p(90)=315.47ms p(95)=371.91ms p(99.9)=606.67ms
     http_reqs......................: 96452   1548.951308/s
     iteration_duration.............: avg=149.67ms min=6.13ms  med=119.02ms max=961.19ms p(90)=316.64ms p(95)=373.08ms p(99.9)=606.99ms
     iterations.....................: 95452   1532.892011/s
     success_rate...................: 100.00% ✓ 95452       ✗ 0    
     vus............................: 69      min=0         max=495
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

     checks.........................: 100.00% ✓ 247953      ✗ 0    
     data_received..................: 7.3 GB  117 MB/s
     data_sent......................: 101 MB  1.6 MB/s
     http_req_blocked...............: avg=5.53µs   min=942ns   med=2.28µs   max=29.21ms  p(90)=3.94µs   p(95)=4.91µs   p(99.9)=374.6µs 
     http_req_connecting............: avg=2.61µs   min=0s      med=0s       max=29.14ms  p(90)=0s       p(95)=0s       p(99.9)=302.89µs
     http_req_duration..............: avg=170.49ms min=2ms     med=168.75ms max=454.92ms p(90)=323.66ms p(95)=347.29ms p(99.9)=414.19ms
       { expected_response:true }...: avg=170.49ms min=2ms     med=168.75ms max=454.92ms p(90)=323.66ms p(95)=347.29ms p(99.9)=414.19ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 83651
     http_req_receiving.............: avg=70µs     min=25.92µs med=57.84µs  max=11.94ms  p(90)=94.15µs  p(95)=108.13µs p(99.9)=1.01ms  
     http_req_sending...............: avg=29.06µs  min=4.54µs  med=10.19µs  max=102.74ms p(90)=16.61µs  p(95)=20.13µs  p(99.9)=3.23ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=170.39ms min=1.94ms  med=168.63ms max=454.86ms p(90)=323.59ms p(95)=347.2ms  p(99.9)=414.12ms
     http_reqs......................: 83651   1339.630703/s
     iteration_duration.............: avg=172.78ms min=4.54ms  med=171.41ms max=455.09ms p(90)=324.53ms p(95)=347.83ms p(99.9)=414.56ms
     iterations.....................: 82651   1323.616182/s
     success_rate...................: 100.00% ✓ 82651       ✗ 0    
     vus............................: 77      min=0         max=493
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

     checks.........................: 100.00% ✓ 104037     ✗ 0    
     data_received..................: 3.1 GB  49 MB/s
     data_sent......................: 43 MB   668 kB/s
     http_req_blocked...............: avg=8.91µs   min=1.22µs  med=3.16µs   max=8.45ms   p(90)=4.87µs   p(95)=5.9µs    p(99.9)=1.51ms
     http_req_connecting............: avg=4.77µs   min=0s      med=0s       max=8.41ms   p(90)=0s       p(95)=0s       p(99.9)=1.49ms
     http_req_duration..............: avg=401.86ms min=3.38ms  med=371.97ms max=1.9s     p(90)=794.06ms p(95)=865.5ms  p(99.9)=1.31s 
       { expected_response:true }...: avg=401.86ms min=3.38ms  med=371.97ms max=1.9s     p(90)=794.06ms p(95)=865.5ms  p(99.9)=1.31s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 35679
     http_req_receiving.............: avg=84.78µs  min=29.99µs med=70.59µs  max=142.21ms p(90)=108.04µs p(95)=122.72µs p(99.9)=976µs 
     http_req_sending...............: avg=31.04µs  min=5.45µs  med=13.87µs  max=86.59ms  p(90)=20.26µs  p(95)=23.05µs  p(99.9)=2.62ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=401.74ms min=3.33ms  med=371.88ms max=1.89s    p(90)=793.88ms p(95)=865.42ms p(99.9)=1.31s 
     http_reqs......................: 35679   556.195135/s
     iteration_duration.............: avg=413.7ms  min=28.41ms med=387.1ms  max=1.9s     p(90)=797.62ms p(95)=868.4ms  p(99.9)=1.32s 
     iterations.....................: 34679   540.60627/s
     success_rate...................: 100.00% ✓ 34679      ✗ 0    
     vus............................: 65      min=0        max=497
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

     checks.........................: 100.00% ✓ 52788      ✗ 0    
     data_received..................: 1.6 GB  24 MB/s
     data_sent......................: 22 MB   334 kB/s
     http_req_blocked...............: avg=11.36µs  min=1.17µs  med=3.25µs   max=12.49ms p(90)=4.97µs   p(95)=6.4µs   p(99.9)=1.15ms
     http_req_connecting............: avg=6.64µs   min=0s      med=0s       max=12.44ms p(90)=0s       p(95)=0s      p(99.9)=1.08ms
     http_req_duration..............: avg=779.09ms min=5.22ms  med=688.02ms max=3.65s   p(90)=1.55s    p(95)=1.84s   p(99.9)=3.15s 
       { expected_response:true }...: avg=779.09ms min=5.22ms  med=688.02ms max=3.65s   p(90)=1.55s    p(95)=1.84s   p(99.9)=3.15s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 18596
     http_req_receiving.............: avg=94.07µs  min=32.28µs med=88.57µs  max=6.04ms  p(90)=125.65µs p(95)=141.2µs p(99.9)=1.07ms
     http_req_sending...............: avg=27.43µs  min=5.44µs  med=17.19µs  max=23.64ms p(90)=22.18µs  p(95)=25.13µs p(99.9)=2.71ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s      p(99.9)=0s    
     http_req_waiting...............: avg=778.97ms min=5.14ms  med=687.92ms max=3.65s   p(90)=1.55s    p(95)=1.84s   p(99.9)=3.15s 
     http_reqs......................: 18596   278.264827/s
     iteration_duration.............: avg=823.45ms min=41.08ms med=744.21ms max=3.65s   p(90)=1.57s    p(95)=1.85s   p(99.9)=3.16s 
     iterations.....................: 17596   263.301135/s
     success_rate...................: 100.00% ✓ 17596      ✗ 0    
     vus............................: 91      min=0        max=500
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

     checks.........................: 100.00% ✓ 46710      ✗ 0    
     data_received..................: 1.5 GB  21 MB/s
     data_sent......................: 20 MB   291 kB/s
     http_req_blocked...............: avg=13.57µs  min=1.12µs  med=3.08µs   max=4.01ms   p(90)=4.74µs   p(95)=6.35µs  p(99.9)=2.05ms  
     http_req_connecting............: avg=8.7µs    min=0s      med=0s       max=3.97ms   p(90)=0s       p(95)=0s      p(99.9)=1.96ms  
     http_req_duration..............: avg=875.95ms min=7.52ms  med=799.98ms max=3.02s    p(90)=1.76s    p(95)=1.87s   p(99.9)=2.65s   
       { expected_response:true }...: avg=875.95ms min=7.52ms  med=799.98ms max=3.02s    p(90)=1.76s    p(95)=1.87s   p(99.9)=2.65s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 16570
     http_req_receiving.............: avg=114.07µs min=30.76µs med=83.97µs  max=208.16ms p(90)=122.02µs p(95)=137.1µs p(99.9)=955.34µs
     http_req_sending...............: avg=31.47µs  min=5.03µs  med=15.6µs   max=65.61ms  p(90)=20.67µs  p(95)=24.1µs  p(99.9)=2.24ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=875.81ms min=7.42ms  med=799.89ms max=3.02s    p(90)=1.76s    p(95)=1.87s   p(99.9)=2.65s   
     http_reqs......................: 16570   242.188302/s
     iteration_duration.............: avg=932.23ms min=58.99ms med=893.83ms max=3.02s    p(90)=1.78s    p(95)=1.88s   p(99.9)=2.66s   
     iterations.....................: 15570   227.572231/s
     success_rate...................: 100.00% ✓ 15570      ✗ 0    
     vus............................: 79      min=0        max=499
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

