## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.3 | 6,161 | 6,206 | 6,011 | 1.2% | 329 MB | 54.7 KB |  |
| fusion-fed-net-11 | 16.8.3 | 6,046 | 6,075 | 5,975 | 0.7% | 333 MB | 56.3 KB |  |
| fusion-fed-aot-11 | 16.8.3 | 6,007 | 6,023 | 5,992 | 0.2% | 82 MB | 14.0 KB |  |
| nitro-router-fed | 16.8.3 | 6,000 | 6,025 | 5,959 | 0.5% | 110 MB | 18.8 KB |  |
| fusion-aot-11 | 16.8.3 | 5,964 | 6,013 | 5,940 | 0.5% | 84 MB | 14.4 KB |  |
| nitro-router | 16.8.3 | 5,909 | 5,959 | 5,891 | 0.5% | 111 MB | 19.3 KB |  |
| hive-router | v0.3.27 | 5,311 | 5,331 | 5,292 | 0.3% | 84 MB | 16.2 KB |  |
| hive-router-nightly | v0.6.2-nightly.974ca37a | 5,309 | 5,315 | 5,292 | 0.2% | 83 MB | 16.0 KB |  |
| grafbase | 0.53.5 | 1,897 | 1,899 | 1,894 | 0.1% | 96 MB | 52.0 KB |  |
| cosmo | 0.382.0 | 1,531 | 1,531 | 1,527 | 0.1% | 174 MB | 116.6 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,049 | 1,058 | 1,048 | 0.4% | 2,496 MB | 2,436.9 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.565184b0 | 588 | 589 | 588 | 0.1% | 173 MB | 301.9 KB |  |
| apollo-router | v2.19.2 | 561 | 561 | 561 | 0.0% | 175 MB | 319.2 KB |  |
| hive-gateway | 3.3.0 | 399 | 400 | 392 | 0.8% | 2,957 MB | 7,589.3 KB |  |
| apollo-gateway | 2.14.5 | 278 | 278 | 277 | 0.2% | 2,077 MB | 7,649.5 KB |  |
| caliban | — | — | — | — | — | — | — | benchmark run failed |
| feddi-gateway | — | — | — | — | — | — | — | benchmark run failed |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2219448     ✗ 0     
     data_received..................: 65 GB   539 MB/s
     data_sent......................: 889 MB  7.4 MB/s
     http_req_blocked...............: avg=2.35µs   min=751ns    med=1.8µs   max=11.46ms  p(90)=2.75µs  p(95)=3.29µs  p(99.9)=27.62µs
     http_req_connecting............: avg=133ns    min=0s       med=0s      max=3.85ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=7.9ms    min=596.52µs med=6.98ms  max=288.53ms p(90)=13.52ms p(95)=16.5ms  p(99.9)=29.13ms
       { expected_response:true }...: avg=7.9ms    min=596.52µs med=6.98ms  max=288.53ms p(90)=13.52ms p(95)=16.5ms  p(99.9)=29.13ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 739916
     http_req_receiving.............: avg=104.95µs min=23.55µs  med=45.92µs max=116.66ms p(90)=82.37µs p(95)=175µs   p(99.9)=8.26ms 
     http_req_sending...............: avg=44.72µs  min=4.16µs   med=7.77µs  max=126.94ms p(90)=12.34µs p(95)=87.4µs  p(99.9)=6.1ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=7.75ms   min=555µs    med=6.87ms  max=288.11ms p(90)=13.25ms p(95)=16.16ms p(99.9)=28.45ms
     http_reqs......................: 739916  6161.61518/s
     iteration_duration.............: avg=8.1ms    min=809.62µs med=7.16ms  max=317.76ms p(90)=13.73ms p(95)=16.73ms p(99.9)=29.48ms
     iterations.....................: 739816  6160.782435/s
     success_rate...................: 100.00% ✓ 739816      ✗ 0     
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

     checks.........................: 100.00% ✓ 2177949     ✗ 0     
     data_received..................: 64 GB   529 MB/s
     data_sent......................: 873 MB  7.3 MB/s
     http_req_blocked...............: avg=2.5µs    min=811ns    med=1.91µs  max=18.93ms  p(90)=2.88µs  p(95)=3.43µs   p(99.9)=26.49µs
     http_req_connecting............: avg=136ns    min=0s       med=0s      max=4.46ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.05ms   min=628.31µs med=7.13ms  max=277.61ms p(90)=13.73ms p(95)=16.7ms   p(99.9)=28.75ms
       { expected_response:true }...: avg=8.05ms   min=628.31µs med=7.13ms  max=277.61ms p(90)=13.73ms p(95)=16.7ms   p(99.9)=28.75ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 726083
     http_req_receiving.............: avg=109.71µs min=24.55µs  med=47.09µs max=171.87ms p(90)=85.08µs p(95)=180.36µs p(99.9)=8.94ms 
     http_req_sending...............: avg=46.5µs   min=4.16µs   med=8.02µs  max=111.76ms p(90)=12.76µs p(95)=89.54µs  p(99.9)=6.41ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.9ms    min=569.04µs med=7.02ms  max=277.05ms p(90)=13.45ms p(95)=16.34ms  p(99.9)=28.06ms
     http_reqs......................: 726083  6046.241304/s
     iteration_duration.............: avg=8.25ms   min=870.02µs med=7.32ms  max=286.08ms p(90)=13.94ms p(95)=16.92ms  p(99.9)=29.11ms
     iterations.....................: 725983  6045.408584/s
     success_rate...................: 100.00% ✓ 725983      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2164113     ✗ 0     
     data_received..................: 63 GB   526 MB/s
     data_sent......................: 867 MB  7.2 MB/s
     http_req_blocked...............: avg=2.38µs   min=811ns    med=1.86µs  max=8.99ms   p(90)=2.78µs  p(95)=3.3µs    p(99.9)=27.12µs
     http_req_connecting............: avg=140ns    min=0s       med=0s      max=3.82ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.11ms   min=638.03µs med=7.17ms  max=272.51ms p(90)=13.6ms  p(95)=16.81ms  p(99.9)=29.65ms
       { expected_response:true }...: avg=8.11ms   min=638.03µs med=7.17ms  max=272.51ms p(90)=13.6ms  p(95)=16.81ms  p(99.9)=29.65ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 721471
     http_req_receiving.............: avg=101.04µs min=24.12µs  med=46.76µs max=132.65ms p(90)=81.21µs p(95)=175.81µs p(99.9)=7.49ms 
     http_req_sending...............: avg=43.54µs  min=4.18µs   med=8.04µs  max=125.13ms p(90)=12.67µs p(95)=88.66µs  p(99.9)=5.66ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.96ms   min=594.3µs  med=7.06ms  max=272.23ms p(90)=13.34ms p(95)=16.5ms   p(99.9)=29.07ms
     http_reqs......................: 721471  6007.804076/s
     iteration_duration.............: avg=8.3ms    min=895.26µs med=7.36ms  max=282.07ms p(90)=13.81ms p(95)=17.03ms  p(99.9)=29.97ms
     iterations.....................: 721371  6006.97136/s
     success_rate...................: 100.00% ✓ 721371      ✗ 0     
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

     checks.........................: 100.00% ✓ 2161584     ✗ 0     
     data_received..................: 63 GB   525 MB/s
     data_sent......................: 866 MB  7.2 MB/s
     http_req_blocked...............: avg=2.57µs  min=782ns    med=1.93µs  max=7.15ms   p(90)=2.9µs   p(95)=3.46µs   p(99.9)=27.35µs
     http_req_connecting............: avg=144ns   min=0s       med=0s      max=3.49ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.11ms  min=657.98µs med=7.17ms  max=258.55ms p(90)=13.63ms p(95)=16.84ms  p(99.9)=29.47ms
       { expected_response:true }...: avg=8.11ms  min=657.98µs med=7.17ms  max=258.55ms p(90)=13.63ms p(95)=16.84ms  p(99.9)=29.47ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 720628
     http_req_receiving.............: avg=101.7µs min=22.98µs  med=46.46µs max=120.71ms p(90)=82.65µs p(95)=176.64µs p(99.9)=7.73ms 
     http_req_sending...............: avg=45.06µs min=4.42µs   med=8.16µs  max=141.16ms p(90)=12.96µs p(95)=91.44µs  p(99.9)=5.86ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.97ms  min=588.01µs med=7.06ms  max=257.83ms p(90)=13.36ms p(95)=16.5ms   p(99.9)=28.85ms
     http_reqs......................: 720628  6000.470578/s
     iteration_duration.............: avg=8.31ms  min=939.49µs med=7.36ms  max=283.9ms  p(90)=13.85ms p(95)=17.07ms  p(99.9)=29.84ms
     iterations.....................: 720528  5999.637905/s
     success_rate...................: 100.00% ✓ 720528      ✗ 0     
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

     checks.........................: 100.00% ✓ 2148366     ✗ 0     
     data_received..................: 63 GB   522 MB/s
     data_sent......................: 861 MB  7.2 MB/s
     http_req_blocked...............: avg=4.3µs    min=862ns    med=2.19µs  max=179.24ms p(90)=3.27µs  p(95)=3.89µs  p(99.9)=31.5µs 
     http_req_connecting............: avg=1.63µs   min=0s       med=0s      max=178.94ms p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=8.17ms   min=631.98µs med=7.19ms  max=240.85ms p(90)=13.88ms p(95)=17.14ms p(99.9)=30.33ms
       { expected_response:true }...: avg=8.17ms   min=631.98µs med=7.19ms  max=240.85ms p(90)=13.88ms p(95)=17.14ms p(99.9)=30.33ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 716222
     http_req_receiving.............: avg=106.44µs min=24.51µs  med=46.92µs max=112.26ms p(90)=85.65µs p(95)=188.2µs p(99.9)=8ms    
     http_req_sending...............: avg=46.04µs  min=4.2µs    med=8.17µs  max=133.64ms p(90)=13.12µs p(95)=92.95µs p(99.9)=6ms    
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=8.01ms   min=594.2µs  med=7.08ms  max=240.32ms p(90)=13.6ms  p(95)=16.79ms p(99.9)=29.7ms 
     http_reqs......................: 716222  5964.28759/s
     iteration_duration.............: avg=8.36ms   min=859.16µs med=7.38ms  max=305.22ms p(90)=14.09ms p(95)=17.37ms p(99.9)=30.66ms
     iterations.....................: 716122  5963.454847/s
     success_rate...................: 100.00% ✓ 716122      ✗ 0     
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

     checks.........................: 100.00% ✓ 2128536     ✗ 0     
     data_received..................: 62 GB   517 MB/s
     data_sent......................: 853 MB  7.1 MB/s
     http_req_blocked...............: avg=3.02µs   min=741ns    med=2.32µs max=9.95ms   p(90)=3.44µs  p(95)=4.06µs   p(99.9)=30.7µs 
     http_req_connecting............: avg=234ns    min=0s       med=0s     max=8.67ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.24ms   min=637.82µs med=7.26ms max=317.08ms p(90)=13.99ms p(95)=17.3ms   p(99.9)=30.5ms 
       { expected_response:true }...: avg=8.24ms   min=637.82µs med=7.26ms max=317.08ms p(90)=13.99ms p(95)=17.3ms   p(99.9)=30.5ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 709612
     http_req_receiving.............: avg=105.01µs min=25.59µs  med=46.6µs max=219.59ms p(90)=84.09µs p(95)=188.43µs p(99.9)=7.77ms 
     http_req_sending...............: avg=46.1µs   min=4.38µs   med=8.35µs max=262.39ms p(90)=13.42µs p(95)=95.8µs   p(99.9)=5.71ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.09ms   min=572.29µs med=7.15ms max=279.08ms p(90)=13.72ms p(95)=16.98ms  p(99.9)=29.91ms
     http_reqs......................: 709612  5909.297224/s
     iteration_duration.............: avg=8.44ms   min=877.88µs med=7.45ms max=329.71ms p(90)=14.21ms p(95)=17.53ms  p(99.9)=30.82ms
     iterations.....................: 709512  5908.464474/s
     success_rate...................: 100.00% ✓ 709512      ✗ 0     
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

     checks.........................: 100.00% ✓ 1913385     ✗ 0     
     data_received..................: 56 GB   465 MB/s
     data_sent......................: 767 MB  6.4 MB/s
     http_req_blocked...............: avg=2.43µs  min=781ns    med=1.88µs  max=7.84ms   p(90)=3µs     p(95)=3.59µs   p(99.9)=26.1µs 
     http_req_connecting............: avg=149ns   min=0s       med=0s      max=3.62ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.2ms   min=765.77µs med=8.43ms  max=278.27ms p(90)=13.81ms p(95)=17.14ms  p(99.9)=27.98ms
       { expected_response:true }...: avg=9.2ms   min=765.77µs med=8.43ms  max=278.27ms p(90)=13.81ms p(95)=17.14ms  p(99.9)=27.98ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 637895
     http_req_receiving.............: avg=91.52µs min=23.86µs  med=46.14µs max=182.44ms p(90)=88.52µs p(95)=190.55µs p(99.9)=6.19ms 
     http_req_sending...............: avg=40.22µs min=4.24µs   med=8.09µs  max=159.4ms  p(90)=13.99µs p(95)=101.06µs p(99.9)=4.44ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.07ms  min=696.83µs med=8.34ms  max=265.17ms p(90)=13.54ms p(95)=16.85ms  p(99.9)=27.55ms
     http_reqs......................: 637895  5311.039062/s
     iteration_duration.............: avg=9.39ms  min=1.09ms   med=8.6ms   max=288.46ms p(90)=14.02ms p(95)=17.36ms  p(99.9)=28.28ms
     iterations.....................: 637795  5310.206474/s
     success_rate...................: 100.00% ✓ 637795      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.6.2-nightly.974ca37a)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1912701     ✗ 0     
     data_received..................: 56 GB   464 MB/s
     data_sent......................: 766 MB  6.4 MB/s
     http_req_blocked...............: avg=2.99µs  min=942ns    med=2.41µs  max=7.83ms   p(90)=3.68µs  p(95)=4.36µs   p(99.9)=33.67µs
     http_req_connecting............: avg=145ns   min=0s       med=0s      max=3.6ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.19ms  min=738.68µs med=8.24ms  max=280.68ms p(90)=14.29ms p(95)=18ms     p(99.9)=29.86ms
       { expected_response:true }...: avg=9.19ms  min=738.68µs med=8.24ms  max=280.68ms p(90)=14.29ms p(95)=18ms     p(99.9)=29.86ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 637667
     http_req_receiving.............: avg=97.28µs min=23.8µs   med=48.01µs max=116.6ms  p(90)=92.65µs p(95)=199.71µs p(99.9)=6.44ms 
     http_req_sending...............: avg=45.4µs  min=4.44µs   med=8.65µs  max=37.9ms   p(90)=14.82µs p(95)=106.42µs p(99.9)=5.52ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.05ms  min=692.4µs  med=8.14ms  max=266.12ms p(90)=14ms    p(95)=17.69ms  p(99.9)=29.32ms
     http_reqs......................: 637667  5309.264929/s
     iteration_duration.............: avg=9.4ms   min=1.16ms   med=8.42ms  max=299.43ms p(90)=14.51ms p(95)=18.23ms  p(99.9)=30.18ms
     iterations.....................: 637567  5308.432322/s
     success_rate...................: 100.00% ✓ 637567      ✗ 0     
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

     checks.........................: 100.00% ✓ 684141      ✗ 0     
     data_received..................: 20 GB   166 MB/s
     data_sent......................: 274 MB  2.3 MB/s
     http_req_blocked...............: avg=4.49µs  min=902ns  med=2.39µs  max=105.14ms p(90)=4.19µs   p(95)=5.13µs   p(99.9)=32.24µs 
     http_req_connecting............: avg=1.19µs  min=0s     med=0s      max=11.49ms  p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=26.08ms min=1.65ms med=25.86ms max=258.35ms p(90)=30.82ms  p(95)=32.39ms  p(99.9)=40.52ms 
       { expected_response:true }...: avg=26.08ms min=1.65ms med=25.86ms max=258.35ms p(90)=30.82ms  p(95)=32.39ms  p(99.9)=40.52ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 228147
     http_req_receiving.............: avg=77.44µs min=29.2µs med=61.86µs max=111.05ms p(90)=106.36µs p(95)=130.56µs p(99.9)=916.22µs
     http_req_sending...............: avg=26.97µs min=4.91µs med=11.17µs max=70.2ms   p(90)=19.44µs  p(95)=25.74µs  p(99.9)=1ms     
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=25.97ms min=1.56ms med=25.76ms max=257.62ms p(90)=30.72ms  p(95)=32.27ms  p(99.9)=40.36ms 
     http_reqs......................: 228147  1897.615635/s
     iteration_duration.............: avg=26.3ms  min=7.06ms med=26.06ms max=289.76ms p(90)=31.03ms  p(95)=32.59ms  p(99.9)=40.77ms 
     iterations.....................: 228047  1896.783884/s
     success_rate...................: 100.00% ✓ 228047      ✗ 0     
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

     checks.........................: 100.00% ✓ 552060      ✗ 0     
     data_received..................: 16 GB   134 MB/s
     data_sent......................: 221 MB  1.8 MB/s
     http_req_blocked...............: avg=3.87µs  min=851ns   med=2.12µs  max=170.08ms p(90)=3.52µs  p(95)=4.19µs   p(99.9)=29.33µs 
     http_req_connecting............: avg=523ns   min=0s      med=0s      max=4.12ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.37ms min=1.86ms  med=31.48ms max=282.69ms p(90)=47.28ms p(95)=52.3ms   p(99.9)=75.52ms 
       { expected_response:true }...: avg=32.37ms min=1.86ms  med=31.48ms max=282.69ms p(90)=47.28ms p(95)=52.3ms   p(99.9)=75.52ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 184120
     http_req_receiving.............: avg=67.35µs min=25.88µs med=57.22µs max=65.99ms  p(90)=92.94µs p(95)=107.58µs p(99.9)=698.07µs
     http_req_sending...............: avg=21.36µs min=4.69µs  med=10.23µs max=154.18ms p(90)=16.11µs p(95)=19.77µs  p(99.9)=736.04µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.28ms min=1.79ms  med=31.4ms  max=282.52ms p(90)=47.19ms p(95)=52.21ms  p(99.9)=75.4ms  
     http_reqs......................: 184120  1531.180148/s
     iteration_duration.............: avg=32.59ms min=3.92ms  med=31.68ms max=292.15ms p(90)=47.48ms p(95)=52.5ms   p(99.9)=76.09ms 
     iterations.....................: 184020  1530.348527/s
     success_rate...................: 100.00% ✓ 184020      ✗ 0     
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

     checks.........................: 100.00% ✓ 378393      ✗ 0     
     data_received..................: 11 GB   92 MB/s
     data_sent......................: 152 MB  1.3 MB/s
     http_req_blocked...............: avg=4.88µs  min=1.11µs  med=2.6µs   max=8.98ms   p(90)=4.02µs  p(95)=4.67µs   p(99.9)=37.45µs 
     http_req_connecting............: avg=1.9µs   min=0s      med=0s      max=8.93ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=47.31ms min=1.93ms  med=41.82ms max=279.66ms p(90)=64.18ms p(95)=71.56ms  p(99.9)=138.7ms 
       { expected_response:true }...: avg=47.31ms min=1.93ms  med=41.82ms max=279.66ms p(90)=64.18ms p(95)=71.56ms  p(99.9)=138.7ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 126231
     http_req_receiving.............: avg=73.73µs min=29.52µs med=61.59µs max=126.7ms  p(90)=92.95µs p(95)=104.81µs p(99.9)=619.08µs
     http_req_sending...............: avg=19.77µs min=4.94µs  med=11.66µs max=106.7ms  p(90)=16.7µs  p(95)=19.19µs  p(99.9)=657.07µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.22ms min=1.81ms  med=41.74ms max=279.19ms p(90)=64.09ms p(95)=71.46ms  p(99.9)=138.39ms
     http_reqs......................: 126231  1049.303288/s
     iteration_duration.............: avg=47.56ms min=9.16ms  med=42.04ms max=298.04ms p(90)=64.39ms p(95)=71.78ms  p(99.9)=139.84ms
     iterations.....................: 126131  1048.472032/s
     success_rate...................: 100.00% ✓ 126131      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.565184b0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 212433    ✗ 0    
     data_received..................: 6.2 GB  52 MB/s
     data_sent......................: 85 MB   707 kB/s
     http_req_blocked...............: avg=4.3µs   min=1.04µs  med=2.81µs  max=4.09ms   p(90)=4.18µs   p(95)=4.71µs   p(99.9)=41.52µs 
     http_req_connecting............: avg=1.28µs  min=0s      med=0s      max=4.05ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=84.39ms min=3.84ms  med=83.34ms max=306.78ms p(90)=108.36ms p(95)=116.12ms p(99.9)=149.77ms
       { expected_response:true }...: avg=84.39ms min=3.84ms  med=83.34ms max=306.78ms p(90)=108.36ms p(95)=116.12ms p(99.9)=149.77ms
     http_req_failed................: 0.00%   ✓ 0         ✗ 70911
     http_req_receiving.............: avg=78.09µs min=27.58µs med=69.95µs max=102.45ms p(90)=100.32µs p(95)=112.33µs p(99.9)=506.37µs
     http_req_sending...............: avg=21.64µs min=4.72µs  med=13.6µs  max=100.85ms p(90)=18.79µs  p(95)=20.56µs  p(99.9)=523.25µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=84.29ms min=3.73ms  med=83.24ms max=300.23ms p(90)=108.27ms p(95)=116.02ms p(99.9)=149.3ms 
     http_reqs......................: 70911   588.34854/s
     iteration_duration.............: avg=84.75ms min=24.89ms med=83.59ms max=314.61ms p(90)=108.61ms p(95)=116.38ms p(99.9)=150.82ms
     iterations.....................: 70811   587.51884/s
     success_rate...................: 100.00% ✓ 70811     ✗ 0    
     vus............................: 50      min=50      max=50 
     vus_max........................: 50      min=50      max=50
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

     checks.........................: 100.00% ✓ 202590     ✗ 0    
     data_received..................: 5.9 GB  49 MB/s
     data_sent......................: 81 MB   674 kB/s
     http_req_blocked...............: avg=4.38µs  min=1.06µs  med=2.72µs  max=4.05ms   p(90)=4.24µs   p(95)=4.8µs    p(99.9)=42.38µs 
     http_req_connecting............: avg=1.44µs  min=0s      med=0s      max=3.99ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=88.5ms  min=4.08ms  med=87.86ms max=316.96ms p(90)=109.07ms p(95)=115.56ms p(99.9)=146.41ms
       { expected_response:true }...: avg=88.5ms  min=4.08ms  med=87.86ms max=316.96ms p(90)=109.07ms p(95)=115.56ms p(99.9)=146.41ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 67630
     http_req_receiving.............: avg=76.64µs min=27.78µs med=68.38µs max=110.33ms p(90)=100.69µs p(95)=113.71µs p(99.9)=536.43µs
     http_req_sending...............: avg=20.38µs min=4.81µs  med=13.59µs max=91.85ms  p(90)=19.33µs  p(95)=21.22µs  p(99.9)=499.62µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=88.4ms  min=3.97ms  med=87.77ms max=316.34ms p(90)=108.98ms p(95)=115.47ms p(99.9)=146.27ms
     http_reqs......................: 67630   561.064791/s
     iteration_duration.............: avg=88.86ms min=17.71ms med=88.1ms  max=330.74ms p(90)=109.32ms p(95)=115.81ms p(99.9)=147.22ms
     iterations.....................: 67530   560.235182/s
     success_rate...................: 100.00% ✓ 67530      ✗ 0    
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

     checks.........................: 100.00% ✓ 144501     ✗ 0    
     data_received..................: 4.2 GB  35 MB/s
     data_sent......................: 58 MB   480 kB/s
     http_req_blocked...............: avg=4.3µs    min=1.15µs  med=3.02µs   max=3.03ms   p(90)=4.38µs   p(95)=4.96µs   p(99.9)=66.17µs 
     http_req_connecting............: avg=1.07µs   min=0s      med=0s       max=3.01ms   p(90)=0s       p(95)=0s       p(99.9)=44.59µs 
     http_req_duration..............: avg=124.11ms min=5.01ms  med=117.8ms  max=326.76ms p(90)=143.99ms p(95)=157.71ms p(99.9)=299.6ms 
       { expected_response:true }...: avg=124.11ms min=5.01ms  med=117.8ms  max=326.76ms p(90)=143.99ms p(95)=157.71ms p(99.9)=299.6ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 48267
     http_req_receiving.............: avg=82.89µs  min=31.5µs  med=72.4µs   max=143.48ms p(90)=105.27µs p(95)=117.61µs p(99.9)=592.92µs
     http_req_sending...............: avg=24.45µs  min=5.38µs  med=14.35µs  max=138.5ms  p(90)=20.01µs  p(95)=21.95µs  p(99.9)=491.05µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=124ms    min=4.91ms  med=117.7ms  max=326.67ms p(90)=143.9ms  p(95)=157.58ms p(99.9)=299.5ms 
     http_reqs......................: 48267   399.916075/s
     iteration_duration.............: avg=124.6ms  min=20.72ms med=118.05ms max=326.98ms p(90)=144.28ms p(95)=158.11ms p(99.9)=300.95ms
     iterations.....................: 48167   399.087526/s
     success_rate...................: 100.00% ✓ 48167      ✗ 0    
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

     checks.........................: 100.00% ✓ 100722     ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   334 kB/s
     http_req_blocked...............: avg=6.33µs   min=1.3µs   med=3.28µs   max=4.27ms   p(90)=4.61µs   p(95)=5.19µs   p(99.9)=1.21ms  
     http_req_connecting............: avg=2.83µs   min=0s      med=0s       max=4.23ms   p(90)=0s       p(95)=0s       p(99.9)=1.19ms  
     http_req_duration..............: avg=178ms    min=7.34ms  med=177.08ms max=390.69ms p(90)=190.48ms p(95)=193.89ms p(99.9)=273.5ms 
       { expected_response:true }...: avg=178ms    min=7.34ms  med=177.08ms max=390.69ms p(90)=190.48ms p(95)=193.89ms p(99.9)=273.5ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 33674
     http_req_receiving.............: avg=89.05µs  min=34.02µs med=82.84µs  max=74.4ms   p(90)=111.85µs p(95)=121.74µs p(99.9)=398.26µs
     http_req_sending...............: avg=33.81µs  min=5.84µs  med=16.65µs  max=122.15ms p(90)=20.92µs  p(95)=22.75µs  p(99.9)=465.73µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=177.87ms min=7.25ms  med=176.97ms max=390.61ms p(90)=190.37ms p(95)=193.79ms p(99.9)=273.37ms
     http_reqs......................: 33674   278.462437/s
     iteration_duration.............: avg=178.79ms min=37.63ms med=177.35ms max=400.3ms  p(90)=190.75ms p(95)=194.18ms p(99.9)=274.72ms
     iterations.....................: 33574   277.635501/s
     success_rate...................: 100.00% ✓ 33574      ✗ 0    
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

