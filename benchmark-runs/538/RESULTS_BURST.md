## Overview for: `burst-vus`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 60s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario is a burst stress test with peaks up to **500 VUs** over **60s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-fed-aot-11 | 16.8.3 | 5,103 | 5,128 | 4,988 | 1.2% | 102 MB | 20.4 KB |  |
| fusion-aot-11 | 16.8.3 | 5,091 | 5,098 | 5,083 | 0.1% | 107 MB | 21.5 KB |  |
| fusion-net-11 | 16.8.3 | 5,077 | 5,087 | 5,062 | 0.2% | 368 MB | 74.3 KB |  |
| fusion-fed-net-11 | 16.8.3 | 5,021 | 5,105 | 5,010 | 0.8% | 360 MB | 73.4 KB |  |
| nitro-router-fed | 16.8.3 | 4,945 | 5,047 | 4,925 | 1.0% | 127 MB | 26.3 KB |  |
| nitro-router | 16.8.3 | 4,935 | 4,959 | 4,918 | 0.3% | 137 MB | 28.4 KB |  |
| feddi-gateway | 2026-11-22-1912 | 4,739 | 4,765 | 4,733 | 0.3% | 2,303 MB | 497.7 KB |  |
| hive-router-nightly | v0.6.2-nightly.974ca37a | 4,632 | 4,720 | 4,629 | 0.9% | 122 MB | 27.1 KB |  |
| hive-router | v0.3.27 | 4,592 | 4,603 | 4,583 | 0.2% | 124 MB | 27.8 KB |  |
| caliban | 3.2.1 | 1,786 | 1,788 | 1,767 | 0.5% | 11,099 MB | 6,363.5 KB |  |
| cosmo | 0.382.0 | 1,386 | 1,388 | 1,386 | 0.1% | 674 MB | 497.9 KB |  |
| hive-gateway-router-runtime | 3.3.0 | 1,014 | 1,019 | 1,007 | 0.5% | 2,551 MB | 2,576.4 KB |  |
| hive-gateway | 3.3.0 | 355 | 356 | 349 | 0.9% | 3,055 MB | 8,811.4 KB |  |
| apollo-gateway | 2.14.5 | 237 | 239 | 236 | 0.5% | 2,377 MB | 10,270.0 KB |  |
| apollo-router | v2.19.2 | — | — | — | — | — | — | non-compatible response (1120 across 5/5 runs) |
| apollo-router-nightly | v3.0.0-preview.1-nightly.565184b0 | — | — | — | — | — | — | non-compatible response (1420 across 5/5 runs) |
| grafbase | 0.53.5 | — | — | — | — | — | — | non-compatible response (261570 across 5/5 runs) |


