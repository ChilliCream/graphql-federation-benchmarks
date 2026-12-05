## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-fed-aot-11 | 16.8.0 | 6,110 | 6,134 | 6,105 | 0.2% | 94 MB | 15.8 KB |  |
| nitro-router | 16.8.0-rc.1 | 6,077 | 6,117 | 6,064 | 0.4% | 114 MB | 19.2 KB |  |
| fusion-fed-net-11 | 16.8.0 | 6,044 | 6,115 | 6,000 | 0.7% | 344 MB | 58.3 KB |  |
| fusion-net-11 | 16.8.0 | 5,999 | 6,074 | 5,980 | 0.6% | 342 MB | 58.5 KB |  |
| nitro-router-fed | 16.8.0-rc.1 | 5,958 | 5,989 | 5,881 | 0.8% | 113 MB | 19.5 KB |  |
| fusion-aot-11 | 16.8.0 | 5,887 | 5,948 | 5,869 | 0.5% | 86 MB | 14.9 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,489 | 5,501 | 5,480 | 0.1% | 2,307 MB | 430.5 KB |  |
| hive-router | v0.3.21 | 5,444 | 5,479 | 5,426 | 0.4% | 87 MB | 16.3 KB |  |
| hive-router-nightly | v0.3.26-nightly.839faefe | 5,323 | 5,337 | 5,289 | 0.3% | 87 MB | 16.7 KB |  |
| grafbase | 0.53.5 | 1,935 | 1,970 | 1,908 | 1.4% | 98 MB | 51.9 KB |  |
| caliban | 3.2.1 | 1,689 | 1,702 | 1,663 | 1.2% | 5,677 MB | 3,441.7 KB |  |
| cosmo | 0.378.1 | 1,529 | 1,531 | 1,527 | 0.1% | 169 MB | 113.0 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 619 | 620 | 618 | 0.1% | 2,608 MB | 4,313.9 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.5042ca49 | 565 | 565 | 549 | 1.5% | 192 MB | 347.9 KB |  |
| apollo-router | v2.19.1 | 525 | 527 | 523 | 0.3% | 172 MB | 335.8 KB |  |
| hive-gateway | 2.15.10 | 297 | 298 | 296 | 0.3% | 3,266 MB | 11,259.4 KB |  |
| apollo-gateway | 2.14.4 | 274 | 275 | 272 | 0.4% | 2,164 MB | 8,086.4 KB |  |


