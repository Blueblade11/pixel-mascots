# Make clothes for the mascots

The easiest way is the page [Dress them](https://mascots.dumiflex.dev/dress.html): draw a hat, something for the neck or choose three colours for the body. You draw it for one mascot, the others get theirs from that in their own size, and you can touch up every one. It shows them wearing it while you draw, and saves the file. This page is for writing that file by hand.

Clothes come as a `.mascot` file too, a zip with one text in it, `clothes.json`. Nothing in it is ever run as a program. In DeepSeek Harness, the app for Windows and Linux and ComfyUI you add it in the mascots' **Settings** under **Add a mascot or clothes**. It hangs in the wardrobe then, costs no coins and has the name of its maker on a ribbon. For [the pinboard](https://mascots.dumiflex.dev/board.html), press **Send it in** at the end of the page.

## The smallest one

```json
{
  "format": 1,
  "id": "red-hat",
  "name": "Red hat",
  "by": "Mira",
  "head": {
    "colours": { "r": "#e2495b", "y": "#ffd45e" },
    "fits": {
      "gus": { "rows": ["..rr..", ".ryyr.", "rrrrrr"], "pin": [2, 2] }
    }
  }
}
```

## Every field

| Field    |        | What it is                                                                                                           |
| -------- | ------ | -------------------------------------------------------------------------------------------------------------------- |
| `format` | needed | The version of this format: `1`                                                                                      |
| `id`     | needed | A name no other clothes have, at most 24 letters. What people wear is kept under it, so don't change it later        |
| `name`   | needed | What it is called in the wardrobe, at most 30 letters                                                                |
| `about`  |        | One line about it, at most 120 letters                                                                               |
| `by`     |        | Who made it. It is on the ribbon                                                                                     |
| `for`    |        | A list of ids, when it is only for some: `["gus", "brick"]`. Without it: for everybody, those who come later as well |
| `head`   |        | What is on the head: `colours` and `fits`                                                                            |
| `neck`   |        | What is round the neck: `colours` and `fits`                                                                         |
| `tones`  |        | Three colours for the body, from dark to light: `["#1c5a4a", "#2f9a7a", "#8fe0c0"]`                                  |

It needs `head`, `neck` or `tones`. With more than one of them it is a costume: they are put on together.

- `colours` has a colour for each letter, 64 at most. A dot is nothing.
- `fits` has the drawing for each mascot, by id: `cobble` (Salty), `rollo`, `bruno`, `gus`, `moby`, `brick`, `nimbo`, `nook`, `dunk`, `mop`, `lump` and `noodle`. One is enough. Whoever has none gets the one of whoever has the closest head, as it is, so give everybody one.
- `rows` is the picture, at most 44 wide and 32 high.
- `pin` is the pixel of it that sits on top of the head, or at the throat: how many from the left and how many from the top. It may be outside the picture.

## What looks good

- As wide as the head and one pixel more on each side. Only a brim sticks out further. The lower edge is just above the eyes.
- Large shapes and few colours. One clear thing on it is seen, five are not.
- No dark line round it. Every mascot draws its own.

The heads are this wide, in pixels: Gus 11, Noodle 12, Rollo and Dunk 13, Bruno and Mop 18, Moby 21, Nook and Lump 23, Salty and Nimbo 25, Brick 27.
