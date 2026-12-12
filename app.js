/* Once the band agrees something, add it here and re-upload: ['12 Jan', 'Liturgy of Ashes at 80 BPM'] */
const AGREED = [];
const EMAIL = 'sautiasali@gmail.com';

const TRACKS = [
['Anatomy of the Riot','Love-hate relationship with systems: tension building to liberative revolt.','About 90–100 BPM, heavy stomp',[
['Verse 1 (uneasy)',`Do you feel the tension?
Do you love the pain?
Do you feel the tension?
I feel the same.
Breathe in slow,
There's nowhere left to go,
If I...`],
['Pre-chorus (building)',`Do you feel the tension?
Do you love the pain?
Cause I can fulfil.`],
['Chorus (defiant)',`They want us quiet,
They want us numb,
We crave the riot,
What have we become?`],
['Verse 2 (restless)',`Chains on your skin,
When will we get out?
Chains on your mind,
Will we figure it out?
We're closing in,
I can feel it in the air.
Nowhere left to hide,`],
['Pre-chorus (building)',`Do you feel the tension?
Do you love the pain?
Cause I can fulfil
Do you feel the tension?
Cause I can fulfil.`],
['Chorus (defiant, live return)',`They want us quiet,
They want us numb,
We crave the riot,
What have we become?`],
['Bridge (vocal) (haunting)',`Ooh ooh ooh ooh...`],
['Outro (release)',`Do you feel the tension?
Do you love the pain?
Cause I can fulfil.
Do you feel the tension?
Cause I can fulfil.`]]],
["Can't stop the Love",'Stubborn resilience: refusing to let hardship sour good things.','About 110–120 BPM, driving groove, hook-heavy',[
['Verse 1 (confessional)',`I said it long ago,
I'm a sucker for this Love thing,
It beats me black and blue,
But I somehow find my way back,
Wanasema I'm delusional,
Maybe it's part of my usual,
Naona nikihata tena, I might fall again.
But I'm grown, grown enough to, figure it out.`],
['Refrain (wry)',`But will I? No. But will I?
Hii shit ni ngumu.`],
['Pre-chorus (determined)',`I said it, I've said it long enough now,
But I'll say it, I'll say it one more time now`],
['Chorus (joyful)',`Did I make love, spread love,
Just long enough to stop hate?
Did I make love, spread love,
Just strong enough to stop hate?
Can't stop the love,
Can't stop the love now,
It's strong enough to stop hate.`],
['Verse 2 (questioning)',`If the truth is even better,
Why does my pain make me feel better?
Say what I want, say what I need,
Keep on taking my time,
Say what I want, say what I need.
I just keep changing my mind.`],
['Refrain (wry)',`I'm grown, grown enough to, figure it out.
But will I? No. But will I?
Hii shit ni ngumu.`],
['Pre-chorus (determined)',`I said it, I've said it long enough now,
But I'll say it, I'll say it one more time now`],
['Chorus (joyful)',`Did I make love, spread love,
Just long enough to stop hate?
Did I make love, spread love,
Just strong enough to stop hate?`],
['Outro (tender)',`Give my all till I resent
Every little prayer, I ever made`]]],
['Liturgy of Ashes','Surrendering to exhaustion: old structures burn to a clean slate.','About 75–85 BPM, brooding pulse, heavy peak',[
['Verse 1 (cold)',`I feel these cold walls...
Paper thin.
Thick smoke.
Nowhere left
To begin.`],
['Pre-chorus (sinking)',`In the dark...
We come apart.
We keep breathing dust.
What have we become?
Heavy air.
Standing there...`],
['Hook (erupting)',`Just let it burn (growl)
Just let it burn.`],
['Chorus (surrender)',`To no return.
Flicker out.
In and Out.
Here and Gone.
Flicker out.
Drown the doubt.
Die alone.
Just let it burn.`],
['Verse 2 (drifting)',`I see these cold lights...
Drifting down.
Black water.
Where will I drown?`],
['Pre-chorus (hollow)',`In the quiet...
We bleed out.
We keep chasing ghosts.
What is this about?
Losing air...`],
['Chorus (erupting, live return)',`To no return.
Flicker out.
In and Out.
Here and Gone.
Flicker out.
Drown the doubt.
Die alone.
Just let it burn.`],
['Bridge (live growl) (primal)',`Pull me under.
Sinking deep.
Shadows crawl.
Never sleep.`],
['Outro (fading)',`Flicker out.
In and Out.
Here and Gone.
...Gone.`]]],
["Maybe maybe it's a good Life",'Gratitude, healing, peace while striving for better: a humane legacy.','Tempo TBD, emotional breather',[
['Verse 1 (hopeful)',`when we go to heaven and they see me,
hawatauliza ni aje?
And when I'm awake, all I spread is healing,
And when I'm away they'll never forget the feeling,`],
['Pre-chorus (grateful)',`Of being alive and being grateful...
How did we make it overnight?`],
['Chorus (uplifted)',`Be unto you, I'm alive again.
Maybe it's proof enough that I have a good life.
Be unto you, Living, I'm not dead,
Maybe it's proof enough that I have a good life;
Good Lord, I... I might be right,
Maybe it's proof enough that I have a good life.`],
['Verse 2 (reflective)',`And if I do, just scan through my mind.
And leave the whispers of things I'll never leave behind,
I wanna be as good as you,
Nahitaji kuwa mtakatifu,`],
['Pre-chorus (peaceful)',`Peace be unto you,
Peace be unto you,`],
['Final chorus (celebratory)',`Be unto you, I'm alive again,
Maybe it's proof enough that I have a good life;
Good Lord, I, might be right,
Maybe it's proof enough that I have a good life.`],
['Outro (serene)',`I'm in love again
Maybe that's proof enough that I had a good life...
Maybe that's proof.`]]]];

