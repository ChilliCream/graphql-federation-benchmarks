## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-aot-11 | 16.8.0 | 6,078 | 6,150 | 6,006 | 0.9% | 84 MB | 14.1 KB |  |
| fusion-net-11 | 16.8.0 | 6,044 | 6,076 | 5,954 | 0.8% | 338 MB | 57.3 KB |  |
| fusion-fed-net-11 | 16.8.0 | 6,042 | 6,054 | 6,000 | 0.4% | 353 MB | 59.8 KB |  |
| fusion-fed-aot-11 | 16.8.0 | 6,027 | 6,065 | 6,013 | 0.4% | 84 MB | 14.3 KB |  |
| nitro-router | 16.8.0-rc.1 | 5,928 | 5,939 | 5,866 | 0.5% | 115 MB | 19.8 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 5,917 | 5,924 | 5,886 | 0.3% | 122 MB | 21.1 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,589 | 5,618 | 5,576 | 0.3% | 2,336 MB | 427.9 KB |  |
| hive-router-nightly | v0.3.26-nightly.839faefe | 5,381 | 5,392 | 5,357 | 0.3% | 86 MB | 16.4 KB |  |
| hive-router | v0.3.21 | 5,303 | 5,316 | 5,285 | 0.2% | 87 MB | 16.7 KB |  |
| grafbase | 0.53.5 | 2,028 | 2,031 | 1,974 | 1.2% | 99 MB | 50.1 KB |  |
| caliban | 3.2.1 | 1,733 | 1,736 | 1,730 | 0.1% | 5,860 MB | 3,462.4 KB |  |
| cosmo | 0.378.1 | 1,529 | 1,531 | 1,527 | 0.1% | 168 MB | 112.6 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 622 | 623 | 620 | 0.2% | 2,612 MB | 4,300.5 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.acd79c9e | 554 | 556 | 534 | 1.7% | 191 MB | 353.6 KB |  |
| apollo-router | v2.19.1 | 524 | 542 | 520 | 2.1% | 177 MB | 345.0 KB |  |
| hive-gateway | 2.15.10 | 290 | 290 | 288 | 0.3% | 3,377 MB | 11,925.3 KB |  |
| apollo-gateway | 2.14.4 | 277 | 279 | 276 | 0.4% | 2,173 MB | 8,031.7 KB |  |


