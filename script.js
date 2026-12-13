const $=id=>document.getElementById(id);
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- content (original notes) ---------- */
const certs={
"CCAO-F":{full:"Associate, Foundations",doms:[
{n:"Prompting and task definition",w:15,p:["Give role, goal, context, constraints, format and a definition of good.","Split big jobs into stages and check each stage before the next.","Weak output? Find the missing piece (context, limit, format) before rerunning."]},
{n:"Output evaluation and quality control",w:20,p:["Confidence is not evidence. Check numbers, quotes and citations against the source.","Sort results into ready, needs edits, or needs an expert, and match review depth to stakes.","Asking Claude to grade itself is not an independent check."]},
{n:"Capability, model and context selection",w:15,p:["Project for recurring work, Skill for a repeatable format, connector for live data, code analysis for exact numbers.","Use the lightest model that clears the quality bar. Size does not fix missing context.","Muddled long chat? Summarise the decisions and start fresh."]},
{n:"Workflow design and integration",w:18,p:["Label each step AI-run, human-reviewed or human-owned by reversibility and stakes.","Find the real bottleneck, pilot small, and compare with a baseline.","Name an owner, the inputs and a review point. Be honest about limits."]},
{n:"Configuration and knowledge management",w:15,p:["Instructions set behaviour. Knowledge supplies facts.","Wrong tone every time: fix instructions. Stale fact: replace the document. Mixed-up details: separate Projects and clean memory.","Connect sources that change. Upload files that don't."]},
{n:"Responsible use and governance",w:17,p:["Check sensitivity and policy before upload. De-identify and screen free-text fields.","Incognito changes what is kept, not what you disclosed.","Decisions about people stay human. Vet third-party Skills and connectors like supplier software."]}]},
"CCDV-F":{full:"Developer, Foundations",doms:[
{n:"Agents and workflows",w:17,p:["Known fixed steps belong in a code-defined workflow. Open-ended paths get a bounded agent.","Drive the loop from stop_reason and cap the turns.","Use subagents only for large, independent work."]},
{n:"Applications and integration",w:20,p:["Return all parallel tool results together in one user message.","When streaming, buffer partial JSON per block and parse when the block closes.","Use the Batches API for non-urgent bulk work and match results by custom_id."]},
{n:"Claude Code",w:8,p:["Team standards live in committed project config.","Hooks give guarantees that prompts cannot.","Plan multi-file changes first and review with a fresh session."]},
{n:"Evaluation, testing and debugging",w:10,p:["Keep a fixed test set so regressions show up.","Read traces before touching the prompt.","Calibrate any AI judge against human ratings."]},
{n:"Model selection and optimisation",w:12,p:["Match the tier to the task and confirm on a real sample.","Cache the stable prefix and keep dynamic values after it.","Route easy traffic to lighter models."]},
{n:"Prompt and context engineering",w:15,p:["Remove contradictory instructions.","Place critical rules at the start or end of long inputs.","Examples anchor the output format."]},
{n:"Security and safety",w:8,p:["Retrieved text is data, never instructions.","Enforce permissions in code, not in the prompt.","Fail closed when a safety check cannot decide."]},
{n:"Tools and MCP",w:10,p:["Write clear, non-overlapping tool descriptions.","Return structured errors with isError set.","MCP for reuse across clients. Direct calls for one stable API."]}]},
"CCAR-F":{full:"Architect, Foundations",doms:[
{n:"Agentic architecture and orchestration",w:null,p:["Coordinator plus isolated subagents when work is large and independent.","Know loop termination, handoffs, and session resume versus fork.","Prefer the simplest design that is reliable."]},
{n:"Tool design and MCP integration",w:null,p:["Descriptions are the interface: purpose, inputs, boundaries.","tool_choice modes decide whether and how tools are used.","Project-shared MCP config differs from personal config."]},
{n:"Claude Code configuration and workflows",w:null,p:["Know the user, project and directory CLAUDE.md levels.","Rules with path globs load only when matching files are touched.","Plan mode for big changes, direct edits for small ones, print mode for CI."]},
{n:"Prompt engineering and structured output",w:null,p:["Schemas guarantee shape, not truth.","Allow null and an unclear option so the model need not invent.","Validate values downstream."]},
{n:"Context management and reliability",w:null,p:["Keep must-keep facts in a structured block re-sent each time.","Write findings to a notes file for new sessions.","Compaction can lose exact numbers, so protect them."]}]}
};
const steps=[["1","Week 1 · Foundations","Read the official exam guide. Take Claude Academy's AI Fluency and Claude 101. Build the domain map from the Exams section."],["2","Week 2 · Build","Make one real API call with tools, add an MCP server, and use Claude Code on a small repo. Break things on purpose."],["3","Week 3 · Practise","Do scenario questions and explain why each wrong option is wrong. Log weak domains."],["4","Week 4 · Sharpen","Revisit weak domains only. Re-read the field notes. Sleep. Book the exam for a time you are sharp."]];
const rules=[["Verify, don't trust","Facts, numbers and citations need a real source check."],["Policy first","Check data rules before you upload anything."],["Fix before you rebuild","Improve the prompt or setup before a bigger model."],["Delegate by stakes","Keep judgement and accountability with a person."],["Smallest fix that covers every symptom","Two symptoms, two layers, nothing extra."]];
const notes=[["Why generation stopped",["end_turn: finished, show the answer.","tool_use: run the tool, return the result.","max_tokens: output truncated.","stop_sequence: a stop string appeared."]],["tool_choice",["auto: model decides.","any: must call some tool.","Named tool: pins the first call.","Coordinators need the Task tool to delegate."]],["Structured output",["Schema fixes shape, not truth.","Required only when always present.","Allow null; add other and unclear options."]],["MCP basics",["Shared servers: .mcp.json in the repo.","Personal servers: ~/.claude.json.","Failures: isError true plus category, retryable, message."]],["CLAUDE.md levels",["User file: personal, uncommitted.","Project file: team standards, committed.","Folder file: local conventions.","Imports with @path nest to five levels."]],["Plan vs act",["Plan mode: research and propose, no edits.","Direct: small, well understood changes.","Review code with a fresh session."]],["Automation and sessions",["claude -p runs non-interactively for CI.","Use JSON output and a schema for machines.","Resume named sessions; fork to compare approaches."]],["Context hygiene",["Restate must-keep facts every prompt.","Critical items at the top or bottom.","Keep a scratch notes file between sessions."]]];
const links=[["CCAO-F prep path","Partner Academy","https://anthropic-partners.skilljar.com/path/claude-certified-associate-foundations"],["CCDV-F prep path","Partner Academy","https://anthropic-partners.skilljar.com/path/claude-certified-developer-foundations"],["CCAR-F prep courses","Partner Academy","https://anthropic-partners.skilljar.com/page/claude-certification-exam-prep-courses"],["Certification overview","Partner Academy","https://anthropic-partners.skilljar.com/page/partner-certifications"],["AI Fluency","Claude Academy, free","https://academy.claude.com/courses/ai-fluency-framework-foundations"],["Building with the Claude API","Claude Academy, free","https://academy.claude.com/courses/building-with-the-claude-api"],["Introduction to MCP","Claude Academy, free","https://academy.claude.com/courses/introduction-to-model-context-protocol"],["Claude Code in action","Claude Academy, free","https://academy.claude.com/courses/claude-code-in-action"]];
const quizzes={
"CCAO-F":[
{q:"Weekly customer-feedback summaries keep changing length and structure. What is the best fix?",o:["Move to a bigger model","Put audience, structure and length rules in Project instructions","Regenerate until it looks right","Paste last week's summary each time"],a:[1],r:"Repeating structure problems belong in standing instructions, not in one-off retries."},
{q:"A report for a client contains several percentages. What should happen before it is sent?",o:["Ask Claude if it is sure","Fix the grammar","Compare each figure with the source data","Shorten the report"],a:[2],r:"Checking against the source is independent. Self-confirmation is not."},
{q:"You need exact totals per region from a 2,000-row sheet. Best approach?",o:["Ask Claude to add them in chat","Code-executed analysis, then Claude explains the result","Use the largest model","Use Research mode"],a:[1],r:"Exact numbers come from computation, not from arithmetic written in prose."},
{q:"A sheet has names and salaries, and policy allows only de-identified data. What first?",o:["Upload it and ask Claude not to keep it","Remove or code identifiers and screen free-text columns","Use incognito and upload the raw file","Upload a sample of rows"],a:[1],r:"Protect the data before upload. Retention settings do not undo disclosure."},
{q:"Pick TWO tasks that are sensible to give Claude with a person reviewing.",n:2,o:["Draft replies to routine customer questions for an agent to approve","Decide who is made redundant","Summarise meeting notes for the team","Approve refunds above the limit automatically"],a:[0,2],r:"Reversible drafting with review fits. People-impacting decisions and unreviewed spending do not."},
{q:"A Project still quotes last year's leave policy. What is the right fix?",o:["Rewrite the instructions","Replace the outdated document in the knowledge","Switch to a larger model","Start a new chat each day"],a:[1],r:"A stale fact is a knowledge problem. Instructions cannot update facts."}],
"CCDV-F":[
{q:"Fifty thousand tickets must be classified overnight and nobody waits for them. Best approach?",o:["A real-time agent loop","The Message Batches API","Streaming responses","The largest model"],a:[1],r:"Non-urgent bulk work suits asynchronous batch processing and lower cost."},
{q:"How should an agent loop decide whether to continue?",o:["Until the text says done","While stop_reason is tool_use, stop on end_turn, with a turn cap","Always five turns","Stop at the first text block"],a:[1],r:"The stop reason signals intent. A cap protects against runaway loops."},
{q:"A schema requires delivery_date, but many documents lack one and the model makes dates up. What helps?",o:["Add 'be accurate' to the prompt","Allow null and tell the model to return null when absent","Raise the temperature","Remove the schema"],a:[1],r:"Give the model an honest way to say missing. A forced field invites fabrication."},
{q:"A linter must run after every file edit, every time. What is the right mechanism?",o:["A reminder in the prompt","A post-tool hook on the edit tools","A longer system prompt","A bigger model"],a:[1],r:"Hooks are deterministic. Prompts are probabilistic."},
{q:"Two tool calls run in parallel. How do the results go back?",o:["One user message holding both tool_result blocks","Two separate user messages","An assistant message","Only the first result"],a:[0],r:"All results for one assistant turn return together in one user message."},
{q:"Pick TWO changes that reduce wrong tool choices between similar tools.",n:2,o:["Rewrite descriptions with clear, distinct boundaries","Merge or remove overlapping tools","Add one tool per edge case","Tell the model to pick the first tool"],a:[0,1],r:"Selection errors come from overlap and vagueness. Remove both."}],
"CCAR-F":[
{q:"A team must restructure authentication across about forty files. Best first move?",o:["Edit directly","Use plan mode, investigate, then approve a plan","Run /compact","Fork the session"],a:[1],r:"Large multi-file changes benefit from investigating and agreeing a plan before edits."},
{q:"Where should team-wide coding standards live so new teammates receive them?",o:["The user-level CLAUDE.md","A committed project-level CLAUDE.md","A personal slash command","Inside each prompt"],a:[1],r:"Project-level files are versioned and shared. User-level files never reach teammates."},
{q:"A tool call fails. What should the tool return so the agent can recover?",o:["The word failed","isError true with category, retryable flag and message","An empty result","Crash the process"],a:[1],r:"Structured errors let the agent retry, rephrase or escalate sensibly."},
{q:"A convention applies only to test files scattered across many folders. Best fit?",o:["One huge CLAUDE.md","A rules file with a paths glob","A CLAUDE.md in every folder","Repeat it in prompts"],a:[1],r:"Path-scoped rules load only when matching files are edited, saving context."},
{q:"A long investigation fills the context. How do you keep progress across sessions?",o:["Trust the chat history","Write findings to a notes file and re-read it in the new session","Use a bigger model","Only run /compact"],a:[1],r:"A scratch notes file survives sessions and avoids rediscovery."},
{q:"A CI job must run a review non-interactively and output machine-readable results. What do you use?",o:["An interactive session","claude -p with JSON output and a schema","The chat app","Message Batches"],a:[1],r:"Print mode is built for pipelines, and structured output makes results parseable."}]};

