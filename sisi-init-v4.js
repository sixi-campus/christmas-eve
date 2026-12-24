(()=>{var wf=Object.defineProperty;var pu=(e,t,i)=>()=>{if(i)throw i[0];try{return e&&(t=e(e=0)),t}catch(r){throw i=[r],r}};var Af=(e,t)=>{for(var i in t)wf(e,i,{get:t[i],enumerable:!0})};var _u={};Af(_u,{createVillage:()=>Df});function ns(e){return typeof e=="number"?(Xo.has(e)||Xo.set(e,new Xe(e).toArray()),Xo.get(e)):e}function Pf(e,t,i,r,a,n,s,o,l=!1,c=1){let{random:u,glows:d,windows:p,chimneys:f,pools:h}=t,m=1.52,y=2.03,_=1.85*c,x=1.36,g=y+_,v=Zt(o,.47),b=6500643,M=16770239,R=Math.abs(i)<.66;e.within(i,r,a,n,s,()=>{let T=(A,B,Z,W,U=16752194,q=.55)=>d.push([e.locate(A,B,Z),W*s,U,q]);e.box(0,y*.5-.17,0,m*2,2.3699999999999997,x*2,v);for(let A of[-1,1])e.face(e.v(-1.52,y,x*A,v),e.v(m,y,x*A,v),e.v(0,g,x*A,v));let C=l?25:9;for(let A=0;A<C;A++){let B=-1.52+(A+.5)*2*m/C,Z=y+(1-yr(B)/m)*_,W=Zt(o,.79+u()*.293),U=2*m/C-.006;e.grid(1,l?8:2,(q,Y)=>{let Q=Y*(Z+.21)-.19,te=.41+.64*Math.sin(Y*3.14159),re=1-Math.min(1,Math.hypot(Math.abs(B)-.93,Q-1.06)),J=Yo(Zt(W,te),16744764,re*re*.28);e.v(B+U*(q-.5),Q,1.374,J,7)})}e.box(0,1.9399999999999997,0,3.12,.13,2.77,b);for(let A of[-1,1])e.box(A*1.48,y*.5,0,.115,y,2.79,v);function D(A,B,Z,W,U,q=0,Y=M){e.within(A,B,Z,q,1,()=>{if(e.box(0,0,0,W+.15,U+.15,.09,v),e.box(0,0,.044,W+.073,U+.08,.08,Y),e.box(0,0,.09,W,U,.026,16751658,2),e.box(0,0,.11,W*.88,U*.9,.025,u()>.45?16761460:16768137,2),e.box(0,0,.132,.033,U,.031,b),e.box(0,U*.13,.132,W,.032,.031,b),R&&U>.66)for(let Q of[-1,1])e.box(Q*.267*W,-.136*U,.139,.012,.699*U,.011,b),e.box(Q*.194*W,.286*U,.139,.018,.469*U,.013,b,0,-Q*.829);l&&(e.box(-W*.412,0,.127,W*.094,U*.94,.012,15305020,2),e.box(W*.412,0,.127,W*.094,U*.94,.012,15305020,2),e.box(0,-U*.55,.1,W+.17,.065,.21,b),W>.44&&e.ball(0,-U*.55+.041,.185,W*.69,.063,.091,yi,1,9,4),W>.44&&e.ball(0,U*.55+.021,.105,W*.67,.08,.066,yi,1,10,4)),T(0,0,.218,W*4.32,16747560,.856),p.push(e.locate(0,0,.15)),h.push([e.locate(0,0,.8),1.93*s,.492])})}for(let A of[-1,1]){D(A*.93,1.01,x,.63,.81);for(let B of[-1,1])D(A*m,1.01,B*.71,.56,.71,A*ni/2);if(l)for(let B of[-1,1]){let Z=A*.93+B*.45;e.box(Z,1.01,1.407,.157,.86,.06,b),e.box(Z,1.01,1.443,.112,.69,.024,v);for(let W=0;W<6;W++)e.box(Z,.713+W*.12,1.461,.125,.024,.024,b)}}if(R||!l&&i>0){let A=y+_*.312;e.rod([0,A,x],[0,A,1.4580000000000002],.439,M,0,28),e.rod([0,A,1.459],[0,A,1.4740000000000002],.382,11424819,3,28),e.rod([0,A,1.4740000000000002],[0,A,1.4860000000000002],.346,16761456,2,28);for(let B=0;B<8;B++){let Z=B*Si/8,W=.338*be(Z),U=.338*Ye(Z);e.rod([0,A,1.492],[W,A+U,1.492],.012,b,0,5),e.ball(W*.747,A+U*.747,1.5030000000000001,.032,.032,.019,16775855,2,5,3)}e.rod([0,A,1.504],[0,A,1.5170000000000001],.157,14192730,3,8),e.rod([0,A,1.5170000000000001],[0,A,1.5290000000000001],.133,16774859,2,8),T(0,A,1.5990000000000002,2.71,16758327,.83),p.push(e.locate(0,A,1.5050000000000001))}else D(0,y+_*.293,x,.5,.637);if(R){for(let A of[-1,1]){for(let B=0;B<14;B++){let Z=B/13,W=Z*1.431*A,U=1.9639999999999997-.25*be(Z*ni);e.ball(W,U,1.493,.101,.079,.08,B%2==0?2310188:1920044,0,6,4),e.ball(W,U-.014,1.57,.041,.041,.041,B%2==0?11343137:16763509,B%2==0?3:2,7,4),B%2!=0&&T(W,U,1.584,.51,16757067,.679)}e.box(A*.116,1.9479999999999997,1.6230000000000002,.238,.138,.084,12259360,0,A*.353),e.box(A*.063,1.8599999999999999,1.6230000000000002,.063,.25,.061,12588064,0,A*.367)}e.ball(0,1.9359999999999997,1.653,.081,.081,.069,16235374,3)}e.box(0,.71,1.4000000000000001,.89,1.73,.08,b),e.box(0,.71,1.455,.72,1.59,.09,1586733);for(let A of[-1,1])e.box(A*.414,.72,1.451,.073,1.74,.09,M),e.box(A*.163,.44,1.497,.247,.497,.06,2313278);if(D(0,1.144,1.479,.43,.44,0,b),e.box(0,1.63,1.57,.97,.129,.52,b),e.ball(0,1.702,1.5950000000000002,.581,.094,.304,yi,1),e.box(0,.024,1.52,1.021,.265,.58,b),e.ball(.251,.78,1.57,.05,.05,.046,12881736,3),l){for(let A=0;A<17;A++){let B=A/17*Si;e.ball(.199*be(B),.93+.199*Ye(B),1.651,.07,.056,.045,A%5==2?11666435:1785893,0,6,3)}for(let A of[-1,1])e.box(A*.061,1.158,1.706,.124,.09,.052,12260618,0,A*.4);for(let A=-3;A<=3;A++){let B=A/7;e.ball(B,1.56,1.8370000000000002,.025,.025,.025,16765830,2,6,3),T(B,1.56,1.8530000000000002,.277,16750129,.51)}}let L=1.77,z=_/m,k=Math.atan(z),H=L*z;for(let A of[-1,1]){let B=Math.hypot(L,H)+.09,Z=g-H*.5;e.box(A*L*.5,Z,0,B,.165,3.43,4793634,0,-A*k),e.box(A*L*.5,Z,1.747,B,.17,.079,M,0,-A*k);let W=l?19:8;e.grid(W,W,(U,q)=>{let Y=U*1.861,Q=(q-.5)*3.6290000000000004,te=.106*be(U*4+q*8.7)+.028*Ye(U*11-q*9);e.v(A*Y,g+.27-z*Y+te,Q,Zt(yi,1-.19*q+.018*be(U*26)*Ye(q*16)),1)}),e.grid(W,l?6:3,(U,q)=>{let Y=U*1.861,Q=.044*be(U*22.75)+.018*Ye(U*75),te=g+.27-z*Y+.106*be(U*4+8.7)+.028*Ye(U*11-9),re=(q-.5)*ni;e.v(A*Y,Ut(te-.168+Q,te,.5+.5*be(re)),1.8110000000000002+.099*Ye(re),Zt(yi,.548+.379*q),1)});for(let U=0;U<W;U++){let q=(U+.3)/W,Y=q*1.861,Q=g+.27-z*Y+.106*be(q*4+8.7)+.028*Ye(q*11-9);l&&u()>.59&&e.rod([A*Y,Q-.111,1.85],[A*Y,Q-.198-u()*.207,1.85],.026,13360368,1,6,.002),l&&(e.ball(A*Y,Q-.194,1.819,.029,.029,.029,16764262,2,5,3),T(A*Y,Q-.194,1.868,.484,16758098,.745),e.ball(A*1.85,g-H+.16,(q-.5)*3.6,.11,.15+u()*.045,.245,yi,1,6,3))}}e.ball(0,g+.27,0,.17,.137,1.8170000000000002,yi,1,9,5);let F=g+.198+.116*Ye(i*4.59),O=i>0?.84:-.84;if(e.box(O,F-.824,-.38,.31,1.65,.391,9516846),l)for(let A=0;A<10;A++){let B=F-.12-A*.13;e.box(O,B,-.38,.314,.014,.395,6566186),e.box(O+.075*(A%2==0?1:-1),B+.065,-.38,.016,.127,.395,6566186)}e.box(O,F,-.38,.394,.16,.475,b),e.ball(O,F+.095,-.38,.237,.094,.311,yi,1,8,4),f.push(e.locate(O,F+.13,-.38))})}function rs(e,t,i,r,a,n,s){let o;for(let l=0;l<=n;l++){let c=l/n,u=Ut(t,r,c),d=Ut(i,a,c),p=s(u,d);if(e.box(u,p+.22,d,.085,.657,.085,6566945),e.ball(u,p+.554,d,.073,.045,.07,yi,1,6,4),o)for(let f of[.155,.394]){let[h,m,y]=o;e.rod([h,m+f,y],[u,p+f,d],.034,8341544,0,5),e.rod([h,m+f+.032,y],[u,p+f+.032,d],.023,yi,1,5)}o=[u,p,d]}}function as(e,t,i,r,a,n,s=1){let o=2695719,l=12024390;e.within(i,r,a,.04,s,()=>{e.profile(0,0,0,[[.127,-.11],[.115,.22],[.091,.29],[.077,.31],[.065,.481],[.047,.5],[.033,1.563],[.092,1.65],[.13,1.71]],o,3);for(let[u,d]of[[.096,.293],[.084,.467],[.078,1.562],[.1,1.664]])e.profile(0,0,0,[[u,d],[u,d+.026]],l,3);e.box(0,1.704,0,.328,.083,.328,o,3);for(let u of[-1,1])for(let d of[-1,1])e.rod([u*.119,1.724,d*.119],[u*.171,2.118,d*.171],.018,o,3,5);e.box(0,1.922,0,.237,.385,.238,n?16763770:8483434,n?2:4);let c=e.locate(0,1.925,.16);t.glows.push([c,1.84*s,16750647,.91,+!n],[c,.716*s,16768121,.855,+!n]),n&&t.pools.push([c,2,.69]),e.box(0,2.136,0,.419,.044,.413,o,3),e.box(0,2.112,0,.399,.024,.399,l,3),e.within(0,2.14,0,ni*.25,1,()=>{e.profile(0,0,0,[[.308,0],[.067,.174]],o,3,4),e.profile(0,0,0,[[.328,.005],[.33,.049],[.093,.207],[.005,.219]],yi,1,4)}),e.ball(0,2.382,0,.041,.072,.041,l,3);for(let u of[-1,1])e.box(u*.098,1.479,.054,.182,.077,.1,12126232,0,u*.38),e.box(u*.065,1.372,.069,.054,.199,.027,12455970,0,u*.314);e.ball(0,1.484,.066,.058,.063,.061,14587182,3)})}function jo(e,t,i,r,a,n,s=1,o=!1){let{random:l,glows:c,pools:u,shadows:d}=t,p=yt(i,r);d.push([i,r,n*1.13,.72]),e.within(i,p,r,l()*Si,1,()=>{e.rod([0,-.286,0],[0,a*.87,0],n*.092,4206375,0,6,.018);let f=s===0?6:s===1?10:13;for(let h=0;h<f;h++){let m=h/f,y=Math.floor(Ut(s===2?13:s===1?10:6,4,m)),_=Ut(.73,1.1,m),x=n*(1-m*.94),g=a*(.231+m*.766);a*(.126+m*.832);let v=a*(.123-m*.088);for(let b=0;b<y;b++){let F=function(O){let A=s===2?4:2,B=s===2?5:s===1?3:2;e.grid(A,B,(Z,W)=>{let U=(Z-.5)*2,q=W*(O?.965:1),Y=.776+.224*be(ni*W),Q=Math.sqrt(1.013-W*W*W),te=U*C*Y*Q*(O?.88:1)*(.79+l()*.42),re=q*R*(1-.21*U*U)+(.049*l()-.024)*n,J=M+T*W,ee=be(J)*re+Ye(J)*te,le=Ye(J)*re-be(J)*te,ue=(1-U*U)*Y*Q*C*(O?.38:.24),ge=k-H*(1.244*W+.023*W*W-.124*be(W*ni*2.065))+ue+C*(O?.187:-.019)-.235*C*yr(U)*W+C*.068*(l()-.5),ye=O?Zt(L,Ut(.502,1.14,Math.sqrt(W))*(1-.36*U*U)):D;e.v(ee,ge,le,ye,+!!O)})},M=Si*b/y+h*2.37+l()*.157,R=x*(.761+l()*.417),T=(l()-.5)*.217,C=x*ni/y*(1.161+l()*.41),D=Zt(o?1786669:1652279,.69+l()*.62),L=Zt(yi,(.56+l()*.374)*_),z=l()>(o?.24:.079),k=g+a*(l()-.5)*.064,H=v*(.744+l()*.454);if(F(!1),z&&F(!0),s>0){let O=s===2?8:4;for(let A=0;A<O;A++){let B=.304+l()*.653,Z=A%2==0?-1:1,W=M+T*B,U=C*(.361+l()*.54)*Z,q=k-H*(1.213*B-.091*be(B*ni*2.065))-.165*C,Y=be(W)*R*B+Ye(W)*U,Q=Ye(W)*R*B-be(W)*U,te=be(W)*.35*C+Ye(W)*.269*C*Z,re=Ye(W)*.35*C-be(W)*.269*C*Z,J=q-(.121+l()*.47)*C,ee=Zt(D,1.42+l()*.67);e.face(e.v(Y-te*.492,q+.142*C,Q-re*.492,ee),e.v(Y+te,J,Q+re,ee),e.v(Y-.182*C*Ye(W)*Z,q-.22*C,Q+.182*C*be(W)*Z,ee)),e.face(e.v(Y-te*.13,q,Q-re*.13,ee),e.v(Y+te*.435,J-.147*C,Q+re*.435,D),e.v(Y-.305*C*Ye(W)*Z,q-.136*C,Q+.305*C*be(W)*Z,D))}}if(o&&(b+h)%2==0){let O=M+T,A=R*.931,B=k-H*1.35+.01,Z=.056+l()*.056,W=be(O)*A,U=Ye(O)*A;e.ball(W,B,U,Z,Z,Z,l()>.45?11864343:16761688,3,8,5),e.rod([W,B+.05,U],[W,B+.24,U],.007,13406280,3,4)}}}if(o){let h;for(let m=0;m<=245;m++){let y=m/245,_=y*Si*9.5,x=n*(.973-.939*y),g=x*be(_),v=x*Ye(_),b=a*(.096+.889*y)+.075*be(_*3);h&&e.rod(h,[g,b,v],.007,12949585,3,3),h=[g,b,v];let M=e.locate(g,b,v),R=m%3==0,T=R?16759626:l()>.38?16756283:16730671;c.push([M,.725,T,.73,R?0:2],[M,.168,16776131,1.4,R?0:2])}e.grid(4,244,(m,y)=>{let _=Si*5.89*y+1.733,x=be(_*1.765)*.114,g=(m-.5)*.114,v=_*1.37,b=n*(1.074-1.002*y)+g*be(v),M=a*(.104+.859*y)+x+g*Ye(v),R=m===0||m===1?16773049:15377976;e.v(b*be(_),M,b*Ye(_),R,8)}),u.push([St(i,p,r),n*1.9,.968])}})}function fu(e,t,i=16767592,r=5){for(let a=0;a<r*2;a++){let n=s=>{let o=ni*s/r,l=s%2==0?t:t*.42;return[be(o)*l,Ye(o)*l,0]};for(let s of[-1,1]){let o=Zt(i,a%2==0?1.7:.92);e.face(e.v(...n(a),o,3),e.v(...n(a+1),o,3),e.v(0,0,t*.275*s,o,3))}}}function qo(e,t,i,r,a,n,s,o=!0){e.within(t,i,r,0,a,()=>{e.box(0,.325,0,1,.65,1,n),e.box(0,.325,0,.164,.661,1.015,s,3),e.box(0,.325,0,1.015,.661,.164,s,3),o&&gu(e,.65,n,s)})}function gu(e,t,i,r){e.box(0,t,0,1.049,.14,1.049,i),e.box(0,t,0,.168,.151,1.058,r,3),e.box(0,t,0,1.058,.151,.168,r,3),(function(a,n,s,o){a.within(0,n,0,0,s,()=>{for(let l of[-1,1]){let c=[];for(let u=0;u<=11;u++){let d=u/11*Si;c.push([l*(.157-.152*Ye(d)),.059+.082*be(d)-.052*Ye(d),.047*be(d)])}a.line(c,.033,o,3),a.box(l*.156,.038,.08,.311,.023,.109,o,3,-l*.097)}a.ball(0,.067,.028,.08,.057,.061,o,3)})})(e,t+.08,1,r)}function hn(e,t,i,r,a,n,s=!0,o=1){let l=new Ht;l.setAttribute("position",new bt(i,3));for(let[d,p,f]of r)l.setAttribute(d,new bt(p,f));let c=new qt({transparent:!0,depthWrite:!1,uniforms:t,blending:s?2:1,vertexShader:`
      uniform float clock, lamp, tree, finale, caught, opened, shake, resolution, aspect, progress, star;
      varying float opacity;
      ${a}
    `,fragmentShader:`
      varying float opacity;
      ${n}
    `}),u=new Zo(l,c);return u.renderOrder=o,u.frustumCulled=!1,e.add(u),u}function Df(){let e=new ss,t=new Ti(42,1,.07,160),i={lamp:St(-1.07,1.923+yt(-1.07,-.58),-.44),snow:St(-.231,1.926,-3.911),tree:St(2.351,2.732,-5.162),crown:St(2.724,5.79+yt(2.724,-6.065),-6.065),gift:St(-1.111,.321+yt(-1.111,-9),-9),star:St()},r={random:(function(T){return()=>(T=Math.imul(1664525,T)+1013904223>>>0)/4294967296})(26781),glows:[],spots:i,shadows:[],windows:[],pools:[],chimneys:[]},a={feet:{value:new lt}};for(let T of["clock","shake","opened","caught","progress","star","lamp","tree","finale","aspect","resolution"])a[T]={value:0};let n=(function(T){return new qt({uniforms:T,side:2,vertexShader:`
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
    `})})(a);{let T=new si(new Mu(110,32,24),new qt({side:1,depthWrite:!1,uniforms:a,vertexShader:`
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
    `}));e.add(T)}let s=(function(T,C){let D=new zi,L=new tr,z=new xa,k=new nt;function H(){let B=D.finish(C);B.geometry.computeBoundingBox(),B.geometry.boundingBox.expandByScalar(.051),B.frustumCulled=!1,L.add(B)}L.userData.cull=B=>{z.setFromProjectionMatrix(k.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse));for(let Z of L.children)Z.visible=z.intersectsBox(Z.geometry.boundingBox)};let{random:F,shadows:O}=T;O.push([-1.111,-9,1.081,.837],[-1.07,-.58,.541,.839],[2.19,-2.31,.608,.83],[-1.689,-7.256,.65,.839],[1.446,-10.24,.59,.839]);let A=[[-3.47,-2.46,.278,1.034,9972260,!0],[4.923,-5.32,-.39,1.052,8402738,!0],[-4.08,-8.28,.439,1.221,8859683,!0],[4.426,-12.06,-.51,1.06,6370089,!0],[_a(-11.64),-14.267,.019,1.396,9578275,!0],[-7.682,-13.22,.795,.994,10835249],[8.17,-11.55,-.391,1.1,9588785],[7.55,-19.84,-.182,1.126,9057830],[-5.39,-17.927,.22,.96,7808802],[-10,-19.91,.53,1.044,11752758],[3.3,-20.49,-.261,.921,11425334]];for(let[B,Z,W,U,q,Y]of A)O.push([B,Z,U*2.849,.8]),Pf(D,T,B,yt(B,Z)-.16,Z,W,U,q,Y,Y?.938+.176*be(B*3.03):.832),H();for(let B of[[-4.36,.029,5.942,1.654,2],[-2.568,1.174,1.657,.694,1],[4.043,.027,4.25,1.36,2],[3.568,-2.176,2.645,1.013,1],[-5.633,-4.018,6.681,1.962,1],[-2.338,-5.135,3.726,1.139,2],[-2.083,-5.923,2.03,.774,1],[2.724,-6.065,5.626,1.541,2,!0],[-2.483,-10.24,4.29,1.26,2],[2.177,-11.16,3.117,1.049,2],[2.659,-14.82,6.9,1.53,1],[-3.548,-13.955,6.625,1.767,1]])jo(D,T,...B),H();for(let B=0;B<41;B++){let Z=(F()-.5)*44,W=-16.234-F()*10,U=2.65+F()*5.294;jo(D,T,Z,W,U,U*.217,0)}H();for(let B of[-1,1]){for(let Z=0;Z<14;Z++){let W=3.69+F()*5.237;jo(D,T,B*(6.018+F()*8.652),3.108-Z*1.36,W,W*.224,0)}H()}return rs(D,-2.534,1.78,-1.285,-.611,6,yt),rs(D,2.931,.921,1.775,-3.59,6,yt),rs(D,-1.246,-3.879,-1.663,-7.774,6,yt),rs(D,1.946,-7.12,1.321,-10.65,6,yt),as(D,T,-1.07,yt(-1.07,-.58),-.58,!1),as(D,T,2.19,yt(2.19,-2.31),-2.31,!0,.674),as(D,T,-1.689,yt(-1.689,-7.256),-7.256,!0),as(D,T,1.446,yt(1.446,-10.24),-10.24,!0),H(),(function(B,Z){let{random:W,shadows:U,pools:q}=Z;B.grid(134,154,(Y,Q)=>{let te=(Y-.5)*(10+56*(Y-.5)**2),re=6-30*Q,J=yt(te,re),ee=yr(te-_a(re)),le=Yo(13290981,8690887,.412+Lt(.45,2.36,ee)*.406),ue=1,ge=0;for(let[w,S,I,K]of U){let X=((w-te)**2+(S-re)**2)/I**2;X<1&&(ue*=1-K*(1-X)**2)}for(let[w,S,I]of q){let K=((w.x-te)**2+(w.z-re)**2)/(S*S);K<1&&(ge+=I*(1-K)**2)}let ye=(ee-.45)**2,V=1-Math.exp(-ye*118)*.145,oe=Zt(le,(.774+W()*.12)*V*ue);ge>0&&(oe=Yo(oe,Zt(16760186,1.34*ue),dn(.846,ge*.915))),B.v(te,J+W()*.018-.007,re,oe,6)}),B.grid(66,18,(Y,Q)=>{let te=(Y-.5)*164,re=10-Q*112;B.v(te,-4+Lt(0,27,yr(te))*4+Lt(12,56,-re)*(6+1.5*be(te*.67)+be(te*.21)),re,10197179,1)})})(D,T),H(),L})(r,n);e.add(s);let o=(function(T,C){let D=new zi,L=13370905,z=6688795,k=16773078,H=4268315,F=new tr;T.add(F),D.profile(0,0,0,[[.017,.358],[.253,.375],[.263,.405],[.241,.52],[.169,.827],[.161,.948],[.192,1],[.163,1.049],[.079,1.09]],L,0,24,.83),D.profile(0,0,0,[[.256,.388],[.264,.41],[.261,.43]],z,0,24,.844),D.ball(0,1.157,0,.151,.161,.143,15382684),D.ball(0,1.184,.04,.16,.177,.139,H,0,16,10);for(let Y=-4;Y<=4;Y++)D.ball(.034*Y,1.106,.074+.058*Ye(.314*Y),.039,.085,.044,Zt(H,1.02+Y*.079),0,7,4);D.profile(0,0,0,[[.172,.843],[.214,.904],[.218,.929],[.164,1.026],[.104,1.092]],z,0,18,1.19),D.profile(0,0,0,[[.183,.874],[.218,.938],[.197,1.002],[.126,1.052]],L,0,20,1.186),D.profile(0,0,0,[[.134,.974],[.197,1.019],[.206,1.067],[.184,1.099],[.088,1.108]],k,1,21,1.118),D.profile(0,0,0,[[.168,1.203],[.177,1.289],[.165,1.362,-.008],[.116,1.416,-.034],[.019,1.454,-.088]],L,0,21),D.profile(0,0,0,[[.172,1.212],[.181,1.221],[.182,1.269],[.168,1.286]],z,0,18),D.ball(-.104,1.465,.037,.065,.067,.063,k,1),D.box(0,.807,0,.35,.033,.28,z),D.box(0,.814,.144,.074,.043,.023,13542997,3);for(let Y of[-1,1]){D.rod([Y*.143,.976,.011],[Y*.214,.797,.023],.075,L,0,10,.069);let Q=[Y*.258,.669,Y===-1?.154:-.014];D.rod([Y*.214,.808,.023],Q,.072,L,0,10,.062),D.ball(...Q,.065,.047,.065,k,1),D.ball(Q[0],Q[1]-.043,Q[2],.052,.063,.062,H)}let O=D.finish(C);F.add(O);let A=[];for(let Y of[-1,1]){let Q=new zi;Q.rod([0,.03,0],[0,-.301,0],.063,4334891,0,10,.045),Q.profile(0,0,0,[[.046,-.409],[.06,-.387],[.053,-.336],[.067,-.227],[.065,-.194]],4535349),Q.ball(0,-.204,0,.071,.033,.069,k,1),Q.ball(0,-.394,-.033,.067,.05,.108,3088158);let te=Q.finish(C);te.position.set(.086*Y,.451,0),A.push(te),F.add(te)}let B=new zi;B.box(0,-.16,0,.095,.313,.02,k,1);for(let Y=0;Y<6;Y++)B.box((Y-2.5)*.016,-.342,0,.011,.054,.01,k,1);let Z=B.finish(C);Z.position.set(.128,1.065,.172),F.add(Z),D=new zi;for(let Y of[-1,1]){let Q=.205*Y;D.line([[Q,.034,.366],[Q,.034,-.361],[Q,.069,-.487],[Q,.156,-.521],[Q,.207,-.485]],.027,12026434,3);for(let te of[-.286,.258])D.rod([Q,.043,te],[Q,.202,te],.024,10373665)}for(let Y=-2;Y<=2;Y++)D.box(Y*.107,.202,0,.089,.043,.78,10373665);qo(D,0,.228,.087,.314,11736612,16766345),qo(D,.009,.23,-.206,.202,3496e3,15449448);let W=D.finish(C);T.add(W);let U=new Ht;U.setAttribute("position",new bi(new Float32Array(51),3));let q=new xu(U,new Ko({color:5580057}));return q.frustumCulled=!1,T.add(q),(Y,Q,te,re)=>{let J=_a(Y),ee=yt(J,Y),le=re*12.6;F.position.set(J,ee,Y),F.rotation.y=.237*Ye(Y*.7+1.15)+.052*be(le)*te,O.position.y=te*.04*Math.abs(be(le))+.005*be(Q*2.165),O.rotation.z=.018*be(le)*te,Z.rotation.z=.58+.139*be(Q*2.67),Z.rotation.x=-.38+.115*Ye(Q*1.93),A[0].rotation.x=.543*be(le)*te,A[1].rotation.x=-.543*be(le)*te;let ue=_a(Y+.778)-.693,ge=Y+1.413,ye=yt(ue,ge);W.position.set(ue,ye+.032,ge),W.rotation.y=-.354+.034*be(le*.5)*te;let V=(yt(ue,ge+.24)-yt(ue,ge-.24))/.48;W.rotation.x=-V-.033,W.rotation.z=(yt(ue+.24,ge)-yt(ue-.24,ge))/.48,C.uniforms.feet.value.set(J,Y,ue,ge);let oe=F.localToWorld(St(-.258,.62,.154)),w=W.localToWorld(St(0,.201,-.36)),S=U.attributes.position;for(let I=0;I<=16;I++){let K=I/16,X=oe.clone().lerp(w,K);S.setXYZ(I,X.x,X.y-.059*be(ni*K),X.z)}S.needsUpdate=!0}})(e,n),l=(function(T,C,D){let{glows:L,spots:z}=C,k=new zi;fu(k,.337,16764755);let H=k.finish(D);H.position.copy(z.crown),L.push([z.crown,2.137,16764763,.927,6],[z.crown,.423,16776126,1.4,6]),k=new zi;let F=14285567;for(let U=0;U<6;U++){let q=Si*U/6,Y=(Q,te)=>[Q*Ye(q)+te*be(q),te*Ye(q)-Q*be(q),0];k.rod(Y(0,0),Y(0,.428),.015,F,3);for(let Q of[-1,1])k.rod(Y(0,.189),Y(Q*.122,.313),.012,F,3),k.rod(Y(0,.294),Y(Q*.074,.368),.012,F,3),k.rod(Y(0,.085),Y(Q*.083,.143),.01,F,3);k.ball(...Y(0,.428),.024,.024,.024,F,3,6,4)}let O=k.finish(D);L.push([z.snow,1.634,7527679,.729,3],[z.snow,.425,15007743,.98,3]),k=new zi,qo(k,0,0,0,1,12651815,16765572,!1);let A=k.finish(D);A.position.copy(z.gift).add(St(0,-.32,0)),A.rotation.y=.23,A.scale.setScalar(.836),T.add(A),k=new zi,gu(k,0,12651815,16765572);let B=k.finish(D);A.add(B),k=new zi,fu(k,.285,16769178);let Z=k.finish(D);A.add(Z);let W=A.position.clone().add(St(0,.768,0));return L.push([W,2.699,16755511,1.18,4],[W,.706,16775598,.854,4]),T.add(H,O),(U,q,Y,Q,te)=>{let re=Lt(.526,1,te);H.scale.setScalar(.278+.722*re),H.position.y=z.crown.y-.205*(1-re),H.rotation.z=(1-re)*2.51,H.rotation.y=.306*be(U*1.93),B.position.set(-.463*Y,.651+Y*.841,-.252*Y),B.rotation.z=Y*.859,B.rotation.x=-.365*Y,Z.position.y=.561+Y*.848,W.copy(A.position).add(St(0,.834*Z.position.y,.087)),Z.rotation.y=U*2.6,Z.scale.setScalar(Y),O.position.copy(z.snow),O.position.y+=.083*be(U*2.021),O.rotation.z=U*.353+Q*2.644,O.rotation.y=.456*be(U*1.376),O.scale.setScalar(Lt(.115,.271,q)*(1-Q))}})(e,r,n),c=(function(T,C,D){let{random:L,glows:z,spots:k,chimneys:H}=C;z.push([k.star,.612,16768654,.7,5],[k.star,.118,16775387,1.34,5]),z.push([k.lamp,2.556,16748331,.69,1],[k.lamp,.946,16767363,.779,1]);let F=[],O=[],A=[];for(let[U,q,Y,Q,te=0]of z)F.push(...U.toArray()),O.push(q,Q,te,L()),A.push(...new Xe(Y).toArray());let B=hn(T,D,F,[["params",O,4],["coloration",A,3]],`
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
  `);F=[],O=[];for(let U of H)for(let q=0;q<7;q++)F.push(...U.toArray()),O.push((q+L()*.63)/7,L(),L());hn(T,D,F,[["params",O,3]],`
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
  `,!1,0),F=[],O=[];for(let U=0;U<3580;U++)F.push((L()-.5)*17,L()*12,-15+L()*22),O.push(L(),L(),L(),L());hn(T,D,F,[["params",O,4]],`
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
  `,!1,2),F=[],O=[];for(let U=0;U<264;U++){let q=U>=168;F.push(...(q?k.snow:k.star).toArray()),O.push(+!!q,q?U%6/6:U/168,L(),L())}let Z=hn(T,D,F,[["params",O,4]],`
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
  `,!0,3),W=B.geometry.attributes.position;return()=>{Z.visible=D.star.value>0&&D.star.value<1||D.caught.value>0&&D.caught.value<1;for(let U=0;U<z.length;U++)z[U][4]>=3&&W.setXYZ(U,...z[U][0].toArray());W.needsUpdate=!0}})(e,r,a),u=(function(T,C,D){let L;function z(){L&&(T.remove(L),L.geometry.dispose(),L.material.dispose());let k=document.createElement("canvas");k.width=780,k.height=415;let H=k.getContext("2d",{willReadFrequently:!0});H.textAlign="center",H.font="378px Hand, serif",H.fillStyle="white",H.fillText("\u5E73\u5B89",390,326);let F=H.getImageData(0,0,780,415).data,O=[],A=[],{windows:B,random:Z}=C;for(let W=0;W<415;W+=6)for(let U=0;U<780;U+=6){let q=U+Z()*3,Y=W+Z()*3;Y>=414||q>=779||F[(Math.round(Y)*780+Math.round(q))*4+3]<146||(O.push(...B[Math.floor(Z()*B.length)].toArray()),A.push((q-390)/390,(202-Y)/390,Z(),Z()))}L=hn(T,D,O,[["params",A,4]],`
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
    `,!0,4),L.visible=!1}return document.fonts?document.fonts.load("378px Hand","\u5E73\u5B89").then(z).catch(z):z(),k=>{L&&(L.visible=k)}})(e,r,a),d=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches,p=0,f=0,h=0,m=0,y=0,_=0,x={},g=St(),v={lamp:"lamp",tree:"tree",gift:"opened",snow:"caught",star:"star"};function b(T=1){y=dn(2.07,y+va(.03,T))}function M(T){return v[T]?(x[T]===void 0&&(x[T]=[h,performance.now()]),(T==="snow"||T==="star")&&b(T==="star"?1.617:1.119),T):null}function R(T){if(!i[T]||T==="star"&&(m>.49||x.star!==void 0))return null;let C=i[T].clone().project(t);return C.z>1||C.z<-1?null:{x:C.x,y:C.y}}return{scene:e,camera:t,update:function(T){var V,oe,w;let{dt:C=.016,yaw:D=0,pitch:L=0,aspect:z=1.12}=T;_=(V=T.enter)!=null?V:0,m=(oe=T.progress)!=null?oe:0,h=(w=T.time)!=null?w:0;let k=Lt(1.26,.53,z),H=m,F=1-Lt(.02,.99,_),O=Lt(.865,1,H),A=Lt(.01,.296,H)*(1-Lt(.301,.557,H)),B=Lt(.304,.56,H)*(1-Lt(.56,.778,H)),Z=Lt(.57,.786,H)*(1-Lt(.8,.973,H)),W=dn(11.646,H*11.24+Lt(.78,.91,H)*1.33),U=-W,q=_a(U),Y=yt(q,U),Q=yr(f-W)/va(.001,C);p=Ut(p,mu(Q*1.653),1-Math.exp(-C*10.1)),f=W;let te=va(1,.447/z)*(5.826+k*.384+B*(2.768-k*.547)+O*2.948),re=Ut(q-.117+.083*be(h*.52)+B*.382-Z*.536+A*.793,.082,F),J=Ut(Y+2.128+.571*B+O*3.959,3.77,F),ee=Ut(U+te+Z*.461,10.411,F);t.position.set(re-D*Ut(1.741,5.48,F),J+L*Ut(1.053,3.74,F),ee),t.fov=Ut(49.883+k*5.667+B*1.695,42,F),t.aspect=z,t.updateProjectionMatrix();let le=Ut(-.217+B*1.824-Z*.315+O*.069,0,F),ue=Ut(Y+1.298+.074*k+B*(1.407-.159*k)-Z*.221+O*5.849,2.016,F);g.set(le,ue,Ut(U-.55,-1.669,F)),t.lookAt(g),t.updateMatrixWorld(),s.userData.cull(t),i.star.set(.452,.685,0).unproject(t).sub(t.position).normalize().multiplyScalar(3.88).add(t.position),H>=.985&&x.finale===void 0&&(x.finale=[h,performance.now()]),H<.98&&delete x.finale;let ge=(S,I)=>{let K=x[S];if(!K)return 0;let X=va(h-K[0],(performance.now()-K[1])*.001);return Lt(0,d?I*.205:I,X)};y*=Math.exp(-C*1.89);let ye={clock:h,lamp:ge("lamp",.47),tree:ge("tree",1.39),caught:ge("snow",.698),opened:ge("gift",.94),star:ge("star",1.672),finale:ge("finale",3.25),shake:y,aspect:z,progress:m,resolution:(T.height||window.innerHeight*dn(devicePixelRatio,1.65))*.5/Math.tan(ni/360*t.fov)};for(let[S,I]of Object.entries(ye))a[S].value=I;o(U,h,p,W),l(h,m,ye.opened,ye.caught,ye.tree),c(),u(ye.finale>0)},interact:function(T,C){for(let[D,L]of Object.entries({...Lf,star:-1})){if(D!=="star"&&yr(L-m)>.053)continue;let z=R(D);if(!z)continue;let k=(T-z.x)*t.aspect,H=C-z.y,[F,O]=D==="tree"?[.472,.832]:D==="lamp"?[.172,.364]:D==="gift"?[.269,.274]:D==="star"?[.107,.107]:[.229,.229];if(Cf(k/F,H/O)<1)return M(D)}return null},shake:b,reset:function(){x={},y=0,f=0,p=0},hotspot:R,activate:M}}var ni,Si,be,Ye,yr,Rf,va,dn,Cf,St,mu,Ut,Lt,Xo,Zt,Yo,yi,zi,_a,yt,Lf,vu=pu(()=>{yu();ni=Math.PI,Si=2*ni,{sin:be,cos:Ye,abs:yr,pow:Rf,max:va,min:dn,hypot:Cf}=Math,St=(...e)=>new j(...e),mu=e=>va(0,dn(1,e)),Ut=(e,t,i)=>e+(t-e)*i,Lt=(e,t,i)=>(i=mu((i-e)/(t-e)))*i*(3-2*i),Xo=new Map;Zt=(e,t)=>ns(e).map(i=>i*t),Yo=(e,t,i)=>ns(e).map((r,a)=>Ut(r,ns(t)[a],i)),yi=16512767,zi=class{constructor(){this.p=[],this.c=[],this.i=[],this.m=new nt}locate(e,t,i){return St(e,t,i).applyMatrix4(this.m)}within(e,t,i,r,a,n){let s=this.m;this.m=s.clone().multiply(new nt().makeRotationY(r).scale(St(a,a,a)).setPosition(e,t,i)),n(),this.m=s}v(e,t,i,r,a=0){let n=this.m.elements;this.p.push(e*n[0]+i*n[8]+n[12],t*n[5]+n[13],e*n[2]+i*n[10]+n[14]);let s=ns(r);return this.c.push(s[0],s[1],s[2],a),this.c.length/4-1}face(e,t,i,r){this.i.push(e,t,i),r!==void 0&&this.i.push(e,i,r)}quad(e,t,i,r,a,n=0){this.face(this.v(...e,a,n),this.v(...t,a,n),this.v(...i,a,n),this.v(...r,a,n))}grid(e,t,i,r=!1){let a=this.p.length/3,n=r?e:e+1;for(let s=0;s<=t;s++)for(let o=0;o<n;o++)if(i(o/e,s/t,o,s),o<e&&s<t){let l=a+s*n+o,c=o+1===n?l+1-n:l+1;this.face(l,c,c+n,l+n)}}box(e,t,i,r,a,n,s,o=0,l=0){let c=be(l),u=Ye(l),d=[0,1,2,3,4,5,6,7].map(p=>{let f=r*((p&1)-.5),h=a*((p>>1&1)-.5);return[e+u*f-c*h,t+c*f+u*h,i+n*((p>>2)-.5)]});for(let[p,f,h,m]of[[0,2,3,1],[4,5,7,6],[2,6,7,3],[0,1,5,4],[0,4,6,2],[1,3,7,5]])this.quad(d[p],d[f],d[h],d[m],s,o)}profile(e,t,i,r,a,n=0,s=12,o=1){this.grid(s,r.length-1,(l,c,u,d)=>{let[p,f,h=0,m=1]=r[d],y=l*Si;this.v(e+h+be(y)*p,t+f,i+Ye(y)*p*o,m===1?a:Zt(a,m),n)},!0)}ball(e,t,i,r,a,n,s,o=0,l=10,c=6){this.grid(l,c,(u,d)=>{let p=u*Si,f=(d-.5)*ni,h=Ye(f);this.v(e+be(p)*h*r,t+be(f)*a,i+Ye(p)*h*n,s,o)},!0)}rod(e,t,i,r,a=0,n=7,s=i){let o=St(...e),l=St(...t),c=l.clone().sub(o).normalize(),u=St().crossVectors(c,yr(c.x)<.8?St(1,0,0):St(0,1,0)).normalize(),d=St().crossVectors(c,u),p=this.p.length/3;for(let f=0;f<n;f++){let h=p+f*2,m=p+(f+1)%n*2,y=u.clone().multiplyScalar(Ye(Si*f/n)).addScaledVector(d,be(Si*f/n));this.v(...o.clone().addScaledVector(y,i).toArray(),r,a),this.v(...l.clone().addScaledVector(y,s).toArray(),r,a),this.face(h,m,m+1,h+1),f>0&&f<n-1&&(this.face(p,m,h),this.face(p+1,h+1,m+1))}}line(e,t,i,r=0,a=6){for(let n=1;n<e.length;n++)this.rod(e[n-1],e[n],t,i,r,a)}finish(e){let t=new Ht;return t.setIndex(this.i),t.setAttribute("position",new bt(this.p,3)),t.setAttribute("paint",new bt(this.c,4)),t.computeVertexNormals(),this.i=[],this.p=[],this.c=[],new si(t,e)}};_a=e=>.445*be(.695*e+.984)+.185,yt=(e,t)=>{let i=yr(e-_a(t)),r=be(t*1.59+e)*.44+be(t*.93-e*1.72)*.38+be(t*1.13+e*2.3)*.12;return .009*Rf(va(0,-t-6),2)+.064*be(t*.87)+Lt(.38,2.9,i)*(.25+r*.19)+Math.exp(-9*(i-1.267)**2)*(.114+r*.077)+Lt(4,17,i)*(1.8+r*.88)+.04*be(e+t*.44)};Lf={lamp:0,snow:.3,tree:.56,gift:.78}});function On(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Iu(...e){let t="THREE."+e.shift();console.log(t,...e)}function Nd(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Re(...e){e=Nd(e);let t="THREE."+e.shift();{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Le(...e){e=Nd(e);let t="THREE."+e.shift();{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function hr(...e){let t=e.join(" ");t in Nu||(Nu[t]=!0,Re(...e))}function tn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Gt[e&255]+Gt[e>>8&255]+Gt[e>>16&255]+Gt[e>>24&255]+"-"+Gt[t&255]+Gt[t>>8&255]+"-"+Gt[t>>16&15|64]+Gt[t>>24&255]+"-"+Gt[i&63|128]+Gt[i>>8&255]+"-"+Gt[i>>16&255]+Gt[i>>24&255]+Gt[r&255]+Gt[r>>8&255]+Gt[r>>16&255]+Gt[r>>24&255]).toLowerCase()}function ze(e,t,i){return Math.max(t,Math.min(i,e))}function Xl(e,t){return(e%t+t)%t}function Cn(e,t,i){return(1-i)*e+i*t}function no(e){return 2**Math.floor(Math.log2(e))}function fc(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127}}function Id(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=fc(t);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Ud(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=fc(t);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}function pr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ha(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}function tl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Rm.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Re("Texture: Unable to serialize Texture."),{})}function ol(e,t,i){return i<0&&(i+=1),i>1&&--i,i<1/6?e+(t-e)*6*i:i<.5?t:i<2/3?e+(t-e)*6*(2/3-i):e}function ml(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Xr.fromArray(e,n);let o=a.x*Math.abs(Xr.x)+a.y*Math.abs(Xr.y)+a.z*Math.abs(Xr.z),l=t.dot(Xr),c=i.dot(Xr),u=r.dot(Xr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function ws(e,t,i,r,a,n,s,o,l,c){e.getVertexAttribute("position",o,vs),e.getVertexAttribute("position",l,xs),e.getVertexAttribute("position",c,Ms);let u=(function(d,p,f,h,m,y,_,x){if((p.side===1?h.intersectTriangle(_,y,m,!0,x):h.intersectTriangle(m,y,_,p.side===0,x))===null)return null;Es.copy(x),Es.applyMatrix4(d.matrixWorld);let g=f.ray.origin.distanceTo(Es);return g<f.near||g>f.far?null:{distance:g,point:Es.clone(),object:d}})(e,t,i,r,vs,xs,Ms,$u);if(u){let d=new j;qu.getBarycoord($u,vs,xs,Ms,d),a&&(e.getVertexAttribute("uv",o,ys),e.getVertexAttribute("uv",l,Ss),e.getVertexAttribute("uv",c,bs),u.uv=new Ke().addScaledVector(ys,d.x).addScaledVector(Ss,d.y).addScaledVector(bs,d.z)),n&&(e.getVertexAttribute("uv1",o,ys),e.getVertexAttribute("uv1",l,Ss),e.getVertexAttribute("uv1",c,bs),u.uv1=new Ke().addScaledVector(ys,d.x).addScaledVector(Ss,d.y).addScaledVector(bs,d.z)),s&&(e.getVertexAttribute("normal",o,Zu),e.getVertexAttribute("normal",l,Ju),e.getVertexAttribute("normal",c,Qu),u.normal=new j().addScaledVector(Zu,d.x).addScaledVector(Ju,d.y).addScaledVector(Qu,d.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new j,materialIndex:0};qu.getNormal(vs,xs,Ms,p.normal),u.face=p,u.barycoord=d}return u}function Cs(e,t,i,r,a,n,s){let o=e.geometry.attributes.position;if(so.fromBufferAttribute(o,a),oo.fromBufferAttribute(o,n),i.distanceSqToSegment(so,oo,yl,ih)>r)return;yl.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(yl);if(!(l<t.near||l>t.far))return{distance:l,point:ih.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}function ah(e,t,i,r,a,n,s){let o=jl.distanceSqToPoint(e);if(o<i){let l=new j;jl.closestPointToPoint(e,l),l.applyMatrix4(r);let c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;n.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}function xc(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,c){a(s,o,c*(o-n),c*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,c,u,d){let p=(s-n)/c-(o-n)/(c+u)+(o-s)/u,f=(o-s)/u-(l-s)/(u+d)+(l-o)/d;p*=u,f*=u,a(s,o,p,f)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}function Ya(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(lh(a))a.isRenderTargetTexture?(Re("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(lh(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Yt(e){let t={};for(let i=0;i<e.length;i++){let r=Ya(e[i]);for(let a in r)t[a]=r[a]}return t}function lh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Qd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qe.workingColorSpace}function Pa(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Ds(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function $d(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function cg(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function ug(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=$d(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=cg(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}function ch(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function uh(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}function dh(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function mh(e,t,i,r){let a=(function(n){switch(n){case na:case Uf:return{byteLength:1,components:1};case Ad:case Of:case Ir:return{byteLength:2,components:1};case Rd:case Cd:return{byteLength:2,components:4};case ua:case Ff:case Ao:return{byteLength:4,components:1};case Bf:case zf:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${n}.`)})(r);switch(i){case kf:return e*t;case Hf:case Pd:return e*t/a.components*a.byteLength;case to:case Ld:return e*t*2/a.components*a.byteLength;case Vf:return e*t*3/a.components*a.byteLength;case $s:case Dd:return e*t*4/a.components*a.byteLength;case Gf:case Wf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Xf:case jf:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Yf:case Zf:return Math.max(e,16)*Math.max(t,8)/4;case qf:case Kf:return Math.max(e,8)*Math.max(t,8)/2;case Jf:case Qf:case em:case tm:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case $f:case im:case rm:case am:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nm:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case sm:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case om:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case lm:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case cm:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case um:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case hm:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case dm:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case pm:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case fm:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case mm:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case gm:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case _m:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case vm:case xm:case Mm:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ym:case Sm:return Math.ceil(e/4)*Math.ceil(t/4)*8;case bm:case Tm:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${i} format.`)}function tp(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function wg(e){let t=new WeakMap;function i(r,a){return r.start-a.start}return{get:function(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)},remove:function(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=t.get(r);a&&(e.deleteBuffer(a.buffer),t.delete(r))},update:function(r,a){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let s=t.get(r);(!s||s.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let n=t.get(r);if(n===void 0)t.set(r,(function(s,o){let l=s.array,c=s.usage,u=l.byteLength,d=e.createBuffer(),p;if(e.bindBuffer(o,d),e.bufferData(o,l,c),s.onUploadCallback(),l instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=e.HALF_FLOAT;else if(l instanceof Uint16Array)p=e.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=e.SHORT;else if(l instanceof Uint32Array)p=e.UNSIGNED_INT;else if(l instanceof Int32Array)p=e.INT;else if(l instanceof Int8Array)p=e.BYTE;else if(l instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:s.version,size:u}})(r,a));else if(n.version<r.version){if(n.size!==r.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,o,l){let c=o.array,u=o.updateRanges;if(e.bindBuffer(l,s),u.length===0)e.bufferSubData(l,0,c);else{u.sort(i);let d=0;for(let p=1;p<u.length;p++){let f=u[d],h=u[p];h.start<=f.start+f.count+1?f.count=Math.max(f.count,h.start+h.count-f.start):(++d,u[d]=h)}u.length=d+1;for(let p=0,f=u.length;p<f;p++){let h=u[p];e.bufferSubData(l,h.start*c.BYTES_PER_ELEMENT,c,h.start,h.count)}o.clearUpdateRanges()}o.onUploadCallback()})(n.buffer,r,a),n.version=r.version}}}}function lo(e,t,i){return new Ec(e,{minFilter:wo,generateMipmaps:t,type:Ir,colorSpace:Wl,depthBuffer:i})}function Ga(e,t,i){return new qt({name:e,uniforms:t,vertexShader:Fe.cube_vert,fragmentShader:i,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gh(e){return Ga(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function _h(e){return Ga(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Lg(e,t,i,r,a,n){let s=new Xe(0),o=a===!0?0:1,l,c,u=null,d=0,p=null,f=new WeakMap,h=null;function m(_){let x=_.isScene===!0?_.background:null;if(x&&x.isTexture){let g=x.mapping;x=(g===301||g===302||g===303||g===304)&&_.backgroundBlurriness>0&&x.isPMREMTexture===!1?(function(v){let b=v.background,M=f.get(v);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},f.set(v,M));let R=v.backgroundBlurriness;if(M.texture!==b||M.version!==b.pmremVersion||M.blurriness!==R){let T=b.image;if(!(T&&(b.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;h===null&&(h=new Cg(e)),M.renderTarget=h.fromTexture(b,R,M.renderTarget),M.texture!==b&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),b.addEventListener("dispose",M.onTextureDispose),M.texture=b),M.version=b.pmremVersion,M.blurriness=R}return M.renderTarget.texture})(_):t.get(x)}return x}function y(_,x){_.getRGB(Os,Qd(e)),i.buffers.color.setClear(Os.r,Os.g,Os.b,x,n)}return{getClearColor:function(){return s},setClearColor:function(_,x=1){s.set(_),o=x,y(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,y(s,o)},render:function(_){let x=!1,g=m(_);g===null?y(s,o):g&&g.isColor&&(y(g,1),x=!0);let v=e.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,n):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(_,x){let g=m(x);g&&g.isCubeTexture?(c===void 0&&(c=new si(new vc(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:Ya(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(x.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rp),c.material.toneMapped=qe.getTransfer(g.colorSpace)!==ao,(u!==g||d!==g.version||p!==e.toneMapping)&&(c.material.needsUpdate=!0,u=g,d=g.version,p=e.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new si(new Mc(2,2),new qt({name:"BackgroundMaterial",uniforms:Ya(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=qe.getTransfer(g.colorSpace)!==ao,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(u!==g||d!==g.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,u=g,d=g.version,p=e.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,h!==null&&(h.dispose(),h=null)}}}function Dg(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=c(null),n=a,s=!1;function o(_){return e.bindVertexArray(_)}function l(_){return e.deleteVertexArray(_)}function c(_){let x=[],g=[],v=[];for(let b=0;b<i;b++)x[b]=0,g[b]=0,v[b]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:g,attributeDivisors:v,object:_,attributes:{},index:null}}function u(){let _=n.newAttributes;for(let x=0,g=_.length;x<g;x++)_[x]=0}function d(_){p(_,0)}function p(_,x){let g=n.newAttributes,v=n.enabledAttributes,b=n.attributeDivisors;g[_]=1,v[_]===0&&(e.enableVertexAttribArray(_),v[_]=1),b[_]!==x&&(e.vertexAttribDivisor(_,x),b[_]=x)}function f(){let _=n.newAttributes,x=n.enabledAttributes;for(let g=0,v=x.length;g<v;g++)x[g]!==_[g]&&(e.disableVertexAttribArray(g),x[g]=0)}function h(_,x,g,v,b,M,R){R===!0?e.vertexAttribIPointer(_,x,g,b,M):e.vertexAttribPointer(_,x,g,v,b,M)}function m(){y(),s=!0,n!==a&&(n=a,o(n.object))}function y(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:function(_,x,g,v,b){let M=!1,R=(function(T,C,D,L){let z=L.wireframe===!0,k=r[C.id];k===void 0&&(k={},r[C.id]=k);let H=T.isInstancedMesh===!0?T.id:0,F=k[H];F===void 0&&(F={},k[H]=F);let O=F[D.id];O===void 0&&(O={},F[D.id]=O);let A=O[z];return A===void 0&&(A=c(e.createVertexArray()),O[z]=A),A})(_,v,g,x);n!==R&&(n=R,o(n.object)),(M=(function(T,C,D,L){let z=n.attributes,k=C.attributes,H=0,F=D.getAttributes();for(let O in F)if(F[O].location>=0){let A=z[O],B=k[O];if(B===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(B=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(B=T.instanceColor)),A===void 0||A.attribute!==B||B&&A.data!==B.data)return!0;H++}return n.attributesNum!==H||n.index!==L})(_,v,g,b))&&(function(T,C,D,L){let z={},k=C.attributes,H=0,F=D.getAttributes();for(let O in F)if(F[O].location>=0){let A=k[O];A===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(A=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(A=T.instanceColor));let B={};B.attribute=A,A&&A.data&&(B.data=A.data),z[O]=B,H++}n.attributes=z,n.attributesNum=H,n.index=L})(_,v,g,b),b!==null&&t.update(b,e.ELEMENT_ARRAY_BUFFER),(M||s)&&(s=!1,(function(T,C,D,L){u();let z=L.attributes,k=D.getAttributes(),H=C.defaultAttributeValues;for(let F in k){let O=k[F];if(O.location>=0){let A=z[F];if(A===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(A=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(A=T.instanceColor)),A!==void 0){let B=A.normalized,Z=A.itemSize,W=t.get(A);if(W===void 0)continue;let U=W.buffer,q=W.type,Y=W.bytesPerElement,Q=q===e.INT||q===e.UNSIGNED_INT||A.gpuType===1013;if(A.isInterleavedBufferAttribute){let te=A.data,re=te.isInterleavedBuffer===!0?te.stride:te.itemSize,J=A.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let ee=0;ee<O.locationSize;ee++)p(O.location+ee,te.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ee=0;ee<O.locationSize;ee++)d(O.location+ee);e.bindBuffer(e.ARRAY_BUFFER,U);for(let ee=0;ee<O.locationSize;ee++)h(O.location+ee,Z/O.locationSize,q,B,re*Y,(J+Z/O.locationSize*ee)*Y,Q)}else{if(A.isInstancedBufferAttribute){for(let te=0;te<O.locationSize;te++)p(O.location+te,A.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let te=0;te<O.locationSize;te++)d(O.location+te);e.bindBuffer(e.ARRAY_BUFFER,U);for(let te=0;te<O.locationSize;te++)h(O.location+te,Z/O.locationSize,q,B,Z*Y,Z/O.locationSize*te*Y,Q)}}else if(H!==void 0){let B=H[F];if(B!==void 0)switch(B.length){case 2:e.vertexAttrib2fv(O.location,B);break;case 3:e.vertexAttrib3fv(O.location,B);break;case 4:e.vertexAttrib4fv(O.location,B);break;default:e.vertexAttrib1fv(O.location,B)}}}}f()})(_,x,g,v),b!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(b).buffer))},reset:m,resetDefaultState:y,dispose:function(){m();for(let _ in r){let x=r[_];for(let g in x){let v=x[g];for(let b in v){let M=v[b];for(let R in M)l(M[R].object),delete M[R];delete v[b]}}delete r[_]}},releaseStatesOfGeometry:function(_){if(r[_.id]===void 0)return;let x=r[_.id];for(let g in x){let v=x[g];for(let b in v){let M=v[b];for(let R in M)l(M[R].object),delete M[R];delete v[b]}}delete r[_.id]},releaseStatesOfObject:function(_){for(let x in r){let g=r[x],v=_.isInstancedMesh===!0?_.id:0,b=g[v];if(b!==void 0){for(let M in b){let R=b[M];for(let T in R)l(R[T].object),delete R[T];delete b[M]}delete g[v],Object.keys(g).length===0&&delete r[x]}}},releaseStatesOfProgram:function(_){for(let x in r){let g=r[x];for(let v in g){let b=g[v];if(b[_.id]===void 0)continue;let M=b[_.id];for(let R in M)l(M[R].object),delete M[R];delete b[_.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:f}}function Ng(e,t,i){let r;this.setMode=function(a){r=a},this.render=function(a,n){e.drawArrays(r,a,n),i.update(n,r,1)},this.renderInstances=function(a,n,s){s!==0&&(e.drawArraysInstanced(r,a,n,s),i.update(n,r,s))},this.renderMultiDraw=function(a,n,s){if(s===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,a,0,n,0,s);let o=0;for(let l=0;l<s;l++)o+=n[l];i.update(o,r,1)}}function Ig(e,t,i,r){let a;function n(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=i.precision===void 0?"highp":i.precision,o=n(s);o!==s&&(Re("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o);let l=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=i.logarithmicDepthBuffer===!0&&l===!1;i.reversedDepthBuffer===!0&&l===!1&&Re("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&l===!0&&Re("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),g=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a},getMaxPrecision:n,textureFormatReadable:function(v){return v===1023||r.convert(v)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(v){let b=v===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==1009&&v!==1015&&!b&&r.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:s,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:f,maxAttributes:h,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:_,maxSamples:x,samples:g}}function Ug(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Ar,o=new Ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||r!==0||a;return a=d,r=u.length,p},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=c(u,d,0)},this.setState=function(u,d,p){let f=u.clippingPlanes,h=u.clipIntersection,m=u.clipShadows,y=e.get(u);if(!a||f===null||f.length===0||n&&!m)n?c(null):(l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let _=n?0:r,x=_*4,g=y.clippingState||null;l.value=g,g=c(f,d,x,p);for(let v=0;v!==x;++v)g[v]=i[v];y.clippingState=g,this.numIntersection=h?this.numPlanes:0,this.numPlanes+=_}};function c(u,d,p,f){let h=u===null?0:u.length,m=null;if(h!==0){if(m=l.value,f!==!0||m===null){let y=p+h*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<y)&&(m=new Float32Array(y));for(let x=0,g=p;x!==h;++x,g+=4)s.copy(u[x]).applyMatrix4(_,o),s.normal.toArray(m,g),m[g+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=h,t.numIntersection=0,m}}function Vg(e){let t=new WeakMap,i=new WeakMap,r=null;function a(o,l){return l===303?o.mapping=301:l===304&&(o.mapping=302),o}function n(o){let l=o.target;l.removeEventListener("dispose",n);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=i.get(l);c!==void 0&&(i.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,d=u===303||u===304,p=u===301||u===302;if(d||p){let f=i.get(c),h=f===void 0?0:f.texture.pmremVersion;if(c.isRenderTargetTexture&&c.pmremVersion!==h)return r===null&&(r=new Sh(e)),f=d?r.fromEquirectangular(c,f):r.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,i.set(c,f),f.texture;if(f!==void 0)return f.texture;{let m=c.image;return d&&m&&m.height>0||p&&m&&(function(y){let _=0;for(let x=0;x<6;x++)y[x]!==void 0&&_++;return _===6})(m)?(r===null&&(r=new Sh(e)),f=d?r.fromEquirectangular(c):r.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,i.set(c,f),c.addEventListener("dispose",s),f.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let u=c.mapping;if(u===303||u===304){if(t.has(c))return a(t.get(c).texture,c.mapping);{let d=c.image;if(d&&d.height>0){let p=new Ec(d.height);return p.fromEquirectangularTexture(e,c),t.set(c,p),c.addEventListener("dispose",n),a(p.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Hg(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&hr("WebGLRenderer: "+r+" extension not supported."),a}}}function Gg(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(u=>delete a[u]);function o(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete a[u.id],s.unregister(u);let d=n.get(u);d&&(t.remove(d),n.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,i.memory.geometries--}function c(u){let d=u.index,p=u.attributes.position,f=0;if(p===void 0)return;let h=d===null?p.count-1:d.count,m=new(p.count>=65535?Gd:Hd)(Math.ceil(h/3)*6,1),y=m.array;if(d!==null){let x=d.array;f=d.version;for(let g=0,v=0;g<h;g+=3){let b=x[g+0],M=x[g+1],R=x[g+2];y[v++]=b,y[v++]=M,y[v++]=M,y[v++]=R,y[v++]=R,y[v++]=b}}else{f=p.version;for(let x=0,g=0;x<h;x+=3){let v=x+0,b=x+1,M=x+2;y[g++]=v,y[g++]=b,y[g++]=b,y[g++]=M,y[g++]=M,y[g++]=v}}m.version=f;let _=n.get(u);_&&t.remove(_),n.set(u,m)}return{get:function(u,d){return a[d.id]===void 0&&(d.addEventListener("dispose",o),a[d.id]=new WeakRef(d),s.register(d,d.id,d),i.memory.geometries++),d},update:function(u){let d=u.attributes;for(let p in d)t.update(d[p],e.ARRAY_BUFFER)},getWireframeAttribute:function(u){let d=n.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return n.get(u)},dispose:function(){for(let u in a){let d=a[u].deref();d!==void 0&&l(d)}}}}function Wg(e,t,i){let r,a,n;this.setMode=function(s){r=s},this.setIndex=function(s){a=s.type,n=s.bytesPerElement},this.render=function(s,o){e.drawElements(r,o,a,s*n),i.update(o,r,1)},this.renderInstances=function(s,o,l){l!==0&&(e.drawElementsInstanced(r,o,a,s*n,l),i.update(o,r,l))},this.renderMultiDraw=function(s,o,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,o,0,a,s,0,l);let c=0;for(let u=0;u<l;u++)c+=o[u];i.update(c,r,1)}}function Xg(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:i,programs:null,autoReset:!0,reset:function(){i.calls=0,i.triangles=0,i.points=0,i.lines=0},update:function(r,a,n){switch(i.calls++,a){case e.TRIANGLES:i.triangles+=r/3*n;break;case e.LINES:i.lines+=r/2*n;break;case e.LINE_STRIP:i.lines+=n*(r-1);break;case e.LINE_LOOP:i.lines+=n*r;break;case e.POINTS:i.points+=n*r;break;default:Le("WebGLInfo: Unknown draw mode:",a)}}}}function jg(e,t,i){let r=new WeakMap,a=new lt;return{update:function(n,s,o){let l=n.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,u=c===void 0?0:c.length,d=r.get(s);if(d===void 0||d.count!==u){let T=function(){M.dispose(),r.delete(s),s.removeEventListener("dispose",T)};d!==void 0&&d.texture.dispose();let p=s.morphAttributes.position!==void 0,f=s.morphAttributes.normal!==void 0,h=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],y=s.morphAttributes.normal||[],_=s.morphAttributes.color||[],x=0;p===!0&&(x=1),f===!0&&(x=2),h===!0&&(x=3);let g=s.attributes.position.count*x,v=1;g>t.maxTextureSize&&(v=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);let b=new Float32Array(g*v*4*u),M=new Od(b,g,v,u);M.type=Ao,M.needsUpdate=!0;let R=x*4;for(let C=0;C<u;C++){let D=m[C],L=y[C],z=_[C],k=g*v*4*C;for(let H=0;H<D.count;H++){let F=H*R;p===!0&&(a.fromBufferAttribute(D,H),b[k+F+0]=a.x,b[k+F+1]=a.y,b[k+F+2]=a.z,b[k+F+3]=0),f===!0&&(a.fromBufferAttribute(L,H),b[k+F+4]=a.x,b[k+F+5]=a.y,b[k+F+6]=a.z,b[k+F+7]=0),h===!0&&(a.fromBufferAttribute(z,H),b[k+F+8]=a.x,b[k+F+9]=a.y,b[k+F+10]=a.z,b[k+F+11]=z.itemSize===4?a.w:1)}}d={count:u,texture:M,size:new Ke(g,v)},r.set(s,d),s.addEventListener("dispose",T)}if(n.isInstancedMesh===!0&&n.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",n.morphTexture,i);else{let p=0;for(let h=0;h<l.length;h++)p+=l[h];let f=s.morphTargetsRelative?1:1-p;o.getUniforms().setValue(e,"morphTargetBaseInfluence",f),o.getUniforms().setValue(e,"morphTargetInfluences",l)}o.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),o.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}}}function qg(e,t,i,r,a){let n=new WeakMap;function s(o){let l=o.target;l.removeEventListener("dispose",s),r.releaseStatesOfObject(l),i.remove(l.instanceMatrix),l.instanceColor!==null&&i.remove(l.instanceColor)}return{update:function(o){let l=a.render.frame,c=o.geometry,u=t.get(o,c);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),n.get(o)!==l&&(i.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&i.update(o.instanceColor,e.ARRAY_BUFFER),n.set(o,l))),o.isSkinnedMesh){let d=o.skeleton;n.get(d)!==l&&(d.update(),n.set(d,l))}return u},dispose:function(){n=new WeakMap}}}function Kg(e,t,i,r,a,n){let s=new Oi(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ht;u.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new bt([0,2,0,0,2,0],2));let d=new ig({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new si(u,d),f=new Sc(-1,1,1,-1,0,1),h=null,m=null,y=!1,_,x=null,g=[],v=!1,b=performance.now();this.setSize=function(M,R){s.setSize(M,R),o!==null&&o.setSize(M,R),l!==null&&l.setSize(M,R);for(let T=0;T<g.length;T++){let C=g[T];C.setSize&&C.setSize(M,R)}},this.setEffects=function(M){g=M,v=g.length>0&&g[0].isRenderPass===!0;let R=s.width,T=s.height;g.length>0&&o===null&&(o=new Oi(R,T,{type:Ir,depthBuffer:!1,stencilBuffer:!1}),l=new Oi(R,T,{type:Ir,depthBuffer:!1,stencilBuffer:!1}));let C=a===!0&&g.some(D=>D.needsDepthTexture===!0);C!==(s.depthTexture!==null)&&(C===!0&&c===null&&(c=new qa(R,T),n===!0&&(c.format=eo,c.type=pc)),s.dispose(),s.depthTexture=C?c:null,s.resolveDepthBuffer=C,s.storeMultisampledDepthBuffer=C);for(let D=0;D<g.length;D++){let L=g[D];L.setSize&&L.setSize(R,T),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,R){if(y||M.toneMapping===0&&g.length===0)return!1;if(x=R,R!==null){let T=R.width,C=R.height;(s.width!==T||s.height!==C)&&this.setSize(T,C)}return v===!1&&M.setRenderTarget(s),_=M.toneMapping,M.toneMapping=0,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=_,y=!0;let R=performance.now(),T=(R-b)/1e3;b=R;let C=s,D=o;for(let L=0;L<g.length;L++){let z=g[L];z.enabled!==!1&&(z.render(M,D,C,T),z.needsSwap!==!1&&(C=D,D=D===o?l:o))}if(h!==M.outputColorSpace||m!==M.toneMapping){h=M.outputColorSpace,m=M.toneMapping,d.defines={},qe.getTransfer(h)==="srgb"&&(d.defines.SRGB_TRANSFER="");let L=Yg[m];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(x),M.render(p,f),x=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}function an(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=bh[a];if(n===void 0&&(n=new Float32Array(a),bh[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Ct(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Pt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Ro(e,t){let i=Th[t];i===void 0&&(i=new Int32Array(t),Th[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Zg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Jg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ct(i,t))return;e.uniform2fv(this.addr,t),Pt(i,t)}}function Qg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Ct(i,t))return;e.uniform3fv(this.addr,t),Pt(i,t)}}function $g(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ct(i,t))return;e.uniform4fv(this.addr,t),Pt(i,t)}}function e0(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ct(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Pt(i,t)}else{if(Ct(i,r))return;Ah.set(r),e.uniformMatrix2fv(this.addr,!1,Ah),Pt(i,r)}}function t0(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ct(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Pt(i,t)}else{if(Ct(i,r))return;wh.set(r),e.uniformMatrix3fv(this.addr,!1,wh),Pt(i,r)}}function i0(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Ct(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Pt(i,t)}else{if(Ct(i,r))return;Eh.set(r),e.uniformMatrix4fv(this.addr,!1,Eh),Pt(i,r)}}function r0(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function a0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ct(i,t))return;e.uniform2iv(this.addr,t),Pt(i,t)}}function n0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ct(i,t))return;e.uniform3iv(this.addr,t),Pt(i,t)}}function s0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ct(i,t))return;e.uniform4iv(this.addr,t),Pt(i,t)}}function o0(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function l0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Ct(i,t))return;e.uniform2uiv(this.addr,t),Pt(i,t)}}function c0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Ct(i,t))return;e.uniform3uiv(this.addr,t),Pt(i,t)}}function u0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Ct(i,t))return;e.uniform4uiv(this.addr,t),Pt(i,t)}}function Co(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function h0(e,t,i){let r=this.cache,a=i.allocateTextureUnit(),n;r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),n=this.type===e.SAMPLER_2D_SHADOW?Co(sp):np,i.setTexture2D(t||n,a)}function d0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||cp,a)}function p0(e,t,i){let r=this.cache,a=i.allocateTextureUnit(),n;r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),n=this.type===e.SAMPLER_CUBE_SHADOW?Co(op):up,i.setTextureCube(t||n,a)}function f0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||lp,a)}function m0(e,t){e.uniform1fv(this.addr,t)}function g0(e,t){let i=an(t,this.size,2);e.uniform2fv(this.addr,i)}function _0(e,t){let i=an(t,this.size,3);e.uniform3fv(this.addr,i)}function v0(e,t){let i=an(t,this.size,4);e.uniform4fv(this.addr,i)}function x0(e,t){let i=an(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function M0(e,t){let i=an(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function y0(e,t){let i=an(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function S0(e,t){e.uniform1iv(this.addr,t)}function b0(e,t){e.uniform2iv(this.addr,t)}function T0(e,t){e.uniform3iv(this.addr,t)}function E0(e,t){e.uniform4iv(this.addr,t)}function w0(e,t){e.uniform1uiv(this.addr,t)}function A0(e,t){e.uniform2uiv(this.addr,t)}function R0(e,t){e.uniform3uiv(this.addr,t)}function C0(e,t){e.uniform4uiv(this.addr,t)}function P0(e,t,i){let r=this.cache,a=t.length,n=Ro(i,a),s;Ct(r,n)||(e.uniform1iv(this.addr,n),Pt(r,n)),s=this.type===e.SAMPLER_2D_SHADOW?Co(sp):np;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function L0(e,t,i){let r=this.cache,a=t.length,n=Ro(i,a);Ct(r,n)||(e.uniform1iv(this.addr,n),Pt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||cp,n[s])}function D0(e,t,i){let r=this.cache,a=t.length,n=Ro(i,a),s;Ct(r,n)||(e.uniform1iv(this.addr,n),Pt(r,n)),s=this.type===e.SAMPLER_CUBE_SHADOW?Co(op):up;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function N0(e,t,i){let r=this.cache,a=t.length,n=Ro(i,a);Ct(r,n)||(e.uniform1iv(this.addr,n),Pt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||lp,n[s])}function Rh(e,t){e.seq.push(t),e.map[t.id]=t}function F0(e,t,i){let r=e.name,a=r.length;for(wl.lastIndex=0;;){let n=wl.exec(r),s=wl.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===a){Rh(i,c===void 0?new I0(o,e,t):new U0(o,e,t));break}{let u=i.map[o];u===void 0&&(u=new O0(o),Rh(i,u)),i=u}}}function Ch(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}function Lh(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+(function(o,l){let c=o.split(`
`),u=[],d=Math.max(l-6,0),p=Math.min(l+6,c.length);for(let f=d;f<p;f++){let h=f+1;u.push(`${h===l?">":" "} ${h}: ${c[f]}`)}return u.join(`
`)})(e.getShaderSource(t),s)}return a}function Mn(e){return e!==""}function Dh(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Nh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function ql(e){return e.replace(V0,H0)}function H0(e,t){let i=Fe[t];if(i===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ql(i)}function Ih(e){return e.replace(G0,W0)}function W0(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Uh(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Y0(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=(function(D){return X0[D.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(i),c=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=i.envMap===!1?"ENVMAP_MODE_REFLECTION":j0[i.envMapMode]||"ENVMAP_MODE_REFLECTION",d=i.envMap===!1?"ENVMAP_BLENDING_NONE":q0[i.combine]||"ENVMAP_BLENDING_NONE",p=[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mn).join(`
`),f=(function(D){let L=[];for(let z in D){let k=D[z];k!==!1&&L.push("#define "+z+" "+k)}return L.join(`
`)})(n),h=a.createProgram(),m,y,_=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?((m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(Mn).join(`
`)).length>0&&(m+=`
`),(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(Mn).join(`
`)).length>0&&(y+=`
`)):(m=[Uh(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mn).join(`
`),y=[Uh(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+u:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping===0?"":"#define TONE_MAPPING",i.toneMapping===0?"":Fe.tonemapping_pars_fragment,i.toneMapping===0?"":(function(D,L){let z=k0[L];return z===void 0?(Re("WebGLProgram: Unsupported toneMapping:",L),"vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 toneMapping( vec3 color ) { return "+z+"ToneMapping( color ); }"})("toneMapping",i.toneMapping),i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,(function(D,L){let z=(function(k){qe._getMatrix(Ph,qe.workingColorSpace,k);let H=`mat3( ${Ph.elements.map(F=>F.toFixed(4))} )`;switch(qe.getTransfer(k)){case ro:return[H,"LinearTransferOETF"];case ao:return[H,"sRGBTransferOETF"];default:return Re("WebGLProgram: Unsupported color space: ",k),[H,"LinearTransferOETF"]}})(L);return[`vec4 ${D}( vec4 value ) {`,`	return ${z[1]}( vec4( ${z[0]} * value.rgb, value.a ) );`,"}"].join(`
`)})("linearToOutputTexel",i.outputColorSpace),(qe.getLuminanceCoefficients(Fs),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Fs.x.toFixed(4)}, ${Fs.y.toFixed(4)}, ${Fs.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Mn).join(`
`)),s=ql(s),s=Dh(s,i),s=Nh(s,i),o=ql(o),o=Dh(o,i),o=Nh(o,i),s=Ih(s),o=Ih(o),i.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,y=["#define varying in",i.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let x=_+m+s,g=_+y+o,v=Ch(a,a.VERTEX_SHADER,x),b=Ch(a,a.FRAGMENT_SHADER,g);a.attachShader(h,v),a.attachShader(h,b),i.index0AttributeName===void 0?i.hasPositionAttribute===!0&&a.bindAttribLocation(h,0,"position"):a.bindAttribLocation(h,0,i.index0AttributeName),a.linkProgram(h);function M(D){if(e.debug.checkShaderErrors){let L=a.getProgramInfoLog(h)||"",z=a.getShaderInfoLog(v)||"",k=a.getShaderInfoLog(b)||"",H=L.trim(),F=z.trim(),O=k.trim(),A=!0,B=!0;if(a.getProgramParameter(h,a.LINK_STATUS)===!1)if(A=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,h,v,b);else{let Z=Lh(a,v,"vertex"),W=Lh(a,b,"fragment");Le("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(h,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+Z+`
`+W)}else H===""?(F===""||O==="")&&(B=!1):Re("WebGLProgram: Program Info Log:",H);B&&(D.diagnostics={runnable:A,programLog:H,vertexShader:{log:F,prefix:m},fragmentShader:{log:O,prefix:y}})}a.deleteShader(v),a.deleteShader(b),R=new Ws(a,h),T=(function(L,z){let k={},H=L.getProgramParameter(z,L.ACTIVE_ATTRIBUTES);for(let F=0;F<H;F++){let O=L.getActiveAttrib(z,F),A=O.name,B=1;O.type===L.FLOAT_MAT2&&(B=2),O.type===L.FLOAT_MAT3&&(B=3),O.type===L.FLOAT_MAT4&&(B=4),k[A]={type:O.type,location:L.getAttribLocation(z,A),locationSize:B}}return k})(a,h)}let R;this.getUniforms=function(){return R===void 0&&M(this),R};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=a.getProgramParameter(h,B0)),C},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(h),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=z0++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=v,this.fragmentShader=b,this}function Q0(e,t,i,r,a,n){let s=new zd,o=new Z0,l=new Set,c=[],u=new Map,d=r.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(h){return l.add(h),h===0?"uv":`uv${h}`}return{getParameters:function(h,m,y,_,x,g){var v;let b=_.fog,M=x.geometry,R=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?_.environment:null,T=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,C=t.get(h.envMap||R,T),D=p[h.type],L=r.precision;h.precision!==null&&(L=r.getMaxPrecision(h.precision))!==h.precision&&Re("WebGLProgram.getParameters:",h.precision,"not supported, using",L,"instead.");let z=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,k=z===void 0?0:z.length,H=0,F,O,A,B;if(M.morphAttributes.position!==void 0&&(H=1),M.morphAttributes.normal!==void 0&&(H=2),M.morphAttributes.color!==void 0&&(H=3),D){let mt=Xi[D];F=mt.vertexShader,O=mt.fragmentShader}else{F=h.vertexShader,O=h.fragmentShader;let mt=o.getVertexShaderStage(h),Vt=o.getFragmentShaderStage(h);o.update(h,mt,Vt),A=mt.id,B=Vt.id}let Z=e.getRenderTarget(),W=e.state.buffers.depth.getReversed(),U=x.isInstancedMesh===!0,q=x.isBatchedMesh===!0,Y=!!h.map,Q=!!h.matcap,te=!!C,re=te&&C.isPMREMTexture===!0,J=!!h.aoMap,ee=!!h.lightMap,le=!!h.bumpMap&&h.wireframe===!1,ue=!!h.normalMap,ge=!!h.displacementMap,ye=!!h.emissiveMap,V=!!h.metalnessMap,oe=!!h.roughnessMap,w=h.anisotropy>0,S=h.clearcoat>0,I=h.diffuseRoughness>0,K=h.dispersion>0,X=h.retroreflectivity>0,ne=h.iridescence>0,se=h.sheen>0,N=h.transmission>0,P=w&&!!h.anisotropyMap,Te=S&&!!h.clearcoatMap,we=S&&!!h.clearcoatNormalMap,me=S&&!!h.clearcoatRoughnessMap,ce=I&&!!h.diffuseRoughnessMap,Ge=ne&&!!h.iridescenceMap,_e=ne&&!!h.iridescenceThicknessMap,Ee=se&&!!h.sheenColorMap,We=se&&!!h.sheenRoughnessMap,he=!!h.specularMap,Ae=!!h.specularColorMap,Be=!!h.specularIntensityMap,tt=N&&!!h.transmissionMap,$e=N&&!!h.thicknessMap,Nt=!!h.gradientMap,ht=!!h.alphaMap,ve=h.alphaTest>0,He=!!h.alphaHash,Pe=!!h.extensions,zt=0;h.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(zt=e.toneMapping);let kt=re?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,xi={shaderID:D,shaderType:h.type,shaderName:h.name,vertexShader:F,fragmentShader:O,defines:h.defines,customVertexShaderID:A,customFragmentShaderID:B,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:L,batching:q,batchingColor:q&&x._colorsTexture!==null,instancing:U,instancingColor:U&&x.instanceColor!==null,instancingMorph:U&&x.morphTexture!==null,outputColorSpace:Z===null?e.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:Y,matcap:Q,envMap:te,envMapMode:te&&C.mapping,envMapPMREM:re,envMapMaxLod:re?kt.length-1:null,envMapSize:re?kt[0].width:null,aoMap:J,lightMap:ee,bumpMap:le,normalMap:ue,displacementMap:ge,emissiveMap:ye,normalMapObjectSpace:ue&&h.normalMapType===1,normalMapTangentSpace:ue&&h.normalMapType===0,packedNormalMap:ue&&h.normalMapType===0&&((v=h.normalMap.format)===1030||v===37490||v===36285),metalnessMap:V,roughnessMap:oe,anisotropy:w,anisotropyMap:P,clearcoat:S,clearcoatMap:Te,clearcoatNormalMap:we,clearcoatRoughnessMap:me,diffuseRoughness:I,diffuseRoughnessMap:ce,dispersion:K,retroreflection:X,iridescence:ne,iridescenceMap:Ge,iridescenceThicknessMap:_e,sheen:se,sheenColorMap:Ee,sheenRoughnessMap:We,specularMap:he,specularColorMap:Ae,specularIntensityMap:Be,transmission:N,transmissionMap:tt,thicknessMap:$e,gradientMap:Nt,opaque:h.transparent===!1&&h.blending===1&&h.alphaToCoverage===!1,alphaMap:ht,alphaTest:ve,alphaHash:He,combine:h.combine,mapUv:Y&&f(h.map.channel),aoMapUv:J&&f(h.aoMap.channel),lightMapUv:ee&&f(h.lightMap.channel),bumpMapUv:le&&f(h.bumpMap.channel),normalMapUv:ue&&f(h.normalMap.channel),displacementMapUv:ge&&f(h.displacementMap.channel),emissiveMapUv:ye&&f(h.emissiveMap.channel),metalnessMapUv:V&&f(h.metalnessMap.channel),roughnessMapUv:oe&&f(h.roughnessMap.channel),anisotropyMapUv:P&&f(h.anisotropyMap.channel),clearcoatMapUv:Te&&f(h.clearcoatMap.channel),clearcoatNormalMapUv:we&&f(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&f(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&f(h.diffuseRoughnessMap.channel),iridescenceMapUv:Ge&&f(h.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&f(h.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&f(h.sheenColorMap.channel),sheenRoughnessMapUv:We&&f(h.sheenRoughnessMap.channel),specularMapUv:he&&f(h.specularMap.channel),specularColorMapUv:Ae&&f(h.specularColorMap.channel),specularIntensityMapUv:Be&&f(h.specularIntensityMap.channel),transmissionMapUv:tt&&f(h.transmissionMap.channel),thicknessMapUv:$e&&f(h.thicknessMap.channel),alphaMapUv:ht&&f(h.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(ue||w),vertexNormals:!!M.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!M.attributes.uv&&(Y||ht),fog:!!b,useFog:h.fog===!0,fogExp2:!!b&&b.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||M.attributes.normal===void 0&&ue===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:W,skinning:x.isSkinnedMesh===!0,hasPositionAttribute:M.attributes.position!==void 0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:H,numSunLights:m.sun.length,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numSunLightShadows:m.sunShadowMap.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbeGrids:g.filter(mt=>mt.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:h.dithering,shadowMapEnabled:e.shadowMap.enabled&&y.length>0,shadowMapType:e.shadowMap.type,toneMapping:zt,decodeVideoTexture:Y&&h.map.isVideoTexture===!0&&qe.getTransfer(h.map.colorSpace)==="srgb",decodeVideoTextureEmissive:ye&&h.emissiveMap.isVideoTexture===!0&&qe.getTransfer(h.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===2,flipSided:h.side===1,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:Pe&&h.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&h.extensions.multiDraw===!0||q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return xi.vertexUv1s=l.has(1),xi.vertexUv2s=l.has(2),xi.vertexUv3s=l.has(3),l.clear(),xi},getProgramCacheKey:function(h){let m=[];if(h.shaderID?m.push(h.shaderID):(m.push(h.customVertexShaderID),m.push(h.customFragmentShaderID)),h.defines!==void 0)for(let y in h.defines)m.push(y),m.push(h.defines[y]);return h.isRawShaderMaterial===!1&&(m.push(h.precision),m.push(h.outputColorSpace),m.push(h.envMapMode),m.push(h.envMapPMREM),m.push(h.envMapMaxLod),m.push(h.envMapSize),m.push(h.mapUv),m.push(h.alphaMapUv),m.push(h.lightMapUv),m.push(h.aoMapUv),m.push(h.bumpMapUv),m.push(h.normalMapUv),m.push(h.displacementMapUv),m.push(h.emissiveMapUv),m.push(h.metalnessMapUv),m.push(h.roughnessMapUv),m.push(h.anisotropyMapUv),m.push(h.clearcoatMapUv),m.push(h.clearcoatNormalMapUv),m.push(h.clearcoatRoughnessMapUv),m.push(h.diffuseRoughnessMapUv),m.push(h.iridescenceMapUv),m.push(h.iridescenceThicknessMapUv),m.push(h.sheenColorMapUv),m.push(h.sheenRoughnessMapUv),m.push(h.specularMapUv),m.push(h.specularColorMapUv),m.push(h.specularIntensityMapUv),m.push(h.transmissionMapUv),m.push(h.thicknessMapUv),m.push(h.combine),m.push(h.fogExp2),m.push(h.sizeAttenuation),m.push(h.morphTargetsCount),m.push(h.numSunLights),m.push(h.numDirLights),m.push(h.numPointLights),m.push(h.numSpotLights),m.push(h.numSpotLightMaps),m.push(h.numHemiLights),m.push(h.numRectAreaLights),m.push(h.numSunLightShadows),m.push(h.numDirLightShadows),m.push(h.numPointLightShadows),m.push(h.numSpotLightShadows),m.push(h.numSpotLightShadowsWithMaps),m.push(h.numLightProbeGrids),m.push(h.shadowMapType),m.push(h.toneMapping),m.push(h.numClippingPlanes),m.push(h.numClipIntersection),m.push(h.depthPacking),s.disableAll(),h.instancing&&s.enable(0),h.instancingColor&&s.enable(1),h.instancingMorph&&s.enable(2),h.matcap&&s.enable(3),h.envMap&&s.enable(4),h.normalMapObjectSpace&&s.enable(5),h.normalMapTangentSpace&&s.enable(6),h.clearcoat&&s.enable(7),h.iridescence&&s.enable(8),h.alphaTest&&s.enable(9),h.vertexColors&&s.enable(10),h.vertexAlphas&&s.enable(11),h.vertexUv1s&&s.enable(12),h.vertexUv2s&&s.enable(13),h.vertexUv3s&&s.enable(14),h.vertexTangents&&s.enable(15),h.anisotropy&&s.enable(16),h.alphaHash&&s.enable(17),h.batching&&s.enable(18),h.dispersion&&s.enable(19),h.retroreflection&&s.enable(24),h.diffuseRoughness&&s.enable(25),h.batchingColor&&s.enable(20),h.gradientMap&&s.enable(21),h.packedNormalMap&&s.enable(22),h.vertexNormals&&s.enable(23),m.push(s.mask),s.disableAll(),h.fog&&s.enable(0),h.useFog&&s.enable(1),h.flatShading&&s.enable(2),h.logarithmicDepthBuffer&&s.enable(3),h.reversedDepthBuffer&&s.enable(4),h.skinning&&s.enable(5),h.morphTargets&&s.enable(6),h.morphNormals&&s.enable(7),h.morphColors&&s.enable(8),h.premultipliedAlpha&&s.enable(9),h.shadowMapEnabled&&s.enable(10),h.doubleSided&&s.enable(11),h.flipSided&&s.enable(12),h.useDepthPacking&&s.enable(13),h.dithering&&s.enable(14),h.transmission&&s.enable(15),h.sheen&&s.enable(16),h.opaque&&s.enable(17),h.pointsUvs&&s.enable(18),h.decodeVideoTexture&&s.enable(19),h.decodeVideoTextureEmissive&&s.enable(20),h.alphaToCoverage&&s.enable(21),h.numLightProbeGrids>0&&s.enable(22),h.hasPositionAttribute&&s.enable(23),m.push(s.mask)),m.push(h.customProgramCacheKey),m.join()},getUniforms:function(h){let m=p[h.type],y;if(m){let _=Xi[m];y=$m.clone(_.uniforms)}else y=h.uniforms;return y},acquireProgram:function(h,m){let y=u.get(m);return y===void 0?(y=new Y0(e,m,h,a),c.push(y),u.set(m,y)):++y.usedTimes,y},releaseProgram:function(h){if(--h.usedTimes===0){let m=c.indexOf(h);c[m]=c[c.length-1],c.pop(),u.delete(h.cacheKey),h.destroy()}},releaseShaderCache:function(h){o.remove(h)},programs:c,dispose:function(){o.dispose()}}}function $0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let i=e.get(t);return i===void 0&&(i={},e.set(t,i)),i},remove:function(t){e.delete(t)},update:function(t,i,r){e.get(t)[i]=r},dispose:function(){e=new WeakMap}}}function e_(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Oh(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Fh(){let e=[],t=0,i=[],r=[],a=[];function n(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function s(o,l,c,u,d,p){let f=e[t];return f===void 0?(f={id:o.id,object:o,geometry:l,material:c,materialVariant:n(o),groupOrder:u,renderOrder:o.renderOrder,z:d,group:p},e[t]=f):(f.id=o.id,f.object=o,f.geometry=l,f.material=c,f.materialVariant=n(o),f.groupOrder=u,f.renderOrder=o.renderOrder,f.z=d,f.group=p),t++,f}return{opaque:i,transmissive:r,transparent:a,init:function(){t=0,i.length=0,r.length=0,a.length=0},push:function(o,l,c,u,d,p,f){f.reversedDepth===!0&&(d=-d);let h=s(o,l,c,u,d,p);c.transmission>0?r.push(h):c.transparent===!0?a.push(h):i.push(h)},unshift:function(o,l,c,u,d,p){let f=s(o,l,c,u,d,p);c.transmission>0?r.unshift(f):c.transparent===!0?a.unshift(f):i.unshift(f)},finish:function(){for(let o=t,l=e.length;o<l;o++){let c=e[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){i.length>1&&i.sort(o||e_),r.length>1&&r.sort(l||Oh),a.length>1&&a.sort(l||Oh)}}}function t_(){let e=new WeakMap;return{get:function(t,i){let r=e.get(t),a;return r===void 0?(a=new Fh,e.set(t,[a])):i>=r.length?(a=new Fh,r.push(a)):a=r[i],a},dispose:function(){e=new WeakMap}}}function i_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new j,color:new Xe};break;case"SpotLight":i={position:new j,direction:new j,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new j,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new j,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":i={color:new Xe,position:new j,halfWidth:new j,halfHeight:new j}}return e[t.id]=i,i}}}function a_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function n_(e){let t=new i_,i=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"SunLight":case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new j,n=new nt,s=new nt;return{setup:function(o){let l=0,c=0,u=0,d=0,p=0,f=0,h=0,m=0,y=0,_=0,x=0,g=0,v=0,b=0,M=0,R=0;o.sort(a_);for(let C=0,D=o.length;C<D;C++){let L=o[C],z=L.color,k=L.intensity,H=L.distance,F=null;if(L.shadow&&L.shadow.map&&(F=L.shadow.map.texture.format===1030?L.shadow.map.texture:L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)l+=z.r*k,c+=z.g*k,u+=z.b*k;else if(L.isSunLight){let O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let A=L.shadow,B=i.get(L);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize.copy(A.mapSize).multiply(A.getFrameExtents()),r.sunShadow[p]=B,r.sunShadowMap[p]=F;let Z=A.getViewportCount();for(let W=0;W<Z;W++)r.sunShadowMatrix[f+W]=A.getMatrix(W),r.sunShadowCascade[f+W]=A._cascadeData[W];f+=Z,p++}r.sun[d]=O,d++}else if(L.isDirectionalLight){let O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let A=L.shadow,B=i.get(L);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize=A.mapSize,r.directionalShadow[h]=B,r.directionalShadowMap[h]=F,r.directionalShadowMatrix[h]=L.shadow.matrix,g++}r.directional[h]=O,h++}else if(L.isSpotLight){let O=t.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(z).multiplyScalar(k),O.distance=H,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,r.spot[y]=O;let A=L.shadow;if(L.map&&(r.spotLightMap[M]=L.map,M++,A.updateMatrices(L),L.castShadow&&R++),r.spotLightMatrix[y]=A.matrix,L.castShadow){let B=i.get(L);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize=A.mapSize,r.spotShadow[y]=B,r.spotShadowMap[y]=F,b++}y++}else if(L.isRectAreaLight){let O=t.get(L);O.color.copy(z).multiplyScalar(k),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),r.rectArea[_]=O,_++}else if(L.isPointLight){let O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){let A=L.shadow,B=i.get(L);B.shadowIntensity=A.intensity,B.shadowBias=A.bias,B.shadowNormalBias=A.normalBias,B.shadowRadius=A.radius,B.shadowMapSize=A.mapSize,B.shadowCameraNear=A.camera.near,B.shadowCameraFar=A.camera.far,r.pointShadow[m]=B,r.pointShadowMap[m]=F,r.pointShadowMatrix[m]=L.shadow.matrix,v++}r.point[m]=O,m++}else if(L.isHemisphereLight){let O=t.get(L);O.skyColor.copy(L.color).multiplyScalar(k),O.groundColor.copy(L.groundColor).multiplyScalar(k),r.hemi[x]=O,x++}}_>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=pe.LTC_FLOAT_1,r.rectAreaLTC2=pe.LTC_FLOAT_2):(r.rectAreaLTC1=pe.LTC_HALF_1,r.rectAreaLTC2=pe.LTC_HALF_2)),r.ambient[0]=l,r.ambient[1]=c,r.ambient[2]=u;let T=r.hash;(T.sunLength!==d||T.directionalLength!==h||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==_||T.hemiLength!==x||T.numSunShadows!==p||T.numDirectionalShadows!==g||T.numPointShadows!==v||T.numSpotShadows!==b||T.numSpotMaps!==M)&&(r.sun.length=d,r.directional.length=h,r.spot.length=y,r.rectArea.length=_,r.point.length=m,r.hemi.length=x,r.sunShadow.length=p,r.sunShadowMap.length=p,r.sunShadowMatrix.length=f,r.sunShadowCascade.length=f,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=v,r.pointShadowMap.length=v,r.pointShadowMatrix.length=v,r.spotShadow.length=b,r.spotShadowMap.length=b,r.spotLightMatrix.length=b+M-R,r.spotLightMap.length=M,r.numSpotLightShadowsWithMaps=R,T.sunLength=d,T.directionalLength=h,T.pointLength=m,T.spotLength=y,T.rectAreaLength=_,T.hemiLength=x,T.numSunShadows=p,T.numDirectionalShadows=g,T.numPointShadows=v,T.numSpotShadows=b,T.numSpotMaps=M,r.version=r_++)},setupView:function(o,l){let c=0,u=0,d=0,p=0,f=0,h=0,m=l.matrixWorldInverse;for(let y=0,_=o.length;y<_;y++){let x=o[y];if(x.isSunLight){let g=r.sun[c];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(m),c++}else if(x.isDirectionalLight){let g=r.directional[u];g.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(a),g.direction.transformDirection(m),u++}else if(x.isSpotLight){let g=r.spot[p];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(a),g.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let g=r.rectArea[f];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),s.identity(),n.copy(x.matrixWorld),n.premultiply(m),s.extractRotation(n),g.halfWidth.set(x.width*.5,0,0),g.halfHeight.set(0,x.height*.5,0),g.halfWidth.applyMatrix4(s),g.halfHeight.applyMatrix4(s),f++}else if(x.isPointLight){let g=r.point[d];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let g=r.hemi[h];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(m),h++}}},state:r}}function Bh(e){let t=new n_(e),i=[],r=[],a=[],n={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(s){n.camera=s,i.length=0,r.length=0,a.length=0},state:n,setupLights:function(){t.setup(i),a.sort((s,o)=>s.priority-o.priority||s.id-o.id)},setupLightsView:function(s){t.setupView(i,s)},pushLight:function(s){s.isLightProbeGrid?a.push(s):i.push(s)},pushShadow:function(s){r.push(s)}}}function s_(e){let t=new WeakMap;return{get:function(i,r=0){let a=t.get(i),n;return a===void 0?(n=new Bh(e),t.set(i,[n])):r>=a.length?(n=new Bh(e),a.push(n)):n=a[r],n},dispose:function(){t=new WeakMap}}}function h_(e,t,i){let r=new xa,a=new Ke,n=new Ke,s=new lt,o=new rg,l=new ag,c={},u=i.maxTextureSize,d={0:1,1:0,2:2},p=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:o_,fragmentShader:l_}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let h=new Ht;h.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new si(h,p),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(M,R,T){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||M.length===0)return;this.type===2&&(Re("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);let C=e.getRenderTarget(),D=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),z=e.state;z.setBlending(0),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=_!==this.type;k&&R.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(F=>F.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,F=M.length;H<F;H++){let O=M[H],A=O.shadow;if(A===void 0){Re("WebGLShadowMap:",O,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;a.copy(A.mapSize);let B=A.getFrameExtents();a.multiply(B),n.copy(A.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(n.x=Math.floor(u/B.x),a.x=n.x*B.x,A.mapSize.x=n.x),a.y>u&&(n.y=Math.floor(u/B.y),a.y=n.y*B.y,A.mapSize.y=n.y));let Z=e.state.buffers.depth.getReversed();if(A.camera._reversedDepth=Z,A.map===null||k===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===3){if(O.isPointLight){Re("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Oi(a.x,a.y,{format:to,type:Ir,minFilter:Ai,magFilter:Ai,generateMipmaps:!1}),A.map.texture.name=O.name+".shadowMap",A.map.depthTexture=new qa(a.x,a.y,Ao),A.map.depthTexture.name=O.name+".shadowMapDepth",A.map.depthTexture.format=Un,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Ft,A.map.depthTexture.magFilter=Ft}else O.isPointLight?(A.map=new Ec(a.x),A.map.depthTexture=new qd(a.x,ua)):(A.map=new Oi(a.x,a.y),A.map.depthTexture=new qa(a.x,a.y,ua)),A.map.depthTexture.name=O.name+".shadowMap",A.map.depthTexture.format=Un,this.type===1?(A.map.depthTexture.compareFunction=Z?518:515,A.map.depthTexture.minFilter=Ai,A.map.depthTexture.magFilter=Ai):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=Ft,A.map.depthTexture.magFilter=Ft);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==a.x||A.map.height!==a.y)&&A.map.setSize(a.x,a.y);let W=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();O.isPointLight!==!0&&A.updateMatrices(O,T);let U=A.camera.layers.mask&4294967294?A.camera.layers:T.layers;for(let q=0;q<W;q++){let Y=A.getCamera(q);if(O.isPointLight){let Q=A.camera,te=A.matrix,re=O.distance||Q.far;re!==Q.far&&(Q.far=re,Q.updateProjectionMatrix()),yn.setFromMatrixPosition(O.matrixWorld),Q.position.copy(yn),Al.copy(Q.position),Al.add(c_[q]),Q.up.copy(u_[q]),Q.lookAt(Al),Q.updateMatrixWorld(),te.makeTranslation(-yn.x,-yn.y,-yn.z),zh.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),A._frustum.setFromProjectionMatrix(zh,Q.coordinateSystem,Q.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)e.setRenderTarget(A.map,q),e.clear();else{q===0&&(e.setRenderTarget(A.map),e.clear());let Q=A.getViewport(q);s.set(n.x*Q.x,n.y*Q.y,n.x*Q.z,n.y*Q.w),z.viewport(s)}r=A.getFrustum(q),v(R,T,Y,O,U,this.type)}A.isPointLightShadow!==!0&&this.type===3&&x(A,T),A.needsUpdate=!1}_=this.type,y.needsUpdate=!1,e.setRenderTarget(C,D,L)};function x(M,R){let T=t.update(m);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Oi(a.x,a.y,{format:to,type:Ir}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,e.setRenderTarget(M.mapPass),e.clear(),e.renderBufferDirect(R,null,T,p,m,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,e.setRenderTarget(M.map),e.clear(),e.renderBufferDirect(R,null,T,f,m,null)}function g(M,R,T,C){let D=null,L=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)D=L;else if(D=T.isPointLight===!0?l:o,e.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let z=D.uuid,k=R.uuid,H=c[z];H===void 0&&(H={},c[z]=H);let F=H[k];F===void 0&&(F=D.clone(),H[k]=F,R.addEventListener("dispose",b)),D=F}if(D.visible=R.visible,D.wireframe=R.wireframe,C===3?D.side=R.shadowSide===null?R.side:R.shadowSide:D.side=R.shadowSide===null?d[R.side]:R.shadowSide,D.alphaMap=R.alphaMap,D.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,D.map=R.map,D.clipShadows=R.clipShadows,D.clippingPlanes=R.clippingPlanes,D.clipIntersection=R.clipIntersection,D.displacementMap=R.displacementMap,D.displacementScale=R.displacementScale,D.displacementBias=R.displacementBias,D.wireframeLinewidth=R.wireframeLinewidth,D.linewidth=R.linewidth,T.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let z=e.properties.get(D);z.light=T}return D}function v(M,R,T,C,D,L){if(M.visible===!1)return;if(M.layers.test(D)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===3)&&(!M.frustumCulled||M.intersectsFrustum(r))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let k=t.update(M),H=M.material;if(Array.isArray(H)){let F=k.groups;for(let O=0,A=F.length;O<A;O++){let B=F[O],Z=H[B.materialIndex];if(Z&&Z.visible){let W=g(M,Z,C,L);M.onBeforeShadow(e,M,R,T,k,W,B),e.renderBufferDirect(T,null,k,W,M,B),M.onAfterShadow(e,M,R,T,k,W,B)}}}else if(H.visible){let F=g(M,H,C,L);M.onBeforeShadow(e,M,R,T,k,F,null),e.renderBufferDirect(T,null,k,F,M,null),M.onAfterShadow(e,M,R,T,k,F,null)}}let z=M.children;for(let k=0,H=z.length;k<H;k++)v(z[k],R,T,C,D,L)}function b(M){M.target.removeEventListener("dispose",b);for(let R in c){let T=c[R],C=M.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function d_(e,t){let i=new function(){let V=!1,oe=new lt,w=null,S=new lt(0,0,0,0);return{setMask:function(I){w!==I&&!V&&(e.colorMask(I,I,I,I),w=I)},setLocked:function(I){V=I},setClear:function(I,K,X,ne,se){se===!0&&(I*=ne,K*=ne,X*=ne),oe.set(I,K,X,ne),S.equals(oe)===!1&&(e.clearColor(I,K,X,ne),S.copy(oe))},reset:function(){V=!1,w=null,S.set(-1,0,0,0)}}},r=new function(){let V=!1,oe=!1,w=null,S=null,I=null;return{setReversed:function(K){if(oe!==K){let X=t.get("EXT_clip_control");K?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),oe=K;let ne=I;I=null,this.setClear(ne)}},getReversed:function(){return oe},setTest:function(K){K?te(e.DEPTH_TEST):re(e.DEPTH_TEST)},setMask:function(K){w!==K&&!V&&(e.depthMask(K),w=K)},setFunc:function(K){if(oe&&(K=Am[K]),S!==K){switch(K){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}S=K}},setLocked:function(K){V=K},setClear:function(K){I!==K&&(I=K,oe&&(K=1-K),e.clearDepth(K))},reset:function(){V=!1,w=null,S=null,I=null,oe=!1}}},a=new function(){let V=!1,oe=null,w=null,S=null,I=null,K=null,X=null,ne=null,se=null;return{setTest:function(N){V||(N?te(e.STENCIL_TEST):re(e.STENCIL_TEST))},setMask:function(N){oe!==N&&!V&&(e.stencilMask(N),oe=N)},setFunc:function(N,P,Te){(w!==N||S!==P||I!==Te)&&(e.stencilFunc(N,P,Te),w=N,S=P,I=Te)},setOp:function(N,P,Te){(K!==N||X!==P||ne!==Te)&&(e.stencilOp(N,P,Te),K=N,X=P,ne=Te)},setLocked:function(N){V=N},setClear:function(N){se!==N&&(e.clearStencil(N),se=N)},reset:function(){V=!1,oe=null,w=null,S=null,I=null,K=null,X=null,ne=null,se=null}}},n={},s=new WeakMap,o={},l={},c={},u=new WeakMap,d=[],p=null,f=!1,h=null,m=null,y=null,_=null,x=null,g=null,v=null,b=new Xe(0,0,0),M=0,R=!1,T=null,C=null,D=null,L=null,z=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,F=0,O=e.getParameter(e.VERSION);O.indexOf("WebGL")===-1?O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),H=F>=2):(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),H=F>=1);let A=null,B={},Z=e.getParameter(e.SCISSOR_BOX),W=e.getParameter(e.VIEWPORT),U=new lt().fromArray(Z),q=new lt().fromArray(W);function Y(V,oe,w,S){let I=new Uint8Array(4),K=e.createTexture();e.bindTexture(V,K),e.texParameteri(V,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(V,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let X=0;X<w;X++)V===e.TEXTURE_3D||V===e.TEXTURE_2D_ARRAY?e.texImage3D(oe,0,e.RGBA,1,1,S,0,e.RGBA,e.UNSIGNED_BYTE,I):e.texImage2D(oe+X,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,I);return K}let Q={};Q[e.TEXTURE_2D]=Y(e.TEXTURE_2D,e.TEXTURE_2D,1),Q[e.TEXTURE_CUBE_MAP]=Y(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[e.TEXTURE_2D_ARRAY]=Y(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Q[e.TEXTURE_3D]=Y(e.TEXTURE_3D,e.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),te(e.DEPTH_TEST),r.setFunc(3),ue(!1),ge(1),te(e.CULL_FACE),le(0);function te(V){o[V]!==!0&&(e.enable(V),o[V]=!0)}function re(V){o[V]!==!1&&(e.disable(V),o[V]=!1)}let J={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};J[103]=e.MIN,J[104]=e.MAX;let ee={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function le(V,oe,w,S,I,K,X,ne,se,N){if(V===0)f===!0&&(re(e.BLEND),f=!1);else if(f===!1&&(te(e.BLEND),f=!0),V!==5){if(V!==h||N!==R){if((m!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),m=100,x=100),N)switch(V){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Le("WebGLState: Invalid blending: ",V)}else switch(V){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Le("WebGLState: Invalid blending: ",V)}y=null,_=null,g=null,v=null,b.set(0,0,0),M=0,h=V,R=N}}else I||(I=oe),K||(K=w),X||(X=S),(oe!==m||I!==x)&&(e.blendEquationSeparate(J[oe],J[I]),m=oe,x=I),(w!==y||S!==_||K!==g||X!==v)&&(e.blendFuncSeparate(ee[w],ee[S],ee[K],ee[X]),y=w,_=S,g=K,v=X),(ne.equals(b)===!1||se!==M)&&(e.blendColor(ne.r,ne.g,ne.b,se),b.copy(ne),M=se),h=V,R=!1}function ue(V){T!==V&&(V?e.frontFace(e.CW):e.frontFace(e.CCW),T=V)}function ge(V){V===0?re(e.CULL_FACE):(te(e.CULL_FACE),V!==C&&(V===1?e.cullFace(e.BACK):V===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),C=V}function ye(V,oe,w){V?(te(e.POLYGON_OFFSET_FILL),(L!==oe||z!==w)&&(L=oe,z=w,r.getReversed()&&(oe=-oe,w=-w),e.polygonOffset(oe,w))):re(e.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:r,stencil:a},enable:te,disable:re,bindFramebuffer:function(V,oe){return V===e.FRAMEBUFFER?c[e.DRAW_FRAMEBUFFER]===oe&&c[e.READ_FRAMEBUFFER]===oe?!1:(e.bindFramebuffer(e.FRAMEBUFFER,oe),c[e.DRAW_FRAMEBUFFER]=oe,c[e.READ_FRAMEBUFFER]=oe,!0):c[V]!==oe&&(e.bindFramebuffer(V,oe),c[V]=oe,!0)},getBoundFramebuffer:function(V){return V===e.FRAMEBUFFER&&(V=e.DRAW_FRAMEBUFFER),c[V]||null},drawBuffers:function(V,oe){let w=d,S=!1;if(V){(w=u.get(oe))===void 0&&(w=[],u.set(oe,w));let I=V.textures;if(w.length!==I.length||w[0]!==e.COLOR_ATTACHMENT0){for(let K=0,X=I.length;K<X;K++)w[K]=e.COLOR_ATTACHMENT0+K;w.length=I.length,S=!0}}else w[0]!==e.BACK&&(w[0]=e.BACK,S=!0);S&&e.drawBuffers(w)},useProgram:function(V){return p!==V&&(e.useProgram(V),p=V,!0)},setBlending:le,setMaterial:function(V,oe){V.side===2?re(e.CULL_FACE):te(e.CULL_FACE);let w=V.side===1;oe&&(w=!w),ue(w),V.blending===1&&V.transparent===!1?le(0):le(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),i.setMask(V.colorWrite);let S=V.stencilWrite;a.setTest(S),S&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ye(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?te(e.SAMPLE_ALPHA_TO_COVERAGE):re(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ue,setCullFace:ge,setLineWidth:function(V){V!==D&&(H&&e.lineWidth(V),D=V)},setPolygonOffset:ye,setScissorTest:function(V){V?te(e.SCISSOR_TEST):re(e.SCISSOR_TEST)},activeTexture:function(V){V===void 0&&(V=e.TEXTURE0+k-1),A!==V&&(e.activeTexture(V),A=V)},bindTexture:function(V,oe,w){w===void 0&&(w=A===null?e.TEXTURE0+k-1:A);let S=B[w];S===void 0&&(S={type:void 0,texture:void 0},B[w]=S),(S.type!==V||S.texture!==oe)&&(A!==w&&(e.activeTexture(w),A=w),e.bindTexture(V,oe||Q[V]),S.type=V,S.texture=oe)},unbindTexture:function(){let V=B[A];V!==void 0&&V.type!==void 0&&(e.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(V){Le("WebGLState:",V)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(V){Le("WebGLState:",V)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(V){Le("WebGLState:",V)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(V){Le("WebGLState:",V)}},pixelStorei:function(V,oe){l[V]!==oe&&(e.pixelStorei(V,oe),l[V]=oe)},getParameter:function(V){return l[V]===void 0?e.getParameter(V):l[V]},updateUBOMapping:function(V,oe){let w=s.get(oe);w===void 0&&(w=new WeakMap,s.set(oe,w));let S=w.get(V);S===void 0&&(S=e.getUniformBlockIndex(oe,V.name),e.uniformBlockBinding(oe,S,S),w.set(V,S))},uniformBlockBinding:function(V,oe,w){let S=s.get(oe).get(V);n[S]!==w&&(e.bindBufferBase(e.UNIFORM_BUFFER,S,w),n[S]=w)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(V){Le("WebGLState:",V)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(V){Le("WebGLState:",V)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(V){Le("WebGLState:",V)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(V){Le("WebGLState:",V)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(V){Le("WebGLState:",V)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(V){Le("WebGLState:",V)}},scissor:function(V){U.equals(V)===!1&&(e.scissor(V.x,V.y,V.z,V.w),U.copy(V))},viewport:function(V){q.equals(V)===!1&&(e.viewport(V.x,V.y,V.z,V.w),q.copy(V))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),o={},l={},A=null,B={},c={},n={},u=new WeakMap,d=[],p=null,f=!1,h=null,m=null,y=null,_=null,x=null,g=null,v=null,b=new Xe(0,0,0),M=0,R=!1,T=null,C=null,D=null,L=null,z=null,U.set(0,0,e.canvas.width,e.canvas.height),q.set(0,0,e.canvas.width,e.canvas.height),i.reset(),r.reset(),a.reset()}}}function p_(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,u=new WeakMap,d=new Set,p,f=new WeakMap,h=new Set,m=new FinalizationRegistry(w=>h.delete(w)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,S){return y?new OffscreenCanvas(w,S):On("canvas")}function x(w,S,I){let K=1,X=oe(w);if((X.width>I||X.height>I)&&(K=I/Math.max(X.width,X.height)),K<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ne=Math.floor(K*X.width),se=Math.floor(K*X.height);p===void 0&&(p=_(ne,se));let N=S?_(ne,se):p;return N.width=ne,N.height=se,N.getContext("2d").drawImage(w,0,0,ne,se),Re("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+ne+"x"+se+")."),N}return"data"in w&&Re("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),w}return w}function g(w){return w.type===1015&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function v(w){e.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function M(w,S,I,K,X,ne=!1){if(w!==null){if(e[w]!==void 0)return e[w];Re("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let se;K&&((se=t.get("EXT_texture_norm16"))||Re("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let N=S;if(S===e.RED&&(I===e.FLOAT&&(N=e.R32F),I===e.HALF_FLOAT&&(N=e.R16F),I===e.UNSIGNED_BYTE&&(N=e.R8),I===e.UNSIGNED_SHORT&&se&&(N=se.R16_EXT),I===e.SHORT&&se&&(N=se.R16_SNORM_EXT)),S===e.RED_INTEGER&&(I===e.UNSIGNED_BYTE&&(N=e.R8UI),I===e.UNSIGNED_SHORT&&(N=e.R16UI),I===e.UNSIGNED_INT&&(N=e.R32UI),I===e.BYTE&&(N=e.R8I),I===e.SHORT&&(N=e.R16I),I===e.INT&&(N=e.R32I)),S===e.RG&&(I===e.FLOAT&&(N=e.RG32F),I===e.HALF_FLOAT&&(N=e.RG16F),I===e.UNSIGNED_BYTE&&(N=e.RG8),I===e.UNSIGNED_SHORT&&se&&(N=se.RG16_EXT),I===e.SHORT&&se&&(N=se.RG16_SNORM_EXT)),S===e.RG_INTEGER&&(I===e.UNSIGNED_BYTE&&(N=e.RG8UI),I===e.UNSIGNED_SHORT&&(N=e.RG16UI),I===e.UNSIGNED_INT&&(N=e.RG32UI),I===e.BYTE&&(N=e.RG8I),I===e.SHORT&&(N=e.RG16I),I===e.INT&&(N=e.RG32I)),S===e.RGB_INTEGER&&(I===e.UNSIGNED_BYTE&&(N=e.RGB8UI),I===e.UNSIGNED_SHORT&&(N=e.RGB16UI),I===e.UNSIGNED_INT&&(N=e.RGB32UI),I===e.BYTE&&(N=e.RGB8I),I===e.SHORT&&(N=e.RGB16I),I===e.INT&&(N=e.RGB32I)),S===e.RGBA_INTEGER&&(I===e.UNSIGNED_BYTE&&(N=e.RGBA8UI),I===e.UNSIGNED_SHORT&&(N=e.RGBA16UI),I===e.UNSIGNED_INT&&(N=e.RGBA32UI),I===e.BYTE&&(N=e.RGBA8I),I===e.SHORT&&(N=e.RGBA16I),I===e.INT&&(N=e.RGBA32I)),S===e.RGB&&(I===e.UNSIGNED_SHORT&&se&&(N=se.RGB16_EXT),I===e.SHORT&&se&&(N=se.RGB16_SNORM_EXT),I===e.UNSIGNED_INT_5_9_9_9_REV&&(N=e.RGB9_E5),I===e.UNSIGNED_INT_10F_11F_11F_REV&&(N=e.R11F_G11F_B10F)),S===e.RGBA){let P=ne?ro:qe.getTransfer(X);I===e.FLOAT&&(N=e.RGBA32F),I===e.HALF_FLOAT&&(N=e.RGBA16F),I===e.UNSIGNED_BYTE&&(N=P==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),I===e.UNSIGNED_SHORT&&se&&(N=se.RGBA16_EXT),I===e.SHORT&&se&&(N=se.RGBA16_SNORM_EXT),I===e.UNSIGNED_SHORT_4_4_4_4&&(N=e.RGBA4),I===e.UNSIGNED_SHORT_5_5_5_1&&(N=e.RGB5_A1)}return(N===e.R16F||N===e.R32F||N===e.RG16F||N===e.RG32F||N===e.RGBA16F||N===e.RGBA32F)&&t.get("EXT_color_buffer_float"),N}function R(w,S){let I;return w?S===null||S===1014||S===1020?I=e.DEPTH24_STENCIL8:S===1015?I=e.DEPTH32F_STENCIL8:S===1012&&(I=e.DEPTH24_STENCIL8,Re("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===1014||S===1020?I=e.DEPTH_COMPONENT24:S===1015?I=e.DEPTH_COMPONENT32F:S===1012&&(I=e.DEPTH_COMPONENT16),I}function T(w,S){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==1003&&w.minFilter!==1006?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function C(w){let S=new WeakRef(w);r.get(w).__ref=S,h.add(S),m.register(w,S,S)}function D(w){let S=r.get(w).__ref;S!==void 0&&(h.delete(S),m.unregister(S))}function L(w){k(w.target)}function z(w){H(w.target)}function k(w){w.removeEventListener("dispose",L),D(w),(function(S){let I=r.get(S);if(I.__webglInit===void 0)return;let K=S.source,X=f.get(K);if(X){let ne=X[I.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&F(S),Object.keys(X).length===0&&f.delete(K)}r.remove(S)})(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&d.delete(w)}function H(w){w.removeEventListener("dispose",z),D(w),(function(S){let I=r.get(S);I.__depthDisposeCallback&&I.__depthDisposeCallback();let K=S.depthTexture;if(K&&K.renderTarget===S&&k(K),S.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(I.__webglFramebuffer[ne]))for(let se=0;se<I.__webglFramebuffer[ne].length;se++)e.deleteFramebuffer(I.__webglFramebuffer[ne][se]);else e.deleteFramebuffer(I.__webglFramebuffer[ne]);I.__webglDepthbuffer&&e.deleteRenderbuffer(I.__webglDepthbuffer[ne])}else{if(Array.isArray(I.__webglFramebuffer))for(let ne=0;ne<I.__webglFramebuffer.length;ne++)e.deleteFramebuffer(I.__webglFramebuffer[ne]);else e.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&e.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&e.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ne=0;ne<I.__webglColorRenderbuffer.length;ne++)I.__webglColorRenderbuffer[ne]&&e.deleteRenderbuffer(I.__webglColorRenderbuffer[ne]);I.__webglDepthRenderbuffer&&e.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let X=S.textures;for(let ne=0,se=X.length;ne<se;ne++){let N=r.get(X[ne]);N.__webglTexture&&(e.deleteTexture(N.__webglTexture),s.memory.textures--),r.remove(X[ne])}r.remove(S)})(w)}function F(w){let S=r.get(w);e.deleteTexture(S.__webglTexture);let I=w.source,K=f.get(I);delete K[S.__cacheKey],s.memory.textures--}let O=0;function A(w,S){let I=r.get(w);if(w.isVideoTexture&&(function(K){let X=s.render.frame;u.get(K)!==X&&(u.set(K,X),K.update())})(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&I.__version!==w.version){let K=w.image;if(K===null)Re("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Re("WebGLRenderer: Texture marked for update but image is incomplete");else{te(I,w,S);return}}else w.isExternalTexture&&(I.__webglTexture=w.sourceTexture?w.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,I.__webglTexture,e.TEXTURE0+S)}function B(w,S){let I=r.get(w);w.version>0&&I.__version!==w.version?(function(K,X,ne){if(X.image.length!==6)return;let se=Y(K,X),N=X.source;i.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture,e.TEXTURE0+ne);let P=r.get(N);if(N.version!==P.__version||se===!0){i.activeTexture(e.TEXTURE0+ne);let Te=qe.getPrimaries(qe.workingColorSpace),we=X.colorSpace===""?null:qe.getPrimaries(X.colorSpace),me=X.colorSpace===""||Te===we?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,X.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,X.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let ce=X.isCompressedTexture||X.image[0].isCompressedTexture,Ge=X.image[0]&&X.image[0].isDataTexture,_e=[];for(let ve=0;ve<6;ve++)!ce&&!Ge?_e[ve]=x(X.image[ve],!0,a.maxCubemapSize):_e[ve]=Ge?X.image[ve].image:X.image[ve],_e[ve]=V(X,_e[ve]);let Ee=_e[0],We=n.convert(X.format,X.colorSpace),he=n.convert(X.type),Ae=M(X.internalFormat,We,he,X.normalized,X.colorSpace),Be=X.isVideoTexture!==!0,tt=P.__version===void 0||se===!0,$e=N.dataReady,Nt=T(X,Ee),ht;if(q(e.TEXTURE_CUBE_MAP,X),X.isDepthTexture){if(Ae=R(X.format===eo,X.type),tt)if(Be)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ae,Ee.width,Ee.height);else for(let ve=0;ve<6;ve++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ae,Ee.width,Ee.height,0,We,he,null)}else if(ce){Be&&tt&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Nt,Ae,Ee.width,Ee.height);for(let ve=0;ve<6;ve++){ht=_e[ve].mipmaps;for(let He=0;He<ht.length;He++){let Pe=ht[He];X.format===1023?Be?$e&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He,0,0,Pe.width,Pe.height,We,he,Pe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He,Ae,Pe.width,Pe.height,0,We,he,Pe.data):We===null?Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?$e&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He,0,0,Pe.width,Pe.height,We,Pe.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He,Ae,Pe.width,Pe.height,0,Pe.data)}}}else{if(ht=X.mipmaps,Be&&tt){ht.length>0&&Nt++;let ve=oe(_e[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Nt,Ae,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Ge){Be?$e&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,_e[ve].width,_e[ve].height,We,he,_e[ve].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ae,_e[ve].width,_e[ve].height,0,We,he,_e[ve].data);for(let He=0;He<ht.length;He++){let Pe=ht[He].image[ve].image;Be?$e&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He+1,0,0,Pe.width,Pe.height,We,he,Pe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He+1,Ae,Pe.width,Pe.height,0,We,he,Pe.data)}}else{Be?$e&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,We,he,_e[ve]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ae,We,he,_e[ve]);for(let He=0;He<ht.length;He++){let Pe=ht[He];Be?$e&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He+1,0,0,We,he,Pe.image[ve]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,He+1,Ae,We,he,Pe.image[ve])}}}g(X)&&X.mipmapsAutoUpdate===!0&&v(e.TEXTURE_CUBE_MAP),P.__version=N.version,X.onUpdate&&X.onUpdate(X)}K.__version=X.version})(I,w,S):i.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+S)}let Z={[Vl]:e.REPEAT,[ur]:e.CLAMP_TO_EDGE,[Hl]:e.MIRRORED_REPEAT},W={[Ft]:e.NEAREST,[Ru]:e.NEAREST_MIPMAP_NEAREST,[Nf]:e.NEAREST_MIPMAP_LINEAR,[Ai]:e.LINEAR,[If]:e.LINEAR_MIPMAP_NEAREST,[wo]:e.LINEAR_MIPMAP_LINEAR},U={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function q(w,S){let I=S.magFilter,K=S.minFilter;if(S.type===1015&&S.format!==1026&&S.format!==1027&&t.has("OES_texture_float_linear")===!1&&((I!==1003||K!==1003&&K!==1004)&&hr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),I=Ft,K=K!==1003&&K!==1006&&S.mipmaps.length>0?Ru:Ft),e.texParameteri(w,e.TEXTURE_WRAP_S,Z[S.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,Z[S.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,Z[S.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,W[I]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,W[K]),S.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,U[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===1003||S.minFilter!==1005&&S.minFilter!==1008||S.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||r.get(S).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),r.get(S).__currentAnisotropy=S.anisotropy}}}function Y(w,S){let I=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",L),C(S));let K=S.source,X=f.get(K);X===void 0&&(X={},f.set(K,X));let ne=(function(se){let N=[];return N.push(se.wrapS),N.push(se.wrapT),N.push(se.wrapR||0),N.push(se.magFilter),N.push(se.minFilter),N.push(se.anisotropy),N.push(se.internalFormat),N.push(se.format),N.push(se.type),N.push(se.generateMipmaps),N.push(se.mipmapsAutoUpdate),N.push(se.premultiplyAlpha),N.push(se.flipY),N.push(se.unpackAlignment),N.push(se.colorSpace),N.join()})(S);if(ne!==w.__cacheKey){X[ne]===void 0&&(X[ne]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,I=!0),X[ne].usedTimes++;let se=X[w.__cacheKey];se!==void 0&&(X[w.__cacheKey].usedTimes--,se.usedTimes===0&&F(S)),w.__cacheKey=ne,w.__webglTexture=X[ne].texture}return I}function Q(w,S,I){return Math.floor(Math.floor(w/I)/S)}function te(w,S,I){let K=e.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=e.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=e.TEXTURE_3D);let X=Y(w,S),ne=S.source;i.bindTexture(K,w.__webglTexture,e.TEXTURE0+I);let se=r.get(ne);if(ne.version!==se.__version||X===!0){if(i.activeTexture(e.TEXTURE0+I),!(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)){let he=qe.getPrimaries(qe.workingColorSpace),Ae=S.colorSpace===""?null:qe.getPrimaries(S.colorSpace),Be=S.colorSpace===""||he===Ae?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}i.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let N=x(S.image,!1,a.maxTextureSize);N=V(S,N);let P=n.convert(S.format,S.colorSpace),Te=n.convert(S.type),we=M(S.internalFormat,P,Te,S.normalized,S.colorSpace,S.isVideoTexture);q(K,S);let me,ce=S.mipmaps,Ge=S.isVideoTexture!==!0,_e=se.__version===void 0||X===!0,Ee=ne.dataReady,We=T(S,N);if(S.isDepthTexture)we=R(S.format===eo,S.type),_e&&(Ge?i.texStorage2D(e.TEXTURE_2D,1,we,N.width,N.height):i.texImage2D(e.TEXTURE_2D,0,we,N.width,N.height,0,P,Te,null));else if(S.isDataTexture)if(ce.length>0){Ge&&_e&&i.texStorage2D(e.TEXTURE_2D,We,we,ce[0].width,ce[0].height);for(let he=0,Ae=ce.length;he<Ae;he++)me=ce[he],Ge?Ee&&i.texSubImage2D(e.TEXTURE_2D,he,0,0,me.width,me.height,P,Te,me.data):i.texImage2D(e.TEXTURE_2D,he,we,me.width,me.height,0,P,Te,me.data);S.generateMipmaps=!1}else Ge?(_e&&i.texStorage2D(e.TEXTURE_2D,We,we,N.width,N.height),Ee&&(function(he,Ae,Be,tt){let $e=he.updateRanges;if($e.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,Ae.width,Ae.height,Be,tt,Ae.data);else{$e.sort((Pe,zt)=>Pe.start-zt.start);let Nt=0;for(let Pe=1;Pe<$e.length;Pe++){let zt=$e[Nt],kt=$e[Pe],xi=zt.start+zt.count,mt=Q(kt.start,Ae.width,4),Vt=Q(zt.start,Ae.width,4);kt.start<=xi+1&&mt===Vt&&Q(kt.start+kt.count-1,Ae.width,4)===mt?zt.count=Math.max(zt.count,kt.start+kt.count-zt.start):(++Nt,$e[Nt]=kt)}$e.length=Nt+1;let ht=i.getParameter(e.UNPACK_ROW_LENGTH),ve=i.getParameter(e.UNPACK_SKIP_PIXELS),He=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,Ae.width);for(let Pe=0,zt=$e.length;Pe<zt;Pe++){let kt=$e[Pe],xi=Math.floor(kt.start/4),mt=Math.ceil(kt.count/4),Vt=xi%Ae.width,kr=Math.floor(xi/Ae.width);i.pixelStorei(e.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(e.UNPACK_SKIP_ROWS,kr),i.texSubImage2D(e.TEXTURE_2D,0,Vt,kr,mt,1,Be,tt,Ae.data)}he.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,ht),i.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),i.pixelStorei(e.UNPACK_SKIP_ROWS,He)}})(S,N,P,Te)):i.texImage2D(e.TEXTURE_2D,0,we,N.width,N.height,0,P,Te,N.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ge&&_e&&i.texStorage3D(e.TEXTURE_2D_ARRAY,We,we,ce[0].width,ce[0].height,N.depth);for(let he=0,Ae=ce.length;he<Ae;he++)if(me=ce[he],S.format!==1023)if(P!==null)if(Ge){if(Ee)if(S.layerUpdates.size>0){let Be=mh(me.width,me.height,S.format,S.type);for(let tt of S.layerUpdates){let $e=me.data.subarray(tt*Be/me.data.BYTES_PER_ELEMENT,(tt+1)*Be/me.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,he,0,0,tt,me.width,me.height,1,P,$e)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,he,0,0,0,me.width,me.height,N.depth,P,me.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,he,we,me.width,me.height,N.depth,0,me.data,0,0);else Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?Ee&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,he,0,0,0,me.width,me.height,N.depth,P,Te,me.data):i.texImage3D(e.TEXTURE_2D_ARRAY,he,we,me.width,me.height,N.depth,0,P,Te,me.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Ge&&_e&&i.texStorage2D(e.TEXTURE_2D,We,we,ce[0].width,ce[0].height);for(let he=0,Ae=ce.length;he<Ae;he++)me=ce[he],S.format===1023?Ge?Ee&&i.texSubImage2D(e.TEXTURE_2D,he,0,0,me.width,me.height,P,Te,me.data):i.texImage2D(e.TEXTURE_2D,he,we,me.width,me.height,0,P,Te,me.data):P===null?Re("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?Ee&&i.compressedTexSubImage2D(e.TEXTURE_2D,he,0,0,me.width,me.height,P,me.data):i.compressedTexImage2D(e.TEXTURE_2D,he,we,me.width,me.height,0,me.data)}else if(S.isDataArrayTexture)if(Ge){if(_e&&i.texStorage3D(e.TEXTURE_2D_ARRAY,We,we,N.width,N.height,N.depth),Ee)if(S.layerUpdates.size>0){let he=mh(N.width,N.height,S.format,S.type);for(let Ae of S.layerUpdates){let Be=N.data.subarray(Ae*he/N.data.BYTES_PER_ELEMENT,(Ae+1)*he/N.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ae,N.width,N.height,1,P,Te,Be)}S.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,N.width,N.height,N.depth,P,Te,N.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,we,N.width,N.height,N.depth,0,P,Te,N.data);else if(S.isData3DTexture)Ge?(_e&&i.texStorage3D(e.TEXTURE_3D,We,we,N.width,N.height,N.depth),Ee&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,N.width,N.height,N.depth,P,Te,N.data)):i.texImage3D(e.TEXTURE_3D,0,we,N.width,N.height,N.depth,0,P,Te,N.data);else if(S.isFramebufferTexture){if(_e)if(Ge)i.texStorage2D(e.TEXTURE_2D,We,we,N.width,N.height);else{let he=N.width,Ae=N.height;for(let Be=0;Be<We;Be++)i.texImage2D(e.TEXTURE_2D,Be,we,he,Ae,0,P,Te,null),he>>=1,Ae>>=1}}else if(S.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let he=e.canvas,Ae;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),N.hasAttribute("drawable")||N.setAttribute("drawable",""),N.parentNode!==he){he.appendChild(N),d.add(S),he.onpaint=$e=>{let Nt=$e.changedElements;for(let ht of d)Nt.includes(ht.image)&&(ht.needsUpdate=!0)},he.requestPaint();return}try{Ae=he.getElementImageDefaultSize(N)}catch($e){if($e.name!=="InvalidStateError")throw $e;he.requestPaint();return}let Be=Math.ceil(Ae.width),tt=Math.ceil(Ae.height);if(Be===0||tt===0)return;(_e||w.__width!==Be||w.__height!==tt)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Be,tt,0,e.RGBA,e.UNSIGNED_BYTE,null),w.__width=Be,w.__height=tt),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,N,{width:Be,height:tt}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ce.length>0){if(Ge&&_e){let he=oe(ce[0]);i.texStorage2D(e.TEXTURE_2D,We,we,he.width,he.height)}for(let he=0,Ae=ce.length;he<Ae;he++)me=ce[he],Ge?Ee&&i.texSubImage2D(e.TEXTURE_2D,he,0,0,P,Te,me):i.texImage2D(e.TEXTURE_2D,he,we,P,Te,me);S.generateMipmaps=!1}else if(Ge){if(_e){let he=oe(N);i.texStorage2D(e.TEXTURE_2D,We,we,he.width,he.height)}Ee&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,P,Te,N)}else i.texImage2D(e.TEXTURE_2D,0,we,P,Te,N);g(S)&&S.mipmapsAutoUpdate===!0&&v(K),se.__version=ne.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function re(w,S,I,K,X,ne){let se=n.convert(I.format,I.colorSpace),N=n.convert(I.type),P=M(I.internalFormat,se,N,I.normalized,I.colorSpace),Te=r.get(S),we=r.get(I);if(we.__renderTarget=S,!Te.__hasExternalTextures){let me=Math.max(1,S.width>>ne),ce=Math.max(1,S.height>>ne);X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?i.texImage3D(X,ne,P,me,ce,S.depth,0,se,N,null):i.texImage2D(X,ne,P,me,ce,0,se,N,null)}i.bindFramebuffer(e.FRAMEBUFFER,w),ye(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,X,we.__webglTexture,0,ge(S)):(X===e.TEXTURE_2D||X>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,K,X,we.__webglTexture,ne),i.bindFramebuffer(e.FRAMEBUFFER,null)}function J(w,S,I){if(e.bindRenderbuffer(e.RENDERBUFFER,w),S.depthBuffer){let K=S.depthTexture,X=K&&K.isDepthTexture?K.type:null,ne=R(S.stencilBuffer,X),se=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ye(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(S),ne,S.width,S.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(S),ne,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,ne,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,se,e.RENDERBUFFER,w)}else{let K=S.textures;for(let X=0;X<K.length;X++){let ne=K[X],se=n.convert(ne.format,ne.colorSpace),N=n.convert(ne.type),P=M(ne.internalFormat,se,N,ne.normalized,ne.colorSpace);ye(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ge(S),P,S.width,S.height):I?e.renderbufferStorageMultisample(e.RENDERBUFFER,ge(S),P,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,P,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ee(w,S,I){let K=S.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=r.get(S.depthTexture);X.__renderTarget=S;let ne=K?S.depthTexture.image[0]:S.depthTexture.image;X.__webglTexture&&ne.width===S.width&&ne.height===S.height||(ne.width=S.width,ne.height=S.height,S.depthTexture.needsUpdate=!0),K?B(S.depthTexture,0):A(S.depthTexture,0);let se=X.__webglTexture,N=ge(S),P=K?e.TEXTURE_CUBE_MAP_POSITIVE_X+I:e.TEXTURE_2D,Te=S.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===1026)ye(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Te,P,se,0,N):e.framebufferTexture2D(e.FRAMEBUFFER,Te,P,se,0);else if(S.depthTexture.format===1027)ye(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Te,P,se,0,N):e.framebufferTexture2D(e.FRAMEBUFFER,Te,P,se,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(w){let S=r.get(w),I=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let K=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let X=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",X)};K.addEventListener("dispose",X),S.__depthDisposeCallback=X}S.__boundDepthTexture=K}if(w.depthTexture&&!S.__autoAllocateDepthBuffer)if(I)for(let K=0;K<6;K++)ee(S.__webglFramebuffer[K],w,K);else w.texture.mipmaps.length>0?ee(S.__webglFramebuffer[0],w,0):ee(S.__webglFramebuffer,w,0);else if(I){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=e.createRenderbuffer(),J(S.__webglDepthbuffer[K],w,!1);else{let X=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ne=S.__webglDepthbuffer[K];e.bindRenderbuffer(e.RENDERBUFFER,ne),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,ne)}}else if(w.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),J(S.__webglDepthbuffer,w,!1);else{let K=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,X)}i.bindFramebuffer(e.FRAMEBUFFER,null)}let ue=[];function ge(w){return Math.min(a.maxSamples,w.samples)}function ye(w){let S=r.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function V(w,S){let I=w.colorSpace,K=w.format,X=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||I!=="srgb-linear"&&I!==""&&(qe.getTransfer(I)==="srgb"?(K!==1023||X!==1009)&&Re("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Le("WebGLTextures: Unsupported texture color space:",I)),S}function oe(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=function(){let w=O;return w>=a.maxTextures&&Re("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+a.maxTextures),O+=1,w},this.resetTextureUnits=function(){O=0},this.getTextureUnits=function(){return O},this.setTextureUnits=function(w){O=w},this.setTexture2D=A,this.setTexture2DArray=function(w,S){let I=r.get(w);w.isRenderTargetTexture===!1&&w.version>0&&I.__version!==w.version?te(I,w,S):(w.isExternalTexture&&(I.__webglTexture=w.sourceTexture?w.sourceTexture:null),i.bindTexture(e.TEXTURE_2D_ARRAY,I.__webglTexture,e.TEXTURE0+S))},this.setTexture3D=function(w,S){let I=r.get(w);w.isRenderTargetTexture===!1&&w.version>0&&I.__version!==w.version?te(I,w,S):i.bindTexture(e.TEXTURE_3D,I.__webglTexture,e.TEXTURE0+S)},this.setTextureCube=B,this.rebindTextures=function(w,S,I){let K=r.get(w);S!==void 0&&re(K.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),I!==void 0&&le(w)},this.setupRenderTarget=function(w){let S=w.texture,I=r.get(w),K=r.get(S);w.addEventListener("dispose",z),C(w);let X=w.textures,ne=w.isWebGLCubeRenderTarget===!0,se=X.length>1;if(se||(K.__webglTexture===void 0&&(K.__webglTexture=e.createTexture()),K.__version=S.version,s.memory.textures++),ne){I.__webglFramebuffer=[];for(let N=0;N<6;N++)if(S.mipmaps.length>0){I.__webglFramebuffer[N]=[];for(let P=0;P<S.mipmaps.length;P++)I.__webglFramebuffer[N][P]=e.createFramebuffer()}else I.__webglFramebuffer[N]=e.createFramebuffer()}else{if(S.mipmaps.length>0){I.__webglFramebuffer=[];for(let N=0;N<S.mipmaps.length;N++)I.__webglFramebuffer[N]=e.createFramebuffer()}else I.__webglFramebuffer=e.createFramebuffer();if(se)for(let N=0,P=X.length;N<P;N++){let Te=r.get(X[N]);Te.__webglTexture===void 0&&(Te.__webglTexture=e.createTexture(),s.memory.textures++)}if(w.samples>0&&ye(w)===!1){I.__webglMultisampledFramebuffer=e.createFramebuffer(),I.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let N=0;N<X.length;N++){let P=X[N];I.__webglColorRenderbuffer[N]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,I.__webglColorRenderbuffer[N]);let Te=n.convert(P.format,P.colorSpace),we=n.convert(P.type),me=M(P.internalFormat,Te,we,P.normalized,P.colorSpace,w.isXRRenderTarget===!0),ce=ge(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,ce,me,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+N,e.RENDERBUFFER,I.__webglColorRenderbuffer[N])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(I.__webglDepthRenderbuffer=e.createRenderbuffer(),J(I.__webglDepthRenderbuffer,w,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ne){i.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture),q(e.TEXTURE_CUBE_MAP,S);for(let N=0;N<6;N++)if(S.mipmaps.length>0)for(let P=0;P<S.mipmaps.length;P++)re(I.__webglFramebuffer[N][P],w,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+N,P);else re(I.__webglFramebuffer[N],w,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+N,0);g(S)?v(e.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),i.unbindTexture()}else if(se){for(let N=0,P=X.length;N<P;N++){let Te=X[N],we=r.get(Te),me=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(me=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(me,we.__webglTexture),q(me,Te),re(I.__webglFramebuffer,w,Te,e.COLOR_ATTACHMENT0+N,me,0),g(Te)&&v(me)}i.unbindTexture()}else{let N=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(N=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(N,K.__webglTexture),q(N,S),S.mipmaps.length>0)for(let P=0;P<S.mipmaps.length;P++)re(I.__webglFramebuffer[P],w,S,e.COLOR_ATTACHMENT0,N,P);else re(I.__webglFramebuffer,w,S,e.COLOR_ATTACHMENT0,N,0);g(S)?v(N):S.mipmaps.length>0&&e.texParameteri(N,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),i.unbindTexture()}w.depthBuffer&&le(w)},this.updateRenderTargetMipmap=function(w){let S=w.textures;for(let I=0,K=S.length;I<K;I++){let X=S[I];if(g(X)&&X.mipmapsAutoUpdate===!0){let ne=b(w),se=r.get(X).__webglTexture;i.bindTexture(ne,se),v(ne),i.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(ye(w)===!1){let S=w.textures,I=w.width,K=w.height,X=e.COLOR_BUFFER_BIT,ne=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,se=r.get(w),N=S.length>1;if(N)for(let P=0;P<S.length;P++)i.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+P,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+P,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let P=0;P<S.length;P++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(X|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(X|=e.STENCIL_BUFFER_BIT)),N){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,se.__webglColorRenderbuffer[P]);let Te=r.get(S[P]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Te,0)}e.blitFramebuffer(0,0,I,K,0,0,I,K,X,e.NEAREST),l===!0&&(ue.length=0,ue.push(e.COLOR_ATTACHMENT0+P),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&ue.push(ne),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),N)for(let P=0;P<S.length;P++){i.bindFramebuffer(e.FRAMEBUFFER,se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+P,e.RENDERBUFFER,se.__webglColorRenderbuffer[P]);let Te=r.get(S[P]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+P,e.TEXTURE_2D,Te,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let S=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=re,this.useMultisampledRTT=ye,this.dispose=function(){for(let w of h){let S=w.deref();S!==void 0&&(S.isRenderTarget===!0?H(S):k(S))}h.clear(),d.clear()}}function f_(e,t){return{convert:function(i,r=""){let a,n=qe.getTransfer(r);if(i===1009)return e.UNSIGNED_BYTE;if(i===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===1010)return e.BYTE;if(i===1011)return e.SHORT;if(i===1012)return e.UNSIGNED_SHORT;if(i===1013)return e.INT;if(i===1014)return e.UNSIGNED_INT;if(i===1015)return e.FLOAT;if(i===1016)return e.HALF_FLOAT;if(i===1021)return e.ALPHA;if(i===1022)return e.RGB;if(i===1023)return e.RGBA;if(i===1026)return e.DEPTH_COMPONENT;if(i===1027)return e.DEPTH_STENCIL;if(i===1028)return e.RED;if(i===1029)return e.RED_INTEGER;if(i===1030)return e.RG;if(i===1031)return e.RG_INTEGER;if(i===1033)return e.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(n==="srgb")if((a=t.get("WEBGL_compressed_texture_s3tc_srgb"))!==null){if(i===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if((a=t.get("WEBGL_compressed_texture_s3tc"))!==null){if(i===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if((a=t.get("WEBGL_compressed_texture_pvrtc"))!==null){if(i===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496||i===37488||i===37489||i===37490||i===37491)if((a=t.get("WEBGL_compressed_texture_etc"))!==null){if(i===36196||i===37492)return n==="srgb"?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===37496)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===37488)return a.COMPRESSED_R11_EAC;if(i===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(i===37490)return a.COMPRESSED_RG11_EAC;if(i===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if((a=t.get("WEBGL_compressed_texture_astc"))!==null){if(i===37808)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return n==="srgb"?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if((a=t.get("EXT_texture_compression_bptc"))!==null){if(i===36492)return n==="srgb"?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if((a=t.get("EXT_texture_compression_rgtc"))!==null){if(i===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?e.UNSIGNED_INT_24_8:e[i]===void 0?null:e[i]}}}function M_(e,t){function i(a,n){a.matrixAutoUpdate===!0&&a.updateMatrix(),n.value.copy(a.matrix)}function r(a,n){a.opacity.value=n.opacity,n.color&&a.diffuse.value.copy(n.color),n.emissive&&a.emissive.value.copy(n.emissive).multiplyScalar(n.emissiveIntensity),n.map&&(a.map.value=n.map,i(n.map,a.mapTransform)),n.alphaMap&&(a.alphaMap.value=n.alphaMap,i(n.alphaMap,a.alphaMapTransform)),n.bumpMap&&(a.bumpMap.value=n.bumpMap,i(n.bumpMap,a.bumpMapTransform),a.bumpScale.value=n.bumpScale,n.side===1&&(a.bumpScale.value*=-1)),n.normalMap&&(a.normalMap.value=n.normalMap,i(n.normalMap,a.normalMapTransform),a.normalScale.value.copy(n.normalScale),n.side===1&&a.normalScale.value.negate()),n.displacementMap&&(a.displacementMap.value=n.displacementMap,i(n.displacementMap,a.displacementMapTransform),a.displacementScale.value=n.displacementScale,a.displacementBias.value=n.displacementBias),n.emissiveMap&&(a.emissiveMap.value=n.emissiveMap,i(n.emissiveMap,a.emissiveMapTransform)),n.specularMap&&(a.specularMap.value=n.specularMap,i(n.specularMap,a.specularMapTransform)),n.alphaTest>0&&(a.alphaTest.value=n.alphaTest);let s=t.get(n),o=s.envMap,l=s.envMapRotation;o&&(a.envMap.value=o,a.envMapRotation.value.setFromMatrix4(x_.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&a.envMapRotation.value.premultiply(hp),a.reflectivity.value=n.reflectivity,a.ior.value=n.ior,a.refractionRatio.value=n.refractionRatio),n.lightMap&&(a.lightMap.value=n.lightMap,a.lightMapIntensity.value=n.lightMapIntensity,i(n.lightMap,a.lightMapTransform)),n.aoMap&&(a.aoMap.value=n.aoMap,a.aoMapIntensity.value=n.aoMapIntensity,i(n.aoMap,a.aoMapTransform))}return{refreshFogUniforms:function(a,n){n.color.getRGB(a.fogColor.value,Qd(e)),n.isFog?(a.fogNear.value=n.near,a.fogFar.value=n.far):n.isFogExp2&&(a.fogDensity.value=n.density)},refreshMaterialUniforms:function(a,n,s,o,l){n.isNodeMaterial?n.uniformsNeedUpdate=!1:n.isMeshBasicMaterial?r(a,n):n.isMeshLambertMaterial?(r(a,n),n.envMap&&(a.envMapIntensity.value=n.envMapIntensity)):n.isMeshToonMaterial?(r(a,n),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(a,n)):n.isMeshPhongMaterial?(r(a,n),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(a,n),n.envMap&&(a.envMapIntensity.value=n.envMapIntensity)):n.isMeshStandardMaterial?(r(a,n),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,i(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,i(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(a,n),n.isMeshPhysicalMaterial&&(function(c,u,d){c.ior.value=u.ior,u.diffuseRoughness>0&&(c.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=u.diffuseRoughnessMap,i(u.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,i(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,i(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,i(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,i(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,i(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===1&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.retroreflectivity>0&&(c.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,i(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,i(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,i(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,i(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,i(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,i(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,i(u.specularIntensityMap,c.specularIntensityMapTransform))})(a,n,l)):n.isMeshMatcapMaterial?(r(a,n),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(a,n)):n.isMeshDepthMaterial?r(a,n):n.isMeshDistanceMaterial?(r(a,n),(function(c,u){let d=t.get(u).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(a,n)):n.isMeshNormalMaterial?r(a,n):n.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,i(u.map,c.mapTransform))})(a,n),n.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(a,n)):n.isPointsMaterial?(function(c,u,d,p){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*d,c.scale.value=p*.5,u.map&&(c.map.value=u.map,i(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,i(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(a,n,s,o):n.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,i(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,i(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(a,n):n.isShadowMaterial?(a.color.value.copy(n.color),a.opacity.value=n.opacity):n.isShaderMaterial&&(n.uniformsNeedUpdate=!1)}}}function y_(e,t,i,r){let a={},n={};function s(d,p,f,h){if((function(m,y,_,x){let g=m.value,v=y+"_"+_;if(Array.isArray(g)){x[v]===void 0&&(x[v]=[]);let b=x[v],M=!1;for(let R=0;R<g.length;R++)l(g[R],b,R)===!0&&(M=!0);return M}return l(g,x,v)})(d,p,f,h)===!0){let m=d.__offset,y=d.value;if(Array.isArray(y)){let _=0;for(let x=0;x<y.length;x++){let g=y[x],v=c(g,!0);o(g,d.__data,_),_+=v.storage/Float32Array.BYTES_PER_ELEMENT}}else o(y,d.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,m,d.__data)}}function o(d,p,f){typeof d=="number"||typeof d=="boolean"?p[f]=d:d.isMatrix3?(p[f]=d.elements[0],p[f+1]=d.elements[1],p[f+2]=d.elements[2],p[f+3]=0,p[f+4]=d.elements[3],p[f+5]=d.elements[4],p[f+6]=d.elements[5],p[f+7]=0,p[f+8]=d.elements[6],p[f+9]=d.elements[7],p[f+10]=d.elements[8],p[f+11]=0):ArrayBuffer.isView(d)?p.set(d.subarray(0,p.length-f),f):d.toArray(p,f)}function l(d,p,f){if(p[f]===void 0)return p[f]=typeof d=="number"||typeof d=="boolean"?d:ArrayBuffer.isView(d)?d.slice():d.clone(),!0;{let h=p[f];if(typeof d=="number"||typeof d=="boolean"){if(h!==d)return p[f]=d,!0}else{if(ArrayBuffer.isView(d))return!0;if(h.equals(d)===!1)return h.copy(d),!0}}return!1}function c(d,p){let f={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(f.boundary=4,f.storage=4):d.isVector2?(f.boundary=8,f.storage=8):d.isVector3||d.isColor?(f.boundary=16,f.storage=12):d.isVector4?(f.boundary=16,f.storage=16):d.isMatrix3?(f.boundary=16,f.storage=48):d.isMatrix4?(f.boundary=16,f.storage=64):d.isTexture?Re("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(d)?(f.boundary=16,f.storage=d.byteLength):Re("WebGLRenderer: Unsupported uniform value type.",d),p===!0&&(f.boundary=16,f.storage=Math.ceil(f.storage/16)*16),f}function u(d){let p=d.target;p.removeEventListener("dispose",u),e.deleteBuffer(a[p.id]),delete a[p.id],delete n[p.id]}return{bind:function(d,p){let f=p.program;r.uniformBlockBinding(d,f,a[d.id])},update:function(d,p){let f=a[d.id];f===void 0&&((function(y){let _=y.uniforms,x=0;for(let v=0,b=_.length;v<b;v++){let M=Array.isArray(_[v])?_[v]:[_[v]];for(let R=0,T=M.length;R<T;R++){let C=M[R],D=Array.isArray(C.value)?C.value:[C.value],L=Array.isArray(_[v])||Array.isArray(C.value),z=x;for(let k=0,H=D.length;k<H;k++){let F=c(D[k],L),O=x%16,A=O%F.boundary,B=O+A;x+=A,B!==0&&16-B<F.storage&&(x+=16-B),k===0&&(z=x),x+=F.storage}C.__data=new(C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array)((x-z)/Float32Array.BYTES_PER_ELEMENT),C.__offset=z}}let g=x%16;return g>0&&(x+=16-g),y.__size=x,y.__cache={},this})(d),f=(function(y){let _=e.createBuffer(),x=y.__size,g=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,x,g),e.bindBuffer(e.UNIFORM_BUFFER,null),_})(d),a[d.id]=f,d.addEventListener("dispose",u));let h=p.program;r.updateUBOMapping(d,h);let m=t.render.frame;n[d.id]!==m&&((function(y){let _=a[y.id],x=y.uniforms,g=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let v=0,b=x.length;v<b;v++){let M=x[v];if(Array.isArray(M))for(let R=0,T=M.length;R<T;R++)s(M[R],v,R,g);else s(M,v,0,g)}e.bindBuffer(e.UNIFORM_BUFFER,null)})(d),n[d.id]=m)},dispose:function(){for(let d in a)e.deleteBuffer(a[d]);a={},n={}}}}function lr(e){if(e===void 0)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function dp(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}async function bn(e){var r;let t=new AbortController,i=setTimeout(()=>t.abort(),9500);try{let a=await fetch(Kv,{signal:t.signal,cache:"no-store",credentials:"omit",...e&&{method:"POST",body:JSON.stringify(e),headers:{"Content-Type":"application/json"}}});if(!e&&([404,405,501].includes(a.status)||a.ok&&((r=a.headers.get("content-type"))!=null&&r.includes("text/html"))))return null;if(!a.ok)throw Object.assign(Error(),{status:a.status});return await a.json()}finally{clearTimeout(i)}}function Zv(e,t){let i="\0",r=[e.from==="sisi"?"":e.from,e.to==="\u540C\u5B66"?"":e.to,e.text==="\u5E73\u5B89\u591C\u5E73\u5B89"?"":e.text];if(r.some(s=>s.includes(i)))throw Error();let a=r.join(i).replace(/\x00+$/,""),n=new TextEncoder().encode(a);return(t?"r.":"m.")+"0"+btoa(String.fromCharCode(...n)).split("/").join("_").split("+").join("-").replace(/=+$/,"")}function Jv(e){if(e.length>2e3)throw Error();let t=e.slice(2),i;if(t.startsWith("0")){let r=atob(t.slice(1).split("_").join("/").split("-").join("+")),a=new TextDecoder().decode(Uint8Array.from(r,n=>n.charCodeAt(0))).split("\0");if(a.length>3)throw Error();i={from:a[0]||"sisi",to:a[1]||"\u540C\u5B66",text:a[2]||"\u5E73\u5B89\u591C\u5E73\u5B89"}}else{let r=atob(t.split("_").join("/").split("-").join("+"));i=JSON.parse(new TextDecoder().decode(Uint8Array.from(r,a=>a.charCodeAt(0))))}if(!["from","to","text"].every(r=>typeof i[r]=="string"&&i[r].trim()&&i[r].length<=(r==="text"?90:12)))throw Error();return{note:i,manual:!0,isReply:e.startsWith("r.")}}function ks(){try{return JSON.parse(localStorage.getItem(oc)||"[]").filter(e=>e&&e.expires>Date.now()&&e.id&&e.token&&e.note).slice(0,20)}catch{return[]}}function pd(e){return e.status===404?"\u6765\u4FE1\u5DF2\u8FC7\u671F\uFF0C\u6216\u94FE\u63A5\u4E0D\u5B8C\u6574\u3002":e.status===409?"\u8FD9\u5C01\u4FE1\u5DF2\u7ECF\u56DE\u8FC7\u4E86\u3002":e.status===429?"\u4FE1\u7BB1\u6709\u70B9\u5FD9\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002":e.status===400?"\u8BF7\u68C0\u67E5\u5B57\u6570\uFF0C\u6B63\u6587\u6700\u591A\u4E94\u884C\u3002":"\u6682\u65F6\u8FDE\u4E0D\u4E0A\u90AE\u5C40\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u91CD\u8BD5\u3002"}function No(){if(!Et)return;let e=rt==="cover"?2.15:1.65;Et.setPixelRatio(Math.min(devicePixelRatio,e,Math.sqrt((rt==="town"?23e5:35e5)/gi/_i))*lc),Et.setSize(gi,_i,!1)}function So(){let e=In.clientWidth,t=In.clientHeight;if((e<120||t<180)&&gi&&_i)return;gi=Math.max(120,e),_i=Math.max(180,t);let i=gi,r=_i;or=i/r<.96,In.classList.toggle("portrait",or),No(),ra.left=-i/2,ra.right=i/2,ra.top=r/2,ra.bottom=-r/2,ra.updateProjectionMatrix();let a=or?Math.min(i*.927,r*.49):Math.min(i*.448,r*.894),n=or?i*.5:Math.max(i*.284,(i-Math.min(i*.45,r*.88))*.49),s=or?Math.max(57,Math.min(.102*r,.289*r-a*.46)):.246*r-a*.048,o=n-a*.5;za(Ve("headline"),o,s,a);let l=or?r*(r<=620?.913:.887):r*.758;za(Ve("invitation"),n,l);let c=s+a*.47;if(or){let p=l-Math.min(88,Math.max(r<=620?48:63,r*.081));Ot=Math.max(.02,Math.min(i*.898/1090,(p-c)/1214)),wr=i*.5,ta=(p+c+210*Ot)*.5,za(Ve("date"),wr-Ot*352,ta-Ot*556)}else Ot=Math.min(i*.425/1090,r*.786/1214),wr=i*.73,ta=r*.556,za(Ve("date"),n,(l+s+a*.434)*.5-6);ff=Math.max(i/660,r/660)/Ot,za(Yc,wr-Ot*550,ta-Ot*602,Ot*1100,Ot*1100);let u=[(o+a*.991-wr)/Ot,(s+a*.361-ta)/Ot];Kc.build({mobile:or,join:u,ext:(i-wr)/Ot});let d=or?[[.092,.124,19],[.933,.27,27],[.084,.389,23],[.87,.819,14],[.785,.077,10],[.176,.314,11]]:[[.088,.207,34],[.128,.608,15],[.446,.582,31],[.499,.196,14],[.563,.256,35],[.906,.188,26],[.947,.705,34],[.68,.917,17],[.393,.824,13]];Ve("glints").innerHTML=d.map(([p,f,h],m)=>'<svg style="left:'+p*100+"%;top:"+f*100+"%;width:"+h*Math.min(1.6,r/830)+"px;animation-delay:-"+m*.57+'s" viewBox="0 0 60 76"><use href="#twinkle"/></svg>').join(""),Et||(Br.style.cssText="background:url(./crystal.webp) no-repeat "+(wr-Ot*614)+"px "+(ta-Ot*720)+"px/"+Ot*1254+"px")}function ts(e=1){qi=Math.min(2,qi+e),xo=1,Yn+=.13,rt==="town"&&Kt.shake(e),Nr.cue(rt==="town"?"snow":"apple")}function Sd(e){let t=e.acceleration||e.accelerationIncludingGravity;t&&Math.hypot(t.x,t.y,t.z)>(e.acceleration?13:22)&&performance.now()-xd>900&&!Fi.isOpen&&(xd=performance.now(),ts(1.8))}function a1(e){vt||rt==="enter"||e.button>0||(vt={x:e.clientX,y:e.clientY,when:performance.now(),id:e.pointerId,drag:!1,hold:!1},e.currentTarget.setPointerCapture(e.pointerId),jc=setTimeout(()=>{var t;vt&&!vt.drag&&(vt.hold=!0,ts(1.56),(t=navigator.vibrate)==null||t.call(navigator,18))},435))}function bd(e){if(!vt||e.pointerId!==vt.id)return;let t=!vt.drag&&!vt.hold;if(vt.hold&&(function(){if(vd)return;let i=window.DeviceMotionEvent;i&&(typeof i.requestPermission=="function"?i.requestPermission().then(r=>{r==="granted"&&window.addEventListener("devicemotion",Sd)}).catch(()=>{}):window.addEventListener("devicemotion",Sd),vd=!0)})(),e.type==="pointerup"&&t){if(rt==="cover")bo();else if(rt==="town"){let i=Kt.interact(2*e.clientX/gi-1,1-2*e.clientY/_i);i==="star"?(Nr.cue("star"),(function(r){let a=Ve("whisper");a.textContent=r,a.style.opacity=1,clearTimeout(yd),yd=setTimeout(()=>a.style.opacity=0,3100)})("\u4F60\u627E\u5230\u4E86\u5317\u6781\u661F\uFF0C\u4ECA\u665A\u5B83\u4E3A\u4F60\u9886\u8DEF\u3002")):i&&en&&i===Zn[fi][0]?Qs():i||ts(.45)}}vt.drag&&(Yn=-Mo*.83),clearTimeout(jc),vt=null,qc=Mo=0}function Mf(){return Md||(Md=r1(()=>Promise.resolve().then(()=>(vu(),_u)).then(e=>async()=>{await document.fonts.load("32px Hand","\u5E73\u5B89"),(Kt=e.createVillage()).update({time:Js,dt:.016,aspect:gi/_i,enter:0,progress:0,height:Br.height}),Et.compile(Kt.scene,Kt.camera)}),[],document.baseURI))}async function bo(){if(rt==="cover")if(!Et)Fi.open();else{rt="enter",mr==null||mr.progress(1),Nr.cue("enter"),qi=1.24,xo=1;try{await Mf()}catch(e){console.error(e),rt="cover",Fi.open();return}rt==="enter"&&(fr.progress=0,fr.enter=0,Nn=xr.timeline({onComplete:()=>{rt="town",In.classList.add("in-town"),Ve("journey").hidden=!1,No(),fi=0,Zc()}}).to(fr,{enter:1,duration:Qt?.34:3.35,ease:"power2.inOut"},0).to(["#cover","#glints","header"],{opacity:0,duration:Qt?.12:.87},0).set("#cover",{visibility:"hidden"},Qt?.13:1).to("header",{opacity:1,duration:Qt?.1:.55},Qt?.23:2.8))}}function Zc(){if(rt!=="town")return;en=!0;let[e,,t,i]=Zn[fi];Ve("lyric").textContent=t,Ve("act").textContent=i,Ve("act").disabled=!1,Ve("point").hidden=fi===4,Ve("point").setAttribute("aria-label",i),Array.from(Ve("steps").children).forEach((r,a)=>r.classList.toggle("lit",a<=fi)),xr.fromTo("#story",{opacity:0,y:12},{opacity:1,y:0,duration:Qt?.05:.72})}function Qs(){if(rt!=="town"||!en)return;if(fi===4){clearTimeout(uc),Fi.open("finale");return}let[e,,,,t]=Zn[fi];Kt.activate(e),Nr.cue(e),en=!1,Ve("act").disabled=!0,Ve("point").hidden=!0,Ve("lyric").textContent=t;let i=fi+1,r=i===4;Nn=xr.timeline().to("#story",{opacity:0,duration:.45},Qt?.38:1.43).call(()=>Nr.cue("walk")).to(fr,{progress:Zn[i][1],duration:Qt?.4:3.8,ease:"sine.inOut"}).call(()=>{fi=i,r&&Nr.cue("finale")}).call(()=>{Zc(),r&&(uc=setTimeout(()=>{rt==="town"&&!Fi.isOpen&&Fi.open("finale")},5500))},[],r?"+=3.0":">")}function dc(){clearTimeout(uc),Nn==null||Nn.kill(),mr==null||mr.progress(1),rt="cover",en=!1,fi=0,fr.enter=fr.progress=0,Ve("journey").hidden=!0,In.classList.remove("in-town"),Kt==null||Kt.reset(),xr.set(["#cover","#glints","header"],{visibility:"visible",opacity:1}),Ve("veil").style.opacity=0,Ve("whisper").style.opacity=0,No(),Ve("enter").focus({preventScroll:!0}),Ve("enter").blur()}function yf(e){if(requestAnimationFrame(yf),!(document.hidden||Fi.isOpen||!Et||!Ba))try{let t=(e-cc)/1e3;if(t<(hc?.095:.013))return;let i=Math.min(.07,t||.016);Js+=i,cc=e,t>.047?Tn++:Tn=Math.max(0,Tn-1),!hc&&Tn>=24&&lc>.78&&(lc*=.84,Tn=0,No()),jc&&(vt!=null&&vt.hold)&&(qi=Math.max(1.36,qi)),qi*=Math.exp(-1.42*i),xo*=Math.exp(-2.44*i),Yn*=Math.exp(-4.5*i);let r=Qt?0:Js,a=(1-fr.enter)*(rt==="cover");En=_d(En,(Mo+Yn+mf+a*.013*Math.sin(r*.61))*(rt==="enter"?0:1),1-Math.exp(-i*6)),Hs=_d(Hs,(qc+gf-.007*Math.sin(r))*(rt==="enter"?0:1),1-Math.exp(-i*6));let n=fr.enter;if(rt==="enter"&&(Ve("veil").style.opacity=Vs(n,.29,.51)*(1-Vs(n,.51,.81))),n<.51){let s=Vs(n,0,.61),o=Qt?1:(ff*1.3)**s,l=Ot*o;Kn.position.set((wr-gi/2)*(1-s)-100*s*l,(_i/2-ta)*(1-s)+117*s*l,0),Kn.scale.setScalar(l),Ba.model.position.y=Math.sin(r*1.16)*8+qi*2-65*(1-ea.scale),Ba.model.scale.setScalar(.75+.25*ea.scale),Ba.model.visible=ea.scale>.012,Ba.update({time:r,dt:i,yaw:En,pitch:Hs,snow:qi,opening:ea.open,glint:xo}),vf.update(r,En,ea.open),Kc.update(r,ea.ribbon),Et.render(_f,ra)}else if(Kt&&(Kt.update({time:Js,dt:i,yaw:En,pitch:Hs,aspect:gi/_i,enter:Vs(n,.51,1),progress:fr.progress,height:Br.height}),Et.render(Kt.scene,Kt.camera),en&&fi<4)){let s=Kt.hotspot(Zn[fi][0]);s&&za(Ve("point"),(s.x*.5+.5)*gi,(.5-s.y*.5)*_i)}}catch(t){console.warn("SIsi rendering fallback",t),rt==="cover"&&Eo()}}function bf(){To||(To=!0,clearTimeout(Sf),So(),Br.style.background=Et?"":Br.style.background,document.body.classList.remove("sisi-layout-pending"),document.body.classList.remove("sisi-asset-fallback"),mr==null||mr.play(0),Fi.hasInvite&&setTimeout(()=>Fi.open(),Qt?300:2400))}function Eo(){To&&Et===null||(Et=null,So(),bf())}var Su,bu,Tu,Eu,wu,Au,Td,Ed,wd,Vl,ur,Hl,Ft,Ru,Nf,Ai,If,wo,na,Uf,Of,Ad,Ff,ua,Ao,Ir,Rd,Cd,pc,Bf,zf,kf,Vf,$s,Un,eo,Hf,Pd,to,Ld,Dd,Gf,Wf,Xf,jf,qf,Yf,Kf,Zf,Jf,Qf,$f,em,tm,im,rm,am,nm,sm,om,lm,cm,um,hm,dm,pm,fm,mm,gm,_m,vm,xm,Mm,ym,Sm,bm,Tm,io,Gl,Jo,Cu,Pu,Lu,Du,Em,Ui,Wl,ro,ao,Qo,wm,ha,Nu,Am,da,Gt,Uu,Rn,Fn,mc,Ke,pa,j,$o,Ou,Ie,el,Fu,Bu,qe,Ma,Rm,Cm,gc,Pm,il,Ci,lt,Lm,Oi,Od,Dm,nt,ya,Li,Nm,Im,Sr,os,oi,zu,ku,Bn,zd,Um,Vu,Sa,ir,ls,pn,Om,Fm,Hu,Gu,Wu,Xu,Bm,ba,rl,al,nl,vr,tr,zm,sl,Vd,Di,Gr,Xe,Wt,ss,Ni,rr,ll,ar,Ta,Ea,ju,cl,ul,hl,dl,pl,fl,qu,Jn,nr,Ii,cs,wa,Aa,Ra,br,Tr,Wr,fn,us,hs,Xr,km,At,ds,Vm,bi,Hd,Gd,bt,Hm,mn,gl,Qn,Gm,Ei,_l,Ca,li,gn,ki,ps,fs,Ht,vl,Wm,Xm,Ar,jm,rn,sr,xl,ms,gs,_c,qm,Yu,jr,_s,Ku,vs,xs,Ms,Zu,Ju,Qu,ys,Ss,bs,Ml,Ts,$u,Es,si,Ym,qr,Km,As,xa,eh,Zm,Ko,so,oo,th,_n,Rs,yl,ih,xu,Jm,rh,jl,Ps,Ls,Zo,jd,qa,qd,Yd,vc,Qm,nh,sh,Sl,bl,Tl,oh,Mc,Mu,$m,eg,tg,qt,ig,rg,ag,$n,ng,sg,og,lg,Yi,vn,hg,dg,pg,hh,xn,fg,El,mg,yc,La,gg,_g,Ns,Is,Vi,ep,Er,ph,fh,Ti,Sc,Da,Na,bc,vg,xg,Tc,Mg,yg,Sg,bg,Tg,Us,Eg,_t,Fe,Ec,ip,Ag,vh,Rg,Cg,pe,Xi,Os,Pg,rp,xh,Og,Fg,Mh,yh,Bg,zg,kg,Sh,Yg,np,sp,op,lp,cp,up,bh,Th,Eh,wh,Ah,I0,U0,O0,wl,Ws,B0,z0,Ph,k0,Fs,V0,G0,X0,j0,q0,K0,Z0,J0,r_,o_,l_,c_,u_,zh,yn,Al,m_,g_,__,v_,x_,hp,S_,Hi,b_,mi,zn,wc,Bt,ut,Ji,it,Yl,T_,E_,pp,w_,A_,Dt,xt,gr,Ac,Qi,ei,Rc,Bs,fp,jt,R_,C_,kh,mp,ka,Rl,gp,P_,L_,pt,Wi,Kl,Cc,hi,co,_p,vp,Pc,kn,xp,Vn,D_,Xs,N_,Lc,Lr,Zl,Mp,ci,Cl,Vh,js,Dc,Nc,sa,yp,$t,Tt,dt,Wa,I_,uo,Ic,Sp,bp,Tp,vi,U_,Ka,Hh,ho,Pn,O_,Ep,Po,Ur,oa,F_,Jl,B_,Gh,Za,po,Lo,Do,wp,ji,Ap,Rp,z_,fo,k_,V_,Ja,Wh,H_,wi,Ln,zr,es,Xt,G_,Ql,Cp,W_,Ri,$l,Pp,Lp,ec,Dp,Np,X_,j_,q_,Ip,Y_,K_,Hn,Up,Z_,Xh,di,wn,Va,Op,Fp,st,An,Pl,Bp,zp,jh,Dr,J_,kp,Gn,ui,Qa,je,Q_,$_,ev,tv,iv,rv,la,Yr,Vp,Ll,Dl,Hp,Wn,Jt,av,Uc,nv,Gp,Rr,tc,Oc,sv,ov,lv,Dn,qs,Wp,Rt,Fc,Xp,cv,uv,Bc,jp,hv,qp,zc,dv,pv,fv,Yp,ti,ca,Ys,mv,qh,gv,Nl,Xn,Kp,_v,mo,vv,xv,Il,ii,Yh,Cr,Xa,kc,aa,Kh,Vc,Mv,_r,$r,ja,Ia,Zh,Hc,yv,Sv,Ki,ic,bv,Tv,Ev,wv,Zp,Jp,Av,Rv,Cv,Pv,Lv,Dv,ft,ri,Nv,Qp,Iv,$p,ef,rc,pi,Jh,$a,ac,Qh,$h,tf,rf,Or,Pr,ed,Uv,Fr,cr,Ov,td,Fv,Bv,go,jn,af,nf,id,Gc,nc,qn,_o,Ul,zv,Kr,Sn,Zr,sf,kv,Vv,rd,Hv,of,xr,Zi,Wc,vo,lf,cf,ad,sc,uf,hf,df,Gv,Ol,ia,dr,nd,zs,Ks,sd,od,pf,Wv,Xv,Zs,ld,cd,ud,jv,Xc,qv,hd,Yv,oc,Jr,Kv,Fl,dd,Qv,fd,md,Bl,$v,e1,zl,t1,i1,r1,Ve,gd,_d,Vs,Qt,ea,gi,_i,wr,ta,Ot,or,ff,lc,Tn,jc,vt,vd,xd,qi,xo,Yn,En,Hs,qc,Mo,mf,gf,Kt,Md,Ba,Js,cc,rt,fi,en,Nn,uc,fr,Yc,Br,In,_f,ra,Kn,Kc,vf,xf,Nr,Fi,yo,Gi,Ua,Qr,kl,hc,Et,za,mr,yd,Zn,To,Sf,yu=pu(()=>{(function(){let e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(let i of document.querySelectorAll('link[rel="modulepreload"]'))t(i);new MutationObserver(i=>{for(let r of i)if(r.type==="childList")for(let a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&t(a)}).observe(document,{childList:!0,subtree:!0});function t(i){var r;if(i.ep)return;i.ep=!0;let a=(r={},i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),r.credentials=i.crossOrigin==="use-credentials"?"include":i.crossOrigin==="anonymous"?"omit":"same-origin",r);fetch(i.href,a).catch(()=>{})}})();Vl=1e3,ur=1001,Hl=1002,Ft=1003,Ru=1004,Nf=1005,Ai=1006,If=1007,wo=1008,na=1009,Uf=1010,Of=1011,Ad=1012,Ff=1013,ua=1014,Ao=1015,Ir=1016,Rd=1017,Cd=1018,pc=1020,Bf=35902,zf=35899,kf=1021,Vf=1022,$s=1023,Un=1026,eo=1027,Hf=1028,Pd=1029,to=1030,Ld=1031,Dd=1033,Gf=33776,Wf=33777,Xf=33778,jf=33779,qf=35840,Yf=35841,Kf=35842,Zf=35843,Jf=36196,Qf=37492,$f=37496,em=37488,tm=37489,im=37490,rm=37491,am=37808,nm=37809,sm=37810,om=37811,lm=37812,cm=37813,um=37814,hm=37815,dm=37816,pm=37817,fm=37818,mm=37819,gm=37820,_m=37821,vm=36492,xm=36494,Mm=36495,ym=36283,Sm=36284,bm=36285,Tm=36286,io=2300,Gl=2301,Jo=2302,Cu=2303,Pu=2400,Lu=2401,Du=2402,Em=3200,Ui="srgb",Wl="srgb-linear",ro="linear",ao="srgb",Qo=7680,wm=35044,ha=2e3;Nu={};Am={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},da=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Gt="00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split("."),Uu=1234567,Rn=Math.PI/180,Fn=180/Math.PI;mc={DEG2RAD:Rn,RAD2DEG:Fn,generateUUID:tn,clamp:ze,euclideanModulo:Xl,mapLinear:function(e,t,i,r,a){return r+(e-t)*(a-r)/(i-t)},inverseLerp:function(e,t,i){return e===t?0:(i-e)/(t-e)},lerp:Cn,damp:function(e,t,i,r){return Cn(e,t,1-Math.exp(-i*r))},pingpong:function(e,t=1){return t-Math.abs(Xl(e,t*2)-t)},smoothstep:function(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t))*e*(3-2*e)},smootherstep:function(e,t,i){return e<=t?0:e>=i?1:(e=(e-t)/(i-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Uu=e);let t=Uu+=1831565813;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Rn},radToDeg:function(e){return e*Fn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:no,setQuaternionFromProperEuler:function(e,t,i,r,a){let n=Math.cos,s=Math.sin,o=n(i/2),l=s(i/2),c=n((t+r)/2),u=s((t+r)/2),d=n((t-r)/2),p=s((t-r)/2),f=n((r-t)/2),h=s((r-t)/2);switch(a){case"XYX":e.set(o*u,l*d,l*p,o*c);break;case"YZY":e.set(l*p,o*u,l*d,o*c);break;case"ZXZ":e.set(l*d,l*p,o*u,o*c);break;case"XZX":e.set(o*u,l*h,l*f,o*c);break;case"YXY":e.set(l*f,o*u,l*h,o*c);break;case"ZYZ":e.set(l*h,l*f,o*u,o*c);break;default:Re("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}},normalize:Ud,denormalize:Id};Td=Symbol.iterator;Ke=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*i-n*r+e.x,this.y=a*r+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Td](){yield this.x,yield this.y}};Su=Ke,Su.prototype.isVector2=!0;pa=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],c=i[r+2],u=i[r+3],d=a[n+0],p=a[n+1],f=a[n+2],h=a[n+3];if(u!==h||o!==d||l!==p||c!==f){let m=o*d+l*p+c*f+u*h;m<0&&(d=-d,p=-p,f=-f,h=-h,m=-m);let y=1-s;if(m<.9995){let _=Math.acos(m),x=Math.sin(_);y=Math.sin(y*_)/x,s=Math.sin(s*_)/x,o=o*y+d*s,l=l*y+p*s,c=c*y+f*s,u=u*y+h*s}else{o=o*y+d*s,l=l*y+p*s,c=c*y+f*s,u=u*y+h*s;let _=1/Math.sqrt(o*o+l*l+c*c+u*u);o*=_,l*=_,c*=_,u*=_}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],u=a[n],d=a[n+1],p=a[n+2],f=a[n+3];return e[t]=s*f+c*u+o*p-l*d,e[t+1]=o*f+c*d+l*u-s*p,e[t+2]=l*f+c*p+s*d-o*u,e[t+3]=c*f-s*u-o*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),u=s(a/2),d=o(i/2),p=o(r/2),f=o(a/2);switch(n){case"XYZ":this._x=d*c*u+l*p*f,this._y=l*p*u-d*c*f,this._z=l*c*f+d*p*u,this._w=l*c*u-d*p*f;break;case"YXZ":this._x=d*c*u+l*p*f,this._y=l*p*u-d*c*f,this._z=l*c*f-d*p*u,this._w=l*c*u+d*p*f;break;case"ZXY":this._x=d*c*u-l*p*f,this._y=l*p*u+d*c*f,this._z=l*c*f+d*p*u,this._w=l*c*u-d*p*f;break;case"ZYX":this._x=d*c*u-l*p*f,this._y=l*p*u+d*c*f,this._z=l*c*f-d*p*u,this._w=l*c*u+d*p*f;break;case"YZX":this._x=d*c*u+l*p*f,this._y=l*p*u+d*c*f,this._z=l*c*f-d*p*u,this._w=l*c*u-d*p*f;break;case"XZY":this._x=d*c*u-l*p*f,this._y=l*p*u-d*c*f,this._z=l*c*f+d*p*u,this._w=l*c*u+d*p*f;break;default:Re("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],u=t[10],d=i+s+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-o)*p,this._y=(a-l)*p,this._z=(n-r)*p}else if(i>s&&i>u){let p=2*Math.sqrt(1+i-s-u);this._w=(c-o)/p,this._x=.25*p,this._y=(r+n)/p,this._z=(a+l)/p}else if(s>u){let p=2*Math.sqrt(1+s-i-u);this._w=(a-l)/p,this._x=(r+n)/p,this._y=.25*p,this._z=(o+c)/p}else{let p=2*Math.sqrt(1+u-i-s);this._w=(n-r)/p,this._x=(a+l)/p,this._y=(o+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=i,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+n*s+r*l-a*o,this._y=r*c+n*o+a*s-i*l,this._z=a*c+n*l+i*o-r*s,this._w=n*c-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};Ed=Symbol.iterator;j=class{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,n=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*n,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*n,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,n=e.y,s=e.z,o=e.w,l=2*(n*r-s*i),c=2*(s*t-a*r),u=2*(a*i-n*t);return this.x=t+o*l+n*u-s*c,this.y=i+o*c+s*l-a*u,this.z=r+o*u+a*c-n*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,n=t.x,s=t.y,o=t.z;return this.x=r*o-a*s,this.y=a*n-i*o,this.z=i*s-r*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $o.copy(this).projectOnVector(e),this.sub($o)}reflect(e){return this.sub($o.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Ed](){yield this.x,yield this.y,yield this.z}};bu=j,bu.prototype.isVector3=!0;$o=new j,Ou=new pa,Ie=class{constructor(e,t,i,r,a,n,s,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,n,s,o,l)}set(e,t,i,r,a,n,s,o,l){let c=this.elements;return c[0]=e,c[1]=r,c[2]=s,c[3]=t,c[4]=a,c[5]=o,c[6]=i,c[7]=n,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,n=i[0],s=i[3],o=i[6],l=i[1],c=i[4],u=i[7],d=i[2],p=i[5],f=i[8],h=r[0],m=r[3],y=r[6],_=r[1],x=r[4],g=r[7],v=r[2],b=r[5],M=r[8];return a[0]=n*h+s*_+o*v,a[3]=n*m+s*x+o*b,a[6]=n*y+s*g+o*M,a[1]=l*h+c*_+u*v,a[4]=l*m+c*x+u*b,a[7]=l*y+c*g+u*M,a[2]=d*h+p*_+f*v,a[5]=d*m+p*x+f*b,a[8]=d*y+p*g+f*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],c=e[8];return t*n*c-t*s*l-i*a*c+i*s*o+r*a*l-r*n*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],c=e[8],u=c*n-s*l,d=s*o-c*a,p=l*a-n*o,f=t*u+i*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let h=1/f;return e[0]=u*h,e[1]=(r*l-c*i)*h,e[2]=(s*i-r*n)*h,e[3]=d*h,e[4]=(c*t-r*o)*h,e[5]=(r*a-s*t)*h,e[6]=p*h,e[7]=(i*o-l*t)*h,e[8]=(n*t-i*a)*h,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,n,s){let o=Math.cos(a),l=Math.sin(a);return this.set(i*o,i*l,-i*(o*n+l*s)+n+e,-r*l,r*o,-r*(-l*n+o*s)+s+t,0,0,1),this}scale(e,t){return hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(el.makeScale(e,t)),this}rotate(e){return hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(el.makeRotation(-e)),this}translate(e,t){return hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Tu=Ie,Tu.prototype.isMatrix3=!0;el=new Ie,Fu=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),qe=(function(){let e={enabled:!0,workingColorSpace:Wl,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer==="srgb"&&(a.r=pr(a.r),a.g=pr(a.g),a.b=pr(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(a.r=Ha(a.r),a.g=Ha(a.g),a.b=Ha(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===""?ro:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Wl]:{primaries:t,whitePoint:r,transfer:ro,toXYZ:Fu,fromXYZ:Bu,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ui},outputColorSpaceConfig:{drawingBufferColorSpace:Ui}},[Ui]:{primaries:t,whitePoint:r,transfer:ao,toXYZ:Fu,fromXYZ:Bu,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ui}}}),e})();Rm=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ma===void 0&&(Ma=On("canvas")),Ma.width=e.width,Ma.height=e.height;let r=Ma.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ma}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=On("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=pr(a[n]/255)*255;return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(pr(t[i]/255)*255):t[i]=pr(t[i]);return{data:t,width:e.width,height:e.height}}return Re("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cm=0,gc=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(tl(r[n].image)):a.push(tl(r[n]))}else a=tl(r);i.url=a}return t||(e.images[this.uuid]=i),i}};Pm=0,il=new j,Ci=class Gs extends da{constructor(t=Gs.DEFAULT_IMAGE,i=Gs.DEFAULT_MAPPING,r=ur,a=ur,n=Ai,s=wo,o=$s,l=na,c=Gs.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=tn(),this.name="",this.source=new gc(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){Re(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];a===void 0?Re(`Texture.setValues(): property '${i}' does not exist.`):a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vl:t.x-=Math.floor(t.x);break;case ur:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x-=Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case Vl:t.y-=Math.floor(t.y);break;case ur:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y-=Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ci.DEFAULT_IMAGE=null,Ci.DEFAULT_MAPPING=300,Ci.DEFAULT_ANISOTROPY=1,wd=Symbol.iterator;lt=class{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r+n[12]*a,this.y=n[1]*t+n[5]*i+n[9]*r+n[13]*a,this.z=n[2]*t+n[6]*i+n[10]*r+n[14]*a,this.w=n[3]*t+n[7]*i+n[11]*r+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ze(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,n=e.elements,s=n[0],o=n[4],l=n[8],c=n[1],u=n[5],d=n[9],p=n[2],f=n[6],h=n[10];if(Math.abs(o-c)<.01&&Math.abs(l-p)<.01&&Math.abs(d-f)<.01){if(Math.abs(o+c)<.1&&Math.abs(l+p)<.1&&Math.abs(d+f)<.1&&Math.abs(s+u+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(s+1)/2,_=(u+1)/2,x=(h+1)/2,g=(o+c)/4,v=(l+p)/4,b=(d+f)/4;return y>_&&y>x?y<.01?(i=0,a=r=.707106781):(i=Math.sqrt(y),r=g/i,a=v/i):_>x?_<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(_),i=g/r,a=b/r):x<.01?(r=i=.707106781,a=0):(a=Math.sqrt(x),i=v/a,r=b/a),this.set(i,r,a,t),this}let m=Math.sqrt((f-d)*(f-d)+(l-p)*(l-p)+(c-o)*(c-o));return Math.abs(m)<.001&&(m=1),this.x=(f-d)/m,this.y=(l-p)/m,this.z=(c-o)/m,this.w=Math.acos((s+u+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[wd](){yield this.x,yield this.y,yield this.z,yield this.w}};Eu=lt,Eu.prototype.isVector4=!0;Lm=class extends da{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Ci({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=i,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new gc(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oi=class extends Lm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Od=class extends Ci{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Dm=class extends Ci{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},nt=class Fd{constructor(t,i,r,a,n,s,o,l,c,u,d,p,f,h,m,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c,u,d,p,f,h,m,y)}set(t,i,r,a,n,s,o,l,c,u,d,p,f,h,m,y){let _=this.elements;return _[0]=t,_[4]=i,_[8]=r,_[12]=a,_[1]=n,_[5]=s,_[9]=o,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=p,_[3]=f,_[7]=h,_[11]=m,_[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fd().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1)):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2)),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/ya.setFromMatrixColumn(t,0).length(),n=1/ya.setFromMatrixColumn(t,1).length(),s=1/ya.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),c=Math.sin(a),u=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let p=s*u,f=s*d,h=o*u,m=o*d;i[0]=l*u,i[4]=-l*d,i[8]=c,i[1]=f+h*c,i[5]=p-m*c,i[9]=-o*l,i[2]=m-p*c,i[6]=h+f*c,i[10]=s*l}else if(t.order==="YXZ"){let p=l*u,f=l*d,h=c*u,m=c*d;i[0]=p+m*o,i[4]=h*o-f,i[8]=s*c,i[1]=s*d,i[5]=s*u,i[9]=-o,i[2]=f*o-h,i[6]=m+p*o,i[10]=s*l}else if(t.order==="ZXY"){let p=l*u,f=l*d,h=c*u,m=c*d;i[0]=p-m*o,i[4]=-s*d,i[8]=h+f*o,i[1]=f+h*o,i[5]=s*u,i[9]=m-p*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let p=s*u,f=s*d,h=o*u,m=o*d;i[0]=l*u,i[4]=h*c-f,i[8]=p*c+m,i[1]=l*d,i[5]=m*c+p,i[9]=f*c-h,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let p=s*l,f=s*c,h=o*l,m=o*c;i[0]=l*u,i[4]=m-p*d,i[8]=h*d+f,i[1]=d,i[5]=s*u,i[9]=-o*u,i[2]=-c*u,i[6]=f*d+h,i[10]=p-m*d}else if(t.order==="XZY"){let p=s*l,f=s*c,h=o*l,m=o*c;i[0]=l*u,i[4]=-d,i[8]=c*u,i[1]=p*d+m,i[5]=s*u,i[9]=f*d-h,i[2]=h*d-f,i[6]=o*u,i[10]=m*d+p}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nm,t,Im)}lookAt(t,i,r){let a=this.elements;return oi.subVectors(t,i),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Sr.crossVectors(r,oi),Sr.lengthSq()===0&&(Math.abs(r.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Sr.crossVectors(r,oi)),Sr.normalize(),os.crossVectors(oi,Sr),a[0]=Sr.x,a[4]=os.x,a[8]=oi.x,a[1]=Sr.y,a[5]=os.y,a[9]=oi.y,a[2]=Sr.z,a[6]=os.z,a[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],u=r[1],d=r[5],p=r[9],f=r[13],h=r[2],m=r[6],y=r[10],_=r[14],x=r[3],g=r[7],v=r[11],b=r[15],M=a[0],R=a[4],T=a[8],C=a[12],D=a[1],L=a[5],z=a[9],k=a[13],H=a[2],F=a[6],O=a[10],A=a[14],B=a[3],Z=a[7],W=a[11],U=a[15];return n[0]=s*M+o*D+l*H+c*B,n[4]=s*R+o*L+l*F+c*Z,n[8]=s*T+o*z+l*O+c*W,n[12]=s*C+o*k+l*A+c*U,n[1]=u*M+d*D+p*H+f*B,n[5]=u*R+d*L+p*F+f*Z,n[9]=u*T+d*z+p*O+f*W,n[13]=u*C+d*k+p*A+f*U,n[2]=h*M+m*D+y*H+_*B,n[6]=h*R+m*L+y*F+_*Z,n[10]=h*T+m*z+y*O+_*W,n[14]=h*C+m*k+y*A+_*U,n[3]=x*M+g*D+v*H+b*B,n[7]=x*R+g*L+v*F+b*Z,n[11]=x*T+g*z+v*O+b*W,n[15]=x*C+g*k+v*A+b*U,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],p=t[10],f=t[14],h=t[3],m=t[7],y=t[11],_=t[15],x=l*f-c*p,g=o*f-c*d,v=o*p-l*d,b=s*f-c*u,M=s*p-l*u,R=s*d-o*u;return i*(m*x-y*g+_*v)-r*(h*x-y*b+_*M)+a*(h*g-m*b+_*R)-n*(h*v-m*M+y*R)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return i*(s*u-o*c)-r*(n*u-o*l)+a*(n*c-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],p=t[10],f=t[11],h=t[12],m=t[13],y=t[14],_=t[15],x=i*o-r*s,g=i*l-a*s,v=i*c-n*s,b=r*l-a*o,M=r*c-n*o,R=a*c-n*l,T=u*m-d*h,C=u*y-p*h,D=u*_-f*h,L=d*y-p*m,z=d*_-f*m,k=p*_-f*y,H=x*k-g*z+v*L+b*D-M*C+R*T;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/H;return t[0]=(o*k-l*z+c*L)*F,t[1]=(a*z-r*k-n*L)*F,t[2]=(m*R-y*M+_*b)*F,t[3]=(p*M-d*R-f*b)*F,t[4]=(l*D-s*k-c*C)*F,t[5]=(i*k-a*D+n*C)*F,t[6]=(y*v-h*R-_*g)*F,t[7]=(u*R-p*v+f*g)*F,t[8]=(s*z-o*D+c*T)*F,t[9]=(r*D-i*z-n*T)*F,t[10]=(h*M-m*v+_*x)*F,t[11]=(d*v-u*M-f*x)*F,t[12]=(o*C-s*L-l*T)*F,t[13]=(i*L-r*C+a*T)*F,t[14]=(m*g-h*b-y*x)*F,t[15]=(u*b-d*g+p*x)*F,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,c=n*s,u=n*o;return this.set(c*s+r,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+r,u*l-a*s,0,c*l-a*o,u*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,c=n+n,u=s+s,d=o+o,p=n*c,f=n*u,h=n*d,m=s*u,y=s*d,_=o*d,x=l*c,g=l*u,v=l*d,b=r.x,M=r.y,R=r.z;return a[0]=(1-(m+_))*b,a[1]=(f+v)*b,a[2]=(h-g)*b,a[3]=0,a[4]=(f-v)*M,a[5]=(1-(p+_))*M,a[6]=(y+x)*M,a[7]=0,a[8]=(h+g)*R,a[9]=(y-x)*R,a[10]=(1-(p+m))*R,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=ya.set(a[0],a[1],a[2]).length(),o=ya.set(a[4],a[5],a[6]).length(),l=ya.set(a[8],a[9],a[10]).length();n<0&&(s=-s),Li.copy(this);let c=1/s,u=1/o,d=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=d,Li.elements[9]*=d,Li.elements[10]*=d,i.setFromRotationMatrix(Li),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=ha,l=!1){let c=this.elements,u=2*n/(i-t),d=2*n/(r-a),p=(i+t)/(i-t),f=(r+a)/(r-a),h,m;if(l)h=n/(s-n),m=s*n/(s-n);else if(o===2e3)h=-(s+n)/(s-n),m=-2*s*n/(s-n);else if(o===2001)h=-s/(s-n),m=-s*n/(s-n);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=ha,l=!1){let c=this.elements,u=2/(i-t),d=2/(r-a),p=-(i+t)/(i-t),f=-(r+a)/(r-a),h,m;if(l)h=1/(s-n),m=s/(s-n);else if(o===2e3)h=-2/(s-n),m=-(s+n)/(s-n);else if(o===2001)h=-1/(s-n),m=-n/(s-n);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=h,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};wu=nt,wu.prototype.isMatrix4=!0;ya=new j,Li=new nt,Nm=new j(0,0,0),Im=new j(1,1,1),Sr=new j,os=new j,oi=new j,zu=new nt,ku=new pa,Bn=class Bd{constructor(t=0,i=0,r=0,a=Bd.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],c=a[5],u=a[9],d=a[2],p=a[6],f=a[10];switch(i){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(ze(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Re("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zu,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return ku.setFromEuler(this),this.setFromQuaternion(ku,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";zd=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Um=0,Vu=new j,Sa=new pa,ir=new nt,ls=new j,pn=new j,Om=new j,Fm=new pa,Hu=new j(1,0,0),Gu=new j(0,1,0),Wu=new j(0,0,1),Xu={type:"added"},Bm={type:"removed"},ba={type:"childadded",child:null},rl={type:"childremoved",child:null},al=!0,nl=!0,vr=class kd extends da{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kd.DEFAULT_UP.clone();let t=new j,i=new Bn,r=new pa,a=new j(1,1,1);i._onChange(function(){r.setFromEuler(i,!1)}),r._onChange(function(){i.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new nt},normalMatrix:{value:new Ie}}),this.matrix=new nt,this.matrixWorld=new nt,this.matrixAutoUpdate=al,this.matrixWorldAutoUpdate=nl,this.matrixWorldNeedsUpdate=!1,this.layers=new zd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Sa.setFromAxisAngle(t,i),this.quaternion.multiply(Sa),this}rotateOnWorldAxis(t,i){return Sa.setFromAxisAngle(t,i),this.quaternion.premultiply(Sa),this}rotateX(t){return this.rotateOnAxis(Hu,t)}rotateY(t){return this.rotateOnAxis(Gu,t)}rotateZ(t){return this.rotateOnAxis(Wu,t)}translateOnAxis(t,i){return Vu.copy(t).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Hu,t)}translateY(t){return this.translateOnAxis(Gu,t)}translateZ(t){return this.translateOnAxis(Wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ir.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?ls.copy(t):ls.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),pn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ir.lookAt(pn,ls,this.up):ir.lookAt(ls,pn,this.up),this.quaternion.setFromRotationMatrix(ir),a&&(ir.extractRotation(a.matrixWorld),Sa.setFromRotationMatrix(ir),this.quaternion.premultiply(Sa.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?Le("Object3D.add: object can't be added as a child of itself.",t):t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xu),ba.child=t,this.dispatchEvent(ba),ba.child=null):Le("Object3D.add: object not an instance of THREE.Object3D.",t),this}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Bm),rl.child=t,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ir.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ir.multiply(t.parent.matrixWorld)),t.applyMatrix4(ir),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xu),ba.child=t,this.dispatchEvent(ba),ba.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pn,t,Om),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pn,Fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),u=s(t.images),d=s(t.shapes),p=s(t.skeletons),f=s(t.animations),h=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),u.length>0&&(r.images=u),d.length>0&&(r.shapes=d),p.length>0&&(r.skeletons=p),f.length>0&&(r.animations=f),h.length>0&&(r.nodes=h)}return r.object=a,r;function s(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot===null?null:t.pivot.clone(),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),al}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),al=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nl=t}};vr.DEFAULT_UP=new j(0,1,0);tr=class extends vr{constructor(){super(),this.isGroup=!0,this.type="Group"}},zm={type:"move"},sl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let p of e.hand.values()){let f=t.getJointPose(p,i),h=this._getHandJoint(l,p);f!==null&&(h.matrix.fromArray(f.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=f.radius),h.visible=f!==null}let c=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=c.position.distanceTo(u.position);l.inputState.pinching&&d>.025?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=.015&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i))!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this}));s!==null&&((r=t.getPose(e.targetRaySpace,i))===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(zm)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new tr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Gr={h:0,s:0,l:0};Xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){return t===void 0&&i===void 0?e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e):this.setRGB(e,t,i),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,qe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=qe.workingColorSpace){if(e=Xl(e,1),t=ze(t,0,1),i=ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=ol(n,a,e+1/3),this.g=ol(n,a,e),this.b=ol(n,a,e-1/3)}return qe.colorSpaceToWorking(this,r),this}setStyle(e,t=Ui){function i(a){a!==void 0&&parseFloat(a)<1&&Re("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Re("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);Re("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ui){let i=Vd[e.toLowerCase()];return i===void 0?Re("Color: Unknown color "+e):this.setHex(i,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}copyLinearToSRGB(e){return this.r=Ha(e.r),this.g=Ha(e.g),this.b=Ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ui){return qe.workingToColorSpace(Wt.copy(this),e),Math.round(ze(Wt.r*255,0,255))*65536+Math.round(ze(Wt.g*255,0,255))*256+Math.round(ze(Wt.b*255,0,255))}getHexString(e=Ui){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Wt.copy(this),t);let i=Wt.r,r=Wt.g,a=Wt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,c=(s+n)/2;if(s===n)l=o=0;else{let u=n-s;switch(l=c<=.5?u/(n+s):u/(2-n-s),n){case i:o=(r-a)/u+(r<a?6:0);break;case r:o=(a-i)/u+2;break;case a:o=(i-r)/u+4}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=Ui){qe.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,i=Wt.g,r=Wt.b;return e==="srgb"?`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,i){return this.getHSL(Di),this.setHSL(Di.h+e,Di.s+t,Di.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Di),e.getHSL(Gr),Di.s===0&&(Di.h=Gr.h),Gr.s===0&&(Gr.h=Di.h);let i=Cn(Di.h,Gr.h,t),r=Cn(Di.s,Gr.s,t),a=Cn(Di.l,Gr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Xe;Xe.NAMES=Vd;ss=class extends vr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ni=new j,rr=new j,ll=new j,ar=new j,Ta=new j,Ea=new j,ju=new j,cl=new j,ul=new j,hl=new j,dl=new lt,pl=new lt,fl=new lt,qu=class Oa{constructor(t=new j,i=new j,r=new j){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Ni.subVectors(t,i),a.cross(Ni);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Ni.subVectors(a,i),rr.subVectors(r,i),ll.subVectors(t,i);let s=Ni.dot(Ni),o=Ni.dot(rr),l=Ni.dot(ll),c=rr.dot(rr),u=rr.dot(ll),d=s*c-o*o;if(d===0)return n.set(0,0,0),null;let p=1/d,f=(c*l-o*u)*p,h=(s*u-o*l)*p;return n.set(1-f-h,h,f)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,ar)!==null&&ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,ar)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,ar.x),l.addScaledVector(s,ar.y),l.addScaledVector(o,ar.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return dl.setScalar(0),pl.setScalar(0),fl.setScalar(0),dl.fromBufferAttribute(t,i),pl.fromBufferAttribute(t,r),fl.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(dl,n.x),s.addScaledVector(pl,n.y),s.addScaledVector(fl,n.z),s}static isFrontFacing(t,i,r,a){return Ni.subVectors(r,i),rr.subVectors(t,i),Ni.cross(rr).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),Ni.cross(rr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Oa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Oa.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return Oa.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Oa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Oa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;Ta.subVectors(a,r),Ea.subVectors(n,r),cl.subVectors(t,r);let l=Ta.dot(cl),c=Ea.dot(cl);if(l<=0&&c<=0)return i.copy(r);ul.subVectors(t,a);let u=Ta.dot(ul),d=Ea.dot(ul);if(u>=0&&d<=u)return i.copy(a);let p=l*d-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return s=l/(l-u),i.copy(r).addScaledVector(Ta,s);hl.subVectors(t,n);let f=Ta.dot(hl),h=Ea.dot(hl);if(h>=0&&f<=h)return i.copy(n);let m=f*c-l*h;if(m<=0&&c>=0&&h<=0)return o=c/(c-h),i.copy(r).addScaledVector(Ea,o);let y=u*h-f*d;if(y<=0&&d-u>=0&&f-h>=0)return ju.subVectors(n,a),o=(d-u)/(d-u+(f-h)),i.copy(a).addScaledVector(ju,o);let _=1/(y+m+p);return s=m*_,o=p*_,i.copy(r).addScaledVector(Ta,s).addScaledVector(Ea,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Jn=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ii):Ii.fromBufferAttribute(a,n),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox===void 0?(i.boundingBox===null&&i.computeBoundingBox(),cs.copy(i.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),cs.copy(e.boundingBox)),cs.applyMatrix4(e.matrixWorld),this.union(cs)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fn),us.subVectors(this.max,fn),wa.subVectors(e.a,fn),Aa.subVectors(e.b,fn),Ra.subVectors(e.c,fn),!ml(km,wa,Aa,Ra,us)))return!1;br.subVectors(Aa,wa),Tr.subVectors(Ra,Aa),Wr.subVectors(wa,Ra);let t=[0,-br.z,br.y,0,-Tr.z,Tr.y,0,-Wr.z,Wr.y,br.z,0,-br.x,Tr.z,0,-Tr.x,Wr.z,0,-Wr.x,-br.y,br.x,0,-Tr.y,Tr.x,0,-Wr.y,Wr.x,0];return ml(t,wa,Aa,Ra,us)?(hs.crossVectors(br,Tr),t=[hs.x,hs.y,hs.z],ml(t,wa,Aa,Ra,us)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},nr=[new j,new j,new j,new j,new j,new j,new j,new j],Ii=new j,cs=new Jn,wa=new j,Aa=new j,Ra=new j,br=new j,Tr=new j,Wr=new j,fn=new j,us=new j,hs=new j,Xr=new j,km=[1,0,0,0,1,0,0,0,1];At=new j,ds=new Ke,Vm=0,bi=class extends da{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vm++}),this.name="",this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=i,this.usage=wm,this.updateRanges=[],this.gpuType=Ao,this.version=0,this._normalizationScale=e===void 0?void 0:fc(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ds.fromBufferAttribute(this,t),ds.applyMatrix3(e),this.setXY(t,ds.x,ds.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Id(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ud(e,this.array):Math.round(e*t)}},Hd=class extends bi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Gd=class extends bi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},bt=class extends bi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Hm=new Jn,mn=new j,gl=new j,Qn=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t===void 0?Hm.setFromPoints(e).getCenter(i):i.copy(t);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mn.subVectors(e,this.center);let t=mn.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(mn,r/i),this.radius+=r}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mn.copy(e.center).add(gl)),this.expandByPoint(mn.copy(e.center).sub(gl)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Gm=0,Ei=new nt,_l=new vr,Ca=new j,li=new Jn,gn=new Jn,ki=new j,ps=new j,fs=new j,Ht=class Wd extends da{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return this.index=Array.isArray(t)?new((function(i){for(let r=i.length-1;r>=0;--r)if(i[r]>=65535)return!0;return!1})(t)?Gd:Hd)(t,1):t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new Ie().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,i,r){return Ei.makeTranslation(t,i,r),this.applyMatrix4(Ei),this}scale(t,i,r){return Ei.makeScale(t,i,r),this.applyMatrix4(Ei),this}lookAt(t){return _l.lookAt(t),_l.updateMatrix(),this.applyMatrix4(_l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ca).negate(),this.translate(Ca.x,Ca.y,Ca.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new bt(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&Re("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)Le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));else{if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];li.setFromBufferAttribute(n),this.morphTargetsRelative?(ps.addVectors(this.boundingBox.min,li.min),fs.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(ps),this.boundingBox.expandByPoint(fs)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)Le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);else if(t){let r=this.boundingSphere.center;if(li.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];gn.setFromBufferAttribute(o),this.morphTargetsRelative?(ps.addVectors(li.min,gn.min),fs.addVectors(li.max,gn.max),li.expandByPoint(ps),li.expandByPoint(fs)):(li.expandByPoint(gn.min),li.expandByPoint(gn.max))}li.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)ki.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(ki));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ki.fromBufferAttribute(o,c),l&&(Ca.fromBufferAttribute(t,c),ki.add(Ca)),a=Math.max(a,r.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new bi(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(r.count);for(let C=0;C<r.count;C++)o[C]=new j,l[C]=new j;let u=new j,d=new j,p=new j,f=new Ke,h=new Ke,m=new Ke,y=new j,_=new j;function x(C,D,L){c[C]=c[D]=c[L]=1,u.fromBufferAttribute(r,C),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,L),f.fromBufferAttribute(n,C),h.fromBufferAttribute(n,D),m.fromBufferAttribute(n,L),d.sub(u),p.sub(u),h.sub(f),m.sub(f);let z=1/(h.x*m.y-m.x*h.y);isFinite(z)&&(y.copy(d).multiplyScalar(m.y).addScaledVector(p,-h.y).multiplyScalar(z),_.copy(p).multiplyScalar(h.x).addScaledVector(d,-m.x).multiplyScalar(z),o[C].add(y),o[D].add(y),o[L].add(y),l[C].add(_),l[D].add(_),l[L].add(_))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let C=0,D=g.length;C<D;++C){let L=g[C],z=L.start,k=L.count;for(let H=z,F=Math.min(t.count,z+k);H<F;H+=3)x(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let v=new j,b=new j,M=new j,R=new j;function T(C){M.fromBufferAttribute(a,C),R.copy(M);let D=o[C];v.copy(D),v.sub(M.multiplyScalar(M.dot(D))).normalize(),v.lengthSq()===0&&(Math.abs(R.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(R,v).normalize()),b.crossVectors(R,D);let L=b.dot(l[C])<0?-1:1;s.setXYZW(C,v.x,v.y,v.z,L)}for(let C=0,D=r.count;C<D;++C)c[C]&&T(C);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new bi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let p=0,f=r.count;p<f;p++)r.setXYZ(p,0,0,0);let a=new j,n=new j,s=new j,o=new j,l=new j,c=new j,u=new j,d=new j;if(t)for(let p=0,f=t.count;p<f;p+=3){let h=t.getX(p+0),m=t.getX(p+1),y=t.getX(p+2);a.fromBufferAttribute(i,h),n.fromBufferAttribute(i,m),s.fromBufferAttribute(i,y),u.subVectors(s,n),d.subVectors(a,n),u.cross(d),o.fromBufferAttribute(r,h),l.fromBufferAttribute(r,m),c.fromBufferAttribute(r,y),o.add(u),l.add(u),c.add(u),r.setXYZ(h,o.x,o.y,o.z),r.setXYZ(m,l.x,l.y,l.z),r.setXYZ(y,c.x,c.y,c.z)}else for(let p=0,f=i.count;p<f;p+=3)a.fromBufferAttribute(i,p+0),n.fromBufferAttribute(i,p+1),s.fromBufferAttribute(i,p+2),u.subVectors(s,n),d.subVectors(a,n),u.cross(d),r.setXYZ(p+0,u.x,u.y,u.z),r.setXYZ(p+1,u.x,u.y,u.z),r.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)ki.fromBufferAttribute(t,i),ki.normalize(),t.setXYZ(i,ki.x,ki.y,ki.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,p=new c.constructor(l.length*u),f=0,h=0;for(let m=0,y=l.length;m<y;m++){f=o.isInterleavedBufferAttribute?l[m]*o.data.stride+o.offset:l[m]*u;for(let _=0;_<u;_++)p[h++]=c[f++]}return new bi(p,u,d)}if(this.index===null)return Re("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Wd,r=this.index.array,a=this.attributes;for(let o in a){let l=t(a[o],r);i.setAttribute(o,l)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let u=0,d=c.length;u<d;u++){let p=t(c[u],r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,p=c.length;d<p;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(a[l]=u,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let c in a){let u=a[c];this.setAttribute(c,u.clone(i))}let n=t.morphAttributes;for(let c in n){let u=[],d=n[c];for(let p=0,f=d.length;p<f;p++)u.push(d[p].clone(i));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,u=s.length;c<u;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},vl=new j,Wm=new j,Xm=new Ie,Ar=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=vl.subVectors(i,t).cross(Wm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(vl),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Xm.getNormalMatrix(e),r=this.coplanarPoint(vl).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},jm=0,rn=class extends da{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=tn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Re(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Re(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ar().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors=="number"?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},sr=new j,xl=new j,ms=new j,gs=new j,_c=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){xl.copy(e).add(t).multiplyScalar(.5),ms.copy(t).sub(e).normalize(),gs.copy(this.origin).sub(xl);let a=e.distanceTo(t)*.5,n=-this.direction.dot(ms),s=gs.dot(this.direction),o=-gs.dot(ms),l=gs.lengthSq(),c=Math.abs(1-n*n),u,d,p,f;if(c>0)if(u=n*o-s,d=n*s-o,f=a*c,u>=0)if(d>=-f)if(d<=f){let h=1/c;u*=h,d*=h,p=u*(u+n*d+2*s)+d*(n*u+d+2*o)+l}else d=a,u=Math.max(0,-(n*d+s)),p=-u*u+d*(d+2*o)+l;else d=-a,u=Math.max(0,-(n*d+s)),p=-u*u+d*(d+2*o)+l;else d<=-f?(u=Math.max(0,-(-n*a+s)),d=u>0?-a:Math.min(Math.max(-a,-o),a),p=-u*u+d*(d+2*o)+l):d<=f?(u=0,d=Math.min(Math.max(-a,-o),a),p=d*(d+2*o)+l):(u=Math.max(0,-(n*a+s)),d=u>0?a:Math.min(Math.max(-a,-o),a),p=-u*u+d*(d+2*o)+l);else d=n>0?-a:a,u=Math.max(0,-(n*d+s)),p=-u*u+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xl).addScaledVector(ms,d),p}intersectSphere(e,t){if(e.radius<0)return null;sr.subVectors(e.center,this.origin);let i=sr.dot(this.direction),r=sr.dot(sr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),c>=0?(a=(e.min.y-d.y)*c,n=(e.max.y-d.y)*c):(a=(e.max.y-d.y)*c,n=(e.min.y-d.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),u>=0?(s=(e.min.z-d.z)*u,o=(e.max.z-d.z)*u):(s=(e.max.z-d.z)*u,o=(e.min.z-d.z)*u),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,c=s.z,u=e.x-n.x,d=e.y-n.y,p=e.z-n.z,f=t.x-n.x,h=t.y-n.y,m=t.z-n.z,y=i.x-n.x,_=i.y-n.y,x=i.z-n.z,g=Math.abs(o),v=Math.abs(l),b=Math.abs(c),M,R,T,C,D,L,z,k,H,F,O,A;if(g>=v&&g>=b?(T=o,L=u,H=f,A=y,o>=0?(M=l,R=c,C=d,D=p,z=h,k=m,F=_,O=x):(M=c,R=l,C=p,D=d,z=m,k=h,F=x,O=_)):v>=b?(T=l,L=d,H=h,A=_,l>=0?(M=c,R=o,C=p,D=u,z=m,k=f,F=x,O=y):(M=o,R=c,C=u,D=p,z=f,k=m,F=y,O=x)):(T=c,L=p,H=m,A=x,c>=0?(M=o,R=l,C=u,D=d,z=f,k=h,F=y,O=_):(M=l,R=o,C=d,D=u,z=h,k=f,F=_,O=y)),T===0)return null;let B=M/T,Z=R/T,W=1/T,U=C-B*L,q=D-Z*L,Y=z-B*H,Q=k-Z*H,te=F-B*A,re=O-Z*A,J=te*Q-re*Y,ee=U*re-q*te,le=Y*q-Q*U;if(r){if(J<0||ee<0||le<0)return null}else if((J<0||ee<0||le<0)&&(J>0||ee>0||le>0))return null;let ue=J+ee+le;if(ue===0)return null;let ge=W*(J*L+ee*H+le*A);return(ue>0?ge<0:ge>0)?null:this.at(ge/ue,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qm=class extends rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yu=new nt,jr=new _c,_s=new Qn,Ku=new j,vs=new j,xs=new j,Ms=new j,Zu=new j,Ju=new j,Qu=new j,ys=new Ke,Ss=new Ke,bs=new Ke,Ml=new lt,Ts=new lt,$u=new j,Es=new j,si=class extends vr{constructor(e=new Ht,t=new qm){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],s=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(n&&o){Ts.setScalar(0);for(let l=0,c=n.length;l<c;l++){let u=o[l];u!==0&&(Ml.fromBufferAttribute(n[l],t),s?Ts.addScaledVector(Ml,u):Ts.addScaledVector(Ml.sub(i),u))}i.add(Ts)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_s.copy(i.boundingSphere),_s.applyMatrix4(a),jr.copy(e.ray).recast(e.near),_s.containsPoint(jr.origin)===!1&&(jr.intersectSphere(_s,Ku)===null||jr.origin.distanceToSquared(Ku)>(e.far-e.near)**2)||(Yu.copy(a).invert(),jr.copy(e.ray).applyMatrix4(Yu),(i.boundingBox===null||jr.intersectsBox(i.boundingBox)!==!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,u=a.attributes.normal,d=a.groups,p=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,h=d.length;f<h;f++){let m=d[f],y=n[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(s.count,Math.min(m.start+m.count,p.start+p.count));for(let g=_,v=x;g<v;g+=3){let b=s.getX(g),M=s.getX(g+1),R=s.getX(g+2);(r=ws(this,y,e,i,l,c,u,b,M,R))&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let f=Math.max(0,p.start),h=Math.min(s.count,p.start+p.count);for(let m=f,y=h;m<y;m+=3){let _=s.getX(m),x=s.getX(m+1),g=s.getX(m+2);(r=ws(this,n,e,i,l,c,u,_,x,g))&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,h=d.length;f<h;f++){let m=d[f],y=n[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let g=_,v=x;g<v;g+=3){let b=g,M=g+1,R=g+2;(r=ws(this,y,e,i,l,c,u,b,M,R))&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let f=Math.max(0,p.start),h=Math.min(o.count,p.start+p.count);for(let m=f,y=h;m<y;m+=3){let _=m,x=m+1,g=m+2;(r=ws(this,n,e,i,l,c,u,_,x,g))&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};Ym=class extends Ci{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Ft,c=Ft,u,d){super(null,n,s,o,l,c,r,a,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qr=new Qn,Km=new Ke(.5,.5),As=new j,xa=class{constructor(e=new Ar,t=new Ar,i=new Ar,r=new Ar,a=new Ar,n=new Ar){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ha,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],c=a[4],u=a[5],d=a[6],p=a[7],f=a[8],h=a[9],m=a[10],y=a[11],_=a[12],x=a[13],g=a[14],v=a[15];if(r[0].setComponents(l-n,p-c,y-f,v-_).normalize(),r[1].setComponents(l+n,p+c,y+f,v+_).normalize(),r[2].setComponents(l+s,p+u,y+h,v+x).normalize(),r[3].setComponents(l-s,p-u,y-h,v-x).normalize(),i)r[4].setComponents(o,d,m,g).normalize(),r[5].setComponents(l-o,p-d,y-m,v-g).normalize();else if(r[4].setComponents(l-o,p-d,y-m,v-g).normalize(),t===2e3)r[5].setComponents(l+o,p+d,y+m,v+g).normalize();else if(t===2001)r[5].setComponents(o,d,m,g).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qr)}intersectsSprite(e){return qr.center.set(0,0,0),qr.radius=.7071067811865476+Km.distanceTo(e.center),qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(qr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(As.x=r.normal.x>0?e.max.x:e.min.x,As.y=r.normal.y>0?e.max.y:e.min.y,As.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(As)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},eh=new nt,Zm=class Xd{constructor(){this.coordinateSystem=ha,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];eh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new xa),r[a].setFromProjectionMatrix(eh,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new xa),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Xd().copy(this)}},Ko=class extends rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},so=new j,oo=new j,th=new nt,_n=new _c,Rs=new Qn,yl=new j,ih=new j,xu=class extends vr{constructor(e=new Ht,t=new Ko){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)so.fromBufferAttribute(t,r-1),oo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=so.distanceTo(oo);e.setAttribute("lineDistance",new bt(i,1))}else Re("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rs.copy(i.boundingSphere),Rs.applyMatrix4(r),Rs.radius+=a,e.ray.intersectsSphere(Rs)===!1)return;th.copy(r).invert(),_n.copy(e.ray).applyMatrix4(th);let s=a/r.getMaxScaleOnAxis(),o=s*s,l=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,n.start),p=Math.min(c.count,n.start+n.count);for(let f=d,h=p-1;f<h;f+=l){let m=c.getX(f),y=c.getX(f+1),_=Cs(this,e,_n,o,m,y,f);_&&t.push(_)}if(this.isLineLoop){let f=c.getX(p-1),h=c.getX(d),m=Cs(this,e,_n,o,f,h,p-1);m&&t.push(m)}}else{let d=Math.max(0,n.start),p=Math.min(u.count,n.start+n.count);for(let f=d,h=p-1;f<h;f+=l){let m=Cs(this,e,_n,o,f,f+1,f);m&&t.push(m)}if(this.isLineLoop){let f=Cs(this,e,_n,o,p-1,d,p-1);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};Jm=class extends rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},rh=new nt,jl=new _c,Ps=new Qn,Ls=new j,Zo=class extends vr{constructor(e=new Ht,t=new Jm){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere),Ps.applyMatrix4(r),Ps.radius+=a,e.ray.intersectsSphere(Ps)===!1)return;rh.copy(r).invert(),jl.copy(e.ray).applyMatrix4(rh);let s=a/r.getMaxScaleOnAxis(),o=s*s,l=i.index,c=i.attributes.position;if(l!==null){let u=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let p=u,f=d;p<f;p++){let h=l.getX(p);Ls.fromBufferAttribute(c,h),ah(Ls,h,o,r,e,t,this)}}else{let u=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let p=u,f=d;p<f;p++)Ls.fromBufferAttribute(c,p),ah(Ls,p,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};jd=class extends Ci{constructor(e=[],t=301,i,r,a,n,s,o,l,c){super(e,t,i,r,a,n,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qa=class extends Ci{constructor(e,t,i=ua,r,a,n,s=Ft,o=Ft,l,c=Un,u=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},r,a,n,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qd=class extends qa{constructor(e,t=ua,i=301,r,a,n=Ft,s=Ft,o,l=Un){let c={width:e,height:e,depth:1},u=[c,c,c,c,c,c];super(e,e,t,i,r,a,n,s,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yd=class extends Ci{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vc=class Kd extends Ht{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],d=[],p=0,f=0;h("z","y","x",-1,-1,r,i,t,s,n,0),h("z","y","x",1,-1,r,i,-t,s,n,1),h("x","z","y",1,1,t,r,i,a,s,2),h("x","z","y",1,-1,t,r,-i,a,s,3),h("x","y","z",1,-1,t,i,r,a,n,4),h("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(d,2));function h(m,y,_,x,g,v,b,M,R,T,C){let D=v/R,L=b/T,z=v/2,k=b/2,H=M/2,F=R+1,O=T+1,A=0,B=0,Z=new j;for(let W=0;W<O;W++){let U=W*L-k;for(let q=0;q<F;q++)Z[m]=(q*D-z)*x,Z[y]=U*g,Z[_]=H,c.push(Z.x,Z.y,Z.z),Z[m]=0,Z[y]=0,Z[_]=M>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(q/R),d.push(1-W/T),A+=1}for(let W=0;W<T;W++)for(let U=0;U<R;U++){let q=p+U+F*W,Y=p+U+F*(W+1),Q=p+(U+1)+F*(W+1),te=p+(U+1)+F*W;l.push(q,Y,te),l.push(Y,Q,te),B+=6}o.addGroup(f,B,C),f+=B,p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kd(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Qm=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Re("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;n=t||e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),(l=i[r]-n)<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let c=i[r],u=i[r+1]-c,d=(n-c)/u;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new Ke:new j);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new j,r=[],a=[],n=[],s=new j,o=new nt;for(let p=0;p<=e;p++){let f=p/e;r[p]=this.getTangentAt(f,new j)}a[0]=new j,n[0]=new j;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);c<=l&&(l=c,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let p=1;p<=e;p++){if(a[p]=a[p-1].clone(),n[p]=n[p-1].clone(),s.crossVectors(r[p-1],r[p]),s.length()>2**-52){s.normalize();let f=Math.acos(ze(r[p-1].dot(r[p]),-1,1));a[p].applyMatrix4(o.makeRotationAxis(s,f))}n[p].crossVectors(r[p],a[p])}if(t===!0){let p=Math.acos(ze(a[0].dot(a[e]),-1,1));p/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(p=-p);for(let f=1;f<=e;f++)a[f].applyMatrix4(o.makeRotationAxis(r[f],p*f)),n[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};nh=new j,sh=new j,Sl=new xc,bl=new xc,Tl=new xc,oh=class extends Qm{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new j){let i=this.points,r=i.length,a=(r-+!this.closed)*e,n=Math.floor(a),s=a-n,o,l;this.closed?n+=n>0?0:(Math.floor(Math.abs(n)/r)+1)*r:s===0&&n===r-1&&(n=r-2,s=1),this.closed||n>0?o=i[(n-1)%r]:(sh.subVectors(i[0],i[1]).add(i[0]),o=sh);let c=i[n%r],u=i[(n+1)%r];if(this.closed||n+2<r?l=i[(n+2)%r]:(nh.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=nh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=o.distanceToSquared(c)**+d,f=c.distanceToSquared(u)**+d,h=u.distanceToSquared(l)**+d;f<1e-4&&(f=1),p<1e-4&&(p=f),h<1e-4&&(h=f),Sl.initNonuniformCatmullRom(o.x,c.x,u.x,l.x,p,f,h),bl.initNonuniformCatmullRom(o.y,c.y,u.y,l.y,p,f,h),Tl.initNonuniformCatmullRom(o.z,c.z,u.z,l.z,p,f,h)}else this.curveType==="catmullrom"&&(Sl.initCatmullRom(o.x,c.x,u.x,l.x,this.tension),bl.initCatmullRom(o.y,c.y,u.y,l.y,this.tension),Tl.initCatmullRom(o.z,c.z,u.z,l.z,this.tension));return t.set(Sl.calc(s),bl.calc(s),Tl.calc(s)),t}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new j().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},Mc=class Zd extends Ht{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),c=o+1,u=l+1,d=t/o,p=i/l,f=[],h=[],m=[],y=[];for(let _=0;_<u;_++){let x=_*p-s;for(let g=0;g<c;g++){let v=g*d-n;h.push(v,-x,0),m.push(0,0,1),y.push(g/o),y.push(1-_/l)}}for(let _=0;_<l;_++)for(let x=0;x<o;x++){let g=x+c*_,v=x+c*(_+1),b=x+1+c*(_+1),M=x+1+c*_;f.push(g,v,M),f.push(v,b,M)}this.setIndex(f),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(m,3)),this.setAttribute("uv",new bt(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zd(t.width,t.height,t.widthSegments,t.heightSegments)}},Mu=class Jd extends Ht{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),c=0,u=[],d=new j,p=new j,f=[],h=[],m=[],y=[];for(let _=0;_<=r;_++){let x=[],g=_/r,v=s+g*o,b=t*Math.cos(v),M=Math.sqrt(t*t-b*b),R=0;_===0&&s===0?R=.5/i:_===r&&l===Math.PI&&(R=-.5/i);for(let T=0;T<=i;T++){let C=T/i,D=a+C*n;d.x=-M*Math.cos(D),d.y=b,d.z=M*Math.sin(D),h.push(d.x,d.y,d.z),p.copy(d).normalize(),m.push(p.x,p.y,p.z),y.push(C+R,1-g),x.push(c++)}u.push(x)}for(let _=0;_<r;_++)for(let x=0;x<i;x++){let g=u[_][x+1],v=u[_][x],b=u[_+1][x],M=u[_+1][x+1];(_!==0||s>0)&&f.push(g,v,M),(_!==r-1||l<Math.PI)&&f.push(v,b,M)}this.setIndex(f),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(m,3)),this.setAttribute("uv",new bt(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jd(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};$m={clone:Ya,merge:Yt},eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eg,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ya(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let r=0;r<t.length;r++)i.push(t[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ke().fromArray(r.value);break;case"v3":this.uniforms[i].value=new j().fromArray(r.value);break;case"v4":this.uniforms[i].value=new lt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ie().fromArray(r.value);break;case"m4":this.uniforms[i].value=new nt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ig=class extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rg=class extends rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ag=class extends rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};$n=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(i):r,this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],(a=t[i-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ng=class extends $n{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pu,endingEnd:Pu}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Lu:a=e,s=2*t-i;break;case Du:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Lu:n=e,o=2*i-t;break;case Du:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(r-t),h=f*f,m=h*f,y=-d*m+2*d*h-d*f,_=(1+d)*m+(-1.5-2*d)*h+(-.5+d)*f+1,x=(-1-p)*m+(1.5+p)*h+.5*f,g=p*m-p*h;for(let v=0;v!==s;++v)a[v]=y*n[c+v]+_*n[l+v]+x*n[o+v]+g*n[u+v];return a}},sg=class extends $n{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(i-t)/(r-t),u=1-c;for(let d=0;d!==s;++d)a[d]=n[l+d]*u+n[o+d]*c;return a}},og=class extends $n{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lg=class extends $n{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this.inTangents,u=this.outTangents;if(!c||!u){let f=(i-t)/(r-t),h=1-f;for(let m=0;m!==s;++m)a[m]=n[l+m]*h+n[o+m]*f;return a}let d=s*2,p=e-1;for(let f=0;f!==s;++f){let h=n[l+f],m=n[o+f],y=p*d+f*2,_=u[y],x=u[y+1],g=e*d+f*2,v=c[g],b=c[g+1],M=ug(i,t,_,v,r);a[f]=$d(M,h,x,b,m)}return a}};Yi=class{constructor(e,t,i,r){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pa(t,this.TimeBufferType),this.values=Pa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Pa(e.times,Array),values:Pa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Ds(e.settings)&&(i.settings={inTangents:Pa(e.settings.inTangents,Array),outTangents:Pa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new og(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ng(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case io:t=this.InterpolantFactoryMethodDiscrete;break;case Gl:t=this.InterpolantFactoryMethodLinear;break;case Jo:t=this.InterpolantFactoryMethodSmooth;break;case Cu:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(i);return Re("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return io;case this.InterpolantFactoryMethodLinear:return Gl;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return Cu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Ds(this.settings)&&(ch(this.settings.inTangents,e),ch(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Ds(this.settings)&&(uh(this.settings.inTangents,e),uh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Le("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Le("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Le("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Le("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){Le("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Jo,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s];if(l!==e[s+1]&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,u=c-i,d=c+i;for(let p=0;p!==i;++p){let f=t[c+p];if(f!==t[u+p]||f!==t[d+p]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,u=n*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,n),this.values=t.slice(0,n*i)),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ds(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};Yi.prototype.ValueTypeName="",Yi.prototype.TimeBufferType=Float32Array,Yi.prototype.ValueBufferType=Float32Array,Yi.prototype.DefaultInterpolation=Gl;vn=class extends Yi{constructor(e,t,i){super(e,t,i)}};vn.prototype.ValueTypeName="bool",vn.prototype.ValueBufferType=Array,vn.prototype.DefaultInterpolation=io,vn.prototype.InterpolantFactoryMethodLinear=void 0,vn.prototype.InterpolantFactoryMethodSmooth=void 0;hg=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}};hg.prototype.ValueTypeName="color";dg=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}};dg.prototype.ValueTypeName="number";pg=class extends $n{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let c=l+s;l!==c;l+=4)pa.slerpFlat(a,0,n,l-s,n,l,o);return a}},hh=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new pg(this.times,this.values,this.getValueSize(),e)}};hh.prototype.ValueTypeName="quaternion",hh.prototype.InterpolantFactoryMethodSmooth=void 0;xn=class extends Yi{constructor(e,t,i){super(e,t,i)}};xn.prototype.ValueTypeName="string",xn.prototype.ValueBufferType=Array,xn.prototype.DefaultInterpolation=io,xn.prototype.InterpolantFactoryMethodLinear=void 0,xn.prototype.InterpolantFactoryMethodSmooth=void 0;fg=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}};fg.prototype.ValueTypeName="vector";El={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(dh(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!dh(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};mg=new class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){s++,a===!1&&r.onStart!==void 0&&r.onStart(c,n,s),a=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,u){return l.push(c,u),this},this.removeHandler=function(c){let u=l.indexOf(c);return u!==-1&&l.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],f=l[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yc=class{constructor(e){this.manager=e===void 0?mg:e,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yc.DEFAULT_MATERIAL_NAME="__DEFAULT";La=new WeakMap,gg=class extends yc{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,n=El.get(`image:${e}`);if(n!==void 0){if(n.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(n),a.manager.itemEnd(e)},0);else{let u=La.get(n);u===void 0&&(u=[],La.set(n,u)),u.push({onLoad:t,onError:r})}return n}let s=On("img");function o(){c(),t&&t(this);let u=La.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}La.delete(this),a.manager.itemEnd(e)}function l(u){c(),r&&r(u),El.remove(`image:${e}`);let d=La.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(u)}La.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function c(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),El.add(`image:${e}`,s),a.manager.itemStart(e),s.fetchPriority=this.priority,s.src=e,s}},_g=class extends yc{constructor(e){super(e)}load(e,t,i,r){let a=new Ci,n=new gg(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(e,function(s){a.image=s,a.needsUpdate=!0,t!==void 0&&t(a)},i,r),a}},Ns=new j,Is=new pa,Vi=new j,ep=class extends vr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nt,this.projectionMatrix=new nt,this.projectionMatrixInverse=new nt,this.coordinateSystem=ha,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ns,Is,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ns,Is,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ns,Is,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ns,Is,Vi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Er=new j,ph=new Ke,fh=new Ke,Ti=class extends ep{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fn*2*Math.atan(Math.tan(Rn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Er.x,Er.y).multiplyScalar(-e/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Er.x,Er.y).multiplyScalar(-e/Er.z)}getViewSize(e,t){return this.getViewBounds(e,ph,fh),t.subVectors(fh,ph)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rn*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sc=class extends ep{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Da=-90,Na=1,bc=class extends vr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ti(Da,Na,e,t);r.layers=this.layers,this.add(r);let a=new Ti(Da,Na,e,t);a.layers=this.layers,this.add(a);let n=new Ti(Da,Na,e,t);n.layers=this.layers,this.add(n);let s=new Ti(Da,Na,e,t);s.layers=this.layers,this.add(s);let o=new Ti(Da,Na,e,t);o.layers=this.layers,this.add(o);let l=new Ti(Da,Na,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let h=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;m=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=h,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},vg=class extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xg=RegExp("[\\[\\]\\.:\\/]","g"),Tc="[^\\[\\]\\.:\\/]",Mg="((?:WC+[\\/:])*)".replace("WC",Tc),yg="(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC",Tc),Sg="\\.(WC+)(?:\\[(.+)\\])?".replace("WC",Tc),bg=RegExp("^"+Mg+"([^\\[\\]:\\/]+)?"+yg+Sg+"$"),Tg=["material","materials","bones","map"],Us=["__proto__","constructor","prototype"],Eg=class{constructor(e,t,i){let r=i||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_t=class Fa{constructor(t,i,r){this.path=i,this.parsedPath=r||Fa.parseTrackName(i),this.node=Fa.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Fa.Composite(t,i,r):new Fa(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xg,"")}static parseTrackName(t){let i=bg.exec(t);if(i===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Tg.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Fa.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Re("PropertyBinding: No target node found for track: "+this.path+".");return}if(Us.includes(r)||Us.includes(i.objectIndex)||Us.includes(a)||Us.includes(n)){Le("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!t.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){Le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[a];if(s===void 0){Le("PropertyBinding: Trying to update property for track: "+i.nodeName+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){Le("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Eg,_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray],_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],Au=class{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},Au.prototype.isMatrix2=!0,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window<"u"&&(window.__THREE__?Re("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");Fe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
void main() {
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Ec=class extends Oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new jd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vc(5,5,5),a=new qt({name:"CubemapFromEquirect",uniforms:Ya(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let n=new si(r,a),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ai),new bc(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},ip=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bc(1,10,null),this._boxMesh=new si(new vc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Ag=256,vh=256,Rg=512,Cg=class{constructor(e){this._cubeMapGenerator=new ip(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):2**r)/64,n=Math.min(Math.max(no(6/a),16),Ag),s=Math.min(2*n,vh),o=2/s,l=2/n,c=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=lo(n,!1,!1),i.texture.minFilter=Ai);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ga("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(c*c),d.level.value=Math.log2(u.width/s),d.sourceSize.value=s,d.radius.value=n>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(no(i),vh),Rg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},pe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},Xi={basic:{uniforms:Yt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Yt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Yt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Yt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Yt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Yt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Yt([pe.points,pe.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Yt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Yt([pe.common,pe.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Yt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Yt([pe.sprite,pe.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distance:{uniforms:Yt([pe.common,pe.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distance_vert,fragmentShader:Fe.distance_frag},shadow:{uniforms:Yt([pe.lights,pe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Xi.physical={uniforms:Yt([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};Os={r:0,b:0,g:0},Pg=new nt,rp=new Ie;rp.set(-1,0,0,0,1,0,0,0,1);xh=256,Og=3,Fg=20,Mh=256,yh=16,Bg=3,zg=new j,kg=new Xe,Sh=class ap{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ip(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=zg}=n,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),u=this._getSourceTarget(!0);i>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,h=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(kg));let y=new bc(r,a,u);return y.position.copy(o),y.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=h,t.background=m,i>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,i)),this._applyPMREM(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(xh,no(t))}_fromTexture(t,i){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?xh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=lo(t,!1,!1),r=Math.log2(t)-Og;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=lo(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=Ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/yh);for(let s=0;s<=r;s++){let o=ap.lodToRoughness(s,r);if(s>r-Bg)n.roughness.value=o,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(Mh*o**4))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}};Yg={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};np=new Ci,sp=new qa(1,1),op=new qd(1),lp=new Od,cp=new Dm,up=new jd,bh=[],Th=[],Eh=new Float32Array(16),wh=new Float32Array(9),Ah=new Float32Array(4);I0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(r){switch(r){case 5126:return Zg;case 35664:return Jg;case 35665:return Qg;case 35666:return $g;case 35674:return e0;case 35675:return t0;case 35676:return i0;case 5124:case 35670:return r0;case 35667:case 35671:return a0;case 35668:case 35672:return n0;case 35669:case 35673:return s0;case 5125:return o0;case 36294:return l0;case 36295:return c0;case 36296:return u0;case 35678:case 36198:case 36298:case 36306:case 35682:return h0;case 35679:case 36299:case 36307:return d0;case 35680:case 36300:case 36308:case 36293:return p0;case 36289:case 36303:case 36311:case 36292:return f0}})(t.type)}},U0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(r){switch(r){case 5126:return m0;case 35664:return g0;case 35665:return _0;case 35666:return v0;case 35674:return x0;case 35675:return M0;case 35676:return y0;case 5124:case 35670:return S0;case 35667:case 35671:return b0;case 35668:case 35672:return T0;case 35669:case 35673:return E0;case 5125:return w0;case 36294:return A0;case 36295:return R0;case 36296:return C0;case 35678:case 36198:case 36298:case 36306:case 35682:return P0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return D0;case 36289:case 36303:case 36311:case 36292:return N0}})(t.type)}},O0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},wl=/(\w+)(\])?(\[|\.)?/g;Ws=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);F0(s,e.getUniformLocation(t,s.name),this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};B0=37297,z0=0,Ph=new Ie;k0={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"},Fs=new j;V0=/^[ \t]*#include +<([\w\d./]+)>/gm;G0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;X0={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"},j0={302:"ENVMAP_MODE_REFRACTION"},q0={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};K0=0,Z0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new J0(e),t.set(e,i)),i}},J0=class{constructor(e){this.id=K0++,this.code=e,this.usedTimes=0}};r_=0;o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,c_=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],u_=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],zh=new nt,yn=new j,Al=new j;m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,__=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Yd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new qt({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new si(new Mc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v_=class extends da{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,c=null,u=null,d=null,p=null,f=null,h=typeof XRWebGLBinding<"u",m=new __,y={},_=t.getContextAttributes(),x=null,g=null,v=[],b=[],M=new Ke,R=null,T=null,C=new Ti;C.viewport=new lt;let D=new Ti;D.viewport=new lt;let L=[C,D],z=new vg,k=null,H=null;function F(U){let q=b.indexOf(U.inputSource);if(q===-1)return;let Y=v[q];Y!==void 0&&(Y.update(U.inputSource,U.frame,l||n),Y.dispatchEvent({type:U.type,data:U.inputSource}))}function O(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",A);for(let U=0;U<v.length;U++){let q=b[U];q!==null&&(b[U]=null,v[U].disconnect(q))}k=null,H=null,m.reset();for(let U in y)delete y[U];if(e.setRenderTarget(x),p=null,d=null,u=null,r=null,g=null,W.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(M.width,M.height,!1),T!==null){let U=T.camera;U.fov=T.fov,U.zoom=T.zoom,U.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}function A(U){for(let q=0;q<U.removed.length;q++){let Y=U.removed[q],Q=b.indexOf(Y);Q>=0&&(b[Q]=null,v[Q].disconnect(Y))}for(let q=0;q<U.added.length;q++){let Y=U.added[q],Q=b.indexOf(Y);if(Q===-1){for(let re=0;re<v.length;re++)if(re>=b.length){b.push(Y),Q=re;break}else if(b[re]===null){b[re]=Y,Q=re;break}if(Q===-1)break}let te=v[Q];te&&te.connect(Y)}}function B(U,q){q===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(q.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let q=v[U];return q===void 0&&(q=new sl,v[U]=q),q.getTargetRaySpace()},this.getControllerGrip=function(U){let q=v[U];return q===void 0&&(q=new sl,v[U]=q),q.getGripSpace()},this.getHand=function(U){let q=v[U];return q===void 0&&(q=new sl,v[U]=q),q.getHandSpace()},this.setFramebufferScaleFactor=function(U){a=U,i.isPresenting===!0&&Re("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){s=U,i.isPresenting===!0&&Re("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return d===null?p:d},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(U){if((r=U)!==null){if(x=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",O),r.addEventListener("inputsourceschange",A),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(M),h&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,Y=null,Q=null;_.depth&&(Q=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=_.stencil?eo:Un,Y=_.stencil?pc:ua);let te={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:a};u=this.getBinding(),d=u.createProjectionLayer(te),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new Oi(d.textureWidth,d.textureHeight,{format:$s,type:na,depthTexture:new qa(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let q={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,q),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),g=new Oi(p.framebufferWidth,p.framebufferHeight,{format:$s,type:na,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),W.setContext(r),W.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()},this.updateCamera=function(U){if(r===null)return;let q=U.near,Y=U.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),z.near=D.near=C.near=q,z.far=D.far=C.far=Y,(k!==z.near||H!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),k=z.near,H=z.far),z.layers.mask=U.layers.mask|6,C.layers.mask=z.layers.mask&-5,D.layers.mask=z.layers.mask&-3;let Q=U.parent,te=z.cameras;B(z,Q);for(let re=0;re<te.length;re++)B(te[re],Q);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),T===null&&U.isPerspectiveCamera&&(T={camera:U,fov:U.fov,zoom:U.zoom}),(function(re,J,ee){ee===null?re.matrix.copy(J.matrixWorld):(re.matrix.copy(ee.matrixWorld),re.matrix.invert(),re.matrix.multiply(J.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(J.projectionMatrix),re.projectionMatrixInverse.copy(J.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Fn*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)})(U,z,Q)},this.getCamera=function(){return z},this.getFoveation=function(){if(d!==null||p!==null)return o},this.setFoveation=function(U){o=U,d!==null&&(d.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(U){return y[U]};let Z=null,W=new tp;W.setAnimationLoop(function(U,q){if(c=q.getViewerPose(l||n),f=q,c!==null){let Y=c.views;p!==null&&(e.setRenderTargetFramebuffer(g,p.framebuffer),e.setRenderTarget(g));let Q=!1;Y.length!==z.cameras.length&&(z.cameras.length=0,Q=!0);for(let re=0;re<Y.length;re++){let J=Y[re],ee=null;if(p!==null)ee=p.getViewport(J);else{let ue=u.getViewSubImage(d,J);ee=ue.viewport,re===0&&(e.setRenderTargetTextures(g,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(g))}let le=L[re];le===void 0&&(le=new Ti,le.layers.enable(re),le.viewport=new lt,L[re]=le),le.matrix.fromArray(J.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(J.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(ee.x,ee.y,ee.width,ee.height),re===0&&(z.matrix.copy(le.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Q===!0&&z.cameras.push(le)}let te=r.enabledFeatures;if(te&&te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){u=i.getBinding();let re=u.getDepthInformation(Y[0]);re&&re.isValid&&re.texture&&m.init(re,r.renderState)}if(te&&te.includes("camera-access")&&h){e.state.unbindTexture(),u=i.getBinding();for(let re=0;re<Y.length;re++){let J=Y[re].camera;if(J){let ee=y[J];ee||(ee=new Yd,y[J]=ee);let le=u.getCameraImage(J);ee.sourceTexture=le}}}}for(let Y=0;Y<v.length;Y++){let Q=b[Y],te=v[Y];Q!==null&&te!==void 0&&te.update(Q,q,l||n)}Z&&Z(U,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),f=null}),this.setAnimationLoop=function(U){Z=U},this.dispose=function(){}}},x_=new nt,hp=new Ie;hp.set(-1,0,0,0,1,0,0,0,1);S_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null,b_=class{constructor(e={}){let{canvas:t=(function(){let E=On("canvas");return E.style.display="block",E})(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=na}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=n;let h=p,m=new Set([Dd,Ld,Pd]),y=new Set([na,ua,Ad,pc,Rd,Cd]),_=new Uint32Array(4),x=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,b=null,M=[],R=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,L=null,z=null,k=null,H=null;this._outputColorSpace=Ui;let F=0,O=0,A=null,B=-1,Z=null,W=new lt,U=new lt,q=null,Y=new Xe(0),Q=0,te=t.width,re=t.height,J=1,ee=null,le=null,ue=new lt(0,0,te,re),ge=new lt(0,0,te,re),ye=!1,V=new xa,oe=new Zm,w=!1,S=!1,I=new nt,K=new j,X=new lt,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function N(){return A===null?J:1}let P=i;function Te(E,G){return t.getContext(E,G)}let we,me,ce,Ge,_e,Ee,We,he,Ae,Be,tt,$e,Nt,ht,ve,He,Pe,zt,kt,xi,mt,Vt,kr;try{let E={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",Io,!1),t.addEventListener("webglcontextrestored",Uo,!1),t.addEventListener("webglcontextcreationerror",Oo,!1),P===null){let G="webgl2";if((P=Te(G,E))===null)throw Te(G)?Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jc()}catch(E){throw t.removeEventListener("webglcontextlost",Io,!1),t.removeEventListener("webglcontextrestored",Uo,!1),t.removeEventListener("webglcontextcreationerror",Oo,!1),Le("WebGLRenderer: "+E.message),E}function Jc(){we=new Hg(P),we.init(),mt=new f_(P,we),me=new Ig(P,we,e,mt),ce=new d_(P,we),me.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),z=P.createFramebuffer(),k=P.createFramebuffer(),H=P.createFramebuffer(),Ge=new Xg(P),_e=new $0,Ee=new p_(P,we,ce,_e,me,mt,Ge),We=new Vg(C),he=new wg(P),Vt=new Dg(P,he),Ae=new Gg(P,he,Ge,Vt),Be=new qg(P,Ae,he,Vt,Ge),zt=new jg(P,me,Ee),ve=new Ug(_e),tt=new Q0(C,We,we,me,Vt,ve),$e=new M_(C,_e),Nt=new t_,ht=new s_(we),Pe=new Lg(C,We,ce,Be,f,o),He=new h_(C,Be,me),kr=new y_(P,Ge,me,ce),kt=new Ng(P,we,Ge),xi=new Wg(P,we,Ge),Ge.programs=tt.programs,C.capabilities=me,C.extensions=we,C.properties=_e,C.renderLists=Nt,C.shadowMap=He,C.state=ce,C.info=Ge}h!==1009&&(T=new Kg(h,t.width,t.height,s,r,a));let wt=new v_(C,P);function Io(E){E.preventDefault(),Iu("WebGLRenderer: Context Lost."),D=!0}function Uo(){Iu("WebGLRenderer: Context Restored."),D=!1;let E=Ge.autoReset,G=He.enabled,$=He.autoUpdate,ae=He.needsUpdate,ie=He.type;Jc(),Ge.autoReset=E,He.enabled=G,He.autoUpdate=$,He.needsUpdate=ae,He.type=ie}function Oo(E){Le("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Qc(E){let G=E.target;G.removeEventListener("dispose",Qc),(function($){(function(ae){let ie=_e.get(ae).programs;ie!==void 0&&(ie.forEach(function(de){tt.releaseProgram(de)}),ae.isShaderMaterial||ae.isNodeMaterial)&&tt.releaseShaderCache(ae)})($),_e.remove($)})(G)}function $c(E,G,$,ae){L!==null&&E.isNodeMaterial&&L.setObject(ae,E),w===!0&&ve.setState(E,$,!1),E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=1,E.needsUpdate=!0,nn(E,G,ae),E.side=0,E.needsUpdate=!0,nn(E,G,ae),E.side=2):nn(E,G,ae)}this.xr=wt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=we.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=we.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(E){E!==void 0&&E!==J&&(J=E,this.setSize(te,re,!1))},this.getSize=function(E){return E.set(te,re)},this.setSize=function(E,G,$=!0){wt.isPresenting?Re("WebGLRenderer: Can't change size while VR device is presenting."):(te=E,re=G,t.width=Math.floor(E*J),t.height=Math.floor(G*J),$===!0&&(t.style.width=E+"px",t.style.height=G+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,E,G))},this.getDrawingBufferSize=function(E){return E.set(te*J,re*J).floor()},this.setDrawingBufferSize=function(E,G,$){te=E,re=G,J=$,t.width=Math.floor(E*$),t.height=Math.floor(G*$),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(h===1009)Le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");else{if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){Re("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(E||[])}},this.getCurrentViewport=function(E){return E.copy(W)},this.getViewport=function(E){return E.copy(ue)},this.setViewport=function(E,G,$,ae){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,G,$,ae),ce.viewport(W.copy(ue).multiplyScalar(N()).round())},this.getScissor=function(E){return E.copy(ge)},this.setScissor=function(E,G,$,ae){E.isVector4?ge.set(E.x,E.y,E.z,E.w):ge.set(E,G,$,ae),ce.scissor(U.copy(ge).multiplyScalar(N()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(E){ce.setScissorTest(ye=E)},this.setOpaqueSort=function(E){ee=E},this.setTransparentSort=function(E){le=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,$=!0){let ae=0;if(E){let ie=!1;if(A!==null){let de=A.texture.format;ie=m.has(de)}if(ie){let de=A.texture.type,fe=y.has(de),xe=Pe.getClearColor(),Me=Pe.getClearAlpha(),Ne=xe.r,ke=xe.g,Qe=xe.b;fe?(_[0]=Ne,_[1]=ke,_[2]=Qe,_[3]=Me,P.clearBufferuiv(P.COLOR,0,_)):(x[0]=Ne,x[1]=ke,x[2]=Qe,x[3]=Me,P.clearBufferiv(P.COLOR,0,x))}else ae|=P.COLOR_BUFFER_BIT}G&&(ae|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(ae|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&P.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),L=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Io,!1),t.removeEventListener("webglcontextrestored",Uo,!1),t.removeEventListener("webglcontextcreationerror",Oo,!1),T!==null&&T.dispose(),Pe.dispose(),Nt.dispose(),ht.dispose(),Ee.dispose(),_e.dispose(),We.dispose(),Be.dispose(),Ae.dispose(),Vt.dispose(),kr.dispose(),tt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",eu),wt.removeEventListener("sessionend",tu),Vr.stop()},this.renderBufferDirect=function(E,G,$,ae,ie,de){G===null&&(G=ne);let fe=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,xe=(function(Je,at,It,Ce,De){at.isScene!==!0&&(at=ne),Ee.resetTextureUnits();let Pi=at.fog,zo=Ce.isMeshStandardMaterial||Ce.isMeshLambertMaterial||Ce.isMeshPhongMaterial?at.environment:null,sn=A===null?C.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:qe.workingColorSpace,on=Ce.isMeshStandardMaterial||Ce.isMeshLambertMaterial&&!Ce.envMap||Ce.isMeshPhongMaterial&&!Ce.envMap,Bi=We.get(Ce.envMap||zo,on),fa=Ce.vertexColors===!0&&!!It.attributes.color&&It.attributes.color.itemSize===4,$i=!!It.attributes.tangent&&(!!Ce.normalMap||Ce.anisotropy>0),ko=!!It.morphAttributes.position,ma=!!It.morphAttributes.normal,Tf=!!It.morphAttributes.color,Vo=0;Ce.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Vo=C.toneMapping);let cu=It.morphAttributes.position||It.morphAttributes.normal||It.morphAttributes.color,Ef=cu===void 0?0:cu.length,Ue=_e.get(Ce),er=b.state.lights;if(w===!0&&(S===!0||Je!==Z)){let Oe=Je===Z&&Ce.id===B;ve.setState(Ce,Je,Oe)}let ga=!1,Ho=!1;Ce.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==er.state.version||De.isBatchedMesh&&Ue.batching===!1||!De.isBatchedMesh&&Ue.batching===!0||De.isBatchedMesh&&Ue.batchingColor===!0&&De._colorsTexture===null||De.isBatchedMesh&&Ue.batchingColor===!1&&De._colorsTexture!==null||De.isInstancedMesh&&Ue.instancing===!1||!De.isInstancedMesh&&Ue.instancing===!0||De.isSkinnedMesh&&Ue.skinning===!1||!De.isSkinnedMesh&&Ue.skinning===!0||De.isInstancedMesh&&Ue.instancingColor===!0&&De.instanceColor===null||De.isInstancedMesh&&Ue.instancingColor===!1&&De.instanceColor!==null||De.isInstancedMesh&&Ue.instancingMorph===!0&&De.morphTexture===null||De.isInstancedMesh&&Ue.instancingMorph===!1&&De.morphTexture!==null?ga=!0:Ue.envMap===Bi?Ce.fog===!0&&Ue.fog!==Pi||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==ve.numPlanes||Ue.numIntersection!==ve.numIntersection)?ga=!0:Ue.vertexAlphas===fa&&Ue.vertexTangents===$i&&Ue.morphTargets===ko&&Ue.morphNormals===ma&&Ue.morphColors===Tf&&Ue.morphTargetsCount===Ef&&Ue.numLightProbeGrids===nu(b.state.lightProbeGridArray)?(Ue.outputColorSpace!==sn||Ue.toneMapping!==Vo)&&(Ho=!0):ga=!0:ga=!0:(ga=!0,Ue.__version=Ce.version);let Mr=Ue.currentProgram;(ga===!0||Ho===!0)&&(Mr=Ho===!0?(function(Oe,ot,Mi,cn,hu){let Hr=_e.get(Oe),du=Hr.currentProgram.id+","+cn+","+hu,un=Hr.programVariants.get(du);return un===void 0?(un=nn(Oe,ot,Mi),Hr.programVariants.set(du,un)):(Hr.currentProgram=un,Hr.uniformsList=null,Hr.outputColorSpace=cn,Hr.toneMapping=hu),un})(Ce,at,De,sn,Vo):nn(Ce,at,De),L&&Ce.isNodeMaterial&&L.onUpdateProgram(Ce,Mr,Ue));let uu=!1,ln=!1,Go=!1,ct=Mr.getUniforms(),ai=Ue.uniforms;if(ce.useProgram(Mr.program)&&(Go=ln=uu=!0),Ce.id!==B&&(B=Ce.id,ln=!0),uu||Z!==Je){ce.buffers.depth.getReversed()&&Je.reversedDepth!==!0&&(Je._reversedDepth=!0,Je.updateProjectionMatrix()),ct.setValue(P,"projectionMatrix",Je.projectionMatrix),ct.setValue(P,"viewMatrix",Je.matrixWorldInverse);let Oe=ct.map.cameraPosition;Oe!==void 0&&Oe.setValue(P,K.setFromMatrixPosition(Je.matrixWorld)),me.logarithmicDepthBuffer&&ct.setValue(P,"logDepthBufFC",2/(Math.log(Je.far+1)/Math.LN2)),(Ce.isMeshPhongMaterial||Ce.isMeshToonMaterial||Ce.isMeshLambertMaterial||Ce.isMeshBasicMaterial||Ce.isMeshStandardMaterial||Ce.isShaderMaterial)&&ct.setValue(P,"isOrthographic",Je.isOrthographicCamera===!0),Z!==Je&&(Z=Je,Go=ln=!0)}if(Ue.needsLights&&(er.state.sunShadowMap.length>0&&ct.setValue(P,"sunShadowMap",er.state.sunShadowMap,Ee),er.state.directionalShadowMap.length>0&&ct.setValue(P,"directionalShadowMap",er.state.directionalShadowMap,Ee),er.state.spotShadowMap.length>0&&ct.setValue(P,"spotShadowMap",er.state.spotShadowMap,Ee),er.state.pointShadowMap.length>0&&ct.setValue(P,"pointShadowMap",er.state.pointShadowMap,Ee)),De.isSkinnedMesh){ct.setOptional(P,De,"bindMatrix"),ct.setOptional(P,De,"bindMatrixInverse");let Oe=De.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),ct.setValue(P,"boneTexture",Oe.boneTexture,Ee))}De.isBatchedMesh&&(ct.setOptional(P,De,"batchingTexture"),ct.setValue(P,"batchingTexture",De._matricesTexture,Ee),ct.setOptional(P,De,"batchingIdTexture"),ct.setValue(P,"batchingIdTexture",De._indirectTexture,Ee),ct.setOptional(P,De,"batchingColorTexture"),De._colorsTexture!==null&&ct.setValue(P,"batchingColorTexture",De._colorsTexture,Ee));let Wo=It.morphAttributes;if((Wo.position!==void 0||Wo.normal!==void 0||Wo.color!==void 0)&&zt.update(De,It,Mr),(ln||Ue.receiveShadow!==De.receiveShadow)&&(Ue.receiveShadow=De.receiveShadow,ct.setValue(P,"receiveShadow",De.receiveShadow)),(Ce.isMeshStandardMaterial||Ce.isMeshLambertMaterial||Ce.isMeshPhongMaterial)&&Ce.envMap===null&&at.environment!==null&&(ai.envMapIntensity.value=at.environmentIntensity),ai.dfgLUT!==void 0&&(ai.dfgLUT.value=(Hi===null&&(Hi=new Ym(S_,16,16,to,Ir),Hi.name="DFG_LUT",Hi.minFilter=Ai,Hi.magFilter=Ai,Hi.wrapS=ur,Hi.wrapT=ur,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi)),ln){if(ct.setValue(P,"toneMappingExposure",C.toneMappingExposure),Ue.needsLights&&(function(Oe,ot){Oe.ambientLightColor.needsUpdate=ot,Oe.sunLights.needsUpdate=ot,Oe.sunLightShadows.needsUpdate=ot,Oe.directionalLights.needsUpdate=ot,Oe.directionalLightShadows.needsUpdate=ot,Oe.pointLights.needsUpdate=ot,Oe.pointLightShadows.needsUpdate=ot,Oe.spotLights.needsUpdate=ot,Oe.spotLightShadows.needsUpdate=ot,Oe.rectAreaLights.needsUpdate=ot,Oe.hemisphereLights.needsUpdate=ot})(ai,Go),Pi&&Ce.fog===!0&&$e.refreshFogUniforms(ai,Pi),$e.refreshMaterialUniforms(ai,Ce,J,re,b.state.transmissionRenderTarget[Je.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Oe=g,ot=0;for(let Mi of b.state.lightProbeGridArray)Mi.texture!==null&&(Oe.textures[ot]=Mi.texture,Oe.min[ot]=Mi.boundingBox.min,Oe.max[ot]=Mi.boundingBox.max,Oe.resolution[ot]=Mi.resolution,Oe.intensity[ot]=Mi.intensity,ot++);for(let Mi in Oe)Oe[Mi].length=ot;ai.probesSH.value=Oe.textures,ai.probesMin.value=Oe.min,ai.probesMax.value=Oe.max,ai.probesResolution.value=Oe.resolution,ai.probesIntensity.value=Oe.intensity}Ws.upload(P,su(Ue),ai,Ee)}if(Ce.isShaderMaterial&&Ce.uniformsNeedUpdate===!0&&(Ws.upload(P,su(Ue),ai,Ee),Ce.uniformsNeedUpdate=!1),Ce.isSpriteMaterial&&ct.setValue(P,"center",De.center),ct.setValue(P,"modelViewMatrix",De.modelViewMatrix),ct.setValue(P,"normalMatrix",De.normalMatrix),ct.setValue(P,"modelMatrix",De.matrixWorld),Ce.uniformsGroups!==void 0){let Oe=Ce.uniformsGroups;for(let ot=0,Mi=Oe.length;ot<Mi;ot++){let cn=Oe[ot];kr.update(cn,Mr),kr.bind(cn,Mr)}}return Mr})(E,G,$,ae,ie);ce.setMaterial(ae,fe);let Me=$.index,Ne=1;if(ae.wireframe===!0){if((Me=Ae.getWireframeAttribute($))===void 0)return;Ne=2}let ke=$.drawRange,Qe=$.attributes.position,Se=ke.start*Ne,et=(ke.start+ke.count)*Ne;de!==null&&(Se=Math.max(Se,de.start*Ne),et=Math.min(et,(de.start+de.count)*Ne)),Me===null?Qe!=null&&(Se=Math.max(Se,0),et=Math.min(et,Qe.count)):(Se=Math.max(Se,0),et=Math.min(et,Me.count));let Mt=et-Se;if(Mt<0||Mt===1/0)return;Vt.setup(ie,ae,xe,$,Me);let gt,Ze=kt;if(Me!==null&&(gt=he.get(Me),(Ze=xi).setIndex(gt)),ie.isMesh)ae.wireframe===!0?(ce.setLineWidth(ae.wireframeLinewidth*N()),Ze.setMode(P.LINES)):Ze.setMode(P.TRIANGLES);else if(ie.isLine){let Je=ae.linewidth;Je===void 0&&(Je=1),ce.setLineWidth(Je*N()),ie.isLineSegments?Ze.setMode(P.LINES):ie.isLineLoop?Ze.setMode(P.LINE_LOOP):Ze.setMode(P.LINE_STRIP)}else ie.isPoints?Ze.setMode(P.POINTS):ie.isSprite&&Ze.setMode(P.TRIANGLES);if(ie.isBatchedMesh)if(we.get("WEBGL_multi_draw"))Ze.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let Je=ie._multiDrawStarts,at=ie._multiDrawCounts,It=ie._multiDrawCount,Ce=Me?he.get(Me).bytesPerElement:1,De=_e.get(ae).currentProgram.getUniforms();for(let Pi=0;Pi<It;Pi++)De.setValue(P,"_gl_DrawID",Pi),Ze.render(Je[Pi]/Ce,at[Pi])}else if(ie.isInstancedMesh)Ze.renderInstances(Se,Mt,ie.count);else if($.isInstancedBufferGeometry){let Je=$._maxInstanceCount===void 0?1/0:$._maxInstanceCount,at=Math.min($.instanceCount,Je);Ze.renderInstances(Se,Mt,at)}else Ze.render(Se,Mt)},this.compile=function(E,G,$=null){$===null&&($=E),L!==null&&L.renderStart(E,G,$),b=ht.get($),b.init(G),R.push(b),$.traverseVisible(function(ie){ie.isLight&&ie.layers.test(G.layers)&&(b.pushLight(ie),ie.castShadow&&b.pushShadow(ie))}),E!==$&&E.traverseVisible(function(ie){ie.isLight&&ie.layers.test(G.layers)&&(b.pushLight(ie),ie.castShadow&&b.pushShadow(ie))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),S=this.localClippingEnabled,(w=ve.init(this.clippingPlanes,S))===!0&&ve.setGlobalState(this.clippingPlanes,G),L!==null&&He.render(b.state.shadowsArray,$,G);let ae=new Set;return E.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let de=ie.material;if(de)if(Array.isArray(de))for(let fe=0;fe<de.length;fe++){let xe=de[fe];$c(xe,$,G,ie),ae.add(xe)}else $c(de,$,G,ie),ae.add(de)}),b=R.pop(),L!==null&&L.renderEnd(),ae},this.compileAsync=function(E,G,$=null){let ae=this.compile(E,G,$);return new Promise(ie=>{function de(){ae.forEach(function(fe){let xe=_e.get(fe).currentProgram;(xe===void 0||xe.isReady())&&ae.delete(fe)}),ae.size===0?ie(E):setTimeout(de,10)}we.get("KHR_parallel_shader_compile")===null?setTimeout(de,10):de()})};let Fo=null;function eu(){Vr.stop()}function tu(){Vr.start()}let Vr=new tp;function Bo(E,G,$,ae){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let de=G.isArrayCamera?oe:V;if(!E.frustumCulled||E.intersectsFrustum(de)){ae&&X.setFromMatrixPosition(E.matrixWorld).applyMatrix4(I);let fe=Be.update(E),xe=E.material;xe.visible&&v.push(E,fe,xe,$,X.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let de=G.isArrayCamera?oe:V;if(!E.frustumCulled||E.intersectsFrustum(de)){let fe=Be.update(E),xe=E.material;if(ae&&(E.boundingSphere===void 0?(fe.boundingSphere===null&&fe.computeBoundingSphere(),X.copy(fe.boundingSphere.center)):(E.boundingSphere===null&&E.computeBoundingSphere(),X.copy(E.boundingSphere.center)),X.applyMatrix4(E.matrixWorld).applyMatrix4(I)),Array.isArray(xe)){let Me=fe.groups;for(let Ne=0,ke=Me.length;Ne<ke;Ne++){let Qe=Me[Ne],Se=xe[Qe.materialIndex];Se&&Se.visible&&v.push(E,fe,Se,$,X.z,Qe,G)}}else xe.visible&&v.push(E,fe,xe,$,X.z,null,G)}}}let ie=E.children;for(let de=0,fe=ie.length;de<fe;de++)Bo(ie[de],G,$,ae)}function iu(E,G,$,ae){let{opaque:ie,transmissive:de,transparent:fe}=E;b.setupLightsView($),w===!0&&ve.setGlobalState(C.clippingPlanes,$),ae&&ce.viewport(W.copy(ae)),ie.length>0&&is(ie,G,$),de.length>0&&is(de,G,$),fe.length>0&&is(fe,G,$),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function ru(E,G,$,ae){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ae.id]===void 0){let Qe=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ae.id]=new Oi(1,1,{generateMipmaps:!0,type:Qe?Ir:na,minFilter:wo,samples:Math.max(4,me.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let ie=b.state.transmissionRenderTarget[ae.id],de=ae.viewport||W;ie.setSize(de.z*C.transmissionResolutionScale,de.w*C.transmissionResolutionScale);let fe=C.getRenderTarget(),xe=C.getActiveCubeFace(),Me=C.getActiveMipmapLevel();C.setRenderTarget(ie),C.getClearColor(Y),(Q=C.getClearAlpha())<1&&C.setClearColor(16777215,.5),C.clear(),se&&Pe.render($);let Ne=C.toneMapping;C.toneMapping=0;let ke=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),b.setupLightsView(ae),w===!0&&ve.setGlobalState(C.clippingPlanes,ae),is(E,$,ae),Ee.updateMultisampleRenderTarget(ie),Ee.updateRenderTargetMipmap(ie),we.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Se=0,et=G.length;Se<et;Se++){let{object:Mt,geometry:gt,material:Ze,group:Je}=G[Se];if(Ze.side===2&&Mt.layers.test(ae.layers)){let at=Ze.side;Ze.side=1,Ze.needsUpdate=!0,au(Mt,$,ae,gt,Ze,Je),Ze.side=at,Ze.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ee.updateMultisampleRenderTarget(ie),Ee.updateRenderTargetMipmap(ie))}C.setRenderTarget(fe,xe,Me),C.setClearColor(Y,Q),ke!==void 0&&(ae.viewport=ke),C.toneMapping=Ne}function is(E,G,$){let ae=G.isScene===!0?G.overrideMaterial:null;for(let ie=0,de=E.length;ie<de;ie++){let fe=E[ie],{object:xe,geometry:Me,group:Ne}=fe,ke=fe.material;ke.allowOverride===!0&&ae!==null&&(ke=ae),xe.layers.test($.layers)&&au(xe,G,$,Me,ke,Ne)}}function au(E,G,$,ae,ie,de){L!==null&&ie.isNodeMaterial&&L.setObject(E,ie),E.onBeforeRender(C,G,$,ae,ie,de),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ie.onBeforeRender(C,G,$,ae,E,de),ie.transparent===!0&&ie.side===2&&ie.forceSinglePass===!1?(ie.side=1,ie.needsUpdate=!0,C.renderBufferDirect($,G,ae,ie,E,de),ie.side=0,ie.needsUpdate=!0,C.renderBufferDirect($,G,ae,ie,E,de),ie.side=2):C.renderBufferDirect($,G,ae,ie,E,de),E.onAfterRender(C,G,$,ae,ie,de)}function nu(E){let G=0;for(let $ of E)$.texture!==null&&G++;return G}function nn(E,G,$){G.isScene!==!0&&(G=ne);let ae=_e.get(E),ie=b.state.lights,de=b.state.shadowsArray,fe=ie.state.version,xe=tt.getParameters(E,ie.state,de,G,$,b.state.lightProbeGridArray),Me=tt.getProgramCacheKey(xe),Ne=ae.programs;ae.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,ae.fog=G.fog;let ke=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;ae.envMap=We.get(E.envMap||ae.environment,ke),ae.envMapRotation=ae.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Ne===void 0&&(E.addEventListener("dispose",Qc),Ne=new Map,ae.programs=Ne,ae.programVariants=new Map);let Qe=Ne.get(Me);if(Qe!==void 0){if(ae.currentProgram===Qe&&ae.lightsStateVersion===fe)return ou(E,xe),Qe}else xe.uniforms=tt.getUniforms(E),L!==null&&E.isNodeMaterial&&L.build(E,$,xe),E.onBeforeCompile(xe,C),Qe=tt.acquireProgram(xe,Me),Ne.set(Me,Qe),ae.uniforms=xe.uniforms;let Se=ae.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Se.clippingPlanes=ve.uniform),ou(E,xe),ae.needsLights=E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0,ae.lightsStateVersion=fe,ae.needsLights&&(Se.ambientLightColor.value=ie.state.ambient,Se.sunLights.value=ie.state.sun,Se.sunLightShadows.value=ie.state.sunShadow,Se.directionalLights.value=ie.state.directional,Se.directionalLightShadows.value=ie.state.directionalShadow,Se.spotLights.value=ie.state.spot,Se.spotLightShadows.value=ie.state.spotShadow,Se.rectAreaLights.value=ie.state.rectArea,Se.ltc_1.value=ie.state.rectAreaLTC1,Se.ltc_2.value=ie.state.rectAreaLTC2,Se.pointLights.value=ie.state.point,Se.pointLightShadows.value=ie.state.pointShadow,Se.hemisphereLights.value=ie.state.hemi,Se.sunShadowMatrix.value=ie.state.sunShadowMatrix,Se.sunShadowCascade.value=ie.state.sunShadowCascade,Se.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Se.spotLightMatrix.value=ie.state.spotLightMatrix,Se.spotLightMap.value=ie.state.spotLightMap,Se.pointShadowMatrix.value=ie.state.pointShadowMatrix),ae.numLightProbeGrids=nu(b.state.lightProbeGridArray),ae.currentProgram=Qe,ae.uniformsList=null,Qe}function su(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=Ws.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function ou(E,G){let $=_e.get(E);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function lu(E){let G=_e.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=me.textureFormatReadable(E.format),G.__typeReadable=me.textureTypeReadable(E.type)),G}Vr.setAnimationLoop(function(E){Fo&&Fo(E)}),typeof self<"u"&&Vr.setContext(self),this.setAnimationLoop=function(E){Fo=E,wt.setAnimationLoop(E),E===null?Vr.stop():Vr.start()},wt.addEventListener("sessionstart",eu),wt.addEventListener("sessionend",tu),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){Le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;L!==null&&L.renderStart(E,G);let $=wt.enabled===!0&&wt.isPresenting===!0,ae=T!==null&&(A===null||$)&&T.begin(C,A);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(G),G=wt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,G,A),b=ht.get(E,R.length),b.init(G),b.state.textureUnits=Ee.getTextureUnits(),R.push(b),I.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?oe.setFromArrayCamera(G):V.setFromProjectionMatrix(I,ha,G.reversedDepth),S=this.localClippingEnabled,w=ve.init(this.clippingPlanes,S),v=Nt.get(E,M.length),v.init(),M.push(v),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let de=C.xr.getDepthSensingMesh();de!==null&&Bo(de,G,-1/0,C.sortObjects)}Bo(E,G,0,C.sortObjects),v.finish(),L!==null&&L.updateLights(b.state.lightsArray),C.sortObjects===!0&&v.sort(ee,le),(se=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1)&&Pe.addToRenderList(v,E),this.info.autoReset===!0&&this.info.reset(),w===!0&&ve.beginShadows();let ie=b.state.shadowsArray;if(He.render(ie,E,G),w===!0&&ve.endShadows(),(ae&&T.hasRenderPass())===!1){let de=v.opaque,fe=v.transmissive;if(b.setupLights(),G.isArrayCamera){let xe=G.cameras;if(fe.length>0)for(let Me=0,Ne=xe.length;Me<Ne;Me++)ru(de,fe,E,xe[Me]);se&&Pe.render(E);for(let Me=0,Ne=xe.length;Me<Ne;Me++){let ke=xe[Me];iu(v,E,ke,ke.viewport)}}else fe.length>0&&ru(de,fe,E,G),se&&Pe.render(E),iu(v,E,G)}A!==null&&O===0&&(Ee.updateMultisampleRenderTarget(A),Ee.updateRenderTargetMipmap(A)),ae&&T.end(C),E.isScene===!0&&E.onAfterRender(C,E,G),Vt.resetDefaultState(),B=-1,Z=null,R.pop(),R.length>0?(b=R[R.length-1],Ee.setTextureUnits(b.state.textureUnits),w===!0&&ve.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,M.pop(),v=M.length>0?M[M.length-1]:null,L!==null&&L.renderEnd()},this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,G,$){let ae=_e.get(E);ae.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),_e.get(E.texture).__webglTexture=G,_e.get(E.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:$,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let $=_e.get(E);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,$=0){A=E,F=G,O=$;let ae=null,ie=!1,de=!1;if(E){let fe=_e.get(E);if(fe.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(P.FRAMEBUFFER,fe.__webglFramebuffer),W.copy(E.viewport),U.copy(E.scissor),q=E.scissorTest,ce.viewport(W),ce.scissor(U),ce.setScissorTest(q),B=-1;return}if(fe.__webglFramebuffer===void 0)Ee.setupRenderTarget(E);else if(fe.__hasExternalTextures)Ee.rebindTextures(E,_e.get(E.texture).__webglTexture,_e.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ne=E.depthTexture;if(fe.__boundDepthTexture!==Ne){if(Ne!==null&&_e.has(Ne)&&(E.width!==Ne.image.width||E.height!==Ne.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(E)}}let xe=E.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(de=!0);let Me=_e.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(ae=Array.isArray(Me[G])?Me[G][$]:Me[G],ie=!0):ae=E.samples>0&&Ee.useMultisampledRTT(E)===!1?_e.get(E).__webglMultisampledFramebuffer:Array.isArray(Me)?Me[$]:Me,W.copy(E.viewport),U.copy(E.scissor),q=E.scissorTest}else W.copy(ue).multiplyScalar(J).round(),U.copy(ge).multiplyScalar(J).round(),q=ye;if($!==0&&(ae=z),ce.bindFramebuffer(P.FRAMEBUFFER,ae)&&ce.drawBuffers(E,ae),ce.viewport(W),ce.scissor(U),ce.setScissorTest(q),ie){let fe=_e.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,fe.__webglTexture,$)}else if(de)for(let fe=0;fe<E.textures.length;fe++){let xe=_e.get(E.textures[fe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+fe,xe.__webglTexture,$,G)}else if(E!==null&&$!==0){let fe=_e.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,fe.__webglTexture,$)}B=-1},this.readRenderTargetPixels=function(E,G,$,ae,ie,de,fe,xe=0){if(!(E&&E.isWebGLRenderTarget)){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Array.isArray(Me)&&(Me=Me[0]),Me){let Ne=ce.getBoundFramebuffer(P.READ_FRAMEBUFFER);ce.bindFramebuffer(P.READ_FRAMEBUFFER,Me);try{let ke=E.textures[xe],Qe=ke.format,Se=ke.type;E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+xe);let et=lu(ke);if(et.__formatReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){Le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-ae&&$>=0&&$<=E.height-ie&&P.readPixels(G,$,ae,ie,mt.convert(Qe),mt.convert(Se),de)}finally{ce.bindFramebuffer(P.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,G,$,ae,ie,de,fe,xe=0){if(!(E&&E.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(Me=Me[fe]),Array.isArray(Me)&&(Me=Me[0]),Me){if(G>=0&&G<=E.width-ae&&$>=0&&$<=E.height-ie){let Ne=ce.getBoundFramebuffer(P.READ_FRAMEBUFFER);ce.bindFramebuffer(P.READ_FRAMEBUFFER,Me);let ke=E.textures[xe],Qe=ke.format,Se=ke.type;E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+xe);let et=lu(ke);if(et.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Mt),P.bufferData(P.PIXEL_PACK_BUFFER,de.byteLength,P.STREAM_READ),P.readPixels(G,$,ae,ie,mt.convert(Qe),mt.convert(Se),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(P.READ_FRAMEBUFFER,Ne);let gt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await(function(Ze,Je,at){return new Promise(function(It,Ce){function De(){switch(Ze.clientWaitSync(Je,Ze.SYNC_FLUSH_COMMANDS_BIT,0)){case Ze.WAIT_FAILED:Ce();break;case Ze.TIMEOUT_EXPIRED:setTimeout(De,at);break;default:It()}}setTimeout(De,at)})})(P,gt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Mt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,de),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Mt),P.deleteSync(gt),de}throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,G=null,$=0){let ae=2**-$,ie=Math.floor(E.image.width*ae),de=Math.floor(E.image.height*ae),fe=G===null?0:G.x,xe=G===null?0:G.y;Ee.setTexture2D(E,0),ce.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,$,0,0,fe,xe,ie,de),ce.unbindTexture()},this.copyTextureToTexture=function(E,G,$=null,ae=null,ie=0,de=0){let fe,xe,Me,Ne,ke,Qe,Se,et,Mt,gt=E.isCompressedTexture?E.mipmaps[de]:E.image;if($!==null)fe=$.max.x-$.min.x,xe=$.max.y-$.min.y,Me=$.isBox3?$.max.z-$.min.z:1,Ne=$.min.x,ke=$.min.y,Qe=$.isBox3?$.min.z:0;else{let Bi=2**-ie;fe=Math.floor(E.width*Bi),xe=Math.floor(E.height*Bi),Me=E.isDataArrayTexture?gt.depth:E.isData3DTexture?Math.floor(gt.depth*Bi):1,Qe=ke=Ne=0}ae===null?Mt=et=Se=0:(Se=ae.x,et=ae.y,Mt=ae.z);let Ze=mt.convert(G.format),Je=mt.convert(G.type),at;G.isData3DTexture?(Ee.setTexture3D(G,0),at=P.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Ee.setTexture2DArray(G,0),at=P.TEXTURE_2D_ARRAY):(Ee.setTexture2D(G,0),at=P.TEXTURE_2D),ce.activeTexture(P.TEXTURE0),ce.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),ce.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ce.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);let It=ce.getParameter(P.UNPACK_ROW_LENGTH),Ce=ce.getParameter(P.UNPACK_IMAGE_HEIGHT),De=ce.getParameter(P.UNPACK_SKIP_PIXELS),Pi=ce.getParameter(P.UNPACK_SKIP_ROWS),zo=ce.getParameter(P.UNPACK_SKIP_IMAGES);ce.pixelStorei(P.UNPACK_ROW_LENGTH,gt.width),ce.pixelStorei(P.UNPACK_IMAGE_HEIGHT,gt.height),ce.pixelStorei(P.UNPACK_SKIP_PIXELS,Ne),ce.pixelStorei(P.UNPACK_SKIP_ROWS,ke),ce.pixelStorei(P.UNPACK_SKIP_IMAGES,Qe);let sn=E.isDataArrayTexture||E.isData3DTexture,on=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let Bi=_e.get(E),fa=_e.get(G),$i=_e.get(Bi.__renderTarget),ko=_e.get(fa.__renderTarget);ce.bindFramebuffer(P.READ_FRAMEBUFFER,$i.__webglFramebuffer),ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,ko.__webglFramebuffer);for(let ma=0;ma<Me;ma++)sn&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.get(E).__webglTexture,ie,Qe+ma),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.get(G).__webglTexture,de,Mt+ma)),P.blitFramebuffer(Ne,ke,Ne+fe,ke+xe,Se,et,Se+fe,et+xe,P.DEPTH_BUFFER_BIT,P.NEAREST);ce.bindFramebuffer(P.READ_FRAMEBUFFER,null),ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(ie!==0||E.isRenderTargetTexture||_e.has(E)){let Bi=_e.get(E),fa=_e.get(G);ce.bindFramebuffer(P.READ_FRAMEBUFFER,k),ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,H);for(let $i=0;$i<Me;$i++)sn?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Bi.__webglTexture,ie,Qe+$i):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Bi.__webglTexture,ie),on?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,fa.__webglTexture,de,Mt+$i):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,fa.__webglTexture,de),ie===0?on?P.copyTexSubImage3D(at,de,Se,et,Mt+$i,Ne,ke,fe,xe):P.copyTexSubImage2D(at,de,Se,et,Ne,ke,fe,xe):P.blitFramebuffer(Ne,ke,Ne+fe,ke+xe,Se,et,Se+fe,et+xe,P.COLOR_BUFFER_BIT,P.NEAREST);ce.bindFramebuffer(P.READ_FRAMEBUFFER,null),ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else on?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(at,de,Se,et,Mt,fe,xe,Me,Ze,Je,gt.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(at,de,Se,et,Mt,gt.width,gt.height,Me,Ze,gt.data):P.texSubImage3D(at,de,Se,et,Mt,fe,xe,Me,Ze,Je,gt):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,de,Se,et,fe,xe,Ze,Je,gt.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,de,Se,et,gt.width,gt.height,Ze,gt.data):P.texSubImage2D(P.TEXTURE_2D,de,Se,et,fe,xe,Ze,Je,gt);ce.pixelStorei(P.UNPACK_ROW_LENGTH,It),ce.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ce),ce.pixelStorei(P.UNPACK_SKIP_PIXELS,De),ce.pixelStorei(P.UNPACK_SKIP_ROWS,Pi),ce.pixelStorei(P.UNPACK_SKIP_IMAGES,zo),de===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&P.generateMipmap(at),ce.unbindTexture()},this.initRenderTarget=function(E){_e.get(E).__webglFramebuffer===void 0&&Ee.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ee.setTextureCube(E,0):E.isData3DTexture?Ee.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ee.setTexture2DArray(E,0):Ee.setTexture2D(E,0),ce.unbindTexture()},this.resetState=function(){F=0,O=0,A=null,ce.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ha}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};mi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},zn={duration:.5,overwrite:!1,delay:0},Ji=1e8,it=1/Ji,Yl=Math.PI*2,T_=Yl/4,E_=0,pp=Math.sqrt,w_=Math.cos,A_=Math.sin,Dt=function(e){return typeof e=="string"},xt=function(e){return typeof e=="function"},gr=function(e){return typeof e=="number"},Ac=function(e){return e===void 0},Qi=function(e){return typeof e=="object"},ei=function(e){return e!==!1},Rc=function(){return typeof window<"u"},Bs=function(e){return xt(e)||Dt(e)},fp=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},jt=Array.isArray,R_=/random\([^)]+\)/g,C_=/,\s*/g,kh=/(?:-?\.?\d|\.)+/gi,mp=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ka=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Rl=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,gp=/[+-]=-?[.\d]+/,P_=/[^,'"\[\]\s]+/gi,L_=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,hi={},co={},vp=function(e){return(co=Ka(e,hi))&&ii},Pc=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},kn=function(e,t){return!t&&console.warn(e)},xp=function(e,t){return e&&(hi[e]=t)&&co&&(co[e]=t)||hi},Vn=function(){return 0},D_={suppressEvents:!0,isStart:!0,kill:!1},Xs={suppressEvents:!0,kill:!1},N_={suppressEvents:!0},Lc={},Lr=[],Zl={},ci={},Cl={},Vh=30,js=[],Dc="",Nc=function(e){var t=e[0],i,r;if(Qi(t)||xt(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=js.length;r--&&!js[r].targetTest(t););i=js[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new Hp(e[r],i)))||e.splice(r,1);return e},sa=function(e){return e._gsap||Nc(Ri(e))[0]._gsap},yp=function(e,t,i){return(i=e[t])&&xt(i)?e[t]():Ac(i)&&e.getAttribute&&e.getAttribute(t)||i},$t=function(e,t){return(e=e.split(",")).forEach(t)||e},Tt=function(e){return Math.round(e*1e5)/1e5||0},dt=function(e){return Math.round(e*1e7)/1e7||0},Wa=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},I_=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},uo=function(){var e=Lr.length,t=Lr.slice(0),i,r;for(Zl={},Lr.length=0,i=0;i<e;i++)(r=t[i])&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},Ic=function(e){return!!(e._initted||e._startAt||e.add)},Sp=function(e,t,i,r){Lr.length&&!Bt&&uo(),e.render(t,i,r||!!(Bt&&t<0&&Ic(e))),Lr.length&&!Bt&&uo()},bp=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(P_).length<2?t:Dt(e)?e.trim():e},Tp=function(e){return e},vi=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},U_=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},Ka=function(e,t){for(var i in t)e[i]=t[i];return e},Hh=function e(t,i){for(var r in i)r!=="__proto__"&&r!=="constructor"&&r!=="prototype"&&(t[r]=Qi(i[r])?e(t[r]||(t[r]={}),i[r]):i[r]);return t},ho=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},Pn=function(e){var t=e.parent||pt,i=e.keyframes?U_(jt(e.keyframes)):vi;if(ei(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},O_=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},Ep=function(e,t,i,r,a){i===void 0&&(i="_first"),r===void 0&&(r="_last");var n=e[r],s;if(a)for(s=t[a];n&&n[a]>s;)n=n._prev;return n?(t._next=n._next,n._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=n,t.parent=t._dp=e,t},Po=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var a=t._prev,n=t._next;a?a._next=n:e[i]===t&&(e[i]=n),n?n._prev=a:e[r]===t&&(e[r]=a),t._next=t._prev=t.parent=null},Ur=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},oa=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},F_=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Jl=function(e,t,i,r){return e._startAt&&(Bt?e._startAt.revert(Xs):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},B_=function e(t){return!t||t._ts&&e(t.parent)},Gh=function(e){return e._repeat?Za(e._tTime,e=e.duration()+e._rDelay)*e:0},Za=function(e,t){var i=Math.floor(e=dt(e/t));return e&&i===e?i-1:i},po=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Lo=function(e){return e._end=dt(e._start+(e._tDur/Math.abs(e._ts||e._rts||it)||0))},Do=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=dt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Lo(e),i._dirty||oa(i,e)),e},wp=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=po(e.rawTime(),t),!t._dur||es(0,t.totalDuration(),i)-t._tTime>it)&&t.render(i,!0),oa(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-it}},ji=function(e,t,i,r){return t.parent&&Ur(t),t._start=dt((gr(i)?i:!i&&fo(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==pt?wi(e,i,t):e._time)+t._delay),t._end=dt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Ep(e,t,"_first","_last",e._sort?"_start":0),fo(t)||(e._recent=t),r||wp(e,t),e._ts<0&&Do(e,e._tTime),e},Ap=function(e,t){return(hi.ScrollTrigger||Pc("scrollTrigger",t))&&hi.ScrollTrigger.create(t,e)},Rp=function(e,t,i,r,a){if(Oc(e,t,a),!e._initted)return 1;if(!i&&e._pt&&!Bt&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Mp!==ui.frame)return Lr.push(e),e._lazy=[a,r],1},z_=function e(t){var i=t.parent;return i&&i._ts&&i._initted&&!i._lock&&(i.rawTime()<0||e(i))},fo=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},k_=function(e,t,i,r){var a=e.ratio,n=t<0||!t&&(!e._start&&z_(e)&&(e._initted||!fo(e))||(e._ts<0||e._dp._ts<0)&&!fo(e))?0:1,s=e._rDelay,o=0,l,c,u;if(s&&e._repeat&&(o=es(0,e._tDur,t),c=Za(o,s),e._yoyo&&c&1&&(n=1-n),c!==Za(e._tTime,s)&&(a=1-n,e.vars.repeatRefresh&&e._initted&&e.invalidate())),n!==a||Bt||r||e._zTime===it||!t&&e._zTime){if(!e._initted&&Rp(e,t,r,i,o))return;for(u=e._zTime,e._zTime=t||(i?it:0),i||(i=t&&!u),e.ratio=n,e._from&&(n=1-n),e._time=0,e._tTime=o,l=e._pt;l;)l.r(n,l.d),l=l._next;t<0&&Jl(e,t,i,!0),e._onUpdate&&!i&&di(e,"onUpdate"),o&&e._repeat&&!i&&e.parent&&di(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===n&&(n&&Ur(e,1),!i&&!Bt&&(di(e,n?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},V_=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},Ja=function(e,t,i,r){var a=e._repeat,n=dt(t)||0,s=e._tTime/e._tDur;return s&&!r&&(e._time*=n/e._dur),e._dur=n,e._tDur=a?a<0?1e10:dt(n*(a+1)+e._rDelay*a):n,s>0&&!r&&Do(e,e._tTime=e._tDur*s),e.parent&&Lo(e),i||oa(e.parent,e),e},Wh=function(e){return e instanceof Jt?oa(e):Ja(e,e._dur)},H_={_start:0,endTime:Vn,totalDuration:Vn},wi=function e(t,i,r){var a=t.labels,n=t._recent||H_,s=t.duration()>=Ji?n.endTime(!1):t._dur,o,l,c;return Dt(i)&&(isNaN(i)||i in a)?(l=i.charAt(0),c=i.substr(-1)==="%",o=i.indexOf("="),l==="<"||l===">"?(o>=0&&(i=i.replace(/=/,"")),(l==="<"?n._start:n.endTime(n._repeat>=0))+(parseFloat(i.substr(1))||0)*(c?(o<0?n:r).totalDuration()/100:1)):o<0?(i in a||(a[i]=s),a[i]):(l=parseFloat(i.charAt(o-1)+i.substr(o+1)),c&&r&&(l=l/100*(jt(r)?r[0]:r).totalDuration()),o>1?e(t,i.substr(0,o-1),r)+l:s+l)):i==null?s:+i},Ln=function(e,t,i){var r=gr(t[1]),a=(r?2:1)+(e<2?0:1),n=t[a],s,o;if(r&&(n.duration=t[1]),n.parent=i,e){for(s=n,o=i;o&&!("immediateRender"in s);)s=o.vars.defaults||{},o=ei(o.vars.inherit)&&o.parent;n.immediateRender=ei(s.immediateRender),e<2?n.runBackwards=1:n.startAt=t[a-1]}return new Rt(t[0],n,t[a+1])},zr=function(e,t){return e||e===0?t(e):t},es=function(e,t,i){return i<e?e:i>t?t:i},Xt=function(e,t){return!Dt(e)||!(t=L_.exec(e))?"":t[1]},G_=function(e,t,i){return zr(i,function(r){return es(e,t,r)})},Ql=[].slice,Cp=function(e,t){return e&&Qi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Qi(e[0]))&&!e.nodeType&&e!==Wi},W_=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var a;return Dt(r)&&!t||Cp(r,1)?(a=i).push.apply(a,Ri(r)):i.push(r)})||i},Ri=function(e,t,i){return ut&&!t&&ut.selector?ut.selector(e):Dt(e)&&!i&&(Kl||!Qa())?Ql.call((t||Cc).querySelectorAll(e),0):jt(e)?W_(e,i):Cp(e)?Ql.call(e,0):e?[e]:[]},$l=function(e){return e=Ri(e)[0]||kn("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Ri(t,i.querySelectorAll?i:i===e?kn("Invalid scope")||Cc.createElement("div"):e)}},Pp=function(e){return e.sort(function(){return .5-Math.random()})},Lp=function(e){if(xt(e))return e;var t=Qi(e)?e:{each:e},i=la(t.ease),r=t.from||0,a=parseFloat(t.base)||0,n={},s=r>0&&r<1,o=isNaN(r)||s,l=t.axis,c=r,u=r;return Dt(r)?c=u={center:.5,edges:.5,end:1}[r]||0:!s&&o&&(c=r[0],u=r[1]),function(d,p,f){var h=(f||t).length,m=n[h],y,_,x,g,v,b,M,R,T;if(!m){if(!(T=t.grid==="auto"?0:(t.grid||[1,Ji])[1])){for(M=-1e8;M<(M=f[T++].getBoundingClientRect().left)&&T<h;);T<h&&T--}for(m=n[h]=[],y=o?Math.min(T,h)*c-.5:r%T,_=T===Ji?0:o?h*u/T-.5:r/T|0,M=0,R=Ji,b=0;b<h;b++)x=b%T-y,g=_-(b/T|0),m[b]=v=l?Math.abs(l==="y"?g:x):pp(x*x+g*g),v>M&&(M=v),v<R&&(R=v);r==="random"&&Pp(m),m.max=M-R,m.min=R,m.v=h=(parseFloat(t.amount)||parseFloat(t.each)*(T>h?h-1:l?l==="y"?h/T:T:Math.max(T,h/T))||0)*(r==="edges"?-1:1),m.b=h<0?a-h:a,m.u=Xt(t.amount||t.each)||0,i=i&&h<0?rv(i):i}return h=(m[d]-m.min)/m.max||0,dt(m.b+(i?i(h):h)*m.v)+m.u}},ec=function(e){var t=10**((e+"").split(".")[1]||"").length;return function(i){var r=dt(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(gr(i)?0:Xt(i))}},Dp=function(e,t){var i=jt(e),r,a;return!i&&Qi(e)&&(r=i=e.radius||Ji,e.values?(e=Ri(e.values),(a=!gr(e[0]))&&(r*=r)):e=ec(e.increment)),zr(t,i?xt(e)?function(n){return a=e(n),Math.abs(a-n)<=r?a:n}:function(n){for(var s=parseFloat(a?n.x:n),o=parseFloat(a?n.y:0),l=Ji,c=0,u=e.length,d,p;u--;)a?(d=e[u].x-s,p=e[u].y-o,d=d*d+p*p):d=Math.abs(e[u]-s),d<l&&(l=d,c=u);return c=!r||l<=r?e[c]:n,a||c===n||gr(n)?c:c+Xt(n)}:ec(e))},Np=function(e,t,i,r){return zr(jt(e)?!t:i===!0?!!(i=0):!r,function(){return jt(e)?e[~~(Math.random()*e.length)]:(i||(i=1e-5))&&(r=i<1?10**((i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},X_=function(){var e=[...arguments];return function(t){return e.reduce(function(i,r){return r(i)},t)}},j_=function(e,t){return function(i){return e(parseFloat(i))+(t||Xt(i))}},q_=function(e,t,i){return Up(e,t,0,1,i)},Ip=function(e,t,i){return zr(i,function(r){return e[~~t(r)]})},Y_=function e(t,i,r){var a=i-t;return jt(t)?Ip(t,e(0,t.length),i):zr(r,function(n){return(a+(n-t)%a)%a+t})},K_=function e(t,i,r){var a=i-t,n=a*2;return jt(t)?Ip(t,e(0,t.length-1),i):zr(r,function(s){return s=(n+(s-t)%n)%n||0,t+(s>a?n-s:s)})},Hn=function(e){return e.replace(R_,function(t){var i=t.indexOf("[")+1,r=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(C_);return Np(i?r:+r[0],i?0:+r[1],+r[2]||1e-5)})},Up=function(e,t,i,r,a){var n=t-e,s=r-i;return zr(a,function(o){return i+((o-e)/n*s||0)})},Z_=function e(t,i,r,a){var n=isNaN(t+i)?0:function(f){return(1-f)*t+f*i};if(!n){var s=Dt(t),o={},l,c,u,d,p;if(r===!0&&(a=1)&&(r=null),s)t={p:t},i={p:i};else if(jt(t)&&!jt(i)){for(u=[],d=t.length,p=d-2,c=1;c<d;c++)u.push(e(t[c-1],t[c]));d--,n=function(f){f*=d;var h=Math.min(p,~~f);return u[h](f-h)},r=i}else a||(t=Ka(jt(t)?[]:{},t));if(!u){for(l in i)Uc.call(o,t,l,"get",i[l]);n=function(f){return zc(f,o)||(s?t.p:t)}}}return zr(r,n)},Xh=function(e,t,i){var r=e.labels,a=Ji,n,s,o;for(n in r)(s=r[n]-t)<0==!!i&&s&&a>(s=Math.abs(s))&&(o=n,a=s);return o},di=function(e,t,i){var r=e.vars,a=r[t],n=ut,s=e._ctx,o,l,c;if(a)return o=r[t+"Params"],l=r.callbackScope||e,i&&Lr.length&&uo(),s&&(ut=s),c=o?a.apply(l,o):a.call(l),ut=n,c},wn=function(e){return Ur(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Bt),e.progress()<1&&di(e,"onInterrupt"),e},Op=[],Fp=function(e){if(e)if(e=!e.name&&e.default||e,Rc()||e.headless){var t=e.name,i=xt(e),r=t&&!i&&e.init?function(){this._props=[]}:e,a={init:Vn,render:zc,add:Uc,kill:pv,modifier:dv,rawVars:0},n={targetTest:0,get:0,getSetter:Bc,aliases:{},register:0};if(Qa(),e!==r){if(ci[t])return;vi(r,vi(ho(e,a),n)),Ka(r.prototype,Ka(a,ho(e,n))),ci[r.prop=t]=r,e.targetTest&&(js.push(r),Lc[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}xp(t,r),e.register&&e.register(ii,r,ti)}else Op.push(e)},st=255,An={aqua:[0,st,st],lime:[0,st,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,st],navy:[0,0,128],white:[st,st,st],olive:[128,128,0],yellow:[st,st,0],orange:[st,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[st,0,0],pink:[st,192,203],cyan:[0,st,st],transparent:[st,st,st,0]},Pl=function(e,t,i){return((e+=e<0?1:e>1?-1:0)*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*st+.5|0},Bp=function(e,t,i){var r=e?gr(e)?[e>>16,e>>8&st,e&st]:0:An.black,a,n,s,o,l,c,u,d,p,f;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),An[e])r=An[e];else if(e.charAt(0)==="#"){if(e.length<6&&(a=e.charAt(1),n=e.charAt(2),s=e.charAt(3),e="#"+a+a+n+n+s+s+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&st,r&st,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&st,e&st]}else if(e.substr(0,3)==="hsl"){if(r=f=e.match(kh),!t)o=r[0]%360/360,l=r[1]/100,c=r[2]/100,n=c<=.5?c*(l+1):c+l-c*l,a=c*2-n,r.length>3&&(r[3]*=1),r[0]=Pl(o+1/3,a,n),r[1]=Pl(o,a,n),r[2]=Pl(o-1/3,a,n);else if(~e.indexOf("="))return r=e.match(mp),i&&r.length<4&&(r[3]=1),r}else r=e.match(kh)||An.transparent;r=r.map(Number)}return t&&!f&&(a=r[0]/st,n=r[1]/st,s=r[2]/st,u=Math.max(a,n,s),d=Math.min(a,n,s),c=(u+d)/2,u===d?o=l=0:(p=u-d,l=c>.5?p/(2-u-d):p/(u+d),o=u===a?(n-s)/p+(n<s?6:0):u===n?(s-a)/p+2:(a-n)/p+4,o*=60),r[0]=~~(o+.5),r[1]=~~(l*100+.5),r[2]=~~(c*100+.5)),i&&r.length<4&&(r[3]=1),r},zp=function(e){var t=[],i=[],r=-1;return e.split(Dr).forEach(function(a){var n=a.match(ka)||[];t.push.apply(t,n),i.push(r+=n.length+1)}),t.c=i,t},jh=function(e,t,i){var r="",a=(e+r).match(Dr),n=t?"hsla(":"rgba(",s=0,o,l,c,u;if(!a)return e;if(a=a.map(function(d){return(d=Bp(d,t,1))&&n+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(c=zp(e),(o=i.c).join(r)!==c.c.join(r)))for(l=e.replace(Dr,"1").split(ka),u=l.length-1;s<u;s++)r+=l[s]+(~o.indexOf(s)?a.shift()||n+"0,0,0,0)":(c.length?c:a.length?a:i).shift());if(!l)for(l=e.split(Dr),u=l.length-1;s<u;s++)r+=l[s]+a[s];return r+l[u]},Dr=(function(){var e="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in An)e+="|"+t+"\\b";return RegExp(e+")","gi")})(),J_=/hsl[a]?\(/,kp=function(e){var t=e.join(" "),i;if(Dr.lastIndex=0,Dr.test(t))return i=J_.test(t),e[1]=jh(e[1],i),e[0]=jh(e[0],i,zp(e[1])),!0},ui=(function(){var e=Date.now,t=500,i=33,r=e(),a=r,n=1e3/240,s=n,o=[],l,c,u,d,p,f,h=function m(y){var _=e()-a,x=y===!0,g,v,b,M;if((_>t||_<0)&&(r+=_-i),a+=_,b=a-r,((g=b-s)>0||x)&&(M=++d.frame,p=b-d.time*1e3,d.time=b/=1e3,s+=g+(g>=n?0:n-g),v=1),x||(l=c(m)),v)for(f=0;f<o.length;f++)o[f](b,p,M,y)};return d={time:0,frame:0,tick:function(){h(!0)},deltaRatio:function(m){return p/(1e3/(m||60))},wake:function(){_p&&(!Kl&&Rc()&&(Wi=Kl=window,Cc=Wi.document||{},hi.gsap=ii,(Wi.gsapVersions||(Wi.gsapVersions=[])).push(ii.version),vp(co||Wi.GreenSockGlobals||!Wi.gsap&&Wi||{}),Op.forEach(Fp)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,s-d.time*1e3+1|0)},Gn=1,h(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Gn=0,c=Vn},lagSmoothing:function(m,y){t=m||1/0,i=Math.min(y||33,t)},fps:function(m){n=1e3/(m||240),s=d.time*1e3+n},add:function(m,y,_){var x=y?function(g,v,b,M){m(g,v,b,M),d.remove(x)}:m;return d.remove(m),o[_?"unshift":"push"](x),Qa(),x},remove:function(m,y){~(y=o.indexOf(m))&&o.splice(y,1)&&f>=y&&f--},_listeners:o}})(),Qa=function(){return!Gn&&ui.wake()},je={},Q_=/^[\d.\-M][\d.\-,\s]/,$_=/["']/g,ev=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],a=1,n=i.length,s,o,l;a<n;a++)o=i[a],s=a===n-1?o.length:o.lastIndexOf(","),l=o.substr(0,s),t[r]=isNaN(l)?l.replace($_,"").trim():+l,r=o.substr(s+1).trim();return t},tv=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},iv=function(e){var t=(e+"").split("("),i=je[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[ev(t[1])]:tv(e).split(",").map(bp)):je._CE&&Q_.test(e)?je._CE("",e):i},rv=function(e){return function(t){return 1-e(1-t)}},la=function(e,t){return e&&(xt(e)?e:je[e]||iv(e))||t},Yr=function(e,t,i,r){i===void 0&&(i=function(s){return 1-t(1-s)}),r===void 0&&(r=function(s){return s<.5?t(s*2)/2:1-t((1-s)*2)/2});var a={easeIn:t,easeOut:i,easeInOut:r},n;return $t(e,function(s){for(var o in je[s]=hi[s]=a,je[n=s.toLowerCase()]=i,a)je[n+(o==="easeIn"?".in":o==="easeOut"?".out":".inOut")]=je[s+"."+o]=a[o]}),a},Vp=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Ll=function e(t,i,r){var a=i>=1?i:1,n=(r||(t?.3:.45))/(i<1?i:1),s=n/Yl*(Math.asin(1/a)||0),o=function(c){return c===1?1:a*2**(-10*c)*A_((c-s)*n)+1},l=t==="out"?o:t==="in"?function(c){return 1-o(1-c)}:Vp(o);return n=Yl/n,l.config=function(c,u){return e(t,c,u)},l},Dl=function e(t,i){i===void 0&&(i=1.70158);var r=function(n){return n?--n*n*((i+1)*n+i)+1:0},a=t==="out"?r:t==="in"?function(n){return 1-r(1-n)}:Vp(r);return a.config=function(n){return e(t,n)},a};$t("Linear,Quad,Cubic,Quart,Quint,Strong",function(e,t){var i=t<5?t+1:t;Yr(e+",Power"+(i-1),t?function(r){return r**+i}:function(r){return r},function(r){return 1-(1-r)**i},function(r){return r<.5?(r*2)**i/2:1-((1-r)*2)**i/2})}),je.Linear.easeNone=je.none=je.Linear.easeIn,Yr("Elastic",Ll("in"),Ll("out"),Ll()),(function(e,t){var i=1/t,r=2*i,a=2.5*i,n=function(s){return s<i?e*s*s:s<r?e*(s-1.5/t)**2+.75:s<a?e*(s-=2.25/t)*s+.9375:e*(s-2.625/t)**2+.984375};Yr("Bounce",function(s){return 1-n(1-s)},n)})(7.5625,2.75),Yr("Expo",function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),Yr("Circ",function(e){return-(pp(1-e*e)-1)}),Yr("Sine",function(e){return e===1?1:-w_(e*T_)+1}),Yr("Back",Dl("in"),Dl("out"),Dl()),je.SteppedEase=je.steps=hi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+ +!t,a=+!!t,n=1-it;return function(s){return((r*es(0,n,s)|0)+a)*i}}},zn.ease=je["quad.out"],$t("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(e){return Dc+=e+","+e+"Params,"});Hp=function(e,t){this.id=E_++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:yp,this.set=t?t.getSetter:Bc},Wn=(function(){function e(i){this.vars=i,this._delay=+i.delay||0,(this._repeat=i.repeat===1/0?-2:i.repeat||0)&&(this._rDelay=i.repeatDelay||0,this._yoyo=!!i.yoyo||!!i.yoyoEase),this._ts=1,Ja(this,+i.duration,1,1),this.data=i.data,ut&&(this._ctx=ut,ut.data.push(this)),Gn||ui.wake()}var t=e.prototype;return t.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},t.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},t.totalDuration=function(i){return arguments.length?(this._dirty=0,Ja(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(i,r){if(Qa(),!arguments.length)return this._tTime;var a=this._dp;if(a&&a.smoothChildTiming&&this._ts){for(Do(this,i),!a._dp||a.parent||wp(a,this);a&&a.parent;)a.parent._time!==a._start+(a._ts>=0?a._tTime/a._ts:(a.totalDuration()-a._tTime)/-a._ts)&&a.totalTime(a._tTime,!0),a=a.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&ji(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===it||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Sp(this,i,r)),this},t.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Gh(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},t.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Gh(this),r):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(i,r){var a=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*a,r):this._repeat?Za(this._tTime,a)+1:1},t.timeScale=function(i,r){if(!arguments.length)return this._rts===-it?0:this._rts;if(this._rts===i)return this;var a=this.parent&&this._ts?po(this.parent._time,this):this._tTime,n=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-it?0:this._rts;var s=this.totalDuration();return(n!==this._rts<0||a>0&&a<s)&&this.totalTime(es(-Math.abs(this._delay),s,a),r!==!1),Lo(this),F_(this)},t.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Qa(),this._ts=this._rts;var r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,a=this.progress()===1&&Math.abs(this._zTime)!==it,n;if(a)for(this._tTime-=it,n=this._first;n;){if(!n._dur&&n._zTime<0&&n._ts&&n._start<=r+it){a=!1;break}n=n._next}this.totalTime(r,a)}return this},t.startTime=function(i){if(arguments.length){this._start=dt(i);var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&ji(r,this,this._start-this._delay),this}return this._start},t.endTime=function(i){return this._start+(ei(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?po(r.rawTime(i),this):this._tTime:this._tTime},t.revert=function(i){i===void 0&&(i=N_);var r=Bt;return Bt=i,Ic(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Bt=r,this},t.globalTime=function(i){for(var r=this,a=arguments.length?i:r.rawTime();r;)a=r._start+a/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):a},t.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Wh(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,Wh(this),r?this.time(r):this}return this._rDelay},t.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},t.seek=function(i,r){return this.totalTime(wi(this,i),ei(r))},t.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,ei(r)),this._dur||(this._zTime=-it),this},t.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},t.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},t.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-it:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-it,this},t.isActive=function(){var i=this.parent||this._dp,r=this._start,a;return!!(!i||this._ts&&this._initted&&i.isActive()&&(a=i.rawTime(!0))>=r&&a<this.endTime(!0)-it)},t.eventCallback=function(i,r,a){var n=this.vars;return arguments.length>1?(r?(n[i]=r,a&&(n[i+"Params"]=a),i==="onUpdate"&&(this._onUpdate=r)):delete n[i],this):n[i]},t.then=function(i){var r=this,a=r._prom;return new Promise(function(n){var s=xt(i)?i:Tp,o=function(){var l=r.then;r.then=null,a&&a(),xt(s)&&(s=s(r))&&(s.then||s===r)&&(r.then=l),n(s),r.then=l};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?o():r._prom=o})},t.kill=function(){wn(this)},e})();vi(Wn.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-it,_prom:0,_ps:!1,_rts:1});Jt=(function(e){dp(t,e);function t(r,a){var n;return r===void 0&&(r={}),n=e.call(this,r)||this,n.labels={},n.smoothChildTiming=!!r.smoothChildTiming,n.autoRemoveChildren=!!r.autoRemoveChildren,n._sort=ei(r.sortChildren),pt&&ji(r.parent||pt,lr(n),a),r.reversed&&n.reverse(),r.paused&&n.paused(!0),r.scrollTrigger&&Ap(lr(n),r.scrollTrigger),n}var i=t.prototype;return i.to=function(r,a,n){return Ln(0,arguments,this),this},i.from=function(r,a,n){return Ln(1,arguments,this),this},i.fromTo=function(r,a,n,s){return Ln(2,arguments,this),this},i.set=function(r,a,n){return a.duration=0,a.parent=this,Pn(a).repeatDelay||(a.repeat=0),a.immediateRender=!!a.immediateRender,new Rt(r,a,wi(this,n),1),this},i.call=function(r,a,n){return ji(this,Rt.delayedCall(0,r,a),n)},i.staggerTo=function(r,a,n,s,o,l,c){return n.duration=a,n.stagger=n.stagger||s,n.onComplete=l,n.onCompleteParams=c,n.parent=this,new Rt(r,n,wi(this,o)),this},i.staggerFrom=function(r,a,n,s,o,l,c){return n.runBackwards=1,Pn(n).immediateRender=ei(n.immediateRender),this.staggerTo(r,a,n,s,o,l,c)},i.staggerFromTo=function(r,a,n,s,o,l,c,u){return s.startAt=n,Pn(s).immediateRender=ei(s.immediateRender),this.staggerTo(r,a,s,o,l,c,u)},i.render=function(r,a,n){var s=this._time,o=this._dirty?this.totalDuration():this._tDur,l=this._dur,c=r<=0?0:dt(r),u=this._zTime<0!=r<0&&(this._initted||!l),d,p,f,h,m,y,_,x,g,v,b,M;if(this!==pt&&c>o&&r>=0&&(c=o),c!==this._tTime||n||u){if(s!==this._time&&l&&(c+=this._time-s,r+=this._time-s),d=c,g=this._start,x=this._ts,y=!x,u&&(l||(s=this._zTime),r||!a)&&(this._zTime=r),this._repeat){if(b=this._yoyo,m=l+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(m*100+r,a,n);if(d=dt(c%m),c===o?(h=this._repeat,d=l):(v=dt(c/m),(h=~~v)&&h===v&&(d=l,h--),d>l&&(d=l)),v=Za(this._tTime,m),!s&&this._tTime&&v!==h&&this._tTime-v*m-this._dur<=0&&(v=h),b&&h&1&&(d=l-d,M=1),h!==v&&!this._lock){var R=b&&v&1,T=R===(b&&h&1);if(h<v&&(R=!R),s=R?0:c%l?l:c,this._lock=1,this.render(s||(M?0:dt(h*m)),a,!l)._lock=0,this._tTime=c,!a&&this.parent&&di(this,"onRepeat"),this.vars.repeatRefresh&&!M&&(this.invalidate()._lock=1,v=h),s&&s!==this._time||y!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(l=this._dur,o=this._tDur,T&&(this._lock=2,s=R?l:-1e-4,this.render(s,!0),this.vars.repeatRefresh&&!M&&this.invalidate()),this._lock=0,!this._ts&&!y))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(_=V_(this,dt(s),dt(d)))&&(c-=d-(d=_._start)),this._tTime=c,this._time=d,this._act=!!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,s=0),!s&&c&&l&&!a&&!v&&(di(this,"onStart"),this._tTime!==c))return this;if(d>=s&&r>=0)for(p=this._first;p;){if(f=p._next,(p._act||d>=p._start)&&p._ts&&_!==p){if(p.parent!==this)return this.render(r,a,n);if(p.render(p._ts>0?(d-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(d-p._start)*p._ts,a,n),d!==this._time||!this._ts&&!y){_=0,f&&(c+=this._zTime=-it);break}}p=f}else{p=this._last;for(var C=r<0?r:d;p;){if(f=p._prev,(p._act||C<=p._end)&&p._ts&&_!==p){if(p.parent!==this)return this.render(r,a,n);if(p.render(p._ts>0?(C-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(C-p._start)*p._ts,a,n||Bt&&Ic(p)),d!==this._time||!this._ts&&!y){_=0,f&&(c+=this._zTime=C?-it:it);break}}p=f}}if(_&&!a&&(this.pause(),_.render(d>=s?0:-it)._zTime=d>=s?1:-1,this._ts))return this._start=g,Lo(this),this.render(r,a,n);this._onUpdate&&!a&&di(this,"onUpdate",!0),(c===o&&this._tTime>=this.totalDuration()||!c&&s)&&(g!==this._start&&Math.abs(x)===Math.abs(this._ts)||this._lock||((r||!l)&&(c===o&&this._ts>0||!c&&this._ts<0)&&Ur(this,1),a||r<0&&!s||!c&&!s&&o||(di(this,c===o&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<o&&this.timeScale()>0)&&this._prom())))}return this},i.add=function(r,a){var n=this;if(gr(a)||(a=wi(this,a,r)),!(r instanceof Wn)){if(jt(r))return r.forEach(function(s){return n.add(s,a)}),this;if(Dt(r))return this.addLabel(r,a);if(xt(r))r=Rt.delayedCall(0,r);else return this}return this===r?this:ji(this,r,a)},i.getChildren=function(r,a,n,s){r===void 0&&(r=!0),a===void 0&&(a=!0),n===void 0&&(n=!0),s===void 0&&(s=-1e8);for(var o=[],l=this._first;l;)l._start>=s&&(l instanceof Rt?a&&o.push(l):(n&&o.push(l),r&&o.push.apply(o,l.getChildren(!0,a,n)))),l=l._next;return o},i.getById=function(r){for(var a=this.getChildren(1,1,1),n=a.length;n--;)if(a[n].vars.id===r)return a[n]},i.remove=function(r){return Dt(r)?this.removeLabel(r):xt(r)?this.killTweensOf(r):(r.parent===this&&Po(this,r),r===this._recent&&(this._recent=this._last),oa(this))},i.totalTime=function(r,a){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=dt(ui.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),e.prototype.totalTime.call(this,r,a),this._forcing=0,this):this._tTime},i.addLabel=function(r,a){return this.labels[r]=wi(this,a),this},i.removeLabel=function(r){return delete this.labels[r],this},i.addPause=function(r,a,n){var s=Rt.delayedCall(0,a||Vn,n);return s.data="isPause",this._hasPause=1,ji(this,s,wi(this,r))},i.removePause=function(r){var a=this._first;for(r=wi(this,r);a;)a._start===r&&a.data==="isPause"&&Ur(a),a=a._next},i.killTweensOf=function(r,a,n){for(var s=this.getTweensOf(r,n),o=s.length;o--;)Rr!==s[o]&&s[o].kill(r,a);return this},i.getTweensOf=function(r,a){for(var n=[],s=Ri(r),o=this._first,l=gr(a),c;o;)o instanceof Rt?I_(o._targets,s)&&(l?(!Rr||o._initted&&o._ts)&&o.globalTime(0)<=a&&o.globalTime(o.totalDuration())>a:!a||o.isActive())&&n.push(o):(c=o.getTweensOf(s,a)).length&&n.push.apply(n,c),o=o._next;return n},i.tweenTo=function(r,a){a||(a={});var n=this,s=wi(n,r),o=a,l=o.startAt,c=o.onStart,u=o.onStartParams,d=o.immediateRender,p,f=Rt.to(n,vi({ease:a.ease||"none",lazy:!1,immediateRender:!1,time:s,overwrite:"auto",duration:a.duration||Math.abs((s-(l&&"time"in l?l.time:n._time))/n.timeScale())||it,onStart:function(){if(n.pause(),!p){var h=a.duration||Math.abs((s-(l&&"time"in l?l.time:n._time))/n.timeScale());f._dur!==h&&Ja(f,h,0,1).render(f._time,!0,!0),p=1}c&&c.apply(f,u||[])}},a));return d?f.render(0):f},i.tweenFromTo=function(r,a,n){return this.tweenTo(a,vi({startAt:{time:wi(this,r)}},n))},i.recent=function(){return this._recent},i.nextLabel=function(r){return r===void 0&&(r=this._time),Xh(this,wi(this,r))},i.previousLabel=function(r){return r===void 0&&(r=this._time),Xh(this,wi(this,r),1)},i.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+it)},i.shiftChildren=function(r,a,n){n===void 0&&(n=0);var s=this._first,o=this.labels,l;for(r=dt(r);s;)s._start>=n&&(s._start+=r,s._end+=r),s=s._next;if(a)for(l in o)o[l]>=n&&(o[l]+=r);return oa(this)},i.invalidate=function(r){var a=this._first;for(this._lock=0;a;)a.invalidate(r),a=a._next;return e.prototype.invalidate.call(this,r)},i.clear=function(r){r===void 0&&(r=!0);for(var a=this._first,n;a;)n=a._next,this.remove(a),a=n;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),oa(this)},i.totalDuration=function(r){var a=0,n=this,s=n._last,o=Ji,l,c,u;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-r:r));if(n._dirty){for(u=n.parent;s;)l=s._prev,s._dirty&&s.totalDuration(),(c=s._start)>o&&n._sort&&s._ts&&!n._lock?(n._lock=1,ji(n,s,c-s._delay,1)._lock=0):o=c,c<0&&s._ts&&(a-=c,(!u&&!n._dp||u&&u.smoothChildTiming)&&(n._start+=dt(c/n._ts),n._time-=c,n._tTime-=c),n.shiftChildren(-c,!1,-1/0),o=0),s._end>a&&s._ts&&(a=s._end),s=l;Ja(n,n===pt&&n._time>a?n._time:a,1,1),n._dirty=0}return n._tDur},t.updateRoot=function(r){if(pt._ts&&(Sp(pt,po(r,pt)),Mp=ui.frame),ui.frame>=Vh){Vh+=mi.autoSleep||120;var a=pt._first;if((!a||!a._ts)&&mi.autoSleep&&ui._listeners.length<2){for(;a&&!a._ts;)a=a._next;a||ui.sleep()}}},t})(Wn);vi(Jt.prototype,{_lock:0,_hasPause:0,_forcing:0});av=function(e,t,i,r,a,n,s){var o=new ti(this._pt,e,t,0,1,qp,null,a),l=0,c=0,u,d,p,f,h,m,y,_;for(o.b=i,o.e=r,i+="",r+="",(y=~r.indexOf("random("))&&(r=Hn(r)),n&&(_=[i,r],n(_,e,t),i=_[0],r=_[1]),d=i.match(Rl)||[];u=Rl.exec(r);)f=u[0],h=r.substring(l,u.index),p?p=(p+1)%5:h.substr(-5)==="rgba("&&(p=1),f!==d[c++]&&(m=parseFloat(d[c-1])||0,o._pt={_next:o._pt,p:h||c===1?h:",",s:m,c:f.charAt(1)==="="?Wa(m,f)-m:parseFloat(f)-m,m:p&&p<4?Math.round:0},l=Rl.lastIndex);return o.c=l<r.length?r.substring(l,r.length):"",o.fp=s,(gp.test(r)||y)&&(o.e=0),this._pt=o,o},Uc=function(e,t,i,r,a,n,s,o,l,c){xt(r)&&(r=r(a||0,e,n));var u=e[t],d=i==="get"?xt(u)?l?e[t.indexOf("set")||!xt(e["get"+t.substr(3)])?t:"get"+t.substr(3)](l):e[t]():u:i,p=xt(u)?l?cv:Xp:Fc,f;if(Dt(r)&&(~r.indexOf("random(")&&(r=Hn(r)),r.charAt(1)==="="&&((f=Wa(d,r)+(Xt(d)||0))||f===0)&&(r=f)),!c||d!==r||tc)return!isNaN(d*r)&&r!==""?(f=new ti(this._pt,e,t,+d||0,r-(d||0),typeof u=="boolean"?hv:jp,0,p),l&&(f.fp=l),s&&f.modifier(s,this,e),this._pt=f):(!u&&!(t in e)&&Pc(t,r),av.call(this,e,t,d,r,p,o||mi.stringFilter,l))},nv=function(e,t,i,r,a){if(xt(e)&&(e=Dn(e,a,t,i,r)),!Qi(e)||e.style&&e.nodeType||jt(e)||fp(e))return Dt(e)?Dn(e,a,t,i,r):e;var n={},s;for(s in e)n[s]=Dn(e[s],a,t,i,r);return n},Gp=function(e,t,i,r,a,n){var s,o,l,c;if(ci[e]&&(s=new ci[e]).init(a,s.rawVars?t[e]:nv(t[e],r,a,n,i),i,r,n)!==!1&&(i._pt=o=new ti(i._pt,a,e,0,1,s.render,s,0,s.priority),i!==Va))for(l=i._ptLookup[i._targets.indexOf(a)],c=s._props.length;c--;)l[s._props[c]]=o;return s},Oc=function e(t,i,r){var a=t.vars,n=a.ease,s=a.startAt,o=a.immediateRender,l=a.lazy,c=a.onUpdate,u=a.runBackwards,d=a.yoyoEase,p=a.keyframes,f=a.autoRevert,h=t._dur,m=t._startAt,y=t._targets,_=t.parent,x=_&&_.data==="nested"?_.vars.targets:y,g=t._overwrite==="auto"&&!wc,v=t.timeline,b=a.easeReverse||d,M,R,T,C,D,L,z,k,H,F,O,A,B;if(!v||p&&n||(n="none"),t._ease=la(n,zn.ease),t._rEase=b&&(la(b)||t._ease),t._from=!v&&!!a.runBackwards,t._from&&(t.ratio=1),!v||p&&!a.stagger){if(k=y[0]?sa(y[0]).harness:0,A=k&&a[k.prop],M=ho(a,Lc),m&&(m._zTime<0&&m.progress(1),i<0&&u&&o&&!f?m.render(-1,!0):m.revert(u&&h?Xs:D_),m._lazy=0),s){if(Ur(t._startAt=Rt.set(y,vi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!m&&ei(l),startAt:null,delay:0,onUpdate:c&&function(){return di(t,"onUpdate")},stagger:0},s))),t._startAt._dp=0,t._startAt._sat=t,i<0&&(Bt||!o&&!f)&&t._startAt.revert(Xs),o&&h&&i<=0&&r<=0){i&&(t._zTime=i);return}}else if(u&&h&&!m){if(i&&(o=!1),T=vi({overwrite:!1,data:"isFromStart",lazy:o&&!m&&ei(l),immediateRender:o,stagger:0,parent:_},M),A&&(T[k.prop]=A),Ur(t._startAt=Rt.set(y,T)),t._startAt._dp=0,t._startAt._sat=t,i<0&&(Bt?t._startAt.revert(Xs):t._startAt.render(-1,!0)),t._zTime=i,!o)e(t._startAt,it,it);else if(!i)return}for(t._pt=t._ptCache=0,l=h&&ei(l)||l&&!h,R=0;R<y.length;R++){if(D=y[R],z=D._gsap||Nc(y)[R]._gsap,t._ptLookup[R]=F={},Zl[z.id]&&Lr.length&&uo(),O=x===y?R:x.indexOf(D),k&&(H=new k).init(D,A||M,t,O,x)!==!1&&(t._pt=C=new ti(t._pt,D,H.name,0,1,H.render,H,0,H.priority),H._props.forEach(function(Z){F[Z]=C}),H.priority&&(L=1)),!k||A)for(T in M)ci[T]&&(H=Gp(T,M,t,O,D,x))?H.priority&&(L=1):F[T]=C=Uc.call(t,D,T,"get",M[T],O,x,0,a.stringFilter);t._op&&t._op[R]&&t.kill(D,t._op[R]),g&&t._pt&&(Rr=t,pt.killTweensOf(D,F,t.globalTime(i)),B=!t.parent,Rr=0),t._pt&&l&&(Zl[z.id]=1)}L&&Yp(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!B,p&&i<=0&&v.render(Ji,!0,!0)},sv=function(e,t,i,r,a,n,s,o){var l=(e._pt&&e._ptCache||(e._ptCache={}))[t],c,u,d,p;if(!l)for(l=e._ptCache[t]=[],d=e._ptLookup,p=e._targets.length;p--;){if((c=d[p][t])&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==t&&c.fp!==t;)c=c._next;if(!c)return tc=1,e.vars[t]="+=0",Oc(e,s),tc=0,o?kn(t+" not eligible for reset. Try splitting into individual properties"):1;l.push(c)}for(p=l.length;p--;)u=l[p],c=u._pt||u,c.s=(r||r===0)&&!a?r:c.s+(r||0)+n*c.c,c.c=i-c.s,u.e&&(u.e=Tt(i)+Xt(u.e)),u.b&&(u.b=c.s+Xt(u.b))},ov=function(e,t){var i=e[0]?sa(e[0]).harness:0,r=i&&i.aliases,a,n,s,o;if(!r)return t;for(n in a=Ka({},t),r)if(n in a)for(o=r[n].split(","),s=o.length;s--;)a[o[s]]=a[n];return a},lv=function(e,t,i,r){var a=t.ease||r||"power1.inOut",n,s;if(jt(t))s=i[e]||(i[e]=[]),t.forEach(function(o,l){return s.push({t:l/(t.length-1)*100,v:o,e:a})});else for(n in t)s=i[n]||(i[n]=[]),n==="ease"||s.push({t:parseFloat(e),v:t[n],e:a})},Dn=function(e,t,i,r,a){return xt(e)?e.call(t,i,r,a):Dt(e)&&~e.indexOf("random(")?Hn(e):e},qs=Dc+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Wp={};$t(qs+",id,stagger,delay,duration,paused,scrollTrigger",function(e){return Wp[e]=1}),qs=qs.split(",");Rt=(function(e){dp(t,e);function t(r,a,n,s){var o;typeof a=="number"&&(n.duration=a,a=n,n=null),o=e.call(this,s?a:Pn(a))||this;var l=o.vars,c=l.duration,u=l.delay,d=l.immediateRender,p=l.stagger,f=l.overwrite,h=l.keyframes,m=l.defaults,y=l.scrollTrigger,_=a.parent||pt,x=(jt(r)||fp(r)?gr(r[0]):"length"in a)?[r]:Ri(r),g,v,b,M,R,T,C,D;if(o._targets=x.length?Nc(x):kn("GSAP target "+r+" not found. https://gsap.com",!mi.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=f,h||p||Bs(c)||Bs(u)){a=o.vars;var L=a.easeReverse||a.yoyoEase;if((g=o.timeline=new Jt({data:"nested",defaults:m||{},targets:_&&_.data==="nested"?_.vars.targets:x})).kill(),g.parent=g._dp=lr(o),g._start=0,p||Bs(c)||Bs(u)){if(M=x.length,C=p&&Lp(p),Qi(p))for(R in p)~qs.indexOf(R)&&(D||(D={}),D[R]=p[R]);for(v=0;v<M;v++)b=ho(a,Wp),b.stagger=0,L&&(b.easeReverse=L),D&&Ka(b,D),T=x[v],b.duration=+Dn(c,lr(o),v,T,x),b.delay=(+Dn(u,lr(o),v,T,x)||0)-o._delay,!p&&M===1&&b.delay&&(o._delay=u=b.delay,o._start+=u,b.delay=0),g.to(T,b,C?C(v,T,x):0),g._ease=je.none;g.duration()?c=u=0:o.timeline=0}else if(h){Pn(vi(g.vars.defaults,{ease:"none"})),g._ease=la(h.ease||a.ease||"none");var z=0,k,H,F;if(jt(h))h.forEach(function(O){return g.to(x,O,">")}),g.duration();else{for(R in b={},h)R==="ease"||R==="easeEach"||lv(R,h[R],b,h.easeEach);for(R in b)for(k=b[R].sort(function(O,A){return O.t-A.t}),v=z=0;v<k.length;v++)H=k[v],F={ease:H.e,duration:(H.t-(v?k[v-1].t:0))/100*c},F[R]=H.v,g.to(x,F,z),z+=F.duration;g.duration()<c&&g.to({},{duration:c-g.duration()})}}c||o.duration(c=g.duration())}else o.timeline=0;return f===!0&&!wc&&(Rr=lr(o),pt.killTweensOf(x),Rr=0),ji(_,lr(o),n),a.reversed&&o.reverse(),a.paused&&o.paused(!0),(d||!c&&!h&&o._start===dt(_._time)&&ei(d)&&B_(lr(o))&&_.data!=="nested")&&(o._tTime=-it,o.render(Math.max(0,-u)||0)),y&&Ap(lr(o),y),o}var i=t.prototype;return i.render=function(r,a,n){var s=this._time,o=this._tDur,l=this._dur,c=r<0,u=r>o-it&&!c?o:r<it?0:r,d,p,f,h,m,y,_,x;if(!l)k_(this,r,a,n);else if(u!==this._tTime||!r||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c||this._lazy){if(d=u,x=this.timeline,this._repeat){if(h=l+this._rDelay,this._repeat<-1&&c)return this.totalTime(h*100+r,a,n);if(d=dt(u%h),u===o?(f=this._repeat,d=l):(m=dt(u/h),(f=~~m)&&f===m?(d=l,f--):d>l&&(d=l)),(y=this._yoyo&&f&1)&&(d=l-d),m=Za(this._tTime,h),d===s&&!n&&this._initted&&f===m)return this._tTime=u,this;f!==m&&this.vars.repeatRefresh&&!y&&!this._lock&&d!==h&&this._initted&&(this._lock=n=1,this.render(dt(h*f),!0).invalidate()._lock=0)}if(!this._initted){if(Rp(this,c?r:d,n,a,u))return this._tTime=0,this;if(s!==this._time&&!(n&&this.vars.repeatRefresh&&f!==m))return this;if(l!==this._dur)return this.render(r,a,n)}if(this._rEase){var g=d<s;if(g!==this._inv){var v=g?s:l-s;this._inv=g,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=s,this._invRecip=v?(g?-1:1)/v:0,this._invScale=g?-this.ratio:1-this.ratio,this._invEase=g?this._rEase:this._ease}this.ratio=_=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=_=this._ease(d/l);if(this._from&&(this.ratio=_=1-_),this._tTime=u,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!s&&u&&!a&&!m&&(di(this,"onStart"),this._tTime!==u))return this;for(p=this._pt;p;)p.r(_,p.d),p=p._next;x&&x.render(r<0?r:x._dur*x._ease(d/this._dur),a,n)||this._startAt&&(this._zTime=r),this._onUpdate&&!a&&(c&&Jl(this,r,a,n),di(this,"onUpdate")),this._repeat&&f!==m&&this.vars.onRepeat&&!a&&this.parent&&di(this,"onRepeat"),u!==this._tDur&&u||this._tTime!==u||(c&&!this._onUpdate&&Jl(this,r,!0,!0),(r||!l)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Ur(this,1),!a&&(!c||s)&&(u||s||y)&&(di(this,u===o?"onComplete":"onReverseComplete",!0),this._prom&&!(u<o&&this.timeScale()>0)&&this._prom()))}return this},i.targets=function(){return this._targets},i.invalidate=function(r){return r&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),e.prototype.invalidate.call(this,r)},i.resetTo=function(r,a,n,s,o){Gn||ui.wake(),this._ts||this.play();var l=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||Oc(this,l),c=this._ease(l/this._dur),sv(this,r,a,n,s,c,l,o)?this.resetTo(r,a,n,s,1):(Do(this,0),this.parent||Ep(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},i.kill=function(r,a){if(a===void 0&&(a="all"),!r&&(!a||a==="all"))return this._lazy=this._pt=0,this.parent?wn(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Bt),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(r,a,Rr&&Rr.vars.overwrite!==!0)._first||wn(this),this.parent&&n!==this.timeline.totalDuration()&&Ja(this,this._dur*this.timeline._tDur/n,0,1),this}var s=this._targets,o=r?Ri(r):s,l=this._ptLookup,c=this._pt,u,d,p,f,h,m,y;if((!a||a==="all")&&O_(s,o))return a==="all"&&(this._pt=0),wn(this);for(u=this._op=this._op||[],a!=="all"&&(Dt(a)&&(h={},$t(a,function(_){return h[_]=1}),a=h),a=ov(s,a)),y=s.length;y--;)if(~o.indexOf(s[y]))for(h in d=l[y],a==="all"?(u[y]=a,f=d,p={}):(p=u[y]=u[y]||{},f=a),f)(m=d&&d[h])&&("kill"in m.d&&m.d.kill(h)!==!0||Po(this,m,"_pt"),delete d[h]),p!=="all"&&(p[h]=1);return this._initted&&!this._pt&&c&&wn(this),this},t.to=function(r,a){return new t(r,a,arguments[2])},t.from=function(r,a){return Ln(1,arguments)},t.delayedCall=function(r,a,n,s){return new t(a,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:a,onReverseComplete:a,onCompleteParams:n,onReverseCompleteParams:n,callbackScope:s})},t.fromTo=function(r,a,n){return Ln(2,arguments)},t.set=function(r,a){return a.duration=0,a.repeatDelay||(a.repeat=0),new t(r,a)},t.killTweensOf=function(r,a,n){return pt.killTweensOf(r,a,n)},t})(Wn);vi(Rt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),$t("staggerTo,staggerFrom,staggerFromTo",function(e){Rt[e]=function(){var t=new Jt,i=Ql.call(arguments,0);return i.splice(e==="staggerFromTo"?5:4,0,0),t[e].apply(t,i)}});Fc=function(e,t,i){return e[t]=i},Xp=function(e,t,i){return e[t](i)},cv=function(e,t,i,r){return e[t](r.fp,i)},uv=function(e,t,i){return e.setAttribute(t,i)},Bc=function(e,t){return xt(e[t])?Xp:Ac(e[t])&&e.setAttribute?uv:Fc},jp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},hv=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},qp=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},zc=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},dv=function(e,t,i,r){for(var a=this._pt,n;a;)n=a._next,a.p===r&&a.modifier(e,t,i),a=n},pv=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?Po(this,t,"_pt"):t.dep||(i=1),t=r;return!i},fv=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},Yp=function(e){for(var t=e._pt,i,r,a,n;t;){for(i=t._next,r=a;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:n)?t._prev._next=t:a=t,(t._next=r)?r._prev=t:n=t,t=i}e._pt=a},ti=(function(){function e(i,r,a,n,s,o,l,c,u){this.t=r,this.s=n,this.c=s,this.p=a,this.r=o||jp,this.d=l||this,this.set=c||Fc,this.pr=u||0,this._next=i,i&&(i._prev=this)}var t=e.prototype;return t.modifier=function(i,r,a){this.mSet=this.mSet||this.set,this.set=fv,this.m=i,this.mt=a,this.tween=r},e})();$t(Dc+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(e){return Lc[e]=1}),hi.TweenMax=hi.TweenLite=Rt,hi.TimelineLite=hi.TimelineMax=Jt,pt=new Jt({sortChildren:!1,defaults:zn,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0}),mi.stringFilter=kp;ca=[],Ys={},mv=[],qh=0,gv=0,Nl=function(e){return(Ys[e]||mv).map(function(t){return t()})},Xn=function(){var e=Date.now(),t=[];e-qh>2&&(Nl("matchMediaInit"),ca.forEach(function(i){var r=i.queries,a=i.conditions,n,s,o,l;for(s in r)(n=Wi.matchMedia(r[s]).matches)&&(o=1),n!==a[s]&&(a[s]=n,l=1);l&&(i.revert(),o&&t.push(i))}),Nl("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),qh=e,Nl("matchMedia"))},Kp=(function(){function e(i,r){this.selector=r&&$l(r),this.data=[],this._r=[],this.isReverted=!1,this.id=gv++,i&&this.add(i)}var t=e.prototype;return t.add=function(i,r,a){xt(i)&&(a=r,r=i,i=xt);var n=this,s=function(){var o=ut,l=n.selector,c;return o&&o!==n&&o.data.push(n),a&&(n.selector=$l(a)),ut=n,c=r.apply(n,arguments),xt(c)&&n._r.push(c),ut=o,n.selector=l,n.isReverted=!1,c};return n.last=s,i===xt?s(n,function(o){return n.add(null,o)}):i?n[i]=s:s},t.ignore=function(i){var r=ut;ut=null,i(this),ut=r},t.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof e?i.push.apply(i,r.getTweens()):r instanceof Rt&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(i,r){var a=this;if(i?(function(){for(var s=a.getTweens(),o=a.data.length,l;o--;)(l=a.data[o]).data==="isFlip"&&(l.revert(),l.getChildren(!0,!0,!1).forEach(function(c){return s.splice(s.indexOf(c),1)}));for(s.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,u){return u.g-c.g||-1/0}).forEach(function(c){return c.t.revert(i)}),o=a.data.length;o--;)(l=a.data[o])instanceof Jt?l.data!=="nested"&&(l.scrollTrigger&&l.scrollTrigger.revert(),l.kill()):!(l instanceof Rt)&&l.revert&&l.revert(i);a._r.forEach(function(c){return c(i,a)}),a.isReverted=!0})():this.data.forEach(function(s){return s.kill&&s.kill()}),this.clear(),r){for(var n=ca.length;n--;)ca[n].id===this.id&&ca.splice(n,1);this._mqs&&this._mqs.forEach(function(s){return s.removeListener?s.removeListener(Xn):s.removeEventListener("change",Xn)}),this._mqs=null}},t.revert=function(i){this.kill(i||{})},e})(),_v=(function(){function e(i){this.contexts=[],this.scope=i,ut&&ut.data.push(this)}var t=e.prototype;return t.add=function(i,r,a){Qi(i)||(i={matches:i});var n=new Kp(0,a||this.scope),s=n.conditions={},o,l,c;for(l in ut&&!n.selector&&(n.selector=ut.selector),this.contexts.push(n),r=n.add("onMatch",r),n.queries=i,i)l==="all"?c=1:(o=Wi.matchMedia(i[l]))&&(ca.indexOf(n)<0&&ca.push(n),(s[l]=o.matches)&&(c=1),o.addListener?o.addListener(Xn):o.addEventListener("change",Xn),(n._mqs||(n._mqs=[])).push(o));return c&&r(n,function(u){return n.add(null,u)}),this},t.revert=function(i){this.kill(i||{})},t.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},e})(),mo={registerPlugin:function(){[...arguments].forEach(function(e){return Fp(e)})},timeline:function(e){return new Jt(e)},getTweensOf:function(e,t){return pt.getTweensOf(e,t)},getProperty:function(e,t,i,r){Dt(e)&&(e=Ri(e)[0]);var a=sa(e||{}).get,n=i?Tp:bp;return i==="native"&&(i=""),e&&(t?n((ci[t]&&ci[t].get||a)(e,t,i,r)):function(s,o,l){return n((ci[s]&&ci[s].get||a)(e,s,o,l))})},quickSetter:function(e,t,i){if((e=Ri(e)).length>1){var r=e.map(function(c){return ii.quickSetter(c,t,i)}),a=r.length;return function(c){for(var u=a;u--;)r[u](c)}}e=e[0]||{};var n=ci[t],s=sa(e),o=s.harness&&(s.harness.aliases||{})[t]||t,l=n?function(c){var u=new n;Va._pt=0,u.init(e,i?c+i:c,Va,0,[e]),u.render(1,u),Va._pt&&zc(1,Va)}:s.set(e,o);return n?l:function(c){return l(e,o,i?c+i:c,s,1)}},quickTo:function(e,t,i){var r,a=ii.to(e,vi((r={},r[t]="+=0.1",r.paused=!0,r.stagger=0,r),i||{})),n=function(s,o,l){return a.resetTo(t,s,o,l)};return n.tween=a,n},isTweening:function(e){return pt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=la(e.ease,zn.ease)),Hh(zn,e||{})},config:function(e){return Hh(mi,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,a=e.defaults,n=e.extendTimeline;(r||"").split(",").forEach(function(s){return s&&!ci[s]&&!hi[s]&&kn(t+" effect requires "+s+" plugin.")}),Cl[t]=function(s,o,l){return i(Ri(s),vi(o||{},a),l)},n&&(Jt.prototype[t]=function(s,o,l){return this.add(Cl[t](s,Qi(o)?o:(l=o)&&{},this),l)})},registerEase:function(e,t){je[e]=la(t)},parseEase:function(e,t){return arguments.length?la(e,t):je},getById:function(e){return pt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Jt(e),r,a;for(i.smoothChildTiming=ei(e.smoothChildTiming),pt.remove(i),i._dp=0,i._time=i._tTime=pt._time,r=pt._first;r;)a=r._next,(t||!(!r._dur&&r instanceof Rt&&r.vars.onComplete===r._targets[0]))&&ji(i,r,r._start-r._delay),r=a;return ji(pt,i,0),i},context:function(e,t){return e?new Kp(e,t):ut},matchMedia:function(e){return new _v(e)},matchMediaRefresh:function(){return ca.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||Xn()},addEventListener:function(e,t){var i=Ys[e]||(Ys[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=Ys[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:Y_,wrapYoyo:K_,distribute:Lp,random:Np,snap:Dp,normalize:q_,getUnit:Xt,clamp:G_,splitColor:Bp,toArray:Ri,selector:$l,mapRange:Up,pipe:X_,unitize:j_,interpolate:Z_,shuffle:Pp},install:vp,effects:Cl,ticker:ui,updateRoot:Jt.updateRoot,plugins:ci,globalTimeline:pt,core:{PropTween:ti,globals:xp,Tween:Rt,Timeline:Jt,Animation:Wn,getCache:sa,_removeLinkedListItem:Po,reverting:function(){return Bt},context:function(e){return e&&ut&&(ut.data.push(e),e._ctx=ut),ut},suppressOverwrites:function(e){return wc=e}}};$t("to,from,fromTo,delayedCall,set,killTweensOf",function(e){return mo[e]=Rt[e]}),ui.add(Jt.updateRoot),Va=mo.to({},{duration:0});vv=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},xv=function(e,t){var i=e._targets,r,a,n;for(r in t)for(a=i.length;a--;)n=e._ptLookup[a][r],n&&(n=n.d)&&(n._pt&&(n=vv(n,r)),n&&n.modifier&&n.modifier(t[r],e,i[a],r))},Il=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,a){a._onInit=function(n){var s,o;if(Dt(r)&&(s={},$t(r,function(l){return s[l]=1}),r=s),t){for(o in s={},r)s[o]=t(r[o]);r=s}xv(n,r)}}}},ii=mo.registerPlugin({name:"attr",init:function(e,t,i,r,a){var n,s,o;for(n in this.tween=i,t)o=e.getAttribute(n)||"",s=this.add(e,"setAttribute",(o||0)+"",t[n],r,a,0,0,n),s.op=n,s.b=o,this._props.push(n)},render:function(e,t){for(var i=t._pt;i;)Bt?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},Il("roundProps",ec),Il("modifiers"),Il("snap",Dp))||mo;Rt.version=Jt.version=ii.version="3.15.1",_p=1,Rc()&&Qa(),je.Power0,je.Power1,je.Power2,je.Power3,je.Power4,je.Linear,je.Quad,je.Cubic,je.Quart,je.Quint,je.Strong,je.Elastic,je.Back,je.SteppedEase,je.Bounce,je.Sine,je.Expo,je.Circ;Mv=function(){return typeof window<"u"},_r={},$r=180/Math.PI,ja=Math.PI/180,Ia=Math.atan2,Zh=1e8,Hc=/([A-Z])/g,yv=/(left|right|width|margin|padding|x)/i,Sv=/[\s,\(]\S/,Ki={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},ic=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},bv=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Tv=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Ev=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},wv=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},Zp=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Jp=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},Av=function(e,t,i){return e.style[t]=i},Rv=function(e,t,i){return e.style.setProperty(t,i)},Cv=function(e,t,i){return e._gsap[t]=i},Pv=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},Lv=function(e,t,i,r,a){var n=e._gsap;n.scaleX=n.scaleY=i,n.renderTransform(a,n)},Dv=function(e,t,i,r,a){var n=e._gsap;n[t]=i,n.renderTransform(a,n)},ft="transform",ri=ft+"Origin",Nv=function e(t,i){var r=this,a=this.target,n=a.style,s=a._gsap;if(t in _r&&n){if(this.tfm=this.tfm||{},t!=="transform")~(t=Ki[t]||t).indexOf(",")?t.split(",").forEach(function(o){return r.tfm[o]=cr(a,o)}):this.tfm[t]=s.x?s[t]:cr(a,t),t===ri&&(this.tfm.zOrigin=s.zOrigin);else return Ki.transform.split(",").forEach(function(o){return e.call(r,o,i)});if(this.props.indexOf(ft)>=0)return;s.svg&&(this.svgo=a.getAttribute("data-svg-origin"),this.props.push(ri,i,"")),t=ft}(n||i)&&this.props.push(t,i,n[t])},Qp=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Iv=function(){for(var e=this.props,t=this.target,i=t.style,r=t._gsap,a=0,n;a<e.length;a+=3)e[a+1]?e[a+1]===2?t[e[a]](e[a+2]):t[e[a]]=e[a+2]:e[a+2]?i[e[a]]=e[a+2]:i.removeProperty(e[a].substr(0,2)==="--"?e[a]:e[a].replace(Hc,"-$1").toLowerCase());if(this.tfm){for(n in this.tfm)r[n]=this.tfm[n];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),(a=Vc())&&a.isStart||i[ft]||(Qp(i),r.zOrigin&&i[ri]&&(i[ri]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},$p=function(e,t){var i={target:e,props:[],revert:Iv,save:Nv};return e._gsap||ii.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(r){return i.save(r)}),i},rc=function(e,t){var i=Cr.createElementNS?Cr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Cr.createElement(e);return i&&i.style?i:Cr.createElement(e)},pi=function e(t,i,r){var a=getComputedStyle(t);return a[i]||a.getPropertyValue(i.replace(Hc,"-$1").toLowerCase())||a.getPropertyValue(i)||!r&&e(t,$a(i)||i,1)||""},Jh="O,Moz,ms,Ms,Webkit".split(","),$a=function(e,t,i){var r=(t||aa).style,a=5;if(e in r&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);a--&&!(Jh[a]+e in r););return a<0?null:(a===3?"ms":a>=0?Jh[a]:"")+e},ac=function(){Mv()&&window.document&&(Yh=window,Cr=Yh.document,Xa=Cr.documentElement,aa=rc("div")||{style:{}},rc("div"),ft=$a(ft),ri=ft+"Origin",aa.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",ef=!!$a("perspective"),Vc=ii.core.reverting,kc=1)},Qh=function(e){var t=e.ownerSVGElement,i=rc("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),r=e.cloneNode(!0),a;r.style.display="block",i.appendChild(r),Xa.appendChild(i);try{a=r.getBBox()}catch{}return i.removeChild(r),Xa.removeChild(i),a},$h=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},tf=function(e){var t,i;try{t=e.getBBox()}catch{t=Qh(e),i=1}return t&&(t.width||t.height)||i||(t=Qh(e)),t&&!t.width&&!t.x&&!t.y?{x:+$h(e,["x","cx","x1"])||0,y:+$h(e,["y","cy","y1"])||0,width:0,height:0}:t},rf=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!tf(e))},Or=function(e,t){if(t){var i=e.style,r;t in _r&&t!==ri&&(t=ft),i.removeProperty?(((r=t.substr(0,2))==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(Hc,"-$1").toLowerCase())):i.removeAttribute(t)}},Pr=function(e,t,i,r,a,n){var s=new ti(e._pt,t,i,0,1,n?Jp:Zp);return e._pt=s,s.b=r,s.e=a,e._props.push(i),s},ed={deg:1,rad:1,turn:1},Uv={grid:1,flex:1},Fr=function e(t,i,r,a){var n=parseFloat(r)||0,s=(r+"").trim().substr((n+"").length)||"px",o=aa.style,l=yv.test(i),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=a==="px",p=a==="%",f,h,m,y;if(a===s||!n||ed[a]||ed[s])return n;if(s!=="px"&&!d&&(n=e(t,i,r,"px")),y=t.getCTM&&rf(t),(p||s==="%")&&(_r[i]||~i.indexOf("adius")))return f=y?t.getBBox()[l?"width":"height"]:t[u],Tt(p?n/f*100:n/100*f);if(o[l?"width":"height"]=100+(d?s:a),h=a!=="rem"&&~i.indexOf("adius")||a==="em"&&t.appendChild&&!c?t:t.parentNode,y&&(h=(t.ownerSVGElement||{}).parentNode),h&&h!==Cr&&h.appendChild||(h=Cr.body),(m=h._gsap)&&p&&m.width&&l&&m.time===ui.time&&!m.uncache)return Tt(n/m.width*100);if(p&&(i==="height"||i==="width")){var _=t.style[i];t.style[i]=100+a,f=t[u],_?t.style[i]=_:Or(t,i)}else(p||s==="%")&&!Uv[pi(h,"display")]&&(o.position=pi(t,"position")),h===t&&(o.position="static"),h.appendChild(aa),f=aa[u],h.removeChild(aa),o.position="absolute";return l&&p&&(m=sa(h),m.time=ui.time,m.width=h[u]),Tt(d?f*n/100:f&&n?100/f*n:0)},cr=function(e,t,i,r){var a;return kc||ac(),t in Ki&&t!=="transform"&&~(t=Ki[t]).indexOf(",")&&(t=t.split(",")[0]),_r[t]&&t!=="transform"?(a=qn(e,r),a=t==="transformOrigin"?a.svg?a.origin:_o(pi(e,ri))+" "+a.zOrigin+"px":a[t]):(!(a=e.style[t])||a==="auto"||r||~(a+"").indexOf("calc("))&&(a=go[t]&&go[t](e,t,i)||pi(e,t)||yp(e,t)||+(t==="opacity")),i&&!~(a+"").trim().indexOf(" ")?Fr(e,t,a,i)+i:a},Ov=function(e,t,i,r){if(!i||i==="none"){var a=$a(t,e,1),n=a&&pi(e,a,1);n&&n!==i?(t=a,i=n):t==="borderColor"&&(i=pi(e,"borderTopColor"))}var s=new ti(this._pt,e.style,t,0,1,qp),o=0,l=0,c,u,d,p,f,h,m,y,_,x,g;if(s.b=i,s.e=r,i+="",(r+="").substring(0,6)==="var(--"&&(r=pi(e,r.substring(4,r.indexOf(")")))),r==="auto"&&(h=e.style[t],e.style[t]=r,r=pi(e,t)||r,h?e.style[t]=h:Or(e,t)),c=[i,r],kp(c),i=c[0],r=c[1],d=i.match(ka)||[],(r.match(ka)||[]).length){for(;u=ka.exec(r);)m=u[0],_=r.substring(o,u.index),f?f=(f+1)%5:(_.substr(-5)==="rgba("||_.substr(-5)==="hsla(")&&(f=1),m!==(h=d[l++]||"")&&(p=parseFloat(h)||0,g=h.substr((p+"").length),m.charAt(1)==="="&&(m=Wa(p,m)+g),y=parseFloat(m),x=m.substr((y+"").length),o=ka.lastIndex-x.length,x||(x=x||mi.units[t]||g,o===r.length&&(r+=x,s.e+=x)),g!==x&&(p=Fr(e,t,h,x)||0),s._pt={_next:s._pt,p:_||l===1?_:",",s:p,c:y-p,m:f&&f<4||t==="zIndex"?Math.round:0});s.c=o<r.length?r.substring(o,r.length):""}else s.r=t==="display"&&r==="none"?Jp:Zp;return gp.test(r)&&(s.e=0),this._pt=s,s},td={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Fv=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=td[i]||i,t[1]=td[r]||r,t.join(" ")},Bv=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,a=t.u,n=i._gsap,s,o,l;if(a==="all"||a===!0)r.cssText="",o=1;else for(a=a.split(","),l=a.length;--l>-1;)s=a[l],_r[s]&&(o=1,s=s==="transformOrigin"?ri:ft),Or(i,s);o&&(Or(i,ft),n&&(n.svg&&i.removeAttribute("transform"),r.scale=r.rotate=r.translate="none",qn(i,1),n.uncache=1,Qp(r)))}},go={clearProps:function(e,t,i,r,a){if(a.data!=="isFromStart"){var n=e._pt=new ti(e._pt,t,i,0,0,Bv);return n.u=r,n.pr=-10,n.tween=a,e._props.push(i),1}}},jn=[1,0,0,1,0,0],af={},nf=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},id=function(e){var t=pi(e,ft);return nf(t)?jn:t.substr(7).match(mp).map(Tt)},Gc=function(e,t){var i=e._gsap||sa(e),r=e.style,a=id(e),n,s,o,l;return i.svg&&e.getAttribute("transform")?(o=e.transform.baseVal.consolidate().matrix,(a=[o.a,o.b,o.c,o.d,o.e,o.f]).join(",")==="1,0,0,1,0,0"?jn:a):(a===jn&&!e.offsetParent&&e!==Xa&&!i.svg&&(o=r.display,r.display="block",(n=e.parentNode)&&(e.offsetParent||e.getBoundingClientRect().width)||(l=1,s=e.nextElementSibling,Xa.appendChild(e)),a=id(e),o?r.display=o:Or(e,"display"),l&&(s?n.insertBefore(e,s):n?n.appendChild(e):Xa.removeChild(e))),t&&a.length>6?[a[0],a[1],a[4],a[5],a[12],a[13]]:a)},nc=function(e,t,i,r,a,n){var s=e._gsap,o=a||Gc(e,!0),l=s.xOrigin||0,c=s.yOrigin||0,u=s.xOffset||0,d=s.yOffset||0,p=o[0],f=o[1],h=o[2],m=o[3],y=o[4],_=o[5],x=t.split(" "),g=parseFloat(x[0])||0,v=parseFloat(x[1])||0,b,M,R,T;i?o!==jn&&(M=p*m-f*h)&&(R=m/M*g+v*(-h/M)+(h*_-m*y)/M,T=g*(-f/M)+p/M*v-(p*_-f*y)/M,g=R,v=T):(b=tf(e),g=b.x+(~x[0].indexOf("%")?g/100*b.width:g),v=b.y+(~(x[1]||x[0]).indexOf("%")?v/100*b.height:v)),r||r!==!1&&s.smooth?(y=g-l,_=v-c,s.xOffset=u+(y*p+_*h)-y,s.yOffset=d+(y*f+_*m)-_):s.xOffset=s.yOffset=0,s.xOrigin=g,s.yOrigin=v,s.smooth=!!r,s.origin=t,s.originIsAbsolute=!!i,e.style[ri]="0px 0px",n&&(Pr(n,s,"xOrigin",l,g),Pr(n,s,"yOrigin",c,v),Pr(n,s,"xOffset",u,s.xOffset),Pr(n,s,"yOffset",d,s.yOffset)),e.setAttribute("data-svg-origin",g+" "+v)},qn=function(e,t){var i=e._gsap||new Hp(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,a=i.scaleX<0,n=getComputedStyle(e),s=pi(e,ri)||"0",o=l=c=p=f=h=m=y=_=0,l,c,u=d=1,d,p,f,h,m,y,_,x,g,v,b,M,R,T,C,D,L,z,k,H,F,O,A,B,Z,W,U,q;return i.svg=!!(e.getCTM&&rf(e)),n.translate&&((n.translate!=="none"||n.scale!=="none"||n.rotate!=="none")&&(r[ft]=(n.translate==="none"?"":"translate3d("+(n.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ")+(n.rotate==="none"?"":"rotate("+n.rotate+") ")+(n.scale==="none"?"":"scale("+n.scale.split(" ").join(",")+") ")+(n[ft]==="none"?"":n[ft])),r.scale=r.rotate=r.translate="none"),v=Gc(e,i.svg),i.svg&&(i.uncache?(F=e.getBBox(),s=i.xOrigin-F.x+"px "+(i.yOrigin-F.y)+"px",H=""):H=!t&&e.getAttribute("data-svg-origin"),nc(e,H||s,!!H||i.originIsAbsolute,i.smooth!==!1,v)),x=i.xOrigin||0,g=i.yOrigin||0,v!==jn&&(T=v[0],C=v[1],D=v[2],L=v[3],o=z=v[4],l=k=v[5],v.length===6?(u=Math.sqrt(T*T+C*C),d=Math.sqrt(L*L+D*D),p=T||C?Ia(C,T)*$r:0,(m=D||L?Ia(D,L)*$r+p:0)&&(d*=Math.abs(Math.cos(m*ja))),i.svg&&(o-=x-(x*T+g*D),l-=g-(x*C+g*L))):(q=v[6],W=v[7],A=v[8],B=v[9],Z=v[10],U=v[11],o=v[12],l=v[13],c=v[14],b=Ia(q,Z),f=b*$r,b&&(M=Math.cos(-b),R=Math.sin(-b),H=z*M+A*R,F=k*M+B*R,O=q*M+Z*R,A=z*-R+A*M,B=k*-R+B*M,Z=q*-R+Z*M,U=W*-R+U*M,z=H,k=F,q=O),b=Ia(-D,Z),h=b*$r,b&&(M=Math.cos(-b),R=Math.sin(-b),H=T*M-A*R,F=C*M-B*R,O=D*M-Z*R,U=L*R+U*M,T=H,C=F,D=O),b=Ia(C,T),p=b*$r,b&&(M=Math.cos(b),R=Math.sin(b),H=T*M+C*R,F=z*M+k*R,C=C*M-T*R,k=k*M-z*R,T=H,z=F),f&&Math.abs(f)+Math.abs(p)>359.9&&(f=p=0,h=180-h),u=Tt(Math.sqrt(T*T+C*C+D*D)),d=Tt(Math.sqrt(k*k+q*q)),b=Ia(z,k),m=Math.abs(b)>2e-4?b*$r:0,_=U?1/(U<0?-U:U):0),i.svg&&(H=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!nf(pi(e,ft)),H&&e.setAttribute("transform",H))),Math.abs(m)>90&&Math.abs(m)<270&&(a?(u*=-1,m+=p<=0?180:-180,p+=p<=0?180:-180):(d*=-1,m+=m<=0?180:-180)),t||(t=i.uncache),i.x=o-((i.xPercent=o&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-o)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+"px",i.y=l-((i.yPercent=l&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-l)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+"px",i.z=c+"px",i.scaleX=Tt(u),i.scaleY=Tt(d),i.rotation=Tt(p)+"deg",i.rotationX=Tt(f)+"deg",i.rotationY=Tt(h)+"deg",i.skewX=m+"deg",i.skewY=y+"deg",i.transformPerspective=_+"px",(i.zOrigin=parseFloat(s.split(" ")[2])||!t&&i.zOrigin||0)&&(r[ri]=_o(s)),i.xOffset=i.yOffset=0,i.force3D=mi.force3D,i.renderTransform=i.svg?kv:ef?sf:zv,i.uncache=0,i},_o=function(e){return(e=e.split(" "))[0]+" "+e[1]},Ul=function(e,t,i){var r=Xt(t);return Tt(parseFloat(t)+parseFloat(Fr(e,"x",i+"px",r)))+r},zv=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,sf(e,t)},Kr="0deg",Sn="0px",Zr=") ",sf=function(e,t){var i=t||this,r=i.xPercent,a=i.yPercent,n=i.x,s=i.y,o=i.z,l=i.rotation,c=i.rotationY,u=i.rotationX,d=i.skewX,p=i.skewY,f=i.scaleX,h=i.scaleY,m=i.transformPerspective,y=i.force3D,_=i.target,x=i.zOrigin,g="",v=y==="auto"&&e&&e!==1||y===!0;if(x&&(u!==Kr||c!==Kr)){var b=parseFloat(c)*ja,M=Math.sin(b),R=Math.cos(b),T;b=parseFloat(u)*ja,T=Math.cos(b),n=Ul(_,n,M*T*-x),s=Ul(_,s,-Math.sin(b)*-x),o=Ul(_,o,R*T*-x+x)}m!==Sn&&(g+="perspective("+m+Zr),(r||a)&&(g+="translate("+r+"%, "+a+"%) "),(v||n!==Sn||s!==Sn||o!==Sn)&&(g+=o!==Sn||v?"translate3d("+n+", "+s+", "+o+") ":"translate("+n+", "+s+Zr),l!==Kr&&(g+="rotate("+l+Zr),c!==Kr&&(g+="rotateY("+c+Zr),u!==Kr&&(g+="rotateX("+u+Zr),(d!==Kr||p!==Kr)&&(g+="skew("+d+", "+p+Zr),(f!==1||h!==1)&&(g+="scale("+f+", "+h+Zr),_.style[ft]=g||"translate(0, 0)"},kv=function(e,t){var i=t||this,r=i.xPercent,a=i.yPercent,n=i.x,s=i.y,o=i.rotation,l=i.skewX,c=i.skewY,u=i.scaleX,d=i.scaleY,p=i.target,f=i.xOrigin,h=i.yOrigin,m=i.xOffset,y=i.yOffset,_=i.forceCSS,x=parseFloat(n),g=parseFloat(s),v,b,M,R,T;o=parseFloat(o),l=parseFloat(l),(c=parseFloat(c))&&(c=parseFloat(c),l+=c,o+=c),o||l?(o*=ja,l*=ja,v=Math.cos(o)*u,b=Math.sin(o)*u,M=Math.sin(o-l)*-d,R=Math.cos(o-l)*d,l&&(c*=ja,T=Math.tan(l-c),T=Math.sqrt(1+T*T),M*=T,R*=T,c&&(T=Math.tan(c),T=Math.sqrt(1+T*T),v*=T,b*=T)),v=Tt(v),b=Tt(b),M=Tt(M),R=Tt(R)):(v=u,R=d,b=M=0),(x&&!~(n+"").indexOf("px")||g&&!~(s+"").indexOf("px"))&&(x=Fr(p,"x",n,"px"),g=Fr(p,"y",s,"px")),(f||h||m||y)&&(x=Tt(x+f-(f*v+h*M)+m),g=Tt(g+h-(f*b+h*R)+y)),(r||a)&&(T=p.getBBox(),x=Tt(x+r/100*T.width),g=Tt(g+a/100*T.height)),T="matrix("+v+","+b+","+M+","+R+","+x+","+g+")",p.setAttribute("transform",T),_&&(p.style[ft]=T)},Vv=function(e,t,i,r,a){var n=Dt(a),s=parseFloat(a)*(n&&~a.indexOf("rad")?$r:1)-r,o=r+s+"deg",l,c;return n&&((l=a.split("_")[1])==="short"&&(s%=360)!=s%180&&(s+=s<0?360:-360),l==="cw"&&s<0?s=(s+360*Zh)%360-~~(s/360)*360:l==="ccw"&&s>0&&(s=(s-360*Zh)%360-~~(s/360)*360)),e._pt=c=new ti(e._pt,t,i,r,s,bv),c.e=o,c.u="deg",e._props.push(i),c},rd=function(e,t){for(var i in t)e[i]=t[i];return e},Hv=function(e,t,i){var r=rd({},i._gsap),a=i.style,n,s,o,l,c,u,d,p;for(s in r.svg?(o=i.getAttribute("transform"),i.setAttribute("transform",""),a[ft]=t,n=qn(i,1),Or(i,ft),i.setAttribute("transform",o)):(o=getComputedStyle(i)[ft],a[ft]=t,n=qn(i,1),a[ft]=o),_r)o=r[s],l=n[s],o!==l&&"perspective,force3D,transformOrigin,svgOrigin".indexOf(s)<0&&(d=Xt(o),p=Xt(l),c=d===p?parseFloat(o):Fr(i,s,o,p),u=parseFloat(l),e._pt=new ti(e._pt,n,s,c,u-c,ic),e._pt.u=p||0,e._props.push(s));rd(n,r)};$t("padding,margin,Width,Radius",function(e,t){var i="Right",r="Bottom",a="Left",n=(t<3?["Top",i,r,a]:["Top"+a,"Top"+i,r+i,r+a]).map(function(s){return t<2?e+s:"border"+s+e});go[t>1?"border"+e:e]=function(s,o,l,c,u){var d,p;if(arguments.length<4)return d=n.map(function(f){return cr(s,f,l)}),(p=d.join(" ")).split(d[0]).length===5?d[0]:p;d=(c+"").split(" "),p={},n.forEach(function(f,h){return p[f]=d[h]=d[h]||d[(h-1)/2|0]}),s.init(o,p,u)}});of={name:"css",register:ac,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,a){var n=this._props,s=e.style,o=i.vars.startAt,l,c,u,d,p,f,h,m,y,_,x,g,v,b,M,R,T;for(h in kc||ac(),this.styles=this.styles||$p(e),R=this.styles.props,this.tween=i,t)if(h!=="autoRound"&&(c=t[h],!(ci[h]&&Gp(h,t,i,r,e,a)))){if(p=typeof c,f=go[h],p==="function"&&(c=c.call(i,r,e,a),p=typeof c),p==="string"&&~c.indexOf("random(")&&(c=Hn(c)),f)f(this,e,h,c,i)&&(M=1);else if(h.substr(0,2)==="--")l=(getComputedStyle(e).getPropertyValue(h)+"").trim(),c+="",Dr.lastIndex=0,Dr.test(l)||(m=Xt(l),(y=Xt(c))?m!==y&&(l=Fr(e,h,l,y)+y):m&&(c+=m)),this.add(s,"setProperty",l,c,r,a,0,0,h),n.push(h),R.push(h,0,s[h]);else if(p!=="undefined"){if(o&&h in o?(l=typeof o[h]=="function"?o[h].call(i,r,e,a):o[h],Dt(l)&&~l.indexOf("random(")&&(l=Hn(l)),Xt(l+"")||l==="auto"||(l+=mi.units[h]||Xt(cr(e,h))||""),(l+"").charAt(1)==="="&&(l=cr(e,h))):l=cr(e,h),d=parseFloat(l),(_=p==="string"&&c.charAt(1)==="="&&c.substr(0,2))&&(c=c.substr(2)),u=parseFloat(c),h in Ki&&(h==="autoAlpha"&&(d===1&&cr(e,"visibility")==="hidden"&&u&&(d=0),R.push("visibility",0,s.visibility),Pr(this,s,"visibility",d?"inherit":"hidden",u?"inherit":"hidden",!u)),h!=="scale"&&h!=="transform"&&~(h=Ki[h]).indexOf(",")&&(h=h.split(",")[0])),x=h in _r){if(this.styles.save(h),T=c,p==="string"&&c.substring(0,6)==="var(--"){if((c=pi(e,c.substring(4,c.indexOf(")")))).substring(0,5)==="calc("){var C=e.style.perspective;e.style.perspective=c,c=pi(e,"perspective"),C?e.style.perspective=C:Or(e,"perspective")}u=parseFloat(c)}if(g||((v=e._gsap).renderTransform&&!t.parseTransform||qn(e,t.parseTransform),b=t.smoothOrigin!==!1&&v.smooth,g=this._pt=new ti(this._pt,s,ft,0,1,v.renderTransform,v,0,-1),g.dep=1),h==="scale")this._pt=new ti(this._pt,v,"scaleY",v.scaleY,(_?Wa(v.scaleY,_+u):u)-v.scaleY||0,ic),this._pt.u=0,n.push("scaleY",h),h+="X";else if(h==="transformOrigin"){R.push(ri,0,s[ri]),c=Fv(c),v.svg?nc(e,c,0,b,0,this):((y=parseFloat(c.split(" ")[2])||0)!==v.zOrigin&&Pr(this,v,"zOrigin",v.zOrigin,y),Pr(this,s,h,_o(l),_o(c)));continue}else if(h==="svgOrigin"){nc(e,c,1,b,0,this);continue}else if(h in af){Vv(this,v,h,d,_?Wa(d,_+c):c);continue}else if(h==="smoothOrigin"){Pr(this,v,"smooth",v.smooth,c);continue}else if(h==="force3D"){v[h]=c;continue}else if(h==="transform"){Hv(this,c,e);continue}}else h in s||(h=$a(h)||h);if(x||(u||u===0)&&(d||d===0)&&!Sv.test(c)&&h in s)m=(l+"").substr((d+"").length),u||(u=0),y=Xt(c)||(h in mi.units?mi.units[h]:m),m!==y&&(d=Fr(e,h,l,y)),this._pt=new ti(this._pt,x?v:s,h,d,(_?Wa(d,_+u):u)-d,!x&&(y==="px"||h==="zIndex")&&t.autoRound!==!1?wv:ic),this._pt.u=y||0,x&&T!==c?(this._pt.b=l,this._pt.e=T,this._pt.r=Ev):m!==y&&y!=="%"&&(this._pt.b=l,this._pt.r=Tv);else if(h in s)Ov.call(this,e,h,l,_?_+c:c);else if(h in e)this.add(e,h,l||e[h],_?_+c:c,r,a);else if(h!=="parseTransform"){Pc(h,c);continue}x||(h in s?R.push(h,0,s[h]):typeof e[h]=="function"?R.push(h,2,e[h]()):R.push(h,1,l||e[h])),n.push(h)}}M&&Yp(this)},render:function(e,t){if(t.tween._time||!Vc())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:cr,aliases:Ki,getSetter:function(e,t,i){var r=Ki[t];return r&&r.indexOf(",")<0&&(t=r),t in _r&&t!==ri&&(e._gsap.x||cr(e,"x"))?i&&Kh===i?t==="scale"?Pv:Cv:(Kh=i||{})&&(t==="scale"?Lv:Dv):e.style&&!Ac(e.style[t])?Av:~t.indexOf("-")?Rv:Bc(e,t)},core:{_removeProperty:Or,_getMatrix:Gc}};ii.utils.checkPrefix=$a,ii.core.getStyleSaver=$p,(function(e,t,i,r){var a=$t(e+","+t+","+i,function(n){_r[n]=1});$t(t,function(n){mi.units[n]="deg",af[n]=1}),Ki[a[13]]=e+","+t,$t(r,function(n){var s=n.split(":");Ki[s[1]]=a[s[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY"),$t("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(e){mi.units[e]="px"}),ii.registerPlugin(of);xr=ii.registerPlugin(of)||ii;xr.core.Tween;hf=function(){return typeof window<"u"},df=function(){return Zi||hf()&&(Zi=window.gsap)&&Zi.registerPlugin&&Zi},Gv=/[-+=\.]*\d+[\.e\-\+]*\d*[e\-\+]*\d*/gi,Ol={rect:["width","height"],circle:["r","r"],ellipse:["rx","ry"],line:["x2","y2"]},ia=function(e){return Math.round(e*1e4)/1e4},dr=function(e){return parseFloat(e)||0},nd=function(e,t){var i=dr(e);return~e.indexOf("%")?i/100*t:i},zs=function(e,t){return dr(e.getAttribute(t))},Ks=Math.sqrt,sd=function(e,t,i,r,a,n){return Ks(((dr(i)-dr(e))*a)**2+((dr(r)-dr(t))*n)**2)},od=function(e){return console.warn(e)},pf=function(e){return e.getAttribute("vector-effect")==="non-scaling-stroke"},Wv=1,Xv=function(e,t,i){var r=e.indexOf(" "),a,n;return r<0?(a=i===void 0?e:i+"",n=e):(a=e.substr(0,r),n=e.substr(r+1)),a=nd(a,t),n=nd(n,t),a>n?[n,a]:[a,n]},Zs=function(e){if(!(e=Wc(e)[0]))return 0;var t=e.tagName.toLowerCase(),i=e.style,r=1,a=1,n,s,o,l,c,u,d;pf(e)&&(a=e.getScreenCTM(),r=Ks(a.a*a.a+a.b*a.b),a=Ks(a.d*a.d+a.c*a.c));try{s=e.getBBox()}catch{od("Some browsers won't measure invisible elements (like display:none or masks inside defs).")}var p=s||{x:0,y:0,width:0,height:0},f=p.x,h=p.y,m=p.width,y=p.height;if((!s||!m&&!y)&&Ol[t]&&(m=zs(e,Ol[t][0]),y=zs(e,Ol[t][1]),t!=="rect"&&t!=="line"&&(m*=2,y*=2),t==="line"&&(f=zs(e,"x1"),h=zs(e,"y1"),m=Math.abs(m-f),y=Math.abs(y-h))),t==="path")l=i.strokeDasharray,i.strokeDasharray="none",n=e.getTotalLength()||0,ia(r)!==ia(a)&&!ad&&(ad=1)&&od("Warning: <path> length cannot be measured when vector-effect is non-scaling-stroke and the element isn't proportionally scaled."),n*=(r+a)/2,i.strokeDasharray=l;else if(t==="rect")n=m*2*r+y*2*a;else if(t==="line")n=sd(f,h,f+m,h+y,r,a);else if(t==="polyline"||t==="polygon")for(o=e.getAttribute("points").match(Gv)||[],t==="polygon"&&o.push(o[0],o[1]),n=0,c=2;c<o.length;c+=2)n+=sd(o[c-2],o[c-1],o[c],o[c+1],r,a)||0;else(t==="circle"||t==="ellipse")&&(u=m/2*r,d=y/2*a,n=Math.PI*(3*(u+d)-Ks((3*u+d)*(u+3*d))));return n||0},ld=function(e,t){if(!(e=Wc(e)[0]))return[0,0];t||(t=Zs(e)+1);var i=vo.getComputedStyle(e),r=i.strokeDasharray||"",a=dr(i.strokeDashoffset),n=r.indexOf(",");return n<0&&(n=r.indexOf(" ")),(r=n<0?t:dr(r.substr(0,n)))>t&&(r=t),[-a||0,r-a||0]},cd=function(){hf()&&(vo=window,cf=Zi=df(),Wc=Zi.utils.toArray,sc=Zi.core.getStyleSaver,uf=Zi.core.reverting||function(){},lf=((vo.navigator||{}).userAgent||"").indexOf("Edge")!==-1)},ud={version:"3.15.1",name:"drawSVG",register:function(e){Zi=e,cd()},init:function(e,t,i,r,a){if(!e.getBBox)return!1;cf||cd();var n=Zs(e),s,o,l;return this.styles=sc&&sc(e,"strokeDashoffset,strokeDasharray,strokeMiterlimit"),this.tween=i,this._style=e.style,this._target=e,t+""=="true"?t="0 100%":t?(t+"").indexOf(" ")===-1&&(t="0 "+t):t="0 0",s=ld(e,n),o=Xv(t,n,s[0]),this._length=ia(n),this._dash=ia(s[1]-s[0]),this._offset=ia(-s[0]),this._dashPT=this.add(this,"_dash",this._dash,ia(o[1]-o[0]),0,0,0,0,0,1),this._offsetPT=this.add(this,"_offset",this._offset,ia(-o[0]),0,0,0,0,0,1),lf&&(l=vo.getComputedStyle(e)).strokeLinecap!==l.strokeLinejoin&&(o=dr(l.strokeMiterlimit),this.add(e.style,"strokeMiterlimit",o,o+.01)),this._live=pf(e)||~(t+"").indexOf("live"),this._nowrap=~(t+"").indexOf("nowrap"),this._props.push("drawSVG"),Wv},render:function(e,t){if(t.tween._time||!uf()){var i=t._pt,r=t._style,a,n,s,o;if(i){for(t._live&&(a=Zs(t._target))!==t._length&&(n=a/t._length,t._length=a,t._offsetPT&&(t._offsetPT.s*=n,t._offsetPT.c*=n),t._dashPT?(t._dashPT.s*=n,t._dashPT.c*=n):t._dash*=n);i;)i.r(e,i.d),i=i._next;s=t._dash||e&&e!==1&&1e-4||0,a=t._length-s+.1,o=t._offset,s&&o&&s+Math.abs(o%t._length)>t._length-.05&&(o+=o<0?.005:-.005)&&(a+=.005),r.strokeDashoffset=s?o:o+.001,r.strokeDasharray=a<.1?"none":s?s+"px,"+(t._nowrap?999999:a)+"px":"0px, 999999px"}}else t.styles.revert()},getLength:Zs,getPosition:ld};df()&&Zi.registerPlugin(ud),xr.registerPlugin(ud);jv=[[140,"M194 204Q223 108 365 116T565 59"],[102,"M196 206Q264 223 283 317"],[98,"M398 153Q587 148 405 288"],[149,"M167 522Q-27 576 107 417T560 350L603 345"],[131,"M400 128C324 229 406 640 114 695"],[110,"M739 153L665 304"],[120,"M756 118C890 -2 984 106 838 212"],[145,"M696 229C830 271 1215 41 941 273"],[123,"M912 193L704 464Q1095 485 961 641L910 675"],[130,"M946 236C938 437 865 593 591 566Q393 575 384 668"],[139,"M506 482Q490 413 618 389L1028 312Q1138 313 1041 392"],[106,"M1116 237Q1174 285 1317 202"],[120,"M1117 529Q1047 540 1105 443L1331 292"],[148,"M1178 122Q1302 -10 1241 271T1050 557"],[127,"M1396 174Q1647 19 1532 126L1448 133"],[119,"M1323 187Q1396 272 1316 508L1442 389"],[94,"M1349 325L1582 225"],[138,"M1440 176C1462 486 1599 662 1640 435"],[103,"M1442 452L1474 552"],[123,"M1680 125Q1814 143 1755 245"],[117,"M1652 280C1836 199 1649 356 1733 384L1736 483"],[119,"M1805 242L2046 198L2079 238"],[134,"M1872 91Q2029 -17 1897 290L1754 456"],[134,"M1911 270Q2131 432 2045 490"],[143,"M1666 567Q1614 485 1809 525T2160 495"]],Xc=`
varying vec3 P,N;
varying vec2 coord;
varying float r;
uniform sampler2D art, interior;
uniform float time,open,flash;
uniform vec2 rot;
float sat(float a){return clamp(a,0.,1.);}
float sq(float x){return x*x;}
float light(vec2 p,float s){return exp(-dot(p,p)*s);}
float box(vec2 p,vec2 size,float blur){
 vec2 q=abs(p)-size;
 return 1.-smoothstep(0.,blur,max(q.x,q.y));
}
`,qv=Xc+`
void main(){
 vec3 n=normalize(N);
 vec4 coat=texture2D(art,coord);
 if(coat.a<.07) discard;
 vec2 h=vec2(n.x,n.y);
 float edge=1.-sat(n.z);
 vec2 v=P.xy/500.;
 float rim=smoothstep(.69,.79,r+max(0.,v.y)*.048);
 vec2 uv=coord+vec2(rot.x,-rot.y)*P.z/1254.;
 vec3 ray=refract(vec3(0.,0.,-1.),n,1./1.50);
 float k=smoothstep(.45,.91,r);
 vec2 offset=.038*k*ray.xy+.007*rot*edge;
 float spread=.0022*k+.001*length(rot);
 vec3 view=vec3(texture2D(interior,uv+offset+h*spread).r,texture2D(interior,uv+offset).g,texture2D(interior,uv+offset-h*spread).b);
 float side=.5+.5*sin(11.*v.y+17.*v.x+rot.x*8.+.7*sin(time));
 vec3 glow=vec3(1.,.13,.025);
 float metal=smoothstep(.835,.99,r);
 float move=sin(time*.64);
 vec3 color=mix(view,coat.rgb,rim);
 float fresnel=.045+.955*pow(edge,4.);
 color+=rim*(fresnel*.34*vec3(.98,.56,.28)+vec3(.18,.032,.009)*side*side);
 color*=1.-.25*rim*(1.-side);
 vec2 lamp=vec2(-.39+.045*move,.52+.02*sin(time*.8));
 vec2 d=h-lamp;
 d.y+=d.x*.18;
 float spec=box(d,vec2(.17,.081),.021)*(1.-box(vec2(d.x+.023,d.y),vec2(.004,.19),.004))*(1.-box(d,vec2(.18,.004),.003));
 color+=vec3(.91,.92,1.)*(.059*spec+.06*light(d,7.)+.064*light(h-vec2(.56,.52),16.));
 color+=vec3(1.,.86,.72)*(.14+.25*side)*smoothstep(.981,.999,dot(n,normalize(vec3(.79,-.34,.26))));
 float sweep=exp(-sq(6.3*(h.x-.36*h.y-1.57*cos(time*.55)+rot.x*1.6)));
 color+=vec3(.33,.28,.26)*sweep*(.09+rim*.74);
 color+=vec3(1.,.68,.36)*(.031+.085*flash)*exp(-sq(v.x-.26)-sq(v.y+.24));
 color=mix(vec3(1.,.75,.54),color,mix(open,1.,rim));
 gl_FragColor=vec4(color,coat.a);
}`,hd=Xc+`
void main(){
 vec4 col=texture2D(art,coord);
 if(col.a<.10)discard;
 vec3 n=normalize(N); if(!gl_FrontFacing)n=-n;
 float spot=pow(max(0.,dot(n,normalize(vec3(.36,.11+.17*sin(time),1.)))),36.);
 col.rgb+=spot*vec3(.26,.21,.16);
 col.rgb+=.29*vec3(1.,.94,.75)*exp(-sq((coord.x-.55-.43*sin(time*.64)-rot.x*.7)*26.));
 gl_FragColor=col;
}`,Yv=Xc+`
void main(){
 vec3 c=texture2D(art,coord).rgb;
 float t=time;
 vec2 p=vec2(614.+P.x,720.-P.y);
 vec2 q=p-vec2(838.,670.);
 float bulbs=sin(p.y*.088+t*2.)*.5+.5;
 float warm=light(q,.000043)*bulbs+light(p-vec2(490.,820.),.00008)*(.63+.29*sin(t*3.5));
 c+=vec3(1.,.55,.19)*warm*.21*smoothstep(.52,.96,c.r);
 float flicker=.5+.5*sin(t*4.+p.x*.08);
 c+=vec3(.17,.084,.016)*flicker*smoothstep(.73,1.,c.r-c.b*.3);
 gl_FragColor=vec4(c,1.);
}`,oc="sisi.eve.outbox.v1",Jr=location.protocol==="file:",Kv=new URL("./api/mail",location.href),Fl={to:"\u540C\u5B66",from:"sisi",text:"\u5E73\u5B89\u591C\u5E73\u5B89"},dd=`\u6211\u4E5F\u5E73\u5B89\u5230\u4E86\u3002
\u8C22\u8C22\u4F60\u4E00\u8DEF\u60E6\u8BB0\u7740\u6211\u3002
\u665A\u5B89\uFF0C\u505A\u4E2A\u597D\u68A6\u3002`;Qv=`<svg viewBox="0 0 360 82" fill="none" stroke="currentColor" stroke-linejoin="round"
  stroke-linecap="round" class="eve-hills" aria-hidden="true">
  <path d="M1 68Q40 42 88 56T173 66Q216 55 249 64T359 55M1 78Q40 56 91 62T190 71Q245 45 318 66T359 69"/>
  <path d="M2 59Q42 39 90 51T169 63Q226 35 276 51T359 46" opacity=".48"/>
  <path d="M70 56V43l11-12 11 12v13m-24-12 13-16 14 16M82 30h22l13 14H94m20 0v13m-37-2V45h7v10M73 51h-2m17 0h2"/>
  <path d="M95 30v-7h5v7m-7-7h9M84 32h18m-15 3h18m-15 3h18m-15 3h18m-14 10h5v-5h-5zm9 0h5v-5h-5z"/>
  <path d="M97 21C86 15 111 13 90 4m8 12q15-4 1-12" opacity=".53"/>
  ${[[6,63,.59],[17,61,.88],[34,57,1.2],[48,53,.7],[61,59,.95],[121,59,.8],[133,63,.52],[251,55,.46],[263,58,.77],[282,57,1.08],[297,57,.72],[311,55,.58],[324,54,.9],[342,52,1.12],[357,54,.85]].map(e=>(function(t,i,r){return`<g transform="translate(${t} ${i}) scale(${r})">
    <path d="M0 0V-45M-4-37l4-6 4 6M-6-31l6-9 6 9M-8-27l8-10 8 10M-10-21l10-12 10 12M-11-17l11-11 11 11M-14-10l14-14 14 14M-14-6 0-19 14-6M-11-4 0-13 11-4"/>
    <path d="M-5-30l5-4 8 9M-9-20l9-6 10 9M-12-9l12-6 8 7M-5-10l6 4" opacity=".6"/>
  </g>`})(...e)).join("")}
  <path d="m104 67 42-5m-42 9 42-5m-38-3v11m11-12v10m11-11v10m11-11v10M265 69l33 6m-33-2 33 6m-30-14v11m10-9v11m12-9v10"/>
  <path d="M200 3q0 14 8 14-8 0-8 14 0-14-8-14 8 0 8-14Zm-4 10 8 8m0-8-8 8"/>
  <path d="M180 17v6m-3-3h6m39 7v8m-4-4h8m-57 6v4m-2-2h4m-22-22v5m-2-2h4M47 14v6m-3-3h6m257 2v5m-3-3h6M266 6v6m-3-3h6"/>
</svg>`,fd=`<span class="eve-wax" aria-hidden="true"><svg viewBox="-24 -24 48 48">
  <circle r="21.5" stroke-width=".7" fill="none"/>
  ${Array.from({length:6},(e,t)=>`<path d="M0 0V-17m-5 3 5 5 5-5m-9 7L0-4l4-3" fill="none" transform="rotate(${t*60})"/>`).join("")}
  </svg></span>`,md={apple:[["glass",.48]],lamp:[["glass",.7]],snow:[["beads",.48]],tree:[["shimmer",.32],["beads",.48,.55]],gift:[["letter",.55,0,.16,1.5],["beads",.52,.62]],star:[["glass",.58],["shimmer",.27,.23]],finale:[["shimmer",.33],["glass",.55,1.35]],letter:[["letter",.5]],enter:[["shimmer",.4],["footsteps",.5,1.1,0,2.55]],walk:[["footsteps",.56,0,0,2.55]]},Bl=e=>"./"+e+".mp3",$v="modulepreload",e1={},zl={},t1=function(e,t,i){if(t in e)return e[t];let r=i();if(!r){e[t]=void 0;return}let a=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=a,a},i1=function(e,t,i){let r=Promise.resolve();if(t&&t.length>0){let n,s=document.querySelector("meta[property=csp-nonce]"),o=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));r=(function(l){return Promise.all(l.map(c=>Promise.resolve(c).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))})(t.map(l=>{var c;l=(function(p,f){return new URL(p,f).href})(l,i);let u=(c=l,new URL(c,document.baseURI)),d=u.pathname.endsWith(".css");return t1(e1,u.href,()=>{if(n===void 0){n={all:new Set,styles:new Set};let m=document.getElementsByTagName("link");for(let y=m.length-1;y>=0;y--){let _=m[y];n.all.add(_.href),_.rel==="stylesheet"&&n.styles.add(_.href)}}let p=d?n.styles:n.all,f=d?zl[u.href]:void 0;if(!f&&p.has(u.href))return;let h=document.createElement("link");if(h.rel=d?"stylesheet":$v,d||(h.as="script"),h.crossOrigin="",h.href=u.href,o&&h.setAttribute("nonce",o),f&&delete zl[u.href],f!=null&&f.isConnected?f.replaceWith(h):document.head.appendChild(h),d)return new Promise((m,y)=>{let _=x=>{h.removeEventListener("load",_),h.removeEventListener("error",_),x.type==="error"?(zl[u.href]=h,y(Error(`Unable to preload CSS for ${u}`))):m(x)};h.addEventListener("load",_),h.addEventListener("error",_)})})}).filter(l=>l!==void 0))}function a(n){let s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=n,window.dispatchEvent(s),!s.defaultPrevented)throw n}return r.then(n=>{for(let s of n||[])s.status==="rejected"&&a(s.reason);return e().catch(a)})},r1=(e,t,i)=>i1(e,t,i).then(r=>r==null?void 0:r()),Ve=e=>document.getElementById(e),gd=mc.clamp,_d=mc.lerp,Vs=mc.smoothstep;xr.ticker.lagSmoothing(0);Qt=matchMedia("(prefers-reduced-motion: reduce)").matches,ea={scale:.001,open:0,ribbon:0},lc=1,Tn=0,vd=!1,xd=0,qi=0,xo=0,Yn=0,En=0,Hs=0,qc=0,Mo=0,mf=0,gf=0,Js=0,cc=0,rt="cover",fi=0,en=!1,fr={progress:0,enter:0},Yc=Ve("apple"),Br=Ve("stage"),In=Ve("experience"),_f=new ss,ra=new Sc(-1,1,1,-1,1,9e3);ra.position.z=4200;Kn=new tr,Kc=(function(){let e={time:{value:0},unwind:{value:0}},t=new si(new Ht,new qt({uniforms:e,vertexShader:`
attribute vec3 tangentU;
attribute float turn;
attribute float breadth;
uniform float time;
varying vec2 st;
varying vec3 vN,vT,loc;
void main(){
 st=uv;
 vec3 t=normalize(tangentU);
 float a=turn+.093*sin(uv.x*21.-time*1.24);
 vec3 side=normalize(cross(vec3(0.,0.,1.),t));
 vec3 binormal=cross(t,side);
 vec3 b=side*cos(a)+binormal*sin(a);
 vec3 n=cross(t,b);
 float s=uv.y-.5;
 vec3 p=position+b*s*breadth+n*(.1-s*s)*breadth*.22;
 p.y+=sin(time*1.16-uv.x*23.)*13.*smoothstep(.0,.18,uv.x);
 p.x+=cos(time-uv.x*16.)*7.*sin(uv.x*9.4);
 vN=normalMatrix*(n+b*(s*.47+.07*sin(uv.x*28.)));
 vT=normalMatrix*t;
 loc=p;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,fragmentShader:`
varying vec2 st;
varying vec3 vN,vT,loc;
uniform float time,unwind;
float gauss(float x,float s){return exp(-x*x*s);}
void main(){
 if(st.x>unwind)discard;
 vec3 n=normalize(vN);
 if(!gl_FrontFacing)n=-n;
 vec3 t=normalize(vT);
 float edge=abs(st.y-.5)*2.;
 float u=st.x;
 vec3 h=normalize(vec3(-.51,.6,.98));
 float lambert=max(0.,dot(n,h));
 float sheen=pow(1.-abs(dot(t,h)),4.)*.54;
 float k=dot(n,normalize(vec3(-.41+.07*sin(time),.28,1.)));
 float f=sin(u*57.+.6*sin(u*16.)+.41*sin(time));
 float spec=gauss(1.-k,28.)*.38+gauss(f-.115*st.y,22.)*(.26+.74*lambert);
 float stripe=.5+.5*sin(304.*st.y+6.*sin(u*62.));
 float weft=fract(sin(dot(gl_FragCoord.xy,vec2(34.97,71.58)))*6843.);
 vec3 c=mix(vec3(.255,.004,.046),vec3(.726,.012,.086),lambert*.68+.26*f+.14+sheen*.29);
 c+=vec3(.301,.205,.17)*spec;
 c+=(.026*stripe+.13*(weft-.5))*vec3(1.,.76,.69)*(.39+spec);
 c+=smoothstep(.956,1.,edge)*vec3(.29,.15,.08);
 c*=.81+.19*smoothstep(390.,700.,length(loc.xy));
 gl_FragColor=vec4(c,1.);
}`,side:2}));return t.frustumCulled=!1,{fabric:t,build:function({mobile:i,join:r,ext:a}){let[n,s]=r,o=i?[[n,s,-620,.82,15],[n+25,s-9,-604,1.02,44],[562,-577,-635,1.98,83],[518,-468,-677,2.76,117],[346,-385,-659,3.47,108],[-326,-268,-666,3.82,97],[-524,-183,-633,4.04,107],[-597,-69,-623,4.65,107],[-563,67,-612,5.62,134],[-338,237,-614,6.01,108],[115,307,-659,6.36,74],[-12,388,-635,6.88,83],[-319,435,-506,8.64,91],[-514,478,-390,9.38,95],[-612,594,-305,9.86,116],[-563,706,-199,10.96,120],[-486,863,-100,12.78,134],[-695,1164,-60,13.29,95]]:[[n,s,-640,.05,8],[n+62,s-31,-616,.25,29],[n+136,s-77,-575,.91,76],[-152,-210,-630,1.97,94],[205,-290,-647,2.67,111],[466,-337,-633,3.14,110],[605,-283,-601,3.81,120],[674,-138,-585,4.39,117],[648,15,-574,5.39,120],[416,154,-590,5.98,129],[111,240,-592,6.41,125],[-255,290,-619,6.91,94],[-495,337,-544,7.14,92],[-655,428,-470,8.62,104],[-646,573,-355,9.92,122],[-415,671,-208,11.17,152],[-117,679,-20,12.53,165],[289,656,73,12.95,125],[506,593,145,13.48,119],[a+355,361,283,15.23,146]],l=new oh(o.map(([_,x,g])=>new j(_,-x,g))),c=new oh(o.map(_=>new j(_[3],_[4],0)),!1,"catmullrom"),u=[],d=[],p=[],f=[],h=[],m=[];for(let _=0;_<=388;_++){let x=_/388,g=c.getPoint(x),v=l.getPoint(x),b=l.getTangent(x);for(let M=0;M<=12;M++)if(u.push(...v),d.push(...b),f.push(g.y),h.push(g.x),p.push(x,M/12),_&&M){let R=_*13+M;m.push(R-12-2,R-1,R,R,R-12-1,R-12-2)}}t.geometry.dispose();let y=t.geometry=new Ht;y.setIndex(m);for(let[_,x,g]of[["position",u,3],["tangentU",d,3],["breadth",f,1],["turn",h,1],["uv",p,2]])y.setAttribute(_,new bt(x,g))},update(i,r){e.time.value=i,e.unwind.value=r}}})(),vf=(function(){let e={time:{value:0},turn:{value:0},strength:{value:1}},t=new qt({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`
 varying vec2 p;
 void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 p;
 uniform float time,turn,strength;
 float g(float x){return exp(-x*x);}
 void main(){
   vec2 d=vec2((p.x-29.)/580.,p.y/148.);
   float h=length(d);
   float a=atan(d.y+.001,d.x)+.045*sin(time)+turn*.53;
   float focus=.55+.14*sin(4.*a+.35)+.052*cos(9.*a+h*2.);
   float fold=g((h-focus)*18.)*.35+.26*g((h-focus-.08)*7.);
   float b=g(h*1.31)*.5+fold;
   float stripe=cos(15.*a+h*1.7+3.*sin(5.*a))+.43*cos(31.*a-h*4.);
   float tint=g(h*1.45)*(.42+.21*stripe);
   float shadow=.72*g(p.x/322.)*g((p.y-9.)/44.)+.33*g((p.x+145.)/118.)*g((p.y-24.)/29.);
   float caustic=clamp(.32*stripe+fold,0.,1.)*g(h*1.04);
   vec3 warm=mix(vec3(.94,.174,.061),vec3(1.,.927,.753),caustic);
   vec3 col=mix(warm,vec3(.32,.033,.01),clamp(shadow*.82,0.,1.));
   gl_FragColor=vec4(col,clamp((shadow+.46*b+tint*.48)*.88,0.,.95)*strength);
 }`}),i=new si(new Mc(1920,550),t);return i.position.set(24,-524,-810),i.renderOrder=-5,{pool:i,update(r,a,n){e.turn.value=a,e.time.value=r,e.strength.value=n}}})();_f.add(Kn),Kn.add(Kc.fabric,vf.pool);xf=e=>{Ve("sound").setAttribute("aria-pressed",String(e)),Ve("sound").setAttribute("aria-label",e?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3")},Nr=(function(e){let t=window.AudioContext||window.webkitAudioContext,i=!t||location.protocol==="file:",r=new Map,a=new Set,n=new Map,s,o,l,c,u=!1,d=!1,p=0,f=()=>d&&!document.hidden;function h(g){return r.has(g)||r.set(g,fetch(Bl(g)).then(v=>{if(!v.ok)throw Error(v.statusText);return v.arrayBuffer()}).then(v=>s.decodeAudioData(v)).catch(()=>(r.delete(g),null))),r.get(g)}function m(){f()&&(d=!1,_(),e==null||e(!1))}async function y(){if(u||l)return;u=!0;let g=await h("gloaming");if(u=!1,!g)return m();l=s.createBufferSource(),l.buffer=g,l.loop=!0;let v=s.createGain();v.gain.value=0,v.gain.setTargetAtTime(.55,s.currentTime,.4),l.connect(v).connect(o),l.start()}function _(){if(p++,clearTimeout(c),!f()){for(let g of a)i?g.pause():g.stop(s.currentTime+.14);if(a.clear(),i)return l==null?void 0:l.pause();if(!s)return;o.gain.setTargetAtTime(0,s.currentTime,.025),c=setTimeout(()=>s.suspend().catch(()=>{}),160)}else if(i)l||(l=new Audio(Bl("gloaming"))),l.loop=!0,l.volume=.55,l.play().catch(m);else{s||(s=new t,o=s.createGain(),o.gain.value=0,o.connect(s.destination)),s.resume().catch(m),o.gain.setTargetAtTime(1,s.currentTime,.06),y();for(let g of["glass","shimmer","beads","letter","footsteps"])h(g)}}async function x([g,v,b=0,M=0,R],T,C){if(i){let O=new Audio(Bl(g));O.volume=v,O.currentTime=M;let A=()=>{f()&&p===T&&(a.add(O),O.onended=()=>a.delete(O),O.play().catch(O.onended),R&&setTimeout(()=>{O.pause(),a.delete(O)},R*1e3))};return b?setTimeout(A,b*1e3):A()}let D=await h(g);if(!D||!f()||p!==T)return;let L=b-(performance.now()-C)/1e3;if(L<-.32)return;let z=s.currentTime+Math.max(L,0),k=R||D.duration-M,H=s.createBufferSource();H.buffer=D;let F=s.createGain();F.gain.value=0,F.gain.setValueAtTime(0,z),F.gain.linearRampToValueAtTime(v,z+.008),F.gain.setValueAtTime(v,z+k-.15),F.gain.linearRampToValueAtTime(0,z+k),H.connect(F).connect(o),a.add(H),H.onended=()=>{H.disconnect(),F.disconnect(),a.delete(H)},H.start(z,M,k)}return document.addEventListener("visibilitychange",_),{toggle:function(){d=!d;try{_()}catch{d=!1}return e==null||e(d),d},cue:function(g){if(!f()||!Array.isArray(md[g])||a.size>5)return;let v=performance.now();if(!(v-n.get(g)<(g==="walk"?2350:420))){n.set(g,v);for(let b of md[g])x(b,p,v)}},get enabled(){return d}}})(xf);Ve("sound").onclick=()=>xf(Nr.toggle());Fi=(function({onClose:e,onOpen:t,onSound:i,onUnread:r}={}){var re;let a=document.createElement("dialog");a.className="eve-mail",a.setAttribute("aria-labelledby","eve-mailtitle"),a.innerHTML=`<div class="eve-sheet">
    <div class="eve-sheen"></div>
    <div class="eve-leaf eve-lower" aria-hidden="true"></div>
    <div class="eve-leaf eve-upper" aria-hidden="true">${fd}</div>
    <div class="eve-top">
      <button type="button" class="eve-box"><svg viewBox="0 0 24 20" width="19" height="16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
  <rect x="1" y="3" width="22" height="15" rx="2"/><path d="m2 4 10 8L22 4M2 17l7-7m13 7-7-7"/>
</svg><span></span></button>
      <button type="button" class="eve-x" aria-label="\u6536\u8D77\u4FE1\u7B3A" autofocus>
        <svg width="17" height="17" viewBox="0 0 18 18" fill="none" stroke="currentColor" aria-hidden="true"><path d="m2 2 14 14M16 2 2 16"/></svg>
      </button>
    </div>
    <div class="eve-head">
      <span lang="en">Christmas Eve</span>
      <h2 id="eve-mailtitle" tabindex="-1"></h2>
      <svg class="eve-stamp" viewBox="0 0 132 96" fill="none" stroke="currentColor" aria-hidden="true">
  <g stroke-width="1.2"><circle cx="86" cy="47" r="42"/><circle cx="86" cy="47" r="39"/>
    <path d="M57 38a30 30 0 0 1 58 0M57 56a30 30 0 0 0 58 0M51 38h70M51 56h70"/>
    <path d="M1 41c20-14 29 11 56-2M1 47c20-14 29 11 56-2M1 53c20-14 29 11 56-2M1 59c20-14 29 11 56-2"/>
    <path d="M84 36v-8m-7 7 8-9-6 3 7-9 6 9-5-3 8 9Z"/>
    <path d="m67 32 2 2 2-2-2-2Zm34 0 2 2 2-2-2-2Z"/>
    <path d="m63 62 4 1-2 3m44-4-4 1 2 3M80 31l-6 4M92 31l6 4"/>
  </g>
  <g fill="currentColor" stroke="none" text-anchor="middle">
    <text x="86" y="52" font-size="16" font-family="Display,serif" font-weight="600" letter-spacing="1">12.24</text>
    <text x="86" y="70" font-size="12" font-family="Display,serif" letter-spacing="2.2">SIsi</text>
  </g>
</svg>
    </div>
    <div class="eve-letter"></div>
    <div class="eve-street">${Qv}${fd}</div>
    <div class="eve-buttons"></div>
    <div class="eve-notice" role="status" aria-live="polite"></div>
  </div>`,document.body.append(a);let n=J=>a.querySelector(J),s=n(".eve-letter"),o=n(".eve-buttons"),l=n("h2"),c=n(".eve-box"),u=n(".eve-notice"),d=ks(),p=null,f=null,h=null,m=(re=location.hash.match(/^#eve=([\w.-]+)/))==null?void 0:re[1],y=!1,_=!1,x=!1,g,v,b=0,M="",R=!1,T;function C(){r==null||r(d.some(J=>J.receipt&&!J.read)),c.classList.toggle("eve-new",d.some(J=>J.receipt&&!J.read)),c.querySelector("span").textContent=M==="archive"?"\u5199\u4E00\u5C01\u4FE1":!d.length&&Jr?"\u51ED\u7801\u8BFB\u4FE1":"\u6211\u7684\u4FE1\u7B3A"+(d.length?" \xB7 "+d.length:"")}function D(){d=d.filter(J=>J.expires>Date.now()).slice(0,20);try{localStorage.setItem(oc,JSON.stringify(d))}catch{x=!0}C()}async function L(){if(clearTimeout(v),y||document.hidden)return;let J=d.filter(ee=>!ee.receipt&&!ee.missing);if(J.length){y=!0;try{let{receipts:ee}=await bn({action:"check",letters:J.map(({id:ue,token:ge})=>({id:ue,token:ge}))}),le=!1;J.forEach((ue,ge)=>{var ye;(ye=ee[ge])!=null&&ye.waiting||(ee[ge]?ue.receipt=ee[ge]:ue.missing=!0,le=!0)}),le&&(D(),a.open&&M==="sent"&&(p.receipt||p.missing)?(i==null||i("gift"),W(p)):a.open&&M==="archive"&&U())}catch{a.open&&M==="sent"&&(u.textContent="\u6682\u65F6\u8FDE\u4E0D\u4E0A\u90AE\u5C40\uFF0C\u7A0D\u540E\u4F1A\u81EA\u52A8\u67E5\u6536\u3002")}finally{y=!1,v=setTimeout(L,a.open?6500:24e3)}}}function z(J,ee,le=""){return b++,M=J,C(),l.textContent=ee,u.textContent=le,o.textContent="",s.textContent="",a.scrollTop=0,a.open&&l.focus({preventScroll:!0}),a.classList.toggle("eve-sealed",["sent","manual","delivered","receipt","read"].includes(M)),a.open&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&s.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:320}),b}function k(J,ee,le=!1){let ue=document.createElement("button");return ue.type="button",ue.className=le?"eve-alt":"eve-send",ue.textContent=J,le||ue.insertAdjacentHTML("beforeend",`<svg viewBox="0 0 36 14" width="31" height="13" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
  <path d="M0 7h35m-8-6 8 6-8 6"/>
</svg>`),ue.addEventListener("click",ee),o.append(ue),ue}function H(J){let ee=document.createElement("p");ee.className="eve-explain",ee.textContent=J,s.append(ee)}function F(J,ee=!1){let le=(ue,ge,ye=!1)=>{let V=document.createElement("label");V.className="eve-line eve-"+ue,ye||(V.textContent=ge);let oe=document.createElement(ee?ye?"textarea":"input":"span");ee?(oe.setAttribute("aria-label",ge),oe.name=ue,oe.autocomplete="off",oe.value=J[ue],oe.maxLength=ye?90:12,oe.required=!0,oe.placeholder=ye?"\u5199\u4E0B\u6B64\u523B\u60F3\u8BF4\u7684\u8BDD":ge==="\u81F4"?"\u6536\u4FE1\u4EBA":"\u4F60\u7684\u540D\u5B57",oe.addEventListener("focus",()=>{(oe.value===Fl[ue]||oe.value===dd||ue==="from"&&oe.value===Fl.to)&&oe.select()}),oe.addEventListener("input",()=>{J[ue]=oe.value,ye&&(u.textContent="\u6B63\u6587 "+oe.value.length+" / 90")})):oe.textContent=J[ue],V.append(oe),s.append(V)};le("to","\u81F4"),le("text","\u6B63\u6587",!0),le("from","\u7F72\u540D")}function O(J=!1){let ee=J===!0&&T,le=!0,ue=z("compose",ee?"\u5199\u5C01\u56DE\u4FE1":"\u62A5\u58F0\u5E73\u5B89",le?"\u5C01\u597D\u540E\uFF0C\u628A"+(Jr?"\u4FE1\u7801":"\u94FE\u63A5")+"\u4EB2\u624B\u53D1\u7ED9\u5BF9\u65B9\u3002":ee?"\u8F7B\u89E6\u5B57\u53E5\u53EF\u6539\u5199\u3002\u5BC4\u51FA\u540E\u4E0D\u80FD\u4FEE\u6539\u3002":"\u8F7B\u89E6\u79F0\u547C\u548C\u6B63\u6587\uFF0C\u5199\u4E0B\u4F60\u7684\u5E73\u5B89\u3002"),ge=ee?h||(h={to:T.note.from,from:T.note.to,text:dd}):f||(f={...Fl});F(ge,!0);let ye=k(ee&&!le?"\u5BC4\u56DE\u5E73\u5B89":"\u5C01\u597D\u8FD9\u5C01\u4FE1",async()=>{if(_)return;let V=[...s.querySelectorAll("input,textarea")],oe=V.find(S=>!S.value.trim());if(oe){oe.focus(),u.textContent="\u8BF7\u586B\u597D\u79F0\u547C\u3001\u6B63\u6587\u548C\u7F72\u540D\u3002";return}if(ge.text.trim().split(`
`).length>5){u.textContent="\u8BF7\u628A\u6B63\u6587\u5199\u5728\u4E94\u884C\u4EE5\u5185\u3002";return}let w=Object.keys(ge).reduce((S,I)=>(S[I]=ge[I].trim(),S),{});_=!0,c.disabled=ye.disabled=!0,V.forEach(S=>S.readOnly=!0),u.textContent=ee?"\u6B63\u5728\u5BC4\u56DE\u5E73\u5B89\u2026":"\u6B63\u5728\u5C01\u597D\u4FE1\u7B3A\u2026";try{if(le||!ee&&!await bn())g=Zv(w,ee),ue===b&&Z(w,g,ee);else if(ee)await bn({action:"respond",id:T.id,note:w}),T.answered=!0,ue===b&&(z("delivered","\u56DE\u4FE1\u5DF2\u9001\u8FBE","\u5BF9\u65B9\u518D\u6253\u5F00\u4FE1\u7B3A\uFF0C\u5C31\u80FD\u8BFB\u5230\u8FD9\u58F0\u5E73\u5B89\u3002"),F(w),k("\u6536\u8D77\u4FE1\u7B3A",te));else{let S=await bn({action:"create",note:w});if(!S.id||!S.token)throw Error();let I={...S,note:w};x||(d=ks()),d.unshift(I),D(),ue===b&&W(I),L()}ee?h=null:f=null,i==null||i("lamp")}catch(S){ue===b&&(u.textContent=pd(S),S.status===409&&(T.answered=!0,q()))}finally{_=!1,c.disabled=ye.disabled=!1,V.forEach(S=>S.readOnly=!1)}});ee&&A("\u91CD\u8BFB\u6765\u4FE1",q)}function A(J,ee){return k(J,()=>{_||ee()},!0)}function B(J,ee=!1){let le=(function(ge){if(Jr)return`SIsi \xB7 \u5E73\u5B89\u591C
`+(ge.startsWith("r.")?"\u56DE\u4FE1\u7801":"\u6765\u4FE1\u7801")+`\uFF0C\u5728\u4FE1\u7B3A\u91CC\u70B9\u300C\u51ED\u7801\u8BFB\u4FE1\u300D
#eve=`+ge;let ye=new URL(location.href);return ye.search="",ye.hash="eve="+ge,ye.href})(J),ue=k(Jr?"\u590D\u5236\u4FE1\u7801":ee?"\u590D\u5236\u56DE\u4FE1\u94FE\u63A5":"\u590D\u5236\u6765\u4FE1\u94FE\u63A5",async()=>{let ge=!1;try{await navigator.clipboard.writeText(le),ge=!0}catch{let ye=document.createElement("textarea");ye.className="eve-copy",ye.readOnly=!0,ye.value=le,ye.setAttribute("aria-label","\u5206\u4EAB\u5185\u5BB9"),o.append(ye),ye.focus(),ye.select();try{ge=document.execCommand("copy")}catch{}if(ge)ye.remove();else{u.textContent="\u957F\u6309\u4E0A\u65B9\u6587\u5B57\u590D\u5236\u7ED9\u5BF9\u65B9\u3002",ue.hidden=!0;return}}ge&&(u.textContent="\u5DF2\u590D\u5236\uFF0C\u7C98\u8D34\u5230\u804A\u5929\u91CC\u53D1\u7ED9\u5BF9\u65B9\u5427\u3002",i==null||i("lamp"))});if(navigator.share){let ge="\u4ECA\u591C\uFF0C\u5E73\u5B89\u62B5\u8FBE",ye=Jr?{title:ge,text:le}:{title:ge,url:le};k("\u5206\u4EAB",async()=>{try{await navigator.share(ye)}catch(V){V.name!=="AbortError"&&(u.textContent="\u8BF7\u590D\u5236\u540E\u5206\u4EAB\u7ED9\u5BF9\u65B9\u3002")}},!0)}}function Z(J,ee,le){z("manual",le?"\u56DE\u4FE1\u5DF2\u5C01\u597D":"\u4FE1\u5DF2\u5C01\u597D",Jr?"\u8BF7\u5BF9\u65B9\u5728\u672C\u5730\u7248\u300C\u51ED\u7801\u8BFB\u4FE1\u300D\u91CC\u7C98\u8D34\u4FE1\u7801\u3002":le?"\u8BF7\u4EB2\u624B\u53D1\u9001\u56DE\u4FE1\u94FE\u63A5\uFF0C\u4FE1\u4EF6\u5185\u5BB9\u5305\u542B\u5728\u94FE\u63A5\u4E2D\u3002":"\u628A\u8FD9\u5C01\u4FE1\u7684\u94FE\u63A5\u53D1\u7ED9\u5BF9\u65B9\uFF0C\u5BF9\u65B9\u4E5F\u53EF\u4EE5\u5199\u597D\u56DE\u4FE1\u518D\u5206\u4EAB\u7ED9\u4F60\u3002"),F(J),B(ee,le)}function W(J,ee=!1){p=J,J.missing||J.expires<=Date.now()?(z("lost","\u4FE1\u7B3A\u5DF2\u8FC7\u671F"),H(`\u90AE\u5C40\u53EA\u66FF\u4F60\u4FDD\u5B58\u4E09\u5341\u5929\u3002
\u518D\u5199\u5C01\u4FE1\uFF0C\u95EE\u95EE\u8FD1\u51B5\u5427\u3002`),k("\u518D\u5199\u4E00\u5C01",O)):J.receipt?(z("receipt",ee?"\u90A3\u4E00\u665A\u7684\u4FE1":"\u6536\u5230\u5E73\u5B89",new Date(ee?J.created:J.receipt.date).toLocaleString("zh-CN",{hour12:!1})),F(ee?J.note:J.receipt.note),k("\u518D\u5199\u4E00\u5C01",O),A(ee?"\u8BFB\u56DE\u4FE1":"\u8BFB\u539F\u4FE1",()=>W(J,!ee)),J.read=!0,D()):(z("sent","\u4FE1\u5DF2\u5C01\u597D",x?"\u8BF7\u4FDD\u7559\u672C\u9875\uFF0C\u7B49\u5BF9\u65B9\u56DE\u4FE1\u3002":"\u53EA\u53D1\u7ED9\u6536\u4FE1\u4EBA\uFF0C30 \u5929\u5185\u56DE\u5230\u6B64\u6D4F\u89C8\u5668\u67E5\u6536\u56DE\u4FE1\u3002"),F(J.note),B(J.id))}function U(){if(!d.length&&Jr)return(function(){z("import","\u51ED\u7801\u8BFB\u4FE1","\u7C98\u8D34\u5BF9\u65B9\u53D1\u6765\u7684\u4FE1\u7801\uFF0C\u6216\u5B8C\u6574\u7684\u5206\u4EAB\u6587\u5B57\u3002");let ee=document.createElement("textarea");ee.setAttribute("aria-label","\u4FE1\u7801"),ee.placeholder="\u5728\u8FD9\u91CC\u7C98\u8D34",ee.className="eve-code",s.append(ee),k("\u62C6\u5F00\u6765\u4FE1",()=>{let le=ee.value.match(/#eve=([mr]\.[\w-]+)/);le?(m=le[1],h=null,Y()):u.textContent="\u6CA1\u6709\u8BA4\u51FA\u4FE1\u7801\uFF0C\u8BF7\u590D\u5236\u5B8C\u6574\u3002"}),A("\u5199\u4E00\u5C01\u4FE1",O)})();z("archive","\u6211\u7684\u4FE1\u7B3A","\u6B64\u6D4F\u89C8\u5668\u4FDD\u7559\u6700\u8FD1 20 \u5C01\uFF0C30 \u5929\u5185\u6709\u6548\u3002");let J=document.createElement("div");J.className="eve-list",s.append(J),d.length||H(`\u8FD8\u6CA1\u6709\u5BC4\u51FA\u7684\u4FE1\u3002
\u7ED9\u7275\u6302\u4F60\u7684\u4EBA\uFF0C\u62A5\u58F0\u5E73\u5B89\u5427\u3002`);for(let ee of d){let le=document.createElement("button");le.type="button",le.textContent="\u81F4 "+ee.note.to;let ue=document.createElement("span");ue.textContent=ee.missing?"\u5DF2\u8FC7\u671F":ee.receipt?ee.read?"\u770B\u56DE\u4FE1":"\u65B0\u56DE\u4FE1":"\u7B49\u5019\u56DE\u4FE1",le.append(ue),le.onclick=()=>W(ee),J.append(le)}k("\u5199\u4E00\u5C01\u4FE1",O),m&&A("\u6765\u4FE1",Y)}function q(){let{note:J,answered:ee,isReply:le,manual:ue}=T;z("read",le?"\u6536\u5230\u5E73\u5B89":"\u89C1\u5B57\u5982\u6664",le?"\u8FD9\u662F\u4E00\u5C01\u5BF9\u65B9\u4EB2\u624B\u5206\u4EAB\u7684\u56DE\u4FE1\u3002":ee?"\u8FD9\u5C01\u4FE1\u5DF2\u7ECF\u56DE\u8FC7\u4E86\u3002":ue?"\u5199\u597D\u4EE5\u540E\uFF0C\u8BF7\u4EB2\u624B\u628A\u56DE\u4FE1\u5206\u4EAB\u7ED9\u5BF9\u65B9\u3002":"\u56DE\u4FE1\u4F1A\u9001\u5230\u5199\u4FE1\u4EBA\u7684\u4FE1\u7B3A\u91CC\u3002"),F(J),le||ee?k("\u5199\u4E00\u5C01\u65B0\u4FE1",O):k("\u6211\u4E5F\u5E73\u5B89\uFF0C\u56DE\u5C01\u4FE1",()=>O(!0))}async function Y(){let J=z("opening","\u62C6\u5F00\u6765\u4FE1");H("\u6B63\u5728\u6253\u5F00\u4FE1\u5C01\u2026");try{let ee=/^[mr]\./.test(m)?Jv(m):{...await bn({action:"open",id:m}),id:m};if(J!==b)return;if(!ee.note)throw Error();T=ee,q()}catch(ee){if(J!==b)return;z("error","\u672A\u80FD\u62C6\u4FE1"),H(/^[mr]\./.test(m)?"\u8BF7\u68C0\u67E5\u5206\u4EAB\u7684\u5185\u5BB9\u662F\u5426\u5B8C\u6574\u3002":pd(ee)),k("\u518D\u8BD5\u4E00\u6B21",Y),A("\u5199\u4E00\u5C01\u4FE1",O)}}function Q(J){a.open||R||(t==null||t(),x||(d=ks()),m&&J!=="finale"?Y():d.length&&J!=="finale"?W(d.find(ee=>ee.receipt&&!ee.read)||d[0]):O(),a.showModal(),l.focus({preventScroll:!0}),i==null||i("letter"),L())}function te(){if(!a.open||R)return;R=!0;let J=()=>{b++,a.close(),R=!1,e==null||e()};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return J();n(".eve-sheet").animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(36px) scale(.94)"}],{duration:260,easing:"ease-in",fill:"none"}).onfinish=J}return n(".eve-x").onclick=te,c.onclick=()=>M==="archive"?O():U(),a.addEventListener("cancel",J=>{J.preventDefault(),te()}),a.addEventListener("click",J=>{J.target===a&&te()}),a.addEventListener("keydown",J=>J.stopPropagation()),window.addEventListener("hashchange",()=>{var J;m=(J=location.hash.match(/^#eve=([\w.-]+)/))==null?void 0:J[1],h=null,m&&(a.open?Y():Q())}),document.addEventListener("visibilitychange",L),window.addEventListener("storage",J=>{if(J.key!==oc||x)return;let ee=ks();if(d=ee,C(),a.open&&M==="archive"&&U(),a.open&&M==="sent"){let le=ee.find(ue=>ue.id===p.id);le!=null&&le.receipt&&W(le)}L()}),C(),L(),{open:Q,close:te,get isOpen(){return a.open},get hasInvite(){return!!m}}})({onClose(){cc=performance.now(),rt==="town"&&fi===4&&Zc()},onSound:e=>Nr.cue(e),onUnread:e=>Ve("mail").classList.toggle("unread",e)});Ve("mail").onclick=()=>Fi.open(),Ve("mark").onclick=e=>{e.preventDefault(),rt==="cover"?(ts(1.45),xr.fromTo("#mark",{opacity:.24},{opacity:1,duration:.75})):dc()};yo=document.createElement("canvas");yo.width=yo.height=280;Gi=yo.getContext("2d"),Ua=Gi&&Gi.createImageData(280,280);if(Gi){for(let e=0;e<Ua.data.length;e+=4){let t=Ua.data[e+1]=Math.floor(123+130*Math.random());Ua.data[e]=t+8,Ua.data[e+2]=t-12,Ua.data[e+3]=Math.round(Math.random()*113)}Gi.putImageData(Ua,0,0);for(let e=0;e<580;e++){let t=280*Math.random(),i=280*Math.random(),r=Math.random()*6.28,a=2+10*Math.random();Gi.beginPath(),Gi.moveTo(t,i),Gi.lineTo(t+a*Math.cos(r),i+a*Math.sin(r)),Gi.lineWidth=Math.random(),Gi.strokeStyle="rgba(151,90,25,.16)",Gi.stroke()}Ve("paper").style.setProperty("--grain","url("+yo.toDataURL()+")")}Qr=null,kl=null,hc=!1,Et=null;try{Qr=Br.getContext("webgl2",{alpha:!0,antialias:!1,powerPreference:"high-performance",premultipliedAlpha:!0}),kl=Qr==null?void 0:Qr.getExtension("WEBGL_debug_renderer_info"),hc=kl&&/(swiftshader|llvmpipe)/i.test(Qr.getParameter(kl.UNMASKED_RENDERER_WEBGL)),Et=Qr?new b_({canvas:Br,context:Qr,alpha:!0,antialias:!1,premultipliedAlpha:!0}):null,Et==null||Et.setClearColor(0,0)}catch(e){console.warn("SIsi WebGL unavailable",e),Et=null}za=(e,t,i,r,a)=>Object.assign(e.style,{left:t+"px",top:i+"px",...r?{width:r+"px"}:{},...a?{height:a+"px"}:{}});So(),window.addEventListener("resize",So);mr=(function(e,t){let i=document.querySelector("#pen"),r=jv.map(([s,o])=>{let l=document.createElementNS("http://www.w3.org/2000/svg","path");return Object.entries({d:o,fill:"none",stroke:"white","stroke-width":s,"stroke-linecap":"round","stroke-linejoin":"round"}).forEach(([c,u])=>l.setAttribute(c,u)),i.append(l),l}),a=()=>{document.querySelector(".title-art image").removeAttribute("mask"),t.open=1,t.ribbon=1,t.scale=1};if(e){a();return}let n=xr.timeline({paused:!0,onComplete:a});return n.from(".salute",{y:18,opacity:0,ease:"power2.out",duration:.76}).fromTo(r,{drawSVG:"0%"},{drawSVG:"100%",stagger:.048,duration:.29,ease:"sine.inOut"},.08).from(".lustre",{opacity:0,duration:.3},1.37).to(t,{scale:1,duration:1.15,ease:"power3.out"},.64).to(t,{ribbon:1,duration:1.13,ease:"power1.inOut"},1.19).to(t,{open:1,duration:.93,ease:"power2.out"},1.01).from("#glints,#date",{opacity:0,duration:.74},1.12).from("#invitation",{opacity:0,marginTop:12,duration:.71,ease:"power3.out"},1.42),n})(Qt,ea);for(let e of[Br,Yc])e.addEventListener("pointerdown",a1),e.addEventListener("pointerup",bd),e.addEventListener("pointercancel",bd),e.oncontextmenu=t=>t.preventDefault();window.addEventListener("pointermove",function(e){if(!vt||e.pointerId!==vt.id){!vt&&e.pointerType==="mouse"&&!Qt&&(mf=(e.clientX/gi-.5)*.098,gf=(e.clientY/_i-.5)*.065);return}let t=e.clientX-vt.x,i=e.clientY-vt.y;Math.hypot(t,i)>6&&(vt.drag=!0),vt.drag&&(Mo=gd(t/gi*1.29,-.36,.36),qc=gd(i/_i*.74,-.16,.16),(Math.abs(t)>gi*.13||Math.abs(i)>_i*.08)&&(qi=Math.max(.48,qi)),rt==="town"&&Kt.shake(.025))}),Yc.onclick=e=>{e.detail||bo()},Ve("enter").onclick=bo;Zn=[["lamp",0,"\u96EA\u843D\u5F97\u5F88\u8F7B\uFF0C\u8DEF\u8FD8\u770B\u5F97\u6E05\u5417\uFF1F","\u70B9\u4EAE\u8DEF\u706F","\u4E00\u76CF\u706F\uFF0C\u7167\u4EAE\u524D\u9762\u7684\u811A\u5370\u3002"],["snow",.3,"\u542C\uFF0C\u96EA\u91CC\u85CF\u7740\u4E00\u53E5\u8BDD\u3002","\u63A5\u4F4F\u96EA\u82B1","\u201C\u6162\u6162\u8D70\uFF0C\u6211\u7B49\u4F60\u3002\u201D"],["tree",.56,"\u628A\u661F\u5149\u6302\u4E0A\u6811\u68A2\u5427\u3002","\u88C5\u70B9\u5723\u8BDE\u6811","\u8FD9\u662F\u6211\u4EEC\u7EA6\u597D\u89C1\u9762\u7684\u5730\u65B9\u3002"],["gift",.78,"\u95E8\u524D\uFF0C\u6709\u4E00\u4EFD\u5199\u7740\u4F60\u540D\u5B57\u7684\u793C\u7269\u3002","\u62C6\u5F00\u793C\u7269","\u91CC\u9762\u88C5\u7740\uFF0C\u5BB6\u91CC\u90A3\u76CF\u706F\u7684\u5149\u3002"],["finale",1,"\u4ECA\u591C\uFF0C\u4F60\u4E5F\u5E73\u5B89\u62B5\u8FBE\u4E86\u5417\uFF1F","\u5199\u4E00\u5C01\u5E73\u5B89\u4FE1",""]];Ve("point").onclick=Qs,Ve("act").onclick=Qs,Ve("back").onclick=dc,document.addEventListener("keydown",e=>{Fi.isOpen||(e.key==="Escape"&&rt!=="cover"&&dc(),["ArrowLeft","ArrowRight"].includes(e.key)&&(Yn=e.key==="ArrowLeft"?-.59:.59,ts(.55)),e.key==="Enter"&&document.activeElement===document.body&&(rt==="cover"?bo():rt==="town"&&Qs()))}),Et&&(async function(e){let[t,i]=await Promise.all([new _g().loadAsync("./crystal.webp"),fetch("./pomme.bin").then(g=>g.arrayBuffer())]),[r,a,n,s]=(function(g){let v=0;return["Crystal","Gold","Jade","Village"].map((b,M)=>{let[R,T]=new Uint32Array(g,v,2),C=new Ht,D=Float32Array.from(new Int16Array(g,v+8,R*3),z=>z/16);C.setAttribute("position",new bi(D,3)),v+=8+R*6,C.setIndex(new bi(new Uint16Array(g,v,T*3),1)),C.computeVertexNormals();let L=new Float32Array(R);if(!M)for(let z=0;z<R;z++)L[z]=Math.cos((Math.floor(z%(R/2)/(R/130))-32)*Math.PI/64);return C.setAttribute("radius",new bi(L,1)),v+=T*6,C})})(i),o=new tr,l=new ss,c=new Sc(-614,640,720,-534,1,3600);c.position.z=1500;let u=Math.min(1100,Math.max(448,Math.round(Math.min(innerWidth,innerHeight)*devicePixelRatio*.94))),d=new Oi(u,u),p={art:{value:t},interior:{value:d.texture},time:{value:0},open:{value:0},rot:{value:new Ke},flash:{value:0},ratio:{value:u/1254},snow:{value:0},drive:{value:0}};function f(g,v,b=2){return new si(g,new qt({vertexShader:`
varying vec3 P,N;
varying vec2 coord;
attribute float radius;
varying float r;
void main(){
  P=position;
  r=radius;
  coord=vec2(position.x+614.,position.y+534.)/1254.;
  N=normalMatrix*normal;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,fragmentShader:v,side:b,uniforms:p,transparent:!1}))}let h=f(n,hd),m=f(a,hd);m.position.z=43;let y=f(r,qv,0);o.add(y,m,h);let _=f(s,Yv);function x(g,v=!1){let b=[],M=[];for(let C=0;C<g;C++)v?b.push(-230+4*Math.sin(C),98,185):b.push(Math.random()*1030-515,0,245+120*Math.random()),M.push(Math.random(),Math.random(),Math.random(),v?C/g:.34+Math.random()*.74);let R=new Ht;R.setAttribute("position",new bt(b,3)),R.setAttribute("seed",new bt(M,4));let T=new Zo(R,new qt({uniforms:p,vertexShader:v?`
attribute vec4 seed;
uniform float time,ratio;
varying float a;
void main(){
 float t=fract(time*.168+seed.w);
 vec3 p=position;
 p.y+=165.*t;
 p.x+=t*(18.+sin(time*1.4+seed.x)*10.)+t*t*45.+t*11.*sin(t*10.);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=(12.+t*66.)*ratio;
 a=.115*(1.-smoothstep(.15,.98,t));
}`:`
attribute vec4 seed;
uniform float time,snow,drive,ratio;
varying float a;
void main(){
 float q=fract(seed.z+time*seed.w*.094+drive*(seed.y-.5));
 vec3 p=position;
 p.y=427.-840.*q;
 p.x+=sin(q*6.28+seed.x*93.+time*.24)*26.+snow*(seed.x-.5)*220.;
 p.z+=snow*(1.-q)*80.;
 a=(.45+.42*sin(seed.x*24.+time*.9))*smoothstep(0.,.12,q)*(1.-smoothstep(.72,1.,q));
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 gl_PointSize=ratio*(2.8+seed.x*5.+snow*4.+9.*smoothstep(.925,1.,seed.y));
}`,fragmentShader:`
varying float a;
void main(){
 float d=length(gl_PointCoord-.5);
 float f=(1.-smoothstep(.02,.49,d))*a;
 gl_FragColor=vec4(1.,.96,.89,f);
}`,transparent:!0,depthWrite:!1}));T.frustumCulled=!1,l.add(T)}return l.add(_),x(34,!0),x(470),{model:o,update({time:g,dt:v,pitch:b,yaw:M,snow:R,opening:T,glint:C}){p.time.value=g,p.rot.value.set(M,b),p.open.value=T,p.snow.value=R,p.drive.value+=R*v*1.28,p.flash.value=C,o.rotation.set(b,M,-M*.1),h.rotation.z=Math.sin(g*.8)*.005,l.rotation.set(b*.92,M*.91,0),e.setRenderTarget(d),e.render(l,c),e.setRenderTarget(null)}}})(Et).then(e=>{Et&&(Ba=e,Kn.add(e.model),bf(),requestAnimationFrame(yf),Qt||setTimeout(()=>{rt==="cover"&&Mf().catch(console.error)},3200))}).catch(e=>{console.error(e),Eo()});To=!1;Et?Sf=setTimeout(()=>{To||Eo()},15e3):Eo()});yu();})();
