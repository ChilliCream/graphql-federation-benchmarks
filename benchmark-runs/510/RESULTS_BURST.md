## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-nightly-fed-aot-11 | 16.8.0-p.25 | 4,923 | 4,933 | 4,901 | 0.2% | 126 MB | 26.2 KB |  |
| fusion-nightly-fed-net-11 | 16.8.0-p.25 | 4,921 | 4,925 | 4,910 | 0.1% | 385 MB | 80.2 KB |  |
| fusion-nightly-aot-11 | 16.8.0-p.25 | 4,898 | 4,905 | 4,775 | 1.1% | 125 MB | 26.2 KB |  |
| fusion-fed-net-11 | 16.7.8 | 4,814 | 4,822 | 4,679 | 1.3% | 414 MB | 88.1 KB |  |
| nitro-router | 16.8.0-p.25 | 4,809 | 4,903 | 4,764 | 1.1% | 153 MB | 32.5 KB |  |
| fusion-nightly-net-11 | 16.8.0-p.25 | 4,776 | 4,804 | 4,769 | 0.4% | 374 MB | 80.2 KB |  |
| fusion-net-11 | 16.7.8 | 4,762 | 4,852 | 4,732 | 1.0% | 388 MB | 83.5 KB |  |
| nitro-router-fed | 16.8.0-p.25 | 4,745 | 4,759 | 4,730 | 0.3% | 158 MB | 34.1 KB |  |
| fusion-aot-11 | 16.7.8 | 4,734 | 4,834 | 4,726 | 1.0% | 143 MB | 31.0 KB |  |
| fusion-fed-aot-11 | 16.7.8 | 4,697 | 4,776 | 4,640 | 1.2% | 167 MB | 36.4 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,509 | 4,515 | 4,490 | 0.2% | 2,318 MB | 526.5 KB |  |
| hive-router-nightly | v0.3.21-nightly.de73d7f3 | 4,124 | 4,130 | 4,109 | 0.2% | 186 MB | 46.1 KB |  |
| hive-router | v0.3.21 | 4,054 | 4,100 | 4,025 | 0.7% | 188 MB | 47.6 KB |  |
| caliban | 3.2.1 | 1,531 | 1,535 | 1,521 | 0.4% | 11,804 MB | 7,895.3 KB |  |
| cosmo | 0.378.1 | 1,290 | 1,291 | 1,288 | 0.1% | 579 MB | 459.8 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 548 | 548 | 543 | 0.4% | 3,003 MB | 5,611.7 KB |  |
| hive-gateway | 2.15.10 | 266 | 268 | 265 | 0.6% | 3,724 MB | 14,336.4 KB |  |
| apollo-gateway | 2.14.4 | 239 | 240 | 238 | 0.4% | 2,449 MB | 10,491.8 KB |  |
| apollo-router | v2.19.1 | — | — | — | — | — | — | non-compatible response (5268 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.0-nightly.c39036c7 | — | — | — | — | — | — | non-compatible response (3699 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (166193 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-nightly-fed-aot-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 896757      ✗ 0     
     data_received..................: 26 GB   431 MB/s
     data_sent......................: 360 MB  5.9 MB/s
     http_req_blocked...............: avg=69.14µs  min=821ns    med=2.06µs  max=194.34ms p(90)=3.61µs   p(95)=4.69µs   p(99.9)=27.57ms 
     http_req_connecting............: avg=64.99µs  min=0s       med=0s      max=139.28ms p(90)=0s       p(95)=0s       p(99.9)=26.47ms 
     http_req_duration..............: avg=45.3ms   min=746.51µs med=38.55ms max=271.62ms p(90)=93.71ms  p(95)=116.43ms p(99.9)=170.8ms 
       { expected_response:true }...: avg=45.3ms   min=746.51µs med=38.55ms max=271.62ms p(90)=93.71ms  p(95)=116.43ms p(99.9)=170.8ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 299919
     http_req_receiving.............: avg=341.68µs min=25.57µs  med=52.39µs max=123.05ms p(90)=195.38µs p(95)=340.54µs p(99.9)=46.72ms 
     http_req_sending...............: avg=156.15µs min=3.97µs   med=8.47µs  max=151.82ms p(90)=15.92µs  p(95)=108.77µs p(99.9)=28.65ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=44.8ms   min=702.84µs med=38.2ms  max=271.22ms p(90)=92.43ms  p(95)=115.06ms p(99.9)=166.91ms
     http_reqs......................: 299919  4923.485522/s
     iteration_duration.............: avg=47.65ms  min=1.16ms   med=39.53ms max=324.49ms p(90)=100.29ms p(95)=125.09ms p(99.9)=208.01ms
     iterations.....................: 298919  4907.069472/s
     success_rate...................: 100.00% ✓ 298919      ✗ 0     
     vus............................: 54      min=0         max=499 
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

     checks.........................: 100.00% ✓ 896220      ✗ 0     
     data_received..................: 26 GB   431 MB/s
     data_sent......................: 360 MB  5.9 MB/s
     http_req_blocked...............: avg=70.34µs  min=761ns    med=2.05µs  max=150.79ms p(90)=3.59µs   p(95)=4.64µs   p(99.9)=27.65ms 
     http_req_connecting............: avg=66µs     min=0s       med=0s      max=139.48ms p(90)=0s       p(95)=0s       p(99.9)=27.45ms 
     http_req_duration..............: avg=45.49ms  min=704.48µs med=38.75ms max=334.95ms p(90)=94.63ms  p(95)=116.36ms p(99.9)=169.12ms
       { expected_response:true }...: avg=45.49ms  min=704.48µs med=38.75ms max=334.95ms p(90)=94.63ms  p(95)=116.36ms p(99.9)=169.12ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 299740
     http_req_receiving.............: avg=347.1µs  min=23.45µs  med=53.03µs max=249.74ms p(90)=195.61µs p(95)=339.25µs p(99.9)=46.68ms 
     http_req_sending...............: avg=159.93µs min=3.96µs   med=8.45µs  max=200.44ms p(90)=15.7µs   p(95)=109.67µs p(99.9)=28.85ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=44.98ms  min=662.9µs  med=38.41ms max=230.49ms p(90)=93.4ms   p(95)=115.04ms p(99.9)=164.58ms
     http_reqs......................: 299740  4921.859612/s
     iteration_duration.............: avg=47.68ms  min=969.53µs med=39.68ms max=456.17ms p(90)=100.97ms p(95)=124.9ms  p(99.9)=194.69ms
     iterations.....................: 298740  4905.439183/s
     success_rate...................: 100.00% ✓ 298740      ✗ 0     
     vus............................: 52      min=0         max=499 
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

     checks.........................: 100.00% ✓ 892383      ✗ 0     
     data_received..................: 26 GB   429 MB/s
     data_sent......................: 359 MB  5.9 MB/s
     http_req_blocked...............: avg=66.56µs  min=791ns    med=2.03µs  max=132.06ms p(90)=3.6µs    p(95)=4.7µs    p(99.9)=23.34ms 
     http_req_connecting............: avg=63.19µs  min=0s       med=0s      max=131.78ms p(90)=0s       p(95)=0s       p(99.9)=23.01ms 
     http_req_duration..............: avg=45.68ms  min=738.21µs med=38.87ms max=318.97ms p(90)=95.23ms  p(95)=118.67ms p(99.9)=172.91ms
       { expected_response:true }...: avg=45.68ms  min=738.21µs med=38.87ms max=318.97ms p(90)=95.23ms  p(95)=118.67ms p(99.9)=172.91ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 298461
     http_req_receiving.............: avg=333.14µs min=21.34µs  med=51.97µs max=132.57ms p(90)=198.01µs p(95)=344.22µs p(99.9)=44.9ms  
     http_req_sending...............: avg=150.76µs min=3.93µs   med=8.49µs  max=189.32ms p(90)=15.84µs  p(95)=110.93µs p(99.9)=26.5ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.2ms   min=698.96µs med=38.51ms max=285.41ms p(90)=94.06ms  p(95)=117.47ms p(99.9)=168.27ms
     http_reqs......................: 298461  4898.882157/s
     iteration_duration.............: avg=47.88ms  min=1.21ms   med=39.82ms max=330.1ms  p(90)=100.8ms  p(95)=125.78ms p(99.9)=216.13ms
     iterations.....................: 297461  4882.468347/s
     success_rate...................: 100.00% ✓ 297461      ✗ 0     
     vus............................: 53      min=0         max=499 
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

     checks.........................: 100.00% ✓ 876882      ✗ 0     
     data_received..................: 26 GB   421 MB/s
     data_sent......................: 352 MB  5.8 MB/s
     http_req_blocked...............: avg=66.23µs  min=772ns    med=1.99µs  max=136.13ms p(90)=3.59µs   p(95)=4.65µs   p(99.9)=24.6ms  
     http_req_connecting............: avg=63.33µs  min=0s       med=0s      max=136.05ms p(90)=0s       p(95)=0s       p(99.9)=24.37ms 
     http_req_duration..............: avg=46.97ms  min=739.37µs med=39.75ms max=304.4ms  p(90)=98.57ms  p(95)=122.51ms p(99.9)=179.6ms 
       { expected_response:true }...: avg=46.97ms  min=739.37µs med=39.75ms max=304.4ms  p(90)=98.57ms  p(95)=122.51ms p(99.9)=179.6ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 293294
     http_req_receiving.............: avg=345.4µs  min=21.46µs  med=52.86µs max=194.53ms p(90)=207.51µs p(95)=359.97µs p(99.9)=48.18ms 
     http_req_sending...............: avg=146.97µs min=3.96µs   med=8.36µs  max=196.13ms p(90)=15.78µs  p(95)=113.65µs p(99.9)=26.05ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.48ms  min=697.58µs med=39.43ms max=304.12ms p(90)=97.54ms  p(95)=121.29ms p(99.9)=171.83ms
     http_reqs......................: 293294  4814.036789/s
     iteration_duration.............: avg=48.73ms  min=1.15ms   med=40.64ms max=328.24ms p(90)=102.78ms p(95)=128.06ms p(99.9)=201.55ms
     iterations.....................: 292294  4797.623099/s
     success_rate...................: 100.00% ✓ 292294      ✗ 0     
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

     checks.........................: 100.00% ✓ 875835      ✗ 0     
     data_received..................: 26 GB   421 MB/s
     data_sent......................: 352 MB  5.8 MB/s
     http_req_blocked...............: avg=73.96µs  min=922ns    med=2.54µs  max=145.73ms p(90)=3.97µs   p(95)=5.06µs   p(99.9)=29.06ms 
     http_req_connecting............: avg=69.95µs  min=0s       med=0s      max=145.65ms p(90)=0s       p(95)=0s       p(99.9)=28.86ms 
     http_req_duration..............: avg=46.81ms  min=727.24µs med=39.36ms max=276.47ms p(90)=98.82ms  p(95)=122.81ms p(99.9)=180.63ms
       { expected_response:true }...: avg=46.81ms  min=727.24µs med=39.36ms max=276.47ms p(90)=98.82ms  p(95)=122.81ms p(99.9)=180.63ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 292945
     http_req_receiving.............: avg=371.31µs min=23.17µs  med=53.68µs max=189.22ms p(90)=207.49µs p(95)=357.36µs p(99.9)=52.18ms 
     http_req_sending...............: avg=160.33µs min=3.86µs   med=8.78µs  max=175.36ms p(90)=16.01µs  p(95)=114.73µs p(99.9)=28.6ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.28ms  min=689.03µs med=39.01ms max=254.93ms p(90)=97.51ms  p(95)=121.39ms p(99.9)=176.11ms
     http_reqs......................: 292945  4809.751272/s
     iteration_duration.............: avg=48.79ms  min=1.19ms   med=40.2ms  max=351.96ms p(90)=103.92ms p(95)=130.31ms p(99.9)=201.33ms
     iterations.....................: 291945  4793.332657/s
     success_rate...................: 100.00% ✓ 291945      ✗ 0     
     vus............................: 52      min=0         max=499 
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

     checks.........................: 100.00% ✓ 869475      ✗ 0     
     data_received..................: 25 GB   418 MB/s
     data_sent......................: 349 MB  5.7 MB/s
     http_req_blocked...............: avg=76.43µs  min=792ns    med=2.56µs  max=152.75ms p(90)=4.04µs   p(95)=5.18µs   p(99.9)=30.43ms 
     http_req_connecting............: avg=72.41µs  min=0s       med=0s      max=152.43ms p(90)=0s       p(95)=0s       p(99.9)=29.29ms 
     http_req_duration..............: avg=46.67ms  min=701.28µs med=39.92ms max=318.33ms p(90)=96.8ms   p(95)=120.42ms p(99.9)=181.42ms
       { expected_response:true }...: avg=46.67ms  min=701.28µs med=39.92ms max=318.33ms p(90)=96.8ms   p(95)=120.42ms p(99.9)=181.42ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 290825
     http_req_receiving.............: avg=394.41µs min=25.6µs   med=54.67µs max=189.1ms  p(90)=207.2µs  p(95)=357.36µs p(99.9)=56.84ms 
     http_req_sending...............: avg=165.56µs min=3.89µs   med=9.18µs  max=175.1ms  p(90)=16.53µs  p(95)=114.96µs p(99.9)=29.72ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.11ms  min=667.87µs med=39.52ms max=290.16ms p(90)=95.5ms   p(95)=119.05ms p(99.9)=171.73ms
     http_reqs......................: 290825  4776.213576/s
     iteration_duration.............: avg=49.14ms  min=1.18ms   med=41.04ms max=344.7ms  p(90)=103.41ms p(95)=128.81ms p(99.9)=211.52ms
     iterations.....................: 289825  4759.790595/s
     success_rate...................: 100.00% ✓ 289825      ✗ 0     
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

     checks.........................: 100.00% ✓ 867465      ✗ 0     
     data_received..................: 25 GB   417 MB/s
     data_sent......................: 349 MB  5.7 MB/s
     http_req_blocked...............: avg=72.52µs  min=902ns    med=2.64µs  max=140.64ms p(90)=4.11µs  p(95)=5.21µs   p(99.9)=26.53ms 
     http_req_connecting............: avg=68.4µs   min=0s       med=0s      max=140.59ms p(90)=0s      p(95)=0s       p(99.9)=25.79ms 
     http_req_duration..............: avg=46.76ms  min=732.33µs med=39.59ms max=307.42ms p(90)=97.78ms p(95)=121.13ms p(99.9)=179.69ms
       { expected_response:true }...: avg=46.76ms  min=732.33µs med=39.59ms max=307.42ms p(90)=97.78ms p(95)=121.13ms p(99.9)=179.69ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 290155
     http_req_receiving.............: avg=350.12µs min=25.19µs  med=53.87µs max=168.3ms  p(90)=214.9µs p(95)=366.53µs p(99.9)=47.39ms 
     http_req_sending...............: avg=167.77µs min=3.91µs   med=9.14µs  max=241.62ms p(90)=16.8µs  p(95)=118.07µs p(99.9)=30.49ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.24ms  min=699.16µs med=39.24ms max=307.02ms p(90)=96.45ms p(95)=119.95ms p(99.9)=176.67ms
     http_reqs......................: 290155  4762.38001/s
     iteration_duration.............: avg=49.26ms  min=1.18ms   med=40.63ms max=381.46ms p(90)=104.6ms p(95)=130.51ms p(99.9)=213.2ms 
     iterations.....................: 289155  4745.966782/s
     success_rate...................: 100.00% ✓ 289155      ✗ 0     
     vus............................: 54      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 864165      ✗ 0     
     data_received..................: 25 GB   415 MB/s
     data_sent......................: 347 MB  5.7 MB/s
     http_req_blocked...............: avg=74.76µs  min=972ns    med=2.63µs  max=144.21ms p(90)=4.09µs   p(95)=5.17µs   p(99.9)=30.04ms 
     http_req_connecting............: avg=70.87µs  min=0s       med=0s      max=144.14ms p(90)=0s       p(95)=0s       p(99.9)=29.86ms 
     http_req_duration..............: avg=47.32ms  min=734.41µs med=40.24ms max=356.87ms p(90)=99.08ms  p(95)=122.16ms p(99.9)=181.79ms
       { expected_response:true }...: avg=47.32ms  min=734.41µs med=40.24ms max=356.87ms p(90)=99.08ms  p(95)=122.16ms p(99.9)=181.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 289055
     http_req_receiving.............: avg=384.96µs min=24.74µs  med=54.53µs max=269.77ms p(90)=217.57µs p(95)=368.23µs p(99.9)=53.9ms  
     http_req_sending...............: avg=170.86µs min=4.06µs   med=9.13µs  max=243.82ms p(90)=16.95µs  p(95)=118.23µs p(99.9)=32.37ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.77ms  min=698.05µs med=39.86ms max=317.87ms p(90)=97.75ms  p(95)=120.69ms p(99.9)=174.34ms
     http_reqs......................: 289055  4745.552576/s
     iteration_duration.............: avg=49.44ms  min=1.16ms   med=41.09ms max=367.42ms p(90)=104.69ms p(95)=130.49ms p(99.9)=211.72ms
     iterations.....................: 288055  4729.135103/s
     success_rate...................: 100.00% ✓ 288055      ✗ 0     
     vus............................: 53      min=0         max=499 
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

     checks.........................: 100.00% ✓ 862797      ✗ 0     
     data_received..................: 25 GB   414 MB/s
     data_sent......................: 347 MB  5.7 MB/s
     http_req_blocked...............: avg=65.53µs  min=822ns    med=2.43µs  max=169.32ms p(90)=4.04µs   p(95)=5.17µs   p(99.9)=24.17ms 
     http_req_connecting............: avg=61.05µs  min=0s       med=0s      max=169.06ms p(90)=0s       p(95)=0s       p(99.9)=22.54ms 
     http_req_duration..............: avg=47.59ms  min=783.3µs  med=39.78ms max=311.67ms p(90)=101.82ms p(95)=127.08ms p(99.9)=185.97ms
       { expected_response:true }...: avg=47.59ms  min=783.3µs  med=39.78ms max=311.67ms p(90)=101.82ms p(95)=127.08ms p(99.9)=185.97ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 288599
     http_req_receiving.............: avg=334.86µs min=25.34µs  med=51.56µs max=108.7ms  p(90)=216.72µs p(95)=372.96µs p(99.9)=46.55ms 
     http_req_sending...............: avg=148.41µs min=3.89µs   med=8.83µs  max=247.19ms p(90)=16.99µs  p(95)=120.03µs p(99.9)=26.88ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.11ms  min=737.97µs med=39.47ms max=311.51ms p(90)=100.62ms p(95)=125.87ms p(99.9)=179.94ms
     http_reqs......................: 288599  4734.518181/s
     iteration_duration.............: avg=49.52ms  min=1.22ms   med=40.57ms max=325.92ms p(90)=106.21ms p(95)=133.41ms p(99.9)=222.4ms 
     iterations.....................: 287599  4718.113002/s
     success_rate...................: 100.00% ✓ 287599      ✗ 0     
     vus............................: 55      min=0         max=498 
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

     checks.........................: 100.00% ✓ 856134      ✗ 0     
     data_received..................: 25 GB   411 MB/s
     data_sent......................: 344 MB  5.6 MB/s
     http_req_blocked...............: avg=70.8µs   min=842ns    med=2.47µs  max=145.61ms p(90)=4.08µs   p(95)=5.22µs   p(99.9)=26.49ms 
     http_req_connecting............: avg=67.08µs  min=0s       med=0s      max=145.43ms p(90)=0s       p(95)=0s       p(99.9)=25.37ms 
     http_req_duration..............: avg=47.77ms  min=793.87µs med=39.94ms max=304.66ms p(90)=100.67ms p(95)=125.05ms p(99.9)=186.18ms
       { expected_response:true }...: avg=47.77ms  min=793.87µs med=39.94ms max=304.66ms p(90)=100.67ms p(95)=125.05ms p(99.9)=186.18ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 286378
     http_req_receiving.............: avg=391.49µs min=23.25µs  med=53.38µs max=128.61ms p(90)=207.47µs p(95)=366.7µs  p(99.9)=59.61ms 
     http_req_sending...............: avg=158.95µs min=4.01µs   med=9.21µs  max=106.88ms p(90)=17.17µs  p(95)=117.32µs p(99.9)=28.44ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.22ms  min=739.69µs med=39.6ms  max=304.1ms  p(90)=99.46ms  p(95)=123.64ms p(99.9)=176.34ms
     http_reqs......................: 286378  4697.688336/s
     iteration_duration.............: avg=49.91ms  min=1.32ms   med=40.99ms max=342.22ms p(90)=106.18ms p(95)=132.25ms p(99.9)=212.83ms
     iterations.....................: 285378  4681.284532/s
     success_rate...................: 100.00% ✓ 285378      ✗ 0     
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

     checks.........................: 100.00% ✓ 821595      ✗ 0     
     data_received..................: 24 GB   394 MB/s
     data_sent......................: 330 MB  5.4 MB/s
     http_req_blocked...............: avg=76.12µs  min=1.04µs   med=2.76µs  max=155.12ms p(90)=4.47µs   p(95)=5.69µs   p(99.9)=30.41ms 
     http_req_connecting............: avg=71.8µs   min=0s       med=0s      max=154.9ms  p(90)=0s       p(95)=0s       p(99.9)=29.82ms 
     http_req_duration..............: avg=49.6ms   min=759.12µs med=41.59ms max=294.79ms p(90)=104ms    p(95)=129.46ms p(99.9)=198.69ms
       { expected_response:true }...: avg=49.6ms   min=759.12µs med=41.59ms max=294.79ms p(90)=104ms    p(95)=129.46ms p(99.9)=198.69ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 274865
     http_req_receiving.............: avg=383.66µs min=25.15µs  med=56.15µs max=143.17ms p(90)=219.87µs p(95)=392.36µs p(99.9)=53.88ms 
     http_req_sending...............: avg=166.89µs min=4.4µs    med=9.62µs  max=214.12ms p(90)=18.66µs  p(95)=126.77µs p(99.9)=30.63ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=49.05ms  min=713.24µs med=41.25ms max=266.61ms p(90)=102.73ms p(95)=127.93ms p(99.9)=191.18ms
     http_reqs......................: 274865  4509.231312/s
     iteration_duration.............: avg=52.01ms  min=1.28ms   med=42.67ms max=371.17ms p(90)=110.36ms p(95)=139.07ms p(99.9)=227.63ms
     iterations.....................: 273865  4492.826054/s
     success_rate...................: 100.00% ✓ 273865      ✗ 0     
     vus............................: 55      min=0         max=498 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.21-nightly.de73d7f3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 752532      ✗ 0     
     data_received..................: 22 GB   361 MB/s
     data_sent......................: 303 MB  5.0 MB/s
     http_req_blocked...............: avg=56.68µs  min=1.03µs   med=2.9µs   max=118.08ms p(90)=4.74µs   p(95)=6.09µs   p(99.9)=15.68ms 
     http_req_connecting............: avg=52.9µs   min=0s       med=0s      max=117.93ms p(90)=0s       p(95)=0s       p(99.9)=15.6ms  
     http_req_duration..............: avg=55.22ms  min=862.36µs med=46.22ms max=287.59ms p(90)=118.6ms  p(95)=150.96ms p(99.9)=210.5ms 
       { expected_response:true }...: avg=55.22ms  min=862.36µs med=46.22ms max=287.59ms p(90)=118.6ms  p(95)=150.96ms p(99.9)=210.5ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 251844
     http_req_receiving.............: avg=310.94µs min=26.25µs  med=56.23µs max=99.34ms  p(90)=227.51µs p(95)=410.07µs p(99.9)=47.25ms 
     http_req_sending...............: avg=140.5µs  min=4.24µs   med=10µs    max=187.54ms p(90)=19.55µs  p(95)=133.09µs p(99.9)=25.4ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=54.77ms  min=809.03µs med=45.9ms  max=284.5ms  p(90)=117.56ms p(95)=149.93ms p(99.9)=206.3ms 
     http_reqs......................: 251844  4124.20052/s
     iteration_duration.............: avg=56.8ms   min=1.61ms   med=47.28ms max=363.26ms p(90)=122.48ms p(95)=155.67ms p(99.9)=229.71ms
     iterations.....................: 250844  4107.824507/s
     success_rate...................: 100.00% ✓ 250844      ✗ 0     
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

     checks.........................: 100.00% ✓ 740250      ✗ 0     
     data_received..................: 22 GB   355 MB/s
     data_sent......................: 298 MB  4.9 MB/s
     http_req_blocked...............: avg=57.68µs  min=992ns    med=2.86µs  max=122.24ms p(90)=4.77µs   p(95)=6.18µs   p(99.9)=16.37ms 
     http_req_connecting............: avg=54.06µs  min=0s       med=0s      max=121.88ms p(90)=0s       p(95)=0s       p(99.9)=16.23ms 
     http_req_duration..............: avg=56.07ms  min=883.11µs med=46.62ms max=283.68ms p(90)=121.07ms p(95)=153.27ms p(99.9)=220.65ms
       { expected_response:true }...: avg=56.07ms  min=883.11µs med=46.62ms max=283.68ms p(90)=121.07ms p(95)=153.27ms p(99.9)=220.65ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 247750
     http_req_receiving.............: avg=278.35µs min=25.59µs  med=56.93µs max=88.1ms   p(90)=221.11µs p(95)=406.12µs p(99.9)=39.38ms 
     http_req_sending...............: avg=139.8µs  min=4.22µs   med=10.29µs max=228.15ms p(90)=20.65µs  p(95)=134.48µs p(99.9)=24.96ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=55.65ms  min=822.05µs med=46.29ms max=281.99ms p(90)=120.14ms p(95)=152.23ms p(99.9)=218.18ms
     http_reqs......................: 247750  4054.634427/s
     iteration_duration.............: avg=57.74ms  min=1.57ms   med=47.8ms  max=343.75ms p(90)=124.91ms p(95)=158.02ms p(99.9)=244.97ms
     iterations.....................: 246750  4038.268596/s
     success_rate...................: 100.00% ✓ 246750      ✗ 0     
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

     checks.........................: 100.00% ✓ 283269      ✗ 0    
     data_received..................: 8.3 GB  134 MB/s
     data_sent......................: 115 MB  1.8 MB/s
     http_req_blocked...............: avg=6.21µs   min=952ns   med=2.73µs   max=32.66ms  p(90)=4.93µs   p(95)=5.98µs   p(99.9)=328.49µs
     http_req_connecting............: avg=2.78µs   min=0s      med=0s       max=32.6ms   p(90)=0s       p(95)=0s       p(99.9)=220.8µs 
     http_req_duration..............: avg=149.39ms min=1.91ms  med=124.62ms max=966.38ms p(90)=310.75ms p(95)=372.46ms p(99.9)=695.93ms
       { expected_response:true }...: avg=149.39ms min=1.91ms  med=124.62ms max=966.38ms p(90)=310.75ms p(95)=372.46ms p(99.9)=695.93ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 95423
     http_req_receiving.............: avg=83.88µs  min=25.15µs med=60.34µs  max=182.08ms p(90)=103.53µs p(95)=125.64µs p(99.9)=2.32ms  
     http_req_sending...............: avg=39.19µs  min=4.84µs  med=12.03µs  max=164.55ms p(90)=20.36µs  p(95)=25.08µs  p(99.9)=4.19ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=149.27ms min=1.86ms  med=124.48ms max=966.27ms p(90)=310.64ms p(95)=372.36ms p(99.9)=695.78ms
     http_reqs......................: 95423   1531.584252/s
     iteration_duration.............: avg=151.22ms min=6.4ms   med=126.53ms max=966.64ms p(90)=312.09ms p(95)=373.68ms p(99.9)=696.57ms
     iterations.....................: 94423   1515.533779/s
     success_rate...................: 100.00% ✓ 94423       ✗ 0    
     vus............................: 71      min=0         max=495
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

     checks.........................: 100.00% ✓ 238860      ✗ 0    
     data_received..................: 7.1 GB  113 MB/s
     data_sent......................: 97 MB   1.5 MB/s
     http_req_blocked...............: avg=5.02µs   min=882ns   med=2.22µs   max=13.82ms  p(90)=3.83µs   p(95)=4.77µs   p(99.9)=278.7µs 
     http_req_connecting............: avg=2.15µs   min=0s      med=0s       max=13.73ms  p(90)=0s       p(95)=0s       p(99.9)=216.17µs
     http_req_duration..............: avg=176.97ms min=2.03ms  med=174.22ms max=498.32ms p(90)=337.73ms p(95)=362.59ms p(99.9)=435.2ms 
       { expected_response:true }...: avg=176.97ms min=2.03ms  med=174.22ms max=498.32ms p(90)=337.73ms p(95)=362.59ms p(99.9)=435.2ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 80620
     http_req_receiving.............: avg=78.21µs  min=26.65µs med=60.48µs  max=162.09ms p(90)=99.03µs  p(95)=115.77µs p(99.9)=1.27ms  
     http_req_sending...............: avg=27.42µs  min=4.53µs  med=10.26µs  max=103.63ms p(90)=16.31µs  p(95)=19.88µs  p(99.9)=2.96ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=176.87ms min=1.97ms  med=174.09ms max=494.89ms p(90)=337.64ms p(95)=362.46ms p(99.9)=435.12ms
     http_reqs......................: 80620   1290.561333/s
     iteration_duration.............: avg=179.42ms min=5.78ms  med=177.12ms max=498.58ms p(90)=338.49ms p(95)=363.13ms p(99.9)=435.69ms
     iterations.....................: 79620   1274.553378/s
     success_rate...................: 100.00% ✓ 79620       ✗ 0    
     vus............................: 79      min=0         max=493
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

     checks.........................: 100.00% ✓ 102615    ✗ 0    
     data_received..................: 3.1 GB  48 MB/s
     data_sent......................: 42 MB   659 kB/s
     http_req_blocked...............: avg=7.22µs   min=1.08µs  med=2.55µs   max=6.46ms  p(90)=4.26µs   p(95)=5.17µs   p(99.9)=967.88µs
     http_req_connecting............: avg=3.7µs    min=0s      med=0s       max=6.4ms   p(90)=0s       p(95)=0s       p(99.9)=884.72µs
     http_req_duration..............: avg=407.51ms min=3.41ms  med=376.78ms max=1.65s   p(90)=806.39ms p(95)=884.89ms p(99.9)=1.31s   
       { expected_response:true }...: avg=407.51ms min=3.41ms  med=376.78ms max=1.65s   p(90)=806.39ms p(95)=884.89ms p(99.9)=1.31s   
     http_req_failed................: 0.00%   ✓ 0         ✗ 35205
     http_req_receiving.............: avg=76.44µs  min=30.75µs med=65.77µs  max=11.33ms p(90)=102.09µs p(95)=115.96µs p(99.9)=927.18µs
     http_req_sending...............: avg=21.18µs  min=5.21µs  med=11.94µs  max=15.54ms p(90)=18.25µs  p(95)=20.78µs  p(99.9)=2.36ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=407.41ms min=3.36ms  med=376.71ms max=1.65s   p(90)=806.32ms p(95)=884.82ms p(99.9)=1.31s   
     http_reqs......................: 35205   548.64986/s
     iteration_duration.............: avg=419.63ms min=20.15ms med=392.58ms max=1.65s   p(90)=810.96ms p(95)=888.9ms  p(99.9)=1.31s   
     iterations.....................: 34205   533.06543/s
     success_rate...................: 100.00% ✓ 34205     ✗ 0    
     vus............................: 65      min=0       max=497
     vus_max........................: 500     min=500     max=500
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

     checks.........................: 100.00% ✓ 50559      ✗ 0    
     data_received..................: 1.6 GB  23 MB/s
     data_sent......................: 21 MB   320 kB/s
     http_req_blocked...............: avg=13.61µs  min=1.38µs  med=3.54µs   max=14.31ms p(90)=5.36µs   p(95)=7.09µs  p(99.9)=1.86ms
     http_req_connecting............: avg=8.44µs   min=0s      med=0s       max=14.23ms p(90)=0s       p(95)=0s      p(99.9)=1.83ms
     http_req_duration..............: avg=812.9ms  min=5.19ms  med=724.46ms max=4.16s   p(90)=1.61s    p(95)=1.9s    p(99.9)=3.34s 
       { expected_response:true }...: avg=812.9ms  min=5.19ms  med=724.46ms max=4.16s   p(90)=1.61s    p(95)=1.9s    p(99.9)=3.34s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 17853
     http_req_receiving.............: avg=98.06µs  min=33.45µs med=86.07µs  max=41.25ms p(90)=122.85µs p(95)=139.3µs p(99.9)=1.43ms
     http_req_sending...............: avg=31.95µs  min=6.09µs  med=16.44µs  max=38.98ms p(90)=22.03µs  p(95)=25.36µs p(99.9)=3.08ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s      p(99.9)=0s    
     http_req_waiting...............: avg=812.77ms min=5.11ms  med=724.26ms max=4.16s   p(90)=1.61s    p(95)=1.9s    p(99.9)=3.34s 
     http_reqs......................: 17853   266.457849/s
     iteration_duration.............: avg=861.19ms min=29.94ms med=787.26ms max=4.16s   p(90)=1.63s    p(95)=1.92s   p(99.9)=3.39s 
     iterations.....................: 16853   251.532747/s
     success_rate...................: 100.00% ✓ 16853      ✗ 0    
     vus............................: 7       min=0        max=500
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

     checks.........................: 100.00% ✓ 46134      ✗ 0    
     data_received..................: 1.4 GB  21 MB/s
     data_sent......................: 20 MB   287 kB/s
     http_req_blocked...............: avg=16.91µs  min=982ns   med=3.21µs   max=12.31ms p(90)=4.89µs  p(95)=6.45µs   p(99.9)=2.57ms  
     http_req_connecting............: avg=11.8µs   min=0s      med=0s       max=12.26ms p(90)=0s      p(95)=0s       p(99.9)=2.49ms  
     http_req_duration..............: avg=886.14ms min=7.52ms  med=798.48ms max=3.08s   p(90)=1.8s    p(95)=1.91s    p(99.9)=2.7s    
       { expected_response:true }...: avg=886.14ms min=7.52ms  med=798.48ms max=3.08s   p(90)=1.8s    p(95)=1.91s    p(99.9)=2.7s    
     http_req_failed................: 0.00%   ✓ 0          ✗ 16378
     http_req_receiving.............: avg=93.86µs  min=32.89µs med=86.55µs  max=21.22ms p(90)=122.8µs p(95)=138.89µs p(99.9)=939.84µs
     http_req_sending...............: avg=24.45µs  min=5.24µs  med=15.87µs  max=18.81ms p(90)=20.69µs p(95)=24.49µs  p(99.9)=1.84ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=886.02ms min=7.46ms  med=798.39ms max=3.08s   p(90)=1.8s    p(95)=1.91s    p(99.9)=2.7s    
     http_reqs......................: 16378   239.200311/s
     iteration_duration.............: avg=943.69ms min=27.87ms med=868.35ms max=3.09s   p(90)=1.82s   p(95)=1.92s    p(99.9)=2.72s   
     iterations.....................: 15378   224.595334/s
     success_rate...................: 100.00% ✓ 15378      ✗ 0    
     vus............................: 76      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

