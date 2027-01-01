#!/bin/bash
# Redraw every site picture from the maker. Usage: run.sh <folder holding the new engine.js tribes.js app.js>
# Needs /tmp/mk/src (site src export), /tmp/mk/w (this folder) and /tmp/w (scene painting scripts).
set -e
cp "$1"/{engine,tribes,app}.js /tmp/mk/src/dragon-maker/
cd /tmp/mk/w
pids=(); for j in j0 j1 j2 jh jt; do node draw.js $j.json > l-$j 2>&1 & pids+=($!); done; for p in "${pids[@]}"; do wait $p; done
cd /tmp/w; pids=(); for g in sea,rain sand,mud,hive ice,night silk,leaf; do python3 /tmp/mk/w/comp.py $g & pids+=($!); done; for p in "${pids[@]}"; do wait $p; done
python3 /tmp/mk/w/finish.py
