# JORJ2026

22 games, simulators, music apps and tools that run in the browser. Choose one on the hub: <https://jorj2026.github.io/JORJ2026/>

## What is where

Each project is a folder on `main`, and each folder is a page.

| Folder | Project | Folder | Project |
|---|---|---|---|
| `start` | Jack’s Projects, the big library | `nuuk-drone` | Nuuk Drone Sim |
| `startold` | Projects, the older library | `t1` | TabForge X |
| `21` | 2DFun | `bt` | Chalk Band |
| `p2` | PetSim | `c3` | Chord Progression Practice |
| `c1` | Cat Quest | `c4` | Clay Studio |
| `n1` | Night and Day | `p3` | PopFold Storybooks |
| `p1` | Platformer: 62 Styles | `style` | Film Styles |
| `l2` | LockDown | `b2` | 0h $hit Budget |
| `l1` | Living Rough | `j1` | Quiet Corner |
| `g1` | The Grumble of Jollywobble Hollow | `m1` | Manufacturing Point |
| `t2` | Tis the Season | `c2` | Chess Coach |

- `index.html` and `hub/`: the hub page.
- `shared/`: the loader for large files (`remote.js`), the link back to the hub (`back.js`) and a word list that several apps use.
- `.github/workflows/pages.yml`: publishes the site every time `all-projects` changes.
- `g1` and `t2` hold the built game. Their source is in `g1/source` and `t2/source`: run `npm ci && npm run build` there, then copy `dist/` over the page.

## Branches that have to stay

GitHub Pages allows 1 GB for a site, so the largest files are on other branches of this repository. The pages load them from here, so keep the repository public and don’t delete these branches.

| Branch | Holds |
|---|---|
| `app-data` | Music, maps, song packs, game engines and guides |
| `shape-models` | 2,000 models for the 3D print simulators |
| `windows-downloads` | Windows programs and phone projects, in parts that the download buttons join |
| `style-library` | The complete film style library, with its demo code and tools |

Each project keeps its own licence and credits files in its folder.

Produced by Jack Orville Rose Jr.