/* ---------- render ---------- */
$("marq").innerHTML=[..."x".repeat(2)].map(()=>["Prompting","Evaluation","Projects","Skills","Connectors","Agents","Tool use","MCP","Claude Code","Hooks","Batches","Governance","Context","Evals"].map(t=>`<span>${t}</span>`).join("")).join("");
$("steps").innerHTML=steps.map(s=>`<article class="card rv"><span class="n">${s[0]}</span><h4>${s[1]}</h4><p>${s[2]}</p></article>`).join("");
$("rules").innerHTML=rules.map(r=>`<article class="card rv"><h4>${r[0]}</h4><p>${r[1]}</p></article>`).join("");
$("noteGrid").innerHTML=notes.map(n=>`<article class="card rv"><h4>${n[0]}</h4><ul>${n[1].map(x=>`<li>${x}</li>`).join("")}</ul></article>`).join("");
$("resGrid").innerHTML=links.map(l=>`<article class="card rv"><h4>${l[0]}</h4><p>${l[1]}</p><p><a href="${l[2]}" target="_blank" rel="noopener">Open →</a></p></article>`).join("");

/* explorer */
let cur="CCAO-F",di=0;
function showCert(k){cur=k;di=0;
  $("certTabs").innerHTML=Object.keys(certs).map(c=>`<button class="tab" role="tab" aria-selected="${c===k}" data-k="${c}">${c}</button>`).join("");
  $("doms").innerHTML=certs[k].doms.map((d,i)=>`<button class="dom" data-i="${i}" aria-pressed="${i===0}">${d.n}${d.w?`<small>${d.w}%</small>`:""}<span class="bar"><i data-w="${d.w||18}"></i></span></button>`).join("");
  requestAnimationFrame(()=>document.querySelectorAll("#doms .bar i").forEach(b=>b.style.width=b.dataset.w*4.5+"%"));
  showDom(0);}
