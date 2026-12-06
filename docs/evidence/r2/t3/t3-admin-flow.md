# R2 T3 — admin gallery flow

```text
✅ C1 Jade Vine shows 3 photos, Cover badge on item 1 only, thumb 1 /images/jade-vine.jpg
✅ C2 reorder + save keeps 3 items, cover becomes /images/forest-full.webp
   info: HTTP status of thumb 4 (/uploads/species/8fff9631d5e5b4f31e0ebef0864cca18.png) under next start: 404
✅ C3 upload two photos + save: 5 items, thumbs 4-5 under /uploads/species/ and on disk
✅ C4 remove item 5 + save: 4 items, its file deleted from disk
✅ C5 family and uses are saved
✅ C6 a 121-character family shows 'That family is too long.' and is not saved
✅ C7 adding nine photos stops at 12 with the skip message and disables the file input
✅ C8 new plant with one photo: redirect ?notice=species-added, toast, photo on disk
✅ C9 deleting the new plant: ?notice=species-deleted, toast, its photo deleted from disk
9/9 ✅
```
