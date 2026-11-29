## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-nightly-aot-11 | 16.8.0-p.25 | 4,923 | 4,938 | 4,861 | 0.6% | 128 MB | 26.7 KB |  |
| fusion-nightly-fed-aot-11 | 16.8.0-p.25 | 4,919 | 4,926 | 4,890 | 0.3% | 125 MB | 25.9 KB |  |
| fusion-nightly-fed-net-11 | 16.8.0-p.25 | 4,916 | 4,927 | 4,887 | 0.3% | 378 MB | 78.6 KB |  |
| fusion-net-11 | 16.7.7 | 4,858 | 4,860 | 4,832 | 0.2% | 391 MB | 82.3 KB |  |
| nitro-router-fed | 16.8.0-p.25 | 4,853 | 4,868 | 4,741 | 1.1% | 152 MB | 32.1 KB |  |
| fusion-fed-net-11 | 16.7.7 | 4,817 | 4,823 | 4,797 | 0.2% | 401 MB | 85.3 KB |  |
| nitro-router | 16.8.0-p.25 | 4,801 | 4,809 | 4,790 | 0.2% | 154 MB | 32.8 KB |  |
| fusion-fed-aot-11 | 16.7.7 | 4,777 | 4,793 | 4,731 | 0.5% | 156 MB | 33.4 KB |  |
| fusion-nightly-net-11 | 16.8.0-p.25 | 4,764 | 4,828 | 4,744 | 0.7% | 374 MB | 80.5 KB |  |
| fusion-aot-11 | 16.7.7 | 4,742 | 4,753 | 4,703 | 0.4% | 151 MB | 32.6 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,632 | 4,639 | 4,631 | 0.1% | 2,342 MB | 517.8 KB |  |
| hive-router-nightly | v0.3.21-nightly.f689b548 | 4,161 | 4,171 | 4,155 | 0.1% | 193 MB | 47.6 KB |  |
| hive-router | v0.3.21 | 4,010 | 4,025 | 3,995 | 0.3% | 193 MB | 49.2 KB |  |
| caliban | 3.2.1 | 1,446 | 1,454 | 1,413 | 1.4% | 11,450 MB | 8,108.6 KB |  |
| cosmo | 0.378.1 | 1,339 | 1,342 | 1,336 | 0.2% | 550 MB | 420.5 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 548 | 550 | 543 | 0.5% | 3,004 MB | 5,612.7 KB |  |
| hive-gateway | 2.15.10 | 267 | 270 | 266 | 0.7% | 3,667 MB | 14,062.7 KB |  |
| apollo-gateway | 2.14.4 | 236 | 237 | 235 | 0.3% | 2,458 MB | 10,664.8 KB |  |
| apollo-router | v2.19.1 | — | — | — | — | — | — | non-compatible response (4643 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.0-nightly.df66ce1d | — | — | — | — | — | — | non-compatible response (3148 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (128679 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-nightly-aot-11 (HotChocolate subgraphs) (16.8.0-p.25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 896598      ✗ 0     
     data_received..................: 26 GB   431 MB/s
     data_sent......................: 360 MB  5.9 MB/s
     http_req_blocked...............: avg=67.66µs  min=802ns    med=2.11µs  max=138.42ms p(90)=3.66µs   p(95)=4.77µs   p(99.9)=25.08ms 
     http_req_connecting............: avg=64.11µs  min=0s       med=0s      max=138.3ms  p(90)=0s       p(95)=0s       p(99.9)=24.27ms 
     http_req_duration..............: avg=45.32ms  min=726.55µs med=38.2ms  max=248.84ms p(90)=94.85ms  p(95)=117.8ms  p(99.9)=184.38ms
       { expected_response:true }...: avg=45.32ms  min=726.55µs med=38.2ms  max=248.84ms p(90)=94.85ms  p(95)=117.8ms  p(99.9)=184.38ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 299866
     http_req_receiving.............: avg=416.15µs min=23.75µs  med=50.68µs max=207.36ms p(90)=201.36µs p(95)=348.12µs p(99.9)=62.13ms 
     http_req_sending...............: avg=153.04µs min=4.2µs    med=8.69µs  max=148.96ms p(90)=16.4µs   p(95)=109.86µs p(99.9)=27.37ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=44.75ms  min=686.19µs med=37.84ms max=245.6ms  p(90)=93.51ms  p(95)=116.18ms p(99.9)=168.07ms
     http_reqs......................: 299866  4923.576109/s
     iteration_duration.............: avg=47.65ms  min=1.26ms   med=39.45ms max=307.97ms p(90)=100.31ms p(95)=126.51ms p(99.9)=214.4ms 
     iterations.....................: 298866  4907.156855/s
     success_rate...................: 100.00% ✓ 298866      ✗ 0     
     vus............................: 52      min=0         max=499 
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

     checks.........................: 100.00% ✓ 896052      ✗ 0     
     data_received..................: 26 GB   430 MB/s
     data_sent......................: 360 MB  5.9 MB/s
     http_req_blocked...............: avg=69.7µs   min=782ns    med=2.03µs  max=136.44ms p(90)=3.59µs   p(95)=4.66µs   p(99.9)=27.09ms 
     http_req_connecting............: avg=66.49µs  min=0s       med=0s      max=136.39ms p(90)=0s       p(95)=0s       p(99.9)=26.77ms 
     http_req_duration..............: avg=45.47ms  min=748.86µs med=39.03ms max=301.83ms p(90)=94.47ms  p(95)=116.43ms p(99.9)=169.25ms
       { expected_response:true }...: avg=45.47ms  min=748.86µs med=39.03ms max=301.83ms p(90)=94.47ms  p(95)=116.43ms p(99.9)=169.25ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 299684
     http_req_receiving.............: avg=344.19µs min=24.38µs  med=52.12µs max=196.4ms  p(90)=204.38µs p(95)=347.57µs p(99.9)=46.49ms 
     http_req_sending...............: avg=160.9µs  min=3.99µs   med=8.52µs  max=168.34ms p(90)=15.99µs  p(95)=110.42µs p(99.9)=29.77ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=44.97ms  min=703.42µs med=38.65ms max=275.8ms  p(90)=93.29ms  p(95)=115.14ms p(99.9)=165.06ms
     http_reqs......................: 299684  4919.326985/s
     iteration_duration.............: avg=47.68ms  min=1.15ms   med=39.91ms max=327.66ms p(90)=100.44ms p(95)=125.25ms p(99.9)=201.93ms
     iterations.....................: 298684  4902.911938/s
     success_rate...................: 100.00% ✓ 298684      ✗ 0     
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

     checks.........................: 100.00% ✓ 895329      ✗ 0     
     data_received..................: 26 GB   430 MB/s
     data_sent......................: 360 MB  5.9 MB/s
     http_req_blocked...............: avg=68.31µs  min=761ns    med=1.99µs  max=139.87ms p(90)=3.52µs   p(95)=4.57µs   p(99.9)=26.33ms 
     http_req_connecting............: avg=64.38µs  min=0s       med=0s      max=139.77ms p(90)=0s       p(95)=0s       p(99.9)=25.53ms 
     http_req_duration..............: avg=45.48ms  min=727.12µs med=38.63ms max=290.45ms p(90)=93.93ms  p(95)=116.39ms p(99.9)=173.21ms
       { expected_response:true }...: avg=45.48ms  min=727.12µs med=38.63ms max=290.45ms p(90)=93.93ms  p(95)=116.39ms p(99.9)=173.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 299443
     http_req_receiving.............: avg=349.73µs min=25.59µs  med=51.91µs max=144.98ms p(90)=200.01µs p(95)=346.01µs p(99.9)=47.8ms  
     http_req_sending...............: avg=159.43µs min=3.91µs   med=8.35µs  max=104.15ms p(90)=16.02µs  p(95)=110.42µs p(99.9)=28.82ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=44.97ms  min=688.97µs med=38.26ms max=257.87ms p(90)=92.78ms  p(95)=115.03ms p(99.9)=168.18ms
     http_reqs......................: 299443  4916.360761/s
     iteration_duration.............: avg=47.72ms  min=1.21ms   med=39.44ms max=325.3ms  p(90)=100.19ms p(95)=125.31ms p(99.9)=204.15ms
     iterations.....................: 298443  4899.942408/s
     success_rate...................: 100.00% ✓ 298443      ✗ 0     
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

     checks.........................: 100.00% ✓ 884676      ✗ 0     
     data_received..................: 26 GB   425 MB/s
     data_sent......................: 356 MB  5.8 MB/s
     http_req_blocked...............: avg=73.01µs  min=821ns    med=2.1µs   max=136.87ms p(90)=3.64µs   p(95)=4.71µs   p(99.9)=28.49ms 
     http_req_connecting............: avg=69.86µs  min=0s       med=0s      max=136.64ms p(90)=0s       p(95)=0s       p(99.9)=27.75ms 
     http_req_duration..............: avg=46.1ms   min=727.25µs med=38.89ms max=271.15ms p(90)=96.68ms  p(95)=120.29ms p(99.9)=174.49ms
       { expected_response:true }...: avg=46.1ms   min=727.25µs med=38.89ms max=271.15ms p(90)=96.68ms  p(95)=120.29ms p(99.9)=174.49ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 295892
     http_req_receiving.............: avg=338.64µs min=24.28µs  med=51.99µs max=130.57ms p(90)=199.69µs p(95)=350.72µs p(99.9)=48.06ms 
     http_req_sending...............: avg=153.15µs min=3.96µs   med=8.6µs   max=134.89ms p(90)=16.17µs  p(95)=112.05µs p(99.9)=27.23ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.61ms  min=681.15µs med=38.55ms max=238.78ms p(90)=95.45ms  p(95)=118.94ms p(99.9)=168.93ms
     http_reqs......................: 295892  4858.173159/s
     iteration_duration.............: avg=48.3ms   min=1.2ms    med=40ms    max=331.88ms p(90)=101.82ms p(95)=127.52ms p(99.9)=207.73ms
     iterations.....................: 294892  4841.754421/s
     success_rate...................: 100.00% ✓ 294892      ✗ 0     
     vus............................: 52      min=0         max=499 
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

     checks.........................: 100.00% ✓ 884211      ✗ 0     
     data_received..................: 26 GB   425 MB/s
     data_sent......................: 355 MB  5.8 MB/s
     http_req_blocked...............: avg=72.45µs  min=822ns    med=2.11µs  max=175.24ms p(90)=3.68µs   p(95)=4.75µs   p(99.9)=29.05ms 
     http_req_connecting............: avg=67.46µs  min=0s       med=0s      max=149.3ms  p(90)=0s       p(95)=0s       p(99.9)=27.95ms 
     http_req_duration..............: avg=46ms     min=743.18µs med=39.03ms max=285.96ms p(90)=95.91ms  p(95)=118.32ms p(99.9)=173.3ms 
       { expected_response:true }...: avg=46ms     min=743.18µs med=39.03ms max=285.96ms p(90)=95.91ms  p(95)=118.32ms p(99.9)=173.3ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 295737
     http_req_receiving.............: avg=349.98µs min=21.96µs  med=52.84µs max=149.81ms p(90)=196.3µs  p(95)=343.66µs p(99.9)=46.76ms 
     http_req_sending...............: avg=158.68µs min=4.09µs   med=8.91µs  max=166.91ms p(90)=16.29µs  p(95)=110.91µs p(99.9)=29.07ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.49ms  min=698.31µs med=38.66ms max=285.33ms p(90)=94.67ms  p(95)=117.08ms p(99.9)=167.95ms
     http_reqs......................: 295737  4853.553539/s
     iteration_duration.............: avg=48.32ms  min=1.17ms   med=40.1ms  max=327.61ms p(90)=102.28ms p(95)=126.79ms p(99.9)=202.58ms
     iterations.....................: 294737  4837.141817/s
     success_rate...................: 100.00% ✓ 294737      ✗ 0     
     vus............................: 54      min=0         max=499 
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

     checks.........................: 100.00% ✓ 877524      ✗ 0     
     data_received..................: 26 GB   422 MB/s
     data_sent......................: 353 MB  5.8 MB/s
     http_req_blocked...............: avg=63.75µs  min=801ns    med=2.02µs  max=131.82ms p(90)=3.62µs   p(95)=4.73µs   p(99.9)=23.3ms  
     http_req_connecting............: avg=60.36µs  min=0s       med=0s      max=131.72ms p(90)=0s       p(95)=0s       p(99.9)=22.58ms 
     http_req_duration..............: avg=46.87ms  min=743.59µs med=39.57ms max=303.93ms p(90)=98.92ms  p(95)=122.8ms  p(99.9)=175.92ms
       { expected_response:true }...: avg=46.87ms  min=743.59µs med=39.57ms max=303.93ms p(90)=98.92ms  p(95)=122.8ms  p(99.9)=175.92ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 293508
     http_req_receiving.............: avg=327.22µs min=24.4µs   med=51.93µs max=181.8ms  p(90)=203.61µs p(95)=353.52µs p(99.9)=43.77ms 
     http_req_sending...............: avg=147.97µs min=3.98µs   med=8.51µs  max=195.74ms p(90)=16.28µs  p(95)=114.29µs p(99.9)=26.02ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.39ms  min=706.41µs med=39.27ms max=256.1ms  p(90)=97.68ms  p(95)=121.55ms p(99.9)=172.03ms
     http_reqs......................: 293508  4817.081059/s
     iteration_duration.............: avg=48.7ms   min=1.18ms   med=40.38ms max=339.67ms p(90)=103.62ms p(95)=128.35ms p(99.9)=198.66ms
     iterations.....................: 292508  4800.668964/s
     success_rate...................: 100.00% ✓ 292508      ✗ 0     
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

     checks.........................: 100.00% ✓ 874371      ✗ 0     
     data_received..................: 26 GB   420 MB/s
     data_sent......................: 351 MB  5.8 MB/s
     http_req_blocked...............: avg=72.28µs  min=872ns    med=2.57µs  max=145.11ms p(90)=3.99µs   p(95)=5.08µs   p(99.9)=26.95ms 
     http_req_connecting............: avg=67.72µs  min=0s       med=0s      max=145.06ms p(90)=0s       p(95)=0s       p(99.9)=26.04ms 
     http_req_duration..............: avg=46.43ms  min=720.53µs med=39.46ms max=294.3ms  p(90)=97.13ms  p(95)=119.42ms p(99.9)=178.17ms
       { expected_response:true }...: avg=46.43ms  min=720.53µs med=39.46ms max=294.3ms  p(90)=97.13ms  p(95)=119.42ms p(99.9)=178.17ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 292457
     http_req_receiving.............: avg=363.31µs min=23.02µs  med=53.96µs max=152.89ms p(90)=212.69µs p(95)=357.22µs p(99.9)=50.14ms 
     http_req_sending...............: avg=173.99µs min=3.88µs   med=9.19µs  max=174.12ms p(90)=16.74µs  p(95)=116.04µs p(99.9)=31.62ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.89ms  min=682.63µs med=39.06ms max=289.96ms p(90)=95.76ms  p(95)=118.06ms p(99.9)=171.9ms 
     http_reqs......................: 292457  4801.661104/s
     iteration_duration.............: avg=48.86ms  min=1.17ms   med=40.5ms  max=323.5ms  p(90)=103.85ms p(95)=128.56ms p(99.9)=207.76ms
     iterations.....................: 291457  4785.242754/s
     success_rate...................: 100.00% ✓ 291457      ✗ 0     
     vus............................: 53      min=0         max=499 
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

     checks.........................: 100.00% ✓ 870867      ✗ 0     
     data_received..................: 26 GB   418 MB/s
     data_sent......................: 350 MB  5.7 MB/s
     http_req_blocked...............: avg=63.9µs   min=841ns    med=2.05µs  max=123.62ms p(90)=3.61µs   p(95)=4.7µs    p(99.9)=21.47ms 
     http_req_connecting............: avg=60.67µs  min=0s       med=0s      max=123.43ms p(90)=0s       p(95)=0s       p(99.9)=21.07ms 
     http_req_duration..............: avg=47.25ms  min=791.48µs med=39.57ms max=300.46ms p(90)=100.46ms p(95)=124.77ms p(99.9)=183.24ms
       { expected_response:true }...: avg=47.25ms  min=791.48µs med=39.57ms max=300.46ms p(90)=100.46ms p(95)=124.77ms p(99.9)=183.24ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 291289
     http_req_receiving.............: avg=356.7µs  min=25.18µs  med=51.43µs max=138.17ms p(90)=205.56µs p(95)=361.5µs  p(99.9)=51.04ms 
     http_req_sending...............: avg=152.09µs min=4.12µs   med=8.58µs  max=130.33ms p(90)=16.38µs  p(95)=115.54µs p(99.9)=28.4ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.74ms  min=749.77µs med=39.23ms max=272.92ms p(90)=99.32ms  p(95)=123.44ms p(99.9)=173.62ms
     http_reqs......................: 291289  4777.928231/s
     iteration_duration.............: avg=49.06ms  min=1.15ms   med=40.52ms max=328.6ms  p(90)=104.67ms p(95)=131.11ms p(99.9)=204.49ms
     iterations.....................: 290289  4761.525523/s
     success_rate...................: 100.00% ✓ 290289      ✗ 0     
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

     checks.........................: 100.00% ✓ 867405      ✗ 0     
     data_received..................: 25 GB   417 MB/s
     data_sent......................: 349 MB  5.7 MB/s
     http_req_blocked...............: avg=75.83µs  min=882ns    med=2.56µs  max=152.4ms  p(90)=4.05µs   p(95)=5.23µs   p(99.9)=29.77ms 
     http_req_connecting............: avg=71.56µs  min=0s       med=0s      max=152.31ms p(90)=0s       p(95)=0s       p(99.9)=28.6ms  
     http_req_duration..............: avg=46.95ms  min=707.34µs med=40.08ms max=313.35ms p(90)=97.85ms  p(95)=120.41ms p(99.9)=178.29ms
       { expected_response:true }...: avg=46.95ms  min=707.34µs med=40.08ms max=313.35ms p(90)=97.85ms  p(95)=120.41ms p(99.9)=178.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 290135
     http_req_receiving.............: avg=394.32µs min=25.08µs  med=55.12µs max=197.71ms p(90)=209.94µs p(95)=361.88µs p(99.9)=55.22ms 
     http_req_sending...............: avg=168.39µs min=4.02µs   med=9.01µs  max=193.56ms p(90)=16.59µs  p(95)=115.41µs p(99.9)=31.47ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.39ms  min=671.69µs med=39.68ms max=312.76ms p(90)=96.43ms  p(95)=118.9ms  p(99.9)=172.44ms
     http_reqs......................: 290135  4764.834805/s
     iteration_duration.............: avg=49.26ms  min=938.65µs med=40.98ms max=370.68ms p(90)=103.97ms p(95)=128.99ms p(99.9)=209.53ms
     iterations.....................: 289135  4748.411986/s
     success_rate...................: 100.00% ✓ 289135      ✗ 0     
     vus............................: 52      min=0         max=499 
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

     checks.........................: 100.00% ✓ 864462      ✗ 0     
     data_received..................: 25 GB   415 MB/s
     data_sent......................: 347 MB  5.7 MB/s
     http_req_blocked...............: avg=53.75µs  min=781ns    med=1.97µs  max=119.8ms  p(90)=3.47µs   p(95)=4.51µs   p(99.9)=18.32ms 
     http_req_connecting............: avg=50.6µs   min=0s       med=0s      max=119.49ms p(90)=0s       p(95)=0s       p(99.9)=17.84ms 
     http_req_duration..............: avg=47.82ms  min=789.47µs med=39.77ms max=248.71ms p(90)=103.05ms p(95)=128.12ms p(99.9)=178.97ms
       { expected_response:true }...: avg=47.82ms  min=789.47µs med=39.77ms max=248.71ms p(90)=103.05ms p(95)=128.12ms p(99.9)=178.97ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 289154
     http_req_receiving.............: avg=289.76µs min=21.15µs  med=49.77µs max=95.96ms  p(90)=210.58µs p(95)=369.49µs p(99.9)=39.08ms 
     http_req_sending...............: avg=130.49µs min=4.02µs   med=8.32µs  max=200.74ms p(90)=16.1µs   p(95)=117.57µs p(99.9)=22.9ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.4ms   min=746.73µs med=39.48ms max=248.43ms p(90)=102.12ms p(95)=127.15ms p(99.9)=175.19ms
     http_reqs......................: 289154  4742.174097/s
     iteration_duration.............: avg=49.43ms  min=1.27ms   med=40.76ms max=358.85ms p(90)=106.05ms p(95)=131.97ms p(99.9)=204.1ms 
     iterations.....................: 288154  4725.773929/s
     success_rate...................: 100.00% ✓ 288154      ✗ 0     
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

     checks.........................: 100.00% ✓ 844125      ✗ 0     
     data_received..................: 25 GB   405 MB/s
     data_sent......................: 339 MB  5.6 MB/s
     http_req_blocked...............: avg=70.72µs  min=832ns    med=2.25µs  max=139ms    p(90)=4.01µs   p(95)=5.22µs   p(99.9)=26.37ms 
     http_req_connecting............: avg=65.97µs  min=0s       med=0s      max=129.41ms p(90)=0s       p(95)=0s       p(99.9)=25.63ms 
     http_req_duration..............: avg=48.71ms  min=754.39µs med=40.64ms max=298.41ms p(90)=103.47ms p(95)=127.99ms p(99.9)=189.97ms
       { expected_response:true }...: avg=48.71ms  min=754.39µs med=40.64ms max=298.41ms p(90)=103.47ms p(95)=127.99ms p(99.9)=189.97ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 282375
     http_req_receiving.............: avg=345.04µs min=22.52µs  med=53.68µs max=124.29ms p(90)=211.18µs p(95)=376.36µs p(99.9)=48.3ms  
     http_req_sending...............: avg=161.74µs min=3.99µs   med=9.1µs   max=129.9ms  p(90)=17.87µs  p(95)=120.06µs p(99.9)=29.94ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.2ms   min=715.61µs med=40.3ms  max=297.91ms p(90)=102.23ms p(95)=126.59ms p(99.9)=184.4ms 
     http_reqs......................: 282375  4632.103979/s
     iteration_duration.............: avg=50.62ms  min=1.21ms   med=41.53ms max=326.51ms p(90)=108.1ms  p(95)=135.58ms p(99.9)=209.74ms
     iterations.....................: 281375  4615.699892/s
     success_rate...................: 100.00% ✓ 281375      ✗ 0     
     vus............................: 55      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.21-nightly.f689b548)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 759540      ✗ 0     
     data_received..................: 22 GB   364 MB/s
     data_sent......................: 305 MB  5.0 MB/s
     http_req_blocked...............: avg=46.97µs  min=811ns    med=2.22µs  max=107.3ms  p(90)=4.11µs   p(95)=5.46µs   p(99.9)=11.45ms 
     http_req_connecting............: avg=43.74µs  min=0s       med=0s      max=107.22ms p(90)=0s       p(95)=0s       p(99.9)=11.09ms 
     http_req_duration..............: avg=54.83ms  min=869.7µs  med=46.7ms  max=313.92ms p(90)=116.53ms p(95)=146.54ms p(99.9)=215.01ms
       { expected_response:true }...: avg=54.83ms  min=869.7µs  med=46.7ms  max=313.92ms p(90)=116.53ms p(95)=146.54ms p(99.9)=215.01ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 254180
     http_req_receiving.............: avg=350.03µs min=21.94µs  med=53.38µs max=191.59ms p(90)=216.46µs p(95)=386.42µs p(99.9)=59.76ms 
     http_req_sending...............: avg=126.37µs min=4.16µs   med=9.19µs  max=156.43ms p(90)=18.69µs  p(95)=126.81µs p(99.9)=23.34ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=54.35ms  min=823.45µs med=46.4ms  max=310.38ms p(90)=115.66ms p(95)=145.56ms p(99.9)=205.04ms
     http_reqs......................: 254180  4161.756942/s
     iteration_duration.............: avg=56.27ms  min=1.67ms   med=47.64ms max=321.9ms  p(90)=119.73ms p(95)=150.18ms p(99.9)=236.51ms
     iterations.....................: 253180  4145.383675/s
     success_rate...................: 100.00% ✓ 253180      ✗ 0     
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

     checks.........................: 100.00% ✓ 731904      ✗ 0     
     data_received..................: 21 GB   351 MB/s
     data_sent......................: 294 MB  4.8 MB/s
     http_req_blocked...............: avg=42.85µs  min=842ns    med=2.19µs  max=96.21ms  p(90)=3.84µs   p(95)=5.06µs   p(99.9)=6.15ms  
     http_req_connecting............: avg=39.52µs  min=0s       med=0s      max=96.13ms  p(90)=0s       p(95)=0s       p(99.9)=5.1ms   
     http_req_duration..............: avg=57.3ms   min=877.14µs med=48.86ms max=279.2ms  p(90)=118.91ms p(95)=147.59ms p(99.9)=212.85ms
       { expected_response:true }...: avg=57.3ms   min=877.14µs med=48.86ms max=279.2ms  p(90)=118.91ms p(95)=147.59ms p(99.9)=212.85ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 244968
     http_req_receiving.............: avg=289.67µs min=24.77µs  med=53.27µs max=95.75ms  p(90)=216.53µs p(95)=381.79µs p(99.9)=45.57ms 
     http_req_sending...............: avg=114.53µs min=4.05µs   med=9.05µs  max=178.76ms p(90)=17.31µs  p(95)=124.24µs p(99.9)=20.99ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=56.89ms  min=827.33µs med=48.6ms  max=279.14ms p(90)=118.12ms p(95)=146.5ms  p(99.9)=207.43ms
     http_reqs......................: 244968  4010.449299/s
     iteration_duration.............: avg=58.4ms   min=1.6ms    med=49.72ms max=369.39ms p(90)=121.19ms p(95)=149.93ms p(99.9)=226.72ms
     iterations.....................: 243968  3994.07798/s
     success_rate...................: 100.00% ✓ 243968      ✗ 0     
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

     checks.........................: 100.00% ✓ 267486      ✗ 0    
     data_received..................: 7.9 GB  127 MB/s
     data_sent......................: 108 MB  1.7 MB/s
     http_req_blocked...............: avg=6.54µs   min=1.15µs  med=3.05µs   max=21.63ms  p(90)=5µs      p(95)=6.11µs   p(99.9)=512.86µs
     http_req_connecting............: avg=2.75µs   min=0s      med=0s       max=21.39ms  p(90)=0s       p(95)=0s       p(99.9)=484.73µs
     http_req_duration..............: avg=158.15ms min=1.92ms  med=132.79ms max=873.46ms p(90)=329.75ms p(95)=380.43ms p(99.9)=568.69ms
       { expected_response:true }...: avg=158.15ms min=1.92ms  med=132.79ms max=873.46ms p(90)=329.75ms p(95)=380.43ms p(99.9)=568.69ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 90162
     http_req_receiving.............: avg=82.09µs  min=28.27µs med=63.28µs  max=156.03ms p(90)=100.85µs p(95)=117.2µs  p(99.9)=1.92ms  
     http_req_sending...............: avg=33.06µs  min=4.96µs  med=12.63µs  max=82.81ms  p(90)=19.58µs  p(95)=23.58µs  p(99.9)=3.79ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=158.04ms min=1.87ms  med=132.69ms max=873.38ms p(90)=329.57ms p(95)=380.33ms p(99.9)=568.63ms
     http_reqs......................: 90162   1446.818739/s
     iteration_duration.............: avg=160.18ms min=5.73ms  med=135.12ms max=873.73ms p(90)=331.07ms p(95)=381.4ms  p(99.9)=570.18ms
     iterations.....................: 89162   1430.771859/s
     success_rate...................: 100.00% ✓ 89162       ✗ 0    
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

     checks.........................: 100.00% ✓ 248007      ✗ 0    
     data_received..................: 7.3 GB  117 MB/s
     data_sent......................: 101 MB  1.6 MB/s
     http_req_blocked...............: avg=5.17µs   min=952ns   med=2.33µs   max=14.71ms  p(90)=3.99µs   p(95)=4.87µs   p(99.9)=260.49µs
     http_req_connecting............: avg=2.16µs   min=0s      med=0s       max=14.65ms  p(90)=0s       p(95)=0s       p(99.9)=166.27µs
     http_req_duration..............: avg=170.47ms min=2ms     med=168.21ms max=458.14ms p(90)=322.02ms p(95)=345.07ms p(99.9)=410.69ms
       { expected_response:true }...: avg=170.47ms min=2ms     med=168.21ms max=458.14ms p(90)=322.02ms p(95)=345.07ms p(99.9)=410.69ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 83669
     http_req_receiving.............: avg=70.81µs  min=25.67µs med=57.88µs  max=18.51ms  p(90)=94.76µs  p(95)=109.37µs p(99.9)=1.05ms  
     http_req_sending...............: avg=30.04µs  min=4.84µs  med=10.46µs  max=158.89ms p(90)=16.96µs  p(95)=20.48µs  p(99.9)=3.03ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=170.37ms min=1.94ms  med=168.12ms max=458.09ms p(90)=321.92ms p(95)=344.94ms p(99.9)=410.6ms 
     http_reqs......................: 83669   1339.771413/s
     iteration_duration.............: avg=172.76ms min=5.18ms  med=170.82ms max=458.33ms p(90)=322.68ms p(95)=345.58ms p(99.9)=411.63ms
     iterations.....................: 82669   1323.758656/s
     success_rate...................: 100.00% ✓ 82669       ✗ 0    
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

     checks.........................: 100.00% ✓ 102654     ✗ 0    
     data_received..................: 3.1 GB  48 MB/s
     data_sent......................: 42 MB   659 kB/s
     http_req_blocked...............: avg=10.11µs  min=1.22µs  med=3.04µs   max=22.29ms p(90)=4.63µs   p(95)=5.65µs   p(99.9)=1.24ms
     http_req_connecting............: avg=5.92µs   min=0s      med=0s       max=22.24ms p(90)=0s       p(95)=0s       p(99.9)=1.2ms 
     http_req_duration..............: avg=407.39ms min=3.38ms  med=378.08ms max=1.6s    p(90)=807.99ms p(95)=877.9ms  p(99.9)=1.28s 
       { expected_response:true }...: avg=407.39ms min=3.38ms  med=378.08ms max=1.6s    p(90)=807.99ms p(95)=877.9ms  p(99.9)=1.28s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 35218
     http_req_receiving.............: avg=83.35µs  min=29.39µs med=69.21µs  max=91.17ms p(90)=105.88µs p(95)=119.28µs p(99.9)=1.23ms
     http_req_sending...............: avg=27.8µs   min=5.33µs  med=13.98µs  max=70.33ms p(90)=20.15µs  p(95)=22.74µs  p(99.9)=2.11ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=407.28ms min=3.3ms   med=377.95ms max=1.6s    p(90)=807.9ms  p(95)=877.83ms p(99.9)=1.28s 
     http_reqs......................: 35218   548.956175/s
     iteration_duration.............: avg=419.52ms min=25.66ms med=393.68ms max=1.6s    p(90)=811.93ms p(95)=881.02ms p(99.9)=1.3s  
     iterations.....................: 34218   533.3688/s
     success_rate...................: 100.00% ✓ 34218      ✗ 0    
     vus............................: 61      min=0        max=497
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

     checks.........................: 100.00% ✓ 50667      ✗ 0    
     data_received..................: 1.6 GB  24 MB/s
     data_sent......................: 22 MB   322 kB/s
     http_req_blocked...............: avg=12.71µs  min=1.15µs  med=3.06µs   max=10.21ms p(90)=4.7µs    p(95)=5.93µs  p(99.9)=2.06ms
     http_req_connecting............: avg=8.29µs   min=0s      med=0s       max=10.14ms p(90)=0s       p(95)=0s      p(99.9)=2.01ms
     http_req_duration..............: avg=811.99ms min=5.15ms  med=731.92ms max=3.99s   p(90)=1.61s    p(95)=1.9s    p(99.9)=3.1s  
       { expected_response:true }...: avg=811.99ms min=5.15ms  med=731.92ms max=3.99s   p(90)=1.61s    p(95)=1.9s    p(99.9)=3.1s  
     http_req_failed................: 0.00%   ✓ 0          ✗ 17889
     http_req_receiving.............: avg=94.3µs   min=32.55µs med=83.46µs  max=32.26ms p(90)=118.94µs p(95)=133.6µs p(99.9)=1.05ms
     http_req_sending...............: avg=30.84µs  min=5.14µs  med=15.15µs  max=39.02ms p(90)=19.96µs  p(95)=22.98µs p(99.9)=4ms   
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s      p(99.9)=0s    
     http_req_waiting...............: avg=811.86ms min=5.06ms  med=731.79ms max=3.99s   p(90)=1.61s    p(95)=1.9s    p(99.9)=3.1s  
     http_reqs......................: 17889   267.958057/s
     iteration_duration.............: avg=860.1ms  min=30.8ms  med=796.34ms max=4s      p(90)=1.63s    p(95)=1.93s   p(99.9)=3.12s 
     iterations.....................: 16889   252.979129/s
     success_rate...................: 100.00% ✓ 16889      ✗ 0    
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

     checks.........................: 100.00% ✓ 45678      ✗ 0    
     data_received..................: 1.4 GB  21 MB/s
     data_sent......................: 20 MB   284 kB/s
     http_req_blocked...............: avg=11.27µs  min=1.24µs  med=3.5µs    max=3.91ms  p(90)=5.23µs   p(95)=6.83µs   p(99.9)=941.9µs 
     http_req_connecting............: avg=5.85µs   min=0s      med=0s       max=3.83ms  p(90)=0s       p(95)=0s       p(99.9)=875.07µs
     http_req_duration..............: avg=895.72ms min=7.6ms   med=828.93ms max=3s      p(90)=1.81s    p(95)=1.92s    p(99.9)=2.71s   
       { expected_response:true }...: avg=895.72ms min=7.6ms   med=828.93ms max=3s      p(90)=1.81s    p(95)=1.92s    p(99.9)=2.71s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 16226
     http_req_receiving.............: avg=98.13µs  min=36.93µs med=87.16µs  max=26.5ms  p(90)=124.71µs p(95)=140.25µs p(99.9)=965.07µs
     http_req_sending...............: avg=39.29µs  min=5.72µs  med=16.32µs  max=94.95ms p(90)=21.83µs  p(95)=25.56µs  p(99.9)=4.16ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=895.58ms min=7.51ms  med=828.68ms max=3s      p(90)=1.81s    p(95)=1.92s    p(99.9)=2.71s   
     http_reqs......................: 16226   236.819378/s
     iteration_duration.............: avg=954.53ms min=34.87ms med=897.57ms max=3.01s   p(90)=1.83s    p(95)=1.93s    p(99.9)=2.73s   
     iterations.....................: 15226   222.224322/s
     success_rate...................: 100.00% ✓ 15226      ✗ 0    
     vus............................: 80      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