### Details

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2189649     ✗ 0     
     data_received..................: 64 GB   532 MB/s
     data_sent......................: 878 MB  7.3 MB/s
     http_req_blocked...............: avg=2.91µs   min=871ns    med=2.28µs  max=14.08ms  p(90)=3.36µs  p(95)=3.95µs   p(99.9)=31.9µs 
     http_req_connecting............: avg=129ns    min=0s       med=0s      max=4.05ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.01ms   min=633.03µs med=7.04ms  max=268.62ms p(90)=13.75ms p(95)=16.86ms  p(99.9)=29.44ms
       { expected_response:true }...: avg=8.01ms   min=633.03µs med=7.04ms  max=268.62ms p(90)=13.75ms p(95)=16.86ms  p(99.9)=29.44ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 729983
     http_req_receiving.............: avg=105.75µs min=25.24µs  med=45.81µs max=210.32ms p(90)=83.71µs p(95)=183.37µs p(99.9)=8.02ms 
     http_req_sending...............: avg=46.73µs  min=4.36µs   med=8.31µs  max=182.63ms p(90)=13.15µs p(95)=92.62µs  p(99.9)=6.19ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.86ms   min=575.25µs med=6.93ms  max=261.02ms p(90)=13.48ms p(95)=16.53ms  p(99.9)=28.77ms
     http_reqs......................: 729983  6078.801547/s
     iteration_duration.............: avg=8.21ms   min=896.4µs  med=7.23ms  max=283.88ms p(90)=13.96ms p(95)=17.09ms  p(99.9)=29.79ms
     iterations.....................: 729883  6077.968815/s
     success_rate...................: 100.00% ✓ 729883      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2177160     ✗ 0     
     data_received..................: 64 GB   529 MB/s
     data_sent......................: 873 MB  7.3 MB/s
     http_req_blocked...............: avg=2.39µs   min=761ns    med=1.92µs  max=6.63ms   p(90)=2.84µs  p(95)=3.36µs   p(99.9)=25.73µs
     http_req_connecting............: avg=126ns    min=0s       med=0s      max=4.18ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.06ms   min=615.84µs med=7.15ms  max=295.79ms p(90)=13.62ms p(95)=16.68ms  p(99.9)=29.11ms
       { expected_response:true }...: avg=8.06ms   min=615.84µs med=7.15ms  max=295.79ms p(90)=13.62ms p(95)=16.68ms  p(99.9)=29.11ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 725820
     http_req_receiving.............: avg=102.74µs min=23.89µs  med=46.16µs max=105.56ms p(90)=80.99µs p(95)=176.82µs p(99.9)=8.04ms 
     http_req_sending...............: avg=44.85µs  min=3.99µs   med=8.08µs  max=274.31ms p(90)=12.66µs p(95)=88.21µs  p(99.9)=5.9ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.91ms   min=558.44µs med=7.04ms  max=294.6ms  p(90)=13.36ms p(95)=16.36ms  p(99.9)=28.51ms
     http_reqs......................: 725820  6044.259157/s
     iteration_duration.............: avg=8.25ms   min=803.63µs med=7.34ms  max=314.41ms p(90)=13.83ms p(95)=16.9ms   p(99.9)=29.43ms
     iterations.....................: 725720  6043.426408/s
     success_rate...................: 100.00% ✓ 725720      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2176542     ✗ 0     
     data_received..................: 64 GB   529 MB/s
     data_sent......................: 872 MB  7.3 MB/s
     http_req_blocked...............: avg=4.14µs   min=861ns    med=2.24µs  max=39.88ms  p(90)=3.29µs  p(95)=3.86µs   p(99.9)=32.34µs
     http_req_connecting............: avg=1.4µs    min=0s       med=0s      max=39.75ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.06ms   min=611.03µs med=7.11ms  max=255.92ms p(90)=13.85ms p(95)=16.84ms  p(99.9)=29.56ms
       { expected_response:true }...: avg=8.06ms   min=611.03µs med=7.11ms  max=255.92ms p(90)=13.85ms p(95)=16.84ms  p(99.9)=29.56ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 725614
     http_req_receiving.............: avg=113.11µs min=24.62µs  med=46.91µs max=66.3ms   p(90)=86.09µs p(95)=186.33µs p(99.9)=9.04ms 
     http_req_sending...............: avg=48.47µs  min=4.26µs   med=8.37µs  max=77.05ms  p(90)=13.26µs p(95)=92.39µs  p(99.9)=6.66ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.9ms    min=565.3µs  med=6.99ms  max=247.1ms  p(90)=13.56ms p(95)=16.48ms  p(99.9)=28.83ms
     http_reqs......................: 725614  6042.327945/s
     iteration_duration.............: avg=8.26ms   min=864.86µs med=7.3ms   max=302.75ms p(90)=14.07ms p(95)=17.06ms  p(99.9)=29.88ms
     iterations.....................: 725514  6041.495226/s
     success_rate...................: 100.00% ✓ 725514      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2171361     ✗ 0     
     data_received..................: 63 GB   527 MB/s
     data_sent......................: 870 MB  7.2 MB/s
     http_req_blocked...............: avg=2.5µs    min=802ns    med=1.91µs  max=11.66ms  p(90)=2.87µs  p(95)=3.42µs   p(99.9)=25.74µs
     http_req_connecting............: avg=131ns    min=0s       med=0s      max=3.48ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.08ms   min=662.55µs med=7.14ms  max=264.67ms p(90)=13.61ms p(95)=16.77ms  p(99.9)=29.39ms
       { expected_response:true }...: avg=8.08ms   min=662.55µs med=7.14ms  max=264.67ms p(90)=13.61ms p(95)=16.77ms  p(99.9)=29.39ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 723887
     http_req_receiving.............: avg=102.26µs min=24.61µs  med=46.28µs max=159.28ms p(90)=80.94µs p(95)=175.17µs p(99.9)=7.87ms 
     http_req_sending...............: avg=46.07µs  min=4.35µs   med=8.07µs  max=70.4ms   p(90)=12.71µs p(95)=89.11µs  p(99.9)=6.28ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.93ms   min=619.41µs med=7.03ms  max=264.38ms p(90)=13.33ms p(95)=16.43ms  p(99.9)=28.83ms
     http_reqs......................: 723887  6027.787746/s
     iteration_duration.............: avg=8.28ms   min=895.19µs med=7.33ms  max=273.89ms p(90)=13.82ms p(95)=17ms     p(99.9)=29.72ms
     iterations.....................: 723787  6026.955049/s
     success_rate...................: 100.00% ✓ 723787      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.0-rc.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2135598     ✗ 0     
     data_received..................: 62 GB   519 MB/s
     data_sent......................: 856 MB  7.1 MB/s
     http_req_blocked...............: avg=2.77µs   min=821ns    med=2.25µs  max=7.58ms   p(90)=3.33µs  p(95)=3.92µs   p(99.9)=31.13µs
     http_req_connecting............: avg=135ns    min=0s       med=0s      max=4.19ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.22ms   min=643.95µs med=7.23ms  max=277.83ms p(90)=13.92ms p(95)=17.3ms   p(99.9)=30.16ms
       { expected_response:true }...: avg=8.22ms   min=643.95µs med=7.23ms  max=277.83ms p(90)=13.92ms p(95)=17.3ms   p(99.9)=30.16ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 711966
     http_req_receiving.............: avg=102.17µs min=25.86µs  med=46.54µs max=131.29ms p(90)=84.77µs p(95)=185.48µs p(99.9)=7.26ms 
     http_req_sending...............: avg=44.76µs  min=4.19µs   med=8.19µs  max=117.93ms p(90)=13.23µs p(95)=95.13µs  p(99.9)=5.77ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.07ms   min=597.92µs med=7.12ms  max=277.31ms p(90)=13.66ms p(95)=16.97ms  p(99.9)=29.66ms
     http_reqs......................: 711966  5928.595958/s
     iteration_duration.............: avg=8.41ms   min=814.22µs med=7.41ms  max=289.01ms p(90)=14.14ms p(95)=17.52ms  p(99.9)=30.5ms 
     iterations.....................: 711866  5927.76325/s
     success_rate...................: 100.00% ✓ 711866      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.0-rc.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2131815     ✗ 0     
     data_received..................: 62 GB   518 MB/s
     data_sent......................: 854 MB  7.1 MB/s
     http_req_blocked...............: avg=2.86µs  min=881ns    med=2.27µs  max=9.87ms   p(90)=3.38µs  p(95)=4.02µs   p(99.9)=33.27µs
     http_req_connecting............: avg=143ns   min=0s       med=0s      max=4.16ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.23ms  min=656.69µs med=7.25ms  max=289.06ms p(90)=13.97ms p(95)=17.19ms  p(99.9)=30.07ms
       { expected_response:true }...: avg=8.23ms  min=656.69µs med=7.25ms  max=289.06ms p(90)=13.97ms p(95)=17.19ms  p(99.9)=30.07ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 710705
     http_req_receiving.............: avg=107µs   min=25.33µs  med=47.47µs max=79.73ms  p(90)=87.56µs p(95)=187.87µs p(99.9)=8.12ms 
     http_req_sending...............: avg=47.37µs min=4.32µs   med=8.32µs  max=134.76ms p(90)=13.46µs p(95)=95.8µs   p(99.9)=6.15ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.07ms  min=607.16µs med=7.13ms  max=268.09ms p(90)=13.69ms p(95)=16.84ms  p(99.9)=29.36ms
     http_reqs......................: 710705  5917.909975/s
     iteration_duration.............: avg=8.43ms  min=857.93µs med=7.44ms  max=297.59ms p(90)=14.18ms p(95)=17.42ms  p(99.9)=30.46ms
     iterations.....................: 710605  5917.077293/s
     success_rate...................: 100.00% ✓ 710605      ✗ 0     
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

     checks.........................: 100.00% ✓ 2013618    ✗ 0     
     data_received..................: 59 GB   489 MB/s
     data_sent......................: 807 MB  6.7 MB/s
     http_req_blocked...............: avg=3.32µs   min=892ns    med=2.45µs max=8.67ms   p(90)=3.75µs  p(95)=4.43µs   p(99.9)=36.4µs 
     http_req_connecting............: avg=324ns    min=0s       med=0s     max=8.55ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.72ms   min=668.24µs med=7.6ms  max=289.24ms p(90)=14.67ms p(95)=18.35ms  p(99.9)=32.17ms
       { expected_response:true }...: avg=8.72ms   min=668.24µs med=7.6ms  max=289.24ms p(90)=14.67ms p(95)=18.35ms  p(99.9)=32.17ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 671306
     http_req_receiving.............: avg=108.81µs min=24.49µs  med=47.2µs max=133.23ms p(90)=90.25µs p(95)=206.6µs  p(99.9)=7.47ms 
     http_req_sending...............: avg=47.41µs  min=4.33µs   med=9.16µs max=137.9ms  p(90)=15.21µs p(95)=107.29µs p(99.9)=5.7ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.57ms   min=628.34µs med=7.48ms max=287.51ms p(90)=14.39ms p(95)=18.02ms  p(99.9)=31.55ms
     http_reqs......................: 671306  5589.56635/s
     iteration_duration.............: avg=8.92ms   min=968.26µs med=7.8ms  max=308.1ms  p(90)=14.9ms  p(95)=18.59ms  p(99.9)=32.48ms
     iterations.....................: 671206  5588.73371/s
     success_rate...................: 100.00% ✓ 671206     ✗ 0     
     vus............................: 50      min=50       max=50  
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.26-nightly.839faefe)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1938873     ✗ 0     
     data_received..................: 57 GB   471 MB/s
     data_sent......................: 777 MB  6.5 MB/s
     http_req_blocked...............: avg=3.01µs   min=882ns    med=2.42µs  max=10.58ms  p(90)=3.77µs  p(95)=4.48µs   p(99.9)=34.88µs
     http_req_connecting............: avg=137ns    min=0s       med=0s      max=3.41ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.07ms   min=763.51µs med=8.06ms  max=267.67ms p(90)=14.27ms p(95)=18.01ms  p(99.9)=30.28ms
       { expected_response:true }...: avg=9.07ms   min=763.51µs med=8.06ms  max=267.67ms p(90)=14.27ms p(95)=18.01ms  p(99.9)=30.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 646391
     http_req_receiving.............: avg=101.23µs min=25.02µs  med=48.23µs max=112.82ms p(90)=92.79µs p(95)=199.25µs p(99.9)=7.24ms 
     http_req_sending...............: avg=45.41µs  min=4.6µs    med=8.83µs  max=146.77ms p(90)=15.21µs p(95)=107.33µs p(99.9)=5.36ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.92ms   min=714.96µs med=7.96ms  max=266.86ms p(90)=13.98ms p(95)=17.68ms  p(99.9)=29.61ms
     http_reqs......................: 646391  5381.767711/s
     iteration_duration.............: avg=9.27ms   min=1.11ms   med=8.25ms  max=278.93ms p(90)=14.5ms  p(95)=18.24ms  p(99.9)=30.6ms 
     iterations.....................: 646291  5380.935124/s
     success_rate...................: 100.00% ✓ 646291      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1910541     ✗ 0     
     data_received..................: 56 GB   464 MB/s
     data_sent......................: 766 MB  6.4 MB/s
     http_req_blocked...............: avg=3.03µs  min=882ns    med=2.33µs  max=10.08ms  p(90)=3.6µs   p(95)=4.27µs   p(99.9)=33.89µs
     http_req_connecting............: avg=252ns   min=0s       med=0s      max=10.01ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.21ms  min=748.75µs med=8.33ms  max=239.67ms p(90)=14.18ms p(95)=17.83ms  p(99.9)=29.7ms 
       { expected_response:true }...: avg=9.21ms  min=748.75µs med=8.33ms  max=239.67ms p(90)=14.18ms p(95)=17.83ms  p(99.9)=29.7ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 636947
     http_req_receiving.............: avg=95.91µs min=24.4µs   med=47.98µs max=22.15ms  p(90)=91.65µs p(95)=196.43µs p(99.9)=6.54ms 
     http_req_sending...............: avg=44.54µs min=4.37µs   med=8.54µs  max=146.41ms p(90)=14.63µs p(95)=105.99µs p(99.9)=5.13ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.07ms  min=673.66µs med=8.24ms  max=236.23ms p(90)=13.91ms p(95)=17.53ms  p(99.9)=29.15ms
     http_reqs......................: 636947  5303.439704/s
     iteration_duration.............: avg=9.41ms  min=1.17ms   med=8.52ms  max=335.43ms p(90)=14.4ms  p(95)=18.05ms  p(99.9)=30.02ms
     iterations.....................: 636847  5302.60707/s
     success_rate...................: 100.00% ✓ 636847      ✗ 0     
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

     checks.........................: 100.00% ✓ 731322      ✗ 0     
     data_received..................: 21 GB   178 MB/s
     data_sent......................: 293 MB  2.4 MB/s
     http_req_blocked...............: avg=3.37µs  min=862ns   med=2.6µs   max=3.48ms   p(90)=4.49µs   p(95)=5.44µs   p(99.9)=39.28µs
     http_req_connecting............: avg=356ns   min=0s      med=0s      max=3.44ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=24.37ms min=1.55ms  med=24.14ms max=300.86ms p(90)=29.03ms  p(95)=30.63ms  p(99.9)=39.15ms
       { expected_response:true }...: avg=24.37ms min=1.55ms  med=24.14ms max=300.86ms p(90)=29.03ms  p(95)=30.63ms  p(99.9)=39.15ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 243874
     http_req_receiving.............: avg=82.42µs min=26.47µs med=61.13µs max=202.55ms p(90)=110.65µs p(95)=145.37µs p(99.9)=1.16ms 
     http_req_sending...............: avg=31.13µs min=4.65µs  med=11.37µs max=158.17ms p(90)=21.02µs  p(95)=35.47µs  p(99.9)=1.14ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=24.26ms min=1.5ms   med=24.03ms max=300.35ms p(90)=28.91ms  p(95)=30.51ms  p(99.9)=38.94ms
     http_reqs......................: 243874  2028.56493/s
     iteration_duration.............: avg=24.6ms  min=9.28ms  med=24.35ms max=310.37ms p(90)=29.23ms  p(95)=30.84ms  p(99.9)=39.38ms
     iterations.....................: 243774  2027.733121/s
     success_rate...................: 100.00% ✓ 243774      ✗ 0     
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

     checks.........................: 100.00% ✓ 624918      ✗ 0     
     data_received..................: 18 GB   152 MB/s
     data_sent......................: 250 MB  2.1 MB/s
     http_req_blocked...............: avg=2.96µs  min=902ns   med=2.24µs  max=3.59ms   p(90)=3.64µs  p(95)=4.31µs   p(99.9)=27.48µs 
     http_req_connecting............: avg=438ns   min=0s      med=0s      max=3.55ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=28.58ms min=1.64ms  med=27.76ms max=307.36ms p(90)=40.48ms p(95)=44.6ms   p(99.9)=66.32ms 
       { expected_response:true }...: avg=28.58ms min=1.64ms  med=27.76ms max=307.36ms p(90)=40.48ms p(95)=44.6ms   p(99.9)=66.32ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 208406
     http_req_receiving.............: avg=94.14µs min=25.29µs med=53.87µs max=275.45ms p(90)=87.43µs p(95)=102.69µs p(99.9)=1.01ms  
     http_req_sending...............: avg=19.59µs min=4.84µs  med=10.35µs max=28.82ms  p(90)=16.04µs p(95)=19.94µs  p(99.9)=747.39µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.47ms min=1.59ms  med=27.68ms max=108.85ms p(90)=40.38ms p(95)=44.49ms  p(99.9)=65.12ms 
     http_reqs......................: 208406  1733.438365/s
     iteration_duration.............: avg=28.79ms min=3.07ms  med=27.96ms max=335.22ms p(90)=40.68ms p(95)=44.79ms  p(99.9)=66.6ms  
     iterations.....................: 208306  1732.606605/s
     success_rate...................: 100.00% ✓ 208306      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 551634      ✗ 0     
     data_received..................: 16 GB   134 MB/s
     data_sent......................: 221 MB  1.8 MB/s
     http_req_blocked...............: avg=3.26µs  min=1.02µs  med=2.47µs  max=3.81ms   p(90)=3.96µs  p(95)=4.64µs  p(99.9)=34.69µs 
     http_req_connecting............: avg=491ns   min=0s      med=0s      max=3.77ms   p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_duration..............: avg=32.4ms  min=1.86ms  med=31.62ms max=291.55ms p(90)=47.2ms  p(95)=52.06ms p(99.9)=74.99ms 
       { expected_response:true }...: avg=32.4ms  min=1.86ms  med=31.62ms max=291.55ms p(90)=47.2ms  p(95)=52.06ms p(99.9)=74.99ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 183978
     http_req_receiving.............: avg=70.1µs  min=25.55µs med=58.28µs max=152.77ms p(90)=93.15µs p(95)=107.9µs p(99.9)=743.27µs
     http_req_sending...............: avg=21.63µs min=4.65µs  med=10.79µs max=83.73ms  p(90)=16.72µs p(95)=20.46µs p(99.9)=768.77µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s      
     http_req_waiting...............: avg=32.31ms min=1.76ms  med=31.54ms max=282.04ms p(90)=47.11ms p(95)=51.97ms p(99.9)=74.86ms 
     http_reqs......................: 183978  1529.97138/s
     iteration_duration.............: avg=32.62ms min=3.58ms  med=31.83ms max=299.31ms p(90)=47.39ms p(95)=52.26ms p(99.9)=75.34ms 
     iterations.....................: 183878  1529.139775/s
     success_rate...................: 100.00% ✓ 183878      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 224535     ✗ 0    
     data_received..................: 6.6 GB  55 MB/s
     data_sent......................: 90 MB   747 kB/s
     http_req_blocked...............: avg=4.43µs  min=1.17µs  med=2.87µs  max=3.79ms   p(90)=4.27µs   p(95)=4.87µs   p(99.9)=40.29µs 
     http_req_connecting............: avg=1.3µs   min=0s      med=0s      max=3.74ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=79.84ms min=3.22ms  med=77.76ms max=319.67ms p(90)=108.75ms p(95)=120.63ms p(99.9)=216ms   
       { expected_response:true }...: avg=79.84ms min=3.22ms  med=77.76ms max=319.67ms p(90)=108.75ms p(95)=120.63ms p(99.9)=216ms   
     http_req_failed................: 0.00%   ✓ 0          ✗ 74945
     http_req_receiving.............: avg=75.11µs min=27.78µs med=64.92µs max=98.75ms  p(90)=97.53µs  p(95)=109.48µs p(99.9)=585.54µs
     http_req_sending...............: avg=22.4µs  min=5.29µs  med=13.23µs max=136ms    p(90)=18.96µs  p(95)=21.01µs  p(99.9)=556.01µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=79.74ms min=3.16ms  med=77.67ms max=319.48ms p(90)=108.64ms p(95)=120.5ms  p(99.9)=215.24ms
     http_reqs......................: 74945   622.202662/s
     iteration_duration.............: avg=80.16ms min=17.78ms med=78.03ms max=328.91ms p(90)=108.99ms p(95)=120.91ms p(99.9)=216.89ms
     iterations.....................: 74845   621.372449/s
     success_rate...................: 100.00% ✓ 74845      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.acd79c9e)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 200166     ✗ 0    
     data_received..................: 5.8 GB  49 MB/s
     data_sent......................: 80 MB   666 kB/s
     http_req_blocked...............: avg=4.08µs  min=1.18µs  med=3.19µs  max=2.58ms   p(90)=4.62µs   p(95)=5.22µs   p(99.9)=41.13µs 
     http_req_connecting............: avg=689ns   min=0s      med=0s      max=2.55ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=89.55ms min=4.06ms  med=88.76ms max=295.16ms p(90)=111.22ms p(95)=118.05ms p(99.9)=150.5ms 
       { expected_response:true }...: avg=89.55ms min=4.06ms  med=88.76ms max=295.16ms p(90)=111.22ms p(95)=118.05ms p(99.9)=150.5ms 
     http_req_failed................: 0.00%   ✓ 0          ✗ 66822
     http_req_receiving.............: avg=78.11µs min=29.3µs  med=71.19µs max=87.99ms  p(90)=102.86µs p(95)=115.17µs p(99.9)=541.98µs
     http_req_sending...............: avg=26.93µs min=5.58µs  med=15.06µs max=114.67ms p(90)=20.48µs  p(95)=22.32µs  p(99.9)=619.52µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=89.44ms min=3.94ms  med=88.66ms max=294.37ms p(90)=111.11ms p(95)=117.92ms p(99.9)=149.66ms
     http_reqs......................: 66822   554.377963/s
     iteration_duration.............: avg=89.93ms min=15.81ms med=89.02ms max=317.07ms p(90)=111.47ms p(95)=118.3ms  p(99.9)=151.99ms
     iterations.....................: 66722   553.548329/s
     success_rate...................: 100.00% ✓ 66722      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router (HotChocolate subgraphs) (v2.19.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 189324     ✗ 0    
     data_received..................: 5.5 GB  46 MB/s
     data_sent......................: 76 MB   630 kB/s
     http_req_blocked...............: avg=4.18µs  min=962ns   med=2.53µs  max=3.65ms   p(90)=3.96µs   p(95)=4.48µs   p(99.9)=50.43µs 
     http_req_connecting............: avg=1.41µs  min=0s      med=0s      max=3.62ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=94.72ms min=4.01ms  med=94.05ms max=308.71ms p(90)=117.01ms p(95)=123.94ms p(99.9)=156.09ms
       { expected_response:true }...: avg=94.72ms min=4.01ms  med=94.05ms max=308.71ms p(90)=117.01ms p(95)=123.94ms p(99.9)=156.09ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 63208
     http_req_receiving.............: avg=73.62µs min=28.28µs med=67.13µs max=9.68ms   p(90)=99.14µs  p(95)=112.14µs p(99.9)=565.27µs
     http_req_sending...............: avg=23.97µs min=4.48µs  med=12.71µs max=116.3ms  p(90)=18.51µs  p(95)=20.23µs  p(99.9)=516.48µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=94.63ms min=3.9ms   med=93.96ms max=298.71ms p(90)=116.92ms p(95)=123.83ms p(99.9)=155.75ms
     http_reqs......................: 63208   524.358802/s
     iteration_duration.............: avg=95.1ms  min=18.43ms med=94.3ms  max=317.88ms p(90)=117.24ms p(95)=124.17ms p(99.9)=156.99ms
     iterations.....................: 63108   523.529225/s
     success_rate...................: 100.00% ✓ 63108      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 105105     ✗ 0    
     data_received..................: 3.1 GB  25 MB/s
     data_sent......................: 42 MB   349 kB/s
     http_req_blocked...............: avg=4.76µs   min=1.15µs  med=3.17µs   max=4.37ms   p(90)=4.51µs   p(95)=5.08µs   p(99.9)=398.08µs
     http_req_connecting............: avg=1.3µs    min=0s      med=0s       max=2.85ms   p(90)=0s       p(95)=0s       p(99.9)=349.79µs
     http_req_duration..............: avg=170.63ms min=5.28ms  med=152.16ms max=877.01ms p(90)=196.15ms p(95)=222.37ms p(99.9)=727.42ms
       { expected_response:true }...: avg=170.63ms min=5.28ms  med=152.16ms max=877.01ms p(90)=196.15ms p(95)=222.37ms p(99.9)=727.42ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 35135
     http_req_receiving.............: avg=88.76µs  min=33.02µs med=80.42µs  max=79.79ms  p(90)=109.55µs p(95)=120.54µs p(99.9)=569.82µs
     http_req_sending...............: avg=25.05µs  min=5.36µs  med=15.64µs  max=69.76ms  p(90)=20µs     p(95)=21.69µs  p(99.9)=469.94µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=170.52ms min=5.16ms  med=152.05ms max=876.88ms p(90)=196.05ms p(95)=222.27ms p(99.9)=727.28ms
     http_reqs......................: 35135   290.657147/s
     iteration_duration.............: avg=171.36ms min=39.25ms med=152.46ms max=877.28ms p(90)=196.51ms p(95)=222.96ms p(99.9)=727.85ms
     iterations.....................: 35035   289.829889/s
     success_rate...................: 100.00% ✓ 35035      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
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

     checks.........................: 100.00% ✓ 100356     ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   333 kB/s
     http_req_blocked...............: avg=5.82µs   min=1.15µs  med=2.84µs   max=4.12ms   p(90)=4.1µs    p(95)=4.6µs    p(99.9)=1.28ms  
     http_req_connecting............: avg=2.8µs    min=0s      med=0s       max=4.08ms   p(90)=0s       p(95)=0s       p(99.9)=1.22ms  
     http_req_duration..............: avg=178.67ms min=7.28ms  med=178.28ms max=340.86ms p(90)=214.66ms p(95)=221.07ms p(99.9)=286.96ms
       { expected_response:true }...: avg=178.67ms min=7.28ms  med=178.28ms max=340.86ms p(90)=214.66ms p(95)=221.07ms p(99.9)=286.96ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33552
     http_req_receiving.............: avg=86.51µs  min=30.72µs med=81.98µs  max=77.9ms   p(90)=110.48µs p(95)=120.05µs p(99.9)=501.87µs
     http_req_sending...............: avg=24.25µs  min=5.08µs  med=15.46µs  max=55.89ms  p(90)=19.36µs  p(95)=21.1µs   p(99.9)=471.9µs 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=178.56ms min=7.19ms  med=178.18ms max=340.25ms p(90)=214.55ms p(95)=220.97ms p(99.9)=286.76ms
     http_reqs......................: 33552   277.471209/s
     iteration_duration.............: avg=179.46ms min=35.27ms med=178.59ms max=349.25ms p(90)=214.95ms p(95)=221.35ms p(99.9)=290.41ms
     iterations.....................: 33452   276.644221/s
     success_rate...................: 100.00% ✓ 33452      ✗ 0    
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

