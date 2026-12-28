import { Photo, Video } from "./Media";
import type { ProjectStory, StoryVideo } from "./types";

// Build story for so101-chess, rewritten from Devadath's X posts and threads
// (Nov 6 – Nov 24, 2026). Media is self-hosted in public/projects/so101-chess.

const DIR = "/projects/so101-chess";

const v = {
  game: {
    src: `${DIR}/game-vs-arm.mp4`,
    poster: `${DIR}/game-vs-arm.jpg`,
    title: "Playing chess against an SO-101 robot arm",
    description: "A game against the arm on a real board. I move, the camera reads it, Stockfish answers, the arm plays.",
    uploadDate: "2026-11-23",
    duration: 52,
    width: 576,
    height: 1024,
  },
  recording: {
    src: `${DIR}/recording-demos.mp4`,
    poster: `${DIR}/recording-demos.jpg`,
    title: "Re-recording robot arm demos with a new grip tip",
    description: "Re-recording the whole dataset after adding the TPU grip tip.",
    uploadDate: "2026-11-06",
    duration: 27,
    width: 1280,
    height: 720,
  },
  week1Picks: {
    src: `${DIR}/week1-picks.mp4`,
    poster: `${DIR}/week1-picks.jpg`,
    title: "Week 1: robot arm picking chess pieces",
    description: "End of week 1: the pick policy grabbing pieces off the board.",
    uploadDate: "2026-11-09",
    duration: 44,
    width: 576,
    height: 1024,
  },
  week2Game: {
    src: `${DIR}/week2-full-game.mp4`,
    poster: `${DIR}/week2-full-game.jpg`,
    title: "Week 2: robot arm playing through a chess opening",
    description: "Week 2: the arm playing through an opening, move after move.",
    uploadDate: "2026-11-16",
    duration: 86,
    width: 480,
    height: 270,
  },
  week2Overhead: {
    src: `${DIR}/week2-overhead.mp4`,
    poster: `${DIR}/week2-overhead.jpg`,
    title: "Week 2: overhead view of the chess robot",
    description: "From above: the arm makes its move while the terminal logs the game.",
    uploadDate: "2026-11-16",
    duration: 12,
    width: 854,
    height: 480,
  },
} satisfies Record<string, StoryVideo>;

const X_POSTS = [
  { label: "The grip tip", href: "https://x.com/Dev_devadath/status/2118635325342031892" },
  { label: "Week 1 thread", href: "https://x.com/Dev_devadath/status/2119784575044100201" },
  { label: "Week 2 thread", href: "https://x.com/Dev_devadath/status/2122328846426857512" },
  { label: "It plays full games", href: "https://x.com/Dev_devadath/status/2124865563210191243" },
  { label: "Full build story", href: "https://x.com/Dev_devadath/status/2125243054911279215" },
];

const HF = "https://huggingface.co/Dev-devadath";

