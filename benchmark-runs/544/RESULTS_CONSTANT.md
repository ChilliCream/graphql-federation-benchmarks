## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-aot-11 | 16.8.3 | 6,056 | 6,076 | 6,047 | 0.2% | 81 MB | 13.7 KB |  |
| fusion-net-11 | 16.8.3 | 5,943 | 6,031 | 5,938 | 0.7% | 350 MB | 60.2 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.f5a9ce3e | 586 | 586 | 585 | 0.1% | 170 MB | 297.9 KB |  |
| apollo-gateway | — | — | — | — | — | — | — | benchmark run failed |
| apollo-router | — | — | — | — | — | — | — | benchmark run failed |
| caliban | — | — | — | — | — | — | — | benchmark run failed |
| cosmo | — | — | — | — | — | — | — | benchmark run failed |
| feddi-gateway | — | — | — | — | — | — | — | benchmark run failed |
| fusion-fed-aot-11 | — | — | — | — | — | — | — | benchmark run failed |
| fusion-fed-net-11 | — | — | — | — | — | — | — | benchmark run failed |
| grafbase | — | — | — | — | — | — | — | benchmark run failed |
| hive-gateway | — | — | — | — | — | — | — | benchmark run failed |
| hive-gateway-router-runtime | — | — | — | — | — | — | — | benchmark run failed |
| hive-router | — | — | — | — | — | — | — | benchmark run failed |
| hive-router-nightly | — | — | — | — | — | — | — | benchmark run failed |
| nitro-router | — | — | — | — | — | — | — | benchmark run failed |
| nitro-router-fed | — | — | — | — | — | — | — | benchmark run failed |


### Details

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2181750     ✗ 0     
     data_received..................: 64 GB   530 MB/s
     data_sent......................: 874 MB  7.3 MB/s
     http_req_blocked...............: avg=2.42µs   min=792ns    med=1.91µs  max=6.63ms   p(90)=2.88µs  p(95)=3.42µs   p(99.9)=27.78µs
     http_req_connecting............: avg=124ns    min=0s       med=0s      max=3.98ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.04ms   min=633.04µs med=7.1ms   max=276.89ms p(90)=13.58ms p(95)=16.76ms  p(99.9)=29.6ms 
       { expected_response:true }...: avg=8.04ms   min=633.04µs med=7.1ms   max=276.89ms p(90)=13.58ms p(95)=16.76ms  p(99.9)=29.6ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 727350
     http_req_receiving.............: avg=101.89µs min=23.55µs  med=45.64µs max=61.13ms  p(90)=82.37µs p(95)=176.34µs p(99.9)=7.84ms 
     http_req_sending...............: avg=45.92µs  min=4.16µs   med=8.05µs  max=202.54ms p(90)=12.77µs p(95)=90.55µs  p(99.9)=5.96ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.89ms   min=567.54µs med=6.98ms  max=276.44ms p(90)=13.31ms p(95)=16.43ms  p(99.9)=28.9ms 
     http_reqs......................: 727350  6056.801191/s
     iteration_duration.............: avg=8.24ms   min=886.38µs med=7.28ms  max=298.61ms p(90)=13.79ms p(95)=16.99ms  p(99.9)=29.93ms
     iterations.....................: 727250  6055.968469/s
     success_rate...................: 100.00% ✓ 727250      ✗ 0     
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

     checks.........................: 100.00% ✓ 2141037     ✗ 0     
     data_received..................: 63 GB   520 MB/s
     data_sent......................: 858 MB  7.1 MB/s
     http_req_blocked...............: avg=2.9µs    min=902ns    med=2.27µs max=11.51ms  p(90)=3.37µs  p(95)=4µs     p(99.9)=32.85µs
     http_req_connecting............: avg=133ns    min=0s       med=0s     max=3.49ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=8.19ms   min=597.89µs med=7.22ms max=282.56ms p(90)=14.04ms p(95)=17.12ms p(99.9)=30.45ms
       { expected_response:true }...: avg=8.19ms   min=597.89µs med=7.22ms max=282.56ms p(90)=14.04ms p(95)=17.12ms p(99.9)=30.45ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 713779
     http_req_receiving.............: avg=115.54µs min=25.07µs  med=47.8µs max=81.24ms  p(90)=87.77µs p(95)=191.6µs p(99.9)=9.36ms 
     http_req_sending...............: avg=48.38µs  min=4.37µs   med=8.25µs max=257.69ms p(90)=13.26µs p(95)=94.24µs p(99.9)=6.4ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=8.03ms   min=552.71µs med=7.1ms  max=255.71ms p(90)=13.74ms p(95)=16.74ms p(99.9)=29.6ms 
     http_reqs......................: 713779  5943.901478/s
     iteration_duration.............: avg=8.39ms   min=840.64µs med=7.41ms max=292.29ms p(90)=14.25ms p(95)=17.35ms p(99.9)=30.78ms
     iterations.....................: 713679  5943.068741/s
     success_rate...................: 100.00% ✓ 713679      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 211893     ✗ 0    
     data_received..................: 6.2 GB  51 MB/s
     data_sent......................: 85 MB   705 kB/s
     http_req_blocked...............: avg=4.63µs  min=1.18µs  med=3.18µs  max=3.4ms    p(90)=4.59µs   p(95)=5.19µs   p(99.9)=48.79µs 
     http_req_connecting............: avg=1.22µs  min=0s      med=0s      max=3.36ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=84.6ms  min=3.89ms  med=83.53ms max=302.64ms p(90)=108.66ms p(95)=116.4ms  p(99.9)=150.92ms
       { expected_response:true }...: avg=84.6ms  min=3.89ms  med=83.53ms max=302.64ms p(90)=108.66ms p(95)=116.4ms  p(99.9)=150.92ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 70731
     http_req_receiving.............: avg=78.38µs min=29.34µs med=72.32µs max=47.86ms  p(90)=102.77µs p(95)=114.52µs p(99.9)=485.01µs
     http_req_sending...............: avg=19.36µs min=5.42µs  med=14.58µs max=38.85ms  p(90)=19.43µs  p(95)=21.36µs  p(99.9)=542.91µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=84.5ms  min=3.78ms  med=83.44ms max=301.99ms p(90)=108.56ms p(95)=116.3ms  p(99.9)=150.81ms
     http_reqs......................: 70731   586.839526/s
     iteration_duration.............: avg=84.96ms min=12.17ms med=83.81ms max=322.83ms p(90)=108.9ms  p(95)=116.66ms p(99.9)=151.42ms
     iterations.....................: 70631   586.009848/s
     success_rate...................: 100.00% ✓ 70631      ✗ 0    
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

