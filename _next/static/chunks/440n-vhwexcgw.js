(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,79658,a=>{"use strict";var b=a.i(32009),c=a.i(60599),d=a.i(68179),e=a.i(86715);let f=`
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vNorth;
  void main() {
    vUv = uv;
    vNormal = mat3(modelMatrix) * normal;
    vNorth = mat3(modelMatrix) * vec3(0.0, 1.0, 0.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,g=`
  uniform sampler2D day;
  uniform sampler2D night;
  uniform sampler2D surface;
  uniform vec3 sun;
  uniform float drift;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vNorth;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 east = normalize(cross(vNorth, n));
    vec3 north = cross(n, east);
    float level = dot(n, sun);
    float lit = smoothstep(-0.1, 0.3, level);

    // Mountains catch the light
    vec2 e = vec2(1.0 / 2048.0, 1.0 / 1024.0);
    vec3 here = texture2D(surface, vUv).rgb;
    float rise = texture2D(surface, vUv + vec2(e.x, 0.0)).r - here.r;
    float climb = texture2D(surface, vUv + vec2(0.0, e.y)).r - here.r;
    vec3 bumped = normalize(n - (east * rise + north * climb) * 2.2);

    vec3 land = texture2D(day, vUv).rgb;
    float water = 1.0 - smoothstep(0.25, 0.6, here.g);
    float shadow = smoothstep(0.35, 0.9, texture2D(surface, vUv + vec2(drift + 0.0025, 0.002)).b);
    float cloud = smoothstep(0.2, 0.95, texture2D(surface, vUv + vec2(drift, 0.0)).b);

    float sunlight = max(dot(bumped, sun), 0.0);
    vec3 color = land * (sunlight * 1.45 + 0.015) * (1.0 - shadow * 0.45);
    vec3 halfway = normalize(sun + vec3(0.0, 0.0, 1.0));
    color += vec3(1.0, 0.92, 0.78) * water * pow(max(dot(n, halfway), 0.0), 60.0) * 0.55 * lit;
    color = mix(color, vec3(0.95, 0.98, 1.0) * (max(level, 0.0) * 1.15 + 0.01), cloud * 0.88);
    vec3 cities = texture2D(night, vUv).rgb;
    color += cities * vec3(1.5, 1.1, 0.7) * (1.0 - lit) * (1.0 - cloud * 0.7);

    // Air gets thicker towards the edge
    float rim = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.6);
    color = mix(color, vec3(0.1, 0.5, 1.0) * (lit * 0.95 + 0.03), clamp(rim * 0.85, 0.0, 1.0));
    color += vec3(0.12, 0.75, 0.95) * pow(rim, 2.4) * lit;
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }`,h=`
  varying vec2 p;
  void main() {
    p = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`,i=`
  uniform vec3 sun;
  varying vec2 p;
  void main() {
    float d = length(p);
    float out_ = max(d - 1.0, 0.0);
    float lit = smoothstep(-0.25, 0.75, dot(vec3(p / d, 0.0), sun));
    vec3 color = vec3(0.2, 0.85, 1.0) * exp(-out_ * 55.0) * 0.9 + vec3(0.03, 0.22, 0.85) * exp(-out_ * 17.0) * 0.36;
    gl_FragColor = vec4(color * lit * smoothstep(1.55, 1.2, d), 1.0);
    #include <colorspace_fragment>
  }`;class j extends d.f{camera=new b.Sc(-1,1,1,-1,1,5e3);sun=new b.cE(0,.8,.6).normalize();tilt=new b.C9;stars=new b.C9;globe;air;radius=1;turn={y:b.rA.degToRad(-168),x:-.64,vy:0,vx:0};from=null;aim={x:0,y:0};lean={x:0,y:0};static async create(a,b){let c=new j(a,b);try{await c.load()}catch(a){throw c.dispose(),a}return b.aborted?(c.dispose(),null):(c.begin(),c)}constructor(a,b){super(a,{signal:b,alpha:!1,watch:a,moving:!0}),this.renderer.setClearColor("#000"),this.camera.position.z=2500}async load(){let a=await async function(a){let d=c.f.earthMap,e=async(e,f)=>{let g,h=await fetch("https://cdn.jsdelivr.net/gh/mrdoob/three.js@r170/examples/textures/planets/"+e,{mode:"cors"});if(!h.ok)throw Error(`${e}: ${h.status}`);let i=await h.blob();if(c.f.decodeOnCanvas){let a=await createImageBitmap(i),c=document.createElement("canvas");c.width=d,c.height=d/2;let e=c.getContext("2d");e.imageSmoothingQuality="high",e.drawImage(a,0,0,c.width,c.height),a.close(),g=new b.Nk(c)}else{let a=await createImageBitmap(i,{imageOrientation:"flipY"});(g=new b.Sj(a)).flipY=!1}return f&&(g.colorSpace=b.nj),g.wrapS=b.FP,g.anisotropy=Math.min(8,a.capabilities.getMaxAnisotropy()),g.needsUpdate=!0,g},[f,g,h]=await Promise.all([e("earth_day_4096.jpg",!0),e("earth_night_4096.jpg",!0),e("earth_bump_roughness_clouds_4096.jpg",!1)]);return{day:f,night:g,surface:h}}(this.renderer);this.onDispose(()=>Object.values(a).forEach(a=>a.dispose())),Object.values(a).forEach(a=>this.renderer.initTexture(a));let{sun:d}=this;this.globe=new b.kE(new b.Gu(1,160,96),new b.Zg({uniforms:{day:{value:a.day},night:{value:a.night},surface:{value:a.surface},sun:{value:d},drift:{value:0}},vertexShader:f,fragmentShader:g})),this.tilt.add(this.globe),this.air=new b.kE(new b.CQ(3.2,3.2),new b.Zg({uniforms:{sun:{value:d}},vertexShader:h,fragmentShader:i,blending:b.tq,depthWrite:!1,transparent:!0})),this.scene.add(this.tilt,this.air,this.makeStars()),this.wire(),await this.warm()}makeStars(){for(let[a,c,d]of[[280,.8,"#8fa3b8"],[70,1.2,"#c9d8e6"],[14,1.7,"#ffffff"]]){let e=new Float32Array(3*a).map((a,b)=>b%3==2?-2e3:Math.random()-.5),f=new b.ld().setAttribute("position",new b.f5(e,3)),g=new b.sy(f,new b.Nj({size:c,color:d,sizeAttenuation:!1,depthWrite:!1}));g.frustumCulled=!1,this.stars.add(g)}return this.stars}wire(){let{host:a,turn:b}=this,c=(b,c)=>a.addEventListener(b,c,{signal:this.signal});c("pointerdown",c=>{c.button||(this.from={x:c.clientX,y:c.clientY,t:c.timeStamp},b.vx=b.vy=0,a.setPointerCapture(c.pointerId),a.classList.add("is-held"))}),c("pointermove",a=>{let c=this.from;if(!c)return;let d=Math.max(.008,(a.timeStamp-c.t)/1e3),f=(a.clientX-c.x)/this.radius,g=(a.clientY-c.y)/this.radius;b.y+=f,b.x=(0,e.O)(b.x+g,-1.35,.5),b.vy=(0,e.O)(f/d,-3,3),b.vx=(0,e.O)(g/d,-2,2),this.from={x:a.clientX,y:a.clientY,t:a.timeStamp}});let d=c=>{this.from&&((e.E||c.timeStamp-this.from.t>80)&&(b.vx=b.vy=0),this.from=null,a.classList.remove("is-held"))};c("pointerup",d),c("pointercancel",d),this.listen(window,"pointermove",a=>{"mouse"!==a.pointerType||e.E||(this.aim.x=a.clientX/innerWidth*2-1,this.aim.y=1-a.clientY/innerHeight*2)})}resized(a,b){let c=this.radius=(0,e.O)(.44*a,320,860);Object.assign(this.camera,{left:-a/2,right:a/2,top:b/2,bottom:-b/2}),this.camera.updateProjectionMatrix(),this.tilt.position.set(0,b/2-130-c,0),this.tilt.scale.setScalar(c),this.air.position.set(0,this.tilt.position.y,-c-10),this.air.scale.setScalar(c),this.stars.scale.set(a,b,1)}frame(a,b){let{turn:c,lean:d,aim:f}=this;if(!this.from){c.y+=(c.vy+.028*!e.E)*a,c.x=(0,e.O)(c.x+c.vx*a,-1.35,.5);let b=Math.exp(-(2.2*a));c.vy*=b,c.vx*=b}let g=(0,e.G)(3,a);d.x+=(f.x-d.x)*g,d.y+=(f.y-d.y)*g,this.sun.set(.75*d.x,.78+.15*d.y,.5).normalize(),this.tilt.rotation.x=c.x,this.globe.rotation.y=c.y,e.E||(this.globe.material.uniforms.drift.value=.0012*b%1),this.stars.position.set(-10*d.x,-6*d.y,0)}}a.s(["Earth",0,j])}]);