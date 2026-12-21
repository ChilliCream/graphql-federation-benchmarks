## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-aot-11 | 16.8.3 | 5,132 | 5,176 | 5,106 | 0.5% | 103 MB | 20.5 KB |  |
| fusion-fed-net-11 | 16.8.3 | 5,097 | 5,139 | 5,001 | 1.2% | 358 MB | 72.0 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 5,062 | 5,067 | 4,926 | 1.2% | 101 MB | 20.5 KB |  |
| fusion-net-11 | 16.8.3 | 5,050 | 5,055 | 5,035 | 0.2% | 366 MB | 74.2 KB |  |
| nitro-router | 16.8.3 | 5,031 | 5,050 | 4,821 | 1.9% | 140 MB | 28.6 KB |  |
| nitro-router-fed | 16.8.3 | 4,965 | 4,982 | 4,960 | 0.2% | 124 MB | 25.7 KB |  |
| hive-router | v0.3.27 | 4,760 | 4,774 | 4,742 | 0.3% | 123 MB | 26.4 KB |  |
| hive-router-nightly | v0.6.2-nightly.71ceeead | 4,743 | 4,770 | 4,653 | 1.2% | 120 MB | 26.0 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,727 | 4,848 | 4,713 | 1.2% | 2,286 MB | 495.2 KB |  |
| caliban | 3.2.1 | 1,654 | 1,655 | 1,651 | 0.1% | 10,795 MB | 6,683.4 KB |  |
| cosmo | 0.382.0 | 1,331 | 1,333 | 1,329 | 0.1% | 692 MB | 532.2 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 995 | 997 | 992 | 0.2% | 2,408 MB | 2,478.4 KB |  |
| hive-gateway | 3.1.0 | 333 | 335 | 329 | 0.7% | 3,208 MB | 9,865.5 KB |  |
| apollo-gateway | 2.14.5 | 243 | 243 | 242 | 0.2% | 2,368 MB | 9,976.9 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (558 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.79fe2dd6 | — | — | — | — | — | — | non-compatible response (5129 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (311356 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 932343      ✗ 0     
     data_received..................: 27 GB   449 MB/s
     data_sent......................: 375 MB  6.2 MB/s
     http_req_blocked...............: avg=70µs     min=782ns    med=2.03µs  max=144.5ms  p(90)=3.43µs   p(95)=4.41µs   p(99.9)=27.37ms 
     http_req_connecting............: avg=66.71µs  min=0s       med=0s      max=144.44ms p(90)=0s       p(95)=0s       p(99.9)=27.18ms 
     http_req_duration..............: avg=43.1ms   min=575.98µs med=36.55ms max=278.34ms p(90)=89.83ms  p(95)=109.69ms p(99.9)=165.24ms
       { expected_response:true }...: avg=43.1ms   min=575.98µs med=36.55ms max=278.34ms p(90)=89.83ms  p(95)=109.69ms p(99.9)=165.24ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 311781
     http_req_receiving.............: avg=347.16µs min=25.66µs  med=50.34µs max=170.22ms p(90)=184.63µs p(95)=322.32µs p(99.9)=45.63ms 
     http_req_sending...............: avg=162.11µs min=3.88µs   med=8.41µs  max=99.87ms  p(90)=15.01µs  p(95)=103.75µs p(99.9)=29.11ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.59ms  min=539.89µs med=36.19ms max=259.63ms p(90)=88.69ms  p(95)=108.3ms  p(99.9)=161.55ms
     http_reqs......................: 311781  5132.712061/s
     iteration_duration.............: avg=45.83ms  min=861.64µs med=37.87ms max=391.02ms p(90)=96.84ms  p(95)=119.3ms  p(99.9)=197.39ms
     iterations.....................: 310781  5116.249505/s
     success_rate...................: 100.00% ✓ 310781      ✗ 0     
     vus............................: 91      min=50        max=498 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 926016      ✗ 0     
     data_received..................: 27 GB   446 MB/s
     data_sent......................: 372 MB  6.1 MB/s
     http_req_blocked...............: avg=74.75µs  min=782ns    med=2.32µs  max=150.6ms  p(90)=3.75µs   p(95)=4.75µs   p(99.9)=29.52ms 
     http_req_connecting............: avg=71.62µs  min=0s       med=0s      max=150.46ms p(90)=0s       p(95)=0s       p(99.9)=29.27ms 
     http_req_duration..............: avg=43.17ms  min=575.67µs med=37.17ms max=327.76ms p(90)=88.71ms  p(95)=110.99ms p(99.9)=167.78ms
       { expected_response:true }...: avg=43.17ms  min=575.67µs med=37.17ms max=327.76ms p(90)=88.71ms  p(95)=110.99ms p(99.9)=167.78ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 309672
     http_req_receiving.............: avg=390.36µs min=23.47µs  med=52.63µs max=157.25ms p(90)=194.24µs p(95)=333.89µs p(99.9)=50.8ms  
     http_req_sending...............: avg=178.94µs min=3.88µs   med=8.7µs   max=223.56ms p(90)=15.76µs  p(95)=107.54µs p(99.9)=32.4ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.6ms   min=534.51µs med=36.76ms max=327.14ms p(90)=87.3ms   p(95)=109.6ms  p(99.9)=161.21ms
     http_reqs......................: 309672  5097.219852/s
     iteration_duration.............: avg=46.13ms  min=894.69µs med=38.31ms max=338.26ms p(90)=97.68ms  p(95)=121.72ms p(99.9)=215.98ms
     iterations.....................: 308672  5080.759792/s
     success_rate...................: 100.00% ✓ 308672      ✗ 0     
     vus............................: 91      min=50        max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 920094      ✗ 0     
     data_received..................: 27 GB   443 MB/s
     data_sent......................: 370 MB  6.1 MB/s
     http_req_blocked...............: avg=74.05µs  min=811ns    med=2.07µs  max=159.57ms p(90)=3.55µs   p(95)=4.58µs   p(99.9)=29.23ms 
     http_req_connecting............: avg=70.59µs  min=0s       med=0s      max=159.5ms  p(90)=0s       p(95)=0s       p(99.9)=28.79ms 
     http_req_duration..............: avg=43.25ms  min=611.84µs med=37.16ms max=320.2ms  p(90)=88.31ms  p(95)=109.01ms p(99.9)=167.06ms
       { expected_response:true }...: avg=43.25ms  min=611.84µs med=37.16ms max=320.2ms  p(90)=88.31ms  p(95)=109.01ms p(99.9)=167.06ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 307698
     http_req_receiving.............: avg=371.93µs min=23.58µs  med=52.63µs max=168.52ms p(90)=191.81µs p(95)=325.25µs p(99.9)=45.94ms 
     http_req_sending...............: avg=169µs    min=4µs      med=8.62µs  max=171.35ms p(90)=15.34µs  p(95)=104.35µs p(99.9)=31.2ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.7ms   min=566.66µs med=36.76ms max=319.72ms p(90)=87.04ms  p(95)=107.48ms p(99.9)=160.68ms
     http_reqs......................: 307698  5062.950126/s
     iteration_duration.............: avg=46.43ms  min=931.06µs med=38.61ms max=417ms    p(90)=97.21ms  p(95)=120.99ms p(99.9)=208.56ms
     iterations.....................: 306698  5046.495842/s
     success_rate...................: 100.00% ✓ 306698      ✗ 0     
     vus............................: 91      min=50        max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 917007      ✗ 0     
     data_received..................: 27 GB   442 MB/s
     data_sent......................: 368 MB  6.1 MB/s
     http_req_blocked...............: avg=78.62µs  min=952ns    med=2.52µs  max=185.52ms p(90)=3.82µs   p(95)=4.85µs   p(99.9)=31.9ms  
     http_req_connecting............: avg=74.25µs  min=0s       med=0s      max=147.71ms p(90)=0s       p(95)=0s       p(99.9)=30.9ms  
     http_req_duration..............: avg=43.7ms   min=551.37µs med=37.28ms max=302.81ms p(90)=89.73ms  p(95)=110.9ms  p(99.9)=170.12ms
       { expected_response:true }...: avg=43.7ms   min=551.37µs med=37.28ms max=302.81ms p(90)=89.73ms  p(95)=110.9ms  p(99.9)=170.12ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 306669
     http_req_receiving.............: avg=406.23µs min=24.85µs  med=52.79µs max=166.05ms p(90)=202.93µs p(95)=339.58µs p(99.9)=51.44ms 
     http_req_sending...............: avg=176.01µs min=3.93µs   med=8.89µs  max=251.01ms p(90)=15.84µs  p(95)=109.86µs p(99.9)=30.8ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.12ms  min=517.12µs med=36.86ms max=302.51ms p(90)=88.59ms  p(95)=109.39ms p(99.9)=163.7ms 
     http_reqs......................: 306669  5050.034214/s
     iteration_duration.............: avg=46.59ms  min=876.86µs med=38.52ms max=324.87ms p(90)=98.33ms  p(95)=122.15ms p(99.9)=200.58ms
     iterations.....................: 305669  5033.566836/s
     success_rate...................: 100.00% ✓ 305669      ✗ 0     
     vus............................: 90      min=50        max=499 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 914214      ✗ 0     
     data_received..................: 27 GB   440 MB/s
     data_sent......................: 367 MB  6.0 MB/s
     http_req_blocked...............: avg=71.96µs  min=791ns    med=2.07µs  max=151.28ms p(90)=3.57µs   p(95)=4.59µs   p(99.9)=28.11ms 
     http_req_connecting............: avg=68.48µs  min=0s       med=0s      max=151.21ms p(90)=0s       p(95)=0s       p(99.9)=27.06ms 
     http_req_duration..............: avg=44.24ms  min=593.06µs med=37.76ms max=325.09ms p(90)=91.33ms  p(95)=113.18ms p(99.9)=167.3ms 
       { expected_response:true }...: avg=44.24ms  min=593.06µs med=37.76ms max=325.09ms p(90)=91.33ms  p(95)=113.18ms p(99.9)=167.3ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 305738
     http_req_receiving.............: avg=369.94µs min=24.25µs  med=52.65µs max=169.83ms p(90)=196.88µs p(95)=331.83µs p(99.9)=48.33ms 
     http_req_sending...............: avg=166.03µs min=3.96µs   med=8.55µs  max=132.32ms p(90)=15.31µs  p(95)=104.72µs p(99.9)=30.41ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.7ms   min=546.29µs med=37.36ms max=324.99ms p(90)=90.04ms  p(95)=111.79ms p(99.9)=163.04ms
     http_reqs......................: 305738  5031.170366/s
     iteration_duration.............: avg=46.73ms  min=921.95µs med=38.98ms max=341.75ms p(90)=98.35ms  p(95)=121.65ms p(99.9)=193.95ms
     iterations.....................: 304738  5014.714543/s
     success_rate...................: 100.00% ✓ 304738      ✗ 0     
     vus............................: 91      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 902559      ✗ 0     
     data_received..................: 26 GB   435 MB/s
     data_sent......................: 363 MB  6.0 MB/s
     http_req_blocked...............: avg=80.93µs  min=942ns    med=2.6µs   max=218.2ms  p(90)=3.99µs   p(95)=5.05µs   p(99.9)=32.23ms 
     http_req_connecting............: avg=76.82µs  min=0s       med=0s      max=153.72ms p(90)=0s       p(95)=0s       p(99.9)=31.8ms  
     http_req_duration..............: avg=44.36ms  min=604.57µs med=37.97ms max=332.06ms p(90)=90.89ms  p(95)=113.79ms p(99.9)=170.52ms
       { expected_response:true }...: avg=44.36ms  min=604.57µs med=37.97ms max=332.06ms p(90)=90.89ms  p(95)=113.79ms p(99.9)=170.52ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 301853
     http_req_receiving.............: avg=381.54µs min=24.53µs  med=54.26µs max=195.88ms p(90)=202.23µs p(95)=342.39µs p(99.9)=48.99ms 
     http_req_sending...............: avg=171.74µs min=3.99µs   med=9.21µs  max=96.9ms   p(90)=16.4µs   p(95)=111.75µs p(99.9)=31.28ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.81ms  min=555.58µs med=37.58ms max=322.96ms p(90)=89.59ms  p(95)=112.23ms p(99.9)=166.17ms
     http_reqs......................: 301853  4965.351337/s
     iteration_duration.............: avg=47.34ms  min=1ms      med=39.42ms max=477.45ms p(90)=99.16ms  p(95)=123.84ms p(99.9)=209.11ms
     iterations.....................: 300853  4948.901769/s
     success_rate...................: 100.00% ✓ 300853      ✗ 0     
     vus............................: 92      min=50        max=500 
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

     checks.........................: 100.00% ✓ 866526      ✗ 0     
     data_received..................: 25 GB   416 MB/s
     data_sent......................: 348 MB  5.7 MB/s
     http_req_blocked...............: avg=65.15µs  min=811ns    med=2.16µs  max=126.59ms p(90)=3.85µs   p(95)=5.09µs   p(99.9)=22.73ms 
     http_req_connecting............: avg=62µs     min=0s       med=0s      max=126.33ms p(90)=0s       p(95)=0s       p(99.9)=22.64ms 
     http_req_duration..............: avg=47.08ms  min=695.44µs med=39.68ms max=268.61ms p(90)=98.48ms  p(95)=123.39ms p(99.9)=177.68ms
       { expected_response:true }...: avg=47.08ms  min=695.44µs med=39.68ms max=268.61ms p(90)=98.48ms  p(95)=123.39ms p(99.9)=177.68ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 289842
     http_req_receiving.............: avg=332.53µs min=23.63µs  med=52.26µs max=169.76ms p(90)=197.06µs p(95)=360.08µs p(99.9)=47.71ms 
     http_req_sending...............: avg=152.29µs min=3.98µs   med=8.83µs  max=183.38ms p(90)=17.35µs  p(95)=116.81µs p(99.9)=27.15ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.6ms   min=646.73µs med=39.35ms max=245.59ms p(90)=97.32ms  p(95)=122.17ms p(99.9)=171.48ms
     http_reqs......................: 289842  4760.323525/s
     iteration_duration.............: avg=49.31ms  min=1.15ms   med=40.75ms max=363.15ms p(90)=104.2ms  p(95)=130.86ms p(99.9)=215.65ms
     iterations.....................: 288842  4743.899668/s
     success_rate...................: 100.00% ✓ 288842      ✗ 0     
     vus............................: 52      min=0         max=500 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.2-nightly.71ceeead)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 863448      ✗ 0     
     data_received..................: 25 GB   415 MB/s
     data_sent......................: 347 MB  5.7 MB/s
     http_req_blocked...............: avg=67.08µs  min=801ns    med=2.27µs  max=132.15ms p(90)=3.92µs   p(95)=5.09µs   p(99.9)=23.51ms 
     http_req_connecting............: avg=63.18µs  min=0s       med=0s      max=131.94ms p(90)=0s       p(95)=0s       p(99.9)=22.86ms 
     http_req_duration..............: avg=47.69ms  min=693.61µs med=40.71ms max=314.03ms p(90)=99.41ms  p(95)=123.53ms p(99.9)=174.97ms
       { expected_response:true }...: avg=47.69ms  min=693.61µs med=40.71ms max=314.03ms p(90)=99.41ms  p(95)=123.53ms p(99.9)=174.97ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 288816
     http_req_receiving.............: avg=332.7µs  min=23.54µs  med=53.83µs max=130.04ms p(90)=211.72µs p(95)=366.29µs p(99.9)=44.71ms 
     http_req_sending...............: avg=146.67µs min=4.16µs   med=8.73µs  max=201.19ms p(90)=16.99µs  p(95)=115.35µs p(99.9)=25.89ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.21ms  min=644.67µs med=40.38ms max=313.4ms  p(90)=98.35ms  p(95)=122.29ms p(99.9)=170.77ms
     http_reqs......................: 288816  4743.773867/s
     iteration_duration.............: avg=49.49ms  min=1.22ms   med=41.44ms max=375.67ms p(90)=103.88ms p(95)=129.53ms p(99.9)=205.85ms
     iterations.....................: 287816  4727.348967/s
     success_rate...................: 100.00% ✓ 287816      ✗ 0     
     vus............................: 52      min=0         max=499 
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

     checks.........................: 100.00% ✓ 859302      ✗ 0     
     data_received..................: 25 GB   413 MB/s
     data_sent......................: 345 MB  5.7 MB/s
     http_req_blocked...............: avg=79.79µs  min=942ns    med=2.72µs  max=156.35ms p(90)=4.28µs   p(95)=5.45µs   p(99.9)=31.51ms 
     http_req_connecting............: avg=76.25µs  min=0s       med=0s      max=156.27ms p(90)=0s       p(95)=0s       p(99.9)=31.4ms  
     http_req_duration..............: avg=47.06ms  min=622.53µs med=39.95ms max=297.07ms p(90)=97.7ms   p(95)=121.45ms p(99.9)=185.96ms
       { expected_response:true }...: avg=47.06ms  min=622.53µs med=39.95ms max=297.07ms p(90)=97.7ms   p(95)=121.45ms p(99.9)=185.96ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 287434
     http_req_receiving.............: avg=377.21µs min=22.41µs  med=55.82µs max=144.97ms p(90)=205.87µs p(95)=363.78µs p(99.9)=49.75ms 
     http_req_sending...............: avg=183.2µs  min=4.03µs   med=9.52µs  max=107.17ms p(90)=17.59µs  p(95)=118.68µs p(99.9)=33.2ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.5ms   min=586.02µs med=39.52ms max=296.63ms p(90)=96.32ms  p(95)=120.01ms p(99.9)=182.13ms
     http_reqs......................: 287434  4727.260767/s
     iteration_duration.............: avg=49.72ms  min=1.13ms   med=41.16ms max=399.75ms p(90)=104.93ms p(95)=130.1ms  p(99.9)=219.81ms
     iterations.....................: 286434  4710.814345/s
     success_rate...................: 100.00% ✓ 286434      ✗ 0     
     vus............................: 94      min=50        max=499 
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

     checks.........................: 100.00% ✓ 304278      ✗ 0     
     data_received..................: 9.0 GB  145 MB/s
     data_sent......................: 123 MB  2.0 MB/s
     http_req_blocked...............: avg=6.19µs   min=932ns   med=2.3µs    max=22.14ms  p(90)=3.97µs   p(95)=5µs      p(99.9)=370.58µs
     http_req_connecting............: avg=3.13µs   min=0s      med=0s       max=22.08ms  p(90)=0s       p(95)=0s       p(99.9)=291.42µs
     http_req_duration..............: avg=139.2ms  min=1.6ms   med=114.71ms max=924.85ms p(90)=288.54ms p(95)=350.32ms p(99.9)=674.47ms
       { expected_response:true }...: avg=139.2ms  min=1.6ms   med=114.71ms max=924.85ms p(90)=288.54ms p(95)=350.32ms p(99.9)=674.47ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 102426
     http_req_receiving.............: avg=76.54µs  min=27.07µs med=55.19µs  max=243.04ms p(90)=91.75µs  p(95)=109.57µs p(99.9)=2.29ms  
     http_req_sending...............: avg=37.61µs  min=4.72µs  med=10.45µs  max=240.06ms p(90)=16.55µs  p(95)=20.75µs  p(99.9)=4.21ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=139.09ms min=1.56ms  med=114.61ms max=924.78ms p(90)=288.43ms p(95)=350.19ms p(99.9)=674.38ms
     http_reqs......................: 102426  1654.159678/s
     iteration_duration.............: avg=140.81ms min=4.13ms  med=116.36ms max=925.06ms p(90)=289.74ms p(95)=351.59ms p(99.9)=675.78ms
     iterations.....................: 101426  1638.009876/s
     success_rate...................: 100.00% ✓ 101426      ✗ 0     
     vus............................: 52      min=0         max=499 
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

     checks.........................: 100.00% ✓ 245436      ✗ 0    
     data_received..................: 7.2 GB  117 MB/s
     data_sent......................: 99 MB   1.6 MB/s
     http_req_blocked...............: avg=4.95µs   min=972ns   med=2.1µs    max=18.81ms  p(90)=3.62µs   p(95)=4.5µs    p(99.9)=339.4µs 
     http_req_connecting............: avg=2.25µs   min=0s      med=0s       max=18.75ms  p(90)=0s       p(95)=0s       p(99.9)=318.73µs
     http_req_duration..............: avg=172.25ms min=1.81ms  med=171.6ms  max=458.37ms p(90)=324.39ms p(95)=347.18ms p(99.9)=416.11ms
       { expected_response:true }...: avg=172.25ms min=1.81ms  med=171.6ms  max=458.37ms p(90)=324.39ms p(95)=347.18ms p(99.9)=416.11ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 82812
     http_req_receiving.............: avg=79.1µs   min=26.98µs med=59.69µs  max=168.98ms p(90)=94.68µs  p(95)=109.51µs p(99.9)=1.11ms  
     http_req_sending...............: avg=27.33µs  min=4.36µs  med=9.64µs   max=122.64ms p(90)=15.17µs  p(95)=18.38µs  p(99.9)=2.92ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=172.14ms min=1.75ms  med=171.48ms max=458.3ms  p(90)=324.29ms p(95)=347.09ms p(99.9)=415.57ms
     http_reqs......................: 82812   1331.398233/s
     iteration_duration.............: avg=174.58ms min=4.44ms  med=174.28ms max=458.54ms p(90)=325.14ms p(95)=347.74ms p(99.9)=417.15ms
     iterations.....................: 81812   1315.320874/s
     success_rate...................: 100.00% ✓ 81812       ✗ 0    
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

     checks.........................: 100.00% ✓ 184362     ✗ 0    
     data_received..................: 5.5 GB  87 MB/s
     data_sent......................: 75 MB   1.2 MB/s
     http_req_blocked...............: avg=6.73µs   min=1.06µs  med=2.79µs   max=15.78ms  p(90)=4.51µs   p(95)=5.46µs   p(99.9)=746.12µs
     http_req_connecting............: avg=3.19µs   min=0s      med=0s       max=15.61ms  p(90)=0s       p(95)=0s       p(99.9)=684.41µs
     http_req_duration..............: avg=228.69ms min=2.15ms  med=216.63ms max=955.17ms p(90)=432.59ms p(95)=477.73ms p(99.9)=676.25ms
       { expected_response:true }...: avg=228.69ms min=2.15ms  med=216.63ms max=955.17ms p(90)=432.59ms p(95)=477.73ms p(99.9)=676.25ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 62454
     http_req_receiving.............: avg=84.62µs  min=27.89µs med=61.15µs  max=224.7ms  p(90)=97.1µs   p(95)=111.58µs p(99.9)=1.91ms  
     http_req_sending...............: avg=30.27µs  min=4.76µs  med=11.81µs  max=149.11ms p(90)=18.9µs   p(95)=21.7µs   p(99.9)=2.95ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=228.57ms min=2.1ms   med=216.48ms max=955.06ms p(90)=432.52ms p(95)=477.67ms p(99.9)=676.15ms
     http_reqs......................: 62454   995.835124/s
     iteration_duration.............: avg=232.66ms min=16.87ms med=221.69ms max=955.42ms p(90)=433.99ms p(95)=479.11ms p(99.9)=680.19ms
     iterations.....................: 61454   979.890026/s
     success_rate...................: 100.00% ✓ 61454      ✗ 0    
     vus............................: 89      min=0        max=500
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

     checks.........................: 100.00% ✓ 63435      ✗ 0    
     data_received..................: 1.9 GB  29 MB/s
     data_sent......................: 27 MB   400 kB/s
     http_req_blocked...............: avg=12.08µs  min=1.12µs  med=3.21µs   max=37.85ms p(90)=4.99µs   p(95)=6.31µs   p(99.9)=1.38ms
     http_req_connecting............: avg=7.57µs   min=0s      med=0s       max=37.73ms p(90)=0s       p(95)=0s       p(99.9)=1.36ms
     http_req_duration..............: avg=652.08ms min=5.19ms  med=606.96ms max=3.28s   p(90)=1.29s    p(95)=1.41s    p(99.9)=2.47s 
       { expected_response:true }...: avg=652.08ms min=5.19ms  med=606.96ms max=3.28s   p(90)=1.29s    p(95)=1.41s    p(99.9)=2.47s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 22145
     http_req_receiving.............: avg=94.96µs  min=33.42µs med=85.82µs  max=23.06ms p(90)=124.16µs p(95)=141.44µs p(99.9)=1.34ms
     http_req_sending...............: avg=31.54µs  min=5.11µs  med=15.5µs   max=82.55ms p(90)=21.27µs  p(95)=24.11µs  p(99.9)=2.4ms 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=651.95ms min=5.13ms  med=606.83ms max=3.28s   p(90)=1.29s    p(95)=1.41s    p(99.9)=2.47s 
     http_reqs......................: 22145   333.092845/s
     iteration_duration.............: avg=683.05ms min=22.43ms med=641.71ms max=3.28s   p(90)=1.3s     p(95)=1.42s    p(99.9)=2.48s 
     iterations.....................: 21145   318.051398/s
     success_rate...................: 100.00% ✓ 21145      ✗ 0    
     vus............................: 77      min=0        max=500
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

     checks.........................: 100.00% ✓ 46938      ✗ 0    
     data_received..................: 1.5 GB  21 MB/s
     data_sent......................: 20 MB   292 kB/s
     http_req_blocked...............: avg=21.14µs  min=1.3µs   med=3.34µs   max=96.56ms p(90)=5µs      p(95)=6.51µs   p(99.9)=2.96ms
     http_req_connecting............: avg=10.17µs  min=0s      med=0s       max=7.67ms  p(90)=0s       p(95)=0s       p(99.9)=2.75ms
     http_req_duration..............: avg=871.65ms min=7.38ms  med=792.47ms max=2.75s   p(90)=1.75s    p(95)=1.91s    p(99.9)=2.51s 
       { expected_response:true }...: avg=871.65ms min=7.38ms  med=792.47ms max=2.75s   p(90)=1.75s    p(95)=1.91s    p(99.9)=2.51s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 16646
     http_req_receiving.............: avg=91.23µs  min=35.03µs med=84.41µs  max=7.77ms  p(90)=122.93µs p(95)=139.03µs p(99.9)=1.03ms
     http_req_sending...............: avg=29.93µs  min=5.63µs  med=16.17µs  max=7.1ms   p(90)=21.56µs  p(95)=24.9µs   p(99.9)=4.2ms 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=871.53ms min=7.31ms  med=792.36ms max=2.75s   p(90)=1.75s    p(95)=1.91s    p(99.9)=2.51s 
     http_reqs......................: 16646   243.501642/s
     iteration_duration.............: avg=927.34ms min=32.34ms med=857.17ms max=2.75s   p(90)=1.77s    p(95)=1.92s    p(99.9)=2.52s 
     iterations.....................: 15646   228.873404/s
     success_rate...................: 100.00% ✓ 15646      ✗ 0    
     vus............................: 73      min=0        max=497
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

