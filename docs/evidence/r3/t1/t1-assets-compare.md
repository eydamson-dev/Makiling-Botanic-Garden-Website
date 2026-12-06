# R3 T1 — assets

## Before

`git ls-tree -r 46107a1 --name-only public/images/home` lists only gate-band.jpg, plant-band.jpg and plant-band.webp.

## After

```text
public/images/home:
total 1448
-rw-r--r--. 1 eydamson eydamson 959137 Oct 26 19:38 gate-band.jpg
-rw-r--r--. 1 eydamson eydamson    545 Dec  6 15:42 landing-ground.svg
-rw-r--r--. 1 eydamson eydamson 277906 Dec  6 15:42 landing-map.webp
-rw-r--r--. 1 eydamson eydamson 190696 Oct 26 19:38 plant-band.jpg
-rw-r--r--. 1 eydamson eydamson  42102 Oct 26 19:38 plant-band.webp
drwxr-xr-x. 1 eydamson eydamson     16 Dec  6 15:42 titles

public/images/home/titles:
total 20
-rw-r--r--. 1 eydamson eydamson 18102 Dec  6 15:42 hero.svg
public/images/home/landing-map.webp WEBP 1408x1806 1408x1806+0+0 8-bit sRGB 277906B 0.000u 0:00.000
<svg width="952" height="169" viewBox="0 0 952 169" fill="none" xmlns="http://www.w3.org/2000/svg">

<svg width="1440" height="4528" viewBox="0 0 1440 4528" fill="none" xmlns="http://www.w3.org/2000/sv
```

No layout change: nothing references these files yet.