### Details

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2201157     ✗ 0     
     data_received..................: 64 GB   535 MB/s
     data_sent......................: 882 MB  7.3 MB/s
     http_req_blocked...............: avg=2.44µs  min=811ns    med=1.91µs  max=7.24ms   p(90)=2.82µs  p(95)=3.36µs   p(99.9)=26.1µs 
     http_req_connecting............: avg=164ns   min=0s       med=0s      max=4.27ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=7.97ms  min=641.01µs med=7.04ms  max=254.15ms p(90)=13.53ms p(95)=16.6ms   p(99.9)=29.05ms
       { expected_response:true }...: avg=7.97ms  min=641.01µs med=7.04ms  max=254.15ms p(90)=13.53ms p(95)=16.6ms   p(99.9)=29.05ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 733819
     http_req_receiving.............: avg=103.9µs min=20.68µs  med=46.54µs max=144.92ms p(90)=82.63µs p(95)=176.62µs p(99.9)=8.19ms 
     http_req_sending...............: avg=44.87µs min=4.21µs   med=7.94µs  max=85.04ms  p(90)=12.58µs p(95)=88.03µs  p(99.9)=5.91ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.82ms  min=600.46µs med=6.93ms  max=253.81ms p(90)=13.25ms p(95)=16.26ms  p(99.9)=28.4ms 
     http_reqs......................: 733819  6110.632441/s
     iteration_duration.............: avg=8.16ms  min=919.41µs med=7.23ms  max=351.73ms p(90)=13.74ms p(95)=16.82ms  p(99.9)=29.48ms
     iterations.....................: 733719  6109.799724/s
     success_rate...................: 100.00% ✓ 733719      ✗ 0     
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

     checks.........................: 100.00% ✓ 2189301     ✗ 0     
     data_received..................: 64 GB   532 MB/s
     data_sent......................: 877 MB  7.3 MB/s
     http_req_blocked...............: avg=2.38µs  min=721ns    med=1.85µs  max=13.1ms   p(90)=2.84µs  p(95)=3.38µs   p(99.9)=26.87µs
     http_req_connecting............: avg=105ns   min=0s       med=0s      max=3.48ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.01ms  min=648.09µs med=7.07ms  max=267.91ms p(90)=13.5ms  p(95)=16.79ms  p(99.9)=29.33ms
       { expected_response:true }...: avg=8.01ms  min=648.09µs med=7.07ms  max=267.91ms p(90)=13.5ms  p(95)=16.79ms  p(99.9)=29.33ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 729867
     http_req_receiving.............: avg=97.59µs min=24.35µs  med=44.64µs max=63.74ms  p(90)=80.41µs p(95)=175.33µs p(99.9)=7.36ms 
     http_req_sending...............: avg=42.3µs  min=4.11µs   med=7.76µs  max=115.52ms p(90)=12.48µs p(95)=90.93µs  p(99.9)=5.28ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.87ms  min=596.16µs med=6.96ms  max=267.04ms p(90)=13.24ms p(95)=16.48ms  p(99.9)=28.75ms
     http_reqs......................: 729867  6077.543833/s
     iteration_duration.............: avg=8.21ms  min=864.38µs med=7.25ms  max=315.48ms p(90)=13.72ms p(95)=17.01ms  p(99.9)=29.74ms
     iterations.....................: 729767  6076.711141/s
     success_rate...................: 100.00% ✓ 729767      ✗ 0     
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

     checks.........................: 100.00% ✓ 2177196     ✗ 0     
     data_received..................: 64 GB   529 MB/s
     data_sent......................: 873 MB  7.3 MB/s
     http_req_blocked...............: avg=3.07µs   min=811ns    med=2.18µs  max=49.23ms  p(90)=3.24µs  p(95)=3.81µs   p(99.9)=30.61µs
     http_req_connecting............: avg=427ns    min=0s       med=0s      max=48.88ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.05ms   min=625.31µs med=7.13ms  max=296.05ms p(90)=13.9ms  p(95)=16.77ms  p(99.9)=29.06ms
       { expected_response:true }...: avg=8.05ms   min=625.31µs med=7.13ms  max=296.05ms p(90)=13.9ms  p(95)=16.77ms  p(99.9)=29.06ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 725832
     http_req_receiving.............: avg=115.98µs min=24.39µs  med=47.39µs max=194.93ms p(90)=85.64µs p(95)=184.74µs p(99.9)=9.09ms 
     http_req_sending...............: avg=49.32µs  min=4.37µs   med=8.36µs  max=209.31ms p(90)=13.16µs p(95)=91µs     p(99.9)=6.82ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.89ms   min=566.49µs med=7.01ms  max=152ms    p(90)=13.6ms  p(95)=16.41ms  p(99.9)=28.29ms
     http_reqs......................: 725832  6044.248015/s
     iteration_duration.............: avg=8.25ms   min=882.8µs  med=7.32ms  max=310.07ms p(90)=14.11ms p(95)=16.99ms  p(99.9)=29.48ms
     iterations.....................: 725732  6043.415282/s
     success_rate...................: 100.00% ✓ 725732      ✗ 0     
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

     checks.........................: 100.00% ✓ 2160930     ✗ 0     
     data_received..................: 63 GB   525 MB/s
     data_sent......................: 866 MB  7.2 MB/s
     http_req_blocked...............: avg=3.55µs   min=921ns    med=2.31µs  max=32.62ms  p(90)=3.35µs  p(95)=3.94µs   p(99.9)=28.99µs
     http_req_connecting............: avg=801ns    min=0s       med=0s      max=32.5ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.11ms   min=610.31µs med=7.17ms  max=263.79ms p(90)=13.98ms p(95)=16.97ms  p(99.9)=29.97ms
       { expected_response:true }...: avg=8.11ms   min=610.31µs med=7.17ms  max=263.79ms p(90)=13.98ms p(95)=16.97ms  p(99.9)=29.97ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 720410
     http_req_receiving.............: avg=113.31µs min=24.01µs  med=47.68µs max=51.58ms  p(90)=83.76µs p(95)=185.33µs p(99.9)=9.04ms 
     http_req_sending...............: avg=50.21µs  min=4.4µs    med=8.47µs  max=160.06ms p(90)=13.22µs p(95)=91.02µs  p(99.9)=6.52ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.95ms   min=560.43µs med=7.05ms  max=207.11ms p(90)=13.69ms p(95)=16.61ms  p(99.9)=29.14ms
     http_reqs......................: 720410  5999.302004/s
     iteration_duration.............: avg=8.32ms   min=826.16µs med=7.36ms  max=345.52ms p(90)=14.2ms  p(95)=17.21ms  p(99.9)=30.31ms
     iterations.....................: 720310  5998.469242/s
     success_rate...................: 100.00% ✓ 720310      ✗ 0     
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

     checks.........................: 100.00% ✓ 2146308     ✗ 0     
     data_received..................: 63 GB   521 MB/s
     data_sent......................: 860 MB  7.2 MB/s
     http_req_blocked...............: avg=2.53µs   min=771ns    med=1.98µs  max=6.65ms   p(90)=3.05µs  p(95)=3.64µs   p(99.9)=28.75µs
     http_req_connecting............: avg=130ns    min=0s       med=0s      max=3.99ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.18ms   min=654.11µs med=7.22ms  max=277.05ms p(90)=13.7ms  p(95)=17ms     p(99.9)=29.82ms
       { expected_response:true }...: avg=8.18ms   min=654.11µs med=7.22ms  max=277.05ms p(90)=13.7ms  p(95)=17ms     p(99.9)=29.82ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 715536
     http_req_receiving.............: avg=100.82µs min=25.81µs  med=46.54µs max=200.21ms p(90)=83.85µs p(95)=181.06µs p(99.9)=7.24ms 
     http_req_sending...............: avg=43.36µs  min=4.2µs    med=7.99µs  max=184.42ms p(90)=12.85µs p(95)=93.12µs  p(99.9)=5.46ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.03ms   min=608.75µs med=7.11ms  max=256.16ms p(90)=13.43ms p(95)=16.69ms  p(99.9)=29.26ms
     http_reqs......................: 715536  5958.033613/s
     iteration_duration.............: avg=8.37ms   min=895.5µs  med=7.41ms  max=286.85ms p(90)=13.91ms p(95)=17.23ms  p(99.9)=30.12ms
     iterations.....................: 715436  5957.200946/s
     success_rate...................: 100.00% ✓ 715436      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.0)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2120892     ✗ 0     
     data_received..................: 62 GB   515 MB/s
     data_sent......................: 850 MB  7.1 MB/s
     http_req_blocked...............: avg=2.84µs  min=922ns    med=2.26µs  max=13.89ms  p(90)=3.33µs  p(95)=3.92µs   p(99.9)=30.3µs 
     http_req_connecting............: avg=139ns   min=0s       med=0s      max=4.1ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.27ms  min=621.6µs  med=7.3ms   max=269.27ms p(90)=14ms    p(95)=17.31ms  p(99.9)=30.03ms
       { expected_response:true }...: avg=8.27ms  min=621.6µs  med=7.3ms   max=269.27ms p(90)=14ms    p(95)=17.31ms  p(99.9)=30.03ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 707064
     http_req_receiving.............: avg=102.3µs min=25.66µs  med=46.82µs max=56.19ms  p(90)=85.02µs p(95)=187.19µs p(99.9)=7.34ms 
     http_req_sending...............: avg=46.16µs min=4.25µs   med=8.31µs  max=201.16ms p(90)=13.3µs  p(95)=94.97µs  p(99.9)=5.85ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.13ms  min=580.41µs med=7.19ms  max=248.05ms p(90)=13.74ms p(95)=16.99ms  p(99.9)=29.51ms
     http_reqs......................: 707064  5887.748791/s
     iteration_duration.............: avg=8.47ms  min=891.52µs med=7.49ms  max=296.77ms p(90)=14.22ms p(95)=17.54ms  p(99.9)=30.37ms
     iterations.....................: 706964  5886.916087/s
     success_rate...................: 100.00% ✓ 706964      ✗ 0     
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

     checks.........................: 100.00% ✓ 1977480     ✗ 0     
     data_received..................: 58 GB   480 MB/s
     data_sent......................: 792 MB  6.6 MB/s
     http_req_blocked...............: avg=2.5µs    min=792ns    med=1.94µs  max=7.17ms   p(90)=3.05µs  p(95)=3.63µs   p(99.9)=27.09µs
     http_req_connecting............: avg=132ns    min=0s       med=0s      max=3.46ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.89ms   min=648.75µs med=7.87ms  max=283.85ms p(90)=14.57ms p(95)=17.95ms  p(99.9)=30.73ms
       { expected_response:true }...: avg=8.89ms   min=648.75µs med=7.87ms  max=283.85ms p(90)=14.57ms p(95)=17.95ms  p(99.9)=30.73ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 659260
     http_req_receiving.............: avg=101.97µs min=24.74µs  med=46.14µs max=222.22ms p(90)=85.18µs p(95)=195.17µs p(99.9)=6.74ms 
     http_req_sending...............: avg=43.06µs  min=4.23µs   med=8.32µs  max=207.63ms p(90)=13.87µs p(95)=100.72µs p(99.9)=5.08ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.75ms   min=597.4µs  med=7.74ms  max=266.57ms p(90)=14.3ms  p(95)=17.65ms  p(99.9)=30.28ms
     http_reqs......................: 659260  5489.218571/s
     iteration_duration.............: avg=9.09ms   min=1.06ms   med=8.06ms  max=302.22ms p(90)=14.78ms p(95)=18.17ms  p(99.9)=31ms   
     iterations.....................: 659160  5488.385938/s
     success_rate...................: 100.00% ✓ 659160      ✗ 0     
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

     checks.........................: 100.00% ✓ 1961469     ✗ 0     
     data_received..................: 57 GB   476 MB/s
     data_sent......................: 786 MB  6.5 MB/s
     http_req_blocked...............: avg=4.07µs   min=942ns    med=2.39µs  max=264.05ms p(90)=3.73µs  p(95)=4.44µs   p(99.9)=33.93µs
     http_req_connecting............: avg=1.15µs   min=0s       med=0s      max=264.02ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.96ms   min=735.29µs med=7.95ms  max=272.4ms  p(90)=14.17ms p(95)=17.9ms   p(99.9)=30.15ms
       { expected_response:true }...: avg=8.96ms   min=735.29µs med=7.95ms  max=272.4ms  p(90)=14.17ms p(95)=17.9ms   p(99.9)=30.15ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 653923
     http_req_receiving.............: avg=103.64µs min=25.13µs  med=48.04µs max=103.37ms p(90)=93.16µs p(95)=200.56µs p(99.9)=7.61ms 
     http_req_sending...............: avg=45.7µs   min=4.52µs   med=8.73µs  max=99.87ms  p(90)=15.05µs p(95)=105.86µs p(99.9)=5.4ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.81ms   min=672.78µs med=7.85ms  max=270.16ms p(90)=13.87ms p(95)=17.56ms  p(99.9)=29.27ms
     http_reqs......................: 653923  5444.798443/s
     iteration_duration.............: avg=9.16ms   min=1.1ms    med=8.14ms  max=302.63ms p(90)=14.4ms  p(95)=18.14ms  p(99.9)=30.47ms
     iterations.....................: 653823  5443.965807/s
     success_rate...................: 100.00% ✓ 653823      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1917966     ✗ 0     
     data_received..................: 56 GB   466 MB/s
     data_sent......................: 769 MB  6.4 MB/s
     http_req_blocked...............: avg=3.16µs  min=811ns    med=1.94µs  max=70.27ms  p(90)=3.03µs  p(95)=3.61µs   p(99.9)=28.68µs
     http_req_connecting............: avg=788ns   min=0s       med=0s      max=70.11ms  p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.18ms  min=768.26µs med=8.41ms  max=257.69ms p(90)=13.76ms p(95)=17.06ms  p(99.9)=28.16ms
       { expected_response:true }...: avg=9.18ms  min=768.26µs med=8.41ms  max=257.69ms p(90)=13.76ms p(95)=17.06ms  p(99.9)=28.16ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 639422
     http_req_receiving.............: avg=90.67µs min=25.31µs  med=47.14µs max=136.02ms p(90)=87.03µs p(95)=186.84µs p(99.9)=5.92ms 
     http_req_sending...............: avg=42.2µs  min=4.51µs   med=8.16µs  max=135.93ms p(90)=13.79µs p(95)=99.48µs  p(99.9)=4.78ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=9.04ms  min=693.18µs med=8.32ms  max=257.4ms  p(90)=13.51ms p(95)=16.78ms  p(99.9)=27.55ms
     http_reqs......................: 639422  5323.93617/s
     iteration_duration.............: avg=9.37ms  min=1.1ms    med=8.59ms  max=283.49ms p(90)=13.98ms p(95)=17.28ms  p(99.9)=28.48ms
     iterations.....................: 639322  5323.103553/s
     success_rate...................: 100.00% ✓ 639322      ✗ 0     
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

     checks.........................: 100.00% ✓ 697647      ✗ 0     
     data_received..................: 20 GB   170 MB/s
     data_sent......................: 280 MB  2.3 MB/s
     http_req_blocked...............: avg=3.2µs   min=851ns   med=2.4µs   max=3.56ms   p(90)=4.22µs   p(95)=5.15µs   p(99.9)=38.92µs
     http_req_connecting............: avg=379ns   min=0s      med=0s      max=3.52ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=25.56ms min=1.6ms   med=25.34ms max=295.32ms p(90)=30.43ms  p(95)=32.07ms  p(99.9)=41ms   
       { expected_response:true }...: avg=25.56ms min=1.6ms   med=25.34ms max=295.32ms p(90)=30.43ms  p(95)=32.07ms  p(99.9)=41ms   
     http_req_failed................: 0.00%   ✓ 0           ✗ 232649
     http_req_receiving.............: avg=78.95µs min=27.82µs med=60.89µs max=101.03ms p(90)=109.02µs p(95)=139.83µs p(99.9)=1.1ms  
     http_req_sending...............: avg=31.09µs min=4.61µs  med=10.53µs max=217.76ms p(90)=19.81µs  p(95)=30.32µs  p(99.9)=1.06ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=25.45ms min=1.55ms  med=25.24ms max=277.69ms p(90)=30.32ms  p(95)=31.95ms  p(99.9)=40.74ms
     http_reqs......................: 232649  1935.107352/s
     iteration_duration.............: avg=25.79ms min=7.11ms  med=25.55ms max=315ms    p(90)=30.64ms  p(95)=32.28ms  p(99.9)=41.23ms
     iterations.....................: 232549  1934.27558/s
     success_rate...................: 100.00% ✓ 232549      ✗ 0     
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

     checks.........................: 100.00% ✓ 609060      ✗ 0     
     data_received..................: 18 GB   148 MB/s
     data_sent......................: 244 MB  2.0 MB/s
     http_req_blocked...............: avg=3.32µs  min=982ns   med=2.62µs  max=3.4ms    p(90)=4.1µs   p(95)=4.79µs   p(99.9)=37.47µs 
     http_req_connecting............: avg=414ns   min=0s      med=0s      max=3.37ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=29.32ms min=1.84ms  med=28.48ms max=298.06ms p(90)=41.69ms p(95)=46.03ms  p(99.9)=68.81ms 
       { expected_response:true }...: avg=29.32ms min=1.84ms  med=28.48ms max=298.06ms p(90)=41.69ms p(95)=46.03ms  p(99.9)=68.81ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 203120
     http_req_receiving.............: avg=69.07µs min=26.15µs med=56.76µs max=84.71ms  p(90)=91.4µs  p(95)=106.43µs p(99.9)=822.1µs 
     http_req_sending...............: avg=22.63µs min=4.66µs  med=11.21µs max=126.25ms p(90)=16.71µs p(95)=20.61µs  p(99.9)=808.51µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=29.23ms min=1.75ms  med=28.4ms  max=291.97ms p(90)=41.6ms  p(95)=45.94ms  p(99.9)=68.47ms 
     http_reqs......................: 203120  1689.340846/s
     iteration_duration.............: avg=29.54ms min=5.36ms  med=28.68ms max=309.57ms p(90)=41.89ms p(95)=46.23ms  p(99.9)=69.24ms 
     iterations.....................: 203020  1688.50915/s
     success_rate...................: 100.00% ✓ 203020      ✗ 0     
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

     checks.........................: 100.00% ✓ 551361      ✗ 0     
     data_received..................: 16 GB   134 MB/s
     data_sent......................: 221 MB  1.8 MB/s
     http_req_blocked...............: avg=3.91µs  min=912ns   med=2.14µs  max=8.26ms   p(90)=3.56µs  p(95)=4.21µs   p(99.9)=29.61µs 
     http_req_connecting............: avg=1.44µs  min=0s      med=0s      max=8.22ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.42ms min=1.85ms  med=31.56ms max=275.67ms p(90)=47.38ms p(95)=52.4ms   p(99.9)=75.71ms 
       { expected_response:true }...: avg=32.42ms min=1.85ms  med=31.56ms max=275.67ms p(90)=47.38ms p(95)=52.4ms   p(99.9)=75.71ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 183887
     http_req_receiving.............: avg=66.92µs min=25.37µs med=57.2µs  max=25.24ms  p(90)=92.44µs p(95)=107.03µs p(99.9)=677.13µs
     http_req_sending...............: avg=20.74µs min=4.4µs   med=9.67µs  max=177.99ms p(90)=15.58µs p(95)=19.19µs  p(99.9)=766.9µs 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.33ms min=1.77ms  med=31.46ms max=274.34ms p(90)=47.3ms  p(95)=52.31ms  p(99.9)=75.36ms 
     http_reqs......................: 183887  1529.28224/s
     iteration_duration.............: avg=32.63ms min=3.74ms  med=31.75ms max=294.41ms p(90)=47.56ms p(95)=52.6ms   p(99.9)=76.09ms 
     iterations.....................: 183787  1528.450598/s
     success_rate...................: 100.00% ✓ 183787      ✗ 0     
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

     checks.........................: 100.00% ✓ 223575     ✗ 0    
     data_received..................: 6.5 GB  54 MB/s
     data_sent......................: 90 MB   744 kB/s
     http_req_blocked...............: avg=4.28µs  min=1.17µs  med=2.76µs  max=4.08ms   p(90)=4.1µs    p(95)=4.69µs   p(99.9)=43.66µs 
     http_req_connecting............: avg=1.27µs  min=0s      med=0s      max=4.04ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=80.19ms min=3.22ms  med=78.43ms max=366.43ms p(90)=100.91ms p(95)=112.26ms p(99.9)=207.32ms
       { expected_response:true }...: avg=80.19ms min=3.22ms  med=78.43ms max=366.43ms p(90)=100.91ms p(95)=112.26ms p(99.9)=207.32ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 74625
     http_req_receiving.............: avg=75.58µs min=30.06µs med=67.53µs max=24.34ms  p(90)=100.49µs p(95)=112.53µs p(99.9)=584.03µs
     http_req_sending...............: avg=20.38µs min=5.07µs  med=12.91µs max=83ms     p(90)=18.29µs  p(95)=20.23µs  p(99.9)=568.09µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=80.1ms  min=3.17ms  med=78.34ms max=366.32ms p(90)=100.81ms p(95)=112.16ms p(99.9)=207.22ms
     http_reqs......................: 74625   619.585043/s
     iteration_duration.............: avg=80.52ms min=19.18ms med=78.67ms max=378.05ms p(90)=101.13ms p(95)=112.53ms p(99.9)=207.8ms 
     iterations.....................: 74525   618.754779/s
     success_rate...................: 100.00% ✓ 74525      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.5042ca49)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 204237     ✗ 0    
     data_received..................: 6.0 GB  50 MB/s
     data_sent......................: 82 MB   679 kB/s
     http_req_blocked...............: avg=5.52µs  min=1.19µs  med=3.17µs  max=6.45ms   p(90)=4.66µs   p(95)=5.26µs   p(99.9)=46.61µs 
     http_req_connecting............: avg=1.97µs  min=0s      med=0s      max=6.37ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=87.76ms min=4.01ms  med=87.11ms max=303.1ms  p(90)=109.01ms p(95)=115.65ms p(99.9)=146ms   
       { expected_response:true }...: avg=87.76ms min=4.01ms  med=87.11ms max=303.1ms  p(90)=109.01ms p(95)=115.65ms p(99.9)=146ms   
     http_req_failed................: 0.00%   ✓ 0          ✗ 68179
     http_req_receiving.............: avg=76.46µs min=27.48µs med=70.48µs max=31.93ms  p(90)=101.86µs p(95)=114.3µs  p(99.9)=538.19µs
     http_req_sending...............: avg=25.48µs min=5.21µs  med=14.17µs max=181.07ms p(90)=19.51µs  p(95)=21.49µs  p(99.9)=564.62µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=87.65ms min=3.95ms  med=87.01ms max=302.59ms p(90)=108.92ms p(95)=115.54ms p(99.9)=145.65ms
     http_reqs......................: 68179   565.631171/s
     iteration_duration.............: avg=88.13ms min=11.61ms med=87.37ms max=314.09ms p(90)=109.25ms p(95)=115.92ms p(99.9)=147.08ms
     iterations.....................: 68079   564.801544/s
     success_rate...................: 100.00% ✓ 68079      ✗ 0    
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

     checks.........................: 100.00% ✓ 189858     ✗ 0    
     data_received..................: 5.5 GB  46 MB/s
     data_sent......................: 76 MB   632 kB/s
     http_req_blocked...............: avg=4.31µs  min=1µs     med=2.62µs  max=3.76ms   p(90)=4.06µs   p(95)=4.57µs   p(99.9)=48.13µs 
     http_req_connecting............: avg=1.46µs  min=0s      med=0s      max=3.72ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=94.45ms min=4.12ms  med=93.75ms max=323.62ms p(90)=116.38ms p(95)=123.22ms p(99.9)=155.92ms
       { expected_response:true }...: avg=94.45ms min=4.12ms  med=93.75ms max=323.62ms p(90)=116.38ms p(95)=123.22ms p(99.9)=155.92ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 63386
     http_req_receiving.............: avg=78.2µs  min=27.38µs med=68.57µs max=161.89ms p(90)=100.29µs p(95)=113.05µs p(99.9)=573.31µs
     http_req_sending...............: avg=23.04µs min=4.97µs  med=13.09µs max=112.94ms p(90)=19.02µs  p(95)=20.78µs  p(99.9)=508.14µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=94.34ms min=4.05ms  med=93.66ms max=323.41ms p(90)=116.27ms p(95)=123.12ms p(99.9)=155.6ms 
     http_reqs......................: 63386   525.863629/s
     iteration_duration.............: avg=94.82ms min=26.97ms med=93.99ms max=336.76ms p(90)=116.61ms p(95)=123.47ms p(99.9)=156.74ms
     iterations.....................: 63286   525.034008/s
     success_rate...................: 100.00% ✓ 63286      ✗ 0    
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

     checks.........................: 100.00% ✓ 107361     ✗ 0    
     data_received..................: 3.1 GB  26 MB/s
     data_sent......................: 43 MB   357 kB/s
     http_req_blocked...............: avg=4.49µs   min=1.12µs  med=2.91µs   max=2.6ms    p(90)=4.14µs   p(95)=4.63µs   p(99.9)=458.01µs
     http_req_connecting............: avg=1.43µs   min=0s      med=0s       max=2.57ms   p(90)=0s       p(95)=0s       p(99.9)=434.38µs
     http_req_duration..............: avg=167.02ms min=5.25ms  med=150.38ms max=822.6ms  p(90)=195.41ms p(95)=221.14ms p(99.9)=734.77ms
       { expected_response:true }...: avg=167.02ms min=5.25ms  med=150.38ms max=822.6ms  p(90)=195.41ms p(95)=221.14ms p(99.9)=734.77ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 35887
     http_req_receiving.............: avg=85.1µs   min=29.51µs med=81.78µs  max=25ms     p(90)=111.32µs p(95)=121.98µs p(99.9)=555µs   
     http_req_sending...............: avg=21.42µs  min=5.26µs  med=15.87µs  max=48.39ms  p(90)=19.93µs  p(95)=21.51µs  p(99.9)=593.98µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=166.91ms min=5.16ms  med=150.27ms max=822.48ms p(90)=195.32ms p(95)=221.08ms p(99.9)=734.7ms 
     http_reqs......................: 35887   297.142056/s
     iteration_duration.............: avg=167.73ms min=45.59ms med=150.68ms max=822.87ms p(90)=195.77ms p(95)=221.75ms p(99.9)=735ms   
     iterations.....................: 35787   296.314063/s
     success_rate...................: 100.00% ✓ 35787      ✗ 0    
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

     checks.........................: 100.00% ✓ 99156      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   329 kB/s
     http_req_blocked...............: avg=6.12µs   min=1.25µs  med=3.29µs   max=3.54ms   p(90)=4.59µs   p(95)=5.15µs   p(99.9)=1.2ms   
     http_req_connecting............: avg=2.61µs   min=0s      med=0s       max=3.5ms    p(90)=0s       p(95)=0s       p(99.9)=1.18ms  
     http_req_duration..............: avg=180.84ms min=7.35ms  med=179.81ms max=385.33ms p(90)=191.42ms p(95)=196.36ms p(99.9)=261.26ms
       { expected_response:true }...: avg=180.84ms min=7.35ms  med=179.81ms max=385.33ms p(90)=191.42ms p(95)=196.36ms p(99.9)=261.26ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33152
     http_req_receiving.............: avg=86.79µs  min=35.36µs med=81.79µs  max=23.61ms  p(90)=111.12µs p(95)=121.32µs p(99.9)=415.37µs
     http_req_sending...............: avg=27.66µs  min=5.41µs  med=16.53µs  max=59.56ms  p(90)=20.82µs  p(95)=22.6µs   p(99.9)=499.5µs 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=180.72ms min=7.28ms  med=179.71ms max=377.19ms p(90)=191.32ms p(95)=196.24ms p(99.9)=261.18ms
     http_reqs......................: 33152   274.121109/s
     iteration_duration.............: avg=181.63ms min=29.67ms med=180.1ms  max=393.8ms  p(90)=191.69ms p(95)=196.64ms p(99.9)=262.98ms
     iterations.....................: 33052   273.294247/s
     success_rate...................: 100.00% ✓ 33052      ✗ 0    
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

