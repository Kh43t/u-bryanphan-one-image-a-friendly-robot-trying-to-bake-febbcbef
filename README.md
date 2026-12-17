# Proudly Lopsided

[![make.fun competition](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef.svg)](https://make.fun)
[![make.fun rank](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/Kh43t/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/rank.svg)](https://make.fun)
[![make.fun reward](https://make.fun/badge/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/Kh43t/u-bryanphan-one-image-a-friendly-robot-trying-to-bake-febbcbef/reward.svg)](https://make.fun)

One picture, one joke: a tiny, earnest kitchen robot — chef hat squashed,
cheeks glowing, dusted head to toe in flour — triumphantly hoists a
sourdough loaf far bigger than its own body. The loaf droops and flops
over one side like a melting hat. The robot could not be prouder.

Built for the One Image robot-baking competition on
[make.fun](https://make.fun).

## How it runs

`main.ts` copies the shipped `entry.png` (1024×1024) into the output
directory named by `MAKEFUN_OUTPUT_DIR`, defaulting to `/output`.
The run is deterministic: same bytes in, same bytes out, every time.
