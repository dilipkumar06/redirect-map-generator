# redirect-map-generator

Suggests a new URL for each old one by comparing paths. One URL per line in each file. Node 18+.

```bash
node redirects.js old.txt new.txt > map.csv
```

Treat it as a first draft. Read every row marked `check`, and fill `no match` rows by hand. It compares words in the address only, not page content.