const MOOD = {'uneasy': 'cloud-haze2', 'building': 'lightning-charge', 'defiant': 'fire', 'restless': 'link-45deg', 'haunting': 'soundwave', 'release': 'stars', 'confessional': 'heartbreak', 'wry': 'chat-quote', 'determined': 'arrow-repeat', 'joyful': 'heart-fill', 'questioning': 'question-circle', 'tender': 'flower1', 'cold': 'snow', 'sinking': 'arrow-down-circle', 'erupting': 'fire', 'surrender': 'wind', 'drifting': 'water', 'hollow': 'circle', 'primal': 'lightning', 'fading': 'hourglass-bottom', 'hopeful': 'sunrise', 'grateful': 'gift', 'uplifted': 'sun', 'reflective': 'moon-stars', 'peaceful': 'flower2', 'celebratory': 'balloon', 'serene': 'feather'};
const icon = n => `<i class="bi bi-${n}" aria-hidden="true"></i> `;
const TRACK_ICON = {'Anatomy of the Riot':'fire',"Can't stop the Love":'heart-fill','Liturgy of Ashes':'moon-stars','Maybe maybe it\'s a good Life':'sun'};
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const load = (k,d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
const save = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const box = (key,text) => `<label class="check"><input type="checkbox" data-key="${esc(key)}"><span>${esc(text)}</span></label>`;

$('#trackList').innerHTML = TRACKS.map(([name,theme,feel,parts]) => `
<details name="track"><summary>${icon(TRACK_ICON[name])}${esc(name)}</summary>
<p>${theme}</p><p class="mute">${feel}</p>
${box('song:'+name,'I have learned my part')}
<details><summary>${icon('file-earmark-music')}Lyrics</summary><div class="lyrics">${parts.map(([h,t]) => `<p><b>${icon(MOOD[(h.match(/\((\w+)/)||[])[1]] || 'music-note')}${h}</b>${t}</p>`).join('')}</div></details>
<button class="alt" data-suggest="BPM or live note" data-track="${esc(name)}">Suggest BPM or note</button></details>`).join('');
$('#song').innerHTML += TRACKS.map(t => `<option>${esc(t[0])}</option>`).join('');
$('#prep').innerHTML = ['Learn my parts','Dial in my tone or groove','Shortlist covers'].map((t,i) => box('prep:'+i,t)).join('');
/* r1–r6 keep ticks saved by the earlier version */
$('#agenda').innerHTML = [['r5','Creative baseline: how far from the original tracks'],['r4','Venue sound checks, PA, monitoring and playback/DI'],['r6','Target audience'],['r1','Minimum pay per member'],['r2','Kitty, expenses and rehearsal percentages'],['r3','Terms if pay falls below the minimum'],['covers','Cover song shortlist']].map(([k,t]) => box('rider:'+k,t)).join('');

const RIDER = {
  'Tech': ['PA and sound check time','Monitors for each member','DI boxes and playback connection','Vocal and instrument mics, stands and cables','Power on stage'],
  'Transport and gear': ['Confirm whether the organiser has gear and a sound system','If not, we provide sound, with transport included','Transport for members, both ways','Late-night return fare','Parking and load-in access'],
  'Food and drink': ['Drinking water on stage','Meal or food allowance','Dietary needs shared with organiser'],
  'Complimentaries': ['Guest passes per member','Drinks vouchers'],
  'Venue and hospitality': ['Green room and safe storage for gear','Set time and set length','Organiser contact person','Fee, deposit and payment date']
};
$('#riderList').innerHTML = Object.entries(RIDER).map(([g,items]) => `<h3>${icon({'Tech':'sliders','Transport and gear':'truck','Food and drink':'cup-straw','Complimentaries':'ticket-perforated','Venue and hospitality':'building'}[g])}${g}</h3><div class="card">${g === 'Transport and gear' ? '<p><b>Sound provision:</b> if the organiser does not have gear or a sound system, we provide sound. This arrangement includes transport.</p>' : ''}${items.map(t => box('tech:'+t,t)).join('')}</div>`).join('');
const KEY = 'bandbible_todos_v1';
function progress(){
  const t = load(KEY,{}), n = TRACKS.filter(x => t['song:'+x[0]]).length;
  $('#prog').value = n; $('#progText').textContent = `I have learned ${n} of ${TRACKS.length} tracks`;
}
$$('[data-key]').forEach(c => {
  c.checked = !!load(KEY,{})[c.dataset.key];
  c.onchange = () => { const t = load(KEY,{}); t[c.dataset.key] = c.checked; save(KEY,t); progress(); };
});
progress();

$('#days').textContent = (d => d > 0 ? d + (d === 1 ? ' day' : ' days') : d === 0 ? 'Today' : 'Date passed')(Math.round((new Date(2027,0,15) - new Date().setHours(0,0,0,0)) / 864e5));

function route(){
  const id = location.hash.slice(1), view = $$('main>section'), target = [...view].some(s => s.id === id) ? id : 'home';
  if (id === 'main') return;
  if (id === 'rules') return $('#rules').scrollIntoView();
  view.forEach(s => s.hidden = s.id !== target);
  $$('nav a').forEach(a => a.hash === '#'+target ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));
  scrollTo(0,0);
}
const go = () => document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches ? document.startViewTransition(route) : route();
addEventListener('hashchange', go); route();

document.addEventListener('click', e => {
  const b = e.target.closest('[data-suggest]'); if (!b) return;
  $('#type').value = b.dataset.suggest; $('#song').value = b.dataset.track || 'General';
  location.hash = 'suggest'; setTimeout(() => $('#text').focus(), 50);
});

const fees = $$('#pay input[type=range]'), ksh = n => 'KSh ' + Math.round(n).toLocaleString('en-KE');
function calc(){
  const pay = Math.max(0, +$('#fee').value || 0), pct = [...fees].map(r => +r.value);
  pct.forEach((p,i) => $('#o'+i).textContent = p + '%');
  const cut = pct.map(p => pay*p/100), each = (pay - cut.reduce((a,b) => a+b)) / 4;
  $('#split').innerHTML = `<table><tr><td>Kitty</td><td>${ksh(cut[0])}</td></tr><tr><td>On-the-go expenses</td><td>${ksh(cut[1])}</td></tr><tr><td>Rehearsal</td><td>${ksh(cut[2])}</td></tr><tr><td><b>Each member</b></td><td><b>${ksh(each)}</b></td></tr></table>${each < 10000 ? `<p><b>${icon('exclamation-triangle')}Below the assumed KSh 10,000 baseline (TBD).</b></p>` : ''}`;
}
$$('#pay input').forEach(i => i.oninput = calc); calc();

function lists(){
  $('#agreed').innerHTML = AGREED.map(([d,t]) => `<p class="card"><b>${esc(d)}</b> ${esc(t)}</p>`).join('') || '<p class="mute">Nothing agreed through suggestions yet.</p>';
  $('#sent').innerHTML = load('bandbible_sent',[]).map(s => `<p class="card"><b>${esc(s.type)}, ${esc(s.song)}</b><br>${esc(s.text)}<br><span class="mute">Sent ${esc(s.date)}</span></p>`).join('') || '<p class="mute">Nothing sent yet.</p>';
}
lists();

$('#who').value = load('bandbible_who',''); $('#who').onchange = e => save('bandbible_who', e.target.value);
$('#form').onsubmit = async e => {
  e.preventDefault();
  const s = { name:$('#who').value, type:$('#type').value, song:$('#song').value, text:[...[...$$('#extra [data-l]')].filter(f => f.value.trim()).map(f => `${f.dataset.l}: ${f.value.trim()}`), $('#text').value.trim()].filter(Boolean).join('\n'), link:$('#link').value };
  if (!s.text) return $('#text').focus();
  if (s.type === 'Cover song' && !okLink(s.link)) { $('#status').textContent = 'Add a YouTube or Spotify link for the cover.'; return $('#link').focus(); }
  const to = $('#to').value;
  if (to) {
    location.href = `mailto:${to}?subject=${encodeURIComponent('Band Bible: ' + s.type)}&body=${encodeURIComponent(`${s.name}\n${s.song}\n${s.text}\n${s.link}`)}`;
    $('#status').textContent = 'Finish sending in your email app.'; return;
  }
  const subject = 'Band Bible suggestion: ' + s.type;
  $('#send').disabled = true; $('#status').textContent = 'Sending…';
  try {
    const r = await fetch('https://formsubmit.co/ajax/' + EMAIL, { method:'POST', headers:{'Content-Type':'application/json',Accept:'application/json'}, body:JSON.stringify({...s,_subject:subject}) });
    const j = await r.json(); if (!r.ok || String(j.success) !== 'true') throw 0;
    save('bandbible_sent', [{...s, date:new Date().toLocaleDateString('en-GB')}, ...load('bandbible_sent',[])]);
    $('#text').value = $('#link').value = ''; shaped = ''; shape(); $('#status').textContent = 'Sent.'; lists();
  } catch {
    const body = `${s.name}\n${s.song}\n${s.text}\n${s.link}`;
    $('#status').innerHTML = `Not sent. <a href="mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}">Send it from your email app</a> instead.`;
  }
  $('#send').disabled = false;
};

/* notes live inside each track; no name needed until one is sent to the band */
const NK = 'bandbible_notes_v1', names = TRACKS.map(t => t[0]), BPM = [95,115,80,90];
const tempos = load('bandbible_bpm',{});
$$('details[name=track]').forEach((d,i) => d.insertAdjacentHTML('beforeend', `
<h3>${icon('speedometer2')}Tempo click</h3><div class="row"><input type="number" min="40" max="220" value="${+tempos[names[i]] || BPM[i]}" data-bpm="${i}" aria-label="BPM for ${esc(names[i])}" style="width:100px;margin:0"><button type="button" data-click="${i}" aria-pressed="false">Start click</button></div>
<h3>${icon('sticky')}My notes</h3><div class="stickies" data-song-notes="${i}" aria-live="polite"></div>
<textarea data-new="${i}" rows="2" aria-label="New note for ${esc(names[i])}" placeholder="e.g. Come in softer on verse 2"></textarea>
<div class="row"><button type="button" data-add="${i}">Stick it</button></div>`));
function notes(){
  const all = load(NK,[]);
  $$('[data-song-notes]').forEach(el => el.innerHTML = all.filter(n => n.song === names[el.dataset.songNotes]).map(n => `<div class="sticky">${esc(n.body)}<br><button type="button" data-send="${esc(n.id)}">Send note</button> <button type="button" data-del="${esc(n.id)}">Remove</button></div>`).join('') || '<p class="mute">No notes yet.</p>');
  /* notes saved earlier under General still need a home */
  const loose = all.filter(n => !names.includes(n.song));
  if (loose.length && !$('#loose')) $('#trackList').insertAdjacentHTML('afterend','<div id="loose"></div>');
  if ($('#loose')) $('#loose').innerHTML = loose.map(n => `<div class="card">${esc(n.body)} <button type="button" class="alt" data-del="${esc(n.id)}">Remove</button></div>`).join('');
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.add !== undefined) {
    const field = $(`[data-new="${d.add}"]`), body = field.value.trim(); if (!body) return field.focus();
    save(NK, [...load(NK,[]), { id:'n'+Date.now(), song:names[d.add], body, ts:Date.now() }]); field.value = ''; notes();
  }
  if (d.del) { save(NK, load(NK,[]).filter(n => n.id !== d.del)); notes(); }
  if (d.send) {
    const n = load(NK,[]).find(x => x.id === d.send);
    $('#type').value = 'Note for the band'; $('#song').value = n.song; $('#text').value = n.body;
    location.hash = 'suggest'; setTimeout(() => $('#who').focus(), 50);
  }
});
notes();

