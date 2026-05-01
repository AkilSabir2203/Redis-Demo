# 🚀 BENCHMARK RESULTS

## Basic Statistics

| Metric | Before Redis | After Redis |
| --- | ---: | ---: |
| Total Requests | 139601 | 387058 |
| Errors | 0 | 0 |
| Timeouts | 0 | 0 |
| Duration (s) | 60.1 | 60.06 |

## Latency (ms)

| Metric | Before Redis | After Redis |
| --- | ---: | ---: |
| Average | 42.51 | 14.99 |
| Min | 35.00 | 3.00 |
| Max | 405.00 | 300.00 |
| Std Dev | 11.02 | 3.15 |

## Latency Percentiles

| Percentile | Before Redis | After Redis |
| --- | ---: | ---: |
| p0.001 | 35.00ms | 5.00ms |
| p1 | 36.00ms | 14.00ms |
| p2.5 | 36.00ms | 14.00ms |
| p10 | 37.00ms | 14.00ms |
| p25 | 37.00ms | 14.00ms |
| p50 (median) | 38.00ms | 15.00ms |
| p75 | 42.00ms | 15.00ms |
| p90 | 58.00ms | 16.00ms |
| p97.5 | 70.00ms | 19.00ms |
| p99 | 77.00ms | 22.00ms |
| p99.9 | 133.00ms | 32.00ms |

## Requests per Second

| Metric | Before Redis | After Redis |
| --- | ---: | ---: |
| Average | 2327.06 | 6451.40 |
| Min | 1101.00 | 4755.00 |
| Max | 2598.00 | 6739.00 |
| Total | 139601.00 | 387058.00 |
| Sent | 139701.00 | 387158.00 |

## Throughput (KB/s)

| Metric | Before Redis | After Redis |
| --- | ---: | ---: |
| Average | 2431.13 | 6740.80 |
| Min | 1150.46 | 4968.60 |
| Max | 2714.71 | 7041.73 |
| Total (KB) | 145872.14 | 404445.37 |