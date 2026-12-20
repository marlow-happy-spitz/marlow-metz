(()=>{var oh=0,wc=1,ah=2;var Tc=1,Aa=2,ti=3,pi=0,en=1,pt=2,xi=0,Wi=1,ni=2,Ac=3,Ec=4,lh=5,Pi=100,ch=101,uh=102,hh=103,fh=104,dh=200,ph=201,mh=202,gh=203,jo=204,Qo=205,xh=206,vh=207,_h=208,yh=209,Mh=210,bh=211,Sh=212,wh=213,Th=214,Ea=0,Ca=1,Ra=2,Xi=3,Ia=4,Pa=5,La=6,Da=7,ro=0,Ah=1,Eh=2,vi=0,Ch=1,Rh=2,Ih=3,Ph=4,Lh=5,Dh=6,Uh=7,fc="attached",Nh="detached",Cc=300,$i=301,Ki=302,Ua=303,Na=304,so=306,Er=1e3,jn=1001,ea=1002,hn=1003,Fh=1004;var oo=1005;var Vn=1006,Fa=1007;var ii=1008;var Yn=1009,Rc=1010,Ic=1011,Xr=1012,Ba=1013,Fi=1014,Cn=1015,qr=1016,za=1017,Oa=1018,Yr=1020,Pc=35902,Lc=35899,Dc=1021,Uc=1022,xn=1023,Cr=1026,Zr=1027,ka=1028,Va=1029,Nc=1030,Ga=1031;var Ha=1033,ao=33776,lo=33777,co=33778,uo=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,Za=36196,Ja=37492,$a=37496,Ka=37808,ja=37809,Qa=37810,el=37811,tl=37812,nl=37813,il=37814,rl=37815,sl=37816,ol=37817,al=37818,ll=37819,cl=37820,ul=37821,hl=36492,fl=36494,dl=36495,pl=36283,ml=36284,gl=36285,xl=36286;var Ms=2300,ta=2301,$o=2302,dc=2400,pc=2401,mc=2402;var Bh=3200,zh=3201;var vl=0,Oh=1,vn="",xt="srgb",qi="srgb-linear",bs="linear",Tt="srgb";var Hi=7680;var gc=519,kh=512,Vh=513,Gh=514,Fc=515,Hh=516,Wh=517,Xh=518,qh=519,na=35044;var Bc="300 es",On=2e3,Ss=2001;var mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bu=1234567,xs=Math.PI/180,Rr=180/Math.PI;function kn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function zc(i,e){return(i%e+e)%e}function wd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Td(i,e,t){return i!==e?(t-i)/(e-i):0}function vs(i,e,t){return(1-t)*i+t*e}function Ad(i,e,t,n){return vs(i,e,1-Math.exp(-t*n))}function Ed(i,e=1){return e-Math.abs(zc(i,e*2)-e)}function Cd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Id(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Pd(i,e){return i+Math.random()*(e-i)}function Ld(i){return i*(.5-Math.random())}function Dd(i){i!==void 0&&(bu=i);let e=bu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ud(i){return i*xs}function Nd(i){return i*Rr}function Fd(i){return(i&i-1)===0&&i!==0}function Bd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Od(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),_=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*_,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*_,a*l);break;case"ZYZ":i.set(c*_,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function zn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var kt={DEG2RAD:xs,RAD2DEG:Rr,generateUUID:kn,clamp:st,euclideanModulo:zc,mapLinear:wd,inverseLerp:Td,lerp:vs,damp:Ad,pingpong:Ed,smoothstep:Cd,smootherstep:Rd,randInt:Id,randFloat:Pd,randFloatSpread:Ld,seededRandom:Dd,degToRad:Ud,radToDeg:Nd,isPowerOfTwo:Fd,ceilPowerOfTwo:Bd,floorPowerOfTwo:zd,setQuaternionFromProperEuler:Od,normalize:wt,denormalize:zn},we=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],_=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=_,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==_){let p=1-a,m=c*f+l*d+u*_+h*x,M=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let w=Math.sqrt(S),b=Math.atan2(w,m*M);p=Math.sin(p*b)/w,a=Math.sin(a*b)/w}let g=a*M;if(c=c*p+f*g,l=l*p+d*g,u=u*p+_*g,h=h*p+x*g,p===1-a){let w=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=w,l*=w,u*=w,h*=w}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],_=s[o+3];return e[t]=a*_+u*h+c*d-l*f,e[t+1]=c*_+u*f+l*h-a*d,e[t+2]=l*_+u*d+a*f-c*h,e[t+3]=u*_-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),d=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h+f*d*_;break;case"YZX":this._x=f*u*h+l*d*_,this._y=l*d*h+f*u*_,this._z=l*u*_-f*d*h,this._w=l*u*h-f*d*_;break;case"XZY":this._x=f*u*h-l*d*_,this._y=l*d*h-f*u*_,this._z=l*u*_+f*d*h,this._w=l*u*h+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Su.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Su.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new z,Su=new Zt,Ke=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],_=n[8],x=r[0],p=r[3],m=r[6],M=r[1],S=r[4],g=r[7],w=r[2],b=r[5],E=r[8];return s[0]=o*x+a*M+c*w,s[3]=o*p+a*S+c*b,s[6]=o*m+a*g+c*E,s[1]=l*x+u*M+h*w,s[4]=l*p+u*S+h*b,s[7]=l*m+u*g+h*E,s[2]=f*x+d*M+_*w,s[5]=f*p+d*S+_*b,s[8]=f*m+d*g+_*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,_=t*h+n*f+r*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=h*x,e[1]=(r*l-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(zl.makeScale(e,t)),this}rotate(e){return this.premultiply(zl.makeRotation(-e)),this}translate(e,t){return this.premultiply(zl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zl=new Ke;function Oc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yh(){let i=Ir("canvas");return i.style.display="block",i}var wu={};function Pr(i){i in wu||(wu[i]=!0,console.warn(i))}function Zh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Tu=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Au=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kd(){let i={enabled:!0,workingColorSpace:qi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Tt&&(r.r=di(r.r),r.g=di(r.g),r.b=di(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(r.r=Tr(r.r),r.g=Tr(r.g),r.b=Tr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===vn?bs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qi]:{primaries:e,whitePoint:n,transfer:bs,toXYZ:Tu,fromXYZ:Au,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Tu,fromXYZ:Au,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),i}var mt=kd();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ar,ia=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ar===void 0&&(ar=Ir("canvas")),ar.width=e.width,ar.height=e.height;let r=ar.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=di(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Vd=0,Lr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ol(r[o].image)):s.push(Ol(r[o]))}else s=Ol(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ol(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gd=0,kl=new z,Kt=class i extends mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,r=jn,s=Vn,o=ii,a=xn,c=Yn,l=i.DEFAULT_ANISOTROPY,u=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=kn(),this.name="",this.source=new Lr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Cc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Er:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Er:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Cc;Kt.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],_=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(_+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,g=(d+1)/2,w=(m+1)/2,b=(u+f)/4,E=(h+x)/4,I=(_+p)/4;return S>g&&S>w?S<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(S),r=b/n,s=E/n):g>w?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=b/r,s=I/r):w<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),n=E/s,r=I/s),this.set(n,r,s,t),this}let M=Math.sqrt((p-_)*(p-_)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(p-_)/M,this.y=(h-x)/M,this.z=(f-u)/M,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Kt(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Lr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ws=class extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends Kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Nn):Nn.fromBufferAttribute(s,o),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(e.matrixWorld),this.union(bo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(os),So.subVectors(this.max,os),lr.subVectors(e.a,os),cr.subVectors(e.b,os),ur.subVectors(e.c,os),Ti.subVectors(cr,lr),Ai.subVectors(ur,cr),Oi.subVectors(lr,ur);let t=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Oi.z,Oi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Oi.z,0,-Oi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Oi.y,Oi.x,0];return!Vl(t,lr,cr,ur,So)||(t=[1,0,0,0,1,0,0,0,1],!Vl(t,lr,cr,ur,So))?!1:(wo.crossVectors(Ti,Ai),t=[wo.x,wo.y,wo.z],Vl(t,lr,cr,ur,So))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new z,new z,new z,new z,new z,new z,new z,new z],Nn=new z,bo=new Gn,lr=new z,cr=new z,ur=new z,Ti=new z,Ai=new z,Oi=new z,os=new z,So=new z,wo=new z,ki=new z;function Vl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ki.fromArray(i,s);let a=r.x*Math.abs(ki.x)+r.y*Math.abs(ki.y)+r.z*Math.abs(ki.z),c=e.dot(ki),l=t.dot(ki),u=n.dot(ki);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Hd=new Gn,as=new z,Gl=new z,Hn=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;as.subVectors(e,this.center);let t=as.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(as,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(as.copy(e.center).add(Gl)),this.expandByPoint(as.copy(e.center).sub(Gl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},li=new z,Hl=new z,To=new z,Ei=new z,Wl=new z,Ao=new z,Xl=new z,Dr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(li.copy(this.origin).addScaledVector(this.direction,t),li.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Hl.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(Hl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(To),a=Ei.dot(this.direction),c=-Ei.dot(To),l=Ei.lengthSq(),u=Math.abs(1-o*o),h,f,d,_;if(u>0)if(h=o*c-a,f=o*a-c,_=s*u,h>=0)if(f>=-_)if(f<=_){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-_?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=_?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Hl).addScaledVector(To,f),d}intersectSphere(e,t){li.subVectors(e.center,this.origin);let n=li.dot(this.direction),r=li.dot(li)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,li)!==null}intersectTriangle(e,t,n,r,s){Wl.subVectors(t,e),Ao.subVectors(n,e),Xl.crossVectors(Wl,Ao);let o=this.direction.dot(Xl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,e);let c=a*this.direction.dot(Ao.crossVectors(Ei,Ao));if(c<0)return null;let l=a*this.direction.dot(Wl.cross(Ei));if(l<0||c+l>o)return null;let u=-a*Ei.dot(Xl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,f,d,_,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,f,d,_,x,p)}set(e,t,n,r,s,o,a,c,l,u,h,f,d,_,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=_,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/hr.setFromMatrixColumn(e,0).length(),s=1/hr.setFromMatrixColumn(e,1).length(),o=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,_=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+_*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=_+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,_=l*u,x=l*h;t[0]=f+x*a,t[4]=_*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-_,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,_=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=_+d*a,t[1]=d+_*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,_=a*u,x=a*h;t[0]=c*u,t[4]=_*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-_,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,_=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=_*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+_,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,_=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-_,t[2]=_*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wd,e,Xd)}lookAt(e,t,n){let r=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ci.crossVectors(n,dn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ci.crossVectors(n,dn)),Ci.normalize(),Eo.crossVectors(dn,Ci),r[0]=Ci.x,r[4]=Eo.x,r[8]=dn.x,r[1]=Ci.y,r[5]=Eo.y,r[9]=dn.y,r[2]=Ci.z,r[6]=Eo.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],_=n[2],x=n[6],p=n[10],m=n[14],M=n[3],S=n[7],g=n[11],w=n[15],b=r[0],E=r[4],I=r[8],v=r[12],y=r[1],A=r[5],L=r[9],U=r[13],P=r[2],N=r[6],C=r[10],k=r[14],D=r[3],G=r[7],Z=r[11],ne=r[15];return s[0]=o*b+a*y+c*P+l*D,s[4]=o*E+a*A+c*N+l*G,s[8]=o*I+a*L+c*C+l*Z,s[12]=o*v+a*U+c*k+l*ne,s[1]=u*b+h*y+f*P+d*D,s[5]=u*E+h*A+f*N+d*G,s[9]=u*I+h*L+f*C+d*Z,s[13]=u*v+h*U+f*k+d*ne,s[2]=_*b+x*y+p*P+m*D,s[6]=_*E+x*A+p*N+m*G,s[10]=_*I+x*L+p*C+m*Z,s[14]=_*v+x*U+p*k+m*ne,s[3]=M*b+S*y+g*P+w*D,s[7]=M*E+S*A+g*N+w*G,s[11]=M*I+S*L+g*C+w*Z,s[15]=M*v+S*U+g*k+w*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],_=e[3],x=e[7],p=e[11],m=e[15];return _*(+s*c*h-r*l*h-s*a*f+n*l*f+r*a*d-n*c*d)+x*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*u-s*c*u)+p*(+t*l*h-t*a*d-s*o*h+n*o*d+s*a*u-n*l*u)+m*(-r*a*u-t*c*h+t*a*f+r*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],_=e[12],x=e[13],p=e[14],m=e[15],M=h*p*l-x*f*l+x*c*d-a*p*d-h*c*m+a*f*m,S=_*f*l-u*p*l-_*c*d+o*p*d+u*c*m-o*f*m,g=u*x*l-_*h*l+_*a*d-o*x*d-u*a*m+o*h*m,w=_*h*c-u*x*c-_*a*f+o*x*f+u*a*p-o*h*p,b=t*M+n*S+r*g+s*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return e[0]=M*E,e[1]=(x*f*s-h*p*s-x*r*d+n*p*d+h*r*m-n*f*m)*E,e[2]=(a*p*s-x*c*s+x*r*l-n*p*l-a*r*m+n*c*m)*E,e[3]=(h*c*s-a*f*s-h*r*l+n*f*l+a*r*d-n*c*d)*E,e[4]=S*E,e[5]=(u*p*s-_*f*s+_*r*d-t*p*d-u*r*m+t*f*m)*E,e[6]=(_*c*s-o*p*s-_*r*l+t*p*l+o*r*m-t*c*m)*E,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*d+t*c*d)*E,e[8]=g*E,e[9]=(_*h*s-u*x*s-_*n*d+t*x*d+u*n*m-t*h*m)*E,e[10]=(o*x*s-_*a*s+_*n*l-t*x*l-o*n*m+t*a*m)*E,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*d-t*a*d)*E,e[12]=w*E,e[13]=(u*x*r-_*h*r+_*n*f-t*x*f-u*n*p+t*h*p)*E,e[14]=(_*a*r-o*x*r-_*n*c+t*x*c+o*n*p-t*a*p)*E,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,_=s*h,x=o*u,p=o*h,m=a*h,M=c*l,S=c*u,g=c*h,w=n.x,b=n.y,E=n.z;return r[0]=(1-(x+m))*w,r[1]=(d+g)*w,r[2]=(_-S)*w,r[3]=0,r[4]=(d-g)*b,r[5]=(1-(f+m))*b,r[6]=(p+M)*b,r[7]=0,r[8]=(_+S)*E,r[9]=(p-M)*E,r[10]=(1-(f+x))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=hr.set(r[0],r[1],r[2]).length(),o=hr.set(r[4],r[5],r[6]).length(),a=hr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Fn.copy(this);let l=1/s,u=1/o,h=1/a;return Fn.elements[0]*=l,Fn.elements[1]*=l,Fn.elements[2]*=l,Fn.elements[4]*=u,Fn.elements[5]*=u,Fn.elements[6]*=u,Fn.elements[8]*=h,Fn.elements[9]*=h,Fn.elements[10]*=h,t.setFromRotationMatrix(Fn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=On,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),_,x;if(c)_=s/(o-s),x=o*s/(o-s);else if(a===On)_=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ss)_=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=On,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),_,x;if(c)_=1/(o-s),x=o/(o-s);else if(a===On)_=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ss)_=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new z,Fn=new Ze,Wd=new z(0,0,0),Xd=new z(1,1,1),Ci=new z,Eo=new z,dn=new z,Eu=new Ze,Cu=new Zt,fn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Eu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cu.setFromEuler(this),this.setFromQuaternion(Cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qd=0,Ru=new z,fr=new Zt,ci=new Ze,Co=new z,ls=new z,Yd=new z,Zd=new Zt,Iu=new z(1,0,0),Pu=new z(0,1,0),Lu=new z(0,0,1),Du={type:"added"},Jd={type:"removed"},dr={type:"childadded",child:null},ql={type:"childremoved",child:null},Nt=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new fn,n=new Zt,r=new z(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Ke}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.multiply(fr),this}rotateOnWorldAxis(e,t){return fr.setFromAxisAngle(e,t),this.quaternion.premultiply(fr),this}rotateX(e){return this.rotateOnAxis(Iu,e)}rotateY(e){return this.rotateOnAxis(Pu,e)}rotateZ(e){return this.rotateOnAxis(Lu,e)}translateOnAxis(e,t){return Ru.copy(e).applyQuaternion(this.quaternion),this.position.add(Ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Iu,e)}translateY(e){return this.translateOnAxis(Pu,e)}translateZ(e){return this.translateOnAxis(Lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(ls,Co,this.up):ci.lookAt(Co,ls,this.up),this.quaternion.setFromRotationMatrix(ci),r&&(ci.extractRotation(r.matrixWorld),fr.setFromRotationMatrix(ci),this.quaternion.premultiply(fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Du),dr.child=e,this.dispatchEvent(dr),dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jd),ql.child=e,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Du),dr.child=e,this.dispatchEvent(dr),dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,e,Yd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ls,Zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Nt.DEFAULT_UP=new z(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bn=new z,ui=new z,Yl=new z,hi=new z,pr=new z,mr=new z,Uu=new z,Zl=new z,Jl=new z,$l=new z,Kl=new lt,jl=new lt,Ql=new lt,fi=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Bn.subVectors(e,t),r.cross(Bn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Bn.subVectors(r,t),ui.subVectors(n,t),Yl.subVectors(e,t);let o=Bn.dot(Bn),a=Bn.dot(ui),c=Bn.dot(Yl),l=ui.dot(ui),u=ui.dot(Yl),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,_=(o*u-a*c)*f;return s.set(1-d-_,_,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return Kl.setScalar(0),jl.setScalar(0),Ql.setScalar(0),Kl.fromBufferAttribute(e,t),jl.fromBufferAttribute(e,n),Ql.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Kl,s.x),o.addScaledVector(jl,s.y),o.addScaledVector(Ql,s.z),o}static isFrontFacing(e,t,n,r){return Bn.subVectors(n,t),ui.subVectors(e,t),Bn.cross(ui).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Bn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;pr.subVectors(r,n),mr.subVectors(s,n),Zl.subVectors(e,n);let c=pr.dot(Zl),l=mr.dot(Zl);if(c<=0&&l<=0)return t.copy(n);Jl.subVectors(e,r);let u=pr.dot(Jl),h=mr.dot(Jl);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(pr,o);$l.subVectors(e,s);let d=pr.dot($l),_=mr.dot($l);if(_>=0&&d<=_)return t.copy(s);let x=d*l-c*_;if(x<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(mr,a);let p=u*_-d*h;if(p<=0&&h-u>=0&&d-_>=0)return Uu.subVectors(s,r),a=(h-u)/(h-u+(d-_)),t.copy(r).addScaledVector(Uu,a);let m=1/(p+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(pr,o).addScaledVector(mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function ec(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mt.workingColorSpace){if(e=zc(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ec(o,s,e+1/3),this.g=ec(o,s,e),this.b=ec(o,s,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=xt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=Jh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Tr(e.r),this.g=Tr(e.g),this.b=Tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return mt.workingToColorSpace(nn.copy(this),e),Math.round(st(nn.r*255,0,255))*65536+Math.round(st(nn.g*255,0,255))*256+Math.round(st(nn.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(nn.copy(this),t);let n=nn.r,r=nn.g,s=nn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=xt){mt.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,r=nn.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Ro);let n=vs(Ri.h,Ro.h,t),r=vs(Ri.s,Ro.s,t),s=vs(Ri.l,Ro.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new Be;Be.NAMES=Jh;var $d=0,Wn=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=Wi,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=Qo,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Wi&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Qo&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},At=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new z,Io=new we,Kd=0,bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=na,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==na&&(e.usage=this.usage),e}};var As=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Es=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $e=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},jd=0,wn=new Ze,tc=new Nt,gr=new z,pn=new Gn,cs=new Gn,Yt=new z,gt=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oc(e)?Es:As)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return tc.lookAt(e),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(pn.min,cs.min),pn.expandByPoint(Yt),Yt.addVectors(pn.max,cs.max),pn.expandByPoint(Yt)):(pn.expandByPoint(cs.min),pn.expandByPoint(cs.max))}pn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Yt.fromBufferAttribute(a,l),c&&(gr.fromBufferAttribute(e,l),Yt.add(gr)),r=Math.max(r,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new z,c[I]=new z;let l=new z,u=new z,h=new z,f=new we,d=new we,_=new we,x=new z,p=new z;function m(I,v,y){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,y),f.fromBufferAttribute(s,I),d.fromBufferAttribute(s,v),_.fromBufferAttribute(s,y),u.sub(l),h.sub(l),d.sub(f),_.sub(f);let A=1/(d.x*_.y-_.x*d.y);isFinite(A)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(A),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(A),a[I].add(x),a[v].add(x),a[y].add(x),c[I].add(p),c[v].add(p),c[y].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,v=M.length;I<v;++I){let y=M[I],A=y.start,L=y.count;for(let U=A,P=A+L;U<P;U+=3)m(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new z,g=new z,w=new z,b=new z;function E(I){w.fromBufferAttribute(r,I),b.copy(w);let v=a[I];S.copy(v),S.sub(w.multiplyScalar(w.dot(v))).normalize(),g.crossVectors(b,v);let A=g.dot(c[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,A)}for(let I=0,v=M.length;I<v;++I){let y=M[I],A=y.start,L=y.count;for(let U=A,P=A+L;U<P;U+=3)E(e.getX(U+0)),E(e.getX(U+1)),E(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new z,s=new z,o=new z,a=new z,c=new z,l=new z,u=new z,h=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let _=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,_=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let m=0;m<u;m++)f[_++]=l[d++]}return new bt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nu=new Ze,Vi=new Dr,Po=new Hn,Fu=new z,Lo=new z,Do=new z,Uo=new z,nc=new z,No=new z,Bu=new z,Fo=new z,je=class extends Nt{constructor(e=new gt,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){No.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(nc.fromBufferAttribute(h,e),o?No.addScaledVector(nc,u):No.addScaledVector(nc.sub(t),u))}t.add(No)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Vi.copy(e.ray).recast(e.near),!(Po.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Po,Fu)===null||Vi.origin.distanceToSquared(Fu)>(e.far-e.near)**2))&&(Nu.copy(s).invert(),Vi.copy(e.ray).applyMatrix4(Nu),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){let p=f[_],m=o[p.materialIndex],M=Math.max(p.start,d.start),S=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let g=M,w=S;g<w;g+=3){let b=a.getX(g),E=a.getX(g+1),I=a.getX(g+2);r=Bo(this,m,e,n,l,u,h,b,E,I),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let _=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=_,m=x;p<m;p+=3){let M=a.getX(p),S=a.getX(p+1),g=a.getX(p+2);r=Bo(this,o,e,n,l,u,h,M,S,g),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){let p=f[_],m=o[p.materialIndex],M=Math.max(p.start,d.start),S=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let g=M,w=S;g<w;g+=3){let b=g,E=g+1,I=g+2;r=Bo(this,m,e,n,l,u,h,b,E,I),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let _=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=_,m=x;p<m;p+=3){let M=p,S=p+1,g=p+2;r=Bo(this,o,e,n,l,u,h,M,S,g),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function Qd(i,e,t,n,r,s,o,a){let c;if(e.side===en?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===pi,a),c===null)return null;Fo.copy(a),Fo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Fo);return l<t.near||l>t.far?null:{distance:l,point:Fo.clone(),object:i}}function Bo(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Lo),i.getVertexPosition(c,Do),i.getVertexPosition(l,Uo);let u=Qd(i,e,t,n,Lo,Do,Uo,Bu);if(u){let h=new z;fi.getBarycoord(Bu,Lo,Do,Uo,h),r&&(u.uv=fi.getInterpolatedAttribute(r,a,c,l,h,new we)),s&&(u.uv1=fi.getInterpolatedAttribute(s,a,c,l,h,new we)),o&&(u.normal=fi.getInterpolatedAttribute(o,a,c,l,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};fi.getNormal(Lo,Do,Uo,f.normal),u.face=f,u.barycoord=h}return u}var Li=class i extends gt{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,r,o,2),_("x","z","y",1,-1,e,n,-t,r,o,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(h,2));function _(x,p,m,M,S,g,w,b,E,I,v){let y=g/E,A=w/I,L=g/2,U=w/2,P=b/2,N=E+1,C=I+1,k=0,D=0,G=new z;for(let Z=0;Z<C;Z++){let ne=Z*A-U;for(let ge=0;ge<N;ge++){let ve=ge*y-L;G[x]=ve*M,G[p]=ne*S,G[m]=P,l.push(G.x,G.y,G.z),G[x]=0,G[p]=0,G[m]=b>0?1:-1,u.push(G.x,G.y,G.z),h.push(ge/E),h.push(1-Z/I),k+=1}}for(let Z=0;Z<I;Z++)for(let ne=0;ne<E;ne++){let ge=f+ne+N*Z,ve=f+ne+N*(Z+1),Oe=f+(ne+1)+N*(Z+1),be=f+(ne+1)+N*Z;c.push(ge,ve,be),c.push(ve,Oe,be),D+=6}a.addGroup(d,D,v),d+=D,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=ji(i[t]);for(let r in n)e[r]=n[r]}return e}function ep(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var $h={clone:ji,merge:sn},tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tp,this.fragmentShader=np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Cs=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new z,zu=new we,Ou=new we,$t=class extends Cs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,zu,Ou),t.subVectors(Ou,zu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xr=-90,vr=1,oa=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $t(xr,vr,e,t);r.layers=this.layers,this.add(r);let s=new $t(xr,vr,e,t);s.layers=this.layers,this.add(s);let o=new $t(xr,vr,e,t);o.layers=this.layers,this.add(o);let a=new $t(xr,vr,e,t);a.layers=this.layers,this.add(a);let c=new $t(xr,vr,e,t);c.layers=this.layers,this.add(c);let l=new $t(xr,vr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Rs=class extends Kt{constructor(e=[],t=$i,n,r,s,o,a,c,l,u){super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},aa=class extends Tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Rs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Li(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:xi});s.uniforms.tEquirect.value=t;let o=new je(r,s),a=t.minFilter;return t.minFilter===ii&&(t.minFilter=Vn),new oa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},ft=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ip={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;l.inputState.pinching&&f>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ip)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Is=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ps=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=na,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new z,Fr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=zn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qn=class extends Wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_r,us=new z,yr=new z,Mr=new z,br=new we,hs=new we,Kh=new Ze,zo=new z,fs=new z,Oo=new z,ku=new we,ic=new we,Vu=new we,gi=class extends Nt{constructor(e=new Qn){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new gt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ps(t,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new Fr(n,3,0,!1)),_r.setAttribute("uv",new Fr(n,2,3,!1))}this.geometry=_r,this.material=e,this.center=new we(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yr.setFromMatrixScale(this.matrixWorld),Kh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Mr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yr.multiplyScalar(-Mr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;ko(zo.set(-.5,-.5,0),Mr,o,yr,r,s),ko(fs.set(.5,-.5,0),Mr,o,yr,r,s),ko(Oo.set(.5,.5,0),Mr,o,yr,r,s),ku.set(0,0),ic.set(1,0),Vu.set(1,1);let a=e.ray.intersectTriangle(zo,fs,Oo,!1,us);if(a===null&&(ko(fs.set(-.5,.5,0),Mr,o,yr,r,s),ic.set(0,1),a=e.ray.intersectTriangle(zo,Oo,fs,!1,us),a===null))return;let c=e.ray.origin.distanceTo(us);c<e.near||c>e.far||t.push({distance:c,point:us.clone(),uv:fi.getInterpolation(us,zo,fs,Oo,ku,ic,Vu,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ko(i,e,t,n,r,s){br.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(hs.x=s*br.x-r*br.y,hs.y=r*br.x+s*br.y):hs.copy(br),i.copy(e),i.x+=hs.x,i.y+=hs.y,i.applyMatrix4(Kh)}var Gu=new z,Hu=new lt,Wu=new lt,rp=new z,Xu=new Ze,Vo=new z,rc=new Hn,qu=new Ze,sc=new Dr,Ls=class extends je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=fc,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vo),this.boundingBox.expandByPoint(Vo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vo),this.boundingSphere.expandByPoint(Vo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(r),e.ray.intersectsSphere(rc)!==!1&&(qu.copy(r).invert(),sc.copy(e.ray).applyMatrix4(qu),!(this.boundingBox!==null&&sc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===fc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Hu.fromBufferAttribute(r.attributes.skinIndex,e),Wu.fromBufferAttribute(r.attributes.skinWeight,e),Gu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Wu.getComponent(s);if(o!==0){let a=Hu.getComponent(s);Xu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(rp.copy(Gu).applyMatrix4(Xu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Br=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ds=class extends Kt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=hn,u=hn,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Yu=new Ze,sp=new Ze,Us=class i{constructor(e=[],t=[]){this.uuid=kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:sp;Yu.multiplyMatrices(a,t[s]),Yu.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ds(t,e,e,xn,Cn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Br),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Di=class extends bt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sr=new Ze,Zu=new Ze,Go=[],Ju=new Gn,op=new Ze,ds=new je,ps=new Hn,An=class extends je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,op)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),Ju.copy(e.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Ju)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sr),ps.copy(e.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ds.geometry=this.geometry,ds.material=this.material,ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(n),e.ray.intersectsSphere(ps)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Sr),Zu.multiplyMatrices(n,Sr),ds.matrixWorld=Zu,ds.raycast(e,Go);for(let o=0,a=Go.length;o<a;o++){let c=Go[o];c.instanceId=s,c.object=this,t.push(c)}Go.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(r*this.count),r,this.count,ka,Cn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},oc=new z,ap=new z,lp=new Ke,Kn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=oc.subVectors(n,t).cross(ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(oc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lp.getNormalMatrix(e),r=this.coplanarPoint(oc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new Hn,cp=new we(.5,.5),Ho=new z,zr=class{constructor(e=new Kn,t=new Kn,n=new Kn,r=new Kn,s=new Kn,o=new Kn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],d=s[7],_=s[8],x=s[9],p=s[10],m=s[11],M=s[12],S=s[13],g=s[14],w=s[15];if(r[0].setComponents(l-o,d-u,m-_,w-M).normalize(),r[1].setComponents(l+o,d+u,m+_,w+M).normalize(),r[2].setComponents(l+a,d+h,m+x,w+S).normalize(),r[3].setComponents(l-a,d-h,m-x,w-S).normalize(),n)r[4].setComponents(c,f,p,g).normalize(),r[5].setComponents(l-c,d-f,m-p,w-g).normalize();else if(r[4].setComponents(l-c,d-f,m-p,w-g).normalize(),t===On)r[5].setComponents(l+c,d+f,m+p,w+g).normalize();else if(t===Ss)r[5].setComponents(c,f,p,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){Gi.center.set(0,0,0);let t=cp.distanceTo(e.center);return Gi.radius=.7071067811865476+t,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ho.x=r.normal.x>0?e.max.x:e.min.x,Ho.y=r.normal.y>0?e.max.y:e.min.y,Ho.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var la=class extends Wn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$u=new Ze,xc=new Dr,Wo=new Hn,Xo=new z,Ns=class extends Nt{constructor(e=new gt,t=new la){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),Wo.radius+=s,e.ray.intersectsSphere(Wo)===!1)return;$u.copy(r).invert(),xc.copy(e.ray).applyMatrix4($u);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let _=f,x=d;_<x;_++){let p=l.getX(_);Xo.fromBufferAttribute(h,p),Ku(Xo,p,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=f,x=d;_<x;_++)Xo.fromBufferAttribute(h,_),Ku(Xo,_,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ku(i,e,t,n,r,s,o){let a=xc.distanceSqToPoint(i);if(a<t){let c=new z;xc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var jt=class extends Kt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fs=class extends Kt{constructor(e,t,n=Fi,r,s,o,a=hn,c=hn,l,u=Cr,h=1){if(u!==Cr&&u!==Zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bs=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ei=class i extends gt{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new z,u=new we;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},En=class i extends gt{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],_=0,x=[],p=n/2,m=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(f,3)),this.setAttribute("uv",new $e(d,2));function M(){let g=new z,w=new z,b=0,E=(t-e)/n;for(let I=0;I<=s;I++){let v=[],y=I/s,A=y*(t-e)+e;for(let L=0;L<=r;L++){let U=L/r,P=U*c+a,N=Math.sin(P),C=Math.cos(P);w.x=A*N,w.y=-y*n+p,w.z=A*C,h.push(w.x,w.y,w.z),g.set(N,E,C).normalize(),f.push(g.x,g.y,g.z),d.push(U,1-y),v.push(_++)}x.push(v)}for(let I=0;I<r;I++)for(let v=0;v<s;v++){let y=x[v][I],A=x[v+1][I],L=x[v+1][I+1],U=x[v][I+1];(e>0||v!==0)&&(u.push(y,A,U),b+=3),(t>0||v!==s-1)&&(u.push(A,L,U),b+=3)}l.addGroup(m,b,0),m+=b}function S(g){let w=_,b=new we,E=new z,I=0,v=g===!0?e:t,y=g===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,p*y,0),f.push(0,y,0),d.push(.5,.5),_++;let A=_;for(let L=0;L<=r;L++){let P=L/r*c+a,N=Math.cos(P),C=Math.sin(P);E.x=v*C,E.y=p*y,E.z=v*N,h.push(E.x,E.y,E.z),f.push(0,y,0),b.x=N*.5+.5,b.y=C*.5*y+.5,d.push(b.x,b.y),_++}for(let L=0;L<r;L++){let U=w+L,P=A+L;g===!0?u.push(P,P+1,U):u.push(P+1,P,U),I+=3}l.addGroup(m,I,g===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zs=class i extends gt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(s.slice(),3)),this.setAttribute("uv",new $e(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let S=new z,g=new z,w=new z;for(let b=0;b<t.length;b+=3)d(t[b+0],S),d(t[b+1],g),d(t[b+2],w),c(S,g,w,M)}function c(M,S,g,w){let b=w+1,E=[];for(let I=0;I<=b;I++){E[I]=[];let v=M.clone().lerp(g,I/b),y=S.clone().lerp(g,I/b),A=b-I;for(let L=0;L<=A;L++)L===0&&I===b?E[I][L]=v:E[I][L]=v.clone().lerp(y,L/A)}for(let I=0;I<b;I++)for(let v=0;v<2*(b-I)-1;v++){let y=Math.floor(v/2);v%2===0?(f(E[I][y+1]),f(E[I+1][y]),f(E[I][y])):(f(E[I][y+1]),f(E[I+1][y+1]),f(E[I+1][y]))}}function l(M){let S=new z;for(let g=0;g<s.length;g+=3)S.x=s[g+0],S.y=s[g+1],S.z=s[g+2],S.normalize().multiplyScalar(M),s[g+0]=S.x,s[g+1]=S.y,s[g+2]=S.z}function u(){let M=new z;for(let S=0;S<s.length;S+=3){M.x=s[S+0],M.y=s[S+1],M.z=s[S+2];let g=p(M)/2/Math.PI+.5,w=m(M)/Math.PI+.5;o.push(g,1-w)}_(),h()}function h(){for(let M=0;M<o.length;M+=6){let S=o[M+0],g=o[M+2],w=o[M+4],b=Math.max(S,g,w),E=Math.min(S,g,w);b>.9&&E<.1&&(S<.2&&(o[M+0]+=1),g<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function f(M){s.push(M.x,M.y,M.z)}function d(M,S){let g=M*3;S.x=e[g+0],S.y=e[g+1],S.z=e[g+2]}function _(){let M=new z,S=new z,g=new z,w=new z,b=new we,E=new we,I=new we;for(let v=0,y=0;v<s.length;v+=9,y+=6){M.set(s[v+0],s[v+1],s[v+2]),S.set(s[v+3],s[v+4],s[v+5]),g.set(s[v+6],s[v+7],s[v+8]),b.set(o[y+0],o[y+1]),E.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),w.copy(M).add(S).add(g).divideScalar(3);let A=p(w);x(b,y+0,M,A),x(E,y+2,S,A),x(I,y+4,g,A)}}function x(M,S,g,w){w<0&&M.x===1&&(o[S]=M.x-1),g.x===0&&g.z===0&&(o[S]=w/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new we:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],s=[],o=[],a=new z,c=new Ze;for(let d=0;d<=e;d++){let _=d/e;r[d]=this.getTangentAt(_,new z)}s[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(st(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,_))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(st(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let _=1;_<=e;_++)s[_].applyMatrix4(c.makeRotationAxis(r[_],d*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Or=class extends mn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new we){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ca=class extends Or{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vc(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var qo=new z,ac=new Vc,lc=new Vc,cc=new Vc,kr=class extends mn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(qo.subVectors(r[0],r[1]).add(r[0]),l=qo);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(qo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=qo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),_<1e-4&&(_=x),p<1e-4&&(p=x),ac.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,_,x,p),lc.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,_,x,p),cc.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,_,x,p)}else this.curveType==="catmullrom"&&(ac.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),lc.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),cc.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(ac.calc(c),lc.calc(c),cc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ju(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function up(i,e){let t=1-i;return t*t*e}function hp(i,e){return 2*(1-i)*i*e}function fp(i,e){return i*i*e}function _s(i,e,t,n){return up(i,e)+hp(i,t)+fp(i,n)}function dp(i,e){let t=1-i;return t*t*t*e}function pp(i,e){let t=1-i;return 3*t*t*i*e}function mp(i,e){return 3*(1-i)*i*i*e}function gp(i,e){return i*i*i*e}function ys(i,e,t,n,r){return dp(i,e)+pp(i,t)+mp(i,n)+gp(i,r)}var Os=class extends mn{constructor(e=new we,t=new we,n=new we,r=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new we){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ys(e,r.x,s.x,o.x,a.x),ys(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ua=class extends mn{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ys(e,r.x,s.x,o.x,a.x),ys(e,r.y,s.y,o.y,a.y),ys(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ks=class extends mn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends mn{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends mn{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(_s(e,r.x,s.x,o.x),_s(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends mn{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(_s(e,r.x,s.x,o.x),_s(e,r.y,s.y,o.y),_s(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(ju(a,c.x,l.x,u.x,h.x),ju(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new we().fromArray(r))}return this}},Qu=Object.freeze({__proto__:null,ArcCurve:ca,CatmullRomCurve3:kr,CubicBezierCurve:Os,CubicBezierCurve3:ua,EllipseCurve:Or,LineCurve:ks,LineCurve3:ha,QuadraticBezierCurve:Vs,QuadraticBezierCurve3:fa,SplineCurve:Gs}),da=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Qu[r.type]().fromJSON(r))}return this}},Hs=class extends da{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ks(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Vs(this.currentPoint.clone(),new we(e,t),new we(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Os(this.currentPoint.clone(),new we(e,t),new we(n,r),new we(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Gs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new Or(e,t,n,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Vr=class extends Hs{constructor(e){super(e),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Hs().fromJSON(r))}return this}};function xp(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=jh(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=bp(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<r;f+=t){let d=i[f],_=i[f+1];d<a&&(a=d),_<c&&(c=_),d>u&&(u=d),_>h&&(h=_)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Ws(s,o,t,a,c,l,0),o}function jh(i,e,t,n,r){let s;if(r===Dp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=eh(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=eh(o/n|0,i[o],i[o+1],s);return s&&Gr(s,s.next)&&(qs(s),s=s.next),s}function Yi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(qs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ws(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Ep(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?_p(i,n,r,s):vp(i)){e.push(c.i,i.i,l.i),qs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=yp(Yi(i),e),Ws(i,e,t,n,r,s,2)):o===2&&Mp(i,e,t,n,r,s):Ws(Yi(i),e,t,n,r,s,1);break}}}function vp(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(r,s,o),h=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l),_=n.next;for(;_!==e;){if(_.x>=u&&_.x<=f&&_.y>=h&&_.y<=d&&gs(r,a,s,c,o,l,_.x,_.y)&&Ft(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function _p(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Ft(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,c,l),_=Math.min(u,h,f),x=Math.max(a,c,l),p=Math.max(u,h,f),m=vc(d,_,e,t,n),M=vc(x,p,e,t,n),S=i.prevZ,g=i.nextZ;for(;S&&S.z>=m&&g&&g.z<=M;){if(S.x>=d&&S.x<=x&&S.y>=_&&S.y<=p&&S!==r&&S!==o&&gs(a,u,c,h,l,f,S.x,S.y)&&Ft(S.prev,S,S.next)>=0||(S=S.prevZ,g.x>=d&&g.x<=x&&g.y>=_&&g.y<=p&&g!==r&&g!==o&&gs(a,u,c,h,l,f,g.x,g.y)&&Ft(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=x&&S.y>=_&&S.y<=p&&S!==r&&S!==o&&gs(a,u,c,h,l,f,S.x,S.y)&&Ft(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;g&&g.z<=M;){if(g.x>=d&&g.x<=x&&g.y>=_&&g.y<=p&&g!==r&&g!==o&&gs(a,u,c,h,l,f,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function yp(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Gr(n,r)&&ef(n,t,t.next,r)&&Xs(n,r)&&Xs(r,n)&&(e.push(n.i,t.i,r.i),qs(t),qs(t.next),t=i=r),t=t.next}while(t!==i);return Yi(t)}function Mp(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ip(o,a)){let c=tf(o,a);o=Yi(o,o.next),c=Yi(c,c.next),Ws(o,e,t,n,r,s,0),Ws(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function bp(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=jh(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(Rp(l))}r.sort(Sp);for(let s=0;s<r.length;s++)t=wp(r[s],t);return t}function Sp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function wp(i,e){let t=Tp(i,e);if(!t)return e;let n=tf(t,i);return Yi(n,n.next),Yi(t,t.next)}function Tp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Gr(i,t))return t;do{if(Gr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Qh(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);Xs(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Ap(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Ap(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function Ep(i,e,t,n){let r=i;do r.z===0&&(r.z=vc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Cp(r)}function Cp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function vc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Rp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qh(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function gs(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Qh(i,e,t,n,r,s,o,a)}function Ip(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Pp(i,e)&&(Xs(i,e)&&Xs(e,i)&&Lp(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||Gr(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gr(i,e){return i.x===e.x&&i.y===e.y}function ef(i,e,t,n){let r=Zo(Ft(i,e,t)),s=Zo(Ft(i,e,n)),o=Zo(Ft(t,n,i)),a=Zo(Ft(t,n,e));return!!(r!==s&&o!==a||r===0&&Yo(i,t,e)||s===0&&Yo(i,n,e)||o===0&&Yo(t,i,n)||a===0&&Yo(t,e,n))}function Yo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Zo(i){return i>0?1:i<0?-1:0}function Pp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ef(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xs(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function Lp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function tf(i,e){let t=_c(i.i,i.x,i.y),n=_c(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function eh(i,e,t,n){let r=_c(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _c(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var yc=class{static triangulate(e,t,n=2){return xp(e,t,n)}},Ar=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];th(e),nh(n,e);let o=e.length;t.forEach(th);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,nh(n,t[c]);let a=yc.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function th(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function nh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ys=class i extends zs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Zs=class i extends gt{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=st(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new z,f=new we,d=new z,_=new z,x=new z,p=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:p=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(_)}for(let M=0;M<=t;M++){let S=n+M*u*r,g=Math.sin(S),w=Math.cos(S);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*g,h.y=e[b].y,h.z=e[b].x*w,o.push(h.x,h.y,h.z),f.x=M/t,f.y=b/(e.length-1),a.push(f.x,f.y);let E=c[3*b+0]*g,I=c[3*b+1],v=c[3*b+0]*w;l.push(E,I,v)}}for(let M=0;M<t;M++)for(let S=0;S<e.length-1;S++){let g=S+M*e.length,w=g,b=g+e.length,E=g+e.length+1,I=g+1;s.push(w,b,I),s.push(E,I,b)}this.setIndex(s),this.setAttribute("position",new $e(o,3)),this.setAttribute("uv",new $e(a,2)),this.setAttribute("normal",new $e(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Js=class i extends zs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},an=class i extends gt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,d=[],_=[],x=[],p=[];for(let m=0;m<u;m++){let M=m*f-o;for(let S=0;S<l;S++){let g=S*h-s;_.push(g,-M,0),x.push(0,0,1),p.push(S/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){let S=M+l*m,g=M+l*(m+1),w=M+1+l*(m+1),b=M+1+l*m;d.push(S,g,b),d.push(g,w,b)}this.setIndex(d),this.setAttribute("position",new $e(_,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$s=class i extends gt{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/r,d=new z,_=new we;for(let x=0;x<=r;x++){for(let p=0;p<=n;p++){let m=s+p/n*o;d.x=h*Math.cos(m),d.y=h*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),_.x=(d.x/t+1)/2,_.y=(d.y/t+1)/2,u.push(_.x,_.y)}h+=f}for(let x=0;x<r;x++){let p=x*(n+1);for(let m=0;m<n;m++){let M=m+p,S=M,g=M+n+1,w=M+n+2,b=M+1;a.push(S,g,b),a.push(g,w,b)}}this.setIndex(a),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ks=class i extends gt{constructor(e=new Vr([new we(0,.5),new we(-.5,-.5),new we(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(s,3)),this.setAttribute("uv",new $e(o,2));function l(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,_=f.holes;Ar.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=_.length;p<m;p++){let M=_[p];Ar.isClockWise(M)===!0&&(_[p]=M.reverse())}let x=Ar.triangulateShape(d,_);for(let p=0,m=_.length;p<m;p++){let M=_[p];d=d.concat(M)}for(let p=0,m=d.length;p<m;p++){let M=d[p];r.push(M.x,M.y,0),s.push(0,0,1),o.push(M.x,M.y)}for(let p=0,m=x.length;p<m;p++){let M=x[p],S=M[0]+h,g=M[1]+h,w=M[2]+h;n.push(S,g,w),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Up(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function Up(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Qt=class i extends gt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new z,f=new z,d=[],_=[],x=[],p=[];for(let m=0;m<=n;m++){let M=[],S=m/n,g=0;m===0&&o===0?g=.5/t:m===n&&c===Math.PI&&(g=-.5/t);for(let w=0;w<=t;w++){let b=w/t;h.x=-e*Math.cos(r+b*s)*Math.sin(o+S*a),h.y=e*Math.cos(o+S*a),h.z=e*Math.sin(r+b*s)*Math.sin(o+S*a),_.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),p.push(b+g,1-S),M.push(l++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let S=u[m][M+1],g=u[m][M],w=u[m+1][M],b=u[m+1][M+1];(m!==0||o>0)&&d.push(S,g,b),(m!==n-1||c<Math.PI)&&d.push(g,w,b)}this.setIndex(d),this.setAttribute("position",new $e(_,3)),this.setAttribute("normal",new $e(x,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xn=class i extends gt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new z,h=new z,f=new z;for(let d=0;d<=n;d++)for(let _=0;_<=r;_++){let x=_/r*s,p=d/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(x),h.y=(e+t*Math.cos(p))*Math.sin(x),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(_/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let _=1;_<=r;_++){let x=(r+1)*d+_-1,p=(r+1)*(d-1)+_-1,m=(r+1)*(d-1)+_,M=(r+1)*d+_;o.push(x,p,M),o.push(p,m,M)}this.setIndex(o),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var dt=class extends Wn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Be(16777215),this.specular=new Be(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var qn=class extends Wn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=ro,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pa=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ma=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Zi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ga=class extends Zi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case pc:s=e,a=2*t-n;break;case mc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case pc:o=e,c=2*n-t;break;case mc:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(r-t),x=_*_,p=x*_,m=-f*p+2*f*x-f*_,M=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*_+1,S=(-1-d)*p+(1.5+d)*x+.5*_,g=d*p-d*x;for(let w=0;w!==a;++w)s[w]=m*o[u+w]+M*o[l+w]+S*o[c+w]+g*o[h+w];return s}},xa=class extends Zi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},va=class extends Zi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jo(t,this.TimeBufferType),this.values=Jo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jo(e.times,Array),values:Jo(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ga(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case ta:t=this.InterpolantFactoryMethodLinear;break;case $o:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return $o}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Np(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===$o,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let _=0;_!==n;++_){let x=t[h+_];if(x!==t[f+_]||x!==t[d+_]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=ta;var Ui=class extends gn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Ms;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}};_a.prototype.ValueTypeName="color";var ya=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}};ya.prototype.ValueTypeName="number";var Ma=class extends Zi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Zt.slerpFlat(s,0,o,l-a,o,l,c);return s}},js=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ma(this.times,this.values,this.getValueSize(),e)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends gn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Ms;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}};ba.prototype.ValueTypeName="vector";var Ko={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Sa=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],_=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nf=new Sa,Qs=class{constructor(e){this.manager=e!==void 0?e:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=new WeakMap,eo=class extends Qs{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ko.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=wr.get(o);h===void 0&&(h=[],wr.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=Ir("img");function c(){u(),t&&t(this);let h=wr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}wr.delete(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),Ko.remove(`image:${e}`);let f=wr.get(this)||[];for(let d=0;d<f.length;d++){let _=f[d];_.onError&&_.onError(h)}wr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ko.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Hr=class extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},to=class extends Hr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},uc=new Ze,ih=new z,rh=new z,wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zr,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(ih),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(uc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var sh=new Ze,ms=new z,hc=new z,Mc=class extends wa{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ms.setFromMatrixPosition(e.matrixWorld),n.position.copy(ms),hc.copy(n.position),hc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hc),n.updateMatrixWorld(),r.makeTranslation(-ms.x,-ms.y,-ms.z),sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh,n.coordinateSystem,n.reversedDepth)}},no=class extends Hr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Mc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ji=class extends Cs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bc=class extends wa{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Hr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new bc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var io=class extends gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ta=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Gc="\\[\\]\\.:\\/",Fp=new RegExp("["+Gc+"]","g"),Hc="[^"+Gc+"]",Bp="[^"+Gc.replace("\\.","")+"]",zp=/((?:WC+[\/:])*)/.source.replace("WC",Hc),Op=/(WCOD+)?/.source.replace("WCOD",Bp),kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),Vp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),Gp=new RegExp("^"+zp+Op+kp+Vp+"$"),Hp=["material","materials","bones","map"],Sc=class{constructor(e,t,n){let r=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fp,"")}static parseTrackName(e){let t=Gp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Hp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Sc;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);function Wc(i,e,t,n){let r=Wp(n);switch(t){case Dc:return i*e;case ka:return i*e/r.components*r.byteLength;case Va:return i*e/r.components*r.byteLength;case Nc:return i*e*2/r.components*r.byteLength;case Ga:return i*e*2/r.components*r.byteLength;case Uc:return i*e*3/r.components*r.byteLength;case xn:return i*e*4/r.components*r.byteLength;case Ha:return i*e*4/r.components*r.byteLength;case ao:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case co:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xa:case Ya:return Math.max(i,16)*Math.max(e,8)/4;case Wa:case qa:return Math.max(i,8)*Math.max(e,8)/2;case Za:case Ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hl:case fl:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gl:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wp(i){switch(i){case Yn:case Rc:return{byteLength:1,components:1};case Xr:case Ic:case qr:return{byteLength:2,components:1};case za:case Oa:return{byteLength:2,components:4};case Fi:case Ba:case Cn:return{byteLength:4,components:1};case Pc:case Lc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ef(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Jp(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<h.length;d++){let _=h[f],x=h[d];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){let x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var $p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nm=`#ifdef USE_AOMAP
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
#endif`,im=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rm=`#ifdef USE_BATCHING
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
#endif`,sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cm=`#ifdef USE_IRIDESCENCE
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
#endif`,um=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_m=`#define PI 3.141592653589793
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
} // validated`,ym=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mm=`vec3 transformedNormal = objectNormal;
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
#endif`,bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",Em=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bm=`#ifdef USE_GRADIENTMAP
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
}`,zm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vm=`uniform bool receiveShadow;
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
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ym=`PhysicalMaterial material;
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
#endif`,Zm=`struct PhysicalMaterial {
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
}`,Jm=`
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
#endif`,$m=`#if defined( RE_IndirectDiffuse )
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
#endif`,Km=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,_0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,B0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,O0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`#include <common>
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
}`,ng=`#if DEPTH_PACKING == 3200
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
}`,ig=`#define DISTANCE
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
}`,rg=`#define DISTANCE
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,hg=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,dg=`#define MATCAP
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
}`,pg=`#define MATCAP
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
}`,mg=`#define NORMAL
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
}`,gg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,_g=`#define STANDARD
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
}`,yg=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,bg=`#define TOON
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
}`,Sg=`uniform float size;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 color;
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
}`,Eg=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:$p,alphahash_pars_fragment:Kp,alphamap_fragment:jp,alphamap_pars_fragment:Qp,alphatest_fragment:em,alphatest_pars_fragment:tm,aomap_fragment:nm,aomap_pars_fragment:im,batching_pars_vertex:rm,batching_vertex:sm,begin_vertex:om,beginnormal_vertex:am,bsdfs:lm,iridescence_fragment:cm,bumpmap_pars_fragment:um,clipping_planes_fragment:hm,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:dm,clipping_planes_vertex:pm,color_fragment:mm,color_pars_fragment:gm,color_pars_vertex:xm,color_vertex:vm,common:_m,cube_uv_reflection_fragment:ym,defaultnormal_vertex:Mm,displacementmap_pars_vertex:bm,displacementmap_vertex:Sm,emissivemap_fragment:wm,emissivemap_pars_fragment:Tm,colorspace_fragment:Am,colorspace_pars_fragment:Em,envmap_fragment:Cm,envmap_common_pars_fragment:Rm,envmap_pars_fragment:Im,envmap_pars_vertex:Pm,envmap_physical_pars_fragment:Gm,envmap_vertex:Lm,fog_vertex:Dm,fog_pars_vertex:Um,fog_fragment:Nm,fog_pars_fragment:Fm,gradientmap_pars_fragment:Bm,lightmap_pars_fragment:zm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:km,lights_pars_begin:Vm,lights_toon_fragment:Hm,lights_toon_pars_fragment:Wm,lights_phong_fragment:Xm,lights_phong_pars_fragment:qm,lights_physical_fragment:Ym,lights_physical_pars_fragment:Zm,lights_fragment_begin:Jm,lights_fragment_maps:$m,lights_fragment_end:Km,logdepthbuf_fragment:jm,logdepthbuf_pars_fragment:Qm,logdepthbuf_pars_vertex:e0,logdepthbuf_vertex:t0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:r0,map_particle_pars_fragment:s0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:a0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:u0,morphtarget_pars_vertex:h0,morphtarget_vertex:f0,normal_fragment_begin:d0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:x0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:_0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:b0,opaque_fragment:S0,packing:w0,premultiplied_alpha_fragment:T0,project_vertex:A0,dithering_fragment:E0,dithering_pars_fragment:C0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:L0,shadowmap_vertex:D0,shadowmask_pars_fragment:U0,skinbase_vertex:N0,skinning_pars_vertex:F0,skinning_vertex:B0,skinnormal_vertex:z0,specularmap_fragment:O0,specularmap_pars_fragment:k0,tonemapping_fragment:V0,tonemapping_pars_fragment:G0,transmission_fragment:H0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:Y0,worldpos_vertex:Z0,background_vert:J0,background_frag:$0,backgroundCube_vert:K0,backgroundCube_frag:j0,cube_vert:Q0,cube_frag:eg,depth_vert:tg,depth_frag:ng,distanceRGBA_vert:ig,distanceRGBA_frag:rg,equirect_vert:sg,equirect_frag:og,linedashed_vert:ag,linedashed_frag:lg,meshbasic_vert:cg,meshbasic_frag:ug,meshlambert_vert:hg,meshlambert_frag:fg,meshmatcap_vert:dg,meshmatcap_frag:pg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:xg,meshphong_frag:vg,meshphysical_vert:_g,meshphysical_frag:yg,meshtoon_vert:Mg,meshtoon_frag:bg,points_vert:Sg,points_frag:wg,shadow_vert:Tg,shadow_frag:Ag,sprite_vert:Eg,sprite_frag:Cg},Ie={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ri={basic:{uniforms:sn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:sn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:sn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:sn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:sn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Be(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:sn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:sn([Ie.points,Ie.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:sn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:sn([Ie.common,Ie.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:sn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:sn([Ie.sprite,Ie.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:sn([Ie.common,Ie.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:sn([Ie.lights,Ie.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};ri.physical={uniforms:sn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var _l={r:0,b:0,g:0},Qi=new fn,Rg=new Ze;function Ig(i,e,t,n,r,s,o){let a=new Be(0),c=s===!0?0:1,l,u,h=null,f=0,d=null;function _(S){let g=S.isScene===!0?S.background:null;return g&&g.isTexture&&(g=(S.backgroundBlurriness>0?t:e).get(g)),g}function x(S){let g=!1,w=_(S);w===null?m(a,c):w&&w.isColor&&(m(w,1),g=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(S,g){let w=_(g);w&&(w.isCubeTexture||w.mapping===so)?(u===void 0&&(u=new je(new Li(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:ji(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Qi.copy(g.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(Qi)),u.material.toneMapped=mt.getTransfer(w.colorSpace)!==Tt,(h!==w||f!==w.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new je(new an(2,2),new rn({name:"BackgroundMaterial",uniforms:ji(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=mt.getTransfer(w.colorSpace)!==Tt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,f=w.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function m(S,g){S.getRGB(_l,kc(i)),n.buffers.color.setClear(_l.r,_l.g,_l.b,g,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,g=1){a.set(S),c=g,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,m(a,c)},render:x,addToRenderList:p,dispose:M}}function Pg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(y,A,L,U,P){let N=!1,C=h(U,L,A);s!==C&&(s=C,l(s.object)),N=d(y,U,L,P),N&&_(y,U,L,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,g(y,A,L,U),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,A,L){let U=L.wireframe===!0,P=n[y.id];P===void 0&&(P={},n[y.id]=P);let N=P[A.id];N===void 0&&(N={},P[A.id]=N);let C=N[U];return C===void 0&&(C=f(c()),N[U]=C),C}function f(y){let A=[],L=[],U=[];for(let P=0;P<t;P++)A[P]=0,L[P]=0,U[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:U,object:y,attributes:{},index:null}}function d(y,A,L,U){let P=s.attributes,N=A.attributes,C=0,k=L.getAttributes();for(let D in k)if(k[D].location>=0){let Z=P[D],ne=N[D];if(ne===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),Z===void 0||Z.attribute!==ne||ne&&Z.data!==ne.data)return!0;C++}return s.attributesNum!==C||s.index!==U}function _(y,A,L,U){let P={},N=A.attributes,C=0,k=L.getAttributes();for(let D in k)if(k[D].location>=0){let Z=N[D];Z===void 0&&(D==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),D==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor));let ne={};ne.attribute=Z,Z&&Z.data&&(ne.data=Z.data),P[D]=ne,C++}s.attributes=P,s.attributesNum=C,s.index=U}function x(){let y=s.newAttributes;for(let A=0,L=y.length;A<L;A++)y[A]=0}function p(y){m(y,0)}function m(y,A){let L=s.newAttributes,U=s.enabledAttributes,P=s.attributeDivisors;L[y]=1,U[y]===0&&(i.enableVertexAttribArray(y),U[y]=1),P[y]!==A&&(i.vertexAttribDivisor(y,A),P[y]=A)}function M(){let y=s.newAttributes,A=s.enabledAttributes;for(let L=0,U=A.length;L<U;L++)A[L]!==y[L]&&(i.disableVertexAttribArray(L),A[L]=0)}function S(y,A,L,U,P,N,C){C===!0?i.vertexAttribIPointer(y,A,L,P,N):i.vertexAttribPointer(y,A,L,U,P,N)}function g(y,A,L,U){x();let P=U.attributes,N=L.getAttributes(),C=A.defaultAttributeValues;for(let k in N){let D=N[k];if(D.location>=0){let G=P[k];if(G===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(G=y.instanceColor)),G!==void 0){let Z=G.normalized,ne=G.itemSize,ge=e.get(G);if(ge===void 0)continue;let ve=ge.buffer,Oe=ge.type,be=ge.bytesPerElement,J=Oe===i.INT||Oe===i.UNSIGNED_INT||G.gpuType===Ba;if(G.isInterleavedBufferAttribute){let re=G.data,ie=re.stride,ye=G.offset;if(re.isInstancedInterleavedBuffer){for(let ue=0;ue<D.locationSize;ue++)m(D.location+ue,re.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ue=0;ue<D.locationSize;ue++)p(D.location+ue);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let ue=0;ue<D.locationSize;ue++)S(D.location+ue,ne/D.locationSize,Oe,Z,ie*be,(ye+ne/D.locationSize*ue)*be,J)}else{if(G.isInstancedBufferAttribute){for(let re=0;re<D.locationSize;re++)m(D.location+re,G.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let re=0;re<D.locationSize;re++)p(D.location+re);i.bindBuffer(i.ARRAY_BUFFER,ve);for(let re=0;re<D.locationSize;re++)S(D.location+re,ne/D.locationSize,Oe,Z,ne*be,ne/D.locationSize*re*be,J)}}else if(C!==void 0){let Z=C[k];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(D.location,Z);break;case 3:i.vertexAttrib3fv(D.location,Z);break;case 4:i.vertexAttrib4fv(D.location,Z);break;default:i.vertexAttrib1fv(D.location,Z)}}}}M()}function w(){I();for(let y in n){let A=n[y];for(let L in A){let U=A[L];for(let P in U)u(U[P].object),delete U[P];delete A[L]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;let A=n[y.id];for(let L in A){let U=A[L];for(let P in U)u(U[P].object),delete U[P];delete A[L]}delete n[y.id]}function E(y){for(let A in n){let L=n[A];if(L[y.id]===void 0)continue;let U=L[y.id];for(let P in U)u(U[P].object),delete U[P];delete L[y.id]}}function I(){v(),o=!0,s!==r&&(s=r,l(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function Lg(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let _=0;_<h;_++)d+=u[_];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)o(l[_],u[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let _=0;for(let x=0;x<h;x++)_+=u[x]*f[x];t.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Dg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==xn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let I=E===qr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Yn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Cn&&!I)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=_>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:g,vertexTextures:w,maxSamples:b}}function Ug(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Kn,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let _=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!r||_===null||_.length===0||s&&!p)s?u(null):l();else{let M=s?0:n,S=M*4,g=m.clippingState||null;c.value=g,g=u(_,f,S,d);for(let w=0;w!==S;++w)g[w]=t[w];m.clippingState=g,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,_){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=c.value,_!==!0||p===null){let m=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,g=d;S!==x;++S,g+=4)o.copy(h[S]).applyMatrix4(M,a),o.normal.toArray(p,g),p[g+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Ng(i){let e=new WeakMap;function t(o,a){return a===Ua?o.mapping=$i:a===Na&&(o.mapping=Ki),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ua||a===Na)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new aa(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var $r=4,rf=[.125,.215,.35,.446,.526,.582],nr=20,Xc=new Ji,sf=new Be,qc=null,Yc=0,Zc=0,Jc=!1,tr=(1+Math.sqrt(5))/2,Jr=1/tr,of=[new z(-tr,Jr,0),new z(tr,Jr,0),new z(-Jr,0,tr),new z(Jr,0,tr),new z(0,tr,-Jr),new z(0,tr,Jr),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Fg=new z,bl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Fg}=s;qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qc,Yc,Zc),this._renderer.xr.enabled=Jc,e.scissorTest=!1,yl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===$i||e.mapping===Ki?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qc=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),Zc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vn,minFilter:Vn,generateMipmaps:!1,type:qr,format:xn,colorSpace:qi,depthBuffer:!1},r=af(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bg(s)),this._blurMaterial=zg(s,e,t)}return r}_compileMaterial(e){let t=new je(this._lodPlanes[0],e);this._renderer.compile(t,Xc)}_sceneToCubeUV(e,t,n,r,s){let c=new $t(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(sf),h.toneMapping=vi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let x=new At({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),p=new je(new Li,x),m=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,m=!0):(x.color.copy(sf),m=!0);for(let S=0;S<6;S++){let g=S%3;g===0?(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[S],s.y,s.z)):g===1?(c.up.set(0,0,l[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[S],s.z)):(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[S]));let w=this._cubeSize;yl(r,g*w,S>2?w:0,w,w),h.setRenderTarget(r),m&&h.render(p,c),h.render(e,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===$i||e.mapping===Ki;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new je(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;yl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Xc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=of[(r-s-1)%of.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new je(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*nr-1),x=s/_,p=isFinite(s)?1+Math.floor(u*x):nr;p>nr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${nr}`);let m=[],M=0;for(let E=0;E<nr;++E){let I=E/x,v=Math.exp(-I*I/2);m.push(v),E===0?M+=v:E<p&&(M+=2*v)}for(let E=0;E<m.length;E++)m[E]=m[E]/M;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=_,f.mipInt.value=S-n;let g=this._sizeLods[r],w=3*g*(r>S-$r?r-S+$r:0),b=4*(this._cubeSize-g);yl(t,w,b,3*g,2*g),c.setRenderTarget(t),c.render(h,Xc)}};function Bg(i){let e=[],t=[],n=[],r=i,s=i-$r+1+rf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-$r?c=rf[o-i+$r-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,_=6,x=3,p=2,m=1,M=new Float32Array(x*_*d),S=new Float32Array(p*_*d),g=new Float32Array(m*_*d);for(let b=0;b<d;b++){let E=b%3*2/3-1,I=b>2?0:-1,v=[E,I,0,E+2/3,I,0,E+2/3,I+1,0,E,I,0,E+2/3,I+1,0,E,I+1,0];M.set(v,x*_*b),S.set(f,p*_*b);let y=[b,b,b,b,b,b];g.set(y,m*_*b)}let w=new gt;w.setAttribute("position",new bt(M,x)),w.setAttribute("uv",new bt(S,p)),w.setAttribute("faceIndex",new bt(g,m)),e.push(w),r>$r&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function af(i,e,t){let n=new Tn(i,e,t);return n.texture.mapping=so,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function zg(i,e,t){let n=new Float32Array(nr),r=new z(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:su(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function lf(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function cf(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function su(){return`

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
	`}function Og(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ua||c===Na,u=c===$i||c===Ki;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new bl(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new bl(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function kg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Pr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Vg(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,_=h.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let S=0,g=M.length;S<g;S+=3){let w=M[S+0],b=M[S+1],E=M[S+2];f.push(w,b,b,E,E,w)}}else if(_!==void 0){let M=_.array;x=_.version;for(let S=0,g=M.length/3-1;S<g;S+=3){let w=S+0,b=S+1,E=S+2;f.push(w,b,b,E,E,w)}}else return;let p=new(Oc(f)?Es:As)(f,1);p.version=x;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Gg(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,_){_!==0&&(i.drawElementsInstanced(n,d,s,f*o,_),t.update(d,n,_))}function u(f,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,_);let p=0;for(let m=0;m<_;m++)p+=d[m];t.update(p,n,1)}function h(f,d,_,x){if(_===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,_);let m=0;for(let M=0;M<_;M++)m+=d[M]*x[M];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Hg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Wg(i,e,t){let n=new WeakMap,r=new lt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let v=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;d===!0&&(S=1),_===!0&&(S=2),x===!0&&(S=3);let g=a.attributes.position.count*S,w=1;g>e.maxTextureSize&&(w=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let b=new Float32Array(g*w*4*h),E=new ws(b,g,w,h);E.type=Cn,E.needsUpdate=!0;let I=S*4;for(let y=0;y<h;y++){let A=p[y],L=m[y],U=M[y],P=g*w*4*y;for(let N=0;N<A.count;N++){let C=N*I;d===!0&&(r.fromBufferAttribute(A,N),b[P+C+0]=r.x,b[P+C+1]=r.y,b[P+C+2]=r.z,b[P+C+3]=0),_===!0&&(r.fromBufferAttribute(L,N),b[P+C+4]=r.x,b[P+C+5]=r.y,b[P+C+6]=r.z,b[P+C+7]=0),x===!0&&(r.fromBufferAttribute(U,N),b[P+C+8]=r.x,b[P+C+9]=r.y,b[P+C+10]=r.z,b[P+C+11]=U.itemSize===4?r.w:1)}}f={count:h,texture:E,size:new we(g,w)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let _=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Xg(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Cf=new Kt,uf=new Fs(1,1),Rf=new ws,If=new sa,Pf=new Rs,hf=[],ff=[],df=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=hf[r];if(s===void 0&&(s=new Float32Array(r),hf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wl(i,e){let t=ff[e];t===void 0&&(t=new Int32Array(e),ff[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function $g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;mf.set(n),i.uniformMatrix2fv(this.addr,!1,mf),Gt(t,n)}}function Kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;pf.set(n),i.uniformMatrix3fv(this.addr,!1,pf),Gt(t,n)}}function jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;df.set(n),i.uniformMatrix4fv(this.addr,!1,df),Gt(t,n)}}function Qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function ax(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(uf.compareFunction=Fc,s=uf):s=Cf,t.setTexture2D(e||s,r)}function lx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||If,r)}function cx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Pf,r)}function ux(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Rf,r)}function hx(i){switch(i){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return Jg;case 35674:return $g;case 35675:return Kg;case 35676:return jg;case 5124:case 35670:return Qg;case 35667:case 35671:return ex;case 35668:case 35672:return tx;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return rx;case 36295:return sx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return ux}}function fx(i,e){i.uniform1fv(this.addr,e)}function dx(i,e){let t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function px(i,e){let t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function mx(i,e){let t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function gx(i,e){let t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xx(i,e){let t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vx(i,e){let t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _x(i,e){i.uniform1iv(this.addr,e)}function yx(i,e){i.uniform2iv(this.addr,e)}function Mx(i,e){i.uniform3iv(this.addr,e)}function bx(i,e){i.uniform4iv(this.addr,e)}function Sx(i,e){i.uniform1uiv(this.addr,e)}function wx(i,e){i.uniform2uiv(this.addr,e)}function Tx(i,e){i.uniform3uiv(this.addr,e)}function Ax(i,e){i.uniform4uiv(this.addr,e)}function Ex(i,e,t){let n=this.cache,r=e.length,s=wl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Cf,s[o])}function Cx(i,e,t){let n=this.cache,r=e.length,s=wl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||If,s[o])}function Rx(i,e,t){let n=this.cache,r=e.length,s=wl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Pf,s[o])}function Ix(i,e,t){let n=this.cache,r=e.length,s=wl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Rf,s[o])}function Px(i){switch(i){case 5126:return fx;case 35664:return dx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return xx;case 35676:return vx;case 5124:case 35670:return _x;case 35667:case 35671:return yx;case 35668:case 35672:return Mx;case 35669:case 35673:return bx;case 5125:return Sx;case 36294:return wx;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Ix}}var Kc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hx(t.type)}},jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Px(t.type)}},Qc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},$c=/(\w+)(\])?(\[|\.)?/g;function gf(i,e){i.seq.push(e),i.map[e.id]=e}function Lx(i,e,t){let n=i.name,r=n.length;for($c.lastIndex=0;;){let s=$c.exec(n),o=$c.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){gf(t,l===void 0?new Kc(a,i,e):new jc(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Qc(a),gf(t,h)),t=h}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Lx(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function xf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Dx=37297,Ux=0;function Nx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vf=new Ke;function Fx(i){mt._getMatrix(vf,mt.workingColorSpace,i);let e=`mat3( ${vf.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case bs:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _f(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Nx(i.getShaderSource(e),a)}else return s}function Bx(i,e){let t=Fx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zx(i,e){let t;switch(e){case Ch:t="Linear";break;case Rh:t="Reinhard";break;case Ih:t="Cineon";break;case Ph:t="ACESFilmic";break;case Dh:t="AgX";break;case Uh:t="Neutral";break;case Lh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ml=new z;function Ox(){mt.getLuminanceCoefficients(Ml);let i=Ml.x.toFixed(4),e=Ml.y.toFixed(4),t=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function Vx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ho(i){return i!==""}function yf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(i){return i.replace(Hx,Xx)}var Wx=new Map;function Xx(i,e){let t=nt[e];if(t===void 0){let n=Wx.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return eu(t)}var qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(i){return i.replace(qx,Yx)}function Yx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Zx(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Tc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Aa?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ti&&(e="SHADOWMAP_TYPE_VSM"),e}function Jx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case $i:case Ki:e="ENVMAP_TYPE_CUBE";break;case so:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $x(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ki:e="ENVMAP_MODE_REFRACTION";break}return e}function Kx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ro:e="ENVMAP_BLENDING_MULTIPLY";break;case Ah:e="ENVMAP_BLENDING_MIX";break;case Eh:e="ENVMAP_BLENDING_ADD";break}return e}function jx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Qx(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Zx(t),l=Jx(t),u=$x(t),h=Kx(t),f=jx(t),d=kx(t),_=Vx(s),x=r.createProgram(),p,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ho).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ho).join(`
`),m.length>0&&(m+=`
`)):(p=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),m=[Sf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?nt.tonemapping_pars_fragment:"",t.toneMapping!==vi?zx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Bx("linearToOutputTexel",t.outputColorSpace),Ox(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),o=eu(o),o=yf(o,t),o=Mf(o,t),a=eu(a),a=yf(a,t),a=Mf(a,t),o=bf(o),a=bf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=M+p+o,g=M+m+a,w=xf(r,r.VERTEX_SHADER,S),b=xf(r,r.FRAGMENT_SHADER,g);r.attachShader(x,w),r.attachShader(x,b),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(A){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",U=r.getShaderInfoLog(w)||"",P=r.getShaderInfoLog(b)||"",N=L.trim(),C=U.trim(),k=P.trim(),D=!0,G=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,w,b);else{let Z=_f(r,w,"vertex"),ne=_f(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+Z+`
`+ne)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(C===""||k==="")&&(G=!1);G&&(A.diagnostics={runnable:D,programLog:N,vertexShader:{log:C,prefix:p},fragmentShader:{log:k,prefix:m}})}r.deleteShader(w),r.deleteShader(b),I=new Kr(r,x),v=Gx(r,x)}let I;this.getUniforms=function(){return I===void 0&&E(this),I};let v;this.getAttributes=function(){return v===void 0&&E(this),v};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,Dx)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ux++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}var ev=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nu(e),t.set(e,n)),n}},nu=class{constructor(e){this.id=ev++,this.code=e,this.usedTimes=0}};function tv(i,e,t,n,r,s,o){let a=new Ts,c=new tu,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,A,L,U){let P=L.fog,N=U.geometry,C=v.isMeshStandardMaterial?L.environment:null,k=(v.isMeshStandardMaterial?t:e).get(v.envMap||C),D=k&&k.mapping===so?k.image.height:null,G=_[v.type];v.precision!==null&&(d=r.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let Z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ne=Z!==void 0?Z.length:0,ge=0;N.morphAttributes.position!==void 0&&(ge=1),N.morphAttributes.normal!==void 0&&(ge=2),N.morphAttributes.color!==void 0&&(ge=3);let ve,Oe,be,J;if(G){let Ue=ri[G];ve=Ue.vertexShader,Oe=Ue.fragmentShader}else ve=v.vertexShader,Oe=v.fragmentShader,c.update(v),be=c.getVertexShaderID(v),J=c.getFragmentShaderID(v);let re=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),ye=U.isInstancedMesh===!0,ue=U.isBatchedMesh===!0,ae=!!v.map,Ge=!!v.matcap,B=!!k,it=!!v.aoMap,ze=!!v.lightMap,Se=!!v.bumpMap,Me=!!v.normalMap,Je=!!v.displacementMap,me=!!v.emissiveMap,Pe=!!v.metalnessMap,tt=!!v.roughnessMap,We=v.anisotropy>0,F=v.clearcoat>0,T=v.dispersion>0,H=v.iridescence>0,Y=v.sheen>0,se=v.transmission>0,K=We&&!!v.anisotropyMap,Ne=F&&!!v.clearcoatMap,he=F&&!!v.clearcoatNormalMap,Ee=F&&!!v.clearcoatRoughnessMap,Fe=H&&!!v.iridescenceMap,fe=H&&!!v.iridescenceThicknessMap,V=Y&&!!v.sheenColorMap,ee=Y&&!!v.sheenRoughnessMap,le=!!v.specularMap,oe=!!v.specularColorMap,Ae=!!v.specularIntensityMap,O=se&&!!v.transmissionMap,te=se&&!!v.thicknessMap,de=!!v.gradientMap,_e=!!v.alphaMap,ce=v.alphaTest>0,Q=!!v.alphaHash,Le=!!v.extensions,qe=vi;v.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(qe=i.toneMapping);let ct={shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:ve,fragmentShader:Oe,defines:v.defines,customVertexShaderID:be,customFragmentShaderID:J,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:ue,batchingColor:ue&&U._colorsTexture!==null,instancing:ye,instancingColor:ye&&U.instanceColor!==null,instancingMorph:ye&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:qi,alphaToCoverage:!!v.alphaToCoverage,map:ae,matcap:Ge,envMap:B,envMapMode:B&&k.mapping,envMapCubeUVHeight:D,aoMap:it,lightMap:ze,bumpMap:Se,normalMap:Me,displacementMap:f&&Je,emissiveMap:me,normalMapObjectSpace:Me&&v.normalMapType===Oh,normalMapTangentSpace:Me&&v.normalMapType===vl,metalnessMap:Pe,roughnessMap:tt,anisotropy:We,anisotropyMap:K,clearcoat:F,clearcoatMap:Ne,clearcoatNormalMap:he,clearcoatRoughnessMap:Ee,dispersion:T,iridescence:H,iridescenceMap:Fe,iridescenceThicknessMap:fe,sheen:Y,sheenColorMap:V,sheenRoughnessMap:ee,specularMap:le,specularColorMap:oe,specularIntensityMap:Ae,transmission:se,transmissionMap:O,thicknessMap:te,gradientMap:de,opaque:v.transparent===!1&&v.blending===Wi&&v.alphaToCoverage===!1,alphaMap:_e,alphaTest:ce,alphaHash:Q,combine:v.combine,mapUv:ae&&x(v.map.channel),aoMapUv:it&&x(v.aoMap.channel),lightMapUv:ze&&x(v.lightMap.channel),bumpMapUv:Se&&x(v.bumpMap.channel),normalMapUv:Me&&x(v.normalMap.channel),displacementMapUv:Je&&x(v.displacementMap.channel),emissiveMapUv:me&&x(v.emissiveMap.channel),metalnessMapUv:Pe&&x(v.metalnessMap.channel),roughnessMapUv:tt&&x(v.roughnessMap.channel),anisotropyMapUv:K&&x(v.anisotropyMap.channel),clearcoatMapUv:Ne&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Fe&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:V&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&x(v.sheenRoughnessMap.channel),specularMapUv:le&&x(v.specularMap.channel),specularColorMapUv:oe&&x(v.specularColorMap.channel),specularIntensityMapUv:Ae&&x(v.specularIntensityMap.channel),transmissionMapUv:O&&x(v.transmissionMap.channel),thicknessMapUv:te&&x(v.thicknessMap.channel),alphaMapUv:_e&&x(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Me||We),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(ae||_e),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ie,skinning:U.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:ge,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:ae&&v.map.isVideoTexture===!0&&mt.getTransfer(v.map.colorSpace)===Tt,decodeVideoTextureEmissive:me&&v.emissiveMap.isVideoTexture===!0&&mt.getTransfer(v.emissiveMap.colorSpace)===Tt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===pt,flipSided:v.side===en,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Le&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&v.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ct.vertexUv1s=l.has(1),ct.vertexUv2s=l.has(2),ct.vertexUv3s=l.has(3),l.clear(),ct}function m(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)y.push(A),y.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(M(y,v),S(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function M(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function S(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function g(v){let y=_[v.type],A;if(y){let L=ri[y];A=$h.clone(L.uniforms)}else A=v.uniforms;return A}function w(v,y){let A;for(let L=0,U=u.length;L<U;L++){let P=u[L];if(P.cacheKey===y){A=P,++A.usedTimes;break}}return A===void 0&&(A=new Qx(i,y,v,s),u.push(A)),A}function b(v){if(--v.usedTimes===0){let y=u.indexOf(v);u[y]=u[u.length-1],u.pop(),v.destroy()}}function E(v){c.remove(v)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:g,acquireProgram:w,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:I}}function nv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function iv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function wf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,_,x,p){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:_,renderOrder:h.renderOrder,z:x,group:p},i[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=_,m.renderOrder=h.renderOrder,m.z=x,m.group=p),e++,m}function a(h,f,d,_,x,p){let m=o(h,f,d,_,x,p);d.transmission>0?n.push(m):d.transparent===!0?r.push(m):t.push(m)}function c(h,f,d,_,x,p){let m=o(h,f,d,_,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function l(h,f){t.length>1&&t.sort(h||iv),n.length>1&&n.sort(f||wf),r.length>1&&r.sort(f||wf)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function rv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Tf,i.set(n,[o])):r>=s.length?(o=new Tf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new z,color:new Be};break;case"SpotLight":t={position:new z,direction:new z,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function ov(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var av=0;function lv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cv(i){let e=new sv,t=ov(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let r=new z,s=new Ze,o=new Ze;function a(l){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,_=0,x=0,p=0,m=0,M=0,S=0,g=0,w=0,b=0,E=0;l.sort(lv);for(let v=0,y=l.length;v<y;v++){let A=l[v],L=A.color,U=A.intensity,P=A.distance,N=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=L.r*U,h+=L.g*U,f+=L.b*U;else if(A.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(A.sh.coefficients[C],U);E++}else if(A.isDirectionalLight){let C=e.get(A);if(C.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let k=A.shadow,D=t.get(A);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,n.directionalShadow[d]=D,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=A.shadow.matrix,M++}n.directional[d]=C,d++}else if(A.isSpotLight){let C=e.get(A);C.position.setFromMatrixPosition(A.matrixWorld),C.color.copy(L).multiplyScalar(U),C.distance=P,C.coneCos=Math.cos(A.angle),C.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),C.decay=A.decay,n.spot[x]=C;let k=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,k.updateMatrices(A),A.castShadow&&b++),n.spotLightMatrix[x]=k.matrix,A.castShadow){let D=t.get(A);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,n.spotShadow[x]=D,n.spotShadowMap[x]=N,g++}x++}else if(A.isRectAreaLight){let C=e.get(A);C.color.copy(L).multiplyScalar(U),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),n.rectArea[p]=C,p++}else if(A.isPointLight){let C=e.get(A);if(C.color.copy(A.color).multiplyScalar(A.intensity),C.distance=A.distance,C.decay=A.decay,A.castShadow){let k=A.shadow,D=t.get(A);D.shadowIntensity=k.intensity,D.shadowBias=k.bias,D.shadowNormalBias=k.normalBias,D.shadowRadius=k.radius,D.shadowMapSize=k.mapSize,D.shadowCameraNear=k.camera.near,D.shadowCameraFar=k.camera.far,n.pointShadow[_]=D,n.pointShadowMap[_]=N,n.pointShadowMatrix[_]=A.shadow.matrix,S++}n.point[_]=C,_++}else if(A.isHemisphereLight){let C=e.get(A);C.skyColor.copy(A.color).multiplyScalar(U),C.groundColor.copy(A.groundColor).multiplyScalar(U),n.hemi[m]=C,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==_||I.spotLength!==x||I.rectAreaLength!==p||I.hemiLength!==m||I.numDirectionalShadows!==M||I.numPointShadows!==S||I.numSpotShadows!==g||I.numSpotMaps!==w||I.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=_,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=g+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,I.directionalLength=d,I.pointLength=_,I.spotLength=x,I.rectAreaLength=p,I.hemiLength=m,I.numDirectionalShadows=M,I.numPointShadows=S,I.numSpotShadows=g,I.numSpotMaps=w,I.numLightProbes=E,n.version=av++)}function c(l,u){let h=0,f=0,d=0,_=0,x=0,p=u.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){let S=l[m];if(S.isDirectionalLight){let g=n.directional[h];g.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(p),h++}else if(S.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(p),g.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(p),d++}else if(S.isRectAreaLight){let g=n.rectArea[_];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(p),o.identity(),s.copy(S.matrixWorld),s.premultiply(p),o.extractRotation(s),g.halfWidth.set(S.width*.5,0,0),g.halfHeight.set(0,S.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let g=n.point[f];g.position.setFromMatrixPosition(S.matrixWorld),g.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let g=n.hemi[x];g.direction.setFromMatrixPosition(S.matrixWorld),g.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Af(i){let e=new cv(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function uv(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Af(i),e.set(r,[a])):s>=o.length?(a=new Af(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`;function dv(i,e,t){let n=new zr,r=new we,s=new we,o=new lt,a=new pa({depthPacking:zh}),c=new ma,l={},u=t.maxTextureSize,h={[pi]:en,[en]:pi,[pt]:pt},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:hv,fragmentShader:fv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new gt;_.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new je(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tc;let m=this.type;this.render=function(b,E,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let v=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),L=i.state;L.setBlending(xi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=m!==ti&&this.type===ti,P=m===ti&&this.type!==ti;for(let N=0,C=b.length;N<C;N++){let k=b[N],D=k.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let G=D.getFrameExtents();if(r.multiply(G),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,D.mapSize.y=s.y)),D.map===null||U===!0||P===!0){let ne=this.type!==ti?{minFilter:hn,magFilter:hn}:{};D.map!==null&&D.map.dispose(),D.map=new Tn(r.x,r.y,ne),D.map.texture.name=k.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();let Z=D.getViewportCount();for(let ne=0;ne<Z;ne++){let ge=D.getViewport(ne);o.set(s.x*ge.x,s.y*ge.y,s.x*ge.z,s.y*ge.w),L.viewport(o),D.updateMatrices(k,ne),n=D.getFrustum(),g(E,I,D.camera,k,this.type)}D.isPointLightShadow!==!0&&this.type===ti&&M(D,I),D.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(v,y,A)};function M(b,E){let I=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Tn(r.x,r.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,I,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,I,d,x,null)}function S(b,E,I,v){let y=null,A=I.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)y=A;else if(y=I.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let L=y.uuid,U=E.uuid,P=l[L];P===void 0&&(P={},l[L]=P);let N=P[U];N===void 0&&(N=y.clone(),P[U]=N,E.addEventListener("dispose",w)),y=N}if(y.visible=E.visible,y.wireframe=E.wireframe,v===ti?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:h[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let L=i.properties.get(y);L.light=I}return y}function g(b,E,I,v,y){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===ti)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,b.matrixWorld);let U=e.update(b),P=b.material;if(Array.isArray(P)){let N=U.groups;for(let C=0,k=N.length;C<k;C++){let D=N[C],G=P[D.materialIndex];if(G&&G.visible){let Z=S(b,G,v,y);b.onBeforeShadow(i,b,E,I,U,Z,D),i.renderBufferDirect(I,null,U,Z,b,D),b.onAfterShadow(i,b,E,I,U,Z,D)}}}else if(P.visible){let N=S(b,P,v,y);b.onBeforeShadow(i,b,E,I,U,N,null),i.renderBufferDirect(I,null,U,N,b,null),b.onAfterShadow(i,b,E,I,U,N,null)}}let L=b.children;for(let U=0,P=L.length;U<P;U++)g(L[U],E,I,v,y)}function w(b){b.target.removeEventListener("dispose",w);for(let I in l){let v=l[I],y=b.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}var pv={[Ea]:Ca,[Ra]:La,[Ia]:Da,[Xi]:Pa,[Ca]:Ea,[La]:Ra,[Da]:Ia,[Pa]:Xi};function mv(i,e){function t(){let O=!1,te=new lt,de=null,_e=new lt(0,0,0,0);return{setMask:function(ce){de!==ce&&!O&&(i.colorMask(ce,ce,ce,ce),de=ce)},setLocked:function(ce){O=ce},setClear:function(ce,Q,Le,qe,ct){ct===!0&&(ce*=qe,Q*=qe,Le*=qe),te.set(ce,Q,Le,qe),_e.equals(te)===!1&&(i.clearColor(ce,Q,Le,qe),_e.copy(te))},reset:function(){O=!1,de=null,_e.set(-1,0,0,0)}}}function n(){let O=!1,te=!1,de=null,_e=null,ce=null;return{setReversed:function(Q){if(te!==Q){let Le=e.get("EXT_clip_control");Q?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),te=Q;let qe=ce;ce=null,this.setClear(qe)}},getReversed:function(){return te},setTest:function(Q){Q?re(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(Q){de!==Q&&!O&&(i.depthMask(Q),de=Q)},setFunc:function(Q){if(te&&(Q=pv[Q]),_e!==Q){switch(Q){case Ea:i.depthFunc(i.NEVER);break;case Ca:i.depthFunc(i.ALWAYS);break;case Ra:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case Ia:i.depthFunc(i.EQUAL);break;case Pa:i.depthFunc(i.GEQUAL);break;case La:i.depthFunc(i.GREATER);break;case Da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=Q}},setLocked:function(Q){O=Q},setClear:function(Q){ce!==Q&&(te&&(Q=1-Q),i.clearDepth(Q),ce=Q)},reset:function(){O=!1,de=null,_e=null,ce=null,te=!1}}}function r(){let O=!1,te=null,de=null,_e=null,ce=null,Q=null,Le=null,qe=null,ct=null;return{setTest:function(Ue){O||(Ue?re(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(Ue){te!==Ue&&!O&&(i.stencilMask(Ue),te=Ue)},setFunc:function(Ue,Wt,ht){(de!==Ue||_e!==Wt||ce!==ht)&&(i.stencilFunc(Ue,Wt,ht),de=Ue,_e=Wt,ce=ht)},setOp:function(Ue,Wt,ht){(Q!==Ue||Le!==Wt||qe!==ht)&&(i.stencilOp(Ue,Wt,ht),Q=Ue,Le=Wt,qe=ht)},setLocked:function(Ue){O=Ue},setClear:function(Ue){ct!==Ue&&(i.clearStencil(Ue),ct=Ue)},reset:function(){O=!1,te=null,de=null,_e=null,ce=null,Q=null,Le=null,qe=null,ct=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],_=null,x=!1,p=null,m=null,M=null,S=null,g=null,w=null,b=null,E=new Be(0,0,0),I=0,v=!1,y=null,A=null,L=null,U=null,P=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,k=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(D)[1]),C=k>=1):D.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),C=k>=2);let G=null,Z={},ne=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),ve=new lt().fromArray(ne),Oe=new lt().fromArray(ge);function be(O,te,de,_e){let ce=new Uint8Array(4),Q=i.createTexture();i.bindTexture(O,Q),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<de;Le++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(te+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return Q}let J={};J[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(Xi),Se(!1),Me(wc),re(i.CULL_FACE),it(xi);function re(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function ie(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function ye(O,te){return h[O]!==te?(i.bindFramebuffer(O,te),h[O]=te,O===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=te),O===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=te),!0):!1}function ue(O,te){let de=d,_e=!1;if(O){de=f.get(te),de===void 0&&(de=[],f.set(te,de));let ce=O.textures;if(de.length!==ce.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Le=ce.length;Q<Le;Q++)de[Q]=i.COLOR_ATTACHMENT0+Q;de.length=ce.length,_e=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,_e=!0);_e&&i.drawBuffers(de)}function ae(O){return _!==O?(i.useProgram(O),_=O,!0):!1}let Ge={[Pi]:i.FUNC_ADD,[ch]:i.FUNC_SUBTRACT,[uh]:i.FUNC_REVERSE_SUBTRACT};Ge[hh]=i.MIN,Ge[fh]=i.MAX;let B={[dh]:i.ZERO,[ph]:i.ONE,[mh]:i.SRC_COLOR,[jo]:i.SRC_ALPHA,[Mh]:i.SRC_ALPHA_SATURATE,[_h]:i.DST_COLOR,[xh]:i.DST_ALPHA,[gh]:i.ONE_MINUS_SRC_COLOR,[Qo]:i.ONE_MINUS_SRC_ALPHA,[yh]:i.ONE_MINUS_DST_COLOR,[vh]:i.ONE_MINUS_DST_ALPHA,[bh]:i.CONSTANT_COLOR,[Sh]:i.ONE_MINUS_CONSTANT_COLOR,[wh]:i.CONSTANT_ALPHA,[Th]:i.ONE_MINUS_CONSTANT_ALPHA};function it(O,te,de,_e,ce,Q,Le,qe,ct,Ue){if(O===xi){x===!0&&(ie(i.BLEND),x=!1);return}if(x===!1&&(re(i.BLEND),x=!0),O!==lh){if(O!==p||Ue!==v){if((m!==Pi||g!==Pi)&&(i.blendEquation(i.FUNC_ADD),m=Pi,g=Pi),Ue)switch(O){case Wi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ni:i.blendFunc(i.ONE,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Wi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ni:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ac:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ec:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}M=null,S=null,w=null,b=null,E.set(0,0,0),I=0,p=O,v=Ue}return}ce=ce||te,Q=Q||de,Le=Le||_e,(te!==m||ce!==g)&&(i.blendEquationSeparate(Ge[te],Ge[ce]),m=te,g=ce),(de!==M||_e!==S||Q!==w||Le!==b)&&(i.blendFuncSeparate(B[de],B[_e],B[Q],B[Le]),M=de,S=_e,w=Q,b=Le),(qe.equals(E)===!1||ct!==I)&&(i.blendColor(qe.r,qe.g,qe.b,ct),E.copy(qe),I=ct),p=O,v=!1}function ze(O,te){O.side===pt?ie(i.CULL_FACE):re(i.CULL_FACE);let de=O.side===en;te&&(de=!de),Se(de),O.blending===Wi&&O.transparent===!1?it(xi):it(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let _e=O.stencilWrite;a.setTest(_e),_e&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),me(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Se(O){y!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),y=O)}function Me(O){O!==oh?(re(i.CULL_FACE),O!==A&&(O===wc?i.cullFace(i.BACK):O===ah?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),A=O}function Je(O){O!==L&&(C&&i.lineWidth(O),L=O)}function me(O,te,de){O?(re(i.POLYGON_OFFSET_FILL),(U!==te||P!==de)&&(i.polygonOffset(te,de),U=te,P=de)):ie(i.POLYGON_OFFSET_FILL)}function Pe(O){O?re(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function tt(O){O===void 0&&(O=i.TEXTURE0+N-1),G!==O&&(i.activeTexture(O),G=O)}function We(O,te,de){de===void 0&&(G===null?de=i.TEXTURE0+N-1:de=G);let _e=Z[de];_e===void 0&&(_e={type:void 0,texture:void 0},Z[de]=_e),(_e.type!==O||_e.texture!==te)&&(G!==de&&(i.activeTexture(de),G=de),i.bindTexture(O,te||J[O]),_e.type=O,_e.texture=te)}function F(){let O=Z[G];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Y(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Fe(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(O){ve.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ve.copy(O))}function ee(O){Oe.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Oe.copy(O))}function le(O,te){let de=l.get(te);de===void 0&&(de=new WeakMap,l.set(te,de));let _e=de.get(O);_e===void 0&&(_e=i.getUniformBlockIndex(te,O.name),de.set(O,_e))}function oe(O,te){let _e=l.get(te).get(O);c.get(te)!==_e&&(i.uniformBlockBinding(te,_e,O.__bindingPointIndex),c.set(te,_e))}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},G=null,Z={},h={},f=new WeakMap,d=[],_=null,x=!1,p=null,m=null,M=null,S=null,g=null,w=null,b=null,E=new Be(0,0,0),I=0,v=!1,y=null,A=null,L=null,U=null,P=null,ve.set(0,0,i.canvas.width,i.canvas.height),Oe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:re,disable:ie,bindFramebuffer:ye,drawBuffers:ue,useProgram:ae,setBlending:it,setMaterial:ze,setFlipSided:Se,setCullFace:Me,setLineWidth:Je,setPolygonOffset:me,setScissorTest:Pe,activeTexture:tt,bindTexture:We,unbindTexture:F,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:Fe,texImage3D:fe,updateUBOMapping:le,uniformBlockBinding:oe,texStorage2D:he,texStorage3D:Ee,texSubImage2D:Y,texSubImage3D:se,compressedTexSubImage2D:K,compressedTexSubImage3D:Ne,scissor:V,viewport:ee,reset:Ae}}function gv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new we,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(F,T){return d?new OffscreenCanvas(F,T):Ir("canvas")}function x(F,T,H){let Y=1,se=We(F);if((se.width>H||se.height>H)&&(Y=H/Math.max(se.width,se.height)),Y<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let K=Math.floor(Y*se.width),Ne=Math.floor(Y*se.height);h===void 0&&(h=_(K,Ne));let he=T?_(K,Ne):h;return he.width=K,he.height=Ne,he.getContext("2d").drawImage(F,0,0,K,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+K+"x"+Ne+")."),he}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),F;return F}function p(F){return F.generateMipmaps}function m(F){i.generateMipmap(F)}function M(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(F,T,H,Y,se=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let K=T;if(T===i.RED&&(H===i.FLOAT&&(K=i.R32F),H===i.HALF_FLOAT&&(K=i.R16F),H===i.UNSIGNED_BYTE&&(K=i.R8)),T===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.R8UI),H===i.UNSIGNED_SHORT&&(K=i.R16UI),H===i.UNSIGNED_INT&&(K=i.R32UI),H===i.BYTE&&(K=i.R8I),H===i.SHORT&&(K=i.R16I),H===i.INT&&(K=i.R32I)),T===i.RG&&(H===i.FLOAT&&(K=i.RG32F),H===i.HALF_FLOAT&&(K=i.RG16F),H===i.UNSIGNED_BYTE&&(K=i.RG8)),T===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RG8UI),H===i.UNSIGNED_SHORT&&(K=i.RG16UI),H===i.UNSIGNED_INT&&(K=i.RG32UI),H===i.BYTE&&(K=i.RG8I),H===i.SHORT&&(K=i.RG16I),H===i.INT&&(K=i.RG32I)),T===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGB8UI),H===i.UNSIGNED_SHORT&&(K=i.RGB16UI),H===i.UNSIGNED_INT&&(K=i.RGB32UI),H===i.BYTE&&(K=i.RGB8I),H===i.SHORT&&(K=i.RGB16I),H===i.INT&&(K=i.RGB32I)),T===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),H===i.UNSIGNED_INT&&(K=i.RGBA32UI),H===i.BYTE&&(K=i.RGBA8I),H===i.SHORT&&(K=i.RGBA16I),H===i.INT&&(K=i.RGBA32I)),T===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),T===i.RGBA){let Ne=se?bs:mt.getTransfer(Y);H===i.FLOAT&&(K=i.RGBA32F),H===i.HALF_FLOAT&&(K=i.RGBA16F),H===i.UNSIGNED_BYTE&&(K=Ne===Tt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function g(F,T){let H;return F?T===null||T===Fi||T===Yr?H=i.DEPTH24_STENCIL8:T===Cn?H=i.DEPTH32F_STENCIL8:T===Xr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Fi||T===Yr?H=i.DEPTH_COMPONENT24:T===Cn?H=i.DEPTH_COMPONENT32F:T===Xr&&(H=i.DEPTH_COMPONENT16),H}function w(F,T){return p(F)===!0||F.isFramebufferTexture&&F.minFilter!==hn&&F.minFilter!==Vn?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function b(F){let T=F.target;T.removeEventListener("dispose",b),I(T),T.isVideoTexture&&u.delete(T)}function E(F){let T=F.target;T.removeEventListener("dispose",E),y(T)}function I(F){let T=n.get(F);if(T.__webglInit===void 0)return;let H=F.source,Y=f.get(H);if(Y){let se=Y[T.__cacheKey];se.usedTimes--,se.usedTimes===0&&v(F),Object.keys(Y).length===0&&f.delete(H)}n.remove(F)}function v(F){let T=n.get(F);i.deleteTexture(T.__webglTexture);let H=F.source,Y=f.get(H);delete Y[T.__cacheKey],o.memory.textures--}function y(F){let T=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(T.__webglFramebuffer[Y]))for(let se=0;se<T.__webglFramebuffer[Y].length;se++)i.deleteFramebuffer(T.__webglFramebuffer[Y][se]);else i.deleteFramebuffer(T.__webglFramebuffer[Y]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Y])}else{if(Array.isArray(T.__webglFramebuffer))for(let Y=0;Y<T.__webglFramebuffer.length;Y++)i.deleteFramebuffer(T.__webglFramebuffer[Y]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Y=0;Y<T.__webglColorRenderbuffer.length;Y++)T.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Y]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=F.textures;for(let Y=0,se=H.length;Y<se;Y++){let K=n.get(H[Y]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(H[Y])}n.remove(F)}let A=0;function L(){A=0}function U(){let F=A;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),A+=1,F}function P(F){let T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function N(F,T){let H=n.get(F);if(F.isVideoTexture&&Pe(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&H.__version!==F.version){let Y=F.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(H,F,T);return}}else F.isExternalTexture&&(H.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+T)}function C(F,T){let H=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&H.__version!==F.version){J(H,F,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+T)}function k(F,T){let H=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&H.__version!==F.version){J(H,F,T);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+T)}function D(F,T){let H=n.get(F);if(F.version>0&&H.__version!==F.version){re(H,F,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+T)}let G={[Er]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[ea]:i.MIRRORED_REPEAT},Z={[hn]:i.NEAREST,[Fh]:i.NEAREST_MIPMAP_NEAREST,[oo]:i.NEAREST_MIPMAP_LINEAR,[Vn]:i.LINEAR,[Fa]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},ne={[kh]:i.NEVER,[qh]:i.ALWAYS,[Vh]:i.LESS,[Fc]:i.LEQUAL,[Gh]:i.EQUAL,[Xh]:i.GEQUAL,[Hh]:i.GREATER,[Wh]:i.NOTEQUAL};function ge(F,T){if(T.type===Cn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Vn||T.magFilter===Fa||T.magFilter===oo||T.magFilter===ii||T.minFilter===Vn||T.minFilter===Fa||T.minFilter===oo||T.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,G[T.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,G[T.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,G[T.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Z[T.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Z[T.minFilter]),T.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,ne[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hn||T.minFilter!==oo&&T.minFilter!==ii||T.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ve(F,T){let H=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",b));let Y=T.source,se=f.get(Y);se===void 0&&(se={},f.set(Y,se));let K=P(T);if(K!==F.__cacheKey){se[K]===void 0&&(se[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),se[K].usedTimes++;let Ne=se[F.__cacheKey];Ne!==void 0&&(se[F.__cacheKey].usedTimes--,Ne.usedTimes===0&&v(T)),F.__cacheKey=K,F.__webglTexture=se[K].texture}return H}function Oe(F,T,H){return Math.floor(Math.floor(F/H)/T)}function be(F,T,H,Y){let K=F.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,H,Y,T.data);else{K.sort((fe,V)=>fe.start-V.start);let Ne=0;for(let fe=1;fe<K.length;fe++){let V=K[Ne],ee=K[fe],le=V.start+V.count,oe=Oe(ee.start,T.width,4),Ae=Oe(V.start,T.width,4);ee.start<=le+1&&oe===Ae&&Oe(ee.start+ee.count-1,T.width,4)===oe?V.count=Math.max(V.count,ee.start+ee.count-V.start):(++Ne,K[Ne]=ee)}K.length=Ne+1;let he=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),Fe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let fe=0,V=K.length;fe<V;fe++){let ee=K[fe],le=Math.floor(ee.start/4),oe=Math.ceil(ee.count/4),Ae=le%T.width,O=Math.floor(le/T.width),te=oe,de=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,Ae,O,te,de,H,Y,T.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,he),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,Fe)}}function J(F,T,H){let Y=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Y=i.TEXTURE_3D);let se=ve(F,T),K=T.source;t.bindTexture(Y,F.__webglTexture,i.TEXTURE0+H);let Ne=n.get(K);if(K.version!==Ne.__version||se===!0){t.activeTexture(i.TEXTURE0+H);let he=mt.getPrimaries(mt.workingColorSpace),Ee=T.colorSpace===vn?null:mt.getPrimaries(T.colorSpace),Fe=T.colorSpace===vn||he===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let fe=x(T.image,!1,r.maxTextureSize);fe=tt(T,fe);let V=s.convert(T.format,T.colorSpace),ee=s.convert(T.type),le=S(T.internalFormat,V,ee,T.colorSpace,T.isVideoTexture);ge(Y,T);let oe,Ae=T.mipmaps,O=T.isVideoTexture!==!0,te=Ne.__version===void 0||se===!0,de=K.dataReady,_e=w(T,fe);if(T.isDepthTexture)le=g(T.format===Zr,T.type),te&&(O?t.texStorage2D(i.TEXTURE_2D,1,le,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,le,fe.width,fe.height,0,V,ee,null));else if(T.isDataTexture)if(Ae.length>0){O&&te&&t.texStorage2D(i.TEXTURE_2D,_e,le,Ae[0].width,Ae[0].height);for(let ce=0,Q=Ae.length;ce<Q;ce++)oe=Ae[ce],O?de&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,oe.width,oe.height,V,ee,oe.data):t.texImage2D(i.TEXTURE_2D,ce,le,oe.width,oe.height,0,V,ee,oe.data);T.generateMipmaps=!1}else O?(te&&t.texStorage2D(i.TEXTURE_2D,_e,le,fe.width,fe.height),de&&be(T,fe,V,ee)):t.texImage2D(i.TEXTURE_2D,0,le,fe.width,fe.height,0,V,ee,fe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,le,Ae[0].width,Ae[0].height,fe.depth);for(let ce=0,Q=Ae.length;ce<Q;ce++)if(oe=Ae[ce],T.format!==xn)if(V!==null)if(O){if(de)if(T.layerUpdates.size>0){let Le=Wc(oe.width,oe.height,T.format,T.type);for(let qe of T.layerUpdates){let ct=oe.data.subarray(qe*Le/oe.data.BYTES_PER_ELEMENT,(qe+1)*Le/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,qe,oe.width,oe.height,1,V,ct)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,oe.width,oe.height,fe.depth,V,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,le,oe.width,oe.height,fe.depth,0,oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?de&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,oe.width,oe.height,fe.depth,V,ee,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,le,oe.width,oe.height,fe.depth,0,V,ee,oe.data)}else{O&&te&&t.texStorage2D(i.TEXTURE_2D,_e,le,Ae[0].width,Ae[0].height);for(let ce=0,Q=Ae.length;ce<Q;ce++)oe=Ae[ce],T.format!==xn?V!==null?O?de&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,oe.width,oe.height,V,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,le,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?de&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,oe.width,oe.height,V,ee,oe.data):t.texImage2D(i.TEXTURE_2D,ce,le,oe.width,oe.height,0,V,ee,oe.data)}else if(T.isDataArrayTexture)if(O){if(te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,le,fe.width,fe.height,fe.depth),de)if(T.layerUpdates.size>0){let ce=Wc(fe.width,fe.height,T.format,T.type);for(let Q of T.layerUpdates){let Le=fe.data.subarray(Q*ce/fe.data.BYTES_PER_ELEMENT,(Q+1)*ce/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,fe.width,fe.height,1,V,ee,Le)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,V,ee,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,fe.width,fe.height,fe.depth,0,V,ee,fe.data);else if(T.isData3DTexture)O?(te&&t.texStorage3D(i.TEXTURE_3D,_e,le,fe.width,fe.height,fe.depth),de&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,V,ee,fe.data)):t.texImage3D(i.TEXTURE_3D,0,le,fe.width,fe.height,fe.depth,0,V,ee,fe.data);else if(T.isFramebufferTexture){if(te)if(O)t.texStorage2D(i.TEXTURE_2D,_e,le,fe.width,fe.height);else{let ce=fe.width,Q=fe.height;for(let Le=0;Le<_e;Le++)t.texImage2D(i.TEXTURE_2D,Le,le,ce,Q,0,V,ee,null),ce>>=1,Q>>=1}}else if(Ae.length>0){if(O&&te){let ce=We(Ae[0]);t.texStorage2D(i.TEXTURE_2D,_e,le,ce.width,ce.height)}for(let ce=0,Q=Ae.length;ce<Q;ce++)oe=Ae[ce],O?de&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,V,ee,oe):t.texImage2D(i.TEXTURE_2D,ce,le,V,ee,oe);T.generateMipmaps=!1}else if(O){if(te){let ce=We(fe);t.texStorage2D(i.TEXTURE_2D,_e,le,ce.width,ce.height)}de&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,V,ee,fe)}else t.texImage2D(i.TEXTURE_2D,0,le,V,ee,fe);p(T)&&m(Y),Ne.__version=K.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function re(F,T,H){if(T.image.length!==6)return;let Y=ve(F,T),se=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+H);let K=n.get(se);if(se.version!==K.__version||Y===!0){t.activeTexture(i.TEXTURE0+H);let Ne=mt.getPrimaries(mt.workingColorSpace),he=T.colorSpace===vn?null:mt.getPrimaries(T.colorSpace),Ee=T.colorSpace===vn||Ne===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Fe=T.isCompressedTexture||T.image[0].isCompressedTexture,fe=T.image[0]&&T.image[0].isDataTexture,V=[];for(let Q=0;Q<6;Q++)!Fe&&!fe?V[Q]=x(T.image[Q],!0,r.maxCubemapSize):V[Q]=fe?T.image[Q].image:T.image[Q],V[Q]=tt(T,V[Q]);let ee=V[0],le=s.convert(T.format,T.colorSpace),oe=s.convert(T.type),Ae=S(T.internalFormat,le,oe,T.colorSpace),O=T.isVideoTexture!==!0,te=K.__version===void 0||Y===!0,de=se.dataReady,_e=w(T,ee);ge(i.TEXTURE_CUBE_MAP,T);let ce;if(Fe){O&&te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ae,ee.width,ee.height);for(let Q=0;Q<6;Q++){ce=V[Q].mipmaps;for(let Le=0;Le<ce.length;Le++){let qe=ce[Le];T.format!==xn?le!==null?O?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,0,0,qe.width,qe.height,le,qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,Ae,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,0,0,qe.width,qe.height,le,oe,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le,Ae,qe.width,qe.height,0,le,oe,qe.data)}}}else{if(ce=T.mipmaps,O&&te){ce.length>0&&_e++;let Q=We(V[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Ae,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(fe){O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,V[Q].width,V[Q].height,le,oe,V[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ae,V[Q].width,V[Q].height,0,le,oe,V[Q].data);for(let Le=0;Le<ce.length;Le++){let ct=ce[Le].image[Q].image;O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,0,0,ct.width,ct.height,le,oe,ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,Ae,ct.width,ct.height,0,le,oe,ct.data)}}else{O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,le,oe,V[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ae,le,oe,V[Q]);for(let Le=0;Le<ce.length;Le++){let qe=ce[Le];O?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,0,0,le,oe,qe.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Le+1,Ae,le,oe,qe.image[Q])}}}p(T)&&m(i.TEXTURE_CUBE_MAP),K.__version=se.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function ie(F,T,H,Y,se,K){let Ne=s.convert(H.format,H.colorSpace),he=s.convert(H.type),Ee=S(H.internalFormat,Ne,he,H.colorSpace),Fe=n.get(T),fe=n.get(H);if(fe.__renderTarget=T,!Fe.__hasExternalTextures){let V=Math.max(1,T.width>>K),ee=Math.max(1,T.height>>K);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,K,Ee,V,ee,T.depth,0,Ne,he,null):t.texImage2D(se,K,Ee,V,ee,0,Ne,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,se,fe.__webglTexture,0,Je(T)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,se,fe.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(F,T,H){if(i.bindRenderbuffer(i.RENDERBUFFER,F),T.depthBuffer){let Y=T.depthTexture,se=Y&&Y.isDepthTexture?Y.type:null,K=g(T.stencilBuffer,se),Ne=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=Je(T);me(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,K,T.width,T.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,F)}else{let Y=T.textures;for(let se=0;se<Y.length;se++){let K=Y[se],Ne=s.convert(K.format,K.colorSpace),he=s.convert(K.type),Ee=S(K.internalFormat,Ne,he,K.colorSpace),Fe=Je(T);H&&me(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Ee,T.width,T.height):me(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Ee,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(F,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(T.depthTexture);Y.__renderTarget=T,(!Y.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);let se=Y.__webglTexture,K=Je(T);if(T.depthTexture.format===Cr)me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(T.depthTexture.format===Zr)me(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ae(F){let T=n.get(F),H=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){let Y=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Y){let se=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Y.removeEventListener("dispose",se)};Y.addEventListener("dispose",se),T.__depthDisposeCallback=se}T.__boundDepthTexture=Y}if(F.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Y=F.texture.mipmaps;Y&&Y.length>0?ue(T.__webglFramebuffer[0],F):ue(T.__webglFramebuffer,F)}else if(H){T.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Y]),T.__webglDepthbuffer[Y]===void 0)T.__webglDepthbuffer[Y]=i.createRenderbuffer(),ye(T.__webglDepthbuffer[Y],F,!1);else{let se=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,K)}}else{let Y=F.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ye(T.__webglDepthbuffer,F,!1);else{let se=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(F,T,H){let Y=n.get(F);T!==void 0&&ie(Y.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ae(F)}function B(F){let T=F.texture,H=n.get(F),Y=n.get(T);F.addEventListener("dispose",E);let se=F.textures,K=F.isWebGLCubeRenderTarget===!0,Ne=se.length>1;if(Ne||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=T.version,o.memory.textures++),K){H.__webglFramebuffer=[];for(let he=0;he<6;he++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[he]=[];for(let Ee=0;Ee<T.mipmaps.length;Ee++)H.__webglFramebuffer[he][Ee]=i.createFramebuffer()}else H.__webglFramebuffer[he]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let he=0;he<T.mipmaps.length;he++)H.__webglFramebuffer[he]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let he=0,Ee=se.length;he<Ee;he++){let Fe=n.get(se[he]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&me(F)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let he=0;he<se.length;he++){let Ee=se[he];H.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[he]);let Fe=s.convert(Ee.format,Ee.colorSpace),fe=s.convert(Ee.type),V=S(Ee.internalFormat,Fe,fe,Ee.colorSpace,F.isXRRenderTarget===!0),ee=Je(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,V,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,H.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(H.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ge(i.TEXTURE_CUBE_MAP,T);for(let he=0;he<6;he++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ee=0;Ee<T.mipmaps.length;Ee++)ie(H.__webglFramebuffer[he][Ee],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ee);else ie(H.__webglFramebuffer[he],F,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);p(T)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let he=0,Ee=se.length;he<Ee;he++){let Fe=se[he],fe=n.get(Fe),V=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(V=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,fe.__webglTexture),ge(V,Fe),ie(H.__webglFramebuffer,F,Fe,i.COLOR_ATTACHMENT0+he,V,0),p(Fe)&&m(V)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(he=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,Y.__webglTexture),ge(he,T),T.mipmaps&&T.mipmaps.length>0)for(let Ee=0;Ee<T.mipmaps.length;Ee++)ie(H.__webglFramebuffer[Ee],F,T,i.COLOR_ATTACHMENT0,he,Ee);else ie(H.__webglFramebuffer,F,T,i.COLOR_ATTACHMENT0,he,0);p(T)&&m(he),t.unbindTexture()}F.depthBuffer&&ae(F)}function it(F){let T=F.textures;for(let H=0,Y=T.length;H<Y;H++){let se=T[H];if(p(se)){let K=M(F),Ne=n.get(se).__webglTexture;t.bindTexture(K,Ne),m(K),t.unbindTexture()}}}let ze=[],Se=[];function Me(F){if(F.samples>0){if(me(F)===!1){let T=F.textures,H=F.width,Y=F.height,se=i.COLOR_BUFFER_BIT,K=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(F),he=T.length>1;if(he)for(let Fe=0;Fe<T.length;Fe++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let Ee=F.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Fe=0;Fe<T.length;Fe++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Fe]);let fe=n.get(T[Fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,H,Y,0,0,H,Y,se,i.NEAREST),c===!0&&(ze.length=0,Se.length=0,ze.push(i.COLOR_ATTACHMENT0+Fe),F.depthBuffer&&F.resolveDepthBuffer===!1&&(ze.push(K),Se.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Fe=0;Fe<T.length;Fe++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Fe]);let fe=n.get(T[Fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Fe,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let T=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Je(F){return Math.min(r.maxSamples,F.samples)}function me(F){let T=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Pe(F){let T=o.render.frame;u.get(F)!==T&&(u.set(F,T),F.update())}function tt(F,T){let H=F.colorSpace,Y=F.format,se=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||H!==qi&&H!==vn&&(mt.getTransfer(H)===Tt?(Y!==xn||se!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function We(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=N,this.setTexture2DArray=C,this.setTexture3D=k,this.setTextureCube=D,this.rebindTextures=Ge,this.setupRenderTarget=B,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=me}function xv(i,e){function t(n,r=vn){let s,o=mt.getTransfer(r);if(n===Yn)return i.UNSIGNED_BYTE;if(n===za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rc)return i.BYTE;if(n===Ic)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===Ba)return i.INT;if(n===Fi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===qr)return i.HALF_FLOAT;if(n===Dc)return i.ALPHA;if(n===Uc)return i.RGB;if(n===xn)return i.RGBA;if(n===Cr)return i.DEPTH_COMPONENT;if(n===Zr)return i.DEPTH_STENCIL;if(n===ka)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===Nc)return i.RG;if(n===Ga)return i.RG_INTEGER;if(n===Ha)return i.RGBA_INTEGER;if(n===ao||n===lo||n===co||n===uo)if(o===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ao)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ao)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===Xa||n===qa||n===Ya)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Wa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Za||n===Ja||n===$a)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Za||n===Ja)return o===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===$a)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ka||n===ja||n===Qa||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===ol||n===al||n===ll||n===cl||n===ul)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ka)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===el)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===il)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ll)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hl||n===fl||n===dl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===hl)return o===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===pl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ml)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Yr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_v=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Bs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:vv,fragmentShader:_v,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new je(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ru=class extends mi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,_=null,x=typeof XRWebGLBinding<"u",p=new iu,m={},M=t.getContextAttributes(),S=null,g=null,w=[],b=[],E=new we,I=null,v=new $t;v.viewport=new lt;let y=new $t;y.viewport=new lt;let A=[v,y],L=new Ta,U=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let re=w[J];return re===void 0&&(re=new Ur,w[J]=re),re.getTargetRaySpace()},this.getControllerGrip=function(J){let re=w[J];return re===void 0&&(re=new Ur,w[J]=re),re.getGripSpace()},this.getHand=function(J){let re=w[J];return re===void 0&&(re=new Ur,w[J]=re),re.getHandSpace()};function N(J){let re=b.indexOf(J.inputSource);if(re===-1)return;let ie=w[re];ie!==void 0&&(ie.update(J.inputSource,J.frame,l||o),ie.dispatchEvent({type:J.type,data:J.inputSource}))}function C(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",C),r.removeEventListener("inputsourceschange",k);for(let J=0;J<w.length;J++){let re=b[J];re!==null&&(b[J]=null,w[J].disconnect(re))}U=null,P=null,p.reset();for(let J in m)delete m[J];e.setRenderTarget(S),d=null,f=null,h=null,r=null,g=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",C),r.addEventListener("inputsourceschange",k),M.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(E),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,ye=null,ue=null;M.depth&&(ue=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=M.stencil?Zr:Cr,ye=M.stencil?Yr:Fi);let ae={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ae),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),g=new Tn(f.textureWidth,f.textureHeight,{format:xn,type:Yn,depthTexture:new Fs(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ie={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new Tn(d.framebufferWidth,d.framebufferHeight,{format:xn,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),be.setContext(r),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(J){for(let re=0;re<J.removed.length;re++){let ie=J.removed[re],ye=b.indexOf(ie);ye>=0&&(b[ye]=null,w[ye].disconnect(ie))}for(let re=0;re<J.added.length;re++){let ie=J.added[re],ye=b.indexOf(ie);if(ye===-1){for(let ae=0;ae<w.length;ae++)if(ae>=b.length){b.push(ie),ye=ae;break}else if(b[ae]===null){b[ae]=ie,ye=ae;break}if(ye===-1)break}let ue=w[ye];ue&&ue.connect(ie)}}let D=new z,G=new z;function Z(J,re,ie){D.setFromMatrixPosition(re.matrixWorld),G.setFromMatrixPosition(ie.matrixWorld);let ye=D.distanceTo(G),ue=re.projectionMatrix.elements,ae=ie.projectionMatrix.elements,Ge=ue[14]/(ue[10]-1),B=ue[14]/(ue[10]+1),it=(ue[9]+1)/ue[5],ze=(ue[9]-1)/ue[5],Se=(ue[8]-1)/ue[0],Me=(ae[8]+1)/ae[0],Je=Ge*Se,me=Ge*Me,Pe=ye/(-Se+Me),tt=Pe*-Se;if(re.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(tt),J.translateZ(Pe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ue[10]===-1)J.projectionMatrix.copy(re.projectionMatrix),J.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let We=Ge+Pe,F=B+Pe,T=Je-tt,H=me+(ye-tt),Y=it*B/F*We,se=ze*B/F*We;J.projectionMatrix.makePerspective(T,H,Y,se,We,F),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ne(J,re){re===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(re.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let re=J.near,ie=J.far;p.texture!==null&&(p.depthNear>0&&(re=p.depthNear),p.depthFar>0&&(ie=p.depthFar)),L.near=y.near=v.near=re,L.far=y.far=v.far=ie,(U!==L.near||P!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,P=L.far),L.layers.mask=J.layers.mask|6,v.layers.mask=L.layers.mask&3,y.layers.mask=L.layers.mask&5;let ye=J.parent,ue=L.cameras;ne(L,ye);for(let ae=0;ae<ue.length;ae++)ne(ue[ae],ye);ue.length===2?Z(L,v,y):L.projectionMatrix.copy(v.projectionMatrix),ge(J,L,ye)};function ge(J,re,ie){ie===null?J.matrix.copy(re.matrixWorld):(J.matrix.copy(ie.matrixWorld),J.matrix.invert(),J.matrix.multiply(re.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(re.projectionMatrix),J.projectionMatrixInverse.copy(re.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Rr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(J){return m[J]};let ve=null;function Oe(J,re){if(u=re.getViewerPose(l||o),_=re,u!==null){let ie=u.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let ye=!1;ie.length!==L.cameras.length&&(L.cameras.length=0,ye=!0);for(let B=0;B<ie.length;B++){let it=ie[B],ze=null;if(d!==null)ze=d.getViewport(it);else{let Me=h.getViewSubImage(f,it);ze=Me.viewport,B===0&&(e.setRenderTargetTextures(g,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(g))}let Se=A[B];Se===void 0&&(Se=new $t,Se.layers.enable(B),Se.viewport=new lt,A[B]=Se),Se.matrix.fromArray(it.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(it.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(ze.x,ze.y,ze.width,ze.height),B===0&&(L.matrix.copy(Se.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ye===!0&&L.cameras.push(Se)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let B=h.getDepthInformation(ie[0]);B&&B.isValid&&B.texture&&p.init(B,r.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let B=0;B<ie.length;B++){let it=ie[B].camera;if(it){let ze=m[it];ze||(ze=new Bs,m[it]=ze);let Se=h.getCameraImage(it);ze.sourceTexture=Se}}}}for(let ie=0;ie<w.length;ie++){let ye=b[ie],ue=w[ie];ye!==null&&ue!==void 0&&ue.update(ye,re,l||o)}ve&&ve(J,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),_=null}let be=new Ef;be.setAnimationLoop(Oe),this.setAnimationLoop=function(J){ve=J},this.dispose=function(){}}},er=new fn,yv=new Ze;function Mv(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,kc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,M,S,g){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,g)):m.isMeshMatcapMaterial?(s(p,m),_(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,S):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===en&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===en&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),S=M.envMap,g=M.envMapRotation;S&&(p.envMap.value=S,er.copy(g),er.x*=-1,er.y*=-1,er.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),p.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(er)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function bv(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){let g=S.program;n.uniformBlockBinding(M,g)}function l(M,S){let g=r[M.id];g===void 0&&(_(M),g=u(M),r[M.id]=g,M.addEventListener("dispose",p));let w=S.program;n.updateUBOMapping(M,w);let b=e.render.frame;s[M.id]!==b&&(f(M),s[M.id]=b)}function u(M){let S=h();M.__bindingPointIndex=S;let g=i.createBuffer(),w=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,w,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,g),g}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let S=r[M.id],g=M.uniforms,w=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,E=g.length;b<E;b++){let I=Array.isArray(g[b])?g[b]:[g[b]];for(let v=0,y=I.length;v<y;v++){let A=I[v];if(d(A,b,v,w)===!0){let L=A.__offset,U=Array.isArray(A.value)?A.value:[A.value],P=0;for(let N=0;N<U.length;N++){let C=U[N],k=x(C);typeof C=="number"||typeof C=="boolean"?(A.__data[0]=C,i.bufferSubData(i.UNIFORM_BUFFER,L+P,A.__data)):C.isMatrix3?(A.__data[0]=C.elements[0],A.__data[1]=C.elements[1],A.__data[2]=C.elements[2],A.__data[3]=0,A.__data[4]=C.elements[3],A.__data[5]=C.elements[4],A.__data[6]=C.elements[5],A.__data[7]=0,A.__data[8]=C.elements[6],A.__data[9]=C.elements[7],A.__data[10]=C.elements[8],A.__data[11]=0):(C.toArray(A.__data,P),P+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,S,g,w){let b=M.value,E=S+"_"+g;if(w[E]===void 0)return typeof b=="number"||typeof b=="boolean"?w[E]=b:w[E]=b.clone(),!0;{let I=w[E];if(typeof b=="number"||typeof b=="boolean"){if(I!==b)return w[E]=b,!0}else if(I.equals(b)===!1)return I.copy(b),!0}return!1}function _(M){let S=M.uniforms,g=0,w=16;for(let E=0,I=S.length;E<I;E++){let v=Array.isArray(S[E])?S[E]:[S[E]];for(let y=0,A=v.length;y<A;y++){let L=v[y],U=Array.isArray(L.value)?L.value:[L.value];for(let P=0,N=U.length;P<N;P++){let C=U[P],k=x(C),D=g%w,G=D%k.boundary,Z=D+G;g+=G,Z!==0&&w-Z<k.storage&&(g+=w-Z),L.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=g,g+=k.storage}}}let b=g%w;return b>0&&(g+=w-b),M.__size=g,M.__cache={},this}function x(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function p(M){let S=M.target;S.removeEventListener("dispose",p);let g=o.indexOf(S.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function m(){for(let M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:m}}var Sl=class{constructor(e={}){let{canvas:t=Yh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,w=!1;this._outputColorSpace=xt;let b=0,E=0,I=null,v=-1,y=null,A=new lt,L=new lt,U=null,P=new Be(0),N=0,C=t.width,k=t.height,D=1,G=null,Z=null,ne=new lt(0,0,C,k),ge=new lt(0,0,C,k),ve=!1,Oe=new zr,be=!1,J=!1,re=new Ze,ie=new z,ye=new lt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function Ge(){return I===null?D:1}let B=n;function it(R,W){return t.getContext(R,W)}try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ce,!1),B===null){let W="webgl2";if(B=it(W,R),B===null)throw it(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ze,Se,Me,Je,me,Pe,tt,We,F,T,H,Y,se,K,Ne,he,Ee,Fe,fe,V,ee,le,oe,Ae;function O(){ze=new kg(B),ze.init(),le=new xv(B,ze),Se=new Dg(B,ze,e,le),Me=new mv(B,ze),Se.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),Je=new Hg(B),me=new nv,Pe=new gv(B,ze,Me,me,Se,le,Je),tt=new Ng(g),We=new Og(g),F=new Jp(B),oe=new Pg(B,F),T=new Vg(B,F,Je,oe),H=new Xg(B,T,F,Je),fe=new Wg(B,Se,Pe),he=new Ug(me),Y=new tv(g,tt,We,ze,Se,oe,he),se=new Mv(g,me),K=new rv,Ne=new uv(ze),Fe=new Ig(g,tt,We,Me,H,d,c),Ee=new dv(g,H,Se),Ae=new bv(B,Je,Se,Me),V=new Lg(B,ze,Je),ee=new Gg(B,ze,Je),Je.programs=Y.programs,g.capabilities=Se,g.extensions=ze,g.properties=me,g.renderLists=K,g.shadowMap=Ee,g.state=Me,g.info=Je}O();let te=new ru(g,B);this.xr=te,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=ze.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ze.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(R){R!==void 0&&(D=R,this.setSize(C,k,!1))},this.getSize=function(R){return R.set(C,k)},this.setSize=function(R,W,$=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=R,k=W,t.width=Math.floor(R*D),t.height=Math.floor(W*D),$===!0&&(t.style.width=R+"px",t.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(C*D,k*D).floor()},this.setDrawingBufferSize=function(R,W,$){C=R,k=W,D=$,t.width=Math.floor(R*$),t.height=Math.floor(W*$),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(ne)},this.setViewport=function(R,W,$,j){R.isVector4?ne.set(R.x,R.y,R.z,R.w):ne.set(R,W,$,j),Me.viewport(A.copy(ne).multiplyScalar(D).round())},this.getScissor=function(R){return R.copy(ge)},this.setScissor=function(R,W,$,j){R.isVector4?ge.set(R.x,R.y,R.z,R.w):ge.set(R,W,$,j),Me.scissor(L.copy(ge).multiplyScalar(D).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(R){Me.setScissorTest(ve=R)},this.setOpaqueSort=function(R){G=R},this.setTransparentSort=function(R){Z=R},this.getClearColor=function(R){return R.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,$=!0){let j=0;if(R){let X=!1;if(I!==null){let xe=I.texture.format;X=xe===Ha||xe===Ga||xe===Va}if(X){let xe=I.texture.type,Re=xe===Yn||xe===Fi||xe===Xr||xe===Yr||xe===za||xe===Oa,De=Fe.getClearColor(),Ce=Fe.getClearAlpha(),Xe=De.r,Ye=De.g,ke=De.b;Re?(_[0]=Xe,_[1]=Ye,_[2]=ke,_[3]=Ce,B.clearBufferuiv(B.COLOR,0,_)):(x[0]=Xe,x[1]=Ye,x[2]=ke,x[3]=Ce,B.clearBufferiv(B.COLOR,0,x))}else j|=B.COLOR_BUFFER_BIT}W&&(j|=B.DEPTH_BUFFER_BIT),$&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Fe.dispose(),K.dispose(),Ne.dispose(),me.dispose(),tt.dispose(),We.dispose(),H.dispose(),oe.dispose(),Ae.dispose(),Y.dispose(),te.dispose(),te.removeEventListener("sessionstart",ht),te.removeEventListener("sessionend",oi),yn.stop()};function de(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=Je.autoReset,W=Ee.enabled,$=Ee.autoUpdate,j=Ee.needsUpdate,X=Ee.type;O(),Je.autoReset=R,Ee.enabled=W,Ee.autoUpdate=$,Ee.needsUpdate=j,Ee.type=X}function ce(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Q(R){let W=R.target;W.removeEventListener("dispose",Q),Le(W)}function Le(R){qe(R),me.remove(R)}function qe(R){let W=me.get(R).programs;W!==void 0&&(W.forEach(function($){Y.releaseProgram($)}),R.isShaderMaterial&&Y.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,$,j,X,xe){W===null&&(W=ue);let Re=X.isMesh&&X.matrixWorld.determinant()<0,De=Dl(R,W,$,j,X);Me.setMaterial(j,Re);let Ce=$.index,Xe=1;if(j.wireframe===!0){if(Ce=T.getWireframeAttribute($),Ce===void 0)return;Xe=2}let Ye=$.drawRange,ke=$.attributes.position,rt=Ye.start*Xe,Mt=(Ye.start+Ye.count)*Xe;xe!==null&&(rt=Math.max(rt,xe.start*Xe),Mt=Math.min(Mt,(xe.start+xe.count)*Xe)),Ce!==null?(rt=Math.max(rt,0),Mt=Math.min(Mt,Ce.count)):ke!=null&&(rt=Math.max(rt,0),Mt=Math.min(Mt,ke.count));let Ut=Mt-rt;if(Ut<0||Ut===1/0)return;oe.setup(X,j,De,$,Ce);let Ct,St=V;if(Ce!==null&&(Ct=F.get(Ce),St=ee,St.setIndex(Ct)),X.isMesh)j.wireframe===!0?(Me.setLineWidth(j.wireframeLinewidth*Ge()),St.setMode(B.LINES)):St.setMode(B.TRIANGLES);else if(X.isLine){let He=j.linewidth;He===void 0&&(He=1),Me.setLineWidth(He*Ge()),X.isLineSegments?St.setMode(B.LINES):X.isLineLoop?St.setMode(B.LINE_LOOP):St.setMode(B.LINE_STRIP)}else X.isPoints?St.setMode(B.POINTS):X.isSprite&&St.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))St.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let He=X._multiDrawStarts,Lt=X._multiDrawCounts,at=X._multiDrawCount,Jt=Ce?F.get(Ce).bytesPerElement:1,q=me.get(j).currentProgram.getUniforms();for(let pe=0;pe<at;pe++)q.setValue(B,"_gl_DrawID",pe),St.render(He[pe]/Jt,Lt[pe])}else if(X.isInstancedMesh)St.renderInstances(rt,Ut,X.count);else if($.isInstancedBufferGeometry){let He=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Lt=Math.min($.instanceCount,He);St.renderInstances(rt,Ut,Lt)}else St.render(rt,Ut)};function ct(R,W,$){R.transparent===!0&&R.side===pt&&R.forceSinglePass===!1?(R.side=en,R.needsUpdate=!0,un(R,W,$),R.side=pi,R.needsUpdate=!0,un(R,W,$),R.side=pt):un(R,W,$)}this.compile=function(R,W,$=null){$===null&&($=R),m=Ne.get($),m.init(W),S.push(m),$.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),R!==$&&R.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let j=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xe=X.material;if(xe)if(Array.isArray(xe))for(let Re=0;Re<xe.length;Re++){let De=xe[Re];ct(De,$,X),j.add(De)}else ct(xe,$,X),j.add(xe)}),m=S.pop(),j},this.compileAsync=function(R,W,$=null){let j=this.compile(R,W,$);return new Promise(X=>{function xe(){if(j.forEach(function(Re){me.get(Re).currentProgram.isReady()&&j.delete(Re)}),j.size===0){X(R);return}setTimeout(xe,10)}ze.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Ue=null;function Wt(R){Ue&&Ue(R)}function ht(){yn.stop()}function oi(){yn.start()}let yn=new Ef;yn.setAnimationLoop(Wt),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(R){Ue=R,te.setAnimationLoop(R),R===null?yn.stop():yn.start()},te.addEventListener("sessionstart",ht),te.addEventListener("sessionend",oi),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(W),W=te.getCamera()),R.isScene===!0&&R.onBeforeRender(g,R,W,I),m=Ne.get(R,S.length),m.init(W),S.push(m),re.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Oe.setFromProjectionMatrix(re,On,W.reversedDepth),J=this.localClippingEnabled,be=he.init(this.clippingPlanes,J),p=K.get(R,M.length),p.init(),M.push(p),te.enabled===!0&&te.isPresenting===!0){let xe=g.xr.getDepthSensingMesh();xe!==null&&Mn(xe,W,-1/0,g.sortObjects)}Mn(R,W,0,g.sortObjects),p.finish(),g.sortObjects===!0&&p.sort(G,Z),ae=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,ae&&Fe.addToRenderList(p,R),this.info.render.frame++,be===!0&&he.beginShadows();let $=m.state.shadowsArray;Ee.render($,R,W),be===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=p.opaque,X=p.transmissive;if(m.setupLights(),W.isArrayCamera){let xe=W.cameras;if(X.length>0)for(let Re=0,De=xe.length;Re<De;Re++){let Ce=xe[Re];vt(j,X,R,Ce)}ae&&Fe.render(R);for(let Re=0,De=xe.length;Re<De;Re++){let Ce=xe[Re];cn(p,R,Ce,Ce.viewport)}}else X.length>0&&vt(j,X,R,W),ae&&Fe.render(R),cn(p,R,W);I!==null&&E===0&&(Pe.updateMultisampleRenderTarget(I),Pe.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(g,R,W),oe.resetDefaultState(),v=-1,y=null,S.pop(),S.length>0?(m=S[S.length-1],be===!0&&he.setGlobalState(g.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Mn(R,W,$,j){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Oe.intersectsSprite(R)){j&&ye.setFromMatrixPosition(R.matrixWorld).applyMatrix4(re);let Re=H.update(R),De=R.material;De.visible&&p.push(R,Re,De,$,ye.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Oe.intersectsObject(R))){let Re=H.update(R),De=R.material;if(j&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ye.copy(R.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),ye.copy(Re.boundingSphere.center)),ye.applyMatrix4(R.matrixWorld).applyMatrix4(re)),Array.isArray(De)){let Ce=Re.groups;for(let Xe=0,Ye=Ce.length;Xe<Ye;Xe++){let ke=Ce[Xe],rt=De[ke.materialIndex];rt&&rt.visible&&p.push(R,Re,rt,$,ye.z,ke)}}else De.visible&&p.push(R,Re,De,$,ye.z,null)}}let xe=R.children;for(let Re=0,De=xe.length;Re<De;Re++)Mn(xe[Re],W,$,j)}function cn(R,W,$,j){let X=R.opaque,xe=R.transmissive,Re=R.transparent;m.setupLightsView($),be===!0&&he.setGlobalState(g.clippingPlanes,$),j&&Me.viewport(A.copy(j)),X.length>0&&Rt(X,W,$),xe.length>0&&Rt(xe,W,$),Re.length>0&&Rt(Re,W,$),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function vt(R,W,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[j.id]===void 0&&(m.state.transmissionRenderTarget[j.id]=new Tn(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?qr:Yn,minFilter:ii,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let xe=m.state.transmissionRenderTarget[j.id],Re=j.viewport||A;xe.setSize(Re.z*g.transmissionResolutionScale,Re.w*g.transmissionResolutionScale);let De=g.getRenderTarget(),Ce=g.getActiveCubeFace(),Xe=g.getActiveMipmapLevel();g.setRenderTarget(xe),g.getClearColor(P),N=g.getClearAlpha(),N<1&&g.setClearColor(16777215,.5),g.clear(),ae&&Fe.render($);let Ye=g.toneMapping;g.toneMapping=vi;let ke=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),m.setupLightsView(j),be===!0&&he.setGlobalState(g.clippingPlanes,j),Rt(R,$,j),Pe.updateMultisampleRenderTarget(xe),Pe.updateRenderTargetMipmap(xe),ze.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let Mt=0,Ut=W.length;Mt<Ut;Mt++){let Ct=W[Mt],St=Ct.object,He=Ct.geometry,Lt=Ct.material,at=Ct.group;if(Lt.side===pt&&St.layers.test(j.layers)){let Jt=Lt.side;Lt.side=en,Lt.needsUpdate=!0,Xt(St,$,j,He,Lt,at),Lt.side=Jt,Lt.needsUpdate=!0,rt=!0}}rt===!0&&(Pe.updateMultisampleRenderTarget(xe),Pe.updateRenderTargetMipmap(xe))}g.setRenderTarget(De,Ce,Xe),g.setClearColor(P,N),ke!==void 0&&(j.viewport=ke),g.toneMapping=Ye}function Rt(R,W,$){let j=W.isScene===!0?W.overrideMaterial:null;for(let X=0,xe=R.length;X<xe;X++){let Re=R[X],De=Re.object,Ce=Re.geometry,Xe=Re.group,Ye=Re.material;Ye.allowOverride===!0&&j!==null&&(Ye=j),De.layers.test($.layers)&&Xt(De,W,$,Ce,Ye,Xe)}}function Xt(R,W,$,j,X,xe){R.onBeforeRender(g,W,$,j,X,xe),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(g,W,$,j,R,xe),X.transparent===!0&&X.side===pt&&X.forceSinglePass===!1?(X.side=en,X.needsUpdate=!0,g.renderBufferDirect($,W,j,X,R,xe),X.side=pi,X.needsUpdate=!0,g.renderBufferDirect($,W,j,X,R,xe),X.side=pt):g.renderBufferDirect($,W,j,X,R,xe),R.onAfterRender(g,W,$,j,X,xe)}function un(R,W,$){W.isScene!==!0&&(W=ue);let j=me.get(R),X=m.state.lights,xe=m.state.shadowsArray,Re=X.state.version,De=Y.getParameters(R,X.state,xe,W,$),Ce=Y.getProgramCacheKey(De),Xe=j.programs;j.environment=R.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(R.isMeshStandardMaterial?We:tt).get(R.envMap||j.environment),j.envMapRotation=j.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",Q),Xe=new Map,j.programs=Xe);let Ye=Xe.get(Ce);if(Ye!==void 0){if(j.currentProgram===Ye&&j.lightsStateVersion===Re)return wi(R,De),Ye}else De.uniforms=Y.getUniforms(R),R.onBeforeCompile(De,g),Ye=Y.acquireProgram(De,Ce),Xe.set(Ce,Ye),j.uniforms=De.uniforms;let ke=j.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ke.clippingPlanes=he.uniform),wi(R,De),j.needsLights=is(R),j.lightsStateVersion=Re,j.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.directionalShadowMap.value=X.state.directionalShadowMap,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotShadowMap.value=X.state.spotShadowMap,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMap.value=X.state.pointShadowMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Ye,j.uniformsList=null,Ye}function Ln(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Kr.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function wi(R,W){let $=me.get(R);$.outputColorSpace=W.outputColorSpace,$.batching=W.batching,$.batchingColor=W.batchingColor,$.instancing=W.instancing,$.instancingColor=W.instancingColor,$.instancingMorph=W.instancingMorph,$.skinning=W.skinning,$.morphTargets=W.morphTargets,$.morphNormals=W.morphNormals,$.morphColors=W.morphColors,$.morphTargetsCount=W.morphTargetsCount,$.numClippingPlanes=W.numClippingPlanes,$.numIntersection=W.numClipIntersection,$.vertexAlphas=W.vertexAlphas,$.vertexTangents=W.vertexTangents,$.toneMapping=W.toneMapping}function Dl(R,W,$,j,X){W.isScene!==!0&&(W=ue),Pe.resetTextureUnits();let xe=W.fog,Re=j.isMeshStandardMaterial?W.environment:null,De=I===null?g.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:qi,Ce=(j.isMeshStandardMaterial?We:tt).get(j.envMap||Re),Xe=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ye=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ke=!!$.morphAttributes.position,rt=!!$.morphAttributes.normal,Mt=!!$.morphAttributes.color,Ut=vi;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ut=g.toneMapping);let Ct=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,St=Ct!==void 0?Ct.length:0,He=me.get(j),Lt=m.state.lights;if(be===!0&&(J===!0||R!==y)){let ut=R===y&&j.id===v;he.setState(j,R,ut)}let at=!1;j.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Lt.state.version||He.outputColorSpace!==De||X.isBatchedMesh&&He.batching===!1||!X.isBatchedMesh&&He.batching===!0||X.isBatchedMesh&&He.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&He.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&He.instancing===!1||!X.isInstancedMesh&&He.instancing===!0||X.isSkinnedMesh&&He.skinning===!1||!X.isSkinnedMesh&&He.skinning===!0||X.isInstancedMesh&&He.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&He.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&He.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&He.instancingMorph===!1&&X.morphTexture!==null||He.envMap!==Ce||j.fog===!0&&He.fog!==xe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==he.numPlanes||He.numIntersection!==he.numIntersection)||He.vertexAlphas!==Xe||He.vertexTangents!==Ye||He.morphTargets!==ke||He.morphNormals!==rt||He.morphColors!==Mt||He.toneMapping!==Ut||He.morphTargetsCount!==St)&&(at=!0):(at=!0,He.__version=j.version);let Jt=He.currentProgram;at===!0&&(Jt=un(j,W,X));let q=!1,pe=!1,Qe=!1,Ve=Jt.getUniforms(),et=He.uniforms;if(Me.useProgram(Jt.program)&&(q=!0,pe=!0,Qe=!0),j.id!==v&&(v=j.id,pe=!0),q||y!==R){Me.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ve.setValue(B,"projectionMatrix",R.projectionMatrix),Ve.setValue(B,"viewMatrix",R.matrixWorldInverse);let Bt=Ve.map.cameraPosition;Bt!==void 0&&Bt.setValue(B,ie.setFromMatrixPosition(R.matrixWorld)),Se.logarithmicDepthBuffer&&Ve.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ve.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,pe=!0,Qe=!0)}if(X.isSkinnedMesh){Ve.setOptional(B,X,"bindMatrix"),Ve.setOptional(B,X,"bindMatrixInverse");let ut=X.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),Ve.setValue(B,"boneTexture",ut.boneTexture,Pe))}X.isBatchedMesh&&(Ve.setOptional(B,X,"batchingTexture"),Ve.setValue(B,"batchingTexture",X._matricesTexture,Pe),Ve.setOptional(B,X,"batchingIdTexture"),Ve.setValue(B,"batchingIdTexture",X._indirectTexture,Pe),Ve.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&Ve.setValue(B,"batchingColorTexture",X._colorsTexture,Pe));let Pt=$.morphAttributes;if((Pt.position!==void 0||Pt.normal!==void 0||Pt.color!==void 0)&&fe.update(X,$,Jt),(pe||He.receiveShadow!==X.receiveShadow)&&(He.receiveShadow=X.receiveShadow,Ve.setValue(B,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(et.envMap.value=Ce,et.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(et.envMapIntensity.value=W.environmentIntensity),pe&&(Ve.setValue(B,"toneMappingExposure",g.toneMappingExposure),He.needsLights&&ns(et,Qe),xe&&j.fog===!0&&se.refreshFogUniforms(et,xe),se.refreshMaterialUniforms(et,j,D,k,m.state.transmissionRenderTarget[R.id]),Kr.upload(B,Ln(He),et,Pe)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Kr.upload(B,Ln(He),et,Pe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ve.setValue(B,"center",X.center),Ve.setValue(B,"modelViewMatrix",X.modelViewMatrix),Ve.setValue(B,"normalMatrix",X.normalMatrix),Ve.setValue(B,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let ut=j.uniformsGroups;for(let Bt=0,Dn=ut.length;Bt<Dn;Bt++){let bn=ut[Bt];Ae.update(bn,Jt),Ae.bind(bn,Jt)}}return Jt}function ns(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function is(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,W,$){let j=me.get(R);j.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),me.get(R.texture).__webglTexture=W,me.get(R.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:$,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let $=me.get(R);$.__webglFramebuffer=W,$.__useDefaultFramebuffer=W===void 0};let Ul=B.createFramebuffer();this.setRenderTarget=function(R,W=0,$=0){I=R,b=W,E=$;let j=!0,X=null,xe=!1,Re=!1;if(R){let Ce=me.get(R);if(Ce.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(B.FRAMEBUFFER,null),j=!1;else if(Ce.__webglFramebuffer===void 0)Pe.setupRenderTarget(R);else if(Ce.__hasExternalTextures)Pe.rebindTextures(R,me.get(R.texture).__webglTexture,me.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ke=R.depthTexture;if(Ce.__boundDepthTexture!==ke){if(ke!==null&&me.has(ke)&&(R.width!==ke.image.width||R.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(R)}}let Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Re=!0);let Ye=me.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ye[W])?X=Ye[W][$]:X=Ye[W],xe=!0):R.samples>0&&Pe.useMultisampledRTT(R)===!1?X=me.get(R).__webglMultisampledFramebuffer:Array.isArray(Ye)?X=Ye[$]:X=Ye,A.copy(R.viewport),L.copy(R.scissor),U=R.scissorTest}else A.copy(ne).multiplyScalar(D).floor(),L.copy(ge).multiplyScalar(D).floor(),U=ve;if($!==0&&(X=Ul),Me.bindFramebuffer(B.FRAMEBUFFER,X)&&j&&Me.drawBuffers(R,X),Me.viewport(A),Me.scissor(L),Me.setScissorTest(U),xe){let Ce=me.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ce.__webglTexture,$)}else if(Re){let Ce=W;for(let Xe=0;Xe<R.textures.length;Xe++){let Ye=me.get(R.textures[Xe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Xe,Ye.__webglTexture,$,Ce)}}else if(R!==null&&$!==0){let Ce=me.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ce.__webglTexture,$)}v=-1},this.readRenderTargetPixels=function(R,W,$,j,X,xe,Re,De=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=me.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ce=Ce[Re]),Ce){Me.bindFramebuffer(B.FRAMEBUFFER,Ce);try{let Xe=R.textures[De],Ye=Xe.format,ke=Xe.type;if(!Se.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-j&&$>=0&&$<=R.height-X&&(R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+De),B.readPixels(W,$,j,X,le.convert(Ye),le.convert(ke),xe))}finally{let Xe=I!==null?me.get(I).__webglFramebuffer:null;Me.bindFramebuffer(B.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(R,W,$,j,X,xe,Re,De=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=me.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Re!==void 0&&(Ce=Ce[Re]),Ce)if(W>=0&&W<=R.width-j&&$>=0&&$<=R.height-X){Me.bindFramebuffer(B.FRAMEBUFFER,Ce);let Xe=R.textures[De],Ye=Xe.format,ke=Xe.type;if(!Se.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,rt),B.bufferData(B.PIXEL_PACK_BUFFER,xe.byteLength,B.STREAM_READ),R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+De),B.readPixels(W,$,j,X,le.convert(Ye),le.convert(ke),0);let Mt=I!==null?me.get(I).__webglFramebuffer:null;Me.bindFramebuffer(B.FRAMEBUFFER,Mt);let Ut=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Zh(B,Ut,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,rt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xe),B.deleteBuffer(rt),B.deleteSync(Ut),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,$=0){let j=Math.pow(2,-$),X=Math.floor(R.image.width*j),xe=Math.floor(R.image.height*j),Re=W!==null?W.x:0,De=W!==null?W.y:0;Pe.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Re,De,X,xe),Me.unbindTexture()};let rr=B.createFramebuffer(),rs=B.createFramebuffer();this.copyTextureToTexture=function(R,W,$=null,j=null,X=0,xe=null){xe===null&&(X!==0?(Pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=X,X=0):xe=0);let Re,De,Ce,Xe,Ye,ke,rt,Mt,Ut,Ct=R.isCompressedTexture?R.mipmaps[xe]:R.image;if($!==null)Re=$.max.x-$.min.x,De=$.max.y-$.min.y,Ce=$.isBox3?$.max.z-$.min.z:1,Xe=$.min.x,Ye=$.min.y,ke=$.isBox3?$.min.z:0;else{let Pt=Math.pow(2,-X);Re=Math.floor(Ct.width*Pt),De=Math.floor(Ct.height*Pt),R.isDataArrayTexture?Ce=Ct.depth:R.isData3DTexture?Ce=Math.floor(Ct.depth*Pt):Ce=1,Xe=0,Ye=0,ke=0}j!==null?(rt=j.x,Mt=j.y,Ut=j.z):(rt=0,Mt=0,Ut=0);let St=le.convert(W.format),He=le.convert(W.type),Lt;W.isData3DTexture?(Pe.setTexture3D(W,0),Lt=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Pe.setTexture2DArray(W,0),Lt=B.TEXTURE_2D_ARRAY):(Pe.setTexture2D(W,0),Lt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);let at=B.getParameter(B.UNPACK_ROW_LENGTH),Jt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),q=B.getParameter(B.UNPACK_SKIP_PIXELS),pe=B.getParameter(B.UNPACK_SKIP_ROWS),Qe=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ct.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ct.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Xe),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ye),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ke);let Ve=R.isDataArrayTexture||R.isData3DTexture,et=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Pt=me.get(R),ut=me.get(W),Bt=me.get(Pt.__renderTarget),Dn=me.get(ut.__renderTarget);Me.bindFramebuffer(B.READ_FRAMEBUFFER,Bt.__webglFramebuffer),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let bn=0;bn<Ce;bn++)Ve&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,me.get(R).__webglTexture,X,ke+bn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,me.get(W).__webglTexture,xe,Ut+bn)),B.blitFramebuffer(Xe,Ye,Re,De,rt,Mt,Re,De,B.DEPTH_BUFFER_BIT,B.NEAREST);Me.bindFramebuffer(B.READ_FRAMEBUFFER,null),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||me.has(R)){let Pt=me.get(R),ut=me.get(W);Me.bindFramebuffer(B.READ_FRAMEBUFFER,rr),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,rs);for(let Bt=0;Bt<Ce;Bt++)Ve?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pt.__webglTexture,X,ke+Bt):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pt.__webglTexture,X),et?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ut.__webglTexture,xe,Ut+Bt):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ut.__webglTexture,xe),X!==0?B.blitFramebuffer(Xe,Ye,Re,De,rt,Mt,Re,De,B.COLOR_BUFFER_BIT,B.NEAREST):et?B.copyTexSubImage3D(Lt,xe,rt,Mt,Ut+Bt,Xe,Ye,Re,De):B.copyTexSubImage2D(Lt,xe,rt,Mt,Xe,Ye,Re,De);Me.bindFramebuffer(B.READ_FRAMEBUFFER,null),Me.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else et?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Lt,xe,rt,Mt,Ut,Re,De,Ce,St,He,Ct.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(Lt,xe,rt,Mt,Ut,Re,De,Ce,St,Ct.data):B.texSubImage3D(Lt,xe,rt,Mt,Ut,Re,De,Ce,St,He,Ct):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xe,rt,Mt,Re,De,St,He,Ct.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xe,rt,Mt,Ct.width,Ct.height,St,Ct.data):B.texSubImage2D(B.TEXTURE_2D,xe,rt,Mt,Re,De,St,He,Ct);B.pixelStorei(B.UNPACK_ROW_LENGTH,at),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Jt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,q),B.pixelStorei(B.UNPACK_SKIP_ROWS,pe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Qe),xe===0&&W.generateMipmaps&&B.generateMipmap(Lt),Me.unbindTexture()},this.initRenderTarget=function(R){me.get(R).__webglFramebuffer===void 0&&Pe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Pe.setTextureCube(R,0):R.isData3DTexture?Pe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Pe.setTexture2DArray(R,0):Pe.setTexture2D(R,0),Me.unbindTexture()},this.resetState=function(){b=0,E=0,I=null,Me.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Sv=`
  vec3 surf=abs(cross(dFdx(vLocal),dFdy(vLocal)));
  vec2 metres=surf.y>max(surf.x,surf.z)?vec2(vLocal.x,vLocal.z):vec2(surf.x>surf.z?vLocal.z:vLocal.x,-vLocal.y);
  vec2 stoneUv=metres/uSize;
  vec3 albedo=texture2D(map,stoneUv).rgb;
  diffuseColor.rgb*=albedo;
`,wv=`
  vec3 relief=texture2D(uDetail,stoneUv).rgb;
  vec3 dp1=dFdx(-vViewPosition),dp2=dFdy(-vViewPosition);
  vec2 uv1=dFdx(stoneUv),uv2=dFdy(stoneUv);
  vec3 U=cross(dp2,normal),V=cross(normal,dp1);
  vec3 along=U*uv1.x+V*uv2.x,across=U*uv1.y+V*uv2.y;
  float scale=inversesqrt(max(1.e-15,max(dot(along,along),dot(across,across))));
  vec2 slope=(relief.rg-.5)*1.97;
  normal=normalize(normal+scale*(slope.x*along+slope.y*across)*faceDirection);
  diffuseColor.rgb*=mix(.53,1.12,relief.b);
`,Tv=`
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
`,Av=`
  float stoneAge=.47*patina(metres*.49)+.28*patina(metres*.12)+.25*patina(metres*3.1);
  diffuseColor.rgb*=mix(vec3(.55,.53,.52),vec3(1.43,1.41,1.49),stoneAge);
  float moisture=1.-smoothstep(.0,1.34,vLocal.y+stoneAge*.68);
  diffuseColor.rgb*=1.-moisture*.44;
  diffuseColor.rgb*=mix(vec3(.79,.88,1.11),vec3(1.07,1.02,.92),smoothstep(.19,.87,vColor.r));
`,Ev=`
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
`,Cv=`
  vec2 floorUv=clamp((vLocal.xz-uExtent.xy)/uExtent.zw,0.,1.);
  vec3 shadowMapValue=texture2D(uGround,floorUv).rgb;
  float aoGround=clamp(shadowMapValue.g,.12,1.);
  diffuseColor.rgb*=mix(vec3(.036,.073,.102),vec3(1.05),aoGround*aoGround);
`,Rv=`
  float gloss=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);
  vec3 polish=vec3(.094,.133,.16)*(.36+.34*wear+.34*tileID);
  outgoingLight+=aoGround*(caustic*(.27+.54*diffuseColor.rgb)+polish*gloss*(1.-line));
`,Iv=`
  float brush=patina(vLocal.xz*.32);
  float wet=smoothstep(.37,.84,.79*brush+.21*patina(vLocal.xz*1.41));
  diffuseColor.rgb*=1.08-.31*wet;
`,Pv=`
  float shine=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.8);
  vec3 reflected=mix(vec3(.16,.233,.325),vec3(.048,.068,.142),uMode);
  float pools=shadowMapValue.b;
  outgoingLight+=aoGround*shine*(.04+wet*.91)*reflected;
  outgoingLight+=uMode*aoGround*pools*vec3(1.,.51,.155)*(.025+diffuseColor.rgb*1.49+shine*(.035+wet*.22));
`,Lv=`
  float depth=min(abs(vLocal.x+65.),abs(vLocal.z-20.));
  float landmark=(1.-smoothstep(25.,31.,abs(vLocal.z)))*(1.-smoothstep(57.,78.,abs(vLocal.x)));
  float column=mix(vLocal.x,vLocal.z,step(abs(vLocal.x+65.),abs(vLocal.z-19.)));
  float spread=max(.71,.8+.084*vLocal.y);
  float dist=abs(mod(column+5.23,9.95)-4.975)/spread;
  float pool=exp(-dist*dist*.49)*smoothstep(-2.,4.,vLocal.y);
  float taper=exp(-max(.0,vLocal.y-11.)*.035);
  float wash=(.25+1.12*pool)*taper*(.5+.5*landmark);
  outgoingLight+=diffuseColor.rgb*uMode*vec3(1.98,1.08,.38)*wash*(.69+.31*stoneAge);
`,Dv=`
  float lift=.5+.5*smoothstep(1.,23.,vLocal.y);
  float stripe=sin(.59*(vLocal.x+.55*vLocal.y)+1.2);
  float bright=pow(abs(stripe),3.)*lift;
  float shade=smoothstep(0.,6.,vLocal.y);
  outgoingLight*=mix(vec3(.63,.78,1.05),vec3(1.02,1.02,1.10),shade);
  outgoingLight+=diffuseColor.rgb*(vec3(.19,.217,.34)*bright+vec3(.098,.082,.062)*lift);
`,Uv=`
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
`,Nv=`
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
`,Fv=`
  float warp=sin(vLocal.x*446.)*sin(vLocal.z*411.);
  float visible=1.-smoothstep(1.5,4.,length(cameraPosition-vLocal));
  float fibres=sin((vLocal.x+vLocal.z)*81.);
  diffuseColor.rgb*=.95+visible*(.19*warp+.08*fibres);
`,Bv=`
  vec2 grainUv=metres*vec2(1.1,13.);
  float woodgrain=patina(grainUv+patina(metres*2.7)*1.5);
  diffuseColor.rgb*=.76+.74*woodgrain;
  diffuseColor.rgb+=vec3(.019,.007,.002)*woodgrain;
`;function Lf(i,e,t,n,r,s,o,a){let c=a==="street"||a==="aisle";a&&(i.customProgramCacheKey=()=>a+Number(r.interior)+ +!!n,i.onBeforeCompile=l=>{l.vertexShader=`varying vec3 vLocal;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vLocal=position;`),l.fragmentShader=Tv+l.fragmentShader,Object.assign(l.uniforms,{uSize:{value:o},uMode:t});let u=o?Sv:"",h="";a==="lancet"?(u="#include <map_fragment>",h=Uv):a==="glass"?(l.vertexShader=`varying vec2 vGameUv;
`+l.vertexShader.replace("vLocal=position;","vLocal=position;vGameUv=uv;"),l.fragmentShader=`varying vec2 vGameUv;
`+l.fragmentShader,h=Nv):a==="seat"?u=Fv:a==="timber"?u+=Bv:a==="jaumont"?(u+=Av,h=r.interior?Dv:Lv):c?(l.uniforms.uExtent={value:r.extent},l.uniforms.uGround={value:r.floor},l.fragmentShader=`uniform sampler2D uGround;uniform vec4 uExtent;
`+l.fragmentShader,u+=Cv,a==="aisle"?(l.uniforms.uPrism={value:r.prism},l.fragmentShader=`uniform sampler2D uPrism;
`+l.fragmentShader,u+=Ev,h=Rv):(u+=Iv,h=Pv),s.apply(l)):a.startsWith("flag")&&(l.vertexShader=`varying vec2 vGameUv;
`+l.vertexShader.replace("vLocal=position;","vLocal=position;vGameUv=uv;"),l.fragmentShader=`varying vec2 vGameUv;
`+l.fragmentShader,u=e==="FlagTex_France"?"diffuseColor.rgb*=vGameUv.x<.333?vec3(.022,.095,.35):vGameUv.x>.666?vec3(.73,.03,.068):vec3(1.);":"diffuseColor.rgb*=vGameUv.x<.5?vec3(.985):vec3(.018);"),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",u).replace("#include <opaque_fragment>",h+`
#include <opaque_fragment>`),n&&(l.uniforms.uDetail={value:n},l.fragmentShader=`uniform sampler2D uDetail;
`+l.fragmentShader.replace("#include <normal_fragment_maps>",wv))})}var _n=Uint8Array,Qr=Uint16Array,zv=Int32Array,Df=new _n([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Uf=new _n([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ov=new _n([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Nf=function(i,e){for(var t=new Qr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new zv(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Ff=Nf(Df,2),Bf=Ff.b,kv=Ff.r;Bf[28]=258,kv[258]=28;var zf=Nf(Uf,0),Vv=zf.b,yM=zf.r,lu=new Qr(32768);for(_t=0;_t<32768;++_t)_i=(_t&43690)>>1|(_t&21845)<<1,_i=(_i&52428)>>2|(_i&13107)<<2,_i=(_i&61680)>>4|(_i&3855)<<4,lu[_t]=((_i&65280)>>8|(_i&255)<<8)>>1;var _i,_t,fo=(function(i,e,t){for(var n=i.length,r=0,s=new Qr(e);r<n;++r)i[r]&&++s[i[r]-1];var o=new Qr(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new Qr(1<<e);var c=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],u=e-i[r],h=o[i[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[lu[h]>>c]=l}else for(a=new Qr(n),r=0;r<n;++r)i[r]&&(a[r]=lu[o[i[r]-1]++]>>15-i[r]);return a}),po=new _n(288);for(_t=0;_t<144;++_t)po[_t]=8;var _t;for(_t=144;_t<256;++_t)po[_t]=9;var _t;for(_t=256;_t<280;++_t)po[_t]=7;var _t;for(_t=280;_t<288;++_t)po[_t]=8;var _t,Of=new _n(32);for(_t=0;_t<32;++_t)Of[_t]=5;var _t;var Gv=fo(po,9,1);var Hv=fo(Of,5,1),ou=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Zn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},au=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Wv=function(i){return(i+7)/8|0},Xv=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new _n(i.subarray(e,t))};var qv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Jn=function(i,e,t){var n=new Error(e||qv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Jn),!t)throw n;return n},Yv=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new _n(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new _n(r*3));var l=function(ae){var Ge=t.length;if(ae>Ge){var B=new _n(Math.max(Ge*2,ae));B.set(t),t=B}},u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,_=e.d,x=e.m,p=e.n,m=r*8;do{if(!d){u=Zn(i,h,1);var M=Zn(i,h+1,3);if(h+=3,M)if(M==1)d=Gv,_=Hv,x=9,p=5;else if(M==2){var b=Zn(i,h,31)+257,E=Zn(i,h+10,15)+4,I=b+Zn(i,h+5,31)+1;h+=14;for(var v=new _n(I),y=new _n(19),A=0;A<E;++A)y[Ov[A]]=Zn(i,h+A*3,7);h+=E*3;for(var L=ou(y),U=(1<<L)-1,P=fo(y,L,1),A=0;A<I;){var N=P[Zn(i,h,U)];h+=N&15;var S=N>>4;if(S<16)v[A++]=S;else{var C=0,k=0;for(S==16?(k=3+Zn(i,h,3),h+=2,C=v[A-1]):S==17?(k=3+Zn(i,h,7),h+=3):S==18&&(k=11+Zn(i,h,127),h+=7);k--;)v[A++]=C}}var D=v.subarray(0,b),G=v.subarray(b);x=ou(D),p=ou(G),d=fo(D,x,1),_=fo(G,p,1)}else Jn(1);else{var S=Wv(h)+4,g=i[S-4]|i[S-3]<<8,w=S+g;if(w>r){c&&Jn(0);break}a&&l(f+g),t.set(i.subarray(S,w),f),e.b=f+=g,e.p=h=w*8,e.f=u;continue}if(h>m){c&&Jn(0);break}}a&&l(f+131072);for(var Z=(1<<x)-1,ne=(1<<p)-1,ge=h;;ge=h){var C=d[au(i,h)&Z],ve=C>>4;if(h+=C&15,h>m){c&&Jn(0);break}if(C||Jn(2),ve<256)t[f++]=ve;else if(ve==256){ge=h,d=null;break}else{var Oe=ve-254;if(ve>264){var A=ve-257,be=Df[A];Oe=Zn(i,h,(1<<be)-1)+Bf[A],h+=be}var J=_[au(i,h)&ne],re=J>>4;J||Jn(3),h+=J&15;var G=Vv[re];if(re>3){var be=Uf[re];G+=au(i,h)&(1<<be)-1,h+=be}if(h>m){c&&Jn(0);break}a&&l(f+131072);var ie=f+Oe;if(f<G){var ye=s-G,ue=Math.min(G,ie);for(ye+f<0&&Jn(3);f<ue;++f)t[f]=n[ye+f]}for(;f<ie;++f)t[f]=t[f-G]}}e.l=d,e.p=ge,e.b=f,e.f=u,d&&(u=1,e.m=x,e.d=_,e.n=p)}while(!u);return f!=t.length&&o?Xv(t,0,f):t.subarray(0,f)};var Zv=new _n(0);var Jv=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Jn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},$v=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function kf(i,e){var t=Jv(i);return t+8>i.length&&Jn(6,"invalid gzip data"),Yv(i.subarray(t,-8),{i:2},e&&e.out||new _n($v(i)),e&&e.dictionary)}var Kv=typeof TextDecoder<"u"&&new TextDecoder,jv=0;try{Kv.decode(Zv,{stream:!0}),jv=1}catch{}var Vf=i=>document.getElementById("data-"+i);async function mo(i){let e=Vf(i);if(!e){let r=await fetch("./"+i);if(!r.ok)throw new Error("Donn\xE9es absentes \xB7 "+i);return new Uint8Array(await r.arrayBuffer())}let t=atob(e.textContent.trim()),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n}async function yi(i){let e=await mo(i+".gz"),t=e[0]===31&&e[1]===139?kf(e):e,r=4+new DataView(t.buffer,t.byteOffset,t.byteLength).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,r)));function o(a,[c,l]){return new a(t.buffer,t.byteOffset+r+c,l)}return{data:s,a:o}}async function Gf(i){let e="textures/"+i+".webp",t=Vf(e);return t?"data:image/webp;base64,"+t.textContent.trim():"./"+e}function Qv(i,e,t,n,r){let s=e.length/3,o=new io,a=new an(1,1);o.index=a.index,o.setAttribute("position",a.getAttribute("position")),o.setAttribute("where",new Di(e,3)),o.instanceCount=s;let c=new rn({uniforms:{uMode:n,uTick:r,church:{value:Number(t)}},depthWrite:!1,transparent:!0,blending:ni,side:pt,vertexShader:`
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
    }`}),l=new je(o,c);return l.frustumCulled=!1,l.renderOrder=3,i.add(l),l}function e_(i){let e=new dt({color:5319963,shininess:16,specular:7753792}),t=new dt({color:15312461,shininess:47,specular:16373624}),n=[],r=[],s=new Zt,o=new Ze,a=new z,c=new z;function l(u,h,f,d,_,x){a.set(h,(d+_)/2,f),c.set(x,_-d,x),u.push(o.compose(a,s,c).clone())}for(let u of[-1.25,-.66,0,.66,1.25]){let h=-8+Math.sin(u)*1.055,f=6.12+Math.cos(u)*1.055;l(n,h,f,3.8,6.23,.084);for(let d of[4.1,4.32,5.86,6.02])l(r,h,f,d-.028,d+.028,.123),l(n,h,f,d+.028,d+.09,.15)}l(n,-8,6.12,6.72,9.23,.108);for(let[u,h]of[[.27,8.52],[.49,7.83],[.75,7.25],[1.68,6.08]])l(r,-8,6.12,h-.04,h+.03,u);for(let[u,h]of[[n,e],[r,t]]){let f=new An(new En(.96,1,1,16),h,u.length);u.forEach((d,_)=>f.setMatrixAt(_,d)),i.add(f)}}function t_(i,e){let t=21,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=[];for(let a=0;a<2400;a++)r.push(-54+n()*74,.48+n()*12,n()*22-11);let s=new gt;s.setAttribute("position",new $e(r,3));let o=new rn({depthWrite:!1,transparent:!0,blending:ni,uniforms:{uTick:e},vertexShader:`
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
      void main(){gl_FragColor=vec4(1.,.86,.55,alpha*(1.-smoothstep(.0,.49,length(gl_PointCoord-.5))));}`});i.add(new Ns(s,o))}async function Hf(i,e,t,n){let r=e==="nef",[{data:s,a:o},a,c]=await Promise.all([yi(e+"-lumiere"),n(e+"-ombre"),r?n("reflets"):null]);a.colorSpace=vn,a.wrapS=a.wrapT=jn;let l={value:0},u=new lt(...s.extent),h=Qv(i,o(Float32Array,s.flares),r,t,l);r&&(e_(i),t_(i,l));let f=matchMedia("(prefers-reduced-motion: reduce)").matches;return{interior:r,floor:a,prism:c,extent:u,tick:l,frame(d){l.value=f?0:d,h.visible=r||t.value>0}}}var yt=(i,e,t,n)=>Math.hypot(i-t,e-n),ot=(i,e,t)=>Math.max(e,Math.min(t,i)),Et=(i,e,t,n)=>e+(i-e)*Math.exp(-t*n),Rn=i=>Math.atan2(Math.sin(i),Math.cos(i)),si=(i,e,t,n)=>i+Rn(e-i)*(1-Math.exp(-t*n));async function Wf(i){let{data:e,a:t}=await yi(i+"-sol"),n=t(Uint8Array,e.clearance),r=t(Int16Array,e.alt),s=1/e.step,o=(x,p)=>{let m=Math.round((x-e.x)*s),M=Math.round((p-e.z)*s);return m<0||M<0||m>=e.w||M>=e.h?-1:m+M*e.w},a=(x,p)=>!!n[o(x,p)];function c(x,p){let m=ot((x-e.x)*s,0,e.w-1.001),M=ot((p-e.z)*s,0,e.h-1.001),S=Math.floor(m)+Math.floor(M)*e.w,g=m%1,w=M%1;return((1-w)*(r[S]*(1-g)+r[S+1]*g)+w*(r[S+e.w]*(1-g)+r[S+1+e.w]*g))*.001}function l(x,p,m){let M=Math.max(1,Math.ceil(Math.hypot(p,m)*s*2));p/=M,m/=M;for(let S=0;S<M;S++){let g=x.x+p,w=x.z+m;a(g,w)?(x.x=g,x.z=w):a(x.x,w)&&(!a(g,x.z)||Math.abs(m)>Math.abs(p))?x.z=w:a(g,x.z)&&(x.x=g)}}function u(x,p,m,M,S){for(let g=.08;g<S;g+=e.step*.72)if(!a(x+m*g,p+M*g))return Math.max(.26,g+.042);return S}let h=-1,f,d;function _(x,p,m,M){let S=o(x,p),g=o(m,M);if(!n[g]||!n[S])return[m,M];let w=[1,-1,e.w,-e.w,e.w+1,e.w-1,-e.w+1,-e.w-1];if(h!==g){h=g,f??=new Uint8Array(n.length),d??=new Int32Array(n.length),f.fill(0),f[g]=9,d[0]=g;let A=0,L=1;for(;A<L;){let U=d[A++];for(let P=0;P<w.length;P++){let N=U+w[P];f[N]||!n[N]||P>=4&&(!n[U+Math.sign(w[P])*e.w]||!n[U+(w[P]%e.w===0?0:P%2?-1:1)])||(d[L++]=N,f[N]=P+1)}}}let b=A=>[e.x+A%e.w*e.step,e.z+Math.floor(A/e.w)*e.step],E=[m,M],I=S,v=!0,y=Math.ceil(yt(x,p,m,M)*s*1.35);for(let A=1;A<y;A++)if(!a(x+(m-x)*A/y,p+(M-p)*A/y)){v=!1;break}if(v)return E;for(let A=1;A<=Math.ceil(4*s)&&I!==g&&f[I];A++){let L=f[I]-1;if(I-=w[L],A%3!==0)continue;let[U,P]=b(I),N=!0;for(let C=1;C<A;C++)if(!a(x+(U-x)*C/A,p+(P-p)*C/A)){N=!1;break}if(!N)break;E=[U,P]}return E}return{motion:l,clear:a,height:c,guidance:_,camera:u}}function qf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new gt,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let _=0;_<d.count;++_)h.push(d.getX(_)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in s){let h=Xf(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let _=Xf(d);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(_)}}return c}function Xf(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new bt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let _=0;_<t;_++){let x=u.getComponent(f,_);a.setComponent(f+h,_,x)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var Al=["le ruban bleu marine","le ruban orange","le ruban bleu ciel","la collerette pliss\xE9e bleu marine","la collerette pliss\xE9e orange","le m\xE9daillon Ambassadog"],n_=2042972,i_=16750648,r_=12178143,cu=(i,e=0)=>new dt({color:i,emissive:e,specular:9079434,shininess:55,side:pt});function s_(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.fillStyle="#fbfaf6",e.fillRect(0,0,256,256),e.strokeStyle="#f6c84c",e.lineWidth=7,e.lineJoin="round",e.beginPath(),e.moveTo(96,58),e.lineTo(104,32),e.lineTo(118,48),e.lineTo(128,28),e.lineTo(138,48),e.lineTo(152,32),e.lineTo(160,58),e.closePath(),e.stroke(),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#1f2c5c",e.font="italic 600 30px Georgia,serif",e.fillText("Les",128,80),e.font="800 40px system-ui,sans-serif",e.fillText("Ambassa",118,118),e.fillStyle="#f3a531",e.font="italic 800 44px Georgia,serif",e.fillText("dogs",166,154),e.fillStyle="#1f2c5c";for(let[n,r,s]of[[76,178,11],[59,161,6],[71,152,6],[83,152,6],[95,161,6]])e.beginPath(),e.arc(n,r,s,0,7),e.fill();e.font="700 30px system-ui,sans-serif",e.fillText("METZ",140,206);let t=new jt(i);return t.colorSpace=xt,t}function Yf(i,e,t,n=.003){let r=[],s=2*Math.PI*(i+e)/2/t*1.25;for(let a=0;a<t;a++){let c=2*Math.PI*a/t,l=(i+e)/2,u=new Li(s,e-i,.0035);u.rotateY((a%2?1:-1)*.42),u.rotateZ(c-Math.PI/2),u.translate(Math.cos(c)*l,Math.sin(c)*l,n*(a%2)),r.push(u)}let o=qf(r);for(let a of r)a.dispose();return o}function Zf(i,e){let t=new Vr;return t.moveTo(-i/2,0),t.lineTo(i/2,0),t.lineTo(i/2,-e),t.lineTo(0,-e+i*.8),t.lineTo(-i/2,-e),t.closePath(),new Ks(t)}function Tl(i,{navy:e=!0,orange:t=!0,centre:n=!0,ribbons:r=[0,1,2]}={},s){let o=new ft,a=(l,u,h=0)=>{let f=new je(l,u);return f.position.z=h,f.castShadow=!0,o.add(f),f};e&&a(Yf(.62*i,i,24,.003*i/.045),s.navy,0),t&&a(Yf(.5*i,.8*i,20,.003*i/.045),s.orange,.005*i/.045),n&&(a(new Xn(.5*i,.07*i,8,32),s.navy,.008*i/.045),a(new ei(.47*i,32),s.badge,.0095*i/.045),a(new ei(.47*i,32),s.navy,-.001*i/.045).rotation.y=Math.PI);let c=[s.navy,s.orange,s.sky];for(let[l,u]of r.entries()){let h=a(Zf(.27*i,(2-.18*u)*i),c[u],-.004*i/.045-l*8e-4);h.position.set((u-1)*.18*i,-.55*i,h.position.z),h.rotation.z=(u-1)*.13,(o.userData.ribbons??=[]).push(h)}return o.userData.ribbons??=[],o}function Jf(){let i=new dt({map:s_(),specular:2236962,shininess:25});return{navy:cu(n_),orange:cu(i_),sky:cu(r_),badge:i}}var uu={position:[.1276,-.0151,0],quaternion:[.0043,.7071,-.0043,.7071],ribbonLean:.6};function $f(i){let e=i.getObjectByName("Collerette"),t=Jf(),n=Tl(.04,{},t);for(let o of n.userData.ribbons)o.rotation.x=uu.ribbonLean;n.position.fromArray(uu.position),n.quaternion.fromArray(uu.quaternion),e.add(n);let r=null,s=[t.navy,t.orange,t.sky,t.badge];return{show(o){o!==r&&(r=o,n.visible=o)},shine(o){for(let a of s)a.emissive.setHex(0).lerp(new Be(16765562),o*.55)},visible:()=>!!r}}function Kf(i){let e=Jf(),t=.11;if(i<3){let n=new ft,r=[e.navy,e.orange,e.sky][i],s=new je(new Xn(.045,.012,6,28),r);s.scale.set(1,1.25,.3),s.position.y=.04,n.add(s);for(let o of[-1,1]){let a=new je(Zf(.032,.13),r);a.position.set(o*.018,0,0),a.rotation.z=o*.32,n.add(a)}return n}return i===3?Tl(t,{orange:!1,centre:!1,ribbons:[]},e):i===4?Tl(t*.8,{navy:!1,centre:!1,ribbons:[]},e):Tl(t,{navy:!1,orange:!1,ribbons:[]},e)}var Mi=[{name:"place",label:"Place d\u2019Armes",short:"La place",home:[-45,48,-.394],finds:[[-38.3,45.22],[-26,37.4],[-73.3,6.6]],gate:[-72.8,0],ambassadog:[[-12,60.4],[22,52],[-90,-14]]},{name:"nef",label:"Cath\xE9drale Saint-\xC9tienne",short:"La nef",home:[-52.25,0,0],finds:[[-43.5,0],[-38,-11.2],[1.5,0]],gate:[-56,0],ambassadog:[[-30,-8.5],[8,14],[8,-14]],meet:[18,0]}];function o_(){let i=document.createElement("canvas");i.width=i.height=192;let e=i.getContext("2d");e.translate(96,96);let t=e.createRadialGradient(0,0,0,0,0,96);t.addColorStop(0,"rgba(255,235,144,.92)"),t.addColorStop(.32,"rgba(255,191,44,.53)"),t.addColorStop(.7,"rgba(249,152,45,.13)"),t.addColorStop(1,"rgba(255,161,46,0)"),e.fillStyle=t,e.fillRect(-96,-96,192,192);let n=new jt(i);return n.colorSpace=xt,n}function jf(i,e,t,n=!1){let r=n===2,s=Mi[e],o=[],a=new dt({color:16361001,emissive:10439947,specular:16770758,shininess:30}),c=new At({color:16773048}),l=new At({color:9323800}),u=new En(.129,.129,.034,40).rotateX(Math.PI/2),h=new Xn(.124,.009,6,40),f=new Qt(1,12,8),d=new $s(.193,.201,36).rotateX(-Math.PI/2),_=new Qn({map:o_(),transparent:!0,opacity:.76,depthWrite:!1,blending:ni}),x=new Js(.012,0);function p(L,U,P,N=0,C=0,k=0){let D=new je(U,P);return D.position.set(N,C,k),L.add(D),D}let m=L=>{let[U,P]=L;if(i.nav.clear(U,P))return L;for(let N=.1;N<=4;N+=.1)for(let C=0;C<32;C++){let k=U+N*Math.cos(C*Math.PI/16),D=P+N*Math.sin(C*Math.PI/16);if(i.nav.clear(k,D))return[k,D]}throw new Error("Rep\xE8re inaccessible \xB7 "+L.join(" "))},M=new dt({color:16758049,emissive:9449472,specular:16771703,shininess:22}),S=new qn({color:7850041,emissive:1189892}),g=new qn({color:6765856}),w=new Qt(.129,28,21),b=w.attributes.position,E=[];for(let L=0;L<b.count;L++){let U=new Be(16738625).lerp(new Be(16777165),kt.clamp(.56+b.getY(L)*3+b.getX(L)*3,0,1));E.push(U.r,U.g,U.b)}w.setAttribute("color",new $e(E,3)),M.vertexColors=!0;for(let[L,U]of(r?s.ambassadog:n>=3||n&&e?[]:s.finds).entries()){let[P,N]=m(U),C=new ft,k=new ft;if(C.name=r?"Cocarde \xB7 "+Al[L+e*3]:(n?"Mirabelle ":"M\xE9daille ")+(1+L+e*3),C.position.set(P,i.nav.height(P,N)+.021,N),i.root.add(C),C.add(k),r)k.add(Kf(L+e*3));else if(n){let ne=p(k,w,M);ne.scale.y=1.09;let ge=p(k,new En(.007,.009,.094,9),g,.012,.165,0);ge.rotation.z=-.31;let ve=p(k,f,S,-.048,.19,0);ve.scale.set(.088,.032,.05),ve.rotation.z=-.36,ve.rotation.x=.54}else p(k,u,a);for(let ne of n?[]:[-1,1]){p(k,h,c,0,0,ne*.018);for(let[ge,ve,Oe,be]of[[0,-.027,.049,.04],[-.056,.016,.018,.024],[-.022,.052,.017,.024],[.022,.052,.017,.024],[.056,.016,.018,.024]]){let J=p(k,f,l,ge,ve,ne*.019);J.scale.set(Oe,be,.006),J.rotation.z=-ge*6}}let D=p(C,d,new At({color:16764531,side:pt,transparent:!0,opacity:.87})),G=new gi(_);C.add(G),G.scale.setScalar(.85);let Z=Array.from({length:6},()=>p(C,x,c));o.push({key:L+e*3,x:P,z:N,g:C,coin:k,halo:G,circle:D,sparks:Z})}function I(L){for(let{key:U,g:P,coin:N,halo:C,circle:k,sparks:D}of o){if(P.visible=!t.has(U),!P.visible)continue;let G=L+U*.73;C.position.y=N.position.y=.36+.045*Math.sin(G*2.7),N.rotation.y=G*1.83,k.scale.setScalar(1+Math.sin(3*G)*.12);for(let[Z,ne]of D.entries()){let ge=G*2+Z*2.4;ne.position.set(Math.cos(ge)*.168,.35+.21*Math.sin(ge*.68),Math.sin(ge)*.17),ne.scale.setScalar(.66+.57*Math.sin(G*4+Z)),ne.scale.y*=1.53}}}let v=m(s.gate);function y(L,U){if(n===1&&e===1)return{x:-38,z:0,key:-2,dist:yt(L,U,-38,0)};if(r&&e===1&&o.every(C=>t.has(C.key))){let[C,k]=s.meet;return{x:C,z:k,key:-2,dist:yt(L,U,C,k)}}let P=null,N=1/0;for(let C of o){if(t.has(C.key))continue;let k=yt(C.x,C.z,L,U);k<N&&(P=C,N=k)}return P?{x:P.x,z:P.z,key:P.key,dist:N}:{x:v[0],z:v[1],key:-1,dist:yt(L,U,...v)}}function A(){_.map.dispose();for(let{g:L}of o)L.traverse(U=>{for(let P of[U.material].flat())P?.map?.dispose()})}return{animate:I,nearest:y,items:o,gate:v,dispose:A}}function a_(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.scale(2,2);function n(o,a,c,l,u){t.save(),t.translate(o,a),t.rotate(c);let h=112+Math.floor(143*i());t.fillStyle="rgb("+h+","+h+","+h+")",t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-u,-l*.18,-u*.4,-l*.88,0,-l),t.bezierCurveTo(u*.64,-l*.63,u*.81,-l*.23,0,0),t.fill(),t.beginPath(),t.moveTo(0,0),t.lineTo(0,-l*.88),t.strokeStyle="rgba(255,235,173,.34)",t.lineWidth=.85,t.stroke(),t.restore()}function r(o,a,c,l,u){let h=u?5:7,f=o,d=a;for(let _=1;_<=h;_++){c+=.27*(i()-.5);let x=f+Math.sin(c)*l/h,p=d-Math.cos(c)*l/h;t.strokeStyle=u?"#8f865b":"#65533d",t.lineWidth=(1.2+1.9*(1-_/h))*(u?.63:1),t.beginPath(),t.moveTo(f,d),t.lineTo(x,p),t.stroke();for(let m of[-1,1]){let M=c+m*(.4+.84*i());u===0&&_!==h?r(x,p,M,46+53*i()-_*3,1):(n(x,p,M,16+17*i(),10+8*i()),i()<.74&&n(f,d,M+.7*m,13+16*i(),9+7*i()))}f=x,d=p}n(f,d,c,22,17)}r(128,251,-.11,198,0),r(132,247,.41,154,0);let s=new jt(e);return s.colorSpace=xt,s}function Qf(i,e,t){if(!e.length)return;let n=147,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),s=a_(r),o=(...d)=>new z(...d),a=d=>new Be(d),c=o(0,1,0),l=new Zt,u=new Zt,h=new En(.6,1,1,6,1,!0).toNonIndexed(),f=new Ys(1,1);for(let d of[2,3]){let w=function(L,U,P,N,C=1){L.p.push(U.x,U.y,U.z),L.n.push(P.x,P.y,P.z),L.c.push(N.r*C,N.g*C,N.b*C)},b=function(L,U,P){let N=U.clone().sub(L),C=N.length(),k=L.clone().lerp(U,.5);u.setFromUnitVectors(c,N.normalize());let D=o(),G=o(),Z=h.attributes.position;for(let ne=0;ne<Z.count;ne++)D.fromBufferAttribute(Z,ne).multiply(o(P,C,P)).applyQuaternion(u).add(k),G.fromBufferAttribute(h.attributes.normal,ne).applyQuaternion(u),w(M,D,G,a(5323050),.72+.35*r())},E=function(L,U,P){let N=f.attributes.position,C=o(),k=o(),D=o(U,.89*U,U);for(let G=0;G<N.count;G++)C.fromBufferAttribute(N,G),k.copy(C),C.multiply(D).multiplyScalar(1+.12*Math.sin(C.x*17+C.y*23-C.z*11)).add(L),k.addScaledVector(C.clone().sub(p).normalize(),.75).normalize(),w(M,C,k,P,.72+.18*r()+.18*k.y)},I=function(L,U,P,N,C){l.setFromUnitVectors(c,U);let k=o(1,0,0).applyQuaternion(l).applyAxisAngle(U,Math.PI*r()).multiplyScalar(P);for(let[D,G]of[[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]]){let Z=L.clone().addScaledVector(k,D-.5).addScaledVector(U,(G-.35)*N),ne=Z.clone().sub(p).normalize().lerp(U,.32).normalize();w(S,Z,ne,C,.56+G*.62),S.uv.push(D,G)}},y=function(L,U){let P=new gt;for(let[C,k]of[["position",L.p],["color",L.c],["normal",L.n],["uv",L.uv]])k&&P.setAttribute(C,new $e(k,C==="uv"?2:3));let N=new An(P,U,g.length);for(let[C,[k,D]]of g.entries())N.setMatrixAt(C,k),N.setColorAt(C,D);N.castShadow=!0,N.receiveShadow=!0,i.add(N)},_=e.filter(L=>L[0]===d);if(!_.length)continue;let x=d===2,p=o(0,x?4.12:.38,0),m=x?1.87:.59,M={p:[],c:[],n:[]},S={p:[],c:[],n:[],uv:[]},g=_.map(([,L,U,P,N,C,k])=>[new Ze().makeRotationY(r()*Math.PI*2).scale(o(N*(.96+.12*r()),C*(.9+.23*r()),k*(.95+.13*r()))).setPosition(L,U,P),new Be().setRGB(.82+.34*r(),.91+.19*r(),.83+.18*r())]);if(x){b(o(0,-.55,0),o(.08,3.8,.08),.158);for(let L=0;L<9;L++){let U=2.4*L,P=o(.05,1.72+.18*L,.04),N=o(Math.cos(U)*.67,2.55+.18*L,Math.sin(U)*.67);b(P,N,.093);for(let C of[-1,1])b(N,o(Math.cos(U+C*.31)*1.31,N.y+.68+r()*.44,Math.sin(U+C*.31)*1.31),.049)}}E(p,m*.61,a(1783330));let v=x?42:16;for(let L=0;L<v;L++){let U=2*(L+.54)/v-1,P=2.399963*L+r()*.34,N=Math.sqrt(1-U*U),C=o(N*Math.cos(P),U*(x?1.19:.76),N*Math.sin(P)),k=C.clone().multiplyScalar(m*(.71+.2*r())).add(p),D=m*(.21+.19*r()),G=a(1653033).lerp(a(9218619),.22+.14*U+.12*r());(x||L%2===0)&&E(k,D*.64,G);let Z=C.normalize();for(let ne=0;ne<(x?12:6);ne++){let ge=o(r()*2-1,r()*2-1,r()*2-1).normalize(),ve=Z.clone().addScaledVector(ge,1.42).normalize(),Oe=k.clone().addScaledVector(ge,D*.83).addScaledVector(Z,D*.56),be=m*(.39+.264*r()),J=a(2647622).lerp(a(12962373),.1+U*.12+.4*r());I(Oe,ve,be,be*(.88+.23*r()),J)}}y(M,new qn({vertexColors:!0}));let A=new qn({vertexColors:!0,map:s,alphaTest:.39,side:pt});A.onBeforeCompile=L=>{L.uniforms.uBreeze=t,L.vertexShader=`uniform float uBreeze;
`+L.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       vec3 place=instanceMatrix[3].xyz;
       transformed.x+=.025*uv.y*uv.y*sin(position.y*3.+position.x*1.6+uBreeze*1.63+place.z*.5);
       transformed.z+=.012*uv.y*uv.y*cos(uBreeze*1.57+place.x+position.z*2.);
     `),L.fragmentShader=L.fragmentShader.replace("#include <opaque_fragment>",`
       outgoingLight+=diffuseColor.rgb*vec3(.11,.15,.087);
       #include <opaque_fragment>
     `)},y(S,A)}h.dispose(),f.dispose()}function ed(i,e){let n=[[-34.02,52.74],[-32.84,52.95],[-33.46,51.92],[-31.35,51.35],[-44.84,40.93],[-43.62,39.61],[-42.55,40.25],[-78.7,3.54],[-79.65,4.35]].filter(p=>e.clear(...p)).map(([p,m],M)=>({x:p,z:m,ox:p,oz:m,heading:M*4.283,seed:M*.917,fly:-1,rest:0,walk:0,ground:e.height(p,m)})),r=new An(new Qt(1,10,7),new dt({color:16777215,specular:2105641,shininess:16}),34*n.length);r.frustumCulled=!1,r.receiveShadow=!0;let s=new An(new an(1,1).rotateX(-Math.PI/2),new At({color:1644324,transparent:!0,opacity:.57,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),n.length);s.material.onBeforeCompile=p=>{p.vertexShader=`varying vec2 vFeet;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFeet=uv;`),p.fragmentShader=`varying vec2 vFeet;
`+p.fragmentShader.replace("#include <opaque_fragment>",`
       diffuseColor.a*=1.-smoothstep(.06,.51,distance(vFeet,vec2(.5)));
       #include <opaque_fragment>
     `)},s.frustumCulled=!1,i.add(r,s);let o=new Nt,a=new Nt,c=new Ze,l=new Be,u=0,h=0,f=0;function d(p,m,M,S,g,w,b,E=0,I=0,v=0){o.position.set(p,m,M),o.scale.set(S,g,w),o.rotation.set(v,I,E,"YXZ"),o.updateMatrix(),c.multiplyMatrices(a.matrix,o.matrix),r.setMatrixAt(h,c),u||r.setColorAt(h,l.set(b)),h++}function _(p,m,M,S){let g=Math.atan2(p.z-m.z,p.x-m.x);for(let w=0;w<14;w++){let b=(w%2?-1:1)*w*.265+.36*Math.sin(p.seed*3),E=g+b,I=4.9+1.94*Math.cos(p.seed*3.47),v=p.x+Math.cos(E)*I,y=p.z+Math.sin(E)*I;if(yt(v,y,p.ox,p.oz)>11||!e.clear(v,y))continue;let A=!0;for(let L=1;L<10;L++)e.clear(p.x+(v-p.x)*L/10,p.z+(y-p.z)*L/10)||(A=!1);if(A){p.startX=p.x,p.startZ=p.z,p.tx=v,p.tz=y,p.a=E,p.fly=M+.026*S+.044*(1+Math.cos(p.seed*7)),p.duration=1.38+I*.094;return}}}function x(p,m,M,S){if(r.visible=s.visible=M,!M)return;let g=ot(p-u,0,.085);h=f=0;for(let[w,b]of n.entries()){let E=yt(m.x,m.z,b.x,b.z);p>b.rest&&b.fly<0&&E<(S?10:1.55)&&_(b,m,p,E);let I=p+b.seed*8,v=0,y=0,A=0;if(b.fly>=0&&p>=b.fly){let Z=ot((p-b.fly)/b.duration,0,1),ne=Z*Z*(3-2*Z);b.heading=si(b.heading,b.a,13,g),b.x=b.startX+(b.tx-b.startX)*ne,b.z=b.startZ+(b.tz-b.startZ)*ne,v=(1.34+.42*Math.cos(b.seed))*Math.sin(Math.PI*Z),y=Math.min(1,v*3.1),f++,Z===1&&(b.fly=-1,b.rest=p+1.6)}else if(b.fly<0&&Math.sin(I*1.7)>.49){b.heading+=g*.51*Math.sin(I);let Z=b.x+.195*g*Math.cos(b.heading),ne=b.z+.195*g*Math.sin(b.heading);e.clear(Z,ne)&&yt(Z,ne,b.ox,b.oz)<9?(b.x=Z,b.z=ne,A=1,b.walk+=g*14):b.heading+=g*2.7}let L=e.height(b.x,b.z);o.position.set(b.x,L+.007,b.z),o.rotation.set(0,-b.heading,0),o.scale.set(.55+.16*v,1,.34+.06*v),o.updateMatrix(),s.setMatrixAt(w,o.matrix);let U=Math.sin(b.walk);a.position.set(b.x,L+v,b.z),a.rotation.set(0,-b.heading,0),a.scale.setScalar(1.09+.066*Math.sin(b.seed*4)),a.updateMatrix();let P=Math.pow(.5+.5*Math.sin(I*4.52),5)*(1-A)*(1-y),N=.126+.007*A*Math.abs(U),C=.012*A*U,k=[8818595,10989239,6910849,12041667][w%4];d(-.018,N,0,.147,.079,.077,k,.2),d(-.138,N-.007,0,.108,.015,.057,3883341,.02),d(.067+P*.017,N+.036-.069*P,0,.053,.077,.05,4153959,-.47-P*.79),d(.077+P*.031,N+.06-.11*P,0,.048,.045,.045,5522532,-.31);let D=.099+.051*P+C,G=N+.102-.17*P-.031*y;d(D,G,0,.052,.045,.043,4279387),d(D+.05,G-.009-.015*P,0,.032,.011,.013,3352885,-.17-.61*P),d(D+.044,G-.002-.016*P,0,.015,.009,.012,14998986);for(let Z of[-1,1]){d(D+.022,G+.009,Z*.037,.0095,.0095,.005,16098615),d(D+.023,G+.009,Z*.04,.006,.006,.003,1249045);let ne=Z*A*U,ge=Math.max(0,Z*Math.cos(b.walk))*A*.026,ve=.024*ne-.039*y;d(ve,.042+ge+.052*y,Z*.026,.006,.039,.006,12800838,-.13-.6*y),d(ve+.01,.009+ge+.072*y,Z*.026,.027,.005,.006,12538690);let Oe=.37+.99*Math.sin(I*35.4),be=(Math.PI*.5-.32)*(1-y),J=.113*y*Math.sin(Oe),re=.068+.073*y*Math.cos(Oe);d(-.035+.01*y,N+.022+J,Z*re,.118,.049-.029*y,.025+.082*y,k,.11,0,Z*-Oe*y);for(let ie=0;ie<5;ie++){let ye=.05+ie*.013,ue=.012*ie,ae=re+.01+y*(.075+ue)*Math.cos(Oe);d(-.084-ie*.017+.058*y,N+.009+J+y*(.086+ue)*Math.sin(Oe),Z*ae,ye,.009,.019,ie===2||ie===4?3423047:6120822,.14,Z*(.5*Math.PI-be),-Z*Oe*y)}}}r.count=h,r.instanceMatrix.needsUpdate=s.instanceMatrix.needsUpdate=!0,!u&&r.instanceColor&&(r.instanceColor.needsUpdate=!0),u=p}return{update:x,flight:()=>f}}var l_=16249320,c_=15655891,u_=11030559,h_=12544558,f_=9059863,d_=723210,p_=1709076,m_=14185338,bi=Math.PI;function td(i,e,t,n){let r=document.createElement("canvas");r.width=e,r.height=t,i(r.getContext("2d"));let s=new jt(r);s.colorSpace=xt;let o=new gi(new Qn({map:s,transparent:!0,depthWrite:!1}));return o.scale.set(n*e/t,n,1),o.renderOrder=3,o}function nd(i,e,t,n){let r=new Qt(1,22,16),s=V=>{let ee=new dt({color:V,specular:1315087,shininess:7});return ee.onBeforeCompile=le=>{le.fragmentShader=le.fragmentShader.replace("#include <opaque_fragment>",`
        float silk = pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.6);
        outgoingLight += diffuseColor.rgb*silk*.16;
        #include <opaque_fragment>
      `)},ee},o=s(l_),a=s(c_),c=s(u_),l=s(h_),u=s(f_),h=new dt({color:m_,specular:4206640,shininess:40}),f=new dt({color:p_,specular:10129290,shininess:60}),d=new dt({color:d_,specular:16777215,shininess:110}),_=new At({color:16777215});function x(V,ee,le,oe,Ae,O,te=O,de=O,_e=0,ce=0,Q=0){let Le=new je(r,ee);return Le.position.set(le,oe,Ae),Le.scale.set(O,te,de),Le.rotation.set(_e,ce,Q),Le.castShadow=!0,V.add(Le),Le}function p(V,ee,le,oe){let Ae=new ft;return Ae.position.set(ee,le,oe),V.add(Ae),Ae}let m=new ft;m.name="Ozzy";let M=p(m,0,0,0);M.scale.setScalar(1.12);let S=p(M,0,.235,0);x(S,o,0,0,0,.18,.1,.097),x(S,c,-.055,.045,0,.11,.068,.09),x(S,l,.045,.052,.01,.07,.052,.082),x(S,o,.12,-.005,0,.09,.105,.088),x(S,a,.155,-.065,0,.062,.075,.068),x(S,o,.01,-.064,0,.14,.052,.085),x(S,a,-.01,-.09,0,.11,.028,.07),x(S,o,.165,.075,0,.08,.098,.08,0,0,-.5),x(S,c,.14,.115,0,.058,.05,.068,0,0,-.5);let g=p(S,.21,.135,0);x(g,c,0,.004,0,.08,.074,.078),x(g,o,.052,.034,0,.044,.042,.015),x(g,o,.066,-.022,0,.04,.038,.044),x(g,o,.09,-.028,0,.036,.03,.038),x(g,a,.082,-.052,0,.028,.015,.03),x(g,f,.122,-.017,0,.017,.014,.02);let w=x(g,h,.102,-.064,0,.022,.007,.016),b=[];for(let V of[-1,1]){x(g,c,.045,.012,V*.04,.032,.038,.034),x(g,d,.06,.01,V*.039,.018),x(g,_,.075,.017,V*.044,.005);let ee=p(g,-.008,.05,V*.056);x(ee,c,0,-.02,V*.004,.045,.04,.03);let le=[[0,c,.048,.115],[.018,l,.04,.12],[-.018,u,.042,.11],[.006,l,.036,.13]];for(let[oe,[Ae,O,te,de]]of le.entries())x(ee,O,Ae,-.075-.006*oe,V*(.004+.003*oe),te,de,.028,V*.03*oe,0,.07*(oe-1.5)),x(ee,O,Ae+.004,-.17-.01*oe,V*(.008+.003*oe),te*.95,.052,.026,0,0,-.14*(oe-1.5));ee.userData.side=V,b.push(ee)}let E=p(S,-.18,.045,0);x(E,c,-.025,.012,0,.045,.03,.036,0,0,.3),x(E,o,-.085,.03,0,.08,.04,.05,0,0,.2),x(E,a,-.09,0,0,.065,.034,.04,0,0,.1),x(E,o,-.155,.045,0,.055,.034,.044,0,0,.35);let I=[];for(let[V,ee,le]of[[.12,.056,1],[.12,-.056,1],[-.12,.056,0],[-.12,-.058,0]]){let oe=p(M,V,.205,ee);x(oe,o,0,-.06,0,.046,.085,.044),x(oe,a,-.022,le?-.075:-.06,0,.028,le?.05:.075,.036);let Ae=p(oe,0,-.11,0);x(Ae,o,0,-.035,0,.034,.055,.033),x(Ae,o,.012,-.078,0,.035,.022,.032),le&&x(Ae,a,-.018,-.03,0,.022,.04,.03),I.push({hip:oe,knee:Ae,front:!!le})}let v=new je(new ei(.2,24).rotateX(-bi/2),new At({color:1644324,transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));v.scale.set(1.45,1,.8);let y=td(V=>{V.fillStyle="rgba(33,43,39,.82)",V.beginPath(),V.roundRect(4,4,248,88,44),V.fill(),V.fillStyle="#ffcb78",V.font="600 52px system-ui,sans-serif",V.textAlign="center",V.textBaseline="middle",V.fillText("Ozzy",128,50)},256,96,.11),A=td(V=>{V.fillStyle="#ff5a6e",V.font="200px serif",V.textAlign="center",V.textBaseline="middle",V.fillText("\u2665",128,140)},256,256,.2);A.visible=!1,i.add(m,v,y,A);let L=[[-39,45],[-38.5,50],[-41,52],[-36,46.5],[-42,46]],U=[...L.find(V=>e.clear(...V))||L[0]],P={x:U[0],z:U[1]},N=-bi/2,C=0,k=0,D=0,G=.3,Z=0,ne=1,ge=0,ve=0,Oe=N,be=0,J=0,re=0,ie=0,ye=0,ue=0,ae=0,Ge=(V,ee,le,oe=70,Ae=9)=>(V.v+=((ee-V.x)*oe-V.v*Ae)*le,V.x+=V.v*le,V.x),B=[{x:0,v:0},{x:0,v:0}],it=[{x:0,v:0},{x:0,v:0}],ze={x:.3,v:0},Se="idle",Me=0,Je=null,me=0,Pe=-9,tt=-9,We=0,F=!1,T=!1;function H(V,ee){Se=V,Me=ee}function Y(V){if(V<me)return null;if(!Je||yt(P.x,P.z,...Je)<.25){if(Je)return Je=null,me=V+1.5+2.5*Math.random(),null;for(let ee=0;ee<8;ee++){let le=Math.random()*2*bi,oe=.8+2.6*Math.random(),Ae=[U[0]+Math.cos(le)*oe,U[1]+Math.sin(le)*oe];if(e.clear(...Ae)){Je=Ae;break}}if(!Je)return null}return Math.atan2(Je[1]-P.z,Je[0]-P.x)}function se(V){let ee=Math.atan2(P.z-V.z,P.x-V.x)+.75*ne,le=yt(P.x,P.z,...U);if(le>9){let oe=Math.atan2(U[1]-P.z,U[0]-P.x);ee=oe+Rn(ee-oe)*ot(1-(le-9)/4,0,1)}return ee}function K(V,ee,le,oe=9){if(C=Et(C,le,le>C?5:8,V),ee!=null&&(N=si(N,ee,oe,V)),C<.01)return;let Ae=P.x,O=P.z,te=C*V;e.motion(P,Math.cos(N)*te,Math.sin(N)*te),yt(Ae,O,P.x,P.z)<te*.35&&(ne=-ne,N+=ne*1.4*V*8)}function Ne(V){Pe=V,t.pal()}let he=(V,ee,le,oe)=>{let Ae=Math.ceil(yt(V,ee,le,oe)/.4);for(let O=0;O<=Ae;O++)if(!e.clear(V+(le-V)*O/Ae,ee+(oe-ee)*O/Ae))return!1;return!0};function Ee(V,ee){for(let le of[7,5.5,4])for(let oe of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4,bi]){let Ae=ee+bi+oe,O=V.x+Math.cos(Ae)*le,te=V.z+Math.sin(Ae)*le;if(he(O,te,V.x,V.z))return P.x=O,P.z=te,N=Math.atan2(V.z-te,V.x-O),!0}return!1}function Fe(V,ee,le,oe){if(Se!=="idle"&&Se!=="tired"&&Se!=="come"){n("Ozzy est d\xE9j\xE0 l\xE0, il joue avec toi !",2.2);return}if(U[0]=ee.x,U[1]=ee.z,Je=null,oe>8&&!Ee(ee,le)&&oe>16){n("Ozzy ne trouve pas le chemin. Retourne sur la place !",2.6);return}H("come",V),t.pal(),n("Ozzy arrive en courant !",2.2)}function fe(V,ee,le,oe,Ae,O=0,te=!1){if(m.visible=v.visible=oe,!oe){y.visible=A.visible=!1,Se!=="idle"&&(H("idle",ee),P.x=U[0],P.z=U[1],C=0);return}V=Math.min(V,.05);let de=yt(le.x,le.z,P.x,P.z),_e=Math.atan2(le.z-P.z,le.x-P.x);F&&(F=!1,Fe(ee,le,O,de)),T&&!te&&Se==="pose"&&(H("idle",ee),tt=ee+16),T=te;let ce=ee-Me,Q=0;if(Se!=="idle"&&Se!=="come"&&de>16&&(H("idle",ee),Je=null,n("Ozzy reste par ici. Appuie sur \xAB Ozzy \xBB en haut pour l\u2019appeler !",3)),Se==="idle"){let vt=Y(ee);K(V,vt,vt==null?0:.55,4),D=Et(D,0,6,V),de<2.6&&ee-tt>4&&(H(te?"pose":"invite",ee),Je=null,Ne(ee),n(te?"Ozzy prend la pose avec Marlow. Clic !":We?"Ozzy veut encore jouer ! Attrape-le !":"Voici Ozzy, le copain de Marlow ! Il veut jouer \xE0 chat : attrape-le !",3.2))}else if(Se==="come"){Q=1;let vt=le.x+Math.cos(O)*1.5,Rt=le.z+Math.sin(O)*1.5;e.clear(vt,Rt)||(vt=le.x,Rt=le.z);let Xt=yt(P.x,P.z,vt,Rt);K(V,Math.atan2(Rt-P.z,vt-P.x),Xt>1.2?3.3:Xt>.4?1.2:0,8),D=Et(D,0,10,V),(Xt<.45||de<.9||ce>9)&&(H(te?"pose":"invite",ee),Ne(ee),tt=ee,n(te?"Ozzy prend la pose avec Marlow. Clic !":We?"Ozzy veut encore jouer ! Attrape-le !":"Voici Ozzy, le copain de Marlow ! Il veut jouer \xE0 chat : attrape-le !",3.2))}else if(Se==="pose"){Q=1;let vt=le.x-Math.sin(O)*.36-Math.cos(O)*.14,Rt=le.z+Math.cos(O)*.36-Math.sin(O)*.14,Xt=yt(P.x,P.z,vt,Rt);Xt>.1?K(V,Math.atan2(Rt-P.z,vt-P.x),Xt>1?2:Xt*1.6,9):K(V,O,0,7),D=Et(D,0,8,V),de>6&&H("idle",ee)}else if(Se==="invite")K(V,_e,0,10),D=Et(D,1,8,V),Q=1,ce>1.4&&!te&&(H("flee",ee),ne=Math.random()<.5?-1:1);else if(Se==="flee"){Q=1;let vt=de<3.4?3.3:de<7?2:0;K(V,vt?se(le):_e,vt,vt>2.5?7:10),D=Et(D,vt?0:1,vt?10:5,V),de<.7&&(H("caught",ee),Ne(ee),We++,n("Touch\xE9 ! \xC0 Ozzy de t\u2019attraper\u2026 Sauve-toi en courant (Maj) !",3))}else Se==="caught"?(K(V,_e,0,10),Q=1,Z=Math.pow(Math.max(0,Math.sin(ce*7.5)),.8)*.055*Math.max(0,1-ce/1.4),ce>1.5&&H("chase",ee)):Se==="chase"?(Q=1,K(V,_e,de>.5?2.6:0,8),D=Et(D,0,10,V),de<.6&&ce>.6?(H("tagged",ee),Ne(ee),n("Ozzy t\u2019a attrap\xE9 ! Il est trop content.",2.6)):ce>9&&(H("tired",ee),n("Ozzy est tout essouffl\xE9. Bien jou\xE9, Marlow !",2.8))):Se==="tagged"?(K(V,_e,0,10),Q=1,Z=Math.pow(Math.max(0,Math.sin(ce*7.5)),.8)*.055*Math.max(0,1-ce/1.4),ce>1.6&&H("invite",ee)):Se==="tired"&&(K(V,_e,0,6),ce>2.2&&(H("idle",ee),tt=ee));Se!=="caught"&&Se!=="tagged"&&(Z=Et(Z,0,12,V)),ve=Et(ve,ot((C-2.3)/.9,0,1),4,V),ge=Et(ge,ot(C*.3,0,.48+.18*ve),6,V);let Le=.24+.09*Math.min(C,3.3)/3.3+.12*ve;k=(k+V*C/Le)%1;let qe=[[0,0],[.5,.12],[.5,.62],[0,.5]];for(let[vt,{hip:Rt,knee:Xt,front:un}]of I.entries()){let Ln=(k+kt.lerp(qe[vt][0],qe[vt][1],ve))*2*bi,wi=Math.pow(Math.max(0,Math.cos(Ln)),1.4)*ge;Rt.rotation.z=Math.sin(Ln)*ge+(un?.62*D:-.1*D)+(un?0:.12*wi),Xt.rotation.z=(un?-1.25:1.05)*wi+(un?-.35*D:.25*D)}let ct=Rn(N-Oe)/Math.max(V,1e-4);Oe=N,be=Et(be,ot(ct,-4,4),8,V),re=Et(re,(C-J)/Math.max(V,1e-4),6,V),J=C,ye+=V*(Q&&C<.5?8.5:2.3);let Ue=Math.sin(k*4*bi)*.006*ge*(1-ve)+Math.sin(k*2*bi)*.012*ve;S.position.y=.235-.045*D+Ue+.0025*Math.sin(ye),S.rotation.z=-.3*D+.09*ve*Math.sin(k*2*bi+.6)-.012*ot(re,-3,3),S.rotation.x=ot(-be*.035*C,-.16,.16),S.scale.set(1,1+.012*Math.sin(ye),1+.016*Math.sin(ye));let Wt=Se==="idle"&&de<6||Se==="tired",ht=Wt?ot(Rn(_e-N),-.9,.9):0;ue=Et(ue,-ht-be*.09,5,V);let oi=Se==="idle"&&C<.1&&!Wt;ae=Et(ae,oi&&Math.sin(ee*.9+P.x)>.2?1:0,2.5,V),g.rotation.set(0,ue,.25*D-.08*ve-S.rotation.z*.55-.45*ae+.04*Math.sin(ee*1.3)),G=Et(G,Q?1:.35,2.5,V),ie+=V*kt.lerp(5,15,G);let yn=Ge(ze,.22+.22*G-.12*ve,V,40,7);E.rotation.set(Math.sin(ie)*.55*G,-be*.05,yn);for(let[vt,Rt]of b.entries()){let Xt=Rt.userData.side,un=Ge(B[vt],-.08*C-.03*ot(re,-3,3)-6*Ue-1.5*Z+.06*ae,V),Ln=Ge(it[vt],.05+.12*ve+Xt*be*.03,V,55,8);Rt.rotation.set(Xt*Ln,0,un)}w.visible=C>1.5||Q&&Se!=="idle";let Mn=e.height(P.x,P.z);m.position.set(P.x,Mn+Z+.003,P.z),m.rotation.y=-N,v.position.set(P.x,Mn+.012,P.z),v.rotation.y=-N,v.material.opacity=.42-Z*2,y.visible=de<6&&(Se==="idle"||Se==="invite"),y.position.set(P.x,Mn+.6,P.z);let cn=ee-Pe;A.visible=cn<1.3,A.visible&&(A.position.set(P.x,Mn+.55+.25*cn,P.z),A.material.opacity=1-cn/1.3)}return{update:fe,call(){F=!0},state:()=>Se,position:()=>({...P}),rounds:()=>We}}async function id(i,e){if(typeof createImageBitmap=="function")try{let t=await mo("textures/"+i+".webp"),n={colorSpaceConversion:"none",premultiplyAlpha:"none"},r=await createImageBitmap(new Blob([t],{type:"image/webp"}),n),o=(i.endsWith("-relief")?640:i.endsWith("-ombre")?1280:1024)/Math.max(r.width,r.height);if(!e||o>=1)return r;try{let a=await createImageBitmap(r,{...n,resizeWidth:Math.round(r.width*o),resizeHeight:Math.round(r.height*o),resizeQuality:"high"});return r.close(),a}catch{return r}}catch{}return new eo().loadAsync(await Gf(i))}async function hu(i,e){return i.has(e)||i.set(e,(async()=>{let t=new Kt(await id(e,i.eco));return t.userData.eco=i.eco,t.needsUpdate=!0,t.colorSpace=e.endsWith("-relief")?vn:xt,t.flipY=!1,t.anisotropy=i.eco?2:4,t.wrapS=t.wrapT=Er,t})()),i.get(e)}var g_={PierreJaumont_Cathedral:["jaumont",16774881,4.35],PierreJaumont_Carved:["jaumont",16772564,2.7],PierreJaumont_Town:["cathedral",16775155,5.5],PierreJaumont_Civic:["jaumont",16511189,3.8],Jaumont_Interior:["jaumont",16117215,3.4],VerdigrisCopper:["copper",15859692,3.9],Paving_Limestone:["paves",16777215,3.12],Paving_Porphyry:["porphyry",15263988,2.95],MetzAsphalt_Road:["paves",9935265,3.35],Terrain_IGN_Ortho:["limestone",12038299,3.2],NaveFloor_Checkerboard:["limestone",16777215,3.8],TerracottaRoof_Messin:["lorraine",16770777,4.8],SlateRoof_Messin:["slate",13886975,3.8],DarkOakDoor:["oak",16770244,2.8],ChoirOak_Dark:["oak",16765866,1.98],StainedGlass_Ext:["metz",15459574,0],WestRose_Hermann:["rose",16580351,0],ClockBlue:["clock",16777215,0],OrganPipes_Tin:[null,12039339],FallenLeaf_Autumn:[null,13732933],FlagTex_France:[null,16777215],FlagTex_Lorraine:[null,16566088],FlagTex_EU:[null,2703242],FlagTex_Metz:[null,16776436],MetzFlagWhite:[null,16777215],MetzFlagBlack:[null,1513504],WindowGlass_Civic:[null,5534341],WindowGlass_RealClear:[null,4020328],Interior_LinenCurtain:[null,11834219],Interior_RoomDark:[null,2368050],GildedGold:[null,15049549],LiturgicalGold:[null,15644765],AwningBurgundy:[null,9711409],AwningCream:[null,16768928],MessinPlaster_Warm:[null,14204052],LampGlobe_Warm:[null,16768927],ZincFlashing:[null,6648694],PatinaBronze:[null,4741194],WroughtIron:[null,2765363],ShutterOffWhite:[null,13355178],Pedestrian_European:[null,16777215],BelfryLouvers_Dark:[null,3549988],CandleWax_Lit:[null,16771763],AltarLinen_White:[null,16772559],ChairRush_Woven:[null,14262628],RomanPorphyry:[null,8928050],outdoor_table_chair_set_01_chair:[null,10042418],outdoor_table_chair_set_01_table:[null,16570787]},es=i=>i.startsWith("Glass_")||i.startsWith("StainedGlass")||i.startsWith("WestRose"),rd=i=>/Paving_|Terrain_|NaveFloor|MetzAsphalt/.test(i),El=i=>/LampGlobe|CandleWax/.test(i);async function x_(i,e,t,n,r){let o=i.startsWith("Glass_")?[i.includes("Gothic")?"bousch":i.split("_")[1].toLowerCase(),16777215,0]:g_[i]||["jaumont",16773079,2.8],[a,c,l=0]=o,u=/Gold|PatinaBronze|WroughtIron|Oak|Verdigris|OrganPipes/.test(i)?new dt({color:c,vertexColors:!0,side:pt,flatShading:!0,shininess:27,specular:i.includes("Gold")?16374920:3748917}):new qn({color:c,vertexColors:!0,side:pt,flatShading:!0});u.name=i,a&&(u.map=await hu(t,a));let h=a==="paves"||a==="jaumont"?await hu(t,a+"-relief"):null;es(i)&&(u.emissiveMap=u.map);let f=i==="NaveFloor_Checkerboard",d=rd(i);d&&!f&&u.color.multiplyScalar(1.34);let _=es(i)&&!r.interior?"lancet":f?"aisle":d?"street":a==="oak"?"timber":i.startsWith("WindowGlass")?"glass":i==="ChairRush_Woven"?"seat":i==="FlagTex_France"||i==="FlagTex_Metz"?"flag-"+i:a==="jaumont"||a==="cathedral"?"jaumont":l?"stone":null;return Lf(u,i,e,h,r,n,l,_),u}function v_(i,e){let t=new gt,n=e(Uint16Array,i.v),r=e(Uint8Array,i.ao),s=new Float32Array(n.length),o=new Uint8Array(s.length),a=es(i.m)||El(i.m),c=i.m==="Pedestrian_European",l=c?new Be:null,u=[4350052,8208952,9334852,3425369,5654370,6055497,9585463,9660743][Math.floor(Math.abs(i.o[0]*137))%8];for(let d=0;d<s.length;d+=3){for(let x=0;x<3;x++)s[d+x]=i.o[x]+i.s[x]*n[d+x];let _=a?255:Math.round(52+r[d/3]*.796);if(o[d]=_,o[d+1]=_,o[d+2]=Math.min(255,_+3),c){let x=n[d+1]/65534,p=x<.05?2300700:x<.33?3358796:x<.793?u:x<.843?6957607:x<.948?12816240:4797227;l.set(p),o[d]=l.r*_,o[d+1]=l.g*_,o[d+2]=l.b*_}}t.setAttribute("position",new bt(s,3)),t.setAttribute("color",new bt(o,3,!0)),i.uv&&t.setAttribute("uv",new bt(Float32Array.from(e(Int16Array,i.uv),d=>d/1024),2));let h=e(i.short?Uint16Array:Uint32Array,i.i);for(let d=1;d<h.length;d++)h[d]+=h[d-1];t.setIndex(new bt(h,1)),t.computeVertexNormals();let f=t.getAttribute("normal");return t.setAttribute("normal",new bt(Int8Array.from(f.array,d=>Math.round(d*127)),3,!0)),t.computeBoundingSphere(),t}async function fu(i,e,t,n,r="auto"){let s=Mi[i],o=new ft,a={value:0},c=new Map,l=new Map;l.eco=r==="eco";let u=0;async function h(g){let w=g==="eco",b=++u;l.eco=w;for(let[E,I]of l){let v=await I;if(b!==u)return;if(v.userData.eco===w)continue;let y=await id(E,w);if(b!==u){y.close?.();return}let A=v.image;v.dispose(),v.image=y,v.userData.eco=w,v.anisotropy=w?2:4,v.needsUpdate=!0,A.close?.()}}let[{data:f,a:d},_,x]=await Promise.all([yi(s.name),Wf(s.name),Hf(o,s.name,a,g=>hu(l,g))]),p=[...new Set(f.groups.map(g=>g.m))];await Promise.all(p.map(async g=>c.set(g,await x_(g,a,l,n,x))));for(let g of f.groups){let w=v_(g,d),b=new je(w,c.get(g.m));b.name=g.m,b.castShadow=!rd(g.m)&&!El(g.m)&&!es(g.m),b.receiveShadow=!El(g.m)&&!es(g.m),b.matrixAutoUpdate=!1,o.add(b)}Qf(o,f.trees,x.tick);function m(g){a.value=[0,.18,1][g];for(let[w,b]of c){let E=[0,.07,.63][g];es(w)&&b.emissive.set(16775139).multiplyScalar(i?1.05:[.29,1.22,5.63][g]),El(w)&&b.emissive.set(16759648).multiplyScalar(i?2:.15+3.4*E),w.includes("RoomDark")&&b.emissive.set(16760182).multiplyScalar(E*.72)}}function M(){u++;let g=new Set,w=new Set,b=new Set;o.traverse(E=>{E.material&&(g.add(E.material),E.material.map&&b.add(E.material.map),E.geometry&&!E.isSprite&&w.add(E.geometry),E.isInstancedMesh&&E.dispose())});for(let E of w)E.dispose();for(let E of g)E.dispose();for(let E of b)E.dispose();for(let E of l.values())E.then(I=>{b.has(I)||I.dispose(),I.image?.close?.()});c.clear(),l.clear(),o.clear()}let S={id:i,root:o,nav:_,time:m,detail:h,dispose:M,frame:x.frame,mode:t,birds:null,trees:f.trees||[]};return S.flock=()=>S.birds??=ed(o,_),S.friend=(g,w)=>S.ozzy??=nd(o,_,g,w),S.setMode=g=>{if(!(S.pickups&&S.mode===g)){if(S.pickups){let w=new Set;for(let b of S.pickups.items)o.remove(b.g),b.g.traverse(E=>{E.material&&w.add(E.material),E.geometry&&!E.isSprite&&w.add(E.geometry)});for(let b of w)b.dispose();S.pickups.dispose()}S.mode=g,S.pickups=jf(S,i,e,g)}},S.setMode(t),S}function sd({data:i,a:e},t,n,r){let s=new gt,o=e(Int16Array,i.p),a=o.length/3,c=e(Uint8Array,i.rgb),l=e(Uint8Array,i.w),u=e(Uint8Array,i.j),h=new Float32Array(o.length),f=new Uint8Array(4*a),d=new Uint8Array(4*a),_=Float32Array.from({length:256},(M,S)=>new Be().setRGB(S/255,S/255,S/255,xt).r);for(let M=0;M<o.length;M++)h[M]=_[c[M]];for(let M=0;M<a;M++)f[4*M]=u[2*M],f[4*M+1]=u[2*M+1],d[4*M]=255-l[M],d[4*M+1]=l[M];s.setAttribute("position",new bt(Float32Array.from(o,M=>M/6e4),3)),s.setAttribute("normal",new bt(e(Int8Array,i.n),3,!0)),s.setAttribute("color",new bt(h,3)),s.setAttribute("skinIndex",new bt(f,4)),s.setAttribute("skinWeight",new bt(d,4,!0));let x=0,p=new(a<65536?Uint16Array:Uint32Array)(i.parts.reduce((M,S)=>M+S[1],0));for(let[M,S]of i.parts.entries())p.set(e(Uint32Array,S),x),s.addGroup(x,S[1],M),x+=S[1];s.setIndex(new bt(p,1));let m=new Ls(s,t);return m.name="Marlow",m.frustumCulled=!1,m.bind(r,new Ze),n.add(m),m}async function od(){let i=await yi("chiot"),{data:e,a:t}=i,n=new ft,r=e.bones.map(P=>{let N=new Br;return N.name=P[0],N.position.fromArray(P,2),N});for(let P=r.length-1;P>=0;P--){let N=e.bones[P][1],C=r[P];N===-1?n.add(C):(C.position.sub(r[N].position),r[N].add(C))}n.updateMatrixWorld(!0);let s=new Us(r),o=[new dt({vertexColors:!0,side:pt,specular:1052173,shininess:13}),new dt({vertexColors:!0,side:pt,specular:6117473,shininess:65}),new At({vertexColors:!0,side:pt})],a=sd(await yi("chien"),o,n,s),c=sd(i,o,n,s);c.visible=!1,o[0].onBeforeCompile=P=>{P.fragmentShader=P.fragmentShader.replace("#include <opaque_fragment>",`
      float silk = pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.8);
      outgoingLight += vec3(.034,.031,.033)*silk*(.55+.45*max(normal.y,0.));
      #include <opaque_fragment>
    `)};let l=e.clips.map(([P,N])=>({n:P,poses:Float32Array.from(t(Int16Array,N),C=>C/3e4)})),u=r.length,h=new z,f=h.clone(),d=new Zt,_=d.clone(),x=1.18,p=0,m=0,M=0,S=0,g=0;function w(P,N,C){if(C<=.001)return;let{n:k,poses:D}=l[P],G=k*(N%1),Z=G%1,ne=Math.floor(G)*10*u,ge=(Math.floor(G)+1)%k*10*u;for(let ve of r)ve.position.lerp(h.fromArray(D,ne).lerp(f.fromArray(D,ge),Z),C),ve.quaternion.slerp(d.fromArray(D,ne+3).normalize().slerp(_.fromArray(D,ge+3).normalize(),Z),C),ve.scale.lerp(h.fromArray(D,ne+7).lerp(f.fromArray(D,ge+7),Z),C),ne+=10,ge+=10}let b=(P,N,C)=>kt.smoothstep(C,P,N),E=(P,N,C)=>kt.lerp(P,N,C),I=r.find(P=>P.name==="Tete"),v=r.filter(P=>P.name.startsWith("Oreille_")),y=Object.fromEntries(r.map(P=>[P.name,P])),A=["_AV_G","_AV_D","_AR_G","_AR_D"].map((P,N)=>{let[C,k,D,G]=["Haut","Coude","Jarret","Patte"].map(Z=>y[Z+P]);return{hip:C,knee:k,ankle:D,paw:G,front:N<2,reference:[C,k,D,G].map(Z=>Z.position.clone())}});function L(){let P=y.Dos,N=.49;P.position.set(-.006,.161+.0014*Math.sin(x*2.7),0),P.rotation.set(0,0,N),y.Collerette.rotateZ(-.29),I.rotateZ(-.2+.045*Math.sin(x*1.6)),y.Panache.rotateZ(-.42);for(let{hip:C,knee:k,ankle:D,paw:G,front:Z,reference:ne}of A){let[ge,ve,Oe,be]=ne;C.position.copy(ge),k.position.copy(ve),D.position.copy(Oe),G.position.copy(be);let J=h.copy(ge).applyQuaternion(P.quaternion).add(P.position),re=(Z?.115:-.075)-J.x,ie=(Z?.046:.0635)-J.y,ye=Math.hypot(re,ie),ue=ve.length(),ae=Oe.length(),Ge=Math.atan2(ie,re)+(Z?-1:1)*Math.acos(kt.clamp((ye*ye+ue*ue-ae*ae)/(2*ye*ue),-1,1)),B=Math.atan2(ie-ue*Math.sin(Ge),re-ue*Math.cos(Ge)),it=Ge-Math.atan2(ve.y,ve.x),ze=B-Math.atan2(Oe.y,Oe.x);C.rotation.set(0,0,it-N),k.rotation.set(0,0,ze-it),D.rotation.set(0,0,-ze),G.rotation.set(0,0,0)}}function U(P,N,C,k,D){let G=1-Math.exp(-P*20);M=E(M,b(0,.37,N),G),g=E(g,b(.63,1.53,N),G),S=E(S,b(1.95,3.8,N),G),m=E(m,Number(C),G);let Z=E(E(.18/.55,.24/.38,g),.28/.22,S);if(p=(p+P*N/Z)%1,x+=P,w(0,x/5,1),w(1,p,M),w(2,p,g*M),w(3,p,S*M),w(4,x*1.5,m),D?.sitting&&L(),D){I.rotateZ((D.lookUp?.26:0)-D.charge*.31+D.bounce*2.7);for(let ne of v)ne.rotateZ(D.charge*-.59+D.bounce*2.7)}a.visible=k<1.5,c.visible=!a.visible}return{root:n,update:U,materials:o}}var du=["Jour","Couchant","Nuit"],__=[[4430042,12638691,16770748,12705279,12296852,3.18,1.6,[-52,96,60]],[5072277,16166026,16753498,11122925,10512483,4,1.55,[-98,39,35]],[330789,2439272,8429039,6651597,6701385,.96,.91,[50,99,66]]];function y_(){let i=new rn({uniforms:{topSky:{value:new Be},lowSky:{value:new Be},sol:{value:new z},night:{value:0},elapsed:{value:0},dusk:{value:0}},side:en,depthWrite:!1,depthTest:!0,toneMapped:!1,vertexShader:`varying vec3 dir;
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
  }`}),e=new je(new Qt(160,28,14),i);return e.renderOrder=8,e.frustumCulled=!1,e}function ad(i,e){let t=y_(),n=new to,r=new Wr,s=new Wr(16772571,.42);s.position.set(1,1,0),i.add(t,n,r,r.target,s),r.castShadow=!0;let o=r.shadow;function a(l){let u=Math.min(l==="hd"?3072:l==="eco"?1024:2048,e.capabilities.maxTextureSize);u!==o.mapSize.x&&(o.map&&(o.map.dispose(),o.map=null),o.mapSize.setScalar(u),e.shadowMap.needsUpdate=!0)}a("auto"),o.normalBias=.027,o.bias=-14e-5,e.shadowMap.enabled=!0,e.shadowMap.type=Aa,e.shadowMap.autoUpdate=!1;function c(l,u){let h=l.id===1,[f,d,_,x,p,m,M,S]=__[u],g=t.material.uniforms;t.visible=!h,g.topSky.value.set(f),g.lowSky.value.set(d),g.sol.value.set(...S).normalize(),g.night.value=+(u===2),g.dusk.value=+(u===1),h?(i.background=new Be(5523779),i.fog=new Nr(9539490,.0069),n.color.set(12638207),n.groundColor.set(11835527),n.intensity=1.24,r.position.set(-35,64,-104),r.target.position.set(0,0,0),r.color.set(16769452),r.intensity=1.21,r.castShadow=!1,s.intensity=.47,s.color.set(13164031)):(i.background=null,i.fog=new Nr(d,u===2?.0105:.0054),n.color.set(x),n.groundColor.set(p),n.intensity=M,r.color.set(_),r.intensity=m,r.target.position.set(-29,14,24),r.position.copy(g.sol.value).multiplyScalar(161).add(r.target.position),Object.assign(o.camera,{left:-90,right:90,bottom:-83,top:92,near:1,far:321}),o.camera.updateProjectionMatrix(),r.castShadow=!0,s.color.set(u===2?11192319:16770758),s.intensity=u===2?.28:.3),l.time(u),e.shadowMap.needsUpdate=!0}return{apply:c,detail:a,center(l,u){t.position.copy(l),t.material.uniforms.elapsed.value=u}}}function ld(){let i,e,t,n,r,s,o,a=!1,c=.48,l=!1,u=!1,h=!1,f=0,d=-3,_=-30,x=-4,p=null,m=new Map;function M(){if(!i)return;let A=i.currentTime;e.gain.setTargetAtTime(a&&!document.hidden?c*(u?.3:1):0,A,.046),t&&n&&(t.gain.setTargetAtTime(l?0:.32,A,.36),n.gain.setTargetAtTime(l?.26:0,A,.46),s.gain.setTargetAtTime(l?.205:.032,A,.3))}function S(A){c=Math.max(0,Math.min(1,A)),M()}function g(A){let L=i.createBufferSource(),U=i.createGain();return U.gain.value=0,L.buffer=m.get(A),L.loop=!0,L.connect(U),U.connect(e),L.start(),U}async function w(){let A=["yip","woof","big","step0","step1","step2","step3","hic","mould","gliss","square","nave","stone"];await Promise.all(A.map(async L=>{let U=await mo("audio/"+L+".wav");m.set(L,await i.decodeAudioData(U.buffer.slice(U.byteOffset,U.byteOffset+U.byteLength)))})),r=i.createConvolver(),r.normalize=!0,r.buffer=m.get("stone"),s=i.createGain(),r.connect(s),s.connect(e),t=g("square"),n=g("nave"),h=!0,M()}function b(A,L,U=1,P=0,N=0){if(!a||!h||u||document.hidden||i.state!=="running")return;let C=i.createBufferSource(),k=i.createGain(),D=i.createStereoPanner();C.buffer=m.get(A),C.playbackRate.value=U,k.gain.value=L,D.pan.value=N,C.connect(k),k.connect(D),D.connect(e),D.connect(r),C.start(i.currentTime+P)}function E(){if(!i){let A=window.AudioContext||window.webkitAudioContext;if(!A)return!1;i=new A({latencyHint:"interactive"}),e=i.createGain(),e.gain.value=0,o=i.createDynamicsCompressor(),o.threshold.value=-14,o.ratio.value=4,o.knee.value=7,o.attack.value=.005,o.release.value=.155,e.connect(o),o.connect(i.destination),w().catch(()=>{a=!1,M(),document.getElementById("sound").title="Son indisponible"}),document.addEventListener("visibilitychange",M)}return i.resume().catch(()=>{}),a=!a,M(),a}function I(A){if(!i||i.currentTime-d<.103)return;d=i.currentTime,f=(f+1)%4;let L=(A>=2?.29:.147*A)*[1.13,.77,1.22,.81][f];b("step"+f,L,.78+Math.random()*.18,0,f%2?.13:-.13)}function v(A){!i||i.currentTime-x<.34||(x=i.currentTime,A?(b("big",.86,.93),b("woof",.7,.96,.275,-.08)):b(l?"yip":"woof",.59,1.01+Math.random()*.046))}function y(){!i||i.currentTime-_<9.5||(_=i.currentTime,b("hic",.38,1.05+Math.random()*.12,.02,.08))}return{toggle:E,level:S,step:I,bark:v,hic:y,clang(){b("mould",.54,.87),b("mould",.136,1.075,.23)},medal(A){b("gliss",A===6?.54:.335,[.74,.81,.9,.76,.82,.96][A-1]||.84)},jump(){b("step2",.195,.94)},pal(){b("yip",.3,1.24+Math.random()*.08,0,.12)},friend(A){b("woof",A?.46:.4,A?.74:.9,0,A?-.1:.1)},snore(A){if(!a||!h||u||document.hidden||i.state!=="running"||A<=0)return;let L=i.currentTime;if(!p){p=i.createBuffer(1,Math.floor(i.sampleRate*1.4),i.sampleRate);let D=p.getChannelData(0);for(let G=0;G<D.length;G++)D[G]=Math.random()*2-1}let U=i.createBufferSource(),P=i.createOscillator(),N=i.createGain(),C=i.createBiquadFilter(),k=i.createGain();U.buffer=p,P.type="sawtooth",P.frequency.setValueAtTime(58,L),P.frequency.linearRampToValueAtTime(72,L+1.1),N.gain.value=.5,C.type="lowpass",C.frequency.value=360,C.Q.value=5,k.gain.setValueAtTime(0,L),k.gain.linearRampToValueAtTime(A,L+.55),k.gain.linearRampToValueAtTime(0,L+1.25),P.connect(N),N.connect(C),U.connect(C),C.connect(k),k.connect(e),k.connect(r),U.start(L),U.stop(L+1.4),P.start(L),P.stop(L+1.4)},place(A){l=A,M()},pause(A){u=A,M()},isOn:()=>a,loaded:()=>h}}function cd(i,e){let t=new Set,n=(...p)=>p.some(m=>t.has(m)),r={Space:"jump",KeyR:"reset",KeyT:"light",KeyM:"sound",KeyF:"portrait",KeyC:"follow",KeyI:"warp",KeyH:"menu",Escape:"menu",KeyP:"places",KeyV:"eyes",KeyB:"bench",KeyG:"hide",KeyO:"ozzy",Enter:"shoot",NumpadEnter:"shoot"},s=["KeyZ","KeyW","KeyS","KeyA","KeyQ","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","ControlLeft","ControlRight"],o=null,a=null,c=0,l=0,u=document.querySelector("#stick"),h=document.querySelector("#pad"),f=document.querySelector("#hop");function d(){c=0,l=0,o=a=null,u.style.transform="",t.clear(),e.bark(!1)}window.addEventListener("keydown",p=>{if(p.metaKey||p.altKey||e.paused())return;if(p.code==="Escape"&&e.hidden()){p.preventDefault(),e.hide();return}if(p.target instanceof HTMLSelectElement||p.target instanceof HTMLInputElement&&p.code.startsWith("Arrow"))return;let m=p.key.toLowerCase()==="m"?"KeyM":p.code;if(m==="KeyE"&&!e.welcome()){p.preventDefault(),p.repeat||e.bark(!0);return}p.target instanceof HTMLButtonElement&&(m==="Enter"||m==="Space")&&(e.welcome()||p.target.matches(":focus-visible"))||e.welcome()&&(m==="Enter"||m==="Space"||s.includes(m)&&!m.startsWith("Shift")&&!m.startsWith("Control"))&&(p.preventDefault(),e.start(),!s.includes(m))||(r[m]?(p.preventDefault(),p.repeat||e[r[m]]()):s.includes(m)&&(p.preventDefault(),t.add(m)))}),window.addEventListener("keyup",p=>{t.delete(p.code),p.code==="KeyE"&&e.bark(!1)}),window.addEventListener("blur",d),document.addEventListener("visibilitychange",()=>{d(),document.hidden&&!e.paused()&&!e.welcome()&&e.menu()}),i.addEventListener("pointerdown",p=>{e.paused()||e.welcome()||(i.focus({preventScroll:!0}),i.setPointerCapture(p.pointerId),o={x:p.clientX,y:p.clientY,x0:p.clientX,y0:p.clientY,id:p.pointerId,moved:!1})}),i.addEventListener("pointerup",p=>{e.hidden()&&o?.id===p.pointerId&&!o.moved&&Math.hypot(p.clientX-o.x0,p.clientY-o.y0)<6&&e.hide()}),i.addEventListener("contextmenu",p=>p.preventDefault()),i.addEventListener("pointermove",p=>{!o||o.id!==p.pointerId||(Math.hypot(p.clientX-o.x0,p.clientY-o.y0)>=6&&(o.moved=!0),e.look((p.clientX-o.x)*.006,(p.clientY-o.y)*.005),o.x=p.clientX,o.y=p.clientY)}),i.addEventListener("lostpointercapture",()=>{o=null}),i.addEventListener("wheel",p=>{p.preventDefault(),!e.paused()&&!e.welcome()&&e.zoom(ot(p.deltaY,-240,240)*.0026)},{passive:!1});function _(p){if(p.pointerId!==a)return;let m=h.getBoundingClientRect(),M=(p.clientX-m.left-m.width*.5)/44,S=(p.clientY-m.top-m.height*.5)/44,g=1/Math.max(1,Math.hypot(M,S));c=M*g,l=-S*g,u.style.transform="translate("+c*36+"px,"+-l*36+"px)"}h.addEventListener("pointerdown",p=>{p.preventDefault(),a=p.pointerId,h.setPointerCapture(p.pointerId),_(p)}),h.addEventListener("pointermove",_),h.addEventListener("lostpointercapture",()=>{c=l=0,a=null,u.style.transform=""}),f.addEventListener("pointerdown",p=>{p.preventDefault(),e.jump()});let x=document.getElementById("bark");x.addEventListener("pointerdown",p=>{p.preventDefault(),x.setPointerCapture(p.pointerId),e.bark(!0)});for(let p of["pointerup","pointercancel","lostpointercapture"])x.addEventListener(p,()=>e.bark(!1));return x.addEventListener("keydown",p=>{(p.code==="Space"||p.code==="Enter")&&!p.repeat&&e.bark(!0)}),x.addEventListener("keyup",p=>{(p.code==="Space"||p.code==="Enter")&&e.bark(!1)}),{clear:d,read(){let p=Number(n("KeyZ","KeyW","ArrowUp"))-Number(n("KeyS","ArrowDown"))+l,m=Number(n("KeyD"))-Number(n("KeyQ","KeyA"))+c,M=Number(n("ArrowRight"))-Number(n("ArrowLeft")),S=Math.hypot(p,m),g=a!=null?4.2*ot((S-.07)/.93,0,1):n("ShiftRight","ShiftLeft")?4.2:n("ControlLeft","ControlRight")?.6:1.8;return{forward:p,right:m,turn:M,speed:S>.07?g:0}}}}var zi=(...i)=>new z(...i),Cl=Math.PI;function Bi(i,e=0,t=0,n=0){let r=new ft;return r.position.set(e,t,n),i.add(r),r}function M_(i,e,t=13,n=9){let r=new kr(i.map(l=>zi(...l))),s=r.computeFrenetFrames(t,!1),o=[],a=[];for(let l=0;l<=t;l++){let u=l/t*(e.length-1),h=Math.floor(u),f=kt.lerp(e[h],e[Math.min(e.length-1,h+1)],u-h),d=r.getPointAt(l/t);for(let _=0;_<n;_++){let x=Cl*2*_/n,p=d.clone().addScaledVector(s.normals[l],Math.cos(x)*f).addScaledVector(s.binormals[l],Math.sin(x)*f);if(o.push(...p.toArray()),l){let m=(l-1)*n+_,M=(l-1)*n+(_+1)%n;a.push(m,M,m+n,M,M+n,m+n)}}}let c=new gt;return c.setAttribute("position",new $e(o,3)),c.setIndex(a),c.computeVertexNormals(),c}function b_(){let i=new dt({vertexColors:!0,side:pt,specular:2433821,shininess:22}),e=new dt({vertexColors:!0,shininess:76,specular:6446677}),t=new Map,n=new Qt(1,18,14),r=new Qt(1,10,7);function s(l,u,h,f=[0,0,0],d=[1,1,1],_=[0,0,0],x=i){let p=t.get(l);p||(p=new Map,t.set(l,p)),p.has(x)||p.set(x,{p:[],c:[],n:[],i:[]});let m=p.get(x),M=m.p.length/3,S=new Be(Array.isArray(h)?h[0]:h),g=Array.isArray(h)?new Be(h[1]):null,w=new Ze().compose(zi(...f),new Zt().setFromEuler(new fn(..._)),zi(...d)),b=new Ke().getNormalMatrix(w),E=zi(),I=u.attributes.position;for(let v=0;v<I.count;v++){E.fromBufferAttribute(I,v).applyMatrix4(w),m.p.push(E.x,E.y,E.z),E.fromBufferAttribute(u.attributes.normal,v).applyNormalMatrix(b),m.n.push(E.x,E.y,E.z);let y=1+E.y*.119,A=g?S.clone().lerp(g,Math.floor(v/9)/13):S;m.c.push(A.r*y,A.g*y,A.b*y)}for(let v of u.index.array)m.i.push(v+M);u!==n&&u!==r&&u.dispose()}function o(l,u,h,f,d,_,x=_,p=_,m=[0,0,0],M){s(l,_>.046||x>.05?n:r,u,[h,f,d],[_,x,p],m,M)}function a(l,u,h,f){s(l,M_(h,f),u)}function c(){for(let[l,u]of t)for(let[h,f]of u){let d=new gt;for(let[x,p]of[["position",f.p],["color",f.c],["normal",f.n]])d.setAttribute(x,new $e(p,3));d.setIndex(f.i);let _=new je(d,h);l.add(_)}t.clear(),n.dispose(),r.dispose()}return{ball:o,add:s,tube:a,build:c,lensMaterial:e}}function S_(i,e,t){let{add:n,tube:r,ball:s}=t,o=Bi(i,e*.135,.065,-.076),a=[e*.39,.34,-.03],c=[0,0,0],l=[e*.165,.092,-.066],u=[[.76,.212,-.09],[.714,.015,-.165],[.56,-.1,-.28],[.39,-.168,-.33],[.137,-.147,-.188],[0,0,0]].map(([f,d,_])=>[f*e,d,_]),h=zi(...a);for(let f=0;f<u.length-1;f++){let d=[],_=[],p=zi(...u[f]),m=zi(...u[f+1]);for(let S=0;S<=8;S++)for(let g=0;g<=8;g++){let w=g/8,b=S/8,E=p.clone().lerp(m,w).lerp(h,.22*Math.sin(Cl*w)),I=h.clone().lerp(E,b);I.z+=.049*Math.sin(Cl*b)*Math.sin(Cl*w),d.push(I.x,I.y,I.z);let v=S*9+g;S&&g&&_.push(v-8-2,v-8-1,v,v-8-2,v,v-1)}let M=new gt;M.setAttribute("position",new $e(d,3)),M.setIndex(_),M.computeVertexNormals(),n(o,M,f===0?16362057:f%2?15693359:15829554)}for(let f of u){let d=h.clone().lerp(zi(...f),.46);d.z+=.006,r(o,2192465,[a,d.toArray(),f],[.019,.011,.002])}return r(o,2792808,[c,l,a,[.59*e,.341,-.05],u[0]],[.05,.036,.027,.014,.001]),s(o,4896114,...a,.037),r(o,16171097,[a,[e*.442,.412,-.057],[e*.496,.437,-.104]],[.026,.018,.001]),o}function Rl(){let i=b_(),{ball:e,tube:t,lensMaterial:n}=i,r=new ft;r.name="Le Graoully";let s=Bi(r),o=Bi(s,0,.18,.044),a=Bi(o,0,-.076,.155),c=2660456,l=4370025,u=8768361,h=12245875,f=1338205,d=16759873,_=16160294,x=16770730,p=868922,m=4069924,M=[],S=[],g=[],w=Bi(s,0,-.132,-.13),b=Bi(o,0,.025,.165);e(s,c,0,-.078,0,.225,.248,.197),e(s,l,0,-.019,.014,.182,.237,.152),e(s,c,0,.104,.016,.136,.128,.139),e(s,16235086,0,-.105,.077,.185,.207,.142);for(let v=0;v<5;v++){let y=v*.052;e(s,v<2?16768128:16763744,0,-.017-y,.184-.4*Math.pow(y-.066,2)*4,.127+.029*Math.sin(.82*v),.046,.044,[0,0,0])}t(w,c,[[0,0,0],[.01,-.072,-.167],[.18,-.09,-.347],[.302,.038,-.455],[.27,.14,-.48]],[.134,.099,.063,.029,.004]),e(w,_,.289,.115,-.474,.034,.076,.067,[.16,0,.32]);for(let v=0;v<5;v++){let y=v/4;e(w,d,.2*y,.044-.09*y,-.07-.286*y,.028,.075-.039*y,.045,[.48,0,0])}e(o,c,0,.012,0,.224,.205,.191),e(o,l,0,.038,.03,.225,.175,.174),e(o,2652755,0,-.041,.133,.188,.107,.166),e(a,f,0,-.035,.051,.157,.058,.108),e(a,x,0,-.049,.057,.137,.049,.103),e(a,m,0,-.003,.064,.148,.019,.106),e(a,16019817,0,-.001,.112,.085,.016,.06),e(o,6932081,0,-.036,.204,.174,.075,.123),e(o,u,0,-.032,.237,.151,.068,.107),t(o,p,[[-.162,-.067,.214],[-.111,-.093,.272],[0,-.1,.3],[.111,-.093,.272],[.162,-.067,.214]],[.003,.006,.007,.006,.003]),e(s,12793386,0,.033,.013,.204,.041,.178),e(s,16759591,0,.013,.201,.039,.037,.034,void 0,n),e(s,7815963,0,.005,.234,.006,.009,.004),t(s,16734018,[[-.13,.044,.116],[0,.008,.194],[.134,.044,.117]],[.017,.02,.017]);for(let v of[-1,1]){S.push(S_(s,v,i)),t(o,[14121506,16773024],[[v*.132,.129,.001],[v*.17,.211,-.025],[v*.205,.28,-.091],[v*.208,.301,-.164]],[.076,.059,.034,.001]);for(let U=0;U<3;U++)e(o,U===1?u:c,v*(.205+U*.007),.091-.058*U,-.041,.128-.014*U,.043,.049,[.1,.38*v,(.61-.36*U)*v]);e(o,3512666,v*.14,-.035,.115,.092,.081,.093);let y=.119*v;e(b,1529924,y,.014,-.017,.087,.093,.069),e(b,16773843,y,.014,.001,.079,.084,.062),e(b,11557661,y-.013*v,.013,.046,.054,.062,.032,void 0,n),e(b,1380643,y-.016*v,.016,.057,.047,.056,.029,void 0,n),e(b,16777215,y-.016*v-.011,.041,.084,.014,.015,.008),e(b,16767892,y-.016*v+.019,-.005,.084,.005,.006,.005),t(o,p,[[v*.056,.117,.167],[v*.113,.141,.15],[v*.192,.102,.107]],[.008,.016,.004]),e(o,4955731,v*.061,.007,.305,.037,.027,.022),e(o,2380608,v*.061,.013,.321,.02,.013,.009);for(let U=0;U<3;U++)e(o,16564580,v*(.158+U*.019),-.035+.012*(U%2),.222-.012*U,.009,.009,.005);t(o,16773072,[[v*.12,-.077,.265],[v*.119,-.107,.27],[v*.106,-.128,.261]],[.021,.014,.001]);let A=Bi(s,v*.188,-.029,.056);M.push(A),t(A,c,[[0,0,0],[v*.039,-.068,.064],[v*-.012,-.084,.13]],[.06,.051,.039]),e(A,l,v*-.012,-.084,.126,.055,.05,.047);let L=Bi(s,v*.119,-.231,0);g.push(L),e(L,c,v*.023,0,.008,.086,.093,.093),e(L,l,v*.025,-.054,.084,.078,.055,.101),e(L,h,v*.025,-.078,.102,.068,.034,.074);for(let U=-1;U<=1;U++)e(A,u,v*(-.026+.023*U),-.097,.155,.018,.028,.019),e(L,x,v*(.028+.036*U),-.058,.16+.01*(U===0),.017,.015,.031);for(let U=0;U<6;U++)e(s,U%2?u:h,v*(.205-.014*(U%3)),-.152+.057*(U%3),-.016+.066*Math.floor(U/3),.015,.023,.02)}for(let v=0;v<4;v++)e(o,v%2?_:d,0,.198-v*v*.014,-.076*v+.054,.031,.067,.054,[-.3-v*.19,0,0]);i.build();let E=[-1,1];function I(v,y=0,A=0,L=1,U=0){let P=Math.sin(v*7.6),N=Math.sin(v*3);s.position.y=L*.034*P+y*.119+A*.152+.009*N,s.rotation.z=.047*Math.sin(v*2.2)+y*.056,s.rotation.x=.06*P-.15*y-.28*A,o.rotation.set(.046*Math.sin(v*3.1)+U-.37*y-.25*A,.115*Math.sin(v*2.1),-.09+.13*Math.cos(v*1.52)+A*.32),a.rotation.x=.12+.09*N+.72*y+.58*A,b.scale.y=1-.96*Math.pow(Math.max(0,Math.cos(v*1.91-3)),150)*(1-A),w.rotation.y=.62*Math.sin(v*3.5),w.rotation.x=.25*Math.sin(v*3.8-.6);for(let C=0;C<2;C++){let k=E[C];S[C].rotation.z=k*(-.01+.44*P*(L*.78+.35)+.57*A),S[C].rotation.y=k*(.11+.2*Math.sin(v*7.6+.64)),M[C].rotation.z=k*(-.35+.08*N+.65*y+1.36*A),g[C].rotation.x=-.19+.23*k*Math.sin(v*4.4)+A*.53}}return{root:r,animate:I}}var ir=(...i)=>new z(...i),Il=i=>document.getElementById(i),go=Math.PI,In=(i,e)=>i>=0&&i<e?Math.sin(go*i/e):0,Pl=i=>ot(i,0,1),ud=(i,e,t)=>kt.smoothstep(i,e,t);function w_(i){let e=new ft;i.add(e);let t=new dt({color:10266558,shininess:47,specular:16379342,side:pt}),n=new dt({color:14648392,shininess:38,specular:16770758}),r=new Zs([[0,0],[.15,0],[.18,.047],[.178,.054],[.176,.053],[.148,.005],[0,.005]].map(([f,d])=>new we(f,d)),112),s=r.attributes.position;for(let f=0;f<s.count;f++){let d=ir().fromBufferAttribute(s,f);if(d.y>.04){let _=1+.031*Math.sin(Math.atan2(d.x,d.z)*28);s.setXYZ(f,d.x*_,d.y,d.z*_)}}r.computeVertexNormals(),e.add(new je(r,t));let o=new je(new Xn(.181,.008,8,64),n);o.rotation.x=go/2,o.position.y=.05,e.add(o);let a=[16764744,16746574,1029535,15617605,16774333,8900149],c=new An(new an(.032,.086),new At({side:pt}),100);c.frustumCulled=!1,i.add(c);let l=new Nt;for(let f=0;f<c.count;f++)c.setColorAt(f,new Be(a[f%a.length]));let u=[];for(let f=0;f<3;f++){let d=new je(new Xn(1,.018,6,40),new At({color:16767603,transparent:!0,opacity:.8,depthWrite:!1}));i.add(d),u.push(d)}function h(f,d,_,x,p,m=!0){for(let[g,w]of u.entries()){let b=(_-g*.075)/(x?.59:.42);w.visible=b>=0&&b<1,w.visible&&(w.position.copy(f).addScaledVector(d,.23+b*(x?1.06:.63)),w.position.y+=.36+b*.24,w.quaternion.setFromUnitVectors(ir(0,0,1),d),w.scale.setScalar(.055+b*(x?.44:.19)),w.material.opacity=1-b)}if(e.visible=m&&p&&_>.24,c.visible=p&&_>.26&&_<3.8,!e.visible&&!(p&&!m))return;let M=Pl((_-.24)/1.01),S=M+.045*In(M,1);if(e.position.copy(f).addScaledVector(d,1.14-.5*S),e.position.z+=.13*S,e.position.y+=.83*(1-M)+2.21*M*(1-M)+.011+.078*In(_-1.25,.25)+.028*In(_-1.5,.16),e.rotation.set(-2*go*M,3*M,-6*go*M-.41*In(_-1.25,.26)),e.scale.setScalar(Pl(M*9)),!!c.visible){for(let g=0;g<c.count;g++){let w=g*2.39996,b=Math.max(0,_-.26-g%7*.036),E=.32+g%13*.095;l.position.copy(f).addScaledVector(d,1.47+E*b*Math.cos(w)),l.position.z+=Math.sin(w)*E*b,l.position.y+=Math.max(.026,.85+(1.45+g%14*.159)*b-2.27*b*b),l.rotation.set(w+4*b,7*b+w,9*b),l.scale.setScalar(1-ud(b,1.65,3.06)),l.updateMatrix(),c.setMatrixAt(g,l.matrix)}c.instanceMatrix.needsUpdate=!0}}return h}function hd(i,e,t,n,r,s){let o=new ft;i.add(o);let a=Rl();o.add(a.root);let c=a.root,l=w_(o),u=ir(),h=ir(),f=ir(1,0,0),d=ir(),_=Il("hic"),x=Il("bark"),p=Il("power"),m=Il("reply"),M=0,S=0,g=-99,w=0,b=-99,E=!1,I=null,v="roam",y=0,A=!1,L="",U=0,P=0,N=1,C=!1,k=ie=>{v=ie},D=()=>v!=="roam";function G(ie,ye){m.textContent=ie,m.hidden=!1,P=M+ye}function Z(ie,ye=.72){L=ie,U=M+ye}function ne(){k("roam"),y=P=0,g=b=-99,E=A=C=!1,I=null,m.hidden=x.hidden=_.hidden=!0,p.style.transform="scaleX(0)",w=M+.38,x.classList.remove("hold")}let ge=()=>v==="hello"||v==="charge";function ve(ie,ye,ue){if(!ue){if(A=ie,!ie){y=0;return}if(v==="roam"&&M-g>.55){t.bark(!1),Z("Ouaf\u202F!",.49),g=M;return}if(ye){if(v==="hello"&&N===2){k("fit"),g=M,A=!1,t.bark(!1),Z("Wouf\u202F!",.6),x.hidden=!0,G("\xAB\u202FNe bouge plus\u2026\u202F\xBB",1.2);return}v==="hello"&&(k("small"),g=M,t.bark(!1),Z("Wouf\u202F?",.74),x.hidden=!0,G("\xAB Oh, adorable\u202F! Tu sais aussi faire peur\u202F? \xBB",2.45))}}}function Oe(ie){if(k("hello"),A=!1,y=0,I=null,f.set(1,0,0),x.querySelector("span").textContent=N===2?"S\u2019asseoir":"Aboyer",x.hidden=!1,N===2){G("\xAB\u202FTu as tout retrouv\xE9\u202F! Assis, Marlow, que je t\u2019\xE9pingle ta cocarde.\u202F\xBB",4.6),g=-99;return}G("\xAB Fais-moi peur, Marlow\u202F! \xC7a arr\xEAtera mon\u2026 HIC\u202F! \xBB",4.2),w=M+.87,g=-99}function be(ie){if(N===2){let ye=[,["\xAB\u202FBien vu\u202F! J\u2019ai tout sem\xE9 en volant au-dessus de Metz. Quelle t\xEAte en l\u2019air\u202F!\u202F\xBB",3.4],["\xAB\u202FBleu marine et orange\u202F: les couleurs des Ambassadogs\u202F!\u202F\xBB",3.4],["\xAB\u202FLa place est fouill\xE9e. Le reste est tomb\xE9 dans la cath\xE9drale\u202F!\u202F\xBB",3.4],["\xAB\u202FLes vitraux brillent, mais pas autant que toi, Marlow.\u202F\xBB",3.2],["\xAB\u202FPlus qu\u2019une pi\xE8ce\u202F!\u202F\xBB",2.2],["\xAB\u202FTout y est\u202F! Rejoins-moi dans le ch\u0153ur pour la c\xE9r\xE9monie.\u202F\xBB",3.6]];ye[ie]&&G(...ye[ie]);return}ie===1&&G("\xAB Une mirabelle\u202F! J\u2019en avais mis\u2026 HIC\u2026 douze sur ma tarte. \xBB",3.3),ie===2&&G("\xAB \xC0 bien y r\xE9fl\xE9chir, le moule n\u2019\xE9tait pas comestible. \xBB",3.4),ie===3&&G("\xAB Vite, dans la cath\xE9drale\u202F! Je crois que je vais\u2026 HIC\u202F! \xBB",3.3)}function J(ie,ye,ue,ae,Ge,B,it,ze,Se,Me,Je){M=ye;let me=D();P&&M>P&&(m.hidden=!0,P=0),v==="small"&&M-g>1.31&&(k("charge"),x.hidden=!1,A=!1,x.querySelector("span").textContent="Maintenir pour un gros WOUF",x.classList.add("hold")),v==="charge"&&(y=A?Pl(y+ie/1.12):0,p.style.transform="scaleX("+y+")",y>=.9999&&(k("party"),g=M,b=M,E=!1,n(),t.bark(!0),Z("WOUUUUF\u202F!",.85),m.hidden=x.hidden=!0));let Pe=M-g,tt=v==="party";tt&&Pe>1.25&&!E&&(E=!0,t.clang(),Z("CLONG\u202F!",.78),G("\xAB Ah, le voil\xE0, mon moule\u202F! \xBB",1.64)),tt&&Pe>2.91&&b>=0&&(b=-99,t.hic(),Z("Hic\u202F?",.89),G("Marlow vient d\u2019attraper le hoquet\u2026",1.2)),tt&&Pe>4.26&&(k("complete"),m.hidden=!0,s());let We=v==="fit";We&&Pe>.9&&!C&&(C=!0,n(),t.medal(6),Z("CLIC\u202F!",.8)),We&&Pe>2.3&&Pe-ie<=2.3&&G("\xAB\u202FMarlow, Ambassadog officiel de Metz\u202F!\u202F\xBB",2.1),We&&Pe>4.6&&(k("complete"),m.hidden=!0,s()),me||f.set(Math.cos(it),0,Math.sin(it)),N===2?l(B,f,Pe-1.4,We,We&&Pe>1.4||N===2&&v==="complete",!1):l(B,f,Pe,tt,tt||v==="complete"),c.visible=ae||ue&&(!Se||me),N===1&&!tt&&M>w&&c.visible&&v!=="complete"&&(w=M+3.74,!ae&&!Se&&(me||ze?.dist<6)&&(t.hic(),Z("HIC\u202F!",.65)));let T=N===1?In(M-w+3.74,.34):0,H=tt?In(Pe-.1,.84):We?.35*In(Pe-.85,.7):v==="small"?.28*In(Pe-.08,.54):0;if(ae){Me.updateMatrixWorld();let Y=Je?1.78:1.62;d.set(Je?.62:.648,Je?.6:.385,.4).unproject(Me);let se=d.sub(Me.position).normalize();c.position.copy(Me.position).addScaledVector(se,Y),c.position.y+=.025*Math.sin(M*1.72),c.rotation.y=Math.atan2(-se.x,-se.z)-.48,c.scale.setScalar(Je?.145:Math.min(.291,.195*Me.aspect)),a.animate(M,T,0,1,.28)}else if(me)c.position.copy(B),c.position.x+=1.46,c.position.y+=.69+.043*Math.sin(M*1.8),c.rotation.y=-1.2,c.scale.setScalar(Je?.88:.99),a.animate(M,T,H,1,.19);else if(ue&&ze){I!==ze.key&&(u.copy(c.position),h.set(ze.x,Ge.nav.height(ze.x,ze.z)+1.11,ze.z),ze.key>=0&&(h.x+=.43,h.z+=.15),S=M-(I==null?3:0),I=ze.key);let Y=Pl((M-S)/2.27);c.position.lerpVectors(u,h,ud(Y,0,1)),c.position.y+=.12*Math.sin(M*1.88)+Math.sin(Y*go)*Math.min(7,u.distanceTo(h)*.163);let se=B.x-c.position.x,K=B.z-c.position.z;c.rotation.y=Math.atan2(se,K),c.scale.setScalar(.94),a.animate(M,T,0,1,.125)}if(_.hidden=ae||M>U||!L,!_.hidden){Me.updateMatrixWorld();let Y=L==="CLIC\u202F!",se=L.startsWith("C")&&!Y,K=L.startsWith("W")||L.startsWith("O")||L.startsWith("Hic")||Y;d.copy(K?B:c.position),d.y+=K?.68:se?.28:.65,se&&(d.x-=.62),d.project(Me),_.hidden=Math.abs(d.x)>1.05||d.z>1||d.z<-1,_.textContent=L,_.style.left=ot((d.x+1)*50,15,85)+"%",_.style.top=ot((1-d.y)*50,17,75)+"%",_.classList.toggle("loud",tt&&Pe<1)}if(We){let Y=Pe<3.5;return{bounce:Y?0:In(Pe-3.55,.42)*.13,charge:0,lookUp:!0,sit:Y,dressed:C,shine:C?In(Pe-.9,1.3):0}}return{bounce:In(Pe,tt?.51:.32)*(tt?.16:.054),charge:v==="charge"?y:0,lookUp:D(),dressed:N===2&&v==="complete",shine:0}}function re(ie,ye,ue){let ae=ue?1:0,Ge=v==="party"||v==="fit"?.19*In(M-g,2.4):0;ie.position.copy(ye).add(ir(-.65-ae*1.18,.85+ae*.21,1.91-ae*.23+Ge)),ie.fov=ue?72:Math.max(46,62/ie.aspect),ie.lookAt(ye.x+.76,ye.y+.54+Ge*.45,ye.z),ie.updateProjectionMatrix()}return{root:o,dragon:c,update:J,press:ve,reset:ne,encounter:Oe,acting:D,endView:re,collect:be,ready:ge,setLevel:ie=>{N=ie},status:()=>({state:v,charge:y,mould:E,level:N,dressed:C})}}function fd(i,e,t,n){let r=new Tn(256,256,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:ii}),s=new Ji(-1,1,1,-1,.1,15);s.layers.set(3),s.up.set(0,0,-1);for(let d of[t,n])d.traverse(_=>{_.isMesh&&_.layers.enable(3)});let o={value:new z},a={value:new lt},c={value:r.texture},l=new At({side:pt,depthTest:!1,depthWrite:!1,fog:!1});l.onBeforeCompile=d=>{d.uniforms.uProjection=o,d.vertexShader=`uniform vec3 uProjection;
`+d.vertexShader.replace("#include <project_vertex>",`
     vec4 ink=modelMatrix*vec4(transformed,1.);
     ink.xz-=uProjection.xz*(ink.y-uProjection.y);
     gl_Position=projectionMatrix * viewMatrix * ink;
   `)};let u=new Be;function h(d,_,x,p,m,M){if(M){a.value.set(0,0,1,0);return}let[S,g,w]=x?[.12,.14,.29]:[[-.542,.625,.56],[-1.95,.784,.57],[.505,.666,.39]][p],b=m?1.82:p===1?1.37:.99,E=d.x+(m?.7:0);a.value.set(E,d.z,b,w),o.value.set(S,_,g),s.position.set(E,_+5,d.z),s.lookAt(E,_,d.z),s.right!==b&&(s.left=s.bottom=-b,s.right=s.top=b,s.updateProjectionMatrix());let I=i.background,v=i.overrideMaterial,y=e.getRenderTarget(),A=e.getClearAlpha(),L=e.shadowMap.enabled;e.getClearColor(u),i.background=null,i.overrideMaterial=l,e.shadowMap.enabled=!1,e.setClearColor(0,0),e.setRenderTarget(r),e.render(i,s),e.setRenderTarget(y),e.setClearColor(u,A),e.shadowMap.enabled=L,i.overrideMaterial=v,i.background=I}function f(d){d.uniforms.uShadowCenter=a,d.uniforms.uShadowTexture=c,d.fragmentShader=`uniform vec4 uShadowCenter;uniform sampler2D uShadowTexture;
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
     `)}return{draw:h,apply:f}}var T_=[[-34,62.5,.773,0,-1],[-12,62.5,.704,0,-1],[8,62.5,.678,0,-1],[27.6,44.2,.518,-1,0],[27.6,57.2,.68,-1,0]],A_=[[-50.501,2.457,.926,1,0],[-50.501,-2.457,.926,1,0]],Ll=[["La cath\xE9drale depuis la place",0,-35,58.4,[-20,32,0],80],["L\u2019h\xF4tel de ville",0,-49,39,[-17,7,78],60],["Le corps de garde",0,-33,44,[29,7,46],54],["La fa\xE7ade ouest",0,-99,1,[-61,21,0],79],["Le portail",0,-79,0,[-61,3,0],69],["Le banc de la place",0,-34,61,null,0],["La grande nef",1,-53,0,[0,9,0],70],["Les vo\xFBtes",1,-36,0,[-34,41,0],79],["Les vitraux",1,-12,-1,[-12,14,-16],68],["La crois\xE9e du transept",1,7,0,[-61,13,0],66],["Le ch\u0153ur",1,8,0,[28,8,2],66],["Une chaise dans la nef",1,-51.5,2.4,null,0]];function pu(i,e,t){let n;for(let[r,[s,o,a,c,l]]of(i?A_:T_).entries()){let u=yt(e.x,e.z,s,o);if(t!==void 0&&t!==r||n&&n.dist<u)continue;let h=i?0:.507,f=s+h*l-(i?.004:.025)*c,d=o-h*c-(i?.004:.025)*l;n={index:r,x:f,y:a+(i?0:.007),z:d,dist:u,dx:c,dz:l,heading:Math.atan2(l,c),exit:i?[-51.55,Math.sign(o)*1.48]:[f+c*1.35+(r===2?.99:0),d+l*1.35]}}return n}function dd(i,e,t){if(i.clear(e,t))return[e,t];for(let n=.08;n<=3;n+=.08)for(let r=0;r<32;r++){let s=r*Math.PI/16,o=e+n*Math.cos(s),a=t+n*Math.sin(s);if(i.clear(o,a))return[o,a]}throw Error("Point de vue hors de la zone de visite")}function pd(i,e,t,n,r,s,o,a,c){let l=t&&!n?-t.dz*.875:0,u=t&&!n?t.dx*.875:0,h=e.x+l,f=e.y+(t?.805:1.59),d=e.z+u;i.position.set(h,f,d),i.clearViewOffset(),i.fov=ot(o+(c?13:0),24,96),i.lookAt(a.set(h+Math.cos(r)*Math.cos(s),f-Math.sin(s),d+Math.sin(r)*Math.cos(s))),i.updateProjectionMatrix()}function md(i,e){let t=i.querySelectorAll("section");Ll.forEach(([n,r,s,o,a],c)=>{let l=document.createElement("button");l.dataset.spot=c,l.type="button";let u=document.createElementNS("http://www.w3.org/2000/svg","svg"),h=document.createElementNS(u.namespaceURI,"use");h.setAttribute("href",a?"#pin":"#sofa"),u.append(h),l.append(u,document.createTextNode(n)),l.addEventListener("click",()=>e(c)),t[r].append(l)})}var Ht=[{label:"La cath\xE9drale",zone:0,spot:[-33,52.5],aim:[-30,6,14],tip:"Mets la cath\xE9drale derri\xE8re Marlow."},{label:"L\u2019h\xF4tel de ville",zone:0,spot:[-24,59],aim:[-24,5,67.6],tip:"L\u2019h\xF4tel de ville doit \xEAtre dans la photo."},{label:"Le banc de la place",zone:0,spot:[-12,62],bench:1,tip:"Assieds Marlow sur le banc."},{label:"Avec Ozzy",zone:0,friend:!0,tip:"Appelle Ozzy et prenez la pose tous les deux."},{label:"Les vitraux",zone:1,spot:[-12,-10],aim:[-12,6,-15.5],tilt:-.3,tip:"Les vitraux doivent \xEAtre derri\xE8re Marlow."},{label:"Le Graoully dans le ch\u0153ur",zone:1,spot:[14,0],aim:[15.9,1.05,.42],dragon:!0,tip:"Le Graoully doit \xEAtre dans la photo."}],E_="#f6c84c",C_="#1f2c5c";function R_(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.translate(128,128);let t=e.createRadialGradient(0,0,40,0,0,128);t.addColorStop(0,"rgba(255,214,110,.55)"),t.addColorStop(.72,"rgba(255,196,70,.3)"),t.addColorStop(1,"rgba(255,190,60,0)"),e.fillStyle=t,e.fillRect(-128,-128,256,256),e.strokeStyle="#ffe7a3",e.lineWidth=9,e.beginPath(),e.arc(0,0,92,0,7),e.stroke(),e.fillStyle="#ffd25e";for(let[r,s,o,a]of[[0,22,34,28],[-40,-14,13,17],[-15,-42,13,17],[15,-42,13,17],[40,-14,13,17]])e.beginPath(),e.ellipse(r,s,o,a,0,0,7),e.fill();let n=new jt(i);return n.colorSpace=xt,n}var gd=i=>"\u2605".repeat(i)+"\u2606".repeat(3-i);function xd(i){let e=new ft;e.name="Album",i.add(e);let t=new At({map:R_(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),n=new At({color:16766315,transparent:!0,opacity:.18,depthWrite:!1,side:pt,blending:ni}),r=Ht.map(()=>{let I=new ft,v=new je(new an(1.1,1.1).rotateX(-Math.PI/2),t),y=new je(new En(.42,.5,2.6,24,1,!0),n);return y.position.y=1.3,I.add(v,y),I.visible=!1,e.add(I),I}),s=Rl();s.root.scale.setScalar(.99),s.root.visible=!1,e.add(s.root);let o=new Map,a=new Map,c=!1,l=0;function u(I,v,y){c=y,l=v,a.clear();for(let[U,P]of Ht.entries()){if(r[U].visible=!1,!y||P.zone!==v||!P.spot)continue;let[N,C]=P.spot;if(!I.nav.clear(N,C))for(let k=.1;k<3&&!I.nav.clear(N,C);k+=.1)for(let D=0;D<24;D++){let G=P.spot[0]+k*Math.cos(D*Math.PI/12),Z=P.spot[1]+k*Math.sin(D*Math.PI/12);if(I.nav.clear(G,Z)){N=G,C=Z;break}}a.set(U,[N,C]),r[U].position.set(N,I.nav.height(N,C)+.02,C)}let[A,,L]=Ht[5].aim;s.root.position.set(A,I.nav.height(A,L)+.72,L),s.root.rotation.y=-1.25,s.root.visible=y&&v===1}function h(I,v){let y=Ht[I];return y.zone!==l?null:y.friend?v?[v.x,v.z]:null:a.get(I)||null}function f(I,v,y){let A=-1,L=null,U=1/0;for(let[P,N]of Ht.entries()){let C=h(P,y);if(!C)continue;let k=yt(v.x,v.z,...C),D=N.friend?3.6:N.bench!=null?2.6:1.7;k<D&&(A<0||!o.has(P))&&(A=P),!o.has(P)&&k<U&&(U=k,L={key:P,x:C[0],z:C[1],dist:k});let G=r[P];N.spot&&(G.visible=c&&!o.has(P),G.children[0].rotation.y=I*.6,G.children[1].material.opacity=.13+.07*Math.sin(I*2.4+P))}return s.root.visible&&s.animate(I,0,0,1,-.15),{near:A,next:L}}let d=new z,_=new z,x=new z,p=992/1116;function m(I,v,y=.92){d.copy(v).project(I);let A=Math.min(1,p/I.aspect),L=Math.min(1,I.aspect/p);return d.z>-1&&d.z<1&&Math.abs(d.x)<y*A&&Math.abs(d.y)<y*L}function M(I,{camera:v,dog:y,face:A,sitting:L,seated:U,golden:P,ozzy:N}){let C=Ht[I],k=[];y.getObjectByName("Tete").getWorldPosition(_);let D;C.bench!=null?D=!!U:C.friend?D=!!N&&m(v,x.set(N.x,_.y-.05,N.z),.95):D=[1,.6,.3].some(be=>m(v,x.set(C.aim[0],C.aim[1]*be,C.aim[2]),.95)),D||k.push(C.tip),x.copy(v.position).sub(_),x.y=0,x.normalize();let G=Math.cos(A)*x.x+Math.sin(A)*x.z,Z=v.position.distanceTo(_),ne=m(v,_,.9)&&G>.55&&Z>.6&&Z<7;ne||k.push("Touche l\u2019appareil photo pour voir Marlow de face.");let ge=!!L||!!U;ge||k.push("Assieds Marlow pour la pose.");let ve=Number(D)+Number(ne)+Number(ge),Oe=P&&ve<3&&ve>0;return Oe&&ve++,{stars:Math.max(1,ve),tips:k,glow:Oe}}function S(I,v,y){let k=document.createElement("canvas");k.width=1080,k.height=1350;let D=k.getContext("2d");D.fillStyle="#fffdf8",D.fillRect(0,0,1080,1350);let G=I.width,Z=I.height,ne=992/1116,ge=G,ve=G/ne;return ve>Z&&(ve=Z,ge=Z*ne),D.drawImage(I,(G-ge)/2,(Z-ve)/2,ge,ve,44,44,992,1116),D.textAlign="center",D.textBaseline="middle",D.fillStyle=C_,D.font="italic 600 54px Georgia,serif",D.fillText(Ht[v].label,1080/2,1222),D.fillStyle=E_,D.font="54px system-ui,sans-serif",D.fillText(gd(y),1080/2-150,1298),D.fillStyle="#8a6a3a",D.font="600 30px system-ui,sans-serif",D.textAlign="left",D.fillText("Marlow \xE0 Metz \xB7 Ambassadog",1080/2-60,1300),k.toDataURL("image/jpeg",.9)}function g(I,v,y){let A=o.get(I);return A&&A.stars>v.stars?!1:(o.set(I,{...v,image:y}),!0)}function w(){o.clear()}return{root:e,mount:u,update:f,score:M,develop:S,keep:g,reset:w,marks:I=>{for(let[v,y]of r.entries())y.visible=I&&c&&!!Ht[v].spot&&Ht[v].zone===l&&!o.has(v)},taken:o,total:()=>[...o.values()].reduce((I,v)=>I+v.stars,0),stars:gd,count:()=>o.size}}function vd(i,e){let t=i.querySelector("#albumGrid");t.textContent="",i.querySelector("#albumScore").textContent=e.total()+" \xE9toiles sur 18 \xB7 Bravo, Marlow !";for(let[n,r]of Ht.entries()){let s=e.taken.get(n),o=document.createElement("figure");if(s){let c=document.createElement("img");c.src=s.image,c.alt="Photo de Marlow \xB7 "+r.label,o.append(c)}let a=document.createElement("figcaption");if(a.textContent=r.label+(s?" \xB7 "+e.stars(s.stars):""),o.append(a),s){let c=document.createElement("button");c.className="secondary",c.type="button",c.textContent="Enregistrer",c.addEventListener("click",()=>I_(s.image,"marlow-metz-"+(n+1)+".jpg")),o.append(c)}t.append(o)}i.showModal()}async function I_(i,e){try{let n=atob(i.split(",")[1]),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);let s=new Blob([r],{type:"image/jpeg"}),o=new File([s],e,{type:"image/jpeg"});if(navigator.canShare?.({files:[o]})){await navigator.share({files:[o],title:"Marlow \xE0 Metz"});return}}catch(n){if(n?.name==="AbortError")return}let t=document.createElement("a");t.href=i,t.download=e,document.body.append(t),t.click(),t.remove()}var Si=Math.PI,P_={Eddy:[{zone:0,at:[-29.25,29.55],face:0,reach:3.4,where:"derri\xE8re la jardini\xE8re"},{zone:0,at:[1.5,29.55],face:Si,reach:3.4,where:"derri\xE8re la jardini\xE8re"},{zone:1,at:[-35,-9.3],face:0,where:"derri\xE8re une colonne"},{zone:1,at:[4,9.6],face:Si,where:"derri\xE8re une colonne du ch\u0153ur"}],Arya:[{zone:0,at:[-12,62.75],face:0,reach:2.2,where:"sous un banc"},{zone:0,at:[8,62.75],face:Si,reach:2.2,where:"sous un banc"},{zone:1,at:[-30,6.2],face:0,where:"derri\xE8re les chaises"},{zone:1,at:[-48,-6.2],face:Si,where:"derri\xE8re les chaises"}]};function mu(i,e,t,n){let r=document.createElement("canvas");r.width=e,r.height=t,i(r.getContext("2d"));let s=new jt(r);s.colorSpace=xt;let o=new gi(new Qn({map:s,transparent:!0,depthWrite:!1}));return o.scale.set(n*e/t,n,1),o.renderOrder=3,o}function L_(i){return mu(e=>{e.fillStyle="rgba(33,43,39,.82)",e.beginPath(),e.roundRect(4,4,248,88,44),e.fill(),e.fillStyle="#ffcb78",e.font="600 52px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,128,50)},256,96,.11)}function D_(){let i=new Qt(1,22,16),e=s=>{let o=new dt({color:s,specular:1315087,shininess:7});return o.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
        float silk = pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.6);
        outgoingLight += diffuseColor.rgb*silk*.16;
        #include <opaque_fragment>
      `)},o},t=(s,o=60)=>new dt({color:s,specular:10129290,shininess:o});function n(s,o,a,c,l,u,h=u,f=u,d=0,_=0,x=0){let p=new je(i,o);return p.position.set(a,c,l),p.scale.set(u,h,f),p.rotation.set(d,_,x),p.castShadow=!0,s.add(p),p}function r(s,o,a,c){let l=new ft;return l.position.set(o,a,c),s.add(l),l}return{mat:e,shiny:t,blob:n,joint:r,pink:new dt({color:14185338,specular:4206640,shininess:40}),shine:new At({color:16777215})}}function U_(i){let e=i.mat(14857073),t=i.mat(15914662),n=i.mat(13342291),r=i.shiny(1380366),s=i.shiny(2758152,110),o=new ft;o.name="Eddy";let a=i.joint(o,0,0,0);a.scale.setScalar(1.5);let c=.215,l=i.joint(a,0,.25,0);i.blob(l,e,0,0,0,.19,.095,.09),i.blob(l,n,-.03,.05,0,.14,.05,.075),i.blob(l,e,.13,0,0,.085,.1,.085),i.blob(l,t,.165,-.055,0,.06,.08,.066),i.blob(l,t,0,-.07,0,.15,.04,.072),i.blob(l,e,.17,.08,0,.07,.09,.072,0,0,-.55);let u=i.joint(l,.22,.145,0);i.blob(u,e,0,.01,0,.07,.064,.064),i.blob(u,e,.075,-.014,0,.068,.038,.042),i.blob(u,t,.078,-.042,0,.05,.022,.036),i.blob(u,r,.134,-.006,0,.018,.015,.022);let h=i.blob(u,i.pink,.1,-.06,0,.026,.008,.018),f=[];for(let x of[-1,1]){i.blob(u,s,.045,.022,x*.036,.012),i.blob(u,i.shine,.055,.027,x*.04,.004);let p=i.joint(u,-.005,.035,x*.058);i.blob(p,n,.012,-.045,x*.008,.036,.062,.018,x*.1),p.userData.side=x,f.push(p)}let d=i.joint(l,-.19,.045,0);i.blob(d,e,-.05,0,0,.065,.028,.03,0,0,.2),i.blob(d,t,-.12,-.03,0,.07,.04,.026,0,0,.45),i.blob(d,t,-.18,-.08,0,.05,.034,.022,0,0,.8);let _=[];for(let[x,p,m]of[[.13,.06,1],[.13,-.06,1],[-.13,.06,0],[-.13,-.06,0]]){let M=i.joint(a,x,c,p);i.blob(M,e,0,-.06,0,.04,.085,.04),i.blob(M,t,-.024,m?-.07:-.05,0,.026,m?.055:.075,.034);let S=i.joint(M,0,-.11,0);i.blob(S,e,0,-.04,0,.032,.055,.031),i.blob(S,t,.012,-.086,0,.036,.02,.032),_.push({hip:M,knee:S,front:!!m})}return{name:"Eddy",fem:!1,dog:o,model:a,body:l,head:u,tail:d,ears:f,legs:_,tongue:h,hipY:c*1.5,bodyY:.25,shade:1.9,tagY:1.05,stride:.36,lie:{front:1.45,rear:1.5}}}function N_(i){let e=i.mat(16183786),t=i.mat(13608328),n=i.mat(11832692),r=i.shiny(8213586,50),s=i.shiny(9414317,110),o=i.shiny(1052688,110),a=new ft;a.name="Arya";let c=i.joint(a,0,0,0);c.scale.setScalar(1.25);let l=.15,u=i.joint(c,0,.2,0);i.blob(u,e,0,0,0,.17,.1,.115),i.blob(u,t,-.05,.06,.025,.1,.055,.085),i.blob(u,n,-.1,.045,-.04,.06,.045,.06),i.blob(u,e,.1,-.01,0,.11,.105,.12),i.blob(u,e,.15,.045,0,.08,.08,.1,0,0,-.3);let h=i.joint(u,.19,.085,0);i.blob(h,e,0,0,0,.1,.088,.105),i.blob(h,e,.085,-.03,0,.046,.046,.082);for(let p of[-1,1])i.blob(h,e,.085,-.062,p*.05,.042,.036,.036),i.blob(h,t,.02,.035,p*.06,.065,.058,.048);i.blob(h,e,.06,.045,0,.045,.05,.03),i.blob(h,t,-.05,.045,0,.055,.05,.08),i.blob(h,r,.132,-.006,0,.02,.017,.036);let f=i.blob(h,i.pink,.105,-.086,0,.026,.008,.022),d=[];for(let p of[-1,1]){i.blob(h,s,.078,.03,p*.056,.014),i.blob(h,o,.089,.031,p*.058,.006);let m=i.joint(h,-.02,.075,p*.088);i.blob(m,n,0,0,0,.04,.026,.026,0,0,-.4),m.userData.side=p,d.push(m)}let _=i.joint(u,-.17,.03,0);i.blob(_,e,-.025,0,0,.035,.024,.024,0,0,.3);let x=[];for(let[p,m,M]of[[.1,.078,1],[.1,-.078,1],[-.11,.072,0],[-.11,-.072,0]]){let S=i.joint(c,p,l,m);i.blob(S,M?e:p<0&&m>0?t:e,0,-.045,0,.046,.066,.046);let g=i.joint(S,0,-.08,0);i.blob(g,e,0,-.03,0,.038,.04,.036),i.blob(g,e,.012,-.058,0,.04,.018,.035),x.push({hip:S,knee:g,front:!!M})}return{name:"Arya",fem:!0,dog:a,model:c,body:u,head:h,tail:_,ears:d,legs:x,tongue:f,hipY:l*1.25,bodyY:.2,shade:1.6,tagY:.72,stride:.26,lie:{front:1.4,rear:-1.35}}}function _d(i,e){let t=D_(),n=new ft;n.name="Cache-cache",i.add(n);let r=new At({color:1644324,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),s=new ei(.2,24).rotateX(-Si/2),o=mu(g=>{g.font="italic 700 74px Georgia,serif",g.textAlign="center",g.textBaseline="middle",g.lineWidth=10,g.strokeStyle="rgba(30,36,48,.7)",g.fillStyle="#ffffff";for(let[w,b,E,I]of[["z",70,150,.7],["z",128,100,.85],["Z",190,46,1]])g.save(),g.translate(b,E),g.scale(I,I),g.strokeText(w,0,0),g.fillText(w,0,0),g.restore()},256,192,.42);o.visible=!1,n.add(o);let a=[U_(t),N_(t)].map((g,w)=>(g.side=w?1:-1,g.ground=new je(s,r.clone()),g.ground.scale.set(g.shade,1,g.shade*.55),g.tag=L_(g.name),g.tag.visible=!1,g.heart=mu(b=>{b.fillStyle="#ff5a6e",b.font="200px serif",b.textAlign="center",b.textBaseline="middle",b.fillText("\u2665",128,140)},256,256,.22),g.heart.visible=!1,n.add(g.dog,g.ground,g.tag,g.heart),Object.assign(g,{pos:{x:0,z:0},heading:0,spd:0,phase:0,lieAmt:1,hop:0,wag:0,wagPhase:0,breath:Math.random()*9,state:"hidden",since:0,found:!1,spot:null,lastSnore:-9,lookYaw:0}),g)),c=null,l=0,u=!1;function h(){let g=Math.random()<.5?0:1;for(let[w,b]of a.entries()){let E=P_[b.name].filter(I=>I.zone===(w===g?0:1));b.spot=E[Math.floor(Math.random()*E.length)],b.found=!1,b.state="hidden",b.lieAmt=1}}h();function f(g,w,b){for(let E of[1.3,.9,.5]){let I=b+g.side*1.3,v=w.x+Math.cos(I)*E,y=w.z+Math.sin(I)*E;if(c.clear(v,y)){g.pos.x=v,g.pos.z=y;return}}g.pos.x=w.x,g.pos.z=w.z}function d(g,w,b,E,I){c=g.nav,l=w,u=b;for(let v of a){let y=b&&(v.found||v.spot.zone===w);v.dog.visible=v.ground.visible=y,v.tag.visible=v.heart.visible=!1,y&&(v.found?(f(v,E,I),v.heading=I,v.state="follow",v.lieAmt=0):([v.pos.x,v.pos.z]=v.spot.at,v.heading=v.spot.face,v.state="hidden",v.lieAmt=1),v.spd=0)}}function _(g){let w=null;for(let b of a){if(b.found||!u||b.spot.zone!==l)continue;let E=yt(g.x,g.z,b.pos.x,b.pos.z);(!w||E<w.d)&&(w={p:b,d:E,reach:b.spot.reach??1.7})}return w}let x=()=>a.some(g=>!g.found&&g.spot.zone!==l);function p(g,w,b){if(g.found=!0,g.state="joy",g.since=w,g.heartAt=w,g.leap=null,b&&!c.clear(g.pos.x,g.pos.z)){let E=Math.atan2(g.pos.z-b.z,g.pos.x-b.x);for(let I of[1.1,.8,.5]){let v=b.x+Math.cos(E)*I,y=b.z+Math.sin(E)*I;if(c.clear(v,y)){g.leap={x0:g.pos.x,z0:g.pos.z,x:v,z:y};break}}}return e.friend?.(g.name==="Eddy"),g}function m(g,w,b,E,I=9){if(g.spd=Et(g.spd,E,E>g.spd?5:8,w),b!=null&&(g.heading=si(g.heading,b,I,w)),g.spd<.01)return;let v=g.spd*w;c.motion(g.pos,Math.cos(g.heading)*v,Math.sin(g.heading)*v)}function M(g,w,b,E,I){let v=g.lieAmt,y=ot(g.spd*.32,0,.5)*(1-v);g.phase=(g.phase+w*g.spd/g.stride)%1;let A=[0,.5,.5,0];for(let[U,{hip:P,knee:N,front:C}]of g.legs.entries()){let k=(g.phase+A[U])*2*Si,D=Math.pow(Math.max(0,Math.cos(k)),1.4)*y;P.rotation.z=Math.sin(k)*y+v*(C?g.lie.front:g.lie.rear),N.rotation.z=(C?-1.2:1)*D+v*(C?-.25:g.lie.rear>0?-.9:.5)}g.breath+=w*(I?1.6:E&&g.spd<.5?8:2.4);let L=Math.sin(g.phase*4*Si)*.006*y;g.model.position.y=-v*g.hipY*.74,g.body.position.y=g.bodyY+L+.003*Math.sin(g.breath),g.body.scale.set(1,1+.016*Math.sin(g.breath),1+.02*Math.sin(g.breath)),g.head.rotation.set(0,g.lookYaw,I?-.32:v*.05+.05*Math.sin(b*1.2)),g.wag=Et(g.wag,E?1:.25,2.5,w),g.wagPhase+=w*kt.lerp(4,15,g.wag),g.tail.rotation.set(Math.sin(g.wagPhase)*.6*g.wag,0,.25+.25*g.wag);for(let U of g.ears)U.rotation.x=U.userData.side*(.05+.04*Math.sin(g.breath*.5));g.tongue.visible=E||g.spd>1.4}function S(g,w,b,E,I){if(!I||!u){o.visible=!1;return}g=Math.min(g,.05);let v=null;for(let y of a){if(!y.dog.visible)continue;let A=yt(b.x,b.z,y.pos.x,y.pos.z),L=Math.atan2(b.z-y.pos.z,b.x-y.pos.x),U=!1,P=!1;if(y.state==="hidden")y.lieAmt=1,y.spd=0,y.name==="Eddy"?(U=Math.sin(w*.9)>.35,y.lookYaw=Et(y.lookYaw,A<12?ot(Rn(L-y.heading),-.8,.8)*-1:0,2,g)):(P=!0,A<10&&(v=y,w-y.lastSnore>2.9&&(y.lastSnore=w,e.snore?.(.45*(1-A/10)))));else if(y.state==="joy"){let k=w-y.since;if(U=!0,y.lieAmt=Et(y.lieAmt,0,9,g),y.lookYaw=Et(y.lookYaw,0,6,g),y.leap){let D=y.leap,G=ot((k-.35)/.75,0,1),Z=G*G*(3-2*G);y.pos.x=D.x0+(D.x-D.x0)*Z,y.pos.z=D.z0+(D.z-D.z0)*Z,y.heading=si(y.heading,G<1?Math.atan2(D.z-D.z0,D.x-D.x0):L,10,g),y.hop=Math.sin(G*Si)*1.15}else y.heading=si(y.heading,L,8,g),y.hop=Math.pow(Math.max(0,Math.sin(k*7.5)),.8)*.07*Math.max(0,1-k/1.6);k>(y.leap?1.9:1.7)&&(y.state="follow",y.hop=0,y.leap=null)}else{U=!0,y.lieAmt=0,A>14&&(f(y,b,E),y.spd=0);let k=E+y.side*.9,D=y.name==="Eddy"?.88:.72,G=b.x+Math.cos(k)*D,Z=b.z+Math.sin(k)*D,ne=yt(y.pos.x,y.pos.z,G,Z);m(y,g,ne>.15?Math.atan2(Z-y.pos.z,G-y.pos.x):E,ne>.15?ot(ne*2.4,0,4.6):0,ne>.15?9:4),y.lookYaw=Et(y.lookYaw,y.spd<.3?ot(Rn(L-y.heading),-.8,.8)*-1:0,4,g)}M(y,g,w,U,P);let N=c.height(y.pos.x,y.pos.z);y.dog.position.set(y.pos.x,N+y.hop+.003,y.pos.z),y.dog.rotation.y=-y.heading,y.ground.position.set(y.pos.x,N+.012,y.pos.z),y.ground.rotation.y=-y.heading,y.tag.visible=y.found&&A<5,y.tag.position.set(y.pos.x,N+y.tagY,y.pos.z);let C=w-(y.heartAt??-9);y.heart.visible=C<1.4,y.heart.visible&&(y.heart.position.set(y.pos.x,N+y.tagY+.2*C,y.pos.z),y.heart.material.opacity=1-C/1.4)}if(o.visible=!!v,v){let y=c.height(v.pos.x,v.pos.z),A=w*.35%1;o.position.set(v.pos.x,y+.62+.3*A,v.pos.z),o.material.opacity=Math.sin(A*Si)}}return{shuffle:h,mount:d,update:S,nearest:_,elsewhere:x,find:p,pals:a,total:a.length,count:()=>a.filter(g=>g.found).length}}var Te=i=>document.getElementById(i),Pn=(i,e)=>Te(i).querySelector("span").textContent=e,xo=(i,e)=>Te(i).querySelector("use").setAttribute("href","#"+e),gu=(i,e)=>{Te("loading").querySelector("i").style.width=i+"%",Pn("loading",e)},ts=()=>new Promise(i=>requestAnimationFrame(i)),xu=matchMedia("(prefers-reduced-motion: reduce)").matches,vo=Math.PI;function yd(i=null){let e=new an(.91,.57).rotateX(-vo/2);if(!i){let n=document.createElement("canvas");n.width=n.height=128;let r=n.getContext("2d"),s=r.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(24,16,25,.89)"),s.addColorStop(.38,"rgba(24,16,29,.63)"),s.addColorStop(.75,"rgba(14,11,19,.14)"),s.addColorStop(1,"rgba(12,9,16,0)"),r.fillStyle=s,r.fillRect(0,0,128,128),i=new jt(n),i.colorSpace=xt}let t=new je(e,new At({transparent:!0,map:i,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return t.renderOrder=2,t}function It(i,e){Te(i).addEventListener("click",t=>{t.currentTarget.blur(),e()})}function Md(i){console.error(i),document.body.classList.add("loading"),Te("failure").hidden=!1,Te("intro").style.display="flex",Te("loading").hidden=!0,Te("failure").textContent="Le d\xE9cor 3D n\u2019a pas pu se charger. Ouvre le fichier complet dans une version r\xE9cente de Safari ou de Chrome avec WebGL activ\xE9."}async function F_(){let i=Te("view"),e=Te("menu"),t=Te("atlas"),n=new Sl({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"});n.outputColorSpace=xt;let r=new Is,s=new $t(54,1,.028,275),o=ad(r,n),a=new Set,c=ld(),l=new no(16772296,.28,1.35),u=yd(),h=Te("guide"),f=new z,d=new z,_=Te("explain").textContent,x=0,p=0,m=!0,M=!1,S=!1,g=!1,w=1.8,b=.095,E=0,I=0,v=0,y=0,A=0,L=0,U=0,P=0,N=1.65,C,k=0,D=0,G=0,Z=0,ne=0,ge=null,ve=!1,Oe=0,be=!0,J=!1,re=null,ie="auto",ye=!1,ue=!1,ae=null,Ge=!1,B=68,it=!1,ze=null,Se=-1,Me=1,Je=!1;try{Je=localStorage.getItem("metz.marlow.ambassadog")==="1"}catch{}let me=!1,Pe=!1,tt=-1,We=-1,F=-1,T=null,H=0,Y=!1,se=-1,K=-9,Ne=()=>be?Me:me?3:Y?4:!1,he=hd(r,i,c,Wt,Ue,()=>{if(Me===2){Je=!0;try{localStorage.setItem("metz.marlow.ambassadog","1")}catch{}}S=!0,vt(!0)}),Ee=xd(r),Fe=Te("albumBook"),fe=_d(r,c),V=0,ee=0,le=1,oe=0,Ae=0,O=1,te=1;function de(){O=Math.max(1,window.innerWidth),te=Math.max(1,window.innerHeight);let q=ie==="eco"?106e4:ie==="hd"?416e4:239e4,pe=Math.min(ie==="hd"?Math.max(1.35,devicePixelRatio):devicePixelRatio||1,Math.sqrt(q/(O*te)),2)*le;n.getPixelRatio()!==pe&&n.setPixelRatio(pe),n.setSize(O,te,!1),s.aspect=O/te,s.updateProjectionMatrix(),Te("quality").title="D\xE9finition de l\u2019image \xB7 "+i.width+" \xD7 "+i.height}try{let q=localStorage.getItem("metz.marlow.quality");["auto","eco","hd"].includes(q)&&(ie=Te("resolution").value=q)}catch{}de(),o.detail(ie),Te("resolution").addEventListener("change",q=>{ie=q.target.value,le=1,V=ee=0,de(),o.detail(ie),q.target.blur();try{localStorage.setItem("metz.marlow.quality",ie)}catch{}J||C?.detail(ie).catch(()=>Ue("Textures conserv\xE9es \xE0 leur d\xE9finition pr\xE9c\xE9dente.")),m||Ue(i.width+" \xD7 "+i.height+" pixels",1.65)}),gu(24,"Marlow lisse sa collerette\u2026"),await ts();let _e=await od(),ce=$f(_e.root),Q=fd(r,n,_e.root,he.dragon),Le=_e.root.getObjectsByProperty("isBone",!0).filter(q=>q.name.startsWith("Patte_")),qe=Le.map(()=>yd(u.material.map)),ct=new z;r.add(_e.root,u,l,...qe),gu(46,"Sur les pav\xE9s de la place d\u2019Armes\u2026"),await ts(),C=await fu(0,a,1,Q,ie),gu(90,"La balade va commencer\u2026"),await ts();function Ue(q,pe=2.5){Te("notice").textContent=q,Te("notice").hidden=!1,Z=D+pe}function Wt(){xu||(Te("flash").classList.remove("shine"),Te("flash").offsetWidth,Te("flash").classList.add("shine"))}function ht(){let q=a.size,pe=be&&Me===1,Qe=be&&Me===2;Te("found").textContent=me?Ee.count():Y?fe.count():q,Pn("score",pe?"/ 3":Y?"/ 2":"/ 6"),xo("score",pe?"plum":Qe?"rosette":me?"camera":Y?"paw":"medal"),Te("score").setAttribute("aria-label",me?Ee.count()+" photos sur six":Y?fe.count()+" copains trouv\xE9s sur deux":q+(pe?" mirabelles sur trois":Qe?" pi\xE8ces de la cocarde sur six":" m\xE9dailles sur six")),Pn("where",Mi[x].label),Pn("warp",Mi[1-x].short),Pn("light",du[p]),xo("light",["sun","sunset","moon"][p]),Te("light").hidden=x===1,Te("callOzzy").hidden=!!x||m||be||Y,document.body.classList.toggle("visiting",ue),h.hidden=ue||S||he.acting(),Pn("bench",ae?"Repartir":x?"Chaise":"Banc"),Te("bench").title=ae?"Repartir (B)":x?"S\u2019asseoir dans la nef (B)":"S\u2019asseoir sur le banc le plus proche (B)",Te("bench").setAttribute("aria-label",Te("bench").title),Te("bench").classList.toggle("active",!!ae),Te("eyes").classList.toggle("active",Ge),Te("eyes").title=Ge?"Revoir Marlow (V)":"\xC0 hauteur des yeux (V)",Te("eyes").setAttribute("aria-label",Te("eyes").title),xo("eyes",Ge?"paw":"eye"),Te("objective").hidden=m||S||!(be||me||Y),Y||(Te("objective").textContent=me?We>=0?"Photo\u202F: "+Ht[We].label:T?"Prochaine photo\u202F: "+Ht[T.key].label:x?"Retourne sur la place":"Entre dans la cath\xE9drale":Qe?x?q<6?"Cherche les pi\xE8ces dans la cath\xE9drale":"Rejoins le Graoully dans le ch\u0153ur":q<3?"Retrouve les pi\xE8ces de la cocarde":"Entre dans la cath\xE9drale":x?"Retrouve le Graoully":q<3?"Ramasse les mirabelles":"Rejoins la cath\xE9drale"),Te("warp").hidden=be&&q<3,Te("portrait").classList.toggle("active",g),Te("shutterBar").hidden=!me||m||S||We<0,document.body.classList.toggle("shooting",!Te("shutterBar").hidden),Pn("pose",ae||Pe?"Se lever":"S\u2019asseoir")}function oi(){let[q,pe,Qe]=Mi[x].home;if(E=Qe,I=m?E+vo-.18:E,N=w=1.8,b=.095,g=!1,f.set(q,C.nav.height(q,pe),pe),v=y=A=L=U=0,_e.root.position.copy(f),_e.root.rotation.y=-I,P=0,ne=0,ve=!1,ge=null,re=null,he.reset(),document.body.classList.remove("encounter"),it=Ge=!1,ae=null,B=68,Pe=!1,We=F=-1,T=null,Ee.mount(C,x,me&&!m),se=-1,Te("objective").removeAttribute("data-heat"),Te("pointer").style.visibility="",document.body.classList.remove("noUI"),_e.root.visible=u.visible=!0,fe.mount(C,x,Y&&!m,f,I),ue)if(x||C.flock(),ze!=null){let Ve=ze;ze=null,j(Ve)}else x===0?rr(-34.5,56.15,-1.28):rr(-53,0,0);ht()}function yn(q){x=q,C.setMode(Ne()),r.add(C.root),o.apply(C,p),oi()}async function Mn(q){if(!J){if(q===x){C.setMode(Ne()),oi();return}J=!0,Ce.clear(),he.reset(),Pn("journey",q?"Vers la cath\xE9drale\u2026":"Retour sur la place d\u2019Armes\u2026"),document.body.classList.add("transition");try{await ts(),await ts(),r.remove(C.root),C.dispose(),C=null,n.renderLists.dispose(),await ts(),C=await fu(q,a,Ne(),Q,ie),yn(q),at(.001),c.place(x===1),m||(Wt(),(!ue||!ae)&&Ue(Mi[x].label,1.9)),m||i.focus({preventScroll:!0}),G=performance.now(),ee=V=0}catch(pe){M=!1,Md(pe)}finally{J=!1,document.body.classList.remove("transition")}}}function cn(q=!0,pe=!1){!m||!M||e.open||(m=!1,be=q,ue=pe,document.body.classList.remove("welcome"),he.setLevel(Me),k=0,C.setMode(Ne()),oi(),Ue(ue?"Glisse pour regarder autour de toi. Choisis un point de vue avec la boussole.":Y?"Eddy et Arya se sont cach\xE9s ! Suis ton flair : plus il chauffe, plus tu es pr\xE8s. Approche-toi ou fais \xAB Wouf \xBB.":me?"Le Graoully pr\xE9pare un album souvenir\u202F: prends six photos de Marlow. Suis la fl\xE8che jusqu\u2019aux empreintes dor\xE9es.":be&&Me===2?"Suis la fl\xE8che\u202F: les six pi\xE8ces de la cocarde Ambassadog sont sem\xE9es entre la place et la nef.":be?"Suis la fl\xE8che et rapporte trois mirabelles au Graoully.":"Retrouve six m\xE9dailles sur la place et dans la nef.",ue?5:3.6),i.focus({preventScroll:!0}))}function vt(q=!1){if(!M||e.open||J)return;Ce.clear(),c.pause(!0),e.classList.toggle("won",q),ye=q&&be;let pe=be&&Me===2;xo("award",pe?"rosette":be?"plum":Y?"paw":"medal"),e.querySelector("h2").textContent=ye&&pe?"Marlow, Ambassadog\u202F!":ye?"Hoquet gu\xE9ri !":q&&Y?"Tous trouv\xE9s !":q?"Bravo, Marlow !":m?"Commandes":"En pause",Te("explain").textContent=ye&&pe?"Le Graoully a \xE9pingl\xE9 la cocarde Ambassadog sur la collerette de Marlow. Le voil\xE0 ambassadeur canin officiel de Metz, et il la garde pour toutes ses balades !":ye?"Le Graoully a recrach\xE9 son moule \xE0 tarte. Les cloches de Metz se taisent enfin. Enfin\u2026 Marlow\u202F? \xAB Hic\u202F! \xBB":q&&Y?"Eddy et Arya sont sortis de leur cachette. Les ambassadeurs canins de Metz se baladent ensemble !":q?"Les six m\xE9dailles sont r\xE9unies. Continue \xE0 explorer Metz ou repars \xE0 leur recherche.":Y?"Eddy et Arya se cachent, l\u2019un sur la place, l\u2019autre dans la cath\xE9drale. Suis ton flair : plus il chauffe, plus tu es pr\xE8s. Approche-toi ou fais \xAB Wouf \xBB pour les d\xE9busquer.":me?"Prends six photos de Marlow pour l\u2019album du Graoully. Va sur une empreinte dor\xE9e, touche Clic\u202F! pour le voir de face, assieds-le pour la pose, puis Clic\u202F! encore. Jusqu\u2019\xE0 trois \xE9toiles par photo.":ue?"Explore la place et la cath\xE9drale avec Marlow. La boussole ouvre les points de vue. Assieds-toi sur un banc et regarde autour de toi.":pe?"Retrouve les six pi\xE8ces de la cocarde Ambassadog sur la place et dans la cath\xE9drale, puis rejoins le Graoully dans le ch\u0153ur. Appuie sur E pour t\u2019asseoir.":be?"Ramasse trois mirabelles sur la place. Suis la fl\xE8che jusqu\u2019au Graoully et fais-lui peur avec un grand \xAB Wouf \xBB\u202F!":_,Te("back").textContent=ye?pe?"Explorer Metz":"Mission 2\u202F: Ambassadog":q?"Explorer librement":m?"Retour":"Reprendre",Te("reset").textContent=q?"Rejouer":pe?"Rejouer la mission 2":me?"Rejouer la mission 3":Y?"Rejouer la mission 4":be?"Rejouer la mission":ue?"Retour \xE0 la place":"Repartir du d\xE9but",Te("reset").hidden=m,Te("homeBtn").hidden=m,Te("meter").hidden=q||m,Te("meter").textContent=i.width+" \xD7 "+i.height+" pixels"+(Ae?"   \xB7   "+Math.round(Ae)+" images/s":""),e.showModal(),Te("back").focus()}function Rt(q=!1,pe=be,Qe=ue){ye=!1,e.close(),a.clear(),Oe=0,S=!1,k=0,q&&(me=Y=!1),Ee.reset(),H=0,fe.shuffle(),be=q||pe,m=q,ue=!m&&Qe,ze=null,he.setLevel(Me),document.body.classList.toggle("welcome",m),Te("hint").classList.remove("faded"),Te("notice").hidden=!0,Mn(0),m||i.focus({preventScroll:!0}),!m&&pe&&Me===2&&Ue("Six pi\xE8ces de la cocarde t\u2019attendent entre la place et la nef.",3.4),!m&&!pe&&!ue&&Ue(me?"Six nouvelles photos pour l\u2019album !":Y?"Eddy et Arya se cachent \xE0 nouveau !":"\xC0 toi de retrouver les six m\xE9dailles\u202F!",3)}function Xt(){x||(p=(p+1)%3,o.apply(C,p),ht(),m||Ue(du[p],1.2))}let un;function Ln(){clearTimeout(un),Te("volumePanel").hidden=!c.isOn(),un=setTimeout(()=>{Te("volumePanel").hidden=!0},3200)}Te("volume").addEventListener("input",q=>{c.level(Number(q.target.value)/100),Ln()}),Te("audioPanel").addEventListener("mouseenter",Ln);function wi(){let q=c.toggle();q&&Te("volume").value==="0"&&(Te("volume").value="48",c.level(.48)),xo("sound",q?"audio":"quiet"),Te("sound").setAttribute("aria-pressed",String(q)),Ln(),Te("sound").title=(q?"Couper":"Activer")+" le son (M)",Te("sound").setAttribute("aria-label",Te("sound").title)}async function Dl(){try{let q=document,pe=q.documentElement;q.fullscreenElement||q.webkitFullscreenElement?await(q.exitFullscreen||q.webkitExitFullscreen).call(q):await(pe.requestFullscreen||pe.webkitRequestFullscreen).call(pe)}catch{Ue("Le plein \xE9cran est indisponible dans ce navigateur.")}}function ns(){if(!(m||he.acting())){if(ae){rs();return}E=I,b=.095,w=ue?2.45:1.8,g=Ge=!1,ht()}}function is(){if(!(m||he.acting())){if(g)return ns();g=!0,Ge=!1,E=I+vo+.11,b=me?Ht[We]?.tilt??.05:.2,w=me?1.25:.88,ht()}}function Ul(){if(ae){W();return}!m&&!he.acting()&&v===0&&y===0&&!e.open&&(y=3.36,c.jump())}function rr(q,pe,Qe){let[Ve,et]=dd(C.nav,q,pe);f.set(Ve,C.nav.height(Ve,et),et),I=E=Qe,v=y=A=L=U=P=0,g=Ge=ve=!1,ae=null,b=.095,w=N=2.45}function rs(){E=ae.heading+vo+(x?.77:.38),b=x?.29:.14,w=N=x?.885:1.04,g=Ge=!1,ht()}function R(q){ae=pu(x,f,q),Ce.clear(),ae.arrived=D,ae.ground=C.nav.height(...ae.exit),f.set(ae.x,ae.y,ae.z),I=ae.heading,v=y=A=L=U=0,rs(),Ue(x?"Marlow s\u2019assoit dans la nef. Avance pour repartir.":"Marlow fait une pause. Touche l\u2019\u0153il pour admirer la place.",3.5)}function W(){let q=ae;rr(...q.exit,q.heading),ht(),Te("notice").hidden=!0}function $(){!ue||J||(ae?W():R())}function j(q){let[pe,Qe,Ve,et,Pt,ut]=Ll[q];if(!Pt){R(ut);return}rr(Ve,et,0);let Bt=Pt[0]-f.x,Dn=Pt[2]-f.z;I=E=Math.atan2(Dn,Bt),b=-Math.atan2(Pt[1]-f.y-1.59,Math.hypot(Bt,Dn)),B=ut,Ge=!0,ht(),Ue(pe,1.8)}function X(){if(!(!ue||J)){if(Ge){if(ae){rs();return}Ge=!1,b=.095,w=2.45}else{(ae||g)&&(E=I);let q=ae&&!x&&ae.dx===0;q&&(E=Math.atan2(-ae.z,-20-ae.x)),g=!1,Ge=!0,B=ae&&!x?82:68,b=ae?x?-.17:q?-.55:-.2:-.2}ht(),Ue(Ge?"Glisse pour regarder. Molette pour zoomer.":"Avec Marlow",1.8)}}function xe(){ue&&(it=!it,document.body.classList.toggle("noUI",it),it||(Te("notice").hidden=!0))}function Re(){!ue||J||t.open||(Ce.clear(),c.pause(!0),t.showModal())}md(t,q=>{t.close();let pe=Ll[q][1];pe===x?j(q):(ze=q,Mn(pe))}),t.addEventListener("close",()=>{c.pause(!1),G=performance.now(),i.focus({preventScroll:!0})}),t.addEventListener("click",q=>{q.target===t&&t.close()}),It("points",Re),It("eyes",X),It("bench",$),It("clean",xe),It("atlasClose",()=>t.close());function De(q=!1){if(!(m||J||he.acting())){if(be&&a.size<3){Ue("Il reste des mirabelles sur la place.");return}ue&&x&&q&&(ze=4),Ce.clear(),Mn(1-x)}}let Ce=cd(i,{welcome:()=>m,paused:()=>e.open||t.open||Fe.open||J||!M,start:()=>{Me=1,cn()},menu:()=>vt(),places:Re,eyes:X,bench:$,hide:xe,hidden:()=>it,ozzy:Xe,shoot:rt,bark:q=>{if(q&&ue&&!x&&(Se=D),q&&me&&!m&&!J){ke();return}q&&Y&&!m&&!J&&!S&&St(),he.press(q,be,m||J)},look:(q,pe)=>{let Qe=Ge?B/68:1;E=Rn(E+q*Qe),b=ot(b+pe*Qe,Ge?-1.555:ae?-.26:-1.23,Ge?1.52:1.13)},zoom:q=>{Ge?B=ot(B*Math.exp(q),24,88):w=ot(w*Math.exp(q),.68,ae?2.45:4.4)},jump:Ul,portrait:is,follow:ns,light:Xt,sound:wi,warp:De,reset:()=>{m||(Ce.clear(),oi(),Ue("Retour au d\xE9part",1.7))}});It("start",()=>{Me=1,me=Y=!1,cn()}),It("second",()=>{Me=2,me=Y=!1,cn()}),It("free",()=>{me=Y=!1,cn(!1)}),It("visit",()=>{me=Y=!1,cn(!1,!0)}),It("third",()=>{me=!0,Y=!1,cn(!1)}),It("fourth",()=>{Y=!0,me=!1,fe.shuffle(),cn(!1)}),It("how",()=>vt()),It("pauseBtn",()=>vt()),It("close",()=>ye?Rt(!0):e.close()),It("back",()=>{if(ye&&Me===1){Me=2,Rt(!1,!0);return}if(ye||S){me=Y=!1,Rt(!1,!1,!0);return}e.close()}),It("reset",()=>Rt()),It("homeBtn",()=>Rt(!0)),e.addEventListener("cancel",q=>{ye&&(q.preventDefault(),Rt(!0))}),It("light",Xt),It("sound",wi),It("fullscreen",Dl),It("portrait",is),It("warp",De);function Xe(){x||m||be||C.friend(c,Ue).call()}It("callOzzy",Xe);let Ye=()=>!x&&C.ozzy?C.ozzy.position():null;function ke(){if(ae){W(),Pe=!1,ht();return}let q=We>=0?Ht[We]:null;if(q&&q.bench!=null){R(q.bench),Ue("Marlow est assis sur le banc. Touche Clic\u202F!",2.6),ht();return}Pe=!Pe,Pe&&Ce.clear(),Ue(Pe?"Marlow prend la pose.":"Marlow se rel\xE8ve.",1.3),ht()}function rt(){if(!(!me||m||S||We<0||he.acting())){if(!g&&!ae){let q=Ht[We].aim;q&&(I=Math.atan2(f.z-q[2],f.x-q[0])),is(),Ue("Glisse pour cadrer la photo, puis touche Clic\u202F!",2.6);return}tt=We}}function Mt(q){let pe=Ee.score(q,{camera:s,dog:_e.root,face:I,sitting:Pe,seated:ae,golden:!x&&p===1,ozzy:Ye()}),Qe=Ee.keep(q,pe,Ee.develop(i,q,pe.stars));Wt(),c.medal(Math.min(6,Ee.count())),ht();let Ve="Photo \xAB\u202F"+Ht[q].label+"\u202F\xBB  "+Ee.stars(pe.stars);Ue(Qe?pe.stars===3?Ve+(pe.glow?" \xB7 Lumi\xE8re dor\xE9e, magnifique\u202F!":" \xB7 Parfaite\u202F!"):Ve+" \xB7 "+pe.tips[0]+" Tu peux la reprendre.":Ve+" \xB7 la pr\xE9c\xE9dente \xE9tait meilleure, je la garde.",3.6),Ee.count()===Ht.length&&!S&&(S=!0,H=D+2.2,ht())}function Ut(){let q=Ee.update(D,f,Ye()),pe=T?.key;if(T=q.next,pe!==T?.key&&ht(),q.near!==We){if(We=q.near,We>=0&&We!==F){let Qe=Ht[We];Ue((Ee.taken.has(We)?"Encore une\u202F? ":"Endroit photo\u202F: ")+Qe.label+". "+Qe.tip,3.2)}F=We,ht()}}function Ct(q){fe.find(q,D,f),Wt(),ht();let pe=fe.count(),Qe=pe===fe.total;c.medal(Qe?6:3),Ue("Trouv\xE9\u202F! "+q.name+" \xE9tait "+(q.fem?"cach\xE9e ":"cach\xE9 ")+q.spot.where+"."+(Qe?"":" Encore un copain \xE0 trouver\u202F!"),3.4),Qe&&(S=!0,Oe=D+3.6,ht())}function St(){let q=fe.nearest(f);if(q&&q.d<Math.max(4.2,q.reach+1)){Ct(q.p);return}D-K>4&&(K=D,Ue(q?"Personne ne r\xE9pond\u2026 Suis ton flair.":"Pas de copain cach\xE9 ici.",1.8))}function He(){let q=fe.nearest(f);if(q&&q.d<q.reach)return Ct(q.p),!0;let pe=q?q.d<4?3:q.d<9?2:q.d<18?1:0:-2;if(pe!==se){let Qe=pe>se&&se>=0;se=pe,Te("objective").dataset.heat=String(pe),Te("objective").textContent=pe<0?"Pas de trace ici\u2026":"Flair\u202F: "+["Froid\u2026 \u2744\uFE0F","Ti\xE8de","\xC7a chauffe\u202F!","Br\xFBlant\u202F! \u{1F525}"][pe],Qe&&pe>=2&&c.pal(),pe<0&&!S&&!(Z>D)&&Ue(x?"Personne ici. Suis la fl\xE8che jusqu\u2019\xE0 la place.":"Personne ici. Suis la fl\xE8che jusqu\u2019\xE0 la cath\xE9drale.",2.6)}return h.hidden=!!q||S,!1}It("shutter",rt),It("pose",ke),It("albumExplore",()=>{Fe.close(),me=!1,Rt(!1,!1,!0)}),It("albumAgain",()=>{Fe.close(),Rt(!1,!1,!1)}),Fe.addEventListener("close",()=>{G=performance.now()}),!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen&&(Te("fullscreen").hidden=!0),e.addEventListener("close",()=>{c.pause(!1),G=performance.now(),(m?Te("start"):i).focus({preventScroll:!0})}),e.addEventListener("click",q=>{q.target===e&&(ye?Rt(!0):e.close())}),window.addEventListener("resize",de),i.addEventListener("webglcontextlost",q=>{q.preventDefault(),Ue("Rendu en pause. Reprise \xE0 la reconnexion\u2026",60)}),i.addEventListener("webglcontextrestored",()=>{n.shadowMap.needsUpdate=!0,Te("notice").hidden=!0}),yn(0);function Lt(q){if(k+=q,he.acting())return;if(H&&D>=H){H=0,Ce.clear(),vd(Fe,Ee);return}me&&!S&&Ut();let{turn:pe,right:Qe,forward:Ve,speed:et}=Ce.read();if(et&&Pe&&(Pe=!1,ht()),ae){if(!et){E=Rn(E+pe*q*1.52);return}W()}g&&et&&ns(),E=Rn(E+pe*q*2.15);let Pt=E+Math.atan2(Qe,Ve),ut=f.x,Bt=f.z;et&&(I=si(I,Pt,15,q));let Dn=v>0?5:19;L=Et(L,Math.cos(Pt)*et,Dn,q),U=Et(U,Math.sin(Pt)*et,Dn,q),C.nav.motion(f,q*L,q*U);let bn=yt(f.x,f.z,ut,Bt);A=bn/Math.max(1e-4,q);let _o=C.nav.height(f.x,f.z);if(f.y=Et(f.y,_o,46,q),y!==0||v>0?(v+=y*q-.5*12.54*q*q,y-=q*12.54,v<=0&&(v=y=0,c.step(2,x===1))):(P+=bn,P>(A>2.4?.52:.29)&&(P=0,c.step(A>2.4?1.32:.9,x===1))),k>10&&!Te("hint").classList.contains("faded")&&Te("hint").classList.add("faded"),Oe&&D>=Oe){Oe=0,vt(!0);return}if(S)return;if(ue){let Ot=pu(x,f).dist<2.1;Ot!==Te("bench").classList.contains("close")&&(Te("bench").classList.toggle("close",Ot),Ot&&Ue("Appuie sur B pour t\u2019asseoir avec Marlow.",2.4));let sr=yt(f.x,f.z,...C.pickups.gate);sr<2.4&&!ve&&(ve=!0,Ue(x?"Avance pour sortir sur le parvis.":"Avance pour entrer dans la cath\xE9drale.",2)),sr>=2.4&&(ve=!1),sr<1.15&&A>.4&&De(!0);return}if(Y){if(He())return;let Sn=C.pickups.gate,Ot=yt(f.x,f.z,...Sn);if(Ot<1.38){if(ve||(ve=!0,Ue("Avance pour changer de lieu",2.4)),Ot<.8&&A>.4){De();return}}else ve=!1;if(h.hidden)return;(!ge||D>=ne)&&(ne=D+.18,ge=C.nav.guidance(f.x,f.z,...Sn),Pn("guide",(x?"Place":"Cath\xE9drale")+" \xB7 "+Math.ceil(Ot)+" m")),Te("pointer").style.transform="rotate("+(Math.atan2(ge[1]-f.z,ge[0]-f.x)-E)+"rad)";return}if(me){let Sn=C.pickups.gate,Ot=T||{x:Sn[0],z:Sn[1],key:-1,dist:yt(f.x,f.z,...Sn)};if(Ot.key===-1&&Ot.dist<1.38){if(ve||(ve=!0,Ue("Avance pour changer de lieu",2.4)),Ot.dist<.8&&A>.4){De();return}}else ve=!1;(!ge||D>=ne)&&(ne=D+.18,ge=C.nav.guidance(f.x,f.z,Ot.x,Ot.z),Pn("guide",(Ot.key===-1?(x?"Place":"Cath\xE9drale")+" \xB7 ":"")+Math.ceil(Ot.dist)+" m")),Te("pointer").style.transform="rotate("+(Math.atan2(ge[1]-f.z,ge[0]-f.x)-E)+"rad)";return}let qt=C.pickups.nearest(f.x,f.z);if(re=qt,qt.key===-2&&qt.dist<2.1){Ce.clear(),g=!1,A=v=y=L=U=0,I=E=0,w=1.8,ge=null,document.body.classList.add("encounter"),he.encounter(f),ht();return}if(qt.key>=0&&qt.dist<.865){if(a.add(qt.key),ne=0,ge=null,ht(),Wt(),c.medal(a.size),be&&Me===2&&Ue("Trouv\xE9\u202F: "+Al[qt.key]+"   \xB7   "+a.size+" / 6",2.4),be){he.collect(a.size);return}a.size===6?(Oe=D+.65,S=!0,Te("notice").hidden=!0,ht()):C.pickups.items.every(Sn=>a.has(Sn.key))?Ue(x?"Direction la place d\u2019Armes\u202F!":"Direction la cath\xE9drale\u202F!",3):Ue("M\xE9daille retrouv\xE9e\u202F!   "+a.size+" / 6",1.45);return}if(qt.key===-1&&qt.dist<1.38){if(ve||(ve=!0,Ue("Appuie sur I pour changer de lieu",3.3)),qt.dist<.8&&A>.4){De();return}}else ve=!1;(!ge||D>=ne)&&(ne=D+.18,ge=C.nav.guidance(f.x,f.z,qt.x,qt.z),Pn("guide",(qt.key===-1&&!be?(x?"Place":"Cath\xE9drale")+" \xB7 ":"")+Math.ceil(qt.dist)+" m"));let ss=Math.atan2(ge[1]-f.z,ge[0]-f.x)-E;Te("pointer").style.transform="rotate("+ss+"rad)"}function at(q){let pe=O/te<.8,Qe=ae?ae.y:C.nav.height(f.x,f.z),Ve=f.x,et=f.z,Pt=(!Ge||!!ae&&!x)&&!0,ut=ae&&!x&&!g&&!Ge&&!xu?ot((D-ae.arrived)/.57,0,1):1;if(_e.root.visible=u.visible=Pt,_e.root.position.set(Ve,f.y+v+.003,et),_e.root.rotation.y=-I,ut<1){let Un=ut*ut*(3-2*ut),$n=(1-Un)*.74;_e.root.position.set(Ve+ae.dx*$n,ae.ground+(f.y-ae.ground)*ut+.39*4*ut*(1-ut)+.003,et+ae.dz*$n),_e.root.rotation.y-=vo*(1-kt.smoothstep(ut,.22,.975))}let Bt=ae?0:C.nav.height(Ve+.15,et)-C.nav.height(Ve-.15,et),Dn=ae?0:C.nav.height(Ve,et+.15)-C.nav.height(Ve,et-.15);u.position.set(Ve,Qe+.013,et),u.rotation.order="ZXY",u.rotation.set(-Math.atan(Dn/.3),-I,Math.atan(Bt/.3),"ZXY"),u.scale.setScalar(1+v*.67),u.material.opacity=(ie==="eco"?.91:.71)-v*1.1;let bn=Mi[0].home[2]+(xu?0:.025*Math.sin(D*.24)),_o=m?bn:E,qt=-Math.cos(_o),ss=-Math.sin(_o),Sn=m?pe?.13:.105:b,Ot=m?pe?1.01:.965:w+.95*(1-ut);ae&&(u.scale.set(.51,1,.65),u.position.y=Qe+.005,u.material.opacity*=kt.smoothstep(ut,.78,1));let sr=m?.235:g?.244:ae?.209:ue?.63:.47,yo=Math.cos(Sn),bd=ae?Ot:C.nav.camera(Ve,et,qt,ss,Ot*yo),Nl=Math.min(Ot,bd/yo);N=m||Nl<N-.4||ut<1?Nl:Et(N,Nl,12,q);let vu=N*Math.sin(Sn),Sd=Math.max(0,.098-sr-vu),_u=Ve+qt*N*yo,yu=et+ss*N*yo,Mu=f.y+sr+Sd+v*.42;s.position.set(_u,Math.max(Mu+vu,C.nav.height(_u,yu)+.084),yu),s.fov=m?pe?59:48:g?48:ue&&!ae?pe?76:65:pe?65:55,s.lookAt(d.set(Ve,Mu,et)),m?s.setViewOffset(O,te,pe?0:-O*.162,pe?te*.169:-te*.075,O,te):Ge?pd(s,f,ae,x,E,b,B,d,pe):ue&&!g&&!ae?s.setViewOffset(O,te,0,-te*(pe?.115:.145),O,te):(s.clearViewOffset(),s.updateProjectionMatrix()),he.acting()&&(he.endView(s,f,pe),N=1.25),l.position.set(Ve+.57*qt,f.y+.63+v,et+.57*ss),l.intensity=Pt?x?.22:p===2?.33:.17:0;let or=he.update(q,D,be,m,C,f,I,re,g,s,pe);_e.root.position.y+=or.bounce,or.sitting=!!or.sit||!!ae&&ut===1||Pe,ce.show(be&&Me===2&&!m?!!or.dressed:Je),ce.shine(or.shine||0),_e.update(q,m?0:A,v>.012||ut<.88,ae?1:N,or),_e.root.updateMatrixWorld(!0);for(let Un=0;Un<qe.length;Un++){let $n=qe[Un];ct.setFromMatrixPosition(Le[Un].matrixWorld);let Fl=ae?Qe:C.nav.height(ct.x,ct.z),Mo=ot(ct.y-Fl-.027,0,.112);$n.visible=Pt&&Mo<.11&&ut===1,$n.visible&&($n.position.set(ct.x+.012*Math.cos(I),Fl+.008,ct.z+.012*Math.sin(I)),$n.rotation.copy(u.rotation),$n.material.opacity=.86*(1-Mo/.112),$n.scale.set(.15+Mo,.17,.19+Mo))}C.frame(D),C.birds?.update(D,f,ue&&!m,D-Se<.2),!x&&!m&&!be&&!Y&&C.friend(c,Ue),fe.update(q,D,f,I,Y&&!m),C.ozzy?.update(q,D,f,!x&&!m&&!be&&!Y,void 0,I,me&&!Ee.taken.has(3)),C.pickups.animate(D);for(let Un of C.pickups.items)(m||ue)&&(Un.g.visible=!1);if(o.center(s.position,D),Q.draw(f,Qe,x,p,he.acting(),ie==="eco"||!Pt||!!ae),tt>=0&&Ee.marks(!1),n.render(r,s),tt>=0){let Un=tt;tt=-1,Mt(Un)}}function Jt(q){G||(G=q);let pe=(q-G)/1e3;if(G=q,!e.open&&!t.open&&!Fe.open&&M&&!J&&!document.hidden){let Qe=ot(pe,1e-4,.085);if(D+=Qe,Z&&D>Z&&(Te("notice").hidden=!0,Z=0),m||Lt(Qe),J){requestAnimationFrame(Jt);return}if(at(Qe),oe++,oe>12&&pe>0&&pe<.5){ee+=pe,V++;let Ve=Ae?1/Ae:pe;Ae=1/Et(Ve,pe,1.3,Math.min(.08,pe))}if(ie==="auto"&&ee>2.8){let Ve=V/ee,et=ot(le*(Ve<32?.86:Ve>54?1.05:1),.65,1);Math.abs(et-le)>.015&&(le=et,de()),V=ee=0}}requestAnimationFrame(Jt)}at(.016),Te("start").disabled=!1,Pn("start","Jouer la mission"),M=!0,document.body.classList.remove("loading"),requestAnimationFrame(Jt)}F_().catch(Md);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