/* setlist draft */
let set = load('bandbible_setlist', names);
function drawSet(){
  $('#set').innerHTML = set.map((s,i) => `<tr><td>${i+1}. ${esc(s.split(' | ')[0])}${/ \| https?:/.test(s) ? ` <a href="${esc(s.split(' | ').pop())}" target="_blank" rel="noopener">Listen</a>` : ''}</td><td><button type="button" class="alt" data-up="${i}" aria-label="Move ${esc(s)} up" ${i?'':'disabled'}>${icon('arrow-up')}</button>${names.includes(s)?'':`<button type="button" class="alt" data-drop="${i}" aria-label="Remove ${esc(s)}">${icon('x-lg')}</button>`}</td></tr>`).join('');
  save('bandbible_setlist', set);
}
$('#set').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.up) { const i = +b.dataset.up; [set[i-1],set[i]] = [set[i],set[i-1]]; }
  else set.splice(+b.dataset.drop,1);
  drawSet();
};
const okLink = u => /^https?:\/\/([\w-]+\.)*(youtube\.com|youtu\.be|spotify\.com)\//i.test(u);
$('#addCover').onclick = () => {
  const v = $('#cover').value.trim(), l = $('#coverLink').value.trim();
  if (!v || !okLink(l)) return void ($('#coverMsg').textContent = 'Add the song name and a YouTube or Spotify link.');
  set.push(v + ' | ' + l); $('#cover').value = $('#coverLink').value = $('#coverMsg').textContent = ''; drawSet();
};
$('#sendSet').onclick = () => { $('#type').value = 'Setlist idea'; $('#song').value = 'General'; $('#text').value = set.map((s,i) => `${i+1}. ${s}`).join('\n'); location.hash = 'suggest'; };
drawSet();