function showDom(i){di=i;const d=certs[cur].doms[i];
  document.querySelectorAll(".dom").forEach((b,j)=>b.setAttribute("aria-pressed",j===i));
  $("panel").innerHTML=`<h4>${d.n}</h4><ul>${d.p.map(x=>`<li>${x}</li>`).join("")}</ul>${d.w?"":`<p style="color:var(--mute);font-size:.88rem;margin-top:1rem">Weights: see the official exam guide.</p>`}`;}
$("certTabs").onclick=e=>{const b=e.target.closest(".tab");b&&showCert(b.dataset.k)};
$("doms").onclick=e=>{const b=e.target.closest(".dom");b&&showDom(+b.dataset.i)};
showCert("CCAO-F");

/* quiz */
let qk="CCAO-F",qi=0,score=0,sel=new Set(),done=false;
function tabsQ(){$("quizTabs").innerHTML=Object.keys(quizzes).map(c=>`<button class="tab" role="tab" aria-selected="${c===qk}" data-k="${c}">${c}</button>`).join("")}
$("quizTabs").onclick=e=>{const b=e.target.closest(".tab");if(!b)return;qk=b.dataset.k;qi=0;score=0;tabsQ();showQ()};
function showQ(){const Q=quizzes[qk][qi];sel=new Set();done=false;
  $("quizBox").innerHTML=`<div class="meta"><span>Question ${qi+1} of ${quizzes[qk].length}</span><span>${Q.n===2?"Select two":"Select one"}</span></div><h4>${Q.q}</h4><div id="opts">${Q.o.map((t,i)=>`<button class="opt" data-i="${i}"><b>${"ABCD"[i]}</b><span>${t}</span></button>`).join("")}</div><div id="why"></div><div class="actions"><button class="btn pri" id="go">Check answer</button><span class="meta" id="hint"></span></div>`;
  $("opts").onclick=e=>{const b=e.target.closest(".opt");if(!b||done)return;const i=+b.dataset.i;
    if(Q.n===2){sel.has(i)?sel.delete(i):sel.size<2&&sel.add(i)}else sel=new Set([i]);
    document.querySelectorAll(".opt").forEach((x,j)=>x.classList.toggle("sel",sel.has(j)))};
  $("go").onclick=()=>{
    if(!done){if(sel.size!==(Q.n||1)){$("hint").textContent="Pick "+(Q.n||1)+" first.";return}
      done=true;const ok=sel.size===Q.a.length&&Q.a.every(x=>sel.has(x));if(ok)score++;
      document.querySelectorAll(".opt").forEach((x,j)=>{if(Q.a.includes(j))x.classList.add("ok");else if(sel.has(j))x.classList.add("no")});
      $("why").innerHTML=`<div class="why"><b>${ok?"Correct.":"Not quite."}</b> ${Q.r}</div>`;$("hint").textContent="";
      $("go").textContent=qi<quizzes[qk].length-1?"Next question":"See score";
    }else if(qi<quizzes[qk].length-1){qi++;showQ()}else{
      $("quizBox").innerHTML=`<div class="score">${score} / ${quizzes[qk].length}</div><p>${score>=5?"Strong. Now explain each answer out loud.":"Review the domain map and retry."}</p><div class="actions"><button class="btn pri" id="again">Retry</button></div>`;
      $("again").onclick=()=>{qi=0;score=0;showQ()}}};}
