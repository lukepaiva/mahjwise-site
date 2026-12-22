// Page text. t("d1 d5") draws tiles from the app.
module.exports = (t) => [
  {
    path: "learn",
    title: "Learn American Mahjong: free beginner guides | Mahjwise",
    desc: "Short, free guides to American Mahjong for beginners: the tiles, the Charleston, jokers and what to expect on your first night.",
    h1: "Learn American Mahjong",
    body: `<p>American Mahjong is a four-player game. You draw and discard tiles until your 14 tiles match one line on a card of winning hands. These short guides cover what trips up new players most.</p>
<ul class="links">
<li><a href="/learn/tiles/">The tiles</a><span>Dots, Bams, Craks, winds, dragons, Flowers and jokers, and how many of each.</span></li>
<li><a href="/learn/charleston/">The Charleston</a><span>Which way to pass, when you can stop and what to pass.</span></li>
<li><a href="/learn/jokers/">Joker rules</a><span>Where a joker can go, where it can’t, and how to trade for one.</span></li>
<li><a href="/learn/first-night/">Your first night</a><span>What happens at the table, with a one-page cheat sheet to print.</span></li>
<li><a href="/daily/">Today’s puzzle</a><span>Five quick questions, free in your browser.</span></li></ul>`,
  },
  {
    path: "learn/tiles",
    title: "American Mahjong tiles explained, with pictures | Mahjwise",
    desc: "What each American Mahjong tile looks like, what it is called and how many are in a set of 152: Dots, Bams, Craks, winds, dragons, Flowers and jokers.",
    h1: "American Mahjong tiles, explained",
    body: `<p>An American Mahjong set has 152 playing tiles. Many sets also include a few blanks or spares, which you set aside.</p>
<h2>The three suits</h2><p>Each suit runs from 1 to 9, with four copies of every tile. That makes 108 tiles.</p>
<h3>Dots</h3>${t("d1 d2 d5 d9")}<p>Count the circles.</p>
<h3>Bams</h3>${t("b1 b2 b5 b9")}<p>Bam is short for bamboo. Count the sticks. The One Bam is the exception: it usually shows a bird, so check the small 1 in the corner.</p>
<h3>Craks</h3>${t("c1 c2 c5 c9")}<p>Look for the red character 萬. The black character above it is the number, and the corner shows it too.</p>
<h2>Winds and dragons</h2>${t("n e w s")}<p>North, East, West and South, with four of each.</p>
${t("r g z")}<p>Red, Green and White, with four of each. The White Dragon is called “soap”, and it also stands for zero in hands that spell out a year. Each dragon goes with a suit: Red with Craks, Green with Bams and White with Dots.</p>
<h2>Flowers and jokers</h2>${t("f j")}<p>There are eight Flowers. The pictures differ, but they all count the same. There are also eight jokers, which are wild in groups of three or more.</p>
<h2>How many of each?</h2><table><tr><th>Tiles</th><th>Count</th></tr><tr><td>Dots, Bams and Craks</td><td>108</td></tr><tr><td>Winds</td><td>16</td></tr><tr><td>Dragons</td><td>12</td></tr><tr><td>Flowers</td><td>8</td></tr><tr><td>Jokers</td><td>8</td></tr><tr><th>Total</th><th>152</th></tr></table>`,
  },
  {
    path: "learn/charleston",
    title: "The Charleston in American Mahjong: passing order and tips | Mahjwise",
    desc: "The Charleston passing order: right, across, left, then an optional left, across, right and a courtesy pass. Plus blind passes and what to pass.",
    h1: "The Charleston, step by step",
    body: `<p>The Charleston happens after the deal and before the first discard. Everyone swaps tiles they don’t need, three at a time, face down.</p>
<h2>The passing order</h2><table><tr><th>Round</th><th>Passes</th><th>Required?</th></tr><tr><td>First Charleston</td><td>Right, across, left</td><td>Yes</td></tr><tr><td>Second Charleston</td><td>Left, across, right</td><td>Only if all four players agree</td></tr><tr><td>Courtesy pass</td><td>Up to three tiles with the player across</td><td>Optional. The two of you agree on how many</td></tr></table>
<p>A memory trick for the first round is <strong>ROL</strong>: right, over, left. The second round runs the other way.</p>
<h2>What is a blind pass?</h2><p>On the last pass of each round, you can pass along one, two or three of the tiles coming to you without looking at them. It helps when you don’t want to break up your hand. You still pass three tiles in total.</p>
<h2>What should you pass?</h2>${t("c7 b4 w")}<ul><li>Pick one or two possible hands first, then pass what fits neither.</li><li>Keep pairs when you can. A joker can’t fill a pair, so pairs are hard to finish later.</li><li>Try not to pass three tiles that go well together.</li></ul>
<h2>Never pass a joker</h2>${t("j")}<p>Jokers can’t be passed at any point in the Charleston, including the courtesy pass.</p>
<h2>What happens next?</h2><p>East has 14 tiles, so East starts play by discarding one. Everyone else has 13.</p>`,
  },
  {
    path: "learn/jokers",
    title: "Joker rules in American Mahjong | Mahjwise",
    desc: "When you can use a joker in American Mahjong, why jokers can’t go in a pair, and how to trade a real tile for an exposed joker.",
    h1: "Joker rules in American Mahjong",
    body: `${t("d4 d4 j j")}<p>There are eight jokers in a set. A joker can stand in for any tile, as long as the group has three or more matching tiles.</p>
<h2>Where a joker can go</h2><table><tr><th>Group</th><th>Joker allowed?</th></tr><tr><td>Single tile</td><td>No</td></tr><tr><td>Pair (2)</td><td>No</td></tr><tr><td>Pung (3)</td><td>Yes</td></tr><tr><td>Kong (4)</td><td>Yes</td></tr><tr><td>Quint (5)</td><td>Yes. There are only four of most tiles, so a quint usually needs one</td></tr></table>
<p>Jokers also can’t be used in a run of single tiles, such as a year or NEWS, because each of those tiles stands alone. A group can hold more than one joker.</p>
<h2>How to trade for a joker</h2><p>When a group with a joker is face up on anyone’s rack, you can take the joker if you have the real tile it stands for.</p><ol><li>Wait for your turn, and draw a tile or call a discard first.</li><li>Give the real tile to the player whose rack holds the group.</li><li>Take the joker for your own hand.</li><li>Discard to end your turn.</li></ol><p>The group can be your own or another player’s.</p>
<h2>Can you call a discarded joker?</h2><p>No. Once a joker is discarded, nobody can pick it up. That makes it a safe discard late in a game.</p>`,
  },
  {
    path: "learn/first-night",
    title: "Your first American Mahjong night: what to expect | Mahjwise",
    desc: "What to bring, how a hand of American Mahjong goes and a free one-page cheat sheet to print for your first game night.",
    h1: "Your first night at the mahjong table",
    body: `<p>You don’t need to know every hand before you sit down. If you can name the tiles and follow the turn order, the table can help you with the rest.</p>
<p><a class="button primary" style="margin-left:0" href="/play/first-night-cheat-sheet.pdf">Print the free cheat sheet (PDF)</a></p>
<h2>What to bring</h2><p>Bring a current card of winning hands, because most American groups use the one the National Mah Jongg League publishes each year. Someone else usually brings the tiles.</p>
<h2>How a hand goes</h2><ol><li><strong>Build the wall.</strong> Each player stacks a wall 19 tiles long and two high.</li><li><strong>Deal.</strong> East gets 14 tiles and everyone else gets 13.</li><li><strong>Pass.</strong> Trade tiles in <a href="/learn/charleston/">the Charleston</a>.</li><li><strong>Play.</strong> On your turn, draw a tile and discard one, saying its name. Play moves to the right.</li><li><strong>Win.</strong> Match all 14 tiles to one line on the card and say “Mahjong!”</li></ol>
<h2>When can you call a discard?</h2><p>You can call the latest discard to finish a group of three or more, then lay the group face up on your rack. For a single tile or a pair, call only if it wins you the game. If your line is marked concealed, call only for the win.</p>
<h2>Good things to say out loud</h2><ul><li>“I’m new. Can we go a little slower?”</li><li>“What was that last tile?”</li><li>“Is that a group of three or four?”</li></ul><p>House rules vary, so ask about them before the first deal.</p>`,
  },
  {
    path: "teachers",
    title: "Free mahjong handouts and a daily puzzle for your website | Mahjwise",
    desc: "For American Mahjong teachers, clubs and shops: a free daily puzzle to add to your website and a one-page cheat sheet to print for students.",
    h1: "For teachers, clubs and shops",
    nocta: true,
    body: `<p>Everything here is free to use with your students and members. You don’t need an account.</p>
<h2>A cheat sheet to print</h2><p>One page with the tiles, the Charleston, calling and joker rules. There is a line for your name and your next class.</p><p><a class="button primary" style="margin-left:0" href="/play/first-night-cheat-sheet.pdf">Open the cheat sheet (PDF)</a></p>
<h2>A daily puzzle for your website</h2><p>Give people a reason to come back between classes. The puzzle has five beginner questions and changes every day on its own. It has no ads, tracking or sign-up. The last screen has a link to our iPhone app.</p>
<p>Copy this and paste it into an HTML or embed block. Squarespace, Wix, Shopify and WordPress all have one, though some plans limit it.</p>
<textarea id="code" readonly aria-label="Embed code">&lt;iframe src="https://help.playmahjwise.com/embed/" title="Daily mahjong puzzle by Mahjwise" width="100%" height="680" style="max-width:460px;border:0;border-radius:18px" allow="web-share; clipboard-write" loading="lazy"&gt;&lt;/iframe&gt;</textarea>
<button class="button primary" id="copy" type="button" style="margin-left:0">Copy the code</button><p id="copied" role="status"></p>
<h2>Preview</h2><iframe src="/embed/" title="Daily mahjong puzzle by Mahjwise" allow="web-share; clipboard-write" loading="lazy"></iframe>
<h2>No website?</h2><p>Send your group the link to <a href="/daily/">today’s puzzle</a>. It works on any phone or computer.</p>
<script>document.getElementById("copy").onclick=async()=>{const c=document.getElementById("code"),s=document.getElementById("copied");try{await navigator.clipboard.writeText(c.value);s.textContent="Copied."}catch{c.select();s.textContent="Press Copy on your keyboard or phone."}}</script>`,
  },
];
