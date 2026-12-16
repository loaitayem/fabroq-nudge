const $ = s => document.querySelector(s)
const lessons = [
  {
    name:'Algebra', title:'Inside one box', answer:5,
    math:['3𝑥 + 4 = 19','3𝑥 = 15','3𝑥 = 15'],
    notes:['19 dots. Four are loose. How many are in each identical box?','The four loose dots are gone. The boxes still match.','Split 15 equally among the three boxes.'],
    questions:[
      'I’ll take away the four loose dots. What keeps the equation balanced?',
      'Exactly. Subtracting four from both sides leaves 15. What gives us the amount in just one box?',
      'Right. Each box gets an equal share. How many dots go in one box?'],
    choices:[['−4 on both sides','−4 on the left only'],['Subtract 3 from 15','Divide 15 by 3']],
    right:[0,1],
    retry:['The left lost four dots. The right still has 19. Try the same move on both sides.', 'Three is the number of groups. Taking three dots away won’t split them into equal shares.','Check your guess by tripling it and adding four. Do you get 19?'],
    hints:['Picture a balance. If four dots leave one side, the same number must leave the other.', 'Deal the dots to three boxes, one at a time. Which operation shares a total equally?', 'Count up in threes until you reach 15. How many jumps did you make?'],
    end:'You got it! Three equal groups and four extra dots make 19. You kept both sides balanced.'
  },
  {
    name:'Fractions',title:'Share the stickers', answer:21,
    math:['¾ of 28','28 ÷ 4 = 7','3 × 7'],
    notes:['Three of four equal sections are yours. There are 28 stickers in all.','Each quarter holds seven stickers.','Count only the three green sections.'],
    questions:['You get three quarters of 28 stickers. Start with one quarter. How many equal groups do we need?', 'Yes! Four groups give seven stickers each. How many groups belong to you?', 'That’s it. What’s the total number of stickers in your three groups?'],
    choices:[['Make 3 groups','Make 4 groups'],['Keep 3 groups','Keep 1 group']],right:[1,0],
    retry:['Three tells us how many groups to keep. The bottom number tells us how to split the sheet.', 'One group gives just one quarter. Look at the number above the fraction bar.', 'Add seven once for each green section. Leave the pale section out.'],
    hints:['The bottom number in three quarters is four. Each part must be the same size.', 'The top number counts the green sections.', 'One quarter was left out. Try taking its seven stickers away from the full sheet.'],
    end:'Exactly! You split the sheet into equal parts, then counted only the parts you kept.'
  },
  {
    name:'Geometry', title:'Measure the garden', answer:6,
    math:['Perimeter = 28','28 − 16 = 12','2 × width = 12'],
    notes:['The fence runs all the way around this rectangular garden. Lengths are in metres.','The two long sides use 16 metres of fence.','The short sides share the remaining 12 metres equally.'],
    questions:['There are 28 metres of fence. Each long side is 8 metres. How much should we set aside for both long sides?', 'Right. That leaves 12 metres. How do we find the width of just one short side?', 'Exactly. Divide the remaining fence equally. How many metres wide is this garden?'],
    choices:[['Set aside 8 metres','Set aside 16 metres'],['Divide 12 by 2','Double 12']],right:[1,0],
    retry:['Eight covers only the top. The bottom needs the same length.', 'Twelve already includes both short sides. Each one must be shorter than that.', 'Double your width and add the two long sides. The full fence must measure 28.'],
    hints:['Trace the top and bottom edges. Add their lengths together.', 'The missing sides match. Share what is left between them.', 'Find two identical numbers that add up to 12.'],
    end:'Nicely measured! You accounted for all four sides of the fence.'
  }
]
let index=0, step=0
const done=new Set()
function sketch(){
  const l=lessons[index], k=Math.min(2,step)
  $('#math').textContent=l.math[k]
  $('#caption').textContent=l.notes[k]
  const label=(x,y,v,size=23)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" stroke="none" fill="#233638" font-size="'+size+'" font-family="Georgia" font-weight="bold">'+v+'</text>'
  let art=''
  if(index===0){
    for(let i=0;i<3;i++){
      const x=step?68+i*96:24+i*82
      art+='<g transform="translate('+x+' 42)"><path fill="#6bb499" d="M0 9L13 0H81V66L69 76H0Z"/><path fill="#cdf7dd" d="M0 9L13 0H81L69 9Z"/><rect y="9" width="69" height="67" rx="4" fill="#9ee3bf"/>'+label(34,56,'𝑥',36)+'</g>'
    }
    if(!step){
      art+=label(284,92,'+',36)
      for(let i=0;i<4;i++)art+='<circle fill="#ff8953" cx="'+(322+i%2*28)+'" cy="'+(65+31*Math.floor(i/2))+'" r="11"/>'
    }
    art+='<path d="M30 132q0 11 10 11H186l9 9 9-9H350q10 0 10-11" fill="none"/>'+label(195,177,step?'15 dots':'19 dots',21)
  }else if(index===1){
    for(let i=0;i<4;i++){
      art+='<rect x="'+(24+i*86)+'" y="30" width="84" height="120" rx="10" fill="'+(i<3?'#9ee3bf':'#fff8df')+'"/>'
      art+=label(66+i*86,102,step?'7':'?',34)
    }
  }else{
    art='<rect x="72" y="32" width="246" height="115" rx="4" fill="#b2e8bd"/><path d="M72 32v115M318 32v115" stroke="#ce5729" stroke-width="7" stroke-dasharray="8 9"/>'+label(195,24,'8 m')+label(195,174,'8 m')+label(49,99,'?')+label(340,99,'?')+label(195,98,'Garden',25)
  }
  if(index===0&&step===3){
    for(let i=0;i<3;i++){
      const x=68+i*96
      art+='<rect x="'+(x+5)+'" y="56" width="59" height="56" fill="#fff8df"/>'
      for(const [dx,dy] of [[19,69],[49,69],[34,84],[19,99],[49,99]])art+='<circle cx="'+(x+dx)+'" cy="'+dy+'" r="6" fill="#ff8953"/>'
    }
    $('#math').textContent='3 × 5 + 4 = 19'
    $('#caption').textContent='Five dots per box. Add the four loose dots to get 19.'
  }
  $('#picture').innerHTML='<svg aria-hidden="true" viewBox="0 0 390 184" stroke="#213738" stroke-width="2.8" stroke-linejoin="round">'+art+'</svg>'
}
function say(text,cls=''){
  const p=document.createElement('p')
  p.className=cls
  p.textContent=text
  const log=$('#history')
  log.append(p)
  log.scrollTop=log.scrollHeight
}
function reply(choice){
  const l=lessons[index]
  const final=step===2
  say(final?choice:l.choices[step][choice],'me')
  if(index===0 && step===0)sketch()
  const ok=final?Number(choice)===l.answer:choice===l.right[step]
  if(!ok){
    if(index===0 && step===0){
      $('#picture svg > text:last-of-type').textContent='15 dots left'
      $('#picture svg').insertAdjacentHTML('beforeend','<path d="M301 46l71 71M372 46l-71 71" stroke="#982e0c" stroke-width="6" stroke-linecap="round"/>')
      $('#caption').textContent='Left only? Now 15 dots face 19. Try again.'
      $('#math').textContent='19 − 4 ≠ 19'
    }
    say(l.retry[step])
    return
  }
  step++
  if(step===3)done.add(index)
  draw()
  say(step===3?l.end:l.questions[step])
  $('#controls input, #controls button').focus({preventScroll:true})
}
function start(n){
  index=n;step=0
  $('#history').replaceChildren()
  draw()
  say(lessons[n].questions[0])
}
function draw(){
  const l=lessons[index]
  $('h1').textContent=l.title
  $('#category').textContent='Practice 0'+(index+1)+' / '+l.name
  $('#steps').textContent=step===3?'Solved ✓':'Step '+(step+1)+' of 3'
  $('#tally').textContent=done.size+' of 3 solved'
  document.querySelectorAll('nav button').forEach((b,i)=>{
    b.setAttribute('aria-pressed',i===index)
    b.textContent=lessons[i].name+(done.has(i)?' ✓':'')
  })
  sketch()
  const c=$('#controls')
  c.replaceChildren()
  if(step===3){
    const next=lessons.findIndex((_,i)=>!done.has(i))
    c.innerHTML='<button class="primary">'+(next<0?'Practice again':'Next · '+lessons[next].name)+' →</button>'
    c.firstChild.onclick=()=>{if(next<0)done.clear();start(next<0?0:next)}
    return
  }
  if(step<2){
    l.choices[step].forEach((v,i)=>{
      const b=document.createElement('button')
      b.className='move'
      b.innerHTML=v+'<span aria-hidden="true">→</span>'
      b.onclick=()=>reply(i)
      c.append(b)
    })
  }else{
    c.innerHTML='<form><input aria-label="Your answer in whole numbers" autocomplete="off" inputmode="numeric" pattern="[0-9]+" required maxlength="5" placeholder="Your number"><button class="primary">Check</button></form>'
    $('form').onsubmit=e=>{e.preventDefault();const a=$('input');reply(a.value);if(step===2){a.value='';a.focus()}}
  }
  const hint=document.createElement('button')
  hint.id='hint'
  hint.innerHTML='<svg aria-hidden="true"><use href="#bulb"/></svg>Give me a hint'
  hint.onclick=()=>{say('I need a hint.','me');say(l.hints[step],'tip')}
  c.append(hint)
}
lessons.forEach((l,i)=>{
  const b=document.createElement('button')
  b.onclick=()=>{if(i!==index)start(i)}
  $('nav').append(b)
})
$('#reset').onclick=()=>start(index)
start(0)
