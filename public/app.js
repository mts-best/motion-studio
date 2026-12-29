var Yo=["\u8C03\u6574","\u4FDD\u6301"],ss={quadStretch:{mode:"hold",ids:[23,25,27],phases:Yo},hamstringStretch:{mode:"hold",ids:[11,23,25],phases:Yo},shoulderStretch:{mode:"hold",ids:[11,13,15],phases:Yo},childPose:{mode:"hold",ids:[11,23,25],phases:Yo},legSwing:{mode:"reps",ids:[23,25,27],rest:80,target:118,phases:["\u51C6\u5907","\u524D\u6446","\u524D\u6446\u9AD8\u70B9","\u540E\u6446"]}};function is(i,e,t){return{name:i,role:"\u76EE\u6807",cells:e.flatMap(n=>[n,n+1]),note:t}}function Ur(i,e,t,n){return{title:i,joint:e,muscles:t,tips:n,experimental:!0,category:"stretching"}}var Zu=is("\u8158\u7EF3\u808C\u7FA4",[276,278,280,282],"\u5927\u817F\u540E\u4FA7\u7684\u89C2\u5BDF\u533A\u57DF\uFF0C\u989C\u8272\u4E0D\u8868\u793A\u5F20\u529B\u3002"),km=is("\u9AC2\u8170\u808C",[252,254],"\u89C2\u5BDF\u5927\u817F\u76F8\u5BF9\u8EAF\u5E72\u8FD0\u52A8\uFF0C\u65E0\u6CD5\u76F4\u63A5\u6D4B\u91CF\u4F38\u5C55\u7A0B\u5EA6\u3002"),ju={quadStretch:Ur("\u7AD9\u59FF\u80A1\u56DB\u5934\u808C\u62C9\u4F38","\u819D\u5173\u8282\u5C48\u66F2",[is("\u80A1\u5E7F\u808C\u7FA4",[260,262,264,342,344],"\u5927\u817F\u524D\u4FA7\u793A\u610F\uFF0C\u6309\u540C\u4FA7\u5C48\u819D\u548C\u624B\u8155\u4F4D\u7F6E\u8BA1\u65F6\u3002"),is("\u80A1\u76F4\u808C",[258,340],"\u8DE8\u8FC7\u9ACB\u548C\u819D\u7684\u808C\u8089\uFF0C\u5C48\u819D\u89D2\u4E0D\u80FD\u6362\u7B97\u6210\u62C9\u529B\u3002")],["\u4FA7\u9762\u4FDD\u7559\u540C\u4FA7\u80A9\u3001\u9ACB\u3001\u819D\u3001\u8E1D\u548C\u624B\u8155\u3002","\u89C2\u5BDF\u7AD9\u59FF\u5C48\u819D\u3001\u624B\u9760\u8FD1\u8E1D\u90E8\u7684\u65F6\u95F4\uFF0C\u4E0D\u80FD\u9A8C\u8BC1\u63E1\u6301\u3002"]),hamstringStretch:Ur("\u4EF0\u5367\u5355\u817F\u62AC\u9AD8\u4FDD\u6301","\u9ACB\u5173\u8282\u5C48\u66F2",[Zu],["\u4FA7\u9762\u4FDD\u7559\u5E73\u8EBA\u7684\u8EAF\u5E72\u548C\u53CC\u817F\uFF0C\u533A\u5206\u91CD\u590D\u62AC\u817F\u3002","\u8BB0\u5F55\u4F38\u819D\u62AC\u9AD8\u7684\u53EF\u89C1\u65F6\u6BB5\uFF0C\u65E0\u6CD5\u5224\u65AD\u662F\u5426\u501F\u52A9\u5916\u529B\u3002"]),shoulderStretch:Ur("\u6A2A\u8DE8\u80F8\u524D\u80A9\u540E\u4FA7\u62C9\u4F38","\u8098\u5173\u8282\u5939\u89D2",[is("\u4E09\u89D2\u808C\u540E\u675F",[184],"\u89C2\u5BDF\u4E0A\u81C2\u8DE8\u8FC7\u80F8\u524D\u7684\u59FF\u52BF\uFF0C\u4E0D\u80FD\u4ECE\u8098\u89D2\u786E\u5B9A\u80A9\u90E8\u53D7\u529B\u3002")],["\u6B63\u9762\u4FDD\u7559\u53CC\u80A9\u4E0E\u6A2A\u8DE8\u80F8\u524D\u4E00\u4FA7\u7684\u8098\u8155\u3002","\u6309\u6A2A\u8DE8\u80A9\u7EBF\u7684\u624B\u81C2\u8BA1\u65F6\uFF0C\u53E6\u4E00\u624B\u662F\u5426\u65BD\u529B\u9700\u53E6\u884C\u786E\u8BA4\u3002"]),childPose:Ur("\u5A74\u513F\u5F0F\u4FDD\u6301","\u9ACB\u5173\u8282\u5C48\u66F2",[is("\u80CC\u9614\u808C",[138,372],"\u6807\u793A\u8EAF\u5E72\u4E24\u4FA7\u7684\u89C2\u5BDF\u533A\u57DF\u3002"),is("\u7AD6\u810A\u808C",[158],"\u8EAF\u5E72\u5C48\u66F2\u793A\u610F\uFF0C\u4E0D\u80FD\u6D4B\u91CF\u5404\u6BB5\u810A\u67F1\u89D2\u5EA6\u3002")],["\u4ECE\u4FA7\u9762\u62CD\u5168\u8EAF\u5E72\u3001\u5C48\u819D\u8DEA\u5750\u548C\u5411\u524D\u4F38\u51FA\u7684\u53CC\u624B\u3002","\u4EC5\u8BB0\u5F55\u524D\u4F38\u624B\u81C2\u7684\u8DEA\u5750\u4FEF\u8EAB\u53D8\u5F0F\uFF0C\u4E0D\u63A8\u65AD\u652F\u6491\u538B\u529B\u3002"]),legSwing:Ur("\u6276\u7269\u5355\u817F\u524D\u540E\u6446\u52A8","\u5927\u817F\u524D\u6446\u89D2\uFF08\u5782\u76F4\u4E3A 90\xB0\uFF09",[Zu,km],["\u659C\u4FA7\u9762\u62CD\u6E05\u53CC\u9ACB\u548C\u6D3B\u52A8\u817F\uFF0C\u624B\u90E8\u652F\u6491\u9700\u81EA\u884C\u786E\u8BA4\u3002","\u89C2\u5BDF\u540C\u817F\u5411\u524D\u6446\u52A8\uFF0C\u89D2\u5EA6\u5927\u4E8E 90\xB0 \u8868\u793A\u524D\u6446\u3002","\u524D\u6446\u9AD8\u70B9\u4EC5\u7528\u4E8E\u5206\u6BB5\u3002","\u540C\u817F\u8D8A\u8FC7\u76F4\u7ACB\u4F4D\u7F6E\u6446\u5411\u540E\u65B9\u624D\u8BA1\u4E00\u6B21\u3002"])},lc=["","\u5DE6","\u53F3","\u53CC\u4FA7"],Fr=i=>+i.toFixed(4),ln=(i,e)=>[i.x-e.x,i.y-e.y,i.z-e.z],ns=i=>Math.hypot(...i),Oi=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2],ks=i=>{let e=ns(i);return e>=.025?i.map(t=>t/e):null};function ac(i,e,t){let n=ks(ln(i,e)),s=ks(ln(t,e));return n&&s?Math.acos(Math.max(-1,Math.min(1,Oi(n,s))))*180/Math.PI:null}function Bs(i,e){let t=1,n=[];for(let s of e){let r=i?.w?.[s],o=i?.p?.[s];if(!r||![r.x,r.y,r.z].every(Number.isFinite)||i.p&&!o||(t=Math.min(t,r.visibility??o?.visibility??0,o?.visibility??1),!Number.isFinite(t)||t<.45))return null;n.push(r)}return{p:n,quality:t}}function zm(i,e,t,n,s){let r=Bs(i,[19+e,31+e]);if(!i.p||!r)return null;let o=(f,g)=>Math.hypot(f.x-g.x,f.y-g.y),[a,c,l,h,u]=[23,25,27,19,31].map(f=>i.p[f+e]),d=o(a,c)+o(c,l);return o(t,n)<.29*s&&o(h,u)<.29*d?r.quality:null}function Ju(i,e,t){let n=1-t,s=e==="shoulderStretch"?[11+t,11+n,13+t,15+t]:[11+t,23+t,25+t,27+t,...["quadStretch","childPose"].includes(e)?[15+t]:[]],r=Bs(i,s);if(!r)return null;let{p:o,quality:a}=r,c=(x,v)=>({angle:+x.toFixed(1),quality:a,ok:v});if(e==="shoulderStretch"){let[x,v,I,D]=o,G=ln(v,x),F=ns(G),B=ac(x,I,D);if(F<.1||B==null)return null;let H=ln(D,x),j=ks(H);if(!j)return null;let k=ln(I,x),z=ln(D,I),K=ge=>Oi(ge,G)/(F*ns(ge)),te=K(k)>.6&&K(z)>.6&&Oi(H,G)>F**2&&Oi(k,z)>0,me=B>=130&&Oi(k,G)>.35*F**2&&K(H)>.6,[ve,Te,ye,Z]=s.map(ge=>i.p?.[ge]?.x),Q=Math.abs(Te-ve),de=Math.abs(i.p?.[s[1]]?.y-i.p?.[s[0]]?.y),Ee=B>=130&&Q>de&&(ye-ve)/(Te-ve)>.5&&(Z-ve)/(Te-ve)>1&&(Z-ye)/(Te-ve)>0&&Oi(k,G)>0&&K(z)>.6;return c(B,Math.abs(G[1])<.45*F&&Math.abs(j[1])<.53&&Oi(H,G)>.85*F**2&&(me||te||Ee))}let[l,h,u,d,f]=o,g=ks(ln(l,h)),_=ks(ln(u,h)),m=ac(h,u,d);if(!g||!_||m==null)return null;let p=180-ac(l,h,u),M=ns(ln(u,h))+ns(ln(d,u));if(e==="quadStretch"){let x=180-m,I=ns(ln(f,d))<.29*M?a:zm(i,t,f,d,M),D=c(x,g[1]<-.8&&_[1]>.67&&x>=95&&d.y<u.y&&I!=null);return D.ok&&(D.quality=Math.min(a,I)),D}if(e==="hamstringStretch"){let x=Bs(i,[23+n])?.p[0]??h,v=Bs(i,[27+n])?.p[0],I=Bs(i,[25+n])?.p[0],D=v?v.y>=x.y-.28*M:I&&I.y>=x.y-.3*M;return c(p,Math.abs(g[1])<.42&&m>=145&&_[1]<-.7&&p>=48&&D)}if(e==="childPose"){let x=ks(ln(f,l));return x?c(p,Math.abs(g[1])<.66&&p>=105&&m<=80&&u.y>=h.y&&ns(ln(h,d))<.54*M&&Oi(g,x)>.45&&f.y>=l.y-.12*M):null}let b=Bs(i,[23,24]);if(!b)return null;let[y,,A]=ln(...b.p),E=Math.hypot(y,A);if(E<.07||g[1]>-.78||m<130||Math.abs(_[0]*y+_[2]*A)>.48*E)return null;let w=(_[0]*A-_[2]*y)/E,R=90+Math.atan2(w,_[1])*180/Math.PI;return!Number.isFinite(R)||R<0?null:{angle:+R.toFixed(1),quality:Math.min(a,b.quality),ok:!0}}var cc=(i,e)=>(e(i[0])?1:0)|(e(i[1])?2:0);function $u(i,e,t,n){i.visibleSide.push(lc[cc(e,Boolean)]),i.angle.push(t?.angle??null),i.quality.push(Fr(t?.quality??0)),i.phase.push(n)}function Qu(i){let e=i.slice(1).map((n,s)=>n?.t-i[s]?.t).filter(n=>n>0&&Number.isFinite(n)).sort((n,s)=>n-s),t=e[Math.floor((e.length-1)/2)];return e.length<2?.32:Math.min(.32,1.6*t)}function Vm(i,e,t){let n=[0,0],s=[0,0],r={left:[],right:[]},o=Qu(i);t.seconds=[],t.continuous=[],t.holdSide=[],e!=="childPose"&&(t.sideSeconds=r);let a=0,c=0;for(let l=0;l<i.length;++l){let h=[0,1].map(m=>Ju(i[l],e,m)),d=Number.isFinite(i[l]?.t)?cc(h,m=>m?.ok):0,f=i[l]?.t-i[l-1]?.t,g=f>0&&f<=o?d&c:0;g&&(a+=f);for(let m of[0,1]){let p=g&1<<m?f:0;n[m]+=p,s[m]=p?s[m]+p:0}let _=h.filter(m=>m&&(!d||m.ok)).sort((m,p)=>p.quality-m.quality)[0];$u(t,h,_,d?1:0),t.holdSide.push(lc[d]),t.seconds.push(Fr(a)),t.continuous.push(Fr(Math.max(...s))),r.left.push(Fr(n[0])),r.right.push(Fr(n[1])),c=d}return t}function Ku(){let i=0,e=!1,t=null,n=0,s=0,r=!1,{target:o,rest:a}=ss.legSwing;return(c,l,h)=>{if((!c||!Number.isFinite(l)||!h)&&(e=!1,t=null),!c||!Number.isFinite(l))return{count:i,phase:0};let u=c.angle,d=!1;return u<=a?(d=t!=null&&s>=2&&l-t>=.28,d&&i++,t=null,e=!0):u<=102&&(t!=null&&(r=!0),e=!0),t==null&&e&&u>102&&(t=l,e=!1,r=!1,n=s=0),t==null?{count:i,phase:0,completed:d}:(r&&u>102&&(t=l,n=s=0,r=e=!1),n=Math.max(n,u),u>=o&&s++,{count:i,phase:u<n-6?3:n>=o?2:1})}}function Hm(i,e){let t=[Ku(),Ku()],n=Qu(i);e.reps=[],e.legs=[[],[]],e.swingSide=[];for(let s=0;s<i.length;++s){let r=i[s]?.t,o=r-i[s-1]?.t,a=[0,1].map(f=>Ju(i[s],"legSwing",f)),c=a.map(f=>f?Math.abs(f.angle-90):-1),l=c.every(f=>f>=24),h=t.map((f,g)=>f(l?null:a[g],r,o>0&&o<=n)),u=cc(h,f=>f.phase>0||f.completed),d=u===1?0:u===2?1:+(c[1]>c[0]);$u(e,a,a[d],h[d].phase),e.swingSide.push(lc[u]);for(let f of[0,1])e.legs[f].push(h[f].count);e.reps.push(h[0].count+h[1].count)}return e}function ed(i,e){if(!Object.hasOwn(ss,e))throw new RangeError("\u672A\u77E5\u62C9\u4F38\u52A8\u4F5C");let{mode:t,phases:n}=ss[e],s={angle:[],quality:[],phase:[],phases:n.slice(),visibleSide:[]};return t==="hold"?Vm(i,e,s):Hm(i,s)}var Rn=[{id:"squat",name:"\u6DF1\u8E72",aliases:["\u5F92\u624B\u6DF1\u8E72","\u6760\u94C3\u80CC\u8E72","\u676F\u5F0F\u6DF1\u8E72","squat"],catalogIds:["Bodyweight_Squat","Barbell_Squat","Goblet_Squat"],hint:"\u5173\u8282\u4FA7\u9762\u6E05\u6670\uFF0C\u5B8C\u6574\u62CD\u5230\u811A\u548C\u9ACB\u3002\u6760\u94C3\u80CC\u8E72\u53EF\u5728\u4E0B\u62C9\u6846\u5355\u72EC\u9009\u62E9\u3002",demo:!0,emg:!0,mode:"reps"},{id:"curl",name:"\u5F2F\u4E3E",aliases:["\u54D1\u94C3\u5F2F\u4E3E","\u6760\u94C3\u5F2F\u4E3E","biceps curl"],catalogIds:["Dumbbell_Bicep_Curl","Barbell_Curl"],hint:"\u53CC\u81C2\u540C\u6B65\uFF0C\u753B\u9762\u4FDD\u7559\u80A9\u3001\u8098\u548C\u624B\u8155\u3002",demo:!0,emg:!1,mode:"reps"},{id:"raise",name:"\u4FA7\u5E73\u4E3E",aliases:["\u54D1\u94C3\u4FA7\u5E73\u4E3E","lateral raise"],catalogIds:["Side_Lateral_Raise"],hint:"\u6B63\u9762\u62CD\u6444\uFF0C\u53CC\u81C2\u540C\u65F6\u62AC\u8D77\u548C\u653E\u4E0B\u3002",demo:!0,emg:!1,mode:"reps"},{id:"pushup",name:"\u4FEF\u5367\u6491",aliases:["\u6807\u51C6\u4FEF\u5367\u6491","push-up","pushup"],catalogIds:["Pushups"],hint:"\u5EFA\u8BAE\u4FA7\u9762\u62CD\u6444\uFF0C\u4ECE\u76F4\u81C2\u5F00\u59CB\uFF0C\u5C48\u8098\u518D\u4F38\u76F4\u3002",demo:!1,emg:!1,mode:"reps"},{id:"tyson",name:"\u6CF0\u68EE\u4FEF\u5367\u6491",aliases:["\u8FC8\u514B\xB7\u6CF0\u68EE\u4FEF\u5367\u6491","Mike Tyson push-up"],catalogIds:[],hint:"\u4FA7\u9762\u62CD\u5230\u80A9\u3001\u8098\u3001\u8155\u3001\u9ACB\u3001\u819D\u3002\u4ECE\u5C48\u9ACB\u540E\u5750\u5F00\u59CB\uFF0C\u524D\u79FB\u5C48\u8098\u518D\u56DE\u5230\u540E\u5750\u3002",demo:!1,emg:!1,mode:"reps"},{id:"climber",name:"\u767B\u5C71\u8DD1",aliases:["\u767B\u5C71\u8005","mountain climbers"],catalogIds:["Mountain_Climbers"],hint:"\u4FA7\u9762\u6216\u659C\u4FA7\u9762\u62CD\u6444\u5168\u8EAB\u3002\u5355\u817F\u63D0\u819D\u518D\u4F38\u56DE\u8BB0\u4E00\u6B21\uFF0C\u5DE6\u53F3\u5206\u5F00\u7D2F\u8BA1\u3002",demo:!1,emg:!1,mode:"reps"},{id:"bridge",name:"\u81C0\u6865",aliases:["\u4EF0\u5367\u81C0\u6865","glute bridge"],catalogIds:["Butt_Lift_Bridge","Barbell_Glute_Bridge"],hint:"\u4FA7\u9762\u62CD\u5230\u80A9\u3001\u9ACB\u3001\u819D\u3002\u9ACB\u90E8\u4ECE\u4F4E\u4F4D\u62AC\u8D77\u518D\u56DE\u843D\u3002",demo:!1,emg:!1,mode:"reps"},{id:"crunch",name:"\u5377\u8179",aliases:["\u4EF0\u5367\u5377\u8179","crunches"],catalogIds:["Crunches"],hint:"\u4FA7\u9762\u62CD\u6444\uFF0C\u5148\u5728\u5E73\u8EBA\u8D77\u59CB\u4F4D\u505C\u7559\u534A\u79D2\u3002\u663E\u793A\u80A9\u9ACB\u819D\u5939\u89D2\u76F8\u5BF9\u8D77\u59CB\u7684\u53D8\u5316\u3002",demo:!1,emg:!1,mode:"reps"},{id:"deadlift",name:"\u786C\u62C9",aliases:["\u6760\u94C3\u786C\u62C9","deadlift"],catalogIds:["Barbell_Deadlift"],hint:"\u4FA7\u9762\u5168\u8EAB\uFF0C\u6309\u7AD9\u7ACB\u3001\u5C48\u9ACB\u3001\u518D\u7AD9\u7ACB\u8BA1\u6B21\u3002\u4ECE\u5730\u9762\u5F00\u59CB\u7684\u9996\u6B21\u8D77\u8EAB\u4E0D\u5355\u72EC\u8BA1\u6570\u3002",demo:!1,emg:!1,mode:"reps"},{id:"barRow",name:"\u4FEF\u8EAB\u6760\u94C3\u5212\u8239",aliases:["\u6760\u94C3\u5212\u8239","bent over barbell row"],catalogIds:["Bent_Over_Barbell_Row"],hint:"\u659C\u4FA7\u9762\u62CD\u6444\u3002\u4ECE\u53CC\u81C2\u4E0B\u5782\u5F00\u59CB\uFF0C\u4EE5\u5C48\u8098\u548C\u56DE\u843D\u4E3A\u4E00\u8F6E\u3002",demo:!1,emg:!1,mode:"reps"},{id:"oneRow",name:"\u5355\u81C2\u54D1\u94C3\u5212\u8239",aliases:["\u54D1\u94C3\u5212\u8239","one arm dumbbell row"],catalogIds:["One-Arm_Dumbbell_Row"],hint:"\u53EA\u62CD\u4E00\u4FA7\u7684\u5B8C\u6574\u4E00\u7EC4\u3002\u6309\u6709\u6548\u5E27\u5185\u5C48\u8098\u5E45\u5EA6\u9009\u5B9A\u6D3B\u52A8\u81C2\uFF0C\u4E0D\u8981\u4E2D\u9014\u6362\u624B\u3002",demo:!1,emg:!1,mode:"reps"},{id:"pullup",name:"\u5F15\u4F53\u5411\u4E0A",aliases:["\u6B63\u63E1\u5F15\u4F53","pull-up","pullup"],catalogIds:["Pullups"],hint:"\u4FDD\u7559\u53CC\u81C2\u5168\u7A0B\uFF0C\u76F4\u81C2\u60AC\u5782\u5230\u5C48\u8098\u518D\u8FD4\u56DE\u3002\u53EA\u6309\u8098\u89D2\u8BA1\u6B21\uFF0C\u65E0\u6CD5\u786E\u8BA4\u8FC7\u6760\u3002",demo:!1,emg:!1,mode:"reps"},{id:"benchPress",name:"\u5367\u63A8",aliases:["\u6760\u94C3\u5367\u63A8","\u54D1\u94C3\u5367\u63A8","\u5E73\u677F\u5367\u63A8","bench press"],catalogIds:["Barbell_Bench_Press_-_Medium_Grip","Dumbbell_Bench_Press"],hint:"\u5E73\u51F3\u4FA7\u9762\u6216\u659C\u4FA7\u62CD\u5230\u80A9\u3001\u8098\u3001\u8155\u3002\u6760\u94C3\u6216\u53CC\u54D1\u94C3\u540C\u6B65\uFF0C\u76F4\u81C2\u5F00\u59CB\uFF0C\u4E0B\u653E\u5C48\u8098\u540E\u63A8\u56DE\u3002\u8098\u89D2\u65E0\u6CD5\u5224\u65AD\u89E6\u80F8\u3002",demo:!1,emg:!1,mode:"reps"},{id:"shoulderPress",name:"\u80A9\u4E0A\u63A8\u4E3E",aliases:["\u6760\u94C3\u63A8\u4E3E","\u54D1\u94C3\u63A8\u4E3E","\u7AD9\u59FF\u63A8\u4E3E","\u5750\u59FF\u63A8\u4E3E","\u63A8\u80A9","shoulder press","military press"],catalogIds:["Dumbbell_Shoulder_Press","Barbell_Shoulder_Press","Seated_Barbell_Military_Press","Standing_Military_Press","Seated_Dumbbell_Press","Standing_Dumbbell_Press"],hint:"\u6B63\u9762\u6216\u659C\u524D\u65B9\u62CD\u5230\u5934\u9876\u548C\u53CC\u8155\u3002\u5750\u59FF\u6216\u7AD9\u59FF\uFF0C\u6760\u94C3\u6216\u53CC\u54D1\u94C3\u4ECE\u5C48\u8098\u4F4E\u4F4D\u4E0A\u63A8\u518D\u56DE\u843D\u3002\u4EA4\u66FF\u63A8\u4E3E\u4E0D\u9002\u7528\u3002",demo:!1,emg:!1,mode:"reps"},{id:"latPulldown",name:"\u9AD8\u4F4D\u4E0B\u62C9",aliases:["\u5BBD\u63E1\u9AD8\u4F4D\u4E0B\u62C9","\u7A84\u63E1\u9AD8\u4F4D\u4E0B\u62C9","lat pulldown"],catalogIds:["Wide-Grip_Lat_Pulldown","Close-Grip_Front_Lat_Pulldown"],hint:"\u659C\u524D\u65B9\u62CD\u5230\u80A9\u3001\u8098\u3001\u8155\u3002\u53CC\u624B\u63E1\u7EF3\u7D22\u4E0B\u62C9\u6746\uFF0C\u4ECE\u4E0A\u65B9\u4F38\u81C2\u4F4D\u5C48\u8098\u4E0B\u62C9\u518D\u56DE\u4F4D\u3002\u65E0\u6CD5\u786E\u8BA4\u63E1\u8DDD\u548C\u6746\u7684\u4F4D\u7F6E\u3002",demo:!1,emg:!1,mode:"reps"},{id:"cableRow",name:"\u5750\u59FF\u7EF3\u7D22\u5212\u8239",aliases:["\u5750\u59FF\u5212\u8239","\u5750\u59FF\u62C9\u529B\u5668\u5212\u8239","seated cable row"],catalogIds:["Seated_Cable_Rows"],hint:"\u4FA7\u9762\u6216\u659C\u4FA7\u62CD\u5230\u80A9\u3001\u8098\u3001\u8155\u3002\u53CC\u624B\u4F7F\u7528\u5750\u59FF\u62C9\u529B\u5668\uFF0C\u5411\u524D\u4F38\u81C2\u3001\u5C48\u8098\u540E\u62C9\u3001\u518D\u4F38\u56DE\u3002\u4E0E\u4FEF\u8EAB\u6760\u94C3\u5212\u8239\u5206\u5F00\u8BB0\u5F55\u3002",demo:!1,emg:!1,mode:"reps"},{id:"legExtension",name:"\u5750\u59FF\u817F\u5C48\u4F38",aliases:["\u817F\u5C48\u4F38","\u5668\u68B0\u817F\u5C48\u4F38","\u5750\u59FF\u4F38\u819D","leg extension"],catalogIds:["Leg_Extensions"],hint:"\u4FA7\u9762\u62CD\u5230\u9ACB\u3001\u819D\u3001\u8E1D\u3002\u5750\u59FF\u4F7F\u7528\u817F\u5C48\u4F38\u673A\uFF0C\u4ECE\u5C48\u819D\u4F4E\u4F4D\u53CC\u817F\u540C\u6B65\u4F38\u819D\u518D\u56DE\u843D\u3002\u5355\u817F\u4EA4\u66FF\u4E0D\u9002\u7528\u3002",demo:!1,emg:!1,mode:"reps"},{id:"legCurl",name:"\u817F\u5F2F\u4E3E",aliases:["\u5750\u59FF\u817F\u5F2F\u4E3E","\u4FEF\u5367\u817F\u5F2F\u4E3E","leg curl"],catalogIds:["Seated_Leg_Curl","Lying_Leg_Curls"],hint:"\u4FA7\u9762\u62CD\u5230\u9ACB\u3001\u819D\u3001\u8E1D\u3002\u7528\u5750\u59FF\u6216\u4FEF\u5367\u817F\u5F2F\u4E3E\u673A\uFF0C\u53CC\u817F\u4ECE\u63A5\u8FD1\u4F38\u76F4\u5F00\u59CB\u5C48\u819D\u518D\u4F38\u56DE\u3002\u7AD9\u59FF\u5355\u817F\u4E0D\u9002\u7528\u3002",demo:!1,emg:!1,mode:"reps"},{id:"dip",name:"\u53CC\u6760\u81C2\u5C48\u4F38",aliases:["\u81C2\u5C48\u4F38","parallel bar dip","dips"],catalogIds:["Parallel_Bar_Dip","Dips_-_Chest_Version","Dips_-_Triceps_Version"],hint:"\u4ECE\u4FA7\u9762\u62CD\u6E05\u80A9\u3001\u8098\u3001\u8155\u548C\u9ACB\u3002\u53CC\u624B\u6491\u6760\uFF0C\u4F38\u81C2\u652F\u6491\u540E\u5C48\u8098\u4E0B\u6C89\uFF0C\u518D\u56DE\u5230\u652F\u6491\u4F4D\u3002\u4E0D\u80FD\u786E\u8BA4\u624B\u90E8\u53D7\u529B\u3002",demo:!1,emg:!1,mode:"reps"},{id:"jumpingJack",name:"\u5F00\u5408\u8DF3",aliases:["\u5F00\u5408\u8FD0\u52A8","\u8DF3\u8DC3\u5F00\u5408","jumping jack","jumping jacks"],catalogIds:["Jumping_Jacks"],hint:"\u6B63\u9762\u62CD\u5230\u53CC\u8098\u548C\u53CC\u8E1D\u3002\u5E76\u811A\u5782\u81C2\u5F00\u59CB\uFF0C\u5206\u817F\u65F6\u53CC\u81C2\u540C\u6B65\u62AC\u9AD8\uFF0C\u518D\u5E76\u811A\u843D\u81C2\u3002\u53EA\u770B\u5F00\u5408\uFF0C\u4E0D\u5224\u65AD\u817E\u7A7A\u3002",demo:!1,emg:!1,mode:"reps"},{id:"lyingLegRaise",name:"\u4EF0\u5367\u4E3E\u817F",aliases:["\u4EF0\u5367\u62AC\u817F","\u5E73\u51F3\u4E3E\u817F","lying leg raise","flat bench lying leg raise"],catalogIds:["Flat_Bench_Lying_Leg_Raise"],hint:"\u4FA7\u9762\u5E73\u62CD\uFF0C\u8EAF\u5E72\u5E73\u8EBA\uFF0C\u80A9\u3001\u9ACB\u3001\u819D\u3001\u8E1D\u6301\u7EED\u5165\u955C\u3002\u53CC\u817F\u4ECE\u4F4E\u4F4D\u540C\u65F6\u62AC\u8D77\uFF0C\u518D\u56DE\u5230\u4F4E\u4F4D\u3002\u7AD9\u59FF\u548C\u60AC\u5782\u4E0D\u9002\u7528\u3002",demo:!1,emg:!1,mode:"reps"},{id:"legPress",name:"\u817F\u4E3E\u673A",aliases:["\u817F\u4E3E","leg press","narrow stance leg press"],catalogIds:["Leg_Press","Narrow_Stance_Leg_Press"],hint:"\u4FA7\u9762\u62CD\u6E05\u9ACB\u3001\u819D\u3001\u8E1D\u3002\u5750\u59FF\u6216\u659C\u8EBA\u8E6C\u677F\uFF0C\u4ECE\u53CC\u817F\u63A5\u8FD1\u4F38\u5C55\u5F00\u59CB\uFF0C\u5C48\u819D\u540E\u518D\u8E6C\u56DE\u3002\u4E0D\u4F30\u8BA1\u5668\u68B0\u8D1F\u91CD\u3002",demo:!1,emg:!1,mode:"reps"},{id:"hipThrust",name:"\u6760\u94C3\u81C0\u63A8",aliases:["\u81C0\u63A8","\u8D1F\u91CD\u81C0\u63A8","hip thrust","barbell hip thrust"],catalogIds:["Barbell_Hip_Thrust"],hint:"\u4FA7\u9762\u62CD\u6E05\u80A9\u3001\u9ACB\u3001\u819D\u3002\u4E0A\u80CC\u9760\u51F3\uFF0C\u4ECE\u9ACB\u4F4E\u4F4D\u62AC\u81F3\u8EAF\u5E72\u548C\u5927\u817F\u63A5\u8FD1\u4E00\u7EBF\uFF0C\u518D\u4E0B\u653E\u3002\u4E0D\u9A8C\u8BC1\u6760\u94C3\u63A5\u89E6\u70B9\u3002",demo:!1,emg:!1,mode:"reps"},{id:"pushdown",name:"\u7EF3\u7D22\u4E0B\u538B",aliases:["\u4E0B\u538B","triceps pushdown","triceps pushdown rope attachment","reverse grip triceps pushdown"],catalogIds:["Triceps_Pushdown","Triceps_Pushdown_-_Rope_Attachment","Triceps_Pushdown_-_V-Bar_Attachment","Reverse_Grip_Triceps_Pushdown"],hint:"\u4FA7\u9762\u62CD\u6E05\u80A9\u3001\u8098\u3001\u8155\uFF0C\u53CC\u81C2\u540C\u6B65\u3002\u4E0A\u81C2\u9760\u8FD1\u8EAF\u5E72\uFF0C\u4ECE\u5C48\u8098\u4F4D\u4E0B\u538B\u81F3\u4F38\u81C2\u518D\u56DE\u4F4D\u3002\u4E0D\u533A\u5206\u7EF3\u5934\u548C\u76F4\u6746\u3002",demo:!1,emg:!1,mode:"reps"},{id:"plank",name:"\u5E73\u677F\u652F\u6491",aliases:["\u524D\u81C2\u5E73\u677F","plank"],catalogIds:["Plank"],hint:"\u6B63\u4FA7\u9762\u5E73\u62CD\u5168\u8EAB\uFF0C\u6309\u80A9\u9ACB\u8E1D\u8FD1\u76F4\u7EBF\u4E14\u63A5\u8FD1\u6C34\u5E73\u7684\u53EF\u89C1\u65F6\u95F4\u7D2F\u8BA1\u3002",demo:!1,emg:!1,mode:"hold"},{id:"wallSit",name:"\u9760\u5899\u9759\u8E72",aliases:["\u9759\u8E72","wall sit"],catalogIds:[],hint:"\u4FA7\u9762\u5E73\u62CD\uFF0C\u6309\u5C48\u819D\u3001\u8EAF\u5E72\u548C\u5927\u817F\u65B9\u5411\u4F30\u8BA1\u4FDD\u6301\u65F6\u957F\uFF0C\u65E0\u6CD5\u786E\u8BA4\u63A5\u89E6\u5899\u9762\u3002",demo:!1,emg:!1,mode:"hold"},{id:"quadStretch",name:"\u7AD9\u59FF\u80A1\u56DB\u5934\u808C\u62C9\u4F38",aliases:["\u7AD9\u59FF\u5927\u817F\u524D\u4FA7\u62C9\u4F38","\u7AD9\u7ACB\u62C9\u811A\u80CC","standing quad stretch","standing quadriceps stretch"],catalogIds:[],hint:"\u4FA7\u9762\u6216\u659C\u4FA7\u9762\u62CD\u5230\u80A9\u3001\u9ACB\u3001\u819D\u3001\u8E1D\u548C\u540C\u4FA7\u624B\u8155\u3002\u6309\u76F4\u7ACB\u5C48\u819D\u3001\u540C\u4FA7\u624B\u9760\u8FD1\u8E1D\u90E8\u8BA1\u65F6\uFF0C\u6392\u9664\u4FA7\u5367\u4E0E\u811A\u642D\u51F3\u53D8\u5F0F\u3002",demo:!1,emg:!1,mode:"hold",category:"stretching",equipment:"body only"},{id:"hamstringStretch",name:"\u4EF0\u5367\u5355\u817F\u62AC\u9AD8\u4FDD\u6301",aliases:["\u4EF0\u5367\u5927\u817F\u540E\u4FA7\u62C9\u4F38","\u4EF0\u5367\u8158\u7EF3\u808C\u62C9\u4F38","\u4EF0\u5367\u76F4\u817F\u62AC\u9AD8\u4FDD\u6301","leg-up hamstring stretch","supine hamstring stretch"],catalogIds:["Leg-Up_Hamstring_Stretch"],hint:"\u4FA7\u9762\u62CD\u5230\u80A9\u3001\u9ACB\u53CA\u53CC\u817F\u3002\u6309\u4EF0\u5367\u4E00\u817F\u4F38\u819D\u5411\u4E0A\u3001\u53E6\u4E00\u811A\u4F4E\u4F4D\u7684\u59FF\u52BF\u8BA1\u65F6\u3002\u6392\u9664\u91CD\u590D\u62AC\u817F\u3001\u5750\u59FF\u524D\u5C48\u53CA\u53CC\u817F\u62AC\u9AD8\u3002",demo:!1,emg:!1,mode:"hold",category:"stretching",equipment:"body only"},{id:"shoulderStretch",name:"\u6A2A\u8DE8\u80F8\u524D\u80A9\u540E\u4FA7\u62C9\u4F38",aliases:["\u6A2A\u81C2\u62C9\u80A9","\u80A9\u540E\u4FA7\u62C9\u4F38","\u80A9\u90E8\u6A2A\u62C9","cross-body shoulder stretch","cross-arm stretch"],catalogIds:["Shoulder_Stretch"],hint:"\u6B63\u9762\u62CD\u6E05\u53CC\u80A9\u548C\u6A2A\u8FC7\u80F8\u524D\u4E00\u4FA7\u7684\u8098\u3001\u8155\u3002\u6309\u624B\u81C2\u8DE8\u5411\u5BF9\u4FA7\u80A9\u7684\u59FF\u52BF\u8BA1\u65F6\uFF0C\u6392\u9664\u80F8\u524D\u62B1\u81C2\u4E0E\u666E\u901A\u524D\u5E73\u4E3E\u3002",demo:!1,emg:!1,mode:"hold",category:"stretching",equipment:"body only"},{id:"childPose",name:"\u5A74\u513F\u5F0F\u4FDD\u6301",aliases:["\u5A74\u513F\u5F0F","\u8DEA\u59FF\u524D\u4F38","child's pose","child pose","balasana"],catalogIds:["Childs_Pose"],hint:"\u4FA7\u9762\u62CD\u5168\u80A9\u3001\u9ACB\u3001\u819D\u3001\u8E1D\u548C\u524D\u4F38\u7684\u624B\u8155\u3002\u6309\u8DEA\u5750\u540E\u79FB\u3001\u8EAF\u5E72\u524D\u4FEF\u548C\u624B\u81C2\u524D\u4F38\u8BA1\u65F6\uFF0C\u6392\u9664\u56DB\u70B9\u8DEA\u59FF\u4E0E\u53CC\u81C2\u540E\u653E\u53D8\u5F0F\u3002",demo:!1,emg:!1,mode:"hold",category:"stretching",equipment:"body only"},{id:"legSwing",name:"\u6276\u7269\u5355\u817F\u524D\u540E\u6446\u52A8",aliases:["\u524D\u540E\u6446\u817F","\u6276\u7269\u6446\u817F","\u5355\u817F\u524D\u540E\u6446","front leg swings","front leg raises","forward and backward leg swing"],catalogIds:["Front_Leg_Raises"],hint:"\u659C\u4FA7\u9762\u62CD\u5230\u53CC\u9ACB\u3001\u53CC\u819D\u3001\u53CC\u8E1D\u548C\u8EAF\u5E72\u3002\u5355\u817F\u4ECE\u8FD1\u76F4\u7ACB\u6216\u540E\u6446\u4F4D\u524D\u6446\u518D\u6446\u81F3\u8EAB\u540E\u8BB0\u4E00\u6B21\u3002\u6392\u9664\u4FA7\u6446\u3001\u539F\u5730\u62AC\u819D\u548C\u524D\u8E22\uFF0C\u753B\u9762\u4E0D\u80FD\u786E\u8BA4\u624B\u662F\u5426\u6276\u7A33\u3002",demo:!1,emg:!1,mode:"reps",category:"stretching",equipment:"body only"}];var Wm={chest:["\u80F8\u5927\u808C",[142,144,146,364,366],"\u89C2\u5BDF\u4E0A\u81C2\u4E0E\u8EAF\u5E72\u7684\u76F8\u5BF9\u8FD0\u52A8\u3002"],tri:["\u80B1\u4E09\u5934\u808C",[202,204,206],"\u8098\u5173\u8282\u4F38\u5C55\u76F8\u5173\u808C\u7FA4\u3002"],front:["\u4E09\u89D2\u808C\u524D\u675F",[180],"\u53C2\u4E0E\u80A9\u90E8\u8FD0\u52A8\u3002"],lateral:["\u4E09\u89D2\u808C\u4E2D\u675F",[182],"\u53C2\u4E0E\u4E0A\u81C2\u5916\u5C55\u3002"],serratus:["\u524D\u952F\u808C",[140],"\u53C2\u4E0E\u80A9\u80DB\u9AA8\u7684\u63A7\u5236\u3002"],abs:["\u8179\u76F4\u808C",[128],"\u89C2\u5BDF\u8EAF\u5E72\u5C48\u66F2\u6216\u4FDD\u6301\u3002"],oblique:["\u8179\u659C\u808C",[130,132,368,378],"\u53C2\u4E0E\u8EAF\u5E72\u7684\u65CB\u8F6C\u4E0E\u7A33\u5B9A\u3002"],flex:["\u9AC2\u8170\u808C",[252,254],"\u89C2\u5BDF\u5927\u817F\u9760\u8FD1\u8EAF\u5E72\u7684\u9636\u6BB5\u3002"],glutes:["\u81C0\u5927\u808C",[240,350],"\u53C2\u4E0E\u9ACB\u5173\u8282\u4F38\u5C55\u3002"],medius:["\u81C0\u4E2D\u808C",[242,346],"\u53C2\u4E0E\u9ACB\u5916\u5C55\u548C\u9AA8\u76C6\u63A7\u5236\u3002"],adductors:["\u5927\u6536\u808C",[270],"\u53C2\u4E0E\u9ACB\u5185\u6536\u3002"],ham:["\u8158\u7EF3\u808C\u7FA4",[276,280,282],"\u53C2\u4E0E\u4F38\u9ACB\u548C\u5C48\u819D\u3002"],kneeFlexors:["\u8158\u7EF3\u808C\u7FA4",[276,278,280,282],"\u53C2\u4E0E\u5C48\u819D\u3002"],rectus:["\u80A1\u76F4\u808C",[258,340],"\u53C2\u4E0E\u819D\u5173\u8282\u4F38\u5C55\u3002"],quad:["\u80A1\u5E7F\u808C\u7FA4",[260,262,264,342,344],"\u53C2\u4E0E\u819D\u5173\u8282\u4F38\u5C55\u3002"],spine:["\u7AD6\u810A\u808C",[158],"\u53C2\u4E0E\u8EAF\u5E72\u7684\u59FF\u6001\u7EF4\u6301\u3002"],lats:["\u80CC\u9614\u808C",[138,372],"\u53C2\u4E0E\u80A9\u5173\u8282\u4F38\u5C55\u548C\u5185\u6536\u3002"],traps:["\u659C\u65B9\u808C\u4E2D\u675F\u4E0E\u83F1\u5F62\u808C",[150,154,356,360],"\u53C2\u4E0E\u80A9\u80DB\u9AA8\u5411\u540E\u8FD0\u52A8\u3002"],rear:["\u4E09\u89D2\u808C\u540E\u675F",[184],"\u53C2\u4E0E\u4E0A\u81C2\u5411\u540E\u8FD0\u52A8\u3002"],biceps:["\u80B1\u4E8C\u5934\u808C\u4E0E\u80B1\u808C",[194,196,200],"\u53C2\u4E0E\u5C48\u8098\u3002"]};function Ct(i,e,t){return[i,e,t].flatMap((n,s)=>n.map(r=>{let[o,a,c]=Wm[r];return{name:o,role:["\u4E3B\u529B","\u534F\u540C","\u7A33\u5B9A"][s],note:c,cells:a.flatMap(l=>[l,l+1])}}))}var Fn=[11,13,15],zs=[11,23,25],Zo=[23,25,27],td=Ct(["chest","tri"],["front","serratus"],["abs"]),hc=Ct(["lats","traps"],["biceps","rear"],["spine"]),Xm=["\u652F\u6491","\u4E0B\u653E","\u4F4E\u70B9","\u63A8\u8D77"],nd=["\u4E0B\u5782","\u62C9\u8D77","\u9AD8\u70B9","\u56DE\u843D"],id=["\u8C03\u6574","\u4FDD\u6301"],qm={pushup:[Fn,30,70,Xm,"\u8098\u5173\u8282\u5C48\u66F2",td],tyson:[Fn,33,68,["\u540E\u5750","\u524D\u79FB\u5C48\u8098","\u4F4E\u70B9","\u56DE\u63A8"],"\u8098\u5173\u8282\u5C48\u66F2",td],climber:[zs,31,58,["\u652F\u6491","\u6536\u819D","\u63D0\u819D\u9AD8\u70B9","\u4F38\u56DE"],"\u8F83\u5927\u4FA7\u5C48\u9ACB\u89D2",Ct(["flex"],["abs","oblique"],["serratus"])],bridge:[zs,143,158,["\u4F4E\u4F4D","\u62AC\u9ACB","\u9AD8\u70B9","\u56DE\u843D"],"\u80A9\u9ACB\u819D\u5939\u89D2",Ct(["glutes"],["ham"],["abs"])],crunch:[zs,6,14,["\u5E73\u8EBA","\u5377\u8D77","\u9AD8\u70B9","\u56DE\u843D"],"\u76F8\u5BF9\u5C48\u9ACB\u53D8\u5316",Ct(["abs"],["oblique"],[])],deadlift:[zs,25,56,["\u7AD9\u7ACB","\u5C48\u9ACB","\u4F4E\u70B9","\u4F38\u9ACB"],"\u9ACB\u5173\u8282\u5C48\u66F2",Ct(["glutes","ham"],["quad"],["spine"])],barRow:[Fn,36,69,nd,"\u8098\u5173\u8282\u5C48\u66F2",hc],oneRow:[Fn,36,69,nd,"\u6D3B\u52A8\u81C2\u5C48\u8098",hc],pullup:[Fn,32,83,["\u60AC\u5782","\u4E0A\u62C9","\u9AD8\u70B9","\u4E0B\u964D"],"\u8098\u5173\u8282\u5C48\u66F2",Ct(["lats"],["biceps","traps"],["abs"])],benchPress:[Fn,30,68,["\u4E0A\u4F4D","\u4E0B\u653E","\u4F4E\u70B9","\u63A8\u56DE"],"\u8098\u5173\u8282\u5C48\u66F2",Ct(["chest","tri"],["front"],["traps"])],shoulderPress:[Fn,115,150,["\u4F4E\u4F4D","\u4E0A\u63A8","\u9AD8\u70B9","\u56DE\u843D"],"\u80A9\u8098\u8155\u5939\u89D2",Ct(["front","lateral","tri"],["serratus"],["abs"])],latPulldown:[Fn,38,75,["\u4E0A\u4F4D","\u4E0B\u62C9","\u4F4E\u70B9","\u4F38\u56DE"],"\u8098\u5173\u8282\u5C48\u66F2",Ct(["lats"],["biceps","traps"],["abs"])],cableRow:[Fn,35,70,["\u524D\u4F38","\u540E\u62C9","\u8FD1\u7AEF","\u4F38\u56DE"],"\u8098\u5173\u8282\u5C48\u66F2",hc],legExtension:[Zo,115,150,["\u5C48\u819D","\u4F38\u819D","\u9AD8\u70B9","\u56DE\u843D"],"\u9ACB\u819D\u8E1D\u5939\u89D2",Ct(["quad","rectus"],[],[])],legCurl:[Zo,32,65,["\u4F38\u817F","\u5C48\u819D","\u5C48\u819D\u5CF0\u503C","\u4F38\u56DE"],"\u819D\u5173\u8282\u5C48\u66F2",Ct(["kneeFlexors"],[],[])],dip:[Fn,34,68,["\u652F\u6491","\u4E0B\u6C89","\u4F4E\u70B9","\u6491\u8D77"],"\u8098\u5173\u8282\u5C48\u66F2",Ct(["tri","chest"],["front"],["serratus"])],jumpingJack:[[23,11,13],38,108,["\u5E76\u811A","\u6253\u5F00","\u6253\u5F00\u9AD8\u70B9","\u5408\u62E2"],"\u53CC\u4FA7\u4E0A\u81C2\u62AC\u8D77\u89D2\u5747\u503C",Ct(["lateral","medius"],["adductors","quad"],["abs"])],lyingLegRaise:[zs,30,58,["\u4F4E\u4F4D","\u62AC\u817F","\u9AD8\u70B9","\u4E0B\u653E"],"\u9ACB\u5173\u8282\u5C48\u66F2",Ct(["flex"],["rectus"],["abs","oblique"])],legPress:[Zo,36,72,["\u4F38\u817F","\u5C48\u819D","\u4F4E\u70B9","\u8E6C\u56DE"],"\u819D\u5173\u8282\u5C48\u66F2",Ct(["quad","glutes"],["rectus","ham"],[])],hipThrust:[zs,136,156,["\u4F4E\u4F4D","\u62AC\u9ACB","\u9AD8\u70B9","\u4E0B\u653E"],"\u80A9\u9ACB\u819D\u5939\u89D2",Ct(["glutes"],["ham"],["abs","medius"])],pushdown:[Fn,119,150,["\u5C48\u8098","\u4E0B\u538B","\u4F38\u81C2","\u56DE\u4F4D"],"\u80A9\u8098\u8155\u5939\u89D2",Ct(["tri"],[],["abs"])],plank:[[11,23,27],null,null,id,"\u80A9\u9ACB\u8E1D\u5939\u89D2",Ct([],["serratus"],["abs","oblique","glutes"])],wallSit:[Zo,null,null,id,"\u819D\u5173\u8282\u5C48\u66F2",Ct(["quad"],["glutes"],["abs"])]},Vs={...ss},uc={...ju};for(let[i,[e,t,n,s,r,o]]of Object.entries(qm)){let{name:a,hint:c,mode:l}=Rn.find(u=>u.id===i);Vs[i]={ids:e,rest:t,target:n,phases:s,mode:l};let h=s.map(u=>u+" \xB7 "+c);uc[i]={title:a,joint:r,muscles:o,tips:h,experimental:!0}}function sd(i){return["raise","bridge","plank","shoulderPress","legExtension","jumpingJack","hipThrust","pushdown"].includes(i)}function rd(i){let e=i.map(t=>{let n=t.filter(Boolean).map(s=>s.angle).sort((s,r)=>s-r);return n.length<Math.max(4,.5*t.length)?-1:n[Math.floor((n.length-1)*.95)]-n[Math.floor((n.length-1)*.05)]});return e.every(t=>t<10)?-1:e[0]>=e[1]?0:1}function Or(i,e,t,n){let s=i?.w?.[e+n],r=i?.w?.[t+n];if(!s||!r||[e,t].some(c=>Math.min(i.w[c+n]?.visibility??0,i.p?.[c+n]?.visibility??1)<.45))return null;let o=Math.hypot(s.x-r.x,s.z-r.z),a=Math.abs(s.y-r.y);return Math.hypot(o,a)>.025?Math.atan2(a,o)*180/Math.PI:null}var dc={dip:(i,e)=>Or(i,11,23,e)>=35&&i.w[15+e].y>i.w[11+e].y,pushdown:(i,e)=>i.w[13+e].y>i.w[11+e].y,lyingLegRaise:(i,e)=>{let t=Or(i,11,23,e);return t!=null&&t<=30},hipThrust:(i,e)=>{let t=Or(i,11,23,e);return t!=null&&t<=65},legPress:(i,e)=>{let[t,n,s]=[23,25,27].map(o=>i.w[o+e]),r=(o,a)=>Math.hypot(o.x-a.x,o.y-a.y,o.z-a.z);return s.y-t.y<=.35*(r(t,n)+r(n,s))}};function fc(i,e,t){let n=e.map((r,o)=>r.map((a,c)=>a&&dc[t](i[c],o)?a:null)),s=r=>r.reduce((o,a)=>o+(a?.quality||0),0);return s(n[0])>=s(n[1])?n[0]:n[1]}function od(i,e,t){if(!e||!t)return null;let[n,s]=[i.w[27],i.w[28]];if(!n||!s)return null;let r=Math.min(e.quality,t.quality,n.visibility,s.visibility,i.p?.[27]?.visibility??1,i.p?.[28]?.visibility??1),o=Math.abs(i.w[11].x-i.w[12].x),a=Math.abs(n.x-s.x)/o;if(!(r>=.45&&o>.1&&Number.isFinite(a))||n.y<=i.w[23].y||s.y<=i.w[24].y)return null;let{rest:c,target:l}=Vs.jumpingJack;return{angle:(e.angle+t.angle)/2,quality:r,closed:a<=1.05&&Math.max(e.angle,t.angle)<=c,open:a>=1.35&&Math.min(e.angle,t.angle)>=l}}function ad(i,e,t,n){if(!n)return null;let s=e==="plank",r=Or(i,11,s?27:23,t),o=s?0:Or(i,23,25,t);if(r==null||o==null)return null;let a=s?r<=25&&n.angle>=153:r>=60&&o<=30&&n.angle>=65&&n.angle<=115;return{...n,ok:a}}function ld(i,e,t){let n=0,s=0;i.seconds=[],i.continuous=[];for(let r=0;r<t.length;r++){let o=e[r]?.ok===!0;i.phase[r]=o?1:0;let a=t[r]-t[r-1];o&&e[r-1]?.ok===!0&&a>0&&a<=.32?(n+=a,s+=a):s=0,i.seconds.push(+n.toFixed(4)),i.continuous.push(+s.toFixed(4))}return i}function cn(i,e,t,n){return{name:i,cells:e.flatMap(s=>[s,s+1]),role:t,note:n}}var kr={squat:{title:"\u81EA\u91CD\u6DF1\u8E72",joint:"\u819D\u5173\u8282\u5C48\u66F2",muscles:[cn("\u80A1\u5E7F\u808C\u7FA4",[260,342,262,344,264],"\u4E3B\u529B","\u4E0B\u8E72\u65F6\u63A7\u5236\u5C48\u819D\u901F\u5EA6\uFF0C\u8D77\u7ACB\u65F6\u4F38\u819D\u3002"),cn("\u81C0\u5927\u808C",[240,350],"\u4E3B\u529B","\u8D77\u7ACB\u65F6\u4F38\u9ACB\uFF0C\u5E26\u52A8\u9AA8\u76C6\u548C\u8EAF\u5E72\u4E0A\u5347\u3002"),cn("\u80A1\u76F4\u808C",[258,340],"\u534F\u540C","\u8DE8\u8FC7\u9ACB\u548C\u819D\u4E24\u5173\u8282\uFF0C\u53C2\u4E0E\u4F38\u819D\u3002"),cn("\u5927\u6536\u808C",[270],"\u534F\u540C","\u9ACB\u90E8\u5F2F\u66F2\u65F6\uFF0C\u540E\u90E8\u808C\u675F\u53EF\u534F\u52A9\u4F38\u9ACB\u3002"),cn("\u81C0\u4E2D\u808C",[242,346],"\u7A33\u5B9A","\u534F\u52A9\u63A7\u5236\u9AA8\u76C6\u4FA7\u503E\u548C\u80A1\u9AA8\u65B9\u5411\u3002"),cn("\u7AD6\u810A\u808C",[158],"\u7A33\u5B9A","\u8EAF\u5E72\u524D\u503E\u65F6\u534F\u52A9\u63A7\u5236\u810A\u67F1\u59FF\u52BF\u3002")],tips:["\u53CC\u811A\u81EA\u7136\u5206\u5F00\uFF0C\u811A\u638C\u8E29\u7A33\uFF0C\u8EAF\u5E72\u4FDD\u6301\u7A33\u5B9A\u3002","\u9ACB\u548C\u819D\u4E00\u8D77\u5F2F\u66F2\uFF0C\u81C0\u90E8\u5411\u540E\u4E0B\u65B9\u79FB\u52A8\u3002","\u5728\u80FD\u63A7\u5236\u7684\u6DF1\u5EA6\u505C\u7A33\uFF0C\u819D\u76D6\u4E0E\u811A\u5C16\u65B9\u5411\u4E00\u81F4\u3002","\u811A\u638C\u63A8\u5730\uFF0C\u4F38\u9ACB\u4F38\u819D\uFF0C\u8BA9\u80A9\u548C\u9ACB\u4E00\u8D77\u4E0A\u5347\u3002"]},curl:{title:"\u53CC\u81C2\u5F2F\u4E3E",joint:"\u8098\u5173\u8282\u5C48\u66F2",muscles:[cn("\u80B1\u4E8C\u5934\u808C",[194,196],"\u4E3B\u529B","\u5C48\u8098\u5E76\u5E2E\u52A9\u524D\u81C2\u65CB\u540E\uFF0C\u4F7F\u638C\u5FC3\u671D\u4E0A\u3002"),cn("\u80B1\u808C",[200],"\u4E3B\u529B","\u4F4D\u4E8E\u80B1\u4E8C\u5934\u808C\u6DF1\u9762\uFF0C\u5F2F\u66F2\u8098\u5173\u8282\u3002"),cn("\u80B1\u6861\u808C",[210],"\u534F\u540C","\u8FD9\u6761\u524D\u81C2\u808C\u8089\u4E5F\u53C2\u4E0E\u5C48\u8098\u3002")],tips:["\u4E0A\u81C2\u81EA\u7136\u5782\u5728\u8EAB\u4FA7\uFF0C\u638C\u5FC3\u671D\u524D\uFF0C\u624B\u8155\u4FDD\u6301\u4E2D\u7ACB\u3002","\u4E0A\u81C2\u9760\u8FD1\u8EAB\u4FA7\uFF0C\u5F2F\u66F2\u53CC\u8098\uFF0C\u5E26\u52A8\u524D\u81C2\u5411\u4E0A\u3002","\u4FDD\u6301\u8EAF\u5E72\u7A33\u5B9A\uFF0C\u68C0\u67E5\u8098\u90E8\u6709\u6CA1\u6709\u660E\u663E\u524D\u79FB\u3002","\u63A7\u5236\u524D\u81C2\u7F13\u6162\u843D\u4E0B\uFF0C\u907F\u514D\u501F\u8EAB\u4F53\u6446\u52A8\u53CD\u5F39\u3002"]},raise:{title:"\u4FA7\u5E73\u4E3E",joint:"\u4E0A\u81C2\u62AC\u8D77\u89D2",muscles:[cn("\u4E09\u89D2\u808C\u4E2D\u675F",[182],"\u4E3B\u529B","\u5C06\u4E0A\u81C2\u5411\u8EAB\u4F53\u4E24\u4FA7\u62AC\u8D77\u3002"),cn("\u5188\u4E0A\u808C",[186],"\u534F\u540C","\u534F\u52A9\u5916\u5C55\u4E0A\u81C2\u5E76\u7A33\u5B9A\u80A9\u5173\u8282\u3002"),cn("\u524D\u952F\u808C",[140],"\u534F\u540C","\u4E0E\u659C\u65B9\u808C\u914D\u5408\uFF0C\u4F7F\u80A9\u80DB\u9AA8\u5411\u4E0A\u65CB\u8F6C\u3002"),cn("\u659C\u65B9\u808C\u4E0A\u3001\u4E0B\u675F",[178,370,376,382,152,362,374,380],"\u534F\u540C","\u62AC\u81C2\u65F6\u914D\u5408\u80A9\u80DB\u9AA8\u4E0A\u65CB\u3002"),cn("\u5176\u4F59\u80A9\u8896\u808C",[188,190,192],"\u7A33\u5B9A","\u5188\u4E0B\u808C\u3001\u5C0F\u5706\u808C\u548C\u80A9\u80DB\u4E0B\u808C\u5171\u540C\u7A33\u5B9A\u80B1\u9AA8\u5934\u3002")],tips:["\u53CC\u81C2\u81EA\u7136\u4E0B\u5782\uFF0C\u8098\u90E8\u5FAE\u5C48\uFF0C\u624B\u8155\u4E0E\u524D\u81C2\u5BF9\u9F50\u3002","\u8EAF\u5E72\u4FDD\u6301\u7A33\u5B9A\uFF0C\u53CC\u8098\u548C\u4E0A\u81C2\u4E00\u8D77\u5411\u4FA7\u65B9\u62AC\u8D77\u3002","\u5728\u8212\u9002\u8303\u56F4\u5185\u63A5\u8FD1\u80A9\u9AD8\uFF0C\u4FDD\u6301\u8098\u90E8\u5FAE\u5C48\u3002","\u6CBF\u539F\u8DEF\u5F84\u6162\u6162\u653E\u4E0B\u53CC\u81C2\uFF0C\u63A7\u5236\u4E0B\u843D\u901F\u5EA6\u3002"]},...uc,free:{title:"\u81EA\u7531\u52A8\u4F5C",joint:"\u819D\u5173\u8282\u5C48\u66F2",muscles:[],tips:Array(4).fill("\u81EA\u7531\u56DE\u653E\u53EA\u8DDF\u8E2A\u819D\u5C48\u66F2\u89D2\u3002\u9009\u62E9\u5BF9\u5E94\u52A8\u4F5C\u53EF\u67E5\u770B\u808C\u8089\u793A\u610F\u548C\u8BA1\u6B21\u3002")}},ei={squat:{ids:[23,25,27],rest:26,target:60,phases:["\u7AD9\u7ACB","\u4E0B\u8E72","\u8E72\u5E95","\u8D77\u7ACB"]},curl:{ids:[11,13,15],rest:34,target:75,phases:["\u51C6\u5907","\u5F2F\u4E3E","\u9876\u70B9","\u653E\u4E0B"]},raise:{ids:[23,11,13],rest:28,target:55,phases:["\u51C6\u5907","\u4FA7\u4E3E","\u9876\u70B9","\u653E\u4E0B"]},...Vs,free:{ids:[23,25,27],phases:Array(4).fill("\u81EA\u7531\u52A8\u4F5C")}},hd=(i,e,t)=>Math.max(e,Math.min(t,i)),ti={angle:null,quality:0},Ko=(i,e)=>[i.x-e.x,i.y-e.y,i.z-e.z];function Br(i,e,t,n){let s=e.map(_=>i?.w?.[_+t]);if(s.some(_=>!_||![_.x,_.y,_.z].every(Number.isFinite)))return null;let r=Math.min(...s.map((_,m)=>{let p=i.p?.[e[m]+t];return Math.min(p?.visibility??1,_.visibility??p?.visibility??0)}));if(!Number.isFinite(r)||r<.45)return null;let[o,a,c]=s,l=Ko(o,a),h=Ko(c,a),u=Math.hypot(...l),d=Math.hypot(...h);if(u<.025||d<.025)return null;let f=l[0]*h[0]+l[1]*h[1]+l[2]*h[2],g=Math.acos(hd(f/(u*d),-1,1))*180/Math.PI;return{angle:n?g:180-g,quality:Math.min(r,1)}}function cd(i,e,t){let n=Br(i,e,0,t),s=Br(i,e,1,t);if(!n&&!s)return ti;if(!n||!s){let a=n||s;return{angle:a.angle,quality:.72*a.quality}}let r=Math.abs(n.angle-s.angle);if(r>40){if(Math.abs(n.quality-s.quality)<.18)return ti;let a=n.quality>s.quality?n:s;return{angle:a.angle,quality:.65*a.quality}}let o=n.quality+s.quality;return{angle:(n.angle*n.quality+s.angle*s.quality)/o,quality:o/2*(1-Math.max(0,r-12)/80)}}function Ym(i,e,t){let[n,s,r]=[i[t-1],i[t],i[t+1]];if(![n,s,r].every(Number.isFinite)||e[t+1]-e[t-1]>.28)return s;let o=hd(s,Math.min(n,r),Math.max(n,r));return Math.abs(s-o)>18?o:s}function qt(i,e="free",t=null){if(Object.hasOwn(ss,e))return ed(i,e);Object.hasOwn(ei,e)||(e="free");let{ids:n,phases:s}=ei[e],r=i.map(l=>l?.t),o=sd(e),a=()=>[0,1].map(l=>i.map(h=>Br(h,n,l,o)));if(e==="jumpingJack"){let[l,h]=a(),u=i.map((d,f)=>od(d,l[f],h[f])||ti);return rs(u,r,ei[e],null,d=>u[d].closed,d=>u[d].open)}if(e==="lyingLegRaise"){let l=a(),h=l.map((g,_)=>g.map((m,p)=>{if(!m)return null;let M=i[p],b=Br(M,[23,25,27],_,!0);if(!b)return null;let[y,A,E]=[23,25,27].map(R=>M.w[R+_]),w=Math.hypot(...Ko(A,y))+Math.hypot(...Ko(E,A));return{angle:m.angle,quality:Math.min(m.quality,b.quality),raised:b.angle>=140&&y.y-E.y>=.3*w}})),u=fc(i,h,e).map(g=>g||ti),d=g=>l.every(_=>!_[g]||_[g].angle<=40),f=g=>l.every(_=>!_[g]||_[g].angle>=45)&&h.every(_=>!_[g]||_[g].raised);return rs(u,r,ei[e],null,d,f)}if(Object.hasOwn(dc,e)){let l=fc(i,a(),e).map(h=>h||ti);return rs(l,r,ei[e])}if(e==="climber"){let l=a().map(u=>rs(u.map(d=>d||ti),r,ei[e])),h={angle:[],quality:[],phase:[],reps:[],phases:s.slice(),legs:l.map(u=>u.reps)};for(let u=0;u<r.length;u++){let d=(l[1].angle[u]??-1)>(l[0].angle[u]??-1)?1:0;for(let f of["angle","quality","phase"])h[f].push(l[d][f][u]);h.reps.push(l[0].reps[u]+l[1].reps[u])}return h}if(ei[e].mode==="hold"){let l=i.map(h=>[0,1].map(u=>ad(h,e,u,Br(h,n,u,o))).filter(Boolean).sort((u,d)=>d.quality-u.quality)[0]||ti);return ld({angle:l.map(h=>h.angle==null?null:+h.angle.toFixed(1)),quality:l.map(h=>h.quality),phase:[],reps:[],phases:s.slice()},l,r)}if(e==="oneRow"){let l=a(),h=rd(l),u=i.map((d,f)=>l[h]?.[f]||ti);return{...rs(u,r,ei[e]),activeSide:["\u5DE6","\u53F3"][h]||""}}let c=i.map(l=>cd(l,n,o));if(e==="crunch"){let l=c.filter((u,d)=>u.angle!=null&&r[d]-r[0]<=.4).map(u=>u.angle).sort((u,d)=>u-d),h=l[Math.floor(l.length/2)];c=c.map(u=>u.angle==null||l.length<2?ti:{...u,angle:Math.max(0,u.angle-h)})}if(e==="tyson"){let l=i.map(h=>cd(h,[11,23,25],!1));return c=c.map((h,u)=>l[u].angle==null?ti:h),rs(c,r,ei[e],null,h=>l[h].angle>=45,h=>l[h].angle<45)}return rs(c,r,ei[e],t)}function rs(i,e,t,n=null,s=()=>!0,r=()=>!0){let{rest:o,target:a,phases:c}=t,l=i.map(x=>x.angle),h=i.map(x=>Math.round(x.quality*1e3)/1e3),u=n??l.map((x,v)=>x===null?null:Math.round(Ym(l,e,v)*10)/10),d=Array(i.length).fill(0),f=Array(i.length).fill(0),g={angle:u,phase:d,reps:f,quality:h,phases:c.slice()};if(a==null)return g;let _=!1,m=!1,p=0,M=0,b=-1/0,y=0,A=0,E=0,w=0;function R(x){if(!(!m||w<2)){for(let v=E;v>=0&&e[v]>=y&&u[v]>=A-5;v--)d[v]=2;for(let v=E+1;v<x&&u[v]>=A-5;v++)d[v]=2}}for(let x=0;x<u.length;++x){let v=u[x],I=e[x];(I-b>.32||I<=b||!Number.isFinite(I))&&(R(x),_=m=!1,M=0),v!==null&&Number.isFinite(I)&&(b=I,v<=o&&s(x)?(R(x),m&&_&&w>=2&&I-y>=.3&&p++,M=0,m=!1,_=!0):(m||v>=o+5)&&(m||(y=I,A=v,E=x,w=0,m=!0),v>A&&(A=v,E=x),v>=a&&r(x)&&w++,v<=A-8?M=3:A>=a&&(M===2||I-e[E]>=.07)?M=2:M=1)),d[x]=M,f[x]=p}return R(u.length),g}var ud={squat:{rest:26,target:60},curl:{rest:34,target:75},raise:{rest:28,target:55}},pc=Object.freeze([...Object.keys(ud),"pushup","tyson","climber","bridge","crunch","deadlift","barRow","oneRow","pullup","benchPress","shoulderPress","latPulldown","cableRow","legExtension","legCurl","dip","legPress","hipThrust","pushdown"]);function Zm(i,e,t){let n=i.map(o=>({t:o.t,p:o.p,w:o.w?.map((a,c)=>c%2===t?null:a)})),{angle:s,quality:r}=qt(n,e);return{side:t,angle:s,score:r.reduce((o,a)=>o+a,0),hips:e==="tyson"?qt(n,"deadlift").angle:null}}function Km(i,e){let t=i.angle.filter(Number.isFinite).sort((h,u)=>h-u);if(t.length<8)return null;let n=h=>t[Math.round((t.length-1)*h)],s=n(.1),r=n(.9),o=r-s,{rest:a,target:c}=ud[e]??Vs[e],l=c-a;return o<.8*l||r<c-.5*l||s>a+(e==="climber"?1.5:.6)*l?null:{low:s+.3*o,high:r-.3*o}}function jm(i,e,t){if(!t)return[];let{angle:n,hips:s,side:r}=e,o=[],a=-1,c=-1,l=0,h=0,u=-1/0;for(let d=0;d<i.length;d++){let f=i[d].t,g=n[d];if(f-u>.32&&(a=c=-1,l=h=0),!Number.isFinite(g)){l=h=0;continue}u=f;let _=g<=t.low&&(!s||s[d]>=45),m=g>=t.high&&(!s||Number.isFinite(s[d])&&s[d]<45);l=_?l+1:0,h=m?h+1:0,l>=2?(a>=0&&c>=0&&f-i[a].t>=.3&&o.push({side:r,peak:c,end:d}),a=d,c=-1):a>=0&&h>=2&&(c<0||g>n[c])&&(c=d)}return o}function Jm(i){let e=1/0,t=-1/0,n=0;for(let s of i.angle)Number.isFinite(s)&&(e=Math.min(e,s),t=Math.max(t,s),n++);return n>=2&&t-e<=3}function $m(i,e,t){let n=[0,1].map(c=>Zm(i,e,c));if(t.reps.at(-1)>0&&n.every(Jm))return{events:[],side:"\u53CC\u4FA7"};let s=n.map(c=>Km(c,e)),r=c=>jm(i,n[c],s[c]);if(e==="climber"){if(!s.every(Boolean))return null;let c=[r(0),r(1)].flat().filter(({side:h,peak:u})=>{let d=n[1-h].angle[u];return Number.isFinite(d)&&d<s[1-h].high}).sort((h,u)=>h.end-u.end);if(new Set(c.map(h=>h.side)).size<2)return null;let l=[];for(let h of c){let u=l.at(-1);u&&(u.end===h.end||u.side===h.side)||l.push(h)}return{events:l.map(h=>h.end),side:"\u53CC\u4FA7",skipped:c.length-l.length}}let o=e==="oneRow"?["\u5DE6","\u53F3"].indexOf(t.activeSide):n[0].score>=n[1].score?0:1;if(o<0)return null;let a=r(o).map(c=>c.end);return a.length>=2?{events:a,side:["\u5DE6","\u53F3"][o]}:null}function dd(i,e,t=qt(i,e)){let n=t.reps,s=!t.seconds&&t.angle.some(Number.isFinite)?n.at(-1):null,r=i.every(({t:u},d)=>Number.isFinite(u)&&u>=0&&(!d||u>i[d-1].t)),o=s!=null&&r&&pc.includes(e)?$m(i,e,t):null;if(!o){let u=[];for(let d=0;d<n.length;d++)for(let f=n[d-1]??0;f<n[d];f++)u.push(d);return{baseline:s,enhanced:s,reps:n.slice(),events:u,method:"baseline",side:"",skipped:0}}let{events:a,side:c}=o,l=0,h=i.map((u,d)=>{for(;a[l]===d;)l++;return l});return{baseline:s,enhanced:l,reps:h,events:a,method:"adaptive",side:c,skipped:o.skipped??0}}var jo={squat:{ids:[23,25,27],turn:"\u8E72\u5E95",joint:"\u819D\u5C48\u66F2",floor:50,tilt:!0,cue:"\u5BF9\u7167\u4E24\u6B21\u8E72\u5E95\u65F6\u9ACB\u4E0E\u819D\u7684\u76F8\u5BF9\u9AD8\u5EA6\uFF0C\u6838\u5BF9\u4E0B\u8E72\u5E45\u5EA6\u662F\u5426\u6709\u610F\u6539\u53D8\u3002"},barRow:{ids:[11,13,15],turn:"\u62C9\u81F3\u9AD8\u70B9",joint:"\u8098\u5C48\u66F2",floor:55,tilt:!0,cue:"\u5BF9\u7167\u4E24\u6B21\u62C9\u5230\u9AD8\u70B9\u65F6\u624B\u8155\u548C\u8EAF\u5E72\u7684\u8DDD\u79BB\uFF0C\u6838\u5BF9\u62C9\u52A8\u5E45\u5EA6\u662F\u5426\u6539\u53D8\u3002"},shoulderPress:{ids:[11,13,15],turn:"\u63A8\u81F3\u9AD8\u70B9",joint:"\u8098\u5939\u89D2",floor:115,tilt:!1,cue:"\u5BF9\u7167\u4E24\u6B21\u63A8\u81F3\u9AD8\u70B9\u65F6\u8098\u90E8\u7684\u5C55\u5F00\u7A0B\u5EA6\uFF0C\u6838\u5BF9\u63A8\u8D77\u5E45\u5EA6\u662F\u5426\u6539\u53D8\u3002"}},gc=180/Math.PI;function Vr(i){let e=[...i].sort((t,n)=>t-n);return(e[e.length-1>>1]+e[e.length>>1])/2}var mc=(i,e)=>Math.hypot(i.x-e.x,i.y-e.y),pd=i=>i?.x>=0&&i.x<=1&&i.y>=0&&i.y<=1,zr=(i,e=0)=>({status:"refused",summary:i,total:e,side:"",events:[]});function Qm(i){let e=i.w?.[11],t=i.w?.[12];return![11,12].every(n=>pd(i.p?.[n])&&i.p[n].visibility>=.5&&i.w?.[n]?.visibility>=.5)||!(Math.hypot(e.x-t.x,e.z-t.z)>=.12)?null:Math.atan2(Math.abs(e.z-t.z),Math.abs(e.x-t.x))*gc}function eg(i,e,t,n){let s=t.ids.map(m=>m+n);t.tilt&&s.push(11+n,23+n);let r=Math.min(...s.map(m=>pd(i.p?.[m])?Math.min(i.p[m].visibility,i.w?.[m]?.visibility):0));if(!(r>=.5))return null;let[o,a,c,l,h]=s.map(m=>({x:i.p[m].x*e,y:i.p[m].y})),u=mc(o,a),d=mc(c,a);if(Math.min(u,d)<Math.max(.025,.3*Math.max(u,d)))return null;let f=((o.x-a.x)*(c.x-a.x)+(o.y-a.y)*(c.y-a.y))/(u*d),g=Math.acos(Math.max(-1,Math.min(1,f)))*gc;if(t.tilt&&mc(l,h)<.06)return null;let _=t.tilt?Math.atan2(Math.abs(l.x-h.x),h.y-l.y)*gc:null;return{quality:r,joint:t.tilt?180-g:g,tilt:_,rise:(o.y-c.y)/(u+d)}}function tg(i,e,t,n,s,r,o){if(r-s<4||i[r].t-i[s].t<.3)return null;for(let m=s;m<=r;m++)if(!e[m]||!Number.isFinite(t[m])||m>s&&i[m].t-i[m-1].t>.2)return null;let a=Vr(t.slice(s,r+1));if((n.tilt?a<35:a>30&&a<60)||t.slice(s,r+1).some(m=>Math.abs(m-a)>30))return null;let c=(m,p)=>Vr([e[m-1][p],e[m][p],e[m+1][p]]),l=[];for(let m=s+1;m<r;m++)l.push(c(m,"joint"));let h=Math.max(...l);if(h<n.floor||h-Math.max(e[s].joint,e[r].joint)<30)return null;let u=l.indexOf(h),d=u;for(;u>0&&l[u-1]>=h-5;)u--;for(;d+1<l.length&&l[d+1]>=h-5;)d++;let f=s+1+Math.round((u+d)/2),g=null;for(let m=s+1+u;m<=s+1+d;m++)m-s<2||r-m<2||Math.abs(e[m].joint-c(m,"joint"))>5||n.tilt&&Math.abs(e[m].tilt-c(m,"tilt"))>5||(g===null||Math.abs(m-f)<Math.abs(g-f))&&(g=m);if(g===null||!n.tilt&&c(g,"rise")<.6)return null;let _=n.tilt?c(g,"tilt"):null;return n===jo.barRow&&!(_>=25&&_<=105)||n===jo.squat&&_>80?null:{index:g,t:i[g].t,rep:o,yaw:a,joint:c(g,"joint"),tilt:_}}function fd(i,e,t,n){let s=e.filter(h=>h!==i&&Math.abs(h.yaw-i.yaw)<=12);if(s.length<2)return null;let r=Vr(s.map(h=>h[t])),o=s.filter(h=>Math.abs(h[t]-r)<=6);if(o.length<2||o.length<=(s.length+1)/2)return null;let a=Vr(o.map(h=>h[t])),c=o.reduce((h,u)=>Math.abs(h[t]-a)<=Math.abs(u[t]-a)?h:u),l=i[t]-a;return{closest:c,value:a,delta:l,key:t,flag:Math.abs(l)>=n}}function ng(i,e,t,n){let s=fd(i,e,"joint",15),r=t.tilt?fd(i,e,"tilt",12):null,o=s?.flag?s:r?.flag?r:s,a=o?.key==="tilt",c=a?"\u8EAF\u5E72\u4E0E\u753B\u9762\u7AD6\u76F4\u7EBF\u5939\u89D2":t.joint,l=a?i.tilt:i.joint,h=a?"\u5BF9\u7167\u4E24\u6B21\u80A9\u548C\u9ACB\u7684\u76F8\u5BF9\u4F4D\u7F6E\uFF0C\u6838\u5BF9\u8EAF\u5E72\u503E\u659C\u662F\u5426\u6709\u610F\u6539\u53D8\u3002":t.cue,u=!!o?.flag,d="\u539F\u7B2C "+i.rep+" \u6B21 \xB7 "+t.turn+(u?"\u5F85\u6838\u5BF9":""),f=n+"\u4FA7"+c+"\uFF08\u4E09\u5E27\u4E2D\u4F4D\u6570\uFF09"+l.toFixed(1)+"\xB0";return o?f+="\uFF0C\u5176\u4F59\u53EF\u6BD4\u6B21\u4E2D\u4F4D\u6570 "+o.value.toFixed(1)+"\xB0\uFF0C\u76F8\u5DEE "+Math.abs(o.delta).toFixed(1)+"\xB0\u3002":f+="\u3002\u7F3A\u5C11\u5360\u591A\u6570\u7684\u7A33\u5B9A\u53C2\u7167\uFF0C\u4EC5\u4F9B\u56DE\u770B\u3002",u&&(f+=h),{index:i.index,t:i.t,rep:i.rep,kind:u?"review":"measure",title:d,detail:f,joint:i.joint,tilt:i.tilt,metric:o?.key??"joint",delta:o?.delta??null,referenceIndex:o?.closest.index??null,referenceT:o?.closest.t??null}}function md({frames:i,exercise:e,aspect:t}={}){if(!Object.hasOwn(jo,e))return null;if(!Number.isFinite(t)||t<=0||!Array.isArray(i)||i.length<5||i.some((y,A)=>!Number.isFinite(y?.t)||y.t<0||A&&y.t<=i[A-1].t))return zr("\u753B\u5E45\u6216\u65F6\u95F4\u4FE1\u606F\u4E0D\u8DB3\uFF0C\u8BF7\u9009\u62E9\u542B\u5B8C\u6574\u8D77\u6B62\u7684\u5F55\u50CF\u3002");let n=jo[e],{reps:s,angle:r,phase:o}=qt(i,e),a=s.at(-1);if(!a)return zr("\u6CA1\u6709\u68C0\u6D4B\u5230\u5B8C\u6574\u5F80\u8FD4\uFF0C\u8BF7\u4FDD\u7559\u8D77\u6B62\u59FF\u52BF\uFF0C\u5E76\u8BA9\u5173\u8282\u6301\u7EED\u5165\u955C\u3002");let c=i.map(Qm),l=c.filter(Number.isFinite);if(l.length<5)return zr("\u65E0\u6CD5\u786E\u8BA4\u673A\u4F4D\uFF0C\u8BF7\u8BA9\u53CC\u80A9\u540C\u65F6\u5165\u955C\u3002",a);let h=Vr(l);if(n.tilt?h<35:h>30&&h<60)return zr(n.tilt?"\u673A\u4F4D\u592A\u9760\u8FD1\u6B63\u9762\u6216\u80CC\u9762\uFF0C\u8BF7\u56FA\u5B9A\u76F8\u673A\u4ECE\u4FA7\u9762\u62CD\u6444\u3002":"\u8BF7\u56FA\u5B9A\u76F8\u673A\uFF0C\u4ECE\u6B63\u9762\u6216\u4FA7\u9762\u62CD\u6444\u63A8\u4E3E\u3002",a);let u=[0,1].map(y=>i.map(A=>eg(A,t,n,y))),d=y=>y.reduce((A,E)=>A+(E?.quality??0),0),f=+(d(u[1])>d(u[0])),g=f?"\u53F3":"\u5DE6",_=[],m=0;for(let y=1;y<i.length;y++){if(s[y]===s[y-1])continue;let A=y-1;for(;A>m&&(o[A]!==0||r[A]==null);)A--;if(m=y,o[A]!==0||r[A]==null)continue;let E=tg(i,u[f],c,n,A,y,s[y]);E&&_.push(E)}if(!_.length)return zr("\u5173\u8282\u51FA\u753B\u3001\u906E\u6321\u3001\u673A\u4F4D\u53D8\u5316\u6216\u5E45\u5EA6\u4E0D\u8DB3\uFF0C\u672A\u627E\u5230\u53EF\u6838\u5BF9\u7684\u5B8C\u6574\u52A8\u4F5C\u3002",a);let p=_.map(y=>ng(y,_,n,g));p.sort((y,A)=>+(A.kind==="review")-+(y.kind==="review")||y.index-A.index);let M=p.filter(y=>y.kind==="review").length,b=M?M+" \u6B21\u504F\u5DEE\u5F85\u6838\u5BF9":p.some(y=>y.delta!==null)?"\u672A\u53D1\u73B0\u660E\u663E\u7684\u540C\u7247\u504F\u5DEE":"\u7F3A\u5C11\u7A33\u5B9A\u53C2\u7167\uFF0C\u4EC5\u663E\u793A\u8BFB\u6570";return{status:M?"review":"measured",side:g,total:a,events:p,summary:g+"\u4FA7\u753B\u9762\u6295\u5F71 \xB7 \u53EF\u56DE\u770B "+p.length+"/"+a+" \u6B21\uFF0C"+b+"\u3002\u4EC5\u4F5C\u540C\u7247\u6BD4\u8F83\u3002"}}function ig(i){let{exercise:e,frames:t,fps:n}=i,s=pc.includes(e),r=md(i);if(!s&&!r)return null;let o=n===15&&t.every((l,h)=>Math.abs(l.t-t[0].t-h/15)<1e-5),a=null;if(s&&o){let l=qt(t,e),{baseline:h,enhanced:u,events:d,method:f,side:g}=dd(t,e,l),_=[];if(h!=null)for(let m=0;m<t.length;m++){let p=l.reps[m]-(l.reps[m-1]??0);for(let M=0;M<p;M++)_.push(m)}a={baseline:h,enhanced:u,initial:_,events:d,method:f,side:g}}let c=s&&!o?"\u5F55\u50CF\u8BA1\u6B21\u5B9E\u9A8C\u4F7F\u7528\u8FDE\u7EED 15 Hz \u8BB0\u5F55\u3002\u8BF7\u6309 15 \u5E27/\u79D2\u91CD\u65B0\u8BC6\u522B\u3002":s?a.baseline==null?"\u5173\u8282\u6570\u636E\u4E0D\u8DB3\uFF0C\u65E0\u6CD5\u8BA1\u6B21\u3002":a.method==="baseline"?"\u6CA1\u6709\u8DB3\u591F\u7684\u5B8C\u6574\u5468\u671F\uFF0C\u6CBF\u7528\u539F\u8BA1\u6B21\u3002":"":"";return{counts:a,reason:c,form:r}}function sg(i){let{counts:e,form:t}=i;return t?.status==="review"?t.events.filter(n=>n.kind==="review").length+" \u6B21\u5F85\u6838\u5BF9":e?.method==="adaptive"&&e.baseline!==e.enhanced?"\u539F "+e.baseline+" \xB7 \u65B0 "+e.enhanced+" \u6B21":t?.events.length?t.events.length+" \u4E2A\u8F6C\u6298\u70B9":e?.enhanced!=null?e.enhanced+" \u6B21 \xB7 "+(e.method==="baseline"?"\u6CBF\u7528\u539F\u8BA1\u6B21":"\u67E5\u770B\u56DE\u4F4D"):"\u67E5\u770B\u8BF4\u660E"}function gd({button:i,dialog:e,panel:t,pause:n,jump:s}){let r=t.ownerDocument,o=(c,l,h)=>{let u=r.createElement(c);return l&&(u.className=l),h!=null&&(u.textContent=h),u};function a(c,l){let{counts:h,reason:u,form:d}=l,f=(_,m)=>{let p=o("button","checkJump");return p.type="button",p.append(o("span","",m),o("time","",c.frames[_].t.toFixed(2)+" s")),p.onclick=()=>{e.close(),s(_)},p},g=(_,m,p,M)=>{let b=o("div",M?"checkSeries trialCount":"checkSeries"),y=o("div","line");if(y.append(o("strong","",_),o("b","",m+" \u6B21")),b.append(y),p.length){let A=o("div","checkTimes");p.forEach((E,w)=>A.append(f(E,(M?"\u5B9E\u9A8C ":"\u539F ")+(w+1)+" \u6B21"))),b.append(A)}t.append(b)};if(t.replaceChildren(),t.append(o("div","checkIntro",(c.ex?.title||c.exercise)+" \xB7 \u539F\u59CB 33 \u70B9 \xB7 "+c.fps+" Hz")),h?.baseline!=null&&(g("\u539F\u8BA1\u6B21",h.baseline,h.initial,!1),h.method==="adaptive"&&(g("\u5F55\u50CF\u8BA1\u6B21\u5B9E\u9A8C \xB7 "+h.side,h.enhanced,h.events,!0),h.baseline!==h.enhanced&&t.append(o("p","checkReason","\u4E24\u79CD\u65B9\u6CD5\u8BA1\u5165\u7684\u52A8\u4F5C\u4E0D\u540C\uFF0C\u8BF7\u6309\u539F\u7247\u65F6\u95F4\u5BF9\u7167\u3002\u540C\u4E00\u5E8F\u53F7\u53EF\u80FD\u5BF9\u5E94\u4E0D\u540C\u52A8\u4F5C\u3002")))),u&&t.append(o("p","checkReason",u)),d){t.append(o("h3","","\u540C\u7EC4\u52A8\u4F5C\u590D\u6838"),o("p","checkReason",d.summary));for(let _ of d.events){let m=o("article",_.kind==="review"?"checkEvent flagged":"checkEvent");m.append(o("strong","",_.title),o("p","",_.detail));let p=o("div","checkTimes");p.append(f(_.index,"\u770B\u8F6C\u6298")),Number.isInteger(_.referenceIndex)&&p.append(f(_.referenceIndex,"\u770B\u53C2\u7167")),m.append(p),t.append(m)}}t.append(o("p","checkFoot","\u70B9\u51FB\u79D2\u6570\u6682\u505C\u5230\u539F\u7247\u5BF9\u5E94\u5E27\u3002\u8BA1\u6B21\u6309\u94AE\u5B9A\u4F4D\u5B8C\u6210\u65F6\u523B\uFF0C\u8F6C\u6298\u6309\u539F\u8BA1\u6B21\u7F16\u53F7\u3002\u5B9E\u9A8C\u7ED3\u679C\u4E0D\u6539\u53D8\u4E3B\u65F6\u95F4\u8F74\u3001\u53CC\u7247\u6BD4\u8F83\u6216\u5BFC\u51FA\u3002\u753B\u9762\u4E2D\u7684\u89D2\u5EA6\u5DEE\u4E0D\u80FD\u5355\u72EC\u5224\u65AD\u52A8\u4F5C\u662F\u5426\u6807\u51C6\u3002"))}return c=>{if(i.onclick=null,i.hidden=!0,t.replaceChildren(),!c?.record)return;let l;try{l=ig(c)}catch(h){console.warn("\u52A8\u4F5C\u590D\u6838\u65E0\u6CD5\u5B8C\u6210",h),l={reason:"\u5F53\u524D\u8BB0\u5F55\u65E0\u6CD5\u590D\u6838\uFF0C\u4ECD\u53EF\u4F7F\u7528\u539F\u59CB\u8BA1\u6B21\u4E0E\u4E09\u7EF4\u56DE\u770B\u3002"}}l&&(i.hidden=!1,i.classList.toggle("needsLook",l.form?.status==="review"),i.replaceChildren(o("b","","\u52A8\u4F5C\u590D\u6838"),o("span","",sg(l)+"  \u203A")),i.onclick=()=>{n(),a(c,l),e.showModal(),e.scrollTop=0})}}var _c={squat:"deadlift",curl:"raise",raise:"curl",pushup:"deadlift",tyson:"deadlift",bridge:"squat",deadlift:"squat",barRow:"raise",pullup:"raise"},xc=Object.freeze(Object.keys(_c)),rg=.45,og=.55,ag=.9,lg=.8,cg=.32,Sd=i=>i.reduce((e,t)=>e+t,0)/i.length,hg=(i,e)=>i==null||e==null?null:i-e,_d=(i,e)=>Number.isFinite(i.angle[e])&&i.quality[e]>=rg;function xd(i,e,t){let n=i.map(s=>({t:s.t,p:s.p,w:s.w?.map((r,o)=>(o-11)%2===t?r:null)}));return qt(n,e).angle}function yd(i,e,t){let{frames:n,exercise:s}=i;if(!Array.isArray(n)||n.length<5)throw Error(e+"\u7247\u6BB5\u592A\u77ED\uFF0C\u8BF7\u4FDD\u7559\u5B8C\u6574\u7684\u8D77\u6B62\u59FF\u52BF\u3002");if(n.some((p,M)=>!Number.isFinite(p?.t)||p.t<0||M&&p.t<=n[M-1].t))throw Error(e+"\u5E27\u65F6\u95F4\u987B\u4EE5\u79D2\u4E3A\u5355\u4F4D\uFF0C\u975E\u8D1F\u4E14\u4E25\u683C\u9012\u589E\u3002");let r=qt(n,s),{angle:o,quality:a,phase:c,reps:l}=r,h=n.map(p=>p.t),u=[],d=0;for(let p=1;p<h.length;p++){if(l[p]===l[p-1])continue;let M=p-1;for(;M>d&&(c[M]!==0||o[M]==null);)M--;d=p;let b=[],y=M,A=!1,E=!1;for(let D=M;D<=p;D++){if(!_d(r,D)){c[D]===2&&(E=!0);continue}b.length&&h[D]-h[b.at(-1)]>cg&&(A=!0),(!b.length||o[D]>o[y])&&(y=D),b.push(D)}let w=b.length/(p-M+1),R=b[0]!==M||b.at(-1)!==p||c[M]!==0,x=b.indexOf(y),v=x<2||x>b.length-3||c[y]!==2||o[y]<=Math.max(o[M],o[p])||!b.includes(y-1)||!b.includes(y+1),I=v?[0,0]:[(x+1)/(y-M+1),(b.length-x-1)/(p-y)];if(R||v||E||A||w<ag||Math.min(...I)<lg||Sd(b.map(D=>a[D]))<og){t.push(e+"\u7B2C "+l[p]+" \u6B21\u7684\u5173\u952E\u70B9\u6216\u9636\u6BB5\u8986\u76D6\u4E0D\u8DB3\uFF0C\u5DF2\u8DF3\u8FC7\u3002");continue}w<1&&t.push(e+"\u7B2C "+l[p]+" \u6B21\u6709\u7F3A\u6D4B\uFF0C\u53EA\u663E\u793A\u53EF\u7528\u5E27\u3002"),u.push({rep:l[p],start:M,peak:y,end:p,coverage:w,phaseCoverage:I,halves:[b.slice(0,x+1),b.slice(x)]})}if(!u.length)throw Error(e+"\u6CA1\u6709\u53EF\u6BD4\u8F83\u7684\u5B8C\u6574\u52A8\u4F5C\uFF0C\u8BF7\u68C0\u67E5\u52A8\u4F5C\u7C7B\u578B\u3001\u53EF\u89C1\u5EA6\u3001\u9636\u6BB5\u8986\u76D6\u3001\u7F3A\u5E27\u548C\u8D77\u6B62\u59FF\u52BF\u3002");let f=xd(n,s,0),g=xd(n,s,1),_=qt(n,_c[s]),m=o.map((p,M)=>[p,f[M],g[M],_d(_,M)?_.angle[M]:null]);return{stats:r,time:h,accepted:u,angles:m}}var hn=64,vd=13;function Md(i,e){let t=i.time,n=i.stats.angle,s=e[0],r=e.at(-1),o=new Float64Array(hn+1),a=1;for(let c=0;c<=hn;c++){let l=t[s]+(t[r]-t[s])*c/hn;for(;a<e.length-1&&t[e[a]]<l;)a++;let h=e[a-1],u=e[a],d=n[h]+(n[u]-n[h])*(l-t[h])/(t[u]-t[h]);o[c]=(d-n[s])/(n[r]-n[s])}return o}function ug(i,e){let t=hn+1,n=new Float64Array(t*t).fill(1/0),s=new Int32Array(n.length);n[0]=0;for(let a=1;a<=hn;a++)for(let c=Math.max(1,a-vd);c<=Math.min(hn,a+vd);c++){let l=a*t+c,h=l-t-1,u=n[h];for(let d of[l-t,l-1])n[d]+.02<u&&(h=d,u=n[d]+.02);s[l]=h,n[l]=u+Math.abs(e[a]-i[c])+.25*Math.abs(a-c)/hn}let r=new Float64Array(t),o=new Uint16Array(t);for(let a=n.length-1;a>0;a=s[a]){let c=Math.floor(a/t);r[c]+=a%t,o[c]++}for(let a=1;a<hn;a++)r[a]/=o[a];return r[hn]=hn,r}function bd(i,e,t,n,s){let r=t.halves[s],o=n.halves[s],a=ug(Md(i,r),Md(e,o)),c=i.time[r[0]],l=e.time[o[0]],h=i.time[r.at(-1)]-c,u=e.time[o.at(-1)]-l,d=0;return o.map(f=>{let g=Math.min(hn,(e.time[f]-l)/u*hn),_=Math.min(hn-1,Math.floor(g)),m=c+(a[_]+(g-_)*(a[_+1]-a[_]))/hn*h;for(;d<r.length-1&&m>(i.time[r[d]]+i.time[r[d+1]])/2;)d++;let p=r[d],M=i.angles[p],b=e.angles[f];return{phase:s,refFrame:p,userFrame:f,refTime:i.time[p],userTime:e.time[f],refAngles:M,userAngles:b,deltas:b.map((y,A)=>hg(y,M[A])),quality:Math.min(i.stats.quality[p],e.stats.quality[f])}})}function dg(i,e,t,n,s){let r=i.stats.angle[t.peak],o=e.stats.angle[n.peak],a=i.time[t.end]-i.time[t.start],c=e.time[n.end]-e.time[n.start],l=[...bd(i,e,t,n,0),...bd(i,e,t,n,1).slice(1)],h=d=>Sd(d.map(f=>Math.abs(f.deltas[0]))),u=s.map((d,f)=>{let[g,_]=f?["peak","end"]:["start","peak"],m=i.time[t[_]]-i.time[t[g]],p=e.time[n[_]]-e.time[n[g]];return{name:d,refDuration:m,userDuration:p,durationDelta:p-m,coverage:Math.min(t.phaseCoverage[f],n.phaseCoverage[f]),mae:h(l.filter(M=>M.phase===f))}});return{rep:n.rep,refStart:t.start,refPeak:t.peak,refEnd:t.end,userStart:n.start,userPeak:n.peak,userEnd:n.end,refDuration:a,userDuration:c,refMax:r,userMax:o,peakDelta:o-r,durationDelta:c-a,mae:h(l),coverage:Math.min(t.coverage,n.coverage),parts:u,rows:l}}function Td(i,e,t=1){let n=i?.exercise;if(n!==e?.exercise)throw Error("\u4E24\u6BB5\u8BB0\u5F55\u7684\u52A8\u4F5C\u7C7B\u578B\u4E0D\u4E00\u81F4\u3002");if(!xc.includes(n))throw Error("\u8BE5\u52A8\u4F5C\u6682\u4E0D\u652F\u6301\u9010\u6B21\u5BF9\u7167\u3002");let s=[],r=yd(i,"\u53C2\u8003",s),o=yd(e,"\u7528\u6237",s),a=r.accepted.length;if(!Number.isInteger(t)||t<1||t>a)throw Error("\u8BF7\u9009\u62E9\u53EF\u7528\u53C2\u8003\u4E2D\u7684\u7B2C 1 \u81F3 "+a+" \u6B21\u3002");let c=r.accepted[t-1],l=kr[n].joint,h=[l,"\u5DE6"+l,"\u53F3"+l,kr[_c[n]].joint],u=[r.stats.phases[1],r.stats.phases[3]],d=o.accepted.map(f=>dg(r,o,c,f,u)).filter(f=>f.rows.every(g=>g.deltas[1]!=null||g.deltas[2]!=null)?!0:(s.push("\u7528\u6237\u7B2C "+f.rep+" \u6B21\u4E0E\u53C2\u8003\u5B58\u5728\u6CA1\u6709\u5171\u540C\u53EF\u89C1\u4FA7\u7684\u914D\u5BF9\u5E27\uFF0C\u5DF2\u8DF3\u8FC7\u3002"),!1));if(!d.length)throw Error("\u4E24\u6BB5\u52A8\u4F5C\u7F3A\u5C11\u5171\u540C\u53EF\u89C1\u7684\u540C\u4FA7\u5173\u8282\uFF0C\u8BF7\u68C0\u67E5\u4FA7\u522B\u548C\u906E\u6321\u3002");return d.some(f=>f.rows.some(g=>g.deltas.includes(null)))&&s.push("\u90E8\u5206\u4FA7\u522B\u6216\u8F85\u52A9\u5173\u8282\u7F3A\u5C11\u6709\u6548\u70B9\uFF0C\u7F3A\u6D4B\u89D2\u5EA6\u4E0D\u53C2\u4E0E\u5DEE\u503C\u8BA1\u7B97\u3002"),{exercise:n,referenceRep:t,referenceCount:a,referenceReps:r.accepted.map(f=>f.rep),userCount:d.length,reference:r.stats,user:o.stats,joints:h,phases:u,comparisons:d,warnings:s,units:{angle:"\xB0",time:"s"}}}var os=(i,e)=>Number.isFinite(i.residual[e])&&i.residual[e]<=1;function Jo(i,e){let t=i.cases[String(e)],n=[[0,"#214771"],[50,"#29c4d5"],[200,"#82edac"],[500,"#ffce59"],[1e3,"#ff702e"],[1900,"#ee2347"]],s=i.atlas.filter(r=>r.id.endsWith("_r")).map(r=>{let o=i.atlas.find(c=>c.id===r.id.slice(0,-1)+"l"),a=Math.max(...t.force[r.id].filter((c,l)=>os(t,l)));return{...r,zh:r.zh.split(" \xB7")[0],cells:[...r.cells,...o.cells],peak:a}}).sort((r,o)=>o.peak-r.peak);return{...t,scale:n,paired:s}}function wd(i){let e=new Map;for(let t of i)for(let n of t.cells)(!e.has(n)||e.get(n).forceN<t.forceN)&&e.set(n,t);return i.map(t=>({...t,cells:t.cells.filter(n=>e.get(n)===t)}))}var Ad="motion-studio",Rd=1,fg=[...Rn.map(i=>i.id),"free"],pg=[8,15,24],mg=1441,gg=60,yc=33;function tn(i,e){if(!i)throw new Error(e)}function Ed(i,e){return tn(Array.isArray(i)&&i.length===yc,e+"\u9700\u8981\u5B8C\u6574\u7684 33 \u4E2A\u5173\u952E\u70B9\u3002"),Array.from(i,(t,n)=>{let s=t&&[t.x,t.y,t.z].every(r=>Number.isFinite(r)&&Math.abs(r)<=100)&&Number.isFinite(t.visibility)&&t.visibility>=0&&t.visibility<=1;return tn(s,e+"\u7684\u7B2C "+(n+1)+" \u4E2A\u5173\u952E\u70B9\u5750\u6807\u6216\u53EF\u89C1\u5EA6\u65E0\u6548\u3002"),{x:t.x,y:t.y,z:t.z,visibility:t.visibility}})}function Cd(i){tn(i&&typeof i=="object"&&!Array.isArray(i),"\u8BF7\u9009\u62E9\u6709\u6548\u7684\u52A8\u4F5C\u8BB0\u5F55\u3002");let{name:e,exercise:t,fps:n,aspect:s,frames:r}=i;tn(typeof e=="string"&&e.trim().length>0&&e.length<=512&&!/[\u0000-\u001f\u007f]/.test(e),"\u52A8\u4F5C\u8BB0\u5F55\u540D\u79F0\u65E0\u6548\u3002"),tn(fg.includes(t),"\u52A8\u4F5C\u7C7B\u578B\u65E0\u6CD5\u8BC6\u522B\u3002"),tn(pg.includes(n),"\u91C7\u6837\u7387\u5E94\u4E3A 8\u300115 \u6216 24 \u5E27\u6BCF\u79D2\u3002"),tn(Number.isFinite(s)&&s>=.01&&s<=100,"\u89C6\u9891\u5BBD\u9AD8\u6BD4\u65E0\u6548\u3002"),tn(Array.isArray(r)&&r.length>0&&r.length<=mg,"\u8BB0\u5F55\u5E94\u5305\u542B 1 \u5230 1441 \u5E27\u3002");let o=-1,a=0,c=Array.from(r,(l,h)=>{let u="\u7B2C "+(h+1)+" \u5E27",d=l?.t;if(tn(Number.isFinite(d)&&d>=0&&d>o&&d<=Number.MAX_SAFE_INTEGER/1e3,u+"\u65F6\u95F4\u65E0\u6548\uFF0C\u65F6\u95F4\u6233\u5E94\u975E\u8D1F\u4E14\u4E25\u683C\u9012\u589E\u3002"),tn(d-r[0].t<=gg+1e-7,"\u6BCF\u6BB5\u52A8\u4F5C\u8BB0\u5F55\u6700\u957F 60 \u79D2\u3002"),o=d,l.p==null&&l.w==null)return{t:d,p:null,w:null};let f=Ed(l.p,u+"\u7684\u753B\u9762\u5750\u6807"),g=Ed(l.w,u+"\u7684\u4E09\u7EF4\u5750\u6807");return a++,{t:d,p:f,w:g}});return tn(a>0,"\u6574\u6BB5\u8BB0\u5F55\u6CA1\u6709\u53EF\u7528\u7684\u4EBA\u4F53\u5173\u952E\u70B9\u3002"),{name:e,exercise:t,fps:n,aspect:s,frames:c,...t==="squat"&&i.bar===!0?{bar:!0}:{}}}function Id(i){return JSON.stringify({version:Rd,kind:Ad,...Cd(i)})}function Gr(i){tn(typeof i=="string"&&i.length<=32*1024*1024,"\u52A8\u4F5C\u8BB0\u5F55\u683C\u5F0F\u65E0\u6548\u6216\u6587\u4EF6\u8FC7\u5927\u3002");let e;try{e=JSON.parse(i.replace(/^\uFEFF/,""))}catch{throw new Error("\u65E0\u6CD5\u8BFB\u53D6 JSON\uFF0C\u8BF7\u9009\u62E9\u5B8C\u6574\u7684\u52A8\u4F5C\u8BB0\u5F55\u6587\u4EF6\u3002")}return tn(e?.kind===Ad,"\u8BF7\u9009\u62E9\u7531 Motion Studio \u5BFC\u51FA\u7684\u52A8\u4F5C\u8BB0\u5F55\u3002"),tn(e.version===Rd,"\u6B64\u8BB0\u5F55\u7684\u7248\u672C\u6682\u4E0D\u652F\u6301\uFF0C\u8BF7\u4F7F\u7528\u7B2C 1 \u7248\u8BB0\u5F55\u3002"),Cd(e)}var Bt=i=>Number.isFinite(i)?String(i):"";function Hr(i){let e=typeof i=="string"?i:"";return/^\s*[=+@-]/.test(e)&&(e="'"+e),/[",\r\n]/.test(e)?'"'+e.replaceAll('"','""')+'"':e}function Pd(i){let{frames:e,stats:t,sim:n}=i;tn(Array.isArray(e)&&e.length,"\u5F53\u524D\u6CA1\u6709\u53EF\u5BFC\u51FA\u7684\u52A8\u4F5C\u5E27\u3002");let s=["\u5E8F\u53F7","\u539F\u7247\u65F6\u95F4_s","\u5173\u8282\u89D2\u5EA6_deg","\u52A8\u4F5C\u9636\u6BB5","\u5DF2\u5B8C\u6210\u6B21\u6570","\u5173\u952E\u70B9\u53EF\u89C1\u5EA6"];t?.seconds&&(s[4]="\u7D2F\u8BA1\u4FDD\u6301_s"),t?.continuous&&s.push("\u672C\u6BB5\u6301\u7EED_s"),t?.sideSeconds&&s.push("\u5DE6\u4FA7\u7D2F\u8BA1\u4FDD\u6301_s","\u53F3\u4FA7\u7D2F\u8BA1\u4FDD\u6301_s"),t?.visibleSide&&s.push("\u53EF\u89C2\u6D4B\u4FA7",t?.holdSide?"\u4FDD\u6301\u4FA7":"\u6446\u52A8\u4FA7"),t?.legs&&s.push("\u5DE6\u817F\u5DF2\u5B8C\u6210\u6B21\u6570","\u53F3\u817F\u5DF2\u5B8C\u6210\u6B21\u6570"),t?.activeSide&&s.push("\u6D3B\u52A8\u81C2"),i.ik&&s.push("\u5047\u8BBE\u8D1F\u91CD_kg","\u9ACB\u5C48\u66F2_deg","\u8E1D\u5173\u8282_deg","\u8EAF\u5E72\u524D\u503E_deg","\u6700\u5927\u529B\u77E9\u6B8B\u5DEE_Nm","\u6700\u5927\u5BB9\u91CF\u5360\u6BD4","\u901A\u8FC7\u6B8B\u5DEE\u7B5B\u9009");let r=Object.entries(n?.force??{}),o=[];if(n)for(let[c]of r)s.push(Hr(c+"_N"));else{e.some(c=>c?.w?.length)&&o.push(["w","world",["x_m","y_m","z_m","visibility"]]),e.some(c=>c?.p?.length)&&o.push(["p","image",["x_normalized","y_normalized","visibility"]]);for(let[,c,l]of o)for(let h=0;h<yc;h++){let u="mp"+String(h).padStart(2,"0")+"_"+c+"_";for(let d of l)s.push(u+d)}}let a=[s.join(",")];return e.forEach((c,l)=>{let h=t?.phase?.[l],u=typeof h=="string"?h:t?.phases?.[h],d=[l+1,Bt(c.t),Bt(t?.angle?.[l]),Hr(u),Bt(t?.seconds?.[l]??t?.reps?.[l]),Bt(t?.quality?.[l])];t?.continuous&&d.push(Bt(t.continuous[l])),t?.sideSeconds&&d.push(Bt(t.sideSeconds.left[l]),Bt(t.sideSeconds.right[l])),t?.visibleSide&&d.push(Hr(t.visibleSide[l]),Hr((t.holdSide??t.swingSide)?.[l])),t?.legs&&d.push(...t.legs.map(g=>Bt(g[l]))),t?.activeSide&&d.push(Hr(t.activeSide));let f=!i.ik||os(n,l);i.ik&&d.push(i.kg,Bt(i.ik.hip[l]),Bt(i.ik.ankleJoint[l]),Bt(i.ik.trunk[l]),Bt(n.residual[l]),Bt(n.capacity[l]),f?1:0);for(let[,g]of r)d.push(f?Bt(g?.[l]):"");for(let[g]of o)for(let _=0;_<yc;_++){let m=c[g]?.[_];d.push(Bt(m?.x),Bt(m?.y)),g==="w"&&d.push(Bt(m?.z)),d.push(Bt(m?.visibility))}a.push(d.join(","))}),"\uFEFF"+a.join(`\r
`)+`\r
`}var Ld=i=>Rn.find(e=>e.id===i)?.name||i,Wr=["ref","user"],$o=(i,e=1)=>Math.abs(i)<.5*10**-e?0 .toFixed(e):(i>0?"+":"")+i.toFixed(e),Xr=i=>Number.isFinite(i)?i.toFixed(1)+"\xB0":"\u2014",ht=i=>document.getElementById(i),ni=(i,e)=>ht(i).textContent=e,vc=(i,e)=>new Option(i,String(e)),Dd=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[27,29],[29,31],[27,31],[24,26],[26,28],[28,30],[30,32],[28,32]];function _g(i,e){let t=["reference_rep","user_rep","ref_time_s","user_time_s","phase","visibility",...i.joints.flatMap(s=>[s+"_\u53C2\u8003_deg",s+"_\u672C\u4EBA_deg",s+"_\u5DEE\u503C_deg"])],n=e.rows.map(s=>[i.referenceReps[i.referenceRep-1],e.rep,s.refTime,s.userTime,i.phases[s.phase],s.quality,...i.joints.flatMap((r,o)=>[s.refAngles[o],s.userAngles[o],s.deltas[o]])]);return"\uFEFF"+[t,...n].map(s=>s.join(",")).join(`\r
`)+`\r
`}function xg(i,e){let t=ht(i+"Movie"),n=ht(i+"Pose"),s=e.video?.currentSrc||e.video?.src||e.previewUrl;t.pause(),s?t.getAttribute("src")!==s&&(t.src=s):(t.removeAttribute("src"),t.load()),t.hidden=!s;let r=Math.min(960,1200/e.aspect);n.width=Math.max(1,Math.round(r*e.aspect)),n.height=Math.max(1,Math.round(r));let o=n.getContext("2d"),a=i==="ref"?"#57efda":"#ffc178",c=0,l=()=>{s&&t.readyState>=1&&Math.abs(t.currentTime-c)>.001&&(t.currentTime=c)};return t.onloadedmetadata=l,t.onerror=()=>{t.hidden=!0},h=>{let u=e.frames[h];c=u.t,l(),ni(i+"Stamp",c.toFixed(2)+" s"+(s?"":" \xB7 \u4EC5\u59FF\u6001"));let d=n.width,f=n.height;o.clearRect(0,0,d,f),o.strokeStyle=a,o.fillStyle="#fff",o.lineWidth=Math.max(1.8,Math.max(d,f)/260),o.shadowBlur=4,o.shadowColor="#09111b";let g=u.p;if(!g)return;let _=m=>g[m]?.visibility>=.45;for(let[m,p]of Dd)_(m)&&_(p)&&(o.beginPath(),o.moveTo(g[m].x*d,g[m].y*f),o.lineTo(g[p].x*d,g[p].y*f),o.stroke());for(let m of new Set(Dd.flat()))_(m)&&(o.beginPath(),o.arc(g[m].x*d,g[m].y*f,o.lineWidth*1.4,0,Math.PI*2),o.fill())}}function Nd({pause:i,entries:e,demos:t,openImport:n,inspect:s,currentClip:r}){let o=ht("review"),a=ht("pairFrame"),c=[],l=[],h,u,d=[],f=0,g=0,_=-1,m=0,p=new Map;async function M(F){if(!F.demo)return F;let B=F.exercise;if(!p.has(B)){let H=await fetch("./assets/"+B+"-record.json");if(!H.ok)throw Error("\u8BFB\u53D6\u793A\u4F8B\u59FF\u6001\u5931\u8D25");p.set(B,{...Gr(await H.text()),previewUrl:"./assets/"+F.demo.file})}return p.get(B)}function b(){cancelAnimationFrame(m),m=0,ni("pairPlay","\u64AD\u653E")}function y(F){f=Math.max(0,Math.min(F,u.rows.length-1));let B=u.rows[f];a.value=f,d[0](B.refFrame),d[1](B.userFrame),ni("pairStage",(B.userFrame===u.userPeak?h.user.phases[2]:h.phases[B.phase])+" \xB7 "+(f+1)+" / "+u.rows.length);let H=h.joints.map((j,k)=>{let z=document.createElement("tr"),K=B.deltas[k];for(let te of[j,Xr(B.refAngles[k]),Xr(B.userAngles[k]),Number.isFinite(K)?$o(K)+"\xB0":"\u2014"]){let me=document.createElement("td");me.textContent=te,z.append(me)}return z});ht("jointRows").replaceChildren(...H)}function A(F,B){let H=document.createElement("button");H.textContent=F+"\u3000\u2197",H.onclick=()=>{b(),y(B)},ht("findings").append(H)}function E(){return u.rows.reduce((F,B,H,j)=>Math.abs(B.userFrame-u.userPeak)<Math.abs(j[F].userFrame-u.userPeak)?H:F,0)}function w(F){let B=l[0]===l[1]?"\u540C\u7247\u6F14\u793A \xB7 \u4E24\u4FA7\u4F7F\u7528\u540C\u4E00\u6BB5\u8BB0\u5F55\uFF0C\u53EF\u5207\u6362\u6B21\u6570\uFF0C\u6216\u5BFC\u5165\u4F60\u7684\u89C6\u9891\u3002":"\u53C2\u8003\u672A\u7ECF\u6559\u7EC3\u6838\u9A8C\uFF0C\u4EE5\u4E0B\u4E3A\u52A8\u4F5C\u5DEE\u5F02\u3002";ni("pairNote",[F,B,...h.warnings].filter(Boolean).join(" "))}function R(F,B=""){b(),w(B);let H=u=h.comparisons[F];a.max=H.rows.length-1,ht("userCycle").value=F,ht("findings").replaceChildren(),A(h.joints[0]+"\u5CF0\u503C "+Xr(H.userMax)+"\uFF0C\u53C2\u8003 "+Xr(H.refMax)+"\uFF0C\u76F8\u5DEE "+$o(H.peakDelta)+"\xB0",E());for(let[k,z]of H.parts.entries()){let K=-1,te=-1;for(let[me,ve]of H.rows.entries()){let Te=ve.deltas[0];ve.phase===k&&Number.isFinite(Te)&&Math.abs(Te)>K&&(K=Math.abs(Te),te=me)}te!==-1&&A(z.name+"\u5E73\u5747\u76F8\u5DEE "+Xr(z.mae)+"\uFF0C\u7528\u65F6\u5DEE "+$o(z.durationDelta,2)+" s\uFF0C\u6709\u6548\u5E27 "+Math.round(z.coverage*100)+"% \xB7 \u770B\u6700\u5927\u5DEE\u5F02",te)}let j=H.rows.map((k,z)=>({i:z,n:k.deltas[3]})).filter(k=>Number.isFinite(k.n));if(j.length>=H.rows.length*.8){let k=j.reduce((z,K)=>Math.abs(z.n)>Math.abs(K.n)?z:K);A(h.phases[H.rows[k.i].phase]+"\u9636\u6BB5 \xB7 "+h.joints[3]+"\u6700\u5927\u5DEE\u503C "+$o(k.n)+"\xB0",k.i)}ni("pairQuality","\u6211\u7684\u7528\u65F6 "+H.userDuration.toFixed(2)+" s\uFF0C\u53C2\u8003 "+H.refDuration.toFixed(2)+" s\u3002\u4E24\u4FA7\u8F83\u4F4E\u6709\u6548\u5E27\u5360\u6BD4 "+Math.round(H.coverage*100)+"%\u3002\u7A7A\u767D\u6216\u6A2A\u7EBF\u8868\u793A\u7F3A\u6D4B\u3002"),y(E())}async function x(F=1,B=null){b();let H=++g;ht("pairResults").hidden=!0;let[j,k]=l;if(!j||!k){ni("pairNote","\u8BF7\u5148\u9009\u53D6\u4E24\u6BB5\u89C6\u9891\u6216\u59FF\u6001\u8BB0\u5F55\u3002");return}ni("pairNote","\u6B63\u5728\u5339\u914D\u5B8C\u6574\u52A8\u4F5C\u2026");try{let z=await Promise.all(l.map(M));if(H!==g||!o.open)return;let K;try{K=Td(z[0],z[1],F)}catch(ye){if(B==null)throw ye;let Z=h.referenceReps[h.referenceRep-1];ht("refCycle").value=h.referenceRep,ht("pairResults").hidden=!1,w("\u53C2\u8003\u7B2C "+h.referenceReps[F-1]+" \u6B21\u6CA1\u6709\u53EF\u914D\u5BF9\u7684\u672C\u4EBA\u6B21\u6570\u3002"+ye.message+" \u5DF2\u4FDD\u7559\u53C2\u8003\u7B2C "+Z+" \u6B21\u4E0E\u6211\u7684\u7B2C "+B+" \u6B21\u3002");return}h=K,ht("refCycle").replaceChildren(...K.referenceReps.map((ye,Z)=>vc("\u53C2\u8003 \xB7 \u7B2C "+ye+" \u6B21",Z+1))),ht("refCycle").value=F,ht("userCycle").replaceChildren(...K.comparisons.map((ye,Z)=>vc("\u6211\u7684 \xB7 \u7B2C "+ye.rep+" \u6B21",Z)));let te=K.comparisons.map(ye=>ye.rep),me=K.referenceReps[F-1],ve=B!=null?te.indexOf(B):j===k?te.findIndex(ye=>ye!==me):0,Te=B!=null&&ve<0?"\u53C2\u8003\u7B2C "+me+" \u6B21\u4E0E\u6211\u7684\u7B2C "+B+" \u6B21\u65E0\u6CD5\u914D\u5BF9\u3002\u6211\u7684\u53EF\u7528\u6B21\u6570\u4E3A\u7B2C "+te.join("\u3001")+" \u6B21\uFF0C\u5DF2\u5207\u6362\u5230\u7B2C "+te[0]+" \u6B21\u3002":"";ht("pairResults").hidden=!1,d=z.map((ye,Z)=>xg(Wr[Z],ye)),R(Math.max(0,ve),Te)}catch(z){g===H&&ni("pairNote",z.message||"\u5F53\u524D\u7247\u6BB5\u4E0D\u80FD\u5BF9\u6BD4\u3002")}}function v(){i();let F=t(),B=r?.();c=[...F.map(j=>({demo:j,name:j.name,exercise:j.exercise})),...e()],l=Wr.map((j,k)=>c.find(z=>z===l[k]||l[k]?.demo&&l[k].demo===z.demo)||null),l[0]||(l[0]=c.find(j=>j.exercise===(l[1]?.exercise||B?.exercise))||c[0]),l[1]||(l[1]=e().find(j=>j!==l[0]&&j.exercise===l[0]?.exercise)||l[0]);for(let[j,k]of Wr.entries()){let z=ht(k+"Clip");z.replaceChildren(...c.map((K,te)=>vc((K.demo?"\u793A\u4F8B \xB7 ":Ld(K.exercise)+" \xB7 ")+K.name,te))),z.value=c.indexOf(l[j]),z.onchange=()=>{l[j]=c[+z.value],x()}}return o.open||o.showModal(),x()}function I(F){_=F,b(),o.close(),n(!1,l[1-F]?.exercise||"squat")}function D(F){if(!(_<0))return F&&(_===0&&l[1]?.demo&&F.exercise!==l[1].exercise&&(l[1]=null),l[_]=F),_=-1,v()}function G(){b(),g++;for(let F of Wr){let B=ht(F+"Movie");B.onloadedmetadata=null,B.onerror=null,B.pause(),B.removeAttribute("src"),B.load()}}ht("pairBtn").onclick=v,ht("addRef").onclick=()=>I(0),ht("addUser").onclick=()=>I(1),ht("pairClose").onclick=()=>o.close(),o.onclose=()=>{o.open||G()},ht("refCycle").onchange=F=>x(+F.target.value,u?.rep),ht("userCycle").onchange=F=>R(+F.target.value),a.oninput=()=>{b(),y(+a.value)},ht("pairPeak").onclick=()=>{b(),y(E())},ht("pairPlay").onclick=()=>{if(m){b();return}f>=u.rows.length-1&&y(0),ni("pairPlay","\u6682\u505C");let F=performance.now(),B=u.rows[f].userTime;function H(j){let k=B+(j-F)/1e3,z=f;for(;z+1<u.rows.length&&u.rows[z+1].userTime<=k;)z++;z!==f&&y(z),f===u.rows.length-1?b():m=requestAnimationFrame(H)}m=requestAnimationFrame(H)};for(let[F,B]of Wr.entries())ht(B+"3d").onclick=async()=>{let H=F?u.rows[f].userFrame:u.rows[f].refFrame;b(),o.close(),await s(l[F],H)};return ht("pairCsv").onclick=()=>{let F=URL.createObjectURL(new Blob([_g(h,u)],{type:"text/csv;charset=utf-8"})),B=document.createElement("a");B.href=F,B.download="compare-"+h.exercise+"-"+u.rep+".csv",B.click(),setTimeout(()=>URL.revokeObjectURL(F),5e3)},ni("pairHelp","\u53EF\u5BF9\u6BD4 "+xc.map(Ld).join("\u3001")+"\u3002\u4E24\u4FA7\u91C7\u7528\u76F8\u540C\u52A8\u4F5C\u6A21\u677F\uFF0C\u673A\u4F4D\u4E0E\u52A8\u4F5C\u53D8\u5F0F\u5C3D\u91CF\u4E00\u81F4\u3002\u59FF\u6001\u8BB0\u5F55\u4E0D\u542B\u89C6\u9891\u65F6\u53EA\u663E\u793A\u9AA8\u67B6\u3002"),{resume:D,open:v,forget(F){l=l.map(B=>B===F?null:B)}}}var Ud=[[3,5],[4,6],[5,6],[5,7,9],[6,8,10],[5,11,12,6],[11,13,15],[12,14,16]],yg=[[15,19,18,17,15],[16,22,21,20,16]],Fd=[[9,91],[10,112]];for(let i of[91,112])for(let e=i+1;e<i+21;e+=4)Fd.push([i,e,e+1,e+2,e+3]);function xi(i,e,t=!1){let n=Array.from({length:e-i+1},(s,r)=>i+r);return t&&n.push(i),n}var vg=[xi(23,39),xi(40,44),xi(45,49),xi(50,53),xi(54,58),xi(59,64,!0),xi(65,70,!0),xi(71,82,!0),xi(83,90,!0)],Hs="#071823d9",Mc="#47fadc",Qo="#ffcd61",ea=i=>i&&Number.isFinite(i[0])&&Number.isFinite(i[1])&&i[0]>=0&&i[0]<600&&i[1]>=0&&i[1]<720;function Mg(i){return i>=11&&i<=14?.12:i>=3&&i<=16||i===91||i===112?.18:i>=17&&i<=22?.25:.3}function Od(i,e,t,n=!1){let s=i?.getContext("2d");if(!s||!i.width||!i.height)return 0;let r=Array.from({length:133},(d,f)=>{if(!n&&(f<3||f>=23&&f<=90))return null;let g=e?.pts?.[f];return ea(g)&&Number.isFinite(g[2])&&g[2]>=Mg(f)?g:null});s.save(),s.setTransform(i.width/600,0,0,i.height/720,0,0),s.clearRect(0,0,600,720),s.globalAlpha=1,s.lineCap=s.lineJoin="round",s.shadowBlur=0,s.setLineDash([]);function o(d,f,g){g&&(s.lineWidth=d+g,s.strokeStyle=Hs,s.stroke()),s.lineWidth=d,s.strokeStyle=f,s.stroke()}function a(d,f,g,_,m=!1){s.beginPath();for(let p of d)for(let M=1;M<p.length;M++){let b=r[p[M-1]],y=r[p[M]];!b||!y||Math.min(b[2],y[2])<.18!==m||(s.moveTo(b[0],b[1]),s.lineTo(y[0],y[1]))}o(f,g,_)}function c(d,f,g,_,m){s.beginPath(),s.arc(d[0],d[1],f,0,2*Math.PI),g&&(s.fillStyle=g,s.fill()),_&&o(m,_)}let l=t?.left,h=t?.right;ea(l)&&ea(h)&&(s.beginPath(),s.moveTo(l[0],l[1]),s.lineTo(h[0],h[1]),o(4.4,Qo,4)),a(Ud,3.5,Mc,3),s.setLineDash([7,6]),a(Ud,3,"#96dfd6",2.5,!0),s.setLineDash([]),a(yg,2.6,Mc,2.4),n&&a(vg,1.15,"#b2fff3",.9),a(Fd,1.65,Mc,1.6);let u=0;for(let d=0;d<r.length;d++){let f=r[d];if(f){if(d>=91){let g=(d-(d<112?91:112))%4===0;c(f,g?2.45:1.65,g?Qo:"#efffff",Hs,.8)}else if(d>=23||d<3)c(f,d<3?2.1:1.15,"#e0fff9",Hs,.65);else{let g=d<=16?d%2===1:d<20,_=d>=17||d<5?3.3:4.8;c(f,_,g?Qo:"#fff",Hs,1.8)}u++}}for(let d of[l,h])ea(d)&&(c(d,11,Hs,Hs,5),c(d,11,null,Qo,3.2),c(d,4,"#fff"));return s.restore(),u}async function Bd(i,e,t,n,s){let r=E=>document.getElementById(E),o=i.video,a=document.createElement("canvas");if(o.seeking&&await new Promise((E,w)=>{let R=setTimeout(()=>w(Error("\u539F\u7247\u5B9A\u4F4D\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002")),5e3);o.addEventListener("seeked",()=>{clearTimeout(R),E()},{once:!0})}),o.readyState<2)throw Error("\u9700\u8981\u5148\u52A0\u8F7D\u539F\u7247");a.width=1600,a.height=1080;let c=a.getContext("2d"),l="#f3f8ff",h="#a4b9cf",u="#75edd3";function d(E,w,R,x,v=l,I=!1,D=1450){c.fillStyle=v,c.font=(I?"600 ":"")+x+'px "Segoe UI","Microsoft YaHei",sans-serif',c.fillText(E,w,R,D)}let f=(E,w,R,x,v)=>{c.fillStyle=v,c.fillRect(E,w,R,x)};function g(E,w,R,x,v,I,D){let G=Math.min(I/w,D/R);c.drawImage(E,x+(I-G*w)/2,v+(D-G*R)/2,G*w,G*R)}f(0,0,1600,1080,"#0b121c"),d("\u52A8\u4F5C\u7814\u7A76\u5BA4    /    MOTION STUDIO",50,55,21,u,!0),d(r("title").textContent+"    \xB7    "+i.name,50,113,36,l,!0,1020),d("\u539F\u7247\u65F6\u95F4  "+i.frames[e].t.toFixed(2)+" s   /   \u7B2C "+(e+1)+" \u5E27",1165,107,24,h);let _=152,m=740,p=720;f(50,_,m,p,"#121f2d");let M=c.createRadialGradient(1180,494,55,1180,494,560);M.addColorStop(0,"#283f54"),M.addColorStop(1,"#101a28"),f(810,_,m,p,M),d(n?"01   \u539F\u7247\u4E0E\u5173\u952E\u70B9":"01   \u539F\u7247",80,199,22,h,!0);let b=i.ik&&r("forces").classList.contains("on")&&!r("bones").classList.contains("on");d(b?"02   OpenSim IK   /   \u5047\u8BBE\u8D1F\u91CD "+i.kg+" kg   \xB7   \u808C\u8089\u62C9\u529B\u4F30\u8BA1":"02   \u4E09\u7EF4\u59FF\u6001\u4F30\u8BA1",840,199,22,h,!0),g(o,o.videoWidth,o.videoHeight,70,221,700,627),n&&g(r("overlay"),o.videoWidth,o.videoHeight,70,221,700,627);let y=t();g(y,y.width,y.height,825,198,710,670),d(i.ex.joint+"  "+r("metricVal").textContent,50,928,30,u,!0),d(r("phase").textContent+"    "+r("count").textContent,496,927,26,l,!0);let A=[["\u4E3B\u529B","#ff7562"],["\u534F\u540C","#ffca56"],["\u7A33\u5B9A","#48ddc9"]];if(b)if(!os(i.sim,e))d("\u529B\u77E9\u6B8B\u5DEE\u8D85\u8FC7 1 N\xB7m\uFF0C\u5DF2\u9690\u85CF\u62C9\u529B",1120,926,22,"#ffbe67");else{let E=c.createLinearGradient(1110,0,1450,0);i.sim.scale.forEach(([w,R],x)=>E.addColorStop(x/(i.sim.scale.length-1),R)),f(1110,913,340,9,E),d("0",1080,925,20),d("1900 N",1467,925,20)}else if(i.ex.muscles.length&&!r("bones").classList.contains("on"))for(let E=0;E<3;E++){let[w,R]=A[E],x=1148+E*140;c.fillStyle=R,c.beginPath(),c.arc(x,918,8,0,2*Math.PI),c.fill(),d(w,x+19,926,22)}return d(b?"Gait2392 \u6A21\u578B\u4F30\u8BA1\uFF0C\u672A\u5B9E\u6D4B\u808C\u529B\u3002\u53CC\u4FA7\u5BF9\u79F0\uFF0C\u8272\u6807\u5206\u6BB5\u63D2\u503C\uFF0C\u5171\u7528\u5206\u533A\u53D6\u5355\u675F\u6700\u5927\u503C\u3002   "+r("limitsIK").textContent:s+"   \xB7   \u808C\u8089\u989C\u8272\u4EC5\u4E3A\u4F5C\u7528\u793A\u610F\uFF0C\u672A\u6D4B\u808C\u529B\u3002",50,979,21,h,!1,1490),d(i.example?i.example.credit+"    /    \u89C6\u9891\u88C1\u526A\u4E0E\u6807\u6CE8 \xB7 \u540C\u8BB8\u53EF\u5171\u4EAB":"\u89C6\u9891\u59FF\u6001\u4F30\u8BA1    /    MediaPipe Pose Landmarker",50,1036,18,h),d("\u89E3\u5256\u6A21\u578B  human-muscle-rig \xB7 Robin Neubauer / BodyParts3D \xB7 CC BY 4.0",866,1036,17,h,!1,670),new Promise((E,w)=>a.toBlob(R=>R?E(R):w(Error("\u5BF9\u7167\u56FE\u751F\u6210\u5931\u8D25")),"image/png"))}var Zi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Tf=0,ah=1,wf=2;var lh=1,Ef=2,fi=3,Gn=0,rn=1,gn=2,Pi=0,ds=1,ch=2,hh=3,uh=4,Af=5,Xi=100,Rf=101,Cf=102,If=103,Pf=104,Lf=200,Df=201,Nf=202,Uf=203,Ea=204,Aa=205,Ff=206,Of=207,Bf=208,kf=209,zf=210,Vf=211,Hf=212,Gf=213,Wf=214,Xa=0,qa=1,Ya=2,fs=3,Za=4,Ka=5,ja=6,Ja=7,dh=0,Xf=1,qf=2,Li=0,Yf=1,Zf=2,Kf=3,jf=4,Jf=5,$f=6,Qf=7,Kc="attached",ep="detached",fh=300,Ss=301,Ts=302,$a=303,Qa=304,Lo=306,qi=1e3,ii=1001,sr=1002,Ht=1003,el=1004;var ws=1005;var sn=1006,vr=1007;var qn=1008;var Yn=1009,ph=1010,mh=1011,Mr=1012,tl=1013,ji=1014,Pn=1015,br=1016,nl=1017,il=1018,Sr=1020,gh=35902,_h=35899,xh=1021,yh=1022,on=1023,rr=1026,Tr=1027,sl=1028,rl=1029,vh=1030,ol=1031;var al=1033,Do=33776,No=33777,Uo=33778,Fo=33779,ll=35840,cl=35841,hl=35842,ul=35843,dl=36196,fl=37492,pl=37496,ml=37808,gl=37809,_l=37810,xl=37811,yl=37812,vl=37813,Ml=37814,bl=37815,Sl=37816,Tl=37817,wl=37818,El=37819,Al=37820,Rl=37821,Cl=36492,Il=36494,Pl=36495,Ll=36283,Dl=36284,Nl=36285,Ul=36286;var ps=2300,ms=2301,wa=2302,jc=2400,Jc=2401,$c=2402,tp=2500;var Mh=0,Oo=1,wr=2,np=3200,ip=3201;var bh=0,sp=1,Di="",wt="srgb",Gt="srgb-linear",no="linear",ot="srgb";var us=7680;var Qc=519,rp=512,op=513,ap=514,Sh=515,lp=516,cp=517,hp=518,up=519,Ra=35044;var Th="300 es",Vn=2e3,io=2001;var ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kd=1234567,eo=Math.PI/180,gs=180/Math.PI;function Hn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Ze(i,e,t){return Math.max(e,Math.min(t,i))}function wh(i,e){return(i%e+e)%e}function bg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Sg(i,e,t){return i!==e?(t-i)/(e-i):0}function to(i,e,t){return(1-t)*i+t*e}function Tg(i,e,t,n){return to(i,e,1-Math.exp(-t*n))}function wg(i,e=1){return e-Math.abs(wh(i,e*2)-e)}function Eg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ag(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Rg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Cg(i,e){return i+Math.random()*(e-i)}function Ig(i){return i*(.5-Math.random())}function Pg(i){i!==void 0&&(kd=i);let e=kd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Lg(i){return i*eo}function Dg(i){return i*gs}function Ng(i){return(i&i-1)===0&&i!==0}function Ug(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Og(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var wn={DEG2RAD:eo,RAD2DEG:gs,generateUUID:Hn,clamp:Ze,euclideanModulo:wh,mapLinear:bg,inverseLerp:Sg,lerp:to,damp:Tg,pingpong:wg,smoothstep:Eg,smootherstep:Ag,randInt:Rg,randFloat:Cg,randFloatSpread:Ig,seededRandom:Pg,degToRad:Lg,radToDeg:Dg,isPowerOfTwo:Ng,ceilPowerOfTwo:Ug,floorPowerOfTwo:Fg,setQuaternionFromProperEuler:Og,normalize:rt,denormalize:zn},De=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*_,M=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let A=Math.sqrt(b),E=Math.atan2(A,p*M);m=Math.sin(m*E)/A,a=Math.sin(a*E)/A}let y=a*M;if(c=c*m+d*y,l=l*m+f*y,h=h*m+g*y,u=u*m+_*y,m===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bc.copy(this).projectOnVector(e),this.sub(bc)}reflect(e){return this.sub(bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ze(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new N,zd=new Lt,We=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],M=s[1],b=s[4],y=s[7],A=s[2],E=s[5],w=s[8];return r[0]=o*_+a*M+c*A,r[3]=o*m+a*b+c*E,r[6]=o*p+a*y+c*w,r[1]=l*_+h*M+u*A,r[4]=l*m+h*b+u*E,r[7]=l*p+h*y+u*w,r[2]=d*_+f*M+g*A,r[5]=d*m+f*b+g*E,r[8]=d*p+f*y+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=d*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Sc.makeScale(e,t)),this}rotate(e){return this.premultiply(Sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sc=new We;function Eh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dp(){let i=or("canvas");return i.style.display="block",i}var Vd={};function ar(i){i in Vd||(Vd[i]=!0,console.warn(i))}function fp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Hd=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bg(){let i={enabled:!0,workingColorSpace:Gt,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ot&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ot&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?no:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gt]:{primaries:e,whitePoint:n,transfer:no,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:Hd,fromXYZ:Gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),i}var $e=Bg();function wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,Ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=or("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=wi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(wi(t[n]/255)*255):t[n]=wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kg=0,lr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Tc(s[o].image)):r.push(Tc(s[o]))}else r=Tc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zg=0,wc=new N,Dt=class i extends ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,s=ii,r=sn,o=qn,a=on,c=Yn,l=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=Hn(),this.name="",this.source=new lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=fh;Dt.DEFAULT_ANISOTROPY=1;var tt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(f+1)/2,A=(p+1)/2,E=(h+d)/4,w=(u+_)/4,R=(g+m)/4;return b>y&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=w/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=R/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=w/r,s=R/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ze(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends ri{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Dt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new lr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},so=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pa=class extends Dt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(r,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ta.copy(n.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qr),na.subVectors(this.max,qr),Ws.subVectors(e.a,qr),Xs.subVectors(e.b,qr),qs.subVectors(e.c,qr),Bi.subVectors(Xs,Ws),ki.subVectors(qs,Xs),as.subVectors(Ws,qs);let t=[0,-Bi.z,Bi.y,0,-ki.z,ki.y,0,-as.z,as.y,Bi.z,0,-Bi.x,ki.z,0,-ki.x,as.z,0,-as.x,-Bi.y,Bi.x,0,-ki.y,ki.x,0,-as.y,as.x,0];return!Ec(t,Ws,Xs,qs,na)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,Ws,Xs,qs,na))?!1:(ia.crossVectors(Bi,ki),t=[ia.x,ia.y,ia.z],Ec(t,Ws,Xs,qs,na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},yi=[new N,new N,new N,new N,new N,new N,new N,new N],On=new N,ta=new Tn,Ws=new N,Xs=new N,qs=new N,Bi=new N,ki=new N,as=new N,qr=new N,na=new N,ia=new N,ls=new N;function Ec(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);let a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),c=e.dot(ls),l=t.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Vg=new Tn,Yr=new N,Ac=new N,un=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yr.subVectors(e,this.center);let t=Yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yr.copy(e.center).add(Ac)),this.expandByPoint(Yr.copy(e.center).sub(Ac))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},vi=new N,Rc=new N,sa=new N,zi=new N,Cc=new N,ra=new N,Ic=new N,ai=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rc.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),zi.copy(this.origin).sub(Rc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(sa),a=zi.dot(this.direction),c=-zi.dot(sa),l=zi.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rc).addScaledVector(sa,d),f}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,r){Cc.subVectors(t,e),ra.subVectors(n,e),Ic.crossVectors(Cc,ra);let o=this.direction.dot(Ic),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;zi.subVectors(this.origin,e);let c=a*this.direction.dot(ra.crossVectors(zi,ra));if(c<0)return null;let l=a*this.direction.dot(Cc.cross(zi));if(l<0||c+l>o)return null;let h=-a*zi.dot(Ic);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class i{constructor(e,t,n,s,r,o,a,c,l,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d+_*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hg,e,Gg)}lookAt(e,t,n){let s=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Vi.crossVectors(n,Mn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Vi.crossVectors(n,Mn)),Vi.normalize(),oa.crossVectors(Mn,Vi),s[0]=Vi.x,s[4]=oa.x,s[8]=Mn.x,s[1]=Vi.y,s[5]=oa.y,s[9]=Mn.y,s[2]=Vi.z,s[6]=oa.z,s[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],b=n[7],y=n[11],A=n[15],E=s[0],w=s[4],R=s[8],x=s[12],v=s[1],I=s[5],D=s[9],G=s[13],F=s[2],B=s[6],H=s[10],j=s[14],k=s[3],z=s[7],K=s[11],te=s[15];return r[0]=o*E+a*v+c*F+l*k,r[4]=o*w+a*I+c*B+l*z,r[8]=o*R+a*D+c*H+l*K,r[12]=o*x+a*G+c*j+l*te,r[1]=h*E+u*v+d*F+f*k,r[5]=h*w+u*I+d*B+f*z,r[9]=h*R+u*D+d*H+f*K,r[13]=h*x+u*G+d*j+f*te,r[2]=g*E+_*v+m*F+p*k,r[6]=g*w+_*I+m*B+p*z,r[10]=g*R+_*D+m*H+p*K,r[14]=g*x+_*G+m*j+p*te,r[3]=M*E+b*v+y*F+A*k,r[7]=M*w+b*I+y*B+A*z,r[11]=M*R+b*D+y*H+A*K,r[15]=M*x+b*G+y*j+A*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-t*c*u+t*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,b=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,y=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,A=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,E=t*M+n*b+s*y+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return e[0]=M*w,e[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*w,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*w,e[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*w,e[4]=b*w,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*w,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*w,e[7]=(o*d*r-h*c*r+h*s*l-t*d*l-o*s*f+t*c*f)*w,e[8]=y*w,e[9]=(g*u*r-h*_*r-g*n*f+t*_*f+h*n*p-t*u*p)*w,e[10]=(o*_*r-g*a*r+g*n*l-t*_*l-o*n*p+t*a*p)*w,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*w,e[12]=A*w,e[13]=(h*_*s-g*u*s+g*n*d-t*_*d-h*n*m+t*u*m)*w,e[14]=(g*a*s-o*_*s-g*n*c+t*_*c+o*n*m-t*a*m)*w,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*d+t*a*d)*w,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,M=c*l,b=c*h,y=c*u,A=n.x,E=n.y,w=n.z;return s[0]=(1-(_+p))*A,s[1]=(f+y)*A,s[2]=(g-b)*A,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+b)*w,s[9]=(m-M)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),a=Ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bn.copy(this);let l=1/r,h=1/o,u=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,t.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Vn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Vn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===io)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Vn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Vn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===io)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ys=new N,Bn=new He,Hg=new N(0,0,0),Gg=new N(1,1,1),Vi=new N,oa=new N,Mn=new N,Wd=new He,Xd=new Lt,Wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xd.setFromEuler(this),this.setFromQuaternion(Xd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wg=0,qd=new N,Zs=new Lt,Mi=new He,aa=new N,Zr=new N,Xg=new N,qg=new Lt,Yd=new N(1,0,0),Zd=new N(0,1,0),Kd=new N(0,0,1),jd={type:"added"},Yg={type:"removed"},Ks={type:"childadded",child:null},Pc={type:"childremoved",child:null},gt=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new Wn,n=new Lt,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new We}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Yd,e)}rotateY(e){return this.rotateOnAxis(Zd,e)}rotateZ(e){return this.rotateOnAxis(Kd,e)}translateOnAxis(e,t){return qd.copy(e).applyQuaternion(this.quaternion),this.position.add(qd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yd,e)}translateY(e){return this.translateOnAxis(Zd,e)}translateZ(e){return this.translateOnAxis(Kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?aa.copy(e):aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Zr,aa,this.up):Mi.lookAt(aa,Zr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Zs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jd),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yg),Pc.child=e,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jd),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,e,Xg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,qg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};gt.DEFAULT_UP=new N(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new N,bi=new N,Lc=new N,Si=new N,js=new N,Js=new N,Jd=new N,Dc=new N,Nc=new N,Uc=new N,Fc=new tt,Oc=new tt,Bc=new tt,Wi=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kn.subVectors(e,t),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kn.subVectors(s,t),bi.subVectors(n,t),Lc.subVectors(e,t);let o=kn.dot(kn),a=kn.dot(bi),c=kn.dot(Lc),l=bi.dot(bi),h=bi.dot(Lc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Si.x),c.addScaledVector(o,Si.y),c.addScaledVector(a,Si.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Fc.setScalar(0),Oc.setScalar(0),Bc.setScalar(0),Fc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,n),Bc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Fc,r.x),o.addScaledVector(Oc,r.y),o.addScaledVector(Bc,r.z),o}static isFrontFacing(e,t,n,s){return kn.subVectors(n,t),bi.subVectors(e,t),kn.cross(bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),kn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,n),Js.subVectors(r,n),Dc.subVectors(e,n);let c=js.dot(Dc),l=Js.dot(Dc);if(c<=0&&l<=0)return t.copy(n);Nc.subVectors(e,s);let h=js.dot(Nc),u=Js.dot(Nc);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(js,o);Uc.subVectors(e,r);let f=js.dot(Uc),g=Js.dot(Uc);if(g>=0&&f<=g)return t.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Js,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Jd.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Jd,a);let p=1/(m+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(js,o).addScaledVector(Js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},la={h:0,s:0,l:0};function kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=wh(e,1),t=Ze(t,0,1),n=Ze(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=kc(o,r,e+1/3),this.g=kc(o,r,e),this.b=kc(o,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=wt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){let n=pp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return $e.workingToColorSpace(Zt.copy(this),e),Math.round(Ze(Zt.r*255,0,255))*65536+Math.round(Ze(Zt.g*255,0,255))*256+Math.round(Ze(Zt.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,s=Zt.g,r=Zt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=wt){$e.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,s=Zt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(la);let n=to(Hi.h,la.h,t),s=to(Hi.s,la.s,t),r=to(Hi.l,la.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new Ue;Ue.NAMES=pp;var Zg=0,dn=class extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=ds,this.side=Gn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=Aa,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==Gn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ea&&(n.blendSrc=this.blendSrc),this.blendDst!==Aa&&(n.blendDst=this.blendDst),this.blendEquation!==Xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fn=class extends dn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new N,ca=new De,Kg=0,Pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ra,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ra&&(e.usage=this.usage),e}};var ro=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oo=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Et=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},jg=0,Cn=new He,zc=new gt,$s=new N,bn=new Tn,Kr=new Tn,kt=new N,Kt=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eh(e)?oo:ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return zc.lookAt(e),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Kr.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(bn.min,Kr.min),bn.expandByPoint(kt),kt.addVectors(bn.max,Kr.max),bn.expandByPoint(kt)):(bn.expandByPoint(Kr.min),bn.expandByPoint(Kr.max))}bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)kt.fromBufferAttribute(a,l),c&&($s.fromBufferAttribute(e,l),kt.add($s)),s=Math.max(s,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new N,c[R]=new N;let l=new N,h=new N,u=new N,d=new De,f=new De,g=new De,_=new N,m=new N;function p(R,x,v){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,x),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,x),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),a[R].add(_),a[x].add(_),a[v].add(_),c[R].add(m),c[x].add(m),c[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,x=M.length;R<x;++R){let v=M[R],I=v.start,D=v.count;for(let G=I,F=I+D;G<F;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let b=new N,y=new N,A=new N,E=new N;function w(R){A.fromBufferAttribute(s,R),E.copy(A);let x=a[R];b.copy(x),b.sub(A.multiplyScalar(A.dot(x))).normalize(),y.crossVectors(E,x);let I=y.dot(c[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,I)}for(let R=0,x=M.length;R<x;++R){let v=M[R],I=v.start,D=v.count;for(let G=I,F=I+D;G<F;G+=3)w(e.getX(G+0)),w(e.getX(G+1)),w(e.getX(G+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new Pt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$d=new He,cs=new ai,ha=new un,Qd=new N,ua=new N,da=new N,fa=new N,Vc=new N,pa=new N,ef=new N,ma=new N,At=class extends gt{constructor(e=new Kt,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){pa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Vc.fromBufferAttribute(u,e),o?pa.addScaledVector(Vc,h):pa.addScaledVector(Vc.sub(t),h))}t.add(pa)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(ha.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ha,Qd)===null||cs.origin.distanceToSquared(Qd)>(e.far-e.near)**2))&&($d.copy(r).invert(),cs.copy(e.ray).applyMatrix4($d),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,A=b;y<A;y+=3){let E=a.getX(y),w=a.getX(y+1),R=a.getX(y+2);s=ga(this,p,e,n,l,h,u,E,w,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=ga(this,o,e,n,l,h,u,M,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,A=b;y<A;y+=3){let E=y,w=y+1,R=y+2;s=ga(this,p,e,n,l,h,u,E,w,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=m,b=m+1,y=m+2;s=ga(this,o,e,n,l,h,u,M,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Jg(i,e,t,n,s,r,o,a){let c;if(e.side===rn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Gn,a),c===null)return null;ma.copy(a),ma.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ma);return l<t.near||l>t.far?null:{distance:l,point:ma.clone(),object:i}}function ga(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ua),i.getVertexPosition(c,da),i.getVertexPosition(l,fa);let h=Jg(i,e,t,n,ua,da,fa,ef);if(h){let u=new N;Wi.getBarycoord(ef,ua,da,fa,u),s&&(h.uv=Wi.getInterpolatedAttribute(s,a,c,l,u,new De)),r&&(h.uv1=Wi.getInterpolatedAttribute(r,a,c,l,u,new De)),o&&(h.normal=Wi.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new N,materialIndex:0};Wi.getNormal(ua,da,fa,d.normal),h.face=d,h.barycoord=u}return h}var hr=class i extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(h,3)),this.setAttribute("uv",new Et(u,2));function g(_,m,p,M,b,y,A,E,w,R,x){let v=y/w,I=A/R,D=y/2,G=A/2,F=E/2,B=w+1,H=R+1,j=0,k=0,z=new N;for(let K=0;K<H;K++){let te=K*I-G;for(let me=0;me<B;me++){let ve=me*v-D;z[_]=ve*M,z[m]=te*b,z[p]=F,l.push(z.x,z.y,z.z),z[_]=0,z[m]=0,z[p]=E>0?1:-1,h.push(z.x,z.y,z.z),u.push(me/w),u.push(1-K/R),j+=1}}for(let K=0;K<R;K++)for(let te=0;te<w;te++){let me=d+te+B*K,ve=d+te+B*(K+1),Te=d+(te+1)+B*(K+1),ye=d+(te+1)+B*K;c.push(me,ve,ye),c.push(ve,Te,ye),k+=6}a.addGroup(f,k,x),f+=k,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function $g(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ah(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var mp={clone:Es,merge:jt},Qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends dn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qg,this.fragmentShader=e0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=$g(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ao=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new N,tf=new De,nf=new De,zt=class extends ao{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gs*2*Math.atan(Math.tan(eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,tf,nf),t.subVectors(nf,tf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(eo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Qs=-90,er=1,La=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(Qs,er,e,t);s.layers=this.layers,this.add(s);let r=new zt(Qs,er,e,t);r.layers=this.layers,this.add(r);let o=new zt(Qs,er,e,t);o.layers=this.layers,this.add(o);let a=new zt(Qs,er,e,t);a.layers=this.layers,this.add(a);let c=new zt(Qs,er,e,t);c.layers=this.layers,this.add(c);let l=new zt(Qs,er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===io)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},lo=class extends Dt{constructor(e=[],t=Ss,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Da=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new lo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hr(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Pi});r.uniforms.tEquirect.value=t;let o=new At(s,r),a=t.minFilter;return t.minFilter===qn&&(t.minFilter=sn),new La(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Sn=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},t0={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var co=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},dr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ra,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},nn=new N,fr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var sf=new N,rf=new tt,of=new tt,n0=new N,af=new He,_a=new N,Hc=new un,lf=new He,Gc=new ai,ho=class extends At{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kc,this.bindMatrix=new He,this.bindMatrixInverse=new He,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_a),this.boundingBox.expandByPoint(_a)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,_a),this.boundingSphere.expandByPoint(_a)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hc.copy(this.boundingSphere),Hc.applyMatrix4(s),e.ray.intersectsSphere(Hc)!==!1&&(lf.copy(s).invert(),Gc.copy(e.ray).applyMatrix4(lf),!(this.boundingBox!==null&&Gc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;rf.fromBufferAttribute(s.attributes.skinIndex,e),of.fromBufferAttribute(s.attributes.skinWeight,e),sf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=of.getComponent(r);if(o!==0){let a=rf.getComponent(r);af.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(n0.copy(sf).applyMatrix4(af),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},pr=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},_s=class extends Dt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Ht,h=Ht,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cf=new He,i0=new He,uo=class i{constructor(e=[],t=[]){this.uuid=Hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new He)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new He;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:i0;cf.multiplyMatrices(a,t[r]),cf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _s(t,e,e,on,Pn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new pr),this.bones.push(o),this.boneInverses.push(new He().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Yi=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},tr=new He,hf=new He,xa=[],uf=new Tn,s0=new He,jr=new At,Jr=new un,fo=class extends At{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,s0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),uf.copy(e.boundingBox).applyMatrix4(tr),this.boundingBox.union(uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,tr),Jr.copy(e.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Jr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),e.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),hf.multiplyMatrices(n,tr),jr.matrixWorld=hf,jr.raycast(e,xa);for(let o=0,a=xa.length;o<a;o++){let c=xa[o];c.instanceId=r,c.object=this,t.push(c)}xa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(s*this.count),s,this.count,sl,Pn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wc=new N,r0=new N,o0=new We,In=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wc.subVectors(n,t).cross(r0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||o0.getNormalMatrix(e),s=this.coplanarPoint(Wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},hs=new un,a0=new De(.5,.5),ya=new N,mr=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,o=new In){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Vn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],b=r[13],y=r[14],A=r[15];if(s[0].setComponents(l-o,f-h,p-g,A-M).normalize(),s[1].setComponents(l+o,f+h,p+g,A+M).normalize(),s[2].setComponents(l+a,f+u,p+_,A+b).normalize(),s[3].setComponents(l-a,f-u,p-_,A-b).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,f-d,p-m,A-y).normalize();else if(s[4].setComponents(l-c,f-d,p-m,A-y).normalize(),t===Vn)s[5].setComponents(l+c,f+d,p+m,A+y).normalize();else if(t===io)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(e){hs.center.set(0,0,0);let t=a0.distanceTo(e.center);return hs.radius=.7071067811865476+t,hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var xs=class extends dn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Na=new N,Ua=new N,df=new He,$r=new ai,va=new un,Xc=new N,ff=new N,ys=class extends gt{constructor(e=new Kt,t=new xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Na.fromBufferAttribute(t,s-1),Ua.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Na.distanceTo(Ua);e.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(s),va.radius+=r,e.ray.intersectsSphere(va)===!1)return;df.copy(s).invert(),$r.copy(e.ray).applyMatrix4(df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=h.getX(_),M=h.getX(_+1),b=Ma(this,e,$r,c,p,M,_);b&&t.push(b)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(f),p=Ma(this,e,$r,c,_,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){let p=Ma(this,e,$r,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Ma(this,e,$r,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ma(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Na.fromBufferAttribute(a,s),Ua.fromBufferAttribute(a,r),t.distanceSqToSegment(Na,Ua,Xc,ff)>n)return;Xc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xc);if(!(l<e.near||l>e.far))return{distance:l,point:ff.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var pf=new N,mf=new N,gr=class extends ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)pf.fromBufferAttribute(t,s),mf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pf.distanceTo(mf);e.setAttribute("lineDistance",new Et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},po=class extends ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},_r=class extends dn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gf=new He,eh=new ai,ba=new un,Sa=new N,mo=class extends gt{constructor(e=new Kt,t=new _r){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,e.ray.intersectsSphere(ba)===!1)return;gf.copy(s).invert(),eh.copy(e.ray).applyMatrix4(gf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,_=f;g<_;g++){let m=l.getX(g);Sa.fromBufferAttribute(u,m),_f(Sa,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,_=f;g<_;g++)Sa.fromBufferAttribute(u,g),_f(Sa,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function _f(i,e,t,n,s,r,o){let a=eh.distanceSqToPoint(i);if(a<t){let c=new N;eh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var go=class extends Dt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},_o=class extends Dt{constructor(e,t,n=ji,s,r,o,a=Ht,c=Ht,l,h=rr,u=1){if(h!==rr&&h!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},xo=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var yo=class i extends Kt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;M(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Et(u,3)),this.setAttribute("normal",new Et(d,3)),this.setAttribute("uv",new Et(f,2));function M(){let y=new N,A=new N,E=0,w=(t-e)/n;for(let R=0;R<=r;R++){let x=[],v=R/r,I=v*(t-e)+e;for(let D=0;D<=s;D++){let G=D/s,F=G*c+a,B=Math.sin(F),H=Math.cos(F);A.x=I*B,A.y=-v*n+m,A.z=I*H,u.push(A.x,A.y,A.z),y.set(B,w,H).normalize(),d.push(y.x,y.y,y.z),f.push(G,1-v),x.push(g++)}_.push(x)}for(let R=0;R<s;R++)for(let x=0;x<r;x++){let v=_[x][R],I=_[x+1][R],D=_[x+1][R+1],G=_[x][R+1];(e>0||x!==0)&&(h.push(v,I,G),E+=3),(t>0||x!==r-1)&&(h.push(I,D,G),E+=3)}l.addGroup(p,E,0),p+=E}function b(y){let A=g,E=new De,w=new N,R=0,x=y===!0?e:t,v=y===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let I=g;for(let D=0;D<=s;D++){let F=D/s*c+a,B=Math.cos(F),H=Math.sin(F);w.x=x*H,w.y=m*v,w.z=x*B,u.push(w.x,w.y,w.z),d.push(0,v,0),E.x=B*.5+.5,E.y=H*.5*v+.5,f.push(E.x,E.y),g++}for(let D=0;D<s;D++){let G=A+D,F=I+D;y===!0?h.push(F,F+1,G):h.push(F+1,F,G),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var vs=class i extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let b=0;b<l;b++){let y=b*u-r;g.push(y,-M,0),_.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let b=M+l*p,y=M+l*(p+1),A=M+1+l*(p+1),E=M+1+l*p;f.push(b,y,E),f.push(y,A,E)}this.setIndex(f),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},vo=class i extends Kt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/s,f=new N,g=new De;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let M=p+m,b=M,y=M+n+1,A=M+n+2,E=M+1;a.push(b,y,E),a.push(y,A,E)}}this.setIndex(a),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(l,3)),this.setAttribute("uv",new Et(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var li=class extends dn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pn=class extends li{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fa=class extends dn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oa=class extends dn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ta(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function l0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function c0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function xf(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function gp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Ei=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ba=class extends Ei{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jc:r=e,a=2*t-n;break;case $c:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jc:o=e,c=2*n-t;break;case $c:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,M=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let A=0;A!==a;++A)r[A]=p*o[h+A]+M*o[l+A]+b*o[c+A]+y*o[u+A];return r}},ka=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},za=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ta(t,this.TimeBufferType),this.values=Ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ta(e.times,Array),values:Ta(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ba(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case ms:t=this.InterpolantFactoryMethodLinear;break;case wa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return ms;case this.InterpolantFactoryMethodSmooth:return wa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&l0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=ms;var Ai=class extends mn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=ps;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Mo.prototype.ValueTypeName="color";var ci=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};ci.prototype.ValueTypeName="number";var Va=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)Lt.slerpFlat(r,0,o,l-a,o,l,c);return r}},hi=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}};hi.prototype.ValueTypeName="quaternion";hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends mn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=ps;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};ui.prototype.ValueTypeName="vector";var bo=class{constructor(e="",t=-1,n=[],s=tp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Hn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(u0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(mn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=c0(c);c=xf(c,1,h),l=xf(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ci(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,f,g,_){if(f.length!==0){let m=[],p=[];gp(f,m,p,g),m.length!==0&&_.push(new u(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let _=0;_<d[g].morphTargets.length;_++)f[d[g].morphTargets[_]]=-1;for(let _ in f){let m=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){let b=d[g];m.push(b.time),p.push(b.morphTarget===_?1:0)}s.push(new ci(".morphTargetInfluence["+_+"]",m,p))}c=f.length*o}else{let f=".bones["+t[u].name+"]";n(ui,f+".position",d,"pos",s),n(hi,f+".quaternion",d,"rot",s),n(ui,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function h0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ci;case"vector":case"vector2":case"vector3":case"vector4":return ui;case"color":return Mo;case"quaternion":return hi;case"bool":case"boolean":return Ai;case"string":return Ri}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function u0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=h0(i.type);if(i.times===void 0){let t=[],n=[];gp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ha=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_p=new Ha,di=class{constructor(e){this.manager=e!==void 0?e:_p,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ti={},th=class extends Error{constructor(e,t){super(e),this.response=t}},xr=class extends di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=si.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Ti[e]!==void 0){Ti[e].push({onLoad:t,onProgress:n,onError:s});return}Ti[e]=[],Ti[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Ti[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,_=0,m=new ReadableStream({start(p){M();function M(){u.read().then(({done:b,value:y})=>{if(b)p.close();else{_+=y.byteLength;let A=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:f});for(let E=0,w=h.length;E<w;E++){let R=h[E];R.onProgress&&R.onProgress(A)}p.enqueue(y),M()}},b=>{p.error(b)})}}});return new Response(m)}else throw new th(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{si.add(`file:${e}`,l);let h=Ti[e];delete Ti[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Ti[e];if(h===void 0)throw this.manager.itemError(e),l;delete Ti[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var nr=new WeakMap,Ga=class extends di{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=si.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=nr.get(o);u===void 0&&(u=[],nr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=or("img");function c(){h(),t&&t(this);let u=nr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}nr.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),si.remove(`image:${e}`);let d=nr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}nr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),si.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var So=class extends di{constructor(e){super(e)}load(e,t,n,s){let r=new Dt,o=new Ga(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ms=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},To=class extends Ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},qc=new He,yf=new N,vf=new N,wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mr,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(yf),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nh=class extends wo{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=gs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Eo=class extends Ms{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Mf=new He,Qr=new N,Yc=new N,ih=class extends wo{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new De(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Qr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Qr),Yc.copy(n.position),Yc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Yc),n.updateMatrixWorld(),s.makeTranslation(-Qr.x,-Qr.y,-Qr.z),Mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mf,n.coordinateSystem,n.reversedDepth)}},Ao=class extends Ms{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ci=class extends ao{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sh=class extends wo{constructor(){super(new Ci(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends Ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new sh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ii=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Zc=new WeakMap,Ro=class extends di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=si.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(Zc.has(o)===!0)s&&s(Zc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return si.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Zc.set(c,l),si.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});si.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Wa=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Rh="\\[\\]\\.:\\/",d0=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",f0="[^"+Rh.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",Ch),m0=/(WCOD+)?/.source.replace("WCOD",f0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),_0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),x0=new RegExp("^"+p0+m0+g0+_0+"$"),y0=["material","materials","bones","map"],rh=class{constructor(e,t,n){let s=n||ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(e){let t=x0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);y0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=rh;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mb=new Float32Array(1);var bf=new He,Co=class{constructor(e,t,n=0,s=1/0){this.ray=new ai(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bf),this}intersectObject(e,t=!0,n=[]){return oh(e,this,n,t),n.sort(Sf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)oh(e[s],this,n,t);return n.sort(Sf),n}};function Sf(i,e){return i.distance-e.distance}function oh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)oh(r[o],e,t,!0)}}var yr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Io=class extends gr{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ue(n),s=new Ue(s);let r=t/2,o=e/t,a=e/2,c=[],l=[];for(let d=0,f=0,g=-a;d<=t;d++,g+=o){c.push(-a,0,g,a,0,g),c.push(g,0,-a,g,0,a);let _=d===r?n:s;_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3}let h=new Kt;h.setAttribute("position",new Et(c,3)),h.setAttribute("color",new Et(l,3));let u=new xs({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Po=class extends ri{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ih(i,e,t,n){let s=v0(n);switch(t){case xh:return i*e;case sl:return i*e/s.components*s.byteLength;case rl:return i*e/s.components*s.byteLength;case vh:return i*e*2/s.components*s.byteLength;case ol:return i*e*2/s.components*s.byteLength;case yh:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case al:return i*e*4/s.components*s.byteLength;case Do:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uo:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:case ul:return Math.max(i,16)*Math.max(e,8)/4;case ll:case hl:return Math.max(i,8)*Math.max(e,8)/2;case dl:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cl:case Il:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function v0(i){switch(i){case Yn:case ph:return{byteLength:1,components:1};case Mr:case mh:case br:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case ji:case tl:case Pn:return{byteLength:4,components:1};case gh:case _h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Vp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function b0(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T0=`#ifdef USE_ALPHAHASH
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
#endif`,w0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,R0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,q0=`#define PI 3.141592653589793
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
} // validated`,Y0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z0=`vec3 transformedNormal = objectNormal;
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
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",e_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,i_=`#ifdef USE_ENVMAP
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
#endif`,s_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h_=`#ifdef USE_GRADIENTMAP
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
}`,u_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p_=`uniform bool receiveShadow;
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
#endif`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,__=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v_=`PhysicalMaterial material;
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
#endif`,M_=`struct PhysicalMaterial {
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
}`,b_=`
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
#endif`,S_=`#if defined( RE_IndirectDiffuse )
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
#endif`,T_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,P_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L_=`#if defined( USE_POINTS_UV )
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
#endif`,D_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,O_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B_=`#ifdef USE_MORPHTARGETS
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
#endif`,k_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,X_=`#ifdef USE_NORMALMAP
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
#endif`,q_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ix=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ax=`float getShadowMask() {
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
}`,lx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ux=`#ifdef USE_SKINNING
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
#endif`,dx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,px=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gx=`#ifdef USE_TRANSMISSION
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
#endif`,_x=`#ifdef USE_TRANSMISSION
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sx=`uniform sampler2D t2D;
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
}`,Tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ex=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ax=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`#include <common>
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
}`,Cx=`#if DEPTH_PACKING == 3200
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
}`,Ix=`#define DISTANCE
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
}`,Px=`#define DISTANCE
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`uniform float scale;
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Bx=`#define LAMBERT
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
}`,kx=`#define LAMBERT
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
}`,zx=`#define MATCAP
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
}`,Vx=`#define MATCAP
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
}`,Hx=`#define NORMAL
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
}`,Gx=`#define NORMAL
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
}`,Wx=`#define PHONG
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
}`,Xx=`#define PHONG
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
}`,qx=`#define STANDARD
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
}`,Yx=`#define STANDARD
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
}`,Zx=`#define TOON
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
}`,Kx=`#define TOON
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
}`,jx=`uniform float size;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,$x=`#include <common>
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
}`,Qx=`uniform vec3 color;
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
}`,ey=`uniform float rotation;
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
}`,ty=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:S0,alphahash_pars_fragment:T0,alphamap_fragment:w0,alphamap_pars_fragment:E0,alphatest_fragment:A0,alphatest_pars_fragment:R0,aomap_fragment:C0,aomap_pars_fragment:I0,batching_pars_vertex:P0,batching_vertex:L0,begin_vertex:D0,beginnormal_vertex:N0,bsdfs:U0,iridescence_fragment:F0,bumpmap_pars_fragment:O0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:V0,color_fragment:H0,color_pars_fragment:G0,color_pars_vertex:W0,color_vertex:X0,common:q0,cube_uv_reflection_fragment:Y0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:K0,displacementmap_vertex:j0,emissivemap_fragment:J0,emissivemap_pars_fragment:$0,colorspace_fragment:Q0,colorspace_pars_fragment:e_,envmap_fragment:t_,envmap_common_pars_fragment:n_,envmap_pars_fragment:i_,envmap_pars_vertex:s_,envmap_physical_pars_fragment:m_,envmap_vertex:r_,fog_vertex:o_,fog_pars_vertex:a_,fog_fragment:l_,fog_pars_fragment:c_,gradientmap_pars_fragment:h_,lightmap_pars_fragment:u_,lights_lambert_fragment:d_,lights_lambert_pars_fragment:f_,lights_pars_begin:p_,lights_toon_fragment:g_,lights_toon_pars_fragment:__,lights_phong_fragment:x_,lights_phong_pars_fragment:y_,lights_physical_fragment:v_,lights_physical_pars_fragment:M_,lights_fragment_begin:b_,lights_fragment_maps:S_,lights_fragment_end:T_,logdepthbuf_fragment:w_,logdepthbuf_pars_fragment:E_,logdepthbuf_pars_vertex:A_,logdepthbuf_vertex:R_,map_fragment:C_,map_pars_fragment:I_,map_particle_fragment:P_,map_particle_pars_fragment:L_,metalnessmap_fragment:D_,metalnessmap_pars_fragment:N_,morphinstance_vertex:U_,morphcolor_vertex:F_,morphnormal_vertex:O_,morphtarget_pars_vertex:B_,morphtarget_vertex:k_,normal_fragment_begin:z_,normal_fragment_maps:V_,normal_pars_fragment:H_,normal_pars_vertex:G_,normal_vertex:W_,normalmap_pars_fragment:X_,clearcoat_normal_fragment_begin:q_,clearcoat_normal_fragment_maps:Y_,clearcoat_pars_fragment:Z_,iridescence_pars_fragment:K_,opaque_fragment:j_,packing:J_,premultiplied_alpha_fragment:$_,project_vertex:Q_,dithering_fragment:ex,dithering_pars_fragment:tx,roughnessmap_fragment:nx,roughnessmap_pars_fragment:ix,shadowmap_pars_fragment:sx,shadowmap_pars_vertex:rx,shadowmap_vertex:ox,shadowmask_pars_fragment:ax,skinbase_vertex:lx,skinning_pars_vertex:cx,skinning_vertex:hx,skinnormal_vertex:ux,specularmap_fragment:dx,specularmap_pars_fragment:fx,tonemapping_fragment:px,tonemapping_pars_fragment:mx,transmission_fragment:gx,transmission_pars_fragment:_x,uv_pars_fragment:xx,uv_pars_vertex:yx,uv_vertex:vx,worldpos_vertex:Mx,background_vert:bx,background_frag:Sx,backgroundCube_vert:Tx,backgroundCube_frag:wx,cube_vert:Ex,cube_frag:Ax,depth_vert:Rx,depth_frag:Cx,distanceRGBA_vert:Ix,distanceRGBA_frag:Px,equirect_vert:Lx,equirect_frag:Dx,linedashed_vert:Nx,linedashed_frag:Ux,meshbasic_vert:Fx,meshbasic_frag:Ox,meshlambert_vert:Bx,meshlambert_frag:kx,meshmatcap_vert:zx,meshmatcap_frag:Vx,meshnormal_vert:Hx,meshnormal_frag:Gx,meshphong_vert:Wx,meshphong_frag:Xx,meshphysical_vert:qx,meshphysical_frag:Yx,meshtoon_vert:Zx,meshtoon_frag:Kx,points_vert:jx,points_frag:Jx,shadow_vert:$x,shadow_frag:Qx,sprite_vert:ey,sprite_frag:ty},he={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},pi={basic:{uniforms:jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ue(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:jt([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:jt([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:jt([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new Ue(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:jt([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:jt([he.points,he.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:jt([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:jt([he.common,he.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:jt([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:jt([he.sprite,he.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:jt([he.common,he.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:jt([he.lights,he.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};pi.physical={uniforms:jt([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Fl={r:0,b:0,g:0},As=new Wn,ny=new He;function iy(i,e,t,n,s,r,o){let a=new Ue(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1,A=g(b);A===null?p(a,c):A&&A.isColor&&(p(A,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,y){let A=g(y);A&&(A.isCubeTexture||A.mapping===Lo)?(h===void 0&&(h=new At(new hr(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Es(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),As.copy(y.backgroundRotation),As.x*=-1,As.y*=-1,As.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ny.makeRotationFromEuler(As)),h.material.toneMapped=$e.getTransfer(A.colorSpace)!==ot,(u!==A||d!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new At(new vs(2,2),new Xn({name:"BackgroundMaterial",uniforms:Es(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=$e.getTransfer(A.colorSpace)!==ot,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,y){b.getRGB(Fl,Ah(i)),n.buffers.color.setClear(Fl.r,Fl.g,Fl.b,y,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:_,addToRenderList:m,dispose:M}}function sy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,I,D,G,F){let B=!1,H=u(G,D,I);r!==H&&(r=H,l(r.object)),B=f(v,G,D,F),B&&g(v,G,D,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(v,I,D,G),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,I,D){let G=D.wireframe===!0,F=n[v.id];F===void 0&&(F={},n[v.id]=F);let B=F[I.id];B===void 0&&(B={},F[I.id]=B);let H=B[G];return H===void 0&&(H=d(c()),B[G]=H),H}function d(v){let I=[],D=[],G=[];for(let F=0;F<t;F++)I[F]=0,D[F]=0,G[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:G,object:v,attributes:{},index:null}}function f(v,I,D,G){let F=r.attributes,B=I.attributes,H=0,j=D.getAttributes();for(let k in j)if(j[k].location>=0){let K=F[k],te=B[k];if(te===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(te=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(te=v.instanceColor)),K===void 0||K.attribute!==te||te&&K.data!==te.data)return!0;H++}return r.attributesNum!==H||r.index!==G}function g(v,I,D,G){let F={},B=I.attributes,H=0,j=D.getAttributes();for(let k in j)if(j[k].location>=0){let K=B[k];K===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(K=v.instanceColor));let te={};te.attribute=K,K&&K.data&&(te.data=K.data),F[k]=te,H++}r.attributes=F,r.attributesNum=H,r.index=G}function _(){let v=r.newAttributes;for(let I=0,D=v.length;I<D;I++)v[I]=0}function m(v){p(v,0)}function p(v,I){let D=r.newAttributes,G=r.enabledAttributes,F=r.attributeDivisors;D[v]=1,G[v]===0&&(i.enableVertexAttribArray(v),G[v]=1),F[v]!==I&&(i.vertexAttribDivisor(v,I),F[v]=I)}function M(){let v=r.newAttributes,I=r.enabledAttributes;for(let D=0,G=I.length;D<G;D++)I[D]!==v[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function b(v,I,D,G,F,B,H){H===!0?i.vertexAttribIPointer(v,I,D,F,B):i.vertexAttribPointer(v,I,D,G,F,B)}function y(v,I,D,G){_();let F=G.attributes,B=D.getAttributes(),H=I.defaultAttributeValues;for(let j in B){let k=B[j];if(k.location>=0){let z=F[j];if(z===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(z=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(z=v.instanceColor)),z!==void 0){let K=z.normalized,te=z.itemSize,me=e.get(z);if(me===void 0)continue;let ve=me.buffer,Te=me.type,ye=me.bytesPerElement,Z=Te===i.INT||Te===i.UNSIGNED_INT||z.gpuType===tl;if(z.isInterleavedBufferAttribute){let Q=z.data,de=Q.stride,Ee=z.offset;if(Q.isInstancedInterleavedBuffer){for(let ge=0;ge<k.locationSize;ge++)p(k.location+ge,Q.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ge=0;ge<k.locationSize;ge++)m(k.location+ge);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let ge=0;ge<k.locationSize;ge++)b(k.location+ge,te/k.locationSize,Te,K,de*ye,(Ee+te/k.locationSize*ge)*ye,Z)}else{if(z.isInstancedBufferAttribute){for(let Q=0;Q<k.locationSize;Q++)p(k.location+Q,z.meshPerAttribute);v.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Q=0;Q<k.locationSize;Q++)m(k.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let Q=0;Q<k.locationSize;Q++)b(k.location+Q,te/k.locationSize,Te,K,te*ye,te/k.locationSize*Q*ye,Z)}}else if(H!==void 0){let K=H[j];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(k.location,K);break;case 3:i.vertexAttrib3fv(k.location,K);break;case 4:i.vertexAttrib4fv(k.location,K);break;default:i.vertexAttrib1fv(k.location,K)}}}}M()}function A(){R();for(let v in n){let I=n[v];for(let D in I){let G=I[D];for(let F in G)h(G[F].object),delete G[F];delete I[D]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let I=n[v.id];for(let D in I){let G=I[D];for(let F in G)h(G[F].object),delete G[F];delete I[D]}delete n[v.id]}function w(v){for(let I in n){let D=n[I];if(D[v.id]===void 0)continue;let G=D[v.id];for(let F in G)h(G[F].object),delete G[F];delete D[v.id]}}function R(){x(),o=!0,r!==s&&(r=s,l(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:x,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function ry(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function oy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==on&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===br&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Yn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Pn&&!R)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:A,maxSamples:E}}function ay(i){let e=this,t=null,n=0,s=!1,r=!1,o=new In,a=new We,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,b=M*4,y=p.clippingState||null;c.value=y,y=h(g,d,b,f);for(let A=0;A!==b;++A)y[A]=t[A];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=f;b!==_;++b,y+=4)o.copy(u[b]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function ly(i){let e=new WeakMap;function t(o,a){return a===$a?o.mapping=Ss:a===Qa&&(o.mapping=Ts),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===$a||a===Qa)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Da(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ar=4,xp=[.125,.215,.35,.446,.526,.582],Is=20,Ph=new Ci,yp=new Ue,Lh=null,Dh=0,Nh=0,Uh=!1,Cs=(1+Math.sqrt(5))/2,Er=1/Cs,vp=[new N(-Cs,Er,0),new N(Cs,Er,0),new N(-Er,0,Cs),new N(Er,0,Cs),new N(0,Cs,-Er),new N(0,Cs,Er),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],cy=new N,kl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=cy}=r;Lh=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Nh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lh,Dh,Nh),this._renderer.xr.enabled=Uh,e.scissorTest=!1,Ol(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===Ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lh=this._renderer.getRenderTarget(),Dh=this._renderer.getActiveCubeFace(),Nh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:br,format:on,colorSpace:Gt,depthBuffer:!1},s=Mp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mp(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hy(r)),this._blurMaterial=uy(r,e,t)}return s}_compileMaterial(e){let t=new At(this._lodPlanes[0],e);this._renderer.compile(t,Ph)}_sceneToCubeUV(e,t,n,s,r){let c=new zt(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(yp),u.toneMapping=Li,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new fn({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1}),m=new At(new hr,_),p=!1,M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,p=!0):(_.color.copy(yp),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[b],r.y,r.z)):y===1?(c.up.set(0,0,l[b]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[b],r.z)):(c.up.set(0,l[b],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[b]));let A=this._cubeSize;Ol(s,y*A,b>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ss||e.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Ol(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Ph)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vp[(s-r-1)%vp.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new At(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Is-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Is;m>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Is}`);let p=[],M=0;for(let w=0;w<Is;++w){let R=w/_,x=Math.exp(-R*R/2);p.push(x),w===0?M+=x:w<m&&(M+=2*x)}for(let w=0;w<p.length;w++)p[w]=p[w]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;let y=this._sizeLods[s],A=3*y*(s>b-Ar?s-b+Ar:0),E=4*(this._cubeSize-y);Ol(t,A,E,3*y,2*y),c.setRenderTarget(t),c.render(u,Ph)}};function hy(i){let e=[],t=[],n=[],s=i,r=i-Ar+1+xp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ar?c=xp[o-i+Ar-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),b=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){let w=E%3*2/3-1,R=E>2?0:-1,x=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];M.set(x,_*g*E),b.set(d,m*g*E);let v=[E,E,E,E,E,E];y.set(v,p*g*E)}let A=new Kt;A.setAttribute("position",new Pt(M,_)),A.setAttribute("uv",new Pt(b,m)),A.setAttribute("faceIndex",new Pt(y,p)),e.push(A),s>Ar&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Mp(i,e,t){let n=new oi(i,e,t);return n.texture.mapping=Lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ol(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function uy(i,e,t){let n=new Float32Array(Is),s=new N(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function bp(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Sp(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Xh(){return`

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
	`}function dy(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===$a||c===Qa,h=c===Ss||c===Ts;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new kl(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new kl(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function fy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ar("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function py(i,e,t,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let b=0,y=M.length;b<y;b+=3){let A=M[b+0],E=M[b+1],w=M[b+2];d.push(A,E,E,w,w,A)}}else if(g!==void 0){let M=g.array;_=g.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let A=b+0,E=b+1,w=b+2;d.push(A,E,E,w,w,A)}}else return;let m=new(Eh(d)?oo:ro)(d,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function my(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function gy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function _y(i,e,t){let n=new WeakMap,s=new tt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let x=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let y=a.attributes.position.count*b,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*A*4*u),w=new so(E,y,A,u);w.type=Pn,w.needsUpdate=!0;let R=b*4;for(let v=0;v<u;v++){let I=m[v],D=p[v],G=M[v],F=y*A*4*v;for(let B=0;B<I.count;B++){let H=B*R;f===!0&&(s.fromBufferAttribute(I,B),E[F+H+0]=s.x,E[F+H+1]=s.y,E[F+H+2]=s.z,E[F+H+3]=0),g===!0&&(s.fromBufferAttribute(D,B),E[F+H+4]=s.x,E[F+H+5]=s.y,E[F+H+6]=s.z,E[F+H+7]=0),_===!0&&(s.fromBufferAttribute(G,B),E[F+H+8]=s.x,E[F+H+9]=s.y,E[F+H+10]=s.z,E[F+H+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:w,size:new De(y,A)},n.set(a,d),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function xy(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var Hp=new Dt,Tp=new _o(1,1),Gp=new so,Wp=new Pa,Xp=new lo,wp=[],Ep=[],Ap=new Float32Array(16),Rp=new Float32Array(9),Cp=new Float32Array(4);function Cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wp[s];if(r===void 0&&(r=new Float32Array(s),wp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Vl(i,e){let t=Ep[e];t===void 0&&(t=new Int32Array(e),Ep[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function Sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Cp.set(n),i.uniformMatrix2fv(this.addr,!1,Cp),Ut(t,n)}}function Ty(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Rp.set(n),i.uniformMatrix3fv(this.addr,!1,Rp),Ut(t,n)}}function wy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Ap.set(n),i.uniformMatrix4fv(this.addr,!1,Ap),Ut(t,n)}}function Ey(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function Iy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function Dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function Ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tp.compareFunction=Sh,r=Tp):r=Hp,t.setTexture2D(e||r,s)}function Uy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wp,s)}function Fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Xp,s)}function Oy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gp,s)}function By(i){switch(i){case 5126:return yy;case 35664:return vy;case 35665:return My;case 35666:return by;case 35674:return Sy;case 35675:return Ty;case 35676:return wy;case 5124:case 35670:return Ey;case 35667:case 35671:return Ay;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Iy;case 36294:return Py;case 36295:return Ly;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return Oy}}function ky(i,e){i.uniform1fv(this.addr,e)}function zy(i,e){let t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function Vy(i,e){let t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function Hy(i,e){let t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function Gy(i,e){let t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wy(i,e){let t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Xy(i,e){let t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qy(i,e){i.uniform1iv(this.addr,e)}function Yy(i,e){i.uniform2iv(this.addr,e)}function Zy(i,e){i.uniform3iv(this.addr,e)}function Ky(i,e){i.uniform4iv(this.addr,e)}function jy(i,e){i.uniform1uiv(this.addr,e)}function Jy(i,e){i.uniform2uiv(this.addr,e)}function $y(i,e){i.uniform3uiv(this.addr,e)}function Qy(i,e){i.uniform4uiv(this.addr,e)}function ev(i,e,t){let n=this.cache,s=e.length,r=Vl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Hp,r[o])}function tv(i,e,t){let n=this.cache,s=e.length,r=Vl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wp,r[o])}function nv(i,e,t){let n=this.cache,s=e.length,r=Vl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Xp,r[o])}function iv(i,e,t){let n=this.cache,s=e.length,r=Vl(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Gp,r[o])}function sv(i){switch(i){case 5126:return ky;case 35664:return zy;case 35665:return Vy;case 35666:return Hy;case 35674:return Gy;case 35675:return Wy;case 35676:return Xy;case 5124:case 35670:return qy;case 35667:case 35671:return Yy;case 35668:case 35672:return Zy;case 35669:case 35673:return Ky;case 5125:return jy;case 36294:return Jy;case 36295:return $y;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var Oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=By(t.type)}},Bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sv(t.type)}},kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Fh=/(\w+)(\])?(\[|\.)?/g;function Ip(i,e){i.seq.push(e),i.map[e.id]=e}function rv(i,e,t){let n=i.name,s=n.length;for(Fh.lastIndex=0;;){let r=Fh.exec(n),o=Fh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ip(t,l===void 0?new Oh(a,i,e):new Bh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new kh(a),Ip(t,u)),t=u}}}var Rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);rv(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Pp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ov=37297,av=0;function lv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Lp=new We;function cv(i){$e._getMatrix(Lp,$e.workingColorSpace,i);let e=`mat3( ${Lp.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case no:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+lv(i.getShaderSource(e),a)}else return r}function hv(i,e){let t=cv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function uv(i,e){let t;switch(e){case Yf:t="Linear";break;case Zf:t="Reinhard";break;case Kf:t="Cineon";break;case jf:t="ACESFilmic";break;case $f:t="AgX";break;case Qf:t="Neutral";break;case Jf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Bl=new N;function dv(){$e.getLuminanceCoefficients(Bl);let i=Bl.x.toFixed(4),e=Bl.y.toFixed(4),t=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function pv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Bo(i){return i!==""}function Np(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Up(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(gv,xv)}var _v=new Map;function xv(i,e){let t=qe[e];if(t===void 0){let n=_v.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return zh(t)}var yv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fp(i){return i.replace(yv,vv)}function vv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Op(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Mv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ef?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function bv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case Ts:e="ENVMAP_TYPE_CUBE";break;case Lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Sv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ts&&(e="ENVMAP_MODE_REFRACTION"),e}function Tv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dh:e="ENVMAP_BLENDING_MULTIPLY";break;case Xf:e="ENVMAP_BLENDING_MIX";break;case qf:e="ENVMAP_BLENDING_ADD";break}return e}function wv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ev(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Mv(t),l=bv(t),h=Sv(t),u=Tv(t),d=wv(t),f=fv(t),g=pv(r),_=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bo).join(`
`),p.length>0&&(p+=`
`)):(m=[Op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),p=[Op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?qe.tonemapping_pars_fragment:"",t.toneMapping!==Li?uv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,hv("linearToOutputTexel",t.outputColorSpace),dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bo).join(`
`)),o=zh(o),o=Np(o,t),o=Up(o,t),a=zh(a),a=Np(a,t),a=Up(a,t),o=Fp(o),a=Fp(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+o,y=M+p+a,A=Pp(s,s.VERTEX_SHADER,b),E=Pp(s,s.FRAGMENT_SHADER,y);s.attachShader(_,A),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(I){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",G=s.getShaderInfoLog(A)||"",F=s.getShaderInfoLog(E)||"",B=D.trim(),H=G.trim(),j=F.trim(),k=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,E);else{let K=Dp(s,A,"vertex"),te=Dp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+K+`
`+te)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(H===""||j==="")&&(z=!1);z&&(I.diagnostics={runnable:k,programLog:B,vertexShader:{log:H,prefix:m},fragmentShader:{log:j,prefix:p}})}s.deleteShader(A),s.deleteShader(E),R=new Rr(s,_),x=mv(s,_)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,ov)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=av++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=E,this}var Av=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hh(e),t.set(e,n)),n}},Hh=class{constructor(e){this.id=Av++,this.code=e,this.usedTimes=0}};function Rv(i,e,t,n,s,r,o){let a=new cr,c=new Vh,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,v,I,D,G){let F=D.fog,B=G.geometry,H=x.isMeshStandardMaterial?D.environment:null,j=(x.isMeshStandardMaterial?t:e).get(x.envMap||H),k=j&&j.mapping===Lo?j.image.height:null,z=g[x.type];x.precision!==null&&(f=s.getMaxPrecision(x.precision),f!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",f,"instead."));let K=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,te=K!==void 0?K.length:0,me=0;B.morphAttributes.position!==void 0&&(me=1),B.morphAttributes.normal!==void 0&&(me=2),B.morphAttributes.color!==void 0&&(me=3);let ve,Te,ye,Z;if(z){let it=pi[z];ve=it.vertexShader,Te=it.fragmentShader}else ve=x.vertexShader,Te=x.fragmentShader,c.update(x),ye=c.getVertexShaderID(x),Z=c.getFragmentShaderID(x);let Q=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Ee=G.isInstancedMesh===!0,ge=G.isBatchedMesh===!0,Ve=!!x.map,yt=!!x.matcap,P=!!j,nt=!!x.aoMap,Be=!!x.lightMap,Pe=!!x.bumpMap,_e=!!x.normalMap,Qe=!!x.displacementMap,ce=!!x.emissiveMap,Ce=!!x.metalnessMap,st=!!x.roughnessMap,lt=x.anisotropy>0,C=x.clearcoat>0,S=x.dispersion>0,W=x.iridescence>0,$=x.sheen>0,ne=x.transmission>0,J=lt&&!!x.anisotropyMap,Ie=C&&!!x.clearcoatMap,ae=C&&!!x.clearcoatNormalMap,we=C&&!!x.clearcoatRoughnessMap,Ae=W&&!!x.iridescenceMap,re=W&&!!x.iridescenceThicknessMap,pe=$&&!!x.sheenColorMap,ke=$&&!!x.sheenRoughnessMap,Re=!!x.specularMap,ue=!!x.specularColorMap,Xe=!!x.specularIntensityMap,U=ne&&!!x.transmissionMap,oe=ne&&!!x.thicknessMap,le=!!x.gradientMap,Me=!!x.alphaMap,ie=x.alphaTest>0,ee=!!x.alphaHash,Se=!!x.extensions,Ge=Li;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Ge=i.toneMapping);let pt={shaderID:z,shaderType:x.type,shaderName:x.name,vertexShader:ve,fragmentShader:Te,defines:x.defines,customVertexShaderID:ye,customFragmentShaderID:Z,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:f,batching:ge,batchingColor:ge&&G._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&G.instanceColor!==null,instancingMorph:Ee&&G.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Gt,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:yt,envMap:P,envMapMode:P&&j.mapping,envMapCubeUVHeight:k,aoMap:nt,lightMap:Be,bumpMap:Pe,normalMap:_e,displacementMap:d&&Qe,emissiveMap:ce,normalMapObjectSpace:_e&&x.normalMapType===sp,normalMapTangentSpace:_e&&x.normalMapType===bh,metalnessMap:Ce,roughnessMap:st,anisotropy:lt,anisotropyMap:J,clearcoat:C,clearcoatMap:Ie,clearcoatNormalMap:ae,clearcoatRoughnessMap:we,dispersion:S,iridescence:W,iridescenceMap:Ae,iridescenceThicknessMap:re,sheen:$,sheenColorMap:pe,sheenRoughnessMap:ke,specularMap:Re,specularColorMap:ue,specularIntensityMap:Xe,transmission:ne,transmissionMap:U,thicknessMap:oe,gradientMap:le,opaque:x.transparent===!1&&x.blending===ds&&x.alphaToCoverage===!1,alphaMap:Me,alphaTest:ie,alphaHash:ee,combine:x.combine,mapUv:Ve&&_(x.map.channel),aoMapUv:nt&&_(x.aoMap.channel),lightMapUv:Be&&_(x.lightMap.channel),bumpMapUv:Pe&&_(x.bumpMap.channel),normalMapUv:_e&&_(x.normalMap.channel),displacementMapUv:Qe&&_(x.displacementMap.channel),emissiveMapUv:ce&&_(x.emissiveMap.channel),metalnessMapUv:Ce&&_(x.metalnessMap.channel),roughnessMapUv:st&&_(x.roughnessMap.channel),anisotropyMapUv:J&&_(x.anisotropyMap.channel),clearcoatMapUv:Ie&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:ae&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:re&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:ke&&_(x.sheenRoughnessMap.channel),specularMapUv:Re&&_(x.specularMap.channel),specularColorMapUv:ue&&_(x.specularColorMap.channel),specularIntensityMapUv:Xe&&_(x.specularIntensityMap.channel),transmissionMapUv:U&&_(x.transmissionMap.channel),thicknessMapUv:oe&&_(x.thicknessMap.channel),alphaMapUv:Me&&_(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_e||lt),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!B.attributes.uv&&(Ve||Me),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:G.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:me,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&$e.getTransfer(x.map.colorSpace)===ot,decodeVideoTextureEmissive:ce&&x.emissiveMap.isVideoTexture===!0&&$e.getTransfer(x.emissiveMap.colorSpace)===ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===gn,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Se&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&x.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return pt.vertexUv1s=l.has(1),pt.vertexUv2s=l.has(2),pt.vertexUv3s=l.has(3),l.clear(),pt}function p(x){let v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)v.push(I),v.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(M(v,x),b(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function M(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function b(x,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),x.push(a.mask)}function y(x){let v=g[x.type],I;if(v){let D=pi[v];I=mp.clone(D.uniforms)}else I=x.uniforms;return I}function A(x,v){let I;for(let D=0,G=h.length;D<G;D++){let F=h[D];if(F.cacheKey===v){I=F,++I.usedTimes;break}}return I===void 0&&(I=new Ev(i,v,x,r),h.push(I)),I}function E(x){if(--x.usedTimes===0){let v=h.indexOf(x);h[v]=h[h.length-1],h.pop(),x.destroy()}}function w(x){c.remove(x)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:A,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:R}}function Cv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Iv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Bp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,g,_,m){let p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||Iv),n.length>1&&n.sort(d||Bp),s.length>1&&s.sort(d||Bp)}function h(){for(let u=e,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Pv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new kp,i.set(n,[o])):s>=r.length?(o=new kp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new Ue};break;case"SpotLight":t={position:new N,direction:new N,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Dv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Nv=0;function Uv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fv(i){let e=new Lv,t=Dv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new He,o=new He;function a(l){let h=0,u=0,d=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,b=0,y=0,A=0,E=0,w=0;l.sort(Uv);for(let x=0,v=l.length;x<v;x++){let I=l[x],D=I.color,G=I.intensity,F=I.distance,B=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=D.r*G,u+=D.g*G,d+=D.b*G;else if(I.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(I.sh.coefficients[H],G);w++}else if(I.isDirectionalLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,k=t.get(I);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=B,n.directionalShadowMatrix[f]=I.shadow.matrix,M++}n.directional[f]=H,f++}else if(I.isSpotLight){let H=e.get(I);H.position.setFromMatrixPosition(I.matrixWorld),H.color.copy(D).multiplyScalar(G),H.distance=F,H.coneCos=Math.cos(I.angle),H.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),H.decay=I.decay,n.spot[_]=H;let j=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,j.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[_]=j.matrix,I.castShadow){let k=t.get(I);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=B,y++}_++}else if(I.isRectAreaLight){let H=e.get(I);H.color.copy(D).multiplyScalar(G),H.halfWidth.set(I.width*.5,0,0),H.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=H,m++}else if(I.isPointLight){let H=e.get(I);if(H.color.copy(I.color).multiplyScalar(I.intensity),H.distance=I.distance,H.decay=I.decay,I.castShadow){let j=I.shadow,k=t.get(I);k.shadowIntensity=j.intensity,k.shadowBias=j.bias,k.shadowNormalBias=j.normalBias,k.shadowRadius=j.radius,k.shadowMapSize=j.mapSize,k.shadowCameraNear=j.camera.near,k.shadowCameraFar=j.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=I.shadow.matrix,b++}n.point[g]=H,g++}else if(I.isHemisphereLight){let H=e.get(I);H.skyColor.copy(I.color).multiplyScalar(G),H.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==b||R.numSpotShadows!==y||R.numSpotMaps!==A||R.numLightProbes!==w)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+A-E,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,R.directionalLength=f,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=b,R.numSpotShadows=y,R.numSpotMaps=A,R.numLightProbes=w,n.version=Nv++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let b=l[p];if(b.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(b.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(b.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function zp(i){let e=new Fv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ov(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new zp(i),e.set(s,[a])):r>=o.length?(a=new zp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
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
}`;function zv(i,e,t){let n=new mr,s=new De,r=new De,o=new tt,a=new Fa({depthPacking:ip}),c=new Oa,l={},h=t.maxTextureSize,u={[Gn]:rn,[rn]:Gn,[gn]:gn},d=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Bv,fragmentShader:kv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Kt;g.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new At(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lh;let p=this.type;this.render=function(E,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let x=i.getRenderTarget(),v=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Pi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let G=p!==fi&&this.type===fi,F=p===fi&&this.type!==fi;for(let B=0,H=E.length;B<H;B++){let j=E[B],k=j.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let z=k.getFrameExtents();if(s.multiply(z),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,k.mapSize.y=r.y)),k.map===null||G===!0||F===!0){let te=this.type!==fi?{minFilter:Ht,magFilter:Ht}:{};k.map!==null&&k.map.dispose(),k.map=new oi(s.x,s.y,te),k.map.texture.name=j.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let K=k.getViewportCount();for(let te=0;te<K;te++){let me=k.getViewport(te);o.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),D.viewport(o),k.updateMatrices(j,te),n=k.getFrustum(),y(w,R,k.camera,j,this.type)}k.isPointLightShadow!==!0&&this.type===fi&&M(k,R),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,v,I)};function M(E,w){let R=e.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new oi(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(w,null,R,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(w,null,R,f,_,null)}function b(E,w,R,x){let v=null,I=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)v=I;else if(v=R.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let D=v.uuid,G=w.uuid,F=l[D];F===void 0&&(F={},l[D]=F);let B=F[G];B===void 0&&(B=v.clone(),F[G]=B,w.addEventListener("dispose",A)),v=B}if(v.visible=w.visible,v.wireframe=w.wireframe,x===fi?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let D=i.properties.get(v);D.light=R}return v}function y(E,w,R,x,v){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===fi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let G=e.update(E),F=E.material;if(Array.isArray(F)){let B=G.groups;for(let H=0,j=B.length;H<j;H++){let k=B[H],z=F[k.materialIndex];if(z&&z.visible){let K=b(E,z,x,v);E.onBeforeShadow(i,E,w,R,G,K,k),i.renderBufferDirect(R,null,G,K,E,k),E.onAfterShadow(i,E,w,R,G,K,k)}}}else if(F.visible){let B=b(E,F,x,v);E.onBeforeShadow(i,E,w,R,G,B,null),i.renderBufferDirect(R,null,G,B,E,null),E.onAfterShadow(i,E,w,R,G,B,null)}}let D=E.children;for(let G=0,F=D.length;G<F;G++)y(D[G],w,R,x,v)}function A(E){E.target.removeEventListener("dispose",A);for(let R in l){let x=l[R],v=E.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}var Vv={[Xa]:qa,[Ya]:ja,[Za]:Ja,[fs]:Ka,[qa]:Xa,[ja]:Ya,[Ja]:Za,[Ka]:fs};function Hv(i,e){function t(){let U=!1,oe=new tt,le=null,Me=new tt(0,0,0,0);return{setMask:function(ie){le!==ie&&!U&&(i.colorMask(ie,ie,ie,ie),le=ie)},setLocked:function(ie){U=ie},setClear:function(ie,ee,Se,Ge,pt){pt===!0&&(ie*=Ge,ee*=Ge,Se*=Ge),oe.set(ie,ee,Se,Ge),Me.equals(oe)===!1&&(i.clearColor(ie,ee,Se,Ge),Me.copy(oe))},reset:function(){U=!1,le=null,Me.set(-1,0,0,0)}}}function n(){let U=!1,oe=!1,le=null,Me=null,ie=null;return{setReversed:function(ee){if(oe!==ee){let Se=e.get("EXT_clip_control");ee?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),oe=ee;let Ge=ie;ie=null,this.setClear(Ge)}},getReversed:function(){return oe},setTest:function(ee){ee?Q(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(ee){le!==ee&&!U&&(i.depthMask(ee),le=ee)},setFunc:function(ee){if(oe&&(ee=Vv[ee]),Me!==ee){switch(ee){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case Za:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case ja:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=ee}},setLocked:function(ee){U=ee},setClear:function(ee){ie!==ee&&(oe&&(ee=1-ee),i.clearDepth(ee),ie=ee)},reset:function(){U=!1,le=null,Me=null,ie=null,oe=!1}}}function s(){let U=!1,oe=null,le=null,Me=null,ie=null,ee=null,Se=null,Ge=null,pt=null;return{setTest:function(it){U||(it?Q(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(it){oe!==it&&!U&&(i.stencilMask(it),oe=it)},setFunc:function(it,_i,Qn){(le!==it||Me!==_i||ie!==Qn)&&(i.stencilFunc(it,_i,Qn),le=it,Me=_i,ie=Qn)},setOp:function(it,_i,Qn){(ee!==it||Se!==_i||Ge!==Qn)&&(i.stencilOp(it,_i,Qn),ee=it,Se=_i,Ge=Qn)},setLocked:function(it){U=it},setClear:function(it){pt!==it&&(i.clearStencil(it),pt=it)},reset:function(){U=!1,oe=null,le=null,Me=null,ie=null,ee=null,Se=null,Ge=null,pt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,b=null,y=null,A=null,E=null,w=new Ue(0,0,0),R=0,x=!1,v=null,I=null,D=null,G=null,F=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=j>=2);let z=null,K={},te=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),ve=new tt().fromArray(te),Te=new tt().fromArray(me);function ye(U,oe,le,Me){let ie=new Uint8Array(4),ee=i.createTexture();i.bindTexture(U,ee),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<le;Se++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(oe+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return ee}let Z={};Z[i.TEXTURE_2D]=ye(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=ye(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=ye(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=ye(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(i.DEPTH_TEST),o.setFunc(fs),Pe(!1),_e(ah),Q(i.CULL_FACE),nt(Pi);function Q(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function de(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ee(U,oe){return u[U]!==oe?(i.bindFramebuffer(U,oe),u[U]=oe,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function ge(U,oe){let le=f,Me=!1;if(U){le=d.get(oe),le===void 0&&(le=[],d.set(oe,le));let ie=U.textures;if(le.length!==ie.length||le[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,Se=ie.length;ee<Se;ee++)le[ee]=i.COLOR_ATTACHMENT0+ee;le.length=ie.length,Me=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Me=!0);Me&&i.drawBuffers(le)}function Ve(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let yt={[Xi]:i.FUNC_ADD,[Rf]:i.FUNC_SUBTRACT,[Cf]:i.FUNC_REVERSE_SUBTRACT};yt[If]=i.MIN,yt[Pf]=i.MAX;let P={[Lf]:i.ZERO,[Df]:i.ONE,[Nf]:i.SRC_COLOR,[Ea]:i.SRC_ALPHA,[zf]:i.SRC_ALPHA_SATURATE,[Bf]:i.DST_COLOR,[Ff]:i.DST_ALPHA,[Uf]:i.ONE_MINUS_SRC_COLOR,[Aa]:i.ONE_MINUS_SRC_ALPHA,[kf]:i.ONE_MINUS_DST_COLOR,[Of]:i.ONE_MINUS_DST_ALPHA,[Vf]:i.CONSTANT_COLOR,[Hf]:i.ONE_MINUS_CONSTANT_COLOR,[Gf]:i.CONSTANT_ALPHA,[Wf]:i.ONE_MINUS_CONSTANT_ALPHA};function nt(U,oe,le,Me,ie,ee,Se,Ge,pt,it){if(U===Pi){_===!0&&(de(i.BLEND),_=!1);return}if(_===!1&&(Q(i.BLEND),_=!0),U!==Af){if(U!==m||it!==x){if((p!==Xi||y!==Xi)&&(i.blendEquation(i.FUNC_ADD),p=Xi,y=Xi),it)switch(U){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,b=null,A=null,E=null,w.set(0,0,0),R=0,m=U,x=it}return}ie=ie||oe,ee=ee||le,Se=Se||Me,(oe!==p||ie!==y)&&(i.blendEquationSeparate(yt[oe],yt[ie]),p=oe,y=ie),(le!==M||Me!==b||ee!==A||Se!==E)&&(i.blendFuncSeparate(P[le],P[Me],P[ee],P[Se]),M=le,b=Me,A=ee,E=Se),(Ge.equals(w)===!1||pt!==R)&&(i.blendColor(Ge.r,Ge.g,Ge.b,pt),w.copy(Ge),R=pt),m=U,x=!1}function Be(U,oe){U.side===gn?de(i.CULL_FACE):Q(i.CULL_FACE);let le=U.side===rn;oe&&(le=!le),Pe(le),U.blending===ds&&U.transparent===!1?nt(Pi):nt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Me=U.stencilWrite;a.setTest(Me),Me&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ce(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(U){v!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),v=U)}function _e(U){U!==Tf?(Q(i.CULL_FACE),U!==I&&(U===ah?i.cullFace(i.BACK):U===wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),I=U}function Qe(U){U!==D&&(H&&i.lineWidth(U),D=U)}function ce(U,oe,le){U?(Q(i.POLYGON_OFFSET_FILL),(G!==oe||F!==le)&&(i.polygonOffset(oe,le),G=oe,F=le)):de(i.POLYGON_OFFSET_FILL)}function Ce(U){U?Q(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function st(U){U===void 0&&(U=i.TEXTURE0+B-1),z!==U&&(i.activeTexture(U),z=U)}function lt(U,oe,le){le===void 0&&(z===null?le=i.TEXTURE0+B-1:le=z);let Me=K[le];Me===void 0&&(Me={type:void 0,texture:void 0},K[le]=Me),(Me.type!==U||Me.texture!==oe)&&(z!==le&&(i.activeTexture(le),z=le),i.bindTexture(U,oe||Z[U]),Me.type=U,Me.texture=oe)}function C(){let U=K[z];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(U){ve.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ve.copy(U))}function ke(U){Te.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Te.copy(U))}function Re(U,oe){let le=l.get(oe);le===void 0&&(le=new WeakMap,l.set(oe,le));let Me=le.get(U);Me===void 0&&(Me=i.getUniformBlockIndex(oe,U.name),le.set(U,Me))}function ue(U,oe){let Me=l.get(oe).get(U);c.get(oe)!==Me&&(i.uniformBlockBinding(oe,Me,U.__bindingPointIndex),c.set(oe,Me))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},z=null,K={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,b=null,y=null,A=null,E=null,w=new Ue(0,0,0),R=0,x=!1,v=null,I=null,D=null,G=null,F=null,ve.set(0,0,i.canvas.width,i.canvas.height),Te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:de,bindFramebuffer:Ee,drawBuffers:ge,useProgram:Ve,setBlending:nt,setMaterial:Be,setFlipSided:Pe,setCullFace:_e,setLineWidth:Qe,setPolygonOffset:ce,setScissorTest:Ce,activeTexture:st,bindTexture:lt,unbindTexture:C,compressedTexImage2D:S,compressedTexImage3D:W,texImage2D:Ae,texImage3D:re,updateUBOMapping:Re,uniformBlockBinding:ue,texStorage2D:ae,texStorage3D:we,texSubImage2D:$,texSubImage3D:ne,compressedTexSubImage2D:J,compressedTexSubImage3D:Ie,scissor:pe,viewport:ke,reset:Xe}}function Gv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new De,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):or("canvas")}function _(C,S,W){let $=1,ne=lt(C);if((ne.width>W||ne.height>W)&&($=W/Math.max(ne.width,ne.height)),$<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor($*ne.width),Ie=Math.floor($*ne.height);u===void 0&&(u=g(J,Ie));let ae=S?g(J,Ie):u;return ae.width=J,ae.height=Ie,ae.getContext("2d").drawImage(C,0,0,J,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+J+"x"+Ie+")."),ae}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,S,W,$,ne=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=S;if(S===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),S===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),S===i.RGBA){let Ie=ne?no:$e.getTransfer($);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=Ie===ot?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(C,S){let W;return C?S===null||S===ji||S===Sr?W=i.DEPTH24_STENCIL8:S===Pn?W=i.DEPTH32F_STENCIL8:S===Mr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ji||S===Sr?W=i.DEPTH_COMPONENT24:S===Pn?W=i.DEPTH_COMPONENT32F:S===Mr&&(W=i.DEPTH_COMPONENT16),W}function A(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ht&&C.minFilter!==sn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function E(C){let S=C.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&h.delete(S)}function w(C){let S=C.target;S.removeEventListener("dispose",w),v(S)}function R(C){let S=n.get(C);if(S.__webglInit===void 0)return;let W=C.source,$=d.get(W);if($){let ne=$[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&x(C),Object.keys($).length===0&&d.delete(W)}n.remove(C)}function x(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let W=C.source,$=d.get(W);delete $[S.__cacheKey],o.memory.textures--}function v(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let ne=0;ne<S.__webglFramebuffer[$].length;ne++)i.deleteFramebuffer(S.__webglFramebuffer[$][ne]);else i.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)i.deleteFramebuffer(S.__webglFramebuffer[$]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let W=C.textures;for(let $=0,ne=W.length;$<ne;$++){let J=n.get(W[$]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(W[$])}n.remove(C)}let I=0;function D(){I=0}function G(){let C=I;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),I+=1,C}function F(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function B(C,S){let W=n.get(C);if(C.isVideoTexture&&Ce(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let $=C.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,C,S);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function H(C,S){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Z(W,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function j(C,S){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Z(W,C,S);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function k(C,S){let W=n.get(C);if(C.version>0&&W.__version!==C.version){Q(W,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let z={[qi]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[sr]:i.MIRRORED_REPEAT},K={[Ht]:i.NEAREST,[el]:i.NEAREST_MIPMAP_NEAREST,[ws]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[vr]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},te={[rp]:i.NEVER,[up]:i.ALWAYS,[op]:i.LESS,[Sh]:i.LEQUAL,[ap]:i.EQUAL,[hp]:i.GEQUAL,[lp]:i.GREATER,[cp]:i.NOTEQUAL};function me(C,S){if(S.type===Pn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===sn||S.magFilter===vr||S.magFilter===ws||S.magFilter===qn||S.minFilter===sn||S.minFilter===vr||S.minFilter===ws||S.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,z[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,z[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,z[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,K[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,K[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ht||S.minFilter!==ws&&S.minFilter!==qn||S.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ve(C,S){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",E));let $=S.source,ne=d.get($);ne===void 0&&(ne={},d.set($,ne));let J=F(S);if(J!==C.__cacheKey){ne[J]===void 0&&(ne[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ne[J].usedTimes++;let Ie=ne[C.__cacheKey];Ie!==void 0&&(ne[C.__cacheKey].usedTimes--,Ie.usedTimes===0&&x(S)),C.__cacheKey=J,C.__webglTexture=ne[J].texture}return W}function Te(C,S,W){return Math.floor(Math.floor(C/W)/S)}function ye(C,S,W,$){let J=C.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,$,S.data);else{J.sort((re,pe)=>re.start-pe.start);let Ie=0;for(let re=1;re<J.length;re++){let pe=J[Ie],ke=J[re],Re=pe.start+pe.count,ue=Te(ke.start,S.width,4),Xe=Te(pe.start,S.width,4);ke.start<=Re+1&&ue===Xe&&Te(ke.start+ke.count-1,S.width,4)===ue?pe.count=Math.max(pe.count,ke.start+ke.count-pe.start):(++Ie,J[Ie]=ke)}J.length=Ie+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Ae=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let re=0,pe=J.length;re<pe;re++){let ke=J[re],Re=Math.floor(ke.start/4),ue=Math.ceil(ke.count/4),Xe=Re%S.width,U=Math.floor(Re/S.width),oe=ue,le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,Xe,U,oe,le,W,$,S.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Z(C,S,W){let $=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&($=i.TEXTURE_3D);let ne=ve(C,S),J=S.source;t.bindTexture($,C.__webglTexture,i.TEXTURE0+W);let Ie=n.get(J);if(J.version!==Ie.__version||ne===!0){t.activeTexture(i.TEXTURE0+W);let ae=$e.getPrimaries($e.workingColorSpace),we=S.colorSpace===Di?null:$e.getPrimaries(S.colorSpace),Ae=S.colorSpace===Di||ae===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let re=_(S.image,!1,s.maxTextureSize);re=st(S,re);let pe=r.convert(S.format,S.colorSpace),ke=r.convert(S.type),Re=b(S.internalFormat,pe,ke,S.colorSpace,S.isVideoTexture);me($,S);let ue,Xe=S.mipmaps,U=S.isVideoTexture!==!0,oe=Ie.__version===void 0||ne===!0,le=J.dataReady,Me=A(S,re);if(S.isDepthTexture)Re=y(S.format===Tr,S.type),oe&&(U?t.texStorage2D(i.TEXTURE_2D,1,Re,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Re,re.width,re.height,0,pe,ke,null));else if(S.isDataTexture)if(Xe.length>0){U&&oe&&t.texStorage2D(i.TEXTURE_2D,Me,Re,Xe[0].width,Xe[0].height);for(let ie=0,ee=Xe.length;ie<ee;ie++)ue=Xe[ie],U?le&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ue.width,ue.height,pe,ke,ue.data):t.texImage2D(i.TEXTURE_2D,ie,Re,ue.width,ue.height,0,pe,ke,ue.data);S.generateMipmaps=!1}else U?(oe&&t.texStorage2D(i.TEXTURE_2D,Me,Re,re.width,re.height),le&&ye(S,re,pe,ke)):t.texImage2D(i.TEXTURE_2D,0,Re,re.width,re.height,0,pe,ke,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){U&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Re,Xe[0].width,Xe[0].height,re.depth);for(let ie=0,ee=Xe.length;ie<ee;ie++)if(ue=Xe[ie],S.format!==on)if(pe!==null)if(U){if(le)if(S.layerUpdates.size>0){let Se=Ih(ue.width,ue.height,S.format,S.type);for(let Ge of S.layerUpdates){let pt=ue.data.subarray(Ge*Se/ue.data.BYTES_PER_ELEMENT,(Ge+1)*Se/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,Ge,ue.width,ue.height,1,pe,pt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ue.width,ue.height,re.depth,pe,ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Re,ue.width,ue.height,re.depth,0,ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,ue.width,ue.height,re.depth,pe,ke,ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Re,ue.width,ue.height,re.depth,0,pe,ke,ue.data)}else{U&&oe&&t.texStorage2D(i.TEXTURE_2D,Me,Re,Xe[0].width,Xe[0].height);for(let ie=0,ee=Xe.length;ie<ee;ie++)ue=Xe[ie],S.format!==on?pe!==null?U?le&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,ue.width,ue.height,pe,ue.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Re,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?le&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ue.width,ue.height,pe,ke,ue.data):t.texImage2D(i.TEXTURE_2D,ie,Re,ue.width,ue.height,0,pe,ke,ue.data)}else if(S.isDataArrayTexture)if(U){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Re,re.width,re.height,re.depth),le)if(S.layerUpdates.size>0){let ie=Ih(re.width,re.height,S.format,S.type);for(let ee of S.layerUpdates){let Se=re.data.subarray(ee*ie/re.data.BYTES_PER_ELEMENT,(ee+1)*ie/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,re.width,re.height,1,pe,ke,Se)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,pe,ke,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Re,re.width,re.height,re.depth,0,pe,ke,re.data);else if(S.isData3DTexture)U?(oe&&t.texStorage3D(i.TEXTURE_3D,Me,Re,re.width,re.height,re.depth),le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,pe,ke,re.data)):t.texImage3D(i.TEXTURE_3D,0,Re,re.width,re.height,re.depth,0,pe,ke,re.data);else if(S.isFramebufferTexture){if(oe)if(U)t.texStorage2D(i.TEXTURE_2D,Me,Re,re.width,re.height);else{let ie=re.width,ee=re.height;for(let Se=0;Se<Me;Se++)t.texImage2D(i.TEXTURE_2D,Se,Re,ie,ee,0,pe,ke,null),ie>>=1,ee>>=1}}else if(Xe.length>0){if(U&&oe){let ie=lt(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Me,Re,ie.width,ie.height)}for(let ie=0,ee=Xe.length;ie<ee;ie++)ue=Xe[ie],U?le&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,pe,ke,ue):t.texImage2D(i.TEXTURE_2D,ie,Re,pe,ke,ue);S.generateMipmaps=!1}else if(U){if(oe){let ie=lt(re);t.texStorage2D(i.TEXTURE_2D,Me,Re,ie.width,ie.height)}le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,ke,re)}else t.texImage2D(i.TEXTURE_2D,0,Re,pe,ke,re);m(S)&&p($),Ie.__version=J.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Q(C,S,W){if(S.image.length!==6)return;let $=ve(C,S),ne=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let J=n.get(ne);if(ne.version!==J.__version||$===!0){t.activeTexture(i.TEXTURE0+W);let Ie=$e.getPrimaries($e.workingColorSpace),ae=S.colorSpace===Di?null:$e.getPrimaries(S.colorSpace),we=S.colorSpace===Di||Ie===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let Ae=S.isCompressedTexture||S.image[0].isCompressedTexture,re=S.image[0]&&S.image[0].isDataTexture,pe=[];for(let ee=0;ee<6;ee++)!Ae&&!re?pe[ee]=_(S.image[ee],!0,s.maxCubemapSize):pe[ee]=re?S.image[ee].image:S.image[ee],pe[ee]=st(S,pe[ee]);let ke=pe[0],Re=r.convert(S.format,S.colorSpace),ue=r.convert(S.type),Xe=b(S.internalFormat,Re,ue,S.colorSpace),U=S.isVideoTexture!==!0,oe=J.__version===void 0||$===!0,le=ne.dataReady,Me=A(S,ke);me(i.TEXTURE_CUBE_MAP,S);let ie;if(Ae){U&&oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Xe,ke.width,ke.height);for(let ee=0;ee<6;ee++){ie=pe[ee].mipmaps;for(let Se=0;Se<ie.length;Se++){let Ge=ie[Se];S.format!==on?Re!==null?U?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,0,0,Ge.width,Ge.height,Re,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,Xe,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,0,0,Ge.width,Ge.height,Re,ue,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se,Xe,Ge.width,Ge.height,0,Re,ue,Ge.data)}}}else{if(ie=S.mipmaps,U&&oe){ie.length>0&&Me++;let ee=lt(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Xe,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(re){U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,pe[ee].width,pe[ee].height,Re,ue,pe[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Xe,pe[ee].width,pe[ee].height,0,Re,ue,pe[ee].data);for(let Se=0;Se<ie.length;Se++){let pt=ie[Se].image[ee].image;U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,0,0,pt.width,pt.height,Re,ue,pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,Xe,pt.width,pt.height,0,Re,ue,pt.data)}}else{U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Re,ue,pe[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Xe,Re,ue,pe[ee]);for(let Se=0;Se<ie.length;Se++){let Ge=ie[Se];U?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,0,0,Re,ue,Ge.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Se+1,Xe,Re,ue,Ge.image[ee])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),J.__version=ne.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function de(C,S,W,$,ne,J){let Ie=r.convert(W.format,W.colorSpace),ae=r.convert(W.type),we=b(W.internalFormat,Ie,ae,W.colorSpace),Ae=n.get(S),re=n.get(W);if(re.__renderTarget=S,!Ae.__hasExternalTextures){let pe=Math.max(1,S.width>>J),ke=Math.max(1,S.height>>J);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,J,we,pe,ke,S.depth,0,Ie,ae,null):t.texImage2D(ne,J,we,pe,ke,0,Ie,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ce(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,ne,re.__webglTexture,0,Qe(S)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,ne,re.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(C,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let $=S.depthTexture,ne=$&&$.isDepthTexture?$.type:null,J=y(S.stencilBuffer,ne),Ie=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=Qe(S);ce(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,J,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,C)}else{let $=S.textures;for(let ne=0;ne<$.length;ne++){let J=$[ne],Ie=r.convert(J.format,J.colorSpace),ae=r.convert(J.type),we=b(J.internalFormat,Ie,ae,J.colorSpace),Ae=Qe(S);W&&ce(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,we,S.width,S.height):ce(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,we,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,we,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ge(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(S.depthTexture);$.__renderTarget=S,(!$.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let ne=$.__webglTexture,J=Qe(S);if(S.depthTexture.format===rr)ce(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(S.depthTexture.format===Tr)ce(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Ve(C){let S=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let $=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),$){let ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,$.removeEventListener("dispose",ne)};$.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=$}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let $=C.texture.mipmaps;$&&$.length>0?ge(S.__webglFramebuffer[0],C):ge(S.__webglFramebuffer,C)}else if(W){S.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[$]),S.__webglDepthbuffer[$]===void 0)S.__webglDepthbuffer[$]=i.createRenderbuffer(),Ee(S.__webglDepthbuffer[$],C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,J)}}else{let $=C.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ee(S.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(C,S,W){let $=n.get(C);S!==void 0&&de($.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ve(C)}function P(C){let S=C.texture,W=n.get(C),$=n.get(S);C.addEventListener("dispose",w);let ne=C.textures,J=C.isWebGLCubeRenderTarget===!0,Ie=ne.length>1;if(Ie||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=S.version,o.memory.textures++),J){W.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[ae]=[];for(let we=0;we<S.mipmaps.length;we++)W.__webglFramebuffer[ae][we]=i.createFramebuffer()}else W.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let ae=0;ae<S.mipmaps.length;ae++)W.__webglFramebuffer[ae]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ae=0,we=ne.length;ae<we;ae++){let Ae=n.get(ne[ae]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&ce(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ae=0;ae<ne.length;ae++){let we=ne[ae];W.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ae]);let Ae=r.convert(we.format,we.colorSpace),re=r.convert(we.type),pe=b(we.internalFormat,Ae,re,we.colorSpace,C.isXRRenderTarget===!0),ke=Qe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,pe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,W.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),me(i.TEXTURE_CUBE_MAP,S);for(let ae=0;ae<6;ae++)if(S.mipmaps&&S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)de(W.__webglFramebuffer[ae][we],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,we);else de(W.__webglFramebuffer[ae],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(S)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let ae=0,we=ne.length;ae<we;ae++){let Ae=ne[ae],re=n.get(Ae),pe=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,re.__webglTexture),me(pe,Ae),de(W.__webglFramebuffer,C,Ae,i.COLOR_ATTACHMENT0+ae,pe,0),m(Ae)&&p(pe)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,$.__webglTexture),me(ae,S),S.mipmaps&&S.mipmaps.length>0)for(let we=0;we<S.mipmaps.length;we++)de(W.__webglFramebuffer[we],C,S,i.COLOR_ATTACHMENT0,ae,we);else de(W.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,ae,0);m(S)&&p(ae),t.unbindTexture()}C.depthBuffer&&Ve(C)}function nt(C){let S=C.textures;for(let W=0,$=S.length;W<$;W++){let ne=S[W];if(m(ne)){let J=M(C),Ie=n.get(ne).__webglTexture;t.bindTexture(J,Ie),p(J),t.unbindTexture()}}}let Be=[],Pe=[];function _e(C){if(C.samples>0){if(ce(C)===!1){let S=C.textures,W=C.width,$=C.height,ne=i.COLOR_BUFFER_BIT,J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(C),ae=S.length>1;if(ae)for(let Ae=0;Ae<S.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let we=C.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ae=0;Ae<S.length;Ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ae]);let re=n.get(S[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,W,$,0,0,W,$,ne,i.NEAREST),c===!0&&(Be.length=0,Pe.length=0,Be.push(i.COLOR_ATTACHMENT0+Ae),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Be.push(J),Pe.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Ae=0;Ae<S.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ae]);let re=n.get(S[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Qe(C){return Math.min(s.maxSamples,C.samples)}function ce(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ce(C){let S=o.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function st(C,S){let W=C.colorSpace,$=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Gt&&W!==Di&&($e.getTransfer(W)===ot?($!==on||ne!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function lt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=k,this.rebindTextures=yt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ce}function Wv(i,e){function t(n,s=Di){let r,o=$e.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===ji)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===br)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===yh)return i.RGB;if(n===on)return i.RGBA;if(n===rr)return i.DEPTH_COMPONENT;if(n===Tr)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===vh)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===Do||n===No||n===Uo||n===Fo)if(o===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ll||n===cl||n===hl||n===ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===fl||n===pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===fl)return o===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pl)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===Ml||n===bl||n===Sl||n===Tl||n===wl||n===El||n===Al||n===Rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return o===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Il||n===Pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return o===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qv=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xn({vertexShader:Xv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wh=class extends ri{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Gh,p={},M=t.getContextAttributes(),b=null,y=null,A=[],E=[],w=new De,R=null,x=new zt;x.viewport=new tt;let v=new zt;v.viewport=new tt;let I=[x,v],D=new Wa,G=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Q=A[Z];return Q===void 0&&(Q=new ur,A[Z]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Z){let Q=A[Z];return Q===void 0&&(Q=new ur,A[Z]=Q),Q.getGripSpace()},this.getHand=function(Z){let Q=A[Z];return Q===void 0&&(Q=new ur,A[Z]=Q),Q.getHandSpace()};function B(Z){let Q=E.indexOf(Z.inputSource);if(Q===-1)return;let de=A[Q];de!==void 0&&(de.update(Z.inputSource,Z.frame,l||o),de.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let Z=0;Z<A.length;Z++){let Q=E[Z];Q!==null&&(E[Z]=null,A[Z].disconnect(Q))}G=null,F=null,m.reset();for(let Z in p)delete p[Z];e.setRenderTarget(b),f=null,d=null,u=null,s=null,y=null,ye.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),M.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Ee=null,ge=null;M.depth&&(ge=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=M.stencil?Tr:rr,Ee=M.stencil?Sr:ji);let Ve={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ve),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new oi(d.textureWidth,d.textureHeight,{format:on,type:Yn,depthTexture:new _o(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new oi(f.framebufferWidth,f.framebufferHeight,{format:on,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ye.setContext(s),ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(Z){for(let Q=0;Q<Z.removed.length;Q++){let de=Z.removed[Q],Ee=E.indexOf(de);Ee>=0&&(E[Ee]=null,A[Ee].disconnect(de))}for(let Q=0;Q<Z.added.length;Q++){let de=Z.added[Q],Ee=E.indexOf(de);if(Ee===-1){for(let Ve=0;Ve<A.length;Ve++)if(Ve>=E.length){E.push(de),Ee=Ve;break}else if(E[Ve]===null){E[Ve]=de,Ee=Ve;break}if(Ee===-1)break}let ge=A[Ee];ge&&ge.connect(de)}}let k=new N,z=new N;function K(Z,Q,de){k.setFromMatrixPosition(Q.matrixWorld),z.setFromMatrixPosition(de.matrixWorld);let Ee=k.distanceTo(z),ge=Q.projectionMatrix.elements,Ve=de.projectionMatrix.elements,yt=ge[14]/(ge[10]-1),P=ge[14]/(ge[10]+1),nt=(ge[9]+1)/ge[5],Be=(ge[9]-1)/ge[5],Pe=(ge[8]-1)/ge[0],_e=(Ve[8]+1)/Ve[0],Qe=yt*Pe,ce=yt*_e,Ce=Ee/(-Pe+_e),st=Ce*-Pe;if(Q.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(st),Z.translateZ(Ce),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ge[10]===-1)Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let lt=yt+Ce,C=P+Ce,S=Qe-st,W=ce+(Ee-st),$=nt*P/C*lt,ne=Be*P/C*lt;Z.projectionMatrix.makePerspective(S,W,$,ne,lt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function te(Z,Q){Q===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Q.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Q=Z.near,de=Z.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(de=m.depthFar)),D.near=v.near=x.near=Q,D.far=v.far=x.far=de,(G!==D.near||F!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,F=D.far),D.layers.mask=Z.layers.mask|6,x.layers.mask=D.layers.mask&3,v.layers.mask=D.layers.mask&5;let Ee=Z.parent,ge=D.cameras;te(D,Ee);for(let Ve=0;Ve<ge.length;Ve++)te(ge[Ve],Ee);ge.length===2?K(D,x,v):D.projectionMatrix.copy(x.projectionMatrix),me(Z,D,Ee)};function me(Z,Q,de){de===null?Z.matrix.copy(Q.matrixWorld):(Z.matrix.copy(de.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Q.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Q.projectionMatrix),Z.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=gs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return p[Z]};let ve=null;function Te(Z,Q){if(h=Q.getViewerPose(l||o),g=Q,h!==null){let de=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ee=!1;de.length!==D.cameras.length&&(D.cameras.length=0,Ee=!0);for(let P=0;P<de.length;P++){let nt=de[P],Be=null;if(f!==null)Be=f.getViewport(nt);else{let _e=u.getViewSubImage(d,nt);Be=_e.viewport,P===0&&(e.setRenderTargetTextures(y,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(y))}let Pe=I[P];Pe===void 0&&(Pe=new zt,Pe.layers.enable(P),Pe.viewport=new tt,I[P]=Pe),Pe.matrix.fromArray(nt.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(nt.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Be.x,Be.y,Be.width,Be.height),P===0&&(D.matrix.copy(Pe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ee===!0&&D.cameras.push(Pe)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let P=u.getDepthInformation(de[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(ge&&ge.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let P=0;P<de.length;P++){let nt=de[P].camera;if(nt){let Be=p[nt];Be||(Be=new xo,p[nt]=Be);let Pe=u.getCameraImage(nt);Be.sourceTexture=Pe}}}}for(let de=0;de<A.length;de++){let Ee=E[de],ge=A[de];Ee!==null&&ge!==void 0&&ge.update(Ee,Q,l||o)}ve&&ve(Z,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let ye=new Vp;ye.setAnimationLoop(Te),this.setAnimationLoop=function(Z){ve=Z},this.dispose=function(){}}},Rs=new Wn,Yv=new He;function Zv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ah(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===rn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===rn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),b=M.envMap,y=M.envMapRotation;b&&(m.envMap.value=b,Rs.copy(y),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),m.envMapRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(Rs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===rn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kv(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,b){let y=b.program;n.uniformBlockBinding(M,y)}function l(M,b){let y=s[M.id];y===void 0&&(g(M),y=h(M),s[M.id]=y,M.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(M,A);let E=e.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function h(M){let b=u();M.__bindingPointIndex=b;let y=i.createBuffer(),A=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,A,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=s[M.id],y=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,w=y.length;E<w;E++){let R=Array.isArray(y[E])?y[E]:[y[E]];for(let x=0,v=R.length;x<v;x++){let I=R[x];if(f(I,E,x,A)===!0){let D=I.__offset,G=Array.isArray(I.value)?I.value:[I.value],F=0;for(let B=0;B<G.length;B++){let H=G[B],j=_(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,D+F,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,b,y,A){let E=M.value,w=b+"_"+y;if(A[w]===void 0)return typeof E=="number"||typeof E=="boolean"?A[w]=E:A[w]=E.clone(),!0;{let R=A[w];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return A[w]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(M){let b=M.uniforms,y=0,A=16;for(let w=0,R=b.length;w<R;w++){let x=Array.isArray(b[w])?b[w]:[b[w]];for(let v=0,I=x.length;v<I;v++){let D=x[v],G=Array.isArray(D.value)?D.value:[D.value];for(let F=0,B=G.length;F<B;F++){let H=G[F],j=_(H),k=y%A,z=k%j.boundary,K=k+z;y+=z,K!==0&&A-K<j.storage&&(y+=A-K),D.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=j.storage}}}let E=y%A;return E>0&&(y+=A-E),M.__size=y,M.__cache={},this}function _(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function m(M){let b=M.target;b.removeEventListener("dispose",m);let y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var zl=class{constructor(e={}){let{canvas:t=dp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,A=!1;this._outputColorSpace=wt;let E=0,w=0,R=null,x=-1,v=null,I=new tt,D=new tt,G=null,F=new Ue(0),B=0,H=t.width,j=t.height,k=1,z=null,K=null,te=new tt(0,0,H,j),me=new tt(0,0,H,j),ve=!1,Te=new mr,ye=!1,Z=!1,Q=new He,de=new N,Ee=new tt,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ve=!1;function yt(){return R===null?k:1}let P=n;function nt(T,O){return t.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",ie,!1),P===null){let O="webgl2";if(P=nt(O,T),P===null)throw nt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Be,Pe,_e,Qe,ce,Ce,st,lt,C,S,W,$,ne,J,Ie,ae,we,Ae,re,pe,ke,Re,ue,Xe;function U(){Be=new fy(P),Be.init(),Re=new Wv(P,Be),Pe=new oy(P,Be,e,Re),_e=new Hv(P,Be),Pe.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),Qe=new gy(P),ce=new Cv,Ce=new Gv(P,Be,_e,ce,Pe,Re,Qe),st=new ly(y),lt=new dy(y),C=new b0(P),ue=new sy(P,C),S=new py(P,C,Qe,ue),W=new xy(P,S,C,Qe),re=new _y(P,Pe,Ce),ae=new ay(ce),$=new Rv(y,st,lt,Be,Pe,ue,ae),ne=new Zv(y,ce),J=new Pv,Ie=new Ov(Be),Ae=new iy(y,st,lt,_e,W,f,c),we=new zv(y,W,Pe),Xe=new Kv(P,Qe,Pe,_e),pe=new ry(P,Be,Qe),ke=new my(P,Be,Qe),Qe.programs=$.programs,y.capabilities=Pe,y.extensions=Be,y.properties=ce,y.renderLists=J,y.shadowMap=we,y.state=_e,y.info=Qe}U();let oe=new Wh(y,P);this.xr=oe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=Be.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Be.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(T){T!==void 0&&(k=T,this.setSize(H,j,!1))},this.getSize=function(T){return T.set(H,j)},this.setSize=function(T,O,q=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,j=O,t.width=Math.floor(T*k),t.height=Math.floor(O*k),q===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(H*k,j*k).floor()},this.setDrawingBufferSize=function(T,O,q){H=T,j=O,k=q,t.width=Math.floor(T*q),t.height=Math.floor(O*q),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(te)},this.setViewport=function(T,O,q,Y){T.isVector4?te.set(T.x,T.y,T.z,T.w):te.set(T,O,q,Y),_e.viewport(I.copy(te).multiplyScalar(k).round())},this.getScissor=function(T){return T.copy(me)},this.setScissor=function(T,O,q,Y){T.isVector4?me.set(T.x,T.y,T.z,T.w):me.set(T,O,q,Y),_e.scissor(D.copy(me).multiplyScalar(k).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(T){_e.setScissorTest(ve=T)},this.setOpaqueSort=function(T){z=T},this.setTransparentSort=function(T){K=T},this.getClearColor=function(T){return T.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,q=!0){let Y=0;if(T){let V=!1;if(R!==null){let se=R.texture.format;V=se===al||se===ol||se===rl}if(V){let se=R.texture.type,fe=se===Yn||se===ji||se===Mr||se===Sr||se===nl||se===il,be=Ae.getClearColor(),xe=Ae.getClearAlpha(),Oe=be.r,ze=be.g,Le=be.b;fe?(g[0]=Oe,g[1]=ze,g[2]=Le,g[3]=xe,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Oe,_[1]=ze,_[2]=Le,_[3]=xe,P.clearBufferiv(P.COLOR,0,_))}else Y|=P.COLOR_BUFFER_BIT}O&&(Y|=P.DEPTH_BUFFER_BIT),q&&(Y|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Ae.dispose(),J.dispose(),Ie.dispose(),ce.dispose(),st.dispose(),lt.dispose(),W.dispose(),ue.dispose(),Xe.dispose(),$.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",Qn),oe.removeEventListener("sessionend",Hu),es.stop()};function le(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let T=Qe.autoReset,O=we.enabled,q=we.autoUpdate,Y=we.needsUpdate,V=we.type;U(),Qe.autoReset=T,we.enabled=O,we.autoUpdate=q,we.needsUpdate=Y,we.type=V}function ie(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ee(T){let O=T.target;O.removeEventListener("dispose",ee),Se(O)}function Se(T){Ge(T),ce.remove(T)}function Ge(T){let O=ce.get(T).programs;O!==void 0&&(O.forEach(function(q){$.releaseProgram(q)}),T.isShaderMaterial&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,q,Y,V,se){O===null&&(O=ge);let fe=V.isMesh&&V.matrixWorld.determinant()<0,be=Dm(T,O,q,Y,V);_e.setMaterial(Y,fe);let xe=q.index,Oe=1;if(Y.wireframe===!0){if(xe=S.getWireframeAttribute(q),xe===void 0)return;Oe=2}let ze=q.drawRange,Le=q.attributes.position,Je=ze.start*Oe,ct=(ze.start+ze.count)*Oe;se!==null&&(Je=Math.max(Je,se.start*Oe),ct=Math.min(ct,(se.start+se.count)*Oe)),xe!==null?(Je=Math.max(Je,0),ct=Math.min(ct,xe.count)):Le!=null&&(Je=Math.max(Je,0),ct=Math.min(ct,Le.count));let St=ct-Je;if(St<0||St===1/0)return;ue.setup(V,Y,be,q,xe);let mt,dt=pe;if(xe!==null&&(mt=C.get(xe),dt=ke,dt.setIndex(mt)),V.isMesh)Y.wireframe===!0?(_e.setLineWidth(Y.wireframeLinewidth*yt()),dt.setMode(P.LINES)):dt.setMode(P.TRIANGLES);else if(V.isLine){let Ne=Y.linewidth;Ne===void 0&&(Ne=1),_e.setLineWidth(Ne*yt()),V.isLineSegments?dt.setMode(P.LINES):V.isLineLoop?dt.setMode(P.LINE_LOOP):dt.setMode(P.LINE_STRIP)}else V.isPoints?dt.setMode(P.POINTS):V.isSprite&&dt.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))dt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ne=V._multiDrawStarts,vt=V._multiDrawCounts,et=V._multiDrawCount,yn=xe?C.get(xe).bytesPerElement:1,Os=ce.get(Y).currentProgram.getUniforms();for(let vn=0;vn<et;vn++)Os.setValue(P,"_gl_DrawID",vn),dt.render(Ne[vn]/yn,vt[vn])}else if(V.isInstancedMesh)dt.renderInstances(Je,St,V.count);else if(q.isInstancedBufferGeometry){let Ne=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,vt=Math.min(q.instanceCount,Ne);dt.renderInstances(Je,St,vt)}else dt.render(Je,St)};function pt(T,O,q){T.transparent===!0&&T.side===gn&&T.forceSinglePass===!1?(T.side=rn,T.needsUpdate=!0,qo(T,O,q),T.side=Gn,T.needsUpdate=!0,qo(T,O,q),T.side=gn):qo(T,O,q)}this.compile=function(T,O,q=null){q===null&&(q=T),p=Ie.get(q),p.init(O),b.push(p),q.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),T!==q&&T.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();let Y=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let se=V.material;if(se)if(Array.isArray(se))for(let fe=0;fe<se.length;fe++){let be=se[fe];pt(be,q,V),Y.add(be)}else pt(se,q,V),Y.add(se)}),p=b.pop(),Y},this.compileAsync=function(T,O,q=null){let Y=this.compile(T,O,q);return new Promise(V=>{function se(){if(Y.forEach(function(fe){ce.get(fe).currentProgram.isReady()&&Y.delete(fe)}),Y.size===0){V(T);return}setTimeout(se,10)}Be.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let it=null;function _i(T){it&&it(T)}function Qn(){es.stop()}function Hu(){es.start()}let es=new Vp;es.setAnimationLoop(_i),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(T){it=T,oe.setAnimationLoop(T),T===null?es.stop():es.start()},oe.addEventListener("sessionstart",Qn),oe.addEventListener("sessionend",Hu),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(O),O=oe.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,O,R),p=Ie.get(T,b.length),p.init(O),b.push(p),Q.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Te.setFromProjectionMatrix(Q,Vn,O.reversedDepth),Z=this.localClippingEnabled,ye=ae.init(this.clippingPlanes,Z),m=J.get(T,M.length),m.init(),M.push(m),oe.enabled===!0&&oe.isPresenting===!0){let se=y.xr.getDepthSensingMesh();se!==null&&rc(se,O,-1/0,y.sortObjects)}rc(T,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(z,K),Ve=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ve&&Ae.addToRenderList(m,T),this.info.render.frame++,ye===!0&&ae.beginShadows();let q=p.state.shadowsArray;we.render(q,T,O),ye===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=m.opaque,V=m.transmissive;if(p.setupLights(),O.isArrayCamera){let se=O.cameras;if(V.length>0)for(let fe=0,be=se.length;fe<be;fe++){let xe=se[fe];Wu(Y,V,T,xe)}Ve&&Ae.render(T);for(let fe=0,be=se.length;fe<be;fe++){let xe=se[fe];Gu(m,T,xe,xe.viewport)}}else V.length>0&&Wu(Y,V,T,O),Ve&&Ae.render(T),Gu(m,T,O);R!==null&&w===0&&(Ce.updateMultisampleRenderTarget(R),Ce.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(y,T,O),ue.resetDefaultState(),x=-1,v=null,b.pop(),b.length>0?(p=b[b.length-1],ye===!0&&ae.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function rc(T,O,q,Y){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Te.intersectsSprite(T)){Y&&Ee.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Q);let fe=W.update(T),be=T.material;be.visible&&m.push(T,fe,be,q,Ee.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Te.intersectsObject(T))){let fe=W.update(T),be=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ee.copy(T.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ee.copy(fe.boundingSphere.center)),Ee.applyMatrix4(T.matrixWorld).applyMatrix4(Q)),Array.isArray(be)){let xe=fe.groups;for(let Oe=0,ze=xe.length;Oe<ze;Oe++){let Le=xe[Oe],Je=be[Le.materialIndex];Je&&Je.visible&&m.push(T,fe,Je,q,Ee.z,Le)}}else be.visible&&m.push(T,fe,be,q,Ee.z,null)}}let se=T.children;for(let fe=0,be=se.length;fe<be;fe++)rc(se[fe],O,q,Y)}function Gu(T,O,q,Y){let V=T.opaque,se=T.transmissive,fe=T.transparent;p.setupLightsView(q),ye===!0&&ae.setGlobalState(y.clippingPlanes,q),Y&&_e.viewport(I.copy(Y)),V.length>0&&Xo(V,O,q),se.length>0&&Xo(se,O,q),fe.length>0&&Xo(fe,O,q),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Wu(T,O,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new oi(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?br:Yn,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let se=p.state.transmissionRenderTarget[Y.id],fe=Y.viewport||I;se.setSize(fe.z*y.transmissionResolutionScale,fe.w*y.transmissionResolutionScale);let be=y.getRenderTarget(),xe=y.getActiveCubeFace(),Oe=y.getActiveMipmapLevel();y.setRenderTarget(se),y.getClearColor(F),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),Ve&&Ae.render(q);let ze=y.toneMapping;y.toneMapping=Li;let Le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),ye===!0&&ae.setGlobalState(y.clippingPlanes,Y),Xo(T,q,Y),Ce.updateMultisampleRenderTarget(se),Ce.updateRenderTargetMipmap(se),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ct=0,St=O.length;ct<St;ct++){let mt=O[ct],dt=mt.object,Ne=mt.geometry,vt=mt.material,et=mt.group;if(vt.side===gn&&dt.layers.test(Y.layers)){let yn=vt.side;vt.side=rn,vt.needsUpdate=!0,Xu(dt,q,Y,Ne,vt,et),vt.side=yn,vt.needsUpdate=!0,Je=!0}}Je===!0&&(Ce.updateMultisampleRenderTarget(se),Ce.updateRenderTargetMipmap(se))}y.setRenderTarget(be,xe,Oe),y.setClearColor(F,B),Le!==void 0&&(Y.viewport=Le),y.toneMapping=ze}function Xo(T,O,q){let Y=O.isScene===!0?O.overrideMaterial:null;for(let V=0,se=T.length;V<se;V++){let fe=T[V],be=fe.object,xe=fe.geometry,Oe=fe.group,ze=fe.material;ze.allowOverride===!0&&Y!==null&&(ze=Y),be.layers.test(q.layers)&&Xu(be,O,q,xe,ze,Oe)}}function Xu(T,O,q,Y,V,se){T.onBeforeRender(y,O,q,Y,V,se),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(y,O,q,Y,T,se),V.transparent===!0&&V.side===gn&&V.forceSinglePass===!1?(V.side=rn,V.needsUpdate=!0,y.renderBufferDirect(q,O,Y,V,T,se),V.side=Gn,V.needsUpdate=!0,y.renderBufferDirect(q,O,Y,V,T,se),V.side=gn):y.renderBufferDirect(q,O,Y,V,T,se),T.onAfterRender(y,O,q,Y,V,se)}function qo(T,O,q){O.isScene!==!0&&(O=ge);let Y=ce.get(T),V=p.state.lights,se=p.state.shadowsArray,fe=V.state.version,be=$.getParameters(T,V.state,se,O,q),xe=$.getProgramCacheKey(be),Oe=Y.programs;Y.environment=T.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(T.isMeshStandardMaterial?lt:st).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Oe===void 0&&(T.addEventListener("dispose",ee),Oe=new Map,Y.programs=Oe);let ze=Oe.get(xe);if(ze!==void 0){if(Y.currentProgram===ze&&Y.lightsStateVersion===fe)return Yu(T,be),ze}else be.uniforms=$.getUniforms(T),T.onBeforeCompile(be,y),ze=$.acquireProgram(be,xe),Oe.set(xe,ze),Y.uniforms=be.uniforms;let Le=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Le.clippingPlanes=ae.uniform),Yu(T,be),Y.needsLights=Um(T),Y.lightsStateVersion=fe,Y.needsLights&&(Le.ambientLightColor.value=V.state.ambient,Le.lightProbe.value=V.state.probe,Le.directionalLights.value=V.state.directional,Le.directionalLightShadows.value=V.state.directionalShadow,Le.spotLights.value=V.state.spot,Le.spotLightShadows.value=V.state.spotShadow,Le.rectAreaLights.value=V.state.rectArea,Le.ltc_1.value=V.state.rectAreaLTC1,Le.ltc_2.value=V.state.rectAreaLTC2,Le.pointLights.value=V.state.point,Le.pointLightShadows.value=V.state.pointShadow,Le.hemisphereLights.value=V.state.hemi,Le.directionalShadowMap.value=V.state.directionalShadowMap,Le.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Le.spotShadowMap.value=V.state.spotShadowMap,Le.spotLightMatrix.value=V.state.spotLightMatrix,Le.spotLightMap.value=V.state.spotLightMap,Le.pointShadowMap.value=V.state.pointShadowMap,Le.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=ze,Y.uniformsList=null,ze}function qu(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Rr.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Yu(T,O){let q=ce.get(T);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Dm(T,O,q,Y,V){O.isScene!==!0&&(O=ge),Ce.resetTextureUnits();let se=O.fog,fe=Y.isMeshStandardMaterial?O.environment:null,be=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Gt,xe=(Y.isMeshStandardMaterial?lt:st).get(Y.envMap||fe),Oe=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ze=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Le=!!q.morphAttributes.position,Je=!!q.morphAttributes.normal,ct=!!q.morphAttributes.color,St=Li;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(St=y.toneMapping);let mt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,dt=mt!==void 0?mt.length:0,Ne=ce.get(Y),vt=p.state.lights;if(ye===!0&&(Z===!0||T!==v)){let en=T===v&&Y.id===x;ae.setState(Y,T,en)}let et=!1;Y.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==vt.state.version||Ne.outputColorSpace!==be||V.isBatchedMesh&&Ne.batching===!1||!V.isBatchedMesh&&Ne.batching===!0||V.isBatchedMesh&&Ne.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ne.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ne.instancing===!1||!V.isInstancedMesh&&Ne.instancing===!0||V.isSkinnedMesh&&Ne.skinning===!1||!V.isSkinnedMesh&&Ne.skinning===!0||V.isInstancedMesh&&Ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ne.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ne.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ne.instancingMorph===!1&&V.morphTexture!==null||Ne.envMap!==xe||Y.fog===!0&&Ne.fog!==se||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ae.numPlanes||Ne.numIntersection!==ae.numIntersection)||Ne.vertexAlphas!==Oe||Ne.vertexTangents!==ze||Ne.morphTargets!==Le||Ne.morphNormals!==Je||Ne.morphColors!==ct||Ne.toneMapping!==St||Ne.morphTargetsCount!==dt)&&(et=!0):(et=!0,Ne.__version=Y.version);let yn=Ne.currentProgram;et===!0&&(yn=qo(Y,O,V));let Os=!1,vn=!1,Nr=!1,Mt=yn.getUniforms(),En=Ne.uniforms;if(_e.useProgram(yn.program)&&(Os=!0,vn=!0,Nr=!0),Y.id!==x&&(x=Y.id,vn=!0),Os||v!==T){_e.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Mt.setValue(P,"projectionMatrix",T.projectionMatrix),Mt.setValue(P,"viewMatrix",T.matrixWorldInverse);let an=Mt.map.cameraPosition;an!==void 0&&an.setValue(P,de.setFromMatrixPosition(T.matrixWorld)),Pe.logarithmicDepthBuffer&&Mt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Mt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),v!==T&&(v=T,vn=!0,Nr=!0)}if(V.isSkinnedMesh){Mt.setOptional(P,V,"bindMatrix"),Mt.setOptional(P,V,"bindMatrixInverse");let en=V.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Mt.setValue(P,"boneTexture",en.boneTexture,Ce))}V.isBatchedMesh&&(Mt.setOptional(P,V,"batchingTexture"),Mt.setValue(P,"batchingTexture",V._matricesTexture,Ce),Mt.setOptional(P,V,"batchingIdTexture"),Mt.setValue(P,"batchingIdTexture",V._indirectTexture,Ce),Mt.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&Mt.setValue(P,"batchingColorTexture",V._colorsTexture,Ce));let An=q.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&re.update(V,q,yn),(vn||Ne.receiveShadow!==V.receiveShadow)&&(Ne.receiveShadow=V.receiveShadow,Mt.setValue(P,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(En.envMap.value=xe,En.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(En.envMapIntensity.value=O.environmentIntensity),vn&&(Mt.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ne.needsLights&&Nm(En,Nr),se&&Y.fog===!0&&ne.refreshFogUniforms(En,se),ne.refreshMaterialUniforms(En,Y,k,j,p.state.transmissionRenderTarget[T.id]),Rr.upload(P,qu(Ne),En,Ce)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Rr.upload(P,qu(Ne),En,Ce),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Mt.setValue(P,"center",V.center),Mt.setValue(P,"modelViewMatrix",V.modelViewMatrix),Mt.setValue(P,"normalMatrix",V.normalMatrix),Mt.setValue(P,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let en=Y.uniformsGroups;for(let an=0,oc=en.length;an<oc;an++){let ts=en[an];Xe.update(ts,yn),Xe.bind(ts,yn)}}return yn}function Nm(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Um(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,O,q){let Y=ce.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ce.get(T.texture).__webglTexture=O,ce.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let q=ce.get(T);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};let Fm=P.createFramebuffer();this.setRenderTarget=function(T,O=0,q=0){R=T,E=O,w=q;let Y=!0,V=null,se=!1,fe=!1;if(T){let xe=ce.get(T);if(xe.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(P.FRAMEBUFFER,null),Y=!1;else if(xe.__webglFramebuffer===void 0)Ce.setupRenderTarget(T);else if(xe.__hasExternalTextures)Ce.rebindTextures(T,ce.get(T.texture).__webglTexture,ce.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Le=T.depthTexture;if(xe.__boundDepthTexture!==Le){if(Le!==null&&ce.has(Le)&&(T.width!==Le.image.width||T.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(T)}}let Oe=T.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(fe=!0);let ze=ce.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ze[O])?V=ze[O][q]:V=ze[O],se=!0):T.samples>0&&Ce.useMultisampledRTT(T)===!1?V=ce.get(T).__webglMultisampledFramebuffer:Array.isArray(ze)?V=ze[q]:V=ze,I.copy(T.viewport),D.copy(T.scissor),G=T.scissorTest}else I.copy(te).multiplyScalar(k).floor(),D.copy(me).multiplyScalar(k).floor(),G=ve;if(q!==0&&(V=Fm),_e.bindFramebuffer(P.FRAMEBUFFER,V)&&Y&&_e.drawBuffers(T,V),_e.viewport(I),_e.scissor(D),_e.setScissorTest(G),se){let xe=ce.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe.__webglTexture,q)}else if(fe){let xe=O;for(let Oe=0;Oe<T.textures.length;Oe++){let ze=ce.get(T.textures[Oe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Oe,ze.__webglTexture,q,xe)}}else if(T!==null&&q!==0){let xe=ce.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,xe.__webglTexture,q)}x=-1},this.readRenderTargetPixels=function(T,O,q,Y,V,se,fe,be=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&fe!==void 0&&(xe=xe[fe]),xe){_e.bindFramebuffer(P.FRAMEBUFFER,xe);try{let Oe=T.textures[be],ze=Oe.format,Le=Oe.type;if(!Pe.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-Y&&q>=0&&q<=T.height-V&&(T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+be),P.readPixels(O,q,Y,V,Re.convert(ze),Re.convert(Le),se))}finally{let Oe=R!==null?ce.get(R).__webglFramebuffer:null;_e.bindFramebuffer(P.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(T,O,q,Y,V,se,fe,be=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&fe!==void 0&&(xe=xe[fe]),xe)if(O>=0&&O<=T.width-Y&&q>=0&&q<=T.height-V){_e.bindFramebuffer(P.FRAMEBUFFER,xe);let Oe=T.textures[be],ze=Oe.format,Le=Oe.type;if(!Pe.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Je),P.bufferData(P.PIXEL_PACK_BUFFER,se.byteLength,P.STREAM_READ),T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+be),P.readPixels(O,q,Y,V,Re.convert(ze),Re.convert(Le),0);let ct=R!==null?ce.get(R).__webglFramebuffer:null;_e.bindFramebuffer(P.FRAMEBUFFER,ct);let St=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await fp(P,St,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Je),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,se),P.deleteBuffer(Je),P.deleteSync(St),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,q=0){let Y=Math.pow(2,-q),V=Math.floor(T.image.width*Y),se=Math.floor(T.image.height*Y),fe=O!==null?O.x:0,be=O!==null?O.y:0;Ce.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,fe,be,V,se),_e.unbindTexture()};let Om=P.createFramebuffer(),Bm=P.createFramebuffer();this.copyTextureToTexture=function(T,O,q=null,Y=null,V=0,se=null){se===null&&(V!==0?(ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),se=V,V=0):se=0);let fe,be,xe,Oe,ze,Le,Je,ct,St,mt=T.isCompressedTexture?T.mipmaps[se]:T.image;if(q!==null)fe=q.max.x-q.min.x,be=q.max.y-q.min.y,xe=q.isBox3?q.max.z-q.min.z:1,Oe=q.min.x,ze=q.min.y,Le=q.isBox3?q.min.z:0;else{let An=Math.pow(2,-V);fe=Math.floor(mt.width*An),be=Math.floor(mt.height*An),T.isDataArrayTexture?xe=mt.depth:T.isData3DTexture?xe=Math.floor(mt.depth*An):xe=1,Oe=0,ze=0,Le=0}Y!==null?(Je=Y.x,ct=Y.y,St=Y.z):(Je=0,ct=0,St=0);let dt=Re.convert(O.format),Ne=Re.convert(O.type),vt;O.isData3DTexture?(Ce.setTexture3D(O,0),vt=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ce.setTexture2DArray(O,0),vt=P.TEXTURE_2D_ARRAY):(Ce.setTexture2D(O,0),vt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);let et=P.getParameter(P.UNPACK_ROW_LENGTH),yn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Os=P.getParameter(P.UNPACK_SKIP_PIXELS),vn=P.getParameter(P.UNPACK_SKIP_ROWS),Nr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,mt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,mt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Oe),P.pixelStorei(P.UNPACK_SKIP_ROWS,ze),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Le);let Mt=T.isDataArrayTexture||T.isData3DTexture,En=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let An=ce.get(T),en=ce.get(O),an=ce.get(An.__renderTarget),oc=ce.get(en.__renderTarget);_e.bindFramebuffer(P.READ_FRAMEBUFFER,an.__webglFramebuffer),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,oc.__webglFramebuffer);for(let ts=0;ts<xe;ts++)Mt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ce.get(T).__webglTexture,V,Le+ts),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ce.get(O).__webglTexture,se,St+ts)),P.blitFramebuffer(Oe,ze,fe,be,Je,ct,fe,be,P.DEPTH_BUFFER_BIT,P.NEAREST);_e.bindFramebuffer(P.READ_FRAMEBUFFER,null),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||ce.has(T)){let An=ce.get(T),en=ce.get(O);_e.bindFramebuffer(P.READ_FRAMEBUFFER,Om),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,Bm);for(let an=0;an<xe;an++)Mt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,An.__webglTexture,V,Le+an):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,An.__webglTexture,V),En?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,en.__webglTexture,se,St+an):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,en.__webglTexture,se),V!==0?P.blitFramebuffer(Oe,ze,fe,be,Je,ct,fe,be,P.COLOR_BUFFER_BIT,P.NEAREST):En?P.copyTexSubImage3D(vt,se,Je,ct,St+an,Oe,ze,fe,be):P.copyTexSubImage2D(vt,se,Je,ct,Oe,ze,fe,be);_e.bindFramebuffer(P.READ_FRAMEBUFFER,null),_e.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else En?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(vt,se,Je,ct,St,fe,be,xe,dt,Ne,mt.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(vt,se,Je,ct,St,fe,be,xe,dt,mt.data):P.texSubImage3D(vt,se,Je,ct,St,fe,be,xe,dt,Ne,mt):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,se,Je,ct,fe,be,dt,Ne,mt.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,se,Je,ct,mt.width,mt.height,dt,mt.data):P.texSubImage2D(P.TEXTURE_2D,se,Je,ct,fe,be,dt,Ne,mt);P.pixelStorei(P.UNPACK_ROW_LENGTH,et),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,yn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Os),P.pixelStorei(P.UNPACK_SKIP_ROWS,vn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Nr),se===0&&O.generateMipmaps&&P.generateMipmap(vt),_e.unbindTexture()},this.initRenderTarget=function(T){ce.get(T).__webglFramebuffer===void 0&&Ce.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ce.setTextureCube(T,0):T.isData3DTexture?Ce.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ce.setTexture2DArray(T,0):Ce.setTexture2D(T,0),_e.unbindTexture()},this.resetState=function(){E=0,w=0,R=null,_e.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var Yp={type:"change"},Yh={type:"start"},Kp={type:"end"},Hl=new ai,Zp=new In,jv=Math.cos(70*wn.DEG2RAD),Ft=new N,_n=2*Math.PI,ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qh=1e-6,Gl=class extends Po{constructor(e,t=null){super(e,t),this.state=ut.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zi.ROTATE,MIDDLE:Zi.DOLLY,RIGHT:Zi.PAN},this.touches={ONE:Ki.ROTATE,TWO:Ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Lt,this._lastTargetPosition=new N,this._quat=new Lt().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new yr,this._sphericalDelta=new yr,this._scale=1,this._panOffset=new N,this._rotateStart=new De,this._rotateEnd=new De,this._rotateDelta=new De,this._panStart=new De,this._panEnd=new De,this._panDelta=new De,this._dollyStart=new De,this._dollyEnd=new De,this._dollyDelta=new De,this._dollyDirection=new N,this._mouse=new De,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$v.bind(this),this._onPointerDown=Jv.bind(this),this._onPointerUp=Qv.bind(this),this._onContextMenu=oM.bind(this),this._onMouseWheel=nM.bind(this),this._onKeyDown=iM.bind(this),this._onTouchStart=sM.bind(this),this._onTouchMove=rM.bind(this),this._onMouseDown=eM.bind(this),this._onMouseMove=tM.bind(this),this._interceptControlDown=aM.bind(this),this._interceptControlUp=lM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Yp),this.update(),this.state=ut.NONE}update(e=null){let t=this.object.position;Ft.copy(t).sub(this.target),Ft.applyQuaternion(this._quat),this._spherical.setFromVector3(Ft),this.autoRotate&&this.state===ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=_n:n>Math.PI&&(n-=_n),s<-Math.PI?s+=_n:s>Math.PI&&(s-=_n),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ft.setFromSpherical(this._spherical),Ft.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ft),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ft.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new N(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Ft.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Hl.origin.copy(this.object.position),Hl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hl.direction))<jv?this.object.lookAt(this.target):(Zp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hl.intersectPlane(Zp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>qh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qh||this._lastTargetPosition.distanceToSquared(this.target)>qh?(this.dispatchEvent(Yp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?_n/60*this.autoRotateSpeed*e:_n/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ft.setFromMatrixColumn(t,0),Ft.multiplyScalar(-e),this._panOffset.add(Ft)}_panUp(e,t){this.screenSpacePanning===!0?Ft.setFromMatrixColumn(t,1):(Ft.setFromMatrixColumn(t,0),Ft.crossVectors(this.object.up,Ft)),Ft.multiplyScalar(e),this._panOffset.add(Ft)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ft.copy(s).sub(this.target);let r=Ft.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-_n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(_n*this._rotateDelta.x/t.clientHeight),this._rotateUp(_n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new De,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Jv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function $v(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Qv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Kp),this.state=ut.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function eM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Zi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ut.DOLLY;break;case Zi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ut.ROTATE}break;case Zi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ut.PAN}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(Yh)}function tM(i){switch(this.state){case ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function nM(i){this.enabled===!1||this.enableZoom===!1||this.state!==ut.NONE||(i.preventDefault(),this.dispatchEvent(Yh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Kp))}function iM(i){this.enabled!==!1&&this._handleKeyDown(i)}function sM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ki.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ut.TOUCH_ROTATE;break;case Ki.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ut.TOUCH_PAN;break;default:this.state=ut.NONE}break;case 2:switch(this.touches.TWO){case Ki.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ut.TOUCH_DOLLY_PAN;break;case Ki.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ut.TOUCH_DOLLY_ROTATE;break;default:this.state=ut.NONE}break;default:this.state=ut.NONE}this.state!==ut.NONE&&this.dispatchEvent(Yh)}function rM(i){switch(this._trackPointer(i),this.state){case ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ut.NONE}}function oM(i){this.enabled!==!1&&i.preventDefault()}function aM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Zh(i,e){if(e===Mh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===wr||e===Oo){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===wr)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Wl=class extends di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Ii.extractUrlBase(e);o=Ii.resolveURL(l,this.path)}else o=Ii.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new xr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===em){try{o[je.KHR_BINARY_GLTF]=new gu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[je.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Su(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case je.KHR_MATERIALS_UNLIT:o[u]=new Qh;break;case je.KHR_DRACO_MESH_COMPRESSION:o[u]=new _u(r,this.dracoLoader);break;case je.KHR_TEXTURE_TRANSFORM:o[u]=new xu;break;case je.KHR_MESH_QUANTIZATION:o[u]=new yu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function cM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},$h=class{constructor(e){this.parser=e,this.name=je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new Ue(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Gt);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new bs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ao(h),l.distance=u;break;case"spot":l=new Eo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),mi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Qh=class{constructor(){this.name=je.KHR_MATERIALS_UNLIT}getMaterialType(){return fn}extendParams(e,t,n){let s=[];e.color=new Ue(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Gt),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,wt))}return Promise.all(s)}},eu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},tu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new De(a,a)}return Promise.all(r)}},nu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},iu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},su=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Gt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,wt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],Gt),Promise.all(r)}},au=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},lu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],Gt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,wt)),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=je.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},hu=class{constructor(e){this.parser=e,this.name=je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:pn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},du=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},fu=class{constructor(e){this.parser=e,this.name=je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},pu=class{constructor(e){this.name=je.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},mu=class{constructor(e){this.name=je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Ln.TRIANGLES&&l.mode!==Ln.TRIANGLE_STRIP&&l.mode!==Ln.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let g of u){let _=new He,m=new N,p=new Lt,M=new N(1,1,1),b=new fo(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&M.fromBufferAttribute(c.SCALE,y),b.setMatrixAt(y,_.compose(m,p,M));for(let y in c)if(y==="_COLOR_0"){let A=c[y];b.instanceColor=new Yi(A.array,A.itemSize,A.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);gt.prototype.copy.call(b,g),this.parser.assignFinalMaterial(b),f.push(b)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},em="glTF",ko=12,jp={JSON:1313821514,BIN:5130562},gu=class{constructor(e){this.name=je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ko),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==em)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-ko,r=new DataView(e,ko),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===jp.JSON){let l=new Uint8Array(e,ko+o,a);this.content=n.decode(l)}else if(c===jp.BIN){let l=ko+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_u=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Mu[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Mu[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ir[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let _=f.attributes[g],m=c[g];m!==void 0&&(_.normalized=m)}u(f)},a,l,Gt,d)})})}},xu=class{constructor(){this.name=je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},yu=class{constructor(){this.name=je.KHR_MESH_QUANTIZATION}},Xl=class extends Ei{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,_=g-l,m=-2*f+3*d,p=f-d,M=1-m,b=p-d+u;for(let y=0;y!==a;y++){let A=o[_+y+a],E=o[_+y+c]*h,w=o[g+y+a],R=o[g+y]*h;r[y]=M*A+b*E+m*w+p*R}return r}},hM=new Lt,vu=class extends Xl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return hM.fromArray(r).normalize().toArray(r),r}},Ln={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ir={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jp={9728:Ht,9729:sn,9984:el,9985:vr,9986:ws,9987:qn},$p={33071:ii,33648:sr,10497:qi},Kh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Mu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},uM={CUBICSPLINE:void 0,LINEAR:ms,STEP:ps},jh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function dM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new li({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gn})),i.DefaultMaterial}function Ps(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function mi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function pM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mM(i){let e,t=i.extensions&&i.extensions[je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Jh(t.attributes):e=i.indices+":"+Jh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Jh(i.targets[n]);return e}function Jh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function bu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var _M=new He,Su=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new So(this.options.manager):this.textureLoader=new Ro(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ps(r,a,s),mi(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Ii.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Kh[s.type],a=Ir[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Pt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Kh[s.type],l=Ir[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(f&&f!==u){let p=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,b=t.cache.get(M);b||(_=new l(a,p*f,s.count*f/h),b=new dr(_,f/h),t.cache.add(M,b)),m=new fr(b,c,d%f/h,g)}else a===null?_=new l(s.count*c):_=new l(a,d,s.count*c),m=new Pt(_,c,g);if(s.sparse!==void 0){let p=Kh.SCALAR,M=Ir[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,A=new M(o[1],b,s.sparse.count*p),E=new l(o[2],y,s.sparse.count*c);a!==null&&(m=new Pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let w=0,R=A.length;w<R;w++){let x=A[w];if(m.setX(x,E[w*c]),c>=2&&m.setY(x,E[w*c+1]),c>=3&&m.setZ(x,E[w*c+2]),c>=4&&m.setW(x,E[w*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Jp[d.magFilter]||sn,h.minFilter=Jp[d.minFilter]||qn,h.wrapS=$p[d.wrapS]||qi,h.wrapT=$p[d.wrapT]||qi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ht&&h.minFilter!==sn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Dt(_);m.needsUpdate=!0,d(m)}),t.load(Ii.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),mi(u,o),u.userData.mimeType=o.mimeType||gM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[je.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[je.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[je.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new _r,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new xs,dn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return li}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[je.KHR_MATERIALS_UNLIT]){let u=s[je.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Gt),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,wt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=gn);let h=r.alphaMode||jh.OPAQUE;if(h===jh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===jh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==fn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new De(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==fn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==fn){let u=r.emissiveFactor;a.emissive=new Ue().setRGB(u[0],u[1],u[2],Gt)}return r.emissiveTexture!==void 0&&o!==fn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,wt)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ps(s,u,r),u})}createUniqueName(e){let t=ft.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Qp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=mM(l),u=s[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[je.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Qp(new Kt,l,t),s[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?dM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let _=h[f],m=o[f],p,M=l[f];if(m.mode===Ln.TRIANGLES||m.mode===Ln.TRIANGLE_STRIP||m.mode===Ln.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ho(_,M):new At(_,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Ln.TRIANGLE_STRIP?p.geometry=Zh(p.geometry,Oo):m.mode===Ln.TRIANGLE_FAN&&(p.geometry=Zh(p.geometry,wr));else if(m.mode===Ln.LINES)p=new gr(_,M);else if(m.mode===Ln.LINE_STRIP)p=new ys(_,M);else if(m.mode===Ln.LINE_LOOP)p=new po(_,M);else if(m.mode===Ln.POINTS)p=new mo(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&pM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),mi(p,r),m.extensions&&Ps(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ps(s,u[0],r),u[0];let d=new Sn;r.extensions&&Ps(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(wn.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ci(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let d=new He;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new uo(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],_=f.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let b=0,y=d.length;b<y;b++){let A=d[b],E=f[b],w=g[b],R=_[b],x=m[b];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let v=n._createAnimationTracks(A,E,w,R,x);if(v)for(let I=0;I<v.length;I++)p.push(v[I])}let M=new bo(r,void 0,p);return mi(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,_M)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new pr:l.length>1?h=new Sn:l.length===1?h=l[0]:h=new gt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),mi(h,r),r.extensions&&Ps(n,h,r),r.matrix!==void 0){let u=new He;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Sn;n.name&&(r.name=s.createUniqueName(n.name)),mi(r,n),n.extensions&&Ps(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof dn||d instanceof Dt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Ji[r.path]===Ji.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Ji[r.path]){case Ji.weights:l=ci;break;case Ji.rotation:l=hi;break;case Ji.translation:case Ji.scale:l=ui;break;default:n.itemSize===1?l=ci:l=ui;break}let h=s.interpolation!==void 0?uM[s.interpolation]:ms,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+Ji[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=bu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof hi?vu:Xl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xM(i,e,t){let n=e.attributes,s=new Tn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){let h=bu(Ir[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,c=new N;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let _=bu(Ir[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new un;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Qp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Mu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return $e.workingColorSpace!==Gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),mi(i,e),xM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?fM(i,e.targets,t):i})}var Fe=(i=0,e=0,t=0)=>new N(i,e,t),Ds=()=>new Lt,xt=Fe(1,0,0),Jt=Fe(0,1,0),Zn=Fe(0,0,1),Yl=Fe(0,-1,0),Rt=(i,e)=>e.clone().applyQuaternion(i),Tt=(i,e=Jt)=>i&&i.lengthSq()>1e-10?i.clone().normalize():e.clone(),Kn=(i,e)=>i&&e?i.clone().sub(e):null,zo=(i,e)=>i&&e?i.clone().lerp(e,.5):null,_t=(i,e,t)=>Math.max(e,Math.min(t,i)),Ye=(i,e)=>Ds().setFromAxisAngle(Tt(i),e*Math.PI/180),Pr=(i,e)=>Ds().setFromUnitVectors(Tt(i),Tt(e)),Cu=(i,e)=>Ds().slerp(i,e),Au=(i,e)=>Math.acos(_t(i.dot(e),-1,1))*180/Math.PI,Zl=[["l",1,0],["r",-1,1]],yM={pectoral_upper:"upper_arm_ease1",pectoral_middle:"spine_05",pectoral_lower:"spine_05",latissimus_arm:"spine_05",teres_major_arm:"scapula",coracoid:"upper_arm_ease1",biceps_arm:"upper_arm_ease2",triceps_blade:"upper_arm_ease2",triceps_arm:"upper_arm_ease2",blade_angle:"spine_05",blade_root:"spine_05",blade_top:"spine_05",trapezius_middle:"spine_05",trapezius_outer:"spine_05",trapezius_clavicle:"spine_05"},Tu=new WeakMap;function vM(i){if(Tu.has(i))return Tu.get(i);let e=[];i.traverse(_=>{_.isSkinnedMesh&&e.push(_)});let t=e[0]?.skeleton;if(!t||!t.boneInverses?.length)throw Error("\u6A21\u578B\u7F3A\u5C11\u8499\u76AE\u9AA8\u67B6");let n=t.bones.map(_=>_.name),s={},r={},o={},a={},c={};if(!["root","pelvis","spine_05","head","thigh_l","shin_l","foot_l","upper_arm_r","forearm_r","radius_r"].every(_=>n.includes(_)))throw Error("\u8BF7\u4F7F\u7528\u914D\u5957\u7684\u89E3\u5256\u4EBA\u4F53\u9AA8\u67B6");for(let[_,m]of t.bones.entries()){let p=t.boneInverses[_].clone().invert();s[m.name]=Fe().setFromMatrixPosition(p),r[m.name]=m.parent?.isBone?m.parent.name:null;let M=m.name.match(/^(.+)_ease([12])_([rl])$/);M&&(a[m.name]=[M[1]+"_"+M[3],Number(M[2])/(["forearm","shin"].includes(M[1])?2:3)]);let b=m.name.slice(0,-2),y=yM[b];y&&(c[m.name]=y==="spine_05"?y:y+m.name.slice(-2))}let h=[];function u(_){if(!_||o[_])return;let m=r[_];m&&u(m),o[_]=m?Kn(s[_],s[m]):s[_].clone(),h.push(_)}for(let _ of n)u(_);let d={l:[],r:[]};for(let _ of e){let m=_.geometry.getAttribute("position");for(let p=0;p<m.count;p++){if(m.getY(p)>-.022)continue;let M=m.getX(p)>0?"l":"r";d[M].push(Fe().fromBufferAttribute(m,p).sub(s["foot_"+M]))}}let f={};for(let[_]of Zl){let m=new Set;for(let p of[-75,-55,-35,-20,-10,-5,0,5,10,20,35,55,75])for(let M of[-30,-15,0,15,30]){let b=Rt(Ye(xt,p).multiply(Ye(Zn,M)),Jt),y=1/0,A;for(let E of d[_]){let w=E.dot(b);w<y&&(y=w,A=E)}A&&m.add(A)}f[_]=m.size?[...m]:[Fe(0,-.08,0)]}let g={names:h,rest:s,parent:r,offset:o,ease:a,keep:c,sole:f};return Tu.set(i,g),g}function wu(i,e,t){let n=t?i?.w:i?.p,s=n?.[e];if(!s||![s.x,s.y].every(Number.isFinite)||(s.visibility??1)<.31||(s.presence??1)<.25)return null;let r=Number.isFinite(s.z)?s.z:0;if(t)return Fe(s.x,-s.y,-r);let o=Number.isFinite(i.aspect)&&i.aspect>0?i.aspect:1;return Fe((s.x-.5)*o,.5-s.y,-r*o)}function ql(i,e){let t=i.length,n=-1;for(let r=0;r<t;r++)if(i[r]){for(let o=n+1;o<r;o++){if(n<0){i[o]=i[r].clone();continue}let a=e[r]-e[n],c=a>.46?_t(1-(e[r]-e[o])/.2,0,1):(e[o]-e[n])/a;i[o]=i[n].clone().lerp(i[r],c)}n=r}if(n<0)return i;for(let r=n+1;r<t;r++)i[r]=i[n].clone();let s=i.map((r,o)=>{if(o===0||o===t-1)return r;let a=i[o-1],c=i[o+1],l=zo(a,c);return r.distanceTo(l)>.1+1.6*a.distanceTo(c)?l:r});return s.map((r,o)=>{let a=0,c=Fe(),l=((e[o+1]??e[o])-(e[o-1]??e[o]))/(o>0&&o<t-1?2:1),h=_t(l*.63,.032,.07);for(let u=Math.max(0,o-8);u<=Math.min(t-1,o+8);u++){let d=e[o]-e[u];if(Math.abs(d)>3*h)continue;let f=Math.exp(-.5*(d/h)**2);a+=f,c.addScaledVector(s[u],f)}return c.multiplyScalar(1/a)})}function MM(i){let e=[];i.forEach((s,r)=>{let o=s?.t;e.push(Number.isFinite(o)&&(!r||o>e[r-1])?o:r?e[r-1]+1/30:0)});let t=[!0,!1].map(s=>Array.from({length:33},(r,o)=>ql(i.map(a=>wu(a,o,s)),e)));if(!t.some(s=>s[11][0]&&s[12][0]&&(s[23][0]&&s[24][0]||s[13][0]||s[14][0])))throw Error("\u6CA1\u6709\u8BC6\u522B\u5230\u8DB3\u591F\u7684\u4EBA\u4F53\u5173\u952E\u70B9\uFF0C\u8BF7\u4F7F\u7528\u80A9\u8180\u548C\u9ACB\u90E8\u6E05\u6670\u53EF\u89C1\u7684\u89C6\u9891\u3002");let n=new Map;return i.map((s,r)=>{let o=t.map(c=>c.map(l=>l[r]));function a(c,l){let h=c+">"+l,u=n.get(h);if(u?.frame===r)return u.v;let d=[c,l].flat(),f=d.some(g=>!wu(s,g,!0))&&(d.every(g=>wu(s,g,!1))||u?.image);for(let g of f?[o[1],o[0]]:o){let _=p=>typeof p=="number"?g[p]:zo(g[p[0]],g[p[1]]),m=Kn(_(l),_(c));if(!(!m||m.length()<.008)){if(m.normalize(),u){let p=Au(u.v,m),M=(d.some(b=>b>=13&&b<=21)?700:490)*a.dt;p>M&&(m=Rt(Cu(Pr(u.v,m),M/p),u.v))}return n.set(h,{frame:r,v:m,image:g===o[1]}),m}}return null}return a.dt=Math.max(1/240,r>0?e[r]-e[r-1]:1/30),a})}function Eu(i,e){let t=Tt(e),n=Tt(i.clone().addScaledVector(t,-i.dot(t)),xt),s=Tt(Fe().crossVectors(n,t),Zn);return Ds().setFromRotationMatrix(new He().makeBasis(Tt(Fe().crossVectors(t,s),xt),t,s)).normalize()}function Dn(i,e,t){return t?Pr(Rt(i,e),t).multiply(i):i.clone()}function tm(i,e){let t=Ds().angleTo(i)*180/Math.PI;return t>e?Cu(i,e/t):i}function Ls(i,e,t){let n=i.clone().projectOnPlane(t),s=e.clone().projectOnPlane(t);return n.lengthSq()<1e-4||s.lengthSq()<1e-4?0:(n.normalize(),s.normalize(),Math.atan2(t.dot(Fe().crossVectors(n,s)),n.dot(s))*180/Math.PI)}function bM(i,e,t){let n=t==="standing";if(n&&(t=i.map(()=>5)),!t?.some(Number.isFinite))return null;let s=i.map(p=>p.t),r=Fe();for(let p of e){let M=p(12,11)||p(24,23);M&&r.add(M.clone().setY(0))}let o=Tt(r,xt),a=Fe().crossVectors(o,Jt).normalize(),c=p=>p?Fe(p.dot(o),p.y,p.dot(a)):null,l=Math.abs(a.x)>.82,h=(p,M)=>Math.min(...M.map(b=>p.w?.[b]?.visibility??0)),u=(p,M)=>[0,1].map(b=>h(p,M.map(y=>y+b))**3),d=ql(t.map(p=>Number.isFinite(p)?Fe(p*.01,0,0):null),s),f=e.map((p,M)=>{let b=u(i[M],[23,25,27]),y=0,A=0;for(let E of[0,1]){let w=c(p(25+E,27+E));if(!w||b[E]<.04)continue;let R=Math.atan2(-w.z,-w.y)*180/Math.PI;R>=-20&&R<=65&&(y+=b[E]*R,A+=b[E])}return A>0?Fe(.01*y/A,0,0):null}),g=ql(f,s),_=[[11,13],[13,15],[15,17],[15,19],[17,19]],m=_.map(([p,M])=>[0,1].map(b=>ql(e.map((y,A)=>{let E=u(i[A],[p,M]),w=E[0]+E[1];if(w<.028)return null;let R=E[b]<.12&&E[1-b]>2*E[b]?1-b:b,x=c(y(p+R,M+R));if(!x)return null;if(R!==b&&(x.x*=-1),l&&p!==17){let v=c(y(p+1-R,M+1-R));v&&E[1-R]>.02&&x.lerp(Fe((R===b?-1:1)*v.x,v.y,v.z),E[1-R]/w),x.x=_t(x.x,-.22,.22),p===11&&(x.x=(b===0?1:-1)*_t(Math.abs(x.x),.085,.19))}return Tt(x,Yl)}),s)));return e.map((p,M)=>{let b=_t(d[M].x*100,0,150),y=n?2:_t(g[M]?g[M].x*100:b*.28,-4,Math.min(50,4+.52*b)),A=c(p([23,24],[11,12]))||Jt.clone(),E=_t(Math.atan2(A.z,A.y)*180/Math.PI,-12,n?25:74),w=(R,x)=>{if(Array.isArray(R)&&R[0]===23)return Rt(Ye(xt,E),Jt);if(R===12&&x===11||R===24&&x===23||R===8&&x===7)return xt.clone();for(let v of[0,1]){let I=_.findIndex(([D,G])=>R===D+v&&x===G+v);if(I>=0)return m[I][v][M]||null;if(R===15+v&&Array.isArray(x))return m[3][v][M]||null}return c(p(R,x))};return w.dt=p.dt,w.support={bend:b,tibia:y},w})}var Ru=(i,e)=>i?.length===e&&e>0&&typeof i.every=="function"&&i.every(Number.isFinite),nm=(i,e)=>!!i&&[i.knee,i.ankle,i.trunk].every(t=>Ru(t,e));function SM(i,e,t){let n=l=>{let h=l.slice().sort((d,f)=>d-f),u=Math.floor(h.length/2);return h.length%2?h[u]:(h[u-1]+h[u])/2},s=Ru(e.ankleWidth,i.length)?_t(n(e.ankleWidth),.24,.58):.4,r=Ru(e.kneeWidth,i.length)?e.kneeWidth:null,o=[],a=t.offset.foot_l.length();if(r)for(let l=0;l<i.length;l++){let h=(r[l]-s)/2,u=Math.sqrt(Math.max(0,a*a-h*h))*Math.sin(e.ankle[l]*Math.PI/180);u>.09&&e.knee[l]>80&&o.push(Math.atan2(h,u)*180/Math.PI)}let c=o.length?_t(n(o),10,25):17;i.forEach((l,h)=>{let u=e.knee[h],d=e.ankle[h],f=e.trunk[h],g=wn.smoothstep(u,5,112),_=r?_t(r[h],.14,.68):wn.lerp(.28,s+.1,g);l.support={bend:u,tibia:d,lean:f,halfFoot:s/2,halfKnee:_/2,toe:c}})}function TM(i,e,t){let{rest:n,offset:s}=i,{bend:r,lean:o}=e,a=wn.smoothstep(r,0,105),c=wn.smoothstep(r,86,132),l=[3*a-8*c,3*a-4*c,a,-a,-2*a,-3*a],h=["pelvis","spine_01","spine_02","spine_03","spine_04","spine_05"],u=Fe();for(let _=0;_<h.length;_++){let m=_===5?Kn(zo(n.upper_arm_l,n.upper_arm_r),n.spine_05):s[h[_+1]].clone();_||m.add(Kn(n.pelvis,zo(n.thigh_l,n.thigh_r))),u.add(Rt(Ye(xt,l[_]),m))}let d=o-Math.atan2(u.z,u.y)*180/Math.PI;h.forEach((_,m)=>{t[_]=Ye(xt,d+l[m])});let f=d+l[5],g=_t(o*.24+1.5,f-33,f+15);t.neck_01=Ye(xt,wn.lerp(f,g,.32)),t.neck_02=Ye(xt,wn.lerp(f,g,.69)),t.head=Ye(xt,g)}function wM(i,e,t,n,s){let{bend:r,tibia:o,halfFoot:a,halfKnee:c,toe:l}=e,h=n*i.rest["thigh"+t].x,u=i.offset["toes"+t],d=n*l-Math.atan2(u.x,u.z)*180/Math.PI;for(let[f,g,_,m]of[["thigh","shin",o-r,c-h],["shin","foot",o,a-c]]){let p=i.offset[g+t],M=m/p.length(),b=Ye(xt,_).multiply(Pr(p,Fe(n*M,-Math.sqrt(1-M*M),0)));s(f,b.multiply(Ye(p,-d*(f==="shin"?.72:.48))))}s("foot",Ye(Jt,d))}function Kl(i,e=i?.knee?.length){return i===!0||nm(i,e)?Fe(0,-.009,-.091):Fe(0,.009,-.107)}function EM(i,e,t,n,s,r,o){let{rest:a,offset:c}=i,l=a.neck_01.clone().add(Kl(!0)).addScaledVector(xt,s*.36),h=wn.smoothstep(t,8,118),u=Rt(Ye(xt,12-6*h),Jt),d=Tt(Zn.clone().projectOnPlane(u)),f=l.addScaledVector(u,-.074).addScaledVector(d,-.034),g=Kn(f,a["upper_arm"+n]),_=Tt(g),m=g.length(),p=c["forearm"+n],M=Kn(a["hand"+n],a["forearm"+n]),b=p.length(),y=M.length(),A=(b*b-y*y+m*m)/(2*m),E=Tt(Fe(.14*s,-1,-.38+.18*h).projectOnPlane(_)),w=_.multiplyScalar(A).addScaledVector(E,Math.sqrt(Math.max(0,b*b-A*A))),R=g.sub(w),x=Tt(R),v=Pr(p,w);v.premultiply(Ye(w,Ls(Rt(v,Zn),x,Tt(w))));let I=Dn(v,M,x),D=Dn(I,c["middle_01"+n],u),G=Kn(a["index_01"+n],a["little_01"+n]),F=Ls(Rt(D,G),Fe(-s,0,0),u);D.premultiply(Ye(u,F));let B=I.clone().multiply(Ye(c["hand"+n],F));for(let[te,me]of Object.entries({upper_arm:v,forearm:I,radius:B,hand:D}))r(te,e.clone().multiply(me));let H={index:[67,42,30],middle:[63,49,26],ring:[48,55,23],little:[26,53,21]};for(let[te,me]of Object.entries(H))me.forEach((ve,Te)=>{o(te+"_0"+(Te+1),Ye(Fe(-1,0,-s*.16),ve))});let j=(te,me,ve)=>Fe(s*te,0,0).addScaledVector(u,me).addScaledVector(d,ve),k=Dn(D,c["thumb_02"+n],j(-14,20,36)),z=Dn(k,c["thumb_03"+n],j(15,18,18)),K=Dn(z,Fe(9*s,-19,10),j(19,12,-3));o("thumb_01",D.clone().invert().multiply(k)),o("thumb_02",k.clone().invert().multiply(z)),o("thumb_03",z.clone().invert().multiply(K))}function AM(i,e,t){let{rest:n,offset:s,parent:r,ease:o,keep:a,names:c}=i,l={},h={},u={},d={},f=e(12,11)||e(24,23)||xt,g=e(24,23)||f,_=e([23,24],[11,12])||Jt,m=Eu(f,_),p=Eu(g,Tt(_.clone().lerp(Jt,.22))),M=Number.isFinite(e.support?.lean);if(M)TM(i,e.support,l),m=l.spine_05;else{l.pelvis=p;for(let v=1;v<=5;v++)l["spine_0"+v]=p.clone().slerp(m,v/5);let w=e([7,8],0),R=e(8,7),x=m.clone();if(w&&R){let v=Tt(Fe().crossVectors(w,R),_);if(v.dot(_)>.1){let I=Eu(R,v);x=m.clone().multiply(tm(m.clone().invert().multiply(I),70))}}l.neck_01=m.clone().slerp(x,.34),l.neck_02=m.clone().slerp(x,.68),l.head=x}for(let[w,R,x]of Zl){let v="_"+w,I=(Te,ye)=>{h[Te+v]=ye},D=(Te,ye)=>{l[Te+v]=ye};if(e.bar&&M)EM(i,m,e.support.bend,v,R,D,I);else if(e.bar){let Te=n["upper_arm"+v],Z=n.neck_01.clone().add(Kl(!1)).addScaledVector(xt,R*.36).sub(Te),Q=Tt(Z),de=Z.length(),Ee=s["forearm"+v],ge=Kn(n["hand"+v],n["forearm"+v]),Ve=Ee.length(),yt=ge.length()+.061,P=(Ve*Ve-yt*yt+de*de)/(2*de),nt=Tt(Fe(.2*R,-1,-.65).projectOnPlane(Q)),Be=Q.multiplyScalar(P).addScaledVector(nt,Math.sqrt(Math.max(0,Ve*Ve-P*P))),Pe=Tt(Z.sub(Be)),_e=Tt(Be),Qe=Pr(Ee,Be);Qe.premultiply(Ye(_e,Ls(Rt(Qe,Zn),Pe,_e)));let ce=Dn(Qe,ge,Pe),Ce=Dn(ce,s["middle_01"+v],Pe),st=Ls(Rt(Ce,Kn(n["index_01"+v],n["little_01"+v])),Fe(-R,0,0),Pe),lt=Ye(Pe,st);D("upper_arm",m.clone().multiply(Qe)),D("forearm",m.clone().multiply(lt).multiply(ce)),D("radius",m.clone().multiply(lt).multiply(ce)),D("hand",m.clone().multiply(lt).multiply(Ce));for(let C of["little","ring","middle","index"])for(let S=1;S<=3;S++)I(C+"_0"+S,Ye(Fe(-1,0,-R*.16),[0,65,72,42][S]))}else{let Te=e(11+x,13+x),ye=e(13+x,15+x);if(!M){let ce=Rt(m,Yl),Ce=Te?Au(ce,Te):0,st=_t((Ce-14)/90,0,1.35);I("girdle",Ye(Fe(-.57,.085*R,.816*R),st*4.5)),I("scapula",Ye(Jt,-R*st*5).multiply(Ye(Fe(-.56,-R*.19,.8*R),st*20)))}let Z=s["forearm"+v],Q=Dn(m,Z,Te);if(Te&&ye){let ce=Ls(Rt(Q,Zn),ye,Te),Ce=_t((Au(Te,ye)-13)/36,0,1),st=_t((165-Math.abs(ce))/50,0,1),lt=Ce*st*_t(ce,-75,75),C=t["arm"+w]??lt;t["arm"+w]=_t(lt,C-400*e.dt,C+400*e.dt),Q.premultiply(Ye(Te,t["arm"+w]))}D("upper_arm",Q);let de=Kn(n["hand"+v],n["forearm"+v]),Ee=Dn(Q,de,ye);D("forearm",Ee);let ge=e(17+x,19+x),Ve=Tt(ye||Rt(Ee,de)),yt=Kn(n["index_01"+v],n["little_01"+v]),P=-60;if(ge){let ce=Ls(Rt(Ee,yt),ge,Ve)*-R,Ce=t["radius"+w]??-60,st=ce+360*Math.round((Ce-ce)/360);P=_t(_t(st,-155,20),Ce-460*e.dt,Ce+460*e.dt),t["radius"+w]===void 0&&(P=_t(st,-155,20)),t["radius"+w]=P}let nt=Ye(Ve,-R*P).multiply(Ee);D("radius",nt);let Be=e(15+x,[17+x,19+x]),Pe=Dn(nt,s["middle_01"+v],Be),_e=tm(nt.clone().invert().multiply(Pe),28),Qe=t["wrist"+w];if(Qe){let ce=Qe.angleTo(_e)*180/Math.PI;ce>380*e.dt&&_e.copy(Qe.clone().slerp(_e,380*e.dt/ce))}t["wrist"+w]=_e,D("hand",nt.clone().multiply(_e));for(let ce of["little","ring","middle","index"])for(let Ce=1;Ce<=3;Ce++)I(ce+"_0"+Ce,Ye(Fe(-1,0,-R*.16),[0,12,22,12][Ce]))}if(M){wM(i,e.support,v,R,D);continue}if(e.support){let{bend:Te,tibia:ye}=e.support;for(let[Z,Q,de,Ee]of[["thigh","shin",ye-Te,.04],["shin","foot",ye,.022]]){let ge=s[Q+v],Ve=Ee/ge.length(),yt=Fe(R*Ve,-Math.sqrt(1-Ve*Ve),0);D(Z,Ye(xt,de).multiply(Pr(ge,yt)))}D("foot",Ye(Jt,R*(10-27.9)));continue}let G=e(23+x,25+x),F=e(25+x,27+x),B=Dn(p,s["shin"+v],G);D("thigh",B);let H=Dn(B,s["foot"+v],F);D("shin",H);let j=e(29+x,31+x),k=Rt(p,Zn).setY(0).normalize(),z=j?Tt(j.clone().setY(0),k):k,K=Math.atan2(k.x,k.z)*180/Math.PI,te=j?_t(Ls(k,z,Jt),-45,45):R*10,me=j?-Math.asin(_t(j.y,-1,1))*180/Math.PI:0,ve=_t(Math.sign(me)*Math.max(0,Math.abs(me)-8),-26,55);D("foot",Ye(Jt,K+te-R*27.9).multiply(Ye(xt,ve)))}function b(w){if(!w)return Ds();if(u[w])return u[w];let R=b(r[w]);if(o[w]){let[v,I]=o[w];b(v),h[w]=Cu(h[v],I)}a[w]&&(l[w]=b(a[w])),l[w]&&(h[w]=R.clone().invert().multiply(l[w]).normalize()),h[w]||(h[w]=Ds()),u[w]=R.clone().multiply(h[w]);let x=r[w];return d[w]=x?d[x].clone().add(Rt(R,s[w])):Fe(),u[w]}for(let w of c)b(w);let y=zo(d.foot_r,d.foot_l),A=1/0;for(let[w]of Zl){let R="foot_"+w,x=Rt(u[R].clone().invert(),Jt);for(let v of i.sole[w])A=Math.min(A,d[R].y+x.dot(v))}let E=Fe(-y.x,.002-A,-y.z-.055);return{local:h,root:E}}function Iu(i,e,t=null,n=!1,s=null){if(!Array.isArray(e)||!e.length)throw Error("\u6CA1\u6709\u53EF\u7528\u4E8E\u52A8\u4F5C\u91CD\u5EFA\u7684\u5E27");let r=vM(i),o=MM(e),a=t!=="standing"&&nm(s,e.length),c=a?s.knee:t,l=c&&bM(e,o,c)||o;a&&l!==o&&SM(l,s,r);let h=Object.fromEntries(r.names.map(f=>[f,[]])),u={root:[]},d={};for(let f of l){f.bar=n&&!!f.support;let g=AM(r,f,d);u.root.push(g.root.toArray());for(let _ of r.names){let m=h[_],p=g.local[_].normalize().toArray(),M=m[m.length-1];if(M&&p.reduce((b,y,A)=>b+y*M[A],0)<0)for(let b=0;b<4;b++)p[b]*=-1;m.push(p)}}return{rot:h,pos:u}}function im(i){if(i!=="curl"&&i!=="raise")throw Error("\u6559\u5B66\u52A8\u4F5C\u4EC5\u652F\u6301 curl \u6216 raise");let e=[];for(let t=0;t<=96;t++){let n=t/30,s=t/96,r=_t(s<.46?(s-.04)/.42:(.97-s)/.46,0,1),o=.5-.5*Math.cos(Math.PI*r),a=new Array(33),c=(_,m)=>a[_]=m,l=i==="curl",h=Ye(xt,(l?2.5:1)-o*2),u=Rt(h,Fe(0,.477,0)),d=u.clone().add(Fe(0,.187,.032));c(0,d.clone().add(Fe(0,0,.103)));for(let[,_,m]of Zl){let p=Fe(_*.087,0,0),M=Fe(_*.129,-.405,.018),b=Fe(_*.158,-.803,-.012),y=u.clone().add(Fe(_*(.17+.007*o),l?0:.025*o,.007*o));for(let G=0;G<3;G++)c(1+3*m+G,d.clone().add(Fe(_*(.022+.012*G),.031,.083)));c(7+m,d.clone().add(Fe(_*.075,0,0))),c(9+m,d.clone().add(Fe(_*.023,-.036,.087))),c(11+m,y),c(23+m,p),c(25+m,M),c(27+m,b),c(29+m,Fe(_*.153,-.862,-.059)),c(31+m,Fe(_*.195,-.862,.183));let A=l?Ye(Zn,_*9).multiply(Ye(xt,-2-9*o)):Ye(Jt,-_*12).multiply(Ye(Zn,_*(11+79*o))),E=l?Ye(Zn,_*5).multiply(Ye(xt,-12-126*o)):Ye(Jt,-_*14).multiply(Ye(Zn,_*(10+74*o))).multiply(Ye(xt,-7)),w=y.clone().addScaledVector(Rt(A,Yl),.273),R=Rt(E,Yl),x=w.clone().addScaledVector(R,.25),v=Ye(R,_*(l?10:88)).multiply(E),I=Rt(v,xt).multiplyScalar(_),D=x.clone().addScaledVector(R,.117);c(13+m,w),c(15+m,x),c(17+m,D.clone().addScaledVector(I,-.031)),c(19+m,D.clone().addScaledVector(I,.031)),c(21+m,x.clone().addScaledVector(R,.079).addScaledVector(I,.041))}let f=a.map(_=>({x:_.x,y:-_.y,z:-_.z,visibility:1})),g=f.map(_=>({x:.5+_.x*.5,y:.47+_.y*.5,z:_.z*.5,visibility:1}));e.push({t:n,p:g,w:f,aspect:1})}return e}var om=Object.freeze({male:"./assets/body.glb",female:"./assets/body-female.glb"});function am(i,e,t,n,s){let r=n>=0&&!s;for(let o=0;o<512;o++)e.set([127,147,168,r?0:255],4*o);t.forEach(({cells:o,color:a},c)=>{if(r&&c!==n)return;let l=[1,3,5].map(h=>parseInt(a.slice(h,h+2),16));for(let h of o)e.set([...l,255],h*4)});for(let o of i)o.visible=!s||o.userData.tag==="bones",o.userData.tag!=="muscles"&&(o.material.transparent=r,o.material.opacity=r?o.userData.tag==="bones"?.45:.09:1,o.material.depthWrite=!r)}var RM=new Map([["lyingLegRaise","thigh"],["hamstringStretch","thigh"],["crunch","thigh"],["bridge","thigh"],["childPose","shin"],["legPress","thigh"],["tyson","thigh"],["plank","thigh"],["pushup","thigh"],["climber","thigh"]]),sm=new Set(["pullup","latPulldown"]);function CM(i){let e=1/0;for(let{skeleton:t,geometry:n}of i){t.update();let s=t.boneMatrices,{position:r,skinWeight:o,skinIndex:a}=n.attributes,c=r.array,l=o.array,h=a.array;for(let u=0,d=0;u<c.length;u+=3,d+=4){let f=0;for(let g=d;g<d+4;g++){if(!l[g])continue;let _=h[g]*16;f+=l[g]*(c[u]*s[_+1]+c[u+1]*s[_+5]+c[u+2]*s[_+9]+s[_+13])}f<e&&(e=f)}}return e}function rm(i){let e=new Map,t=[],n=1/0;i.traverse(g=>{if(g.isBone&&e.set(g.name,g),!g.isSkinnedMesh)return;g.userData.tag=g.material.name,t.push(g);let _=g.geometry.getAttribute("position");for(let m=0;m<_.count;m++)n=Math.min(n,_.getY(m))});let s=t.find(g=>g.userData.tag==="muscles");if(!s||!e.has("foot_l")||!e.has("neck_01"))throw Error("\u7F3A\u5C11\u914D\u5957\u7684\u808C\u8089\u7F51\u683C\u6216\u9AA8\u67B6\u3002");let r=Array.from(e.values(),g=>[g,g.position.clone(),g.quaternion.clone()]),o=e.get("foot_l").getWorldPosition(new N),a=new WeakMap,c=[],l=[],h,u;function d(g,_){i.position.set(0,0,0),h=_,h&&(a.has(g)||a.set(g,[]),u=a.get(g));for(let[p,M,b]of r)p.position.copy(M),p.quaternion.copy(b);let m=([p,M])=>[e.get(p),M];c=Object.entries(g.rot).map(m),l=Object.entries(g.pos).map(m),i.updateMatrixWorld(!0)}function f(g){for(let[_,m]of c)_.quaternion.fromArray(m[g]);for(let[_,m]of l)_.position.fromArray(m[g]);if(h){if(!u[g]){i.position.set(0,0,0),i.updateMatrixWorld(!0);let _=new N().setFromMatrixPosition(e.get(h+"_l").matrixWorld).lerp(new N().setFromMatrixPosition(e.get(h+"_r").matrixWorld),.5);u[g]=_.negate().setY(.002-CM(t))}i.position.copy(u[g])}i.updateMatrixWorld(!0)}return{root:i,skin:s,meshes:t,bones:e,sole:n-o.y,set:d,pose:f}}function IM(i,e){let t=["l","r"].map(n=>["pelvis","thigh_"+n,"shin_"+n,"foot_"+n].map(s=>{let r=i.bones.get(s),o=e.bones.get(s);return{parent:r.parent.name,delta:r.position.clone().sub(o.position)}}));return n=>{let s=new Lt,r=new Lt,o=new N,a=n.pos.root.map((c,l)=>{let h=new N().fromArray(c);for(let u of t){s.identity();for(let{parent:d,delta:f}of u){let g=n.rot[d];g&&s.multiply(r.fromArray(g[l])),h.addScaledVector(o.copy(f).applyQuaternion(s),.5)}}return h.y+=i.sole-e.sole,h.toArray()});return{rot:n.rot,pos:{...n.pos,root:a}}}}function lm(i,e="male"){if(i.male===i.female)throw Error("\u8BF7\u5206\u522B\u8F7D\u5165\u4E24\u79CD\u4F53\u578B\u3002");let t={male:rm(i.male),female:rm(i.female)},n=new WeakMap,s=IM(t.male,t.female),r,o=-1,a,c=!1;function l(f){if(!Object.hasOwn(t,f))throw RangeError("\u672A\u77E5\u4F53\u578B");if(r!==f){r=f;for(let[g,_]of Object.entries(t))_.root.visible=g===r;o>=0&&t[r].pose(o)}}l(e);function h(f,g=null,_=!1,m=null,p=null){let M=Iu(t.male.root,f,g,_,m);return n.set(M,{female:Iu(t.female.root,f,g,_,m),anchor:sm.has(p)?"thigh":RM.get(p),overhead:sm.has(p)}),M}function u(f){n.has(f)||n.set(f,{female:s(f)});let g=n.get(f);a=g.anchor,c=!!g.overhead,t.male.set(f,a),t.female.set(g.female,a),o=-1}function d(f){t[r].pose(f),o=f}return{models:t,select:l,fromFrames:h,set:u,pose:d,get ground(){return!!a&&!c},get overhead(){return c},get current(){return t[r]},get kind(){return r}}}var PM=async(i,e)=>(await new Wl().loadAsync(e)).scene;function cm(i,e,t,n){return i.ground?{y:.44,z:0,eye:2.15,half:Math.max(.84,1.13/t)}:i.overhead?{y:1.04,z:.035,eye:1.38,half:Math.max(1.21,1.22/t)}:{y:.85,z:e?.035:.095,eye:1.19,half:Math.max(1.055,(e?.91:.605)/t,n?1.16:0)}}async function hm(i,e,t,{initial:n="male",loadModel:s=PM}={}){let r=new zl({canvas:i,alpha:!0,antialias:!0,powerPreference:"high-performance"});r.setPixelRatio(Math.min(devicePixelRatio,1.75));let o=new co,a=new Ci(-1,1,1,-1,.02,50),c=new Gl(a,i),l=!0,h=!1,u=!1,d=!1,f=[];c.minZoom=.45,c.maxZoom=5,c.addEventListener("start",()=>h=!0),c.addEventListener("end",()=>h=!1),c.addEventListener("change",()=>{l=!0,h&&t()});function g(){let z=i.clientWidth,K=i.clientHeight;if(!z||!K)return;let te=cm(R,u,z/K,i.parentElement.clientWidth<510).half;r.setSize(z,K,!1),a.top=te,a.bottom=-te,a.left=-te*z/K,a.right=-a.left,a.updateProjectionMatrix(),l=!0}function _(z,K=0){let[te,me]={source:[4*Math.sin(K),4*Math.cos(K)],front:[0,4],back:[0,-4],side:[-4,0],angle:[-3.33,2.1]}[z],ve=cm(R,u,1,!1);c.target.set(0,ve.y,ve.z),a.zoom=1,a.position.set(te,ve.eye,me),c.update(),g()}o.add(new To(15858943,11517135,1.45));for(let[z,K,te,me,ve]of[[-3,4,2,16774636,2.22],[3,2,-4,11656447,2.12],[-2,0,-3,12903935,.74]]){let Te=new bs(me,ve);Te.position.set(z,K,te),o.add(Te)}let m=new Io(5,25,5272720,5272720);m.material.transparent=!0,m.material.opacity=.17,o.add(m);for(let z of[.58,.595]){let K=new At(new vo(z,z+(z===.58?.004:.0014),160),new fn({color:5938089,transparent:!0,opacity:.6}));K.rotation.x=-Math.PI/2,o.add(K)}let p=document.createElement("canvas");p.width=p.height=160;let M=p.getContext("2d"),b=M.createRadialGradient(80,80,0,80,80,78);b.addColorStop(0,"#040919ee"),b.addColorStop(1,"#04091900"),M.fillStyle=b,M.fillRect(0,0,160,160);let y=new At(new vs(1.19,.91),new fn({map:new go(p),transparent:!0,depthWrite:!1}));y.rotation.x=-Math.PI/2,y.position.y=2e-4,o.add(y);let A=new Uint8Array(512*4),E=new _s(A,512,1,on);E.colorSpace=wt,E.needsUpdate=!0;let w=Object.fromEntries(await Promise.all(Object.entries(om).map(async([z,K])=>[z,await s(z,K)]))),R=lm(w,n);new ResizeObserver(g).observe(i.parentElement);let x=Object.values(R.models).flatMap(z=>z.meshes);for(let z of x){let K=z.userData.tag;z.frustumCulled=!1;let te={side:gn,roughness:.78};K==="muscles"?(te.map=E,te.alphaTest=.45):te.color=K==="bones"?15721163:K==="connective"?12897235:9610422,z.material=new li(te)}o.add(w.male,w.female);let v=new Sn,I=new N;function D(){let{bones:z}=R.current;z.get("spine_05").add(v),v.position.copy(z.get("neck_01").position).add(I)}function G(z,K,te,me){let ve=new At(new yo(K,K,te,48),new li({color:me,roughness:.44,metalness:.32}));ve.rotation.z=Math.PI/2,ve.position.x=z,v.add(ve)}G(0,.016,1.47,12900582);for(let z of[-1,1])G(z*.65,.027,.21,9547720),G(z*.579,.137,.045,3360350),G(z*.579,.118,.048,1648176),G(z*.579,.056,.055,4809079),G(z*.619,.038,.028,9615305);v.visible=!1;function F(z){R.select(z),D(),l=!0}function B(z,K,te=!1,me=null){R.set(z),I.copy(Kl(me,z.pos.root.length)),D(),v.visible=te,u=K,g(),l=!0}function H(z){R.pose(z),l=!0}function j(z,K,te){f=z,d=te,am(x,A,z,K,te),E.needsUpdate=!0,l=!0}let k=[0,0];return i.addEventListener("pointerdown",z=>k=[z.clientX,z.clientY]),i.addEventListener("pointerup",z=>{if(d||z.button!==0||Math.hypot(z.clientX-k[0],z.clientY-k[1])>4)return;let K=i.getBoundingClientRect(),te=new Co;te.setFromCamera(new De((z.clientX-K.left)*2/K.width-1,1-2*(z.clientY-K.top)/K.height),a);let{skin:me}=R.current;me.computeBoundingSphere();let ve=te.intersectObject(me,!1).find(ye=>A[4*Math.floor(ye.uv.x*512)+3]),Te=ve?f.findIndex(ye=>ye.cells.includes(Math.floor(ve.uv.x*512))):-1;e(Te)}),{look:_,pose:H,color:j,set:B,fromFrames:R.fromFrames,setPhysique:F,get physique(){return R.kind},capture:()=>{let z=i.width,K=i.height,te=r.getPixelRatio(),me=Math.min(3.5,1200/Math.max(1,i.clientHeight));try{r.setPixelRatio(me),r.setSize(i.clientWidth,i.clientHeight,!1),r.render(o,a);let ve=document.createElement("canvas");return ve.width=i.width,ve.height=i.height,ve.getContext("2d").drawImage(i,0,0),ve}finally{r.setPixelRatio(te),g(),l=!0}},draw:()=>{l&&(r.render(o,a),l=!1)}}}var um=Promise.resolve();function $i(i){if(i?.aborted)throw new DOMException("\u5DF2\u53D6\u6D88\u89C6\u9891\u5206\u6790","AbortError")}async function LM(i,e){let t=um.then(async()=>{if($i(e),location.protocol==="file:")throw new Error("\u8BF7\u4ECE\u672C\u5730\u542F\u52A8\u5668\u6253\u5F00\u9875\u9762\uFF0C\u4EE5\u4FBF\u52A0\u8F7D\u59FF\u6001\u8BC6\u522B\u6A21\u578B\u3002");let n=new URL("./vendor/vision/",document.baseURI),s=c=>new URL(c,n).href,{PoseLandmarker:r,FilesetResolver:o}=await import(s("vision_bundle.mjs")),a=await o.forVisionTasks(s("wasm"));return $i(e),r.createFromOptions(a,{baseOptions:{modelAssetPath:s("pose_landmarker_full.task"),delegate:"CPU"},runningMode:i,numPoses:1,minPoseDetectionConfidence:.5,minPosePresenceConfidence:.5,minTrackingConfidence:.5,outputSegmentationMasks:!1})});um=t.then(()=>{},()=>{});try{return await t}catch(n){throw $i(e),location.protocol==="file:"?n:new Error("\u672C\u5730\u59FF\u6001\u6A21\u578B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u6A21\u578B\u6587\u4EF6\u9F50\u5168\uFF0C\u5E76\u4F7F\u7528\u652F\u6301 WebAssembly \u548C WebGL 2 \u7684\u6D4F\u89C8\u5668\u3002",{cause:n})}}function DM(i){let e=i.landmarks?.[0],t=i.worldLandmarks?.[0],n=r=>r?.length===33&&r.every(o=>Number.isFinite(o.x)&&Number.isFinite(o.y)&&Number.isFinite(o.z));if(!n(e)||!n(t))return{p:null,w:null};let s=({x:r,y:o,z:a,visibility:c},l)=>({x:r,y:o,z:a,visibility:Number.isFinite(c)?c:e[l].visibility??0});return{p:e.map(s),w:t.map(s)}}function dm(i,e,t){if($i(t),i.error)throw new Error("\u89C6\u9891\u89E3\u7801\u5931\u8D25\uFF0C\u8BF7\u4F7F\u7528\u672C\u673A\u6D4F\u89C8\u5668\u652F\u6301\u7684\u89C6\u9891\u683C\u5F0F\u3002");return!i.seeking&&i.readyState>=2&&Math.abs(i.currentTime-e)<1e-6?Promise.resolve():new Promise((n,s)=>{function r(){clearTimeout(l),i.removeEventListener("seeked",o),i.removeEventListener("loadeddata",o),i.removeEventListener("canplay",o),i.removeEventListener("error",a),i.removeEventListener("emptied",a),t?.removeEventListener("abort",c)}function o(){i.seeking||i.readyState<2||(r(),n())}function a(){r(),s(new Error("\u65E0\u6CD5\u8BFB\u53D6\u89C6\u9891\u5E27\uFF0C\u8BF7\u91CD\u65B0\u9009\u62E9\u6587\u4EF6\uFF0C\u6216\u5C1D\u8BD5 H.264 \u7F16\u7801\u7684 MP4\u3002"))}function c(){r(),s(new DOMException("\u5DF2\u53D6\u6D88\u89C6\u9891\u5206\u6790","AbortError"))}let l=setTimeout(a,15e3);i.addEventListener("seeked",o),i.addEventListener("loadeddata",o),i.addEventListener("canplay",o),i.addEventListener("error",a),i.addEventListener("emptied",a),t?.addEventListener("abort",c,{once:!0});try{i.currentTime=e}catch(h){r(),s(h)}})}async function fm(i,{start:e=0,end:t=i.duration,fps:n=15,onProgress:s=()=>{},signal:r}={}){if($i(r),!(i.readyState>=1&&i.videoWidth>0&&i.videoHeight>0&&Number.isFinite(i.duration)&&i.duration>0))throw new Error("\u8BF7\u5148\u8F7D\u5165\u65F6\u957F\u548C\u5C3A\u5BF8\u6709\u6548\u7684\u89C6\u9891\u3002");if(![e,t,n].every(Number.isFinite)||!(n>0&&n<=240))throw new RangeError("\u8BF7\u68C0\u67E5\u89C6\u9891\u8D77\u6B62\u65F6\u95F4\u548C\u91C7\u6837\u7387\u3002");if(e=Math.max(0,e),t=Math.min(t,i.duration),!(e<t))throw new RangeError("\u89C6\u9891\u9009\u533A\u5185\u6CA1\u6709\u53EF\u7528\u753B\u9762\u3002");let o=Math.max(1,Math.ceil((t-e)*n-1e-8)),a=[],c=i.currentSrc||i.src,l=Math.min(1,960/Math.max(i.videoWidth,i.videoHeight)),h=document.createElement("canvas");h.width=Math.max(1,Math.round(i.videoWidth*l)),h.height=Math.max(1,Math.round(i.videoHeight*l));let u=h.getContext("2d",{alpha:!1});if(!u)throw new Error("\u6D4F\u89C8\u5668\u65E0\u6CD5\u5EFA\u7ACB\u89C6\u9891\u91C7\u6837\u753B\u5E03\u3002");i.pause(),s(0);let d=await LM("VIDEO",r);try{for(let f=0;f<o;f++){if($i(r),(i.currentSrc||i.src)!==c)throw new DOMException("\u5DF2\u5207\u6362\u89C6\u9891","AbortError");let g=e+f/n;await dm(i,g,r),$i(r),u.drawImage(i,0,0,h.width,h.height);let _=d.detectForVideo(h,Math.round(1e3*g));a.push({t:g,...DM(_)}),f+1<o&&s((f+1)/o)}return $i(r),await dm(i,e,r),s(1),{frames:a,fps:n}}finally{d.close(),h.width=h.height=1}}var Ns={source:"10.17632/37wyv32y8j.1",subjects:16,stableTrials:32,stableFrames:42474,hz:15,ridge:.001,offsets:[-6,-3,3,6],channels:["vl","vm"],weights:[[.5343556875,.3863909975],[.1574087994,.2439307739],[-.0793780922,.0348079995],[.1518672162,.1053464633],[-.0292408923,-.0530785127],[-.1633292241,-.1362322594],[.0215658922,.1102574261],[-.0751886599,-.1353397753],[-.1184176148,-.1152300126],[-.0043978938,.0807298089],[-.0213050416,.0648341552],[-.0499734799,-.0513703322],[-.031326932,.0822043701],[-.1804355278,-.1046460884],[-.286717594,-.2680462393],[-.0004299487,.1758507404]],evaluation:{stable:{depth:{vl:{r:.7678865695392285,mae:.1407439609648133,minR:.24444637787940504,maxR:.8783595852413785},vm:{r:.8088003343945217,mae:.13976941574717844,minR:.5596224358920208,maxR:.9417147921950753}},temporal:{vl:{r:.7835241367217549,mae:.13828489580172282,minR:.30571522835609327,maxR:.8950816894009093},vm:{r:.8171277042913021,mae:.13790652221249586,minR:.5982364388556135,maxR:.937144427693271}}},bosu:{depth:{vl:{r:.6148209279054124,mae:.15508729737462001,minR:.05349905582205634,maxR:.839558326100943},vm:{r:.7454120837348722,mae:.14352607490442337,minR:.5160934157999761,maxR:.9164455745191352}},temporal:{vl:{r:.6300951552293319,mae:.15316087533052256,minR:.08323408848884525,maxR:.8538099307364715},vm:{r:.7500310769859359,mae:.1430289832456988,minR:.5694449282367685,maxR:.9051907617033862}}},stableContrast:{measuredCrossR:.74649513532327,predictedCrossR:.9662733034578477,differenceR:.2759502931533116,differenceMAE:.14865093732044057,zeroDifferenceMAE:.16299625732498652}}};var LT=Ns.evaluation,mm=[{key:"vl",name:"\u80A1\u5916\u4FA7\u808C",id:"vas_lat_r",cells:[260,261,342,343]},{key:"vm",name:"\u80A1\u5185\u4FA7\u808C",id:"vas_med_r",cells:[262,263,344,345]}],jl=(i,e,t)=>Math.max(e,Math.min(t,i));function pm(i,e,t){let n=0;return t.map(s=>{for(;n+2<i.length&&i[n+1]<s;)n++;let r=jl((s-i[n])/(i[n+1]-i[n]),0,1);return e[n]+r*(e[n+1]-e[n])})}function UM(i){let e=l=>i[jl(l,0,i.length-1)],t=i.map((l,h)=>(e(h-2)+4*e(h-1)+6*l+4*e(h+1)+e(h+2))/16),n=t.slice().sort((l,h)=>l-h);function s(l){let h=(n.length-1)*l,u=Math.floor(h);return n[u]+(n[u+1]-n[u])*(h-u)}let r=s(.02),o=s(.98)-r;if(o<30)return null;let a=t.map(l=>jl((l-r)/o,0,1)),c=0;for(let l of a)if(c===0&&l<.3)c=1;else if(c===1&&l>.8)c=2;else if(c===2&&l<.3)return a;return null}function FM(i,e){if(!i||!e||i.length!==e.length||i.length<16)return null;let t=Array.from(i),n=Array.from(e);if(n.some(c=>!Number.isFinite(c)||c<-10||c>170)||t.some((c,l)=>!Number.isFinite(c)||l&&(c<=t[l-1]||c-t[l-1]>.25)))return null;let s=t.at(-1)-t[0];if(s<1.5||(t.length-1)/s<7.99)return null;let r=Array.from({length:1+Math.floor(s*Ns.hz+1e-4)},(c,l)=>t[0]+l/Ns.hz),o=UM(pm(t,n,r));if(!o)return null;let a=o.map((c,l)=>{let h=2*c-1,u=[1,h,h*h,h*h*h];for(let d of Ns.offsets){let f=o[jl(l+d,0,o.length-1)]-c;u.push(f,f*h,f*f)}return u});return Object.fromEntries(Ns.channels.map((c,l)=>{let h=a.map(u=>Math.max(0,u.reduce((d,f,g)=>d+f*Ns.weights[g][l],0)));return[c,pm(r,h,t)]}))}function gm(i){if(!i.record||i.exercise!=="squat")return null;let{quality:e,angle:t}=i.stats;return!e.length||e.length!==i.frames.length||!e.every(n=>n>=.45)||e.reduce((n,s)=>n+s,0)/e.length<.6?null:FM(i.frames.map(n=>n.t),t)}var Wo,X=i=>document.getElementById(i),Nn=i=>Array.from(document.querySelectorAll(i)),Ke=(i,e)=>X(i).textContent=e;function bt(i,e,t){let n=document.createElement(i);return e!=null&&(n.textContent=e),t&&(n.className=t),n}var _m;function Qi(i){clearTimeout(_m),Ke("toast",i),X("toast").hidden=!1,_m=setTimeout(()=>X("toast").hidden=!0,3800)}var Pu={\u4E3B\u529B:"#ff7562",\u534F\u540C:"#ffca56",\u7A33\u5B9A:"#48ddc9",\u76EE\u6807:"#58dfc6"},Fu=[[0,"#364864"],[.5,"#21c6bc"],[1,"#b7f678"]],OM=mm.map(({key:i,name:e,cells:t})=>({id:i,name:e+" \xB7 "+i.toUpperCase(),cells:t})),Lr=[],Lu=!1,Us={},Go=new Map,Vt,L,bm,at=-1,Fs=!1,Ni=0,Jl=null,$n=!1,Wt=-1,$t=!1,Jn=[],Sm="angle",$l=0,xn=null,Ot=!1,gi=()=>L.frames.length-1,Xt=()=>L?.video,Tm=Nn("#views button"),wm=Nn("#library button"),Em=(i,e,t)=>Math.max(e,Math.min(i,t));function Am(i){for(let e of Tm)e.classList.toggle("on",e.dataset.view===i)}function ec(i){Sm=i,Vt.look(i,L?.azimuth||0),Am(i)}function Rm(i){Vt.setPhysique(i);for(let e of Nn("#physique button"))e.setAttribute("aria-pressed",String(e.dataset.physique===i))}function xm(i,e){if(i<=0)return e[0][1];for(let t=1;t<e.length;t++){let[n,s]=e[t-1],[r,o]=e[t];if(i<=r)return"#"+[1,3,5].map(a=>{let c=parseInt(s.slice(a,a+2),16),l=parseInt(o.slice(a,a+2),16);return Math.round(c+(l-c)*(i-n)/(r-n)).toString(16).padStart(2,"0")}).join("")}return e.at(-1)[1]}function BM(i,e){let t=bt("span",null,"activityTrace"),n=bt("canvas"),s=bt("i");n.width=640,n.height=84;let r=n.getContext("2d"),o=c=>80-74*c/e;r.fillStyle="#95a4b966",r.fillRect(0,o(1),640,2);let a=r.createLinearGradient(0,o(0),0,o(1));for(let[c,l]of Fu)a.addColorStop(c,l);return r.strokeStyle=a,r.lineWidth=5,r.lineJoin="round",i.forEach((c,l)=>r.lineTo(l*640/gi(),o(c))),r.stroke(),t.append(n,s),{trace:t,marker:s}}function nc(){let i=$t&&!!L.ik,e=!i||os(L.sim,at);if(i){let t=[];e?L.sim.capacity[at]>=.999&&t.push("\u90E8\u5206\u808C\u675F\u8FBE\u4E0A\u9650"):t.push("\u5DF2\u9690\u85CF\u62C9\u529B \xB7 \u6B8B\u5DEE "+L.sim.residual[at].toFixed(1)+" N\xB7m"),Math.max(L.ik.knee[at],L.ik.hip[at])>=119&&t.push("\u63A5\u8FD1\u5173\u8282\u9650\u4F4D"),X("limitsIK").classList.toggle("alert",t.length>0),Ke("limitsIK",t.join(" \xB7 ")||"\u5DE6\u53F3\u5BF9\u79F0 \xB7 \u5355\u4FA7 46 \u4E2A\u808C\u8089\u5355\u5143")}for(let t of Jn){if(Ot){let n=xn[t.id][at];t.color=xm(n,Fu),t.value.textContent=n.toFixed(2),t.marker.style.left=100*at/gi()+"%"}else if($t){let n=L.sim.force[t.id][at];t.forceN=n,t.color=e?xm(n,L.sim.scale):"#7f93a8",t.value.textContent=e?n.toFixed(1)+" N":"\u2014"}t.dot.style.backgroundColor=t.color}if(L.ex.category==="stretching"&&at>=0){let t=L.stats.holdSide?.[at]||L.stats.swingSide?.[at],n=L.exercise==="childPose"||t==="\u53CC\u4FA7",s=Jn.map(r=>({...r,cells:t?n?r.cells:r.cells.filter(o=>o%2===(t==="\u5DE6"?1:0)):[]}));Vt.color(s,t?Wt:-1,$n)}else Vt.color(i&&Wt<0?wd(Jn):Jn,Wt,$n)}function ic(){for(let[e,t]of Jn.entries())t.btn.classList.toggle("on",e===Wt);X("bones").classList.toggle("on",$n);let i;if(Ot)i=`\u6839\u636E\u819D\u89D2\u53D8\u5316\u4F30\u8BA1\uFF0C\u53CC\u4FA7\u5BF9\u79F0\uFF0C\u672A\u8BA1\u8D1F\u91CD\u3002\u975E\u672C\u4EBA\u5B9E\u6D4B\uFF0C\u4E0D\u4EE3\u8868\u808C\u529B\u3002
\u6BCF\u5757\u808C\u8089\u6309\u5404\u6B21\u8BAD\u7EC3\u8BD5\u9A8C\u7684\u7B2C 95 \u767E\u5206\u4F4D\u6570\u5F52\u4E00\u4E3A 1\uFF0C\u53EF\u8D85\u8FC7 1\u3002`;else if($n)i="\u6B63\u5728\u663E\u793A\u9AA8\u9ABC\u3002\u70B9\u9009\u808C\u8089\u540D\u79F0\u53EF\u4EE5\u5355\u72EC\u89C2\u5BDF\u8FD9\u7EC4\u808C\u8089\u3002";else if($t&&L.ik){let e=Jn[Wt];i=e?e.group+" \xB7 \u6709\u6548\u5E27\u5355\u4FA7\u5CF0\u503C "+e.peak.toFixed(1)+" N\u3002"+(e.cells.length?"\u518D\u70B9\u4E00\u6B21\u6062\u590D\u3002":"\u65E0\u72EC\u7ACB\u7F51\u683C\uFF0C\u4EC5\u663E\u793A\u6570\u503C\u3002"):"\u5355\u4FA7\u62C9\u529B\u4F30\u8BA1\uFF0C\u5DE6\u53F3\u5BF9\u79F0\u3002\u5171\u7528\u5206\u533A\u663E\u793A\u62C9\u529B\u6700\u5927\u7684\u808C\u675F\u3002\u7070\u8272\u533A\u57DF\u65E0\u4F30\u8BA1\u503C\u3002"}else $t?i=Wt>=0?Jn[Wt].group+" \xB7 \u6A21\u578B\u5CF0\u503C "+Math.max(...L.sim.force[Jn[Wt].id]).toFixed(1)+" N\u3002\u518D\u70B9\u4E00\u6B21\u53EF\u663E\u793A\u5168\u90E8\u808C\u8089\u3002":"\u989C\u8272\u8868\u793A\u7B49\u6548\u808C\u8171\u62C9\u529B\uFF0C\u6309\u4E0A\u65B9\u523B\u5EA6\u5206\u6BB5\u6620\u5C04\u3002\u5DE6\u53F3\u955C\u50CF\u663E\u793A\uFF0C\u6570\u503C\u4E0D\u76F8\u52A0\u3002":Wt>=0?i=Jn[Wt].note+" \u518D\u70B9\u4E00\u6B21\u8FD4\u56DE\u5168\u90E8\u808C\u8089\u3002":Jn.length?i=(L.record?L.support?L.exercise==="squat"?"\u53CC\u817F\u6309\u5BF9\u79F0\u652F\u6491\u91CD\u5EFA\uFF0C\u906E\u6321\u65F6\u53EF\u7528\u5BF9\u4FA7\u624B\u81C2\u8865\u5168\u3002\u808C\u8089\u4EC5\u4E3A\u6559\u5B66\u6807\u6CE8\u3002":"\u4E0B\u80A2\u91C7\u7528\u7AD9\u7ACB\u59FF\u52BF\u8865\u5168\uFF0C\u906E\u6321\u65F6\u53EF\u80FD\u955C\u50CF\u624B\u81C2\u3002\u808C\u8089\u4EC5\u4E3A\u6559\u5B66\u6807\u6CE8\u3002":"\u808C\u8089\u6309\u6240\u9009\u52A8\u4F5C\u6807\u6CE8\uFF0C\u65E0\u6CD5\u4ECE\u89C6\u9891\u6D4B\u5F97\u4E2A\u4EBA\u808C\u529B\u3002":"\u989C\u8272\u8868\u793A\u808C\u8089\u5728\u52A8\u4F5C\u4E2D\u7684\u5178\u578B\u4F5C\u7528\u3002")+"\u70B9\u51FB\u808C\u8089\u53EF\u5355\u72EC\u67E5\u770B\u3002":i="\u81EA\u7531\u52A8\u4F5C\u4E0D\u9884\u8BBE\u53C2\u4E0E\u808C\u8089\u3002\u5BFC\u5165\u65F6\u53EF\u9009\u6DF1\u8E72\u3001\u5F2F\u4E3E\u6216\u4FA7\u5E73\u4E3E\u67E5\u770B\u5BF9\u5E94\u793A\u610F\u3002";!Ot&&!$t&&L.bar&&L.support&&!$n&&Wt<0&&(i="\u53CC\u817F\u6309\u5BF9\u79F0\u652F\u6491\u91CD\u5EFA\u3002\u80CC\u6760\u63E1\u59FF\u7531\u6A21\u578B\u8865\u5168\uFF0C\u91CD\u91CF\u672A\u77E5\u3002\u989C\u8272\u4EC5\u8868\u793A\u5178\u578B\u808C\u8089\u4F5C\u7528\u3002"),!xn&&L.record&&L.exercise==="squat"&&!$t&&!$n&&Wt<0&&(i+=`
\u819D\u89D2\u8F68\u8FF9\u4E0D\u8DB3\u4EE5\u4F30\u8BA1\u808C\u7535\uFF0C\u8BF7\u9009\u53D6\u53CC\u817F\u6E05\u6670\u3001\u52A8\u4F5C\u5B8C\u6574\u7684\u7247\u6BB5\u3002`),L.ex.experimental&&!$n&&Wt<0&&(i=L.ex.category==="stretching"?"\u62C9\u4F38\u89C2\u5BDF \xB7 \u8BC6\u522B\u5230\u4FDD\u6301\u6216\u6446\u52A8\u65F6\u6807\u4EAE\u76EE\u6807\u533A\u57DF\u3002\u5DE6\u53F3\u4EE5\u672C\u4EBA\u4E3A\u51C6\u3002\u989C\u8272\u65E0\u6CD5\u53CD\u6620\u808C\u8089\u5F20\u529B\u6216\u62C9\u4F38\u5F3A\u5EA6\u3002":"\u5B9E\u9A8C\u6A21\u677F \xB7 \u8BA1\u6570\u53EF\u80FD\u53D7\u673A\u4F4D\u6216\u906E\u6321\u5F71\u54CD\u3002\u4E09\u7EF4\u59FF\u6001\u672A\u7EA6\u675F\u5668\u68B0\u6216\u5730\u9762\u63A5\u89E6\uFF0C\u808C\u8089\u6309\u6559\u5B66\u89D2\u8272\u7740\u8272\u3002"),Ke("explain",i)}function Cm(i){L&&(Wt=Wt===i?-1:i,$n=!1,ic(),nc())}function Nu(i){$t=i==="forces"&&!!L.sim,Ot=i==="semg"&&!!xn,Wt=-1,$n=!1,X("mode").hidden=!L.sim&&!xn,X("forces").hidden=!L.sim,X("semg").hidden=!xn,X("limitsIK").hidden=X("weight").hidden=!L.ik||!$t;for(let r of Nn("[data-kg]"))r.classList.toggle("on",+r.dataset.kg===L.kg);X("muscleRows").classList.toggle("many",!!L.ik&&$t);for(let r of Nn("#mode button")){let o=r.id===($t?"forces":Ot?"semg":"roles");r.classList.toggle("on",o),r.setAttribute("aria-pressed",String(o))}let e=X("legend");if(e.replaceChildren(),$t||Ot){let r=bt("em"),o=Ot?Fu:L.sim.scale;r.style.background="linear-gradient(to right,"+o.map(a=>a[1]).join(",")+")",e.append(Ot?"\u76F8\u5BF9 sEMG\u30000":"0",r,Ot?"\u2265 1":o.at(-1)[0]+" N"),r.title=Ot?"\u76F8\u5BF9\u8868\u9762\u808C\u7535\u5305\u7EDC\uFF0C\u7070\u8272\u533A\u57DF\u672A\u4F30\u8BA1":o.map(a=>a[0]).join(" \xB7 ")+" N"}else if(L.ex.muscles.length)for(let[r,o]of Object.entries(Pu)){if(!L.ex.muscles.some(c=>c.role===r))continue;let a=bt("i");a.style.background=o,e.append(a,r)}let t=X("muscleRows");t.replaceChildren();let n=Ot?OM:$t?L.sim.paired||bm:L.ex.muscles,s=Ot?Math.max(1,...xn.vl,...xn.vm):0;Jn=n.map((r,o)=>{let a=bt("button",null,Ot?"muscle signal":$t?"muscle val":"muscle"),c=bt("i"),l=bt("b",r.role);!$t&&!Ot&&(l.style.color=Pu[r.role]),a.append(c,bt("span",r.zh||r.name),l),a.title=r.note||r.id;let h;if(Ot){let u=BM(xn[r.id],s);a.append(u.trace),h=u.marker,a.title=r.name+" \xB7 \u6A2A\u7EBF\u4E3A 1\uFF0C\u7AD6\u7EBF\u4E3A\u5F53\u524D\u5E27\u3002\u70B9\u51FB\u5355\u72EC\u67E5\u770B"}return a.onclick=()=>Cm(o),t.append(a),{...r,btn:a,dot:c,value:l,marker:h,color:Pu[r.role]}}),ic(),nc()}function Im(){if(!L)return;let i=X("graph"),e=i.getContext("2d"),t=i.clientWidth,n=i.clientHeight,s=devicePixelRatio||1;if(!t||!n)return;i.width=t*s,i.height=n*s,e.scale(s,s);let{angle:r}=L.stats,o=Math.max(10,...r),a=h=>h*t/gi(),c=h=>n-4-(n-9)*h/o;e.strokeStyle="#ffffff14",e.lineWidth=1;for(let h of[0,.5,1])e.beginPath(),e.moveTo(0,c(o*h)),e.lineTo(t,c(o*h)),e.stroke();let l=e.createLinearGradient(0,0,0,n);l.addColorStop(0,"#61ebce55"),l.addColorStop(1,"#61ebce00"),e.lineJoin="round",e.lineWidth=2,e.strokeStyle="#6ce7d0";for(let h=0;h<r.length;h++){if(r[h]==null)continue;let u=h;for(e.beginPath(),e.moveTo(a(h),c(r[h]));r[h+1]!=null;)h++,e.lineTo(a(h),c(r[h]));e.stroke(),e.lineTo(a(h),n),e.lineTo(a(u),n),e.fillStyle=l,e.fill(),u===h&&(e.fillStyle=e.strokeStyle,e.fillRect(a(h),c(r[h]),2,2))}}var ym=[[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[27,29],[29,31],[27,31],[24,26],[26,28],[28,30],[30,32],[28,32]];function Vo(){if(!Xt()||X("screen").hidden||X("overlay").hidden)return;let i=X("overlay"),e=i.getContext("2d"),{width:t,height:n}=i;if(e.clearRect(0,0,t,n),L.study&&L.density){Od(i,L.study.dense[at],L.study.bar[at],L.face);return}let s=L.frames[at].p;if(!s)return;let r=a=>s[a].visibility>=.45,o=Math.max(t,n)/350;e.lineWidth=o*1.22,e.strokeStyle="#47fadc",e.shadowBlur=3,e.shadowColor="#000",e.lineCap="round";for(let[a,c]of ym)r(a)&&r(c)&&(e.beginPath(),e.moveTo(s[a].x*t,s[a].y*n),e.lineTo(s[c].x*t,s[c].y*n),e.stroke());for(let a of new Set(ym.flat()))r(a)&&(e.beginPath(),e.arc(s[a].x*t,s[a].y*n,1.9*o,0,2*Math.PI),e.fillStyle=a%2?"#ffcd61":"white",e.fill())}function Ou(i){if(i===at)return;at=i,Vt.pose(i),($t||Ot||L.ex.category==="stretching")&&nc();let{angle:e,phases:t,phase:n,quality:s,reps:r}=L.stats,o=e[i]==null;Ke("metricVal",o?"\u2014":e[i].toFixed(1)+"\xB0");let{seconds:a,continuous:c,legs:l,sideSeconds:h,holdSide:u,swingSide:d}=L.stats;Ke("count",L.exercise==="free"?"":a?"\u5DF2\u7D2F\u8BA1 "+a[i].toFixed(1)+" s":l?"\u5DE6 "+l[0][i]+" \xB7 \u53F3 "+l[1][i]+" \xB7 \u5171 "+r[i]+" \u6B21":"\u5B8C\u6210 "+r[i]+" / "+r.at(-1)+" \u6B21"),Ke("confidence",L.record?o?"\u5173\u952E\u70B9\u4E0D\u8DB3":h?"\u5DE6 "+h.left[i].toFixed(1)+" s \xB7 \u53F3 "+h.right[i].toFixed(1)+" s":"\u53EF\u89C1\u5EA6 "+Math.round(s[i]*100)+"%":"");let f=c&&n[i]?" "+c[i].toFixed(1)+" s":"",g=u?.[i]||d?.[i];Ke("phase",o?"\u5173\u952E\u70B9\u4E0D\u8DB3":(g&&L.exercise!=="childPose"?g+" \xB7 ":"")+t[n[i]]+f);let _=a&&L.ex.category==="stretching"&&!a.at(-1);Ke("tip",_?"\u672A\u786E\u8BA4\u8FDE\u7EED\u4FDD\u6301\u3002\u8BF7\u590D\u6838\u52A8\u4F5C\u7C7B\u578B\u3001\u53EF\u89C1\u4FA7\u548C\u906E\u6321\u30020 \u79D2\u4EC5\u8868\u793A\u6CA1\u6709\u6EE1\u8DB3\u8BA1\u65F6\u6761\u4EF6\u7684\u533A\u95F4\u3002":o?"\u5F53\u524D\u5E27\u7684\u5173\u8282\u4F30\u8BA1\u4E0D\u53EF\u9760\u3002\u66F2\u7EBF\u4FDD\u7559\u7F3A\u53E3\uFF0C\u4E09\u7EF4\u56DE\u653E\u53EF\u80FD\u4F7F\u7528\u76F8\u90BB\u59FF\u6001\u8865\u5168\u3002":L.ex.tips[n[i]]);for(let[m,p]of Array.from(X("phases").children).entries())p.classList.toggle("on",!o&&m===n[i]);X("cursor").style.left=100*i/gi()+"%",X("scrub").value=i,Ke("clock",(L.frames[i].t-L.frames[0].t).toFixed(2)+" / "+L.duration.toFixed(2)+" s"),Vo()}function jn(i){Un(!1),i=Em(Math.round(i),0,gi()),Ni=L.frames[i].t-L.frames[0].t,Xt()&&(Xt().currentTime=L.frames[i].t),Ou(i)}function Un(i){Fs=i,Jl=null,X("playIcon").setAttribute("href",i?"#pauseic":"#playic"),X("play").setAttribute("aria-label",i?"\u6682\u505C":"\u64AD\u653E");let e=Xt();if(e){if(!i){e.pause(),at>=0&&(e.currentTime=L.frames[at].t);return}e.playbackRate=+X("speed").value,e.play().catch(t=>{Xt()===e&&Fs&&t.name!=="AbortError"&&(Un(!1),Qi("\u539F\u7247\u64AD\u653E\u5931\u8D25\uFF0C\u4ECD\u53EF\u62D6\u52A8\u65F6\u95F4\u8F74\u67E5\u770B\u3002"))})}}function Pm(i){if(Fs){let e=Xt();e?(Ni=Math.max(0,e.currentTime-L.frames[0].t),(Ni>=L.duration||e.ended)&&(Ni=0,e.currentTime=L.frames[0].t,e.paused&&Un(!0))):(Jl!==null&&(Ni+=Math.min(.1,(i-Jl)/1e3)*+X("speed").value),Ni>L.duration&&(Ni%=L.duration)),Jl=i,Ou(Em(Math.round(Ni*L.fps),0,gi()))}Vt.draw(),requestAnimationFrame(Pm)}var kM=gd({button:X("checkClip"),dialog:X("checkReview"),panel:X("checkDetails"),pause:()=>Un(!1),jump:jn});function Fi(i){if(Un(!1),Xt()?.remove(),L=i,at=-1,L.ex=kr[L.exercise],L.duration=(L.end??L.frames.at(-1).t)-L.frames[0].t,X("scrub").max=gi(),X("showRaw").hidden=X("screen").hidden=!Xt(),Xt()){let r=Xt();r.controls=!1,r.muted=!0,r.currentTime=L.frames[0].t,X("frame").prepend(r);let o=Math.min(1,1400/Math.max(r.videoWidth,r.videoHeight));X("overlay").width=r.videoWidth*o,X("overlay").height=r.videoHeight*o,X("overlay").hidden=!1,Ke("overlayBtn","\u9690\u85CF\u5173\u952E\u70B9"),Ke("showRaw","\u9690\u85CF\u539F\u7247")}let e=L.exercise==="raise"||L.record&&!L.support;Vt.set(L.rig,e||L.bar,L.bar&&L.support,L.ik),ec(L.support?"source":e?"front":"angle");for(let r of Lr)r.btn?.classList.toggle("on",r.clip===L);for(let r of wm)r.classList.toggle("on",Us[r.dataset.id]===L);for(let[r,o]of Go)r.classList.toggle("on",o===L);Ke("title",L.bar?"\u6760\u94C3\u80CC\u8E72":L.record&&Rn.find(r=>r.id===L.exercise)?.name||L.ex.title),Ke("source",L.record?(Xt()?"\u89C6\u9891\u4F30\u8BA1":"\u52A8\u4F5C\u8BB0\u5F55")+" \xB7 "+L.name:L.sim?"OpenSim Moco \xB7 \u7EAF\u4EFF\u771F":"\u6559\u5B66\u6F14\u793A \xB7 \u5408\u6210\u52A8\u4F5C"),X("source").title=X("source").textContent,Lm(),Ke("screenCredit",L.example?.credit||""),Ke("metric",L.ex.joint);let t=L.stats,n=t.seconds?t.continuous:t.angle;$l=n.indexOf(Math.max(...n.filter(Number.isFinite))),t.seconds&&!t.seconds.at(-1)&&($l=-1),Ke("peak",t.seconds?"\u6700\u957F\u4FDD\u6301":"\u6700\u5927\u89D2\u5EA6"),X("peak").disabled=$l<0;let s=X("phases");s.replaceChildren(),s.hidden=L.exercise==="free",t.phases.forEach((r,o)=>{let a=t.phase.map((l,h)=>l===o&&t.angle[h]!=null?h:-1).filter(l=>l>=0),c=bt("button",r);c.disabled=!a.length,c.onclick=()=>{let l=a.find(d=>d>=at)??a[0],h=l,u=l;for(;h>0&&t.phase[h-1]===o&&t.angle[h-1]!=null;)h--;for(;u<gi()&&t.phase[u+1]===o&&t.angle[u+1]!=null;)u++;jn(o===2?t.angle.indexOf(Math.max(...t.angle.slice(h,u+1)),h):(h+u)/2)},s.append(c)}),kM(L),xn=gm(L),Ni=0,$t=Ot=!1,Ou(0),Nu(L.sim?"forces":xn?"semg":"roles"),Im(),Un(!0)}function Lm(){if(X("solve").hidden=!L.study,X("solve").classList.toggle("on",!!L.ik),X("solve").setAttribute("aria-pressed",String(!!L.ik)),X("solve").title=L.ik?"\u5207\u6362\u81F3\u57FA\u7840\u89C6\u9891\u91CD\u5EFA":"\u5207\u6362\u81F3\u9884\u8BA1\u7B97\u7684 OpenSim \u9006\u8FD0\u52A8\u5B66",Ql(),X("match").hidden=!L.support,X("bar").hidden=!!L.ik||!L.canSupport||L.exercise!=="squat",X("bar").classList.toggle("on",!!(L.bar&&L.support)),X("bar").setAttribute("aria-pressed",String(!!(L.bar&&L.support))),X("support").hidden=!!L.ik||!L.canSupport,Ke("support",L.exercise==="squat"?"\u53CC\u811A\u652F\u6491":"\u7AD9\u59FF\u8865\u5168"),X("support").title="\u542F\u7528\u5BF9\u79F0\u652F\u6491\u5E76\u8865\u5168\u88AB\u906E\u6321\u7684\u80A2\u4F53\uFF0C\u70B9\u51FB\u53EF\u5207\u6362",X("support").classList.toggle("on",!!L.support),X("support").setAttribute("aria-pressed",String(!!L.support)),L.record){if(Ke("title",L.bar&&L.support?"\u6760\u94C3\u80CC\u8E72":Rn.find(i=>i.id===L.exercise)?.name||L.ex.title),Ke("source",L.ik?"OpenSim IK \xB7 Gait2392 \xB7 \u89C6\u9891\u4F30\u8BA1":(Xt()?"\u89C6\u9891\u4F30\u8BA1":"\u52A8\u4F5C\u8BB0\u5F55")+(L.support?L.exercise==="squat"?" \xB7 \u53CC\u811A\u56FA\u5B9A\uFF0C\u5DE6\u53F3\u5BF9\u79F0":" \xB7 \u4E0B\u80A2\u4E3A\u7AD9\u59FF\u793A\u610F":"")+" \xB7 "+L.name),L.ex.experimental){let i=L.stats.activeSide?" \xB7 "+L.stats.activeSide+"\u81C2":"";Ke("source","\u5B9E\u9A8C\u6A21\u677F \xB7 "+(L.stats.seconds?"\u6309\u59FF\u52BF\u8BA1\u65F6":"\u6309\u89D2\u5EA6\u8BA1\u6B21")+i+" \xB7 "+L.name)}X("source").title=X("source").textContent}}function vm(i=!1){if(i?(L.bar=!(L.bar&&L.support),L.support=!0):L.support=!L.support,L.rig=Vt.fromFrames(L.frames,L.support?L.param:null,L.bar,null,L.exercise),Vt.set(L.rig,L.exercise==="raise"||!L.support||L.bar,L.bar&&L.support),Vt.pose(at),ec(L.support?"source":"front"),Lm(),ic(),i)return Qi(L.bar?"\u80CC\u6760\u63E1\u59FF\u6309\u80A9\u90E8\u4F4D\u7F6E\u548C\u9AA8\u6BB5\u957F\u5EA6\u4F30\u8BA1\uFF0C\u6760\u94C3\u91CD\u91CF\u672A\u77E5\u3002":"\u5DF2\u6309\u89C6\u9891\u4F30\u8BA1\u8FD8\u539F\u4E0A\u80A2\u59FF\u52BF\u3002");Qi(L.support?"\u6309\u53CC\u811A\u56FA\u5B9A\u3001\u53CC\u817F\u5BF9\u79F0\u8FD1\u4F3C\uFF0C\u539F\u59CB\u5173\u952E\u70B9\u548C\u8BFB\u6570\u4FDD\u7559\u3002":"\u5DF2\u5173\u95ED\u652F\u6491\u7EA6\u675F\uFF0C\u906E\u6321\u65F6\u53EF\u80FD\u51FA\u73B0\u80A2\u4F53\u9519\u4F4D\u3002")}function Bu(i){let{frames:e,aspect:t,exercise:n}=i;for(let _ of e)_.aspect=t;let s=qt(e,n),r=["squat","curl","raise"].includes(n)&&s.angle.some(Number.isFinite),o=n==="squat"?s.angle:"standing",a;try{a=Vt.fromFrames(e,r?o:null,i.bar,i.study?.ik,n)}catch(_){throw L&&Vt.pose(at),_}let c=0,l=0;for(let{w:_}of e)if(_){let m=_[11],p=_[12],M=Math.min(m.visibility,p.visibility);c+=(m.x-p.x)*M,l+=(p.z-m.z)*M}let h=Math.atan2(l,c),u={...i,record:!0,stats:s,rig:a,param:o,azimuth:h,support:r,canSupport:r};if(i.builtin){i.study&&(u.density=!0,u.kg=20,u.rawStats=s,u.ik=i.study.ik,u.ikStats=qt(e,n,u.ik.knee),u.stats=u.ikStats,u.sim=Jo(u.study,u.kg)),i.example.clip=u,Fi(u);return}let d=bt("div"),f=bt("button",u.name,"clip"),g=bt("button","\xD7","remove");return f.title=u.name,f.onclick=()=>Fi(u),g.title="\u4ECE\u672C\u9875\u79FB\u9664\u8BB0\u5F55",g.setAttribute("aria-label","\u79FB\u9664 "+u.name),g.onclick=()=>{!u.saved&&!window.confirm("\u6B64\u8BB0\u5F55\u5C1A\u672A\u5BFC\u51FA\uFF0C\u79FB\u9664\u540E\u5C06\u65E0\u6CD5\u6062\u590D\u3002\u786E\u5B9A\u79FB\u9664\uFF1F")||(L===u&&Fi(Us[n]||Us.squat),Wo?.forget(u),Go.delete(f),d.remove(),zu(u.video),X("empty").hidden=!!Go.size)},Go.set(f,u),d.append(f,g),X("clips").prepend(d),X("empty").hidden=!0,Fi(u),Qi("\u5DF2\u590D\u523B "+e.length+" \u5E27\uFF0C\u68C0\u6D4B\u5230\u4EBA\u4F53 "+e.filter(_=>_.p).length+" \u5E27"),u}var Qt=null,Ui=null,ku=!1,sc=X("upload");function zu(i){i&&(i.pause(),i.src.startsWith("blob:")&&URL.revokeObjectURL(i.src),i.removeAttribute("src"),i.load(),i.remove())}function Dr(i){for(let e of Nn("#upload input,#upload select,#choose,#sample,#examples button"))e.disabled=i;X("run").disabled=i||!Qt?.ready,X("progress").hidden=!i,Qt&&(Qt.v.controls=!i),Ke("run",i?"\u8BC6\u522B\u4E2D\u2026":"\u5F00\u59CB\u8BC6\u522B")}function Mm(){if(Ui?.abort(),Ui=null,Qt){let i=Qt.v;Qt=null,zu(i)}sc.close(),ku&&Un(!0),Wo?.resume(null)}function Vu(){let i=X("activity").value,e=Rn.find(t=>t.id===(i==="backSquat"?"squat":i));Ke("templateHint",e?(e.demo?"":e.mode==="hold"?"\u5B9E\u9A8C\u8BA1\u65F6 \xB7 ":"\u5B9E\u9A8C\u8BA1\u6B21 \xB7 ")+e.hint:"\u81EA\u7531\u56DE\u653E\u53EA\u663E\u793A\u819D\u89D2\uFF0C\u4E0D\u8BA1\u6B21\u3002")}function tc(i,e){if(L){ku=Fs,Un(!1),Ke("message",""),Ke("filename","\u4E5F\u53EF\u4EE5\u62D6\u5165 MP4 \u6216 WebM"),X("activity").value=e||(L.bar?"backSquat":L.exercise),Vu(),X("start").value="0",X("end").value="",Ke("credit","");for(let t of Nn("#examples button"))t.classList.remove("on");Dr(!1),sc.showModal(),i&&Ho(null,i===!0?Lr[0]:i)}}function Ho(i,e){if(Ui)return;Qt&&zu(Qt.v);let t=bt("video"),n=i?.name??e?.name??"\u6DF1\u8E72\u52A8\u753B \xB7 \u6D4B\u8BD5\u7247";Qt={v:t,name:n,example:e},Dr(!1),i||(X("activity").value=e?.bar?"backSquat":e?.exercise||"squat"),Vu(),Ke("credit",e?e.credit:"");for(let s of Nn("#examples button"))s.classList.toggle("on",s.textContent===n);Ke("message","\u6B63\u5728\u8BFB\u53D6\u89C6\u9891\u2026"),Ke("filename",n),t.muted=!0,t.playsInline=!0,t.preload="auto",t.controls=!0,t.onerror=()=>{Qt?.v===t&&(Qt.ready=!1,Dr(!1),Ke("message","\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u89E3\u7801\u6B64\u89C6\u9891\u3002\u8BF7\u8BD5\u7528 H.264 MP4 \u6216 WebM \u6587\u4EF6\u3002"))},t.onloadedmetadata=()=>{if(Qt?.v!==t)return;if(!t.videoWidth||!Number.isFinite(t.duration)||t.duration<=0){t.onerror();return}let s=Math.min(t.duration,e?.end??60);X("start").value=e?.start??0,X("end").value=+s.toFixed(5),X("start").max=X("end").max=t.duration,Qt.ready=!0,Dr(!1),Ke("filename",n+"\u3000"+t.duration.toFixed(2)+" s"),Ke("message",t.duration>60?"\u5DF2\u9009\u62E9\u524D 60 \u79D2\u3002\u53EF\u4FEE\u6539\u4E0B\u65B9\u8D77\u6B62\u65F6\u95F4\u3002":"")},X("preview").replaceChildren(t),t.src=i?URL.createObjectURL(i):"./assets/"+(e?.file||"sample.mp4")}async function zM(){if(Ui||!Qt?.ready)return;let{v:i,name:e,example:t}=Qt,n=X("start").valueAsNumber,s=Math.min(X("end").valueAsNumber,i.duration),r=+X("fps").value,o=X("activity").value==="backSquat",a=o?"squat":X("activity").value,c=i.videoWidth/i.videoHeight;if(!(n>=0&&s>n&&s-n<=60.000001&&s-n>=.3&&X("end").valueAsNumber<=i.duration+.001))return Ke("message","\u8BF7\u9009\u62E9\u89C6\u9891\u5185\u4E00\u6BB5 0.3 \u81F3 60 \u79D2\u7684\u7247\u6BB5\u3002");let l=new AbortController;Ui=l,Dr(!0);let h=u=>{X("progress").value=u,Ke("message",u?"\u6B63\u5728\u4F30\u8BA1\u4EBA\u4F53\u59FF\u6001\u3000"+Math.floor(u*100)+"%":"\u6B63\u5728\u672C\u673A\u52A0\u8F7D\u59FF\u6001\u8BC6\u522B\u6A21\u578B\u2026")};try{let{frames:u}=await fm(i,{start:n,end:s,fps:r,onProgress:h,signal:l.signal});if(Ui!==l)return;let d=Bu({frames:u,name:e,exercise:a,aspect:c,fps:r,end:s,video:i,example:t,bar:o});i.onerror=i.onloadedmetadata=null,ku=!1,Qt=null,Ui=null,sc.close(),Wo?.resume(d)}catch(u){if(Ui!==l)return;console.error(u,u.cause),Ui=null,Dr(!1),Ke("message",u.message||"\u8BC6\u522B\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u89C6\u9891\u662F\u5426\u53EF\u64AD\u653E\u3001\u4EBA\u4F53\u662F\u5426\u5B8C\u6574\u5165\u955C\u3002")}}function VM(){let i=["frame,time_s,knee_flexion_deg,landmark_visibility,VL_estimated_sEMG_trial_P95,VM_estimated_sEMG_trial_P95"];for(let[e,t]of L.frames.entries())i.push([e+1,t.t,L.stats.angle[e],L.stats.quality[e],xn.vl[e],xn.vm[e]].join(","));return"\uFEFF"+i.join(`\r
`)+`\r
`}function Du(i){try{let e=i==="json",t=e?Id(L):i==="semg"?VM():Pd(L),n=URL.createObjectURL(new Blob([t],{type:e?"application/json":"text/csv;charset=utf-8"})),s=bt("a");s.href=n,s.download="Motion-"+L.exercise+(i==="semg"?"-sEMG-estimate":"")+"-"+Date.now()+(e?".json":".csv"),document.body.append(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(n),3e4),e&&(L.saved=!0),X("save").close()}catch(e){X("save").close(),Qi(e.message)}}async function HM(i){let e=i.target.files[0];if(i.target.value="",!!e)try{if(e.size>24*1024*1024)throw Error("\u8BB0\u5F55\u8FC7\u5927\uFF0C\u8BF7\u6253\u5F00\u672C\u8F6F\u4EF6\u5BFC\u51FA\u7684 JSON \u6587\u4EF6\u3002");let t=Gr(await e.text());if(t.frames.length<2)throw Error("\u81F3\u5C11\u9700\u8981\u4E24\u5E27\u59FF\u6001\u624D\u80FD\u56DE\u653E\u3002");Bu({...t,saved:!0})}catch(t){Qi(t.name==="SyntaxError"?"\u65E0\u6CD5\u8BFB\u53D6\u52A8\u4F5C\u8BB0\u5F55\uFF0C\u8BF7\u68C0\u67E5 JSON \u6587\u4EF6\u3002":t.message)}}async function Uu(i){if(!(Lu||!i)){if(i.clip)return Fi(i.clip);Lu=!0;try{let e=bt("video");e.muted=!0,e.preload="auto",e.playsInline=!0;let t=new Promise((o,a)=>{e.onloadeddata=o,e.onerror=()=>a(new Error("\u771F\u4EBA\u7247\u6BB5\u65E0\u6CD5\u89E3\u7801")),e.src="./assets/"+i.file}),[n]=await Promise.all([fetch("./assets/"+i.exercise+"-record.json").then(o=>o.text()),t]);e.onloadeddata=e.onerror=null;let s=Gr(n),r=i.exercise==="squat"?await(await fetch("./assets/analysis.json")).json():null;Bu({...s,video:e,study:r,builtin:!0,bar:!!i.bar,example:i,end:e.duration})}catch(e){console.error(e),Qi("\u771F\u4EBA\u793A\u4F8B\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u901A\u8FC7\u5BFC\u5165\u89C6\u9891\u91CD\u65B0\u8BC6\u522B\u3002")}finally{Lu=!1}}}function Ql(){X("landmarks").hidden=!L.study||X("overlay").hidden,Ke("density",L.density?"133 \u70B9":"33 \u70B9"),X("density").classList.toggle("on",!!L.density),X("face").hidden=!L.density,X("face").classList.toggle("on",!!L.face)}function GM(){let i=X("activity");for(let t of["reps","hold","stretching"]){let n=document.createElement("optgroup");n.label=t==="stretching"?"\u62C9\u4F38\u4E0E\u52A8\u6001\u6D3B\u52A8":t==="hold"?"\u5B9E\u9A8C \xB7 \u4FDD\u6301\u8BA1\u65F6":"\u5B9E\u9A8C \xB7 \u52A8\u4F5C\u8BA1\u6B21";for(let s of Rn.filter(r=>!r.demo&&(r.category==="stretching"?"stretching":r.mode)===t)){let r=bt("option",s.name+(t==="stretching"?s.mode==="hold"?" \xB7 \u8BA1\u65F6":" \xB7 \u8BA1\u6B21":""));r.value=s.id,n.append(r)}i.insertBefore(n,i.querySelector('[value="free"]'))}i.onchange=Vu,X("solve").onclick=()=>{let t=at,n=Fs;L.ik=L.ik?null:L.study.ik,L.stats=L.ik?L.ikStats:L.rawStats,L.sim=L.ik?Jo(L.study,L.kg):null,L.support=L.bar=!0,L.rig=Vt.fromFrames(L.frames,L.param,!0,L.ik),Fi(L),jn(t),n&&Un(!0)},X("density").onclick=()=>{L.density=!L.density,Ql(),Vo()},X("face").onclick=()=>{L.face=!L.face,Ql(),Vo()};for(let t of Nn("[data-kg]"))t.onclick=()=>{L.kg=+t.dataset.kg,L.sim=Jo(L.study,L.kg),Nu("forces")};for(let t of wm)t.onclick=()=>Fi(Us[t.dataset.id]);for(let t of Tm)t.onclick=()=>ec(t.dataset.view);for(let t of Nn("#physique button"))t.onclick=()=>Rm(t.dataset.physique);for(let t of Nn("[data-close]"))t.onclick=()=>X(t.dataset.close).close();X("support").onclick=()=>vm(),X("bar").onclick=()=>vm(!0),X("bones").onclick=()=>{$n=!$n,Wt=-1,nc(),ic()},X("reset").onclick=()=>ec(Sm);for(let t of Nn("#mode button"))t.onclick=()=>Nu(t.id);X("scrub").oninput=t=>jn(+t.target.value),X("prev").onclick=()=>jn(at-1),X("next").onclick=()=>jn(at+1),X("peak").onclick=()=>jn($l),X("play").onclick=()=>{!Fs&&at===gi()&&jn(0),Un(!Fs)},X("speed").onchange=t=>{Xt()&&(Xt().playbackRate=+t.target.value)};function e(t){let n=X("graph").getBoundingClientRect();jn((t.clientX-n.left)/n.width*gi())}X("graph").onpointerdown=t=>{X("graph").setPointerCapture(t.pointerId),e(t)},X("graph").onpointermove=t=>{X("graph").hasPointerCapture(t.pointerId)&&e(t)},new ResizeObserver(Im).observe(X("graph")),document.addEventListener("keydown",t=>{document.querySelector("dialog[open]")||["INPUT","SELECT","TEXTAREA"].includes(t.target.tagName)||(t.code==="Space"&&t.target.tagName!=="BUTTON"&&(X("play").click(),t.preventDefault()),(t.code==="ArrowLeft"||t.code==="ArrowRight")&&(jn(at+(t.code==="ArrowLeft"?-1:1)),t.preventDefault()))}),X("help").onclick=()=>X("about").showModal(),X("showRaw").onclick=()=>{let t=X("screen").hidden=!X("screen").hidden;Ke("showRaw",t?"\u663E\u793A\u539F\u7247":"\u9690\u85CF\u539F\u7247"),Vo()},X("overlayBtn").onclick=()=>{let t=X("overlay").hidden=!X("overlay").hidden;Ke("overlayBtn",t?"\u663E\u793A\u5173\u952E\u70B9":"\u9690\u85CF\u5173\u952E\u70B9"),Ql(),Vo()};for(let t of Lr){let n=bt("button",t.name,"liveClip");t.btn=n,n.prepend(bt("i")),n.onclick=()=>Uu(t),X("realList").append(n);let s=bt("button",t.name);s.onclick=()=>Ho(null,t),X("examples").append(s);let r=bt("a",t.name);r.href=t.url,r.target="_blank",r.rel="noopener noreferrer",X("credits").append(r," \xB7 "+t.credit,bt("br"))}X("import").onclick=()=>tc(!1),X("tryVideo").onclick=()=>tc(!0),X("choose").onclick=()=>X("file").click(),X("sample").onclick=()=>Ho(),X("file").onchange=t=>{t.target.files[0]&&Ho(t.target.files[0]),t.target.value=""},X("drop").ondragover=t=>{t.preventDefault(),X("drop").classList.add("active")},X("drop").ondragleave=()=>X("drop").classList.remove("active"),X("drop").ondrop=t=>{t.preventDefault(),X("drop").classList.remove("active"),t.dataTransfer.files[0]&&Ho(t.dataTransfer.files[0])},X("run").onclick=zM,X("cancel").onclick=Mm,sc.oncancel=t=>{t.preventDefault(),Mm()},X("export").onclick=()=>{Xt()&&Un(!1),X("still").hidden=!Xt()||X("screen").hidden||Ot,X("semgCSV").hidden=!xn,X("json").hidden=!L.record,Ke("saveText",L.ik?"CSV \u542B\u6A21\u578B\u5173\u8282\u89D2\u3001\u5047\u8BBE\u8D1F\u91CD\u548C 92 \u4E2A\u5355\u5143\u7684\u4F30\u8BA1\u62C9\u529B\u3002\u529B\u77E9\u6B8B\u5DEE\u8D85 1 N\xB7m \u7684\u5E27\u7559\u7A7A\u3002JSON \u53EA\u4FDD\u7559\u539F\u59CB 33 \u70B9\u8BB0\u5F55\u3002":L.record?"JSON \u53EF\u91CD\u65B0\u6253\u5F00\u4E09\u7EF4\u52A8\u4F5C\uFF0C\u6587\u4EF6\u5305\u542B\u5173\u952E\u70B9\u548C\u6587\u4EF6\u540D\uFF0C\u4E0D\u5305\u542B\u89C6\u9891\u3002CSV \u9002\u5408\u505A\u6570\u503C\u5206\u6790\u3002":L.sim?"\u5BFC\u51FA\u5173\u8282\u89D2\u5EA6\u3001\u9636\u6BB5\u53CA\u4E5D\u4E2A\u7B49\u6548\u808C\u8089\u5355\u5143\u7684\u62C9\u529B\uFF08N\uFF09\u3002":"\u5BFC\u51FA\u6559\u5B66\u793A\u8303\u7684\u5408\u6210\u5173\u952E\u70B9\u3001\u89D2\u5EA6\u53CA\u52A8\u4F5C\u9636\u6BB5\u3002"),xn&&X("saveText").append(" \u76F8\u5BF9\u808C\u7535\u4F30\u8BA1\u5355\u72EC\u5BFC\u51FA\uFF0C\u6309\u5404\u6B21\u8BAD\u7EC3\u8BD5\u9A8C\u7684 P95 \u5F52\u4E00\uFF0C\u5DE6\u53F3\u540C\u503C\uFF0C\u975E\u672C\u4EBA\u5B9E\u6D4B\u3002"),Ot&&Xt()&&!X("screen").hidden&&X("saveText").append(" \u5982\u9700\u5BFC\u51FA\u539F\u7247\u5BF9\u7167\u56FE\uFF0C\u8BF7\u5148\u5207\u56DE\u201C\u4F5C\u7528\u201D\u6A21\u5F0F\u3002"),X("save").showModal()},X("still").onclick=async()=>{X("still").disabled=!0;try{let t=L.support?L.bar?"\u53CC\u8DB3\u56FA\u5B9A\uFF0C\u53CC\u817F\u5BF9\u79F0\uFF0C\u80CC\u6760\u63E1\u59FF\u7531\u6A21\u578B\u8865\u5168":L.exercise==="squat"?"\u53CC\u8DB3\u56FA\u5B9A\uFF0C\u53CC\u817F\u5BF9\u79F0":"\u4E0B\u80A2\u4E3A\u7AD9\u59FF\u8865\u5168\uFF0C\u906E\u6321\u4FA7\u53EF\u80FD\u7531\u5BF9\u4FA7\u8FD1\u4F3C":"\u672A\u542F\u7528\u652F\u6491\u7EA6\u675F",n=Vt.physique==="female"?"\u5973\u6027\u6559\u5B66\u4F53\u578B":"\u7537\u6027\u6559\u5B66\u4F53\u578B",s=await Bd(L,at,Vt.capture,!X("overlay").hidden,n+" \xB7 "+t),r=bt("a"),o=URL.createObjectURL(s);r.download="Motion-"+L.exercise+"-"+Vt.physique+"-"+at+"-compare.png",r.href=o,document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(o),3e4)}catch(t){Qi(t.message)}finally{X("still").disabled=!1,X("save").close()}},X("json").onclick=()=>Du("json"),X("csv").onclick=()=>Du("csv"),X("semgCSV").onclick=()=>Du("semg"),X("reopen").onclick=()=>X("openJSON").click(),X("openJSON").onchange=HM}async function WM(){let i=async c=>(await fetch("./assets/"+c+".json")).json(),[e,t,n,s]=await Promise.all([hm(X("vis"),Cm,()=>Am(null)),i("squat"),i("squat-rig"),i("forces")]);Vt=e,bm=s,Lr=await i("examples").catch(()=>[]),Us.squat={exercise:"squat",sim:t,frames:t.time.map(c=>({t:c})),rig:n,fps:60,stats:{angle:t.knee,phases:["\u7AD9\u7ACB","\u4E0B\u8E72","\u8E72\u5E95","\u8D77\u7ACB"],phase:t.knee.map((c,l)=>c<10?0:c>97?2:l<t.mid?1:3),quality:t.time.map(()=>null),reps:t.time.map((c,l)=>l>t.mid&&t.knee[l]<10?1:0)}};for(let c of["curl","raise"]){let l=im(c);Us[c]={exercise:c,frames:l,stats:qt(l,c),rig:Vt.fromFrames(l),fps:30}}Wo=Nd({currentClip:()=>L,pause:()=>Un(!1),entries:()=>[...Go.values()].reverse(),demos:()=>Lr,openImport:tc,async inspect(c,l){if(c.demo){if(await Uu(c.demo),!c.demo.clip||L!==c.demo.clip)return;L.ik&&X("solve").click()}else Fi(c);jn(l)}}),GM(),Fi(Us.squat),X("loading").hidden=!0,requestAnimationFrame(Pm);let r=new URLSearchParams(location.search),o=r.get("demo"),a=r.get("import");if(r.get("physique")==="female"&&Rm("female"),r.get("compare")==="1")Wo.open();else if(Rn.some(c=>c.id===a))tc(!1,a);else if(o){let c=Lr.find(l=>l.exercise===o);await Uu(c),c?.clip===L&&r.get("review")==="1"&&!X("checkClip").hidden&&X("checkClip").click()}}WM().catch(i=>{console.error(i),Ke("loading","\u65E0\u6CD5\u542F\u52A8\u4E09\u7EF4\u573A\u666F\u3002\u8BF7\u7528 Start.cmd \u6253\u5F00\uFF0C\u786E\u8BA4\u6D4F\u89C8\u5668\u652F\u6301 WebGL 2\u3002")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
