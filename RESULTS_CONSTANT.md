## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.8.2 | 6,190 | 6,194 | 6,180 | 0.1% | 341 MB | 56.4 KB |  |
| nitro-router | 16.8.2 | 6,087 | 6,099 | 6,086 | 0.1% | 113 MB | 19.0 KB |  |
| fusion-fed-net-11 | 16.8.2 | 6,079 | 6,094 | 6,062 | 0.2% | 344 MB | 57.9 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 6,025 | 6,059 | 6,002 | 0.4% | 82 MB | 14.0 KB |  |
| fusion-aot-11 | 16.8.2 | 6,008 | 6,025 | 5,977 | 0.3% | 83 MB | 14.2 KB |  |
| nitro-router-fed | 16.8.2 | 5,962 | 5,986 | 5,959 | 0.2% | 107 MB | 18.3 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,523 | 5,557 | 5,504 | 0.4% | 2,288 MB | 424.3 KB |  |
| hive-router-nightly | v0.5.0-nightly.2dee806b | 5,377 | 5,411 | 5,349 | 0.4% | 83 MB | 15.7 KB |  |
| hive-router | v0.3.27 | 5,286 | 5,314 | 5,279 | 0.3% | 84 MB | 16.2 KB |  |
| grafbase | 0.53.5 | 1,954 | 1,998 | 1,934 | 1.3% | 97 MB | 50.9 KB |  |
| caliban | 3.2.1 | 1,725 | 1,726 | 1,722 | 0.1% | 6,350 MB | 3,769.8 KB |  |
| cosmo | 0.382.0 | 1,540 | 1,540 | 1,538 | 0.1% | 173 MB | 115.1 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 1,015 | 1,018 | 1,013 | 0.2% | 2,286 MB | 2,305.8 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.6b24a116 | 545 | 546 | 545 | 0.1% | 184 MB | 345.1 KB |  |
| apollo-router | v2.19.2 | 544 | 548 | 537 | 0.8% | 180 MB | 339.2 KB |  |
| hive-gateway | 3.1.0 | 367 | 370 | 364 | 0.7% | 3,150 MB | 8,788.8 KB |  |
| apollo-gateway | 2.14.5 | 280 | 280 | 277 | 0.5% | 2,067 MB | 7,557.9 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2229669     ✗ 0     
     data_received..................: 65 GB   542 MB/s
     data_sent......................: 894 MB  7.4 MB/s
     http_req_blocked...............: avg=3.76µs  min=801ns    med=1.85µs  max=158.31ms p(90)=2.76µs  p(95)=3.29µs   p(99.9)=25.99µs
     http_req_connecting............: avg=1.45µs  min=0s       med=0s      max=158.25ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=7.86ms  min=594.16µs med=6.96ms  max=213.84ms p(90)=13.67ms p(95)=16.44ms  p(99.9)=28.43ms
       { expected_response:true }...: avg=7.86ms  min=594.16µs med=6.96ms  max=213.84ms p(90)=13.67ms p(95)=16.44ms  p(99.9)=28.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 743323
     http_req_receiving.............: avg=107.9µs min=24.17µs  med=46.39µs max=125.79ms p(90)=82.26µs p(95)=175.86µs p(99.9)=8.9ms  
     http_req_sending...............: avg=49.37µs min=4.2µs    med=7.82µs  max=130.67ms p(90)=12.2µs  p(95)=86.79µs  p(99.9)=6.96ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.71ms  min=548.37µs med=6.84ms  max=190.32ms p(90)=13.4ms  p(95)=16.11ms  p(99.9)=27.74ms
     http_reqs......................: 743323  6190.152663/s
     iteration_duration.............: avg=8.06ms  min=834.46µs med=7.15ms  max=290.52ms p(90)=13.88ms p(95)=16.66ms  p(99.9)=28.79ms
     iterations.....................: 743223  6189.319895/s
     success_rate...................: 100.00% ✓ 743223      ✗ 0     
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

     checks.........................: 100.00% ✓ 2192640     ✗ 0     
     data_received..................: 64 GB   533 MB/s
     data_sent......................: 879 MB  7.3 MB/s
     http_req_blocked...............: avg=2.66µs   min=732ns    med=1.85µs  max=12.2ms   p(90)=2.87µs  p(95)=3.44µs  p(99.9)=26.81µs
     http_req_connecting............: avg=363ns    min=0s       med=0s      max=9.54ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=8ms      min=600.33µs med=7.04ms  max=249.49ms p(90)=13.55ms p(95)=16.81ms p(99.9)=29.39ms
       { expected_response:true }...: avg=8ms      min=600.33µs med=7.04ms  max=249.49ms p(90)=13.55ms p(95)=16.81ms p(99.9)=29.39ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 730980
     http_req_receiving.............: avg=100.61µs min=23.71µs  med=45.89µs max=155.91ms p(90)=82.42µs p(95)=178µs   p(99.9)=7.53ms 
     http_req_sending...............: avg=44.08µs  min=3.97µs   med=7.82µs  max=186.41ms p(90)=12.63µs p(95)=90.17µs p(99.9)=5.81ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=7.86ms   min=567.64µs med=6.94ms  max=248.86ms p(90)=13.3ms  p(95)=16.49ms p(99.9)=28.7ms 
     http_reqs......................: 730980  6087.28454/s
     iteration_duration.............: avg=8.19ms   min=909.75µs med=7.23ms  max=283.31ms p(90)=13.76ms p(95)=17.04ms p(99.9)=29.72ms
     iterations.....................: 730880  6086.451784/s
     success_rate...................: 100.00% ✓ 730880      ✗ 0     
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

     checks.........................: 100.00% ✓ 2189931     ✗ 0     
     data_received..................: 64 GB   532 MB/s
     data_sent......................: 878 MB  7.3 MB/s
     http_req_blocked...............: avg=3.66µs  min=752ns    med=1.81µs  max=148.72ms p(90)=2.77µs  p(95)=3.31µs   p(99.9)=27.48µs
     http_req_connecting............: avg=1.45µs  min=0s       med=0s      max=148.66ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.01ms  min=615.18µs med=7.08ms  max=232.06ms p(90)=13.52ms p(95)=16.68ms  p(99.9)=29.03ms
       { expected_response:true }...: avg=8.01ms  min=615.18µs med=7.08ms  max=232.06ms p(90)=13.52ms p(95)=16.68ms  p(99.9)=29.03ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 730077
     http_req_receiving.............: avg=100.8µs min=23.98µs  med=46.97µs max=55.45ms  p(90)=82.19µs p(95)=176.79µs p(99.9)=7.34ms 
     http_req_sending...............: avg=43.94µs min=4.04µs   med=7.84µs  max=113.39ms p(90)=12.46µs p(95)=89.15µs  p(99.9)=5.66ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.87ms  min=570.11µs med=6.97ms  max=210.25ms p(90)=13.26ms p(95)=16.37ms  p(99.9)=28.44ms
     http_reqs......................: 730077  6079.754151/s
     iteration_duration.............: avg=8.21ms  min=881.09µs med=7.26ms  max=286.18ms p(90)=13.73ms p(95)=16.9ms   p(99.9)=29.39ms
     iterations.....................: 729977  6078.921396/s
     success_rate...................: 100.00% ✓ 729977      ✗ 0     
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

     checks.........................: 100.00% ✓ 2170572     ✗ 0     
     data_received..................: 63 GB   527 MB/s
     data_sent......................: 870 MB  7.2 MB/s
     http_req_blocked...............: avg=2.45µs   min=791ns    med=1.9µs   max=13.05ms  p(90)=2.88µs  p(95)=3.43µs   p(99.9)=27.75µs
     http_req_connecting............: avg=122ns    min=0s       med=0s      max=3.53ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.08ms   min=645.8µs  med=7.14ms  max=264.01ms p(90)=13.6ms  p(95)=16.78ms  p(99.9)=29.32ms
       { expected_response:true }...: avg=8.08ms   min=645.8µs  med=7.14ms  max=264.01ms p(90)=13.6ms  p(95)=16.78ms  p(99.9)=29.32ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 723624
     http_req_receiving.............: avg=101.43µs min=25.02µs  med=46.27µs max=116.29ms p(90)=82.77µs p(95)=177.05µs p(99.9)=7.52ms 
     http_req_sending...............: avg=45.19µs  min=4.29µs   med=8.09µs  max=139.65ms p(90)=12.75µs p(95)=90.18µs  p(99.9)=5.95ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.94ms   min=603.73µs med=7.03ms  max=263.41ms p(90)=13.33ms p(95)=16.44ms  p(99.9)=28.76ms
     http_reqs......................: 723624  6025.595884/s
     iteration_duration.............: avg=8.28ms   min=928.68µs med=7.33ms  max=286.73ms p(90)=13.81ms p(95)=17ms     p(99.9)=29.69ms
     iterations.....................: 723524  6024.763187/s
     success_rate...................: 100.00% ✓ 723524      ✗ 0     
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

     checks.........................: 100.00% ✓ 2164464     ✗ 0     
     data_received..................: 63 GB   526 MB/s
     data_sent......................: 867 MB  7.2 MB/s
     http_req_blocked...............: avg=2.38µs   min=722ns    med=1.87µs  max=6.41ms   p(90)=2.84µs  p(95)=3.39µs   p(99.9)=27.5µs 
     http_req_connecting............: avg=129ns    min=0s       med=0s      max=3.71ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.11ms   min=598.02µs med=7.18ms  max=300.1ms  p(90)=13.64ms p(95)=16.85ms  p(99.9)=29.44ms
       { expected_response:true }...: avg=8.11ms   min=598.02µs med=7.18ms  max=300.1ms  p(90)=13.64ms p(95)=16.85ms  p(99.9)=29.44ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 721588
     http_req_receiving.............: avg=103.16µs min=24.55µs  med=45.17µs max=274.9ms  p(90)=79.49µs p(95)=174.45µs p(99.9)=6.67ms 
     http_req_sending...............: avg=42.66µs  min=4.14µs   med=7.88µs  max=76.97ms  p(90)=12.57µs p(95)=90.79µs  p(99.9)=5.45ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.96ms   min=560.94µs med=7.07ms  max=123.68ms p(90)=13.4ms  p(95)=16.56ms  p(99.9)=28.86ms
     http_reqs......................: 721588  6008.829462/s
     iteration_duration.............: avg=8.3ms    min=812.69µs med=7.37ms  max=326.13ms p(90)=13.85ms p(95)=17.07ms  p(99.9)=29.76ms
     iterations.....................: 721488  6007.996739/s
     success_rate...................: 100.00% ✓ 721488      ✗ 0     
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

     checks.........................: 100.00% ✓ 2147766     ✗ 0     
     data_received..................: 63 GB   522 MB/s
     data_sent......................: 861 MB  7.2 MB/s
     http_req_blocked...............: avg=2.51µs   min=781ns    med=1.91µs  max=20.14ms  p(90)=2.86µs  p(95)=3.4µs    p(99.9)=25.56µs
     http_req_connecting............: avg=126ns    min=0s       med=0s      max=4ms      p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.17ms   min=629.14µs med=7.23ms  max=205.61ms p(90)=13.68ms p(95)=16.91ms  p(99.9)=29.34ms
       { expected_response:true }...: avg=8.17ms   min=629.14µs med=7.23ms  max=205.61ms p(90)=13.68ms p(95)=16.91ms  p(99.9)=29.34ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 716022
     http_req_receiving.............: avg=100.59µs min=24.43µs  med=46.92µs max=50.98ms  p(90)=82.24µs p(95)=177.31µs p(99.9)=7.47ms 
     http_req_sending...............: avg=44.14µs  min=4.32µs   med=8.11µs  max=143.09ms p(90)=12.83µs p(95)=89.59µs  p(99.9)=5.66ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.02ms   min=589.87µs med=7.12ms  max=205.22ms p(90)=13.43ms p(95)=16.59ms  p(99.9)=28.75ms
     http_reqs......................: 716022  5962.320355/s
     iteration_duration.............: avg=8.37ms   min=917.85µs med=7.42ms  max=376.26ms p(90)=13.9ms  p(95)=17.14ms  p(99.9)=29.7ms 
     iterations.....................: 715922  5961.487655/s
     success_rate...................: 100.00% ✓ 715922      ✗ 0     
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

     checks.........................: 100.00% ✓ 1989561     ✗ 0     
     data_received..................: 58 GB   483 MB/s
     data_sent......................: 797 MB  6.6 MB/s
     http_req_blocked...............: avg=2.98µs   min=842ns    med=2.42µs  max=7.13ms   p(90)=3.68µs  p(95)=4.34µs   p(99.9)=33.34µs
     http_req_connecting............: avg=138ns    min=0s       med=0s      max=3.98ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.83ms   min=634.72µs med=7.72ms  max=276.93ms p(90)=14.81ms p(95)=18.46ms  p(99.9)=31.72ms
       { expected_response:true }...: avg=8.83ms   min=634.72µs med=7.72ms  max=276.93ms p(90)=14.81ms p(95)=18.46ms  p(99.9)=31.72ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 663287
     http_req_receiving.............: avg=108.49µs min=24.57µs  med=47.08µs max=145.62ms p(90)=89.42µs p(95)=206.36µs p(99.9)=7.42ms 
     http_req_sending...............: avg=46.53µs  min=4.2µs    med=8.88µs  max=164.33ms p(90)=14.71µs p(95)=106.29µs p(99.9)=5.51ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.68ms   min=582.83µs med=7.59ms  max=276.45ms p(90)=14.53ms p(95)=18.15ms  p(99.9)=31.18ms
     http_reqs......................: 663287  5523.261815/s
     iteration_duration.............: avg=9.03ms   min=1.02ms   med=7.91ms  max=306.87ms p(90)=15.03ms p(95)=18.69ms  p(99.9)=32.04ms
     iterations.....................: 663187  5522.429104/s
     success_rate...................: 100.00% ✓ 663187      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1937187     ✗ 0     
     data_received..................: 57 GB   470 MB/s
     data_sent......................: 776 MB  6.5 MB/s
     http_req_blocked...............: avg=2.54µs  min=771ns    med=1.97µs max=7.97ms   p(90)=3.1µs   p(95)=3.71µs   p(99.9)=28.19µs
     http_req_connecting............: avg=137ns   min=0s       med=0s     max=3.84ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.08ms  min=742.36µs med=8.19ms max=254.44ms p(90)=13.88ms p(95)=17.37ms  p(99.9)=28.73ms
       { expected_response:true }...: avg=9.08ms  min=742.36µs med=8.19ms max=254.44ms p(90)=13.88ms p(95)=17.37ms  p(99.9)=28.73ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 645829
     http_req_receiving.............: avg=90.23µs min=24.03µs  med=46.8µs max=61.02ms  p(90)=88.22µs p(95)=188.17µs p(99.9)=5.8ms  
     http_req_sending...............: avg=42.96µs min=4.24µs   med=8.26µs max=65.03ms  p(90)=14.04µs p(95)=101.08µs p(99.9)=5.15ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.94ms  min=665.15µs med=8.1ms  max=247.74ms p(90)=13.62ms p(95)=17.07ms  p(99.9)=28.31ms
     http_reqs......................: 645829  5377.355991/s
     iteration_duration.............: avg=9.28ms  min=1.18ms   med=8.38ms max=316.53ms p(90)=14.1ms  p(95)=17.6ms   p(99.9)=29.21ms
     iterations.....................: 645729  5376.523362/s
     success_rate...................: 100.00% ✓ 645729      ✗ 0     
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

     checks.........................: 100.00% ✓ 1904289     ✗ 0     
     data_received..................: 56 GB   462 MB/s
     data_sent......................: 763 MB  6.4 MB/s
     http_req_blocked...............: avg=3.5µs   min=942ns    med=2.35µs  max=75.93ms  p(90)=3.61µs  p(95)=4.27µs   p(99.9)=34.23µs
     http_req_connecting............: avg=652ns   min=0s       med=0s      max=75.79ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.24ms  min=714.26µs med=8.35ms  max=236.23ms p(90)=14.26ms p(95)=17.99ms  p(99.9)=29.47ms
       { expected_response:true }...: avg=9.24ms  min=714.26µs med=8.35ms  max=236.23ms p(90)=14.26ms p(95)=17.99ms  p(99.9)=29.47ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 634863
     http_req_receiving.............: avg=98.11µs min=23.05µs  med=47.35µs max=22.65ms  p(90)=92.16µs p(95)=199.62µs p(99.9)=6.76ms 
     http_req_sending...............: avg=45.38µs min=4.24µs   med=8.6µs   max=216.67ms p(90)=14.88µs p(95)=106µs    p(99.9)=5.22ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.1ms   min=663.93µs med=8.26ms  max=228.62ms p(90)=13.96ms p(95)=17.67ms  p(99.9)=28.98ms
     http_reqs......................: 634863  5286.319573/s
     iteration_duration.............: avg=9.44ms  min=1.15ms   med=8.53ms  max=297.34ms p(90)=14.48ms p(95)=18.22ms  p(99.9)=29.81ms
     iterations.....................: 634763  5285.486902/s
     success_rate...................: 100.00% ✓ 634763      ✗ 0     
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

     checks.........................: 100.00% ✓ 704541      ✗ 0     
     data_received..................: 21 GB   171 MB/s
     data_sent......................: 282 MB  2.3 MB/s
     http_req_blocked...............: avg=3.15µs  min=901ns  med=2.33µs  max=4ms      p(90)=4.16µs  p(95)=5.15µs   p(99.9)=33.54µs
     http_req_connecting............: avg=383ns   min=0s     med=0s      max=3.93ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=25.32ms min=1.54ms med=25.1ms  max=307.86ms p(90)=30.02ms p(95)=31.61ms  p(99.9)=40.43ms
       { expected_response:true }...: avg=25.32ms min=1.54ms med=25.1ms  max=307.86ms p(90)=30.02ms p(95)=31.61ms  p(99.9)=40.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 234947
     http_req_receiving.............: avg=75.86µs min=26.8µs med=59.53µs max=66.23ms  p(90)=106µs   p(95)=133.95µs p(99.9)=998.6µs
     http_req_sending...............: avg=28.24µs min=4.78µs med=10.55µs max=153.28ms p(90)=19.47µs p(95)=27.9µs   p(99.9)=1.03ms 
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=25.21ms min=1.49ms med=25ms    max=293.98ms p(90)=29.92ms p(95)=31.5ms   p(99.9)=40.23ms
     http_reqs......................: 234947  1954.243132/s
     iteration_duration.............: avg=25.53ms min=2.46ms med=25.31ms max=316.71ms p(90)=30.23ms p(95)=31.82ms  p(99.9)=40.66ms
     iterations.....................: 234847  1953.411352/s
     success_rate...................: 100.00% ✓ 234847      ✗ 0     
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

     checks.........................: 100.00% ✓ 622065      ✗ 0     
     data_received..................: 18 GB   151 MB/s
     data_sent......................: 249 MB  2.1 MB/s
     http_req_blocked...............: avg=2.93µs  min=961ns   med=2.25µs  max=3.87ms   p(90)=3.58µs  p(95)=4.21µs  p(99.9)=24.83µs 
     http_req_connecting............: avg=432ns   min=0s      med=0s      max=3.83ms   p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=28.71ms min=1.65ms  med=27.93ms max=295.83ms p(90)=40.61ms p(95)=44.69ms p(99.9)=66.2ms  
       { expected_response:true }...: avg=28.71ms min=1.65ms  med=27.93ms max=295.83ms p(90)=40.61ms p(95)=44.69ms p(99.9)=66.2ms  
     http_req_failed................: 0.00%   ✓ 0           ✗ 207455
     http_req_receiving.............: avg=66.68µs min=26.59µs med=53.99µs max=134.22ms p(90)=87.1µs  p(95)=102.8µs p(99.9)=862.38µs
     http_req_sending...............: avg=22.15µs min=4.76µs  med=10.12µs max=183.71ms p(90)=15.22µs p(95)=19.08µs p(99.9)=748.74µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=28.62ms min=1.6ms   med=27.85ms max=295.37ms p(90)=40.52ms p(95)=44.6ms  p(99.9)=65.95ms 
     http_reqs......................: 207455  1725.459148/s
     iteration_duration.............: avg=28.92ms min=3.93ms  med=28.13ms max=306.93ms p(90)=40.8ms  p(95)=44.88ms p(99.9)=66.54ms 
     iterations.....................: 207355  1724.627421/s
     success_rate...................: 100.00% ✓ 207355      ✗ 0     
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

     checks.........................: 100.00% ✓ 555522      ✗ 0     
     data_received..................: 16 GB   135 MB/s
     data_sent......................: 223 MB  1.9 MB/s
     http_req_blocked...............: avg=2.99µs  min=902ns   med=2.21µs  max=3.61ms   p(90)=3.67µs  p(95)=4.35µs   p(99.9)=26.72µs 
     http_req_connecting............: avg=478ns   min=0s      med=0s      max=3.57ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.18ms min=1.87ms  med=31.24ms max=282.94ms p(90)=47.18ms p(95)=52.17ms  p(99.9)=75.72ms 
       { expected_response:true }...: avg=32.18ms min=1.87ms  med=31.24ms max=282.94ms p(90)=47.18ms p(95)=52.17ms  p(99.9)=75.72ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 185274
     http_req_receiving.............: avg=68.25µs min=25.58µs med=56.99µs max=119.54ms p(90)=92.24µs p(95)=106.96µs p(99.9)=703.14µs
     http_req_sending...............: avg=21.86µs min=4.5µs   med=10.3µs  max=142.01ms p(90)=16.52µs p(95)=20.27µs  p(99.9)=762.08µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.09ms min=1.78ms  med=31.15ms max=282.41ms p(90)=47.09ms p(95)=52.08ms  p(99.9)=75.37ms 
     http_reqs......................: 185274  1540.680074/s
     iteration_duration.............: avg=32.39ms min=3.57ms  med=31.43ms max=293.18ms p(90)=47.38ms p(95)=52.36ms  p(99.9)=76.18ms 
     iterations.....................: 185174  1539.848505/s
     success_rate...................: 100.00% ✓ 185174      ✗ 0     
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

     checks.........................: 100.00% ✓ 366309      ✗ 0     
     data_received..................: 11 GB   89 MB/s
     data_sent......................: 147 MB  1.2 MB/s
     http_req_blocked...............: avg=3.95µs  min=932ns   med=2.88µs  max=9.05ms   p(90)=4.38µs  p(95)=5.04µs   p(99.9)=36.7µs  
     http_req_connecting............: avg=708ns   min=0s      med=0s      max=3.88ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=48.88ms min=2.2ms   med=41.94ms max=293.33ms p(90)=74.61ms p(95)=92.32ms  p(99.9)=135.77ms
       { expected_response:true }...: avg=48.88ms min=2.2ms   med=41.94ms max=293.33ms p(90)=74.61ms p(95)=92.32ms  p(99.9)=135.77ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 122203
     http_req_receiving.............: avg=75.82µs min=26.5µs  med=61.55µs max=138.84ms p(90)=95.1µs  p(95)=109.65µs p(99.9)=757.19µs
     http_req_sending...............: avg=21.88µs min=4.61µs  med=12.51µs max=102.84ms p(90)=18.58µs p(95)=21.16µs  p(99.9)=733.46µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.78ms min=2.11ms  med=41.85ms max=292.29ms p(90)=74.51ms p(95)=92.2ms   p(99.9)=135.4ms 
     http_reqs......................: 122203  1015.563136/s
     iteration_duration.............: avg=49.13ms min=15.38ms med=42.15ms max=302.83ms p(90)=74.85ms p(95)=92.57ms  p(99.9)=136.5ms 
     iterations.....................: 122103  1014.73209/s
     success_rate...................: 100.00% ✓ 122103      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.6b24a116)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 196917     ✗ 0    
     data_received..................: 5.7 GB  48 MB/s
     data_sent......................: 79 MB   655 kB/s
     http_req_blocked...............: avg=4.2µs   min=1.01µs  med=2.69µs  max=3.46ms   p(90)=4.08µs   p(95)=4.6µs    p(99.9)=43.7µs  
     http_req_connecting............: avg=1.3µs   min=0s      med=0s      max=3.42ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=91.05ms min=4.32ms  med=90.34ms max=307.93ms p(90)=113.04ms p(95)=119.8ms  p(99.9)=154.48ms
       { expected_response:true }...: avg=91.05ms min=4.32ms  med=90.34ms max=307.93ms p(90)=113.04ms p(95)=119.8ms  p(99.9)=154.48ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 65739
     http_req_receiving.............: avg=75.38µs min=26.56µs med=67.66µs max=111.99ms p(90)=99.12µs  p(95)=112.22µs p(99.9)=498µs   
     http_req_sending...............: avg=25.87µs min=4.71µs  med=13.17µs max=175.34ms p(90)=18.42µs  p(95)=20.2µs   p(99.9)=532.9µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=90.95ms min=4.15ms  med=90.24ms max=307.17ms p(90)=112.96ms p(95)=119.7ms  p(99.9)=153.76ms
     http_reqs......................: 65739   545.308576/s
     iteration_duration.............: avg=91.42ms min=19.6ms  med=90.59ms max=336.39ms p(90)=113.3ms  p(95)=120.02ms p(99.9)=154.87ms
     iterations.....................: 65639   544.47907/s
     success_rate...................: 100.00% ✓ 65639      ✗ 0    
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

     checks.........................: 100.00% ✓ 196614     ✗ 0    
     data_received..................: 5.7 GB  48 MB/s
     data_sent......................: 79 MB   654 kB/s
     http_req_blocked...............: avg=6.47µs  min=992ns   med=2.91µs  max=8.28ms   p(90)=4.4µs    p(95)=4.94µs   p(99.9)=44.2µs  
     http_req_connecting............: avg=3.15µs  min=0s      med=0s      max=8.25ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=91.19ms min=3.94ms  med=90.44ms max=290.12ms p(90)=112.62ms p(95)=119.43ms p(99.9)=153.08ms
       { expected_response:true }...: avg=91.19ms min=3.94ms  med=90.44ms max=290.12ms p(90)=112.62ms p(95)=119.43ms p(99.9)=153.08ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 65638
     http_req_receiving.............: avg=81.41µs min=27.22µs med=70.16µs max=128.51ms p(90)=100.8µs  p(95)=113.71µs p(99.9)=496.36µs
     http_req_sending...............: avg=22.03µs min=4.89µs  med=13.93µs max=66.66ms  p(90)=18.97µs  p(95)=20.71µs  p(99.9)=632.51µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=91.08ms min=3.86ms  med=90.35ms max=289.97ms p(90)=112.53ms p(95)=119.33ms p(99.9)=152.83ms
     http_reqs......................: 65638   544.578735/s
     iteration_duration.............: avg=91.56ms min=21.26ms med=90.7ms  max=302.85ms p(90)=112.85ms p(95)=119.68ms p(99.9)=153.58ms
     iterations.....................: 65538   543.749065/s
     success_rate...................: 100.00% ✓ 65538      ✗ 0    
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

     checks.........................: 100.00% ✓ 132714     ✗ 0    
     data_received..................: 3.9 GB  32 MB/s
     data_sent......................: 53 MB   441 kB/s
     http_req_blocked...............: avg=4.65µs   min=990ns   med=2.98µs   max=3.17ms   p(90)=4.47µs   p(95)=5.04µs   p(99.9)=257.43µs
     http_req_connecting............: avg=1.46µs   min=0s      med=0s       max=3.13ms   p(90)=0s       p(95)=0s       p(99.9)=225.72µs
     http_req_duration..............: avg=135.13ms min=5.25ms  med=124.88ms max=396.73ms p(90)=180.39ms p(95)=198.39ms p(99.9)=339.17ms
       { expected_response:true }...: avg=135.13ms min=5.25ms  med=124.88ms max=396.73ms p(90)=180.39ms p(95)=198.39ms p(99.9)=339.17ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 44338
     http_req_receiving.............: avg=85.77µs  min=30.83µs med=80.3µs   max=16.19ms  p(90)=112.82µs p(95)=126.66µs p(99.9)=668.64µs
     http_req_sending...............: avg=19.38µs  min=5.02µs  med=15.2µs   max=33.61ms  p(90)=20.46µs  p(95)=22.24µs  p(99.9)=535.85µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=135.03ms min=5.18ms  med=124.77ms max=396.33ms p(90)=180.29ms p(95)=198.31ms p(99.9)=339.06ms
     http_reqs......................: 44338   367.192054/s
     iteration_duration.............: avg=135.67ms min=24.49ms med=125.38ms max=403.11ms p(90)=180.68ms p(95)=198.81ms p(99.9)=340.01ms
     iterations.....................: 44238   366.363889/s
     success_rate...................: 100.00% ✓ 44238      ✗ 0    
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

     checks.........................: 100.00% ✓ 101385     ✗ 0    
     data_received..................: 3.0 GB  25 MB/s
     data_sent......................: 41 MB   337 kB/s
     http_req_blocked...............: avg=6.19µs   min=1.23µs  med=3.41µs   max=3.53ms   p(90)=4.77µs   p(95)=5.35µs   p(99.9)=1.16ms  
     http_req_connecting............: avg=2.55µs   min=0s      med=0s       max=3.49ms   p(90)=0s       p(95)=0s       p(99.9)=1.14ms  
     http_req_duration..............: avg=176.84ms min=7.48ms  med=177.84ms max=397.26ms p(90)=188.37ms p(95)=192.16ms p(99.9)=261.81ms
       { expected_response:true }...: avg=176.84ms min=7.48ms  med=177.84ms max=397.26ms p(90)=188.37ms p(95)=192.16ms p(99.9)=261.81ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33895
     http_req_receiving.............: avg=90.79µs  min=34.37µs med=82.73µs  max=143.63ms p(90)=112.13µs p(95)=122.68µs p(99.9)=577.4µs 
     http_req_sending...............: avg=26.28µs  min=6.14µs  med=16.65µs  max=83.97ms  p(90)=21.24µs  p(95)=23.12µs  p(99.9)=520.03µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=176.72ms min=7.36ms  med=177.74ms max=396.83ms p(90)=188.28ms p(95)=192.06ms p(99.9)=261.69ms
     http_reqs......................: 33895   280.254793/s
     iteration_duration.............: avg=177.62ms min=45.82ms med=178.15ms max=402.34ms p(90)=188.65ms p(95)=192.47ms p(99.9)=262.57ms
     iterations.....................: 33795   279.42796/s
     success_rate...................: 100.00% ✓ 33795      ✗ 0    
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

