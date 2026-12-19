(()=>{function wm(n){return n.phase!=="won"||n.clock<1.65?!1:(n.phase="duel",!0)}var Kn=n=>document.getElementById(n);function Tm(n,e,t,i,s,r){let o=Kn("board");o.classList.toggle("aiming",t&&i>=0),o.classList.toggle("running",!t);let a=document.createElement("div");a.id="lineup",a.append(Kn("party").firstElementChild);let l=document.createElement("span");l.id="deckCount",l.textContent="\u724C\u5EAB "+n.pile.length,a.append(l),o.append(a);for(let h of[0,1,2]){let f=Kn("unit"+h),d=n.u[h],g=e.u[h];if(f.firstElementChild.textContent=["\u65C5\u4EBA","\u9EC3\u5E3D","\u80A5\u9B5A"][h],f.querySelector("small").textContent=h===1?"\u4E2D\u7ACB \u30FB \u6B65 2":d.hp+" / "+d.max,h!==1){let _=document.createElement("div");_.textContent=(h?"\u8D70 1\u3000\u6E38 2":"\u6B65 1")+(g.root?"\u3000\u5B9A\u8EAB":"")+(d.hp!==g.hp?"\u3000\u9810\u6F14 "+g.hp:""),f.append(_)}}let c=Kn("handCount");c.textContent="\u624B\u724C "+n.hands[0].length,Kn("readout").lastElementChild.textContent=t?"\u5DF2\u6392 "+s.length+" \u6B65":"",Kn("emptyDock")&&(Kn("emptyDock").textContent="\u5C1A\u672A\u6392\u6B65"),t&&(Kn("go").title=Kn("summary").textContent,r.error&&(Kn("omen").textContent="\u84B8\u993E \u2014"),Kn("clear").disabled=!s.length&&i<0);for(let h of Kn("hand").querySelectorAll("button")){let[f,d]=h.querySelectorAll("small");h.title=[f.textContent,d.textContent,h.lastElementChild.textContent].join(" \u30FB "),f.textContent=f.textContent.replace("\u50B7\u5BB3 ","\u50B7 ").replace("\uFF5C\u53EF\u7E8C\u63A5","")}let u=document.createElement("div");u.id="damageView",u.hidden=!0,o.append(u)}function Am(n){let e=Kn("damageView");if(!e)return;let t=n.planning&&n.choice?.hits;if(e.hidden=!t?.length,!e.hidden){let i="\u547D\u4E2D\u9810\u6F14\u3000"+t.map(s=>["\u65C5\u4EBA","\u9EC3\u5E3D","\u80A5\u9B5A","\u9280","\u85CD"][s.i]+" "+(s.blocked?"\u7834\u76FE ":"")+"\u2212"+s.dmg).join("\u3000");e.textContent!==i&&(e.textContent=i)}}var X_=[["\u9130\u683C\u541E\u98DF","\u4EE3\u541E\u63DB\u4F4D\u30FB\u5403\u6C99\u4E01\u88DC 1"],["\u76F4\u5411 1\u30012 \u683C","\u63A8 1"],["\u659C\u5411 1\u30012 \u683C","\u5B9A\u8EAB"],["\u6B63\u9130\u4E00\u683C"],["\u76F4\u7DDA\u4E09\u683C","\u5F8C\u9000 1"],["\u7B2C\u4E8C\u5708\u30FB\u8DDD 2"],["\u516B\u5411 2\u30013 \u683C","\u62C9 1"],["\u76F4\u7DDA\u5169\u683C","\u5B9A\u8EAB"],["\u659C\u9130\u4E00\u683C"],["\u76F4\u7DDA\u4E09\u683C","\u8FD1\u5169\u683C\u63A8 1"],["\u659C\u7DDA\u5169\u683C","\u6E05\u6C99\u4E01\u88DC 1"],["\u6B63\u5411\u7B2C 2 \u683C","\u8E8D\u81F3\u4E2D\u683C"],["\u524D\u65B9\u4E09\u683C","\u63A8 1"],["\u4E09\u5708\u9078\u4E00\u683C","\u547D\u4E2D\u88DC 1"],["\u5DE6\u53F3\u53CA\u524D\u65B9"]];function ic(n){if(n.kind==="guard")return"\u76FE 2\u30FB\u9632\u4E00\u6B21\u30FB\u53EF\u929C\u63A5";let[e,t]=X_[n.n];return[e,"\u50B7 "+n.dmg,t].filter(Boolean).join("\u30FB")}var q_={\u706B:'<path fill="#e8552c" d="M10 1C20 6 23 13 20 19C17 26 5 25 3 17Q1 12 6 7L8 12Q12 8 10 1Z"/><path fill="#ffde76" d="M13 11Q11 14 9 18Q8 22 12 22C17 22 16 15 13 11"/>',\u6C34:'<path fill="#75dfff" d="M12 1Q3 12 3 16C3 26 21 26 21 16Q21 12 12 1Z"/><circle fill="#f5ffff" cx="8.5" cy="17" r="1.95"/>',\u9B5A:'<path fill="#74efd8" d="M6 11L0 6V18L6 13C10 22 24 19 24 12C24 5 10 2 6 11Z"/><circle fill="#0e4d53" cx="18.8" cy="11" r="1.65"/>'},Is=n=>document.getElementById(n);function Em(n,e,t,i,s,r){let o=Is("board"),a=!!s?.choose,l=s&&!s.legal.length;o.classList.toggle("mouths",a),o.classList.toggle("miss",!!l),a&&(Is("editBox").firstElementChild.hidden=!0),l&&(Is("note").textContent=s.reason),t&&(Is("readout").lastElementChild.textContent="\u5DF2\u6392 "+i.filter(c=>!c.step).length+" \u5F35",Is("undo").textContent==="\u21B6 \u64A4\u92B7"&&(Is("undo").textContent="\u64A4\u92B7"));for(let c of[0,2]){let u=Is("unit"+c),h=e.u[c],f=n.u[c],d=u.lastElementChild,g=u.querySelector(".def");g&&g.remove();let _=document.createElement("span");if(_.className="guardValue",_.textContent="\u76FE "+(h.guard?2:0),_.title=h.guard||"\u7121\u76FE",t&&h.guard!==f.guard&&(_.title="\u9810\u6F14\uFF1A"+(h.guard||"\u7834\u76FE")),d.textContent=c?"\u8D70 1\u3000\u6E38 2":"\u6B65 1",d.append(_),h.root||f.hp!==h.hp){let x=document.createElement("div");x.textContent=[h.root?"\u5B9A\u8EAB":"",h.hp!==f.hp?"\u9810\u6F14 "+h.hp:""].filter(Boolean).join("\u3000"),d.append(x)}}for(let c of Is("hand").querySelectorAll("button")){let u=r[+c.id.slice(4)],h=c.querySelector("strong"),f=c.querySelector("small"),d=ic(u);h.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24">'+q_[u.head]+"</svg>"+u.word,f.textContent=d,c.title=u.word+"\u3000"+d+"\u3000"+c.lastElementChild.textContent,c.setAttribute("aria-label",c.title)}}var fa=n=>document.getElementById(n),sc=n=>[n.left+n.width/2,n.top+n.height/2];function Cm(){return[...document.querySelectorAll("#board [data-token],#hand button")].map(n=>[n.dataset.token??n.id.slice(4),n])}function Rm(){let n=new Map(Cm().map(([t,i])=>[t,i.getBoundingClientRect()])),e=fa("orders")?.querySelector("em");return e&&n.set("learn",e.closest("[data-slot]").getBoundingClientRect()),n}function tf(n,e,t,i){let s=sc(n),r=sc(e),o=document.createElement("div");o.className="transfer "+i,o.textContent=t,fa("board").appendChild(o),Object.assign(o.style,{left:s[0]+"px",top:s[1]+"px"});let a=(h,f,d,g,_)=>({transform:"translate(-50%,-50%) translate("+h+"px,"+f+"px) rotate("+d+"deg) scale("+g+")",opacity:_}),l=r[0]-s[0],c=r[1]-s[1],u=o.animate([a(0,0,-7,.72,.8),a(l*.52,c*.52-28,4,1,1),a(l,c,0,.85,0)],{duration:i==="copy"?670:390,easing:"ease-out"});u.onfinish=()=>o.remove()}function Im(n,e,t,i){if(n.size){i&&n.has("learn")&&fa("borrow")&&tf(n.get("learn"),fa("borrow").getBoundingClientRect(),i,"copy");for(let[s,r]of Cm()){let o=n.get(s),a=r.getBoundingClientRect();if(!o){Number(s)===t?tf(fa("deckCount").getBoundingClientRect(),a,r.querySelector("strong")?.textContent||r.textContent,"draw"):s==="move"&&r.animate([{transform:"translateY(28px) scale(.6)",opacity:0},{transform:"none",opacity:1}],{duration:260});continue}if(!e)continue;let[l,c]=sc(o),[u,h]=sc(a);Math.abs(c-h)>36?tf(o,a,r.querySelector("strong,b")?.textContent||"\u79FB\u52D5","swap"):Math.abs(l-u)>1&&r.animate([{translate:l-u+"px 0"},{translate:"0 0"}],{duration:260,easing:"ease-out"})}}}var qt=n=>n%7,fn=n=>Math.floor(n/7),nf=(n,e)=>n>=0&&e>=0&&n<7&&e<7?n+7*e:-1;var rc=n=>(qt(n)-3)*1.88,oc=n=>(fn(n)-3)*1.88+-.24,Pm=(n,e)=>nf(Math.round(n/1.88)+3,Math.round((e- -.24)/1.88)+3);var Lm={cards:[{name:"\u9B5A\u5403\u9B5A",copies:2,ids:[0,1],head:"\u9B5A",tail:"\u9B5A",power:3,maxRange:2,coveredMax:1,shape:"\u54AC",aim:"\u81EA\u5DF1\u6216\u9130\u683C\u6C99\u4E01\u7684\u516B\u9130\u64C7\u4E00",target:"\u5C0D\u624B\u6216\u975E\u5403\u8005\u6C99\u4E01",effect:"\u81EA\u5DF1\u54AC\u9130\u683C\uFF0C\u6216\u9EDE\u9130\u683C\u6D3B\u6C99\u4E01\u4EE3\u54AC\u7260\u7684\u9130\u683C\u3002\u4EE3\u54AC\u5C0D\u624B\u6642\u6C99\u4E01\u548C\u5C0D\u624B\u4E92\u63DB\u4F4D\u7F6E\uFF1B\u6539\u5403\u6C99\u4E01\u5247\u79FB\u9664\u8A72\u6C99\u4E01\uFF0C\u81EA\u5DF1\u56DE 1\u3002",exampleIndex:0,options:[{direction:"\u9EDE\u9078",hitOffsets:[[-1,-1]],possibleEaterOffsets:[[0,0],[0,-1],[-1,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,-1]],possibleEaterOffsets:[[0,0],[-1,-1],[1,-1],[-1,0],[1,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,-1]],possibleEaterOffsets:[[0,0],[0,-1],[1,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,0]],possibleEaterOffsets:[[0,0],[-1,-1],[0,-1],[-1,1],[0,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,0]],possibleEaterOffsets:[[0,0],[0,-1],[1,-1],[0,1],[1,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,1]],possibleEaterOffsets:[[0,0],[-1,0],[0,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,1]],possibleEaterOffsets:[[0,0],[-1,0],[1,0],[-1,1],[1,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,1]],possibleEaterOffsets:[[0,0],[1,0],[0,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,-2]],possibleEaterOffsets:[[-1,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,-2]],possibleEaterOffsets:[[-1,-1],[0,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,-2]],possibleEaterOffsets:[[-1,-1],[0,-1],[1,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,-2]],possibleEaterOffsets:[[0,-1],[1,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,-2]],possibleEaterOffsets:[[1,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,-1]],possibleEaterOffsets:[[-1,-1],[-1,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,-1]],possibleEaterOffsets:[[1,-1],[1,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,0]],possibleEaterOffsets:[[-1,-1],[-1,0],[-1,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,0]],possibleEaterOffsets:[[1,-1],[1,0],[1,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,1]],possibleEaterOffsets:[[-1,0],[-1,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,1]],possibleEaterOffsets:[[1,0],[1,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,2]],possibleEaterOffsets:[[-1,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,2]],possibleEaterOffsets:[[-1,1],[0,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,2]],possibleEaterOffsets:[[-1,1],[0,1],[1,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,2]],possibleEaterOffsets:[[0,1],[1,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,2]],possibleEaterOffsets:[[1,1]]}]},{name:"\u9B5A\u5410\u6C34",copies:2,ids:[2,3],head:"\u9B5A",tail:"\u6C34",power:3,maxRange:2,coveredMax:1,shape:"\u8EF8\u4E8C",aim:"\u56DB\u6B63\u5411\u7B2C 1\u30012 \u683C\u64C7\u4E00",target:"\u5C0D\u624B",effect:"\u628A\u5C0D\u624B\u6CBF\u7784\u6E96\u65B9\u5411\u5F80\u5916\u6C96 1 \u683C\u3002\u7528\u4F86\u62C6\u8CBC\u8EAB\u9023\u62DB\u3002",exampleIndex:0,options:[{direction:"\u9EDE\u9078",hitOffsets:[[0,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,0]]}]},{name:"\u9B5A\u7F38\u6F0F\u6C34",copies:2,ids:[4,5],head:"\u9B5A",tail:"\u6C34",power:3,maxRange:2,coveredMax:1,shape:"\u659C\u4E8C",aim:"\u56DB\u659C\u5411\u7B2C 1\u30012 \u683C\u64C7\u4E00",target:"\u5C0D\u624B",effect:"\u53EA\u6CBF\u659C\u7DDA\u5957\u7F38\u3002\u5C0D\u624B\u4E0B\u4E00\u6B21\u79FB\u52D5\u968E\u6BB5\u53EA\u80FD\u539F\u5730\uFF0C\u4ECD\u53EF\u51FA\u724C\u3002",exampleIndex:0,options:[{direction:"\u9EDE\u9078",hitOffsets:[[1,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,-2]]}]},{name:"\u9B5A\u982D\u5192\u706B",copies:2,ids:[6,7],head:"\u9B5A",tail:"\u706B",power:4,maxRange:1,coveredMax:1,shape:"\u6B63\u8CBC",aim:"\u6B63\u9130\u56DB\u9078\u4E00",target:"\u5C0D\u624B",effect:"\u982D\u69CC\u3002\u53EA\u6709\u4E0A\u4E0B\u5DE6\u53F3\u8CBC\u8EAB\u53EF\u6253\uFF0C\u539F\u5730\u4E0D\u9000\uFF0C\u7559\u7D66\u6B63\u9762\u6536\u5C3E\u3002",exampleIndex:0,options:[{direction:"\u9EDE\u9078",hitOffsets:[[0,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,0]]}]},{name:"\u9B5A\u4E38\u5674\u706B",copies:2,ids:[8,9],head:"\u9B5A",tail:"\u706B",power:1,maxRange:3,coveredMax:3,shape:"\u76F4\u4E09",aim:"\u6B63\u524D\u9023\u4E09\u683C",target:"\u5C0D\u624B\u8207\u5340\u5167\u6240\u6709\u6C99\u4E01",effect:"\u767C\u5C04\u5F8C\u65BD\u6CD5\u8005\u5FC5\u9000 1 \u683C\uFF0C\u80CC\u5F8C\u6C92\u7A7A\u683C\u4E0D\u80FD\u6253\u3002\u62C9\u958B\u8DDD\u96E2\u63A5\u706B\u724C\u3002",exampleIndex:0,options:[{direction:"\u5317",hitOffsets:[[0,-1],[0,-2],[0,-3]],casterLanding:[0,1]},{direction:"\u6771",hitOffsets:[[1,0],[2,0],[3,0]],casterLanding:[-1,0]},{direction:"\u5357",hitOffsets:[[0,1],[0,2],[0,3]],casterLanding:[0,-1]},{direction:"\u897F",hitOffsets:[[-1,0],[-2,0],[-3,0]],casterLanding:[1,0]}]},{name:"\u6C34\u716E\u9B5A",copies:2,ids:[10,11],head:"\u6C34",tail:"\u9B5A",power:3,maxRange:2,coveredMax:1,shape:"\u4E8C\u74B0",aim:"\u7B2C\u4E8C\u5708 16 \u9078\u4E00",target:"\u5C0D\u624B",effect:"\u53EA\u71D9\u7B2C\u4E8C\u5708\u7684\u4E00\u683C\uFF0C\u80FD\u8D8A\u904E\u6C99\u4E01\uFF0C\u8CBC\u8EAB\u53CD\u800C\u71D9\u4E0D\u5230\u3002",exampleIndex:0,options:[{direction:"\u9EDE\u9078",hitOffsets:[[-2,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,2]]}]},{name:"\u6C34\u6BCD\u91E3\u9B5A",copies:2,ids:[12,13],head:"\u6C34",tail:"\u9B5A",power:2,maxRange:3,coveredMax:1,shape:"\u9060\u9264",aim:"\u516B\u65B9\u5411\u7B2C 2\u30013 \u683C\u64C7\u4E00",target:"\u5C0D\u624B",effect:"\u76F4\u7DDA\u6216\u6B63\u659C\u7DDA\uFF0C\u9694 2 \u6216 3 \u683C\u9264\u5C0D\u624B\u671D\u81EA\u5DF1\u8FD1 1 \u683C\uFF0C\u63A5\u9B5A\u982D\u6216\u9B5A\u5403\u9B5A\u3002",exampleIndex:0,options:[{direction:"\u9EDE\u9078",hitOffsets:[[0,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,-3]]},{direction:"\u9EDE\u9078",hitOffsets:[[3,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,3]]},{direction:"\u9EDE\u9078",hitOffsets:[[-3,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[3,-3]]},{direction:"\u9EDE\u9078",hitOffsets:[[3,3]]},{direction:"\u9EDE\u9078",hitOffsets:[[-3,3]]},{direction:"\u9EDE\u9078",hitOffsets:[[-3,-3]]}]},{name:"\u6C34\u7BA1\u6F0F\u6C34",copies:2,ids:[14,15],head:"\u6C34",tail:"\u6C34",power:2,maxRange:2,coveredMax:2,shape:"\u76F4\u4E8C",aim:"\u6B63\u524D\u9023\u5169\u683C",target:"\u5C0D\u624B\u8207\u5340\u5167\u6240\u6709\u6C99\u4E01",effect:"\u524D\u5169\u683C\u4E00\u8D77\u6F0F\u6C34\uFF1B\u5340\u5167\u6C99\u4E01\u88AB\u6C96\u6389\uFF0C\u5C0D\u624B\u4E5F\u5728\u5340\u5167\u624D\u6703\u88AB\u5B9A\u8EAB\u4E00\u6B21\u3002\u53EF\u53EA\u6E05\u6C99\u4E01\u7E8C\u6C34\u3002",exampleIndex:0,options:[{direction:"\u5317",hitOffsets:[[0,-1],[0,-2]]},{direction:"\u6771",hitOffsets:[[1,0],[2,0]]},{direction:"\u5357",hitOffsets:[[0,1],[0,2]]},{direction:"\u897F",hitOffsets:[[-1,0],[-2,0]]}]},{name:"\u6C34\u5E95\u751F\u706B",copies:2,ids:[16,17],head:"\u6C34",tail:"\u706B",power:4,maxRange:1,coveredMax:1,shape:"\u659C\u8CBC",aim:"\u659C\u9130\u56DB\u9078\u4E00",target:"\u5C0D\u624B",effect:"\u53EA\u9EDE\u659C\u9130\u7684\u8173\u5E95\uFF0C\u6B63\u9762\u7121\u6CD5\u65BD\u653E\u3002\u5F9E\u659C\u89D2\u8F49\u706B\u3002",exampleIndex:0,options:[{direction:"\u9EDE\u9078",hitOffsets:[[1,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,-1]]}]},{name:"\u6C34\u69CD\u5674\u706B",copies:2,ids:[18,19],head:"\u6C34",tail:"\u706B",power:1,maxRange:3,coveredMax:3,shape:"\u76F4\u4E09",aim:"\u6B63\u524D\u9023\u4E09\u683C",target:"\u5C0D\u624B\u8207\u5340\u5167\u6240\u6709\u6C99\u4E01",effect:"\u6CBF\u7DDA\u6E05\u6C99\u4E01\uFF0C\u81EA\u5DF1\u4E0D\u9000\uFF1B\u5C0D\u624B\u82E5\u6B63\u524D 1\u30012 \u683C\uFF0C\u518D\u63A8\u9060 1 \u683C\u3002\u6700\u9060\u683C\u53EA\u547D\u4E2D\u3002",exampleIndex:0,options:[{direction:"\u5317",hitOffsets:[[0,-1],[0,-2],[0,-3]]},{direction:"\u6771",hitOffsets:[[1,0],[2,0],[3,0]]},{direction:"\u5357",hitOffsets:[[0,1],[0,2],[0,3]]},{direction:"\u897F",hitOffsets:[[-1,0],[-2,0],[-3,0]]}]},{name:"\u706B\u70E4\u9B5A",copies:2,ids:[20,21],head:"\u706B",tail:"\u9B5A",power:2,maxRange:2,coveredMax:2,shape:"\u4E32\u4E8C",aim:"\u53F3\u524D\u659C\u7DDA\u9023\u5169\u683C\uFF0C\u8F49\u5411\u53EF\u63DB\u5C0D\u89D2",target:"\u5C0D\u624B\u8207\u5340\u5167\u6240\u6709\u6C99\u4E01",effect:"\u70E4\u4E32\u53EA\u6253\u540C\u4E00\u659C\u7DDA\u7684\u8FD1\u3001\u9060\u5169\u683C\uFF1B\u70E4\u6389\u81F3\u5C11\u4E00\u689D\u6C99\u4E01\u5C31\u81EA\u88DC 1\uFF0C\u6700\u591A\u4E00\u6B21\u3002",exampleIndex:0,options:[{direction:"\u5317",hitOffsets:[[1,-1],[2,-2]]},{direction:"\u6771",hitOffsets:[[1,1],[2,2]]},{direction:"\u5357",hitOffsets:[[-1,1],[-2,2]]},{direction:"\u897F",hitOffsets:[[-1,-1],[-2,-2]]}]},{name:"\u706B\u96DE\u91E3\u9B5A",copies:2,ids:[22,23],head:"\u706B",tail:"\u9B5A",power:3,maxRange:2,coveredMax:1,shape:"\u98DB\u9264",aim:"\u56DB\u6B63\u5411\u7B2C 2 \u683C\u64C7\u4E00",target:"\u5C0D\u624B",effect:"\u53EA\u9264\u6B63\u524D\u7B2C 2 \u683C\u7684\u5C0D\u624B\uFF0C\u81EA\u5DF1\u98DB\u5230\u4E2D\u9593\u7A7A\u683C\uFF0C\u8DEF\u5835\u4E0D\u53EF\u6253\uFF1B\u843D\u5730\u6B63\u597D\u63A5\u9B5A\u982D\u3002",exampleIndex:0,options:[{direction:"\u9EDE\u9078",hitOffsets:[[0,-2]],casterLanding:[0,-1]},{direction:"\u9EDE\u9078",hitOffsets:[[2,0]],casterLanding:[1,0]},{direction:"\u9EDE\u9078",hitOffsets:[[0,2]],casterLanding:[0,1]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,0]],casterLanding:[-1,0]}]},{name:"\u706B\u934B\u52A0\u6C34",copies:2,ids:[24,25],head:"\u706B",tail:"\u6C34",power:2,maxRange:1,coveredMax:3,shape:"\u524D\u6247",aim:"\u6B63\u524D\u3001\u5DE6\u524D\u3001\u53F3\u524D",target:"\u5C0D\u624B\u8207\u5340\u5167\u6240\u6709\u6C99\u4E01",effect:"\u6F51\u6B63\u524D\u8207\u5169\u500B\u659C\u524D\u3002\u5C0D\u624B\u6CBF\u6B63\u524D\u65B9\u5411\u88AB\u63A8 1 \u683C\uFF0C\u5DE6\u53F3\u8F49\u934B\u53EF\u6539\u8B8A\u659C\u9130\u5C0D\u624B\u7684\u843D\u9EDE\u3002",exampleIndex:0,options:[{direction:"\u5317",hitOffsets:[[-1,-1],[0,-1],[1,-1]]},{direction:"\u6771",hitOffsets:[[1,-1],[1,0],[1,1]]},{direction:"\u5357",hitOffsets:[[1,1],[0,1],[-1,1]]},{direction:"\u897F",hitOffsets:[[-1,1],[-1,0],[-1,-1]]}]},{name:"\u706B\u96DE\u559D\u6C34",copies:2,ids:[26,27],head:"\u706B",tail:"\u6C34",power:2,maxRange:3,coveredMax:1,shape:"\u9060\u9EDE",aim:"\u4E09\u5708 48 \u9078\u4E00\uFF08\u88C1\u908A\u524D\uFF09",target:"\u5C0D\u624B",effect:"\u4EFB\u9078\u8DDD\u96E2 1\u20133 \u7684\u5C0D\u624B\u4E00\u683C\uFF0C\u547D\u4E2D\u81EA\u88DC 1\uFF1B\u4E0D\u63DB\u4F4D\uFF0C\u80FD\u659C\u8DE8\u7784\u6E96\u3002",exampleIndex:0,options:[{direction:"\u9EDE\u9078",hitOffsets:[[-1,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[-3,-3]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,-3]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,-3]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,-3]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,-3]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,-3]]},{direction:"\u9EDE\u9078",hitOffsets:[[3,-3]]},{direction:"\u9EDE\u9078",hitOffsets:[[-3,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[3,-2]]},{direction:"\u9EDE\u9078",hitOffsets:[[-3,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[3,-1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-3,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[3,0]]},{direction:"\u9EDE\u9078",hitOffsets:[[-3,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[3,1]]},{direction:"\u9EDE\u9078",hitOffsets:[[-3,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[3,2]]},{direction:"\u9EDE\u9078",hitOffsets:[[-3,3]]},{direction:"\u9EDE\u9078",hitOffsets:[[-2,3]]},{direction:"\u9EDE\u9078",hitOffsets:[[-1,3]]},{direction:"\u9EDE\u9078",hitOffsets:[[0,3]]},{direction:"\u9EDE\u9078",hitOffsets:[[1,3]]},{direction:"\u9EDE\u9078",hitOffsets:[[2,3]]},{direction:"\u9EDE\u9078",hitOffsets:[[3,3]]}]},{name:"\u706B\u5C71\u5674\u706B",copies:2,ids:[28,29],head:"\u706B",tail:"\u706B",power:2,maxRange:1,coveredMax:3,shape:"\u7F3A\u89D2",aim:"\u5DE6\u3001\u524D\u3001\u53F3\u4E09\u6B63\u9130\uFF0C\u7559\u80CC\u5F8C",target:"\u5C0D\u624B\u8207\u5340\u5167\u6240\u6709\u6C99\u4E01",effect:"\u9078\u4E00\u5074\u7559\u4F5C\u7F3A\u53E3\uFF0C\u5674\u5176\u9918\u4E09\u500B\u6B63\u9130\u683C\uFF1B\u53EF\u53EA\u6E05\u6C99\u4E01\u3001\u523B\u610F\u7559\u4E0B\u4E0B\u4E00\u624B\u8981\u7528\u7684\u90A3\u689D\u3002",exampleIndex:0,options:[{direction:"\u5317",hitOffsets:[[-1,0],[0,-1],[1,0]]},{direction:"\u6771",hitOffsets:[[0,-1],[1,0],[0,1]]},{direction:"\u5357",hitOffsets:[[1,0],[0,1],[-1,0]]},{direction:"\u897F",hitOffsets:[[0,1],[-1,0],[0,-1]]}]}]};var Dm={cards:[{name:"\u9B5A\u9C57\u64CB\u706B",ids:[30],copies:1,head:"\u9B5A",tail:"\u706B",kind:"guard",shape:"\u81EA\u8EAB",maxRange:0,coveredMax:1,power:0,defense:2,target:"\u65BD\u6CD5\u8005",options:[{direction:"\u81EA\u8EAB",hitOffsets:[[0,0]]}],visual:"\u4E00\u7247\u9B5A\u9C57\u7FFB\u8D77\u4F86\uFF0C\u50CF\u710A\u63A5\u9762\u7F69\u3002"},{name:"\u6C34\u7246\u64CB\u6C34",ids:[31],copies:1,head:"\u6C34",tail:"\u6C34",kind:"guard",shape:"\u81EA\u8EAB",maxRange:0,coveredMax:1,power:0,defense:2,target:"\u65BD\u6CD5\u8005",options:[{direction:"\u81EA\u8EAB",hitOffsets:[[0,0]]}],visual:"\u9264\u5B50\u628A\u6574\u7247\u6C34\u7246\u62C9\u8D70\uFF0C\u65C5\u4EBA\u9084\u7AD9\u5728\u539F\u5730\u3002"},{name:"\u706B\u76FE\u8B77\u9B5A",ids:[32],copies:1,head:"\u706B",tail:"\u9B5A",kind:"guard",shape:"\u81EA\u8EAB",maxRange:0,coveredMax:1,power:0,defense:2,target:"\u65BD\u6CD5\u8005",options:[{direction:"\u81EA\u8EAB",hitOffsets:[[0,0]]}],visual:"\u5E73\u5E95\u934B\u71D2\u5F97\u901A\u7D05\uFF0C\u934B\u5E95\u5370\u8457\u4E00\u689D\u9B5A\u3002"}]};var Nm={word:"\u4E0B\u9B5A",tail:"\u9B5A"},Um=[[30,26,31,10,4],[11,20,22,24,28]];var K_=[...Lm.cards,...Dm.cards],j_=["\u9130\u683C\u4EE3\u541E\u63DB\u4F4D\uFF0F\u5403\u9B5A\u88DC 1","\u63A8\u9060 1","\u5B9A\u8EAB","\u6B63\u9762\u982D\u69CC","\u5FC5\u9000 1\uFF0C\u80CC\u5F8C\u9808\u7A7A","\u53EA\u6253\u7B2C\u4E8C\u5708","\u62C9\u8FD1 1","\u7FA4\u653B\uFF0B\u5B9A\u8EAB","\u53EA\u6253\u659C\u9130","\u8FD1\u5169\u683C\u63A8\u9060 1","\u6E05\u6C99\u4E01\u88DC 1","\u98DB\u5230\u4E2D\u9593\u7A7A\u683C","\u6B63\u5411\u63A8 1","\u547D\u4E2D\u88DC 1","\u4FDD\u7559\u80CC\u5F8C\u7F3A\u53E3"],Yt=K_.flatMap((n,e)=>n.ids.map(t=>({...n,id:t,n:e,word:n.name,r:n.maxRange,dmg:n.power,label:n.aim||"\u81EA\u8EAB\u76FE",effect:j_[e]||"\u76FE 2\uFF5C\u9632\u4E00\u6B21\uFF5C\u53EF\u7E8C\u63A5",kind:e>=15?"guard":e===0?"eat":n.coveredMax>1?"area":"single"}))),pa=Array.from({length:49},(n,e)=>e),Vi=(n,e)=>Math.abs(qt(n)-qt(e))+Math.abs(fn(n)-fn(e)),da=(n,e)=>Math.max(Math.abs(qt(n)-qt(e)),Math.abs(fn(n)-fn(e))),dn=["\u65C5\u4EBA","\u9EC3\u5E3D","\u80A5\u9B5A","\u9280\u6C99\u4E01","\u85CD\u6C99\u4E01"],ls=[0,2,1],jn=["\u5317 \u2191","\u6771 \u2192","\u5357 \u2193","\u897F \u2190"],Ls=[[0,-1],[1,0],[0,1],[-1,0]],ac=(n,e)=>n.u.findIndex(t=>t.hp&&t.pos===e),J_={word:"\u9EC3\u5E3D\u5544\u64CA",r:1,dmg:1,kind:"peck",label:"\u9130\u683C\u5544\u64CA"},rf=33,lc=100,cs=n=>Number.isInteger(n)&&n>=lc&&n<lc+33,Zt=n=>n===rf?J_:Yt[cs(n)?n-lc:n],of=n=>n.side===0&&n.winner===null&&n.combo.length>=2?n.combo.at(-1)+lc:null;function Fm(n=!1,e=Math.random){let t=Yt.map(r=>r.id),i=[[],[]];if(n){for(let r=0;r<2;r++)i[r]=Um[r].slice();for(let r of i.flat())t.splice(t.indexOf(r),1)}else{for(let r=t.length-1;r;r--){let o=Math.floor(e()*(r+1));[t[r],t[o]]=[t[o],t[r]]}for(let r=0;r<10;r++)i[r%2].push(t.shift())}let s=[32,42,16,17,18].map((r,o)=>{let a=[23,1,21,1,1][o];return{pos:r,hp:a,max:a,root:!1,guard:null}});return{demo:n,u:s,hands:i,lastPeck:-1,pile:t,spent:[],side:0,turn:1,passes:0,...Nm,winner:null,log:[],combo:[],moved:!1,last:null,echo:null}}function Ps(n,[e,t]){let i=qt(n)+e,s=fn(n)+t;return nf(i,s)}function Ds(n){let e=ls[n.side],t=n.u[e].pos;return{id:e,from:t,to:t,mode:"\u7559",path:[t]}}function Gi(n){if(n.winner!==null)return[];let e=Ds(n),t=[e],{id:i,from:s}=e;if(n.moved||n.u[i].root)return t;for(let r of pa){if(ac(n,r)!==-1)continue;let o=Vi(s,r);if(o===1&&t.push({id:i,from:s,to:r,mode:"\u8D70",path:[s,r]}),o===2&&i!==0){let a=pa.find(l=>Vi(l,s)===1&&Vi(l,r)===1&&(i===2||ac(n,l)<0));a!=null&&t.push({id:i,from:s,to:r,mode:i===2?"\u6E38":"\u8D70",path:[s,a,r]})}}return t}function ga(n,e){return!e||!Gi(n).some(t=>Bm(t,e))||e.mode==="\u7559"?!1:(n.u[e.id].pos=e.to,n.moved=!0,!0)}var Bm=(n,e)=>n.id===e.id&&n.from===e.from&&n.to===e.to&&n.mode===e.mode,ui=(n,e,t)=>t===e.id?e.to:n.u[t].pos,Mi=(n,e)=>!n.tail||Zt(e).head===n.tail;function af(n,e){return n.options.map((t,i)=>({dir:n.kind==="area"?i:-1,zone:t.hitOffsets.map(s=>Ps(e,s)).filter(s=>s>=0),landing:t.casterLanding?Ps(e,t.casterLanding):e,eaters:t.possibleEaterOffsets?.map(s=>Ps(e,s))}))}function Ns(n,e,t){if(!e||e.id!==ls[n.side]||n.winner!==null)return[];let i=e.to,s=n.side;if(s===2)return t===rf?[0,2].filter(h=>n.u[h].hp&&da(i,n.u[h].pos)===1).map(h=>{let f=n.u[h].pos;return{m:e,k:t,dir:-1,eater:-1,zone:[f],hits:[{i:h,start:f,dmg:1,move:f,blocked:!1}],heal:0,landing:i}}):[];if(cs(t)?s!==1||n.echo!==t:!n.hands[s].includes(t))return[];if(!Mi(n,t))return[];let r=Zt(t),o=ls[1-s],a=[],l=r.n,c=h=>h>=0&&!n.u.some((f,d)=>f.hp&&ui(n,e,d)===h),u=r.kind==="area"||!l?[o,3,4]:[o];for(let{zone:h,dir:f,landing:d,eaters:g}of af(r,i)){if(d!==i&&!c(d))continue;if(r.kind==="guard")return[{m:e,k:t,zone:h,dir:f,eater:-1,landing:d,hits:[],heal:0,guard:!0}];let _=u.filter(p=>n.u[p].hp&&h.includes(n.u[p].pos));if(!_.length)continue;let x=g?[e.id,3,4].filter(p=>n.u[p].hp&&g.includes(ui(n,e,p))&&!_.includes(p)):[-1];for(let p of x){let v=null,M=_.map(T=>{let C=n.u[T],P=C.pos,O=T===o&&!!C.guard,b=T>2?1:Math.max(0,r.power-(O?2:0)),S=P,L=!1,k="";if(T===o){if(l===0&&p>2)O?k="\u63DB\u4F4D":b<C.hp&&(S=n.u[p].pos,v={i:p,start:S,move:P});else if(l===2||l===7)O?k="\u5B9A\u8EAB":L=b<C.hp;else if([1,6,9,12].includes(l)&&!(l===9&&da(i,P)===3)){let G=l===6?-1:1,j=l===12?Ls[f]:[Math.sign(qt(P)-qt(i))*G,Math.sign(fn(P)-fn(i))*G],U=Ps(P,j);O?k=l===6?"\u62C9\u8FD1":"\u63A8\u9060":b<C.hp&&c(U)&&da(i,U)<=3&&(S=U)}}return{i:T,start:P,move:S,root:L,dmg:b,blocked:O,cancel:k}}),y=+(l===13||(l===0||l===10)&&_.some(T=>T>2));a.push({m:e,k:t,zone:h,dir:f,eater:p,landing:d,hits:M,heal:y,swap:v})}}return a}var $_=(n,e)=>(n.side===2?[rf]:n.echo!==null&&n.side===1?[n.echo,...n.hands[1]]:n.hands[n.side]).flatMap(t=>Ns(n,e,t)),lf=n=>Gi(n).flatMap(e=>$_(n,e));function sf(n,e){let t=qt(e)-qt(n),i=fn(e)-fn(n),s=t>0?"\u53F3":"\u5DE6",r=i>0?"\u4E0B":"\u4E0A";return t&&i?s+" 1 "+r+" 1":t||i?"\u5F80"+(t?s:r)+" "+Math.abs(t||i)+" \u683C":"\u539F\u5730"}function xa(n){return n.path.length===3&&qt(n.from)!==qt(n.to)&&fn(n.from)!==fn(n.to)&&qt(n.path[1])===qt(n.from)?(fn(n.to)>fn(n.from)?"\u4E0B":"\u4E0A")+" 1 "+(qt(n.to)>qt(n.from)?"\u53F3":"\u5DE6")+" 1":sf(n.from,n.to)}var _a=n=>n.mode==="\u7559"?"\u539F\u5730":(n.mode==="\u8D70"?"\u6B65\u884C":"\u6E38\u6CF3")+" \xB7 "+xa(n);function no(n,e){let t=Zt(e.k);return e.guard?n.u[e.m.id].guard?"\u53EA\u63A5\u5B57\uFF0C\u4E0D\u52A0\u5C64\u3001\u4E0D\u5EF6\u9577":"\u67B6\u76FE 2 \xB7 \u9632\u4E00\u6B21 \xB7 \u53EF\u7E8C\u63A5":(e.eater>=0?dn[e.eater]+"\u541E":e.dir>=0?jn[e.dir]+" ":"")+e.hits.map(s=>dn[s.i]+(s.blocked?" "+t.power+"\u2192"+s.dmg+" \u7834\u76FE"+(s.cancel?"\u30FB"+s.cancel+"\u53D6\u6D88":""):" \u2212"+s.dmg)+(s.dmg>=n.u[s.i].hp?" \u5012\u4E0B":s.root?" \u5B9A\u8EAB":e.swap?" \u4E92\u63DB":s.move!==s.start?" "+sf(s.start,s.move):"")).join("\u3001")+(e.landing!==e.m.to?" \u81EA\u8EAB"+sf(e.m.to,e.landing):"")+(e.heal?" \u56DE 1":"")}function Q_(n){if(n.pile.length||n.pile.push(...n.spent.splice(0)),!n.pile.length)return null;let e=n.pile.shift();return n.hands[n.side].push(e),e}function Om(n){n.u[2].hp?n.u[0].hp||(n.winner=1):n.winner=0}function zm(n,e){n.log.unshift(e),n.log.length=Math.min(n.log.length,6)}function km(n){n.winner===null&&(n.side=(n.side+1)%3,n.turn++,n.moved=!1,n.combo=[])}function io(n){let e=n.side,t=ls[e];if(n.winner!==null||e===2)return!1;let i=n.combo.length,s=n.echo;n.echo=of(n);let r=Q_(n),o=n.u[ls[1-e]],a=o.guard;o.guard=null,n.last={expired:a,side:e,count:i,card:r,combo:[...n.combo]};let l=dn[t]+(i?" \xB7 "+i+" \u5F35":" \xB7 \u4E0D\u51FA\u724C")+"\uFF0C\u7D50\u675F\u56DE\u5408 \xB7 "+(r===null?"\u7121\u724C\u53EF\u62BD":"\u62BD 1 \u5F35\u300C"+Yt[r].word+"\u300D");return n.echo!==null&&(l+=" \xB7 \u80A5\u9B5A\u5B78\u6703\u4E86\u300C"+Zt(n.echo).word+"\u300D"),s!==null&&(l+=" \xB7 \u84B8\u993E\u5DF2\u5230\u671F"),!i&&++n.passes>=2&&(n.tail="",n.passes=0,l+=" \xB7 \u81EA\u7531\u63A5\u5B57"),a&&(l+=" \xB7 \u8B77\u76FE\u5230\u671F"),n.u[t].root=!1,zm(n,l),km(n),!0}function cc(n,e,t){if(!e||!Gi(n).some(o=>Bm(o,e)))return!1;let i=n.side,s=n.u[e.id];if(!t&&i===0||t&&(t=Ns(n,e,t.k).find(o=>o.dir===t.dir&&o.eater===t.eater&&o.hits.map(a=>a.i).join()===t.hits.map(a=>a.i).join()),!t)||e.mode!=="\u7559"&&!ga(n,e))return!1;if(!t&&i===1)return io(n);let r=dn[e.id]+" \xB7 "+_a(e)+" \xB7 ";if(t){let o=Zt(t.k);r+=(cs(t.k)?"\u84B8\u993E\u30FB":"")+o.word+" "+no(n,t);for(let a of t.hits){let l=n.u[a.i];l.hp=Math.max(0,l.hp-a.dmg),l.pos=a.move,a.blocked&&(l.guard=null),a.root&&(l.root=!0)}s.pos=t.landing,t.swap&&(n.u[t.swap.i].pos=t.swap.move),t.guard&&(s.guard??=o.word),s.hp=Math.min(s.max,s.hp+t.heal),i===2?n.lastPeck=t.hits[0].i:(n.word=o.word,n.tail=o.tail,n.passes=0,cs(t.k)?n.echo=null:n.spent.push(n.hands[i].splice(n.hands[i].indexOf(t.k),1)[0]),n.combo.push(t.k))}else r+="\u9760\u8FD1\u89C0\u671B";if(Om(n),n.winner===null&&n.turn>=24&&i===2){for(let o of[n.u[0],n.u[2]])o.hp=Math.max(0,o.hp-1);r+=" \xB7 \u6DF1\u58D3\u96D9\u65B9 \u22121",Om(n)}return n.winner!==null&&(n.echo=null),zm(n,r),i===2&&km(n),!0}function Vm(n){let e=lf(n);if(n.side===2){let o=c=>(c.hits[0].i===n.lastPeck?1e3:0)+Vi(n.u[1].pos,c.hits[0].start)*20+c.hits[0].i*2+c.m.path.length,a=e.sort((c,u)=>o(c)-o(u))[0];if(a)return{m:a.m,a};let l=[0,2].sort((c,u)=>Vi(n.u[1].pos,n.u[c].pos)-Vi(n.u[1].pos,n.u[u].pos))[0];return{m:Gi(n).sort((c,u)=>Vi(c.to,n.u[l].pos)-Vi(u.to,n.u[l].pos))[0],a:null}}let t=n.u[ls[1-n.side]],i=n.u[ls[n.side]],s=null,r=-1/0;for(let o of e){let a=o.guard?i.guard?0:19:o.hits.reduce((l,c)=>l+(c.i>2?3:c.dmg*10+(c.dmg>=t.hp?100:0)+(c.root?5:0)+(c.blocked?8:0)),0);a+=(o.heal&&i.hp<i.max?6:0)+(cs(o.k)?1:0)-o.m.path.length*.45,a-=n.hands[1-n.side].filter(l=>Yt[l].head===Zt(o.k).tail).length*.25,a>r&&(r=a,s={m:o.m,a:o})}return s||{m:Gi(n).sort((o,a)=>Vi(o.to,t.pos)-Vi(a.to,t.pos))[0],a:null}}var Gm=n=>({step:!0,dir:n}),cf=n=>({k:n.k,dir:n.dir,eater:n.eater,ids:n.hits.map(e=>e.i)}),Hm=n=>n.step?jn[n.dir]+" \u4E00\u683C":Yt[n.k].kind==="guard"?"\u81EA\u5DF1":(n.dir>=0?jn[n.dir]+" ":n.eater>=0?dn[n.eater]+"\u541E":"")+n.ids.map(e=>dn[e]).join("\u3001");function uf(n,e){return e.step?Gi(n).find(t=>t.to===Ps(n.u[0].pos,Ls[e.dir])):Ns(n,Ds(n),e.k).find(t=>t.dir===e.dir&&t.eater===e.eater&&t.hits.map(i=>i.i).join()===e.ids.join())}function e1(n,e){return e.step?n.u[0].root?"\u5B9A\u8EAB\u4E0D\u80FD\u8D70":n.moved?"\u53EA\u80FD\u8D70\u4E00\u6B21":"\u843D\u9EDE\u88AB\u5360\u6216\u8D85\u754C":n.hands[0].includes(e.k)?Mi(n,e.k)?e.ids.some(t=>!n.u[t].hp)||e.eater>=0&&!n.u[e.eater].hp?"\u76EE\u6A19\u5DF2\u96E2\u5834":"\u7BC4\u570D\u3001\u843D\u9EDE\u6216\u76EE\u6A19\u6539\u8B8A":"\u9808\u63A5\u300C"+n.tail+"\u300D":"\u5DF2\u4F7F\u7528\u6B64\u724C"}function hf(n,e){if(n.side||n.winner!==null)throw Error("not a traveller turn");let t=structuredClone(n),i=[],s="",r=0;for(let l of e){let c=structuredClone(t);if(s){i.push({q:l,before:c,wait:!0,detail:"\u7B49\u524D\u6B65\u4FEE\u6B63"});continue}if(t.winner!==null){i.push({q:l,before:c,skip:!0,detail:"\u81F4\u6B7B\u7565\u904E"});continue}let u=uf(t,l);if(!u){s=e1(t,l),i.push({q:l,before:c,error:s,detail:s});continue}let h=l.step?xa(u):no(t,u);if(!(l.step?ga(t,u):cc(t,u.m,u)))throw Error("preview mismatch");i.push({q:l,before:c,a:u,detail:h}),r++}let o=structuredClone(t);!s&&o.winner===null&&io(o);let a=s?null:of(t);return{rows:i,s:t,error:s,active:r,end:o,risk:a,lastCard:i.findLastIndex(l=>!l.q.step&&l.a)}}function Wm(n,e){let t=hf(n,e);return t.error?null:{...t,index:0}}var va=n=>document.getElementById(n),t1={\u9B5A:"fishCard",\u6C34:"waterCard",\u706B:"fireCard"};function n1({q:n,a:e,error:t,wait:i,skip:s,before:r}){if(!e)return t||(i?"\u7B49\u524D\u6B65\u4FEE\u6B63":s?"\u64CA\u5012\u5373\u505C":"");if(n.step)return"\u4E0D\u8017\u724C";if(e.guard)return r.u[0].guard?"\u53EA\u63A5\u5B57":"\u76FE 2";let o=e.hits[0];return(o.blocked?"\u7834\u76FE ":"")+"\u2212"+o.dmg+(e.hits.length>1?" \u7B49 "+e.hits.length+" \u76EE\u6A19":o.root?" \u5B9A\u8EAB":e.swap?" \u63DB\u4F4D":e.landing!==e.m.to?" \u81EA\u79FB":o.move!==o.start?" \u4F4D\u79FB":e.heal?" \u56DE\u5FA9 1":"")}function qm(n,e,t){let i=e||n;if(!i)return"";let{rows:s,risk:r,lastCard:o}=i,a=e?.index??0,l=!!e,c=s.slice(a).map((u,h)=>{let f=a+h,{q:d,error:g,wait:_,skip:x}=u,p=l&&!h,v=r!==null&&f===o?"<em>\u84B8\u993E</em>":"",M=d.step?"\u79FB\u52D5":Yt[d.k].word,y=(T,C,P)=>'<button id="'+T+f+'" aria-label="'+M+C+'" '+(P?"disabled":"")+">"+C+"</button>";return'<div data-slot="'+f+'" data-token="'+(d.step?"move":d.k)+'" class="entry '+(d.step?"stride":t1[Yt[d.k].head])+(g?" invalid":_||x?" inactive":"")+(p?" glowing":"")+(t===f?" editing":"")+'"><button id="edit'+f+'" class="mini" '+(l||_||x?"disabled":"")+"><b>"+(f+1)+" "+M+"</b><span>"+Hm(d)+"</span><small>"+n1(u)+"</small>"+v+"</button>"+(l?"":'<div class="sort">'+y("left","\u524D",f===0)+y("right","\u5F8C",f===s.length-1)+y("remove","\xD7",!1)+"</div>")+"</div>"}).join("");return'<div id="dock" class="'+(l?"locked":"")+'"><button id="dockPrev" hidden aria-label="\u5F80\u524D\u770B\u5361\u69FD">\u2039</button><div id="orders">'+(c||'<div id="emptyDock"><b>\u9023\u62DB\u5361\u69FD</b>\u3000\u5C1A\u672A\u6392\u6B65</div>')+'</div><button id="dockNext" hidden aria-label="\u5F80\u5F8C\u770B\u5361\u69FD">\u203A</button></div>'}function uc(n){let e=va("orders");if(!e)return;let t=va("dockPrev"),i=va("dockNext");t.hidden=i.hidden=!0,e.scrollWidth>e.clientWidth+1&&(t.hidden=i.hidden=!1);let s=()=>e.children[1]?.offsetLeft-e.firstElementChild.offsetLeft||e.clientWidth;if(t.onclick=()=>e.scrollLeft-=s(),i.onclick=()=>e.scrollLeft+=s(),e.onwheel=r=>{e.scrollWidth<=e.clientWidth||(r.preventDefault(),e.scrollLeft+=r.deltaX||r.deltaY)},n===-1)e.scrollLeft=e.scrollWidth;else if(n>=0){let r=va("edit"+n)?.parentElement;r&&(e.scrollLeft=Math.max(0,r.offsetLeft-(e.clientWidth-r.offsetWidth)/2))}}var Xm=n=>n<=0?0:n>=1?1:n*n*(3-2*n);function i1(n,e){let t=e?Xm((n-.12)/.46):0;return{lift:e?1-t:Xm((n+.46)/.38),fade:t}}function Ym(n){if(!n)return;let e=va("orders"),t=e?.firstElementChild;if(!t)return;let{lift:i,fade:s}=i1(n.stepping?n.t-.13:n.t,n.collect);if(t.classList.toggle("impact",!n.collect&&!n.stepping&&Math.abs(n.t-n.impact)<.18),t.style.setProperty("--lift",i),!n.collect)return;t.style.opacity=1-s,t.style.transform="translateY("+(s*32-10)+"%) scale("+(1-.24*s)+")";let r=t.nextElementSibling?t.nextElementSibling.offsetLeft-t.offsetLeft:0;for(let o=t.nextElementSibling;o;o=o.nextElementSibling)o.style.transform="translateX("+-s*r+"px)"}function ff(n,e,t=-1){let i=Yt[e],s=Ds(n);if(!i||n.side||!n.hands[0].includes(e))return null;let r=Ns(n,s,e),o=af(i,s.to),a=new Map,l=new Map,c=[...new Set(r.map(v=>v.eater).filter(v=>v>=0))],u=i.kind==="eat"&&t<0&&c.length>1,h=t>=0?t:c.length===1?c[0]:-1,f=[0,3,4].filter(v=>n.u[v].hp&&(h<0||v===h)).map(v=>ui(n,s,v)),d=[...new Set(o.filter(v=>!v.eaters||v.eaters.some(M=>f.includes(M))).flatMap(v=>v.zone))],g=i.kind==="area";for(let v of r){if(v.guard)a.set(s.to,v);else if(u)a.set(ui(n,s,v.eater),v.eater);else if(h<0||v.eater===h)for(let M of v.hits)a.set(M.start,v);if(g)for(let M of v.zone)l.has(M)||l.set(M,[]),l.get(M).push(v)}let _=o.some(v=>v.landing!==s.to&&(v.landing<0||ac(n,v.landing)>=0)&&v.zone.some(M=>[2,3,4].some(y=>n.u[y].hp&&n.u[y].pos===M&&(g||y===2)))),x=Mi(n,e)?r.length?i.kind==="guard"?n.u[0].guard?"\u4E0D\u758A\u52A0\u3001\u4E0D\u5EF6\u9577":"\u81EA\u5DF1 \xB7 \u64CB\u4E00\u6B21":u?"\u8AB0\u541E\uFF1F":h>=0?dn[h]+"\u7684\u7375\u7269":"\u53EF\u547D\u4E2D":_?i.n===4?"\u80CC\u5F8C\u7121\u7A7A\u683C\uFF0C\u4E0D\u80FD\u5F8C\u9000":"\u81EA\u8EAB\u843D\u9EDE\u53D7\u963B":"\u6B64\u8655\u7121\u76EE\u6A19":"\u9808\u63A5\u300C"+n.tail+"\u300D",p=new Map;for(let[v,M]of l)p.set(v,s1(M,s.to,v));return{areas:p,m:s,k:e,choice:null,eater:h,map:a,reach:d,zone:g&&r.length?r[0].zone:[],name:i.word,shape:i.label,sample:g?r.length?"\u7BC4\u570D "+jn[r[0].dir]:"\u50C5\u986F\u793A\u5E7E\u4F55\u5C04\u7A0B":i.effect,reason:x,ok:!!r.length,legal:r,zones:l,choose:u}}function hc(n,e){return e<=-10?n.legal.find(t=>t.dir===-10-e):Yt[n.k].kind==="area"?n.areas.get(e)?.direct:n.map.get(e)}function s1(n,e,t){let i=o=>Ls[o.dir][0]*(qt(t)-qt(e))+Ls[o.dir][1]*(fn(t)-fn(e)),s=n.slice().sort((o,a)=>i(a)-i(o)||o.dir-a.dir),r=new Set(s.map(({dir:o,zone:a,...l})=>JSON.stringify(l)));return{list:s,direct:r.size===1?s[0]:void 0}}function Zm(n,e){let t={ArrowLeft:-1,KeyA:-1,ArrowRight:1,KeyD:1,ArrowUp:-7,KeyW:-7,ArrowDown:7,KeyS:7}[e];return n.find(i=>i.to-i.from===t)}var Km=(n,e)=>n?n.placed?1:Math.max(0,Math.min(1,n.t/(e?n.travel-.91:n.travel))):0;var fc=n=>Math.min(1,Math.max(0,n));function jm({g:n,m:e,choice:t,job:i},s,r,o){let a=!!i&&!!t&&s>=0&&e.id!==1,l=a?fc(s):-1,c=[],u=n.last;if(u?.expired){let h=u.side+"-"+(n.turn-(n.side===0?1:0));o.key!==h&&(o.key=h,o.since=r),r-o.since<.42&&c.push({cell:n.u[u.side===0?2:0].pos,word:u.expired,state:"expire",progress:fc((r-o.since)/.42)})}else o.key=null;for(let h of[0,2]){let f=n.u[h].guard,d=i&&h===e.id&&i.t>=i.travel?e.to:n.u[h].pos;if(f){let g=a&&l>=.59&&t.hits.some(x=>x.i===h&&x.blocked),_=g?(l-.59)*i.fx:0;(!g||_<.32)&&c.push({word:f,cell:d,state:g?"block":"hold",progress:g?fc(_/.32):1})}else a&&e.id===h&&t.guard&&c.push({word:Zt(t.k).word,cell:d,state:l<.59?"raise":"hold",progress:fc((l-.31)/.28)})}return{word:a?Zt(t.k).word:"",f:l,origin:a?e.to:-1,zone:a?t.zone:[],hits:a?t.hits.map(({start:h,move:f,dmg:d,blocked:g})=>({start:h,move:f,dmg:d,blocked:g})):[],eater:a&&t.eater>=0?ui(n,e,t.eater):-1,guards:c,t:r}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var B0=0,id=1,z0=2;var gl=1,k0=2,Vo=3,Ei=0,vn=1,wn=2,ji=0,vr=1,xl=2,sd=3,rd=4,V0=5,Gs=100,G0=101,H0=102,W0=103,X0=104,q0=200,Y0=201,Z0=202,K0=203,Vc=204,Gc=205,j0=206,J0=207,$0=208,Q0=209,eg=210,tg=211,ng=212,ig=213,sg=214,fu=0,du=1,pu=2,yr=3,mu=4,gu=5,xu=6,_u=7,od=0,rg=1,og=2,Ri=0,ad=1,ld=2,cd=3,ud=4,hd=5,fd=6,dd=7,Gf="attached",ag="detached",pd=300,Ks=301,Lr=302,vu=303,yu=304,_l=306,Wi=1e3,di=1001,Mo=1002,Xt=1003,Mu=1004;var Dr=1005;var Bt=1006,Go=1007;var ii=1008;var Vn=1009,md=1010,gd=1011,Ho=1012,bu=1013,Ii=1014,si=1015,Ji=1016,Su=1017,wu=1018,Wo=1020,xd=35902,_d=35899,vd=1021,yd=1022,ri=1023,Xi=1026,js=1027,Tu=1028,Au=1029,Nr=1030,Eu=1031;var Cu=1033,vl=33776,yl=33777,Ml=33778,bl=33779,Ru=35840,Iu=35841,Pu=35842,Lu=35843,Du=36196,Nu=37492,Uu=37496,Ou=37488,Fu=37489,Bu=37490,zu=37491,ku=37808,Vu=37809,Gu=37810,Hu=37811,Wu=37812,Xu=37813,qu=37814,Yu=37815,Zu=37816,Ku=37817,ju=37818,Ju=37819,$u=37820,Qu=37821,eh=36492,th=36494,nh=36495,ih=36283,sh=36284,rh=36285,oh=36286;var Mr=2300,br=2301,kc=2302,Hf=2400,Wf=2401,Xf=2402,lg=2500;var Md=0,Sl=1,Xo=2,cg=3200;var bd=0,ug=1,bs="",sn="srgb",xn="srgb-linear",La="linear",pt="srgb";var xr=7680;var qf=519,hg=512,fg=513,dg=514,ah=515,pg=516,mg=517,lh=518,gg=519,Hc=35044,ch=35048;var Sd="300 es",Ai=2e3,Da=2001;function wd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function r1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xg(){let n=bo("canvas");return n.style.display="block",n}var Jm={},So=null;function Na(...n){let e="THREE."+n.shift();So?So("log",e,...n):console.log(e,...n)}function ze(...n){let e="THREE."+n.shift();So?So("warn",e,...n):console.warn(e,...n)}function We(...n){let e="THREE."+n.shift();So?So("error",e,...n):console.error(e,...n)}function wo(...n){let e=n.join(" ");e in Jm||(Jm[e]=!0,ze(...n))}function _g(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$m=1234567,Ca=Math.PI/180,Sr=180/Math.PI;function pi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Td(n,e){return(n%e+e)%e}function o1(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function a1(n,e,t){return n!==e?(t-n)/(e-n):0}function Ra(n,e,t){return(1-t)*n+t*e}function l1(n,e,t,i){return Ra(n,e,1-Math.exp(-t*i))}function c1(n,e=1){return e-Math.abs(Td(n,e*2)-e)}function u1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function h1(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function f1(n,e){return n+Math.floor(Math.random()*(e-n+1))}function d1(n,e){return n+Math.random()*(e-n)}function p1(n){return n*(.5-Math.random())}function m1(n){n!==void 0&&($m=n);let e=$m+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function g1(n){return n*Ca}function x1(n){return n*Sr}function _1(n){return(n&n-1)===0&&n!==0}function v1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function y1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function M1(n,e,t,i,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+i)/2),u=o((e+i)/2),h=r((e-i)/2),f=o((e-i)/2),d=r((i-e)/2),g=o((i-e)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*u,a*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ti(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ad={DEG2RAD:Ca,RAD2DEG:Sr,generateUUID:pi,clamp:et,euclideanModulo:Td,mapLinear:o1,inverseLerp:a1,lerp:Ra,damp:l1,pingpong:c1,smoothstep:u1,smootherstep:h1,randInt:f1,randFloat:d1,randFloatSpread:p1,seededRandom:m1,degToRad:g1,radToDeg:x1,isPowerOfTwo:_1,ceilPowerOfTwo:v1,floorPowerOfTwo:y1,setQuaternionFromProperEuler:M1,normalize:yt,denormalize:Ti},Ee=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*s+e.x,this.y=r*s+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a<=0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a>=1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(h!==_||l!==f||c!==d||u!==g){let x=l*f+c*d+u*g+h*_;x<0&&(f=-f,d=-d,g=-g,_=-_,x=-x);let p=1-a;if(x<.9995){let v=Math.acos(x),M=Math.sin(v);p=Math.sin(p*v)/M,a=Math.sin(a*v)/M,l=l*p+f*a,c=c*p+d*a,u=u*p+g*a,h=h*p+_*a}else{l=l*p+f*a,c=c*p+d*a,u=u*p+g*a,h=h*p+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let i=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*i),u=2*(a*t-r*s),h=2*(r*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return df.copy(this).projectOnVector(e),this.sub(df)}reflect(e){return this.sub(df.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},df=new F,Qm=new On,Je=class n{constructor(e,t,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c)}set(e,t,i,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],g=i[8],_=s[0],x=s[3],p=s[6],v=s[1],M=s[4],y=s[7],T=s[2],C=s[5],P=s[8];return r[0]=o*_+a*v+l*T,r[3]=o*x+a*M+l*C,r[6]=o*p+a*y+l*P,r[1]=c*_+u*v+h*T,r[4]=c*x+u*M+h*C,r[7]=c*p+u*y+h*P,r[2]=f*_+d*v+g*T,r[5]=f*x+d*M+g*C,r[8]=f*p+d*y+g*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=t*h+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=h*_,e[1]=(s*c-u*i)*_,e[2]=(a*i-s*o)*_,e[3]=f*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pf.makeScale(e,t)),this}rotate(e){return this.premultiply(pf.makeRotation(-e)),this}translate(e,t){return this.premultiply(pf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pf=new Je,e0=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),t0=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b1(){let n={enabled:!0,workingColorSpace:xn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=yo(s.r),s.g=yo(s.g),s.b=yo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return wo("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return wo("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[xn]:{primaries:e,whitePoint:i,transfer:La,toXYZ:e0,fromXYZ:t0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:e,whitePoint:i,transfer:pt,toXYZ:e0,fromXYZ:t0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),n}var st=b1();function gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function yo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ro,Wc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ro===void 0&&(ro=bo("canvas")),ro.width=e.width,ro.height=e.height;let s=ro.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ro}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gs(t[i]/255)*255):t[i]=gs(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},S1=0,To=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mf(s[o].image)):r.push(mf(s[o]))}else r=mf(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function mf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var w1=0,gf=new F,rn=class n extends xs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=di,s=di,r=Bt,o=ii,a=ri,l=Vn,c=n.DEFAULT_ANISOTROPY,u=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=pi(),this.name="",this.source=new To(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gf).x}get height(){return this.source.getSize(gf).y}get depth(){return this.source.getSize(gf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=pd;rn.DEFAULT_ANISOTROPY=1;var Rt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],_=l[2],x=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,T=(p+1)/2,C=(u+f)/4,P=(h+_)/4,O=(g+x)/4;return M>y&&M>T?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=C/i,r=P/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=C/s,r=O/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=P/r,s=O/r),this.set(i,s,r,t),this}let v=Math.sqrt((x-g)*(x-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(x-g)/v,this.y=(h-_)/v,this.z=(f-u)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xc=class extends xs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new rn(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new To(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Xc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ua=class extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qc=class extends rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dc.copy(i.boundingBox)),dc.applyMatrix4(e.matrixWorld),this.union(dc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),pc.subVectors(this.max,ya),oo.subVectors(e.a,ya),ao.subVectors(e.b,ya),lo.subVectors(e.c,ya),Us.subVectors(ao,oo),Os.subVectors(lo,ao),dr.subVectors(oo,lo);let t=[0,-Us.z,Us.y,0,-Os.z,Os.y,0,-dr.z,dr.y,Us.z,0,-Us.x,Os.z,0,-Os.x,dr.z,0,-dr.x,-Us.y,Us.x,0,-Os.y,Os.x,0,-dr.y,dr.x,0];return!xf(t,oo,ao,lo,pc)||(t=[1,0,0,0,1,0,0,0,1],!xf(t,oo,ao,lo,pc))?!1:(mc.crossVectors(Us,Os),t=[mc.x,mc.y,mc.z],xf(t,oo,ao,lo,pc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},us=[new F,new F,new F,new F,new F,new F,new F,new F],bi=new F,dc=new Qn,oo=new F,ao=new F,lo=new F,Us=new F,Os=new F,dr=new F,ya=new F,pc=new F,mc=new F,pr=new F;function xf(n,e,t,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){pr.fromArray(n,r);let a=s.x*Math.abs(pr.x)+s.y*Math.abs(pr.y)+s.z*Math.abs(pr.z),l=e.dot(pr),c=t.dot(pr),u=i.dot(pr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var T1=new Qn,Ma=new F,_f=new F,Fn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):T1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ma,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_f.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(_f)),this.expandByPoint(Ma.copy(e.center).sub(_f))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hs=new F,vf=new F,gc=new F,Fs=new F,yf=new F,xc=new F,Mf=new F,Hs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hs.copy(this.origin).addScaledVector(this.direction,t),hs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){vf.copy(e).add(t).multiplyScalar(.5),gc.copy(t).sub(e).normalize(),Fs.copy(this.origin).sub(vf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(gc),a=Fs.dot(this.direction),l=-Fs.dot(gc),c=Fs.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(vf).addScaledVector(gc,f),d}intersectSphere(e,t){hs.subVectors(e.center,this.origin);let i=hs.dot(this.direction),s=hs.dot(hs)-i*i,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,hs)!==null}intersectTriangle(e,t,i,s,r){yf.subVectors(t,e),xc.subVectors(i,e),Mf.crossVectors(yf,xc);let o=this.direction.dot(Mf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fs.subVectors(this.origin,e);let l=a*this.direction.dot(xc.crossVectors(Fs,xc));if(l<0)return null;let c=a*this.direction.dot(yf.cross(Fs));if(c<0||l+c>o)return null;let u=-a*Fs.dot(Mf);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class n{constructor(e,t,i,s,r,o,a,l,c,u,h,f,d,g,_,x){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,o,a,l,c,u,h,f,d,g,_,x)}set(e,t,i,s,r,o,a,l,c,u,h,f,d,g,_,x){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,s=1/co.setFromMatrixColumn(e,0).length(),r=1/co.setFromMatrixColumn(e,1).length(),o=1/co.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,_=c*h;t[0]=f-_*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,_=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=_-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(A1,e,E1)}lookAt(e,t,i){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Bs.crossVectors(i,Jn),Bs.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Bs.crossVectors(i,Jn)),Bs.normalize(),_c.crossVectors(Jn,Bs),s[0]=Bs.x,s[4]=_c.x,s[8]=Jn.x,s[1]=Bs.y,s[5]=_c.y,s[9]=Jn.y,s[2]=Bs.z,s[6]=_c.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],g=i[2],_=i[6],x=i[10],p=i[14],v=i[3],M=i[7],y=i[11],T=i[15],C=s[0],P=s[4],O=s[8],b=s[12],S=s[1],L=s[5],k=s[9],G=s[13],j=s[2],U=s[6],Y=s[10],Z=s[14],ce=s[3],pe=s[7],Ae=s[11],ge=s[15];return r[0]=o*C+a*S+l*j+c*ce,r[4]=o*P+a*L+l*U+c*pe,r[8]=o*O+a*k+l*Y+c*Ae,r[12]=o*b+a*G+l*Z+c*ge,r[1]=u*C+h*S+f*j+d*ce,r[5]=u*P+h*L+f*U+d*pe,r[9]=u*O+h*k+f*Y+d*Ae,r[13]=u*b+h*G+f*Z+d*ge,r[2]=g*C+_*S+x*j+p*ce,r[6]=g*P+_*L+x*U+p*pe,r[10]=g*O+_*k+x*Y+p*Ae,r[14]=g*b+_*G+x*Z+p*ge,r[3]=v*C+M*S+y*j+T*ce,r[7]=v*P+M*L+y*U+T*pe,r[11]=v*O+M*k+y*Y+T*Ae,r[15]=v*b+M*G+y*Z+T*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],_=e[7],x=e[11],p=e[15],v=l*d-c*f,M=a*d-c*h,y=a*f-l*h,T=o*d-c*u,C=o*f-l*u,P=o*h-a*u;return t*(_*v-x*M+p*y)-i*(g*v-x*T+p*C)+s*(g*M-_*T+p*P)-r*(g*y-_*C+x*P)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],_=e[13],x=e[14],p=e[15],v=h*x*c-_*f*c+_*l*d-a*x*d-h*l*p+a*f*p,M=g*f*c-u*x*c-g*l*d+o*x*d+u*l*p-o*f*p,y=u*_*c-g*h*c+g*a*d-o*_*d-u*a*p+o*h*p,T=g*h*l-u*_*l-g*a*f+o*_*f+u*a*x-o*h*x,C=t*v+i*M+s*y+r*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return e[0]=v*P,e[1]=(_*f*r-h*x*r-_*s*d+i*x*d+h*s*p-i*f*p)*P,e[2]=(a*x*r-_*l*r+_*s*c-i*x*c-a*s*p+i*l*p)*P,e[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*d-i*l*d)*P,e[4]=M*P,e[5]=(u*x*r-g*f*r+g*s*d-t*x*d-u*s*p+t*f*p)*P,e[6]=(g*l*r-o*x*r-g*s*c+t*x*c+o*s*p-t*l*p)*P,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*d+t*l*d)*P,e[8]=y*P,e[9]=(g*h*r-u*_*r-g*i*d+t*_*d+u*i*p-t*h*p)*P,e[10]=(o*_*r-g*a*r+g*i*c-t*_*c-o*i*p+t*a*p)*P,e[11]=(u*a*r-o*h*r-u*i*c+t*h*c+o*i*d-t*a*d)*P,e[12]=T*P,e[13]=(u*_*s-g*h*s+g*i*f-t*_*f-u*i*x+t*h*x)*P,e[14]=(g*a*s-o*_*s-g*i*l+t*_*l+o*i*x-t*a*x)*P,e[15]=(o*h*s-u*a*s+u*i*l-t*h*l-o*i*f+t*a*f)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,o){return this.set(1,i,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,_=o*u,x=o*h,p=a*h,v=l*c,M=l*u,y=l*h,T=i.x,C=i.y,P=i.z;return s[0]=(1-(_+p))*T,s[1]=(d+y)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(d-y)*C,s[5]=(1-(f+p))*C,s[6]=(x+v)*C,s[7]=0,s[8]=(g+M)*P,s[9]=(x-v)*P,s[10]=(1-(f+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;if(e.x=s[12],e.y=s[13],e.z=s[14],this.determinant()===0)return i.set(1,1,1),t.identity(),this;let r=co.set(s[0],s[1],s[2]).length(),o=co.set(s[4],s[5],s[6]).length(),a=co.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),Si.copy(this);let c=1/r,u=1/o,h=1/a;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=h,Si.elements[9]*=h,Si.elements[10]*=h,t.setFromRotationMatrix(Si),i.x=r,i.y=o,i.z=a,this}makePerspective(e,t,i,s,r,o,a=Ai,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Ai)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Da)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,o,a=Ai,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Ai)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===Da)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},co=new F,Si=new Ze,A1=new F(0,0,0),E1=new F(1,1,1),Bs=new F,_c=new F,Jn=new F,n0=new Ze,i0=new On,ei=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return n0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(n0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return i0.setFromEuler(this),this.setFromQuaternion(i0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},C1=0,s0=new F,uo=new On,fs=new Ze,vc=new F,ba=new F,R1=new F,I1=new On,r0=new F(1,0,0),o0=new F(0,1,0),a0=new F(0,0,1),l0={type:"added"},P1={type:"removed"},ho={type:"childadded",child:null},bf={type:"childremoved",child:null},Ut=class n extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new ei,i=new On,s=new F(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Je}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.multiply(uo),this}rotateOnWorldAxis(e,t){return uo.setFromAxisAngle(e,t),this.quaternion.premultiply(uo),this}rotateX(e){return this.rotateOnAxis(r0,e)}rotateY(e){return this.rotateOnAxis(o0,e)}rotateZ(e){return this.rotateOnAxis(a0,e)}translateOnAxis(e,t){return s0.copy(e).applyQuaternion(this.quaternion),this.position.add(s0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(r0,e)}translateY(e){return this.translateOnAxis(o0,e)}translateZ(e){return this.translateOnAxis(a0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vc.copy(e):vc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(ba,vc,this.up):fs.lookAt(vc,ba,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),uo.setFromRotationMatrix(fs),this.quaternion.premultiply(uo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(l0),ho.child=e,this.dispatchEvent(ho),ho.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(P1),bf.child=e,this.dispatchEvent(bf),bf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(l0),ho.child=e,this.dispatchEvent(ho),ho.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,e,R1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,I1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new F(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=new F,ds=new F,Sf=new F,ps=new F,fo=new F,po=new F,c0=new F,wf=new F,Tf=new F,Af=new F,Ef=new Rt,Cf=new Rt,Rf=new Rt,Vs=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),wi.subVectors(e,t),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){wi.subVectors(s,t),ds.subVectors(i,t),Sf.subVectors(e,t);let o=wi.dot(wi),a=wi.dot(ds),l=wi.dot(Sf),c=ds.dot(ds),u=ds.dot(Sf),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,i,s,r,o,a,l){return this.getBarycoord(e,t,i,s,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(o,ps.y),l.addScaledVector(a,ps.z),l)}static getInterpolatedAttribute(e,t,i,s,r,o){return Ef.setScalar(0),Cf.setScalar(0),Rf.setScalar(0),Ef.fromBufferAttribute(e,t),Cf.fromBufferAttribute(e,i),Rf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ef,r.x),o.addScaledVector(Cf,r.y),o.addScaledVector(Rf,r.z),o}static isFrontFacing(e,t,i,s){return wi.subVectors(i,t),ds.subVectors(e,t),wi.cross(ds).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),wi.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,o,a;fo.subVectors(s,i),po.subVectors(r,i),wf.subVectors(e,i);let l=fo.dot(wf),c=po.dot(wf);if(l<=0&&c<=0)return t.copy(i);Tf.subVectors(e,s);let u=fo.dot(Tf),h=po.dot(Tf);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(fo,o);Af.subVectors(e,r);let d=fo.dot(Af),g=po.dot(Af);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(po,a);let x=u*g-d*h;if(x<=0&&h-u>=0&&d-g>=0)return c0.subVectors(r,s),a=(h-u)/(h-u+(d-g)),t.copy(s).addScaledVector(c0,a);let p=1/(x+_+f);return o=_*p,a=f*p,t.copy(i).addScaledVector(fo,o).addScaledVector(po,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},yc={h:0,s:0,l:0};function If(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=Td(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=If(o,r,e+1/3),this.g=If(o,r,e),this.b=If(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=sn){function i(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let i=vg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=yo(e.r),this.g=yo(e.g),this.b=yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return st.workingToColorSpace(Sn.copy(this),e),Math.round(et(Sn.r*255,0,255))*65536+Math.round(et(Sn.g*255,0,255))*256+Math.round(et(Sn.b*255,0,255))}getHexString(e=sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Sn.copy(this),t);let i=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=sn){st.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,i=Sn.g,s=Sn.b;return e!==sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(zs),this.setHSL(zs.h+e,zs.s+t,zs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zs),e.getHSL(yc);let i=Ra(zs.h,yc.h,t),s=Ra(zs.s,yc.s,t),r=Ra(zs.l,yc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Xe;Xe.NAMES=vg;var L1=0,Bn=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=vr,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Gc,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xr,this.stencilZFail=xr,this.stencilZPass=xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vc&&(i.blendSrc=this.blendSrc),this.blendDst!==Gc&&(i.blendDst=this.blendDst),this.blendEquation!==Gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==xr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==xr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},It=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new F,Mc=new Ee,D1=0,Lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Hc,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Mc.fromBufferAttribute(this,t),Mc.applyMatrix3(e),this.setXY(t,Mc.x,Mc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ti(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hc&&(e.usage=this.usage),e}};var Oa=class extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fa=class extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}},N1=0,hi=new Ze,Pf=new Ut,mo=new F,$n=new Qn,Sa=new Qn,pn=new F,Tt=class n extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wd(e)?Fa:Oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Je().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hi.makeRotationFromQuaternion(e),this.applyMatrix4(hi),this}rotateX(e){return hi.makeRotationX(e),this.applyMatrix4(hi),this}rotateY(e){return hi.makeRotationY(e),this.applyMatrix4(hi),this}rotateZ(e){return hi.makeRotationZ(e),this.applyMatrix4(hi),this}translate(e,t,i){return hi.makeTranslation(e,t,i),this.applyMatrix4(hi),this}scale(e,t,i){return hi.makeScale(e,t,i),this.applyMatrix4(hi),this}lookAt(e){return Pf.lookAt(e),Pf.updateMatrix(),this.applyMatrix4(Pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Sa.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors($n.min,Sa.min),$n.expandByPoint(pn),pn.addVectors($n.max,Sa.max),$n.expandByPoint(pn)):($n.expandByPoint(Sa.min),$n.expandByPoint(Sa.max))}$n.getCenter(i);let s=0;for(let r=0,o=e.count;r<o;r++)pn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(pn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)pn.fromBufferAttribute(a,c),l&&(mo.fromBufferAttribute(e,c),pn.add(mo)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let O=0;O<i.count;O++)a[O]=new F,l[O]=new F;let c=new F,u=new F,h=new F,f=new Ee,d=new Ee,g=new Ee,_=new F,x=new F;function p(O,b,S){c.fromBufferAttribute(i,O),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),f.fromBufferAttribute(r,O),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(L),x.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(L),a[O].add(_),a[b].add(_),a[S].add(_),l[O].add(x),l[b].add(x),l[S].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let O=0,b=v.length;O<b;++O){let S=v[O],L=S.start,k=S.count;for(let G=L,j=L+k;G<j;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let M=new F,y=new F,T=new F,C=new F;function P(O){T.fromBufferAttribute(s,O),C.copy(T);let b=a[O];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(C,b);let L=y.dot(l[O])<0?-1:1;o.setXYZW(O,M.x,M.y,M.z,L)}for(let O=0,b=v.length;O<b;++O){let S=v[O],L=S.start,k=S.count;for(let G=L,j=L+k;G<j;G+=3)P(e.getX(G+0)),P(e.getX(G+1)),P(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let _=0,x=l.length;_<x;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new Lt(f,u,h)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,i);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},u0=new Ze,mr=new Hs,bc=new Fn,h0=new F,Sc=new F,wc=new F,Tc=new F,Lf=new F,Ac=new F,f0=new F,Ec=new F,at=class extends Ut{constructor(e=new Tt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ac.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Lf.fromBufferAttribute(h,e),o?Ac.addScaledVector(Lf,u):Ac.addScaledVector(Lf.sub(t),u))}t.add(Ac)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),bc.copy(i.boundingSphere),bc.applyMatrix4(r),mr.copy(e.ray).recast(e.near),!(bc.containsPoint(mr.origin)===!1&&(mr.intersectSphere(bc,h0)===null||mr.origin.distanceToSquared(h0)>(e.far-e.near)**2))&&(u0.copy(r).invert(),mr.copy(e.ray).applyMatrix4(u0),!(i.boundingBox!==null&&mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,mr)))}_computeIntersections(e,t,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let x=f[g],p=o[x.materialIndex],v=Math.max(x.start,d.start),M=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let y=v,T=M;y<T;y+=3){let C=a.getX(y),P=a.getX(y+1),O=a.getX(y+2);s=Cc(this,p,e,i,c,u,h,C,P,O),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let x=g,p=_;x<p;x+=3){let v=a.getX(x),M=a.getX(x+1),y=a.getX(x+2);s=Cc(this,o,e,i,c,u,h,v,M,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let x=f[g],p=o[x.materialIndex],v=Math.max(x.start,d.start),M=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let y=v,T=M;y<T;y+=3){let C=y,P=y+1,O=y+2;s=Cc(this,p,e,i,c,u,h,C,P,O),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let x=g,p=_;x<p;x+=3){let v=x,M=x+1,y=x+2;s=Cc(this,o,e,i,c,u,h,v,M,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function U1(n,e,t,i,s,r,o,a){let l;if(e.side===vn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,e.side===Ei,a),l===null)return null;Ec.copy(a),Ec.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ec);return c<t.near||c>t.far?null:{distance:c,point:Ec.clone(),object:n}}function Cc(n,e,t,i,s,r,o,a,l,c){n.getVertexPosition(a,Sc),n.getVertexPosition(l,wc),n.getVertexPosition(c,Tc);let u=U1(n,e,t,i,Sc,wc,Tc,f0);if(u){let h=new F;Vs.getBarycoord(f0,Sc,wc,Tc,h),s&&(u.uv=Vs.getInterpolatedAttribute(s,a,l,c,h,new Ee)),r&&(u.uv1=Vs.getInterpolatedAttribute(r,a,l,c,h,new Ee)),o&&(u.normal=Vs.getInterpolatedAttribute(o,a,l,c,h,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};Vs.getNormal(Sc,wc,Tc,f.normal),u.face=f,u.barycoord=h}return u}var Jt=class n extends Tt{constructor(e=1,t=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,i,t,e,o,r,0),g("z","y","x",1,-1,i,t,-e,o,r,1),g("x","z","y",1,1,e,i,t,s,o,2),g("x","z","y",1,-1,e,i,-t,s,o,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(h,2));function g(_,x,p,v,M,y,T,C,P,O,b){let S=y/P,L=T/O,k=y/2,G=T/2,j=C/2,U=P+1,Y=O+1,Z=0,ce=0,pe=new F;for(let Ae=0;Ae<Y;Ae++){let ge=Ae*L-G;for(let qe=0;qe<U;qe++){let Fe=qe*S-k;pe[_]=Fe*v,pe[x]=ge*M,pe[p]=j,c.push(pe.x,pe.y,pe.z),pe[_]=0,pe[x]=0,pe[p]=C>0?1:-1,u.push(pe.x,pe.y,pe.z),h.push(qe/P),h.push(1-Ae/O),Z+=1}}for(let Ae=0;Ae<O;Ae++)for(let ge=0;ge<P;ge++){let qe=f+ge+U*Ae,Fe=f+ge+U*(Ae+1),tt=f+(ge+1)+U*(Ae+1),ot=f+(ge+1)+U*Ae;l.push(qe,Fe,ot),l.push(Fe,tt,ot),ce+=6}a.addGroup(d,ce,b),d+=ce,f+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Tn(n){let e={};for(let t=0;t<n.length;t++){let i=Ur(n[t]);for(let s in i)e[s]=i[s]}return e}function O1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ed(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var yg={clone:Ur,merge:Tn},F1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F1,this.fragmentShader=B1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=O1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ba=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ks=new F,d0=new Ee,p0=new Ee,jt=class extends Ba{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ks.x,ks.y).multiplyScalar(-e/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ks.x,ks.y).multiplyScalar(-e/ks.z)}getViewSize(e,t){return this.getViewBounds(e,d0,p0),t.subVectors(p0,d0)}setViewOffset(e,t,i,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ca*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},go=-90,xo=1,Yc=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(go,xo,e,t);s.layers=this.layers,this.add(s);let r=new jt(go,xo,e,t);r.layers=this.layers,this.add(r);let o=new jt(go,xo,e,t);o.layers=this.layers,this.add(o);let a=new jt(go,xo,e,t);a.layers=this.layers,this.add(a);let l=new jt(go,xo,e,t);l.layers=this.layers,this.add(l);let c=new jt(go,xo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Da)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,o),e.setRenderTarget(i,2,s),e.render(t,a),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},za=class extends rn{constructor(e=[],t=Ks,i,s,r,o,a,l,c,u){super(e,t,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ka=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new za(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Jt(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:Ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:ji});r.uniforms.tEquirect.value=t;let o=new at(s,r),a=t.minFilter;return t.minFilter===ii&&(t.minFilter=Bt),new Yc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,s);e.setRenderTarget(r)}},ft=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},z1={type:"move"},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,i),p=this._getHandJoint(c,_);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Co=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ro=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hc,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new F,Io=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Ti(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ti(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var m0=new F,g0=new Rt,x0=new Rt,k1=new F,_0=new Ze,Rc=new F,Df=new Fn,v0=new Ze,Nf=new Hs,Va=class extends at{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gf,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Rc),this.boundingBox.expandByPoint(Rc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Rc),this.boundingSphere.expandByPoint(Rc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Df.copy(this.boundingSphere),Df.applyMatrix4(s),e.ray.intersectsSphere(Df)!==!1&&(v0.copy(s).invert(),Nf.copy(e.ray).applyMatrix4(v0),!(this.boundingBox!==null&&Nf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Nf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Rt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ag?this.bindMatrixInverse.copy(this.bindMatrix).invert():ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;g0.fromBufferAttribute(s.attributes.skinIndex,e),x0.fromBufferAttribute(s.attributes.skinWeight,e),m0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=x0.getComponent(r);if(o!==0){let a=g0.getComponent(r);_0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(k1.copy(m0).applyMatrix4(_0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Po=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ws=class extends rn{constructor(e=null,t=1,i=1,s,r,o,a,l,c=Xt,u=Xt,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},y0=new Ze,V1=new Ze,Ga=class n{constructor(e=[],t=[]){this.uuid=pi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ze;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:V1;y0.multiplyMatrices(a,t[r]),y0.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ws(t,e,e,ri,si);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],o=t[r];o===void 0&&(ze("Skeleton: No bone found with UUID:",r),o=new Po),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=i[s];e.boneInverses.push(a.toArray())}return e}},Xs=class extends Lt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_o=new Ze,M0=new Ze,Ic=[],b0=new Qn,G1=new Ze,wa=new at,Ta=new Fn,wr=class extends at{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,G1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_o),b0.copy(e.boundingBox).applyMatrix4(_o),this.boundingBox.union(b0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,_o),Ta.copy(e.boundingSphere).applyMatrix4(_o),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(i),e.ray.intersectsSphere(Ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_o),M0.multiplyMatrices(i,_o),wa.matrixWorld=M0,wa.raycast(e,Ic);for(let o=0,a=Ic.length;o<a;o++){let l=Ic[o];l.instanceId=r,l.object=this,t.push(l)}Ic.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ws(new Float32Array(s*this.count),s,this.count,Tu,si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uf=new F,H1=new F,W1=new Je,fi=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Uf.subVectors(i,t).cross(H1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Uf),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||W1.getNormalMatrix(e),s=this.coplanarPoint(Uf).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gr=new Fn,X1=new Ee(.5,.5),Pc=new F,Lo=class{constructor(e=new fi,t=new fi,i=new fi,s=new fi,r=new fi,o=new fi){this.planes=[e,t,i,s,r,o]}set(e,t,i,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai,i=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],_=r[9],x=r[10],p=r[11],v=r[12],M=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-o,d-u,p-g,T-v).normalize(),s[1].setComponents(c+o,d+u,p+g,T+v).normalize(),s[2].setComponents(c+a,d+h,p+_,T+M).normalize(),s[3].setComponents(c-a,d-h,p-_,T-M).normalize(),i)s[4].setComponents(l,f,x,y).normalize(),s[5].setComponents(c-l,d-f,p-x,T-y).normalize();else if(s[4].setComponents(c-l,d-f,p-x,T-y).normalize(),t===Ai)s[5].setComponents(c+l,d+f,p+x,T+y).normalize();else if(t===Da)s[5].setComponents(l,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(e){gr.center.set(0,0,0);let t=X1.distanceTo(e.center);return gr.radius=.7071067811865476+t,gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Pc.x=s.normal.x>0?e.max.x:e.min.x,Pc.y=s.normal.y>0?e.max.y:e.min.y,Pc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Do=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zc=new F,Kc=new F,S0=new Ze,Aa=new Hs,Lc=new Fn,Of=new F,w0=new F,Tr=class extends Ut{constructor(e=new Tt,t=new Do){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Zc.fromBufferAttribute(t,s-1),Kc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Zc.distanceTo(Kc);e.setAttribute("lineDistance",new $e(i,1))}else ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lc.copy(i.boundingSphere),Lc.applyMatrix4(s),Lc.radius+=r,e.ray.intersectsSphere(Lc)===!1)return;S0.copy(s).invert(),Aa.copy(e.ray).applyMatrix4(S0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=d,x=g-1;_<x;_+=c){let p=u.getX(_),v=u.getX(_+1),M=Dc(this,e,Aa,l,p,v,_);M&&t.push(M)}if(this.isLineLoop){let _=u.getX(g-1),x=u.getX(d),p=Dc(this,e,Aa,l,_,x,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,x=g-1;_<x;_+=c){let p=Dc(this,e,Aa,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Dc(this,e,Aa,l,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Dc(n,e,t,i,s,r,o){let a=n.geometry.attributes.position;if(Zc.fromBufferAttribute(a,s),Kc.fromBufferAttribute(a,r),t.distanceSqToSegment(Zc,Kc,Of,w0)>i)return;Of.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Of);if(!(c<e.near||c>e.far))return{distance:c,point:w0.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var T0=new F,A0=new F,Ha=class extends Tr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)T0.fromBufferAttribute(t,s),A0.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+T0.distanceTo(A0);e.setAttribute("lineDistance",new $e(i,1))}else ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Wa=class extends Tr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},No=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},E0=new Ze,Yf=new Hs,Nc=new Fn,Uc=new F,Ar=class extends Ut{constructor(e=new Tt,t=new No){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Nc.copy(i.boundingSphere),Nc.applyMatrix4(s),Nc.radius+=r,e.ray.intersectsSphere(Nc)===!1)return;E0.copy(s).invert(),Yf.copy(e.ray).applyMatrix4(E0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let x=c.getX(g);Uc.fromBufferAttribute(h,x),C0(Uc,x,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,_=d;g<_;g++)Uc.fromBufferAttribute(h,g),C0(Uc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function C0(n,e,t,i,s,r,o){let a=Yf.distanceSqToPoint(n);if(a<t){let l=new F;Yf.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Xa=class extends rn{constructor(e,t,i,s,r,o,a,l,c){super(e,t,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},qs=class extends rn{constructor(e,t,i=Ii,s,r,o,a=Xt,l=Xt,c,u=Xi,h=1){if(u!==Xi&&u!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new To(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jc=class extends qs{constructor(e,t=Ii,i=Ks,s,r,o=Xt,a=Xt,l,c=Xi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qa=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ci=class n extends Tt{constructor(e=1,t=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,_=[],x=i/2,p=0;v(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function v(){let y=new F,T=new F,C=0,P=(t-e)/i;for(let O=0;O<=r;O++){let b=[],S=O/r,L=S*(t-e)+e;for(let k=0;k<=s;k++){let G=k/s,j=G*l+a,U=Math.sin(j),Y=Math.cos(j);T.x=L*U,T.y=-S*i+x,T.z=L*Y,h.push(T.x,T.y,T.z),y.set(U,P,Y).normalize(),f.push(y.x,y.y,y.z),d.push(G,1-S),b.push(g++)}_.push(b)}for(let O=0;O<s;O++)for(let b=0;b<r;b++){let S=_[b][O],L=_[b+1][O],k=_[b+1][O+1],G=_[b][O+1];(e>0||b!==0)&&(u.push(S,L,G),C+=3),(t>0||b!==r-1)&&(u.push(L,k,G),C+=3)}c.addGroup(p,C,0),p+=C}function M(y){let T=g,C=new Ee,P=new F,O=0,b=y===!0?e:t,S=y===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,x*S,0),f.push(0,S,0),d.push(.5,.5),g++;let L=g;for(let k=0;k<=s;k++){let j=k/s*l+a,U=Math.cos(j),Y=Math.sin(j);P.x=b*Y,P.y=x*S,P.z=b*U,h.push(P.x,P.y,P.z),f.push(0,S,0),C.x=U*.5+.5,C.y=Y*.5*S+.5,d.push(C.x,C.y),g++}for(let k=0;k<s;k++){let G=T+k,j=L+k;y===!0?u.push(j,j+1,G):u.push(j+1,j,G),O+=3}c.addGroup(p,O,y===!0?1:2),p+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ya=class n extends Ci{constructor(e=1,t=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Uo=class n extends Tt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(r.slice(),3)),this.setAttribute("uv",new $e(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new F,y=new F,T=new F;for(let C=0;C<t.length;C+=3)d(t[C+0],M),d(t[C+1],y),d(t[C+2],T),l(M,y,T,v)}function l(v,M,y,T){let C=T+1,P=[];for(let O=0;O<=C;O++){P[O]=[];let b=v.clone().lerp(y,O/C),S=M.clone().lerp(y,O/C),L=C-O;for(let k=0;k<=L;k++)k===0&&O===C?P[O][k]=b:P[O][k]=b.clone().lerp(S,k/L)}for(let O=0;O<C;O++)for(let b=0;b<2*(C-O)-1;b++){let S=Math.floor(b/2);b%2===0?(f(P[O][S+1]),f(P[O+1][S]),f(P[O][S])):(f(P[O][S+1]),f(P[O+1][S+1]),f(P[O+1][S]))}}function c(v){let M=new F;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let v=new F;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=x(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(y,1-T)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],T=o[v+4],C=Math.max(M,y,T),P=Math.min(M,y,T);C>.9&&P<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){let y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function g(){let v=new F,M=new F,y=new F,T=new F,C=new Ee,P=new Ee,O=new Ee;for(let b=0,S=0;b<r.length;b+=9,S+=6){v.set(r[b+0],r[b+1],r[b+2]),M.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),C.set(o[S+0],o[S+1]),P.set(o[S+2],o[S+3]),O.set(o[S+4],o[S+5]),T.copy(v).add(M).add(y).divideScalar(3);let L=x(T);_(C,S+0,v,L),_(P,S+2,M,L),_(O,S+4,y,L)}}function _(v,M,y,T){T<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=T/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Za=class n extends Uo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,o;t?o=t:o=e*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ee:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,s=[],r=[],o=[],a=new F,l=new Ze;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Oo=class extends ti{constructor(e=0,t=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ee){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jc=class extends Oo{constructor(e,t,i,s,r,o){super(e,t,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Cd(){let n=0,e=0,t=0,i=0;function s(r,o,a,l){n=r,e=a,t=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+e*r+t*o+i*a}}}var Oc=new F,Ff=new Cd,Bf=new Cd,zf=new Cd,Fo=class extends ti{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new F){let i=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Oc.subVectors(s[0],s[1]).add(s[0]),c=Oc);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Oc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Oc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),x<1e-4&&(x=_),Ff.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,_,x),Bf.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,_,x),zf.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,_,x)}else this.curveType==="catmullrom"&&(Ff.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Bf.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),zf.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Ff.calc(l),Bf.calc(l),zf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function R0(n,e,t,i,s){let r=(i-e)*.5,o=(s-t)*.5,a=n*n,l=n*a;return(2*t-2*i+r+o)*l+(-3*t+3*i-2*r-o)*a+r*n+t}function q1(n,e){let t=1-n;return t*t*e}function Y1(n,e){return 2*(1-n)*n*e}function Z1(n,e){return n*n*e}function Ia(n,e,t,i){return q1(n,e)+Y1(n,t)+Z1(n,i)}function K1(n,e){let t=1-n;return t*t*t*e}function j1(n,e){let t=1-n;return 3*t*t*n*e}function J1(n,e){return 3*(1-n)*n*n*e}function $1(n,e){return n*n*n*e}function Pa(n,e,t,i,s){return K1(n,e)+j1(n,t)+J1(n,i)+$1(n,s)}var Ka=class extends ti{constructor(e=new Ee,t=new Ee,i=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ee){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,s.x,r.x,o.x,a.x),Pa(e,s.y,r.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$c=class extends ti{constructor(e=new F,t=new F,i=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Pa(e,s.x,r.x,o.x,a.x),Pa(e,s.y,r.y,o.y,a.y),Pa(e,s.z,r.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ja=class extends ti{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qc=class extends ti{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends ti{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ia(e,s.x,r.x,o.x),Ia(e,s.y,r.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends ti{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,s=this.v0,r=this.v1,o=this.v2;return i.set(Ia(e,s.x,r.x,o.x),Ia(e,s.y,r.y,o.y),Ia(e,s.z,r.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qa=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let i=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(R0(a,l.x,c.x,u.x,h.x),R0(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},eu=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:Fo,CubicBezierCurve:Ka,CubicBezierCurve3:$c,EllipseCurve:Oo,LineCurve:ja,LineCurve3:Qc,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:$a,SplineCurve:Qa}),tu=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new eu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new eu[s.type]().fromJSON(s))}return this}},el=class extends tu{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ja(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Ja(this.currentPoint.clone(),new Ee(e,t),new Ee(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,o){let a=new Ka(this.currentPoint.clone(),new Ee(e,t),new Ee(i,s),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Qa(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,s,r,o),this}absarc(e,t,i,s,r,o){return this.absellipse(e,t,i,i,s,r,o),this}ellipse(e,t,i,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,s,r,o,a,l),this}absellipse(e,t,i,s,r,o,a,l){let c=new Oo(e,t,i,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bo=class extends el{constructor(e){super(e),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new el().fromJSON(s))}return this}};function Q1(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Mg(n,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=sv(n,e,r,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let f=t;f<s;f+=t){let d=n[f],g=n[f+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return tl(r,o,t,a,l,c,0),o}function Mg(n,e,t,i,s){let r;if(s===mv(n,e,t,i)>0)for(let o=e;o<t;o+=i)r=I0(o/i|0,n[o],n[o+1],r);else for(let o=t-i;o>=e;o-=i)r=I0(o/i|0,n[o],n[o+1],r);return r&&zo(r,r.next)&&(il(r),r=r.next),r}function Er(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(zo(t,t.next)||Ft(t.prev,t,t.next)===0)){if(il(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function tl(n,e,t,i,s,r,o){if(!n)return;!o&&r&&cv(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?tv(n,i,s,r):ev(n)){e.push(l.i,n.i,c.i),il(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=nv(Er(n),e),tl(n,e,t,i,s,r,2)):o===2&&iv(n,e,t,i,s,r):tl(Er(n),e,t,i,s,r,1);break}}}function ev(n){let e=n.prev,t=n,i=n.next;if(Ft(e,t,i)>=0)return!1;let s=e.x,r=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Ea(s,a,r,l,o,c,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function tv(n,e,t,i){let s=n.prev,r=n,o=n.next;if(Ft(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(u,h,f),_=Math.max(a,l,c),x=Math.max(u,h,f),p=Zf(d,g,e,t,i),v=Zf(_,x,e,t,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=p&&y&&y.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=x&&M!==s&&M!==o&&Ea(a,u,l,h,c,f,M.x,M.y)&&Ft(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=_&&y.y>=g&&y.y<=x&&y!==s&&y!==o&&Ea(a,u,l,h,c,f,y.x,y.y)&&Ft(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=x&&M!==s&&M!==o&&Ea(a,u,l,h,c,f,M.x,M.y)&&Ft(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=x&&y!==s&&y!==o&&Ea(a,u,l,h,c,f,y.x,y.y)&&Ft(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function nv(n,e){let t=n;do{let i=t.prev,s=t.next.next;!zo(i,s)&&Sg(i,t,t.next,s)&&nl(i,s)&&nl(s,i)&&(e.push(i.i,t.i,s.i),il(t),il(t.next),t=n=s),t=t.next}while(t!==n);return Er(t)}function iv(n,e,t,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&fv(o,a)){let l=wg(o,a);o=Er(o,o.next),l=Er(l,l.next),tl(o,e,t,i,s,r,0),tl(l,e,t,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function sv(n,e,t,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:n.length,c=Mg(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(hv(c))}s.sort(rv);for(let r=0;r<s.length;r++)t=ov(s[r],t);return t}function rv(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function ov(n,e){let t=av(n,e);if(!t)return e;let i=wg(t,n);return Er(i,i.next),Er(t,t.next)}function av(n,e){let t=e,i=n.x,s=n.y,r=-1/0,o;if(zo(n,t))return t;do{if(zo(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&bg(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);nl(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&lv(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function lv(n,e){return Ft(n.prev,n,e.prev)<0&&Ft(e.next,n,n.next)<0}function cv(n,e,t,i){let s=n;do s.z===0&&(s.z=Zf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,uv(s)}function uv(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,t*=2}while(e>1);return n}function Zf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function hv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function bg(n,e,t,i,s,r,o,a){return(s-o)*(e-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(i-a)}function Ea(n,e,t,i,s,r,o,a){return!(n===o&&e===a)&&bg(n,e,t,i,s,r,o,a)}function fv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!dv(n,e)&&(nl(n,e)&&nl(e,n)&&pv(n,e)&&(Ft(n.prev,n,e.prev)||Ft(n,e.prev,e))||zo(n,e)&&Ft(n.prev,n,n.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function zo(n,e){return n.x===e.x&&n.y===e.y}function Sg(n,e,t,i){let s=Bc(Ft(n,e,t)),r=Bc(Ft(n,e,i)),o=Bc(Ft(t,i,n)),a=Bc(Ft(t,i,e));return!!(s!==r&&o!==a||s===0&&Fc(n,t,e)||r===0&&Fc(n,i,e)||o===0&&Fc(t,n,i)||a===0&&Fc(t,e,i))}function Fc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Bc(n){return n>0?1:n<0?-1:0}function dv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Sg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function nl(n,e){return Ft(n.prev,n,n.next)<0?Ft(n,e,n.next)>=0&&Ft(n,n.prev,e)>=0:Ft(n,e,n.prev)<0||Ft(n,n.next,e)<0}function pv(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function wg(n,e){let t=Kf(n.i,n.x,n.y),i=Kf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function I0(n,e,t,i){let s=Kf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function il(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Kf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mv(n,e,t,i){let s=0;for(let r=e,o=t-i;r<t;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var jf=class{static triangulate(e,t,i=2){return Q1(e,t,i)}},_r=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];P0(e),L0(i,e);let o=e.length;t.forEach(P0);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,L0(i,t[l]);let a=jf.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function P0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function L0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var sl=class n extends Tt{constructor(e=new Bo([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:gv,M,y=!1,T,C,P,O;if(p){M=p.getSpacedPoints(u),y=!0,f=!1;let X=p.isCatmullRomCurve3?p.closed:!1;T=p.computeFrenetFrames(u,X),C=new F,P=new F,O=new F}f||(x=0,d=0,g=0,_=0);let b=a.extractPoints(c),S=b.shape,L=b.holes;if(!_r.isClockWise(S)){S=S.reverse();for(let X=0,he=L.length;X<he;X++){let z=L[X];_r.isClockWise(z)&&(L[X]=z.reverse())}}function G(X){let z=10000000000000001e-36,E=X[0];for(let A=1;A<=X.length;A++){let ae=A%X.length,$=X[ae],Me=$.x-E.x,te=$.y-E.y,R=Me*Me+te*te,m=Math.max(Math.abs($.x),Math.abs($.y),Math.abs(E.x),Math.abs(E.y)),B=z*m*m;if(R<=B){X.splice(ae,1),A--;continue}E=$}}G(S),L.forEach(G);let j=L.length,U=S;for(let X=0;X<j;X++){let he=L[X];S=S.concat(he)}function Y(X,he,z){return he||We("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(he,z)}let Z=S.length;function ce(X,he,z){let E,A,ae,$=X.x-he.x,Me=X.y-he.y,te=z.x-X.x,R=z.y-X.y,m=$*$+Me*Me,B=$*R-Me*te;if(Math.abs(B)>Number.EPSILON){let H=Math.sqrt(m),me=Math.sqrt(te*te+R*R),le=he.x-Me/H,Le=he.y+$/H,ve=z.x-R/me,xe=z.y+te/me,Ue=((ve-le)*R-(xe-Le)*te)/($*R-Me*te);E=le+$*Ue-X.x,A=Le+Me*Ue-X.y;let _e=E*E+A*A;if(_e<=2)return new Ee(E,A);ae=Math.sqrt(_e/2)}else{let H=!1;$>Number.EPSILON?te>Number.EPSILON&&(H=!0):$<-Number.EPSILON?te<-Number.EPSILON&&(H=!0):Math.sign(Me)===Math.sign(R)&&(H=!0),H?(E=-Me,A=$,ae=Math.sqrt(m)):(E=$,A=Me,ae=Math.sqrt(m/2))}return new Ee(E/ae,A/ae)}let pe=[];for(let X=0,he=U.length,z=he-1,E=X+1;X<he;X++,z++,E++)z===he&&(z=0),E===he&&(E=0),pe[X]=ce(U[X],U[z],U[E]);let Ae=[],ge,qe=pe.concat();for(let X=0,he=j;X<he;X++){let z=L[X];ge=[];for(let E=0,A=z.length,ae=A-1,$=E+1;E<A;E++,ae++,$++)ae===A&&(ae=0),$===A&&($=0),ge[E]=ce(z[E],z[ae],z[$]);Ae.push(ge),qe=qe.concat(ge)}let Fe;if(x===0)Fe=_r.triangulateShape(U,L);else{let X=[],he=[];for(let z=0;z<x;z++){let E=z/x,A=d*Math.cos(E*Math.PI/2),ae=g*Math.sin(E*Math.PI/2)+_;for(let $=0,Me=U.length;$<Me;$++){let te=Y(U[$],pe[$],ae);fe(te.x,te.y,-A),E===0&&X.push(te)}for(let $=0,Me=j;$<Me;$++){let te=L[$];ge=Ae[$];let R=[];for(let m=0,B=te.length;m<B;m++){let H=Y(te[m],ge[m],ae);fe(H.x,H.y,-A),E===0&&R.push(H)}E===0&&he.push(R)}}Fe=_r.triangulateShape(X,he)}let tt=Fe.length,ot=g+_;for(let X=0;X<Z;X++){let he=f?Y(S[X],qe[X],ot):S[X];y?(P.copy(T.normals[0]).multiplyScalar(he.x),C.copy(T.binormals[0]).multiplyScalar(he.y),O.copy(M[0]).add(P).add(C),fe(O.x,O.y,O.z)):fe(he.x,he.y,0)}for(let X=1;X<=u;X++)for(let he=0;he<Z;he++){let z=f?Y(S[he],qe[he],ot):S[he];y?(P.copy(T.normals[X]).multiplyScalar(z.x),C.copy(T.binormals[X]).multiplyScalar(z.y),O.copy(M[X]).add(P).add(C),fe(O.x,O.y,O.z)):fe(z.x,z.y,h/u*X)}for(let X=x-1;X>=0;X--){let he=X/x,z=d*Math.cos(he*Math.PI/2),E=g*Math.sin(he*Math.PI/2)+_;for(let A=0,ae=U.length;A<ae;A++){let $=Y(U[A],pe[A],E);fe($.x,$.y,h+z)}for(let A=0,ae=L.length;A<ae;A++){let $=L[A];ge=Ae[A];for(let Me=0,te=$.length;Me<te;Me++){let R=Y($[Me],ge[Me],E);y?fe(R.x,R.y+M[u-1].y,M[u-1].x+z):fe(R.x,R.y,h+z)}}}w(),D();function w(){let X=s.length/3;if(f){let he=0,z=Z*he;for(let E=0;E<tt;E++){let A=Fe[E];W(A[2]+z,A[1]+z,A[0]+z)}he=u+x*2,z=Z*he;for(let E=0;E<tt;E++){let A=Fe[E];W(A[0]+z,A[1]+z,A[2]+z)}}else{for(let he=0;he<tt;he++){let z=Fe[he];W(z[2],z[1],z[0])}for(let he=0;he<tt;he++){let z=Fe[he];W(z[0]+Z*u,z[1]+Z*u,z[2]+Z*u)}}i.addGroup(X,s.length/3-X,0)}function D(){let X=s.length/3,he=0;V(U,he),he+=U.length;for(let z=0,E=L.length;z<E;z++){let A=L[z];V(A,he),he+=A.length}i.addGroup(X,s.length/3-X,1)}function V(X,he){let z=X.length;for(;--z>=0;){let E=z,A=z-1;A<0&&(A=X.length-1);for(let ae=0,$=u+x*2;ae<$;ae++){let Me=Z*ae,te=Z*(ae+1),R=he+E+Me,m=he+A+Me,B=he+A+te,H=he+E+te;se(R,m,B,H)}}}function fe(X,he,z){l.push(X),l.push(he),l.push(z)}function W(X,he,z){Se(X),Se(he),Se(z);let E=s.length/3,A=v.generateTopUV(i,s,E-3,E-2,E-1);de(A[0]),de(A[1]),de(A[2])}function se(X,he,z,E){Se(X),Se(he),Se(E),Se(he),Se(z),Se(E);let A=s.length/3,ae=v.generateSideWallUV(i,s,A-6,A-3,A-2,A-1);de(ae[0]),de(ae[1]),de(ae[3]),de(ae[1]),de(ae[2]),de(ae[3])}function Se(X){s.push(l[X*3+0]),s.push(l[X*3+1]),s.push(l[X*3+2])}function de(X){r.push(X.x),r.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return xv(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];i.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new eu[s.type]().fromJSON(s)),new n(i,e.options)}},gv={generateTopUV:function(n,e,t,i,s){let r=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],u=e[s*3+1];return[new Ee(r,o),new Ee(a,l),new Ee(c,u)]},generateSideWallUV:function(n,e,t,i,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],x=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Ee(o,1-l),new Ee(c,1-h),new Ee(f,1-g),new Ee(_,1-p)]:[new Ee(a,1-l),new Ee(u,1-h),new Ee(d,1-g),new Ee(x,1-p)]}};function xv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var rl=class n extends Uo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ol=class n extends Uo{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ni=class n extends Tt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],_=[],x=[];for(let p=0;p<u;p++){let v=p*f-o;for(let M=0;M<c;M++){let y=M*h-r;g.push(y,-v,0),_.push(0,0,1),x.push(M/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let M=v+c*p,y=v+c*(p+1),T=v+1+c*(p+1),C=v+1+c*p;d.push(M,y,C),d.push(y,T,C)}this.setIndex(d),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Cr=class n extends Tt{constructor(e=.5,t=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new F,g=new Ee;for(let _=0;_<=s;_++){for(let x=0;x<=i;x++){let p=r+x/i*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let _=0;_<s;_++){let x=_*(i+1);for(let p=0;p<i;p++){let v=p+x,M=v,y=v+i+1,T=v+i+2,C=v+1;a.push(M,y,C),a.push(y,T,C)}}this.setIndex(a),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Qt=class n extends Tt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new F,f=new F,d=[],g=[],_=[],x=[];for(let p=0;p<=i;p++){let v=[],M=p/i,y=0;p===0&&o===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let C=T/t;h.x=-e*Math.cos(s+C*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(s+C*r)*Math.sin(o+M*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),x.push(C+y,1-M),v.push(c++)}u.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){let M=u[p][v+1],y=u[p][v],T=u[p+1][v],C=u[p+1][v+1];(p!==0||o>0)&&d.push(M,y,C),(p!==i-1||l<Math.PI)&&d.push(y,T,C)}this.setIndex(d),this.setAttribute("position",new $e(g,3)),this.setAttribute("normal",new $e(_,3)),this.setAttribute("uv",new $e(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rr=class n extends Tt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new F,h=new F,f=new F;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){let _=g/s*r,x=d/i*Math.PI*2;h.x=(e+t*Math.cos(x))*Math.cos(_),h.y=(e+t*Math.cos(x))*Math.sin(_),h.z=t*Math.sin(x),a.push(h.x,h.y,h.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,x=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(_,x,v),o.push(x,p,v)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var al=class n extends Tt{constructor(e=new $a(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new Ee,u=new F,h=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function _(){for(let M=0;M<t;M++)x(M);x(r===!1?t:0),v(),p()}function x(M){u=e.getPointAt(M/t,u);let y=o.normals[M],T=o.binormals[M];for(let C=0;C<=s;C++){let P=C/s*Math.PI*2,O=Math.sin(P),b=-Math.cos(P);l.x=b*y.x+O*T.x,l.y=b*y.y+O*T.y,l.z=b*y.z+O*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let T=(s+1)*(M-1)+(y-1),C=(s+1)*M+(y-1),P=(s+1)*M+y,O=(s+1)*(M-1)+y;g.push(T,C,O),g.push(C,P,O)}}function v(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new eu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var nu=class extends $t{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bd,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends _n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var iu=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},su=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function _v(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function D0(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=n[a+l]}return s}function Tg(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=n[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=n[s++];while(r!==void 0)}var _s=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=t[++i],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ru=class extends _s{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hf,endingEnd:Hf}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Wf:r=e,a=2*t-i;break;case Xf:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Wf:o=e,l=2*i-t;break;case Xf:o=1,l=i+s[1]-s[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),_=g*g,x=_*g,p=-f*x+2*f*_-f*g,v=(1+f)*x+(-1.5-2*f)*_+(-.5+f)*g+1,M=(-1-d)*x+(1.5+d)*_+.5*g,y=d*x-d*_;for(let T=0;T!==a;++T)r[T]=p*o[u+T]+v*o[c+T]+M*o[l+T]+y*o[h+T];return r}},ou=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},au=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zc(t,this.TimeBufferType),this.values=zc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zc(e.times,Array),values:zc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ru(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case br:t=this.InterpolantFactoryMethodLinear;break;case kc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return br;case this.InterpolantFactoryMethodSmooth:return kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){We("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&r1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let g=0;g!==i;++g){let _=t[h+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=br;var vs=class extends kn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Mr;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};ll.prototype.ValueTypeName="color";var qi=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};qi.prototype.ValueTypeName="number";var lu=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)On.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yi=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new lu(this.times,this.values,this.getValueSize(),e)}};Yi.prototype.ValueTypeName="quaternion";Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends kn{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Mr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};Zi.prototype.ValueTypeName="vector";var cl=class{constructor(e="",t=-1,i=[],s=lg){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=pi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(yv(i[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(kn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=_v(l);l=D0(l,1,u),c=D0(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new qi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,i));return o}static parseAnimation(e,t){if(ze("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return We("AnimationClip: No animation in JSONLoader data."),null;let i=function(h,f,d,g,_){if(d.length!==0){let x=[],p=[];Tg(d,x,p,g),x.length!==0&&_.push(new h(f,x,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(let _ in d){let x=[],p=[];for(let v=0;v!==f[g].morphTargets.length;++v){let M=f[g];x.push(M.time),p.push(M.morphTarget===_?1:0)}s.push(new qi(".morphTargetInfluence["+_+"]",x,p))}l=d.length*o}else{let d=".bones["+t[h].name+"]";i(Zi,d+".position",f,"pos",s),i(Yi,d+".quaternion",f,"rot",s),i(Zi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function vv(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qi;case"vector":case"vector2":case"vector3":case"vector4":return Zi;case"color":return ll;case"quaternion":return Yi;case"bool":case"boolean":return vs;case"string":return ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function yv(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=vv(n.type);if(n.times===void 0){let t=[],i=[];Tg(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Hi={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},cu=class{constructor(e,t,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ag=new cu,Ki=class{constructor(e){this.manager=e!==void 0?e:Ag,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ki.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms={},Jf=class extends Error{constructor(e,t){super(e),this.response=t}},ko=class extends Ki{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Hi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ms[e]!==void 0){ms[e].push({onLoad:t,onProgress:i,onError:s});return}ms[e]=[],ms[e].push({onLoad:t,onProgress:i,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ms[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,_=0,x=new ReadableStream({start(p){v();function v(){h.read().then(({done:M,value:y})=>{if(M)p.close();else{_+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let C=0,P=u.length;C<P;C++){let O=u[C];O.onProgress&&O.onProgress(T)}p.enqueue(y),v()}},M=>{p.error(M)})}}});return new Response(x)}else throw new Jf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Hi.add(`file:${e}`,c);let u=ms[e];delete ms[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=ms[e];if(u===void 0)throw this.manager.itemError(e),c;delete ms[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vo=new WeakMap,uu=class extends Ki{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Hi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=vo.get(o);h===void 0&&(h=[],vo.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=bo("img");function l(){u(),t&&t(this);let h=vo.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}vo.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),Hi.remove(`image:${e}`);let f=vo.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}vo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Hi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var ul=class extends Ki{constructor(e){super(e)}load(e,t,i,s){let r=new rn,o=new uu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Ir=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Pr=class extends Ir{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},kf=new Ze,N0=new F,U0=new F,hl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lo,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;N0.setFromMatrixPosition(e.matrixWorld),t.position.copy(N0),U0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(U0),t.updateMatrixWorld(),kf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(kf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$f=class extends hl{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Sr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},fl=class extends Ir{constructor(e,t,i=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new $f}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Qf=class extends hl{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0}},dl=class extends Ir{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Qf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ys=class extends Ba{constructor(e=-1,t=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,o=i+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ed=class extends hl{constructor(){super(new Ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new ed}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ms=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Vf=new WeakMap,pl=class extends Ki{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Hi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Vf.has(o)===!0)s&&s(Vf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Hi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Vf.set(l,c),Hi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Hi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var hu=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Rd="\\[\\]\\.:\\/",Mv=new RegExp("["+Rd+"]","g"),Id="[^"+Rd+"]",bv="[^"+Rd.replace("\\.","")+"]",Sv=/((?:WC+[\/:])*)/.source.replace("WC",Id),wv=/(WCOD+)?/.source.replace("WCOD",bv),Tv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Id),Av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Id),Ev=new RegExp("^"+Sv+wv+Tv+Av+"$"),Cv=["material","materials","bones","map"],td=class{constructor(e,t,i){let s=i||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},wt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mv,"")}static parseTrackName(e){let t=Ev.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Cv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=td;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _2=new Float32Array(1);var O0=new Ze,ml=class{constructor(e,t,i=0,s=1/0){this.ray=new Hs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):We("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return O0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(O0),this}intersectObject(e,t=!0,i=[]){return nd(e,this,i,t),i.sort(F0),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)nd(e[s],this,i,t);return i.sort(F0),i}};function F0(n,e){return n.distance-e.distance}function nd(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)nd(r[o],e,t,!0)}}function Pd(n,e,t,i){let s=Rv(i);switch(t){case vd:return n*e;case Tu:return n*e/s.components*s.byteLength;case Au:return n*e/s.components*s.byteLength;case Nr:return n*e*2/s.components*s.byteLength;case Eu:return n*e*2/s.components*s.byteLength;case yd:return n*e*3/s.components*s.byteLength;case ri:return n*e*4/s.components*s.byteLength;case Cu:return n*e*4/s.components*s.byteLength;case vl:case yl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ml:case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Iu:case Lu:return Math.max(n,16)*Math.max(e,8)/4;case Ru:case Pu:return Math.max(n,8)*Math.max(e,8)/2;case Du:case Nu:case Ou:case Fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Uu:case Bu:case zu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case qu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ku:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ju:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ju:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $u:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case eh:case th:case nh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ih:case sh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case rh:case oh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rv(n){switch(n){case Vn:case md:return{byteLength:1,components:1};case Ho:case gd:case Ji:return{byteLength:2,components:1};case Su:case wu:return{byteLength:2,components:4};case Ii:case bu:case si:return{byteLength:4,components:1};case xd:case _d:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"182"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="182");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kg(){let n=null,e=!1,t=null,i=null;function s(r,o){t(r,o),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Pv(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let _=h[d];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Lv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ov=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Vv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Xv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,qv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ey=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ty=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ny=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,iy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,sy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ry=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ay=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ly="gl_FragColor = linearToOutputTexel( gl_FragColor );",cy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,hy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,fy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,py=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,my=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_y=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,My=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,by=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,wy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ty=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ay=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ry=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Iy=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Py=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ly=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,By=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ky=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Vy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Zy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,aM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,pM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,xM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_M=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,vM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,MM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,TM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,AM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,CM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,RM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,IM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,PM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,NM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,OM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,BM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,kM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,VM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,WM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,XM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,qM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,YM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ZM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$M=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,QM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,nb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ib=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ob=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ab=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,cb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ub=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qe={alphahash_fragment:Lv,alphahash_pars_fragment:Dv,alphamap_fragment:Nv,alphamap_pars_fragment:Uv,alphatest_fragment:Ov,alphatest_pars_fragment:Fv,aomap_fragment:Bv,aomap_pars_fragment:zv,batching_pars_vertex:kv,batching_vertex:Vv,begin_vertex:Gv,beginnormal_vertex:Hv,bsdfs:Wv,iridescence_fragment:Xv,bumpmap_pars_fragment:qv,clipping_planes_fragment:Yv,clipping_planes_pars_fragment:Zv,clipping_planes_pars_vertex:Kv,clipping_planes_vertex:jv,color_fragment:Jv,color_pars_fragment:$v,color_pars_vertex:Qv,color_vertex:ey,common:ty,cube_uv_reflection_fragment:ny,defaultnormal_vertex:iy,displacementmap_pars_vertex:sy,displacementmap_vertex:ry,emissivemap_fragment:oy,emissivemap_pars_fragment:ay,colorspace_fragment:ly,colorspace_pars_fragment:cy,envmap_fragment:uy,envmap_common_pars_fragment:hy,envmap_pars_fragment:fy,envmap_pars_vertex:dy,envmap_physical_pars_fragment:wy,envmap_vertex:py,fog_vertex:my,fog_pars_vertex:gy,fog_fragment:xy,fog_pars_fragment:_y,gradientmap_pars_fragment:vy,lightmap_pars_fragment:yy,lights_lambert_fragment:My,lights_lambert_pars_fragment:by,lights_pars_begin:Sy,lights_toon_fragment:Ty,lights_toon_pars_fragment:Ay,lights_phong_fragment:Ey,lights_phong_pars_fragment:Cy,lights_physical_fragment:Ry,lights_physical_pars_fragment:Iy,lights_fragment_begin:Py,lights_fragment_maps:Ly,lights_fragment_end:Dy,logdepthbuf_fragment:Ny,logdepthbuf_pars_fragment:Uy,logdepthbuf_pars_vertex:Oy,logdepthbuf_vertex:Fy,map_fragment:By,map_pars_fragment:zy,map_particle_fragment:ky,map_particle_pars_fragment:Vy,metalnessmap_fragment:Gy,metalnessmap_pars_fragment:Hy,morphinstance_vertex:Wy,morphcolor_vertex:Xy,morphnormal_vertex:qy,morphtarget_pars_vertex:Yy,morphtarget_vertex:Zy,normal_fragment_begin:Ky,normal_fragment_maps:jy,normal_pars_fragment:Jy,normal_pars_vertex:$y,normal_vertex:Qy,normalmap_pars_fragment:eM,clearcoat_normal_fragment_begin:tM,clearcoat_normal_fragment_maps:nM,clearcoat_pars_fragment:iM,iridescence_pars_fragment:sM,opaque_fragment:rM,packing:oM,premultiplied_alpha_fragment:aM,project_vertex:lM,dithering_fragment:cM,dithering_pars_fragment:uM,roughnessmap_fragment:hM,roughnessmap_pars_fragment:fM,shadowmap_pars_fragment:dM,shadowmap_pars_vertex:pM,shadowmap_vertex:mM,shadowmask_pars_fragment:gM,skinbase_vertex:xM,skinning_pars_vertex:_M,skinning_vertex:vM,skinnormal_vertex:yM,specularmap_fragment:MM,specularmap_pars_fragment:bM,tonemapping_fragment:SM,tonemapping_pars_fragment:wM,transmission_fragment:TM,transmission_pars_fragment:AM,uv_pars_fragment:EM,uv_pars_vertex:CM,uv_vertex:RM,worldpos_vertex:IM,background_vert:PM,background_frag:LM,backgroundCube_vert:DM,backgroundCube_frag:NM,cube_vert:UM,cube_frag:OM,depth_vert:FM,depth_frag:BM,distance_vert:zM,distance_frag:kM,equirect_vert:VM,equirect_frag:GM,linedashed_vert:HM,linedashed_frag:WM,meshbasic_vert:XM,meshbasic_frag:qM,meshlambert_vert:YM,meshlambert_frag:ZM,meshmatcap_vert:KM,meshmatcap_frag:jM,meshnormal_vert:JM,meshnormal_frag:$M,meshphong_vert:QM,meshphong_frag:eb,meshphysical_vert:tb,meshphysical_frag:nb,meshtoon_vert:ib,meshtoon_frag:sb,points_vert:rb,points_frag:ob,shadow_vert:ab,shadow_frag:lb,sprite_vert:cb,sprite_frag:ub},De={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Qi={basic:{uniforms:Tn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:Tn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:Tn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:Tn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:Tn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:Tn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:Tn([De.points,De.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:Tn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:Tn([De.common,De.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:Tn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:Tn([De.sprite,De.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distance:{uniforms:Tn([De.common,De.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distance_vert,fragmentShader:Qe.distance_frag},shadow:{uniforms:Tn([De.lights,De.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Qi.physical={uniforms:Tn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};var uh={r:0,b:0,g:0},Or=new ei,hb=new Ze;function fb(n,e,t,i,s,r,o){let a=new Xe(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(M){let y=M.isScene===!0?M.background:null;return y&&y.isTexture&&(y=(M.backgroundBlurriness>0?t:e).get(y)),y}function _(M){let y=!1,T=g(M);T===null?p(a,l):T&&T.isColor&&(p(T,1),y=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(M,y){let T=g(y);T&&(T.isCubeTexture||T.mapping===_l)?(u===void 0&&(u=new at(new Jt(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:Ur(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(C,P,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Or.copy(y.backgroundRotation),Or.x*=-1,Or.y*=-1,Or.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(hb.makeRotationFromEuler(Or)),u.material.toneMapped=st.getTransfer(T.colorSpace)!==pt,(h!==T||f!==T.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,d=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new at(new ni(2,2),new $t({name:"BackgroundMaterial",uniforms:Ur(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=st.getTransfer(T.colorSpace)!==pt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(uh,Ed(n)),i.buffers.color.setClear(uh.r,uh.g,uh.b,y,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:x,dispose:v}}function db(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,L,k,G,j){let U=!1,Y=h(G,k,L);r!==Y&&(r=Y,c(r.object)),U=d(S,G,k,j),U&&g(S,G,k,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(S,L,k,G),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,L,k){let G=k.wireframe===!0,j=i[S.id];j===void 0&&(j={},i[S.id]=j);let U=j[L.id];U===void 0&&(U={},j[L.id]=U);let Y=U[G];return Y===void 0&&(Y=f(l()),U[G]=Y),Y}function f(S){let L=[],k=[],G=[];for(let j=0;j<t;j++)L[j]=0,k[j]=0,G[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:k,attributeDivisors:G,object:S,attributes:{},index:null}}function d(S,L,k,G){let j=r.attributes,U=L.attributes,Y=0,Z=k.getAttributes();for(let ce in Z)if(Z[ce].location>=0){let Ae=j[ce],ge=U[ce];if(ge===void 0&&(ce==="instanceMatrix"&&S.instanceMatrix&&(ge=S.instanceMatrix),ce==="instanceColor"&&S.instanceColor&&(ge=S.instanceColor)),Ae===void 0||Ae.attribute!==ge||ge&&Ae.data!==ge.data)return!0;Y++}return r.attributesNum!==Y||r.index!==G}function g(S,L,k,G){let j={},U=L.attributes,Y=0,Z=k.getAttributes();for(let ce in Z)if(Z[ce].location>=0){let Ae=U[ce];Ae===void 0&&(ce==="instanceMatrix"&&S.instanceMatrix&&(Ae=S.instanceMatrix),ce==="instanceColor"&&S.instanceColor&&(Ae=S.instanceColor));let ge={};ge.attribute=Ae,Ae&&Ae.data&&(ge.data=Ae.data),j[ce]=ge,Y++}r.attributes=j,r.attributesNum=Y,r.index=G}function _(){let S=r.newAttributes;for(let L=0,k=S.length;L<k;L++)S[L]=0}function x(S){p(S,0)}function p(S,L){let k=r.newAttributes,G=r.enabledAttributes,j=r.attributeDivisors;k[S]=1,G[S]===0&&(n.enableVertexAttribArray(S),G[S]=1),j[S]!==L&&(n.vertexAttribDivisor(S,L),j[S]=L)}function v(){let S=r.newAttributes,L=r.enabledAttributes;for(let k=0,G=L.length;k<G;k++)L[k]!==S[k]&&(n.disableVertexAttribArray(k),L[k]=0)}function M(S,L,k,G,j,U,Y){Y===!0?n.vertexAttribIPointer(S,L,k,j,U):n.vertexAttribPointer(S,L,k,G,j,U)}function y(S,L,k,G){_();let j=G.attributes,U=k.getAttributes(),Y=L.defaultAttributeValues;for(let Z in U){let ce=U[Z];if(ce.location>=0){let pe=j[Z];if(pe===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(pe=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(pe=S.instanceColor)),pe!==void 0){let Ae=pe.normalized,ge=pe.itemSize,qe=e.get(pe);if(qe===void 0)continue;let Fe=qe.buffer,tt=qe.type,ot=qe.bytesPerElement,w=tt===n.INT||tt===n.UNSIGNED_INT||pe.gpuType===bu;if(pe.isInterleavedBufferAttribute){let D=pe.data,V=D.stride,fe=pe.offset;if(D.isInstancedInterleavedBuffer){for(let W=0;W<ce.locationSize;W++)p(ce.location+W,D.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let W=0;W<ce.locationSize;W++)x(ce.location+W);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let W=0;W<ce.locationSize;W++)M(ce.location+W,ge/ce.locationSize,tt,Ae,V*ot,(fe+ge/ce.locationSize*W)*ot,w)}else{if(pe.isInstancedBufferAttribute){for(let D=0;D<ce.locationSize;D++)p(ce.location+D,pe.meshPerAttribute);S.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let D=0;D<ce.locationSize;D++)x(ce.location+D);n.bindBuffer(n.ARRAY_BUFFER,Fe);for(let D=0;D<ce.locationSize;D++)M(ce.location+D,ge/ce.locationSize,tt,Ae,ge*ot,ge/ce.locationSize*D*ot,w)}}else if(Y!==void 0){let Ae=Y[Z];if(Ae!==void 0)switch(Ae.length){case 2:n.vertexAttrib2fv(ce.location,Ae);break;case 3:n.vertexAttrib3fv(ce.location,Ae);break;case 4:n.vertexAttrib4fv(ce.location,Ae);break;default:n.vertexAttrib1fv(ce.location,Ae)}}}}v()}function T(){O();for(let S in i){let L=i[S];for(let k in L){let G=L[k];for(let j in G)u(G[j].object),delete G[j];delete L[k]}delete i[S]}}function C(S){if(i[S.id]===void 0)return;let L=i[S.id];for(let k in L){let G=L[k];for(let j in G)u(G[j].object),delete G[j];delete L[k]}delete i[S.id]}function P(S){for(let L in i){let k=i[L];if(k[S.id]===void 0)continue;let G=k[S.id];for(let j in G)u(G[j].object),delete G[j];delete k[S.id]}}function O(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:x,disableUnusedAttributes:v}}function pb(n,e,t){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function mb(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==ri&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let O=P===Ji&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Vn&&i.convert(P)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==si&&!O)}function l(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),C=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:T,samples:C}}function gb(n){let e=this,t=null,i=0,s=!1,r=!1,o=new fi,a=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,_=h.clipIntersection,x=h.clipShadows,p=n.get(h);if(!s||g===null||g.length===0||r&&!x)r?u(null):c();else{let v=r?0:i,M=v*4,y=p.clippingState||null;l.value=y,y=u(g,f,M,d);for(let T=0;T!==M;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,g){let _=h!==null?h.length:0,x=null;if(_!==0){if(x=l.value,g!==!0||x===null){let p=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<p)&&(x=new Float32Array(p));for(let M=0,y=d;M!==_;++M,y+=4)o.copy(h[M]).applyMatrix4(v,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}function xb(n){let e=new WeakMap;function t(o,a){return a===vu?o.mapping=Ks:a===yu&&(o.mapping=Lr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===vu||a===yu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ka(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Js=4,Eg=[.125,.215,.35,.446,.526,.582],Br=20,_b=256,wl=new Ys,Cg=new Xe,Ld=null,Dd=0,Nd=0,Ud=!1,vb=new F,fh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:o=256,position:a=vb}=r;Ld=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ig(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ld,Dd,Nd),this._renderer.xr.enabled=Ud,e.scissorTest=!1,qo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ks||e.mapping===Lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ld=this._renderer.getRenderTarget(),Dd=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Ud=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:Ji,format:ri,colorSpace:xn,depthBuffer:!1},s=Rg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rg(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=yb(r)),this._blurMaterial=bb(r,e,t),this._ggxMaterial=Mb(r,e,t)}return s}_compileMaterial(e){let t=new at(new Tt,e);this._renderer.compile(t,wl)}_sceneToCubeUV(e,t,i,s,r){let l=new jt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Cg),h.toneMapping=Ri,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new at(new Jt,new It({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,x=_.material,p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(Cg),p=!0);for(let M=0;M<6;M++){let y=M%3;y===0?(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[M],r.y,r.z)):y===1?(l.up.set(0,0,c[M]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[M],r.z)):(l.up.set(0,c[M],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[M]));let T=this._cubeSize;qo(s,y*T,M>2?T:0,T,T),h.setRenderTarget(s),p&&h.render(_,l),h.render(e,l)}h.toneMapping=d,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ks||e.mapping===Lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ig());let r=s?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;qo(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,wl)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u),f=0+c*1.25,d=h*f,{_lodMax:g}=this,_=this._sizeLods[i],x=3*_*(i>g-Js?i-g+Js:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=g-t,qo(r,x,p,3*_,2*_),s.setRenderTarget(r),s.render(a,wl),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,qo(e,x,p,3*_,2*_),s.setRenderTarget(e),s.render(a,wl)}_blur(e,t,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,s,"latitudinal",r),this._halfBlur(o,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&We("blur direction must be either latitudinal or longitudinal!");let u=3,h=this._lodMeshes[s];h.material=c;let f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Br-1),_=r/g,x=isFinite(r)?1+Math.floor(u*_):Br;x>Br&&ze(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Br}`);let p=[],v=0;for(let P=0;P<Br;++P){let O=P/_,b=Math.exp(-O*O/2);p.push(b),P===0?v+=b:P<x&&(v+=2*b)}for(let P=0;P<p.length;P++)p[P]=p[P]/v;f.envMap.value=e.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-i;let y=this._sizeLods[s],T=3*y*(s>M-Js?s-M+Js:0),C=4*(this._cubeSize-y);qo(t,T,C,3*y,2*y),l.setRenderTarget(t),l.render(h,wl)}};function yb(n){let e=[],t=[],i=[],s=n,r=n-Js+1+Eg.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Js?l=Eg[o-n+Js-1]:o===0&&(l=0),t.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,x=2,p=1,v=new Float32Array(_*g*d),M=new Float32Array(x*g*d),y=new Float32Array(p*g*d);for(let C=0;C<d;C++){let P=C%3*2/3-1,O=C>2?0:-1,b=[P,O,0,P+2/3,O,0,P+2/3,O+1,0,P,O,0,P+2/3,O+1,0,P,O+1,0];v.set(b,_*g*C),M.set(f,x*g*C);let S=[C,C,C,C,C,C];y.set(S,p*g*C)}let T=new Tt;T.setAttribute("position",new Lt(v,_)),T.setAttribute("uv",new Lt(M,x)),T.setAttribute("faceIndex",new Lt(y,p)),i.push(new at(T,null)),s>Js&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function Rg(n,e,t){let i=new Pn(n,e,t);return i.texture.mapping=_l,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qo(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Mb(n,e,t){return new $t({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:_b,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ph(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function bb(n,e,t){let i=new Float32Array(Br),s=new F(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:Br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Ig(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Pg(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function ph(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Sb(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===vu||l===yu,u=l===Ks||l===Lr;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new fh(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new fh(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function wb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&wo("WebGLRenderer: "+i+" extension not supported."),s}}}function Tb(n,e,t,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,_=0;if(d!==null){let v=d.array;_=d.version;for(let M=0,y=v.length;M<y;M+=3){let T=v[M+0],C=v[M+1],P=v[M+2];f.push(T,C,C,P,P,T)}}else if(g!==void 0){let v=g.array;_=g.version;for(let M=0,y=v.length/3-1;M<y;M+=3){let T=M+0,C=M+1,P=M+2;f.push(T,C,C,P,P,T)}}else return;let x=new(wd(f)?Fa:Oa)(f,1);x.version=_;let p=r.get(h);p&&e.remove(p),r.set(h,x)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Ab(n,e,t){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*o,g),t.update(d,i,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let x=0;for(let p=0;p<g;p++)x+=d[p];t.update(x,i,1)}function h(f,d,g,_){if(g===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{x.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*_[v];t.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Eb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(r/3);break;case n.LINES:t.lines+=a*(r/2);break;case n.LINE_STRIP:t.lines+=a*(r-1);break;case n.LINE_LOOP:t.lines+=a*r;break;case n.POINTS:t.points+=a*r;break;default:We("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Cb(n,e,t){let i=new WeakMap,s=new Rt;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let b=function(){P.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let C=new Float32Array(y*T*4*h),P=new Ua(C,y,T,h);P.type=si,P.needsUpdate=!0;let O=M*4;for(let S=0;S<h;S++){let L=x[S],k=p[S],G=v[S],j=y*T*4*S;for(let U=0;U<L.count;U++){let Y=U*O;d===!0&&(s.fromBufferAttribute(L,U),C[j+Y+0]=s.x,C[j+Y+1]=s.y,C[j+Y+2]=s.z,C[j+Y+3]=0),g===!0&&(s.fromBufferAttribute(k,U),C[j+Y+4]=s.x,C[j+Y+5]=s.y,C[j+Y+6]=s.z,C[j+Y+7]=0),_===!0&&(s.fromBufferAttribute(G,U),C[j+Y+8]=s.x,C[j+Y+9]=s.y,C[j+Y+10]=s.z,C[j+Y+11]=G.itemSize===4?s.w:1)}}f={count:h,texture:P,size:new Ee(y,T)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Rb(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Ib={[ad]:"LINEAR_TONE_MAPPING",[ld]:"REINHARD_TONE_MAPPING",[cd]:"CINEON_TONE_MAPPING",[ud]:"ACES_FILMIC_TONE_MAPPING",[fd]:"AGX_TONE_MAPPING",[dd]:"NEUTRAL_TONE_MAPPING",[hd]:"CUSTOM_TONE_MAPPING"};function Pb(n,e,t,i,s){let r=new Pn(e,t,{type:n,depthBuffer:i,stencilBuffer:s}),o=new Pn(e,t,{type:Ji,depthBuffer:!1,stencilBuffer:!1}),a=new Tt;a.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),a.setAttribute("uv",new $e([0,2,0,0,2,0],2));let l=new nu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new at(a,l),u=new Ys(-1,1,1,-1,0,1),h=null,f=null,d=!1,g,_=null,x=[],p=!1;this.setSize=function(v,M){r.setSize(v,M),o.setSize(v,M);for(let y=0;y<x.length;y++){let T=x[y];T.setSize&&T.setSize(v,M)}},this.setEffects=function(v){x=v,p=x.length>0&&x[0].isRenderPass===!0;let M=r.width,y=r.height;for(let T=0;T<x.length;T++){let C=x[T];C.setSize&&C.setSize(M,y)}},this.begin=function(v,M){if(d||v.toneMapping===Ri&&x.length===0)return!1;if(_=M,M!==null){let y=M.width,T=M.height;(r.width!==y||r.height!==T)&&this.setSize(y,T)}return p===!1&&v.setRenderTarget(r),g=v.toneMapping,v.toneMapping=Ri,!0},this.hasRenderPass=function(){return p},this.end=function(v,M){v.toneMapping=g,d=!0;let y=r,T=o;for(let C=0;C<x.length;C++){let P=x[C];if(P.enabled!==!1&&(P.render(v,T,y,M),P.needsSwap!==!1)){let O=y;y=T,T=O}}if(h!==v.outputColorSpace||f!==v.toneMapping){h=v.outputColorSpace,f=v.toneMapping,l.defines={},st.getTransfer(h)===pt&&(l.defines.SRGB_TRANSFER="");let C=Ib[f];C&&(l.defines[C]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,v.setRenderTarget(_),v.render(c,u),_=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){r.dispose(),o.dispose(),a.dispose(),l.dispose()}}var jg=new rn,Bd=new qs(1,1),Jg=new Ua,$g=new qc,Qg=new za,Lg=[],Dg=[],Ng=new Float32Array(16),Ug=new Float32Array(9),Og=new Float32Array(4);function Zo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Lg[s];if(r===void 0&&(r=new Float32Array(s),Lg[s]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(r,a)}return r}function on(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function an(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function mh(n,e){let t=Dg[e];t===void 0&&(t=new Int32Array(e),Dg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Lb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2fv(this.addr,e),an(t,e)}}function Nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;n.uniform3fv(this.addr,e),an(t,e)}}function Ub(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4fv(this.addr,e),an(t,e)}}function Ob(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,i))return;Og.set(i),n.uniformMatrix2fv(this.addr,!1,Og),an(t,i)}}function Fb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,i))return;Ug.set(i),n.uniformMatrix3fv(this.addr,!1,Ug),an(t,i)}}function Bb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,i))return;Ng.set(i),n.uniformMatrix4fv(this.addr,!1,Ng),an(t,i)}}function zb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function kb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2iv(this.addr,e),an(t,e)}}function Vb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3iv(this.addr,e),an(t,e)}}function Gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4iv(this.addr,e),an(t,e)}}function Hb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2uiv(this.addr,e),an(t,e)}}function Xb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3uiv(this.addr,e),an(t,e)}}function qb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4uiv(this.addr,e),an(t,e)}}function Yb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Bd.compareFunction=t.isReversedDepthBuffer()?lh:ah,r=Bd):r=jg,t.setTexture2D(e||r,s)}function Zb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||$g,s)}function Kb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Qg,s)}function jb(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Jg,s)}function Jb(n){switch(n){case 5126:return Lb;case 35664:return Db;case 35665:return Nb;case 35666:return Ub;case 35674:return Ob;case 35675:return Fb;case 35676:return Bb;case 5124:case 35670:return zb;case 35667:case 35671:return kb;case 35668:case 35672:return Vb;case 35669:case 35673:return Gb;case 5125:return Hb;case 36294:return Wb;case 36295:return Xb;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return Yb;case 35679:case 36299:case 36307:return Zb;case 35680:case 36300:case 36308:case 36293:return Kb;case 36289:case 36303:case 36311:case 36292:return jb}}function $b(n,e){n.uniform1fv(this.addr,e)}function Qb(n,e){let t=Zo(e,this.size,2);n.uniform2fv(this.addr,t)}function eS(n,e){let t=Zo(e,this.size,3);n.uniform3fv(this.addr,t)}function tS(n,e){let t=Zo(e,this.size,4);n.uniform4fv(this.addr,t)}function nS(n,e){let t=Zo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function iS(n,e){let t=Zo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function sS(n,e){let t=Zo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rS(n,e){n.uniform1iv(this.addr,e)}function oS(n,e){n.uniform2iv(this.addr,e)}function aS(n,e){n.uniform3iv(this.addr,e)}function lS(n,e){n.uniform4iv(this.addr,e)}function cS(n,e){n.uniform1uiv(this.addr,e)}function uS(n,e){n.uniform2uiv(this.addr,e)}function hS(n,e){n.uniform3uiv(this.addr,e)}function fS(n,e){n.uniform4uiv(this.addr,e)}function dS(n,e,t){let i=this.cache,s=e.length,r=mh(t,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Bd:o=jg;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function pS(n,e,t){let i=this.cache,s=e.length,r=mh(t,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||$g,r[o])}function mS(n,e,t){let i=this.cache,s=e.length,r=mh(t,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Qg,r[o])}function gS(n,e,t){let i=this.cache,s=e.length,r=mh(t,s);on(i,r)||(n.uniform1iv(this.addr,r),an(i,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Jg,r[o])}function xS(n){switch(n){case 5126:return $b;case 35664:return Qb;case 35665:return eS;case 35666:return tS;case 35674:return nS;case 35675:return iS;case 35676:return sS;case 5124:case 35670:return rS;case 35667:case 35671:return oS;case 35668:case 35672:return aS;case 35669:case 35673:return lS;case 5125:return cS;case 36294:return uS;case 36295:return hS;case 36296:return fS;case 35678:case 36198:case 36298:case 36306:case 35682:return dS;case 35679:case 36299:case 36307:return pS;case 35680:case 36300:case 36308:case 36293:return mS;case 36289:case 36303:case 36311:case 36292:return gS}}var zd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Jb(t.type)}},kd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xS(t.type)}},Vd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],i)}}},Od=/(\w+)(\])?(\[|\.)?/g;function Fg(n,e){n.seq.push(e),n.map[e.id]=e}function _S(n,e,t){let i=n.name,s=i.length;for(Od.lastIndex=0;;){let r=Od.exec(i),o=Od.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fg(t,c===void 0?new zd(a,n,e):new kd(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Vd(a),Fg(t,h)),t=h}}}var Yo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);_S(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&i.push(o)}return i}};function Bg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var vS=37297,yS=0;function MS(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var zg=new Je;function bS(n){st._getMatrix(zg,st.workingColorSpace,n);let e=`mat3( ${zg.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case La:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function kg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+MS(n.getShaderSource(e),a)}else return r}function SS(n,e){let t=bS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var wS={[ad]:"Linear",[ld]:"Reinhard",[cd]:"Cineon",[ud]:"ACESFilmic",[fd]:"AgX",[dd]:"Neutral",[hd]:"Custom"};function TS(n,e){let t=wS[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hh=new F;function AS(){st.getLuminanceCoefficients(hh);let n=hh.x.toFixed(4),e=hh.y.toFixed(4),t=hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ES(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function CS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function RS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Al(n){return n!==""}function Vg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var IS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gd(n){return n.replace(IS,LS)}var PS=new Map;function LS(n,e){let t=Qe[e];if(t===void 0){let i=PS.get(e);if(i!==void 0)t=Qe[i],ze('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Gd(t)}var DS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hg(n){return n.replace(DS,NS)}function NS(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var US={[gl]:"SHADOWMAP_TYPE_PCF",[Vo]:"SHADOWMAP_TYPE_VSM"};function OS(n){return US[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var FS={[Ks]:"ENVMAP_TYPE_CUBE",[Lr]:"ENVMAP_TYPE_CUBE",[_l]:"ENVMAP_TYPE_CUBE_UV"};function BS(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":FS[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var zS={[Lr]:"ENVMAP_MODE_REFRACTION"};function kS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":zS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var VS={[od]:"ENVMAP_BLENDING_MULTIPLY",[rg]:"ENVMAP_BLENDING_MIX",[og]:"ENVMAP_BLENDING_ADD"};function GS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":VS[n.combine]||"ENVMAP_BLENDING_NONE"}function HS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function WS(n,e,t,i){let s=n.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=OS(t),c=BS(t),u=kS(t),h=GS(t),f=HS(t),d=ES(t),g=CS(r),_=s.createProgram(),x,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Al).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Al).join(`
`),p.length>0&&(p+=`
`)):(x=[Wg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),p=[Wg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Ri?TS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,SS("linearToOutputTexel",t.outputColorSpace),AS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Al).join(`
`)),o=Gd(o),o=Vg(o,t),o=Gg(o,t),a=Gd(a),a=Vg(a,t),a=Gg(a,t),o=Hg(o),a=Hg(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=v+x+o,y=v+p+a,T=Bg(s,s.VERTEX_SHADER,M),C=Bg(s,s.FRAGMENT_SHADER,y);s.attachShader(_,T),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function P(L){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(T)||"",j=s.getShaderInfoLog(C)||"",U=k.trim(),Y=G.trim(),Z=j.trim(),ce=!0,pe=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ce=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,C);else{let Ae=kg(s,T,"vertex"),ge=kg(s,C,"fragment");We("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+U+`
`+Ae+`
`+ge)}else U!==""?ze("WebGLProgram: Program Info Log:",U):(Y===""||Z==="")&&(pe=!1);pe&&(L.diagnostics={runnable:ce,programLog:U,vertexShader:{log:Y,prefix:x},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(T),s.deleteShader(C),O=new Yo(s,_),b=RS(s,_)}let O;this.getUniforms=function(){return O===void 0&&P(this),O};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,vS)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yS++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=C,this}var XS=0,Hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Wd(e),t.set(e,i)),i}},Wd=class{constructor(e){this.id=XS++,this.code=e,this.usedTimes=0}};function qS(n,e,t,i,s,r,o){let a=new Ao,l=new Hd,c=new Set,u=[],h=new Map,f=s.logarithmicDepthBuffer,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function x(b,S,L,k,G){let j=k.fog,U=G.geometry,Y=b.isMeshStandardMaterial?k.environment:null,Z=(b.isMeshStandardMaterial?t:e).get(b.envMap||Y),ce=Z&&Z.mapping===_l?Z.image.height:null,pe=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&ze("WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let Ae=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ge=Ae!==void 0?Ae.length:0,qe=0;U.morphAttributes.position!==void 0&&(qe=1),U.morphAttributes.normal!==void 0&&(qe=2),U.morphAttributes.color!==void 0&&(qe=3);let Fe,tt,ot,w;if(pe){let _t=Qi[pe];Fe=_t.vertexShader,tt=_t.fragmentShader}else Fe=b.vertexShader,tt=b.fragmentShader,l.update(b),ot=l.getVertexShaderID(b),w=l.getFragmentShaderID(b);let D=n.getRenderTarget(),V=n.state.buffers.depth.getReversed(),fe=G.isInstancedMesh===!0,W=G.isBatchedMesh===!0,se=!!b.map,Se=!!b.matcap,de=!!Z,X=!!b.aoMap,he=!!b.lightMap,z=!!b.bumpMap,E=!!b.normalMap,A=!!b.displacementMap,ae=!!b.emissiveMap,$=!!b.metalnessMap,Me=!!b.roughnessMap,te=b.anisotropy>0,R=b.clearcoat>0,m=b.dispersion>0,B=b.iridescence>0,H=b.sheen>0,me=b.transmission>0,le=te&&!!b.anisotropyMap,Le=R&&!!b.clearcoatMap,ve=R&&!!b.clearcoatNormalMap,xe=R&&!!b.clearcoatRoughnessMap,Ue=B&&!!b.iridescenceMap,_e=B&&!!b.iridescenceThicknessMap,q=H&&!!b.sheenColorMap,J=H&&!!b.sheenRoughnessMap,Q=!!b.specularMap,ie=!!b.specularColorMap,ye=!!b.specularIntensityMap,N=me&&!!b.transmissionMap,re=me&&!!b.thicknessMap,ne=!!b.gradientMap,we=!!b.alphaMap,Te=b.alphaTest>0,be=!!b.alphaHash,Re=!!b.extensions,Ke=Ri;b.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ke=n.toneMapping);let Et={shaderID:pe,shaderType:b.type,shaderName:b.name,vertexShader:Fe,fragmentShader:tt,defines:b.defines,customVertexShaderID:ot,customFragmentShaderID:w,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:W,batchingColor:W&&G._colorsTexture!==null,instancing:fe,instancingColor:fe&&G.instanceColor!==null,instancingMorph:fe&&G.morphTexture!==null,outputColorSpace:D===null?n.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:xn,alphaToCoverage:!!b.alphaToCoverage,map:se,matcap:Se,envMap:de,envMapMode:de&&Z.mapping,envMapCubeUVHeight:ce,aoMap:X,lightMap:he,bumpMap:z,normalMap:E,displacementMap:A,emissiveMap:ae,normalMapObjectSpace:E&&b.normalMapType===ug,normalMapTangentSpace:E&&b.normalMapType===bd,metalnessMap:$,roughnessMap:Me,anisotropy:te,anisotropyMap:le,clearcoat:R,clearcoatMap:Le,clearcoatNormalMap:ve,clearcoatRoughnessMap:xe,dispersion:m,iridescence:B,iridescenceMap:Ue,iridescenceThicknessMap:_e,sheen:H,sheenColorMap:q,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ie,specularIntensityMap:ye,transmission:me,transmissionMap:N,thicknessMap:re,gradientMap:ne,opaque:b.transparent===!1&&b.blending===vr&&b.alphaToCoverage===!1,alphaMap:we,alphaTest:Te,alphaHash:be,combine:b.combine,mapUv:se&&_(b.map.channel),aoMapUv:X&&_(b.aoMap.channel),lightMapUv:he&&_(b.lightMap.channel),bumpMapUv:z&&_(b.bumpMap.channel),normalMapUv:E&&_(b.normalMap.channel),displacementMapUv:A&&_(b.displacementMap.channel),emissiveMapUv:ae&&_(b.emissiveMap.channel),metalnessMapUv:$&&_(b.metalnessMap.channel),roughnessMapUv:Me&&_(b.roughnessMap.channel),anisotropyMapUv:le&&_(b.anisotropyMap.channel),clearcoatMapUv:Le&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ve&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:q&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:J&&_(b.sheenRoughnessMap.channel),specularMapUv:Q&&_(b.specularMap.channel),specularColorMapUv:ie&&_(b.specularColorMap.channel),specularIntensityMapUv:ye&&_(b.specularIntensityMap.channel),transmissionMapUv:N&&_(b.transmissionMap.channel),thicknessMapUv:re&&_(b.thicknessMap.channel),alphaMapUv:we&&_(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(E||te),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!U.attributes.uv&&(se||we),fog:!!j,useFog:b.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:V,skinning:G.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:qe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ke,decodeVideoTexture:se&&b.map.isVideoTexture===!0&&st.getTransfer(b.map.colorSpace)===pt,decodeVideoTextureEmissive:ae&&b.emissiveMap.isVideoTexture===!0&&st.getTransfer(b.emissiveMap.colorSpace)===pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===wn,flipSided:b.side===vn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Re&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&b.extensions.multiDraw===!0||W)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(v(S,b),M(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function v(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let S=g[b.type],L;if(S){let k=Qi[S];L=yg.clone(k.uniforms)}else L=b.uniforms;return L}function T(b,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new WS(n,S,b,r),u.push(L),h.set(S,L)),L}function C(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),h.delete(b.cacheKey),b.destroy()}}function P(b){l.remove(b)}function O(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:C,releaseShaderCache:P,programs:u,dispose:O}}function YS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function ZS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Xg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qg(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function o(h,f,d,g,_,x){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:x},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=x),e++,p}function a(h,f,d,g,_,x){let p=o(h,f,d,g,_,x);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(h,f,d,g,_,x){let p=o(h,f,d,g,_,x);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||ZS),i.length>1&&i.sort(f||Xg),s.length>1&&s.sort(f||Xg)}function u(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function KS(){let n=new WeakMap;function e(i,s){let r=n.get(i),o;return r===void 0?(o=new qg,n.set(i,[o])):s>=r.length?(o=new qg,r.push(o)):o=r[s],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function jS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new Xe};break;case"SpotLight":t={position:new F,direction:new F,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function JS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $S=0;function QS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ew(n){let e=new jS,t=JS(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let s=new F,r=new Ze,o=new Ze;function a(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,g=0,_=0,x=0,p=0,v=0,M=0,y=0,T=0,C=0,P=0;c.sort(QS);for(let b=0,S=c.length;b<S;b++){let L=c[b],k=L.color,G=L.intensity,j=L.distance,U=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Nr?U=L.shadow.map.texture:U=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=k.r*G,h+=k.g*G,f+=k.b*G;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(L.sh.coefficients[Y],G);P++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,ce=t.get(L);ce.shadowIntensity=Z.intensity,ce.shadowBias=Z.bias,ce.shadowNormalBias=Z.normalBias,ce.shadowRadius=Z.radius,ce.shadowMapSize=Z.mapSize,i.directionalShadow[d]=ce,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=L.shadow.matrix,v++}i.directional[d]=Y,d++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(k).multiplyScalar(G),Y.distance=j,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[_]=Y;let Z=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,Z.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[_]=Z.matrix,L.castShadow){let ce=t.get(L);ce.shadowIntensity=Z.intensity,ce.shadowBias=Z.bias,ce.shadowNormalBias=Z.normalBias,ce.shadowRadius=Z.radius,ce.shadowMapSize=Z.mapSize,i.spotShadow[_]=ce,i.spotShadowMap[_]=U,y++}_++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(k).multiplyScalar(G),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[x]=Y,x++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let Z=L.shadow,ce=t.get(L);ce.shadowIntensity=Z.intensity,ce.shadowBias=Z.bias,ce.shadowNormalBias=Z.normalBias,ce.shadowRadius=Z.radius,ce.shadowMapSize=Z.mapSize,ce.shadowCameraNear=Z.camera.near,ce.shadowCameraFar=Z.camera.far,i.pointShadow[g]=ce,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=L.shadow.matrix,M++}i.point[g]=Y,g++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(G),Y.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[p]=Y,p++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let O=i.hash;(O.directionalLength!==d||O.pointLength!==g||O.spotLength!==_||O.rectAreaLength!==x||O.hemiLength!==p||O.numDirectionalShadows!==v||O.numPointShadows!==M||O.numSpotShadows!==y||O.numSpotMaps!==T||O.numLightProbes!==P)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=x,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=y+T-C,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=P,O.directionalLength=d,O.pointLength=g,O.spotLength=_,O.rectAreaLength=x,O.hemiLength=p,O.numDirectionalShadows=v,O.numPointShadows=M,O.numSpotShadows=y,O.numSpotMaps=T,O.numLightProbes=P,i.version=$S++)}function l(c,u){let h=0,f=0,d=0,g=0,_=0,x=u.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let M=c[p];if(M.isDirectionalLight){let y=i.directional[h];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),h++}else if(M.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),d++}else if(M.isRectAreaLight){let y=i.rectArea[g];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(M.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(x),_++}}}return{setup:a,setupView:l,state:i}}function Yg(n){let e=new ew(n),t=[],i=[];function s(u){c.camera=u,t.length=0,i.length=0}function r(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function tw(n){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Yg(n),e.set(s,[a])):r>=o.length?(a=new Yg(n),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var nw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sw=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],rw=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Zg=new Ze,Tl=new F,Fd=new F;function ow(n,e,t){let i=new Lo,s=new Ee,r=new Ee,o=new Rt,a=new iu,l=new su,c={},u=t.maxTextureSize,h={[Ei]:vn,[vn]:Ei,[wn]:wn},f=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:nw,fragmentShader:iw}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Tt;g.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new at(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let p=this.type;this.render=function(C,P,O){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;C.type===k0&&(ze("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),C.type=gl);let b=n.getRenderTarget(),S=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(ji),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let G=p!==this.type;G&&P.traverse(function(j){j.material&&(Array.isArray(j.material)?j.material.forEach(U=>U.needsUpdate=!0):j.material.needsUpdate=!0)});for(let j=0,U=C.length;j<U;j++){let Y=C[j],Z=Y.shadow;if(Z===void 0){ze("WebGLShadowMap:",Y,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let ce=Z.getFrameExtents();if(s.multiply(ce),r.copy(Z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ce.x),s.x=r.x*ce.x,Z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ce.y),s.y=r.y*ce.y,Z.mapSize.y=r.y)),Z.map===null||G===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Vo){if(Y.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Pn(s.x,s.y,{format:Nr,type:Ji,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),Z.map.texture.name=Y.name+".shadowMap",Z.map.depthTexture=new qs(s.x,s.y,si),Z.map.depthTexture.name=Y.name+".shadowMapDepth",Z.map.depthTexture.format=Xi,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Xt,Z.map.depthTexture.magFilter=Xt}else{Y.isPointLight?(Z.map=new ka(s.x),Z.map.depthTexture=new jc(s.x,Ii)):(Z.map=new Pn(s.x,s.y),Z.map.depthTexture=new qs(s.x,s.y,Ii)),Z.map.depthTexture.name=Y.name+".shadowMap",Z.map.depthTexture.format=Xi;let Ae=n.state.buffers.depth.getReversed();this.type===gl?(Z.map.depthTexture.compareFunction=Ae?lh:ah,Z.map.depthTexture.minFilter=Bt,Z.map.depthTexture.magFilter=Bt):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Xt,Z.map.depthTexture.magFilter=Xt)}Z.camera.updateProjectionMatrix()}let pe=Z.map.isWebGLCubeRenderTarget?6:1;for(let Ae=0;Ae<pe;Ae++){if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,Ae),n.clear();else{Ae===0&&(n.setRenderTarget(Z.map),n.clear());let ge=Z.getViewport(Ae);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),k.viewport(o)}if(Y.isPointLight){let ge=Z.camera,qe=Z.matrix,Fe=Y.distance||ge.far;Fe!==ge.far&&(ge.far=Fe,ge.updateProjectionMatrix()),Tl.setFromMatrixPosition(Y.matrixWorld),ge.position.copy(Tl),Fd.copy(ge.position),Fd.add(sw[Ae]),ge.up.copy(rw[Ae]),ge.lookAt(Fd),ge.updateMatrixWorld(),qe.makeTranslation(-Tl.x,-Tl.y,-Tl.z),Zg.multiplyMatrices(ge.projectionMatrix,ge.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Zg,ge.coordinateSystem,ge.reversedDepth)}else Z.updateMatrices(Y);i=Z.getFrustum(),y(P,O,Z.camera,Y,this.type)}Z.isPointLightShadow!==!0&&this.type===Vo&&v(Z,O),Z.needsUpdate=!1}p=this.type,x.needsUpdate=!1,n.setRenderTarget(b,S,L)};function v(C,P){let O=e.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Pn(s.x,s.y,{format:Nr,type:Ji})),f.uniforms.shadow_pass.value=C.map.depthTexture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(P,null,O,f,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(P,null,O,d,_,null)}function M(C,P,O,b){let S=null,L=O.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(L!==void 0)S=L;else if(S=O.isPointLight===!0?l:a,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let k=S.uuid,G=P.uuid,j=c[k];j===void 0&&(j={},c[k]=j);let U=j[G];U===void 0&&(U=S.clone(),j[G]=U,P.addEventListener("dispose",T)),S=U}if(S.visible=P.visible,S.wireframe=P.wireframe,b===Vo?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:h[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,O.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let k=n.properties.get(S);k.light=O}return S}function y(C,P,O,b,S){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Vo)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,C.matrixWorld);let G=e.update(C),j=C.material;if(Array.isArray(j)){let U=G.groups;for(let Y=0,Z=U.length;Y<Z;Y++){let ce=U[Y],pe=j[ce.materialIndex];if(pe&&pe.visible){let Ae=M(C,pe,b,S);C.onBeforeShadow(n,C,P,O,G,Ae,ce),n.renderBufferDirect(O,null,G,Ae,C,ce),C.onAfterShadow(n,C,P,O,G,Ae,ce)}}}else if(j.visible){let U=M(C,j,b,S);C.onBeforeShadow(n,C,P,O,G,U,null),n.renderBufferDirect(O,null,G,U,C,null),C.onAfterShadow(n,C,P,O,G,U,null)}}let k=C.children;for(let G=0,j=k.length;G<j;G++)y(k[G],P,O,b,S)}function T(C){C.target.removeEventListener("dispose",T);for(let O in c){let b=c[O],S=C.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var aw={[fu]:du,[pu]:xu,[mu]:_u,[yr]:gu,[du]:fu,[xu]:pu,[_u]:mu,[gu]:yr};function lw(n,e){function t(){let N=!1,re=new Rt,ne=null,we=new Rt(0,0,0,0);return{setMask:function(Te){ne!==Te&&!N&&(n.colorMask(Te,Te,Te,Te),ne=Te)},setLocked:function(Te){N=Te},setClear:function(Te,be,Re,Ke,Et){Et===!0&&(Te*=Ke,be*=Ke,Re*=Ke),re.set(Te,be,Re,Ke),we.equals(re)===!1&&(n.clearColor(Te,be,Re,Ke),we.copy(re))},reset:function(){N=!1,ne=null,we.set(-1,0,0,0)}}}function i(){let N=!1,re=!1,ne=null,we=null,Te=null;return{setReversed:function(be){if(re!==be){let Re=e.get("EXT_clip_control");be?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),re=be;let Ke=Te;Te=null,this.setClear(Ke)}},getReversed:function(){return re},setTest:function(be){be?D(n.DEPTH_TEST):V(n.DEPTH_TEST)},setMask:function(be){ne!==be&&!N&&(n.depthMask(be),ne=be)},setFunc:function(be){if(re&&(be=aw[be]),we!==be){switch(be){case fu:n.depthFunc(n.NEVER);break;case du:n.depthFunc(n.ALWAYS);break;case pu:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case mu:n.depthFunc(n.EQUAL);break;case gu:n.depthFunc(n.GEQUAL);break;case xu:n.depthFunc(n.GREATER);break;case _u:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=be}},setLocked:function(be){N=be},setClear:function(be){Te!==be&&(re&&(be=1-be),n.clearDepth(be),Te=be)},reset:function(){N=!1,ne=null,we=null,Te=null,re=!1}}}function s(){let N=!1,re=null,ne=null,we=null,Te=null,be=null,Re=null,Ke=null,Et=null;return{setTest:function(_t){N||(_t?D(n.STENCIL_TEST):V(n.STENCIL_TEST))},setMask:function(_t){re!==_t&&!N&&(n.stencilMask(_t),re=_t)},setFunc:function(_t,ki,as){(ne!==_t||we!==ki||Te!==as)&&(n.stencilFunc(_t,ki,as),ne=_t,we=ki,Te=as)},setOp:function(_t,ki,as){(be!==_t||Re!==ki||Ke!==as)&&(n.stencilOp(_t,ki,as),be=_t,Re=ki,Ke=as)},setLocked:function(_t){N=_t},setClear:function(_t){Et!==_t&&(n.clearStencil(_t),Et=_t)},reset:function(){N=!1,re=null,ne=null,we=null,Te=null,be=null,Re=null,Ke=null,Et=null}}}let r=new t,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,_=!1,x=null,p=null,v=null,M=null,y=null,T=null,C=null,P=new Xe(0,0,0),O=0,b=!1,S=null,L=null,k=null,G=null,j=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,Z=0,ce=n.getParameter(n.VERSION);ce.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(ce)[1]),Y=Z>=1):ce.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),Y=Z>=2);let pe=null,Ae={},ge=n.getParameter(n.SCISSOR_BOX),qe=n.getParameter(n.VIEWPORT),Fe=new Rt().fromArray(ge),tt=new Rt().fromArray(qe);function ot(N,re,ne,we){let Te=new Uint8Array(4),be=n.createTexture();n.bindTexture(N,be),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<ne;Re++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(re+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return be}let w={};w[n.TEXTURE_2D]=ot(n.TEXTURE_2D,n.TEXTURE_2D,1),w[n.TEXTURE_CUBE_MAP]=ot(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),w[n.TEXTURE_2D_ARRAY]=ot(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),w[n.TEXTURE_3D]=ot(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),D(n.DEPTH_TEST),o.setFunc(yr),z(!1),E(id),D(n.CULL_FACE),X(ji);function D(N){u[N]!==!0&&(n.enable(N),u[N]=!0)}function V(N){u[N]!==!1&&(n.disable(N),u[N]=!1)}function fe(N,re){return h[N]!==re?(n.bindFramebuffer(N,re),h[N]=re,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=re),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=re),!0):!1}function W(N,re){let ne=d,we=!1;if(N){ne=f.get(re),ne===void 0&&(ne=[],f.set(re,ne));let Te=N.textures;if(ne.length!==Te.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let be=0,Re=Te.length;be<Re;be++)ne[be]=n.COLOR_ATTACHMENT0+be;ne.length=Te.length,we=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,we=!0);we&&n.drawBuffers(ne)}function se(N){return g!==N?(n.useProgram(N),g=N,!0):!1}let Se={[Gs]:n.FUNC_ADD,[G0]:n.FUNC_SUBTRACT,[H0]:n.FUNC_REVERSE_SUBTRACT};Se[W0]=n.MIN,Se[X0]=n.MAX;let de={[q0]:n.ZERO,[Y0]:n.ONE,[Z0]:n.SRC_COLOR,[Vc]:n.SRC_ALPHA,[eg]:n.SRC_ALPHA_SATURATE,[$0]:n.DST_COLOR,[j0]:n.DST_ALPHA,[K0]:n.ONE_MINUS_SRC_COLOR,[Gc]:n.ONE_MINUS_SRC_ALPHA,[Q0]:n.ONE_MINUS_DST_COLOR,[J0]:n.ONE_MINUS_DST_ALPHA,[tg]:n.CONSTANT_COLOR,[ng]:n.ONE_MINUS_CONSTANT_COLOR,[ig]:n.CONSTANT_ALPHA,[sg]:n.ONE_MINUS_CONSTANT_ALPHA};function X(N,re,ne,we,Te,be,Re,Ke,Et,_t){if(N===ji){_===!0&&(V(n.BLEND),_=!1);return}if(_===!1&&(D(n.BLEND),_=!0),N!==V0){if(N!==x||_t!==b){if((p!==Gs||y!==Gs)&&(n.blendEquation(n.FUNC_ADD),p=Gs,y=Gs),_t)switch(N){case vr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xl:n.blendFunc(n.ONE,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:We("WebGLState: Invalid blending: ",N);break}else switch(N){case vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case sd:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rd:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",N);break}v=null,M=null,T=null,C=null,P.set(0,0,0),O=0,x=N,b=_t}return}Te=Te||re,be=be||ne,Re=Re||we,(re!==p||Te!==y)&&(n.blendEquationSeparate(Se[re],Se[Te]),p=re,y=Te),(ne!==v||we!==M||be!==T||Re!==C)&&(n.blendFuncSeparate(de[ne],de[we],de[be],de[Re]),v=ne,M=we,T=be,C=Re),(Ke.equals(P)===!1||Et!==O)&&(n.blendColor(Ke.r,Ke.g,Ke.b,Et),P.copy(Ke),O=Et),x=N,b=!1}function he(N,re){N.side===wn?V(n.CULL_FACE):D(n.CULL_FACE);let ne=N.side===vn;re&&(ne=!ne),z(ne),N.blending===vr&&N.transparent===!1?X(ji):X(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let we=N.stencilWrite;a.setTest(we),we&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ae(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?D(n.SAMPLE_ALPHA_TO_COVERAGE):V(n.SAMPLE_ALPHA_TO_COVERAGE)}function z(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function E(N){N!==B0?(D(n.CULL_FACE),N!==L&&(N===id?n.cullFace(n.BACK):N===z0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):V(n.CULL_FACE),L=N}function A(N){N!==k&&(Y&&n.lineWidth(N),k=N)}function ae(N,re,ne){N?(D(n.POLYGON_OFFSET_FILL),(G!==re||j!==ne)&&(n.polygonOffset(re,ne),G=re,j=ne)):V(n.POLYGON_OFFSET_FILL)}function $(N){N?D(n.SCISSOR_TEST):V(n.SCISSOR_TEST)}function Me(N){N===void 0&&(N=n.TEXTURE0+U-1),pe!==N&&(n.activeTexture(N),pe=N)}function te(N,re,ne){ne===void 0&&(pe===null?ne=n.TEXTURE0+U-1:ne=pe);let we=Ae[ne];we===void 0&&(we={type:void 0,texture:void 0},Ae[ne]=we),(we.type!==N||we.texture!==re)&&(pe!==ne&&(n.activeTexture(ne),pe=ne),n.bindTexture(N,re||w[N]),we.type=N,we.texture=re)}function R(){let N=Ae[pe];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function m(){try{n.compressedTexImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function H(){try{n.texSubImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function me(){try{n.texSubImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function le(){try{n.compressedTexSubImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function ve(){try{n.texStorage2D(...arguments)}catch(N){We("WebGLState:",N)}}function xe(){try{n.texStorage3D(...arguments)}catch(N){We("WebGLState:",N)}}function Ue(){try{n.texImage2D(...arguments)}catch(N){We("WebGLState:",N)}}function _e(){try{n.texImage3D(...arguments)}catch(N){We("WebGLState:",N)}}function q(N){Fe.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Fe.copy(N))}function J(N){tt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),tt.copy(N))}function Q(N,re){let ne=c.get(re);ne===void 0&&(ne=new WeakMap,c.set(re,ne));let we=ne.get(N);we===void 0&&(we=n.getUniformBlockIndex(re,N.name),ne.set(N,we))}function ie(N,re){let we=c.get(re).get(N);l.get(re)!==we&&(n.uniformBlockBinding(re,we,N.__bindingPointIndex),l.set(re,we))}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},pe=null,Ae={},h={},f=new WeakMap,d=[],g=null,_=!1,x=null,p=null,v=null,M=null,y=null,T=null,C=null,P=new Xe(0,0,0),O=0,b=!1,S=null,L=null,k=null,G=null,j=null,Fe.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:D,disable:V,bindFramebuffer:fe,drawBuffers:W,useProgram:se,setBlending:X,setMaterial:he,setFlipSided:z,setCullFace:E,setLineWidth:A,setPolygonOffset:ae,setScissorTest:$,activeTexture:Me,bindTexture:te,unbindTexture:R,compressedTexImage2D:m,compressedTexImage3D:B,texImage2D:Ue,texImage3D:_e,updateUBOMapping:Q,uniformBlockBinding:ie,texStorage2D:ve,texStorage3D:xe,texSubImage2D:H,texSubImage3D:me,compressedTexSubImage2D:le,compressedTexSubImage3D:Le,scissor:q,viewport:J,reset:ye}}function cw(n,e,t,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,m){return d?new OffscreenCanvas(R,m):bo("canvas")}function _(R,m,B){let H=1,me=te(R);if((me.width>B||me.height>B)&&(H=B/Math.max(me.width,me.height)),H<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let le=Math.floor(H*me.width),Le=Math.floor(H*me.height);h===void 0&&(h=g(le,Le));let ve=m?g(le,Le):h;return ve.width=le,ve.height=Le,ve.getContext("2d").drawImage(R,0,0,le,Le),ze("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+le+"x"+Le+")."),ve}else return"data"in R&&ze("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),R;return R}function x(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,m,B,H,me=!1){if(R!==null){if(n[R]!==void 0)return n[R];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let le=m;if(m===n.RED&&(B===n.FLOAT&&(le=n.R32F),B===n.HALF_FLOAT&&(le=n.R16F),B===n.UNSIGNED_BYTE&&(le=n.R8)),m===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(le=n.R8UI),B===n.UNSIGNED_SHORT&&(le=n.R16UI),B===n.UNSIGNED_INT&&(le=n.R32UI),B===n.BYTE&&(le=n.R8I),B===n.SHORT&&(le=n.R16I),B===n.INT&&(le=n.R32I)),m===n.RG&&(B===n.FLOAT&&(le=n.RG32F),B===n.HALF_FLOAT&&(le=n.RG16F),B===n.UNSIGNED_BYTE&&(le=n.RG8)),m===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(le=n.RG8UI),B===n.UNSIGNED_SHORT&&(le=n.RG16UI),B===n.UNSIGNED_INT&&(le=n.RG32UI),B===n.BYTE&&(le=n.RG8I),B===n.SHORT&&(le=n.RG16I),B===n.INT&&(le=n.RG32I)),m===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(le=n.RGB8UI),B===n.UNSIGNED_SHORT&&(le=n.RGB16UI),B===n.UNSIGNED_INT&&(le=n.RGB32UI),B===n.BYTE&&(le=n.RGB8I),B===n.SHORT&&(le=n.RGB16I),B===n.INT&&(le=n.RGB32I)),m===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),B===n.UNSIGNED_INT&&(le=n.RGBA32UI),B===n.BYTE&&(le=n.RGBA8I),B===n.SHORT&&(le=n.RGBA16I),B===n.INT&&(le=n.RGBA32I)),m===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),m===n.RGBA){let Le=me?La:st.getTransfer(H);B===n.FLOAT&&(le=n.RGBA32F),B===n.HALF_FLOAT&&(le=n.RGBA16F),B===n.UNSIGNED_BYTE&&(le=Le===pt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function y(R,m){let B;return R?m===null||m===Ii||m===Wo?B=n.DEPTH24_STENCIL8:m===si?B=n.DEPTH32F_STENCIL8:m===Ho&&(B=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===Ii||m===Wo?B=n.DEPTH_COMPONENT24:m===si?B=n.DEPTH_COMPONENT32F:m===Ho&&(B=n.DEPTH_COMPONENT16),B}function T(R,m){return x(R)===!0||R.isFramebufferTexture&&R.minFilter!==Xt&&R.minFilter!==Bt?Math.log2(Math.max(m.width,m.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?m.mipmaps.length:1}function C(R){let m=R.target;m.removeEventListener("dispose",C),O(m),m.isVideoTexture&&u.delete(m)}function P(R){let m=R.target;m.removeEventListener("dispose",P),S(m)}function O(R){let m=i.get(R);if(m.__webglInit===void 0)return;let B=R.source,H=f.get(B);if(H){let me=H[m.__cacheKey];me.usedTimes--,me.usedTimes===0&&b(R),Object.keys(H).length===0&&f.delete(B)}i.remove(R)}function b(R){let m=i.get(R);n.deleteTexture(m.__webglTexture);let B=R.source,H=f.get(B);delete H[m.__cacheKey],o.memory.textures--}function S(R){let m=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(m.__webglFramebuffer[H]))for(let me=0;me<m.__webglFramebuffer[H].length;me++)n.deleteFramebuffer(m.__webglFramebuffer[H][me]);else n.deleteFramebuffer(m.__webglFramebuffer[H]);m.__webglDepthbuffer&&n.deleteRenderbuffer(m.__webglDepthbuffer[H])}else{if(Array.isArray(m.__webglFramebuffer))for(let H=0;H<m.__webglFramebuffer.length;H++)n.deleteFramebuffer(m.__webglFramebuffer[H]);else n.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&n.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&n.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let H=0;H<m.__webglColorRenderbuffer.length;H++)m.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(m.__webglColorRenderbuffer[H]);m.__webglDepthRenderbuffer&&n.deleteRenderbuffer(m.__webglDepthRenderbuffer)}let B=R.textures;for(let H=0,me=B.length;H<me;H++){let le=i.get(B[H]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),o.memory.textures--),i.remove(B[H])}i.remove(R)}let L=0;function k(){L=0}function G(){let R=L;return R>=s.maxTextures&&ze("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),L+=1,R}function j(R){let m=[];return m.push(R.wrapS),m.push(R.wrapT),m.push(R.wrapR||0),m.push(R.magFilter),m.push(R.minFilter),m.push(R.anisotropy),m.push(R.internalFormat),m.push(R.format),m.push(R.type),m.push(R.generateMipmaps),m.push(R.premultiplyAlpha),m.push(R.flipY),m.push(R.unpackAlignment),m.push(R.colorSpace),m.join()}function U(R,m){let B=i.get(R);if(R.isVideoTexture&&$(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let H=R.image;if(H===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{w(B,R,m);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+m)}function Y(R,m){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){w(B,R,m);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+m)}function Z(R,m){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){w(B,R,m);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+m)}function ce(R,m){let B=i.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&B.__version!==R.version){D(B,R,m);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+m)}let pe={[Wi]:n.REPEAT,[di]:n.CLAMP_TO_EDGE,[Mo]:n.MIRRORED_REPEAT},Ae={[Xt]:n.NEAREST,[Mu]:n.NEAREST_MIPMAP_NEAREST,[Dr]:n.NEAREST_MIPMAP_LINEAR,[Bt]:n.LINEAR,[Go]:n.LINEAR_MIPMAP_NEAREST,[ii]:n.LINEAR_MIPMAP_LINEAR},ge={[hg]:n.NEVER,[gg]:n.ALWAYS,[fg]:n.LESS,[ah]:n.LEQUAL,[dg]:n.EQUAL,[lh]:n.GEQUAL,[pg]:n.GREATER,[mg]:n.NOTEQUAL};function qe(R,m){if(m.type===si&&e.has("OES_texture_float_linear")===!1&&(m.magFilter===Bt||m.magFilter===Go||m.magFilter===Dr||m.magFilter===ii||m.minFilter===Bt||m.minFilter===Go||m.minFilter===Dr||m.minFilter===ii)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,pe[m.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,pe[m.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,pe[m.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ae[m.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ae[m.minFilter]),m.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ge[m.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===Xt||m.minFilter!==Dr&&m.minFilter!==ii||m.type===si&&e.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||i.get(m).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,s.getMaxAnisotropy())),i.get(m).__currentAnisotropy=m.anisotropy}}}function Fe(R,m){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,m.addEventListener("dispose",C));let H=m.source,me=f.get(H);me===void 0&&(me={},f.set(H,me));let le=j(m);if(le!==R.__cacheKey){me[le]===void 0&&(me[le]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),me[le].usedTimes++;let Le=me[R.__cacheKey];Le!==void 0&&(me[R.__cacheKey].usedTimes--,Le.usedTimes===0&&b(m)),R.__cacheKey=le,R.__webglTexture=me[le].texture}return B}function tt(R,m,B){return Math.floor(Math.floor(R/B)/m)}function ot(R,m,B,H){let le=R.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,m.width,m.height,B,H,m.data);else{le.sort((_e,q)=>_e.start-q.start);let Le=0;for(let _e=1;_e<le.length;_e++){let q=le[Le],J=le[_e],Q=q.start+q.count,ie=tt(J.start,m.width,4),ye=tt(q.start,m.width,4);J.start<=Q+1&&ie===ye&&tt(J.start+J.count-1,m.width,4)===ie?q.count=Math.max(q.count,J.start+J.count-q.start):(++Le,le[Le]=J)}le.length=Le+1;let ve=n.getParameter(n.UNPACK_ROW_LENGTH),xe=n.getParameter(n.UNPACK_SKIP_PIXELS),Ue=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,m.width);for(let _e=0,q=le.length;_e<q;_e++){let J=le[_e],Q=Math.floor(J.start/4),ie=Math.ceil(J.count/4),ye=Q%m.width,N=Math.floor(Q/m.width),re=ie,ne=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,N),t.texSubImage2D(n.TEXTURE_2D,0,ye,N,re,ne,B,H,m.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ve),n.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ue)}}function w(R,m,B){let H=n.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),m.isData3DTexture&&(H=n.TEXTURE_3D);let me=Fe(R,m),le=m.source;t.bindTexture(H,R.__webglTexture,n.TEXTURE0+B);let Le=i.get(le);if(le.version!==Le.__version||me===!0){t.activeTexture(n.TEXTURE0+B);let ve=st.getPrimaries(st.workingColorSpace),xe=m.colorSpace===bs?null:st.getPrimaries(m.colorSpace),Ue=m.colorSpace===bs||ve===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,m.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,m.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let _e=_(m.image,!1,s.maxTextureSize);_e=Me(m,_e);let q=r.convert(m.format,m.colorSpace),J=r.convert(m.type),Q=M(m.internalFormat,q,J,m.colorSpace,m.isVideoTexture);qe(H,m);let ie,ye=m.mipmaps,N=m.isVideoTexture!==!0,re=Le.__version===void 0||me===!0,ne=le.dataReady,we=T(m,_e);if(m.isDepthTexture)Q=y(m.format===js,m.type),re&&(N?t.texStorage2D(n.TEXTURE_2D,1,Q,_e.width,_e.height):t.texImage2D(n.TEXTURE_2D,0,Q,_e.width,_e.height,0,q,J,null));else if(m.isDataTexture)if(ye.length>0){N&&re&&t.texStorage2D(n.TEXTURE_2D,we,Q,ye[0].width,ye[0].height);for(let Te=0,be=ye.length;Te<be;Te++)ie=ye[Te],N?ne&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,ie.width,ie.height,q,J,ie.data):t.texImage2D(n.TEXTURE_2D,Te,Q,ie.width,ie.height,0,q,J,ie.data);m.generateMipmaps=!1}else N?(re&&t.texStorage2D(n.TEXTURE_2D,we,Q,_e.width,_e.height),ne&&ot(m,_e,q,J)):t.texImage2D(n.TEXTURE_2D,0,Q,_e.width,_e.height,0,q,J,_e.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){N&&re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Q,ye[0].width,ye[0].height,_e.depth);for(let Te=0,be=ye.length;Te<be;Te++)if(ie=ye[Te],m.format!==ri)if(q!==null)if(N){if(ne)if(m.layerUpdates.size>0){let Re=Pd(ie.width,ie.height,m.format,m.type);for(let Ke of m.layerUpdates){let Et=ie.data.subarray(Ke*Re/ie.data.BYTES_PER_ELEMENT,(Ke+1)*Re/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,Ke,ie.width,ie.height,1,q,Et)}m.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,ie.width,ie.height,_e.depth,q,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,Q,ie.width,ie.height,_e.depth,0,ie.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,ie.width,ie.height,_e.depth,q,J,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,Q,ie.width,ie.height,_e.depth,0,q,J,ie.data)}else{N&&re&&t.texStorage2D(n.TEXTURE_2D,we,Q,ye[0].width,ye[0].height);for(let Te=0,be=ye.length;Te<be;Te++)ie=ye[Te],m.format!==ri?q!==null?N?ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,ie.width,ie.height,q,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,Q,ie.width,ie.height,0,ie.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ne&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,ie.width,ie.height,q,J,ie.data):t.texImage2D(n.TEXTURE_2D,Te,Q,ie.width,ie.height,0,q,J,ie.data)}else if(m.isDataArrayTexture)if(N){if(re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Q,_e.width,_e.height,_e.depth),ne)if(m.layerUpdates.size>0){let Te=Pd(_e.width,_e.height,m.format,m.type);for(let be of m.layerUpdates){let Re=_e.data.subarray(be*Te/_e.data.BYTES_PER_ELEMENT,(be+1)*Te/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,_e.width,_e.height,1,q,J,Re)}m.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,q,J,_e.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Q,_e.width,_e.height,_e.depth,0,q,J,_e.data);else if(m.isData3DTexture)N?(re&&t.texStorage3D(n.TEXTURE_3D,we,Q,_e.width,_e.height,_e.depth),ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,q,J,_e.data)):t.texImage3D(n.TEXTURE_3D,0,Q,_e.width,_e.height,_e.depth,0,q,J,_e.data);else if(m.isFramebufferTexture){if(re)if(N)t.texStorage2D(n.TEXTURE_2D,we,Q,_e.width,_e.height);else{let Te=_e.width,be=_e.height;for(let Re=0;Re<we;Re++)t.texImage2D(n.TEXTURE_2D,Re,Q,Te,be,0,q,J,null),Te>>=1,be>>=1}}else if(ye.length>0){if(N&&re){let Te=te(ye[0]);t.texStorage2D(n.TEXTURE_2D,we,Q,Te.width,Te.height)}for(let Te=0,be=ye.length;Te<be;Te++)ie=ye[Te],N?ne&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,q,J,ie):t.texImage2D(n.TEXTURE_2D,Te,Q,q,J,ie);m.generateMipmaps=!1}else if(N){if(re){let Te=te(_e);t.texStorage2D(n.TEXTURE_2D,we,Q,Te.width,Te.height)}ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,q,J,_e)}else t.texImage2D(n.TEXTURE_2D,0,Q,q,J,_e);x(m)&&p(H),Le.__version=le.version,m.onUpdate&&m.onUpdate(m)}R.__version=m.version}function D(R,m,B){if(m.image.length!==6)return;let H=Fe(R,m),me=m.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);let le=i.get(me);if(me.version!==le.__version||H===!0){t.activeTexture(n.TEXTURE0+B);let Le=st.getPrimaries(st.workingColorSpace),ve=m.colorSpace===bs?null:st.getPrimaries(m.colorSpace),xe=m.colorSpace===bs||Le===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,m.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,m.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let Ue=m.isCompressedTexture||m.image[0].isCompressedTexture,_e=m.image[0]&&m.image[0].isDataTexture,q=[];for(let be=0;be<6;be++)!Ue&&!_e?q[be]=_(m.image[be],!0,s.maxCubemapSize):q[be]=_e?m.image[be].image:m.image[be],q[be]=Me(m,q[be]);let J=q[0],Q=r.convert(m.format,m.colorSpace),ie=r.convert(m.type),ye=M(m.internalFormat,Q,ie,m.colorSpace),N=m.isVideoTexture!==!0,re=le.__version===void 0||H===!0,ne=me.dataReady,we=T(m,J);qe(n.TEXTURE_CUBE_MAP,m);let Te;if(Ue){N&&re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,ye,J.width,J.height);for(let be=0;be<6;be++){Te=q[be].mipmaps;for(let Re=0;Re<Te.length;Re++){let Ke=Te[Re];m.format!==ri?Q!==null?N?ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Re,0,0,Ke.width,Ke.height,Q,Ke.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Re,ye,Ke.width,Ke.height,0,Ke.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Re,0,0,Ke.width,Ke.height,Q,ie,Ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Re,ye,Ke.width,Ke.height,0,Q,ie,Ke.data)}}}else{if(Te=m.mipmaps,N&&re){Te.length>0&&we++;let be=te(q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,ye,be.width,be.height)}for(let be=0;be<6;be++)if(_e){N?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,q[be].width,q[be].height,Q,ie,q[be].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ye,q[be].width,q[be].height,0,Q,ie,q[be].data);for(let Re=0;Re<Te.length;Re++){let Et=Te[Re].image[be].image;N?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Re+1,0,0,Et.width,Et.height,Q,ie,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Re+1,ye,Et.width,Et.height,0,Q,ie,Et.data)}}else{N?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,Q,ie,q[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ye,Q,ie,q[be]);for(let Re=0;Re<Te.length;Re++){let Ke=Te[Re];N?ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Re+1,0,0,Q,ie,Ke.image[be]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+be,Re+1,ye,Q,ie,Ke.image[be])}}}x(m)&&p(n.TEXTURE_CUBE_MAP),le.__version=me.version,m.onUpdate&&m.onUpdate(m)}R.__version=m.version}function V(R,m,B,H,me,le){let Le=r.convert(B.format,B.colorSpace),ve=r.convert(B.type),xe=M(B.internalFormat,Le,ve,B.colorSpace),Ue=i.get(m),_e=i.get(B);if(_e.__renderTarget=m,!Ue.__hasExternalTextures){let q=Math.max(1,m.width>>le),J=Math.max(1,m.height>>le);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,le,xe,q,J,m.depth,0,Le,ve,null):t.texImage2D(me,le,xe,q,J,0,Le,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ae(m)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,me,_e.__webglTexture,0,A(m)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,me,_e.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function fe(R,m,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),m.depthBuffer){let H=m.depthTexture,me=H&&H.isDepthTexture?H.type:null,le=y(m.stencilBuffer,me),Le=m.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ae(m)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,A(m),le,m.width,m.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,A(m),le,m.width,m.height):n.renderbufferStorage(n.RENDERBUFFER,le,m.width,m.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,R)}else{let H=m.textures;for(let me=0;me<H.length;me++){let le=H[me],Le=r.convert(le.format,le.colorSpace),ve=r.convert(le.type),xe=M(le.internalFormat,Le,ve,le.colorSpace);ae(m)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,A(m),xe,m.width,m.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,A(m),xe,m.width,m.height):n.renderbufferStorage(n.RENDERBUFFER,xe,m.width,m.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function W(R,m,B){let H=m.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let me=i.get(m.depthTexture);if(me.__renderTarget=m,(!me.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),H){if(me.__webglInit===void 0&&(me.__webglInit=!0,m.depthTexture.addEventListener("dispose",C)),me.__webglTexture===void 0){me.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),qe(n.TEXTURE_CUBE_MAP,m.depthTexture);let Ue=r.convert(m.depthTexture.format),_e=r.convert(m.depthTexture.type),q;m.depthTexture.format===Xi?q=n.DEPTH_COMPONENT24:m.depthTexture.format===js&&(q=n.DEPTH24_STENCIL8);for(let J=0;J<6;J++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,q,m.width,m.height,0,Ue,_e,null)}}else U(m.depthTexture,0);let le=me.__webglTexture,Le=A(m),ve=H?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,xe=m.depthTexture.format===js?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(m.depthTexture.format===Xi)ae(m)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ve,le,0,Le):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ve,le,0);else if(m.depthTexture.format===js)ae(m)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ve,le,0,Le):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ve,le,0);else throw new Error("Unknown depthTexture format")}function se(R){let m=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==R.depthTexture){let H=R.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),H){let me=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,H.removeEventListener("dispose",me)};H.addEventListener("dispose",me),m.__depthDisposeCallback=me}m.__boundDepthTexture=H}if(R.depthTexture&&!m.__autoAllocateDepthBuffer)if(B)for(let H=0;H<6;H++)W(m.__webglFramebuffer[H],R,H);else{let H=R.texture.mipmaps;H&&H.length>0?W(m.__webglFramebuffer[0],R,0):W(m.__webglFramebuffer,R,0)}else if(B){m.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer[H]),m.__webglDepthbuffer[H]===void 0)m.__webglDepthbuffer[H]=n.createRenderbuffer(),fe(m.__webglDepthbuffer[H],R,!1);else{let me=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=m.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,le)}}else{let H=R.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=n.createRenderbuffer(),fe(m.__webglDepthbuffer,R,!1);else{let me=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=m.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,le)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Se(R,m,B){let H=i.get(R);m!==void 0&&V(H.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&se(R)}function de(R){let m=R.texture,B=i.get(R),H=i.get(m);R.addEventListener("dispose",P);let me=R.textures,le=R.isWebGLCubeRenderTarget===!0,Le=me.length>1;if(Le||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=m.version,o.memory.textures++),le){B.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(m.mipmaps&&m.mipmaps.length>0){B.__webglFramebuffer[ve]=[];for(let xe=0;xe<m.mipmaps.length;xe++)B.__webglFramebuffer[ve][xe]=n.createFramebuffer()}else B.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){B.__webglFramebuffer=[];for(let ve=0;ve<m.mipmaps.length;ve++)B.__webglFramebuffer[ve]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Le)for(let ve=0,xe=me.length;ve<xe;ve++){let Ue=i.get(me[ve]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&ae(R)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ve=0;ve<me.length;ve++){let xe=me[ve];B.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[ve]);let Ue=r.convert(xe.format,xe.colorSpace),_e=r.convert(xe.type),q=M(xe.internalFormat,Ue,_e,xe.colorSpace,R.isXRRenderTarget===!0),J=A(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,q,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,B.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),fe(B.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),qe(n.TEXTURE_CUBE_MAP,m);for(let ve=0;ve<6;ve++)if(m.mipmaps&&m.mipmaps.length>0)for(let xe=0;xe<m.mipmaps.length;xe++)V(B.__webglFramebuffer[ve][xe],R,m,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,xe);else V(B.__webglFramebuffer[ve],R,m,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);x(m)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ve=0,xe=me.length;ve<xe;ve++){let Ue=me[ve],_e=i.get(Ue),q=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,_e.__webglTexture),qe(q,Ue),V(B.__webglFramebuffer,R,Ue,n.COLOR_ATTACHMENT0+ve,q,0),x(Ue)&&p(q)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ve=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,H.__webglTexture),qe(ve,m),m.mipmaps&&m.mipmaps.length>0)for(let xe=0;xe<m.mipmaps.length;xe++)V(B.__webglFramebuffer[xe],R,m,n.COLOR_ATTACHMENT0,ve,xe);else V(B.__webglFramebuffer,R,m,n.COLOR_ATTACHMENT0,ve,0);x(m)&&p(ve),t.unbindTexture()}R.depthBuffer&&se(R)}function X(R){let m=R.textures;for(let B=0,H=m.length;B<H;B++){let me=m[B];if(x(me)){let le=v(R),Le=i.get(me).__webglTexture;t.bindTexture(le,Le),p(le),t.unbindTexture()}}}let he=[],z=[];function E(R){if(R.samples>0){if(ae(R)===!1){let m=R.textures,B=R.width,H=R.height,me=n.COLOR_BUFFER_BIT,le=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(R),ve=m.length>1;if(ve)for(let Ue=0;Ue<m.length;Ue++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let xe=R.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ue=0;Ue<m.length;Ue++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ue]);let _e=i.get(m[Ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,B,H,0,0,B,H,me,n.NEAREST),l===!0&&(he.length=0,z.length=0,he.push(n.COLOR_ATTACHMENT0+Ue),R.depthBuffer&&R.resolveDepthBuffer===!1&&(he.push(le),z.push(le),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let Ue=0;Ue<m.length;Ue++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ue]);let _e=i.get(m[Ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ue,n.TEXTURE_2D,_e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let m=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[m])}}}function A(R){return Math.min(s.maxSamples,R.samples)}function ae(R){let m=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function $(R){let m=o.render.frame;u.get(R)!==m&&(u.set(R,m),R.update())}function Me(R,m){let B=R.colorSpace,H=R.format,me=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==xn&&B!==bs&&(st.getTransfer(B)===pt?(H!==ri||me!==Vn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",B)),m}function te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=k,this.setTexture2D=U,this.setTexture2DArray=Y,this.setTexture3D=Z,this.setTextureCube=ce,this.rebindTextures=Se,this.setupRenderTarget=de,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=E,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=V,this.useMultisampledRTT=ae,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function uw(n,e){function t(i,s=bs){let r,o=st.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===Su)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===_d)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===md)return n.BYTE;if(i===gd)return n.SHORT;if(i===Ho)return n.UNSIGNED_SHORT;if(i===bu)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===Ji)return n.HALF_FLOAT;if(i===vd)return n.ALPHA;if(i===yd)return n.RGB;if(i===ri)return n.RGBA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===js)return n.DEPTH_STENCIL;if(i===Tu)return n.RED;if(i===Au)return n.RED_INTEGER;if(i===Nr)return n.RG;if(i===Eu)return n.RG_INTEGER;if(i===Cu)return n.RGBA_INTEGER;if(i===vl||i===yl||i===Ml||i===bl)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ml)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ru||i===Iu||i===Pu||i===Lu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ru)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Iu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Du||i===Nu||i===Uu||i===Ou||i===Fu||i===Bu||i===zu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Du||i===Nu)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ou)return r.COMPRESSED_R11_EAC;if(i===Fu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Bu)return r.COMPRESSED_RG11_EAC;if(i===zu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ku||i===Vu||i===Gu||i===Hu||i===Wu||i===Xu||i===qu||i===Yu||i===Zu||i===Ku||i===ju||i===Ju||i===$u||i===Qu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ku)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ku)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ju)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ju)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$u)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qu)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eh||i===th||i===nh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===eh)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ih||i===sh||i===rh||i===oh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ih)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var hw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $t({vertexShader:hw,fragmentShader:fw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qd=class extends xs{constructor(e,t){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",x=new Xd,p={},v=t.getContextAttributes(),M=null,y=null,T=[],C=[],P=new Ee,O=null,b=new jt;b.viewport=new Rt;let S=new jt;S.viewport=new Rt;let L=[b,S],k=new hu,G=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let D=T[w];return D===void 0&&(D=new Eo,T[w]=D),D.getTargetRaySpace()},this.getControllerGrip=function(w){let D=T[w];return D===void 0&&(D=new Eo,T[w]=D),D.getGripSpace()},this.getHand=function(w){let D=T[w];return D===void 0&&(D=new Eo,T[w]=D),D.getHandSpace()};function U(w){let D=C.indexOf(w.inputSource);if(D===-1)return;let V=T[D];V!==void 0&&(V.update(w.inputSource,w.frame,c||o),V.dispatchEvent({type:w.type,data:w.inputSource}))}function Y(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",Z);for(let w=0;w<T.length;w++){let D=C[w];D!==null&&(C[w]=null,T[w].disconnect(D))}G=null,j=null,x.reset();for(let w in p)delete p[w];e.setRenderTarget(M),d=null,f=null,h=null,s=null,y=null,ot.stop(),i.isPresenting=!1,e.setPixelRatio(O),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){r=w,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){a=w,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(w){c=w},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(w){if(s=w,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(P),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,fe=null,W=null;v.depth&&(W=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=v.stencil?js:Xi,fe=v.stencil?Wo:Ii);let se={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(se),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Pn(f.textureWidth,f.textureHeight,{format:ri,type:Vn,depthTexture:new qs(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let V={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,V),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Pn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(w){for(let D=0;D<w.removed.length;D++){let V=w.removed[D],fe=C.indexOf(V);fe>=0&&(C[fe]=null,T[fe].disconnect(V))}for(let D=0;D<w.added.length;D++){let V=w.added[D],fe=C.indexOf(V);if(fe===-1){for(let se=0;se<T.length;se++)if(se>=C.length){C.push(V),fe=se;break}else if(C[se]===null){C[se]=V,fe=se;break}if(fe===-1)break}let W=T[fe];W&&W.connect(V)}}let ce=new F,pe=new F;function Ae(w,D,V){ce.setFromMatrixPosition(D.matrixWorld),pe.setFromMatrixPosition(V.matrixWorld);let fe=ce.distanceTo(pe),W=D.projectionMatrix.elements,se=V.projectionMatrix.elements,Se=W[14]/(W[10]-1),de=W[14]/(W[10]+1),X=(W[9]+1)/W[5],he=(W[9]-1)/W[5],z=(W[8]-1)/W[0],E=(se[8]+1)/se[0],A=Se*z,ae=Se*E,$=fe/(-z+E),Me=$*-z;if(D.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(Me),w.translateZ($),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),W[10]===-1)w.projectionMatrix.copy(D.projectionMatrix),w.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{let te=Se+$,R=de+$,m=A-Me,B=ae+(fe-Me),H=X*de/R*te,me=he*de/R*te;w.projectionMatrix.makePerspective(m,B,H,me,te,R),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function ge(w,D){D===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(D.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(s===null)return;let D=w.near,V=w.far;x.texture!==null&&(x.depthNear>0&&(D=x.depthNear),x.depthFar>0&&(V=x.depthFar)),k.near=S.near=b.near=D,k.far=S.far=b.far=V,(G!==k.near||j!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,j=k.far),k.layers.mask=w.layers.mask|6,b.layers.mask=k.layers.mask&3,S.layers.mask=k.layers.mask&5;let fe=w.parent,W=k.cameras;ge(k,fe);for(let se=0;se<W.length;se++)ge(W[se],fe);W.length===2?Ae(k,b,S):k.projectionMatrix.copy(b.projectionMatrix),qe(w,k,fe)};function qe(w,D,V){V===null?w.matrix.copy(D.matrixWorld):(w.matrix.copy(V.matrixWorld),w.matrix.invert(),w.matrix.multiply(D.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(D.projectionMatrix),w.projectionMatrixInverse.copy(D.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Sr*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(w){l=w,f!==null&&(f.fixedFoveation=w),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=w)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(k)},this.getCameraTexture=function(w){return p[w]};let Fe=null;function tt(w,D){if(u=D.getViewerPose(c||o),g=D,u!==null){let V=u.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let fe=!1;V.length!==k.cameras.length&&(k.cameras.length=0,fe=!0);for(let de=0;de<V.length;de++){let X=V[de],he=null;if(d!==null)he=d.getViewport(X);else{let E=h.getViewSubImage(f,X);he=E.viewport,de===0&&(e.setRenderTargetTextures(y,E.colorTexture,E.depthStencilTexture),e.setRenderTarget(y))}let z=L[de];z===void 0&&(z=new jt,z.layers.enable(de),z.viewport=new Rt,L[de]=z),z.matrix.fromArray(X.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(X.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(he.x,he.y,he.width,he.height),de===0&&(k.matrix.copy(z.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),fe===!0&&k.cameras.push(z)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let de=h.getDepthInformation(V[0]);de&&de.isValid&&de.texture&&x.init(de,s.renderState)}if(W&&W.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let de=0;de<V.length;de++){let X=V[de].camera;if(X){let he=p[X];he||(he=new qa,p[X]=he);let z=h.getCameraImage(X);he.sourceTexture=z}}}}for(let V=0;V<T.length;V++){let fe=C[V],W=T[V];fe!==null&&W!==void 0&&W.update(fe,D,c||o)}Fe&&Fe(w,D),D.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:D}),g=null}let ot=new Kg;ot.setAnimationLoop(tt),this.setAnimationLoop=function(w){Fe=w},this.dispose=function(){}}},Fr=new ei,dw=new Ze;function pw(n,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function i(x,p){p.color.getRGB(x.fogColor.value,Ed(n)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,v,M,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),h(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),_(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,v,M):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===vn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===vn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let v=e.get(p),M=v.envMap,y=v.envMapRotation;M&&(x.envMap.value=M,Fr.copy(y),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),x.envMapRotation.value.setFromMatrix4(dw.makeRotationFromEuler(Fr)),x.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,v,M){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*v,x.scale.value=M*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,v){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function _(x,p){let v=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mw(n,e,t,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,M){let y=M.program;i.uniformBlockBinding(v,y)}function c(v,M){let y=s[v.id];y===void 0&&(g(v),y=u(v),s[v.id]=y,v.addEventListener("dispose",x));let T=M.program;i.updateUBOMapping(v,T);let C=e.render.frame;r[v.id]!==C&&(f(v),r[v.id]=C)}function u(v){let M=h();v.__bindingPointIndex=M;let y=n.createBuffer(),T=v.__size,C=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,y),y}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return We("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let M=s[v.id],y=v.uniforms,T=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let C=0,P=y.length;C<P;C++){let O=Array.isArray(y[C])?y[C]:[y[C]];for(let b=0,S=O.length;b<S;b++){let L=O[b];if(d(L,C,b,T)===!0){let k=L.__offset,G=Array.isArray(L.value)?L.value:[L.value],j=0;for(let U=0;U<G.length;U++){let Y=G[U],Z=_(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,n.bufferSubData(n.UNIFORM_BUFFER,k+j,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,j),j+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,k,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,M,y,T){let C=v.value,P=M+"_"+y;if(T[P]===void 0)return typeof C=="number"||typeof C=="boolean"?T[P]=C:T[P]=C.clone(),!0;{let O=T[P];if(typeof C=="number"||typeof C=="boolean"){if(O!==C)return T[P]=C,!0}else if(O.equals(C)===!1)return O.copy(C),!0}return!1}function g(v){let M=v.uniforms,y=0,T=16;for(let P=0,O=M.length;P<O;P++){let b=Array.isArray(M[P])?M[P]:[M[P]];for(let S=0,L=b.length;S<L;S++){let k=b[S],G=Array.isArray(k.value)?k.value:[k.value];for(let j=0,U=G.length;j<U;j++){let Y=G[j],Z=_(Y),ce=y%T,pe=ce%Z.boundary,Ae=ce+pe;y+=pe,Ae!==0&&T-Ae<Z.storage&&(y+=T-Ae),k.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=Z.storage}}}let C=y%T;return C>0&&(y+=T-C),v.__size=y,v.__cache={},this}function _(v){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=48,M.storage=48):v.isMatrix4?(M.boundary=64,M.storage=64):v.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ze("WebGLRenderer: Unsupported uniform value type.",v),M}function x(v){let M=v.target;M.removeEventListener("dispose",x);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var gw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function xw(){return $i===null&&($i=new Ws(gw,16,16,Nr,Ji),$i.name="DFG_LUT",$i.minFilter=Bt,$i.magFilter=Bt,$i.wrapS=di,$i.wrapT=di,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var dh=class{constructor(e={}){let{canvas:t=xg(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Vn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=d,x=new Set([Cu,Eu,Au]),p=new Set([Vn,Ii,Ho,Wo,Su,wu]),v=new Uint32Array(4),M=new Int32Array(4),y=null,T=null,C=[],P=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,S=!1;this._outputColorSpace=sn;let L=0,k=0,G=null,j=-1,U=null,Y=new Rt,Z=new Rt,ce=null,pe=new Xe(0),Ae=0,ge=t.width,qe=t.height,Fe=1,tt=null,ot=null,w=new Rt(0,0,ge,qe),D=new Rt(0,0,ge,qe),V=!1,fe=new Lo,W=!1,se=!1,Se=new Ze,de=new F,X=new Rt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function E(){return G===null?Fe:1}let A=i;function ae(I,K){return t.getContext(I,K)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"182"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Et,!1),t.addEventListener("webglcontextcreationerror",_t,!1),A===null){let K="webgl2";if(A=ae(K,I),A===null)throw ae(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw We("WebGLRenderer: "+I.message),I}let $,Me,te,R,m,B,H,me,le,Le,ve,xe,Ue,_e,q,J,Q,ie,ye,N,re,ne,we,Te;function be(){$=new wb(A),$.init(),ne=new uw(A,$),Me=new mb(A,$,e,ne),te=new lw(A,$),Me.reversedDepthBuffer&&f&&te.buffers.depth.setReversed(!0),R=new Eb(A),m=new YS,B=new cw(A,$,te,m,Me,ne,R),H=new xb(b),me=new Sb(b),le=new Pv(A),we=new db(A,le),Le=new Tb(A,le,R,we),ve=new Rb(A,Le,le,R),ye=new Cb(A,Me,B),J=new gb(m),xe=new qS(b,H,me,$,Me,we,J),Ue=new pw(b,m),_e=new KS,q=new tw($),ie=new fb(b,H,me,te,ve,g,l),Q=new ow(b,ve,Me),Te=new mw(A,R,Me,te),N=new pb(A,$,R),re=new Ab(A,$,R),R.programs=xe.programs,b.capabilities=Me,b.extensions=$,b.properties=m,b.renderLists=_e,b.shadowMap=Q,b.state=te,b.info=R}be(),_!==Vn&&(O=new Pb(_,t.width,t.height,s,r));let Re=new qd(b,A);this.xr=Re,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let I=$.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=$.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return Fe},this.setPixelRatio=function(I){I!==void 0&&(Fe=I,this.setSize(ge,qe,!1))},this.getSize=function(I){return I.set(ge,qe)},this.setSize=function(I,K,ue=!0){if(Re.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=I,qe=K,t.width=Math.floor(I*Fe),t.height=Math.floor(K*Fe),ue===!0&&(t.style.width=I+"px",t.style.height=K+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(ge*Fe,qe*Fe).floor()},this.setDrawingBufferSize=function(I,K,ue){ge=I,qe=K,Fe=ue,t.width=Math.floor(I*ue),t.height=Math.floor(K*ue),this.setViewport(0,0,I,K)},this.setEffects=function(I){if(_===Vn){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let K=0;K<I.length;K++)if(I[K].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(Y)},this.getViewport=function(I){return I.copy(w)},this.setViewport=function(I,K,ue,oe){I.isVector4?w.set(I.x,I.y,I.z,I.w):w.set(I,K,ue,oe),te.viewport(Y.copy(w).multiplyScalar(Fe).round())},this.getScissor=function(I){return I.copy(D)},this.setScissor=function(I,K,ue,oe){I.isVector4?D.set(I.x,I.y,I.z,I.w):D.set(I,K,ue,oe),te.scissor(Z.copy(D).multiplyScalar(Fe).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(I){te.setScissorTest(V=I)},this.setOpaqueSort=function(I){tt=I},this.setTransparentSort=function(I){ot=I},this.getClearColor=function(I){return I.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(I=!0,K=!0,ue=!0){let oe=0;if(I){let ee=!1;if(G!==null){let Ie=G.texture.format;ee=x.has(Ie)}if(ee){let Ie=G.texture.type,Oe=p.has(Ie),Ne=ie.getClearColor(),Be=ie.getClearAlpha(),ke=Ne.r,Ye=Ne.g,Ge=Ne.b;Oe?(v[0]=ke,v[1]=Ye,v[2]=Ge,v[3]=Be,A.clearBufferuiv(A.COLOR,0,v)):(M[0]=ke,M[1]=Ye,M[2]=Ge,M[3]=Be,A.clearBufferiv(A.COLOR,0,M))}else oe|=A.COLOR_BUFFER_BIT}K&&(oe|=A.DEPTH_BUFFER_BIT),ue&&(oe|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",_t,!1),ie.dispose(),_e.dispose(),q.dispose(),m.dispose(),H.dispose(),me.dispose(),ve.dispose(),we.dispose(),Te.dispose(),xe.dispose(),Re.dispose(),Re.removeEventListener("sessionstart",xm),Re.removeEventListener("sessionend",_m),hr.stop()};function Ke(I){I.preventDefault(),Na("WebGLRenderer: Context Lost."),S=!0}function Et(){Na("WebGLRenderer: Context Restored."),S=!1;let I=R.autoReset,K=Q.enabled,ue=Q.autoUpdate,oe=Q.needsUpdate,ee=Q.type;be(),R.autoReset=I,Q.enabled=K,Q.autoUpdate=ue,Q.needsUpdate=oe,Q.type=ee}function _t(I){We("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ki(I){let K=I.target;K.removeEventListener("dispose",ki),as(K)}function as(I){F_(I),m.remove(I)}function F_(I){let K=m.get(I).programs;K!==void 0&&(K.forEach(function(ue){xe.releaseProgram(ue)}),I.isShaderMaterial&&xe.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,ue,oe,ee,Ie){K===null&&(K=he);let Oe=ee.isMesh&&ee.matrixWorld.determinant()<0,Ne=z_(I,K,ue,oe,ee);te.setMaterial(oe,Oe);let Be=ue.index,ke=1;if(oe.wireframe===!0){if(Be=Le.getWireframeAttribute(ue),Be===void 0)return;ke=2}let Ye=ue.drawRange,Ge=ue.attributes.position,nt=Ye.start*ke,Mt=(Ye.start+Ye.count)*ke;Ie!==null&&(nt=Math.max(nt,Ie.start*ke),Mt=Math.min(Mt,(Ie.start+Ie.count)*ke)),Be!==null?(nt=Math.max(nt,0),Mt=Math.min(Mt,Be.count)):Ge!=null&&(nt=Math.max(nt,0),Mt=Math.min(Mt,Ge.count));let Vt=Mt-nt;if(Vt<0||Vt===1/0)return;we.setup(ee,oe,Ne,ue,Be);let Gt,St=N;if(Be!==null&&(Gt=le.get(Be),St=re,St.setIndex(Gt)),ee.isMesh)oe.wireframe===!0?(te.setLineWidth(oe.wireframeLinewidth*E()),St.setMode(A.LINES)):St.setMode(A.TRIANGLES);else if(ee.isLine){let He=oe.linewidth;He===void 0&&(He=1),te.setLineWidth(He*E()),ee.isLineSegments?St.setMode(A.LINES):ee.isLineLoop?St.setMode(A.LINE_LOOP):St.setMode(A.LINE_STRIP)}else ee.isPoints?St.setMode(A.POINTS):ee.isSprite&&St.setMode(A.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)wo("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if($.get("WEBGL_multi_draw"))St.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let He=ee._multiDrawStarts,vt=ee._multiDrawCounts,ht=ee._multiDrawCount,Yn=Be?le.get(Be).bytesPerElement:1,to=m.get(oe).currentProgram.getUniforms();for(let Zn=0;Zn<ht;Zn++)to.setValue(A,"_gl_DrawID",Zn),St.render(He[Zn]/Yn,vt[Zn])}else if(ee.isInstancedMesh)St.renderInstances(nt,Vt,ee.count);else if(ue.isInstancedBufferGeometry){let He=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,vt=Math.min(ue.instanceCount,He);St.renderInstances(nt,Vt,vt)}else St.render(nt,Vt)};function gm(I,K,ue){I.transparent===!0&&I.side===wn&&I.forceSinglePass===!1?(I.side=vn,I.needsUpdate=!0,nc(I,K,ue),I.side=Ei,I.needsUpdate=!0,nc(I,K,ue),I.side=wn):nc(I,K,ue)}this.compile=function(I,K,ue=null){ue===null&&(ue=I),T=q.get(ue),T.init(K),P.push(T),ue.traverseVisible(function(ee){ee.isLight&&ee.layers.test(K.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),I!==ue&&I.traverseVisible(function(ee){ee.isLight&&ee.layers.test(K.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),T.setupLights();let oe=new Set;return I.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ie=ee.material;if(Ie)if(Array.isArray(Ie))for(let Oe=0;Oe<Ie.length;Oe++){let Ne=Ie[Oe];gm(Ne,ue,ee),oe.add(Ne)}else gm(Ie,ue,ee),oe.add(Ie)}),T=P.pop(),oe},this.compileAsync=function(I,K,ue=null){let oe=this.compile(I,K,ue);return new Promise(ee=>{function Ie(){if(oe.forEach(function(Oe){m.get(Oe).currentProgram.isReady()&&oe.delete(Oe)}),oe.size===0){ee(I);return}setTimeout(Ie,10)}$.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let $h=null;function B_(I){$h&&$h(I)}function xm(){hr.stop()}function _m(){hr.start()}let hr=new Kg;hr.setAnimationLoop(B_),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(I){$h=I,Re.setAnimationLoop(I),I===null?hr.stop():hr.start()},Re.addEventListener("sessionstart",xm),Re.addEventListener("sessionend",_m),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;let ue=Re.enabled===!0&&Re.isPresenting===!0,oe=O!==null&&(G===null||ue)&&O.begin(b,G);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Re.enabled===!0&&Re.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Re.cameraAutoUpdate===!0&&Re.updateCamera(K),K=Re.getCamera()),I.isScene===!0&&I.onBeforeRender(b,I,K,G),T=q.get(I,P.length),T.init(K),P.push(T),Se.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),fe.setFromProjectionMatrix(Se,Ai,K.reversedDepth),se=this.localClippingEnabled,W=J.init(this.clippingPlanes,se),y=_e.get(I,C.length),y.init(),C.push(y),Re.enabled===!0&&Re.isPresenting===!0){let Oe=b.xr.getDepthSensingMesh();Oe!==null&&Qh(Oe,K,-1/0,b.sortObjects)}Qh(I,K,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(tt,ot),z=Re.enabled===!1||Re.isPresenting===!1||Re.hasDepthSensing()===!1,z&&ie.addToRenderList(y,I),this.info.render.frame++,W===!0&&J.beginShadows();let ee=T.state.shadowsArray;if(Q.render(ee,I,K),W===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset(),(oe&&O.hasRenderPass())===!1){let Oe=y.opaque,Ne=y.transmissive;if(T.setupLights(),K.isArrayCamera){let Be=K.cameras;if(Ne.length>0)for(let ke=0,Ye=Be.length;ke<Ye;ke++){let Ge=Be[ke];ym(Oe,Ne,I,Ge)}z&&ie.render(I);for(let ke=0,Ye=Be.length;ke<Ye;ke++){let Ge=Be[ke];vm(y,I,Ge,Ge.viewport)}}else Ne.length>0&&ym(Oe,Ne,I,K),z&&ie.render(I),vm(y,I,K)}G!==null&&k===0&&(B.updateMultisampleRenderTarget(G),B.updateRenderTargetMipmap(G)),oe&&O.end(b),I.isScene===!0&&I.onAfterRender(b,I,K),we.resetDefaultState(),j=-1,U=null,P.pop(),P.length>0?(T=P[P.length-1],W===!0&&J.setGlobalState(b.clippingPlanes,T.state.camera)):T=null,C.pop(),C.length>0?y=C[C.length-1]:y=null};function Qh(I,K,ue,oe){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)ue=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)T.pushLight(I),I.castShadow&&T.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||fe.intersectsSprite(I)){oe&&X.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Se);let Oe=ve.update(I),Ne=I.material;Ne.visible&&y.push(I,Oe,Ne,ue,X.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||fe.intersectsObject(I))){let Oe=ve.update(I),Ne=I.material;if(oe&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),X.copy(I.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),X.copy(Oe.boundingSphere.center)),X.applyMatrix4(I.matrixWorld).applyMatrix4(Se)),Array.isArray(Ne)){let Be=Oe.groups;for(let ke=0,Ye=Be.length;ke<Ye;ke++){let Ge=Be[ke],nt=Ne[Ge.materialIndex];nt&&nt.visible&&y.push(I,Oe,nt,ue,X.z,Ge)}}else Ne.visible&&y.push(I,Oe,Ne,ue,X.z,null)}}let Ie=I.children;for(let Oe=0,Ne=Ie.length;Oe<Ne;Oe++)Qh(Ie[Oe],K,ue,oe)}function vm(I,K,ue,oe){let{opaque:ee,transmissive:Ie,transparent:Oe}=I;T.setupLightsView(ue),W===!0&&J.setGlobalState(b.clippingPlanes,ue),oe&&te.viewport(Y.copy(oe)),ee.length>0&&tc(ee,K,ue),Ie.length>0&&tc(Ie,K,ue),Oe.length>0&&tc(Oe,K,ue),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function ym(I,K,ue,oe){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[oe.id]===void 0){let nt=$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[oe.id]=new Pn(1,1,{generateMipmaps:!0,type:nt?Ji:Vn,minFilter:ii,samples:Me.samples,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace})}let Ie=T.state.transmissionRenderTarget[oe.id],Oe=oe.viewport||Y;Ie.setSize(Oe.z*b.transmissionResolutionScale,Oe.w*b.transmissionResolutionScale);let Ne=b.getRenderTarget(),Be=b.getActiveCubeFace(),ke=b.getActiveMipmapLevel();b.setRenderTarget(Ie),b.getClearColor(pe),Ae=b.getClearAlpha(),Ae<1&&b.setClearColor(16777215,.5),b.clear(),z&&ie.render(ue);let Ye=b.toneMapping;b.toneMapping=Ri;let Ge=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),T.setupLightsView(oe),W===!0&&J.setGlobalState(b.clippingPlanes,oe),tc(I,ue,oe),B.updateMultisampleRenderTarget(Ie),B.updateRenderTargetMipmap(Ie),$.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Mt=0,Vt=K.length;Mt<Vt;Mt++){let Gt=K[Mt],{object:St,geometry:He,material:vt,group:ht}=Gt;if(vt.side===wn&&St.layers.test(oe.layers)){let Yn=vt.side;vt.side=vn,vt.needsUpdate=!0,Mm(St,ue,oe,He,vt,ht),vt.side=Yn,vt.needsUpdate=!0,nt=!0}}nt===!0&&(B.updateMultisampleRenderTarget(Ie),B.updateRenderTargetMipmap(Ie))}b.setRenderTarget(Ne,Be,ke),b.setClearColor(pe,Ae),Ge!==void 0&&(oe.viewport=Ge),b.toneMapping=Ye}function tc(I,K,ue){let oe=K.isScene===!0?K.overrideMaterial:null;for(let ee=0,Ie=I.length;ee<Ie;ee++){let Oe=I[ee],{object:Ne,geometry:Be,group:ke}=Oe,Ye=Oe.material;Ye.allowOverride===!0&&oe!==null&&(Ye=oe),Ne.layers.test(ue.layers)&&Mm(Ne,K,ue,Be,Ye,ke)}}function Mm(I,K,ue,oe,ee,Ie){I.onBeforeRender(b,K,ue,oe,ee,Ie),I.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ee.onBeforeRender(b,K,ue,oe,I,Ie),ee.transparent===!0&&ee.side===wn&&ee.forceSinglePass===!1?(ee.side=vn,ee.needsUpdate=!0,b.renderBufferDirect(ue,K,oe,ee,I,Ie),ee.side=Ei,ee.needsUpdate=!0,b.renderBufferDirect(ue,K,oe,ee,I,Ie),ee.side=wn):b.renderBufferDirect(ue,K,oe,ee,I,Ie),I.onAfterRender(b,K,ue,oe,ee,Ie)}function nc(I,K,ue){K.isScene!==!0&&(K=he);let oe=m.get(I),ee=T.state.lights,Ie=T.state.shadowsArray,Oe=ee.state.version,Ne=xe.getParameters(I,ee.state,Ie,K,ue),Be=xe.getProgramCacheKey(Ne),ke=oe.programs;oe.environment=I.isMeshStandardMaterial?K.environment:null,oe.fog=K.fog,oe.envMap=(I.isMeshStandardMaterial?me:H).get(I.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,ke===void 0&&(I.addEventListener("dispose",ki),ke=new Map,oe.programs=ke);let Ye=ke.get(Be);if(Ye!==void 0){if(oe.currentProgram===Ye&&oe.lightsStateVersion===Oe)return Sm(I,Ne),Ye}else Ne.uniforms=xe.getUniforms(I),I.onBeforeCompile(Ne,b),Ye=xe.acquireProgram(Ne,Be),ke.set(Be,Ye),oe.uniforms=Ne.uniforms;let Ge=oe.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ge.clippingPlanes=J.uniform),Sm(I,Ne),oe.needsLights=V_(I),oe.lightsStateVersion=Oe,oe.needsLights&&(Ge.ambientLightColor.value=ee.state.ambient,Ge.lightProbe.value=ee.state.probe,Ge.directionalLights.value=ee.state.directional,Ge.directionalLightShadows.value=ee.state.directionalShadow,Ge.spotLights.value=ee.state.spot,Ge.spotLightShadows.value=ee.state.spotShadow,Ge.rectAreaLights.value=ee.state.rectArea,Ge.ltc_1.value=ee.state.rectAreaLTC1,Ge.ltc_2.value=ee.state.rectAreaLTC2,Ge.pointLights.value=ee.state.point,Ge.pointLightShadows.value=ee.state.pointShadow,Ge.hemisphereLights.value=ee.state.hemi,Ge.directionalShadowMap.value=ee.state.directionalShadowMap,Ge.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ge.spotShadowMap.value=ee.state.spotShadowMap,Ge.spotLightMatrix.value=ee.state.spotLightMatrix,Ge.spotLightMap.value=ee.state.spotLightMap,Ge.pointShadowMap.value=ee.state.pointShadowMap,Ge.pointShadowMatrix.value=ee.state.pointShadowMatrix),oe.currentProgram=Ye,oe.uniformsList=null,Ye}function bm(I){if(I.uniformsList===null){let K=I.currentProgram.getUniforms();I.uniformsList=Yo.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function Sm(I,K){let ue=m.get(I);ue.outputColorSpace=K.outputColorSpace,ue.batching=K.batching,ue.batchingColor=K.batchingColor,ue.instancing=K.instancing,ue.instancingColor=K.instancingColor,ue.instancingMorph=K.instancingMorph,ue.skinning=K.skinning,ue.morphTargets=K.morphTargets,ue.morphNormals=K.morphNormals,ue.morphColors=K.morphColors,ue.morphTargetsCount=K.morphTargetsCount,ue.numClippingPlanes=K.numClippingPlanes,ue.numIntersection=K.numClipIntersection,ue.vertexAlphas=K.vertexAlphas,ue.vertexTangents=K.vertexTangents,ue.toneMapping=K.toneMapping}function z_(I,K,ue,oe,ee){K.isScene!==!0&&(K=he),B.resetTextureUnits();let Ie=K.fog,Oe=oe.isMeshStandardMaterial?K.environment:null,Ne=G===null?b.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:xn,Be=(oe.isMeshStandardMaterial?me:H).get(oe.envMap||Oe),ke=oe.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,Ye=!!ue.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ge=!!ue.morphAttributes.position,nt=!!ue.morphAttributes.normal,Mt=!!ue.morphAttributes.color,Vt=Ri;oe.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Vt=b.toneMapping);let Gt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,St=Gt!==void 0?Gt.length:0,He=m.get(oe),vt=T.state.lights;if(W===!0&&(se===!0||I!==U)){let Rn=I===U&&oe.id===j;J.setState(oe,I,Rn)}let ht=!1;oe.version===He.__version?(He.needsLights&&He.lightsStateVersion!==vt.state.version||He.outputColorSpace!==Ne||ee.isBatchedMesh&&He.batching===!1||!ee.isBatchedMesh&&He.batching===!0||ee.isBatchedMesh&&He.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&He.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&He.instancing===!1||!ee.isInstancedMesh&&He.instancing===!0||ee.isSkinnedMesh&&He.skinning===!1||!ee.isSkinnedMesh&&He.skinning===!0||ee.isInstancedMesh&&He.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&He.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&He.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&He.instancingMorph===!1&&ee.morphTexture!==null||He.envMap!==Be||oe.fog===!0&&He.fog!==Ie||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==J.numPlanes||He.numIntersection!==J.numIntersection)||He.vertexAlphas!==ke||He.vertexTangents!==Ye||He.morphTargets!==Ge||He.morphNormals!==nt||He.morphColors!==Mt||He.toneMapping!==Vt||He.morphTargetsCount!==St)&&(ht=!0):(ht=!0,He.__version=oe.version);let Yn=He.currentProgram;ht===!0&&(Yn=nc(oe,K,ee));let to=!1,Zn=!1,ha=!1,Ct=Yn.getUniforms(),Nn=He.uniforms;if(te.useProgram(Yn.program)&&(to=!0,Zn=!0,ha=!0),oe.id!==j&&(j=oe.id,Zn=!0),to||U!==I){te.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ct.setValue(A,"projectionMatrix",I.projectionMatrix),Ct.setValue(A,"viewMatrix",I.matrixWorldInverse);let Un=Ct.map.cameraPosition;Un!==void 0&&Un.setValue(A,de.setFromMatrixPosition(I.matrixWorld)),Me.logarithmicDepthBuffer&&Ct.setValue(A,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Ct.setValue(A,"isOrthographic",I.isOrthographicCamera===!0),U!==I&&(U=I,Zn=!0,ha=!0)}if(He.needsLights&&(vt.state.directionalShadowMap.length>0&&Ct.setValue(A,"directionalShadowMap",vt.state.directionalShadowMap,B),vt.state.spotShadowMap.length>0&&Ct.setValue(A,"spotShadowMap",vt.state.spotShadowMap,B),vt.state.pointShadowMap.length>0&&Ct.setValue(A,"pointShadowMap",vt.state.pointShadowMap,B)),ee.isSkinnedMesh){Ct.setOptional(A,ee,"bindMatrix"),Ct.setOptional(A,ee,"bindMatrixInverse");let Rn=ee.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Ct.setValue(A,"boneTexture",Rn.boneTexture,B))}ee.isBatchedMesh&&(Ct.setOptional(A,ee,"batchingTexture"),Ct.setValue(A,"batchingTexture",ee._matricesTexture,B),Ct.setOptional(A,ee,"batchingIdTexture"),Ct.setValue(A,"batchingIdTexture",ee._indirectTexture,B),Ct.setOptional(A,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ct.setValue(A,"batchingColorTexture",ee._colorsTexture,B));let ci=ue.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&ye.update(ee,ue,Yn),(Zn||He.receiveShadow!==ee.receiveShadow)&&(He.receiveShadow=ee.receiveShadow,Ct.setValue(A,"receiveShadow",ee.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Nn.envMap.value=Be,Nn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&K.environment!==null&&(Nn.envMapIntensity.value=K.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=xw()),Zn&&(Ct.setValue(A,"toneMappingExposure",b.toneMappingExposure),He.needsLights&&k_(Nn,ha),Ie&&oe.fog===!0&&Ue.refreshFogUniforms(Nn,Ie),Ue.refreshMaterialUniforms(Nn,oe,Fe,qe,T.state.transmissionRenderTarget[I.id]),Yo.upload(A,bm(He),Nn,B)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Yo.upload(A,bm(He),Nn,B),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Ct.setValue(A,"center",ee.center),Ct.setValue(A,"modelViewMatrix",ee.modelViewMatrix),Ct.setValue(A,"normalMatrix",ee.normalMatrix),Ct.setValue(A,"modelMatrix",ee.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){let Rn=oe.uniformsGroups;for(let Un=0,ef=Rn.length;Un<ef;Un++){let fr=Rn[Un];Te.update(fr,Yn),Te.bind(fr,Yn)}}return Yn}function k_(I,K){I.ambientLightColor.needsUpdate=K,I.lightProbe.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function V_(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(I,K,ue){let oe=m.get(I);oe.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),m.get(I.texture).__webglTexture=K,m.get(I.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:ue,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,K){let ue=m.get(I);ue.__webglFramebuffer=K,ue.__useDefaultFramebuffer=K===void 0};let G_=A.createFramebuffer();this.setRenderTarget=function(I,K=0,ue=0){G=I,L=K,k=ue;let oe=null,ee=!1,Ie=!1;if(I){let Ne=m.get(I);if(Ne.__useDefaultFramebuffer!==void 0){te.bindFramebuffer(A.FRAMEBUFFER,Ne.__webglFramebuffer),Y.copy(I.viewport),Z.copy(I.scissor),ce=I.scissorTest,te.viewport(Y),te.scissor(Z),te.setScissorTest(ce),j=-1;return}else if(Ne.__webglFramebuffer===void 0)B.setupRenderTarget(I);else if(Ne.__hasExternalTextures)B.rebindTextures(I,m.get(I.texture).__webglTexture,m.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ye=I.depthTexture;if(Ne.__boundDepthTexture!==Ye){if(Ye!==null&&m.has(Ye)&&(I.width!==Ye.image.width||I.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");B.setupDepthRenderbuffer(I)}}let Be=I.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ie=!0);let ke=m.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ke[K])?oe=ke[K][ue]:oe=ke[K],ee=!0):I.samples>0&&B.useMultisampledRTT(I)===!1?oe=m.get(I).__webglMultisampledFramebuffer:Array.isArray(ke)?oe=ke[ue]:oe=ke,Y.copy(I.viewport),Z.copy(I.scissor),ce=I.scissorTest}else Y.copy(w).multiplyScalar(Fe).floor(),Z.copy(D).multiplyScalar(Fe).floor(),ce=V;if(ue!==0&&(oe=G_),te.bindFramebuffer(A.FRAMEBUFFER,oe)&&te.drawBuffers(I,oe),te.viewport(Y),te.scissor(Z),te.setScissorTest(ce),ee){let Ne=m.get(I.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ne.__webglTexture,ue)}else if(Ie){let Ne=K;for(let Be=0;Be<I.textures.length;Be++){let ke=m.get(I.textures[Be]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Be,ke.__webglTexture,ue,Ne)}}else if(I!==null&&ue!==0){let Ne=m.get(I.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Ne.__webglTexture,ue)}j=-1},this.readRenderTargetPixels=function(I,K,ue,oe,ee,Ie,Oe,Ne=0){if(!(I&&I.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=m.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be){te.bindFramebuffer(A.FRAMEBUFFER,Be);try{let ke=I.textures[Ne],Ye=ke.format,Ge=ke.type;if(!Me.textureFormatReadable(Ye)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Me.textureTypeReadable(Ge)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-oe&&ue>=0&&ue<=I.height-ee&&(I.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ne),A.readPixels(K,ue,oe,ee,ne.convert(Ye),ne.convert(Ge),Ie))}finally{let ke=G!==null?m.get(G).__webglFramebuffer:null;te.bindFramebuffer(A.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(I,K,ue,oe,ee,Ie,Oe,Ne=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=m.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be)if(K>=0&&K<=I.width-oe&&ue>=0&&ue<=I.height-ee){te.bindFramebuffer(A.FRAMEBUFFER,Be);let ke=I.textures[Ne],Ye=ke.format,Ge=ke.type;if(!Me.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Me.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,nt),A.bufferData(A.PIXEL_PACK_BUFFER,Ie.byteLength,A.STREAM_READ),I.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Ne),A.readPixels(K,ue,oe,ee,ne.convert(Ye),ne.convert(Ge),0);let Mt=G!==null?m.get(G).__webglFramebuffer:null;te.bindFramebuffer(A.FRAMEBUFFER,Mt);let Vt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await _g(A,Vt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,nt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Ie),A.deleteBuffer(nt),A.deleteSync(Vt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,K=null,ue=0){let oe=Math.pow(2,-ue),ee=Math.floor(I.image.width*oe),Ie=Math.floor(I.image.height*oe),Oe=K!==null?K.x:0,Ne=K!==null?K.y:0;B.setTexture2D(I,0),A.copyTexSubImage2D(A.TEXTURE_2D,ue,0,0,Oe,Ne,ee,Ie),te.unbindTexture()};let H_=A.createFramebuffer(),W_=A.createFramebuffer();this.copyTextureToTexture=function(I,K,ue=null,oe=null,ee=0,Ie=null){Ie===null&&(ee!==0?(wo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ie=ee,ee=0):Ie=0);let Oe,Ne,Be,ke,Ye,Ge,nt,Mt,Vt,Gt=I.isCompressedTexture?I.mipmaps[Ie]:I.image;if(ue!==null)Oe=ue.max.x-ue.min.x,Ne=ue.max.y-ue.min.y,Be=ue.isBox3?ue.max.z-ue.min.z:1,ke=ue.min.x,Ye=ue.min.y,Ge=ue.isBox3?ue.min.z:0;else{let ci=Math.pow(2,-ee);Oe=Math.floor(Gt.width*ci),Ne=Math.floor(Gt.height*ci),I.isDataArrayTexture?Be=Gt.depth:I.isData3DTexture?Be=Math.floor(Gt.depth*ci):Be=1,ke=0,Ye=0,Ge=0}oe!==null?(nt=oe.x,Mt=oe.y,Vt=oe.z):(nt=0,Mt=0,Vt=0);let St=ne.convert(K.format),He=ne.convert(K.type),vt;K.isData3DTexture?(B.setTexture3D(K,0),vt=A.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(B.setTexture2DArray(K,0),vt=A.TEXTURE_2D_ARRAY):(B.setTexture2D(K,0),vt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,K.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,K.unpackAlignment);let ht=A.getParameter(A.UNPACK_ROW_LENGTH),Yn=A.getParameter(A.UNPACK_IMAGE_HEIGHT),to=A.getParameter(A.UNPACK_SKIP_PIXELS),Zn=A.getParameter(A.UNPACK_SKIP_ROWS),ha=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Gt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Gt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ke),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ye),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ge);let Ct=I.isDataArrayTexture||I.isData3DTexture,Nn=K.isDataArrayTexture||K.isData3DTexture;if(I.isDepthTexture){let ci=m.get(I),Rn=m.get(K),Un=m.get(ci.__renderTarget),ef=m.get(Rn.__renderTarget);te.bindFramebuffer(A.READ_FRAMEBUFFER,Un.__webglFramebuffer),te.bindFramebuffer(A.DRAW_FRAMEBUFFER,ef.__webglFramebuffer);for(let fr=0;fr<Be;fr++)Ct&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,m.get(I).__webglTexture,ee,Ge+fr),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,m.get(K).__webglTexture,Ie,Vt+fr)),A.blitFramebuffer(ke,Ye,Oe,Ne,nt,Mt,Oe,Ne,A.DEPTH_BUFFER_BIT,A.NEAREST);te.bindFramebuffer(A.READ_FRAMEBUFFER,null),te.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(ee!==0||I.isRenderTargetTexture||m.has(I)){let ci=m.get(I),Rn=m.get(K);te.bindFramebuffer(A.READ_FRAMEBUFFER,H_),te.bindFramebuffer(A.DRAW_FRAMEBUFFER,W_);for(let Un=0;Un<Be;Un++)Ct?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ci.__webglTexture,ee,Ge+Un):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ci.__webglTexture,ee),Nn?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Rn.__webglTexture,Ie,Vt+Un):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Rn.__webglTexture,Ie),ee!==0?A.blitFramebuffer(ke,Ye,Oe,Ne,nt,Mt,Oe,Ne,A.COLOR_BUFFER_BIT,A.NEAREST):Nn?A.copyTexSubImage3D(vt,Ie,nt,Mt,Vt+Un,ke,Ye,Oe,Ne):A.copyTexSubImage2D(vt,Ie,nt,Mt,ke,Ye,Oe,Ne);te.bindFramebuffer(A.READ_FRAMEBUFFER,null),te.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Nn?I.isDataTexture||I.isData3DTexture?A.texSubImage3D(vt,Ie,nt,Mt,Vt,Oe,Ne,Be,St,He,Gt.data):K.isCompressedArrayTexture?A.compressedTexSubImage3D(vt,Ie,nt,Mt,Vt,Oe,Ne,Be,St,Gt.data):A.texSubImage3D(vt,Ie,nt,Mt,Vt,Oe,Ne,Be,St,He,Gt):I.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Ie,nt,Mt,Oe,Ne,St,He,Gt.data):I.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Ie,nt,Mt,Gt.width,Gt.height,St,Gt.data):A.texSubImage2D(A.TEXTURE_2D,Ie,nt,Mt,Oe,Ne,St,He,Gt);A.pixelStorei(A.UNPACK_ROW_LENGTH,ht),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Yn),A.pixelStorei(A.UNPACK_SKIP_PIXELS,to),A.pixelStorei(A.UNPACK_SKIP_ROWS,Zn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ha),Ie===0&&K.generateMipmaps&&A.generateMipmap(vt),te.unbindTexture()},this.initRenderTarget=function(I){m.get(I).__webglFramebuffer===void 0&&B.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?B.setTextureCube(I,0):I.isData3DTexture?B.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?B.setTexture2DArray(I,0):B.setTexture2D(I,0),te.unbindTexture()},this.resetState=function(){L=0,k=0,G=null,te.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var{PI:zt,sin:lt,cos:Ss,min:xh,max:nx}=Math,zr=2*zt,_w=new F(0,1,0),kr=n=>xh(1,nx(0,n));function mt(n,e,t){let i=kr((n-e)/(t-e));return i*i*(3-2*i)}var gt=(n,e,t)=>lt(zt*kr((n-e)/(t-e))),Qs=n=>Number.isInteger(n)&&n>=0&&n<49,An=16775644,Dt=14548991,El=1255498,ln=16729139,Gn=16764995,mn=16743460,Yd=1478655,en=5569279,Ko=5701584,Hn=16756022,gh=4810381,Cl=16736922,ws=1752823,ex=9109374,vw=["\u9B5A\u5403\u9B5A","\u9B5A\u5410\u6C34","\u9B5A\u7F38\u6F0F\u6C34","\u9B5A\u982D\u5192\u706B","\u9B5A\u4E38\u5674\u706B","\u6C34\u716E\u9B5A","\u6C34\u6BCD\u91E3\u9B5A","\u6C34\u7BA1\u6F0F\u6C34","\u6C34\u5E95\u751F\u706B","\u6C34\u69CD\u5674\u706B","\u706B\u70E4\u9B5A","\u706B\u96DE\u91E3\u9B5A","\u706B\u934B\u52A0\u6C34","\u706B\u96DE\u559D\u6C34","\u706B\u5C71\u5674\u706B"],tx=["\u9B5A\u9C57\u64CB\u706B","\u6C34\u7246\u64CB\u6C34","\u706B\u76FE\u8B77\u9B5A"];function ix(n,e){let t=new ft;t.name="Sea \u2022 card effects",n.add(t);let i=new It({vertexColors:!0,toneMapped:!1}),s=new It({vertexColors:!0,transparent:!0,opacity:.28,depthWrite:!1,toneMapped:!1}),r=[],o=new Set,a=new Ze,l=new F,c=new F,u=new On,h=new ei,f=new F,d=new Xe,g=!1;function _(z,E,A,ae=i){if(!o.has(E)){let Me=E.attributes.normal,te=new Float32Array(Me.count*3);for(let R=0;R<Me.count;R++){let m=xh(1,.71+.27*Me.getY(R)+.19*Me.getZ(R)-.11*Me.getX(R));te.set([m,m,xh(1,m+.055)],R*3)}E.setAttribute("color",new Lt(te,3)),o.add(E)}let $=new wr(E,ae,A);return $.name=z,$.count=0,$.visible=!1,$.frustumCulled=!1,$.renderOrder=ae===s?8:6,$.setColorAt(0,d),$.instanceMatrix.setUsage(ch),$.instanceColor.setUsage(ch),$.raycast=()=>{},t.add($),r.push($),$}let x=_("Pearls",new Qt(1,14,9),256),p=_("Enamel",new Jt,128),v=_("Filaments",new Ci(1,1,1,8),384),M=_("Tips",new Ya(1,1,10),128),y=_("Vessels",new Ci(.61,1,1,18),32),T=_("Rims",new Rr(1,.058,6,36),64),C=_("Veils",x.geometry,72,s),P=_("Glass",p.geometry,20,s),O=_("Bell",new Qt(1,24,9,0,zr,0,zt/2),4,s),b=Array.from({length:49},()=>new F),S=new Uint8Array(49);function L(z){return S[z]||(b[z].copy(e(z)),S[z]=1),b[z]}let k=[],G=0;function j(z,E,A){let ae=k[G]||(k[G]=new F);return G++,ae.set(z,E,A)}let U=(z,E=0,A=0,ae=0)=>j(z.x+E,z.y+A,z.z+ae),Y=(z,E,A,ae=0)=>j(z.x+(E.x-z.x)*A,z.y+(E.y-z.y)*A+ae,z.z+(E.z-z.z)*A),Z=(z,E,A,ae)=>U(z,A*Ss(E),ae,A*lt(E));function ce(z,E,A,ae,$,Me,te=0,R=0,m=0){if(xh(ae,$,Me)<1e-4||z.count>=z.instanceMatrix.count)return;te===null?u.setFromUnitVectors(_w,f):u.setFromEuler(h.set(te,R,m,"YXZ"));let B=z.count++;z.setMatrixAt(B,a.compose(E,u,c.set(ae,$,Me))),z.setColorAt(B,d.setHex(A))}function pe(z,E,A,ae=A,$=A){ce(x,z,E,A,ae,$)}function Ae(z,E,A,ae=A,$=-zt/2){ce(T,z,E,A,ae,A,$)}function ge(z,E,A,ae,$=!1){f.subVectors(E,z);let Me=f.length();Me<.001||(f.multiplyScalar(1/Me),ce($?M:v,l.copy(z).lerp(E,.5),A,ae,Me,ae,null))}function qe(z,E,A){for(let ae=1;ae<z.length;ae++)ge(z[ae-1],z[ae],E,A)}function Fe(z,E,A,ae,$,Me=0,te=12){let R=z;for(let m=1;m<=te;m++){let B=m/te,H=lt(zt*B),me=Y(z,E,B,$*H);me.x+=Me*H,ge(R,me,A,ae),R=me}}function tt(z,E,A=en){ce(C,z,A,E,E,E),Ae(z,A,E,E,-.95),pe(U(z,-.38*E,.7*E,.26*E),Dt,E*.23)}function ot(z,E,A,ae,$=10,Me=.73){if(!(E<=0||E>=1))for(let te=0;te<$;te++){let R=te*2.4,m=(.29+Me*E*.7)*(1-.26*(te%3)/3),B=lt(zt*E),H=Z(z,R,m,.19+B*(.32+.18*(te%4)));pe(H,te%2?A:ae,.052*B,.092*B,.052*B)}}function w(z,E,A,ae=mn){for(let $=0;$<5;$++){let Me=2.4*$+A*2,te=Z(z,Me,.116*E,.01);ge(te,U(te,E*.086*lt(A*14+$),E*(.52+.19*Ss($*1.9+A*7)),.02),$%2?ae:ln,.129*E,!0)}pe(U(z,0,.15*E,.06*E),Gn,.136*E,.264*E,.15*E),pe(U(z,0,.29*E,.12*E),An,.068*E,.157*E,.06*E)}function D(z,E){for(let A of[-1,1]){let ae=U(z,A*.116*E,.105*E,.152*E);pe(ae,Dt,.071*E),pe(U(ae,.012*E,.041*E,.037*E),El,.035*E)}}function V(z,E,A){for(let $=-1;$<=1;$++){let Me=U(z,$*.157*E,.15*E,-.122*E);ce(x,Me,$?mn:ln,.107*E,.264*E,.089*E,-.46,0,-$*.64)}pe(z,12275763,.226*E,.218*E,.203*E);let ae=U(z,0,.26*E,A*E);pe(ae,16768674,.198*E),D(ae,.79*E);for(let $=-1;$<=1;$++)pe(U(ae,$*.07*E,.17*E,0),ln,.054*E,($?.081:.12)*E,.062*E);return ge(U(ae,0,.04*E,.143*E),U(ae,0,.028*E,.348*E),Hn,.095*E,!0),pe(U(ae,.048*E,-.054*E,.185*E),ln,.043*E,.081*E,.046*E),U(ae,0,.03*E,.31*E)}function fe({word:z,cell:E,state:A="hold",progress:ae=0},$){let Me=tx.indexOf(z);if(Me<0||!Qs(E))return;let te=kr(ae),R=A==="block",m=A==="expire",B=A==="raise",H=B?mt(te,0,.65)+.085*gt(te,.28,.86):R?1+.109*gt(te,0,.29)-mt(te,.22,.77):m?1-mt(te,0,1):1,me=L(E),le=[Ko,en,mn][Me],Le=U(me,0,.29+.037*lt(4*$)+.34*(m?te:0),.585);function ve(xe,Ue,_e=0){return U(Le,xe*H,(.569*Ue+.822*_e)*H,(-.822*Ue+.569*_e)*H)}if(H>.001){Ae(U(me,0,.137,0),le,.759*H);for(let xe=0;xe<5;xe++)pe(Z(me,$*1.46+xe*zr/5,.76*H,.16),Dt,.039*H);if((B||R)&&ce(C,U(me,0,.49,0),le,.77*H,.73*H,.77*H),Me===0){for(let xe=0;xe<3;xe++)for(let Ue=0;Ue<=xe;Ue++){let _e=ve((Ue-xe*.5)*.174,-.215+xe*.113,.014*xe);ce(x,_e,xe%2?572846:Ko,.119*H,.142*H,.049*H,-.965)}ce(p,ve(0,.109,.076),El,.67*H,.274*H,.12*H,-.965),ce(p,ve(0,.105,.149),2460075,.574*H,.183*H,.045*H,-.965);for(let xe of[-1,1])pe(ve(xe*.351,.11,.097),Gn,.061*H),ge(ve(xe*.108-.056,.052,.177),ve(xe*.108+.04,.155,.177),Dt,.017*H)}else if(Me===1){ce(P,Le,ws,.695*H,.51*H,.118*H,-.965);for(let xe=0;xe<4;xe++){let Ue;for(let _e=0;_e<=10;_e++){let q=ve((_e-5)*.07,(xe-1.5)*.133+.047*lt(_e*.65+$*6+xe*.75),.083);_e&&ge(Ue,q,[en,Yd,ws,Dt][xe],(xe===3?.026:.064)*H),Ue=q}}for(let xe=0;xe<3;xe++)tt(ve(.245*xe-.24,.25+.06*lt(5*$+xe)),.044*H)}else{ge(ve(.16,.12),ve(.47,.304),Hn,.055*H),ce(x,Le,9709366,.319*H,.319*H,.085*H,-.965),Ae(ve(0,0,.068),mn,.304*H,.304*H,-.965),ce(x,ve(.022,0,.11),Gn,.15*H,.084*H,.034*H,-.965),ge(ve(-.19,0,.11),ve(-.08,0,.11),Gn,.09*H,!0),pe(ve(.1,.02,.148),El,.022*H);for(let xe=-1;xe<=1;xe++)ge(ve(xe*.139,.22),ve(xe*.182,.4+.038*lt(10*$+xe)),xe?mn:Gn,.077*H,!0)}}if(R){ot(me,te,le,Dt,15);for(let xe=0;xe<8;xe++){let Ue=xe*zt/4,_e=Z(me,Ue,.74,.42);ge(_e,U(_e,.116*Ss(Ue),.36*lt(zt*te),.116*lt(Ue)),xe%2?Dt:le,.071*lt(zt*te),!0)}}if(m)for(let xe=0;xe<6;xe++)tt(Z(me,xe*2.4,.63,.21+te*(.39+xe*.154)),.056*lt(zt*te),le)}let W=[],se=new Map;function Se(z,E,A,ae,$){let Me=L(A),te=L(W[0]),R=L(W[W.length-1]),m=mt(E,0,.18)*(1-mt(E,.82,1)),B=mt(E,.59,.91),H=gt(E,.53,.75),me=mt(E,.2,.59),le=U(Me,0,1.12),Le=j(te.x-Me.x,0,te.z-Me.z).normalize(),ve=(q,J,Q)=>U(q,Le.x*J,Q,Le.z*J),xe=(q,J=.48)=>U(q,Le.z*J,0,-Le.x*J);function Ue(q){let J=se.get(q);return J&&!J.blocked&&Qs(J.move)&&J.move!==q?Y(L(q),L(J.move),B,.46*lt(zt*B)):L(q)}if(z===0){let q=Qs(ae)?L(ae):Me,J=se.get(W[0]),Q=gt(E,.08,.605)+.38*gt(E,.63,.83),ie=Y(q,te,.14+.38*mt(E,.05,.53)-.41*mt(E,.59,.87),.79),ye=Math.atan2(te.x-q.x,te.z-q.z),N=(ne,we,Te)=>U(ie,(Ss(ye)*we+lt(ye)*Te)*m,ne*m,(-lt(ye)*we+Ss(ye)*Te)*m),re=.118+.254*Q;ce(x,ie,6364223,re*m,.065*m,.29*m,0,ye),ce(x,N(.085,0,-.06),Cl,re*.52*m,.051*m,.147*m,0,ye),ce(C,ie,mn,.34*m,(.18+H*.26)*m,.35*m);for(let ne of[-1,1]){let we=re;ce(x,N(0,ne*we,0),ne>0?mn:Hn,.103*m,.167*m,.364*m,0,ye,-.09*ne),pe(N(.122,ne*we,-.177),An,.096*m),pe(N(.191,ne*we,-.142),El,.048*m);for(let Te=-2;Te<=2;Te++){let be=.096+Te*.107;ge(N(.083,ne*we,be),N(.078,ne*(we-.178*Q),be+.02),An,.075*m,!0)}}if(E>.46&&E<.745)for(let ne of[-1,1]){let we=gt(E,.46,.745);ge(N(0,ne*.19*we+.07*lt(E*108),.49),N(0,0,.24),en,.101*we,!0)}J&&!J.blocked&&Qs(J.move)&&J.move!==J.start&&E>=.59&&tt(Y(te,L(J.move),B,.26+.45*lt(zt*B)),.119*m,Hn)}else if(z===1){let q=xe(ve(le,.27,.02),.39),J=m*(.68+.5*gt(E,.02,.56)+.25*H);pe(q,Gn,.33*J,.295*J,.295*J),D(q,1.25*J);for(let ne=0;ne<9;ne++){let we=ne*zr/9;ge(Z(q,we,.23*J,.108*J),Z(q,we,.409*J,.18*J),mn,.066*J,!0)}let Q=ve(q,.239*J,0);pe(Q,ln,.121*J);let ie=se.get(W[0])?.blocked,ye=gt(E,.32,ie?.695:.79),N=ie?ve(te,-.52,.43):U(Ue(W[0]),.258,.35),re=Y(Q,N,mt(E,.33,.59));if(ye>0){ge(Q,re,ws,.132*ye),ge(U(Q,0,.076),U(re,0,.076),Dt,.063*ye);for(let ne=0;ne<6;ne++)pe(Z(re,ne*1.047,.18*ye,.066*lt($*14+ne)),ne%2?Dt:en,.128*ye)}if(!ie&&E>.61)for(let ne=-2;ne<=2;ne++){let we=U(Ue(W[0]),ne*.088,.83,0);Fe(we,ve(we,.37,.27),en,.033*gt(E,.61,.95),.22)}}else if(z===2){let q=U(te,0,.148+.82*(1-mt(E,0,.3))),J=se.get(W[0])?.blocked?1-mt(E,.59,.707):1;if(J<.005)return;let Q=.646*m*J,ie=1.38*m*J,ye=ie*(1-mt(E,.565,.841));ce(P,U(q,0,ie/2),Dt,Q*2,ie,Q*2),ce(P,U(q,0,ye/2),ws,Q*1.93,ye,Q*1.93),ye>.02&&ce(P,U(q,0,ye),en,Q*1.94,.029,Q*1.94);for(let N of[-1,1]){for(let re of[0,ie])ce(p,U(q,N*Q,re),en,.043*m,.056*m,2*Q),ce(p,U(q,0,re,N*Q),Dt,2*Q,.053*m,.048*m);for(let re of[-1,1])ce(p,U(q,Q*N,ie*.5,Q*re),Dt,.028,ie,.028)}if(E>.485){let N=U(q,.34*m,0,Q+.023);for(let re=0;re<6;re++){let ne=mt(E,.485+re*.022,.51+re*.022),we=U(N,(re%2?.168:-.205)*m*ne,.186*m*ne);ge(N,we,Dt,.024*m),N=we}for(let re=0;re<3;re++){let ne=kr((E-.55-re*.069)/.22);pe(U(q,.43*m+.116*ne,.61*(1-ne)+.08,Q+.093),ws,.059*m,.103*m,.06*m)}}}else if(z===3){let q=U(te,0,1.25+.41*(1-me)-H*.12);pe(q,Hn,.322*m,.267*m,.254*m),D(q,1.21*m);for(let J of[-1,1])pe(U(q,.22*m*J,.02,.154*m),ln,.093*m),ge(U(q,.061*J*m,.173*m,.21*m),U(q,.215*J*m,.26*m,.146*m),El,.026*m);if(w(U(q,0,.194*m),m*gt(E,.27,.81)*1.03,$),E>.66){let J=mt(E,.66,.94),Q=U(te,.435*J,1.69-.76*J,.21*J);pe(Q,An,.276*m,.069*m,.248*m),pe(U(Q,0,.071),Gn,.132*m,.077*m,.129*m)}}else if(z===4){let q=mt(E,.19,.59),J=Y(Me,R,q,.69+.52*lt(q*zt)),Q=E<.49?Me:R,ie=U(Q,0,.49+.23*gt(E,.52,.89),.38);if(pe(ie,gh,.31*m,.092*m,.242*m),pe(U(ie,0,.049),Dt,.266*m,.057*m,.19*m),ge(U(ie,-.15,0),U(ie,-.745,.14),Dt,.063*m),E<.64)for(let ye=1;ye<=7;ye++){let N=nx(0,q-.036*ye);pe(Y(Me,R,N,.69+.52*lt(N*zt)),ye%2?mn:ln,m*(.2-.022*ye))}E>=.59&&J.lerp(U(ie,0,.246),mt(E,.59,.77)),pe(J,An,.257*m);for(let ye=0;ye<4;ye++)pe(Z(J,ye*1.57+E*22,.177*m,.137*m),ye%2?Hn:ln,.058*m);for(let ye=0;ye<W.length;ye++)w(U(L(W[ye]),0,.17),.74*gt(E,.31+ye*.059,.77),$)}else if(z===5){let q=U(te,0,.303);ce(y,q,7719167,.75*m,.39*m,.75*m,zt),pe(U(q,0,.198),ln,.737*m,.052*m,.737*m),Ae(U(q,0,.22),An,.74*m);for(let J=0;J<9;J++){let Q=J*2.4+E*6.28,ie=Z(q,Q,.539*m,.251);pe(ie,J%2?Hn:An,.086*m,.03*m,.046*m),J%3===0&&tt(U(ie,0,.21*gt(E,.16,.61)),(.105+.147*gt(E,.295,.59))*m,mn)}for(let J=0;J<2;J++){let Q=Z(q,J*zt+E*5,.416,.24+.734*gt(E,.38,.88)),ie=U(Q,.128,.092);ge(Q,ie,ex,.04*m),Fe(Q,U(Q,-.2,-.115),ln,.067*m,.097)}}else if(z===6){let q=U(Me,.396,1.36+.16*lt(zt*E),-.136),J=m*(.491-.121*H);ce(O,q,Ko,J,.35*m,J),Ae(q,en,J);for(let Q=0;Q<10;Q++){let ie=Q*zr/10,ye=Z(q,ie,J,-.012);pe(ye,Dt,.049*m),Fe(ye,U(q,0,.366*m),Q%2?en:Dt,.012*m,.088*m,0,5)}pe(U(q,0,.31*m),Ko,.119*m,.084*m,.119*m);for(let Q=-2;Q<=2;Q++){let ie=mt(E,.16,.555)*(1-mt(E,.737+.022*Q,.961+.016*Q)),ye=U(q,Q*J*.347,-.04,Q*J*.21),N=Z(Ue(W[0]),Q*1.24,.34,.33+.062*Q),re=Y(U(ye,0,-.295),N,ie);Fe(ye,re,Q%2?Ko:en,.023*m,.105+.13*lt(6*E+Q),Q*.128,10),pe(re,Dt,.047*m)}}else if(z===7)for(let q of W){let J=L(q),Q=U(J,-.526,.17,-.2),ie=U(Q,0,m*.782),ye=U(ie,.31,0);ge(Q,ie,gh,.131*m),ge(ie,ye,ws,.104*m),pe(ie,Yd,.143*m),ge(U(ye,-.027),U(ye,.063),Dt,.148*m);for(let ne=0;ne<3;ne++)Ae(U(Q,0,m*(.114+ne*.232)),en,.144*m);let N=gt(E,.226,.741);N>0&&Fe(ye,U(J,.17,.197,.49),en,.061*N,.193);let re=se.has(q)&&!se.get(q).blocked?mt(E,.31,.72)*m:0;if(re>0){let ne=Z(J,0,.527,.19);for(let we=1;we<=23;we++){let Te=Z(J,re*zr*1.52*we/23,.527,.19+we*.009);ge(ne,Te,Gn,.048*re),ne=Te}pe(ne,mn,.108*re);for(let we of[-1,1])ge(ne,U(ne,.152*we,.125,.033),Gn,.057*re)}}else if(z===8){for(let q of[-1,1])ge(U(te,-.53,.181,q*.32),U(te,.53,.24,-q*.32),10834464,.112*m);w(U(te,.356,.245,.29),m*(.47+.66*gt(E,.3,.83)),$);for(let q=0;q<3;q++){let J=Z(te,q*2.094,.576,.53+.118*lt($*5+q)),Q=m*(1-mt(E,.701+q*.048,.799+q*.05));tt(J,.16*Q);for(let ie of[-1,1])ge(J,U(Y(J,te,.39),ie*.082,.112),Dt,.022*Q)}for(let q=0;q<10;q++){let J=(E*2+q*.27)%1;pe(Z(te,q*2.4,.39,1.19-J),Hn,.046*m*lt(J*zt))}}else if(z===9){let q=xe(ve(le,.24-.17*H,-.085)),J=Math.atan2(Le.x,Le.z);ce(p,q,Yd,.335*m,.274*m,.62*m,0,J),ge(U(q,0,-.009),ve(q,-.11,-.418),Cl,.104*m);for(let re of[-1,1])pe(U(q,.134*re,.066),Gn,.081*m);for(let re=0;re<3;re++){let ne=ve(q,.17-.081*re,.089);ce(p,ne,An,.235*m,.127*m,.042*m,0,J)}pe(ve(q,-.074,.139),en,.139*m,.145*m,.139*m);let Q=ve(q,.46,0);ge(ve(q,.236,0),Q,Hn,.134*m);let ie=gt(E,.09,.343);pe(U(Q,0,-.076-.5*mt(E,.14,.35)),ws,.064*ie,.11*ie,.064*ie);let ye=gt(E,.29,.797),N=Y(Q,xe(U(R,0,.381),.183),mt(E,.29,.58));if(ye>0){ge(Q,N,mn,.106*ye),ge(U(Q,0,.065,.025),U(N,0,.065,.025),en,.058*ye);for(let re=0;re<11;re++){let ne=($*2+re*.091)%1;pe(U(Y(Q,N,ne),.088*lt(re*7+$),.12*Ss(re*7+$)),Gn,.057*ye)}}}else if(z===10)for(let q of W){let J=L(q),Q=zt*mt(E,.4,.68),ie=.195+.432*lt(Q),ye=U(J,0,ie);pe(U(J,0,.137),8399669,.637*m,.053*m,.637*m);for(let N=0;N<8;N++)pe(Z(J,N*2.4,.435,.18),N%2?ln:Gn,.087*m);Ae(ye,gh,.634*m,.634*m,Q-zt/2);for(let N=-3;N<=3;N++){let re=N*.169*m,ne=Math.sqrt(.634**2-(N*.169)**2)*m;ge(U(ye,re,ne*lt(Q),-ne*Ss(Q)),U(ye,re,-ne*lt(Q),ne*Ss(Q)),An,.025*m)}if(se.has(q)&&E>=.59)for(let N=-1;N<=1;N++){let re=U(J,.14*N,.69,.35);ge(U(re,-.09,-.11,.09),U(re,.09,.11,-.09),5710629,.039*gt(E,.58,.91))}}else if(z===11){let q=xe(ve(Me,.39,.316+.17*gt(E,.07,.48)),.473),J=gt(E,.55,.94);V(q,m*1.15,.078-.23*J);let Q=U(q,.225,.024),ie=ve(q,.49-.22*J,.771);Fe(Q,ie,Hn,.036*m,.084,.2*J);let ye=Y(ie,U(te,.425,.48-.244*H),mt(E,.104,.54),.494*gt(E,.104,.54));Fe(ie,ye,Dt,.019*m,.414*gt(E,.08,.58)-.06,0,15),pe(ye,ln,.135*m,.17*m,.135*m),pe(U(ye,0,.066),An,.128*m,.086*m,.128*m);let N=U(ye,0,-.16);Fe(N,U(N,.122,.046),Hn,.029*m,-.109)}else if(z===12){let q=U(Me,.417,.29,-.271),J=gt(E,.31,.775);ce(y,q,ln,.492*m,.287*m,.492*m,zt);for(let ie=0;ie<9;ie++)pe(Z(q,ie*2.4,.34,.245),ie%2?An:ln,.076*m,.05*m,.076*m);pe(U(q,0,.164),mn,.45*m,(.06+.13*J)*m,.45*m),Ae(U(q,0,.166),Gn,.492*m);for(let ie of[-1,1])Ae(U(q,ie*.435*m,.087),Hn,.089*m,.089*m,-.75);let Q=gt(E,.05,.436);pe(U(q,0,1.098-.814*mt(E,.08,.422)),en,.101*Q,.15*Q,.101*Q);for(let ie of W){let ye=L(ie),N=Y(q,U(ye,0,.229),mt(E,.328,.59));for(let ne=-2;ne<=2;ne++){let we=U(N,ne*.111,.168*J+.046*Ss(ne*2+$*6));pe(we,ne%2?ws:en,.166*J,.218*J,.164*J),pe(U(we,0,.162),Dt,.099*J)}let re=gt(E,.29,.9);ce(p,Y(q,ye,.75*re,.13+1.034*re),An,.188*m,.184*m,.186*m,E*11,E*9)}}else if(z===13){let q=U(Me,.515,.37,.297),J=V(q,m,.08+.036*lt(E*24)),Q=U(J,0,.27),ie=U(te,.26,.18,.21),ye=Y(Q,ie,mt(E,.09,.431)*(1-mt(E,.823,1)));ge(J,Q,Cl,.051*m),pe(Q,An,.069*m),ge(Q,ye,Cl,.05*m);let N=mt(E,.56,.889),re=gt(E,.18,.94);pe(U(te,0,.138),12881256,.567*re,.039*re,.567*re);for(let ne=0;ne<5;ne++){let we=Z(te,ne*1.257,.206*re,.178);qe([we,Z(te,ne*1.257+.18,.374*re,.18),Z(te,ne*1.257,.496*re,.19)],7682361,.019*re)}if(E>.45&&E<.96){let ne=Y(ye,Q,N);pe(ne,N>=.999?ex:ln,.126*m);for(let we=0;we<4;we++)pe(Y(ye,Q,kr(N-we*.059)),Dt,.046*m)}}else if(z===14)for(let q=0;q<W.length;q++){let J=L(W[q]),Q=gt(E,.361+.044*q,.841+.037*q),ie=U(J,0,.296);ce(y,ie,7486804,.581*m,.375*m,.581*m),Ae(U(ie,0,.183),mn,.366*m);for(let N=0;N<7;N++){let re=N*zr/7;ge(Z(ie,re,.361*m,.18),Z(ie,re+.13,.554*m,-.147),N%2?ln:mn,.028*m)}let ye=U(ie,.032*lt($*56)*(1-Q),.225+.892*Q);ce(x,ye,gh,.398*m,.079*m,.398*m,.71*Q),Ae(ye,An,.402*m,.402*m,-zt/2+.71*Q),pe(U(ye,0,.092),Hn,.088*m),w(U(ie,0,.152),1.177*Q,$);for(let N=0;N<5;N++)pe(Z(ie,N*2.4+$,.37*Q,.23+Q*(.27+.225*lt($*9+N))),Gn,.073*Q)}let _e=[16758613,en,Dt,ln,mn,mn,Ko,ws,mn,en,ln,Hn,en,Cl,ln][z];for(let q of W){let J=L(q),Q=se.get(q);if(Ae(U(J,0,.124),_e,(.61+.139*H)*m),!Q||Q.blocked)continue;let ie=gt(E,.552,.657);if(ie>0)for(let N=0;N<7;N++){let re=N*zr/7+E*1.7;ge(Z(J,re,.5,.19),Z(J,re,.5+.32*ie,.205+.18*ie),N%2?An:_e,.053*ie,!0)}let ye=kr((E-.59)/.301);if(ot(J,ye,_e,An,8),Qs(Q.move)&&Q.move!==q&&E>.59&&E<.91){let N=L(Q.move);for(let re=-1;re<=1;re++){let ne=Y(J,N,B),we=U(ne,re*.112,.149);ge(we,Y(we,N,.26,.043),re?_e:Dt,.037*lt(zt*B))}}}}function de(){t.visible=!1;for(let z of r)z.visible=!1,z.count=0;G=0,S.fill(0),W.length=0,se.clear()}function X(z={}){if(g)return;de();let{word:E,f:A=-1,origin:ae,eater:$=-1}=z,Me=Number.isFinite(z.t)?z.t:0,te=vw.indexOf(E);if(A>0&&A<1&&te>=0&&Qs(ae)){for(let m of z.zone||[])Qs(m)&&!W.includes(m)&&W.length<3&&W.push(m);if(W.length){let m=L(ae);(te===4||te===9)&&W.sort((B,H)=>L(B).distanceToSquared(m)-L(H).distanceToSquared(m)),te===14&&W.sort((B,H)=>L(B).x-L(H).x||L(B).z-L(H).z);for(let B of z.hits||[])B&&W.includes(B.start)&&se.set(B.start,B);Se(te,A,ae,$,Me)}}let R=z.guards||[];for(let m of R)m&&fe(m,Me);tx.includes(E)&&Qs(ae)&&A>0&&A<1&&!R.some(m=>m?.cell===ae)&&fe({word:E,cell:ae,state:"raise",progress:kr(A/.59)},Me);for(let m of r)if(m.count){t.visible=m.visible=!0;for(let B of[m.instanceMatrix,m.instanceColor])B.clearUpdateRanges(),B.addUpdateRange(0,m.count*B.itemSize),B.needsUpdate=!0}}function he(){if(!g){de(),g=!0,t.removeFromParent();for(let z of r)z.dispose();t.clear();for(let z of o)z.dispose();i.dispose(),s.dispose(),k.length=0}}return{frame:X,clear:de,dispose:he}}function sx(n){let e=new Map,t=new Map,i=n.clone();return rx(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function rx(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)rx(n.children[i],e.children[i],t)}var Rl=new F;function mi(n,e,t,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Rl.copy(e),Rl[i]=0,Rl.normalize();let c=.5*o/(o+a),u=1-Rl.angleTo(n)/l;return Math.sign(Rl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var _h=class n extends Jt{constructor(e=1,t=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,u=new F(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,_=new F,x=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),d[v+0]=mi(_,c,"z","y",r,i),d[v+1]=1-mi(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[v+0]=1-mi(_,c,"z","y",r,i),d[v+1]=1-mi(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[v+0]=1-mi(_,c,"x","z",r,e),d[v+1]=mi(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),d[v+0]=1-mi(_,c,"x","z",r,e),d[v+1]=1-mi(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),d[v+0]=1-mi(_,c,"x","y",r,e),d[v+1]=1-mi(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[v+0]=mi(_,c,"x","y",r,e),d[v+1]=1-mi(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function ax(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Tt,c=0;for(let u=0;u<n.length;++u){let h=n[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(let u in r){let h=ox(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let _=0;_<o[u].length;++_)d.push(o[u][_][f]);let g=ox(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function ox(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let o=new e(r),a=new Lt(o,t,i),l=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let _=u.getComponent(f,g);a.setComponent(f+h,g,_)}}else o.set(u.array,l);l+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function vh(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},i=n.getIndex(),s=n.getAttribute("position"),r=i?i.count:s.count,o=0,a=Object.keys(n.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let v=0,M=a.length;v<M;v++){let y=a[v],T=n.attributes[y];l[y]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);let C=n.morphAttributes[y];C&&(c[y]||(c[y]=[]),C.forEach((P,O)=>{let b=new P.array.constructor(P.count*P.itemSize);c[y][O]=new P.constructor(b,P.itemSize,P.normalized)}))}let d=e*.5,g=Math.log10(1/e),_=Math.pow(10,g),x=d*_;for(let v=0;v<r;v++){let M=i?i.getX(v):v,y="";for(let T=0,C=a.length;T<C;T++){let P=a[T],O=n.getAttribute(P),b=O.itemSize;for(let S=0;S<b;S++)y+=`${~~(O[h[S]](M)*_+x)},`}if(y in t)u.push(t[y]);else{for(let T=0,C=a.length;T<C;T++){let P=a[T],O=n.getAttribute(P),b=n.morphAttributes[P],S=O.itemSize,L=l[P],k=c[P];for(let G=0;G<S;G++){let j=h[G],U=f[G];if(L[U](o,O[j](M)),b)for(let Y=0,Z=b.length;Y<Z;Y++)k[Y][U](o,b[Y][j](M))}}t[y]=o,u.push(o),o++}}let p=n.clone();for(let v in n.attributes){let M=l[v];if(p.setAttribute(v,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),v in c)for(let y=0;y<c[v].length;y++){let T=c[v][y];p.morphAttributes[v][y]=new T.constructor(T.array.slice(0,o*T.itemSize),T.itemSize,T.normalized)}}return p.setIndex(u),p}function Zd(n,e){if(e===Md)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Xo||e===Sl){let t=n.getIndex();if(t===null){let o=[],a=n.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);n.setIndex(o),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Xo)for(let o=1;o<=i;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<i;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var{PI:kt,sin:At,cos:Pt,abs:Kd,pow:lx,min:jd,max:Jd,atan2:cx,hypot:yw}=Math,Vr=2*kt,Mw=F,bw=(n,e,t=0)=>new Mw(n,e,t),Qd=47658,yh=()=>(Qd=Math.imul(1664525,Qd)+1013904223>>>0)/4294967296,Ce=(n,e)=>n+(e-n)*yh(),Sw=new Jt,ww=new Qt(1,9,7),Tw=new rl(1,1),ep=Tw.clone();ep.deleteAttribute("uv");ep.deleteAttribute("normal");var Aw=vh(ep,.001),$d=new Map;function Ew(n,e,t,i){if(!i)return Sw;let s=[n,e,t,i].join(":");return $d.has(s)||$d.set(s,new _h(n,e,t,1,i)),$d.get(s)}function ux(){Qd=47658;let n=new ft,e={},t="Basalt",i=w=>{t=w};function s(w,D=0,V=0,fe=0){let W=new ft;return w.add(W),W.position.set(D,V,fe),W}function r(w,D){i(w);let V=1+D/900,fe=s(n,450*(1-V),407.5*(1-V),D);return fe.scale.setScalar(V),fe}function o(w,D,V,fe,W,se,Se=1,de=1,X=1,he=t,z=1){let E=s(w,V,fe,W);return E.scale.set(Se,de,X),E.info={geo:D,col:se,k:he,bright:z},E}function a(w,D,V,fe,W,se,Se,de,X=0,he=t,z=1){return o(w,Ew(W,se,Se,X),D,V,fe,de,X?1:W,X?1:se,X?1:Se,he,z)}function l(w,D,V,fe,W,se,Se,de,X=t){return o(w,ww,D,V,fe,de,W,se,Se,X)}function c(w,D,V,fe,W,se,Se,de,X=12,he=t){return o(w,new Ci(se,W,Se,X),D,V,fe,de,1,1,1,he)}function u(w,D,V,fe,W=t,se=0,Se=6){let de=new Fo(D.map(X=>bw(...X)));return o(w,new al(de,se||Jd(4,D.length*2),V,Se,!1),0,0,0,fe,1,1,1,W)}function h(w,D,V,fe,W,se,Se,de=t,X=Vr,he=0){let z=o(w,new Rr(W,se,7,Jd(8,Math.ceil(44*X/Vr)),X),D,V,fe,Se,1,1,1,de);return z.rotation.z=he,z}function f(w,D,V,fe,W,se,Se,de=2441312,X=0,he=!1){let z=Aw.clone(),E=z.attributes.position,A=yh()*400;for(let $=0;$<E.count;$++){let Me=E.getX($),te=E.getY($),R=E.getZ($),m=At(Me*16+te*39+R*75+A)*.083+Pt(Me*36+R*19+A)*.067,B=H=>Math.sign(H)*lx(Kd(H),he?.82:.64);E.setXYZ($,B(Me)*(1+m)+.14*te,B(te)*(1+m*.7)+.095*Me,B(R)*(1+m))}z.computeVertexNormals();let ae=o(w,z,D,V,fe,de,W,se,Se,t,Ce(.67,1.23));return ae.rotation.set(Ce(-.14,.14),Ce(-.26,.26),X+Ce(-.1,.1)),ae}function d(w,D,V,fe,W=1,se=1){for(let Se=1;Se<D.length;Se++){let[de,X]=D[Se-1],[he,z]=D[Se],E=yw(he-de,z-X),A=cx(z-X,he-de);for(let ae=0;ae<3;ae++)for(let $=0;$<E;){let Me=jd((ae===0?Ce(32,70):ae===1?Ce(13,37):Ce(3,12))*se,E-$+4),te=(ae===0?Ce(39,85):ae===1?Ce(10,35):Ce(4,16))*se,R=($+Me*.5)/E,m=de+(he-de)*R,B=X+(z-X)*R,H=W*te*(ae===0?.94:.79);f(w,m-At(A)*H,B+Pt(A)*H,V+(ae===0?0:-fe*.64)-ae*5,Me*.85,te,fe*(ae===0?1:ae===1?.53:.34),ae===2?3560045:2504786,A+Ce(-.14,.14),ae===2),$+=Jd(4,Me*.84)}}}let g=4417154,_=7179675,x=2111310,p=4360328,v=10785117,M=6881251;function y(w,D,V,fe,W,se,Se=!1,de=g){let X=s(w,D,V,fe),he=(E,A,ae,$)=>c(X,0,E,0,se*A,se*A,ae,$,Se?24:12);for(let E=0;E<3;E++){let A=a(X,0,-W*E*.045,0,se*(3.36-.37*E),W*.046,se*(3.36-.37*E),E===2?_:de);A.rotation.y=Ce(-.07,.07)}let z=Se?5:3;for(let E=0;E<z;E++){let A=-W*(.12+.746*E/z),ae=.744*W/z;c(X,0,A-ae/2,0,se*(1-.035*E),se*(1.03-.035*E),ae,de,Se?24:14),E&&he(A,1.038-E*.027,jd(1.35,se*.14),_)}if(Se)for(let E=0;E<12;E++){let A=E*kt/6;c(X,se*.921*At(A),-W*.49,se*.921*Pt(A),se*.096,se*.13,W*.72,E%3?de:_,5)}for(let[E,A,ae,$]of[[.108,1.23,.024,_],[.14,1.08,.018,de],[.83,1.08,.016,_],[.855,1.25,.032,de],[.9,1.41,.072,de],[.94,1.58,.025,_]])he(-W*E,A,ae*W,$);if(a(X,0,-W*.977,0,se*3.55,W*.051,se*3.59,de),Se)for(let E of[-1,1])h(X,E*se*1.1,-W*.909,-1.33*se,se*.51,se*.128,_),l(X,E*se*1.1,-W*.91,-1.35*se,se*.22,se*.22,se*.17,v);return X}function T(w,D,V,fe,W,se,Se,de=1,X=17,he=g,z=0){for(let E=0;E<X;E++){let A=kt+E*kt/X+.004,ae=kt+(E+1)*kt/X-.004,$=new Bo,Me=E===(X-1)/2?1.17:1;$.moveTo(W*Pt(A),de*W*At(A)+Pt(A)*z);for(let[R,m]of[[W,ae],[W+se*Me,ae],[W+se*Me,A]])$.lineTo(R*Pt(m),de*R*At(m)+Pt(m)*z);$.closePath();let te=new sl($,{depth:Se,bevelSegments:1,bevelSize:jd(.42,se*.12),bevelThickness:.6,steps:1});o(w,te,D,V,fe-Se/2+Ce(-.95,.95),he,1,1,1,t,Ce(.87,1.15))}}function C(w,D,V,fe,W,se=!0){for(let Se=0;Se<D.length;Se++){let de=D[Se],X=V[Se];y(w,de,fe[Se],0,fe[Se]-X,W,se);let he=W*2.1;if(a(w,de,X-9,0,he*1.65,23,he*1.7,g),!Se)continue;let z=D[Se-1],E=de-z,A=(z+de)*.5,ae=(X+V[Se-1])/2,$=(X-V[Se-1])/2,Me=cx($*2,E);T(w,A,ae-11,0,E/2-W*.96,W*1.18,W*2.74,1.13,15,g,$);let te=E*.51+10;for(let[R,m,B,H]of[[7,17,2.8,g],[-4,5,3.42,_],[-11,9,3.22,g],[-17,3,3.63,_]]){let me=3;for(let le=0;le<me;le++){let Le=(le+.5)/me-.5,ve=a(w,A+Le*E,ae+2*Le*$-te+R,0,E/me/Pt(Me)+.33,m,W*B,H);ve.rotation.z=Me}}for(let R=0;R<9;R++)a(w,z+(R+.5)*E/9,ae+$*((R+.5)/4.5-1)-te+16,0,4,7,W*3,x)}}let P=r("Arcade \u2022 western ascent",810);C(P,[189,264,349,451],[300,268,232,196],[381,375,361,328],11.5),d(P,[[16,413],[205,364],[325,349],[460,321],[558,315]],5,39,1,.61);for(let[w,D,V]of[[322,178,50],[267,197,21],[299,188,17]])y(P,w,D+22,1,V+22,5);let O=r("Sunken city",1520);C(O,[53,149,245],[305,298,267],[444,441,399],10,!1),C(O,[500,574,648,722],[410,386,371,352],[637,595,541,453],9,!1),C(O,[442,518,594,670],[690,672,650,639],[816,845,841,825],9,!1);for(let w=0;w<24;w++){let D=Ce(-300,1250),V=Ce(34,210);f(O,D,740+Ce(-50,105),180,84,V,113,1718102),f(O,D,770+Ce(-30,64),156,52,Ce(53,161),130,1653078)}let b=r("Oculus \u2022 sanctuary",1060);d(b,[[476,342],[629,253],[780,226],[1045,158]],21,62,1,.89);for(let w=0;w<4;w++){let D=a(b,714,237-w*6,0,257-w*14,6.6,63-w*4,g);D.rotation.z=-.218}for(let w of[635,659,745,770,792])y(b,w,218-(w-704)*.218,0,91,8,!0);for(let w=0;w<4;w++){let D=a(b,714,126-w*5,0,177+3*w,6.8,32+w,g);D.rotation.z=-.218}T(b,704,176,0,35,9,16,1.02,15,g,-7),h(b,706,174,-4,26,2.2,_),h(b,706,174,-5,13,1.36,p);for(let w=-2;w<=2;w++)a(b,706+w*12,200,-4,w===0?3.4:1.8,43-Kd(w)*4,3,g);for(let w=0;w<8;w++){let D=a(b,706+19*At(w*kt/4),174+19*Pt(w*kt/4),-4,1.7,14,3,_);D.rotation.z=-w*kt/4}for(let[w,D,V]of[[560,279,39],[608,249,69],[863,198,70],[892,192,39],[963,186,120],[513,299,27]])y(b,w,D+26,0,V+26,7);let S=r("Forgotten causeway",480);C(S,[440,514,590],[404,384,368],[642,592,551],9,!1),d(S,[[415,349],[531,330],[640,294],[740,277]],3,27,1,.35);let L=r("Broken crossing",120);for(let[w,D,V,fe]of[[363,637,82,.7],[570,628,115,.87]]){T(L,w,D,2,V,25,58,fe,23,3362412);for(let W=0;W<24;W++){let se=kt+W/23*kt;f(L,w+(V+22)*Pt(se),D+(V+22)*fe*At(se),-21,Ce(12,28),Ce(8,23),14,2901860,se+kt/2,!0)}}for(let[w,D]of[[249,580],[451,601],[707,549]])for(let V=0;V<6;V++)f(L,w+Ce(-14,14),D+V*47,0,Ce(25,45),Ce(43,75),46,2571090);for(let[w,D,V]of[[240,560,149],[474,531,64],[527,521,73],[602,517,77],[678,515,85]])for(let fe=0;fe<5;fe++)f(L,w+(fe-2)*V/5,D+Ce(-4,7),1,V/6,Ce(8,16),36,g);let k=r("Shrine shelf",-42);d(k,[[635,522],[706,505],[835,478],[921,452],[1080,418]],37,45,1,.74);for(let w=0;w<6;w++){let D=113-w*9;a(k,716,513-w*5,-44+w*8,D,5.4,20,g,.65),a(k,716,510-w*5,-54+w*8,D+1,1.2,3,_)}let G=r("West cave",-275);d(G,[[-275,352],[-51,354],[46,371],[108,393],[168,416]],10,45,1,.71),d(G,[[-216,515],[-20,536],[106,548],[190,577],[211,611],[300,636],[341,690],[491,712]],14,88,1,1.16);let j=r("Cavern \u2022 broken rim",-338);d(j,[[-342,357],[-167,314],[-41,253],[34,188],[119,126],[176,118],[213,81],[341,24],[390,18],[460,-28],[510,-82],[835,-89],[888,-31],[971,15],[1120,76]],20,46,-1,1.04),d(j,[[630,742],[695,681],[781,637],[897,611],[954,559],[1120,494]],10,50,1,.87),d(j,[[-280,554],[-60,609],[110,679],[310,750],[431,791],[612,780],[724,724],[943,656],[1217,517]],-24,56,1,1.11);let U=r("Trench",32);d(U,[[45,732],[230,684],[337,702],[517,748],[601,737],[714,681],[995,586]],15,96,1,1);let Y=r("Bronze \u2022 twin volutes",-52);for(let w of[-1,1]){let D=s(Y,719+w*83,462,3);y(D,0,0,0,114,7.6,!0,p);for(let V of[0,1]){let fe=w*(9+V*5);u(D,[[0,-105,0],[fe,-127,-2],[w*35,-140+V*11,-2],[w*37,-166,0],[w*26,-189,1],[w*10,-202,5]],V?2:4,V?v:p)}for(let V of[-1,1])h(D,w*5,-113,V*6,10,2.4,v);for(let V of[-26,-19,-85,-91,-108])h(D,0,V,0,9.1,1.45,v).rotation.x=kt/2;for(let V=0;V<18;V++)l(D,Ce(-8,9),Ce(-124,-107),-8,1.1,Ce(1,4),1.3,5347447)}i("Threshold \u2022 dial"),y(Y,687,479,-4,48,4.4,!0,p),y(Y,751,479,-4,48,4.4,!0,p),T(Y,719,432,-5,27,10,14,1,15,p);for(let w of[25,37])h(Y,719,432,-13,w,1.9,v,t,kt,kt);for(let w=0;w<5;w++)a(Y,719,396-w*2,-3,17-Kd(w-2)*2,3,16,v);l(Y,719,384,-5,7,7,7,p),h(Y,719,435,-14,14,1.47,8781804,"Lucent \u2022 dial");for(let w of[-1,1])a(Y,719+14*w,435,-14,8,1,2,M,0,"Lucent \u2022 dial");a(Y,719,447,-14,1.8,62,1.8,M,0,"Lucent \u2022 dial"),a(Y,719,478,-11,53,2,16,7602139,0,"Lucent \u2022 dial");for(let w=0;w<51;w++)l(Y,719+Ce(-25,25),479-Ce(1,21)*yh(),Ce(-17,0),.54,Ce(.39,2),.53,7270111,"Lucent \u2022 dial");let Z=s(Y,719,244,0);function ce(w,D,V=!1){let fe=(V?85:105)*At(w*1.51)*(1+.013*At(24*D)*w*w+.021*Pt(D*9)*w);return[fe*Pt(D),80*(1-Pt(w*1.48))+12*(V?1:0)+lx(w,6)*(4*At(D*24)+2*At(12*D+1)),fe*.72*At(D)]}function pe(w,D,V,fe,W,se){let Se=[],de=[];for(let he=0;he<=V;he++)for(let z=0;z<=D;z++){let E=(D+1)*he+z;Se.push(...fe(he/V,Vr*z/D)),he&&z&&de.push(E-D-2,E-1,E,E,E-D-1,E-D-2)}let X=new Tt;return X.setAttribute("position",new $e(Se,3)),X.setIndex(de),X.deleteAttribute("uv"),X.deleteAttribute("normal"),X=vh(X,.001),X.computeVertexNormals(),o(w,X,0,0,0,W,1,1,1,se)}for(let w of[!0,!1])pe(Z,192,24,(D,V)=>ce(D,V,w),w?48316:1821133,w?"Velum inner":"Velum"),u(Z,Array.from({length:193},(D,V)=>ce(1,V*Vr/192,w)),w?.62:.8,w?4251591:10158058,"Lucent \u2022 frill",224);for(let w=0;w<24;w++){let D=w*Vr/24;u(Z,Array.from({length:12},(V,fe)=>ce(.08+fe/12,D)),w%3?.4:.82,w%3?5042413:9699315,"Lucent \u2022 veins",19,4),w%2===1&&u(Z,[[7*Pt(D),87,4*At(D)],[26*Pt(D),74,23*At(D)],[54*Pt(D),60,36*At(D)],ce(.96,D,!0)],1.04,5439461,"Lucent \u2022 gills");for(let V=0;V<9;V++){let fe=ce(Ce(.23,1),D+Ce(0,.25));l(Z,...fe,Ce(.26,1.28),.69,1,11534332,"Lucent \u2022 spawn")}}for(let w=0;w<15;w++){let D=w*Vr/15,V=Pt(D)*84,fe=At(D)*61,W=Ce(86,179),se=V>0?1:-1,Se=[];for(let de=0;de<=14;de++){let X=de/14;Se.push([V*(1-.54*At(X*kt))+(9+6*X)*At(X*7+w*2)*X+se*X*X*(V<0?Ce(31,34):17),74+W*X,fe*(.6+.42*Pt(X*4))+At(X*9+w)*7])}u(Z,Se,w%3?.69:1.02,w%3?5822414:7995357,"Lucent \u2022 tendrils",42,5)}for(let w=0;w<3;w++)u(Z,[[-36-w*9,73,0],[-34-w*6,116,2],[-56-w*16,154,-15],[-128-w*9,192+w*8,-2],[-154-w*9,224+w*8,-6]],1.1-w*.21,6614475,"Lucent \u2022 tendrils",37,5);for(let w=0;w<8;w++)u(Z,[[7*Pt(w),73,0],[11*Pt(w*3),105,0],[7*At(w),126,-4],[3*Pt(w),149,0]],.64,7471087,"Lucent \u2022 gills",21,4);i("Pearl gardens");function Ae(w,D,V,fe,W,se,Se=4){let de=s(w,D,V,fe-10);de.scale.setScalar(W);function X(he,z,E,A,ae,$,Me){let te=At(ae),R=-Pt(ae),m=he+A*te,B=z+A*R,H=E+Ce(-.29,.29)*A;if(u(de,[[he,z,E],[he+A*.44*te+A*Ce(-.14,.14),z+A*.56*R,E],[m,B,H]],$,se,"Lucent \u2022 coral",4,4),Me>0)for(let me of[-1,1])X(m,B,H,A*Ce(.57,.85),ae*.76+me*Ce(.28,.91),$*.72,Me-1);else l(de,m,B,H,1.18,1.95,1.02,se,"Lucent \u2022 polyps")}for(let he=-1;he<=1;he++)X(0,0,0,Ce(12,20),he*.76,1.57,Se-1)}for(let[w,D,V,fe,W,se]of[[G,142,391,-38,1.12,9809650],[G,104,375,-34,.61,6418424],[G,171,568,-30,1.2,12382868],[G,43,629,-25,.7,2521806],[j,152,669,-50,.97,4709596],[j,750,639,-30,.98,9673471],[k,869,470,-33,1.3,11249914],[k,664,491,-34,.57,10218678],[L,497,519,-17,.82,4508893],[L,380,570,-22,.54,5418718],[U,393,704,-57,1.2,7183092],[Y,786,348,1,.53,6864022]])Ae(w,D,V,fe,W,se);function ge(w,D,V,fe,W,se,Se){let de=s(w,D,V,fe);de.rotation.z=Se,de.rotation.x=.41,c(de,0,-W/2,0,se,se*.54,W,5014696,14,"Porifera");let X=h(de,0,-W,0,se,.95,9232366,"Lucent \u2022 sponge");X.rotation.x=kt/2,c(de,0,-W-.1,0,se*.94,se*.94,.3,464172,15);for(let he=0;he<14;he++)l(de,Ce(-.64,.64)*se,Ce(-W*.88,-W*.18),-se*.78,.54,1,.48,9816033,"Porifera")}for(let w=0;w<7;w++)ge(j,786+w*10,613,-44,Ce(26,66),Ce(5,12),Ce(-.34,.4));function qe(w,D,V,fe,W){let se=s(w,D,V,fe);se.rotation.z=-.31,u(se,[[0,0,0],[1,-W,0],[0,-W*1.62,0]],1.4,6802943,"Lucent \u2022 chanterelle");let Se=s(se,0,-W*1.5,0);Se.rotation.x=-.44,pe(Se,48,6,(de,X)=>[Pt(X)*de*W,-.28*W*(1-de*de)+1.1*At(9*X)*de,W*de*At(X)],4223955,"Fan"),h(Se,0,0,0,W,.93,9764863,"Lucent \u2022 chanterelle").rotation.x=kt/2;for(let de=0;de<19;de++){let X=de*Vr/19;u(Se,[[0,W*.2,0],[.58*W*Pt(X),-W*.08,.58*W*At(X)],[W*Pt(X),0,W*At(X)]],.48,9234943,"Lucent \u2022 chanterelle",6,4)}}for(let[w,D,V]of[[46,359,14],[96,369,25],[114,381,9],[67,364,10]])qe(G,w,D,-46,V);for(let w=0;w<32;w++){let D=w<16?Ce(0,337):Ce(650,929),V=w<16?123-.33*D+Ce(-26,-10):Ce(478,518),fe=w<16?j:k;u(fe,[[D,V,-28],[D+2,V+20,-31],[D-3,V+37,-37],[D+1,V+Ce(41,77),-34]],.52,5411958,"Hanging kelp",10,4);for(let W=0;W<6;W++)l(fe,D+Ce(-4,4),V+yh()*46,-35,1.4,3.6,1,5411703).rotation.z=Ce(-1,1)}i("Shoal");for(let[w,D,V,fe,W]of[[219,288,211,17,1],[511,450,80,20,.85],[888,388,147,19,.82],[586,673,216,17,.72]]){let se=r("Shoal",V);for(let Se=0;Se<fe;Se++){let de=s(se,w+Ce(-70,70),D+Ce(-21,21),Ce(-38,35));de.position.y+=(de.position.x-w)*(D>300?-.45:.24),de.rotation.z=D>300?-.28:.26,de.scale.setScalar(Ce(.44,1.2)*W),l(de,0,0,0,8,2.35,1.76,7331825);for(let X of[-1,1])l(de,-8,1.19*X,0,3,1.05,.6,6666180).rotation.z=-X*.73;l(de,2,-.68,-1.53,3,.47,.49,11925244,"Lucent \u2022 scales")}}i("Rockfalls");for(let w=0;w<88;w++){let D=w<40?j:k,V=w<40?Ce(20,420):Ce(635,1050),fe=w<40?128-V*.33:536-(V-635)*.24;f(D,V,fe,Ce(-51,-9),Ce(5,19),Ce(5,15),Ce(5,11),2510441,Ce(-1,1),!0)}function Fe(w,D,V,fe,W=97){for(let[se,Se,de,X,he]of D){f(w,se,Se,V,de,X,W,2177104,he||0);for(let z=0;z<fe;z++){let E=Ce(-.91,.91),A=Ce(-.8,.74);f(w,se+de*E,Se+X*A,V-W*.75,de*Ce(.15,.36),X*Ce(.21,.4),W*.4,2377061,he||0,!0)}}}i("Western escarpment"),Fe(G,[[-210,420,202,403],[-68,510,98,120],[29,502,49,106,-.3],[-99,847,235,285],[153,806,154,141],[332,878,151,128]],13,4,83),Fe(j,[[-183,39,183,240,.14],[3,-36,163,203,.05],[294,-153,192,159],[618,-219,239,124],[1018,-140,203,142],[1341,44,145,162],[1480,457,74,281],[1064,785,240,186],[795,902,143,158],[546,973,183,132],[156,993,265,198],[-259,842,204,192]],46,4,106),d(j,[[756,-54],[836,-10],[896,23],[970,42],[1210,154]],54,54,-1,1);for(let[w,D]of[[49,216],[183,145],[305,89],[396,69],[868,51],[982,80]])f(j,w,D-50,0,10,49,17,1651796,.08,!0);i("Eastern escarpment"),Fe(k,[[785,700,87,182,.19],[948,660,176,170],[1159,526,140,265],[1340,404,126,338]],91,8,110),Fe(b,[[957,486,122,283],[1120,380,194,355],[713,473,133,149],[683,638,74,205]],130,10,94),i("Viaduct footings"),Fe(S,[[515,799,21,242],[590,736,23,218],[435,802,30,203]],13,7,42),Fe(O,[[113,597,164,149],[556,736,126,161],[728,709,92,259],[451,882,256,65]],32,5,92),Fe(P,[[29,539,92,132],[127,556,73,140]],46,7,71);for(let w=0;w<9;w++)f(k,636+w*12,486,3,17,19,24,g,0,!0);for(let w=0;w<6;w++)f(k,788+w*11,483,3,17,22,24,g,0,!0);for(let w=0;w<12;w++)f(L,280+w*13,565,-18,11,9,16,g,0,!0);for(let w=0;w<12;w++)f(L,434+w*7,530+w*.6,-9,14,17,16,g,0,!0);for(let w=0;w<10;w++)f(L,450,535+12*w,-8,24,16,21,g,0,!0);for(let w=0;w<19;w++)f(U,-280+w*84,952,290,91,106,302,2637139);for(let w=0;w<14;w++)f(U,-198+w*95,988,-101,92,135,201,2637139);i("Ocean gardens");for(let[w,D,V,fe,W,se]of[[G,56,373,-27,.75,4683493],[G,201,573,-26,.5,4376296],[j,176,695,-55,.53,4679342],[j,804,625,-32,.73,4488413],[j,940,560,-22,1,6200030],[k,1023,431,-26,1.5,8973026],[k,793,481,-31,.49,5896922],[L,533,517,-22,.51,6208239],[G,297,639,-38,.44,7137516],[G,394,698,-30,1.35,7383276],[G,-98,361,-30,1.44,6216667]])Ae(w,D,V,fe,W,se,3);for(let[w,D,V,fe,W]of[[G,39,360,-34,11],[G,-44,353,-28,23],[k,995,423,-28,18],[k,965,442,-33,30],[j,967,534,-41,21]])qe(w,D,V,fe,W);for(let[w,D,V,fe]of[[319,441,-25,15],[825,387,31,8],[123,371,9,6],[476,649,-17,6],[276,550,-2,11],[572,312,133,7]]){let W=r("Bubbles",V);for(let se=0;se<fe;se++){let Se=Ce(.8,4.1);l(W,w+Ce(-14,14)-se*2.1,D-se*6.4,Ce(-14,14),Se,Se*.97,Se,10153214,"Bubbles")}}i("Weathered vaults");for(let w=0;w<7;w++)f(k,713+w*11,499,-2,13,19,27,g,0,!0);for(let[w,D,V,fe,W]of[[G,87,377,-39,.7],[G,164,565,-43,.6],[j,764,641,-41,.6],[j,829,609,-38,.8],[k,655,488,-22,.61],[L,485,518,-16,.6],[G,301,636,-24,.6],[k,838,476,-34,.64]])for(let se=0;se<15;se++){let Se=Ce(-16,16),de=Ce(5,24)*W;u(w,[[D+Se,V+3,fe],[D+Se*1.15,V-de*.66,fe+Ce(-4,3)],[D+Se*1.31,V-de,fe-3]],.74,6526645,"Lucent \u2022 grasses",4,4)}for(let w=0;w<13;w++){let D=Ce(49,109),V=165-(D-56)*.68;u(j,[[D,V-18,-15],[D+5,V+5,-19],[D-4,V+37,-23],[D+1,V+Ce(42,119),-25]],.75,3632257,"Moss",14,5);for(let fe=0;fe<11;fe++)l(j,D+Ce(-4,5),V+Ce(2,57),-23,1.3,3.1,.74,5019777,"Lucent \u2022 leaves").rotation.z=Ce(-1,1)}for(let[w,D,V,fe]of[[P,[189,264,349,451],[300,268,232,196],11.5],[S,[440,514,590],[404,384,368],9]])for(let W=1;W<D.length;W++){let se=D[W]-D[W-1],Se=se*.51+10;for(let de=0;de<14;de++){let X=(de+.5)/14,he=V[W-1]*(1-X)+V[W]*X,z=he-Se,E=Se-10-Math.sqrt(Math.max(0,Math.pow(se*.5-fe*.66,2)-Math.pow((X-.5)*se,2)))*1.12;E>6&&a(w,D[W-1]+X*se,z+E*.5,0,se/14+.23,E+3,fe*1.86,g)}}i("Masonry \u2022 broken retaining walls");for(let[w,D]of[[440,642],[514,592],[590,551]])for(let V=0;V<5;V++)f(S,w,D+7+V*46,0,18+V*2,35,21,3495284);for(let[w,D]of[[453,555],[665,533]])for(let V=0;V<10;V++)f(L,w+Ce(-7,5),D+10+V*13,-13,28,15,26,2441312,0,!0);for(let w=0;w<22;w++){let D=kt+w*kt/21;f(L,570+125*Pt(D),628+109*At(D),-32,15,13,14,3495537,D+kt/2,!0)}for(let w=0;w<12;w++)f(L,627+w*7,510+6*At(w*.46),-12,12,14,19,3428708,0,!0);for(let w=0;w<8;w++)f(k,672+w*13,528,-44,14,18,21,2373968);for(let w=0;w<9;w++)f(k,678+w*10,495,-9,8,11,12,2439511);for(let w of[-1,1]){let D=s(Y,719+w*83,462,3);for(let V of[-1,1])u(D,[[V*7,-20,-3],[V*7,-52,-3],[V*7,-92,-3]],.52,6668212,"Lucent \u2022 inlay",8,4);u(D,[[0,-105,-4],[w*9,-127,-6],[w*35,-140,-6],[w*37,-166,-4],[w*26,-189,-3],[w*10,-202,1]],.72,7519922,"Lucent \u2022 inlay",26,4);for(let V of[-21,-84])h(D,0,V,0,9.4,.52,9813915,"Lucent \u2022 inlay").rotation.x=kt/2}n.rotation.x=kt,n.scale.setScalar(1/30),n.position.set(-15,407.5/30,0),n.updateMatrixWorld(!0);let tt=new WeakMap;n.traverse(w=>{if(!w.info)return;let{geo:D,col:V,k:fe,bright:W}=w.info;!D.index&&!tt.has(D)&&tt.set(D,vh(D));let se=(D.index?D:tt.get(D)).clone();se.deleteAttribute("uv"),se.applyMatrix4(w.matrixWorld);let Se=new Float32Array(se.attributes.position.count*3);for(let de=0;de<Se.length;de+=3)Se[de]=(V>>16)/255*W,Se[de+1]=(V>>8&255)/255*W,Se[de+2]=(V&255)/255*W;se.setAttribute("color",new Lt(Se,3)),(e[fe]??=[]).push(se)});let ot={};for(let[w,D]of Object.entries(e))ot[w]=ax(D);return ot}var hx=`
uniform float time;
uniform sampler2D grain;
float noise(vec2 a){return texture2D(grain,a/256.).r;}
float fb(vec2 a){return noise(a)*.57+noise(a*2.13)*.25+noise(a*4.37)*.12+noise(a*8.22)*.06;}
float sq(float f){return f*f;}
float haze(vec3 rd){
 vec3 h=cameraPosition+rd*48.;
 float u=(h.x-.49*h.y+.04*h.z)*.78;
 float a=noise(vec2(u+time*.093,time*.12+8.3));
 float b=noise(vec2(u*2.27-time*.046,time*.18+37.));
 float g=noise(vec2(u*7.39,time*.31));
 float fall=exp(-.008*sq(u-.8))*smoothstep(-14.,16.,h.y);
 return fall*(.04+pow(.53*a+.39*b+.08*g,3.)*1.42+pow(g,6.)*.08);
}
vec3 ocean(vec3 rd){
 float sun=pow(max(0.,dot(rd,normalize(vec3(6.25,15.45,-9.)-cameraPosition))),20.);
 vec3 blue=mix(vec3(.004,.185,.34),vec3(.001,.278,.46),smoothstep(-.65,.21,rd.y));
 return blue+vec3(.003,.11,.16)*sun+vec3(.044,.41,.45)*haze(rd);
}
`,fx=`
varying vec3 ray;
void main(){ray=position; gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}
`,dx=hx+`
varying vec3 ray;
vec2 hash(vec2 x){return texture2D(grain,(x+.5)/256.).rg;}
float cell(vec2 p){
 vec2 q=floor(p),u=fract(p);float d=10.,e=10.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){
 vec2 g=vec2(float(i),float(j));vec2 r=g+.5+.42*sin(time*.61+6.283*hash(q+g))-u;
 float h=dot(r,r);
 e=min(e,max(h,d));d=min(d,h);
 }
 return sqrt(e)-sqrt(d);
}
void main(){
 vec3 r=normalize(ray);vec3 c=ocean(r);
 float a=(15.5-cameraPosition.y)/max(.005,r.y);
 vec3 p=cameraPosition+r*a;
 if(a>0.&&a<145.){
 vec2 v=p.xz;vec2 q=v*.32;
 q+=vec2(fb(v*.96+time*.21),fb(v*1.11-time*.19))*.9;
 float f=cell(q),g=cell(q*.74+16.);
 float w=exp(-sq((v.x-6.)/11.)-sq((v.y+7.)/15.));
 float glow=exp(-sq((v.x-7.)/5.4)-sq((v.y+7.)/8.));
 float light=exp(-21.*f)+.38*exp(-60.*g)+.32*exp(-5.*f);
 vec3 caustic=ocean(r)+vec3(.008,.204,.257)*w+vec3(.115,.19,.18)*glow+light*vec3(.86,.96,1.)*min(1.,w*1.33+.006)+vec3(.054,.095,.12)*noise(q*1.026)*w;
 c=mix(c,caustic,(1.-smoothstep(35.,87.,a))*.96);
 }
 gl_FragColor=vec4(c,1.);
}
`,px=`
attribute vec3 color;
uniform float time;
varying vec3 wp,wn,base,rest;
void main(){
 vec3 p=position;
 rest=p;
 #ifdef JELLY
 vec3 mid=vec3(8.4486,5.135,1.733);
 float t=time*1.27;
 float h=max(0.,mid.y-p.y);
 float b=.048*sin(t-h*.66);
 p.xz+=(p.xz-mid.xz)*b;
 p.y+=.168*sin(t)+.07*cos(t+h);
 #ifdef TAIL
 p.x+=smoothstep(2.1,6.,h)*(.41*sin(h*1.35-t*1.8+p.z)+.22*cos(t*1.33+1.76*p.x));
 p.z+=smoothstep(2.,6.,h)*.26*sin(t+h*1.8);
 #endif
 #endif
 #ifdef ORB
 p.y+=.47*sin(time*.72+position.x*.61);
 p.x+=.16*sin(time*1.51+position.y*.85);
 #endif
 #ifdef FISH
 p.x+=1.55*sin(time*.265+position.y*.08);
 p.y+=.16*sin(time*1.52+p.x*.46);p.z+=.19*cos(time*3.+p.x*2.);
 #endif
 wp=p;wn=normal;base=color;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,mx=hx+`
varying vec3 wp,wn,base,rest;
void main(){
 vec3 view=wp-cameraPosition;float d=length(view);vec3 r=normalize(view),n=normalize(wn);if(!gl_FrontFacing)n=-n;
 vec3 sun=normalize(vec3(5.,19.,-5.)-wp);
 float fres=pow(1.-clamp(-dot(n,r),0.,1.),2.);
 float fog=1.-exp(-max(0.,d-23.)*.023);
 vec3 c;float alpha=1.;
 #ifdef ORB
 float shine=max(0.,dot(n,normalize(vec3(-.34,.56,1.))));
 c=mix(vec3(.002,.11,.24),base,.32+fres*.9)+pow(shine,24.);
 alpha=.18+.68*sqrt(fres)+.64*pow(shine,26.);
 #elif defined(POLYP)
 c=base*(.93+.19*sin(time*2.+wp.x*1.7)+.08*noise(wp.zy*8.));
 fog*=.76;
 #elif defined(BELL)
 vec3 g=rest-vec3(8.4486,5.135,1.733);
 float angle=atan(g.z*1.38,g.x),h=-g.y;
 float rib=.5+.5*cos(angle*24.+.12*sin(h*4.));
 float shine=max(0.,dot(n,normalize(vec3(-.42,.51,1.))));
 float a=fb(g.xy*5.+time*.21);
 c=mix(vec3(.002,.185,.32),vec3(.025,.76,.64),smoothstep(.45,2.46,h)*.81+.21*rib);
 c+=pow(shine,67.)*vec3(.66,1.,1.)+.35*fres*vec3(.51,.98,1.)+.14*pow(rib,9.)+smoothstep(.68,.8,a)*.48;
 alpha=.59+.12*fres+.16*rib;
 #ifdef INNER
 alpha=.28;
 #endif
 fog*=.41;
 #else
 vec2 p=wp.xy+vec2(.51,-.62)*wp.z;
 float h=fb(p*2.91),fine=fb(p*24.);
 float l=dot(n,sun);
 float lit=pow(max(0.,l),2.);
 float ca=abs(fb(wp.xz*1.53+wp.y*vec2(.66,.18)+time*.18)-.53);
 float line=exp(-ca*59.);
 float damp=.2+.75*smoothstep(15.,32.,d);
 float rim=pow(fres,1.5)*max(0.,l+.42);
 float sheen=pow(max(0.,dot(normalize(sun-r),n)),7.);
 float occ=clamp((h+.42*fine-.23)*1.75,.15,1.23);
 c=vec3(.012,.039,.112)+base*(.014+.084*max(l,0.)+.12*lit)*(.23+.77*damp)*occ;
 c+=vec3(.03,.16,.23)*(lit*.4+.85*line*lit+.52*rim+sheen*.33)*occ*damp;
 c+=vec3(.29,.8,.86)*(.63*rim+sheen*.26+lit*line*.63)*occ;
 c+=vec3(.08,.44,.5)*pow(max(0.,l+.01),6.)*line*(1.-smoothstep(26.,55.,d));
 c+=vec3(.02,.22,.23)*exp(-.33*length(wp-vec3(8.46,-2.,1.75)));
 #ifdef SPONGE
 c+=base*(.4+lit*.32)*occ+.29*base*fres;
 #endif
 #ifdef BRASS
 c+=base*(.30+lit*.42)*occ+vec3(.18,.42,.32)*rim+vec3(.04,.10,.08)*sheen;
 #endif
 #ifdef FISH
 c=base*.83*(.62+lit*.84);
 #endif
 #endif
 float depth=smoothstep(33.,66.,d);
 c=mix(c,c*.36+vec3(.002,.015,.052),depth);
 vec3 water=ocean(r);
 c=mix(c,water*mix(1.,.84,depth*(1.-smoothstep(62.,87.,d))),fog);
 c+=vec3(.004,.061,.10)*exp(-.025*sq(wp.x)-.013*sq(wp.y+7.))*smoothstep(28.,52.,d);
 #ifndef POLYP
 #ifndef BELL
 c+=smoothstep(29.,62.,d)*.17*vec3(.03,.16,.16)*haze(r);
 #endif
 #endif
 gl_FragColor=vec4(c,alpha);
}
`,gx="varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",xx=`
varying vec2 p;
uniform sampler2D frame;
uniform vec2 ratio;
uniform vec2 focus;
uniform vec2 dial;
uniform float time;
vec3 bloom(vec2 dir,float lod){
 return max(vec3(0.),textureLod(frame,p+dir*exp2(lod)*ratio,lod).rgb-vec3(.08,.34,.43));
}
void main(){
 vec3 a=texture2D(frame,p).rgb;
 vec3 b=vec3(0.);
 for(int j=0;j<8;j++){
 vec2 q=vec2(cos(float(j)*2.4),sin(float(j)*2.4))*.94;
 b+=bloom(q,2.)*.088+bloom(q,4.)*.099;
 }
 vec2 g=(p-focus)*vec2(ratio.y/ratio.x,1.);
 vec2 d=(p-dial)*vec2(ratio.y/ratio.x,1.);
 a+=b*.33+vec3(.01,.14,.17)*exp(-dot(g,g)*78.)+vec3(.04,.36,.28)*exp(-dot(d,d)*680.)*(.9+.1*sin(time*2.6));
 a*=1.-.29*pow(length(2.*p-1.)*.742,2.3);
 a+=(fract(sin(dot(p,vec2(433.1271,733.3147)))*42565.3)-.5)*.009;
 gl_FragColor=vec4(a,1.);
}
`;var es=new dh({antialias:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"}),Pl=new Co,gi=new jt(49,1,.25,380);document.body.appendChild(es.domElement);var np=new Pn(1,1,{minFilter:ii,generateMipmaps:!0}),_x=23526,Il=()=>(_x=Math.imul(_x,1664525)+1013904223>>>0)/4294967296,jo=new Ws(Uint8Array.from({length:256*256*4},()=>Il()*256),256,256);jo.wrapS=jo.wrapT=Wi;jo.magFilter=jo.minFilter=Bt;jo.needsUpdate=!0;var Gr={time:{value:0},grain:{value:jo},ratio:{value:new Ee},frame:{value:np.texture},focus:{value:new Ee},dial:{value:new Ee}},ip=new at(new Qt(175,32,20),new $t({vertexShader:fx,fragmentShader:dx,depthWrite:!1,side:vn,uniforms:Gr}));ip.frustumCulled=!1;ip.renderOrder=-5;Pl.add(ip);var Sx=0,wx=0,Rw=ux();for(let[n,e]of Object.entries(Rw)){let t={},i=/Velum/.test(n);i&&(t.BELL=1),/Bubbles/.test(n)&&(i=!0,t.ORB=1),/Porifera/.test(n)&&(t.SPONGE=1),/inner/.test(n)&&(t.INNER=1),/Lucent|Fan/.test(n)&&(t.POLYP=1),/Velum|frill|veins|gills|tendrils|spawn/.test(n)&&(t.JELLY=1),/tendrils/.test(n)&&(t.TAIL=1),/Shoal|scales/.test(n)&&(t.FISH=1),/Bronze|Threshold/.test(n)&&(t.BRASS=1);let s=e.attributes.position,r=e.index.array,o=[];for(let l=0;l<r.length;l+=3)Math.max(s.getZ(r[l]),s.getZ(r[l+1]),s.getZ(r[l+2]))<3.17&&o.push(r[l],r[l+1],r[l+2]);if(!o.length)continue;e.setIndex(o);let a=new at(e,new $t({vertexShader:px,fragmentShader:mx,uniforms:Gr,defines:t,transparent:i,depthWrite:!i,side:wn}));a.name=n,a.renderOrder=i?n.includes("inner")?3:4:0,Pl.add(a),Sx+=e.index.count/3,wx+=e.attributes.position.count}console.log("geometry",wx,Sx);var sp=[];for(let n=0;n<1700;n++)sp.push((Il()-.5)*55,(Il()-.5)*38,Il()*58-33,Il());var rp=new Tt;rp.setAttribute("position",new $e(sp.flatMap((n,e)=>e%4===3?[]:[n]),3));rp.setAttribute("s",new $e(sp.filter((n,e)=>e%4===3),1));var Iw=new Ar(rp,new $t({uniforms:Gr,transparent:!0,depthWrite:!1,blending:xl,vertexShader:`
uniform float time;attribute float s;varying float a;
void main(){
 vec3 p=position;p.x+=.3*sin(time*.47+p.z);p.y=mod(p.y+time*(.12+.12*s)+19.,38.)-19.;
 vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
 gl_PointSize=clamp((66.+510.*pow(s,9.))/-mv.z,1.,27.);
 a=(.53+.67*s)*smoothstep(4.,16.,-mv.z)*(.67+.33*sin(p.x+time*1.86));
}`,fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.41,.94,1.,(exp(-d*7.)+1.3*exp(-d*26.))*a);}"}));Pl.add(Iw);var Tx=new Co,Ax=new at(new ni(2,2),new $t({uniforms:Gr,vertexShader:gx,fragmentShader:xx}));Ax.frustumCulled=!1;Tx.add(Ax);function Pw(n){Gr.time.value=n,gi.updateMatrixWorld();for(let[e,t]of[["focus",3.45],["dial",-.86]]){let i=new F(8.46,t,2.21).project(gi);Gr[e].value.set(i.z>1?-20:.5+.5*i.x,.5+.5*i.y)}es.setRenderTarget(np),es.render(Pl,gi),es.setRenderTarget(null),es.render(Tx,gi),es.setRenderTarget(null)}var xt=new ft,Wn=gi;xt.position.set(8.46,-2.24,7.65);xt.scale.setScalar(.72);Pl.add(xt);var tp=n=>n.multiplyScalar(.72).add(xt.position);function Ex(n,e,t){return tp(new F(n,e,t)).project(gi)}function Ll(n,e){gi.position.copy(tp(new F(...n))),gi.lookAt(tp(new F(...e))),gi.updateMatrixWorld()}var vx=0,yx=0,Mx=0;function op(){let n=innerWidth,e=innerHeight,t=Math.min(devicePixelRatio||1,1.55);if(!n||!e||n===vx&&e===yx&&Mx===t)return;vx=n,yx=e,Mx=t;let i=Math.max(1,Math.floor(n*t)),s=Math.max(1,Math.floor(e*t));(es.domElement.width!==i||es.domElement.height!==s)&&es.setSize(i,s,!1);let r=es.getContext(),o=r.drawingBufferWidth,a=r.drawingBufferHeight;np.setSize(o,a),Gr.ratio.value.set(1/o,1/a),gi.aspect=n/e,gi.fov=51,gi.updateProjectionMatrix()}op();addEventListener("resize",op);var bx=!1;function Mh(n){if(op(),!bx){let e=new Set;xt.traverse(t=>{!t.isMesh||t.material.isShaderMaterial||e.has(t.material)||(e.add(t.material),t.material.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <colorspace_fragment>",`
         gl_FragColor.rgb=sRGBTransferOETF(gl_FragColor).rgb*.86;
         gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.015,.23,.36),smoothstep(8.,26.,gl_FragCoord.z/gl_FragCoord.w)*.74);
       `)})}),bx=!0}Pw(n)}var{sin:Rx,cos:Lw,atan2:Sh,exp:bh,min:Hr,max:ap,hypot:lp,PI:Cx}=Math,Dl=n=>Sh(Rx(n),Lw(n)),Nl=n=>n*n*(3-2*n),Dw=.024;function Nw(n,e){let t=n-Dw*e;return t<=0||t>=.59?0:t<.15?.8*Nl(t/.15):t<.34?.8-1.8*Nl((t-.15)/.19):Nl((t-.34)/.25)-1}function Uw(n,e){let t=e.foe;if(n.actor!==t||e.t<n.time){let y=Sh(e.player.x-t.x,e.player.z-t.z),T=lp(e.player.x-t.x,e.player.z-t.z)>1.48?1:0;Object.assign(n,{travel:!!T,ramp:T,rate:0,lean:T,quiet:0,run:0,actor:t,x:t.x,z:t.z,time:e.t,age:1/0,armed:!0,yaw:y,heading:y,aim:y,px:t.x,pz:t.z,flow:0})}let i=e.t-n.time;if(i<=0)return n;let s=t.x-n.x,r=t.z-n.z,o=lp(s,r);e.phase==="recover"&&(n.armed=!0);let a=e.phase==="hunt"||e.phase==="locked",l=e.aim?.bait?e.aim:e.player,c=l.x-t.x,u=l.z-t.z,h=lp(c,u),f=o>i*.32;a&&h>.22?n.heading=Sh(c,u):f&&(n.heading=Sh(s,r));let d=o<i*.14;n.quiet=d?n.quiet+i:0,n.run=a&&f?n.run+o:0,!n.travel&&n.run>=.15&&(n.travel=!0),n.armed&&a&&f&&n.travel&&(n.age=0,n.armed=!1),n.age+=i;let g=.06,_=bh(-i/g),x=g*(1-_)/i;n.px=t.x+(n.px-n.x)*_-s*x,n.pz=t.z+(n.pz-n.z)*_-r*x,n.flow+=(Hr(1,o/(2.23*i))-n.flow)*(1-bh(-i/.145));for(let y=i;y>1e-8;){let T=Hr(y,.008333333333333333),C=4.85*T;n.aim=Dl(n.aim+ap(-C,Hr(C,Dl(n.heading-n.aim)*(1-bh(-12*T))))),n.yaw=Dl(n.yaw+Dl(n.aim-n.yaw)*(1-bh(-14*T))),y-=T}let p=Math.abs(Dl(n.heading-n.yaw))<.14,v=n.quiet>=.11&&n.flow<.49,M=a&&h<1.52;n.travel&&v&&p&&(M||e.phase==="recover"||e.phase==="lost")&&(n.travel=!1);for(let y=i;y>1e-8;){let T=Hr(y,.008333333333333333),C=n.travel?2.15:-1.82;n.rate+=ap(-T*22,Hr(T*22,C-n.rate)),n.ramp=Hr(1,ap(0,n.ramp+T*n.rate)),(n.ramp===0||n.ramp===1)&&(n.rate=0),y-=T}return n.lean=Nl(n.ramp),n.time=e.t,n.x=t.x,n.z=t.z,n}function wh(n,e,t){let i={},s={};t.traverse(u=>{u.isMesh&&(u.frustumCulled=!1),u.isBone&&(i[u.name]=u)});let r=[],o=i.Head.quaternion.clone();for(let[u,h]of[["L",1],["R",-1]]){i["Arm"+u].rotateZ(h*.12).rotateY(-h*.08),i["Elbow"+u].rotateY(-h*.15),i["Thigh"+u].rotateZ(h*.048);for(let[f,d,g,_,x]of[["Thigh",0,.102,-.085,-.195],["Knee",.92,.119,.165,.19],["Foot",1.61,.155,.035,.35]]){let p=i[f+u];r.push({joint:p,q:p.quaternion.clone(),lag:d,amp:h*g,hover:_,swim:x})}}let a=[.32,.25,.17,.13,.085,.06,.025],l=[.285,.26,.235,.215,.19,.17,.145],c=a.map((u,h)=>{let f=i["Tail"+h];return{bone:f,angle:u,q:f.quaternion.clone()}});return u=>{let{age:h,yaw:f,flow:d,px:g,pz:_,lean:x}=Uw(s,u);n.rotation.y=f;let p=.05+1.34*x;e.rotation.set(p,0,u.phase==="won"?Nl(Hr(1,u.clock*1.65))*Cx*.56:0,"ZXY"),i.Head.quaternion.copy(o),i.Head.rotateX(-.025-.595*x);for(let M=0;M<c.length;M++){let{bone:y,angle:T,q:C}=c[M],P=l[M]*Nw(h,M);y.quaternion.copy(C),y.rotateX(-T*(.13+.87*x)),P&&y.rotateX(.86*P).rotateZ(-.67*P)}let v=Number.isFinite(h)?h*(2*Cx/1.24):0;for(let{joint:M,q:y,lag:T,amp:C,hover:P,swim:O}of r)M.quaternion.copy(y),M.rotateX(P+(O-P)*x+C*d*x*Rx(v-T));return{x:g,y:1.57+.21*(1-x),z:_}}}var ts={z:14,half:1.3,top:1.4,bottom:.32},Ul=(n,e,t)=>Math.max(e,Math.min(n,t));function ns(n){return n=Ul(n,0,1),n*n*(3-2*n)}var oi=n=>-3.6*ns((n-4.6)/6.5),Th=n=>n.phase==="sink"||n.phase==="swim";function Px(n){return n.phase="sink",n.player.z=24,n.player.y=oi(24)+.16,n.player.yaw=Math.PI,n.vx=0,n.vz=-1,n}var Lx=ts.bottom-2.08;function Ix(n,e,t){return Math.abs(t-ts.z)>ts.half+1.02||e>=ts.top+.16?!1:e>Lx||Math.abs(n)>3.03}var Dx=n=>3.15+2.25*ns((n-4.2)/6),Ow=4.5,Fw=1.35;function Jo(n){let e=n.has("KeyX");n.clear(),e&&n.add("KeyX")}function cp(n,e,t){let i=t.has("KeyX"),s=oi(n.z)+.16,r=Dx(n.z);Math.abs(n.z-ts.z)<=ts.half+1.02&&(n.y>=ts.top+.16?s=ts.top+.16:r=Lx),n.y=Ul(n.y+e*(i?Ow:-Fw),s,r)}function Nx(n,e,t,i){let s=n.player,r=n.phase==="swim",o=Number(t.has("KeyD")||t.has("ArrowRight"))-Number(t.has("KeyA")||t.has("ArrowLeft")),a=Number(t.has("KeyS")||t.has("ArrowDown"))-Number(t.has("KeyW")||t.has("ArrowUp")),l=Math.hypot(o,a);n.dash||(l&&(n.vx=o/l,n.vz=a/l,s.yaw=Math.atan2(o,a)),t.delete("Space")&&!n.cool&&(!l&&!r&&(n.vx=s.x>0?-1:1,n.vz=0),n.cool=1.04,n.dash=.24,i("dash")));let c=n.dash?15:l?r?5.45:4.8:0,u=t.has("KeyX");s.walk=c>0||u,s.lean+=((n.dash?1.3:c?u?.66:1.03:u?.18:.06)-s.lean)*Math.min(1,e*10);let h=c*e;cp(s,e,t);let f=Ul(s.x+h*n.vx,-7.65,7.65),d=Ul(s.z+h*n.vz,-6.05,r?26.4:4.08);n.blocked=!1,Ix(f,s.y,s.z)?n.blocked=!0:s.x=f,Ix(s.x,s.y,d)?n.blocked=!0:(s.z=d,s.y=Ul(s.y,oi(d)+.16,Dx(d))),r&&Math.abs(s.z-14)<.45&&(n.path=s.y>1?"\u6A4B\u9762\u4E0A\u65B9":"\u6A4B\u4E0B\u62F1\u6D1E"),r&&s.z<4.08&&Math.abs(s.x)<6.65&&(n.gatherZ=s.z-2.86,n.phase="fish",n.clock=0,n.arriving=1.2,n.cool=n.dash=0,s.walk=!1,n.vx=1,n.vz=0,Jo(t),i("eat"))}var{PI:Bw,sin:Ah,cos:zw,max:kw}=Math;function Ox(n){fp.value=n,$o.visible=!1,dp.forEach(({fish:e})=>e.visible=!1)}var $o=new ft;xt.add($o);var fp={value:0},Vw=new $t({uniforms:{time:fp},vertexShader:`
 varying vec3 v;
 void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,fragmentShader:`
 varying vec3 v;uniform float time;
 float rnd(vec2 p){return fract(sin(dot(p,vec2(123.1,59.91)))*7834.24);}
 void main(){
 vec2 p=v.xz;
 vec2 d=p+vec2(sin(p.y*2.+time*.8),cos(p.x*2.-time*.7))*.28;
 float q=sin(d.x*2.3+time*.45)+cos(d.y*3.6-time*.7)+sin(dot(d,vec2(3.,2.))+.5*time);
 float c=pow(max(0.,1.-abs(q)*.88),6.);
 float sun=exp(-.019*p.x*p.x);
 float sand=smoothstep(3.,9.,p.y+.6*sin(p.x));
 vec2 tile=vec2(p.x*.5+.5*mod(floor(p.y*.74),2.),p.y*.74);
 float gap=min(abs(fract(tile).x-.5),abs(fract(tile).y-.5));
 float crack=smoothstep(.001,.027,gap);
 vec3 col=mix(vec3(.028,.128,.204),vec3(.12,.403,.497),sun);
 col*=mix(.65+crack*.26+rnd(floor(tile+.5))*.15,.78+.05*sin(d.y*9.),sand);
 col+=vec3(.025,.082,.092)*(q*.24+.52*c)+vec3(.025,.165,.151)*c*sun;
 col+=.036*rnd(floor(p*80.));
 col*=1.-.62*(1.-smoothstep(.65,2.7,abs(p.y-14.)));
 gl_FragColor=vec4(col,1.);
 }`}),Fx=new ni(24,38,24,96).rotateX(-Bw/2).translate(0,0,11.5),up=Fx.attributes.position;for(let n=0;n<up.count;n++)up.setY(n,oi(up.getZ(n)));xt.add(new at(Fx,Vw));var Ux=761,Pi=()=>(Ux=Math.imul(Ux,1664525)+1013904223>>>0)/4294967296,Gw=new Jt,hp=new Za(1,0),Bx=new ol,zx=new Qt(1,10,7),Eh=new Map;function Xr(n,e,t,i,s,r,o,a,l,c=!0){let u=t+":"+c+":"+(n===$o);Eh.has(u)||Eh.set(u,c?new _n({color:t,flatShading:!0,roughness:.9}):new It({color:t}));let h=new at(e,Eh.get(u));return h.position.set(i,s,r),h.scale.set(o,a,l),n.add(h),h}var Wr=(...n)=>Xr($o,Gw,...n),er=ts.z;for(let n=-7;n<=7;n++){let e=n*1.25;if(n===-5||n===6){Xr($o,hp,2308691,e,.42,er,.9,.94,1.36);continue}Wr(n%2?2375770:2640994,e,.82,er,1.235,1,2.6),Wr(4748929,e,1.355,er,1.23,.09,2.52),Wr(4488582,e,.89,er+1.31,1.23,.08,.05),n%2===0&&(Wr(7404512,e,.89,er+1.36,.21,.21,.065,!1).rotation.z=.785)}for(let n of[-1,1]){for(let e=0;e<6;e++){let t=1.92+.18*e;Wr(e%2?1653072:2115163,n*(4.06+t*.5),-.01-e*.68,er,t,.675,2.6)}for(let e of[5.4,7.6])Wr(1589331,n*e,.03,er,.84,2.7,2.4),Wr(4289148,n*e,1.23,er,1.14,.34,2.6);for(let e=0;e<45;e++){let t=e*.8-6.9,i=oi(t);if(Xr(xt,hp,e%2?1585996:1124673,n*(10.55+Pi()*.65),i+.3,t,1.85,1.8+Pi()*3.1,2).rotation.y=Pi(),Xr(xt,hp,2641248,n*(9.48+Pi()*.41),i-.2,t,1.16,.4+Pi(),1.2),e%3===0)for(let s=-2;s<=2;s++)Xr(xt,Bx,s%2?5625293:7246038,n*(8.64+Pi()*.42),i+.42,t+s*.21,.075,.36+Pi()*.59,.1,!1).rotation.x=s*.36}}var dp=[],kx=[];for(let[n,e,t]of[[0,-2.1,18],[0,-2.6,13.7],[0,2.44,14],[0,.4,8.7],[0,1,3.1]])for(let i=0;i<5;i++){let s=new ft;xt.add(s),Xr(s,zx,6684649,0,0,0,.086,.12,.325,!1);for(let r of[-1,1])Xr(s,Bx,16177789,0,r*.075,.32,.042,.06,.144,!1).rotation.x=-r*.65;dp.push({fish:s,x:n+(i-2)*.54,y:e+.17*(i%2),z:t+Math.abs(i-2)*.45})}var Hw=new It({color:10877695,transparent:!0,opacity:.42,depthWrite:!1});for(let n=0;n<115;n++){let e=new at(zx,Hw);xt.add(e),e.scale.setScalar(.017+Pi()**3*.088),kx.push({o:e,x:(n%2?1:-1)*(.36+Pi()*2.6),y:Pi()*11,z:Pi()*30-4})}function Vx(n,e){let{player:t,t:i,phase:s}=n;fp.value=i;let r=s==="sink",o=Th(n),a=o?0:n.arriving?ns(1-n.arriving/1.2):1,l=(x,p,v=a)=>x+(p-x)*v,c=kw(1,1.52/Wn.aspect),u=ns((i-.4)/3.5),h=ns((i-2.55)/2.85),f=t.x*.78,d=t.y+2.84,g=t.z+7.32*c,_=8.6-11.68*u;r?Ll([l(-1.25,f,h),l(_+1.44,d,h),l(27.14+u*1.2,g,h)],[l(-1.63,0,h),l(_+.33,t.y+1.18,h),l(23.9,22.35,h)]):Ll([l(f,t.x*.21)+e*Ah(i*83),l(d,(11.6+t.y*.38)*c)+e*zw(i*66),l(g,13.55*c+t.z*.2)],[l(t.x*.96,t.x*.21),l(t.y+1.18,1.24+t.y*.29),l(t.z-1.65,-.45+t.z*.2)]),$o.visible=o&&t.z>11.7;for(let[x,p]of Eh)if(x.endsWith("true")){let v=t.y<1.56?ns((t.z-11.7)/3.05):1;p.transparent!==v<1&&(p.transparent=v<1,p.depthWrite=v===1,p.needsUpdate=!0),p.opacity=v}return dp.forEach(({fish:x,x:p,y:v,z:M},y)=>{x.visible=o&&M<t.z+1.5,x.position.set(p+.16*Ah(i*2+y),v+.14*Ah(i*2.4+y),M-.6*(i%1.9)),x.rotation.y=.42*Ah(i*6+y)}),kx.forEach(({o:x,x:p,y:v,z:M},y)=>{let T=r&&y<48;x.position.set(T?-1.25+p*.55:p*2.15,T?_-1.4+(v+i*1.5)%5:oi(M)+(v+i*.62)%11,T?23.5+M%3:M)}),{h:_,rise:h}}var Ch=class extends Ki{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new yp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new Sp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new bp(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new xp(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Np(t)})}load(e,t,i,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ms.extractUrlBase(e);o=Ms.resolveURL(c,this.path)}else o=Ms.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ko(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===qx){try{o[rt.KHR_BINARY_GLTF]=new Up(e)}catch(h){s&&s(h);return}r=JSON.parse(o[rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Gp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case rt.KHR_MATERIALS_UNLIT:o[h]=new _p;break;case rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Op(r,this.dracoLoader);break;case rt.KHR_TEXTURE_TRANSFORM:o[h]=new Fp;break;case rt.KHR_MESH_QUANTIZATION:o[h]=new Bp;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function Ww(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},xp=class{constructor(e){this.parser=e,this.name=rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Xe(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],xn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Zs(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new dl(u),c.distance=h;break;case"spot":c=new fl(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),is(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return i._getNodeRef(t.cache,a,l)})}},_p=class{constructor(){this.name=rt.KHR_MATERIALS_UNLIT}getMaterialType(){return It}extendParams(e,t,i){let s=[];e.color=new Xe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],xn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,sn))}return Promise.all(s)}},vp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},yp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(a,a)}return Promise.all(r)}},Mp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},bp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Sp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Xe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],xn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",o.sheenColorTexture,sn)),o.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},wp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Tp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Xe().setRGB(a[0],a[1],a[2],xn),Promise.all(r)}},Ap=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ep=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Xe().setRGB(a[0],a[1],a[2],xn),o.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",o.specularColorTexture,sn)),Promise.all(r)}},Cp=class{constructor(e){this.parser=e,this.name=rt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Rp=class{constructor(e){this.parser=e,this.name=rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Ip=class{constructor(e){this.parser=e,this.name=rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Pp=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Lp=class{constructor(e){this.parser=e,this.name=rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=i.textureLoader;if(a.uri){let c=i.options.manager.getHandler(a.uri);c!==null&&(l=c)}return i.loadTextureImage(e,o.source,l)}},Dp=class{constructor(e){this.name=rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},Np=class{constructor(e){this.name=rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let c of s.primitives)if(c.mode!==xi.TRIANGLES&&c.mode!==xi.TRIANGLE_STRIP&&c.mode!==xi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let _=new Ze,x=new F,p=new On,v=new F(1,1,1),M=new wr(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&x.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),M.setMatrixAt(y,_.compose(x,p,v));for(let y in l)if(y==="_COLOR_0"){let T=l[y];M.instanceColor=new Xs(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Ut.prototype.copy.call(M,g),this.parser.assignFinalMaterial(M),d.push(M)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},qx="glTF",Ol=12,Gx={JSON:1313821514,BIN:5130562},Up=class{constructor(e){this.name=rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ol),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ol,r=new DataView(e,Ol),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Gx.JSON){let c=new Uint8Array(e,Ol+o,a);this.content=i.decode(c)}else if(l===Gx.BIN){let c=Ol+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Op=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=kp[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=kp[u]||u.toLowerCase();if(o[u]!==void 0){let f=i.accessors[e.attributes[u]],d=Qo[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let g in d.attributes){let _=d.attributes[g],x=l[g];x!==void 0&&(_.normalized=x)}h(d)},a,c,xn,f)})})}},Fp=class{constructor(){this.name=rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Bp=class{constructor(){this.name=rt.KHR_MESH_QUANTIZATION}},Rh=class extends _s{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(i-t)/u,f=h*h,d=f*h,g=e*c,_=g-c,x=-2*d+3*f,p=d-f,v=1-x,M=p-f+h;for(let y=0;y!==a;y++){let T=o[_+y+a],C=o[_+y+l]*u,P=o[g+y+a],O=o[g+y]*u;r[y]=v*T+M*C+x*P+p*O}return r}},Xw=new On,zp=class extends Rh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return Xw.fromArray(r).normalize().toArray(r),r}},xi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Qo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Hx={9728:Xt,9729:Bt,9984:Mu,9985:Go,9986:Dr,9987:ii},Wx={33071:di,33648:Mo,10497:Wi},pp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},kp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},tr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qw={CUBICSPLINE:void 0,LINEAR:br,STEP:Mr},mp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yw(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new _n({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),n.DefaultMaterial}function qr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function is(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Zw(n,e,t){let i=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(i=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(i){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):n.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):n.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):n.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return i&&(n.morphAttributes.position=u),s&&(n.morphAttributes.normal=h),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function Kw(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jw(n){let e,t=n.extensions&&n.extensions[rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+gp(t.attributes):e=n.indices+":"+gp(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+gp(n.targets[i]);return e}function gp(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Vp(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Jw(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $w=new Ze,Gp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ww,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=i&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&o<98?this.textureLoader=new ul(this.options.manager):this.textureLoader=new pl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ko(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:i,userData:{}};return qr(r,a,s),is(a,s),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){i.load(Ms.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=pp[s.type],a=Qo[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Lt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=pp[s.type],c=Qo[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,x;if(d&&d!==h){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,M=t.cache.get(v);M||(_=new c(a,p*d,s.count*d/u),M=new Ro(_,d/u),t.cache.add(v,M)),x=new Io(M,l,f%d/u,g)}else a===null?_=new c(s.count*l):_=new c(a,f,s.count*l),x=new Lt(_,l,g);if(s.sparse!==void 0){let p=pp.SCALAR,v=Qo[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,T=new v(o[1],M,s.sparse.count*p),C=new c(o[2],y,s.sparse.count*l);a!==null&&(x=new Lt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let P=0,O=T.length;P<O;P++){let b=T[P];if(x.setX(b,C[P*l]),l>=2&&x.setY(b,C[P*l+1]),l>=3&&x.setZ(b,C[P*l+2]),l>=4&&x.setW(b,C[P*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=g}return x})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=i.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Hx[f.magFilter]||Bt,u.minFilter=Hx[f.minFilter]||ii,u.wrapS=Wx[f.wrapS]||Wi,u.wrapT=Wx[f.wrapT]||Wi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Xt&&u.minFilter!==Bt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=i.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let x=new rn(_);x.needsUpdate=!0,f(x)}),t.load(Ms.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),is(h,o),h.userData.mimeType=o.mimeType||Jw(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[rt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new No,Bn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(a,l)),i=l}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,l=this.cache.get(a);l||(l=new Do,Bn.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(a,l)),i=l}if(s||r||o){let a="ClonedMaterial:"+i.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=i.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(i))),i=l}e.material=i}getMaterialType(){return _n}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],o,a={},l=r.extensions||{},c=[];if(l[rt.KHR_MATERIALS_UNLIT]){let h=s[rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Xe(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],xn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,sn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=wn);let u=r.alphaMode||mp.OPAQUE;if(u===mp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===mp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==It&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==It&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==It){let h=r.emissiveFactor;a.emissive=new Xe().setRGB(h[0],h[1],h[2],xn)}return r.emissiveTexture!==void 0&&o!==It&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,sn)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),is(h,r),t.associations.set(h,{materials:e}),r.extensions&&qr(s,h,r),h})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(a){return i[rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Xx(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=jw(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[rt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Xx(new Tt,c,t),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Yw(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let _=u[d],x=o[d],p,v=c[d];if(x.mode===xi.TRIANGLES||x.mode===xi.TRIANGLE_STRIP||x.mode===xi.TRIANGLE_FAN||x.mode===void 0)p=r.isSkinnedMesh===!0?new Va(_,v):new at(_,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),x.mode===xi.TRIANGLE_STRIP?p.geometry=Zd(p.geometry,Sl):x.mode===xi.TRIANGLE_FAN&&(p.geometry=Zd(p.geometry,Xo));else if(x.mode===xi.LINES)p=new Ha(_,v);else if(x.mode===xi.LINE_STRIP)p=new Tr(_,v);else if(x.mode===xi.LINE_LOOP)p=new Wa(_,v);else if(x.mode===xi.POINTS)p=new Ar(_,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(p.geometry.morphAttributes).length>0&&Kw(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),is(p,r),x.extensions&&qr(s,p,x),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&qr(s,h[0],r),h[0];let f=new ft;r.extensions&&qr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new jt(Ad.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Ys(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),is(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Ze;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ga(a,l)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],g=s.samplers[d.sampler],_=d.target,x=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,v=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],_=h[3],x=h[4],p=[];for(let M=0,y=f.length;M<y;M++){let T=f[M],C=d[M],P=g[M],O=_[M],b=x[M];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let S=i._createAnimationTracks(T,C,P,O,b);if(S)for(let L=0;L<S.length;L++)p.push(S[L])}let v=new cl(r,void 0,p);return is(v,s),v})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(i.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,$w)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Po:c.length>1?u=new ft:c.length===1?u=c[0]:u=new Ut,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),is(u,r),r.extensions&&qr(i,u,r),r.matrix!==void 0){let h=new Ze;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new ft;i.name&&(r.name=s.createUniqueName(i.name)),is(r,i),i.extensions&&qr(t,r,i);let o=i.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Bn||f instanceof rn)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,i,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];tr[r.path]===tr.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(tr[r.path]){case tr.weights:c=qi;break;case tr.rotation:c=Yi;break;case tr.translation:case tr.scale:c=Zi;break;default:switch(i.itemSize){case 1:c=qi;break;case 2:case 3:default:c=Zi;break}break}let u=s.interpolation!==void 0?qw[s.interpolation]:br,h=this._getArrayFromAccessor(i);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+tr[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Vp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof Yi?zp:Rh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Qw(n,e,t){let i=e.attributes,s=new Qn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),a.normalized){let u=Vp(Qo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new F,l=new F;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=Vp(Qo[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}n.boundingBox=s;let o=new Fn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=o}function Xx(n,e,t){let i=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){n.setAttribute(a,l)})}for(let o in i){let a=kp[o]||o.toLowerCase();a in n.attributes||s.push(r(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});s.push(o)}return st.workingColorSpace!==xn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),is(n,e),Qw(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Zw(n,e.targets,t):n})}var Ih=new Map;function Yx(n){if(Ih.has(n))return Ih.get(n);let e=new Promise((t,i)=>{let s=document.createElement("script");s.src="data/"+n+".js",s.onerror=()=>{s.remove(),i(Error("\u7F3A\u5C11 "+n+"\uFF0C\u8ACB\u5148\u5B8C\u6574\u89E3\u58D3\u7E2E\u3002"))},s.onload=async()=>{s.remove();try{let r=s.payload;delete s.payload;let o=new ReadableStream({pull(a){if(!r.length)return a.close();let l=r.shift();if(Uint8Array.fromBase64)a.enqueue(Uint8Array.fromBase64(l));else{let c=atob(l),u=new Uint8Array(c.length);for(let h=0;h<u.length;h++)u[h]=c.charCodeAt(h);a.enqueue(u)}}});t(new Uint8Array(await new Response(o.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()))}catch(r){i(r)}},document.head.append(s)}).finally(()=>Ih.delete(n));return Ih.set(n,e),e}var Zx=()=>Yx("Whale-Stride-F");var Yr=(n,e=.87)=>new _n({color:n,roughness:e}),eT=(n,e=1)=>new It({color:n,transparent:e<1,opacity:e,side:wn,depthWrite:e===1});function Kx(n,e,t,i=0,s=0,r=0){let o=new at(n,e);return o.position.set(i,s,r),t.add(o),o}var tT=new Qt(1,24,16);function yn(n,e,t,i,s,r,o,a,l=0,c=0,u=0){let h=Kx(tT,e,n,t,i,s);return h.scale.set(r,o,a),h.rotation.set(l,c,u),h}function nT(n,e){let t=document.createElement("canvas");t.width=t.height=64;let i=t.getContext("2d"),s=i.createRadialGradient(32,32,3,32,32,31);s.addColorStop(0,"#191022bb"),s.addColorStop(.4,"#1910227a"),s.addColorStop(1,"#19102200"),i.fillStyle=s,i.fillRect(0,0,64,64);let r=Kx(new ni(e,e),new It({map:new Xa(t),transparent:!0,depthWrite:!1}),n,0,.025,0);return r.rotation.x=-Math.PI/2,r}function Ph(n){let e=new ft;n.add(e);let t=nT(e,1.45),i=new ft;e.add(i);let s=Yr(15383160),r=Yr(11366989),o=Yr(16770228),a=Yr(3754357),l=Yr(2170159),c=Yr(9589098),u=Yr(12965104,.36);yn(i,r,0,.45,0,.37,.41,.29),yn(i,a,0,.42,.073,.28,.32,.24),yn(i,s,0,.98,0,.48,.49,.42),yn(i,r,0,.91,.185,.363,.335,.29),yn(i,o,0,.9,.323,.317,.275,.172);for(let _ of[-1,1])yn(i,l,_*.106,.935,.488,.034,.057,.023),yn(i,eT(16775134),_*.106-.008,.956,.507,.012,.016,.009),yn(i,c,_*.15,.85,.471,.052,.025,.016);let h=[-1,1].map(_=>yn(i,s,_*.31,1.28,-.06,.112,.245,.11,-.1,0,_*-.43));yn(i,c,0,.695,.005,.345,.088,.329);let f=yn(i,a,0,.38,-.18,.29,.356,.14,.21);yn(i,s,0,.38,-.321,.05,.08,.027);let d=[-1,1].map(_=>{let x=new ft;return x.position.set(_*.14,.32,0),i.add(x),yn(x,a,0,-.122,0,.094,.17,.092),yn(x,l,0,-.244,.049,.11,.073,.146),x}),g=new ft;return g.position.set(-.31,.57,0),i.add(g),yn(g,s,-.05,-.12,.025,.108,.171,.1,0,0,-.2),yn(g,o,-.055,-.222,.11,.083,.085,.083),yn(i,s,.319,.44,.057,.103,.155,.104,0,0,.24),{p:e,o:i,s:t,ears:h,cape:f,legs:d,hand:g,materials:[s,r,o,a,l,c,u]}}var Fl=1056054,Bl=16774615,Hp=16756001,Wp=14764854,iT=7397111,sT=new Qt(1,16,12);function _i(n,e,t,i,s,r,o,a){let l=qp(n,sT,e,t,i,s);return l.scale.set(r,o,a),l}function Lh(n,e,t,i){let s=jx(n,e,0,t),r=jx(s),o=[];_i(r,Fl,0,.7,0,.59,.72,.49),_i(r,Bl,0,.65,.14,.52,.58,.4),_i(r,Fl,0,1.31,0,.59,.55,.53);for(let a of[-1,1])_i(r,Bl,a*.19,1.29,.32,.31,.39,.23),_i(r,Fl,a*.22,1.39,.525,.068,.104,.05),_i(r,16777215,a*.2,1.43,.565,.021,.032,.013),_i(r,15829891,a*.35,1.24,.506,.084,.043,.03),_i(r,Hp,a*.24,.09,.19,.21,.085,.28),o.push(_i(r,Fl,a*.58,.81,0,.147,.44,.2)),i==="old"&&(ea(r,Fl,a*.25,1.54,.53,.25,.07,.06).rotation.z=a*.24);if(_i(r,Hp,0,1.23,.58,.144,.084,.126),Xp(r,i==="old"?iT:Wp,0,1,.01,.514,.11,18),ea(r,Wp,0,.75,.562,.32,.21,.023),ea(r,Bl,0,.71,.585,.31,.13,.023),typeof i=="number")if(_i(r,i,0,1.7,0,.57,.36,.55),Xp(r,i,0,1.7,0,.665,.1,20),i===Hp){ea(r,Wp,0,1.93,0,.132,.29,.95),ea(r,Bl,0,1.82,.57,.36,.34,.04);for(let a of[0,1])ea(r,2133649,0,1.82,.61,a?.08:.27,a?.28:.08,.03)}else _i(r,Bl,0,2.1,0,.13,.13,.13);return Xp(s,1260626,0,.035,0,.61,.029,20,!0),{p:s,body:r,wings:o}}var rT=new Jt;function jx(n,e=0,t=0,i=0){let s=new ft;return n.add(s),s.position.set(e,t,i),s}function qp(n,e,t,i,s,r,o=!1){let a=t.isMaterial?t:o?new It({color:t,toneMapped:!1}):new _n({color:t,roughness:.84,flatShading:!0}),l=new at(e,a);return n.add(l),l.position.set(i,s,r),l}function ea(n,e,t,i,s,r,o,a,l){let c=qp(n,rT,e,t,i,s,l);return c.scale.set(r,o,a),c}function Xp(n,e,t,i,s,r,o,a=12,l=!1,c=r){return qp(n,new Ci(r,c,o,a),e,t,i,s,l)}var{hypot:Jx,cos:oT,sin:aT,min:lT,max:Dh}=Math,Ln=(n,e)=>Jx(n.x-e.x,n.z-e.z);function Yp(n){let e=Dh(1,Jx(n.x/7.65,n.z/4.08));return n.x/=e,n.z/=e,n}function Zp(n,e,t){let i=Ln(n,e);if(i<.04)return;n.yaw=Math.atan2(e.x-n.x,e.z-n.z);let s=lT(1,t/i);n.x+=(e.x-n.x)*s,n.z+=(e.z-n.z)*s}var Kp=(n,e)=>({x:n,y:.16,z:e,lean:0,yaw:0,fly:0}),na=2.8,nr=1.35,ta=2.05;function $x(n=!1,e=!1){let t={phase:n?"hunt":"fish",t:0,clock:0,player:Kp(0,0),birds:[[-4,-1.2],[-2,1.4],[4,-1.2],[2,1.4],[-1.45,-.45]].map(i=>Kp(...i)),foe:Kp(6.9,-.8),food:[],fed:0,seq:0,due:0,cool:0,dash:0,vx:1,vz:0,aim:null,impact:null,life:3,notice:"",ttl:0,misses:0};return e?Px(t):t}function Ts(n,e){n.phase=e,n.clock=0,n.ttl=0}function Nh(n,e,t=1.7){n.notice=e,n.ttl=t}function Qx(n,e){n.phase==="fish"?(Ts(n,"rain"),Nh(n,"\u4E0B\u9B5A\u5C31\u53EF\u4EE5\u4E86\u5440\u3002")):n.phase==="big"&&(Ts(n,"hunt"),Nh(n,"\u80A5\u9B5A\u4F86\u6436\u98DF\u4E86\uFF01",2),n.firstCast=!0),e("ok")}function cT(n,e){let t=n.aim,i=n.player,s=n.foe;e("impact"),n.impact={...t,t:0},n.aim=null;for(let a of n.birds)Ln(a,t)<ta+.4&&(a.fly=.65);let r=Ln(s,t)<=ta;if(Ln(i,t)<ta&&n.dash<=0){let a=Ln(i,t)||1;if(i.fly=.7,i.dx=(i.x-t.x)/a||.65,i.dz=(i.z-t.z)/a||.6,--n.life<=0){Ts(n,"lost"),e("bad");return}Nh(n,r?"\u4E00\u8D77\u88AB\u7838\u4E86\uFF01\u9396\u5B9A\u5F8C\u518D\u9583":"\u88AB\u9707\u98DB\uFF01\u5F80\u5708\u5916\u9583\u907F",2)}else if(r){Ts(n,"won"),s.fly=1.15,e("win");return}else n.misses++,Nh(n,"\u7838\u7A7A\u4E86\uFF01\u7B49\u80A5\u9B5A\u9760\u8FD1\u518D\u9583",2);Ts(n,"recover"),n.ttl=2}function e_(n,e,t,i){n.t+=e,n.clock+=e,n.arriving>0&&(n.arriving=Math.max(0,n.arriving-e)),n.ttl-=e,n.cool=Dh(0,n.cool-e),n.dash=Dh(0,n.dash-e),n.impact&&(n.impact.t+=e)>1.18&&(n.impact=null);let s=n.player,r=n.foe;for(let o of[s,r,...n.birds])o.fly=Dh(0,o.fly-e);if(n.phase!=="rain")for(let o of n.food)o.t+=e;if(n.phase==="sink"){n.clock>=5.4&&(Ts(n,"swim"),Jo(t));return}if(!["lost","won"].includes(n.phase)){if(s.fly>0){cp(s,e,t),s.x+=s.dx*s.fly*e*11,s.z+=s.dz*s.fly*e*11,Yp(s);return}if(Nx(n,e,t,i),!["swim","fish","big"].includes(n.phase)){if(n.phase==="rain"){if((n.due-=e)<=0){let o=n.seq++,a=o*2.4,l=1+o%4*.45;n.food.push(Yp({x:s.x+oT(a)*l,z:s.z+aT(a)*l,t:0,j:o})),n.due=.325}for(let o of n.food)o.t+=e;n.birds.forEach((o,a)=>{let l=n.food.filter(c=>!c.eaten&&c.t>.27).sort((c,u)=>Ln(o,c)-Ln(o,u))[0];o.walk=!1,l&&(o.walk=!0,Zp(o,l,e*(3.05+a*.18)),l.t>=.94&&Ln(o,l)<.55&&(l.eaten=!0,n.fed++,o.fly=.34,i("eat")))}),n.food=n.food.filter(o=>!o.eaten&&o.t<6),n.fed>=6&&(n.food=[Yp({x:s.x+(s.x>0?-2.6:2.6),z:s.z-.7,t:0,j:0,prize:!0})],Ts(n,"big"),i("ok"))}else{if(n.birds.forEach((a,l)=>{let c={x:(l-2)*2.5,z:-3.95+Math.abs(l-2)*.53};a.walk=Ln(a,c)>.1,Zp(a,c,e*3.2),a.walk||(a.yaw=0)}),n.phase==="recover"){n.clock>=2.05&&Ts(n,"hunt");return}n.food=n.food.filter(a=>a.t<3.6&&Ln(r,a)>.95);let o=n.aim?.bait?n.aim:s;Ln(r,o)>1.48&&Zp(r,o,e*2.23),n.phase==="hunt"&&n.clock>=na?(n.firstCast=!1,Ts(n,"locked"),n.aim={x:s.x,z:s.z,bait:Ln(s,r)<3.85},i("lock")):n.phase==="locked"&&(n.clock>=nr-.53&&!n.aim.whistle&&(n.aim.whistle=!0,i("fall")),n.clock>=nr&&cT(n,i))}for(let o=0;o<n.birds.length;o++){let a=n.birds[o];for(let l of[s,...n.birds.slice(0,o)]){let c=Ln(l,a),u=l===s?1.15:.86;if(c<u){let h=(u-c)*(l===s?1:.5),f=(a.x-l.x)/(c||1),d=(a.z-l.z)/(c||1);a.x+=h*f,a.z+=h*d,l!==s&&(l.x-=h*f,l.z-=h*d)}}}}}}var{sin:tn,cos:jp,PI:ss,min:zl,max:Fh}=Math,Zr=(n=xt)=>{let e=new ft;return n.add(e),e},uT=new Qt(1,20,14);function em(n,e,t,i=0,s=0,r=0,o=!1){let a=new at(e,t.isMaterial?t:o?new It({color:t}):new _n({color:t,roughness:.58}));return n.add(a),a.position.set(i,s,r),a}function Dn(n,e,t,i,s,r,o,a,l=!1){let c=em(n,uT,e,t,i,s,l);return c.scale.set(r,o,a),c}function zh(n,e,t,i,s=.035){return em(n,new Cr(t-i,t,96).rotateX(-ss/2),e,0,s,0,!0)}xt.add(new Pr(13105407,7574205,1.33));var n_=new Zs(16772556,1.78);n_.position.set(-5,12,10);xt.add(n_);var i_=new Zs(8190719,1.78);i_.position.set(1,5,-12);xt.add(i_);var hT=xt.children.length,En=Ph(xt);En.p.scale.setScalar(1.15);var t_=zh(xt,16768116,.61,.056,.085),fT=Array.from({length:10},()=>Dn(xt,16768116,0,0,0,.029,.029,.029,!0)),Uh=En.o.children.find(n=>n.isMesh&&n.position.x===.319),s_=[null,14959154,null,14959154,16756001].map(n=>{let e=Lh(xt,0,0,n);return e.p.scale.setScalar(.69),e}),r_=s_[4],dT=r_.body.children.filter(n=>[.525,.565].includes(n.position.z)),Qp=Zr(r_.body);for(let n of[-.22,.22])for(let e of[-1,1])em(Qp,new Jt(.079,.322,.048),592918,n,1.392,.578,!0).rotation.z=e*ss/4;var sa=Zr(),kl=Zr(sa),o_,a_=Zx().then(n=>new Ch().parseAsync(n.buffer,"")).then(({scene:n})=>{kl.add(n),n.position.set(0,-.61,-.04),kl.scale.setScalar(2.26),o_=wh(sa,kl,n)});var Oh=Dn(xt,1062726,0,.04,0,1.04,.015,.67,!0);function pT(){let n=Zr();Dn(n,3571377,.09,0,0,1.37,.59,.5),Dn(n,15400950,.14,-.122,0,1.27,.52,.486),Dn(n,1590382,.06,.215,0,1.26,.415,.443);for(let e of[-1,1]){Dn(n,16759365,-1.32,.3*e,0,.56,.146,.11).rotation.z=-e*.89,Dn(n,2248054,.17,-.12,e*.48,.42,.12,.066).rotation.z=.42,Dn(n,16768888,.87,.035,e*.38,.155,.155,.057),Dn(n,923958,.89,.04,e*.423,.093,.103,.039);for(let t=0;t<4;t++)Dn(n,7987421,-.72+t*.26,.22,e*(.36+t*.025),.045,.15,.033).rotation.z=.23}return Dn(n,16758323,-.24,.62,0,.38,.12,.06).rotation.z=-.71,n}var ia=pT(),mT=Array.from({length:20},()=>{let n=ia.clone();return xt.add(n),n.scale.setScalar(.32),n}),Gl=Zr(),Bh=Zr(Gl);Dn(Bh,398898,.12,.054,0,1.62,.012,.76,!0);for(let n of[-1,1])Dn(Bh,398898,-1.46,.055,n*.4,.81,.009,.22,!0).rotation.y=-n*.85,Dn(Bh,398898,.2,.055,n*.8,.57,.009,.21,!0).rotation.y=-n*.92;var gT=zh(Gl,16764507,ta,.083,.07),xT=zh(Gl,16774348,ta,.039,.077),Vl=Zr(),_T=zh(Vl,10485742,1,.067,.095),l_=[];for(let n=0;n<44;n++)l_.push(Dn(Vl,n%3?8846317:16774849,0,0,0,.07,.12,.07,!0));var Jp=document.getElementById("foe");function $p(n,e){return Fh(0,tn(ss*zl(n/e,1)))}function tm(n){let{player:e,foe:t,t:i,phase:s}=n,r=Th(n),o=s==="sink",{h:a,rise:l}=Vx(n,n.impact?.23*Fh(0,1-n.impact.t*2.6):0);Qp.visible=o&&i<3.84,dT.forEach(_=>_.visible=!Qp.visible);let c=e.z>11.68&&e.z<16.32&&e.y>=1.56?1.4:oi(e.z),u=tn(i*2.3)*.064;if(En.p.position.set(e.x,e.y+u,e.z),En.p.rotation.y=o?l*ss:e.yaw,En.o.position.y=$p(e.fly,.7)*1.8+(n.dash?.21:0),En.o.rotation.x=o?(l-1)*1.35:e.fly?-1.1:zl(1.44,e.lean),En.o.position.z=-.9*tn(En.o.rotation.x),En.o.position.y+=.9*(1-jp(En.o.rotation.x)),En.o.rotation.z=e.fly?2*ss*e.fly/.7:.056*tn(i*4),En.legs.forEach((_,x)=>_.rotation.x=(e.walk?.77:.21)*tn(i*(e.walk?13:3)+ss*x)),En.hand.rotation.z=(e.walk?-1.05:-.38)+.45*tn(i*(e.walk?9:3)),En.hand.rotation.x=.68*tn(i*(e.walk?9:3)),Uh&&(Uh.rotation.z=e.walk?1.03+.47*tn(i*9):.23,Uh.position.x=e.walk?.438:.319,Uh.position.z=e.walk?.12*jp(i*9):.057),En.cape.rotation.x=.36+.22*tn(i*5),En.s.visible=!1,t_.visible=!o,t_.position.set(e.x,c+.09,e.z),fT.forEach((_,x)=>{_.visible=!o&&e.y-c>.56,_.position.set(e.x,c+.15+x*(e.y-c)/10,e.z)}),s_.forEach(({p:_,body:x,wings:p},v)=>{let M=n.birds[v],y=v===4;if(_.children[1].visible=!r,_.visible=!o||y||l>.4,_.position.set(M.x,0,M.z),_.rotation.y=M.yaw,r){let T=y?Fh(.3,e.z-1.52-ns((i-5.4)/2)*1.34):M.z;if(y){let C=o?l:1;_.position.set(-1.25+C*.21*tn(i),o?a*(1-C)+(oi(T)+.55)*C:oi(T)+.53+.11*tn(i*3),o?23.9-1.42*C:T),_.rotation.y=e.z>6?0:ss*.16,x.rotation.x=o?(1-l)*.34:0}else _.position.set(M.x,.13+.12*tn(i+v),M.z)}else if(x.rotation.x=0,y&&n.arriving){let T=ns(n.arriving/1.2);_.position.lerp(new F(-1.25,.53,n.gatherZ),T)}x.position.y=.05*Math.abs(tn(i*6+v))+$p(M.fly,.34)*.47,x.rotation.z=o&&y?(1-l)*1.37:tn(i*(M.walk?14:3)+v)*(M.walk?.18:.06),p.forEach((T,C)=>T.rotation.z=(C?-1:1)*(.4+tn(i*8+v)*.26))}),mT.forEach((_,x)=>{let p=n.food[x];_.visible=!!p,p&&(_.scale.setScalar(p.prize?.72:.32),_.position.set(p.x,(p.prize?.48:.21)+7*(1-zl(p.t/.94,1)**2),p.z),_.rotation.set(.21,p.j%2?ss:0,p.t<.94?-.75:.26*tn(p.t*15)))}),Jp.hidden=!(sa.visible=Oh.visible=!r&&!["rain","fish","big"].includes(s))||s==="won",sa.visible){let _=o_(n);sa.position.set(_.x,_.y+$p(t.fly,1.15)*2.6,_.z),Oh.position.set(_.x,.048,_.z),Oh.rotation.y=sa.rotation.y;let x=tn(kl.rotation.x);Oh.scale.set(.89-.25*x,.015,.65+.51*x);let p=Ex(_.x,3.42,_.z);Jp.style.left=50*(1+p.x)+"%",Jp.style.top=50*(1-p.y)+"%"}Gl.visible=["hunt","locked"].includes(s);let h=s==="locked",f=n.aim||e;Gl.position.set(f.x,0,f.z),Bh.scale.setScalar(h?1:.67+.29*n.clock/na),gT.material.color.set(h?16730429:16767600),xT.scale.setScalar(h?Fh(.05,1-n.clock/nr):.68+.3*n.clock/na);let d=n.impact,g=d?.t||0;if(ia.visible=h&&n.clock>nr-.53||!!d&&g<.76,ia.visible){let _=d||f,x=zl(1,(nr-n.clock)/.53);ia.position.set(_.x,.87+(d?tn(ss*g/.76)*1.2:8*x*(2-x)),_.z),ia.rotation.z=d?-g*2:-.41,ia.scale.setScalar(1.58*(d?zl(1,(.76-g)*4):1))}Vl.visible=!!d&&g<.81,Vl.visible&&(Vl.position.set(d.x,0,d.z),_T.scale.setScalar(.4+g*4.2),l_.forEach((_,x)=>{let p=x*2.4,v=(1+x%6*.57)*g;_.position.set(jp(p)*v,.15+tn(g*ss/.81)*(1+x%5*.49),tn(p)*v),_.scale.setScalar(.13*(1-g/.81))})),Mh(i)}var vT=xt.children.slice(hT);function nm(n){for(let e of vT)n?e.visible=e.userData.wasVisible:(e.userData.wasVisible=e.visible,e.visible=!1)}function c_(){return kl.children[0]}var yT=.5/Math.tan(51*Math.PI/360);function u_(n,e){let t=n.map(rc),i=n.map(oc),s=(Math.min(...t)+Math.max(...t))/2,r=(Math.min(...i)+Math.max(...i))/2,o=Math.max(...i)-Math.min(...i)>5&&Math.max(...t)-Math.min(...t)<4,a=o?43*Math.PI/180:Math.atan2(12.2,7.5),l=Math.sin(a),c=Math.cos(a),u=o?.409:.45,h=8.15;for(let f=0;f<n.length;f++)for(let d of[-.94,.94])for(let g of[-.94,.94])for(let _ of[-.9,1.35]){let x=t[f]+d-s,p=i[f]+g-r,v=l*p-c*_;h=Math.max(h,l*_+c*p+yT*Math.max(Math.abs(x)/(.27*e),Math.abs(v)/(v<0?u-.138:.756-u)))}return{x:s,z:r,distance:h,cy:l,cz:c,center:u}}var MT=.78,{PI:Es,sin:Xn,cos:bT,max:Gh,min:m_,atan2:g_}=Math,ir=n=>{let e=new ft;return n.add(e),e},x_=n=>m_(1,Gh(0,n)),vi=n=>(n=x_(n),n*n*(3-2*n)),Hh=5/7,Ni=n=>new F(rc(n),0,oc(n)),kh=new ni(1,1).rotateX(-Es/2),ST=new Qt(1,18,12),h_=new Jt;function sr(n,e,t,i,s,r,o,a,l,c=!1){let u=c?new _n({color:t,roughness:.64}):new It({color:t}),h=new at(e,u);return h.position.set(i,s,r),h.scale.set(o,a,l),n.add(h),h}var As=(n,e,...t)=>sr(n,ST,e,...t);function Vh(n,e,t,i,s){return sr(n,new Cr(e-t,e,60).rotateX(-Es/2),s,0,i,0,1,1,1)}var gn,__,Di,ql,v_,Nt,rr,or,Wl,Li,oa,rs,rm,ra,om,Xl,im=new ml,f_=new fi,Hl=new F,wT=new F(0,1,0),TT=[6946783,16767859,16745326,15202047,8242687];function d_(n,e){let t=ir(n);As(t,e,0,0,0,.26,.28,.58,!0),As(t,16773062,0,-.12,.02,.236,.17,.46,!0);for(let i of[-1,1])As(t,16777215,i*.196,.072,.26,.071,.085,.083),As(t,466495,i*.244,.074,.28,.043,.055,.046),As(t,16758617,0,i*.112,-.59,.066,.13,.24,!0).rotation.x=i*.59,As(t,e,i*.26,-.01,-.08,.18,.045,.105,!0).rotation.y=i*.55;return As(t,5249843,0,-.015,.534,.126,.07,.06),t}function AT(){gn=ir(xt),gn.scale.setScalar(Hh),gn.position.z=-.24*(1-Hh),gn.add(new Pr(16774364,11859711,1.5)),__=pa.map(n=>{let e=ir(gn);e.position.copy(Ni(n));let t=sr(e,kh,6200222,0,.03,0,1.855,1,1.855),i=sr(e,kh,602948,0,.04,0,1.793,1,1.793);t.material.transparent=i.material.transparent=!0,t.material.depthWrite=i.material.depthWrite=!1,t.material.opacity=.4,i.material.opacity=.83,t.renderOrder=1,i.renderOrder=2;let s=Vh(e,.82,.048,.08,16768646),r=As(e,6619072,.58,.095,.62,.131,.027,.131),o=Vh(e,.69,.039,.088,10938367),a=sr(e,kh,7388927,0,.063,-.76,1.43,1,.045),l=sr(e,kh,7388927,-.76,.063,0,.045,1,1.43);return{face:i,edge:t,halo:s,dot:r,outline:o,rail:a,bar:l}}),Di=Array.from({length:5},()=>ir(gn)),rr=Ph(Di[0]),rr.p.scale.setScalar(.86),rr.s.visible=!1,or=Lh(Di[1],0,0,16756001),or.p.scale.setScalar(.63),or.p.children[1].visible=!1,Li=ir(Di[2]),oa=ir(Li),oa.scale.setScalar(1.52),Wl=sx(c_()),oa.add(Wl),Wl.position.set(0,-.61,-.04),rs={},Wl.traverse(n=>{n.isBone&&(rs[n.name]=[n,n.quaternion.clone()])}),v_=[rr.p,or.p,Li,d_(Di[3],12777720),d_(Di[4],5745402)],ql=TT.map(n=>{let e=ir(gn);return As(e,533812,0,.07,0,.56,.014,.56),Vh(e,.57,.055,.086,n),e}),Nt=IT()}function p_(){for(let[n,e]of Object.values(rs))n.quaternion.copy(e);rm=wh(Li,oa,Wl)}function y_(){nm(!1),gn||AT(),gn.visible=!0,om=null,Nt.clock={},Nt.art.clear(),Xl=Wn.position.clone().sub(xt.position).divideScalar(xt.scale.x),(Xl.y<2||Xl.z>17)&&Xl.set(0,10.7,13.4)}function M_(){Nt.art.clear(),gn.visible=!1,nm(!0),Wn.updateProjectionMatrix()}function am(n,e){if(!gn?.visible)return-1;let t=document.querySelector("canvas").getBoundingClientRect();if(im.setFromCamera({x:2*(n.clientX-t.left)/t.width-1,y:1-2*(n.clientY-t.top)/t.height},Wn),e){let i=im.intersectObjects(Di.filter((s,r)=>s.visible&&e.u[r].hp),!0);for(let s of i){let r=s.object;for(;r&&r.visible&&r.parent!==gn;)r=r.parent;let o=Di.indexOf(r);if(o>=0&&r.visible)return e.u[o].pos}}return f_.setFromNormalAndCoplanarPoint(wT,gn.localToWorld(Hl.set(0,.04,0))),im.ray.intersectPlane(f_,Hl)?(gn.worldToLocal(Hl),Pm(Hl.x,Hl.z)):-1}function ET(n,e){Ox(n);let t=vi(n/.62),i=Gh(1.055,1.46/Wn.aspect),s=new F(0,12.2*i,7.5*i+-.24),{job:r,m:o,choice:a,g:l}=e,c=Xl.clone().lerp(s,t),u=new F(0,0,-.24),h=0,f=.41;if(r&&a&&r.t>r.travel){h=vi((r.t-r.travel)/.52)*vi((r.end-r.t)/.6);let g=[o.to,a.landing,...a.zone,...a.hits.flatMap(p=>[p.start,p.move])];a.eater>=0&&g.push(ui(l,o,a.eater));let _=u_(g,Wn.aspect);f=_.center;let x=new F(_.x,.9,_.z).multiplyScalar(Hh).add(gn.position);u.lerp(x,h),c.lerp(x.clone().add(new F(0,_.cy*_.distance,_.cz*_.distance).multiplyScalar(Hh)),h)}Ll(c.toArray(),u.toArray()),Wn.updateProjectionMatrix();let d=1-.16*t;Wn.projectionMatrix.elements[0]*=d,Wn.projectionMatrix.elements[5]*=d,Wn.projectionMatrix.elements[9]=-.262*t+2*(f-.41)*h*d,Wn.projectionMatrixInverse.copy(Wn.projectionMatrix).invert()}function CT(n,e){let t=Ni(n.from),i=Ni(n.to);if(n.path.length===3&&n.mode==="\u8D70"){let s=Ni(n.path[1]);return e<.5?t.lerp(s,vi(2*e)):s.lerp(i,vi(2*e-1))}return t.lerp(i,vi(e))}function b_(n,e){return g_(e.x-n.x,e.z-n.z)}function RT(n,e,t){let{g:i,m:s,job:r,choice:o}=n;om!==i&&(om=i,p_(),ra={x:0,z:0},Nt.yaw=null,Nt.last=e);let a=r&&s.mode==="\u6E38",l=r&&!r.placed&&s.mode==="\u8D70",c=Km(r,a),u=s&&Ni(s.from),h=s&&Ni(s.to),f=i.u.map((_,x)=>r&&!r.placed&&s.id===x?CT(s,c):Ni(_.pos)),d=o?.hits.length?f[o.hits[0].i]:null,g=r&&o?Xn(Es*vi((t-.06)/.94)):0;for(let _=0;_<5;_++){let x=i.u[_],p=f[_],v=Di[_],M=v_[_],y=r&&s.id===_;v.visible=ql[_].visible=!!x.hp,v.position.copy(p),v.position.y=.095,ql[_].position.copy(p),v.scale.setScalar(MT),M.position.y=_>=3?.47+.06*Xn(e*3+_):0;let T=y&&c<1?h:y&&d?d:_===2?f[i.u[0].hp?0:1]:f[2],C=b_(p,T);_>2&&(C=_===3?-1:1),_!==2&&(M.rotation.y=C);let P=y&&l?Xn(c*Es*(s.path.length===3?6:4)):0;if(_===0&&(rr.legs.forEach((O,b)=>O.rotation.x=(b?1:-1)*P*.69),rr.hand.rotation.x=-P*.42-(y?g*(o?.guard?1.3:1.88):0),rr.o.rotation.x=y?g*(o?.guard?-.11:.23):0,rr.o.position.y=Math.abs(P)*.095),_===1){let O=y&&o&&t>0?Xn(Es*vi((t-.15)/.67)):0;O&&(v.position.lerp(d,.54*O),v.position.y=.095+.38*O),or.body.rotation.x=O*.66,or.body.rotation.z=P*.18,or.body.position.y=.13*Math.abs(P),or.wings.forEach((b,S)=>b.rotation.z=(S?-1:1)*(.27+.18*Xn(e*3)))}if(_===2){if(y&&a&&r.t>=0){r!==Nt.swimming&&(Nt.swimming=r,p_(),ra={x:u.x,z:u.z},rm({foe:ra,player:u.clone().lerp(h,.1),phase:"hunt",t:e-r.t})),ra.x=p.x,ra.z=p.z;let k=rm({foe:ra,player:h,phase:"hunt",t:e});Li.position.y=k.y*.63+1.15*Xn(Es*vi(c)),c>=1&&d&&(Li.rotation.y=C)}else{let k=y&&l;for(let[G,j]of Object.values(rs))G.quaternion.copy(j);oa.rotation.set(.05,0,0),Li.rotation.y=C,Li.position.y=1.12+.018*Xn(e*2.3)+(k?-.16*Xn(Es*c)+.07*Math.abs(P):0);for(let[G,j]of[["L",1],["R",-1]])rs["Thigh"+G][0].rotateX(.54*P*j),rs["Knee"+G][0].rotateX(Gh(0,-P*j)*.48),rs["Foot"+G][0].rotateX(-.27*P*j),rs["Arm"+G][0].rotateX(-.29*P*j);for(let G=0;G<7;G++)rs["Tail"+G][0].rotateY(.036*Xn(4*e-.4*G))}if(y&&g){oa.rotateX(g*(o.guard?-.1:.25));for(let k of["ArmL","ArmR"])rs[k][0].rotateX(-g*(o.guard?.91:.62))}let O=Nt.yaw??Li.rotation.y,b=Li.rotation.y-O,S=Math.max(0,e-Nt.last),L=g_(Xn(b),bT(b))*(1-Math.exp(-12*S));Nt.yaw=Li.rotation.y=O+Gh(-7*S,m_(7*S,L)),Nt.last=e}}return f}function S_(n,e,t){let{g:i,m:s,map:r,job:o,choice:a,eater:l,zone:c,reach:u,paths:h}=n;ET(t,n);let f=o?(o.t-o.travel-.52)/o.fx:-1,d=!!o&&o.t>=o.travel;for(let _ of pa){let{edge:x,face:p,halo:v,dot:M,outline:y,rail:T,bar:C}=__[_],P=h.some(G=>G.to===_),O=u.includes(_),b=c.includes(_),S=a?.hits.some(G=>G.start===_),L=s?.to===_,k=_%2?1131864:800073;O&&(k=_%2?1460579:1064794),P&&(k=623708),b&&(k=9982500),S&&(k=12664114),e===_&&P&&!S&&!b&&(k=1682550),n.planning&&L&&(k=9265703),p.material.color.set(k),x.material.color.set(n.planning&&L?16766837:S?16745331:b?16758609:P?6879170:O?7847418:6866891),x.material.opacity=P||L||b||O?.92:.43,T.visible=C.visible=O,M.visible=P,y.visible=r.has(_),y.material.color.set(e===_?16777215:11266815),v.visible=!!(L||S||l>=0&&s&&ui(i,s,l)===_),v.material.color.set(S?16745059:16770457),v.scale.setScalar(.96+.045*Xn(5*t))}let g=RT(n,t,f);PT(n,g,f,t),o&&s.mode==="\u6E38"&&!d&&(Nt.ripple.visible=!0,Nt.ripple.position.copy(g[2]),Nt.ripple.position.y=.13,Nt.ripple.scale.setScalar(.8+.2*Xn(o.t*9))),Mh(t)}function IT(){let n=Array.from({length:4},()=>{let t=ir(gn),i=sr(t,h_,16707235,0,0,0,.045,.035,1);for(let s of[-1,1])sr(t,h_,16707235,s*.12,0,-.11,.035,.035,.36).rotation.y=-s*.75;return{g:t,shaft:i}}),e=new Map;return{clock:{},follow:e,art:ix(gn,t=>e.get(t)||Ni(t)),arrows:n,ripple:Vh(gn,.86,.07,.14,9699327)}}function PT(n,e,t,i){let{g:s,m:r,job:o,choice:a}=n;Nt.ripple.visible=!1;let l=0,c=!!o&&!!a&&t>=0,u=c?x_(t):-1,h=vi((u-.59)/.32);function f(g,_,x,p){let v=Di[g],M=ql[g];if(!o){if(_===x)return;let{g:C,shaft:P}=Nt.arrows[l++],O=Ni(_),b=Ni(x);C.visible=!0,C.position.copy(b),C.position.y=.18,C.rotation.y=b_(O,b),C.translateZ(-.42),P.scale.z=O.distanceTo(b)-.84,P.position.z=-P.scale.z/2;return}if(c&&a.eater>=0&&p&&!p.blocked){let C=Xn(Es*vi((u-.31)/.56));v.scale.multiplyScalar(1-.88*C),u<.59&&v.position.lerp(e[a.eater],.41*C)}if(!c||u<.59)return;let y=Xn(Es*h),T=_===x?.105:a.swap&&g===a.swap.i?.88:.35;M.position.lerp(Ni(x),h),v.position.copy(M.position),v.position.y=.095+T*y,a.eater>=0&&p&&!p.blocked&&v.position.lerp(e[a.eater],.41*(1-h)),v.rotation.x=p?.blocked?0:-.16*y,p&&s.u[g].hp<=p.dmg&&v.scale.multiplyScalar(1-vi((u-.68)/.28))}for(let g of Di)g.rotation.x=0;if(a&&r.id!==1){a.landing!==r.to&&f(r.id,r.to,a.landing),a.swap&&f(a.swap.i,a.swap.start,a.swap.move);for(let g of a.hits)f(g.i,g.start,g.move,g)}for(let g=l;g<Nt.arrows.length;g++)Nt.arrows[g].g.visible=!1;let d=jm(n,t,i,Nt.clock);Nt.follow.clear(),o&&o.t<o.travel&&s.u[r.id].guard&&Nt.follow.set(r.from,e[r.id]),c&&a.landing!==r.to&&s.u[r.id].guard&&Nt.follow.set(r.to,ql[r.id].position),Nt.art.frame(d)}var cn,lm=0,w_=0,ar={music:!0,fx:!0},Cs={};function ai(n,e,t,i=n,s="sine",r="fx",o=0){if(!cn||!ar[r]||cn.state!=="running")return;let a=cn.createOscillator(),l=cn.createGain(),c=cn.currentTime+o;a.type=s,a.frequency.setValueAtTime(n,c),a.frequency.exponentialRampToValueAtTime(i,c+e),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(t,c+.016),l.gain.exponentialRampToValueAtTime(1e-4,c+e),a.connect(l).connect(Cs[r]),a.start(c),a.stop(c+e+.02)}function Ui(n){if(n==="lock"&&(ai(540,.26,.1,490),ai(680,.24,.09,530,"sine","fx",.19)),n==="fall"&&ai(830,.5,.08,56,"triangle"),n==="impact"){ai(185,.85,.44,26,"triangle"),ai(74,.65,.26,36);for(let e=0;e<9;e++)ai(260+54*e,.35,.04,900+60*e,"sine","fx",e*.029)}n==="dash"&&ai(88,.24,.14,610,"triangle"),n==="eat"&&ai(530,.19,.075,1090),n==="bad"&&ai(198,.39,.15,74,"triangle"),(n==="ok"||n==="win")&&[392,494,587,784].forEach((e,t)=>ai(e,n==="win"?1.1:.42,.105,e,"sine","fx",t*(n==="win"?.18:.084)))}function cm(){if(!cn||cn.state!=="running"||cn.currentTime<w_)return;let e=146.83*2**([0,7,14,19,23,19,14,7,-3,4,12,16,21,16,12,4,-5,2,9,14,19,14,9,2,-8,-1,7,11,16,11,7,-1][lm++%32]/12);ai(e,2.4,.043,e*.997,"sine","music"),lm%8===1&&ai(e/2,4,.084,e/2,"triangle","music"),lm%3===1&&ai(e*2,1.9,.016,e*2,"sine","music"),w_=cn.currentTime+.39}function T_(){try{if(!cn){cn=new AudioContext;for(let n in ar)Cs[n]=cn.createGain(),Cs[n].connect(cn.destination),Cs[n].gain.value=OD.levels()[n==="music"?0:1]}cn.state==="suspended"&&cn.resume().catch(()=>{})}catch{}}for(let n of["keydown","pointerdown"])addEventListener(n,T_,!0);for(let n in ar){let e=document.getElementById(n);e.setAttribute("aria-pressed","true"),e.onclick=()=>{ar[n]=!ar[n],e.blur(),e.setAttribute("aria-pressed",ar[n]),e.textContent=(n==="fx"?"\u97F3\u6548":"\u97F3\u6A02")+"\u3000"+(ar[n]?"\u958B":"\u95DC"),Cs[n]&&Cs[n].gain.setTargetAtTime(+ar[n],cn.currentTime,.01),n==="fx"&&Ui("eat")}}OD.ports.audio=(n,e)=>{cn&&(Cs.music.gain.setTargetAtTime(n,cn.currentTime,.01),Cs.fx.gain.setTargetAtTime(e,cn.currentTime,.01))};OD.ports.stopBoardAudio=()=>{for(let n of["keydown","pointerdown"])removeEventListener(n,T_,!0);for(let n of Object.values(Cs))n.disconnect()};var ut=n=>document.getElementById(n),Cn=(n,e,t="",i=!1)=>'<button type="button" id="'+n+'" class="'+t+'" '+(i?"disabled":"")+">"+e+"</button>",LT={\u9B5A:"fishCard",\u706B:"fireCard",\u6C34:"waterCard"},nn=(n,e)=>{let t=ut(n);t&&(t.onclick=e)},Pe,un,bt,hn,yi,je,hm,lr,cr,Wh,Yh,Zh,Fi,ct,dt,Mn,Ot,Ht,ur,Zl,Wt,Oi=()=>Pe.winner===null,qn=()=>Oi()&&!je&&!Pe.side&&!Ot,DT=n=>n?.kind==="area",NT=n=>n?.n!=null?ic(n):n?.label||"",li,A_,Xh,qh;function UT(){un=null,bt=-1,hn=-1,yi=null,lr=-1,cr=-1,Mn=-1}function Yl(n,e){Pe||(y_(),Yh=0),Zh=e||Zh,ut("board").replaceChildren(),qh=null,Xh=null,Pe=Fm(n),je=Ot=null,hm=0,document.body.className="duel",ut("board").hidden=!1,Kl()}function Kl(){if(UT(),ct=null,dt=[],Fi=Oi()?Gi(Pe):[],!Oi()){Jr(),Ui(Pe.winner?"bad":"win");return}if(!Pe.side){Bi();return}Wh=lf(Pe),hm=Pe.combo.length?.65:Pe.echo!==null?1.72:1.05,Jr()}function OT(){let n=Zh;$r(),M_(),Pe=je=Ot=ct=Zh=null,ut("board").hidden=!0,ut("board").replaceChildren(),n()}function Kr(){bt=hn=Mn=-1,yi=null}function Bi(){ct=hf(Pe,dt),Ht=Mn>=0?ct.rows[Mn].before:ct.s,li=dt.findIndex(n=>n.step),A_=li<0?Ht:ct.rows[li].before,Fi=Gi(A_),un=Ds(Ht),Wt=bt>=0?ff(Ht,bt,hn):null,ur=Wt?.legal||[],Zl=Wt?.map||new Map,Jr()}function la(n){if(!(!qn()||!n)){if(n.mode==="\u7559")li>=0&&(dt.splice(li,1),Mn>li&&Mn--);else{let e=Gm(Ls.findIndex(t=>Ps(n.from,t)===n.to));li>=0?dt[li]=e:Mn>=0?(dt.splice(Mn,0,e),Mn++):dt.push(e)}Bi()}}function E_(n,e){!qn()||e<0||e>=dt.length||(Kr(),dt.splice(e,0,dt.splice(n,1)[0]),Bi(),uc(e))}function FT(n){if(!qn())return;let e=dt.findIndex(t=>t.k===n);if(e>=0){C_(e);return}!Mi(Ht,n)||Ht.winner!==null||(bt=n,hn=-1,Bi())}function C_(n){if(!(!qn()||ct.rows[n].wait||ct.rows[n].skip)){if(dt[n].step){la(Fi[(Fi.findIndex(e=>e.to===ct.rows[n].a?.to)+1)%Fi.length]);return}Mn=n,bt=dt[n].k,hn=-1,Bi()}}function BT(n){Kr(),dt.splice(n,1),Bi()}function Kh(n){!qn()||!ur.includes(n)||(Mn<0?dt.push(cf(n)):dt[Mn]=cf(n),Kr(),Bi())}function R_(n){let e=hc(Wt,n);typeof e=="number"?(hn=e,Bi()):e&&Kh(e)}var os=null;function jr(){os&&(os.remove(),os=null,lr=-1)}function zT(n){Rs();let e=os=document.createElement("aside");e.id="aimFork",e.setAttribute("aria-label","\u9078\u64C7\u65BD\u653E\u65B9\u5411"),e.innerHTML="<b>\u65B9\u5411\u8207\u7D50\u679C</b><small></small>"+n.map(i=>Cn("fork"+i.dir,"<strong>"+jn[i.dir]+"</strong>"+no(Ht,i).slice(jn[i.dir].length))).join("")+Cn("forkCancel","\u53D6\u6D88"),ut("board").append(e);function t(i){if(os===e){lr=-10-i.dir;for(let s of e.querySelectorAll("button"))s.classList.toggle("marked",s.id==="fork"+i.dir)}}for(let i of n){let s=ut("fork"+i.dir);s.onpointerenter=s.onfocus=()=>t(i),s.onclick=()=>{os===e&&Kh(i)}}nn("forkCancel",jr),t(n[0])}function kT(n){if(!qn())return;let e=Fi.find(t=>t.to===n);if(Wt){let t=Wt.areas.get(n);if(t&&!t.direct){zT(t.list);return}if(hc(Wt,n)!==void 0){R_(n);return}if(!ur.length){e&&e.mode!=="\u7559"?la(e):ut("note").textContent=Wt.reason+"\u3002";return}if(Wt.choose&&!e){ut("note").textContent="\u8AB0\u541E\uFF1F";return}}if(e){la(e);return}ut("note").textContent=bt<0?"\u6B64\u8655\u7121\u6CD5\u843D\u8173":"\u6B64\u8655\u7121\u6CD5\u547D\u4E2D"}function um(){if(qn()){if(hn>=0)hn=-1;else if(bt>=0)Kr();else if(dt.length)dt.pop();else{la(Fi[0]);return}Bi()}}function VT(){!qn()||bt>=0||ct.error||(Ot=Wm(Pe,dt),Ot&&(ct=null,Kr(),I_()))}function I_(){if(!Oi()){Ot=null,Kl();return}if(Ot.index<Ot.active){let n=Ot.rows[Ot.index].q,e=uf(Pe,n);if(!e)throw Error("\u9810\u6F14\u8207\u57F7\u884C\u4E0D\u7B26");n.step?(un=e,je={stepping:!0,t:-.33,travel:.65,fx:1},yi=null,bt=hn=-1,Jr()):P_(e.m,e);return}if(!io(Pe))throw Error("turn did not close");Ot=null,Kl()}function GT(){let n=Yt[bt],e=dt.length,t=ct.error?"\u5148\u4FEE\u6B63\u7B2C "+(ct.active+1)+" \u6B65":ct.s.winner!==null?"\u64CA\u5012\u5373\u52DD \xB7 \u4E0D\u518D\u62BD\u724C":ct.risk!==null?"\u80A5\u9B5A\u5C07\u5B78\u300C"+Zt(ct.risk).word+"\u300D":"\u4E0D\u89F8\u767C\u84B8\u993E",i=n?(Mn<0?"\u6392\u5165":"\u4FEE\u6539\u7B2C "+(Mn+1)+" \u6B65")+" \xB7 "+n.word:"\u81EA\u7531\u898F\u5283",s=n?hn>=0?dn[hn]+" \u8981\u541E\u8AB0\uFF1F":n.kind==="guard"?Ht.u[0].guard?"\u5DF2\u6709\u76FE\uFF0C\u53EA\u63A5\u5B57\u4E0D\u5EF6\u9577\u3002":"\u81EA\u8EAB\u76FE 2\uFF0C\u53EF\u7E7C\u7E8C\u63A5\u3002":n.kind==="eat"?Wt.choose?"\u8AB0\u541E\uFF1F":Wt.reason:DT(n)?"\u65BD\u653E\u65B9\u5411":"\u5C0D\u8C61":ct.error?"\u9806\u5E8F\u4E0D\u6210\u7ACB":ct.s.winner!==null?"\u9810\u8A08\u64CA\u5012\u80A5\u9B5A\u3002\u53EF\u6539\u6392\u3002":e?"\u56DE\u5408\u9810\u6F14":"\u539F\u5730 \xB7 0 \u5F35";n&&!ur.length&&(s=Mi(Ht,bt)?Wt.reason+"\u3002":"\u9700\u63A5\u300C"+Ht.tail+"\u300D\u958B\u982D\u7684\u724C\u3002"),hn>=0&&ur.length&&!Zl.size&&(s=dn[hn]+" \u6C92\u6709\u9130\u8FD1\u7375\u7269\u3002");let r="";if(Wt?.choose)for(let[a,l]of Zl)r+=Cn("target"+a,dn[l]);let o=ct.end.hands[0].length;return'<div id="planner"><div id="origin">\u25CE \u9810\u5B9A \xB7 '+(li<0?"\u672A\u6392\u79FB\u52D5":"\u7B2C "+(li+1)+" \u6B65 "+jn[dt[li].dir])+(Pe.u[0].root?"\uFF08\u5B9A\u8EAB\uFF09":"")+'</div><div id="destinations">'+Fi.map(a=>Cn(a.mode==="\u7559"?"stay":"pos"+a.to,a.mode==="\u7559"?"\u4E0D\u79FB\u52D5":xa(a),(li<0?a.mode==="\u7559":ct.rows[li].a?.to===a.to)?"marked":"")).join("")+'</div><div id="editBox"><b>'+i+'</b><div id="note">'+s+'</div><div class="choices">'+r+'</div></div><div id="qtools">'+Cn("undo",hn>=0?"\u63DB\u5403\u8005":n?"\u53D6\u6D88\u9078\u724C":"\u64A4\u92B7","",!n&&!e&&un.mode==="\u7559")+Cn("clear","\u6E05\u7A7A")+'</div><div id="qhead">\u9023\u62DB\u5361\u69FD \xB7 '+e+' \u6B65</div><div id="dockTip">'+(ct.error?"\u7B2C "+(ct.active+1)+" \u6B65\uFF1A"+ct.error:e?"\u79FB\u52D5\u4E0D\u8A08\u5F35\u6578":"\u5C1A\u672A\u6392\u6B65")+'</div><div id="omen" class="'+(ct.error?"invalid":"")+'">'+t+'</div><div id="summary">'+(ct.error?"\u5F8C\u62DB\u66AB\u505C\u9810\u6F14":n?"\u5C1A\u672A\u5165\u69FD":ct.s.winner!==null?"\u9810\u8A08\u52DD\u5229":"\u62BD 1 \u5F35\u5F8C \xB7 \u624B\u724C "+o+" \u5F35")+"</div>"+Cn("go","\u57F7\u884C\u56DE\u5408","primary",!!ct.error||bt>=0)+"</div>"}function HT(){nn("go",VT),nn("undo",()=>{if(hn>=0){um();return}bt>=0?(Kr(),Bi()):um()}),nn("clear",()=>{dt=[],Kr(),Bi()});for(let n of Fi)nn(n.mode==="\u7559"?"stay":"pos"+n.to,()=>la(n));for(let n of Pe.hands[0])nn("card"+n,()=>FT(n));dt.forEach((n,e)=>{nn("edit"+e,()=>C_(e)),nn("remove"+e,()=>BT(e)),nn("left"+e,()=>E_(e,e-1)),nn("right"+e,()=>E_(e,e+1))});for(let n of Zl.keys())nn("target"+n,()=>R_(n));jn.forEach((n,e)=>nn("dir"+e,()=>Kh(ur.find(t=>t.dir===e)))),nn("shield",()=>Kh(ur[0])),uc(Mn)}function P_(n,e){if(je||!Oi()||!n)return;un=n,yi=e,bt=e?e.k:-1,hn=e?.eater??-1;let t=un.mode==="\u6E38";je={placed:Pe.side===0,t:Pe.side?-.78:-.46,travel:Pe.side?un.mode==="\u7559"?.24:t?2.29:un.path.length===3?1.04:.78:0,fx:e?Pe.side===2?1.12:1.65:.28},je.impact=je.travel+.52+je.fx*.59,je.end=je.travel+.52+je.fx+.6,Ui(t?"dash":"lock"),Jr()}function Jr(){jr();let n=Rm();Ot&&n.has("learn")&&(qh=n.get("learn")),qh&&Pe.echo!==null&&!n.has("learn")&&n.set("learn",qh),Rs();let e=!qn(),t=Zt(bt),i=ls[Pe.side],s=Pe.log[0]||"",r=Pe.combo.length,o=dn[i],a=Pe.echo,l=cs(bt),c=Pe.combo.find(cs),u="";if(Oi()&&Pe.side===1&&(a!==null||c!==void 0)){let S=Zt(a??c).word,L=c!==void 0?"\u5DF2\u7528\u5B8C":l?"\u84B8\u993E\u65BD\u653E\u4E2D":Mi(Pe,a)?Wh.some(k=>k.k===a)?"\u672C\u56DE\u5408\u53EF\u7528 1 \u6B21":"\u76EE\u524D\u6253\u4E0D\u5230":"\u8981\u63A5\u300C"+Zt(a).head+"\u300D\u624D\u53EF\u7528";u='<div id="borrow" class="'+(l?"lit":"")+'">\u5B78\u6703\u4E86\u300C'+S+"\u300D<b>"+L+"</b></div>"}let h=ut("hand")?.scrollLeft||0,f="",d="";je?.collect?(f="\u7B2C "+(Ot.index+1)+" \u6B65\u5DF2\u7D50\u7B97",d=Ot.rows[Ot.index].detail):Oi()?je?.stepping?(f="\u57F7\u884C\u8D70\u4F4D",d="\u4F9D\u898F\u5283\u57F7\u884C \xB7 "+Ot.rows.length+" \u6B65"):e&&(f=dn[i]+(je?yi?r?"\u9023\u62DB "+(r+1):"\u884C\u52D5":"\u79FB\u52D5":Pe.side===1&&r&&!Wh.length?"\u6E96\u5099\u6536\u5C3E":"\u9078\u62DB\u4E2D\u2026"),d=je?_a(un)+(yi?"\u3000"+t.word+" \xB7 "+no(Pe,yi):Pe.side===2?"\u3000\u9760\u8FD1\u89C0\u671B":r?"\u3000\u79FB\u52D5\u5F8C\u7D50\u675F":"\u3000\u79FB\u52D5\u5F8C\u904E\u724C"):Pe.side===2?"\u9EC3\u5E3D\u81EA\u884C\u6311\u9078\u9130\u8FD1\u5C0D\u624B":r&&!Wh.length?"\u51FA\u724C\u5B8C\u7562\uFF0C\u6536\u5C3E\u5F8C\u62BD\u4E00\u5F35\u3002":"\u4F9D\u7AD9\u4F4D\u8207\u624B\u724C\u9078\u62DB",l?f="\u84B8\u993E\u30FB"+t.word:!je&&a!==null&&!r&&(f="\u80A5\u9B5A\u5B78\u6703\u4E86",d="\u300C"+Zt(a).word+"\u300D \xB7 \u53EA\u9650\u9019\u56DE\u5408\uFF0C\u4ECD\u9808\u63A5\u5B57\u548C\u547D\u4E2D\u3002")):(f=Pe.winner?"\u65C5\u4EBA\u5012\u4E0B\u4E86":"\u80A5\u9B5A\u8A8D\u8F38\u4E86\uFF01",d=s);let g=!e,_=g?ct.s:Pe,x=Pe.hands[0].filter(S=>!(g||Ot)||!dt.some(L=>L.k===S)),p=x.map(S=>{let L=Yt[S],k=g?dt.findIndex(ce=>ce.k===S):-1,G=g&&Mi(Ht,S)&&Ht.winner===null&&(k>=0||Mn>=0||!ct.error),j=G&&k<0&&Ns(Ht,un,S).length>0,U=e?Oi()?Pe.side?"\u7B49\u4F60\u56DE\u5408":"\u57F7\u884C\u4E2D":"\u672C\u5C40\u7D50\u675F":k>=0?"\u5DF2\u6392\u7B2C "+(k+1)+" \u5F35 \xB7 \u53EF\u6539":Ht.winner!==null?"\u9810\u8A08\u64CA\u5012":Mi(Ht,S)?G?j?"\u53EF\u9078\u76EE\u6A19":"\u53EF\u5148\u9078\u724C\u627E\u4F4D\u7F6E":"\u5148\u4FEE\u524D\u62DB":"\u9808\u63A5\u300C"+Ht.tail+"\u300D",Y=L.kind==="guard"?"\u76FE 2\uFF5C\u9632\u4E00\u6B21\uFF5C\u53EF\u7E8C\u63A5":L.label+" \xB7 \u8DDD "+L.r,Z=L.kind==="guard"?Ht?.u[0].guard?"\u4E0D\u758A\u52A0\u3001\u4E0D\u5EF6\u9577":"\u6E1B 2 \u4E26\u963B\u63A7":L.effect;return Cn("card"+S,"<strong>"+L.word+"</strong><small>"+Y+(L.kind==="guard"?"":" \xB7 \u50B7\u5BB3 "+L.dmg)+"</small><small>"+Z+'</small><span class="'+(j?"yes":"why")+'">'+U+"</span>",LT[L.head]+(bt===S?" marked":"")+(k>=0?" queued":"")+(G?" lit":""),!G&&k<0)}).join(""),v=[0,2,1].map(S=>{let L=Pe.u[S],k=dn[S]+(S===1?"\u3000\u4E2D\u7ACB NPC":S===0?"\u3000\u4F60":"\u3000\u5C0D\u624B"),G=S===1?"\u6B65 2 \xB7 \u81EA\u9078\u5C0D\u624B":(_.u[S].root?"\u5B9A\u8EAB":S===0?"\u6B65 1":"\u8D70 1\uFF0F\u6E38 2")+"\u3000"+L.hp+(_.u[S].hp!==L.hp?"\u2192"+_.u[S].hp:"")+"/"+L.max+" HP";return'<div id="unit'+S+'" class="unit u'+S+(i===S?" marked":"")+'"><span>'+k+"</span><small>"+G+"</small>"+(_.u[S].guard?'<b class="def">\u76FE 2 \xB7 '+_.u[S].guard+"</b>":L.guard?'<b class="def">\u9810\u8A08\u7834\u76FE</b>':"")+(S===1?"":'<i style="width:'+100*L.hp/L.max+'%"></i>')+"</div>"}).join(""),M=g?dt.map(S=>S.step?"\u79FB"+jn[S.dir].slice(0,1):Yt[S.k].word).join(" \u2192 ")||"\u5C1A\u672A\u6392\u724C":r?Pe.combo.map(S=>(cs(S)?"\u84B8\u993E\u30FB":"")+Zt(S).word).join(" \u2192 "):Pe.word,y=g?"\u56DE\u5408\u9810\u6F14 \xB7 "+dt.length+" \u6B65 \xB7 "+dt.filter(S=>!S.step).length+" \u5F35":o+" \xB7 "+(Pe.side===2?"\u4E2D\u7ACB\u884C\u52D5":"\u672C\u56DE\u5408 "+r+" \u9023"),T=g&&Pe.u[0].root?"\u5B9A\u8EAB":s,C=Pe.hands[0].length;ut("board").innerHTML='<div id="strip"><div><small>\u6DF1\u6D77\u907A\u8DE1\u3000\uFF0F\u3000\u6D77\u5E8A\u6230\u68CB</small><strong>\u80A5\u9B5A\u63A5\u9F8D</strong></div><div id="chain"><div><small>'+y+'</small><div id="sequence">'+M+"</div></div><span>\u63A5 "+(_.tail||"\u4EFB\u610F")+'</span></div><div id="tools">'+(Pe.winner===0?"":Cn("shuffle","\u6D17\u724C\u65B0\u5C40")+Cn("demo","\u56FA\u5B9A\u8D77\u624B")+Cn("return","\u91CD\u73A9\u7B2C\u4E8C\u7AE0"))+'</div></div><div id="party"><small>\u7B2C '+(Math.floor((Pe.turn-1)/3)+1)+" \u8F2A\u3000\xB7\u3000"+(Oi()?dn[i]:"\u7D50\u675F")+(Pe.demo?"\u3000\u56FA\u5B9A":"")+"</small>"+v+u+'<div id="boardAudio">'+["music","fx"].map(S=>Cn("switch"+S,ut(S).textContent.replace("\u3000"," "))).join("")+"</div></div>"+(g?GT():'<div id="command"><small id="origin">'+(un?dn[i]+" \xB7 "+(je?.stepping?_a(un):Pe.moved?"\u5DF2\u7528\u79FB\u52D5":_a(un)):"\u65C5\u4EBA \u2192 \u80A5\u9B5A \u2192 \u9EC3\u5E3D")+"</small><h2>"+f+'</h2><div id="note">'+d+'</div><div id="hint"><div id="range"></div></div></div>')+qm(ct,Ot,Mn)+'<div id="rack"><div id="readout"><b id="handCount">\u624B\u724C '+C+' \u5F35</b><div id="history">'+T+'</div><div id="glance" hidden><b></b><div></div><span></span><small></small></div><small>'+(x.length>5?"\u624B\u724C":"\u56DE\u5408\u672B\u62BD 1")+'</small></div><div id="tray">'+(x.length>5?Cn("prevCards","\u25C0"):"")+'<div id="hand">'+(p||"<small>"+(C?"\u5DF2\u6392\u5165\u5361\u69FD":"\u6C92\u6709\u624B\u724C")+"</small>")+"</div>"+(x.length>5?Cn("nextCards","\u25B6"):"")+"</div></div>"+(!Oi()&&!Ot?'<div id="finished" data-result="'+(Pe.winner===0?"won":"lost")+'"><small>\u7B2C '+(Math.floor((Pe.turn-1)/3)+1)+" \u8F2A\u3000\uFF0F\u3000"+(Pe.winner?"\u843D\u6557":"\u52DD\u5229")+"</small><h1>"+f+"</h1><p>"+s+"</p>"+(Pe.winner===0?window.chapters.solo?Cn("againBoard","\u518D\u4F86\u4E00\u5834","primary"):"":Cn("againBoard","\u518D\u4F86\u4E00\u5834","primary"))+"</div>":""),Tm(Pe,_,g,bt,dt,ct);let P=ut("hand"),O=ut("sequence");Em(Pe,_,g,dt,g?Wt:null,Yt),P.scrollLeft=h,O.scrollLeft=O.scrollWidth,nn("prevCards",()=>P.scrollLeft-=P.clientWidth*.72),nn("nextCards",()=>P.scrollLeft+=P.clientWidth*.72),P.onwheel=S=>{P.scrollWidth>P.clientWidth&&(S.preventDefault(),P.scrollLeft+=S.deltaY||S.deltaX)},nn("shuffle",()=>Yl(!1)),nn("demo",()=>Yl(!0)),nn("return",OT),nn("againBoard",()=>{Pe.winner!==0?Yl(Pe.demo):window.chapters.solo&&window.chapters.send("replay")});for(let S of["music","fx"])nn("switch"+S,()=>{ut(S).click(),ut("switch"+S).textContent=ut(S).textContent.replace("\u3000"," ")});g&&HT(),Ot&&uc(Ot.index);let b=Pe.last!==Xh?Pe.last?.card:null;Im(n,g,b,Pe.last!==Xh&&Pe.echo!==null?Zt(Pe.echo).word:null),Xh=Pe.last}var ca=null,jh=-1;function Rs(){lr=cr=jh=-1,ca=null;let n=ut("glance");n&&!n.hidden&&(n.hidden=!0,ut("history").hidden=!1,ut("orders")?.querySelector(".scouting")?.classList.remove("scouting"),ut("hand").querySelector(".scouting")?.classList.remove("scouting"))}function WT(n){if(cr===n&&ca||(Rs(),!qn()))return;let e=dt.findIndex(c=>c.k===n),t=e<0?Ht:ct.rows[e].before,i=n===bt&&e<0?Wt:ff(t,n);if(!i)return;cr=n,ca={...i,g:t};let s=ut("glance"),[r,o,a,l]=s.children;r.textContent=(e<0?"\u50C5\u9810\u89BD":"\u7B2C "+(e+1)+" \u62DB\u9810\u89BD")+" \xB7 "+i.name,o.textContent=ic(Yt[n]),a.textContent=Yt[n].kind==="area"&&i.ok?"\u9810\u89BD "+jn[i.legal[0].dir]:"",l.textContent=i.reason,s.classList.toggle("possible",i.ok),s.hidden=!1,ut("history").hidden=!0,ut("card"+n).classList.add("scouting")}function L_(n){if(jh===n)return;Rs();let e=ct.rows[n];if(!e)return;let{before:t,a:i,q:s}=e;jh=n,cr=s.step?999:s.k;let r=ut("glance"),[o,a,l,c]=r.children,u=s.step?null:i;ca={g:t,m:s.step&&i?i:Ds(t),k:s.k??-1,zone:s.step&&i?[i.to]:u?.zone||[],choice:u,eater:s.eater??-1,map:new Map,reach:[],paths:[]},o.textContent="\u7B2C "+(n+1)+" \u6B65 \xB7 "+(s.step?"\u79FB\u52D5":Yt[s.k].word),a.textContent=i?s.step?"\u4E0D\u8017\u724C":i.guard?"\u81EA\u8EAB":"\u9810\u8A08\u547D\u4E2D":"\u7121\u6CD5\u57F7\u884C",l.textContent=e.detail,c.textContent=i?"":"\u9806\u5E8F\u4E0D\u6210\u7ACB",r.classList.toggle("possible",!!i),r.hidden=!1,ut("history").hidden=!0,ut("edit"+n).parentElement.classList.add("scouting")}function XT(){if(je?.collect)return{g:Pe,m:un,job:null,choice:null,k:-1,eater:-1,zone:[],reach:[],map:new Map,paths:[]};if(!qn()){let r=ut("range"),o=bt>=0?Zt(bt).word+" \xB7 "+NT(Zt(bt)):"";return r&&r.textContent!==o&&(r.textContent=o),{g:Pe,m:un,job:je,choice:yi,k:bt,eater:hn,zone:yi?.zone||[],reach:[],map:new Map,paths:[]}}let n={g:Ht,m:un,job:null,choice:null,eater:hn,k:bt,zone:[],reach:[],map:Zl,paths:Fi,planning:!0};if(ca)return{...n,...ca};if(!Wt)return n;let e=hc(Wt,lr),t=typeof e=="object"?e:null,i=typeof e=="number"?e:Wt.eater,s=i>=0?Wt.reach.filter(r=>da(r,ui(Ht,un,i))===1):Wt.reach;return{...n,eater:i,reach:s,zone:t?.zone||(lr===-1?Wt.zone:[]),choice:t}}function fm(n){if(Yh+=n,je?.collect)je.t+=n,je.t>=.59&&(Ot.index++,je=null,I_());else if(je?.stepping){if(je.t+=n,je.t>=je.travel){if(!ga(Pe,un))throw Error("\u79FB\u52D5\u8207\u9810\u6F14\u4E0D\u7B26");je={collect:!0,t:0},Jr()}}else if(je){let t=je.t;if(je.t+=n,t<je.travel+.52&&je.t>=je.travel+.52&&Ui(yi?"fall":"bad"),t<je.impact&&je.t>=je.impact&&Ui(bt<0?"bad":Zt(bt).kind==="eat"?"eat":"impact"),je.t>=je.end){if(!cc(Pe,un,yi))throw Error("illegal cast");je=null,Ot?(je={collect:!0,t:0},yi=null,bt=hn=-1,Jr()):Kl()}}else if(Pe.side&&Oi()&&(hm-=n)<=0){let t=Vm(Pe);Pe.side===1&&!t.a&&t.m.mode==="\u7559"?(io(Pe),Kl()):P_(t.m,t.a)}Ot&&Ym(je);let e=XT();S_(e,lr,Yh),Am(e)}var dm=()=>!!Pe;function D_(n,e){let t=ut("hand"),i=t.getBoundingClientRect();if(n>=i.left&&n<i.right&&e>=i.top&&e<i.bottom)for(let s of t.querySelectorAll("button")){let r=s.getBoundingClientRect();if(n>=r.left&&n<r.right&&e>=r.top&&e<r.bottom)return WT(+s.id.slice(4)),!0}return cr>=0&&Rs(),!1}var aa;function $r(){jr(),aa=null,Rs()}function N_(n){if(!Pe||!qn()||n.pointerType==="touch")return;if(os){if(!n.target.closest?.("#hand,[data-slot],#planner"))return;jr()}aa=[n.clientX,n.clientY];let e=n.target.closest?.("[data-slot]");if(e){L_(+e.dataset.slot);return}if(n.target.closest?.("#hand")&&D_(...aa))return;cr>=0&&Rs();let t=n.target.closest?.("button")?.id||"";lr=n.target.tagName==="CANVAS"?am(n,Ht):t==="stay"?Pe.u[0].pos:t.startsWith("pos")?+t.slice(3):t.startsWith("target")?+t.slice(6):t.startsWith("dir")?-10-Number(t.slice(3)):-1}addEventListener("pointermove",N_,!0);addEventListener("pointerover",n=>{n.target.closest?.("#hand,[data-slot]")&&n.relatedTarget&&N_(n)},!0);addEventListener("pointerout",n=>{if(!n.relatedTarget){$r();return}cr>=0&&!n.relatedTarget.closest?.("#hand,[data-slot]")&&Rs()},!0);addEventListener("scroll",n=>{if(!(!Pe||!qn()||!aa)&&(n.target===ut("hand")&&D_(...aa),n.target===ut("orders"))){let e=document.elementFromPoint(...aa)?.closest("[data-slot]");e?L_(+e.dataset.slot):jh>=0&&Rs()}},!0);addEventListener("resize",$r);addEventListener("pointercancel",$r);addEventListener("blur",$r);document.documentElement.addEventListener("pointerleave",$r);document.addEventListener("visibilitychange",()=>{document.hidden&&$r()});addEventListener("pointerdown",n=>{os&&(os.contains(n.target)||(jr(),n.target.tagName==="CANVAS"))||Pe&&n.target.tagName==="CANVAS"&&n.button===0&&Yh>0&&kT(am(n,Ht))});addEventListener("keydown",n=>{if(!(!Pe||n.ctrlKey||n.altKey||n.metaKey)){if(/^(Arrow(Left|Right|Up|Down)|Key[WASD])$/.test(n.code)){if(n.preventDefault(),n.repeat||!qn())return;jr();let e=Zm(Fi,n.code);e?la(e):(!Wt||ur.length)&&(ut("note").textContent=Pe.u[0].root?"\u5B9A\u8EAB\u4E2D\uFF0C\u53EF\u539F\u5730\u6392\u724C\u3002":"\u7121\u6CD5\u62B5\u9054\u3002");return}n.repeat||n.code==="Escape"&&(os?jr():um())}});function U_(n,e,t){if(!(e>0))return 0;let i=e>=1?.18:Math.min(e,.55);return t?Math.max(0,Math.min(i,5.39-n)):i}var Ve=n=>document.getElementById(n),eo=new Set;function O_(n=!1){let e=$x(n,!n);return!n&&window.chapters.solo&&(e.phase="won",e.clock=1.7),e}var it=O_(),zi=null,ua="",Qr=0;function Jh(){zi&&(zi.el.classList.remove("picked"),Ve("target").classList.remove("ready"),zi.ghost.remove(),zi=null)}function Jl(n=!1){$l(),Ve("falling")?.remove(),it=O_(n),ua="",mm(),Ui("ok")}Ve("again").onclick=()=>{it.phase==="lost"&&!Ve("end").hidden&&(Ve("again").blur(),Jl(!0))};Ve("restart").onclick=()=>{Ve("restart").blur(),Jl()};function YT(n){let e=n?"\u5927":"\u9B5A",t='<b class="tile" id="tile">'+e+"</b>";Ve("wish").innerHTML=n?"\u597D"+t+"\u7684\u9B5A\u554A\uFF01":"\u597D\u60F3\u5403"+t+"\u554A\u2026\u2026",Ve("words").innerHTML='\u4E0B<span id="target">'+(n?"\uFF0B":"\u73ED")+"</span>"+(n?"\u9B5A":"")+"\u5C31\u53EF\u4EE5\u4E86\u5440\u3002";let i=n?"\u62D6\u300C\u5927\u300D\u5230 \uFF0B\uFF0C\u63D2\u5728\u4E0B\u548C\u9B5A\u4E4B\u9593":"\u628A\u300C\u9B5A\u300D\u62D6\u5230\u300C\u73ED\u300D\u4E0A\uFF0C\u63DB\u6389\u5B83";Ve("prompt").textContent=i;let s=Ve("tile");s.onpointerdown=o=>{if(zi||o.button!==0)return;o.preventDefault(),s.setPointerCapture(o.pointerId);let a=s.cloneNode(!0);a.id="ghost",document.body.append(a),s.classList.add("picked"),zi={el:s,ghost:a,id:o.pointerId},r(o)};function r(o){if(!zi||zi.id!==o.pointerId)return!1;let a=Ve("target").getBoundingClientRect(),l=o.clientX>a.left-10&&o.clientX<a.right+10&&o.clientY>a.top-10&&o.clientY<a.bottom+10;return Object.assign(zi.ghost.style,{left:o.clientX+"px",top:o.clientY+"px"}),Ve("target").classList.toggle("ready",l),Ve("prompt").textContent=l?"\u653E\u958B\u6ED1\u9F20\uFF0C\u6539\u5BEB\u9019\u53E5\u8A71":i,l}s.onpointermove=r,s.onpointercancel=Jh,s.onpointerup=o=>{if(!zi||o.pointerId!==zi.id)return;let a=r(o);if(Jh(),!a){Ve("prompt").textContent="\u5DEE\u4E00\u9EDE\uFF01"+i,Ui("bad");return}if(!n){let l=Ve("target").cloneNode(!0),c=Ve("target").getBoundingClientRect();l.id="falling",l.className="tile",l.style.left=c.x+c.width/2+"px",l.style.top=c.y+c.height/2+"px",document.body.append(l),l.animate([{translate:"0 0"},{translate:"-35px 120px",rotate:"55deg",opacity:0}],{duration:600}).finished.then(()=>l.remove())}s.className="gap",s.textContent="\u3000",Ve("target").textContent=e,Ve("target").classList.add("ready"),Ve("prompt").textContent=n?"\u5B57\u8B8A\u5927\u4E86\uFF0C\u843D\u4E0B\u4F86\u7684\u9B5A\u4E5F\u662F\u3002":"\u54A6\uFF0C\u771F\u7684\u958B\u59CB\u4E0B\u9B5A\u4E86\uFF01",s.onpointerdown=null,Jo(eo),Qx(it,Ui),mm()}}function mm(){let n=it.phase,e=n==="rain",t=n==="big",i=n==="lost",s=n==="swim",r=n==="sink",o=it.player;if(document.body.className=n,OD.feed(it),Ve("veil").style.opacity=r?Math.max(0,1-it.clock/1.15):0,n==="won"){if(ua!==n){ua=n,eo.clear(),Jh(),document.activeElement?.blur();for(let f of["edit","mission","end","foe"])Ve(f).hidden=!0;Ve("banner").textContent="\u6B63\u4E2D\u80A5\u9B5A\uFF01\u3000\uFF0F\u3000\u6D77\u5E8A\u6230\u68CB\u5373\u5C07\u958B\u59CB",Ve("banner").hidden=!1}Ve("veil").style.opacity=Math.max(0,1-(1.65-it.clock)/.44);return}Ve("depth").textContent="\u96E2\u6D77\u5E8A\u3000"+Math.max(0,o.y-oi(o.z)).toFixed(1)+" m";let a=n==="fish"||t,l=(e||n==="hunt"&&it.firstCast)&&it.clock<1.08&&ua!=="";if(ua!==n&&(a&&YT(t),i&&(Ve("outcome").textContent="\u7B2C\u4E8C\u7AE0\u3000\uFF0F\u3000\u518D\u8A66\u4E00\u6B21",Ve("result").textContent="\u65C5\u4EBA\u4E5F\u88AB\u7838\u6241\u4E86",Ve("reason").textContent="\u4E09\u9846\u5FC3\u90FD\u788E\u4E86\u3002",Ve("again").textContent="\u518D\u4F86\u4E00\u5834"),n==="fish"&&(Jo(eo),Ve("meter").firstChild.style.background=""),ua=n),Ve("edit").hidden=!a&&!l,Ve("mission").hidden=a||l||i,Ve("end").hidden=!i||it.clock<.85,Ve("banner").hidden=it.ttl<=0||l||a||i,Ve("banner").textContent=it.notice,Ve("count").textContent=a&&!t?"\u4E94\u96BB\u4F01\u9D5D\u3000\xB7\u3000\u7B49\u958B\u98EF":e||t?"\u5DF2\u5403\u6389\u3000"+it.fed+" / 6":"\u65C5\u4EBA\u3000"+"\u2665 ".repeat(it.life)+"\u2661 ".repeat(3-it.life),Ve("cool").style.transform="scaleX("+(1-it.cool/1.04)+")",r||s){Ve("edit").hidden=!0,Ve("banner").hidden=!0,Ve("mission").hidden=r,Ve("spell").textContent=o.z>16?"\u6C89\u6C92\u7684\u6D77\u5E8A":o.z>12?"\u65B7\u6A4B":(it.path||"\u65B7\u6A4B")+"\u3000\uFF0F\u3000\u6C34\u6BCD\u9580",Ve("goal").textContent=it.blocked?"\u6A4B\u8EAB\u64CB\u8DEF\u4E86":o.z>12?"\u8DDF\u8457\u9EC3\u5E3D\uFF0C\u7A7F\u904E\u65B7\u6A4B":Math.abs(o.x)>=6.65?"\u5F80\u4E2D\u592E\u7684\u4EAE\u5149\u6E38":"\u6E38\u5411\u6C34\u6BCD\u9580",Ve("tip").textContent=it.blocked?"\u5F80\u4E2D\u9593\u9760\uFF0C\u9B06\u958B X \u4E0B\u6F5B\u6216\u6309\u4F4F X \u8D8A\u6A4B":o.z>12?"\u2191 \u6216 W \u7A7F\u6A4B\u6D1E\u3000\uFF0F\u3000X\uFF0B\u2191 \u8D8A\u6A4B":"\u6CBF\u8457\u767C\u5149\u9B5A\u7FA4\uFF0C\u6E38\u8FD1\u4F01\u9D5D",Ve("meter").firstChild.style.transform="scaleX("+Math.min(1,Math.max(0,(24-o.z)/20))+")",Ve("count").textContent="\u8DDD\u9580\u524D\u3000"+Math.max(0,o.z-4).toFixed(1)+" m";return}let c=n==="locked",u=Ln(it.player,it.foe)<2.05;Ve("spell").textContent=e?"\u4E0B\u9B5A\u5C31\u53EF\u4EE5\u4E86\u5440\u3002":"\u4E0B\u5927\u9B5A\u5C31\u53EF\u4EE5\u4E86\u5440\u3002",Ve("goal").textContent=e?"\u5E36\u8457\u9B5A\u96E8\uFF0C\u9935\u98FD\u4F01\u9D5D":c?"\u5DF2\u9396\u5B9A\uFF01\u5FEB\u9583\uFF01":n==="recover"?"\u4E0B\u4E00\u689D\u9BAA\u9B5A\u6E96\u5099\u4E2D":u?"\u80A5\u9B5A\u9760\u8FD1\u4E86\uFF0C\u7B49\u7D05\u5708":"\u8B93\u80A5\u9B5A\u8FFD\u9032\u91D1\u5708",Ve("tip").textContent=e?"WASD \u6216\u65B9\u5411\u9375\u79FB\u52D5\uFF0C\u9B5A\u6703\u8DDF\u8457\u4F60":c?"\u65B9\u5411\u9375\u6216 WASD \uFF0B Space \u9583\u51FA\u7D05\u5708":"\u5F15\u7260\u9032\u5708\uFF0C\u7B49\u5708\u8B8A\u7D05\u518D\u5F80\u5916\u9583";let h=Ve("meter").firstChild;h.style.transform="scaleX("+(e?it.fed/6:c?1-it.clock/nr:n==="hunt"?it.clock/na:0)+")",h.style.background=c?"#ff846d":""}addEventListener("keydown",n=>{if(!(n.ctrlKey||n.metaKey||n.altKey||dm())){if(it.phase==="won"){n.preventDefault();return}n.code==="Enter"&&n.target.tagName==="BUTTON"||["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyX","Space","KeyR","Enter"].includes(n.code)&&(n.preventDefault(),!n.repeat&&(it.phase==="sink"&&n.code!=="KeyX"||(n.code==="KeyR"?Jl():n.code==="Enter"&&it.phase==="lost"&&!Ve("end").hidden?Jl(!0):["won","lost"].includes(it.phase)||eo.add(n.code))))}});addEventListener("keyup",n=>{n.code!=="Space"&&eo.delete(n.code)});function $l(){eo.clear(),Jh(),Qr=0}addEventListener("blur",$l);document.addEventListener("visibilitychange",()=>{document.hidden&&$l()});var Ql=!document.hasFocus(),pm=!0;function ec(){it.phase==="sink"&&(Qr=0)}addEventListener("blur",()=>{Ql=!0,ec()});addEventListener("focus",()=>{Ql=!1,ec()});addEventListener("pagehide",()=>{Ql=!0,ec()});addEventListener("pageshow",()=>{Ql=!document.hasFocus(),ec()});document.addEventListener("visibilitychange",ec);function jl(n){if(OD.ports.filming)return;if(n=OD.clock(n),n===null){requestAnimationFrame(jl);return}if(pm&&it.phase!=="sink"){Qr=0,requestAnimationFrame(jl);return}let e=it.phase==="sink",t=Qr?(n-Qr)*.001:0,i=e?U_(it.clock,Ql||document.hidden?0:t,pm):Math.min(.18,t);if(Qr=n,dm()){cm(),fm(i),requestAnimationFrame(jl);return}for(;i>1e-8;){let s=Math.min(.01,i);if(e_(it,s,eo,Ui),i-=s,e&&it.phase!=="sink")break}cm(),wm(it)?($l(),Ve("banner").hidden=!0,Yl(!1,()=>{Jl(),tm(it)}),fm(0)):(mm(),tm(it)),requestAnimationFrame(jl)}Ve("loading").hidden=!0;jl(performance.now());Qr=0;OD.ports.release=$l;a_.then(()=>{pm=!1}).catch(n=>{console.error(n),Ve("loading").hidden=!1,Ve("loading").textContent="\u7121\u6CD5\u555F\u52D5\uFF0C\u8ACB\u4F7F\u7528\u652F\u63F4 WebGL 2 \u7684\u700F\u89BD\u5668\u3002"});})();
