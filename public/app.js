var ia=["\u8C03\u6574","\u4FDD\u6301"],ls={quadStretch:{mode:"hold",ids:[23,25,27],phases:ia},hamstringStretch:{mode:"hold",ids:[11,23,25],phases:ia},shoulderStretch:{mode:"hold",ids:[11,13,15],phases:ia},childPose:{mode:"hold",ids:[11,23,25],phases:ia},legSwing:{mode:"reps",ids:[23,25,27],rest:80,target:118,phases:["\u51C6\u5907","\u524D\u6446","\u524D\u6446\u9AD8\u70B9","\u540E\u6446"]}};function as(i,e,t){return{name:i,role:"\u76EE\u6807",cells:e.flatMap(n=>[n,n+1]),note:t}}function Wr(i,e,t,n){return{title:i,joint:e,muscles:t,tips:n,experimental:!0,category:"stretching"}}var hd=as("\u8158\u7EF3\u808C\u7FA4",[276,278,280,282],"\u5927\u817F\u540E\u4FA7\u7684\u89C2\u5BDF\u533A\u57DF\uFF0C\u989C\u8272\u4E0D\u8868\u793A\u5F20\u529B\u3002"),Tg=as("\u9AC2\u8170\u808C",[252,254],"\u89C2\u5BDF\u5927\u817F\u76F8\u5BF9\u8EAF\u5E72\u8FD0\u52A8\uFF0C\u65E0\u6CD5\u76F4\u63A5\u6D4B\u91CF\u4F38\u5C55\u7A0B\u5EA6\u3002"),dd={quadStretch:Wr("\u7AD9\u59FF\u80A1\u56DB\u5934\u808C\u62C9\u4F38","\u819D\u5173\u8282\u5C48\u66F2",[as("\u80A1\u5E7F\u808C\u7FA4",[260,262,264,342,344],"\u5927\u817F\u524D\u4FA7\u793A\u610F\uFF0C\u6309\u540C\u4FA7\u5C48\u819D\u548C\u624B\u8155\u4F4D\u7F6E\u8BA1\u65F6\u3002"),as("\u80A1\u76F4\u808C",[258,340],"\u8DE8\u8FC7\u9ACB\u548C\u819D\u7684\u808C\u8089\uFF0C\u5C48\u819D\u89D2\u4E0D\u80FD\u6362\u7B97\u6210\u62C9\u529B\u3002")],["\u4FA7\u9762\u4FDD\u7559\u540C\u4FA7\u80A9\u3001\u9ACB\u3001\u819D\u3001\u8E1D\u548C\u624B\u8155\u3002","\u89C2\u5BDF\u7AD9\u59FF\u5C48\u819D\u3001\u624B\u9760\u8FD1\u8E1D\u90E8\u7684\u65F6\u95F4\uFF0C\u4E0D\u80FD\u9A8C\u8BC1\u63E1\u6301\u3002"]),hamstringStretch:Wr("\u4EF0\u5367\u5355\u817F\u62AC\u9AD8\u4FDD\u6301","\u9ACB\u5173\u8282\u5C48\u66F2",[hd],["\u4FA7\u9762\u4FDD\u7559\u5E73\u8EBA\u7684\u8EAF\u5E72\u548C\u53CC\u817F\uFF0C\u533A\u5206\u91CD\u590D\u62AC\u817F\u3002","\u8BB0\u5F55\u4F38\u819D\u62AC\u9AD8\u7684\u53EF\u89C1\u65F6\u6BB5\uFF0C\u65E0\u6CD5\u5224\u65AD\u662F\u5426\u501F\u52A9\u5916\u529B\u3002"]),shoulderStretch:Wr("\u6A2A\u8DE8\u80F8\u524D\u80A9\u540E\u4FA7\u62C9\u4F38","\u8098\u5173\u8282\u5939\u89D2",[as("\u4E09\u89D2\u808C\u540E\u675F",[184],"\u89C2\u5BDF\u4E0A\u81C2\u8DE8\u8FC7\u80F8\u524D\u7684\u59FF\u52BF\uFF0C\u4E0D\u80FD\u4ECE\u8098\u89D2\u786E\u5B9A\u80A9\u90E8\u53D7\u529B\u3002")],["\u6B63\u9762\u4FDD\u7559\u53CC\u80A9\u4E0E\u6A2A\u8DE8\u80F8\u524D\u4E00\u4FA7\u7684\u8098\u8155\u3002","\u6309\u6A2A\u8DE8\u80A9\u7EBF\u7684\u624B\u81C2\u8BA1\u65F6\uFF0C\u53E6\u4E00\u624B\u662F\u5426\u65BD\u529B\u9700\u53E6\u884C\u786E\u8BA4\u3002"]),childPose:Wr("\u5A74\u513F\u5F0F\u4FDD\u6301","\u9ACB\u5173\u8282\u5C48\u66F2",[as("\u80CC\u9614\u808C",[138,372],"\u6807\u793A\u8EAF\u5E72\u4E24\u4FA7\u7684\u89C2\u5BDF\u533A\u57DF\u3002"),as("\u7AD6\u810A\u808C",[158],"\u8EAF\u5E72\u5C48\u66F2\u793A\u610F\uFF0C\u4E0D\u80FD\u6D4B\u91CF\u5404\u6BB5\u810A\u67F1\u89D2\u5EA6\u3002")],["\u4ECE\u4FA7\u9762\u62CD\u5168\u8EAF\u5E72\u3001\u5C48\u819D\u8DEA\u5750\u548C\u5411\u524D\u4F38\u51FA\u7684\u53CC\u624B\u3002","\u4EC5\u8BB0\u5F55\u524D\u4F38\u624B\u81C2\u7684\u8DEA\u5750\u4FEF\u8EAB\u53D8\u5F0F\uFF0C\u4E0D\u63A8\u65AD\u652F\u6491\u538B\u529B\u3002"]),legSwing:Wr("\u6276\u7269\u5355\u817F\u524D\u540E\u6446\u52A8","\u5927\u817F\u524D\u6446\u89D2\uFF08\u5782\u76F4\u4E3A 90\xB0\uFF09",[hd,Tg],["\u659C\u4FA7\u9762\u62CD\u6E05\u53CC\u9ACB\u548C\u6D3B\u52A8\u817F\uFF0C\u624B\u90E8\u652F\u6491\u9700\u81EA\u884C\u786E\u8BA4\u3002","\u89C2\u5BDF\u540C\u817F\u5411\u524D\u6446\u52A8\uFF0C\u89D2\u5EA6\u5927\u4E8E 90\xB0 \u8868\u793A\u524D\u6446\u3002","\u524D\u6446\u9AD8\u70B9\u4EC5\u7528\u4E8E\u5206\u6BB5\u3002","\u540C\u817F\u8D8A\u8FC7\u76F4\u7ACB\u4F4D\u7F6E\u6446\u5411\u540E\u65B9\u624D\u8BA1\u4E00\u6B21\u3002"])},_c=["","\u5DE6","\u53F3","\u53CC\u4FA7"],Xr=i=>+i.toFixed(4),ln=(i,e)=>[i.x-e.x,i.y-e.y,i.z-e.z],os=i=>Math.hypot(...i),Vi=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2],Gs=i=>{let e=os(i);return e>=.025?i.map(t=>t/e):null};function gc(i,e,t){let n=Gs(ln(i,e)),s=Gs(ln(t,e));return n&&s?Math.acos(Math.max(-1,Math.min(1,Vi(n,s))))*180/Math.PI:null}function Hs(i,e){let t=1,n=[];for(let s of e){let r=i?.w?.[s],o=i?.p?.[s];if(!r||![r.x,r.y,r.z].every(Number.isFinite)||i.p&&!o||(t=Math.min(t,r.visibility??o?.visibility??0,o?.visibility??1),!Number.isFinite(t)||t<.45))return null;n.push(r)}return{p:n,quality:t}}function Eg(i,e,t,n,s){let r=Hs(i,[19+e,31+e]);if(!i.p||!r)return null;let o=(f,g)=>Math.hypot(f.x-g.x,f.y-g.y),[a,c,l,h,u]=[23,25,27,19,31].map(f=>i.p[f+e]),d=o(a,c)+o(c,l);return o(t,n)<.29*s&&o(h,u)<.29*d?r.quality:null}function fd(i,e,t){let n=1-t,s=e==="shoulderStretch"?[11+t,11+n,13+t,15+t]:[11+t,23+t,25+t,27+t,...["quadStretch","childPose"].includes(e)?[15+t]:[]],r=Hs(i,s);if(!r)return null;let{p:o,quality:a}=r,c=(M,v)=>({angle:+M.toFixed(1),quality:a,ok:v});if(e==="shoulderStretch"){let[M,v,C,D]=o,B=ln(v,M),N=os(B),O=gc(M,C,D);if(N<.1||O==null)return null;let z=ln(D,M),K=Gs(z);if(!K)return null;let H=ln(C,M),J=ln(D,C),X=_e=>Vi(_e,B)/(N*os(_e)),te=X(H)>.6&&X(J)>.6&&Vi(z,B)>N**2&&Vi(H,J)>0,le=O>=130&&Vi(H,B)>.35*N**2&&X(z)>.6,[Te,me,xe,Y]=s.map(_e=>i.p?.[_e]?.x),Q=Math.abs(me-Te),ue=Math.abs(i.p?.[s[1]]?.y-i.p?.[s[0]]?.y),we=O>=130&&Q>ue&&(xe-Te)/(me-Te)>.5&&(Y-Te)/(me-Te)>1&&(Y-xe)/(me-Te)>0&&Vi(H,B)>0&&X(J)>.6;return c(O,Math.abs(B[1])<.45*N&&Math.abs(K[1])<.53&&Vi(z,B)>.85*N**2&&(le||te||we))}let[l,h,u,d,f]=o,g=Gs(ln(l,h)),_=Gs(ln(u,h)),p=gc(h,u,d);if(!g||!_||p==null)return null;let m=180-gc(l,h,u),b=os(ln(u,h))+os(ln(d,u));if(e==="quadStretch"){let M=180-p,C=os(ln(f,d))<.29*b?a:Eg(i,t,f,d,b),D=c(M,g[1]<-.8&&_[1]>.67&&M>=95&&d.y<u.y&&C!=null);return D.ok&&(D.quality=Math.min(a,C)),D}if(e==="hamstringStretch"){let M=Hs(i,[23+n])?.p[0]??h,v=Hs(i,[27+n])?.p[0],C=Hs(i,[25+n])?.p[0],D=v?v.y>=M.y-.28*b:C&&C.y>=M.y-.3*b;return c(m,Math.abs(g[1])<.42&&p>=145&&_[1]<-.7&&m>=48&&D)}if(e==="childPose"){let M=Gs(ln(f,l));return M?c(m,Math.abs(g[1])<.66&&m>=105&&p<=80&&u.y>=h.y&&os(ln(h,d))<.54*b&&Vi(g,M)>.45&&f.y>=l.y-.12*b):null}let y=Hs(i,[23,24]);if(!y)return null;let[x,,w]=ln(...y.p),T=Math.hypot(x,w);if(T<.07||g[1]>-.78||p<130||Math.abs(_[0]*x+_[2]*w)>.48*T)return null;let A=(_[0]*w-_[2]*x)/T,R=90+Math.atan2(A,_[1])*180/Math.PI;return!Number.isFinite(R)||R<0?null:{angle:+R.toFixed(1),quality:Math.min(a,y.quality),ok:!0}}var xc=(i,e)=>(e(i[0])?1:0)|(e(i[1])?2:0);function pd(i,e,t,n){i.visibleSide.push(_c[xc(e,Boolean)]),i.angle.push(t?.angle??null),i.quality.push(Xr(t?.quality??0)),i.phase.push(n)}function md(i){let e=i.slice(1).map((n,s)=>n?.t-i[s]?.t).filter(n=>n>0&&Number.isFinite(n)).sort((n,s)=>n-s),t=e[Math.floor((e.length-1)/2)];return e.length<2?.32:Math.min(.32,1.6*t)}function Ag(i,e,t){let n=[0,0],s=[0,0],r={left:[],right:[]},o=md(i);t.seconds=[],t.continuous=[],t.holdSide=[],e!=="childPose"&&(t.sideSeconds=r);let a=0,c=0;for(let l=0;l<i.length;++l){let h=[0,1].map(p=>fd(i[l],e,p)),d=Number.isFinite(i[l]?.t)?xc(h,p=>p?.ok):0,f=i[l]?.t-i[l-1]?.t,g=f>0&&f<=o?d&c:0;g&&(a+=f);for(let p of[0,1]){let m=g&1<<p?f:0;n[p]+=m,s[p]=m?s[p]+m:0}let _=h.filter(p=>p&&(!d||p.ok)).sort((p,m)=>m.quality-p.quality)[0];pd(t,h,_,d?1:0),t.holdSide.push(_c[d]),t.seconds.push(Xr(a)),t.continuous.push(Xr(Math.max(...s))),r.left.push(Xr(n[0])),r.right.push(Xr(n[1])),c=d}return t}function ud(){let i=0,e=!1,t=null,n=0,s=0,r=!1,{target:o,rest:a}=ls.legSwing;return(c,l,h)=>{if((!c||!Number.isFinite(l)||!h)&&(e=!1,t=null),!c||!Number.isFinite(l))return{count:i,phase:0};let u=c.angle,d=!1;return u<=a?(d=t!=null&&s>=2&&l-t>=.28,d&&i++,t=null,e=!0):u<=102&&(t!=null&&(r=!0),e=!0),t==null&&e&&u>102&&(t=l,e=!1,r=!1,n=s=0),t==null?{count:i,phase:0,completed:d}:(r&&u>102&&(t=l,n=s=0,r=e=!1),n=Math.max(n,u),u>=o&&s++,{count:i,phase:u<n-6?3:n>=o?2:1})}}function Rg(i,e){let t=[ud(),ud()],n=md(i);e.reps=[],e.legs=[[],[]],e.swingSide=[];for(let s=0;s<i.length;++s){let r=i[s]?.t,o=r-i[s-1]?.t,a=[0,1].map(f=>fd(i[s],"legSwing",f)),c=a.map(f=>f?Math.abs(f.angle-90):-1),l=c.every(f=>f>=24),h=t.map((f,g)=>f(l?null:a[g],r,o>0&&o<=n)),u=xc(h,f=>f.phase>0||f.completed),d=u===1?0:u===2?1:+(c[1]>c[0]);pd(e,a,a[d],h[d].phase),e.swingSide.push(_c[u]);for(let f of[0,1])e.legs[f].push(h[f].count);e.reps.push(h[0].count+h[1].count)}return e}function gd(i,e){if(!Object.hasOwn(ls,e))throw new RangeError("\u672A\u77E5\u62C9\u4F38\u52A8\u4F5C");let{mode:t,phases:n}=ls[e],s={angle:[],quality:[],phase:[],phases:n.slice(),visibleSide:[]};return t==="hold"?Ag(i,e,s):Rg(i,s)}var Cn=[{id:"squat",name:"\u6DF1\u8E72",aliases:["\u5F92\u624B\u6DF1\u8E72","\u6760\u94C3\u80CC\u8E72","\u676F\u5F0F\u6DF1\u8E72","squat"],catalogIds:["Bodyweight_Squat","Barbell_Squat","Goblet_Squat"],hint:"\u5173\u8282\u4FA7\u9762\u6E05\u6670\uFF0C\u5B8C\u6574\u62CD\u5230\u811A\u548C\u9ACB\u3002\u6760\u94C3\u80CC\u8E72\u53EF\u5728\u4E0B\u62C9\u6846\u5355\u72EC\u9009\u62E9\u3002",demo:!0,emg:!0,mode:"reps"},{id:"curl",name:"\u5F2F\u4E3E",aliases:["\u54D1\u94C3\u5F2F\u4E3E","\u6760\u94C3\u5F2F\u4E3E","biceps curl"],catalogIds:["Dumbbell_Bicep_Curl","Barbell_Curl"],hint:"\u53CC\u81C2\u540C\u6B65\uFF0C\u753B\u9762\u4FDD\u7559\u80A9\u3001\u8098\u548C\u624B\u8155\u3002",demo:!0,emg:!1,mode:"reps"},{id:"raise",name:"\u4FA7\u5E73\u4E3E",aliases:["\u54D1\u94C3\u4FA7\u5E73\u4E3E","lateral raise"],catalogIds:["Side_Lateral_Raise"],hint:"\u6B63\u9762\u62CD\u6444\uFF0C\u53CC\u81C2\u540C\u65F6\u62AC\u8D77\u548C\u653E\u4E0B\u3002",demo:!0,emg:!1,mode:"reps"},{id:"pushup",name:"\u4FEF\u5367\u6491",aliases:["\u6807\u51C6\u4FEF\u5367\u6491","push-up","pushup"],catalogIds:["Pushups"],hint:"\u5EFA\u8BAE\u4FA7\u9762\u62CD\u6444\uFF0C\u4ECE\u76F4\u81C2\u5F00\u59CB\uFF0C\u5C48\u8098\u518D\u4F38\u76F4\u3002",demo:!1,emg:!1,mode:"reps"},{id:"tyson",name:"\u6CF0\u68EE\u4FEF\u5367\u6491",aliases:["\u8FC8\u514B\xB7\u6CF0\u68EE\u4FEF\u5367\u6491","Mike Tyson push-up"],catalogIds:[],hint:"\u4FA7\u9762\u62CD\u5230\u80A9\u3001\u8098\u3001\u8155\u3001\u9ACB\u3001\u819D\u3002\u4ECE\u5C48\u9ACB\u540E\u5750\u5F00\u59CB\uFF0C\u524D\u79FB\u5C48\u8098\u518D\u56DE\u5230\u540E\u5750\u3002",demo:!1,emg:!1,mode:"reps"},{id:"climber",name:"\u767B\u5C71\u8DD1",aliases:["\u767B\u5C71\u8005","mountain climbers"],catalogIds:["Mountain_Climbers"],hint:"\u4FA7\u9762\u6216\u659C\u4FA7\u9762\u62CD\u6444\u5168\u8EAB\u3002\u5355\u817F\u63D0\u819D\u518D\u4F38\u56DE\u8BB0\u4E00\u6B21\uFF0C\u5DE6\u53F3\u5206\u5F00\u7D2F\u8BA1\u3002",demo:!1,emg:!1,mode:"reps"},{id:"bridge",name:"\u81C0\u6865",aliases:["\u4EF0\u5367\u81C0\u6865","glute bridge"],catalogIds:["Butt_Lift_Bridge","Barbell_Glute_Bridge"],hint:"\u4FA7\u9762\u62CD\u5230\u80A9\u3001\u9ACB\u3001\u819D\u3002\u9ACB\u90E8\u4ECE\u4F4E\u4F4D\u62AC\u8D77\u518D\u56DE\u843D\u3002",demo:!1,emg:!1,mode:"reps"},{id:"crunch",name:"\u5377\u8179",aliases:["\u4EF0\u5367\u5377\u8179","crunches"],catalogIds:["Crunches"],hint:"\u4FA7\u9762\u62CD\u6444\uFF0C\u5148\u5728\u5E73\u8EBA\u8D77\u59CB\u4F4D\u505C\u7559\u534A\u79D2\u3002\u663E\u793A\u80A9\u9ACB\u819D\u5939\u89D2\u76F8\u5BF9\u8D77\u59CB\u7684\u53D8\u5316\u3002",demo:!1,emg:!1,mode:"reps"},{id:"deadlift",name:"\u786C\u62C9",aliases:["\u6760\u94C3\u786C\u62C9","deadlift"],catalogIds:["Barbell_Deadlift"],hint:"\u4FA7\u9762\u5168\u8EAB\uFF0C\u6309\u7AD9\u7ACB\u3001\u5C48\u9ACB\u3001\u518D\u7AD9\u7ACB\u8BA1\u6B21\u3002\u4ECE\u5730\u9762\u5F00\u59CB\u7684\u9996\u6B21\u8D77\u8EAB\u4E0D\u5355\u72EC\u8BA1\u6570\u3002",demo:!1,emg:!1,mode:"reps"},{id:"barRow",name:"\u4FEF\u8EAB\u6760\u94C3\u5212\u8239",aliases:["\u6760\u94C3\u5212\u8239","bent over barbell row"],catalogIds:["Bent_Over_Barbell_Row"],hint:"\u659C\u4FA7\u9762\u62CD\u6444\u3002\u4ECE\u53CC\u81C2\u4E0B\u5782\u5F00\u59CB\uFF0C\u4EE5\u5C48\u8098\u548C\u56DE\u843D\u4E3A\u4E00\u8F6E\u3002",demo:!1,emg:!1,mode:"reps"},{id:"oneRow",name:"\u5355\u81C2\u54D1\u94C3\u5212\u8239",aliases:["\u54D1\u94C3\u5212\u8239","one arm dumbbell row"],catalogIds:["One-Arm_Dumbbell_Row"],hint:"\u53EA\u62CD\u4E00\u4FA7\u7684\u5B8C\u6574\u4E00\u7EC4\u3002\u6309\u6709\u6548\u5E27\u5185\u5C48\u8098\u5E45\u5EA6\u9009\u5B9A\u6D3B\u52A8\u81C2\uFF0C\u4E0D\u8981\u4E2D\u9014\u6362\u624B\u3002",demo:!1,emg:!1,mode:"reps"},{id:"pullup",name:"\u5F15\u4F53\u5411\u4E0A",aliases:["\u6B63\u63E1\u5F15\u4F53","pull-up","pullup"],catalogIds:["Pullups"],hint:"\u4FDD\u7559\u53CC\u81C2\u5168\u7A0B\uFF0C\u76F4\u81C2\u60AC\u5782\u5230\u5C48\u8098\u518D\u8FD4\u56DE\u3002\u53EA\u6309\u8098\u89D2\u8BA1\u6B21\uFF0C\u65E0\u6CD5\u786E\u8BA4\u8FC7\u6760\u3002",demo:!1,emg:!1,mode:"reps"},{id:"benchPress",name:"\u5367\u63A8",aliases:["\u6760\u94C3\u5367\u63A8","\u54D1\u94C3\u5367\u63A8","\u5E73\u677F\u5367\u63A8","bench press"],catalogIds:["Barbell_Bench_Press_-_Medium_Grip","Dumbbell_Bench_Press"],hint:"\u5E73\u51F3\u4FA7\u9762\u6216\u659C\u4FA7\u62CD\u5230\u80A9\u3001\u8098\u3001\u8155\u3002\u6760\u94C3\u6216\u53CC\u54D1\u94C3\u540C\u6B65\uFF0C\u76F4\u81C2\u5F00\u59CB\uFF0C\u4E0B\u653E\u5C48\u8098\u540E\u63A8\u56DE\u3002\u8098\u89D2\u65E0\u6CD5\u5224\u65AD\u89E6\u80F8\u3002",demo:!1,emg:!1,mode:"reps"},{id:"shoulderPress",name:"\u80A9\u4E0A\u63A8\u4E3E",aliases:["\u6760\u94C3\u63A8\u4E3E","\u54D1\u94C3\u63A8\u4E3E","\u7AD9\u59FF\u63A8\u4E3E","\u5750\u59FF\u63A8\u4E3E","\u63A8\u80A9","shoulder press","military press"],catalogIds:["Dumbbell_Shoulder_Press","Barbell_Shoulder_Press","Seated_Barbell_Military_Press","Standing_Military_Press","Seated_Dumbbell_Press","Standing_Dumbbell_Press"],hint:"\u6B63\u9762\u6216\u659C\u524D\u65B9\u62CD\u5230\u5934\u9876\u548C\u53CC\u8155\u3002\u5750\u59FF\u6216\u7AD9\u59FF\uFF0C\u6760\u94C3\u6216\u53CC\u54D1\u94C3\u4ECE\u5C48\u8098\u4F4E\u4F4D\u4E0A\u63A8\u518D\u56DE\u843D\u3002\u4EA4\u66FF\u63A8\u4E3E\u4E0D\u9002\u7528\u3002",demo:!1,emg:!1,mode:"reps"},{id:"latPulldown",name:"\u9AD8\u4F4D\u4E0B\u62C9",aliases:["\u5BBD\u63E1\u9AD8\u4F4D\u4E0B\u62C9","\u7A84\u63E1\u9AD8\u4F4D\u4E0B\u62C9","lat pulldown"],catalogIds:["Wide-Grip_Lat_Pulldown","Close-Grip_Front_Lat_Pulldown"],hint:"\u659C\u524D\u65B9\u62CD\u5230\u80A9\u3001\u8098\u3001\u8155\u3002\u53CC\u624B\u63E1\u7EF3\u7D22\u4E0B\u62C9\u6746\uFF0C\u4ECE\u4E0A\u65B9\u4F38\u81C2\u4F4D\u5C48\u8098\u4E0B\u62C9\u518D\u56DE\u4F4D\u3002\u65E0\u6CD5\u786E\u8BA4\u63E1\u8DDD\u548C\u6746\u7684\u4F4D\u7F6E\u3002",demo:!1,emg:!1,mode:"reps"},{id:"cableRow",name:"\u5750\u59FF\u7EF3\u7D22\u5212\u8239",aliases:["\u5750\u59FF\u5212\u8239","\u5750\u59FF\u62C9\u529B\u5668\u5212\u8239","seated cable row"],catalogIds:["Seated_Cable_Rows"],hint:"\u4FA7\u9762\u6216\u659C\u4FA7\u62CD\u5230\u80A9\u3001\u8098\u3001\u8155\u3002\u53CC\u624B\u4F7F\u7528\u5750\u59FF\u62C9\u529B\u5668\uFF0C\u5411\u524D\u4F38\u81C2\u3001\u5C48\u8098\u540E\u62C9\u3001\u518D\u4F38\u56DE\u3002\u4E0E\u4FEF\u8EAB\u6760\u94C3\u5212\u8239\u5206\u5F00\u8BB0\u5F55\u3002",demo:!1,emg:!1,mode:"reps"},{id:"legExtension",name:"\u5750\u59FF\u817F\u5C48\u4F38",aliases:["\u817F\u5C48\u4F38","\u5668\u68B0\u817F\u5C48\u4F38","\u5750\u59FF\u4F38\u819D","leg extension"],catalogIds:["Leg_Extensions"],hint:"\u4FA7\u9762\u62CD\u5230\u9ACB\u3001\u819D\u3001\u8E1D\u3002\u5750\u59FF\u4F7F\u7528\u817F\u5C48\u4F38\u673A\uFF0C\u4ECE\u5C48\u819D\u4F4E\u4F4D\u53CC\u817F\u540C\u6B65\u4F38\u819D\u518D\u56DE\u843D\u3002\u5355\u817F\u4EA4\u66FF\u4E0D\u9002\u7528\u3002",demo:!1,emg:!1,mode:"reps"},{id:"legCurl",name:"\u817F\u5F2F\u4E3E",aliases:["\u5750\u59FF\u817F\u5F2F\u4E3E","\u4FEF\u5367\u817F\u5F2F\u4E3E","leg curl"],catalogIds:["Seated_Leg_Curl","Lying_Leg_Curls"],hint:"\u4FA7\u9762\u62CD\u5230\u9ACB\u3001\u819D\u3001\u8E1D\u3002\u7528\u5750\u59FF\u6216\u4FEF\u5367\u817F\u5F2F\u4E3E\u673A\uFF0C\u53CC\u817F\u4ECE\u63A5\u8FD1\u4F38\u76F4\u5F00\u59CB\u5C48\u819D\u518D\u4F38\u56DE\u3002\u7AD9\u59FF\u5355\u817F\u4E0D\u9002\u7528\u3002",demo:!1,emg:!1,mode:"reps"},{id:"dip",name:"\u53CC\u6760\u81C2\u5C48\u4F38",aliases:["\u81C2\u5C48\u4F38","parallel bar dip","dips"],catalogIds:["Parallel_Bar_Dip","Dips_-_Chest_Version","Dips_-_Triceps_Version"],hint:"\u4ECE\u4FA7\u9762\u62CD\u6E05\u80A9\u3001\u8098\u3001\u8155\u548C\u9ACB\u3002\u53CC\u624B\u6491\u6760\uFF0C\u4F38\u81C2\u652F\u6491\u540E\u5C48\u8098\u4E0B\u6C89\uFF0C\u518D\u56DE\u5230\u652F\u6491\u4F4D\u3002\u4E0D\u80FD\u786E\u8BA4\u624B\u90E8\u53D7\u529B\u3002",demo:!1,emg:!1,mode:"reps"},{id:"jumpingJack",name:"\u5F00\u5408\u8DF3",aliases:["\u5F00\u5408\u8FD0\u52A8","\u8DF3\u8DC3\u5F00\u5408","jumping jack","jumping jacks"],catalogIds:["Jumping_Jacks"],hint:"\u6B63\u9762\u62CD\u5230\u53CC\u8098\u548C\u53CC\u8E1D\u3002\u5E76\u811A\u5782\u81C2\u5F00\u59CB\uFF0C\u5206\u817F\u65F6\u53CC\u81C2\u540C\u6B65\u62AC\u9AD8\uFF0C\u518D\u5E76\u811A\u843D\u81C2\u3002\u53EA\u770B\u5F00\u5408\uFF0C\u4E0D\u5224\u65AD\u817E\u7A7A\u3002",demo:!1,emg:!1,mode:"reps"},{id:"lyingLegRaise",name:"\u4EF0\u5367\u4E3E\u817F",aliases:["\u4EF0\u5367\u62AC\u817F","\u5E73\u51F3\u4E3E\u817F","lying leg raise","flat bench lying leg raise"],catalogIds:["Flat_Bench_Lying_Leg_Raise"],hint:"\u4FA7\u9762\u5E73\u62CD\uFF0C\u8EAF\u5E72\u5E73\u8EBA\uFF0C\u80A9\u3001\u9ACB\u3001\u819D\u3001\u8E1D\u6301\u7EED\u5165\u955C\u3002\u53CC\u817F\u4ECE\u4F4E\u4F4D\u540C\u65F6\u62AC\u8D77\uFF0C\u518D\u56DE\u5230\u4F4E\u4F4D\u3002\u7AD9\u59FF\u548C\u60AC\u5782\u4E0D\u9002\u7528\u3002",demo:!1,emg:!1,mode:"reps"},{id:"legPress",name:"\u817F\u4E3E\u673A",aliases:["\u817F\u4E3E","leg press","narrow stance leg press"],catalogIds:["Leg_Press","Narrow_Stance_Leg_Press"],hint:"\u4FA7\u9762\u62CD\u6E05\u9ACB\u3001\u819D\u3001\u8E1D\u3002\u5750\u59FF\u6216\u659C\u8EBA\u8E6C\u677F\uFF0C\u4ECE\u53CC\u817F\u63A5\u8FD1\u4F38\u5C55\u5F00\u59CB\uFF0C\u5C48\u819D\u540E\u518D\u8E6C\u56DE\u3002\u4E0D\u4F30\u8BA1\u5668\u68B0\u8D1F\u91CD\u3002",demo:!1,emg:!1,mode:"reps"},{id:"hipThrust",name:"\u6760\u94C3\u81C0\u63A8",aliases:["\u81C0\u63A8","\u8D1F\u91CD\u81C0\u63A8","hip thrust","barbell hip thrust"],catalogIds:["Barbell_Hip_Thrust"],hint:"\u4FA7\u9762\u62CD\u6E05\u80A9\u3001\u9ACB\u3001\u819D\u3002\u4E0A\u80CC\u9760\u51F3\uFF0C\u4ECE\u9ACB\u4F4E\u4F4D\u62AC\u81F3\u8EAF\u5E72\u548C\u5927\u817F\u63A5\u8FD1\u4E00\u7EBF\uFF0C\u518D\u4E0B\u653E\u3002\u4E0D\u9A8C\u8BC1\u6760\u94C3\u63A5\u89E6\u70B9\u3002",demo:!1,emg:!1,mode:"reps"},{id:"pushdown",name:"\u7EF3\u7D22\u4E0B\u538B",aliases:["\u4E0B\u538B","triceps pushdown","triceps pushdown rope attachment","reverse grip triceps pushdown"],catalogIds:["Triceps_Pushdown","Triceps_Pushdown_-_Rope_Attachment","Triceps_Pushdown_-_V-Bar_Attachment","Reverse_Grip_Triceps_Pushdown"],hint:"\u4FA7\u9762\u62CD\u6E05\u80A9\u3001\u8098\u3001\u8155\uFF0C\u53CC\u81C2\u540C\u6B65\u3002\u4E0A\u81C2\u9760\u8FD1\u8EAF\u5E72\uFF0C\u4ECE\u5C48\u8098\u4F4D\u4E0B\u538B\u81F3\u4F38\u81C2\u518D\u56DE\u4F4D\u3002\u4E0D\u533A\u5206\u7EF3\u5934\u548C\u76F4\u6746\u3002",demo:!1,emg:!1,mode:"reps"},{id:"plank",name:"\u5E73\u677F\u652F\u6491",aliases:["\u524D\u81C2\u5E73\u677F","plank"],catalogIds:["Plank"],hint:"\u6B63\u4FA7\u9762\u5E73\u62CD\u5168\u8EAB\uFF0C\u6309\u80A9\u9ACB\u8E1D\u8FD1\u76F4\u7EBF\u4E14\u63A5\u8FD1\u6C34\u5E73\u7684\u53EF\u89C1\u65F6\u95F4\u7D2F\u8BA1\u3002",demo:!1,emg:!1,mode:"hold"},{id:"wallSit",name:"\u9760\u5899\u9759\u8E72",aliases:["\u9759\u8E72","wall sit"],catalogIds:[],hint:"\u4FA7\u9762\u5E73\u62CD\uFF0C\u6309\u5C48\u819D\u3001\u8EAF\u5E72\u548C\u5927\u817F\u65B9\u5411\u4F30\u8BA1\u4FDD\u6301\u65F6\u957F\uFF0C\u65E0\u6CD5\u786E\u8BA4\u63A5\u89E6\u5899\u9762\u3002",demo:!1,emg:!1,mode:"hold"},{id:"quadStretch",name:"\u7AD9\u59FF\u80A1\u56DB\u5934\u808C\u62C9\u4F38",aliases:["\u7AD9\u59FF\u5927\u817F\u524D\u4FA7\u62C9\u4F38","\u7AD9\u7ACB\u62C9\u811A\u80CC","standing quad stretch","standing quadriceps stretch"],catalogIds:[],hint:"\u4FA7\u9762\u6216\u659C\u4FA7\u9762\u62CD\u5230\u80A9\u3001\u9ACB\u3001\u819D\u3001\u8E1D\u548C\u540C\u4FA7\u624B\u8155\u3002\u6309\u76F4\u7ACB\u5C48\u819D\u3001\u540C\u4FA7\u624B\u9760\u8FD1\u8E1D\u90E8\u8BA1\u65F6\uFF0C\u6392\u9664\u4FA7\u5367\u4E0E\u811A\u642D\u51F3\u53D8\u5F0F\u3002",demo:!1,emg:!1,mode:"hold",category:"stretching",equipment:"body only"},{id:"hamstringStretch",name:"\u4EF0\u5367\u5355\u817F\u62AC\u9AD8\u4FDD\u6301",aliases:["\u4EF0\u5367\u5927\u817F\u540E\u4FA7\u62C9\u4F38","\u4EF0\u5367\u8158\u7EF3\u808C\u62C9\u4F38","\u4EF0\u5367\u76F4\u817F\u62AC\u9AD8\u4FDD\u6301","leg-up hamstring stretch","supine hamstring stretch"],catalogIds:["Leg-Up_Hamstring_Stretch"],hint:"\u4FA7\u9762\u62CD\u5230\u80A9\u3001\u9ACB\u53CA\u53CC\u817F\u3002\u6309\u4EF0\u5367\u4E00\u817F\u4F38\u819D\u5411\u4E0A\u3001\u53E6\u4E00\u811A\u4F4E\u4F4D\u7684\u59FF\u52BF\u8BA1\u65F6\u3002\u6392\u9664\u91CD\u590D\u62AC\u817F\u3001\u5750\u59FF\u524D\u5C48\u53CA\u53CC\u817F\u62AC\u9AD8\u3002",demo:!1,emg:!1,mode:"hold",category:"stretching",equipment:"body only"},{id:"shoulderStretch",name:"\u6A2A\u8DE8\u80F8\u524D\u80A9\u540E\u4FA7\u62C9\u4F38",aliases:["\u6A2A\u81C2\u62C9\u80A9","\u80A9\u540E\u4FA7\u62C9\u4F38","\u80A9\u90E8\u6A2A\u62C9","cross-body shoulder stretch","cross-arm stretch"],catalogIds:["Shoulder_Stretch"],hint:"\u6B63\u9762\u62CD\u6E05\u53CC\u80A9\u548C\u6A2A\u8FC7\u80F8\u524D\u4E00\u4FA7\u7684\u8098\u3001\u8155\u3002\u6309\u624B\u81C2\u8DE8\u5411\u5BF9\u4FA7\u80A9\u7684\u59FF\u52BF\u8BA1\u65F6\uFF0C\u6392\u9664\u80F8\u524D\u62B1\u81C2\u4E0E\u666E\u901A\u524D\u5E73\u4E3E\u3002",demo:!1,emg:!1,mode:"hold",category:"stretching",equipment:"body only"},{id:"childPose",name:"\u5A74\u513F\u5F0F\u4FDD\u6301",aliases:["\u5A74\u513F\u5F0F","\u8DEA\u59FF\u524D\u4F38","child's pose","child pose","balasana"],catalogIds:["Childs_Pose"],hint:"\u4FA7\u9762\u62CD\u5168\u80A9\u3001\u9ACB\u3001\u819D\u3001\u8E1D\u548C\u524D\u4F38\u7684\u624B\u8155\u3002\u6309\u8DEA\u5750\u540E\u79FB\u3001\u8EAF\u5E72\u524D\u4FEF\u548C\u624B\u81C2\u524D\u4F38\u8BA1\u65F6\uFF0C\u6392\u9664\u56DB\u70B9\u8DEA\u59FF\u4E0E\u53CC\u81C2\u540E\u653E\u53D8\u5F0F\u3002",demo:!1,emg:!1,mode:"hold",category:"stretching",equipment:"body only"},{id:"legSwing",name:"\u6276\u7269\u5355\u817F\u524D\u540E\u6446\u52A8",aliases:["\u524D\u540E\u6446\u817F","\u6276\u7269\u6446\u817F","\u5355\u817F\u524D\u540E\u6446","front leg swings","front leg raises","forward and backward leg swing"],catalogIds:["Front_Leg_Raises"],hint:"\u659C\u4FA7\u9762\u62CD\u5230\u53CC\u9ACB\u3001\u53CC\u819D\u3001\u53CC\u8E1D\u548C\u8EAF\u5E72\u3002\u5355\u817F\u4ECE\u8FD1\u76F4\u7ACB\u6216\u540E\u6446\u4F4D\u524D\u6446\u518D\u6446\u81F3\u8EAB\u540E\u8BB0\u4E00\u6B21\u3002\u6392\u9664\u4FA7\u6446\u3001\u539F\u5730\u62AC\u819D\u548C\u524D\u8E22\uFF0C\u753B\u9762\u4E0D\u80FD\u786E\u8BA4\u624B\u662F\u5426\u6276\u7A33\u3002",demo:!1,emg:!1,mode:"reps",category:"stretching",equipment:"body only"}];var Ig={chest:["\u80F8\u5927\u808C",[142,144,146,364,366],"\u89C2\u5BDF\u4E0A\u81C2\u4E0E\u8EAF\u5E72\u7684\u76F8\u5BF9\u8FD0\u52A8\u3002"],tri:["\u80B1\u4E09\u5934\u808C",[202,204,206],"\u8098\u5173\u8282\u4F38\u5C55\u76F8\u5173\u808C\u7FA4\u3002"],front:["\u4E09\u89D2\u808C\u524D\u675F",[180],"\u53C2\u4E0E\u80A9\u90E8\u8FD0\u52A8\u3002"],lateral:["\u4E09\u89D2\u808C\u4E2D\u675F",[182],"\u53C2\u4E0E\u4E0A\u81C2\u5916\u5C55\u3002"],serratus:["\u524D\u952F\u808C",[140],"\u53C2\u4E0E\u80A9\u80DB\u9AA8\u7684\u63A7\u5236\u3002"],abs:["\u8179\u76F4\u808C",[128],"\u89C2\u5BDF\u8EAF\u5E72\u5C48\u66F2\u6216\u4FDD\u6301\u3002"],oblique:["\u8179\u659C\u808C",[130,132,368,378],"\u53C2\u4E0E\u8EAF\u5E72\u7684\u65CB\u8F6C\u4E0E\u7A33\u5B9A\u3002"],flex:["\u9AC2\u8170\u808C",[252,254],"\u89C2\u5BDF\u5927\u817F\u9760\u8FD1\u8EAF\u5E72\u7684\u9636\u6BB5\u3002"],glutes:["\u81C0\u5927\u808C",[240,350],"\u53C2\u4E0E\u9ACB\u5173\u8282\u4F38\u5C55\u3002"],medius:["\u81C0\u4E2D\u808C",[242,346],"\u53C2\u4E0E\u9ACB\u5916\u5C55\u548C\u9AA8\u76C6\u63A7\u5236\u3002"],adductors:["\u5927\u6536\u808C",[270],"\u53C2\u4E0E\u9ACB\u5185\u6536\u3002"],ham:["\u8158\u7EF3\u808C\u7FA4",[276,280,282],"\u53C2\u4E0E\u4F38\u9ACB\u548C\u5C48\u819D\u3002"],kneeFlexors:["\u8158\u7EF3\u808C\u7FA4",[276,278,280,282],"\u53C2\u4E0E\u5C48\u819D\u3002"],rectus:["\u80A1\u76F4\u808C",[258,340],"\u53C2\u4E0E\u819D\u5173\u8282\u4F38\u5C55\u3002"],quad:["\u80A1\u5E7F\u808C\u7FA4",[260,262,264,342,344],"\u53C2\u4E0E\u819D\u5173\u8282\u4F38\u5C55\u3002"],spine:["\u7AD6\u810A\u808C",[158],"\u53C2\u4E0E\u8EAF\u5E72\u7684\u59FF\u6001\u7EF4\u6301\u3002"],lats:["\u80CC\u9614\u808C",[138,372],"\u53C2\u4E0E\u80A9\u5173\u8282\u4F38\u5C55\u548C\u5185\u6536\u3002"],traps:["\u659C\u65B9\u808C\u4E2D\u675F\u4E0E\u83F1\u5F62\u808C",[150,154,356,360],"\u53C2\u4E0E\u80A9\u80DB\u9AA8\u5411\u540E\u8FD0\u52A8\u3002"],rear:["\u4E09\u89D2\u808C\u540E\u675F",[184],"\u53C2\u4E0E\u4E0A\u81C2\u5411\u540E\u8FD0\u52A8\u3002"],biceps:["\u80B1\u4E8C\u5934\u808C\u4E0E\u80B1\u808C",[194,196,200],"\u53C2\u4E0E\u5C48\u8098\u3002"]};function At(i,e,t){return[i,e,t].flatMap((n,s)=>n.map(r=>{let[o,a,c]=Ig[r];return{name:o,role:["\u4E3B\u529B","\u534F\u540C","\u7A33\u5B9A"][s],note:c,cells:a.flatMap(l=>[l,l+1])}}))}var kn=[11,13,15],Ws=[11,23,25],sa=[23,25,27],_d=At(["chest","tri"],["front","serratus"],["abs"]),yc=At(["lats","traps"],["biceps","rear"],["spine"]),Pg=["\u652F\u6491","\u4E0B\u653E","\u4F4E\u70B9","\u63A8\u8D77"],xd=["\u4E0B\u5782","\u62C9\u8D77","\u9AD8\u70B9","\u56DE\u843D"],yd=["\u8C03\u6574","\u4FDD\u6301"],Lg={pushup:[kn,30,70,Pg,"\u8098\u5173\u8282\u5C48\u66F2",_d],tyson:[kn,33,68,["\u540E\u5750","\u524D\u79FB\u5C48\u8098","\u4F4E\u70B9","\u56DE\u63A8"],"\u8098\u5173\u8282\u5C48\u66F2",_d],climber:[Ws,31,58,["\u652F\u6491","\u6536\u819D","\u63D0\u819D\u9AD8\u70B9","\u4F38\u56DE"],"\u8F83\u5927\u4FA7\u5C48\u9ACB\u89D2",At(["flex"],["abs","oblique"],["serratus"])],bridge:[Ws,143,158,["\u4F4E\u4F4D","\u62AC\u9ACB","\u9AD8\u70B9","\u56DE\u843D"],"\u80A9\u9ACB\u819D\u5939\u89D2",At(["glutes"],["ham"],["abs"])],crunch:[Ws,6,14,["\u5E73\u8EBA","\u5377\u8D77","\u9AD8\u70B9","\u56DE\u843D"],"\u76F8\u5BF9\u5C48\u9ACB\u53D8\u5316",At(["abs"],["oblique"],[])],deadlift:[Ws,25,56,["\u7AD9\u7ACB","\u5C48\u9ACB","\u4F4E\u70B9","\u4F38\u9ACB"],"\u9ACB\u5173\u8282\u5C48\u66F2",At(["glutes","ham"],["quad"],["spine"])],barRow:[kn,36,69,xd,"\u8098\u5173\u8282\u5C48\u66F2",yc],oneRow:[kn,36,69,xd,"\u6D3B\u52A8\u81C2\u5C48\u8098",yc],pullup:[kn,32,83,["\u60AC\u5782","\u4E0A\u62C9","\u9AD8\u70B9","\u4E0B\u964D"],"\u8098\u5173\u8282\u5C48\u66F2",At(["lats"],["biceps","traps"],["abs"])],benchPress:[kn,30,68,["\u4E0A\u4F4D","\u4E0B\u653E","\u4F4E\u70B9","\u63A8\u56DE"],"\u8098\u5173\u8282\u5C48\u66F2",At(["chest","tri"],["front"],["traps"])],shoulderPress:[kn,115,150,["\u4F4E\u4F4D","\u4E0A\u63A8","\u9AD8\u70B9","\u56DE\u843D"],"\u80A9\u8098\u8155\u5939\u89D2",At(["front","lateral","tri"],["serratus"],["abs"])],latPulldown:[kn,38,75,["\u4E0A\u4F4D","\u4E0B\u62C9","\u4F4E\u70B9","\u4F38\u56DE"],"\u8098\u5173\u8282\u5C48\u66F2",At(["lats"],["biceps","traps"],["abs"])],cableRow:[kn,35,70,["\u524D\u4F38","\u540E\u62C9","\u8FD1\u7AEF","\u4F38\u56DE"],"\u8098\u5173\u8282\u5C48\u66F2",yc],legExtension:[sa,115,150,["\u5C48\u819D","\u4F38\u819D","\u9AD8\u70B9","\u56DE\u843D"],"\u9ACB\u819D\u8E1D\u5939\u89D2",At(["quad","rectus"],[],[])],legCurl:[sa,32,65,["\u4F38\u817F","\u5C48\u819D","\u5C48\u819D\u5CF0\u503C","\u4F38\u56DE"],"\u819D\u5173\u8282\u5C48\u66F2",At(["kneeFlexors"],[],[])],dip:[kn,34,68,["\u652F\u6491","\u4E0B\u6C89","\u4F4E\u70B9","\u6491\u8D77"],"\u8098\u5173\u8282\u5C48\u66F2",At(["tri","chest"],["front"],["serratus"])],jumpingJack:[[23,11,13],38,108,["\u5E76\u811A","\u6253\u5F00","\u6253\u5F00\u9AD8\u70B9","\u5408\u62E2"],"\u53CC\u4FA7\u4E0A\u81C2\u62AC\u8D77\u89D2\u5747\u503C",At(["lateral","medius"],["adductors","quad"],["abs"])],lyingLegRaise:[Ws,30,58,["\u4F4E\u4F4D","\u62AC\u817F","\u9AD8\u70B9","\u4E0B\u653E"],"\u9ACB\u5173\u8282\u5C48\u66F2",At(["flex"],["rectus"],["abs","oblique"])],legPress:[sa,36,72,["\u4F38\u817F","\u5C48\u819D","\u4F4E\u70B9","\u8E6C\u56DE"],"\u819D\u5173\u8282\u5C48\u66F2",At(["quad","glutes"],["rectus","ham"],[])],hipThrust:[Ws,136,156,["\u4F4E\u4F4D","\u62AC\u9ACB","\u9AD8\u70B9","\u4E0B\u653E"],"\u80A9\u9ACB\u819D\u5939\u89D2",At(["glutes"],["ham"],["abs","medius"])],pushdown:[kn,119,150,["\u5C48\u8098","\u4E0B\u538B","\u4F38\u81C2","\u56DE\u4F4D"],"\u80A9\u8098\u8155\u5939\u89D2",At(["tri"],[],["abs"])],plank:[[11,23,27],null,null,yd,"\u80A9\u9ACB\u8E1D\u5939\u89D2",At([],["serratus"],["abs","oblique","glutes"])],wallSit:[sa,null,null,yd,"\u819D\u5173\u8282\u5C48\u66F2",At(["quad"],["glutes"],["abs"])]},Xs={...ls},vc={...dd};for(let[i,[e,t,n,s,r,o]]of Object.entries(Lg)){let{name:a,hint:c,mode:l}=Cn.find(u=>u.id===i);Xs[i]={ids:e,rest:t,target:n,phases:s,mode:l};let h=s.map(u=>u+" \xB7 "+c);vc[i]={title:a,joint:r,muscles:o,tips:h,experimental:!0}}function Mc(i){return["raise","bridge","plank","shoulderPress","legExtension","jumpingJack","hipThrust","pushdown"].includes(i)}function vd(i){let e=i.map(t=>{let n=t.filter(Boolean).map(s=>s.angle).sort((s,r)=>s-r);return n.length<Math.max(4,.5*t.length)?-1:n[Math.floor((n.length-1)*.95)]-n[Math.floor((n.length-1)*.05)]});return e.every(t=>t<10)?-1:e[0]>=e[1]?0:1}function qr(i,e,t,n){let s=i?.w?.[e+n],r=i?.w?.[t+n];if(!s||!r||[e,t].some(c=>Math.min(i.w[c+n]?.visibility??0,i.p?.[c+n]?.visibility??1)<.45))return null;let o=Math.hypot(s.x-r.x,s.z-r.z),a=Math.abs(s.y-r.y);return Math.hypot(o,a)>.025?Math.atan2(a,o)*180/Math.PI:null}var bc={dip:(i,e)=>qr(i,11,23,e)>=35&&i.w[15+e].y>i.w[11+e].y,pushdown:(i,e)=>i.w[13+e].y>i.w[11+e].y,lyingLegRaise:(i,e)=>{let t=qr(i,11,23,e);return t!=null&&t<=30},hipThrust:(i,e)=>{let t=qr(i,11,23,e);return t!=null&&t<=65},legPress:(i,e)=>{let[t,n,s]=[23,25,27].map(o=>i.w[o+e]),r=(o,a)=>Math.hypot(o.x-a.x,o.y-a.y,o.z-a.z);return s.y-t.y<=.35*(r(t,n)+r(n,s))}};function Sc(i,e,t){let n=e.map((r,o)=>r.map((a,c)=>a&&bc[t](i[c],o)?a:null)),s=r=>r.reduce((o,a)=>o+(a?.quality||0),0);return s(n[0])>=s(n[1])?n[0]:n[1]}function Md(i,e,t){if(!e||!t)return null;let[n,s]=[i.w[27],i.w[28]];if(!n||!s)return null;let r=Math.min(e.quality,t.quality,n.visibility,s.visibility,i.p?.[27]?.visibility??1,i.p?.[28]?.visibility??1),o=Math.abs(i.w[11].x-i.w[12].x),a=Math.abs(n.x-s.x)/o;if(!(r>=.45&&o>.1&&Number.isFinite(a))||n.y<=i.w[23].y||s.y<=i.w[24].y)return null;let{rest:c,target:l}=Xs.jumpingJack;return{angle:(e.angle+t.angle)/2,quality:r,closed:a<=1.05&&Math.max(e.angle,t.angle)<=c,open:a>=1.35&&Math.min(e.angle,t.angle)>=l}}function bd(i,e,t,n){if(!n)return null;let s=e==="plank",r=qr(i,11,s?27:23,t),o=s?0:qr(i,23,25,t);if(r==null||o==null)return null;let a=s?r<=25&&n.angle>=153:r>=60&&o<=30&&n.angle>=65&&n.angle<=115;return{...n,ok:a}}function Sd(i,e,t){let n=0,s=0;i.seconds=[],i.continuous=[];for(let r=0;r<t.length;r++){let o=e[r]?.ok===!0;i.phase[r]=o?1:0;let a=t[r]-t[r-1];o&&e[r-1]?.ok===!0&&a>0&&a<=.32?(n+=a,s+=a):s=0,i.seconds.push(+n.toFixed(4)),i.continuous.push(+s.toFixed(4))}return i}function cn(i,e,t,n){return{name:i,cells:e.flatMap(s=>[s,s+1]),role:t,note:n}}var Yr={squat:{title:"\u81EA\u91CD\u6DF1\u8E72",joint:"\u819D\u5173\u8282\u5C48\u66F2",muscles:[cn("\u80A1\u5E7F\u808C\u7FA4",[260,342,262,344,264],"\u4E3B\u529B","\u4E0B\u8E72\u65F6\u63A7\u5236\u5C48\u819D\u901F\u5EA6\uFF0C\u8D77\u7ACB\u65F6\u4F38\u819D\u3002"),cn("\u81C0\u5927\u808C",[240,350],"\u4E3B\u529B","\u8D77\u7ACB\u65F6\u4F38\u9ACB\uFF0C\u5E26\u52A8\u9AA8\u76C6\u548C\u8EAF\u5E72\u4E0A\u5347\u3002"),cn("\u80A1\u76F4\u808C",[258,340],"\u534F\u540C","\u8DE8\u8FC7\u9ACB\u548C\u819D\u4E24\u5173\u8282\uFF0C\u53C2\u4E0E\u4F38\u819D\u3002"),cn("\u5927\u6536\u808C",[270],"\u534F\u540C","\u9ACB\u90E8\u5F2F\u66F2\u65F6\uFF0C\u540E\u90E8\u808C\u675F\u53EF\u534F\u52A9\u4F38\u9ACB\u3002"),cn("\u81C0\u4E2D\u808C",[242,346],"\u7A33\u5B9A","\u534F\u52A9\u63A7\u5236\u9AA8\u76C6\u4FA7\u503E\u548C\u80A1\u9AA8\u65B9\u5411\u3002"),cn("\u7AD6\u810A\u808C",[158],"\u7A33\u5B9A","\u8EAF\u5E72\u524D\u503E\u65F6\u534F\u52A9\u63A7\u5236\u810A\u67F1\u59FF\u52BF\u3002")],tips:["\u53CC\u811A\u81EA\u7136\u5206\u5F00\uFF0C\u811A\u638C\u8E29\u7A33\uFF0C\u8EAF\u5E72\u4FDD\u6301\u7A33\u5B9A\u3002","\u9ACB\u548C\u819D\u4E00\u8D77\u5F2F\u66F2\uFF0C\u81C0\u90E8\u5411\u540E\u4E0B\u65B9\u79FB\u52A8\u3002","\u5728\u80FD\u63A7\u5236\u7684\u6DF1\u5EA6\u505C\u7A33\uFF0C\u819D\u76D6\u4E0E\u811A\u5C16\u65B9\u5411\u4E00\u81F4\u3002","\u811A\u638C\u63A8\u5730\uFF0C\u4F38\u9ACB\u4F38\u819D\uFF0C\u8BA9\u80A9\u548C\u9ACB\u4E00\u8D77\u4E0A\u5347\u3002"]},curl:{title:"\u53CC\u81C2\u5F2F\u4E3E",joint:"\u8098\u5173\u8282\u5C48\u66F2",muscles:[cn("\u80B1\u4E8C\u5934\u808C",[194,196],"\u4E3B\u529B","\u5C48\u8098\u5E76\u5E2E\u52A9\u524D\u81C2\u65CB\u540E\uFF0C\u4F7F\u638C\u5FC3\u671D\u4E0A\u3002"),cn("\u80B1\u808C",[200],"\u4E3B\u529B","\u4F4D\u4E8E\u80B1\u4E8C\u5934\u808C\u6DF1\u9762\uFF0C\u5F2F\u66F2\u8098\u5173\u8282\u3002"),cn("\u80B1\u6861\u808C",[210],"\u534F\u540C","\u8FD9\u6761\u524D\u81C2\u808C\u8089\u4E5F\u53C2\u4E0E\u5C48\u8098\u3002")],tips:["\u4E0A\u81C2\u81EA\u7136\u5782\u5728\u8EAB\u4FA7\uFF0C\u638C\u5FC3\u671D\u524D\uFF0C\u624B\u8155\u4FDD\u6301\u4E2D\u7ACB\u3002","\u4E0A\u81C2\u9760\u8FD1\u8EAB\u4FA7\uFF0C\u5F2F\u66F2\u53CC\u8098\uFF0C\u5E26\u52A8\u524D\u81C2\u5411\u4E0A\u3002","\u4FDD\u6301\u8EAF\u5E72\u7A33\u5B9A\uFF0C\u68C0\u67E5\u8098\u90E8\u6709\u6CA1\u6709\u660E\u663E\u524D\u79FB\u3002","\u63A7\u5236\u524D\u81C2\u7F13\u6162\u843D\u4E0B\uFF0C\u907F\u514D\u501F\u8EAB\u4F53\u6446\u52A8\u53CD\u5F39\u3002"]},raise:{title:"\u4FA7\u5E73\u4E3E",joint:"\u4E0A\u81C2\u62AC\u8D77\u89D2",muscles:[cn("\u4E09\u89D2\u808C\u4E2D\u675F",[182],"\u4E3B\u529B","\u5C06\u4E0A\u81C2\u5411\u8EAB\u4F53\u4E24\u4FA7\u62AC\u8D77\u3002"),cn("\u5188\u4E0A\u808C",[186],"\u534F\u540C","\u534F\u52A9\u5916\u5C55\u4E0A\u81C2\u5E76\u7A33\u5B9A\u80A9\u5173\u8282\u3002"),cn("\u524D\u952F\u808C",[140],"\u534F\u540C","\u4E0E\u659C\u65B9\u808C\u914D\u5408\uFF0C\u4F7F\u80A9\u80DB\u9AA8\u5411\u4E0A\u65CB\u8F6C\u3002"),cn("\u659C\u65B9\u808C\u4E0A\u3001\u4E0B\u675F",[178,370,376,382,152,362,374,380],"\u534F\u540C","\u62AC\u81C2\u65F6\u914D\u5408\u80A9\u80DB\u9AA8\u4E0A\u65CB\u3002"),cn("\u5176\u4F59\u80A9\u8896\u808C",[188,190,192],"\u7A33\u5B9A","\u5188\u4E0B\u808C\u3001\u5C0F\u5706\u808C\u548C\u80A9\u80DB\u4E0B\u808C\u5171\u540C\u7A33\u5B9A\u80B1\u9AA8\u5934\u3002")],tips:["\u53CC\u81C2\u81EA\u7136\u4E0B\u5782\uFF0C\u8098\u90E8\u5FAE\u5C48\uFF0C\u624B\u8155\u4E0E\u524D\u81C2\u5BF9\u9F50\u3002","\u8EAF\u5E72\u4FDD\u6301\u7A33\u5B9A\uFF0C\u53CC\u8098\u548C\u4E0A\u81C2\u4E00\u8D77\u5411\u4FA7\u65B9\u62AC\u8D77\u3002","\u5728\u8212\u9002\u8303\u56F4\u5185\u63A5\u8FD1\u80A9\u9AD8\uFF0C\u4FDD\u6301\u8098\u90E8\u5FAE\u5C48\u3002","\u6CBF\u539F\u8DEF\u5F84\u6162\u6162\u653E\u4E0B\u53CC\u81C2\uFF0C\u63A7\u5236\u4E0B\u843D\u901F\u5EA6\u3002"]},...vc,free:{title:"\u81EA\u7531\u52A8\u4F5C",joint:"\u819D\u5173\u8282\u5C48\u66F2",muscles:[],tips:Array(4).fill("\u81EA\u7531\u56DE\u653E\u53EA\u8DDF\u8E2A\u819D\u5C48\u66F2\u89D2\u3002\u9009\u62E9\u5BF9\u5E94\u52A8\u4F5C\u53EF\u67E5\u770B\u808C\u8089\u793A\u610F\u548C\u8BA1\u6B21\u3002")}},zn={squat:{ids:[23,25,27],rest:26,target:60,phases:["\u7AD9\u7ACB","\u4E0B\u8E72","\u8E72\u5E95","\u8D77\u7ACB"]},curl:{ids:[11,13,15],rest:34,target:75,phases:["\u51C6\u5907","\u5F2F\u4E3E","\u9876\u70B9","\u653E\u4E0B"]},raise:{ids:[23,11,13],rest:28,target:55,phases:["\u51C6\u5907","\u4FA7\u4E3E","\u9876\u70B9","\u653E\u4E0B"]},...Xs,free:{ids:[23,25,27],phases:Array(4).fill("\u81EA\u7531\u52A8\u4F5C")}},Td=(i,e,t)=>Math.max(e,Math.min(t,i)),Mn={angle:null,quality:0},ra=(i,e)=>[i.x-e.x,i.y-e.y,i.z-e.z];function qs(i,e,t,n){let s=e.map(_=>i?.w?.[_+t]);if(s.some(_=>!_||![_.x,_.y,_.z].every(Number.isFinite)))return null;let r=Math.min(...s.map((_,p)=>{let m=i.p?.[e[p]+t];return Math.min(m?.visibility??1,_.visibility??m?.visibility??0)}));if(!Number.isFinite(r)||r<.45)return null;let[o,a,c]=s,l=ra(o,a),h=ra(c,a),u=Math.hypot(...l),d=Math.hypot(...h);if(u<.025||d<.025)return null;let f=l[0]*h[0]+l[1]*h[1]+l[2]*h[2],g=Math.acos(Td(f/(u*d),-1,1))*180/Math.PI;return{angle:n?g:180-g,quality:Math.min(r,1)}}function wd(i,e,t){let n=qs(i,e,0,t),s=qs(i,e,1,t);if(!n&&!s)return Mn;if(!n||!s){let a=n||s;return{angle:a.angle,quality:.72*a.quality}}let r=Math.abs(n.angle-s.angle);if(r>40){if(Math.abs(n.quality-s.quality)<.18)return Mn;let a=n.quality>s.quality?n:s;return{angle:a.angle,quality:.65*a.quality}}let o=n.quality+s.quality;return{angle:(n.angle*n.quality+s.angle*s.quality)/o,quality:o/2*(1-Math.max(0,r-12)/80)}}function Dg(i,e,t){let[n,s,r]=[i[t-1],i[t],i[t+1]];if(![n,s,r].every(Number.isFinite)||e[t+1]-e[t-1]>.28)return s;let o=Td(s,Math.min(n,r),Math.max(n,r));return Math.abs(s-o)>18?o:s}function Yt(i,e="free",t=null){if(Object.hasOwn(ls,e))return gd(i,e);Object.hasOwn(zn,e)||(e="free");let{ids:n,phases:s}=zn[e],r=i.map(l=>l?.t),o=Mc(e),a=()=>[0,1].map(l=>i.map(h=>qs(h,n,l,o)));if(e==="jumpingJack"){let[l,h]=a(),u=i.map((d,f)=>Md(d,l[f],h[f])||Mn);return Hi(u,r,zn[e],null,d=>u[d].closed,d=>u[d].open)}if(e==="lyingLegRaise"){let l=a(),h=l.map((g,_)=>g.map((p,m)=>{if(!p)return null;let b=i[m],y=qs(b,[23,25,27],_,!0);if(!y)return null;let[x,w,T]=[23,25,27].map(R=>b.w[R+_]),A=Math.hypot(...ra(w,x))+Math.hypot(...ra(T,w));return{angle:p.angle,quality:Math.min(p.quality,y.quality),raised:y.angle>=140&&x.y-T.y>=.3*A}})),u=Sc(i,h,e).map(g=>g||Mn),d=g=>l.every(_=>!_[g]||_[g].angle<=40),f=g=>l.every(_=>!_[g]||_[g].angle>=45)&&h.every(_=>!_[g]||_[g].raised);return Hi(u,r,zn[e],null,d,f)}if(Object.hasOwn(bc,e)){let l=Sc(i,a(),e).map(h=>h||Mn);return Hi(l,r,zn[e])}if(e==="climber"){let l=a().map(u=>Hi(u.map(d=>d||Mn),r,zn[e])),h={angle:[],quality:[],phase:[],reps:[],phases:s.slice(),legs:l.map(u=>u.reps)};for(let u=0;u<r.length;u++){let d=(l[1].angle[u]??-1)>(l[0].angle[u]??-1)?1:0;for(let f of["angle","quality","phase"])h[f].push(l[d][f][u]);h.reps.push(l[0].reps[u]+l[1].reps[u])}return h}if(zn[e].mode==="hold"){let l=i.map(h=>[0,1].map(u=>bd(h,e,u,qs(h,n,u,o))).filter(Boolean).sort((u,d)=>d.quality-u.quality)[0]||Mn);return Sd({angle:l.map(h=>h.angle==null?null:+h.angle.toFixed(1)),quality:l.map(h=>h.quality),phase:[],reps:[],phases:s.slice()},l,r)}if(e==="oneRow"){let l=a(),h=vd(l),u=i.map((d,f)=>l[h]?.[f]||Mn);return{...Hi(u,r,zn[e]),activeSide:["\u5DE6","\u53F3"][h]||""}}let c=i.map(l=>wd(l,n,o));if(e==="crunch"){let l=c.filter((u,d)=>u.angle!=null&&r[d]-r[0]<=.4).map(u=>u.angle).sort((u,d)=>u-d),h=l[Math.floor(l.length/2)];c=c.map(u=>u.angle==null||l.length<2?Mn:{...u,angle:Math.max(0,u.angle-h)})}if(e==="tyson"){let l=i.map(h=>wd(h,[11,23,25],!1));return c=c.map((h,u)=>l[u].angle==null?Mn:h),Hi(c,r,zn[e],null,h=>l[h].angle>=45,h=>l[h].angle<45)}return Hi(c,r,zn[e],t)}function Ed(i,e,t,n=null){let s=zn[e],r=Mc(e);if(!s?.ids||![0,1].includes(t))throw Error("Unsupported side observation");let o=i.map((a,c)=>{if(n?.[c])return Mn;let l=e==="lyingLegRaise"?[...s.ids,27]:s.ids;return a?.p&&!l.every(h=>{let u=a.p[h+t];return u&&u.x>=0&&u.x<=1&&u.y>=0&&u.y<=1&&u.visibility>=.45})?Mn:qs(a,s.ids,t,r)||Mn});return Hi(o,i.map(a=>a?.t),s)}function Hi(i,e,t,n=null,s=()=>!0,r=()=>!0){let{rest:o,target:a,phases:c}=t,l=i.map(M=>M.angle),h=i.map(M=>Math.round(M.quality*1e3)/1e3),u=n??l.map((M,v)=>M===null?null:Math.round(Dg(l,e,v)*10)/10),d=Array(i.length).fill(0),f=Array(i.length).fill(0),g={angle:u,phase:d,reps:f,quality:h,phases:c.slice()};if(a==null)return g;let _=!1,p=!1,m=0,b=0,y=-1/0,x=0,w=0,T=0,A=0;function R(M){if(!(!p||A<2)){for(let v=T;v>=0&&e[v]>=x&&u[v]>=w-5;v--)d[v]=2;for(let v=T+1;v<M&&u[v]>=w-5;v++)d[v]=2}}for(let M=0;M<u.length;++M){let v=u[M],C=e[M];(C-y>.32||C<=y||!Number.isFinite(C))&&(R(M),_=p=!1,b=0),v!==null&&Number.isFinite(C)&&(y=C,v<=o&&s(M)?(R(M),p&&_&&A>=2&&C-x>=.3&&m++,b=0,p=!1,_=!0):(p||v>=o+5)&&(p||(x=C,w=v,T=M,A=0,p=!0),v>w&&(w=v,T=M),v>=a&&r(M)&&A++,v<=w-8?b=3:w>=a&&(b===2||C-e[T]>=.07)?b=2:b=1)),d[M]=b,f[M]=m}return R(u.length),g}var Ad={squat:{rest:26,target:60},curl:{rest:34,target:75},raise:{rest:28,target:55}},wc=Object.freeze([...Object.keys(Ad),"pushup","tyson","climber","bridge","crunch","deadlift","barRow","oneRow","pullup","benchPress","shoulderPress","latPulldown","cableRow","legExtension","legCurl","dip","legPress","hipThrust","pushdown"]);function Ng(i,e,t){let n=i.map(o=>({t:o.t,p:o.p,w:o.w?.map((a,c)=>c%2===t?null:a)})),{angle:s,quality:r}=Yt(n,e);return{side:t,angle:s,score:r.reduce((o,a)=>o+a,0),hips:e==="tyson"?Yt(n,"deadlift").angle:null}}function Ug(i,e){let t=i.angle.filter(Number.isFinite).sort((h,u)=>h-u);if(t.length<8)return null;let n=h=>t[Math.round((t.length-1)*h)],s=n(.1),r=n(.9),o=r-s,{rest:a,target:c}=Ad[e]??Xs[e],l=c-a;return o<.8*l||r<c-.5*l||s>a+(e==="climber"?1.5:.6)*l?null:{low:s+.3*o,high:r-.3*o}}function Fg(i,e,t){if(!t)return[];let{angle:n,hips:s,side:r}=e,o=[],a=-1,c=-1,l=0,h=0,u=-1/0;for(let d=0;d<i.length;d++){let f=i[d].t,g=n[d];if(f-u>.32&&(a=c=-1,l=h=0),!Number.isFinite(g)){l=h=0;continue}u=f;let _=g<=t.low&&(!s||s[d]>=45),p=g>=t.high&&(!s||Number.isFinite(s[d])&&s[d]<45);l=_?l+1:0,h=p?h+1:0,l>=2?(a>=0&&c>=0&&f-i[a].t>=.3&&o.push({side:r,peak:c,end:d}),a=d,c=-1):a>=0&&h>=2&&(c<0||g>n[c])&&(c=d)}return o}function Og(i){let e=1/0,t=-1/0,n=0;for(let s of i.angle)Number.isFinite(s)&&(e=Math.min(e,s),t=Math.max(t,s),n++);return n>=2&&t-e<=3}function Bg(i,e,t){let n=[0,1].map(c=>Ng(i,e,c));if(t.reps.at(-1)>0&&n.every(Og))return{events:[],side:"\u53CC\u4FA7"};let s=n.map(c=>Ug(c,e)),r=c=>Fg(i,n[c],s[c]);if(e==="climber"){if(!s.every(Boolean))return null;let c=[r(0),r(1)].flat().filter(({side:h,peak:u})=>{let d=n[1-h].angle[u];return Number.isFinite(d)&&d<s[1-h].high}).sort((h,u)=>h.end-u.end);if(new Set(c.map(h=>h.side)).size<2)return null;let l=[];for(let h of c){let u=l.at(-1);u&&(u.end===h.end||u.side===h.side)||l.push(h)}return{events:l.map(h=>h.end),side:"\u53CC\u4FA7",skipped:c.length-l.length}}let o=e==="oneRow"?["\u5DE6","\u53F3"].indexOf(t.activeSide):n[0].score>=n[1].score?0:1;if(o<0)return null;let a=r(o).map(c=>c.end);return a.length>=2?{events:a,side:["\u5DE6","\u53F3"][o]}:null}function Rd(i,e,t=Yt(i,e)){let n=t.reps,s=!t.seconds&&t.angle.some(Number.isFinite)?n.at(-1):null,r=i.every(({t:u},d)=>Number.isFinite(u)&&u>=0&&(!d||u>i[d-1].t)),o=s!=null&&r&&wc.includes(e)?Bg(i,e,t):null;if(!o){let u=[];for(let d=0;d<n.length;d++)for(let f=n[d-1]??0;f<n[d];f++)u.push(d);return{baseline:s,enhanced:s,reps:n.slice(),events:u,method:"baseline",side:"",skipped:0}}let{events:a,side:c}=o,l=0,h=i.map((u,d)=>{for(;a[l]===d;)l++;return l});return{baseline:s,enhanced:l,reps:h,events:a,method:"adaptive",side:c,skipped:o.skipped??0}}var oa={squat:{ids:[23,25,27],turn:"\u8E72\u5E95",joint:"\u819D\u5C48\u66F2",floor:50,tilt:!0,cue:"\u5BF9\u7167\u4E24\u6B21\u8E72\u5E95\u65F6\u9ACB\u4E0E\u819D\u7684\u76F8\u5BF9\u9AD8\u5EA6\uFF0C\u6838\u5BF9\u4E0B\u8E72\u5E45\u5EA6\u662F\u5426\u6709\u610F\u6539\u53D8\u3002"},barRow:{ids:[11,13,15],turn:"\u62C9\u81F3\u9AD8\u70B9",joint:"\u8098\u5C48\u66F2",floor:55,tilt:!0,cue:"\u5BF9\u7167\u4E24\u6B21\u62C9\u5230\u9AD8\u70B9\u65F6\u624B\u8155\u548C\u8EAF\u5E72\u7684\u8DDD\u79BB\uFF0C\u6838\u5BF9\u62C9\u52A8\u5E45\u5EA6\u662F\u5426\u6539\u53D8\u3002"},shoulderPress:{ids:[11,13,15],turn:"\u63A8\u81F3\u9AD8\u70B9",joint:"\u8098\u5939\u89D2",floor:115,tilt:!1,cue:"\u5BF9\u7167\u4E24\u6B21\u63A8\u81F3\u9AD8\u70B9\u65F6\u8098\u90E8\u7684\u5C55\u5F00\u7A0B\u5EA6\uFF0C\u6838\u5BF9\u63A8\u8D77\u5E45\u5EA6\u662F\u5426\u6539\u53D8\u3002"}},Ec=180/Math.PI;function Kr(i){let e=[...i].sort((t,n)=>t-n);return(e[e.length-1>>1]+e[e.length>>1])/2}var Tc=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y),Id=i=>i?.x>=0&&i.x<=1&&i.y>=0&&i.y<=1,Zr=(i,e=0)=>({status:"refused",summary:i,total:e,side:"",events:[]});function kg(i){let e=i.w?.[11],t=i.w?.[12];return![11,12].every(n=>Id(i.p?.[n])&&i.p[n].visibility>=.5&&i.w?.[n]?.visibility>=.5)||!(Math.hypot(e.x-t.x,e.z-t.z)>=.12)?null:Math.atan2(Math.abs(e.z-t.z),Math.abs(e.x-t.x))*Ec}function zg(i,e,t,n){let s=t.ids.map(p=>p+n);t.tilt&&s.push(11+n,23+n);let r=Math.min(...s.map(p=>Id(i.p?.[p])?Math.min(i.p[p].visibility,i.w?.[p]?.visibility):0));if(!(r>=.5))return null;let[o,a,c,l,h]=s.map(p=>({x:i.p[p].x*e,y:i.p[p].y})),u=Tc(o,a),d=Tc(c,a);if(Math.min(u,d)<Math.max(.025,.3*Math.max(u,d)))return null;let f=((o.x-a.x)*(c.x-a.x)+(o.y-a.y)*(c.y-a.y))/(u*d),g=Math.acos(Math.max(-1,Math.min(1,f)))*Ec;if(t.tilt&&Tc(l,h)<.06)return null;let _=t.tilt?Math.atan2(Math.abs(l.x-h.x),h.y-l.y)*Ec:null;return{quality:r,joint:t.tilt?180-g:g,tilt:_,rise:(o.y-c.y)/(u+d)}}function Vg(i,e,t,n,s,r,o){if(r-s<4||i[r].t-i[s].t<.3)return null;for(let p=s;p<=r;p++)if(!e[p]||!Number.isFinite(t[p])||p>s&&i[p].t-i[p-1].t>.2)return null;let a=Kr(t.slice(s,r+1));if((n.tilt?a<35:a>30&&a<60)||t.slice(s,r+1).some(p=>Math.abs(p-a)>30))return null;let c=(p,m)=>Kr([e[p-1][m],e[p][m],e[p+1][m]]),l=[];for(let p=s+1;p<r;p++)l.push(c(p,"joint"));let h=Math.max(...l);if(h<n.floor||h-Math.max(e[s].joint,e[r].joint)<30)return null;let u=l.indexOf(h),d=u;for(;u>0&&l[u-1]>=h-5;)u--;for(;d+1<l.length&&l[d+1]>=h-5;)d++;let f=s+1+Math.round((u+d)/2),g=null;for(let p=s+1+u;p<=s+1+d;p++)p-s<2||r-p<2||Math.abs(e[p].joint-c(p,"joint"))>5||n.tilt&&Math.abs(e[p].tilt-c(p,"tilt"))>5||(g===null||Math.abs(p-f)<Math.abs(g-f))&&(g=p);if(g===null||!n.tilt&&c(g,"rise")<.6)return null;let _=n.tilt?c(g,"tilt"):null;return n===oa.barRow&&!(_>=25&&_<=105)||n===oa.squat&&_>80?null:{index:g,t:i[g].t,rep:o,yaw:a,joint:c(g,"joint"),tilt:_}}function Cd(i,e,t,n){let s=e.filter(h=>h!==i&&Math.abs(h.yaw-i.yaw)<=12);if(s.length<2)return null;let r=Kr(s.map(h=>h[t])),o=s.filter(h=>Math.abs(h[t]-r)<=6);if(o.length<2||o.length<=(s.length+1)/2)return null;let a=Kr(o.map(h=>h[t])),c=o.reduce((h,u)=>Math.abs(h[t]-a)<=Math.abs(u[t]-a)?h:u),l=i[t]-a;return{closest:c,value:a,delta:l,key:t,flag:Math.abs(l)>=n}}function Hg(i,e,t,n){let s=Cd(i,e,"joint",15),r=t.tilt?Cd(i,e,"tilt",12):null,o=s?.flag?s:r?.flag?r:s,a=o?.key==="tilt",c=a?"\u8EAF\u5E72\u4E0E\u753B\u9762\u7AD6\u76F4\u7EBF\u5939\u89D2":t.joint,l=a?i.tilt:i.joint,h=a?"\u5BF9\u7167\u4E24\u6B21\u80A9\u548C\u9ACB\u7684\u76F8\u5BF9\u4F4D\u7F6E\uFF0C\u6838\u5BF9\u8EAF\u5E72\u503E\u659C\u662F\u5426\u6709\u610F\u6539\u53D8\u3002":t.cue,u=!!o?.flag,d="\u539F\u7B2C "+i.rep+" \u6B21 \xB7 "+t.turn+(u?"\u5F85\u6838\u5BF9":""),f=n+"\u4FA7"+c+"\uFF08\u4E09\u5E27\u4E2D\u4F4D\u6570\uFF09"+l.toFixed(1)+"\xB0";return o?f+="\uFF0C\u5176\u4F59\u53EF\u6BD4\u6B21\u4E2D\u4F4D\u6570 "+o.value.toFixed(1)+"\xB0\uFF0C\u76F8\u5DEE "+Math.abs(o.delta).toFixed(1)+"\xB0\u3002":f+="\u3002\u7F3A\u5C11\u5360\u591A\u6570\u7684\u7A33\u5B9A\u53C2\u7167\uFF0C\u4EC5\u4F9B\u56DE\u770B\u3002",u&&(f+=h),{index:i.index,t:i.t,rep:i.rep,kind:u?"review":"measure",title:d,detail:f,joint:i.joint,tilt:i.tilt,metric:o?.key??"joint",delta:o?.delta??null,referenceIndex:o?.closest.index??null,referenceT:o?.closest.t??null}}function Pd({frames:i,exercise:e,aspect:t}={}){if(!Object.hasOwn(oa,e))return null;if(!Number.isFinite(t)||t<=0||!Array.isArray(i)||i.length<5||i.some((x,w)=>!Number.isFinite(x?.t)||x.t<0||w&&x.t<=i[w-1].t))return Zr("\u753B\u5E45\u6216\u65F6\u95F4\u4FE1\u606F\u4E0D\u8DB3\uFF0C\u8BF7\u9009\u62E9\u542B\u5B8C\u6574\u8D77\u6B62\u7684\u5F55\u50CF\u3002");let n=oa[e],{reps:s,angle:r,phase:o}=Yt(i,e),a=s.at(-1);if(!a)return Zr("\u6CA1\u6709\u68C0\u6D4B\u5230\u5B8C\u6574\u5F80\u8FD4\uFF0C\u8BF7\u4FDD\u7559\u8D77\u6B62\u59FF\u52BF\uFF0C\u5E76\u8BA9\u5173\u8282\u6301\u7EED\u5165\u955C\u3002");let c=i.map(kg),l=c.filter(Number.isFinite);if(l.length<5)return Zr("\u65E0\u6CD5\u786E\u8BA4\u673A\u4F4D\uFF0C\u8BF7\u8BA9\u53CC\u80A9\u540C\u65F6\u5165\u955C\u3002",a);let h=Kr(l);if(n.tilt?h<35:h>30&&h<60)return Zr(n.tilt?"\u673A\u4F4D\u592A\u9760\u8FD1\u6B63\u9762\u6216\u80CC\u9762\uFF0C\u8BF7\u56FA\u5B9A\u76F8\u673A\u4ECE\u4FA7\u9762\u62CD\u6444\u3002":"\u8BF7\u56FA\u5B9A\u76F8\u673A\uFF0C\u4ECE\u6B63\u9762\u6216\u4FA7\u9762\u62CD\u6444\u63A8\u4E3E\u3002",a);let u=[0,1].map(x=>i.map(w=>zg(w,t,n,x))),d=x=>x.reduce((w,T)=>w+(T?.quality??0),0),f=+(d(u[1])>d(u[0])),g=f?"\u53F3":"\u5DE6",_=[],p=0;for(let x=1;x<i.length;x++){if(s[x]===s[x-1])continue;let w=x-1;for(;w>p&&(o[w]!==0||r[w]==null);)w--;if(p=x,o[w]!==0||r[w]==null)continue;let T=Vg(i,u[f],c,n,w,x,s[x]);T&&_.push(T)}if(!_.length)return Zr("\u5173\u8282\u51FA\u753B\u3001\u906E\u6321\u3001\u673A\u4F4D\u53D8\u5316\u6216\u5E45\u5EA6\u4E0D\u8DB3\uFF0C\u672A\u627E\u5230\u53EF\u6838\u5BF9\u7684\u5B8C\u6574\u52A8\u4F5C\u3002",a);let m=_.map(x=>Hg(x,_,n,g));m.sort((x,w)=>+(w.kind==="review")-+(x.kind==="review")||x.index-w.index);let b=m.filter(x=>x.kind==="review").length,y=b?b+" \u6B21\u504F\u5DEE\u5F85\u6838\u5BF9":m.some(x=>x.delta!==null)?"\u672A\u53D1\u73B0\u660E\u663E\u7684\u540C\u7247\u504F\u5DEE":"\u7F3A\u5C11\u7A33\u5B9A\u53C2\u7167\uFF0C\u4EC5\u663E\u793A\u8BFB\u6570";return{status:b?"review":"measured",side:g,total:a,events:m,summary:g+"\u4FA7\u753B\u9762\u6295\u5F71 \xB7 \u53EF\u56DE\u770B "+m.length+"/"+a+" \u6B21\uFF0C"+y+"\u3002\u4EC5\u4F5C\u540C\u7247\u6BD4\u8F83\u3002"}}function Gg(i){let{exercise:e,frames:t,fps:n}=i,s=wc.includes(e),r=Pd(i);if(!s&&!r)return null;let o=n===15&&t.every((l,h)=>Math.abs(l.t-t[0].t-h/15)<1e-5),a=null;if(s&&o){let l=Yt(t,e),{baseline:h,enhanced:u,events:d,method:f,side:g}=Rd(t,e,l),_=[];if(h!=null)for(let p=0;p<t.length;p++){let m=l.reps[p]-(l.reps[p-1]??0);for(let b=0;b<m;b++)_.push(p)}a={baseline:h,enhanced:u,initial:_,events:d,method:f,side:g}}let c=s&&!o?"\u5F55\u50CF\u8BA1\u6B21\u5B9E\u9A8C\u4F7F\u7528\u8FDE\u7EED 15 Hz \u8BB0\u5F55\u3002\u8BF7\u6309 15 \u5E27/\u79D2\u91CD\u65B0\u8BC6\u522B\u3002":s?a.baseline==null?"\u5173\u8282\u6570\u636E\u4E0D\u8DB3\uFF0C\u65E0\u6CD5\u8BA1\u6B21\u3002":a.method==="baseline"?"\u6CA1\u6709\u8DB3\u591F\u7684\u5B8C\u6574\u5468\u671F\uFF0C\u6CBF\u7528\u539F\u8BA1\u6B21\u3002":"":"";return{counts:a,reason:c,form:r}}function Wg(i){let{counts:e,form:t}=i;return t?.status==="review"?t.events.filter(n=>n.kind==="review").length+" \u6B21\u5F85\u6838\u5BF9":e?.method==="adaptive"&&e.baseline!==e.enhanced?"\u539F "+e.baseline+" \xB7 \u65B0 "+e.enhanced+" \u6B21":t?.events.length?t.events.length+" \u4E2A\u8F6C\u6298\u70B9":e?.enhanced!=null?e.enhanced+" \u6B21 \xB7 "+(e.method==="baseline"?"\u6CBF\u7528\u539F\u8BA1\u6B21":"\u67E5\u770B\u56DE\u4F4D"):"\u67E5\u770B\u8BF4\u660E"}function Ld({button:i,dialog:e,panel:t,pause:n,jump:s}){let r=t.ownerDocument,o=(c,l,h)=>{let u=r.createElement(c);return l&&(u.className=l),h!=null&&(u.textContent=h),u};function a(c,l){let{counts:h,reason:u,form:d}=l,f=(_,p)=>{let m=o("button","checkJump");return m.type="button",m.append(o("span","",p),o("time","",c.frames[_].t.toFixed(2)+" s")),m.onclick=()=>{e.close(),s(_)},m},g=(_,p,m,b)=>{let y=o("div",b?"checkSeries trialCount":"checkSeries"),x=o("div","line");if(x.append(o("strong","",_),o("b","",p+" \u6B21")),y.append(x),m.length){let w=o("div","checkTimes");m.forEach((T,A)=>w.append(f(T,(b?"\u5B9E\u9A8C ":"\u539F ")+(A+1)+" \u6B21"))),y.append(w)}t.append(y)};if(t.replaceChildren(),t.append(o("div","checkIntro",(c.ex?.title||c.exercise)+" \xB7 \u539F\u59CB 33 \u70B9 \xB7 "+c.fps+" Hz")),h?.baseline!=null&&(g("\u539F\u8BA1\u6B21",h.baseline,h.initial,!1),h.method==="adaptive"&&(g("\u5F55\u50CF\u8BA1\u6B21\u5B9E\u9A8C \xB7 "+h.side,h.enhanced,h.events,!0),h.baseline!==h.enhanced&&t.append(o("p","checkReason","\u4E24\u79CD\u65B9\u6CD5\u8BA1\u5165\u7684\u52A8\u4F5C\u4E0D\u540C\uFF0C\u8BF7\u6309\u539F\u7247\u65F6\u95F4\u5BF9\u7167\u3002\u540C\u4E00\u5E8F\u53F7\u53EF\u80FD\u5BF9\u5E94\u4E0D\u540C\u52A8\u4F5C\u3002")))),u&&t.append(o("p","checkReason",u)),d){t.append(o("h3","","\u540C\u7EC4\u52A8\u4F5C\u590D\u6838"),o("p","checkReason",d.summary));for(let _ of d.events){let p=o("article",_.kind==="review"?"checkEvent flagged":"checkEvent");p.append(o("strong","",_.title),o("p","",_.detail));let m=o("div","checkTimes");m.append(f(_.index,"\u770B\u8F6C\u6298")),Number.isInteger(_.referenceIndex)&&m.append(f(_.referenceIndex,"\u770B\u53C2\u7167")),p.append(m),t.append(p)}}t.append(o("p","checkFoot","\u70B9\u51FB\u79D2\u6570\u6682\u505C\u5230\u539F\u7247\u5BF9\u5E94\u5E27\u3002\u8BA1\u6B21\u6309\u94AE\u5B9A\u4F4D\u5B8C\u6210\u65F6\u523B\uFF0C\u8F6C\u6298\u6309\u539F\u8BA1\u6B21\u7F16\u53F7\u3002\u5B9E\u9A8C\u7ED3\u679C\u4E0D\u6539\u53D8\u4E3B\u65F6\u95F4\u8F74\u3001\u53CC\u7247\u6BD4\u8F83\u6216\u5BFC\u51FA\u3002\u753B\u9762\u4E2D\u7684\u89D2\u5EA6\u5DEE\u4E0D\u80FD\u5355\u72EC\u5224\u65AD\u52A8\u4F5C\u662F\u5426\u6807\u51C6\u3002"))}return c=>{if(i.onclick=null,i.hidden=!0,t.replaceChildren(),!c?.record)return;let l;try{l=Gg(c)}catch(h){console.warn("\u52A8\u4F5C\u590D\u6838\u65E0\u6CD5\u5B8C\u6210",h),l={reason:"\u5F53\u524D\u8BB0\u5F55\u65E0\u6CD5\u590D\u6838\uFF0C\u4ECD\u53EF\u4F7F\u7528\u539F\u59CB\u8BA1\u6B21\u4E0E\u4E09\u7EF4\u56DE\u770B\u3002"}}l&&(i.hidden=!1,i.classList.toggle("needsLook",l.form?.status==="review"),i.replaceChildren(o("b","","\u52A8\u4F5C\u590D\u6838"),o("span","",Wg(l)+"  \u203A")),i.onclick=()=>{n(),a(c,l),e.showModal(),e.scrollTop=0})}}var Ac={squat:"deadlift",curl:"raise",raise:"curl",pushup:"deadlift",tyson:"deadlift",bridge:"squat",deadlift:"squat",barRow:"raise",pullup:"raise"},Rc=Object.freeze(Object.keys(Ac)),Xg=.45,qg=.55,Yg=.9,Zg=.8,Kg=.32,kd=i=>i.reduce((e,t)=>e+t,0)/i.length,jg=(i,e)=>i==null||e==null?null:i-e,Dd=(i,e)=>Number.isFinite(i.angle[e])&&i.quality[e]>=Xg;function Nd(i,e,t){let n=i.map(s=>({t:s.t,p:s.p,w:s.w?.map((r,o)=>(o-11)%2===t?r:null)}));return Yt(n,e).angle}function Ud(i,e,t){let{frames:n,exercise:s}=i;if(!Array.isArray(n)||n.length<5)throw Error(e+"\u7247\u6BB5\u592A\u77ED\uFF0C\u8BF7\u4FDD\u7559\u5B8C\u6574\u7684\u8D77\u6B62\u59FF\u52BF\u3002");if(n.some((m,b)=>!Number.isFinite(m?.t)||m.t<0||b&&m.t<=n[b-1].t))throw Error(e+"\u5E27\u65F6\u95F4\u987B\u4EE5\u79D2\u4E3A\u5355\u4F4D\uFF0C\u975E\u8D1F\u4E14\u4E25\u683C\u9012\u589E\u3002");let r=Yt(n,s),{angle:o,quality:a,phase:c,reps:l}=r,h=n.map(m=>m.t),u=[],d=0;for(let m=1;m<h.length;m++){if(l[m]===l[m-1])continue;let b=m-1;for(;b>d&&(c[b]!==0||o[b]==null);)b--;d=m;let y=[],x=b,w=!1,T=!1;for(let D=b;D<=m;D++){if(!Dd(r,D)){c[D]===2&&(T=!0);continue}y.length&&h[D]-h[y.at(-1)]>Kg&&(w=!0),(!y.length||o[D]>o[x])&&(x=D),y.push(D)}let A=y.length/(m-b+1),R=y[0]!==b||y.at(-1)!==m||c[b]!==0,M=y.indexOf(x),v=M<2||M>y.length-3||c[x]!==2||o[x]<=Math.max(o[b],o[m])||!y.includes(x-1)||!y.includes(x+1),C=v?[0,0]:[(M+1)/(x-b+1),(y.length-M-1)/(m-x)];if(R||v||T||w||A<Yg||Math.min(...C)<Zg||kd(y.map(D=>a[D]))<qg){t.push(e+"\u7B2C "+l[m]+" \u6B21\u7684\u5173\u952E\u70B9\u6216\u9636\u6BB5\u8986\u76D6\u4E0D\u8DB3\uFF0C\u5DF2\u8DF3\u8FC7\u3002");continue}A<1&&t.push(e+"\u7B2C "+l[m]+" \u6B21\u6709\u7F3A\u6D4B\uFF0C\u53EA\u663E\u793A\u53EF\u7528\u5E27\u3002"),u.push({rep:l[m],start:b,peak:x,end:m,coverage:A,phaseCoverage:C,halves:[y.slice(0,M+1),y.slice(M)]})}if(!u.length)throw Error(e+"\u6CA1\u6709\u53EF\u6BD4\u8F83\u7684\u5B8C\u6574\u52A8\u4F5C\uFF0C\u8BF7\u68C0\u67E5\u52A8\u4F5C\u7C7B\u578B\u3001\u53EF\u89C1\u5EA6\u3001\u9636\u6BB5\u8986\u76D6\u3001\u7F3A\u5E27\u548C\u8D77\u6B62\u59FF\u52BF\u3002");let f=Nd(n,s,0),g=Nd(n,s,1),_=Yt(n,Ac[s]),p=o.map((m,b)=>[m,f[b],g[b],Dd(_,b)?_.angle[b]:null]);return{stats:r,time:h,accepted:u,angles:p}}var hn=64,Fd=13;function Od(i,e){let t=i.time,n=i.stats.angle,s=e[0],r=e.at(-1),o=new Float64Array(hn+1),a=1;for(let c=0;c<=hn;c++){let l=t[s]+(t[r]-t[s])*c/hn;for(;a<e.length-1&&t[e[a]]<l;)a++;let h=e[a-1],u=e[a],d=n[h]+(n[u]-n[h])*(l-t[h])/(t[u]-t[h]);o[c]=(d-n[s])/(n[r]-n[s])}return o}function Jg(i,e){let t=hn+1,n=new Float64Array(t*t).fill(1/0),s=new Int32Array(n.length);n[0]=0;for(let a=1;a<=hn;a++)for(let c=Math.max(1,a-Fd);c<=Math.min(hn,a+Fd);c++){let l=a*t+c,h=l-t-1,u=n[h];for(let d of[l-t,l-1])n[d]+.02<u&&(h=d,u=n[d]+.02);s[l]=h,n[l]=u+Math.abs(e[a]-i[c])+.25*Math.abs(a-c)/hn}let r=new Float64Array(t),o=new Uint16Array(t);for(let a=n.length-1;a>0;a=s[a]){let c=Math.floor(a/t);r[c]+=a%t,o[c]++}for(let a=1;a<hn;a++)r[a]/=o[a];return r[hn]=hn,r}function Bd(i,e,t,n,s){let r=t.halves[s],o=n.halves[s],a=Jg(Od(i,r),Od(e,o)),c=i.time[r[0]],l=e.time[o[0]],h=i.time[r.at(-1)]-c,u=e.time[o.at(-1)]-l,d=0;return o.map(f=>{let g=Math.min(hn,(e.time[f]-l)/u*hn),_=Math.min(hn-1,Math.floor(g)),p=c+(a[_]+(g-_)*(a[_+1]-a[_]))/hn*h;for(;d<r.length-1&&p>(i.time[r[d]]+i.time[r[d+1]])/2;)d++;let m=r[d],b=i.angles[m],y=e.angles[f];return{phase:s,refFrame:m,userFrame:f,refTime:i.time[m],userTime:e.time[f],refAngles:b,userAngles:y,deltas:y.map((x,w)=>jg(x,b[w])),quality:Math.min(i.stats.quality[m],e.stats.quality[f])}})}function $g(i,e,t,n,s){let r=i.stats.angle[t.peak],o=e.stats.angle[n.peak],a=i.time[t.end]-i.time[t.start],c=e.time[n.end]-e.time[n.start],l=[...Bd(i,e,t,n,0),...Bd(i,e,t,n,1).slice(1)],h=d=>kd(d.map(f=>Math.abs(f.deltas[0]))),u=s.map((d,f)=>{let[g,_]=f?["peak","end"]:["start","peak"],p=i.time[t[_]]-i.time[t[g]],m=e.time[n[_]]-e.time[n[g]];return{name:d,refDuration:p,userDuration:m,durationDelta:m-p,coverage:Math.min(t.phaseCoverage[f],n.phaseCoverage[f]),mae:h(l.filter(b=>b.phase===f))}});return{rep:n.rep,refStart:t.start,refPeak:t.peak,refEnd:t.end,userStart:n.start,userPeak:n.peak,userEnd:n.end,refDuration:a,userDuration:c,refMax:r,userMax:o,peakDelta:o-r,durationDelta:c-a,mae:h(l),coverage:Math.min(t.coverage,n.coverage),parts:u,rows:l}}function zd(i,e,t=1){let n=i?.exercise;if(n!==e?.exercise)throw Error("\u4E24\u6BB5\u8BB0\u5F55\u7684\u52A8\u4F5C\u7C7B\u578B\u4E0D\u4E00\u81F4\u3002");if(!Rc.includes(n))throw Error("\u8BE5\u52A8\u4F5C\u6682\u4E0D\u652F\u6301\u9010\u6B21\u5BF9\u7167\u3002");let s=[],r=Ud(i,"\u53C2\u8003",s),o=Ud(e,"\u7528\u6237",s),a=r.accepted.length;if(!Number.isInteger(t)||t<1||t>a)throw Error("\u8BF7\u9009\u62E9\u53EF\u7528\u53C2\u8003\u4E2D\u7684\u7B2C 1 \u81F3 "+a+" \u6B21\u3002");let c=r.accepted[t-1],l=Yr[n].joint,h=[l,"\u5DE6"+l,"\u53F3"+l,Yr[Ac[n]].joint],u=[r.stats.phases[1],r.stats.phases[3]],d=o.accepted.map(f=>$g(r,o,c,f,u)).filter(f=>f.rows.every(g=>g.deltas[1]!=null||g.deltas[2]!=null)?!0:(s.push("\u7528\u6237\u7B2C "+f.rep+" \u6B21\u4E0E\u53C2\u8003\u5B58\u5728\u6CA1\u6709\u5171\u540C\u53EF\u89C1\u4FA7\u7684\u914D\u5BF9\u5E27\uFF0C\u5DF2\u8DF3\u8FC7\u3002"),!1));if(!d.length)throw Error("\u4E24\u6BB5\u52A8\u4F5C\u7F3A\u5C11\u5171\u540C\u53EF\u89C1\u7684\u540C\u4FA7\u5173\u8282\uFF0C\u8BF7\u68C0\u67E5\u4FA7\u522B\u548C\u906E\u6321\u3002");return d.some(f=>f.rows.some(g=>g.deltas.includes(null)))&&s.push("\u90E8\u5206\u4FA7\u522B\u6216\u8F85\u52A9\u5173\u8282\u7F3A\u5C11\u6709\u6548\u70B9\uFF0C\u7F3A\u6D4B\u89D2\u5EA6\u4E0D\u53C2\u4E0E\u5DEE\u503C\u8BA1\u7B97\u3002"),{exercise:n,referenceRep:t,referenceCount:a,referenceReps:r.accepted.map(f=>f.rep),userCount:d.length,reference:r.stats,user:o.stats,joints:h,phases:u,comparisons:d,warnings:s,units:{angle:"\xB0",time:"s"}}}var cs=(i,e)=>Number.isFinite(i.residual[e])&&i.residual[e]<=1;function aa(i,e){let t=i.cases[String(e)],n=[[0,"#214771"],[50,"#29c4d5"],[200,"#82edac"],[500,"#ffce59"],[1e3,"#ff702e"],[1900,"#ee2347"]],s=i.atlas.filter(r=>r.id.endsWith("_r")).map(r=>{let o=i.atlas.find(c=>c.id===r.id.slice(0,-1)+"l"),a=Math.max(...t.force[r.id].filter((c,l)=>cs(t,l)));return{...r,zh:r.zh.split(" \xB7")[0],cells:[...r.cells,...o.cells],peak:a}}).sort((r,o)=>o.peak-r.peak);return{...t,scale:n,paired:s}}function Vd(i){let e=new Map;for(let t of i)for(let n of t.cells)(!e.has(n)||e.get(n).forceN<t.forceN)&&e.set(n,t);return i.map(t=>({...t,cells:t.cells.filter(n=>e.get(n)===t)}))}var Gd="motion-studio",Wd=1,Qg=[...Cn.map(i=>i.id),"free"],e0=[8,15,24],t0=1441,n0=60,Cc=33;function tn(i,e){if(!i)throw new Error(e)}function Hd(i,e){return tn(Array.isArray(i)&&i.length===Cc,e+"\u9700\u8981\u5B8C\u6574\u7684 33 \u4E2A\u5173\u952E\u70B9\u3002"),Array.from(i,(t,n)=>{let s=t&&[t.x,t.y,t.z].every(r=>Number.isFinite(r)&&Math.abs(r)<=100)&&Number.isFinite(t.visibility)&&t.visibility>=0&&t.visibility<=1;return tn(s,e+"\u7684\u7B2C "+(n+1)+" \u4E2A\u5173\u952E\u70B9\u5750\u6807\u6216\u53EF\u89C1\u5EA6\u65E0\u6548\u3002"),{x:t.x,y:t.y,z:t.z,visibility:t.visibility}})}function Xd(i){tn(i&&typeof i=="object"&&!Array.isArray(i),"\u8BF7\u9009\u62E9\u6709\u6548\u7684\u52A8\u4F5C\u8BB0\u5F55\u3002");let{name:e,exercise:t,fps:n,aspect:s,frames:r}=i;tn(typeof e=="string"&&e.trim().length>0&&e.length<=512&&!/[\u0000-\u001f\u007f]/.test(e),"\u52A8\u4F5C\u8BB0\u5F55\u540D\u79F0\u65E0\u6548\u3002"),tn(Qg.includes(t),"\u52A8\u4F5C\u7C7B\u578B\u65E0\u6CD5\u8BC6\u522B\u3002"),tn(e0.includes(n),"\u91C7\u6837\u7387\u5E94\u4E3A 8\u300115 \u6216 24 \u5E27\u6BCF\u79D2\u3002"),tn(Number.isFinite(s)&&s>=.01&&s<=100,"\u89C6\u9891\u5BBD\u9AD8\u6BD4\u65E0\u6548\u3002"),tn(Array.isArray(r)&&r.length>0&&r.length<=t0,"\u8BB0\u5F55\u5E94\u5305\u542B 1 \u5230 1441 \u5E27\u3002");let o=-1,a=0,c=Array.from(r,(l,h)=>{let u="\u7B2C "+(h+1)+" \u5E27",d=l?.t;if(tn(Number.isFinite(d)&&d>=0&&d>o&&d<=Number.MAX_SAFE_INTEGER/1e3,u+"\u65F6\u95F4\u65E0\u6548\uFF0C\u65F6\u95F4\u6233\u5E94\u975E\u8D1F\u4E14\u4E25\u683C\u9012\u589E\u3002"),tn(d-r[0].t<=n0+1e-7,"\u6BCF\u6BB5\u52A8\u4F5C\u8BB0\u5F55\u6700\u957F 60 \u79D2\u3002"),o=d,l.p==null&&l.w==null)return{t:d,p:null,w:null};let f=Hd(l.p,u+"\u7684\u753B\u9762\u5750\u6807"),g=Hd(l.w,u+"\u7684\u4E09\u7EF4\u5750\u6807");return a++,{t:d,p:f,w:g}});return tn(a>0,"\u6574\u6BB5\u8BB0\u5F55\u6CA1\u6709\u53EF\u7528\u7684\u4EBA\u4F53\u5173\u952E\u70B9\u3002"),{name:e,exercise:t,fps:n,aspect:s,frames:c,...t==="squat"&&i.bar===!0?{bar:!0}:{}}}function qd(i){return JSON.stringify({version:Wd,kind:Gd,...Xd(i)})}function Jr(i){tn(typeof i=="string"&&i.length<=32*1024*1024,"\u52A8\u4F5C\u8BB0\u5F55\u683C\u5F0F\u65E0\u6548\u6216\u6587\u4EF6\u8FC7\u5927\u3002");let e;try{e=JSON.parse(i.replace(/^\uFEFF/,""))}catch{throw new Error("\u65E0\u6CD5\u8BFB\u53D6 JSON\uFF0C\u8BF7\u9009\u62E9\u5B8C\u6574\u7684\u52A8\u4F5C\u8BB0\u5F55\u6587\u4EF6\u3002")}return tn(e?.kind===Gd,"\u8BF7\u9009\u62E9\u7531 Motion Studio \u5BFC\u51FA\u7684\u52A8\u4F5C\u8BB0\u5F55\u3002"),tn(e.version===Wd,"\u6B64\u8BB0\u5F55\u7684\u7248\u672C\u6682\u4E0D\u652F\u6301\uFF0C\u8BF7\u4F7F\u7528\u7B2C 1 \u7248\u8BB0\u5F55\u3002"),Xd(e)}var kt=i=>Number.isFinite(i)?String(i):"";function jr(i){let e=typeof i=="string"?i:"";return/^\s*[=+@-]/.test(e)&&(e="'"+e),/[",\r\n]/.test(e)?'"'+e.replaceAll('"','""')+'"':e}function Yd(i){let{frames:e,stats:t,sim:n}=i;tn(Array.isArray(e)&&e.length,"\u5F53\u524D\u6CA1\u6709\u53EF\u5BFC\u51FA\u7684\u52A8\u4F5C\u5E27\u3002");let s=["\u5E8F\u53F7","\u539F\u7247\u65F6\u95F4_s","\u5173\u8282\u89D2\u5EA6_deg","\u52A8\u4F5C\u9636\u6BB5","\u5DF2\u5B8C\u6210\u6B21\u6570","\u5173\u952E\u70B9\u53EF\u89C1\u5EA6"];t?.seconds&&(s[4]="\u7D2F\u8BA1\u4FDD\u6301_s"),t?.continuous&&s.push("\u672C\u6BB5\u6301\u7EED_s"),t?.sideSeconds&&s.push("\u5DE6\u4FA7\u7D2F\u8BA1\u4FDD\u6301_s","\u53F3\u4FA7\u7D2F\u8BA1\u4FDD\u6301_s"),t?.visibleSide&&s.push("\u53EF\u89C2\u6D4B\u4FA7",t?.holdSide?"\u4FDD\u6301\u4FA7":"\u6446\u52A8\u4FA7"),t?.legs&&s.push("\u5DE6\u817F\u5DF2\u5B8C\u6210\u6B21\u6570","\u53F3\u817F\u5DF2\u5B8C\u6210\u6B21\u6570"),t?.activeSide&&s.push("\u6D3B\u52A8\u81C2"),i.ik&&s.push("\u5047\u8BBE\u8D1F\u91CD_kg","\u9ACB\u5C48\u66F2_deg","\u8E1D\u5173\u8282_deg","\u8EAF\u5E72\u524D\u503E_deg","\u6700\u5927\u529B\u77E9\u6B8B\u5DEE_Nm","\u6700\u5927\u5BB9\u91CF\u5360\u6BD4","\u901A\u8FC7\u6B8B\u5DEE\u7B5B\u9009");let r=Object.entries(n?.force??{}),o=[];if(n)for(let[c]of r)s.push(jr(c+"_N"));else{e.some(c=>c?.w?.length)&&o.push(["w","world",["x_m","y_m","z_m","visibility"]]),e.some(c=>c?.p?.length)&&o.push(["p","image",["x_normalized","y_normalized","visibility"]]);for(let[,c,l]of o)for(let h=0;h<Cc;h++){let u="mp"+String(h).padStart(2,"0")+"_"+c+"_";for(let d of l)s.push(u+d)}}let a=[s.join(",")];return e.forEach((c,l)=>{let h=t?.phase?.[l],u=typeof h=="string"?h:t?.phases?.[h],d=[l+1,kt(c.t),kt(t?.angle?.[l]),jr(u),kt(t?.seconds?.[l]??t?.reps?.[l]),kt(t?.quality?.[l])];t?.continuous&&d.push(kt(t.continuous[l])),t?.sideSeconds&&d.push(kt(t.sideSeconds.left[l]),kt(t.sideSeconds.right[l])),t?.visibleSide&&d.push(jr(t.visibleSide[l]),jr((t.holdSide??t.swingSide)?.[l])),t?.legs&&d.push(...t.legs.map(g=>kt(g[l]))),t?.activeSide&&d.push(jr(t.activeSide));let f=!i.ik||cs(n,l);i.ik&&d.push(i.kg,kt(i.ik.hip[l]),kt(i.ik.ankleJoint[l]),kt(i.ik.trunk[l]),kt(n.residual[l]),kt(n.capacity[l]),f?1:0);for(let[,g]of r)d.push(f?kt(g?.[l]):"");for(let[g]of o)for(let _=0;_<Cc;_++){let p=c[g]?.[_];d.push(kt(p?.x),kt(p?.y)),g==="w"&&d.push(kt(p?.z)),d.push(kt(p?.visibility))}a.push(d.join(","))}),"\uFEFF"+a.join(`\r
`)+`\r
`}var Zd=i=>Cn.find(e=>e.id===i)?.name||i,$r=["ref","user"],la=(i,e=1)=>Math.abs(i)<.5*10**-e?0 .toFixed(e):(i>0?"+":"")+i.toFixed(e),Qr=i=>Number.isFinite(i)?i.toFixed(1)+"\xB0":"\u2014",lt=i=>document.getElementById(i),Qn=(i,e)=>lt(i).textContent=e,Ic=(i,e)=>new Option(i,String(e)),Kd=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[27,29],[29,31],[27,31],[24,26],[26,28],[28,30],[30,32],[28,32]];function i0(i,e){let t=["reference_rep","user_rep","ref_time_s","user_time_s","phase","visibility",...i.joints.flatMap(s=>[s+"_\u53C2\u8003_deg",s+"_\u672C\u4EBA_deg",s+"_\u5DEE\u503C_deg"])],n=e.rows.map(s=>[i.referenceReps[i.referenceRep-1],e.rep,s.refTime,s.userTime,i.phases[s.phase],s.quality,...i.joints.flatMap((r,o)=>[s.refAngles[o],s.userAngles[o],s.deltas[o]])]);return"\uFEFF"+[t,...n].map(s=>s.join(",")).join(`\r
`)+`\r
`}function s0(i,e){let t=lt(i+"Movie"),n=lt(i+"Pose"),s=e.video?.currentSrc||e.video?.src||e.previewUrl;t.pause(),s?t.getAttribute("src")!==s&&(t.src=s):(t.removeAttribute("src"),t.load()),t.hidden=!s;let r=Math.min(960,1200/e.aspect);n.width=Math.max(1,Math.round(r*e.aspect)),n.height=Math.max(1,Math.round(r));let o=n.getContext("2d"),a=i==="ref"?"#57efda":"#ffc178",c=0,l=()=>{s&&t.readyState>=1&&Math.abs(t.currentTime-c)>.001&&(t.currentTime=c)};return t.onloadedmetadata=l,t.onerror=()=>{t.hidden=!0},h=>{let u=e.frames[h];c=u.t,l(),Qn(i+"Stamp",c.toFixed(2)+" s"+(s?"":" \xB7 \u4EC5\u59FF\u6001"));let d=n.width,f=n.height;o.clearRect(0,0,d,f),o.strokeStyle=a,o.fillStyle="#fff",o.lineWidth=Math.max(1.8,Math.max(d,f)/260),o.shadowBlur=4,o.shadowColor="#09111b";let g=u.p;if(!g)return;let _=p=>g[p]?.visibility>=.45;for(let[p,m]of Kd)_(p)&&_(m)&&(o.beginPath(),o.moveTo(g[p].x*d,g[p].y*f),o.lineTo(g[m].x*d,g[m].y*f),o.stroke());for(let p of new Set(Kd.flat()))_(p)&&(o.beginPath(),o.arc(g[p].x*d,g[p].y*f,o.lineWidth*1.4,0,Math.PI*2),o.fill())}}function jd({pause:i,entries:e,demos:t,openImport:n,inspect:s,currentClip:r}){let o=lt("review"),a=lt("pairFrame"),c=[],l=[],h,u,d=[],f=0,g=0,_=-1,p=0,m=new Map;async function b(N){if(!N.demo)return N;let O=N.exercise;if(!m.has(O)){let z=await fetch("./assets/"+O+"-record.json");if(!z.ok)throw Error("\u8BFB\u53D6\u793A\u4F8B\u59FF\u6001\u5931\u8D25");m.set(O,{...Jr(await z.text()),previewUrl:"./assets/"+N.demo.file})}return m.get(O)}function y(){cancelAnimationFrame(p),p=0,Qn("pairPlay","\u64AD\u653E")}function x(N){f=Math.max(0,Math.min(N,u.rows.length-1));let O=u.rows[f];a.value=f,d[0](O.refFrame),d[1](O.userFrame),Qn("pairStage",(O.userFrame===u.userPeak?h.user.phases[2]:h.phases[O.phase])+" \xB7 "+(f+1)+" / "+u.rows.length);let z=h.joints.map((K,H)=>{let J=document.createElement("tr"),X=O.deltas[H];for(let te of[K,Qr(O.refAngles[H]),Qr(O.userAngles[H]),Number.isFinite(X)?la(X)+"\xB0":"\u2014"]){let le=document.createElement("td");le.textContent=te,J.append(le)}return J});lt("jointRows").replaceChildren(...z)}function w(N,O){let z=document.createElement("button");z.textContent=N+"\u3000\u2197",z.onclick=()=>{y(),x(O)},lt("findings").append(z)}function T(){return u.rows.reduce((N,O,z,K)=>Math.abs(O.userFrame-u.userPeak)<Math.abs(K[N].userFrame-u.userPeak)?z:N,0)}function A(N){let O=l[0]===l[1]?"\u540C\u7247\u6F14\u793A \xB7 \u4E24\u4FA7\u4F7F\u7528\u540C\u4E00\u6BB5\u8BB0\u5F55\uFF0C\u53EF\u5207\u6362\u6B21\u6570\uFF0C\u6216\u5BFC\u5165\u4F60\u7684\u89C6\u9891\u3002":"\u53C2\u8003\u672A\u7ECF\u6559\u7EC3\u6838\u9A8C\uFF0C\u4EE5\u4E0B\u4E3A\u52A8\u4F5C\u5DEE\u5F02\u3002";Qn("pairNote",[N,O,...h.warnings].filter(Boolean).join(" "))}function R(N,O=""){y(),A(O);let z=u=h.comparisons[N];a.max=z.rows.length-1,lt("userCycle").value=N,lt("findings").replaceChildren(),w(h.joints[0]+"\u5CF0\u503C "+Qr(z.userMax)+"\uFF0C\u53C2\u8003 "+Qr(z.refMax)+"\uFF0C\u76F8\u5DEE "+la(z.peakDelta)+"\xB0",T());for(let[H,J]of z.parts.entries()){let X=-1,te=-1;for(let[le,Te]of z.rows.entries()){let me=Te.deltas[0];Te.phase===H&&Number.isFinite(me)&&Math.abs(me)>X&&(X=Math.abs(me),te=le)}te!==-1&&w(J.name+"\u5E73\u5747\u76F8\u5DEE "+Qr(J.mae)+"\uFF0C\u7528\u65F6\u5DEE "+la(J.durationDelta,2)+" s\uFF0C\u6709\u6548\u5E27 "+Math.round(J.coverage*100)+"% \xB7 \u770B\u6700\u5927\u5DEE\u5F02",te)}let K=z.rows.map((H,J)=>({i:J,n:H.deltas[3]})).filter(H=>Number.isFinite(H.n));if(K.length>=z.rows.length*.8){let H=K.reduce((J,X)=>Math.abs(J.n)>Math.abs(X.n)?J:X);w(h.phases[z.rows[H.i].phase]+"\u9636\u6BB5 \xB7 "+h.joints[3]+"\u6700\u5927\u5DEE\u503C "+la(H.n)+"\xB0",H.i)}Qn("pairQuality","\u6211\u7684\u7528\u65F6 "+z.userDuration.toFixed(2)+" s\uFF0C\u53C2\u8003 "+z.refDuration.toFixed(2)+" s\u3002\u4E24\u4FA7\u8F83\u4F4E\u6709\u6548\u5E27\u5360\u6BD4 "+Math.round(z.coverage*100)+"%\u3002\u7A7A\u767D\u6216\u6A2A\u7EBF\u8868\u793A\u7F3A\u6D4B\u3002"),x(T())}async function M(N=1,O=null){y();let z=++g;lt("pairResults").hidden=!0;let[K,H]=l;if(!K||!H){Qn("pairNote","\u8BF7\u5148\u9009\u53D6\u4E24\u6BB5\u89C6\u9891\u6216\u59FF\u6001\u8BB0\u5F55\u3002");return}Qn("pairNote","\u6B63\u5728\u5339\u914D\u5B8C\u6574\u52A8\u4F5C\u2026");try{let J=await Promise.all(l.map(b));if(z!==g||!o.open)return;let X;try{X=zd(J[0],J[1],N)}catch(xe){if(O==null)throw xe;let Y=h.referenceReps[h.referenceRep-1];lt("refCycle").value=h.referenceRep,lt("pairResults").hidden=!1,A("\u53C2\u8003\u7B2C "+h.referenceReps[N-1]+" \u6B21\u6CA1\u6709\u53EF\u914D\u5BF9\u7684\u672C\u4EBA\u6B21\u6570\u3002"+xe.message+" \u5DF2\u4FDD\u7559\u53C2\u8003\u7B2C "+Y+" \u6B21\u4E0E\u6211\u7684\u7B2C "+O+" \u6B21\u3002");return}h=X,lt("refCycle").replaceChildren(...X.referenceReps.map((xe,Y)=>Ic("\u53C2\u8003 \xB7 \u7B2C "+xe+" \u6B21",Y+1))),lt("refCycle").value=N,lt("userCycle").replaceChildren(...X.comparisons.map((xe,Y)=>Ic("\u6211\u7684 \xB7 \u7B2C "+xe.rep+" \u6B21",Y)));let te=X.comparisons.map(xe=>xe.rep),le=X.referenceReps[N-1],Te=O!=null?te.indexOf(O):K===H?te.findIndex(xe=>xe!==le):0,me=O!=null&&Te<0?"\u53C2\u8003\u7B2C "+le+" \u6B21\u4E0E\u6211\u7684\u7B2C "+O+" \u6B21\u65E0\u6CD5\u914D\u5BF9\u3002\u6211\u7684\u53EF\u7528\u6B21\u6570\u4E3A\u7B2C "+te.join("\u3001")+" \u6B21\uFF0C\u5DF2\u5207\u6362\u5230\u7B2C "+te[0]+" \u6B21\u3002":"";lt("pairResults").hidden=!1,d=J.map((xe,Y)=>s0($r[Y],xe)),R(Math.max(0,Te),me)}catch(J){g===z&&Qn("pairNote",J.message||"\u5F53\u524D\u7247\u6BB5\u4E0D\u80FD\u5BF9\u6BD4\u3002")}}function v(){i();let N=t(),O=r?.();c=[...N.map(K=>({demo:K,name:K.name,exercise:K.exercise})),...e()],l=$r.map((K,H)=>c.find(J=>J===l[H]||l[H]?.demo&&l[H].demo===J.demo)||null),l[0]||(l[0]=c.find(K=>K.exercise===(l[1]?.exercise||O?.exercise))||c[0]),l[1]||(l[1]=e().find(K=>K!==l[0]&&K.exercise===l[0]?.exercise)||l[0]);for(let[K,H]of $r.entries()){let J=lt(H+"Clip");J.replaceChildren(...c.map((X,te)=>Ic((X.demo?"\u793A\u4F8B \xB7 ":Zd(X.exercise)+" \xB7 ")+X.name,te))),J.value=c.indexOf(l[K]),J.onchange=()=>{l[K]=c[+J.value],M()}}return o.open||o.showModal(),M()}function C(N){_=N,y(),o.close(),n(!1,l[1-N]?.exercise||"squat")}function D(N){if(!(_<0))return N&&(_===0&&l[1]?.demo&&N.exercise!==l[1].exercise&&(l[1]=null),l[_]=N),_=-1,v()}function B(){y(),g++;for(let N of $r){let O=lt(N+"Movie");O.onloadedmetadata=null,O.onerror=null,O.pause(),O.removeAttribute("src"),O.load()}}lt("pairBtn").onclick=v,lt("addRef").onclick=()=>C(0),lt("addUser").onclick=()=>C(1),lt("pairClose").onclick=()=>o.close(),o.onclose=()=>{o.open||B()},lt("refCycle").onchange=N=>M(+N.target.value,u?.rep),lt("userCycle").onchange=N=>R(+N.target.value),a.oninput=()=>{y(),x(+a.value)},lt("pairPeak").onclick=()=>{y(),x(T())},lt("pairPlay").onclick=()=>{if(p){y();return}f>=u.rows.length-1&&x(0),Qn("pairPlay","\u6682\u505C");let N=performance.now(),O=u.rows[f].userTime;function z(K){let H=O+(K-N)/1e3,J=f;for(;J+1<u.rows.length&&u.rows[J+1].userTime<=H;)J++;J!==f&&x(J),f===u.rows.length-1?y():p=requestAnimationFrame(z)}p=requestAnimationFrame(z)};for(let[N,O]of $r.entries())lt(O+"3d").onclick=async()=>{let z=N?u.rows[f].userFrame:u.rows[f].refFrame;y(),o.close(),await s(l[N],z)};return lt("pairCsv").onclick=()=>{let N=URL.createObjectURL(new Blob([i0(h,u)],{type:"text/csv;charset=utf-8"})),O=document.createElement("a");O.href=N,O.download="compare-"+h.exercise+"-"+u.rep+".csv",O.click(),setTimeout(()=>URL.revokeObjectURL(N),5e3)},Qn("pairHelp","\u53EF\u5BF9\u6BD4 "+Rc.map(Zd).join("\u3001")+"\u3002\u4E24\u4FA7\u91C7\u7528\u76F8\u540C\u52A8\u4F5C\u6A21\u677F\uFF0C\u673A\u4F4D\u4E0E\u52A8\u4F5C\u53D8\u5F0F\u5C3D\u91CF\u4E00\u81F4\u3002\u59FF\u6001\u8BB0\u5F55\u4E0D\u542B\u89C6\u9891\u65F6\u53EA\u663E\u793A\u9AA8\u67B6\u3002"),{resume:D,open:v,forget(N){l=l.map(O=>O===N?null:O)}}}var Pc=[{id:"backBar",exercise:"squat",catalogIds:["Barbell_Squat"],check:"backBar",name:"\u6760\u94C3\u80CC\u8E72",device:"\u6760\u94C3",contacts:"\u53CC\u624B\u63E1\u6760\uFF0C\u6760\u8D34\u4E0A\u80CC\uFF0C\u53CC\u811A\u652F\u6491\u3002",motion:"\u5C48\u9ACB\u5C48\u819D\u4E0B\u8E72\uFF0C\u968F\u540E\u4F38\u9ACB\u4F38\u819D\u8D77\u7ACB\u3002",target:"\u80A1\u56DB\u5934\u808C\u3001\u81C0\u5927\u808C",source:"https://www.acefitness.org/resources/everyone/exercise-library/11/back-squat/"},{id:"seatedExtension",exercise:"legExtension",catalogIds:["Leg_Extensions"],check:"seatPivot",name:"\u5750\u59FF\u817F\u5C48\u4F38",device:"\u817F\u5C48\u4F38\u673A",contacts:"\u5750\u7A33\u9760\u80CC\uFF0C\u819D\u5BF9\u51C6\u8F6C\u8F74\uFF0C\u5C0F\u817F\u524D\u4FA7\u62B5\u4F4F\u6EDA\u57AB\u3002",motion:"\u4ECE\u5C48\u819D\u4F4D\u4F38\u819D\u62AC\u8D77\u6EDA\u57AB\uFF0C\u518D\u63A7\u5236\u56DE\u843D\u3002",target:"\u80A1\u56DB\u5934\u808C\uFF08\u5927\u817F\u524D\u4FA7\uFF09",source:"https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/knee-extension/vid-20084686"},{id:"seatedCurl",exercise:"legCurl",catalogIds:["Seated_Leg_Curl"],check:"seatPivot",name:"\u5750\u59FF\u817F\u5F2F\u4E3E",device:"\u5750\u59FF\u817F\u5F2F\u4E3E\u673A",contacts:"\u5927\u817F\u5728\u538B\u57AB\u4E0B\uFF0C\u819D\u5BF9\u51C6\u8F6C\u8F74\uFF0C\u5C0F\u817F\u540E\u4FA7\u63A5\u89E6\u6EDA\u57AB\u3002",motion:"\u4ECE\u63A5\u8FD1\u4F38\u819D\u4F4D\u5411\u5EA7\u6905\u4E0B\u65B9\u5C48\u819D\uFF0C\u518D\u63A7\u5236\u4F38\u56DE\u3002",target:"\u8158\u7EF3\u808C\u7FA4\uFF08\u5927\u817F\u540E\u4FA7\uFF09",source:"https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/seated-hamstring-curl/vid-20084685"},{id:"lyingCurl",exercise:"legCurl",catalogIds:["Lying_Leg_Curls"],check:"guide",name:"\u4FEF\u5367\u817F\u5F2F\u4E3E",device:"\u4FEF\u5367\u817F\u5F2F\u4E3E\u673A",contacts:"\u8EAF\u5E72\u4FEF\u5367\u8D34\u57AB\uFF0C\u5C0F\u817F\u540E\u4FA7\u9760\u8FD1\u8E1D\u90E8\u63A5\u89E6\u6EDA\u57AB\u3002",motion:"\u5C48\u819D\u8BA9\u811A\u8DDF\u9760\u8FD1\u81C0\u90E8\uFF0C\u518D\u63A7\u5236\u4F38\u56DE\u3002",target:"\u8158\u7EF3\u808C\u7FA4",source:"https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/lying-hamstring-curl/vid-20084689"},{id:"legPress",exercise:"legPress",catalogIds:["Leg_Press"],check:"guide",name:"\u53CC\u817F\u817F\u4E3E",device:"\u817F\u4E3E\u673A",contacts:"\u80CC\u90E8\u8D34\u9760\u57AB\uFF0C\u81C0\u90E8\u5750\u7A33\uFF0C\u53CC\u811A\u8E29\u8E0F\u677F\u3002",motion:"\u5C48\u9ACB\u5C48\u819D\u8BA9\u8E0F\u677F\u76F8\u5BF9\u9760\u8FD1\uFF0C\u518D\u4F38\u9ACB\u4F38\u819D\u8E6C\u56DE\u3002",target:"\u80A1\u56DB\u5934\u808C\u3001\u81C0\u5927\u808C",source:"https://www.acefitness.org/resources/everyone/exercise-library/154/seated-leg-press/"},{id:"latBar",exercise:"latPulldown",catalogIds:["Wide-Grip_Lat_Pulldown"],check:"guide",name:"\u5BBD\u63E1\u80F8\u524D\u4E0B\u62C9",device:"\u9AD8\u4F4D\u6ED1\u8F6E",contacts:"\u5927\u817F\u5728\u538B\u57AB\u4E0B\uFF0C\u53CC\u624B\u6B63\u63E1\u6A2A\u6746\u3002",motion:"\u4ECE\u4E0A\u65B9\u4F38\u81C2\u4F4D\u5C06\u8098\u5411\u4E0B\u5E26\uFF0C\u6A2A\u6746\u62C9\u5411\u4E0A\u80F8\u524D\uFF0C\u518D\u63A7\u5236\u62AC\u56DE\u3002",target:"\u80CC\u9614\u808C\u4E3A\u4E3B\uFF0C\u8098\u5C48\u808C\u534F\u540C",source:"https://www.strengthlog.com/lat-pulldown-with-pronated-grip/"},{id:"cableRow",exercise:"cableRow",catalogIds:["Seated_Cable_Rows"],check:"guide",name:"\u5750\u59FF\u7EF3\u7D22\u5212\u8239",device:"\u4F4E\u4F4D\u6ED1\u8F6E",contacts:"\u5750\u5728\u957F\u51F3\u4E0A\uFF0C\u53CC\u811A\u8E29\u7A33\u652F\u6491\u9762\uFF0C\u53CC\u624B\u63E1\u628A\u3002",motion:"\u624B\u67C4\u4ECE\u524D\u65B9\u62C9\u5411\u8179\u90E8\uFF0C\u518D\u4F38\u81C2\u56DE\u5230\u524D\u65B9\u3002",target:"\u80CC\u9614\u808C\u3001\u659C\u65B9\u808C\u548C\u83F1\u5F62\u808C\uFF0C\u8098\u5C48\u808C\u534F\u540C",source:"https://www.strengthlog.com/cable-close-grip-seated-row/"},{id:"barPress",exercise:"benchPress",catalogIds:["Barbell_Bench_Press_-_Medium_Grip"],check:"guide",name:"\u5E73\u677F\u6760\u94C3\u5367\u63A8",device:"\u6760\u94C3\u4E0E\u5E73\u51F3",contacts:"\u4E0A\u80CC\u4E0E\u81C0\u90E8\u63A5\u89E6\u5E73\u51F3\uFF0C\u53CC\u624B\u63E1\u540C\u4E00\u6839\u6760\u3002",motion:"\u5C48\u8098\u4E0B\u653E\u81F3\u80F8\u524D\uFF0C\u518D\u5411\u4E0A\u63A8\u56DE\u3002",target:"\u80F8\u5927\u808C\u4E3A\u4E3B\uFF0C\u80B1\u4E09\u5934\u808C\u548C\u4E09\u89D2\u808C\u524D\u675F\u534F\u540C",source:"https://www.strengthlog.com/bench-press/"},{id:"pullup",exercise:"pullup",catalogIds:["Pullups"],check:"guide",name:"\u6B63\u63E1\u5F15\u4F53\u5411\u4E0A",device:"\u5355\u6760",contacts:"\u53CC\u624B\u63E1\u4F4F\u56FA\u5B9A\u6A2A\u6746\uFF0C\u8EAB\u4F53\u5728\u6760\u4E0B\u60AC\u5782\u3002",motion:"\u5C48\u8098\u5E26\u52A8\u8EAB\u4F53\u4E0A\u62C9\uFF0C\u968F\u540E\u63A7\u5236\u4E0B\u964D\u3002",target:"\u80CC\u9614\u808C\u4E3A\u4E3B\uFF0C\u8098\u5C48\u808C\u534F\u540C",source:"https://www.strengthlog.com/pull-up/"},{id:"pushdownBar",exercise:"pushdown",catalogIds:["Triceps_Pushdown"],check:"guide",name:"\u76F4\u6746\u7EF3\u7D22\u4E0B\u538B",device:"\u9AD8\u4F4D\u6ED1\u8F6E",contacts:"\u53CC\u624B\u63E1\u6746\uFF0C\u4E0A\u81C2\u9760\u8FD1\u8EAF\u5E72\u3002",motion:"\u4ECE\u5C48\u8098\u4F4D\u5411\u4E0B\u4F38\u8098\uFF0C\u968F\u540E\u63A7\u5236\u56DE\u4F4D\u3002",target:"\u80B1\u4E09\u5934\u808C",source:"https://www.acefitness.org/resources/everyone/exercise-library/185/triceps-pushdowns/"},{id:"pushdownRope",exercise:"pushdown",catalogIds:["Triceps_Pushdown_-_Rope_Attachment"],check:"guide",name:"\u7EF3\u5934\u4E0B\u538B",device:"\u9AD8\u4F4D\u6ED1\u8F6E",contacts:"\u53CC\u624B\u5206\u522B\u63E1\u4F4F\u7EF3\u5934\uFF0C\u4E0A\u81C2\u9760\u8FD1\u8EAF\u5E72\u3002",motion:"\u5411\u4E0B\u4F38\u8098\uFF0C\u518D\u5C48\u8098\u56DE\u4F4D\u3002\u4E24\u7EF3\u5934\u95F4\u8DDD\u53EF\u53D8\u3002",target:"\u80B1\u4E09\u5934\u808C",source:"https://www.acefitness.org/resources/everyone/exercise-library/3/triceps-pressdown/"},{id:"cableCurl",exercise:"info",catalogIds:["Standing_Biceps_Cable_Curl"],check:"guide",name:"\u7AD9\u59FF\u7EF3\u7D22\u5F2F\u4E3E",device:"\u4F4E\u4F4D\u6ED1\u8F6E",contacts:"\u9762\u5411\u6ED1\u8F6E\uFF0C\u53CC\u624B\u63E1\u628A\uFF0C\u4E0A\u81C2\u9760\u8FD1\u8EAF\u5E72\u3002",motion:"\u5C48\u8098\u5C06\u63E1\u628A\u5411\u80A9\u90E8\u63D0\u8D77\uFF0C\u518D\u6CBF\u539F\u8DEF\u5F84\u4E0B\u653E\u3002",target:"\u80B1\u4E8C\u5934\u808C\u4E3A\u4E3B\uFF0C\u80B1\u808C\u53C2\u4E0E",source:"https://www.puregym.com/exercises/arms-and-shoulders/bicep-curl/cable-bicep-curls/"}];function Jd(i,e){return Pc.find(t=>t.exercise!=="info"&&t.exercise===i&&t.id===e)??null}function $d(i,e){let t=i?.p?.[e],n=i?.w?.[e];return!!t&&!!n&&Number.isFinite(n.x+n.y+n.z)&&t.x>=0&&t.x<=1&&t.y>=0&&t.y<=1&&Math.min(t.visibility??0,n.visibility??0,t.presence??1,n.presence??1)>=.45}function r0(i,e,t){let s=[11+e,13+e,15+e].map((h,u)=>$d(i,h)?"":["\u80A9","\u8098","\u8155"][u]).join(""),r={missing:s,flip:!1,unsafe:!1,elbowUnsafe:!1};if(s||!$d(i,23+e)||!(t>0))return{state:r};let o=(h,u)=>{let d=i.p,f=i.w;return{x:(d[u].x-d[h].x)*t,y:d[u].y-d[h].y,dx:f[u].x-f[h].x,dy:f[u].y-f[h].y,z:f[u].z-f[h].z}},a=o(11+e,23+e),c=Math.hypot(a.x,a.y),l=Math.hypot(a.dx,a.dy,a.z);return c<.075||l<.12?{state:r}:{state:r,image:c,world:l,torso:a,links:[o(11+e,15+e),o(13+e,15+e),o(11+e,13+e)]}}function o0(i,e,t){if(!i?.links||!e.links||!(t>0&&t<=.135))return!1;let n=Math.min(i.world,e.world),s=Math.min(i.image,e.image),r=i.torso,o=e.torso;if(Math.hypot(r.dx-o.dx,r.dy-o.dy,r.z-o.z)>.25*n)return!1;let a=e.links.map((c,l)=>{let h=i.links[l];return c.z*h.z<0&&Math.abs(c.z-h.z)>.45*n&&Math.hypot(c.x-h.x,c.y-h.y)<.1*s});return a[2]&&(i.state.elbowUnsafe=e.state.elbowUnsafe=!0),a.some(Boolean)}function Ys(i,e){let t=[];return i.map((n,s)=>[0,1].map(r=>{let o=r0(n,r,e??n?.aspect);return s&&o0(t[r],o,n?.t-i[s-1]?.t)&&(o.state.flip=!0,t[r].state.unsafe=o.state.unsafe=!0),t[r]=o,o.state}))}function Qd(i){return i.map((e,t)=>{let n=t?"\u53F3":"\u5DE6";return e.missing?n+e.missing+"\u4F4E\u53EF\u4FE1":e.flip?n+"\u81C2\u6DF1\u5EA6\u7A81\u53D8":e.unsafe?n+"\u81C2\u6DF1\u5EA6\u5F85\u6838\u5BF9":""}).filter(Boolean).join(" \xB7 ")}var ca=i=>({status:"unknown",side:null,text:i}),Zs=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y);function hs(i,e,t=.5){let n=i.map(s=>s[e]).sort((s,r)=>s-r);return n[Math.floor(t*(n.length-1))]}function a0(i,e,t){function n(g){let _=i.p?.[g];if(!_||![_.x,_.y].every(Number.isFinite)||_.x<0||_.x>1||_.y<0||_.y>1)return null;let p=Math.min(_.visibility,i.w==null?_.visibility:i.w[g]?.visibility);return p>=.6&&p<=1?{x:_.x*e,y:_.y,q:p}:null}let s=n(23+t),r=n(25+t),o=n(27+t);if(!s||!r||!o)return null;let a=Zs(s,r),c=Zs(r,o)/a;if(a<.07||c<.45||c>1.7)return null;let l=(r.x-s.x)/a,h=(r.y-s.y)/a,u=n(11+t),d=n(24-t),f=n(26-t);return Math.abs(h)>.58||u&&s.y-u.y<.6*Zs(s,u)||d&&Zs(s,d)>.5*a||f&&Zs(r,f)>.55*a?null:{x:s.x,y:s.y,length:a,dx:l,dy:h,q:Math.min(s.q,r.q,o.q)}}function ef(i,e){if(!Array.isArray(i))return[];let t=y=>i.map(()=>ca(y));if(!Number.isFinite(e)||e<=0||i.some((y,x)=>!Number.isFinite(y?.t)||x&&y.t<=i[x-1].t))return t("\u753B\u5E45\u6216\u65F6\u95F4\u4FE1\u606F\u4E0D\u8DB3\uFF0C\u65E0\u6CD5\u6838\u5BF9\u819D\u70B9\u3002");let n=[0,1].map(y=>i.map(x=>a0(x,e,y))),s=y=>y.reduce((x,w)=>x+(w?.q??0),0),r=s(n[1])>s(n[0])?1:0,o=["\u5DE6","\u53F3"][r],a=n[r],c=a.filter(Boolean);if(c.length<Math.max(8,.4*i.length))return t("\u4FA7\u9762\u5750\u59FF\u6216\u540C\u4FA7\u9ACB\u819D\u8E1D\u4E0D\u591F\u6E05\u6670\uFF0C\u65E0\u6CD5\u6838\u5BF9\u3002");let l=y=>hs(c,y,.9)-hs(c,y,.1),h=hs(c,"length"),u="\u753B\u9762\u4F4D\u7F6E\u6216\u5C3A\u5EA6\u53D8\u5316\u8F83\u5927\uFF0C\u65E0\u6CD5\u6838\u5BF9\u819D\u70B9\u3002";if(Math.hypot(l("x"),l("y"))>.35*h||l("length")>.3*h)return t(u);let d={x:hs(c,"x"),y:hs(c,"y")},f=hs(c,"dx"),g=hs(c,"dy"),_=y=>Math.hypot(y.dx-f,y.dy-g),p=y=>Zs(y,d)<=.22*h&&Math.abs(y.length/h-1)<=.18;if(c.filter(y=>p(y)&&_(y)<=.12).length<=c.length/2)return t("\u7F3A\u5C11\u7A33\u5B9A\u7684\u540C\u4FA7\u5927\u817F\u53C2\u7167\uFF0C\u6682\u4E0D\u6BD4\u8F83\u819D\u70B9\u3002");let m=a.map(y=>{if(!y)return ca("\u540C\u4FA7\u5173\u952E\u70B9\u906E\u6321\u6216\u6295\u5F71\u4E0D\u6E05\uFF0C\u65E0\u6CD5\u6838\u5BF9\u3002");if(!p(y))return ca(u);let x=_(y);return x>.16?ca("\u819D\u70B9\u77ED\u6682\u504F\u79FB\uFF0C\u6682\u4E0D\u5224\u65AD\u3002"):{status:"ok",side:o,ratio:x,text:o+"\u819D\u76F8\u5BF9\u9ACB\u7684\u6295\u5F71\u65B9\u5411\u8F83\u7A33\u5B9A\u3002"}}),b=y=>a[y]&&p(a[y])&&_(a[y])>.16;for(let y=0;y<i.length;){if(!b(y)){y++;continue}let x=y+1;for(;b(x)&&i[x].t-i[x-1].t<=.2;)x++;if(x-y>=3&&i[x-1].t-i[y].t>=.12)for(let w=y;w<x;w++)m[w]={status:"review",side:o,ratio:_(a[w]),text:o+"\u819D\u76F8\u5BF9\u9ACB\u7684\u6295\u5F71\u6301\u7EED\u504F\u79FB\uFF0C\u8BF7\u56DE\u770B\u5750\u59FF\u548C\u955C\u5934\u3002"};y=x}return m}var l0=new Set(["curl","raise","oneRow","shoulderPress","barRow","climber","benchPress","latPulldown","cableRow","pushdown","pullup","legExtension","legCurl","legPress","lyingLegRaise"]),c0={left:"\u5DE6\u4FA7\u5F80\u8FD4\u660E\u663E\uFF0C\u53F3\u4FA7\u6D3B\u52A8\u5E45\u5EA6\u8F83\u5C0F\u3002",right:"\u53F3\u4FA7\u5F80\u8FD4\u660E\u663E\uFF0C\u5DE6\u4FA7\u6D3B\u52A8\u5E45\u5EA6\u8F83\u5C0F\u3002",together:"\u53CC\u4FA7\u540C\u6B65\u5F80\u8FD4\u3002",alternate:"\u5DE6\u53F3\u5CF0\u503C\u4EA4\u9519\uFF0C\u5C5E\u4E8E\u4EA4\u66FF\u52A8\u4F5C\u5019\u9009\u3002",unknown:"\u53CC\u4FA7\u8FD0\u52A8\u8BC1\u636E\u4E0D\u8DB3\uFF0C\u6682\u4E0D\u5224\u65AD\u3002"},tf=i=>i.reduce((e,t)=>e+t,0)/i.length;function h0(i,e){let t=tf(i),n=tf(e),s=0,r=0,o=0;for(let a=0;a<i.length;a++){let c=i[a]-t,l=e[a]-n;s+=c*c,r+=l*l,o+=c*l}return s>1e-6&&r>1e-6?Math.max(-1,Math.min(1,o/Math.sqrt(s*r))):null}function u0(i,e){let t=[],n=null,s=null,r=0;for(let[o,a]of i.entries()){n?.window!==a.window&&(n=s=null,r=0);let c=a.level[e];if(c<=.3)s&&a.t-n.t>=.28&&t.push({...s,side:e}),n=a,s=null,r=0;else if(n&&(r=c>=.7?r+1:0,r>=2)){let l=i[o-1].level[e]>c?i[o-1]:a;(!s||l.level[e]>s.level[e])&&(s=l)}}return t}function d0(i,e,t,n){let s=[0,1].map(h=>u0(i,h)),r=+(e[1]>e[0]),o=1-r;if(e[r]<30||s[r].length<2)return"unknown";if(e[o]<=Math.min(24,.4*e[r])&&t[o].reps.at(-1)===0)return r?"right":"left";if(e[o]<Math.max(30,.5*e[r])||s[o].length<2)return"unknown";let a=s.flat().sort((h,u)=>h.t-u.t);if(n>=.7&&s.every(h=>h.filter(u=>u.level[1-u.side]>=.6).length>=.75*h.length))return"together";let c=0,l=0;for(let[h,u]of a.entries()){let d=a[h-1];if(u.level[1-u.side]>.45)return"unknown";if(d?.window===u.window){if(d.side===u.side||u.t-d.t<.16)return"unknown";c++}else c=1;l=Math.max(l,c)}return l>=4&&n!=null&&n<0?"alternate":"unknown"}function nf(i,e,t=null){if(!l0.has(e))return null;let n=[0,1].map(u=>Ed(i,e,u,t?.[u])),s=[],r=0;for(let[u,d]of i.entries()){let f=n.map(_=>_.angle[u]);if(!f.every(Number.isFinite))continue;let g=s.at(-1);g&&(!Number.isFinite(d.t-g.t)||d.t<=g.t||d.t-g.t>.2||u!==g.i+1)&&r++,s.push({i:u,t:d.t,values:f,window:r})}let o=s.length,a=i.length?o/i.length:0,c=i.every((u,d)=>Number.isFinite(u?.t)&&(!d||u.t>i[d-1].t)),l={tracks:n,shared:o,coverage:a,ranges:[null,null],low:[null,null],correlation:null},h="unknown";if(c&&o>=12&&a>=.65){let u=[0,1].map(g=>s.map(_=>_.values[g])),d=u.map(g=>g.slice().sort((_,p)=>_-p)),f=(g,_)=>d[g][Math.round(_*(o-1))];l.low=[0,1].map(g=>f(g,.05)),l.ranges=[0,1].map(g=>f(g,.95)-f(g,.05)),l.correlation=h0(...u);for(let g of s)g.level=g.values.map((_,p)=>(_-f(p,.05))/Math.max(1,l.ranges[p]));h=d0(s,l.ranges,n,l.correlation)}return{...l,mode:h,summary:c0[h]}}var Lc=i=>Pc.filter(e=>e.exercise!=="info"&&(i==="backSquat"?e.check==="backBar":e.exercise===i&&e.check!=="backBar"));function sf(i,e,t,n,s){let r=Jd(e,n),o=["curl","oneRow","shoulderPress","barRow","benchPress","latPulldown","cableRow","pushdown","pullup"].includes(e),a=o||r?.check==="backBar"?Ys(i,t):null,c=o?[0,1].map(d=>a.map(f=>!!f[d].missing||f[d].unsafe)):null,l=nf(i,e,c),h=r?.check==="seatPivot"?ef(i,t):null;if(!r&&!l)return null;let u=e==="oneRow"?{\u5DE6:"left",\u53F3:"right"}[s]:null;return{gear:r,arms:a,pivot:h,sides:l,name:e,measured:u,focus:"auto"}}function rf(i,e,t){if(!i?.sides)return t.cells;let{tracks:n,mode:s}=i.sides,r=n.map(c=>Number.isFinite(c.angle[e]));if(!r.some(Boolean))return[];let o=i.focus==="auto"?i.name==="oneRow"&&s==="unknown"?i.measured:s:i.focus;if(!o)return[];let a=r.map((c,l)=>c&&(o==="left"?l===0:o==="right"?l===1:o==="alternate"?n[l].angle[e]>=i.sides.low[l]+.45*i.sides.ranges[l]:!0));return a.some(Boolean)?t.role==="\u7A33\u5B9A"&&i.focus==="auto"?t.cells:t.cells.filter(c=>a[c%2===1?0:1]):[]}function f0(i,e){let t=i.arms?Qd(i.arms[e]):"",n=[];return i.measured&&i.sides.mode==="unknown"&&i.focus==="auto"&&n.push("\u4EC5\u6807\u6D4B\u89D2\u4FA7"),i.sides&&n.push(...i.sides.tracks.map((s,r)=>{let o=s.angle[e];return(r?"\u53F3 ":"\u5DE6 ")+(Number.isFinite(o)?o.toFixed(0)+"\xB0"+(i.name==="lyingLegRaise"?"":" \xB7 "+s.reps[e]+"\u6B21"):"\u672A\u77E5")})),t&&n.push(t),i.pivot&&n.push(i.pivot[e].text),i.gear?.check==="backBar"&&n.push(i.unlocked?"\u65E0\u63E1\u6760\u7EA6\u675F":"\u63E1\u8DDD\u7531\u6A21\u578B\u8BBE\u5B9A"),{message:n.join("\u3000"),warn:!!t||!!i.pivot&&i.pivot[e].status!=="ok"}}function of(i,e,t=i.ownerDocument){let n=(f,g,_)=>{let p=t.createElement(f);return g&&(p.textContent=g),_&&(p.className=_),p},s=n("div",null,"inspectHead"),r=n("strong"),o=n("select");o.setAttribute("aria-label","\u6559\u5B66\u808C\u7FA4\u663E\u793A\u4FA7");for(let[f,g]of[["auto","\u81EA\u52A8\u5206\u4FA7"],["left","\u53EA\u770B\u5DE6\u4FA7"],["right","\u53EA\u770B\u53F3\u4FA7"]]){let _=n("option",g);_.value=f,o.append(_)}let a=n("details"),c=n("summary","\u4F9D\u636E\u4E0E\u9650\u5236"),l=n("div"),h=n("a","\u67E5\u770B\u7EC3\u6CD5\u51FA\u5904 \u2197");h.target="_blank",h.rel="noopener noreferrer";let u=n("div",null,"inspectState");s.append(r,o),a.append(c,l,h),i.replaceChildren(s,u,a);let d;return o.onchange=()=>{d&&(d.focus=o.value,e())},(f,g,_=!0)=>{if(i.hidden=!f,!f){d=null;return}if(f!==d){d=f;let{gear:y,sides:x}=f,w=[y?.name,x?"\u5206\u4FA7\u8BD5\u9A8C \xB7 "+x.summary:""].filter(Boolean);r.textContent=w.join(" \xB7 "),o.hidden=!x,o.value=f.focus,a.open=!1,h.hidden=!y,y&&(h.href=y.source);let T=[];y&&(T.push(y.device+" \xB7 "+y.contacts+y.motion,"\u6559\u5B66\u808C\u7FA4 \xB7 "+y.target),T.push(y.check==="backBar"?"\u80CC\u6760\u6309 72 cm \u63E1\u8DDD\u548C\u53CC\u811A\u652F\u6491\u63A8\u65AD\uFF0C\u4E0D\u80FD\u636E\u6B64\u5224\u65AD\u677E\u624B\u3001\u503E\u659C\u6216\u5B9E\u9645\u53D7\u529B\u3002":y.check==="seatPivot"?"\u4EC5\u6838\u5BF9\u4FA7\u62CD\u65F6\u819D\u76F8\u5BF9\u9ACB\u7684\u4E8C\u7EF4\u65B9\u5411\uFF0C\u672A\u6D4B\u5668\u68B0\u8F74\u6216\u63A5\u89E6\u538B\u529B\u3002":"\u6309\u6307\u5B9A\u7EC3\u6CD5\u8BB2\u89E3\uFF0C\u672A\u68C0\u6D4B\u5668\u6750\u6216\u7EA6\u675F\u5668\u68B0\u8F68\u8FF9\u3002")),x&&(x.ranges.every(Number.isFinite)?T.push("\u5171\u540C\u53EF\u6D4B "+x.shared+" \u5E27 \xB7 \u89D2\u5EA6\u5E45\u5EA6\uFF08P95\u2212P05\uFF09\u5DE6 "+x.ranges[0].toFixed(1)+"\xB0 / \u53F3 "+x.ranges[1].toFixed(1)+"\xB0"):T.push("\u4E24\u4FA7\u5171\u540C\u53EF\u6D4B "+x.shared+" \u5E27\uFF0C\u672A\u786E\u8BA4\u4E24\u4FA7\u662F\u5426\u540C\u6B65\u3002"),T.push("\u5DE6\u53F3\u6309\u4EBA\u7269\u81EA\u8EAB\u6807\u8BB0\u3002\u5404\u4FA7\u6B21\u6570\u72EC\u7ACB\uFF0C\u4E0D\u80FD\u76F8\u52A0\u3002\u672A\u77E5\u4E0D\u4EE3\u8868\u9759\u6B62\u3002\u53EA\u770B\u4E00\u4FA7\u4EC5\u7B5B\u9009\u6559\u5B66\u7740\u8272\uFF0C\u4E0D\u6539\u53D8\u4E3B\u8BA1\u6B21\u3002"),f.name==="lyingLegRaise"&&T.push("\u5206\u4FA7\u53EA\u770B\u5C48\u9ACB\u5E45\u5EA6\uFF0C\u5355\u817F\u62AC\u8D77\u4E0D\u80FD\u4F5C\u4E3A\u53CC\u817F\u52A8\u4F5C\u8BA1\u6B21\u3002")),l.textContent=T.join(`
`),c.textContent=y?"\u5668\u6750\u8BF4\u660E\u4E0E\u76EE\u6807\u808C\u7FA4":"\u5206\u4FA7\u8BFB\u6570\u8BF4\u660E"}let{message:p,warn:m}=f0(f,g),b=!_&&f.sides?.tracks.some(y=>Number.isFinite(y.angle[g]));u.hidden=!p,u.textContent=(b?"\u4E3B\u89D2\u5EA6\u7F3A\u6D4B\uFF0C\u4EC5\u6309\u53EF\u6D4B\u4FA7\u7740\u8272\u3002":"")+p,u.setAttribute("data-warn",String(m||!!b))}}var af=[[3,5],[4,6],[5,6],[5,7,9],[6,8,10],[5,11,12,6],[11,13,15],[12,14,16]],p0=[[15,19,18,17,15],[16,22,21,20,16]],lf=[[9,91],[10,112]];for(let i of[91,112])for(let e=i+1;e<i+21;e+=4)lf.push([i,e,e+1,e+2,e+3]);function _i(i,e,t=!1){let n=Array.from({length:e-i+1},(s,r)=>i+r);return t&&n.push(i),n}var m0=[_i(23,39),_i(40,44),_i(45,49),_i(50,53),_i(54,58),_i(59,64,!0),_i(65,70,!0),_i(71,82,!0),_i(83,90,!0)],Ks="#071823d9",Dc="#47fadc",ha="#ffcd61",ua=i=>i&&Number.isFinite(i[0])&&Number.isFinite(i[1])&&i[0]>=0&&i[0]<600&&i[1]>=0&&i[1]<720;function g0(i){return i>=11&&i<=14?.12:i>=3&&i<=16||i===91||i===112?.18:i>=17&&i<=22?.25:.3}function cf(i,e,t,n=!1){let s=i?.getContext("2d");if(!s||!i.width||!i.height)return 0;let r=Array.from({length:133},(d,f)=>{if(!n&&(f<3||f>=23&&f<=90))return null;let g=e?.pts?.[f];return ua(g)&&Number.isFinite(g[2])&&g[2]>=g0(f)?g:null});s.save(),s.setTransform(i.width/600,0,0,i.height/720,0,0),s.clearRect(0,0,600,720),s.globalAlpha=1,s.lineCap=s.lineJoin="round",s.shadowBlur=0,s.setLineDash([]);function o(d,f,g){g&&(s.lineWidth=d+g,s.strokeStyle=Ks,s.stroke()),s.lineWidth=d,s.strokeStyle=f,s.stroke()}function a(d,f,g,_,p=!1){s.beginPath();for(let m of d)for(let b=1;b<m.length;b++){let y=r[m[b-1]],x=r[m[b]];!y||!x||Math.min(y[2],x[2])<.18!==p||(s.moveTo(y[0],y[1]),s.lineTo(x[0],x[1]))}o(f,g,_)}function c(d,f,g,_,p){s.beginPath(),s.arc(d[0],d[1],f,0,2*Math.PI),g&&(s.fillStyle=g,s.fill()),_&&o(p,_)}let l=t?.left,h=t?.right;ua(l)&&ua(h)&&(s.beginPath(),s.moveTo(l[0],l[1]),s.lineTo(h[0],h[1]),o(4.4,ha,4)),a(af,3.5,Dc,3),s.setLineDash([7,6]),a(af,3,"#96dfd6",2.5,!0),s.setLineDash([]),a(p0,2.6,Dc,2.4),n&&a(m0,1.15,"#b2fff3",.9),a(lf,1.65,Dc,1.6);let u=0;for(let d=0;d<r.length;d++){let f=r[d];if(f){if(d>=91){let g=(d-(d<112?91:112))%4===0;c(f,g?2.45:1.65,g?ha:"#efffff",Ks,.8)}else if(d>=23||d<3)c(f,d<3?2.1:1.15,"#e0fff9",Ks,.65);else{let g=d<=16?d%2===1:d<20,_=d>=17||d<5?3.3:4.8;c(f,_,g?ha:"#fff",Ks,1.8)}u++}}for(let d of[l,h])ua(d)&&(c(d,11,Ks,Ks,5),c(d,11,null,ha,3.2),c(d,4,"#fff"));return s.restore(),u}async function hf(i,e,t,n,s){let r=T=>document.getElementById(T),o=i.video,a=document.createElement("canvas");if(o.seeking&&await new Promise((T,A)=>{let R=setTimeout(()=>A(Error("\u539F\u7247\u5B9A\u4F4D\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")),5e3);o.addEventListener("seeked",()=>{clearTimeout(R),T()},{once:!0})}),o.readyState<2)throw Error("\u9700\u8981\u5148\u52A0\u8F7D\u539F\u7247");a.width=1600,a.height=1080;let c=a.getContext("2d"),l="#f3f8ff",h="#a4b9cf",u="#75edd3";function d(T,A,R,M,v=l,C=!1,D=1450){c.fillStyle=v,c.font=(C?"600 ":"")+M+'px "Segoe UI","Microsoft YaHei",sans-serif',c.fillText(T,A,R,D)}let f=(T,A,R,M,v)=>{c.fillStyle=v,c.fillRect(T,A,R,M)};function g(T,A,R,M,v,C,D){let B=Math.min(C/A,D/R);c.drawImage(T,M+(C-B*A)/2,v+(D-B*R)/2,B*A,B*R)}f(0,0,1600,1080,"#0b121c"),d("\u52A8\u4F5C\u7814\u7A76\u5BA4    /    MOTION STUDIO",50,55,21,u,!0),d(r("title").textContent+"    \xB7    "+i.name,50,113,36,l,!0,1020),d("\u539F\u7247\u65F6\u95F4  "+i.frames[e].t.toFixed(2)+" s   /   \u7B2C "+(e+1)+" \u5E27",1165,107,24,h);let _=152,p=740,m=720;f(50,_,p,m,"#121f2d");let b=c.createRadialGradient(1180,494,55,1180,494,560);b.addColorStop(0,"#283f54"),b.addColorStop(1,"#101a28"),f(810,_,p,m,b),d(n?"01   \u539F\u7247\u4E0E\u5173\u952E\u70B9":"01   \u539F\u7247",80,199,22,h,!0);let y=i.ik&&r("forces").classList.contains("on")&&!r("bones").classList.contains("on");d(y?"02   OpenSim IK   /   \u5047\u8BBE\u8D1F\u91CD "+i.kg+" kg   \xB7   \u808C\u8089\u62C9\u529B\u4F30\u8BA1":"02   \u4E09\u7EF4\u59FF\u6001\u4F30\u8BA1",840,199,22,h,!0),g(o,o.videoWidth,o.videoHeight,70,221,700,627),n&&g(r("overlay"),o.videoWidth,o.videoHeight,70,221,700,627);let x=t();g(x,x.width,x.height,825,198,710,670),d(i.ex.joint+"  "+r("metricVal").textContent,50,928,30,u,!0),d(r("phase").textContent+"    "+r("count").textContent,496,927,26,l,!0);let w=[["\u4E3B\u529B","#ff7562"],["\u534F\u540C","#ffca56"],["\u7A33\u5B9A","#48ddc9"]];if(y)if(!cs(i.sim,e))d("\u529B\u77E9\u6B8B\u5DEE\u8D85\u8FC7 1 N\xB7m\uFF0C\u5DF2\u9690\u85CF\u62C9\u529B",1120,926,22,"#ffbe67");else{let T=c.createLinearGradient(1110,0,1450,0);i.sim.scale.forEach(([A,R],M)=>T.addColorStop(M/(i.sim.scale.length-1),R)),f(1110,913,340,9,T),d("0",1080,925,20),d("1900 N",1467,925,20)}else if(i.ex.muscles.length&&!r("bones").classList.contains("on"))for(let T=0;T<3;T++){let[A,R]=w[T],M=1148+T*140;c.fillStyle=R,c.beginPath(),c.arc(M,918,8,0,2*Math.PI),c.fill(),d(A,M+19,926,22)}return d(y?"Gait2392 \u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u5B9E\u6D4B\u808C\u529B\u3002\u53CC\u4FA7\u5BF9\u79F0\uFF0C\u8272\u6807\u5206\u6BB5\u63D2\u503C\uFF0C\u5171\u7528\u5206\u533A\u53D6\u5355\u675F\u6700\u5927\u503C\u3002   "+r("limitsIK").textContent:s+"   \xB7   \u808C\u8089\u989C\u8272\u4EC5\u4E3A\u4F5C\u7528\u793A\u610F\uFF0C\u672A\u6D4B\u808C\u529B\u3002",50,979,21,h,!1,1490),d(i.example?i.example.credit+"    /    \u89C6\u9891\u88C1\u526A\u4E0E\u6807\u6CE8 \xB7 \u540C\u8BB8\u53EF\u5171\u4EAB":"\u89C6\u9891\u59FF\u6001\u4F30\u8BA1    /    MediaPipe Pose Landmarker",50,1036,18,h),d("\u89E3\u5256\u6A21\u578B  human-muscle-rig \xB7 Robin Neubauer / BodyParts3D \xB7 CC BY 4.0",866,1036,17,h,!1,670),new Promise((T,A)=>a.toBlob(R=>R?T(R):A(Error("\u5BF9\u7167\u56FE\u751F\u6210\u5931\u8D25")),"image/png"))}var Qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kf=0,yh=1,jf=2;var vh=1,Jf=2,hi=3,Yn=0,rn=1,gn=2,Ii=0,gs=1,Mh=2,bh=3,Sh=4,$f=5,ji=100,Qf=101,ep=102,tp=103,np=104,ip=200,sp=201,rp=202,op=203,Oa=204,Ba=205,ap=206,lp=207,cp=208,hp=209,up=210,dp=211,fp=212,pp=213,mp=214,nl=0,il=1,sl=2,_s=3,rl=4,ol=5,al=6,ll=7,wh=0,gp=1,_p=2,Pi=0,xp=1,yp=2,vp=3,Mp=4,bp=5,Sp=6,wp=7,ah="attached",Tp="detached",Th=300,As=301,Rs=302,cl=303,hl=304,zo=306,Ji=1e3,ei=1001,ur=1002,Gt=1003,ul=1004;var Cs=1005;var sn=1006,Ar=1007;var jn=1008;var Jn=1009,Eh=1010,Ah=1011,Rr=1012,dl=1013,ts=1014,Ln=1015,Cr=1016,fl=1017,pl=1018,Ir=1020,Rh=35902,Ch=35899,Ih=1021,Ph=1022,on=1023,dr=1026,Pr=1027,ml=1028,gl=1029,Lh=1030,_l=1031;var xl=1033,Vo=33776,Ho=33777,Go=33778,Wo=33779,yl=35840,vl=35841,Ml=35842,bl=35843,Sl=36196,wl=37492,Tl=37496,El=37808,Al=37809,Rl=37810,Cl=37811,Il=37812,Pl=37813,Ll=37814,Dl=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,kl=37821,zl=36492,Vl=36494,Hl=36495,Gl=36283,Wl=36284,Xl=36285,ql=36286;var xs=2300,ys=2301,Fa=2302,lh=2400,ch=2401,hh=2402,Ep=2500;var Dh=0,Xo=1,Lr=2,Ap=3200,Rp=3201;var Nh=0,Cp=1,Li="",wt="srgb",Wt="srgb-linear",ho="linear",rt="srgb";var ms=7680;var uh=519,Ip=512,Pp=513,Lp=514,Uh=515,Dp=516,Np=517,Up=518,Fp=519,ka=35044;var Fh="300 es",Xn=2e3,uo=2001;var ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uf=1234567,lo=Math.PI/180,vs=180/Math.PI;function qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function Oh(i,e){return(i%e+e)%e}function _0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function x0(i,e,t){return i!==e?(t-i)/(e-i):0}function co(i,e,t){return(1-t)*i+t*e}function y0(i,e,t,n){return co(i,e,1-Math.exp(-t*n))}function v0(i,e=1){return e-Math.abs(Oh(i,e*2)-e)}function M0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function b0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function S0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function w0(i,e){return i+Math.random()*(e-i)}function T0(i){return i*(.5-Math.random())}function E0(i){i!==void 0&&(uf=i);let e=uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function A0(i){return i*lo}function R0(i){return i*vs}function C0(i){return(i&i-1)===0&&i!==0}function I0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function P0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function L0(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function st(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var En={DEG2RAD:lo,RAD2DEG:vs,generateUUID:qn,clamp:Ze,euclideanModulo:Oh,mapLinear:_0,inverseLerp:x0,lerp:co,damp:y0,pingpong:v0,smoothstep:M0,smootherstep:b0,randInt:S0,randFloat:w0,randFloatSpread:T0,seededRandom:E0,degToRad:A0,radToDeg:R0,isPowerOfTwo:C0,ceilPowerOfTwo:I0,floorPowerOfTwo:P0,setQuaternionFromProperEuler:L0,normalize:st,denormalize:Wn},Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},It=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let p=1-a,m=c*d+l*f+h*g+u*_,b=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let w=Math.sqrt(y),T=Math.atan2(w,m*b);p=Math.sin(p*T)/w,a=Math.sin(a*T)/w}let x=a*b;if(c=c*p+d*x,l=l*p+f*x,h=h*p+g*x,u=u*p+_*x,p===1-a){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nc.copy(this).projectOnVector(e),this.sub(Nc)}reflect(e){return this.sub(Nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nc=new U,df=new It,We=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],b=s[1],y=s[4],x=s[7],w=s[2],T=s[5],A=s[8];return r[0]=o*_+a*b+c*w,r[3]=o*p+a*y+c*T,r[6]=o*m+a*x+c*A,r[1]=l*_+h*b+u*w,r[4]=l*p+h*y+u*T,r[7]=l*m+h*x+u*A,r[2]=d*_+f*b+g*w,r[5]=d*p+f*y+g*T,r[8]=d*m+f*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uc.makeScale(e,t)),this}rotate(e){return this.premultiply(Uc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new We;function Bh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Op(){let i=fr("canvas");return i.style.display="block",i}var ff={};function pr(i){i in ff||(ff[i]=!0,console.warn(i))}function Bp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pf=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mf=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D0(){let i={enabled:!0,workingColorSpace:Wt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===rt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rt&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wt]:{primaries:e,whitePoint:n,transfer:ho,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),i}var $e=D0();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var js,za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{js===void 0&&(js=fr("canvas")),js.width=e.width,js.height=e.height;let s=js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},N0=0,mr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=qn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Fc(s[o].image)):r.push(Fc(s[o]))}else r=Fc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?za.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var U0=0,Oc=new U,Dt=class i extends ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ei,s=ei,r=sn,o=jn,a=on,c=Jn,l=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=qn(),this.name="",this.source=new mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ji:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case ur:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ji:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case ur:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=Th;Dt.DEFAULT_ANISOTROPY=1;var tt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(f+1)/2,w=(m+1)/2,T=(h+d)/4,A=(u+_)/4,R=(g+p)/4;return y>x&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=A/n):x>w?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=R/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=A/r,s=R/r),this.set(n,s,r,t),this}let b=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(u-_)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Dt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new mr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends Va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fo=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(r,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),da.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),da.copy(n.boundingBox)),da.applyMatrix4(e.matrixWorld),this.union(da)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(eo),fa.subVectors(this.max,eo),Js.subVectors(e.a,eo),$s.subVectors(e.b,eo),Qs.subVectors(e.c,eo),Gi.subVectors($s,Js),Wi.subVectors(Qs,$s),us.subVectors(Js,Qs);let t=[0,-Gi.z,Gi.y,0,-Wi.z,Wi.y,0,-us.z,us.y,Gi.z,0,-Gi.x,Wi.z,0,-Wi.x,us.z,0,-us.x,-Gi.y,Gi.x,0,-Wi.y,Wi.x,0,-us.y,us.x,0];return!Bc(t,Js,$s,Qs,fa)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,Js,$s,Qs,fa))?!1:(pa.crossVectors(Gi,Wi),t=[pa.x,pa.y,pa.z],Bc(t,Js,$s,Qs,fa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new U,new U,new U,new U,new U,new U,new U,new U],Vn=new U,da=new Tn,Js=new U,$s=new U,Qs=new U,Gi=new U,Wi=new U,us=new U,eo=new U,fa=new U,pa=new U,ds=new U;function Bc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ds.fromArray(i,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),c=e.dot(ds),l=t.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var F0=new Tn,to=new U,kc=new U,un=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):F0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;to.subVectors(e,this.center);let t=to.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(to,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(to.copy(e.center).add(kc)),this.expandByPoint(to.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yi=new U,zc=new U,ma=new U,Xi=new U,Vc=new U,ga=new U,Hc=new U,si=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zc.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),Xi.copy(this.origin).sub(zc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ma),a=Xi.dot(this.direction),c=-Xi.dot(ma),l=Xi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zc).addScaledVector(ma,d),f}intersectSphere(e,t){yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){Vc.subVectors(t,e),ga.subVectors(n,e),Hc.crossVectors(Vc,ga);let o=this.direction.dot(Hc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Xi.subVectors(this.origin,e);let c=a*this.direction.dot(ga.crossVectors(Xi,ga));if(c<0)return null;let l=a*this.direction.dot(Vc.cross(Xi));if(l<0||c+l>o)return null;let h=-a*Xi.dot(Hc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,g,_,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,_,p)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/er.setFromMatrixColumn(e,0).length(),r=1/er.setFromMatrixColumn(e,1).length(),o=1/er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O0,e,B0)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),qi.crossVectors(n,bn),qi.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),qi.crossVectors(n,bn)),qi.normalize(),_a.crossVectors(bn,qi),s[0]=qi.x,s[4]=_a.x,s[8]=bn.x,s[1]=qi.y,s[5]=_a.y,s[9]=bn.y,s[2]=qi.z,s[6]=_a.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],b=n[3],y=n[7],x=n[11],w=n[15],T=s[0],A=s[4],R=s[8],M=s[12],v=s[1],C=s[5],D=s[9],B=s[13],N=s[2],O=s[6],z=s[10],K=s[14],H=s[3],J=s[7],X=s[11],te=s[15];return r[0]=o*T+a*v+c*N+l*H,r[4]=o*A+a*C+c*O+l*J,r[8]=o*R+a*D+c*z+l*X,r[12]=o*M+a*B+c*K+l*te,r[1]=h*T+u*v+d*N+f*H,r[5]=h*A+u*C+d*O+f*J,r[9]=h*R+u*D+d*z+f*X,r[13]=h*M+u*B+d*K+f*te,r[2]=g*T+_*v+p*N+m*H,r[6]=g*A+_*C+p*O+m*J,r[10]=g*R+_*D+p*z+m*X,r[14]=g*M+_*B+p*K+m*te,r[3]=b*T+y*v+x*N+w*H,r[7]=b*A+y*C+x*O+w*J,r[11]=b*R+y*D+x*z+w*X,r[15]=b*M+y*B+x*K+w*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],p=e[11],m=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+p*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+m*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],p=e[14],m=e[15],b=u*p*l-_*d*l+_*c*f-a*p*f-u*c*m+a*d*m,y=g*d*l-h*p*l-g*c*f+o*p*f+h*c*m-o*d*m,x=h*_*l-g*u*l+g*a*f-o*_*f-h*a*m+o*u*m,w=g*u*c-h*_*c-g*a*d+o*_*d+h*a*p-o*u*p,T=t*b+n*y+s*x+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=b*A,e[1]=(_*d*r-u*p*r-_*s*f+n*p*f+u*s*m-n*d*m)*A,e[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*m+n*c*m)*A,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*A,e[4]=y*A,e[5]=(h*p*r-g*d*r+g*s*f-t*p*f-h*s*m+t*d*m)*A,e[6]=(g*c*r-o*p*r-g*s*l+t*p*l+o*s*m-t*c*m)*A,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*A,e[8]=x*A,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*m-t*u*m)*A,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*m+t*a*m)*A,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*A,e[12]=w*A,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*p+t*u*p)*A,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*p-t*a*p)*A,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,p=o*u,m=a*u,b=c*l,y=c*h,x=c*u,w=n.x,T=n.y,A=n.z;return s[0]=(1-(_+m))*w,s[1]=(f+x)*w,s[2]=(g-y)*w,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(d+m))*T,s[6]=(p+b)*T,s[7]=0,s[8]=(g+y)*A,s[9]=(p-b)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Hn.copy(this);let l=1/r,h=1/o,u=1/a;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,t.setFromRotationMatrix(Hn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Xn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Xn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===uo)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Xn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Xn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===uo)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},er=new U,Hn=new Ve,O0=new U(0,0,0),B0=new U(1,1,1),qi=new U,_a=new U,bn=new U,gf=new Ve,_f=new It,Zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _f.setFromEuler(this),this.setFromQuaternion(_f,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},k0=0,xf=new U,tr=new It,vi=new Ve,xa=new U,no=new U,z0=new U,V0=new It,yf=new U(1,0,0),vf=new U(0,1,0),Mf=new U(0,0,1),bf={type:"added"},H0={type:"removed"},nr={type:"childadded",child:null},Gc={type:"childremoved",child:null},xt=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Zn,n=new It,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new We}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(yf,e)}rotateY(e){return this.rotateOnAxis(vf,e)}rotateZ(e){return this.rotateOnAxis(Mf,e)}translateOnAxis(e,t){return xf.copy(e).applyQuaternion(this.quaternion),this.position.add(xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yf,e)}translateY(e){return this.translateOnAxis(vf,e)}translateZ(e){return this.translateOnAxis(Mf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xa.copy(e):xa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),no.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(no,xa,this.up):vi.lookAt(xa,no,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(vi),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bf),nr.child=e,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(H0),Gc.child=e,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bf),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,e,z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(no,V0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};xt.DEFAULT_UP=new U(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new U,Mi=new U,Wc=new U,bi=new U,ir=new U,sr=new U,Sf=new U,Xc=new U,qc=new U,Yc=new U,Zc=new tt,Kc=new tt,jc=new tt,Ki=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Gn.subVectors(e,t),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Gn.subVectors(s,t),Mi.subVectors(n,t),Wc.subVectors(e,t);let o=Gn.dot(Gn),a=Gn.dot(Mi),c=Gn.dot(Wc),l=Mi.dot(Mi),h=Mi.dot(Wc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,bi.x),c.addScaledVector(o,bi.y),c.addScaledVector(a,bi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Zc.setScalar(0),Kc.setScalar(0),jc.setScalar(0),Zc.fromBufferAttribute(e,t),Kc.fromBufferAttribute(e,n),jc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Zc,r.x),o.addScaledVector(Kc,r.y),o.addScaledVector(jc,r.z),o}static isFrontFacing(e,t,n,s){return Gn.subVectors(n,t),Mi.subVectors(e,t),Gn.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Gn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,n),sr.subVectors(r,n),Xc.subVectors(e,n);let c=ir.dot(Xc),l=sr.dot(Xc);if(c<=0&&l<=0)return t.copy(n);qc.subVectors(e,s);let h=ir.dot(qc),u=sr.dot(qc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(ir,o);Yc.subVectors(e,r);let f=ir.dot(Yc),g=sr.dot(Yc);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(sr,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Sf.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Sf,a);let m=1/(p+_+d);return o=_*m,a=d*m,t.copy(n).addScaledVector(ir,o).addScaledVector(sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=Oh(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jc(o,r,e+1/3),this.g=Jc(o,r,e),this.b=Jc(o,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=kp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return $e.workingToColorSpace(Kt.copy(this),e),Math.round(Ze(Kt.r*255,0,255))*65536+Math.round(Ze(Kt.g*255,0,255))*256+Math.round(Ze(Kt.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Kt.copy(this),t);let n=Kt.r,s=Kt.g,r=Kt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=wt){$e.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,s=Kt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(ya);let n=co(Yi.h,ya.h,t),s=co(Yi.s,ya.s,t),r=co(Yi.l,ya.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Ne;Ne.NAMES=kp;var G0=0,dn=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=qn(),this.name="",this.type="Material",this.blending=gs,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=Ba,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ms,this.stencilZFail=ms,this.stencilZPass=ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==Ba&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fn=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new U,va=new Le,W0=0,Ct=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ka,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXY(t,va.x,va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ka&&(e.usage=this.usage),e}};var po=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var mo=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},X0=0,In=new Ve,$c=new xt,rr=new U,Sn=new Tn,io=new Tn,zt=new U,jt=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bh(e)?mo:po)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return $c.lookAt(e),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];io.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(Sn.min,io.min),Sn.expandByPoint(zt),zt.addVectors(Sn.max,io.max),Sn.expandByPoint(zt)):(Sn.expandByPoint(io.min),Sn.expandByPoint(io.max))}Sn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)zt.fromBufferAttribute(a,l),c&&(rr.fromBufferAttribute(e,l),zt.add(rr)),s=Math.max(s,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new U,c[R]=new U;let l=new U,h=new U,u=new U,d=new Le,f=new Le,g=new Le,_=new U,p=new U;function m(R,M,v){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[R].add(_),a[M].add(_),a[v].add(_),c[R].add(p),c[M].add(p),c[v].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,M=b.length;R<M;++R){let v=b[R],C=v.start,D=v.count;for(let B=C,N=C+D;B<N;B+=3)m(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new U,x=new U,w=new U,T=new U;function A(R){w.fromBufferAttribute(s,R),T.copy(w);let M=a[R];y.copy(M),y.sub(w.multiplyScalar(w.dot(M))).normalize(),x.crossVectors(T,M);let C=x.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,M=b.length;R<M;++R){let v=b[R],C=v.start,D=v.count;for(let B=C,N=C+D;B<N;B+=3)A(e.getX(B+0)),A(e.getX(B+1)),A(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Ct(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wf=new Ve,fs=new si,Ma=new un,Tf=new U,ba=new U,Sa=new U,wa=new U,Qc=new U,Ta=new U,Ef=new U,Ea=new U,Et=class extends xt{constructor(e=new jt,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ta.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Qc.fromBufferAttribute(u,e),o?Ta.addScaledVector(Qc,h):Ta.addScaledVector(Qc.sub(t),h))}t.add(Ta)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(r),fs.copy(e.ray).recast(e.near),!(Ma.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Ma,Tf)===null||fs.origin.distanceToSquared(Tf)>(e.far-e.near)**2))&&(wf.copy(r).invert(),fs.copy(e.ray).applyMatrix4(wf),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],b=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let x=b,w=y;x<w;x+=3){let T=a.getX(x),A=a.getX(x+1),R=a.getX(x+2);s=Aa(this,m,e,n,l,h,u,T,A,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let b=a.getX(p),y=a.getX(p+1),x=a.getX(p+2);s=Aa(this,o,e,n,l,h,u,b,y,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=o[p.materialIndex],b=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let x=b,w=y;x<w;x+=3){let T=x,A=x+1,R=x+2;s=Aa(this,m,e,n,l,h,u,T,A,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let b=p,y=p+1,x=p+2;s=Aa(this,o,e,n,l,h,u,b,y,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function q0(i,e,t,n,s,r,o,a){let c;if(e.side===rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Yn,a),c===null)return null;Ea.copy(a),Ea.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ea);return l<t.near||l>t.far?null:{distance:l,point:Ea.clone(),object:i}}function Aa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ba),i.getVertexPosition(c,Sa),i.getVertexPosition(l,wa);let h=q0(i,e,t,n,ba,Sa,wa,Ef);if(h){let u=new U;Ki.getBarycoord(Ef,ba,Sa,wa,u),s&&(h.uv=Ki.getInterpolatedAttribute(s,a,c,l,u,new Le)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,a,c,l,u,new Le)),o&&(h.normal=Ki.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new U,materialIndex:0};Ki.getNormal(ba,Sa,wa,d.normal),h.face=d,h.barycoord=u}return h}var _r=class i extends jt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(u,2));function g(_,p,m,b,y,x,w,T,A,R,M){let v=x/A,C=w/R,D=x/2,B=w/2,N=T/2,O=A+1,z=R+1,K=0,H=0,J=new U;for(let X=0;X<z;X++){let te=X*C-B;for(let le=0;le<O;le++){let Te=le*v-D;J[_]=Te*b,J[p]=te*y,J[m]=N,l.push(J.x,J.y,J.z),J[_]=0,J[p]=0,J[m]=T>0?1:-1,h.push(J.x,J.y,J.z),u.push(le/A),u.push(1-X/R),K+=1}}for(let X=0;X<R;X++)for(let te=0;te<A;te++){let le=d+te+O*X,Te=d+te+O*(X+1),me=d+(te+1)+O*(X+1),xe=d+(te+1)+O*X;c.push(le,Te,xe),c.push(Te,me,xe),H+=6}a.addGroup(f,H,M),f+=H,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=Is(i[t]);for(let s in n)e[s]=n[s]}return e}function Y0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var zp={clone:Is,merge:Jt},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=K0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=Y0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},go=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zi=new U,Af=new Le,Rf=new Le,Vt=class extends go{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-e/Zi.z)}getViewSize(e,t){return this.getViewBounds(e,Af,Rf),t.subVectors(Rf,Af)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},or=-90,ar=1,Ga=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(or,ar,e,t);s.layers=this.layers,this.add(s);let r=new Vt(or,ar,e,t);r.layers=this.layers,this.add(r);let o=new Vt(or,ar,e,t);o.layers=this.layers,this.add(o);let a=new Vt(or,ar,e,t);a.layers=this.layers,this.add(a);let c=new Vt(or,ar,e,t);c.layers=this.layers,this.add(c);let l=new Vt(or,ar,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_o=class extends Dt{constructor(e=[],t=As,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wa=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _o(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _r(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Ii});r.uniforms.tEquirect.value=t;let o=new Et(s,r),a=t.minFilter;return t.minFilter===jn&&(t.minFilter=sn),new Ga(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},wn=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},j0={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var xo=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},yr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ka,this.updateRanges=[],this.version=0,this.uuid=qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new U,vr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Wn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),n=st(n,this.array),s=st(s,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Cf=new U,If=new tt,Pf=new tt,J0=new U,Lf=new Ve,Ra=new U,eh=new un,Df=new Ve,th=new si,yo=class extends Et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ah,this.bindMatrix=new Ve,this.bindMatrixInverse=new Ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingBox.expandByPoint(Ra)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ra),this.boundingSphere.expandByPoint(Ra)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eh.copy(this.boundingSphere),eh.applyMatrix4(s),e.ray.intersectsSphere(eh)!==!1&&(Df.copy(s).invert(),th.copy(e.ray).applyMatrix4(Df),!(this.boundingBox!==null&&th.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,th)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ah?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Tp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;If.fromBufferAttribute(s.attributes.skinIndex,e),Pf.fromBufferAttribute(s.attributes.skinWeight,e),Cf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Pf.getComponent(r);if(o!==0){let a=If.getComponent(r);Lf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(J0.copy(Cf).applyMatrix4(Lf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Mr=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ms=class extends Dt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Gt,h=Gt,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nf=new Ve,$0=new Ve,vo=class i{constructor(e=[],t=[]){this.uuid=qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ve)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ve;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:$0;Nf.multiplyMatrices(a,t[r]),Nf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ms(t,e,e,on,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Mr),this.bones.push(o),this.boneInverses.push(new Ve().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},$i=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},lr=new Ve,Uf=new Ve,Ca=[],Ff=new Tn,Q0=new Ve,so=new Et,ro=new un,Mo=class extends Et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Q0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),Ff.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(Ff)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,lr),ro.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(n),e.ray.intersectsSphere(ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,lr),Uf.multiplyMatrices(n,lr),so.matrixWorld=Uf,so.raycast(e,Ca);for(let o=0,a=Ca.length;o<a;o++){let c=Ca[o];c.instanceId=r,c.object=this,t.push(c)}Ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(s*this.count),s,this.count,ml,Ln));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},nh=new U,e_=new U,t_=new We,Pn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=nh.subVectors(n,t).cross(e_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(nh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||t_.getNormalMatrix(e),s=this.coplanarPoint(nh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ps=new un,n_=new Le(.5,.5),Ia=new U,br=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],b=r[12],y=r[13],x=r[14],w=r[15];if(s[0].setComponents(l-o,f-h,m-g,w-b).normalize(),s[1].setComponents(l+o,f+h,m+g,w+b).normalize(),s[2].setComponents(l+a,f+u,m+_,w+y).normalize(),s[3].setComponents(l-a,f-u,m-_,w-y).normalize(),n)s[4].setComponents(c,d,p,x).normalize(),s[5].setComponents(l-c,f-d,m-p,w-x).normalize();else if(s[4].setComponents(l-c,f-d,m-p,w-x).normalize(),t===Xn)s[5].setComponents(l+c,f+d,m+p,w+x).normalize();else if(t===uo)s[5].setComponents(c,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=n_.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ia.x=s.normal.x>0?e.max.x:e.min.x,Ia.y=s.normal.y>0?e.max.y:e.min.y,Ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var bs=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xa=new U,qa=new U,Of=new Ve,oo=new si,Pa=new un,ih=new U,Bf=new U,Ss=class extends xt{constructor(e=new jt,t=new bs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xa.fromBufferAttribute(t,s-1),qa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xa.distanceTo(qa);e.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,e.ray.intersectsSphere(Pa)===!1)return;Of.copy(s).invert(),oo.copy(e.ray).applyMatrix4(Of);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=l){let m=h.getX(_),b=h.getX(_+1),y=La(this,e,oo,c,m,b,_);y&&t.push(y)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(f),m=La(this,e,oo,c,_,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,p=g-1;_<p;_+=l){let m=La(this,e,oo,c,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=La(this,e,oo,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function La(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Xa.fromBufferAttribute(a,s),qa.fromBufferAttribute(a,r),t.distanceSqToSegment(Xa,qa,ih,Bf)>n)return;ih.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ih);if(!(l<e.near||l>e.far))return{distance:l,point:Bf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var kf=new U,zf=new U,Sr=class extends Ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)kf.fromBufferAttribute(t,s),zf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kf.distanceTo(zf);e.setAttribute("lineDistance",new Tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},bo=class extends Ss{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},wr=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vf=new Ve,dh=new si,Da=new un,Na=new U,So=class extends xt{constructor(e=new jt,t=new wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Da.radius+=r,e.ray.intersectsSphere(Da)===!1)return;Vf.copy(s).invert(),dh.copy(e.ray).applyMatrix4(Vf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let p=l.getX(g);Na.fromBufferAttribute(u,p),Hf(Na,p,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Na.fromBufferAttribute(u,g),Hf(Na,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hf(i,e,t,n,s,r,o){let a=dh.distanceSqToPoint(i);if(a<t){let c=new U;dh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var wo=class extends Dt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},To=class extends Dt{constructor(e,t,n=ts,s,r,o,a=Gt,c=Gt,l,h=dr,u=1){if(h!==dr&&h!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Eo=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ao=class i extends jt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],p=n/2,m=0;b(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Tt(u,3)),this.setAttribute("normal",new Tt(d,3)),this.setAttribute("uv",new Tt(f,2));function b(){let x=new U,w=new U,T=0,A=(t-e)/n;for(let R=0;R<=r;R++){let M=[],v=R/r,C=v*(t-e)+e;for(let D=0;D<=s;D++){let B=D/s,N=B*c+a,O=Math.sin(N),z=Math.cos(N);w.x=C*O,w.y=-v*n+p,w.z=C*z,u.push(w.x,w.y,w.z),x.set(O,A,z).normalize(),d.push(x.x,x.y,x.z),f.push(B,1-v),M.push(g++)}_.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){let v=_[M][R],C=_[M+1][R],D=_[M+1][R+1],B=_[M][R+1];(e>0||M!==0)&&(h.push(v,C,B),T+=3),(t>0||M!==r-1)&&(h.push(C,D,B),T+=3)}l.addGroup(m,T,0),m+=T}function y(x){let w=g,T=new Le,A=new U,R=0,M=x===!0?e:t,v=x===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,p*v,0),d.push(0,v,0),f.push(.5,.5),g++;let C=g;for(let D=0;D<=s;D++){let N=D/s*c+a,O=Math.cos(N),z=Math.sin(N);A.x=M*z,A.y=p*v,A.z=M*O,u.push(A.x,A.y,A.z),d.push(0,v,0),T.x=O*.5+.5,T.y=z*.5*v+.5,f.push(T.x,T.y),g++}for(let D=0;D<s;D++){let B=w+D,N=C+D;x===!0?h.push(N,N+1,B):h.push(N+1,N,B),R+=3}l.addGroup(m,R,x===!0?1:2),m+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ws=class i extends jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let b=m*d-o;for(let y=0;y<l;y++){let x=y*u-r;g.push(x,-b,0),_.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<a;b++){let y=b+l*m,x=b+l*(m+1),w=b+1+l*(m+1),T=b+1+l*m;f.push(y,x,T),f.push(x,w,T)}this.setIndex(f),this.setAttribute("position",new Tt(g,3)),this.setAttribute("normal",new Tt(_,3)),this.setAttribute("uv",new Tt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ro=class i extends jt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new U,g=new Le;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let b=m+p,y=b,x=b+n+1,w=b+n+2,T=b+1;a.push(y,x,T),a.push(x,w,T)}}this.setIndex(a),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ri=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nh,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends ri{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ya=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ap,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Za=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ua(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function i_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function s_(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Gf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function Vp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ti=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ka=class extends Ti{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ch:r=e,a=2*t-n;break;case hh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ch:o=e,c=2*n-t;break;case hh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,b=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,y=(-1-f)*p+(1.5+f)*_+.5*g,x=f*p-f*_;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+b*o[l+w]+y*o[c+w]+x*o[u+w];return r}},ja=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Ja=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ua(t,this.TimeBufferType),this.values=Ua(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ua(e.times,Array),values:Ua(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ka(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case ys:t=this.InterpolantFactoryMethodLinear;break;case Fa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return ys;case this.InterpolantFactoryMethodSmooth:return Fa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&i_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=ys;var Ei=class extends mn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=xs;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="color";var oi=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};oi.prototype.ValueTypeName="number";var $a=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)It.slerpFlat(r,0,o,l-a,o,l,c);return r}},ai=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $a(this.times,this.values,this.getValueSize(),e)}};ai.prototype.ValueTypeName="quaternion";ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends mn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=xs;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};li.prototype.ValueTypeName="vector";var Io=class{constructor(e="",t=-1,n=[],s=Ep){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=qn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(o_(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(mn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=s_(c);c=Gf(c,1,h),l=Gf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new oi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,_){if(f.length!==0){let p=[],m=[];Vp(f,p,m,g),p.length!==0&&_.push(new u(d,p,m))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let p=[],m=[];for(let b=0;b!==d[g].morphTargets.length;++b){let y=d[g];p.push(y.time),m.push(y.morphTarget===_?1:0)}s.push(new oi(".morphTargetInfluence["+_+"]",p,m))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(li,f+".position",d,"pos",s),n(ai,f+".quaternion",d,"rot",s),n(li,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function r_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return oi;case"vector":case"vector2":case"vector3":case"vector4":return li;case"color":return Co;case"quaternion":return ai;case"bool":case"boolean":return Ei;case"string":return Ai}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function o_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=r_(i.type);if(i.times===void 0){let t=[],n=[];Vp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ti={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Qa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hp=new Qa,ci=class{constructor(e){this.manager=e!==void 0?e:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var Si={},fh=class extends Error{constructor(e,t){super(e),this.response=t}},Tr=class extends ci{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ti.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Si[e]!==void 0){Si[e].push({onLoad:t,onProgress:n,onError:s});return}Si[e]=[],Si[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Si[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,p=new ReadableStream({start(m){b();function b(){u.read().then(({done:y,value:x})=>{if(y)m.close();else{_+=x.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let T=0,A=h.length;T<A;T++){let R=h[T];R.onProgress&&R.onProgress(w)}m.enqueue(x),b()}},y=>{m.error(y)})}}});return new Response(p)}else throw new fh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{ti.add(`file:${e}`,l);let h=Si[e];delete Si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Si[e];if(h===void 0)throw this.manager.itemError(e),l;delete Si[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var cr=new WeakMap,el=class extends ci{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ti.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=cr.get(o);u===void 0&&(u=[],cr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=fr("img");function c(){h(),t&&t(this);let u=cr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}cr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),ti.remove(`image:${e}`);let d=cr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ti.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Po=class extends ci{constructor(e){super(e)}load(e,t,n,s){let r=new Dt,o=new el(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ts=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Lo=class extends Ts{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sh=new Ve,Wf=new U,Xf=new U,Do=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Wf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wf),Xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xf),t.updateMatrixWorld(),sh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ph=class extends Do{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},No=class extends Ts{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ph}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},qf=new Ve,ao=new U,rh=new U,mh=class extends Do{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ao.setFromMatrixPosition(e.matrixWorld),n.position.copy(ao),rh.copy(n.position),rh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(rh),n.updateMatrixWorld(),s.makeTranslation(-ao.x,-ao.y,-ao.z),qf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qf,n.coordinateSystem,n.reversedDepth)}},Uo=class extends Ts{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ri=class extends go{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gh=class extends Do{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends Ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new gh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ci=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var oh=new WeakMap,Fo=class extends ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ti.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(oh.has(o)===!0)s&&s(oh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return ti.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),oh.set(c,l),ti.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ti.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var tl=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zh="\\[\\]\\.:\\/",a_=new RegExp("["+zh+"]","g"),Vh="[^"+zh+"]",l_="[^"+zh.replace("\\.","")+"]",c_=/((?:WC+[\/:])*)/.source.replace("WC",Vh),h_=/(WCOD+)?/.source.replace("WCOD",l_),u_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),d_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),f_=new RegExp("^"+c_+h_+u_+d_+"$"),p_=["material","materials","bones","map"],_h=class{constructor(e,t,n){let s=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(a_,"")}static parseTrackName(e){let t=f_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);p_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=_h;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BS=new Float32Array(1);var Yf=new Ve,Oo=class{constructor(e,t,n=0,s=1/0){this.ray=new si(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Yf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yf),this}intersectObject(e,t=!0,n=[]){return xh(e,this,n,t),n.sort(Zf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xh(e[s],this,n,t);return n.sort(Zf),n}};function Zf(i,e){return i.distance-e.distance}function xh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)xh(r[o],e,t,!0)}}var Er=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Bo=class extends Sr{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ne(n),s=new Ne(s);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let d=0,f=0,g=-a;d<=t;d++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let _=d===r?n:s;_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3}let h=new jt;h.setAttribute("position",new Tt(c,3)),h.setAttribute("color",new Tt(l,3));let u=new bs({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var ko=class extends ni{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Hh(i,e,t,n){let s=m_(n);switch(t){case Ih:return i*e;case ml:return i*e/s.components*s.byteLength;case gl:return i*e/s.components*s.byteLength;case Lh:return i*e*2/s.components*s.byteLength;case _l:return i*e*2/s.components*s.byteLength;case Ph:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case xl:return i*e*4/s.components*s.byteLength;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:case bl:return Math.max(i,16)*Math.max(e,8)/4;case yl:case Ml:return Math.max(i,8)*Math.max(e,8)/2;case Sl:case wl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zl:case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Gl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m_(i){switch(i){case Jn:case Eh:return{byteLength:1,components:1};case Rr:case Ah:case Cr:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case ts:case dl:case Ln:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function dm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function __(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var x_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y_=`#ifdef USE_ALPHAHASH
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
#endif`,v_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,M_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w_=`#ifdef USE_AOMAP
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
#endif`,T_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,E_=`#ifdef USE_BATCHING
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
#endif`,A_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P_=`#ifdef USE_IRIDESCENCE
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
#endif`,L_=`#ifdef USE_BUMPMAP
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
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V_=`#define PI 3.141592653589793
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
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,H_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,G_=`vec3 transformedNormal = objectNormal;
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
#endif`,W_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,X_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z_="gl_FragColor = linearToOutputTexel( gl_FragColor );",K_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j_=`#ifdef USE_ENVMAP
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
#endif`,J_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,Q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ix=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rx=`#ifdef USE_GRADIENTMAP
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
}`,ox=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cx=`uniform bool receiveShadow;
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
#endif`,hx=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,gx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_x=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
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
#endif`,yx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ex=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ax=`#if defined( USE_POINTS_UV )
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
#endif`,Rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ix=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Px=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`#ifdef USE_MORPHTARGETS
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
#endif`,Nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zx=`#ifdef USE_NORMALMAP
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
#endif`,Vx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$x=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ny=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uy=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xy=`uniform sampler2D t2D;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,by=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`#include <common>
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
}`,wy=`#if DEPTH_PACKING == 3200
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
}`,Ty=`#define DISTANCE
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
}`,Ey=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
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
	gl_FragColor = packDepthToRGBA( dist );
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`uniform float scale;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Py=`#include <common>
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#define LAMBERT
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
}`,Ny=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Uy=`#define MATCAP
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
}`,Fy=`#define MATCAP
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
}`,Oy=`#define NORMAL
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
}`,By=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ky=`#define PHONG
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
}`,zy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Vy=`#define STANDARD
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
}`,Hy=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Gy=`#define TOON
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
}`,Wy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Xy=`uniform float size;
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
}`,qy=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,Zy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ky=`uniform float rotation;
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
}`,jy=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:x_,alphahash_pars_fragment:y_,alphamap_fragment:v_,alphamap_pars_fragment:M_,alphatest_fragment:b_,alphatest_pars_fragment:S_,aomap_fragment:w_,aomap_pars_fragment:T_,batching_pars_vertex:E_,batching_vertex:A_,begin_vertex:R_,beginnormal_vertex:C_,bsdfs:I_,iridescence_fragment:P_,bumpmap_pars_fragment:L_,clipping_planes_fragment:D_,clipping_planes_pars_fragment:N_,clipping_planes_pars_vertex:U_,clipping_planes_vertex:F_,color_fragment:O_,color_pars_fragment:B_,color_pars_vertex:k_,color_vertex:z_,common:V_,cube_uv_reflection_fragment:H_,defaultnormal_vertex:G_,displacementmap_pars_vertex:W_,displacementmap_vertex:X_,emissivemap_fragment:q_,emissivemap_pars_fragment:Y_,colorspace_fragment:Z_,colorspace_pars_fragment:K_,envmap_fragment:j_,envmap_common_pars_fragment:J_,envmap_pars_fragment:$_,envmap_pars_vertex:Q_,envmap_physical_pars_fragment:hx,envmap_vertex:ex,fog_vertex:tx,fog_pars_vertex:nx,fog_fragment:ix,fog_pars_fragment:sx,gradientmap_pars_fragment:rx,lightmap_pars_fragment:ox,lights_lambert_fragment:ax,lights_lambert_pars_fragment:lx,lights_pars_begin:cx,lights_toon_fragment:ux,lights_toon_pars_fragment:dx,lights_phong_fragment:fx,lights_phong_pars_fragment:px,lights_physical_fragment:mx,lights_physical_pars_fragment:gx,lights_fragment_begin:_x,lights_fragment_maps:xx,lights_fragment_end:yx,logdepthbuf_fragment:vx,logdepthbuf_pars_fragment:Mx,logdepthbuf_pars_vertex:bx,logdepthbuf_vertex:Sx,map_fragment:wx,map_pars_fragment:Tx,map_particle_fragment:Ex,map_particle_pars_fragment:Ax,metalnessmap_fragment:Rx,metalnessmap_pars_fragment:Cx,morphinstance_vertex:Ix,morphcolor_vertex:Px,morphnormal_vertex:Lx,morphtarget_pars_vertex:Dx,morphtarget_vertex:Nx,normal_fragment_begin:Ux,normal_fragment_maps:Fx,normal_pars_fragment:Ox,normal_pars_vertex:Bx,normal_vertex:kx,normalmap_pars_fragment:zx,clearcoat_normal_fragment_begin:Vx,clearcoat_normal_fragment_maps:Hx,clearcoat_pars_fragment:Gx,iridescence_pars_fragment:Wx,opaque_fragment:Xx,packing:qx,premultiplied_alpha_fragment:Yx,project_vertex:Zx,dithering_fragment:Kx,dithering_pars_fragment:jx,roughnessmap_fragment:Jx,roughnessmap_pars_fragment:$x,shadowmap_pars_fragment:Qx,shadowmap_pars_vertex:ey,shadowmap_vertex:ty,shadowmask_pars_fragment:ny,skinbase_vertex:iy,skinning_pars_vertex:sy,skinning_vertex:ry,skinnormal_vertex:oy,specularmap_fragment:ay,specularmap_pars_fragment:ly,tonemapping_fragment:cy,tonemapping_pars_fragment:hy,transmission_fragment:uy,transmission_pars_fragment:dy,uv_pars_fragment:fy,uv_pars_vertex:py,uv_vertex:my,worldpos_vertex:gy,background_vert:_y,background_frag:xy,backgroundCube_vert:yy,backgroundCube_frag:vy,cube_vert:My,cube_frag:by,depth_vert:Sy,depth_frag:wy,distanceRGBA_vert:Ty,distanceRGBA_frag:Ey,equirect_vert:Ay,equirect_frag:Ry,linedashed_vert:Cy,linedashed_frag:Iy,meshbasic_vert:Py,meshbasic_frag:Ly,meshlambert_vert:Dy,meshlambert_frag:Ny,meshmatcap_vert:Uy,meshmatcap_frag:Fy,meshnormal_vert:Oy,meshnormal_frag:By,meshphong_vert:ky,meshphong_frag:zy,meshphysical_vert:Vy,meshphysical_frag:Hy,meshtoon_vert:Gy,meshtoon_frag:Wy,points_vert:Xy,points_frag:qy,shadow_vert:Yy,shadow_frag:Zy,sprite_vert:Ky,sprite_frag:jy},he={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},ui={basic:{uniforms:Jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:Jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:Jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:Jt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:Jt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:Jt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:Jt([he.points,he.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:Jt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:Jt([he.common,he.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:Jt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:Jt([he.sprite,he.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distanceRGBA:{uniforms:Jt([he.common,he.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distanceRGBA_vert,fragmentShader:Ye.distanceRGBA_frag},shadow:{uniforms:Jt([he.lights,he.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};ui.physical={uniforms:Jt([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var Yl={r:0,b:0,g:0},Ps=new Zn,Jy=new Ve;function $y(i,e,t,n,s,r,o){let a=new Ne(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function _(y){let x=!1,w=g(y);w===null?m(a,c):w&&w.isColor&&(m(w,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,x){let w=g(x);w&&(w.isCubeTexture||w.mapping===zo)?(h===void 0&&(h=new Et(new _r(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Is(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ps.copy(x.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jy.makeRotationFromEuler(Ps)),h.material.toneMapped=$e.getTransfer(w.colorSpace)!==rt,(u!==w||d!==w.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Et(new ws(2,2),new Kn({name:"BackgroundMaterial",uniforms:Is(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=$e.getTransfer(w.colorSpace)!==rt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||d!==w.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,d=w.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,x){y.getRGB(Yl,kh(i)),n.buffers.color.setClear(Yl.r,Yl.g,Yl.b,x,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:_,addToRenderList:p,dispose:b}}function Qy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,C,D,B,N){let O=!1,z=u(B,D,C);r!==z&&(r=z,l(r.object)),O=f(v,B,D,N),O&&g(v,B,D,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,x(v,C,D,B),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,C,D){let B=D.wireframe===!0,N=n[v.id];N===void 0&&(N={},n[v.id]=N);let O=N[C.id];O===void 0&&(O={},N[C.id]=O);let z=O[B];return z===void 0&&(z=d(c()),O[B]=z),z}function d(v){let C=[],D=[],B=[];for(let N=0;N<t;N++)C[N]=0,D[N]=0,B[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:B,object:v,attributes:{},index:null}}function f(v,C,D,B){let N=r.attributes,O=C.attributes,z=0,K=D.getAttributes();for(let H in K)if(K[H].location>=0){let X=N[H],te=O[H];if(te===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(te=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(te=v.instanceColor)),X===void 0||X.attribute!==te||te&&X.data!==te.data)return!0;z++}return r.attributesNum!==z||r.index!==B}function g(v,C,D,B){let N={},O=C.attributes,z=0,K=D.getAttributes();for(let H in K)if(K[H].location>=0){let X=O[H];X===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(X=v.instanceColor));let te={};te.attribute=X,X&&X.data&&(te.data=X.data),N[H]=te,z++}r.attributes=N,r.attributesNum=z,r.index=B}function _(){let v=r.newAttributes;for(let C=0,D=v.length;C<D;C++)v[C]=0}function p(v){m(v,0)}function m(v,C){let D=r.newAttributes,B=r.enabledAttributes,N=r.attributeDivisors;D[v]=1,B[v]===0&&(i.enableVertexAttribArray(v),B[v]=1),N[v]!==C&&(i.vertexAttribDivisor(v,C),N[v]=C)}function b(){let v=r.newAttributes,C=r.enabledAttributes;for(let D=0,B=C.length;D<B;D++)C[D]!==v[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function y(v,C,D,B,N,O,z){z===!0?i.vertexAttribIPointer(v,C,D,N,O):i.vertexAttribPointer(v,C,D,B,N,O)}function x(v,C,D,B){_();let N=B.attributes,O=D.getAttributes(),z=C.defaultAttributeValues;for(let K in O){let H=O[K];if(H.location>=0){let J=N[K];if(J===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),J!==void 0){let X=J.normalized,te=J.itemSize,le=e.get(J);if(le===void 0)continue;let Te=le.buffer,me=le.type,xe=le.bytesPerElement,Y=me===i.INT||me===i.UNSIGNED_INT||J.gpuType===dl;if(J.isInterleavedBufferAttribute){let Q=J.data,ue=Q.stride,we=J.offset;if(Q.isInstancedInterleavedBuffer){for(let _e=0;_e<H.locationSize;_e++)m(H.location+_e,Q.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<H.locationSize;_e++)p(H.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let _e=0;_e<H.locationSize;_e++)y(H.location+_e,te/H.locationSize,me,X,ue*xe,(we+te/H.locationSize*_e)*xe,Y)}else{if(J.isInstancedBufferAttribute){for(let Q=0;Q<H.locationSize;Q++)m(H.location+Q,J.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Q=0;Q<H.locationSize;Q++)p(H.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Te);for(let Q=0;Q<H.locationSize;Q++)y(H.location+Q,te/H.locationSize,me,X,te*xe,te/H.locationSize*Q*xe,Y)}}else if(z!==void 0){let X=z[K];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(H.location,X);break;case 3:i.vertexAttrib3fv(H.location,X);break;case 4:i.vertexAttrib4fv(H.location,X);break;default:i.vertexAttrib1fv(H.location,X)}}}}b()}function w(){R();for(let v in n){let C=n[v];for(let D in C){let B=C[D];for(let N in B)h(B[N].object),delete B[N];delete C[D]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let C=n[v.id];for(let D in C){let B=C[D];for(let N in B)h(B[N].object),delete B[N];delete C[D]}delete n[v.id]}function A(v){for(let C in n){let D=n[C];if(D[v.id]===void 0)continue;let B=D[v.id];for(let N in B)h(B[N].object),delete B[N];delete D[v.id]}}function R(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function ev(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function tv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==on&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===Cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Jn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ln&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:w,maxSamples:T}}function nv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Pn,a=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{let b=r?0:n,y=b*4,x=m.clippingState||null;c.value=x,x=h(g,d,y,f);for(let w=0;w!==y;++w)x[w]=t[w];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let m=f+_*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,x=f;y!==_;++y,x+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function iv(i){let e=new WeakMap;function t(o,a){return a===cl?o.mapping=As:a===hl&&(o.mapping=Rs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===cl||a===hl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Wa(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Nr=4,Gp=[.125,.215,.35,.446,.526,.582],Ns=20,Gh=new Ri,Wp=new Ne,Wh=null,Xh=0,qh=0,Yh=!1,Ds=(1+Math.sqrt(5))/2,Dr=1/Ds,Xp=[new U(-Ds,Dr,0),new U(Ds,Dr,0),new U(-Dr,0,Ds),new U(Dr,0,Ds),new U(0,Ds,-Dr),new U(0,Ds,Dr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],sv=new U,jl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=sv}=r;Wh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wh,Xh,qh),this._renderer.xr.enabled=Yh,e.scissorTest=!1,Zl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===As||e.mapping===Rs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wh=this._renderer.getRenderTarget(),Xh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),Yh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Cr,format:on,colorSpace:Wt,depthBuffer:!1},s=qp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rv(r)),this._blurMaterial=ov(r,e,t)}return s}_compileMaterial(e){let t=new Et(this._lodPlanes[0],e);this._renderer.compile(t,Gh)}_sceneToCubeUV(e,t,n,s,r){let c=new Vt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Wp),u.toneMapping=Pi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new fn({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),p=new Et(new _r,_),m=!1,b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,m=!0):(_.color.copy(Wp),m=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let w=this._cubeSize;Zl(s,x*w,y>2?w:0,w,w),u.setRenderTarget(s),m&&u.render(p,c),u.render(e,c)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===As||e.mapping===Rs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Zl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Gh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xp[(s-r-1)%Xp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Et(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ns-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Ns;p>Ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ns}`);let m=[],b=0;for(let A=0;A<Ns;++A){let R=A/_,M=Math.exp(-R*R/2);m.push(M),A===0?b+=M:A<p&&(b+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/b;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-n;let x=this._sizeLods[s],w=3*x*(s>y-Nr?s-y+Nr:0),T=4*(this._cubeSize-x);Zl(t,w,T,3*x,2*x),c.setRenderTarget(t),c.render(u,Gh)}};function rv(i){let e=[],t=[],n=[],s=i,r=i-Nr+1+Gp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Nr?c=Gp[o-i+Nr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,p=2,m=1,b=new Float32Array(_*g*f),y=new Float32Array(p*g*f),x=new Float32Array(m*g*f);for(let T=0;T<f;T++){let A=T%3*2/3-1,R=T>2?0:-1,M=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];b.set(M,_*g*T),y.set(d,p*g*T);let v=[T,T,T,T,T,T];x.set(v,m*g*T)}let w=new jt;w.setAttribute("position",new Ct(b,_)),w.setAttribute("uv",new Ct(y,p)),w.setAttribute("faceIndex",new Ct(x,m)),e.push(w),s>Nr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function qp(i,e,t){let n=new ii(i,e,t);return n.texture.mapping=zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ov(i,e,t){let n=new Float32Array(Ns),s=new U(0,1,0);return new Kn({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:iu(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Yp(){return new Kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:iu(),fragmentShader:`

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
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Zp(){return new Kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function iu(){return`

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
	`}function av(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===cl||c===hl,h=c===As||c===Rs;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new jl(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new jl(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function lv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cv(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let y=0,x=b.length;y<x;y+=3){let w=b[y+0],T=b[y+1],A=b[y+2];d.push(w,T,T,A,A,w)}}else if(g!==void 0){let b=g.array;_=g.version;for(let y=0,x=b.length/3-1;y<x;y+=3){let w=y+0,T=y+1,A=y+2;d.push(w,T,T,A,A,w)}}else return;let p=new(Bh(d)?mo:po)(d,1);p.version=_;let m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function hv(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function u(d,f,g,_){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let m=0;for(let b=0;b<g;b++)m+=f[b]*_[b];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function uv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function dv(i,e,t){let n=new WeakMap,s=new tt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let x=a.attributes.position.count*y,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*w*4*u),A=new fo(T,x,w,u);A.type=Ln,A.needsUpdate=!0;let R=y*4;for(let v=0;v<u;v++){let C=p[v],D=m[v],B=b[v],N=x*w*4*v;for(let O=0;O<C.count;O++){let z=O*R;f===!0&&(s.fromBufferAttribute(C,O),T[N+z+0]=s.x,T[N+z+1]=s.y,T[N+z+2]=s.z,T[N+z+3]=0),g===!0&&(s.fromBufferAttribute(D,O),T[N+z+4]=s.x,T[N+z+5]=s.y,T[N+z+6]=s.z,T[N+z+7]=0),_===!0&&(s.fromBufferAttribute(B,O),T[N+z+8]=s.x,T[N+z+9]=s.y,T[N+z+10]=s.z,T[N+z+11]=B.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new Le(x,w)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function fv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var fm=new Dt,Kp=new To(1,1),pm=new fo,mm=new Ha,gm=new _o,jp=[],Jp=[],$p=new Float32Array(16),Qp=new Float32Array(9),em=new Float32Array(4);function Fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=jp[s];if(r===void 0&&(r=new Float32Array(s),jp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function $l(i,e){let t=Jp[e];t===void 0&&(t=new Int32Array(e),Jp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;em.set(n),i.uniformMatrix2fv(this.addr,!1,em),Ut(t,n)}}function yv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Qp.set(n),i.uniformMatrix3fv(this.addr,!1,Qp),Ut(t,n)}}function vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;$p.set(n),i.uniformMatrix4fv(this.addr,!1,$p),Ut(t,n)}}function Mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function Tv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function Cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Kp.compareFunction=Uh,r=Kp):r=fm,t.setTexture2D(e||r,s)}function Iv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||mm,s)}function Pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||gm,s)}function Lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||pm,s)}function Dv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return _v;case 35674:return xv;case 35675:return yv;case 35676:return vv;case 5124:case 35670:return Mv;case 35667:case 35671:return bv;case 35668:case 35672:return Sv;case 35669:case 35673:return wv;case 5125:return Tv;case 36294:return Ev;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Lv}}function Nv(i,e){i.uniform1fv(this.addr,e)}function Uv(i,e){let t=Fr(e,this.size,2);i.uniform2fv(this.addr,t)}function Fv(i,e){let t=Fr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ov(i,e){let t=Fr(e,this.size,4);i.uniform4fv(this.addr,t)}function Bv(i,e){let t=Fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kv(i,e){let t=Fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zv(i,e){let t=Fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vv(i,e){i.uniform1iv(this.addr,e)}function Hv(i,e){i.uniform2iv(this.addr,e)}function Gv(i,e){i.uniform3iv(this.addr,e)}function Wv(i,e){i.uniform4iv(this.addr,e)}function Xv(i,e){i.uniform1uiv(this.addr,e)}function qv(i,e){i.uniform2uiv(this.addr,e)}function Yv(i,e){i.uniform3uiv(this.addr,e)}function Zv(i,e){i.uniform4uiv(this.addr,e)}function Kv(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||fm,r[o])}function jv(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||mm,r[o])}function Jv(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||gm,r[o])}function $v(i,e,t){let n=this.cache,s=e.length,r=$l(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||pm,r[o])}function Qv(i){switch(i){case 5126:return Nv;case 35664:return Uv;case 35665:return Fv;case 35666:return Ov;case 35674:return Bv;case 35675:return kv;case 35676:return zv;case 5124:case 35670:return Vv;case 35667:case 35671:return Hv;case 35668:case 35672:return Gv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return $v}}var Kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dv(t.type)}},jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qv(t.type)}},Jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Zh=/(\w+)(\])?(\[|\.)?/g;function tm(i,e){i.seq.push(e),i.map[e.id]=e}function eM(i,e,t){let n=i.name,s=n.length;for(Zh.lastIndex=0;;){let r=Zh.exec(n),o=Zh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){tm(t,l===void 0?new Kh(a,i,e):new jh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Jh(a),tm(t,u)),t=u}}}var Ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);eM(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function nm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var tM=37297,nM=0;function iM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var im=new We;function sM(i){$e._getMatrix(im,$e.workingColorSpace,i);let e=`mat3( ${im.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case ho:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+iM(i.getShaderSource(e),a)}else return r}function rM(i,e){let t=sM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function oM(i,e){let t;switch(e){case xp:t="Linear";break;case yp:t="Reinhard";break;case vp:t="Cineon";break;case Mp:t="ACESFilmic";break;case Sp:t="AgX";break;case wp:t="Neutral";break;case bp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Kl=new U;function aM(){$e.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),e=Kl.y.toFixed(4),t=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function cM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function qo(i){return i!==""}function rm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function om(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var uM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(uM,fM)}var dM=new Map;function fM(i,e){let t=Ye[e];if(t===void 0){let n=dM.get(e);if(n!==void 0)t=Ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $h(t)}var pM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function am(i){return i.replace(pM,mM)}function mM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lm(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function gM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Jf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(e="SHADOWMAP_TYPE_VSM"),e}function _M(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case As:case Rs:e="ENVMAP_TYPE_CUBE";break;case zo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Rs&&(e="ENVMAP_MODE_REFRACTION"),e}function yM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wh:e="ENVMAP_BLENDING_MULTIPLY";break;case gp:e="ENVMAP_BLENDING_MIX";break;case _p:e="ENVMAP_BLENDING_ADD";break}return e}function vM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function MM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=gM(t),l=_M(t),h=xM(t),u=yM(t),d=vM(t),f=lM(t),g=cM(r),_=s.createProgram(),p,m,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qo).join(`
`),m.length>0&&(m+=`
`)):(p=[lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),m=[lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pi?"#define TONE_MAPPING":"",t.toneMapping!==Pi?Ye.tonemapping_pars_fragment:"",t.toneMapping!==Pi?oM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,rM("linearToOutputTexel",t.outputColorSpace),aM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),o=$h(o),o=rm(o,t),o=om(o,t),a=$h(a),a=rm(a,t),a=om(a,t),o=am(o),a=am(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=b+p+o,x=b+m+a,w=nm(s,s.VERTEX_SHADER,y),T=nm(s,s.FRAGMENT_SHADER,x);s.attachShader(_,w),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(w)||"",N=s.getShaderInfoLog(T)||"",O=D.trim(),z=B.trim(),K=N.trim(),H=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,T);else{let X=sm(s,w,"vertex"),te=sm(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+X+`
`+te)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||K==="")&&(J=!1);J&&(C.diagnostics={runnable:H,programLog:O,vertexShader:{log:z,prefix:p},fragmentShader:{log:K,prefix:m}})}s.deleteShader(w),s.deleteShader(T),R=new Ur(s,_),M=hM(s,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,tM)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nM++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=T,this}var bM=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eu(e),t.set(e,n)),n}},eu=class{constructor(e){this.id=bM++,this.code=e,this.usedTimes=0}};function SM(i,e,t,n,s,r,o){let a=new gr,c=new Qh,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,v,C,D,B){let N=D.fog,O=B.geometry,z=M.isMeshStandardMaterial?D.environment:null,K=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),H=K&&K.mapping===zo?K.image.height:null,J=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let X=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,te=X!==void 0?X.length:0,le=0;O.morphAttributes.position!==void 0&&(le=1),O.morphAttributes.normal!==void 0&&(le=2),O.morphAttributes.color!==void 0&&(le=3);let Te,me,xe,Y;if(J){let nt=ui[J];Te=nt.vertexShader,me=nt.fragmentShader}else Te=M.vertexShader,me=M.fragmentShader,c.update(M),xe=c.getVertexShaderID(M),Y=c.getFragmentShaderID(M);let Q=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),we=B.isInstancedMesh===!0,_e=B.isBatchedMesh===!0,He=!!M.map,bt=!!M.matcap,L=!!K,it=!!M.aoMap,ze=!!M.lightMap,Ue=!!M.bumpMap,ye=!!M.normalMap,ot=!!M.displacementMap,fe=!!M.emissiveMap,Ie=!!M.metalnessMap,ht=!!M.roughnessMap,_t=M.anisotropy>0,I=M.clearcoat>0,S=M.dispersion>0,W=M.iridescence>0,$=M.sheen>0,ne=M.transmission>0,j=_t&&!!M.anisotropyMap,Ce=I&&!!M.clearcoatMap,ae=I&&!!M.clearcoatNormalMap,Ee=I&&!!M.clearcoatRoughnessMap,Ae=W&&!!M.iridescenceMap,re=W&&!!M.iridescenceThicknessMap,ge=$&&!!M.sheenColorMap,Oe=$&&!!M.sheenRoughnessMap,Re=!!M.specularMap,de=!!M.specularColorMap,qe=!!M.specularIntensityMap,F=ne&&!!M.transmissionMap,oe=ne&&!!M.thicknessMap,ce=!!M.gradientMap,Me=!!M.alphaMap,ie=M.alphaTest>0,ee=!!M.alphaHash,Se=!!M.extensions,Ge=Pi;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ge=i.toneMapping);let ft={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:Te,fragmentShader:me,defines:M.defines,customVertexShaderID:xe,customFragmentShaderID:Y,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:_e,batchingColor:_e&&B._colorsTexture!==null,instancing:we,instancingColor:we&&B.instanceColor!==null,instancingMorph:we&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Wt,alphaToCoverage:!!M.alphaToCoverage,map:He,matcap:bt,envMap:L,envMapMode:L&&K.mapping,envMapCubeUVHeight:H,aoMap:it,lightMap:ze,bumpMap:Ue,normalMap:ye,displacementMap:d&&ot,emissiveMap:fe,normalMapObjectSpace:ye&&M.normalMapType===Cp,normalMapTangentSpace:ye&&M.normalMapType===Nh,metalnessMap:Ie,roughnessMap:ht,anisotropy:_t,anisotropyMap:j,clearcoat:I,clearcoatMap:Ce,clearcoatNormalMap:ae,clearcoatRoughnessMap:Ee,dispersion:S,iridescence:W,iridescenceMap:Ae,iridescenceThicknessMap:re,sheen:$,sheenColorMap:ge,sheenRoughnessMap:Oe,specularMap:Re,specularColorMap:de,specularIntensityMap:qe,transmission:ne,transmissionMap:F,thicknessMap:oe,gradientMap:ce,opaque:M.transparent===!1&&M.blending===gs&&M.alphaToCoverage===!1,alphaMap:Me,alphaTest:ie,alphaHash:ee,combine:M.combine,mapUv:He&&_(M.map.channel),aoMapUv:it&&_(M.aoMap.channel),lightMapUv:ze&&_(M.lightMap.channel),bumpMapUv:Ue&&_(M.bumpMap.channel),normalMapUv:ye&&_(M.normalMap.channel),displacementMapUv:ot&&_(M.displacementMap.channel),emissiveMapUv:fe&&_(M.emissiveMap.channel),metalnessMapUv:Ie&&_(M.metalnessMap.channel),roughnessMapUv:ht&&_(M.roughnessMap.channel),anisotropyMapUv:j&&_(M.anisotropyMap.channel),clearcoatMapUv:Ce&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ae&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&_(M.sheenRoughnessMap.channel),specularMapUv:Re&&_(M.specularMap.channel),specularColorMapUv:de&&_(M.specularColorMap.channel),specularIntensityMapUv:qe&&_(M.specularIntensityMap.channel),transmissionMapUv:F&&_(M.transmissionMap.channel),thicknessMapUv:oe&&_(M.thicknessMap.channel),alphaMapUv:Me&&_(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ye||_t),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(He||Me),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:B.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:le,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ge,decodeVideoTexture:He&&M.map.isVideoTexture===!0&&$e.getTransfer(M.map.colorSpace)===rt,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&$e.getTransfer(M.emissiveMap.colorSpace)===rt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===gn,flipSided:M.side===rn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Se&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&M.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function m(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)v.push(C),v.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(b(v,M),y(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function b(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function y(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function x(M){let v=g[M.type],C;if(v){let D=ui[v];C=zp.clone(D.uniforms)}else C=M.uniforms;return C}function w(M,v){let C;for(let D=0,B=h.length;D<B;D++){let N=h[D];if(N.cacheKey===v){C=N,++C.usedTimes;break}}return C===void 0&&(C=new MM(i,v,M,r),h.push(C)),C}function T(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function A(M){c.remove(M)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:R}}function wM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function TM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function cm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,p){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),e++,m}function a(u,d,f,g,_,p){let m=o(u,d,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(u,d,f,g,_,p){let m=o(u,d,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function l(u,d){t.length>1&&t.sort(u||TM),n.length>1&&n.sort(d||cm),s.length>1&&s.sort(d||cm)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function EM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new hm,i.set(n,[o])):s>=r.length?(o=new hm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function AM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ne};break;case"SpotLight":t={position:new U,direction:new U,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function RM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var CM=0;function IM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function PM(i){let e=new AM,t=RM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new Ve,o=new Ve;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,b=0,y=0,x=0,w=0,T=0,A=0;l.sort(IM);for(let M=0,v=l.length;M<v;M++){let C=l[M],D=C.color,B=C.intensity,N=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*B,u+=D.g*B,d+=D.b*B;else if(C.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(C.sh.coefficients[z],B);A++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,H=t.get(C);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=O,n.directionalShadowMatrix[f]=C.shadow.matrix,b++}n.directional[f]=z,f++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(D).multiplyScalar(B),z.distance=N,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,n.spot[_]=z;let K=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,K.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[_]=K.matrix,C.castShadow){let H=t.get(C);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=O,x++}_++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(D).multiplyScalar(B),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=z,p++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let K=C.shadow,H=t.get(C);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=z,g++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(B),z.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[m]=z,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==b||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==w||R.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=b,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=w,R.numLightProbes=A,n.version=CM++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,p=h.matrixWorldInverse;for(let m=0,b=l.length;m<b;m++){let y=l[m];if(y.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),u++}else if(y.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),f++}else if(y.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function um(i){let e=new PM(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function LM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new um(i),e.set(s,[a])):r>=o.length?(a=new um(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var DM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function UM(i,e,t){let n=new br,s=new Le,r=new Le,o=new tt,a=new Ya({depthPacking:Rp}),c=new Za,l={},h=t.maxTextureSize,u={[Yn]:rn,[rn]:Yn,[gn]:gn},d=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:DM,fragmentShader:NM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new jt;g.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Et(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vh;let m=this.type;this.render=function(T,A,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ii),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=m!==hi&&this.type===hi,N=m===hi&&this.type!==hi;for(let O=0,z=T.length;O<z;O++){let K=T[O],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let J=H.getFrameExtents();if(s.multiply(J),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,H.mapSize.y=r.y)),H.map===null||B===!0||N===!0){let te=this.type!==hi?{minFilter:Gt,magFilter:Gt}:{};H.map!==null&&H.map.dispose(),H.map=new ii(s.x,s.y,te),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let X=H.getViewportCount();for(let te=0;te<X;te++){let le=H.getViewport(te);o.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),D.viewport(o),H.updateMatrices(K,te),n=H.getFrustum(),x(A,R,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===hi&&b(H,R),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(M,v,C)};function b(T,A){let R=e.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ii(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,R,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,R,f,_,null)}function y(T,A,R,M){let v=null,C=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)v=C;else if(v=R.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=v.uuid,B=A.uuid,N=l[D];N===void 0&&(N={},l[D]=N);let O=N[B];O===void 0&&(O=v.clone(),N[B]=O,A.addEventListener("dispose",w)),v=O}if(v.visible=A.visible,v.wireframe=A.wireframe,M===hi?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let D=i.properties.get(v);D.light=R}return v}function x(T,A,R,M,v){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===hi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let B=e.update(T),N=T.material;if(Array.isArray(N)){let O=B.groups;for(let z=0,K=O.length;z<K;z++){let H=O[z],J=N[H.materialIndex];if(J&&J.visible){let X=y(T,J,M,v);T.onBeforeShadow(i,T,A,R,B,X,H),i.renderBufferDirect(R,null,B,X,T,H),T.onAfterShadow(i,T,A,R,B,X,H)}}}else if(N.visible){let O=y(T,N,M,v);T.onBeforeShadow(i,T,A,R,B,O,null),i.renderBufferDirect(R,null,B,O,T,null),T.onAfterShadow(i,T,A,R,B,O,null)}}let D=T.children;for(let B=0,N=D.length;B<N;B++)x(D[B],A,R,M,v)}function w(T){T.target.removeEventListener("dispose",w);for(let R in l){let M=l[R],v=T.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var FM={[nl]:il,[sl]:al,[rl]:ll,[_s]:ol,[il]:nl,[al]:sl,[ll]:rl,[ol]:_s};function OM(i,e){function t(){let F=!1,oe=new tt,ce=null,Me=new tt(0,0,0,0);return{setMask:function(ie){ce!==ie&&!F&&(i.colorMask(ie,ie,ie,ie),ce=ie)},setLocked:function(ie){F=ie},setClear:function(ie,ee,Se,Ge,ft){ft===!0&&(ie*=Ge,ee*=Ge,Se*=Ge),oe.set(ie,ee,Se,Ge),Me.equals(oe)===!1&&(i.clearColor(ie,ee,Se,Ge),Me.copy(oe))},reset:function(){F=!1,ce=null,Me.set(-1,0,0,0)}}}function n(){let F=!1,oe=!1,ce=null,Me=null,ie=null;return{setReversed:function(ee){if(oe!==ee){let Se=e.get("EXT_clip_control");ee?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),oe=ee;let Ge=ie;ie=null,this.setClear(Ge)}},getReversed:function(){return oe},setTest:function(ee){ee?Q(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(ee){ce!==ee&&!F&&(i.depthMask(ee),ce=ee)},setFunc:function(ee){if(oe&&(ee=FM[ee]),Me!==ee){switch(ee){case nl:i.depthFunc(i.NEVER);break;case il:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case rl:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case ll:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=ee}},setLocked:function(ee){F=ee},setClear:function(ee){ie!==ee&&(oe&&(ee=1-ee),i.clearDepth(ee),ie=ee)},reset:function(){F=!1,ce=null,Me=null,ie=null,oe=!1}}}function s(){let F=!1,oe=null,ce=null,Me=null,ie=null,ee=null,Se=null,Ge=null,ft=null;return{setTest:function(nt){F||(nt?Q(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(nt){oe!==nt&&!F&&(i.stencilMask(nt),oe=nt)},setFunc:function(nt,gi,$n){(ce!==nt||Me!==gi||ie!==$n)&&(i.stencilFunc(nt,gi,$n),ce=nt,Me=gi,ie=$n)},setOp:function(nt,gi,$n){(ee!==nt||Se!==gi||Ge!==$n)&&(i.stencilOp(nt,gi,$n),ee=nt,Se=gi,Ge=$n)},setLocked:function(nt){F=nt},setClear:function(nt){ft!==nt&&(i.clearStencil(nt),ft=nt)},reset:function(){F=!1,oe=null,ce=null,Me=null,ie=null,ee=null,Se=null,Ge=null,ft=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,b=null,y=null,x=null,w=null,T=null,A=new Ne(0,0,0),R=0,M=!1,v=null,C=null,D=null,B=null,N=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,K=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=K>=2);let J=null,X={},te=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),Te=new tt().fromArray(te),me=new tt().fromArray(le);function xe(F,oe,ce,Me){let ie=new Uint8Array(4),ee=i.createTexture();i.bindTexture(F,ee),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<ce;Se++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(oe+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return ee}let Y={};Y[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(_s),Ue(!1),ye(yh),Q(i.CULL_FACE),it(Ii);function Q(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function ue(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function we(F,oe){return u[F]!==oe?(i.bindFramebuffer(F,oe),u[F]=oe,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function _e(F,oe){let ce=f,Me=!1;if(F){ce=d.get(oe),ce===void 0&&(ce=[],d.set(oe,ce));let ie=F.textures;if(ce.length!==ie.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,Se=ie.length;ee<Se;ee++)ce[ee]=i.COLOR_ATTACHMENT0+ee;ce.length=ie.length,Me=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,Me=!0);Me&&i.drawBuffers(ce)}function He(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let bt={[ji]:i.FUNC_ADD,[Qf]:i.FUNC_SUBTRACT,[ep]:i.FUNC_REVERSE_SUBTRACT};bt[tp]=i.MIN,bt[np]=i.MAX;let L={[ip]:i.ZERO,[sp]:i.ONE,[rp]:i.SRC_COLOR,[Oa]:i.SRC_ALPHA,[up]:i.SRC_ALPHA_SATURATE,[cp]:i.DST_COLOR,[ap]:i.DST_ALPHA,[op]:i.ONE_MINUS_SRC_COLOR,[Ba]:i.ONE_MINUS_SRC_ALPHA,[hp]:i.ONE_MINUS_DST_COLOR,[lp]:i.ONE_MINUS_DST_ALPHA,[dp]:i.CONSTANT_COLOR,[fp]:i.ONE_MINUS_CONSTANT_COLOR,[pp]:i.CONSTANT_ALPHA,[mp]:i.ONE_MINUS_CONSTANT_ALPHA};function it(F,oe,ce,Me,ie,ee,Se,Ge,ft,nt){if(F===Ii){_===!0&&(ue(i.BLEND),_=!1);return}if(_===!1&&(Q(i.BLEND),_=!0),F!==$f){if(F!==p||nt!==M){if((m!==ji||x!==ji)&&(i.blendEquation(i.FUNC_ADD),m=ji,x=ji),nt)switch(F){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mh:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,y=null,w=null,T=null,A.set(0,0,0),R=0,p=F,M=nt}return}ie=ie||oe,ee=ee||ce,Se=Se||Me,(oe!==m||ie!==x)&&(i.blendEquationSeparate(bt[oe],bt[ie]),m=oe,x=ie),(ce!==b||Me!==y||ee!==w||Se!==T)&&(i.blendFuncSeparate(L[ce],L[Me],L[ee],L[Se]),b=ce,y=Me,w=ee,T=Se),(Ge.equals(A)===!1||ft!==R)&&(i.blendColor(Ge.r,Ge.g,Ge.b,ft),A.copy(Ge),R=ft),p=F,M=!1}function ze(F,oe){F.side===gn?ue(i.CULL_FACE):Q(i.CULL_FACE);let ce=F.side===rn;oe&&(ce=!ce),Ue(ce),F.blending===gs&&F.transparent===!1?it(Ii):it(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Me=F.stencilWrite;a.setTest(Me),Me&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),fe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(F){v!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),v=F)}function ye(F){F!==Kf?(Q(i.CULL_FACE),F!==C&&(F===yh?i.cullFace(i.BACK):F===jf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),C=F}function ot(F){F!==D&&(z&&i.lineWidth(F),D=F)}function fe(F,oe,ce){F?(Q(i.POLYGON_OFFSET_FILL),(B!==oe||N!==ce)&&(i.polygonOffset(oe,ce),B=oe,N=ce)):ue(i.POLYGON_OFFSET_FILL)}function Ie(F){F?Q(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function ht(F){F===void 0&&(F=i.TEXTURE0+O-1),J!==F&&(i.activeTexture(F),J=F)}function _t(F,oe,ce){ce===void 0&&(J===null?ce=i.TEXTURE0+O-1:ce=J);let Me=X[ce];Me===void 0&&(Me={type:void 0,texture:void 0},X[ce]=Me),(Me.type!==F||Me.texture!==oe)&&(J!==ce&&(i.activeTexture(ce),J=ce),i.bindTexture(F,oe||Y[F]),Me.type=F,Me.texture=oe)}function I(){let F=X[J];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{i.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ne(){try{i.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{i.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ee(){try{i.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ae(){try{i.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{i.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(F){Te.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Te.copy(F))}function Oe(F){me.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),me.copy(F))}function Re(F,oe){let ce=l.get(oe);ce===void 0&&(ce=new WeakMap,l.set(oe,ce));let Me=ce.get(F);Me===void 0&&(Me=i.getUniformBlockIndex(oe,F.name),ce.set(F,Me))}function de(F,oe){let Me=l.get(oe).get(F);c.get(oe)!==Me&&(i.uniformBlockBinding(oe,Me,F.__bindingPointIndex),c.set(oe,Me))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,X={},u={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,b=null,y=null,x=null,w=null,T=null,A=new Ne(0,0,0),R=0,M=!1,v=null,C=null,D=null,B=null,N=null,Te.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:ue,bindFramebuffer:we,drawBuffers:_e,useProgram:He,setBlending:it,setMaterial:ze,setFlipSided:Ue,setCullFace:ye,setLineWidth:ot,setPolygonOffset:fe,setScissorTest:Ie,activeTexture:ht,bindTexture:_t,unbindTexture:I,compressedTexImage2D:S,compressedTexImage3D:W,texImage2D:Ae,texImage3D:re,updateUBOMapping:Re,uniformBlockBinding:de,texStorage2D:ae,texStorage3D:Ee,texSubImage2D:$,texSubImage3D:ne,compressedTexSubImage2D:j,compressedTexSubImage3D:Ce,scissor:ge,viewport:Oe,reset:qe}}function BM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return f?new OffscreenCanvas(I,S):fr("canvas")}function _(I,S,W){let $=1,ne=_t(I);if((ne.width>W||ne.height>W)&&($=W/Math.max(ne.width,ne.height)),$<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let j=Math.floor($*ne.width),Ce=Math.floor($*ne.height);u===void 0&&(u=g(j,Ce));let ae=S?g(j,Ce):u;return ae.width=j,ae.height=Ce,ae.getContext("2d").drawImage(I,0,0,j,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+j+"x"+Ce+")."),ae}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),I;return I}function p(I){return I.generateMipmaps}function m(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,S,W,$,ne=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j=S;if(S===i.RED&&(W===i.FLOAT&&(j=i.R32F),W===i.HALF_FLOAT&&(j=i.R16F),W===i.UNSIGNED_BYTE&&(j=i.R8)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.R8UI),W===i.UNSIGNED_SHORT&&(j=i.R16UI),W===i.UNSIGNED_INT&&(j=i.R32UI),W===i.BYTE&&(j=i.R8I),W===i.SHORT&&(j=i.R16I),W===i.INT&&(j=i.R32I)),S===i.RG&&(W===i.FLOAT&&(j=i.RG32F),W===i.HALF_FLOAT&&(j=i.RG16F),W===i.UNSIGNED_BYTE&&(j=i.RG8)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RG8UI),W===i.UNSIGNED_SHORT&&(j=i.RG16UI),W===i.UNSIGNED_INT&&(j=i.RG32UI),W===i.BYTE&&(j=i.RG8I),W===i.SHORT&&(j=i.RG16I),W===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGB8UI),W===i.UNSIGNED_SHORT&&(j=i.RGB16UI),W===i.UNSIGNED_INT&&(j=i.RGB32UI),W===i.BYTE&&(j=i.RGB8I),W===i.SHORT&&(j=i.RGB16I),W===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),W===i.UNSIGNED_INT&&(j=i.RGBA32UI),W===i.BYTE&&(j=i.RGBA8I),W===i.SHORT&&(j=i.RGBA16I),W===i.INT&&(j=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),S===i.RGBA){let Ce=ne?ho:$e.getTransfer($);W===i.FLOAT&&(j=i.RGBA32F),W===i.HALF_FLOAT&&(j=i.RGBA16F),W===i.UNSIGNED_BYTE&&(j=Ce===rt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function x(I,S){let W;return I?S===null||S===ts||S===Ir?W=i.DEPTH24_STENCIL8:S===Ln?W=i.DEPTH32F_STENCIL8:S===Rr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ts||S===Ir?W=i.DEPTH_COMPONENT24:S===Ln?W=i.DEPTH_COMPONENT32F:S===Rr&&(W=i.DEPTH_COMPONENT16),W}function w(I,S){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Gt&&I.minFilter!==sn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function T(I){let S=I.target;S.removeEventListener("dispose",T),R(S),S.isVideoTexture&&h.delete(S)}function A(I){let S=I.target;S.removeEventListener("dispose",A),v(S)}function R(I){let S=n.get(I);if(S.__webglInit===void 0)return;let W=I.source,$=d.get(W);if($){let ne=$[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&M(I),Object.keys($).length===0&&d.delete(W)}n.remove(I)}function M(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let W=I.source,$=d.get(W);delete $[S.__cacheKey],o.memory.textures--}function v(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let ne=0;ne<S.__webglFramebuffer[$].length;ne++)i.deleteFramebuffer(S.__webglFramebuffer[$][ne]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let W=I.textures;for(let $=0,ne=W.length;$<ne;$++){let j=n.get(W[$]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(W[$])}n.remove(I)}let C=0;function D(){C=0}function B(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function N(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function O(I,S){let W=n.get(I);if(I.isVideoTexture&&Ie(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let $=I.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,I,S);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function z(I,S){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Y(W,I,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function K(I,S){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Y(W,I,S);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function H(I,S){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Q(W,I,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let J={[Ji]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[ur]:i.MIRRORED_REPEAT},X={[Gt]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[Cs]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[Ar]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},te={[Ip]:i.NEVER,[Fp]:i.ALWAYS,[Pp]:i.LESS,[Uh]:i.LEQUAL,[Lp]:i.EQUAL,[Up]:i.GEQUAL,[Dp]:i.GREATER,[Np]:i.NOTEQUAL};function le(I,S){if(S.type===Ln&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===sn||S.magFilter===Ar||S.magFilter===Cs||S.magFilter===jn||S.minFilter===sn||S.minFilter===Ar||S.minFilter===Cs||S.minFilter===jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,J[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,J[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,J[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,X[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,X[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Gt||S.minFilter!==Cs&&S.minFilter!==jn||S.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Te(I,S){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",T));let $=S.source,ne=d.get($);ne===void 0&&(ne={},d.set($,ne));let j=N(S);if(j!==I.__cacheKey){ne[j]===void 0&&(ne[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ne[j].usedTimes++;let Ce=ne[I.__cacheKey];Ce!==void 0&&(ne[I.__cacheKey].usedTimes--,Ce.usedTimes===0&&M(S)),I.__cacheKey=j,I.__webglTexture=ne[j].texture}return W}function me(I,S,W){return Math.floor(Math.floor(I/W)/S)}function xe(I,S,W,$){let j=I.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,$,S.data);else{j.sort((re,ge)=>re.start-ge.start);let Ce=0;for(let re=1;re<j.length;re++){let ge=j[Ce],Oe=j[re],Re=ge.start+ge.count,de=me(Oe.start,S.width,4),qe=me(ge.start,S.width,4);Oe.start<=Re+1&&de===qe&&me(Oe.start+Oe.count-1,S.width,4)===de?ge.count=Math.max(ge.count,Oe.start+Oe.count-ge.start):(++Ce,j[Ce]=Oe)}j.length=Ce+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let re=0,ge=j.length;re<ge;re++){let Oe=j[re],Re=Math.floor(Oe.start/4),de=Math.ceil(Oe.count/4),qe=Re%S.width,F=Math.floor(Re/S.width),oe=de,ce=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,F),t.texSubImage2D(i.TEXTURE_2D,0,qe,F,oe,ce,W,$,S.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Y(I,S,W){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let ne=Te(I,S),j=S.source;t.bindTexture($,I.__webglTexture,i.TEXTURE0+W);let Ce=n.get(j);if(j.version!==Ce.__version||ne===!0){t.activeTexture(i.TEXTURE0+W);let ae=$e.getPrimaries($e.workingColorSpace),Ee=S.colorSpace===Li?null:$e.getPrimaries(S.colorSpace),Ae=S.colorSpace===Li||ae===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let re=_(S.image,!1,s.maxTextureSize);re=ht(S,re);let ge=r.convert(S.format,S.colorSpace),Oe=r.convert(S.type),Re=y(S.internalFormat,ge,Oe,S.colorSpace,S.isVideoTexture);le($,S);let de,qe=S.mipmaps,F=S.isVideoTexture!==!0,oe=Ce.__version===void 0||ne===!0,ce=j.dataReady,Me=w(S,re);if(S.isDepthTexture)Re=x(S.format===Pr,S.type),oe&&(F?t.texStorage2D(i.TEXTURE_2D,1,Re,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Re,re.width,re.height,0,ge,Oe,null));else if(S.isDataTexture)if(qe.length>0){F&&oe&&t.texStorage2D(i.TEXTURE_2D,Me,Re,qe[0].width,qe[0].height);for(let ie=0,ee=qe.length;ie<ee;ie++)de=qe[ie],F?ce&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,de.width,de.height,ge,Oe,de.data):t.texImage2D(i.TEXTURE_2D,ie,Re,de.width,de.height,0,ge,Oe,de.data);S.generateMipmaps=!1}else F?(oe&&t.texStorage2D(i.TEXTURE_2D,Me,Re,re.width,re.height),ce&&xe(S,re,ge,Oe)):t.texImage2D(i.TEXTURE_2D,0,Re,re.width,re.height,0,ge,Oe,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){F&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Re,qe[0].width,qe[0].height,re.depth);for(let ie=0,ee=qe.length;ie<ee;ie++)if(de=qe[ie],S.format!==on)if(ge!==null)if(F){if(ce)if(S.layerUpdates.size>0){let Se=Hh(de.width,de.height,S.format,S.type);for(let Ge of S.layerUpdates){let ft=de.data.subarray(Ge*Se/de.data.BYTES_PER_ELEMENT,(Ge+1)*Se/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Ge,de.width,de.height,1,ge,ft)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,de.width,de.height,re.depth,ge,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Re,de.width,de.height,re.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,de.width,de.height,re.depth,ge,Oe,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Re,de.width,de.height,re.depth,0,ge,Oe,de.data)}else{F&&oe&&t.texStorage2D(i.TEXTURE_2D,Me,Re,qe[0].width,qe[0].height);for(let ie=0,ee=qe.length;ie<ee;ie++)de=qe[ie],S.format!==on?ge!==null?F?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,de.width,de.height,ge,de.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Re,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?ce&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,de.width,de.height,ge,Oe,de.data):t.texImage2D(i.TEXTURE_2D,ie,Re,de.width,de.height,0,ge,Oe,de.data)}else if(S.isDataArrayTexture)if(F){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Re,re.width,re.height,re.depth),ce)if(S.layerUpdates.size>0){let ie=Hh(re.width,re.height,S.format,S.type);for(let ee of S.layerUpdates){let Se=re.data.subarray(ee*ie/re.data.BYTES_PER_ELEMENT,(ee+1)*ie/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,re.width,re.height,1,ge,Oe,Se)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ge,Oe,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,re.width,re.height,re.depth,0,ge,Oe,re.data);else if(S.isData3DTexture)F?(oe&&t.texStorage3D(i.TEXTURE_3D,Me,Re,re.width,re.height,re.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ge,Oe,re.data)):t.texImage3D(i.TEXTURE_3D,0,Re,re.width,re.height,re.depth,0,ge,Oe,re.data);else if(S.isFramebufferTexture){if(oe)if(F)t.texStorage2D(i.TEXTURE_2D,Me,Re,re.width,re.height);else{let ie=re.width,ee=re.height;for(let Se=0;Se<Me;Se++)t.texImage2D(i.TEXTURE_2D,Se,Re,ie,ee,0,ge,Oe,null),ie>>=1,ee>>=1}}else if(qe.length>0){if(F&&oe){let ie=_t(qe[0]);t.texStorage2D(i.TEXTURE_2D,Me,Re,ie.width,ie.height)}for(let ie=0,ee=qe.length;ie<ee;ie++)de=qe[ie],F?ce&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ge,Oe,de):t.texImage2D(i.TEXTURE_2D,ie,Re,ge,Oe,de);S.generateMipmaps=!1}else if(F){if(oe){let ie=_t(re);t.texStorage2D(i.TEXTURE_2D,Me,Re,ie.width,ie.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Oe,re)}else t.texImage2D(i.TEXTURE_2D,0,Re,ge,Oe,re);p(S)&&m($),Ce.__version=j.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Q(I,S,W){if(S.image.length!==6)return;let $=Te(I,S),ne=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let j=n.get(ne);if(ne.version!==j.__version||$===!0){t.activeTexture(i.TEXTURE0+W);let Ce=$e.getPrimaries($e.workingColorSpace),ae=S.colorSpace===Li?null:$e.getPrimaries(S.colorSpace),Ee=S.colorSpace===Li||Ce===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ae=S.isCompressedTexture||S.image[0].isCompressedTexture,re=S.image[0]&&S.image[0].isDataTexture,ge=[];for(let ee=0;ee<6;ee++)!Ae&&!re?ge[ee]=_(S.image[ee],!0,s.maxCubemapSize):ge[ee]=re?S.image[ee].image:S.image[ee],ge[ee]=ht(S,ge[ee]);let Oe=ge[0],Re=r.convert(S.format,S.colorSpace),de=r.convert(S.type),qe=y(S.internalFormat,Re,de,S.colorSpace),F=S.isVideoTexture!==!0,oe=j.__version===void 0||$===!0,ce=ne.dataReady,Me=w(S,Oe);le(i.TEXTURE_CUBE_MAP,S);let ie;if(Ae){F&&oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,qe,Oe.width,Oe.height);for(let ee=0;ee<6;ee++){ie=ge[ee].mipmaps;for(let Se=0;Se<ie.length;Se++){let Ge=ie[Se];S.format!==on?Re!==null?F?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,0,0,Ge.width,Ge.height,Re,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,qe,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,0,0,Ge.width,Ge.height,Re,de,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,qe,Ge.width,Ge.height,0,Re,de,Ge.data)}}}else{if(ie=S.mipmaps,F&&oe){ie.length>0&&Me++;let ee=_t(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,qe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(re){F?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,ge[ee].width,ge[ee].height,Re,de,ge[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,ge[ee].width,ge[ee].height,0,Re,de,ge[ee].data);for(let Se=0;Se<ie.length;Se++){let ft=ie[Se].image[ee].image;F?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,0,0,ft.width,ft.height,Re,de,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,qe,ft.width,ft.height,0,Re,de,ft.data)}}else{F?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Re,de,ge[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,qe,Re,de,ge[ee]);for(let Se=0;Se<ie.length;Se++){let Ge=ie[Se];F?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,0,0,Re,de,Ge.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,qe,Re,de,Ge.image[ee])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),j.__version=ne.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ue(I,S,W,$,ne,j){let Ce=r.convert(W.format,W.colorSpace),ae=r.convert(W.type),Ee=y(W.internalFormat,Ce,ae,W.colorSpace),Ae=n.get(S),re=n.get(W);if(re.__renderTarget=S,!Ae.__hasExternalTextures){let ge=Math.max(1,S.width>>j),Oe=Math.max(1,S.height>>j);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,j,Ee,ge,Oe,S.depth,0,Ce,ae,null):t.texImage2D(ne,j,Ee,ge,Oe,0,Ce,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),fe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,ne,re.__webglTexture,0,ot(S)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,ne,re.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(I,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let $=S.depthTexture,ne=$&&$.isDepthTexture?$.type:null,j=x(S.stencilBuffer,ne),Ce=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=ot(S);fe(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,j,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,j,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,j,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,I)}else{let $=S.textures;for(let ne=0;ne<$.length;ne++){let j=$[ne],Ce=r.convert(j.format,j.colorSpace),ae=r.convert(j.type),Ee=y(j.internalFormat,Ce,ae,j.colorSpace),Ae=ot(S);W&&fe(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,Ee,S.width,S.height):fe(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,Ee,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _e(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),O(S.depthTexture,0);let ne=$.__webglTexture,j=ot(S);if(S.depthTexture.format===dr)fe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(S.depthTexture.format===Pr)fe(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function He(I){let S=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let $=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",ne)};$.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=$}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let $=I.texture.mipmaps;$&&$.length>0?_e(S.__webglFramebuffer[0],I):_e(S.__webglFramebuffer,I)}else if(W){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),we(S.__webglDepthbuffer[$],I,!1);else{let ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,j)}}else{let $=I.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),we(S.__webglDepthbuffer,I,!1);else{let ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(I,S,W){let $=n.get(I);S!==void 0&&ue($.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&He(I)}function L(I){let S=I.texture,W=n.get(I),$=n.get(S);I.addEventListener("dispose",A);let ne=I.textures,j=I.isWebGLCubeRenderTarget===!0,Ce=ne.length>1;if(Ce||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),j){W.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[ae]=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)W.__webglFramebuffer[ae][Ee]=i.createFramebuffer()}else W.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let ae=0;ae<S.mipmaps.length;ae++)W.__webglFramebuffer[ae]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let ae=0,Ee=ne.length;ae<Ee;ae++){let Ae=n.get(ne[ae]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&fe(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ae=0;ae<ne.length;ae++){let Ee=ne[ae];W.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ae]);let Ae=r.convert(Ee.format,Ee.colorSpace),re=r.convert(Ee.type),ge=y(Ee.internalFormat,Ae,re,Ee.colorSpace,I.isXRRenderTarget===!0),Oe=ot(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,ge,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,W.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),we(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),le(i.TEXTURE_CUBE_MAP,S);for(let ae=0;ae<6;ae++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)ue(W.__webglFramebuffer[ae][Ee],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee);else ue(W.__webglFramebuffer[ae],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);p(S)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ae=0,Ee=ne.length;ae<Ee;ae++){let Ae=ne[ae],re=n.get(Ae),ge=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,re.__webglTexture),le(ge,Ae),ue(W.__webglFramebuffer,I,Ae,i.COLOR_ATTACHMENT0+ae,ge,0),p(Ae)&&m(ge)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ae=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,$.__webglTexture),le(ae,S),S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)ue(W.__webglFramebuffer[Ee],I,S,i.COLOR_ATTACHMENT0,ae,Ee);else ue(W.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,ae,0);p(S)&&m(ae),t.unbindTexture()}I.depthBuffer&&He(I)}function it(I){let S=I.textures;for(let W=0,$=S.length;W<$;W++){let ne=S[W];if(p(ne)){let j=b(I),Ce=n.get(ne).__webglTexture;t.bindTexture(j,Ce),m(j),t.unbindTexture()}}}let ze=[],Ue=[];function ye(I){if(I.samples>0){if(fe(I)===!1){let S=I.textures,W=I.width,$=I.height,ne=i.COLOR_BUFFER_BIT,j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(I),ae=S.length>1;if(ae)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);let Ee=I.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let re=n.get(S[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,W,$,0,0,W,$,ne,i.NEAREST),c===!0&&(ze.length=0,Ue.length=0,ze.push(i.COLOR_ATTACHMENT0+Ae),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ze.push(j),Ue.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ue)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let re=n.get(S[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function ot(I){return Math.min(s.maxSamples,I.samples)}function fe(I){let S=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ie(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function ht(I,S){let W=I.colorSpace,$=I.format,ne=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==Wt&&W!==Li&&($e.getTransfer(W)===rt?($!==on||ne!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function _t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=D,this.setTexture2D=O,this.setTexture2DArray=z,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=bt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=fe}function kM(i,e){function t(n,s=Li){let r,o=$e.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eh)return i.BYTE;if(n===Ah)return i.SHORT;if(n===Rr)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Cr)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===Ph)return i.RGB;if(n===on)return i.RGBA;if(n===dr)return i.DEPTH_COMPONENT;if(n===Pr)return i.DEPTH_STENCIL;if(n===ml)return i.RED;if(n===gl)return i.RED_INTEGER;if(n===Lh)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===xl)return i.RGBA_INTEGER;if(n===Vo||n===Ho||n===Go||n===Wo)if(o===rt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===vl||n===Ml||n===bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===wl||n===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===wl)return o===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===El||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Al)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ll)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return o===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zl||n===Vl||n===Hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zl)return o===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Wl||n===Xl||n===ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,VM=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kn({vertexShader:zM,fragmentShader:VM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends ni{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new tu,m={},b=t.getContextAttributes(),y=null,x=null,w=[],T=[],A=new Le,R=null,M=new Vt;M.viewport=new tt;let v=new Vt;v.viewport=new tt;let C=[M,v],D=new tl,B=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=w[Y];return Q===void 0&&(Q=new xr,w[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=w[Y];return Q===void 0&&(Q=new xr,w[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=w[Y];return Q===void 0&&(Q=new xr,w[Y]=Q),Q.getHandSpace()};function O(Y){let Q=T.indexOf(Y.inputSource);if(Q===-1)return;let ue=w[Q];ue!==void 0&&(ue.update(Y.inputSource,Y.frame,l||o),ue.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let Y=0;Y<w.length;Y++){let Q=T[Y];Q!==null&&(T[Y]=null,w[Y].disconnect(Q))}B=null,N=null,p.reset();for(let Y in m)delete m[Y];e.setRenderTarget(y),f=null,d=null,u=null,s=null,x=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,we=null,_e=null;b.depth&&(_e=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=b.stencil?Pr:dr,we=b.stencil?Ir:ts);let He={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(He),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new ii(d.textureWidth,d.textureHeight,{format:on,type:Jn,depthTexture:new To(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ii(f.framebufferWidth,f.framebufferHeight,{format:on,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(Y){for(let Q=0;Q<Y.removed.length;Q++){let ue=Y.removed[Q],we=T.indexOf(ue);we>=0&&(T[we]=null,w[we].disconnect(ue))}for(let Q=0;Q<Y.added.length;Q++){let ue=Y.added[Q],we=T.indexOf(ue);if(we===-1){for(let He=0;He<w.length;He++)if(He>=T.length){T.push(ue),we=He;break}else if(T[He]===null){T[He]=ue,we=He;break}if(we===-1)break}let _e=w[we];_e&&_e.connect(ue)}}let H=new U,J=new U;function X(Y,Q,ue){H.setFromMatrixPosition(Q.matrixWorld),J.setFromMatrixPosition(ue.matrixWorld);let we=H.distanceTo(J),_e=Q.projectionMatrix.elements,He=ue.projectionMatrix.elements,bt=_e[14]/(_e[10]-1),L=_e[14]/(_e[10]+1),it=(_e[9]+1)/_e[5],ze=(_e[9]-1)/_e[5],Ue=(_e[8]-1)/_e[0],ye=(He[8]+1)/He[0],ot=bt*Ue,fe=bt*ye,Ie=we/(-Ue+ye),ht=Ie*-Ue;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ht),Y.translateZ(Ie),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),_e[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let _t=bt+Ie,I=L+Ie,S=ot-ht,W=fe+(we-ht),$=it*L/I*_t,ne=ze*L/I*_t;Y.projectionMatrix.makePerspective(S,W,$,ne,_t,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function te(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let Q=Y.near,ue=Y.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(ue=p.depthFar)),D.near=v.near=M.near=Q,D.far=v.far=M.far=ue,(B!==D.near||N!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,N=D.far),D.layers.mask=Y.layers.mask|6,M.layers.mask=D.layers.mask&3,v.layers.mask=D.layers.mask&5;let we=Y.parent,_e=D.cameras;te(D,we);for(let He=0;He<_e.length;He++)te(_e[He],we);_e.length===2?X(D,M,v):D.projectionMatrix.copy(M.projectionMatrix),le(Y,D,we)};function le(Y,Q,ue){ue===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(ue.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=vs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Y){return m[Y]};let Te=null;function me(Y,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){let ue=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let we=!1;ue.length!==D.cameras.length&&(D.cameras.length=0,we=!0);for(let L=0;L<ue.length;L++){let it=ue[L],ze=null;if(f!==null)ze=f.getViewport(it);else{let ye=u.getViewSubImage(d,it);ze=ye.viewport,L===0&&(e.setRenderTargetTextures(x,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(x))}let Ue=C[L];Ue===void 0&&(Ue=new Vt,Ue.layers.enable(L),Ue.viewport=new tt,C[L]=Ue),Ue.matrix.fromArray(it.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(it.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(ze.x,ze.y,ze.width,ze.height),L===0&&(D.matrix.copy(Ue.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),we===!0&&D.cameras.push(Ue)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let L=u.getDepthInformation(ue[0]);L&&L.isValid&&L.texture&&p.init(L,s.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let L=0;L<ue.length;L++){let it=ue[L].camera;if(it){let ze=m[it];ze||(ze=new Eo,m[it]=ze);let Ue=u.getCameraImage(it);ze.sourceTexture=Ue}}}}for(let ue=0;ue<w.length;ue++){let we=T[ue],_e=w[ue];we!==null&&_e!==void 0&&_e.update(we,Q,l||o)}Te&&Te(Y,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let xe=new dm;xe.setAnimationLoop(me),this.setAnimationLoop=function(Y){Te=Y},this.dispose=function(){}}},Ls=new Zn,HM=new Ve;function GM(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,kh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,y,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,b,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===rn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===rn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m),y=b.envMap,x=b.envMapRotation;y&&(p.envMap.value=y,Ls.copy(x),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),p.envMapRotation.value.setFromMatrix4(HM.makeRotationFromEuler(Ls)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,b,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function WM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){let x=y.program;n.uniformBlockBinding(b,x)}function l(b,y){let x=s[b.id];x===void 0&&(g(b),x=h(b),s[b.id]=x,b.addEventListener("dispose",p));let w=y.program;n.updateUBOMapping(b,w);let T=e.render.frame;r[b.id]!==T&&(d(b),r[b.id]=T)}function h(b){let y=u();b.__bindingPointIndex=y;let x=i.createBuffer(),w=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let y=s[b.id],x=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,A=x.length;T<A;T++){let R=Array.isArray(x[T])?x[T]:[x[T]];for(let M=0,v=R.length;M<v;M++){let C=R[M];if(f(C,T,M,w)===!0){let D=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],N=0;for(let O=0;O<B.length;O++){let z=B[O],K=_(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,D+N,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,N),N+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,y,x,w){let T=b.value,A=y+"_"+x;if(w[A]===void 0)return typeof T=="number"||typeof T=="boolean"?w[A]=T:w[A]=T.clone(),!0;{let R=w[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return w[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(b){let y=b.uniforms,x=0,w=16;for(let A=0,R=y.length;A<R;A++){let M=Array.isArray(y[A])?y[A]:[y[A]];for(let v=0,C=M.length;v<C;v++){let D=M[v],B=Array.isArray(D.value)?D.value:[D.value];for(let N=0,O=B.length;N<O;N++){let z=B[N],K=_(z),H=x%w,J=H%K.boundary,X=H+J;x+=J,X!==0&&w-X<K.storage&&(x+=w-X),D.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=K.storage}}}let T=x%w;return T>0&&(x+=w-T),b.__size=x,b.__cache={},this}function _(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function p(b){let y=b.target;y.removeEventListener("dispose",p);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Jl=class{constructor(e={}){let{canvas:t=Op(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),p=null,m=null,b=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=wt;let T=0,A=0,R=null,M=-1,v=null,C=new tt,D=new tt,B=null,N=new Ne(0),O=0,z=t.width,K=t.height,H=1,J=null,X=null,te=new tt(0,0,z,K),le=new tt(0,0,z,K),Te=!1,me=new br,xe=!1,Y=!1,Q=new Ve,ue=new U,we=new tt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function bt(){return R===null?H:1}let L=n;function it(E,k){return t.getContext(E,k)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ie,!1),L===null){let k="webgl2";if(L=it(k,E),L===null)throw it(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ze,Ue,ye,ot,fe,Ie,ht,_t,I,S,W,$,ne,j,Ce,ae,Ee,Ae,re,ge,Oe,Re,de,qe;function F(){ze=new lv(L),ze.init(),Re=new kM(L,ze),Ue=new tv(L,ze,e,Re),ye=new OM(L,ze),Ue.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),ot=new uv(L),fe=new wM,Ie=new BM(L,ze,ye,fe,Ue,Re,ot),ht=new iv(x),_t=new av(x),I=new __(L),de=new Qy(L,I),S=new cv(L,I,ot,de),W=new fv(L,S,I,ot),re=new dv(L,Ue,Ie),ae=new nv(fe),$=new SM(x,ht,_t,ze,Ue,de,ae),ne=new GM(x,fe),j=new EM,Ce=new LM(ze),Ae=new $y(x,ht,_t,ye,W,f,c),Ee=new UM(x,W,Ue),qe=new WM(L,ot,Ue,ye),ge=new ev(L,ze,ot),Oe=new hv(L,ze,ot),ot.programs=$.programs,x.capabilities=Ue,x.extensions=ze,x.properties=fe,x.renderLists=j,x.shadowMap=Ee,x.state=ye,x.info=ot}F();let oe=new nu(x,L);this.xr=oe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=ze.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ze.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(z,K,!1))},this.getSize=function(E){return E.set(z,K)},this.setSize=function(E,k,q=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,K=k,t.width=Math.floor(E*H),t.height=Math.floor(k*H),q===!0&&(t.style.width=E+"px",t.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(z*H,K*H).floor()},this.setDrawingBufferSize=function(E,k,q){z=E,K=k,H=q,t.width=Math.floor(E*q),t.height=Math.floor(k*q),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(te)},this.setViewport=function(E,k,q,Z){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,k,q,Z),ye.viewport(C.copy(te).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(le)},this.setScissor=function(E,k,q,Z){E.isVector4?le.set(E.x,E.y,E.z,E.w):le.set(E,k,q,Z),ye.scissor(D.copy(le).multiplyScalar(H).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(E){ye.setScissorTest(Te=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){X=E},this.getClearColor=function(E){return E.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,q=!0){let Z=0;if(E){let V=!1;if(R!==null){let se=R.texture.format;V=se===xl||se===_l||se===gl}if(V){let se=R.texture.type,pe=se===Jn||se===ts||se===Rr||se===Ir||se===fl||se===pl,be=Ae.getClearColor(),ve=Ae.getClearAlpha(),Fe=be.r,ke=be.g,Pe=be.b;pe?(g[0]=Fe,g[1]=ke,g[2]=Pe,g[3]=ve,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Fe,_[1]=ke,_[2]=Pe,_[3]=ve,L.clearBufferiv(L.COLOR,0,_))}else Z|=L.COLOR_BUFFER_BIT}k&&(Z|=L.DEPTH_BUFFER_BIT),q&&(Z|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Ae.dispose(),j.dispose(),Ce.dispose(),fe.dispose(),ht.dispose(),_t.dispose(),W.dispose(),de.dispose(),qe.dispose(),$.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",$n),oe.removeEventListener("sessionend",sd),ss.stop()};function ce(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=ot.autoReset,k=Ee.enabled,q=Ee.autoUpdate,Z=Ee.needsUpdate,V=Ee.type;F(),ot.autoReset=E,Ee.enabled=k,Ee.autoUpdate=q,Ee.needsUpdate=Z,Ee.type=V}function ie(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ee(E){let k=E.target;k.removeEventListener("dispose",ee),Se(k)}function Se(E){Ge(E),fe.remove(E)}function Ge(E){let k=fe.get(E).programs;k!==void 0&&(k.forEach(function(q){$.releaseProgram(q)}),E.isShaderMaterial&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,q,Z,V,se){k===null&&(k=_e);let pe=V.isMesh&&V.matrixWorld.determinant()<0,be=yg(E,k,q,Z,V);ye.setMaterial(Z,pe);let ve=q.index,Fe=1;if(Z.wireframe===!0){if(ve=S.getWireframeAttribute(q),ve===void 0)return;Fe=2}let ke=q.drawRange,Pe=q.attributes.position,Je=ke.start*Fe,at=(ke.start+ke.count)*Fe;se!==null&&(Je=Math.max(Je,se.start*Fe),at=Math.min(at,(se.start+se.count)*Fe)),ve!==null?(Je=Math.max(Je,0),at=Math.min(at,ve.count)):Pe!=null&&(Je=Math.max(Je,0),at=Math.min(at,Pe.count));let St=at-Je;if(St<0||St===1/0)return;de.setup(V,Z,be,q,ve);let pt,ut=ge;if(ve!==null&&(pt=I.get(ve),ut=Oe,ut.setIndex(pt)),V.isMesh)Z.wireframe===!0?(ye.setLineWidth(Z.wireframeLinewidth*bt()),ut.setMode(L.LINES)):ut.setMode(L.TRIANGLES);else if(V.isLine){let De=Z.linewidth;De===void 0&&(De=1),ye.setLineWidth(De*bt()),V.isLineSegments?ut.setMode(L.LINES):V.isLineLoop?ut.setMode(L.LINE_LOOP):ut.setMode(L.LINE_STRIP)}else V.isPoints?ut.setMode(L.POINTS):V.isSprite&&ut.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))ut.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let De=V._multiDrawStarts,yt=V._multiDrawCounts,et=V._multiDrawCount,yn=ve?I.get(ve).bytesPerElement:1,Vs=fe.get(Z).currentProgram.getUniforms();for(let vn=0;vn<et;vn++)Vs.setValue(L,"_gl_DrawID",vn),ut.render(De[vn]/yn,yt[vn])}else if(V.isInstancedMesh)ut.renderInstances(Je,St,V.count);else if(q.isInstancedBufferGeometry){let De=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,yt=Math.min(q.instanceCount,De);ut.renderInstances(Je,St,yt)}else ut.render(Je,St)};function ft(E,k,q){E.transparent===!0&&E.side===gn&&E.forceSinglePass===!1?(E.side=rn,E.needsUpdate=!0,na(E,k,q),E.side=Yn,E.needsUpdate=!0,na(E,k,q),E.side=gn):na(E,k,q)}this.compile=function(E,k,q=null){q===null&&(q=E),m=Ce.get(q),m.init(k),y.push(m),q.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),E!==q&&E.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights();let Z=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let se=V.material;if(se)if(Array.isArray(se))for(let pe=0;pe<se.length;pe++){let be=se[pe];ft(be,q,V),Z.add(be)}else ft(se,q,V),Z.add(se)}),m=y.pop(),Z},this.compileAsync=function(E,k,q=null){let Z=this.compile(E,k,q);return new Promise(V=>{function se(){if(Z.forEach(function(pe){fe.get(pe).currentProgram.isReady()&&Z.delete(pe)}),Z.size===0){V(E);return}setTimeout(se,10)}ze.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let nt=null;function gi(E){nt&&nt(E)}function $n(){ss.stop()}function sd(){ss.start()}let ss=new dm;ss.setAnimationLoop(gi),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(E){nt=E,oe.setAnimationLoop(E),E===null?ss.stop():ss.start()},oe.addEventListener("sessionstart",$n),oe.addEventListener("sessionend",sd),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(k),k=oe.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,k,R),m=Ce.get(E,y.length),m.init(k),y.push(m),Q.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),me.setFromProjectionMatrix(Q,Xn,k.reversedDepth),Y=this.localClippingEnabled,xe=ae.init(this.clippingPlanes,Y),p=j.get(E,b.length),p.init(),b.push(p),oe.enabled===!0&&oe.isPresenting===!0){let se=x.xr.getDepthSensingMesh();se!==null&&pc(se,k,-1/0,x.sortObjects)}pc(E,k,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(J,X),He=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,He&&Ae.addToRenderList(p,E),this.info.render.frame++,xe===!0&&ae.beginShadows();let q=m.state.shadowsArray;Ee.render(q,E,k),xe===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=p.opaque,V=p.transmissive;if(m.setupLights(),k.isArrayCamera){let se=k.cameras;if(V.length>0)for(let pe=0,be=se.length;pe<be;pe++){let ve=se[pe];od(Z,V,E,ve)}He&&Ae.render(E);for(let pe=0,be=se.length;pe<be;pe++){let ve=se[pe];rd(p,E,ve,ve.viewport)}}else V.length>0&&od(Z,V,E,k),He&&Ae.render(E),rd(p,E,k);R!==null&&A===0&&(Ie.updateMultisampleRenderTarget(R),Ie.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(x,E,k),de.resetDefaultState(),M=-1,v=null,y.pop(),y.length>0?(m=y[y.length-1],xe===!0&&ae.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?p=b[b.length-1]:p=null};function pc(E,k,q,Z){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||me.intersectsSprite(E)){Z&&we.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Q);let pe=W.update(E),be=E.material;be.visible&&p.push(E,pe,be,q,we.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||me.intersectsObject(E))){let pe=W.update(E),be=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),we.copy(E.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),we.copy(pe.boundingSphere.center)),we.applyMatrix4(E.matrixWorld).applyMatrix4(Q)),Array.isArray(be)){let ve=pe.groups;for(let Fe=0,ke=ve.length;Fe<ke;Fe++){let Pe=ve[Fe],Je=be[Pe.materialIndex];Je&&Je.visible&&p.push(E,pe,Je,q,we.z,Pe)}}else be.visible&&p.push(E,pe,be,q,we.z,null)}}let se=E.children;for(let pe=0,be=se.length;pe<be;pe++)pc(se[pe],k,q,Z)}function rd(E,k,q,Z){let V=E.opaque,se=E.transmissive,pe=E.transparent;m.setupLightsView(q),xe===!0&&ae.setGlobalState(x.clippingPlanes,q),Z&&ye.viewport(C.copy(Z)),V.length>0&&ta(V,k,q),se.length>0&&ta(se,k,q),pe.length>0&&ta(pe,k,q),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function od(E,k,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Z.id]===void 0&&(m.state.transmissionRenderTarget[Z.id]=new ii(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?Cr:Jn,minFilter:jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let se=m.state.transmissionRenderTarget[Z.id],pe=Z.viewport||C;se.setSize(pe.z*x.transmissionResolutionScale,pe.w*x.transmissionResolutionScale);let be=x.getRenderTarget(),ve=x.getActiveCubeFace(),Fe=x.getActiveMipmapLevel();x.setRenderTarget(se),x.getClearColor(N),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),He&&Ae.render(q);let ke=x.toneMapping;x.toneMapping=Pi;let Pe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),m.setupLightsView(Z),xe===!0&&ae.setGlobalState(x.clippingPlanes,Z),ta(E,q,Z),Ie.updateMultisampleRenderTarget(se),Ie.updateRenderTargetMipmap(se),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let at=0,St=k.length;at<St;at++){let pt=k[at],ut=pt.object,De=pt.geometry,yt=pt.material,et=pt.group;if(yt.side===gn&&ut.layers.test(Z.layers)){let yn=yt.side;yt.side=rn,yt.needsUpdate=!0,ad(ut,q,Z,De,yt,et),yt.side=yn,yt.needsUpdate=!0,Je=!0}}Je===!0&&(Ie.updateMultisampleRenderTarget(se),Ie.updateRenderTargetMipmap(se))}x.setRenderTarget(be,ve,Fe),x.setClearColor(N,O),Pe!==void 0&&(Z.viewport=Pe),x.toneMapping=ke}function ta(E,k,q){let Z=k.isScene===!0?k.overrideMaterial:null;for(let V=0,se=E.length;V<se;V++){let pe=E[V],be=pe.object,ve=pe.geometry,Fe=pe.group,ke=pe.material;ke.allowOverride===!0&&Z!==null&&(ke=Z),be.layers.test(q.layers)&&ad(be,k,q,ve,ke,Fe)}}function ad(E,k,q,Z,V,se){E.onBeforeRender(x,k,q,Z,V,se),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(x,k,q,Z,E,se),V.transparent===!0&&V.side===gn&&V.forceSinglePass===!1?(V.side=rn,V.needsUpdate=!0,x.renderBufferDirect(q,k,Z,V,E,se),V.side=Yn,V.needsUpdate=!0,x.renderBufferDirect(q,k,Z,V,E,se),V.side=gn):x.renderBufferDirect(q,k,Z,V,E,se),E.onAfterRender(x,k,q,Z,V,se)}function na(E,k,q){k.isScene!==!0&&(k=_e);let Z=fe.get(E),V=m.state.lights,se=m.state.shadowsArray,pe=V.state.version,be=$.getParameters(E,V.state,se,k,q),ve=$.getProgramCacheKey(be),Fe=Z.programs;Z.environment=E.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(E.isMeshStandardMaterial?_t:ht).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Fe===void 0&&(E.addEventListener("dispose",ee),Fe=new Map,Z.programs=Fe);let ke=Fe.get(ve);if(ke!==void 0){if(Z.currentProgram===ke&&Z.lightsStateVersion===pe)return cd(E,be),ke}else be.uniforms=$.getUniforms(E),E.onBeforeCompile(be,x),ke=$.acquireProgram(be,ve),Fe.set(ve,ke),Z.uniforms=be.uniforms;let Pe=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=ae.uniform),cd(E,be),Z.needsLights=Mg(E),Z.lightsStateVersion=pe,Z.needsLights&&(Pe.ambientLightColor.value=V.state.ambient,Pe.lightProbe.value=V.state.probe,Pe.directionalLights.value=V.state.directional,Pe.directionalLightShadows.value=V.state.directionalShadow,Pe.spotLights.value=V.state.spot,Pe.spotLightShadows.value=V.state.spotShadow,Pe.rectAreaLights.value=V.state.rectArea,Pe.ltc_1.value=V.state.rectAreaLTC1,Pe.ltc_2.value=V.state.rectAreaLTC2,Pe.pointLights.value=V.state.point,Pe.pointLightShadows.value=V.state.pointShadow,Pe.hemisphereLights.value=V.state.hemi,Pe.directionalShadowMap.value=V.state.directionalShadowMap,Pe.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Pe.spotShadowMap.value=V.state.spotShadowMap,Pe.spotLightMatrix.value=V.state.spotLightMatrix,Pe.spotLightMap.value=V.state.spotLightMap,Pe.pointShadowMap.value=V.state.pointShadowMap,Pe.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=ke,Z.uniformsList=null,ke}function ld(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Ur.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function cd(E,k){let q=fe.get(E);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function yg(E,k,q,Z,V){k.isScene!==!0&&(k=_e),Ie.resetTextureUnits();let se=k.fog,pe=Z.isMeshStandardMaterial?k.environment:null,be=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Wt,ve=(Z.isMeshStandardMaterial?_t:ht).get(Z.envMap||pe),Fe=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ke=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Pe=!!q.morphAttributes.position,Je=!!q.morphAttributes.normal,at=!!q.morphAttributes.color,St=Pi;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(St=x.toneMapping);let pt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ut=pt!==void 0?pt.length:0,De=fe.get(Z),yt=m.state.lights;if(xe===!0&&(Y===!0||E!==v)){let en=E===v&&Z.id===M;ae.setState(Z,E,en)}let et=!1;Z.version===De.__version?(De.needsLights&&De.lightsStateVersion!==yt.state.version||De.outputColorSpace!==be||V.isBatchedMesh&&De.batching===!1||!V.isBatchedMesh&&De.batching===!0||V.isBatchedMesh&&De.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&De.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&De.instancing===!1||!V.isInstancedMesh&&De.instancing===!0||V.isSkinnedMesh&&De.skinning===!1||!V.isSkinnedMesh&&De.skinning===!0||V.isInstancedMesh&&De.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&De.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&De.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&De.instancingMorph===!1&&V.morphTexture!==null||De.envMap!==ve||Z.fog===!0&&De.fog!==se||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ae.numPlanes||De.numIntersection!==ae.numIntersection)||De.vertexAlphas!==Fe||De.vertexTangents!==ke||De.morphTargets!==Pe||De.morphNormals!==Je||De.morphColors!==at||De.toneMapping!==St||De.morphTargetsCount!==ut)&&(et=!0):(et=!0,De.__version=Z.version);let yn=De.currentProgram;et===!0&&(yn=na(Z,k,V));let Vs=!1,vn=!1,Gr=!1,vt=yn.getUniforms(),An=De.uniforms;if(ye.useProgram(yn.program)&&(Vs=!0,vn=!0,Gr=!0),Z.id!==M&&(M=Z.id,vn=!0),Vs||v!==E){ye.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),vt.setValue(L,"projectionMatrix",E.projectionMatrix),vt.setValue(L,"viewMatrix",E.matrixWorldInverse);let an=vt.map.cameraPosition;an!==void 0&&an.setValue(L,ue.setFromMatrixPosition(E.matrixWorld)),Ue.logarithmicDepthBuffer&&vt.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&vt.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,vn=!0,Gr=!0)}if(V.isSkinnedMesh){vt.setOptional(L,V,"bindMatrix"),vt.setOptional(L,V,"bindMatrixInverse");let en=V.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),vt.setValue(L,"boneTexture",en.boneTexture,Ie))}V.isBatchedMesh&&(vt.setOptional(L,V,"batchingTexture"),vt.setValue(L,"batchingTexture",V._matricesTexture,Ie),vt.setOptional(L,V,"batchingIdTexture"),vt.setValue(L,"batchingIdTexture",V._indirectTexture,Ie),vt.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&vt.setValue(L,"batchingColorTexture",V._colorsTexture,Ie));let Rn=q.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&re.update(V,q,yn),(vn||De.receiveShadow!==V.receiveShadow)&&(De.receiveShadow=V.receiveShadow,vt.setValue(L,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(An.envMap.value=ve,An.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&k.environment!==null&&(An.envMapIntensity.value=k.environmentIntensity),vn&&(vt.setValue(L,"toneMappingExposure",x.toneMappingExposure),De.needsLights&&vg(An,Gr),se&&Z.fog===!0&&ne.refreshFogUniforms(An,se),ne.refreshMaterialUniforms(An,Z,H,K,m.state.transmissionRenderTarget[E.id]),Ur.upload(L,ld(De),An,Ie)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ur.upload(L,ld(De),An,Ie),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&vt.setValue(L,"center",V.center),vt.setValue(L,"modelViewMatrix",V.modelViewMatrix),vt.setValue(L,"normalMatrix",V.normalMatrix),vt.setValue(L,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let en=Z.uniformsGroups;for(let an=0,mc=en.length;an<mc;an++){let rs=en[an];qe.update(rs,yn),qe.bind(rs,yn)}}return yn}function vg(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Mg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,k,q){let Z=fe.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),fe.get(E.texture).__webglTexture=k,fe.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let q=fe.get(E);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0};let bg=L.createFramebuffer();this.setRenderTarget=function(E,k=0,q=0){R=E,T=k,A=q;let Z=!0,V=null,se=!1,pe=!1;if(E){let ve=fe.get(E);if(ve.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(L.FRAMEBUFFER,null),Z=!1;else if(ve.__webglFramebuffer===void 0)Ie.setupRenderTarget(E);else if(ve.__hasExternalTextures)Ie.rebindTextures(E,fe.get(E.texture).__webglTexture,fe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Pe=E.depthTexture;if(ve.__boundDepthTexture!==Pe){if(Pe!==null&&fe.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(E)}}let Fe=E.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(pe=!0);let ke=fe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ke[k])?V=ke[k][q]:V=ke[k],se=!0):E.samples>0&&Ie.useMultisampledRTT(E)===!1?V=fe.get(E).__webglMultisampledFramebuffer:Array.isArray(ke)?V=ke[q]:V=ke,C.copy(E.viewport),D.copy(E.scissor),B=E.scissorTest}else C.copy(te).multiplyScalar(H).floor(),D.copy(le).multiplyScalar(H).floor(),B=Te;if(q!==0&&(V=bg),ye.bindFramebuffer(L.FRAMEBUFFER,V)&&Z&&ye.drawBuffers(E,V),ye.viewport(C),ye.scissor(D),ye.setScissorTest(B),se){let ve=fe.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+k,ve.__webglTexture,q)}else if(pe){let ve=k;for(let Fe=0;Fe<E.textures.length;Fe++){let ke=fe.get(E.textures[Fe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Fe,ke.__webglTexture,q,ve)}}else if(E!==null&&q!==0){let ve=fe.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ve.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(E,k,q,Z,V,se,pe,be=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve){ye.bindFramebuffer(L.FRAMEBUFFER,ve);try{let Fe=E.textures[be],ke=Fe.format,Pe=Fe.type;if(!Ue.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ue.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-Z&&q>=0&&q<=E.height-V&&(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+be),L.readPixels(k,q,Z,V,Re.convert(ke),Re.convert(Pe),se))}finally{let Fe=R!==null?fe.get(R).__webglFramebuffer:null;ye.bindFramebuffer(L.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(E,k,q,Z,V,se,pe,be=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pe!==void 0&&(ve=ve[pe]),ve)if(k>=0&&k<=E.width-Z&&q>=0&&q<=E.height-V){ye.bindFramebuffer(L.FRAMEBUFFER,ve);let Fe=E.textures[be],ke=Fe.format,Pe=Fe.type;if(!Ue.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ue.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Je),L.bufferData(L.PIXEL_PACK_BUFFER,se.byteLength,L.STREAM_READ),E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+be),L.readPixels(k,q,Z,V,Re.convert(ke),Re.convert(Pe),0);let at=R!==null?fe.get(R).__webglFramebuffer:null;ye.bindFramebuffer(L.FRAMEBUFFER,at);let St=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Bp(L,St,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Je),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,se),L.deleteBuffer(Je),L.deleteSync(St),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,q=0){let Z=Math.pow(2,-q),V=Math.floor(E.image.width*Z),se=Math.floor(E.image.height*Z),pe=k!==null?k.x:0,be=k!==null?k.y:0;Ie.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,pe,be,V,se),ye.unbindTexture()};let Sg=L.createFramebuffer(),wg=L.createFramebuffer();this.copyTextureToTexture=function(E,k,q=null,Z=null,V=0,se=null){se===null&&(V!==0?(pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=V,V=0):se=0);let pe,be,ve,Fe,ke,Pe,Je,at,St,pt=E.isCompressedTexture?E.mipmaps[se]:E.image;if(q!==null)pe=q.max.x-q.min.x,be=q.max.y-q.min.y,ve=q.isBox3?q.max.z-q.min.z:1,Fe=q.min.x,ke=q.min.y,Pe=q.isBox3?q.min.z:0;else{let Rn=Math.pow(2,-V);pe=Math.floor(pt.width*Rn),be=Math.floor(pt.height*Rn),E.isDataArrayTexture?ve=pt.depth:E.isData3DTexture?ve=Math.floor(pt.depth*Rn):ve=1,Fe=0,ke=0,Pe=0}Z!==null?(Je=Z.x,at=Z.y,St=Z.z):(Je=0,at=0,St=0);let ut=Re.convert(k.format),De=Re.convert(k.type),yt;k.isData3DTexture?(Ie.setTexture3D(k,0),yt=L.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ie.setTexture2DArray(k,0),yt=L.TEXTURE_2D_ARRAY):(Ie.setTexture2D(k,0),yt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,k.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,k.unpackAlignment);let et=L.getParameter(L.UNPACK_ROW_LENGTH),yn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Vs=L.getParameter(L.UNPACK_SKIP_PIXELS),vn=L.getParameter(L.UNPACK_SKIP_ROWS),Gr=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,pt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Fe),L.pixelStorei(L.UNPACK_SKIP_ROWS,ke),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pe);let vt=E.isDataArrayTexture||E.isData3DTexture,An=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let Rn=fe.get(E),en=fe.get(k),an=fe.get(Rn.__renderTarget),mc=fe.get(en.__renderTarget);ye.bindFramebuffer(L.READ_FRAMEBUFFER,an.__webglFramebuffer),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,mc.__webglFramebuffer);for(let rs=0;rs<ve;rs++)vt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,fe.get(E).__webglTexture,V,Pe+rs),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,fe.get(k).__webglTexture,se,St+rs)),L.blitFramebuffer(Fe,ke,pe,be,Je,at,pe,be,L.DEPTH_BUFFER_BIT,L.NEAREST);ye.bindFramebuffer(L.READ_FRAMEBUFFER,null),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||fe.has(E)){let Rn=fe.get(E),en=fe.get(k);ye.bindFramebuffer(L.READ_FRAMEBUFFER,Sg),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,wg);for(let an=0;an<ve;an++)vt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rn.__webglTexture,V,Pe+an):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Rn.__webglTexture,V),An?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,en.__webglTexture,se,St+an):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,en.__webglTexture,se),V!==0?L.blitFramebuffer(Fe,ke,pe,be,Je,at,pe,be,L.COLOR_BUFFER_BIT,L.NEAREST):An?L.copyTexSubImage3D(yt,se,Je,at,St+an,Fe,ke,pe,be):L.copyTexSubImage2D(yt,se,Je,at,Fe,ke,pe,be);ye.bindFramebuffer(L.READ_FRAMEBUFFER,null),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else An?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(yt,se,Je,at,St,pe,be,ve,ut,De,pt.data):k.isCompressedArrayTexture?L.compressedTexSubImage3D(yt,se,Je,at,St,pe,be,ve,ut,pt.data):L.texSubImage3D(yt,se,Je,at,St,pe,be,ve,ut,De,pt):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,se,Je,at,pe,be,ut,De,pt.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,se,Je,at,pt.width,pt.height,ut,pt.data):L.texSubImage2D(L.TEXTURE_2D,se,Je,at,pe,be,ut,De,pt);L.pixelStorei(L.UNPACK_ROW_LENGTH,et),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,yn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Vs),L.pixelStorei(L.UNPACK_SKIP_ROWS,vn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Gr),se===0&&k.generateMipmaps&&L.generateMipmap(yt),ye.unbindTexture()},this.initRenderTarget=function(E){fe.get(E).__webglFramebuffer===void 0&&Ie.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ie.setTextureCube(E,0):E.isData3DTexture?Ie.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ie.setTexture2DArray(E,0):Ie.setTexture2D(E,0),ye.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,ye.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var xm={type:"change"},ru={type:"start"},vm={type:"end"},Ql=new si,ym=new Pn,XM=Math.cos(70*En.DEG2RAD),Ft=new U,_n=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},su=1e-6,ec=class extends ko{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qi.ROTATE,MIDDLE:Qi.DOLLY,RIGHT:Qi.PAN},this.touches={ONE:es.ROTATE,TWO:es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new It,this._lastTargetPosition=new U,this._quat=new It().setFromUnitVectors(e.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Er,this._sphericalDelta=new Er,this._scale=1,this._panOffset=new U,this._rotateStart=new Le,this._rotateEnd=new Le,this._rotateDelta=new Le,this._panStart=new Le,this._panEnd=new Le,this._panDelta=new Le,this._dollyStart=new Le,this._dollyEnd=new Le,this._dollyDelta=new Le,this._dollyDirection=new U,this._mouse=new Le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=YM.bind(this),this._onPointerDown=qM.bind(this),this._onPointerUp=ZM.bind(this),this._onContextMenu=tb.bind(this),this._onMouseWheel=JM.bind(this),this._onKeyDown=$M.bind(this),this._onTouchStart=QM.bind(this),this._onTouchMove=eb.bind(this),this._onMouseDown=KM.bind(this),this._onMouseMove=jM.bind(this),this._interceptControlDown=nb.bind(this),this._interceptControlUp=ib.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xm),this.update(),this.state=ct.NONE}update(e=null){let t=this.object.position;Ft.copy(t).sub(this.target),Ft.applyQuaternion(this._quat),this._spherical.setFromVector3(Ft),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=_n:n>Math.PI&&(n-=_n),s<-Math.PI?s+=_n:s>Math.PI&&(s-=_n),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ft.setFromSpherical(this._spherical),Ft.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ft),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ft.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new U(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ft.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ql.origin.copy(this.object.position),Ql.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ql.direction))<XM?this.object.lookAt(this.target):(ym.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ql.intersectPlane(ym,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>su||8*(1-this._lastQuaternion.dot(this.object.quaternion))>su||this._lastTargetPosition.distanceToSquared(this.target)>su?(this.dispatchEvent(xm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?_n/60*this.autoRotateSpeed*e:_n/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ft.setFromMatrixColumn(t,0),Ft.multiplyScalar(-e),this._panOffset.add(Ft)}_panUp(e,t){this.screenSpacePanning===!0?Ft.setFromMatrixColumn(t,1):(Ft.setFromMatrixColumn(t,0),Ft.crossVectors(this.object.up,Ft)),Ft.multiplyScalar(e),this._panOffset.add(Ft)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ft.copy(s).sub(this.target);let r=Ft.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function qM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function YM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ZM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vm),this.state=ct.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function KM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ct.DOLLY;break;case Qi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ct.ROTATE}break;case Qi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(ru)}function jM(i){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function JM(i){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(i.preventDefault(),this.dispatchEvent(ru),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(vm))}function $M(i){this.enabled!==!1&&this._handleKeyDown(i)}function QM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case es.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ct.TOUCH_ROTATE;break;case es.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ct.TOUCH_DOLLY_PAN;break;case es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(ru)}function eb(i){switch(this._trackPointer(i),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ct.NONE}}function tb(i){this.enabled!==!1&&i.preventDefault()}function nb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ib(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ou(i,e){if(e===Dh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Lr||e===Xo){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Lr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var tc=class extends ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new fu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Tu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new bu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Au(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ci.extractUrlBase(e);o=Ci.resolveURL(l,this.path)}else o=Ci.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Tr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Tm){try{o[je.KHR_BINARY_GLTF]=new Ru(e)}catch(u){s&&s(u);return}r=JSON.parse(o[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Uu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case je.KHR_MATERIALS_UNLIT:o[u]=new uu;break;case je.KHR_DRACO_MESH_COMPRESSION:o[u]=new Cu(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:o[u]=new Iu;break;case je.KHR_MESH_QUANTIZATION:o[u]=new Pu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function sb(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},hu=class{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ne(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Wt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Es(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Uo(h),l.distance=u;break;case"spot":l=new No(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),di(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},uu=class{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return fn}extendParams(e,t,n){let s=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Wt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,wt))}return Promise.all(s)}},du=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},fu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(a,a)}return Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},mu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},gu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Wt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,wt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},_u=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},xu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(a[0],a[1],a[2],Wt),Promise.all(r)}},yu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},vu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(a[0],a[1],a[2],Wt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,wt)),Promise.all(r)}},Mu=class{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},bu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Su=class{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},wu=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Tu=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},Eu=class{constructor(e){this.name=je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Au=class{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Dn.TRIANGLES&&l.mode!==Dn.TRIANGLE_STRIP&&l.mode!==Dn.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let _=new Ve,p=new U,m=new It,b=new U(1,1,1),y=new Mo(g.geometry,g.material,d);for(let x=0;x<d;x++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,x),c.SCALE&&b.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,_.compose(p,m,b));for(let x in c)if(x==="_COLOR_0"){let w=c[x];y.instanceColor=new $i(w.array,w.itemSize,w.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,c[x]);xt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Tm="glTF",Yo=12,Mm={JSON:1313821514,BIN:5130562},Ru=class{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Yo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Tm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Yo,r=new DataView(e,Yo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===Mm.JSON){let l=new Uint8Array(e,Yo+o,a);this.content=n.decode(l)}else if(c===Mm.BIN){let l=Yo+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Cu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Du[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Du[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Or[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],p=c[g];p!==void 0&&(_.normalized=p)}u(f)},a,l,Wt,d)})})}},Iu=class{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Pu=class{constructor(){this.name=je.KHR_MESH_QUANTIZATION}},nc=class extends Ti{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,_=g-l,p=-2*f+3*d,m=f-d,b=1-p,y=m-d+u;for(let x=0;x!==a;x++){let w=o[_+x+a],T=o[_+x+c]*h,A=o[g+x+a],R=o[g+x]*h;r[x]=b*w+y*T+p*A+m*R}return r}},rb=new It,Lu=class extends nc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return rb.fromArray(r).normalize().toArray(r),r}},Dn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Or={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bm={9728:Gt,9729:sn,9984:ul,9985:Ar,9986:Cs,9987:jn},Sm={33071:ei,33648:ur,10497:Ji},au={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Du={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ob={CUBICSPLINE:void 0,LINEAR:ys,STEP:xs},lu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ab(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ri({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yn})),i.DefaultMaterial}function Us(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function di(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function lb(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function cb(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hb(i){let e,t=i.extensions&&i.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cu(t.attributes):e=i.indices+":"+cu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+cu(i.targets[n]);return e}function cu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Nu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function ub(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var db=new Ve,Uu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Po(this.options.manager):this.textureLoader=new Fo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Tr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Us(r,a,s),di(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ci.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=au[s.type],a=Or[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Ct(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=au[s.type],l=Or[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,p;if(f&&f!==u){let m=Math.floor(d/f),b="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,y=t.cache.get(b);y||(_=new l(a,m*f,s.count*f/h),y=new yr(_,f/h),t.cache.add(b,y)),p=new vr(y,c,d%f/h,g)}else a===null?_=new l(s.count*c):_=new l(a,d,s.count*c),p=new Ct(_,c,g);if(s.sparse!==void 0){let m=au.SCALAR,b=Or[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,w=new b(o[1],y,s.sparse.count*m),T=new l(o[2],x,s.sparse.count*c);a!==null&&(p=new Ct(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let A=0,R=w.length;A<R;A++){let M=w[A];if(p.setX(M,T[A*c]),c>=2&&p.setY(M,T[A*c+1]),c>=3&&p.setZ(M,T[A*c+2]),c>=4&&p.setW(M,T[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=bm[d.magFilter]||sn,h.minFilter=bm[d.minFilter]||jn,h.wrapS=Sm[d.wrapS]||Ji,h.wrapT=Sm[d.wrapT]||Ji,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Gt&&h.minFilter!==sn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let p=new Dt(_);p.needsUpdate=!0,d(p)}),t.load(Ci.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),di(u,o),u.userData.mimeType=o.mimeType||ub(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new wr,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new bs,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return ri}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[je.KHR_MATERIALS_UNLIT]){let u=s[je.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ne(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Wt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,wt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=gn);let h=r.alphaMode||lu.OPAQUE;if(h===lu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===lu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==fn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Le(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==fn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==fn){let u=r.emissiveFactor;a.emissive=new Ne().setRGB(u[0],u[1],u[2],Wt)}return r.emissiveTexture!==void 0&&o!==fn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,wt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),di(u,r),t.associations.set(u,{materials:e}),r.extensions&&Us(s,u,r),u})}createUniqueName(e){let t=dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return wm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=hb(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[je.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=wm(new jt,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?ab(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],p=o[f],m,b=l[f];if(p.mode===Dn.TRIANGLES||p.mode===Dn.TRIANGLE_STRIP||p.mode===Dn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new yo(_,b):new Et(_,b),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Dn.TRIANGLE_STRIP?m.geometry=ou(m.geometry,Xo):p.mode===Dn.TRIANGLE_FAN&&(m.geometry=ou(m.geometry,Lr));else if(p.mode===Dn.LINES)m=new Sr(_,b);else if(p.mode===Dn.LINE_STRIP)m=new Ss(_,b);else if(p.mode===Dn.LINE_LOOP)m=new bo(_,b);else if(p.mode===Dn.POINTS)m=new So(_,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&cb(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),di(m,r),p.extensions&&Us(s,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Us(s,u[0],r),u[0];let d=new wn;r.extensions&&Us(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(En.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ri(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),di(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new Ve;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new vo(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,p=_.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,b=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",b)),l.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],p=u[4],m=[];for(let y=0,x=d.length;y<x;y++){let w=d[y],T=f[y],A=g[y],R=_[y],M=p[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let v=n._createAnimationTracks(w,T,A,R,M);if(v)for(let C=0;C<v.length;C++)m.push(v[C])}let b=new Io(r,void 0,m);return di(b,s),b})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,db)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Mr:l.length>1?h=new wn:l.length===1?h=l[0]:h=new xt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),di(h,r),r.extensions&&Us(n,h,r),r.matrix!==void 0){let u=new Ve;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new wn;n.name&&(r.name=s.createUniqueName(n.name)),di(r,n),n.extensions&&Us(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof dn||d instanceof Dt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];ns[r.path]===ns.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(ns[r.path]){case ns.weights:l=oi;break;case ns.rotation:l=ai;break;case ns.translation:case ns.scale:l=li;break;default:n.itemSize===1?l=oi:l=li;break}let h=s.interpolation!==void 0?ob[s.interpolation]:ys,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+ns[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Nu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ai?Lu:nc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fb(i,e,t){let n=e.attributes,s=new Tn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){let h=Nu(Or[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,c=new U;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=Nu(Or[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new un;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function wm(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Du[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return $e.workingColorSpace!==Wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),di(i,e),fb(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?lb(i,e.targets,t):i})}var Be=(i=0,e=0,t=0)=>new U(i,e,t),Fs=()=>new It,Mt=Be(1,0,0),$t=Be(0,1,0),pi=Be(0,0,1),sc=Be(0,-1,0),Pt=(i,e)=>e.clone().applyQuaternion(i),Ht=(i,e=$t)=>i&&i.lengthSq()>1e-10?i.clone().normalize():e.clone(),Di=(i,e)=>i&&e?i.clone().sub(e):null,Zo=(i,e)=>i&&e?i.clone().lerp(e,.5):null,mt=(i,e,t)=>Math.max(e,Math.min(t,i)),Ke=(i,e)=>Fs().setFromAxisAngle(Ht(i),e*Math.PI/180),Ko=(i,e)=>Fs().setFromUnitVectors(Ht(i),Ht(e)),Vu=(i,e)=>Fs().slerp(i,e),ku=(i,e)=>Math.acos(mt(i.dot(e),-1,1))*180/Math.PI,rc=[["l",1,0],["r",-1,1]],pb={pectoral_upper:"upper_arm_ease1",pectoral_middle:"spine_05",pectoral_lower:"spine_05",latissimus_arm:"spine_05",teres_major_arm:"scapula",coracoid:"upper_arm_ease1",biceps_arm:"upper_arm_ease2",triceps_blade:"upper_arm_ease2",triceps_arm:"upper_arm_ease2",blade_angle:"spine_05",blade_root:"spine_05",blade_top:"spine_05",trapezius_middle:"spine_05",trapezius_outer:"spine_05",trapezius_clavicle:"spine_05"},Fu=new WeakMap;function mb(i){if(Fu.has(i))return Fu.get(i);let e=[];i.traverse(_=>{_.isSkinnedMesh&&e.push(_)});let t=e[0]?.skeleton;if(!t||!t.boneInverses?.length)throw Error("\u6A21\u578B\u7F3A\u5C11\u8499\u76AE\u9AA8\u67B6");let n=t.bones.map(_=>_.name),s={},r={},o={},a={},c={};if(!["root","pelvis","spine_05","head","thigh_l","shin_l","foot_l","upper_arm_r","forearm_r","radius_r"].every(_=>n.includes(_)))throw Error("\u8BF7\u4F7F\u7528\u914D\u5957\u7684\u89E3\u5256\u4EBA\u4F53\u9AA8\u67B6");for(let[_,p]of t.bones.entries()){let m=t.boneInverses[_].clone().invert();s[p.name]=Be().setFromMatrixPosition(m),r[p.name]=p.parent?.isBone?p.parent.name:null;let b=p.name.match(/^(.+)_ease([12])_([rl])$/);b&&(a[p.name]=[b[1]+"_"+b[3],Number(b[2])/(["forearm","shin"].includes(b[1])?2:3)]);let y=p.name.slice(0,-2),x=pb[y];x&&(c[p.name]=x==="spine_05"?x:x+p.name.slice(-2))}let h=[];function u(_){if(!_||o[_])return;let p=r[_];p&&u(p),o[_]=p?Di(s[_],s[p]):s[_].clone(),h.push(_)}for(let _ of n)u(_);let d={l:[],r:[]};for(let _ of e){let p=_.geometry.getAttribute("position");for(let m=0;m<p.count;m++){if(p.getY(m)>-.022)continue;let b=p.getX(m)>0?"l":"r";d[b].push(Be().fromBufferAttribute(p,m).sub(s["foot_"+b]))}}let f={};for(let[_]of rc){let p=new Set;for(let m of[-75,-55,-35,-20,-10,-5,0,5,10,20,35,55,75])for(let b of[-30,-15,0,15,30]){let y=Pt(Ke(Mt,m).multiply(Ke(pi,b)),$t),x=1/0,w;for(let T of d[_]){let A=T.dot(y);A<x&&(x=A,w=T)}w&&p.add(w)}f[_]=p.size?[...p]:[Be(0,-.08,0)]}let g={names:h,rest:s,parent:r,offset:o,ease:a,keep:c,sole:f};return Fu.set(i,g),g}function Ou(i,e,t){let n=t?i?.w:i?.p,s=n?.[e];if(!s||![s.x,s.y].every(Number.isFinite)||(s.visibility??1)<.31||(s.presence??1)<.25)return null;let r=Number.isFinite(s.z)?s.z:0;if(t)return Be(s.x,-s.y,-r);let o=Number.isFinite(i.aspect)&&i.aspect>0?i.aspect:1;return Be((s.x-.5)*o,.5-s.y,-r*o)}function ic(i,e){let t=i.length,n=-1;for(let r=0;r<t;r++)if(i[r]){for(let o=n+1;o<r;o++){if(n<0){i[o]=i[r].clone();continue}let a=e[r]-e[n],c=a>.46?mt(1-(e[r]-e[o])/.2,0,1):(e[o]-e[n])/a;i[o]=i[n].clone().lerp(i[r],c)}n=r}if(n<0)return i;for(let r=n+1;r<t;r++)i[r]=i[n].clone();let s=i.map((r,o)=>{if(o===0||o===t-1)return r;let a=i[o-1],c=i[o+1],l=Zo(a,c);return r.distanceTo(l)>.1+1.6*a.distanceTo(c)?l:r});return s.map((r,o)=>{let a=0,c=Be(),l=((e[o+1]??e[o])-(e[o-1]??e[o]))/(o>0&&o<t-1?2:1),h=mt(l*.63,.032,.07);for(let u=Math.max(0,o-8);u<=Math.min(t-1,o+8);u++){let d=e[o]-e[u];if(Math.abs(d)>3*h)continue;let f=Math.exp(-.5*(d/h)**2);a+=f,c.addScaledVector(s[u],f)}return c.multiplyScalar(1/a)})}function gb(i){let e=[];i.forEach((s,r)=>{let o=s?.t;e.push(Number.isFinite(o)&&(!r||o>e[r-1])?o:r?e[r-1]+1/30:0)});let t=[!0,!1].map(s=>Array.from({length:33},(r,o)=>ic(i.map(a=>Ou(a,o,s)),e)));if(!t.some(s=>s[11][0]&&s[12][0]&&(s[23][0]&&s[24][0]||s[13][0]||s[14][0])))throw Error("\u6CA1\u6709\u8BC6\u522B\u5230\u8DB3\u591F\u7684\u4EBA\u4F53\u5173\u952E\u70B9\uFF0C\u8BF7\u4F7F\u7528\u80A9\u8180\u548C\u9ACB\u90E8\u6E05\u6670\u53EF\u89C1\u7684\u89C6\u9891\u3002");let n=new Map;return i.map((s,r)=>{let o=t.map(c=>c.map(l=>l[r]));function a(c,l){let h=c+">"+l,u=n.get(h);if(u?.frame===r)return u.v;let d=[c,l].flat(),f=d.some(g=>!Ou(s,g,!0))&&(d.every(g=>Ou(s,g,!1))||u?.image);for(let g of f?[o[1],o[0]]:o){let _=m=>typeof m=="number"?g[m]:Zo(g[m[0]],g[m[1]]),p=Di(_(l),_(c));if(!(!p||p.length()<.008)){if(p.normalize(),u){let m=ku(u.v,p),b=(d.some(y=>y>=13&&y<=21)?700:490)*a.dt;m>b&&(p=Pt(Vu(Ko(u.v,p),b/m),u.v))}return n.set(h,{frame:r,v:p,image:g===o[1]}),p}}return null}return a.dt=Math.max(1/240,r>0?e[r]-e[r-1]:1/30),a})}function Bu(i,e){let t=Ht(e),n=Ht(i.clone().addScaledVector(t,-i.dot(t)),Mt),s=Ht(Be().crossVectors(n,t),pi);return Fs().setFromRotationMatrix(new Ve().makeBasis(Ht(Be().crossVectors(t,s),Mt),t,s)).normalize()}function fi(i,e,t){return t?Ko(Pt(i,e),t).multiply(i):i.clone()}function Em(i,e){let t=Fs().angleTo(i)*180/Math.PI;return t>e?Vu(i,e/t):i}function Br(i,e,t){let n=i.clone().projectOnPlane(t),s=e.clone().projectOnPlane(t);return n.lengthSq()<1e-4||s.lengthSq()<1e-4?0:(n.normalize(),s.normalize(),Math.atan2(t.dot(Be().crossVectors(n,s)),n.dot(s))*180/Math.PI)}function _b(i,e,t,n){let s=t==="standing";if(s&&(t=i.map(()=>5)),!t?.some(Number.isFinite))return null;let r=i.map(y=>y.t),o=Be();for(let y of e){let x=y(12,11)||y(24,23);x&&o.add(x.clone().setY(0))}let a=Ht(o,Mt),c=Be().crossVectors(a,$t).normalize(),l=y=>y?Be(y.dot(a),y.y,y.dot(c)):null,h=Math.abs(c.x)>.82,u=(y,x)=>Math.min(...x.map(w=>y.w?.[w]?.visibility??0)),d=(y,x)=>[0,1].map(w=>u(y,x.map(T=>T+w))**3),f=ic(t.map(y=>Number.isFinite(y)?Be(y*.01,0,0):null),r),g=e.map((y,x)=>{let w=d(i[x],[23,25,27]),T=0,A=0;for(let R of[0,1]){let M=l(y(25+R,27+R));if(!M||w[R]<.04)continue;let v=Math.atan2(-M.z,-M.y)*180/Math.PI;v>=-20&&v<=65&&(T+=w[R]*v,A+=w[R])}return A>0?Be(.01*T/A,0,0):null}),_=ic(g,r),p=[[11,13],[13,15],[15,17],[15,19],[17,19]];function m(y,x,w){let T=null;return e.map((A,R)=>{let M=i[R],v=n?.[R][w];return!(y===11?v?.elbowUnsafe:v?.unsafe)&&[y+w,x+w].every(B=>{let N=M?.p?.[B];return(!N||N.x>=0&&N.x<=1&&N.y>=0&&N.y<=1)&&Math.min(M?.w?.[B]?.visibility??0,N?.visibility??1)>=.45})&&(T=l(A(y+w,x+w))||T),T})}let b=p.map(([y,x])=>[0,1].map(w=>s?m(y,x,w):ic(e.map((T,A)=>{let R=d(i[A],[y,x]),M=R[0]+R[1];if(M<.028)return null;let v=R[w]<.12&&R[1-w]>2*R[w]?1-w:w,C=l(T(y+v,x+v));if(!C)return null;if(v!==w&&(C.x*=-1),h&&y!==17){let D=l(T(y+1-v,x+1-v));D&&R[1-v]>.02&&C.lerp(Be((v===w?-1:1)*D.x,D.y,D.z),R[1-v]/M),C.x=mt(C.x,-.22,.22),y===11&&(C.x=(w===0?1:-1)*mt(Math.abs(C.x),.085,.19))}return Ht(C,sc)}),r)));return e.map((y,x)=>{let w=mt(f[x].x*100,0,150),T=s?2:mt(_[x]?_[x].x*100:w*.28,-4,Math.min(50,4+.52*w)),A=l(y([23,24],[11,12]))||$t.clone(),R=mt(Math.atan2(A.z,A.y)*180/Math.PI,-12,s?25:74),M=(v,C)=>{if(Array.isArray(v)&&v[0]===23)return Pt(Ke(Mt,R),$t);if(v===12&&C===11||v===24&&C===23||v===8&&C===7)return Mt.clone();for(let D of[0,1]){let B=p.findIndex(([N,O])=>v===N+D&&C===O+D);if(B>=0)return b[B][D][x]||null;if(v===15+D&&Array.isArray(C))return b[3][D][x]||null}return l(y(v,C))};return M.elbows=[0,1].map(v=>!n?.[x][v].elbowUnsafe&&u(i[x],[11+v,13+v])>=.55?l(y(11+v,13+v)):null),M.dt=y.dt,M.support={bend:w,tibia:T},M})}var zu=(i,e)=>i?.length===e&&e>0&&typeof i.every=="function"&&i.every(Number.isFinite),Am=(i,e)=>!!i&&[i.knee,i.ankle,i.trunk].every(t=>zu(t,e));function xb(i,e,t){let n=l=>{let h=l.slice().sort((d,f)=>d-f),u=Math.floor(h.length/2);return h.length%2?h[u]:(h[u-1]+h[u])/2},s=zu(e.ankleWidth,i.length)?mt(n(e.ankleWidth),.24,.58):.4,r=zu(e.kneeWidth,i.length)?e.kneeWidth:null,o=[],a=t.offset.foot_l.length();if(r)for(let l=0;l<i.length;l++){let h=(r[l]-s)/2,u=Math.sqrt(Math.max(0,a*a-h*h))*Math.sin(e.ankle[l]*Math.PI/180);u>.09&&e.knee[l]>80&&o.push(Math.atan2(h,u)*180/Math.PI)}let c=o.length?mt(n(o),10,25):17;i.forEach((l,h)=>{let u=e.knee[h],d=e.ankle[h],f=e.trunk[h],g=En.smoothstep(u,5,112),_=r?mt(r[h],.14,.68):En.lerp(.28,s+.1,g);l.support={bend:u,tibia:d,lean:f,halfFoot:s/2,halfKnee:_/2,toe:c}})}function yb(i,e,t){let{rest:n,offset:s}=i,{bend:r,lean:o}=e,a=En.smoothstep(r,0,105),c=En.smoothstep(r,86,132),l=[3*a-8*c,3*a-4*c,a,-a,-2*a,-3*a],h=["pelvis","spine_01","spine_02","spine_03","spine_04","spine_05"],u=Be();for(let _=0;_<h.length;_++){let p=_===5?Di(Zo(n.upper_arm_l,n.upper_arm_r),n.spine_05):s[h[_+1]].clone();_||p.add(Di(n.pelvis,Zo(n.thigh_l,n.thigh_r))),u.add(Pt(Ke(Mt,l[_]),p))}let d=o-Math.atan2(u.z,u.y)*180/Math.PI;h.forEach((_,p)=>{t[_]=Ke(Mt,d+l[p])});let f=d+l[5],g=mt(o*.24+1.5,f-33,f+15);t.neck_01=Ke(Mt,En.lerp(f,g,.32)),t.neck_02=Ke(Mt,En.lerp(f,g,.69)),t.head=Ke(Mt,g)}function vb(i,e,t,n,s){let{bend:r,tibia:o,halfFoot:a,halfKnee:c,toe:l}=e,h=n*i.rest["thigh"+t].x,u=i.offset["toes"+t],d=n*l-Math.atan2(u.x,u.z)*180/Math.PI;for(let[f,g,_,p]of[["thigh","shin",o-r,c-h],["shin","foot",o,a-c]]){let m=i.offset[g+t],b=p/m.length(),y=Ke(Mt,_).multiply(Ko(m,Be(n*b,-Math.sqrt(1-b*b),0)));s(f,y.multiply(Ke(m,-d*(f==="shin"?.72:.48))))}s("foot",Ke($t,d))}function Hu(i,e=i?.knee?.length,t="male"){return i===!0||Am(i,e)?Be(0,-.009,-.091):t==="female"?Be(0,-.046,-.0975):Be(0,-.055,-.112)}function Mb(i,e,t,n,s,r,o,a,c){let{bend:l,lean:h}=t.support,u=Number.isFinite(h),{rest:d,offset:f}=i,g=d.neck_01.clone().add(t.bar).addScaledVector(Mt,s*.36),_=En.smoothstep(l,8,118),p=Pt(Ke(Mt,12-6*_),$t),m=Ht(pi.clone().projectOnPlane(p)),b=g.addScaledVector(p,-.074).addScaledVector(m,-.034),y=Di(b,d["upper_arm"+n]),x=Ht(y),w=y.length(),T=f["forearm"+n],A=Di(d["hand"+n],d["forearm"+n]),R=T.length(),M=A.length(),v=(R*R-M*M+w*w)/(2*w),C=Ht(Be(.14*s,-1,-.38+.18*_).projectOnPlane(x));if(!u){let Y=t.elbows?.[c],Q=C.clone();Y&&Q.addScaledVector(Pt(e.clone().invert(),Y),Math.sin(Math.PI/12));let ue=Br(C,Q,x),we="elbow"+n,_e=a[we]??0,He=(ue-_e)*(1-Math.exp(-t.dt/.12)),bt=a[we]=_e+mt(He,-55*t.dt,55*t.dt);C.applyQuaternion(Ke(x,bt))}let D=x.multiplyScalar(v).addScaledVector(C,Math.sqrt(Math.max(0,R*R-v*v))),B=y.sub(D),N=Ht(B),O=Ko(T,D);O.premultiply(Ke(D,Br(Pt(O,pi),N,Ht(D))));let z=fi(O,A,N),K=fi(z,f["middle_01"+n],p),H=Di(d["index_01"+n],d["little_01"+n]),J=Br(Pt(K,H),Be(-s,0,0),p);K.premultiply(Ke(p,J));let X=z.clone().multiply(Ke(f["hand"+n],J));for(let[Y,Q]of Object.entries({upper_arm:O,forearm:z,radius:X,hand:K}))r(Y,e.clone().multiply(Q));let te={index:[67,42,30],middle:[63,49,26],ring:[48,55,23],little:[26,53,21]};for(let[Y,Q]of Object.entries(te))Q.forEach((ue,we)=>{o(Y+"_0"+(we+1),Ke(Be(-1,0,-s*.16),ue))});let le=(Y,Q,ue)=>Be(s*Y,0,0).addScaledVector(p,Q).addScaledVector(m,ue),Te=fi(K,f["thumb_02"+n],le(-14,20,36)),me=fi(Te,f["thumb_03"+n],le(15,18,18)),xe=fi(me,Be(9*s,-19,10),le(19,12,-3));o("thumb_01",K.clone().invert().multiply(Te)),o("thumb_02",Te.clone().invert().multiply(me)),o("thumb_03",me.clone().invert().multiply(xe))}function bb(i,e,t){let{rest:n,offset:s,parent:r,ease:o,keep:a,names:c}=i,l={},h={},u={},d={},f=e(12,11)||e(24,23)||Mt,g=e(24,23)||f,_=e([23,24],[11,12])||$t,p=Bu(f,_),m=Bu(g,Ht(_.clone().lerp($t,.22))),b=Number.isFinite(e.support?.lean);if(b)yb(i,e.support,l),p=l.spine_05;else{l.pelvis=m;for(let v=1;v<=5;v++)l["spine_0"+v]=m.clone().slerp(p,v/5);let A=e([7,8],0),R=e(8,7),M=p.clone();if(A&&R){let v=Ht(Be().crossVectors(A,R),_);if(v.dot(_)>.1){let C=Bu(R,v);M=p.clone().multiply(Em(p.clone().invert().multiply(C),70))}}l.neck_01=p.clone().slerp(M,.34),l.neck_02=p.clone().slerp(M,.68),l.head=M}for(let[A,R,M]of rc){let v="_"+A,C=(me,xe)=>{h[me+v]=xe},D=(me,xe)=>{l[me+v]=xe};if(e.bar)Mb(i,p,e,v,R,D,C,t,M);else{let me=e(11+M,13+M),xe=e(13+M,15+M);if(!b){let fe=Pt(p,sc),Ie=me?ku(fe,me):0,ht=mt((Ie-14)/90,0,1.35);C("girdle",Ke(Be(-.57,.085*R,.816*R),ht*4.5)),C("scapula",Ke($t,-R*ht*5).multiply(Ke(Be(-.56,-R*.19,.8*R),ht*20)))}let Y=s["forearm"+v],Q=fi(p,Y,me);if(me&&xe){let fe=Br(Pt(Q,pi),xe,me),Ie=mt((ku(me,xe)-13)/36,0,1),ht=mt((165-Math.abs(fe))/50,0,1),_t=Ie*ht*mt(fe,-75,75),I=t["arm"+A]??_t;t["arm"+A]=mt(_t,I-400*e.dt,I+400*e.dt),Q.premultiply(Ke(me,t["arm"+A]))}D("upper_arm",Q);let ue=Di(n["hand"+v],n["forearm"+v]),we=fi(Q,ue,xe);D("forearm",we);let _e=e(17+M,19+M),He=Ht(xe||Pt(we,ue)),bt=Di(n["index_01"+v],n["little_01"+v]),L=-60;if(_e){let fe=Br(Pt(we,bt),_e,He)*-R,Ie=t["radius"+A]??-60,ht=fe+360*Math.round((Ie-fe)/360);L=mt(mt(ht,-155,20),Ie-460*e.dt,Ie+460*e.dt),t["radius"+A]===void 0&&(L=mt(ht,-155,20)),t["radius"+A]=L}let it=Ke(He,-R*L).multiply(we);D("radius",it);let ze=e(15+M,[17+M,19+M]),Ue=fi(it,s["middle_01"+v],ze),ye=Em(it.clone().invert().multiply(Ue),28),ot=t["wrist"+A];if(ot){let fe=ot.angleTo(ye)*180/Math.PI;fe>380*e.dt&&ye.copy(ot.clone().slerp(ye,380*e.dt/fe))}t["wrist"+A]=ye,D("hand",it.clone().multiply(ye));for(let fe of["little","ring","middle","index"])for(let Ie=1;Ie<=3;Ie++)C(fe+"_0"+Ie,Ke(Be(-1,0,-R*.16),[0,12,22,12][Ie]))}if(b){vb(i,e.support,v,R,D);continue}if(e.support){let{bend:me,tibia:xe}=e.support;for(let[Y,Q,ue,we]of[["thigh","shin",xe-me,.04],["shin","foot",xe,.022]]){let _e=s[Q+v],He=we/_e.length(),bt=Be(R*He,-Math.sqrt(1-He*He),0);D(Y,Ke(Mt,ue).multiply(Ko(_e,bt)))}D("foot",Ke($t,R*(10-27.9)));continue}let B=e(23+M,25+M),N=e(25+M,27+M),O=fi(m,s["shin"+v],B);D("thigh",O);let z=fi(O,s["foot"+v],N);D("shin",z);let K=e(29+M,31+M),H=Pt(m,pi).setY(0).normalize(),J=K?Ht(K.clone().setY(0),H):H,X=Math.atan2(H.x,H.z)*180/Math.PI,te=K?mt(Br(H,J,$t),-45,45):R*10,le=K?-Math.asin(mt(K.y,-1,1))*180/Math.PI:0,Te=mt(Math.sign(le)*Math.max(0,Math.abs(le)-8),-26,55);D("foot",Ke($t,X+te-R*27.9).multiply(Ke(Mt,Te)))}function y(A){if(!A)return Fs();if(u[A])return u[A];let R=y(r[A]);if(o[A]){let[v,C]=o[A];y(v),h[A]=Vu(h[v],C)}a[A]&&(l[A]=y(a[A])),l[A]&&(h[A]=R.clone().invert().multiply(l[A]).normalize()),h[A]||(h[A]=Fs()),u[A]=R.clone().multiply(h[A]);let M=r[A];return d[A]=M?d[M].clone().add(Pt(R,s[A])):Be(),u[A]}for(let A of c)y(A);let x=Zo(d.foot_r,d.foot_l),w=1/0;for(let[A]of rc){let R="foot_"+A,M=Pt(u[R].clone().invert(),$t);for(let v of i.sole[A])w=Math.min(w,d[R].y+M.dot(v))}let T=Be(-x.x,.002-w,-x.z-.055);return{local:h,root:T}}function Gu(i,e,t=null,n=!1,s=null,r="male"){if(!Array.isArray(e)||!e.length)throw Error("\u6CA1\u6709\u53EF\u7528\u4E8E\u52A8\u4F5C\u91CD\u5EFA\u7684\u5E27");let o=mb(i),a=gb(e),c=t!=="standing"&&Am(s,e.length),l=c?s.knee:t,h=!c&&(l==="standing"||n&&l)?Ys(e):null,u=l&&_b(e,a,l,h)||a;c&&u!==a&&xb(u,s,o);let d=Object.fromEntries(o.names.map(p=>[p,[]])),f={root:[]},g={},_=n?Hu(c,e.length,r):null;for(let p of u){p.bar=p.support?_:null;let m=bb(o,p,g);f.root.push(m.root.toArray());for(let b of o.names){let y=d[b],x=m.local[b].normalize().toArray(),w=y[y.length-1];if(w&&x.reduce((T,A,R)=>T+A*w[R],0)<0)for(let T=0;T<4;T++)x[T]*=-1;y.push(x)}}return{rot:d,pos:f}}function Rm(i){if(i!=="curl"&&i!=="raise")throw Error("\u6559\u5B66\u52A8\u4F5C\u4EC5\u652F\u6301 curl \u6216 raise");let e=[];for(let t=0;t<=96;t++){let n=t/30,s=t/96,r=mt(s<.46?(s-.04)/.42:(.97-s)/.46,0,1),o=.5-.5*Math.cos(Math.PI*r),a=new Array(33),c=(_,p)=>a[_]=p,l=i==="curl",h=Ke(Mt,(l?2.5:1)-o*2),u=Pt(h,Be(0,.477,0)),d=u.clone().add(Be(0,.187,.032));c(0,d.clone().add(Be(0,0,.103)));for(let[,_,p]of rc){let m=Be(_*.087,0,0),b=Be(_*.129,-.405,.018),y=Be(_*.158,-.803,-.012),x=u.clone().add(Be(_*(.17+.007*o),l?0:.025*o,.007*o));for(let B=0;B<3;B++)c(1+3*p+B,d.clone().add(Be(_*(.022+.012*B),.031,.083)));c(7+p,d.clone().add(Be(_*.075,0,0))),c(9+p,d.clone().add(Be(_*.023,-.036,.087))),c(11+p,x),c(23+p,m),c(25+p,b),c(27+p,y),c(29+p,Be(_*.153,-.862,-.059)),c(31+p,Be(_*.195,-.862,.183));let w=l?Ke(pi,_*9).multiply(Ke(Mt,-2-9*o)):Ke($t,-_*12).multiply(Ke(pi,_*(11+79*o))),T=l?Ke(pi,_*5).multiply(Ke(Mt,-12-126*o)):Ke($t,-_*14).multiply(Ke(pi,_*(10+74*o))).multiply(Ke(Mt,-7)),A=x.clone().addScaledVector(Pt(w,sc),.273),R=Pt(T,sc),M=A.clone().addScaledVector(R,.25),v=Ke(R,_*(l?10:88)).multiply(T),C=Pt(v,Mt).multiplyScalar(_),D=M.clone().addScaledVector(R,.117);c(13+p,A),c(15+p,M),c(17+p,D.clone().addScaledVector(C,-.031)),c(19+p,D.clone().addScaledVector(C,.031)),c(21+p,M.clone().addScaledVector(R,.079).addScaledVector(C,.041))}let f=a.map(_=>({x:_.x,y:-_.y,z:-_.z,visibility:1})),g=f.map(_=>({x:.5+_.x*.5,y:.47+_.y*.5,z:_.z*.5,visibility:1}));e.push({t:n,p:g,w:f,aspect:1})}return e}var Pm=Object.freeze({male:"./assets/body.glb",female:"./assets/body-female.glb"});function Lm(i,e,t,n,s){let r=n>=0&&!s;for(let o=0;o<512;o++)e.set([127,147,168,r?0:255],4*o);t.forEach(({cells:o,color:a},c)=>{if(r&&c!==n)return;let l=[1,3,5].map(h=>parseInt(a.slice(h,h+2),16));for(let h of o)e.set([...l,255],h*4)});for(let o of i)o.visible=!s||o.userData.tag==="bones",o.userData.tag!=="muscles"&&(o.material.transparent=r,o.material.opacity=r?o.userData.tag==="bones"?.45:.09:1,o.material.depthWrite=!r)}var Sb=new Map([["lyingLegRaise","thigh"],["hamstringStretch","thigh"],["crunch","thigh"],["bridge","thigh"],["childPose","shin"],["legPress","thigh"],["tyson","thigh"],["plank","thigh"],["pushup","thigh"],["climber","thigh"]]),Cm=new Set(["pullup","latPulldown"]);function wb(i){let e=1/0;for(let{skeleton:t,geometry:n}of i){t.update();let s=t.boneMatrices,{position:r,skinWeight:o,skinIndex:a}=n.attributes,c=r.array,l=o.array,h=a.array;for(let u=0,d=0;u<c.length;u+=3,d+=4){let f=0;for(let g=d;g<d+4;g++){if(!l[g])continue;let _=h[g]*16;f+=l[g]*(c[u]*s[_+1]+c[u+1]*s[_+5]+c[u+2]*s[_+9]+s[_+13])}f<e&&(e=f)}}return e}function Im(i){let e=new Map,t=[],n=1/0;i.traverse(g=>{if(g.isBone&&e.set(g.name,g),!g.isSkinnedMesh)return;g.userData.tag=g.material.name,t.push(g);let _=g.geometry.getAttribute("position");for(let p=0;p<_.count;p++)n=Math.min(n,_.getY(p))});let s=t.find(g=>g.userData.tag==="muscles");if(!s||!e.has("foot_l")||!e.has("neck_01"))throw Error("\u7F3A\u5C11\u914D\u5957\u7684\u808C\u8089\u7F51\u683C\u6216\u9AA8\u67B6\u3002");let r=Array.from(e.values(),g=>[g,g.position.clone(),g.quaternion.clone()]),o=e.get("foot_l").getWorldPosition(new U),a=new WeakMap,c=[],l=[],h,u;function d(g,_){i.position.set(0,0,0),h=_,h&&(a.has(g)||a.set(g,[]),u=a.get(g));for(let[m,b,y]of r)m.position.copy(b),m.quaternion.copy(y);let p=([m,b])=>[e.get(m),b];c=Object.entries(g.rot).map(p),l=Object.entries(g.pos).map(p),i.updateMatrixWorld(!0)}function f(g){for(let[_,p]of c)_.quaternion.fromArray(p[g]);for(let[_,p]of l)_.position.fromArray(p[g]);if(h){if(!u[g]){i.position.set(0,0,0),i.updateMatrixWorld(!0);let _=new U().setFromMatrixPosition(e.get(h+"_l").matrixWorld).lerp(new U().setFromMatrixPosition(e.get(h+"_r").matrixWorld),.5);u[g]=_.negate().setY(.002-wb(t))}i.position.copy(u[g])}i.updateMatrixWorld(!0)}return{root:i,skin:s,meshes:t,bones:e,sole:n-o.y,set:d,pose:f}}function Tb(i,e){let t=["l","r"].map(n=>["pelvis","thigh_"+n,"shin_"+n,"foot_"+n].map(s=>{let r=i.bones.get(s),o=e.bones.get(s);return{parent:r.parent.name,delta:r.position.clone().sub(o.position)}}));return n=>{let s=new It,r=new It,o=new U,a=n.pos.root.map((c,l)=>{let h=new U().fromArray(c);for(let u of t){s.identity();for(let{parent:d,delta:f}of u){let g=n.rot[d];g&&s.multiply(r.fromArray(g[l])),h.addScaledVector(o.copy(f).applyQuaternion(s),.5)}}return h.y+=i.sole-e.sole,h.toArray()});return{rot:n.rot,pos:{...n.pos,root:a}}}}function Dm(i,e="male"){if(i.male===i.female)throw Error("\u8BF7\u5206\u522B\u8F7D\u5165\u4E24\u79CD\u4F53\u578B\u3002");let t={male:Im(i.male),female:Im(i.female)},n=new WeakMap,s=Tb(t.male,t.female),r,o=-1,a,c=!1;function l(f){if(!Object.hasOwn(t,f))throw RangeError("\u672A\u77E5\u4F53\u578B");if(r!==f){r=f;for(let[g,_]of Object.entries(t))_.root.visible=g===r;o>=0&&t[r].pose(o)}}l(e);function h(f,g=null,_=!1,p=null,m=null){let b=Gu(t.male.root,f,g,_,p);return n.set(b,{female:Gu(t.female.root,f,g,_,p,"female"),anchor:Cm.has(m)?"thigh":Sb.get(m),overhead:Cm.has(m)}),b}function u(f){n.has(f)||n.set(f,{female:s(f)});let g=n.get(f);a=g.anchor,c=!!g.overhead,t.male.set(f,a),t.female.set(g.female,a),o=-1}function d(f){t[r].pose(f),o=f}return{models:t,select:l,fromFrames:h,set:u,pose:d,get ground(){return!!a&&!c},get overhead(){return c},get current(){return t[r]},get kind(){return r}}}var Eb=async(i,e)=>(await new tc().loadAsync(e)).scene;function Nm(i,e,t,n){return i.ground?{y:.44,z:0,eye:2.15,half:Math.max(.84,1.13/t)}:i.overhead?{y:1.04,z:.035,eye:1.38,half:Math.max(1.21,1.22/t)}:{y:.85,z:e?.035:.095,eye:1.19,half:Math.max(1.055,(e?.91:.605)/t,n?1.16:0)}}async function Um(i,e,t,{initial:n="male",loadModel:s=Eb}={}){let r=new Jl({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance"});r.setPixelRatio(Math.min(devicePixelRatio,1.75));let o=new xo,a=new Ri(-1,1,1,-1,.02,50),c=new ec(a,i),l=!0,h=!1,u=!1,d=!1,f=[];c.minZoom=.45,c.maxZoom=5,c.addEventListener("start",()=>h=!0),c.addEventListener("end",()=>h=!1),c.addEventListener("change",()=>{l=!0,h&&t()});function g(){let X=i.clientWidth,te=i.clientHeight;if(!X||!te)return;let le=Nm(R,u,X/te,i.parentElement.clientWidth<510).half;r.setSize(X,te,!1),a.top=le,a.bottom=-le,a.left=-le*X/te,a.right=-a.left,a.updateProjectionMatrix(),l=!0}function _(X,te=0){let[le,Te]={source:[4*Math.sin(te),4*Math.cos(te)],front:[0,4],back:[0,-4],side:[-4,0],angle:[-3.33,2.1]}[X],me=Nm(R,u,1,!1);c.target.set(0,me.y,me.z),a.zoom=1,a.position.set(le,me.eye,Te),c.update(),g()}o.add(new Lo(15858943,11517135,1.45));for(let[X,te,le,Te,me]of[[-3,4,2,16774636,2.22],[3,2,-4,11656447,2.12],[-2,0,-3,12903935,.74]]){let xe=new Es(Te,me);xe.position.set(X,te,le),o.add(xe)}let p=new Bo(5,25,5272720,5272720);p.material.transparent=!0,p.material.opacity=.17,o.add(p);for(let X of[.58,.595]){let te=new Et(new Ro(X,X+(X===.58?.004:.0014),160),new fn({color:5938089,transparent:!0,opacity:.6}));te.rotation.x=-Math.PI/2,o.add(te)}let m=document.createElement("canvas");m.width=m.height=160;let b=m.getContext("2d"),y=b.createRadialGradient(80,80,0,80,80,78);y.addColorStop(0,"#040919ee"),y.addColorStop(1,"#04091900"),b.fillStyle=y,b.fillRect(0,0,160,160);let x=new Et(new ws(1.19,.91),new fn({map:new wo(m),transparent:!0,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.y=2e-4,o.add(x);let w=new Uint8Array(512*4),T=new Ms(w,512,1,on);T.colorSpace=wt,T.needsUpdate=!0;let A=Object.fromEntries(await Promise.all(Object.entries(Pm).map(async([X,te])=>[X,await s(X,te)]))),R=Dm(A,n);new ResizeObserver(g).observe(i.parentElement);let M=Object.values(R.models).flatMap(X=>X.meshes);for(let X of M){let te=X.userData.tag;X.frustumCulled=!1;let le={side:gn,roughness:.78};te==="muscles"?(le.map=T,le.alphaTest=.45):le.color=te==="bones"?15721163:te==="connective"?12897235:9610422,X.material=new ri(le)}o.add(A.male,A.female);let v=new wn,C=null,D=0;function B(){let{bones:X}=R.current;X.get("spine_05").add(v),v.position.copy(X.get("neck_01").position).add(Hu(C,D,R.kind))}function N(X,te,le,Te){let me=new Et(new Ao(te,te,le,48),new ri({color:Te,roughness:.44,metalness:.32}));me.rotation.z=Math.PI/2,me.position.x=X,v.add(me)}N(0,.016,1.47,12900582);for(let X of[-1,1])N(X*.65,.027,.21,9547720),N(X*.579,.137,.045,3360350),N(X*.579,.118,.048,1648176),N(X*.579,.056,.055,4809079),N(X*.619,.038,.028,9615305);v.visible=!1;function O(X){R.select(X),B(),l=!0}function z(X,te,le=!1,Te=null){R.set(X),C=Te,D=X.pos.root.length,B(),v.visible=le,u=te,g(),l=!0}function K(X){R.pose(X),l=!0}function H(X,te,le){f=X,d=le,Lm(M,w,X,te,le),T.needsUpdate=!0,l=!0}let J=[0,0];return i.addEventListener("pointerdown",X=>J=[X.clientX,X.clientY]),i.addEventListener("pointerup",X=>{if(d||X.button!==0||Math.hypot(X.clientX-J[0],X.clientY-J[1])>4)return;let te=i.getBoundingClientRect(),le=new Oo;le.setFromCamera(new Le((X.clientX-te.left)*2/te.width-1,1-2*(X.clientY-te.top)/te.height),a);let{skin:Te}=R.current;Te.computeBoundingSphere();let me=le.intersectObject(Te,!1).find(Y=>w[4*Math.floor(Y.uv.x*512)+3]),xe=me?f.findIndex(Y=>Y.cells.includes(Math.floor(me.uv.x*512))):-1;e(xe)}),{look:_,pose:K,color:H,set:z,fromFrames:R.fromFrames,setPhysique:O,get physique(){return R.kind},capture:()=>{let X=i.width,te=i.height,le=r.getPixelRatio(),Te=Math.min(3.5,1200/Math.max(1,i.clientHeight));try{r.setPixelRatio(Te),r.setSize(i.clientWidth,i.clientHeight,!1),r.render(o,a);let me=document.createElement("canvas");return me.width=i.width,me.height=i.height,me.getContext("2d").drawImage(i,0,0),me}finally{r.setPixelRatio(le),g(),l=!0}},draw:()=>{l&&(r.render(o,a),l=!1)}}}var is=(i,e,t)=>i+(e-i)*t,Ni=i=>Number.isFinite(i)&&i>=0&&i<=1,Wu=(i,e)=>{let t=i?.p?.[e],n=i?.w?.[e];return Ni(t?.x)&&Ni(t.y)&&n&&[n.x,n.y,n.z].every(Number.isFinite)&&Math.min(t.visibility,n.visibility,t.presence??1,n.presence??1)>=.55};function Ab(i,e){let{a:t,b:n,score:s}=i??{};if(!Ni(s)||s<.65||![t,n].every(l=>l?.length===2&&Ni(l[0])&&Ni(l[1])))return null;let r=(n[0]-t[0])*e,o=n[1]-t[1],a=Math.hypot(r,o);if(a<.12)return null;let c=r<0||!r&&o<0?-1:1;return{x:(t[0]+n[0])*e/2,y:(t[1]+n[1])/2,dx:c*r,dy:c*o,len:a}}function Rb(i,e,t,n){if(!e||!Number.isFinite(i?.t)||!Wu(i,11+t)||!Wu(i,13+t))return null;let s={bar:e,t:i.t,shoulder:i.w[11+t],elbow:i.w[13+t]};if(!Wu(i,15+t)){let h=i.p[15+t];return h?.visibility>=.55&&(!Ni(h.x)||!Ni(h.y))?null:{...s,gap:!0}}let r=i.p[15+t],o=r.x*n-e.x,a=r.y-e.y,c=(o*e.dx+a*e.dy)/e.len**2,l=(a*e.dx-o*e.dy)/e.len**2;return Math.abs(c)>.5||Math.abs(l)>.16||Math.abs(l)*e.len>.085?null:{...s,u:c,v:l,p:r,w:i.w[15+t]}}function Fm(i,e){if(!i||!e||!(e.t>i.t&&e.t-i.t<=.15))return!1;let t=i.bar,n=e.bar,s=Math.min(t.len,n.len);return Math.abs(t.len-n.len)<.15*s&&Math.hypot(n.x-t.x,n.y-t.y)<.2*s&&t.dx*n.dx+t.dy*n.dy>.97*t.len*n.len}var kr=(i,e)=>i?.w&&e?.w&&Math.hypot(i.u-e.u,i.v-e.v)<.085,Os=(i,e)=>i[e].z-i.shoulder.z;function Cb(i,e,t,n){if(t<1||n+1>=i.length||!kr(i[t-1],i[t])||!kr(i[n],i[n+1])||!kr(i[t],i[n])||i[n].t-i[t].t>.35||e[t].flip||e[n+1].flip)return!1;for(let s=t;s<=n+1;s++)if(!Fm(i[s-1],i[s]))return!1;for(let s of["elbow","w"])if(Math.abs(Os(i[t],s)-Os(i[n],s))>.13)return!1;return!0}function Ib(i,e,t,n,s){let{bar:r}=t,o=is(i.u,e.u,n),a=is(i.v,e.v,n),c=(r.x+o*r.dx-a*r.dy)/s,l=r.y+o*r.dy+a*r.dx;if(!Ni(c)||!Ni(l))return null;let h={x:c,y:l,z:is(i.p.z,e.p.z,n)},u={};for(let d of["x","y","z"]){let f=g=>t[g][d]+is(i.w[d]-i[g][d],e.w[d]-e[g][d],n);u[d]=is(f("shoulder"),f("elbow"),.5)}return!Number.isFinite(h.z)||Math.abs(Os(t,"elbow")-is(Os(i,"elbow"),Os(e,"elbow"),n))>.12?null:{p:h,w:u}}function Pb(i,e,t,n,s,r){let o=i.map((l,h)=>Rb(l,t[h],s,r)),a=n.map(l=>l[s]),c=o.map((l,h)=>{if(!l||l.gap||a[h].unsafe)return{status:"unknown",reason:l?l.gap?"gap":"depth":"unverified"};let u=d=>kr(l,o[d])&&Fm(o[Math.min(h,d)],o[Math.max(h,d)]);return u(h-1)||u(h+1)?{status:"raw",reason:"observed"}:{status:"unknown",reason:"isolated"}});for(let l=2;l+2<o.length;l++){let h=o[l]?.gap;if(!h&&!a[l].flip||!o[l-1]?.w)continue;let u=l-1,d=l+1;if(h){for(;o[d]?.gap;)d++;if(a[u].unsafe||a[d]?.unsafe)continue}else{for(;d<o.length&&!a[d].flip&&i[d]?.t-i[u].t<=.35;)d++;if(!a[d]?.flip||a[u].elbowUnsafe!==a[d].elbowUnsafe)continue}if(!Cb(o,a,u,d))continue;let f=o[u],g=o[d],_=[],p=!h&&a[u].elbowUnsafe,m=p?"elbow":"w",b=(p?13:15)+s;for(let y=l;y<d;y++){let x=o[y],w=(x.t-f.t)/(g.t-f.t);if(h){let T=Ib(f,g,x,w,r);if(!T)break;_.push(T)}else{if(!kr(f,x)||!kr(g,x))break;let T=x.shoulder.z+is(Os(f,m),Os(g,m),w);if(Math.abs(T-x[m].z)<.1)break;_.push({w:{z:is(x[m].z,T,.9)}})}}if(_.length===d-l){for(let[y,x]of _.entries()){let w=l+y,T=h?"gap":"depth";for(let A of Object.keys(x))e[w][A][b]={...i[w][A][b]??{visibility:0},...x[A]};c[w]={status:"inferred",kind:T,reason:T,joint:b}}l=d}}return c}function Om(i,e,t){let n=i.map(c=>structuredClone(c));if(!(Number.isFinite(e)&&e>0)||!Array.isArray(t)||t.length!==i.length)return{frames:n,states:i.map(()=>({status:"unknown",reason:"input",sides:[0,1].map(()=>({status:"unknown",reason:"input"}))}))};let s=i.map((c,l)=>Ab(t[l],e)),r=Ys(i,e),o=[0,1].map(c=>Pb(i,n,s,r,c,e)),a=i.map((c,l)=>{let h=o.map(d=>d[l]),u=h.find(d=>d.status==="inferred")??h.find(d=>d.status==="raw")??h[0];return{status:u.status,reason:u.reason,sides:h}});return{frames:n,states:a}}var Bm={barbell:"\u6760\u94C3",dumbbell:"\u54D1\u94C3",pullup:"\u5355\u6760",parallel:"\u53CC\u6760",cable:"\u7EF3\u7D22\u6ED1\u8F6E",legMachine:"\u817F\u90E8\u5668\u68B0",none:"\u5F92\u624B",other:"\u5176\u4ED6\u5668\u6750",unknown:"\u672A\u786E\u5B9A"};function km(i,e,t){if(!t||t.frames?.length!==i.length)return null;let n=t.category,s=n?"\u5668\u6750\u5019\u9009 \xB7 "+Bm[n.label]+"\u3000"+(n.label==="unknown"?"\u9996\u9009 "+Bm[n.top]+" \xB7 ":"")+n.votes+"/"+n.n+" \u5E27\u652F\u6301\u9996\u9009":"\u5668\u6750\u5206\u7C7B\u672A\u52A0\u8F7D \xB7 \u4EC5\u68C0\u67E5\u6746\u7EBF";if(!t.enabled)return{label:s,note:"\u80A9\u90E8\u6746\u7EBF\u8BC1\u636E\u4E0D\u8DB3\u6216\u7C7B\u522B\u4E0D\u7B26\uFF0C\u4FDD\u7559\u539F\u59CB\u59FF\u6001\u3002"};let r=Om(i,e,t.frames),o=[],a=0,c=0;for(let[u,d]of r.states.entries())for(let f of d.sides)f.status==="inferred"&&(f.kind==="gap"?a++:c++,o.at(-1)!==u&&o.push(u));let h=(n?.label==="cable"?"\u7C7B\u522B\u4E0E\u6746\u7EBF\u6709\u6B67\u4E49\uFF0C\u9700\u6838\u5BF9\u3002":"")+"\u91D1\u7EBF\u4E3A\u80A9\u90E8\u6746\u8F74\u5019\u9009 "+t.frames.filter(Boolean).length+"/"+i.length+" \u5E27\u3002\u77ED\u65F6\u8865\u8155 "+a+"\u3001\u6DF1\u5EA6\u4FEE\u6B63 "+c+" \u5173\u8282\u70B9\u6B21\u3002\u4EC5\u4F9B\u56DE\u770B\uFF0C\u957F\u906E\u6321\u4FDD\u7559\u7F3A\u6D4B\u3002";return{label:s,note:h,axes:t.frames,patches:o,source:i,...r}}function Xu(i,e,t){if(!i?.axes)return"";if(!i.axes[e])return"\u672C\u5E27\u672A\u786E\u8BA4\u6746\u7EBF\uFF0C\u4FDD\u7559\u539F\u503C\u3002";let n=[];for(let{status:s,joint:r,kind:o}of i.states[e].sides){if(s!=="inferred")continue;let a=(r%2?"\u5DE6":"\u53F3")+(r<15?"\u8098":"\u8155");if(o==="gap")n.push(a+"\u77ED\u7F3A\u53E3\u63A8\u65AD");else{let c=l=>l[e].w[r].z.toFixed(3);n.push(a+"\u6A21\u578B\u6DF1\u5EA6 "+c(i.source)+" \u2192 "+c(i.frames)+" m")}}return n.length?(t?"\u4FEE\u6B63\u9884\u89C8 \xB7 ":"\u539F\u503C\u663E\u793A \xB7 ")+n.join("\uFF0C"):"\u672C\u5E27\u6709\u6746\u7EBF\uFF0C\u5173\u8282\u4FDD\u7559\u539F\u503C\u3002"}function zm(i,e,t,n,s){let r=e?.axes?.[t];if(!r)return;let o=Math.max(n,s)/480;i.save(),i.lineWidth=1.6*o,i.strokeStyle="#ffd164",i.setLineDash([6*o,3*o]),i.beginPath(),i.moveTo(r.a[0]*n,r.a[1]*s),i.lineTo(r.b[0]*n,r.b[1]*s),i.stroke(),i.setLineDash([]);for(let a of e.states[t].sides){if(a.status!=="inferred")continue;let c=e.frames[t].p[a.joint];i.strokeStyle=a.kind==="depth"?"#ff89db":"#ffd164",i.beginPath(),i.arc(c.x*n,c.y*s,6*o,0,2*Math.PI),i.stroke()}i.restore()}function Vm(i,e,t){if(i("equipmentCheck").hidden=!e,!e)return;i("equipmentLabel").textContent=e.label,i("equipmentInfo").textContent=e.note;let n=i("equipmentNext");n.hidden=!e.patches?.length,n.onclick=n.hidden?null:()=>t(e.patches),i("equipmentKey").hidden=n.hidden}var zr=(i,e=.5)=>[...i].sort((t,n)=>t-n)[Math.floor(e*(i.length-1))],Hm=(i,e,t)=>Math.max(e,Math.min(t,i));function Gm(i,e,t,n){let s=n?.p;if(![11,12,23,24].every(y=>s?.[y]?.visibility>=.45&&s[y].x>=0&&s[y].x<=1&&s[y].y>=0&&s[y].y<=1))return null;let r=(s[11].x+s[12].x)*e/2,o=(s[11].y+s[12].y)*t/2,a=(s[23].y+s[24].y)*t/2-o,c=(s[23].x+s[24].x)*e/2-r,l=Math.hypot(c,a),h=(s[11].x-s[12].x)*e;if(l<20||a<.55*l||Math.abs(h)<.27*l||Math.abs(h)>1.6*l)return null;let u=Hm((s[11].y-s[12].y)*t/h,-.4,.4),d=Math.floor(Math.min(1.55*l,r-1,e-r-1));if(d<.95*l)return null;let f=Hm(Math.round(.047*l),2,6),g=f*e,_=new Int8Array(e*t);for(let y=Math.max(f,Math.floor(o-l));y<=Math.min(t-f-1,Math.ceil(o+l));y++){let x=y*e+Math.floor(r+d);for(let w=y*e+Math.floor(r-d);w<=x;w++){let T=i[w]-i[w-g],A=i[w]-i[w+g];_[w]=T>0&&A>0?Math.min(48,T,A):T<0&&A<0?Math.max(-48,T,A):0}}let p=Math.round(.32*l),m=Math.max(1,Math.round(l/32)),b=null;for(let y=-.45;y<=.451;y+=.025)for(let x=-Math.floor(.23*l);x<=.23*l;x++){let w=o+x;if(w-Math.abs(y)*d<f||w+Math.abs(y)*d>=t-f-1)continue;let T=0,A=0,R=0,M=0,v=0;for(let O=p;O<=d;O+=m){let z=_[Math.round(w-y*O)*e+Math.floor(r-O)],K=_[Math.round(w+y*O)*e+Math.floor(r+O)];z>0?T+=z:R-=z,K>0?A+=K:M-=K,v++}let C=(T+A+2*Math.min(T,A))/(4*v*48),D=(R+M+2*Math.min(R,M))/(4*v*48),B=Math.max(C,D),N=B-.24*Math.abs(x)/l-.13*Math.abs(y-u);(!b||N>b.score)&&(b={x:r,y:o,size:l,m:y,offset:x,support:B,score:N,polarity:C>D?1:-1})}return b}function Wm(i,e,t,n,s=null){let r=e.filter(Boolean),o=i.length,a={category:s,enabled:!1,frames:i.map(()=>null)};if(o<12||o!==e.length||r.length<.55*o)return a;let c=zr(r.map(b=>b.size),.8),l=Math.min(t*.45,c*1.42),h=zr(r.map(b=>b.polarity)),u=0,d=e.map((b,y)=>{if(!b||b.support<=.17||b.polarity!==h)return null;let x=e.slice(Math.max(0,y-2),y+3).filter(B=>B&&B.polarity===h&&B.support>.17);if(x.length<2)return null;let w=zr(x.map(B=>B.m)),T=zr(x.map(B=>B.offset));if(Math.abs(b.m-w)>.11||Math.abs(b.offset-T)>.12*c)return null;let A=b.x,R=b.y+.65*b.offset+.35*T,M=B=>R+(B-A)*w;[15,16].some(B=>{let N=i[y].p[B];return N?.visibility>=.55&&Math.abs(N.x*t-A)<l&&Math.abs(N.x*t-A)>.17*c&&Math.abs(N.y*n-M(N.x*t))<.23*c})&&u++;let v=B=>[B/t,M(B)/n],C=v(Math.max(1,A-l)),D=v(Math.min(t-1,A+l));return C[1]<0||C[1]>1||D[1]<0||D[1]>1?null:{a:C,b:D,score:Math.min(1,.65+(b.support-.17)*.65)}}),f=r.map(b=>b.y),g=(zr(f,.9)-zr(f,.1))/c,_=d.filter(Boolean).length/o,p=u/o,m=_>=.5&&g>=.38&&p>=.33&&!["dumbbell","legMachine","none","parallel","pullup","other"].includes(s?.label);return{...a,enabled:m,coverage:_,paired:p,travel:g,frames:m?d:a.frames}}var Ui=["barbell","dumbbell","pullup","cable","legMachine","parallel","none","other"];var Lb=Float32Array.of(.48145466,.4578275,.40821073),Db=Float32Array.of(.26862954,.26130258,.27577711);function Nb({names:i,vectors:e}){if(!Array.isArray(i)||!Array.isArray(e)||i.length!==e.length||!Ui.every(t=>i.includes(t))||!i.every(t=>Ui.includes(t))||!e.every(t=>Array.isArray(t)&&t.length===512&&t.every(Number.isFinite)&&Math.abs(Math.hypot(...t)-1)<.001))throw Error("Invalid CLIP prompt embeddings");return{names:i,vectors:e}}function Ub(i){let e=new Float32Array(i.length*3*50176);return i.forEach(({width:t,height:n,data:s},r)=>{if(t!==224||n!==224||!(s instanceof Uint8ClampedArray)||s.length!==50176*4)throw Error("Expected 224x224 RGBA ImageData");for(let o=0;o<3;o++){let a=(r*3+o)*50176;for(let c=0;c<50176;c++){let l=Math.fround(s[4*c+o]/255);e[a+c]=Math.fround(l-Lb[o])/Db[o]}}}),e}function Fb(i,{names:e,vectors:t}){let n=i.length/512,s=new Float32Array(Ui.length),r=new Uint8Array(Ui.length);for(let f=0;f<n;f++){let g=i.subarray(f*512,(f+1)*512),_=Math.max(Math.hypot(...g),1e-9),p=new Float32Array(Ui.length).fill(-1/0);t.forEach((b,y)=>{let x=0;for(let T=0;T<512;T++)x+=g[T]*b[T];let w=Ui.indexOf(e[y]);p[w]=Math.max(p[w],x/_)});let m=0;p.forEach((b,y)=>{if(!Number.isFinite(b))throw Error("Invalid CLIP output");s[y]+=b,b>p[m]&&(m=y)}),r[m]++}let o=s.map(f=>f/n),[a,c]=Ui.map((f,g)=>g).sort((f,g)=>o[g]-o[f]||g-f),l=Ui[a],h=Ui[c],u=r[a],d=Math.fround(o[a]-o[c]);return{label:d>=.009&&u>=4?l:"unknown",top:l,runner:h,margin:Number(d.toFixed(5)),votes:u,n}}var Xm;async function Ob(){let i=new URL("./gear-local/",location.href),e=async o=>{let a=await fetch(new URL(o,i),{mode:"same-origin",redirect:"error"});if(!a.ok)throw Error("Local CLIP assets unavailable");return a},t=Nb(await(await e("text.json")).json()),n=await import(new URL("ort.wasm.min.mjs",i).href);n.env.wasm.wasmPaths=i.href,n.env.wasm.numThreads=1,n.env.wasm.proxy=!0;let s=new Uint8Array(await(await e("vision.onnx")).arrayBuffer());if(s.byteLength!==351685709)throw Error("Expected FP32 CLIP model");return{session:await n.InferenceSession.create(s,{executionProviders:["wasm"]}),text:t,ort:n}}async function Bb(i){let{session:e,text:t,ort:n}=await(Xm??=Ob().catch(o=>{throw Xm=void 0,o})),s=new n.Tensor("float32",Ub(i),[i.length,3,224,224]),{image_embeds:r}=await e.run({pixel_values:s});if(r.data.length!==i.length*512)throw Error("Unexpected CLIP shape");return Fb(r.data,t)}async function qm(i){if(!Array.isArray(i)||i.length>7)return null;if(i.length<4)return{label:"unknown",top:"unknown",runner:"unknown",margin:0,votes:0,n:i.length};let e;try{let t=new Promise(n=>{e=setTimeout(()=>n(null),2e4)});return await Promise.race([Bb(i),t])}catch{return null}finally{clearTimeout(e)}}function Ym(i,e){let t=document.createElement("canvas");return t.width=i,t.height=e,t.getContext("2d",{alpha:!1,willReadFrequently:!0})}function Zm(i,e){let t=i.videoWidth,n=i.videoHeight,s=Math.min(t,n),r=384,o=Math.round(r*n/t);if(o<32||o>1536)return null;let a=Ym(224,224),c=Ym(r,o);if(!a||!c)return null;let l=new Set(Array.from({length:7},(g,_)=>Math.floor(e*(.1+_*.8/6)))),h=[],u=[],d=new Uint8Array(r*o),f;return{sample(g,_){l.has(g)&&(a.drawImage(i,Math.floor((t-s)/2),Math.floor((n-s)/2),s,s,0,0,224,224),h.push(a.getImageData(0,0,224,224)),h.length===l.size&&(f=qm(h))),c.drawImage(i,0,0,r,o);let{data:p}=c.getImageData(0,0,r,o);for(let m=0;m<d.length;m++)d[m]=77*p[4*m]+150*p[4*m+1]+29*p[4*m+2]+128>>8;u.push(Gm(d,r,o,_))},async finish(g){return Wm(g,u,r,o,await f)}}}var Km=Promise.resolve();function Fi(i){if(i?.aborted)throw new DOMException("\u5DF2\u53D6\u6D88\u89C6\u9891\u5206\u6790","AbortError")}async function kb(i,e){let t=Km.then(async()=>{if(Fi(e),location.protocol==="file:")throw new Error("\u8BF7\u4ECE\u672C\u5730\u542F\u52A8\u5668\u6253\u5F00\u9875\u9762\uFF0C\u4EE5\u4FBF\u52A0\u8F7D\u59FF\u6001\u8BC6\u522B\u6A21\u578B\u3002");let n=new URL("./vendor/vision/",document.baseURI),s=c=>new URL(c,n).href,{PoseLandmarker:r,FilesetResolver:o}=await import(s("vision_bundle.mjs")),a=await o.forVisionTasks(s("wasm"));return Fi(e),r.createFromOptions(a,{baseOptions:{modelAssetPath:s("pose_landmarker_full.task"),delegate:"CPU"},runningMode:i,numPoses:1,minPoseDetectionConfidence:.5,minPosePresenceConfidence:.5,minTrackingConfidence:.5,outputSegmentationMasks:!1})});Km=t.then(()=>{},()=>{});try{return await t}catch(n){throw Fi(e),location.protocol==="file:"?n:new Error("\u672C\u5730\u59FF\u6001\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u6A21\u578B\u6587\u4EF6\u9F50\u5168\uFF0C\u5E76\u4F7F\u7528\u652F\u6301 WebAssembly \u548C WebGL 2 \u7684\u6D4F\u89C8\u5668\u3002",{cause:n})}}function zb(i){let e=i.landmarks?.[0],t=i.worldLandmarks?.[0],n=r=>r?.length===33&&r.every(o=>Number.isFinite(o.x)&&Number.isFinite(o.y)&&Number.isFinite(o.z));if(!n(e)||!n(t))return{p:null,w:null};let s=({x:r,y:o,z:a,visibility:c},l)=>({x:r,y:o,z:a,visibility:Number.isFinite(c)?c:e[l].visibility??0});return{p:e.map(s),w:t.map(s)}}function jm(i,e,t){if(Fi(t),i.error)throw new Error("\u89C6\u9891\u89E3\u7801\u5931\u8D25\uFF0C\u8BF7\u4F7F\u7528\u672C\u673A\u6D4F\u89C8\u5668\u652F\u6301\u7684\u89C6\u9891\u683C\u5F0F\u3002");return!i.seeking&&i.readyState>=2&&Math.abs(i.currentTime-e)<1e-6?Promise.resolve():new Promise((n,s)=>{function r(){clearTimeout(l),i.removeEventListener("seeked",o),i.removeEventListener("loadeddata",o),i.removeEventListener("canplay",o),i.removeEventListener("error",a),i.removeEventListener("emptied",a),t?.removeEventListener("abort",c)}function o(){i.seeking||i.readyState<2||(r(),n())}function a(){r(),s(new Error("\u65E0\u6CD5\u8BFB\u53D6\u89C6\u9891\u5E27\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\uFF0C\u6216\u5C1D\u8BD5 H.264 \u7F16\u7801\u7684 MP4\u3002"))}function c(){r(),s(new DOMException("\u5DF2\u53D6\u6D88\u89C6\u9891\u5206\u6790","AbortError"))}let l=setTimeout(a,15e3);i.addEventListener("seeked",o),i.addEventListener("loadeddata",o),i.addEventListener("canplay",o),i.addEventListener("error",a),i.addEventListener("emptied",a),t?.addEventListener("abort",c,{once:!0});try{i.currentTime=e}catch(h){r(),s(h)}})}async function Jm(i,{start:e=0,end:t=i.duration,fps:n=15,onProgress:s=()=>{},signal:r,equipment:o=!1,onEquipment:a=()=>{}}={}){if(Fi(r),!(i.readyState>=1&&i.videoWidth>0&&i.videoHeight>0&&Number.isFinite(i.duration)&&i.duration>0))throw new Error("\u8BF7\u5148\u8F7D\u5165\u65F6\u957F\u548C\u5C3A\u5BF8\u6709\u6548\u7684\u89C6\u9891\u3002");if(![e,t,n].every(Number.isFinite)||!(n>0&&n<=240))throw new RangeError("\u8BF7\u68C0\u67E5\u89C6\u9891\u8D77\u6B62\u65F6\u95F4\u548C\u91C7\u6837\u7387\u3002");if(e=Math.max(0,e),t=Math.min(t,i.duration),!(e<t))throw new RangeError("\u89C6\u9891\u9009\u533A\u5185\u6CA1\u6709\u53EF\u7528\u753B\u9762\u3002");let c=Math.max(1,Math.ceil((t-e)*n-1e-8)),l=[],h=o?Zm(i,c):null,u=i.currentSrc||i.src,d=Math.min(1,960/Math.max(i.videoWidth,i.videoHeight)),f=document.createElement("canvas");f.width=Math.max(1,Math.round(i.videoWidth*d)),f.height=Math.max(1,Math.round(i.videoHeight*d));let g=f.getContext("2d",{alpha:!1});if(!g)throw new Error("\u6D4F\u89C8\u5668\u65E0\u6CD5\u5EFA\u7ACB\u89C6\u9891\u91C7\u6837\u753B\u5E03\u3002");i.pause(),s(0);let _=await kb("VIDEO",r);try{for(let m=0;m<c;m++){if(Fi(r),(i.currentSrc||i.src)!==u)throw new DOMException("\u5DF2\u5207\u6362\u89C6\u9891","AbortError");let b=e+m/n;await jm(i,b,r),Fi(r),g.drawImage(i,0,0,f.width,f.height);let y=_.detectForVideo(f,Math.round(1e3*b));l.push({t:b,...zb(y)}),h?.sample(m,l[m]),m+1<c&&s((m+1)/c)}Fi(r),await jm(i,e,r),h&&a();let p=h?await h.finish(l):null;return Fi(r),s(1),h?{frames:l,fps:n,apparatus:p}:{frames:l,fps:n}}finally{_.close(),f.width=f.height=1}}var Bs={source:"10.17632/37wyv32y8j.1",subjects:16,stableTrials:32,stableFrames:42474,hz:15,ridge:.001,offsets:[-6,-3,3,6],channels:["vl","vm"],weights:[[.5343556875,.3863909975],[.1574087994,.2439307739],[-.0793780922,.0348079995],[.1518672162,.1053464633],[-.0292408923,-.0530785127],[-.1633292241,-.1362322594],[.0215658922,.1102574261],[-.0751886599,-.1353397753],[-.1184176148,-.1152300126],[-.0043978938,.0807298089],[-.0213050416,.0648341552],[-.0499734799,-.0513703322],[-.031326932,.0822043701],[-.1804355278,-.1046460884],[-.286717594,-.2680462393],[-.0004299487,.1758507404]],evaluation:{stable:{depth:{vl:{r:.7678865695392285,mae:.1407439609648133,minR:.24444637787940504,maxR:.8783595852413785},vm:{r:.8088003343945217,mae:.13976941574717844,minR:.5596224358920208,maxR:.9417147921950753}},temporal:{vl:{r:.7835241367217549,mae:.13828489580172282,minR:.30571522835609327,maxR:.8950816894009093},vm:{r:.8171277042913021,mae:.13790652221249586,minR:.5982364388556135,maxR:.937144427693271}}},bosu:{depth:{vl:{r:.6148209279054124,mae:.15508729737462001,minR:.05349905582205634,maxR:.839558326100943},vm:{r:.7454120837348722,mae:.14352607490442337,minR:.5160934157999761,maxR:.9164455745191352}},temporal:{vl:{r:.6300951552293319,mae:.15316087533052256,minR:.08323408848884525,maxR:.8538099307364715},vm:{r:.7500310769859359,mae:.1430289832456988,minR:.5694449282367685,maxR:.9051907617033862}}},stableContrast:{measuredCrossR:.74649513532327,predictedCrossR:.9662733034578477,differenceR:.2759502931533116,differenceMAE:.14865093732044057,zeroDifferenceMAE:.16299625732498652}}};var oE=Bs.evaluation,Qm=[{key:"vl",name:"\u80A1\u5916\u4FA7\u808C",id:"vas_lat_r",cells:[260,261,342,343]},{key:"vm",name:"\u80A1\u5185\u4FA7\u808C",id:"vas_med_r",cells:[262,263,344,345]}],oc=(i,e,t)=>Math.max(e,Math.min(t,i));function $m(i,e,t){let n=0;return t.map(s=>{for(;n+2<i.length&&i[n+1]<s;)n++;let r=oc((s-i[n])/(i[n+1]-i[n]),0,1);return e[n]+r*(e[n+1]-e[n])})}function Hb(i){let e=l=>i[oc(l,0,i.length-1)],t=i.map((l,h)=>(e(h-2)+4*e(h-1)+6*l+4*e(h+1)+e(h+2))/16),n=t.slice().sort((l,h)=>l-h);function s(l){let h=(n.length-1)*l,u=Math.floor(h);return n[u]+(n[u+1]-n[u])*(h-u)}let r=s(.02),o=s(.98)-r;if(o<30)return null;let a=t.map(l=>oc((l-r)/o,0,1)),c=0;for(let l of a)if(c===0&&l<.3)c=1;else if(c===1&&l>.8)c=2;else if(c===2&&l<.3)return a;return null}function Gb(i,e){if(!i||!e||i.length!==e.length||i.length<16)return null;let t=Array.from(i),n=Array.from(e);if(n.some(c=>!Number.isFinite(c)||c<-10||c>170)||t.some((c,l)=>!Number.isFinite(c)||l&&(c<=t[l-1]||c-t[l-1]>.25)))return null;let s=t.at(-1)-t[0];if(s<1.5||(t.length-1)/s<7.99)return null;let r=Array.from({length:1+Math.floor(s*Bs.hz+1e-4)},(c,l)=>t[0]+l/Bs.hz),o=Hb($m(t,n,r));if(!o)return null;let a=o.map((c,l)=>{let h=2*c-1,u=[1,h,h*h,h*h*h];for(let d of Bs.offsets){let f=o[oc(l+d,0,o.length-1)]-c;u.push(f,f*h,f*f)}return u});return Object.fromEntries(Bs.channels.map((c,l)=>{let h=a.map(u=>Math.max(0,u.reduce((d,f,g)=>d+f*Bs.weights[g][l],0)));return[c,$m(r,h,t)]}))}function eg(i){if(!i.record||i.exercise!=="squat")return null;let{quality:e,angle:t}=i.stats;return!e.length||e.length!==i.frames.length||!e.every(n=>n>=.45)||e.reduce((n,s)=>n+s,0)/e.length<.6?null:Gb(i.frames.map(n=>n.t),t)}var Qo,G=i=>document.getElementById(i),On=i=>Array.from(document.querySelectorAll(i)),Xe=(i,e)=>G(i).textContent=e;function gt(i,e,t){let n=document.createElement(i);return e!=null&&(n.textContent=e),t&&(n.className=t),n}var og=of(G("inspection"),()=>ea()),tg;function zi(i){clearTimeout(tg),Xe("toast",i),G("toast").hidden=!1,tg=setTimeout(()=>G("toast").hidden=!0,3800)}var qu={\u4E3B\u529B:"#ff7562",\u534F\u540C:"#ffca56",\u7A33\u5B9A:"#48ddc9",\u76EE\u6807:"#58dfc6"},Ju=[[0,"#364864"],[.5,"#21c6bc"],[1,"#b7f678"]],Wb=Qm.map(({key:i,name:e,cells:t})=>({id:i,name:e+" \xB7 "+i.toUpperCase(),cells:t})),Vr=[],Yu=!1,ks={},$o=new Map,Bt,P,ag,Qe=-1,zs=!1,Oi=0,ac=null,Fn=!1,Ot=-1,Xt=!1,Un=[],lg="angle",lc=0,xn=null,Lt=!1,mi=()=>P.frames.length-1,qt=()=>P?.video,cg=On("#views button"),hg=On("#library button"),ug=(i,e,t)=>Math.max(e,Math.min(i,t));function dg(i){for(let e of cg)e.classList.toggle("on",e.dataset.view===i)}function hc(i){lg=i,Bt.look(i,P?.azimuth||0),dg(i)}function fg(i){Bt.setPhysique(i);for(let e of On("#physique button"))e.setAttribute("aria-pressed",String(e.dataset.physique===i))}function ng(i,e){if(i<=0)return e[0][1];for(let t=1;t<e.length;t++){let[n,s]=e[t-1],[r,o]=e[t];if(i<=r)return"#"+[1,3,5].map(a=>{let c=parseInt(s.slice(a,a+2),16),l=parseInt(o.slice(a,a+2),16);return Math.round(c+(l-c)*(i-n)/(r-n)).toString(16).padStart(2,"0")}).join("")}return e.at(-1)[1]}function Xb(i,e){let t=gt("span",null,"activityTrace"),n=gt("canvas"),s=gt("i");n.width=640,n.height=84;let r=n.getContext("2d"),o=c=>80-74*c/e;r.fillStyle="#95a4b966",r.fillRect(0,o(1),640,2);let a=r.createLinearGradient(0,o(0),0,o(1));for(let[c,l]of Ju)a.addColorStop(c,l);return r.strokeStyle=a,r.lineWidth=5,r.lineJoin="round",i.forEach((c,l)=>r.lineTo(l*640/mi(),o(c))),r.stroke(),t.append(n,s),{trace:t,marker:s}}function ea(){let i=Xt&&!!P.ik,e=!i||cs(P.sim,Qe);if(i){let t=[];e?P.sim.capacity[Qe]>=.999&&t.push("\u90E8\u5206\u808C\u675F\u8FBE\u4E0A\u9650"):t.push("\u5DF2\u9690\u85CF\u62C9\u529B \xB7 \u6B8B\u5DEE "+P.sim.residual[Qe].toFixed(1)+" N\xB7m"),Math.max(P.ik.knee[Qe],P.ik.hip[Qe])>=119&&t.push("\u63A5\u8FD1\u5173\u8282\u9650\u4F4D"),G("limitsIK").classList.toggle("alert",t.length>0),Xe("limitsIK",t.join(" \xB7 ")||"\u5DE6\u53F3\u5BF9\u79F0 \xB7 \u5355\u4FA7 46 \u4E2A\u808C\u8089\u5355\u5143")}for(let t of Un){if(Lt){let n=xn[t.id][Qe];t.color=ng(n,Ju),t.value.textContent=n.toFixed(2),t.marker.style.left=100*Qe/mi()+"%"}else if(Xt){let n=P.sim.force[t.id][Qe];t.forceN=n,t.color=e?ng(n,P.sim.scale):"#7f93a8",t.value.textContent=e?n.toFixed(1)+" N":"\u2014"}t.dot.style.backgroundColor=t.color}if(P.observation?.sides&&Qe>=0&&!Xt&&!Lt){let t=Un.map(n=>({...n,cells:rf(P.observation,Qe,n)}));Bt.color(t,t[Ot]?.cells.length?Ot:-1,Fn)}else if(P.ex.category==="stretching"&&Qe>=0){let t=P.stats.holdSide?.[Qe]||P.stats.swingSide?.[Qe],n=P.exercise==="childPose"||t==="\u53CC\u4FA7",s=Un.map(r=>({...r,cells:t?n?r.cells:r.cells.filter(o=>o%2===(t==="\u5DE6"?1:0)):[]}));Bt.color(s,t?Ot:-1,Fn)}else Bt.color(i&&Ot<0?Vd(Un):Un,Ot,Fn)}function dc(){for(let[e,t]of Un.entries())t.btn.classList.toggle("on",e===Ot);G("bones").classList.toggle("on",Fn);let i;if(Lt)i=`\u6839\u636E\u819D\u89D2\u53D8\u5316\u4F30\u8BA1\uFF0C\u53CC\u4FA7\u5BF9\u79F0\uFF0C\u672A\u8BA1\u8D1F\u91CD\u3002\u975E\u672C\u4EBA\u5B9E\u6D4B\uFF0C\u4E0D\u4EE3\u8868\u808C\u529B\u3002
\u6BCF\u5757\u808C\u8089\u6309\u5404\u6B21\u8BAD\u7EC3\u8BD5\u9A8C\u7684\u7B2C 95 \u767E\u5206\u4F4D\u6570\u5F52\u4E00\u4E3A 1\uFF0C\u53EF\u8D85\u8FC7 1\u3002`;else if(Fn)i="\u6B63\u5728\u663E\u793A\u9AA8\u9ABC\u3002\u70B9\u9009\u808C\u8089\u540D\u79F0\u53EF\u4EE5\u5355\u72EC\u89C2\u5BDF\u8FD9\u7EC4\u808C\u8089\u3002";else if(Xt&&P.ik){let e=Un[Ot];i=e?e.group+" \xB7 \u6709\u6548\u5E27\u5355\u4FA7\u5CF0\u503C "+e.peak.toFixed(1)+" N\u3002"+(e.cells.length?"\u518D\u70B9\u4E00\u6B21\u6062\u590D\u3002":"\u65E0\u72EC\u7ACB\u7F51\u683C\uFF0C\u4EC5\u663E\u793A\u6570\u503C\u3002"):"\u5355\u4FA7\u62C9\u529B\u4F30\u8BA1\uFF0C\u5DE6\u53F3\u5BF9\u79F0\u3002\u5171\u7528\u5206\u533A\u663E\u793A\u62C9\u529B\u6700\u5927\u7684\u808C\u675F\u3002\u7070\u8272\u533A\u57DF\u65E0\u4F30\u8BA1\u503C\u3002"}else Xt?i=Ot>=0?Un[Ot].group+" \xB7 \u6A21\u578B\u5CF0\u503C "+Math.max(...P.sim.force[Un[Ot].id]).toFixed(1)+" N\u3002\u518D\u70B9\u4E00\u6B21\u53EF\u663E\u793A\u5168\u90E8\u808C\u8089\u3002":"\u989C\u8272\u8868\u793A\u7B49\u6548\u808C\u8171\u62C9\u529B\uFF0C\u6309\u4E0A\u65B9\u523B\u5EA6\u5206\u6BB5\u6620\u5C04\u3002\u5DE6\u53F3\u955C\u50CF\u663E\u793A\uFF0C\u6570\u503C\u4E0D\u76F8\u52A0\u3002":Ot>=0?i=Un[Ot].note+" \u518D\u70B9\u4E00\u6B21\u8FD4\u56DE\u5168\u90E8\u808C\u8089\u3002":Un.length?i=(P.record?P.support?P.exercise==="squat"?"\u53CC\u817F\u6309\u5BF9\u79F0\u652F\u6491\u91CD\u5EFA\uFF0C\u906E\u6321\u65F6\u53EF\u7528\u5BF9\u4FA7\u624B\u81C2\u8865\u5168\u3002\u808C\u8089\u4EC5\u4E3A\u6559\u5B66\u6807\u6CE8\u3002":"\u7AD9\u59FF\u91C7\u7528\u4E0B\u80A2\u8865\u5168\u3002\u906E\u6321\u4FA7\u53EF\u80FD\u663E\u793A\u63A8\u65AD\u59FF\u52BF\uFF0C\u5206\u4FA7\u7740\u8272\u4EC5\u7528\u53EF\u6D4B\u89D2\u5EA6\u3002\u808C\u8089\u4EC5\u4E3A\u6559\u5B66\u6807\u6CE8\u3002":"\u808C\u8089\u6309\u6240\u9009\u52A8\u4F5C\u6807\u6CE8\uFF0C\u65E0\u6CD5\u4ECE\u89C6\u9891\u6D4B\u5F97\u4E2A\u4EBA\u808C\u529B\u3002":"\u989C\u8272\u8868\u793A\u808C\u8089\u5728\u52A8\u4F5C\u4E2D\u7684\u5178\u578B\u4F5C\u7528\u3002")+"\u70B9\u51FB\u808C\u8089\u53EF\u5355\u72EC\u67E5\u770B\u3002":i="\u81EA\u7531\u52A8\u4F5C\u4E0D\u9884\u8BBE\u53C2\u4E0E\u808C\u8089\u3002\u5BFC\u5165\u65F6\u53EF\u9009\u6DF1\u8E72\u3001\u5F2F\u4E3E\u6216\u4FA7\u5E73\u4E3E\u67E5\u770B\u5BF9\u5E94\u793A\u610F\u3002";!Lt&&!Xt&&P.bar&&P.support&&!Fn&&Ot<0&&(i="\u53CC\u817F\u6309\u5BF9\u79F0\u652F\u6491\u91CD\u5EFA\u3002\u80CC\u6760\u63E1\u59FF\u7531\u6A21\u578B\u8865\u5168\uFF0C\u91CD\u91CF\u672A\u77E5\u3002\u989C\u8272\u4EC5\u8868\u793A\u5178\u578B\u808C\u8089\u4F5C\u7528\u3002"),!xn&&P.record&&P.exercise==="squat"&&!Xt&&!Fn&&Ot<0&&(i+=`
\u819D\u89D2\u8F68\u8FF9\u4E0D\u8DB3\u4EE5\u4F30\u8BA1\u808C\u7535\uFF0C\u8BF7\u9009\u53D6\u53CC\u817F\u6E05\u6670\u3001\u52A8\u4F5C\u5B8C\u6574\u7684\u7247\u6BB5\u3002`),P.ex.experimental&&!Fn&&Ot<0&&(i=P.ex.category==="stretching"?"\u62C9\u4F38\u89C2\u5BDF \xB7 \u8BC6\u522B\u5230\u4FDD\u6301\u6216\u6446\u52A8\u65F6\u6807\u4EAE\u76EE\u6807\u533A\u57DF\u3002\u5DE6\u53F3\u4EE5\u672C\u4EBA\u4E3A\u51C6\u3002\u989C\u8272\u65E0\u6CD5\u53CD\u6620\u808C\u8089\u5F20\u529B\u6216\u62C9\u4F38\u5F3A\u5EA6\u3002":"\u5B9E\u9A8C\u6A21\u677F \xB7 \u8BA1\u6570\u53EF\u80FD\u53D7\u673A\u4F4D\u6216\u906E\u6321\u5F71\u54CD\u3002\u4E09\u7EF4\u59FF\u6001\u672A\u7EA6\u675F\u5668\u68B0\u6216\u5730\u9762\u63A5\u89E6\uFF0C\u808C\u8089\u6309\u6559\u5B66\u89D2\u8272\u7740\u8272\u3002"),Xe("explain",i)}function pg(i){P&&(Ot=Ot===i?-1:i,Fn=!1,dc(),ea())}function Ku(i){Xt=i==="forces"&&!!P.sim,Lt=i==="semg"&&!!xn,Ot=-1,Fn=!1,G("mode").hidden=!P.sim&&!xn,G("forces").hidden=!P.sim,G("semg").hidden=!xn,G("limitsIK").hidden=G("weight").hidden=!P.ik||!Xt;for(let r of On("[data-kg]"))r.classList.toggle("on",+r.dataset.kg===P.kg);G("muscleRows").classList.toggle("many",!!P.ik&&Xt);for(let r of On("#mode button")){let o=r.id===(Xt?"forces":Lt?"semg":"roles");r.classList.toggle("on",o),r.setAttribute("aria-pressed",String(o))}let e=G("legend");if(e.replaceChildren(),Xt||Lt){let r=gt("em"),o=Lt?Ju:P.sim.scale;r.style.background="linear-gradient(to right,"+o.map(a=>a[1]).join(",")+")",e.append(Lt?"\u76F8\u5BF9 sEMG\u30000":"0",r,Lt?"\u2265 1":o.at(-1)[0]+" N"),r.title=Lt?"\u76F8\u5BF9\u8868\u9762\u808C\u7535\u5305\u7EDC\uFF0C\u7070\u8272\u533A\u57DF\u672A\u4F30\u8BA1":o.map(a=>a[0]).join(" \xB7 ")+" N"}else if(P.ex.muscles.length)for(let[r,o]of Object.entries(qu)){if(!P.ex.muscles.some(c=>c.role===r))continue;let a=gt("i");a.style.background=o,e.append(a,r)}let t=G("muscleRows");t.replaceChildren();let n=Lt?Wb:Xt?P.sim.paired||ag:P.ex.muscles,s=Lt?Math.max(1,...xn.vl,...xn.vm):0;Un=n.map((r,o)=>{let a=gt("button",null,Lt?"muscle signal":Xt?"muscle val":"muscle"),c=gt("i"),l=gt("b",r.role);!Xt&&!Lt&&(l.style.color=qu[r.role]),a.append(c,gt("span",r.zh||r.name),l),a.title=r.note||r.id;let h;if(Lt){let u=Xb(xn[r.id],s);a.append(u.trace),h=u.marker,a.title=r.name+" \xB7 \u6A2A\u7EBF\u4E3A 1\uFF0C\u7AD6\u7EBF\u4E3A\u5F53\u524D\u5E27\u3002\u70B9\u51FB\u5355\u72EC\u67E5\u770B"}return a.onclick=()=>pg(o),t.append(a),{...r,btn:a,dot:c,value:l,marker:h,color:qu[r.role]}}),dc(),ea()}function mg(){if(!P)return;let i=G("graph"),e=i.getContext("2d"),t=i.clientWidth,n=i.clientHeight,s=devicePixelRatio||1;if(!t||!n)return;i.width=t*s,i.height=n*s,e.scale(s,s);let{angle:r}=P.stats,o=Math.max(10,...r),a=h=>h*t/mi(),c=h=>n-4-(n-9)*h/o;e.strokeStyle="#ffffff14",e.lineWidth=1;for(let h of[0,.5,1])e.beginPath(),e.moveTo(0,c(o*h)),e.lineTo(t,c(o*h)),e.stroke();let l=e.createLinearGradient(0,0,0,n);l.addColorStop(0,"#61ebce55"),l.addColorStop(1,"#61ebce00"),e.lineJoin="round",e.lineWidth=2,e.strokeStyle="#6ce7d0";for(let h=0;h<r.length;h++){if(r[h]==null)continue;let u=h;for(e.beginPath(),e.moveTo(a(h),c(r[h]));r[h+1]!=null;)h++,e.lineTo(a(h),c(r[h]));e.stroke(),e.lineTo(a(h),n),e.lineTo(a(u),n),e.fillStyle=l,e.fill(),u===h&&(e.fillStyle=e.strokeStyle,e.fillRect(a(h),c(r[h]),2,2))}}var ig=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[27,29],[29,31],[27,31],[24,26],[26,28],[28,30],[30,32],[28,32]];function jo(){if(!qt()||G("screen").hidden||G("overlay").hidden)return;let i=G("overlay"),e=i.getContext("2d"),{width:t,height:n}=i;if(e.clearRect(0,0,t,n),P.study&&P.density){cf(i,P.study.dense[Qe],P.study.bar[Qe],P.face);return}let s=P.frames[Qe].p;if(!s)return;let r=a=>s[a].visibility>=.45,o=Math.max(t,n)/350;e.lineWidth=o*1.22,e.strokeStyle="#47fadc",e.shadowBlur=3,e.shadowColor="#000",e.lineCap="round";for(let[a,c]of ig)r(a)&&r(c)&&(e.beginPath(),e.moveTo(s[a].x*t,s[a].y*n),e.lineTo(s[c].x*t,s[c].y*n),e.stroke());for(let a of new Set(ig.flat()))r(a)&&(e.beginPath(),e.arc(s[a].x*t,s[a].y*n,1.9*o,0,2*Math.PI),e.fillStyle=a%2?"#ffcd61":"white",e.fill());zm(e,P.auto,Qe,t,n)}function $u(i){if(i===Qe)return;Qe=i,Bt.pose(i),Xe("equipmentStatus",Xu(P.auto,i,P.preview)),og(P.observation,i,Number.isFinite(P.stats.angle[i])),(Xt||Lt||P.ex.category==="stretching"||P.observation?.sides)&&ea();let{angle:e,phases:t,phase:n,quality:s,reps:r}=P.stats,o=e[i]==null;Xe("metricVal",o?"\u2014":e[i].toFixed(1)+"\xB0");let{seconds:a,continuous:c,legs:l,sideSeconds:h,holdSide:u,swingSide:d}=P.stats;Xe("count",P.exercise==="free"?"":a?"\u5DF2\u7D2F\u8BA1 "+a[i].toFixed(1)+" s":l?"\u5DE6 "+l[0][i]+" \xB7 \u53F3 "+l[1][i]+" \xB7 \u5171 "+r[i]+" \u6B21":"\u5B8C\u6210 "+r[i]+" / "+r.at(-1)+" \u6B21"),Xe("confidence",P.record?o?"\u5173\u952E\u70B9\u4E0D\u8DB3":h?"\u5DE6 "+h.left[i].toFixed(1)+" s \xB7 \u53F3 "+h.right[i].toFixed(1)+" s":"\u53EF\u89C1\u5EA6 "+Math.round(s[i]*100)+"%":"");let f=c&&n[i]?" "+c[i].toFixed(1)+" s":"",g=u?.[i]||d?.[i];Xe("phase",o?"\u5173\u952E\u70B9\u4E0D\u8DB3":(g&&P.exercise!=="childPose"?g+" \xB7 ":"")+t[n[i]]+f);let _=a&&P.ex.category==="stretching"&&!a.at(-1);Xe("tip",_?"\u672A\u786E\u8BA4\u8FDE\u7EED\u4FDD\u6301\u3002\u8BF7\u590D\u6838\u52A8\u4F5C\u7C7B\u578B\u3001\u53EF\u89C1\u4FA7\u548C\u906E\u6321\u30020 \u79D2\u4EC5\u8868\u793A\u6CA1\u6709\u6EE1\u8DB3\u8BA1\u65F6\u6761\u4EF6\u7684\u533A\u95F4\u3002":o?"\u5F53\u524D\u5E27\u7684\u5173\u8282\u4F30\u8BA1\u4E0D\u53EF\u9760\u3002\u66F2\u7EBF\u4FDD\u7559\u7F3A\u53E3\uFF0C\u4E09\u7EF4\u56DE\u653E\u53EF\u80FD\u4F7F\u7528\u76F8\u90BB\u59FF\u6001\u8865\u5168\u3002":P.ex.tips[n[i]]);for(let[p,m]of Array.from(G("phases").children).entries())m.classList.toggle("on",!o&&p===n[i]);G("cursor").style.left=100*i/mi()+"%",G("scrub").value=i,Xe("clock",(P.frames[i].t-P.frames[0].t).toFixed(2)+" / "+P.duration.toFixed(2)+" s"),jo()}function Nn(i){Bn(!1),i=ug(Math.round(i),0,mi()),Oi=P.frames[i].t-P.frames[0].t,qt()&&(qt().currentTime=P.frames[i].t),$u(i)}function Bn(i){zs=i,ac=null,G("playIcon").setAttribute("href",i?"#pauseic":"#playic"),G("play").setAttribute("aria-label",i?"\u6682\u505C":"\u64AD\u653E");let e=qt();if(e){if(!i){e.pause(),Qe>=0&&(e.currentTime=P.frames[Qe].t);return}e.playbackRate=+G("speed").value,e.play().catch(t=>{qt()===e&&zs&&t.name!=="AbortError"&&(Bn(!1),zi("\u539F\u7247\u64AD\u653E\u5931\u8D25\uFF0C\u4ECD\u53EF\u62D6\u52A8\u65F6\u95F4\u8F74\u67E5\u770B\u3002"))})}}function gg(i){if(zs){let e=qt();e?(Oi=Math.max(0,e.currentTime-P.frames[0].t),(Oi>=P.duration||e.ended)&&(Oi=0,e.currentTime=P.frames[0].t,e.paused&&Bn(!0))):(ac!==null&&(Oi+=Math.min(.1,(i-ac)/1e3)*+G("speed").value),Oi>P.duration&&(Oi%=P.duration)),ac=i,$u(ug(Math.round(Oi*P.fps),0,mi()))}Bt.draw(),requestAnimationFrame(gg)}var qb=Ld({button:G("checkClip"),dialog:G("checkReview"),panel:G("checkDetails"),pause:()=>Bn(!1),jump:Nn});function ki(i){if(Bn(!1),qt()?.remove(),P=i,Qe=-1,Vm(G,P.auto,r=>Nn(r.find(o=>o>Qe)??r[0])),G("equipmentPreview").setAttribute("aria-pressed",String(!!P.preview)),P.ex=Yr[P.exercise],P.duration=(P.end??P.frames.at(-1).t)-P.frames[0].t,G("scrub").max=mi(),G("showRaw").hidden=G("screen").hidden=!qt(),qt()){let r=qt();r.controls=!1,r.muted=!0,r.currentTime=P.frames[0].t,G("frame").prepend(r);let o=Math.min(1,1400/Math.max(r.videoWidth,r.videoHeight));G("overlay").width=r.videoWidth*o,G("overlay").height=r.videoHeight*o,G("overlay").hidden=!1,Xe("overlayBtn","\u9690\u85CF\u5173\u952E\u70B9"),Xe("showRaw","\u9690\u85CF\u539F\u7247")}let e=P.exercise==="raise"||P.record&&!P.support;Bt.set(P.rig,e||P.bar,P.bar&&P.support,P.ik),hc(P.support?"source":e?"front":"angle");for(let r of Vr)r.btn?.classList.toggle("on",r.clip===P);for(let r of hg)r.classList.toggle("on",ks[r.dataset.id]===P);for(let[r,o]of $o)r.classList.toggle("on",o===P);Xe("title",P.bar?"\u6760\u94C3\u80CC\u8E72":P.record&&Cn.find(r=>r.id===P.exercise)?.name||P.ex.title),Xe("source",P.record?(qt()?"\u89C6\u9891\u4F30\u8BA1":"\u52A8\u4F5C\u8BB0\u5F55")+" \xB7 "+P.name:P.sim?"OpenSim Moco \xB7 \u7EAF\u4EFF\u771F":"\u6559\u5B66\u6F14\u793A \xB7 \u5408\u6210\u52A8\u4F5C"),G("source").title=G("source").textContent,_g(),Xe("screenCredit",P.example?.credit||""),Xe("metric",P.ex.joint);let t=P.stats,n=t.seconds?t.continuous:t.angle;lc=n.indexOf(Math.max(...n.filter(Number.isFinite))),t.seconds&&!t.seconds.at(-1)&&(lc=-1),Xe("peak",t.seconds?"\u6700\u957F\u4FDD\u6301":"\u6700\u5927\u89D2\u5EA6"),G("peak").disabled=lc<0;let s=G("phases");s.replaceChildren(),s.hidden=P.exercise==="free",t.phases.forEach((r,o)=>{let a=t.phase.map((l,h)=>l===o&&t.angle[h]!=null?h:-1).filter(l=>l>=0),c=gt("button",r);c.disabled=!a.length,c.onclick=()=>{let l=a.find(d=>d>=Qe)??a[0],h=l,u=l;for(;h>0&&t.phase[h-1]===o&&t.angle[h-1]!=null;)h--;for(;u<mi()&&t.phase[u+1]===o&&t.angle[u+1]!=null;)u++;Nn(o===2?t.angle.indexOf(Math.max(...t.angle.slice(h,u+1)),h):(h+u)/2)},s.append(c)}),qb(P),xn=eg(P),Oi=0,Xt=Lt=!1,$u(0),Ku(P.sim?"forces":xn?"semg":"roles"),mg(),Bn(!0)}function _g(){let i=P.exercise==="squat"?P.bar&&P.support?"backBar":null:P.gear;if(P.record&&(!("observation"in P)||P.observedGear!==i)&&(P.observedGear=i,P.observation=sf(P.frames,P.exercise,P.aspect,i,P.stats.activeSide)),og(P.observation,Math.max(0,Qe),Number.isFinite(P.stats.angle[Math.max(0,Qe)])),G("solve").hidden=!P.study,G("solve").classList.toggle("on",!!P.ik),G("solve").setAttribute("aria-pressed",String(!!P.ik)),G("solve").title=P.ik?"\u5207\u6362\u81F3\u57FA\u7840\u89C6\u9891\u91CD\u5EFA":"\u5207\u6362\u81F3\u9884\u8BA1\u7B97\u7684 OpenSim \u9006\u8FD0\u52A8\u5B66",cc(),G("match").hidden=!P.support,G("bar").hidden=!!P.ik||!P.canSupport||P.exercise!=="squat",G("bar").classList.toggle("on",!!(P.bar&&P.support)),G("bar").setAttribute("aria-pressed",String(!!(P.bar&&P.support))),G("support").hidden=!!P.ik||!P.canSupport,Xe("support",P.exercise==="squat"?"\u53CC\u811A\u652F\u6491":"\u7AD9\u59FF\u8865\u5168"),G("support").title="\u542F\u7528\u5BF9\u79F0\u652F\u6491\u5E76\u8865\u5168\u88AB\u906E\u6321\u7684\u80A2\u4F53\uFF0C\u70B9\u51FB\u53EF\u5207\u6362",G("support").classList.toggle("on",!!P.support),G("support").setAttribute("aria-pressed",String(!!P.support)),P.record){if(Xe("title",P.bar&&P.support?"\u6760\u94C3\u80CC\u8E72":Cn.find(e=>e.id===P.exercise)?.name||P.ex.title),Xe("source",P.ik?"OpenSim IK \xB7 Gait2392 \xB7 \u89C6\u9891\u4F30\u8BA1":(qt()?"\u89C6\u9891\u4F30\u8BA1":"\u52A8\u4F5C\u8BB0\u5F55")+(P.support?P.exercise==="squat"?" \xB7 \u53CC\u811A\u56FA\u5B9A\uFF0C\u5DE6\u53F3\u5BF9\u79F0":" \xB7 \u4E0B\u80A2\u4E3A\u7AD9\u59FF\u793A\u610F":"")+" \xB7 "+P.name),P.ex.experimental){let e=P.stats.activeSide?" \xB7 "+P.stats.activeSide+"\u81C2":"";Xe("source","\u5B9E\u9A8C\u6A21\u677F \xB7 "+(P.stats.seconds?"\u6309\u59FF\u52BF\u8BA1\u65F6":"\u6309\u89D2\u5EA6\u8BA1\u6B21")+e+" \xB7 "+P.name)}G("source").title=G("source").textContent}}function xg(){let i=P.preview&&P.auto?.frames?P.auto.frames:P.frames;P.rig=Bt.fromFrames(i,P.support?P.param:null,P.bar,null,P.exercise),Bt.set(P.rig,P.exercise==="raise"||!P.support||P.bar,P.bar&&P.support),Bt.pose(Qe),Xe("equipmentStatus",Xu(P.auto,Qe,P.preview))}function sg(i=!1){if(P.preview=!1,G("equipmentPreview").setAttribute("aria-pressed","false"),i?(P.bar=!(P.bar&&P.support),P.support=!0):P.support=!P.support,xg(),hc(P.support?"source":"front"),_g(),dc(),i)return zi(P.bar?"\u80CC\u6760\u63E1\u59FF\u6309\u80A9\u90E8\u4F4D\u7F6E\u548C\u9AA8\u6BB5\u957F\u5EA6\u4F30\u8BA1\uFF0C\u6760\u94C3\u91CD\u91CF\u672A\u77E5\u3002":"\u5DF2\u6309\u89C6\u9891\u4F30\u8BA1\u8FD8\u539F\u4E0A\u80A2\u59FF\u52BF\u3002");zi(P.support?"\u6309\u53CC\u811A\u56FA\u5B9A\u3001\u53CC\u817F\u5BF9\u79F0\u8FD1\u4F3C\uFF0C\u539F\u59CB\u5173\u952E\u70B9\u548C\u8BFB\u6570\u4FDD\u7559\u3002":"\u5DF2\u5173\u95ED\u652F\u6491\u7EA6\u675F\uFF0C\u906E\u6321\u65F6\u53EF\u80FD\u51FA\u73B0\u80A2\u4F53\u9519\u4F4D\u3002")}function Qu(i){let{frames:e,aspect:t,exercise:n}=i;for(let p of e)p.aspect=t;let s=Yt(e,n),r=["squat","curl","raise"].includes(n)&&s.angle.some(Number.isFinite),o=n==="squat"?s.angle:"standing",a;try{a=Bt.fromFrames(e,r?o:null,i.bar,i.study?.ik,n)}catch(p){throw P&&Bt.pose(Qe),p}let c=0,l=0;for(let{w:p}of e)if(p){let m=p[11],b=p[12],y=Math.min(m.visibility,b.visibility);c+=(m.x-b.x)*y,l+=(b.z-m.z)*y}let h=Math.atan2(l,c),u=km(e,t,i.apparatus),d={...i,record:!0,stats:s,rig:a,param:o,azimuth:h,support:r,canSupport:r,auto:u};if(i.builtin){i.study&&(d.density=!0,d.kg=20,d.rawStats=s,d.ik=i.study.ik,d.ikStats=Yt(e,n,d.ik.knee),d.stats=d.ikStats,d.sim=aa(d.study,d.kg)),i.example.clip=d,ki(d);return}let f=gt("div"),g=gt("button",d.name,"clip"),_=gt("button","\xD7","remove");return g.title=d.name,g.onclick=()=>ki(d),_.title="\u4ECE\u672C\u9875\u79FB\u9664\u8BB0\u5F55",_.setAttribute("aria-label","\u79FB\u9664 "+d.name),_.onclick=()=>{!d.saved&&!window.confirm("\u6B64\u8BB0\u5F55\u5C1A\u672A\u5BFC\u51FA\uFF0C\u79FB\u9664\u540E\u5C06\u65E0\u6CD5\u6062\u590D\u3002\u786E\u5B9A\u79FB\u9664\uFF1F")||(P===d&&ki(ks[n]||ks.squat),Qo?.forget(d),$o.delete(g),f.remove(),td(d.video),G("empty").hidden=!!$o.size)},$o.set(g,d),f.append(g,_),G("clips").prepend(f),G("empty").hidden=!0,ki(d),zi("\u5DF2\u590D\u523B "+e.length+" \u5E27\uFF0C\u68C0\u6D4B\u5230\u4EBA\u4F53 "+e.filter(p=>p.p).length+" \u5E27"),d}var Qt=null,Bi=null,ed=!1,fc=G("upload");function td(i){i&&(i.pause(),i.src.startsWith("blob:")&&URL.revokeObjectURL(i.src),i.removeAttribute("src"),i.load(),i.remove())}function Hr(i){for(let e of On("#upload input,#upload select,#choose,#sample,#examples button"))e.disabled=i;G("run").disabled=i||!Qt?.ready,G("progress").hidden=!i,Qt&&(Qt.v.controls=!i),Xe("run",i?"\u8BC6\u522B\u4E2D\u2026":"\u5F00\u59CB\u8BC6\u522B")}function rg(){if(Bi?.abort(),Bi=null,Qt){let i=Qt.v;Qt=null,td(i)}fc.close(),ed&&Bn(!0),Qo?.resume(null)}function nd(){let i=G("activity").value,e=Cn.find(s=>s.id===(i==="backSquat"?"squat":i)),t=Lc(i).find(s=>s.id===G("gear").value),n=t?" "+t.contacts+t.motion+" \u5178\u578B\u808C\u7FA4 \xB7 "+t.target+"\u3002":"";Xe("templateHint",e?(e.demo?"":e.mode==="hold"?"\u5B9E\u9A8C\u8BA1\u65F6 \xB7 ":"\u5B9E\u9A8C\u8BA1\u6B21 \xB7 ")+e.hint+n:"\u81EA\u7531\u56DE\u653E\u53EA\u663E\u793A\u819D\u89D2\uFF0C\u4E0D\u8BA1\u6B21\u3002")}function id(i){let e=G("activity").value,t=Lc(e),n=G("gear");if(n.replaceChildren(),G("gearField").hidden=!t.length||e==="backSquat",e!=="backSquat"){let s=gt("option","\u672A\u6307\u5B9A \xB7 \u4EC5\u7528\u52A8\u4F5C\u6A21\u677F");s.value="",n.append(s)}for(let s of t){let r=gt("option",s.name+" \xB7 "+s.device);r.value=s.id,n.append(r)}n.value=e==="backSquat"?"backBar":t.some(s=>s.id===i)?i:"",nd()}function uc(i,e,t){if(P){ed=zs,Bn(!1),Xe("message",""),Xe("filename","\u4E5F\u53EF\u4EE5\u62D6\u5165 MP4 \u6216 WebM"),G("activity").value=e||(P.bar?"backSquat":P.exercise),id(t),G("start").value="0",G("end").value="",Xe("credit","");for(let n of On("#examples button"))n.classList.remove("on");Hr(!1),fc.showModal(),i&&Jo(null,i===!0?Vr[0]:i)}}function Jo(i,e){if(Bi)return;Qt&&td(Qt.v);let t=gt("video"),n=i?.name??e?.name??"\u6DF1\u8E72\u52A8\u753B \xB7 \u6D4B\u8BD5\u7247";Qt={v:t,name:n,example:e},Hr(!1),i?nd():(G("activity").value=e?.bar?"backSquat":e?.exercise||"squat",id()),Xe("credit",e?e.credit:"");for(let s of On("#examples button"))s.classList.toggle("on",s.textContent===n);Xe("message","\u6B63\u5728\u8BFB\u53D6\u89C6\u9891\u2026"),Xe("filename",n),t.muted=!0,t.playsInline=!0,t.preload="auto",t.controls=!0,t.onerror=()=>{Qt?.v===t&&(Qt.ready=!1,Hr(!1),Xe("message","\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u89E3\u7801\u6B64\u89C6\u9891\u3002\u8BF7\u8BD5\u7528 H.264 MP4 \u6216 WebM \u6587\u4EF6\u3002"))},t.onloadedmetadata=()=>{if(Qt?.v!==t)return;if(!t.videoWidth||!Number.isFinite(t.duration)||t.duration<=0){t.onerror();return}let s=Math.min(t.duration,e?.end??60);G("start").value=e?.start??0,G("end").value=+s.toFixed(5),G("start").max=G("end").max=t.duration,Qt.ready=!0,Hr(!1),Xe("filename",n+"\u3000"+t.duration.toFixed(2)+" s"),Xe("message",t.duration>60?"\u5DF2\u9009\u62E9\u524D 60 \u79D2\u3002\u53EF\u4FEE\u6539\u4E0B\u65B9\u8D77\u6B62\u65F6\u95F4\u3002":"")},G("preview").replaceChildren(t),t.src=i?URL.createObjectURL(i):"./assets/"+(e?.file||"sample.mp4")}async function Yb(){if(Bi||!Qt?.ready)return;let{v:i,name:e,example:t}=Qt,n=G("start").valueAsNumber,s=Math.min(G("end").valueAsNumber,i.duration),r=+G("fps").value,o=G("gear").value,a=G("activity").value==="backSquat",c=a?"squat":G("activity").value,l=i.videoWidth/i.videoHeight;if(!(n>=0&&s>n&&s-n<=60.000001&&s-n>=.3&&G("end").valueAsNumber<=i.duration+.001))return Xe("message","\u8BF7\u9009\u62E9\u89C6\u9891\u5185\u4E00\u6BB5 0.3 \u81F3 60 \u79D2\u7684\u7247\u6BB5\u3002");let h=new AbortController;Bi=h,Hr(!0);let u=d=>{G("progress").value=d,Xe("message",d?"\u6B63\u5728\u4F30\u8BA1\u4EBA\u4F53\u59FF\u6001\u3000"+Math.floor(d*100)+"%":"\u6B63\u5728\u672C\u673A\u52A0\u8F7D\u59FF\u6001\u8BC6\u522B\u6A21\u578B\u2026")};try{let{frames:d,apparatus:f}=await Jm(i,{start:n,end:s,fps:r,onProgress:u,signal:h.signal,equipment:!0,onEquipment:()=>Xe("message","\u6B63\u5728\u672C\u673A\u6838\u5BF9\u5668\u6750\u548C\u80A9\u90E8\u6746\u7EBF\u2026")});if(Bi!==h)return;let g=Qu({frames:d,name:e,exercise:c,aspect:l,fps:r,end:s,video:i,example:t,bar:a,gear:o,apparatus:f});i.onerror=i.onloadedmetadata=null,ed=!1,Qt=null,Bi=null,fc.close(),Qo?.resume(g)}catch(d){if(Bi!==h)return;console.error(d,d.cause),Bi=null,Hr(!1),Xe("message",d.message||"\u8BC6\u522B\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u89C6\u9891\u662F\u5426\u53EF\u64AD\u653E\u3001\u4EBA\u4F53\u662F\u5426\u5B8C\u6574\u5165\u955C\u3002")}}function Zb(){let i=["frame,time_s,knee_flexion_deg,landmark_visibility,VL_estimated_sEMG_trial_P95,VM_estimated_sEMG_trial_P95"];for(let[e,t]of P.frames.entries())i.push([e+1,t.t,P.stats.angle[e],P.stats.quality[e],xn.vl[e],xn.vm[e]].join(","));return"\uFEFF"+i.join(`\r
`)+`\r
`}function Zu(i){try{let e=i==="json",t=e?qd(P):i==="semg"?Zb():Yd(P),n=URL.createObjectURL(new Blob([t],{type:e?"application/json":"text/csv;charset=utf-8"})),s=gt("a");s.href=n,s.download="Motion-"+P.exercise+(i==="semg"?"-sEMG-estimate":"")+"-"+Date.now()+(e?".json":".csv"),document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),3e4),e&&(P.saved=!0),G("save").close()}catch(e){G("save").close(),zi(e.message)}}async function Kb(i){let e=i.target.files[0];if(i.target.value="",!!e)try{if(e.size>24*1024*1024)throw Error("\u8BB0\u5F55\u8FC7\u5927\uFF0C\u8BF7\u6253\u5F00\u672C\u8F6F\u4EF6\u5BFC\u51FA\u7684 JSON \u6587\u4EF6\u3002");let t=Jr(await e.text());if(t.frames.length<2)throw Error("\u81F3\u5C11\u9700\u8981\u4E24\u5E27\u59FF\u6001\u624D\u80FD\u56DE\u653E\u3002");Qu({...t,saved:!0})}catch(t){zi(t.name==="SyntaxError"?"\u65E0\u6CD5\u8BFB\u53D6\u52A8\u4F5C\u8BB0\u5F55\uFF0C\u8BF7\u68C0\u67E5 JSON \u6587\u4EF6\u3002":t.message)}}async function ju(i){if(!(Yu||!i)){if(i.clip)return ki(i.clip);Yu=!0;try{let e=gt("video");e.muted=!0,e.preload="auto",e.playsInline=!0;let t=new Promise((o,a)=>{e.onloadeddata=o,e.onerror=()=>a(new Error("\u771F\u4EBA\u7247\u6BB5\u65E0\u6CD5\u89E3\u7801")),e.src="./assets/"+i.file}),[n]=await Promise.all([fetch("./assets/"+i.exercise+"-record.json").then(o=>o.text()),t]);e.onloadeddata=e.onerror=null;let s=Jr(n),r=i.exercise==="squat"?await(await fetch("./assets/analysis.json")).json():null;Qu({...s,video:e,study:r,builtin:!0,bar:!!i.bar,example:i,end:e.duration})}catch(e){console.error(e),zi("\u771F\u4EBA\u793A\u4F8B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u901A\u8FC7\u5BFC\u5165\u89C6\u9891\u91CD\u65B0\u8BC6\u522B\u3002")}finally{Yu=!1}}}function cc(){G("landmarks").hidden=!P.study||G("overlay").hidden,Xe("density",P.density?"133 \u70B9":"33 \u70B9"),G("density").classList.toggle("on",!!P.density),G("face").hidden=!P.density,G("face").classList.toggle("on",!!P.face)}function jb(){let i=G("activity");for(let t of["reps","hold","stretching"]){let n=document.createElement("optgroup");n.label=t==="stretching"?"\u62C9\u4F38\u4E0E\u52A8\u6001\u6D3B\u52A8":t==="hold"?"\u5B9E\u9A8C \xB7 \u4FDD\u6301\u8BA1\u65F6":"\u5B9E\u9A8C \xB7 \u52A8\u4F5C\u8BA1\u6B21";for(let s of Cn.filter(r=>!r.demo&&(r.category==="stretching"?"stretching":r.mode)===t)){let r=gt("option",s.name+(t==="stretching"?s.mode==="hold"?" \xB7 \u8BA1\u65F6":" \xB7 \u8BA1\u6B21":""));r.value=s.id,n.append(r)}i.insertBefore(n,i.querySelector('[value="free"]'))}i.onchange=()=>id(),G("equipmentPreview").onclick=()=>{if(P.auto?.patches?.length){if(P.bar&&P.support)return zi("\u8BF7\u5148\u5173\u95ED\u80CC\u6760\u56FA\u5B9A\uFF0C\u518D\u6BD4\u8F83\u81EA\u52A8\u4FEE\u6B63\u3002");P.preview=!P.preview,G("equipmentPreview").setAttribute("aria-pressed",String(P.preview)),xg()}},G("gear").onchange=nd,G("solve").onclick=()=>{let t=Qe,n=zs;P.ik=P.ik?null:P.study.ik,P.stats=P.ik?P.ikStats:P.rawStats,P.sim=P.ik?aa(P.study,P.kg):null,P.support=P.bar=!0,P.rig=Bt.fromFrames(P.frames,P.param,!0,P.ik),ki(P),Nn(t),n&&Bn(!0)},G("density").onclick=()=>{P.density=!P.density,cc(),jo()},G("face").onclick=()=>{P.face=!P.face,cc(),jo()};for(let t of On("[data-kg]"))t.onclick=()=>{P.kg=+t.dataset.kg,P.sim=aa(P.study,P.kg),Ku("forces")};for(let t of hg)t.onclick=()=>ki(ks[t.dataset.id]);for(let t of cg)t.onclick=()=>hc(t.dataset.view);for(let t of On("#physique button"))t.onclick=()=>fg(t.dataset.physique);for(let t of On("[data-close]"))t.onclick=()=>G(t.dataset.close).close();G("support").onclick=()=>sg(),G("bar").onclick=()=>sg(!0),G("bones").onclick=()=>{Fn=!Fn,Ot=-1,ea(),dc()},G("reset").onclick=()=>hc(lg);for(let t of On("#mode button"))t.onclick=()=>Ku(t.id);G("scrub").oninput=t=>Nn(+t.target.value),G("prev").onclick=()=>Nn(Qe-1),G("next").onclick=()=>Nn(Qe+1),G("peak").onclick=()=>Nn(lc),G("play").onclick=()=>{!zs&&Qe===mi()&&Nn(0),Bn(!zs)},G("speed").onchange=t=>{qt()&&(qt().playbackRate=+t.target.value)};function e(t){let n=G("graph").getBoundingClientRect();Nn((t.clientX-n.left)/n.width*mi())}G("graph").onpointerdown=t=>{G("graph").setPointerCapture(t.pointerId),e(t)},G("graph").onpointermove=t=>{G("graph").hasPointerCapture(t.pointerId)&&e(t)},new ResizeObserver(mg).observe(G("graph")),document.addEventListener("keydown",t=>{document.querySelector("dialog[open]")||["INPUT","SELECT","TEXTAREA"].includes(t.target.tagName)||(t.code==="Space"&&t.target.tagName!=="BUTTON"&&(G("play").click(),t.preventDefault()),(t.code==="ArrowLeft"||t.code==="ArrowRight")&&(Nn(Qe+(t.code==="ArrowLeft"?-1:1)),t.preventDefault()))}),G("help").onclick=()=>G("about").showModal(),G("showRaw").onclick=()=>{let t=G("screen").hidden=!G("screen").hidden;Xe("showRaw",t?"\u663E\u793A\u539F\u7247":"\u9690\u85CF\u539F\u7247"),jo()},G("overlayBtn").onclick=()=>{let t=G("overlay").hidden=!G("overlay").hidden;Xe("overlayBtn",t?"\u663E\u793A\u5173\u952E\u70B9":"\u9690\u85CF\u5173\u952E\u70B9"),cc(),jo()};for(let t of Vr){let n=gt("button",t.name,"liveClip");t.btn=n,n.prepend(gt("i")),n.onclick=()=>ju(t),G("realList").append(n);let s=gt("button",t.name);s.onclick=()=>Jo(null,t),G("examples").append(s);let r=gt("a",t.name);r.href=t.url,r.target="_blank",r.rel="noopener noreferrer",G("credits").append(r," \xB7 "+t.credit,gt("br"))}G("import").onclick=()=>uc(!1),G("tryVideo").onclick=()=>uc(!0),G("choose").onclick=()=>G("file").click(),G("sample").onclick=()=>Jo(),G("file").onchange=t=>{t.target.files[0]&&Jo(t.target.files[0]),t.target.value=""},G("drop").ondragover=t=>{t.preventDefault(),G("drop").classList.add("active")},G("drop").ondragleave=()=>G("drop").classList.remove("active"),G("drop").ondrop=t=>{t.preventDefault(),G("drop").classList.remove("active"),t.dataTransfer.files[0]&&Jo(t.dataTransfer.files[0])},G("run").onclick=Yb,G("cancel").onclick=rg,fc.oncancel=t=>{t.preventDefault(),rg()},G("export").onclick=()=>{qt()&&Bn(!1),G("still").hidden=!qt()||G("screen").hidden||Lt,G("semgCSV").hidden=!xn,G("json").hidden=!P.record,Xe("saveText",P.ik?"CSV \u542B\u6A21\u578B\u5173\u8282\u89D2\u3001\u5047\u8BBE\u8D1F\u91CD\u548C 92 \u4E2A\u5355\u5143\u7684\u4F30\u8BA1\u62C9\u529B\u3002\u529B\u77E9\u6B8B\u5DEE\u8D85 1 N\xB7m \u7684\u5E27\u7559\u7A7A\u3002JSON \u53EA\u4FDD\u7559\u539F\u59CB 33 \u70B9\u8BB0\u5F55\u3002":P.record?"JSON \u53EF\u91CD\u65B0\u6253\u5F00\u4E09\u7EF4\u52A8\u4F5C\uFF0C\u6587\u4EF6\u5305\u542B\u5173\u952E\u70B9\u548C\u6587\u4EF6\u540D\uFF0C\u4E0D\u5305\u542B\u89C6\u9891\u3002CSV \u9002\u5408\u505A\u6570\u503C\u5206\u6790\u3002":P.sim?"\u5BFC\u51FA\u5173\u8282\u89D2\u5EA6\u3001\u9636\u6BB5\u53CA\u4E5D\u4E2A\u7B49\u6548\u808C\u8089\u5355\u5143\u7684\u62C9\u529B\uFF08N\uFF09\u3002":"\u5BFC\u51FA\u6559\u5B66\u793A\u8303\u7684\u5408\u6210\u5173\u952E\u70B9\u3001\u89D2\u5EA6\u53CA\u52A8\u4F5C\u9636\u6BB5\u3002"),xn&&G("saveText").append(" \u76F8\u5BF9\u808C\u7535\u4F30\u8BA1\u5355\u72EC\u5BFC\u51FA\uFF0C\u6309\u5404\u6B21\u8BAD\u7EC3\u8BD5\u9A8C\u7684 P95 \u5F52\u4E00\uFF0C\u5DE6\u53F3\u540C\u503C\uFF0C\u975E\u672C\u4EBA\u5B9E\u6D4B\u3002"),Lt&&qt()&&!G("screen").hidden&&G("saveText").append(" \u5982\u9700\u5BFC\u51FA\u539F\u7247\u5BF9\u7167\u56FE\uFF0C\u8BF7\u5148\u5207\u56DE\u201C\u4F5C\u7528\u201D\u6A21\u5F0F\u3002"),G("save").showModal()},G("still").onclick=async()=>{G("still").disabled=!0;try{let t=P.support?P.bar?"\u53CC\u8DB3\u56FA\u5B9A\uFF0C\u53CC\u817F\u5BF9\u79F0\uFF0C\u80CC\u6760\u63E1\u59FF\u7531\u6A21\u578B\u8865\u5168":P.exercise==="squat"?"\u53CC\u8DB3\u56FA\u5B9A\uFF0C\u53CC\u817F\u5BF9\u79F0":"\u4E0B\u80A2\u4E3A\u7AD9\u59FF\u8865\u5168\uFF0C\u906E\u6321\u4FA7\u53EF\u80FD\u7531\u5BF9\u4FA7\u8FD1\u4F3C":"\u672A\u542F\u7528\u652F\u6491\u7EA6\u675F",n=Bt.physique==="female"?"\u5973\u6027\u6559\u5B66\u4F53\u578B":"\u7537\u6027\u6559\u5B66\u4F53\u578B",s=await hf(P,Qe,Bt.capture,!G("overlay").hidden,n+" \xB7 "+t),r=gt("a"),o=URL.createObjectURL(s);r.download="Motion-"+P.exercise+"-"+Bt.physique+"-"+Qe+"-compare.png",r.href=o,document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(o),3e4)}catch(t){zi(t.message)}finally{G("still").disabled=!1,G("save").close()}},G("json").onclick=()=>Zu("json"),G("csv").onclick=()=>Zu("csv"),G("semgCSV").onclick=()=>Zu("semg"),G("reopen").onclick=()=>G("openJSON").click(),G("openJSON").onchange=Kb}async function Jb(){let i=async c=>(await fetch("./assets/"+c+".json")).json(),[e,t,n,s]=await Promise.all([Um(G("vis"),pg,()=>dg(null)),i("squat"),i("squat-rig"),i("forces")]);Bt=e,ag=s,Vr=await i("examples").catch(()=>[]),ks.squat={exercise:"squat",sim:t,frames:t.time.map(c=>({t:c})),rig:n,fps:60,stats:{angle:t.knee,phases:["\u7AD9\u7ACB","\u4E0B\u8E72","\u8E72\u5E95","\u8D77\u7ACB"],phase:t.knee.map((c,l)=>c<10?0:c>97?2:l<t.mid?1:3),quality:t.time.map(()=>null),reps:t.time.map((c,l)=>l>t.mid&&t.knee[l]<10?1:0)}};for(let c of["curl","raise"]){let l=Rm(c);ks[c]={exercise:c,frames:l,stats:Yt(l,c),rig:Bt.fromFrames(l),fps:30}}Qo=jd({currentClip:()=>P,pause:()=>Bn(!1),entries:()=>[...$o.values()].reverse(),demos:()=>Vr,openImport:uc,async inspect(c,l){if(c.demo){if(await ju(c.demo),!c.demo.clip||P!==c.demo.clip)return;P.ik&&G("solve").click()}else ki(c);Nn(l)}}),jb(),ki(ks.squat),G("loading").hidden=!0,requestAnimationFrame(gg);let r=new URLSearchParams(location.search),o=r.get("demo"),a=r.get("import");if(r.get("physique")==="female"&&fg("female"),r.get("compare")==="1")Qo.open();else if(a==="backSquat"||Cn.some(c=>c.id===a))uc(!1,a,r.get("gear"));else if(o){let c=Vr.find(l=>l.exercise===o);await ju(c),c?.clip===P&&r.get("review")==="1"&&!G("checkClip").hidden&&G("checkClip").click()}}Jb().catch(i=>{console.error(i),Xe("loading","\u65E0\u6CD5\u542F\u52A8\u4E09\u7EF4\u573A\u666F\u3002\u8BF7\u7528 Start.cmd \u6253\u5F00\uFF0C\u786E\u8BA4\u6D4F\u89C8\u5668\u652F\u6301 WebGL 2\u3002")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
