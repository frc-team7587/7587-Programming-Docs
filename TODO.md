1. add the cursor pixel art and add this code to styles.css:
body {
  cursor: url('../img/pixel-cursor.png') 0 0, auto;
}

a, button, summary, label {
  cursor: url('../img/pixel-pointer.png') 8 0, pointer;
}

.topic-content p {
  cursor: url('../img/pixel-text-cursor.png') 16 16, text;
}

| Cursor | Purpose | Size |
|---|---|---|
| Arrow | Normal browsing | 32×32 |
| Pointing hand | Hovering over links and buttons | 32×32 |
| I-beam | Selecting documentation text | 32×32 |

(possibly also animations for the cursor on clicks)