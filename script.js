const $ = id => document.getElementById(id);

const screenReceive = $("screenReceive");
const screenAsk = $("screenAsk");
const screenLetter = $("screenLetter");

const openBtn = $("openBtn");
const openLetterBtn = $("openLetterBtn");
const backBtn = $("backBtn");
const replayBtn = $("replayBtn");
const typeBox = $("typeBox");

const poem = `亲爱的 Mommy：

这是一封晚到的信。

小时候觉得你无所不能，
长大后才明白，
不是你天生坚强，
而是为了我们，你选择坚强。

你撑起了我们全家。
如果说我们还有一个完整的“家”，
是因为你一直站在那里。

当那位姓梁的选择离开，
只有你没有离开。
没有抱怨，没有动摇，
只是默默地把我们护在身后。

谁言寸草心，报得三春晖。
风雨来时，是你做屋檐；
夜深人静，是你亮着灯。

你值得这世间最好的一切。
所有温柔与光，都应该向你奔去。

我希望自己可以长得再快一点，
强大一点，
有一天换我做你的屋顶，
为你遮风挡雨。

也希望往后的岁月里，
我们还能一起走过更多个情人节，
不轰轰烈烈，
只安安稳稳。

我爱你。
永远。`;

function show(screen){
  [screenReceive,screenAsk,screenLetter].forEach(s=>s.classList.remove("active"));
  screen.classList.add("active");
}

openBtn.onclick = ()=> show(screenAsk);
backBtn.onclick = ()=> show(screenAsk);
openLetterBtn.onclick = ()=> { show(screenLetter); typewriter(poem); };

function sleep(ms){ return new Promise(res=>setTimeout(res,ms)); }

async function typewriter(text){
  typeBox.textContent="";
  for(let i=0;i<text.length;i++){
    typeBox.textContent+=text[i];
    await sleep(40);
  }
}

replayBtn.onclick = ()=> typewriter(poem);
