(()=>{var Wh=0,eu=1,Xh=2;var tu=1,Ka=2,oi=3,_i=0,Qt=1,dt=2,bi=0,nr=1,ai=2,nu=3,iu=4,qh=5,Ui=100,Yh=101,Zh=102,Jh=103,$h=104,Kh=200,jh=201,Qh=202,ef=203,Ma=204,ba=205,tf=206,nf=207,rf=208,sf=209,of=210,af=211,lf=212,cf=213,uf=214,ja=0,Qa=1,el=2,ir=3,tl=4,nl=5,il=6,rl=7,bo=0,hf=1,ff=2,Si=0,df=1,pf=2,mf=3,gf=4,xf=5,vf=6,yf=7,Vc="attached",_f="detached",ru=300,hr=301,fr=302,sl=303,ol=304,So=306,Hr=1e3,ri=1001,Sa=1002,fn=1003,Mf=1004;var wo=1005;var Xn=1006,al=1007;var li=1008;var Zn=1009,su=1010,ou=1011,as=1012,ll=1013,Gi=1014,Dn=1015,ls=1016,cl=1017,ul=1018,cs=1020,au=35902,lu=35899,cu=1021,uu=1022,Mn=1023,Wr=1026,us=1027,hl=1028,fl=1029,hu=1030,dl=1031;var pl=1033,To=33776,Ao=33777,Eo=33778,Co=33779,ml=35840,gl=35841,xl=35842,vl=35843,yl=36196,_l=37492,Ml=37496,bl=37808,Sl=37809,wl=37810,Tl=37811,Al=37812,El=37813,Cl=37814,Rl=37815,Il=37816,Pl=37817,Ll=37818,Dl=37819,Ul=37820,Fl=37821,Nl=36492,zl=36494,Bl=36495,Ol=36283,kl=36284,Vl=36285,Gl=36286;var Bs=2300,wa=2301,ya=2302,Gc=2400,Hc=2401,Wc=2402;var bf=3200,Sf=3201;var Hl=0,wf=1,bn="",xt="srgb",rr="srgb-linear",Os="linear",At="srgb";var tr=7680;var Xc=519,Tf=512,Af=513,Ef=514,fu=515,Cf=516,Rf=517,If=518,Pf=519,Ta=35044;var du="300 es",Hn=2e3,ks=2001;var Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eh=1234567,Us=Math.PI/180,Xr=180/Math.PI;function Wn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function pu(i,e){return(i%e+e)%e}function pp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function mp(i,e,t){return i!==e?(t-i)/(e-i):0}function Fs(i,e,t){return(1-t)*i+t*e}function gp(i,e,t,n){return Fs(i,e,1-Math.exp(-t*n))}function xp(i,e=1){return e-Math.abs(pu(i,e*2)-e)}function vp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function yp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _p(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Mp(i,e){return i+Math.random()*(e-i)}function bp(i){return i*(.5-Math.random())}function Sp(i){i!==void 0&&(eh=i);let e=eh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wp(i){return i*Us}function Tp(i){return i*Xr}function Ap(i){return(i&i-1)===0&&i!==0}function Ep(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rp(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Tt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var kt={DEG2RAD:Us,RAD2DEG:Xr,generateUUID:Wn,clamp:at,euclideanModulo:pu,mapLinear:pp,inverseLerp:mp,lerp:Fs,damp:gp,pingpong:xp,smoothstep:vp,smootherstep:yp,randInt:_p,randFloat:Mp,randFloatSpread:bp,seededRandom:Sp,degToRad:wp,radToDeg:Tp,isPowerOfTwo:Ap,ceilPowerOfTwo:Ep,floorPowerOfTwo:Cp,setQuaternionFromProperEuler:Rp,normalize:Tt,denormalize:Gn},Re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*x,b=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let M=Math.sqrt(w),T=Math.atan2(M,p*b);m=Math.sin(m*T)/M,a=Math.sin(a*T)/M}let _=a*b;if(l=l*m+f*_,c=c*m+d*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let M=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=M,c*=M,u*=M,h*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),f=l(n/2),d=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hc.copy(this).projectOnVector(e),this.sub(hc)}reflect(e){return this.sub(hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new B,th=new Xt,tt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=r[0],m=r[3],p=r[6],b=r[1],w=r[4],_=r[7],M=r[2],T=r[5],E=r[8];return s[0]=o*x+a*b+l*M,s[3]=o*m+a*w+l*T,s[6]=o*p+a*_+l*E,s[1]=c*x+u*b+h*M,s[4]=c*m+u*w+h*T,s[7]=c*p+u*_+h*E,s[2]=f*x+d*b+g*M,s[5]=f*m+d*w+g*T,s[8]=f*p+d*_+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,g=t*h+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(fc.makeScale(e,t)),this}rotate(e){return this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fc=new tt;function mu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lf(){let i=qr("canvas");return i.style.display="block",i}var nh={};function Yr(i){i in nh||(nh[i]=!0,console.warn(i))}function Df(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var ih=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let i={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===At&&(r.r=yi(r.r),r.g=yi(r.g),r.b=yi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(r.r=Vr(r.r),r.g=Vr(r.g),r.b=Vr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bn?Os:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rr]:{primaries:e,whitePoint:n,transfer:Os,toXYZ:ih,fromXYZ:rh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:At,toXYZ:ih,fromXYZ:rh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),i}var gt=Ip();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,Aa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Sr===void 0&&(Sr=qr("canvas")),Sr.width=e.width,Sr.height=e.height;let r=Sr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=yi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pp=0,Zr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Wn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(dc(r[o].image)):s.push(dc(r[o]))}else s=dc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lp=0,pc=new B,Kt=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,r=ri,s=Xn,o=li,a=Mn,l=Zn,c=i.DEFAULT_ANISOTROPY,u=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Wn(),this.name="",this.source=new Zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hr:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hr:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=ru;Kt.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,_=(d+1)/2,M=(p+1)/2,T=(u+f)/4,E=(h+x)/4,I=(g+m)/4;return w>_&&w>M?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=T/n,s=E/n):_>M?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=T/r,s=I/r):M<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),n=E/s,r=I/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(h-x)/b,this.z=(f-u)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Kt(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Zr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Ea{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vs=class extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ca=class extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(s,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ho.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox)),Ho.applyMatrix4(e.matrixWorld),this.union(Ho)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),Wo.subVectors(this.max,bs),wr.subVectors(e.a,bs),Tr.subVectors(e.b,bs),Ar.subVectors(e.c,bs),Ci.subVectors(Tr,wr),Ri.subVectors(Ar,Tr),Ki.subVectors(wr,Ar);let t=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Ki.z,Ki.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Ki.z,0,-Ki.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Ki.y,Ki.x,0];return!mc(t,wr,Tr,Ar,Wo)||(t=[1,0,0,0,1,0,0,0,1],!mc(t,wr,Tr,Ar,Wo))?!1:(Xo.crossVectors(Ci,Ri),t=[Xo.x,Xo.y,Xo.z],mc(t,wr,Tr,Ar,Wo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new B,new B,new B,new B,new B,new B,new B,new B],On=new B,Ho=new qn,wr=new B,Tr=new B,Ar=new B,Ci=new B,Ri=new B,Ki=new B,bs=new B,Wo=new B,Xo=new B,ji=new B;function mc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ji.fromArray(i,s);let a=r.x*Math.abs(ji.x)+r.y*Math.abs(ji.y)+r.z*Math.abs(ji.z),l=e.dot(ji),c=t.dot(ji),u=n.dot(ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Dp=new qn,Ss=new B,gc=new B,Rn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);let t=Ss.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Ss,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(gc)),this.expandByPoint(Ss.copy(e.center).sub(gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pi=new B,xc=new B,qo=new B,Ii=new B,vc=new B,Yo=new B,yc=new B,Fi=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xc.copy(e).add(t).multiplyScalar(.5),qo.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(xc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(qo),a=Ii.dot(this.direction),l=-Ii.dot(qo),c=Ii.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(xc).addScaledVector(qo,f),d}intersectSphere(e,t){pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),r=pi.dot(pi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,r,s){vc.subVectors(t,e),Yo.subVectors(n,e),yc.crossVectors(vc,Yo);let o=this.direction.dot(yc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,e);let l=a*this.direction.dot(Yo.crossVectors(Ii,Yo));if(l<0)return null;let c=a*this.direction.dot(vc.cross(Ii));if(c<0||l+c>o)return null;let u=-a*Ii.dot(yc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,f,d,g,x,m)}set(e,t,n,r,s,o,a,l,c,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Er.setFromMatrixColumn(e,0).length(),s=1/Er.setFromMatrixColumn(e,1).length(),o=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Up,e,Fp)}lookAt(e,t,n){let r=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Pi.crossVectors(n,xn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Pi.crossVectors(n,xn)),Pi.normalize(),Zo.crossVectors(xn,Pi),r[0]=Pi.x,r[4]=Zo.x,r[8]=xn.x,r[1]=Pi.y,r[5]=Zo.y,r[9]=xn.y,r[2]=Pi.z,r[6]=Zo.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],w=n[7],_=n[11],M=n[15],T=r[0],E=r[4],I=r[8],v=r[12],y=r[1],S=r[5],L=r[9],A=r[13],P=r[2],F=r[6],R=r[10],N=r[14],D=r[3],k=r[7],H=r[11],Z=r[15];return s[0]=o*T+a*y+l*P+c*D,s[4]=o*E+a*S+l*F+c*k,s[8]=o*I+a*L+l*R+c*H,s[12]=o*v+a*A+l*N+c*Z,s[1]=u*T+h*y+f*P+d*D,s[5]=u*E+h*S+f*F+d*k,s[9]=u*I+h*L+f*R+d*H,s[13]=u*v+h*A+f*N+d*Z,s[2]=g*T+x*y+m*P+p*D,s[6]=g*E+x*S+m*F+p*k,s[10]=g*I+x*L+m*R+p*H,s[14]=g*v+x*A+m*N+p*Z,s[3]=b*T+w*y+_*P+M*D,s[7]=b*E+w*S+_*F+M*k,s[11]=b*I+w*L+_*R+M*H,s[15]=b*v+w*A+_*N+M*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*l*h-r*c*h-s*a*f+n*c*f+r*a*d-n*l*d)+x*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*u-s*l*u)+m*(+t*c*h-t*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+p*(-r*a*u-t*l*h+t*a*f+r*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],b=h*m*c-x*f*c+x*l*d-a*m*d-h*l*p+a*f*p,w=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,_=u*x*c-g*h*c+g*a*d-o*x*d-u*a*p+o*h*p,M=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,T=t*b+n*w+r*_+s*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return e[0]=b*E,e[1]=(x*f*s-h*m*s-x*r*d+n*m*d+h*r*p-n*f*p)*E,e[2]=(a*m*s-x*l*s+x*r*c-n*m*c-a*r*p+n*l*p)*E,e[3]=(h*l*s-a*f*s-h*r*c+n*f*c+a*r*d-n*l*d)*E,e[4]=w*E,e[5]=(u*m*s-g*f*s+g*r*d-t*m*d-u*r*p+t*f*p)*E,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*E,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*d+t*l*d)*E,e[8]=_*E,e[9]=(g*h*s-u*x*s-g*n*d+t*x*d+u*n*p-t*h*p)*E,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*p+t*a*p)*E,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*d-t*a*d)*E,e[12]=M*E,e[13]=(u*x*r-g*h*r+g*n*f-t*x*f-u*n*m+t*h*m)*E,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*m-t*a*m)*E,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,g=s*h,x=o*u,m=o*h,p=a*h,b=l*c,w=l*u,_=l*h,M=n.x,T=n.y,E=n.z;return r[0]=(1-(x+p))*M,r[1]=(d+_)*M,r[2]=(g-w)*M,r[3]=0,r[4]=(d-_)*T,r[5]=(1-(f+p))*T,r[6]=(m+b)*T,r[7]=0,r[8]=(g+w)*E,r[9]=(m-b)*E,r[10]=(1-(f+x))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Er.set(r[0],r[1],r[2]).length(),o=Er.set(r[4],r[5],r[6]).length(),a=Er.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],kn.copy(this);let c=1/s,u=1/o,h=1/a;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,t.setFromRotationMatrix(kn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Hn,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Hn)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===ks)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Hn,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Hn)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===ks)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Er=new B,kn=new Ke,Up=new B(0,0,0),Fp=new B(1,1,1),Pi=new B,Zo=new B,xn=new B,sh=new Ke,oh=new Xt,dn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oh.setFromEuler(this),this.setFromQuaternion(oh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Np=0,ah=new B,Cr=new Xt,mi=new Ke,Jo=new B,ws=new B,zp=new B,Bp=new Xt,lh=new B(1,0,0),ch=new B(0,1,0),uh=new B(0,0,1),hh={type:"added"},Op={type:"removed"},Rr={type:"childadded",child:null},_c={type:"childremoved",child:null},Ct=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new dn,n=new Xt,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ke},normalMatrix:{value:new tt}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(lh,e)}rotateY(e){return this.rotateOnAxis(ch,e)}rotateZ(e){return this.rotateOnAxis(uh,e)}translateOnAxis(e,t){return ah.copy(e).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lh,e)}translateY(e){return this.translateOnAxis(ch,e)}translateZ(e){return this.translateOnAxis(uh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Jo.copy(e):Jo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(ws,Jo,this.up):mi.lookAt(Jo,ws,this.up),this.quaternion.setFromRotationMatrix(mi),r&&(mi.extractRotation(r.matrixWorld),Cr.setFromRotationMatrix(mi),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hh),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Op),_c.child=e,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hh),Rr.child=e,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,zp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Ct.DEFAULT_UP=new B(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vn=new B,gi=new B,Mc=new B,xi=new B,Ir=new B,Pr=new B,fh=new B,bc=new B,Sc=new B,wc=new B,Tc=new ht,Ac=new ht,Ec=new ht,vi=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Vn.subVectors(e,t),r.cross(Vn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Vn.subVectors(r,t),gi.subVectors(n,t),Mc.subVectors(e,t);let o=Vn.dot(Vn),a=Vn.dot(gi),l=Vn.dot(Mc),c=gi.dot(gi),u=gi.dot(Mc),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,xi.x),l.addScaledVector(o,xi.y),l.addScaledVector(a,xi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Tc.setScalar(0),Ac.setScalar(0),Ec.setScalar(0),Tc.fromBufferAttribute(e,t),Ac.fromBufferAttribute(e,n),Ec.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Tc,s.x),o.addScaledVector(Ac,s.y),o.addScaledVector(Ec,s.z),o}static isFrontFacing(e,t,n,r){return Vn.subVectors(n,t),gi.subVectors(e,t),Vn.cross(gi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Vn.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ir.subVectors(r,n),Pr.subVectors(s,n),bc.subVectors(e,n);let l=Ir.dot(bc),c=Pr.dot(bc);if(l<=0&&c<=0)return t.copy(n);Sc.subVectors(e,r);let u=Ir.dot(Sc),h=Pr.dot(Sc);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ir,o);wc.subVectors(e,s);let d=Ir.dot(wc),g=Pr.dot(wc);if(g>=0&&d<=g)return t.copy(s);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Pr,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return fh.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(fh,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Ir,o).addScaledVector(Pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},$o={h:0,s:0,l:0};function Cc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gt.workingColorSpace){if(e=pu(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Cc(o,s,e+1/3),this.g=Cc(o,s,e),this.b=Cc(o,s,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=xt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=Uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return gt.workingToColorSpace(sn.copy(this),e),Math.round(at(sn.r*255,0,255))*65536+Math.round(at(sn.g*255,0,255))*256+Math.round(at(sn.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(sn.copy(this),t);let n=sn.r,r=sn.g,s=sn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=xt){gt.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,r=sn.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL($o);let n=Fs(Li.h,$o.h,t),r=Fs(Li.s,$o.s,t),s=Fs(Li.l,$o.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new we;we.NAMES=Uf;var kp=0,In=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Wn(),this.name="",this.type="Material",this.blending=nr,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=ba,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ma&&(n.blendSrc=this.blendSrc),this.blendDst!==ba&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vt=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new B,Ko=new Re,Vp=0,ft=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ta,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ko.fromBufferAttribute(this,t),Ko.applyMatrix3(e),this.setXY(t,Ko.x,Ko.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),r=Tt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),r=Tt(r,this.array),s=Tt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ta&&(e.usage=this.usage),e}};var Gs=class extends ft{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Hs=class extends ft{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends ft{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gp=0,En=new Ke,Rc=new Ct,Lr=new B,vn=new qn,Ts=new qn,Wt=new B,nt=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Wn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mu(e)?Hs:Gs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new tt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ts.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(vn.min,Ts.min),vn.expandByPoint(Wt),Wt.addVectors(vn.max,Ts.max),vn.expandByPoint(Wt)):(vn.expandByPoint(Ts.min),vn.expandByPoint(Ts.max))}vn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Wt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Wt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Wt.fromBufferAttribute(a,c),l&&(Lr.fromBufferAttribute(e,c),Wt.add(Lr)),r=Math.max(r,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ft(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new B,l[I]=new B;let c=new B,u=new B,h=new B,f=new Re,d=new Re,g=new Re,x=new B,m=new B;function p(I,v,y){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,y),f.fromBufferAttribute(s,I),d.fromBufferAttribute(s,v),g.fromBufferAttribute(s,y),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let S=1/(d.x*g.y-g.x*d.y);isFinite(S)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(S),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(S),a[I].add(x),a[v].add(x),a[y].add(x),l[I].add(m),l[v].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let I=0,v=b.length;I<v;++I){let y=b[I],S=y.start,L=y.count;for(let A=S,P=S+L;A<P;A+=3)p(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let w=new B,_=new B,M=new B,T=new B;function E(I){M.fromBufferAttribute(r,I),T.copy(M);let v=a[I];w.copy(v),w.sub(M.multiplyScalar(M.dot(v))).normalize(),_.crossVectors(T,v);let S=_.dot(l[I])<0?-1:1;o.setXYZW(I,w.x,w.y,w.z,S)}for(let I=0,v=b.length;I<v;++I){let y=b[I],S=y.start,L=y.count;for(let A=S,P=S+L;A<P;A+=3)E(e.getX(A+0)),E(e.getX(A+1)),E(e.getX(A+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ft(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new B,s=new B,o=new B,a=new B,l=new B,c=new B,u=new B,h=new B;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new ft(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dh=new Ke,Qi=new Fi,jo=new Rn,ph=new B,Qo=new B,ea=new B,ta=new B,Ic=new B,na=new B,mh=new B,ia=new B,Ge=class extends Ct{constructor(e=new nt,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){na.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Ic.fromBufferAttribute(h,e),o?na.addScaledVector(Ic,u):na.addScaledVector(Ic.sub(t),u))}t.add(na)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(s),Qi.copy(e.ray).recast(e.near),!(jo.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(jo,ph)===null||Qi.origin.distanceToSquared(ph)>(e.far-e.near)**2))&&(dh.copy(s).invert(),Qi.copy(e.ray).applyMatrix4(dh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,M=w;_<M;_+=3){let T=a.getX(_),E=a.getX(_+1),I=a.getX(_+2);r=ra(this,p,e,n,c,u,h,T,E,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),w=a.getX(m+1),_=a.getX(m+2);r=ra(this,o,e,n,c,u,h,b,w,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=b,M=w;_<M;_+=3){let T=_,E=_+1,I=_+2;r=ra(this,p,e,n,c,u,h,T,E,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=m,w=m+1,_=m+2;r=ra(this,o,e,n,c,u,h,b,w,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Hp(i,e,t,n,r,s,o,a){let l;if(e.side===Qt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===_i,a),l===null)return null;ia.copy(a),ia.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ia);return c<t.near||c>t.far?null:{distance:c,point:ia.clone(),object:i}}function ra(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Qo),i.getVertexPosition(l,ea),i.getVertexPosition(c,ta);let u=Hp(i,e,t,n,Qo,ea,ta,mh);if(u){let h=new B;vi.getBarycoord(mh,Qo,ea,ta,h),r&&(u.uv=vi.getInterpolatedAttribute(r,a,l,c,h,new Re)),s&&(u.uv1=vi.getInterpolatedAttribute(s,a,l,c,h,new Re)),o&&(u.normal=vi.getInterpolatedAttribute(o,a,l,c,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};vi.getNormal(Qo,ea,ta,f.normal),u.face=f,u.barycoord=h}return u}var si=class i extends nt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(h,2));function g(x,m,p,b,w,_,M,T,E,I,v){let y=_/E,S=M/I,L=_/2,A=M/2,P=T/2,F=E+1,R=I+1,N=0,D=0,k=new B;for(let H=0;H<R;H++){let Z=H*S-A;for(let W=0;W<F;W++){let ee=W*y-L;k[x]=ee*b,k[m]=Z*w,k[p]=P,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[p]=T>0?1:-1,u.push(k.x,k.y,k.z),h.push(W/E),h.push(1-H/I),N+=1}}for(let H=0;H<I;H++)for(let Z=0;Z<E;Z++){let W=f+Z+F*H,ee=f+Z+F*(H+1),ge=f+(Z+1)+F*(H+1),fe=f+(Z+1)+F*H;l.push(W,ee,fe),l.push(ee,ge,fe),D+=6}a.addGroup(d,D,v),d+=D,f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function dr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=dr(i[t]);for(let r in n)e[r]=n[r]}return e}function Wp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Ff={clone:dr,merge:an},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dr(e.uniforms),this.uniformsGroups=Wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ws=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Di=new B,gh=new Re,xh=new Re,$t=class extends Ws{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,gh,xh),t.subVectors(xh,gh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Us*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dr=-90,Ur=1,Ra=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $t(Dr,Ur,e,t);r.layers=this.layers,this.add(r);let s=new $t(Dr,Ur,e,t);s.layers=this.layers,this.add(s);let o=new $t(Dr,Ur,e,t);o.layers=this.layers,this.add(o);let a=new $t(Dr,Ur,e,t);a.layers=this.layers,this.add(a);let l=new $t(Dr,Ur,e,t);l.layers=this.layers,this.add(l);let c=new $t(Dr,Ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xs=class extends Kt{constructor(e=[],t=hr,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ia=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Xs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new si(5,5,5),s=new on({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:bi});s.uniforms.tEquirect.value=t;let o=new Ge(r,s),a=t.minFilter;return t.minFilter===li&&(t.minFilter=Xn),new Ra(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},lt=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yp={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Yp)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qs=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ys=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ta,this.updateRanges=[],this.version=0,this.uuid=Wn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},cn=new B,jr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Tt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Tt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),r=Tt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Tt(t,this.array),n=Tt(n,this.array),r=Tt(r,this.array),s=Tt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new ft(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ni=class extends In{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fr,As=new B,Nr=new B,zr=new B,Br=new Re,Es=new Re,Nf=new Ke,sa=new B,Cs=new B,oa=new B,vh=new Re,Pc=new Re,yh=new Re,sr=class extends Ct{constructor(e=new Ni){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new nt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ys(t,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new jr(n,3,0,!1)),Fr.setAttribute("uv",new jr(n,2,3,!1))}this.geometry=Fr,this.material=e,this.center=new Re(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),Nf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),zr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-zr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;aa(sa.set(-.5,-.5,0),zr,o,Nr,r,s),aa(Cs.set(.5,-.5,0),zr,o,Nr,r,s),aa(oa.set(.5,.5,0),zr,o,Nr,r,s),vh.set(0,0),Pc.set(1,0),yh.set(1,1);let a=e.ray.intersectTriangle(sa,Cs,oa,!1,As);if(a===null&&(aa(Cs.set(-.5,.5,0),zr,o,Nr,r,s),Pc.set(0,1),a=e.ray.intersectTriangle(sa,oa,Cs,!1,As),a===null))return;let l=e.ray.origin.distanceTo(As);l<e.near||l>e.far||t.push({distance:l,point:As.clone(),uv:vi.getInterpolation(As,sa,Cs,oa,vh,Pc,yh,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function aa(i,e,t,n,r,s){Br.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Es.x=s*Br.x-r*Br.y,Es.y=r*Br.x+s*Br.y):Es.copy(Br),i.copy(e),i.x+=Es.x,i.y+=Es.y,i.applyMatrix4(Nf)}var _h=new B,Mh=new ht,bh=new ht,Zp=new B,Sh=new Ke,la=new B,Lc=new Rn,wh=new Ke,Dc=new Fi,Zs=class extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vc,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,la),this.boundingBox.expandByPoint(la)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,la),this.boundingSphere.expandByPoint(la)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lc.copy(this.boundingSphere),Lc.applyMatrix4(r),e.ray.intersectsSphere(Lc)!==!1&&(wh.copy(r).invert(),Dc.copy(e.ray).applyMatrix4(wh),!(this.boundingBox!==null&&Dc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_f?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Mh.fromBufferAttribute(r.attributes.skinIndex,e),bh.fromBufferAttribute(r.attributes.skinWeight,e),_h.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=bh.getComponent(s);if(o!==0){let a=Mh.getComponent(s);Sh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Zp.copy(_h).applyMatrix4(Sh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Qr=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},Js=class extends Kt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=fn,u=fn,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Th=new Ke,Jp=new Ke,$s=class i{constructor(e=[],t=[]){this.uuid=Wn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ke;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Jp;Th.multiplyMatrices(a,t[s]),Th.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Js(t,e,e,Mn,Dn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Qr),this.bones.push(o),this.boneInverses.push(new Ke().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},zi=class extends ft{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Or=new Ke,Ah=new Ke,ca=[],Eh=new qn,$p=new Ke,Rs=new Ge,Is=new Rn,Pn=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,$p)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),Eh.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(Eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),Is.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),e.ray.intersectsSphere(Is)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Or),Ah.multiplyMatrices(n,Or),Rs.matrixWorld=Ah,Rs.raycast(e,ca);for(let o=0,a=ca.length;o<a;o++){let l=ca[o];l.instanceId=s,l.object=this,t.push(l)}ca.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Js(new Float32Array(r*this.count),r,this.count,hl,Dn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uc=new B,Kp=new B,jp=new tt,ii=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Uc.subVectors(n,t).cross(Kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Uc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jp.getNormalMatrix(e),r=this.coplanarPoint(Uc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new Rn,Qp=new Re(.5,.5),ua=new B,es=class{constructor(e=new ii,t=new ii,n=new ii,r=new ii,s=new ii,o=new ii){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],g=s[8],x=s[9],m=s[10],p=s[11],b=s[12],w=s[13],_=s[14],M=s[15];if(r[0].setComponents(c-o,d-u,p-g,M-b).normalize(),r[1].setComponents(c+o,d+u,p+g,M+b).normalize(),r[2].setComponents(c+a,d+h,p+x,M+w).normalize(),r[3].setComponents(c-a,d-h,p-x,M-w).normalize(),n)r[4].setComponents(l,f,m,_).normalize(),r[5].setComponents(c-l,d-f,p-m,M-_).normalize();else if(r[4].setComponents(c-l,d-f,p-m,M-_).normalize(),t===Hn)r[5].setComponents(c+l,d+f,p+m,M+_).normalize();else if(t===ks)r[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=Qp.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ua.x=r.normal.x>0?e.max.x:e.min.x,ua.y=r.normal.y>0?e.max.y:e.min.y,ua.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ua)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ts=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pa=new B,La=new B,Ch=new Ke,Ps=new Fi,ha=new Rn,Fc=new B,Rh=new B,Da=class extends Ct{constructor(e=new nt,t=new ts){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Pa.fromBufferAttribute(t,r-1),La.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Pa.distanceTo(La);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),ha.radius+=s,e.ray.intersectsSphere(ha)===!1)return;Ch.copy(r).invert(),Ps.copy(e.ray).applyMatrix4(Ch);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=u.getX(x),b=u.getX(x+1),w=fa(this,e,Ps,l,p,b,x);w&&t.push(w)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(d),p=fa(this,e,Ps,l,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=fa(this,e,Ps,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=fa(this,e,Ps,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function fa(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(Pa.fromBufferAttribute(a,r),La.fromBufferAttribute(a,s),t.distanceSqToSegment(Pa,La,Fc,Rh)>n)return;Fc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Fc);if(!(c<e.near||c>e.far))return{distance:c,point:Rh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ih=new B,Ph=new B,Ks=class extends Da{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Ih.fromBufferAttribute(t,r),Ph.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ih.distanceTo(Ph);e.setAttribute("lineDistance",new We(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ns=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lh=new Ke,qc=new Fi,da=new Rn,pa=new B,or=class extends Ct{constructor(e=new nt,t=new ns){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),da.radius+=s,e.ray.intersectsSphere(da)===!1)return;Lh.copy(r).invert(),qc.copy(e.ray).applyMatrix4(Lh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);pa.fromBufferAttribute(h,m),Dh(pa,m,l,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)pa.fromBufferAttribute(h,g),Dh(pa,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Dh(i,e,t,n,r,s,o){let a=qc.distanceSqToPoint(i);if(a<t){let l=new B;qc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var qt=class extends Kt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},js=class extends Kt{constructor(e,t,n=Gi,r,s,o,a=fn,l=fn,c,u=Wr,h=1){if(u!==Wr&&u!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qs=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Yn=class i extends nt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new B,u=new Re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class i extends nt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;b(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(d,2));function b(){let _=new B,M=new B,T=0,E=(t-e)/n;for(let I=0;I<=s;I++){let v=[],y=I/s,S=y*(t-e)+e;for(let L=0;L<=r;L++){let A=L/r,P=A*l+a,F=Math.sin(P),R=Math.cos(P);M.x=S*F,M.y=-y*n+m,M.z=S*R,h.push(M.x,M.y,M.z),_.set(F,E,R).normalize(),f.push(_.x,_.y,_.z),d.push(A,1-y),v.push(g++)}x.push(v)}for(let I=0;I<r;I++)for(let v=0;v<s;v++){let y=x[v][I],S=x[v+1][I],L=x[v+1][I+1],A=x[v][I+1];(e>0||v!==0)&&(u.push(y,S,A),T+=3),(t>0||v!==s-1)&&(u.push(S,L,A),T+=3)}c.addGroup(p,T,0),p+=T}function w(_){let M=g,T=new Re,E=new B,I=0,v=_===!0?e:t,y=_===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,m*y,0),f.push(0,y,0),d.push(.5,.5),g++;let S=g;for(let L=0;L<=r;L++){let P=L/r*l+a,F=Math.cos(P),R=Math.sin(P);E.x=v*R,E.y=m*y,E.z=v*F,h.push(E.x,E.y,E.z),f.push(0,y,0),T.x=F*.5+.5,T.y=R*.5*y+.5,d.push(T.x,T.y),g++}for(let L=0;L<r;L++){let A=M+L,P=S+L;_===!0?u.push(P,P+1,A):u.push(P+1,P,A),I+=3}c.addGroup(p,I,_===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},eo=class i extends Ot{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},to=class i extends nt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(s.slice(),3)),this.setAttribute("uv",new We(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let w=new B,_=new B,M=new B;for(let T=0;T<t.length;T+=3)d(t[T+0],w),d(t[T+1],_),d(t[T+2],M),l(w,_,M,b)}function l(b,w,_,M){let T=M+1,E=[];for(let I=0;I<=T;I++){E[I]=[];let v=b.clone().lerp(_,I/T),y=w.clone().lerp(_,I/T),S=T-I;for(let L=0;L<=S;L++)L===0&&I===T?E[I][L]=v:E[I][L]=v.clone().lerp(y,L/S)}for(let I=0;I<T;I++)for(let v=0;v<2*(T-I)-1;v++){let y=Math.floor(v/2);v%2===0?(f(E[I][y+1]),f(E[I+1][y]),f(E[I][y])):(f(E[I][y+1]),f(E[I+1][y+1]),f(E[I+1][y]))}}function c(b){let w=new B;for(let _=0;_<s.length;_+=3)w.x=s[_+0],w.y=s[_+1],w.z=s[_+2],w.normalize().multiplyScalar(b),s[_+0]=w.x,s[_+1]=w.y,s[_+2]=w.z}function u(){let b=new B;for(let w=0;w<s.length;w+=3){b.x=s[w+0],b.y=s[w+1],b.z=s[w+2];let _=m(b)/2/Math.PI+.5,M=p(b)/Math.PI+.5;o.push(_,1-M)}g(),h()}function h(){for(let b=0;b<o.length;b+=6){let w=o[b+0],_=o[b+2],M=o[b+4],T=Math.max(w,_,M),E=Math.min(w,_,M);T>.9&&E<.1&&(w<.2&&(o[b+0]+=1),_<.2&&(o[b+2]+=1),M<.2&&(o[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function d(b,w){let _=b*3;w.x=e[_+0],w.y=e[_+1],w.z=e[_+2]}function g(){let b=new B,w=new B,_=new B,M=new B,T=new Re,E=new Re,I=new Re;for(let v=0,y=0;v<s.length;v+=9,y+=6){b.set(s[v+0],s[v+1],s[v+2]),w.set(s[v+3],s[v+4],s[v+5]),_.set(s[v+6],s[v+7],s[v+8]),T.set(o[y+0],o[y+1]),E.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),M.copy(b).add(w).add(_).divideScalar(3);let S=m(M);x(T,y+0,b,S),x(E,y+2,w,S),x(I,y+4,_,S)}}function x(b,w,_,M){M<0&&b.x===1&&(o[w]=b.x-1),_.x===0&&_.z===0&&(o[w]=M/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Re:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],s=[],o=[],a=new B,l=new Ke;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new B)}s[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(at(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(at(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},is=class extends yn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Re){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ua=class extends is{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xu(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var ma=new B,Nc=new xu,zc=new xu,Bc=new xu,Bi=class extends yn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(ma.subVectors(r[0],r[1]).add(r[0]),c=ma);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(ma.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ma),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Nc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,m),zc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,m),Bc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),zc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Bc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Nc.calc(l),zc.calc(l),Bc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uh(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function em(i,e){let t=1-i;return t*t*e}function tm(i,e){return 2*(1-i)*i*e}function nm(i,e){return i*i*e}function Ns(i,e,t,n){return em(i,e)+tm(i,t)+nm(i,n)}function im(i,e){let t=1-i;return t*t*t*e}function rm(i,e){let t=1-i;return 3*t*t*i*e}function sm(i,e){return 3*(1-i)*i*i*e}function om(i,e){return i*i*i*e}function zs(i,e,t,n,r){return im(i,e)+rm(i,t)+sm(i,n)+om(i,r)}var no=class extends yn{constructor(e=new Re,t=new Re,n=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Re){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(zs(e,r.x,s.x,o.x,a.x),zs(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fa=class extends yn{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(zs(e,r.x,s.x,o.x,a.x),zs(e,r.y,s.y,o.y,a.y),zs(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},io=class extends yn{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends yn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends yn{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ns(e,r.x,s.x,o.x),Ns(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},za=class extends yn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ns(e,r.x,s.x,o.x),Ns(e,r.y,s.y,o.y),Ns(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Uh(a,l.x,c.x,u.x,h.x),Uh(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Re().fromArray(r))}return this}},Fh=Object.freeze({__proto__:null,ArcCurve:Ua,CatmullRomCurve3:Bi,CubicBezierCurve:no,CubicBezierCurve3:Fa,EllipseCurve:is,LineCurve:io,LineCurve3:Na,QuadraticBezierCurve:ro,QuadraticBezierCurve3:za,SplineCurve:so}),Ba=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Fh[r.type]().fromJSON(r))}return this}},oo=class extends Ba{constructor(e){super(),this.type="Path",this.currentPoint=new Re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new io(this.currentPoint.clone(),new Re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ro(this.currentPoint.clone(),new Re(e,t),new Re(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new no(this.currentPoint.clone(),new Re(e,t),new Re(n,r),new Re(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new so(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new is(e,t,n,r,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Oi=class extends oo{constructor(e){super(e),this.uuid=Wn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new oo().fromJSON(r))}return this}};function am(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=zf(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=fm(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<r;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return ao(s,o,t,a,l,c,0),o}function zf(i,e,t,n,r){let s;if(r===Sm(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Nh(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Nh(o/n|0,i[o],i[o+1],s);return s&&rs(s,s.next)&&(co(s),s=s.next),s}function ar(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(rs(t,t.next)||Ut(t.prev,t,t.next)===0)){if(co(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ao(i,e,t,n,r,s,o){if(!i)return;!o&&s&&xm(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?cm(i,n,r,s):lm(i)){e.push(l.i,i.i,c.i),co(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=um(ar(i),e),ao(i,e,t,n,r,s,2)):o===2&&hm(i,e,t,n,r,s):ao(ar(i),e,t,n,r,s,1);break}}}function lm(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Ds(r,a,s,l,o,c,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function cm(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Ut(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,l,c),g=Math.min(u,h,f),x=Math.max(a,l,c),m=Math.max(u,h,f),p=Yc(d,g,e,t,n),b=Yc(x,m,e,t,n),w=i.prevZ,_=i.nextZ;for(;w&&w.z>=p&&_&&_.z<=b;){if(w.x>=d&&w.x<=x&&w.y>=g&&w.y<=m&&w!==r&&w!==o&&Ds(a,u,l,h,c,f,w.x,w.y)&&Ut(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Ds(a,u,l,h,c,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=p;){if(w.x>=d&&w.x<=x&&w.y>=g&&w.y<=m&&w!==r&&w!==o&&Ds(a,u,l,h,c,f,w.x,w.y)&&Ut(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=b;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&Ds(a,u,l,h,c,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function um(i,e){let t=i;do{let n=t.prev,r=t.next.next;!rs(n,r)&&Of(n,t,t.next,r)&&lo(n,r)&&lo(r,n)&&(e.push(n.i,t.i,r.i),co(t),co(t.next),t=i=r),t=t.next}while(t!==i);return ar(t)}function hm(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&_m(o,a)){let l=kf(o,a);o=ar(o,o.next),l=ar(l,l.next),ao(o,e,t,n,r,s,0),ao(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function fm(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=zf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(ym(c))}r.sort(dm);for(let s=0;s<r.length;s++)t=pm(r[s],t);return t}function dm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function pm(i,e){let t=mm(i,e);if(!t)return e;let n=kf(t,i);return ar(n,n.next),ar(t,t.next)}function mm(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(rs(i,t))return t;do{if(rs(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Bf(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);lo(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&gm(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function gm(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function xm(i,e,t,n){let r=i;do r.z===0&&(r.z=Yc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,vm(r)}function vm(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Yc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ym(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Bf(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Ds(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Bf(i,e,t,n,r,s,o,a)}function _m(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Mm(i,e)&&(lo(i,e)&&lo(e,i)&&bm(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||rs(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function rs(i,e){return i.x===e.x&&i.y===e.y}function Of(i,e,t,n){let r=xa(Ut(i,e,t)),s=xa(Ut(i,e,n)),o=xa(Ut(t,n,i)),a=xa(Ut(t,n,e));return!!(r!==s&&o!==a||r===0&&ga(i,t,e)||s===0&&ga(i,n,e)||o===0&&ga(t,i,n)||a===0&&ga(t,e,n))}function ga(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function xa(i){return i>0?1:i<0?-1:0}function Mm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Of(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function lo(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function bm(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function kf(i,e){let t=Zc(i.i,i.x,i.y),n=Zc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Nh(i,e,t,n){let r=Zc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function co(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sm(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Jc=class{static triangulate(e,t,n=2){return am(e,t,n)}},Gr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];zh(e),Bh(n,e);let o=e.length;t.forEach(zh);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Bh(n,t[l]);let a=Jc.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function zh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var uo=class i extends to{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ho=class i extends nt{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=at(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new B,f=new Re,d=new B,g=new B,x=new B,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let b=0;b<=t;b++){let w=n+b*u*r,_=Math.sin(w),M=Math.cos(w);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*_,h.y=e[T].y,h.z=e[T].x*M,o.push(h.x,h.y,h.z),f.x=b/t,f.y=T/(e.length-1),a.push(f.x,f.y);let E=l[3*T+0]*_,I=l[3*T+1],v=l[3*T+0]*M;c.push(E,I,v)}}for(let b=0;b<t;b++)for(let w=0;w<e.length-1;w++){let _=w+b*e.length,M=_,T=_+e.length,E=_+e.length+1,I=_+1;s.push(M,T,I),s.push(E,I,T)}this.setIndex(s),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},fo=class i extends to{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},jt=class i extends nt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let b=p*f-o;for(let w=0;w<c;w++){let _=w*h-s;g.push(_,-b,0),x.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let w=b+c*p,_=b+c*(p+1),M=b+1+c*(p+1),T=b+1+c*p;d.push(w,_,T),d.push(_,M,T)}this.setIndex(d),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},po=class i extends nt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/r,d=new B,g=new Re;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let p=s+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<r;x++){let m=x*(n+1);for(let p=0;p<n;p++){let b=p+m,w=b,_=b+n+1,M=b+n+2,T=b+1;a.push(w,_,T),a.push(_,M,T)}}this.setIndex(a),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},lr=class i extends nt{constructor(e=new Oi([new Re(0,.5),new Re(-.5,-.5),new Re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new We(r,3)),this.setAttribute("normal",new We(s,3)),this.setAttribute("uv",new We(o,2));function c(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,g=f.holes;Gr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let b=g[m];Gr.isClockWise(b)===!0&&(g[m]=b.reverse())}let x=Gr.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){let b=d[m];r.push(b.x,b.y,0),s.push(0,0,1),o.push(b.x,b.y)}for(let m=0,p=x.length;m<p;m++){let b=x[m],w=b[0]+h,_=b[1]+h,M=b[2]+h;n.push(w,_,M),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return wm(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function wm(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var zt=class i extends nt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new B,f=new B,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let b=[],w=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let T=M/t;h.x=-e*Math.cos(r+T*s)*Math.sin(o+w*a),h.y=e*Math.cos(o+w*a),h.z=e*Math.sin(r+T*s)*Math.sin(o+w*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(T+_,1-w),b.push(c++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<t;b++){let w=u[p][b+1],_=u[p][b],M=u[p+1][b],T=u[p+1][b+1];(p!==0||o>0)&&d.push(w,_,T),(p!==n-1||l<Math.PI)&&d.push(_,M,T)}this.setIndex(d),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(x,3)),this.setAttribute("uv",new We(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ln=class i extends nt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new B,h=new B,f=new B;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let x=g/r*s,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let x=(r+1)*d+g-1,m=(r+1)*(d-1)+g-1,p=(r+1)*(d-1)+g,b=(r+1)*d+g;o.push(x,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new We(a,3)),this.setAttribute("normal",new We(l,3)),this.setAttribute("uv",new We(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var mt=class extends In{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new we(16777215),this.specular=new we(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var pn=class extends In{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hl,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oa=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ka=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function va(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var cr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Va=class extends cr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hc:s=e,a=2*t-n;break;case Wc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:o=e,l=2*n-t;break;case Wc:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,w=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let M=0;M!==a;++M)s[M]=p*o[u+M]+b*o[c+M]+w*o[l+M]+_*o[h+M];return s}},Ga=class extends cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},Ha=class extends cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=va(t,this.TimeBufferType),this.values=va(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:va(e.times,Array),values:va(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Bs:t=this.InterpolantFactoryMethodDiscrete;break;case wa:t=this.InterpolantFactoryMethodLinear;break;case ya:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bs;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Tm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ya,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=wa;var ki=class extends _n{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Bs;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}};Wa.prototype.ValueTypeName="color";var Xa=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}};Xa.prototype.ValueTypeName="number";var qa=class extends cr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Xt.slerpFlat(s,0,o,c-a,o,c,l);return s}},mo=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}};mo.prototype.ValueTypeName="quaternion";mo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends _n{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Bs;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends _n{constructor(e,t,n,r){super(e,t,n,r)}};Ya.prototype.ValueTypeName="vector";var _a={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Za=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vf=new Za,go=class{constructor(e){this.manager=e!==void 0?e:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=new WeakMap,xo=class extends go{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=_a.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=kr.get(o);h===void 0&&(h=[],kr.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=qr("img");function l(){u(),t&&t(this);let h=kr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}kr.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),_a.remove(`image:${e}`);let f=kr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}kr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),_a.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var ss=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},vo=class extends ss{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Oc=new Ke,Oh=new B,kh=new B,Ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oh),kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kh),t.updateMatrixWorld(),Oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Vh=new Ke,Ls=new B,kc=new B,$c=class extends Ja{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ls.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ls),kc.copy(n.position),kc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(kc),n.updateMatrixWorld(),r.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Vh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh,n.coordinateSystem,n.reversedDepth)}},yo=class extends ss{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new $c}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ur=class extends Ws{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kc=class extends Ja{constructor(){super(new ur(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends ss{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Kc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _o=class extends nt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var $a=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var vu="\\[\\]\\.:\\/",Am=new RegExp("["+vu+"]","g"),yu="[^"+vu+"]",Em="[^"+vu.replace("\\.","")+"]",Cm=/((?:WC+[\/:])*)/.source.replace("WC",yu),Rm=/(WCOD+)?/.source.replace("WCOD",Em),Im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yu),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yu),Lm=new RegExp("^"+Cm+Rm+Im+Pm+"$"),Dm=["material","materials","bones","map"],jc=class{constructor(e,t,n){let r=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Am,"")}static parseTrackName(e){let t=Lm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Dm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=jc;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A_=new Float32Array(1);var Gh=new Ke,Mo=class{constructor(e,t,n=0,r=1/0){this.ray=new Fi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Gh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gh),this}intersectObject(e,t=!0,n=[]){return Qc(e,this,n,t),n.sort(Hh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Qc(e[r],this,n,t);return n.sort(Hh),n}};function Hh(i,e){return i.distance-e.distance}function Qc(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Qc(s[o],e,t,!0)}}function _u(i,e,t,n){let r=Um(n);switch(t){case cu:return i*e;case hl:return i*e/r.components*r.byteLength;case fl:return i*e/r.components*r.byteLength;case hu:return i*e*2/r.components*r.byteLength;case dl:return i*e*2/r.components*r.byteLength;case uu:return i*e*3/r.components*r.byteLength;case Mn:return i*e*4/r.components*r.byteLength;case pl:return i*e*4/r.components*r.byteLength;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Eo:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:case vl:return Math.max(i,16)*Math.max(e,8)/4;case ml:case xl:return Math.max(i,8)*Math.max(e,8)/2;case yl:case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nl:case zl:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ol:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Vl:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Um(i){switch(i){case Zn:case su:return{byteLength:1,components:1};case as:case ou:case ls:return{byteLength:2,components:1};case cl:case ul:return{byteLength:2,components:4};case Gi:case ll:case Dn:return{byteLength:4,components:1};case au:case lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function hd(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Om(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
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
#endif`,e0=`#ifdef USE_BUMPMAP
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,c0=`#define PI 3.141592653589793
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
} // validated`,u0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h0=`vec3 transformedNormal = objectNormal;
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
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",x0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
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
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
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
#endif`,B0=`struct PhysicalMaterial {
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
}`,O0=`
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
#endif`,k0=`#if defined( RE_IndirectDiffuse )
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#define LAMBERT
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define MATCAP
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
}`,rx=`#define MATCAP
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
}`,sx=`#define NORMAL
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
}`,ox=`#define NORMAL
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
}`,ax=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,cx=`#define STANDARD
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
}`,ux=`#define STANDARD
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
}`,hx=`#define TOON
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
}`,fx=`#define TOON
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
}`,dx=`uniform float size;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 color;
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
}`,xx=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:km,alphahash_pars_fragment:Vm,alphamap_fragment:Gm,alphamap_pars_fragment:Hm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Zm,batching_vertex:Jm,begin_vertex:$m,beginnormal_vertex:Km,bsdfs:jm,iridescence_fragment:Qm,bumpmap_pars_fragment:e0,clipping_planes_fragment:t0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:r0,color_fragment:s0,color_pars_fragment:o0,color_pars_vertex:a0,color_vertex:l0,common:c0,cube_uv_reflection_fragment:u0,defaultnormal_vertex:h0,displacementmap_pars_vertex:f0,displacementmap_vertex:d0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:x0,envmap_fragment:v0,envmap_common_pars_fragment:y0,envmap_pars_fragment:_0,envmap_pars_vertex:M0,envmap_physical_pars_fragment:L0,envmap_vertex:b0,fog_vertex:S0,fog_pars_vertex:w0,fog_fragment:T0,fog_pars_fragment:A0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:C0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:I0,lights_pars_begin:P0,lights_toon_fragment:D0,lights_toon_pars_fragment:U0,lights_phong_fragment:F0,lights_phong_pars_fragment:N0,lights_physical_fragment:z0,lights_physical_pars_fragment:B0,lights_fragment_begin:O0,lights_fragment_maps:k0,lights_fragment_end:V0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:Z0,map_particle_pars_fragment:J0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:K0,morphinstance_vertex:j0,morphcolor_vertex:Q0,morphnormal_vertex:eg,morphtarget_pars_vertex:tg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:rg,normal_pars_fragment:sg,normal_pars_vertex:og,normal_vertex:ag,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:hg,iridescence_pars_fragment:fg,opaque_fragment:dg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:xg,dithering_pars_fragment:vg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:Mg,shadowmap_pars_vertex:bg,shadowmap_vertex:Sg,shadowmask_pars_fragment:wg,skinbase_vertex:Tg,skinning_pars_vertex:Ag,skinning_vertex:Eg,skinnormal_vertex:Cg,specularmap_fragment:Rg,specularmap_pars_fragment:Ig,tonemapping_fragment:Pg,tonemapping_pars_fragment:Lg,transmission_fragment:Dg,transmission_pars_fragment:Ug,uv_pars_fragment:Fg,uv_pars_vertex:Ng,uv_vertex:zg,worldpos_vertex:Bg,background_vert:Og,background_frag:kg,backgroundCube_vert:Vg,backgroundCube_frag:Gg,cube_vert:Hg,cube_frag:Wg,depth_vert:Xg,depth_frag:qg,distanceRGBA_vert:Yg,distanceRGBA_frag:Zg,equirect_vert:Jg,equirect_frag:$g,linedashed_vert:Kg,linedashed_frag:jg,meshbasic_vert:Qg,meshbasic_frag:ex,meshlambert_vert:tx,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:rx,meshnormal_vert:sx,meshnormal_frag:ox,meshphong_vert:ax,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:ux,meshtoon_vert:hx,meshtoon_frag:fx,points_vert:dx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:xx,sprite_frag:vx},De={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ci={basic:{uniforms:an([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:an([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new we(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:an([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:an([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:an([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new we(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:an([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:an([De.points,De.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:an([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:an([De.common,De.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:an([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:an([De.sprite,De.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:an([De.common,De.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:an([De.lights,De.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ci.physical={uniforms:an([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Wl={r:0,b:0,g:0},pr=new dn,yx=new Ke;function _x(i,e,t,n,r,s,o){let a=new we(0),l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(w){let _=w.isScene===!0?w.background:null;return _&&_.isTexture&&(_=(w.backgroundBlurriness>0?t:e).get(_)),_}function x(w){let _=!1,M=g(w);M===null?p(a,l):M&&M.isColor&&(p(M,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,_){let M=g(_);M&&(M.isCubeTexture||M.mapping===So)?(u===void 0&&(u=new Ge(new si(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:dr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),pr.copy(_.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(yx.makeRotationFromEuler(pr)),u.material.toneMapped=gt.getTransfer(M.colorSpace)!==At,(h!==M||f!==M.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ge(new jt(2,2),new on({name:"BackgroundMaterial",uniforms:dr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=gt.getTransfer(M.colorSpace)!==At,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,f=M.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,_){w.getRGB(Wl,gu(i)),n.buffers.color.setClear(Wl.r,Wl.g,Wl.b,_,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,_=1){a.set(w),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:x,addToRenderList:m,dispose:b}}function Mx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(y,S,L,A,P){let F=!1,R=h(A,L,S);s!==R&&(s=R,c(s.object)),F=d(y,A,L,P),F&&g(y,A,L,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(y,S,L,A),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,S,L){let A=L.wireframe===!0,P=n[y.id];P===void 0&&(P={},n[y.id]=P);let F=P[S.id];F===void 0&&(F={},P[S.id]=F);let R=F[A];return R===void 0&&(R=f(l()),F[A]=R),R}function f(y){let S=[],L=[],A=[];for(let P=0;P<t;P++)S[P]=0,L[P]=0,A[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:L,attributeDivisors:A,object:y,attributes:{},index:null}}function d(y,S,L,A){let P=s.attributes,F=S.attributes,R=0,N=L.getAttributes();for(let D in N)if(N[D].location>=0){let H=P[D],Z=F[D];if(Z===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),H===void 0||H.attribute!==Z||Z&&H.data!==Z.data)return!0;R++}return s.attributesNum!==R||s.index!==A}function g(y,S,L,A){let P={},F=S.attributes,R=0,N=L.getAttributes();for(let D in N)if(N[D].location>=0){let H=F[D];H===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(H=y.instanceColor));let Z={};Z.attribute=H,H&&H.data&&(Z.data=H.data),P[D]=Z,R++}s.attributes=P,s.attributesNum=R,s.index=A}function x(){let y=s.newAttributes;for(let S=0,L=y.length;S<L;S++)y[S]=0}function m(y){p(y,0)}function p(y,S){let L=s.newAttributes,A=s.enabledAttributes,P=s.attributeDivisors;L[y]=1,A[y]===0&&(i.enableVertexAttribArray(y),A[y]=1),P[y]!==S&&(i.vertexAttribDivisor(y,S),P[y]=S)}function b(){let y=s.newAttributes,S=s.enabledAttributes;for(let L=0,A=S.length;L<A;L++)S[L]!==y[L]&&(i.disableVertexAttribArray(L),S[L]=0)}function w(y,S,L,A,P,F,R){R===!0?i.vertexAttribIPointer(y,S,L,P,F):i.vertexAttribPointer(y,S,L,A,P,F)}function _(y,S,L,A){x();let P=A.attributes,F=L.getAttributes(),R=S.defaultAttributeValues;for(let N in F){let D=F[N];if(D.location>=0){let k=P[N];if(k===void 0&&(N==="instanceMatrix"&&y.instanceMatrix&&(k=y.instanceMatrix),N==="instanceColor"&&y.instanceColor&&(k=y.instanceColor)),k!==void 0){let H=k.normalized,Z=k.itemSize,W=e.get(k);if(W===void 0)continue;let ee=W.buffer,ge=W.type,fe=W.bytesPerElement,$=ge===i.INT||ge===i.UNSIGNED_INT||k.gpuType===ll;if(k.isInterleavedBufferAttribute){let re=k.data,ie=re.stride,me=k.offset;if(re.isInstancedInterleavedBuffer){for(let he=0;he<D.locationSize;he++)p(D.location+he,re.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let he=0;he<D.locationSize;he++)m(D.location+he);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let he=0;he<D.locationSize;he++)w(D.location+he,Z/D.locationSize,ge,H,ie*fe,(me+Z/D.locationSize*he)*fe,$)}else{if(k.isInstancedBufferAttribute){for(let re=0;re<D.locationSize;re++)p(D.location+re,k.meshPerAttribute);y.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let re=0;re<D.locationSize;re++)m(D.location+re);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let re=0;re<D.locationSize;re++)w(D.location+re,Z/D.locationSize,ge,H,Z*fe,Z/D.locationSize*re*fe,$)}}else if(R!==void 0){let H=R[N];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(D.location,H);break;case 3:i.vertexAttrib3fv(D.location,H);break;case 4:i.vertexAttrib4fv(D.location,H);break;default:i.vertexAttrib1fv(D.location,H)}}}}b()}function M(){I();for(let y in n){let S=n[y];for(let L in S){let A=S[L];for(let P in A)u(A[P].object),delete A[P];delete S[L]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let S=n[y.id];for(let L in S){let A=S[L];for(let P in A)u(A[P].object),delete A[P];delete S[L]}delete n[y.id]}function E(y){for(let S in n){let L=n[S];if(L[y.id]===void 0)continue;let A=L[y.id];for(let P in A)u(A[P].object),delete A[P];delete L[y.id]}}function I(){v(),o=!0,s!==r&&(s=r,c(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:v,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function bx(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Sx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==Mn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let I=E===ls&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Zn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Dn&&!I)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:M,maxSamples:T}}function wx(i){let e=this,t=null,n=0,r=!1,s=!1,o=new ii,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let b=s?0:n,w=b*4,_=p.clippingState||null;l.value=_,_=u(g,f,w,d);for(let M=0;M!==w;++M)_[M]=t[M];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,_=d;w!==x;++w,_+=4)o.copy(h[w]).applyMatrix4(b,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Tx(i){let e=new WeakMap;function t(o,a){return a===sl?o.mapping=hr:a===ol&&(o.mapping=fr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===sl||a===ol)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ia(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var fs=4,Gf=[.125,.215,.35,.446,.526,.582],xr=20,Mu=new ur,Hf=new we,bu=null,Su=0,wu=0,Tu=!1,gr=(1+Math.sqrt(5))/2,hs=1/gr,Wf=[new B(-gr,hs,0),new B(gr,hs,0),new B(-hs,0,gr),new B(hs,0,gr),new B(0,gr,-hs),new B(0,gr,hs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Ax=new B,Yl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Ax}=s;bu=this._renderer.getRenderTarget(),Su=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bu,Su,wu),this._renderer.xr.enabled=Tu,e.scissorTest=!1,Xl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bu=this._renderer.getRenderTarget(),Su=this._renderer.getActiveCubeFace(),wu=this._renderer.getActiveMipmapLevel(),Tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:ls,format:Mn,colorSpace:rr,depthBuffer:!1},r=Xf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xf(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ex(s)),this._blurMaterial=Cx(s,e,t)}return r}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,Mu)}_sceneToCubeUV(e,t,n,r,s){let l=new $t(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Hf),h.toneMapping=Si,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let x=new vt({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),m=new Ge(new si,x),p=!1,b=e.background;b?b.isColor&&(x.color.copy(b),e.background=null,p=!0):(x.color.copy(Hf),p=!0);for(let w=0;w<6;w++){let _=w%3;_===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[w],s.y,s.z)):_===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[w]));let M=this._cubeSize;Xl(r,_*M,w>2?M:0,M,M),h.setRenderTarget(r),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===hr||e.mapping===fr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Xl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Mu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Wf[(r-s-1)%Wf.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ge(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*xr-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):xr;m>xr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xr}`);let p=[],b=0;for(let E=0;E<xr;++E){let I=E/x,v=Math.exp(-I*I/2);p.push(v),E===0?b+=v:E<m&&(b+=2*v)}for(let E=0;E<p.length;E++)p[E]=p[E]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let _=this._sizeLods[r],M=3*_*(r>w-fs?r-w+fs:0),T=4*(this._cubeSize-_);Xl(t,M,T,3*_,2*_),l.setRenderTarget(t),l.render(h,Mu)}};function Ex(i){let e=[],t=[],n=[],r=i,s=i-fs+1+Gf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-fs?l=Gf[o-i+fs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*d),w=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){let E=T%3*2/3-1,I=T>2?0:-1,v=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];b.set(v,x*g*T),w.set(f,m*g*T);let y=[T,T,T,T,T,T];_.set(y,p*g*T)}let M=new nt;M.setAttribute("position",new ft(b,x)),M.setAttribute("uv",new ft(w,m)),M.setAttribute("faceIndex",new ft(_,p)),e.push(M),r>fs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xf(i,e,t){let n=new Cn(i,e,t);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Cx(i,e,t){let n=new Float32Array(xr),r=new B(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function qf(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fu(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Yf(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Fu(){return`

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
	`}function Rx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===sl||l===ol,u=l===hr||l===fr;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Yl(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new Yl(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ix(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Yr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Px(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let w=0,_=b.length;w<_;w+=3){let M=b[w+0],T=b[w+1],E=b[w+2];f.push(M,T,T,E,E,M)}}else if(g!==void 0){let b=g.array;x=g.version;for(let w=0,_=b.length/3-1;w<_;w+=3){let M=w+0,T=w+1,E=w+2;f.push(M,T,T,E,E,M)}}else return;let m=new(mu(f)?Hs:Gs)(f,1);m.version=x;let p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Lx(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*x[b];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Dx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Ux(i,e,t){let n=new WeakMap,r=new ht;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let v=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let _=a.attributes.position.count*w,M=1;_>e.maxTextureSize&&(M=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*M*4*h),E=new Vs(T,_,M,h);E.type=Dn,E.needsUpdate=!0;let I=w*4;for(let y=0;y<h;y++){let S=m[y],L=p[y],A=b[y],P=_*M*4*y;for(let F=0;F<S.count;F++){let R=F*I;d===!0&&(r.fromBufferAttribute(S,F),T[P+R+0]=r.x,T[P+R+1]=r.y,T[P+R+2]=r.z,T[P+R+3]=0),g===!0&&(r.fromBufferAttribute(L,F),T[P+R+4]=r.x,T[P+R+5]=r.y,T[P+R+6]=r.z,T[P+R+7]=0),x===!0&&(r.fromBufferAttribute(A,F),T[P+R+8]=r.x,T[P+R+9]=r.y,T[P+R+10]=r.z,T[P+R+11]=A.itemSize===4?r.w:1)}}f={count:h,texture:E,size:new Re(_,M)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Fx(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var fd=new Kt,Zf=new js(1,1),dd=new Vs,pd=new Ca,md=new Xs,Jf=[],$f=[],Kf=new Float32Array(16),jf=new Float32Array(9),Qf=new Float32Array(4);function ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Jf[r];if(s===void 0&&(s=new Float32Array(r),Jf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Jl(i,e){let t=$f[e];t===void 0&&(t=new Int32Array(e),$f[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Qf.set(n),i.uniformMatrix2fv(this.addr,!1,Qf),Gt(t,n)}}function Vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;jf.set(n),i.uniformMatrix3fv(this.addr,!1,jf),Gt(t,n)}}function Gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Kf.set(n),i.uniformMatrix4fv(this.addr,!1,Kf),Gt(t,n)}}function Hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function Yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function Kx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Zf.compareFunction=fu,s=Zf):s=fd,t.setTexture2D(e||s,r)}function jx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||pd,r)}function Qx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||md,r)}function ev(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||dd,r)}function tv(i){switch(i){case 5126:return Nx;case 35664:return zx;case 35665:return Bx;case 35666:return Ox;case 35674:return kx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Hx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Zx;case 36295:return Jx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return ev}}function nv(i,e){i.uniform1fv(this.addr,e)}function iv(i,e){let t=ps(e,this.size,2);i.uniform2fv(this.addr,t)}function rv(i,e){let t=ps(e,this.size,3);i.uniform3fv(this.addr,t)}function sv(i,e){let t=ps(e,this.size,4);i.uniform4fv(this.addr,t)}function ov(i,e){let t=ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function av(i,e){let t=ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function lv(i,e){let t=ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cv(i,e){i.uniform1iv(this.addr,e)}function uv(i,e){i.uniform2iv(this.addr,e)}function hv(i,e){i.uniform3iv(this.addr,e)}function fv(i,e){i.uniform4iv(this.addr,e)}function dv(i,e){i.uniform1uiv(this.addr,e)}function pv(i,e){i.uniform2uiv(this.addr,e)}function mv(i,e){i.uniform3uiv(this.addr,e)}function gv(i,e){i.uniform4uiv(this.addr,e)}function xv(i,e,t){let n=this.cache,r=e.length,s=Jl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||fd,s[o])}function vv(i,e,t){let n=this.cache,r=e.length,s=Jl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||pd,s[o])}function yv(i,e,t){let n=this.cache,r=e.length,s=Jl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||md,s[o])}function _v(i,e,t){let n=this.cache,r=e.length,s=Jl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||dd,s[o])}function Mv(i){switch(i){case 5126:return nv;case 35664:return iv;case 35665:return rv;case 35666:return sv;case 35674:return ov;case 35675:return av;case 35676:return lv;case 5124:case 35670:return cv;case 35667:case 35671:return uv;case 35668:case 35672:return hv;case 35669:case 35673:return fv;case 5125:return dv;case 36294:return pv;case 36295:return mv;case 36296:return gv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return vv;case 35680:case 36300:case 36308:case 36293:return yv;case 36289:case 36303:case 36311:case 36292:return _v}}var Eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tv(t.type)}},Cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mv(t.type)}},Ru=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Au=/(\w+)(\])?(\[|\.)?/g;function ed(i,e){i.seq.push(e),i.map[e.id]=e}function bv(i,e,t){let n=i.name,r=n.length;for(Au.lastIndex=0;;){let s=Au.exec(n),o=Au.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ed(t,c===void 0?new Eu(a,i,e):new Cu(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Ru(a),ed(t,h)),t=h}}}var ds=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);bv(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function td(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Sv=37297,wv=0;function Tv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var nd=new tt;function Av(i){gt._getMatrix(nd,gt.workingColorSpace,i);let e=`mat3( ${nd.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Os:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function id(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Tv(i.getShaderSource(e),a)}else return s}function Ev(i,e){let t=Av(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Cv(i,e){let t;switch(e){case df:t="Linear";break;case pf:t="Reinhard";break;case mf:t="Cineon";break;case gf:t="ACESFilmic";break;case vf:t="AgX";break;case yf:t="Neutral";break;case xf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ql=new B;function Rv(){gt.getLuminanceCoefficients(ql);let i=ql.x.toFixed(4),e=ql.y.toFixed(4),t=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Iv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function Pv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ro(i){return i!==""}function rd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Iu(i){return i.replace(Dv,Fv)}var Uv=new Map;function Fv(i,e){let t=it[e];if(t===void 0){let n=Uv.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Iu(t)}var Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(i){return i.replace(Nv,zv)}function zv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ad(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Bv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ka?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ov(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hr:case fr:e="ENVMAP_TYPE_CUBE";break;case So:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fr:e="ENVMAP_MODE_REFRACTION";break}return e}function Vv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bo:e="ENVMAP_BLENDING_MULTIPLY";break;case hf:e="ENVMAP_BLENDING_MIX";break;case ff:e="ENVMAP_BLENDING_ADD";break}return e}function Gv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Bv(t),c=Ov(t),u=kv(t),h=Vv(t),f=Gv(t),d=Iv(t),g=Pv(s),x=r.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ro).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ro).join(`
`),p.length>0&&(p+=`
`)):(m=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),p=[ad(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?it.tonemapping_pars_fragment:"",t.toneMapping!==Si?Cv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Ev("linearToOutputTexel",t.outputColorSpace),Rv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ro).join(`
`)),o=Iu(o),o=rd(o,t),o=sd(o,t),a=Iu(a),a=rd(a,t),a=sd(a,t),o=od(o),a=od(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=b+m+o,_=b+p+a,M=td(r,r.VERTEX_SHADER,w),T=td(r,r.FRAGMENT_SHADER,_);r.attachShader(x,M),r.attachShader(x,T),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(S){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",A=r.getShaderInfoLog(M)||"",P=r.getShaderInfoLog(T)||"",F=L.trim(),R=A.trim(),N=P.trim(),D=!0,k=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,M,T);else{let H=id(r,M,"vertex"),Z=id(r,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+F+`
`+H+`
`+Z)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(R===""||N==="")&&(k=!1);k&&(S.diagnostics={runnable:D,programLog:F,vertexShader:{log:R,prefix:m},fragmentShader:{log:N,prefix:p}})}r.deleteShader(M),r.deleteShader(T),I=new ds(r,x),v=Lv(r,x)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,Sv)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=T,this}var Wv=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Lu(e),t.set(e,n)),n}},Lu=class{constructor(e){this.id=Wv++,this.code=e,this.usedTimes=0}};function Xv(i,e,t,n,r,s,o){let a=new Jr,l=new Pu,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,y,S,L,A){let P=L.fog,F=A.geometry,R=v.isMeshStandardMaterial?L.environment:null,N=(v.isMeshStandardMaterial?t:e).get(v.envMap||R),D=N&&N.mapping===So?N.image.height:null,k=g[v.type];v.precision!==null&&(d=r.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let H=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Z=H!==void 0?H.length:0,W=0;F.morphAttributes.position!==void 0&&(W=1),F.morphAttributes.normal!==void 0&&(W=2),F.morphAttributes.color!==void 0&&(W=3);let ee,ge,fe,$;if(k){let Je=ci[k];ee=Je.vertexShader,ge=Je.fragmentShader}else ee=v.vertexShader,ge=v.fragmentShader,l.update(v),fe=l.getVertexShaderID(v),$=l.getFragmentShaderID(v);let re=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),me=A.isInstancedMesh===!0,he=A.isBatchedMesh===!0,oe=!!v.map,ke=!!v.matcap,O=!!N,et=!!v.aoMap,Q=!!v.lightMap,de=!!v.bumpMap,se=!!v.normalMap,Ue=!!v.displacementMap,le=!!v.emissiveMap,Me=!!v.metalnessMap,He=!!v.roughnessMap,Ie=v.anisotropy>0,z=v.clearcoat>0,C=v.dispersion>0,X=v.iridescence>0,Y=v.sheen>0,ae=v.transmission>0,j=Ie&&!!v.anisotropyMap,ue=z&&!!v.clearcoatMap,xe=z&&!!v.clearcoatNormalMap,Le=z&&!!v.clearcoatRoughnessMap,Fe=X&&!!v.iridescenceMap,G=X&&!!v.iridescenceThicknessMap,pe=Y&&!!v.sheenColorMap,Te=Y&&!!v.sheenRoughnessMap,Ce=!!v.specularMap,Se=!!v.specularColorMap,Ve=!!v.specularIntensityMap,V=ae&&!!v.transmissionMap,ve=ae&&!!v.thicknessMap,Ae=!!v.gradientMap,Be=!!v.alphaMap,_e=v.alphaTest>0,ce=!!v.alphaHash,Ne=!!v.extensions,Xe=Si;v.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Xe=i.toneMapping);let yt={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:ee,fragmentShader:ge,defines:v.defines,customVertexShaderID:fe,customFragmentShaderID:$,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:he,batchingColor:he&&A._colorsTexture!==null,instancing:me,instancingColor:me&&A.instanceColor!==null,instancingMorph:me&&A.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:rr,alphaToCoverage:!!v.alphaToCoverage,map:oe,matcap:ke,envMap:O,envMapMode:O&&N.mapping,envMapCubeUVHeight:D,aoMap:et,lightMap:Q,bumpMap:de,normalMap:se,displacementMap:f&&Ue,emissiveMap:le,normalMapObjectSpace:se&&v.normalMapType===wf,normalMapTangentSpace:se&&v.normalMapType===Hl,metalnessMap:Me,roughnessMap:He,anisotropy:Ie,anisotropyMap:j,clearcoat:z,clearcoatMap:ue,clearcoatNormalMap:xe,clearcoatRoughnessMap:Le,dispersion:C,iridescence:X,iridescenceMap:Fe,iridescenceThicknessMap:G,sheen:Y,sheenColorMap:pe,sheenRoughnessMap:Te,specularMap:Ce,specularColorMap:Se,specularIntensityMap:Ve,transmission:ae,transmissionMap:V,thicknessMap:ve,gradientMap:Ae,opaque:v.transparent===!1&&v.blending===nr&&v.alphaToCoverage===!1,alphaMap:Be,alphaTest:_e,alphaHash:ce,combine:v.combine,mapUv:oe&&x(v.map.channel),aoMapUv:et&&x(v.aoMap.channel),lightMapUv:Q&&x(v.lightMap.channel),bumpMapUv:de&&x(v.bumpMap.channel),normalMapUv:se&&x(v.normalMap.channel),displacementMapUv:Ue&&x(v.displacementMap.channel),emissiveMapUv:le&&x(v.emissiveMap.channel),metalnessMapUv:Me&&x(v.metalnessMap.channel),roughnessMapUv:He&&x(v.roughnessMap.channel),anisotropyMapUv:j&&x(v.anisotropyMap.channel),clearcoatMapUv:ue&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:xe&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Le&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:G&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:Te&&x(v.sheenRoughnessMap.channel),specularMapUv:Ce&&x(v.specularMap.channel),specularColorMapUv:Se&&x(v.specularColorMap.channel),specularIntensityMapUv:Ve&&x(v.specularIntensityMap.channel),transmissionMapUv:V&&x(v.transmissionMap.channel),thicknessMapUv:ve&&x(v.thicknessMap.channel),alphaMapUv:Be&&x(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(se||Ie),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!F.attributes.uv&&(oe||Be),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:A.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:W,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:oe&&v.map.isVideoTexture===!0&&gt.getTransfer(v.map.colorSpace)===At,decodeVideoTextureEmissive:le&&v.emissiveMap.isVideoTexture===!0&&gt.getTransfer(v.emissiveMap.colorSpace)===At,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===dt,flipSided:v.side===Qt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ne&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&v.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return yt.vertexUv1s=c.has(1),yt.vertexUv2s=c.has(2),yt.vertexUv3s=c.has(3),c.clear(),yt}function p(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let S in v.defines)y.push(S),y.push(v.defines[S]);return v.isRawShaderMaterial===!1&&(b(y,v),w(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function b(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function w(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let y=g[v.type],S;if(y){let L=ci[y];S=Ff.clone(L.uniforms)}else S=v.uniforms;return S}function M(v,y){let S;for(let L=0,A=u.length;L<A;L++){let P=u[L];if(P.cacheKey===y){S=P,++S.usedTimes;break}}return S===void 0&&(S=new Hv(i,y,v,s),u.push(S)),S}function T(v){if(--v.usedTimes===0){let y=u.indexOf(v);u[y]=u[u.length-1],u.pop(),v.destroy()}}function E(v){l.remove(v)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:M,releaseProgram:T,releaseShaderCache:E,programs:u,dispose:I}}function qv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Yv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ld(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||Yv),n.length>1&&n.sort(f||ld),r.length>1&&r.sort(f||ld)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Zv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new cd,i.set(n,[o])):r>=s.length?(o=new cd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Jv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new we};break;case"SpotLight":t={position:new B,direction:new B,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function $v(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Kv=0;function jv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Qv(i){let e=new Jv,t=$v(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let r=new B,s=new Ke,o=new Ke;function a(c){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,b=0,w=0,_=0,M=0,T=0,E=0;c.sort(jv);for(let v=0,y=c.length;v<y;v++){let S=c[v],L=S.color,A=S.intensity,P=S.distance,F=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=L.r*A,h+=L.g*A,f+=L.b*A;else if(S.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(S.sh.coefficients[R],A);E++}else if(S.isDirectionalLight){let R=e.get(S);if(R.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let N=S.shadow,D=t.get(S);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,n.directionalShadow[d]=D,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=S.shadow.matrix,b++}n.directional[d]=R,d++}else if(S.isSpotLight){let R=e.get(S);R.position.setFromMatrixPosition(S.matrixWorld),R.color.copy(L).multiplyScalar(A),R.distance=P,R.coneCos=Math.cos(S.angle),R.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),R.decay=S.decay,n.spot[x]=R;let N=S.shadow;if(S.map&&(n.spotLightMap[M]=S.map,M++,N.updateMatrices(S),S.castShadow&&T++),n.spotLightMatrix[x]=N.matrix,S.castShadow){let D=t.get(S);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,n.spotShadow[x]=D,n.spotShadowMap[x]=F,_++}x++}else if(S.isRectAreaLight){let R=e.get(S);R.color.copy(L).multiplyScalar(A),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=R,m++}else if(S.isPointLight){let R=e.get(S);if(R.color.copy(S.color).multiplyScalar(S.intensity),R.distance=S.distance,R.decay=S.decay,S.castShadow){let N=S.shadow,D=t.get(S);D.shadowIntensity=N.intensity,D.shadowBias=N.bias,D.shadowNormalBias=N.normalBias,D.shadowRadius=N.radius,D.shadowMapSize=N.mapSize,D.shadowCameraNear=N.camera.near,D.shadowCameraFar=N.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=S.shadow.matrix,w++}n.point[g]=R,g++}else if(S.isHemisphereLight){let R=e.get(S);R.skyColor.copy(S.color).multiplyScalar(A),R.groundColor.copy(S.groundColor).multiplyScalar(A),n.hemi[p]=R,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==w||I.numSpotShadows!==_||I.numSpotMaps!==M||I.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=_+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=w,I.numSpotShadows=_,I.numSpotMaps=M,I.numLightProbes=E,n.version=Kv++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let w=c[p];if(w.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),h++}else if(w.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(w.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function ud(i){let e=new Qv(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function ey(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new ud(i),e.set(r,[a])):s>=o.length?(a=new ud(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ny=`uniform sampler2D shadow_pass;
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
}`;function iy(i,e,t){let n=new es,r=new Re,s=new Re,o=new ht,a=new Oa({depthPacking:Sf}),l=new ka,c={},u=t.maxTextureSize,h={[_i]:Qt,[Qt]:_i,[dt]:dt},f=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:ty,fragmentShader:ny}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new nt;g.setAttribute("position",new ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ge(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tu;let p=this.type;this.render=function(T,E,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),L=i.state;L.setBlending(bi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let A=p!==oi&&this.type===oi,P=p===oi&&this.type!==oi;for(let F=0,R=T.length;F<R;F++){let N=T[F],D=N.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let k=D.getFrameExtents();if(r.multiply(k),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,D.mapSize.y=s.y)),D.map===null||A===!0||P===!0){let Z=this.type!==oi?{minFilter:fn,magFilter:fn}:{};D.map!==null&&D.map.dispose(),D.map=new Cn(r.x,r.y,Z),D.map.texture.name=N.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let H=D.getViewportCount();for(let Z=0;Z<H;Z++){let W=D.getViewport(Z);o.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),L.viewport(o),D.updateMatrices(N,Z),n=D.getFrustum(),_(E,I,D.camera,N,this.type)}D.isPointLightShadow!==!0&&this.type===oi&&b(D,I),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,y,S)};function b(T,E){let I=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Cn(r.x,r.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,I,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,I,d,x,null)}function w(T,E,I,v){let y=null,S=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(S!==void 0)y=S;else if(y=I.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=y.uuid,A=E.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let F=P[A];F===void 0&&(F=y.clone(),P[A]=F,E.addEventListener("dispose",M)),y=F}if(y.visible=E.visible,y.wireframe=E.wireframe,v===oi?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:h[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=i.properties.get(y);L.light=I}return y}function _(T,E,I,v,y){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===oi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let A=e.update(T),P=T.material;if(Array.isArray(P)){let F=A.groups;for(let R=0,N=F.length;R<N;R++){let D=F[R],k=P[D.materialIndex];if(k&&k.visible){let H=w(T,k,v,y);T.onBeforeShadow(i,T,E,I,A,H,D),i.renderBufferDirect(I,null,A,H,T,D),T.onAfterShadow(i,T,E,I,A,H,D)}}}else if(P.visible){let F=w(T,P,v,y);T.onBeforeShadow(i,T,E,I,A,F,null),i.renderBufferDirect(I,null,A,F,T,null),T.onAfterShadow(i,T,E,I,A,F,null)}}let L=T.children;for(let A=0,P=L.length;A<P;A++)_(L[A],E,I,v,y)}function M(T){T.target.removeEventListener("dispose",M);for(let I in c){let v=c[I],y=T.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var ry={[ja]:Qa,[el]:il,[tl]:rl,[ir]:nl,[Qa]:ja,[il]:el,[rl]:tl,[nl]:ir};function sy(i,e){function t(){let V=!1,ve=new ht,Ae=null,Be=new ht(0,0,0,0);return{setMask:function(_e){Ae!==_e&&!V&&(i.colorMask(_e,_e,_e,_e),Ae=_e)},setLocked:function(_e){V=_e},setClear:function(_e,ce,Ne,Xe,yt){yt===!0&&(_e*=Xe,ce*=Xe,Ne*=Xe),ve.set(_e,ce,Ne,Xe),Be.equals(ve)===!1&&(i.clearColor(_e,ce,Ne,Xe),Be.copy(ve))},reset:function(){V=!1,Ae=null,Be.set(-1,0,0,0)}}}function n(){let V=!1,ve=!1,Ae=null,Be=null,_e=null;return{setReversed:function(ce){if(ve!==ce){let Ne=e.get("EXT_clip_control");ce?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ve=ce;let Xe=_e;_e=null,this.setClear(Xe)}},getReversed:function(){return ve},setTest:function(ce){ce?re(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(ce){Ae!==ce&&!V&&(i.depthMask(ce),Ae=ce)},setFunc:function(ce){if(ve&&(ce=ry[ce]),Be!==ce){switch(ce){case ja:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case nl:i.depthFunc(i.GEQUAL);break;case il:i.depthFunc(i.GREATER);break;case rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Be=ce}},setLocked:function(ce){V=ce},setClear:function(ce){_e!==ce&&(ve&&(ce=1-ce),i.clearDepth(ce),_e=ce)},reset:function(){V=!1,Ae=null,Be=null,_e=null,ve=!1}}}function r(){let V=!1,ve=null,Ae=null,Be=null,_e=null,ce=null,Ne=null,Xe=null,yt=null;return{setTest:function(Je){V||(Je?re(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(Je){ve!==Je&&!V&&(i.stencilMask(Je),ve=Je)},setFunc:function(Je,An,mn){(Ae!==Je||Be!==An||_e!==mn)&&(i.stencilFunc(Je,An,mn),Ae=Je,Be=An,_e=mn)},setOp:function(Je,An,mn){(ce!==Je||Ne!==An||Xe!==mn)&&(i.stencilOp(Je,An,mn),ce=Je,Ne=An,Xe=mn)},setLocked:function(Je){V=Je},setClear:function(Je){yt!==Je&&(i.clearStencil(Je),yt=Je)},reset:function(){V=!1,ve=null,Ae=null,Be=null,_e=null,ce=null,Ne=null,Xe=null,yt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,w=null,_=null,M=null,T=null,E=new we(0,0,0),I=0,v=!1,y=null,S=null,L=null,A=null,P=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,N=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(D)[1]),R=N>=1):D.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),R=N>=2);let k=null,H={},Z=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),ee=new ht().fromArray(Z),ge=new ht().fromArray(W);function fe(V,ve,Ae,Be){let _e=new Uint8Array(4),ce=i.createTexture();i.bindTexture(V,ce),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<Ae;Ne++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Be,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ve+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ce}let $={};$[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(ir),de(!1),se(eu),re(i.CULL_FACE),et(bi);function re(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function ie(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function me(V,ve){return h[V]!==ve?(i.bindFramebuffer(V,ve),h[V]=ve,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ve),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function he(V,ve){let Ae=d,Be=!1;if(V){Ae=f.get(ve),Ae===void 0&&(Ae=[],f.set(ve,Ae));let _e=V.textures;if(Ae.length!==_e.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,Ne=_e.length;ce<Ne;ce++)Ae[ce]=i.COLOR_ATTACHMENT0+ce;Ae.length=_e.length,Be=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Be=!0);Be&&i.drawBuffers(Ae)}function oe(V){return g!==V?(i.useProgram(V),g=V,!0):!1}let ke={[Ui]:i.FUNC_ADD,[Yh]:i.FUNC_SUBTRACT,[Zh]:i.FUNC_REVERSE_SUBTRACT};ke[Jh]=i.MIN,ke[$h]=i.MAX;let O={[Kh]:i.ZERO,[jh]:i.ONE,[Qh]:i.SRC_COLOR,[Ma]:i.SRC_ALPHA,[of]:i.SRC_ALPHA_SATURATE,[rf]:i.DST_COLOR,[tf]:i.DST_ALPHA,[ef]:i.ONE_MINUS_SRC_COLOR,[ba]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[nf]:i.ONE_MINUS_DST_ALPHA,[af]:i.CONSTANT_COLOR,[lf]:i.ONE_MINUS_CONSTANT_COLOR,[cf]:i.CONSTANT_ALPHA,[uf]:i.ONE_MINUS_CONSTANT_ALPHA};function et(V,ve,Ae,Be,_e,ce,Ne,Xe,yt,Je){if(V===bi){x===!0&&(ie(i.BLEND),x=!1);return}if(x===!1&&(re(i.BLEND),x=!0),V!==qh){if(V!==m||Je!==v){if((p!==Ui||_!==Ui)&&(i.blendEquation(i.FUNC_ADD),p=Ui,_=Ui),Je)switch(V){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFunc(i.ONE,i.ONE);break;case nu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case iu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,w=null,M=null,T=null,E.set(0,0,0),I=0,m=V,v=Je}return}_e=_e||ve,ce=ce||Ae,Ne=Ne||Be,(ve!==p||_e!==_)&&(i.blendEquationSeparate(ke[ve],ke[_e]),p=ve,_=_e),(Ae!==b||Be!==w||ce!==M||Ne!==T)&&(i.blendFuncSeparate(O[Ae],O[Be],O[ce],O[Ne]),b=Ae,w=Be,M=ce,T=Ne),(Xe.equals(E)===!1||yt!==I)&&(i.blendColor(Xe.r,Xe.g,Xe.b,yt),E.copy(Xe),I=yt),m=V,v=!1}function Q(V,ve){V.side===dt?ie(i.CULL_FACE):re(i.CULL_FACE);let Ae=V.side===Qt;ve&&(Ae=!Ae),de(Ae),V.blending===nr&&V.transparent===!1?et(bi):et(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let Be=V.stencilWrite;a.setTest(Be),Be&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),le(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(V){y!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),y=V)}function se(V){V!==Wh?(re(i.CULL_FACE),V!==S&&(V===eu?i.cullFace(i.BACK):V===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),S=V}function Ue(V){V!==L&&(R&&i.lineWidth(V),L=V)}function le(V,ve,Ae){V?(re(i.POLYGON_OFFSET_FILL),(A!==ve||P!==Ae)&&(i.polygonOffset(ve,Ae),A=ve,P=Ae)):ie(i.POLYGON_OFFSET_FILL)}function Me(V){V?re(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function He(V){V===void 0&&(V=i.TEXTURE0+F-1),k!==V&&(i.activeTexture(V),k=V)}function Ie(V,ve,Ae){Ae===void 0&&(k===null?Ae=i.TEXTURE0+F-1:Ae=k);let Be=H[Ae];Be===void 0&&(Be={type:void 0,texture:void 0},H[Ae]=Be),(Be.type!==V||Be.texture!==ve)&&(k!==Ae&&(i.activeTexture(Ae),k=Ae),i.bindTexture(V,ve||$[V]),Be.type=V,Be.texture=ve)}function z(){let V=H[k];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ae(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xe(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Le(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Fe(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(V){ee.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),ee.copy(V))}function Te(V){ge.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ge.copy(V))}function Ce(V,ve){let Ae=c.get(ve);Ae===void 0&&(Ae=new WeakMap,c.set(ve,Ae));let Be=Ae.get(V);Be===void 0&&(Be=i.getUniformBlockIndex(ve,V.name),Ae.set(V,Be))}function Se(V,ve){let Be=c.get(ve).get(V);l.get(ve)!==Be&&(i.uniformBlockBinding(ve,Be,V.__bindingPointIndex),l.set(ve,Be))}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},k=null,H={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,w=null,_=null,M=null,T=null,E=new we(0,0,0),I=0,v=!1,y=null,S=null,L=null,A=null,P=null,ee.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:re,disable:ie,bindFramebuffer:me,drawBuffers:he,useProgram:oe,setBlending:et,setMaterial:Q,setFlipSided:de,setCullFace:se,setLineWidth:Ue,setPolygonOffset:le,setScissorTest:Me,activeTexture:He,bindTexture:Ie,unbindTexture:z,compressedTexImage2D:C,compressedTexImage3D:X,texImage2D:Fe,texImage3D:G,updateUBOMapping:Ce,uniformBlockBinding:Se,texStorage2D:xe,texStorage3D:Le,texSubImage2D:Y,texSubImage3D:ae,compressedTexSubImage2D:j,compressedTexSubImage3D:ue,scissor:pe,viewport:Te,reset:Ve}}function oy(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,C){return d?new OffscreenCanvas(z,C):qr("canvas")}function x(z,C,X){let Y=1,ae=Ie(z);if((ae.width>X||ae.height>X)&&(Y=X/Math.max(ae.width,ae.height)),Y<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let j=Math.floor(Y*ae.width),ue=Math.floor(Y*ae.height);h===void 0&&(h=g(j,ue));let xe=C?g(j,ue):h;return xe.width=j,xe.height=ue,xe.getContext("2d").drawImage(z,0,0,j,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+j+"x"+ue+")."),xe}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),z;return z}function m(z){return z.generateMipmaps}function p(z){i.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(z,C,X,Y,ae=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let j=C;if(C===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8)),C===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),C===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8)),C===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),C===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),C===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),C===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),C===i.RGBA){let ue=ae?Os:gt.getTransfer(Y);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=ue===At?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(z,C){let X;return z?C===null||C===Gi||C===cs?X=i.DEPTH24_STENCIL8:C===Dn?X=i.DEPTH32F_STENCIL8:C===as&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Gi||C===cs?X=i.DEPTH_COMPONENT24:C===Dn?X=i.DEPTH_COMPONENT32F:C===as&&(X=i.DEPTH_COMPONENT16),X}function M(z,C){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==fn&&z.minFilter!==Xn?Math.log2(Math.max(C.width,C.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?C.mipmaps.length:1}function T(z){let C=z.target;C.removeEventListener("dispose",T),I(C),C.isVideoTexture&&u.delete(C)}function E(z){let C=z.target;C.removeEventListener("dispose",E),y(C)}function I(z){let C=n.get(z);if(C.__webglInit===void 0)return;let X=z.source,Y=f.get(X);if(Y){let ae=Y[C.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&v(z),Object.keys(Y).length===0&&f.delete(X)}n.remove(z)}function v(z){let C=n.get(z);i.deleteTexture(C.__webglTexture);let X=z.source,Y=f.get(X);delete Y[C.__cacheKey],o.memory.textures--}function y(z){let C=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(C.__webglFramebuffer[Y]))for(let ae=0;ae<C.__webglFramebuffer[Y].length;ae++)i.deleteFramebuffer(C.__webglFramebuffer[Y][ae]);else i.deleteFramebuffer(C.__webglFramebuffer[Y]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Y])}else{if(Array.isArray(C.__webglFramebuffer))for(let Y=0;Y<C.__webglFramebuffer.length;Y++)i.deleteFramebuffer(C.__webglFramebuffer[Y]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Y=0;Y<C.__webglColorRenderbuffer.length;Y++)C.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Y]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let X=z.textures;for(let Y=0,ae=X.length;Y<ae;Y++){let j=n.get(X[Y]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(X[Y])}n.remove(z)}let S=0;function L(){S=0}function A(){let z=S;return z>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+r.maxTextures),S+=1,z}function P(z){let C=[];return C.push(z.wrapS),C.push(z.wrapT),C.push(z.wrapR||0),C.push(z.magFilter),C.push(z.minFilter),C.push(z.anisotropy),C.push(z.internalFormat),C.push(z.format),C.push(z.type),C.push(z.generateMipmaps),C.push(z.premultiplyAlpha),C.push(z.flipY),C.push(z.unpackAlignment),C.push(z.colorSpace),C.join()}function F(z,C){let X=n.get(z);if(z.isVideoTexture&&Me(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&X.__version!==z.version){let Y=z.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(X,z,C);return}}else z.isExternalTexture&&(X.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+C)}function R(z,C){let X=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&X.__version!==z.version){$(X,z,C);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+C)}function N(z,C){let X=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&X.__version!==z.version){$(X,z,C);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+C)}function D(z,C){let X=n.get(z);if(z.version>0&&X.__version!==z.version){re(X,z,C);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+C)}let k={[Hr]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Sa]:i.MIRRORED_REPEAT},H={[fn]:i.NEAREST,[Mf]:i.NEAREST_MIPMAP_NEAREST,[wo]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[al]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Z={[Tf]:i.NEVER,[Pf]:i.ALWAYS,[Af]:i.LESS,[fu]:i.LEQUAL,[Ef]:i.EQUAL,[If]:i.GEQUAL,[Cf]:i.GREATER,[Rf]:i.NOTEQUAL};function W(z,C){if(C.type===Dn&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Xn||C.magFilter===al||C.magFilter===wo||C.magFilter===li||C.minFilter===Xn||C.minFilter===al||C.minFilter===wo||C.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,k[C.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,k[C.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,k[C.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,H[C.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,H[C.minFilter]),C.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,Z[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===fn||C.minFilter!==wo&&C.minFilter!==li||C.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function ee(z,C){let X=!1;z.__webglInit===void 0&&(z.__webglInit=!0,C.addEventListener("dispose",T));let Y=C.source,ae=f.get(Y);ae===void 0&&(ae={},f.set(Y,ae));let j=P(C);if(j!==z.__cacheKey){ae[j]===void 0&&(ae[j]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ae[j].usedTimes++;let ue=ae[z.__cacheKey];ue!==void 0&&(ae[z.__cacheKey].usedTimes--,ue.usedTimes===0&&v(C)),z.__cacheKey=j,z.__webglTexture=ae[j].texture}return X}function ge(z,C,X){return Math.floor(Math.floor(z/X)/C)}function fe(z,C,X,Y){let j=z.updateRanges;if(j.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,X,Y,C.data);else{j.sort((G,pe)=>G.start-pe.start);let ue=0;for(let G=1;G<j.length;G++){let pe=j[ue],Te=j[G],Ce=pe.start+pe.count,Se=ge(Te.start,C.width,4),Ve=ge(pe.start,C.width,4);Te.start<=Ce+1&&Se===Ve&&ge(Te.start+Te.count-1,C.width,4)===Se?pe.count=Math.max(pe.count,Te.start+Te.count-pe.start):(++ue,j[ue]=Te)}j.length=ue+1;let xe=i.getParameter(i.UNPACK_ROW_LENGTH),Le=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let G=0,pe=j.length;G<pe;G++){let Te=j[G],Ce=Math.floor(Te.start/4),Se=Math.ceil(Te.count/4),Ve=Ce%C.width,V=Math.floor(Ce/C.width),ve=Se,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ve),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Ve,V,ve,Ae,X,Y,C.data)}z.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function $(z,C,X){let Y=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Y=i.TEXTURE_3D);let ae=ee(z,C),j=C.source;t.bindTexture(Y,z.__webglTexture,i.TEXTURE0+X);let ue=n.get(j);if(j.version!==ue.__version||ae===!0){t.activeTexture(i.TEXTURE0+X);let xe=gt.getPrimaries(gt.workingColorSpace),Le=C.colorSpace===bn?null:gt.getPrimaries(C.colorSpace),Fe=C.colorSpace===bn||xe===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let G=x(C.image,!1,r.maxTextureSize);G=He(C,G);let pe=s.convert(C.format,C.colorSpace),Te=s.convert(C.type),Ce=w(C.internalFormat,pe,Te,C.colorSpace,C.isVideoTexture);W(Y,C);let Se,Ve=C.mipmaps,V=C.isVideoTexture!==!0,ve=ue.__version===void 0||ae===!0,Ae=j.dataReady,Be=M(C,G);if(C.isDepthTexture)Ce=_(C.format===us,C.type),ve&&(V?t.texStorage2D(i.TEXTURE_2D,1,Ce,G.width,G.height):t.texImage2D(i.TEXTURE_2D,0,Ce,G.width,G.height,0,pe,Te,null));else if(C.isDataTexture)if(Ve.length>0){V&&ve&&t.texStorage2D(i.TEXTURE_2D,Be,Ce,Ve[0].width,Ve[0].height);for(let _e=0,ce=Ve.length;_e<ce;_e++)Se=Ve[_e],V?Ae&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Se.width,Se.height,pe,Te,Se.data):t.texImage2D(i.TEXTURE_2D,_e,Ce,Se.width,Se.height,0,pe,Te,Se.data);C.generateMipmaps=!1}else V?(ve&&t.texStorage2D(i.TEXTURE_2D,Be,Ce,G.width,G.height),Ae&&fe(C,G,pe,Te)):t.texImage2D(i.TEXTURE_2D,0,Ce,G.width,G.height,0,pe,Te,G.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){V&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,Ce,Ve[0].width,Ve[0].height,G.depth);for(let _e=0,ce=Ve.length;_e<ce;_e++)if(Se=Ve[_e],C.format!==Mn)if(pe!==null)if(V){if(Ae)if(C.layerUpdates.size>0){let Ne=_u(Se.width,Se.height,C.format,C.type);for(let Xe of C.layerUpdates){let yt=Se.data.subarray(Xe*Ne/Se.data.BYTES_PER_ELEMENT,(Xe+1)*Ne/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,Xe,Se.width,Se.height,1,pe,yt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Se.width,Se.height,G.depth,pe,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,Ce,Se.width,Se.height,G.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,Se.width,Se.height,G.depth,pe,Te,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,Ce,Se.width,Se.height,G.depth,0,pe,Te,Se.data)}else{V&&ve&&t.texStorage2D(i.TEXTURE_2D,Be,Ce,Ve[0].width,Ve[0].height);for(let _e=0,ce=Ve.length;_e<ce;_e++)Se=Ve[_e],C.format!==Mn?pe!==null?V?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,Se.width,Se.height,pe,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,Ce,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Ae&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,Se.width,Se.height,pe,Te,Se.data):t.texImage2D(i.TEXTURE_2D,_e,Ce,Se.width,Se.height,0,pe,Te,Se.data)}else if(C.isDataArrayTexture)if(V){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,Ce,G.width,G.height,G.depth),Ae)if(C.layerUpdates.size>0){let _e=_u(G.width,G.height,C.format,C.type);for(let ce of C.layerUpdates){let Ne=G.data.subarray(ce*_e/G.data.BYTES_PER_ELEMENT,(ce+1)*_e/G.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,G.width,G.height,1,pe,Te,Ne)}C.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,G.width,G.height,G.depth,pe,Te,G.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,G.width,G.height,G.depth,0,pe,Te,G.data);else if(C.isData3DTexture)V?(ve&&t.texStorage3D(i.TEXTURE_3D,Be,Ce,G.width,G.height,G.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,G.width,G.height,G.depth,pe,Te,G.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,G.width,G.height,G.depth,0,pe,Te,G.data);else if(C.isFramebufferTexture){if(ve)if(V)t.texStorage2D(i.TEXTURE_2D,Be,Ce,G.width,G.height);else{let _e=G.width,ce=G.height;for(let Ne=0;Ne<Be;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,Ce,_e,ce,0,pe,Te,null),_e>>=1,ce>>=1}}else if(Ve.length>0){if(V&&ve){let _e=Ie(Ve[0]);t.texStorage2D(i.TEXTURE_2D,Be,Ce,_e.width,_e.height)}for(let _e=0,ce=Ve.length;_e<ce;_e++)Se=Ve[_e],V?Ae&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,pe,Te,Se):t.texImage2D(i.TEXTURE_2D,_e,Ce,pe,Te,Se);C.generateMipmaps=!1}else if(V){if(ve){let _e=Ie(G);t.texStorage2D(i.TEXTURE_2D,Be,Ce,_e.width,_e.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Te,G)}else t.texImage2D(i.TEXTURE_2D,0,Ce,pe,Te,G);m(C)&&p(Y),ue.__version=j.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function re(z,C,X){if(C.image.length!==6)return;let Y=ee(z,C),ae=C.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+X);let j=n.get(ae);if(ae.version!==j.__version||Y===!0){t.activeTexture(i.TEXTURE0+X);let ue=gt.getPrimaries(gt.workingColorSpace),xe=C.colorSpace===bn?null:gt.getPrimaries(C.colorSpace),Le=C.colorSpace===bn||ue===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Fe=C.isCompressedTexture||C.image[0].isCompressedTexture,G=C.image[0]&&C.image[0].isDataTexture,pe=[];for(let ce=0;ce<6;ce++)!Fe&&!G?pe[ce]=x(C.image[ce],!0,r.maxCubemapSize):pe[ce]=G?C.image[ce].image:C.image[ce],pe[ce]=He(C,pe[ce]);let Te=pe[0],Ce=s.convert(C.format,C.colorSpace),Se=s.convert(C.type),Ve=w(C.internalFormat,Ce,Se,C.colorSpace),V=C.isVideoTexture!==!0,ve=j.__version===void 0||Y===!0,Ae=ae.dataReady,Be=M(C,Te);W(i.TEXTURE_CUBE_MAP,C);let _e;if(Fe){V&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,Ve,Te.width,Te.height);for(let ce=0;ce<6;ce++){_e=pe[ce].mipmaps;for(let Ne=0;Ne<_e.length;Ne++){let Xe=_e[Ne];C.format!==Mn?Ce!==null?V?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne,0,0,Xe.width,Xe.height,Ce,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne,Ve,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne,0,0,Xe.width,Xe.height,Ce,Se,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne,Ve,Xe.width,Xe.height,0,Ce,Se,Xe.data)}}}else{if(_e=C.mipmaps,V&&ve){_e.length>0&&Be++;let ce=Ie(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,Ve,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(G){V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,pe[ce].width,pe[ce].height,Ce,Se,pe[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ve,pe[ce].width,pe[ce].height,0,Ce,Se,pe[ce].data);for(let Ne=0;Ne<_e.length;Ne++){let yt=_e[Ne].image[ce].image;V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne+1,0,0,yt.width,yt.height,Ce,Se,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne+1,Ve,yt.width,yt.height,0,Ce,Se,yt.data)}}else{V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ce,Se,pe[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,Ve,Ce,Se,pe[ce]);for(let Ne=0;Ne<_e.length;Ne++){let Xe=_e[Ne];V?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne+1,0,0,Ce,Se,Xe.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Ne+1,Ve,Ce,Se,Xe.image[ce])}}}m(C)&&p(i.TEXTURE_CUBE_MAP),j.__version=ae.version,C.onUpdate&&C.onUpdate(C)}z.__version=C.version}function ie(z,C,X,Y,ae,j){let ue=s.convert(X.format,X.colorSpace),xe=s.convert(X.type),Le=w(X.internalFormat,ue,xe,X.colorSpace),Fe=n.get(C),G=n.get(X);if(G.__renderTarget=C,!Fe.__hasExternalTextures){let pe=Math.max(1,C.width>>j),Te=Math.max(1,C.height>>j);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,j,Le,pe,Te,C.depth,0,ue,xe,null):t.texImage2D(ae,j,Le,pe,Te,0,ue,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),le(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,ae,G.__webglTexture,0,Ue(C)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,ae,G.__webglTexture,j),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(z,C,X){if(i.bindRenderbuffer(i.RENDERBUFFER,z),C.depthBuffer){let Y=C.depthTexture,ae=Y&&Y.isDepthTexture?Y.type:null,j=_(C.stencilBuffer,ae),ue=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=Ue(C);le(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,j,C.width,C.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,j,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,j,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,z)}else{let Y=C.textures;for(let ae=0;ae<Y.length;ae++){let j=Y[ae],ue=s.convert(j.format,j.colorSpace),xe=s.convert(j.type),Le=w(j.internalFormat,ue,xe,j.colorSpace),Fe=Ue(C);X&&le(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Le,C.width,C.height):le(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Le,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Le,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(z,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(C.depthTexture);Y.__renderTarget=C,(!Y.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),F(C.depthTexture,0);let ae=Y.__webglTexture,j=Ue(C);if(C.depthTexture.format===Wr)le(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ae,0);else if(C.depthTexture.format===us)le(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function oe(z){let C=n.get(z),X=z.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==z.depthTexture){let Y=z.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Y){let ae=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Y.removeEventListener("dispose",ae)};Y.addEventListener("dispose",ae),C.__depthDisposeCallback=ae}C.__boundDepthTexture=Y}if(z.depthTexture&&!C.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let Y=z.texture.mipmaps;Y&&Y.length>0?he(C.__webglFramebuffer[0],z):he(C.__webglFramebuffer,z)}else if(X){C.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[Y]),C.__webglDepthbuffer[Y]===void 0)C.__webglDepthbuffer[Y]=i.createRenderbuffer(),me(C.__webglDepthbuffer[Y],z,!1);else{let ae=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=C.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,j)}}else{let Y=z.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),me(C.__webglDepthbuffer,z,!1);else{let ae=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,j)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(z,C,X){let Y=n.get(z);C!==void 0&&ie(Y.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&oe(z)}function O(z){let C=z.texture,X=n.get(z),Y=n.get(C);z.addEventListener("dispose",E);let ae=z.textures,j=z.isWebGLCubeRenderTarget===!0,ue=ae.length>1;if(ue||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=C.version,o.memory.textures++),j){X.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer[xe]=[];for(let Le=0;Le<C.mipmaps.length;Le++)X.__webglFramebuffer[xe][Le]=i.createFramebuffer()}else X.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer=[];for(let xe=0;xe<C.mipmaps.length;xe++)X.__webglFramebuffer[xe]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(ue)for(let xe=0,Le=ae.length;xe<Le;xe++){let Fe=n.get(ae[xe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&le(z)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let xe=0;xe<ae.length;xe++){let Le=ae[xe];X.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[xe]);let Fe=s.convert(Le.format,Le.colorSpace),G=s.convert(Le.type),pe=w(Le.internalFormat,Fe,G,Le.colorSpace,z.isXRRenderTarget===!0),Te=Ue(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,pe,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,X.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),me(X.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(j){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),W(i.TEXTURE_CUBE_MAP,C);for(let xe=0;xe<6;xe++)if(C.mipmaps&&C.mipmaps.length>0)for(let Le=0;Le<C.mipmaps.length;Le++)ie(X.__webglFramebuffer[xe][Le],z,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Le);else ie(X.__webglFramebuffer[xe],z,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(C)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let xe=0,Le=ae.length;xe<Le;xe++){let Fe=ae[xe],G=n.get(Fe),pe=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(pe=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,G.__webglTexture),W(pe,Fe),ie(X.__webglFramebuffer,z,Fe,i.COLOR_ATTACHMENT0+xe,pe,0),m(Fe)&&p(pe)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(xe=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,Y.__webglTexture),W(xe,C),C.mipmaps&&C.mipmaps.length>0)for(let Le=0;Le<C.mipmaps.length;Le++)ie(X.__webglFramebuffer[Le],z,C,i.COLOR_ATTACHMENT0,xe,Le);else ie(X.__webglFramebuffer,z,C,i.COLOR_ATTACHMENT0,xe,0);m(C)&&p(xe),t.unbindTexture()}z.depthBuffer&&oe(z)}function et(z){let C=z.textures;for(let X=0,Y=C.length;X<Y;X++){let ae=C[X];if(m(ae)){let j=b(z),ue=n.get(ae).__webglTexture;t.bindTexture(j,ue),p(j),t.unbindTexture()}}}let Q=[],de=[];function se(z){if(z.samples>0){if(le(z)===!1){let C=z.textures,X=z.width,Y=z.height,ae=i.COLOR_BUFFER_BIT,j=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(z),xe=C.length>1;if(xe)for(let Fe=0;Fe<C.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);let Le=z.texture.mipmaps;Le&&Le.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let Fe=0;Fe<C.length;Fe++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[Fe]);let G=n.get(C[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,X,Y,0,0,X,Y,ae,i.NEAREST),l===!0&&(Q.length=0,de.length=0,Q.push(i.COLOR_ATTACHMENT0+Fe),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Q.push(j),de.push(j),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,de)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Fe=0;Fe<C.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,ue.__webglColorRenderbuffer[Fe]);let G=n.get(C[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let C=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Ue(z){return Math.min(r.maxSamples,z.samples)}function le(z){let C=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Me(z){let C=o.render.frame;u.get(z)!==C&&(u.set(z,C),z.update())}function He(z,C){let X=z.colorSpace,Y=z.format,ae=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||X!==rr&&X!==bn&&(gt.getTransfer(X)===At?(Y!==Mn||ae!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),C}function Ie(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=L,this.setTexture2D=F,this.setTexture2DArray=R,this.setTexture3D=N,this.setTextureCube=D,this.rebindTextures=ke,this.setupRenderTarget=O,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=le}function ay(i,e){function t(n,r=bn){let s,o=gt.getTransfer(r);if(n===Zn)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return i.BYTE;if(n===ou)return i.SHORT;if(n===as)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===ls)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===uu)return i.RGB;if(n===Mn)return i.RGBA;if(n===Wr)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===hl)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===hu)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===To||n===Ao||n===Eo||n===Co)if(o===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===To)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===To)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Eo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===xl||n===vl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ml)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yl||n===_l||n===Ml)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===yl||n===_l)return o===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ml)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bl||n===Sl||n===wl||n===Tl||n===Al||n===El||n===Cl||n===Rl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul||n===Fl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===bl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ll)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===zl||n===Bl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Nl)return o===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===kl||n===Vl||n===Gl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ol)return s.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ly=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cy=`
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

}`,Du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:ly,fragmentShader:cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new jt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uu=class extends Mi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Du,p={},b=t.getContextAttributes(),w=null,_=null,M=[],T=[],E=new Re,I=null,v=new $t;v.viewport=new ht;let y=new $t;y.viewport=new ht;let S=[v,y],L=new $a,A=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let re=M[$];return re===void 0&&(re=new $r,M[$]=re),re.getTargetRaySpace()},this.getControllerGrip=function($){let re=M[$];return re===void 0&&(re=new $r,M[$]=re),re.getGripSpace()},this.getHand=function($){let re=M[$];return re===void 0&&(re=new $r,M[$]=re),re.getHandSpace()};function F($){let re=T.indexOf($.inputSource);if(re===-1)return;let ie=M[re];ie!==void 0&&(ie.update($.inputSource,$.frame,c||o),ie.dispatchEvent({type:$.type,data:$.inputSource}))}function R(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",R),r.removeEventListener("inputsourceschange",N);for(let $=0;$<M.length;$++){let re=T[$];re!==null&&(T[$]=null,M[$].disconnect(re))}A=null,P=null,m.reset();for(let $ in p)delete p[$];e.setRenderTarget(w),d=null,f=null,h=null,r=null,_=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",R),r.addEventListener("inputsourceschange",N),b.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,me=null,he=null;b.depth&&(he=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=b.stencil?us:Wr,me=b.stencil?cs:Gi);let oe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(oe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Cn(f.textureWidth,f.textureHeight,{format:Mn,type:Zn,depthTexture:new js(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ie={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Cn(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),fe.setContext(r),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N($){for(let re=0;re<$.removed.length;re++){let ie=$.removed[re],me=T.indexOf(ie);me>=0&&(T[me]=null,M[me].disconnect(ie))}for(let re=0;re<$.added.length;re++){let ie=$.added[re],me=T.indexOf(ie);if(me===-1){for(let oe=0;oe<M.length;oe++)if(oe>=T.length){T.push(ie),me=oe;break}else if(T[oe]===null){T[oe]=ie,me=oe;break}if(me===-1)break}let he=M[me];he&&he.connect(ie)}}let D=new B,k=new B;function H($,re,ie){D.setFromMatrixPosition(re.matrixWorld),k.setFromMatrixPosition(ie.matrixWorld);let me=D.distanceTo(k),he=re.projectionMatrix.elements,oe=ie.projectionMatrix.elements,ke=he[14]/(he[10]-1),O=he[14]/(he[10]+1),et=(he[9]+1)/he[5],Q=(he[9]-1)/he[5],de=(he[8]-1)/he[0],se=(oe[8]+1)/oe[0],Ue=ke*de,le=ke*se,Me=me/(-de+se),He=Me*-de;if(re.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(He),$.translateZ(Me),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),he[10]===-1)$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let Ie=ke+Me,z=O+Me,C=Ue-He,X=le+(me-He),Y=et*O/z*Ie,ae=Q*O/z*Ie;$.projectionMatrix.makePerspective(C,X,Y,ae,Ie,z),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Z($,re){re===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(re.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let re=$.near,ie=$.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(ie=m.depthFar)),L.near=y.near=v.near=re,L.far=y.far=v.far=ie,(A!==L.near||P!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),A=L.near,P=L.far),L.layers.mask=$.layers.mask|6,v.layers.mask=L.layers.mask&3,y.layers.mask=L.layers.mask&5;let me=$.parent,he=L.cameras;Z(L,me);for(let oe=0;oe<he.length;oe++)Z(he[oe],me);he.length===2?H(L,v,y):L.projectionMatrix.copy(v.projectionMatrix),W($,L,me)};function W($,re,ie){ie===null?$.matrix.copy(re.matrixWorld):($.matrix.copy(ie.matrixWorld),$.matrix.invert(),$.matrix.multiply(re.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Xr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function($){return p[$]};let ee=null;function ge($,re){if(u=re.getViewerPose(c||o),g=re,u!==null){let ie=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let me=!1;ie.length!==L.cameras.length&&(L.cameras.length=0,me=!0);for(let O=0;O<ie.length;O++){let et=ie[O],Q=null;if(d!==null)Q=d.getViewport(et);else{let se=h.getViewSubImage(f,et);Q=se.viewport,O===0&&(e.setRenderTargetTextures(_,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(_))}let de=S[O];de===void 0&&(de=new $t,de.layers.enable(O),de.viewport=new ht,S[O]=de),de.matrix.fromArray(et.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(et.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(Q.x,Q.y,Q.width,Q.height),O===0&&(L.matrix.copy(de.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),me===!0&&L.cameras.push(de)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let O=h.getDepthInformation(ie[0]);O&&O.isValid&&O.texture&&m.init(O,r.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let O=0;O<ie.length;O++){let et=ie[O].camera;if(et){let Q=p[et];Q||(Q=new Qs,p[et]=Q);let de=h.getCameraImage(et);Q.sourceTexture=de}}}}for(let ie=0;ie<M.length;ie++){let me=T[ie],he=M[ie];me!==null&&he!==void 0&&he.update(me,re,c||o)}ee&&ee($,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let fe=new hd;fe.setAnimationLoop(ge),this.setAnimationLoop=function($){ee=$},this.dispose=function(){}}},mr=new dn,uy=new Ke;function hy(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,gu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,b,w,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),w=b.envMap,_=b.envMapRotation;w&&(m.envMap.value=w,mr.copy(_),mr.x*=-1,mr.y*=-1,mr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),m.envMapRotation.value.setFromMatrix4(uy.makeRotationFromEuler(mr)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=w*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function fy(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let _=w.program;n.uniformBlockBinding(b,_)}function c(b,w){let _=r[b.id];_===void 0&&(g(b),_=u(b),r[b.id]=_,b.addEventListener("dispose",m));let M=w.program;n.updateUBOMapping(b,M);let T=e.render.frame;s[b.id]!==T&&(f(b),s[b.id]=T)}function u(b){let w=h();b.__bindingPointIndex=w;let _=i.createBuffer(),M=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,_),_}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let w=r[b.id],_=b.uniforms,M=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let T=0,E=_.length;T<E;T++){let I=Array.isArray(_[T])?_[T]:[_[T]];for(let v=0,y=I.length;v<y;v++){let S=I[v];if(d(S,T,v,M)===!0){let L=S.__offset,A=Array.isArray(S.value)?S.value:[S.value],P=0;for(let F=0;F<A.length;F++){let R=A[F],N=x(R);typeof R=="number"||typeof R=="boolean"?(S.__data[0]=R,i.bufferSubData(i.UNIFORM_BUFFER,L+P,S.__data)):R.isMatrix3?(S.__data[0]=R.elements[0],S.__data[1]=R.elements[1],S.__data[2]=R.elements[2],S.__data[3]=0,S.__data[4]=R.elements[3],S.__data[5]=R.elements[4],S.__data[6]=R.elements[5],S.__data[7]=0,S.__data[8]=R.elements[6],S.__data[9]=R.elements[7],S.__data[10]=R.elements[8],S.__data[11]=0):(R.toArray(S.__data,P),P+=N.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,w,_,M){let T=b.value,E=w+"_"+_;if(M[E]===void 0)return typeof T=="number"||typeof T=="boolean"?M[E]=T:M[E]=T.clone(),!0;{let I=M[E];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return M[E]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(b){let w=b.uniforms,_=0,M=16;for(let E=0,I=w.length;E<I;E++){let v=Array.isArray(w[E])?w[E]:[w[E]];for(let y=0,S=v.length;y<S;y++){let L=v[y],A=Array.isArray(L.value)?L.value:[L.value];for(let P=0,F=A.length;P<F;P++){let R=A[P],N=x(R),D=_%M,k=D%N.boundary,H=D+k;_+=k,H!==0&&M-H<N.storage&&(_+=M-H),L.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=N.storage}}}let T=_%M;return T>0&&(_+=M-T),b.__size=_,b.__cache={},this}function x(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){let w=b.target;w.removeEventListener("dispose",m);let _=o.indexOf(w.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function p(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Zl=class{constructor(e={}){let{canvas:t=Lf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=xt;let T=0,E=0,I=null,v=-1,y=null,S=new ht,L=new ht,A=null,P=new we(0),F=0,R=t.width,N=t.height,D=1,k=null,H=null,Z=new ht(0,0,R,N),W=new ht(0,0,R,N),ee=!1,ge=new es,fe=!1,$=!1,re=new Ke,ie=new B,me=new ht,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function ke(){return I===null?D:1}let O=n;function et(U,q){return t.getContext(U,q)}try{let U={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",_e,!1),O===null){let q="webgl2";if(O=et(q,U),O===null)throw et(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Q,de,se,Ue,le,Me,He,Ie,z,C,X,Y,ae,j,ue,xe,Le,Fe,G,pe,Te,Ce,Se,Ve;function V(){Q=new Ix(O),Q.init(),Ce=new ay(O,Q),de=new Sx(O,Q,e,Ce),se=new sy(O,Q),de.reversedDepthBuffer&&f&&se.buffers.depth.setReversed(!0),Ue=new Dx(O),le=new qv,Me=new oy(O,Q,se,le,de,Ce,Ue),He=new Tx(_),Ie=new Rx(_),z=new Om(O),Se=new Mx(O,z),C=new Px(O,z,Ue,Se),X=new Fx(O,C,z,Ue),G=new Ux(O,de,Me),xe=new wx(le),Y=new Xv(_,He,Ie,Q,de,Se,xe),ae=new hy(_,le),j=new Zv,ue=new ey(Q),Fe=new _x(_,He,Ie,se,X,d,l),Le=new iy(_,X,de),Ve=new fy(O,Ue,de,se),pe=new bx(O,Q,Ue),Te=new Lx(O,Q,Ue),Ue.programs=Y.programs,_.capabilities=de,_.extensions=Q,_.properties=le,_.renderLists=j,_.shadowMap=Le,_.state=se,_.info=Ue}V();let ve=new Uu(_,O);this.xr=ve,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let U=Q.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Q.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(U){U!==void 0&&(D=U,this.setSize(R,N,!1))},this.getSize=function(U){return U.set(R,N)},this.setSize=function(U,q,te=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=U,N=q,t.width=Math.floor(U*D),t.height=Math.floor(q*D),te===!0&&(t.style.width=U+"px",t.style.height=q+"px"),this.setViewport(0,0,U,q)},this.getDrawingBufferSize=function(U){return U.set(R*D,N*D).floor()},this.setDrawingBufferSize=function(U,q,te){R=U,N=q,D=te,t.width=Math.floor(U*te),t.height=Math.floor(q*te),this.setViewport(0,0,U,q)},this.getCurrentViewport=function(U){return U.copy(S)},this.getViewport=function(U){return U.copy(Z)},this.setViewport=function(U,q,te,ne){U.isVector4?Z.set(U.x,U.y,U.z,U.w):Z.set(U,q,te,ne),se.viewport(S.copy(Z).multiplyScalar(D).round())},this.getScissor=function(U){return U.copy(W)},this.setScissor=function(U,q,te,ne){U.isVector4?W.set(U.x,U.y,U.z,U.w):W.set(U,q,te,ne),se.scissor(L.copy(W).multiplyScalar(D).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(U){se.setScissorTest(ee=U)},this.setOpaqueSort=function(U){k=U},this.setTransparentSort=function(U){H=U},this.getClearColor=function(U){return U.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(U=!0,q=!0,te=!0){let ne=0;if(U){let J=!1;if(I!==null){let ye=I.texture.format;J=ye===pl||ye===dl||ye===fl}if(J){let ye=I.texture.type,Pe=ye===Zn||ye===Gi||ye===as||ye===cs||ye===cl||ye===ul,Oe=Fe.getClearColor(),ze=Fe.getClearAlpha(),Ze=Oe.r,$e=Oe.g,qe=Oe.b;Pe?(g[0]=Ze,g[1]=$e,g[2]=qe,g[3]=ze,O.clearBufferuiv(O.COLOR,0,g)):(x[0]=Ze,x[1]=$e,x[2]=qe,x[3]=ze,O.clearBufferiv(O.COLOR,0,x))}else ne|=O.COLOR_BUFFER_BIT}q&&(ne|=O.DEPTH_BUFFER_BIT),te&&(ne|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),Fe.dispose(),j.dispose(),ue.dispose(),le.dispose(),He.dispose(),Ie.dispose(),X.dispose(),Se.dispose(),Ve.dispose(),Y.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",mn),ve.removeEventListener("sessionend",_r),Qn.stop()};function Ae(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let U=Ue.autoReset,q=Le.enabled,te=Le.autoUpdate,ne=Le.needsUpdate,J=Le.type;V(),Ue.autoReset=U,Le.enabled=q,Le.autoUpdate=te,Le.needsUpdate=ne,Le.type=J}function _e(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ce(U){let q=U.target;q.removeEventListener("dispose",ce),Ne(q)}function Ne(U){Xe(U),le.remove(U)}function Xe(U){let q=le.get(U).programs;q!==void 0&&(q.forEach(function(te){Y.releaseProgram(te)}),U.isShaderMaterial&&Y.releaseShaderCache(U))}this.renderBufferDirect=function(U,q,te,ne,J,ye){q===null&&(q=he);let Pe=J.isMesh&&J.matrixWorld.determinant()<0,Oe=ti(U,q,te,ne,J);se.setMaterial(ne,Pe);let ze=te.index,Ze=1;if(ne.wireframe===!0){if(ze=C.getWireframeAttribute(te),ze===void 0)return;Ze=2}let $e=te.drawRange,qe=te.attributes.position,rt=$e.start*Ze,_t=($e.start+$e.count)*Ze;ye!==null&&(rt=Math.max(rt,ye.start*Ze),_t=Math.min(_t,(ye.start+ye.count)*Ze)),ze!==null?(rt=Math.max(rt,0),_t=Math.min(_t,ze.count)):qe!=null&&(rt=Math.max(rt,0),_t=Math.min(_t,qe.count));let wt=_t-rt;if(wt<0||wt===1/0)return;Se.setup(J,ne,Oe,te,ze);let ut,St=pe;if(ze!==null&&(ut=z.get(ze),St=Te,St.setIndex(ut)),J.isMesh)ne.wireframe===!0?(se.setLineWidth(ne.wireframeLinewidth*ke()),St.setMode(O.LINES)):St.setMode(O.TRIANGLES);else if(J.isLine){let Ye=ne.linewidth;Ye===void 0&&(Ye=1),se.setLineWidth(Ye*ke()),J.isLineSegments?St.setMode(O.LINES):J.isLineLoop?St.setMode(O.LINE_LOOP):St.setMode(O.LINE_STRIP)}else J.isPoints?St.setMode(O.POINTS):J.isSprite&&St.setMode(O.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))St.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ye=J._multiDrawStarts,Pt=J._multiDrawCounts,pt=J._multiDrawCount,ln=ze?z.get(ze).bytesPerElement:1,Ai=le.get(ne).currentProgram.getUniforms();for(let en=0;en<pt;en++)Ai.setValue(O,"_gl_DrawID",en),St.render(Ye[en]/ln,Pt[en])}else if(J.isInstancedMesh)St.renderInstances(rt,wt,J.count);else if(te.isInstancedBufferGeometry){let Ye=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Pt=Math.min(te.instanceCount,Ye);St.renderInstances(rt,wt,Pt)}else St.render(rt,wt)};function yt(U,q,te){U.transparent===!0&&U.side===dt&&U.forceSinglePass===!1?(U.side=Qt,U.needsUpdate=!0,fi(U,q,te),U.side=_i,U.needsUpdate=!0,fi(U,q,te),U.side=dt):fi(U,q,te)}this.compile=function(U,q,te=null){te===null&&(te=U),p=ue.get(te),p.init(q),w.push(p),te.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),U!==te&&U.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(p.pushLight(J),J.castShadow&&p.pushShadow(J))}),p.setupLights();let ne=new Set;return U.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let ye=J.material;if(ye)if(Array.isArray(ye))for(let Pe=0;Pe<ye.length;Pe++){let Oe=ye[Pe];yt(Oe,te,J),ne.add(Oe)}else yt(ye,te,J),ne.add(ye)}),p=w.pop(),ne},this.compileAsync=function(U,q,te=null){let ne=this.compile(U,q,te);return new Promise(J=>{function ye(){if(ne.forEach(function(Pe){le.get(Pe).currentProgram.isReady()&&ne.delete(Pe)}),ne.size===0){J(U);return}setTimeout(ye,10)}Q.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Je=null;function An(U){Je&&Je(U)}function mn(){Qn.stop()}function _r(){Qn.start()}let Qn=new hd;Qn.setAnimationLoop(An),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(U){Je=U,ve.setAnimationLoop(U),U===null?Qn.stop():Qn.start()},ve.addEventListener("sessionstart",mn),ve.addEventListener("sessionend",_r),this.render=function(U,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(q),q=ve.getCamera()),U.isScene===!0&&U.onBeforeRender(_,U,q,I),p=ue.get(U,w.length),p.init(q),w.push(p),re.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ge.setFromProjectionMatrix(re,Hn,q.reversedDepth),$=this.localClippingEnabled,fe=xe.init(this.clippingPlanes,$),m=j.get(U,b.length),m.init(),b.push(m),ve.enabled===!0&&ve.isPresenting===!0){let ye=_.xr.getDepthSensingMesh();ye!==null&&Xi(ye,q,-1/0,_.sortObjects)}Xi(U,q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(k,H),oe=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,oe&&Fe.addToRenderList(m,U),this.info.render.frame++,fe===!0&&xe.beginShadows();let te=p.state.shadowsArray;Le.render(te,U,q),fe===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=m.opaque,J=m.transmissive;if(p.setupLights(),q.isArrayCamera){let ye=q.cameras;if(J.length>0)for(let Pe=0,Oe=ye.length;Pe<Oe;Pe++){let ze=ye[Pe];Qe(ne,J,U,ze)}oe&&Fe.render(U);for(let Pe=0,Oe=ye.length;Pe<Oe;Pe++){let ze=ye[Pe];hi(m,U,ze,ze.viewport)}}else J.length>0&&Qe(ne,J,U,q),oe&&Fe.render(U),hi(m,U,q);I!==null&&E===0&&(Me.updateMultisampleRenderTarget(I),Me.updateRenderTargetMipmap(I)),U.isScene===!0&&U.onAfterRender(_,U,q),Se.resetDefaultState(),v=-1,y=null,w.pop(),w.length>0?(p=w[w.length-1],fe===!0&&xe.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Xi(U,q,te,ne){if(U.visible===!1)return;if(U.layers.test(q.layers)){if(U.isGroup)te=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(q);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||ge.intersectsSprite(U)){ne&&me.setFromMatrixPosition(U.matrixWorld).applyMatrix4(re);let Pe=X.update(U),Oe=U.material;Oe.visible&&m.push(U,Pe,Oe,te,me.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||ge.intersectsObject(U))){let Pe=X.update(U),Oe=U.material;if(ne&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),me.copy(U.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),me.copy(Pe.boundingSphere.center)),me.applyMatrix4(U.matrixWorld).applyMatrix4(re)),Array.isArray(Oe)){let ze=Pe.groups;for(let Ze=0,$e=ze.length;Ze<$e;Ze++){let qe=ze[Ze],rt=Oe[qe.materialIndex];rt&&rt.visible&&m.push(U,Pe,rt,te,me.z,qe)}}else Oe.visible&&m.push(U,Pe,Oe,te,me.z,null)}}let ye=U.children;for(let Pe=0,Oe=ye.length;Pe<Oe;Pe++)Xi(ye[Pe],q,te,ne)}function hi(U,q,te,ne){let J=U.opaque,ye=U.transmissive,Pe=U.transparent;p.setupLightsView(te),fe===!0&&xe.setGlobalState(_.clippingPlanes,te),ne&&se.viewport(S.copy(ne)),J.length>0&&ei(J,q,te),ye.length>0&&ei(ye,q,te),Pe.length>0&&ei(Pe,q,te),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Qe(U,q,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ne.id]===void 0&&(p.state.transmissionRenderTarget[ne.id]=new Cn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?ls:Zn,minFilter:li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let ye=p.state.transmissionRenderTarget[ne.id],Pe=ne.viewport||S;ye.setSize(Pe.z*_.transmissionResolutionScale,Pe.w*_.transmissionResolutionScale);let Oe=_.getRenderTarget(),ze=_.getActiveCubeFace(),Ze=_.getActiveMipmapLevel();_.setRenderTarget(ye),_.getClearColor(P),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),oe&&Fe.render(te);let $e=_.toneMapping;_.toneMapping=Si;let qe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),p.setupLightsView(ne),fe===!0&&xe.setGlobalState(_.clippingPlanes,ne),ei(U,te,ne),Me.updateMultisampleRenderTarget(ye),Me.updateRenderTargetMipmap(ye),Q.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let _t=0,wt=q.length;_t<wt;_t++){let ut=q[_t],St=ut.object,Ye=ut.geometry,Pt=ut.material,pt=ut.group;if(Pt.side===dt&&St.layers.test(ne.layers)){let ln=Pt.side;Pt.side=Qt,Pt.needsUpdate=!0,It(St,te,ne,Ye,Pt,pt),Pt.side=ln,Pt.needsUpdate=!0,rt=!0}}rt===!0&&(Me.updateMultisampleRenderTarget(ye),Me.updateRenderTargetMipmap(ye))}_.setRenderTarget(Oe,ze,Ze),_.setClearColor(P,F),qe!==void 0&&(ne.viewport=qe),_.toneMapping=$e}function ei(U,q,te){let ne=q.isScene===!0?q.overrideMaterial:null;for(let J=0,ye=U.length;J<ye;J++){let Pe=U[J],Oe=Pe.object,ze=Pe.geometry,Ze=Pe.group,$e=Pe.material;$e.allowOverride===!0&&ne!==null&&($e=ne),Oe.layers.test(te.layers)&&It(Oe,q,te,ze,$e,Ze)}}function It(U,q,te,ne,J,ye){U.onBeforeRender(_,q,te,ne,J,ye),U.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),J.onBeforeRender(_,q,te,ne,U,ye),J.transparent===!0&&J.side===dt&&J.forceSinglePass===!1?(J.side=Qt,J.needsUpdate=!0,_.renderBufferDirect(te,q,ne,J,U,ye),J.side=_i,J.needsUpdate=!0,_.renderBufferDirect(te,q,ne,J,U,ye),J.side=dt):_.renderBufferDirect(te,q,ne,J,U,ye),U.onAfterRender(_,q,te,ne,J,ye)}function fi(U,q,te){q.isScene!==!0&&(q=he);let ne=le.get(U),J=p.state.lights,ye=p.state.shadowsArray,Pe=J.state.version,Oe=Y.getParameters(U,J.state,ye,q,te),ze=Y.getProgramCacheKey(Oe),Ze=ne.programs;ne.environment=U.isMeshStandardMaterial?q.environment:null,ne.fog=q.fog,ne.envMap=(U.isMeshStandardMaterial?Ie:He).get(U.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&U.envMap===null?q.environmentRotation:U.envMapRotation,Ze===void 0&&(U.addEventListener("dispose",ce),Ze=new Map,ne.programs=Ze);let $e=Ze.get(ze);if($e!==void 0){if(ne.currentProgram===$e&&ne.lightsStateVersion===Pe)return Mr(U,Oe),$e}else Oe.uniforms=Y.getUniforms(U),U.onBeforeCompile(Oe,_),$e=Y.acquireProgram(Oe,ze),Ze.set(ze,$e),ne.uniforms=Oe.uniforms;let qe=ne.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(qe.clippingPlanes=xe.uniform),Mr(U,Oe),ne.needsLights=Nn(U),ne.lightsStateVersion=Pe,ne.needsLights&&(qe.ambientLightColor.value=J.state.ambient,qe.lightProbe.value=J.state.probe,qe.directionalLights.value=J.state.directional,qe.directionalLightShadows.value=J.state.directionalShadow,qe.spotLights.value=J.state.spot,qe.spotLightShadows.value=J.state.spotShadow,qe.rectAreaLights.value=J.state.rectArea,qe.ltc_1.value=J.state.rectAreaLTC1,qe.ltc_2.value=J.state.rectAreaLTC2,qe.pointLights.value=J.state.point,qe.pointLightShadows.value=J.state.pointShadow,qe.hemisphereLights.value=J.state.hemi,qe.directionalShadowMap.value=J.state.directionalShadowMap,qe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,qe.spotShadowMap.value=J.state.spotShadowMap,qe.spotLightMatrix.value=J.state.spotLightMatrix,qe.spotLightMap.value=J.state.spotLightMap,qe.pointShadowMap.value=J.state.pointShadowMap,qe.pointShadowMatrix.value=J.state.pointShadowMatrix),ne.currentProgram=$e,ne.uniformsList=null,$e}function ys(U){if(U.uniformsList===null){let q=U.currentProgram.getUniforms();U.uniformsList=ds.seqWithValue(q.seq,U.uniforms)}return U.uniformsList}function Mr(U,q){let te=le.get(U);te.outputColorSpace=q.outputColorSpace,te.batching=q.batching,te.batchingColor=q.batchingColor,te.instancing=q.instancing,te.instancingColor=q.instancingColor,te.instancingMorph=q.instancingMorph,te.skinning=q.skinning,te.morphTargets=q.morphTargets,te.morphNormals=q.morphNormals,te.morphColors=q.morphColors,te.morphTargetsCount=q.morphTargetsCount,te.numClippingPlanes=q.numClippingPlanes,te.numIntersection=q.numClipIntersection,te.vertexAlphas=q.vertexAlphas,te.vertexTangents=q.vertexTangents,te.toneMapping=q.toneMapping}function ti(U,q,te,ne,J){q.isScene!==!0&&(q=he),Me.resetTextureUnits();let ye=q.fog,Pe=ne.isMeshStandardMaterial?q.environment:null,Oe=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:rr,ze=(ne.isMeshStandardMaterial?Ie:He).get(ne.envMap||Pe),Ze=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,$e=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),qe=!!te.morphAttributes.position,rt=!!te.morphAttributes.normal,_t=!!te.morphAttributes.color,wt=Si;ne.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(wt=_.toneMapping);let ut=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,St=ut!==void 0?ut.length:0,Ye=le.get(ne),Pt=p.state.lights;if(fe===!0&&($===!0||U!==y)){let Zt=U===y&&ne.id===v;xe.setState(ne,U,Zt)}let pt=!1;ne.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Pt.state.version||Ye.outputColorSpace!==Oe||J.isBatchedMesh&&Ye.batching===!1||!J.isBatchedMesh&&Ye.batching===!0||J.isBatchedMesh&&Ye.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ye.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ye.instancing===!1||!J.isInstancedMesh&&Ye.instancing===!0||J.isSkinnedMesh&&Ye.skinning===!1||!J.isSkinnedMesh&&Ye.skinning===!0||J.isInstancedMesh&&Ye.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ye.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ye.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ye.instancingMorph===!1&&J.morphTexture!==null||Ye.envMap!==ze||ne.fog===!0&&Ye.fog!==ye||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==xe.numPlanes||Ye.numIntersection!==xe.numIntersection)||Ye.vertexAlphas!==Ze||Ye.vertexTangents!==$e||Ye.morphTargets!==qe||Ye.morphNormals!==rt||Ye.morphColors!==_t||Ye.toneMapping!==wt||Ye.morphTargetsCount!==St)&&(pt=!0):(pt=!0,Ye.__version=ne.version);let ln=Ye.currentProgram;pt===!0&&(ln=fi(ne,q,J));let Ai=!1,en=!1,Yi=!1,Lt=ln.getUniforms(),un=Ye.uniforms;if(se.useProgram(ln.program)&&(Ai=!0,en=!0,Yi=!0),ne.id!==v&&(v=ne.id,en=!0),Ai||y!==U){se.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Lt.setValue(O,"projectionMatrix",U.projectionMatrix),Lt.setValue(O,"viewMatrix",U.matrixWorldInverse);let tn=Lt.map.cameraPosition;tn!==void 0&&tn.setValue(O,ie.setFromMatrixPosition(U.matrixWorld)),de.logarithmicDepthBuffer&&Lt.setValue(O,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Lt.setValue(O,"isOrthographic",U.isOrthographicCamera===!0),y!==U&&(y=U,en=!0,Yi=!0)}if(J.isSkinnedMesh){Lt.setOptional(O,J,"bindMatrix"),Lt.setOptional(O,J,"bindMatrixInverse");let Zt=J.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Lt.setValue(O,"boneTexture",Zt.boneTexture,Me))}J.isBatchedMesh&&(Lt.setOptional(O,J,"batchingTexture"),Lt.setValue(O,"batchingTexture",J._matricesTexture,Me),Lt.setOptional(O,J,"batchingIdTexture"),Lt.setValue(O,"batchingIdTexture",J._indirectTexture,Me),Lt.setOptional(O,J,"batchingColorTexture"),J._colorsTexture!==null&&Lt.setValue(O,"batchingColorTexture",J._colorsTexture,Me));let hn=te.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&G.update(J,te,ln),(en||Ye.receiveShadow!==J.receiveShadow)&&(Ye.receiveShadow=J.receiveShadow,Lt.setValue(O,"receiveShadow",J.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(un.envMap.value=ze,un.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&q.environment!==null&&(un.envMapIntensity.value=q.environmentIntensity),en&&(Lt.setValue(O,"toneMappingExposure",_.toneMappingExposure),Ye.needsLights&&qi(un,Yi),ye&&ne.fog===!0&&ae.refreshFogUniforms(un,ye),ae.refreshMaterialUniforms(un,ne,D,N,p.state.transmissionRenderTarget[U.id]),ds.upload(O,ys(Ye),un,Me)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(ds.upload(O,ys(Ye),un,Me),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Lt.setValue(O,"center",J.center),Lt.setValue(O,"modelViewMatrix",J.modelViewMatrix),Lt.setValue(O,"normalMatrix",J.normalMatrix),Lt.setValue(O,"modelMatrix",J.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Zt=ne.uniformsGroups;for(let tn=0,Zi=Zt.length;tn<Zi;tn++){let zn=Zt[tn];Ve.update(zn,ln),Ve.bind(zn,ln)}}return ln}function qi(U,q){U.ambientLightColor.needsUpdate=q,U.lightProbe.needsUpdate=q,U.directionalLights.needsUpdate=q,U.directionalLightShadows.needsUpdate=q,U.pointLights.needsUpdate=q,U.pointLightShadows.needsUpdate=q,U.spotLights.needsUpdate=q,U.spotLightShadows.needsUpdate=q,U.rectAreaLights.needsUpdate=q,U.hemisphereLights.needsUpdate=q}function Nn(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(U,q,te){let ne=le.get(U);ne.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),le.get(U.texture).__webglTexture=q,le.get(U.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:te,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,q){let te=le.get(U);te.__webglFramebuffer=q,te.__useDefaultFramebuffer=q===void 0};let Bo=O.createFramebuffer();this.setRenderTarget=function(U,q=0,te=0){I=U,T=q,E=te;let ne=!0,J=null,ye=!1,Pe=!1;if(U){let ze=le.get(U);if(ze.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(O.FRAMEBUFFER,null),ne=!1;else if(ze.__webglFramebuffer===void 0)Me.setupRenderTarget(U);else if(ze.__hasExternalTextures)Me.rebindTextures(U,le.get(U.texture).__webglTexture,le.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let qe=U.depthTexture;if(ze.__boundDepthTexture!==qe){if(qe!==null&&le.has(qe)&&(U.width!==qe.image.width||U.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Me.setupDepthRenderbuffer(U)}}let Ze=U.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Pe=!0);let $e=le.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray($e[q])?J=$e[q][te]:J=$e[q],ye=!0):U.samples>0&&Me.useMultisampledRTT(U)===!1?J=le.get(U).__webglMultisampledFramebuffer:Array.isArray($e)?J=$e[te]:J=$e,S.copy(U.viewport),L.copy(U.scissor),A=U.scissorTest}else S.copy(Z).multiplyScalar(D).floor(),L.copy(W).multiplyScalar(D).floor(),A=ee;if(te!==0&&(J=Bo),se.bindFramebuffer(O.FRAMEBUFFER,J)&&ne&&se.drawBuffers(U,J),se.viewport(S),se.scissor(L),se.setScissorTest(A),ye){let ze=le.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+q,ze.__webglTexture,te)}else if(Pe){let ze=q;for(let Ze=0;Ze<U.textures.length;Ze++){let $e=le.get(U.textures[Ze]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ze,$e.__webglTexture,te,ze)}}else if(U!==null&&te!==0){let ze=le.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ze.__webglTexture,te)}v=-1},this.readRenderTargetPixels=function(U,q,te,ne,J,ye,Pe,Oe=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=le.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Pe!==void 0&&(ze=ze[Pe]),ze){se.bindFramebuffer(O.FRAMEBUFFER,ze);try{let Ze=U.textures[Oe],$e=Ze.format,qe=Ze.type;if(!de.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!de.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=U.width-ne&&te>=0&&te<=U.height-J&&(U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Oe),O.readPixels(q,te,ne,J,Ce.convert($e),Ce.convert(qe),ye))}finally{let Ze=I!==null?le.get(I).__webglFramebuffer:null;se.bindFramebuffer(O.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(U,q,te,ne,J,ye,Pe,Oe=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=le.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Pe!==void 0&&(ze=ze[Pe]),ze)if(q>=0&&q<=U.width-ne&&te>=0&&te<=U.height-J){se.bindFramebuffer(O.FRAMEBUFFER,ze);let Ze=U.textures[Oe],$e=Ze.format,qe=Ze.type;if(!de.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!de.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,rt),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Oe),O.readPixels(q,te,ne,J,Ce.convert($e),Ce.convert(qe),0);let _t=I!==null?le.get(I).__webglFramebuffer:null;se.bindFramebuffer(O.FRAMEBUFFER,_t);let wt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Df(O,wt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,rt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.deleteBuffer(rt),O.deleteSync(wt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,q=null,te=0){let ne=Math.pow(2,-te),J=Math.floor(U.image.width*ne),ye=Math.floor(U.image.height*ne),Pe=q!==null?q.x:0,Oe=q!==null?q.y:0;Me.setTexture2D(U,0),O.copyTexSubImage2D(O.TEXTURE_2D,te,0,0,Pe,Oe,J,ye),se.unbindTexture()};let Oo=O.createFramebuffer(),_s=O.createFramebuffer();this.copyTextureToTexture=function(U,q,te=null,ne=null,J=0,ye=null){ye===null&&(J!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=J,J=0):ye=0);let Pe,Oe,ze,Ze,$e,qe,rt,_t,wt,ut=U.isCompressedTexture?U.mipmaps[ye]:U.image;if(te!==null)Pe=te.max.x-te.min.x,Oe=te.max.y-te.min.y,ze=te.isBox3?te.max.z-te.min.z:1,Ze=te.min.x,$e=te.min.y,qe=te.isBox3?te.min.z:0;else{let hn=Math.pow(2,-J);Pe=Math.floor(ut.width*hn),Oe=Math.floor(ut.height*hn),U.isDataArrayTexture?ze=ut.depth:U.isData3DTexture?ze=Math.floor(ut.depth*hn):ze=1,Ze=0,$e=0,qe=0}ne!==null?(rt=ne.x,_t=ne.y,wt=ne.z):(rt=0,_t=0,wt=0);let St=Ce.convert(q.format),Ye=Ce.convert(q.type),Pt;q.isData3DTexture?(Me.setTexture3D(q,0),Pt=O.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Me.setTexture2DArray(q,0),Pt=O.TEXTURE_2D_ARRAY):(Me.setTexture2D(q,0),Pt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,q.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,q.unpackAlignment);let pt=O.getParameter(O.UNPACK_ROW_LENGTH),ln=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Ai=O.getParameter(O.UNPACK_SKIP_PIXELS),en=O.getParameter(O.UNPACK_SKIP_ROWS),Yi=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ut.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ut.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ze),O.pixelStorei(O.UNPACK_SKIP_ROWS,$e),O.pixelStorei(O.UNPACK_SKIP_IMAGES,qe);let Lt=U.isDataArrayTexture||U.isData3DTexture,un=q.isDataArrayTexture||q.isData3DTexture;if(U.isDepthTexture){let hn=le.get(U),Zt=le.get(q),tn=le.get(hn.__renderTarget),Zi=le.get(Zt.__renderTarget);se.bindFramebuffer(O.READ_FRAMEBUFFER,tn.__webglFramebuffer),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,Zi.__webglFramebuffer);for(let zn=0;zn<ze;zn++)Lt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,le.get(U).__webglTexture,J,qe+zn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,le.get(q).__webglTexture,ye,wt+zn)),O.blitFramebuffer(Ze,$e,Pe,Oe,rt,_t,Pe,Oe,O.DEPTH_BUFFER_BIT,O.NEAREST);se.bindFramebuffer(O.READ_FRAMEBUFFER,null),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(J!==0||U.isRenderTargetTexture||le.has(U)){let hn=le.get(U),Zt=le.get(q);se.bindFramebuffer(O.READ_FRAMEBUFFER,Oo),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,_s);for(let tn=0;tn<ze;tn++)Lt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,hn.__webglTexture,J,qe+tn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,hn.__webglTexture,J),un?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zt.__webglTexture,ye,wt+tn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Zt.__webglTexture,ye),J!==0?O.blitFramebuffer(Ze,$e,Pe,Oe,rt,_t,Pe,Oe,O.COLOR_BUFFER_BIT,O.NEAREST):un?O.copyTexSubImage3D(Pt,ye,rt,_t,wt+tn,Ze,$e,Pe,Oe):O.copyTexSubImage2D(Pt,ye,rt,_t,Ze,$e,Pe,Oe);se.bindFramebuffer(O.READ_FRAMEBUFFER,null),se.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else un?U.isDataTexture||U.isData3DTexture?O.texSubImage3D(Pt,ye,rt,_t,wt,Pe,Oe,ze,St,Ye,ut.data):q.isCompressedArrayTexture?O.compressedTexSubImage3D(Pt,ye,rt,_t,wt,Pe,Oe,ze,St,ut.data):O.texSubImage3D(Pt,ye,rt,_t,wt,Pe,Oe,ze,St,Ye,ut):U.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,rt,_t,Pe,Oe,St,Ye,ut.data):U.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,rt,_t,ut.width,ut.height,St,ut.data):O.texSubImage2D(O.TEXTURE_2D,ye,rt,_t,Pe,Oe,St,Ye,ut);O.pixelStorei(O.UNPACK_ROW_LENGTH,pt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ln),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ai),O.pixelStorei(O.UNPACK_SKIP_ROWS,en),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Yi),ye===0&&q.generateMipmaps&&O.generateMipmap(Pt),se.unbindTexture()},this.initRenderTarget=function(U){le.get(U).__webglFramebuffer===void 0&&Me.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?Me.setTextureCube(U,0):U.isData3DTexture?Me.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?Me.setTexture2DArray(U,0):Me.setTexture2D(U,0),se.unbindTexture()},this.resetState=function(){T=0,E=0,I=null,se.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var dy=`
  vec3 surf=abs(cross(dFdx(vLocal),dFdy(vLocal)));
  vec2 metres=surf.y>max(surf.x,surf.z)?vec2(vLocal.x,vLocal.z):vec2(surf.x>surf.z?vLocal.z:vLocal.x,-vLocal.y);
  vec2 stoneUv=metres/uSize;
  vec3 albedo=texture2D(map,stoneUv).rgb;
  diffuseColor.rgb*=albedo;
`,py=`
  vec3 relief=texture2D(uDetail,stoneUv).rgb;
  vec3 dp1=dFdx(-vViewPosition),dp2=dFdy(-vViewPosition);
  vec2 uv1=dFdx(stoneUv),uv2=dFdy(stoneUv);
  vec3 U=cross(dp2,normal),V=cross(normal,dp1);
  vec3 along=U*uv1.x+V*uv2.x,across=U*uv1.y+V*uv2.y;
  float scale=inversesqrt(max(1.e-15,max(dot(along,along),dot(across,across))));
  vec2 slope=(relief.rg-.5)*1.97;
  normal=normalize(normal+scale*(slope.x*along+slope.y*across)*faceDirection);
  diffuseColor.rgb*=mix(.53,1.12,relief.b);
`,my=`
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
`,gy=`
  float stoneAge=.47*patina(metres*.49)+.28*patina(metres*.12)+.25*patina(metres*3.1);
  diffuseColor.rgb*=mix(vec3(.55,.53,.52),vec3(1.43,1.41,1.49),stoneAge);
  float moisture=1.-smoothstep(.0,1.34,vLocal.y+stoneAge*.68);
  diffuseColor.rgb*=1.-moisture*.44;
  diffuseColor.rgb*=mix(vec3(.79,.88,1.11),vec3(1.07,1.02,.92),smoothstep(.19,.87,vColor.r));
`,xy=`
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
`,vy=`
  vec2 floorUv=clamp((vLocal.xz-uExtent.xy)/uExtent.zw,0.,1.);
  vec3 shadowMapValue=texture2D(uGround,floorUv).rgb;
  float aoGround=clamp(shadowMapValue.g,.12,1.);
  diffuseColor.rgb*=mix(vec3(.036,.073,.102),vec3(1.05),aoGround*aoGround);
`,yy=`
  float gloss=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);
  vec3 polish=vec3(.094,.133,.16)*(.36+.34*wear+.34*tileID);
  outgoingLight+=aoGround*(caustic*(.27+.54*diffuseColor.rgb)+polish*gloss*(1.-line));
`,_y=`
  float brush=patina(vLocal.xz*.32);
  float wet=smoothstep(.37,.84,.79*brush+.21*patina(vLocal.xz*1.41));
  diffuseColor.rgb*=1.08-.31*wet;
`,My=`
  float shine=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.8);
  vec3 reflected=mix(vec3(.16,.233,.325),vec3(.048,.068,.142),uMode);
  float pools=shadowMapValue.b;
  outgoingLight+=aoGround*shine*(.04+wet*.91)*reflected;
  outgoingLight+=uMode*aoGround*pools*vec3(1.,.51,.155)*(.025+diffuseColor.rgb*1.49+shine*(.035+wet*.22));
`,by=`
  float depth=min(abs(vLocal.x+65.),abs(vLocal.z-20.));
  float landmark=(1.-smoothstep(25.,31.,abs(vLocal.z)))*(1.-smoothstep(57.,78.,abs(vLocal.x)));
  float column=mix(vLocal.x,vLocal.z,step(abs(vLocal.x+65.),abs(vLocal.z-19.)));
  float spread=max(.71,.8+.084*vLocal.y);
  float dist=abs(mod(column+5.23,9.95)-4.975)/spread;
  float pool=exp(-dist*dist*.49)*smoothstep(-2.,4.,vLocal.y);
  float taper=exp(-max(.0,vLocal.y-11.)*.035);
  float wash=(.25+1.12*pool)*taper*(.5+.5*landmark);
  outgoingLight+=diffuseColor.rgb*uMode*vec3(1.98,1.08,.38)*wash*(.69+.31*stoneAge);
`,Sy=`
  float lift=.5+.5*smoothstep(1.,23.,vLocal.y);
  float stripe=sin(.59*(vLocal.x+.55*vLocal.y)+1.2);
  float bright=pow(abs(stripe),3.)*lift;
  float shade=smoothstep(0.,6.,vLocal.y);
  outgoingLight*=mix(vec3(.63,.78,1.05),vec3(1.02,1.02,1.10),shade);
  outgoingLight+=diffuseColor.rgb*(vec3(.19,.217,.34)*bright+vec3(.098,.082,.062)*lift);
`,wy=`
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
`,Ty=`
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
`,Ay=`
  float warp=sin(vLocal.x*446.)*sin(vLocal.z*411.);
  float visible=1.-smoothstep(1.5,4.,length(cameraPosition-vLocal));
  float fibres=sin((vLocal.x+vLocal.z)*81.);
  diffuseColor.rgb*=.95+visible*(.19*warp+.08*fibres);
`,Ey=`
  vec2 grainUv=metres*vec2(1.1,13.);
  float woodgrain=patina(grainUv+patina(metres*2.7)*1.5);
  diffuseColor.rgb*=.76+.74*woodgrain;
  diffuseColor.rgb+=vec3(.019,.007,.002)*woodgrain;
`;function gd(i,e,t,n,r,s,o,a){let l=a==="street"||a==="aisle";a&&(i.customProgramCacheKey=()=>a+Number(r.interior)+ +!!n,i.onBeforeCompile=c=>{c.vertexShader=`varying vec3 vLocal;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vLocal=position;`),c.fragmentShader=my+c.fragmentShader,Object.assign(c.uniforms,{uSize:{value:o},uMode:t});let u=o?dy:"",h="";a==="lancet"?(u="#include <map_fragment>",h=wy):a==="glass"?(c.vertexShader=`varying vec2 vGameUv;
`+c.vertexShader.replace("vLocal=position;","vLocal=position;vGameUv=uv;"),c.fragmentShader=`varying vec2 vGameUv;
`+c.fragmentShader,h=Ty):a==="seat"?u=Ay:a==="timber"?u+=Ey:a==="jaumont"?(u+=gy,h=r.interior?Sy:by):l?(c.uniforms.uExtent={value:r.extent},c.uniforms.uGround={value:r.floor},c.fragmentShader=`uniform sampler2D uGround;uniform vec4 uExtent;
`+c.fragmentShader,u+=vy,a==="aisle"?(c.uniforms.uPrism={value:r.prism},c.fragmentShader=`uniform sampler2D uPrism;
`+c.fragmentShader,u+=xy,h=yy):(u+=_y,h=My),s.apply(c)):a.startsWith("flag")&&(c.vertexShader=`varying vec2 vGameUv;
`+c.vertexShader.replace("vLocal=position;","vLocal=position;vGameUv=uv;"),c.fragmentShader=`varying vec2 vGameUv;
`+c.fragmentShader,u=e==="FlagTex_France"?"diffuseColor.rgb*=vGameUv.x<.333?vec3(.022,.095,.35):vGameUv.x>.666?vec3(.73,.03,.068):vec3(1.);":"diffuseColor.rgb*=vGameUv.x<.5?vec3(.985):vec3(.018);"),c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",u).replace("#include <opaque_fragment>",h+`
#include <opaque_fragment>`),n&&(c.uniforms.uDetail={value:n},c.fragmentShader=`uniform sampler2D uDetail;
`+c.fragmentShader.replace("#include <normal_fragment_maps>",py))})}var Sn=Uint8Array,ms=Uint16Array,Cy=Int32Array,xd=new Sn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),vd=new Sn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ry=new Sn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),yd=function(i,e){for(var t=new ms(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new Cy(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},_d=yd(xd,2),Md=_d.b,Iy=_d.r;Md[28]=258,Iy[258]=28;var bd=yd(vd,0),Py=bd.b,rb=bd.r,Bu=new ms(32768);for(Mt=0;Mt<32768;++Mt)wi=(Mt&43690)>>1|(Mt&21845)<<1,wi=(wi&52428)>>2|(wi&13107)<<2,wi=(wi&61680)>>4|(wi&3855)<<4,Bu[Mt]=((wi&65280)>>8|(wi&255)<<8)>>1;var wi,Mt,Io=(function(i,e,t){for(var n=i.length,r=0,s=new ms(e);r<n;++r)i[r]&&++s[i[r]-1];var o=new ms(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new ms(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],u=e-i[r],h=o[i[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[Bu[h]>>l]=c}else for(a=new ms(n),r=0;r<n;++r)i[r]&&(a[r]=Bu[o[i[r]-1]++]>>15-i[r]);return a}),Po=new Sn(288);for(Mt=0;Mt<144;++Mt)Po[Mt]=8;var Mt;for(Mt=144;Mt<256;++Mt)Po[Mt]=9;var Mt;for(Mt=256;Mt<280;++Mt)Po[Mt]=7;var Mt;for(Mt=280;Mt<288;++Mt)Po[Mt]=8;var Mt,Sd=new Sn(32);for(Mt=0;Mt<32;++Mt)Sd[Mt]=5;var Mt;var Ly=Io(Po,9,1);var Dy=Io(Sd,5,1),Nu=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Jn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},zu=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Uy=function(i){return(i+7)/8|0},Fy=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Sn(i.subarray(e,t))};var Ny=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],$n=function(i,e,t){var n=new Error(e||Ny[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,$n),!t)throw n;return n},zy=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new Sn(0);var o=!t,a=o||e.i!=2,l=e.i;o&&(t=new Sn(r*3));var c=function(oe){var ke=t.length;if(oe>ke){var O=new Sn(Math.max(ke*2,oe));O.set(t),t=O}},u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,g=e.d,x=e.m,m=e.n,p=r*8;do{if(!d){u=Jn(i,h,1);var b=Jn(i,h+1,3);if(h+=3,b)if(b==1)d=Ly,g=Dy,x=9,m=5;else if(b==2){var T=Jn(i,h,31)+257,E=Jn(i,h+10,15)+4,I=T+Jn(i,h+5,31)+1;h+=14;for(var v=new Sn(I),y=new Sn(19),S=0;S<E;++S)y[Ry[S]]=Jn(i,h+S*3,7);h+=E*3;for(var L=Nu(y),A=(1<<L)-1,P=Io(y,L,1),S=0;S<I;){var F=P[Jn(i,h,A)];h+=F&15;var w=F>>4;if(w<16)v[S++]=w;else{var R=0,N=0;for(w==16?(N=3+Jn(i,h,3),h+=2,R=v[S-1]):w==17?(N=3+Jn(i,h,7),h+=3):w==18&&(N=11+Jn(i,h,127),h+=7);N--;)v[S++]=R}}var D=v.subarray(0,T),k=v.subarray(T);x=Nu(D),m=Nu(k),d=Io(D,x,1),g=Io(k,m,1)}else $n(1);else{var w=Uy(h)+4,_=i[w-4]|i[w-3]<<8,M=w+_;if(M>r){l&&$n(0);break}a&&c(f+_),t.set(i.subarray(w,M),f),e.b=f+=_,e.p=h=M*8,e.f=u;continue}if(h>p){l&&$n(0);break}}a&&c(f+131072);for(var H=(1<<x)-1,Z=(1<<m)-1,W=h;;W=h){var R=d[zu(i,h)&H],ee=R>>4;if(h+=R&15,h>p){l&&$n(0);break}if(R||$n(2),ee<256)t[f++]=ee;else if(ee==256){W=h,d=null;break}else{var ge=ee-254;if(ee>264){var S=ee-257,fe=xd[S];ge=Jn(i,h,(1<<fe)-1)+Md[S],h+=fe}var $=g[zu(i,h)&Z],re=$>>4;$||$n(3),h+=$&15;var k=Py[re];if(re>3){var fe=vd[re];k+=zu(i,h)&(1<<fe)-1,h+=fe}if(h>p){l&&$n(0);break}a&&c(f+131072);var ie=f+ge;if(f<k){var me=s-k,he=Math.min(k,ie);for(me+f<0&&$n(3);f<he;++f)t[f]=n[me+f]}for(;f<ie;++f)t[f]=t[f-k]}}e.l=d,e.p=W,e.b=f,e.f=u,d&&(u=1,e.m=x,e.d=g,e.n=m)}while(!u);return f!=t.length&&o?Fy(t,0,f):t.subarray(0,f)};var By=new Sn(0);var Oy=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&$n(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},ky=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function wd(i,e){var t=Oy(i);return t+8>i.length&&$n(6,"invalid gzip data"),zy(i.subarray(t,-8),{i:2},e&&e.out||new Sn(ky(i)),e&&e.dictionary)}var Vy=typeof TextDecoder<"u"&&new TextDecoder,Gy=0;try{Vy.decode(By,{stream:!0}),Gy=1}catch{}var Td=i=>document.getElementById("data-"+i);async function Lo(i){let e=Td(i);if(!e){let r=await fetch("./"+i);if(!r.ok)throw new Error("Donn\xE9es absentes \xB7 "+i);return new Uint8Array(await r.arrayBuffer())}let t=atob(e.textContent.trim()),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n}async function Ti(i){let e=await Lo(i+".gz"),t=e[0]===31&&e[1]===139?wd(e):e,r=4+new DataView(t.buffer,t.byteOffset,t.byteLength).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,r)));function o(a,[l,c]){return new a(t.buffer,t.byteOffset+r+l,c)}return{data:s,a:o}}async function Ad(i){let e="textures/"+i+".webp",t=Td(e);return t?"data:image/webp;base64,"+t.textContent.trim():"./"+e}function Hy(i,e,t,n,r){let s=e.length/3,o=new _o,a=new jt(1,1);o.index=a.index,o.setAttribute("position",a.getAttribute("position")),o.setAttribute("where",new zi(e,3)),o.instanceCount=s;let l=new on({uniforms:{uMode:n,uTick:r,church:{value:Number(t)}},depthWrite:!1,transparent:!0,blending:ai,side:dt,vertexShader:`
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
    }`}),c=new Ge(o,l);return c.frustumCulled=!1,c.renderOrder=3,i.add(c),c}function Wy(i){let e=new mt({color:5319963,shininess:16,specular:7753792}),t=new mt({color:15312461,shininess:47,specular:16373624}),n=[],r=[],s=new Xt,o=new Ke,a=new B,l=new B;function c(u,h,f,d,g,x){a.set(h,(d+g)/2,f),l.set(x,g-d,x),u.push(o.compose(a,s,l).clone())}for(let u of[-1.25,-.66,0,.66,1.25]){let h=-8+Math.sin(u)*1.055,f=6.12+Math.cos(u)*1.055;c(n,h,f,3.8,6.23,.084);for(let d of[4.1,4.32,5.86,6.02])c(r,h,f,d-.028,d+.028,.123),c(n,h,f,d+.028,d+.09,.15)}c(n,-8,6.12,6.72,9.23,.108);for(let[u,h]of[[.27,8.52],[.49,7.83],[.75,7.25],[1.68,6.08]])c(r,-8,6.12,h-.04,h+.03,u);for(let[u,h]of[[n,e],[r,t]]){let f=new Pn(new Ot(.96,1,1,16),h,u.length);u.forEach((d,g)=>f.setMatrixAt(g,d)),i.add(f)}}function Xy(i,e){let t=21,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=[];for(let a=0;a<2400;a++)r.push(-54+n()*74,.48+n()*12,n()*22-11);let s=new nt;s.setAttribute("position",new We(r,3));let o=new on({depthWrite:!1,transparent:!0,blending:ai,uniforms:{uTick:e},vertexShader:`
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
      void main(){gl_FragColor=vec4(1.,.86,.55,alpha*(1.-smoothstep(.0,.49,length(gl_PointCoord-.5))));}`});i.add(new or(s,o))}async function Ed(i,e,t,n){let r=e==="nef",[{data:s,a:o},a,l]=await Promise.all([Ti(e+"-lumiere"),n(e+"-ombre"),r?n("reflets"):null]);a.colorSpace=bn,a.wrapS=a.wrapT=ri;let c={value:0},u=new ht(...s.extent),h=Hy(i,o(Float32Array,s.flares),r,t,c);r&&(Wy(i),Xy(i,c));let f=matchMedia("(prefers-reduced-motion: reduce)").matches;return{interior:r,floor:a,prism:l,extent:u,tick:c,frame(d){c.value=f?0:d,h.visible=r||t.value>0}}}var je=(i,e,t,n)=>Math.hypot(i-t,e-n),bt=(i,e,t)=>Math.max(e,Math.min(t,i)),Et=(i,e,t,n)=>e+(i-e)*Math.exp(-t*n),Kn=i=>Math.atan2(Math.sin(i),Math.cos(i)),wn=(i,e,t,n)=>i+Kn(e-i)*(1-Math.exp(-t*n));async function Cd(i){let{data:e,a:t}=await Ti(i+"-sol"),n=t(Uint8Array,e.clearance),r=t(Int16Array,e.alt),s=1/e.step,o=(x,m)=>{let p=Math.round((x-e.x)*s),b=Math.round((m-e.z)*s);return p<0||b<0||p>=e.w||b>=e.h?-1:p+b*e.w},a=(x,m)=>!!n[o(x,m)];function l(x,m){let p=bt((x-e.x)*s,0,e.w-1.001),b=bt((m-e.z)*s,0,e.h-1.001),w=Math.floor(p)+Math.floor(b)*e.w,_=p%1,M=b%1;return((1-M)*(r[w]*(1-_)+r[w+1]*_)+M*(r[w+e.w]*(1-_)+r[w+1+e.w]*_))*.001}function c(x,m,p){let b=Math.max(1,Math.ceil(Math.hypot(m,p)*s*2));m/=b,p/=b;for(let w=0;w<b;w++){let _=x.x+m,M=x.z+p;a(_,M)?(x.x=_,x.z=M):a(x.x,M)&&(!a(_,x.z)||Math.abs(p)>Math.abs(m))?x.z=M:a(_,x.z)&&(x.x=_)}}function u(x,m,p,b,w){for(let _=.08;_<w;_+=e.step*.72)if(!a(x+p*_,m+b*_))return Math.max(.26,_+.042);return w}let h=-1,f,d;function g(x,m,p,b){let w=o(x,m),_=o(p,b);if(!n[_]||!n[w])return[p,b];let M=[1,-1,e.w,-e.w,e.w+1,e.w-1,-e.w+1,-e.w-1];if(h!==_){h=_,f??=new Uint8Array(n.length),d??=new Int32Array(n.length),f.fill(0),f[_]=9,d[0]=_;let S=0,L=1;for(;S<L;){let A=d[S++];for(let P=0;P<M.length;P++){let F=A+M[P];f[F]||!n[F]||P>=4&&(!n[A+Math.sign(M[P])*e.w]||!n[A+(M[P]%e.w===0?0:P%2?-1:1)])||(d[L++]=F,f[F]=P+1)}}}let T=S=>[e.x+S%e.w*e.step,e.z+Math.floor(S/e.w)*e.step],E=[p,b],I=w,v=!0,y=Math.ceil(je(x,m,p,b)*s*1.35);for(let S=1;S<y;S++)if(!a(x+(p-x)*S/y,m+(b-m)*S/y)){v=!1;break}if(v)return E;for(let S=1;S<=Math.ceil(4*s)&&I!==_&&f[I];S++){let L=f[I]-1;if(I-=M[L],S%3!==0)continue;let[A,P]=T(I),F=!0;for(let R=1;R<S;R++)if(!a(x+(A-x)*R/S,m+(P-m)*R/S)){F=!1;break}if(!F)break;E=[A,P]}return E}return{motion:c,clear:a,height:l,guidance:g,camera:u}}function Id(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new nt,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=Rd(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=Rd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Rd(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new ft(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var Kl=["le ruban bleu marine","le ruban orange","le ruban bleu ciel","la collerette pliss\xE9e bleu marine","la collerette pliss\xE9e orange","le m\xE9daillon Ambassadog"],qy=2042972,Yy=16750648,Zy=12178143,Ou=(i,e=0)=>new mt({color:i,emissive:e,specular:9079434,shininess:55,side:dt});function Jy(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.fillStyle="#fbfaf6",e.fillRect(0,0,256,256),e.strokeStyle="#f6c84c",e.lineWidth=7,e.lineJoin="round",e.beginPath(),e.moveTo(96,58),e.lineTo(104,32),e.lineTo(118,48),e.lineTo(128,28),e.lineTo(138,48),e.lineTo(152,32),e.lineTo(160,58),e.closePath(),e.stroke(),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#1f2c5c",e.font="italic 600 30px Georgia,serif",e.fillText("Les",128,80),e.font="800 40px system-ui,sans-serif",e.fillText("Ambassa",118,118),e.fillStyle="#f3a531",e.font="italic 800 44px Georgia,serif",e.fillText("dogs",166,154),e.fillStyle="#1f2c5c";for(let[n,r,s]of[[76,178,11],[59,161,6],[71,152,6],[83,152,6],[95,161,6]])e.beginPath(),e.arc(n,r,s,0,7),e.fill();e.font="700 30px system-ui,sans-serif",e.fillText("METZ",140,206);let t=new qt(i);return t.colorSpace=xt,t}function Pd(i,e,t,n=.003){let r=[],s=2*Math.PI*(i+e)/2/t*1.25;for(let a=0;a<t;a++){let l=2*Math.PI*a/t,c=(i+e)/2,u=new si(s,e-i,.0035);u.rotateY((a%2?1:-1)*.42),u.rotateZ(l-Math.PI/2),u.translate(Math.cos(l)*c,Math.sin(l)*c,n*(a%2)),r.push(u)}let o=Id(r);for(let a of r)a.dispose();return o}function Ld(i,e){let t=new Oi;return t.moveTo(-i/2,0),t.lineTo(i/2,0),t.lineTo(i/2,-e),t.lineTo(0,-e+i*.8),t.lineTo(-i/2,-e),t.closePath(),new lr(t)}function $l(i,{navy:e=!0,orange:t=!0,centre:n=!0,ribbons:r=[0,1,2]}={},s){let o=new lt,a=(c,u,h=0)=>{let f=new Ge(c,u);return f.position.z=h,f.castShadow=!0,o.add(f),f};e&&a(Pd(.62*i,i,24,.003*i/.045),s.navy,0),t&&a(Pd(.5*i,.8*i,20,.003*i/.045),s.orange,.005*i/.045),n&&(a(new Ln(.5*i,.07*i,8,32),s.navy,.008*i/.045),a(new Yn(.47*i,32),s.badge,.0095*i/.045),a(new Yn(.47*i,32),s.navy,-.001*i/.045).rotation.y=Math.PI);let l=[s.navy,s.orange,s.sky];for(let[c,u]of r.entries()){let h=a(Ld(.27*i,(2-.18*u)*i),l[u],-.004*i/.045-c*8e-4);h.position.set((u-1)*.18*i,-.55*i,h.position.z),h.rotation.z=(u-1)*.13,(o.userData.ribbons??=[]).push(h)}return o.userData.ribbons??=[],o}function Dd(){let i=new mt({map:Jy(),specular:2236962,shininess:25});return{navy:Ou(qy),orange:Ou(Yy),sky:Ou(Zy),badge:i}}var ku={position:[.1276,-.0151,0],quaternion:[.0043,.7071,-.0043,.7071],ribbonLean:.6};function Ud(i){let e=i.getObjectByName("Collerette"),t=Dd(),n=$l(.04,{},t);for(let o of n.userData.ribbons)o.rotation.x=ku.ribbonLean;n.position.fromArray(ku.position),n.quaternion.fromArray(ku.quaternion),e.add(n);let r=null,s=[t.navy,t.orange,t.sky,t.badge];return{show(o){o!==r&&(r=o,n.visible=o)},shine(o){for(let a of s)a.emissive.setHex(0).lerp(new we(16765562),o*.55)},visible:()=>!!r}}function Fd(i){let e=Dd(),t=.11;if(i<3){let n=new lt,r=[e.navy,e.orange,e.sky][i],s=new Ge(new Ln(.045,.012,6,28),r);s.scale.set(1,1.25,.3),s.position.y=.04,n.add(s);for(let o of[-1,1]){let a=new Ge(Ld(.032,.13),r);a.position.set(o*.018,0,0),a.rotation.z=o*.32,n.add(a)}return n}return i===3?$l(t,{orange:!1,centre:!1,ribbons:[]},e):i===4?$l(t*.8,{navy:!1,centre:!1,ribbons:[]},e):$l(t,{navy:!1,orange:!1,ribbons:[]},e)}var ui=[{name:"place",label:"Place d\u2019Armes",short:"La place",home:[-45,48,-.394],finds:[[-38.3,45.22],[-26,37.4],[-73.3,6.6]],gate:[-72.8,0],ambassadog:[[-12,60.4],[22,52],[-90,-14]]},{name:"nef",label:"Cath\xE9drale Saint-\xC9tienne",short:"La nef",home:[-52.25,0,0],finds:[[-43.5,0],[-38,-11.2],[1.5,0]],gate:[-56,0],ambassadog:[[-30,-8.5],[8,14],[8,-14]],meet:[18,0]}];function $y(){let i=document.createElement("canvas");i.width=i.height=192;let e=i.getContext("2d");e.translate(96,96);let t=e.createRadialGradient(0,0,0,0,0,96);t.addColorStop(0,"rgba(255,235,144,.92)"),t.addColorStop(.32,"rgba(255,191,44,.53)"),t.addColorStop(.7,"rgba(249,152,45,.13)"),t.addColorStop(1,"rgba(255,161,46,0)"),e.fillStyle=t,e.fillRect(-96,-96,192,192);let n=new qt(i);return n.colorSpace=xt,n}function Nd(i,e,t,n=!1){let r=n===2,s=ui[e],o=[],a=new mt({color:16361001,emissive:10439947,specular:16770758,shininess:30}),l=new vt({color:16773048}),c=new vt({color:9323800}),u=new Ot(.129,.129,.034,40).rotateX(Math.PI/2),h=new Ln(.124,.009,6,40),f=new zt(1,12,8),d=new po(.193,.201,36).rotateX(-Math.PI/2),g=new Ni({map:$y(),transparent:!0,opacity:.76,depthWrite:!1,blending:ai}),x=new fo(.012,0);function m(L,A,P,F=0,R=0,N=0){let D=new Ge(A,P);return D.position.set(F,R,N),L.add(D),D}let p=L=>{let[A,P]=L;if(i.nav.clear(A,P))return L;for(let F=.1;F<=4;F+=.1)for(let R=0;R<32;R++){let N=A+F*Math.cos(R*Math.PI/16),D=P+F*Math.sin(R*Math.PI/16);if(i.nav.clear(N,D))return[N,D]}throw new Error("Rep\xE8re inaccessible \xB7 "+L.join(" "))},b=new mt({color:16758049,emissive:9449472,specular:16771703,shininess:22}),w=new pn({color:7850041,emissive:1189892}),_=new pn({color:6765856}),M=new zt(.129,28,21),T=M.attributes.position,E=[];for(let L=0;L<T.count;L++){let A=new we(16738625).lerp(new we(16777165),kt.clamp(.56+T.getY(L)*3+T.getX(L)*3,0,1));E.push(A.r,A.g,A.b)}M.setAttribute("color",new We(E,3)),b.vertexColors=!0;for(let[L,A]of(r?s.ambassadog:n>=3||n&&e?[]:s.finds).entries()){let[P,F]=p(A),R=new lt,N=new lt;if(R.name=r?"Cocarde \xB7 "+Kl[L+e*3]:(n?"Mirabelle ":"M\xE9daille ")+(1+L+e*3),R.position.set(P,i.nav.height(P,F)+.021,F),i.root.add(R),R.add(N),r)N.add(Fd(L+e*3));else if(n){let Z=m(N,M,b);Z.scale.y=1.09;let W=m(N,new Ot(.007,.009,.094,9),_,.012,.165,0);W.rotation.z=-.31;let ee=m(N,f,w,-.048,.19,0);ee.scale.set(.088,.032,.05),ee.rotation.z=-.36,ee.rotation.x=.54}else m(N,u,a);for(let Z of n?[]:[-1,1]){m(N,h,l,0,0,Z*.018);for(let[W,ee,ge,fe]of[[0,-.027,.049,.04],[-.056,.016,.018,.024],[-.022,.052,.017,.024],[.022,.052,.017,.024],[.056,.016,.018,.024]]){let $=m(N,f,c,W,ee,Z*.019);$.scale.set(ge,fe,.006),$.rotation.z=-W*6}}let D=m(R,d,new vt({color:16764531,side:dt,transparent:!0,opacity:.87})),k=new sr(g);R.add(k),k.scale.setScalar(.85);let H=Array.from({length:6},()=>m(R,x,l));o.push({key:L+e*3,x:P,z:F,g:R,coin:N,halo:k,circle:D,sparks:H})}function I(L){for(let{key:A,g:P,coin:F,halo:R,circle:N,sparks:D}of o){if(P.visible=!t.has(A),!P.visible)continue;let k=L+A*.73;R.position.y=F.position.y=.36+.045*Math.sin(k*2.7),F.rotation.y=k*1.83,N.scale.setScalar(1+Math.sin(3*k)*.12);for(let[H,Z]of D.entries()){let W=k*2+H*2.4;Z.position.set(Math.cos(W)*.168,.35+.21*Math.sin(W*.68),Math.sin(W)*.17),Z.scale.setScalar(.66+.57*Math.sin(k*4+H)),Z.scale.y*=1.53}}}let v=p(s.gate);function y(L,A){if(n===1&&e===1)return{x:-38,z:0,key:-2,dist:je(L,A,-38,0)};if(r&&e===1&&o.every(R=>t.has(R.key))){let[R,N]=s.meet;return{x:R,z:N,key:-2,dist:je(L,A,R,N)}}let P=null,F=1/0;for(let R of o){if(t.has(R.key))continue;let N=je(R.x,R.z,L,A);N<F&&(P=R,F=N)}return P?{x:P.x,z:P.z,key:P.key,dist:F}:{x:v[0],z:v[1],key:-1,dist:je(L,A,...v)}}function S(){g.map.dispose();for(let{g:L}of o)L.traverse(A=>{for(let P of[A.material].flat())P?.map?.dispose()})}return{animate:I,nearest:y,items:o,gate:v,dispose:S}}function Ky(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.scale(2,2);function n(o,a,l,c,u){t.save(),t.translate(o,a),t.rotate(l);let h=112+Math.floor(143*i());t.fillStyle="rgb("+h+","+h+","+h+")",t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-u,-c*.18,-u*.4,-c*.88,0,-c),t.bezierCurveTo(u*.64,-c*.63,u*.81,-c*.23,0,0),t.fill(),t.beginPath(),t.moveTo(0,0),t.lineTo(0,-c*.88),t.strokeStyle="rgba(255,235,173,.34)",t.lineWidth=.85,t.stroke(),t.restore()}function r(o,a,l,c,u){let h=u?5:7,f=o,d=a;for(let g=1;g<=h;g++){l+=.27*(i()-.5);let x=f+Math.sin(l)*c/h,m=d-Math.cos(l)*c/h;t.strokeStyle=u?"#8f865b":"#65533d",t.lineWidth=(1.2+1.9*(1-g/h))*(u?.63:1),t.beginPath(),t.moveTo(f,d),t.lineTo(x,m),t.stroke();for(let p of[-1,1]){let b=l+p*(.4+.84*i());u===0&&g!==h?r(x,m,b,46+53*i()-g*3,1):(n(x,m,b,16+17*i(),10+8*i()),i()<.74&&n(f,d,b+.7*p,13+16*i(),9+7*i()))}f=x,d=m}n(f,d,l,22,17)}r(128,251,-.11,198,0),r(132,247,.41,154,0);let s=new qt(e);return s.colorSpace=xt,s}function zd(i,e,t){if(!e.length)return;let n=147,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),s=Ky(r),o=(...d)=>new B(...d),a=d=>new we(d),l=o(0,1,0),c=new Xt,u=new Xt,h=new Ot(.6,1,1,6,1,!0).toNonIndexed(),f=new uo(1,1);for(let d of[2,3]){let M=function(L,A,P,F,R=1){L.p.push(A.x,A.y,A.z),L.n.push(P.x,P.y,P.z),L.c.push(F.r*R,F.g*R,F.b*R)},T=function(L,A,P){let F=A.clone().sub(L),R=F.length(),N=L.clone().lerp(A,.5);u.setFromUnitVectors(l,F.normalize());let D=o(),k=o(),H=h.attributes.position;for(let Z=0;Z<H.count;Z++)D.fromBufferAttribute(H,Z).multiply(o(P,R,P)).applyQuaternion(u).add(N),k.fromBufferAttribute(h.attributes.normal,Z).applyQuaternion(u),M(b,D,k,a(5323050),.72+.35*r())},E=function(L,A,P){let F=f.attributes.position,R=o(),N=o(),D=o(A,.89*A,A);for(let k=0;k<F.count;k++)R.fromBufferAttribute(F,k),N.copy(R),R.multiply(D).multiplyScalar(1+.12*Math.sin(R.x*17+R.y*23-R.z*11)).add(L),N.addScaledVector(R.clone().sub(m).normalize(),.75).normalize(),M(b,R,N,P,.72+.18*r()+.18*N.y)},I=function(L,A,P,F,R){c.setFromUnitVectors(l,A);let N=o(1,0,0).applyQuaternion(c).applyAxisAngle(A,Math.PI*r()).multiplyScalar(P);for(let[D,k]of[[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]]){let H=L.clone().addScaledVector(N,D-.5).addScaledVector(A,(k-.35)*F),Z=H.clone().sub(m).normalize().lerp(A,.32).normalize();M(w,H,Z,R,.56+k*.62),w.uv.push(D,k)}},y=function(L,A){let P=new nt;for(let[R,N]of[["position",L.p],["color",L.c],["normal",L.n],["uv",L.uv]])N&&P.setAttribute(R,new We(N,R==="uv"?2:3));let F=new Pn(P,A,_.length);for(let[R,[N,D]]of _.entries())F.setMatrixAt(R,N),F.setColorAt(R,D);F.castShadow=!0,F.receiveShadow=!0,i.add(F)},g=e.filter(L=>L[0]===d);if(!g.length)continue;let x=d===2,m=o(0,x?4.12:.38,0),p=x?1.87:.59,b={p:[],c:[],n:[]},w={p:[],c:[],n:[],uv:[]},_=g.map(([,L,A,P,F,R,N])=>[new Ke().makeRotationY(r()*Math.PI*2).scale(o(F*(.96+.12*r()),R*(.9+.23*r()),N*(.95+.13*r()))).setPosition(L,A,P),new we().setRGB(.82+.34*r(),.91+.19*r(),.83+.18*r())]);if(x){T(o(0,-.55,0),o(.08,3.8,.08),.158);for(let L=0;L<9;L++){let A=2.4*L,P=o(.05,1.72+.18*L,.04),F=o(Math.cos(A)*.67,2.55+.18*L,Math.sin(A)*.67);T(P,F,.093);for(let R of[-1,1])T(F,o(Math.cos(A+R*.31)*1.31,F.y+.68+r()*.44,Math.sin(A+R*.31)*1.31),.049)}}E(m,p*.61,a(1783330));let v=x?42:16;for(let L=0;L<v;L++){let A=2*(L+.54)/v-1,P=2.399963*L+r()*.34,F=Math.sqrt(1-A*A),R=o(F*Math.cos(P),A*(x?1.19:.76),F*Math.sin(P)),N=R.clone().multiplyScalar(p*(.71+.2*r())).add(m),D=p*(.21+.19*r()),k=a(1653033).lerp(a(9218619),.22+.14*A+.12*r());(x||L%2===0)&&E(N,D*.64,k);let H=R.normalize();for(let Z=0;Z<(x?12:6);Z++){let W=o(r()*2-1,r()*2-1,r()*2-1).normalize(),ee=H.clone().addScaledVector(W,1.42).normalize(),ge=N.clone().addScaledVector(W,D*.83).addScaledVector(H,D*.56),fe=p*(.39+.264*r()),$=a(2647622).lerp(a(12962373),.1+A*.12+.4*r());I(ge,ee,fe,fe*(.88+.23*r()),$)}}y(b,new pn({vertexColors:!0}));let S=new pn({vertexColors:!0,map:s,alphaTest:.39,side:dt});S.onBeforeCompile=L=>{L.uniforms.uBreeze=t,L.vertexShader=`uniform float uBreeze;
`+L.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       vec3 place=instanceMatrix[3].xyz;
       transformed.x+=.025*uv.y*uv.y*sin(position.y*3.+position.x*1.6+uBreeze*1.63+place.z*.5);
       transformed.z+=.012*uv.y*uv.y*cos(uBreeze*1.57+place.x+position.z*2.);
     `),L.fragmentShader=L.fragmentShader.replace("#include <opaque_fragment>",`
       outgoingLight+=diffuseColor.rgb*vec3(.11,.15,.087);
       #include <opaque_fragment>
     `)},y(w,S)}h.dispose(),f.dispose()}function Bd(i,e){let n=[[-34.02,52.74],[-32.84,52.95],[-33.46,51.92],[-31.35,51.35],[-44.84,40.93],[-43.62,39.61],[-42.55,40.25],[-78.7,3.54],[-79.65,4.35]].filter(m=>e.clear(...m)).map(([m,p],b)=>({x:m,z:p,ox:m,oz:p,heading:b*4.283,seed:b*.917,fly:-1,rest:0,walk:0,ground:e.height(m,p)})),r=new Pn(new zt(1,10,7),new mt({color:16777215,specular:2105641,shininess:16}),34*n.length);r.frustumCulled=!1,r.receiveShadow=!0;let s=new Pn(new jt(1,1).rotateX(-Math.PI/2),new vt({color:1644324,transparent:!0,opacity:.57,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),n.length);s.material.onBeforeCompile=m=>{m.vertexShader=`varying vec2 vFeet;
`+m.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFeet=uv;`),m.fragmentShader=`varying vec2 vFeet;
`+m.fragmentShader.replace("#include <opaque_fragment>",`
       diffuseColor.a*=1.-smoothstep(.06,.51,distance(vFeet,vec2(.5)));
       #include <opaque_fragment>
     `)},s.frustumCulled=!1,i.add(r,s);let o=new Ct,a=new Ct,l=new Ke,c=new we,u=0,h=0,f=0;function d(m,p,b,w,_,M,T,E=0,I=0,v=0){o.position.set(m,p,b),o.scale.set(w,_,M),o.rotation.set(v,I,E,"YXZ"),o.updateMatrix(),l.multiplyMatrices(a.matrix,o.matrix),r.setMatrixAt(h,l),u||r.setColorAt(h,c.set(T)),h++}function g(m,p,b,w){let _=Math.atan2(m.z-p.z,m.x-p.x);for(let M=0;M<14;M++){let T=(M%2?-1:1)*M*.265+.36*Math.sin(m.seed*3),E=_+T,I=4.9+1.94*Math.cos(m.seed*3.47),v=m.x+Math.cos(E)*I,y=m.z+Math.sin(E)*I;if(je(v,y,m.ox,m.oz)>11||!e.clear(v,y))continue;let S=!0;for(let L=1;L<10;L++)e.clear(m.x+(v-m.x)*L/10,m.z+(y-m.z)*L/10)||(S=!1);if(S){m.startX=m.x,m.startZ=m.z,m.tx=v,m.tz=y,m.a=E,m.fly=b+.026*w+.044*(1+Math.cos(m.seed*7)),m.duration=1.38+I*.094;return}}}function x(m,p,b,w){if(r.visible=s.visible=b,!b)return;let _=bt(m-u,0,.085);h=f=0;for(let[M,T]of n.entries()){let E=je(p.x,p.z,T.x,T.z);m>T.rest&&T.fly<0&&E<(w?10:1.55)&&g(T,p,m,E);let I=m+T.seed*8,v=0,y=0,S=0;if(T.fly>=0&&m>=T.fly){let H=bt((m-T.fly)/T.duration,0,1),Z=H*H*(3-2*H);T.heading=wn(T.heading,T.a,13,_),T.x=T.startX+(T.tx-T.startX)*Z,T.z=T.startZ+(T.tz-T.startZ)*Z,v=(1.34+.42*Math.cos(T.seed))*Math.sin(Math.PI*H),y=Math.min(1,v*3.1),f++,H===1&&(T.fly=-1,T.rest=m+1.6)}else if(T.fly<0&&Math.sin(I*1.7)>.49){T.heading+=_*.51*Math.sin(I);let H=T.x+.195*_*Math.cos(T.heading),Z=T.z+.195*_*Math.sin(T.heading);e.clear(H,Z)&&je(H,Z,T.ox,T.oz)<9?(T.x=H,T.z=Z,S=1,T.walk+=_*14):T.heading+=_*2.7}let L=e.height(T.x,T.z);o.position.set(T.x,L+.007,T.z),o.rotation.set(0,-T.heading,0),o.scale.set(.55+.16*v,1,.34+.06*v),o.updateMatrix(),s.setMatrixAt(M,o.matrix);let A=Math.sin(T.walk);a.position.set(T.x,L+v,T.z),a.rotation.set(0,-T.heading,0),a.scale.setScalar(1.09+.066*Math.sin(T.seed*4)),a.updateMatrix();let P=Math.pow(.5+.5*Math.sin(I*4.52),5)*(1-S)*(1-y),F=.126+.007*S*Math.abs(A),R=.012*S*A,N=[8818595,10989239,6910849,12041667][M%4];d(-.018,F,0,.147,.079,.077,N,.2),d(-.138,F-.007,0,.108,.015,.057,3883341,.02),d(.067+P*.017,F+.036-.069*P,0,.053,.077,.05,4153959,-.47-P*.79),d(.077+P*.031,F+.06-.11*P,0,.048,.045,.045,5522532,-.31);let D=.099+.051*P+R,k=F+.102-.17*P-.031*y;d(D,k,0,.052,.045,.043,4279387),d(D+.05,k-.009-.015*P,0,.032,.011,.013,3352885,-.17-.61*P),d(D+.044,k-.002-.016*P,0,.015,.009,.012,14998986);for(let H of[-1,1]){d(D+.022,k+.009,H*.037,.0095,.0095,.005,16098615),d(D+.023,k+.009,H*.04,.006,.006,.003,1249045);let Z=H*S*A,W=Math.max(0,H*Math.cos(T.walk))*S*.026,ee=.024*Z-.039*y;d(ee,.042+W+.052*y,H*.026,.006,.039,.006,12800838,-.13-.6*y),d(ee+.01,.009+W+.072*y,H*.026,.027,.005,.006,12538690);let ge=.37+.99*Math.sin(I*35.4),fe=(Math.PI*.5-.32)*(1-y),$=.113*y*Math.sin(ge),re=.068+.073*y*Math.cos(ge);d(-.035+.01*y,F+.022+$,H*re,.118,.049-.029*y,.025+.082*y,N,.11,0,H*-ge*y);for(let ie=0;ie<5;ie++){let me=.05+ie*.013,he=.012*ie,oe=re+.01+y*(.075+he)*Math.cos(ge);d(-.084-ie*.017+.058*y,F+.009+$+y*(.086+he)*Math.sin(ge),H*oe,me,.009,.019,ie===2||ie===4?3423047:6120822,.14,H*(.5*Math.PI-fe),-H*ge*y)}}}r.count=h,r.instanceMatrix.needsUpdate=s.instanceMatrix.needsUpdate=!0,!u&&r.instanceColor&&(r.instanceColor.needsUpdate=!0),u=m}return{update:x,flight:()=>f}}function gs(i,e,t,n){let r=document.createElement("canvas");r.width=e,r.height=t,i(r.getContext("2d"));let s=new qt(r);s.colorSpace=xt;let o=new sr(new Ni({map:s,transparent:!0,depthWrite:!1}));return o.scale.set(n*e/t,n,1),o.renderOrder=3,o}function jl(i){return gs(e=>{e.fillStyle="rgba(33,43,39,.82)",e.beginPath(),e.roundRect(4,4,248,88,44),e.fill(),e.fillStyle="#ffcb78",e.font="600 52px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,128,50)},256,96,.11)}function Od(){let i=new zt(1,22,16),e=s=>{let o=new mt({color:s,specular:1315087,shininess:7});return o.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
        float silk = pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.6);
        outgoingLight += diffuseColor.rgb*silk*.16;
        #include <opaque_fragment>
      `)},o},t=(s,o=60)=>new mt({color:s,specular:10129290,shininess:o});function n(s,o,a,l,c,u,h=u,f=u,d=0,g=0,x=0){let m=new Ge(i,o);return m.position.set(a,l,c),m.scale.set(u,h,f),m.rotation.set(d,g,x),m.castShadow=!0,s.add(m),m}function r(s,o,a,l){let c=new lt;return c.position.set(o,a,l),s.add(c),c}return{mat:e,shiny:t,blob:n,joint:r,pink:new mt({color:14185338,specular:4206640,shininess:40}),shine:new vt({color:16777215})}}function Un(i,{mat:e,colour:t,fur:n,ring:r=24,steps:s=6,q:o=1,z:a=0}){let l=new Bi(i.map(I=>new B(I.p[0],I.p[1],a)),!1,"centripetal"),c=i.length,u=(c-1)*s+1,h=r,f=[],d=[],g=[],x=[],m=new B,p=new we,b=I=>I*I*(3-2*I),w=I=>Math.sign(I)*Math.pow(Math.abs(I),o),_=I=>{let v=I*(c-1),y=Math.min(c-2,Math.floor(v)),S=b(v-y),L=i[y],A=i[y+1],P=F=>(L[F]??L.w)*(1-S)+(A[F]??A.w)*S;return[P("w"),P("up"),P("dn")]},M=(I,v,y,S,L,A)=>{m.set(I,v,y),f.push(I,v,y),p.set(t?t(S,L,A,m):16777215),d.push(p.r,p.g,p.b),g.push(n?n(S,L,A,m):0)};for(let I=0;I<u;I++){let v=I/(u-1),y=l.getPoint(v),S=l.getTangent(v),[L,A,P]=_(v),F=-S.y,R=S.x;for(let N=0;N<h;N++){let D=2*Math.PI*N/h,k=Math.sin(D),H=Math.cos(D),Z=k>0?A:P;M(y.x+F*w(k)*Z,y.y+R*w(k)*Z,y.z+w(H)*L,v,k,H)}}for(let I=0;I<u-1;I++)for(let v=0;v<h;v++){let y=I*h+v,S=I*h+(v+1)%h,L=y+h,A=S+h;x.push(y,L,S,S,L,A)}for(let[I,v]of[[0,!0],[u-1,!1]]){let y=l.getPoint(I/(u-1)),S=f.length/3;M(y.x,y.y,y.z,I/(u-1),0,0);for(let L=0;L<h;L++){let A=I*h+L,P=I*h+(L+1)%h;v?x.push(S,A,P):x.push(S,P,A)}}let T=new nt;T.setAttribute("position",new We(f,3)),T.setAttribute("color",new We(d,3)),T.setAttribute("fur",new We(g,1)),T.setIndex(x),T.computeVertexNormals();let E=new Ge(T,e);return E.castShadow=!0,E}function Do({shells:i=0,shine:e=6,density:t=420,tip:n=1.1}={}){let r=l=>{let c=new mt({vertexColors:!0,specular:1577484,shininess:e,transparent:!1,alphaTest:0});return c.onBeforeCompile=u=>{u.uniforms.shellK={value:l},u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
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
          #include <opaque_fragment>`)},c.customProgramCacheKey=()=>"coat"+t+n,c},s=r(0),o=[];for(let l=1;l<=i;l++)o.push(r(l/i));return{skin:s,layers:o,furry:l=>{let c=[];for(let u of o){let h=new Ge(l.geometry,u);h.renderOrder=1,l.add(h),c.push(h)}return c}}}function vr(i,e,t,n,r=0){i.updateWorldMatrix(!0,!0);let s=i.localToWorld(new B(...t)),a=i.localToWorld(new B(...n)).clone().sub(s).normalize(),l=new Mo(s,a).intersectObject(e,!1)[0];return l?i.worldToLocal(l.point.addScaledVector(a,r)):new B(...n)}function tc(i,e,t,n,r,s){let o=[],a=[],l=i.length,c=new B;for(let f=0;f<l;f++)for(let[d,g]of[[-1,-1],[1,-1],[1,1],[-1,1]])c.copy(i[f]).addScaledVector(e[f],d*n/2).addScaledVector(t[f],g*r/2),o.push(c.x,c.y,c.z);let u=s?l:l-1;for(let f=0;f<u;f++){let d=4*f,g=4*((f+1)%l);for(let x=0;x<4;x++){let m=d+x,p=d+(x+1)%4,b=g+(x+1)%4,w=g+x;a.push(m,w,p,p,w,b)}}s||a.push(0,1,2,0,2,3,4*l-4,4*l-2,4*l-3,4*l-4,4*l-1,4*l-2);let h=new nt;return h.setAttribute("position",new We(o,3)),h.setIndex(a),h.computeVertexNormals(),h}var Ql={c:[.03,.27],tilt:0,r:[.134,.149,.174,.184,.184,.174,.149,.128,.133,.133,.132,.132,.126,.131,.124,.129],k:.9},ec={c:[.15,.29],tilt:.6,r:[.152,.147,.138,.133,.131,.136,.143,.152,.158,.16,.161,.152,.155,.154,.155,.161],k:.9};function kd({c:i,tilt:e,r:t,k:n},r=56){let s=new B(Math.cos(e),Math.sin(e),0),o=new B(-Math.sin(e),Math.cos(e),0),a=new B(0,0,1),l=new B(i[0],i[1],0),c=g=>{let x=((g+Math.PI)/(2*Math.PI)*16-.5+16)%16,m=Math.floor(x),p=x-m,b=p*p*(3-2*p);return n*(t[m%16]*(1-b)+t[(m+1)%16]*b)},u=[],h=[],f=[];for(let g=0;g<r;g++){let x=-Math.PI+2*Math.PI*g/r,m=a.clone().multiplyScalar(Math.cos(x)).addScaledVector(o,Math.sin(x));u.push(l.clone().addScaledVector(m,c(x))),h.push(s),f.push(m)}return{points:u,side:h,out:f,at:g=>l.clone().addScaledVector(a.clone().multiplyScalar(Math.cos(g)).addScaledVector(o,Math.sin(g)),c(g)),normal:s,up:o}}function jy(i,e,t,n,r,s=12){let o=[],a=[],l=[],c=e.clone().sub(i).normalize(),u=new B().crossVectors(c,new B(0,0,1)).normalize();u.dot(t)<0&&u.negate();for(let h=0;h<s;h++){let f=h/(s-1);o.push(i.clone().lerp(e,f).addScaledVector(u,t.length()*Math.sin(Math.PI*f))),a.push(new B(0,0,1)),l.push(u)}return tc(o,a,l,n,r,!1)}function Vd(i,e,t=.82,n=-.012){let r=i.getObjectByName("Dos"),s=i.getObjectByName("Collerette");i.updateMatrixWorld(!0);let o=new mt({color:e,specular:5583650,shininess:28}),a=new mt({color:15262940,specular:16777215,shininess:90}),l=(d,g,x)=>{let m=new Ge(g,x);return m.matrix.copy(d.matrixWorld).invert(),m.matrix.decompose(m.position,m.quaternion,m.scale),m.castShadow=!0,d.add(m),m},c=kd({...Ql,c:[Ql.c[0],Ql.c[1]+n],k:Ql.k*t}),u=kd({...ec,c:[ec.c[0],ec.c[1]+n],k:ec.k*t});l(r,tc(c.points,c.side,c.out,.032,.009,!0),o),l(r,tc(c.points,c.side,c.out,.008,.0105,!0),a),l(s,tc(u.points,u.side,u.out,.026,.009,!0),o);let h=c.at(Math.PI/2),f=u.at(Math.PI/2);l(r,jy(h,f,new B(0,.008,0),.026,.009),o)}var Uo=Math.PI;function Gd(i){for(let e of i.root.children){if(!e.isSkinnedMesh)continue;e.name="Arry";let t=e.geometry.getAttribute("color"),n=e.geometry.getAttribute("position"),r=new we,s=new we,o=kt.smoothstep;for(let a=0;a<t.count;a++){let l=n.getX(a),c=n.getY(a),u=n.getZ(a),h=o(l,.12,.2)*o(c,.11,.16)*(1-o(c,.3,.345))*(1-o(Math.abs(u),.06,.11));if(h<=0)continue;r.fromBufferAttribute(t,a);let f=o(r.r/Math.max(r.g,.004),1.35,1.9)*o(r.r,.02,.05),d=kt.clamp(r.r/.16,.38,1.12);s.setRGB(.76*d,.74*d,.7*d),r.lerp(s,h*f),t.setXYZ(a,r.r,r.g,r.b)}t.needsUpdate=!0}return i.root.name="Arry",Vd(i.root,12855850),i.root.scale.setScalar(.94),i}function Hd(i,e,t,n,r,s){let o="Arry",a=r.root,l=new Ge(new Yn(.2,24).rotateX(-Uo/2),new vt({color:1644324,transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));l.scale.set(1.3,1,.7);let c=jl(o),u=gs(W=>{W.fillStyle="#ff5a6e",W.font="200px serif",W.textAlign="center",W.textBaseline="middle",W.fillText("\u2665",128,140)},256,256,.2);u.visible=!1,i.add(a,l,c,u);let h={sitting:!1,lookUp:!1,charge:0,bounce:0},f=[[-39,45],[-38.5,50],[-41,52],[-36,46.5],[-42,46]],d=[...f.find(W=>e.clear(...W))||f[0]],g={x:d[0],z:d[1]},x=-Uo/2,m=0,p=0,b=0,w=1,_="idle",M=0,T=null,E=0,I=-9,v=-9,y=0,S=!1,L=!1;function A(W,ee){_=W,M=ee}function P(W){if(W<E)return null;if(!T||je(g.x,g.z,...T)<.25){if(T)return T=null,E=W+1.5+2.5*Math.random(),null;for(let ee=0;ee<8;ee++){let ge=Math.random()*2*Uo,fe=.8+2.6*Math.random(),$=[d[0]+Math.cos(ge)*fe,d[1]+Math.sin(ge)*fe];if(e.clear(...$)){T=$;break}}if(!T)return null}return Math.atan2(T[1]-g.z,T[0]-g.x)}function F(W){let ee=Math.atan2(g.z-W.z,g.x-W.x)+.75*w,ge=je(g.x,g.z,...d);if(ge>9){let fe=Math.atan2(d[1]-g.z,d[0]-g.x);ee=fe+Kn(ee-fe)*bt(1-(ge-9)/4,0,1)}return ee}function R(W,ee,ge,fe=9){if(m=Et(m,ge,ge>m?5:8,W),ee!=null&&(x=wn(x,ee,fe,W)),m<.01)return;let $=g.x,re=g.z,ie=m*W;e.motion(g,Math.cos(x)*ie,Math.sin(x)*ie),je($,re,g.x,g.z)<ie*.35&&(w=-w,x+=w*1.4*W*8)}function N(W){I=W,t.pal()}let D=(W,ee,ge,fe)=>{let $=Math.ceil(je(W,ee,ge,fe)/.4);for(let re=0;re<=$;re++)if(!e.clear(W+(ge-W)*re/$,ee+(fe-ee)*re/$))return!1;return!0};function k(W,ee){for(let ge of[7,5.5,4])for(let fe of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4,Uo]){let $=ee+Uo+fe,re=W.x+Math.cos($)*ge,ie=W.z+Math.sin($)*ge;if(D(re,ie,W.x,W.z))return g.x=re,g.z=ie,x=Math.atan2(W.z-ie,W.x-re),!0}return!1}function H(W,ee,ge,fe){if(_!=="idle"&&_!=="tired"&&_!=="come"){n(o+" est d\xE9j\xE0 l\xE0, il joue avec toi !",2.2);return}if(d[0]=ee.x,d[1]=ee.z,T=null,fe>8&&!k(ee,ge)&&fe>16){n(o+" ne trouve pas le chemin. Retourne sur la place !",2.6);return}A("come",W),t.pal(),n(o+" arrive en courant !",2.2)}function Z(W,ee,ge,fe,$,re=0,ie=!1){if(a.visible=l.visible=fe,!fe){c.visible=u.visible=!1,_!=="idle"&&(A("idle",ee),g.x=d[0],g.z=d[1],m=0);return}W=Math.min(W,.05);let me=je(ge.x,ge.z,g.x,g.z),he=Math.atan2(ge.z-g.z,ge.x-g.x);S&&(S=!1,H(ee,ge,re,me)),L&&!ie&&_==="pose"&&(A("idle",ee),v=ee+16),L=ie;let oe=ee-M,ke=0;if(_!=="idle"&&_!=="come"&&me>16&&(A("idle",ee),T=null,n(o+" reste par ici. Appuie sur \xAB "+o+" \xBB en haut pour l\u2019appeler !",3)),_==="idle"){let Q=P(ee);R(W,Q,Q==null?0:.55,4),p=Et(p,0,6,W),me<2.6&&ee-v>4&&(A(ie?"pose":"invite",ee),T=null,N(ee),n(ie?o+" prend la pose avec Marlow. Clic !":y?o+" veut encore jouer ! Attrape-le !":"Voici "+o+", le copain de Marlow ! Il veut jouer \xE0 chat : attrape-le !",3.2))}else if(_==="come"){ke=1;let Q=ge.x+Math.cos(re)*1.5,de=ge.z+Math.sin(re)*1.5;e.clear(Q,de)||(Q=ge.x,de=ge.z);let se=je(g.x,g.z,Q,de);R(W,Math.atan2(de-g.z,Q-g.x),se>1.2?3.3:se>.4?1.2:0,8),p=Et(p,0,10,W),(se<.45||me<.9||oe>9)&&(A(ie?"pose":"invite",ee),N(ee),v=ee,n(ie?o+" prend la pose avec Marlow. Clic !":y?o+" veut encore jouer ! Attrape-le !":"Voici "+o+", le copain de Marlow ! Il veut jouer \xE0 chat : attrape-le !",3.2))}else if(_==="pose"){ke=1;let Q=ge.x-Math.sin(re)*.36-Math.cos(re)*.14,de=ge.z+Math.cos(re)*.36-Math.sin(re)*.14,se=je(g.x,g.z,Q,de);se>.1?R(W,Math.atan2(de-g.z,Q-g.x),se>1?2:se*1.6,9):R(W,re,0,7),p=Et(p,0,8,W),me>6&&A("idle",ee)}else if(_==="invite")R(W,he,0,10),p=Et(p,1,8,W),ke=1,oe>1.4&&!ie&&(A("flee",ee),w=Math.random()<.5?-1:1);else if(_==="flee"){ke=1;let Q=me<3.4?3.3:me<7?2:0;R(W,Q?F(ge):he,Q,Q>2.5?7:10),p=Et(p,Q?0:1,Q?10:5,W),me<.7&&(A("caught",ee),N(ee),y++,n("Touch\xE9 ! \xC0 "+o+" de t\u2019attraper\u2026 Sauve-toi en courant (Maj) !",3))}else _==="caught"?(R(W,he,0,10),ke=1,b=Math.pow(Math.max(0,Math.sin(oe*7.5)),.8)*.055*Math.max(0,1-oe/1.4),oe>1.5&&A("chase",ee)):_==="chase"?(ke=1,R(W,he,me>.5?2.6:0,8),p=Et(p,0,10,W),me<.6&&oe>.6?(A("tagged",ee),N(ee),n(o+" t\u2019a attrap\xE9 ! Il est trop content.",2.6)):oe>9&&(A("tired",ee),n(o+" est tout essouffl\xE9. Bien jou\xE9, Marlow !",2.8))):_==="tagged"?(R(W,he,0,10),ke=1,b=Math.pow(Math.max(0,Math.sin(oe*7.5)),.8)*.055*Math.max(0,1-oe/1.4),oe>1.6&&A("invite",ee)):_==="tired"&&(R(W,he,0,6),oe>2.2&&(A("idle",ee),v=ee));_!=="caught"&&_!=="tagged"&&(b=Et(b,0,12,W)),h.charge=p*.7;let O=e.height(g.x,g.z);a.position.set(g.x,O+b+.003,g.z),a.rotation.set(0,-x,-.2*p),r.update(W,m,b>.01,s?s.position.distanceTo(a.position):9,h),l.position.set(g.x,O+.012,g.z),l.rotation.y=-x,l.material.opacity=.42-b*2,c.visible=me<6&&(_==="idle"||_==="invite"),c.position.set(g.x,O+.6,g.z);let et=ee-I;u.visible=et<1.3,u.visible&&(u.position.set(g.x,O+.55+.25*et,g.z),u.material.opacity=1-et/1.3)}return{update:Z,call(){S=!0},state:()=>_,position:()=>({...g}),rounds:()=>y,name:o}}async function Wd(i,e){if(typeof createImageBitmap=="function")try{let t=await Lo("textures/"+i+".webp"),n={colorSpaceConversion:"none",premultiplyAlpha:"none"},r=await createImageBitmap(new Blob([t],{type:"image/webp"}),n),o=(i.endsWith("-relief")?640:i.endsWith("-ombre")?1280:1024)/Math.max(r.width,r.height);if(!e||o>=1)return r;try{let a=await createImageBitmap(r,{...n,resizeWidth:Math.round(r.width*o),resizeHeight:Math.round(r.height*o),resizeQuality:"high"});return r.close(),a}catch{return r}}catch{}return new xo().loadAsync(await Ad(i))}async function Vu(i,e){return i.has(e)||i.set(e,(async()=>{let t=new Kt(await Wd(e,i.eco));return t.userData.eco=i.eco,t.needsUpdate=!0,t.colorSpace=e.endsWith("-relief")?bn:xt,t.flipY=!1,t.anisotropy=i.eco?2:4,t.wrapS=t.wrapT=Hr,t})()),i.get(e)}var Qy={PierreJaumont_Cathedral:["jaumont",16774881,4.35],PierreJaumont_Carved:["jaumont",16772564,2.7],PierreJaumont_Town:["cathedral",16775155,5.5],PierreJaumont_Civic:["jaumont",16511189,3.8],Jaumont_Interior:["jaumont",16117215,3.4],VerdigrisCopper:["copper",15859692,3.9],Paving_Limestone:["paves",16777215,3.12],Paving_Porphyry:["porphyry",15263988,2.95],MetzAsphalt_Road:["paves",9935265,3.35],Terrain_IGN_Ortho:["limestone",12038299,3.2],NaveFloor_Checkerboard:["limestone",16777215,3.8],TerracottaRoof_Messin:["lorraine",16770777,4.8],SlateRoof_Messin:["slate",13886975,3.8],DarkOakDoor:["oak",16770244,2.8],ChoirOak_Dark:["oak",16765866,1.98],StainedGlass_Ext:["metz",15459574,0],WestRose_Hermann:["rose",16580351,0],ClockBlue:["clock",16777215,0],OrganPipes_Tin:[null,12039339],FallenLeaf_Autumn:[null,13732933],FlagTex_France:[null,16777215],FlagTex_Lorraine:[null,16566088],FlagTex_EU:[null,2703242],FlagTex_Metz:[null,16776436],MetzFlagWhite:[null,16777215],MetzFlagBlack:[null,1513504],WindowGlass_Civic:[null,5534341],WindowGlass_RealClear:[null,4020328],Interior_LinenCurtain:[null,11834219],Interior_RoomDark:[null,2368050],GildedGold:[null,15049549],LiturgicalGold:[null,15644765],AwningBurgundy:[null,9711409],AwningCream:[null,16768928],MessinPlaster_Warm:[null,14204052],LampGlobe_Warm:[null,16768927],ZincFlashing:[null,6648694],PatinaBronze:[null,4741194],WroughtIron:[null,2765363],ShutterOffWhite:[null,13355178],Pedestrian_European:[null,16777215],BelfryLouvers_Dark:[null,3549988],CandleWax_Lit:[null,16771763],AltarLinen_White:[null,16772559],ChairRush_Woven:[null,14262628],RomanPorphyry:[null,8928050],outdoor_table_chair_set_01_chair:[null,10042418],outdoor_table_chair_set_01_table:[null,16570787]},xs=i=>i.startsWith("Glass_")||i.startsWith("StainedGlass")||i.startsWith("WestRose"),Xd=i=>/Paving_|Terrain_|NaveFloor|MetzAsphalt/.test(i),nc=i=>/LampGlobe|CandleWax/.test(i);async function e_(i,e,t,n,r){let o=i.startsWith("Glass_")?[i.includes("Gothic")?"bousch":i.split("_")[1].toLowerCase(),16777215,0]:Qy[i]||["jaumont",16773079,2.8],[a,l,c=0]=o,u=/Gold|PatinaBronze|WroughtIron|Oak|Verdigris|OrganPipes/.test(i)?new mt({color:l,vertexColors:!0,side:dt,flatShading:!0,shininess:27,specular:i.includes("Gold")?16374920:3748917}):new pn({color:l,vertexColors:!0,side:dt,flatShading:!0});u.name=i,a&&(u.map=await Vu(t,a));let h=a==="paves"||a==="jaumont"?await Vu(t,a+"-relief"):null;xs(i)&&(u.emissiveMap=u.map);let f=i==="NaveFloor_Checkerboard",d=Xd(i);d&&!f&&u.color.multiplyScalar(1.34);let g=xs(i)&&!r.interior?"lancet":f?"aisle":d?"street":a==="oak"?"timber":i.startsWith("WindowGlass")?"glass":i==="ChairRush_Woven"?"seat":i==="FlagTex_France"||i==="FlagTex_Metz"?"flag-"+i:a==="jaumont"||a==="cathedral"?"jaumont":c?"stone":null;return gd(u,i,e,h,r,n,c,g),u}function t_(i,e){let t=new nt,n=e(Uint16Array,i.v),r=e(Uint8Array,i.ao),s=new Float32Array(n.length),o=new Uint8Array(s.length),a=xs(i.m)||nc(i.m),l=i.m==="Pedestrian_European",c=l?new we:null,u=[4350052,8208952,9334852,3425369,5654370,6055497,9585463,9660743][Math.floor(Math.abs(i.o[0]*137))%8];for(let d=0;d<s.length;d+=3){for(let x=0;x<3;x++)s[d+x]=i.o[x]+i.s[x]*n[d+x];let g=a?255:Math.round(52+r[d/3]*.796);if(o[d]=g,o[d+1]=g,o[d+2]=Math.min(255,g+3),l){let x=n[d+1]/65534,m=x<.05?2300700:x<.33?3358796:x<.793?u:x<.843?6957607:x<.948?12816240:4797227;c.set(m),o[d]=c.r*g,o[d+1]=c.g*g,o[d+2]=c.b*g}}t.setAttribute("position",new ft(s,3)),t.setAttribute("color",new ft(o,3,!0)),i.uv&&t.setAttribute("uv",new ft(Float32Array.from(e(Int16Array,i.uv),d=>d/1024),2));let h=e(i.short?Uint16Array:Uint32Array,i.i);for(let d=1;d<h.length;d++)h[d]+=h[d-1];t.setIndex(new ft(h,1)),t.computeVertexNormals();let f=t.getAttribute("normal");return t.setAttribute("normal",new ft(Int8Array.from(f.array,d=>Math.round(d*127)),3,!0)),t.computeBoundingSphere(),t}async function Gu(i,e,t,n,r="auto"){let s=ui[i],o=new lt,a={value:0},l=new Map,c=new Map;c.eco=r==="eco";let u=0;async function h(_){let M=_==="eco",T=++u;c.eco=M;for(let[E,I]of c){let v=await I;if(T!==u)return;if(v.userData.eco===M)continue;let y=await Wd(E,M);if(T!==u){y.close?.();return}let S=v.image;v.dispose(),v.image=y,v.userData.eco=M,v.anisotropy=M?2:4,v.needsUpdate=!0,S.close?.()}}let[{data:f,a:d},g,x]=await Promise.all([Ti(s.name),Cd(s.name),Ed(o,s.name,a,_=>Vu(c,_))]),m=[...new Set(f.groups.map(_=>_.m))];await Promise.all(m.map(async _=>l.set(_,await e_(_,a,c,n,x))));for(let _ of f.groups){let M=t_(_,d),T=new Ge(M,l.get(_.m));T.name=_.m,T.castShadow=!Xd(_.m)&&!nc(_.m)&&!xs(_.m),T.receiveShadow=!nc(_.m)&&!xs(_.m),T.matrixAutoUpdate=!1,o.add(T)}zd(o,f.trees,x.tick);function p(_){a.value=[0,.18,1][_];for(let[M,T]of l){let E=[0,.07,.63][_];xs(M)&&T.emissive.set(16775139).multiplyScalar(i?1.05:[.29,1.22,5.63][_]),nc(M)&&T.emissive.set(16759648).multiplyScalar(i?2:.15+3.4*E),M.includes("RoomDark")&&T.emissive.set(16760182).multiplyScalar(E*.72)}}function b(){u++;let _=new Set,M=new Set,T=new Set;o.traverse(E=>{E.material&&(_.add(E.material),E.material.map&&T.add(E.material.map),E.geometry&&!E.isSprite&&M.add(E.geometry),E.isInstancedMesh&&E.dispose())});for(let E of M)E.dispose();for(let E of _)E.dispose();for(let E of T)E.dispose();for(let E of c.values())E.then(I=>{T.has(I)||I.dispose(),I.image?.close?.()});l.clear(),c.clear(),o.clear()}let w={id:i,root:o,nav:g,time:p,detail:h,dispose:b,frame:x.frame,mode:t,birds:null,trees:f.trees||[]};return w.flock=()=>w.birds??=Bd(o,g),w.friend=(_,M,T,E)=>w.ozzy??=Hd(o,g,_,M,T,E),w.setMode=_=>{if(!(w.pickups&&w.mode===_)){if(w.pickups){let M=new Set;for(let T of w.pickups.items)o.remove(T.g),T.g.traverse(E=>{E.material&&M.add(E.material),E.geometry&&!E.isSprite&&M.add(E.geometry)});for(let T of M)T.dispose();w.pickups.dispose()}w.mode=_,w.pickups=Nd(w,i,e,_)}},w.setMode(t),w}function qd({data:i,a:e},t,n,r){let s=new nt,o=e(Int16Array,i.p),a=o.length/3,l=e(Uint8Array,i.rgb),c=e(Uint8Array,i.w),u=e(Uint8Array,i.j),h=new Float32Array(o.length),f=new Uint8Array(4*a),d=new Uint8Array(4*a),g=Float32Array.from({length:256},(b,w)=>new we().setRGB(w/255,w/255,w/255,xt).r);for(let b=0;b<o.length;b++)h[b]=g[l[b]];for(let b=0;b<a;b++)f[4*b]=u[2*b],f[4*b+1]=u[2*b+1],d[4*b]=255-c[b],d[4*b+1]=c[b];s.setAttribute("position",new ft(Float32Array.from(o,b=>b/6e4),3)),s.setAttribute("normal",new ft(e(Int8Array,i.n),3,!0)),s.setAttribute("color",new ft(h,3)),s.setAttribute("skinIndex",new ft(f,4)),s.setAttribute("skinWeight",new ft(d,4,!0));let x=0,m=new(a<65536?Uint16Array:Uint32Array)(i.parts.reduce((b,w)=>b+w[1],0));for(let[b,w]of i.parts.entries())m.set(e(Uint32Array,w),x),s.addGroup(x,w[1],b),x+=w[1];s.setIndex(new ft(m,1));let p=new Zs(s,t);return p.name="Marlow",p.frustumCulled=!1,p.bind(r,new Ke),n.add(p),p}async function Hu(){let i=await Ti("chiot"),{data:e,a:t}=i,n=new lt,r=e.bones.map(P=>{let F=new Qr;return F.name=P[0],F.position.fromArray(P,2),F});for(let P=r.length-1;P>=0;P--){let F=e.bones[P][1],R=r[P];F===-1?n.add(R):(R.position.sub(r[F].position),r[F].add(R))}n.updateMatrixWorld(!0);let s=new $s(r),o=[new mt({vertexColors:!0,side:dt,specular:1052173,shininess:13}),new mt({vertexColors:!0,side:dt,specular:6117473,shininess:65}),new vt({vertexColors:!0,side:dt})],a=qd(await Ti("chien"),o,n,s),l=qd(i,o,n,s);l.visible=!1,o[0].onBeforeCompile=P=>{P.fragmentShader=P.fragmentShader.replace("#include <opaque_fragment>",`
      float silk = pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.8);
      outgoingLight += vec3(.034,.031,.033)*silk*(.55+.45*max(normal.y,0.));
      #include <opaque_fragment>
    `)};let c=e.clips.map(([P,F])=>({n:P,poses:Float32Array.from(t(Int16Array,F),R=>R/3e4)})),u=r.length,h=new B,f=h.clone(),d=new Xt,g=d.clone(),x=1.18,m=0,p=0,b=0,w=0,_=0;function M(P,F,R){if(R<=.001)return;let{n:N,poses:D}=c[P],k=N*(F%1),H=k%1,Z=Math.floor(k)*10*u,W=(Math.floor(k)+1)%N*10*u;for(let ee of r)ee.position.lerp(h.fromArray(D,Z).lerp(f.fromArray(D,W),H),R),ee.quaternion.slerp(d.fromArray(D,Z+3).normalize().slerp(g.fromArray(D,W+3).normalize(),H),R),ee.scale.lerp(h.fromArray(D,Z+7).lerp(f.fromArray(D,W+7),H),R),Z+=10,W+=10}let T=(P,F,R)=>kt.smoothstep(R,P,F),E=(P,F,R)=>kt.lerp(P,F,R),I=r.find(P=>P.name==="Tete"),v=r.filter(P=>P.name.startsWith("Oreille_")),y=Object.fromEntries(r.map(P=>[P.name,P])),S=["_AV_G","_AV_D","_AR_G","_AR_D"].map((P,F)=>{let[R,N,D,k]=["Haut","Coude","Jarret","Patte"].map(H=>y[H+P]);return{hip:R,knee:N,ankle:D,paw:k,front:F<2,reference:[R,N,D,k].map(H=>H.position.clone())}});function L(){let P=y.Dos,F=.49;P.position.set(-.006,.161+.0014*Math.sin(x*2.7),0),P.rotation.set(0,0,F),y.Collerette.rotateZ(-.29),I.rotateZ(-.2+.045*Math.sin(x*1.6)),y.Panache.rotateZ(-.42);for(let{hip:R,knee:N,ankle:D,paw:k,front:H,reference:Z}of S){let[W,ee,ge,fe]=Z;R.position.copy(W),N.position.copy(ee),D.position.copy(ge),k.position.copy(fe);let $=h.copy(W).applyQuaternion(P.quaternion).add(P.position),re=(H?.115:-.075)-$.x,ie=(H?.046:.0635)-$.y,me=Math.hypot(re,ie),he=ee.length(),oe=ge.length(),ke=Math.atan2(ie,re)+(H?-1:1)*Math.acos(kt.clamp((me*me+he*he-oe*oe)/(2*me*he),-1,1)),O=Math.atan2(ie-he*Math.sin(ke),re-he*Math.cos(ke)),et=ke-Math.atan2(ee.y,ee.x),Q=O-Math.atan2(ge.y,ge.x);R.rotation.set(0,0,et-F),N.rotation.set(0,0,Q-et),D.rotation.set(0,0,-Q),k.rotation.set(0,0,0)}}function A(P,F,R,N,D){let k=1-Math.exp(-P*20);b=E(b,T(0,.37,F),k),_=E(_,T(.63,1.53,F),k),w=E(w,T(1.95,3.8,F),k),p=E(p,Number(R),k);let H=E(E(.18/.55,.24/.38,_),.28/.22,w);if(m=(m+P*F/H)%1,x+=P,M(0,x/5,1),M(1,m,b),M(2,m,_*b),M(3,m,w*b),M(4,x*1.5,p),D?.sitting&&L(),D){I.rotateZ((D.lookUp?.26:0)-D.charge*.31+D.bounce*2.7);for(let Z of v)Z.rotateZ(D.charge*-.59+D.bounce*2.7)}a.visible=N<1.5,l.visible=!a.visible}return{root:n,update:A,materials:o}}var Wu=["Jour","Couchant","Nuit"],n_=[[4430042,12638691,16770748,12705279,12296852,3.18,1.6,[-52,96,60]],[5072277,16166026,16753498,11122925,10512483,4,1.55,[-98,39,35]],[330789,2439272,8429039,6651597,6701385,.96,.91,[50,99,66]]];function i_(){let i=new on({uniforms:{topSky:{value:new we},lowSky:{value:new we},sol:{value:new B},night:{value:0},elapsed:{value:0},dusk:{value:0},overcast:{value:0}},side:Qt,depthWrite:!1,depthTest:!0,toneMapped:!1,vertexShader:`varying vec3 dir;
  void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}`,fragmentShader:`uniform vec3 topSky,lowSky,sol;
  uniform float night,elapsed,dusk,overcast;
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
      // A rainy day: a low grey ceiling, darker where the clouds are thick.
      vec3 grey=mix(vec3(.47,.5,.55),vec3(.7,.73,.76),smoothstep(.3,.75,m))*mix(1.,.86,v);
      sky=mix(sky,grey,overcast);
    }
    sky+=vec3(1.,.73,.45)*(.55*pow(l,22.)+.73*pow(l,450.)+smoothstep(.99945,.99965,l))*(1.-night)*(1.-overcast);
    if(night>.5){
      vec2 stars=vec2(atan(n.z,n.x),asin(n.y))*174.;
      float star=step(.994,hash(floor(stars)))*(1.-smoothstep(.02,.2,length(fract(stars)-.5)));
      sky+=vec3(.69,.82,1.)*(star*.65*smoothstep(.01,.56,v)+smoothstep(.9996,.99978,l)+.18*pow(l,290.));
    }
    gl_FragColor=vec4(sky,1.);
    #include <colorspace_fragment>
  }`}),e=new Ge(new zt(160,28,14),i);return e.renderOrder=8,e.frustumCulled=!1,e}function Yd(i,e){let t=!1,n=i_(),r=new vo,s=new os,o=new os(16772571,.42);o.position.set(1,1,0),i.add(n,r,s,s.target,o),s.castShadow=!0;let a=s.shadow;function l(u){let h=Math.min(u==="hd"?3072:u==="eco"?1024:2048,e.capabilities.maxTextureSize);h!==a.mapSize.x&&(a.map&&(a.map.dispose(),a.map=null),a.mapSize.setScalar(h),e.shadowMap.needsUpdate=!0)}l("auto"),a.normalBias=.027,a.bias=-14e-5,e.shadowMap.enabled=!0,e.shadowMap.type=Ka,e.shadowMap.autoUpdate=!1;function c(u,h){let f=u.id===1,[d,g,x,m,p,b,w,_]=n_[h];t&&!f&&([d,g,x,m,p,b,w]=[7042176,10726322,14673386,12898008,8025456,1.05,1.95]),n.material.uniforms.overcast.value=t&&!f?1:0;let M=n.material.uniforms;n.visible=!f,M.topSky.value.set(d),M.lowSky.value.set(g),M.sol.value.set(..._).normalize(),M.night.value=+(h===2),M.dusk.value=+(h===1),f?(i.background=new we(5523779),i.fog=new Kr(9539490,.0069),r.color.set(12638207),r.groundColor.set(11835527),r.intensity=1.24,s.position.set(-35,64,-104),s.target.position.set(0,0,0),s.color.set(16769452),s.intensity=1.21,s.castShadow=!1,o.intensity=.47,o.color.set(13164031)):(i.background=null,i.fog=new Kr(g,t?.0125:h===2?.0105:.0054),r.color.set(m),r.groundColor.set(p),r.intensity=w,s.color.set(x),s.intensity=b,s.target.position.set(-29,14,24),s.position.copy(M.sol.value).multiplyScalar(161).add(s.target.position),Object.assign(a.camera,{left:-90,right:90,bottom:-83,top:92,near:1,far:321}),a.camera.updateProjectionMatrix(),s.castShadow=!0,o.color.set(h===2?11192319:16770758),o.intensity=h===2?.28:.3),u.time(h),e.shadowMap.needsUpdate=!0}return{apply:c,detail:l,weather(u){t=u},center(u,h){n.position.copy(u),n.material.uniforms.elapsed.value=h}}}function Zd(){let i,e,t,n,r,s,o,a=!1,l=.48,c=!1,u=!1,h=!1,f=0,d=-3,g=-30,x=-4,m=null,p=null,b=new Map;function w(){if(!i)return;let A=i.currentTime;e.gain.setTargetAtTime(a&&!document.hidden?l*(u?.3:1):0,A,.046),t&&n&&(t.gain.setTargetAtTime(c?0:.32,A,.36),n.gain.setTargetAtTime(c?.26:0,A,.46),s.gain.setTargetAtTime(c?.205:.032,A,.3))}function _(A){l=Math.max(0,Math.min(1,A)),w()}function M(A){let P=i.createBufferSource(),F=i.createGain();return F.gain.value=0,P.buffer=b.get(A),P.loop=!0,P.connect(F),F.connect(e),P.start(),F}async function T(){let A=["yip","woof","big","step0","step1","step2","step3","hic","mould","gliss","square","nave","stone"];await Promise.all(A.map(async P=>{let F=await Lo("audio/"+P+".wav");b.set(P,await i.decodeAudioData(F.buffer.slice(F.byteOffset,F.byteOffset+F.byteLength)))})),r=i.createConvolver(),r.normalize=!0,r.buffer=b.get("stone"),s=i.createGain(),r.connect(s),s.connect(e),t=M("square"),n=M("nave"),h=!0,w()}function E(A,P,F=1,R=0,N=0){if(!a||!h||u||document.hidden||i.state!=="running")return;let D=i.createBufferSource(),k=i.createGain(),H=i.createStereoPanner();D.buffer=b.get(A),D.playbackRate.value=F,k.gain.value=P,H.pan.value=N,D.connect(k),k.connect(H),H.connect(e),H.connect(r),D.start(i.currentTime+R)}function I(){if(!i){let A=window.AudioContext||window.webkitAudioContext;if(!A)return!1;i=new A({latencyHint:"interactive"}),e=i.createGain(),e.gain.value=0,o=i.createDynamicsCompressor(),o.threshold.value=-14,o.ratio.value=4,o.knee.value=7,o.attack.value=.005,o.release.value=.155,e.connect(o),o.connect(i.destination),T().catch(()=>{a=!1,w(),document.getElementById("sound").title="Son indisponible"}),document.addEventListener("visibilitychange",w)}return i.resume().catch(()=>{}),a=!a,w(),a}function v(A,P,F,R=0){if(!a||!h||u||document.hidden||i.state!=="running")return;let N=i.currentTime+R,D=i.createBuffer(1,Math.floor(i.sampleRate*F),i.sampleRate),k=D.getChannelData(0);for(let ee=0;ee<k.length;ee++)k[ee]=(Math.random()*2-1)*Math.pow(1-ee/k.length,2);let H=i.createBufferSource(),Z=i.createBiquadFilter(),W=i.createGain();H.buffer=D,Z.type="bandpass",Z.frequency.value=P,Z.Q.value=.8,W.gain.value=A,H.connect(Z),Z.connect(W),W.connect(e),H.start(N)}function y(A){if(!i||i.currentTime-d<.103)return;d=i.currentTime,f=(f+1)%4;let P=(A>=2?.29:.147*A)*[1.13,.77,1.22,.81][f];E("step"+f,P,.78+Math.random()*.18,0,f%2?.13:-.13)}function S(A){!i||i.currentTime-x<.34||(x=i.currentTime,A?(E("big",.86,.93),E("woof",.7,.96,.275,-.08)):E(c?"yip":"woof",.59,1.01+Math.random()*.046))}function L(){!i||i.currentTime-g<9.5||(g=i.currentTime,E("hic",.38,1.05+Math.random()*.12,.02,.08))}return{toggle:I,level:_,step:y,bark:S,hic:L,clang(){E("mould",.54,.87),E("mould",.136,1.075,.23)},medal(A){E("gliss",A===6?.54:.335,[.74,.81,.9,.76,.82,.96][A-1]||.84)},jump(){E("step2",.195,.94)},pal(){E("yip",.3,1.24+Math.random()*.08,0,.12)},peep(A){A>0&&E("yip",A,1.34+Math.random()*.1,0,.1)},friend(A){E("woof",A?.46:.4,A?.74:.9,0,A?-.1:.1)},snore(A){if(!a||!h||u||document.hidden||i.state!=="running"||A<=0)return;let P=i.currentTime;if(!m){m=i.createBuffer(1,Math.floor(i.sampleRate*1.4),i.sampleRate);let H=m.getChannelData(0);for(let Z=0;Z<H.length;Z++)H[Z]=Math.random()*2-1}let F=i.createBufferSource(),R=i.createOscillator(),N=i.createGain(),D=i.createBiquadFilter(),k=i.createGain();F.buffer=m,R.type="sawtooth",R.frequency.setValueAtTime(58,P),R.frequency.linearRampToValueAtTime(72,P+1.1),N.gain.value=.5,D.type="lowpass",D.frequency.value=360,D.Q.value=5,k.gain.setValueAtTime(0,P),k.gain.linearRampToValueAtTime(A,P+.55),k.gain.linearRampToValueAtTime(0,P+1.25),R.connect(N),N.connect(D),F.connect(D),D.connect(k),k.connect(e),k.connect(r),F.start(P),F.stop(P+1.4),R.start(P),R.stop(P+1.4)},rain(A){if(!(!i||!h)){if(!p){let P=i.createBuffer(1,Math.floor(i.sampleRate*2),i.sampleRate),F=P.getChannelData(0);for(let k=0;k<F.length;k++)F[k]=Math.random()*2-1;let R=i.createBufferSource(),N=i.createBiquadFilter(),D=i.createBiquadFilter();R.buffer=P,R.loop=!0,N.type="highpass",N.frequency.value=700,D.type="lowpass",D.frequency.value=5200,p=i.createGain(),p.gain.value=0,R.connect(N),N.connect(D),D.connect(p),p.connect(e),R.start()}p.gain.setTargetAtTime(A,i.currentTime,.4)}},splash(A){v(A,1100,.28)},shake(){v(.32,2600,.7),v(.22,1500,.5,.25)},place(A){c=A,w()},pause(A){u=A,w()},isOn:()=>a,loaded:()=>h}}function Jd(i,e){let t=new Set,n=(...m)=>m.some(p=>t.has(p)),r={Space:"jump",KeyR:"reset",KeyT:"light",KeyM:"sound",KeyF:"portrait",KeyC:"follow",KeyI:"warp",KeyH:"menu",Escape:"menu",KeyP:"places",KeyV:"eyes",KeyB:"bench",KeyG:"hide",KeyO:"ozzy",Enter:"shoot",NumpadEnter:"shoot"},s=["KeyZ","KeyW","KeyS","KeyA","KeyQ","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","ControlLeft","ControlRight"],o=null,a=null,l=0,c=0,u=document.querySelector("#stick"),h=document.querySelector("#pad"),f=document.querySelector("#hop");function d(){l=0,c=0,o=a=null,u.style.transform="",t.clear(),e.bark(!1)}window.addEventListener("keydown",m=>{if(m.metaKey||m.altKey||e.paused())return;if(m.code==="Escape"&&e.hidden()){m.preventDefault(),e.hide();return}if(m.target instanceof HTMLSelectElement||m.target instanceof HTMLInputElement&&m.code.startsWith("Arrow"))return;let p=m.key.toLowerCase()==="m"?"KeyM":m.code;if(p==="KeyE"&&!e.welcome()){m.preventDefault(),m.repeat||e.bark(!0);return}m.target instanceof HTMLButtonElement&&(p==="Enter"||p==="Space")&&(e.welcome()||m.target.matches(":focus-visible"))||e.welcome()&&(p==="Enter"||p==="Space"||s.includes(p)&&!p.startsWith("Shift")&&!p.startsWith("Control"))&&(m.preventDefault(),e.start(),!s.includes(p))||(r[p]?(m.preventDefault(),m.repeat||e[r[p]]()):s.includes(p)&&(m.preventDefault(),t.add(p)))}),window.addEventListener("keyup",m=>{t.delete(m.code),m.code==="KeyE"&&e.bark(!1)}),window.addEventListener("blur",d),document.addEventListener("visibilitychange",()=>{d(),document.hidden&&!e.paused()&&!e.welcome()&&e.menu()}),i.addEventListener("pointerdown",m=>{e.paused()||e.welcome()||(i.focus({preventScroll:!0}),i.setPointerCapture(m.pointerId),o={x:m.clientX,y:m.clientY,x0:m.clientX,y0:m.clientY,id:m.pointerId,moved:!1})}),i.addEventListener("pointerup",m=>{e.hidden()&&o?.id===m.pointerId&&!o.moved&&Math.hypot(m.clientX-o.x0,m.clientY-o.y0)<6&&e.hide()}),i.addEventListener("contextmenu",m=>m.preventDefault()),i.addEventListener("pointermove",m=>{!o||o.id!==m.pointerId||(Math.hypot(m.clientX-o.x0,m.clientY-o.y0)>=6&&(o.moved=!0),e.look((m.clientX-o.x)*.006,(m.clientY-o.y)*.005),o.x=m.clientX,o.y=m.clientY)}),i.addEventListener("lostpointercapture",()=>{o=null}),i.addEventListener("wheel",m=>{m.preventDefault(),!e.paused()&&!e.welcome()&&e.zoom(bt(m.deltaY,-240,240)*.0026)},{passive:!1});function g(m){if(m.pointerId!==a)return;let p=h.getBoundingClientRect(),b=(m.clientX-p.left-p.width*.5)/44,w=(m.clientY-p.top-p.height*.5)/44,_=1/Math.max(1,Math.hypot(b,w));l=b*_,c=-w*_,u.style.transform="translate("+l*36+"px,"+-c*36+"px)"}h.addEventListener("pointerdown",m=>{m.preventDefault(),a=m.pointerId,h.setPointerCapture(m.pointerId),g(m)}),h.addEventListener("pointermove",g),h.addEventListener("lostpointercapture",()=>{l=c=0,a=null,u.style.transform=""}),f.addEventListener("pointerdown",m=>{m.preventDefault(),e.jump()});let x=document.getElementById("bark");x.addEventListener("pointerdown",m=>{m.preventDefault(),x.setPointerCapture(m.pointerId),e.bark(!0)});for(let m of["pointerup","pointercancel","lostpointercapture"])x.addEventListener(m,()=>e.bark(!1));return x.addEventListener("keydown",m=>{(m.code==="Space"||m.code==="Enter")&&!m.repeat&&e.bark(!0)}),x.addEventListener("keyup",m=>{(m.code==="Space"||m.code==="Enter")&&e.bark(!1)}),{clear:d,read(){let m=Number(n("KeyZ","KeyW","ArrowUp"))-Number(n("KeyS","ArrowDown"))+c,p=Number(n("KeyD"))-Number(n("KeyQ","KeyA"))+l,b=Number(n("ArrowRight"))-Number(n("ArrowLeft")),w=Math.hypot(m,p),_=a!=null?4.2*bt((w-.07)/.93,0,1):n("ShiftRight","ShiftLeft")?4.2:n("ControlLeft","ControlRight")?.6:1.8;return{forward:m,right:p,turn:b,speed:w>.07?_:0}}}}var Wi=(...i)=>new B(...i),ic=Math.PI;function Hi(i,e=0,t=0,n=0){let r=new lt;return r.position.set(e,t,n),i.add(r),r}function r_(i,e,t=13,n=9){let r=new Bi(i.map(c=>Wi(...c))),s=r.computeFrenetFrames(t,!1),o=[],a=[];for(let c=0;c<=t;c++){let u=c/t*(e.length-1),h=Math.floor(u),f=kt.lerp(e[h],e[Math.min(e.length-1,h+1)],u-h),d=r.getPointAt(c/t);for(let g=0;g<n;g++){let x=ic*2*g/n,m=d.clone().addScaledVector(s.normals[c],Math.cos(x)*f).addScaledVector(s.binormals[c],Math.sin(x)*f);if(o.push(...m.toArray()),c){let p=(c-1)*n+g,b=(c-1)*n+(g+1)%n;a.push(p,b,p+n,b,b+n,p+n)}}}let l=new nt;return l.setAttribute("position",new We(o,3)),l.setIndex(a),l.computeVertexNormals(),l}function s_(){let i=new mt({vertexColors:!0,side:dt,specular:2433821,shininess:22}),e=new mt({vertexColors:!0,shininess:76,specular:6446677}),t=new Map,n=new zt(1,18,14),r=new zt(1,10,7);function s(c,u,h,f=[0,0,0],d=[1,1,1],g=[0,0,0],x=i){let m=t.get(c);m||(m=new Map,t.set(c,m)),m.has(x)||m.set(x,{p:[],c:[],n:[],i:[]});let p=m.get(x),b=p.p.length/3,w=new we(Array.isArray(h)?h[0]:h),_=Array.isArray(h)?new we(h[1]):null,M=new Ke().compose(Wi(...f),new Xt().setFromEuler(new dn(...g)),Wi(...d)),T=new tt().getNormalMatrix(M),E=Wi(),I=u.attributes.position;for(let v=0;v<I.count;v++){E.fromBufferAttribute(I,v).applyMatrix4(M),p.p.push(E.x,E.y,E.z),E.fromBufferAttribute(u.attributes.normal,v).applyNormalMatrix(T),p.n.push(E.x,E.y,E.z);let y=1+E.y*.119,S=_?w.clone().lerp(_,Math.floor(v/9)/13):w;p.c.push(S.r*y,S.g*y,S.b*y)}for(let v of u.index.array)p.i.push(v+b);u!==n&&u!==r&&u.dispose()}function o(c,u,h,f,d,g,x=g,m=g,p=[0,0,0],b){s(c,g>.046||x>.05?n:r,u,[h,f,d],[g,x,m],p,b)}function a(c,u,h,f){s(c,r_(h,f),u)}function l(){for(let[c,u]of t)for(let[h,f]of u){let d=new nt;for(let[x,m]of[["position",f.p],["color",f.c],["normal",f.n]])d.setAttribute(x,new We(m,3));d.setIndex(f.i);let g=new Ge(d,h);c.add(g)}t.clear(),n.dispose(),r.dispose()}return{ball:o,add:s,tube:a,build:l,lensMaterial:e}}function o_(i,e,t){let{add:n,tube:r,ball:s}=t,o=Hi(i,e*.135,.065,-.076),a=[e*.39,.34,-.03],l=[0,0,0],c=[e*.165,.092,-.066],u=[[.76,.212,-.09],[.714,.015,-.165],[.56,-.1,-.28],[.39,-.168,-.33],[.137,-.147,-.188],[0,0,0]].map(([f,d,g])=>[f*e,d,g]),h=Wi(...a);for(let f=0;f<u.length-1;f++){let d=[],g=[],m=Wi(...u[f]),p=Wi(...u[f+1]);for(let w=0;w<=8;w++)for(let _=0;_<=8;_++){let M=_/8,T=w/8,E=m.clone().lerp(p,M).lerp(h,.22*Math.sin(ic*M)),I=h.clone().lerp(E,T);I.z+=.049*Math.sin(ic*T)*Math.sin(ic*M),d.push(I.x,I.y,I.z);let v=w*9+_;w&&_&&g.push(v-8-2,v-8-1,v,v-8-2,v,v-1)}let b=new nt;b.setAttribute("position",new We(d,3)),b.setIndex(g),b.computeVertexNormals(),n(o,b,f===0?16362057:f%2?15693359:15829554)}for(let f of u){let d=h.clone().lerp(Wi(...f),.46);d.z+=.006,r(o,2192465,[a,d.toArray(),f],[.019,.011,.002])}return r(o,2792808,[l,c,a,[.59*e,.341,-.05],u[0]],[.05,.036,.027,.014,.001]),s(o,4896114,...a,.037),r(o,16171097,[a,[e*.442,.412,-.057],[e*.496,.437,-.104]],[.026,.018,.001]),o}function rc(){let i=s_(),{ball:e,tube:t,lensMaterial:n}=i,r=new lt;r.name="Le Graoully";let s=Hi(r),o=Hi(s,0,.18,.044),a=Hi(o,0,-.076,.155),l=2660456,c=4370025,u=8768361,h=12245875,f=1338205,d=16759873,g=16160294,x=16770730,m=868922,p=4069924,b=[],w=[],_=[],M=Hi(s,0,-.132,-.13),T=Hi(o,0,.025,.165);e(s,l,0,-.078,0,.225,.248,.197),e(s,c,0,-.019,.014,.182,.237,.152),e(s,l,0,.104,.016,.136,.128,.139),e(s,16235086,0,-.105,.077,.185,.207,.142);for(let v=0;v<5;v++){let y=v*.052;e(s,v<2?16768128:16763744,0,-.017-y,.184-.4*Math.pow(y-.066,2)*4,.127+.029*Math.sin(.82*v),.046,.044,[0,0,0])}t(M,l,[[0,0,0],[.01,-.072,-.167],[.18,-.09,-.347],[.302,.038,-.455],[.27,.14,-.48]],[.134,.099,.063,.029,.004]),e(M,g,.289,.115,-.474,.034,.076,.067,[.16,0,.32]);for(let v=0;v<5;v++){let y=v/4;e(M,d,.2*y,.044-.09*y,-.07-.286*y,.028,.075-.039*y,.045,[.48,0,0])}e(o,l,0,.012,0,.224,.205,.191),e(o,c,0,.038,.03,.225,.175,.174),e(o,2652755,0,-.041,.133,.188,.107,.166),e(a,f,0,-.035,.051,.157,.058,.108),e(a,x,0,-.049,.057,.137,.049,.103),e(a,p,0,-.003,.064,.148,.019,.106),e(a,16019817,0,-.001,.112,.085,.016,.06),e(o,6932081,0,-.036,.204,.174,.075,.123),e(o,u,0,-.032,.237,.151,.068,.107),t(o,m,[[-.162,-.067,.214],[-.111,-.093,.272],[0,-.1,.3],[.111,-.093,.272],[.162,-.067,.214]],[.003,.006,.007,.006,.003]),e(s,12793386,0,.033,.013,.204,.041,.178),e(s,16759591,0,.013,.201,.039,.037,.034,void 0,n),e(s,7815963,0,.005,.234,.006,.009,.004),t(s,16734018,[[-.13,.044,.116],[0,.008,.194],[.134,.044,.117]],[.017,.02,.017]);for(let v of[-1,1]){w.push(o_(s,v,i)),t(o,[14121506,16773024],[[v*.132,.129,.001],[v*.17,.211,-.025],[v*.205,.28,-.091],[v*.208,.301,-.164]],[.076,.059,.034,.001]);for(let A=0;A<3;A++)e(o,A===1?u:l,v*(.205+A*.007),.091-.058*A,-.041,.128-.014*A,.043,.049,[.1,.38*v,(.61-.36*A)*v]);e(o,3512666,v*.14,-.035,.115,.092,.081,.093);let y=.119*v;e(T,1529924,y,.014,-.017,.087,.093,.069),e(T,16773843,y,.014,.001,.079,.084,.062),e(T,11557661,y-.013*v,.013,.046,.054,.062,.032,void 0,n),e(T,1380643,y-.016*v,.016,.057,.047,.056,.029,void 0,n),e(T,16777215,y-.016*v-.011,.041,.084,.014,.015,.008),e(T,16767892,y-.016*v+.019,-.005,.084,.005,.006,.005),t(o,m,[[v*.056,.117,.167],[v*.113,.141,.15],[v*.192,.102,.107]],[.008,.016,.004]),e(o,4955731,v*.061,.007,.305,.037,.027,.022),e(o,2380608,v*.061,.013,.321,.02,.013,.009);for(let A=0;A<3;A++)e(o,16564580,v*(.158+A*.019),-.035+.012*(A%2),.222-.012*A,.009,.009,.005);t(o,16773072,[[v*.12,-.077,.265],[v*.119,-.107,.27],[v*.106,-.128,.261]],[.021,.014,.001]);let S=Hi(s,v*.188,-.029,.056);b.push(S),t(S,l,[[0,0,0],[v*.039,-.068,.064],[v*-.012,-.084,.13]],[.06,.051,.039]),e(S,c,v*-.012,-.084,.126,.055,.05,.047);let L=Hi(s,v*.119,-.231,0);_.push(L),e(L,l,v*.023,0,.008,.086,.093,.093),e(L,c,v*.025,-.054,.084,.078,.055,.101),e(L,h,v*.025,-.078,.102,.068,.034,.074);for(let A=-1;A<=1;A++)e(S,u,v*(-.026+.023*A),-.097,.155,.018,.028,.019),e(L,x,v*(.028+.036*A),-.058,.16+.01*(A===0),.017,.015,.031);for(let A=0;A<6;A++)e(s,A%2?u:h,v*(.205-.014*(A%3)),-.152+.057*(A%3),-.016+.066*Math.floor(A/3),.015,.023,.02)}for(let v=0;v<4;v++)e(o,v%2?g:d,0,.198-v*v*.014,-.076*v+.054,.031,.067,.054,[-.3-v*.19,0,0]);i.build();let E=[-1,1];function I(v,y=0,S=0,L=1,A=0){let P=Math.sin(v*7.6),F=Math.sin(v*3);s.position.y=L*.034*P+y*.119+S*.152+.009*F,s.rotation.z=.047*Math.sin(v*2.2)+y*.056,s.rotation.x=.06*P-.15*y-.28*S,o.rotation.set(.046*Math.sin(v*3.1)+A-.37*y-.25*S,.115*Math.sin(v*2.1),-.09+.13*Math.cos(v*1.52)+S*.32),a.rotation.x=.12+.09*F+.72*y+.58*S,T.scale.y=1-.96*Math.pow(Math.max(0,Math.cos(v*1.91-3)),150)*(1-S),M.rotation.y=.62*Math.sin(v*3.5),M.rotation.x=.25*Math.sin(v*3.8-.6);for(let R=0;R<2;R++){let N=E[R];w[R].rotation.z=N*(-.01+.44*P*(L*.78+.35)+.57*S),w[R].rotation.y=N*(.11+.2*Math.sin(v*7.6+.64)),b[R].rotation.z=N*(-.35+.08*F+.65*y+1.36*S),_[R].rotation.x=-.19+.23*N*Math.sin(v*4.4)+S*.53}}return{root:r,animate:I}}var yr=(...i)=>new B(...i),sc=i=>document.getElementById(i),Fo=Math.PI,Fn=(i,e)=>i>=0&&i<e?Math.sin(Fo*i/e):0,oc=i=>bt(i,0,1),$d=(i,e,t)=>kt.smoothstep(i,e,t);function a_(i){let e=new lt;i.add(e);let t=new mt({color:10266558,shininess:47,specular:16379342,side:dt}),n=new mt({color:14648392,shininess:38,specular:16770758}),r=new ho([[0,0],[.15,0],[.18,.047],[.178,.054],[.176,.053],[.148,.005],[0,.005]].map(([f,d])=>new Re(f,d)),112),s=r.attributes.position;for(let f=0;f<s.count;f++){let d=yr().fromBufferAttribute(s,f);if(d.y>.04){let g=1+.031*Math.sin(Math.atan2(d.x,d.z)*28);s.setXYZ(f,d.x*g,d.y,d.z*g)}}r.computeVertexNormals(),e.add(new Ge(r,t));let o=new Ge(new Ln(.181,.008,8,64),n);o.rotation.x=Fo/2,o.position.y=.05,e.add(o);let a=[16764744,16746574,1029535,15617605,16774333,8900149],l=new Pn(new jt(.032,.086),new vt({side:dt}),100);l.frustumCulled=!1,i.add(l);let c=new Ct;for(let f=0;f<l.count;f++)l.setColorAt(f,new we(a[f%a.length]));let u=[];for(let f=0;f<3;f++){let d=new Ge(new Ln(1,.018,6,40),new vt({color:16767603,transparent:!0,opacity:.8,depthWrite:!1}));i.add(d),u.push(d)}function h(f,d,g,x,m,p=!0){for(let[_,M]of u.entries()){let T=(g-_*.075)/(x?.59:.42);M.visible=T>=0&&T<1,M.visible&&(M.position.copy(f).addScaledVector(d,.23+T*(x?1.06:.63)),M.position.y+=.36+T*.24,M.quaternion.setFromUnitVectors(yr(0,0,1),d),M.scale.setScalar(.055+T*(x?.44:.19)),M.material.opacity=1-T)}if(e.visible=p&&m&&g>.24,l.visible=m&&g>.26&&g<3.8,!e.visible&&!(m&&!p))return;let b=oc((g-.24)/1.01),w=b+.045*Fn(b,1);if(e.position.copy(f).addScaledVector(d,1.14-.5*w),e.position.z+=.13*w,e.position.y+=.83*(1-b)+2.21*b*(1-b)+.011+.078*Fn(g-1.25,.25)+.028*Fn(g-1.5,.16),e.rotation.set(-2*Fo*b,3*b,-6*Fo*b-.41*Fn(g-1.25,.26)),e.scale.setScalar(oc(b*9)),!!l.visible){for(let _=0;_<l.count;_++){let M=_*2.39996,T=Math.max(0,g-.26-_%7*.036),E=.32+_%13*.095;c.position.copy(f).addScaledVector(d,1.47+E*T*Math.cos(M)),c.position.z+=Math.sin(M)*E*T,c.position.y+=Math.max(.026,.85+(1.45+_%14*.159)*T-2.27*T*T),c.rotation.set(M+4*T,7*T+M,9*T),c.scale.setScalar(1-$d(T,1.65,3.06)),c.updateMatrix(),l.setMatrixAt(_,c.matrix)}l.instanceMatrix.needsUpdate=!0}}return h}function Kd(i,e,t,n,r,s){let o=new lt;i.add(o);let a=rc();o.add(a.root);let l=a.root,c=a_(o),u=yr(),h=yr(),f=yr(1,0,0),d=yr(),g=sc("hic"),x=sc("bark"),m=sc("power"),p=sc("reply"),b=0,w=0,_=-99,M=0,T=-99,E=!1,I=null,v="roam",y=0,S=!1,L="",A=0,P=0,F=1,R=!1,N=ie=>{v=ie},D=()=>v!=="roam";function k(ie,me){p.textContent=ie,p.hidden=!1,P=b+me}function H(ie,me=.72){L=ie,A=b+me}function Z(){N("roam"),y=P=0,_=T=-99,E=S=R=!1,I=null,p.hidden=x.hidden=g.hidden=!0,m.style.transform="scaleX(0)",M=b+.38,x.classList.remove("hold")}let W=()=>v==="hello"||v==="charge";function ee(ie,me,he){if(!he){if(S=ie,!ie){y=0;return}if(v==="roam"&&b-_>.55){t.bark(!1),H("Ouaf\u202F!",.49),_=b;return}if(me){if(v==="hello"&&F===2){N("fit"),_=b,S=!1,t.bark(!1),H("Wouf\u202F!",.6),x.hidden=!0,k("\xAB\u202FNe bouge plus\u2026\u202F\xBB",1.2);return}v==="hello"&&(N("small"),_=b,t.bark(!1),H("Wouf\u202F?",.74),x.hidden=!0,k("\xAB Oh, adorable\u202F! Tu sais aussi faire peur\u202F? \xBB",2.45))}}}function ge(ie){if(N("hello"),S=!1,y=0,I=null,f.set(1,0,0),x.querySelector("span").textContent=F===2?"S\u2019asseoir":"Aboyer",x.hidden=!1,F===2){k("\xAB\u202FTu as tout retrouv\xE9\u202F! Assis, Marlow, que je t\u2019\xE9pingle ta cocarde.\u202F\xBB",4.6),_=-99;return}k("\xAB Fais-moi peur, Marlow\u202F! \xC7a arr\xEAtera mon\u2026 HIC\u202F! \xBB",4.2),M=b+.87,_=-99}function fe(ie){if(F===2){let me=[,["\xAB\u202FBien vu\u202F! J\u2019ai tout sem\xE9 en volant au-dessus de Metz. Quelle t\xEAte en l\u2019air\u202F!\u202F\xBB",3.4],["\xAB\u202FBleu marine et orange\u202F: les couleurs des Ambassadogs\u202F!\u202F\xBB",3.4],["\xAB\u202FLa place est fouill\xE9e. Le reste est tomb\xE9 dans la cath\xE9drale\u202F!\u202F\xBB",3.4],["\xAB\u202FLes vitraux brillent, mais pas autant que toi, Marlow.\u202F\xBB",3.2],["\xAB\u202FPlus qu\u2019une pi\xE8ce\u202F!\u202F\xBB",2.2],["\xAB\u202FTout y est\u202F! Rejoins-moi dans le ch\u0153ur pour la c\xE9r\xE9monie.\u202F\xBB",3.6]];me[ie]&&k(...me[ie]);return}ie===1&&k("\xAB Une mirabelle\u202F! J\u2019en avais mis\u2026 HIC\u2026 douze sur ma tarte. \xBB",3.3),ie===2&&k("\xAB \xC0 bien y r\xE9fl\xE9chir, le moule n\u2019\xE9tait pas comestible. \xBB",3.4),ie===3&&k("\xAB Vite, dans la cath\xE9drale\u202F! Je crois que je vais\u2026 HIC\u202F! \xBB",3.3)}function $(ie,me,he,oe,ke,O,et,Q,de,se,Ue){b=me;let le=D();P&&b>P&&(p.hidden=!0,P=0),v==="small"&&b-_>1.31&&(N("charge"),x.hidden=!1,S=!1,x.querySelector("span").textContent="Maintenir pour un gros WOUF",x.classList.add("hold")),v==="charge"&&(y=S?oc(y+ie/1.12):0,m.style.transform="scaleX("+y+")",y>=.9999&&(N("party"),_=b,T=b,E=!1,n(),t.bark(!0),H("WOUUUUF\u202F!",.85),p.hidden=x.hidden=!0));let Me=b-_,He=v==="party";He&&Me>1.25&&!E&&(E=!0,t.clang(),H("CLONG\u202F!",.78),k("\xAB Ah, le voil\xE0, mon moule\u202F! \xBB",1.64)),He&&Me>2.91&&T>=0&&(T=-99,t.hic(),H("Hic\u202F?",.89),k("Marlow vient d\u2019attraper le hoquet\u2026",1.2)),He&&Me>4.26&&(N("complete"),p.hidden=!0,s());let Ie=v==="fit";Ie&&Me>.9&&!R&&(R=!0,n(),t.medal(6),H("CLIC\u202F!",.8)),Ie&&Me>2.3&&Me-ie<=2.3&&k("\xAB\u202FMarlow, Ambassadog officiel de Metz\u202F!\u202F\xBB",2.1),Ie&&Me>4.6&&(N("complete"),p.hidden=!0,s()),le||f.set(Math.cos(et),0,Math.sin(et)),F===2?c(O,f,Me-1.4,Ie,Ie&&Me>1.4||F===2&&v==="complete",!1):c(O,f,Me,He,He||v==="complete"),l.visible=oe||he&&(!de||le),F===1&&!He&&b>M&&l.visible&&v!=="complete"&&(M=b+3.74,!oe&&!de&&(le||Q?.dist<6)&&(t.hic(),H("HIC\u202F!",.65)));let C=F===1?Fn(b-M+3.74,.34):0,X=He?Fn(Me-.1,.84):Ie?.35*Fn(Me-.85,.7):v==="small"?.28*Fn(Me-.08,.54):0;if(oe){se.updateMatrixWorld();let Y=Ue?1.78:1.62;d.set(Ue?.62:.648,Ue?.6:.385,.4).unproject(se);let ae=d.sub(se.position).normalize();l.position.copy(se.position).addScaledVector(ae,Y),l.position.y+=.025*Math.sin(b*1.72),l.rotation.y=Math.atan2(-ae.x,-ae.z)-.48,l.scale.setScalar(Ue?.145:Math.min(.291,.195*se.aspect)),a.animate(b,C,0,1,.28)}else if(le)l.position.copy(O),l.position.x+=1.46,l.position.y+=.69+.043*Math.sin(b*1.8),l.rotation.y=-1.2,l.scale.setScalar(Ue?.88:.99),a.animate(b,C,X,1,.19);else if(he&&Q){I!==Q.key&&(u.copy(l.position),h.set(Q.x,ke.nav.height(Q.x,Q.z)+1.11,Q.z),Q.key>=0&&(h.x+=.43,h.z+=.15),w=b-(I==null?3:0),I=Q.key);let Y=oc((b-w)/2.27);l.position.lerpVectors(u,h,$d(Y,0,1)),l.position.y+=.12*Math.sin(b*1.88)+Math.sin(Y*Fo)*Math.min(7,u.distanceTo(h)*.163);let ae=O.x-l.position.x,j=O.z-l.position.z;l.rotation.y=Math.atan2(ae,j),l.scale.setScalar(.94),a.animate(b,C,0,1,.125)}if(g.hidden=oe||b>A||!L,!g.hidden){se.updateMatrixWorld();let Y=L==="CLIC\u202F!",ae=L.startsWith("C")&&!Y,j=L.startsWith("W")||L.startsWith("O")||L.startsWith("Hic")||Y;d.copy(j?O:l.position),d.y+=j?.68:ae?.28:.65,ae&&(d.x-=.62),d.project(se),g.hidden=Math.abs(d.x)>1.05||d.z>1||d.z<-1,g.textContent=L,g.style.left=bt((d.x+1)*50,15,85)+"%",g.style.top=bt((1-d.y)*50,17,75)+"%",g.classList.toggle("loud",He&&Me<1)}if(Ie){let Y=Me<3.5;return{bounce:Y?0:Fn(Me-3.55,.42)*.13,charge:0,lookUp:!0,sit:Y,dressed:R,shine:R?Fn(Me-.9,1.3):0}}return{bounce:Fn(Me,He?.51:.32)*(He?.16:.054),charge:v==="charge"?y:0,lookUp:D(),dressed:F===2&&v==="complete",shine:0}}function re(ie,me,he){let oe=he?1:0,ke=v==="party"||v==="fit"?.19*Fn(b-_,2.4):0;ie.position.copy(me).add(yr(-.65-oe*1.18,.85+oe*.21,1.91-oe*.23+ke)),ie.fov=he?72:Math.max(46,62/ie.aspect),ie.lookAt(me.x+.76,me.y+.54+ke*.45,me.z),ie.updateProjectionMatrix()}return{root:o,dragon:l,update:$,press:ee,reset:Z,encounter:ge,acting:D,endView:re,collect:fe,ready:W,setLevel:ie=>{F=ie},status:()=>({state:v,charge:y,mould:E,level:F,dressed:R})}}function jd(i,e,t,n){let r=new Cn(256,256,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:li}),s=new ur(-1,1,1,-1,.1,15);s.layers.set(3),s.up.set(0,0,-1);for(let d of[t,n])d.traverse(g=>{g.isMesh&&g.layers.enable(3)});let o={value:new B},a={value:new ht},l={value:r.texture},c=new vt({side:dt,depthTest:!1,depthWrite:!1,fog:!1});c.onBeforeCompile=d=>{d.uniforms.uProjection=o,d.vertexShader=`uniform vec3 uProjection;
`+d.vertexShader.replace("#include <project_vertex>",`
     vec4 ink=modelMatrix*vec4(transformed,1.);
     ink.xz-=uProjection.xz*(ink.y-uProjection.y);
     gl_Position=projectionMatrix * viewMatrix * ink;
   `)};let u=new we;function h(d,g,x,m,p,b){if(b){a.value.set(0,0,1,0);return}let[w,_,M]=x?[.12,.14,.29]:[[-.542,.625,.56],[-1.95,.784,.57],[.505,.666,.39]][m],T=p?1.82:m===1?1.37:.99,E=d.x+(p?.7:0);a.value.set(E,d.z,T,M),o.value.set(w,g,_),s.position.set(E,g+5,d.z),s.lookAt(E,g,d.z),s.right!==T&&(s.left=s.bottom=-T,s.right=s.top=T,s.updateProjectionMatrix());let I=i.background,v=i.overrideMaterial,y=e.getRenderTarget(),S=e.getClearAlpha(),L=e.shadowMap.enabled;e.getClearColor(u),i.background=null,i.overrideMaterial=c,e.shadowMap.enabled=!1,e.setClearColor(0,0),e.setRenderTarget(r),e.render(i,s),e.setRenderTarget(y),e.setClearColor(u,S),e.shadowMap.enabled=L,i.overrideMaterial=v,i.background=I}function f(d){d.uniforms.uShadowCenter=a,d.uniforms.uShadowTexture=l,d.fragmentShader=`uniform vec4 uShadowCenter;uniform sampler2D uShadowTexture;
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
     `)}return{draw:h,apply:f}}var l_=[[-34,62.5,.773,0,-1],[-12,62.5,.704,0,-1],[8,62.5,.678,0,-1],[27.6,44.2,.518,-1,0],[27.6,57.2,.68,-1,0]],c_=[[-50.501,2.457,.926,1,0],[-50.501,-2.457,.926,1,0]],ac=[["La cath\xE9drale depuis la place",0,-35,58.4,[-20,32,0],80],["L\u2019h\xF4tel de ville",0,-49,39,[-17,7,78],60],["Le corps de garde",0,-33,44,[29,7,46],54],["La fa\xE7ade ouest",0,-99,1,[-61,21,0],79],["Le portail",0,-79,0,[-61,3,0],69],["Le banc de la place",0,-34,61,null,0],["La grande nef",1,-53,0,[0,9,0],70],["Les vo\xFBtes",1,-36,0,[-34,41,0],79],["Les vitraux",1,-12,-1,[-12,14,-16],68],["La crois\xE9e du transept",1,7,0,[-61,13,0],66],["Le ch\u0153ur",1,8,0,[28,8,2],66],["Une chaise dans la nef",1,-51.5,2.4,null,0]];function Xu(i,e,t){let n;for(let[r,[s,o,a,l,c]]of(i?c_:l_).entries()){let u=je(e.x,e.z,s,o);if(t!==void 0&&t!==r||n&&n.dist<u)continue;let h=i?0:.507,f=s+h*c-(i?.004:.025)*l,d=o-h*l-(i?.004:.025)*c;n={index:r,x:f,y:a+(i?0:.007),z:d,dist:u,dx:l,dz:c,heading:Math.atan2(c,l),exit:i?[-51.55,Math.sign(o)*1.48]:[f+l*1.35+(r===2?.99:0),d+c*1.35]}}return n}function Qd(i,e,t){if(i.clear(e,t))return[e,t];for(let n=.08;n<=3;n+=.08)for(let r=0;r<32;r++){let s=r*Math.PI/16,o=e+n*Math.cos(s),a=t+n*Math.sin(s);if(i.clear(o,a))return[o,a]}throw Error("Point de vue hors de la zone de visite")}function ep(i,e,t,n,r,s,o,a,l){let c=t&&!n?-t.dz*.875:0,u=t&&!n?t.dx*.875:0,h=e.x+c,f=e.y+(t?.805:1.59),d=e.z+u;i.position.set(h,f,d),i.clearViewOffset(),i.fov=bt(o+(l?13:0),24,96),i.lookAt(a.set(h+Math.cos(r)*Math.cos(s),f-Math.sin(s),d+Math.sin(r)*Math.cos(s))),i.updateProjectionMatrix()}function tp(i,e){let t=i.querySelectorAll("section");ac.forEach(([n,r,s,o,a],l)=>{let c=document.createElement("button");c.dataset.spot=l,c.type="button";let u=document.createElementNS("http://www.w3.org/2000/svg","svg"),h=document.createElementNS(u.namespaceURI,"use");h.setAttribute("href",a?"#pin":"#sofa"),u.append(h),c.append(u,document.createTextNode(n)),c.addEventListener("click",()=>e(l)),t[r].append(c)})}var Ht=[{label:"La cath\xE9drale",zone:0,spot:[-33,52.5],aim:[-30,6,14],tip:"Mets la cath\xE9drale derri\xE8re Marlow."},{label:"L\u2019h\xF4tel de ville",zone:0,spot:[-24,59],aim:[-24,5,67.6],tip:"L\u2019h\xF4tel de ville doit \xEAtre dans la photo."},{label:"Le banc de la place",zone:0,spot:[-12,62],bench:1,tip:"Assieds Marlow sur le banc."},{label:"Avec Arry",zone:0,friend:!0,tip:"Appelle Arry et prenez la pose tous les deux."},{label:"Les vitraux",zone:1,spot:[-12,-10],aim:[-12,6,-15.5],tilt:-.3,tip:"Les vitraux doivent \xEAtre derri\xE8re Marlow."},{label:"Le Graoully dans le ch\u0153ur",zone:1,spot:[14,0],aim:[15.9,1.05,.42],dragon:!0,tip:"Le Graoully doit \xEAtre dans la photo."}],u_="#f6c84c",h_="#1f2c5c";function f_(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.translate(128,128);let t=e.createRadialGradient(0,0,40,0,0,128);t.addColorStop(0,"rgba(255,214,110,.55)"),t.addColorStop(.72,"rgba(255,196,70,.3)"),t.addColorStop(1,"rgba(255,190,60,0)"),e.fillStyle=t,e.fillRect(-128,-128,256,256),e.strokeStyle="#ffe7a3",e.lineWidth=9,e.beginPath(),e.arc(0,0,92,0,7),e.stroke(),e.fillStyle="#ffd25e";for(let[r,s,o,a]of[[0,22,34,28],[-40,-14,13,17],[-15,-42,13,17],[15,-42,13,17],[40,-14,13,17]])e.beginPath(),e.ellipse(r,s,o,a,0,0,7),e.fill();let n=new qt(i);return n.colorSpace=xt,n}var np=i=>"\u2605".repeat(i)+"\u2606".repeat(3-i);function ip(i){let e=new lt;e.name="Album",i.add(e);let t=new vt({map:f_(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),n=new vt({color:16766315,transparent:!0,opacity:.18,depthWrite:!1,side:dt,blending:ai}),r=Ht.map(()=>{let I=new lt,v=new Ge(new jt(1.1,1.1).rotateX(-Math.PI/2),t),y=new Ge(new Ot(.42,.5,2.6,24,1,!0),n);return y.position.y=1.3,I.add(v,y),I.visible=!1,e.add(I),I}),s=rc();s.root.scale.setScalar(.99),s.root.visible=!1,e.add(s.root);let o=new Map,a=new Map,l=!1,c=0;function u(I,v,y){l=y,c=v,a.clear();for(let[A,P]of Ht.entries()){if(r[A].visible=!1,!y||P.zone!==v||!P.spot)continue;let[F,R]=P.spot;if(!I.nav.clear(F,R))for(let N=.1;N<3&&!I.nav.clear(F,R);N+=.1)for(let D=0;D<24;D++){let k=P.spot[0]+N*Math.cos(D*Math.PI/12),H=P.spot[1]+N*Math.sin(D*Math.PI/12);if(I.nav.clear(k,H)){F=k,R=H;break}}a.set(A,[F,R]),r[A].position.set(F,I.nav.height(F,R)+.02,R)}let[S,,L]=Ht[5].aim;s.root.position.set(S,I.nav.height(S,L)+.72,L),s.root.rotation.y=-1.25,s.root.visible=y&&v===1}function h(I,v){let y=Ht[I];return y.zone!==c?null:y.friend?v?[v.x,v.z]:null:a.get(I)||null}function f(I,v,y){let S=-1,L=null,A=1/0;for(let[P,F]of Ht.entries()){let R=h(P,y);if(!R)continue;let N=je(v.x,v.z,...R),D=F.friend?3.6:F.bench!=null?2.6:1.7;N<D&&(S<0||!o.has(P))&&(S=P),!o.has(P)&&N<A&&(A=N,L={key:P,x:R[0],z:R[1],dist:N});let k=r[P];F.spot&&(k.visible=l&&!o.has(P),k.children[0].rotation.y=I*.6,k.children[1].material.opacity=.13+.07*Math.sin(I*2.4+P))}return s.root.visible&&s.animate(I,0,0,1,-.15),{near:S,next:L}}let d=new B,g=new B,x=new B,m=992/1116;function p(I,v,y=.92){d.copy(v).project(I);let S=Math.min(1,m/I.aspect),L=Math.min(1,I.aspect/m);return d.z>-1&&d.z<1&&Math.abs(d.x)<y*S&&Math.abs(d.y)<y*L}function b(I,{camera:v,dog:y,face:S,sitting:L,seated:A,golden:P,ozzy:F}){let R=Ht[I],N=[];y.getObjectByName("Tete").getWorldPosition(g);let D;R.bench!=null?D=!!A:R.friend?D=!!F&&p(v,x.set(F.x,g.y-.05,F.z),.95):D=[1,.6,.3].some(fe=>p(v,x.set(R.aim[0],R.aim[1]*fe,R.aim[2]),.95)),D||N.push(R.tip),x.copy(v.position).sub(g),x.y=0,x.normalize();let k=Math.cos(S)*x.x+Math.sin(S)*x.z,H=v.position.distanceTo(g),Z=p(v,g,.9)&&k>.55&&H>.6&&H<7;Z||N.push("Touche l\u2019appareil photo pour voir Marlow de face.");let W=!!L||!!A;W||N.push("Assieds Marlow pour la pose.");let ee=Number(D)+Number(Z)+Number(W),ge=P&&ee<3&&ee>0;return ge&&ee++,{stars:Math.max(1,ee),tips:N,glow:ge}}function w(I,v,y){let N=document.createElement("canvas");N.width=1080,N.height=1350;let D=N.getContext("2d");D.fillStyle="#fffdf8",D.fillRect(0,0,1080,1350);let k=I.width,H=I.height,Z=992/1116,W=k,ee=k/Z;return ee>H&&(ee=H,W=H*Z),D.drawImage(I,(k-W)/2,(H-ee)/2,W,ee,44,44,992,1116),D.textAlign="center",D.textBaseline="middle",D.fillStyle=h_,D.font="italic 600 54px Georgia,serif",D.fillText(Ht[v].label,1080/2,1222),D.fillStyle=u_,D.font="54px system-ui,sans-serif",D.fillText(np(y),1080/2-150,1298),D.fillStyle="#8a6a3a",D.font="600 30px system-ui,sans-serif",D.textAlign="left",D.fillText("Marlow \xE0 Metz \xB7 Ambassadog",1080/2-60,1300),N.toDataURL("image/jpeg",.9)}function _(I,v,y){let S=o.get(I);return S&&S.stars>v.stars?!1:(o.set(I,{...v,image:y}),!0)}function M(){o.clear()}return{root:e,mount:u,update:f,score:b,develop:w,keep:_,reset:M,marks:I=>{for(let[v,y]of r.entries())y.visible=I&&l&&!!Ht[v].spot&&Ht[v].zone===c&&!o.has(v)},taken:o,total:()=>[...o.values()].reduce((I,v)=>I+v.stars,0),stars:np,count:()=>o.size}}function rp(i,e){let t=i.querySelector("#albumGrid");t.textContent="",i.querySelector("#albumScore").textContent=e.total()+" \xE9toiles sur 18 \xB7 Bravo, Marlow !";for(let[n,r]of Ht.entries()){let s=e.taken.get(n),o=document.createElement("figure");if(s){let l=document.createElement("img");l.src=s.image,l.alt="Photo de Marlow \xB7 "+r.label,o.append(l)}let a=document.createElement("figcaption");if(a.textContent=r.label+(s?" \xB7 "+e.stars(s.stars):""),o.append(a),s){let l=document.createElement("button");l.className="secondary",l.type="button",l.textContent="Enregistrer",l.addEventListener("click",()=>d_(s.image,"marlow-metz-"+(n+1)+".jpg")),o.append(l)}t.append(o)}i.showModal()}async function d_(i,e){try{let n=atob(i.split(",")[1]),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);let s=new Blob([r],{type:"image/jpeg"}),o=new File([s],e,{type:"image/jpeg"});if(navigator.canShare?.({files:[o]})){await navigator.share({files:[o],title:"Marlow \xE0 Metz"});return}}catch(n){if(n?.name==="AbortError")return}let t=document.createElement("a");t.href=i,t.download=e,document.body.append(t),t.click(),t.remove()}var jn=Math.PI,p_={Eddy:[{zone:0,at:[-29.25,29.55],face:0,reach:3.4,where:"derri\xE8re la jardini\xE8re"},{zone:0,at:[1.5,29.55],face:jn,reach:3.4,where:"derri\xE8re la jardini\xE8re"},{zone:1,at:[-35,-9.3],face:0,where:"derri\xE8re une colonne"},{zone:1,at:[4,9.6],face:jn,where:"derri\xE8re une colonne du ch\u0153ur"}],Arya:[{zone:0,at:[-12,62.75],face:0,reach:2.2,where:"sous un banc"},{zone:0,at:[8,62.75],face:jn,reach:2.2,where:"sous un banc"},{zone:1,at:[-30,6.2],face:0,where:"derri\xE8re les chaises"},{zone:1,at:[-48,-6.2],face:jn,where:"derri\xE8re les chaises"}],Ozzy:[{zone:0,at:[-34,62.75],face:0,reach:2.2,where:"sous un banc"},{zone:0,at:[27.85,44.2],face:jn/2,reach:2.2,where:"sous un banc"},{zone:1,at:[-17.6,-9.3],face:0,where:"derri\xE8re une colonne"},{zone:1,at:[-44.6,9.6],face:jn,where:"derri\xE8re une colonne"}]};function m_(i){let e=Do({shells:9,density:430,tip:1.12}),t=e.skin,n=[],r=i.shiny(1446160,70),s=i.shiny(2823688,120),o=i.shiny(3810324,20),a=new we(14462572),l=new we(15784110),c=new we(13211219),u=new we(16180936),h=(y,S,L)=>y.clone().lerp(S,Math.max(0,Math.min(1,L))),f=(y,S,L=!0)=>(y.add(S),L&&n.push(...e.furry(S)),S),d=new lt;d.name="Eddy";let g=i.joint(d,0,0,0),x=.4,m=i.joint(g,0,x,0);f(m,Un([{p:[-.34,0],w:.03,up:.03,dn:.03},{p:[-.3,.01],w:.095,up:.075,dn:.075},{p:[-.19,.015],w:.11,up:.08,dn:.085},{p:[-.05,.02],w:.12,up:.085,dn:.13},{p:[.1,.025],w:.125,up:.09,dn:.15},{p:[.21,.03],w:.105,up:.09,dn:.13},{p:[.28,.02],w:.07,up:.07,dn:.09},{p:[.31,0],w:.02,up:.02,dn:.02}],{mat:t,colour:(y,S)=>h(h(c,a,.6+S*-.6),l,(-S-.2)*1.6),fur:(y,S)=>.009+(S<-.2?.045*Math.min(1,(-S-.2)*2)*(y>.35?1:.6):0)+(y>.75&&S<.3?.02:0)})),f(m,Un([{p:[.12,.04],w:.075,up:.08,dn:.085},{p:[.22,.1],w:.07,up:.072,dn:.082},{p:[.3,.16],w:.06,up:.062,dn:.068},{p:[.345,.19],w:.05,up:.05,dn:.05}],{mat:t,colour:(y,S)=>h(a,l,-S*.9),fur:(y,S)=>.018+(S<0?.02:0)}));let p=i.joint(m,.36,.2,0);p.scale.setScalar(1.18);let b=f(p,Un([{p:[-.075,0],w:.03,up:.03,dn:.03},{p:[-.055,.004],w:.058,up:.055,dn:.05},{p:[-.005,.005],w:.066,up:.058,dn:.055},{p:[.045,0],w:.058,up:.046,dn:.052},{p:[.075,-.016],w:.045,up:.03,dn:.046},{p:[.13,-.022],w:.04,up:.027,dn:.042},{p:[.168,-.022],w:.034,up:.025,dn:.036},{p:[.184,-.022],w:.016,up:.014,dn:.016}],{mat:t,colour:(y,S)=>y>.55?h(a,l,.15+-S*.3):h(a,c,S*.4),fur:(y,S)=>y<.45?.008:.003})),w=vr(p,b,[.3,-.004,0],[0,-.004,0],.006);i.blob(p,r,w.x,w.y,0,.021,.017,.027);for(let y of[-1,1])i.blob(p,r,w.x+.006,w.y-.001,y*.011,.004,.005,.006);let _=i.blob(p,i.pink,.11,-.062,0,.026,.007,.02,0,0,-.15),M=[];for(let y of[-1,1]){let S=vr(p,b,[.2,.022,y*.14],[0,.022,y*.02],.004);i.blob(p,o,S.x,S.y,S.z,.014,.0095,.011,0,y*-.5,0),i.blob(p,s,S.x+.002,S.y,S.z+y*.002,.011,.0085,.009,0,y*-.5,0),i.blob(p,i.shine,S.x+.006,S.y+.003,S.z+y*.005,.0025);let L=i.joint(p,-.005,.035,y*.06),A=Un([{p:[0,.01],w:.01,up:.022,dn:.022},{p:[.01,-.03],w:.011,up:.035,dn:.03},{p:[.018,-.075],w:.01,up:.032,dn:.028},{p:[.02,-.1],w:.006,up:.012,dn:.012}],{mat:t,colour:()=>c,fur:()=>.016,ring:16});A.rotation.y=y*-.15,f(L,A),L.userData.side=y,M.push(L)}let T=i.joint(m,-.32,.04,0);f(T,Un([{p:[0,0],w:.03,up:.03,dn:.03},{p:[-.12,.02],w:.024,up:.024,dn:.024},{p:[-.25,0],w:.018,up:.018,dn:.018},{p:[-.36,-.05],w:.008,up:.008,dn:.008}],{mat:t,colour:(y,S)=>h(a,u,S*1.2),fur:(y,S)=>.02+(S>0?.06*Math.sin(Math.PI*Math.min(1,y*1.2)):0),ring:16}));let E=[],I=(y,S,L,A)=>{let P=i.joint(g,y,S,L);f(P,Un(A?[{p:[0,.1],w:.015,up:.015,dn:.015},{p:[0,.05],w:.044,up:.05,dn:.05},{p:[.005,-.05],w:.038,up:.04,dn:.043},{p:[0,-.19],w:.03,up:.032,dn:.034}]:[{p:[0,.11],w:.015,up:.015,dn:.015},{p:[0,.06],w:.055,up:.062,dn:.062},{p:[-.01,-.03],w:.052,up:.06,dn:.066},{p:[.02,-.17],w:.032,up:.035,dn:.04}],{mat:t,colour:(D,k)=>h(a,l,-k*.8),fur:(D,k)=>.012+(k<-.1?.035*(A?D:1-D*.5):0),ring:18}));let F=i.joint(P,A?0:.02,A?-.17:-.15,0);f(F,Un(A?[{p:[0,.055],w:.012,up:.012,dn:.012},{p:[0,.03],w:.031,up:.033,dn:.035},{p:[.004,-.12],w:.023,up:.024,dn:.026},{p:[.008,-.16],w:.021,up:.022,dn:.024}]:[{p:[0,.06],w:.012,up:.012,dn:.012},{p:[0,.035],w:.034,up:.037,dn:.042},{p:[-.05,-.1],w:.024,up:.026,dn:.03},{p:[-.043,-.2],w:.021,up:.022,dn:.024}],{mat:t,colour:()=>h(a,l,.35),fur:(D,k)=>.006+(k<0&&D<.5?.02:0),ring:16}));let R=A?-.172:-.212,N=A?.022:-.02;i.blob(F,t,N,R,0,.034,.02,.03),i.blob(F,t,N+.012,R-.003,0,.03,.017,.028),E.push({hip:P,knee:F,front:!!A})};I(.19,.36,.07,1),I(.19,.36,-.07,1),I(-.24,.38,.072,0),I(-.24,.38,-.072,0);let v=h(a,l,.45);for(let y of d.getObjectsByProperty("material",t))if(!y.geometry.getAttribute("color")){let S=y.geometry=y.geometry.clone(),L=S.getAttribute("position").count;S.setAttribute("color",new We(new Array(L*3).fill(0).map((A,P)=>[v.r,v.g,v.b][P%3]),3)),S.setAttribute("fur",new We(new Array(L).fill(.009),1)),n.push(...e.furry(y))}return{name:"Eddy",fem:!1,dog:d,model:g,body:m,head:p,tail:T,ears:M,legs:E,tongue:_,hipY:.36,bodyY:x,shade:2.3,tagY:.98,stride:.5,lie:{front:1.45,rear:1.5},shells:n,sink:.78}}function g_(i){let e=Do({shells:2,shine:16,density:1e3,tip:1.03}),t=Do({shells:8,density:380,tip:1.12}),n=[],r=e.skin,s=new we(16183788),o=new we(9071714),a=new we(12878671),l=new we(15519174),c=[[-.02,.41,.03,.215,o],[-.17,.39,-.02,.17,o],[.1,.42,-.01,.15,o],[.04,.35,.13,.085,o],[-.08,.34,-.13,.09,o],[-.19,.3,-.1,.075,o],[-.15,.3,.1,.06,o],[.16,.36,.11,.03,a],[.16,.36,-.11,.03,a],[.17,.14,.105,.045,a],[.17,.14,-.105,.045,a]],u=new B,h=N=>(D,k,H,Z)=>{u.copy(Z).applyMatrix4(N.matrixWorld);let W=s.clone().lerp(l,Math.max(0,Math.min(1,(u.x-.37)/.05))*.75);for(let[me,he,oe,ke,O]of c){let et=Math.hypot(u.x-me,u.y-he,u.z-oe),Q=Math.max(0,Math.min(1,1-(et-ke*.8)/(ke*.3)));Q>0&&W.lerp(O,Q)}let{x:ee,y:ge,z:fe}=u,$=me=>Math.max(0,Math.min(1,me)),re=$((ee-.3)/.02)*$(1-(Math.abs(fe)-.012-Math.max(0,ee-.36)*.6)/.008),ie=$((ee-.12)/.04)*$((.42-ge)/.03)*$(1-(Math.abs(fe)-.07)/.03);return W.lerp(s.clone().lerp(l,$((ee-.37)/.05)*.75),Math.max(re,ie)),W},f=new lt;f.name="Arya";let d=i.joint(f,0,0,0),g=.31,x=i.joint(d,0,g,0),m=[],p=(N,D,k)=>{let H=Un(D,{mat:r,q:.92,...k});return N.add(H),m.push(H),H};p(x,[{p:[-.258,-.06],w:.025,up:.025,dn:.025},{p:[-.25,-.03],w:.055,up:.06,dn:.06},{p:[-.228,-.005],w:.095,up:.078,dn:.085},{p:[-.19,.01],w:.122,up:.086,dn:.092},{p:[-.1,.012],w:.125,up:.085,dn:.095},{p:[.03,.015],w:.145,up:.095,dn:.13},{p:[.14,.02],w:.16,up:.1,dn:.14},{p:[.2,.02],w:.15,up:.095,dn:.12},{p:[.26,0],w:.11,up:.07,dn:.09},{p:[.285,-.01],w:.03,up:.03,dn:.03}]),p(x,[{p:[.14,.05],w:.09,up:.085,dn:.09},{p:[.22,.1],w:.09,up:.085,dn:.09},{p:[.28,.14],w:.08,up:.075,dn:.08}]);let b=i.joint(x,.285,.135,0);b.scale.setScalar(1.2);let w=p(b,[{p:[-.065,0],w:.05,up:.05,dn:.05},{p:[-.04,.005],w:.088,up:.07,dn:.068},{p:[.015,.005],w:.1,up:.068,dn:.078},{p:[.058,-.003],w:.09,up:.052,dn:.078},{p:[.085,-.02],w:.08,up:.036,dn:.072},{p:[.11,-.026],w:.07,up:.03,dn:.064},{p:[.125,-.028],w:.035,up:.018,dn:.03}],{q:.82}),_=i.shiny(11040112,40),M=i.shiny(3810854,20),T=i.shiny(10988952,120),E=i.shiny(1709330,120),I=i.shiny(14197664,25),v=vr(b,w,[.3,-.01,0],[0,-.01,0],.008);i.blob(b,_,v.x,v.y,0,.02,.02,.036);for(let N of[-1,1])i.blob(b,M,v.x+.014,v.y-.003,N*.014,.004,.005,.008,0,0,N*.3);let y=i.blob(b,i.pink,.092,-.088,0,.022,.006,.022),S=Un([{p:[-.075,-.025],w:.022,up:.02,dn:.02},{p:[-.06,-.05],w:.03,up:.03,dn:.035},{p:[-.03,-.068],w:.03,up:.03,dn:.03},{p:[0,-.064],w:.028,up:.028,dn:.026},{p:[.03,-.068],w:.03,up:.03,dn:.03},{p:[.06,-.05],w:.03,up:.03,dn:.035},{p:[.075,-.025],w:.022,up:.02,dn:.02}],{mat:r,ring:16});S.rotation.y=-Math.PI/2,S.position.set(.096,0,0),b.add(S);let L=[];for(let N of[-1,1]){let D=vr(b,w,[.25,.022,N*.11],[0,.022,N*.035],.008);{let Z=b.localToWorld(D.clone());c.push([Z.x-.035,Z.y+.016,Z.z+N*.014,N<0?.074:.064,o],[Z.x+.002,Z.y+.026,Z.z+N*.004,.016,a],[Z.x+.006,Z.y-.048,Z.z+N*.006,.024,a])}i.blob(b,I,D.x-.001,D.y,D.z,.0145,.0125,.011,0,N*-.7,0),i.blob(b,T,D.x+.004,D.y,D.z+N*.003,.0125,.0115,.011,0,N*-.7,0),i.blob(b,E,D.x+.009,D.y,D.z+N*.005,.0055,.0055,.004,0,N*-.7,0),i.blob(b,i.shine,D.x+.011,D.y+.004,D.z+N*.006,.002),i.blob(b,r,D.x+.001,D.y+.008,D.z,.016,.0065,.014,0,N*-.7,-.15);let k=i.joint(b,-.015,.07,N*.112),H=Un([{p:[0,.008],w:.009,up:.024,dn:.024},{p:[.012,-.025],w:.011,up:.042,dn:.036},{p:[.02,-.07],w:.01,up:.046,dn:.038},{p:[.022,-.11],w:.007,up:.03,dn:.026},{p:[.02,-.128],w:.003,up:.01,dn:.01}],{mat:t.skin,ring:16,colour:Z=>o.clone().lerp(a,Z>.7?(Z-.7)*1.5:0),fur:Z=>.006+.03*Z*Z});H.rotation.x=N*-.17,H.rotation.z=-.1,k.add(H),n.push(...t.furry(H)),k.userData.side=N,L.push(k)}let A=i.joint(x,-.245,.035,.01);A.rotation.y=.25,p(A,[{p:[0,0],w:.024,up:.024,dn:.024},{p:[-.05,-.025],w:.018,up:.018,dn:.018},{p:[-.08,-.07],w:.012,up:.012,dn:.012},{p:[-.085,-.1],w:.005,up:.005,dn:.005}],{ring:14,q:1});let P=[],F=(N,D,k,H,Z=0)=>{let W=i.joint(d,N,D,k);p(W,H?[{p:[0,.1],w:.02,up:.02,dn:.02},{p:[0,.06],w:.072,up:.085,dn:.08},{p:[.005,-.05],w:.055,up:.056,dn:.056},{p:[0,-.135],w:.047,up:.047,dn:.047}]:[{p:[.01,.1],w:.02,up:.02,dn:.02},{p:[0,.07],w:.068*(1+Z*.06),up:.085,dn:.08},{p:[-.025,0],w:.07*(1+Z*.06),up:.088*(1+Z*.04),dn:.085},{p:[.005,-.075],w:.052,up:.055,dn:.055},{p:[.02,-.12],w:.042,up:.044,dn:.046}],{ring:20,q:1});let ee=i.joint(W,H?0:.02,H?-.135:-.12,0);p(ee,H?[{p:[0,.05],w:.015,up:.015,dn:.015},{p:[0,.03],w:.049,up:.049,dn:.049},{p:[.004,-.09],w:.04,up:.04,dn:.04},{p:[.008,-.115],w:.038,up:.038,dn:.038}]:[{p:[0,.05],w:.015,up:.015,dn:.015},{p:[0,.03],w:.047,up:.05,dn:.054},{p:[-.04,-.075],w:.038,up:.04,dn:.042},{p:[-.035,-.14],w:.035,up:.035,dn:.035}],{ring:16,q:1});let ge=H?-.128:-.155,fe=H?.022:-.012;i.blob(ee,r,fe,ge,0,.045,.022,.043),i.blob(ee,r,fe+.02,ge-.002,0,.034,.018,.04),P.push({hip:W,knee:ee,front:!!H,rest:H?0:Z*-.09})};F(.16,.28,.1,1),F(.16,.28,-.1,1),F(-.135,.29,.09,0,1),F(-.165,.285,-.086,0,-1),f.updateMatrixWorld(!0);for(let N of f.getObjectsByProperty("material",r)){let D=N.geometry=N.geometry.clone(),k=D.getAttribute("position"),H=k.count,Z=h(N),W=new B,ee=new Float32Array(H*3);for(let ge=0;ge<H;ge++){W.fromBufferAttribute(k,ge);let fe=Z(0,0,0,W);ee.set([fe.r,fe.g,fe.b],3*ge)}D.setAttribute("color",new ft(ee,3)),D.setAttribute("fur",new We(new Float32Array(H).fill(.0035),1))}let R=[];for(let N of[...f.getObjectsByProperty("material",r)])R.push(...e.furry(N));return{name:"Arya",fem:!0,dog:f,model:d,body:x,head:b,tail:A,ears:L,legs:P,tongue:y,hipY:.28,bodyY:g,shade:2,tagY:.82,stride:.42,lie:{front:1.4,rear:-1.35},shells:[...R,...n],sink:.7}}function x_(i){let e=Do({shells:8,density:460,tip:1.12}),t=e.skin,n=[],r=i.shiny(1314832,70),s=i.shiny(1182472,130),o=i.shiny(2758156,20),a=new we(16315114),l=new we(15721167),c=new we(11556906),u=new we(9650972),h=new we(13072958),f=(A,P,F)=>A.clone().lerp(P,Math.max(0,Math.min(1,F))),d=(A,P,F)=>{let R=Math.max(0,Math.min(1,(F-A)/(P-A)));return R*R*(3-2*R)},g=new lt;g.name="Ozzy";let x=i.joint(g,0,0,0),m=.25,p=i.joint(x,0,m,0),b=(A,P,F)=>{let R=Un(P,{mat:t,...F});return A.add(R),R};b(p,[{p:[-.2,0],w:.02,up:.02,dn:.02},{p:[-.178,.006],w:.068,up:.055,dn:.056},{p:[-.1,.01],w:.078,up:.06,dn:.066},{p:[0,.012],w:.083,up:.062,dn:.08},{p:[.09,.014],w:.084,up:.064,dn:.09},{p:[.15,.014],w:.074,up:.064,dn:.086},{p:[.185,.005],w:.05,up:.05,dn:.062},{p:[.2,0],w:.015,up:.015,dn:.015}],{fur:(A,P)=>.009+(P<-.25?.04*Math.min(1,(-P-.25)*2.2)*(A>.3?1:.5):0)+(A>.68&&P<.35?.03:0)}),b(p,[{p:[.08,.03],w:.055,up:.056,dn:.062},{p:[.15,.08],w:.05,up:.052,dn:.06},{p:[.2,.12],w:.044,up:.045,dn:.05},{p:[.225,.14],w:.034,up:.034,dn:.034}],{fur:(A,P)=>.022+(P<0?.02:0)});let w=i.joint(p,.235,.15,0),_=b(w,[{p:[-.062,0],w:.03,up:.03,dn:.03},{p:[-.045,.006],w:.054,up:.054,dn:.045},{p:[-.005,.009],w:.062,up:.06,dn:.05},{p:[.032,.002],w:.055,up:.047,dn:.046},{p:[.054,-.017],w:.036,up:.026,dn:.036},{p:[.083,-.021],w:.03,up:.022,dn:.031},{p:[.098,-.021],w:.013,up:.012,dn:.013}],{fur:A=>A<.5?.006:.003}),M=vr(w,_,[.3,-.01,0],[0,-.01,0],.005);i.blob(w,r,M.x,M.y,0,.014,.012,.019);for(let A of[-1,1])i.blob(w,r,M.x+.004,M.y-.001,A*.008,.003,.0035,.004);let T=i.blob(w,i.pink,.072,-.045,0,.018,.005,.014,0,0,-.15),E=[];for(let A of[-1,1]){let P=vr(w,_,[.2,.012,A*.12],[0,.012,A*.02],.006);i.blob(w,o,P.x,P.y,P.z,.0145,.013,.011,0,A*-.6,0),i.blob(w,s,P.x+.002,P.y,P.z+A*.002,.0125,.0115,.0095,0,A*-.6,0),i.blob(w,i.shine,P.x+.008,P.y+.004,P.z+A*.005,.0028);let F=i.joint(w,-.012,.04,A*.05),R=b(F,[{p:[0,.01],w:.01,up:.024,dn:.024},{p:[.01,-.03],w:.012,up:.04,dn:.034},{p:[.016,-.085],w:.012,up:.046,dn:.04},{p:[.014,-.14],w:.009,up:.038,dn:.032},{p:[.01,-.172],w:.004,up:.014,dn:.012}],{ring:16,colour:(N,D)=>f(f(u,c,N*1.4),h,(N-.6)*1.2+D*.15),fur:N=>.012+.04*N*N});R.userData.keep=!0,R.rotation.x=A*-.14,R.rotation.y=A*-.1,F.userData.side=A,E.push(F)}let I=i.joint(p,-.19,.035,0);b(I,[{p:[0,0],w:.018,up:.018,dn:.018},{p:[-.07,.035],w:.014,up:.014,dn:.014},{p:[-.14,.05],w:.01,up:.01,dn:.01},{p:[-.19,.045],w:.005,up:.005,dn:.005}],{ring:14,fur:(A,P)=>.016+(P<.3?.055*Math.sin(Math.PI*Math.min(1,A*1.15)):.01)});let v=[],y=(A,P,F,R)=>{let N=i.joint(x,A,P,F);b(N,R?[{p:[0,.07],w:.01,up:.01,dn:.01},{p:[0,.035],w:.03,up:.034,dn:.034},{p:[.003,-.035],w:.025,up:.027,dn:.028},{p:[0,-.115],w:.02,up:.021,dn:.022}]:[{p:[0,.075],w:.01,up:.01,dn:.01},{p:[0,.04],w:.038,up:.042,dn:.042},{p:[-.008,-.02],w:.035,up:.04,dn:.045},{p:[.012,-.1],w:.021,up:.022,dn:.024}],{ring:16,fur:(Z,W)=>.01+(W<-.1?.03*(R?Z:1-Z*.4):0)});let D=i.joint(N,R?0:.012,R?-.115:-.1,0);b(D,R?[{p:[0,.035],w:.008,up:.008,dn:.008},{p:[0,.02],w:.021,up:.022,dn:.023},{p:[.003,-.085],w:.016,up:.017,dn:.018},{p:[.005,-.1],w:.015,up:.016,dn:.017}]:[{p:[0,.04],w:.008,up:.008,dn:.008},{p:[0,.022],w:.022,up:.024,dn:.027},{p:[-.032,-.07],w:.016,up:.017,dn:.02},{p:[-.028,-.125],w:.014,up:.015,dn:.016}],{ring:14,fur:(Z,W)=>.006+(W<0&&Z<.6?.022:0)});let k=R?-.103:-.128,H=R?.012:-.016;i.blob(D,t,H,k,0,.022,.013,.02),i.blob(D,t,H+.008,k-.002,0,.019,.011,.018),v.push({hip:N,knee:D,front:!!R})};y(.12,.22,.05,1),y(.12,.22,-.05,1),y(-.13,.235,.052,0),y(-.13,.235,-.052,0),g.updateMatrixWorld(!0);let S=new B,L=()=>{let{x:A,y:P,z:F}=S,R=Math.abs(F),N=a.clone(),D=Math.hypot((A+.03)/.14,(P-.35)/.1,(F+.01)/.15);N.lerp(c,d(.15,-.05,D-1)*d(.23,.26,P));let k=Math.hypot((A-.07)/.05,(P-.31)/.04,(F+.06)/.04);N.lerp(h,d(.25,0,k-1)*.9),N.lerp(c,d(-.17,-.2,A)*d(.27,.3,P)*d(-.26,-.22,A));let H=d(.18,.215,A)*d(.355,.385,P),Z=1-d(.005,.011,R-Math.max(0,A-.27)*.6),W=d(.305,.318,A)+d(.395,.375,P)*d(.275,.295,A);return N.lerp(f(c,u,(P-.42)*8),H*(1-Math.min(1,Z+W))),N};for(let A of[...g.getObjectsByProperty("material",t)]){if(A.userData.keep){n.push(...e.furry(A));continue}let P=A.geometry=A.geometry.clone(),F=P.getAttribute("position"),R=F.count,N=new Float32Array(R*3);for(let D=0;D<R;D++){S.fromBufferAttribute(F,D).applyMatrix4(A.matrixWorld);let k=L();N.set([k.r,k.g,k.b],3*D)}P.setAttribute("color",new ft(N,3)),P.getAttribute("fur")||P.setAttribute("fur",new We(new Float32Array(R).fill(.009),1)),n.push(...e.furry(A))}return{name:"Ozzy",fem:!1,dog:g,model:x,body:p,head:w,tail:I,ears:E,legs:v,tongue:T,hipY:.22,bodyY:m,shade:1.5,tagY:.62,stride:.28,lie:{front:1.45,rear:1.5},shells:n,sink:.74}}function sp(i,e){let t=Od(),n=new lt;n.name="Cache-cache",i.add(n);let r=new vt({color:1644324,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),s=new Yn(.2,24).rotateX(-jn/2),o=gs(M=>{M.font="italic 700 74px Georgia,serif",M.textAlign="center",M.textBaseline="middle",M.lineWidth=10,M.strokeStyle="rgba(30,36,48,.7)",M.fillStyle="#ffffff";for(let[T,E,I,v]of[["z",70,150,.7],["z",128,100,.85],["Z",190,46,1]])M.save(),M.translate(E,I),M.scale(v,v),M.strokeText(T,0,0),M.fillText(T,0,0),M.restore()},256,192,.42);o.visible=!1,n.add(o);let a={Eddy:[-.62,1.45],Arya:[.62,1.3],Ozzy:[-.12,2.1]},l=[m_(t),g_(t),x_(t)].map(M=>([M.angle,M.near]=a[M.name],M.side=Math.sign(M.angle),M.ground=new Ge(s,r.clone()),M.ground.scale.set(M.shade,1,M.shade*.55),M.tag=jl(M.name),M.tag.visible=!1,M.heart=gs(T=>{T.fillStyle="#ff5a6e",T.font="200px serif",T.textAlign="center",T.textBaseline="middle",T.fillText("\u2665",128,140)},256,256,.22),M.heart.visible=!1,n.add(M.dog,M.ground,M.tag,M.heart),Object.assign(M,{pos:{x:0,z:0},heading:0,spd:0,phase:0,lieAmt:1,hop:0,wag:0,wagPhase:0,breath:Math.random()*9,state:"hidden",since:0,found:!1,spot:null,lastSnore:-9,lookYaw:0,peek:0}),M)),c=null,u=0,h=!1;function f(){let M=[0,1,Math.random()<.5?0:1].sort(()=>Math.random()-.5);for(let[T,E]of l.entries()){let I=p_[E.name].filter(v=>v.zone===M[T]);E.spot=I[Math.floor(Math.random()*I.length)],E.found=!1,E.state="hidden",E.lieAmt=1}}f();function d(M,T,E){for(let I of[1.3,.9,.5]){let v=E+M.angle*1.45,y=T.x+Math.cos(v)*I,S=T.z+Math.sin(v)*I;if(c.clear(y,S)){M.pos.x=y,M.pos.z=S;return}}M.pos.x=T.x,M.pos.z=T.z}function g(M,T,E,I,v){c=M.nav,u=T,h=E;for(let y of l){let S=E&&(y.found||y.spot.zone===T);y.dog.visible=y.ground.visible=S,y.tag.visible=y.heart.visible=!1,S&&(y.found?(d(y,I,v),y.heading=v,y.state="follow",y.lieAmt=0):([y.pos.x,y.pos.z]=y.spot.at,y.heading=y.spot.face,y.state="hidden",y.lieAmt=1),y.spd=0)}}function x(M){let T=null;for(let E of l){if(E.found||!h||E.spot.zone!==u)continue;let I=je(M.x,M.z,E.pos.x,E.pos.z);(!T||I<T.d)&&(T={p:E,d:I,reach:E.spot.reach??1.7})}return T}let m=()=>l.some(M=>!M.found&&M.spot.zone!==u);function p(M,T,E){if(M.found=!0,M.state="joy",M.since=T,M.heartAt=T,M.leap=null,E&&!c.clear(M.pos.x,M.pos.z)){let I=Math.atan2(M.pos.z-E.z,M.pos.x-E.x);for(let v of[1.1,.8,.5]){let y=E.x+Math.cos(I)*v,S=E.z+Math.sin(I)*v;if(c.clear(y,S)){M.leap={x0:M.pos.x,z0:M.pos.z,x:y,z:S};break}}}return M.name==="Ozzy"?e.pal():e.friend?.(M.name==="Eddy"),M}function b(M,T,E,I,v=9){if(M.spd=Et(M.spd,I,I>M.spd?5:8,T),E!=null&&(M.heading=wn(M.heading,E,v,T)),M.spd<.01)return;let y=M.spd*T;c.motion(M.pos,Math.cos(M.heading)*y,Math.sin(M.heading)*y)}function w(M,T,E,I,v){let y=M.lieAmt,S=bt(M.spd*.32,0,.5)*(1-y);M.phase=(M.phase+T*M.spd/M.stride)%1;let L=[0,.5,.5,0];for(let[P,{hip:F,knee:R,front:N,rest:D=0}]of M.legs.entries()){let k=(M.phase+L[P])*2*jn,H=Math.pow(Math.max(0,Math.cos(k)),1.4)*S;F.rotation.z=Math.sin(k)*S+y*(N?M.lie.front:M.lie.rear)+D*(1-y)*(1-S*2),R.rotation.z=(N?-1.2:1)*H+y*(N?-.25:M.lie.rear>0?-.9:.5)}M.breath+=T*(v?1.6:I&&M.spd<.5?8:2.4);let A=Math.sin(M.phase*4*jn)*.006*S;M.model.position.y=-y*M.hipY*(M.sink??.74),M.body.position.y=M.bodyY+A+.003*Math.sin(M.breath),M.body.scale.set(1,1+.016*Math.sin(M.breath),1+.02*Math.sin(M.breath)),M.head.rotation.set(0,M.lookYaw,v?-.32:y*.05+.05*Math.sin(E*1.2)+.35*M.peek),M.wag=Et(M.wag,I?1:.25,2.5,T),M.wagPhase+=T*kt.lerp(4,15,M.wag),M.tail.rotation.set(Math.sin(M.wagPhase)*.6*M.wag,0,.25+.25*M.wag);for(let P of M.ears)P.rotation.x=P.userData.side*(.05+.04*Math.sin(M.breath*.5));M.tongue.visible=I||M.spd>1.4}function _(M,T,E,I,v){if(!v||!h){o.visible=!1;return}M=Math.min(M,.05);let y=null;for(let S of l){if(!S.dog.visible)continue;let L=je(E.x,E.z,S.pos.x,S.pos.z),A=Math.atan2(E.z-S.pos.z,E.x-S.pos.x),P=!1,F=!1;if(S.state==="hidden")S.lieAmt=1,S.spd=0,S.name==="Eddy"?(P=Math.sin(T*.9)>.35,S.lookYaw=Et(S.lookYaw,L<12?bt(Kn(A-S.heading),-.8,.8)*-1:0,2,M)):S.name==="Ozzy"?(S.peek=Et(S.peek,L<12&&Math.sin(T*1.3)>0?1:0,4,M),S.lookYaw=Et(S.lookYaw,L<12?bt(Kn(A-S.heading),-.9,.9)*-1:0,3,M),P=S.peek>.5,L<12&&T-S.lastSnore>3.4&&(S.lastSnore=T,e.peep?.(.24*(1-L/12)))):(F=!0,L<10&&(y=S,T-S.lastSnore>2.9&&(S.lastSnore=T,e.snore?.(.45*(1-L/10)))));else if(S.state==="joy"){let D=T-S.since;if(P=!0,S.lieAmt=Et(S.lieAmt,0,9,M),S.lookYaw=Et(S.lookYaw,0,6,M),S.peek=Et(S.peek,0,6,M),S.leap){let k=S.leap,H=bt((D-.35)/.75,0,1),Z=H*H*(3-2*H);S.pos.x=k.x0+(k.x-k.x0)*Z,S.pos.z=k.z0+(k.z-k.z0)*Z,S.heading=wn(S.heading,H<1?Math.atan2(k.z-k.z0,k.x-k.x0):A,10,M),S.hop=Math.sin(H*jn)*1.15}else S.heading=wn(S.heading,A,8,M),S.hop=Math.pow(Math.max(0,Math.sin(D*7.5)),.8)*.07*Math.max(0,1-D/1.6);D>(S.leap?1.9:1.7)&&(S.state="follow",S.hop=0,S.leap=null)}else{P=!0,S.lieAmt=0,L>14&&(d(S,E,I),S.spd=0);let D=I+S.angle,k=S.near,H=E.x+Math.cos(D)*k,Z=E.z+Math.sin(D)*k,W=je(S.pos.x,S.pos.z,H,Z);b(S,M,W>.15?Math.atan2(Z-S.pos.z,H-S.pos.x):I,W>.15?bt(W*2.4,0,4.6):0,W>.15?9:4),S.lookYaw=Et(S.lookYaw,S.spd<.3?bt(Kn(A-S.heading),-.8,.8)*-1:0,4,M)}for(let D of S.shells??[])D.visible=L<16;w(S,M,T,P,F);let R=c.height(S.pos.x,S.pos.z);S.dog.position.set(S.pos.x,R+S.hop+.003,S.pos.z),S.dog.rotation.y=-S.heading,S.ground.position.set(S.pos.x,R+.012,S.pos.z),S.ground.rotation.y=-S.heading,S.tag.visible=S.found&&L<5,S.tag.position.set(S.pos.x,R+S.tagY,S.pos.z);let N=T-(S.heartAt??-9);S.heart.visible=N<1.4,S.heart.visible&&(S.heart.position.set(S.pos.x,R+S.tagY+.2*N,S.pos.z),S.heart.material.opacity=1-N/1.4)}if(o.visible=!!y,y){let S=c.height(y.pos.x,y.pos.z),L=T*.35%1;o.position.set(y.pos.x,S+.62+.3*L,y.pos.z),o.material.opacity=Math.sin(L*jn)}}return{shuffle:f,mount:g,update:_,nearest:x,elsewhere:m,find:p,pals:l,total:l.length,count:()=>l.filter(M=>M.found).length}}var v_=.009,y_=2.7,__=.07,M_=.14,b_=.12,S_=.02,op=.9,ap=[.45,.75],qu=[-.3,0,.5];function lp(i,e=128){let t=document.createElement("canvas");t.width=t.height=e,i(t.getContext("2d"),e);let n=new qt(t);return n.colorSpace=xt,n}function w_(i,e){let t=new lt,n=w=>new pn({color:w}),r=n(e),s=n(2829622),o=n(14858138),a=n(3877408),l=new Ge(new Ot(.17,.25,.82,10),r);l.position.y=1.12,t.add(l);let c=new Ge(new zt(.19,12,8),r);c.scale.set(1,.55,1.05),c.position.y=1.5,t.add(c);let u=new Ge(new zt(.11,14,10),o);u.position.y=1.68,t.add(u);let h=new Ge(new zt(.115,14,8,0,Math.PI*2,0,Math.PI*.55),a);h.position.set(-.01,1.69,0),t.add(h);let f=[];for(let w of[-1,1]){let _=new lt;_.position.set(0,.76,w*.09),t.add(_);let M=new Ge(new Ot(.06,.05,.74,8),s);M.position.y=-.37,_.add(M);let T=new Ge(new si(.2,.07,.09),n(1776158));T.position.set(.05,-.74,0),_.add(T),f.push(_)}let d=new Ge(new Ot(.045,.04,.52,8),r);d.position.set(-.1,1.5,.24),d.rotation.set(1.1,0,.5),t.add(d);let g=new lt;g.position.set(...qu),t.add(g);let x=new Ge(new Ot(.012,.012,1,6),n(2763306));x.position.y=1.62,g.add(x);let m=new pn({color:i,side:dt}),p=new Ge(new eo(.72,.3,8,1,!0),m);p.position.y=2.2,g.add(p);let b=new Ge(new zt(.025,8,6),n(2763306));return b.position.y=2.37,g.add(b),t.traverse(w=>{w.isMesh&&(w.castShadow=!0)}),{g:t,legs:f,umbrella:g}}function cp(i,e){let t=new lt;t.name="Pluie",t.visible=!1,i.add(t);let n=2200,r=[26,16,26],s=new Float32Array(n*6),o=new Float32Array(n*3);for(let Q=0;Q<n;Q++)o[3*Q]=(Math.random()-.5)*r[0],o[3*Q+1]=Math.random()*r[1],o[3*Q+2]=(Math.random()-.5)*r[2];let a=new nt;a.setAttribute("position",new ft(s,3));let l=new Ks(a,new ts({color:14542574,transparent:!0,opacity:.62,depthWrite:!1}));l.frustumCulled=!1,l.renderOrder=9,t.add(l);let c=new mt({color:9411494,emissive:2896698,specular:15266040,shininess:140,transparent:!0,opacity:.86,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),u=new vt({color:2895926,transparent:!0,opacity:.32,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),h=lp((Q,de)=>{Q.strokeStyle="rgba(235,243,250,.9)",Q.lineWidth=de*.05,Q.beginPath(),Q.arc(de/2,de/2,de*.42,0,Math.PI*2),Q.stroke()}),f=new vt({map:h,transparent:!0,depthWrite:!1,opacity:.6}),d=new jt(1,1).rotateX(-Math.PI/2),g=new nt,x=160,m=new Float32Array(x*3),p=new Float32Array(x*3),b=new Float32Array(x);g.setAttribute("position",new ft(m,3));let w=lp((Q,de)=>{let se=Q.createRadialGradient(de/2,de/2,0,de/2,de/2,de/2);se.addColorStop(0,"rgba(240,247,255,1)"),se.addColorStop(1,"rgba(240,247,255,0)"),Q.fillStyle=se,Q.fillRect(0,0,de,de)},32),_=new or(g,new ns({size:.05,map:w,transparent:!0,depthWrite:!1,color:15134454}));_.frustumCulled=!1,t.add(_);let M=[],T=[],E=[],I=[],v=null,y=null,S=!1,L=1,A=1,P=0,F=0,R=!1,N="",D=0,k=!1,H=0,Z=new B;function W(Q,de,se,Ue,le){for(let Me=0;Me<Ue;Me++){let He=H;H=(H+1)%x;let Ie=Math.random()*Math.PI*2,z=le*(.4+Math.random()*.8);m[3*He]=Q,m[3*He+1]=de,m[3*He+2]=se,p[3*He]=Math.cos(Ie)*z,p[3*He+1]=1.2+Math.random()*1.6*le,p[3*He+2]=Math.sin(Ie)*z,b[He]=.55+Math.random()*.35}}function ee(Q,de,se){if(!v.clear(Q,de))return!1;for(let Ue=0;Ue<8;Ue++)if(!v.clear(Q+Math.cos(Ue*Math.PI/4)*se,de+Math.sin(Ue*Math.PI/4)*se))return!1;return!0}function ge(Q,de,se){let Ue=new Oi,le=22,Me=Math.random()*9;for(let C=0;C<=le;C++){let X=C/le*Math.PI*2,Y=se*(1+.18*Math.sin(3*X+Me)+.1*Math.sin(5*X+Me*2)),ae=Math.cos(X)*Y,j=Math.sin(X)*Y*.8;C?Ue.lineTo(ae,j):Ue.moveTo(ae,j)}let He=new lr(Ue).rotateX(-Math.PI/2),Ie=new Ge(He,c);Ie.rotation.y=Math.random()*Math.PI,Ie.position.set(Q,v.height(Q,de)+.014,de),Ie.renderOrder=3;let z=new Ge(He,u);return z.scale.setScalar(1.22),z.position.y=-.004,z.renderOrder=2,Ie.add(z),t.add(Ie),{x:Q,z:de,r:se,m:Ie}}function fe(Q,de,se,Ue,le,Me){S=se&&de===0,t.visible=S;for(let j of M)t.remove(j.m),j.m.geometry.dispose();for(let j of T)t.remove(j.m);for(let j of E)t.remove(j.g);if(M=[],T=[],E=[],I=[],e.rain?.(0),!S)return;v=Q.nav,y=Me,L=1,A=1,P=re()+14+Math.random()*6,F=0,R=!1,N="",D=0,b.fill(0),I=(Q.trees||[]).filter(j=>j[0]===2).map(([,j,,ue,xe])=>({x:j,z:ue,r:1.55*xe}));let[He,Ie]=le,[z,C]=Me,X=je(He,Ie,z,C),Y=(z-He)/X,ae=(C-Ie)/X;for(let j=0;j<500&&M.length<17;j++){let ue=Math.random(),xe=(Math.random()*2-1)*(5+Math.random()*7),Le=He+Y*X*ue-ae*xe,Fe=Ie+ae*X*ue+Y*xe,G=.45+Math.random()*.55;je(Le,Fe,He,Ie)<3.5||je(Le,Fe,z,C)<4||M.some(pe=>je(pe.x,pe.z,Le,Fe)<pe.r+G+1.4)||I.some(pe=>je(pe.x,pe.z,Le,Fe)<pe.r)||ee(Le,Fe,G*1.2)&&M.push(ge(Le,Fe,G))}for(let j=0;j<26;j++){let ue=new Ge(d,f.clone());ue.visible=!1,ue.renderOrder=4,t.add(ue),T.push({m:ue,life:0})}for(let[j,ue]of[[14169146,3951203],[3108789,8018495]]){let xe=w_(j,ue);t.add(xe.g);let Le={...xe,pos:new B,heading:0,target:null,phase:0,follow:0,speed:0,wait:0};me(Le,He,Ie,z,C),E.push(Le)}}let $=0,re=()=>$;function ie(Q,de,se,Ue){for(let le=0;le<60;le++){let Me=Math.random(),He=(Math.random()*2-1)*10,Ie=je(Q,de,se,Ue),z=(se-Q)/Ie,C=(Ue-de)/Ie,X=Q+z*Ie*Me-C*He,Y=de+C*Ie*Me+z*He;if(ee(X,Y,.5))return[X,Y]}return[Q,de]}function me(Q,de,se,Ue,le){let[Me,He]=ie(de,se,Ue,le);Q.pos.set(Me,v.height(Me,He),He),Q.target=ie(de,se,Ue,le),Q.ends=[de,se,Ue,le]}function he(Q){if(!S)return!1;let de=null,se=5.5;for(let le of E){let Me=je(le.pos.x,le.pos.z,Q.x,Q.z);Me<se&&(se=Me,de=le)}if(!de)return!1;let Ue=de.follow>0;return de.follow=16,Ue?"again":"yes"}function oe(Q){return Z.set(...qu).applyAxisAngle(Ct.DEFAULT_UP,-Q.heading),[Q.pos.x+Z.x,Q.pos.z+Z.z]}function ke(Q,de,se,Ue,le,Me,He){if($=de,!S)return null;let Ie=[];!F&&de>=P&&(F=de+7,Ie.push("shower")),F&&de>=F&&(F=0,P=de+17+Math.random()*9,Ie.push("calm")),A=Et(A,F?y_:1,1.6,Q),e.rain?.(He?0:.09+.08*A);let z=se.position.x,C=se.position.y,X=se.position.z,Y=Math.round(n*Math.min(1,.42+.25*A));a.setDrawRange(0,Y*2);let ae=Q*(10+2*A),j=Q*1.4,ue=.5+.15*A;for(let G=0;G<Y;G++){let pe=o[3*G+1]-ae;pe<0&&(pe+=r[1]),o[3*G+1]=pe;let Te=o[3*G]+j;Te>r[0]/2&&(Te-=r[0]),o[3*G]=Te;let Ce=z+Te,Se=C-5+pe,Ve=X+o[3*G+2];s[6*G]=Ce,s[6*G+1]=Se,s[6*G+2]=Ve,s[6*G+3]=Ce-.045*ue,s[6*G+4]=Se+ue,s[6*G+5]=Ve}a.attributes.position.needsUpdate=!0;for(let G of T){if(G.life<=0)if(M.length&&Math.random()<Q*6*A){let Te=M[Math.floor(Math.random()*M.length)],Ce=Math.random()*Math.PI*2,Se=Math.random()*Te.r*.75;G.m.position.set(Te.x+Math.cos(Ce)*Se,Te.m.position.y+.004,Te.z+Math.sin(Ce)*Se),G.life=.7,G.m.visible=!0}else continue;G.life-=Q;let pe=1-G.life/.7;G.m.scale.setScalar(.05+.32*pe),G.m.material.opacity=.55*(1-pe),G.life<=0&&(G.m.visible=!1)}for(let G=0;G<x;G++){if(b[G]<=0){m[3*G+1]=-99;continue}b[G]-=Q,p[3*G+1]-=9.8*Q,m[3*G]+=p[3*G]*Q,m[3*G+1]+=p[3*G+1]*Q,m[3*G+2]+=p[3*G+2]*Q}g.attributes.position.needsUpdate=!0;for(let G of E){let pe,Te,Ce=1.15;G.follow>0?(G.follow-=Q,G.look=Math.atan2(Ue.z-se.position.z,Ue.x-se.position.x),Z.set(...qu).applyAxisAngle(Ct.DEFAULT_UP,-G.look),pe=Ue.x-Z.x,Te=Ue.z-Z.z,Ce=Math.min(4.2,.6+je(G.pos.x,G.pos.z,pe,Te)*2.2),G.follow<=0&&Ie.push("leave")):([pe,Te]=G.target,je(G.pos.x,G.pos.z,pe,Te)<.6&&(G.target=ie(...G.ends)));let Se=je(G.pos.x,G.pos.z,pe,Te);if(Se>.12){let[Ve,V]=G.follow>0?[pe,Te]:v.guidance(G.pos.x,G.pos.z,pe,Te),ve=Math.atan2(V-G.pos.z,Ve-G.pos.x);G.heading=wn(G.heading,G.follow>0&&Se<.8?G.look:ve,5,Q),G.speed=Et(G.speed,Math.min(Ce,Se*3),4,Q),v.motion(G.pos,Math.cos(ve)*G.speed*Q,Math.sin(ve)*G.speed*Q)}else G.speed=Et(G.speed,0,6,Q),G.follow>0&&(G.heading=wn(G.heading,G.look,5,Q));G.pos.y=v.height(G.pos.x,G.pos.z),G.phase+=Q*G.speed*3.2;for(let[Ve,V]of G.legs.entries())V.rotation.z=Math.sin(G.phase+Ve*Math.PI)*Math.min(.5,G.speed*.35);G.g.position.copy(G.pos),G.g.position.y+=Math.abs(Math.sin(G.phase))*.025*Math.min(1,G.speed),G.g.rotation.y=-G.heading,G.umbrella.rotation.x=Math.sin(de*1.3+G.phase*.2)*.04}if(He)return Ie;let xe=N;N="";for(let G of E){let[pe,Te]=oe(G);if(je(pe,Te,Ue.x,Ue.z)<.78){N="umbrella";break}}!N&&I.some(G=>je(G.x,G.z,Ue.x,Ue.z)<G.r)&&(N="tree"),!N&&y&&je(Ue.x,Ue.z,...y)<3.2&&(N="porch"),N&&!xe&&Ie.push("shelter:"+N),!N&&xe&&Ie.push("exposed");let Le=le<.02&&M.some(G=>je(G.x,G.z,Ue.x,Ue.z)<G.r*.95),Fe=k&&le<.02;if(k=le>.05,Le&&(!R||Fe)){let G=Fe;L-=G?M_:__,W(Ue.x,Ue.y+.03,Ue.z,G?40:22,G?1.6:1),e.splash?.(G?.5:.32),Ie.push(G?"bigsplash":"splash")}return Le&&Me>.3&&(L-=b_*Q*Math.min(2,Me/1.6),Math.random()<Q*8&&W(Ue.x,Ue.y+.03,Ue.z,3,.6)),R=Le,N?L<op&&(L=Math.min(op,L+S_*Q)):L-=v_*A*Q,L=Math.max(0,Math.min(1,L)),Ie}function O(Q,de,se){W(Q,de+.25,se,90,1.5),e.shake?.()}function et(){return L>=ap[1]?3:L>=ap[0]?2:1}return{mount:fe,update:ke,invite:he,shake:O,stars:et,get dry(){return L},get shelter(){return N},get shower(){return!!F},get active(){return S},get puddles(){return M},get people(){return E},get trees(){return I}}}var Ee=i=>document.getElementById(i),Tn=(i,e)=>Ee(i).querySelector("span").textContent=e,No=(i,e)=>Ee(i).querySelector("use").setAttribute("href","#"+e),Yu=(i,e)=>{Ee("loading").querySelector("i").style.width=i+"%",Tn("loading",e)},vs=()=>new Promise(i=>requestAnimationFrame(i)),Zu=matchMedia("(prefers-reduced-motion: reduce)").matches,zo=Math.PI;function up(i=null){let e=new jt(.91,.57).rotateX(-zo/2);if(!i){let n=document.createElement("canvas");n.width=n.height=128;let r=n.getContext("2d"),s=r.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(24,16,25,.89)"),s.addColorStop(.38,"rgba(24,16,29,.63)"),s.addColorStop(.75,"rgba(14,11,19,.14)"),s.addColorStop(1,"rgba(12,9,16,0)"),r.fillStyle=s,r.fillRect(0,0,128,128),i=new qt(n),i.colorSpace=xt}let t=new Ge(e,new vt({transparent:!0,map:i,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return t.renderOrder=2,t}function Rt(i,e){Ee(i).addEventListener("click",t=>{t.currentTarget.blur(),e()})}function hp(i){console.error(i),document.body.classList.add("loading"),Ee("failure").hidden=!1,Ee("intro").style.display="flex",Ee("loading").hidden=!0,Ee("failure").textContent="Le d\xE9cor 3D n\u2019a pas pu se charger. Ouvre le fichier complet dans une version r\xE9cente de Safari ou de Chrome avec WebGL activ\xE9."}async function T_(){let i=Ee("view"),e=Ee("menu"),t=Ee("atlas"),n=new Zl({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"});n.outputColorSpace=xt;let r=new qs,s=new $t(54,1,.028,275),o=Yd(r,n),a=new Set,l=Zd(),c=new yo(16772296,.28,1.35),u=up(),h=Ee("guide"),f=new B,d=new B,g=Ee("explain").textContent,x=0,m=0,p=!0,b=!1,w=!1,_=!1,M=1.8,T=.095,E=0,I=0,v=0,y=0,S=0,L=0,A=0,P=0,F=1.65,R,N=0,D=0,k=0,H=0,Z=0,W=null,ee=!1,ge=0,fe=!0,$=!1,re=null,ie="auto",me=!1,he=!1,oe=null,ke=!1,O=68,et=!1,Q=null,de=-1,se=1,Ue=!1;try{Ue=localStorage.getItem("metz.marlow.ambassadog")==="1"}catch{}let le=!1,Me=!1,He=-1,Ie=-1,z=-1,C=null,X=0,Y=!1,ae=-1,j=-9,ue=!1,xe=0,Le=-1,Fe="",G=null,pe=()=>fe?se:le?3:Y?4:ue?5:!1,Te=Kd(r,i,l,ei,Qe,()=>{if(se===2){Ue=!0;try{localStorage.setItem("metz.marlow.ambassadog","1")}catch{}}w=!0,qi(!0)}),Ce=ip(r),Se=Ee("albumBook"),Ve=sp(r,l),V=cp(r,l),ve=0,Ae=0,Be=1,_e=0,ce=0,Ne=1,Xe=1;function yt(){Ne=Math.max(1,window.innerWidth),Xe=Math.max(1,window.innerHeight);let K=ie==="eco"?106e4:ie==="hd"?416e4:239e4,be=Math.min(ie==="hd"?Math.max(1.35,devicePixelRatio):devicePixelRatio||1,Math.sqrt(K/(Ne*Xe)),2)*Be;n.getPixelRatio()!==be&&n.setPixelRatio(be),n.setSize(Ne,Xe,!1),s.aspect=Ne/Xe,s.updateProjectionMatrix(),Ee("quality").title="D\xE9finition de l\u2019image \xB7 "+i.width+" \xD7 "+i.height}try{let K=localStorage.getItem("metz.marlow.quality");["auto","eco","hd"].includes(K)&&(ie=Ee("resolution").value=K)}catch{}yt(),o.detail(ie),Ee("resolution").addEventListener("change",K=>{ie=K.target.value,Be=1,ve=Ae=0,yt(),o.detail(ie),K.target.blur();try{localStorage.setItem("metz.marlow.quality",ie)}catch{}$||R?.detail(ie).catch(()=>Qe("Textures conserv\xE9es \xE0 leur d\xE9finition pr\xE9c\xE9dente.")),p||Qe(i.width+" \xD7 "+i.height+" pixels",1.65)}),Yu(24,"Marlow lisse sa collerette\u2026"),await vs();let Je=await Hu();Je.root.rotation.order="YXZ";let An=Gd(await Hu()),mn=Ud(Je.root),_r=jd(r,n,Je.root,Te.dragon),Qn=Je.root.getObjectsByProperty("isBone",!0).filter(K=>K.name.startsWith("Patte_")),Xi=Qn.map(()=>up(u.material.map)),hi=new B;r.add(Je.root,u,c,...Xi),Yu(46,"Sur les pav\xE9s de la place d\u2019Armes\u2026"),await vs(),R=await Gu(0,a,1,_r,ie),Yu(90,"La balade va commencer\u2026"),await vs();function Qe(K,be=2.5){Ee("notice").textContent=K,Ee("notice").hidden=!1,H=D+be}function ei(){Zu||(Ee("flash").classList.remove("shine"),Ee("flash").offsetWidth,Ee("flash").classList.add("shine"))}function It(){let K=a.size,be=fe&&se===1,st=fe&&se===2,ot=Math.round(V.dry*100);Le=ot,Ee("found").textContent=le?Ce.count():Y?Ve.count():ue?ot:K,Tn("score",be||Y?"/ 3":ue?"%":"/ 6"),No("score",be?"plum":st?"rosette":le?"camera":Y?"paw":ue?"drop":"medal"),Ee("score").setAttribute("aria-label",le?Ce.count()+" photos sur six":Y?Ve.count()+" copains trouv\xE9s sur trois":ue?"Collerette s\xE8che \xE0 "+ot+"\u202F%":K+(be?" mirabelles sur trois":st?" pi\xE8ces de la cocarde sur six":" m\xE9dailles sur six")),Tn("where",ui[x].label),Tn("warp",ui[1-x].short),Tn("light",Wu[m]),No("light",["sun","sunset","moon"][m]),Ee("light").hidden=x===1||ue,Ee("callOzzy").hidden=!!x||p||fe||Y||ue,document.body.classList.toggle("visiting",he),h.hidden=he||w||Te.acting(),Tn("bench",oe?"Repartir":x?"Chaise":"Banc"),Ee("bench").title=oe?"Repartir (B)":x?"S\u2019asseoir dans la nef (B)":"S\u2019asseoir sur le banc le plus proche (B)",Ee("bench").setAttribute("aria-label",Ee("bench").title),Ee("bench").classList.toggle("active",!!oe),Ee("eyes").classList.toggle("active",ke),Ee("eyes").title=ke?"Revoir Marlow (V)":"\xC0 hauteur des yeux (V)",Ee("eyes").setAttribute("aria-label",Ee("eyes").title),No("eyes",ke?"paw":"eye"),Ee("objective").hidden=p||w||!(fe||le||Y||ue),ue&&(Ee("objective").textContent=Fe||"Cap sur la cath\xE9drale"),document.body.classList.toggle("raining",ue&&!p),fe?Y||(Ee("objective").textContent=le?Ie>=0?"Photo\u202F: "+Ht[Ie].label:C?"Prochaine photo\u202F: "+Ht[C.key].label:x?"Retourne sur la place":"Entre dans la cath\xE9drale":st?x?K<6?"Cherche les pi\xE8ces dans la cath\xE9drale":"Rejoins le Graoully dans le ch\u0153ur":K<3?"Retrouve les pi\xE8ces de la cocarde":"Entre dans la cath\xE9drale":x?"Retrouve le Graoully":K<3?"Ramasse les mirabelles":"Rejoins la cath\xE9drale"):Ee("bark").hidden=!(ue&&!p&&!w),Ee("warp").hidden=fe&&K<3||ue,Ee("portrait").classList.toggle("active",_),Ee("shutterBar").hidden=!le||p||w||Ie<0,document.body.classList.toggle("shooting",!Ee("shutterBar").hidden),Tn("pose",oe||Me?"Se lever":"S\u2019asseoir")}function fi(){let[K,be,st]=ui[x].home;if(E=st,I=p?E+zo-.18:E,F=M=1.8,T=.095,_=!1,f.set(K,R.nav.height(K,be),be),v=y=S=L=A=0,Je.root.position.copy(f),Je.root.rotation.y=-I,P=0,Z=0,ee=!1,W=null,re=null,Te.reset(),document.body.classList.remove("encounter"),et=ke=!1,oe=null,O=68,Me=!1,Ie=z=-1,C=null,Ce.mount(R,x,le&&!p),ae=-1,Ee("objective").removeAttribute("data-heat"),Ee("pointer").style.visibility="",document.body.classList.remove("noUI"),Je.root.visible=u.visible=!0,Ve.mount(R,x,Y&&!p,f,I),xe=0,Fe="",G=null,V.mount(R,x,ue&&!p,f,ui[0].home,R.pickups.gate),he)if(x||R.flock(),Q!=null){let ot=Q;Q=null,$e(ot)}else x===0?ye(-34.5,56.15,-1.28):ye(-53,0,0);It()}function ys(K){x=K,R.setMode(pe()),r.add(R.root),o.apply(R,m),fi()}async function Mr(K){if(!$){if(K===x){R.setMode(pe()),fi();return}$=!0,ut.clear(),Te.reset(),Tn("journey",K?"Vers la cath\xE9drale\u2026":"Retour sur la place d\u2019Armes\u2026"),document.body.classList.add("transition");try{await vs(),await vs(),r.remove(R.root),R.dispose(),R=null,n.renderLists.dispose(),await vs(),R=await Gu(K,a,pe(),_r,ie),ys(K),Zi(.001),l.place(x===1),p||(ei(),(!he||!oe)&&Qe(ui[x].label,1.9)),p||i.focus({preventScroll:!0}),k=performance.now(),Ae=ve=0}catch(be){b=!1,hp(be)}finally{$=!1,document.body.classList.remove("transition")}}}function ti(K=!0,be=!1){!p||!b||e.open||(p=!1,fe=K,he=be,document.body.classList.remove("welcome"),Te.setLevel(se),ue&&(m=0),o.weather(ue),o.apply(R,m),N=0,R.setMode(pe()),fi(),Qe(he?"Glisse pour regarder autour de toi. Choisis un point de vue avec la boussole.":Y?"Eddy, Arya et Ozzy se sont cach\xE9s ! Suis ton flair : plus il chauffe, plus tu es pr\xE8s. Approche-toi ou fais \xAB Wouf \xBB.":ue?"Il pleut sur Metz ! Rejoins le portail de la cath\xE9drale sans mouiller ta collerette. \xC9vite les flaques, abrite-toi sous les arbres, et fais \xAB Wouf \xBB \xE0 un passant pour profiter de son parapluie.":le?"Le Graoully pr\xE9pare un album souvenir\u202F: prends six photos de Marlow. Suis la fl\xE8che jusqu\u2019aux empreintes dor\xE9es.":fe&&se===2?"Suis la fl\xE8che\u202F: les six pi\xE8ces de la cocarde Ambassadog sont sem\xE9es entre la place et la nef.":fe?"Suis la fl\xE8che et rapporte trois mirabelles au Graoully.":"Retrouve six m\xE9dailles sur la place et dans la nef.",he?5:3.6),i.focus({preventScroll:!0}))}function qi(K=!1){if(!b||e.open||$)return;ut.clear(),l.pause(!0),e.classList.toggle("won",K),me=K&&fe;let be=fe&&se===2;No("award",be?"rosette":fe?"plum":Y?"paw":ue?"drop":"medal"),e.querySelector("h2").textContent=me&&be?"Marlow, Ambassadog !":me?"Hoquet gu\xE9ri !":K&&Y?"Tous trouv\xE9s !":K&&ue?"Au sec !  "+"\u2605\u2605\u2605\u2606\u2606\u2606".slice(3-(G?.stars||1),6-(G?.stars||1)):K?"Bravo, Marlow !":p?"Commandes":"En pause",Ee("explain").textContent=me&&be?"Le Graoully a \xE9pingl\xE9 la cocarde Ambassadog sur la collerette de Marlow. Le voil\xE0 ambassadeur canin officiel de Metz, et il la garde pour toutes ses balades !":me?"Le Graoully a recrach\xE9 son moule \xE0 tarte. Les cloches de Metz se taisent enfin. Enfin\u2026 Marlow\u202F? \xAB Hic\u202F! \xBB":K&&Y?"Eddy, Arya et Ozzy sont sortis de leur cachette. Les ambassadeurs canins de Metz se baladent ensemble !":K&&ue?"Marlow arrive sous le portail avec une collerette s\xE8che \xE0 "+G.dry+"\u202F%. "+["Il est tremp\xE9 jusqu\u2019aux os\u2026 Une serviette, vite !","Un peu humide, mais toujours tr\xE8s beau.","Collerette impeccable : un vrai ambassadeur, m\xEAme sous la pluie !"][G.stars-1]+(G.stars<3?" Pour trois \xE9toiles, garde au moins 75\u202F% de collerette s\xE8che.":""):ue?"Rejoins le portail de la cath\xE9drale. La pluie mouille la collerette petit \xE0 petit, les flaques beaucoup, et les grosses averses trois fois plus vite. Sous un arbre, sous le porche ou sous un parapluie, elle s\xE8che un peu. Fais \xAB Wouf \xBB pr\xE8s d\u2019un passant : il t\u2019abrite sous son parapluie.":K?"Les six m\xE9dailles sont r\xE9unies. Continue \xE0 explorer Metz ou repars \xE0 leur recherche.":Y?"Eddy, Arya et Ozzy se cachent sur la place et dans la cath\xE9drale. Suis ton flair : plus il chauffe, plus tu es pr\xE8s. Approche-toi ou fais \xAB Wouf \xBB pour les d\xE9busquer.":le?"Prends six photos de Marlow pour l\u2019album du Graoully. Va sur une empreinte dor\xE9e, touche Clic\u202F! pour le voir de face, assieds-le pour la pose, puis Clic\u202F! encore. Jusqu\u2019\xE0 trois \xE9toiles par photo.":he?"Explore la place et la cath\xE9drale avec Marlow. La boussole ouvre les points de vue. Assieds-toi sur un banc et regarde autour de toi.":be?"Retrouve les six pi\xE8ces de la cocarde Ambassadog sur la place et dans la cath\xE9drale, puis rejoins le Graoully dans le ch\u0153ur. Appuie sur E pour t\u2019asseoir.":fe?"Ramasse trois mirabelles sur la place. Suis la fl\xE8che jusqu\u2019au Graoully et fais-lui peur avec un grand \xAB Wouf \xBB\u202F!":g,Ee("back").textContent=me?be?"Explorer Metz":"Mission 2\u202F: Ambassadog":K?"Explorer librement":p?"Retour":"Reprendre",Ee("reset").textContent=K?"Rejouer":be?"Rejouer la mission 2":le?"Rejouer la mission 3":Y?"Rejouer la mission 4":ue?"Rejouer la mission 5":fe?"Rejouer la mission":he?"Retour \xE0 la place":"Repartir du d\xE9but",Ee("reset").hidden=p,Ee("homeBtn").hidden=p,Ee("meter").hidden=K||p,Ee("meter").textContent=i.width+" \xD7 "+i.height+" pixels"+(ce?"   \xB7   "+Math.round(ce)+" images/s":""),e.showModal(),Ee("back").focus()}function Nn(K=!1,be=fe,st=he){me=!1,e.close(),a.clear(),ge=0,w=!1,N=0,K&&(le=Y=ue=!1),Ce.reset(),X=0,Ve.shuffle(),o.weather(ue),o.apply(R,m),fe=K||be,p=K,he=!p&&st,Q=null,Te.setLevel(se),document.body.classList.toggle("welcome",p),Ee("hint").classList.remove("faded"),Ee("notice").hidden=!0,Mr(0),p||i.focus({preventScroll:!0}),!p&&be&&se===2&&Qe("Six pi\xE8ces de la cocarde t\u2019attendent entre la place et la nef.",3.4),!p&&!be&&!he&&Qe(le?"Six nouvelles photos pour l\u2019album !":Y?"Eddy, Arya et Ozzy se cachent \xE0 nouveau !":ue?"Il pleut toujours\u2026 Cap sur la cath\xE9drale !":"\xC0 toi de retrouver les six m\xE9dailles\u202F!",3)}function Bo(){x||(m=(m+1)%3,o.apply(R,m),It(),p||Qe(Wu[m],1.2))}let Oo;function _s(){clearTimeout(Oo),Ee("volumePanel").hidden=!l.isOn(),Oo=setTimeout(()=>{Ee("volumePanel").hidden=!0},3200)}Ee("volume").addEventListener("input",K=>{l.level(Number(K.target.value)/100),_s()}),Ee("audioPanel").addEventListener("mouseenter",_s);function U(){let K=l.toggle();K&&Ee("volume").value==="0"&&(Ee("volume").value="48",l.level(.48)),No("sound",K?"audio":"quiet"),Ee("sound").setAttribute("aria-pressed",String(K)),_s(),Ee("sound").title=(K?"Couper":"Activer")+" le son (M)",Ee("sound").setAttribute("aria-label",Ee("sound").title)}async function q(){try{let K=document,be=K.documentElement;K.fullscreenElement||K.webkitFullscreenElement?await(K.exitFullscreen||K.webkitExitFullscreen).call(K):await(be.requestFullscreen||be.webkitRequestFullscreen).call(be)}catch{Qe("Le plein \xE9cran est indisponible dans ce navigateur.")}}function te(){if(!(p||Te.acting())){if(oe){Pe();return}E=I,T=.095,M=he?2.45:1.8,_=ke=!1,It()}}function ne(){if(!(p||Te.acting())){if(_)return te();_=!0,ke=!1,E=I+zo+.11,T=le?Ht[Ie]?.tilt??.05:.2,M=le?1.25:.88,It()}}function J(){if(oe){ze();return}!p&&!Te.acting()&&v===0&&y===0&&!e.open&&(y=3.36,l.jump())}function ye(K,be,st){let[ot,ct]=Qd(R.nav,K,be);f.set(ot,R.nav.height(ot,ct),ct),I=E=st,v=y=S=L=A=P=0,_=ke=ee=!1,oe=null,T=.095,M=F=2.45}function Pe(){E=oe.heading+zo+(x?.77:.38),T=x?.29:.14,M=F=x?.885:1.04,_=ke=!1,It()}function Oe(K){oe=Xu(x,f,K),ut.clear(),oe.arrived=D,oe.ground=R.nav.height(...oe.exit),f.set(oe.x,oe.y,oe.z),I=oe.heading,v=y=S=L=A=0,Pe(),Qe(x?"Marlow s\u2019assoit dans la nef. Avance pour repartir.":"Marlow fait une pause. Touche l\u2019\u0153il pour admirer la place.",3.5)}function ze(){let K=oe;ye(...K.exit,K.heading),It(),Ee("notice").hidden=!0}function Ze(){!he||$||(oe?ze():Oe())}function $e(K){let[be,st,ot,ct,gn,Bt]=ac[K];if(!gn){Oe(Bt);return}ye(ot,ct,0);let Ei=gn[0]-f.x,Ji=gn[2]-f.z;I=E=Math.atan2(Ji,Ei),T=-Math.atan2(gn[1]-f.y-1.59,Math.hypot(Ei,Ji)),O=Bt,ke=!0,It(),Qe(be,1.8)}function qe(){if(!(!he||$)){if(ke){if(oe){Pe();return}ke=!1,T=.095,M=2.45}else{(oe||_)&&(E=I);let K=oe&&!x&&oe.dx===0;K&&(E=Math.atan2(-oe.z,-20-oe.x)),_=!1,ke=!0,O=oe&&!x?82:68,T=oe?x?-.17:K?-.55:-.2:-.2}It(),Qe(ke?"Glisse pour regarder. Molette pour zoomer.":"Avec Marlow",1.8)}}function rt(){he&&(et=!et,document.body.classList.toggle("noUI",et),et||(Ee("notice").hidden=!0))}function _t(){!he||$||t.open||(ut.clear(),l.pause(!0),t.showModal())}tp(t,K=>{t.close();let be=ac[K][1];be===x?$e(K):(Q=K,Mr(be))}),t.addEventListener("close",()=>{l.pause(!1),k=performance.now(),i.focus({preventScroll:!0})}),t.addEventListener("click",K=>{K.target===t&&t.close()}),Rt("points",_t),Rt("eyes",qe),Rt("bench",Ze),Rt("clean",rt),Rt("atlasClose",()=>t.close());function wt(K=!1){if(!(p||$||Te.acting()||ue)){if(fe&&a.size<3){Qe("Il reste des mirabelles sur la place.");return}he&&x&&K&&(Q=4),ut.clear(),Mr(1-x)}}let ut=Jd(i,{welcome:()=>p,paused:()=>e.open||t.open||Se.open||$||!b,start:()=>{se=1,le=Y=ue=!1,ti()},menu:()=>qi(),places:_t,eyes:qe,bench:Ze,hide:rt,hidden:()=>et,ozzy:St,shoot:pt,bark:K=>{if(K&&he&&!x&&(de=D),K&&le&&!p&&!$){Pt();return}if(K&&Y&&!p&&!$&&!w&&Yi(),K&&ue&&!p&&!$&&!w){let be=V.invite(f);be?Qe(be==="yes"?"Un passant gentil t\u2019abrite sous son parapluie !":"Le passant reste avec toi encore un peu.",2.4):D-j>4&&(j=D,Qe("Approche-toi d\u2019un passant avec un parapluie, puis fais \xAB Wouf \xBB.",2.4))}Te.press(K,fe,p||$)},look:(K,be)=>{let st=ke?O/68:1;E=Kn(E+K*st),T=bt(T+be*st,ke?-1.555:oe?-.26:-1.23,ke?1.52:1.13)},zoom:K=>{ke?O=bt(O*Math.exp(K),24,88):M=bt(M*Math.exp(K),.68,oe?2.45:4.4)},jump:J,portrait:ne,follow:te,light:Bo,sound:U,warp:wt,reset:()=>{p||(ut.clear(),fi(),Qe("Retour au d\xE9part",1.7))}});Rt("start",()=>{se=1,le=Y=ue=!1,ti()}),Rt("second",()=>{se=2,le=Y=ue=!1,ti()}),Rt("free",()=>{le=Y=ue=!1,ti(!1)}),Rt("visit",()=>{le=Y=ue=!1,ti(!1,!0)}),Rt("third",()=>{le=!0,Y=ue=!1,ti(!1)}),Rt("fourth",()=>{Y=!0,le=ue=!1,Ve.shuffle(),ti(!1)}),Rt("fifth",()=>{ue=!0,le=Y=!1,ti(!1)}),Rt("how",()=>qi()),Rt("pauseBtn",()=>qi()),Rt("close",()=>me?Nn(!0):e.close()),Rt("back",()=>{if(me&&se===1){se=2,Nn(!1,!0);return}if(me||w){le=Y=ue=!1,Nn(!1,!1,!0);return}e.close()}),Rt("reset",()=>Nn()),Rt("homeBtn",()=>Nn(!0)),e.addEventListener("cancel",K=>{me&&(K.preventDefault(),Nn(!0))}),Rt("light",Bo),Rt("sound",U),Rt("fullscreen",q),Rt("portrait",ne),Rt("warp",wt);function St(){x||p||fe||ue||R.friend(l,Qe,An,s).call()}Rt("callOzzy",St);let Ye=()=>!x&&R.ozzy?R.ozzy.position():null;function Pt(){if(oe){ze(),Me=!1,It();return}let K=Ie>=0?Ht[Ie]:null;if(K&&K.bench!=null){Oe(K.bench),Qe("Marlow est assis sur le banc. Touche Clic\u202F!",2.6),It();return}Me=!Me,Me&&ut.clear(),Qe(Me?"Marlow prend la pose.":"Marlow se rel\xE8ve.",1.3),It()}function pt(){if(!(!le||p||w||Ie<0||Te.acting())){if(!_&&!oe){let K=Ht[Ie].aim;K&&(I=Math.atan2(f.z-K[2],f.x-K[0])),ne(),Qe("Glisse pour cadrer la photo, puis touche Clic\u202F!",2.6);return}He=Ie}}function ln(K){let be=Ce.score(K,{camera:s,dog:Je.root,face:I,sitting:Me,seated:oe,golden:!x&&m===1,ozzy:Ye()}),st=Ce.keep(K,be,Ce.develop(i,K,be.stars));ei(),l.medal(Math.min(6,Ce.count())),It();let ot="Photo \xAB\u202F"+Ht[K].label+"\u202F\xBB  "+Ce.stars(be.stars);Qe(st?be.stars===3?ot+(be.glow?" \xB7 Lumi\xE8re dor\xE9e, magnifique\u202F!":" \xB7 Parfaite\u202F!"):ot+" \xB7 "+be.tips[0]+" Tu peux la reprendre.":ot+" \xB7 la pr\xE9c\xE9dente \xE9tait meilleure, je la garde.",3.6),Ce.count()===Ht.length&&!w&&(w=!0,X=D+2.2,It())}function Ai(){let K=Ce.update(D,f,Ye()),be=C?.key;if(C=K.next,be!==C?.key&&It(),K.near!==Ie){if(Ie=K.near,Ie>=0&&Ie!==z){let st=Ht[Ie];Qe((Ce.taken.has(Ie)?"Encore une\u202F? ":"Endroit photo\u202F: ")+st.label+". "+st.tip,3.2)}z=Ie,It()}}function en(K){Ve.find(K,D,f),ei(),It();let be=Ve.count(),st=be===Ve.total;l.medal(st?6:3),Qe("Trouv\xE9\u202F! "+K.name+" \xE9tait "+(K.fem?"cach\xE9e ":"cach\xE9 ")+K.spot.where+"."+(st?"":be===Ve.total-1?" Encore un copain \xE0 trouver\u202F!":" Encore "+(Ve.total-be)+" copains \xE0 trouver\u202F!"),3.4),st&&(w=!0,ge=D+3.6,It())}function Yi(){let K=Ve.nearest(f);if(K&&K.d<Math.max(4.2,K.reach+1)){en(K.p);return}D-j>4&&(j=D,Qe(K?"Personne ne r\xE9pond\u2026 Suis ton flair.":"Pas de copain cach\xE9 ici.",1.8))}function Lt(){let K=Ve.nearest(f);if(K&&K.d<K.reach)return en(K.p),!0;let be=K?K.d<4?3:K.d<9?2:K.d<18?1:0:-2;if(be!==ae){let st=be>ae&&ae>=0;ae=be,Ee("objective").dataset.heat=String(be),Ee("objective").textContent=be<0?"Pas de trace ici\u2026":"Flair\u202F: "+["Froid\u2026 \u2744\uFE0F","Ti\xE8de","\xC7a chauffe\u202F!","Br\xFBlant\u202F! \u{1F525}"][be],st&&be>=2&&l.pal(),be<0&&!w&&!(H>D)&&Qe(x?"Personne ici. Suis la fl\xE8che jusqu\u2019\xE0 la place.":"Personne ici. Suis la fl\xE8che jusqu\u2019\xE0 la cath\xE9drale.",2.6)}return h.hidden=!!K||w,!1}Rt("shutter",pt),Rt("pose",Pt),Rt("albumExplore",()=>{Se.close(),le=!1,Nn(!1,!1,!0)}),Rt("albumAgain",()=>{Se.close(),Nn(!1,!1,!1)}),Se.addEventListener("close",()=>{k=performance.now()}),!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen&&(Ee("fullscreen").hidden=!0),e.addEventListener("close",()=>{l.pause(!1),k=performance.now(),(p?Ee("start"):i).focus({preventScroll:!0})}),e.addEventListener("click",K=>{K.target===e&&(me?Nn(!0):e.close())}),window.addEventListener("resize",yt),i.addEventListener("webglcontextlost",K=>{K.preventDefault(),Qe("Rendu en pause. Reprise \xE0 la reconnexion\u2026",60)}),i.addEventListener("webglcontextrestored",()=>{n.shadowMap.needsUpdate=!0,Ee("notice").hidden=!0}),ys(0);function un(K){if(N+=K,Te.acting())return;if(X&&D>=X){X=0,ut.clear(),rp(Se,Ce);return}le&&!w&&Ai();let{turn:be,right:st,forward:ot,speed:ct}=ut.read();if(ct&&Me&&(Me=!1,It()),oe){if(!ct){E=Kn(E+be*K*1.52);return}ze()}_&&ct&&te(),E=Kn(E+be*K*2.15);let gn=E+Math.atan2(st,ot),Bt=f.x,Ei=f.z;ct&&(I=wn(I,gn,15,K));let Ji=v>0?5:19;L=Et(L,Math.cos(gn)*ct,Ji,K),A=Et(A,Math.sin(gn)*ct,Ji,K),R.nav.motion(f,K*L,K*A);let ko=je(f.x,f.z,Bt,Ei);S=ko/Math.max(1e-4,K);let lc=R.nav.height(f.x,f.z);if(f.y=Et(f.y,lc,46,K),y!==0||v>0?(v+=y*K-.5*12.54*K*K,y-=K*12.54,v<=0&&(v=y=0,l.step(2,x===1))):(P+=ko,P>(S>2.4?.52:.29)&&(P=0,l.step(S>2.4?1.32:.9,x===1))),N>10&&!Ee("hint").classList.contains("faded")&&Ee("hint").classList.add("faded"),ge&&D>=ge){ge=0,qi(!0);return}if(w)return;if(he){let Ft=Xu(x,f).dist<2.1;Ft!==Ee("bench").classList.contains("close")&&(Ee("bench").classList.toggle("close",Ft),Ft&&Qe("Appuie sur B pour t\u2019asseoir avec Marlow.",2.4));let $i=je(f.x,f.z,...R.pickups.gate);$i<2.4&&!ee&&(ee=!0,Qe(x?"Avance pour sortir sur le parvis.":"Avance pour entrer dans la cath\xE9drale.",2)),$i>=2.4&&(ee=!1),$i<1.15&&S>.4&&wt(!0);return}if(ue){let nn=R.pickups.gate,Ft=je(f.x,f.z,...nn);if(Ft<1.6){w=!0,ut.clear(),S=L=A=0,G={dry:Math.round(V.dry*100),stars:V.stars()},xe=D+1.3,V.shake(f.x,f.y,f.z),Qe("Au sec ! Marlow s\u2019\xE9broue\u2026",2.4),ge=D+2.8,It();return}(!W||D>=Z)&&(Z=D+.18,W=R.nav.guidance(f.x,f.z,...nn),Tn("guide","Cath\xE9drale \xB7 "+Math.ceil(Ft)+" m")),Ee("pointer").style.transform="rotate("+(Math.atan2(W[1]-f.z,W[0]-f.x)-E)+"rad)";return}if(Y){if(Lt())return;let nn=R.pickups.gate,Ft=je(f.x,f.z,...nn);if(Ft<1.38){if(ee||(ee=!0,Qe("Avance pour changer de lieu",2.4)),Ft<.8&&S>.4){wt();return}}else ee=!1;if(h.hidden)return;(!W||D>=Z)&&(Z=D+.18,W=R.nav.guidance(f.x,f.z,...nn),Tn("guide",(x?"Place":"Cath\xE9drale")+" \xB7 "+Math.ceil(Ft)+" m")),Ee("pointer").style.transform="rotate("+(Math.atan2(W[1]-f.z,W[0]-f.x)-E)+"rad)";return}if(le){let nn=R.pickups.gate,Ft=C||{x:nn[0],z:nn[1],key:-1,dist:je(f.x,f.z,...nn)};if(Ft.key===-1&&Ft.dist<1.38){if(ee||(ee=!0,Qe("Avance pour changer de lieu",2.4)),Ft.dist<.8&&S>.4){wt();return}}else ee=!1;(!W||D>=Z)&&(Z=D+.18,W=R.nav.guidance(f.x,f.z,Ft.x,Ft.z),Tn("guide",(Ft.key===-1?(x?"Place":"Cath\xE9drale")+" \xB7 ":"")+Math.ceil(Ft.dist)+" m")),Ee("pointer").style.transform="rotate("+(Math.atan2(W[1]-f.z,W[0]-f.x)-E)+"rad)";return}let Jt=R.pickups.nearest(f.x,f.z);if(re=Jt,Jt.key===-2&&Jt.dist<2.1){ut.clear(),_=!1,S=v=y=L=A=0,I=E=0,M=1.8,W=null,document.body.classList.add("encounter"),Te.encounter(f),It();return}if(Jt.key>=0&&Jt.dist<.865){if(a.add(Jt.key),Z=0,W=null,It(),ei(),l.medal(a.size),fe&&se===2&&Qe("Trouv\xE9\u202F: "+Kl[Jt.key]+"   \xB7   "+a.size+" / 6",2.4),fe){Te.collect(a.size);return}a.size===6?(ge=D+.65,w=!0,Ee("notice").hidden=!0,It()):R.pickups.items.every(nn=>a.has(nn.key))?Qe(x?"Direction la place d\u2019Armes\u202F!":"Direction la cath\xE9drale\u202F!",3):Qe("M\xE9daille retrouv\xE9e\u202F!   "+a.size+" / 6",1.45);return}if(Jt.key===-1&&Jt.dist<1.38){if(ee||(ee=!0,Qe("Appuie sur I pour changer de lieu",3.3)),Jt.dist<.8&&S>.4){wt();return}}else ee=!1;(!W||D>=Z)&&(Z=D+.18,W=R.nav.guidance(f.x,f.z,Jt.x,Jt.z),Tn("guide",(Jt.key===-1&&!fe?(x?"Place":"Cath\xE9drale")+" \xB7 ":"")+Math.ceil(Jt.dist)+" m"));let Ms=Math.atan2(W[1]-f.z,W[0]-f.x)-E;Ee("pointer").style.transform="rotate("+Ms+"rad)"}let hn=new we(1,1,1),Zt=new we(.66,.68,.73);function tn(K){let be=ue&&!p?1-V.dry:0;for(let ct of Je.materials.slice(0,2))ct.color.copy(hn).lerp(Zt,be);if(!ue||p)return;let st=V.update(K,D,s,f,v,S,w)||[];for(let ct of st){if(w)break;ct==="shower"?Qe("Grosse averse ! Vite, \xE0 l\u2019abri !",2.6):ct==="calm"?Qe("L\u2019averse se calme.",1.8):ct==="shelter:tree"?Qe("\xC0 l\u2019abri sous un arbre.",1.6):ct==="shelter:umbrella"&&!(H>D)?Qe("Bien au sec sous le parapluie !",1.6):ct==="splash"?Qe("Plouf ! Une flaque\u2026",1.4):ct==="bigsplash"?Qe("Gros plouf ! Saute \xE0 c\xF4t\xE9 des flaques, pas dedans !",2):ct==="leave"&&Qe("Le passant reprend son chemin.",1.8)}let ot=V.shelter?"\u2602\uFE0F \xC0 l\u2019abri":V.shower?"\u{1F327}\uFE0F Grosse averse !":"Cap sur la cath\xE9drale";ot!==Fe&&(Fe=ot,w||(Ee("objective").textContent=ot)),Ee("objective").dataset.heat=V.shower&&!V.shelter?"3":V.shelter?"0":"1",Math.round(V.dry*100)!==Le&&It()}function Zi(K){let be=Ne/Xe<.8,st=oe?oe.y:R.nav.height(f.x,f.z),ot=f.x,ct=f.z,gn=(!ke||!!oe&&!x)&&!0,Bt=oe&&!x&&!_&&!ke&&!Zu?bt((D-oe.arrived)/.57,0,1):1;Je.root.visible=u.visible=gn,Je.root.position.set(ot,f.y+v+.003,ct),Je.root.rotation.y=-I;let Ei=D<xe?1-(xe-D)/1.3:0;if(Je.root.rotation.x=Ei?Math.sin(Ei*46)*.42*Math.sin(Math.PI*Ei):0,Bt<1){let Bn=Bt*Bt*(3-2*Bt),ni=(1-Bn)*.74;Je.root.position.set(ot+oe.dx*ni,oe.ground+(f.y-oe.ground)*Bt+.39*4*Bt*(1-Bt)+.003,ct+oe.dz*ni),Je.root.rotation.y-=zo*(1-kt.smoothstep(Bt,.22,.975))}let Ji=oe?0:R.nav.height(ot+.15,ct)-R.nav.height(ot-.15,ct),ko=oe?0:R.nav.height(ot,ct+.15)-R.nav.height(ot,ct-.15);u.position.set(ot,st+.013,ct),u.rotation.order="ZXY",u.rotation.set(-Math.atan(ko/.3),-I,Math.atan(Ji/.3),"ZXY"),u.scale.setScalar(1+v*.67),u.material.opacity=(ie==="eco"?.91:.71)-v*1.1;let lc=ui[0].home[2]+(Zu?0:.025*Math.sin(D*.24)),Jt=p?lc:E,Ms=-Math.cos(Jt),nn=-Math.sin(Jt),Ft=p?be?.13:.105:T,$i=p?be?1.01:.965:M+.95*(1-Bt);oe&&(u.scale.set(.51,1,.65),u.position.y=st+.005,u.material.opacity*=kt.smoothstep(Bt,.78,1));let Ju=p?.235:_?.244:oe?.209:he?.63:.47,Vo=Math.cos(Ft),fp=oe?$i:R.nav.camera(ot,ct,Ms,nn,$i*Vo),cc=Math.min($i,fp/Vo);F=p||cc<F-.4||Bt<1?cc:Et(F,cc,12,K);let $u=F*Math.sin(Ft),dp=Math.max(0,.098-Ju-$u),Ku=ot+Ms*F*Vo,ju=ct+nn*F*Vo,Qu=f.y+Ju+dp+v*.42;s.position.set(Ku,Math.max(Qu+$u,R.nav.height(Ku,ju)+.084),ju),s.fov=p?be?59:48:_?48:he&&!oe?be?76:65:be?65:55,s.lookAt(d.set(ot,Qu,ct)),p?s.setViewOffset(Ne,Xe,be?0:-Ne*.162,be?Xe*.169:-Xe*.075,Ne,Xe):ke?ep(s,f,oe,x,E,T,O,d,be):he&&!_&&!oe?s.setViewOffset(Ne,Xe,0,-Xe*(be?.115:.145),Ne,Xe):(s.clearViewOffset(),s.updateProjectionMatrix()),Te.acting()&&(Te.endView(s,f,be),F=1.25),c.position.set(ot+.57*Ms,f.y+.63+v,ct+.57*nn),c.intensity=gn?x?.22:m===2?.33:.17:0;let br=Te.update(K,D,fe,p,R,f,I,re,_,s,be);Je.root.position.y+=br.bounce,br.sitting=!!br.sit||!!oe&&Bt===1||Me,mn.show(fe&&se===2&&!p?!!br.dressed:Ue),mn.shine(br.shine||0),Je.update(K,p?0:S,v>.012||Bt<.88,oe?1:F,br),Je.root.updateMatrixWorld(!0);for(let Bn=0;Bn<Xi.length;Bn++){let ni=Xi[Bn];hi.setFromMatrixPosition(Qn[Bn].matrixWorld);let uc=oe?st:R.nav.height(hi.x,hi.z),Go=bt(hi.y-uc-.027,0,.112);ni.visible=gn&&Go<.11&&Bt===1,ni.visible&&(ni.position.set(hi.x+.012*Math.cos(I),uc+.008,hi.z+.012*Math.sin(I)),ni.rotation.copy(u.rotation),ni.material.opacity=.86*(1-Go/.112),ni.scale.set(.15+Go,.17,.19+Go))}R.frame(D),R.birds?.update(D,f,he&&!p,D-de<.2),!x&&!p&&!fe&&!Y&&!ue&&R.friend(l,Qe,An,s),Ve.update(K,D,f,I,Y&&!p),tn(K),R.ozzy?.update(K,D,f,!x&&!p&&!fe&&!Y&&!ue,void 0,I,le&&!Ce.taken.has(3)),R.pickups.animate(D);for(let Bn of R.pickups.items)(p||he)&&(Bn.g.visible=!1);if(o.center(s.position,D),_r.draw(f,st,x,m,Te.acting(),ie==="eco"||!gn||!!oe),He>=0&&Ce.marks(!1),n.render(r,s),He>=0){let Bn=He;He=-1,ln(Bn)}}function zn(K){k||(k=K);let be=(K-k)/1e3;if(k=K,!e.open&&!t.open&&!Se.open&&b&&!$&&!document.hidden){let st=bt(be,1e-4,.085);if(D+=st,H&&D>H&&(Ee("notice").hidden=!0,H=0),p||un(st),$){requestAnimationFrame(zn);return}if(Zi(st),_e++,_e>12&&be>0&&be<.5){Ae+=be,ve++;let ot=ce?1/ce:be;ce=1/Et(ot,be,1.3,Math.min(.08,be))}if(ie==="auto"&&Ae>2.8){let ot=ve/Ae,ct=bt(Be*(ot<32?.86:ot>54?1.05:1),.65,1);Math.abs(ct-Be)>.015&&(Be=ct,yt()),ve=Ae=0}}requestAnimationFrame(zn)}Zi(.016),Ee("start").disabled=!1,Tn("start","Jouer la mission"),b=!0,document.body.classList.remove("loading"),requestAnimationFrame(zn)}T_().catch(hp);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
