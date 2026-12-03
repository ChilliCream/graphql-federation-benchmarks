## Overview for: `constant-vus-with-latency`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s** with a simulated **4ms IO delay** on each subgraph request.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-net-11 | 16.7.8 | 3,594 | 3,604 | 3,561 | 0.5% | 361 MB | 102.9 KB |  |
| fusion-nightly-aot-11 | 16.8.0-p.31 | 3,594 | 3,622 | 3,591 | 0.4% | 90 MB | 25.8 KB |  |
| fusion-aot-11 | 16.7.8 | 3,590 | 3,597 | 3,575 | 0.2% | 104 MB | 29.7 KB |  |
| fusion-nightly-fed-net-11 | 16.8.0-p.31 | 3,586 | 3,588 | 3,560 | 0.3% | 345 MB | 98.4 KB |  |
| fusion-nightly-net-11 | 16.8.0-p.31 | 3,582 | 3,600 | 3,556 | 0.5% | 350 MB | 100.2 KB |  |
| nitro-router | 16.8.0-p.31 | 3,582 | 3,607 | 3,565 | 0.4% | 145 MB | 41.5 KB |  |
| fusion-nightly-fed-aot-11 | 16.8.0-p.31 | 3,575 | 3,592 | 3,564 | 0.3% | 90 MB | 25.8 KB |  |
| fusion-fed-aot-11 | 16.7.8 | 3,571 | 3,581 | 3,554 | 0.3% | 103 MB | 29.5 KB |  |
| fusion-fed-net-11 | 16.7.8 | 3,546 | 3,553 | 3,530 | 0.3% | 368 MB | 106.4 KB |  |
| nitro-router-fed | 16.8.0-p.31 | 3,537 | 3,550 | 3,514 | 0.4% | 149 MB | 43.2 KB |  |
| feddi-gateway | 2026-11-22-1912 | 3,505 | 3,515 | 3,492 | 0.2% | 2,320 MB | 677.8 KB |  |
| hive-router-nightly | v0.3.24-nightly.642180d7 | 3,398 | 3,412 | 3,393 | 0.2% | 89 MB | 26.7 KB |  |
| hive-router | v0.3.21 | 3,357 | 3,364 | 3,351 | 0.2% | 92 MB | 27.9 KB |  |
| grafbase | 0.53.5 | 1,441 | 1,446 | 1,435 | 0.3% | 99 MB | 70.5 KB |  |
| cosmo | 0.378.1 | 1,410 | 1,412 | 1,408 | 0.1% | 150 MB | 109.1 KB |  |
| caliban | 3.2.1 | 1,383 | 1,385 | 1,381 | 0.1% | 5,364 MB | 3,971.9 KB |  |
| hive-gateway-router-runtime | 2.15.10 | 596 | 599 | 592 | 0.5% | 2,601 MB | 4,469.5 KB |  |
| apollo-router-nightly | v3.0.0-preview.0-nightly.ddc9ae00 | 491 | 493 | 491 | 0.2% | 191 MB | 397.9 KB |  |
| apollo-router | v2.19.1 | 485 | 485 | 484 | 0.1% | 178 MB | 376.0 KB |  |
| hive-gateway | 2.15.10 | 286 | 287 | 285 | 0.3% | 3,192 MB | 11,428.1 KB |  |
| apollo-gateway | 2.14.4 | 271 | 272 | 270 | 0.3% | 2,157 MB | 8,152.3 KB |  |


### Details