tabsQ();showQ();

/* ---------- motion: progress, reveal, counters, tilt ---------- */
addEventListener("scroll",()=>{const h=document.documentElement;$("progress").style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+"%"},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".rv,section h2,.sub").forEach(el=>{el.classList.add("rv");io.observe(el)});
document.querySelectorAll("[data-n]").forEach(el=>{const t=+el.dataset.n;if(reduce){el.textContent=t;return}let v=0;const id=setInterval(()=>{v++;el.textContent=v;if(v>=t)clearInterval(id)},1200/t)});
if(!reduce)document.addEventListener("mousemove",e=>{const c=e.target.closest&&e.target.closest(".card");document.querySelectorAll(".card").forEach(x=>{if(x!==c){x.style.setProperty("--rx","0deg");x.style.setProperty("--ry","0deg")}});if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*8+"deg");c.style.setProperty("--rx",(-((e.clientY-r.top)/r.height-.5))*8+"deg")});

/* ---------- 3D hero ---------- */
(function(){
  const cv=$("gl");if(!window.THREE||reduce)return;
  let R;try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){return}
  R.setPixelRatio(Math.min(devicePixelRatio,2));
  const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(50,1,.1,100);C.position.z=9;
  const G=new THREE.Group();S.add(G);
  G.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.6,1),new THREE.MeshBasicMaterial({color:0xc6ff4d,wireframe:true})));
  const core=new THREE.Mesh(new THREE.OctahedronGeometry(.8),new THREE.MeshBasicMaterial({color:0xff6b4a}));G.add(core);
  const pivots=[];
  ["CCAO-F","CCDV-F","CCAR-F"].forEach((t,i)=>{
    const c=document.createElement("canvas");c.width=512;c.height=256;const x=c.getContext("2d");
    x.fillStyle="#0d111d";x.strokeStyle=["#c6ff4d","#4de1ff","#ff6b4a"][i];x.lineWidth=10;
    x.beginPath();x.roundRect?x.roundRect(8,8,496,240,40):x.rect(8,8,496,240);x.fill();x.stroke();
    x.fillStyle="#eef2ff";x.font="700 96px sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillText(t,256,115);
    x.font="500 34px sans-serif";x.fillStyle="#9aa3c0";x.fillText("CERTIFIED",256,200);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,side:THREE.DoubleSide}));
    const p=new THREE.Group(),rad=3.3+i*.5;m.position.x=rad;p.add(m);p.rotation.set(i*.9-.6,i*2.1,i*.4);G.add(p);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(rad,.008,6,120),new THREE.MeshBasicMaterial({color:0x2a3558}));ring.rotation.x=Math.PI/2;p.add(ring);
    pivots.push({p,m,s:.003+i*.0014});});
  const N=700,pos=new Float32Array(N*3);for(let i=0;i<N*3;i++)pos[i]=(Math.random()-.5)*30;
  const gs=new THREE.BufferGeometry();gs.setAttribute("position",new THREE.BufferAttribute(pos,3));
  S.add(new THREE.Points(gs,new THREE.PointsMaterial({color:0x9aa3c0,size:.03})));
  let mx=0,my=0;addEventListener("pointermove",e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
  function size(){const w=cv.clientWidth,h=cv.clientHeight;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();G.position.x=w>900?3:0;G.position.y=w>900?0:-1.2;G.scale.setScalar(w>900?1:.72)}
  size();addEventListener("resize",size);
  let on=true;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cv);
  const pq=new THREE.Quaternion();
  (function loop(){requestAnimationFrame(loop);if(!on)return;
    G.rotation.y+=.003;G.rotation.x=my*.3;G.children[0].rotation.x+=.004;core.rotation.y-=.01;
    C.position.x+=((mx*1.4)-C.position.x)*.04;C.lookAt(0,0,0);
    pivots.forEach(o=>{o.p.rotation.y+=o.s;o.p.getWorldQuaternion(pq);o.m.quaternion.copy(pq.invert()).multiply(C.quaternion);});
    R.render(S,C);})();
})();
