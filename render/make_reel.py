"""Assemble des plans 1080x1920 en Reel MP4 (fondus enchaînés, léger zoom)."""
import subprocess, sys, glob
def reel(src_dir, out, dur=3.2, fade=0.5):
    frames = sorted(glob.glob(f"{src_dir}/*.png"))
    inputs, filt = [], []
    for i, f in enumerate(frames):
        inputs += ["-loop", "1", "-t", str(dur), "-i", f]
        filt.append(f"[{i}:v]scale=1188:2112,zoompan=z='min(zoom+0.0006,1.06)':d={int(dur*30)}:s=1080x1920:fps=30,setsar=1,format=yuv420p[v{i}]")
    prev, off = "v0", 0.0
    for i in range(1, len(frames)):
        off += dur - fade
        filt.append(f"[{prev}][v{i}]xfade=transition=slideleft:duration={fade}:offset={off:.2f}[x{i}]")
        prev = f"x{i}"
    cmd = ["ffmpeg", "-y", *inputs, "-f", "lavfi", "-t", str(off + dur), "-i", "anullsrc=r=44100:cl=stereo",
           "-filter_complex", ";".join(filt), "-map", f"[{prev}]", "-map", f"{len(frames)}:a",
           "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
           "-c:a", "aac", "-shortest", "-movflags", "+faststart", out]
    subprocess.run(cmd, check=True, capture_output=True)
if __name__ == "__main__":
    reel(sys.argv[1], sys.argv[2])
