# R5 T1 — assets

## Before

`git ls-tree -r 815be56 --name-only public/images/faq` prints nothing: the folder did not exist.

## After

```text
public/images/faq:
total 188
-rw-r--r--. 1 eydamson eydamson 192370 Dec  6 10:20 holiday-poster.webp
drwxr-xr-x. 1 eydamson eydamson     32 Dec  6 10:20 titles

public/images/faq/titles:
total 28
-rw-r--r--. 1 eydamson eydamson 16590 Dec  6 10:20 faq.svg
-rw-r--r--. 1 eydamson eydamson  6704 Dec  6 10:20 rules.svg
public/images/faq/holiday-poster.webp WEBP 1920x1080 1920x1080+0+0 8-bit sRGB 192370B 0.000u 0:00.000
==> public/images/faq/titles/faq.svg <==
<svg width="974" height="81" viewBox="0 0 974 81" fill="none" xmlns="http://www.w3.org/2000/svg">

==> public/images/faq/titles/rules.svg <==
<svg width="427" height="59" viewBox="0 0 427 59" fill="none" xmlns="http://www.w3.org/2000/svg">

```

No layout change: nothing references these files yet.
