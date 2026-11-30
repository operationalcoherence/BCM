"""v346: "self-determinism" becomes "self-determination" in On the Pursuit of Goals in Social Environments.
Usage: python3 tools/patches/v346.py gsm-readable.js  (run on v345)"""
import sys
P = sys.argv[1]; s = open(P).read()
assert s.count("self-determinism") == 1
s = s.replace("self-determinism", "self-determination")
open(P, "w").write(s)
print("v346 applied")
