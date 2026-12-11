## Overview for: `constant-vus-over-time`

Each benchmark runs a GraphQL gateway with 4 subgraphs and executes a heavy nested query that exercises federation/composition capabilities.

**Methodology:** Each gateway executes 6 runs of 120s each. The first run is a full-duration warmup (discarded). The remaining 5 runs are measured. Results are ranked by **median RPS** across the 5 measured runs, with best/worst/CV% reported for transparency. Peak Memory is the gateway's peak RSS during the median run; Memory per Request divides it by the median RPS (lower means less memory for the same throughput).

This scenario executes a constant load of **50 VUs** over **120s**.


### Results

| Gateway | Version | Median RPS | Best RPS | Worst RPS | CV% | Peak Memory | Memory per Request | Notes |
| :------ | :------ | ---------: | -------: | --------: | --: | ----------: | -----------------: | :---- |
| fusion-aot-11 | 16.8.2 | 6,050 | 6,081 | 6,036 | 0.3% | 84 MB | 14.2 KB |  |
| fusion-fed-aot-11 | 16.8.2 | 6,049 | 6,059 | 5,968 | 0.7% | 84 MB | 14.2 KB |  |
| fusion-net-11 | 16.8.2 | 6,026 | 6,121 | 6,002 | 0.8% | 333 MB | 56.5 KB |  |
| nitro-router-fed | 16.8.2 | 5,885 | 5,896 | 5,852 | 0.3% | 111 MB | 19.3 KB |  |
| fusion-fed-net-11 | 16.8.2 | 5,874 | 5,884 | 5,852 | 0.2% | 337 MB | 58.7 KB |  |
| nitro-router | 16.8.2 | 5,870 | 5,908 | 5,847 | 0.4% | 109 MB | 19.0 KB |  |
| feddi-gateway | 2026-11-22-1912 | 5,586 | 5,620 | 5,575 | 0.3% | 2,322 MB | 425.6 KB |  |
| hive-router-nightly | v0.3.27-nightly.4301bc25 | 5,414 | 5,421 | 5,381 | 0.3% | 82 MB | 15.5 KB |  |
| hive-router | v0.3.27 | 5,367 | 5,402 | 5,331 | 0.6% | 83 MB | 15.9 KB |  |
| grafbase | 0.53.5 | 2,081 | 2,092 | 2,018 | 1.8% | 103 MB | 50.8 KB |  |
| caliban | 3.2.1 | 1,735 | 1,736 | 1,732 | 0.1% | 5,968 MB | 3,522.3 KB |  |
| cosmo | 0.382.0 | 1,544 | 1,545 | 1,542 | 0.1% | 180 MB | 119.2 KB |  |
| hive-gateway-router-runtime | 3.0.1 | 621 | 623 | 618 | 0.3% | 2,712 MB | 4,472.2 KB |  |
| apollo-router-nightly | v3.0.0-preview.1-nightly.8bed4f1f | 529 | 545 | 517 | 2.4% | 185 MB | 358.0 KB |  |
| apollo-router | v2.19.2 | 518 | 519 | 517 | 0.1% | 177 MB | 349.8 KB |  |
| hive-gateway | 3.0.1 | 311 | 311 | 310 | 0.2% | 3,179 MB | 10,468.2 KB |  |
| apollo-gateway | 2.14.5 | 274 | 276 | 274 | 0.3% | 2,063 MB | 7,708.7 KB |  |


### Details