### Details

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.8.3)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 927519      ✗ 0     
     data_received..................: 27 GB   447 MB/s
     data_sent......................: 373 MB  6.1 MB/s
     http_req_blocked...............: avg=76.77µs  min=781ns    med=2.16µs  max=139.13ms p(90)=3.66µs   p(95)=4.7µs    p(99.9)=32.37ms 
     http_req_connecting............: avg=73.42µs  min=0s       med=0s      max=138.96ms p(90)=0s       p(95)=0s       p(99.9)=31.65ms 
     http_req_duration..............: avg=42.82ms  min=592.52µs med=37.02ms max=250.59ms p(90)=87.74ms  p(95)=108.85ms p(99.9)=163.48ms
       { expected_response:true }...: avg=42.82ms  min=592.52µs med=37.02ms max=250.59ms p(90)=87.74ms  p(95)=108.85ms p(99.9)=163.48ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 310173
     http_req_receiving.............: avg=368.47µs min=25.12µs  med=52.43µs max=142.74ms p(90)=190.98µs p(95)=325.38µs p(99.9)=47.22ms 
     http_req_sending...............: avg=169.83µs min=3.86µs   med=8.58µs  max=122.27ms p(90)=15.68µs  p(95)=105.58µs p(99.9)=31.11ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.28ms  min=556.83µs med=36.62ms max=217.83ms p(90)=86.52ms  p(95)=107.45ms p(99.9)=155.3ms 
     http_reqs......................: 310173  5103.697624/s
     iteration_duration.............: avg=46.06ms  min=933.24µs med=38.3ms  max=355.14ms p(90)=97.32ms  p(95)=120.76ms p(99.9)=206.14ms
     iterations.....................: 309173  5087.243265/s
     success_rate...................: 100.00% ✓ 309173      ✗ 0     
     vus............................: 91      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 925059      ✗ 0     
     data_received..................: 27 GB   446 MB/s
     data_sent......................: 372 MB  6.1 MB/s
     http_req_blocked...............: avg=69.16µs  min=802ns    med=2.03µs  max=136.71ms p(90)=3.5µs    p(95)=4.52µs   p(99.9)=28.57ms 
     http_req_connecting............: avg=66.01µs  min=0s       med=0s      max=136.61ms p(90)=0s       p(95)=0s       p(99.9)=27.67ms 
     http_req_duration..............: avg=43.94ms  min=602.74µs med=37.75ms max=313.03ms p(90)=90.67ms  p(95)=112.72ms p(99.9)=166.94ms
       { expected_response:true }...: avg=43.94ms  min=602.74µs med=37.75ms max=313.03ms p(90)=90.67ms  p(95)=112.72ms p(99.9)=166.94ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 309353
     http_req_receiving.............: avg=366.45µs min=23.12µs  med=50.76µs max=145.29ms p(90)=196.16µs p(95)=329.9µs  p(99.9)=50.09ms 
     http_req_sending...............: avg=155.8µs  min=3.99µs   med=8.33µs  max=244.11ms p(90)=15.26µs  p(95)=105.82µs p(99.9)=27.72ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.42ms  min=548.75µs med=37.39ms max=302.19ms p(90)=89.32ms  p(95)=111.17ms p(99.9)=163.15ms
     http_reqs......................: 309353  5091.453387/s
     iteration_duration.............: avg=46.19ms  min=960.67µs med=38.67ms max=323.32ms p(90)=96.81ms  p(95)=121.4ms  p(99.9)=194.23ms
     iterations.....................: 308353  5074.994993/s
     success_rate...................: 100.00% ✓ 308353      ✗ 0     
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

     checks.........................: 100.00% ✓ 922185      ✗ 0     
     data_received..................: 27 GB   444 MB/s
     data_sent......................: 371 MB  6.1 MB/s
     http_req_blocked...............: avg=76.94µs  min=942ns    med=2.51µs  max=153.14ms p(90)=3.84µs   p(95)=4.86µs   p(99.9)=30.04ms 
     http_req_connecting............: avg=73.43µs  min=0s       med=0s      max=153.08ms p(90)=0s       p(95)=0s       p(99.9)=29.05ms 
     http_req_duration..............: avg=43.28ms  min=568.51µs med=36.92ms max=252.76ms p(90)=89.57ms  p(95)=110.31ms p(99.9)=166.7ms 
       { expected_response:true }...: avg=43.28ms  min=568.51µs med=36.92ms max=252.76ms p(90)=89.57ms  p(95)=110.31ms p(99.9)=166.7ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 308395
     http_req_receiving.............: avg=387.59µs min=23.65µs  med=52.32µs max=155.44ms p(90)=199.18µs p(95)=334.3µs  p(99.9)=49.7ms  
     http_req_sending...............: avg=176.54µs min=3.93µs   med=8.79µs  max=112.61ms p(90)=15.64µs  p(95)=108.92µs p(99.9)=31.64ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=42.72ms  min=534.64µs med=36.49ms max=242.17ms p(90)=88.18ms  p(95)=108.96ms p(99.9)=162.51ms
     http_reqs......................: 308395  5077.284065/s
     iteration_duration.............: avg=46.33ms  min=889.55µs med=38.27ms max=338.93ms p(90)=98.68ms  p(95)=121.37ms p(99.9)=205.75ms
     iterations.....................: 307395  5060.820491/s
     success_rate...................: 100.00% ✓ 307395      ✗ 0     
     vus............................: 91      min=50        max=500 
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

     checks.........................: 100.00% ✓ 912405      ✗ 0     
     data_received..................: 27 GB   439 MB/s
     data_sent......................: 367 MB  6.0 MB/s
     http_req_blocked...............: avg=78.5µs   min=861ns    med=2.51µs  max=161.06ms p(90)=3.84µs   p(95)=4.84µs   p(99.9)=31.2ms  
     http_req_connecting............: avg=74.8µs   min=0s       med=0s      max=155.28ms p(90)=0s       p(95)=0s       p(99.9)=29.84ms 
     http_req_duration..............: avg=43.76ms  min=581.8µs  med=37.03ms max=288.94ms p(90)=90.57ms  p(95)=112.28ms p(99.9)=166.81ms
       { expected_response:true }...: avg=43.76ms  min=581.8µs  med=37.03ms max=288.94ms p(90)=90.57ms  p(95)=112.28ms p(99.9)=166.81ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 305135
     http_req_receiving.............: avg=374.53µs min=24.38µs  med=53.58µs max=172.09ms p(90)=195.28µs p(95)=339.94µs p(99.9)=49.18ms 
     http_req_sending...............: avg=180.73µs min=3.96µs   med=8.96µs  max=192.27ms p(90)=16.08µs  p(95)=111.47µs p(99.9)=32.49ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=43.21ms  min=543.68µs med=36.62ms max=266.83ms p(90)=89.28ms  p(95)=110.86ms p(99.9)=162ms   
     http_reqs......................: 305135  5021.829125/s
     iteration_duration.............: avg=46.82ms  min=864.35µs med=38.6ms  max=324.49ms p(90)=99.63ms  p(95)=122.55ms p(99.9)=205.94ms
     iterations.....................: 304135  5005.371396/s
     success_rate...................: 100.00% ✓ 304135      ✗ 0     
     vus............................: 92      min=50        max=500 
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

     checks.........................: 100.00% ✓ 898812      ✗ 0     
     data_received..................: 26 GB   433 MB/s
     data_sent......................: 361 MB  5.9 MB/s
     http_req_blocked...............: avg=77.88µs  min=812ns    med=2.56µs  max=147.22ms p(90)=4.01µs  p(95)=5.14µs   p(99.9)=32.42ms 
     http_req_connecting............: avg=73.84µs  min=0s       med=0s      max=147.14ms p(90)=0s      p(95)=0s       p(99.9)=30.67ms 
     http_req_duration..............: avg=44.72ms  min=603.11µs med=38.6ms  max=266.2ms  p(90)=91.02ms p(95)=112.82ms p(99.9)=168.56ms
       { expected_response:true }...: avg=44.72ms  min=603.11µs med=38.6ms  max=266.2ms  p(90)=91.02ms p(95)=112.82ms p(99.9)=168.56ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 300604
     http_req_receiving.............: avg=382.49µs min=22.02µs  med=54.13µs max=139.06ms p(90)=194.5µs p(95)=337.77µs p(99.9)=50.67ms 
     http_req_sending...............: avg=176.02µs min=3.85µs   med=9.17µs  max=240.78ms p(90)=16.48µs p(95)=110.34µs p(99.9)=31.61ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=44.16ms  min=557.53µs med=38.18ms max=243.52ms p(90)=89.74ms p(95)=111.26ms p(99.9)=163.76ms
     http_reqs......................: 300604  4945.661688/s
     iteration_duration.............: avg=47.53ms  min=986.8µs  med=39.77ms max=335.47ms p(90)=99.35ms p(95)=123.6ms  p(99.9)=207.02ms
     iterations.....................: 299604  4929.209273/s
     success_rate...................: 100.00% ✓ 299604      ✗ 0     
     vus............................: 93      min=50        max=500 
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

     checks.........................: 100.00% ✓ 896910      ✗ 0     
     data_received..................: 26 GB   432 MB/s
     data_sent......................: 360 MB  5.9 MB/s
     http_req_blocked...............: avg=79.12µs  min=941ns    med=2.58µs  max=153.89ms p(90)=3.94µs   p(95)=5µs      p(99.9)=30.49ms 
     http_req_connecting............: avg=74.12µs  min=0s       med=0s      max=153.81ms p(90)=0s       p(95)=0s       p(99.9)=29.39ms 
     http_req_duration..............: avg=44.71ms  min=601.07µs med=37.87ms max=326.79ms p(90)=93.61ms  p(95)=114.33ms p(99.9)=176.53ms
       { expected_response:true }...: avg=44.71ms  min=601.07µs med=37.87ms max=326.79ms p(90)=93.61ms  p(95)=114.33ms p(99.9)=176.53ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 299970
     http_req_receiving.............: avg=419.54µs min=22.44µs  med=53.49µs max=157.83ms p(90)=200.86µs p(95)=343.75µs p(99.9)=55.28ms 
     http_req_sending...............: avg=174.06µs min=3.97µs   med=8.96µs  max=143.16ms p(90)=15.98µs  p(95)=111.24µs p(99.9)=32.08ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=44.11ms  min=557.07µs med=37.46ms max=301.07ms p(90)=92.34ms  p(95)=112.81ms p(99.9)=167.94ms
     http_reqs......................: 299970  4935.522789/s
     iteration_duration.............: avg=47.63ms  min=891.33µs med=39.25ms max=364.57ms p(90)=101.27ms p(95)=124.09ms p(99.9)=217.02ms
     iterations.....................: 298970  4919.069401/s
     success_rate...................: 100.00% ✓ 298970      ✗ 0     
     vus............................: 91      min=50        max=500 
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

     checks.........................: 100.00% ✓ 861603      ✗ 0     
     data_received..................: 25 GB   414 MB/s
     data_sent......................: 346 MB  5.7 MB/s
     http_req_blocked...............: avg=80.78µs  min=962ns    med=2.76µs  max=202.97ms p(90)=4.32µs   p(95)=5.45µs   p(99.9)=32.54ms 
     http_req_connecting............: avg=76.09µs  min=0s       med=0s      max=202.85ms p(90)=0s       p(95)=0s       p(99.9)=31.31ms 
     http_req_duration..............: avg=46.99ms  min=626.88µs med=39.78ms max=330.65ms p(90)=98.03ms  p(95)=121.24ms p(99.9)=183.62ms
       { expected_response:true }...: avg=46.99ms  min=626.88µs med=39.78ms max=330.65ms p(90)=98.03ms  p(95)=121.24ms p(99.9)=183.62ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 288201
     http_req_receiving.............: avg=369.76µs min=25.11µs  med=54.65µs max=149.68ms p(90)=208.55µs p(95)=369.38µs p(99.9)=50.15ms 
     http_req_sending...............: avg=177.42µs min=3.85µs   med=9.62µs  max=150.89ms p(90)=17.57µs  p(95)=120.56µs p(99.9)=31.42ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=46.44ms  min=585.5µs  med=39.39ms max=330.56ms p(90)=96.67ms  p(95)=119.8ms  p(99.9)=178.69ms
     http_reqs......................: 288201  4739.646883/s
     iteration_duration.............: avg=49.59ms  min=990.36µs med=40.98ms max=338.94ms p(90)=105.87ms p(95)=130.91ms p(99.9)=210.69ms
     iterations.....................: 287201  4723.201253/s
     success_rate...................: 100.00% ✓ 287201      ✗ 0     
     vus............................: 93      min=50        max=500 
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 843330      ✗ 0     
     data_received..................: 25 GB   405 MB/s
     data_sent......................: 339 MB  5.6 MB/s
     http_req_blocked...............: avg=75.98µs  min=981ns    med=2.67µs  max=133.59ms p(90)=4.27µs   p(95)=5.48µs   p(99.9)=31.38ms 
     http_req_connecting............: avg=71.92µs  min=0s       med=0s      max=133.39ms p(90)=0s       p(95)=0s       p(99.9)=31.2ms  
     http_req_duration..............: avg=48.3ms   min=718.15µs med=40.46ms max=260.57ms p(90)=101.74ms p(95)=126.18ms p(99.9)=181.99ms
       { expected_response:true }...: avg=48.3ms   min=718.15µs med=40.46ms max=260.57ms p(90)=101.74ms p(95)=126.18ms p(99.9)=181.99ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 282110
     http_req_receiving.............: avg=356.55µs min=26.05µs  med=54.72µs max=136.49ms p(90)=215.17µs p(95)=376.34µs p(99.9)=48.15ms 
     http_req_sending...............: avg=162.58µs min=4.09µs   med=9.44µs  max=140.38ms p(90)=17.72µs  p(95)=122.8µs  p(99.9)=29.82ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=47.78ms  min=665.14µs med=40.11ms max=257.56ms p(90)=100.49ms p(95)=124.91ms p(99.9)=177.16ms
     http_reqs......................: 282110  4632.642286/s
     iteration_duration.............: avg=50.67ms  min=1.15ms   med=41.62ms max=338.83ms p(90)=107.74ms p(95)=134.99ms p(99.9)=219.82ms
     iterations.....................: 281110  4616.220882/s
     success_rate...................: 100.00% ✓ 281110      ✗ 0     
     vus............................: 52      min=0         max=499 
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

     checks.........................: 100.00% ✓ 836067      ✗ 0     
     data_received..................: 25 GB   402 MB/s
     data_sent......................: 336 MB  5.5 MB/s
     http_req_blocked...............: avg=77.18µs  min=911ns    med=2.68µs  max=168.65ms p(90)=4.31µs   p(95)=5.55µs   p(99.9)=29.63ms 
     http_req_connecting............: avg=73.43µs  min=0s       med=0s      max=168.38ms p(90)=0s       p(95)=0s       p(99.9)=29.56ms 
     http_req_duration..............: avg=48.72ms  min=719.51µs med=41.44ms max=304.09ms p(90)=101.5ms  p(95)=127.23ms p(99.9)=180.84ms
       { expected_response:true }...: avg=48.72ms  min=719.51µs med=41.44ms max=304.09ms p(90)=101.5ms  p(95)=127.23ms p(99.9)=180.84ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 279689
     http_req_receiving.............: avg=364.57µs min=26.03µs  med=56.38µs max=176.96ms p(90)=218.68µs p(95)=381.25µs p(99.9)=48.31ms 
     http_req_sending...............: avg=179.06µs min=4.1µs    med=9.37µs  max=260.8ms  p(90)=17.73µs  p(95)=124.62µs p(99.9)=32.22ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=48.18ms  min=672.41µs med=41.07ms max=289.22ms p(90)=100.11ms p(95)=125.84ms p(99.9)=175.62ms
     http_reqs......................: 279689  4592.37077/s
     iteration_duration.............: avg=51.11ms  min=1.17ms   med=42.34ms max=352.41ms p(90)=107.86ms p(95)=136.13ms p(99.9)=234.76ms
     iterations.....................: 278689  4575.951209/s
     success_rate...................: 100.00% ✓ 278689      ✗ 0     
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

     checks.........................: 100.00% ✓ 328902      ✗ 0     
     data_received..................: 9.7 GB  156 MB/s
     data_sent......................: 133 MB  2.1 MB/s
     http_req_blocked...............: avg=9.23µs   min=922ns   med=3.29µs   max=26.96ms  p(90)=5.4µs    p(95)=6.6µs    p(99.9)=732.17µs
     http_req_connecting............: avg=5.12µs   min=0s      med=0s       max=26.88ms  p(90)=0s       p(95)=0s       p(99.9)=640.09µs
     http_req_duration..............: avg=128.71ms min=1.62ms  med=107.92ms max=879.68ms p(90)=266.79ms p(95)=315.69ms p(99.9)=540.17ms
       { expected_response:true }...: avg=128.71ms min=1.62ms  med=107.92ms max=879.68ms p(90)=266.79ms p(95)=315.69ms p(99.9)=540.17ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 110634
     http_req_receiving.............: avg=106.38µs min=28.31µs med=63.58µs  max=105.31ms p(90)=118.62µs p(95)=275.3µs  p(99.9)=4.3ms   
     http_req_sending...............: avg=61.16µs  min=4.57µs  med=13.61µs  max=247.78ms p(90)=22.86µs  p(95)=104.37µs p(99.9)=6.44ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=128.54ms min=1.57ms  med=107.74ms max=879.57ms p(90)=266.55ms p(95)=315.5ms  p(99.9)=540.04ms
     http_reqs......................: 110634  1786.537272/s
     iteration_duration.............: avg=130.15ms min=5.14ms  med=109.44ms max=879.88ms p(90)=267.78ms p(95)=316.81ms p(99.9)=540.81ms
     iterations.....................: 109634  1770.389096/s
     success_rate...................: 100.00% ✓ 109634      ✗ 0     
     vus............................: 53      min=0         max=499 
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

     checks.........................: 100.00% ✓ 255783      ✗ 0    
     data_received..................: 7.5 GB  121 MB/s
     data_sent......................: 104 MB  1.7 MB/s
     http_req_blocked...............: avg=5.22µs   min=871ns   med=2.25µs   max=23.72ms  p(90)=3.9µs    p(95)=4.81µs   p(99.9)=230.23µs
     http_req_connecting............: avg=2.38µs   min=0s      med=0s       max=23.61ms  p(90)=0s       p(95)=0s       p(99.9)=180.46µs
     http_req_duration..............: avg=165.35ms min=1.79ms  med=164.13ms max=444.5ms  p(90)=313.41ms p(95)=333.75ms p(99.9)=395.29ms
       { expected_response:true }...: avg=165.35ms min=1.79ms  med=164.13ms max=444.5ms  p(90)=313.41ms p(95)=333.75ms p(99.9)=395.29ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 86261
     http_req_receiving.............: avg=75.54µs  min=27.83µs med=58.78µs  max=226.39ms p(90)=93.99µs  p(95)=107.7µs  p(99.9)=1.04ms  
     http_req_sending...............: avg=31.27µs  min=4.84µs  med=10.28µs  max=182ms    p(90)=16.35µs  p(95)=19.64µs  p(99.9)=3.12ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=165.24ms min=1.73ms  med=164.04ms max=444.43ms p(90)=313.29ms p(95)=333.68ms p(99.9)=395.22ms
     http_reqs......................: 86261   1386.238881/s
     iteration_duration.............: avg=167.51ms min=3.71ms  med=166.55ms max=444.7ms  p(90)=314.11ms p(95)=334.33ms p(99.9)=395.73ms
     iterations.....................: 85261   1370.168596/s
     success_rate...................: 100.00% ✓ 85261       ✗ 0    
     vus............................: 68      min=0         max=496
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 187170      ✗ 0    
     data_received..................: 5.5 GB  89 MB/s
     data_sent......................: 76 MB   1.2 MB/s
     http_req_blocked...............: avg=8.26µs   min=901ns   med=2.28µs   max=12.16ms p(90)=3.91µs   p(95)=4.83µs   p(99.9)=457.97µs
     http_req_connecting............: avg=5.09µs   min=0s      med=0s       max=12.11ms p(90)=0s       p(95)=0s       p(99.9)=356.83µs
     http_req_duration..............: avg=225.36ms min=1.94ms  med=208.17ms max=1.26s   p(90)=442.56ms p(95)=489.22ms p(99.9)=838.23ms
       { expected_response:true }...: avg=225.36ms min=1.94ms  med=208.17ms max=1.26s   p(90)=442.56ms p(95)=489.22ms p(99.9)=838.23ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 63390
     http_req_receiving.............: avg=70.4µs   min=26.53µs med=59.15µs  max=49.22ms p(90)=93.21µs  p(95)=106.07µs p(99.9)=1.12ms  
     http_req_sending...............: avg=23.06µs  min=4.33µs  med=10.52µs  max=48.02ms p(90)=16.75µs  p(95)=19.49µs  p(99.9)=2.64ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=225.26ms min=1.89ms  med=208.09ms max=1.26s   p(90)=442.48ms p(95)=489.14ms p(99.9)=838.15ms
     http_reqs......................: 63390   1014.484902/s
     iteration_duration.............: avg=229.19ms min=22.79ms med=212.41ms max=1.27s   p(90)=444.26ms p(95)=490.32ms p(99.9)=844.29ms
     iterations.....................: 62390   998.481038/s
     success_rate...................: 100.00% ✓ 62390       ✗ 0    
     vus............................: 78      min=0         max=496
     vus_max........................: 500     min=500       max=500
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

     checks.........................: 100.00% ✓ 67503      ✗ 0    
     data_received..................: 2.1 GB  31 MB/s
     data_sent......................: 28 MB   427 kB/s
     http_req_blocked...............: avg=12.16µs  min=1.27µs  med=3.31µs   max=12.34ms p(90)=5.03µs   p(95)=6.4µs    p(99.9)=1.79ms
     http_req_connecting............: avg=7.55µs   min=0s      med=0s       max=12.29ms p(90)=0s       p(95)=0s       p(99.9)=1.76ms
     http_req_duration..............: avg=613.84ms min=4.83ms  med=565.41ms max=4.08s   p(90)=1.21s    p(95)=1.34s    p(99.9)=2.46s 
       { expected_response:true }...: avg=613.84ms min=4.83ms  med=565.41ms max=4.08s   p(90)=1.21s    p(95)=1.34s    p(99.9)=2.46s 
     http_req_failed................: 0.00%   ✓ 0          ✗ 23501
     http_req_receiving.............: avg=89.92µs  min=31.34µs med=79.35µs  max=43.71ms p(90)=116.57µs p(95)=132.92µs p(99.9)=1.2ms 
     http_req_sending...............: avg=28.23µs  min=5.66µs  med=15.78µs  max=39.33ms p(90)=21.61µs  p(95)=24.53µs  p(99.9)=2.6ms 
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s    
     http_req_waiting...............: avg=613.72ms min=4.77ms  med=565.29ms max=4.08s   p(90)=1.21s    p(95)=1.34s    p(99.9)=2.46s 
     http_reqs......................: 23501   355.824104/s
     iteration_duration.............: avg=641.26ms min=20.36ms med=599.37ms max=4.09s   p(90)=1.22s    p(95)=1.35s    p(99.9)=2.5s  
     iterations.....................: 22501   340.683297/s
     success_rate...................: 100.00% ✓ 22501      ✗ 0    
     vus............................: 56      min=0        max=499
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

     checks.........................: 100.00% ✓ 45942      ✗ 0    
     data_received..................: 1.4 GB  21 MB/s
     data_sent......................: 20 MB   285 kB/s
     http_req_blocked...............: avg=11.34µs  min=1.47µs  med=3.48µs   max=5.8ms   p(90)=5.19µs   p(95)=6.79µs   p(99.9)=972.55µs
     http_req_connecting............: avg=6.07µs   min=0s      med=0s       max=5.75ms  p(90)=0s       p(95)=0s       p(99.9)=918.5µs 
     http_req_duration..............: avg=889.89ms min=7.61ms  med=823.02ms max=3.07s   p(90)=1.81s    p(95)=1.93s    p(99.9)=2.68s   
       { expected_response:true }...: avg=889.89ms min=7.61ms  med=823.02ms max=3.07s   p(90)=1.81s    p(95)=1.93s    p(99.9)=2.68s   
     http_req_failed................: 0.00%   ✓ 0          ✗ 16314
     http_req_receiving.............: avg=101.7µs  min=36.77µs med=84.62µs  max=63.37ms p(90)=123.88µs p(95)=140.23µs p(99.9)=1.01ms  
     http_req_sending...............: avg=33.05µs  min=5.77µs  med=16.25µs  max=55.96ms p(90)=21.37µs  p(95)=24.82µs  p(99.9)=3.56ms  
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s      p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=889.75ms min=7.51ms  med=822.91ms max=3.07s   p(90)=1.81s    p(95)=1.93s    p(99.9)=2.68s   
     http_reqs......................: 16314   237.578046/s
     iteration_duration.............: avg=947.95ms min=39.19ms med=895.18ms max=3.07s   p(90)=1.82s    p(95)=1.94s    p(99.9)=2.69s   
     iterations.....................: 15314   223.015213/s
     success_rate...................: 100.00% ✓ 15314      ✗ 0    
     vus............................: 90      min=0        max=500
     vus_max........................: 500     min=500      max=500
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

