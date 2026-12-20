(()=>{var yh=0,Nc=1,_h=2;var Fc=1,La=2,Qn=3,hi=0,Zt=1,ft=2,di=0,ki=1,ei=2,Bc=3,zc=4,Mh=5,wi=100,bh=101,Sh=102,wh=103,Th=104,Ah=200,Eh=201,Ch=202,Rh=203,ra=204,sa=205,Ih=206,Ph=207,Lh=208,Dh=209,Uh=210,Nh=211,Fh=212,Bh=213,zh=214,Da=0,Ua=1,Na=2,Vi=3,Fa=4,Ba=5,za=6,Oa=7,oo=0,Oh=1,kh=2,pi=0,Vh=1,Gh=2,Hh=3,Wh=4,Xh=5,qh=6,Yh=7,bc="attached",Zh="detached",Oc=300,Zi=301,Ji=302,ka=303,Va=304,ao=306,Rr=1e3,jn=1001,oa=1002,an=1003,Jh=1004;var lo=1005;var Nn=1006,Ga=1007;var ti=1008;var Vn=1009,kc=1010,Vc=1011,qr=1012,Ha=1013,Pi=1014,wn=1015,Yr=1016,Wa=1017,Xa=1018,Zr=1020,Gc=35902,Hc=35899,Wc=1021,Xc=1022,pn=1023,Ir=1026,Jr=1027,qa=1028,Ya=1029,qc=1030,Za=1031;var Ja=1033,co=33776,uo=33777,ho=33778,fo=33779,$a=35840,Ka=35841,ja=35842,Qa=35843,el=36196,tl=37492,nl=37496,il=37808,rl=37809,sl=37810,ol=37811,al=37812,ll=37813,cl=37814,ul=37815,hl=37816,fl=37817,dl=37818,pl=37819,ml=37820,gl=37821,xl=36492,vl=36494,yl=36495,_l=36283,Ml=36284,bl=36285,Sl=36286;var Ss=2300,aa=2301,na=2302,Sc=2400,wc=2401,Tc=2402;var $h=3200,Kh=3201;var wl=0,jh=1,mn="",xt="srgb",Gi="srgb-linear",ws="linear",Tt="srgb";var Oi=7680;var Ac=519,Qh=512,ef=513,tf=514,Yc=515,nf=516,rf=517,sf=518,of=519,la=35044;var Zc="300 es",Dn=2e3,Ts=2001;var fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,ys=Math.PI/180,Pr=180/Math.PI;function Un(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function Jc(i,e){return(i%e+e)%e}function Od(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function kd(i,e,t){return i!==e?(t-i)/(e-i):0}function _s(i,e,t){return(1-t)*i+t*e}function Vd(i,e,t,n){return _s(i,e,1-Math.exp(-t*n))}function Gd(i,e=1){return e-Math.abs(Jc(i,e*2)-e)}function Hd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Xd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function qd(i,e){return i+Math.random()*(e-i)}function Yd(i){return i*(.5-Math.random())}function Zd(i){i!==void 0&&(Du=i);let e=Du+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jd(i){return i*ys}function $d(i){return i*Pr}function Kd(i){return(i&i-1)===0&&i!==0}function jd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Qd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ep(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var zt={DEG2RAD:ys,RAD2DEG:Pr,generateUUID:Un,clamp:it,euclideanModulo:Jc,mapLinear:Od,inverseLerp:kd,lerp:_s,damp:Vd,pingpong:Gd,smoothstep:Hd,smootherstep:Wd,randInt:Xd,randFloat:qd,randFloatSpread:Yd,seededRandom:Zd,degToRad:Jd,radToDeg:$d,isPowerOfTwo:Kd,ceilPowerOfTwo:jd,floorPowerOfTwo:Qd,setQuaternionFromProperEuler:ep,normalize:wt,denormalize:Ln},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*x,b=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){let S=Math.sqrt(T),w=Math.atan2(S,p*b);m=Math.sin(m*w)/S,a=Math.sin(a*w)/S}let _=a*b;if(l=l*m+f*_,c=c*m+d*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yl.copy(this).projectOnVector(e),this.sub(Yl)}reflect(e){return this.sub(Yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yl=new z,Uu=new Wt,Ke=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=r[0],m=r[3],p=r[6],b=r[1],T=r[4],_=r[7],S=r[2],w=r[5],A=r[8];return s[0]=o*x+a*b+l*S,s[3]=o*m+a*T+l*w,s[6]=o*p+a*_+l*A,s[1]=c*x+u*b+h*S,s[4]=c*m+u*T+h*w,s[7]=c*p+u*_+h*A,s[2]=f*x+d*b+g*S,s[5]=f*m+d*T+g*w,s[8]=f*p+d*_+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=t*h+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Zl.makeScale(e,t)),this}rotate(e){return this.premultiply(Zl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new Ke;function $c(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){let i=Lr("canvas");return i.style.display="block",i}var Nu={};function Dr(i){i in Nu||(Nu[i]=!0,console.warn(i))}function lf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Fu=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){let i={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Tt&&(r.r=ui(r.r),r.g=ui(r.g),r.b=ui(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(r.r=Er(r.r),r.g=Er(r.g),r.b=Er(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mn?ws:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Dr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Dr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gi]:{primaries:e,whitePoint:n,transfer:ws,toXYZ:Fu,fromXYZ:Bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Fu,fromXYZ:Bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),i}var dt=tp();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cr,ca=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cr===void 0&&(cr=Lr("canvas")),cr.width=e.width,cr.height=e.height;let r=cr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ui(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},np=0,Ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Jl(r[o].image)):s.push(Jl(r[o]))}else s=Jl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ca.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ip=0,$l=new z,Yt=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,r=jn,s=Nn,o=ti,a=pn,l=Vn,c=i.DEFAULT_ANISOTROPY,u=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Un(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($l).x}get height(){return this.source.getSize($l).y}get depth(){return this.source.getSize($l).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rr:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rr:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Oc;Yt.DEFAULT_ANISOTROPY=1;var ot=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,_=(d+1)/2,S=(p+1)/2,w=(u+f)/4,A=(h+x)/4,E=(g+m)/4;return T>_&&T>S?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=w/n,s=A/n):_>S?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=w/r,s=E/r):S<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),n=A/s,r=E/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-x)/b,this.z=(f-u)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ua=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Yt(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends ua{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},As=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ha=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(s,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Co.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Co.copy(n.boundingBox)),Co.applyMatrix4(e.matrixWorld),this.union(Co)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ls),Ro.subVectors(this.max,ls),ur.subVectors(e.a,ls),hr.subVectors(e.b,ls),fr.subVectors(e.c,ls),vi.subVectors(hr,ur),yi.subVectors(fr,hr),Ni.subVectors(ur,fr);let t=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Ni.z,Ni.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Ni.z,0,-Ni.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Ni.y,Ni.x,0];return!Kl(t,ur,hr,fr,Ro)||(t=[1,0,0,0,1,0,0,0,1],!Kl(t,ur,hr,fr,Ro))?!1:(Io.crossVectors(vi,yi),t=[Io.x,Io.y,Io.z],Kl(t,ur,hr,fr,Ro))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ri=[new z,new z,new z,new z,new z,new z,new z,new z],Rn=new z,Co=new Fn,ur=new z,hr=new z,fr=new z,vi=new z,yi=new z,Ni=new z,ls=new z,Ro=new z,Io=new z,Fi=new z;function Kl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Fi.fromArray(i,s);let a=r.x*Math.abs(Fi.x)+r.y*Math.abs(Fi.y)+r.z*Math.abs(Fi.z),l=e.dot(Fi),c=t.dot(Fi),u=n.dot(Fi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var rp=new Fn,cs=new z,jl=new z,Bn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cs.subVectors(e,this.center);let t=cs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(cs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cs.copy(e.center).add(jl)),this.expandByPoint(cs.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},si=new z,Ql=new z,Po=new z,_i=new z,ec=new z,Lo=new z,tc=new z,Hi=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ql.copy(e).add(t).multiplyScalar(.5),Po.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(Ql);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Po),a=_i.dot(this.direction),l=-_i.dot(Po),c=_i.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ql).addScaledVector(Po,f),d}intersectSphere(e,t){si.subVectors(e.center,this.origin);let n=si.dot(this.direction),r=si.dot(si)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,r,s){ec.subVectors(t,e),Lo.subVectors(n,e),tc.crossVectors(ec,Lo);let o=this.direction.dot(tc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,e);let l=a*this.direction.dot(Lo.crossVectors(_i,Lo));if(l<0)return null;let c=a*this.direction.dot(ec.cross(_i));if(c<0||l+c>o)return null;let u=-a*_i.dot(tc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,f,d,g,x,m)}set(e,t,n,r,s,o,a,l,c,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/dr.setFromMatrixColumn(e,0).length(),s=1/dr.setFromMatrixColumn(e,1).length(),o=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sp,e,op)}lookAt(e,t,n){let r=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Mi.crossVectors(n,cn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Mi.crossVectors(n,cn)),Mi.normalize(),Do.crossVectors(cn,Mi),r[0]=Mi.x,r[4]=Do.x,r[8]=cn.x,r[1]=Mi.y,r[5]=Do.y,r[9]=cn.y,r[2]=Mi.z,r[6]=Do.z,r[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],T=n[7],_=n[11],S=n[15],w=r[0],A=r[4],E=r[8],v=r[12],y=r[1],M=r[5],P=r[9],C=r[13],L=r[2],N=r[6],I=r[10],F=r[14],U=r[3],k=r[7],G=r[11],$=r[15];return s[0]=o*w+a*y+l*L+c*U,s[4]=o*A+a*M+l*N+c*k,s[8]=o*E+a*P+l*I+c*G,s[12]=o*v+a*C+l*F+c*$,s[1]=u*w+h*y+f*L+d*U,s[5]=u*A+h*M+f*N+d*k,s[9]=u*E+h*P+f*I+d*G,s[13]=u*v+h*C+f*F+d*$,s[2]=g*w+x*y+m*L+p*U,s[6]=g*A+x*M+m*N+p*k,s[10]=g*E+x*P+m*I+p*G,s[14]=g*v+x*C+m*F+p*$,s[3]=b*w+T*y+_*L+S*U,s[7]=b*A+T*M+_*N+S*k,s[11]=b*E+T*P+_*I+S*G,s[15]=b*v+T*C+_*F+S*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*h-r*c*h-s*a*f+n*c*f+r*a*d-n*l*d)+x*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*u-s*l*u)+m*(+t*c*h-t*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+p*(-r*a*u-t*l*h+t*a*f+r*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=h*m*c-x*f*c+x*l*d-a*m*d-h*l*p+a*f*p,T=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,_=u*x*c-g*h*c+g*a*d-o*x*d-u*a*p+o*h*p,S=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,w=t*b+n*T+r*_+s*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return e[0]=b*A,e[1]=(x*f*s-h*m*s-x*r*d+n*m*d+h*r*p-n*f*p)*A,e[2]=(a*m*s-x*l*s+x*r*c-n*m*c-a*r*p+n*l*p)*A,e[3]=(h*l*s-a*f*s-h*r*c+n*f*c+a*r*d-n*l*d)*A,e[4]=T*A,e[5]=(u*m*s-g*f*s+g*r*d-t*m*d-u*r*p+t*f*p)*A,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*A,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*d+t*l*d)*A,e[8]=_*A,e[9]=(g*h*s-u*x*s-g*n*d+t*x*d+u*n*p-t*h*p)*A,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*p+t*a*p)*A,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*d-t*a*d)*A,e[12]=S*A,e[13]=(u*x*r-g*h*r+g*n*f-t*x*f-u*n*m+t*h*m)*A,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*m-t*a*m)*A,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,x=o*u,m=o*h,p=a*h,b=l*c,T=l*u,_=l*h,S=n.x,w=n.y,A=n.z;return r[0]=(1-(x+p))*S,r[1]=(d+_)*S,r[2]=(g-T)*S,r[3]=0,r[4]=(d-_)*w,r[5]=(1-(f+p))*w,r[6]=(m+b)*w,r[7]=0,r[8]=(g+T)*A,r[9]=(m-b)*A,r[10]=(1-(f+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=dr.set(r[0],r[1],r[2]).length(),o=dr.set(r[4],r[5],r[6]).length(),a=dr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],In.copy(this);let c=1/s,u=1/o,h=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,t.setFromRotationMatrix(In),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Dn,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Dn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ts)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Dn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Dn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ts)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new z,In=new Xe,sp=new z(0,0,0),op=new z(1,1,1),Mi=new z,Do=new z,cn=new z,zu=new Xe,Ou=new Wt,ln=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ap=0,ku=new z,pr=new Wt,oi=new Xe,Uo=new z,us=new z,lp=new z,cp=new Wt,Vu=new z(1,0,0),Gu=new z(0,1,0),Hu=new z(0,0,1),Wu={type:"added"},up={type:"removed"},mr={type:"childadded",child:null},nc={type:"childremoved",child:null},Ut=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new ln,n=new Wt,r=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xe},normalMatrix:{value:new Ke}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Vu,e)}rotateY(e){return this.rotateOnAxis(Gu,e)}rotateZ(e){return this.rotateOnAxis(Hu,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vu,e)}translateY(e){return this.translateOnAxis(Gu,e)}translateZ(e){return this.translateOnAxis(Hu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uo.copy(e):Uo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(us,Uo,this.up):oi.lookAt(Uo,us,this.up),this.quaternion.setFromRotationMatrix(oi),r&&(oi.extractRotation(r.matrixWorld),pr.setFromRotationMatrix(oi),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wu),mr.child=e,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(up),nc.child=e,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wu),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Ut.DEFAULT_UP=new z(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new z,ai=new z,ic=new z,li=new z,gr=new z,xr=new z,Xu=new z,rc=new z,sc=new z,oc=new z,ac=new ot,lc=new ot,cc=new ot,ci=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Pn.subVectors(e,t),r.cross(Pn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Pn.subVectors(r,t),ai.subVectors(n,t),ic.subVectors(e,t);let o=Pn.dot(Pn),a=Pn.dot(ai),l=Pn.dot(ic),c=ai.dot(ai),u=ai.dot(ic),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return ac.setScalar(0),lc.setScalar(0),cc.setScalar(0),ac.fromBufferAttribute(e,t),lc.fromBufferAttribute(e,n),cc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ac,s.x),o.addScaledVector(lc,s.y),o.addScaledVector(cc,s.z),o}static isFrontFacing(e,t,n,r){return Pn.subVectors(n,t),ai.subVectors(e,t),Pn.cross(ai).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Pn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;gr.subVectors(r,n),xr.subVectors(s,n),rc.subVectors(e,n);let l=gr.dot(rc),c=xr.dot(rc);if(l<=0&&c<=0)return t.copy(n);sc.subVectors(e,r);let u=gr.dot(sc),h=xr.dot(sc);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(gr,o);oc.subVectors(e,s);let d=gr.dot(oc),g=xr.dot(oc);if(g>=0&&d<=g)return t.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(xr,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Xu.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(Xu,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(gr,o).addScaledVector(xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},No={h:0,s:0,l:0};function uc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dt.workingColorSpace){if(e=Jc(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=uc(o,s,e+1/3),this.g=uc(o,s,e),this.b=uc(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=xt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=cf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Er(e.r),this.g=Er(e.g),this.b=Er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return dt.workingToColorSpace(jt.copy(this),e),Math.round(it(jt.r*255,0,255))*65536+Math.round(it(jt.g*255,0,255))*256+Math.round(it(jt.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(jt.copy(this),t);let n=jt.r,r=jt.g,s=jt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=xt){dt.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,r=jt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(No);let n=_s(bi.h,No.h,t),r=_s(bi.s,No.s,t),s=_s(bi.l,No.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new ve;ve.NAMES=cf;var hp=0,zn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=ki,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ra,this.blendDst=sa,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ra&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},At=class extends zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new z,Fo=new be,fp=0,pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=la,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fo.fromBufferAttribute(this,t),Fo.applyMatrix3(e),this.setXY(t,Fo.x,Fo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==la&&(e.usage=this.usage),e}};var Es=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cs=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},dp=0,_n=new Xe,hc=new Ut,vr=new z,un=new Fn,hs=new Fn,Ht=new z,st=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($c(e)?Cs:Es)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return hc.lookAt(e),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];un.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];hs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(un.min,hs.min),un.expandByPoint(Ht),Ht.addVectors(un.max,hs.max),un.expandByPoint(Ht)):(un.expandByPoint(hs.min),un.expandByPoint(hs.max))}un.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Ht.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ht));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ht.fromBufferAttribute(a,c),l&&(vr.fromBufferAttribute(e,c),Ht.add(vr)),r=Math.max(r,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new z,l[E]=new z;let c=new z,u=new z,h=new z,f=new be,d=new be,g=new be,x=new z,m=new z;function p(E,v,y){c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,y),f.fromBufferAttribute(s,E),d.fromBufferAttribute(s,v),g.fromBufferAttribute(s,y),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let M=1/(d.x*g.y-g.x*d.y);isFinite(M)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(M),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(M),a[E].add(x),a[v].add(x),a[y].add(x),l[E].add(m),l[v].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let E=0,v=b.length;E<v;++E){let y=b[E],M=y.start,P=y.count;for(let C=M,L=M+P;C<L;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let T=new z,_=new z,S=new z,w=new z;function A(E){S.fromBufferAttribute(r,E),w.copy(S);let v=a[E];T.copy(v),T.sub(S.multiplyScalar(S.dot(v))).normalize(),_.crossVectors(w,v);let M=_.dot(l[E])<0?-1:1;o.setXYZW(E,T.x,T.y,T.z,M)}for(let E=0,v=b.length;E<v;++E){let y=b[E],M=y.start,P=y.count;for(let C=M,L=M+P;C<L;C+=3)A(e.getX(C+0)),A(e.getX(C+1)),A(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new z,s=new z,o=new z,a=new z,l=new z,c=new z,u=new z,h=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new pt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qu=new Xe,Bi=new Hi,Bo=new Bn,Yu=new z,zo=new z,Oo=new z,ko=new z,fc=new z,Vo=new z,Zu=new z,Go=new z,qe=class extends Ut{constructor(e=new st,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Vo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(fc.fromBufferAttribute(h,e),o?Vo.addScaledVector(fc,u):Vo.addScaledVector(fc.sub(t),u))}t.add(Vo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Bi.copy(e.ray).recast(e.near),!(Bo.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Bo,Yu)===null||Bi.origin.distanceToSquared(Yu)>(e.far-e.near)**2))&&(qu.copy(s).invert(),Bi.copy(e.ray).applyMatrix4(qu),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,S=T;_<S;_+=3){let w=a.getX(_),A=a.getX(_+1),E=a.getX(_+2);r=Ho(this,p,e,n,c,u,h,w,A,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),T=a.getX(m+1),_=a.getX(m+2);r=Ho(this,o,e,n,c,u,h,b,T,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,S=T;_<S;_+=3){let w=_,A=_+1,E=_+2;r=Ho(this,p,e,n,c,u,h,w,A,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=m,T=m+1,_=m+2;r=Ho(this,o,e,n,c,u,h,b,T,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function pp(i,e,t,n,r,s,o,a){let l;if(e.side===Zt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===hi,a),l===null)return null;Go.copy(a),Go.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Go);return c<t.near||c>t.far?null:{distance:c,point:Go.clone(),object:i}}function Ho(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,zo),i.getVertexPosition(l,Oo),i.getVertexPosition(c,ko);let u=pp(i,e,t,n,zo,Oo,ko,Zu);if(u){let h=new z;ci.getBarycoord(Zu,zo,Oo,ko,h),r&&(u.uv=ci.getInterpolatedAttribute(r,a,l,c,h,new be)),s&&(u.uv1=ci.getInterpolatedAttribute(s,a,l,c,h,new be)),o&&(u.normal=ci.getInterpolatedAttribute(o,a,l,c,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};ci.getNormal(zo,Oo,ko,f.normal),u.face=f,u.barycoord=h}return u}var Ti=class i extends st{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(h,2));function g(x,m,p,b,T,_,S,w,A,E,v){let y=_/A,M=S/E,P=_/2,C=S/2,L=w/2,N=A+1,I=E+1,F=0,U=0,k=new z;for(let G=0;G<I;G++){let $=G*M-C;for(let q=0;q<N;q++){let j=q*y-P;k[x]=j*b,k[m]=$*T,k[p]=L,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[p]=w>0?1:-1,u.push(k.x,k.y,k.z),h.push(q/A),h.push(1-G/E),F+=1}}for(let G=0;G<E;G++)for(let $=0;$<A;$++){let q=f+$+N*G,j=f+$+N*(G+1),fe=f+($+1)+N*(G+1),ae=f+($+1)+N*G;l.push(q,j,ae),l.push(j,fe,ae),U+=6}a.addGroup(d,U,v),d+=U,f+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $i(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=$i(i[t]);for(let r in n)e[r]=n[r]}return e}function mp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var uf={clone:$i,merge:tn},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$i(e.uniforms),this.uniformsGroups=mp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Rs=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new z,Ju=new be,$u=new be,qt=class extends Rs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,Ju,$u),t.subVectors($u,Ju)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ys*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yr=-90,_r=1,fa=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qt(yr,_r,e,t);r.layers=this.layers,this.add(r);let s=new qt(yr,_r,e,t);s.layers=this.layers,this.add(s);let o=new qt(yr,_r,e,t);o.layers=this.layers,this.add(o);let a=new qt(yr,_r,e,t);a.layers=this.layers,this.add(a);let l=new qt(yr,_r,e,t);l.layers=this.layers,this.add(l);let c=new qt(yr,_r,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ts)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Is=class extends Yt{constructor(e=[],t=Zi,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},da=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Is(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ti(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:di});s.uniforms.tEquirect.value=t;let o=new qe(r,s),a=t.minFilter;return t.minFilter===ti&&(t.minFilter=Nn),new fa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},ht=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Br=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ps=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ls=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=la,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new z,zr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ai=class extends zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mr,fs=new z,br=new z,Sr=new z,wr=new be,ds=new be,hf=new Xe,Wo=new z,ps=new z,Xo=new z,Ku=new be,dc=new be,ju=new be,Wi=class extends Ut{constructor(e=new Ai){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new st;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ls(t,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new zr(n,3,0,!1)),Mr.setAttribute("uv",new zr(n,2,3,!1))}this.geometry=Mr,this.material=e,this.center=new be(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),hf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Sr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-Sr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;qo(Wo.set(-.5,-.5,0),Sr,o,br,r,s),qo(ps.set(.5,-.5,0),Sr,o,br,r,s),qo(Xo.set(.5,.5,0),Sr,o,br,r,s),Ku.set(0,0),dc.set(1,0),ju.set(1,1);let a=e.ray.intersectTriangle(Wo,ps,Xo,!1,fs);if(a===null&&(qo(ps.set(-.5,.5,0),Sr,o,br,r,s),dc.set(0,1),a=e.ray.intersectTriangle(Wo,Xo,ps,!1,fs),a===null))return;let l=e.ray.origin.distanceTo(fs);l<e.near||l>e.far||t.push({distance:l,point:fs.clone(),uv:ci.getInterpolation(fs,Wo,ps,Xo,Ku,dc,ju,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function qo(i,e,t,n,r,s){wr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(ds.x=s*wr.x-r*wr.y,ds.y=r*wr.x+s*wr.y):ds.copy(wr),i.copy(e),i.x+=ds.x,i.y+=ds.y,i.applyMatrix4(hf)}var Qu=new z,eh=new ot,th=new ot,yp=new z,nh=new Xe,Yo=new z,pc=new Bn,ih=new Xe,mc=new Hi,Ds=class extends qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bc,this.bindMatrix=new Xe,this.bindMatrixInverse=new Xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Fn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yo),this.boundingBox.expandByPoint(Yo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Yo),this.boundingSphere.expandByPoint(Yo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pc.copy(this.boundingSphere),pc.applyMatrix4(r),e.ray.intersectsSphere(pc)!==!1&&(ih.copy(r).invert(),mc.copy(e.ray).applyMatrix4(ih),!(this.boundingBox!==null&&mc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,mc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;eh.fromBufferAttribute(r.attributes.skinIndex,e),th.fromBufferAttribute(r.attributes.skinWeight,e),Qu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=th.getComponent(s);if(o!==0){let a=eh.getComponent(s);nh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(yp.copy(Qu).applyMatrix4(nh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Or=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Us=class extends Yt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=an,u=an,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rh=new Xe,_p=new Xe,Ns=class i{constructor(e=[],t=[]){this.uuid=Un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:_p;rh.multiplyMatrices(a,t[s]),rh.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Us(t,e,e,pn,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Or),this.bones.push(o),this.boneInverses.push(new Xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ei=class extends pt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new Xe,sh=new Xe,Zo=[],oh=new Fn,Mp=new Xe,ms=new qe,gs=new Bn,bn=class extends qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Mp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),oh.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(oh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),gs.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gs.copy(this.boundingSphere),gs.applyMatrix4(n),e.ray.intersectsSphere(gs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Tr),sh.multiplyMatrices(n,Tr),ms.matrixWorld=sh,ms.raycast(e,Zo);for(let o=0,a=Zo.length;o<a;o++){let l=Zo[o];l.instanceId=s,l.object=this,t.push(l)}Zo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Us(new Float32Array(r*this.count),r,this.count,qa,wn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gc=new z,bp=new z,Sp=new Ke,Kn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=gc.subVectors(n,t).cross(bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(gc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sp.getNormalMatrix(e),r=this.coplanarPoint(gc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new Bn,wp=new be(.5,.5),Jo=new z,kr=class{constructor(e=new Kn,t=new Kn,n=new Kn,r=new Kn,s=new Kn,o=new Kn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],b=s[12],T=s[13],_=s[14],S=s[15];if(r[0].setComponents(c-o,d-u,p-g,S-b).normalize(),r[1].setComponents(c+o,d+u,p+g,S+b).normalize(),r[2].setComponents(c+a,d+h,p+x,S+T).normalize(),r[3].setComponents(c-a,d-h,p-x,S-T).normalize(),n)r[4].setComponents(l,f,m,_).normalize(),r[5].setComponents(c-l,d-f,p-m,S-_).normalize();else if(r[4].setComponents(c-l,d-f,p-m,S-_).normalize(),t===Dn)r[5].setComponents(c+l,d+f,p+m,S+_).normalize();else if(t===Ts)r[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(e){zi.center.set(0,0,0);let t=wp.distanceTo(e.center);return zi.radius=.7071067811865476+t,zi.applyMatrix4(e.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Jo.x=r.normal.x>0?e.max.x:e.min.x,Jo.y=r.normal.y>0?e.max.y:e.min.y,Jo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var pa=class extends zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ah=new Xe,Ec=new Hi,$o=new Bn,Ko=new z,Fs=class extends Ut{constructor(e=new st,t=new pa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),$o.radius+=s,e.ray.intersectsSphere($o)===!1)return;ah.copy(r).invert(),Ec.copy(e.ray).applyMatrix4(ah);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);Ko.fromBufferAttribute(h,m),lh(Ko,m,l,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Ko.fromBufferAttribute(h,g),lh(Ko,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function lh(i,e,t,n,r,s,o){let a=Ec.distanceSqToPoint(i);if(a<t){let l=new z;Ec.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var en=class extends Yt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bs=class extends Yt{constructor(e,t,n=Pi,r,s,o,a=an,l=an,c,u=Ir,h=1){if(u!==Ir&&u!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zs=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var On=class i extends st{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new z,u=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hn=class i extends st{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;b(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ve(h,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(d,2));function b(){let _=new z,S=new z,w=0,A=(t-e)/n;for(let E=0;E<=s;E++){let v=[],y=E/s,M=y*(t-e)+e;for(let P=0;P<=r;P++){let C=P/r,L=C*l+a,N=Math.sin(L),I=Math.cos(L);S.x=M*N,S.y=-y*n+m,S.z=M*I,h.push(S.x,S.y,S.z),_.set(N,A,I).normalize(),f.push(_.x,_.y,_.z),d.push(C,1-y),v.push(g++)}x.push(v)}for(let E=0;E<r;E++)for(let v=0;v<s;v++){let y=x[v][E],M=x[v+1][E],P=x[v+1][E+1],C=x[v][E+1];(e>0||v!==0)&&(u.push(y,M,C),w+=3),(t>0||v!==s-1)&&(u.push(M,P,C),w+=3)}c.addGroup(p,w,0),p+=w}function T(_){let S=g,w=new be,A=new z,E=0,v=_===!0?e:t,y=_===!0?1:-1;for(let P=1;P<=r;P++)h.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let M=g;for(let P=0;P<=r;P++){let L=P/r*l+a,N=Math.cos(L),I=Math.sin(L);A.x=v*I,A.y=m*y,A.z=v*N,h.push(A.x,A.y,A.z),f.push(0,y,0),w.x=N*.5+.5,w.y=I*.5*y+.5,d.push(w.x,w.y),g++}for(let P=0;P<r;P++){let C=S+P,L=M+P;_===!0?u.push(L,L+1,C):u.push(L+1,L,C),E+=3}c.addGroup(p,E,_===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Os=class i extends st{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(s.slice(),3)),this.setAttribute("uv",new Ve(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let T=new z,_=new z,S=new z;for(let w=0;w<t.length;w+=3)d(t[w+0],T),d(t[w+1],_),d(t[w+2],S),l(T,_,S,b)}function l(b,T,_,S){let w=S+1,A=[];for(let E=0;E<=w;E++){A[E]=[];let v=b.clone().lerp(_,E/w),y=T.clone().lerp(_,E/w),M=w-E;for(let P=0;P<=M;P++)P===0&&E===w?A[E][P]=v:A[E][P]=v.clone().lerp(y,P/M)}for(let E=0;E<w;E++)for(let v=0;v<2*(w-E)-1;v++){let y=Math.floor(v/2);v%2===0?(f(A[E][y+1]),f(A[E+1][y]),f(A[E][y])):(f(A[E][y+1]),f(A[E+1][y+1]),f(A[E+1][y]))}}function c(b){let T=new z;for(let _=0;_<s.length;_+=3)T.x=s[_+0],T.y=s[_+1],T.z=s[_+2],T.normalize().multiplyScalar(b),s[_+0]=T.x,s[_+1]=T.y,s[_+2]=T.z}function u(){let b=new z;for(let T=0;T<s.length;T+=3){b.x=s[T+0],b.y=s[T+1],b.z=s[T+2];let _=m(b)/2/Math.PI+.5,S=p(b)/Math.PI+.5;o.push(_,1-S)}g(),h()}function h(){for(let b=0;b<o.length;b+=6){let T=o[b+0],_=o[b+2],S=o[b+4],w=Math.max(T,_,S),A=Math.min(T,_,S);w>.9&&A<.1&&(T<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),S<.2&&(o[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function d(b,T){let _=b*3;T.x=e[_+0],T.y=e[_+1],T.z=e[_+2]}function g(){let b=new z,T=new z,_=new z,S=new z,w=new be,A=new be,E=new be;for(let v=0,y=0;v<s.length;v+=9,y+=6){b.set(s[v+0],s[v+1],s[v+2]),T.set(s[v+3],s[v+4],s[v+5]),_.set(s[v+6],s[v+7],s[v+8]),w.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),E.set(o[y+4],o[y+5]),S.copy(b).add(T).add(_).divideScalar(3);let M=m(S);x(w,y+0,b,M),x(A,y+2,T,M),x(E,y+4,_,M)}}function x(b,T,_,S){S<0&&b.x===1&&(o[T]=b.x-1),_.x===0&&_.z===0&&(o[T]=S/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new be:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],s=[],o=[],a=new z,l=new Xe;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new z)}s[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(it(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(it(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vr=class extends fn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ma=class extends Vr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jc(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var jo=new z,xc=new jc,vc=new jc,yc=new jc,Ci=class extends fn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(jo.subVectors(r[0],r[1]).add(r[0]),c=jo);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(jo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),xc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,m),vc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,m),yc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),vc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),yc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(xc.calc(l),vc.calc(l),yc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ch(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Tp(i,e){let t=1-i;return t*t*e}function Ap(i,e){return 2*(1-i)*i*e}function Ep(i,e){return i*i*e}function Ms(i,e,t,n){return Tp(i,e)+Ap(i,t)+Ep(i,n)}function Cp(i,e){let t=1-i;return t*t*t*e}function Rp(i,e){let t=1-i;return 3*t*t*i*e}function Ip(i,e){return 3*(1-i)*i*i*e}function Pp(i,e){return i*i*i*e}function bs(i,e,t,n,r){return Cp(i,e)+Rp(i,t)+Ip(i,n)+Pp(i,r)}var ks=class extends fn{constructor(e=new be,t=new be,n=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new be){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(bs(e,r.x,s.x,o.x,a.x),bs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends fn{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(bs(e,r.x,s.x,o.x,a.x),bs(e,r.y,s.y,o.y,a.y),bs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vs=class extends fn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends fn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends fn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ms(e,r.x,s.x,o.x),Ms(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends fn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ms(e,r.x,s.x,o.x),Ms(e,r.y,s.y,o.y),Ms(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hs=class extends fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(ch(a,l.x,c.x,u.x,h.x),ch(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new be().fromArray(r))}return this}},uh=Object.freeze({__proto__:null,ArcCurve:ma,CatmullRomCurve3:Ci,CubicBezierCurve:ks,CubicBezierCurve3:ga,EllipseCurve:Vr,LineCurve:Vs,LineCurve3:xa,QuadraticBezierCurve:Gs,QuadraticBezierCurve3:va,SplineCurve:Hs}),ya=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new uh[r.type]().fromJSON(r))}return this}},Ws=class extends ya{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Vs(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Gs(this.currentPoint.clone(),new be(e,t),new be(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new ks(this.currentPoint.clone(),new be(e,t),new be(n,r),new be(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Hs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Vr(e,t,n,r,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gr=class extends Ws{constructor(e){super(e),this.uuid=Un(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ws().fromJSON(r))}return this}};function Lp(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=ff(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Bp(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<r;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Xs(s,o,t,a,l,c,0),o}function ff(i,e,t,n,r){let s;if(r===Zp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=hh(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=hh(o/n|0,i[o],i[o+1],s);return s&&Hr(s,s.next)&&(Ys(s),s=s.next),s}function Xi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Hr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Ys(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Xs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Gp(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?Up(i,n,r,s):Dp(i)){e.push(l.i,i.i,c.i),Ys(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Np(Xi(i),e),Xs(i,e,t,n,r,s,2)):o===2&&Fp(i,e,t,n,r,s):Xs(Xi(i),e,t,n,r,s,1);break}}}function Dp(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&vs(r,a,s,l,o,c,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Up(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Nt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(u,h,f),x=Math.max(a,l,c),m=Math.max(u,h,f),p=Cc(d,g,e,t,n),b=Cc(x,m,e,t,n),T=i.prevZ,_=i.nextZ;for(;T&&T.z>=p&&_&&_.z<=b;){if(T.x>=d&&T.x<=x&&T.y>=g&&T.y<=m&&T!==r&&T!==o&&vs(a,u,l,h,c,f,T.x,T.y)&&Nt(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&vs(a,u,l,h,c,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=p;){if(T.x>=d&&T.x<=x&&T.y>=g&&T.y<=m&&T!==r&&T!==o&&vs(a,u,l,h,c,f,T.x,T.y)&&Nt(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&vs(a,u,l,h,c,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Np(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Hr(n,r)&&pf(n,t,t.next,r)&&qs(n,r)&&qs(r,n)&&(e.push(n.i,t.i,r.i),Ys(t),Ys(t.next),t=i=r),t=t.next}while(t!==i);return Xi(t)}function Fp(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xp(o,a)){let l=mf(o,a);o=Xi(o,o.next),l=Xi(l,l.next),Xs(o,e,t,n,r,s,0),Xs(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Bp(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=ff(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Wp(c))}r.sort(zp);for(let s=0;s<r.length;s++)t=Op(r[s],t);return t}function zp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Op(i,e){let t=kp(i,e);if(!t)return e;let n=mf(t,i);return Xi(n,n.next),Xi(t,t.next)}function kp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Hr(i,t))return t;do{if(Hr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&df(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);qs(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Vp(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Vp(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function Gp(i,e,t,n){let r=i;do r.z===0&&(r.z=Cc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Hp(r)}function Hp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Cc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Wp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function df(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function vs(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&df(i,e,t,n,r,s,o,a)}function Xp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!qp(i,e)&&(qs(i,e)&&qs(e,i)&&Yp(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Hr(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Hr(i,e){return i.x===e.x&&i.y===e.y}function pf(i,e,t,n){let r=ea(Nt(i,e,t)),s=ea(Nt(i,e,n)),o=ea(Nt(t,n,i)),a=ea(Nt(t,n,e));return!!(r!==s&&o!==a||r===0&&Qo(i,t,e)||s===0&&Qo(i,n,e)||o===0&&Qo(t,i,n)||a===0&&Qo(t,e,n))}function Qo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ea(i){return i>0?1:i<0?-1:0}function qp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qs(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function Yp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mf(i,e){let t=Rc(i.i,i.x,i.y),n=Rc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function hh(i,e,t,n){let r=Rc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ys(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Ic=class{static triangulate(e,t,n=2){return Lp(e,t,n)}},Cr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];fh(e),dh(n,e);let o=e.length;t.forEach(fh);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,dh(n,t[l]);let a=Ic.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function fh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function dh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Zs=class i extends Os{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Js=class i extends st{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=it(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new z,f=new be,d=new z,g=new z,x=new z,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let b=0;b<=t;b++){let T=n+b*u*r,_=Math.sin(T),S=Math.cos(T);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*_,h.y=e[w].y,h.z=e[w].x*S,o.push(h.x,h.y,h.z),f.x=b/t,f.y=w/(e.length-1),a.push(f.x,f.y);let A=l[3*w+0]*_,E=l[3*w+1],v=l[3*w+0]*S;c.push(A,E,v)}}for(let b=0;b<t;b++)for(let T=0;T<e.length-1;T++){let _=T+b*e.length,S=_,w=_+e.length,A=_+e.length+1,E=_+1;s.push(S,w,E),s.push(A,E,w)}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},$s=class i extends Os{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},sn=class i extends st{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let b=p*f-o;for(let T=0;T<c;T++){let _=T*h-s;g.push(_,-b,0),x.push(0,0,1),m.push(T/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let T=b+c*p,_=b+c*(p+1),S=b+1+c*(p+1),w=b+1+c*p;d.push(T,_,w),d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ks=class i extends st{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/r,d=new z,g=new be;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let p=s+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<r;x++){let m=x*(n+1);for(let p=0;p<n;p++){let b=p+m,T=b,_=b+n+1,S=b+n+2,w=b+1;a.push(T,_,w),a.push(_,S,w)}}this.setIndex(a),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},js=class i extends st{constructor(e=new Gr([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(s,3)),this.setAttribute("uv",new Ve(o,2));function c(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,g=f.holes;Cr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];Cr.isClockWise(b)===!0&&(g[m]=b.reverse())}let x=Cr.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){let b=d[m];r.push(b.x,b.y,0),s.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=x.length;m<p;m++){let b=x[m],T=b[0]+h,_=b[1]+h,S=b[2]+h;n.push(T,_,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Jp(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function Jp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var on=class i extends st{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new z,f=new z,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let b=[],T=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let w=S/t;h.x=-e*Math.cos(r+w*s)*Math.sin(o+T*a),h.y=e*Math.cos(o+T*a),h.z=e*Math.sin(r+w*s)*Math.sin(o+T*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(w+_,1-T),b.push(c++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let T=u[p][b+1],_=u[p][b],S=u[p+1][b],w=u[p+1][b+1];(p!==0||o>0)&&d.push(T,_,w),(p!==n-1||l<Math.PI)&&d.push(_,S,w)}this.setIndex(d),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Sn=class i extends st{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new z,h=new z,f=new z;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let x=g/r*s,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let x=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,b=(r+1)*d+g;o.push(x,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var mt=class extends zn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ve(16777215),this.specular=new ve(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var kn=class extends zn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_a=class extends zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ma=class extends zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ta(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $p(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ba=class extends qi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case wc:s=e,a=2*t-n;break;case Tc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wc:o=e,l=2*n-t;break;case Tc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,T=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let S=0;S!==a;++S)s[S]=p*o[u+S]+b*o[c+S]+T*o[l+S]+_*o[h+S];return s}},Sa=class extends qi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},wa=class extends qi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ta(t,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ta(e.times,Array),values:ta(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ba(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ss:t=this.InterpolantFactoryMethodDiscrete;break;case aa:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return aa;case this.InterpolantFactoryMethodSmooth:return na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&$p(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===na,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=aa;var Ri=class extends dn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Ss;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};Ta.prototype.ValueTypeName="color";var Aa=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};Aa.prototype.ValueTypeName="number";var Ea=class extends qi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Wt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Qs=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends dn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Ss;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};Ca.prototype.ValueTypeName="vector";var ia={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ra=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gf=new Ra,eo=class{constructor(e){this.manager=e!==void 0?e:gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=new WeakMap,to=class extends eo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ia.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=Ar.get(o);h===void 0&&(h=[],Ar.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=Lr("img");function l(){u(),t&&t(this);let h=Ar.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Ar.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),ia.remove(`image:${e}`);let f=Ar.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}Ar.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ia.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Wr=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},no=class extends Wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},_c=new Xe,ph=new z,mh=new z,Ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(ph),mh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mh),t.updateMatrixWorld(),_c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_c,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_c)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var gh=new Xe,xs=new z,Mc=new z,Pc=class extends Ia{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),xs.setFromMatrixPosition(e.matrixWorld),n.position.copy(xs),Mc.copy(n.position),Mc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Mc),n.updateMatrixWorld(),r.makeTranslation(-xs.x,-xs.y,-xs.z),gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh,n.coordinateSystem,n.reversedDepth)}},io=class extends Wr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Pc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Yi=class extends Rs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lc=class extends Ia{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends Wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Lc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ro=class extends st{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Pa=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Qc="\\[\\]\\.:\\/",Kp=new RegExp("["+Qc+"]","g"),eu="[^"+Qc+"]",jp="[^"+Qc.replace("\\.","")+"]",Qp=/((?:WC+[\/:])*)/.source.replace("WC",eu),em=/(WCOD+)?/.source.replace("WCOD",jp),tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),im=new RegExp("^"+Qp+em+tm+nm+"$"),rm=["material","materials","bones","map"],Dc=class{constructor(e,t,n){let r=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(e){let t=im.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);rm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Dc;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wy=new Float32Array(1);var xh=new Xe,so=class{constructor(e,t,n=0,r=1/0){this.ray=new Hi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return xh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xh),this}intersectObject(e,t=!0,n=[]){return Uc(e,this,n,t),n.sort(vh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Uc(e[r],this,n,t);return n.sort(vh),n}};function vh(i,e){return i.distance-e.distance}function Uc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Uc(s[o],e,t,!0)}}function tu(i,e,t,n){let r=sm(n);switch(t){case Wc:return i*e;case qa:return i*e/r.components*r.byteLength;case Ya:return i*e/r.components*r.byteLength;case qc:return i*e*2/r.components*r.byteLength;case Za:return i*e*2/r.components*r.byteLength;case Xc:return i*e*3/r.components*r.byteLength;case pn:return i*e*4/r.components*r.byteLength;case Ja:return i*e*4/r.components*r.byteLength;case co:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ho:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:case Qa:return Math.max(i,16)*Math.max(e,8)/4;case $a:case ja:return Math.max(i,8)*Math.max(e,8)/2;case el:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ml:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xl:case vl:case yl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _l:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bl:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sm(i){switch(i){case Vn:case kc:return{byteLength:1,components:1};case qr:case Vc:case Yr:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case Pi:case Ha:case wn:return{byteLength:4,components:1};case Gc:case Hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function kf(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function um(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xm=`#ifdef USE_AOMAP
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
#endif`,vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Tm=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jm=`#ifdef USE_GRADIENTMAP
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
}`,Qm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n0=`uniform bool receiveShadow;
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
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,c0=`struct PhysicalMaterial {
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
}`,u0=`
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_0=`#if defined( USE_POINTS_UV )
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
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,T0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,D0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J0=`float getShadowMask() {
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
}`,$0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K0=`#ifdef USE_SKINNING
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
#endif`,j0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Ig=`#define NORMAL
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Ug=`#define STANDARD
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
}`,Ng=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Bg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,Og=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Gg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:hm,alphahash_pars_fragment:fm,alphamap_fragment:dm,alphamap_pars_fragment:pm,alphatest_fragment:mm,alphatest_pars_fragment:gm,aomap_fragment:xm,aomap_pars_fragment:vm,batching_pars_vertex:ym,batching_vertex:_m,begin_vertex:Mm,beginnormal_vertex:bm,bsdfs:Sm,iridescence_fragment:wm,bumpmap_pars_fragment:Tm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Em,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Rm,color_fragment:Im,color_pars_fragment:Pm,color_pars_vertex:Lm,color_vertex:Dm,common:Um,cube_uv_reflection_fragment:Nm,defaultnormal_vertex:Fm,displacementmap_pars_vertex:Bm,displacementmap_vertex:zm,emissivemap_fragment:Om,emissivemap_pars_fragment:km,colorspace_fragment:Vm,colorspace_pars_fragment:Gm,envmap_fragment:Hm,envmap_common_pars_fragment:Wm,envmap_pars_fragment:Xm,envmap_pars_vertex:qm,envmap_physical_pars_fragment:i0,envmap_vertex:Ym,fog_vertex:Zm,fog_pars_vertex:Jm,fog_fragment:$m,fog_pars_fragment:Km,gradientmap_pars_fragment:jm,lightmap_pars_fragment:Qm,lights_lambert_fragment:e0,lights_lambert_pars_fragment:t0,lights_pars_begin:n0,lights_toon_fragment:r0,lights_toon_pars_fragment:s0,lights_phong_fragment:o0,lights_phong_pars_fragment:a0,lights_physical_fragment:l0,lights_physical_pars_fragment:c0,lights_fragment_begin:u0,lights_fragment_maps:h0,lights_fragment_end:f0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:p0,logdepthbuf_pars_vertex:m0,logdepthbuf_vertex:g0,map_fragment:x0,map_pars_fragment:v0,map_particle_fragment:y0,map_particle_pars_fragment:_0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:b0,morphinstance_vertex:S0,morphcolor_vertex:w0,morphnormal_vertex:T0,morphtarget_pars_vertex:A0,morphtarget_vertex:E0,normal_fragment_begin:C0,normal_fragment_maps:R0,normal_pars_fragment:I0,normal_pars_vertex:P0,normal_vertex:L0,normalmap_pars_fragment:D0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:B0,opaque_fragment:z0,packing:O0,premultiplied_alpha_fragment:k0,project_vertex:V0,dithering_fragment:G0,dithering_pars_fragment:H0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:X0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:Y0,shadowmap_vertex:Z0,shadowmask_pars_fragment:J0,skinbase_vertex:$0,skinning_pars_vertex:K0,skinning_vertex:j0,skinnormal_vertex:Q0,specularmap_fragment:eg,specularmap_pars_fragment:tg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:rg,transmission_pars_fragment:sg,uv_pars_fragment:og,uv_pars_vertex:ag,uv_vertex:lg,worldpos_vertex:cg,background_vert:ug,background_frag:hg,backgroundCube_vert:fg,backgroundCube_frag:dg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:xg,distanceRGBA_vert:vg,distanceRGBA_frag:yg,equirect_vert:_g,equirect_frag:Mg,linedashed_vert:bg,linedashed_frag:Sg,meshbasic_vert:wg,meshbasic_frag:Tg,meshlambert_vert:Ag,meshlambert_frag:Eg,meshmatcap_vert:Cg,meshmatcap_frag:Rg,meshnormal_vert:Ig,meshnormal_frag:Pg,meshphong_vert:Lg,meshphong_frag:Dg,meshphysical_vert:Ug,meshphysical_frag:Ng,meshtoon_vert:Fg,meshtoon_frag:Bg,points_vert:zg,points_frag:Og,shadow_vert:kg,shadow_frag:Vg,sprite_vert:Gg,sprite_frag:Hg},Ee={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ni={basic:{uniforms:tn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:tn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ve(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:tn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:tn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:tn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ve(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:tn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:tn([Ee.points,Ee.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:tn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:tn([Ee.common,Ee.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:tn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:tn([Ee.sprite,Ee.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:tn([Ee.common,Ee.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:tn([Ee.lights,Ee.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ni.physical={uniforms:tn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Tl={r:0,b:0,g:0},Ki=new ln,Wg=new Xe;function Xg(i,e,t,n,r,s,o){let a=new ve(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(T){let _=T.isScene===!0?T.background:null;return _&&_.isTexture&&(_=(T.backgroundBlurriness>0?t:e).get(_)),_}function x(T){let _=!1,S=g(T);S===null?p(a,l):S&&S.isColor&&(p(S,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,_){let S=g(_);S&&(S.isCubeTexture||S.mapping===ao)?(u===void 0&&(u=new qe(new Ti(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:$i(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ki.copy(_.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(Ki)),u.material.toneMapped=dt.getTransfer(S.colorSpace)!==Tt,(h!==S||f!==S.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new qe(new sn(2,2),new Qt({name:"BackgroundMaterial",uniforms:$i(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=dt.getTransfer(S.colorSpace)!==Tt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,_){T.getRGB(Tl,Kc(i)),n.buffers.color.setClear(Tl.r,Tl.g,Tl.b,_,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,_=1){a.set(T),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(a,l)},render:x,addToRenderList:m,dispose:b}}function qg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(y,M,P,C,L){let N=!1,I=h(C,P,M);s!==I&&(s=I,c(s.object)),N=d(y,C,P,L),N&&g(y,C,P,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(y,M,P,C),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,M,P){let C=P.wireframe===!0,L=n[y.id];L===void 0&&(L={},n[y.id]=L);let N=L[M.id];N===void 0&&(N={},L[M.id]=N);let I=N[C];return I===void 0&&(I=f(l()),N[C]=I),I}function f(y){let M=[],P=[],C=[];for(let L=0;L<t;L++)M[L]=0,P[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:P,attributeDivisors:C,object:y,attributes:{},index:null}}function d(y,M,P,C){let L=s.attributes,N=M.attributes,I=0,F=P.getAttributes();for(let U in F)if(F[U].location>=0){let G=L[U],$=N[U];if($===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&($=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&($=y.instanceColor)),G===void 0||G.attribute!==$||$&&G.data!==$.data)return!0;I++}return s.attributesNum!==I||s.index!==C}function g(y,M,P,C){let L={},N=M.attributes,I=0,F=P.getAttributes();for(let U in F)if(F[U].location>=0){let G=N[U];G===void 0&&(U==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),U==="instanceColor"&&y.instanceColor&&(G=y.instanceColor));let $={};$.attribute=G,G&&G.data&&($.data=G.data),L[U]=$,I++}s.attributes=L,s.attributesNum=I,s.index=C}function x(){let y=s.newAttributes;for(let M=0,P=y.length;M<P;M++)y[M]=0}function m(y){p(y,0)}function p(y,M){let P=s.newAttributes,C=s.enabledAttributes,L=s.attributeDivisors;P[y]=1,C[y]===0&&(i.enableVertexAttribArray(y),C[y]=1),L[y]!==M&&(i.vertexAttribDivisor(y,M),L[y]=M)}function b(){let y=s.newAttributes,M=s.enabledAttributes;for(let P=0,C=M.length;P<C;P++)M[P]!==y[P]&&(i.disableVertexAttribArray(P),M[P]=0)}function T(y,M,P,C,L,N,I){I===!0?i.vertexAttribIPointer(y,M,P,L,N):i.vertexAttribPointer(y,M,P,C,L,N)}function _(y,M,P,C){x();let L=C.attributes,N=P.getAttributes(),I=M.defaultAttributeValues;for(let F in N){let U=N[F];if(U.location>=0){let k=L[F];if(k===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(k=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(k=y.instanceColor)),k!==void 0){let G=k.normalized,$=k.itemSize,q=e.get(k);if(q===void 0)continue;let j=q.buffer,fe=q.type,ae=q.bytesPerElement,Y=fe===i.INT||fe===i.UNSIGNED_INT||k.gpuType===Ha;if(k.isInterleavedBufferAttribute){let ee=k.data,te=ee.stride,he=k.offset;if(ee.isInstancedInterleavedBuffer){for(let oe=0;oe<U.locationSize;oe++)p(U.location+oe,ee.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let oe=0;oe<U.locationSize;oe++)m(U.location+oe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let oe=0;oe<U.locationSize;oe++)T(U.location+oe,$/U.locationSize,fe,G,te*ae,(he+$/U.locationSize*oe)*ae,Y)}else{if(k.isInstancedBufferAttribute){for(let ee=0;ee<U.locationSize;ee++)p(U.location+ee,k.meshPerAttribute);y.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ee=0;ee<U.locationSize;ee++)m(U.location+ee);i.bindBuffer(i.ARRAY_BUFFER,j);for(let ee=0;ee<U.locationSize;ee++)T(U.location+ee,$/U.locationSize,fe,G,$*ae,$/U.locationSize*ee*ae,Y)}}else if(I!==void 0){let G=I[F];if(G!==void 0)switch(G.length){case 2:i.vertexAttrib2fv(U.location,G);break;case 3:i.vertexAttrib3fv(U.location,G);break;case 4:i.vertexAttrib4fv(U.location,G);break;default:i.vertexAttrib1fv(U.location,G)}}}}b()}function S(){E();for(let y in n){let M=n[y];for(let P in M){let C=M[P];for(let L in C)u(C[L].object),delete C[L];delete M[P]}delete n[y]}}function w(y){if(n[y.id]===void 0)return;let M=n[y.id];for(let P in M){let C=M[P];for(let L in C)u(C[L].object),delete C[L];delete M[P]}delete n[y.id]}function A(y){for(let M in n){let P=n[M];if(P[y.id]===void 0)continue;let C=P[y.id];for(let L in C)u(C[L].object),delete C[L];delete P[y.id]}}function E(){v(),o=!0,s!==r&&(s=r,c(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:v,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Yg(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Zg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let E=A===Yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Vn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==wn&&!E)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:_,vertexTextures:S,maxSamples:w}}function Jg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Kn,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let b=s?0:n,T=b*4,_=p.clippingState||null;l.value=_,_=u(g,f,T,d);for(let S=0;S!==T;++S)_[S]=t[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,_=d;T!==x;++T,_+=4)o.copy(h[T]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function $g(i){let e=new WeakMap;function t(o,a){return a===ka?o.mapping=Zi:a===Va&&(o.mapping=Ji),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ka||a===Va)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new da(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Kr=4,xf=[.125,.215,.35,.446,.526,.582],er=20,nu=new Yi,vf=new ve,iu=null,ru=0,su=0,ou=!1,Qi=(1+Math.sqrt(5))/2,$r=1/Qi,yf=[new z(-Qi,$r,0),new z(Qi,$r,0),new z(-$r,0,Qi),new z($r,0,Qi),new z(0,Qi,-$r),new z(0,Qi,$r),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Kg=new z,Cl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Kg}=s;iu=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(iu,ru,su),this._renderer.xr.enabled=ou,e.scissorTest=!1,Al(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Zi||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),iu=this._renderer.getRenderTarget(),ru=this._renderer.getActiveCubeFace(),su=this._renderer.getActiveMipmapLevel(),ou=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:Yr,format:pn,colorSpace:Gi,depthBuffer:!1},r=_f(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_f(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jg(s)),this._blurMaterial=Qg(s,e,t)}return r}_compileMaterial(e){let t=new qe(this._lodPlanes[0],e);this._renderer.compile(t,nu)}_sceneToCubeUV(e,t,n,r,s){let l=new qt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(vf),h.toneMapping=pi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let x=new At({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),m=new qe(new Ti,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(vf),p=!0);for(let T=0;T<6;T++){let _=T%3;_===0?(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[T],s.y,s.z)):_===1?(l.up.set(0,0,c[T]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[T],s.z)):(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[T]));let S=this._cubeSize;Al(r,_*S,T>2?S:0,S,S),h.setRenderTarget(r),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Zi||e.mapping===Ji;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new qe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Al(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,nu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=yf[(r-s-1)%yf.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new qe(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*er-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):er;m>er&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${er}`);let p=[],b=0;for(let A=0;A<er;++A){let E=A/x,v=Math.exp(-E*E/2);p.push(v),A===0?b+=v:A<m&&(b+=2*v)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:T}=this;f.dTheta.value=g,f.mipInt.value=T-n;let _=this._sizeLods[r],S=3*_*(r>T-Kr?r-T+Kr:0),w=4*(this._cubeSize-_);Al(t,S,w,3*_,2*_),l.setRenderTarget(t),l.render(h,nu)}};function jg(i){let e=[],t=[],n=[],r=i,s=i-Kr+1+xf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Kr?l=xf[o-i+Kr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*d),T=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,E=w>2?0:-1,v=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];b.set(v,x*g*w),T.set(f,m*g*w);let y=[w,w,w,w,w,w];_.set(y,p*g*w)}let S=new st;S.setAttribute("position",new pt(b,x)),S.setAttribute("uv",new pt(T,m)),S.setAttribute("faceIndex",new pt(_,p)),e.push(S),r>Kr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _f(i,e,t){let n=new Mn(i,e,t);return n.texture.mapping=ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Al(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Qg(i,e,t){let n=new Float32Array(er),r=new z(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:er,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:gu(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Mf(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function bf(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function gu(){return`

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
	`}function ex(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ka||l===Va,u=l===Zi||l===Ji;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Cl(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Cl(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function tx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Dr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function nx(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let T=0,_=b.length;T<_;T+=3){let S=b[T+0],w=b[T+1],A=b[T+2];f.push(S,w,w,A,A,S)}}else if(g!==void 0){let b=g.array;x=g.version;for(let T=0,_=b.length/3-1;T<_;T+=3){let S=T+0,w=T+1,A=T+2;f.push(S,w,w,A,A,S)}}else return;let m=new($c(f)?Cs:Es)(f,1);m.version=x;let p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function ix(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*x[b];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function rx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function sx(i,e,t){let n=new WeakMap,r=new ot;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let v=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let _=a.attributes.position.count*T,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*S*4*h),A=new As(w,_,S,h);A.type=wn,A.needsUpdate=!0;let E=T*4;for(let y=0;y<h;y++){let M=m[y],P=p[y],C=b[y],L=_*S*4*y;for(let N=0;N<M.count;N++){let I=N*E;d===!0&&(r.fromBufferAttribute(M,N),w[L+I+0]=r.x,w[L+I+1]=r.y,w[L+I+2]=r.z,w[L+I+3]=0),g===!0&&(r.fromBufferAttribute(P,N),w[L+I+4]=r.x,w[L+I+5]=r.y,w[L+I+6]=r.z,w[L+I+7]=0),x===!0&&(r.fromBufferAttribute(C,N),w[L+I+8]=r.x,w[L+I+9]=r.y,w[L+I+10]=r.z,w[L+I+11]=C.itemSize===4?r.w:1)}}f={count:h,texture:A,size:new be(_,S)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function ox(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Vf=new Yt,Sf=new Bs(1,1),Gf=new As,Hf=new ha,Wf=new Is,wf=[],Tf=[],Af=new Float32Array(16),Ef=new Float32Array(9),Cf=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=wf[r];if(s===void 0&&(s=new Float32Array(r),wf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Il(i,e){let t=Tf[e];t===void 0&&(t=new Int32Array(e),Tf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ax(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function hx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Cf.set(n),i.uniformMatrix2fv(this.addr,!1,Cf),kt(t,n)}}function fx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Ef.set(n),i.uniformMatrix3fv(this.addr,!1,Ef),kt(t,n)}}function dx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),kt(t,n)}}function px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function vx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function bx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Sf.compareFunction=Yc,s=Sf):s=Vf,t.setTexture2D(e||s,r)}function Sx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Hf,r)}function wx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Wf,r)}function Tx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Gf,r)}function Ax(i){switch(i){case 5126:return ax;case 35664:return lx;case 35665:return cx;case 35666:return ux;case 35674:return hx;case 35675:return fx;case 35676:return dx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return vx;case 36294:return yx;case 36295:return _x;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Tx}}function Ex(i,e){i.uniform1fv(this.addr,e)}function Cx(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Rx(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ix(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function Px(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Lx(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Dx(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ux(i,e){i.uniform1iv(this.addr,e)}function Nx(i,e){i.uniform2iv(this.addr,e)}function Fx(i,e){i.uniform3iv(this.addr,e)}function Bx(i,e){i.uniform4iv(this.addr,e)}function zx(i,e){i.uniform1uiv(this.addr,e)}function Ox(i,e){i.uniform2uiv(this.addr,e)}function kx(i,e){i.uniform3uiv(this.addr,e)}function Vx(i,e){i.uniform4uiv(this.addr,e)}function Gx(i,e,t){let n=this.cache,r=e.length,s=Il(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Vf,s[o])}function Hx(i,e,t){let n=this.cache,r=e.length,s=Il(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Hf,s[o])}function Wx(i,e,t){let n=this.cache,r=e.length,s=Il(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Wf,s[o])}function Xx(i,e,t){let n=this.cache,r=e.length,s=Il(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Gf,s[o])}function qx(i){switch(i){case 5126:return Ex;case 35664:return Cx;case 35665:return Rx;case 35666:return Ix;case 35674:return Px;case 35675:return Lx;case 35676:return Dx;case 5124:case 35670:return Ux;case 35667:case 35671:return Nx;case 35668:case 35672:return Fx;case 35669:case 35673:return Bx;case 5125:return zx;case 36294:return Ox;case 36295:return kx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}var lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ax(t.type)}},cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qx(t.type)}},uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},au=/(\w+)(\])?(\[|\.)?/g;function Rf(i,e){i.seq.push(e),i.map[e.id]=e}function Yx(i,e,t){let n=i.name,r=n.length;for(au.lastIndex=0;;){let s=au.exec(n),o=au.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Rf(t,c===void 0?new lu(a,i,e):new cu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new uu(a),Rf(t,h)),t=h}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Yx(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function If(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Zx=37297,Jx=0;function $x(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Pf=new Ke;function Kx(i){dt._getMatrix(Pf,dt.workingColorSpace,i);let e=`mat3( ${Pf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case ws:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Lf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+$x(i.getShaderSource(e),a)}else return s}function jx(i,e){let t=Kx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Qx(i,e){let t;switch(e){case Vh:t="Linear";break;case Gh:t="Reinhard";break;case Hh:t="Cineon";break;case Wh:t="ACESFilmic";break;case qh:t="AgX";break;case Yh:t="Neutral";break;case Xh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var El=new z;function ev(){dt.getLuminanceCoefficients(El);let i=El.x.toFixed(4),e=El.y.toFixed(4),t=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function nv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function iv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function po(i){return i!==""}function Df(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(i){return i.replace(rv,ov)}var sv=new Map;function ov(i,e){let t=tt[e];if(t===void 0){let n=sv.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return hu(t)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(i){return i.replace(av,lv)}function lv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ff(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function cv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===La?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function uv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zi:case Ji:e="ENVMAP_TYPE_CUBE";break;case ao:e="ENVMAP_TYPE_CUBE_UV";break}return e}function hv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ji:e="ENVMAP_MODE_REFRACTION";break}return e}function fv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case oo:e="ENVMAP_BLENDING_MULTIPLY";break;case Oh:e="ENVMAP_BLENDING_MIX";break;case kh:e="ENVMAP_BLENDING_ADD";break}return e}function dv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function pv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=cv(t),c=uv(t),u=hv(t),h=fv(t),f=dv(t),d=tv(t),g=nv(s),x=r.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(po).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(po).join(`
`),p.length>0&&(p+=`
`)):(m=[Ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),p=[Ff(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pi?"#define TONE_MAPPING":"",t.toneMapping!==pi?tt.tonemapping_pars_fragment:"",t.toneMapping!==pi?Qx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,jx("linearToOutputTexel",t.outputColorSpace),ev(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),o=hu(o),o=Df(o,t),o=Uf(o,t),a=hu(a),a=Df(a,t),a=Uf(a,t),o=Nf(o),a=Nf(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=b+m+o,_=b+p+a,S=If(r,r.VERTEX_SHADER,T),w=If(r,r.FRAGMENT_SHADER,_);r.attachShader(x,S),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(M){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(x)||"",C=r.getShaderInfoLog(S)||"",L=r.getShaderInfoLog(w)||"",N=P.trim(),I=C.trim(),F=L.trim(),U=!0,k=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,S,w);else{let G=Lf(r,S,"vertex"),$=Lf(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+N+`
`+G+`
`+$)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(I===""||F==="")&&(k=!1);k&&(M.diagnostics={runnable:U,programLog:N,vertexShader:{log:I,prefix:m},fragmentShader:{log:F,prefix:p}})}r.deleteShader(S),r.deleteShader(w),E=new jr(r,x),v=iv(r,x)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,Zx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=w,this}var mv=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new du(e),t.set(e,n)),n}},du=class{constructor(e){this.id=mv++,this.code=e,this.usedTimes=0}};function gv(i,e,t,n,r,s,o){let a=new Nr,l=new fu,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,y,M,P,C){let L=P.fog,N=C.geometry,I=v.isMeshStandardMaterial?P.environment:null,F=(v.isMeshStandardMaterial?t:e).get(v.envMap||I),U=F&&F.mapping===ao?F.image.height:null,k=g[v.type];v.precision!==null&&(d=r.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let G=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,$=G!==void 0?G.length:0,q=0;N.morphAttributes.position!==void 0&&(q=1),N.morphAttributes.normal!==void 0&&(q=2),N.morphAttributes.color!==void 0&&(q=3);let j,fe,ae,Y;if(k){let rt=ni[k];j=rt.vertexShader,fe=rt.fragmentShader}else j=v.vertexShader,fe=v.fragmentShader,l.update(v),ae=l.getVertexShaderID(v),Y=l.getFragmentShaderID(v);let ee=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),he=C.isInstancedMesh===!0,oe=C.isBatchedMesh===!0,ie=!!v.map,ze=!!v.matcap,O=!!F,je=!!v.aoMap,_e=!!v.lightMap,Ne=!!v.bumpMap,ge=!!v.normalMap,lt=!!v.displacementMap,pe=!!v.emissiveMap,Ie=!!v.metalnessMap,at=!!v.roughnessMap,Ye=v.anisotropy>0,B=v.clearcoat>0,R=v.dispersion>0,Z=v.iridescence>0,J=v.sheen>0,re=v.transmission>0,ne=Ye&&!!v.anisotropyMap,Fe=B&&!!v.clearcoatMap,le=B&&!!v.clearcoatNormalMap,Ce=B&&!!v.clearcoatRoughnessMap,Pe=Z&&!!v.iridescenceMap,ce=Z&&!!v.iridescenceThicknessMap,we=J&&!!v.sheenColorMap,Ge=J&&!!v.sheenRoughnessMap,Ue=!!v.specularMap,Te=!!v.specularColorMap,Ze=!!v.specularIntensityMap,V=re&&!!v.transmissionMap,ue=re&&!!v.thicknessMap,ye=!!v.gradientMap,Me=!!v.alphaMap,de=v.alphaTest>0,se=!!v.alphaHash,Le=!!v.extensions,Je=pi;v.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Je=i.toneMapping);let Mt={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:j,fragmentShader:fe,defines:v.defines,customVertexShaderID:ae,customFragmentShaderID:Y,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:oe,batchingColor:oe&&C._colorsTexture!==null,instancing:he,instancingColor:he&&C.instanceColor!==null,instancingMorph:he&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Gi,alphaToCoverage:!!v.alphaToCoverage,map:ie,matcap:ze,envMap:O,envMapMode:O&&F.mapping,envMapCubeUVHeight:U,aoMap:je,lightMap:_e,bumpMap:Ne,normalMap:ge,displacementMap:f&&lt,emissiveMap:pe,normalMapObjectSpace:ge&&v.normalMapType===jh,normalMapTangentSpace:ge&&v.normalMapType===wl,metalnessMap:Ie,roughnessMap:at,anisotropy:Ye,anisotropyMap:ne,clearcoat:B,clearcoatMap:Fe,clearcoatNormalMap:le,clearcoatRoughnessMap:Ce,dispersion:R,iridescence:Z,iridescenceMap:Pe,iridescenceThicknessMap:ce,sheen:J,sheenColorMap:we,sheenRoughnessMap:Ge,specularMap:Ue,specularColorMap:Te,specularIntensityMap:Ze,transmission:re,transmissionMap:V,thicknessMap:ue,gradientMap:ye,opaque:v.transparent===!1&&v.blending===ki&&v.alphaToCoverage===!1,alphaMap:Me,alphaTest:de,alphaHash:se,combine:v.combine,mapUv:ie&&x(v.map.channel),aoMapUv:je&&x(v.aoMap.channel),lightMapUv:_e&&x(v.lightMap.channel),bumpMapUv:Ne&&x(v.bumpMap.channel),normalMapUv:ge&&x(v.normalMap.channel),displacementMapUv:lt&&x(v.displacementMap.channel),emissiveMapUv:pe&&x(v.emissiveMap.channel),metalnessMapUv:Ie&&x(v.metalnessMap.channel),roughnessMapUv:at&&x(v.roughnessMap.channel),anisotropyMapUv:ne&&x(v.anisotropyMap.channel),clearcoatMapUv:Fe&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:we&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(v.sheenRoughnessMap.channel),specularMapUv:Ue&&x(v.specularMap.channel),specularColorMapUv:Te&&x(v.specularColorMap.channel),specularIntensityMapUv:Ze&&x(v.specularIntensityMap.channel),transmissionMapUv:V&&x(v.transmissionMap.channel),thicknessMapUv:ue&&x(v.thicknessMap.channel),alphaMapUv:Me&&x(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ge||Ye),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(ie||Me),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:te,skinning:C.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:q,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:Je,decodeVideoTexture:ie&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===Tt,decodeVideoTextureEmissive:pe&&v.emissiveMap.isVideoTexture===!0&&dt.getTransfer(v.emissiveMap.colorSpace)===Tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ft,flipSided:v.side===Zt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Le&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&v.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function p(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let M in v.defines)y.push(M),y.push(v.defines[M]);return v.isRawShaderMaterial===!1&&(b(y,v),T(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function b(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function T(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let y=g[v.type],M;if(y){let P=ni[y];M=uf.clone(P.uniforms)}else M=v.uniforms;return M}function S(v,y){let M;for(let P=0,C=u.length;P<C;P++){let L=u[P];if(L.cacheKey===y){M=L,++M.usedTimes;break}}return M===void 0&&(M=new pv(i,y,v,s),u.push(M)),M}function w(v){if(--v.usedTimes===0){let y=u.indexOf(v);u[y]=u[u.length-1],u.pop(),v.destroy()}}function A(v){l.remove(v)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:E}}function xv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function vv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Bf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||vv),n.length>1&&n.sort(f||Bf),r.length>1&&r.sort(f||Bf)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function yv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new zf,i.set(n,[o])):r>=s.length?(o=new zf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _v(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new ve};break;case"SpotLight":t={position:new z,direction:new z,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Mv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var bv=0;function Sv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function wv(i){let e=new _v,t=Mv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let r=new z,s=new Xe,o=new Xe;function a(c){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,b=0,T=0,_=0,S=0,w=0,A=0;c.sort(Sv);for(let v=0,y=c.length;v<y;v++){let M=c[v],P=M.color,C=M.intensity,L=M.distance,N=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=P.r*C,h+=P.g*C,f+=P.b*C;else if(M.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(M.sh.coefficients[I],C);A++}else if(M.isDirectionalLight){let I=e.get(M);if(I.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let F=M.shadow,U=t.get(M);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=M.shadow.matrix,b++}n.directional[d]=I,d++}else if(M.isSpotLight){let I=e.get(M);I.position.setFromMatrixPosition(M.matrixWorld),I.color.copy(P).multiplyScalar(C),I.distance=L,I.coneCos=Math.cos(M.angle),I.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),I.decay=M.decay,n.spot[x]=I;let F=M.shadow;if(M.map&&(n.spotLightMap[S]=M.map,S++,F.updateMatrices(M),M.castShadow&&w++),n.spotLightMatrix[x]=F.matrix,M.castShadow){let U=t.get(M);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=N,_++}x++}else if(M.isRectAreaLight){let I=e.get(M);I.color.copy(P).multiplyScalar(C),I.halfWidth.set(M.width*.5,0,0),I.halfHeight.set(0,M.height*.5,0),n.rectArea[m]=I,m++}else if(M.isPointLight){let I=e.get(M);if(I.color.copy(M.color).multiplyScalar(M.intensity),I.distance=M.distance,I.decay=M.decay,M.castShadow){let F=M.shadow,U=t.get(M);U.shadowIntensity=F.intensity,U.shadowBias=F.bias,U.shadowNormalBias=F.normalBias,U.shadowRadius=F.radius,U.shadowMapSize=F.mapSize,U.shadowCameraNear=F.camera.near,U.shadowCameraFar=F.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=M.shadow.matrix,T++}n.point[g]=I,g++}else if(M.isHemisphereLight){let I=e.get(M);I.skyColor.copy(M.color).multiplyScalar(C),I.groundColor.copy(M.groundColor).multiplyScalar(C),n.hemi[p]=I,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let E=n.hash;(E.directionalLength!==d||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==p||E.numDirectionalShadows!==b||E.numPointShadows!==T||E.numSpotShadows!==_||E.numSpotMaps!==S||E.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=_+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,E.directionalLength=d,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=p,E.numDirectionalShadows=b,E.numPointShadows=T,E.numSpotShadows=_,E.numSpotMaps=S,E.numLightProbes=A,n.version=bv++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let T=c[p];if(T.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),h++}else if(T.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),d++}else if(T.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(T.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Of(i){let e=new wv(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Tv(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Of(i),e.set(r,[a])):s>=o.length?(a=new Of(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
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
}`;function Cv(i,e,t){let n=new kr,r=new be,s=new be,o=new ot,a=new _a({depthPacking:Kh}),l=new Ma,c={},u=t.maxTextureSize,h={[hi]:Zt,[Zt]:hi,[ft]:ft},f=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Av,fragmentShader:Ev}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new st;g.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fc;let p=this.type;this.render=function(w,A,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),P=i.state;P.setBlending(di),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=p!==Qn&&this.type===Qn,L=p===Qn&&this.type!==Qn;for(let N=0,I=w.length;N<I;N++){let F=w[N],U=F.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let k=U.getFrameExtents();if(r.multiply(k),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,U.mapSize.y=s.y)),U.map===null||C===!0||L===!0){let $=this.type!==Qn?{minFilter:an,magFilter:an}:{};U.map!==null&&U.map.dispose(),U.map=new Mn(r.x,r.y,$),U.map.texture.name=F.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let G=U.getViewportCount();for(let $=0;$<G;$++){let q=U.getViewport($);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),P.viewport(o),U.updateMatrices(F,$),n=U.getFrustum(),_(A,E,U.camera,F,this.type)}U.isPointLightShadow!==!0&&this.type===Qn&&b(U,E),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,y,M)};function b(w,A){let E=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Mn(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,E,f,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,E,d,x,null)}function T(w,A,E,v){let y=null,M=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(M!==void 0)y=M;else if(y=E.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let P=y.uuid,C=A.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let N=L[C];N===void 0&&(N=y.clone(),L[C]=N,A.addEventListener("dispose",S)),y=N}if(y.visible=A.visible,y.wireframe=A.wireframe,v===Qn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let P=i.properties.get(y);P.light=E}return y}function _(w,A,E,v,y){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Qn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let C=e.update(w),L=w.material;if(Array.isArray(L)){let N=C.groups;for(let I=0,F=N.length;I<F;I++){let U=N[I],k=L[U.materialIndex];if(k&&k.visible){let G=T(w,k,v,y);w.onBeforeShadow(i,w,A,E,C,G,U),i.renderBufferDirect(E,null,C,G,w,U),w.onAfterShadow(i,w,A,E,C,G,U)}}}else if(L.visible){let N=T(w,L,v,y);w.onBeforeShadow(i,w,A,E,C,N,null),i.renderBufferDirect(E,null,C,N,w,null),w.onAfterShadow(i,w,A,E,C,N,null)}}let P=w.children;for(let C=0,L=P.length;C<L;C++)_(P[C],A,E,v,y)}function S(w){w.target.removeEventListener("dispose",S);for(let E in c){let v=c[E],y=w.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var Rv={[Da]:Ua,[Na]:za,[Fa]:Oa,[Vi]:Ba,[Ua]:Da,[za]:Na,[Oa]:Fa,[Ba]:Vi};function Iv(i,e){function t(){let V=!1,ue=new ot,ye=null,Me=new ot(0,0,0,0);return{setMask:function(de){ye!==de&&!V&&(i.colorMask(de,de,de,de),ye=de)},setLocked:function(de){V=de},setClear:function(de,se,Le,Je,Mt){Mt===!0&&(de*=Je,se*=Je,Le*=Je),ue.set(de,se,Le,Je),Me.equals(ue)===!1&&(i.clearColor(de,se,Le,Je),Me.copy(ue))},reset:function(){V=!1,ye=null,Me.set(-1,0,0,0)}}}function n(){let V=!1,ue=!1,ye=null,Me=null,de=null;return{setReversed:function(se){if(ue!==se){let Le=e.get("EXT_clip_control");se?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ue=se;let Je=de;de=null,this.setClear(Je)}},getReversed:function(){return ue},setTest:function(se){se?ee(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(se){ye!==se&&!V&&(i.depthMask(se),ye=se)},setFunc:function(se){if(ue&&(se=Rv[se]),Me!==se){switch(se){case Da:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case Vi:i.depthFunc(i.LEQUAL);break;case Fa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=se}},setLocked:function(se){V=se},setClear:function(se){de!==se&&(ue&&(se=1-se),i.clearDepth(se),de=se)},reset:function(){V=!1,ye=null,Me=null,de=null,ue=!1}}}function r(){let V=!1,ue=null,ye=null,Me=null,de=null,se=null,Le=null,Je=null,Mt=null;return{setTest:function(rt){V||(rt?ee(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(rt){ue!==rt&&!V&&(i.stencilMask(rt),ue=rt)},setFunc:function(rt,Qe,$t){(ye!==rt||Me!==Qe||de!==$t)&&(i.stencilFunc(rt,Qe,$t),ye=rt,Me=Qe,de=$t)},setOp:function(rt,Qe,$t){(se!==rt||Le!==Qe||Je!==$t)&&(i.stencilOp(rt,Qe,$t),se=rt,Le=Qe,Je=$t)},setLocked:function(rt){V=rt},setClear:function(rt){Mt!==rt&&(i.clearStencil(rt),Mt=rt)},reset:function(){V=!1,ue=null,ye=null,Me=null,de=null,se=null,Le=null,Je=null,Mt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,T=null,_=null,S=null,w=null,A=new ve(0,0,0),E=0,v=!1,y=null,M=null,P=null,C=null,L=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,F=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(U)[1]),I=F>=1):U.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),I=F>=2);let k=null,G={},$=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),j=new ot().fromArray($),fe=new ot().fromArray(q);function ae(V,ue,ye,Me){let de=new Uint8Array(4),se=i.createTexture();i.bindTexture(V,se),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<ye;Le++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(ue+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return se}let Y={};Y[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(i.DEPTH_TEST),o.setFunc(Vi),Ne(!1),ge(Nc),ee(i.CULL_FACE),je(di);function ee(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function te(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function he(V,ue){return h[V]!==ue?(i.bindFramebuffer(V,ue),h[V]=ue,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ue),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function oe(V,ue){let ye=d,Me=!1;if(V){ye=f.get(ue),ye===void 0&&(ye=[],f.set(ue,ye));let de=V.textures;if(ye.length!==de.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Le=de.length;se<Le;se++)ye[se]=i.COLOR_ATTACHMENT0+se;ye.length=de.length,Me=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Me=!0);Me&&i.drawBuffers(ye)}function ie(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let ze={[wi]:i.FUNC_ADD,[bh]:i.FUNC_SUBTRACT,[Sh]:i.FUNC_REVERSE_SUBTRACT};ze[wh]=i.MIN,ze[Th]=i.MAX;let O={[Ah]:i.ZERO,[Eh]:i.ONE,[Ch]:i.SRC_COLOR,[ra]:i.SRC_ALPHA,[Uh]:i.SRC_ALPHA_SATURATE,[Lh]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Rh]:i.ONE_MINUS_SRC_COLOR,[sa]:i.ONE_MINUS_SRC_ALPHA,[Dh]:i.ONE_MINUS_DST_COLOR,[Ph]:i.ONE_MINUS_DST_ALPHA,[Nh]:i.CONSTANT_COLOR,[Fh]:i.ONE_MINUS_CONSTANT_COLOR,[Bh]:i.CONSTANT_ALPHA,[zh]:i.ONE_MINUS_CONSTANT_ALPHA};function je(V,ue,ye,Me,de,se,Le,Je,Mt,rt){if(V===di){x===!0&&(te(i.BLEND),x=!1);return}if(x===!1&&(ee(i.BLEND),x=!0),V!==Mh){if(V!==m||rt!==v){if((p!==wi||_!==wi)&&(i.blendEquation(i.FUNC_ADD),p=wi,_=wi),rt)switch(V){case ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFunc(i.ONE,i.ONE);break;case Bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,T=null,S=null,w=null,A.set(0,0,0),E=0,m=V,v=rt}return}de=de||ue,se=se||ye,Le=Le||Me,(ue!==p||de!==_)&&(i.blendEquationSeparate(ze[ue],ze[de]),p=ue,_=de),(ye!==b||Me!==T||se!==S||Le!==w)&&(i.blendFuncSeparate(O[ye],O[Me],O[se],O[Le]),b=ye,T=Me,S=se,w=Le),(Je.equals(A)===!1||Mt!==E)&&(i.blendColor(Je.r,Je.g,Je.b,Mt),A.copy(Je),E=Mt),m=V,v=!1}function _e(V,ue){V.side===ft?te(i.CULL_FACE):ee(i.CULL_FACE);let ye=V.side===Zt;ue&&(ye=!ye),Ne(ye),V.blending===ki&&V.transparent===!1?je(di):je(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let Me=V.stencilWrite;a.setTest(Me),Me&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),pe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(V){y!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),y=V)}function ge(V){V!==yh?(ee(i.CULL_FACE),V!==M&&(V===Nc?i.cullFace(i.BACK):V===_h?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),M=V}function lt(V){V!==P&&(I&&i.lineWidth(V),P=V)}function pe(V,ue,ye){V?(ee(i.POLYGON_OFFSET_FILL),(C!==ue||L!==ye)&&(i.polygonOffset(ue,ye),C=ue,L=ye)):te(i.POLYGON_OFFSET_FILL)}function Ie(V){V?ee(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function at(V){V===void 0&&(V=i.TEXTURE0+N-1),k!==V&&(i.activeTexture(V),k=V)}function Ye(V,ue,ye){ye===void 0&&(k===null?ye=i.TEXTURE0+N-1:ye=k);let Me=G[ye];Me===void 0&&(Me={type:void 0,texture:void 0},G[ye]=Me),(Me.type!==V||Me.texture!==ue)&&(k!==ye&&(i.activeTexture(ye),k=ye),i.bindTexture(V,ue||Y[V]),Me.type=V,Me.texture=ue)}function B(){let V=G[k];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function R(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function re(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function le(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pe(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ce(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function we(V){j.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),j.copy(V))}function Ge(V){fe.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),fe.copy(V))}function Ue(V,ue){let ye=c.get(ue);ye===void 0&&(ye=new WeakMap,c.set(ue,ye));let Me=ye.get(V);Me===void 0&&(Me=i.getUniformBlockIndex(ue,V.name),ye.set(V,Me))}function Te(V,ue){let Me=c.get(ue).get(V);l.get(ue)!==Me&&(i.uniformBlockBinding(ue,Me,V.__bindingPointIndex),l.set(ue,Me))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},k=null,G={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,T=null,_=null,S=null,w=null,A=new ve(0,0,0),E=0,v=!1,y=null,M=null,P=null,C=null,L=null,j.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:te,bindFramebuffer:he,drawBuffers:oe,useProgram:ie,setBlending:je,setMaterial:_e,setFlipSided:Ne,setCullFace:ge,setLineWidth:lt,setPolygonOffset:pe,setScissorTest:Ie,activeTexture:at,bindTexture:Ye,unbindTexture:B,compressedTexImage2D:R,compressedTexImage3D:Z,texImage2D:Pe,texImage3D:ce,updateUBOMapping:Ue,uniformBlockBinding:Te,texStorage2D:le,texStorage3D:Ce,texSubImage2D:J,texSubImage3D:re,compressedTexSubImage2D:ne,compressedTexSubImage3D:Fe,scissor:we,viewport:Ge,reset:Ze}}function Pv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,R){return d?new OffscreenCanvas(B,R):Lr("canvas")}function x(B,R,Z){let J=1,re=Ye(B);if((re.width>Z||re.height>Z)&&(J=Z/Math.max(re.width,re.height)),J<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ne=Math.floor(J*re.width),Fe=Math.floor(J*re.height);h===void 0&&(h=g(ne,Fe));let le=R?g(ne,Fe):h;return le.width=ne,le.height=Fe,le.getContext("2d").drawImage(B,0,0,ne,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ne+"x"+Fe+")."),le}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),B;return B}function m(B){return B.generateMipmaps}function p(B){i.generateMipmap(B)}function b(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(B,R,Z,J,re=!1){if(B!==null){if(i[B]!==void 0)return i[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ne=R;if(R===i.RED&&(Z===i.FLOAT&&(ne=i.R32F),Z===i.HALF_FLOAT&&(ne=i.R16F),Z===i.UNSIGNED_BYTE&&(ne=i.R8)),R===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ne=i.R8UI),Z===i.UNSIGNED_SHORT&&(ne=i.R16UI),Z===i.UNSIGNED_INT&&(ne=i.R32UI),Z===i.BYTE&&(ne=i.R8I),Z===i.SHORT&&(ne=i.R16I),Z===i.INT&&(ne=i.R32I)),R===i.RG&&(Z===i.FLOAT&&(ne=i.RG32F),Z===i.HALF_FLOAT&&(ne=i.RG16F),Z===i.UNSIGNED_BYTE&&(ne=i.RG8)),R===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ne=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ne=i.RG16UI),Z===i.UNSIGNED_INT&&(ne=i.RG32UI),Z===i.BYTE&&(ne=i.RG8I),Z===i.SHORT&&(ne=i.RG16I),Z===i.INT&&(ne=i.RG32I)),R===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),Z===i.UNSIGNED_INT&&(ne=i.RGB32UI),Z===i.BYTE&&(ne=i.RGB8I),Z===i.SHORT&&(ne=i.RGB16I),Z===i.INT&&(ne=i.RGB32I)),R===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ne=i.RGBA32UI),Z===i.BYTE&&(ne=i.RGBA8I),Z===i.SHORT&&(ne=i.RGBA16I),Z===i.INT&&(ne=i.RGBA32I)),R===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),R===i.RGBA){let Fe=re?ws:dt.getTransfer(J);Z===i.FLOAT&&(ne=i.RGBA32F),Z===i.HALF_FLOAT&&(ne=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ne=Fe===Tt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(B,R){let Z;return B?R===null||R===Pi||R===Zr?Z=i.DEPTH24_STENCIL8:R===wn?Z=i.DEPTH32F_STENCIL8:R===qr&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Pi||R===Zr?Z=i.DEPTH_COMPONENT24:R===wn?Z=i.DEPTH_COMPONENT32F:R===qr&&(Z=i.DEPTH_COMPONENT16),Z}function S(B,R){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==an&&B.minFilter!==Nn?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function w(B){let R=B.target;R.removeEventListener("dispose",w),E(R),R.isVideoTexture&&u.delete(R)}function A(B){let R=B.target;R.removeEventListener("dispose",A),y(R)}function E(B){let R=n.get(B);if(R.__webglInit===void 0)return;let Z=B.source,J=f.get(Z);if(J){let re=J[R.__cacheKey];re.usedTimes--,re.usedTimes===0&&v(B),Object.keys(J).length===0&&f.delete(Z)}n.remove(B)}function v(B){let R=n.get(B);i.deleteTexture(R.__webglTexture);let Z=B.source,J=f.get(Z);delete J[R.__cacheKey],o.memory.textures--}function y(B){let R=n.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),n.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(R.__webglFramebuffer[J]))for(let re=0;re<R.__webglFramebuffer[J].length;re++)i.deleteFramebuffer(R.__webglFramebuffer[J][re]);else i.deleteFramebuffer(R.__webglFramebuffer[J]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[J])}else{if(Array.isArray(R.__webglFramebuffer))for(let J=0;J<R.__webglFramebuffer.length;J++)i.deleteFramebuffer(R.__webglFramebuffer[J]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let J=0;J<R.__webglColorRenderbuffer.length;J++)R.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[J]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Z=B.textures;for(let J=0,re=Z.length;J<re;J++){let ne=n.get(Z[J]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(Z[J])}n.remove(B)}let M=0;function P(){M=0}function C(){let B=M;return B>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+r.maxTextures),M+=1,B}function L(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function N(B,R){let Z=n.get(B);if(B.isVideoTexture&&Ie(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Z.__version!==B.version){let J=B.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(Z,B,R);return}}else B.isExternalTexture&&(Z.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+R)}function I(B,R){let Z=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Z.__version!==B.version){Y(Z,B,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+R)}function F(B,R){let Z=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Z.__version!==B.version){Y(Z,B,R);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+R)}function U(B,R){let Z=n.get(B);if(B.version>0&&Z.__version!==B.version){ee(Z,B,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+R)}let k={[Rr]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[oa]:i.MIRRORED_REPEAT},G={[an]:i.NEAREST,[Jh]:i.NEAREST_MIPMAP_NEAREST,[lo]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[Ga]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},$={[Qh]:i.NEVER,[of]:i.ALWAYS,[ef]:i.LESS,[Yc]:i.LEQUAL,[tf]:i.EQUAL,[sf]:i.GEQUAL,[nf]:i.GREATER,[rf]:i.NOTEQUAL};function q(B,R){if(R.type===wn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Nn||R.magFilter===Ga||R.magFilter===lo||R.magFilter===ti||R.minFilter===Nn||R.minFilter===Ga||R.minFilter===lo||R.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,k[R.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,k[R.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,k[R.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,G[R.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,G[R.minFilter]),R.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,$[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===an||R.minFilter!==lo&&R.minFilter!==ti||R.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function j(B,R){let Z=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",w));let J=R.source,re=f.get(J);re===void 0&&(re={},f.set(J,re));let ne=L(R);if(ne!==B.__cacheKey){re[ne]===void 0&&(re[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),re[ne].usedTimes++;let Fe=re[B.__cacheKey];Fe!==void 0&&(re[B.__cacheKey].usedTimes--,Fe.usedTimes===0&&v(R)),B.__cacheKey=ne,B.__webglTexture=re[ne].texture}return Z}function fe(B,R,Z){return Math.floor(Math.floor(B/Z)/R)}function ae(B,R,Z,J){let ne=B.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,Z,J,R.data);else{ne.sort((ce,we)=>ce.start-we.start);let Fe=0;for(let ce=1;ce<ne.length;ce++){let we=ne[Fe],Ge=ne[ce],Ue=we.start+we.count,Te=fe(Ge.start,R.width,4),Ze=fe(we.start,R.width,4);Ge.start<=Ue+1&&Te===Ze&&fe(Ge.start+Ge.count-1,R.width,4)===Te?we.count=Math.max(we.count,Ge.start+Ge.count-we.start):(++Fe,ne[Fe]=Ge)}ne.length=Fe+1;let le=i.getParameter(i.UNPACK_ROW_LENGTH),Ce=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let ce=0,we=ne.length;ce<we;ce++){let Ge=ne[ce],Ue=Math.floor(Ge.start/4),Te=Math.ceil(Ge.count/4),Ze=Ue%R.width,V=Math.floor(Ue/R.width),ue=Te,ye=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Ze,V,ue,ye,Z,J,R.data)}B.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,le),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function Y(B,R,Z){let J=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(J=i.TEXTURE_3D);let re=j(B,R),ne=R.source;t.bindTexture(J,B.__webglTexture,i.TEXTURE0+Z);let Fe=n.get(ne);if(ne.version!==Fe.__version||re===!0){t.activeTexture(i.TEXTURE0+Z);let le=dt.getPrimaries(dt.workingColorSpace),Ce=R.colorSpace===mn?null:dt.getPrimaries(R.colorSpace),Pe=R.colorSpace===mn||le===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ce=x(R.image,!1,r.maxTextureSize);ce=at(R,ce);let we=s.convert(R.format,R.colorSpace),Ge=s.convert(R.type),Ue=T(R.internalFormat,we,Ge,R.colorSpace,R.isVideoTexture);q(J,R);let Te,Ze=R.mipmaps,V=R.isVideoTexture!==!0,ue=Fe.__version===void 0||re===!0,ye=ne.dataReady,Me=S(R,ce);if(R.isDepthTexture)Ue=_(R.format===Jr,R.type),ue&&(V?t.texStorage2D(i.TEXTURE_2D,1,Ue,ce.width,ce.height):t.texImage2D(i.TEXTURE_2D,0,Ue,ce.width,ce.height,0,we,Ge,null));else if(R.isDataTexture)if(Ze.length>0){V&&ue&&t.texStorage2D(i.TEXTURE_2D,Me,Ue,Ze[0].width,Ze[0].height);for(let de=0,se=Ze.length;de<se;de++)Te=Ze[de],V?ye&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Te.width,Te.height,we,Ge,Te.data):t.texImage2D(i.TEXTURE_2D,de,Ue,Te.width,Te.height,0,we,Ge,Te.data);R.generateMipmaps=!1}else V?(ue&&t.texStorage2D(i.TEXTURE_2D,Me,Ue,ce.width,ce.height),ye&&ae(R,ce,we,Ge)):t.texImage2D(i.TEXTURE_2D,0,Ue,ce.width,ce.height,0,we,Ge,ce.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){V&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Ue,Ze[0].width,Ze[0].height,ce.depth);for(let de=0,se=Ze.length;de<se;de++)if(Te=Ze[de],R.format!==pn)if(we!==null)if(V){if(ye)if(R.layerUpdates.size>0){let Le=tu(Te.width,Te.height,R.format,R.type);for(let Je of R.layerUpdates){let Mt=Te.data.subarray(Je*Le/Te.data.BYTES_PER_ELEMENT,(Je+1)*Le/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Je,Te.width,Te.height,1,we,Mt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Te.width,Te.height,ce.depth,we,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Ue,Te.width,Te.height,ce.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Te.width,Te.height,ce.depth,we,Ge,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Ue,Te.width,Te.height,ce.depth,0,we,Ge,Te.data)}else{V&&ue&&t.texStorage2D(i.TEXTURE_2D,Me,Ue,Ze[0].width,Ze[0].height);for(let de=0,se=Ze.length;de<se;de++)Te=Ze[de],R.format!==pn?we!==null?V?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Te.width,Te.height,we,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Ue,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?ye&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Te.width,Te.height,we,Ge,Te.data):t.texImage2D(i.TEXTURE_2D,de,Ue,Te.width,Te.height,0,we,Ge,Te.data)}else if(R.isDataArrayTexture)if(V){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Ue,ce.width,ce.height,ce.depth),ye)if(R.layerUpdates.size>0){let de=tu(ce.width,ce.height,R.format,R.type);for(let se of R.layerUpdates){let Le=ce.data.subarray(se*de/ce.data.BYTES_PER_ELEMENT,(se+1)*de/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,ce.width,ce.height,1,we,Ge,Le)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,we,Ge,ce.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,ce.width,ce.height,ce.depth,0,we,Ge,ce.data);else if(R.isData3DTexture)V?(ue&&t.texStorage3D(i.TEXTURE_3D,Me,Ue,ce.width,ce.height,ce.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,we,Ge,ce.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,ce.width,ce.height,ce.depth,0,we,Ge,ce.data);else if(R.isFramebufferTexture){if(ue)if(V)t.texStorage2D(i.TEXTURE_2D,Me,Ue,ce.width,ce.height);else{let de=ce.width,se=ce.height;for(let Le=0;Le<Me;Le++)t.texImage2D(i.TEXTURE_2D,Le,Ue,de,se,0,we,Ge,null),de>>=1,se>>=1}}else if(Ze.length>0){if(V&&ue){let de=Ye(Ze[0]);t.texStorage2D(i.TEXTURE_2D,Me,Ue,de.width,de.height)}for(let de=0,se=Ze.length;de<se;de++)Te=Ze[de],V?ye&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,we,Ge,Te):t.texImage2D(i.TEXTURE_2D,de,Ue,we,Ge,Te);R.generateMipmaps=!1}else if(V){if(ue){let de=Ye(ce);t.texStorage2D(i.TEXTURE_2D,Me,Ue,de.width,de.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Ge,ce)}else t.texImage2D(i.TEXTURE_2D,0,Ue,we,Ge,ce);m(R)&&p(J),Fe.__version=ne.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function ee(B,R,Z){if(R.image.length!==6)return;let J=j(B,R),re=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+Z);let ne=n.get(re);if(re.version!==ne.__version||J===!0){t.activeTexture(i.TEXTURE0+Z);let Fe=dt.getPrimaries(dt.workingColorSpace),le=R.colorSpace===mn?null:dt.getPrimaries(R.colorSpace),Ce=R.colorSpace===mn||Fe===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Pe=R.isCompressedTexture||R.image[0].isCompressedTexture,ce=R.image[0]&&R.image[0].isDataTexture,we=[];for(let se=0;se<6;se++)!Pe&&!ce?we[se]=x(R.image[se],!0,r.maxCubemapSize):we[se]=ce?R.image[se].image:R.image[se],we[se]=at(R,we[se]);let Ge=we[0],Ue=s.convert(R.format,R.colorSpace),Te=s.convert(R.type),Ze=T(R.internalFormat,Ue,Te,R.colorSpace),V=R.isVideoTexture!==!0,ue=ne.__version===void 0||J===!0,ye=re.dataReady,Me=S(R,Ge);q(i.TEXTURE_CUBE_MAP,R);let de;if(Pe){V&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ze,Ge.width,Ge.height);for(let se=0;se<6;se++){de=we[se].mipmaps;for(let Le=0;Le<de.length;Le++){let Je=de[Le];R.format!==pn?Ue!==null?V?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,0,0,Je.width,Je.height,Ue,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,Ze,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,0,0,Je.width,Je.height,Ue,Te,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,Ze,Je.width,Je.height,0,Ue,Te,Je.data)}}}else{if(de=R.mipmaps,V&&ue){de.length>0&&Me++;let se=Ye(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Ze,se.width,se.height)}for(let se=0;se<6;se++)if(ce){V?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,we[se].width,we[se].height,Ue,Te,we[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ze,we[se].width,we[se].height,0,Ue,Te,we[se].data);for(let Le=0;Le<de.length;Le++){let Mt=de[Le].image[se].image;V?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,0,0,Mt.width,Mt.height,Ue,Te,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,Ze,Mt.width,Mt.height,0,Ue,Te,Mt.data)}}else{V?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ue,Te,we[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Ze,Ue,Te,we[se]);for(let Le=0;Le<de.length;Le++){let Je=de[Le];V?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,0,0,Ue,Te,Je.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,Ze,Ue,Te,Je.image[se])}}}m(R)&&p(i.TEXTURE_CUBE_MAP),ne.__version=re.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function te(B,R,Z,J,re,ne){let Fe=s.convert(Z.format,Z.colorSpace),le=s.convert(Z.type),Ce=T(Z.internalFormat,Fe,le,Z.colorSpace),Pe=n.get(R),ce=n.get(Z);if(ce.__renderTarget=R,!Pe.__hasExternalTextures){let we=Math.max(1,R.width>>ne),Ge=Math.max(1,R.height>>ne);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ne,Ce,we,Ge,R.depth,0,Fe,le,null):t.texImage2D(re,ne,Ce,we,Ge,0,Fe,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),pe(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,re,ce.__webglTexture,0,lt(R)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,re,ce.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(B,R,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,B),R.depthBuffer){let J=R.depthTexture,re=J&&J.isDepthTexture?J.type:null,ne=_(R.stencilBuffer,re),Fe=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=lt(R);pe(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,ne,R.width,R.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,ne,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ne,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,B)}else{let J=R.textures;for(let re=0;re<J.length;re++){let ne=J[re],Fe=s.convert(ne.format,ne.colorSpace),le=s.convert(ne.type),Ce=T(ne.internalFormat,Fe,le,ne.colorSpace),Pe=lt(R);Z&&pe(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Ce,R.width,R.height):pe(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,Ce,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(B,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(R.depthTexture);J.__renderTarget=R,(!J.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),N(R.depthTexture,0);let re=J.__webglTexture,ne=lt(R);if(R.depthTexture.format===Ir)pe(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(R.depthTexture.format===Jr)pe(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ie(B){let R=n.get(B),Z=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let J=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),J){let re=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,J.removeEventListener("dispose",re)};J.addEventListener("dispose",re),R.__depthDisposeCallback=re}R.__boundDepthTexture=J}if(B.depthTexture&&!R.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let J=B.texture.mipmaps;J&&J.length>0?oe(R.__webglFramebuffer[0],B):oe(R.__webglFramebuffer,B)}else if(Z){R.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[J]),R.__webglDepthbuffer[J]===void 0)R.__webglDepthbuffer[J]=i.createRenderbuffer(),he(R.__webglDepthbuffer[J],B,!1);else{let re=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=R.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ne)}}else{let J=B.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),he(R.__webglDepthbuffer,B,!1);else{let re=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(B,R,Z){let J=n.get(B);R!==void 0&&te(J.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ie(B)}function O(B){let R=B.texture,Z=n.get(B),J=n.get(R);B.addEventListener("dispose",A);let re=B.textures,ne=B.isWebGLCubeRenderTarget===!0,Fe=re.length>1;if(Fe||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=R.version,o.memory.textures++),ne){Z.__webglFramebuffer=[];for(let le=0;le<6;le++)if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer[le]=[];for(let Ce=0;Ce<R.mipmaps.length;Ce++)Z.__webglFramebuffer[le][Ce]=i.createFramebuffer()}else Z.__webglFramebuffer[le]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let le=0;le<R.mipmaps.length;le++)Z.__webglFramebuffer[le]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let le=0,Ce=re.length;le<Ce;le++){let Pe=n.get(re[le]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(B.samples>0&&pe(B)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let le=0;le<re.length;le++){let Ce=re[le];Z.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[le]);let Pe=s.convert(Ce.format,Ce.colorSpace),ce=s.convert(Ce.type),we=T(Ce.internalFormat,Pe,ce,Ce.colorSpace,B.isXRRenderTarget===!0),Ge=lt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,we,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,Z.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),he(Z.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),q(i.TEXTURE_CUBE_MAP,R);for(let le=0;le<6;le++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ce=0;Ce<R.mipmaps.length;Ce++)te(Z.__webglFramebuffer[le][Ce],B,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ce);else te(Z.__webglFramebuffer[le],B,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(R)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let le=0,Ce=re.length;le<Ce;le++){let Pe=re[le],ce=n.get(Pe),we=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(we=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(we,ce.__webglTexture),q(we,Pe),te(Z.__webglFramebuffer,B,Pe,i.COLOR_ATTACHMENT0+le,we,0),m(Pe)&&p(we)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(le=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,J.__webglTexture),q(le,R),R.mipmaps&&R.mipmaps.length>0)for(let Ce=0;Ce<R.mipmaps.length;Ce++)te(Z.__webglFramebuffer[Ce],B,R,i.COLOR_ATTACHMENT0,le,Ce);else te(Z.__webglFramebuffer,B,R,i.COLOR_ATTACHMENT0,le,0);m(R)&&p(le),t.unbindTexture()}B.depthBuffer&&ie(B)}function je(B){let R=B.textures;for(let Z=0,J=R.length;Z<J;Z++){let re=R[Z];if(m(re)){let ne=b(B),Fe=n.get(re).__webglTexture;t.bindTexture(ne,Fe),p(ne),t.unbindTexture()}}}let _e=[],Ne=[];function ge(B){if(B.samples>0){if(pe(B)===!1){let R=B.textures,Z=B.width,J=B.height,re=i.COLOR_BUFFER_BIT,ne=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(B),le=R.length>1;if(le)for(let Pe=0;Pe<R.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let Ce=B.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Pe=0;Pe<R.length;Pe++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Pe]);let ce=n.get(R[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,Z,J,0,0,Z,J,re,i.NEAREST),l===!0&&(_e.length=0,Ne.length=0,_e.push(i.COLOR_ATTACHMENT0+Pe),B.depthBuffer&&B.resolveDepthBuffer===!1&&(_e.push(ne),Ne.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Pe=0;Pe<R.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Pe]);let ce=n.get(R[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,ce,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let R=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function lt(B){return Math.min(r.maxSamples,B.samples)}function pe(B){let R=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ie(B){let R=o.render.frame;u.get(B)!==R&&(u.set(B,R),B.update())}function at(B,R){let Z=B.colorSpace,J=B.format,re=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Z!==Gi&&Z!==mn&&(dt.getTransfer(Z)===Tt?(J!==pn||re!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),R}function Ye(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=P,this.setTexture2D=N,this.setTexture2DArray=I,this.setTexture3D=F,this.setTextureCube=U,this.rebindTextures=ze,this.setupRenderTarget=O,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=te,this.useMultisampledRTT=pe}function Lv(i,e){function t(n,r=mn){let s,o=dt.getTransfer(r);if(n===Vn)return i.UNSIGNED_BYTE;if(n===Wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kc)return i.BYTE;if(n===Vc)return i.SHORT;if(n===qr)return i.UNSIGNED_SHORT;if(n===Ha)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Yr)return i.HALF_FLOAT;if(n===Wc)return i.ALPHA;if(n===Xc)return i.RGB;if(n===pn)return i.RGBA;if(n===Ir)return i.DEPTH_COMPONENT;if(n===Jr)return i.DEPTH_STENCIL;if(n===qa)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===qc)return i.RG;if(n===Za)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===co||n===uo||n===ho||n===fo)if(o===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===co)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===co)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ka||n===ja||n===Qa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$a)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===tl||n===nl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===el||n===tl)return o===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===nl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===il||n===rl||n===sl||n===ol||n===al||n===ll||n===cl||n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===il)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===al)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ml)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xl||n===vl||n===yl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xl)return o===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_l||n===Ml||n===bl||n===Sl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===_l)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:Dv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends fi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new pu,p={},b=t.getContextAttributes(),T=null,_=null,S=[],w=[],A=new be,E=null,v=new qt;v.viewport=new ot;let y=new qt;y.viewport=new ot;let M=[v,y],P=new Pa,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=S[Y];return ee===void 0&&(ee=new Fr,S[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=S[Y];return ee===void 0&&(ee=new Fr,S[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=S[Y];return ee===void 0&&(ee=new Fr,S[Y]=ee),ee.getHandSpace()};function N(Y){let ee=w.indexOf(Y.inputSource);if(ee===-1)return;let te=S[ee];te!==void 0&&(te.update(Y.inputSource,Y.frame,c||o),te.dispatchEvent({type:Y.type,data:Y.inputSource}))}function I(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",F);for(let Y=0;Y<S.length;Y++){let ee=w[Y];ee!==null&&(w[Y]=null,S[Y].disconnect(ee))}C=null,L=null,m.reset();for(let Y in p)delete p[Y];e.setRenderTarget(T),d=null,f=null,h=null,r=null,_=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",I),r.addEventListener("inputsourceschange",F),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,he=null,oe=null;b.depth&&(oe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=b.stencil?Jr:Ir,he=b.stencil?Zr:Pi);let ie={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ie),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Mn(f.textureWidth,f.textureHeight,{format:pn,type:Vn,depthTexture:new Bs(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let te={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Mn(d.framebufferWidth,d.framebufferHeight,{format:pn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(Y){for(let ee=0;ee<Y.removed.length;ee++){let te=Y.removed[ee],he=w.indexOf(te);he>=0&&(w[he]=null,S[he].disconnect(te))}for(let ee=0;ee<Y.added.length;ee++){let te=Y.added[ee],he=w.indexOf(te);if(he===-1){for(let ie=0;ie<S.length;ie++)if(ie>=w.length){w.push(te),he=ie;break}else if(w[ie]===null){w[ie]=te,he=ie;break}if(he===-1)break}let oe=S[he];oe&&oe.connect(te)}}let U=new z,k=new z;function G(Y,ee,te){U.setFromMatrixPosition(ee.matrixWorld),k.setFromMatrixPosition(te.matrixWorld);let he=U.distanceTo(k),oe=ee.projectionMatrix.elements,ie=te.projectionMatrix.elements,ze=oe[14]/(oe[10]-1),O=oe[14]/(oe[10]+1),je=(oe[9]+1)/oe[5],_e=(oe[9]-1)/oe[5],Ne=(oe[8]-1)/oe[0],ge=(ie[8]+1)/ie[0],lt=ze*Ne,pe=ze*ge,Ie=he/(-Ne+ge),at=Ie*-Ne;if(ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(at),Y.translateZ(Ie),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),oe[10]===-1)Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Ye=ze+Ie,B=O+Ie,R=lt-at,Z=pe+(he-at),J=je*O/B*Ye,re=_e*O/B*Ye;Y.projectionMatrix.makePerspective(R,Z,J,re,Ye,B),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function $(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ee=Y.near,te=Y.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(te=m.depthFar)),P.near=y.near=v.near=ee,P.far=y.far=v.far=te,(C!==P.near||L!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),C=P.near,L=P.far),P.layers.mask=Y.layers.mask|6,v.layers.mask=P.layers.mask&3,y.layers.mask=P.layers.mask&5;let he=Y.parent,oe=P.cameras;$(P,he);for(let ie=0;ie<oe.length;ie++)$(oe[ie],he);oe.length===2?G(P,v,y):P.projectionMatrix.copy(v.projectionMatrix),q(Y,P,he)};function q(Y,ee,te){te===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(te.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Pr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Y){return p[Y]};let j=null;function fe(Y,ee){if(u=ee.getViewerPose(c||o),g=ee,u!==null){let te=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let he=!1;te.length!==P.cameras.length&&(P.cameras.length=0,he=!0);for(let O=0;O<te.length;O++){let je=te[O],_e=null;if(d!==null)_e=d.getViewport(je);else{let ge=h.getViewSubImage(f,je);_e=ge.viewport,O===0&&(e.setRenderTargetTextures(_,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(_))}let Ne=M[O];Ne===void 0&&(Ne=new qt,Ne.layers.enable(O),Ne.viewport=new ot,M[O]=Ne),Ne.matrix.fromArray(je.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(je.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(_e.x,_e.y,_e.width,_e.height),O===0&&(P.matrix.copy(Ne.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),he===!0&&P.cameras.push(Ne)}let oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let O=h.getDepthInformation(te[0]);O&&O.isValid&&O.texture&&m.init(O,r.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let O=0;O<te.length;O++){let je=te[O].camera;if(je){let _e=p[je];_e||(_e=new zs,p[je]=_e);let Ne=h.getCameraImage(je);_e.sourceTexture=Ne}}}}for(let te=0;te<S.length;te++){let he=w[te],oe=S[te];he!==null&&oe!==void 0&&oe.update(he,ee,c||o)}j&&j(Y,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let ae=new kf;ae.setAnimationLoop(fe),this.setAnimationLoop=function(Y){j=Y},this.dispose=function(){}}},ji=new ln,Nv=new Xe;function Fv(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Kc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,b,T,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Zt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Zt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),T=b.envMap,_=b.envMapRotation;T&&(m.envMap.value=T,ji.copy(_),ji.x*=-1,ji.y*=-1,ji.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),m.envMapRotation.value.setFromMatrix4(Nv.makeRotationFromEuler(ji)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Zt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Bv(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,T){let _=T.program;n.uniformBlockBinding(b,_)}function c(b,T){let _=r[b.id];_===void 0&&(g(b),_=u(b),r[b.id]=_,b.addEventListener("dispose",m));let S=T.program;n.updateUBOMapping(b,S);let w=e.render.frame;s[b.id]!==w&&(f(b),s[b.id]=w)}function u(b){let T=h();b.__bindingPointIndex=T;let _=i.createBuffer(),S=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,_),_}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let T=r[b.id],_=b.uniforms,S=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,A=_.length;w<A;w++){let E=Array.isArray(_[w])?_[w]:[_[w]];for(let v=0,y=E.length;v<y;v++){let M=E[v];if(d(M,w,v,S)===!0){let P=M.__offset,C=Array.isArray(M.value)?M.value:[M.value],L=0;for(let N=0;N<C.length;N++){let I=C[N],F=x(I);typeof I=="number"||typeof I=="boolean"?(M.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,P+L,M.__data)):I.isMatrix3?(M.__data[0]=I.elements[0],M.__data[1]=I.elements[1],M.__data[2]=I.elements[2],M.__data[3]=0,M.__data[4]=I.elements[3],M.__data[5]=I.elements[4],M.__data[6]=I.elements[5],M.__data[7]=0,M.__data[8]=I.elements[6],M.__data[9]=I.elements[7],M.__data[10]=I.elements[8],M.__data[11]=0):(I.toArray(M.__data,L),L+=F.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,T,_,S){let w=b.value,A=T+"_"+_;if(S[A]===void 0)return typeof w=="number"||typeof w=="boolean"?S[A]=w:S[A]=w.clone(),!0;{let E=S[A];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return S[A]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function g(b){let T=b.uniforms,_=0,S=16;for(let A=0,E=T.length;A<E;A++){let v=Array.isArray(T[A])?T[A]:[T[A]];for(let y=0,M=v.length;y<M;y++){let P=v[y],C=Array.isArray(P.value)?P.value:[P.value];for(let L=0,N=C.length;L<N;L++){let I=C[L],F=x(I),U=_%S,k=U%F.boundary,G=U+k;_+=k,G!==0&&S-G<F.storage&&(_+=S-G),P.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=F.storage}}}let w=_%S;return w>0&&(_+=S-w),b.__size=_,b.__cache={},this}function x(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function m(b){let T=b.target;T.removeEventListener("dispose",m);let _=o.indexOf(T.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function p(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Rl=class{constructor(e={}){let{canvas:t=af(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,S=!1;this._outputColorSpace=xt;let w=0,A=0,E=null,v=-1,y=null,M=new ot,P=new ot,C=null,L=new ve(0),N=0,I=t.width,F=t.height,U=1,k=null,G=null,$=new ot(0,0,I,F),q=new ot(0,0,I,F),j=!1,fe=new kr,ae=!1,Y=!1,ee=new Xe,te=new z,he=new ot,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ie=!1;function ze(){return E===null?U:1}let O=n;function je(D,H){return t.getContext(D,H)}try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",de,!1),O===null){let H="webgl2";if(O=je(H,D),O===null)throw je(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let _e,Ne,ge,lt,pe,Ie,at,Ye,B,R,Z,J,re,ne,Fe,le,Ce,Pe,ce,we,Ge,Ue,Te,Ze;function V(){_e=new tx(O),_e.init(),Ue=new Lv(O,_e),Ne=new Zg(O,_e,e,Ue),ge=new Iv(O,_e),Ne.reversedDepthBuffer&&f&&ge.buffers.depth.setReversed(!0),lt=new rx(O),pe=new xv,Ie=new Pv(O,_e,ge,pe,Ne,Ue,lt),at=new $g(_),Ye=new ex(_),B=new um(O),Te=new qg(O,B),R=new nx(O,B,lt,Te),Z=new ox(O,R,B,lt),ce=new sx(O,Ne,Ie),le=new Jg(pe),J=new gv(_,at,Ye,_e,Ne,Te,le),re=new Fv(_,pe),ne=new yv,Fe=new Tv(_e),Pe=new Xg(_,at,Ye,ge,Z,d,l),Ce=new Cv(_,Z,Ne),Ze=new Bv(O,lt,Ne,ge),we=new Yg(O,_e,lt),Ge=new ix(O,_e,lt),lt.programs=J.programs,_.capabilities=Ne,_.extensions=_e,_.properties=pe,_.renderLists=ne,_.shadowMap=Ce,_.state=ge,_.info=lt}V();let ue=new mu(_,O);this.xr=ue,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let D=_e.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=_e.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(D){D!==void 0&&(U=D,this.setSize(I,F,!1))},this.getSize=function(D){return D.set(I,F)},this.setSize=function(D,H,K=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=D,F=H,t.width=Math.floor(D*U),t.height=Math.floor(H*U),K===!0&&(t.style.width=D+"px",t.style.height=H+"px"),this.setViewport(0,0,D,H)},this.getDrawingBufferSize=function(D){return D.set(I*U,F*U).floor()},this.setDrawingBufferSize=function(D,H,K){I=D,F=H,U=K,t.width=Math.floor(D*K),t.height=Math.floor(H*K),this.setViewport(0,0,D,H)},this.getCurrentViewport=function(D){return D.copy(M)},this.getViewport=function(D){return D.copy($)},this.setViewport=function(D,H,K,Q){D.isVector4?$.set(D.x,D.y,D.z,D.w):$.set(D,H,K,Q),ge.viewport(M.copy($).multiplyScalar(U).round())},this.getScissor=function(D){return D.copy(q)},this.setScissor=function(D,H,K,Q){D.isVector4?q.set(D.x,D.y,D.z,D.w):q.set(D,H,K,Q),ge.scissor(P.copy(q).multiplyScalar(U).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(D){ge.setScissorTest(j=D)},this.setOpaqueSort=function(D){k=D},this.setTransparentSort=function(D){G=D},this.getClearColor=function(D){return D.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(D=!0,H=!0,K=!0){let Q=0;if(D){let X=!1;if(E!==null){let me=E.texture.format;X=me===Ja||me===Za||me===Ya}if(X){let me=E.texture.type,Ae=me===Vn||me===Pi||me===qr||me===Zr||me===Wa||me===Xa,De=Pe.getClearColor(),Re=Pe.getClearAlpha(),Oe=De.r,We=De.g,ke=De.b;Ae?(g[0]=Oe,g[1]=We,g[2]=ke,g[3]=Re,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=Oe,x[1]=We,x[2]=ke,x[3]=Re,O.clearBufferiv(O.COLOR,0,x))}else Q|=O.COLOR_BUFFER_BIT}H&&(Q|=O.DEPTH_BUFFER_BIT),K&&(Q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Pe.dispose(),ne.dispose(),Fe.dispose(),pe.dispose(),at.dispose(),Ye.dispose(),Z.dispose(),Te.dispose(),Ze.dispose(),J.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",$t),ue.removeEventListener("sessionend",Lt),xn.stop()};function ye(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let D=lt.autoReset,H=Ce.enabled,K=Ce.autoUpdate,Q=Ce.needsUpdate,X=Ce.type;V(),lt.autoReset=D,Ce.enabled=H,Ce.autoUpdate=K,Ce.needsUpdate=Q,Ce.type=X}function de(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function se(D){let H=D.target;H.removeEventListener("dispose",se),Le(H)}function Le(D){Je(D),pe.remove(D)}function Je(D){let H=pe.get(D).programs;H!==void 0&&(H.forEach(function(K){J.releaseProgram(K)}),D.isShaderMaterial&&J.releaseShaderCache(D))}this.renderBufferDirect=function(D,H,K,Q,X,me){H===null&&(H=oe);let Ae=X.isMesh&&X.matrixWorld.determinant()<0,De=So(D,H,K,Q,X);ge.setMaterial(Q,Ae);let Re=K.index,Oe=1;if(Q.wireframe===!0){if(Re=R.getWireframeAttribute(K),Re===void 0)return;Oe=2}let We=K.drawRange,ke=K.attributes.position,nt=We.start*Oe,gt=(We.start+We.count)*Oe;me!==null&&(nt=Math.max(nt,me.start*Oe),gt=Math.min(gt,(me.start+me.count)*Oe)),Re!==null?(nt=Math.max(nt,0),gt=Math.min(gt,Re.count)):ke!=null&&(nt=Math.max(nt,0),gt=Math.min(gt,ke.count));let Dt=gt-nt;if(Dt<0||Dt===1/0)return;Te.setup(X,Q,De,K,Re);let Et,bt=we;if(Re!==null&&(Et=B.get(Re),bt=Ge,bt.setIndex(Et)),X.isMesh)Q.wireframe===!0?(ge.setLineWidth(Q.wireframeLinewidth*ze()),bt.setMode(O.LINES)):bt.setMode(O.TRIANGLES);else if(X.isLine){let He=Q.linewidth;He===void 0&&(He=1),ge.setLineWidth(He*ze()),X.isLineSegments?bt.setMode(O.LINES):X.isLineLoop?bt.setMode(O.LINE_LOOP):bt.setMode(O.LINE_STRIP)}else X.isPoints?bt.setMode(O.POINTS):X.isSprite&&bt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Dr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(_e.get("WEBGL_multi_draw"))bt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let He=X._multiDrawStarts,Rt=X._multiDrawCounts,ct=X._multiDrawCount,Xt=Re?B.get(Re).bytesPerElement:1,Zn=pe.get(Q).currentProgram.getUniforms();for(let W=0;W<ct;W++)Zn.setValue(O,"_gl_DrawID",W),bt.render(He[W]/Xt,Rt[W])}else if(X.isInstancedMesh)bt.renderInstances(nt,Dt,X.count);else if(K.isInstancedBufferGeometry){let He=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Rt=Math.min(K.instanceCount,He);bt.renderInstances(nt,Dt,Rt)}else bt.render(nt,Dt)};function Mt(D,H,K){D.transparent===!0&&D.side===ft&&D.forceSinglePass===!1?(D.side=Zt,D.needsUpdate=!0,Ui(D,H,K),D.side=hi,D.needsUpdate=!0,Ui(D,H,K),D.side=ft):Ui(D,H,K)}this.compile=function(D,H,K=null){K===null&&(K=D),p=Fe.get(K),p.init(H),T.push(p),K.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),D!==K&&D.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let Q=new Set;return D.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let me=X.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){let De=me[Ae];Mt(De,K,X),Q.add(De)}else Mt(me,K,X),Q.add(me)}),p=T.pop(),Q},this.compileAsync=function(D,H,K=null){let Q=this.compile(D,H,K);return new Promise(X=>{function me(){if(Q.forEach(function(Ae){pe.get(Ae).currentProgram.isReady()&&Q.delete(Ae)}),Q.size===0){X(D);return}setTimeout(me,10)}_e.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let rt=null;function Qe(D){rt&&rt(D)}function $t(){xn.stop()}function Lt(){xn.start()}let xn=new kf;xn.setAnimationLoop(Qe),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(D){rt=D,ue.setAnimationLoop(D),D===null?xn.stop():xn.start()},ue.addEventListener("sessionstart",$t),ue.addEventListener("sessionend",Lt),this.render=function(D,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(H),H=ue.getCamera()),D.isScene===!0&&D.onBeforeRender(_,D,H,E),p=Fe.get(D,T.length),p.init(H),T.push(p),ee.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),fe.setFromProjectionMatrix(ee,Dn,H.reversedDepth),Y=this.localClippingEnabled,ae=le.init(this.clippingPlanes,Y),m=ne.get(D,b.length),m.init(),b.push(m),ue.enabled===!0&&ue.isPresenting===!0){let me=_.xr.getDepthSensingMesh();me!==null&&ir(me,H,-1/0,_.sortObjects)}ir(D,H,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(k,G),ie=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,ie&&Pe.addToRenderList(m,D),this.info.render.frame++,ae===!0&&le.beginShadows();let K=p.state.shadowsArray;Ce.render(K,D,H),ae===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=m.opaque,X=m.transmissive;if(p.setupLights(),H.isArrayCamera){let me=H.cameras;if(X.length>0)for(let Ae=0,De=me.length;Ae<De;Ae++){let Re=me[Ae];qn(Q,X,D,Re)}ie&&Pe.render(D);for(let Ae=0,De=me.length;Ae<De;Ae++){let Re=me[Ae];rr(m,D,Re,Re.viewport)}}else X.length>0&&qn(Q,X,D,H),ie&&Pe.render(D),rr(m,D,H);E!==null&&A===0&&(Ie.updateMultisampleRenderTarget(E),Ie.updateRenderTargetMipmap(E)),D.isScene===!0&&D.onAfterRender(_,D,H),Te.resetDefaultState(),v=-1,y=null,T.pop(),T.length>0?(p=T[T.length-1],ae===!0&&le.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ir(D,H,K,Q){if(D.visible===!1)return;if(D.layers.test(H.layers)){if(D.isGroup)K=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(H);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||fe.intersectsSprite(D)){Q&&he.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ee);let Ae=Z.update(D),De=D.material;De.visible&&m.push(D,Ae,De,K,he.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||fe.intersectsObject(D))){let Ae=Z.update(D),De=D.material;if(Q&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),he.copy(D.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),he.copy(Ae.boundingSphere.center)),he.applyMatrix4(D.matrixWorld).applyMatrix4(ee)),Array.isArray(De)){let Re=Ae.groups;for(let Oe=0,We=Re.length;Oe<We;Oe++){let ke=Re[Oe],nt=De[ke.materialIndex];nt&&nt.visible&&m.push(D,Ae,nt,K,he.z,ke)}}else De.visible&&m.push(D,Ae,De,K,he.z,null)}}let me=D.children;for(let Ae=0,De=me.length;Ae<De;Ae++)ir(me[Ae],H,K,Q)}function rr(D,H,K,Q){let X=D.opaque,me=D.transmissive,Ae=D.transparent;p.setupLightsView(K),ae===!0&&le.setGlobalState(_.clippingPlanes,K),Q&&ge.viewport(M.copy(Q)),X.length>0&&Yn(X,H,K),me.length>0&&Yn(me,H,K),Ae.length>0&&Yn(Ae,H,K),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function qn(D,H,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new Mn(1,1,{generateMipmaps:!0,type:_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float")?Yr:Vn,minFilter:ti,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let me=p.state.transmissionRenderTarget[Q.id],Ae=Q.viewport||M;me.setSize(Ae.z*_.transmissionResolutionScale,Ae.w*_.transmissionResolutionScale);let De=_.getRenderTarget(),Re=_.getActiveCubeFace(),Oe=_.getActiveMipmapLevel();_.setRenderTarget(me),_.getClearColor(L),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),ie&&Pe.render(K);let We=_.toneMapping;_.toneMapping=pi;let ke=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),ae===!0&&le.setGlobalState(_.clippingPlanes,Q),Yn(D,K,Q),Ie.updateMultisampleRenderTarget(me),Ie.updateRenderTargetMipmap(me),_e.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let gt=0,Dt=H.length;gt<Dt;gt++){let Et=H[gt],bt=Et.object,He=Et.geometry,Rt=Et.material,ct=Et.group;if(Rt.side===ft&&bt.layers.test(Q.layers)){let Xt=Rt.side;Rt.side=Zt,Rt.needsUpdate=!0,vn(bt,K,Q,He,Rt,ct),Rt.side=Xt,Rt.needsUpdate=!0,nt=!0}}nt===!0&&(Ie.updateMultisampleRenderTarget(me),Ie.updateRenderTargetMipmap(me))}_.setRenderTarget(De,Re,Oe),_.setClearColor(L,N),ke!==void 0&&(Q.viewport=ke),_.toneMapping=We}function Yn(D,H,K){let Q=H.isScene===!0?H.overrideMaterial:null;for(let X=0,me=D.length;X<me;X++){let Ae=D[X],De=Ae.object,Re=Ae.geometry,Oe=Ae.group,We=Ae.material;We.allowOverride===!0&&Q!==null&&(We=Q),De.layers.test(K.layers)&&vn(De,H,K,Re,We,Oe)}}function vn(D,H,K,Q,X,me){D.onBeforeRender(_,H,K,Q,X,me),D.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),X.onBeforeRender(_,H,K,Q,D,me),X.transparent===!0&&X.side===ft&&X.forceSinglePass===!1?(X.side=Zt,X.needsUpdate=!0,_.renderBufferDirect(K,H,Q,X,D,me),X.side=hi,X.needsUpdate=!0,_.renderBufferDirect(K,H,Q,X,D,me),X.side=ft):_.renderBufferDirect(K,H,Q,X,D,me),D.onAfterRender(_,H,K,Q,X,me)}function Ui(D,H,K){H.isScene!==!0&&(H=oe);let Q=pe.get(D),X=p.state.lights,me=p.state.shadowsArray,Ae=X.state.version,De=J.getParameters(D,X.state,me,H,K),Re=J.getProgramCacheKey(De),Oe=Q.programs;Q.environment=D.isMeshStandardMaterial?H.environment:null,Q.fog=H.fog,Q.envMap=(D.isMeshStandardMaterial?Ye:at).get(D.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&D.envMap===null?H.environmentRotation:D.envMapRotation,Oe===void 0&&(D.addEventListener("dispose",se),Oe=new Map,Q.programs=Oe);let We=Oe.get(Re);if(We!==void 0){if(Q.currentProgram===We&&Q.lightsStateVersion===Ae)return sr(D,De),We}else De.uniforms=J.getUniforms(D),D.onBeforeCompile(De,_),We=J.acquireProgram(De,Re),Oe.set(Re,We),Q.uniforms=De.uniforms;let ke=Q.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ke.clippingPlanes=le.uniform),sr(D,De),Q.needsLights=ss(D),Q.lightsStateVersion=Ae,Q.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.directionalShadowMap.value=X.state.directionalShadowMap,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotShadowMap.value=X.state.spotShadowMap,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMap.value=X.state.pointShadowMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=We,Q.uniformsList=null,We}function rs(D){if(D.uniformsList===null){let H=D.currentProgram.getUniforms();D.uniformsList=jr.seqWithValue(H.seq,D.uniforms)}return D.uniformsList}function sr(D,H){let K=pe.get(D);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function So(D,H,K,Q,X){H.isScene!==!0&&(H=oe),Ie.resetTextureUnits();let me=H.fog,Ae=Q.isMeshStandardMaterial?H.environment:null,De=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Gi,Re=(Q.isMeshStandardMaterial?Ye:at).get(Q.envMap||Ae),Oe=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,We=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),ke=!!K.morphAttributes.position,nt=!!K.morphAttributes.normal,gt=!!K.morphAttributes.color,Dt=pi;Q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Dt=_.toneMapping);let Et=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,bt=Et!==void 0?Et.length:0,He=pe.get(Q),Rt=p.state.lights;if(ae===!0&&(Y===!0||D!==y)){let St=D===y&&Q.id===v;le.setState(Q,D,St)}let ct=!1;Q.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Rt.state.version||He.outputColorSpace!==De||X.isBatchedMesh&&He.batching===!1||!X.isBatchedMesh&&He.batching===!0||X.isBatchedMesh&&He.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&He.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&He.instancing===!1||!X.isInstancedMesh&&He.instancing===!0||X.isSkinnedMesh&&He.skinning===!1||!X.isSkinnedMesh&&He.skinning===!0||X.isInstancedMesh&&He.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&He.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&He.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&He.instancingMorph===!1&&X.morphTexture!==null||He.envMap!==Re||Q.fog===!0&&He.fog!==me||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==le.numPlanes||He.numIntersection!==le.numIntersection)||He.vertexAlphas!==Oe||He.vertexTangents!==We||He.morphTargets!==ke||He.morphNormals!==nt||He.morphColors!==gt||He.toneMapping!==Dt||He.morphTargetsCount!==bt)&&(ct=!0):(ct=!0,He.__version=Q.version);let Xt=He.currentProgram;ct===!0&&(Xt=Ui(Q,H,X));let Zn=!1,W=!1,xe=!1,Be=Xt.getUniforms(),$e=He.uniforms;if(ge.useProgram(Xt.program)&&(Zn=!0,W=!0,xe=!0),Q.id!==v&&(v=Q.id,W=!0),Zn||y!==D){ge.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Be.setValue(O,"projectionMatrix",D.projectionMatrix),Be.setValue(O,"viewMatrix",D.matrixWorldInverse);let ut=Be.map.cameraPosition;ut!==void 0&&ut.setValue(O,te.setFromMatrixPosition(D.matrixWorld)),Ne.logarithmicDepthBuffer&&Be.setValue(O,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Be.setValue(O,"isOrthographic",D.isOrthographicCamera===!0),y!==D&&(y=D,W=!0,xe=!0)}if(X.isSkinnedMesh){Be.setOptional(O,X,"bindMatrix"),Be.setOptional(O,X,"bindMatrixInverse");let St=X.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),Be.setValue(O,"boneTexture",St.boneTexture,Ie))}X.isBatchedMesh&&(Be.setOptional(O,X,"batchingTexture"),Be.setValue(O,"batchingTexture",X._matricesTexture,Ie),Be.setOptional(O,X,"batchingIdTexture"),Be.setValue(O,"batchingIdTexture",X._indirectTexture,Ie),Be.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&Be.setValue(O,"batchingColorTexture",X._colorsTexture,Ie));let et=K.morphAttributes;if((et.position!==void 0||et.normal!==void 0||et.color!==void 0)&&ce.update(X,K,Xt),(W||He.receiveShadow!==X.receiveShadow)&&(He.receiveShadow=X.receiveShadow,Be.setValue(O,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&($e.envMap.value=Re,$e.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&H.environment!==null&&($e.envMapIntensity.value=H.environmentIntensity),W&&(Be.setValue(O,"toneMappingExposure",_.toneMappingExposure),He.needsLights&&Hl($e,xe),me&&Q.fog===!0&&re.refreshFogUniforms($e,me),re.refreshMaterialUniforms($e,Q,U,F,p.state.transmissionRenderTarget[D.id]),jr.upload(O,rs(He),$e,Ie)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(jr.upload(O,rs(He),$e,Ie),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Be.setValue(O,"center",X.center),Be.setValue(O,"modelViewMatrix",X.modelViewMatrix),Be.setValue(O,"normalMatrix",X.normalMatrix),Be.setValue(O,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let St=Q.uniformsGroups;for(let ut=0,Jn=St.length;ut<Jn;ut++){let nn=St[ut];Ze.update(nn,Xt),Ze.bind(nn,Xt)}}return Xt}function Hl(D,H){D.ambientLightColor.needsUpdate=H,D.lightProbe.needsUpdate=H,D.directionalLights.needsUpdate=H,D.directionalLightShadows.needsUpdate=H,D.pointLights.needsUpdate=H,D.pointLightShadows.needsUpdate=H,D.spotLights.needsUpdate=H,D.spotLightShadows.needsUpdate=H,D.rectAreaLights.needsUpdate=H,D.hemisphereLights.needsUpdate=H}function ss(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(D,H,K){let Q=pe.get(D);Q.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),pe.get(D.texture).__webglTexture=H,pe.get(D.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:K,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,H){let K=pe.get(D);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0};let os=O.createFramebuffer();this.setRenderTarget=function(D,H=0,K=0){E=D,w=H,A=K;let Q=!0,X=null,me=!1,Ae=!1;if(D){let Re=pe.get(D);if(Re.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(O.FRAMEBUFFER,null),Q=!1;else if(Re.__webglFramebuffer===void 0)Ie.setupRenderTarget(D);else if(Re.__hasExternalTextures)Ie.rebindTextures(D,pe.get(D.texture).__webglTexture,pe.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let ke=D.depthTexture;if(Re.__boundDepthTexture!==ke){if(ke!==null&&pe.has(ke)&&(D.width!==ke.image.width||D.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(D)}}let Oe=D.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ae=!0);let We=pe.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(We[H])?X=We[H][K]:X=We[H],me=!0):D.samples>0&&Ie.useMultisampledRTT(D)===!1?X=pe.get(D).__webglMultisampledFramebuffer:Array.isArray(We)?X=We[K]:X=We,M.copy(D.viewport),P.copy(D.scissor),C=D.scissorTest}else M.copy($).multiplyScalar(U).floor(),P.copy(q).multiplyScalar(U).floor(),C=j;if(K!==0&&(X=os),ge.bindFramebuffer(O.FRAMEBUFFER,X)&&Q&&ge.drawBuffers(D,X),ge.viewport(M),ge.scissor(P),ge.setScissorTest(C),me){let Re=pe.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+H,Re.__webglTexture,K)}else if(Ae){let Re=H;for(let Oe=0;Oe<D.textures.length;Oe++){let We=pe.get(D.textures[Oe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Oe,We.__webglTexture,K,Re)}}else if(D!==null&&K!==0){let Re=pe.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Re.__webglTexture,K)}v=-1},this.readRenderTargetPixels=function(D,H,K,Q,X,me,Ae,De=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=pe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ae!==void 0&&(Re=Re[Ae]),Re){ge.bindFramebuffer(O.FRAMEBUFFER,Re);try{let Oe=D.textures[De],We=Oe.format,ke=Oe.type;if(!Ne.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=D.width-Q&&K>=0&&K<=D.height-X&&(D.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+De),O.readPixels(H,K,Q,X,Ue.convert(We),Ue.convert(ke),me))}finally{let Oe=E!==null?pe.get(E).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(D,H,K,Q,X,me,Ae,De=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=pe.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ae!==void 0&&(Re=Re[Ae]),Re)if(H>=0&&H<=D.width-Q&&K>=0&&K<=D.height-X){ge.bindFramebuffer(O.FRAMEBUFFER,Re);let Oe=D.textures[De],We=Oe.format,ke=Oe.type;if(!Ne.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,nt),O.bufferData(O.PIXEL_PACK_BUFFER,me.byteLength,O.STREAM_READ),D.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+De),O.readPixels(H,K,Q,X,Ue.convert(We),Ue.convert(ke),0);let gt=E!==null?pe.get(E).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,gt);let Dt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await lf(O,Dt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,nt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,me),O.deleteBuffer(nt),O.deleteSync(Dt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,H=null,K=0){let Q=Math.pow(2,-K),X=Math.floor(D.image.width*Q),me=Math.floor(D.image.height*Q),Ae=H!==null?H.x:0,De=H!==null?H.y:0;Ie.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Ae,De,X,me),ge.unbindTexture()};let Wl=O.createFramebuffer(),or=O.createFramebuffer();this.copyTextureToTexture=function(D,H,K=null,Q=null,X=0,me=null){me===null&&(X!==0?(Dr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=X,X=0):me=0);let Ae,De,Re,Oe,We,ke,nt,gt,Dt,Et=D.isCompressedTexture?D.mipmaps[me]:D.image;if(K!==null)Ae=K.max.x-K.min.x,De=K.max.y-K.min.y,Re=K.isBox3?K.max.z-K.min.z:1,Oe=K.min.x,We=K.min.y,ke=K.isBox3?K.min.z:0;else{let et=Math.pow(2,-X);Ae=Math.floor(Et.width*et),De=Math.floor(Et.height*et),D.isDataArrayTexture?Re=Et.depth:D.isData3DTexture?Re=Math.floor(Et.depth*et):Re=1,Oe=0,We=0,ke=0}Q!==null?(nt=Q.x,gt=Q.y,Dt=Q.z):(nt=0,gt=0,Dt=0);let bt=Ue.convert(H.format),He=Ue.convert(H.type),Rt;H.isData3DTexture?(Ie.setTexture3D(H,0),Rt=O.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ie.setTexture2DArray(H,0),Rt=O.TEXTURE_2D_ARRAY):(Ie.setTexture2D(H,0),Rt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);let ct=O.getParameter(O.UNPACK_ROW_LENGTH),Xt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Zn=O.getParameter(O.UNPACK_SKIP_PIXELS),W=O.getParameter(O.UNPACK_SKIP_ROWS),xe=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Et.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Et.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Oe),O.pixelStorei(O.UNPACK_SKIP_ROWS,We),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ke);let Be=D.isDataArrayTexture||D.isData3DTexture,$e=H.isDataArrayTexture||H.isData3DTexture;if(D.isDepthTexture){let et=pe.get(D),St=pe.get(H),ut=pe.get(et.__renderTarget),Jn=pe.get(St.__renderTarget);ge.bindFramebuffer(O.READ_FRAMEBUFFER,ut.__webglFramebuffer),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,Jn.__webglFramebuffer);for(let nn=0;nn<Re;nn++)Be&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pe.get(D).__webglTexture,X,ke+nn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,pe.get(H).__webglTexture,me,Dt+nn)),O.blitFramebuffer(Oe,We,Ae,De,nt,gt,Ae,De,O.DEPTH_BUFFER_BIT,O.NEAREST);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||D.isRenderTargetTexture||pe.has(D)){let et=pe.get(D),St=pe.get(H);ge.bindFramebuffer(O.READ_FRAMEBUFFER,Wl),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,or);for(let ut=0;ut<Re;ut++)Be?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,et.__webglTexture,X,ke+ut):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,et.__webglTexture,X),$e?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.__webglTexture,me,Dt+ut):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,St.__webglTexture,me),X!==0?O.blitFramebuffer(Oe,We,Ae,De,nt,gt,Ae,De,O.COLOR_BUFFER_BIT,O.NEAREST):$e?O.copyTexSubImage3D(Rt,me,nt,gt,Dt+ut,Oe,We,Ae,De):O.copyTexSubImage2D(Rt,me,nt,gt,Oe,We,Ae,De);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else $e?D.isDataTexture||D.isData3DTexture?O.texSubImage3D(Rt,me,nt,gt,Dt,Ae,De,Re,bt,He,Et.data):H.isCompressedArrayTexture?O.compressedTexSubImage3D(Rt,me,nt,gt,Dt,Ae,De,Re,bt,Et.data):O.texSubImage3D(Rt,me,nt,gt,Dt,Ae,De,Re,bt,He,Et):D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,me,nt,gt,Ae,De,bt,He,Et.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,me,nt,gt,Et.width,Et.height,bt,Et.data):O.texSubImage2D(O.TEXTURE_2D,me,nt,gt,Ae,De,bt,He,Et);O.pixelStorei(O.UNPACK_ROW_LENGTH,ct),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Xt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Zn),O.pixelStorei(O.UNPACK_SKIP_ROWS,W),O.pixelStorei(O.UNPACK_SKIP_IMAGES,xe),me===0&&H.generateMipmaps&&O.generateMipmap(Rt),ge.unbindTexture()},this.initRenderTarget=function(D){pe.get(D).__webglFramebuffer===void 0&&Ie.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Ie.setTextureCube(D,0):D.isData3DTexture?Ie.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Ie.setTexture2DArray(D,0):Ie.setTexture2D(D,0),ge.unbindTexture()},this.resetState=function(){w=0,A=0,E=null,ge.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var zv=`
  vec3 surf=abs(cross(dFdx(vLocal),dFdy(vLocal)));
  vec2 metres=surf.y>max(surf.x,surf.z)?vec2(vLocal.x,vLocal.z):vec2(surf.x>surf.z?vLocal.z:vLocal.x,-vLocal.y);
  vec2 stoneUv=metres/uSize;
  vec3 albedo=texture2D(map,stoneUv).rgb;
  diffuseColor.rgb*=albedo;
`,Ov=`
  vec3 relief=texture2D(uDetail,stoneUv).rgb;
  vec3 dp1=dFdx(-vViewPosition),dp2=dFdy(-vViewPosition);
  vec2 uv1=dFdx(stoneUv),uv2=dFdy(stoneUv);
  vec3 U=cross(dp2,normal),V=cross(normal,dp1);
  vec3 along=U*uv1.x+V*uv2.x,across=U*uv1.y+V*uv2.y;
  float scale=inversesqrt(max(1.e-15,max(dot(along,along),dot(across,across))));
  vec2 slope=(relief.rg-.5)*1.97;
  normal=normalize(normal+scale*(slope.x*along+slope.y*across)*faceDirection);
  diffuseColor.rgb*=mix(.53,1.12,relief.b);
`,kv=`
  varying vec3 vLocal;
  uniform float uMode;
  uniform float uSize;
  float variation(vec2 p){
     vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
     q+=dot(q,q.yzx+33.33);
     return fract((q.x+q.y)*q.z);
  }
  float patina(vec2 p){
     vec2 b=floor(p),f=fract(p);f=f*f*(3.-2.*f);
     return mix(mix(variation(b),variation(b+vec2(1.,0.)),f.x),mix(variation(b+vec2(0.,1.)),variation(b+1.),f.x),f.y);
  }
`,Vv=`
  float stoneAge=.47*patina(metres*.49)+.28*patina(metres*.12)+.25*patina(metres*3.1);
  diffuseColor.rgb*=mix(vec3(.55,.53,.52),vec3(1.43,1.41,1.49),stoneAge);
  float moisture=1.-smoothstep(.0,1.34,vLocal.y+stoneAge*.68);
  diffuseColor.rgb*=1.-moisture*.44;
  diffuseColor.rgb*=mix(vec3(.79,.88,1.11),vec3(1.07,1.02,.92),smoothstep(.19,.87,vColor.r));
`,Gv=`
  vec2 dTile=mat2(.707,.707,-.707,.707)*vLocal.xz/1.45;
  float tileID=mod(floor(dTile.x)+floor(dTile.y),2.);
  vec2 f=abs(fract(dTile)-.5);
  float widthLine=clamp(fwidth(dTile.x)+fwidth(dTile.y),.002,.08)*.42;
  float line=smoothstep(.493-widthLine,.499+widthLine,max(f.x,f.y));
  float wear=variation(floor(dTile)+.01);
  vec3 dark=vec3(.36,.44,.55),ivory=vec3(1.34,1.37,1.36);
  diffuseColor.rgb*=mix(dark,ivory,tileID)*(.81+.28*wear)*(1.-line*.65);
  vec3 glass=texture2D(uPrism,floorUv).rgb;
  vec3 caustic=pow(glass,vec3(1.28))*vec3(1.44,1.20,1.49);
  diffuseColor.rgb*=.88+.67*caustic;
`,Hv=`
  vec2 floorUv=clamp((vLocal.xz-uExtent.xy)/uExtent.zw,0.,1.);
  vec3 shadowMapValue=texture2D(uGround,floorUv).rgb;
  float aoGround=clamp(shadowMapValue.g,.12,1.);
  diffuseColor.rgb*=mix(vec3(.036,.073,.102),vec3(1.05),aoGround*aoGround);
`,Wv=`
  float gloss=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);
  vec3 polish=vec3(.094,.133,.16)*(.36+.34*wear+.34*tileID);
  outgoingLight+=aoGround*(caustic*(.27+.54*diffuseColor.rgb)+polish*gloss*(1.-line));
`,Xv=`
  float brush=patina(vLocal.xz*.32);
  float wet=smoothstep(.37,.84,.79*brush+.21*patina(vLocal.xz*1.41));
  diffuseColor.rgb*=1.08-.31*wet;
`,qv=`
  float shine=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.8);
  vec3 reflected=mix(vec3(.16,.233,.325),vec3(.048,.068,.142),uMode);
  float pools=shadowMapValue.b;
  outgoingLight+=aoGround*shine*(.04+wet*.91)*reflected;
  outgoingLight+=uMode*aoGround*pools*vec3(1.,.51,.155)*(.025+diffuseColor.rgb*1.49+shine*(.035+wet*.22));
`,Yv=`
  float depth=min(abs(vLocal.x+65.),abs(vLocal.z-20.));
  float landmark=(1.-smoothstep(25.,31.,abs(vLocal.z)))*(1.-smoothstep(57.,78.,abs(vLocal.x)));
  float column=mix(vLocal.x,vLocal.z,step(abs(vLocal.x+65.),abs(vLocal.z-19.)));
  float spread=max(.71,.8+.084*vLocal.y);
  float dist=abs(mod(column+5.23,9.95)-4.975)/spread;
  float pool=exp(-dist*dist*.49)*smoothstep(-2.,4.,vLocal.y);
  float taper=exp(-max(.0,vLocal.y-11.)*.035);
  float wash=(.25+1.12*pool)*taper*(.5+.5*landmark);
  outgoingLight+=diffuseColor.rgb*uMode*vec3(1.98,1.08,.38)*wash*(.69+.31*stoneAge);
`,Zv=`
  float lift=.5+.5*smoothstep(1.,23.,vLocal.y);
  float stripe=sin(.59*(vLocal.x+.55*vLocal.y)+1.2);
  float bright=pow(abs(stripe),3.)*lift;
  float shade=smoothstep(0.,6.,vLocal.y);
  outgoingLight*=mix(vec3(.63,.78,1.05),vec3(1.02,1.02,1.10),shade);
  outgoingLight+=diffuseColor.rgb*(vec3(.19,.217,.34)*bright+vec3(.098,.082,.062)*lift);
`,Jv=`
  vec3 ray=normalize(vLocal-cameraPosition);
  vec3 wall=normalize(cross(dFdx(vLocal),dFdy(vLocal)));
  vec3 reflected=reflect(ray,wall);
  vec2 panePos=vec2(dot(vLocal.xz,vec2(.71,.71)),vLocal.y)*vec2(3.1,2.38);
  vec2 pane=mat2(.707,.707,-.707,.707)*panePos;
  vec2 centre=abs(fract(pane)-.5);
  vec2 edge=smoothstep(vec2(.464)-fwidth(pane)*.4,vec2(.5)+fwidth(pane)*.4,centre);
  float mask=(1.-max(edge.x,edge.y))*(1.-smoothstep(.17,.48,fwidth(pane.x)));
  float silver=.42+.41*smoothstep(.12,.77,reflected.y)+.17*patina(reflected.xz*5.);
  float sky=smoothstep(.05,.46,reflected.y+.06*patina(vLocal.xz*.41));
  float tint=variation(floor(pane));
  vec3 skyColour=mix(vec3(.015,.023,.032),vec3(.086,.145,.218),sky);
  skyColour=mix(skyColour,vec3(.20,.096,.067),uMode*.72);
  outgoingLight+=skyColour*silver*(.28+mask*(.53+.26*tint))*(1.-.95*uMode);
  outgoingLight*=.95+.05*mask;
`,$v=`
  vec3 viewDir=normalize(vLocal-cameraPosition);
  vec3 worldN=normalize(cross(dFdx(vLocal),dFdy(vLocal)));
  vec3 reflected=reflect(viewDir,worldN);
  float treeLine=.225+.18*patina(reflected.xz*7.91);
  float skyMix=smoothstep(treeLine-.095,treeLine+.092,reflected.y);
  float city=.16+.18*patina(reflected.xz*20.);
  float lightOn=step(.49,variation(floor(vec2(vLocal.x*.28+vLocal.z*.28,vLocal.y*.214))));
  vec3 mirror=mix(vec3(.046,.060,.064)*city,vec3(.19,.28,.40)*(.58+.42*reflected.y),skyMix);
  vec2 pane=abs(vGameUv-.5);
  vec2 delta=max(fwidth(vGameUv)*.56,vec2(.0002));
  float crossX=1.-smoothstep(.013-delta.x,.017+delta.x,pane.x);
  float crossY=1.-smoothstep(.009-delta.y,.011+delta.y,abs(pane.y-.16));
  float frame=max(max(crossX,crossY),smoothstep(.451,.486,max(pane.x,pane.y)));
  float drape=smoothstep(.22,.40,pane.x+.10*sin(vGameUv.y*5.2));
  float pleat=.68+.34*cos(vGameUv.x*63.);
  float sheer=.13*drape*pleat*(1.-skyMix*.74);
  outgoingLight+=mirror*(.78-.56*uMode)+vec3(1.,.49,.17)*lightOn*uMode*.61;
  outgoingLight+=vec3(.97,.71,.46)*sheer;
  vec3 trim=mix(vec3(.265,.247,.202),vec3(.057,.044,.036),uMode);
  outgoingLight=mix(outgoingLight,trim,frame*.81);
`,Kv=`
  float warp=sin(vLocal.x*446.)*sin(vLocal.z*411.);
  float visible=1.-smoothstep(1.5,4.,length(cameraPosition-vLocal));
  float fibres=sin((vLocal.x+vLocal.z)*81.);
  diffuseColor.rgb*=.95+visible*(.19*warp+.08*fibres);
`,jv=`
  vec2 grainUv=metres*vec2(1.1,13.);
  float woodgrain=patina(grainUv+patina(metres*2.7)*1.5);
  diffuseColor.rgb*=.76+.74*woodgrain;
  diffuseColor.rgb+=vec3(.019,.007,.002)*woodgrain;
`;function Xf(i,e,t,n,r,s,o,a){let l=a==="street"||a==="aisle";a&&(i.customProgramCacheKey=()=>a+Number(r.interior)+ +!!n,i.onBeforeCompile=c=>{c.vertexShader=`varying vec3 vLocal;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vLocal=position;`),c.fragmentShader=kv+c.fragmentShader,Object.assign(c.uniforms,{uSize:{value:o},uMode:t});let u=o?zv:"",h="";a==="lancet"?(u="#include <map_fragment>",h=Jv):a==="glass"?(c.vertexShader=`varying vec2 vGameUv;
`+c.vertexShader.replace("vLocal=position;","vLocal=position;vGameUv=uv;"),c.fragmentShader=`varying vec2 vGameUv;
`+c.fragmentShader,h=$v):a==="seat"?u=Kv:a==="timber"?u+=jv:a==="jaumont"?(u+=Vv,h=r.interior?Zv:Yv):l?(c.uniforms.uExtent={value:r.extent},c.uniforms.uGround={value:r.floor},c.fragmentShader=`uniform sampler2D uGround;uniform vec4 uExtent;
`+c.fragmentShader,u+=Hv,a==="aisle"?(c.uniforms.uPrism={value:r.prism},c.fragmentShader=`uniform sampler2D uPrism;
`+c.fragmentShader,u+=Gv,h=Wv):(u+=Xv,h=qv),s.apply(c)):a.startsWith("flag")&&(c.vertexShader=`varying vec2 vGameUv;
`+c.vertexShader.replace("vLocal=position;","vLocal=position;vGameUv=uv;"),c.fragmentShader=`varying vec2 vGameUv;
`+c.fragmentShader,u=e==="FlagTex_France"?"diffuseColor.rgb*=vGameUv.x<.333?vec3(.022,.095,.35):vGameUv.x>.666?vec3(.73,.03,.068):vec3(1.);":"diffuseColor.rgb*=vGameUv.x<.5?vec3(.985):vec3(.018);"),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",u).replace("#include <opaque_fragment>",h+`
#include <opaque_fragment>`),n&&(c.uniforms.uDetail={value:n},c.fragmentShader=`uniform sampler2D uDetail;
`+c.fragmentShader.replace("#include <normal_fragment_maps>",Ov))})}var gn=Uint8Array,es=Uint16Array,Qv=Int32Array,qf=new gn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Yf=new gn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ey=new gn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Zf=function(i,e){for(var t=new es(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new Qv(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Jf=Zf(qf,2),$f=Jf.b,ty=Jf.r;$f[28]=258,ty[258]=28;var Kf=Zf(Yf,0),ny=Kf.b,AM=Kf.r,yu=new es(32768);for(vt=0;vt<32768;++vt)mi=(vt&43690)>>1|(vt&21845)<<1,mi=(mi&52428)>>2|(mi&13107)<<2,mi=(mi&61680)>>4|(mi&3855)<<4,yu[vt]=((mi&65280)>>8|(mi&255)<<8)>>1;var mi,vt,mo=(function(i,e,t){for(var n=i.length,r=0,s=new es(e);r<n;++r)i[r]&&++s[i[r]-1];var o=new es(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new es(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],u=e-i[r],h=o[i[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[yu[h]>>l]=c}else for(a=new es(n),r=0;r<n;++r)i[r]&&(a[r]=yu[o[i[r]-1]++]>>15-i[r]);return a}),go=new gn(288);for(vt=0;vt<144;++vt)go[vt]=8;var vt;for(vt=144;vt<256;++vt)go[vt]=9;var vt;for(vt=256;vt<280;++vt)go[vt]=7;var vt;for(vt=280;vt<288;++vt)go[vt]=8;var vt,jf=new gn(32);for(vt=0;vt<32;++vt)jf[vt]=5;var vt;var iy=mo(go,9,1);var ry=mo(jf,5,1),xu=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Gn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},vu=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},sy=function(i){return(i+7)/8|0},oy=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new gn(i.subarray(e,t))};var ay=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Hn=function(i,e,t){var n=new Error(e||ay[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Hn),!t)throw n;return n},ly=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new gn(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new gn(r*3));var c=function(ie){var ze=t.length;if(ie>ze){var O=new gn(Math.max(ze*2,ie));O.set(t),t=O}},u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,g=e.d,x=e.m,m=e.n,p=r*8;do{if(!d){u=Gn(i,h,1);var b=Gn(i,h+1,3);if(h+=3,b)if(b==1)d=iy,g=ry,x=9,m=5;else if(b==2){var w=Gn(i,h,31)+257,A=Gn(i,h+10,15)+4,E=w+Gn(i,h+5,31)+1;h+=14;for(var v=new gn(E),y=new gn(19),M=0;M<A;++M)y[ey[M]]=Gn(i,h+M*3,7);h+=A*3;for(var P=xu(y),C=(1<<P)-1,L=mo(y,P,1),M=0;M<E;){var N=L[Gn(i,h,C)];h+=N&15;var T=N>>4;if(T<16)v[M++]=T;else{var I=0,F=0;for(T==16?(F=3+Gn(i,h,3),h+=2,I=v[M-1]):T==17?(F=3+Gn(i,h,7),h+=3):T==18&&(F=11+Gn(i,h,127),h+=7);F--;)v[M++]=I}}var U=v.subarray(0,w),k=v.subarray(w);x=xu(U),m=xu(k),d=mo(U,x,1),g=mo(k,m,1)}else Hn(1);else{var T=sy(h)+4,_=i[T-4]|i[T-3]<<8,S=T+_;if(S>r){l&&Hn(0);break}a&&c(f+_),t.set(i.subarray(T,S),f),e.b=f+=_,e.p=h=S*8,e.f=u;continue}if(h>p){l&&Hn(0);break}}a&&c(f+131072);for(var G=(1<<x)-1,$=(1<<m)-1,q=h;;q=h){var I=d[vu(i,h)&G],j=I>>4;if(h+=I&15,h>p){l&&Hn(0);break}if(I||Hn(2),j<256)t[f++]=j;else if(j==256){q=h,d=null;break}else{var fe=j-254;if(j>264){var M=j-257,ae=qf[M];fe=Gn(i,h,(1<<ae)-1)+$f[M],h+=ae}var Y=g[vu(i,h)&$],ee=Y>>4;Y||Hn(3),h+=Y&15;var k=ny[ee];if(ee>3){var ae=Yf[ee];k+=vu(i,h)&(1<<ae)-1,h+=ae}if(h>p){l&&Hn(0);break}a&&c(f+131072);var te=f+fe;if(f<k){var he=s-k,oe=Math.min(k,te);for(he+f<0&&Hn(3);f<oe;++f)t[f]=n[he+f]}for(;f<te;++f)t[f]=t[f-k]}}e.l=d,e.p=q,e.b=f,e.f=u,d&&(u=1,e.m=x,e.d=g,e.n=m)}while(!u);return f!=t.length&&o?oy(t,0,f):t.subarray(0,f)};var cy=new gn(0);var uy=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Hn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},hy=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function Qf(i,e){var t=uy(i);return t+8>i.length&&Hn(6,"invalid gzip data"),ly(i.subarray(t,-8),{i:2},e&&e.out||new gn(hy(i)),e&&e.dictionary)}var fy=typeof TextDecoder<"u"&&new TextDecoder,dy=0;try{fy.decode(cy,{stream:!0}),dy=1}catch{}var ed=i=>document.getElementById("data-"+i);async function xo(i){let e=ed(i);if(!e){let r=await fetch("./"+i);if(!r.ok)throw new Error("Donn\xE9es absentes \xB7 "+i);return new Uint8Array(await r.arrayBuffer())}let t=atob(e.textContent.trim()),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n}async function gi(i){let e=await xo(i+".gz"),t=e[0]===31&&e[1]===139?Qf(e):e,r=4+new DataView(t.buffer,t.byteOffset,t.byteLength).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,r)));function o(a,[l,c]){return new a(t.buffer,t.byteOffset+r+l,c)}return{data:s,a:o}}async function td(i){let e="textures/"+i+".webp",t=ed(e);return t?"data:image/webp;base64,"+t.textContent.trim():"./"+e}function py(i,e,t,n,r){let s=e.length/3,o=new ro,a=new sn(1,1);o.index=a.index,o.setAttribute("position",a.getAttribute("position")),o.setAttribute("where",new Ei(e,3)),o.instanceCount=s;let l=new Qt({uniforms:{uMode:n,uTick:r,church:{value:Number(t)}},depthWrite:!1,transparent:!0,blending:ei,side:ft,vertexShader:`
    attribute vec3 where;
    uniform float church,uMode,uTick;
    varying vec2 uvLight;
    varying float power;
    void main(){
       uvLight=position.xy*2.;
       vec4 pt=modelViewMatrix*vec4(where,1.);
       float seed=dot(where,vec3(7.5,4.7,1.3));
       float wave=.95+.05*sin(6.7*uTick+seed)+.035*sin(11.9*uTick+seed*3.1);
       float diameter=mix(3.2,.65*wave,church);
       pt.xy+=position.xy*diameter;
       pt.z+=mix(.28,.044,church);
       power=mix(.025+uMode*.66,.5*wave,church)*smoothstep(0.,.9,-pt.z)*(1.-smoothstep(43.,98.,-pt.z));
       gl_Position=projectionMatrix*pt;
    }`,fragmentShader:`
    varying vec2 uvLight;
    varying float power;
    void main(){
       float d=length(uvLight);
       float haze=.30*exp(-5.4*d)+.84*exp(-17.*d*d)+.56*exp(-190.*d*d);
       gl_FragColor=vec4(vec3(1.,.55,.19),power*haze*(1.-smoothstep(.65,1.,d)));
    }`}),c=new qe(o,l);return c.frustumCulled=!1,c.renderOrder=3,i.add(c),c}function my(i){let e=new mt({color:5319963,shininess:16,specular:7753792}),t=new mt({color:15312461,shininess:47,specular:16373624}),n=[],r=[],s=new Wt,o=new Xe,a=new z,l=new z;function c(u,h,f,d,g,x){a.set(h,(d+g)/2,f),l.set(x,g-d,x),u.push(o.compose(a,s,l).clone())}for(let u of[-1.25,-.66,0,.66,1.25]){let h=-8+Math.sin(u)*1.055,f=6.12+Math.cos(u)*1.055;c(n,h,f,3.8,6.23,.084);for(let d of[4.1,4.32,5.86,6.02])c(r,h,f,d-.028,d+.028,.123),c(n,h,f,d+.028,d+.09,.15)}c(n,-8,6.12,6.72,9.23,.108);for(let[u,h]of[[.27,8.52],[.49,7.83],[.75,7.25],[1.68,6.08]])c(r,-8,6.12,h-.04,h+.03,u);for(let[u,h]of[[n,e],[r,t]]){let f=new bn(new hn(.96,1,1,16),h,u.length);u.forEach((d,g)=>f.setMatrixAt(g,d)),i.add(f)}}function gy(i,e){let t=21,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=[];for(let a=0;a<2400;a++)r.push(-54+n()*74,.48+n()*12,n()*22-11);let s=new st;s.setAttribute("position",new Ve(r,3));let o=new Qt({depthWrite:!1,transparent:!0,blending:ei,uniforms:{uTick:e},vertexShader:`
      uniform float uTick;varying float alpha;
      void main(){
        vec3 p=position;
        p.x+=.17*sin(uTick*.26+position.z);
        p.y+=.10*sin(uTick*.65+position.x*16.);
        p.z+=.15*cos(uTick*.52+position.y);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        float random=fract(position.x*39.54+position.z*65.04);
        float beam=.5+.5*cos(.92*(p.x+p.y*.55)+2.6);
        alpha=.39*smoothstep(.04,1.2,-mv.z)*(1.-smoothstep(6.,19.,-mv.z))*random*beam;
        alpha*=.63+.37*sin(uTick*1.35+random*330.);
        gl_PointSize=clamp(8./max(.1,-mv.z),1.,4.);
      }`,fragmentShader:`varying float alpha;
      void main(){gl_FragColor=vec4(1.,.86,.55,alpha*(1.-smoothstep(.0,.49,length(gl_PointCoord-.5))));}`});i.add(new Fs(s,o))}async function nd(i,e,t,n){let r=e==="nef",[{data:s,a:o},a,l]=await Promise.all([gi(e+"-lumiere"),n(e+"-ombre"),r?n("reflets"):null]);a.colorSpace=mn,a.wrapS=a.wrapT=jn;let c={value:0},u=new ot(...s.extent),h=py(i,o(Float32Array,s.flares),r,t,c);r&&(my(i),gy(i,c));let f=matchMedia("(prefers-reduced-motion: reduce)").matches;return{interior:r,floor:a,prism:l,extent:u,tick:c,frame(d){c.value=f?0:d,h.visible=r||t.value>0}}}var _t=(i,e,t,n)=>Math.hypot(i-t,e-n),yt=(i,e,t)=>Math.max(e,Math.min(t,i)),Pt=(i,e,t,n)=>e+(i-e)*Math.exp(-t*n),Wn=i=>Math.atan2(Math.sin(i),Math.cos(i)),ii=(i,e,t,n)=>i+Wn(e-i)*(1-Math.exp(-t*n));async function id(i){let{data:e,a:t}=await gi(i+"-sol"),n=t(Uint8Array,e.clearance),r=t(Int16Array,e.alt),s=1/e.step,o=(x,m)=>{let p=Math.round((x-e.x)*s),b=Math.round((m-e.z)*s);return p<0||b<0||p>=e.w||b>=e.h?-1:p+b*e.w},a=(x,m)=>!!n[o(x,m)];function l(x,m){let p=yt((x-e.x)*s,0,e.w-1.001),b=yt((m-e.z)*s,0,e.h-1.001),T=Math.floor(p)+Math.floor(b)*e.w,_=p%1,S=b%1;return((1-S)*(r[T]*(1-_)+r[T+1]*_)+S*(r[T+e.w]*(1-_)+r[T+1+e.w]*_))*.001}function c(x,m,p){let b=Math.max(1,Math.ceil(Math.hypot(m,p)*s*2));m/=b,p/=b;for(let T=0;T<b;T++){let _=x.x+m,S=x.z+p;a(_,S)?(x.x=_,x.z=S):a(x.x,S)&&(!a(_,x.z)||Math.abs(p)>Math.abs(m))?x.z=S:a(_,x.z)&&(x.x=_)}}function u(x,m,p,b,T){for(let _=.08;_<T;_+=e.step*.72)if(!a(x+p*_,m+b*_))return Math.max(.26,_+.042);return T}let h=-1,f,d;function g(x,m,p,b){let T=o(x,m),_=o(p,b);if(!n[_]||!n[T])return[p,b];let S=[1,-1,e.w,-e.w,e.w+1,e.w-1,-e.w+1,-e.w-1];if(h!==_){h=_,f??=new Uint8Array(n.length),d??=new Int32Array(n.length),f.fill(0),f[_]=9,d[0]=_;let M=0,P=1;for(;M<P;){let C=d[M++];for(let L=0;L<S.length;L++){let N=C+S[L];f[N]||!n[N]||L>=4&&(!n[C+Math.sign(S[L])*e.w]||!n[C+(S[L]%e.w===0?0:L%2?-1:1)])||(d[P++]=N,f[N]=L+1)}}}let w=M=>[e.x+M%e.w*e.step,e.z+Math.floor(M/e.w)*e.step],A=[p,b],E=T,v=!0,y=Math.ceil(_t(x,m,p,b)*s*1.35);for(let M=1;M<y;M++)if(!a(x+(p-x)*M/y,m+(b-m)*M/y)){v=!1;break}if(v)return A;for(let M=1;M<=Math.ceil(4*s)&&E!==_&&f[E];M++){let P=f[E]-1;if(E-=S[P],M%3!==0)continue;let[C,L]=w(E),N=!0;for(let I=1;I<M;I++)if(!a(x+(C-x)*I/M,m+(L-m)*I/M)){N=!1;break}if(!N)break;A=[C,L]}return A}return{motion:c,clear:a,height:l,guidance:g,camera:u}}function sd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new st,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=rd(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=rd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function rd(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new pt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var Ll=["le ruban bleu marine","le ruban orange","le ruban bleu ciel","la collerette pliss\xE9e bleu marine","la collerette pliss\xE9e orange","le m\xE9daillon Ambassadog"],xy=2042972,vy=16750648,yy=12178143,_u=(i,e=0)=>new mt({color:i,emissive:e,specular:9079434,shininess:55,side:ft});function _y(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.fillStyle="#fbfaf6",e.fillRect(0,0,256,256),e.strokeStyle="#f6c84c",e.lineWidth=7,e.lineJoin="round",e.beginPath(),e.moveTo(96,58),e.lineTo(104,32),e.lineTo(118,48),e.lineTo(128,28),e.lineTo(138,48),e.lineTo(152,32),e.lineTo(160,58),e.closePath(),e.stroke(),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#1f2c5c",e.font="italic 600 30px Georgia,serif",e.fillText("Les",128,80),e.font="800 40px system-ui,sans-serif",e.fillText("Ambassa",118,118),e.fillStyle="#f3a531",e.font="italic 800 44px Georgia,serif",e.fillText("dogs",166,154),e.fillStyle="#1f2c5c";for(let[n,r,s]of[[76,178,11],[59,161,6],[71,152,6],[83,152,6],[95,161,6]])e.beginPath(),e.arc(n,r,s,0,7),e.fill();e.font="700 30px system-ui,sans-serif",e.fillText("METZ",140,206);let t=new en(i);return t.colorSpace=xt,t}function od(i,e,t,n=.003){let r=[],s=2*Math.PI*(i+e)/2/t*1.25;for(let a=0;a<t;a++){let l=2*Math.PI*a/t,c=(i+e)/2,u=new Ti(s,e-i,.0035);u.rotateY((a%2?1:-1)*.42),u.rotateZ(l-Math.PI/2),u.translate(Math.cos(l)*c,Math.sin(l)*c,n*(a%2)),r.push(u)}let o=sd(r);for(let a of r)a.dispose();return o}function ad(i,e){let t=new Gr;return t.moveTo(-i/2,0),t.lineTo(i/2,0),t.lineTo(i/2,-e),t.lineTo(0,-e+i*.8),t.lineTo(-i/2,-e),t.closePath(),new js(t)}function Pl(i,{navy:e=!0,orange:t=!0,centre:n=!0,ribbons:r=[0,1,2]}={},s){let o=new ht,a=(c,u,h=0)=>{let f=new qe(c,u);return f.position.z=h,f.castShadow=!0,o.add(f),f};e&&a(od(.62*i,i,24,.003*i/.045),s.navy,0),t&&a(od(.5*i,.8*i,20,.003*i/.045),s.orange,.005*i/.045),n&&(a(new Sn(.5*i,.07*i,8,32),s.navy,.008*i/.045),a(new On(.47*i,32),s.badge,.0095*i/.045),a(new On(.47*i,32),s.navy,-.001*i/.045).rotation.y=Math.PI);let l=[s.navy,s.orange,s.sky];for(let[c,u]of r.entries()){let h=a(ad(.27*i,(2-.18*u)*i),l[u],-.004*i/.045-c*8e-4);h.position.set((u-1)*.18*i,-.55*i,h.position.z),h.rotation.z=(u-1)*.13,(o.userData.ribbons??=[]).push(h)}return o.userData.ribbons??=[],o}function ld(){let i=new mt({map:_y(),specular:2236962,shininess:25});return{navy:_u(xy),orange:_u(vy),sky:_u(yy),badge:i}}var Mu={position:[.1276,-.0151,0],quaternion:[.0043,.7071,-.0043,.7071],ribbonLean:.6};function cd(i){let e=i.getObjectByName("Collerette"),t=ld(),n=Pl(.04,{},t);for(let o of n.userData.ribbons)o.rotation.x=Mu.ribbonLean;n.position.fromArray(Mu.position),n.quaternion.fromArray(Mu.quaternion),e.add(n);let r=null,s=[t.navy,t.orange,t.sky,t.badge];return{show(o){o!==r&&(r=o,n.visible=o)},shine(o){for(let a of s)a.emissive.setHex(0).lerp(new ve(16765562),o*.55)},visible:()=>!!r}}function ud(i){let e=ld(),t=.11;if(i<3){let n=new ht,r=[e.navy,e.orange,e.sky][i],s=new qe(new Sn(.045,.012,6,28),r);s.scale.set(1,1.25,.3),s.position.y=.04,n.add(s);for(let o of[-1,1]){let a=new qe(ad(.032,.13),r);a.position.set(o*.018,0,0),a.rotation.z=o*.32,n.add(a)}return n}return i===3?Pl(t,{orange:!1,centre:!1,ribbons:[]},e):i===4?Pl(t*.8,{navy:!1,centre:!1,ribbons:[]},e):Pl(t,{navy:!1,orange:!1,ribbons:[]},e)}var xi=[{name:"place",label:"Place d\u2019Armes",short:"La place",home:[-45,48,-.394],finds:[[-38.3,45.22],[-26,37.4],[-73.3,6.6]],gate:[-72.8,0],ambassadog:[[-12,60.4],[22,52],[-90,-14]]},{name:"nef",label:"Cath\xE9drale Saint-\xC9tienne",short:"La nef",home:[-52.25,0,0],finds:[[-43.5,0],[-38,-11.2],[1.5,0]],gate:[-56,0],ambassadog:[[-30,-8.5],[8,14],[8,-14]],meet:[18,0]}];function My(){let i=document.createElement("canvas");i.width=i.height=192;let e=i.getContext("2d");e.translate(96,96);let t=e.createRadialGradient(0,0,0,0,0,96);t.addColorStop(0,"rgba(255,235,144,.92)"),t.addColorStop(.32,"rgba(255,191,44,.53)"),t.addColorStop(.7,"rgba(249,152,45,.13)"),t.addColorStop(1,"rgba(255,161,46,0)"),e.fillStyle=t,e.fillRect(-96,-96,192,192);let n=new en(i);return n.colorSpace=xt,n}function hd(i,e,t,n=!1){let r=n===2,s=xi[e],o=[],a=new mt({color:16361001,emissive:10439947,specular:16770758,shininess:30}),l=new At({color:16773048}),c=new At({color:9323800}),u=new hn(.129,.129,.034,40).rotateX(Math.PI/2),h=new Sn(.124,.009,6,40),f=new on(1,12,8),d=new Ks(.193,.201,36).rotateX(-Math.PI/2),g=new Ai({map:My(),transparent:!0,opacity:.76,depthWrite:!1,blending:ei}),x=new $s(.012,0);function m(P,C,L,N=0,I=0,F=0){let U=new qe(C,L);return U.position.set(N,I,F),P.add(U),U}let p=P=>{let[C,L]=P;if(i.nav.clear(C,L))return P;for(let N=.1;N<=4;N+=.1)for(let I=0;I<32;I++){let F=C+N*Math.cos(I*Math.PI/16),U=L+N*Math.sin(I*Math.PI/16);if(i.nav.clear(F,U))return[F,U]}throw new Error("Rep\xE8re inaccessible \xB7 "+P.join(" "))},b=new mt({color:16758049,emissive:9449472,specular:16771703,shininess:22}),T=new kn({color:7850041,emissive:1189892}),_=new kn({color:6765856}),S=new on(.129,28,21),w=S.attributes.position,A=[];for(let P=0;P<w.count;P++){let C=new ve(16738625).lerp(new ve(16777165),zt.clamp(.56+w.getY(P)*3+w.getX(P)*3,0,1));A.push(C.r,C.g,C.b)}S.setAttribute("color",new Ve(A,3)),b.vertexColors=!0;for(let[P,C]of(r?s.ambassadog:n>=3||n&&e?[]:s.finds).entries()){let[L,N]=p(C),I=new ht,F=new ht;if(I.name=r?"Cocarde \xB7 "+Ll[P+e*3]:(n?"Mirabelle ":"M\xE9daille ")+(1+P+e*3),I.position.set(L,i.nav.height(L,N)+.021,N),i.root.add(I),I.add(F),r)F.add(ud(P+e*3));else if(n){let $=m(F,S,b);$.scale.y=1.09;let q=m(F,new hn(.007,.009,.094,9),_,.012,.165,0);q.rotation.z=-.31;let j=m(F,f,T,-.048,.19,0);j.scale.set(.088,.032,.05),j.rotation.z=-.36,j.rotation.x=.54}else m(F,u,a);for(let $ of n?[]:[-1,1]){m(F,h,l,0,0,$*.018);for(let[q,j,fe,ae]of[[0,-.027,.049,.04],[-.056,.016,.018,.024],[-.022,.052,.017,.024],[.022,.052,.017,.024],[.056,.016,.018,.024]]){let Y=m(F,f,c,q,j,$*.019);Y.scale.set(fe,ae,.006),Y.rotation.z=-q*6}}let U=m(I,d,new At({color:16764531,side:ft,transparent:!0,opacity:.87})),k=new Wi(g);I.add(k),k.scale.setScalar(.85);let G=Array.from({length:6},()=>m(I,x,l));o.push({key:P+e*3,x:L,z:N,g:I,coin:F,halo:k,circle:U,sparks:G})}function E(P){for(let{key:C,g:L,coin:N,halo:I,circle:F,sparks:U}of o){if(L.visible=!t.has(C),!L.visible)continue;let k=P+C*.73;I.position.y=N.position.y=.36+.045*Math.sin(k*2.7),N.rotation.y=k*1.83,F.scale.setScalar(1+Math.sin(3*k)*.12);for(let[G,$]of U.entries()){let q=k*2+G*2.4;$.position.set(Math.cos(q)*.168,.35+.21*Math.sin(q*.68),Math.sin(q)*.17),$.scale.setScalar(.66+.57*Math.sin(k*4+G)),$.scale.y*=1.53}}}let v=p(s.gate);function y(P,C){if(n===1&&e===1)return{x:-38,z:0,key:-2,dist:_t(P,C,-38,0)};if(r&&e===1&&o.every(I=>t.has(I.key))){let[I,F]=s.meet;return{x:I,z:F,key:-2,dist:_t(P,C,I,F)}}let L=null,N=1/0;for(let I of o){if(t.has(I.key))continue;let F=_t(I.x,I.z,P,C);F<N&&(L=I,N=F)}return L?{x:L.x,z:L.z,key:L.key,dist:N}:{x:v[0],z:v[1],key:-1,dist:_t(P,C,...v)}}function M(){g.map.dispose();for(let{g:P}of o)P.traverse(C=>{for(let L of[C.material].flat())L?.map?.dispose()})}return{animate:E,nearest:y,items:o,gate:v,dispose:M}}function by(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.scale(2,2);function n(o,a,l,c,u){t.save(),t.translate(o,a),t.rotate(l);let h=112+Math.floor(143*i());t.fillStyle="rgb("+h+","+h+","+h+")",t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-u,-c*.18,-u*.4,-c*.88,0,-c),t.bezierCurveTo(u*.64,-c*.63,u*.81,-c*.23,0,0),t.fill(),t.beginPath(),t.moveTo(0,0),t.lineTo(0,-c*.88),t.strokeStyle="rgba(255,235,173,.34)",t.lineWidth=.85,t.stroke(),t.restore()}function r(o,a,l,c,u){let h=u?5:7,f=o,d=a;for(let g=1;g<=h;g++){l+=.27*(i()-.5);let x=f+Math.sin(l)*c/h,m=d-Math.cos(l)*c/h;t.strokeStyle=u?"#8f865b":"#65533d",t.lineWidth=(1.2+1.9*(1-g/h))*(u?.63:1),t.beginPath(),t.moveTo(f,d),t.lineTo(x,m),t.stroke();for(let p of[-1,1]){let b=l+p*(.4+.84*i());u===0&&g!==h?r(x,m,b,46+53*i()-g*3,1):(n(x,m,b,16+17*i(),10+8*i()),i()<.74&&n(f,d,b+.7*p,13+16*i(),9+7*i()))}f=x,d=m}n(f,d,l,22,17)}r(128,251,-.11,198,0),r(132,247,.41,154,0);let s=new en(e);return s.colorSpace=xt,s}function fd(i,e,t){if(!e.length)return;let n=147,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),s=by(r),o=(...d)=>new z(...d),a=d=>new ve(d),l=o(0,1,0),c=new Wt,u=new Wt,h=new hn(.6,1,1,6,1,!0).toNonIndexed(),f=new Zs(1,1);for(let d of[2,3]){let S=function(P,C,L,N,I=1){P.p.push(C.x,C.y,C.z),P.n.push(L.x,L.y,L.z),P.c.push(N.r*I,N.g*I,N.b*I)},w=function(P,C,L){let N=C.clone().sub(P),I=N.length(),F=P.clone().lerp(C,.5);u.setFromUnitVectors(l,N.normalize());let U=o(),k=o(),G=h.attributes.position;for(let $=0;$<G.count;$++)U.fromBufferAttribute(G,$).multiply(o(L,I,L)).applyQuaternion(u).add(F),k.fromBufferAttribute(h.attributes.normal,$).applyQuaternion(u),S(b,U,k,a(5323050),.72+.35*r())},A=function(P,C,L){let N=f.attributes.position,I=o(),F=o(),U=o(C,.89*C,C);for(let k=0;k<N.count;k++)I.fromBufferAttribute(N,k),F.copy(I),I.multiply(U).multiplyScalar(1+.12*Math.sin(I.x*17+I.y*23-I.z*11)).add(P),F.addScaledVector(I.clone().sub(m).normalize(),.75).normalize(),S(b,I,F,L,.72+.18*r()+.18*F.y)},E=function(P,C,L,N,I){c.setFromUnitVectors(l,C);let F=o(1,0,0).applyQuaternion(c).applyAxisAngle(C,Math.PI*r()).multiplyScalar(L);for(let[U,k]of[[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]]){let G=P.clone().addScaledVector(F,U-.5).addScaledVector(C,(k-.35)*N),$=G.clone().sub(m).normalize().lerp(C,.32).normalize();S(T,G,$,I,.56+k*.62),T.uv.push(U,k)}},y=function(P,C){let L=new st;for(let[I,F]of[["position",P.p],["color",P.c],["normal",P.n],["uv",P.uv]])F&&L.setAttribute(I,new Ve(F,I==="uv"?2:3));let N=new bn(L,C,_.length);for(let[I,[F,U]]of _.entries())N.setMatrixAt(I,F),N.setColorAt(I,U);N.castShadow=!0,N.receiveShadow=!0,i.add(N)},g=e.filter(P=>P[0]===d);if(!g.length)continue;let x=d===2,m=o(0,x?4.12:.38,0),p=x?1.87:.59,b={p:[],c:[],n:[]},T={p:[],c:[],n:[],uv:[]},_=g.map(([,P,C,L,N,I,F])=>[new Xe().makeRotationY(r()*Math.PI*2).scale(o(N*(.96+.12*r()),I*(.9+.23*r()),F*(.95+.13*r()))).setPosition(P,C,L),new ve().setRGB(.82+.34*r(),.91+.19*r(),.83+.18*r())]);if(x){w(o(0,-.55,0),o(.08,3.8,.08),.158);for(let P=0;P<9;P++){let C=2.4*P,L=o(.05,1.72+.18*P,.04),N=o(Math.cos(C)*.67,2.55+.18*P,Math.sin(C)*.67);w(L,N,.093);for(let I of[-1,1])w(N,o(Math.cos(C+I*.31)*1.31,N.y+.68+r()*.44,Math.sin(C+I*.31)*1.31),.049)}}A(m,p*.61,a(1783330));let v=x?42:16;for(let P=0;P<v;P++){let C=2*(P+.54)/v-1,L=2.399963*P+r()*.34,N=Math.sqrt(1-C*C),I=o(N*Math.cos(L),C*(x?1.19:.76),N*Math.sin(L)),F=I.clone().multiplyScalar(p*(.71+.2*r())).add(m),U=p*(.21+.19*r()),k=a(1653033).lerp(a(9218619),.22+.14*C+.12*r());(x||P%2===0)&&A(F,U*.64,k);let G=I.normalize();for(let $=0;$<(x?12:6);$++){let q=o(r()*2-1,r()*2-1,r()*2-1).normalize(),j=G.clone().addScaledVector(q,1.42).normalize(),fe=F.clone().addScaledVector(q,U*.83).addScaledVector(G,U*.56),ae=p*(.39+.264*r()),Y=a(2647622).lerp(a(12962373),.1+C*.12+.4*r());E(fe,j,ae,ae*(.88+.23*r()),Y)}}y(b,new kn({vertexColors:!0}));let M=new kn({vertexColors:!0,map:s,alphaTest:.39,side:ft});M.onBeforeCompile=P=>{P.uniforms.uBreeze=t,P.vertexShader=`uniform float uBreeze;
`+P.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       vec3 place=instanceMatrix[3].xyz;
       transformed.x+=.025*uv.y*uv.y*sin(position.y*3.+position.x*1.6+uBreeze*1.63+place.z*.5);
       transformed.z+=.012*uv.y*uv.y*cos(uBreeze*1.57+place.x+position.z*2.);
     `),P.fragmentShader=P.fragmentShader.replace("#include <opaque_fragment>",`
       outgoingLight+=diffuseColor.rgb*vec3(.11,.15,.087);
       #include <opaque_fragment>
     `)},y(T,M)}h.dispose(),f.dispose()}function dd(i,e){let n=[[-34.02,52.74],[-32.84,52.95],[-33.46,51.92],[-31.35,51.35],[-44.84,40.93],[-43.62,39.61],[-42.55,40.25],[-78.7,3.54],[-79.65,4.35]].filter(m=>e.clear(...m)).map(([m,p],b)=>({x:m,z:p,ox:m,oz:p,heading:b*4.283,seed:b*.917,fly:-1,rest:0,walk:0,ground:e.height(m,p)})),r=new bn(new on(1,10,7),new mt({color:16777215,specular:2105641,shininess:16}),34*n.length);r.frustumCulled=!1,r.receiveShadow=!0;let s=new bn(new sn(1,1).rotateX(-Math.PI/2),new At({color:1644324,transparent:!0,opacity:.57,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),n.length);s.material.onBeforeCompile=m=>{m.vertexShader=`varying vec2 vFeet;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFeet=uv;`),m.fragmentShader=`varying vec2 vFeet;
`+m.fragmentShader.replace("#include <opaque_fragment>",`
       diffuseColor.a*=1.-smoothstep(.06,.51,distance(vFeet,vec2(.5)));
       #include <opaque_fragment>
     `)},s.frustumCulled=!1,i.add(r,s);let o=new Ut,a=new Ut,l=new Xe,c=new ve,u=0,h=0,f=0;function d(m,p,b,T,_,S,w,A=0,E=0,v=0){o.position.set(m,p,b),o.scale.set(T,_,S),o.rotation.set(v,E,A,"YXZ"),o.updateMatrix(),l.multiplyMatrices(a.matrix,o.matrix),r.setMatrixAt(h,l),u||r.setColorAt(h,c.set(w)),h++}function g(m,p,b,T){let _=Math.atan2(m.z-p.z,m.x-p.x);for(let S=0;S<14;S++){let w=(S%2?-1:1)*S*.265+.36*Math.sin(m.seed*3),A=_+w,E=4.9+1.94*Math.cos(m.seed*3.47),v=m.x+Math.cos(A)*E,y=m.z+Math.sin(A)*E;if(_t(v,y,m.ox,m.oz)>11||!e.clear(v,y))continue;let M=!0;for(let P=1;P<10;P++)e.clear(m.x+(v-m.x)*P/10,m.z+(y-m.z)*P/10)||(M=!1);if(M){m.startX=m.x,m.startZ=m.z,m.tx=v,m.tz=y,m.a=A,m.fly=b+.026*T+.044*(1+Math.cos(m.seed*7)),m.duration=1.38+E*.094;return}}}function x(m,p,b,T){if(r.visible=s.visible=b,!b)return;let _=yt(m-u,0,.085);h=f=0;for(let[S,w]of n.entries()){let A=_t(p.x,p.z,w.x,w.z);m>w.rest&&w.fly<0&&A<(T?10:1.55)&&g(w,p,m,A);let E=m+w.seed*8,v=0,y=0,M=0;if(w.fly>=0&&m>=w.fly){let G=yt((m-w.fly)/w.duration,0,1),$=G*G*(3-2*G);w.heading=ii(w.heading,w.a,13,_),w.x=w.startX+(w.tx-w.startX)*$,w.z=w.startZ+(w.tz-w.startZ)*$,v=(1.34+.42*Math.cos(w.seed))*Math.sin(Math.PI*G),y=Math.min(1,v*3.1),f++,G===1&&(w.fly=-1,w.rest=m+1.6)}else if(w.fly<0&&Math.sin(E*1.7)>.49){w.heading+=_*.51*Math.sin(E);let G=w.x+.195*_*Math.cos(w.heading),$=w.z+.195*_*Math.sin(w.heading);e.clear(G,$)&&_t(G,$,w.ox,w.oz)<9?(w.x=G,w.z=$,M=1,w.walk+=_*14):w.heading+=_*2.7}let P=e.height(w.x,w.z);o.position.set(w.x,P+.007,w.z),o.rotation.set(0,-w.heading,0),o.scale.set(.55+.16*v,1,.34+.06*v),o.updateMatrix(),s.setMatrixAt(S,o.matrix);let C=Math.sin(w.walk);a.position.set(w.x,P+v,w.z),a.rotation.set(0,-w.heading,0),a.scale.setScalar(1.09+.066*Math.sin(w.seed*4)),a.updateMatrix();let L=Math.pow(.5+.5*Math.sin(E*4.52),5)*(1-M)*(1-y),N=.126+.007*M*Math.abs(C),I=.012*M*C,F=[8818595,10989239,6910849,12041667][S%4];d(-.018,N,0,.147,.079,.077,F,.2),d(-.138,N-.007,0,.108,.015,.057,3883341,.02),d(.067+L*.017,N+.036-.069*L,0,.053,.077,.05,4153959,-.47-L*.79),d(.077+L*.031,N+.06-.11*L,0,.048,.045,.045,5522532,-.31);let U=.099+.051*L+I,k=N+.102-.17*L-.031*y;d(U,k,0,.052,.045,.043,4279387),d(U+.05,k-.009-.015*L,0,.032,.011,.013,3352885,-.17-.61*L),d(U+.044,k-.002-.016*L,0,.015,.009,.012,14998986);for(let G of[-1,1]){d(U+.022,k+.009,G*.037,.0095,.0095,.005,16098615),d(U+.023,k+.009,G*.04,.006,.006,.003,1249045);let $=G*M*C,q=Math.max(0,G*Math.cos(w.walk))*M*.026,j=.024*$-.039*y;d(j,.042+q+.052*y,G*.026,.006,.039,.006,12800838,-.13-.6*y),d(j+.01,.009+q+.072*y,G*.026,.027,.005,.006,12538690);let fe=.37+.99*Math.sin(E*35.4),ae=(Math.PI*.5-.32)*(1-y),Y=.113*y*Math.sin(fe),ee=.068+.073*y*Math.cos(fe);d(-.035+.01*y,N+.022+Y,G*ee,.118,.049-.029*y,.025+.082*y,F,.11,0,G*-fe*y);for(let te=0;te<5;te++){let he=.05+te*.013,oe=.012*te,ie=ee+.01+y*(.075+oe)*Math.cos(fe);d(-.084-te*.017+.058*y,N+.009+Y+y*(.086+oe)*Math.sin(fe),G*ie,he,.009,.019,te===2||te===4?3423047:6120822,.14,G*(.5*Math.PI-ae),-G*fe*y)}}}r.count=h,r.instanceMatrix.needsUpdate=s.instanceMatrix.needsUpdate=!0,!u&&r.instanceColor&&(r.instanceColor.needsUpdate=!0),u=m}return{update:x,flight:()=>f}}function ts(i,e,t,n){let r=document.createElement("canvas");r.width=e,r.height=t,i(r.getContext("2d"));let s=new en(r);s.colorSpace=xt;let o=new Wi(new Ai({map:s,transparent:!0,depthWrite:!1}));return o.scale.set(n*e/t,n,1),o.renderOrder=3,o}function Dl(i){return ts(e=>{e.fillStyle="rgba(33,43,39,.82)",e.beginPath(),e.roundRect(4,4,248,88,44),e.fill(),e.fillStyle="#ffcb78",e.font="600 52px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,128,50)},256,96,.11)}function pd(){let i=new on(1,22,16),e=s=>{let o=new mt({color:s,specular:1315087,shininess:7});return o.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
        float silk = pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.6);
        outgoingLight += diffuseColor.rgb*silk*.16;
        #include <opaque_fragment>
      `)},o},t=(s,o=60)=>new mt({color:s,specular:10129290,shininess:o});function n(s,o,a,l,c,u,h=u,f=u,d=0,g=0,x=0){let m=new qe(i,o);return m.position.set(a,l,c),m.scale.set(u,h,f),m.rotation.set(d,g,x),m.castShadow=!0,s.add(m),m}function r(s,o,a,l){let c=new ht;return c.position.set(o,a,l),s.add(c),c}return{mat:e,shiny:t,blob:n,joint:r,pink:new mt({color:14185338,specular:4206640,shininess:40}),shine:new At({color:16777215})}}function Tn(i,{mat:e,colour:t,fur:n,ring:r=24,steps:s=6,q:o=1,z:a=0}){let l=new Ci(i.map(E=>new z(E.p[0],E.p[1],a)),!1,"centripetal"),c=i.length,u=(c-1)*s+1,h=r,f=[],d=[],g=[],x=[],m=new z,p=new ve,b=E=>E*E*(3-2*E),T=E=>Math.sign(E)*Math.pow(Math.abs(E),o),_=E=>{let v=E*(c-1),y=Math.min(c-2,Math.floor(v)),M=b(v-y),P=i[y],C=i[y+1],L=N=>(P[N]??P.w)*(1-M)+(C[N]??C.w)*M;return[L("w"),L("up"),L("dn")]},S=(E,v,y,M,P,C)=>{m.set(E,v,y),f.push(E,v,y),p.set(t?t(M,P,C,m):16777215),d.push(p.r,p.g,p.b),g.push(n?n(M,P,C,m):0)};for(let E=0;E<u;E++){let v=E/(u-1),y=l.getPoint(v),M=l.getTangent(v),[P,C,L]=_(v),N=-M.y,I=M.x;for(let F=0;F<h;F++){let U=2*Math.PI*F/h,k=Math.sin(U),G=Math.cos(U),$=k>0?C:L;S(y.x+N*T(k)*$,y.y+I*T(k)*$,y.z+T(G)*P,v,k,G)}}for(let E=0;E<u-1;E++)for(let v=0;v<h;v++){let y=E*h+v,M=E*h+(v+1)%h,P=y+h,C=M+h;x.push(y,P,M,M,P,C)}for(let[E,v]of[[0,!0],[u-1,!1]]){let y=l.getPoint(E/(u-1)),M=f.length/3;S(y.x,y.y,y.z,E/(u-1),0,0);for(let P=0;P<h;P++){let C=E*h+P,L=E*h+(P+1)%h;v?x.push(M,C,L):x.push(M,L,C)}}let w=new st;w.setAttribute("position",new Ve(f,3)),w.setAttribute("color",new Ve(d,3)),w.setAttribute("fur",new Ve(g,1)),w.setIndex(x),w.computeVertexNormals();let A=new qe(w,e);return A.castShadow=!0,A}function vo({shells:i=0,shine:e=6,density:t=420,tip:n=1.1}={}){let r=l=>{let c=new mt({vertexColors:!0,specular:1577484,shininess:e,transparent:!1,alphaTest:0});return c.onBeforeCompile=u=>{u.uniforms.shellK={value:l},u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute float fur;
uniform float shellK;
varying vec3 vObj;
varying float vFur;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vObj=position;vFur=fur;
          transformed+=objectNormal*fur*shellK;
          transformed.y-=fur*shellK*shellK*.55;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
          uniform float shellK;varying vec3 vObj;varying float vFur;
          float hash3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}`).replace("#include <color_fragment>",`#include <color_fragment>
          if(shellK>0.){
            if(vFur<.002)discard;
            float strand=hash3(floor(vObj*${t.toFixed(1)}));
            if(strand<shellK*.92)discard;
          }
          // Darker near the skin, lighter at the tips: depth in the coat.
          diffuseColor.rgb*=mix(.74,${n.toFixed(2)},shellK)*(.94+.12*hash3(floor(vObj*${(t*.5).toFixed(1)})));`).replace("#include <opaque_fragment>",`
          float silk = pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.6);
          outgoingLight += diffuseColor.rgb*silk*.14;
          #include <opaque_fragment>`)},c.customProgramCacheKey=()=>"coat"+t+n,c},s=r(0),o=[];for(let l=1;l<=i;l++)o.push(r(l/i));return{skin:s,layers:o,furry:l=>{let c=[];for(let u of o){let h=new qe(l.geometry,u);h.renderOrder=1,l.add(h),c.push(h)}return c}}}function tr(i,e,t,n,r=0){i.updateWorldMatrix(!0,!0);let s=i.localToWorld(new z(...t)),a=i.localToWorld(new z(...n)).clone().sub(s).normalize(),l=new so(s,a).intersectObject(e,!1)[0];return l?i.worldToLocal(l.point.addScaledVector(a,r)):new z(...n)}function Fl(i,e,t,n,r,s){let o=[],a=[],l=i.length,c=new z;for(let f=0;f<l;f++)for(let[d,g]of[[-1,-1],[1,-1],[1,1],[-1,1]])c.copy(i[f]).addScaledVector(e[f],d*n/2).addScaledVector(t[f],g*r/2),o.push(c.x,c.y,c.z);let u=s?l:l-1;for(let f=0;f<u;f++){let d=4*f,g=4*((f+1)%l);for(let x=0;x<4;x++){let m=d+x,p=d+(x+1)%4,b=g+(x+1)%4,T=g+x;a.push(m,T,p,p,T,b)}}s||a.push(0,1,2,0,2,3,4*l-4,4*l-2,4*l-3,4*l-4,4*l-1,4*l-2);let h=new st;return h.setAttribute("position",new Ve(o,3)),h.setIndex(a),h.computeVertexNormals(),h}var Ul={c:[.03,.27],tilt:0,r:[.134,.149,.174,.184,.184,.174,.149,.128,.133,.133,.132,.132,.126,.131,.124,.129],k:.9},Nl={c:[.15,.29],tilt:.6,r:[.152,.147,.138,.133,.131,.136,.143,.152,.158,.16,.161,.152,.155,.154,.155,.161],k:.9};function md({c:i,tilt:e,r:t,k:n},r=56){let s=new z(Math.cos(e),Math.sin(e),0),o=new z(-Math.sin(e),Math.cos(e),0),a=new z(0,0,1),l=new z(i[0],i[1],0),c=g=>{let x=((g+Math.PI)/(2*Math.PI)*16-.5+16)%16,m=Math.floor(x),p=x-m,b=p*p*(3-2*p);return n*(t[m%16]*(1-b)+t[(m+1)%16]*b)},u=[],h=[],f=[];for(let g=0;g<r;g++){let x=-Math.PI+2*Math.PI*g/r,m=a.clone().multiplyScalar(Math.cos(x)).addScaledVector(o,Math.sin(x));u.push(l.clone().addScaledVector(m,c(x))),h.push(s),f.push(m)}return{points:u,side:h,out:f,at:g=>l.clone().addScaledVector(a.clone().multiplyScalar(Math.cos(g)).addScaledVector(o,Math.sin(g)),c(g)),normal:s,up:o}}function Sy(i,e,t,n,r,s=12){let o=[],a=[],l=[],c=e.clone().sub(i).normalize(),u=new z().crossVectors(c,new z(0,0,1)).normalize();u.dot(t)<0&&u.negate();for(let h=0;h<s;h++){let f=h/(s-1);o.push(i.clone().lerp(e,f).addScaledVector(u,t.length()*Math.sin(Math.PI*f))),a.push(new z(0,0,1)),l.push(u)}return Fl(o,a,l,n,r,!1)}function gd(i,e,t=.82,n=-.012){let r=i.getObjectByName("Dos"),s=i.getObjectByName("Collerette");i.updateMatrixWorld(!0);let o=new mt({color:e,specular:5583650,shininess:28}),a=new mt({color:15262940,specular:16777215,shininess:90}),l=(d,g,x)=>{let m=new qe(g,x);return m.matrix.copy(d.matrixWorld).invert(),m.matrix.decompose(m.position,m.quaternion,m.scale),m.castShadow=!0,d.add(m),m},c=md({...Ul,c:[Ul.c[0],Ul.c[1]+n],k:Ul.k*t}),u=md({...Nl,c:[Nl.c[0],Nl.c[1]+n],k:Nl.k*t});l(r,Fl(c.points,c.side,c.out,.032,.009,!0),o),l(r,Fl(c.points,c.side,c.out,.008,.0105,!0),a),l(s,Fl(u.points,u.side,u.out,.026,.009,!0),o);let h=c.at(Math.PI/2),f=u.at(Math.PI/2);l(r,Sy(h,f,new z(0,.008,0),.026,.009),o)}var yo=Math.PI;function xd(i){for(let e of i.root.children){if(!e.isSkinnedMesh)continue;e.name="Arry";let t=e.geometry.getAttribute("color"),n=e.geometry.getAttribute("position"),r=new ve,s=new ve,o=zt.smoothstep;for(let a=0;a<t.count;a++){let l=n.getX(a),c=n.getY(a),u=n.getZ(a),h=o(l,.12,.2)*o(c,.11,.16)*(1-o(c,.3,.345))*(1-o(Math.abs(u),.06,.11));if(h<=0)continue;r.fromBufferAttribute(t,a);let f=o(r.r/Math.max(r.g,.004),1.35,1.9)*o(r.r,.02,.05),d=zt.clamp(r.r/.16,.38,1.12);s.setRGB(.76*d,.74*d,.7*d),r.lerp(s,h*f),t.setXYZ(a,r.r,r.g,r.b)}t.needsUpdate=!0}return i.root.name="Arry",gd(i.root,12855850),i.root.scale.setScalar(.94),i}function vd(i,e,t,n,r,s){let o="Arry",a=r.root,l=new qe(new On(.2,24).rotateX(-yo/2),new At({color:1644324,transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));l.scale.set(1.3,1,.7);let c=Dl(o),u=ts(q=>{q.fillStyle="#ff5a6e",q.font="200px serif",q.textAlign="center",q.textBaseline="middle",q.fillText("\u2665",128,140)},256,256,.2);u.visible=!1,i.add(a,l,c,u);let h={sitting:!1,lookUp:!1,charge:0,bounce:0},f=[[-39,45],[-38.5,50],[-41,52],[-36,46.5],[-42,46]],d=[...f.find(q=>e.clear(...q))||f[0]],g={x:d[0],z:d[1]},x=-yo/2,m=0,p=0,b=0,T=1,_="idle",S=0,w=null,A=0,E=-9,v=-9,y=0,M=!1,P=!1;function C(q,j){_=q,S=j}function L(q){if(q<A)return null;if(!w||_t(g.x,g.z,...w)<.25){if(w)return w=null,A=q+1.5+2.5*Math.random(),null;for(let j=0;j<8;j++){let fe=Math.random()*2*yo,ae=.8+2.6*Math.random(),Y=[d[0]+Math.cos(fe)*ae,d[1]+Math.sin(fe)*ae];if(e.clear(...Y)){w=Y;break}}if(!w)return null}return Math.atan2(w[1]-g.z,w[0]-g.x)}function N(q){let j=Math.atan2(g.z-q.z,g.x-q.x)+.75*T,fe=_t(g.x,g.z,...d);if(fe>9){let ae=Math.atan2(d[1]-g.z,d[0]-g.x);j=ae+Wn(j-ae)*yt(1-(fe-9)/4,0,1)}return j}function I(q,j,fe,ae=9){if(m=Pt(m,fe,fe>m?5:8,q),j!=null&&(x=ii(x,j,ae,q)),m<.01)return;let Y=g.x,ee=g.z,te=m*q;e.motion(g,Math.cos(x)*te,Math.sin(x)*te),_t(Y,ee,g.x,g.z)<te*.35&&(T=-T,x+=T*1.4*q*8)}function F(q){E=q,t.pal()}let U=(q,j,fe,ae)=>{let Y=Math.ceil(_t(q,j,fe,ae)/.4);for(let ee=0;ee<=Y;ee++)if(!e.clear(q+(fe-q)*ee/Y,j+(ae-j)*ee/Y))return!1;return!0};function k(q,j){for(let fe of[7,5.5,4])for(let ae of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4,yo]){let Y=j+yo+ae,ee=q.x+Math.cos(Y)*fe,te=q.z+Math.sin(Y)*fe;if(U(ee,te,q.x,q.z))return g.x=ee,g.z=te,x=Math.atan2(q.z-te,q.x-ee),!0}return!1}function G(q,j,fe,ae){if(_!=="idle"&&_!=="tired"&&_!=="come"){n(o+" est d\xE9j\xE0 l\xE0, il joue avec toi !",2.2);return}if(d[0]=j.x,d[1]=j.z,w=null,ae>8&&!k(j,fe)&&ae>16){n(o+" ne trouve pas le chemin. Retourne sur la place !",2.6);return}C("come",q),t.pal(),n(o+" arrive en courant !",2.2)}function $(q,j,fe,ae,Y,ee=0,te=!1){if(a.visible=l.visible=ae,!ae){c.visible=u.visible=!1,_!=="idle"&&(C("idle",j),g.x=d[0],g.z=d[1],m=0);return}q=Math.min(q,.05);let he=_t(fe.x,fe.z,g.x,g.z),oe=Math.atan2(fe.z-g.z,fe.x-g.x);M&&(M=!1,G(j,fe,ee,he)),P&&!te&&_==="pose"&&(C("idle",j),v=j+16),P=te;let ie=j-S,ze=0;if(_!=="idle"&&_!=="come"&&he>16&&(C("idle",j),w=null,n(o+" reste par ici. Appuie sur \xAB "+o+" \xBB en haut pour l\u2019appeler !",3)),_==="idle"){let _e=L(j);I(q,_e,_e==null?0:.55,4),p=Pt(p,0,6,q),he<2.6&&j-v>4&&(C(te?"pose":"invite",j),w=null,F(j),n(te?o+" prend la pose avec Marlow. Clic !":y?o+" veut encore jouer ! Attrape-le !":"Voici "+o+", le copain de Marlow ! Il veut jouer \xE0 chat : attrape-le !",3.2))}else if(_==="come"){ze=1;let _e=fe.x+Math.cos(ee)*1.5,Ne=fe.z+Math.sin(ee)*1.5;e.clear(_e,Ne)||(_e=fe.x,Ne=fe.z);let ge=_t(g.x,g.z,_e,Ne);I(q,Math.atan2(Ne-g.z,_e-g.x),ge>1.2?3.3:ge>.4?1.2:0,8),p=Pt(p,0,10,q),(ge<.45||he<.9||ie>9)&&(C(te?"pose":"invite",j),F(j),v=j,n(te?o+" prend la pose avec Marlow. Clic !":y?o+" veut encore jouer ! Attrape-le !":"Voici "+o+", le copain de Marlow ! Il veut jouer \xE0 chat : attrape-le !",3.2))}else if(_==="pose"){ze=1;let _e=fe.x-Math.sin(ee)*.36-Math.cos(ee)*.14,Ne=fe.z+Math.cos(ee)*.36-Math.sin(ee)*.14,ge=_t(g.x,g.z,_e,Ne);ge>.1?I(q,Math.atan2(Ne-g.z,_e-g.x),ge>1?2:ge*1.6,9):I(q,ee,0,7),p=Pt(p,0,8,q),he>6&&C("idle",j)}else if(_==="invite")I(q,oe,0,10),p=Pt(p,1,8,q),ze=1,ie>1.4&&!te&&(C("flee",j),T=Math.random()<.5?-1:1);else if(_==="flee"){ze=1;let _e=he<3.4?3.3:he<7?2:0;I(q,_e?N(fe):oe,_e,_e>2.5?7:10),p=Pt(p,_e?0:1,_e?10:5,q),he<.7&&(C("caught",j),F(j),y++,n("Touch\xE9 ! \xC0 "+o+" de t\u2019attraper\u2026 Sauve-toi en courant (Maj) !",3))}else _==="caught"?(I(q,oe,0,10),ze=1,b=Math.pow(Math.max(0,Math.sin(ie*7.5)),.8)*.055*Math.max(0,1-ie/1.4),ie>1.5&&C("chase",j)):_==="chase"?(ze=1,I(q,oe,he>.5?2.6:0,8),p=Pt(p,0,10,q),he<.6&&ie>.6?(C("tagged",j),F(j),n(o+" t\u2019a attrap\xE9 ! Il est trop content.",2.6)):ie>9&&(C("tired",j),n(o+" est tout essouffl\xE9. Bien jou\xE9, Marlow !",2.8))):_==="tagged"?(I(q,oe,0,10),ze=1,b=Math.pow(Math.max(0,Math.sin(ie*7.5)),.8)*.055*Math.max(0,1-ie/1.4),ie>1.6&&C("invite",j)):_==="tired"&&(I(q,oe,0,6),ie>2.2&&(C("idle",j),v=j));_!=="caught"&&_!=="tagged"&&(b=Pt(b,0,12,q)),h.charge=p*.7;let O=e.height(g.x,g.z);a.position.set(g.x,O+b+.003,g.z),a.rotation.set(0,-x,-.2*p),r.update(q,m,b>.01,s?s.position.distanceTo(a.position):9,h),l.position.set(g.x,O+.012,g.z),l.rotation.y=-x,l.material.opacity=.42-b*2,c.visible=he<6&&(_==="idle"||_==="invite"),c.position.set(g.x,O+.6,g.z);let je=j-E;u.visible=je<1.3,u.visible&&(u.position.set(g.x,O+.55+.25*je,g.z),u.material.opacity=1-je/1.3)}return{update:$,call(){M=!0},state:()=>_,position:()=>({...g}),rounds:()=>y,name:o}}async function yd(i,e){if(typeof createImageBitmap=="function")try{let t=await xo("textures/"+i+".webp"),n={colorSpaceConversion:"none",premultiplyAlpha:"none"},r=await createImageBitmap(new Blob([t],{type:"image/webp"}),n),o=(i.endsWith("-relief")?640:i.endsWith("-ombre")?1280:1024)/Math.max(r.width,r.height);if(!e||o>=1)return r;try{let a=await createImageBitmap(r,{...n,resizeWidth:Math.round(r.width*o),resizeHeight:Math.round(r.height*o),resizeQuality:"high"});return r.close(),a}catch{return r}}catch{}return new to().loadAsync(await td(i))}async function bu(i,e){return i.has(e)||i.set(e,(async()=>{let t=new Yt(await yd(e,i.eco));return t.userData.eco=i.eco,t.needsUpdate=!0,t.colorSpace=e.endsWith("-relief")?mn:xt,t.flipY=!1,t.anisotropy=i.eco?2:4,t.wrapS=t.wrapT=Rr,t})()),i.get(e)}var wy={PierreJaumont_Cathedral:["jaumont",16774881,4.35],PierreJaumont_Carved:["jaumont",16772564,2.7],PierreJaumont_Town:["cathedral",16775155,5.5],PierreJaumont_Civic:["jaumont",16511189,3.8],Jaumont_Interior:["jaumont",16117215,3.4],VerdigrisCopper:["copper",15859692,3.9],Paving_Limestone:["paves",16777215,3.12],Paving_Porphyry:["porphyry",15263988,2.95],MetzAsphalt_Road:["paves",9935265,3.35],Terrain_IGN_Ortho:["limestone",12038299,3.2],NaveFloor_Checkerboard:["limestone",16777215,3.8],TerracottaRoof_Messin:["lorraine",16770777,4.8],SlateRoof_Messin:["slate",13886975,3.8],DarkOakDoor:["oak",16770244,2.8],ChoirOak_Dark:["oak",16765866,1.98],StainedGlass_Ext:["metz",15459574,0],WestRose_Hermann:["rose",16580351,0],ClockBlue:["clock",16777215,0],OrganPipes_Tin:[null,12039339],FallenLeaf_Autumn:[null,13732933],FlagTex_France:[null,16777215],FlagTex_Lorraine:[null,16566088],FlagTex_EU:[null,2703242],FlagTex_Metz:[null,16776436],MetzFlagWhite:[null,16777215],MetzFlagBlack:[null,1513504],WindowGlass_Civic:[null,5534341],WindowGlass_RealClear:[null,4020328],Interior_LinenCurtain:[null,11834219],Interior_RoomDark:[null,2368050],GildedGold:[null,15049549],LiturgicalGold:[null,15644765],AwningBurgundy:[null,9711409],AwningCream:[null,16768928],MessinPlaster_Warm:[null,14204052],LampGlobe_Warm:[null,16768927],ZincFlashing:[null,6648694],PatinaBronze:[null,4741194],WroughtIron:[null,2765363],ShutterOffWhite:[null,13355178],Pedestrian_European:[null,16777215],BelfryLouvers_Dark:[null,3549988],CandleWax_Lit:[null,16771763],AltarLinen_White:[null,16772559],ChairRush_Woven:[null,14262628],RomanPorphyry:[null,8928050],outdoor_table_chair_set_01_chair:[null,10042418],outdoor_table_chair_set_01_table:[null,16570787]},ns=i=>i.startsWith("Glass_")||i.startsWith("StainedGlass")||i.startsWith("WestRose"),_d=i=>/Paving_|Terrain_|NaveFloor|MetzAsphalt/.test(i),Bl=i=>/LampGlobe|CandleWax/.test(i);async function Ty(i,e,t,n,r){let o=i.startsWith("Glass_")?[i.includes("Gothic")?"bousch":i.split("_")[1].toLowerCase(),16777215,0]:wy[i]||["jaumont",16773079,2.8],[a,l,c=0]=o,u=/Gold|PatinaBronze|WroughtIron|Oak|Verdigris|OrganPipes/.test(i)?new mt({color:l,vertexColors:!0,side:ft,flatShading:!0,shininess:27,specular:i.includes("Gold")?16374920:3748917}):new kn({color:l,vertexColors:!0,side:ft,flatShading:!0});u.name=i,a&&(u.map=await bu(t,a));let h=a==="paves"||a==="jaumont"?await bu(t,a+"-relief"):null;ns(i)&&(u.emissiveMap=u.map);let f=i==="NaveFloor_Checkerboard",d=_d(i);d&&!f&&u.color.multiplyScalar(1.34);let g=ns(i)&&!r.interior?"lancet":f?"aisle":d?"street":a==="oak"?"timber":i.startsWith("WindowGlass")?"glass":i==="ChairRush_Woven"?"seat":i==="FlagTex_France"||i==="FlagTex_Metz"?"flag-"+i:a==="jaumont"||a==="cathedral"?"jaumont":c?"stone":null;return Xf(u,i,e,h,r,n,c,g),u}function Ay(i,e){let t=new st,n=e(Uint16Array,i.v),r=e(Uint8Array,i.ao),s=new Float32Array(n.length),o=new Uint8Array(s.length),a=ns(i.m)||Bl(i.m),l=i.m==="Pedestrian_European",c=l?new ve:null,u=[4350052,8208952,9334852,3425369,5654370,6055497,9585463,9660743][Math.floor(Math.abs(i.o[0]*137))%8];for(let d=0;d<s.length;d+=3){for(let x=0;x<3;x++)s[d+x]=i.o[x]+i.s[x]*n[d+x];let g=a?255:Math.round(52+r[d/3]*.796);if(o[d]=g,o[d+1]=g,o[d+2]=Math.min(255,g+3),l){let x=n[d+1]/65534,m=x<.05?2300700:x<.33?3358796:x<.793?u:x<.843?6957607:x<.948?12816240:4797227;c.set(m),o[d]=c.r*g,o[d+1]=c.g*g,o[d+2]=c.b*g}}t.setAttribute("position",new pt(s,3)),t.setAttribute("color",new pt(o,3,!0)),i.uv&&t.setAttribute("uv",new pt(Float32Array.from(e(Int16Array,i.uv),d=>d/1024),2));let h=e(i.short?Uint16Array:Uint32Array,i.i);for(let d=1;d<h.length;d++)h[d]+=h[d-1];t.setIndex(new pt(h,1)),t.computeVertexNormals();let f=t.getAttribute("normal");return t.setAttribute("normal",new pt(Int8Array.from(f.array,d=>Math.round(d*127)),3,!0)),t.computeBoundingSphere(),t}async function Su(i,e,t,n,r="auto"){let s=xi[i],o=new ht,a={value:0},l=new Map,c=new Map;c.eco=r==="eco";let u=0;async function h(_){let S=_==="eco",w=++u;c.eco=S;for(let[A,E]of c){let v=await E;if(w!==u)return;if(v.userData.eco===S)continue;let y=await yd(A,S);if(w!==u){y.close?.();return}let M=v.image;v.dispose(),v.image=y,v.userData.eco=S,v.anisotropy=S?2:4,v.needsUpdate=!0,M.close?.()}}let[{data:f,a:d},g,x]=await Promise.all([gi(s.name),id(s.name),nd(o,s.name,a,_=>bu(c,_))]),m=[...new Set(f.groups.map(_=>_.m))];await Promise.all(m.map(async _=>l.set(_,await Ty(_,a,c,n,x))));for(let _ of f.groups){let S=Ay(_,d),w=new qe(S,l.get(_.m));w.name=_.m,w.castShadow=!_d(_.m)&&!Bl(_.m)&&!ns(_.m),w.receiveShadow=!Bl(_.m)&&!ns(_.m),w.matrixAutoUpdate=!1,o.add(w)}fd(o,f.trees,x.tick);function p(_){a.value=[0,.18,1][_];for(let[S,w]of l){let A=[0,.07,.63][_];ns(S)&&w.emissive.set(16775139).multiplyScalar(i?1.05:[.29,1.22,5.63][_]),Bl(S)&&w.emissive.set(16759648).multiplyScalar(i?2:.15+3.4*A),S.includes("RoomDark")&&w.emissive.set(16760182).multiplyScalar(A*.72)}}function b(){u++;let _=new Set,S=new Set,w=new Set;o.traverse(A=>{A.material&&(_.add(A.material),A.material.map&&w.add(A.material.map),A.geometry&&!A.isSprite&&S.add(A.geometry),A.isInstancedMesh&&A.dispose())});for(let A of S)A.dispose();for(let A of _)A.dispose();for(let A of w)A.dispose();for(let A of c.values())A.then(E=>{w.has(E)||E.dispose(),E.image?.close?.()});l.clear(),c.clear(),o.clear()}let T={id:i,root:o,nav:g,time:p,detail:h,dispose:b,frame:x.frame,mode:t,birds:null,trees:f.trees||[]};return T.flock=()=>T.birds??=dd(o,g),T.friend=(_,S,w,A)=>T.ozzy??=vd(o,g,_,S,w,A),T.setMode=_=>{if(!(T.pickups&&T.mode===_)){if(T.pickups){let S=new Set;for(let w of T.pickups.items)o.remove(w.g),w.g.traverse(A=>{A.material&&S.add(A.material),A.geometry&&!A.isSprite&&S.add(A.geometry)});for(let w of S)w.dispose();T.pickups.dispose()}T.mode=_,T.pickups=hd(T,i,e,_)}},T.setMode(t),T}function Md({data:i,a:e},t,n,r){let s=new st,o=e(Int16Array,i.p),a=o.length/3,l=e(Uint8Array,i.rgb),c=e(Uint8Array,i.w),u=e(Uint8Array,i.j),h=new Float32Array(o.length),f=new Uint8Array(4*a),d=new Uint8Array(4*a),g=Float32Array.from({length:256},(b,T)=>new ve().setRGB(T/255,T/255,T/255,xt).r);for(let b=0;b<o.length;b++)h[b]=g[l[b]];for(let b=0;b<a;b++)f[4*b]=u[2*b],f[4*b+1]=u[2*b+1],d[4*b]=255-c[b],d[4*b+1]=c[b];s.setAttribute("position",new pt(Float32Array.from(o,b=>b/6e4),3)),s.setAttribute("normal",new pt(e(Int8Array,i.n),3,!0)),s.setAttribute("color",new pt(h,3)),s.setAttribute("skinIndex",new pt(f,4)),s.setAttribute("skinWeight",new pt(d,4,!0));let x=0,m=new(a<65536?Uint16Array:Uint32Array)(i.parts.reduce((b,T)=>b+T[1],0));for(let[b,T]of i.parts.entries())m.set(e(Uint32Array,T),x),s.addGroup(x,T[1],b),x+=T[1];s.setIndex(new pt(m,1));let p=new Ds(s,t);return p.name="Marlow",p.frustumCulled=!1,p.bind(r,new Xe),n.add(p),p}async function wu(){let i=await gi("chiot"),{data:e,a:t}=i,n=new ht,r=e.bones.map(L=>{let N=new Or;return N.name=L[0],N.position.fromArray(L,2),N});for(let L=r.length-1;L>=0;L--){let N=e.bones[L][1],I=r[L];N===-1?n.add(I):(I.position.sub(r[N].position),r[N].add(I))}n.updateMatrixWorld(!0);let s=new Ns(r),o=[new mt({vertexColors:!0,side:ft,specular:1052173,shininess:13}),new mt({vertexColors:!0,side:ft,specular:6117473,shininess:65}),new At({vertexColors:!0,side:ft})],a=Md(await gi("chien"),o,n,s),l=Md(i,o,n,s);l.visible=!1,o[0].onBeforeCompile=L=>{L.fragmentShader=L.fragmentShader.replace("#include <opaque_fragment>",`
      float silk = pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.8);
      outgoingLight += vec3(.034,.031,.033)*silk*(.55+.45*max(normal.y,0.));
      #include <opaque_fragment>
    `)};let c=e.clips.map(([L,N])=>({n:L,poses:Float32Array.from(t(Int16Array,N),I=>I/3e4)})),u=r.length,h=new z,f=h.clone(),d=new Wt,g=d.clone(),x=1.18,m=0,p=0,b=0,T=0,_=0;function S(L,N,I){if(I<=.001)return;let{n:F,poses:U}=c[L],k=F*(N%1),G=k%1,$=Math.floor(k)*10*u,q=(Math.floor(k)+1)%F*10*u;for(let j of r)j.position.lerp(h.fromArray(U,$).lerp(f.fromArray(U,q),G),I),j.quaternion.slerp(d.fromArray(U,$+3).normalize().slerp(g.fromArray(U,q+3).normalize(),G),I),j.scale.lerp(h.fromArray(U,$+7).lerp(f.fromArray(U,q+7),G),I),$+=10,q+=10}let w=(L,N,I)=>zt.smoothstep(I,L,N),A=(L,N,I)=>zt.lerp(L,N,I),E=r.find(L=>L.name==="Tete"),v=r.filter(L=>L.name.startsWith("Oreille_")),y=Object.fromEntries(r.map(L=>[L.name,L])),M=["_AV_G","_AV_D","_AR_G","_AR_D"].map((L,N)=>{let[I,F,U,k]=["Haut","Coude","Jarret","Patte"].map(G=>y[G+L]);return{hip:I,knee:F,ankle:U,paw:k,front:N<2,reference:[I,F,U,k].map(G=>G.position.clone())}});function P(){let L=y.Dos,N=.49;L.position.set(-.006,.161+.0014*Math.sin(x*2.7),0),L.rotation.set(0,0,N),y.Collerette.rotateZ(-.29),E.rotateZ(-.2+.045*Math.sin(x*1.6)),y.Panache.rotateZ(-.42);for(let{hip:I,knee:F,ankle:U,paw:k,front:G,reference:$}of M){let[q,j,fe,ae]=$;I.position.copy(q),F.position.copy(j),U.position.copy(fe),k.position.copy(ae);let Y=h.copy(q).applyQuaternion(L.quaternion).add(L.position),ee=(G?.115:-.075)-Y.x,te=(G?.046:.0635)-Y.y,he=Math.hypot(ee,te),oe=j.length(),ie=fe.length(),ze=Math.atan2(te,ee)+(G?-1:1)*Math.acos(zt.clamp((he*he+oe*oe-ie*ie)/(2*he*oe),-1,1)),O=Math.atan2(te-oe*Math.sin(ze),ee-oe*Math.cos(ze)),je=ze-Math.atan2(j.y,j.x),_e=O-Math.atan2(fe.y,fe.x);I.rotation.set(0,0,je-N),F.rotation.set(0,0,_e-je),U.rotation.set(0,0,-_e),k.rotation.set(0,0,0)}}function C(L,N,I,F,U){let k=1-Math.exp(-L*20);b=A(b,w(0,.37,N),k),_=A(_,w(.63,1.53,N),k),T=A(T,w(1.95,3.8,N),k),p=A(p,Number(I),k);let G=A(A(.18/.55,.24/.38,_),.28/.22,T);if(m=(m+L*N/G)%1,x+=L,S(0,x/5,1),S(1,m,b),S(2,m,_*b),S(3,m,T*b),S(4,x*1.5,p),U?.sitting&&P(),U){E.rotateZ((U.lookUp?.26:0)-U.charge*.31+U.bounce*2.7);for(let $ of v)$.rotateZ(U.charge*-.59+U.bounce*2.7)}a.visible=F<1.5,l.visible=!a.visible}return{root:n,update:C,materials:o}}var Tu=["Jour","Couchant","Nuit"],Ey=[[4430042,12638691,16770748,12705279,12296852,3.18,1.6,[-52,96,60]],[5072277,16166026,16753498,11122925,10512483,4,1.55,[-98,39,35]],[330789,2439272,8429039,6651597,6701385,.96,.91,[50,99,66]]];function Cy(){let i=new Qt({uniforms:{topSky:{value:new ve},lowSky:{value:new ve},sol:{value:new z},night:{value:0},elapsed:{value:0},dusk:{value:0}},side:Zt,depthWrite:!1,depthTest:!0,toneMapped:!1,vertexShader:`varying vec3 dir;
  void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}`,fragmentShader:`uniform vec3 topSky,lowSky,sol;
  uniform float night,elapsed,dusk;
  varying vec3 dir;
  float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
  float cloud(vec2 p){
    vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
  }
  void main(){
    vec3 n=normalize(dir);float l=max(dot(n,sol),0.);float v=max(n.y,0.);
    vec3 sky=mix(lowSky,topSky,1.-exp(-4.3*v));
    if(night<.5){
      // Base and cap use different wind and frequency. Near the horizon the
      // layers converge to the haze colour instead of producing tiny specks.
      vec2 p=n.xz*vec2(2.84,3.62)/(v+.095);
      p+=vec2(.007,-.002)*elapsed;
      mat2 spin=mat2(.8,.6,-.6,.8);
      float cap=cloud(spin*p*2.15+.34);
      vec2 island=p+vec2(cap,.35*cloud(p*4.07))*.27;
      float base=cloud(island);
      float m=.483*base+.227*cap+.141*cloud(spin*4.7*island)+.075*cloud(10.3*p)+.043*cloud(spin*19.4*p)+.021*cloud(39.2*p)+.010*cloud(spin*83.*p);
      float edge=smoothstep(.501,.67,m);
      float cover=edge*smoothstep(.04,.31,v);
      float rim=clamp(1.25-1.11*base+.47*cap,0.,1.);
      vec3 deep=mix(vec3(.39,.55,.72),vec3(.31,.24,.34),dusk);
      vec3 lit=mix(vec3(.99,.955,.92),vec3(1.,.51,.262),dusk);
      vec3 cloudColour=mix(deep,lit,rim)+vec3(.09,.07,.036)*(1.-edge)*l;
      sky=mix(sky,cloudColour,cover*.92);
    }
    sky+=vec3(1.,.73,.45)*(.55*pow(l,22.)+.73*pow(l,450.)+smoothstep(.99945,.99965,l))*(1.-night);
    if(night>.5){
      vec2 stars=vec2(atan(n.z,n.x),asin(n.y))*174.;
      float star=step(.994,hash(floor(stars)))*(1.-smoothstep(.02,.2,length(fract(stars)-.5)));
      sky+=vec3(.69,.82,1.)*(star*.65*smoothstep(.01,.56,v)+smoothstep(.9996,.99978,l)+.18*pow(l,290.));
    }
    gl_FragColor=vec4(sky,1.);
    #include <colorspace_fragment>
  }`}),e=new qe(new on(160,28,14),i);return e.renderOrder=8,e.frustumCulled=!1,e}function bd(i,e){let t=Cy(),n=new no,r=new Xr,s=new Xr(16772571,.42);s.position.set(1,1,0),i.add(t,n,r,r.target,s),r.castShadow=!0;let o=r.shadow;function a(c){let u=Math.min(c==="hd"?3072:c==="eco"?1024:2048,e.capabilities.maxTextureSize);u!==o.mapSize.x&&(o.map&&(o.map.dispose(),o.map=null),o.mapSize.setScalar(u),e.shadowMap.needsUpdate=!0)}a("auto"),o.normalBias=.027,o.bias=-14e-5,e.shadowMap.enabled=!0,e.shadowMap.type=La,e.shadowMap.autoUpdate=!1;function l(c,u){let h=c.id===1,[f,d,g,x,m,p,b,T]=Ey[u],_=t.material.uniforms;t.visible=!h,_.topSky.value.set(f),_.lowSky.value.set(d),_.sol.value.set(...T).normalize(),_.night.value=+(u===2),_.dusk.value=+(u===1),h?(i.background=new ve(5523779),i.fog=new Br(9539490,.0069),n.color.set(12638207),n.groundColor.set(11835527),n.intensity=1.24,r.position.set(-35,64,-104),r.target.position.set(0,0,0),r.color.set(16769452),r.intensity=1.21,r.castShadow=!1,s.intensity=.47,s.color.set(13164031)):(i.background=null,i.fog=new Br(d,u===2?.0105:.0054),n.color.set(x),n.groundColor.set(m),n.intensity=b,r.color.set(g),r.intensity=p,r.target.position.set(-29,14,24),r.position.copy(_.sol.value).multiplyScalar(161).add(r.target.position),Object.assign(o.camera,{left:-90,right:90,bottom:-83,top:92,near:1,far:321}),o.camera.updateProjectionMatrix(),r.castShadow=!0,s.color.set(u===2?11192319:16770758),s.intensity=u===2?.28:.3),c.time(u),e.shadowMap.needsUpdate=!0}return{apply:l,detail:a,center(c,u){t.position.copy(c),t.material.uniforms.elapsed.value=u}}}function Sd(){let i,e,t,n,r,s,o,a=!1,l=.48,c=!1,u=!1,h=!1,f=0,d=-3,g=-30,x=-4,m=null,p=new Map;function b(){if(!i)return;let M=i.currentTime;e.gain.setTargetAtTime(a&&!document.hidden?l*(u?.3:1):0,M,.046),t&&n&&(t.gain.setTargetAtTime(c?0:.32,M,.36),n.gain.setTargetAtTime(c?.26:0,M,.46),s.gain.setTargetAtTime(c?.205:.032,M,.3))}function T(M){l=Math.max(0,Math.min(1,M)),b()}function _(M){let P=i.createBufferSource(),C=i.createGain();return C.gain.value=0,P.buffer=p.get(M),P.loop=!0,P.connect(C),C.connect(e),P.start(),C}async function S(){let M=["yip","woof","big","step0","step1","step2","step3","hic","mould","gliss","square","nave","stone"];await Promise.all(M.map(async P=>{let C=await xo("audio/"+P+".wav");p.set(P,await i.decodeAudioData(C.buffer.slice(C.byteOffset,C.byteOffset+C.byteLength)))})),r=i.createConvolver(),r.normalize=!0,r.buffer=p.get("stone"),s=i.createGain(),r.connect(s),s.connect(e),t=_("square"),n=_("nave"),h=!0,b()}function w(M,P,C=1,L=0,N=0){if(!a||!h||u||document.hidden||i.state!=="running")return;let I=i.createBufferSource(),F=i.createGain(),U=i.createStereoPanner();I.buffer=p.get(M),I.playbackRate.value=C,F.gain.value=P,U.pan.value=N,I.connect(F),F.connect(U),U.connect(e),U.connect(r),I.start(i.currentTime+L)}function A(){if(!i){let M=window.AudioContext||window.webkitAudioContext;if(!M)return!1;i=new M({latencyHint:"interactive"}),e=i.createGain(),e.gain.value=0,o=i.createDynamicsCompressor(),o.threshold.value=-14,o.ratio.value=4,o.knee.value=7,o.attack.value=.005,o.release.value=.155,e.connect(o),o.connect(i.destination),S().catch(()=>{a=!1,b(),document.getElementById("sound").title="Son indisponible"}),document.addEventListener("visibilitychange",b)}return i.resume().catch(()=>{}),a=!a,b(),a}function E(M){if(!i||i.currentTime-d<.103)return;d=i.currentTime,f=(f+1)%4;let P=(M>=2?.29:.147*M)*[1.13,.77,1.22,.81][f];w("step"+f,P,.78+Math.random()*.18,0,f%2?.13:-.13)}function v(M){!i||i.currentTime-x<.34||(x=i.currentTime,M?(w("big",.86,.93),w("woof",.7,.96,.275,-.08)):w(c?"yip":"woof",.59,1.01+Math.random()*.046))}function y(){!i||i.currentTime-g<9.5||(g=i.currentTime,w("hic",.38,1.05+Math.random()*.12,.02,.08))}return{toggle:A,level:T,step:E,bark:v,hic:y,clang(){w("mould",.54,.87),w("mould",.136,1.075,.23)},medal(M){w("gliss",M===6?.54:.335,[.74,.81,.9,.76,.82,.96][M-1]||.84)},jump(){w("step2",.195,.94)},pal(){w("yip",.3,1.24+Math.random()*.08,0,.12)},peep(M){M>0&&w("yip",M,1.34+Math.random()*.1,0,.1)},friend(M){w("woof",M?.46:.4,M?.74:.9,0,M?-.1:.1)},snore(M){if(!a||!h||u||document.hidden||i.state!=="running"||M<=0)return;let P=i.currentTime;if(!m){m=i.createBuffer(1,Math.floor(i.sampleRate*1.4),i.sampleRate);let U=m.getChannelData(0);for(let k=0;k<U.length;k++)U[k]=Math.random()*2-1}let C=i.createBufferSource(),L=i.createOscillator(),N=i.createGain(),I=i.createBiquadFilter(),F=i.createGain();C.buffer=m,L.type="sawtooth",L.frequency.setValueAtTime(58,P),L.frequency.linearRampToValueAtTime(72,P+1.1),N.gain.value=.5,I.type="lowpass",I.frequency.value=360,I.Q.value=5,F.gain.setValueAtTime(0,P),F.gain.linearRampToValueAtTime(M,P+.55),F.gain.linearRampToValueAtTime(0,P+1.25),L.connect(N),N.connect(I),C.connect(I),I.connect(F),F.connect(e),F.connect(r),C.start(P),C.stop(P+1.4),L.start(P),L.stop(P+1.4)},place(M){c=M,b()},pause(M){u=M,b()},isOn:()=>a,loaded:()=>h}}function wd(i,e){let t=new Set,n=(...m)=>m.some(p=>t.has(p)),r={Space:"jump",KeyR:"reset",KeyT:"light",KeyM:"sound",KeyF:"portrait",KeyC:"follow",KeyI:"warp",KeyH:"menu",Escape:"menu",KeyP:"places",KeyV:"eyes",KeyB:"bench",KeyG:"hide",KeyO:"ozzy",Enter:"shoot",NumpadEnter:"shoot"},s=["KeyZ","KeyW","KeyS","KeyA","KeyQ","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","ControlLeft","ControlRight"],o=null,a=null,l=0,c=0,u=document.querySelector("#stick"),h=document.querySelector("#pad"),f=document.querySelector("#hop");function d(){l=0,c=0,o=a=null,u.style.transform="",t.clear(),e.bark(!1)}window.addEventListener("keydown",m=>{if(m.metaKey||m.altKey||e.paused())return;if(m.code==="Escape"&&e.hidden()){m.preventDefault(),e.hide();return}if(m.target instanceof HTMLSelectElement||m.target instanceof HTMLInputElement&&m.code.startsWith("Arrow"))return;let p=m.key.toLowerCase()==="m"?"KeyM":m.code;if(p==="KeyE"&&!e.welcome()){m.preventDefault(),m.repeat||e.bark(!0);return}m.target instanceof HTMLButtonElement&&(p==="Enter"||p==="Space")&&(e.welcome()||m.target.matches(":focus-visible"))||e.welcome()&&(p==="Enter"||p==="Space"||s.includes(p)&&!p.startsWith("Shift")&&!p.startsWith("Control"))&&(m.preventDefault(),e.start(),!s.includes(p))||(r[p]?(m.preventDefault(),m.repeat||e[r[p]]()):s.includes(p)&&(m.preventDefault(),t.add(p)))}),window.addEventListener("keyup",m=>{t.delete(m.code),m.code==="KeyE"&&e.bark(!1)}),window.addEventListener("blur",d),document.addEventListener("visibilitychange",()=>{d(),document.hidden&&!e.paused()&&!e.welcome()&&e.menu()}),i.addEventListener("pointerdown",m=>{e.paused()||e.welcome()||(i.focus({preventScroll:!0}),i.setPointerCapture(m.pointerId),o={x:m.clientX,y:m.clientY,x0:m.clientX,y0:m.clientY,id:m.pointerId,moved:!1})}),i.addEventListener("pointerup",m=>{e.hidden()&&o?.id===m.pointerId&&!o.moved&&Math.hypot(m.clientX-o.x0,m.clientY-o.y0)<6&&e.hide()}),i.addEventListener("contextmenu",m=>m.preventDefault()),i.addEventListener("pointermove",m=>{!o||o.id!==m.pointerId||(Math.hypot(m.clientX-o.x0,m.clientY-o.y0)>=6&&(o.moved=!0),e.look((m.clientX-o.x)*.006,(m.clientY-o.y)*.005),o.x=m.clientX,o.y=m.clientY)}),i.addEventListener("lostpointercapture",()=>{o=null}),i.addEventListener("wheel",m=>{m.preventDefault(),!e.paused()&&!e.welcome()&&e.zoom(yt(m.deltaY,-240,240)*.0026)},{passive:!1});function g(m){if(m.pointerId!==a)return;let p=h.getBoundingClientRect(),b=(m.clientX-p.left-p.width*.5)/44,T=(m.clientY-p.top-p.height*.5)/44,_=1/Math.max(1,Math.hypot(b,T));l=b*_,c=-T*_,u.style.transform="translate("+l*36+"px,"+-c*36+"px)"}h.addEventListener("pointerdown",m=>{m.preventDefault(),a=m.pointerId,h.setPointerCapture(m.pointerId),g(m)}),h.addEventListener("pointermove",g),h.addEventListener("lostpointercapture",()=>{l=c=0,a=null,u.style.transform=""}),f.addEventListener("pointerdown",m=>{m.preventDefault(),e.jump()});let x=document.getElementById("bark");x.addEventListener("pointerdown",m=>{m.preventDefault(),x.setPointerCapture(m.pointerId),e.bark(!0)});for(let m of["pointerup","pointercancel","lostpointercapture"])x.addEventListener(m,()=>e.bark(!1));return x.addEventListener("keydown",m=>{(m.code==="Space"||m.code==="Enter")&&!m.repeat&&e.bark(!0)}),x.addEventListener("keyup",m=>{(m.code==="Space"||m.code==="Enter")&&e.bark(!1)}),{clear:d,read(){let m=Number(n("KeyZ","KeyW","ArrowUp"))-Number(n("KeyS","ArrowDown"))+c,p=Number(n("KeyD"))-Number(n("KeyQ","KeyA"))+l,b=Number(n("ArrowRight"))-Number(n("ArrowLeft")),T=Math.hypot(m,p),_=a!=null?4.2*yt((T-.07)/.93,0,1):n("ShiftRight","ShiftLeft")?4.2:n("ControlLeft","ControlRight")?.6:1.8;return{forward:m,right:p,turn:b,speed:T>.07?_:0}}}}var Di=(...i)=>new z(...i),zl=Math.PI;function Li(i,e=0,t=0,n=0){let r=new ht;return r.position.set(e,t,n),i.add(r),r}function Ry(i,e,t=13,n=9){let r=new Ci(i.map(c=>Di(...c))),s=r.computeFrenetFrames(t,!1),o=[],a=[];for(let c=0;c<=t;c++){let u=c/t*(e.length-1),h=Math.floor(u),f=zt.lerp(e[h],e[Math.min(e.length-1,h+1)],u-h),d=r.getPointAt(c/t);for(let g=0;g<n;g++){let x=zl*2*g/n,m=d.clone().addScaledVector(s.normals[c],Math.cos(x)*f).addScaledVector(s.binormals[c],Math.sin(x)*f);if(o.push(...m.toArray()),c){let p=(c-1)*n+g,b=(c-1)*n+(g+1)%n;a.push(p,b,p+n,b,b+n,p+n)}}}let l=new st;return l.setAttribute("position",new Ve(o,3)),l.setIndex(a),l.computeVertexNormals(),l}function Iy(){let i=new mt({vertexColors:!0,side:ft,specular:2433821,shininess:22}),e=new mt({vertexColors:!0,shininess:76,specular:6446677}),t=new Map,n=new on(1,18,14),r=new on(1,10,7);function s(c,u,h,f=[0,0,0],d=[1,1,1],g=[0,0,0],x=i){let m=t.get(c);m||(m=new Map,t.set(c,m)),m.has(x)||m.set(x,{p:[],c:[],n:[],i:[]});let p=m.get(x),b=p.p.length/3,T=new ve(Array.isArray(h)?h[0]:h),_=Array.isArray(h)?new ve(h[1]):null,S=new Xe().compose(Di(...f),new Wt().setFromEuler(new ln(...g)),Di(...d)),w=new Ke().getNormalMatrix(S),A=Di(),E=u.attributes.position;for(let v=0;v<E.count;v++){A.fromBufferAttribute(E,v).applyMatrix4(S),p.p.push(A.x,A.y,A.z),A.fromBufferAttribute(u.attributes.normal,v).applyNormalMatrix(w),p.n.push(A.x,A.y,A.z);let y=1+A.y*.119,M=_?T.clone().lerp(_,Math.floor(v/9)/13):T;p.c.push(M.r*y,M.g*y,M.b*y)}for(let v of u.index.array)p.i.push(v+b);u!==n&&u!==r&&u.dispose()}function o(c,u,h,f,d,g,x=g,m=g,p=[0,0,0],b){s(c,g>.046||x>.05?n:r,u,[h,f,d],[g,x,m],p,b)}function a(c,u,h,f){s(c,Ry(h,f),u)}function l(){for(let[c,u]of t)for(let[h,f]of u){let d=new st;for(let[x,m]of[["position",f.p],["color",f.c],["normal",f.n]])d.setAttribute(x,new Ve(m,3));d.setIndex(f.i);let g=new qe(d,h);c.add(g)}t.clear(),n.dispose(),r.dispose()}return{ball:o,add:s,tube:a,build:l,lensMaterial:e}}function Py(i,e,t){let{add:n,tube:r,ball:s}=t,o=Li(i,e*.135,.065,-.076),a=[e*.39,.34,-.03],l=[0,0,0],c=[e*.165,.092,-.066],u=[[.76,.212,-.09],[.714,.015,-.165],[.56,-.1,-.28],[.39,-.168,-.33],[.137,-.147,-.188],[0,0,0]].map(([f,d,g])=>[f*e,d,g]),h=Di(...a);for(let f=0;f<u.length-1;f++){let d=[],g=[],m=Di(...u[f]),p=Di(...u[f+1]);for(let T=0;T<=8;T++)for(let _=0;_<=8;_++){let S=_/8,w=T/8,A=m.clone().lerp(p,S).lerp(h,.22*Math.sin(zl*S)),E=h.clone().lerp(A,w);E.z+=.049*Math.sin(zl*w)*Math.sin(zl*S),d.push(E.x,E.y,E.z);let v=T*9+_;T&&_&&g.push(v-8-2,v-8-1,v,v-8-2,v,v-1)}let b=new st;b.setAttribute("position",new Ve(d,3)),b.setIndex(g),b.computeVertexNormals(),n(o,b,f===0?16362057:f%2?15693359:15829554)}for(let f of u){let d=h.clone().lerp(Di(...f),.46);d.z+=.006,r(o,2192465,[a,d.toArray(),f],[.019,.011,.002])}return r(o,2792808,[l,c,a,[.59*e,.341,-.05],u[0]],[.05,.036,.027,.014,.001]),s(o,4896114,...a,.037),r(o,16171097,[a,[e*.442,.412,-.057],[e*.496,.437,-.104]],[.026,.018,.001]),o}function Ol(){let i=Iy(),{ball:e,tube:t,lensMaterial:n}=i,r=new ht;r.name="Le Graoully";let s=Li(r),o=Li(s,0,.18,.044),a=Li(o,0,-.076,.155),l=2660456,c=4370025,u=8768361,h=12245875,f=1338205,d=16759873,g=16160294,x=16770730,m=868922,p=4069924,b=[],T=[],_=[],S=Li(s,0,-.132,-.13),w=Li(o,0,.025,.165);e(s,l,0,-.078,0,.225,.248,.197),e(s,c,0,-.019,.014,.182,.237,.152),e(s,l,0,.104,.016,.136,.128,.139),e(s,16235086,0,-.105,.077,.185,.207,.142);for(let v=0;v<5;v++){let y=v*.052;e(s,v<2?16768128:16763744,0,-.017-y,.184-.4*Math.pow(y-.066,2)*4,.127+.029*Math.sin(.82*v),.046,.044,[0,0,0])}t(S,l,[[0,0,0],[.01,-.072,-.167],[.18,-.09,-.347],[.302,.038,-.455],[.27,.14,-.48]],[.134,.099,.063,.029,.004]),e(S,g,.289,.115,-.474,.034,.076,.067,[.16,0,.32]);for(let v=0;v<5;v++){let y=v/4;e(S,d,.2*y,.044-.09*y,-.07-.286*y,.028,.075-.039*y,.045,[.48,0,0])}e(o,l,0,.012,0,.224,.205,.191),e(o,c,0,.038,.03,.225,.175,.174),e(o,2652755,0,-.041,.133,.188,.107,.166),e(a,f,0,-.035,.051,.157,.058,.108),e(a,x,0,-.049,.057,.137,.049,.103),e(a,p,0,-.003,.064,.148,.019,.106),e(a,16019817,0,-.001,.112,.085,.016,.06),e(o,6932081,0,-.036,.204,.174,.075,.123),e(o,u,0,-.032,.237,.151,.068,.107),t(o,m,[[-.162,-.067,.214],[-.111,-.093,.272],[0,-.1,.3],[.111,-.093,.272],[.162,-.067,.214]],[.003,.006,.007,.006,.003]),e(s,12793386,0,.033,.013,.204,.041,.178),e(s,16759591,0,.013,.201,.039,.037,.034,void 0,n),e(s,7815963,0,.005,.234,.006,.009,.004),t(s,16734018,[[-.13,.044,.116],[0,.008,.194],[.134,.044,.117]],[.017,.02,.017]);for(let v of[-1,1]){T.push(Py(s,v,i)),t(o,[14121506,16773024],[[v*.132,.129,.001],[v*.17,.211,-.025],[v*.205,.28,-.091],[v*.208,.301,-.164]],[.076,.059,.034,.001]);for(let C=0;C<3;C++)e(o,C===1?u:l,v*(.205+C*.007),.091-.058*C,-.041,.128-.014*C,.043,.049,[.1,.38*v,(.61-.36*C)*v]);e(o,3512666,v*.14,-.035,.115,.092,.081,.093);let y=.119*v;e(w,1529924,y,.014,-.017,.087,.093,.069),e(w,16773843,y,.014,.001,.079,.084,.062),e(w,11557661,y-.013*v,.013,.046,.054,.062,.032,void 0,n),e(w,1380643,y-.016*v,.016,.057,.047,.056,.029,void 0,n),e(w,16777215,y-.016*v-.011,.041,.084,.014,.015,.008),e(w,16767892,y-.016*v+.019,-.005,.084,.005,.006,.005),t(o,m,[[v*.056,.117,.167],[v*.113,.141,.15],[v*.192,.102,.107]],[.008,.016,.004]),e(o,4955731,v*.061,.007,.305,.037,.027,.022),e(o,2380608,v*.061,.013,.321,.02,.013,.009);for(let C=0;C<3;C++)e(o,16564580,v*(.158+C*.019),-.035+.012*(C%2),.222-.012*C,.009,.009,.005);t(o,16773072,[[v*.12,-.077,.265],[v*.119,-.107,.27],[v*.106,-.128,.261]],[.021,.014,.001]);let M=Li(s,v*.188,-.029,.056);b.push(M),t(M,l,[[0,0,0],[v*.039,-.068,.064],[v*-.012,-.084,.13]],[.06,.051,.039]),e(M,c,v*-.012,-.084,.126,.055,.05,.047);let P=Li(s,v*.119,-.231,0);_.push(P),e(P,l,v*.023,0,.008,.086,.093,.093),e(P,c,v*.025,-.054,.084,.078,.055,.101),e(P,h,v*.025,-.078,.102,.068,.034,.074);for(let C=-1;C<=1;C++)e(M,u,v*(-.026+.023*C),-.097,.155,.018,.028,.019),e(P,x,v*(.028+.036*C),-.058,.16+.01*(C===0),.017,.015,.031);for(let C=0;C<6;C++)e(s,C%2?u:h,v*(.205-.014*(C%3)),-.152+.057*(C%3),-.016+.066*Math.floor(C/3),.015,.023,.02)}for(let v=0;v<4;v++)e(o,v%2?g:d,0,.198-v*v*.014,-.076*v+.054,.031,.067,.054,[-.3-v*.19,0,0]);i.build();let A=[-1,1];function E(v,y=0,M=0,P=1,C=0){let L=Math.sin(v*7.6),N=Math.sin(v*3);s.position.y=P*.034*L+y*.119+M*.152+.009*N,s.rotation.z=.047*Math.sin(v*2.2)+y*.056,s.rotation.x=.06*L-.15*y-.28*M,o.rotation.set(.046*Math.sin(v*3.1)+C-.37*y-.25*M,.115*Math.sin(v*2.1),-.09+.13*Math.cos(v*1.52)+M*.32),a.rotation.x=.12+.09*N+.72*y+.58*M,w.scale.y=1-.96*Math.pow(Math.max(0,Math.cos(v*1.91-3)),150)*(1-M),S.rotation.y=.62*Math.sin(v*3.5),S.rotation.x=.25*Math.sin(v*3.8-.6);for(let I=0;I<2;I++){let F=A[I];T[I].rotation.z=F*(-.01+.44*L*(P*.78+.35)+.57*M),T[I].rotation.y=F*(.11+.2*Math.sin(v*7.6+.64)),b[I].rotation.z=F*(-.35+.08*N+.65*y+1.36*M),_[I].rotation.x=-.19+.23*F*Math.sin(v*4.4)+M*.53}}return{root:r,animate:E}}var nr=(...i)=>new z(...i),kl=i=>document.getElementById(i),_o=Math.PI,An=(i,e)=>i>=0&&i<e?Math.sin(_o*i/e):0,Vl=i=>yt(i,0,1),Td=(i,e,t)=>zt.smoothstep(i,e,t);function Ly(i){let e=new ht;i.add(e);let t=new mt({color:10266558,shininess:47,specular:16379342,side:ft}),n=new mt({color:14648392,shininess:38,specular:16770758}),r=new Js([[0,0],[.15,0],[.18,.047],[.178,.054],[.176,.053],[.148,.005],[0,.005]].map(([f,d])=>new be(f,d)),112),s=r.attributes.position;for(let f=0;f<s.count;f++){let d=nr().fromBufferAttribute(s,f);if(d.y>.04){let g=1+.031*Math.sin(Math.atan2(d.x,d.z)*28);s.setXYZ(f,d.x*g,d.y,d.z*g)}}r.computeVertexNormals(),e.add(new qe(r,t));let o=new qe(new Sn(.181,.008,8,64),n);o.rotation.x=_o/2,o.position.y=.05,e.add(o);let a=[16764744,16746574,1029535,15617605,16774333,8900149],l=new bn(new sn(.032,.086),new At({side:ft}),100);l.frustumCulled=!1,i.add(l);let c=new Ut;for(let f=0;f<l.count;f++)l.setColorAt(f,new ve(a[f%a.length]));let u=[];for(let f=0;f<3;f++){let d=new qe(new Sn(1,.018,6,40),new At({color:16767603,transparent:!0,opacity:.8,depthWrite:!1}));i.add(d),u.push(d)}function h(f,d,g,x,m,p=!0){for(let[_,S]of u.entries()){let w=(g-_*.075)/(x?.59:.42);S.visible=w>=0&&w<1,S.visible&&(S.position.copy(f).addScaledVector(d,.23+w*(x?1.06:.63)),S.position.y+=.36+w*.24,S.quaternion.setFromUnitVectors(nr(0,0,1),d),S.scale.setScalar(.055+w*(x?.44:.19)),S.material.opacity=1-w)}if(e.visible=p&&m&&g>.24,l.visible=m&&g>.26&&g<3.8,!e.visible&&!(m&&!p))return;let b=Vl((g-.24)/1.01),T=b+.045*An(b,1);if(e.position.copy(f).addScaledVector(d,1.14-.5*T),e.position.z+=.13*T,e.position.y+=.83*(1-b)+2.21*b*(1-b)+.011+.078*An(g-1.25,.25)+.028*An(g-1.5,.16),e.rotation.set(-2*_o*b,3*b,-6*_o*b-.41*An(g-1.25,.26)),e.scale.setScalar(Vl(b*9)),!!l.visible){for(let _=0;_<l.count;_++){let S=_*2.39996,w=Math.max(0,g-.26-_%7*.036),A=.32+_%13*.095;c.position.copy(f).addScaledVector(d,1.47+A*w*Math.cos(S)),c.position.z+=Math.sin(S)*A*w,c.position.y+=Math.max(.026,.85+(1.45+_%14*.159)*w-2.27*w*w),c.rotation.set(S+4*w,7*w+S,9*w),c.scale.setScalar(1-Td(w,1.65,3.06)),c.updateMatrix(),l.setMatrixAt(_,c.matrix)}l.instanceMatrix.needsUpdate=!0}}return h}function Ad(i,e,t,n,r,s){let o=new ht;i.add(o);let a=Ol();o.add(a.root);let l=a.root,c=Ly(o),u=nr(),h=nr(),f=nr(1,0,0),d=nr(),g=kl("hic"),x=kl("bark"),m=kl("power"),p=kl("reply"),b=0,T=0,_=-99,S=0,w=-99,A=!1,E=null,v="roam",y=0,M=!1,P="",C=0,L=0,N=1,I=!1,F=te=>{v=te},U=()=>v!=="roam";function k(te,he){p.textContent=te,p.hidden=!1,L=b+he}function G(te,he=.72){P=te,C=b+he}function $(){F("roam"),y=L=0,_=w=-99,A=M=I=!1,E=null,p.hidden=x.hidden=g.hidden=!0,m.style.transform="scaleX(0)",S=b+.38,x.classList.remove("hold")}let q=()=>v==="hello"||v==="charge";function j(te,he,oe){if(!oe){if(M=te,!te){y=0;return}if(v==="roam"&&b-_>.55){t.bark(!1),G("Ouaf\u202F!",.49),_=b;return}if(he){if(v==="hello"&&N===2){F("fit"),_=b,M=!1,t.bark(!1),G("Wouf\u202F!",.6),x.hidden=!0,k("\xAB\u202FNe bouge plus\u2026\u202F\xBB",1.2);return}v==="hello"&&(F("small"),_=b,t.bark(!1),G("Wouf\u202F?",.74),x.hidden=!0,k("\xAB Oh, adorable\u202F! Tu sais aussi faire peur\u202F? \xBB",2.45))}}}function fe(te){if(F("hello"),M=!1,y=0,E=null,f.set(1,0,0),x.querySelector("span").textContent=N===2?"S\u2019asseoir":"Aboyer",x.hidden=!1,N===2){k("\xAB\u202FTu as tout retrouv\xE9\u202F! Assis, Marlow, que je t\u2019\xE9pingle ta cocarde.\u202F\xBB",4.6),_=-99;return}k("\xAB Fais-moi peur, Marlow\u202F! \xC7a arr\xEAtera mon\u2026 HIC\u202F! \xBB",4.2),S=b+.87,_=-99}function ae(te){if(N===2){let he=[,["\xAB\u202FBien vu\u202F! J\u2019ai tout sem\xE9 en volant au-dessus de Metz. Quelle t\xEAte en l\u2019air\u202F!\u202F\xBB",3.4],["\xAB\u202FBleu marine et orange\u202F: les couleurs des Ambassadogs\u202F!\u202F\xBB",3.4],["\xAB\u202FLa place est fouill\xE9e. Le reste est tomb\xE9 dans la cath\xE9drale\u202F!\u202F\xBB",3.4],["\xAB\u202FLes vitraux brillent, mais pas autant que toi, Marlow.\u202F\xBB",3.2],["\xAB\u202FPlus qu\u2019une pi\xE8ce\u202F!\u202F\xBB",2.2],["\xAB\u202FTout y est\u202F! Rejoins-moi dans le ch\u0153ur pour la c\xE9r\xE9monie.\u202F\xBB",3.6]];he[te]&&k(...he[te]);return}te===1&&k("\xAB Une mirabelle\u202F! J\u2019en avais mis\u2026 HIC\u2026 douze sur ma tarte. \xBB",3.3),te===2&&k("\xAB \xC0 bien y r\xE9fl\xE9chir, le moule n\u2019\xE9tait pas comestible. \xBB",3.4),te===3&&k("\xAB Vite, dans la cath\xE9drale\u202F! Je crois que je vais\u2026 HIC\u202F! \xBB",3.3)}function Y(te,he,oe,ie,ze,O,je,_e,Ne,ge,lt){b=he;let pe=U();L&&b>L&&(p.hidden=!0,L=0),v==="small"&&b-_>1.31&&(F("charge"),x.hidden=!1,M=!1,x.querySelector("span").textContent="Maintenir pour un gros WOUF",x.classList.add("hold")),v==="charge"&&(y=M?Vl(y+te/1.12):0,m.style.transform="scaleX("+y+")",y>=.9999&&(F("party"),_=b,w=b,A=!1,n(),t.bark(!0),G("WOUUUUF\u202F!",.85),p.hidden=x.hidden=!0));let Ie=b-_,at=v==="party";at&&Ie>1.25&&!A&&(A=!0,t.clang(),G("CLONG\u202F!",.78),k("\xAB Ah, le voil\xE0, mon moule\u202F! \xBB",1.64)),at&&Ie>2.91&&w>=0&&(w=-99,t.hic(),G("Hic\u202F?",.89),k("Marlow vient d\u2019attraper le hoquet\u2026",1.2)),at&&Ie>4.26&&(F("complete"),p.hidden=!0,s());let Ye=v==="fit";Ye&&Ie>.9&&!I&&(I=!0,n(),t.medal(6),G("CLIC\u202F!",.8)),Ye&&Ie>2.3&&Ie-te<=2.3&&k("\xAB\u202FMarlow, Ambassadog officiel de Metz\u202F!\u202F\xBB",2.1),Ye&&Ie>4.6&&(F("complete"),p.hidden=!0,s()),pe||f.set(Math.cos(je),0,Math.sin(je)),N===2?c(O,f,Ie-1.4,Ye,Ye&&Ie>1.4||N===2&&v==="complete",!1):c(O,f,Ie,at,at||v==="complete"),l.visible=ie||oe&&(!Ne||pe),N===1&&!at&&b>S&&l.visible&&v!=="complete"&&(S=b+3.74,!ie&&!Ne&&(pe||_e?.dist<6)&&(t.hic(),G("HIC\u202F!",.65)));let R=N===1?An(b-S+3.74,.34):0,Z=at?An(Ie-.1,.84):Ye?.35*An(Ie-.85,.7):v==="small"?.28*An(Ie-.08,.54):0;if(ie){ge.updateMatrixWorld();let J=lt?1.78:1.62;d.set(lt?.62:.648,lt?.6:.385,.4).unproject(ge);let re=d.sub(ge.position).normalize();l.position.copy(ge.position).addScaledVector(re,J),l.position.y+=.025*Math.sin(b*1.72),l.rotation.y=Math.atan2(-re.x,-re.z)-.48,l.scale.setScalar(lt?.145:Math.min(.291,.195*ge.aspect)),a.animate(b,R,0,1,.28)}else if(pe)l.position.copy(O),l.position.x+=1.46,l.position.y+=.69+.043*Math.sin(b*1.8),l.rotation.y=-1.2,l.scale.setScalar(lt?.88:.99),a.animate(b,R,Z,1,.19);else if(oe&&_e){E!==_e.key&&(u.copy(l.position),h.set(_e.x,ze.nav.height(_e.x,_e.z)+1.11,_e.z),_e.key>=0&&(h.x+=.43,h.z+=.15),T=b-(E==null?3:0),E=_e.key);let J=Vl((b-T)/2.27);l.position.lerpVectors(u,h,Td(J,0,1)),l.position.y+=.12*Math.sin(b*1.88)+Math.sin(J*_o)*Math.min(7,u.distanceTo(h)*.163);let re=O.x-l.position.x,ne=O.z-l.position.z;l.rotation.y=Math.atan2(re,ne),l.scale.setScalar(.94),a.animate(b,R,0,1,.125)}if(g.hidden=ie||b>C||!P,!g.hidden){ge.updateMatrixWorld();let J=P==="CLIC\u202F!",re=P.startsWith("C")&&!J,ne=P.startsWith("W")||P.startsWith("O")||P.startsWith("Hic")||J;d.copy(ne?O:l.position),d.y+=ne?.68:re?.28:.65,re&&(d.x-=.62),d.project(ge),g.hidden=Math.abs(d.x)>1.05||d.z>1||d.z<-1,g.textContent=P,g.style.left=yt((d.x+1)*50,15,85)+"%",g.style.top=yt((1-d.y)*50,17,75)+"%",g.classList.toggle("loud",at&&Ie<1)}if(Ye){let J=Ie<3.5;return{bounce:J?0:An(Ie-3.55,.42)*.13,charge:0,lookUp:!0,sit:J,dressed:I,shine:I?An(Ie-.9,1.3):0}}return{bounce:An(Ie,at?.51:.32)*(at?.16:.054),charge:v==="charge"?y:0,lookUp:U(),dressed:N===2&&v==="complete",shine:0}}function ee(te,he,oe){let ie=oe?1:0,ze=v==="party"||v==="fit"?.19*An(b-_,2.4):0;te.position.copy(he).add(nr(-.65-ie*1.18,.85+ie*.21,1.91-ie*.23+ze)),te.fov=oe?72:Math.max(46,62/te.aspect),te.lookAt(he.x+.76,he.y+.54+ze*.45,he.z),te.updateProjectionMatrix()}return{root:o,dragon:l,update:Y,press:j,reset:$,encounter:fe,acting:U,endView:ee,collect:ae,ready:q,setLevel:te=>{N=te},status:()=>({state:v,charge:y,mould:A,level:N,dressed:I})}}function Ed(i,e,t,n){let r=new Mn(256,256,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:ti}),s=new Yi(-1,1,1,-1,.1,15);s.layers.set(3),s.up.set(0,0,-1);for(let d of[t,n])d.traverse(g=>{g.isMesh&&g.layers.enable(3)});let o={value:new z},a={value:new ot},l={value:r.texture},c=new At({side:ft,depthTest:!1,depthWrite:!1,fog:!1});c.onBeforeCompile=d=>{d.uniforms.uProjection=o,d.vertexShader=`uniform vec3 uProjection;
`+d.vertexShader.replace("#include <project_vertex>",`
     vec4 ink=modelMatrix*vec4(transformed,1.);
     ink.xz-=uProjection.xz*(ink.y-uProjection.y);
     gl_Position=projectionMatrix * viewMatrix * ink;
   `)};let u=new ve;function h(d,g,x,m,p,b){if(b){a.value.set(0,0,1,0);return}let[T,_,S]=x?[.12,.14,.29]:[[-.542,.625,.56],[-1.95,.784,.57],[.505,.666,.39]][m],w=p?1.82:m===1?1.37:.99,A=d.x+(p?.7:0);a.value.set(A,d.z,w,S),o.value.set(T,g,_),s.position.set(A,g+5,d.z),s.lookAt(A,g,d.z),s.right!==w&&(s.left=s.bottom=-w,s.right=s.top=w,s.updateProjectionMatrix());let E=i.background,v=i.overrideMaterial,y=e.getRenderTarget(),M=e.getClearAlpha(),P=e.shadowMap.enabled;e.getClearColor(u),i.background=null,i.overrideMaterial=c,e.shadowMap.enabled=!1,e.setClearColor(0,0),e.setRenderTarget(r),e.render(i,s),e.setRenderTarget(y),e.setClearColor(u,M),e.shadowMap.enabled=P,i.overrideMaterial=v,i.background=E}function f(d){d.uniforms.uShadowCenter=a,d.uniforms.uShadowTexture=l,d.fragmentShader=`uniform vec4 uShadowCenter;uniform sampler2D uShadowTexture;
`+d.fragmentShader.replace("#include <color_fragment>",`
       #include <color_fragment>
       vec2 qShade=(vLocal.xz-uShadowCenter.xy)/uShadowCenter.z;
       float edgeShade=max(abs(qShade.x),abs(qShade.y));
       if(edgeShade<1.&&uShadowCenter.w>0.) {
         vec2 lookup=.5+vec2(.5,-.5)*qShade;
         float ink=textureLod(uShadowTexture,lookup,1.1).r;
         ink=mix(ink,textureLod(uShadowTexture,lookup,2.4).r,.47);
         diffuseColor.rgb*=1.-vec3(1.,.92,.79)*ink*uShadowCenter.w*(1.-smoothstep(.75,1.,edgeShade));
       }
     `)}return{draw:h,apply:f}}var Dy=[[-34,62.5,.773,0,-1],[-12,62.5,.704,0,-1],[8,62.5,.678,0,-1],[27.6,44.2,.518,-1,0],[27.6,57.2,.68,-1,0]],Uy=[[-50.501,2.457,.926,1,0],[-50.501,-2.457,.926,1,0]],Gl=[["La cath\xE9drale depuis la place",0,-35,58.4,[-20,32,0],80],["L\u2019h\xF4tel de ville",0,-49,39,[-17,7,78],60],["Le corps de garde",0,-33,44,[29,7,46],54],["La fa\xE7ade ouest",0,-99,1,[-61,21,0],79],["Le portail",0,-79,0,[-61,3,0],69],["Le banc de la place",0,-34,61,null,0],["La grande nef",1,-53,0,[0,9,0],70],["Les vo\xFBtes",1,-36,0,[-34,41,0],79],["Les vitraux",1,-12,-1,[-12,14,-16],68],["La crois\xE9e du transept",1,7,0,[-61,13,0],66],["Le ch\u0153ur",1,8,0,[28,8,2],66],["Une chaise dans la nef",1,-51.5,2.4,null,0]];function Au(i,e,t){let n;for(let[r,[s,o,a,l,c]]of(i?Uy:Dy).entries()){let u=_t(e.x,e.z,s,o);if(t!==void 0&&t!==r||n&&n.dist<u)continue;let h=i?0:.507,f=s+h*c-(i?.004:.025)*l,d=o-h*l-(i?.004:.025)*c;n={index:r,x:f,y:a+(i?0:.007),z:d,dist:u,dx:l,dz:c,heading:Math.atan2(c,l),exit:i?[-51.55,Math.sign(o)*1.48]:[f+l*1.35+(r===2?.99:0),d+c*1.35]}}return n}function Cd(i,e,t){if(i.clear(e,t))return[e,t];for(let n=.08;n<=3;n+=.08)for(let r=0;r<32;r++){let s=r*Math.PI/16,o=e+n*Math.cos(s),a=t+n*Math.sin(s);if(i.clear(o,a))return[o,a]}throw Error("Point de vue hors de la zone de visite")}function Rd(i,e,t,n,r,s,o,a,l){let c=t&&!n?-t.dz*.875:0,u=t&&!n?t.dx*.875:0,h=e.x+c,f=e.y+(t?.805:1.59),d=e.z+u;i.position.set(h,f,d),i.clearViewOffset(),i.fov=yt(o+(l?13:0),24,96),i.lookAt(a.set(h+Math.cos(r)*Math.cos(s),f-Math.sin(s),d+Math.sin(r)*Math.cos(s))),i.updateProjectionMatrix()}function Id(i,e){let t=i.querySelectorAll("section");Gl.forEach(([n,r,s,o,a],l)=>{let c=document.createElement("button");c.dataset.spot=l,c.type="button";let u=document.createElementNS("http://www.w3.org/2000/svg","svg"),h=document.createElementNS(u.namespaceURI,"use");h.setAttribute("href",a?"#pin":"#sofa"),u.append(h),c.append(u,document.createTextNode(n)),c.addEventListener("click",()=>e(l)),t[r].append(c)})}var Vt=[{label:"La cath\xE9drale",zone:0,spot:[-33,52.5],aim:[-30,6,14],tip:"Mets la cath\xE9drale derri\xE8re Marlow."},{label:"L\u2019h\xF4tel de ville",zone:0,spot:[-24,59],aim:[-24,5,67.6],tip:"L\u2019h\xF4tel de ville doit \xEAtre dans la photo."},{label:"Le banc de la place",zone:0,spot:[-12,62],bench:1,tip:"Assieds Marlow sur le banc."},{label:"Avec Arry",zone:0,friend:!0,tip:"Appelle Arry et prenez la pose tous les deux."},{label:"Les vitraux",zone:1,spot:[-12,-10],aim:[-12,6,-15.5],tilt:-.3,tip:"Les vitraux doivent \xEAtre derri\xE8re Marlow."},{label:"Le Graoully dans le ch\u0153ur",zone:1,spot:[14,0],aim:[15.9,1.05,.42],dragon:!0,tip:"Le Graoully doit \xEAtre dans la photo."}],Ny="#f6c84c",Fy="#1f2c5c";function By(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.translate(128,128);let t=e.createRadialGradient(0,0,40,0,0,128);t.addColorStop(0,"rgba(255,214,110,.55)"),t.addColorStop(.72,"rgba(255,196,70,.3)"),t.addColorStop(1,"rgba(255,190,60,0)"),e.fillStyle=t,e.fillRect(-128,-128,256,256),e.strokeStyle="#ffe7a3",e.lineWidth=9,e.beginPath(),e.arc(0,0,92,0,7),e.stroke(),e.fillStyle="#ffd25e";for(let[r,s,o,a]of[[0,22,34,28],[-40,-14,13,17],[-15,-42,13,17],[15,-42,13,17],[40,-14,13,17]])e.beginPath(),e.ellipse(r,s,o,a,0,0,7),e.fill();let n=new en(i);return n.colorSpace=xt,n}var Pd=i=>"\u2605".repeat(i)+"\u2606".repeat(3-i);function Ld(i){let e=new ht;e.name="Album",i.add(e);let t=new At({map:By(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),n=new At({color:16766315,transparent:!0,opacity:.18,depthWrite:!1,side:ft,blending:ei}),r=Vt.map(()=>{let E=new ht,v=new qe(new sn(1.1,1.1).rotateX(-Math.PI/2),t),y=new qe(new hn(.42,.5,2.6,24,1,!0),n);return y.position.y=1.3,E.add(v,y),E.visible=!1,e.add(E),E}),s=Ol();s.root.scale.setScalar(.99),s.root.visible=!1,e.add(s.root);let o=new Map,a=new Map,l=!1,c=0;function u(E,v,y){l=y,c=v,a.clear();for(let[C,L]of Vt.entries()){if(r[C].visible=!1,!y||L.zone!==v||!L.spot)continue;let[N,I]=L.spot;if(!E.nav.clear(N,I))for(let F=.1;F<3&&!E.nav.clear(N,I);F+=.1)for(let U=0;U<24;U++){let k=L.spot[0]+F*Math.cos(U*Math.PI/12),G=L.spot[1]+F*Math.sin(U*Math.PI/12);if(E.nav.clear(k,G)){N=k,I=G;break}}a.set(C,[N,I]),r[C].position.set(N,E.nav.height(N,I)+.02,I)}let[M,,P]=Vt[5].aim;s.root.position.set(M,E.nav.height(M,P)+.72,P),s.root.rotation.y=-1.25,s.root.visible=y&&v===1}function h(E,v){let y=Vt[E];return y.zone!==c?null:y.friend?v?[v.x,v.z]:null:a.get(E)||null}function f(E,v,y){let M=-1,P=null,C=1/0;for(let[L,N]of Vt.entries()){let I=h(L,y);if(!I)continue;let F=_t(v.x,v.z,...I),U=N.friend?3.6:N.bench!=null?2.6:1.7;F<U&&(M<0||!o.has(L))&&(M=L),!o.has(L)&&F<C&&(C=F,P={key:L,x:I[0],z:I[1],dist:F});let k=r[L];N.spot&&(k.visible=l&&!o.has(L),k.children[0].rotation.y=E*.6,k.children[1].material.opacity=.13+.07*Math.sin(E*2.4+L))}return s.root.visible&&s.animate(E,0,0,1,-.15),{near:M,next:P}}let d=new z,g=new z,x=new z,m=992/1116;function p(E,v,y=.92){d.copy(v).project(E);let M=Math.min(1,m/E.aspect),P=Math.min(1,E.aspect/m);return d.z>-1&&d.z<1&&Math.abs(d.x)<y*M&&Math.abs(d.y)<y*P}function b(E,{camera:v,dog:y,face:M,sitting:P,seated:C,golden:L,ozzy:N}){let I=Vt[E],F=[];y.getObjectByName("Tete").getWorldPosition(g);let U;I.bench!=null?U=!!C:I.friend?U=!!N&&p(v,x.set(N.x,g.y-.05,N.z),.95):U=[1,.6,.3].some(ae=>p(v,x.set(I.aim[0],I.aim[1]*ae,I.aim[2]),.95)),U||F.push(I.tip),x.copy(v.position).sub(g),x.y=0,x.normalize();let k=Math.cos(M)*x.x+Math.sin(M)*x.z,G=v.position.distanceTo(g),$=p(v,g,.9)&&k>.55&&G>.6&&G<7;$||F.push("Touche l\u2019appareil photo pour voir Marlow de face.");let q=!!P||!!C;q||F.push("Assieds Marlow pour la pose.");let j=Number(U)+Number($)+Number(q),fe=L&&j<3&&j>0;return fe&&j++,{stars:Math.max(1,j),tips:F,glow:fe}}function T(E,v,y){let F=document.createElement("canvas");F.width=1080,F.height=1350;let U=F.getContext("2d");U.fillStyle="#fffdf8",U.fillRect(0,0,1080,1350);let k=E.width,G=E.height,$=992/1116,q=k,j=k/$;return j>G&&(j=G,q=G*$),U.drawImage(E,(k-q)/2,(G-j)/2,q,j,44,44,992,1116),U.textAlign="center",U.textBaseline="middle",U.fillStyle=Fy,U.font="italic 600 54px Georgia,serif",U.fillText(Vt[v].label,1080/2,1222),U.fillStyle=Ny,U.font="54px system-ui,sans-serif",U.fillText(Pd(y),1080/2-150,1298),U.fillStyle="#8a6a3a",U.font="600 30px system-ui,sans-serif",U.textAlign="left",U.fillText("Marlow \xE0 Metz \xB7 Ambassadog",1080/2-60,1300),F.toDataURL("image/jpeg",.9)}function _(E,v,y){let M=o.get(E);return M&&M.stars>v.stars?!1:(o.set(E,{...v,image:y}),!0)}function S(){o.clear()}return{root:e,mount:u,update:f,score:b,develop:T,keep:_,reset:S,marks:E=>{for(let[v,y]of r.entries())y.visible=E&&l&&!!Vt[v].spot&&Vt[v].zone===c&&!o.has(v)},taken:o,total:()=>[...o.values()].reduce((E,v)=>E+v.stars,0),stars:Pd,count:()=>o.size}}function Dd(i,e){let t=i.querySelector("#albumGrid");t.textContent="",i.querySelector("#albumScore").textContent=e.total()+" \xE9toiles sur 18 \xB7 Bravo, Marlow !";for(let[n,r]of Vt.entries()){let s=e.taken.get(n),o=document.createElement("figure");if(s){let l=document.createElement("img");l.src=s.image,l.alt="Photo de Marlow \xB7 "+r.label,o.append(l)}let a=document.createElement("figcaption");if(a.textContent=r.label+(s?" \xB7 "+e.stars(s.stars):""),o.append(a),s){let l=document.createElement("button");l.className="secondary",l.type="button",l.textContent="Enregistrer",l.addEventListener("click",()=>zy(s.image,"marlow-metz-"+(n+1)+".jpg")),o.append(l)}t.append(o)}i.showModal()}async function zy(i,e){try{let n=atob(i.split(",")[1]),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);let s=new Blob([r],{type:"image/jpeg"}),o=new File([s],e,{type:"image/jpeg"});if(navigator.canShare?.({files:[o]})){await navigator.share({files:[o],title:"Marlow \xE0 Metz"});return}}catch(n){if(n?.name==="AbortError")return}let t=document.createElement("a");t.href=i,t.download=e,document.body.append(t),t.click(),t.remove()}var Xn=Math.PI,Oy={Eddy:[{zone:0,at:[-29.25,29.55],face:0,reach:3.4,where:"derri\xE8re la jardini\xE8re"},{zone:0,at:[1.5,29.55],face:Xn,reach:3.4,where:"derri\xE8re la jardini\xE8re"},{zone:1,at:[-35,-9.3],face:0,where:"derri\xE8re une colonne"},{zone:1,at:[4,9.6],face:Xn,where:"derri\xE8re une colonne du ch\u0153ur"}],Arya:[{zone:0,at:[-12,62.75],face:0,reach:2.2,where:"sous un banc"},{zone:0,at:[8,62.75],face:Xn,reach:2.2,where:"sous un banc"},{zone:1,at:[-30,6.2],face:0,where:"derri\xE8re les chaises"},{zone:1,at:[-48,-6.2],face:Xn,where:"derri\xE8re les chaises"}],Ozzy:[{zone:0,at:[-34,62.75],face:0,reach:2.2,where:"sous un banc"},{zone:0,at:[27.85,44.2],face:Xn/2,reach:2.2,where:"sous un banc"},{zone:1,at:[-17.6,-9.3],face:0,where:"derri\xE8re une colonne"},{zone:1,at:[-44.6,9.6],face:Xn,where:"derri\xE8re une colonne"}]};function ky(i){let e=vo({shells:9,density:430,tip:1.12}),t=e.skin,n=[],r=i.shiny(1446160,70),s=i.shiny(2823688,120),o=i.shiny(3810324,20),a=new ve(14462572),l=new ve(15784110),c=new ve(13211219),u=new ve(16180936),h=(y,M,P)=>y.clone().lerp(M,Math.max(0,Math.min(1,P))),f=(y,M,P=!0)=>(y.add(M),P&&n.push(...e.furry(M)),M),d=new ht;d.name="Eddy";let g=i.joint(d,0,0,0),x=.4,m=i.joint(g,0,x,0);f(m,Tn([{p:[-.34,0],w:.03,up:.03,dn:.03},{p:[-.3,.01],w:.095,up:.075,dn:.075},{p:[-.19,.015],w:.11,up:.08,dn:.085},{p:[-.05,.02],w:.12,up:.085,dn:.13},{p:[.1,.025],w:.125,up:.09,dn:.15},{p:[.21,.03],w:.105,up:.09,dn:.13},{p:[.28,.02],w:.07,up:.07,dn:.09},{p:[.31,0],w:.02,up:.02,dn:.02}],{mat:t,colour:(y,M)=>h(h(c,a,.6+M*-.6),l,(-M-.2)*1.6),fur:(y,M)=>.009+(M<-.2?.045*Math.min(1,(-M-.2)*2)*(y>.35?1:.6):0)+(y>.75&&M<.3?.02:0)})),f(m,Tn([{p:[.12,.04],w:.075,up:.08,dn:.085},{p:[.22,.1],w:.07,up:.072,dn:.082},{p:[.3,.16],w:.06,up:.062,dn:.068},{p:[.345,.19],w:.05,up:.05,dn:.05}],{mat:t,colour:(y,M)=>h(a,l,-M*.9),fur:(y,M)=>.018+(M<0?.02:0)}));let p=i.joint(m,.36,.2,0);p.scale.setScalar(1.18);let b=f(p,Tn([{p:[-.075,0],w:.03,up:.03,dn:.03},{p:[-.055,.004],w:.058,up:.055,dn:.05},{p:[-.005,.005],w:.066,up:.058,dn:.055},{p:[.045,0],w:.058,up:.046,dn:.052},{p:[.075,-.016],w:.045,up:.03,dn:.046},{p:[.13,-.022],w:.04,up:.027,dn:.042},{p:[.168,-.022],w:.034,up:.025,dn:.036},{p:[.184,-.022],w:.016,up:.014,dn:.016}],{mat:t,colour:(y,M)=>y>.55?h(a,l,.15+-M*.3):h(a,c,M*.4),fur:(y,M)=>y<.45?.008:.003})),T=tr(p,b,[.3,-.004,0],[0,-.004,0],.006);i.blob(p,r,T.x,T.y,0,.021,.017,.027);for(let y of[-1,1])i.blob(p,r,T.x+.006,T.y-.001,y*.011,.004,.005,.006);let _=i.blob(p,i.pink,.11,-.062,0,.026,.007,.02,0,0,-.15),S=[];for(let y of[-1,1]){let M=tr(p,b,[.2,.022,y*.14],[0,.022,y*.02],.004);i.blob(p,o,M.x,M.y,M.z,.014,.0095,.011,0,y*-.5,0),i.blob(p,s,M.x+.002,M.y,M.z+y*.002,.011,.0085,.009,0,y*-.5,0),i.blob(p,i.shine,M.x+.006,M.y+.003,M.z+y*.005,.0025);let P=i.joint(p,-.005,.035,y*.06),C=Tn([{p:[0,.01],w:.01,up:.022,dn:.022},{p:[.01,-.03],w:.011,up:.035,dn:.03},{p:[.018,-.075],w:.01,up:.032,dn:.028},{p:[.02,-.1],w:.006,up:.012,dn:.012}],{mat:t,colour:()=>c,fur:()=>.016,ring:16});C.rotation.y=y*-.15,f(P,C),P.userData.side=y,S.push(P)}let w=i.joint(m,-.32,.04,0);f(w,Tn([{p:[0,0],w:.03,up:.03,dn:.03},{p:[-.12,.02],w:.024,up:.024,dn:.024},{p:[-.25,0],w:.018,up:.018,dn:.018},{p:[-.36,-.05],w:.008,up:.008,dn:.008}],{mat:t,colour:(y,M)=>h(a,u,M*1.2),fur:(y,M)=>.02+(M>0?.06*Math.sin(Math.PI*Math.min(1,y*1.2)):0),ring:16}));let A=[],E=(y,M,P,C)=>{let L=i.joint(g,y,M,P);f(L,Tn(C?[{p:[0,.1],w:.015,up:.015,dn:.015},{p:[0,.05],w:.044,up:.05,dn:.05},{p:[.005,-.05],w:.038,up:.04,dn:.043},{p:[0,-.19],w:.03,up:.032,dn:.034}]:[{p:[0,.11],w:.015,up:.015,dn:.015},{p:[0,.06],w:.055,up:.062,dn:.062},{p:[-.01,-.03],w:.052,up:.06,dn:.066},{p:[.02,-.17],w:.032,up:.035,dn:.04}],{mat:t,colour:(U,k)=>h(a,l,-k*.8),fur:(U,k)=>.012+(k<-.1?.035*(C?U:1-U*.5):0),ring:18}));let N=i.joint(L,C?0:.02,C?-.17:-.15,0);f(N,Tn(C?[{p:[0,.055],w:.012,up:.012,dn:.012},{p:[0,.03],w:.031,up:.033,dn:.035},{p:[.004,-.12],w:.023,up:.024,dn:.026},{p:[.008,-.16],w:.021,up:.022,dn:.024}]:[{p:[0,.06],w:.012,up:.012,dn:.012},{p:[0,.035],w:.034,up:.037,dn:.042},{p:[-.05,-.1],w:.024,up:.026,dn:.03},{p:[-.043,-.2],w:.021,up:.022,dn:.024}],{mat:t,colour:()=>h(a,l,.35),fur:(U,k)=>.006+(k<0&&U<.5?.02:0),ring:16}));let I=C?-.172:-.212,F=C?.022:-.02;i.blob(N,t,F,I,0,.034,.02,.03),i.blob(N,t,F+.012,I-.003,0,.03,.017,.028),A.push({hip:L,knee:N,front:!!C})};E(.19,.36,.07,1),E(.19,.36,-.07,1),E(-.24,.38,.072,0),E(-.24,.38,-.072,0);let v=h(a,l,.45);for(let y of d.getObjectsByProperty("material",t))if(!y.geometry.getAttribute("color")){let M=y.geometry=y.geometry.clone(),P=M.getAttribute("position").count;M.setAttribute("color",new Ve(new Array(P*3).fill(0).map((C,L)=>[v.r,v.g,v.b][L%3]),3)),M.setAttribute("fur",new Ve(new Array(P).fill(.009),1)),n.push(...e.furry(y))}return{name:"Eddy",fem:!1,dog:d,model:g,body:m,head:p,tail:w,ears:S,legs:A,tongue:_,hipY:.36,bodyY:x,shade:2.3,tagY:.98,stride:.5,lie:{front:1.45,rear:1.5},shells:n,sink:.78}}function Vy(i){let e=vo({shells:2,shine:16,density:1e3,tip:1.03}),t=vo({shells:8,density:380,tip:1.12}),n=[],r=e.skin,s=new ve(16183788),o=new ve(9071714),a=new ve(12878671),l=new ve(15519174),c=[[-.02,.41,.03,.215,o],[-.17,.39,-.02,.17,o],[.1,.42,-.01,.15,o],[.04,.35,.13,.085,o],[-.08,.34,-.13,.09,o],[-.19,.3,-.1,.075,o],[-.15,.3,.1,.06,o],[.16,.36,.11,.03,a],[.16,.36,-.11,.03,a],[.17,.14,.105,.045,a],[.17,.14,-.105,.045,a]],u=new z,h=F=>(U,k,G,$)=>{u.copy($).applyMatrix4(F.matrixWorld);let q=s.clone().lerp(l,Math.max(0,Math.min(1,(u.x-.37)/.05))*.75);for(let[he,oe,ie,ze,O]of c){let je=Math.hypot(u.x-he,u.y-oe,u.z-ie),_e=Math.max(0,Math.min(1,1-(je-ze*.8)/(ze*.3)));_e>0&&q.lerp(O,_e)}let{x:j,y:fe,z:ae}=u,Y=he=>Math.max(0,Math.min(1,he)),ee=Y((j-.3)/.02)*Y(1-(Math.abs(ae)-.012-Math.max(0,j-.36)*.6)/.008),te=Y((j-.12)/.04)*Y((.42-fe)/.03)*Y(1-(Math.abs(ae)-.07)/.03);return q.lerp(s.clone().lerp(l,Y((j-.37)/.05)*.75),Math.max(ee,te)),q},f=new ht;f.name="Arya";let d=i.joint(f,0,0,0),g=.31,x=i.joint(d,0,g,0),m=[],p=(F,U,k)=>{let G=Tn(U,{mat:r,q:.92,...k});return F.add(G),m.push(G),G};p(x,[{p:[-.258,-.06],w:.025,up:.025,dn:.025},{p:[-.25,-.03],w:.055,up:.06,dn:.06},{p:[-.228,-.005],w:.095,up:.078,dn:.085},{p:[-.19,.01],w:.122,up:.086,dn:.092},{p:[-.1,.012],w:.125,up:.085,dn:.095},{p:[.03,.015],w:.145,up:.095,dn:.13},{p:[.14,.02],w:.16,up:.1,dn:.14},{p:[.2,.02],w:.15,up:.095,dn:.12},{p:[.26,0],w:.11,up:.07,dn:.09},{p:[.285,-.01],w:.03,up:.03,dn:.03}]),p(x,[{p:[.14,.05],w:.09,up:.085,dn:.09},{p:[.22,.1],w:.09,up:.085,dn:.09},{p:[.28,.14],w:.08,up:.075,dn:.08}]);let b=i.joint(x,.285,.135,0);b.scale.setScalar(1.2);let T=p(b,[{p:[-.065,0],w:.05,up:.05,dn:.05},{p:[-.04,.005],w:.088,up:.07,dn:.068},{p:[.015,.005],w:.1,up:.068,dn:.078},{p:[.058,-.003],w:.09,up:.052,dn:.078},{p:[.085,-.02],w:.08,up:.036,dn:.072},{p:[.11,-.026],w:.07,up:.03,dn:.064},{p:[.125,-.028],w:.035,up:.018,dn:.03}],{q:.82}),_=i.shiny(11040112,40),S=i.shiny(3810854,20),w=i.shiny(10988952,120),A=i.shiny(1709330,120),E=i.shiny(14197664,25),v=tr(b,T,[.3,-.01,0],[0,-.01,0],.008);i.blob(b,_,v.x,v.y,0,.02,.02,.036);for(let F of[-1,1])i.blob(b,S,v.x+.014,v.y-.003,F*.014,.004,.005,.008,0,0,F*.3);let y=i.blob(b,i.pink,.092,-.088,0,.022,.006,.022),M=Tn([{p:[-.075,-.025],w:.022,up:.02,dn:.02},{p:[-.06,-.05],w:.03,up:.03,dn:.035},{p:[-.03,-.068],w:.03,up:.03,dn:.03},{p:[0,-.064],w:.028,up:.028,dn:.026},{p:[.03,-.068],w:.03,up:.03,dn:.03},{p:[.06,-.05],w:.03,up:.03,dn:.035},{p:[.075,-.025],w:.022,up:.02,dn:.02}],{mat:r,ring:16});M.rotation.y=-Math.PI/2,M.position.set(.096,0,0),b.add(M);let P=[];for(let F of[-1,1]){let U=tr(b,T,[.25,.022,F*.11],[0,.022,F*.035],.008);{let $=b.localToWorld(U.clone());c.push([$.x-.035,$.y+.016,$.z+F*.014,F<0?.074:.064,o],[$.x+.002,$.y+.026,$.z+F*.004,.016,a],[$.x+.006,$.y-.048,$.z+F*.006,.024,a])}i.blob(b,E,U.x-.001,U.y,U.z,.0145,.0125,.011,0,F*-.7,0),i.blob(b,w,U.x+.004,U.y,U.z+F*.003,.0125,.0115,.011,0,F*-.7,0),i.blob(b,A,U.x+.009,U.y,U.z+F*.005,.0055,.0055,.004,0,F*-.7,0),i.blob(b,i.shine,U.x+.011,U.y+.004,U.z+F*.006,.002),i.blob(b,r,U.x+.001,U.y+.008,U.z,.016,.0065,.014,0,F*-.7,-.15);let k=i.joint(b,-.015,.07,F*.112),G=Tn([{p:[0,.008],w:.009,up:.024,dn:.024},{p:[.012,-.025],w:.011,up:.042,dn:.036},{p:[.02,-.07],w:.01,up:.046,dn:.038},{p:[.022,-.11],w:.007,up:.03,dn:.026},{p:[.02,-.128],w:.003,up:.01,dn:.01}],{mat:t.skin,ring:16,colour:$=>o.clone().lerp(a,$>.7?($-.7)*1.5:0),fur:$=>.006+.03*$*$});G.rotation.x=F*-.17,G.rotation.z=-.1,k.add(G),n.push(...t.furry(G)),k.userData.side=F,P.push(k)}let C=i.joint(x,-.245,.035,.01);C.rotation.y=.25,p(C,[{p:[0,0],w:.024,up:.024,dn:.024},{p:[-.05,-.025],w:.018,up:.018,dn:.018},{p:[-.08,-.07],w:.012,up:.012,dn:.012},{p:[-.085,-.1],w:.005,up:.005,dn:.005}],{ring:14,q:1});let L=[],N=(F,U,k,G,$=0)=>{let q=i.joint(d,F,U,k);p(q,G?[{p:[0,.1],w:.02,up:.02,dn:.02},{p:[0,.06],w:.072,up:.085,dn:.08},{p:[.005,-.05],w:.055,up:.056,dn:.056},{p:[0,-.135],w:.047,up:.047,dn:.047}]:[{p:[.01,.1],w:.02,up:.02,dn:.02},{p:[0,.07],w:.068*(1+$*.06),up:.085,dn:.08},{p:[-.025,0],w:.07*(1+$*.06),up:.088*(1+$*.04),dn:.085},{p:[.005,-.075],w:.052,up:.055,dn:.055},{p:[.02,-.12],w:.042,up:.044,dn:.046}],{ring:20,q:1});let j=i.joint(q,G?0:.02,G?-.135:-.12,0);p(j,G?[{p:[0,.05],w:.015,up:.015,dn:.015},{p:[0,.03],w:.049,up:.049,dn:.049},{p:[.004,-.09],w:.04,up:.04,dn:.04},{p:[.008,-.115],w:.038,up:.038,dn:.038}]:[{p:[0,.05],w:.015,up:.015,dn:.015},{p:[0,.03],w:.047,up:.05,dn:.054},{p:[-.04,-.075],w:.038,up:.04,dn:.042},{p:[-.035,-.14],w:.035,up:.035,dn:.035}],{ring:16,q:1});let fe=G?-.128:-.155,ae=G?.022:-.012;i.blob(j,r,ae,fe,0,.045,.022,.043),i.blob(j,r,ae+.02,fe-.002,0,.034,.018,.04),L.push({hip:q,knee:j,front:!!G,rest:G?0:$*-.09})};N(.16,.28,.1,1),N(.16,.28,-.1,1),N(-.135,.29,.09,0,1),N(-.165,.285,-.086,0,-1),f.updateMatrixWorld(!0);for(let F of f.getObjectsByProperty("material",r)){let U=F.geometry=F.geometry.clone(),k=U.getAttribute("position"),G=k.count,$=h(F),q=new z,j=new Float32Array(G*3);for(let fe=0;fe<G;fe++){q.fromBufferAttribute(k,fe);let ae=$(0,0,0,q);j.set([ae.r,ae.g,ae.b],3*fe)}U.setAttribute("color",new pt(j,3)),U.setAttribute("fur",new Ve(new Float32Array(G).fill(.0035),1))}let I=[];for(let F of[...f.getObjectsByProperty("material",r)])I.push(...e.furry(F));return{name:"Arya",fem:!0,dog:f,model:d,body:x,head:b,tail:C,ears:P,legs:L,tongue:y,hipY:.28,bodyY:g,shade:2,tagY:.82,stride:.42,lie:{front:1.4,rear:-1.35},shells:[...I,...n],sink:.7}}function Gy(i){let e=vo({shells:8,density:460,tip:1.12}),t=e.skin,n=[],r=i.shiny(1314832,70),s=i.shiny(1182472,130),o=i.shiny(2758156,20),a=new ve(16315114),l=new ve(15721167),c=new ve(11556906),u=new ve(9650972),h=new ve(13072958),f=(C,L,N)=>C.clone().lerp(L,Math.max(0,Math.min(1,N))),d=(C,L,N)=>{let I=Math.max(0,Math.min(1,(N-C)/(L-C)));return I*I*(3-2*I)},g=new ht;g.name="Ozzy";let x=i.joint(g,0,0,0),m=.25,p=i.joint(x,0,m,0),b=(C,L,N)=>{let I=Tn(L,{mat:t,...N});return C.add(I),I};b(p,[{p:[-.2,0],w:.02,up:.02,dn:.02},{p:[-.178,.006],w:.068,up:.055,dn:.056},{p:[-.1,.01],w:.078,up:.06,dn:.066},{p:[0,.012],w:.083,up:.062,dn:.08},{p:[.09,.014],w:.084,up:.064,dn:.09},{p:[.15,.014],w:.074,up:.064,dn:.086},{p:[.185,.005],w:.05,up:.05,dn:.062},{p:[.2,0],w:.015,up:.015,dn:.015}],{fur:(C,L)=>.009+(L<-.25?.04*Math.min(1,(-L-.25)*2.2)*(C>.3?1:.5):0)+(C>.68&&L<.35?.03:0)}),b(p,[{p:[.08,.03],w:.055,up:.056,dn:.062},{p:[.15,.08],w:.05,up:.052,dn:.06},{p:[.2,.12],w:.044,up:.045,dn:.05},{p:[.225,.14],w:.034,up:.034,dn:.034}],{fur:(C,L)=>.022+(L<0?.02:0)});let T=i.joint(p,.235,.15,0),_=b(T,[{p:[-.062,0],w:.03,up:.03,dn:.03},{p:[-.045,.006],w:.054,up:.054,dn:.045},{p:[-.005,.009],w:.062,up:.06,dn:.05},{p:[.032,.002],w:.055,up:.047,dn:.046},{p:[.054,-.017],w:.036,up:.026,dn:.036},{p:[.083,-.021],w:.03,up:.022,dn:.031},{p:[.098,-.021],w:.013,up:.012,dn:.013}],{fur:C=>C<.5?.006:.003}),S=tr(T,_,[.3,-.01,0],[0,-.01,0],.005);i.blob(T,r,S.x,S.y,0,.014,.012,.019);for(let C of[-1,1])i.blob(T,r,S.x+.004,S.y-.001,C*.008,.003,.0035,.004);let w=i.blob(T,i.pink,.072,-.045,0,.018,.005,.014,0,0,-.15),A=[];for(let C of[-1,1]){let L=tr(T,_,[.2,.012,C*.12],[0,.012,C*.02],.006);i.blob(T,o,L.x,L.y,L.z,.0145,.013,.011,0,C*-.6,0),i.blob(T,s,L.x+.002,L.y,L.z+C*.002,.0125,.0115,.0095,0,C*-.6,0),i.blob(T,i.shine,L.x+.008,L.y+.004,L.z+C*.005,.0028);let N=i.joint(T,-.012,.04,C*.05),I=b(N,[{p:[0,.01],w:.01,up:.024,dn:.024},{p:[.01,-.03],w:.012,up:.04,dn:.034},{p:[.016,-.085],w:.012,up:.046,dn:.04},{p:[.014,-.14],w:.009,up:.038,dn:.032},{p:[.01,-.172],w:.004,up:.014,dn:.012}],{ring:16,colour:(F,U)=>f(f(u,c,F*1.4),h,(F-.6)*1.2+U*.15),fur:F=>.012+.04*F*F});I.userData.keep=!0,I.rotation.x=C*-.14,I.rotation.y=C*-.1,N.userData.side=C,A.push(N)}let E=i.joint(p,-.19,.035,0);b(E,[{p:[0,0],w:.018,up:.018,dn:.018},{p:[-.07,.035],w:.014,up:.014,dn:.014},{p:[-.14,.05],w:.01,up:.01,dn:.01},{p:[-.19,.045],w:.005,up:.005,dn:.005}],{ring:14,fur:(C,L)=>.016+(L<.3?.055*Math.sin(Math.PI*Math.min(1,C*1.15)):.01)});let v=[],y=(C,L,N,I)=>{let F=i.joint(x,C,L,N);b(F,I?[{p:[0,.07],w:.01,up:.01,dn:.01},{p:[0,.035],w:.03,up:.034,dn:.034},{p:[.003,-.035],w:.025,up:.027,dn:.028},{p:[0,-.115],w:.02,up:.021,dn:.022}]:[{p:[0,.075],w:.01,up:.01,dn:.01},{p:[0,.04],w:.038,up:.042,dn:.042},{p:[-.008,-.02],w:.035,up:.04,dn:.045},{p:[.012,-.1],w:.021,up:.022,dn:.024}],{ring:16,fur:($,q)=>.01+(q<-.1?.03*(I?$:1-$*.4):0)});let U=i.joint(F,I?0:.012,I?-.115:-.1,0);b(U,I?[{p:[0,.035],w:.008,up:.008,dn:.008},{p:[0,.02],w:.021,up:.022,dn:.023},{p:[.003,-.085],w:.016,up:.017,dn:.018},{p:[.005,-.1],w:.015,up:.016,dn:.017}]:[{p:[0,.04],w:.008,up:.008,dn:.008},{p:[0,.022],w:.022,up:.024,dn:.027},{p:[-.032,-.07],w:.016,up:.017,dn:.02},{p:[-.028,-.125],w:.014,up:.015,dn:.016}],{ring:14,fur:($,q)=>.006+(q<0&&$<.6?.022:0)});let k=I?-.103:-.128,G=I?.012:-.016;i.blob(U,t,G,k,0,.022,.013,.02),i.blob(U,t,G+.008,k-.002,0,.019,.011,.018),v.push({hip:F,knee:U,front:!!I})};y(.12,.22,.05,1),y(.12,.22,-.05,1),y(-.13,.235,.052,0),y(-.13,.235,-.052,0),g.updateMatrixWorld(!0);let M=new z,P=()=>{let{x:C,y:L,z:N}=M,I=Math.abs(N),F=a.clone(),U=Math.hypot((C+.03)/.14,(L-.35)/.1,(N+.01)/.15);F.lerp(c,d(.15,-.05,U-1)*d(.23,.26,L));let k=Math.hypot((C-.07)/.05,(L-.31)/.04,(N+.06)/.04);F.lerp(h,d(.25,0,k-1)*.9),F.lerp(c,d(-.17,-.2,C)*d(.27,.3,L)*d(-.26,-.22,C));let G=d(.18,.215,C)*d(.355,.385,L),$=1-d(.005,.011,I-Math.max(0,C-.27)*.6),q=d(.305,.318,C)+d(.395,.375,L)*d(.275,.295,C);return F.lerp(f(c,u,(L-.42)*8),G*(1-Math.min(1,$+q))),F};for(let C of[...g.getObjectsByProperty("material",t)]){if(C.userData.keep){n.push(...e.furry(C));continue}let L=C.geometry=C.geometry.clone(),N=L.getAttribute("position"),I=N.count,F=new Float32Array(I*3);for(let U=0;U<I;U++){M.fromBufferAttribute(N,U).applyMatrix4(C.matrixWorld);let k=P();F.set([k.r,k.g,k.b],3*U)}L.setAttribute("color",new pt(F,3)),L.getAttribute("fur")||L.setAttribute("fur",new Ve(new Float32Array(I).fill(.009),1)),n.push(...e.furry(C))}return{name:"Ozzy",fem:!1,dog:g,model:x,body:p,head:T,tail:E,ears:A,legs:v,tongue:w,hipY:.22,bodyY:m,shade:1.5,tagY:.62,stride:.28,lie:{front:1.45,rear:1.5},shells:n,sink:.74}}function Ud(i,e){let t=pd(),n=new ht;n.name="Cache-cache",i.add(n);let r=new At({color:1644324,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),s=new On(.2,24).rotateX(-Xn/2),o=ts(S=>{S.font="italic 700 74px Georgia,serif",S.textAlign="center",S.textBaseline="middle",S.lineWidth=10,S.strokeStyle="rgba(30,36,48,.7)",S.fillStyle="#ffffff";for(let[w,A,E,v]of[["z",70,150,.7],["z",128,100,.85],["Z",190,46,1]])S.save(),S.translate(A,E),S.scale(v,v),S.strokeText(w,0,0),S.fillText(w,0,0),S.restore()},256,192,.42);o.visible=!1,n.add(o);let a={Eddy:[-.62,1.45],Arya:[.62,1.3],Ozzy:[-.12,2.1]},l=[ky(t),Vy(t),Gy(t)].map(S=>([S.angle,S.near]=a[S.name],S.side=Math.sign(S.angle),S.ground=new qe(s,r.clone()),S.ground.scale.set(S.shade,1,S.shade*.55),S.tag=Dl(S.name),S.tag.visible=!1,S.heart=ts(w=>{w.fillStyle="#ff5a6e",w.font="200px serif",w.textAlign="center",w.textBaseline="middle",w.fillText("\u2665",128,140)},256,256,.22),S.heart.visible=!1,n.add(S.dog,S.ground,S.tag,S.heart),Object.assign(S,{pos:{x:0,z:0},heading:0,spd:0,phase:0,lieAmt:1,hop:0,wag:0,wagPhase:0,breath:Math.random()*9,state:"hidden",since:0,found:!1,spot:null,lastSnore:-9,lookYaw:0,peek:0}),S)),c=null,u=0,h=!1;function f(){let S=[0,1,Math.random()<.5?0:1].sort(()=>Math.random()-.5);for(let[w,A]of l.entries()){let E=Oy[A.name].filter(v=>v.zone===S[w]);A.spot=E[Math.floor(Math.random()*E.length)],A.found=!1,A.state="hidden",A.lieAmt=1}}f();function d(S,w,A){for(let E of[1.3,.9,.5]){let v=A+S.angle*1.45,y=w.x+Math.cos(v)*E,M=w.z+Math.sin(v)*E;if(c.clear(y,M)){S.pos.x=y,S.pos.z=M;return}}S.pos.x=w.x,S.pos.z=w.z}function g(S,w,A,E,v){c=S.nav,u=w,h=A;for(let y of l){let M=A&&(y.found||y.spot.zone===w);y.dog.visible=y.ground.visible=M,y.tag.visible=y.heart.visible=!1,M&&(y.found?(d(y,E,v),y.heading=v,y.state="follow",y.lieAmt=0):([y.pos.x,y.pos.z]=y.spot.at,y.heading=y.spot.face,y.state="hidden",y.lieAmt=1),y.spd=0)}}function x(S){let w=null;for(let A of l){if(A.found||!h||A.spot.zone!==u)continue;let E=_t(S.x,S.z,A.pos.x,A.pos.z);(!w||E<w.d)&&(w={p:A,d:E,reach:A.spot.reach??1.7})}return w}let m=()=>l.some(S=>!S.found&&S.spot.zone!==u);function p(S,w,A){if(S.found=!0,S.state="joy",S.since=w,S.heartAt=w,S.leap=null,A&&!c.clear(S.pos.x,S.pos.z)){let E=Math.atan2(S.pos.z-A.z,S.pos.x-A.x);for(let v of[1.1,.8,.5]){let y=A.x+Math.cos(E)*v,M=A.z+Math.sin(E)*v;if(c.clear(y,M)){S.leap={x0:S.pos.x,z0:S.pos.z,x:y,z:M};break}}}return S.name==="Ozzy"?e.pal():e.friend?.(S.name==="Eddy"),S}function b(S,w,A,E,v=9){if(S.spd=Pt(S.spd,E,E>S.spd?5:8,w),A!=null&&(S.heading=ii(S.heading,A,v,w)),S.spd<.01)return;let y=S.spd*w;c.motion(S.pos,Math.cos(S.heading)*y,Math.sin(S.heading)*y)}function T(S,w,A,E,v){let y=S.lieAmt,M=yt(S.spd*.32,0,.5)*(1-y);S.phase=(S.phase+w*S.spd/S.stride)%1;let P=[0,.5,.5,0];for(let[L,{hip:N,knee:I,front:F,rest:U=0}]of S.legs.entries()){let k=(S.phase+P[L])*2*Xn,G=Math.pow(Math.max(0,Math.cos(k)),1.4)*M;N.rotation.z=Math.sin(k)*M+y*(F?S.lie.front:S.lie.rear)+U*(1-y)*(1-M*2),I.rotation.z=(F?-1.2:1)*G+y*(F?-.25:S.lie.rear>0?-.9:.5)}S.breath+=w*(v?1.6:E&&S.spd<.5?8:2.4);let C=Math.sin(S.phase*4*Xn)*.006*M;S.model.position.y=-y*S.hipY*(S.sink??.74),S.body.position.y=S.bodyY+C+.003*Math.sin(S.breath),S.body.scale.set(1,1+.016*Math.sin(S.breath),1+.02*Math.sin(S.breath)),S.head.rotation.set(0,S.lookYaw,v?-.32:y*.05+.05*Math.sin(A*1.2)+.35*S.peek),S.wag=Pt(S.wag,E?1:.25,2.5,w),S.wagPhase+=w*zt.lerp(4,15,S.wag),S.tail.rotation.set(Math.sin(S.wagPhase)*.6*S.wag,0,.25+.25*S.wag);for(let L of S.ears)L.rotation.x=L.userData.side*(.05+.04*Math.sin(S.breath*.5));S.tongue.visible=E||S.spd>1.4}function _(S,w,A,E,v){if(!v||!h){o.visible=!1;return}S=Math.min(S,.05);let y=null;for(let M of l){if(!M.dog.visible)continue;let P=_t(A.x,A.z,M.pos.x,M.pos.z),C=Math.atan2(A.z-M.pos.z,A.x-M.pos.x),L=!1,N=!1;if(M.state==="hidden")M.lieAmt=1,M.spd=0,M.name==="Eddy"?(L=Math.sin(w*.9)>.35,M.lookYaw=Pt(M.lookYaw,P<12?yt(Wn(C-M.heading),-.8,.8)*-1:0,2,S)):M.name==="Ozzy"?(M.peek=Pt(M.peek,P<12&&Math.sin(w*1.3)>0?1:0,4,S),M.lookYaw=Pt(M.lookYaw,P<12?yt(Wn(C-M.heading),-.9,.9)*-1:0,3,S),L=M.peek>.5,P<12&&w-M.lastSnore>3.4&&(M.lastSnore=w,e.peep?.(.24*(1-P/12)))):(N=!0,P<10&&(y=M,w-M.lastSnore>2.9&&(M.lastSnore=w,e.snore?.(.45*(1-P/10)))));else if(M.state==="joy"){let U=w-M.since;if(L=!0,M.lieAmt=Pt(M.lieAmt,0,9,S),M.lookYaw=Pt(M.lookYaw,0,6,S),M.peek=Pt(M.peek,0,6,S),M.leap){let k=M.leap,G=yt((U-.35)/.75,0,1),$=G*G*(3-2*G);M.pos.x=k.x0+(k.x-k.x0)*$,M.pos.z=k.z0+(k.z-k.z0)*$,M.heading=ii(M.heading,G<1?Math.atan2(k.z-k.z0,k.x-k.x0):C,10,S),M.hop=Math.sin(G*Xn)*1.15}else M.heading=ii(M.heading,C,8,S),M.hop=Math.pow(Math.max(0,Math.sin(U*7.5)),.8)*.07*Math.max(0,1-U/1.6);U>(M.leap?1.9:1.7)&&(M.state="follow",M.hop=0,M.leap=null)}else{L=!0,M.lieAmt=0,P>14&&(d(M,A,E),M.spd=0);let U=E+M.angle,k=M.near,G=A.x+Math.cos(U)*k,$=A.z+Math.sin(U)*k,q=_t(M.pos.x,M.pos.z,G,$);b(M,S,q>.15?Math.atan2($-M.pos.z,G-M.pos.x):E,q>.15?yt(q*2.4,0,4.6):0,q>.15?9:4),M.lookYaw=Pt(M.lookYaw,M.spd<.3?yt(Wn(C-M.heading),-.8,.8)*-1:0,4,S)}for(let U of M.shells??[])U.visible=P<16;T(M,S,w,L,N);let I=c.height(M.pos.x,M.pos.z);M.dog.position.set(M.pos.x,I+M.hop+.003,M.pos.z),M.dog.rotation.y=-M.heading,M.ground.position.set(M.pos.x,I+.012,M.pos.z),M.ground.rotation.y=-M.heading,M.tag.visible=M.found&&P<5,M.tag.position.set(M.pos.x,I+M.tagY,M.pos.z);let F=w-(M.heartAt??-9);M.heart.visible=F<1.4,M.heart.visible&&(M.heart.position.set(M.pos.x,I+M.tagY+.2*F,M.pos.z),M.heart.material.opacity=1-F/1.4)}if(o.visible=!!y,y){let M=c.height(y.pos.x,y.pos.z),P=w*.35%1;o.position.set(y.pos.x,M+.62+.3*P,y.pos.z),o.material.opacity=Math.sin(P*Xn)}}return{shuffle:f,mount:g,update:_,nearest:x,elsewhere:m,find:p,pals:l,total:l.length,count:()=>l.filter(S=>S.found).length}}var Se=i=>document.getElementById(i),En=(i,e)=>Se(i).querySelector("span").textContent=e,Mo=(i,e)=>Se(i).querySelector("use").setAttribute("href","#"+e),Eu=(i,e)=>{Se("loading").querySelector("i").style.width=i+"%",En("loading",e)},is=()=>new Promise(i=>requestAnimationFrame(i)),Cu=matchMedia("(prefers-reduced-motion: reduce)").matches,bo=Math.PI;function Nd(i=null){let e=new sn(.91,.57).rotateX(-bo/2);if(!i){let n=document.createElement("canvas");n.width=n.height=128;let r=n.getContext("2d"),s=r.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(24,16,25,.89)"),s.addColorStop(.38,"rgba(24,16,29,.63)"),s.addColorStop(.75,"rgba(14,11,19,.14)"),s.addColorStop(1,"rgba(12,9,16,0)"),r.fillStyle=s,r.fillRect(0,0,128,128),i=new en(n),i.colorSpace=xt}let t=new qe(e,new At({transparent:!0,map:i,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return t.renderOrder=2,t}function Ct(i,e){Se(i).addEventListener("click",t=>{t.currentTarget.blur(),e()})}function Fd(i){console.error(i),document.body.classList.add("loading"),Se("failure").hidden=!1,Se("intro").style.display="flex",Se("loading").hidden=!0,Se("failure").textContent="Le d\xE9cor 3D n\u2019a pas pu se charger. Ouvre le fichier complet dans une version r\xE9cente de Safari ou de Chrome avec WebGL activ\xE9."}async function Hy(){let i=Se("view"),e=Se("menu"),t=Se("atlas"),n=new Rl({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"});n.outputColorSpace=xt;let r=new Ps,s=new qt(54,1,.028,275),o=bd(r,n),a=new Set,l=Sd(),c=new io(16772296,.28,1.35),u=Nd(),h=Se("guide"),f=new z,d=new z,g=Se("explain").textContent,x=0,m=0,p=!0,b=!1,T=!1,_=!1,S=1.8,w=.095,A=0,E=0,v=0,y=0,M=0,P=0,C=0,L=0,N=1.65,I,F=0,U=0,k=0,G=0,$=0,q=null,j=!1,fe=0,ae=!0,Y=!1,ee=null,te="auto",he=!1,oe=!1,ie=null,ze=!1,O=68,je=!1,_e=null,Ne=-1,ge=1,lt=!1;try{lt=localStorage.getItem("metz.marlow.ambassadog")==="1"}catch{}let pe=!1,Ie=!1,at=-1,Ye=-1,B=-1,R=null,Z=0,J=!1,re=-1,ne=-9,Fe=()=>ae?ge:pe?3:J?4:!1,le=Ad(r,i,l,$t,Qe,()=>{if(ge===2){lt=!0;try{localStorage.setItem("metz.marlow.ambassadog","1")}catch{}}T=!0,Yn(!0)}),Ce=Ld(r),Pe=Se("albumBook"),ce=Ud(r,l),we=0,Ge=0,Ue=1,Te=0,Ze=0,V=1,ue=1;function ye(){V=Math.max(1,window.innerWidth),ue=Math.max(1,window.innerHeight);let W=te==="eco"?106e4:te==="hd"?416e4:239e4,xe=Math.min(te==="hd"?Math.max(1.35,devicePixelRatio):devicePixelRatio||1,Math.sqrt(W/(V*ue)),2)*Ue;n.getPixelRatio()!==xe&&n.setPixelRatio(xe),n.setSize(V,ue,!1),s.aspect=V/ue,s.updateProjectionMatrix(),Se("quality").title="D\xE9finition de l\u2019image \xB7 "+i.width+" \xD7 "+i.height}try{let W=localStorage.getItem("metz.marlow.quality");["auto","eco","hd"].includes(W)&&(te=Se("resolution").value=W)}catch{}ye(),o.detail(te),Se("resolution").addEventListener("change",W=>{te=W.target.value,Ue=1,we=Ge=0,ye(),o.detail(te),W.target.blur();try{localStorage.setItem("metz.marlow.quality",te)}catch{}Y||I?.detail(te).catch(()=>Qe("Textures conserv\xE9es \xE0 leur d\xE9finition pr\xE9c\xE9dente.")),p||Qe(i.width+" \xD7 "+i.height+" pixels",1.65)}),Eu(24,"Marlow lisse sa collerette\u2026"),await is();let Me=await wu(),de=xd(await wu()),se=cd(Me.root),Le=Ed(r,n,Me.root,le.dragon),Je=Me.root.getObjectsByProperty("isBone",!0).filter(W=>W.name.startsWith("Patte_")),Mt=Je.map(()=>Nd(u.material.map)),rt=new z;r.add(Me.root,u,c,...Mt),Eu(46,"Sur les pav\xE9s de la place d\u2019Armes\u2026"),await is(),I=await Su(0,a,1,Le,te),Eu(90,"La balade va commencer\u2026"),await is();function Qe(W,xe=2.5){Se("notice").textContent=W,Se("notice").hidden=!1,G=U+xe}function $t(){Cu||(Se("flash").classList.remove("shine"),Se("flash").offsetWidth,Se("flash").classList.add("shine"))}function Lt(){let W=a.size,xe=ae&&ge===1,Be=ae&&ge===2;Se("found").textContent=pe?Ce.count():J?ce.count():W,En("score",xe||J?"/ 3":"/ 6"),Mo("score",xe?"plum":Be?"rosette":pe?"camera":J?"paw":"medal"),Se("score").setAttribute("aria-label",pe?Ce.count()+" photos sur six":J?ce.count()+" copains trouv\xE9s sur trois":W+(xe?" mirabelles sur trois":Be?" pi\xE8ces de la cocarde sur six":" m\xE9dailles sur six")),En("where",xi[x].label),En("warp",xi[1-x].short),En("light",Tu[m]),Mo("light",["sun","sunset","moon"][m]),Se("light").hidden=x===1,Se("callOzzy").hidden=!!x||p||ae||J,document.body.classList.toggle("visiting",oe),h.hidden=oe||T||le.acting(),En("bench",ie?"Repartir":x?"Chaise":"Banc"),Se("bench").title=ie?"Repartir (B)":x?"S\u2019asseoir dans la nef (B)":"S\u2019asseoir sur le banc le plus proche (B)",Se("bench").setAttribute("aria-label",Se("bench").title),Se("bench").classList.toggle("active",!!ie),Se("eyes").classList.toggle("active",ze),Se("eyes").title=ze?"Revoir Marlow (V)":"\xC0 hauteur des yeux (V)",Se("eyes").setAttribute("aria-label",Se("eyes").title),Mo("eyes",ze?"paw":"eye"),Se("objective").hidden=p||T||!(ae||pe||J),J||(Se("objective").textContent=pe?Ye>=0?"Photo\u202F: "+Vt[Ye].label:R?"Prochaine photo\u202F: "+Vt[R.key].label:x?"Retourne sur la place":"Entre dans la cath\xE9drale":Be?x?W<6?"Cherche les pi\xE8ces dans la cath\xE9drale":"Rejoins le Graoully dans le ch\u0153ur":W<3?"Retrouve les pi\xE8ces de la cocarde":"Entre dans la cath\xE9drale":x?"Retrouve le Graoully":W<3?"Ramasse les mirabelles":"Rejoins la cath\xE9drale"),Se("warp").hidden=ae&&W<3,Se("portrait").classList.toggle("active",_),Se("shutterBar").hidden=!pe||p||T||Ye<0,document.body.classList.toggle("shooting",!Se("shutterBar").hidden),En("pose",ie||Ie?"Se lever":"S\u2019asseoir")}function xn(){let[W,xe,Be]=xi[x].home;if(A=Be,E=p?A+bo-.18:A,N=S=1.8,w=.095,_=!1,f.set(W,I.nav.height(W,xe),xe),v=y=M=P=C=0,Me.root.position.copy(f),Me.root.rotation.y=-E,L=0,$=0,j=!1,q=null,ee=null,le.reset(),document.body.classList.remove("encounter"),je=ze=!1,ie=null,O=68,Ie=!1,Ye=B=-1,R=null,Ce.mount(I,x,pe&&!p),re=-1,Se("objective").removeAttribute("data-heat"),Se("pointer").style.visibility="",document.body.classList.remove("noUI"),Me.root.visible=u.visible=!0,ce.mount(I,x,J&&!p,f,E),oe)if(x||I.flock(),_e!=null){let $e=_e;_e=null,X($e)}else x===0?or(-34.5,56.15,-1.28):or(-53,0,0);Lt()}function ir(W){x=W,I.setMode(Fe()),r.add(I.root),o.apply(I,m),xn()}async function rr(W){if(!Y){if(W===x){I.setMode(Fe()),xn();return}Y=!0,Oe.clear(),le.reset(),En("journey",W?"Vers la cath\xE9drale\u2026":"Retour sur la place d\u2019Armes\u2026"),document.body.classList.add("transition");try{await is(),await is(),r.remove(I.root),I.dispose(),I=null,n.renderLists.dispose(),await is(),I=await Su(W,a,Fe(),Le,te),ir(W),Xt(.001),l.place(x===1),p||($t(),(!oe||!ie)&&Qe(xi[x].label,1.9)),p||i.focus({preventScroll:!0}),k=performance.now(),Ge=we=0}catch(xe){b=!1,Fd(xe)}finally{Y=!1,document.body.classList.remove("transition")}}}function qn(W=!0,xe=!1){!p||!b||e.open||(p=!1,ae=W,oe=xe,document.body.classList.remove("welcome"),le.setLevel(ge),F=0,I.setMode(Fe()),xn(),Qe(oe?"Glisse pour regarder autour de toi. Choisis un point de vue avec la boussole.":J?"Eddy, Arya et Ozzy se sont cach\xE9s ! Suis ton flair : plus il chauffe, plus tu es pr\xE8s. Approche-toi ou fais \xAB Wouf \xBB.":pe?"Le Graoully pr\xE9pare un album souvenir\u202F: prends six photos de Marlow. Suis la fl\xE8che jusqu\u2019aux empreintes dor\xE9es.":ae&&ge===2?"Suis la fl\xE8che\u202F: les six pi\xE8ces de la cocarde Ambassadog sont sem\xE9es entre la place et la nef.":ae?"Suis la fl\xE8che et rapporte trois mirabelles au Graoully.":"Retrouve six m\xE9dailles sur la place et dans la nef.",oe?5:3.6),i.focus({preventScroll:!0}))}function Yn(W=!1){if(!b||e.open||Y)return;Oe.clear(),l.pause(!0),e.classList.toggle("won",W),he=W&&ae;let xe=ae&&ge===2;Mo("award",xe?"rosette":ae?"plum":J?"paw":"medal"),e.querySelector("h2").textContent=he&&xe?"Marlow, Ambassadog\u202F!":he?"Hoquet gu\xE9ri !":W&&J?"Tous trouv\xE9s !":W?"Bravo, Marlow !":p?"Commandes":"En pause",Se("explain").textContent=he&&xe?"Le Graoully a \xE9pingl\xE9 la cocarde Ambassadog sur la collerette de Marlow. Le voil\xE0 ambassadeur canin officiel de Metz, et il la garde pour toutes ses balades !":he?"Le Graoully a recrach\xE9 son moule \xE0 tarte. Les cloches de Metz se taisent enfin. Enfin\u2026 Marlow\u202F? \xAB Hic\u202F! \xBB":W&&J?"Eddy, Arya et Ozzy sont sortis de leur cachette. Les ambassadeurs canins de Metz se baladent ensemble !":W?"Les six m\xE9dailles sont r\xE9unies. Continue \xE0 explorer Metz ou repars \xE0 leur recherche.":J?"Eddy, Arya et Ozzy se cachent sur la place et dans la cath\xE9drale. Suis ton flair : plus il chauffe, plus tu es pr\xE8s. Approche-toi ou fais \xAB Wouf \xBB pour les d\xE9busquer.":pe?"Prends six photos de Marlow pour l\u2019album du Graoully. Va sur une empreinte dor\xE9e, touche Clic\u202F! pour le voir de face, assieds-le pour la pose, puis Clic\u202F! encore. Jusqu\u2019\xE0 trois \xE9toiles par photo.":oe?"Explore la place et la cath\xE9drale avec Marlow. La boussole ouvre les points de vue. Assieds-toi sur un banc et regarde autour de toi.":xe?"Retrouve les six pi\xE8ces de la cocarde Ambassadog sur la place et dans la cath\xE9drale, puis rejoins le Graoully dans le ch\u0153ur. Appuie sur E pour t\u2019asseoir.":ae?"Ramasse trois mirabelles sur la place. Suis la fl\xE8che jusqu\u2019au Graoully et fais-lui peur avec un grand \xAB Wouf \xBB\u202F!":g,Se("back").textContent=he?xe?"Explorer Metz":"Mission 2\u202F: Ambassadog":W?"Explorer librement":p?"Retour":"Reprendre",Se("reset").textContent=W?"Rejouer":xe?"Rejouer la mission 2":pe?"Rejouer la mission 3":J?"Rejouer la mission 4":ae?"Rejouer la mission":oe?"Retour \xE0 la place":"Repartir du d\xE9but",Se("reset").hidden=p,Se("homeBtn").hidden=p,Se("meter").hidden=W||p,Se("meter").textContent=i.width+" \xD7 "+i.height+" pixels"+(Ze?"   \xB7   "+Math.round(Ze)+" images/s":""),e.showModal(),Se("back").focus()}function vn(W=!1,xe=ae,Be=oe){he=!1,e.close(),a.clear(),fe=0,T=!1,F=0,W&&(pe=J=!1),Ce.reset(),Z=0,ce.shuffle(),ae=W||xe,p=W,oe=!p&&Be,_e=null,le.setLevel(ge),document.body.classList.toggle("welcome",p),Se("hint").classList.remove("faded"),Se("notice").hidden=!0,rr(0),p||i.focus({preventScroll:!0}),!p&&xe&&ge===2&&Qe("Six pi\xE8ces de la cocarde t\u2019attendent entre la place et la nef.",3.4),!p&&!xe&&!oe&&Qe(pe?"Six nouvelles photos pour l\u2019album !":J?"Eddy, Arya et Ozzy se cachent \xE0 nouveau !":"\xC0 toi de retrouver les six m\xE9dailles\u202F!",3)}function Ui(){x||(m=(m+1)%3,o.apply(I,m),Lt(),p||Qe(Tu[m],1.2))}let rs;function sr(){clearTimeout(rs),Se("volumePanel").hidden=!l.isOn(),rs=setTimeout(()=>{Se("volumePanel").hidden=!0},3200)}Se("volume").addEventListener("input",W=>{l.level(Number(W.target.value)/100),sr()}),Se("audioPanel").addEventListener("mouseenter",sr);function So(){let W=l.toggle();W&&Se("volume").value==="0"&&(Se("volume").value="48",l.level(.48)),Mo("sound",W?"audio":"quiet"),Se("sound").setAttribute("aria-pressed",String(W)),sr(),Se("sound").title=(W?"Couper":"Activer")+" le son (M)",Se("sound").setAttribute("aria-label",Se("sound").title)}async function Hl(){try{let W=document,xe=W.documentElement;W.fullscreenElement||W.webkitFullscreenElement?await(W.exitFullscreen||W.webkitExitFullscreen).call(W):await(xe.requestFullscreen||xe.webkitRequestFullscreen).call(xe)}catch{Qe("Le plein \xE9cran est indisponible dans ce navigateur.")}}function ss(){if(!(p||le.acting())){if(ie){D();return}A=E,w=.095,S=oe?2.45:1.8,_=ze=!1,Lt()}}function os(){if(!(p||le.acting())){if(_)return ss();_=!0,ze=!1,A=E+bo+.11,w=pe?Vt[Ye]?.tilt??.05:.2,S=pe?1.25:.88,Lt()}}function Wl(){if(ie){K();return}!p&&!le.acting()&&v===0&&y===0&&!e.open&&(y=3.36,l.jump())}function or(W,xe,Be){let[$e,et]=Cd(I.nav,W,xe);f.set($e,I.nav.height($e,et),et),E=A=Be,v=y=M=P=C=L=0,_=ze=j=!1,ie=null,w=.095,S=N=2.45}function D(){A=ie.heading+bo+(x?.77:.38),w=x?.29:.14,S=N=x?.885:1.04,_=ze=!1,Lt()}function H(W){ie=Au(x,f,W),Oe.clear(),ie.arrived=U,ie.ground=I.nav.height(...ie.exit),f.set(ie.x,ie.y,ie.z),E=ie.heading,v=y=M=P=C=0,D(),Qe(x?"Marlow s\u2019assoit dans la nef. Avance pour repartir.":"Marlow fait une pause. Touche l\u2019\u0153il pour admirer la place.",3.5)}function K(){let W=ie;or(...W.exit,W.heading),Lt(),Se("notice").hidden=!0}function Q(){!oe||Y||(ie?K():H())}function X(W){let[xe,Be,$e,et,St,ut]=Gl[W];if(!St){H(ut);return}or($e,et,0);let Jn=St[0]-f.x,nn=St[2]-f.z;E=A=Math.atan2(nn,Jn),w=-Math.atan2(St[1]-f.y-1.59,Math.hypot(Jn,nn)),O=ut,ze=!0,Lt(),Qe(xe,1.8)}function me(){if(!(!oe||Y)){if(ze){if(ie){D();return}ze=!1,w=.095,S=2.45}else{(ie||_)&&(A=E);let W=ie&&!x&&ie.dx===0;W&&(A=Math.atan2(-ie.z,-20-ie.x)),_=!1,ze=!0,O=ie&&!x?82:68,w=ie?x?-.17:W?-.55:-.2:-.2}Lt(),Qe(ze?"Glisse pour regarder. Molette pour zoomer.":"Avec Marlow",1.8)}}function Ae(){oe&&(je=!je,document.body.classList.toggle("noUI",je),je||(Se("notice").hidden=!0))}function De(){!oe||Y||t.open||(Oe.clear(),l.pause(!0),t.showModal())}Id(t,W=>{t.close();let xe=Gl[W][1];xe===x?X(W):(_e=W,rr(xe))}),t.addEventListener("close",()=>{l.pause(!1),k=performance.now(),i.focus({preventScroll:!0})}),t.addEventListener("click",W=>{W.target===t&&t.close()}),Ct("points",De),Ct("eyes",me),Ct("bench",Q),Ct("clean",Ae),Ct("atlasClose",()=>t.close());function Re(W=!1){if(!(p||Y||le.acting())){if(ae&&a.size<3){Qe("Il reste des mirabelles sur la place.");return}oe&&x&&W&&(_e=4),Oe.clear(),rr(1-x)}}let Oe=wd(i,{welcome:()=>p,paused:()=>e.open||t.open||Pe.open||Y||!b,start:()=>{ge=1,qn()},menu:()=>Yn(),places:De,eyes:me,bench:Q,hide:Ae,hidden:()=>je,ozzy:We,shoot:gt,bark:W=>{if(W&&oe&&!x&&(Ne=U),W&&pe&&!p&&!Y){nt();return}W&&J&&!p&&!Y&&!T&&He(),le.press(W,ae,p||Y)},look:(W,xe)=>{let Be=ze?O/68:1;A=Wn(A+W*Be),w=yt(w+xe*Be,ze?-1.555:ie?-.26:-1.23,ze?1.52:1.13)},zoom:W=>{ze?O=yt(O*Math.exp(W),24,88):S=yt(S*Math.exp(W),.68,ie?2.45:4.4)},jump:Wl,portrait:os,follow:ss,light:Ui,sound:So,warp:Re,reset:()=>{p||(Oe.clear(),xn(),Qe("Retour au d\xE9part",1.7))}});Ct("start",()=>{ge=1,pe=J=!1,qn()}),Ct("second",()=>{ge=2,pe=J=!1,qn()}),Ct("free",()=>{pe=J=!1,qn(!1)}),Ct("visit",()=>{pe=J=!1,qn(!1,!0)}),Ct("third",()=>{pe=!0,J=!1,qn(!1)}),Ct("fourth",()=>{J=!0,pe=!1,ce.shuffle(),qn(!1)}),Ct("how",()=>Yn()),Ct("pauseBtn",()=>Yn()),Ct("close",()=>he?vn(!0):e.close()),Ct("back",()=>{if(he&&ge===1){ge=2,vn(!1,!0);return}if(he||T){pe=J=!1,vn(!1,!1,!0);return}e.close()}),Ct("reset",()=>vn()),Ct("homeBtn",()=>vn(!0)),e.addEventListener("cancel",W=>{he&&(W.preventDefault(),vn(!0))}),Ct("light",Ui),Ct("sound",So),Ct("fullscreen",Hl),Ct("portrait",os),Ct("warp",Re);function We(){x||p||ae||I.friend(l,Qe,de,s).call()}Ct("callOzzy",We);let ke=()=>!x&&I.ozzy?I.ozzy.position():null;function nt(){if(ie){K(),Ie=!1,Lt();return}let W=Ye>=0?Vt[Ye]:null;if(W&&W.bench!=null){H(W.bench),Qe("Marlow est assis sur le banc. Touche Clic\u202F!",2.6),Lt();return}Ie=!Ie,Ie&&Oe.clear(),Qe(Ie?"Marlow prend la pose.":"Marlow se rel\xE8ve.",1.3),Lt()}function gt(){if(!(!pe||p||T||Ye<0||le.acting())){if(!_&&!ie){let W=Vt[Ye].aim;W&&(E=Math.atan2(f.z-W[2],f.x-W[0])),os(),Qe("Glisse pour cadrer la photo, puis touche Clic\u202F!",2.6);return}at=Ye}}function Dt(W){let xe=Ce.score(W,{camera:s,dog:Me.root,face:E,sitting:Ie,seated:ie,golden:!x&&m===1,ozzy:ke()}),Be=Ce.keep(W,xe,Ce.develop(i,W,xe.stars));$t(),l.medal(Math.min(6,Ce.count())),Lt();let $e="Photo \xAB\u202F"+Vt[W].label+"\u202F\xBB  "+Ce.stars(xe.stars);Qe(Be?xe.stars===3?$e+(xe.glow?" \xB7 Lumi\xE8re dor\xE9e, magnifique\u202F!":" \xB7 Parfaite\u202F!"):$e+" \xB7 "+xe.tips[0]+" Tu peux la reprendre.":$e+" \xB7 la pr\xE9c\xE9dente \xE9tait meilleure, je la garde.",3.6),Ce.count()===Vt.length&&!T&&(T=!0,Z=U+2.2,Lt())}function Et(){let W=Ce.update(U,f,ke()),xe=R?.key;if(R=W.next,xe!==R?.key&&Lt(),W.near!==Ye){if(Ye=W.near,Ye>=0&&Ye!==B){let Be=Vt[Ye];Qe((Ce.taken.has(Ye)?"Encore une\u202F? ":"Endroit photo\u202F: ")+Be.label+". "+Be.tip,3.2)}B=Ye,Lt()}}function bt(W){ce.find(W,U,f),$t(),Lt();let xe=ce.count(),Be=xe===ce.total;l.medal(Be?6:3),Qe("Trouv\xE9\u202F! "+W.name+" \xE9tait "+(W.fem?"cach\xE9e ":"cach\xE9 ")+W.spot.where+"."+(Be?"":xe===ce.total-1?" Encore un copain \xE0 trouver\u202F!":" Encore "+(ce.total-xe)+" copains \xE0 trouver\u202F!"),3.4),Be&&(T=!0,fe=U+3.6,Lt())}function He(){let W=ce.nearest(f);if(W&&W.d<Math.max(4.2,W.reach+1)){bt(W.p);return}U-ne>4&&(ne=U,Qe(W?"Personne ne r\xE9pond\u2026 Suis ton flair.":"Pas de copain cach\xE9 ici.",1.8))}function Rt(){let W=ce.nearest(f);if(W&&W.d<W.reach)return bt(W.p),!0;let xe=W?W.d<4?3:W.d<9?2:W.d<18?1:0:-2;if(xe!==re){let Be=xe>re&&re>=0;re=xe,Se("objective").dataset.heat=String(xe),Se("objective").textContent=xe<0?"Pas de trace ici\u2026":"Flair\u202F: "+["Froid\u2026 \u2744\uFE0F","Ti\xE8de","\xC7a chauffe\u202F!","Br\xFBlant\u202F! \u{1F525}"][xe],Be&&xe>=2&&l.pal(),xe<0&&!T&&!(G>U)&&Qe(x?"Personne ici. Suis la fl\xE8che jusqu\u2019\xE0 la place.":"Personne ici. Suis la fl\xE8che jusqu\u2019\xE0 la cath\xE9drale.",2.6)}return h.hidden=!!W||T,!1}Ct("shutter",gt),Ct("pose",nt),Ct("albumExplore",()=>{Pe.close(),pe=!1,vn(!1,!1,!0)}),Ct("albumAgain",()=>{Pe.close(),vn(!1,!1,!1)}),Pe.addEventListener("close",()=>{k=performance.now()}),!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen&&(Se("fullscreen").hidden=!0),e.addEventListener("close",()=>{l.pause(!1),k=performance.now(),(p?Se("start"):i).focus({preventScroll:!0})}),e.addEventListener("click",W=>{W.target===e&&(he?vn(!0):e.close())}),window.addEventListener("resize",ye),i.addEventListener("webglcontextlost",W=>{W.preventDefault(),Qe("Rendu en pause. Reprise \xE0 la reconnexion\u2026",60)}),i.addEventListener("webglcontextrestored",()=>{n.shadowMap.needsUpdate=!0,Se("notice").hidden=!0}),ir(0);function ct(W){if(F+=W,le.acting())return;if(Z&&U>=Z){Z=0,Oe.clear(),Dd(Pe,Ce);return}pe&&!T&&Et();let{turn:xe,right:Be,forward:$e,speed:et}=Oe.read();if(et&&Ie&&(Ie=!1,Lt()),ie){if(!et){A=Wn(A+xe*W*1.52);return}K()}_&&et&&ss(),A=Wn(A+xe*W*2.15);let St=A+Math.atan2(Be,$e),ut=f.x,Jn=f.z;et&&(E=ii(E,St,15,W));let nn=v>0?5:19;P=Pt(P,Math.cos(St)*et,nn,W),C=Pt(C,Math.sin(St)*et,nn,W),I.nav.motion(f,W*P,W*C);let wo=_t(f.x,f.z,ut,Jn);M=wo/Math.max(1e-4,W);let To=I.nav.height(f.x,f.z);if(f.y=Pt(f.y,To,46,W),y!==0||v>0?(v+=y*W-.5*12.54*W*W,y-=W*12.54,v<=0&&(v=y=0,l.step(2,x===1))):(L+=wo,L>(M>2.4?.52:.29)&&(L=0,l.step(M>2.4?1.32:.9,x===1))),F>10&&!Se("hint").classList.contains("faded")&&Se("hint").classList.add("faded"),fe&&U>=fe){fe=0,Yn(!0);return}if(T)return;if(oe){let Bt=Au(x,f).dist<2.1;Bt!==Se("bench").classList.contains("close")&&(Se("bench").classList.toggle("close",Bt),Bt&&Qe("Appuie sur B pour t\u2019asseoir avec Marlow.",2.4));let ar=_t(f.x,f.z,...I.pickups.gate);ar<2.4&&!j&&(j=!0,Qe(x?"Avance pour sortir sur le parvis.":"Avance pour entrer dans la cath\xE9drale.",2)),ar>=2.4&&(j=!1),ar<1.15&&M>.4&&Re(!0);return}if(J){if(Rt())return;let yn=I.pickups.gate,Bt=_t(f.x,f.z,...yn);if(Bt<1.38){if(j||(j=!0,Qe("Avance pour changer de lieu",2.4)),Bt<.8&&M>.4){Re();return}}else j=!1;if(h.hidden)return;(!q||U>=$)&&($=U+.18,q=I.nav.guidance(f.x,f.z,...yn),En("guide",(x?"Place":"Cath\xE9drale")+" \xB7 "+Math.ceil(Bt)+" m")),Se("pointer").style.transform="rotate("+(Math.atan2(q[1]-f.z,q[0]-f.x)-A)+"rad)";return}if(pe){let yn=I.pickups.gate,Bt=R||{x:yn[0],z:yn[1],key:-1,dist:_t(f.x,f.z,...yn)};if(Bt.key===-1&&Bt.dist<1.38){if(j||(j=!0,Qe("Avance pour changer de lieu",2.4)),Bt.dist<.8&&M>.4){Re();return}}else j=!1;(!q||U>=$)&&($=U+.18,q=I.nav.guidance(f.x,f.z,Bt.x,Bt.z),En("guide",(Bt.key===-1?(x?"Place":"Cath\xE9drale")+" \xB7 ":"")+Math.ceil(Bt.dist)+" m")),Se("pointer").style.transform="rotate("+(Math.atan2(q[1]-f.z,q[0]-f.x)-A)+"rad)";return}let Gt=I.pickups.nearest(f.x,f.z);if(ee=Gt,Gt.key===-2&&Gt.dist<2.1){Oe.clear(),_=!1,M=v=y=P=C=0,E=A=0,S=1.8,q=null,document.body.classList.add("encounter"),le.encounter(f),Lt();return}if(Gt.key>=0&&Gt.dist<.865){if(a.add(Gt.key),$=0,q=null,Lt(),$t(),l.medal(a.size),ae&&ge===2&&Qe("Trouv\xE9\u202F: "+Ll[Gt.key]+"   \xB7   "+a.size+" / 6",2.4),ae){le.collect(a.size);return}a.size===6?(fe=U+.65,T=!0,Se("notice").hidden=!0,Lt()):I.pickups.items.every(yn=>a.has(yn.key))?Qe(x?"Direction la place d\u2019Armes\u202F!":"Direction la cath\xE9drale\u202F!",3):Qe("M\xE9daille retrouv\xE9e\u202F!   "+a.size+" / 6",1.45);return}if(Gt.key===-1&&Gt.dist<1.38){if(j||(j=!0,Qe("Appuie sur I pour changer de lieu",3.3)),Gt.dist<.8&&M>.4){Re();return}}else j=!1;(!q||U>=$)&&($=U+.18,q=I.nav.guidance(f.x,f.z,Gt.x,Gt.z),En("guide",(Gt.key===-1&&!ae?(x?"Place":"Cath\xE9drale")+" \xB7 ":"")+Math.ceil(Gt.dist)+" m"));let as=Math.atan2(q[1]-f.z,q[0]-f.x)-A;Se("pointer").style.transform="rotate("+as+"rad)"}function Xt(W){let xe=V/ue<.8,Be=ie?ie.y:I.nav.height(f.x,f.z),$e=f.x,et=f.z,St=(!ze||!!ie&&!x)&&!0,ut=ie&&!x&&!_&&!ze&&!Cu?yt((U-ie.arrived)/.57,0,1):1;if(Me.root.visible=u.visible=St,Me.root.position.set($e,f.y+v+.003,et),Me.root.rotation.y=-E,ut<1){let Cn=ut*ut*(3-2*ut),$n=(1-Cn)*.74;Me.root.position.set($e+ie.dx*$n,ie.ground+(f.y-ie.ground)*ut+.39*4*ut*(1-ut)+.003,et+ie.dz*$n),Me.root.rotation.y-=bo*(1-zt.smoothstep(ut,.22,.975))}let Jn=ie?0:I.nav.height($e+.15,et)-I.nav.height($e-.15,et),nn=ie?0:I.nav.height($e,et+.15)-I.nav.height($e,et-.15);u.position.set($e,Be+.013,et),u.rotation.order="ZXY",u.rotation.set(-Math.atan(nn/.3),-E,Math.atan(Jn/.3),"ZXY"),u.scale.setScalar(1+v*.67),u.material.opacity=(te==="eco"?.91:.71)-v*1.1;let wo=xi[0].home[2]+(Cu?0:.025*Math.sin(U*.24)),To=p?wo:A,Gt=-Math.cos(To),as=-Math.sin(To),yn=p?xe?.13:.105:w,Bt=p?xe?1.01:.965:S+.95*(1-ut);ie&&(u.scale.set(.51,1,.65),u.position.y=Be+.005,u.material.opacity*=zt.smoothstep(ut,.78,1));let ar=p?.235:_?.244:ie?.209:oe?.63:.47,Ao=Math.cos(yn),Bd=ie?Bt:I.nav.camera($e,et,Gt,as,Bt*Ao),Xl=Math.min(Bt,Bd/Ao);N=p||Xl<N-.4||ut<1?Xl:Pt(N,Xl,12,W);let Ru=N*Math.sin(yn),zd=Math.max(0,.098-ar-Ru),Iu=$e+Gt*N*Ao,Pu=et+as*N*Ao,Lu=f.y+ar+zd+v*.42;s.position.set(Iu,Math.max(Lu+Ru,I.nav.height(Iu,Pu)+.084),Pu),s.fov=p?xe?59:48:_?48:oe&&!ie?xe?76:65:xe?65:55,s.lookAt(d.set($e,Lu,et)),p?s.setViewOffset(V,ue,xe?0:-V*.162,xe?ue*.169:-ue*.075,V,ue):ze?Rd(s,f,ie,x,A,w,O,d,xe):oe&&!_&&!ie?s.setViewOffset(V,ue,0,-ue*(xe?.115:.145),V,ue):(s.clearViewOffset(),s.updateProjectionMatrix()),le.acting()&&(le.endView(s,f,xe),N=1.25),c.position.set($e+.57*Gt,f.y+.63+v,et+.57*as),c.intensity=St?x?.22:m===2?.33:.17:0;let lr=le.update(W,U,ae,p,I,f,E,ee,_,s,xe);Me.root.position.y+=lr.bounce,lr.sitting=!!lr.sit||!!ie&&ut===1||Ie,se.show(ae&&ge===2&&!p?!!lr.dressed:lt),se.shine(lr.shine||0),Me.update(W,p?0:M,v>.012||ut<.88,ie?1:N,lr),Me.root.updateMatrixWorld(!0);for(let Cn=0;Cn<Mt.length;Cn++){let $n=Mt[Cn];rt.setFromMatrixPosition(Je[Cn].matrixWorld);let ql=ie?Be:I.nav.height(rt.x,rt.z),Eo=yt(rt.y-ql-.027,0,.112);$n.visible=St&&Eo<.11&&ut===1,$n.visible&&($n.position.set(rt.x+.012*Math.cos(E),ql+.008,rt.z+.012*Math.sin(E)),$n.rotation.copy(u.rotation),$n.material.opacity=.86*(1-Eo/.112),$n.scale.set(.15+Eo,.17,.19+Eo))}I.frame(U),I.birds?.update(U,f,oe&&!p,U-Ne<.2),!x&&!p&&!ae&&!J&&I.friend(l,Qe,de,s),ce.update(W,U,f,E,J&&!p),I.ozzy?.update(W,U,f,!x&&!p&&!ae&&!J,void 0,E,pe&&!Ce.taken.has(3)),I.pickups.animate(U);for(let Cn of I.pickups.items)(p||oe)&&(Cn.g.visible=!1);if(o.center(s.position,U),Le.draw(f,Be,x,m,le.acting(),te==="eco"||!St||!!ie),at>=0&&Ce.marks(!1),n.render(r,s),at>=0){let Cn=at;at=-1,Dt(Cn)}}function Zn(W){k||(k=W);let xe=(W-k)/1e3;if(k=W,!e.open&&!t.open&&!Pe.open&&b&&!Y&&!document.hidden){let Be=yt(xe,1e-4,.085);if(U+=Be,G&&U>G&&(Se("notice").hidden=!0,G=0),p||ct(Be),Y){requestAnimationFrame(Zn);return}if(Xt(Be),Te++,Te>12&&xe>0&&xe<.5){Ge+=xe,we++;let $e=Ze?1/Ze:xe;Ze=1/Pt($e,xe,1.3,Math.min(.08,xe))}if(te==="auto"&&Ge>2.8){let $e=we/Ge,et=yt(Ue*($e<32?.86:$e>54?1.05:1),.65,1);Math.abs(et-Ue)>.015&&(Ue=et,ye()),we=Ge=0}}requestAnimationFrame(Zn)}Xt(.016),Se("start").disabled=!1,En("start","Jouer la mission"),b=!0,document.body.classList.remove("loading"),requestAnimationFrame(Zn)}Hy().catch(Fd);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
