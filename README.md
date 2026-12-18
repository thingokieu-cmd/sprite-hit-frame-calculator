# Sprite Hit Frame Calculator

[Open the calculator](https://thingokieu-cmd.github.io/sprite-hit-frame-calculator/) · [简体中文](https://thingokieu-cmd.github.io/sprite-hit-frame-calculator/zh.html) · [Try a missed hit](https://thingokieu-cmd.github.io/sprite-hit-frame-calculator/#3/120/2/2/60/) · [Try a longer impact](https://thingokieu-cmd.github.io/sprite-hit-frame-calculator/#8/12/4/5/60/1,1,1,2,1,1,1,1)

![Eight animation frames at 12 FPS. Frames 4 and 5 are active from 250 to 416.67 milliseconds.](preview.png)

A free, offline-capable timing tool by [FrameSprite](https://www.framesprite.com/?utm_source=github&utm_medium=referral&utm_campaign=hit_frame_calculator&utm_content=readme). Preview startup, active and recovery poses, check a hit window against a fixed simulation rate and export the per-frame schedule as a CSV. No account, file upload, package install or build step.

## Try it in 30 seconds

1. Select **Slash**. With 8 displayed frames at 12 FPS, set frames 4 through 5 as active.
2. At 60 Hz, tick 15 first sees the hit. Tick 25 sees the start of recovery. That gives **10 active samples**.
3. Set frame holds to `1,1,1,2,1,1,1,1`. Contact still starts at 250 ms. The window now closes at 500 ms.
4. Scrub through the poses, copy the timing link or download the CSV. For offline use, download `index.html` and open it locally. The share button creates a link to the online version.

## Try the sprite sheet

Choose **Download sample PNG** under the [calculator](https://thingokieu-cmd.github.io/sprite-hit-frame-calculator/). Open the [FrameSprite slicer](https://www.framesprite.com/tools/sprite-sheet?utm_source=github&utm_medium=referral&utm_campaign=hit_frame_calculator&utm_content=readme_slice#slice) and select the PNG. Set **4 columns** and **2 rows** to get eight transparent 256 × 256 frames. With row-major order, the two contact poses are at the end of the first row and the start of the second. The example sheet stays fixed when you edit the timing. The CSV follows your edits.

## Why a one-frame hit can miss

With a 120 FPS clip sampled at 60 Hz, frame 2 starts after the first tick and ends exactly when the second tick begins. A system that only checks the current pose at each tick misses that window. The calculator flags this case. Your engine may instead process events crossed between samples.

| Quantity | Convention |
| --- | --- |
| Frames | 1-based, inclusive first and last active poses |
| Holds | Whole playback slots, 1–60 per pose. Blank means 1 each. |
| Frame duration | 1,000 × hold / animation FPS, in milliseconds |
| Tick range | Zero-based. Round both time boundaries up to the next tick index, including an exact match. The end index is excluded. |
| CSV | One row per frame with phase, hold, start, exclusive end, tick range, FPS and Hz |

Tick 0 aligns with the beginning of the clip. No time scaling, hitstop or collision detection is simulated. Timing data stays in the browser. Shared URLs contain only numbers and separators after the hash.

## Continue with your own art

- [Animate a character image](https://www.framesprite.com/character?utm_source=github&utm_medium=referral&utm_campaign=hit_frame_calculator&utm_content=character)
- [Calculate atlas dimensions and memory](https://www.framesprite.com/tools/sprite-sheet-size-calculator?utm_source=github&utm_medium=referral&utm_campaign=hit_frame_calculator&utm_content=atlas)
- [Pack your PNG frames into a sprite sheet](https://www.framesprite.com/tools/sprite-sheet?utm_source=github&utm_medium=referral&utm_campaign=hit_frame_calculator&utm_content=packer)

## 中文使用说明

[打开打击帧计算器](https://thingokieu-cmd.github.io/sprite-hit-frame-calculator/zh.html) 后选 **挥砍**。8 帧动作按每秒 12 帧播放，第 4、5 帧有攻击判定。前 3 帧占 250 毫秒，命中窗口持续约 166.67 毫秒。若游戏每秒更新 60 次，从第 0 次开始计数，第 15 至 24 次更新可以采到这段判定。

想延长打击感，可以把 **各帧停留倍数** 填为 `1,1,1,2,1,1,1,1`。这样第 4 帧多停留一格，命中起点保持不变，结束时间变为 500 毫秒。点 **下载 CSV** 导出逐帧时间表，再用[帧灵精灵图工具](https://cn.framesprite.com/tools/sprite-sheet?utm_source=github&utm_medium=referral&utm_campaign=hit_frame_calculator&utm_content=readme_zh)拼接素材。示意动画只展示时序，实际碰撞与伤害逻辑由游戏引擎处理。

点计算器下方的 **下载示例 PNG**，在[帧灵切割精灵图](https://cn.framesprite.com/tools/sprite-sheet?utm_source=github&utm_medium=referral&utm_campaign=hit_frame_calculator&utm_content=readme_slice_zh)中设置 **4 列、2 行**。从左到右、从上到下读图，第 4、5 帧带命中特效。示例图固定为默认挥砍动作，CSV 会根据时序设置变化。


## Two hands-on sprite tests

- [Eight-way mirror lab](https://thingokieu-cmd.github.io/sprite-hit-frame-calculator/mirror-lab.html) · [中文](https://thingokieu-cmd.github.io/sprite-hit-frame-calculator/mirror-lab-zh.html) · [Download the PNG and Godot exercise](https://thingokieu-cmd.github.io/sprite-hit-frame-calculator/pip-eight-way.zip). Check why an offset can fix foot placement while a lamp switches hands.
- [Atlas edge bleed lab](https://thingokieu-cmd.github.io/sprite-hit-frame-calculator/edge-en.html) · [中文](https://thingokieu-cmd.github.io/sprite-hit-frame-calculator/edge-zh.html). Move a sample across touching tiles, a clear gutter and a repeated edge.