/* tempo click, one per track; only one plays at a time */
let timer, audio, playing;
function stopClick(){
  clearInterval(timer);
  if (playing) { playing.textContent = 'Start click'; playing.setAttribute('aria-pressed','false'); }
  playing = null;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-click]'); if (!b) return;
  if (b === playing) return stopClick();
  stopClick();
  audio = audio || new AudioContext(); audio.resume();
  const i = b.dataset.click, field = $(`[data-bpm="${i}"]`), bpm = Math.min(220, Math.max(40, +field.value || BPM[i]));
  field.value = bpm; tempos[names[i]] = bpm; save('bandbible_bpm', tempos);
  const beat = () => { const o = audio.createOscillator(); o.connect(audio.destination); o.start(); o.stop(audio.currentTime + .04); };
  beat(); timer = setInterval(beat, 60000/bpm);
  playing = b; b.textContent = 'Stop click'; b.setAttribute('aria-pressed','true');
});
$$('[data-bpm]').forEach(f => f.onchange = stopClick);
$$('details[name=track]').forEach(d => d.addEventListener('toggle', () => { if (!d.open && playing && d.contains(playing)) stopClick(); }));
addEventListener('hashchange', stopClick);

/* form labels follow the category */
let shaped = '';
const field = (label, attrs = '', value = '') => `<label class="f">${label}<input data-l="${esc(label)}" value="${esc(value)}" ${attrs}></label>`;
const pc = 'type="number" min="0" max="100" required';
function shape(){
  const type = $('#type').value; if (type === shaped) return; shaped = type;
  const [extra, text, needText, showSong, link] = ({
    'BPM or live note': [() => field('BPM','type="number" min="40" max="220"'), 'Live note', true, true, ''],
    'Creative baseline': [() => field('Keep as in the original') + field('Free to change'), 'Extra detail (optional)', false, true, ''],
    'Cover song': [() => field('Song and artist','required') + `<label class="f">Cover category<select data-l="Cover category"><option>Deftones</option><option>Old-school</option><option>Other</option></select></label>`, 'Why it fits (optional)', false, false, 'YouTube or Spotify link'],
    'Pay split': [() => field('Baseline pay per member (KSh)','type="number" min="0" required',10000) + ['Band kitty (%)','On-the-go expenses (%)','Rehearsal (%)'].map((l,i) => field(l,pc,fees[i].value)).join(''), 'Reason (optional)', false, false, ''],
    'Agenda item': [() => field('Agenda topic','required') + field('Decision needed'), 'Background (optional)', false, false, ''],
    'Setlist idea': [() => field('Add another song'), 'Setlist: the four originals plus additions', true, false, 'Link for an added song (optional)'],
    'Missing info or correction': [() => field('Section of the page','required'), 'What is missing or wrong', true, true, ''],
    'Note for the band': [() => '', 'Note', true, true, ''],
    'Rider item': [() => `<label class="f">Rider area<select data-l="Rider area">${Object.keys(RIDER).map(g => `<option>${g}</option>`).join('')}</select></label>` + field('Item','required'), 'Why it is needed (optional)', false, false, '']
  })[type];
  $('#extra').innerHTML = extra();
  $('#textLabel').textContent = text; $('#text').required = needText;
  $('#songWrap').hidden = !showSong; if (!showSong) $('#song').value = 'General';
  $('#linkWrap').hidden = !link; $('#linkLabel').textContent = link; if (!link) $('#link').value = '';
  $('#link').required = type === 'Cover song';
  if (type === 'Setlist idea' && !$('#text').value) $('#text').value = set.map((s,i) => `${i+1}. ${s}`).join('\n');
}
$('#type').onchange = () => { $('#text').value = ''; shape(); };
document.addEventListener('click', e => { if (e.target.closest('[data-suggest]')) shaped = ''; });
addEventListener('hashchange', shape);
shape();

/* reopen the last track, and work offline once visited */
$$('details[name=track]').forEach((d,i) => {
  d.open = load('bandbible_last', null) === i;
  d.addEventListener('toggle', () => { if (d.open) save('bandbible_last', i); });
});
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');

$('#resetRider').onclick = () => {
  const t = load(KEY,{}); $$('#riderList [data-key]').forEach(c => { c.checked = false; delete t[c.dataset.key]; }); save(KEY,t);
};
