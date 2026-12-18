import*as b from"three";var I=matchMedia("(pointer:coarse)").matches,Y=I?2:3,Et=48,yt=0,wt=900,gt=8;import*as m from"three";function v(i,t){let e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function ft(i,t){let e=Math.floor(i),r=Math.floor(t),n=i-e,o=t-r,s=n*n*(3-2*n),h=o*o*(3-2*o);return v(e,r)*(1-s)*(1-h)+v(e+1,r)*s*(1-h)+v(e,r+1)*(1-s)*h+v(e+1,r+1)*s*h}function N(i,t){return ft(i/14,t/14)*.65+ft(i/5,t/5)*.25+ft(i/2.3,t/2.3)*.1}function Gt(i,t){let e=N(i/80+13,t/80-7);return e<.24?0:e<.42?1:e>.76?3:2}function Q(i,t){let e=Gt(i,t),r=v(i*7.3,t*3.1),c=N(i/55+53,t/55-11);if(e===2){if(c>.425&&c<.575)return 0;let cluster=N(i/18+29,t/18-41);if(cluster<.34)return 0;if(r>.93)return 0;return r>.68?1:0}if(e===3&&r>.94)return 3;return 0}function J(i,t){return[(i+.5+(v(i,t*1.7)-.5)*.6)*2,(t+.5+(v(i*1.3,t)-.5)*.6)*2]}function x(i,t){let climate=N(i/160+13,t/160-7),broad=N(i/65,t/65),hills=N(i/18,t/18),detail=N(i/6,t/6),micro=N(i/2.3,t/2.3),river=N(i/110+53,t/110-11);let h=10+(broad-.5)*18+(hills-.5)*4.4+(detail-.5)*2.2+(micro-.5)*.35;if(river>.43&&river<.57)h=h*.18+.22+(hills-.5)*.12;let desert=Math.max(0,Math.min(1,(climate-.22)/.18));desert=desert*desert*(3-2*desert);let desertEnd=Math.max(0,Math.min(1,(.46-climate)/.08));desertEnd=desertEnd*desertEnd*(3-2*desertEnd);desert*=desertEnd;h=h*(1-desert)+(.12+(detail-.5)*.08)*desert;let mountain=Math.max(0,Math.min(1,(climate-.69)/.13));mountain=mountain*mountain*(3-2*mountain);let ridge=1-Math.abs(N(i/45,t/45)*2-1),peak=10+ridge*24+(detail-.5)*1.5;h=h*(1-mountain)+peak*mountain;let sea=1-Math.max(0,Math.min(1,(climate-.18)/.10));sea=sea*sea*(3-2*sea);return h*(1-sea)+(-1.3+(hills-.5)*.15)*sea}import*as u from"three";var $=(i,t={})=>new u.MeshStandardMaterial({color:i,roughness:.9,...t}),q=(i,t=0)=>i.translate(0,t,0),tt={trunk:q(new u.CylinderGeometry(.2,.34,3.8,7),1.9),branch:q(new u.CylinderGeometry(.085,.14,1.9,5),.95),canopy:q(new u.SphereGeometry(1.9,9,7).scale(1.18,1.05,1.12),5.0),canopy2:q(new u.SphereGeometry(1.75,8,7).scale(1.25,.95,1.15),5.15),canopy3:q(new u.IcosahedronGeometry(1.8,1).scale(1.15,1,1.1),5.0),bush:q(new u.IcosahedronGeometry(.65,0),.4)},ot={trunk:$(6111287),canopy:$(3112242),canopy2:$(0x294a2b),canopy3:$(0x3e6334),bush:$(3968826)},Wt=new u.Quaternion,Vt=new u.Vector3(0,1,0);var choppedTreeIds=new Set();function Mt(i,t){let e=new u.Group,r={tree:[],branch:[],a:[],b:[],c:[],bush:[]};for(let o=t*32;o<(t+1)*32;o++)for(let s=i*32;s<(i+1)*32;s++){let h=Q(s,o);if(!h||h===1&&choppedTreeIds.has(s+","+o))continue;let[p,a]=J(s,o),c=h===1?1.05+v(s,o)*.72:1,d=new u.Matrix4().compose(new u.Vector3(p,x(p,a),a),Wt.setFromAxisAngle(Vt,v(o,s)*6.28),new u.Vector3(c,c,c));if(h===1){r.tree.push(d);let species=Math.floor(v(s*3.7,o*5.1)*3);r[["a","b","c"][species]].push(d);for(let k=0;k<5;k++){let az=v(s*11+k*7,o*13+k*3)*Math.PI*2,tilt=(k%2?-.78:.78)+(v(s+k,o-k)-.5)*.16,rot=new u.Quaternion().setFromEuler(new u.Euler(0,az,tilt)),pos=new u.Vector3(p,x(p,a)+1.45*c,a),scale=new u.Vector3(c,c,c);r.branch.push(new u.Matrix4().compose(pos,rot,scale))}}else r.bush.push(d)}let n=(o,s,h,p)=>{if(!h.length)return;let a=new u.InstancedMesh(o,s,h.length);h.forEach((c,d)=>a.setMatrixAt(d,c)),a.castShadow=p,a.receiveShadow=!0,a.computeBoundingSphere(),e.add(a)};return n(tt.trunk,ot.trunk,r.tree,!0),n(tt.branch,ot.trunk,r.branch,!0),n(tt.canopy,ot.canopy,r.a,!0),n(tt.canopy2,ot.canopy2,r.b,!0),n(tt.canopy3,ot.canopy3,r.c,!0),n(tt.bush,ot.bush,r.bush,!0),e}var U={sea:new m.Color(12759680),sand:new m.Color(14733206),grass:new m.Color(5216842),grass2:new m.Color(4164165),rock:new m.Color(8159368),snow:new m.Color(15265522)},Bt=new m.MeshStandardMaterial({vertexColors:!0,roughness:1}),j=new m.Color;function Ut(i,t,e){let biome=Gt(t/2,e/2),broad=N(t/38+17,e/38-9),patch=N(t/13+7,e/13-21),detail=N(t/5.5+31,e/5.5-19),grain=N(t/1.9-7,e/1.9+23),micro=N(t*1.7+91,e*1.7-37),speck=v(Math.floor(t*2.3),Math.floor(e*2.3));if(biome===0)return j.copy(U.sea).lerp(new m.Color(0x245b69),detail*.2);if(biome===1){let sand=j.copy(U.sand).lerp(new m.Color(0xc29a61),patch*.22);sand.lerp(new m.Color(0x806044),detail*.14);sand.lerp(new m.Color(0xd9bd83),(grain*.55+micro*.45)*.12);if(speck>.94)sand.lerp(new m.Color(0x6e5845),.16);return sand}if(biome===3){let rock=j.copy(U.rock).lerp(new m.Color(0xb1aaa0),patch*.2);rock.lerp(new m.Color(0x555b5c),detail*.2);rock.lerp(new m.Color(0x77736d),grain*.12);if(N(t/23+101,e/23-61)>.68)rock.lerp(new m.Color(0xc0b8a8),.12);return N(t/180+13,e/180-7)>.9?j.copy(U.snow):rock}if(broad>.7){let stone=j.copy(U.rock).lerp(new m.Color(0xb1a697),patch*.2);stone.lerp(new m.Color(0x655f56),detail*.18);return stone}if(broad<.25){let dry=j.copy(U.sand).lerp(new m.Color(0xb99461),patch*.18);return dry.lerp(new m.Color(0x7b684e),grain*.1)}let grass=j.copy(U.grass).lerp(U.grass2,patch*.48+detail*.24);grass.lerp(new m.Color(0x66583d),Math.max(0,grain-.62)*.18);grass.lerp(new m.Color(0x8b9650),Math.max(0,micro-.55)*.1);if(grain>.88)grass.lerp(new m.Color(0xb09a60),.12);if(speck>.975)grass.lerp(new m.Color(0x4b4938),.13);return grass}function jt(i,t){let e=new m.PlaneGeometry(64,64,32,32);e.rotateX(-Math.PI/2);let r=e.attributes.position,n=new Float32Array(r.count*3),o=new Float32Array(r.count*3),s=i*64+64/2,h=t*64+64/2;for(let c=0;c<r.count;c++){let d=r.getX(c)+s,l=r.getZ(c)+h,E=x(d,l);r.setY(c,E),Ut(N(d/2,l/2),d,l).toArray(n,c*3),new m.Vector3(x(d-1,l)-x(d+1,l),2,x(d,l-1)-x(d,l+1)).normalize().toArray(o,c*3)}e.setAttribute("color",new m.BufferAttribute(n,3)),e.setAttribute("normal",new m.BufferAttribute(o,3)),e.computeBoundingSphere();let p=new m.Mesh(e,Bt);p.position.set(s,0,h),p.receiveShadow=!0;let a=new m.Group;return a.add(p),a.add(Mt(i,t)),{cx:i,cz:t,group:a,terrain:p}}var et=class{constructor(t){this.scene=t,this.map=new Map}update(t,e,r=2){let n=Math.floor(t/64),o=Math.floor(e/64),s=Y,h=[];for(let a=-s;a<=s;a++)for(let c=-s;c<=s;c++)c*c+a*a<=s*s+1&&h.push([n+c,o+a,c*c+a*a]);h.sort((a,c)=>a[2]-c[2]);let p=0;for(let[a,c]of h){let d=a+","+c;if(!this.map.has(d)&&p<r){let l=jt(a,c);this.map.set(d,l),this.scene.add(l.group),p++}}for(let[a,c]of this.map)(Math.abs(c.cx-n)>s+1||Math.abs(c.cz-o)>s+1)&&(this.scene.remove(c.group),c.terrain.geometry.dispose(),c.group.traverse(d=>d.isInstancedMesh&&d.dispose()),this.map.delete(a))}};import*as w from"three";import{Sky as Kt}from"three/examples/jsm/objects/Sky.js";var Ht=(i,t,e)=>i+(t-i)*e,ut=(i,t,e)=>Math.min(e,Math.max(t,i)),it=class{constructor(t,e){this.renderer=e,e.toneMapping=w.ACESFilmicToneMapping,this.sky=new Kt,this.sky.scale.setScalar(4e3),t.add(this.sky);let r=this.sky.material.uniforms;r.turbidity.value=6,r.rayleigh.value=1.6,r.mieCoefficient.value=.005,r.mieDirectionalG.value=.8,this.sun=new w.DirectionalLight(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(I?1024:2048,I?1024:2048),this.sun.shadow.bias=-6e-4,Object.assign(this.sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:1,far:300}),this.hemi=new w.HemisphereLight(12572927,4872762,.6),t.add(this.sun,this.sun.target,this.hemi),t.fog=new w.Fog(11127016,60,(Y+.5)*64*.9),this.fog=t.fog,this.dayFog=new w.Color(11127016),this.nightFog=new w.Color(659230),this.dir=new w.Vector3}update(t,e){let r=(t-6)/12*Math.PI;this.dir.set(Math.cos(r),Math.sin(r),.35).normalize();let n=ut((this.dir.y+.08)/.35,0,1);this.sky.position.copy(e),this.sky.material.uniforms.sunPosition.value.copy(this.dir);let o=this.dir.y<=0;this.sun.position.copy(e).addScaledVector(this.dir,o?-100:100),this.sun.target.position.copy(e),this.sun.intensity=o?.35:3*ut(this.dir.y*2.5,0,1)+.15,this.sun.color.set(o?9414911:new w.Color(16760960).lerp(new w.Color(16777215),ut(this.dir.y*2,0,1))),this.hemi.intensity=Ht(.18,.6,n),this.fog.color.copy(this.nightFog).lerp(this.dayFog,n),this.renderer.toneMappingExposure=Ht(.3,.5,n)}};import*as vt from"three";import*as L from"three";import*as H from"three";var mt=(i,t=.7,e=.35)=>new H.MeshStandardMaterial({color:i,metalness:t,roughness:e});function V(i,t,e,r,n=0,o=0,s=0,h=.7){let p=new H.Mesh(new H.BoxGeometry(i,t,e),mt(r,h));return p.position.set(n,o,s),p.castShadow=!0,p}var P=[{id:"sword",name:"\xC9p\xE9e",emoji:"\u{1F5E1}\uFE0F",dmg:12,range:3.2,arc:.2,cd:.45,kind:"melee"},{id:"axe",name:"Hache",emoji:"\u{1FA93}",dmg:20,range:2.9,arc:-.3,cd:.8,kind:"melee"},{id:"spear",name:"Lance",emoji:"\u{1F531}",dmg:14,range:4.6,arc:.8,cd:.65,kind:"melee"},{id:"bow",name:"Arc",emoji:"\u{1F3F9}",dmg:10,range:60,cd:.7,kind:"ranged"}];function Rt(i){let t=new H.Group;if(i==="sword"&&t.add(V(.07,.95,.025,14673646,0,.55),V(.4,.06,.08,12092939,0,.05,0,.3),V(.06,.22,.06,6111287,0,-.1,0,.1)),i==="axe"&&t.add(V(.06,1.05,.06,7162945,0,.3,0,.1),V(.36,.3,.05,11581636,.17,.72),V(.05,.34,.06,15265524,.36,.72)),i==="spear"&&t.add(V(.05,1.9,.05,9268835,0,.5,0,.1),new H.Mesh(new H.ConeGeometry(.08,.34,6),mt(14212838))),i==="spear"&&(t.children[1].position.y=1.62,t.children[1].castShadow=!0),i==="bow"){let e=new H.Mesh(new H.TorusGeometry(.5,.03,6,14,Math.PI).rotateY(Math.PI/2),mt(7162945,.1,.8));e.rotation.x=Math.PI,e.castShadow=!0,t.add(e,V(.012,.012,1,15658734,0,0,0,0))}return t}var Dt=i=>new L.MeshStandardMaterial({color:i,metalness:.55,roughness:.4});function K(i,t,e,r,n=0){let o=new L.Mesh(new L.BoxGeometry(i,t,e),Dt(r));return o.position.y=n,o.castShadow=!0,o}function st(i,t,e,r,n,o){let s=new L.Group;return s.add(K(i,t,e,r,-t/2)),s.position.set(n,o,0),s}function bt(){let i=new L.Group,t=12107980,e=2837130;i.add(K(.6,.7,.36,t,1.25),K(.64,.3,.4,e,.93));let r=K(.4,.4,.4,t,1.82),n=K(.3,.05,.05,2238513,1.84);n.position.z=.2;let o=K(.06,.22,.32,12986408,2.1),s=st(.22,.9,.26,t,-.16,.9),h=st(.22,.9,.26,t,.16,.9),p=st(.17,.66,.2,t,-.42,1.55),a=st(.17,.66,.2,t,.42,1.55),c=K(.06,.55,.42,e,-.35);c.position.set(-.12,-.35,.12),p.add(c);let d=new L.Group;a.add(d),i.add(r,n,o,s,h,p,a);function l(M){d.clear(),d.add(Rt(M)),d.rotation.set(M==="bow"?0:Math.PI/2,0,0)}l("sword");let E=0;function z(M,f,y,T){let S=Math.min(f/8,1);if(E+=M*(6+f*1.2),d.position.set(0,-.66,0),y)s.rotation.x=-.6,h.rotation.x=.3,p.rotation.x=-.9,a.rotation.x=-.9;else{let A=Math.sin(E)*.9*S;s.rotation.x=A,h.rotation.x=-A,p.rotation.x=-A*.8,a.rotation.x=A*.8,i.position.y=Math.abs(Math.sin(E))*.05*S,f<.2&&(a.rotation.x=Math.sin(performance.now()/900)*.04)}if(T){let A=Math.min(T.p,1);T.id==="sword"||T.id==="axe"?a.rotation.x=-2.7+A*3.5:T.id==="spear"?(a.rotation.x=-1.35,d.position.y=-.66-Math.sin(Math.PI*A)*.7):(a.rotation.x=-1.5,p.rotation.x=-1.5)}}return{root:i,animate:z,setWeapon:l}}var Ot=4.2,Xt=8.5,Ft=24,_t=8.5,Yt=-.6,Nt=3.6;function X(i,t){let e=Math.floor(i/2),r=Math.floor(t/2);for(let n=r-1;n<=r+1;n++)for(let o=e-1;o<=e+1;o++)if(Q(o,n)===1){let[s,h]=J(o,n);if(Math.hypot(s-i,h-t)<.85)return!0}return!1}var nt=class{constructor(t){this.knight=bt(),this.group=new vt.Group,this.group.add(this.knight.root),t.add(this.group),this.vx=0,this.vz=0,this.vy=0,this.grounded=!0,this.speed=0;let e=0;for(;x(e,0)<.4||X(e,0);)e+=2;this.pos=this.group.position,this.pos.set(e,x(e,0),0),this.start=this.pos.clone(),this.atk=null}respawn(){this.pos.copy(this.start),this.vx=this.vz=this.vy=0}canMove(t,e,r){let n=x(t,e);return n<Yt||r>1e-4&&(n-this.pos.y)/r>Nt?!1:!X(t,e)}update(t,e,r){let n=(e.KeyD?1:0)-(e.KeyA?1:0)+(e.ax||0),o=(e.KeyW?1:0)-(e.KeyS?1:0)+(e.az||0),s=-Math.sin(r)*o+Math.cos(r)*n,h=-Math.cos(r)*o-Math.sin(r)*n,p=Math.hypot(s,h);p>1&&(s/=p,h/=p);let a=e.ShiftLeft||e.ShiftRight?Xt:Ot,c=1-Math.exp(-(this.grounded?12:3)*t);this.vx+=(s*a-this.vx)*c,this.vz+=(h*a-this.vz)*c;let d=this.vx*t,l=this.vz*t;this.canMove(this.pos.x+d,this.pos.z,Math.abs(d))?this.pos.x+=d:this.vx=0,this.canMove(this.pos.x,this.pos.z+l,Math.abs(l))?this.pos.z+=l:this.vz=0,e.Space&&this.grounded&&(this.vy=_t,this.grounded=!1),this.vy-=Ft*t,this.pos.y+=this.vy*t;let E=x(this.pos.x,this.pos.z);if(this.pos.y<=E?(this.pos.y=E,this.vy=0,this.grounded=!0):this.pos.y>E+.15&&(this.grounded=!1),this.speed=Math.hypot(this.vx,this.vz),this.speed>.3){let M=Math.atan2(this.vx,this.vz)-this.group.rotation.y;M=Math.atan2(Math.sin(M),Math.cos(M)),this.group.rotation.y+=M*(1-Math.exp(-12*t))}this.knight.animate(t,this.speed,!this.grounded,this.atk)}};import*as rt from"three";var at=class{constructor(t,e){this.camera=t,this.yaw=0,this.pitch=.35,this.dist=7,this.pid=null,this.click=!1,e.addEventListener("pointerdown",n=>{n.pointerType==="touch"&&n.clientX<innerWidth*.4||(this.pid=n.pointerId,this.sx=n.clientX,this.sy=n.clientY,this.lx=n.clientX,this.ly=n.clientY,e.setPointerCapture(n.pointerId))});let r=n=>{n.pointerId===this.pid&&(n.pointerType==="mouse"&&Math.hypot(n.clientX-this.sx,n.clientY-this.sy)<5&&(this.click=!0),this.pid=null)};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("pointermove",n=>{if(n.pointerId!==this.pid)return;let o=n.clientX-this.lx,s=n.clientY-this.ly;this.lx=n.clientX,this.ly=n.clientY,this.yaw-=o*.005,this.pitch=Math.min(1.2,Math.max(-.15,this.pitch+s*.004))}),e.addEventListener("wheel",n=>{this.dist=Math.min(16,Math.max(3,this.dist+n.deltaY*.005)),n.preventDefault()},{passive:!1}),this.look=new rt.Vector3}update(t,e,r){this.yaw+=((r.ArrowLeft?1:0)-(r.ArrowRight?1:0))*1.8*t,this.pitch=Math.min(1.2,Math.max(-.15,this.pitch+((r.ArrowDown?1:0)-(r.ArrowUp?1:0))*1.2*t));let n=new rt.Vector3(e.x,e.y+1.6,e.z),o=Math.cos(this.pitch),s=new rt.Vector3(n.x+Math.sin(this.yaw)*o*this.dist,n.y+Math.sin(this.pitch)*this.dist,n.z+Math.cos(this.yaw)*o*this.dist);s.y=Math.max(s.y,x(s.x,s.z)+.7,.5),this.camera.position.lerp(s,1-Math.exp(-14*t)),this.look.lerp(n,1-Math.exp(-20*t)),this.camera.lookAt(this.look)}};function zt(i){if(!I)return;let t=f=>{let y=document.createElement("div");return y.style.cssText=f,document.body.appendChild(y),y},e=t("position:fixed;left:0;bottom:0;width:40vw;height:60vh;touch-action:none"),r=t("position:fixed;width:110px;height:110px;border-radius:50%;background:#fff3;border:2px solid #fff6;display:none;pointer-events:none"),n=t("position:fixed;width:50px;height:50px;border-radius:50%;background:#fff9;display:none;pointer-events:none"),o=(f,y,T,S)=>{f.style.left=y-S+"px",f.style.top=T-S+"px"},s=null,h=0,p=0,a=55;e.onpointerdown=f=>{s=f.pointerId,e.setPointerCapture(s),h=f.clientX,p=f.clientY,o(r,h,p,a),o(n,h,p,25),r.style.display=n.style.display="block"},e.onpointermove=f=>{if(f.pointerId!==s)return;let y=f.clientX-h,T=f.clientY-p,S=Math.hypot(y,T);S>a&&(y*=a/S,T*=a/S),i.ax=y/a,i.az=-T/a,o(n,h+y,p+T,25)};let c=f=>{f.pointerId===s&&(s=null,i.ax=i.az=0,r.style.display=n.style.display="none")};e.onpointerup=e.onpointercancel=c;let d=(f,y,T,S=20)=>{let A=t("position:fixed;right:"+S+"px;bottom:calc(env(safe-area-inset-bottom,0px) + "+f+"px);width:"+y+"px;height:"+y+"px;border-radius:50%;background:#fff4;border:2px solid #fff7;display:flex;align-items:center;justify-content:center;font:600 14px system-ui;color:#fff;touch-action:none");return A.textContent=T,A},l=d(30,76,"Saut"),E=d(122,60,"Courir"),z=d(30,84,"\u2694\uFE0F Attaque",108),M=d(122,56,"Arme",112);z.onpointerdown=()=>i.Attack=!0,z.onpointerup=z.onpointercancel=()=>i.Attack=!1,M.onpointerdown=()=>i.cycle=!0,l.onpointerdown=()=>i.Space=!0,l.onpointerup=l.onpointercancel=()=>i.Space=!1,E.onpointerdown=()=>{i.ShiftLeft=!i.ShiftLeft,E.style.background=i.ShiftLeft?"#4a8f":"#fff4"}}import*as G from"three";var Qt=i=>new G.MeshStandardMaterial({color:i,roughness:.8});function g(i,t,e,r,n,o,s){let h=new G.Mesh(new G.BoxGeometry(i,t,e),Qt(r));return h.position.set(n,o,s),h.castShadow=!0,h}function Jt(){let i=new G.Group;i.add(g(.5,.45,1.1,7040886,0,.7,0),g(.36,.34,.42,8027782,0,.85,.7),g(.18,.16,.25,2763306,0,.78,1),g(.08,.16,.06,5592405,-.12,1.1,.7),g(.08,.16,.06,5592405,.12,1.1,.7),g(.12,.12,.5,5922405,0,.75,-.75));for(let t of[-.18,.18])for(let e of[-.4,.4])i.add(g(.12,.5,.12,5593697,t,.25,e));return i}function Zt(){let i=new G.Group;return i.add(g(.55,.7,.32,7154218,0,1.2,0),g(.35,.35,.35,14135434,0,1.75,0),g(.4,.2,.4,2829099,0,1.92,0),g(.2,.8,.22,3878703,-.15,.4,0),g(.2,.8,.22,3878703,.15,.4,0),g(.15,.6,.18,7154218,-.4,1.2,0),g(.15,.6,.18,7154218,.4,1.2,0),g(.04,.5,.04,13620184,.4,.8,.3)),i}var ht={wolf:{name:"Loup",hp:30,sp:6.5,aggro:28,dmg:8,cd:1.1,coins:6,model:Jt},bandit:{name:"Bandit",hp:45,sp:4.4,aggro:22,dmg:11,cd:1.5,coins:15,model:Zt}},ct=class{constructor(t){this.scene=t,this.list=[],this.t=0,this.combat=null}clear(){for(let t of this.list)this.scene.remove(t.mesh);this.list=[]}spawn(t,e,r){let n=Math.random()*6.283,o=45+Math.random()*40,s=t+Math.cos(n)*o,h=e+Math.sin(n)*o;if(x(s,h)<.3||X(s,h))return;let p=Math.random()<(r?.75:.5)?"wolf":"bandit",a=ht[p],c=a.model();this.scene.add(c),this.list.push({type:p,mesh:c,x:s,z:h,hp:a.hp,cd:1,kx:0,kz:0,wt:0,wx:0,wz:0,aggro:!1,dead:!1,dt:0})}update(t,e,r,n){this.t-=t,this.t<=0&&(this.t=1.5,this.list.filter(o=>!o.dead).length<8&&this.spawn(e.pos.x,e.pos.z,n));for(let o of this.list){let s=ht[o.type];if(o.dead){o.dt+=t,o.mesh.rotation.z=Math.min(o.dt/.4,1)*1.5;continue}let h=e.pos.x-o.x,p=e.pos.z-o.z,a=Math.hypot(h,p)||1;o.cd-=t;let c=0,d=0,l=0;if(!r.dead&&a<s.aggro*(n?1.4:1))o.aggro||(o.aggro=!0,r.alert(o.type)),o.mesh.rotation.y=Math.atan2(h,p),a>1.7?(c=h/a,d=p/a,l=s.sp):o.cd<=0&&(o.cd=s.cd,r.hurtPlayer(Math.round(s.dmg*(n?1.3:1)),o.type));else{if(o.aggro=!1,o.wt-=t,o.wt<=0){o.wt=2+Math.random()*3;let M=Math.random()*6.283,f=Math.random()<.4;o.wx=f?0:Math.cos(M),o.wz=f?0:Math.sin(M)}c=o.wx,d=o.wz,l=1.4,(c||d)&&(o.mesh.rotation.y=Math.atan2(c,d))}o.kx*=Math.exp(-8*t),o.kz*=Math.exp(-8*t);let E=o.x+(c*l+o.kx)*t,z=o.z+(d*l+o.kz)*t;x(E,o.z)>-.5&&!X(E,o.z)&&(o.x=E),x(o.x,z)>-.5&&!X(o.x,z)&&(o.z=z),o.mesh.position.set(o.x,x(o.x,o.z),o.z)}this.list=this.list.filter(o=>{let s=Math.hypot(o.x-e.pos.x,o.z-e.pos.z)>170;return o.dead&&o.dt>1.5||s?(this.scene.remove(o.mesh),!1):!0})}};import*as k from"three";var $t={wolf:["\u{1F43A} Un loup vous mord !","\u{1F43A} Les crocs du loup vous d\xE9chirent !"],bandit:["\u{1F5E1}\uFE0F Bandit : \xAB Ta bourse ou ta vie ! \xBB","\u{1F5E1}\uFE0F Bandit : \xAB Rends-toi, chevalier ! \xBB","\u{1F5E1}\uFE0F Bandit : \xAB Tu ne passeras pas ! \xBB"]},qt={wolf:"\u{1F43A} Un loup vous a rep\xE9r\xE9\u2026 il r\xF4de !",bandit:"\u{1F5E1}\uFE0F Un bandit surgit des fourr\xE9s !"},to=i=>i[Math.floor(Math.random()*i.length)];function pt(i){let t=document.createElement("div");return t.style.cssText=i,document.body.appendChild(t),t}var dt=class{constructor(t,e,r,n,o){Object.assign(this,{scene:t,camera:e,player:r,enemies:n,camCtl:o,hp:100,coins:0,kills:0,wi:0,cd:0,atk:null,arrows:[],pops:[],dead:!1,deadT:0,sinceHit:99,lastAlert:0,fr:0,prev:{},toastT:0}),n.combat=this,this.toastEl=pt("position:fixed;top:64px;left:50%;transform:translateX(-50%);background:#000a;padding:8px 14px;border-radius:8px;font-size:15px;opacity:0;transition:opacity .25s;pointer-events:none;text-align:center;max-width:80vw"),this.flashEl=pt("position:fixed;inset:0;background:#d00;opacity:0;pointer-events:none;transition:opacity .3s"),this.stats=pt("position:fixed;top:10px;left:50%;transform:translateX(-50%);background:#0008;padding:6px 12px;border-radius:8px;font-size:13px;pointer-events:none;text-align:center;min-width:170px"),this.setWeapon(0)}toast(t){this.toastEl.textContent=t,this.toastEl.style.opacity=1,this.toastT=2.6}alert(t){let e=performance.now();e-this.lastAlert>6e3&&(this.lastAlert=e,this.toast(qt[t]))}setWeapon(t){this.wi=t,this.player.knight.setWeapon(P[t].id),this.toast("Arme : "+P[t].emoji+" "+P[t].name)}hurtPlayer(t,e){this.dead||(this.hp-=t,this.sinceHit=0,this.flashEl.style.opacity=.35,setTimeout(()=>this.flashEl.style.opacity=0,120),this.toast(to($t[e])),this.popup(this.player.pos.x,this.player.pos.y+2.2,this.player.pos.z,"-"+t,"#ff5252"),this.hp<=0&&(this.hp=0,this.dead=!0,this.deadT=3,this.toast("\u{1F480} Vous \xEAtes tomb\xE9 au combat\u2026"),this.player.knight.root.rotation.z=1.4))}respawn(){this.hp=100,this.coins>>=1,this.dead=!1,this.player.respawn(),this.player.knight.root.rotation.z=0,this.enemies.clear(),this.toast("\u{1F6E1}\uFE0F Vous vous r\xE9veillez au point de d\xE9part (la moiti\xE9 des pi\xE8ces perdue)")}popup(t,e,r,n,o){let s=pt("position:fixed;font:700 18px system-ui;color:"+o+";text-shadow:0 1px 3px #000;pointer-events:none");s.textContent=n,this.pops.push({d:s,p:new k.Vector3(t,e,r),t:0})}hurtEnemy(t,e,r,n){if(!t.dead&&(t.hp-=e,t.kx=r,t.kz=n,this.popup(t.x,t.mesh.position.y+2,t.z,"-"+e,"#ffd54f"),t.hp<=0)){let o=ht[t.type];t.dead=!0,t.dt=0,this.coins+=o.coins,this.kills++,this.toast("\u{1F480} "+o.name+" vaincu ! +"+o.coins+" \u{1FA99}")}}startAttack(){let t=P[this.wi],e=this.player.pos;this.cd=t.cd,this.atk={t:0,dur:t.cd*.75,done:!1};let r=null,n=t.kind==="ranged"?35:6;for(let o of this.enemies.list){if(o.dead)continue;let s=Math.hypot(o.x-e.x,o.z-e.z);s<n&&(n=s,r=o)}r&&(this.player.group.rotation.y=Math.atan2(r.x-e.x,r.z-e.z)),this.target=r}strike(){let t=P[this.wi],e=this.player.pos,r=this.player.group.rotation.y,n=Math.sin(r),o=Math.cos(r);if(t.kind==="ranged"){let s=new k.Mesh(new k.CylinderGeometry(.025,.025,.9,5).rotateX(Math.PI/2),new k.MeshStandardMaterial({color:9268835})),h=new k.Vector3(e.x+n*.8,e.y+1.5,e.z+o*.8),p=this.target,a=p?new k.Vector3(p.x-h.x,p.mesh.position.y+1-h.y,p.z-h.z).normalize():new k.Vector3(n,.03,o).normalize();s.position.copy(h),s.lookAt(h.clone().add(a)),this.scene.add(s),this.arrows.push({m:s,v:a.multiplyScalar(46),life:0});return}for(let s of this.enemies.list){if(s.dead)continue;let h=s.x-e.x,p=s.z-e.z,a=Math.hypot(h,p)||1;a<t.range+.6&&(a<1.2||(h*n+p*o)/a>t.arc)&&this.hurtEnemy(s,t.dmg,h/a*7,p/a*7)}}update(t,e){this.fr++,this.sinceHit+=t,this.cd-=t,this.toastT-=t,this.toastT<=0&&(this.toastEl.style.opacity=0);let r=o=>{let s=!!e[o],h=s&&!this.prev[o];return this.prev[o]=s,h};for(let o=0;o<4;o++)r("Digit"+(o+1))&&this.setWeapon(o);(r("KeyR")||e.cycle)&&(e.cycle=!1,this.setWeapon((this.wi+1)%4));let n=this.camCtl.click;if(this.camCtl.click=!1,this.dead)this.deadT-=t,this.player.atk=null,this.deadT<=0&&this.respawn();else{if((e.KeyF||e.KeyJ||e.Attack||n)&&this.cd<=0&&this.startAttack(),this.atk){this.atk.t+=t;let o=this.atk.t/this.atk.dur;this.player.atk={id:P[this.wi].id,p:o},o>=.5&&!this.atk.done&&(this.atk.done=!0,this.strike()),o>=1&&(this.atk=null,this.player.atk=null)}this.sinceHit>8&&this.hp<100&&(this.hp=Math.min(100,this.hp+2*t))}for(let o of this.arrows){o.life+=t,o.v.y-=6*t,o.m.position.addScaledVector(o.v,t),o.m.lookAt(o.m.position.clone().add(o.v));for(let s of this.enemies.list)if(!s.dead&&Math.hypot(s.x-o.m.position.x,s.z-o.m.position.z)<1&&Math.abs(s.mesh.position.y+.9-o.m.position.y)<1.4){this.hurtEnemy(s,P[3].dmg,o.v.x*.1,o.v.z*.1),o.life=9;break}}if(this.arrows=this.arrows.filter(o=>o.life>2.5?(this.scene.remove(o.m),!1):!0),this.pops=this.pops.filter(o=>{o.t+=t;let s=o.p.clone();return s.y+=o.t*1.2,s.project(this.camera),o.d.style.left=(s.x*.5+.5)*innerWidth+"px",o.d.style.top=(-s.y*.5+.5)*innerHeight+"px",o.d.style.opacity=Math.max(0,1-o.t/.9),o.t>.9||s.z>1?(o.d.remove(),!1):!0}),this.fr%6===0){let o=P[this.wi];this.stats.innerHTML="\u2764\uFE0F "+Math.round(this.hp)+'/100<div style="height:7px;background:#fff3;border-radius:4px;margin:3px 0;overflow:hidden"><i style="display:block;height:100%;width:'+this.hp+'%;background:#e53935"></i></div>'+o.emoji+" "+o.name+" \xB7 \u{1FA99} "+this.coins+" \xB7 \u{1F480} "+this.kills+(FOREST?" · 🪵 "+FOREST.wood:"")}}};var W=new b.WebGLRenderer({antialias:!I});W.setPixelRatio(I?1:Math.min(devicePixelRatio,1.5));W.setSize(innerWidth,innerHeight);W.shadowMap.enabled=!0;W.shadowMap.type=b.PCFSoftShadowMap;document.body.appendChild(W.domElement);var O=new b.Scene,F=new b.PerspectiveCamera(60,innerWidth/innerHeight,.3,6e3);onresize=()=>{W.setSize(innerWidth,innerHeight),F.aspect=innerWidth/innerHeight,F.updateProjectionMatrix()};var oo=new it(O,W),It=new et(O),R=new nt(O),lt=new at(F,W.domElement),Ct=new ct(O),xt=new dt(O,F,R,Ct,lt),_=new b.Mesh(new b.PlaneGeometry(3e3,3e3,120,120).rotateX(-Math.PI/2),new b.MeshStandardMaterial({color:5227481,transparent:!0,opacity:.55,roughness:.05,metalness:0}));_.position.y=yt-.05;_.receiveShadow=!0;_.material.onBeforeCompile=shader=>{shader.uniforms.uWaveTime={value:0};shader.vertexShader=shader.vertexShader.replace("#include <common>","#include <common>\nuniform float uWaveTime;").replace("#include <begin_vertex>","#include <begin_vertex>\ntransformed.y+=sin(position.x*.018+uWaveTime*1.25)*.055+cos(position.z*.014-uWaveTime)*.045;");_.material.userData.waveShader=shader};_.material.needsUpdate=!0;O.add(_);var D={};zt(D);addEventListener("keydown",i=>{D[i.code]=!0,(i.code==="Space"||i.code.startsWith("Arrow"))&&i.preventDefault()});addEventListener("keyup",i=>D[i.code]=!1);It.update(R.pos.x,R.pos.z,1/0);lt.update(1,R.pos,D);var Lt=document.getElementById("load");Lt.style.opacity=0;setTimeout(()=>Lt.remove(),700);var eo=document.getElementById("hud"),St=performance.now(),kt=0,At=0;function Pt(i){let t=Math.min((i-St)/1e3,.05);St=i,kt+=t,At++;let e=(gt+kt/wt*24)%24,r=e<6||e>19;R.update(t,xt.dead?{}:D,lt.yaw),Ct.update(t,R,xt,r),xt.update(t,D),FOREST&&FOREST.update(t),AUDIO&&AUDIO.update(t),lt.update(t,R.pos,D),It.update(R.pos.x,R.pos.z),oo.update(e,R.pos),_.position.x=R.pos.x,_.position.z=R.pos.z,_.material.userData.waveShader&&(_.material.userData.waveShader.uniforms.uWaveTime.value=i*.001),At%10===0&&(eo.innerHTML=(e>6&&e<19?"\u2600\uFE0F":"\u{1F319}")+" "+String(Math.floor(e)).padStart(2,"0")+":"+String(Math.floor(e%1*60)).padStart(2,"0")+" \xB7 "+Math.round(1/t)+" i/s<br>\u{1F4CD} "+Math.round(R.pos.x/2)+", "+Math.round(R.pos.z/2)+(I?"":"<br><small>ZQSD/WASD : marcher \xB7 Maj : courir \xB7 Espace : sauter<br>Glisser : cam\xE9ra \xB7 Molette : zoom<br>Clic ou F : attaquer \xB7 1-4 ou R : changer d\u2019arme</small>")),W.render(O,F),requestAnimationFrame(Pt)}requestAnimationFrame(Pt);

/* JOLT CHARACTER CONTROLLER - preview branch only */
(async()=>{
 const status=document.createElement("div");
 status.id="jolt-status";
 status.style.cssText="position:fixed;right:10px;top:10px;z-index:8;padding:7px 10px;border:1px solid #75e6b588;border-radius:10px;background:#071b18dd;color:#c8ffe9;font:600 11px system-ui;pointer-events:none;backdrop-filter:blur(8px)";
 status.textContent="Jolt : préparation du chevalier…";
 document.body.appendChild(status);
 let Jolt=null,jolt=null,character=null,updateSettings=null,desiredVelocity=null;
 try{
  const initJolt=(await import("https://cdn.jsdelivr.net/npm/jolt-physics@1.0.0/dist/jolt-physics.wasm-compat.js")).default;
  Jolt=await initJolt();
  const settings=new Jolt.JoltSettings();
  settings.mMaxWorkerThreads=1;
  const objectFilter=new Jolt.ObjectLayerPairFilterTable(2);
  objectFilter.EnableCollision(0,1);objectFilter.EnableCollision(1,1);
  const bp0=new Jolt.BroadPhaseLayer(0),bp1=new Jolt.BroadPhaseLayer(1);
  const bpInterface=new Jolt.BroadPhaseLayerInterfaceTable(2,2);
  bpInterface.MapObjectToBroadPhaseLayer(0,bp0);bpInterface.MapObjectToBroadPhaseLayer(1,bp1);
  settings.mObjectLayerPairFilter=objectFilter;
  settings.mBroadPhaseLayerInterface=bpInterface;
  settings.mObjectVsBroadPhaseLayerFilter=new Jolt.ObjectVsBroadPhaseLayerFilterTable(settings.mBroadPhaseLayerInterface,2,settings.mObjectLayerPairFilter,2);
  jolt=new Jolt.JoltInterface(settings);Jolt.destroy(settings);
  const physicsSystem=jolt.GetPhysicsSystem(),bodyInterface=physicsSystem.GetBodyInterface();
  physicsSystem.SetGravity(new Jolt.Vec3(0,-25,0));
  const terrainBodies=new Map();
  function syncTerrainBodies(){
   const active=new Set();
   for(const [key,chunk] of It.map){
    active.add(key);
    if(terrainBodies.has(key))continue;
    const cells=32,cell=2,triangles=new Jolt.TriangleList();
    triangles.resize(cells*cells*2);
    const originX=chunk.cx*64,originZ=chunk.cz*64;
    for(let ix=0;ix<cells;ix++)for(let iz=0;iz<cells;iz++){
     const x1=originX+ix*cell,z1=originZ+iz*cell,x2=x1+cell,z2=z1+cell;
     const y1=x(x1,z1),y2=x(x1,z2),y3=x(x2,z2),y4=x(x2,z1);
     let tri=triangles.at((ix*cells+iz)*2),v1=tri.get_mV(0),v2=tri.get_mV(1),v3=tri.get_mV(2);
     v1.x=x1;v1.y=y1;v1.z=z1;v2.x=x1;v2.y=y2;v2.z=z2;v3.x=x2;v3.y=y3;v3.z=z2;
     tri=triangles.at((ix*cells+iz)*2+1);v1=tri.get_mV(0);v2=tri.get_mV(1);v3=tri.get_mV(2);
     v1.x=x1;v1.y=y1;v1.z=z1;v2.x=x2;v2.y=y3;v2.z=z2;v3.x=x2;v3.y=y4;v3.z=z1;
    }
    const materials=new Jolt.PhysicsMaterialList(),result=new Jolt.MeshShapeSettings(triangles,materials).Create();
    if(result.HasError()){Jolt.destroy(triangles);Jolt.destroy(materials);throw new Error("Collision du secteur "+key+" impossible")}
    const shape=result.Get(),creation=new Jolt.BodyCreationSettings(shape,new Jolt.RVec3(0,0,0),Jolt.Quat.prototype.sIdentity(),Jolt.EMotionType_Static,0);
    const body=bodyInterface.CreateBody(creation);
    if(!body){Jolt.destroy(creation);Jolt.destroy(result);Jolt.destroy(triangles);Jolt.destroy(materials);throw new Error("Corps terrain "+key+" indisponible")}
    bodyInterface.AddBody(body.GetID(),Jolt.EActivation_DontActivate);
    terrainBodies.set(key,body);
    Jolt.destroy(creation);Jolt.destroy(result);Jolt.destroy(triangles);Jolt.destroy(materials);
   }
   for(const [key,body] of terrainBodies)if(!active.has(key)){
    const id=body.GetID();bodyInterface.RemoveBody(id);bodyInterface.DestroyBody(id);terrainBodies.delete(key);
   }
  }
  const originalChunkUpdate=It.update.bind(It);
  It.update=function(px,pz,budget){originalChunkUpdate(px,pz,budget);syncTerrainBodies()};
  syncTerrainBodies();
  const radius=.42,halfHeight=.62,offset=halfHeight+radius;
  const shapePosition=new Jolt.Vec3(0,offset,0);
  const capsuleSettings=new Jolt.CapsuleShapeSettings(halfHeight,radius);
  const rotatedShape=new Jolt.RotatedTranslatedShapeSettings(shapePosition,Jolt.Quat.prototype.sIdentity(),capsuleSettings);
  const shapeResult=rotatedShape.Create();
  if(shapeResult.HasError())throw new Error("Création de la capsule du chevalier impossible");
  const shape=shapeResult.Get();
  const characterSettings=new Jolt.CharacterVirtualSettings();
  characterSettings.mMass=80;
  characterSettings.mMaxSlopeAngle=45*Math.PI/180;
  characterSettings.mMaxStrength=1000;
  characterSettings.mShape=shape;
  characterSettings.mBackFaceMode=Jolt.EBackFaceMode_CollideWithBackFaces;
  characterSettings.mCharacterPadding=.02;
  characterSettings.mPenetrationRecoverySpeed=1;
  characterSettings.mPredictiveContactDistance=.1;
  characterSettings.mSupportingVolume=new Jolt.Plane(Jolt.Vec3.prototype.sAxisY(),-radius);
  character=new Jolt.CharacterVirtual(characterSettings,new Jolt.RVec3(R.pos.x,R.pos.y,R.pos.z),Jolt.Quat.prototype.sIdentity(),physicsSystem);
  updateSettings=new Jolt.ExtendedUpdateSettings();
  desiredVelocity=new b.Vector3();
  const objectVsFilter=jolt.GetObjectVsBroadPhaseLayerFilter();
  const pairFilter=jolt.GetObjectLayerPairFilter();
  const movingBP=new Jolt.DefaultBroadPhaseLayerFilter(objectVsFilter,1);
  const movingLayer=new Jolt.DefaultObjectLayerFilter(pairFilter,1);
  const bodyFilter=new Jolt.BodyFilter(),shapeFilter=new Jolt.ShapeFilter();
  const tempAllocator=jolt.GetTempAllocator();
  const tmp=new Jolt.Vec3();
  const controller={
   speed:0,grounded:true,
   update:function(dt,input,yaw){
    const n=(input.KeyD?1:0)-(input.KeyA?1:0)+(input.ax||0);
    const f=(input.KeyW?1:0)-(input.KeyS?1:0)+(input.az||0);
    let mx=-Math.sin(yaw)*f+Math.cos(yaw)*n,mz=-Math.cos(yaw)*f-Math.sin(yaw)*n;
    const mag=Math.hypot(mx,mz);if(mag>1){mx/=mag;mz/=mag}
    const current=character.GetPosition(),cx=current.GetX(),cy=current.GetY(),cz=current.GetZ();
    const waterLevel=yt-.05,underwater=x(cx,cz)<waterLevel-.22&&cy<waterLevel+1.2;
    const maxSpeed=underwater?2.65:(input.ShiftLeft||input.ShiftRight?8.5:4.2);
    desiredVelocity.lerp(new b.Vector3(mx*maxSpeed,0,mz*maxSpeed),1-Math.exp(-(underwater?5.5:12)*dt));
    character.UpdateGroundVelocity();
    const up=new b.Vector3(0,1,0);
    const linear=new b.Vector3(character.GetLinearVelocity().GetX(),character.GetLinearVelocity().GetY(),character.GetLinearVelocity().GetZ());
    const vertical=up.clone().multiplyScalar(linear.dot(up));
    const ground=new b.Vector3(character.GetGroundVelocity().GetX(),character.GetGroundVelocity().GetY(),character.GetGroundVelocity().GetZ());
    let velocity;
    const movingDown=(vertical.y-ground.y)<.1;
    if(underwater){
     velocity=vertical.clone().addScaledVector(ground,.15);
     if(input.Space||input.jump)velocity.y=Math.min(3.4,velocity.y+7*dt);
     else{
      const buoyancy=(waterLevel-.58-cy)*4.2-velocity.y*2.1;
      velocity.y+=Math.max(-7,Math.min(7,buoyancy))*dt;
     }
     velocity.y=Math.max(-2.4,Math.min(3.4,velocity.y));
     velocity.add(desiredVelocity);
    }else{
     if(character.GetGroundState()===Jolt.EGroundState_OnGround&&movingDown){
      velocity=ground;
      if(input.Space||input.jump)velocity.addScaledVector(up,8.5);
     }else velocity=vertical;
     velocity.addScaledVector(new b.Vector3(0,-25,0),dt).add(desiredVelocity);
    }
    tmp.Set(velocity.x,velocity.y,velocity.z);
    character.SetLinearVelocity(tmp);
    character.ExtendedUpdate(dt,character.GetUp(),updateSettings,movingBP,movingLayer,bodyFilter,shapeFilter,tempAllocator);
    jolt.Step(dt,1);
    const pos=character.GetPosition();
    if(pos.GetY() < -30){R.respawn();return}
    R.pos.set(pos.GetX(),pos.GetY(),pos.GetZ());
    R.group.position.copy(R.pos);
    this.speed=Math.hypot(desiredVelocity.x,desiredVelocity.z);
    this.grounded=character.IsSupported()&&!underwater;
    if(underwater!==this.isSwimming){
     this.isSwimming=underwater;
     status.textContent=underwater?"Jolt : nage active":"Jolt : chevalier + terrain + forêt actifs";
    }
    if(this.speed>.3){
     let angle=Math.atan2(desiredVelocity.x,desiredVelocity.z)-R.group.rotation.y;
     angle=Math.atan2(Math.sin(angle),Math.cos(angle));
     R.group.rotation.y+=angle*(1-Math.exp(-12*dt));
    }
    R.knight.animate(dt,this.speed,!this.grounded,R.atk);
   }
  };
  const oldRespawn=R.respawn.bind(R);
  R.respawn=function(){oldRespawn();const p=new Jolt.RVec3(this.pos.x,this.pos.y,this.pos.z);character.SetPosition(p);character.SetLinearVelocity(Jolt.Vec3.prototype.sZero())};
  R.update=function(dt,input,yaw){controller.update(dt,input,yaw)};
  FOREST=createForestSystem(Jolt,jolt,physicsSystem);
  const baseStrike=xt.strike.bind(xt);
  xt.strike=function(){if(AUDIO)AUDIO.play("swing");baseStrike();if(P[this.wi].id==="axe"&&FOREST)FOREST.chop()};
  status.textContent="Jolt : chevalier + terrain + forêt actifs";
  status.style.borderColor="#75e6b5";
  window.__TERRES_JOLT__={Jolt,jolt,character,controller,terrainBodies,version:"CharacterVirtual / streaming terrain / forest / swim"};
 }catch(error){
  console.error("Jolt CharacterVirtual:",error);
  status.textContent="Jolt : échec · "+String(error&&error.message?error.message:error).slice(0,110);status.title=String(error&&error.stack?error.stack:error);
  status.style.borderColor="#ff9b9b";
 }
})();


/* TERRES_FOREST_SYSTEM */
var FOREST=null;
function createForestSystem(Jolt,jolt,physicsSystem){
 const bodyInterface=physicsSystem.GetBodyInterface();
 const capsuleSettings=new Jolt.CapsuleShapeSettings(1.05,.3),capsuleResult=capsuleSettings.Create();
 if(capsuleResult.HasError())throw new Error("Forme physique des troncs impossible");
 const treeShape=capsuleResult.Get();Jolt.destroy(capsuleSettings);
 const dynamicTreeSettings=new Jolt.CylinderShapeSettings(1.05,.24),dynamicTreeResult=dynamicTreeSettings.Create();
 if(dynamicTreeResult.HasError())throw new Error("Forme dynamique des troncs impossible");
 const dynamicTreeShape=dynamicTreeResult.Get();Jolt.destroy(dynamicTreeSettings);
 const trees=new Map(),falling=[],logs=[];let wood=0,scanTimer=0;
 const logMaterial=new b.MeshStandardMaterial({color:0x8b5a2b,roughness:.95}),logGeometry=new b.CylinderGeometry(.13,.13,.85,7);
 function removeBody(tree){if(!tree.body)return;const id=tree.body.GetID();bodyInterface.RemoveBody(id);bodyInterface.DestroyBody(id);tree.body=null}
 function addTree(s,o){
  const id=s+","+o;if(choppedTreeIds.has(id)||trees.has(id)||Q(s,o)!==1)return;
  const p=J(s,o),ground=x(p[0],p[1]),settings=new Jolt.BodyCreationSettings(treeShape,new Jolt.RVec3(p[0],ground+1.05,p[1]),Jolt.Quat.prototype.sIdentity(),Jolt.EMotionType_Static,0);
  const body=bodyInterface.CreateBody(settings);Jolt.destroy(settings);if(!body)return;
  bodyInterface.AddBody(body.GetID(),Jolt.EActivation_DontActivate);
  trees.set(id,{id:id,s:s,o:o,x:p[0],z:p[1],y:ground,body:body,hp:3,scale:.8+v(s,o)*.7});
 }
 function refresh(){
  const px=R.pos.x,pz=R.pos.z,si=Math.floor(px/2),oi=Math.floor(pz/2),r2=24*24;
  for(let s=si-15;s<=si+15;s++)for(let o=oi-15;o<=oi+15;o++){if(Q(s,o)!==1)continue;const p=J(s,o),dx=p[0]-px,dz=p[1]-pz;if(dx*dx+dz*dz<=r2)addTree(s,o)}
  for(const [id,tree] of trees){const dx=tree.x-px,dz=tree.z-pz;if(dx*dx+dz*dz>38*38){removeBody(tree);trees.delete(id)}}
 }
 function rebuildChunk(tree){
  const key=Math.floor(tree.s/32)+","+Math.floor(tree.o/32),old=It.map.get(key);if(!old)return;
  O.remove(old.group);old.terrain.geometry.dispose();old.group.traverse(obj=>{if(obj.isInstancedMesh)obj.dispose()});
  const fresh=jt(old.cx,old.cz);It.map.set(key,fresh);O.add(fresh.group);
 }
 function makeFallenTree(tree,dx,dz){
  const root=new b.Group(),trunk=new b.Mesh(tt.trunk,ot.trunk),canopy=new b.Mesh(tt.canopy,ot.canopy);
  trunk.castShadow=canopy.castShadow=true;root.add(trunk,canopy);root.position.set(tree.x,tree.y,tree.z);root.scale.setScalar(tree.scale);O.add(root);
  const position=new Jolt.RVec3(tree.x,tree.y+1.05,tree.z),rotation=Jolt.Quat.prototype.sIdentity();
  const settings=new Jolt.BodyCreationSettings(dynamicTreeShape,position,rotation,Jolt.EMotionType_Dynamic,1);
  settings.mFriction=.85;settings.mRestitution=.05;settings.mLinearDamping=.18;settings.mAngularDamping=.12;settings.mAllowSleeping=true;
  const body=bodyInterface.CreateBody(settings);Jolt.destroy(settings);Jolt.destroy(position);
  if(!body){O.remove(root);throw new Error("Corps dynamique de l'arbre impossible")}
  bodyInterface.AddBody(body.GetID(),Jolt.EActivation_Activate);
  const len=Math.hypot(dx,dz)||1,axis=new Jolt.Vec3(dz/len*4.2,0,-dx/len*4.2);
  bodyInterface.SetAngularVelocity(body.GetID(),axis);Jolt.destroy(axis);
  falling.push({root:root,body:body,tree:tree,t:0});
 }
 function dropLogs(tree){
  for(let n=0;n<3;n++){const angle=n*2.094+v(tree.s,tree.o)*6.28,mesh=new b.Mesh(logGeometry,logMaterial);
   mesh.rotation.z=Math.PI/2;mesh.rotation.y=angle;const lx=tree.x+Math.cos(angle)*(.7+n*.18),lz=tree.z+Math.sin(angle)*(.7+n*.18);mesh.position.set(lx,x(lx,lz)+.16,lz);mesh.castShadow=true;O.add(mesh);logs.push(mesh)}
 }
 function chop(){
  refresh();const px=R.pos.x,pz=R.pos.z,yaw=R.group.rotation.y,fx=Math.sin(yaw),fz=Math.cos(yaw);let target=null,best=3.35;
  for(const tree of trees.values()){const dx=tree.x-px,dz=tree.z-pz,d=Math.hypot(dx,dz);if(d>.01&&d<best&&((dx*fx+dz*fz)/d)>.05){target=tree;best=d}}
  if(!target){xt.toast("Aucun arbre à portée de la hache");return}
  if(AUDIO)AUDIO.play("axe-hit");target.hp--;if(target.hp>0){xt.toast("Arbre frappé · "+target.hp+" coups restants");return}
  removeBody(target);trees.delete(target.id);choppedTreeIds.add(target.id);rebuildChunk(target);
  makeFallenTree(target,target.x-px,target.z-pz);if(AUDIO)AUDIO.play("tree-fall");xt.toast("Arbre abattu ! Récupérez le bois au sol.")
 }
 function update(dt){
  scanTimer-=dt;if(scanTimer<=0){scanTimer=.65;refresh()}
  for(let i=falling.length-1;i>=0;i--){
   const item=falling[i],id=item.body.GetID(),p=bodyInterface.GetPosition(id),q=bodyInterface.GetRotation(id);
   item.root.position.set(p.GetX(),p.GetY()-1.05,p.GetZ());
   item.root.quaternion.set(q.GetX(),q.GetY(),q.GetZ(),q.GetW());
   item.t+=dt;
   const av=bodyInterface.GetAngularVelocity(id),angular=Math.hypot(av.GetX(),av.GetY(),av.GetZ());Jolt.destroy(av);
   if(item.t>1.4&&angular<.28){
    item.tree.x=item.root.position.x;item.tree.z=item.root.position.z;item.tree.y=x(item.tree.x,item.tree.z);
    removeBody(item.tree);O.remove(item.root);falling.splice(i,1);dropLogs(item.tree);
   }
  }
  for(let i=logs.length-1;i>=0;i--){const log=logs[i];if(Math.hypot(log.position.x-R.pos.x,log.position.z-R.pos.z)<1.35&&Math.abs(log.position.y-R.pos.y)<2.4){O.remove(log);logs.splice(i,1);wood++;xt.toast("Bois récupéré +1 · Total : "+wood)}}
 }
 return {chop:chop,update:update,get wood(){return wood},get activeTrees(){return trees.size}};
}



/* TERRES_AUDIO_SYSTEM - WebAudio procedural audio, Safari-safe unlock */
var AUDIO=null;
(function(){
 let ctx=null,master=null,ambience=null,noiseBuffer=null,unlocked=false,stepClock=0,birdClock=7,windOsc=null,windGain=null,waterGain=null,waterClock=0,waterDistance=1000;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function ensure(){
  if(ctx)return ctx;
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
  ctx=new AC();master=ctx.createGain();master.gain.value=.62;master.connect(ctx.destination);
  const size=Math.floor(ctx.sampleRate*2);noiseBuffer=ctx.createBuffer(1,size,ctx.sampleRate);const data=noiseBuffer.getChannelData(0);for(let i=0;i<size;i++)data[i]=Math.random()*2-1;
  ambience=ctx.createGain();ambience.gain.value=0;ambience.connect(master);
  const src=ctx.createBufferSource();src.buffer=noiseBuffer;src.loop=true;
  const filter=ctx.createBiquadFilter();filter.type="lowpass";filter.frequency.value=520;
  const ambGain=ctx.createGain();ambGain.gain.value=.12;src.connect(filter);filter.connect(ambGain);ambGain.connect(ambience);src.start();
  windOsc=ctx.createOscillator();windOsc.type="sine";windOsc.frequency.value=78;windGain=ctx.createGain();windGain.gain.value=.018;windOsc.connect(windGain);windGain.connect(ambience);windOsc.start();
  waterGain=ctx.createGain();waterGain.gain.value=0;waterGain.connect(master);
  const waterSrc=ctx.createBufferSource();waterSrc.buffer=noiseBuffer;waterSrc.loop=true;const wf=ctx.createBiquadFilter();wf.type="bandpass";wf.frequency.value=780;wf.Q.value=.55;const wg=ctx.createGain();wg.gain.value=.16;waterSrc.connect(wf);wf.connect(wg);wg.connect(waterGain);waterSrc.start();
  return ctx;
 }
 function unlock(){const c=ensure();if(!c)return;c.resume().then(()=>{unlocked=c.state==="running"}).catch(()=>{});}
 addEventListener("pointerdown",unlock,{passive:true,once:false});addEventListener("touchend",unlock,{passive:true,once:false});addEventListener("keydown",unlock,{once:false});
 function tone(freq,dur,type="sine",vol=.12,endFreq=null){if(!ctx||!unlocked)return;const t=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);if(endFreq)o.frequency.exponentialRampToValueAtTime(Math.max(30,endFreq),t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.03)}
 function thump(dur=.12,vol=.18,cut=900){if(!ctx||!unlocked)return;const t=ctx.currentTime,s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noiseBuffer;f.type="lowpass";f.frequency.value=cut;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur)}
 function bird(){if(!ctx||!unlocked)return;const base=1700+Math.random()*1500;for(let n=0;n<2+Math.floor(Math.random()*3);n++){const delay=n*.105,at=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.setValueAtTime(base,at);o.frequency.exponentialRampToValueAtTime(base*(1.18+Math.random()*.24),at+.065);o.frequency.exponentialRampToValueAtTime(base*.88,at+.14);g.gain.setValueAtTime(.0001,at);g.gain.linearRampToValueAtTime(.035,at+.018);g.gain.exponentialRampToValueAtTime(.0001,at+.16);o.connect(g);g.connect(master);o.start(at);o.stop(at+.17)}}
 function effect(name){if(!ctx||!unlocked)return;
  if(name==="swing"){tone(230,.13,"triangle",.08,95);return}
  if(name==="axe-hit"){thump(.16,.26,620);tone(105,.12,"triangle",.08,55);return}
  if(name==="tree-fall"){tone(95,.75,"sawtooth",.13,38);setTimeout(()=>{thump(.34,.3,360);tone(52,.28,"sine",.14,34)},430);return}
  if(name==="step-grass"){thump(.075,.09,850);return}
  if(name==="step-tall"){thump(.055,.055,1700);tone(620,.055,"sine",.018,390);return}
  if(name==="step-sand"){thump(.09,.12,500);return}
  if(name==="step-rock"){thump(.065,.14,1250);tone(310,.045,"triangle",.025,180);return}
 }
 function nearestWater(px,pz){let best=1e9;const gx=Math.floor(px/2),gz=Math.floor(pz/2);for(let z=gz-18;z<=gz+18;z+=2)for(let x0=gx-18;x0<=gx+18;x0+=2){if(Gt(x0,z)!==0)continue;const p=J(x0,z),d=Math.hypot(p[0]-px,p[1]-pz);if(d<best)best=d}return best}
 function update(dt){if(!ctx||!unlocked)return;const p=R.pos,biome=Gt(p.x/2,p.z/2),speed=(window.__TERRES_JOLT__&&window.__TERRES_JOLT__.controller?window.__TERRES_JOLT__.controller.speed:(R.speed||0)),moving=speed>.75,run=speed>6.2;
  const forest=biome===2?1:biome===3?.22:biome===1?.12:.08;ambience.gain.setTargetAtTime(forest,ctx.currentTime,.8);windGain.gain.setTargetAtTime(biome===2?.022:.012,ctx.currentTime,1.2);
  if(moving&&R.grounded!==false){stepClock-=dt;if(stepClock<=0){const tall=biome===2&&N(p.x/7+11,p.z/7-5)>.59;effect(biome===3?"step-rock":biome===1?"step-sand":tall?"step-tall":"step-grass");stepClock=run?.29:.48}}else stepClock=Math.min(stepClock,.08);
  waterClock-=dt;if(waterClock<=0){waterClock=.65;waterDistance=nearestWater(p.x,p.z)}const level=clamp(1-waterDistance/34,0,1);waterGain.gain.setTargetAtTime(level*.72,ctx.currentTime,.35);
  birdClock-=dt;if(birdClock<=0){if(biome===2||biome===0&&water<22)bird();birdClock=5+Math.random()*13}
 }
 AUDIO={play:effect,update:update,unlock:unlock,get enabled(){return !!(ctx&&unlocked)}};
})();