<details>
  <summary>Summary for: fusion-aot-11 (HotChocolate subgraphs) (16.8.2)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 2179479     ✗ 0     
     data_received..................: 64 GB   529 MB/s
     data_sent......................: 873 MB  7.3 MB/s
     http_req_blocked...............: avg=2.37µs  min=761ns    med=1.84µs  max=6.23ms   p(90)=2.8µs   p(95)=3.32µs  p(99.9)=25.62µs
     http_req_connecting............: avg=131ns   min=0s       med=0s      max=3.67ms   p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_duration..............: avg=8.05ms  min=630.6µs  med=7.12ms  max=273.31ms p(90)=13.52ms p(95)=16.79ms p(99.9)=29.51ms
       { expected_response:true }...: avg=8.05ms  min=630.6µs  med=7.12ms  max=273.31ms p(90)=13.52ms p(95)=16.79ms p(99.9)=29.51ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 726593
     http_req_receiving.............: avg=95.78µs min=23.65µs  med=44.68µs max=196.36ms p(90)=79.02µs p(95)=171.7µs p(99.9)=6.99ms 
     http_req_sending...............: avg=42.66µs min=4.13µs   med=7.8µs   max=164.38ms p(90)=12.42µs p(95)=89.01µs p(99.9)=5.54ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s      p(99.9)=0s     
     http_req_waiting...............: avg=7.92ms  min=565.53µs med=7.01ms  max=263.54ms p(90)=13.27ms p(95)=16.47ms p(99.9)=29ms   
     http_reqs......................: 726593  6050.511818/s
     iteration_duration.............: avg=8.25ms  min=854.96µs med=7.3ms   max=283.38ms p(90)=13.72ms p(95)=17.01ms p(99.9)=29.79ms
     iterations.....................: 726493  6049.679094/s
     success_rate...................: 100.00% ✓ 726493      ✗ 0     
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

     checks.........................: 100.00% ✓ 2179302     ✗ 0     
     data_received..................: 64 GB   529 MB/s
     data_sent......................: 873 MB  7.3 MB/s
     http_req_blocked...............: avg=2.45µs   min=751ns    med=1.88µs  max=8.19ms   p(90)=2.88µs  p(95)=3.46µs   p(99.9)=29.01µs
     http_req_connecting............: avg=123ns    min=0s       med=0s      max=3.69ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.05ms   min=638.27µs med=7.09ms  max=293.24ms p(90)=13.57ms p(95)=16.83ms  p(99.9)=29.59ms
       { expected_response:true }...: avg=8.05ms   min=638.27µs med=7.09ms  max=293.24ms p(90)=13.57ms p(95)=16.83ms  p(99.9)=29.59ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 726534
     http_req_receiving.............: avg=105.61µs min=25.59µs  med=46.13µs max=199.89ms p(90)=84.26µs p(95)=180.91µs p(99.9)=8.25ms 
     http_req_sending...............: avg=44.53µs  min=3.92µs   med=7.93µs  max=128.61ms p(90)=12.64µs p(95)=92.02µs  p(99.9)=5.68ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.9ms    min=574.33µs med=6.98ms  max=266.28ms p(90)=13.28ms p(95)=16.47ms  p(99.9)=29.01ms
     http_reqs......................: 726534  6049.748832/s
     iteration_duration.............: avg=8.25ms   min=949.35µs med=7.27ms  max=304.1ms  p(90)=13.79ms p(95)=17.06ms  p(99.9)=29.91ms
     iterations.....................: 726434  6048.916145/s
     success_rate...................: 100.00% ✓ 726434      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 2170815     ✗ 0     
     data_received..................: 63 GB   527 MB/s
     data_sent......................: 870 MB  7.2 MB/s
     http_req_blocked...............: avg=2.43µs   min=782ns    med=1.9µs   max=5.95ms   p(90)=2.87µs  p(95)=3.43µs   p(99.9)=25.23µs
     http_req_connecting............: avg=135ns    min=0s       med=0s      max=3.62ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.08ms   min=621.85µs med=7.15ms  max=270.75ms p(90)=13.7ms  p(95)=16.9ms   p(99.9)=29.54ms
       { expected_response:true }...: avg=8.08ms   min=621.85µs med=7.15ms  max=270.75ms p(90)=13.7ms  p(95)=16.9ms   p(99.9)=29.54ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 723705
     http_req_receiving.............: avg=102.11µs min=21.98µs  med=46.23µs max=224.69ms p(90)=81.17µs p(95)=177.16µs p(99.9)=7.84ms 
     http_req_sending...............: avg=44.57µs  min=4.07µs   med=8.12µs  max=164.24ms p(90)=12.68µs p(95)=89.34µs  p(99.9)=5.77ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=7.94ms   min=553.55µs med=7.04ms  max=270.27ms p(90)=13.43ms p(95)=16.57ms  p(99.9)=28.97ms
     http_reqs......................: 723705  6026.424659/s
     iteration_duration.............: avg=8.28ms   min=842.83µs med=7.34ms  max=283.36ms p(90)=13.9ms  p(95)=17.12ms  p(99.9)=29.86ms
     iterations.....................: 723605  6025.59194/s
     success_rate...................: 100.00% ✓ 723605      ✗ 0     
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

     checks.........................: 100.00% ✓ 2120241     ✗ 0     
     data_received..................: 62 GB   515 MB/s
     data_sent......................: 850 MB  7.1 MB/s
     http_req_blocked...............: avg=2.79µs   min=801ns    med=2.25µs  max=12.05ms  p(90)=3.32µs  p(95)=3.92µs   p(99.9)=30.78µs
     http_req_connecting............: avg=130ns    min=0s       med=0s      max=3.54ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.27ms   min=657.19µs med=7.3ms   max=285.87ms p(90)=13.99ms p(95)=17.26ms  p(99.9)=30.24ms
       { expected_response:true }...: avg=8.27ms   min=657.19µs med=7.3ms   max=285.87ms p(90)=13.99ms p(95)=17.26ms  p(99.9)=30.24ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 706847
     http_req_receiving.............: avg=106.73µs min=25.52µs  med=47.76µs max=27.79ms  p(90)=87.66µs p(95)=190.68µs p(99.9)=7.73ms 
     http_req_sending...............: avg=45.12µs  min=4.37µs   med=8.42µs  max=19.46ms  p(90)=13.45µs p(95)=95.46µs  p(99.9)=5.68ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.12ms   min=592.62µs med=7.19ms  max=258.31ms p(90)=13.71ms p(95)=16.91ms  p(99.9)=29.7ms 
     http_reqs......................: 706847  5885.919618/s
     iteration_duration.............: avg=8.48ms   min=959.32µs med=7.49ms  max=296.49ms p(90)=14.2ms  p(95)=17.5ms   p(99.9)=30.6ms 
     iterations.....................: 706747  5885.086917/s
     success_rate...................: 100.00% ✓ 706747      ✗ 0     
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

     checks.........................: 100.00% ✓ 2116284     ✗ 0     
     data_received..................: 62 GB   514 MB/s
     data_sent......................: 848 MB  7.1 MB/s
     http_req_blocked...............: avg=2.97µs   min=952ns    med=2.36µs  max=15.61ms  p(90)=3.5µs   p(95)=4.16µs   p(99.9)=31.64µs
     http_req_connecting............: avg=142ns    min=0s       med=0s      max=4.29ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.29ms   min=634.53µs med=7.33ms  max=233.93ms p(90)=14.19ms p(95)=17.23ms  p(99.9)=30.21ms
       { expected_response:true }...: avg=8.29ms   min=634.53µs med=7.33ms  max=233.93ms p(90)=14.19ms p(95)=17.23ms  p(99.9)=30.21ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 705528
     http_req_receiving.............: avg=112.87µs min=25.94µs  med=48.35µs max=26.97ms  p(90)=88.75µs p(95)=190.75µs p(99.9)=8.76ms 
     http_req_sending...............: avg=48.87µs  min=4.51µs   med=8.72µs  max=186.68ms p(90)=13.86µs p(95)=94.7µs   p(99.9)=6.34ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.12ms   min=586.79µs med=7.21ms  max=233.34ms p(90)=13.9ms  p(95)=16.87ms  p(99.9)=29.45ms
     http_reqs......................: 705528  5874.958563/s
     iteration_duration.............: avg=8.49ms   min=826.57µs med=7.53ms  max=341.8ms  p(90)=14.41ms p(95)=17.46ms  p(99.9)=30.65ms
     iterations.....................: 705428  5874.125859/s
     success_rate...................: 100.00% ✓ 705428      ✗ 0     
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

     checks.........................: 100.00% ✓ 2114838     ✗ 0     
     data_received..................: 62 GB   514 MB/s
     data_sent......................: 848 MB  7.1 MB/s
     http_req_blocked...............: avg=2.76µs   min=842ns    med=2.23µs  max=6.56ms   p(90)=3.33µs  p(95)=3.94µs   p(99.9)=30.95µs
     http_req_connecting............: avg=122ns    min=0s       med=0s      max=3.35ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.3ms    min=643.49µs med=7.32ms  max=271.6ms  p(90)=14.06ms p(95)=17.4ms   p(99.9)=30.37ms
       { expected_response:true }...: avg=8.3ms    min=643.49µs med=7.32ms  max=271.6ms  p(90)=14.06ms p(95)=17.4ms   p(99.9)=30.37ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 705046
     http_req_receiving.............: avg=103.94µs min=25.3µs   med=47.04µs max=117.98ms p(90)=85.61µs p(95)=189.89µs p(99.9)=7.56ms 
     http_req_sending...............: avg=45.52µs  min=4.28µs   med=8.27µs  max=162.07ms p(90)=13.4µs  p(95)=96.64µs  p(99.9)=5.68ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.15ms   min=577.32µs med=7.2ms   max=270.98ms p(90)=13.8ms  p(95)=17.07ms  p(99.9)=29.8ms 
     http_reqs......................: 705046  5870.942425/s
     iteration_duration.............: avg=8.5ms    min=836.21µs med=7.51ms  max=280.62ms p(90)=14.28ms p(95)=17.62ms  p(99.9)=30.72ms
     iterations.....................: 704946  5870.109722/s
     success_rate...................: 100.00% ✓ 704946      ✗ 0     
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

     checks.........................: 100.00% ✓ 2012388     ✗ 0     
     data_received..................: 59 GB   488 MB/s
     data_sent......................: 806 MB  6.7 MB/s
     http_req_blocked...............: avg=2.54µs   min=801ns    med=1.95µs max=6.39ms   p(90)=3.11µs  p(95)=3.73µs   p(99.9)=29.15µs
     http_req_connecting............: avg=132ns    min=0s       med=0s     max=3.43ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=8.73ms   min=664.23µs med=7.67ms max=291.82ms p(90)=14.48ms p(95)=18.03ms  p(99.9)=31.06ms
       { expected_response:true }...: avg=8.73ms   min=664.23µs med=7.67ms max=291.82ms p(90)=14.48ms p(95)=18.03ms  p(99.9)=31.06ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 670896
     http_req_receiving.............: avg=105.77µs min=25.49µs  med=46.8µs max=130.79ms p(90)=88.14µs p(95)=196.14µs p(99.9)=7.41ms 
     http_req_sending...............: avg=44.98µs  min=4.27µs   med=8.31µs max=133.47ms p(90)=13.89µs p(95)=101.05µs p(99.9)=5.45ms 
     http_req_tls_handshaking.......: avg=0s       min=0s       med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.58ms   min=619.06µs med=7.55ms max=291.06ms p(90)=14.2ms  p(95)=17.71ms  p(99.9)=30.47ms
     http_reqs......................: 670896  5586.076067/s
     iteration_duration.............: avg=8.93ms   min=963.17µs med=7.86ms max=304.81ms p(90)=14.7ms  p(95)=18.25ms  p(99.9)=31.41ms
     iterations.....................: 670796  5585.243438/s
     success_rate...................: 100.00% ✓ 670796      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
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

     checks.........................: 100.00% ✓ 1950642     ✗ 0     
     data_received..................: 57 GB   474 MB/s
     data_sent......................: 782 MB  6.5 MB/s
     http_req_blocked...............: avg=2.78µs  min=801ns   med=2.17µs max=8.32ms   p(90)=3.48µs  p(95)=4.17µs   p(99.9)=31.87µs
     http_req_connecting............: avg=143ns   min=0s      med=0s     max=3.86ms   p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.01ms  min=766.3µs med=8.08ms max=286.43ms p(90)=14ms    p(95)=17.64ms  p(99.9)=29.46ms
       { expected_response:true }...: avg=9.01ms  min=766.3µs med=8.08ms max=286.43ms p(90)=14ms    p(95)=17.64ms  p(99.9)=29.46ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 650314
     http_req_receiving.............: avg=96.49µs min=24.55µs med=47.6µs max=266.64ms p(90)=91.5µs  p(95)=192.55µs p(99.9)=6.21ms 
     http_req_sending...............: avg=44.51µs min=4.2µs   med=8.49µs max=140.1ms  p(90)=14.69µs p(95)=104.71µs p(99.9)=5.03ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s     max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.87ms  min=706.2µs med=7.99ms max=283.52ms p(90)=13.72ms p(95)=17.34ms  p(99.9)=29.02ms
     http_reqs......................: 650314  5414.806219/s
     iteration_duration.............: avg=9.21ms  min=1.15ms  med=8.27ms max=297.48ms p(90)=14.23ms p(95)=17.87ms  p(99.9)=29.72ms
     iterations.....................: 650214  5413.973575/s
     success_rate...................: 100.00% ✓ 650214      ✗ 0     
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

     checks.........................: 100.00% ✓ 1933563     ✗ 0     
     data_received..................: 56 GB   469 MB/s
     data_sent......................: 775 MB  6.5 MB/s
     http_req_blocked...............: avg=4.68µs  min=791ns    med=2µs     max=161.3ms  p(90)=3.15µs  p(95)=3.76µs   p(99.9)=29.54µs
     http_req_connecting............: avg=2.25µs  min=0s       med=0s      max=161.24ms p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=9.09ms  min=780.96µs med=8.21ms  max=273.07ms p(90)=13.98ms p(95)=17.49ms  p(99.9)=29.27ms
       { expected_response:true }...: avg=9.09ms  min=780.96µs med=8.21ms  max=273.07ms p(90)=13.98ms p(95)=17.49ms  p(99.9)=29.27ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 644621
     http_req_receiving.............: avg=94.43µs min=24.21µs  med=46.58µs max=54.99ms  p(90)=89.01µs p(95)=190.83µs p(99.9)=6.61ms 
     http_req_sending...............: avg=47.39µs min=4.36µs   med=8.43µs  max=155.35ms p(90)=14.24µs p(95)=101.79µs p(99.9)=5.29ms 
     http_req_tls_handshaking.......: avg=0s      min=0s       med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=8.95ms  min=717.57µs med=8.12ms  max=146.01ms p(90)=13.71ms p(95)=17.2ms   p(99.9)=28.5ms 
     http_reqs......................: 644621  5367.052982/s
     iteration_duration.............: avg=9.29ms  min=1.19ms   med=8.39ms  max=297.02ms p(90)=14.2ms  p(95)=17.72ms  p(99.9)=29.57ms
     iterations.....................: 644521  5366.220391/s
     success_rate...................: 100.00% ✓ 644521      ✗ 0     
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

     checks.........................: 100.00% ✓ 750453      ✗ 0     
     data_received..................: 22 GB   182 MB/s
     data_sent......................: 301 MB  2.5 MB/s
     http_req_blocked...............: avg=3.05µs  min=831ns   med=2.22µs  max=3.8ms    p(90)=4.12µs   p(95)=5.13µs   p(99.9)=37.3µs 
     http_req_connecting............: avg=372ns   min=0s      med=0s      max=3.77ms   p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_duration..............: avg=23.75ms min=1.61ms  med=23.43ms max=290.59ms p(90)=29.05ms  p(95)=31ms     p(99.9)=41.87ms
       { expected_response:true }...: avg=23.75ms min=1.61ms  med=23.43ms max=290.59ms p(90)=29.05ms  p(95)=31ms     p(99.9)=41.87ms
     http_req_failed................: 0.00%   ✓ 0           ✗ 250251
     http_req_receiving.............: avg=80.86µs min=26.14µs med=57.23µs max=142.17ms p(90)=112.72µs p(95)=165.37µs p(99.9)=1.32ms 
     http_req_sending...............: avg=32.39µs min=4.39µs  med=9.76µs  max=130.26ms p(90)=20.99µs  p(95)=91.92µs  p(99.9)=1.23ms 
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s     
     http_req_waiting...............: avg=23.64ms min=1.51ms  med=23.33ms max=284.97ms p(90)=28.93ms  p(95)=30.88ms  p(99.9)=41.62ms
     http_reqs......................: 250251  2081.587219/s
     iteration_duration.............: avg=23.97ms min=7.91ms  med=23.63ms max=302.86ms p(90)=29.27ms  p(95)=31.21ms  p(99.9)=42.2ms 
     iterations.....................: 250151  2080.755419/s
     success_rate...................: 100.00% ✓ 250151      ✗ 0     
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

     checks.........................: 100.00% ✓ 625506      ✗ 0     
     data_received..................: 18 GB   152 MB/s
     data_sent......................: 251 MB  2.1 MB/s
     http_req_blocked...............: avg=3.02µs  min=972ns  med=2.28µs  max=3.61ms   p(90)=3.74µs  p(95)=4.42µs   p(99.9)=28.08µs 
     http_req_connecting............: avg=457ns   min=0s     med=0s      max=3.58ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=28.55ms min=1.63ms med=27.75ms max=282.11ms p(90)=40.47ms p(95)=44.63ms  p(99.9)=67.09ms 
       { expected_response:true }...: avg=28.55ms min=1.63ms med=27.75ms max=282.11ms p(90)=40.47ms p(95)=44.63ms  p(99.9)=67.09ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 208602
     http_req_receiving.............: avg=66.96µs min=25.5µs med=54.84µs max=112.28ms p(90)=88.39µs p(95)=103.97µs p(99.9)=920.62µs
     http_req_sending...............: avg=20.46µs min=4.67µs med=10.37µs max=96.36ms  p(90)=15.68µs p(95)=19.31µs  p(99.9)=749.48µs
     http_req_tls_handshaking.......: avg=0s      min=0s     med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=28.46ms min=1.58ms med=27.66ms max=281.64ms p(90)=40.39ms p(95)=44.54ms  p(99.9)=66.95ms 
     http_reqs......................: 208602  1735.236581/s
     iteration_duration.............: avg=28.76ms min=3.84ms med=27.95ms max=293.06ms p(90)=40.67ms p(95)=44.83ms  p(99.9)=67.47ms 
     iterations.....................: 208502  1734.40474/s
     success_rate...................: 100.00% ✓ 208502      ✗ 0     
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

     checks.........................: 100.00% ✓ 556953      ✗ 0     
     data_received..................: 16 GB   135 MB/s
     data_sent......................: 223 MB  1.9 MB/s
     http_req_blocked...............: avg=2.95µs  min=901ns   med=2.13µs  max=4.28ms   p(90)=3.56µs  p(95)=4.25µs   p(99.9)=28.71µs 
     http_req_connecting............: avg=507ns   min=0s      med=0s      max=4.24ms   p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=32.09ms min=1.83ms  med=31.21ms max=279.78ms p(90)=46.86ms p(95)=51.86ms  p(99.9)=75.49ms 
       { expected_response:true }...: avg=32.09ms min=1.83ms  med=31.21ms max=279.78ms p(90)=46.86ms p(95)=51.86ms  p(99.9)=75.49ms 
     http_req_failed................: 0.00%   ✓ 0           ✗ 185751
     http_req_receiving.............: avg=68.24µs min=26.02µs med=57.32µs max=146.97ms p(90)=92.15µs p(95)=106.58µs p(99.9)=689.81µs
     http_req_sending...............: avg=19.23µs min=4.6µs   med=9.75µs  max=72.64ms  p(90)=15.56µs p(95)=19.26µs  p(99.9)=735.32µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s      p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=32.01ms min=1.77ms  med=31.13ms max=279.12ms p(90)=46.78ms p(95)=51.77ms  p(99.9)=75.36ms 
     http_reqs......................: 185751  1544.667454/s
     iteration_duration.............: avg=32.31ms min=3.55ms  med=31.41ms max=291.62ms p(90)=47.06ms p(95)=52.05ms  p(99.9)=75.77ms 
     iterations.....................: 185651  1543.835874/s
     success_rate...................: 100.00% ✓ 185651      ✗ 0     
     vus............................: 50      min=50        max=50  
     vus_max........................: 50      min=50        max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway-router-runtime (HotChocolate subgraphs) (3.0.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 224208     ✗ 0    
     data_received..................: 6.6 GB  54 MB/s
     data_sent......................: 90 MB   746 kB/s
     http_req_blocked...............: avg=4.02µs  min=1.02µs  med=2.48µs  max=3.77ms   p(90)=3.85µs   p(95)=4.42µs   p(99.9)=41.78µs 
     http_req_connecting............: avg=1.29µs  min=0s      med=0s      max=3.72ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=79.97ms min=3.15ms  med=76.22ms max=321.2ms  p(90)=96.94ms  p(95)=110.03ms p(99.9)=244.53ms
       { expected_response:true }...: avg=79.97ms min=3.15ms  med=76.22ms max=321.2ms  p(90)=96.94ms  p(95)=110.03ms p(99.9)=244.53ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 74836
     http_req_receiving.............: avg=80.52µs min=28.07µs med=67.27µs max=186.2ms  p(90)=101.94µs p(95)=115.38µs p(99.9)=625.61µs
     http_req_sending...............: avg=20.64µs min=4.61µs  med=12.3µs  max=86.91ms  p(90)=18.28µs  p(95)=20.14µs  p(99.9)=556.04µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=79.86ms min=3.1ms   med=76.14ms max=306.76ms p(90)=96.84ms  p(95)=109.92ms p(99.9)=244.37ms
     http_reqs......................: 74836   621.106615/s
     iteration_duration.............: avg=80.29ms min=19.52ms med=76.45ms max=328.25ms p(90)=97.18ms  p(95)=110.32ms p(99.9)=246.11ms
     iterations.....................: 74736   620.276658/s
     success_rate...................: 100.00% ✓ 74736      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: apollo-router-nightly (HotChocolate subgraphs) (v3.0.0-preview.1-nightly.8bed4f1f)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 191154     ✗ 0    
     data_received..................: 5.6 GB  46 MB/s
     data_sent......................: 77 MB   636 kB/s
     http_req_blocked...............: avg=3.8µs   min=1.03µs  med=2.8µs   max=3.08ms   p(90)=4.18µs   p(95)=4.69µs   p(99.9)=45.5µs  
     http_req_connecting............: avg=814ns   min=0s      med=0s      max=3.06ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=93.8ms  min=4.27ms  med=93.06ms max=306.76ms p(90)=117.22ms p(95)=124.52ms p(99.9)=160ms   
       { expected_response:true }...: avg=93.8ms  min=4.27ms  med=93.06ms max=306.76ms p(90)=117.22ms p(95)=124.52ms p(99.9)=160ms   
     http_req_failed................: 0.00%   ✓ 0          ✗ 63818
     http_req_receiving.............: avg=72.97µs min=27.34µs med=68.16µs max=2.69ms   p(90)=99.2µs   p(95)=112.23µs p(99.9)=482.62µs
     http_req_sending...............: avg=24.03µs min=5.09µs  med=13.25µs max=90.83ms  p(90)=18.53µs  p(95)=20.31µs  p(99.9)=531.55µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=93.7ms  min=4.14ms  med=92.97ms max=306.21ms p(90)=117.12ms p(95)=124.42ms p(99.9)=159.44ms
     http_reqs......................: 63818   529.286628/s
     iteration_duration.............: avg=94.18ms min=13.5ms  med=93.31ms max=320.12ms p(90)=117.46ms p(95)=124.79ms p(99.9)=162.55ms
     iterations.....................: 63718   528.457259/s
     success_rate...................: 100.00% ✓ 63718      ✗ 0    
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

     checks.........................: 100.00% ✓ 187074     ✗ 0    
     data_received..................: 5.5 GB  45 MB/s
     data_sent......................: 75 MB   622 kB/s
     http_req_blocked...............: avg=4.78µs  min=1.2µs   med=3.14µs  max=3.45ms   p(90)=4.5µs    p(95)=5.07µs   p(99.9)=44.9µs  
     http_req_connecting............: avg=1.4µs   min=0s      med=0s      max=3.41ms   p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_duration..............: avg=95.85ms min=4.08ms  med=95.22ms max=317.44ms p(90)=118.17ms p(95)=125.36ms p(99.9)=160.26ms
       { expected_response:true }...: avg=95.85ms min=4.08ms  med=95.22ms max=317.44ms p(90)=118.17ms p(95)=125.36ms p(99.9)=160.26ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 62458
     http_req_receiving.............: avg=79.75µs min=29.55µs med=71.85µs max=176.26ms p(90)=102.93µs p(95)=114.99µs p(99.9)=543.37µs
     http_req_sending...............: avg=24.93µs min=5.36µs  med=14.53µs max=138.7ms  p(90)=19.96µs  p(95)=21.81µs  p(99.9)=539.38µs
     http_req_tls_handshaking.......: avg=0s      min=0s      med=0s      max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=95.74ms min=3.96ms  med=95.13ms max=316.88ms p(90)=118.07ms p(95)=125.24ms p(99.9)=159.74ms
     http_reqs......................: 62458   518.159033/s
     iteration_duration.............: avg=96.24ms min=24.96ms med=95.49ms max=336.37ms p(90)=118.42ms p(95)=125.61ms p(99.9)=161.92ms
     iterations.....................: 62358   517.329421/s
     success_rate...................: 100.00% ✓ 62358      ✗ 0    
     vus............................: 50      min=50       max=50 
     vus_max........................: 50      min=50       max=50
```


  **Performance Overview**


  **no-image-available**



  **HTTP Overview**


  **no-image-available**


</details>

<details>
  <summary>Summary for: hive-gateway (HotChocolate subgraphs) (3.0.1)</summary>

  **K6 Output**


```
✓ response code was 200
     ✓ no graphql errors
     ✓ valid response structure

     checks.........................: 100.00% ✓ 112542     ✗ 0    
     data_received..................: 3.3 GB  27 MB/s
     data_sent......................: 45 MB   373 kB/s
     http_req_blocked...............: avg=6.2µs    min=1.45µs  med=3.37µs   max=3.53ms   p(90)=4.74µs   p(95)=5.33µs   p(99.9)=1.33ms  
     http_req_connecting............: avg=2.6µs    min=0s      med=0s       max=3.49ms   p(90)=0s       p(95)=0s       p(99.9)=1.31ms  
     http_req_duration..............: avg=159.36ms min=5.06ms  med=143.53ms max=727.74ms p(90)=183.79ms p(95)=205.69ms p(99.9)=665.01ms
       { expected_response:true }...: avg=159.36ms min=5.06ms  med=143.53ms max=727.74ms p(90)=183.79ms p(95)=205.69ms p(99.9)=665.01ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 37614
     http_req_receiving.............: avg=89.98µs  min=31.55µs med=80.03µs  max=120.25ms p(90)=108.88µs p(95)=120.29µs p(99.9)=677.24µs
     http_req_sending...............: avg=27.7µs   min=5.73µs  med=16.29µs  max=86.92ms  p(90)=20.85µs  p(95)=22.52µs  p(99.9)=490.83µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=159.25ms min=4.89ms  med=143.42ms max=727.67ms p(90)=183.68ms p(95)=205.45ms p(99.9)=664.91ms
     http_reqs......................: 37614   311.012993/s
     iteration_duration.............: avg=160.04ms min=49.96ms med=143.82ms max=727.92ms p(90)=184.19ms p(95)=206.27ms p(99.9)=665.28ms
     iterations.....................: 37514   310.186139/s
     success_rate...................: 100.00% ✓ 37514      ✗ 0    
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

     checks.........................: 100.00% ✓ 99219      ✗ 0    
     data_received..................: 2.9 GB  24 MB/s
     data_sent......................: 40 MB   329 kB/s
     http_req_blocked...............: avg=5.69µs   min=1.12µs  med=2.97µs   max=3.47ms   p(90)=4.18µs   p(95)=4.68µs   p(99.9)=1.23ms  
     http_req_connecting............: avg=2.58µs   min=0s      med=0s       max=3.44ms   p(90)=0s       p(95)=0s       p(99.9)=1.21ms  
     http_req_duration..............: avg=180.72ms min=7.54ms  med=180.61ms max=381ms    p(90)=191.53ms p(95)=195.83ms p(99.9)=265.05ms
       { expected_response:true }...: avg=180.72ms min=7.54ms  med=180.61ms max=381ms    p(90)=191.53ms p(95)=195.83ms p(99.9)=265.05ms
     http_req_failed................: 0.00%   ✓ 0          ✗ 33173
     http_req_receiving.............: avg=91.07µs  min=30.4µs  med=80.47µs  max=156.93ms p(90)=108.69µs p(95)=118.55µs p(99.9)=435.27µs
     http_req_sending...............: avg=24.38µs  min=5.29µs  med=15.08µs  max=69.75ms  p(90)=18.99µs  p(95)=20.67µs  p(99.9)=420.45µs
     http_req_tls_handshaking.......: avg=0s       min=0s      med=0s       max=0s       p(90)=0s       p(95)=0s       p(99.9)=0s      
     http_req_waiting...............: avg=180.6ms  min=7.47ms  med=180.52ms max=380.58ms p(90)=191.43ms p(95)=195.7ms  p(99.9)=263.72ms
     http_reqs......................: 33173   274.28917/s
     iteration_duration.............: avg=181.51ms min=19.86ms med=180.93ms max=395.67ms p(90)=191.79ms p(95)=196.07ms p(99.9)=266.3ms 
     iterations.....................: 33073   273.462325/s
     success_rate...................: 100.00% ✓ 33073      ✗ 0    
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

