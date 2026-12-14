## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| nitro-router-fed | 16.8.2 | 5,109 | 5,135 | 5,094 | 0.3% | 130 MB | 26.1 KB |  |
| fusion-aot-11 | 16.8.2 | 5,085 | 5,097 | 4,972 | 1.1% | 104 MB | 21.0 KB |  |
| nitro-router | 16.8.2 | 5,064 | 5,078 | 4,952 | 1.2% | 140 MB | 28.3 KB |  |
| fusion-net-11 | 16.8.2 | 5,024 | 5,148 | 4,995 | 1.2% | 349 MB | 71.0 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 4,999 | 5,117 | 4,990 | 1.1% | 100 MB | 20.4 KB |  |
| fusion-fed-net-11 | 16.8.2 | 4,987 | 5,018 | 4,978 | 0.4% | 357 MB | 73.4 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,851 | 4,865 | 4,730 | 1.2% | 2,282 MB | 481.6 KB |  |
| hive-router | v0.3.27 | 4,714 | 4,726 | 4,638 | 0.8% | 126 MB | 27.3 KB |  |
| hive-router-nightly | v0.3.27-nightly.4301bc25 | 4,649 | 4,756 | 4,625 | 1.1% | 120 MB | 26.4 KB |  |
| caliban | 3.2.1 | 1,544 | 1,545 | 1,541 | 0.1% | 11,381 MB | 7,548.3 KB |  |
| cosmo | 0.382.0 | 1,391 | 1,394 | 1,387 | 0.2% | 555 MB | 408.3 KB |  |
| hive-gateway-router-runtime | 3.1.0 | 1,003 | 1,007 | 999 | 0.3% | 2,416 MB | 2,466.1 KB |  |
| hive-gateway | 3.1.0 | 334 | 336 | 331 | 0.6% | 3,097 MB | 9,496.5 KB |  |
| apollo-gateway | 2.14.5 | 245 | 247 | 245 | 0.4% | 2,383 MB | 9,958.3 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (584 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.af8eb9af | — | — | — | — | — | — | non-compatible response (5539 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (267333 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 928557      ✗ 0     
     data_received..................: 27 GB   447 MB/s
     data_sent......................: 373 MB  6.1 MB/s
     http_req_blocked...............: avg=71.66µs  min=771ns    med=2.06µs  max=164.61ms p(90)=3.56µs  p(95)=4.6µs    p(99.9)=27.1ms  
     http_req_connecting............: avg=68.22µs  min=0s       med=0s      max=164.52ms p(90)=0s      p(95)=0s       p(99.9)=26.89ms 
     http_req_duration..............: avg=43.36ms  min=594.11µs med=36.88ms max=325.12ms p(90)=89.81ms p(95)=111.25ms p(99.9)=166.76ms
       { expected_response:true }...: avg=43.36ms  min=594.11µs med=36.88ms max=325.12ms p(90)=89.81ms p(95)=111.25ms p(99.9)=166.76ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 310519
     http_req_receiving.............: avg=389.9µs  min=25.24µs  med=52.02µs max=140.63ms p(90)=191.9µs p(95)=329.29µs p(99.9)=51.06ms 
     http_req_sending...............: avg=165.26µs min=4.06µs   med=8.38µs  max=139.68ms p(90)=15.34µs p(95)=105.05µs p(99.9)=30.42ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.8ms   min=559.56µs med=36.52ms max=314.94ms p(90)=88.6ms  p(95)=109.62ms p(99.9)=159.76ms
     http_reqs......................: 310519  5109.752903/s
     iteration_duration.............: avg=46.01ms  min=961.54µs med=38.13ms max=335.46ms p(90)=97.2ms  p(95)=120.97ms p(99.9)=194.43ms
     iterations.....................: 309519  5093.297379/s
     success_rate...................: 100.00% ✓ 309519      ✗ 0     
     vus............................: 91      min=50        max=500 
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

     checks.........................: 100.00% ✓ 924012      ✗ 0     
     data_received..................: 27 GB   445 MB/s
     data_sent......................: 371 MB  6.1 MB/s
     http_req_blocked...............: avg=71.06µs  min=821ns    med=2.14µs  max=151.23ms p(90)=3.59µs   p(95)=4.64µs   p(99.9)=26.31ms 
     http_req_connecting............: avg=67.38µs  min=0s       med=0s      max=151.19ms p(90)=0s       p(95)=0s       p(99.9)=26.04ms 
     http_req_duration..............: avg=43.49ms  min=581.74µs med=37.2ms  max=247.68ms p(90)=89.91ms  p(95)=111.15ms p(99.9)=168.19ms
       { expected_response:true }...: avg=43.49ms  min=581.74µs med=37.2ms  max=247.68ms p(90)=89.91ms  p(95)=111.15ms p(99.9)=168.19ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 309004
     http_req_receiving.............: avg=393.42µs min=24.63µs  med=52.07µs max=159.6ms  p(90)=193.94µs p(95)=331.08µs p(99.9)=51.28ms 
     http_req_sending...............: avg=165.21µs min=4.02µs   med=8.51µs  max=146.89ms p(90)=15.3µs   p(95)=105.14µs p(99.9)=30.1ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.93ms  min=543.17µs med=36.79ms max=247.13ms p(90)=88.66ms  p(95)=109.78ms p(99.9)=161.07ms
     http_reqs......................: 309004  5085.643142/s
     iteration_duration.............: avg=46.24ms  min=954.42µs med=38.36ms max=375.61ms p(90)=97.07ms  p(95)=120.97ms p(99.9)=203.69ms
     iterations.....................: 308004  5069.184963/s
     success_rate...................: 100.00% ✓ 308004      ✗ 0     
     vus............................: 91      min=50        max=499 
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

     checks.........................: 100.00% ✓ 920082      ✗ 0     
     data_received..................: 27 GB   443 MB/s
     data_sent......................: 370 MB  6.1 MB/s
     http_req_blocked...............: avg=71.04µs  min=802ns    med=2.14µs  max=156.7ms  p(90)=3.6µs    p(95)=4.64µs   p(99.9)=27.32ms 
     http_req_connecting............: avg=67.86µs  min=0s       med=0s      max=156.63ms p(90)=0s       p(95)=0s       p(99.9)=27.1ms  
     http_req_duration..............: avg=43.75ms  min=594.32µs med=37.34ms max=326.62ms p(90)=90.61ms  p(95)=111.98ms p(99.9)=167.63ms
       { expected_response:true }...: avg=43.75ms  min=594.32µs med=37.34ms max=326.62ms p(90)=90.61ms  p(95)=111.98ms p(99.9)=167.63ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 307694
     http_req_receiving.............: avg=339.31µs min=24.97µs  med=51.95µs max=142.09ms p(90)=193.03µs p(95)=330.2µs  p(99.9)=45.36ms 
     http_req_sending...............: avg=164.1µs  min=3.99µs   med=8.55µs  max=131.35ms p(90)=15.35µs  p(95)=106.15µs p(99.9)=29.71ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.24ms  min=558.14µs med=36.96ms max=318.9ms  p(90)=89.41ms  p(95)=110.71ms p(99.9)=163.87ms
     http_reqs......................: 307694  5064.271384/s
     iteration_duration.............: avg=46.43ms  min=955.95µs med=38.43ms max=335.99ms p(90)=98.16ms  p(95)=121.27ms p(99.9)=201.76ms
     iterations.....................: 306694  5047.812593/s
     success_rate...................: 100.00% ✓ 306694      ✗ 0     
     vus............................: 91      min=50        max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 912612      ✗ 0     
     data_received..................: 27 GB   440 MB/s
     data_sent......................: 367 MB  6.0 MB/s
     http_req_blocked...............: avg=77.78µs  min=902ns    med=2.54µs  max=153.63ms p(90)=3.9µs    p(95)=4.98µs   p(99.9)=32.42ms 
     http_req_connecting............: avg=73.81µs  min=0s       med=0s      max=153.53ms p(90)=0s       p(95)=0s       p(99.9)=31.78ms 
     http_req_duration..............: avg=44.14ms  min=570.98µs med=38.28ms max=281.78ms p(90)=91.19ms  p(95)=110.74ms p(99.9)=166.56ms
       { expected_response:true }...: avg=44.14ms  min=570.98µs med=38.28ms max=281.78ms p(90)=91.19ms  p(95)=110.74ms p(99.9)=166.56ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 305204
     http_req_receiving.............: avg=376.74µs min=22.67µs  med=53.36µs max=136.53ms p(90)=206.21µs p(95)=342.42µs p(99.9)=48.04ms 
     http_req_sending...............: avg=176.44µs min=3.8µs    med=9.05µs  max=209.48ms p(90)=16.19µs  p(95)=110.82µs p(99.9)=30.75ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.58ms  min=525.71µs med=37.87ms max=281.29ms p(90)=89.96ms  p(95)=109.34ms p(99.9)=162.05ms
     http_reqs......................: 305204  5024.522625/s
     iteration_duration.............: avg=46.82ms  min=847.14µs med=39.37ms max=346.12ms p(90)=98.2ms   p(95)=120.38ms p(99.9)=208.89ms
     iterations.....................: 304204  5008.059791/s
     success_rate...................: 100.00% ✓ 304204      ✗ 0     
     vus............................: 92      min=50        max=499 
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

     checks.........................: 100.00% ✓ 908709      ✗ 0     
     data_received..................: 27 GB   438 MB/s
     data_sent......................: 365 MB  6.0 MB/s
     http_req_blocked...............: avg=78.06µs  min=871ns    med=2.58µs  max=166.16ms p(90)=3.96µs   p(95)=5.04µs   p(99.9)=31.09ms 
     http_req_connecting............: avg=73.85µs  min=0s       med=0s      max=166.1ms  p(90)=0s       p(95)=0s       p(99.9)=30.39ms 
     http_req_duration..............: avg=44.04ms  min=601.06µs med=37.79ms max=327.48ms p(90)=90.86ms  p(95)=111.56ms p(99.9)=168.22ms
       { expected_response:true }...: avg=44.04ms  min=601.06µs med=37.79ms max=327.48ms p(90)=90.86ms  p(95)=111.56ms p(99.9)=168.22ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 303903
     http_req_receiving.............: avg=394.35µs min=22.15µs  med=53.35µs max=143.57ms p(90)=201.11µs p(95)=342.53µs p(99.9)=49.96ms 
     http_req_sending...............: avg=177.85µs min=3.9µs    med=9.09µs  max=206.74ms p(90)=16.33µs  p(95)=112.92µs p(99.9)=32.01ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.47ms  min=561.95µs med=37.36ms max=317.44ms p(90)=89.5ms   p(95)=109.98ms p(99.9)=163.92ms
     http_reqs......................: 303903  4999.537596/s
     iteration_duration.............: avg=47.02ms  min=868.34µs med=39.1ms  max=337.92ms p(90)=99.05ms  p(95)=123.02ms p(99.9)=213.33ms
     iterations.....................: 302903  4983.086499/s
     success_rate...................: 100.00% ✓ 302903      ✗ 0     
     vus............................: 91      min=50        max=499 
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

     checks.........................: 100.00% ✓ 906117      ✗ 0     
     data_received..................: 27 GB   436 MB/s
     data_sent......................: 364 MB  6.0 MB/s
     http_req_blocked...............: avg=78.07µs  min=952ns    med=2.58µs  max=157.35ms p(90)=3.96µs   p(95)=5.02µs   p(99.9)=31.88ms 
     http_req_connecting............: avg=74.03µs  min=0s       med=0s      max=157.27ms p(90)=0s       p(95)=0s       p(99.9)=31.49ms 
     http_req_duration..............: avg=44.15ms  min=585.67µs med=37.6ms  max=302.97ms p(90)=90.97ms  p(95)=112.85ms p(99.9)=172.35ms
       { expected_response:true }...: avg=44.15ms  min=585.67µs med=37.6ms  max=302.97ms p(90)=90.97ms  p(95)=112.85ms p(99.9)=172.35ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 303039
     http_req_receiving.............: avg=407.11µs min=22.4µs   med=53.51µs max=271.76ms p(90)=200.49µs p(95)=342.27µs p(99.9)=52.57ms 
     http_req_sending...............: avg=178.04µs min=3.91µs   med=9.04µs  max=213.64ms p(90)=16.41µs  p(95)=111.04µs p(99.9)=31.59ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.57ms  min=548.81µs med=37.19ms max=289.11ms p(90)=89.64ms  p(95)=111.25ms p(99.9)=163.65ms
     http_reqs......................: 303039  4987.717723/s
     iteration_duration.............: avg=47.15ms  min=915.73µs med=39ms    max=323.83ms p(90)=99.96ms  p(95)=123.64ms p(99.9)=204.55ms
     iterations.....................: 302039  4971.258726/s
     success_rate...................: 100.00% ✓ 302039      ✗ 0     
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

     checks.........................: 100.00% ✓ 881838      ✗ 0     
     data_received..................: 26 GB   424 MB/s
     data_sent......................: 354 MB  5.8 MB/s
     http_req_blocked...............: avg=74.05µs  min=741ns    med=2.34µs  max=153.82ms p(90)=3.93µs   p(95)=5.03µs   p(99.9)=31.02ms 
     http_req_connecting............: avg=70.73µs  min=0s       med=0s      max=153.71ms p(90)=0s       p(95)=0s       p(99.9)=30.96ms 
     http_req_duration..............: avg=45.9ms   min=610.74µs med=38.97ms max=310.1ms  p(90)=95.56ms  p(95)=119.2ms  p(99.9)=178.49ms
       { expected_response:true }...: avg=45.9ms   min=610.74µs med=38.97ms max=310.1ms  p(90)=95.56ms  p(95)=119.2ms  p(99.9)=178.49ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 294946
     http_req_receiving.............: avg=362.68µs min=23.38µs  med=53.63µs max=194.48ms p(90)=201.19µs p(95)=352.28µs p(99.9)=47.39ms 
     http_req_sending...............: avg=167.74µs min=3.84µs   med=9.06µs  max=174.41ms p(90)=16.35µs  p(95)=111.77µs p(99.9)=29.65ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=45.36ms  min=574.95µs med=38.58ms max=309.92ms p(90)=94.15ms  p(95)=117.74ms p(99.9)=174.11ms
     http_reqs......................: 294946  4851.845158/s
     iteration_duration.............: avg=48.45ms  min=1.09ms   med=40.04ms max=330.21ms p(90)=102.59ms p(95)=128.74ms p(99.9)=219.68ms
     iterations.....................: 293946  4835.395214/s
     success_rate...................: 100.00% ✓ 293946      ✗ 0     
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

     checks.........................: 100.00% ✓ 858123      ✗ 0     
     data_received..................: 25 GB   412 MB/s
     data_sent......................: 345 MB  5.7 MB/s
     http_req_blocked...............: avg=62.17µs  min=782ns    med=2.04µs  max=123.33ms p(90)=3.76µs   p(95)=4.97µs   p(99.9)=21ms    
     http_req_connecting............: avg=58.96µs  min=0s       med=0s      max=121.93ms p(90)=0s       p(95)=0s       p(99.9)=20.77ms 
     http_req_duration..............: avg=47.66ms  min=709.62µs med=39.82ms max=317.25ms p(90)=101.48ms p(95)=125.55ms p(99.9)=176.11ms
       { expected_response:true }...: avg=47.66ms  min=709.62µs med=39.82ms max=317.25ms p(90)=101.48ms p(95)=125.55ms p(99.9)=176.11ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 287041
     http_req_receiving.............: avg=341.16µs min=23.41µs  med=53.14µs max=197.68ms p(90)=207.05µs p(95)=369.98µs p(99.9)=49.01ms 
     http_req_sending...............: avg=153.7µs  min=4.21µs   med=8.49µs  max=210.04ms p(90)=16.82µs  p(95)=118.98µs p(99.9)=27.72ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.16ms  min=659.98µs med=39.5ms  max=316.5ms  p(90)=100.22ms p(95)=124.22ms p(99.9)=171.54ms
     http_reqs......................: 287041  4714.313651/s
     iteration_duration.............: avg=49.8ms   min=1.15ms   med=40.85ms max=333.72ms p(90)=106.8ms  p(95)=132.58ms p(99.9)=217.67ms
     iterations.....................: 286041  4697.889817/s
     success_rate...................: 100.00% ✓ 286041      ✗ 0     
     vus............................: 52      min=0         max=499 
     vus_max........................: 500     min=500       max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.27-nightly.4301bc25)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 846420      ✗ 0     
     data_received..................: 25 GB   407 MB/s
     data_sent......................: 340 MB  5.6 MB/s
     http_req_blocked...............: avg=71.17µs  min=931ns    med=2.58µs  max=168.09ms p(90)=4.15µs   p(95)=5.36µs   p(99.9)=27.37ms 
     http_req_connecting............: avg=66.47µs  min=0s       med=0s      max=157.13ms p(90)=0s       p(95)=0s       p(99.9)=25.98ms 
     http_req_duration..............: avg=48.14ms  min=714.92µs med=40.3ms  max=284.97ms p(90)=101.5ms  p(95)=127.49ms p(99.9)=183.68ms
       { expected_response:true }...: avg=48.14ms  min=714.92µs med=40.3ms  max=284.97ms p(90)=101.5ms  p(95)=127.49ms p(99.9)=183.68ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 283140
     http_req_receiving.............: avg=357.83µs min=22.98µs  med=54.38µs max=187.86ms p(90)=213.7µs  p(95)=378.55µs p(99.9)=48.27ms 
     http_req_sending...............: avg=156.32µs min=4.11µs   med=9µs     max=93.87ms  p(90)=17.31µs  p(95)=121.97µs p(99.9)=28.2ms  
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.63ms  min=660.02µs med=39.97ms max=282.53ms p(90)=100.28ms p(95)=126.17ms p(99.9)=177.31ms
     http_reqs......................: 283140  4649.340923/s
     iteration_duration.............: avg=50.48ms  min=1.17ms   med=41.31ms max=510.64ms p(90)=107.44ms p(95)=135.77ms p(99.9)=223.18ms
     iterations.....................: 282140  4632.92028/s
     success_rate...................: 100.00% ✓ 282140      ✗ 0     
     vus............................: 52      min=0         max=499 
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

     checks.........................: 100.00% ✓ 285048      ✗ 0    
     data_received..................: 8.4 GB  135 MB/s
     data_sent......................: 115 MB  1.9 MB/s
     http_req_blocked...............: avg=5.78µs   min=1.09µs  med=2.71µs   max=23.14ms  p(90)=4.39µs   p(95)=5.31µs   p(99.9)=260.19µs
     http_req_connecting............: avg=2.44µs   min=0s      med=0s       max=23.09ms  p(90)=0s       p(95)=0s       p(99.9)=188.58µs
     http_req_duration..............: avg=148.47ms min=1.84ms  med=123.64ms max=911.94ms p(90)=310.9ms  p(95)=370.83ms p(99.9)=629.06ms
       { expected_response:true }...: avg=148.47ms min=1.84ms  med=123.64ms max=911.94ms p(90)=310.9ms  p(95)=370.83ms p(99.9)=629.06ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 96016
     http_req_receiving.............: avg=73.9µs   min=27.12µs med=55.98µs  max=138.97ms p(90)=90.86µs  p(95)=107.13µs p(99.9)=2.01ms  
     http_req_sending...............: avg=34.15µs  min=4.61µs  med=10.86µs  max=207.41ms p(90)=16.22µs  p(95)=19.8µs   p(99.9)=4.16ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=148.36ms min=1.78ms  med=123.51ms max=911.81ms p(90)=310.76ms p(95)=370.67ms p(99.9)=628.99ms
     http_reqs......................: 96016   1544.967403/s
     iteration_duration.............: avg=150.27ms min=5.55ms  med=125.54ms max=912.23ms p(90)=312.29ms p(95)=371.89ms p(99.9)=632.43ms
     iterations.....................: 95016   1528.876675/s
     success_rate...................: 100.00% ✓ 95016       ✗ 0    
     vus............................: 64      min=0         max=496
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

     checks.........................: 100.00% ✓ 256650      ✗ 0    
     data_received..................: 7.6 GB  122 MB/s
     data_sent......................: 104 MB  1.7 MB/s
     http_req_blocked...............: avg=6.59µs   min=1.01µs  med=2.61µs   max=17.98ms  p(90)=4.29µs   p(95)=5.28µs   p(99.9)=521.3µs 
     http_req_connecting............: avg=3.25µs   min=0s      med=0s       max=17.74ms  p(90)=0s       p(95)=0s       p(99.9)=440.63µs
     http_req_duration..............: avg=164.76ms min=1.8ms   med=163.66ms max=441.11ms p(90)=313.16ms p(95)=335.31ms p(99.9)=394.76ms
       { expected_response:true }...: avg=164.76ms min=1.8ms   med=163.66ms max=441.11ms p(90)=313.16ms p(95)=335.31ms p(99.9)=394.76ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 86550
     http_req_receiving.............: avg=84.25µs  min=26.33µs med=60.57µs  max=229.53ms p(90)=98.32µs  p(95)=116.06µs p(99.9)=1.7ms   
     http_req_sending...............: avg=35.95µs  min=4.41µs  med=11.02µs  max=296.02ms p(90)=17.23µs  p(95)=21.38µs  p(99.9)=3.88ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=164.64ms min=1.74ms  med=163.54ms max=441.07ms p(90)=313.04ms p(95)=335.2ms  p(99.9)=394.54ms
     http_reqs......................: 86550   1391.397648/s
     iteration_duration.............: avg=166.92ms min=4.22ms  med=166.06ms max=441.28ms p(90)=313.81ms p(95)=335.81ms p(99.9)=395.07ms
     iterations.....................: 85550   1375.321419/s
     success_rate...................: 100.00% ✓ 85550       ✗ 0    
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

     checks.........................: 100.00% ✓ 185637      ✗ 0    
     data_received..................: 5.5 GB  88 MB/s
     data_sent......................: 76 MB   1.2 MB/s
     http_req_blocked...............: avg=7.3µs    min=1.08µs  med=2.89µs   max=23.33ms  p(90)=4.65µs   p(95)=5.65µs   p(99.9)=854.83µs
     http_req_connecting............: avg=3.66µs   min=0s      med=0s       max=23.28ms  p(90)=0s       p(95)=0s       p(99.9)=810.6µs 
     http_req_duration..............: avg=227.17ms min=2.1ms   med=213.89ms max=934.87ms p(90)=435.8ms  p(95)=478.7ms  p(99.9)=696.25ms
       { expected_response:true }...: avg=227.17ms min=2.1ms   med=213.89ms max=934.87ms p(90)=435.8ms  p(95)=478.7ms  p(99.9)=696.25ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 62879
     http_req_receiving.............: avg=119.27µs min=26.23µs med=59.72µs  max=206.89ms p(90)=95.95µs  p(95)=110.32µs p(99.9)=4.02ms  
     http_req_sending...............: avg=32.32µs  min=5.17µs  med=12.3µs   max=154.34ms p(90)=19.56µs  p(95)=22.38µs  p(99.9)=3.16ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=227.02ms min=2.05ms  med=213.58ms max=934.78ms p(90)=435.69ms p(95)=478.49ms p(99.9)=696.08ms
     http_reqs......................: 62879   1003.095244/s
     iteration_duration.............: avg=231.08ms min=19.52ms med=218.96ms max=935.04ms p(90)=437.09ms p(95)=479.69ms p(99.9)=698.88ms
     iterations.....................: 61879   987.142458/s
     success_rate...................: 100.00% ✓ 61879       ✗ 0    
     vus............................: 89      min=0         max=500
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 63705      ✗ 0    
     data_received..................: 1.9 GB  29 MB/s
     data_sent......................: 27 MB   402 kB/s
     http_req_blocked...............: avg=16.54µs  min=1.08µs  med=2.96µs   max=10.63ms  p(90)=4.67µs   p(95)=5.87µs   p(99.9)=4.56ms
     http_req_connecting............: avg=11.76µs  min=0s      med=0s       max=10.57ms  p(90)=0s       p(95)=0s       p(99.9)=4.13ms
     http_req_duration..............: avg=649.52ms min=5.2ms   med=587.35ms max=3.26s    p(90)=1.28s    p(95)=1.42s    p(99.9)=2.48s 
       { expected_response:true }...: avg=649.52ms min=5.2ms   med=587.35ms max=3.26s    p(90)=1.28s    p(95)=1.42s    p(99.9)=2.48s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 22235
     http_req_receiving.............: avg=89.15µs  min=30.95µs med=81.87µs  max=9.76ms   p(90)=119.97µs p(95)=136.58µs p(99.9)=1.11ms
     http_req_sending...............: avg=39.11µs  min=4.97µs  med=14.9µs   max=182.53ms p(90)=20.66µs  p(95)=23.36µs  p(99.9)=3.31ms
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=649.39ms min=5.12ms  med=587.24ms max=3.26s    p(90)=1.28s    p(95)=1.42s    p(99.9)=2.48s 
     http_reqs......................: 22235   334.975569/s
     iteration_duration.............: avg=680.22ms min=15.97ms med=629.49ms max=3.26s    p(90)=1.29s    p(95)=1.42s    p(99.9)=2.51s 
     iterations.....................: 21235   319.910331/s
     success_rate...................: 100.00% ✓ 21235      ✗ 0    
     vus............................: 72      min=0        max=498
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

     checks.........................: 100.00% ✓ 47391      ✗ 0    
     data_received..................: 1.5 GB  22 MB/s
     data_sent......................: 20 MB   295 kB/s
     http_req_blocked...............: avg=15.26µs  min=1.35µs  med=3.43µs   max=9.95ms  p(90)=5.19µs   p(95)=6.52µs   p(99.9)=2.24ms  
     http_req_connecting............: avg=10.14µs  min=0s      med=0s       max=9.89ms  p(90)=0s       p(95)=0s       p(99.9)=2.21ms  
     http_req_duration..............: avg=864.18ms min=7.4ms   med=776.02ms max=2.91s   p(90)=1.75s    p(95)=1.89s    p(99.9)=2.52s   
       { expected_response:true }...: avg=864.18ms min=7.4ms   med=776.02ms max=2.91s   p(90)=1.75s    p(95)=1.89s    p(99.9)=2.52s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 16797
     http_req_receiving.............: avg=96.44µs  min=30.36µs med=86.07µs  max=73.01ms p(90)=124.32µs p(95)=142.02µs p(99.9)=943.73µs
     http_req_sending...............: avg=33.08µs  min=6.17µs  med=17.32µs  max=81.69ms p(90)=23.06µs  p(95)=26.81µs  p(99.9)=2.68ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=864.05ms min=7.32ms  med=775.91ms max=2.91s   p(90)=1.75s    p(95)=1.89s    p(99.9)=2.52s   
     http_reqs......................: 16797   245.711318/s
     iteration_duration.............: avg=918.89ms min=31.09ms med=868.72ms max=2.92s   p(90)=1.76s    p(95)=1.9s     p(99.9)=2.52s   
     iterations.....................: 15797   231.083032/s
     success_rate...................: 100.00% ✓ 15797      ✗ 0    
     vus............................: 72      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

