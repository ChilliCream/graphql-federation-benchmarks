## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.2 | 5,157 | 5,169 | 5,149 | 0.2% | 360 MB | 71.5 KB |  |
| nitro-router | 16.8.2 | 5,125 | 5,161 | 5,030 | 1.2% | 132 MB | 26.3 KB |  |
| fusion-fed-net-11 | 16.8.2 | 5,027 | 5,151 | 4,983 | 1.4% | 364 MB | 74.2 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 5,005 | 5,009 | 4,964 | 0.4% | 100 MB | 20.5 KB |  |
| nitro-router-fed | 16.8.2 | 4,996 | 5,070 | 4,956 | 0.8% | 124 MB | 25.3 KB |  |
| fusion-aot-11 | 16.8.2 | 4,993 | 5,076 | 4,977 | 0.8% | 103 MB | 21.2 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,817 | 4,828 | 4,811 | 0.1% | 2,292 MB | 487.2 KB |  |
| hive-router | v0.3.27 | 4,713 | 4,737 | 4,706 | 0.3% | 127 MB | 27.5 KB |  |
| hive-router-nightly | v0.5.0-nightly.2dee806b | 4,666 | 4,723 | 4,653 | 0.6% | 127 MB | 27.8 KB |  |
| caliban | 3.2.1 | 1,649 | 1,654 | 1,633 | 0.6% | 11,185 MB | 6,945.8 KB |  |
| cosmo | 0.382.0 | 1,332 | 1,335 | 1,331 | 0.1% | 581 MB | 446.5 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 984 | 989 | 979 | 0.4% | 2,483 MB | 2,583.6 KB |  |
| hive-gateway | 3.1.0 | 331 | 333 | 327 | 0.7% | 3,089 MB | 9,556.7 KB |  |
| apollo-gateway | 2.14.5 | 242 | 243 | 240 | 0.5% | 2,392 MB | 10,120.5 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (1933 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.6b24a116 | — | — | — | — | — | — | non-compatible response (5616 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (301814 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 936801      ✗ 0     
     data_received..................: 27 GB   451 MB/s
     data_sent......................: 376 MB  6.2 MB/s
     http_req_blocked...............: avg=72.14µs  min=781ns    med=2.11µs  max=149.53ms p(90)=3.55µs   p(95)=4.54µs   p(99.9)=29.26ms 
     http_req_connecting............: avg=68.72µs  min=0s       med=0s      max=149.47ms p(90)=0s       p(95)=0s       p(99.9)=28.63ms 
     http_req_duration..............: avg=42.73ms  min=574.58µs med=36.71ms max=307.79ms p(90)=87.87ms  p(95)=107.51ms p(99.9)=163.98ms
       { expected_response:true }...: avg=42.73ms  min=574.58µs med=36.71ms max=307.79ms p(90)=87.87ms  p(95)=107.51ms p(99.9)=163.98ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 313267
     http_req_receiving.............: avg=362.65µs min=24.93µs  med=51.04µs max=144.74ms p(90)=190.61µs p(95)=320.29µs p(99.9)=51.73ms 
     http_req_sending...............: avg=173.37µs min=3.93µs   med=8.53µs  max=227.44ms p(90)=15.16µs  p(95)=103.09µs p(99.9)=31.53ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.19ms  min=531.65µs med=36.3ms  max=307.13ms p(90)=86.68ms  p(95)=106.14ms p(99.9)=157.94ms
     http_reqs......................: 313267  5157.367263/s
     iteration_duration.............: avg=45.61ms  min=923.44µs med=37.9ms  max=328.92ms p(90)=95.96ms  p(95)=119.11ms p(99.9)=203.57ms
     iterations.....................: 312267  5140.904095/s
     success_rate...................: 100.00% ✓ 312267      ✗ 0     
     vus............................: 91      min=50        max=498 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 931275      ✗ 0     
     data_received..................: 27 GB   449 MB/s
     data_sent......................: 374 MB  6.2 MB/s
     http_req_blocked...............: avg=72.33µs  min=762ns    med=2.13µs  max=160.79ms p(90)=3.6µs    p(95)=4.61µs   p(99.9)=27.29ms 
     http_req_connecting............: avg=69.29µs  min=0s       med=0s      max=160.74ms p(90)=0s       p(95)=0s       p(99.9)=27.13ms 
     http_req_duration..............: avg=43.02ms  min=595.42µs med=36.53ms max=351.51ms p(90)=88.42ms  p(95)=109.97ms p(99.9)=163.53ms
       { expected_response:true }...: avg=43.02ms  min=595.42µs med=36.53ms max=351.51ms p(90)=88.42ms  p(95)=109.97ms p(99.9)=163.53ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 311425
     http_req_receiving.............: avg=355.05µs min=25.42µs  med=51.53µs max=137.76ms p(90)=191.52µs p(95)=327.93µs p(99.9)=45.4ms  
     http_req_sending...............: avg=170.91µs min=3.93µs   med=8.51µs  max=236.07ms p(90)=15.53µs  p(95)=106.02µs p(99.9)=31.33ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.49ms  min=549.61µs med=36.14ms max=343.8ms  p(90)=87.2ms   p(95)=108.46ms p(99.9)=159.02ms
     http_reqs......................: 311425  5125.245984/s
     iteration_duration.............: avg=45.88ms  min=944.41µs med=37.87ms max=361.98ms p(90)=96.66ms  p(95)=120.43ms p(99.9)=201.17ms
     iterations.....................: 310425  5108.788584/s
     success_rate...................: 100.00% ✓ 310425      ✗ 0     
     vus............................: 92      min=50        max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 913143      ✗ 0     
     data_received..................: 27 GB   440 MB/s
     data_sent......................: 367 MB  6.0 MB/s
     http_req_blocked...............: avg=79.36µs  min=762ns    med=2.56µs  max=154.04ms p(90)=3.92µs   p(95)=4.96µs   p(99.9)=31.63ms 
     http_req_connecting............: avg=75.59µs  min=0s       med=0s      max=153.98ms p(90)=0s       p(95)=0s       p(99.9)=31.29ms 
     http_req_duration..............: avg=43.79ms  min=579.37µs med=37.39ms max=276.11ms p(90)=89.62ms  p(95)=111.27ms p(99.9)=165.84ms
       { expected_response:true }...: avg=43.79ms  min=579.37µs med=37.39ms max=276.11ms p(90)=89.62ms  p(95)=111.27ms p(99.9)=165.84ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 305381
     http_req_receiving.............: avg=392.96µs min=24.42µs  med=53.57µs max=142.49ms p(90)=199.05µs p(95)=340.22µs p(99.9)=50.05ms 
     http_req_sending...............: avg=175.82µs min=3.84µs   med=9.1µs   max=185.66ms p(90)=16.1µs   p(95)=109.7µs  p(99.9)=31.39ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.22ms  min=535.24µs med=36.95ms max=275.52ms p(90)=88.35ms  p(95)=109.82ms p(99.9)=161.93ms
     http_reqs......................: 305381  5027.231955/s
     iteration_duration.............: avg=46.79ms  min=853.72µs med=38.75ms max=338.09ms p(90)=97.62ms  p(95)=123.02ms p(99.9)=207.14ms
     iterations.....................: 304381  5010.769791/s
     success_rate...................: 100.00% ✓ 304381      ✗ 0     
     vus............................: 91      min=50        max=498 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 909486      ✗ 0     
     data_received..................: 27 GB   438 MB/s
     data_sent......................: 365 MB  6.0 MB/s
     http_req_blocked...............: avg=81.8µs   min=952ns    med=2.56µs  max=148.04ms p(90)=3.92µs   p(95)=5.02µs   p(99.9)=32.05ms 
     http_req_connecting............: avg=78.1µs   min=0s       med=0s      max=148ms    p(90)=0s       p(95)=0s       p(99.9)=31.79ms 
     http_req_duration..............: avg=44.12ms  min=603.86µs med=38.13ms max=306.73ms p(90)=90.04ms  p(95)=112.27ms p(99.9)=166.93ms
       { expected_response:true }...: avg=44.12ms  min=603.86µs med=38.13ms max=306.73ms p(90)=90.04ms  p(95)=112.27ms p(99.9)=166.93ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 304162
     http_req_receiving.............: avg=389.37µs min=23.61µs  med=53.93µs max=173.57ms p(90)=196.76µs p(95)=339.75µs p(99.9)=52.17ms 
     http_req_sending...............: avg=178.42µs min=4.01µs   med=9.03µs  max=216.39ms p(90)=16.08µs  p(95)=111.73µs p(99.9)=31.38ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.55ms  min=553.67µs med=37.72ms max=253.85ms p(90)=88.66ms  p(95)=110.85ms p(99.9)=160.6ms 
     http_reqs......................: 304162  5005.165656/s
     iteration_duration.............: avg=46.97ms  min=959.12µs med=39.21ms max=409.57ms p(90)=98.72ms  p(95)=122.2ms  p(99.9)=212.71ms
     iterations.....................: 303162  4988.710065/s
     success_rate...................: 100.00% ✓ 303162      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 907809      ✗ 0     
     data_received..................: 27 GB   437 MB/s
     data_sent......................: 365 MB  6.0 MB/s
     http_req_blocked...............: avg=80.28µs  min=832ns    med=2.45µs  max=156.56ms p(90)=3.95µs   p(95)=5.01µs   p(99.9)=35.12ms 
     http_req_connecting............: avg=76.9µs   min=0s       med=0s      max=156.49ms p(90)=0s       p(95)=0s       p(99.9)=35.05ms 
     http_req_duration..............: avg=44.07ms  min=606.73µs med=38ms    max=267.12ms p(90)=90.37ms  p(95)=111.5ms  p(99.9)=172.03ms
       { expected_response:true }...: avg=44.07ms  min=606.73µs med=38ms    max=267.12ms p(90)=90.37ms  p(95)=111.5ms  p(99.9)=172.03ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 303603
     http_req_receiving.............: avg=403.72µs min=23.94µs  med=52.74µs max=147.86ms p(90)=199.15µs p(95)=336.3µs  p(99.9)=56.03ms 
     http_req_sending...............: avg=181.14µs min=4µs      med=8.92µs  max=93.59ms  p(90)=16.14µs  p(95)=111.24µs p(99.9)=33.05ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.49ms  min=556.52µs med=37.55ms max=266.72ms p(90)=89.08ms  p(95)=110.07ms p(99.9)=163.16ms
     http_reqs......................: 303603  4996.039071/s
     iteration_duration.............: avg=47.06ms  min=944.19µs med=39.21ms max=329.87ms p(90)=99.7ms   p(95)=123.03ms p(99.9)=208.09ms
     iterations.....................: 302603  4979.583242/s
     success_rate...................: 100.00% ✓ 302603      ✗ 0     
     vus............................: 92      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 907377      ✗ 0     
     data_received..................: 27 GB   437 MB/s
     data_sent......................: 365 MB  6.0 MB/s
     http_req_blocked...............: avg=82.34µs  min=862ns    med=2.53µs  max=174.73ms p(90)=3.91µs   p(95)=4.98µs   p(99.9)=32.72ms 
     http_req_connecting............: avg=78.8µs   min=0s       med=0s      max=174.64ms p(90)=0s       p(95)=0s       p(99.9)=32.38ms 
     http_req_duration..............: avg=44.32ms  min=588.58µs med=38.24ms max=246.06ms p(90)=90.71ms  p(95)=111.66ms p(99.9)=172.72ms
       { expected_response:true }...: avg=44.32ms  min=588.58µs med=38.24ms max=246.06ms p(90)=90.71ms  p(95)=111.66ms p(99.9)=172.72ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 303459
     http_req_receiving.............: avg=423.36µs min=26.31µs  med=53.21µs max=148.79ms p(90)=203.05µs p(95)=342.89µs p(99.9)=53.48ms 
     http_req_sending...............: avg=176.69µs min=3.97µs   med=8.99µs  max=138.68ms p(90)=15.93µs  p(95)=110.13µs p(99.9)=31.45ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.72ms  min=552.71µs med=37.8ms  max=227.6ms  p(90)=89.32ms  p(95)=110.07ms p(99.9)=165.73ms
     http_reqs......................: 303459  4993.825417/s
     iteration_duration.............: avg=47.09ms  min=921.35µs med=39.35ms max=407.12ms p(90)=98.74ms  p(95)=122.63ms p(99.9)=202.94ms
     iterations.....................: 302459  4977.369074/s
     success_rate...................: 100.00% ✓ 302459      ✗ 0     
     vus............................: 91      min=50        max=499 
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

     checks.........................: 100.00% ✓ 875901      ✗ 0     
     data_received..................: 26 GB   421 MB/s
     data_sent......................: 352 MB  5.8 MB/s
     http_req_blocked...............: avg=62.29µs  min=792ns    med=2.11µs  max=155.72ms p(90)=3.72µs   p(95)=4.78µs   p(99.9)=21.65ms 
     http_req_connecting............: avg=58.9µs   min=0s       med=0s      max=155.47ms p(90)=0s       p(95)=0s       p(99.9)=21.08ms 
     http_req_duration..............: avg=46.59ms  min=622.26µs med=38.58ms max=328.82ms p(90)=98.74ms  p(95)=123.45ms p(99.9)=185.72ms
       { expected_response:true }...: avg=46.59ms  min=622.26µs med=38.58ms max=328.82ms p(90)=98.74ms  p(95)=123.45ms p(99.9)=185.72ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 292967
     http_req_receiving.............: avg=315.81µs min=24.36µs  med=51.72µs max=156.51ms p(90)=202.9µs  p(95)=361.1µs  p(99.9)=42.4ms  
     http_req_sending...............: avg=144.69µs min=3.91µs   med=8.66µs  max=109.9ms  p(90)=16.22µs  p(95)=115.2µs  p(99.9)=25.98ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.13ms  min=582.48µs med=38.25ms max=328.63ms p(90)=97.63ms  p(95)=122.35ms p(99.9)=182.15ms
     http_reqs......................: 292967  4817.751249/s
     iteration_duration.............: avg=48.78ms  min=1.03ms   med=39.83ms max=348.68ms p(90)=103.55ms p(95)=130.4ms  p(99.9)=219.46ms
     iterations.....................: 291967  4801.30656/s
     success_rate...................: 100.00% ✓ 291967      ✗ 0     
     vus............................: 93      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 858180      ✗ 0     
     data_received..................: 25 GB   412 MB/s
     data_sent......................: 345 MB  5.7 MB/s
     http_req_blocked...............: avg=61.12µs  min=751ns    med=2.06µs  max=139.82ms p(90)=3.69µs   p(95)=4.86µs   p(99.9)=23.51ms 
     http_req_connecting............: avg=57.19µs  min=0s       med=0s      max=139.74ms p(90)=0s       p(95)=0s       p(99.9)=22.91ms 
     http_req_duration..............: avg=48.06ms  min=715.29µs med=40.57ms max=313.8ms  p(90)=102.02ms p(95)=126.37ms p(99.9)=177.84ms
       { expected_response:true }...: avg=48.06ms  min=715.29µs med=40.57ms max=313.8ms  p(90)=102.02ms p(95)=126.37ms p(99.9)=177.84ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 287060
     http_req_receiving.............: avg=307.01µs min=21.74µs  med=52.21µs max=188.17ms p(90)=205.7µs  p(95)=368.06µs p(99.9)=39.65ms 
     http_req_sending...............: avg=139.31µs min=4.06µs   med=8.4µs   max=208.86ms p(90)=16.5µs   p(95)=118.03µs p(99.9)=24.77ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.62ms  min=659.98µs med=40.29ms max=313.46ms p(90)=100.95ms p(95)=125.24ms p(99.9)=174.49ms
     http_reqs......................: 287060  4713.159178/s
     iteration_duration.............: avg=49.79ms  min=1.16ms   med=41.37ms max=357.79ms p(90)=105.93ms p(95)=132.09ms p(99.9)=211.75ms
     iterations.....................: 286060  4696.740453/s
     success_rate...................: 100.00% ✓ 286060      ✗ 0     
     vus............................: 53      min=0         max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 849495      ✗ 0     
     data_received..................: 25 GB   408 MB/s
     data_sent......................: 341 MB  5.6 MB/s
     http_req_blocked...............: avg=66.65µs  min=802ns    med=2.41µs  max=133.07ms p(90)=4.1µs    p(95)=5.27µs   p(99.9)=23.54ms 
     http_req_connecting............: avg=63.28µs  min=0s       med=0s      max=132.99ms p(90)=0s       p(95)=0s       p(99.9)=23.44ms 
     http_req_duration..............: avg=48.25ms  min=698.95µs med=40.43ms max=314.41ms p(90)=102.93ms p(95)=127.35ms p(99.9)=180.16ms
       { expected_response:true }...: avg=48.25ms  min=698.95µs med=40.43ms max=314.41ms p(90)=102.93ms p(95)=127.35ms p(99.9)=180.16ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 284165
     http_req_receiving.............: avg=356.22µs min=23.83µs  med=53.37µs max=142.06ms p(90)=209.87µs p(95)=371.56µs p(99.9)=55.06ms 
     http_req_sending...............: avg=154.59µs min=3.98µs   med=8.92µs  max=192.58ms p(90)=17.26µs  p(95)=119.06µs p(99.9)=27.16ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.74ms  min=655.53µs med=40.07ms max=313.87ms p(90)=101.54ms p(95)=126ms    p(99.9)=175.57ms
     http_reqs......................: 284165  4666.691324/s
     iteration_duration.............: avg=50.3ms   min=1.17ms   med=41.47ms max=335.02ms p(90)=107.49ms p(95)=133.68ms p(99.9)=214.08ms
     iterations.....................: 283165  4650.268853/s
     success_rate...................: 100.00% ✓ 283165      ✗ 0     
     vus............................: 53      min=0         max=499 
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

     checks.........................: 100.00% ✓ 303648      ✗ 0     
     data_received..................: 8.9 GB  144 MB/s
     data_sent......................: 123 MB  2.0 MB/s
     http_req_blocked...............: avg=6.56µs   min=1.18µs  med=3.08µs   max=18.95ms  p(90)=4.86µs   p(95)=5.93µs   p(99.9)=389.97µs
     http_req_connecting............: avg=2.87µs   min=0s      med=0s       max=18.81ms  p(90)=0s       p(95)=0s       p(99.9)=280.57µs
     http_req_duration..............: avg=139.38ms min=1.6ms   med=118.31ms max=850.33ms p(90)=286.38ms p(95)=335.42ms p(99.9)=573.34ms
       { expected_response:true }...: avg=139.38ms min=1.6ms   med=118.31ms max=850.33ms p(90)=286.38ms p(95)=335.42ms p(99.9)=573.34ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 102216
     http_req_receiving.............: avg=80.61µs  min=26.79µs med=59.15µs  max=14.56ms  p(90)=98.21µs  p(95)=121.46µs p(99.9)=2.57ms  
     http_req_sending...............: avg=38.81µs  min=4.88µs  med=12.05µs  max=130.38ms p(90)=18.26µs  p(95)=23.1µs   p(99.9)=4.97ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=139.26ms min=1.55ms  med=118.19ms max=850.24ms p(90)=286.23ms p(95)=335.27ms p(99.9)=573.27ms
     http_reqs......................: 102216  1649.635317/s
     iteration_duration.............: avg=141ms    min=6.84ms  med=120.04ms max=850.56ms p(90)=287.37ms p(95)=336.24ms p(99.9)=575.01ms
     iterations.....................: 101216  1633.496598/s
     success_rate...................: 100.00% ✓ 101216      ✗ 0     
     vus............................: 55      min=0         max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 245763      ✗ 0    
     data_received..................: 7.3 GB  117 MB/s
     data_sent......................: 100 MB  1.6 MB/s
     http_req_blocked...............: avg=6.08µs   min=952ns   med=2.64µs   max=17.21ms  p(90)=4.3µs    p(95)=5.21µs   p(99.9)=533.26µs
     http_req_connecting............: avg=2.8µs    min=0s      med=0s       max=17.16ms  p(90)=0s       p(95)=0s       p(99.9)=457.85µs
     http_req_duration..............: avg=171.95ms min=1.81ms  med=170.1ms  max=456.64ms p(90)=325.61ms p(95)=349.58ms p(99.9)=414.27ms
       { expected_response:true }...: avg=171.95ms min=1.81ms  med=170.1ms  max=456.64ms p(90)=325.61ms p(95)=349.58ms p(99.9)=414.27ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 82921
     http_req_receiving.............: avg=79.12µs  min=26.52µs med=64.42µs  max=83.71ms  p(90)=101.35µs p(95)=117.5µs  p(99.9)=1.21ms  
     http_req_sending...............: avg=32.69µs  min=4.46µs  med=11.12µs  max=126.42ms p(90)=17.04µs  p(95)=20.56µs  p(99.9)=3.53ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=171.84ms min=1.75ms  med=169.97ms max=456.54ms p(90)=325.48ms p(95)=349.42ms p(99.9)=414.19ms
     http_reqs......................: 82921   1332.963791/s
     iteration_duration.............: avg=174.3ms  min=4.31ms  med=172.88ms max=456.89ms p(90)=326.45ms p(95)=350.23ms p(99.9)=414.71ms
     iterations.....................: 81921   1316.888686/s
     success_rate...................: 100.00% ✓ 81921       ✗ 0    
     vus............................: 67      min=0         max=496
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 182178     ✗ 0    
     data_received..................: 5.4 GB  86 MB/s
     data_sent......................: 74 MB   1.2 MB/s
     http_req_blocked...............: avg=6.48µs   min=1.11µs  med=2.69µs   max=11.63ms  p(90)=4.32µs   p(95)=5.27µs   p(99.9)=590.7µs 
     http_req_connecting............: avg=3.08µs   min=0s      med=0s       max=11.57ms  p(90)=0s       p(95)=0s       p(99.9)=540.36µs
     http_req_duration..............: avg=231.39ms min=2.09ms  med=220.36ms max=1.07s    p(90)=439.31ms p(95)=487.03ms p(99.9)=685.62ms
       { expected_response:true }...: avg=231.39ms min=2.09ms  med=220.36ms max=1.07s    p(90)=439.31ms p(95)=487.03ms p(99.9)=685.62ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 61726
     http_req_receiving.............: avg=73.21µs  min=25.95µs med=59.3µs   max=12.45ms  p(90)=94.4µs   p(95)=108.61µs p(99.9)=1.46ms  
     http_req_sending...............: avg=31.73µs  min=4.97µs  med=11.96µs  max=131.17ms p(90)=18.79µs  p(95)=21.59µs  p(99.9)=3.08ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=231.29ms min=2.03ms  med=220.24ms max=1.07s    p(90)=439.19ms p(95)=486.89ms p(99.9)=685.53ms
     http_reqs......................: 61726   984.681171/s
     iteration_duration.............: avg=235.44ms min=8.22ms  med=225.04ms max=1.07s    p(90)=440.61ms p(95)=488.63ms p(99.9)=686.31ms
     iterations.....................: 60726   968.728717/s
     success_rate...................: 100.00% ✓ 60726      ✗ 0    
     vus............................: 87      min=0        max=497
     vus_max........................: 500     min=500      max=500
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

     checks.........................: 100.00% ✓ 62952      ✗ 0    
     data_received..................: 1.9 GB  29 MB/s
     data_sent......................: 26 MB   398 kB/s
     http_req_blocked...............: avg=9µs      min=1.19µs  med=3.41µs   max=2.78ms   p(90)=5.22µs   p(95)=6.48µs   p(99.9)=822.31µs
     http_req_connecting............: avg=4.25µs   min=0s      med=0s       max=2.72ms   p(90)=0s       p(95)=0s       p(99.9)=799.33µs
     http_req_duration..............: avg=656.41ms min=5.09ms  med=606.39ms max=3.33s    p(90)=1.29s    p(95)=1.42s    p(99.9)=2.61s   
       { expected_response:true }...: avg=656.41ms min=5.09ms  med=606.39ms max=3.33s    p(90)=1.29s    p(95)=1.42s    p(99.9)=2.61s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 21984
     http_req_receiving.............: avg=137.07µs min=35.1µs  med=81.81µs  max=160.82ms p(90)=120.35µs p(95)=137.41µs p(99.9)=3.09ms  
     http_req_sending...............: avg=33.39µs  min=5.8µs   med=15.61µs  max=78.38ms  p(90)=21.82µs  p(95)=24.8µs   p(99.9)=4.56ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=656.24ms min=5.04ms  med=606.13ms max=3.33s    p(90)=1.29s    p(95)=1.42s    p(99.9)=2.61s   
     http_reqs......................: 21984   331.638671/s
     iteration_duration.............: avg=687.8ms  min=19.22ms med=645.89ms max=3.33s    p(90)=1.3s     p(95)=1.43s    p(99.9)=2.63s   
     iterations.....................: 20984   316.553215/s
     success_rate...................: 100.00% ✓ 20984      ✗ 0    
     vus............................: 69      min=0        max=497
     vus_max........................: 500     min=500      max=500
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

     checks.........................: 100.00% ✓ 46809      ✗ 0    
     data_received..................: 1.5 GB  21 MB/s
     data_sent......................: 20 MB   291 kB/s
     http_req_blocked...............: avg=13.45µs  min=1.12µs  med=3.02µs   max=7.09ms   p(90)=4.64µs   p(95)=5.99µs  p(99.9)=2.14ms
     http_req_connecting............: avg=8.92µs   min=0s      med=0s       max=7.04ms   p(90)=0s       p(95)=0s      p(99.9)=2.05ms
     http_req_duration..............: avg=873.94ms min=7.48ms  med=783.39ms max=2.94s    p(90)=1.78s    p(95)=1.9s    p(99.9)=2.54s 
       { expected_response:true }...: avg=873.94ms min=7.48ms  med=783.39ms max=2.94s    p(90)=1.78s    p(95)=1.9s    p(99.9)=2.54s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 16603
     http_req_receiving.............: avg=92.83µs  min=32.96µs med=82.32µs  max=72.82ms  p(90)=119.82µs p(95)=134.9µs p(99.9)=1.05ms
     http_req_sending...............: avg=60.96µs  min=5.35µs  med=14.75µs  max=114.09ms p(90)=19.87µs  p(95)=23.09µs p(99.9)=3.62ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s      p(99.9)=0s    
     http_req_waiting...............: avg=873.79ms min=7.39ms  med=783.28ms max=2.94s    p(90)=1.78s    p(95)=1.9s    p(99.9)=2.54s 
     http_reqs......................: 16603   242.664055/s
     iteration_duration.............: avg=929.9ms  min=29.57ms med=853.36ms max=2.95s    p(90)=1.79s    p(95)=1.91s   p(99.9)=2.56s 
     iterations.....................: 15603   228.048379/s
     success_rate...................: 100.00% ✓ 15603      ✗ 0    
     vus............................: 75      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