function Story() {
  return (
    <div className="prose prose-neutral dark:prose-invert max-w-none prose-headings:font-bold">
      <p className="lead">
        Humans couldn&apos;t beat me at chess, so I built a robot that can.
        (spoiler: it can&apos;t either 👉🏻👈🏻)
      </p>
      <p>
        It&apos;s an SO-101 robot arm that plays chess with me on a real board.
        I move a piece, an overhead camera reads my move, Stockfish answers, and
        the arm picks its piece up and puts it on the new square. It&apos;s
        slow, it can&apos;t reach half the board, and it sometimes knocks pieces
        over. Still the most fun thing I&apos;ve built fr.
      </p>

      <Video video={v.game} />

      <h2>Why chess</h2>
      <p>
        I didn&apos;t want to start like everyone else, picking up a cube or a
        ball. I wanted it to do something crazy, so I jumped straight into chess
        without even knowing how ACT works.
      </p>

      <h2>How it works</h2>
      <p>
        I&apos;m not relying on a learned policy for everything. An ACT policy
        watching the wrist camera only handles the grasp, the few seconds where
        the jaws close around a piece. Everything else is pure inverse
        kinematics and calibration, and the moves and strategy come from
        Stockfish.
      </p>
      <ol>
        <li>The overhead camera works out what I played.</li>
        <li>Stockfish picks the reply.</li>
        <li>IK moves the arm to hover above the piece.</li>
        <li>The ACT policy descends, grasps and lifts.</li>
        <li>IK sweeps it over to the target square, lowers, releases, and parks.</li>
      </ol>

      <h2>Week 1: how not to train a robot</h2>
      <p>
        I spent a week teaching it to play chess, and now I know exactly how not
        to train a robot.
      </p>

      <h3>What failed</h3>
      <ul>
        <li>50 demos in, the arm came down 2 cm in 15 seconds, then closed on thin air.</li>
        <li>
          Pieces kept slipping out of the claw, so I designed a small grip tip
          and printed it in TPU. Now the grip works. Except I had to re-record
          the entire dataset because of the new red thing on the tip.
        </li>
        <li>
          I trained without the black pieces lined up on the other side, so the
          top camera saw something it had never seen.
        </li>
      </ul>

      <Photo
        src={`${DIR}/tpu-grip-tip.jpg`}
        alt="Red TPU grip pads printed onto the tips of the SO-101 gripper"
        caption="The TPU grip tip. Small part, whole new dataset."
        width={900}
        height={1600}
      />
      <Video video={v.recording} />

      <h3>What I figured out</h3>
      <ul>
        <li>Demo quality beats demo count. 50 messy demos failed; 112 clean ones got 10/10 picks.</li>
        <li>Use learning only where vision matters, and math for the rest.</li>
        <li>Short, clean episodes beat long, messy ones.</li>
        <li>100 proper episodes at 100k checkpoints is what finally made it work.</li>
      </ul>

      <h3>What I understand now</h3>
      <ul>
        <li>
          ACT memorises the scene. Black pieces it had never seen, all the way
          across the board, pulled its grasp 2 cm off.
        </li>
        <li>It averages whatever you show it, so inconsistent demos make it bad at everything.</li>
        <li>Recording data is way harder than training.</li>
      </ul>

      <Video video={v.week1Picks} />

      <h2>Week 2: it plays full games</h2>
      <p>
        By week two it played full games: the camera reads my move, Stockfish
        answers, the arm moves the piece. It still needs babysitting though.
      </p>

      <h3>What worked</h3>
      <ul>
        <li>247 clean demos now, covering the full board and the mid board.</li>
        <li>9 of 15 picks work first try, 3 more on retry, 3 miss.</li>
        <li>Sideways drift is capped at 15 mm, so the big misses are gone.</li>
        <li>Retries start a few mm off instead of repeating the same miss.</li>
        <li>The arm plans its path and sweeps in an arc now, no more weird vertical lift.</li>
      </ul>

      <Video video={v.week2Game} />

      <h3>What failed</h3>
      <ul>
        <li>The v2 and v3 training runs didn&apos;t work as expected.</li>
        <li>The policy learned a fixed pose per square instead of aiming at the piece by sight.</li>
        <li>My placement fix worked once, then went the wrong way.</li>
        <li>The gripper said &quot;got it&quot; while holding nothing.</li>
      </ul>

      <h3>What I learned</h3>
      <ul>
        <li>More data doesn&apos;t mean better results.</li>
        <li>It memorises one pose per square, so an off-centre piece is a coin flip.</li>
        <li>The arm itself only repeats to 5–13 mm. A lot of the scatter is the arm.</li>
        <li>Lighting messes with the camera. So glad I picked a green and white board.</li>
      </ul>

      <Video video={v.week2Overhead} />

      <h2>What&apos;s still broken</h2>
      <ul>
        <li>Placing is blind, just IK and calibration. A tilted or loose grip means the piece falls over.</li>
        <li>A bad grasp means a bad place.</li>
        <li>The camera sometimes misses my move, or sees one that never happened.</li>
        <li>The grasp isn&apos;t perfect yet.</li>
      </ul>

      <h2>What&apos;s next</h2>
      <ul>
        <li>Playing a whole game without babysitting.</li>
        <li>Teaching it to re-centre on off-centre pieces.</li>
        <li>Deciding between a placement policy and better IK.</li>
      </ul>

      <Photo
        src={`${DIR}/me-vs-the-arm.jpg`}
        alt="Devadath at the board with the SO-101 chess robot arm and a laptop running the game"
        caption="Me vs the arm."
        width={900}
        height={1200}
      />

      <h2>It&apos;s all open</h2>
      <ul>
        <li>
          Code: <a href="https://github.com/Dev-devadath/so101-chess" target="_blank" rel="noopener noreferrer">github.com/Dev-devadath/so101-chess</a>
        </li>
        <li>
          Dataset: <a href={`https://huggingface.co/datasets/Dev-devadath/so101-chess-pick-v1`} target="_blank" rel="noopener noreferrer">so101-chess-pick-v1</a>{" "}
          (and the rest on <a href={`${HF}/datasets`} target="_blank" rel="noopener noreferrer">Hugging Face</a>)
        </li>
        <li>
          Pick policies:{" "}
          <a href={`${HF}/so101-chess-act-pick-v1`} target="_blank" rel="noopener noreferrer">v1</a>,{" "}
          <a href={`${HF}/so101-chess-act-pick-wrist-v3`} target="_blank" rel="noopener noreferrer">wrist v3</a>,{" "}
          <a href={`${HF}/so101-chess-act-pick-wrist-v4`} target="_blank" rel="noopener noreferrer">wrist v4</a>
        </li>
      </ul>

      <p>
        I posted the whole build as it happened on X:{" "}
        {X_POSTS.map((p, i) => (
          <span key={p.href}>
            <a href={p.href} target="_blank" rel="noopener noreferrer">{p.label}</a>
            {i < X_POSTS.length - 1 ? " · " : ""}
          </span>
        ))}
      </p>
    </div>
  );
}

const story: ProjectStory = {
  Story,
  updatedAt: "2026-12-28",
  videos: [v.game, v.recording, v.week1Picks, v.week2Game, v.week2Overhead],
};

export default story;
