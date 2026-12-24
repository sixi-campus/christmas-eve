import{_ as e,a as t,c as n,d as r,f as i,g as a,h as o,i as s,l as c,m as l,n as u,o as d,p as f,r as p,s as m,t as h,u as g}from"./index-startup-v2.js";var _=Math.PI,v=2*_,{sin:y,cos:b,abs:x,pow:S,max:C,min:w,hypot:T}=Math,E=(...e)=>new a(...e),D=e=>C(0,w(1,e)),O=(e,t,n)=>e+(t-e)*n,k=(e,t,n)=>(n=D((n-e)/(t-e)))*n*(3-2*n),A=new Map;function j(e){return typeof e==`number`?(A.has(e)||A.set(e,new p(e).toArray()),A.get(e)):e}var M=(e,t)=>j(e).map(e=>e*t),N=(e,t,n)=>j(e).map((e,r)=>O(e,j(t)[r],n)),P=0xfbf6ff,F=class{constructor(){this.p=[],this.c=[],this.i=[],this.m=new c}locate(e,t,n){return E(e,t,n).applyMatrix4(this.m)}within(e,t,n,r,i,a){let o=this.m;this.m=o.clone().multiply(new c().makeRotationY(r).scale(E(i,i,i)).setPosition(e,t,n)),a(),this.m=o}v(e,t,n,r,i=0){let a=this.m.elements;this.p.push(e*a[0]+n*a[8]+a[12],t*a[5]+a[13],e*a[2]+n*a[10]+a[14]);let o=j(r);return this.c.push(o[0],o[1],o[2],i),this.c.length/4-1}face(e,t,n,r){this.i.push(e,t,n),r!==void 0&&this.i.push(e,n,r)}quad(e,t,n,r,i,a=0){this.face(this.v(...e,i,a),this.v(...t,i,a),this.v(...n,i,a),this.v(...r,i,a))}grid(e,t,n,r=!1){let i=this.p.length/3,a=r?e:e+1;for(let r=0;r<=t;r++)for(let o=0;o<a;o++)if(n(o/e,r/t,o,r),o<e&&r<t){let e=i+r*a+o,t=o+1===a?e+1-a:e+1;this.face(e,t,t+a,e+a)}}box(e,t,n,r,i,a,o,s=0,c=0){let l=y(c),u=b(c),d=[0,1,2,3,4,5,6,7].map(o=>{let s=r*((o&1)-.5),c=i*((o>>1&1)-.5);return[e+u*s-l*c,t+l*s+u*c,n+a*((o>>2)-.5)]});for(let[e,t,n,r]of[[0,2,3,1],[4,5,7,6],[2,6,7,3],[0,1,5,4],[0,4,6,2],[1,3,7,5]])this.quad(d[e],d[t],d[n],d[r],o,s)}profile(e,t,n,r,i,a=0,o=12,s=1){this.grid(o,r.length-1,(o,c,l,u)=>{let[d,f,p=0,m=1]=r[u],h=o*v;this.v(e+p+y(h)*d,t+f,n+b(h)*d*s,m===1?i:M(i,m),a)},!0)}ball(e,t,n,r,i,a,o,s=0,c=10,l=6){this.grid(c,l,(c,l)=>{let u=c*v,d=(l-.5)*_,f=b(d);this.v(e+y(u)*f*r,t+y(d)*i,n+b(u)*f*a,o,s)},!0)}rod(e,t,n,r,i=0,a=7,o=n){let s=E(...e),c=E(...t),l=c.clone().sub(s).normalize(),u=E().crossVectors(l,x(l.x)<.8?E(1,0,0):E(0,1,0)).normalize(),d=E().crossVectors(l,u),f=this.p.length/3;for(let e=0;e<a;e++){let t=f+e*2,l=f+(e+1)%a*2,p=u.clone().multiplyScalar(b(v*e/a)).addScaledVector(d,y(v*e/a));this.v(...s.clone().addScaledVector(p,n).toArray(),r,i),this.v(...c.clone().addScaledVector(p,o).toArray(),r,i),this.face(t,l,l+1,t+1),e>0&&e<a-1&&(this.face(f,l,t),this.face(f+1,t+1,l+1))}}line(e,t,n,r=0,i=6){for(let a=1;a<e.length;a++)this.rod(e[a-1],e[a],t,n,r,i)}finish(e){let t=new u;return t.setIndex(this.i),t.setAttribute(`position`,new s(this.p,3)),t.setAttribute(`paint`,new s(this.c,4)),t.computeVertexNormals(),this.i=[],this.p=[],this.c=[],new g(t,e)}};function I(e,t,n,r,i,a,o,s,c=!1,l=1){let{random:u,glows:d,windows:f,chimneys:p,pools:m}=t,h=1.52,g=2.03,S=1.85*l,C=1.36,w=g+S,T=M(s,.47),E=6500643,D=0xffe4bf,k=Math.abs(n)<.66;e.within(n,r,i,a,o,()=>{let t=(t,n,r,i,a=0xff9e42,s=.55)=>d.push([e.locate(t,n,r),i*o,a,s]);e.box(0,g*.5-.17,0,h*2,2.3699999999999997,C*2,T);for(let t of[-1,1])e.face(e.v(-1.52,g,C*t,T),e.v(h,g,C*t,T),e.v(0,w,C*t,T));let r=c?25:9;for(let t=0;t<r;t++){let n=-1.52+(t+.5)*2*h/r,i=g+(1-x(n)/h)*S,a=M(s,.79+u()*.293),o=2*h/r-.006;e.grid(1,c?8:2,(t,r)=>{let s=r*(i+.21)-.19,c=.41+.64*Math.sin(r*3.14159),l=1-Math.min(1,Math.hypot(Math.abs(n)-.93,s-1.06)),u=N(M(a,c),0xff813c,l*l*.28);e.v(n+o*(t-.5),s,1.374,u,7)})}e.box(0,1.9399999999999997,0,3.12,.13,2.77,E);for(let t of[-1,1])e.box(t*1.48,g*.5,0,.115,g,2.79,T);function i(n,r,i,a,s,l=0,d=D){e.within(n,r,i,l,1,()=>{if(e.box(0,0,0,a+.15,s+.15,.09,T),e.box(0,0,.044,a+.073,s+.08,.08,d),e.box(0,0,.09,a,s,.026,0xff9c2a,2),e.box(0,0,.11,a*.88,s*.9,.025,u()>.45?0xffc274:0xffdc89,2),e.box(0,0,.132,.033,s,.031,E),e.box(0,s*.13,.132,a,.032,.031,E),k&&s>.66)for(let t of[-1,1])e.box(t*.267*a,-.136*s,.139,.012,.699*s,.011,E),e.box(t*.194*a,.286*s,.139,.018,.469*s,.013,E,0,-t*.829);c&&(e.box(-a*.412,0,.127,a*.094,s*.94,.012,0xe9893c,2),e.box(a*.412,0,.127,a*.094,s*.94,.012,0xe9893c,2),e.box(0,-s*.55,.1,a+.17,.065,.21,E),a>.44&&e.ball(0,-s*.55+.041,.185,a*.69,.063,.091,P,1,9,4),a>.44&&e.ball(0,s*.55+.021,.105,a*.67,.08,.066,P,1,10,4)),t(0,0,.218,a*4.32,0xff8c28,.856),f.push(e.locate(0,0,.15)),m.push([e.locate(0,0,.8),1.93*o,.492])})}for(let t of[-1,1]){i(t*.93,1.01,C,.63,.81);for(let e of[-1,1])i(t*h,1.01,e*.71,.56,.71,t*_/2);if(c)for(let n of[-1,1]){let r=t*.93+n*.45;e.box(r,1.01,1.407,.157,.86,.06,E),e.box(r,1.01,1.443,.112,.69,.024,T);for(let t=0;t<6;t++)e.box(r,.713+t*.12,1.461,.125,.024,.024,E)}}if(k||!c&&n>0){let n=g+S*.312;e.rod([0,n,C],[0,n,1.4580000000000002],.439,D,0,28),e.rod([0,n,1.459],[0,n,1.4740000000000002],.382,0xae5433,3,28),e.rod([0,n,1.4740000000000002],[0,n,1.4860000000000002],.346,0xffc270,2,28);for(let t=0;t<8;t++){let r=t*v/8,i=.338*y(r),a=.338*b(r);e.rod([0,n,1.492],[i,n+a,1.492],.012,E,0,5),e.ball(i*.747,n+a*.747,1.5030000000000001,.032,.032,.019,0xfffaaf,2,5,3)}e.rod([0,n,1.504],[0,n,1.5170000000000001],.157,0xd8905a,3,8),e.rod([0,n,1.5170000000000001],[0,n,1.5290000000000001],.133,0xfff6cb,2,8),t(0,n,1.5990000000000002,2.71,0xffb637,.83),f.push(e.locate(0,n,1.5050000000000001))}else i(0,g+S*.293,C,.5,.637);if(k){for(let n of[-1,1]){for(let r=0;r<14;r++){let i=r/13,a=i*1.431*n,o=1.9639999999999997-.25*y(i*_);e.ball(a,o,1.493,.101,.079,.08,r%2==0?2310188:1920044,0,6,4),e.ball(a,o-.014,1.57,.041,.041,.041,r%2==0?0xad1521:0xffca75,r%2==0?3:2,7,4),r%2!=0&&t(a,o,1.584,.51,0xffb14b,.679)}e.box(n*.116,1.9479999999999997,1.6230000000000002,.238,.138,.084,0xbb1020,0,n*.353),e.box(n*.063,1.8599999999999999,1.6230000000000002,.063,.25,.061,0xc01420,0,n*.367)}e.ball(0,1.9359999999999997,1.653,.081,.081,.069,0xf7bb6e,3)}e.box(0,.71,1.4000000000000001,.89,1.73,.08,E),e.box(0,.71,1.455,.72,1.59,.09,1586733);for(let t of[-1,1])e.box(t*.414,.72,1.451,.073,1.74,.09,D),e.box(t*.163,.44,1.497,.247,.497,.06,2313278);if(i(0,1.144,1.479,.43,.44,0,E),e.box(0,1.63,1.57,.97,.129,.52,E),e.ball(0,1.702,1.5950000000000002,.581,.094,.304,P,1),e.box(0,.024,1.52,1.021,.265,.58,E),e.ball(.251,.78,1.57,.05,.05,.046,0xc48f48,3),c){for(let t=0;t<17;t++){let n=t/17*v;e.ball(.199*y(n),.93+.199*b(n),1.651,.07,.056,.045,t%5==2?0xb20403:1785893,0,6,3)}for(let t of[-1,1])e.box(t*.061,1.158,1.706,.124,.09,.052,0xbb150a,0,t*.4);for(let n=-3;n<=3;n++){let r=n/7;e.ball(r,1.56,1.8370000000000002,.025,.025,.025,0xffd386,2,6,3),t(r,1.56,1.8530000000000002,.277,0xff9631,.51)}}let a=1.77,l=S/h,A=Math.atan(l),j=a*l;for(let n of[-1,1]){let r=Math.hypot(a,j)+.09,i=w-j*.5;e.box(n*a*.5,i,0,r,.165,3.43,4793634,0,-n*A),e.box(n*a*.5,i,1.747,r,.17,.079,D,0,-n*A);let o=c?19:8;e.grid(o,o,(t,r)=>{let i=t*1.861,a=(r-.5)*3.6290000000000004,o=.106*y(t*4+r*8.7)+.028*b(t*11-r*9);e.v(n*i,w+.27-l*i+o,a,M(P,1-.19*r+.018*y(t*26)*b(r*16)),1)}),e.grid(o,c?6:3,(t,r)=>{let i=t*1.861,a=.044*y(t*22.75)+.018*b(t*75),o=w+.27-l*i+.106*y(t*4+8.7)+.028*b(t*11-9),s=(r-.5)*_;e.v(n*i,O(o-.168+a,o,.5+.5*y(s)),1.8110000000000002+.099*b(s),M(P,.548+.379*r),1)});for(let r=0;r<o;r++){let i=(r+.3)/o,a=i*1.861,s=w+.27-l*a+.106*y(i*4+8.7)+.028*b(i*11-9);c&&u()>.59&&e.rod([n*a,s-.111,1.85],[n*a,s-.198-u()*.207,1.85],.026,0xcbdcf0,1,6,.002),c&&(e.ball(n*a,s-.194,1.819,.029,.029,.029,0xffcd66,2,5,3),t(n*a,s-.194,1.868,.484,0xffb552,.745),e.ball(n*1.85,w-j+.16,(i-.5)*3.6,.11,.15+u()*.045,.245,P,1,6,3))}}e.ball(0,w+.27,0,.17,.137,1.8170000000000002,P,1,9,5);let F=w+.198+.116*b(n*4.59),I=n>0?.84:-.84;if(e.box(I,F-.824,-.38,.31,1.65,.391,9516846),c)for(let t=0;t<10;t++){let n=F-.12-t*.13;e.box(I,n,-.38,.314,.014,.395,6566186),e.box(I+.075*(t%2==0?1:-1),n+.065,-.38,.016,.127,.395,6566186)}e.box(I,F,-.38,.394,.16,.475,E),e.ball(I,F+.095,-.38,.237,.094,.311,P,1,8,4),p.push(e.locate(I,F+.13,-.38))})}function L(e,t,n,r,i,a,o){let s;for(let c=0;c<=a;c++){let l=c/a,u=O(t,r,l),d=O(n,i,l),f=o(u,d);if(e.box(u,f+.22,d,.085,.657,.085,6566945),e.ball(u,f+.554,d,.073,.045,.07,P,1,6,4),s)for(let t of[.155,.394]){let[n,r,i]=s;e.rod([n,r+t,i],[u,f+t,d],.034,8341544,0,5),e.rod([n,r+t+.032,i],[u,f+t+.032,d],.023,P,1,5)}s=[u,f,d]}}function R(e,t,n,r,i,a,o=1){let s=2695719,c=0xb77a46;e.within(n,r,i,.04,o,()=>{e.profile(0,0,0,[[.127,-.11],[.115,.22],[.091,.29],[.077,.31],[.065,.481],[.047,.5],[.033,1.563],[.092,1.65],[.13,1.71]],s,3);for(let[t,n]of[[.096,.293],[.084,.467],[.078,1.562],[.1,1.664]])e.profile(0,0,0,[[t,n],[t,n+.026]],c,3);e.box(0,1.704,0,.328,.083,.328,s,3);for(let t of[-1,1])for(let n of[-1,1])e.rod([t*.119,1.724,n*.119],[t*.171,2.118,n*.171],.018,s,3,5);e.box(0,1.922,0,.237,.385,.238,a?0xffcb7a:8483434,a?2:4);let n=e.locate(0,1.925,.16);t.glows.push([n,1.84*o,0xff9837,.91,+!a],[n,.716*o,0xffdc79,.855,+!a]),a&&t.pools.push([n,2,.69]),e.box(0,2.136,0,.419,.044,.413,s,3),e.box(0,2.112,0,.399,.024,.399,c,3),e.within(0,2.14,0,_*.25,1,()=>{e.profile(0,0,0,[[.308,0],[.067,.174]],s,3,4),e.profile(0,0,0,[[.328,.005],[.33,.049],[.093,.207],[.005,.219]],P,1,4)}),e.ball(0,2.382,0,.041,.072,.041,c,3);for(let t of[-1,1])e.box(t*.098,1.479,.054,.182,.077,.1,0xb90818,0,t*.38),e.box(t*.065,1.372,.069,.054,.199,.027,0xbe1022,0,t*.314);e.ball(0,1.484,.066,.058,.063,.061,0xde952e,3)})}var z=e=>.445*y(.695*e+.984)+.185,B=(e,t)=>{let n=x(e-z(t)),r=y(t*1.59+e)*.44+y(t*.93-e*1.72)*.38+y(t*1.13+e*2.3)*.12;return .009*S(C(0,-t-6),2)+.064*y(t*.87)+k(.38,2.9,n)*(.25+r*.19)+Math.exp(-9*(n-1.267)**2)*(.114+r*.077)+k(4,17,n)*(1.8+r*.88)+.04*y(e+t*.44)};function V(e,t,n,r,i,a,o=1,s=!1){let{random:c,glows:l,pools:u,shadows:d}=t,f=B(n,r);d.push([n,r,a*1.13,.72]),e.within(n,f,r,c()*v,1,()=>{e.rod([0,-.286,0],[0,i*.87,0],a*.092,4206375,0,6,.018);let t=o===0?6:o===1?10:13;for(let n=0;n<t;n++){let r=n/t,l=Math.floor(O(o===2?13:o===1?10:6,4,r)),u=O(.73,1.1,r),d=a*(1-r*.94),f=i*(.231+r*.766);i*(.126+r*.832);let p=i*(.123-r*.088);for(let t=0;t<l;t++){let r=v*t/l+n*2.37+c()*.157,m=d*(.761+c()*.417),h=(c()-.5)*.217,g=d*_/l*(1.161+c()*.41),S=M(s?1786669:1652279,.69+c()*.62),C=M(P,(.56+c()*.374)*u),w=c()>(s?.24:.079),T=f+i*(c()-.5)*.064,E=p*(.744+c()*.454);function D(t){let n=o===2?4:2,i=o===2?5:o===1?3:2;e.grid(n,i,(n,i)=>{let o=(n-.5)*2,s=i*(t?.965:1),l=.776+.224*y(_*i),u=Math.sqrt(1.013-i*i*i),d=o*g*l*u*(t?.88:1)*(.79+c()*.42),f=s*m*(1-.21*o*o)+(.049*c()-.024)*a,p=r+h*i,v=y(p)*f+b(p)*d,w=b(p)*f-y(p)*d,D=(1-o*o)*l*u*g*(t?.38:.24),k=T-E*(1.244*i+.023*i*i-.124*y(i*_*2.065))+D+g*(t?.187:-.019)-.235*g*x(o)*i+g*.068*(c()-.5),A=t?M(C,O(.502,1.14,Math.sqrt(i))*(1-.36*o*o)):S;e.v(v,k,w,A,+!!t)})}if(D(!1),w&&D(!0),o>0){let t=o===2?8:4;for(let n=0;n<t;n++){let t=.304+c()*.653,i=n%2==0?-1:1,a=r+h*t,o=g*(.361+c()*.54)*i,s=T-E*(1.213*t-.091*y(t*_*2.065))-.165*g,l=y(a)*m*t+b(a)*o,u=b(a)*m*t-y(a)*o,d=y(a)*.35*g+b(a)*.269*g*i,f=b(a)*.35*g-y(a)*.269*g*i,p=s-(.121+c()*.47)*g,v=M(S,1.42+c()*.67);e.face(e.v(l-d*.492,s+.142*g,u-f*.492,v),e.v(l+d,p,u+f,v),e.v(l-.182*g*b(a)*i,s-.22*g,u+.182*g*y(a)*i,v)),e.face(e.v(l-d*.13,s,u-f*.13,v),e.v(l+d*.435,p-.147*g,u+f*.435,S),e.v(l-.305*g*b(a)*i,s-.136*g,u+.305*g*y(a)*i,S))}}if(s&&(t+n)%2==0){let t=r+h,n=m*.931,i=T-E*1.35+.01,a=.056+c()*.056,o=y(t)*n,s=b(t)*n;e.ball(o,i,s,a,a,a,c()>.45?0xb50917:0xffc358,3,8,5),e.rod([o,i+.05,s],[o,i+.24,s],.007,0xcc9048,3,4)}}}if(s){let t;for(let n=0;n<=245;n++){let r=n/245,o=r*v*9.5,s=a*(.973-.939*r),u=s*y(o),d=s*b(o),f=i*(.096+.889*r)+.075*y(o*3);t&&e.rod(t,[u,f,d],.007,0xc59851,3,3),t=[u,f,d];let p=e.locate(u,f,d),m=n%3==0,h=m?0xffbb4a:c()>.38?0xffae3b:0xff4a2f;l.push([p,.725,h,.73,m?0:2],[p,.168,0xfffbc3,1.4,m?0:2])}e.grid(4,244,(t,n)=>{let r=v*5.89*n+1.733,o=y(r*1.765)*.114,s=(t-.5)*.114,c=r*1.37,l=a*(1.074-1.002*n)+s*y(c),u=i*(.104+.859*n)+o+s*b(c),d=t===0||t===1?0xffefb9:0xeaa638;e.v(l*y(r),u,l*b(r),d,8)}),u.push([E(n,f,r),a*1.9,.968])}})}function H(e,t,n=0xffda68,r=5){for(let i=0;i<r*2;i++){let a=e=>{let n=_*e/r,i=e%2==0?t:t*.42;return[y(n)*i,b(n)*i,0]};for(let r of[-1,1]){let o=M(n,i%2==0?1.7:.92);e.face(e.v(...a(i),o,3),e.v(...a(i+1),o,3),e.v(0,0,t*.275*r,o,3))}}}function U(e,t,n,r,i,a,o,s=!0){e.within(t,n,r,0,i,()=>{e.box(0,.325,0,1,.65,1,a),e.box(0,.325,0,.164,.661,1.015,o,3),e.box(0,.325,0,1.015,.661,.164,o,3),s&&W(e,.65,a,o)})}function W(e,t,n,r){e.box(0,t,0,1.049,.14,1.049,n),e.box(0,t,0,.168,.151,1.058,r,3),e.box(0,t,0,1.058,.151,.168,r,3),function(e,t,n,r){e.within(0,t,0,0,n,()=>{for(let t of[-1,1]){let n=[];for(let e=0;e<=11;e++){let r=e/11*v;n.push([t*(.157-.152*b(r)),.059+.082*y(r)-.052*b(r),.047*y(r)])}e.line(n,.033,r,3),e.box(t*.156,.038,.08,.311,.023,.109,r,3,-t*.097)}e.ball(0,.067,.028,.08,.057,.061,r,3)})}(e,t+.08,1,r)}function G(e,t,n,r,a,o,c=!0,d=1){let f=new u;f.setAttribute(`position`,new s(n,3));for(let[e,t,n]of r)f.setAttribute(e,new s(t,n));let p=new l({transparent:!0,depthWrite:!1,uniforms:t,blending:c?2:1,vertexShader:`
      uniform float clock, lamp, tree, finale, caught, opened, shake, resolution, aspect, progress, star;
      varying float opacity;
      ${a}
    `,fragmentShader:`
      varying float opacity;
      ${o}
    `}),m=new i(f,p);return m.renderOrder=d,m.frustumCulled=!1,e.add(m),m}var ee={lamp:0,snow:.3,tree:.56,gift:.78};function K(){let i=new f,a=new r(42,1,.07,160),s={lamp:E(-1.07,1.923+B(-1.07,-.58),-.44),snow:E(-.231,1.926,-3.911),tree:E(2.351,2.732,-5.162),crown:E(2.724,5.79+B(2.724,-6.065),-6.065),gift:E(-1.111,.321+B(-1.111,-9),-9),star:E()},S={random:function(e){return()=>(e=Math.imul(1664525,e)+0x3c6ef35f>>>0)/4294967296}(26781),glows:[],spots:s,shadows:[],windows:[],pools:[],chimneys:[]},A={feet:{value:new e}};for(let e of[`clock`,`shake`,`opened`,`caught`,`progress`,`star`,`lamp`,`tree`,`finale`,`aspect`,`resolution`])A[e]={value:0};let j=function(e){return new l({uniforms:e,side:2,vertexShader:`
      attribute vec4 paint;
      varying vec4 pigment;
      varying vec3 pos,N;
      varying float depth;
      void main(){
        vec4 w=modelMatrix*vec4(position,1.);
        pos=w.xyz;
        vec4 v=viewMatrix*w;
        depth=-v.z;
        N=mat3(modelMatrix)*normal;
        pigment=paint;
        gl_Position=projectionMatrix*v;
      }
    `,fragmentShader:`
      varying vec4 pigment;
      varying vec3 pos,N;
      varying float depth;
      uniform float clock, lamp, tree, finale, progress;
      uniform vec4 feet;
      float hash(vec2 p){
        vec3 p3=fract(p.xyx*.1031);
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
      void main(){
        vec3 V=normalize(cameraPosition-pos);
        vec3 n=normalize(N);
        if(dot(n,V)<0.) n=-n;
        vec3 L=normalize(vec3(-.44,.62,.4)), rimLight=normalize(vec3(.78,.5,-.3));
        float diffuse=clamp(dot(L,n),0.,1.);
        float rim=clamp(dot(rimLight,n),0.,1.);
        float hemi=n.y*.5+.5;
        vec3 amb=mix(vec3(.18,.14,.19),vec3(.36,.4,.64),hemi);
        vec3 c=pigment.rgb;
        float k=pigment.w;
        float grain=hash(gl_FragCoord.xy);
        float filaments=sin(pos.x*171.+pos.z*62.+sin(pos.y*4.+pos.z*3.)*.79);
        
        vec3 col=c*(amb+vec3(.57,.43,.39)*diffuse+vec3(.57,.33,.18)*rim);
        col*=vec3(.815,.759,.904)*(.918+.104*grain+.024*filaments);
        if(k>.5 && k<1.5){
          col=c*(amb+vec3(.54,.44,.39)*diffuse+vec3(.3,.18,.1)*rim);
          col*=vec3(.577,.61,.747)*(.934+.115*grain);
          col+=vec3(.067,.049,.036)*pow(1.-abs(dot(n,V)),2.);
          col+=.45*smoothstep(.993,.999,grain)*diffuse*max(0.,1.-depth*.058);
        } else if(k>1.5 && k<2.5){
          col=c*(.94+.051*sin(clock*3.+pos.x*.6)+.64*finale);
        } else if(k>2.5 && k<3.5){
          col+=vec3(1.,.87,.72)*pow(max(0.,dot(normalize(L+V),n)),32.)*1.7;
          col+=vec3(1.,.58,.25)*pow(max(0.,dot(normalize(rimLight+V),n)),32.)*2.;
          col+=c*pow(1.-max(0.,dot(n,V)),3.)*.7;
        } else if(k>3.5 && k<4.5){
          col=mix(col*.32+vec3(.026,.027,.052)*(.68+.322*sin(clock*3.63)),vec3(1.,.71,.31)*1.5,lamp);
        } else if(k>4.5 && k<5.5){
          col*=.5+1.3*tree;
        } else if(k>7.5 && k<8.5){
          if(pos.y>tree*6.64)discard;
          col=c*(.46+1.28*diffuse+1.24*rim+.35*sin(pos.y*17.2+clock*2.49));
          col+=vec3(.751,.425,.039)*pow(max(0.,dot(normalize(L+V),n)),17.);
        } else if(k>5.5 && k<6.5){
          float d=dot(n,normalize(vec3(.52,.361,-.681)));
          float dust=hash(floor(pos.xz*167.));
          col=c*(.627+.238*d+.108*grain+.099*dust);
          col+=vec3(.94,.726,.505)*smoothstep(.989,.999,dust)*max(0.,1.-depth*.117)*.845;
          vec2 delta=pos.xz-feet.xy;
          vec2 runner=pos.xz-feet.zw;
          runner=mat2(.938,-.346,.346,.938)*runner;
          float boot=1.-smoothstep(0.,.512,length(delta*vec2(.967,1.469)));
          float sled=1.-smoothstep(.097,.694,length(runner*vec2(1.46,.87)));
          col*=1.-.476*boot-.579*sled;
          vec2 parcel=pos.xz-vec2(-1.111,-9.);
          parcel=abs(mat2(.974,-.228,.228,.974)*parcel);
          col*=.369+.631*smoothstep(.37,.725,max(parcel.x,parcel.y));
          // A line of alternating footprints lengthens as she walks.
          if (delta.y>.026){
            float stride=.304;
            float i=floor(pos.z/stride+.5);
            float phase=i*stride*.695+.984;
            float s=mod(i,2.)*2.-1.;
            vec2 q=vec2(pos.x-.445*sin(phase)-.185-s*.106, pos.z-i*stride);
            q.x-=q.y*(.31*cos(phase)-.17*s);
            float inset=length(q*vec2(18.61,9.29));
            col*=1.-.295*(1.-smoothstep(.526,1.112,inset));
            col+=vec3(.069,.062,.084)*(1.-smoothstep(.814,1.502,inset))*smoothstep(.53,1.056,inset);
          }
        } else if(k>6.5 && k<7.5){
          float wood=sin(pos.x*121.+pos.z*176.+1.29*sin(pos.y*4.+pos.x*1.76)+2.254*sin(pos.x*25.));
          float varnish=.916+.058*wood+.096*filaments;
          col*=varnish;
        }
        vec3 lantern=pos-vec3(-1.07,1.91,-.58);
        float reach=max(0.,1.-length(lantern)*.3);
        col+=vec3(1.,.476,.125)*lamp*reach*reach*(.071+c)*1.64;
        vec3 lightPos=vec3(-.08,1.33,-11.92);
        float nearHouse=1.-smoothstep(.47,2.63,distance(pos,lightPos));
        float christmas=1.-smoothstep(.238,2.581,distance(pos,vec3(2.724,1.937,-6.065)));
        col+=vec3(1.,.368,.091)*(nearHouse*.29+christmas*(.267+.254*tree))*(.07+c);
        float pool=1.-smoothstep(.091,2.305,distance(pos,vec3(2.19,1.476,-2.31)));
        col+=vec3(1.,.365,.063)*pool*pool*(.049+c)*1.53;
        col+=vec3(.712,.323,.119)*nearHouse*smoothstep(.816,.891,progress);
        col+=vec3(.025,.02,.03)*pow(1.-abs(dot(n,V)),3.);
        
        float haze=1.-exp(-pow(max(0.,depth-3.)*.026,1.74));
        vec3 fog=mix(vec3(.185,.145,.231),vec3(.071,.095,.184),smoothstep(0.,.5,-V.y));
        col=mix(col,fog,haze);
        col=col/(1.+.24*col);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }
    `})}(A);{let e=new g(new o(110,32,24),new l({side:1,depthWrite:!1,uniforms:A,vertexShader:`
      varying vec3 dir;
      void main(){dir=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
    `,fragmentShader:`
      varying vec3 dir;
      uniform float clock, finale;
      float hash(vec2 p){
        vec3 p3=fract(p.xyx*.1031);
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec3 d=normalize(dir);
        float t=smoothstep(-.09,.455,d.y);
        vec3 col=mix(vec3(.422,.225,.217),vec3(.069,.089,.208),smoothstep(-.075,.208,d.y));
        col=mix(col,vec3(.011,.018,.068),t);
        vec2 p=d.xy*vec2(3.,12.)+vec2(clock*.002,0.);
        float cloud=.5*noise(p)+.25*noise(2.3*p)+.166*noise(5.1*p)+.083*noise(11.*p);
        col+=vec3(.122,.058,.062)*(1.-.69*t)*smoothstep(.376,.883,cloud);
        col*=1.-.27*finale;
        vec2 v=d.xy*129.,id=floor(v);
        float h=hash(id);
        if(h>.934){
          float r=length(fract(v)-.5);
          col+=vec3(.83,.749,.655)*(.68+.26*sin(clock*2.+h*626.))*(1.-smoothstep(.0,.193,r))*smoothstep(.035,.267,d.y);
        }
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }
    `}));i.add(e)}let P=function(e,n){let r=new F,i=new d,a=new t,o=new c;function s(){let e=r.finish(n);e.geometry.computeBoundingBox(),e.geometry.boundingBox.expandByScalar(.051),e.frustumCulled=!1,i.add(e)}i.userData.cull=e=>{a.setFromProjectionMatrix(o.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));for(let e of i.children)e.visible=a.intersectsBox(e.geometry.boundingBox)};let{random:l,shadows:u}=e;u.push([-1.111,-9,1.081,.837],[-1.07,-.58,.541,.839],[2.19,-2.31,.608,.83],[-1.689,-7.256,.65,.839],[1.446,-10.24,.59,.839]);let f=[[-3.47,-2.46,.278,1.034,9972260,!0],[4.923,-5.32,-.39,1.052,8402738,!0],[-4.08,-8.28,.439,1.221,8859683,!0],[4.426,-12.06,-.51,1.06,6370089,!0],[z(-11.64),-14.267,.019,1.396,9578275,!0],[-7.682,-13.22,.795,.994,0xa55531],[8.17,-11.55,-.391,1.1,9588785],[7.55,-19.84,-.182,1.126,9057830],[-5.39,-17.927,.22,.96,7808802],[-10,-19.91,.53,1.044,0xb35536],[3.3,-20.49,-.261,.921,0xae5636]];for(let[t,n,i,a,o,c]of f)u.push([t,n,a*2.849,.8]),I(r,e,t,B(t,n)-.16,n,i,a,o,c,c?.938+.176*y(t*3.03):.832),s();for(let t of[[-4.36,.029,5.942,1.654,2],[-2.568,1.174,1.657,.694,1],[4.043,.027,4.25,1.36,2],[3.568,-2.176,2.645,1.013,1],[-5.633,-4.018,6.681,1.962,1],[-2.338,-5.135,3.726,1.139,2],[-2.083,-5.923,2.03,.774,1],[2.724,-6.065,5.626,1.541,2,!0],[-2.483,-10.24,4.29,1.26,2],[2.177,-11.16,3.117,1.049,2],[2.659,-14.82,6.9,1.53,1],[-3.548,-13.955,6.625,1.767,1]])V(r,e,...t),s();for(let t=0;t<41;t++){let t=(l()-.5)*44,n=-16.234-l()*10,i=2.65+l()*5.294;V(r,e,t,n,i,i*.217,0)}s();for(let t of[-1,1]){for(let n=0;n<14;n++){let i=3.69+l()*5.237;V(r,e,t*(6.018+l()*8.652),3.108-n*1.36,i,i*.224,0)}s()}return L(r,-2.534,1.78,-1.285,-.611,6,B),L(r,2.931,.921,1.775,-3.59,6,B),L(r,-1.246,-3.879,-1.663,-7.774,6,B),L(r,1.946,-7.12,1.321,-10.65,6,B),R(r,e,-1.07,B(-1.07,-.58),-.58,!1),R(r,e,2.19,B(2.19,-2.31),-2.31,!0,.674),R(r,e,-1.689,B(-1.689,-7.256),-7.256,!0),R(r,e,1.446,B(1.446,-10.24),-10.24,!0),s(),function(e,t){let{random:n,shadows:r,pools:i}=t;e.grid(134,154,(t,a)=>{let o=(t-.5)*(10+56*(t-.5)**2),s=6-30*a,c=B(o,s),l=x(o-z(s)),u=N(0xcacde5,8690887,.412+k(.45,2.36,l)*.406),d=1,f=0;for(let[e,t,n,i]of r){let r=((e-o)**2+(t-s)**2)/n**2;r<1&&(d*=1-i*(1-r)**2)}for(let[e,t,n]of i){let r=((e.x-o)**2+(e.z-s)**2)/(t*t);r<1&&(f+=n*(1-r)**2)}let p=(l-.45)**2,m=1-Math.exp(-p*118)*.145,h=M(u,(.774+n()*.12)*m*d);f>0&&(h=N(h,M(0xffbd7a,1.34*d),w(.846,f*.915))),e.v(o,c+n()*.018-.007,s,h,6)}),e.grid(66,18,(t,n)=>{let r=(t-.5)*164,i=10-n*112;e.v(r,-4+k(0,27,x(r))*4+k(12,56,-i)*(6+1.5*y(r*.67)+y(r*.21)),i,0x9b98bb,1)})}(r,e),s(),i}(S,j);i.add(P);let K=function(e,t){let r=new F,i=0xcc0619,a=6688795,o=0xffefd6,s=4268315,c=new d;e.add(c),r.profile(0,0,0,[[.017,.358],[.253,.375],[.263,.405],[.241,.52],[.169,.827],[.161,.948],[.192,1],[.163,1.049],[.079,1.09]],i,0,24,.83),r.profile(0,0,0,[[.256,.388],[.264,.41],[.261,.43]],a,0,24,.844),r.ball(0,1.157,0,.151,.161,.143,0xeab89c),r.ball(0,1.184,.04,.16,.177,.139,s,0,16,10);for(let e=-4;e<=4;e++)r.ball(.034*e,1.106,.074+.058*b(.314*e),.039,.085,.044,M(s,1.02+e*.079),0,7,4);r.profile(0,0,0,[[.172,.843],[.214,.904],[.218,.929],[.164,1.026],[.104,1.092]],a,0,18,1.19),r.profile(0,0,0,[[.183,.874],[.218,.938],[.197,1.002],[.126,1.052]],i,0,20,1.186),r.profile(0,0,0,[[.134,.974],[.197,1.019],[.206,1.067],[.184,1.099],[.088,1.108]],o,1,21,1.118),r.profile(0,0,0,[[.168,1.203],[.177,1.289],[.165,1.362,-.008],[.116,1.416,-.034],[.019,1.454,-.088]],i,0,21),r.profile(0,0,0,[[.172,1.212],[.181,1.221],[.182,1.269],[.168,1.286]],a,0,18),r.ball(-.104,1.465,.037,.065,.067,.063,o,1),r.box(0,.807,0,.35,.033,.28,a),r.box(0,.814,.144,.074,.043,.023,0xcea655,3);for(let e of[-1,1]){r.rod([e*.143,.976,.011],[e*.214,.797,.023],.075,i,0,10,.069);let t=[e*.258,.669,e===-1?.154:-.014];r.rod([e*.214,.808,.023],t,.072,i,0,10,.062),r.ball(...t,.065,.047,.065,o,1),r.ball(t[0],t[1]-.043,t[2],.052,.063,.062,s)}let l=r.finish(t);c.add(l);let f=[];for(let e of[-1,1]){let n=new F;n.rod([0,.03,0],[0,-.301,0],.063,4334891,0,10,.045),n.profile(0,0,0,[[.046,-.409],[.06,-.387],[.053,-.336],[.067,-.227],[.065,-.194]],4535349),n.ball(0,-.204,0,.071,.033,.069,o,1),n.ball(0,-.394,-.033,.067,.05,.108,3088158);let r=n.finish(t);r.position.set(.086*e,.451,0),f.push(r),c.add(r)}let p=new F;p.box(0,-.16,0,.095,.313,.02,o,1);for(let e=0;e<6;e++)p.box((e-2.5)*.016,-.342,0,.011,.054,.01,o,1);let g=p.finish(t);g.position.set(.128,1.065,.172),c.add(g),r=new F;for(let e of[-1,1]){let t=.205*e;r.line([[t,.034,.366],[t,.034,-.361],[t,.069,-.487],[t,.156,-.521],[t,.207,-.485]],.027,0xb78242,3);for(let e of[-.286,.258])r.rod([t,.043,e],[t,.202,e],.024,0x9e4a21)}for(let e=-2;e<=2;e++)r.box(e*.107,.202,0,.089,.043,.78,0x9e4a21);U(r,0,.228,.087,.314,0xb31624,0xffd589),U(r,.009,.23,-.206,.202,3496e3,0xebbd68);let v=r.finish(t);e.add(v);let x=new u;x.setAttribute(`position`,new h(new Float32Array(51),3));let S=new m(x,new n({color:5580057}));return S.frustumCulled=!1,e.add(S),(e,n,r,i)=>{let a=z(e),o=B(a,e),s=i*12.6;c.position.set(a,o,e),c.rotation.y=.237*b(e*.7+1.15)+.052*y(s)*r,l.position.y=r*.04*Math.abs(y(s))+.005*y(n*2.165),l.rotation.z=.018*y(s)*r,g.rotation.z=.58+.139*y(n*2.67),g.rotation.x=-.38+.115*b(n*1.93),f[0].rotation.x=.543*y(s)*r,f[1].rotation.x=-.543*y(s)*r;let u=z(e+.778)-.693,d=e+1.413,p=B(u,d);v.position.set(u,p+.032,d),v.rotation.y=-.354+.034*y(s*.5)*r;let m=(B(u,d+.24)-B(u,d-.24))/.48;v.rotation.x=-m-.033,v.rotation.z=(B(u+.24,d)-B(u-.24,d))/.48,t.uniforms.feet.value.set(a,e,u,d);let h=c.localToWorld(E(-.258,.62,.154)),S=v.localToWorld(E(0,.201,-.36)),C=x.attributes.position;for(let e=0;e<=16;e++){let t=e/16,n=h.clone().lerp(S,t);C.setXYZ(e,n.x,n.y-.059*y(_*t),n.z)}C.needsUpdate=!0}}(i,j),te=function(e,t,n){let{glows:r,spots:i}=t,a=new F;H(a,.337,0xffcf53);let o=a.finish(n);o.position.copy(i.crown),r.push([i.crown,2.137,0xffcf5b,.927,6],[i.crown,.423,0xfffbbe,1.4,6]),a=new F;let s=0xd9faff;for(let e=0;e<6;e++){let t=v*e/6,n=(e,n)=>[e*b(t)+n*y(t),n*b(t)-e*y(t),0];a.rod(n(0,0),n(0,.428),.015,s,3);for(let e of[-1,1])a.rod(n(0,.189),n(e*.122,.313),.012,s,3),a.rod(n(0,.294),n(e*.074,.368),.012,s,3),a.rod(n(0,.085),n(e*.083,.143),.01,s,3);a.ball(...n(0,.428),.024,.024,.024,s,3,6,4)}let c=a.finish(n);r.push([i.snow,1.634,7527679,.729,3],[i.snow,.425,0xe4ffff,.98,3]),a=new F,U(a,0,0,0,1,0xc10d27,0xffd284,!1);let l=a.finish(n);l.position.copy(i.gift).add(E(0,-.32,0)),l.rotation.y=.23,l.scale.setScalar(.836),e.add(l),a=new F,W(a,0,0xc10d27,0xffd284);let u=a.finish(n);l.add(u),a=new F,H(a,.285,0xffe09a);let d=a.finish(n);l.add(d);let f=l.position.clone().add(E(0,.768,0));return r.push([f,2.699,0xffab37,1.18,4],[f,.706,0xfff9ae,.854,4]),e.add(o,c),(e,t,n,r,a)=>{let s=k(.526,1,a);o.scale.setScalar(.278+.722*s),o.position.y=i.crown.y-.205*(1-s),o.rotation.z=(1-s)*2.51,o.rotation.y=.306*y(e*1.93),u.position.set(-.463*n,.651+n*.841,-.252*n),u.rotation.z=n*.859,u.rotation.x=-.365*n,d.position.y=.561+n*.848,f.copy(l.position).add(E(0,.834*d.position.y,.087)),d.rotation.y=e*2.6,d.scale.setScalar(n),c.position.copy(i.snow),c.position.y+=.083*y(e*2.021),c.rotation.z=e*.353+r*2.644,c.rotation.y=.456*y(e*1.376),c.scale.setScalar(k(.115,.271,t)*(1-r))}}(i,S,j),ne=function(e,t,n){let{random:r,glows:i,spots:a,chimneys:o}=t;i.push([a.star,.612,0xffde8e,.7,5],[a.star,.118,0xfff8db,1.34,5]),i.push([a.lamp,2.556,0xff8f2b,.69,1],[a.lamp,.946,0xffd983,.779,1]);let s=[],c=[],l=[];for(let[e,t,n,a,o=0]of i)s.push(...e.toArray()),c.push(t,a,o,r()),l.push(...new p(n).toArray());let u=G(e,n,s,[[`params`,c,4],[`coloration`,l,3]],`
    attribute vec4 params;
    attribute vec3 coloration;
    varying vec3 tint;
    varying float rays;
    void main(){
      vec4 v=modelViewMatrix*vec4(position,1.);
      float k=params.z;
      float t=1.;
      if(k==1.)t=lamp;
      if(k==2.)t=smoothstep(params.w*.71,params.w*.71+.289,tree);
      if(k==3.)t=smoothstep(.115,.27,progress)*(1.-caught);
      if(k==4.)t=opened;
      if(k==5.)t=(1.-smoothstep(0.,.297,star))*(1.-smoothstep(.404,.54,progress));
      if(k==6.)t=smoothstep(.486,.968,tree);
      tint=coloration;
      rays=k==5. ? 1. : 0.;
      opacity=params.y*t*(.911+.089*sin(clock*2.42+params.w*181.))*(1.-smoothstep(19.,39.,-v.z));
      gl_Position=projectionMatrix*v;
      gl_PointSize=clamp(params.x*resolution/max(.1,-v.z),1.,420.);
    }
  `,`
    varying vec3 tint;
    varying float rays;
    void main(){
      vec2 p=gl_PointCoord*2.-1.;float r=length(p);
      float bloom=pow(max(0.,1.-r),3.)*.836+.164*exp(-r*r*125.);
      if(rays>0.)bloom+=.8*(1.-smoothstep(.0,.053,min(abs(p.x),abs(p.y))))*(1.-smoothstep(.08,1.,r));
      gl_FragColor=vec4(tint,bloom*opacity);
      #include <colorspace_fragment>
    }
  `);s=[],c=[];for(let e of o)for(let t=0;t<7;t++)s.push(...e.toArray()),c.push((t+r()*.63)/7,r(),r());G(e,n,s,[[`params`,c,3]],`
    attribute vec3 params;
    void main(){
      float f=fract(clock*.169+params.x);
      vec3 p=position+vec3(f*f*1.38+.094*f*sin(clock*2.31+params.y*11.),f*2.176,0.);
      vec4 v=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*v;
      gl_PointSize=clamp((.31+f*1.277)*resolution/max(.1,-v.z),1.,252.);
      opacity=.29*(1.-f)*smoothstep(.0,.14,f);
    }
  `,`
    void main(){
      float d=length(gl_PointCoord*2.-1.);
      gl_FragColor=vec4(.94,.891,.931,opacity*(1.-smoothstep(.13,.943,d)));
    }
  `,!1,0),s=[],c=[];for(let e=0;e<3580;e++)s.push((r()-.5)*17,r()*12,-15+r()*22),c.push(r(),r(),r(),r());G(e,n,s,[[`params`,c,4]],`
    attribute vec4 params;
    varying float focus;
    void main(){
      float t=clock*(.372+params.z*.532);
      vec3 p=position;
      p.y=mod(p.y-t+shake*(1.+params.w)*1.86,12.)-.7;
      p.x+=.31*sin(t*1.47+params.y*64.)+.14*cos(t*.47+params.z*29.);
      p.x+=shake*2.6*sin(params.z*65.+t*2.8);
      p.z+=.22*cos(t*.93+params.w*47.);
      vec4 v=modelViewMatrix*vec4(p,1.);
      float d=-v.z;
      float size=(.018+.046*params.w*params.w)*resolution/max(.1,d);
      gl_Position=projectionMatrix*v;
      focus=smoothstep(1.,4.,d);
      gl_PointSize=clamp(size*(2.-focus),1.31,39.);
      opacity=(.49+params.x*.46)*smoothstep(.63,3.,d)*(1.-smoothstep(15.,29.,d))*(.834+.166*sin(t*4.59+params.w*89.));
    }
  `,`
    varying float focus;
    void main(){
      float r=length(gl_PointCoord*2.-1.);
      gl_FragColor=vec4(1.,.98,.972,opacity*(1.-smoothstep(.245*focus,1.,r)));
    }
  `,!1,2),s=[],c=[];for(let e=0;e<264;e++){let t=e>=168;s.push(...(t?a.snow:a.star).toArray()),c.push(+!!t,t?e%6/6:e/168,r(),r())}let d=G(e,n,s,[[`params`,c,4]],`
    attribute vec4 params;
    varying vec3 color;
    void main(){
      float size=1.;
      if(params.x==0.){
        float t=clamp(star-params.y*.361,0.,1.);
        vec2 path=vec2(.452-1.732*t,.685+.141*sin(t*4.99)-.43*t);
        path+=vec2(params.z-.5,params.w-.5)*params.y*.061;
        gl_Position=vec4(path,-.586,1.);
        opacity=smoothstep(.001,.026,t)*(1.-smoothstep(.449,1.,star))*(1.-params.y);
        color=vec3(1.,.633+.328*params.w,.29+.246*params.z);
        size=(.0041+.012*params.z)*(1.-params.y*.63);
      }else{
        float a=params.y*6.28318+caught*1.635+params.z*.237;
        float r=.077+caught*(.266+params.w*1.145);
        vec3 p=position+vec3(sin(a)*r,cos(a)*r-caught*caught*.412,caught*params.z);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        color=vec3(.54,.866,1.);
        opacity=smoothstep(.001,.138,caught)*(1.-smoothstep(.463,.999,caught));
        size=.007+.014*params.z;
      }
      gl_PointSize=clamp(resolution*size,1.5,22.);
    }
  `,`
    varying vec3 color;
    void main(){
      float r=length(gl_PointCoord*2.-1.);
      gl_FragColor=vec4(color,opacity*(1.-smoothstep(.04,.996,r)));
      #include <colorspace_fragment>
    }
  `,!0,3),f=u.geometry.attributes.position;return()=>{d.visible=n.star.value>0&&n.star.value<1||n.caught.value>0&&n.caught.value<1;for(let e=0;e<i.length;e++)i[e][4]>=3&&f.setXYZ(e,...i[e][0].toArray());f.needsUpdate=!0}}(i,S,A),re=function(e,t,n){let r;function i(){r&&(e.remove(r),r.geometry.dispose(),r.material.dispose());let i=document.createElement(`canvas`);i.width=780,i.height=415;let a=i.getContext(`2d`,{willReadFrequently:!0});a.textAlign=`center`,a.font=`378px Hand, serif`,a.fillStyle=`white`,a.fillText(`平安`,390,326);let o=a.getImageData(0,0,780,415).data,s=[],c=[],{windows:l,random:u}=t;for(let e=0;e<415;e+=6)for(let t=0;t<780;t+=6){let n=t+u()*3,r=e+u()*3;r>=414||n>=779||o[(Math.round(r)*780+Math.round(n))*4+3]<146||(s.push(...l[Math.floor(u()*l.length)].toArray()),c.push((n-390)/390,(202-r)/390,u(),u()))}r=G(e,n,s,[[`params`,c,4]],`
      attribute vec4 params;
      varying vec3 warmth;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        vec4 clip=projectionMatrix*v;
        vec2 from=clamp(clip.xy/max(.1,clip.w),vec2(-1.,-.96),vec2(1.,.61));
        float t=smoothstep(.052+.34*params.z,.636+.35*params.z,finale);
        float h=min(.643,.852*aspect);
        vec2 target=params.xy*vec2(h/aspect,h)+vec2(0.,.323);
        vec2 curve=vec2(sin(params.w*41.+clock*2.39)*.108,.154)*sin(t*3.14159);
        gl_Position=vec4(mix(from,target,t)+curve,-.85,1.);
        float illum=.61+.39*sin(params.w*216.+clock*4.61);
        gl_PointSize=clamp(resolution*h*.029,4.,19.)*(.86+.36*illum);
        opacity=smoothstep(.0,.186,t)*(.43+.48*illum);
        warmth=mix(vec3(1.,.169,.029),vec3(1.,.758,.269),params.w);
      }
    `,`
      varying vec3 warmth;
      void main(){
        float r=length(gl_PointCoord*2.-1.);
        float aura=pow(max(0.,1.-r),3.)+.705*(1.-smoothstep(.04,.26,r));
        gl_FragColor=vec4(warmth,opacity*aura);
        #include <colorspace_fragment>
      }
    `,!0,4),r.visible=!1}return document.fonts?document.fonts.load(`378px Hand`,`平安`).then(i).catch(i):i(),e=>{r&&(r.visible=e)}}(i,S,A),ie=typeof matchMedia<`u`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,q=0,J=0,Y=0,X=0,Z=0,Q=0,$={},ae=E(),oe={lamp:`lamp`,tree:`tree`,gift:`opened`,snow:`caught`,star:`star`};function se(e=1){Z=w(2.07,Z+C(.03,e))}function ce(e){return oe[e]?($[e]===void 0&&($[e]=[Y,performance.now()]),(e===`snow`||e===`star`)&&se(e===`star`?1.617:1.119),e):null}function le(e){if(!s[e]||e===`star`&&(X>.49||$.star!==void 0))return null;let t=s[e].clone().project(a);return t.z>1||t.z<-1?null:{x:t.x,y:t.y}}return{scene:i,camera:a,update:function(e){let{dt:t=.016,yaw:n=0,pitch:r=0,aspect:i=1.12}=e;Q=e.enter??0,X=e.progress??0,Y=e.time??0;let o=k(1.26,.53,i),c=X,l=1-k(.02,.99,Q),u=k(.865,1,c),d=k(.01,.296,c)*(1-k(.301,.557,c)),f=k(.304,.56,c)*(1-k(.56,.778,c)),p=k(.57,.786,c)*(1-k(.8,.973,c)),m=w(11.646,c*11.24+k(.78,.91,c)*1.33),h=-m,g=z(h),v=B(g,h),b=x(J-m)/C(.001,t);q=O(q,D(b*1.653),1-Math.exp(-t*10.1)),J=m;let S=C(1,.447/i)*(5.826+o*.384+f*(2.768-o*.547)+u*2.948),T=O(g-.117+.083*y(Y*.52)+f*.382-p*.536+d*.793,.082,l),E=O(v+2.128+.571*f+u*3.959,3.77,l),j=O(h+S+p*.461,10.411,l);a.position.set(T-n*O(1.741,5.48,l),E+r*O(1.053,3.74,l),j),a.fov=O(49.883+o*5.667+f*1.695,42,l),a.aspect=i,a.updateProjectionMatrix();let M=O(-.217+f*1.824-p*.315+u*.069,0,l),N=O(v+1.298+.074*o+f*(1.407-.159*o)-p*.221+u*5.849,2.016,l);ae.set(M,N,O(h-.55,-1.669,l)),a.lookAt(ae),a.updateMatrixWorld(),P.userData.cull(a),s.star.set(.452,.685,0).unproject(a).sub(a.position).normalize().multiplyScalar(3.88).add(a.position),c>=.985&&$.finale===void 0&&($.finale=[Y,performance.now()]),c<.98&&delete $.finale;let F=(e,t)=>{let n=$[e];if(!n)return 0;let r=C(Y-n[0],(performance.now()-n[1])*.001);return k(0,ie?t*.205:t,r)};Z*=Math.exp(-t*1.89);let I={clock:Y,lamp:F(`lamp`,.47),tree:F(`tree`,1.39),caught:F(`snow`,.698),opened:F(`gift`,.94),star:F(`star`,1.672),finale:F(`finale`,3.25),shake:Z,aspect:i,progress:X,resolution:(e.height||window.innerHeight*w(devicePixelRatio,1.65))*.5/Math.tan(_/360*a.fov)};for(let[e,t]of Object.entries(I))A[e].value=t;K(h,Y,q,m),te(Y,X,I.opened,I.caught,I.tree),ne(),re(I.finale>0)},interact:function(e,t){for(let[n,r]of Object.entries({...ee,star:-1})){if(n!==`star`&&x(r-X)>.053)continue;let i=le(n);if(!i)continue;let o=(e-i.x)*a.aspect,s=t-i.y,[c,l]=n===`tree`?[.472,.832]:n===`lamp`?[.172,.364]:n===`gift`?[.269,.274]:n===`star`?[.107,.107]:[.229,.229];if(T(o/c,s/l)<1)return ce(n)}return null},shake:se,reset:function(){$={},Z=0,J=0,q=0},hotspot:le,activate:ce}}export{K as createVillage};