<details>
  <summary>Summary for: fusion-net-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1303800     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 522 MB  4.3 MB/s
     http_req_blocked...............: avg=2.92µs  min=792ns   med=2.24µs  max=6.8ms    p(90)=3.57µs  p(95)=4.31µs   p(99.9)=30.66µs
     http_req_connecting............: avg=296ns   min=0s      med=0s      max=6.78ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.59ms min=8ms     med=13.15ms max=281.01ms p(90)=16.78ms p(95)=18.1ms   p(99.9)=25.5ms 
       { expected_response:true }...: avg=13.59ms min=8ms     med=13.15ms max=281.01ms p(90)=16.78ms p(95)=18.1ms   p(99.9)=25.5ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 434700
     http_req_receiving.............: avg=71.86µs min=23.19µs med=44.13µs max=84.6ms   p(90)=94.97µs p(95)=187.87µs p(99.9)=2ms    
     http_req_sending...............: avg=33.74µs min=4.36µs  med=8.51µs  max=190.58ms p(90)=17.52µs p(95)=100.78µs p(99.9)=2ms    
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.49ms min=7.94ms  med=13.05ms max=280.24ms p(90)=16.67ms p(95)=17.96ms  p(99.9)=25.24ms
     http_reqs......................: 434700  3594.029028/s
     iteration_duration.............: avg=13.79ms min=8.15ms  med=13.35ms max=291.54ms p(90)=16.98ms p(95)=18.29ms  p(99.9)=25.74ms
     iterations.....................: 434600  3593.202244/s
     success_rate...................: 100.00% ✓ 434600      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-aot-11 (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1304016     ✗ 0     
     data_received..................: 38 GB   315 MB/s
     data_sent......................: 523 MB  4.3 MB/s
     http_req_blocked...............: avg=2.45µs  min=781ns   med=1.88µs  max=4.96ms   p(90)=3.08µs  p(95)=3.81µs   p(99.9)=25.63µs
     http_req_connecting............: avg=208ns   min=0s      med=0s      max=3.98ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.59ms min=8.06ms  med=13.17ms max=275.5ms  p(90)=16.75ms p(95)=18.01ms  p(99.9)=25.66ms
       { expected_response:true }...: avg=13.59ms min=8.06ms  med=13.17ms max=275.5ms  p(90)=16.75ms p(95)=18.01ms  p(99.9)=25.66ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 434772
     http_req_receiving.............: avg=69.88µs min=24.87µs med=44.91µs max=71.84ms  p(90)=93.49µs p(95)=170.02µs p(99.9)=1.82ms 
     http_req_sending...............: avg=31.76µs min=4.42µs  med=7.97µs  max=168.04ms p(90)=16.22µs p(95)=92.82µs  p(99.9)=1.88ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.49ms min=8.01ms  med=13.08ms max=274.81ms p(90)=16.64ms p(95)=17.88ms  p(99.9)=25.33ms
     http_reqs......................: 434772  3594.681747/s
     iteration_duration.............: avg=13.79ms min=8.24ms  med=13.37ms max=286.21ms p(90)=16.94ms p(95)=18.2ms   p(99.9)=25.89ms
     iterations.....................: 434672  3593.85495/s
     success_rate...................: 100.00% ✓ 434672      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1302543     ✗ 0     
     data_received..................: 38 GB   314 MB/s
     data_sent......................: 522 MB  4.3 MB/s
     http_req_blocked...............: avg=2.79µs  min=772ns   med=1.83µs  max=8.59ms   p(90)=2.95µs  p(95)=3.57µs   p(99.9)=27.28µs
     http_req_connecting............: avg=626ns   min=0s      med=0s      max=8.55ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.62ms min=8.09ms  med=13.21ms max=283.56ms p(90)=16.68ms p(95)=17.92ms  p(99.9)=25.28ms
       { expected_response:true }...: avg=13.62ms min=8.09ms  med=13.21ms max=283.56ms p(90)=16.68ms p(95)=17.92ms  p(99.9)=25.28ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 434281
     http_req_receiving.............: avg=65.73µs min=23.42µs med=42.14µs max=28.98ms  p(90)=87.07µs p(95)=170.33µs p(99.9)=1.63ms 
     http_req_sending...............: avg=31.53µs min=4.21µs  med=7.88µs  max=231.29ms p(90)=15.5µs  p(95)=92.88µs  p(99.9)=1.77ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.52ms min=8.02ms  med=13.12ms max=282.43ms p(90)=16.57ms p(95)=17.81ms  p(99.9)=25.07ms
     http_reqs......................: 434281  3590.473072/s
     iteration_duration.............: avg=13.81ms min=8.28ms  med=13.4ms  max=298.4ms  p(90)=16.86ms p(95)=18.11ms  p(99.9)=25.51ms
     iterations.....................: 434181  3589.646309/s
     success_rate...................: 100.00% ✓ 434181      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-net-11 (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1301061     ✗ 0     
     data_received..................: 38 GB   314 MB/s
     data_sent......................: 521 MB  4.3 MB/s
     http_req_blocked...............: avg=2.44µs  min=792ns   med=1.83µs  max=3.81ms   p(90)=3.07µs  p(95)=3.96µs   p(99.9)=26.27µs
     http_req_connecting............: avg=237ns   min=0s      med=0s      max=3.76ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.63ms min=8.14ms  med=13.23ms max=273.25ms p(90)=16.76ms p(95)=17.99ms  p(99.9)=25.48ms
       { expected_response:true }...: avg=13.63ms min=8.14ms  med=13.23ms max=273.25ms p(90)=16.76ms p(95)=17.99ms  p(99.9)=25.48ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 433787
     http_req_receiving.............: avg=70.57µs min=23.97µs med=44.78µs max=126.47ms p(90)=96.26µs p(95)=171.27µs p(99.9)=1.9ms  
     http_req_sending...............: avg=31.36µs min=4.09µs  med=7.86µs  max=174.8ms  p(90)=16.99µs p(95)=91.76µs  p(99.9)=1.9ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.52ms min=8.08ms  med=13.13ms max=273.19ms p(90)=16.65ms p(95)=17.88ms  p(99.9)=25.25ms
     http_reqs......................: 433787  3586.656827/s
     iteration_duration.............: avg=13.82ms min=8.3ms   med=13.43ms max=294.46ms p(90)=16.95ms p(95)=18.18ms  p(99.9)=25.76ms
     iterations.....................: 433687  3585.830003/s
     success_rate...................: 100.00% ✓ 433687      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-net-11 (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1299471     ✗ 0     
     data_received..................: 38 GB   313 MB/s
     data_sent......................: 521 MB  4.3 MB/s
     http_req_blocked...............: avg=2.41µs  min=802ns   med=1.85µs  max=4.48ms   p(90)=3.04µs  p(95)=3.77µs   p(99.9)=24.62µs
     http_req_connecting............: avg=203ns   min=0s      med=0s      max=3.86ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.64ms min=8.12ms  med=13.24ms max=271.15ms p(90)=16.8ms  p(95)=18.04ms  p(99.9)=25.54ms
       { expected_response:true }...: avg=13.64ms min=8.12ms  med=13.24ms max=271.15ms p(90)=16.8ms  p(95)=18.04ms  p(99.9)=25.54ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 433257
     http_req_receiving.............: avg=69.55µs min=23.98µs med=42.89µs max=206.69ms p(90)=92.32µs p(95)=173.39µs p(99.9)=1.92ms 
     http_req_sending...............: avg=31.4µs  min=4.39µs  med=7.96µs  max=106.82ms p(90)=16.51µs p(95)=93.31µs  p(99.9)=1.89ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.54ms min=8.07ms  med=13.14ms max=270.11ms p(90)=16.69ms p(95)=17.91ms  p(99.9)=25.18ms
     http_reqs......................: 433257  3582.104032/s
     iteration_duration.............: avg=13.84ms min=8.25ms  med=13.43ms max=287.25ms p(90)=16.99ms p(95)=18.23ms  p(99.9)=25.76ms
     iterations.....................: 433157  3581.277247/s
     success_rate...................: 100.00% ✓ 433157      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1299684     ✗ 0     
     data_received..................: 38 GB   314 MB/s
     data_sent......................: 521 MB  4.3 MB/s
     http_req_blocked...............: avg=2.82µs  min=801ns   med=1.84µs  max=8.31ms   p(90)=2.99µs  p(95)=3.71µs   p(99.9)=25.79µs
     http_req_connecting............: avg=574ns   min=0s      med=0s      max=8.28ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.65ms min=8.16ms  med=13.24ms max=276.64ms p(90)=16.78ms p(95)=18ms     p(99.9)=25.05ms
       { expected_response:true }...: avg=13.65ms min=8.16ms  med=13.24ms max=276.64ms p(90)=16.78ms p(95)=18ms     p(99.9)=25.05ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 433328
     http_req_receiving.............: avg=68.15µs min=24.13µs med=42.99µs max=145.29ms p(90)=90.64µs p(95)=170.03µs p(99.9)=1.67ms 
     http_req_sending...............: avg=30.97µs min=4.12µs  med=7.71µs  max=104.25ms p(90)=15.25µs p(95)=92.54µs  p(99.9)=1.87ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.55ms min=8.12ms  med=13.15ms max=275.62ms p(90)=16.67ms p(95)=17.89ms  p(99.9)=24.83ms
     http_reqs......................: 433328  3582.602498/s
     iteration_duration.............: avg=13.84ms min=8.31ms  med=13.43ms max=290.8ms  p(90)=16.97ms p(95)=18.19ms  p(99.9)=25.28ms
     iterations.....................: 433228  3581.775733/s
     success_rate...................: 100.00% ✓ 433228      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-nightly-fed-aot-11 (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1297206     ✗ 0     
     data_received..................: 38 GB   313 MB/s
     data_sent......................: 520 MB  4.3 MB/s
     http_req_blocked...............: avg=2.47µs  min=801ns   med=1.86µs  max=4.25ms   p(90)=3.27µs  p(95)=4.16µs   p(99.9)=25.36µs
     http_req_connecting............: avg=215ns   min=0s      med=0s      max=4.19ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.67ms min=8.22ms  med=13.27ms max=283.01ms p(90)=16.8ms  p(95)=18.05ms  p(99.9)=25.79ms
       { expected_response:true }...: avg=13.67ms min=8.22ms  med=13.27ms max=283.01ms p(90)=16.8ms  p(95)=18.05ms  p(99.9)=25.79ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 432502
     http_req_receiving.............: avg=69.1µs  min=23.73µs med=42.87µs max=99.64ms  p(90)=94.72µs p(95)=175.09µs p(99.9)=1.83ms 
     http_req_sending...............: avg=31.99µs min=4.28µs  med=7.76µs  max=226.95ms p(90)=17.56µs p(95)=95.27µs  p(99.9)=1.71ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.57ms min=8.17ms  med=13.17ms max=282.86ms p(90)=16.69ms p(95)=17.92ms  p(99.9)=25.61ms
     http_reqs......................: 432502  3575.783491/s
     iteration_duration.............: avg=13.86ms min=8.37ms  med=13.46ms max=302.43ms p(90)=16.99ms p(95)=18.24ms  p(99.9)=26ms   
     iterations.....................: 432402  3574.956724/s
     success_rate...................: 100.00% ✓ 432402      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-aot-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1295715     ✗ 0     
     data_received..................: 38 GB   313 MB/s
     data_sent......................: 519 MB  4.3 MB/s
     http_req_blocked...............: avg=2.38µs  min=782ns   med=1.83µs  max=3.38ms   p(90)=3.05µs  p(95)=3.8µs   p(99.9)=22.54µs
     http_req_connecting............: avg=192ns   min=0s      med=0s      max=3.34ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=13.69ms min=8.22ms  med=13.29ms max=289.64ms p(90)=16.76ms p(95)=17.99ms p(99.9)=25.41ms
       { expected_response:true }...: avg=13.69ms min=8.22ms  med=13.29ms max=289.64ms p(90)=16.76ms p(95)=17.99ms p(99.9)=25.41ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 432005
     http_req_receiving.............: avg=68.56µs min=24.13µs med=43.9µs  max=49.13ms  p(90)=91.87µs p(95)=171.9µs p(99.9)=1.69ms 
     http_req_sending...............: avg=30.69µs min=4.16µs  med=7.9µs   max=128.5ms  p(90)=16.2µs  p(95)=93.59µs p(99.9)=1.7ms  
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=13.59ms min=8.17ms  med=13.2ms  max=284.62ms p(90)=16.66ms p(95)=17.88ms p(99.9)=25.16ms
     http_reqs......................: 432005  3571.529535/s
     iteration_duration.............: avg=13.88ms min=8.37ms  med=13.48ms max=304.99ms p(90)=16.95ms p(95)=18.18ms p(99.9)=25.63ms
     iterations.....................: 431905  3570.702802/s
     success_rate...................: 100.00% ✓ 431905      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: fusion-fed-net-11 (HotChocolate subgraphs) (16.7.8)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1286463     ✗ 0     
     data_received..................: 38 GB   310 MB/s
     data_sent......................: 515 MB  4.3 MB/s
     http_req_blocked...............: avg=2.82µs  min=902ns   med=2.28µs  max=3.49ms   p(90)=3.6µs   p(95)=4.3µs    p(99.9)=31.3µs 
     http_req_connecting............: avg=205ns   min=0s      med=0s      max=3.46ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.78ms min=8.13ms  med=13.35ms max=280.77ms p(90)=17.03ms p(95)=18.35ms  p(99.9)=26.27ms
       { expected_response:true }...: avg=13.78ms min=8.13ms  med=13.35ms max=280.77ms p(90)=17.03ms p(95)=18.35ms  p(99.9)=26.27ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 428921
     http_req_receiving.............: avg=76.27µs min=23.46µs med=45.69µs max=248.23ms p(90)=95.92µs p(95)=183.87µs p(99.9)=1.88ms 
     http_req_sending...............: avg=33.71µs min=4.34µs  med=8.61µs  max=242.94ms p(90)=16.82µs p(95)=100µs    p(99.9)=1.85ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.67ms min=8.08ms  med=13.25ms max=256.46ms p(90)=16.91ms p(95)=18.21ms  p(99.9)=26.04ms
     http_reqs......................: 428921  3546.193031/s
     iteration_duration.............: avg=13.98ms min=8.32ms  med=13.54ms max=296.91ms p(90)=17.22ms p(95)=18.54ms  p(99.9)=26.47ms
     iterations.....................: 428821  3545.366261/s
     success_rate...................: 100.00% ✓ 428821      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: nitro-router-fed (HotChocolate subgraphs) (16.8.0-p.31)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1283169     ✗ 0     
     data_received..................: 37 GB   310 MB/s
     data_sent......................: 514 MB  4.3 MB/s
     http_req_blocked...............: avg=2.78µs  min=872ns   med=2.21µs  max=3.93ms   p(90)=3.57µs  p(95)=4.34µs   p(99.9)=28.81µs
     http_req_connecting............: avg=214ns   min=0s      med=0s      max=3.91ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.81ms min=8.1ms   med=13.39ms max=291.11ms p(90)=17.07ms p(95)=18.39ms  p(99.9)=26.2ms 
       { expected_response:true }...: avg=13.81ms min=8.1ms   med=13.39ms max=291.11ms p(90)=17.07ms p(95)=18.39ms  p(99.9)=26.2ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 427823
     http_req_receiving.............: avg=73.49µs min=24.77µs med=46.13µs max=63.14ms  p(90)=98.15µs p(95)=184.14µs p(99.9)=1.94ms 
     http_req_sending...............: avg=33.44µs min=4.42µs  med=8.42µs  max=262.79ms p(90)=17.34µs p(95)=98.72µs  p(99.9)=1.91ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.71ms min=8.05ms  med=13.29ms max=279.18ms p(90)=16.95ms p(95)=18.26ms  p(99.9)=25.95ms
     http_reqs......................: 427823  3537.196411/s
     iteration_duration.............: avg=14.01ms min=8.27ms  med=13.59ms max=302.07ms p(90)=17.27ms p(95)=18.58ms  p(99.9)=26.41ms
     iterations.....................: 427723  3536.369621/s
     success_rate...................: 100.00% ✓ 427723      ✗ 0     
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

     checks.........................: 100.00% ✓ 1271862     ✗ 0     
     data_received..................: 37 GB   306 MB/s
     data_sent......................: 510 MB  4.2 MB/s
     http_req_blocked...............: avg=3.01µs  min=851ns   med=2.43µs  max=4.13ms   p(90)=3.87µs  p(95)=4.66µs   p(99.9)=33.23µs
     http_req_connecting............: avg=216ns   min=0s      med=0s      max=4.1ms    p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=13.94ms min=7.98ms  med=13.48ms max=305.85ms p(90)=17.23ms p(95)=18.58ms  p(99.9)=26.26ms
       { expected_response:true }...: avg=13.94ms min=7.98ms  med=13.48ms max=305.85ms p(90)=17.23ms p(95)=18.58ms  p(99.9)=26.26ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 424054
     http_req_receiving.............: avg=75.07µs min=23.56µs med=46.51µs max=9.52ms   p(90)=99.42µs p(95)=194.61µs p(99.9)=2.18ms 
     http_req_sending...............: avg=34.05µs min=4.32µs  med=8.95µs  max=109.4ms  p(90)=18.18µs p(95)=103.47µs p(99.9)=1.97ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=13.83ms min=7.93ms  med=13.38ms max=304.25ms p(90)=17.1ms  p(95)=18.44ms  p(99.9)=26.08ms
     http_reqs......................: 424054  3505.654077/s
     iteration_duration.............: avg=14.14ms min=8.11ms  med=13.68ms max=316.33ms p(90)=17.43ms p(95)=18.78ms  p(99.9)=26.5ms 
     iterations.....................: 423954  3504.827377/s
     success_rate...................: 100.00% ✓ 423954      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-router-nightly (HotChocolate subgraphs) (v0.3.24-nightly.642180d7)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 1232970     ✗ 0     
     data_received..................: 36 GB   297 MB/s
     data_sent......................: 494 MB  4.1 MB/s
     http_req_blocked...............: avg=3.09µs  min=921ns   med=2.44µs  max=7.14ms   p(90)=3.96µs   p(95)=4.79µs   p(99.9)=31.46µs
     http_req_connecting............: avg=241ns   min=0s      med=0s      max=3.58ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=14.39ms min=8.43ms  med=13.98ms max=307.61ms p(90)=17.52ms  p(95)=18.84ms  p(99.9)=26.5ms 
       { expected_response:true }...: avg=14.39ms min=8.43ms  med=13.98ms max=307.61ms p(90)=17.52ms  p(95)=18.84ms  p(99.9)=26.5ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 411090
     http_req_receiving.............: avg=75.87µs min=24.44µs med=48.89µs max=74.05ms  p(90)=100.93µs p(95)=193.57µs p(99.9)=1.77ms 
     http_req_sending...............: avg=34.54µs min=4.55µs  med=9.17µs  max=143.37ms p(90)=18.58µs  p(95)=105.07µs p(99.9)=1.82ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=14.28ms min=8.38ms  med=13.88ms max=280.28ms p(90)=17.39ms  p(95)=18.7ms   p(99.9)=26.29ms
     http_reqs......................: 411090  3398.193299/s
     iteration_duration.............: avg=14.58ms min=8.62ms  med=14.18ms max=317.98ms p(90)=17.71ms  p(95)=19.04ms  p(99.9)=26.73ms
     iterations.....................: 410990  3397.366669/s
     success_rate...................: 100.00% ✓ 410990      ✗ 0     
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

     checks.........................: 100.00% ✓ 1218264     ✗ 0     
     data_received..................: 36 GB   294 MB/s
     data_sent......................: 488 MB  4.0 MB/s
     http_req_blocked...............: avg=2.51µs  min=781ns   med=1.91µs  max=3.53ms   p(90)=3.38µs  p(95)=4.3µs    p(99.9)=25.87µs
     http_req_connecting............: avg=209ns   min=0s      med=0s      max=3.49ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=14.57ms min=8.49ms  med=14.23ms max=286.74ms p(90)=17.66ms p(95)=18.89ms  p(99.9)=26.46ms
       { expected_response:true }...: avg=14.57ms min=8.49ms  med=14.23ms max=286.74ms p(90)=17.66ms p(95)=18.89ms  p(99.9)=26.46ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 406188
     http_req_receiving.............: avg=69.52µs min=23.66µs med=43.56µs max=153.52ms p(90)=96.11µs p(95)=169.82µs p(99.9)=1.68ms 
     http_req_sending...............: avg=30.45µs min=4.22µs  med=8.04µs  max=27.83ms  p(90)=17.61µs p(95)=94.14µs  p(99.9)=1.62ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=14.47ms min=8.45ms  med=14.14ms max=286.1ms  p(90)=17.56ms p(95)=18.77ms  p(99.9)=26.27ms
     http_reqs......................: 406188  3357.636445/s
     iteration_duration.............: avg=14.76ms min=8.61ms  med=14.42ms max=303.16ms p(90)=17.85ms p(95)=19.08ms  p(99.9)=26.72ms
     iterations.....................: 406088  3356.809824/s
     success_rate...................: 100.00% ✓ 406088      ✗ 0     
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

     checks.........................: 100.00% ✓ 526878      ✗ 0     
     data_received..................: 15 GB   126 MB/s
     data_sent......................: 211 MB  1.7 MB/s
     http_req_blocked...............: avg=3.91µs  min=982ns   med=2.85µs  max=3.63ms   p(90)=5.02µs   p(95)=5.97µs   p(99.9)=43.29µs
     http_req_connecting............: avg=571ns   min=0s      med=0s      max=3.62ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=33.89ms min=17.61ms med=33.58ms max=307.49ms p(90)=39.64ms  p(95)=41.36ms  p(99.9)=49.43ms
       { expected_response:true }...: avg=33.89ms min=17.61ms med=33.58ms max=307.49ms p(90)=39.64ms  p(95)=41.36ms  p(99.9)=49.43ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 175726
     http_req_receiving.............: avg=85.22µs min=26.41µs med=60.05µs max=154.02ms p(90)=121.57µs p(95)=167.53µs p(99.9)=1.28ms 
     http_req_sending...............: avg=30.56µs min=4.23µs  med=10.98µs max=123.8ms  p(90)=22.71µs  p(95)=44.23µs  p(99.9)=1.28ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=33.77ms min=17.53ms med=33.47ms max=306.86ms p(90)=39.51ms  p(95)=41.24ms  p(99.9)=49.13ms
     http_reqs......................: 175726  1441.124579/s
     iteration_duration.............: avg=34.15ms min=20.78ms med=33.83ms max=316.73ms p(90)=39.86ms  p(95)=41.59ms  p(99.9)=49.7ms 
     iterations.....................: 175626  1440.304482/s
     success_rate...................: 100.00% ✓ 175626      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 515862      ✗ 0     
     data_received..................: 15 GB   123 MB/s
     data_sent......................: 207 MB  1.7 MB/s
     http_req_blocked...............: avg=4.29µs  min=952ns   med=2.39µs  max=9.31ms   p(90)=3.96µs   p(95)=4.66µs   p(99.9)=33.83µs 
     http_req_connecting............: avg=1.5µs   min=0s      med=0s      max=9.09ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=34.67ms min=18.17ms med=34.12ms max=306.83ms p(90)=41.33ms  p(95)=43.68ms  p(99.9)=55.33ms 
       { expected_response:true }...: avg=34.67ms min=18.17ms med=34.12ms max=306.83ms p(90)=41.33ms  p(95)=43.68ms  p(99.9)=55.33ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 172054
     http_req_receiving.............: avg=73.72µs min=24.62µs med=61µs    max=200.91ms p(90)=100.48µs p(95)=117.89µs p(99.9)=730.12µs
     http_req_sending...............: avg=24.89µs min=4.59µs  med=10.71µs max=167.84ms p(90)=17.83µs  p(95)=21.76µs  p(99.9)=775.63µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=34.57ms min=17.98ms med=34.03ms max=306.02ms p(90)=41.23ms  p(95)=43.58ms  p(99.9)=55.01ms 
     http_reqs......................: 172054  1410.816691/s
     iteration_duration.............: avg=34.88ms min=21.27ms med=34.32ms max=320.53ms p(90)=41.52ms  p(95)=43.87ms  p(99.9)=55.57ms 
     iterations.....................: 171954  1409.996706/s
     success_rate...................: 100.00% ✓ 171954      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 505980      ✗ 0     
     data_received..................: 15 GB   121 MB/s
     data_sent......................: 203 MB  1.7 MB/s
     http_req_blocked...............: avg=3.43µs  min=931ns   med=2.59µs  max=4ms      p(90)=4.06µs  p(95)=4.74µs   p(99.9)=34.33µs 
     http_req_connecting............: avg=562ns   min=0s      med=0s      max=3.96ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=35.34ms min=18.23ms med=34.81ms max=288.9ms  p(90)=41.91ms p(95)=44.33ms  p(99.9)=58.5ms  
       { expected_response:true }...: avg=35.34ms min=18.23ms med=34.81ms max=288.9ms  p(90)=41.91ms p(95)=44.33ms  p(99.9)=58.5ms  
     http_req_failed................: 0.00%   ✓ 0           ✗ 168760
     http_req_receiving.............: avg=70.29µs min=26.67µs med=58.53µs max=169.82ms p(90)=92.72µs p(95)=107.66µs p(99.9)=736.97µs
     http_req_sending...............: avg=22.83µs min=5.11µs  med=11.55µs max=231.21ms p(90)=17.03µs p(95)=20.3µs   p(99.9)=722.63µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=35.25ms min=18.12ms med=34.72ms max=274.96ms p(90)=41.82ms p(95)=44.25ms  p(99.9)=58.15ms 
     http_reqs......................: 168760  1383.500186/s
     iteration_duration.............: avg=35.56ms min=21.52ms med=35.01ms max=324.18ms p(90)=42.12ms p(95)=44.54ms  p(99.9)=59.03ms 
     iterations.....................: 168660  1382.680383/s
     success_rate...................: 100.00% ✓ 168660      ✗ 0     
     vus............................: 50      min=0         max=50  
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

     checks.........................: 100.00% ✓ 218325     ✗ 0    
     data_received..................: 6.4 GB  52 MB/s
     data_sent......................: 88 MB   716 kB/s
     http_req_blocked...............: avg=4.27µs  min=1.04µs  med=2.71µs  max=3.61ms   p(90)=4.24µs   p(95)=4.86µs   p(99.9)=42.3µs  
     http_req_connecting............: avg=1.29µs  min=0s      med=0s      max=3.58ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=82.12ms min=20.49ms med=80.37ms max=330.68ms p(90)=95.16ms  p(95)=103.62ms p(99.9)=195.81ms
       { expected_response:true }...: avg=82.12ms min=20.49ms med=80.37ms max=330.68ms p(90)=95.16ms  p(95)=103.62ms p(99.9)=195.81ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 72875
     http_req_receiving.............: avg=80.99µs min=27.99µs med=70.9µs  max=174.75ms p(90)=105.06µs p(95)=117.78µs p(99.9)=521.66µs
     http_req_sending...............: avg=20.2µs  min=4.83µs  med=13.3µs  max=102.99ms p(90)=18.98µs  p(95)=21.04µs  p(99.9)=541.97µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=82.02ms min=20.41ms med=80.28ms max=322.1ms  p(90)=95.05ms  p(95)=103.51ms p(99.9)=195.36ms
     http_reqs......................: 72875   596.391798/s
     iteration_duration.............: avg=82.46ms min=32.08ms med=80.61ms max=346.47ms p(90)=95.4ms   p(95)=103.89ms p(99.9)=197.71ms
     iterations.....................: 72775   595.573422/s
     success_rate...................: 100.00% ✓ 72775      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.0-nightly.ddc9ae00)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 180003     ✗ 0    
     data_received..................: 5.3 GB  43 MB/s
     data_sent......................: 72 MB   591 kB/s
     http_req_blocked...............: avg=4.79µs   min=1.18µs  med=2.88µs  max=4.12ms   p(90)=4.35µs   p(95)=4.93µs   p(99.9)=53.34µs 
     http_req_connecting............: avg=1.62µs   min=0s      med=0s      max=4.09ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=99.64ms  min=20.81ms med=98.1ms  max=323.62ms p(90)=124.88ms p(95)=133.54ms p(99.9)=178.05ms
       { expected_response:true }...: avg=99.64ms  min=20.81ms med=98.1ms  max=323.62ms p(90)=124.88ms p(95)=133.54ms p(99.9)=178.05ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 60101
     http_req_receiving.............: avg=77.47µs  min=28.54µs med=66.44µs max=150.9ms  p(90)=100.08µs p(95)=112.67µs p(99.9)=522.32µs
     http_req_sending...............: avg=20.69µs  min=5.15µs  med=13.49µs max=130.06ms p(90)=19.65µs  p(95)=21.75µs  p(99.9)=538.46µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=99.55ms  min=20.69ms med=98.01ms max=323.14ms p(90)=124.77ms p(95)=133.45ms p(99.9)=176.81ms
     http_reqs......................: 60101   491.750746/s
     iteration_duration.............: avg=100.01ms min=38.61ms med=98.35ms max=331.44ms p(90)=125.13ms p(95)=133.8ms  p(99.9)=179.95ms
     iterations.....................: 60001   490.932538/s
     success_rate...................: 100.00% ✓ 60001      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 177750     ✗ 0    
     data_received..................: 5.2 GB  43 MB/s
     data_sent......................: 71 MB   583 kB/s
     http_req_blocked...............: avg=4.83µs   min=1.17µs  med=3.02µs  max=4.16ms   p(90)=4.5µs    p(95)=5.09µs   p(99.9)=60.92µs 
     http_req_connecting............: avg=1.59µs   min=0s      med=0s      max=4.13ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=100.89ms min=19.63ms med=99ms    max=307.58ms p(90)=128.01ms p(95)=137.24ms p(99.9)=179.12ms
       { expected_response:true }...: avg=100.89ms min=19.63ms med=99ms    max=307.58ms p(90)=128.01ms p(95)=137.24ms p(99.9)=179.12ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 59350
     http_req_receiving.............: avg=83.65µs  min=28.6µs  med=73.04µs max=154.65ms p(90)=106µs    p(95)=118.59µs p(99.9)=575.68µs
     http_req_sending...............: avg=21.71µs  min=5.5µs   med=14.6µs  max=135.76ms p(90)=20.16µs  p(95)=22.14µs  p(99.9)=531.85µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=100.78ms min=19.51ms med=98.89ms max=306.92ms p(90)=127.91ms p(95)=137.13ms p(99.9)=177.94ms
     http_reqs......................: 59350   485.58708/s
     iteration_duration.............: avg=101.28ms min=32.83ms med=99.27ms max=345.33ms p(90)=128.25ms p(95)=137.5ms  p(99.9)=180.78ms
     iterations.....................: 59250   484.768905/s
     success_rate...................: 100.00% ✓ 59250      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 104676     ✗ 0    
     data_received..................: 3.1 GB  25 MB/s
     data_sent......................: 42 MB   344 kB/s
     http_req_blocked...............: avg=6.74µs   min=1.38µs  med=3.51µs   max=4.34ms   p(90)=4.92µs   p(95)=5.52µs   p(99.9)=1.5ms   
     http_req_connecting............: avg=2.96µs   min=0s      med=0s       max=4.3ms    p(90)=0s       p(95)=0s       p(99.9)=1.47ms  
     http_req_duration..............: avg=171.33ms min=17.25ms med=155.68ms max=760.47ms p(90)=197.68ms p(95)=214.86ms p(99.9)=698.21ms
       { expected_response:true }...: avg=171.33ms min=17.25ms med=155.68ms max=760.47ms p(90)=197.68ms p(95)=214.86ms p(99.9)=698.21ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 34992
     http_req_receiving.............: avg=90.58µs  min=35.35µs med=83.51µs  max=80.77ms  p(90)=113.52µs p(95)=124.57µs p(99.9)=766.19µs
     http_req_sending...............: avg=29.34µs  min=6.1µs   med=17.02µs  max=114.73ms p(90)=21.64µs  p(95)=23.47µs  p(99.9)=610.89µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=171.21ms min=17.17ms med=155.56ms max=760.38ms p(90)=197.58ms p(95)=214.75ms p(99.9)=698.14ms
     http_reqs......................: 34992   286.43227/s
     iteration_duration.............: avg=172.04ms min=42.53ms med=156.05ms max=760.63ms p(90)=198.01ms p(95)=215.35ms p(99.9)=698.46ms
     iterations.....................: 34892   285.613705/s
     success_rate...................: 100.00% ✓ 34892      ✗ 0    
     vus............................: 50      min=0        max=50 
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

     checks.........................: 100.00% ✓ 99534      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   326 kB/s
     http_req_blocked...............: avg=6.56µs   min=1.15µs  med=3.24µs   max=4.39ms   p(90)=4.6µs    p(95)=5.15µs   p(99.9)=1.49ms  
     http_req_connecting............: avg=3.1µs    min=0s      med=0s       max=4.34ms   p(90)=0s       p(95)=0s       p(99.9)=1.47ms  
     http_req_duration..............: avg=180.16ms min=22.08ms med=178.81ms max=382.62ms p(90)=232.72ms p(95)=237.14ms p(99.9)=307.56ms
       { expected_response:true }...: avg=180.16ms min=22.08ms med=178.81ms max=382.62ms p(90)=232.72ms p(95)=237.14ms p(99.9)=307.56ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33278
     http_req_receiving.............: avg=88.28µs  min=29.85µs med=83.81µs  max=60.42ms  p(90)=113.26µs p(95)=123.75µs p(99.9)=577.06µs
     http_req_sending...............: avg=23.65µs  min=5.41µs  med=16.64µs  max=95.77ms  p(90)=21.05µs  p(95)=22.85µs  p(99.9)=464.26µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=180.05ms min=21.94ms med=178.68ms max=382.28ms p(90)=232.63ms p(95)=237.03ms p(99.9)=307.43ms
     http_reqs......................: 33278   271.446877/s
     iteration_duration.............: avg=180.94ms min=44.35ms med=179.43ms max=394.42ms p(90)=232.99ms p(95)=237.44ms p(99.9)=310.25ms
     iterations.....................: 33178   270.631182/s
     success_rate...................: 100.00% ✓ 33178      ✗ 0    
     vus............................: 50      min=0        max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

### Footnotes

- Benchmark hardware #1: host=bench-001, os=Linux 6.8.0-147-generic, cpu=AMD Ryzen 7 5700G with Radeon Graphics, cores=16 logical (16 CPUs), ram=122 GB

