(()=>{var fh=0,Ic=1,dh=2;var Pc=1,Ca=2,jn=3,ui=0,Zt=1,ft=2,fi=0,zi=1,Qn=2,Lc=3,Dc=4,ph=5,Si=100,mh=101,gh=102,xh=103,vh=104,_h=200,yh=201,Mh=202,bh=203,ea=204,ta=205,Sh=206,wh=207,Th=208,Ah=209,Eh=210,Ch=211,Rh=212,Ih=213,Ph=214,Ra=0,Ia=1,Pa=2,Oi=3,La=4,Da=5,Ua=6,Na=7,io=0,Lh=1,Dh=2,di=0,Uh=1,Nh=2,Fh=3,Bh=4,zh=5,Oh=6,kh=7,vc="attached",Vh="detached",Uc=300,Xi=301,qi=302,Fa=303,Ba=304,ro=306,Tr=1e3,Kn=1001,na=1002,an=1003,Gh=1004;var so=1005;var Un=1006,za=1007;var ei=1008;var kn=1009,Nc=1010,Fc=1011,Hr=1012,Oa=1013,Ri=1014,wn=1015,Wr=1016,ka=1017,Va=1018,Xr=1020,Bc=35902,zc=35899,Oc=1021,kc=1022,pn=1023,Ar=1026,qr=1027,Ga=1028,Ha=1029,Vc=1030,Wa=1031;var Xa=1033,oo=33776,ao=33777,lo=33778,co=33779,qa=35840,Ya=35841,Za=35842,Ja=35843,$a=36196,Ka=37492,ja=37496,Qa=37808,el=37809,tl=37810,nl=37811,il=37812,rl=37813,sl=37814,ol=37815,al=37816,ll=37817,cl=37818,ul=37819,hl=37820,fl=37821,dl=36492,pl=36494,ml=36495,gl=36283,xl=36284,vl=36285,_l=36286;var ys=2300,ia=2301,jo=2302,_c=2400,yc=2401,Mc=2402;var Hh=3200,Wh=3201;var yl=0,Xh=1,mn="",gt="srgb",ki="srgb-linear",Ms="linear",Tt="srgb";var Bi=7680;var bc=519,qh=512,Yh=513,Zh=514,Gc=515,Jh=516,$h=517,Kh=518,jh=519,ra=35044;var Hc="300 es",Ln=2e3,bs=2001;var hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cu=1234567,gs=Math.PI/180,Er=180/Math.PI;function Dn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function Wc(i,e){return(i%e+e)%e}function Dd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Ud(i,e,t){return i!==e?(t-i)/(e-i):0}function xs(i,e,t){return(1-t)*i+t*e}function Nd(i,e,t,n){return xs(i,e,1-Math.exp(-t*n))}function Fd(i,e=1){return e-Math.abs(Wc(i,e*2)-e)}function Bd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function zd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Od(i,e){return i+Math.floor(Math.random()*(e-i+1))}function kd(i,e){return i+Math.random()*(e-i)}function Vd(i){return i*(.5-Math.random())}function Gd(i){i!==void 0&&(Cu=i);let e=Cu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hd(i){return i*gs}function Wd(i){return i*Er}function Xd(i){return(i&i-1)===0&&i!==0}function qd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zd(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Pn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var zt={DEG2RAD:gs,RAD2DEG:Er,generateUUID:Dn,clamp:it,euclideanModulo:Wc,mapLinear:Dd,inverseLerp:Ud,lerp:xs,damp:Nd,pingpong:Fd,smoothstep:Bd,smootherstep:zd,randInt:Od,randFloat:kd,randFloatSpread:Vd,seededRandom:Gd,degToRad:Hd,radToDeg:Wd,isPowerOfTwo:Xd,ceilPowerOfTwo:qd,floorPowerOfTwo:Yd,setQuaternionFromProperEuler:Zd,normalize:wt,denormalize:Pn},ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],d=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==f||l!==d||u!==g){let p=1-a,m=c*f+l*d+u*g+h*x,y=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let b=Math.sqrt(w),S=Math.atan2(b,m*y);p=Math.sin(p*S)/b,a=Math.sin(a*S)/b}let v=a*y;if(c=c*p+f*v,l=l*p+d*v,u=u*p+g*v,h=h*p+x*v,p===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],g=s[o+3];return e[t]=a*g+u*h+c*d-l*f,e[t+1]=c*g+u*f+l*h-a*d,e[t+2]=l*g+u*d+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(r/2),h=a(s/2),f=c(n/2),d=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-n*l,this._z=s*u+o*l+n*c-r*a,this._w=o*u-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ru.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-s*h,this.z=r+c*h+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hl.copy(this).projectOnVector(e),this.sub(Hl)}reflect(e){return this.sub(Hl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hl=new B,Ru=new Wt,Ke=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=r[0],p=r[3],m=r[6],y=r[1],w=r[4],v=r[7],b=r[2],S=r[5],A=r[8];return s[0]=o*x+a*y+c*b,s[3]=o*p+a*w+c*S,s[6]=o*m+a*v+c*A,s[1]=l*x+u*y+h*b,s[4]=l*p+u*w+h*S,s[7]=l*m+u*v+h*A,s[2]=f*x+d*y+g*b,s[5]=f*p+d*w+g*S,s[8]=f*m+d*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*s*u+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*s,d=l*s-o*c,g=t*h+n*f+r*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*l-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wl.makeScale(e,t)),this}rotate(e){return this.premultiply(Wl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new Ke;function Xc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qh(){let i=Cr("canvas");return i.style.display="block",i}var Iu={};function Rr(i){i in Iu||(Iu[i]=!0,console.warn(i))}function ef(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Pu=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lu=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){let i={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Tt&&(r.r=ci(r.r),r.g=ci(r.g),r.b=ci(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mn?Ms:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Rr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Rr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ki]:{primaries:e,whitePoint:n,transfer:Ms,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),i}var dt=Jd();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sr,sa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{sr===void 0&&(sr=Cr("canvas")),sr.width=e.width,sr.height=e.height;let r=sr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=sr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Cr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ci(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$d=0,Ir=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Xl(r[o].image)):s.push(Xl(r[o]))}else s=Xl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Xl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Kd=0,ql=new B,Yt=class i extends hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Kn,r=Kn,s=Un,o=ei,a=pn,c=kn,l=i.DEFAULT_ANISOTROPY,u=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Dn(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ql).x}get height(){return this.source.getSize(ql).y}get depth(){return this.source.getSize(ql).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tr:e.x=e.x-Math.floor(e.x);break;case Kn:e.x=e.x<0?0:1;break;case na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tr:e.y=e.y-Math.floor(e.y);break;case Kn:e.y=e.y<0?0:1;break;case na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=Uc;Yt.DEFAULT_ANISOTROPY=1;var st=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,v=(d+1)/2,b=(m+1)/2,S=(u+f)/4,A=(h+x)/4,C=(g+p)/4;return w>v&&w>b?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=S/n,s=A/n):v>b?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=S/r,s=C/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=A/s,r=C/s),this.set(n,r,s,t),this}let y=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Yt(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends oa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ss=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var aa=class extends Yt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Cn):Cn.fromBufferAttribute(s,o),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ss),To.subVectors(this.max,ss),or.subVectors(e.a,ss),ar.subVectors(e.b,ss),lr.subVectors(e.c,ss),xi.subVectors(ar,or),vi.subVectors(lr,ar),Di.subVectors(or,lr);let t=[0,-xi.z,xi.y,0,-vi.z,vi.y,0,-Di.z,Di.y,xi.z,0,-xi.x,vi.z,0,-vi.x,Di.z,0,-Di.x,-xi.y,xi.x,0,-vi.y,vi.x,0,-Di.y,Di.x,0];return!Yl(t,or,ar,lr,To)||(t=[1,0,0,0,1,0,0,0,1],!Yl(t,or,ar,lr,To))?!1:(Ao.crossVectors(xi,vi),t=[Ao.x,Ao.y,Ao.z],Yl(t,or,ar,lr,To))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ii=[new B,new B,new B,new B,new B,new B,new B,new B],Cn=new B,wo=new Nn,or=new B,ar=new B,lr=new B,xi=new B,vi=new B,Di=new B,ss=new B,To=new B,Ao=new B,Ui=new B;function Yl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ui.fromArray(i,s);let a=r.x*Math.abs(Ui.x)+r.y*Math.abs(Ui.y)+r.z*Math.abs(Ui.z),c=e.dot(Ui),l=t.dot(Ui),u=n.dot(Ui);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var jd=new Nn,os=new B,Zl=new B,Fn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):jd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;os.subVectors(e,this.center);let t=os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(os,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(os.copy(e.center).add(Zl)),this.expandByPoint(os.copy(e.center).sub(Zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ri=new B,Jl=new B,Eo=new B,_i=new B,$l=new B,Co=new B,Kl=new B,Pr=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Jl.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(Jl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Eo),a=_i.dot(this.direction),c=-_i.dot(Eo),l=_i.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+f*(f+2*c)+l);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Jl).addScaledVector(Eo,f),d}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),r=ri.dot(ri)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,r,s){$l.subVectors(t,e),Co.subVectors(n,e),Kl.crossVectors($l,Co);let o=this.direction.dot(Kl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,e);let c=a*this.direction.dot(Co.crossVectors(_i,Co));if(c<0)return null;let l=a*this.direction.dot($l.cross(_i));if(l<0||c+l>o)return null;let u=-a*_i.dot(Kl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class i{constructor(e,t,n,r,s,o,a,c,l,u,h,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,u,h,f,d,g,x,p)}set(e,t,n,r,s,o,a,c,l,u,h,f,d,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),s=1/cr.setFromMatrixColumn(e,1).length(),o=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+g*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,g=l*u,x=l*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-d,t[8]=f*l+x,t[1]=c*h,t[5]=x*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qd,e,ep)}lookAt(e,t,n){let r=this.elements;return cn.subVectors(e,t),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),yi.crossVectors(n,cn),yi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),yi.crossVectors(n,cn)),yi.normalize(),Ro.crossVectors(cn,yi),r[0]=yi.x,r[4]=Ro.x,r[8]=cn.x,r[1]=yi.y,r[5]=Ro.y,r[9]=cn.y,r[2]=yi.z,r[6]=Ro.z,r[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],y=n[3],w=n[7],v=n[11],b=n[15],S=r[0],A=r[4],C=r[8],_=r[12],M=r[1],T=r[5],P=r[9],L=r[13],D=r[2],F=r[6],R=r[10],O=r[14],U=r[3],V=r[7],Z=r[11],ie=r[15];return s[0]=o*S+a*M+c*D+l*U,s[4]=o*A+a*T+c*F+l*V,s[8]=o*C+a*P+c*R+l*Z,s[12]=o*_+a*L+c*O+l*ie,s[1]=u*S+h*M+f*D+d*U,s[5]=u*A+h*T+f*F+d*V,s[9]=u*C+h*P+f*R+d*Z,s[13]=u*_+h*L+f*O+d*ie,s[2]=g*S+x*M+p*D+m*U,s[6]=g*A+x*T+p*F+m*V,s[10]=g*C+x*P+p*R+m*Z,s[14]=g*_+x*L+p*O+m*ie,s[3]=y*S+w*M+v*D+b*U,s[7]=y*A+w*T+v*F+b*V,s[11]=y*C+w*P+v*R+b*Z,s[15]=y*_+w*L+v*O+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+s*c*h-r*l*h-s*a*f+n*l*f+r*a*d-n*c*d)+x*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*u-s*c*u)+p*(+t*l*h-t*a*d-s*o*h+n*o*d+s*a*u-n*l*u)+m*(-r*a*u-t*c*h+t*a*f+r*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],p=e[14],m=e[15],y=h*p*l-x*f*l+x*c*d-a*p*d-h*c*m+a*f*m,w=g*f*l-u*p*l-g*c*d+o*p*d+u*c*m-o*f*m,v=u*x*l-g*h*l+g*a*d-o*x*d-u*a*m+o*h*m,b=g*h*c-u*x*c-g*a*f+o*x*f+u*a*p-o*h*p,S=t*y+n*w+r*v+s*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=y*A,e[1]=(x*f*s-h*p*s-x*r*d+n*p*d+h*r*m-n*f*m)*A,e[2]=(a*p*s-x*c*s+x*r*l-n*p*l-a*r*m+n*c*m)*A,e[3]=(h*c*s-a*f*s-h*r*l+n*f*l+a*r*d-n*c*d)*A,e[4]=w*A,e[5]=(u*p*s-g*f*s+g*r*d-t*p*d-u*r*m+t*f*m)*A,e[6]=(g*c*s-o*p*s-g*r*l+t*p*l+o*r*m-t*c*m)*A,e[7]=(o*f*s-u*c*s+u*r*l-t*f*l-o*r*d+t*c*d)*A,e[8]=v*A,e[9]=(g*h*s-u*x*s-g*n*d+t*x*d+u*n*m-t*h*m)*A,e[10]=(o*x*s-g*a*s+g*n*l-t*x*l-o*n*m+t*a*m)*A,e[11]=(u*a*s-o*h*s-u*n*l+t*h*l+o*n*d-t*a*d)*A,e[12]=b*A,e[13]=(u*x*r-g*h*r+g*n*f-t*x*f-u*n*p+t*h*p)*A,e[14]=(g*a*r-o*x*r-g*n*c+t*x*c+o*n*p-t*a*p)*A,e[15]=(o*h*r-u*a*r+u*n*c-t*h*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+n,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,h=a+a,f=s*l,d=s*u,g=s*h,x=o*u,p=o*h,m=a*h,y=c*l,w=c*u,v=c*h,b=n.x,S=n.y,A=n.z;return r[0]=(1-(x+m))*b,r[1]=(d+v)*b,r[2]=(g-w)*b,r[3]=0,r[4]=(d-v)*S,r[5]=(1-(f+m))*S,r[6]=(p+y)*S,r[7]=0,r[8]=(g+w)*A,r[9]=(p-y)*A,r[10]=(1-(f+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),a=cr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Rn.copy(this);let l=1/s,u=1/o,h=1/a;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,t.setFromRotationMatrix(Rn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ln,c=!1){let l=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Ln)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===bs)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ln,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Ln)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===bs)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new B,Rn=new qe,Qd=new B(0,0,0),ep=new B(1,1,1),yi=new B,Ro=new B,cn=new B,Du=new qe,Uu=new Wt,ln=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tp=0,Nu=new B,ur=new Wt,si=new qe,Io=new B,as=new B,np=new B,ip=new Wt,Fu=new B(1,0,0),Bu=new B(0,1,0),zu=new B(0,0,1),Ou={type:"added"},rp={type:"removed"},hr={type:"childadded",child:null},jl={type:"childremoved",child:null},Ut=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new ln,n=new Wt,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ke}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.multiply(ur),this}rotateOnWorldAxis(e,t){return ur.setFromAxisAngle(e,t),this.quaternion.premultiply(ur),this}rotateX(e){return this.rotateOnAxis(Fu,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(zu,e)}translateOnAxis(e,t){return Nu.copy(e).applyQuaternion(this.quaternion),this.position.add(Nu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fu,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Io.copy(e):Io.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),as.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(as,Io,this.up):si.lookAt(Io,as,this.up),this.quaternion.setFromRotationMatrix(si),r&&(si.extractRotation(r.matrixWorld),ur.setFromRotationMatrix(si),this.quaternion.premultiply(ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ou),hr.child=e,this.dispatchEvent(hr),hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rp),jl.child=e,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ou),hr.child=e,this.dispatchEvent(hr),hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,e,np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(as,ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Ut.DEFAULT_UP=new B(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new B,oi=new B,Ql=new B,ai=new B,fr=new B,dr=new B,ku=new B,ec=new B,tc=new B,nc=new B,ic=new st,rc=new st,sc=new st,li=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),In.subVectors(e,t),r.cross(In);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){In.subVectors(r,t),oi.subVectors(n,t),Ql.subVectors(e,t);let o=In.dot(In),a=In.dot(oi),c=In.dot(Ql),l=oi.dot(oi),u=oi.dot(Ql),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return s.set(1-d-g,g,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,ai)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ai.x),c.addScaledVector(o,ai.y),c.addScaledVector(a,ai.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return ic.setScalar(0),rc.setScalar(0),sc.setScalar(0),ic.fromBufferAttribute(e,t),rc.fromBufferAttribute(e,n),sc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ic,s.x),o.addScaledVector(rc,s.y),o.addScaledVector(sc,s.z),o}static isFrontFacing(e,t,n,r){return In.subVectors(n,t),oi.subVectors(e,t),In.cross(oi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),In.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;fr.subVectors(r,n),dr.subVectors(s,n),ec.subVectors(e,n);let c=fr.dot(ec),l=dr.dot(ec);if(c<=0&&l<=0)return t.copy(n);tc.subVectors(e,r);let u=fr.dot(tc),h=dr.dot(tc);if(u>=0&&h<=u)return t.copy(r);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(fr,o);nc.subVectors(e,s);let d=fr.dot(nc),g=dr.dot(nc);if(g>=0&&d<=g)return t.copy(s);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(dr,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return ku.subVectors(s,r),a=(h-u)/(h-u+(d-g)),t.copy(r).addScaledVector(ku,a);let m=1/(p+x+f);return o=x*m,a=f*m,t.copy(n).addScaledVector(fr,o).addScaledVector(dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Po={h:0,s:0,l:0};function oc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dt.workingColorSpace){if(e=Wc(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=oc(o,s,e+1/3),this.g=oc(o,s,e),this.b=oc(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let n=tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return dt.workingToColorSpace(jt.copy(this),e),Math.round(it(jt.r*255,0,255))*65536+Math.round(it(jt.g*255,0,255))*256+Math.round(it(jt.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(jt.copy(this),t);let n=jt.r,r=jt.g,s=jt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=gt){dt.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,r=jt.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Po);let n=xs(Mi.h,Po.h,t),r=xs(Mi.s,Po.s,t),s=xs(Mi.l,Po.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Ie;Ie.NAMES=tf;var sp=0,Bn=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Dn(),this.name="",this.type="Material",this.blending=zi,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=ta,this.blendEquation=Si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Oi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==zi&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ea&&(n.blendSrc=this.blendSrc),this.blendDst!==ta&&(n.blendDst=this.blendDst),this.blendEquation!==Si&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Oi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},At=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new B,Lo=new ye,op=0,bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:op++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ra,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Lo.fromBufferAttribute(this,t),Lo.applyMatrix3(e),this.setXY(t,Lo.x,Lo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pn(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pn(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pn(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array),s=wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ra&&(e.usage=this.usage),e}};var Ts=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var As=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ap=0,yn=new qe,ac=new Ut,pr=new B,un=new Nn,ls=new Nn,Ht=new B,at=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xc(e)?As:Ts)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return ac.lookAt(e),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];un.setFromBufferAttribute(s),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ls.setFromBufferAttribute(a),this.morphTargetsRelative?(Ht.addVectors(un.min,ls.min),un.expandByPoint(Ht),Ht.addVectors(un.max,ls.max),un.expandByPoint(Ht)):(un.expandByPoint(ls.min),un.expandByPoint(ls.max))}un.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Ht.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ht));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ht.fromBufferAttribute(a,l),c&&(pr.fromBufferAttribute(e,l),Ht.add(pr)),r=Math.max(r,n.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new B,c[C]=new B;let l=new B,u=new B,h=new B,f=new ye,d=new ye,g=new ye,x=new B,p=new B;function m(C,_,M){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,_),h.fromBufferAttribute(n,M),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,_),g.fromBufferAttribute(s,M),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let T=1/(d.x*g.y-g.x*d.y);isFinite(T)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(T),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(T),a[C].add(x),a[_].add(x),a[M].add(x),c[C].add(p),c[_].add(p),c[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,_=y.length;C<_;++C){let M=y[C],T=M.start,P=M.count;for(let L=T,D=T+P;L<D;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let w=new B,v=new B,b=new B,S=new B;function A(C){b.fromBufferAttribute(r,C),S.copy(b);let _=a[C];w.copy(_),w.sub(b.multiplyScalar(b.dot(_))).normalize(),v.crossVectors(S,_);let T=v.dot(c[C])<0?-1:1;o.setXYZW(C,w.x,w.y,w.z,T)}for(let C=0,_=y.length;C<_;++C){let M=y[C],T=M.start,P=M.count;for(let L=T,D=T+P;L<D;L+=3)A(e.getX(L+0)),A(e.getX(L+1)),A(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new B,s=new B,o=new B,a=new B,c=new B,l=new B,u=new B,h=new B;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let m=0;m<u;m++)f[g++]=l[d++]}return new bt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],h=s[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vu=new qe,Ni=new Pr,Do=new Fn,Gu=new B,Uo=new B,No=new B,Fo=new B,lc=new B,Bo=new B,Hu=new B,zo=new B,Je=class extends Ut{constructor(e=new at,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Bo.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],h=s[c];u!==0&&(lc.fromBufferAttribute(h,e),o?Bo.addScaledVector(lc,u):Bo.addScaledVector(lc.sub(t),u))}t.add(Bo)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(s),Ni.copy(e.ray).recast(e.near),!(Do.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Do,Gu)===null||Ni.origin.distanceToSquared(Gu)>(e.far-e.near)**2))&&(Vu.copy(s).invert(),Ni.copy(e.ray).applyMatrix4(Vu),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,b=w;v<b;v+=3){let S=a.getX(v),A=a.getX(v+1),C=a.getX(v+2);r=Oo(this,m,e,n,l,u,h,S,A,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=a.getX(p),w=a.getX(p+1),v=a.getX(p+2);r=Oo(this,o,e,n,l,u,h,y,w,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),w=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,b=w;v<b;v+=3){let S=v,A=v+1,C=v+2;r=Oo(this,m,e,n,l,u,h,S,A,C),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=p,w=p+1,v=p+2;r=Oo(this,o,e,n,l,u,h,y,w,v),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function lp(i,e,t,n,r,s,o,a){let c;if(e.side===Zt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===ui,a),c===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(zo);return l<t.near||l>t.far?null:{distance:l,point:zo.clone(),object:i}}function Oo(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Uo),i.getVertexPosition(c,No),i.getVertexPosition(l,Fo);let u=lp(i,e,t,n,Uo,No,Fo,Hu);if(u){let h=new B;li.getBarycoord(Hu,Uo,No,Fo,h),r&&(u.uv=li.getInterpolatedAttribute(r,a,c,l,h,new ye)),s&&(u.uv1=li.getInterpolatedAttribute(s,a,c,l,h,new ye)),o&&(u.normal=li.getInterpolatedAttribute(o,a,c,l,h,new B),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new B,materialIndex:0};li.getNormal(Uo,No,Fo,f.normal),u.face=f,u.barycoord=h}return u}var wi=class i extends at{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2));function g(x,p,m,y,w,v,b,S,A,C,_){let M=v/A,T=b/C,P=v/2,L=b/2,D=S/2,F=A+1,R=C+1,O=0,U=0,V=new B;for(let Z=0;Z<R;Z++){let ie=Z*T-L;for(let J=0;J<F;J++){let te=J*M-P;V[x]=te*y,V[p]=ie*w,V[m]=D,l.push(V.x,V.y,V.z),V[x]=0,V[p]=0,V[m]=S>0?1:-1,u.push(V.x,V.y,V.z),h.push(J/A),h.push(1-Z/C),O+=1}}for(let Z=0;Z<C;Z++)for(let ie=0;ie<A;ie++){let J=f+ie+F*Z,te=f+ie+F*(Z+1),xe=f+(ie+1)+F*(Z+1),ue=f+(ie+1)+F*Z;c.push(J,te,ue),c.push(te,xe,ue),U+=6}a.addGroup(d,U,_),d+=U,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Yi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function tn(i){let e={};for(let t=0;t<i.length;t++){let n=Yi(i[t]);for(let r in n)e[r]=n[r]}return e}function cp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var nf={clone:Yi,merge:tn},up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Es=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bi=new B,Wu=new ye,Xu=new ye,qt=class extends Es{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bi.x,bi.y).multiplyScalar(-e/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-e/bi.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,Xu),t.subVectors(Xu,Wu)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mr=-90,gr=1,la=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qt(mr,gr,e,t);r.layers=this.layers,this.add(r);let s=new qt(mr,gr,e,t);s.layers=this.layers,this.add(s);let o=new qt(mr,gr,e,t);o.layers=this.layers,this.add(o);let a=new qt(mr,gr,e,t);a.layers=this.layers,this.add(a);let c=new qt(mr,gr,e,t);c.layers=this.layers,this.add(c);let l=new qt(mr,gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Cs=class extends Yt{constructor(e=[],t=Xi,n,r,s,o,a,c,l,u){super(e,t,n,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ca=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new wi(5,5,5),s=new Qt({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:fi});s.uniforms.tEquirect.value=t;let o=new Je(r,s),a=t.minFilter;return t.minFilter===ei&&(t.minFilter=Un),new la(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},ht=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},fp={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fp)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Dr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rs=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Is=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ra,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rn=new B,Ur=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Pn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Pn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Pn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Pn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array),s=wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ti=class extends Bn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xr,cs=new B,vr=new B,_r=new B,yr=new ye,us=new ye,rf=new qe,ko=new B,hs=new B,Vo=new B,qu=new ye,cc=new ye,Yu=new ye,Vi=class extends Ut{constructor(e=new Ti){if(super(),this.isSprite=!0,this.type="Sprite",xr===void 0){xr=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Is(t,5);xr.setIndex([0,1,2,0,2,3]),xr.setAttribute("position",new Ur(n,3,0,!1)),xr.setAttribute("uv",new Ur(n,2,3,!1))}this.geometry=xr,this.material=e,this.center=new ye(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vr.setFromMatrixScale(this.matrixWorld),rf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-_r.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Go(ko.set(-.5,-.5,0),_r,o,vr,r,s),Go(hs.set(.5,-.5,0),_r,o,vr,r,s),Go(Vo.set(.5,.5,0),_r,o,vr,r,s),qu.set(0,0),cc.set(1,0),Yu.set(1,1);let a=e.ray.intersectTriangle(ko,hs,Vo,!1,cs);if(a===null&&(Go(hs.set(-.5,.5,0),_r,o,vr,r,s),cc.set(0,1),a=e.ray.intersectTriangle(ko,Vo,hs,!1,cs),a===null))return;let c=e.ray.origin.distanceTo(cs);c<e.near||c>e.far||t.push({distance:c,point:cs.clone(),uv:li.getInterpolation(cs,ko,hs,Vo,qu,cc,Yu,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Go(i,e,t,n,r,s){yr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(us.x=s*yr.x-r*yr.y,us.y=r*yr.x+s*yr.y):us.copy(yr),i.copy(e),i.x+=us.x,i.y+=us.y,i.applyMatrix4(rf)}var Zu=new B,Ju=new st,$u=new st,dp=new B,Ku=new qe,Ho=new B,uc=new Fn,ju=new qe,hc=new Pr,Ps=class extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vc,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Nn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ho),this.boundingBox.expandByPoint(Ho)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Fn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ho),this.boundingSphere.expandByPoint(Ho)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),uc.copy(this.boundingSphere),uc.applyMatrix4(r),e.ray.intersectsSphere(uc)!==!1&&(ju.copy(r).invert(),hc.copy(e.ray).applyMatrix4(ju),!(this.boundingBox!==null&&hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,hc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new st,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Ju.fromBufferAttribute(r.attributes.skinIndex,e),$u.fromBufferAttribute(r.attributes.skinWeight,e),Zu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=$u.getComponent(s);if(o!==0){let a=Ju.getComponent(s);Ku.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(dp.copy(Zu).applyMatrix4(Ku),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Nr=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ls=class extends Yt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=an,u=an,h,f){super(null,o,a,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qu=new qe,pp=new qe,Ds=class i{constructor(e=[],t=[]){this.uuid=Dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:pp;Qu.multiplyMatrices(a,t[s]),Qu.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ls(t,e,e,pn,wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Nr),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Ai=class extends bt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new qe,eh=new qe,Wo=[],th=new Nn,mp=new qe,fs=new Je,ds=new Fn,bn=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,mp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),th.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(th)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),ds.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(n),e.ray.intersectsSphere(ds)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Mr),eh.multiplyMatrices(n,Mr),fs.matrixWorld=eh,fs.raycast(e,Wo);for(let o=0,a=Wo.length;o<a;o++){let c=Wo[o];c.instanceId=s,c.object=this,t.push(c)}Wo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ls(new Float32Array(r*this.count),r,this.count,Ga,wn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},fc=new B,gp=new B,xp=new Ke,$n=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fc.subVectors(n,t).cross(gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(fc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xp.getNormalMatrix(e),r=this.coplanarPoint(fc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new Fn,vp=new ye(.5,.5),Xo=new B,Fr=class{constructor(e=new $n,t=new $n,n=new $n,r=new $n,s=new $n,o=new $n){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],h=s[5],f=s[6],d=s[7],g=s[8],x=s[9],p=s[10],m=s[11],y=s[12],w=s[13],v=s[14],b=s[15];if(r[0].setComponents(l-o,d-u,m-g,b-y).normalize(),r[1].setComponents(l+o,d+u,m+g,b+y).normalize(),r[2].setComponents(l+a,d+h,m+x,b+w).normalize(),r[3].setComponents(l-a,d-h,m-x,b-w).normalize(),n)r[4].setComponents(c,f,p,v).normalize(),r[5].setComponents(l-c,d-f,m-p,b-v).normalize();else if(r[4].setComponents(l-c,d-f,m-p,b-v).normalize(),t===Ln)r[5].setComponents(l+c,d+f,m+p,b+v).normalize();else if(t===bs)r[5].setComponents(c,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){Fi.center.set(0,0,0);let t=vp.distanceTo(e.center);return Fi.radius=.7071067811865476+t,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Xo.x=r.normal.x>0?e.max.x:e.min.x,Xo.y=r.normal.y>0?e.max.y:e.min.y,Xo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ua=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nh=new qe,Sc=new Pr,qo=new Fn,Yo=new B,Us=class extends Ut{constructor(e=new at,t=new ua){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(r),qo.radius+=s,e.ray.intersectsSphere(qo)===!1)return;nh.copy(r).invert(),Sc.copy(e.ray).applyMatrix4(nh);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let p=l.getX(g);Yo.fromBufferAttribute(h,p),ih(Yo,p,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)Yo.fromBufferAttribute(h,g),ih(Yo,g,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ih(i,e,t,n,r,s,o){let a=Sc.distanceSqToPoint(i);if(a<t){let c=new B;Sc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var en=class extends Yt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ns=class extends Yt{constructor(e,t,n=Ri,r,s,o,a=an,c=an,l,u=Ar,h=1){if(u!==Ar&&u!==qr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fs=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var zn=class i extends at{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new B,u=new ye;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},hn=class i extends at{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],g=0,x=[],p=n/2,m=0;y(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function y(){let v=new B,b=new B,S=0,A=(t-e)/n;for(let C=0;C<=s;C++){let _=[],M=C/s,T=M*(t-e)+e;for(let P=0;P<=r;P++){let L=P/r,D=L*c+a,F=Math.sin(D),R=Math.cos(D);b.x=T*F,b.y=-M*n+p,b.z=T*R,h.push(b.x,b.y,b.z),v.set(F,A,R).normalize(),f.push(v.x,v.y,v.z),d.push(L,1-M),_.push(g++)}x.push(_)}for(let C=0;C<r;C++)for(let _=0;_<s;_++){let M=x[_][C],T=x[_+1][C],P=x[_+1][C+1],L=x[_][C+1];(e>0||_!==0)&&(u.push(M,T,L),S+=3),(t>0||_!==s-1)&&(u.push(T,P,L),S+=3)}l.addGroup(m,S,0),m+=S}function w(v){let b=g,S=new ye,A=new B,C=0,_=v===!0?e:t,M=v===!0?1:-1;for(let P=1;P<=r;P++)h.push(0,p*M,0),f.push(0,M,0),d.push(.5,.5),g++;let T=g;for(let P=0;P<=r;P++){let D=P/r*c+a,F=Math.cos(D),R=Math.sin(D);A.x=_*R,A.y=p*M,A.z=_*F,h.push(A.x,A.y,A.z),f.push(0,M,0),S.x=F*.5+.5,S.y=R*.5*M+.5,d.push(S.x,S.y),g++}for(let P=0;P<r;P++){let L=b+P,D=T+P;v===!0?u.push(D,D+1,L):u.push(D+1,D,L),C+=3}l.addGroup(m,C,v===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bs=class i extends at{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),l(n),u(),this.setAttribute("position",new Ye(s,3)),this.setAttribute("normal",new Ye(s.slice(),3)),this.setAttribute("uv",new Ye(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let w=new B,v=new B,b=new B;for(let S=0;S<t.length;S+=3)d(t[S+0],w),d(t[S+1],v),d(t[S+2],b),c(w,v,b,y)}function c(y,w,v,b){let S=b+1,A=[];for(let C=0;C<=S;C++){A[C]=[];let _=y.clone().lerp(v,C/S),M=w.clone().lerp(v,C/S),T=S-C;for(let P=0;P<=T;P++)P===0&&C===S?A[C][P]=_:A[C][P]=_.clone().lerp(M,P/T)}for(let C=0;C<S;C++)for(let _=0;_<2*(S-C)-1;_++){let M=Math.floor(_/2);_%2===0?(f(A[C][M+1]),f(A[C+1][M]),f(A[C][M])):(f(A[C][M+1]),f(A[C+1][M+1]),f(A[C+1][M]))}}function l(y){let w=new B;for(let v=0;v<s.length;v+=3)w.x=s[v+0],w.y=s[v+1],w.z=s[v+2],w.normalize().multiplyScalar(y),s[v+0]=w.x,s[v+1]=w.y,s[v+2]=w.z}function u(){let y=new B;for(let w=0;w<s.length;w+=3){y.x=s[w+0],y.y=s[w+1],y.z=s[w+2];let v=p(y)/2/Math.PI+.5,b=m(y)/Math.PI+.5;o.push(v,1-b)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let w=o[y+0],v=o[y+2],b=o[y+4],S=Math.max(w,v,b),A=Math.min(w,v,b);S>.9&&A<.1&&(w<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,w){let v=y*3;w.x=e[v+0],w.y=e[v+1],w.z=e[v+2]}function g(){let y=new B,w=new B,v=new B,b=new B,S=new ye,A=new ye,C=new ye;for(let _=0,M=0;_<s.length;_+=9,M+=6){y.set(s[_+0],s[_+1],s[_+2]),w.set(s[_+3],s[_+4],s[_+5]),v.set(s[_+6],s[_+7],s[_+8]),S.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),b.copy(y).add(w).add(v).divideScalar(3);let T=p(b);x(S,M+0,y,T),x(A,M+2,w,T),x(C,M+4,v,T)}}function x(y,w,v,b){b<0&&y.x===1&&(o[w]=y.x-1),v.x===0&&v.z===0&&(o[w]=b/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ye:new B);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],s=[],o=[],a=new B,c=new qe;for(let d=0;d<=e;d++){let g=d/e;r[d]=this.getTangentAt(g,new B)}s[0]=new B,o[0]=new B;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(it(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(it(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],d*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Br=class extends fn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ye){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ha=class extends Br{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yc(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,h){let f=(o-s)/l-(a-s)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Zo=new B,dc=new Yc,pc=new Yc,mc=new Yc,zr=class extends fn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(Zo.subVectors(r[0],r[1]).add(r[0]),l=Zo);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Zo.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),dc.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,p),pc.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,p),mc.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),pc.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),mc.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(dc.calc(c),pc.calc(c),mc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rh(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function _p(i,e){let t=1-i;return t*t*e}function yp(i,e){return 2*(1-i)*i*e}function Mp(i,e){return i*i*e}function vs(i,e,t,n){return _p(i,e)+yp(i,t)+Mp(i,n)}function bp(i,e){let t=1-i;return t*t*t*e}function Sp(i,e){let t=1-i;return 3*t*t*i*e}function wp(i,e){return 3*(1-i)*i*i*e}function Tp(i,e){return i*i*i*e}function _s(i,e,t,n,r){return bp(i,e)+Sp(i,t)+wp(i,n)+Tp(i,r)}var zs=class extends fn{constructor(e=new ye,t=new ye,n=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ye){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(_s(e,r.x,s.x,o.x,a.x),_s(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends fn{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(_s(e,r.x,s.x,o.x,a.x),_s(e,r.y,s.y,o.y,a.y),_s(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Os=class extends fn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends fn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ks=class extends fn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(vs(e,r.x,s.x,o.x),vs(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends fn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(vs(e,r.x,s.x,o.x),vs(e,r.y,s.y,o.y),vs(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(rh(a,c.x,l.x,u.x,h.x),rh(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ye().fromArray(r))}return this}},sh=Object.freeze({__proto__:null,ArcCurve:ha,CatmullRomCurve3:zr,CubicBezierCurve:zs,CubicBezierCurve3:fa,EllipseCurve:Br,LineCurve:Os,LineCurve3:da,QuadraticBezierCurve:ks,QuadraticBezierCurve3:pa,SplineCurve:Vs}),ma=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new sh[r.type]().fromJSON(r))}return this}},Gs=class extends ma{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Os(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ks(this.currentPoint.clone(),new ye(e,t),new ye(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new zs(this.currentPoint.clone(),new ye(e,t),new ye(n,r),new ye(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Vs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new Br(e,t,n,r,s,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Or=class extends Gs{constructor(e){super(e),this.uuid=Dn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Gs().fromJSON(r))}return this}};function Ap(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=sf(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=Pp(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=t;f<r;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Hs(s,o,t,a,c,l,0),o}function sf(i,e,t,n,r){let s;if(r===Gp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=oh(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=oh(o/n|0,i[o],i[o+1],s);return s&&kr(s,s.next)&&(Xs(s),s=s.next),s}function Gi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(kr(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Xs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Hs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Fp(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?Cp(i,n,r,s):Ep(i)){e.push(c.i,i.i,l.i),Xs(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Rp(Gi(i),e),Hs(i,e,t,n,r,s,2)):o===2&&Ip(i,e,t,n,r,s):Hs(Gi(i),e,t,n,r,s,1);break}}}function Ep(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(r,s,o),h=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&ms(r,a,s,c,o,l,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Cp(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Nt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,c,l),g=Math.min(u,h,f),x=Math.max(a,c,l),p=Math.max(u,h,f),m=wc(d,g,e,t,n),y=wc(x,p,e,t,n),w=i.prevZ,v=i.nextZ;for(;w&&w.z>=m&&v&&v.z<=y;){if(w.x>=d&&w.x<=x&&w.y>=g&&w.y<=p&&w!==r&&w!==o&&ms(a,u,c,h,l,f,w.x,w.y)&&Nt(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==r&&v!==o&&ms(a,u,c,h,l,f,v.x,v.y)&&Nt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=m;){if(w.x>=d&&w.x<=x&&w.y>=g&&w.y<=p&&w!==r&&w!==o&&ms(a,u,c,h,l,f,w.x,w.y)&&Nt(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=p&&v!==r&&v!==o&&ms(a,u,c,h,l,f,v.x,v.y)&&Nt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Rp(i,e){let t=i;do{let n=t.prev,r=t.next.next;!kr(n,r)&&af(n,t,t.next,r)&&Ws(n,r)&&Ws(r,n)&&(e.push(n.i,t.i,r.i),Xs(t),Xs(t.next),t=i=r),t=t.next}while(t!==i);return Gi(t)}function Ip(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Op(o,a)){let c=lf(o,a);o=Gi(o,o.next),c=Gi(c,c.next),Hs(o,e,t,n,r,s,0),Hs(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Pp(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=sf(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(zp(l))}r.sort(Lp);for(let s=0;s<r.length;s++)t=Dp(r[s],t);return t}function Lp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Dp(i,e){let t=Up(i,e);if(!t)return e;let n=lf(t,i);return Gi(n,n.next),Gi(t,t.next)}function Up(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(kr(i,t))return t;do{if(kr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&of(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);Ws(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Np(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Np(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function Fp(i,e,t,n){let r=i;do r.z===0&&(r.z=wc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Bp(r)}function Bp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function wc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function zp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function of(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function ms(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&of(i,e,t,n,r,s,o,a)}function Op(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!kp(i,e)&&(Ws(i,e)&&Ws(e,i)&&Vp(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||kr(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function kr(i,e){return i.x===e.x&&i.y===e.y}function af(i,e,t,n){let r=$o(Nt(i,e,t)),s=$o(Nt(i,e,n)),o=$o(Nt(t,n,i)),a=$o(Nt(t,n,e));return!!(r!==s&&o!==a||r===0&&Jo(i,t,e)||s===0&&Jo(i,n,e)||o===0&&Jo(t,i,n)||a===0&&Jo(t,e,n))}function Jo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $o(i){return i>0?1:i<0?-1:0}function kp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&af(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ws(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function Vp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function lf(i,e){let t=Tc(i.i,i.x,i.y),n=Tc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function oh(i,e,t,n){let r=Tc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Tc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Ac=class{static triangulate(e,t,n=2){return Ap(e,t,n)}},wr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];ah(e),lh(n,e);let o=e.length;t.forEach(ah);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,lh(n,t[c]);let a=Ac.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function ah(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function lh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var qs=class i extends Bs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ys=class i extends at{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=it(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,h=new B,f=new ye,d=new B,g=new B,x=new B,p=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-p,d.z=m*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:p=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(g)}for(let y=0;y<=t;y++){let w=n+y*u*r,v=Math.sin(w),b=Math.cos(w);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*v,h.y=e[S].y,h.z=e[S].x*b,o.push(h.x,h.y,h.z),f.x=y/t,f.y=S/(e.length-1),a.push(f.x,f.y);let A=c[3*S+0]*v,C=c[3*S+1],_=c[3*S+0]*b;l.push(A,C,_)}}for(let y=0;y<t;y++)for(let w=0;w<e.length-1;w++){let v=w+y*e.length,b=v,S=v+e.length,A=v+e.length+1,C=v+1;s.push(b,S,C),s.push(A,C,S)}this.setIndex(s),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Zs=class i extends Bs{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},sn=class i extends at{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,u=c+1,h=e/a,f=t/c,d=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let y=m*f-o;for(let w=0;w<l;w++){let v=w*h-s;g.push(v,-y,0),x.push(0,0,1),p.push(w/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){let w=y+l*m,v=y+l*(m+1),b=y+1+l*(m+1),S=y+1+l*m;d.push(w,v,S),d.push(v,b,S)}this.setIndex(d),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Js=class i extends at{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],c=[],l=[],u=[],h=e,f=(t-e)/r,d=new B,g=new ye;for(let x=0;x<=r;x++){for(let p=0;p<=n;p++){let m=s+p/n*o;d.x=h*Math.cos(m),d.y=h*Math.sin(m),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<r;x++){let p=x*(n+1);for(let m=0;m<n;m++){let y=m+p,w=y,v=y+n+1,b=y+n+2,S=y+1;a.push(w,v,S),a.push(v,b,S)}}this.setIndex(a),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},$s=class i extends at{constructor(e=new Or([new ye(0,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(s,3)),this.setAttribute("uv",new Ye(o,2));function l(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,g=f.holes;wr.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let y=g[p];wr.isClockWise(y)===!0&&(g[p]=y.reverse())}let x=wr.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let y=g[p];d=d.concat(y)}for(let p=0,m=d.length;p<m;p++){let y=d[p];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let p=0,m=x.length;p<m;p++){let y=x[p],w=y[0]+h,v=y[1]+h,b=y[2]+h;n.push(w,v,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Hp(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function Hp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var on=class i extends at{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new B,f=new B,d=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let y=[],w=m/n,v=0;m===0&&o===0?v=.5/t:m===n&&c===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let S=b/t;h.x=-e*Math.cos(r+S*s)*Math.sin(o+w*a),h.y=e*Math.cos(o+w*a),h.z=e*Math.sin(r+S*s)*Math.sin(o+w*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),p.push(S+v,1-w),y.push(l++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let w=u[m][y+1],v=u[m][y],b=u[m+1][y],S=u[m+1][y+1];(m!==0||o>0)&&d.push(w,v,S),(m!==n-1||c<Math.PI)&&d.push(v,b,S)}this.setIndex(d),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Sn=class i extends at{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new B,h=new B,f=new B;for(let d=0;d<=n;d++)for(let g=0;g<=r;g++){let x=g/r*s,p=d/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(x),h.y=(e+t*Math.cos(p))*Math.sin(x),h.z=t*Math.sin(p),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=r;g++){let x=(r+1)*d+g-1,p=(r+1)*(d-1)+g-1,m=(r+1)*(d-1)+g,y=(r+1)*d+g;o.push(x,p,y),o.push(p,m,y)}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pt=class extends Bn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var On=class extends Bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yl,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ga=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xa=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ko(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Hi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},va=class extends Hi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_c,endingEnd:_c}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case yc:s=e,a=2*t-n;break;case Mc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yc:o=e,c=2*n-t;break;case Mc:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(r-t),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,w=(-1-d)*p+(1.5+d)*x+.5*g,v=d*p-d*x;for(let b=0;b!==a;++b)s[b]=m*o[u+b]+y*o[l+b]+w*o[c+b]+v*o[h+b];return s}},_a=class extends Hi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[l+f]*h+o[c+f]*u;return s}},ya=class extends Hi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ko(t,this.TimeBufferType),this.values=Ko(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ko(e.times,Array),values:Ko(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case ia:t=this.InterpolantFactoryMethodLinear;break;case jo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return ia;case this.InterpolantFactoryMethodSmooth:return jo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Wp(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===jo,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=ia;var Ei=class extends dn{constructor(e,t,n){super(e,t,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ys;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};Ma.prototype.ValueTypeName="color";var ba=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};ba.prototype.ValueTypeName="number";var Sa=class extends Hi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Wt.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ks=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Sa(this.times,this.values,this.getValueSize(),e)}};Ks.prototype.ValueTypeName="quaternion";Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Ci=class extends dn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="string";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=ys;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends dn{constructor(e,t,n,r){super(e,t,n,r)}};wa.prototype.ValueTypeName="vector";var Qo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ta=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},cf=new Ta,js=class{constructor(e){this.manager=e!==void 0?e:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};js.DEFAULT_MATERIAL_NAME="__DEFAULT";var br=new WeakMap,Qs=class extends js{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Qo.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=br.get(o);h===void 0&&(h=[],br.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=Cr("img");function c(){u(),t&&t(this);let h=br.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}br.delete(this),s.manager.itemEnd(e)}function l(h){u(),r&&r(h),Qo.remove(`image:${e}`);let f=br.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}br.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qo.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Vr=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},eo=class extends Vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gc=new qe,ch=new B,uh=new B,Aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.mapType=kn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(ch),uh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(uh),t.updateMatrixWorld(),gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var hh=new qe,ps=new B,xc=new B,Ec=class extends Aa{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ps.setFromMatrixPosition(e.matrixWorld),n.position.copy(ps),xc.copy(n.position),xc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(xc),n.updateMatrixWorld(),r.makeTranslation(-ps.x,-ps.y,-ps.z),hh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hh,n.coordinateSystem,n.reversedDepth)}},to=class extends Vr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Ec}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Wi=class extends Es{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cc=class extends Aa{constructor(){super(new Wi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Cc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var no=class extends at{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ea=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Zc="\\[\\]\\.:\\/",Xp=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",qp="[^"+Zc.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",Jc),Zp=/(WCOD+)?/.source.replace("WCOD",qp),Jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),Kp=new RegExp("^"+Yp+Zp+Jp+$p+"$"),jp=["material","materials","bones","map"],Rc=class{constructor(e,t,n){let r=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xp,"")}static parseTrackName(e){let t=Kp.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);jp.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Rc;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);function $c(i,e,t,n){let r=Qp(n);switch(t){case Oc:return i*e;case Ga:return i*e/r.components*r.byteLength;case Ha:return i*e/r.components*r.byteLength;case Vc:return i*e*2/r.components*r.byteLength;case Wa:return i*e*2/r.components*r.byteLength;case kc:return i*e*3/r.components*r.byteLength;case pn:return i*e*4/r.components*r.byteLength;case Xa:return i*e*4/r.components*r.byteLength;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:case Ja:return Math.max(i,16)*Math.max(e,8)/4;case qa:case Za:return Math.max(i,8)*Math.max(e,8)/2;case $a:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dl:case pl:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gl:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vl:case _l:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qp(i){switch(i){case kn:case Nc:return{byteLength:1,components:1};case Hr:case Fc:case Wr:return{byteLength:2,components:1};case ka:case Va:return{byteLength:2,components:4};case Ri:case Oa:case wn:return{byteLength:4,components:1};case Bc:case zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Df(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function rm(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hm=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vm=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cm=`#define PI 3.141592653589793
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
} // validated`,Rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Im=`vec3 transformedNormal = objectNormal;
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
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$m=`uniform bool receiveShadow;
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
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n0=`PhysicalMaterial material;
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
#endif`,i0=`struct PhysicalMaterial {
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
}`,r0=`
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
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
#endif`,o0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p0=`#if defined( USE_POINTS_UV )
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
#endif`,m0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,x0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,S0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,C0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,D0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,F0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,B0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,W0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y0=`#ifdef USE_SKINNING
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
#endif`,Z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,K0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sg=`uniform sampler2D t2D;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`#include <common>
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
}`,hg=`#if DEPTH_PACKING == 3200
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
}`,fg=`#define DISTANCE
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
}`,dg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,xg=`uniform vec3 diffuse;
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
}`,vg=`#include <common>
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
}`,_g=`uniform vec3 diffuse;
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
}`,yg=`#define LAMBERT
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
}`,Mg=`#define LAMBERT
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
}`,bg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Tg=`#define NORMAL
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
}`,Ag=`#define PHONG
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
}`,Eg=`#define PHONG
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
}`,Cg=`#define STANDARD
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
}`,Rg=`#define STANDARD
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
}`,Ig=`#define TOON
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
}`,Pg=`#define TOON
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
}`,Lg=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Ng=`uniform vec3 color;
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
}`,Fg=`uniform float rotation;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:sm,alphahash_pars_fragment:om,alphamap_fragment:am,alphamap_pars_fragment:lm,alphatest_fragment:cm,alphatest_pars_fragment:um,aomap_fragment:hm,aomap_pars_fragment:fm,batching_pars_vertex:dm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:xm,iridescence_fragment:vm,bumpmap_pars_fragment:_m,clipping_planes_fragment:ym,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:bm,clipping_planes_vertex:Sm,color_fragment:wm,color_pars_fragment:Tm,color_pars_vertex:Am,color_vertex:Em,common:Cm,cube_uv_reflection_fragment:Rm,defaultnormal_vertex:Im,displacementmap_pars_vertex:Pm,displacementmap_vertex:Lm,emissivemap_fragment:Dm,emissivemap_pars_fragment:Um,colorspace_fragment:Nm,colorspace_pars_fragment:Fm,envmap_fragment:Bm,envmap_common_pars_fragment:zm,envmap_pars_fragment:Om,envmap_pars_vertex:km,envmap_physical_pars_fragment:Km,envmap_vertex:Vm,fog_vertex:Gm,fog_pars_vertex:Hm,fog_fragment:Wm,fog_pars_fragment:Xm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:Ym,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:Jm,lights_pars_begin:$m,lights_toon_fragment:jm,lights_toon_pars_fragment:Qm,lights_phong_fragment:e0,lights_phong_pars_fragment:t0,lights_physical_fragment:n0,lights_physical_pars_fragment:i0,lights_fragment_begin:r0,lights_fragment_maps:s0,lights_fragment_end:o0,logdepthbuf_fragment:a0,logdepthbuf_pars_fragment:l0,logdepthbuf_pars_vertex:c0,logdepthbuf_vertex:u0,map_fragment:h0,map_pars_fragment:f0,map_particle_fragment:d0,map_particle_pars_fragment:p0,metalnessmap_fragment:m0,metalnessmap_pars_fragment:g0,morphinstance_vertex:x0,morphcolor_vertex:v0,morphnormal_vertex:_0,morphtarget_pars_vertex:y0,morphtarget_vertex:M0,normal_fragment_begin:b0,normal_fragment_maps:S0,normal_pars_fragment:w0,normal_pars_vertex:T0,normal_vertex:A0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:C0,clearcoat_normal_fragment_maps:R0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:P0,opaque_fragment:L0,packing:D0,premultiplied_alpha_fragment:U0,project_vertex:N0,dithering_fragment:F0,dithering_pars_fragment:B0,roughnessmap_fragment:z0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:V0,shadowmap_vertex:G0,shadowmask_pars_fragment:H0,skinbase_vertex:W0,skinning_pars_vertex:X0,skinning_vertex:q0,skinnormal_vertex:Y0,specularmap_fragment:Z0,specularmap_pars_fragment:J0,tonemapping_fragment:$0,tonemapping_pars_fragment:K0,transmission_fragment:j0,transmission_pars_fragment:Q0,uv_pars_fragment:eg,uv_pars_vertex:tg,uv_vertex:ng,worldpos_vertex:ig,background_vert:rg,background_frag:sg,backgroundCube_vert:og,backgroundCube_frag:ag,cube_vert:lg,cube_frag:cg,depth_vert:ug,depth_frag:hg,distanceRGBA_vert:fg,distanceRGBA_frag:dg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:xg,meshbasic_vert:vg,meshbasic_frag:_g,meshlambert_vert:yg,meshlambert_frag:Mg,meshmatcap_vert:bg,meshmatcap_frag:Sg,meshnormal_vert:wg,meshnormal_frag:Tg,meshphong_vert:Ag,meshphong_frag:Eg,meshphysical_vert:Cg,meshphysical_frag:Rg,meshtoon_vert:Ig,meshtoon_frag:Pg,points_vert:Lg,points_frag:Dg,shadow_vert:Ug,shadow_frag:Ng,sprite_vert:Fg,sprite_frag:Bg},Ae={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},ti={basic:{uniforms:tn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:tn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:tn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:tn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:tn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Ie(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:tn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:tn([Ae.points,Ae.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:tn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:tn([Ae.common,Ae.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:tn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:tn([Ae.sprite,Ae.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:tn([Ae.common,Ae.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:tn([Ae.lights,Ae.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};ti.physical={uniforms:tn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Ml={r:0,b:0,g:0},Zi=new ln,zg=new qe;function Og(i,e,t,n,r,s,o){let a=new Ie(0),c=s===!0?0:1,l,u,h=null,f=0,d=null;function g(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?t:e).get(v)),v}function x(w){let v=!1,b=g(w);b===null?m(a,c):b&&b.isColor&&(m(b,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===ro)?(u===void 0&&(u=new Je(new wi(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Yi(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Zi.copy(v.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(zg.makeRotationFromEuler(Zi)),u.material.toneMapped=dt.getTransfer(b.colorSpace)!==Tt,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Je(new sn(2,2),new Qt({name:"BackgroundMaterial",uniforms:Yi(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=dt.getTransfer(b.colorSpace)!==Tt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,v){w.getRGB(Ml,qc(i)),n.buffers.color.setClear(Ml.r,Ml.g,Ml.b,v,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,v=1){a.set(w),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,m(a,c)},render:x,addToRenderList:p,dispose:y}}function kg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(M,T,P,L,D){let F=!1,R=h(L,P,T);s!==R&&(s=R,l(s.object)),F=d(M,L,P,D),F&&g(M,L,P,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(M,T,P,L),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,T,P){let L=P.wireframe===!0,D=n[M.id];D===void 0&&(D={},n[M.id]=D);let F=D[T.id];F===void 0&&(F={},D[T.id]=F);let R=F[L];return R===void 0&&(R=f(c()),F[L]=R),R}function f(M){let T=[],P=[],L=[];for(let D=0;D<t;D++)T[D]=0,P[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:P,attributeDivisors:L,object:M,attributes:{},index:null}}function d(M,T,P,L){let D=s.attributes,F=T.attributes,R=0,O=P.getAttributes();for(let U in O)if(O[U].location>=0){let Z=D[U],ie=F[U];if(ie===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),Z===void 0||Z.attribute!==ie||ie&&Z.data!==ie.data)return!0;R++}return s.attributesNum!==R||s.index!==L}function g(M,T,P,L){let D={},F=T.attributes,R=0,O=P.getAttributes();for(let U in O)if(O[U].location>=0){let Z=F[U];Z===void 0&&(U==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),U==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor));let ie={};ie.attribute=Z,Z&&Z.data&&(ie.data=Z.data),D[U]=ie,R++}s.attributes=D,s.attributesNum=R,s.index=L}function x(){let M=s.newAttributes;for(let T=0,P=M.length;T<P;T++)M[T]=0}function p(M){m(M,0)}function m(M,T){let P=s.newAttributes,L=s.enabledAttributes,D=s.attributeDivisors;P[M]=1,L[M]===0&&(i.enableVertexAttribArray(M),L[M]=1),D[M]!==T&&(i.vertexAttribDivisor(M,T),D[M]=T)}function y(){let M=s.newAttributes,T=s.enabledAttributes;for(let P=0,L=T.length;P<L;P++)T[P]!==M[P]&&(i.disableVertexAttribArray(P),T[P]=0)}function w(M,T,P,L,D,F,R){R===!0?i.vertexAttribIPointer(M,T,P,D,F):i.vertexAttribPointer(M,T,P,L,D,F)}function v(M,T,P,L){x();let D=L.attributes,F=P.getAttributes(),R=T.defaultAttributeValues;for(let O in F){let U=F[O];if(U.location>=0){let V=D[O];if(V===void 0&&(O==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),O==="instanceColor"&&M.instanceColor&&(V=M.instanceColor)),V!==void 0){let Z=V.normalized,ie=V.itemSize,J=e.get(V);if(J===void 0)continue;let te=J.buffer,xe=J.type,ue=J.bytesPerElement,Y=xe===i.INT||xe===i.UNSIGNED_INT||V.gpuType===Oa;if(V.isInterleavedBufferAttribute){let j=V.data,Q=j.stride,he=V.offset;if(j.isInstancedInterleavedBuffer){for(let oe=0;oe<U.locationSize;oe++)m(U.location+oe,j.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let oe=0;oe<U.locationSize;oe++)p(U.location+oe);i.bindBuffer(i.ARRAY_BUFFER,te);for(let oe=0;oe<U.locationSize;oe++)w(U.location+oe,ie/U.locationSize,xe,Z,Q*ue,(he+ie/U.locationSize*oe)*ue,Y)}else{if(V.isInstancedBufferAttribute){for(let j=0;j<U.locationSize;j++)m(U.location+j,V.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let j=0;j<U.locationSize;j++)p(U.location+j);i.bindBuffer(i.ARRAY_BUFFER,te);for(let j=0;j<U.locationSize;j++)w(U.location+j,ie/U.locationSize,xe,Z,ie*ue,ie/U.locationSize*j*ue,Y)}}else if(R!==void 0){let Z=R[O];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(U.location,Z);break;case 3:i.vertexAttrib3fv(U.location,Z);break;case 4:i.vertexAttrib4fv(U.location,Z);break;default:i.vertexAttrib1fv(U.location,Z)}}}}y()}function b(){C();for(let M in n){let T=n[M];for(let P in T){let L=T[P];for(let D in L)u(L[D].object),delete L[D];delete T[P]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let T=n[M.id];for(let P in T){let L=T[P];for(let D in L)u(L[D].object),delete L[D];delete T[P]}delete n[M.id]}function A(M){for(let T in n){let P=n[T];if(P[M.id]===void 0)continue;let L=P[M.id];for(let D in L)u(L[D].object),delete L[D];delete P[M.id]}}function C(){_(),o=!0,s!==r&&(s=r,l(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:_,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function Vg(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Gg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===Wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==wn&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:b,maxSamples:S}}function Hg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new $n,a=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!r||g===null||g.length===0||s&&!p)s?u(null):l();else{let y=s?0:n,w=y*4,v=m.clippingState||null;c.value=v,v=u(g,f,w,d);for(let b=0;b!==w;++b)v[b]=t[b];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let m=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,v=d;w!==x;++w,v+=4)o.copy(h[w]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Wg(i){let e=new WeakMap;function t(o,a){return a===Fa?o.mapping=Xi:a===Ba&&(o.mapping=qi),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fa||a===Ba)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ca(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Zr=4,uf=[.125,.215,.35,.446,.526,.582],Ki=20,Kc=new Wi,hf=new Ie,jc=null,Qc=0,eu=0,tu=!1,$i=(1+Math.sqrt(5))/2,Yr=1/$i,ff=[new B(-$i,Yr,0),new B($i,Yr,0),new B(-Yr,0,$i),new B(Yr,0,$i),new B(0,$i,-Yr),new B(0,$i,Yr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Xg=new B,wl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Xg}=s;jc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jc,Qc,eu),this._renderer.xr.enabled=tu,e.scissorTest=!1,bl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===qi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jc=this._renderer.getRenderTarget(),Qc=this._renderer.getActiveCubeFace(),eu=this._renderer.getActiveMipmapLevel(),tu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Wr,format:pn,colorSpace:ki,depthBuffer:!1},r=df(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=df(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qg(s)),this._blurMaterial=Yg(s,e,t)}return r}_compileMaterial(e){let t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,Kc)}_sceneToCubeUV(e,t,n,r,s){let c=new qt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(hf),h.toneMapping=di,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let x=new At({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),p=new Je(new wi,x),m=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,m=!0):(x.color.copy(hf),m=!0);for(let w=0;w<6;w++){let v=w%3;v===0?(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[w],s.y,s.z)):v===1?(c.up.set(0,0,l[w]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[w],s.z)):(c.up.set(0,l[w],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[w]));let b=this._cubeSize;bl(r,v*b,w>2?b:0,b,b),h.setRenderTarget(r),m&&h.render(p,c),h.render(e,c)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Xi||e.mapping===qi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;bl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Kc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ff[(r-s-1)%ff.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Je(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Ki-1),x=s/g,p=isFinite(s)?1+Math.floor(u*x):Ki;p>Ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ki}`);let m=[],y=0;for(let A=0;A<Ki;++A){let C=A/x,_=Math.exp(-C*C/2);m.push(_),A===0?y+=_:A<p&&(y+=2*_)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let v=this._sizeLods[r],b=3*v*(r>w-Zr?r-w+Zr:0),S=4*(this._cubeSize-v);bl(t,b,S,3*v,2*v),c.setRenderTarget(t),c.render(h,Kc)}};function qg(i){let e=[],t=[],n=[],r=i,s=i-Zr+1+uf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-Zr?c=uf[o-i+Zr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*d),w=new Float32Array(p*g*d),v=new Float32Array(m*g*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,C=S>2?0:-1,_=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(_,x*g*S),w.set(f,p*g*S);let M=[S,S,S,S,S,S];v.set(M,m*g*S)}let b=new at;b.setAttribute("position",new bt(y,x)),b.setAttribute("uv",new bt(w,p)),b.setAttribute("faceIndex",new bt(v,m)),e.push(b),r>Zr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function df(i,e,t){let n=new Mn(i,e,t);return n.texture.mapping=ro,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Yg(i,e,t){let n=new Float32Array(Ki),r=new B(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:hu(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function pf(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hu(),fragmentShader:`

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
		`,blending:fi,depthTest:!1,depthWrite:!1})}function mf(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fi,depthTest:!1,depthWrite:!1})}function hu(){return`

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
	`}function Zg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Fa||c===Ba,u=c===Xi||c===qi;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new wl(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new wl(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Jg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Rr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function $g(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let w=0,v=y.length;w<v;w+=3){let b=y[w+0],S=y[w+1],A=y[w+2];f.push(b,S,S,A,A,b)}}else if(g!==void 0){let y=g.array;x=g.version;for(let w=0,v=y.length/3-1;w<v;w+=3){let b=w+0,S=w+1,A=w+2;f.push(b,S,S,A,A,b)}}else return;let p=new(Xc(f)?As:Ts)(f,1);p.version=x;let m=s.get(h);m&&e.remove(m),s.set(h,p)}function u(h){let f=s.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Kg(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];t.update(p,n,1)}function h(f,d,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,g);let m=0;for(let y=0;y<g;y++)m+=d[y]*x[y];t.update(m,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function jg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Qg(i,e,t){let n=new WeakMap,r=new st;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let _=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let v=a.attributes.position.count*w,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*b*4*h),A=new Ss(S,v,b,h);A.type=wn,A.needsUpdate=!0;let C=w*4;for(let M=0;M<h;M++){let T=p[M],P=m[M],L=y[M],D=v*b*4*M;for(let F=0;F<T.count;F++){let R=F*C;d===!0&&(r.fromBufferAttribute(T,F),S[D+R+0]=r.x,S[D+R+1]=r.y,S[D+R+2]=r.z,S[D+R+3]=0),g===!0&&(r.fromBufferAttribute(P,F),S[D+R+4]=r.x,S[D+R+5]=r.y,S[D+R+6]=r.z,S[D+R+7]=0),x===!0&&(r.fromBufferAttribute(L,F),S[D+R+8]=r.x,S[D+R+9]=r.y,S[D+R+10]=r.z,S[D+R+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:A,size:new ye(v,b)},n.set(a,f),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function ex(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Uf=new Yt,gf=new Ns(1,1),Nf=new Ss,Ff=new aa,Bf=new Cs,xf=[],vf=[],_f=new Float32Array(16),yf=new Float32Array(9),Mf=new Float32Array(4);function $r(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=xf[r];if(s===void 0&&(s=new Float32Array(r),xf[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Ot(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Al(i,e){let t=vf[e];t===void 0&&(t=new Int32Array(e),vf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;Mf.set(n),i.uniformMatrix2fv(this.addr,!1,Mf),kt(t,n)}}function ox(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;yf.set(n),i.uniformMatrix3fv(this.addr,!1,yf),kt(t,n)}}function ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ot(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Ot(t,n))return;_f.set(n),i.uniformMatrix4fv(this.addr,!1,_f),kt(t,n)}}function lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function gx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(gf.compareFunction=Gc,s=gf):s=Uf,t.setTexture2D(e||s,r)}function xx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ff,r)}function vx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Bf,r)}function _x(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Nf,r)}function yx(i){switch(i){case 5126:return tx;case 35664:return nx;case 35665:return ix;case 35666:return rx;case 35674:return sx;case 35675:return ox;case 35676:return ax;case 5124:case 35670:return lx;case 35667:case 35671:return cx;case 35668:case 35672:return ux;case 35669:case 35673:return hx;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return _x}}function Mx(i,e){i.uniform1fv(this.addr,e)}function bx(i,e){let t=$r(e,this.size,2);i.uniform2fv(this.addr,t)}function Sx(i,e){let t=$r(e,this.size,3);i.uniform3fv(this.addr,t)}function wx(i,e){let t=$r(e,this.size,4);i.uniform4fv(this.addr,t)}function Tx(i,e){let t=$r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ax(i,e){let t=$r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ex(i,e){let t=$r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Cx(i,e){i.uniform1iv(this.addr,e)}function Rx(i,e){i.uniform2iv(this.addr,e)}function Ix(i,e){i.uniform3iv(this.addr,e)}function Px(i,e){i.uniform4iv(this.addr,e)}function Lx(i,e){i.uniform1uiv(this.addr,e)}function Dx(i,e){i.uniform2uiv(this.addr,e)}function Ux(i,e){i.uniform3uiv(this.addr,e)}function Nx(i,e){i.uniform4uiv(this.addr,e)}function Fx(i,e,t){let n=this.cache,r=e.length,s=Al(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Uf,s[o])}function Bx(i,e,t){let n=this.cache,r=e.length,s=Al(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ff,s[o])}function zx(i,e,t){let n=this.cache,r=e.length,s=Al(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Bf,s[o])}function Ox(i,e,t){let n=this.cache,r=e.length,s=Al(t,r);Ot(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Nf,s[o])}function kx(i){switch(i){case 5126:return Mx;case 35664:return bx;case 35665:return Sx;case 35666:return wx;case 35674:return Tx;case 35675:return Ax;case 35676:return Ex;case 5124:case 35670:return Cx;case 35667:case 35671:return Rx;case 35668:case 35672:return Ix;case 35669:case 35673:return Px;case 5125:return Lx;case 36294:return Dx;case 36295:return Ux;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Ox}}var iu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yx(t.type)}},ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kx(t.type)}},su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},nu=/(\w+)(\])?(\[|\.)?/g;function bf(i,e){i.seq.push(e),i.map[e.id]=e}function Vx(i,e,t){let n=i.name,r=n.length;for(nu.lastIndex=0;;){let s=nu.exec(n),o=nu.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){bf(t,l===void 0?new iu(a,i,e):new ru(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new su(a),bf(t,h)),t=h}}}var Jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Vx(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Sf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Gx=37297,Hx=0;function Wx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var wf=new Ke;function Xx(i){dt._getMatrix(wf,dt.workingColorSpace,i);let e=`mat3( ${wf.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Ms:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Wx(i.getShaderSource(e),a)}else return s}function qx(i,e){let t=Xx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Yx(i,e){let t;switch(e){case Uh:t="Linear";break;case Nh:t="Reinhard";break;case Fh:t="Cineon";break;case Bh:t="ACESFilmic";break;case Oh:t="AgX";break;case kh:t="Neutral";break;case zh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sl=new B;function Zx(){dt.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),e=Sl.y.toFixed(4),t=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function $x(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Kx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function uo(i){return i!==""}function Af(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ef(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ou(i){return i.replace(jx,ev)}var Qx=new Map;function ev(i,e){let t=tt[e];if(t===void 0){let n=Qx.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ou(t)}var tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cf(i){return i.replace(tv,nv)}function nv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Rf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function iv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Pc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ca?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function rv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case qi:e="ENVMAP_TYPE_CUBE";break;case ro:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qi:e="ENVMAP_MODE_REFRACTION";break}return e}function ov(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case io:e="ENVMAP_BLENDING_MULTIPLY";break;case Lh:e="ENVMAP_BLENDING_MIX";break;case Dh:e="ENVMAP_BLENDING_ADD";break}return e}function av(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function lv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=iv(t),l=rv(t),u=sv(t),h=ov(t),f=av(t),d=Jx(t),g=$x(s),x=r.createProgram(),p,m,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(uo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(uo).join(`
`),m.length>0&&(m+=`
`)):(p=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),m=[Rf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?tt.tonemapping_pars_fragment:"",t.toneMapping!==di?Yx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,qx("linearToOutputTexel",t.outputColorSpace),Zx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),o=ou(o),o=Af(o,t),o=Ef(o,t),a=ou(a),a=Af(a,t),a=Ef(a,t),o=Cf(o),a=Cf(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=y+p+o,v=y+m+a,b=Sf(r,r.VERTEX_SHADER,w),S=Sf(r,r.FRAGMENT_SHADER,v);r.attachShader(x,b),r.attachShader(x,S),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(T){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(x)||"",L=r.getShaderInfoLog(b)||"",D=r.getShaderInfoLog(S)||"",F=P.trim(),R=L.trim(),O=D.trim(),U=!0,V=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,b,S);else{let Z=Tf(r,b,"vertex"),ie=Tf(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+Z+`
`+ie)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(R===""||O==="")&&(V=!1);V&&(T.diagnostics={runnable:U,programLog:F,vertexShader:{log:R,prefix:p},fragmentShader:{log:O,prefix:m}})}r.deleteShader(b),r.deleteShader(S),C=new Jr(r,x),_=Kx(r,x)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,Gx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=S,this}var cv=0,au=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new lu(e),t.set(e,n)),n}},lu=class{constructor(e){this.id=cv++,this.code=e,this.usedTimes=0}};function uv(i,e,t,n,r,s,o){let a=new ws,c=new au,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,M,T,P,L){let D=P.fog,F=L.geometry,R=_.isMeshStandardMaterial?P.environment:null,O=(_.isMeshStandardMaterial?t:e).get(_.envMap||R),U=O&&O.mapping===ro?O.image.height:null,V=g[_.type];_.precision!==null&&(d=r.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let Z=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ie=Z!==void 0?Z.length:0,J=0;F.morphAttributes.position!==void 0&&(J=1),F.morphAttributes.normal!==void 0&&(J=2),F.morphAttributes.color!==void 0&&(J=3);let te,xe,ue,Y;if(V){let rt=ti[V];te=rt.vertexShader,xe=rt.fragmentShader}else te=_.vertexShader,xe=_.fragmentShader,c.update(_),ue=c.getVertexShaderID(_),Y=c.getFragmentShaderID(_);let j=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),he=L.isInstancedMesh===!0,oe=L.isBatchedMesh===!0,ne=!!_.map,Oe=!!_.matcap,z=!!O,Qe=!!_.aoMap,Me=!!_.lightMap,Ne=!!_.bumpMap,me=!!_.normalMap,lt=!!_.displacementMap,de=!!_.emissiveMap,Re=!!_.metalnessMap,ot=!!_.roughnessMap,We=_.anisotropy>0,N=_.clearcoat>0,E=_.dispersion>0,X=_.iridescence>0,q=_.sheen>0,re=_.transmission>0,ee=We&&!!_.anisotropyMap,Fe=N&&!!_.clearcoatMap,ae=N&&!!_.clearcoatNormalMap,Ee=N&&!!_.clearcoatRoughnessMap,Pe=X&&!!_.iridescenceMap,le=X&&!!_.iridescenceThicknessMap,Se=q&&!!_.sheenColorMap,Ve=q&&!!_.sheenRoughnessMap,Ue=!!_.specularMap,we=!!_.specularColorMap,Xe=!!_.specularIntensityMap,k=re&&!!_.transmissionMap,ce=re&&!!_.thicknessMap,ve=!!_.gradientMap,_e=!!_.alphaMap,fe=_.alphaTest>0,se=!!_.alphaHash,Le=!!_.extensions,Ze=di;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let yt={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:te,fragmentShader:xe,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:oe,batchingColor:oe&&L._colorsTexture!==null,instancing:he,instancingColor:he&&L.instanceColor!==null,instancingMorph:he&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ki,alphaToCoverage:!!_.alphaToCoverage,map:ne,matcap:Oe,envMap:z,envMapMode:z&&O.mapping,envMapCubeUVHeight:U,aoMap:Qe,lightMap:Me,bumpMap:Ne,normalMap:me,displacementMap:f&&lt,emissiveMap:de,normalMapObjectSpace:me&&_.normalMapType===Xh,normalMapTangentSpace:me&&_.normalMapType===yl,metalnessMap:Re,roughnessMap:ot,anisotropy:We,anisotropyMap:ee,clearcoat:N,clearcoatMap:Fe,clearcoatNormalMap:ae,clearcoatRoughnessMap:Ee,dispersion:E,iridescence:X,iridescenceMap:Pe,iridescenceThicknessMap:le,sheen:q,sheenColorMap:Se,sheenRoughnessMap:Ve,specularMap:Ue,specularColorMap:we,specularIntensityMap:Xe,transmission:re,transmissionMap:k,thicknessMap:ce,gradientMap:ve,opaque:_.transparent===!1&&_.blending===zi&&_.alphaToCoverage===!1,alphaMap:_e,alphaTest:fe,alphaHash:se,combine:_.combine,mapUv:ne&&x(_.map.channel),aoMapUv:Qe&&x(_.aoMap.channel),lightMapUv:Me&&x(_.lightMap.channel),bumpMapUv:Ne&&x(_.bumpMap.channel),normalMapUv:me&&x(_.normalMap.channel),displacementMapUv:lt&&x(_.displacementMap.channel),emissiveMapUv:de&&x(_.emissiveMap.channel),metalnessMapUv:Re&&x(_.metalnessMap.channel),roughnessMapUv:ot&&x(_.roughnessMap.channel),anisotropyMapUv:ee&&x(_.anisotropyMap.channel),clearcoatMapUv:Fe&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:le&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&x(_.sheenRoughnessMap.channel),specularMapUv:Ue&&x(_.specularMap.channel),specularColorMapUv:we&&x(_.specularColorMap.channel),specularIntensityMapUv:Xe&&x(_.specularIntensityMap.channel),transmissionMapUv:k&&x(_.transmissionMap.channel),thicknessMapUv:ce&&x(_.thicknessMap.channel),alphaMapUv:_e&&x(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(me||We),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(ne||_e),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Q,skinning:L.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:J,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:ne&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===Tt,decodeVideoTextureEmissive:de&&_.emissiveMap.isVideoTexture===!0&&dt.getTransfer(_.emissiveMap.colorSpace)===Tt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ft,flipSided:_.side===Zt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Le&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&_.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function m(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)M.push(T),M.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(y(M,_),w(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function y(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function w(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){let M=g[_.type],T;if(M){let P=ti[M];T=nf.clone(P.uniforms)}else T=_.uniforms;return T}function b(_,M){let T;for(let P=0,L=u.length;P<L;P++){let D=u[P];if(D.cacheKey===M){T=D,++T.usedTimes;break}}return T===void 0&&(T=new lv(i,M,_,s),u.push(T)),T}function S(_){if(--_.usedTimes===0){let M=u.indexOf(_);u[M]=u[u.length-1],u.pop(),_.destroy()}}function A(_){c.remove(_)}function C(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:C}}function hv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function fv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function If(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,g,x,p){let m=i[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},i[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),e++,m}function a(h,f,d,g,x,p){let m=o(h,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?r.push(m):t.push(m)}function c(h,f,d,g,x,p){let m=o(h,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?r.unshift(m):t.unshift(m)}function l(h,f){t.length>1&&t.sort(h||fv),n.length>1&&n.sort(f||If),r.length>1&&r.sort(f||If)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function dv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Pf,i.set(n,[o])):r>=s.length?(o=new Pf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function pv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Ie};break;case"SpotLight":t={position:new B,direction:new B,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function mv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var gv=0;function xv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vv(i){let e=new pv,t=mv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);let r=new B,s=new qe,o=new qe;function a(l){let u=0,h=0,f=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,y=0,w=0,v=0,b=0,S=0,A=0;l.sort(xv);for(let _=0,M=l.length;_<M;_++){let T=l[_],P=T.color,L=T.intensity,D=T.distance,F=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=P.r*L,h+=P.g*L,f+=P.b*L;else if(T.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(T.sh.coefficients[R],L);A++}else if(T.isDirectionalLight){let R=e.get(T);if(R.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let O=T.shadow,U=t.get(T);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,n.directionalShadow[d]=U,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=T.shadow.matrix,y++}n.directional[d]=R,d++}else if(T.isSpotLight){let R=e.get(T);R.position.setFromMatrixPosition(T.matrixWorld),R.color.copy(P).multiplyScalar(L),R.distance=D,R.coneCos=Math.cos(T.angle),R.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),R.decay=T.decay,n.spot[x]=R;let O=T.shadow;if(T.map&&(n.spotLightMap[b]=T.map,b++,O.updateMatrices(T),T.castShadow&&S++),n.spotLightMatrix[x]=O.matrix,T.castShadow){let U=t.get(T);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=F,v++}x++}else if(T.isRectAreaLight){let R=e.get(T);R.color.copy(P).multiplyScalar(L),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=R,p++}else if(T.isPointLight){let R=e.get(T);if(R.color.copy(T.color).multiplyScalar(T.intensity),R.distance=T.distance,R.decay=T.decay,T.castShadow){let O=T.shadow,U=t.get(T);U.shadowIntensity=O.intensity,U.shadowBias=O.bias,U.shadowNormalBias=O.normalBias,U.shadowRadius=O.radius,U.shadowMapSize=O.mapSize,U.shadowCameraNear=O.camera.near,U.shadowCameraFar=O.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=T.shadow.matrix,w++}n.point[g]=R,g++}else if(T.isHemisphereLight){let R=e.get(T);R.skyColor.copy(T.color).multiplyScalar(L),R.groundColor.copy(T.groundColor).multiplyScalar(L),n.hemi[m]=R,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ae.LTC_FLOAT_1,n.rectAreaLTC2=Ae.LTC_FLOAT_2):(n.rectAreaLTC1=Ae.LTC_HALF_1,n.rectAreaLTC2=Ae.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==w||C.numSpotShadows!==v||C.numSpotMaps!==b||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=A,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=w,C.numSpotShadows=v,C.numSpotMaps=b,C.numLightProbes=A,n.version=gv++)}function c(l,u){let h=0,f=0,d=0,g=0,x=0,p=u.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let w=l[m];if(w.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),h++}else if(w.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(p),d++}else if(w.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(p),o.identity(),s.copy(w.matrixWorld),s.premultiply(p),o.extractRotation(s),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Lf(i){let e=new vv(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function _v(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Lf(i),e.set(r,[a])):s>=o.length?(a=new Lf(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mv=`uniform sampler2D shadow_pass;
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
}`;function bv(i,e,t){let n=new Fr,r=new ye,s=new ye,o=new st,a=new ga({depthPacking:Wh}),c=new xa,l={},u=t.maxTextureSize,h={[ui]:Zt,[Zt]:ui,[ft]:ft},f=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:yv,fragmentShader:Mv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Je(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pc;let m=this.type;this.render=function(S,A,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;let _=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),P=i.state;P.setBlending(fi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=m!==jn&&this.type===jn,D=m===jn&&this.type!==jn;for(let F=0,R=S.length;F<R;F++){let O=S[F],U=O.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let V=U.getFrameExtents();if(r.multiply(V),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/V.x),r.x=s.x*V.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/V.y),r.y=s.y*V.y,U.mapSize.y=s.y)),U.map===null||L===!0||D===!0){let ie=this.type!==jn?{minFilter:an,magFilter:an}:{};U.map!==null&&U.map.dispose(),U.map=new Mn(r.x,r.y,ie),U.map.texture.name=O.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let Z=U.getViewportCount();for(let ie=0;ie<Z;ie++){let J=U.getViewport(ie);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),P.viewport(o),U.updateMatrices(O,ie),n=U.getFrustum(),v(A,C,U.camera,O,this.type)}U.isPointLightShadow!==!0&&this.type===jn&&y(U,C),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(_,M,T)};function y(S,A){let C=e.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Mn(r.x,r.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,C,d,x,null)}function w(S,A,C,_){let M=null,T=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)M=T;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let P=M.uuid,L=A.uuid,D=l[P];D===void 0&&(D={},l[P]=D);let F=D[L];F===void 0&&(F=M.clone(),D[L]=F,A.addEventListener("dispose",b)),M=F}if(M.visible=A.visible,M.wireframe=A.wireframe,_===jn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:h[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=i.properties.get(M);P.light=C}return M}function v(S,A,C,_,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===jn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let L=e.update(S),D=S.material;if(Array.isArray(D)){let F=L.groups;for(let R=0,O=F.length;R<O;R++){let U=F[R],V=D[U.materialIndex];if(V&&V.visible){let Z=w(S,V,_,M);S.onBeforeShadow(i,S,A,C,L,Z,U),i.renderBufferDirect(C,null,L,Z,S,U),S.onAfterShadow(i,S,A,C,L,Z,U)}}}else if(D.visible){let F=w(S,D,_,M);S.onBeforeShadow(i,S,A,C,L,F,null),i.renderBufferDirect(C,null,L,F,S,null),S.onAfterShadow(i,S,A,C,L,F,null)}}let P=S.children;for(let L=0,D=P.length;L<D;L++)v(P[L],A,C,_,M)}function b(S){S.target.removeEventListener("dispose",b);for(let C in l){let _=l[C],M=S.target.uuid;M in _&&(_[M].dispose(),delete _[M])}}}var Sv={[Ra]:Ia,[Pa]:Ua,[La]:Na,[Oi]:Da,[Ia]:Ra,[Ua]:Pa,[Na]:La,[Da]:Oi};function wv(i,e){function t(){let k=!1,ce=new st,ve=null,_e=new st(0,0,0,0);return{setMask:function(fe){ve!==fe&&!k&&(i.colorMask(fe,fe,fe,fe),ve=fe)},setLocked:function(fe){k=fe},setClear:function(fe,se,Le,Ze,yt){yt===!0&&(fe*=Ze,se*=Ze,Le*=Ze),ce.set(fe,se,Le,Ze),_e.equals(ce)===!1&&(i.clearColor(fe,se,Le,Ze),_e.copy(ce))},reset:function(){k=!1,ve=null,_e.set(-1,0,0,0)}}}function n(){let k=!1,ce=!1,ve=null,_e=null,fe=null;return{setReversed:function(se){if(ce!==se){let Le=e.get("EXT_clip_control");se?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ce=se;let Ze=fe;fe=null,this.setClear(Ze)}},getReversed:function(){return ce},setTest:function(se){se?j(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(se){ve!==se&&!k&&(i.depthMask(se),ve=se)},setFunc:function(se){if(ce&&(se=Sv[se]),_e!==se){switch(se){case Ra:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case Oi:i.depthFunc(i.LEQUAL);break;case La:i.depthFunc(i.EQUAL);break;case Da:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=se}},setLocked:function(se){k=se},setClear:function(se){fe!==se&&(ce&&(se=1-se),i.clearDepth(se),fe=se)},reset:function(){k=!1,ve=null,_e=null,fe=null,ce=!1}}}function r(){let k=!1,ce=null,ve=null,_e=null,fe=null,se=null,Le=null,Ze=null,yt=null;return{setTest:function(rt){k||(rt?j(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(rt){ce!==rt&&!k&&(i.stencilMask(rt),ce=rt)},setFunc:function(rt,je,$t){(ve!==rt||_e!==je||fe!==$t)&&(i.stencilFunc(rt,je,$t),ve=rt,_e=je,fe=$t)},setOp:function(rt,je,$t){(se!==rt||Le!==je||Ze!==$t)&&(i.stencilOp(rt,je,$t),se=rt,Le=je,Ze=$t)},setLocked:function(rt){k=rt},setClear:function(rt){yt!==rt&&(i.clearStencil(rt),yt=rt)},reset:function(){k=!1,ce=null,ve=null,_e=null,fe=null,se=null,Le=null,Ze=null,yt=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,y=null,w=null,v=null,b=null,S=null,A=new Ie(0,0,0),C=0,_=!1,M=null,T=null,P=null,L=null,D=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,O=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(U)[1]),R=O>=1):U.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),R=O>=2);let V=null,Z={},ie=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),te=new st().fromArray(ie),xe=new st().fromArray(J);function ue(k,ce,ve,_e){let fe=new Uint8Array(4),se=i.createTexture();i.bindTexture(k,se),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<ve;Le++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(ce+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return se}let Y={};Y[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Oi),Ne(!1),me(Ic),j(i.CULL_FACE),Qe(fi);function j(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Q(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function he(k,ce){return h[k]!==ce?(i.bindFramebuffer(k,ce),h[k]=ce,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ce),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function oe(k,ce){let ve=d,_e=!1;if(k){ve=f.get(ce),ve===void 0&&(ve=[],f.set(ce,ve));let fe=k.textures;if(ve.length!==fe.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let se=0,Le=fe.length;se<Le;se++)ve[se]=i.COLOR_ATTACHMENT0+se;ve.length=fe.length,_e=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,_e=!0);_e&&i.drawBuffers(ve)}function ne(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let Oe={[Si]:i.FUNC_ADD,[mh]:i.FUNC_SUBTRACT,[gh]:i.FUNC_REVERSE_SUBTRACT};Oe[xh]=i.MIN,Oe[vh]=i.MAX;let z={[_h]:i.ZERO,[yh]:i.ONE,[Mh]:i.SRC_COLOR,[ea]:i.SRC_ALPHA,[Eh]:i.SRC_ALPHA_SATURATE,[Th]:i.DST_COLOR,[Sh]:i.DST_ALPHA,[bh]:i.ONE_MINUS_SRC_COLOR,[ta]:i.ONE_MINUS_SRC_ALPHA,[Ah]:i.ONE_MINUS_DST_COLOR,[wh]:i.ONE_MINUS_DST_ALPHA,[Ch]:i.CONSTANT_COLOR,[Rh]:i.ONE_MINUS_CONSTANT_COLOR,[Ih]:i.CONSTANT_ALPHA,[Ph]:i.ONE_MINUS_CONSTANT_ALPHA};function Qe(k,ce,ve,_e,fe,se,Le,Ze,yt,rt){if(k===fi){x===!0&&(Q(i.BLEND),x=!1);return}if(x===!1&&(j(i.BLEND),x=!0),k!==ph){if(k!==p||rt!==_){if((m!==Si||v!==Si)&&(i.blendEquation(i.FUNC_ADD),m=Si,v=Si),rt)switch(k){case zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,w=null,b=null,S=null,A.set(0,0,0),C=0,p=k,_=rt}return}fe=fe||ce,se=se||ve,Le=Le||_e,(ce!==m||fe!==v)&&(i.blendEquationSeparate(Oe[ce],Oe[fe]),m=ce,v=fe),(ve!==y||_e!==w||se!==b||Le!==S)&&(i.blendFuncSeparate(z[ve],z[_e],z[se],z[Le]),y=ve,w=_e,b=se,S=Le),(Ze.equals(A)===!1||yt!==C)&&(i.blendColor(Ze.r,Ze.g,Ze.b,yt),A.copy(Ze),C=yt),p=k,_=!1}function Me(k,ce){k.side===ft?Q(i.CULL_FACE):j(i.CULL_FACE);let ve=k.side===Zt;ce&&(ve=!ve),Ne(ve),k.blending===zi&&k.transparent===!1?Qe(fi):Qe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let _e=k.stencilWrite;a.setTest(_e),_e&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),de(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function me(k){k!==fh?(j(i.CULL_FACE),k!==T&&(k===Ic?i.cullFace(i.BACK):k===dh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),T=k}function lt(k){k!==P&&(R&&i.lineWidth(k),P=k)}function de(k,ce,ve){k?(j(i.POLYGON_OFFSET_FILL),(L!==ce||D!==ve)&&(i.polygonOffset(ce,ve),L=ce,D=ve)):Q(i.POLYGON_OFFSET_FILL)}function Re(k){k?j(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function ot(k){k===void 0&&(k=i.TEXTURE0+F-1),V!==k&&(i.activeTexture(k),V=k)}function We(k,ce,ve){ve===void 0&&(V===null?ve=i.TEXTURE0+F-1:ve=V);let _e=Z[ve];_e===void 0&&(_e={type:void 0,texture:void 0},Z[ve]=_e),(_e.type!==k||_e.texture!==ce)&&(V!==ve&&(i.activeTexture(ve),V=ve),i.bindTexture(k,ce||Y[k]),_e.type=k,_e.texture=ce)}function N(){let k=Z[V];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function X(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function re(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(k){te.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),te.copy(k))}function Ve(k){xe.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),xe.copy(k))}function Ue(k,ce){let ve=l.get(ce);ve===void 0&&(ve=new WeakMap,l.set(ce,ve));let _e=ve.get(k);_e===void 0&&(_e=i.getUniformBlockIndex(ce,k.name),ve.set(k,_e))}function we(k,ce){let _e=l.get(ce).get(k);c.get(ce)!==_e&&(i.uniformBlockBinding(ce,_e,k.__bindingPointIndex),c.set(ce,_e))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},V=null,Z={},h={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,y=null,w=null,v=null,b=null,S=null,A=new Ie(0,0,0),C=0,_=!1,M=null,T=null,P=null,L=null,D=null,te.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:j,disable:Q,bindFramebuffer:he,drawBuffers:oe,useProgram:ne,setBlending:Qe,setMaterial:Me,setFlipSided:Ne,setCullFace:me,setLineWidth:lt,setPolygonOffset:de,setScissorTest:Re,activeTexture:ot,bindTexture:We,unbindTexture:N,compressedTexImage2D:E,compressedTexImage3D:X,texImage2D:Pe,texImage3D:le,updateUBOMapping:Ue,uniformBlockBinding:we,texStorage2D:ae,texStorage3D:Ee,texSubImage2D:q,texSubImage3D:re,compressedTexSubImage2D:ee,compressedTexSubImage3D:Fe,scissor:Se,viewport:Ve,reset:Xe}}function Tv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ye,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,E){return d?new OffscreenCanvas(N,E):Cr("canvas")}function x(N,E,X){let q=1,re=We(N);if((re.width>X||re.height>X)&&(q=X/Math.max(re.width,re.height)),q<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let ee=Math.floor(q*re.width),Fe=Math.floor(q*re.height);h===void 0&&(h=g(ee,Fe));let ae=E?g(ee,Fe):h;return ae.width=ee,ae.height=Fe,ae.getContext("2d").drawImage(N,0,0,ee,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ee+"x"+Fe+")."),ae}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),N;return N}function p(N){return N.generateMipmaps}function m(N){i.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(N,E,X,q,re=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ee=E;if(E===i.RED&&(X===i.FLOAT&&(ee=i.R32F),X===i.HALF_FLOAT&&(ee=i.R16F),X===i.UNSIGNED_BYTE&&(ee=i.R8)),E===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.R8UI),X===i.UNSIGNED_SHORT&&(ee=i.R16UI),X===i.UNSIGNED_INT&&(ee=i.R32UI),X===i.BYTE&&(ee=i.R8I),X===i.SHORT&&(ee=i.R16I),X===i.INT&&(ee=i.R32I)),E===i.RG&&(X===i.FLOAT&&(ee=i.RG32F),X===i.HALF_FLOAT&&(ee=i.RG16F),X===i.UNSIGNED_BYTE&&(ee=i.RG8)),E===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RG8UI),X===i.UNSIGNED_SHORT&&(ee=i.RG16UI),X===i.UNSIGNED_INT&&(ee=i.RG32UI),X===i.BYTE&&(ee=i.RG8I),X===i.SHORT&&(ee=i.RG16I),X===i.INT&&(ee=i.RG32I)),E===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),X===i.UNSIGNED_INT&&(ee=i.RGB32UI),X===i.BYTE&&(ee=i.RGB8I),X===i.SHORT&&(ee=i.RGB16I),X===i.INT&&(ee=i.RGB32I)),E===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),X===i.UNSIGNED_INT&&(ee=i.RGBA32UI),X===i.BYTE&&(ee=i.RGBA8I),X===i.SHORT&&(ee=i.RGBA16I),X===i.INT&&(ee=i.RGBA32I)),E===i.RGB&&(X===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),E===i.RGBA){let Fe=re?Ms:dt.getTransfer(q);X===i.FLOAT&&(ee=i.RGBA32F),X===i.HALF_FLOAT&&(ee=i.RGBA16F),X===i.UNSIGNED_BYTE&&(ee=Fe===Tt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(N,E){let X;return N?E===null||E===Ri||E===Xr?X=i.DEPTH24_STENCIL8:E===wn?X=i.DEPTH32F_STENCIL8:E===Hr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ri||E===Xr?X=i.DEPTH_COMPONENT24:E===wn?X=i.DEPTH_COMPONENT32F:E===Hr&&(X=i.DEPTH_COMPONENT16),X}function b(N,E){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==an&&N.minFilter!==Un?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function S(N){let E=N.target;E.removeEventListener("dispose",S),C(E),E.isVideoTexture&&u.delete(E)}function A(N){let E=N.target;E.removeEventListener("dispose",A),M(E)}function C(N){let E=n.get(N);if(E.__webglInit===void 0)return;let X=N.source,q=f.get(X);if(q){let re=q[E.__cacheKey];re.usedTimes--,re.usedTimes===0&&_(N),Object.keys(q).length===0&&f.delete(X)}n.remove(N)}function _(N){let E=n.get(N);i.deleteTexture(E.__webglTexture);let X=N.source,q=f.get(X);delete q[E.__cacheKey],o.memory.textures--}function M(N){let E=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(E.__webglFramebuffer[q]))for(let re=0;re<E.__webglFramebuffer[q].length;re++)i.deleteFramebuffer(E.__webglFramebuffer[q][re]);else i.deleteFramebuffer(E.__webglFramebuffer[q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[q])}else{if(Array.isArray(E.__webglFramebuffer))for(let q=0;q<E.__webglFramebuffer.length;q++)i.deleteFramebuffer(E.__webglFramebuffer[q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let q=0;q<E.__webglColorRenderbuffer.length;q++)E.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let X=N.textures;for(let q=0,re=X.length;q<re;q++){let ee=n.get(X[q]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),o.memory.textures--),n.remove(X[q])}n.remove(N)}let T=0;function P(){T=0}function L(){let N=T;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),T+=1,N}function D(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function F(N,E){let X=n.get(N);if(N.isVideoTexture&&Re(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let q=N.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(X,N,E);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+E)}function R(N,E){let X=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){Y(X,N,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+E)}function O(N,E){let X=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){Y(X,N,E);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+E)}function U(N,E){let X=n.get(N);if(N.version>0&&X.__version!==N.version){j(X,N,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+E)}let V={[Tr]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[na]:i.MIRRORED_REPEAT},Z={[an]:i.NEAREST,[Gh]:i.NEAREST_MIPMAP_NEAREST,[so]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[ei]:i.LINEAR_MIPMAP_LINEAR},ie={[qh]:i.NEVER,[jh]:i.ALWAYS,[Yh]:i.LESS,[Gc]:i.LEQUAL,[Zh]:i.EQUAL,[Kh]:i.GEQUAL,[Jh]:i.GREATER,[$h]:i.NOTEQUAL};function J(N,E){if(E.type===wn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Un||E.magFilter===za||E.magFilter===so||E.magFilter===ei||E.minFilter===Un||E.minFilter===za||E.minFilter===so||E.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,V[E.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,V[E.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,V[E.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Z[E.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Z[E.minFilter]),E.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,ie[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===an||E.minFilter!==so&&E.minFilter!==ei||E.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function te(N,E){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",S));let q=E.source,re=f.get(q);re===void 0&&(re={},f.set(q,re));let ee=D(E);if(ee!==N.__cacheKey){re[ee]===void 0&&(re[ee]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[ee].usedTimes++;let Fe=re[N.__cacheKey];Fe!==void 0&&(re[N.__cacheKey].usedTimes--,Fe.usedTimes===0&&_(E)),N.__cacheKey=ee,N.__webglTexture=re[ee].texture}return X}function xe(N,E,X){return Math.floor(Math.floor(N/X)/E)}function ue(N,E,X,q){let ee=N.updateRanges;if(ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,X,q,E.data);else{ee.sort((le,Se)=>le.start-Se.start);let Fe=0;for(let le=1;le<ee.length;le++){let Se=ee[Fe],Ve=ee[le],Ue=Se.start+Se.count,we=xe(Ve.start,E.width,4),Xe=xe(Se.start,E.width,4);Ve.start<=Ue+1&&we===Xe&&xe(Ve.start+Ve.count-1,E.width,4)===we?Se.count=Math.max(Se.count,Ve.start+Ve.count-Se.start):(++Fe,ee[Fe]=Ve)}ee.length=Fe+1;let ae=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let le=0,Se=ee.length;le<Se;le++){let Ve=ee[le],Ue=Math.floor(Ve.start/4),we=Math.ceil(Ve.count/4),Xe=Ue%E.width,k=Math.floor(Ue/E.width),ce=we,ve=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xe),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,Xe,k,ce,ve,X,q,E.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function Y(N,E,X){let q=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(q=i.TEXTURE_3D);let re=te(N,E),ee=E.source;t.bindTexture(q,N.__webglTexture,i.TEXTURE0+X);let Fe=n.get(ee);if(ee.version!==Fe.__version||re===!0){t.activeTexture(i.TEXTURE0+X);let ae=dt.getPrimaries(dt.workingColorSpace),Ee=E.colorSpace===mn?null:dt.getPrimaries(E.colorSpace),Pe=E.colorSpace===mn||ae===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let le=x(E.image,!1,r.maxTextureSize);le=ot(E,le);let Se=s.convert(E.format,E.colorSpace),Ve=s.convert(E.type),Ue=w(E.internalFormat,Se,Ve,E.colorSpace,E.isVideoTexture);J(q,E);let we,Xe=E.mipmaps,k=E.isVideoTexture!==!0,ce=Fe.__version===void 0||re===!0,ve=ee.dataReady,_e=b(E,le);if(E.isDepthTexture)Ue=v(E.format===qr,E.type),ce&&(k?t.texStorage2D(i.TEXTURE_2D,1,Ue,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Ue,le.width,le.height,0,Se,Ve,null));else if(E.isDataTexture)if(Xe.length>0){k&&ce&&t.texStorage2D(i.TEXTURE_2D,_e,Ue,Xe[0].width,Xe[0].height);for(let fe=0,se=Xe.length;fe<se;fe++)we=Xe[fe],k?ve&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,we.width,we.height,Se,Ve,we.data):t.texImage2D(i.TEXTURE_2D,fe,Ue,we.width,we.height,0,Se,Ve,we.data);E.generateMipmaps=!1}else k?(ce&&t.texStorage2D(i.TEXTURE_2D,_e,Ue,le.width,le.height),ve&&ue(E,le,Se,Ve)):t.texImage2D(i.TEXTURE_2D,0,Ue,le.width,le.height,0,Se,Ve,le.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ue,Xe[0].width,Xe[0].height,le.depth);for(let fe=0,se=Xe.length;fe<se;fe++)if(we=Xe[fe],E.format!==pn)if(Se!==null)if(k){if(ve)if(E.layerUpdates.size>0){let Le=$c(we.width,we.height,E.format,E.type);for(let Ze of E.layerUpdates){let yt=we.data.subarray(Ze*Le/we.data.BYTES_PER_ELEMENT,(Ze+1)*Le/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,Ze,we.width,we.height,1,Se,yt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,we.width,we.height,le.depth,Se,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,fe,Ue,we.width,we.height,le.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,fe,0,0,0,we.width,we.height,le.depth,Se,Ve,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,fe,Ue,we.width,we.height,le.depth,0,Se,Ve,we.data)}else{k&&ce&&t.texStorage2D(i.TEXTURE_2D,_e,Ue,Xe[0].width,Xe[0].height);for(let fe=0,se=Xe.length;fe<se;fe++)we=Xe[fe],E.format!==pn?Se!==null?k?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,fe,0,0,we.width,we.height,Se,we.data):t.compressedTexImage2D(i.TEXTURE_2D,fe,Ue,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ve&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,we.width,we.height,Se,Ve,we.data):t.texImage2D(i.TEXTURE_2D,fe,Ue,we.width,we.height,0,Se,Ve,we.data)}else if(E.isDataArrayTexture)if(k){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,Ue,le.width,le.height,le.depth),ve)if(E.layerUpdates.size>0){let fe=$c(le.width,le.height,E.format,E.type);for(let se of E.layerUpdates){let Le=le.data.subarray(se*fe/le.data.BYTES_PER_ELEMENT,(se+1)*fe/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,le.width,le.height,1,Se,Ve,Le)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Se,Ve,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ue,le.width,le.height,le.depth,0,Se,Ve,le.data);else if(E.isData3DTexture)k?(ce&&t.texStorage3D(i.TEXTURE_3D,_e,Ue,le.width,le.height,le.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Se,Ve,le.data)):t.texImage3D(i.TEXTURE_3D,0,Ue,le.width,le.height,le.depth,0,Se,Ve,le.data);else if(E.isFramebufferTexture){if(ce)if(k)t.texStorage2D(i.TEXTURE_2D,_e,Ue,le.width,le.height);else{let fe=le.width,se=le.height;for(let Le=0;Le<_e;Le++)t.texImage2D(i.TEXTURE_2D,Le,Ue,fe,se,0,Se,Ve,null),fe>>=1,se>>=1}}else if(Xe.length>0){if(k&&ce){let fe=We(Xe[0]);t.texStorage2D(i.TEXTURE_2D,_e,Ue,fe.width,fe.height)}for(let fe=0,se=Xe.length;fe<se;fe++)we=Xe[fe],k?ve&&t.texSubImage2D(i.TEXTURE_2D,fe,0,0,Se,Ve,we):t.texImage2D(i.TEXTURE_2D,fe,Ue,Se,Ve,we);E.generateMipmaps=!1}else if(k){if(ce){let fe=We(le);t.texStorage2D(i.TEXTURE_2D,_e,Ue,fe.width,fe.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Ve,le)}else t.texImage2D(i.TEXTURE_2D,0,Ue,Se,Ve,le);p(E)&&m(q),Fe.__version=ee.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function j(N,E,X){if(E.image.length!==6)return;let q=te(N,E),re=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+X);let ee=n.get(re);if(re.version!==ee.__version||q===!0){t.activeTexture(i.TEXTURE0+X);let Fe=dt.getPrimaries(dt.workingColorSpace),ae=E.colorSpace===mn?null:dt.getPrimaries(E.colorSpace),Ee=E.colorSpace===mn||Fe===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Pe=E.isCompressedTexture||E.image[0].isCompressedTexture,le=E.image[0]&&E.image[0].isDataTexture,Se=[];for(let se=0;se<6;se++)!Pe&&!le?Se[se]=x(E.image[se],!0,r.maxCubemapSize):Se[se]=le?E.image[se].image:E.image[se],Se[se]=ot(E,Se[se]);let Ve=Se[0],Ue=s.convert(E.format,E.colorSpace),we=s.convert(E.type),Xe=w(E.internalFormat,Ue,we,E.colorSpace),k=E.isVideoTexture!==!0,ce=ee.__version===void 0||q===!0,ve=re.dataReady,_e=b(E,Ve);J(i.TEXTURE_CUBE_MAP,E);let fe;if(Pe){k&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Xe,Ve.width,Ve.height);for(let se=0;se<6;se++){fe=Se[se].mipmaps;for(let Le=0;Le<fe.length;Le++){let Ze=fe[Le];E.format!==pn?Ue!==null?k?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,0,0,Ze.width,Ze.height,Ue,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,Xe,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,0,0,Ze.width,Ze.height,Ue,we,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,Xe,Ze.width,Ze.height,0,Ue,we,Ze.data)}}}else{if(fe=E.mipmaps,k&&ce){fe.length>0&&_e++;let se=We(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,_e,Xe,se.width,se.height)}for(let se=0;se<6;se++)if(le){k?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Se[se].width,Se[se].height,Ue,we,Se[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Xe,Se[se].width,Se[se].height,0,Ue,we,Se[se].data);for(let Le=0;Le<fe.length;Le++){let yt=fe[Le].image[se].image;k?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,0,0,yt.width,yt.height,Ue,we,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,Xe,yt.width,yt.height,0,Ue,we,yt.data)}}else{k?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ue,we,Se[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Xe,Ue,we,Se[se]);for(let Le=0;Le<fe.length;Le++){let Ze=fe[Le];k?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,0,0,Ue,we,Ze.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,Xe,Ue,we,Ze.image[se])}}}p(E)&&m(i.TEXTURE_CUBE_MAP),ee.__version=re.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Q(N,E,X,q,re,ee){let Fe=s.convert(X.format,X.colorSpace),ae=s.convert(X.type),Ee=w(X.internalFormat,Fe,ae,X.colorSpace),Pe=n.get(E),le=n.get(X);if(le.__renderTarget=E,!Pe.__hasExternalTextures){let Se=Math.max(1,E.width>>ee),Ve=Math.max(1,E.height>>ee);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ee,Ee,Se,Ve,E.depth,0,Fe,ae,null):t.texImage2D(re,ee,Ee,Se,Ve,0,Fe,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),de(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,re,le.__webglTexture,0,lt(E)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,re,le.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(N,E,X){if(i.bindRenderbuffer(i.RENDERBUFFER,N),E.depthBuffer){let q=E.depthTexture,re=q&&q.isDepthTexture?q.type:null,ee=v(E.stencilBuffer,re),Fe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=lt(E);de(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,ee,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,ee,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ee,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Fe,i.RENDERBUFFER,N)}else{let q=E.textures;for(let re=0;re<q.length;re++){let ee=q[re],Fe=s.convert(ee.format,ee.colorSpace),ae=s.convert(ee.type),Ee=w(ee.internalFormat,Fe,ae,ee.colorSpace),Pe=lt(E);X&&de(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Ee,E.width,E.height):de(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,Ee,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(N,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(E.depthTexture);q.__renderTarget=E,(!q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),F(E.depthTexture,0);let re=q.__webglTexture,ee=lt(E);if(E.depthTexture.format===Ar)de(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(E.depthTexture.format===qr)de(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ne(N){let E=n.get(N),X=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let q=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),q){let re=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,q.removeEventListener("dispose",re)};q.addEventListener("dispose",re),E.__depthDisposeCallback=re}E.__boundDepthTexture=q}if(N.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let q=N.texture.mipmaps;q&&q.length>0?oe(E.__webglFramebuffer[0],N):oe(E.__webglFramebuffer,N)}else if(X){E.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[q]),E.__webglDepthbuffer[q]===void 0)E.__webglDepthbuffer[q]=i.createRenderbuffer(),he(E.__webglDepthbuffer[q],N,!1);else{let re=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=E.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ee)}}else{let q=N.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),he(E.__webglDepthbuffer,N,!1);else{let re=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(N,E,X){let q=n.get(N);E!==void 0&&Q(q.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ne(N)}function z(N){let E=N.texture,X=n.get(N),q=n.get(E);N.addEventListener("dispose",A);let re=N.textures,ee=N.isWebGLCubeRenderTarget===!0,Fe=re.length>1;if(Fe||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=E.version,o.memory.textures++),ee){X.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[ae]=[];for(let Ee=0;Ee<E.mipmaps.length;Ee++)X.__webglFramebuffer[ae][Ee]=i.createFramebuffer()}else X.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let ae=0;ae<E.mipmaps.length;ae++)X.__webglFramebuffer[ae]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Fe)for(let ae=0,Ee=re.length;ae<Ee;ae++){let Pe=n.get(re[ae]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&de(N)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ae=0;ae<re.length;ae++){let Ee=re[ae];X.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ae]);let Pe=s.convert(Ee.format,Ee.colorSpace),le=s.convert(Ee.type),Se=w(Ee.internalFormat,Pe,le,Ee.colorSpace,N.isXRRenderTarget===!0),Ve=lt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Se,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,X.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),he(X.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),J(i.TEXTURE_CUBE_MAP,E);for(let ae=0;ae<6;ae++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)Q(X.__webglFramebuffer[ae][Ee],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Ee);else Q(X.__webglFramebuffer[ae],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);p(E)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let ae=0,Ee=re.length;ae<Ee;ae++){let Pe=re[ae],le=n.get(Pe),Se=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Se=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,le.__webglTexture),J(Se,Pe),Q(X.__webglFramebuffer,N,Pe,i.COLOR_ATTACHMENT0+ae,Se,0),p(Pe)&&m(Se)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ae=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,q.__webglTexture),J(ae,E),E.mipmaps&&E.mipmaps.length>0)for(let Ee=0;Ee<E.mipmaps.length;Ee++)Q(X.__webglFramebuffer[Ee],N,E,i.COLOR_ATTACHMENT0,ae,Ee);else Q(X.__webglFramebuffer,N,E,i.COLOR_ATTACHMENT0,ae,0);p(E)&&m(ae),t.unbindTexture()}N.depthBuffer&&ne(N)}function Qe(N){let E=N.textures;for(let X=0,q=E.length;X<q;X++){let re=E[X];if(p(re)){let ee=y(N),Fe=n.get(re).__webglTexture;t.bindTexture(ee,Fe),m(ee),t.unbindTexture()}}}let Me=[],Ne=[];function me(N){if(N.samples>0){if(de(N)===!1){let E=N.textures,X=N.width,q=N.height,re=i.COLOR_BUFFER_BIT,ee=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Fe=n.get(N),ae=E.length>1;if(ae)for(let Pe=0;Pe<E.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer);let Ee=N.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Pe=0;Pe<E.length;Pe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Pe]);let le=n.get(E[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,X,q,0,0,X,q,re,i.NEAREST),c===!0&&(Me.length=0,Ne.length=0,Me.push(i.COLOR_ATTACHMENT0+Pe),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Me.push(ee),Ne.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let Pe=0;Pe<E.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Fe.__webglColorRenderbuffer[Pe]);let le=n.get(E[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let E=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function lt(N){return Math.min(r.maxSamples,N.samples)}function de(N){let E=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Re(N){let E=o.render.frame;u.get(N)!==E&&(u.set(N,E),N.update())}function ot(N,E){let X=N.colorSpace,q=N.format,re=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==ki&&X!==mn&&(dt.getTransfer(X)===Tt?(q!==pn||re!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function We(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=F,this.setTexture2DArray=R,this.setTexture3D=O,this.setTextureCube=U,this.rebindTextures=Oe,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=de}function Av(i,e){function t(n,r=mn){let s,o=dt.getTransfer(r);if(n===kn)return i.UNSIGNED_BYTE;if(n===ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nc)return i.BYTE;if(n===Fc)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===Oa)return i.INT;if(n===Ri)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Wr)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===kc)return i.RGB;if(n===pn)return i.RGBA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===qr)return i.DEPTH_STENCIL;if(n===Ga)return i.RED;if(n===Ha)return i.RED_INTEGER;if(n===Vc)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===oo||n===ao||n===lo||n===co)if(o===Tt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===oo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ao)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===oo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ao)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===co)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===Za||n===Ja)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===qa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ka||n===ja)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===$a||n===Ka)return o===Tt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ja)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qa||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===ol||n===al||n===ll||n===cl||n===ul||n===hl||n===fl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Qa)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===el)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===il)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ll)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fl)return o===Tt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===pl||n===ml)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===dl)return o===Tt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ml)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===xl||n===vl||n===_l)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===gl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cv=`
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

}`,cu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qt({vertexShader:Ev,fragmentShader:Cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uu=class extends hi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new cu,m={},y=t.getContextAttributes(),w=null,v=null,b=[],S=[],A=new ye,C=null,_=new qt;_.viewport=new st;let M=new qt;M.viewport=new st;let T=[_,M],P=new Ea,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=b[Y];return j===void 0&&(j=new Lr,b[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=b[Y];return j===void 0&&(j=new Lr,b[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=b[Y];return j===void 0&&(j=new Lr,b[Y]=j),j.getHandSpace()};function F(Y){let j=S.indexOf(Y.inputSource);if(j===-1)return;let Q=b[j];Q!==void 0&&(Q.update(Y.inputSource,Y.frame,l||o),Q.dispatchEvent({type:Y.type,data:Y.inputSource}))}function R(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",R),r.removeEventListener("inputsourceschange",O);for(let Y=0;Y<b.length;Y++){let j=S[Y];j!==null&&(S[Y]=null,b[Y].disconnect(j))}L=null,D=null,p.reset();for(let Y in m)delete m[Y];e.setRenderTarget(w),d=null,f=null,h=null,r=null,v=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",R),r.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,he=null,oe=null;y.depth&&(oe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=y.stencil?qr:Ar,he=y.stencil?Xr:Ri);let ne={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ne),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Mn(f.textureWidth,f.textureHeight,{format:pn,type:kn,depthTexture:new Ns(f.textureWidth,f.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Q={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Q),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Mn(d.framebufferWidth,d.framebufferHeight,{format:pn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function O(Y){for(let j=0;j<Y.removed.length;j++){let Q=Y.removed[j],he=S.indexOf(Q);he>=0&&(S[he]=null,b[he].disconnect(Q))}for(let j=0;j<Y.added.length;j++){let Q=Y.added[j],he=S.indexOf(Q);if(he===-1){for(let ne=0;ne<b.length;ne++)if(ne>=S.length){S.push(Q),he=ne;break}else if(S[ne]===null){S[ne]=Q,he=ne;break}if(he===-1)break}let oe=b[he];oe&&oe.connect(Q)}}let U=new B,V=new B;function Z(Y,j,Q){U.setFromMatrixPosition(j.matrixWorld),V.setFromMatrixPosition(Q.matrixWorld);let he=U.distanceTo(V),oe=j.projectionMatrix.elements,ne=Q.projectionMatrix.elements,Oe=oe[14]/(oe[10]-1),z=oe[14]/(oe[10]+1),Qe=(oe[9]+1)/oe[5],Me=(oe[9]-1)/oe[5],Ne=(oe[8]-1)/oe[0],me=(ne[8]+1)/ne[0],lt=Oe*Ne,de=Oe*me,Re=he/(-Ne+me),ot=Re*-Ne;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ot),Y.translateZ(Re),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),oe[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let We=Oe+Re,N=z+Re,E=lt-ot,X=de+(he-ot),q=Qe*z/N*We,re=Me*z/N*We;Y.projectionMatrix.makePerspective(E,X,q,re,We,N),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ie(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let j=Y.near,Q=Y.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(Q=p.depthFar)),P.near=M.near=_.near=j,P.far=M.far=_.far=Q,(L!==P.near||D!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,D=P.far),P.layers.mask=Y.layers.mask|6,_.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;let he=Y.parent,oe=P.cameras;ie(P,he);for(let ne=0;ne<oe.length;ne++)ie(oe[ne],he);oe.length===2?Z(P,_,M):P.projectionMatrix.copy(_.projectionMatrix),J(Y,P,he)};function J(Y,j,Q){Q===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(Q.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Er*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(Y){return m[Y]};let te=null;function xe(Y,j){if(u=j.getViewerPose(l||o),g=j,u!==null){let Q=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let he=!1;Q.length!==P.cameras.length&&(P.cameras.length=0,he=!0);for(let z=0;z<Q.length;z++){let Qe=Q[z],Me=null;if(d!==null)Me=d.getViewport(Qe);else{let me=h.getViewSubImage(f,Qe);Me=me.viewport,z===0&&(e.setRenderTargetTextures(v,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(v))}let Ne=T[z];Ne===void 0&&(Ne=new qt,Ne.layers.enable(z),Ne.viewport=new st,T[z]=Ne),Ne.matrix.fromArray(Qe.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(Qe.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Me.x,Me.y,Me.width,Me.height),z===0&&(P.matrix.copy(Ne.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),he===!0&&P.cameras.push(Ne)}let oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let z=h.getDepthInformation(Q[0]);z&&z.isValid&&z.texture&&p.init(z,r.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let z=0;z<Q.length;z++){let Qe=Q[z].camera;if(Qe){let Me=m[Qe];Me||(Me=new Fs,m[Qe]=Me);let Ne=h.getCameraImage(Qe);Me.sourceTexture=Ne}}}}for(let Q=0;Q<b.length;Q++){let he=S[Q],oe=b[Q];he!==null&&oe!==void 0&&oe.update(he,j,l||o)}te&&te(Y,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let ue=new Df;ue.setAnimationLoop(xe),this.setAnimationLoop=function(Y){te=Y},this.dispose=function(){}}},Ji=new ln,Rv=new qe;function Iv(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,qc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,y,w,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),x(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,w):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Zt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Zt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=e.get(m),w=y.envMap,v=y.envMapRotation;w&&(p.envMap.value=w,Ji.copy(v),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),p.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(Ji)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=w*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Pv(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,w){let v=w.program;n.uniformBlockBinding(y,v)}function l(y,w){let v=r[y.id];v===void 0&&(g(y),v=u(y),r[y.id]=v,y.addEventListener("dispose",p));let b=w.program;n.updateUBOMapping(y,b);let S=e.render.frame;s[y.id]!==S&&(f(y),s[y.id]=S)}function u(y){let w=h();y.__bindingPointIndex=w;let v=i.createBuffer(),b=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let w=r[y.id],v=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,A=v.length;S<A;S++){let C=Array.isArray(v[S])?v[S]:[v[S]];for(let _=0,M=C.length;_<M;_++){let T=C[_];if(d(T,S,_,b)===!0){let P=T.__offset,L=Array.isArray(T.value)?T.value:[T.value],D=0;for(let F=0;F<L.length;F++){let R=L[F],O=x(R);typeof R=="number"||typeof R=="boolean"?(T.__data[0]=R,i.bufferSubData(i.UNIFORM_BUFFER,P+D,T.__data)):R.isMatrix3?(T.__data[0]=R.elements[0],T.__data[1]=R.elements[1],T.__data[2]=R.elements[2],T.__data[3]=0,T.__data[4]=R.elements[3],T.__data[5]=R.elements[4],T.__data[6]=R.elements[5],T.__data[7]=0,T.__data[8]=R.elements[6],T.__data[9]=R.elements[7],T.__data[10]=R.elements[8],T.__data[11]=0):(R.toArray(T.__data,D),D+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,w,v,b){let S=y.value,A=w+"_"+v;if(b[A]===void 0)return typeof S=="number"||typeof S=="boolean"?b[A]=S:b[A]=S.clone(),!0;{let C=b[A];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return b[A]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(y){let w=y.uniforms,v=0,b=16;for(let A=0,C=w.length;A<C;A++){let _=Array.isArray(w[A])?w[A]:[w[A]];for(let M=0,T=_.length;M<T;M++){let P=_[M],L=Array.isArray(P.value)?P.value:[P.value];for(let D=0,F=L.length;D<F;D++){let R=L[D],O=x(R),U=v%b,V=U%O.boundary,Z=U+V;v+=V,Z!==0&&b-Z<O.storage&&(v+=b-Z),P.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=O.storage}}}let S=v%b;return S>0&&(v+=b-S),y.__size=v,y.__cache={},this}function x(y){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function p(y){let w=y.target;w.removeEventListener("dispose",p);let v=o.indexOf(w.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function m(){for(let y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:m}}var Tl=class{constructor(e={}){let{canvas:t=Qh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,y=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=gt;let S=0,A=0,C=null,_=-1,M=null,T=new st,P=new st,L=null,D=new Ie(0),F=0,R=t.width,O=t.height,U=1,V=null,Z=null,ie=new st(0,0,R,O),J=new st(0,0,R,O),te=!1,xe=new Fr,ue=!1,Y=!1,j=new qe,Q=new B,he=new st,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function Oe(){return C===null?U:1}let z=n;function Qe(I,G){return t.getContext(I,G)}try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",fe,!1),z===null){let G="webgl2";if(z=Qe(G,I),z===null)throw Qe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Me,Ne,me,lt,de,Re,ot,We,N,E,X,q,re,ee,Fe,ae,Ee,Pe,le,Se,Ve,Ue,we,Xe;function k(){Me=new Jg(z),Me.init(),Ue=new Av(z,Me),Ne=new Gg(z,Me,e,Ue),me=new wv(z,Me),Ne.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),lt=new jg(z),de=new hv,Re=new Tv(z,Me,me,de,Ne,Ue,lt),ot=new Wg(v),We=new Zg(v),N=new rm(z),we=new kg(z,N),E=new $g(z,N,lt,we),X=new ex(z,E,N,lt),le=new Qg(z,Ne,Re),ae=new Hg(de),q=new uv(v,ot,We,Me,Ne,we,ae),re=new Iv(v,de),ee=new dv,Fe=new _v(Me),Pe=new Og(v,ot,We,me,X,d,c),Ee=new bv(v,X,Ne),Xe=new Pv(z,lt,Ne,me),Se=new Vg(z,Me,lt),Ve=new Kg(z,Me,lt),lt.programs=q.programs,v.capabilities=Ne,v.extensions=Me,v.properties=de,v.renderLists=ee,v.shadowMap=Ee,v.state=me,v.info=lt}k();let ce=new uu(v,z);this.xr=ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let I=Me.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Me.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(I){I!==void 0&&(U=I,this.setSize(R,O,!1))},this.getSize=function(I){return I.set(R,O)},this.setSize=function(I,G,$=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=I,O=G,t.width=Math.floor(I*U),t.height=Math.floor(G*U),$===!0&&(t.style.width=I+"px",t.style.height=G+"px"),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(R*U,O*U).floor()},this.setDrawingBufferSize=function(I,G,$){R=I,O=G,U=$,t.width=Math.floor(I*$),t.height=Math.floor(G*$),this.setViewport(0,0,I,G)},this.getCurrentViewport=function(I){return I.copy(T)},this.getViewport=function(I){return I.copy(ie)},this.setViewport=function(I,G,$,K){I.isVector4?ie.set(I.x,I.y,I.z,I.w):ie.set(I,G,$,K),me.viewport(T.copy(ie).multiplyScalar(U).round())},this.getScissor=function(I){return I.copy(J)},this.setScissor=function(I,G,$,K){I.isVector4?J.set(I.x,I.y,I.z,I.w):J.set(I,G,$,K),me.scissor(P.copy(J).multiplyScalar(U).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(I){me.setScissorTest(te=I)},this.setOpaqueSort=function(I){V=I},this.setTransparentSort=function(I){Z=I},this.getClearColor=function(I){return I.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(I=!0,G=!0,$=!0){let K=0;if(I){let W=!1;if(C!==null){let pe=C.texture.format;W=pe===Xa||pe===Wa||pe===Ha}if(W){let pe=C.texture.type,Te=pe===kn||pe===Ri||pe===Hr||pe===Xr||pe===ka||pe===Va,De=Pe.getClearColor(),Ce=Pe.getClearAlpha(),ze=De.r,He=De.g,ke=De.b;Te?(g[0]=ze,g[1]=He,g[2]=ke,g[3]=Ce,z.clearBufferuiv(z.COLOR,0,g)):(x[0]=ze,x[1]=He,x[2]=ke,x[3]=Ce,z.clearBufferiv(z.COLOR,0,x))}else K|=z.COLOR_BUFFER_BIT}G&&(K|=z.DEPTH_BUFFER_BIT),$&&(K|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Pe.dispose(),ee.dispose(),Fe.dispose(),de.dispose(),ot.dispose(),We.dispose(),X.dispose(),we.dispose(),Xe.dispose(),q.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",$t),ce.removeEventListener("sessionend",Lt),xn.stop()};function ve(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let I=lt.autoReset,G=Ee.enabled,$=Ee.autoUpdate,K=Ee.needsUpdate,W=Ee.type;k(),lt.autoReset=I,Ee.enabled=G,Ee.autoUpdate=$,Ee.needsUpdate=K,Ee.type=W}function fe(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function se(I){let G=I.target;G.removeEventListener("dispose",se),Le(G)}function Le(I){Ze(I),de.remove(I)}function Ze(I){let G=de.get(I).programs;G!==void 0&&(G.forEach(function($){q.releaseProgram($)}),I.isShaderMaterial&&q.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,$,K,W,pe){G===null&&(G=oe);let Te=W.isMesh&&W.matrixWorld.determinant()<0,De=_o(I,G,$,K,W);me.setMaterial(K,Te);let Ce=$.index,ze=1;if(K.wireframe===!0){if(Ce=E.getWireframeAttribute($),Ce===void 0)return;ze=2}let He=$.drawRange,ke=$.attributes.position,nt=He.start*ze,mt=(He.start+He.count)*ze;pe!==null&&(nt=Math.max(nt,pe.start*ze),mt=Math.min(mt,(pe.start+pe.count)*ze)),Ce!==null?(nt=Math.max(nt,0),mt=Math.min(mt,Ce.count)):ke!=null&&(nt=Math.max(nt,0),mt=Math.min(mt,ke.count));let Dt=mt-nt;if(Dt<0||Dt===1/0)return;we.setup(W,K,De,$,Ce);let Et,Mt=Se;if(Ce!==null&&(Et=N.get(Ce),Mt=Ve,Mt.setIndex(Et)),W.isMesh)K.wireframe===!0?(me.setLineWidth(K.wireframeLinewidth*Oe()),Mt.setMode(z.LINES)):Mt.setMode(z.TRIANGLES);else if(W.isLine){let Ge=K.linewidth;Ge===void 0&&(Ge=1),me.setLineWidth(Ge*Oe()),W.isLineSegments?Mt.setMode(z.LINES):W.isLineLoop?Mt.setMode(z.LINE_LOOP):Mt.setMode(z.LINE_STRIP)}else W.isPoints?Mt.setMode(z.POINTS):W.isSprite&&Mt.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Rr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Mt.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Me.get("WEBGL_multi_draw"))Mt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ge=W._multiDrawStarts,Rt=W._multiDrawCounts,ct=W._multiDrawCount,Xt=Ce?N.get(Ce).bytesPerElement:1,Yn=de.get(K).currentProgram.getUniforms();for(let H=0;H<ct;H++)Yn.setValue(z,"_gl_DrawID",H),Mt.render(Ge[H]/Xt,Rt[H])}else if(W.isInstancedMesh)Mt.renderInstances(nt,Dt,W.count);else if($.isInstancedBufferGeometry){let Ge=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Rt=Math.min($.instanceCount,Ge);Mt.renderInstances(nt,Dt,Rt)}else Mt.render(nt,Dt)};function yt(I,G,$){I.transparent===!0&&I.side===ft&&I.forceSinglePass===!1?(I.side=Zt,I.needsUpdate=!0,Li(I,G,$),I.side=ui,I.needsUpdate=!0,Li(I,G,$),I.side=ft):Li(I,G,$)}this.compile=function(I,G,$=null){$===null&&($=I),m=Fe.get($),m.init(G),w.push(m),$.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),I!==$&&I.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights();let K=new Set;return I.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pe=W.material;if(pe)if(Array.isArray(pe))for(let Te=0;Te<pe.length;Te++){let De=pe[Te];yt(De,$,W),K.add(De)}else yt(pe,$,W),K.add(pe)}),m=w.pop(),K},this.compileAsync=function(I,G,$=null){let K=this.compile(I,G,$);return new Promise(W=>{function pe(){if(K.forEach(function(Te){de.get(Te).currentProgram.isReady()&&K.delete(Te)}),K.size===0){W(I);return}setTimeout(pe,10)}Me.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let rt=null;function je(I){rt&&rt(I)}function $t(){xn.stop()}function Lt(){xn.start()}let xn=new Df;xn.setAnimationLoop(je),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(I){rt=I,ce.setAnimationLoop(I),I===null?xn.stop():xn.start()},ce.addEventListener("sessionstart",$t),ce.addEventListener("sessionend",Lt),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(G),G=ce.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,G,C),m=Fe.get(I,w.length),m.init(G),w.push(m),j.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),xe.setFromProjectionMatrix(j,Ln,G.reversedDepth),Y=this.localClippingEnabled,ue=ae.init(this.clippingPlanes,Y),p=ee.get(I,y.length),p.init(),y.push(p),ce.enabled===!0&&ce.isPresenting===!0){let pe=v.xr.getDepthSensingMesh();pe!==null&&Qi(pe,G,-1/0,v.sortObjects)}Qi(I,G,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(V,Z),ne=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ne&&Pe.addToRenderList(p,I),this.info.render.frame++,ue===!0&&ae.beginShadows();let $=m.state.shadowsArray;Ee.render($,I,G),ue===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=p.opaque,W=p.transmissive;if(m.setupLights(),G.isArrayCamera){let pe=G.cameras;if(W.length>0)for(let Te=0,De=pe.length;Te<De;Te++){let Ce=pe[Te];Xn(K,W,I,Ce)}ne&&Pe.render(I);for(let Te=0,De=pe.length;Te<De;Te++){let Ce=pe[Te];er(p,I,Ce,Ce.viewport)}}else W.length>0&&Xn(K,W,I,G),ne&&Pe.render(I),er(p,I,G);C!==null&&A===0&&(Re.updateMultisampleRenderTarget(C),Re.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(v,I,G),we.resetDefaultState(),_=-1,M=null,w.pop(),w.length>0?(m=w[w.length-1],ue===!0&&ae.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Qi(I,G,$,K){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)$=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||xe.intersectsSprite(I)){K&&he.setFromMatrixPosition(I.matrixWorld).applyMatrix4(j);let Te=X.update(I),De=I.material;De.visible&&p.push(I,Te,De,$,he.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||xe.intersectsObject(I))){let Te=X.update(I),De=I.material;if(K&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),he.copy(I.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),he.copy(Te.boundingSphere.center)),he.applyMatrix4(I.matrixWorld).applyMatrix4(j)),Array.isArray(De)){let Ce=Te.groups;for(let ze=0,He=Ce.length;ze<He;ze++){let ke=Ce[ze],nt=De[ke.materialIndex];nt&&nt.visible&&p.push(I,Te,nt,$,he.z,ke)}}else De.visible&&p.push(I,Te,De,$,he.z,null)}}let pe=I.children;for(let Te=0,De=pe.length;Te<De;Te++)Qi(pe[Te],G,$,K)}function er(I,G,$,K){let W=I.opaque,pe=I.transmissive,Te=I.transparent;m.setupLightsView($),ue===!0&&ae.setGlobalState(v.clippingPlanes,$),K&&me.viewport(T.copy(K)),W.length>0&&qn(W,G,$),pe.length>0&&qn(pe,G,$),Te.length>0&&qn(Te,G,$),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Xn(I,G,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[K.id]===void 0&&(m.state.transmissionRenderTarget[K.id]=new Mn(1,1,{generateMipmaps:!0,type:Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float")?Wr:kn,minFilter:ei,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let pe=m.state.transmissionRenderTarget[K.id],Te=K.viewport||T;pe.setSize(Te.z*v.transmissionResolutionScale,Te.w*v.transmissionResolutionScale);let De=v.getRenderTarget(),Ce=v.getActiveCubeFace(),ze=v.getActiveMipmapLevel();v.setRenderTarget(pe),v.getClearColor(D),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),ne&&Pe.render($);let He=v.toneMapping;v.toneMapping=di;let ke=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),m.setupLightsView(K),ue===!0&&ae.setGlobalState(v.clippingPlanes,K),qn(I,$,K),Re.updateMultisampleRenderTarget(pe),Re.updateRenderTargetMipmap(pe),Me.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let mt=0,Dt=G.length;mt<Dt;mt++){let Et=G[mt],Mt=Et.object,Ge=Et.geometry,Rt=Et.material,ct=Et.group;if(Rt.side===ft&&Mt.layers.test(K.layers)){let Xt=Rt.side;Rt.side=Zt,Rt.needsUpdate=!0,vn(Mt,$,K,Ge,Rt,ct),Rt.side=Xt,Rt.needsUpdate=!0,nt=!0}}nt===!0&&(Re.updateMultisampleRenderTarget(pe),Re.updateRenderTargetMipmap(pe))}v.setRenderTarget(De,Ce,ze),v.setClearColor(D,F),ke!==void 0&&(K.viewport=ke),v.toneMapping=He}function qn(I,G,$){let K=G.isScene===!0?G.overrideMaterial:null;for(let W=0,pe=I.length;W<pe;W++){let Te=I[W],De=Te.object,Ce=Te.geometry,ze=Te.group,He=Te.material;He.allowOverride===!0&&K!==null&&(He=K),De.layers.test($.layers)&&vn(De,G,$,Ce,He,ze)}}function vn(I,G,$,K,W,pe){I.onBeforeRender(v,G,$,K,W,pe),I.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),W.onBeforeRender(v,G,$,K,I,pe),W.transparent===!0&&W.side===ft&&W.forceSinglePass===!1?(W.side=Zt,W.needsUpdate=!0,v.renderBufferDirect($,G,K,W,I,pe),W.side=ui,W.needsUpdate=!0,v.renderBufferDirect($,G,K,W,I,pe),W.side=ft):v.renderBufferDirect($,G,K,W,I,pe),I.onAfterRender(v,G,$,K,W,pe)}function Li(I,G,$){G.isScene!==!0&&(G=oe);let K=de.get(I),W=m.state.lights,pe=m.state.shadowsArray,Te=W.state.version,De=q.getParameters(I,W.state,pe,G,$),Ce=q.getProgramCacheKey(De),ze=K.programs;K.environment=I.isMeshStandardMaterial?G.environment:null,K.fog=G.fog,K.envMap=(I.isMeshStandardMaterial?We:ot).get(I.envMap||K.environment),K.envMapRotation=K.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,ze===void 0&&(I.addEventListener("dispose",se),ze=new Map,K.programs=ze);let He=ze.get(Ce);if(He!==void 0){if(K.currentProgram===He&&K.lightsStateVersion===Te)return tr(I,De),He}else De.uniforms=q.getUniforms(I),I.onBeforeCompile(De,v),He=q.acquireProgram(De,Ce),ze.set(Ce,He),K.uniforms=De.uniforms;let ke=K.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ke.clippingPlanes=ae.uniform),tr(I,De),K.needsLights=ns(I),K.lightsStateVersion=Te,K.needsLights&&(ke.ambientLightColor.value=W.state.ambient,ke.lightProbe.value=W.state.probe,ke.directionalLights.value=W.state.directional,ke.directionalLightShadows.value=W.state.directionalShadow,ke.spotLights.value=W.state.spot,ke.spotLightShadows.value=W.state.spotShadow,ke.rectAreaLights.value=W.state.rectArea,ke.ltc_1.value=W.state.rectAreaLTC1,ke.ltc_2.value=W.state.rectAreaLTC2,ke.pointLights.value=W.state.point,ke.pointLightShadows.value=W.state.pointShadow,ke.hemisphereLights.value=W.state.hemi,ke.directionalShadowMap.value=W.state.directionalShadowMap,ke.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ke.spotShadowMap.value=W.state.spotShadowMap,ke.spotLightMatrix.value=W.state.spotLightMatrix,ke.spotLightMap.value=W.state.spotLightMap,ke.pointShadowMap.value=W.state.pointShadowMap,ke.pointShadowMatrix.value=W.state.pointShadowMatrix),K.currentProgram=He,K.uniformsList=null,He}function ts(I){if(I.uniformsList===null){let G=I.currentProgram.getUniforms();I.uniformsList=Jr.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function tr(I,G){let $=de.get(I);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function _o(I,G,$,K,W){G.isScene!==!0&&(G=oe),Re.resetTextureUnits();let pe=G.fog,Te=K.isMeshStandardMaterial?G.environment:null,De=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ki,Ce=(K.isMeshStandardMaterial?We:ot).get(K.envMap||Te),ze=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,He=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ke=!!$.morphAttributes.position,nt=!!$.morphAttributes.normal,mt=!!$.morphAttributes.color,Dt=di;K.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Dt=v.toneMapping);let Et=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Mt=Et!==void 0?Et.length:0,Ge=de.get(K),Rt=m.state.lights;if(ue===!0&&(Y===!0||I!==M)){let St=I===M&&K.id===_;ae.setState(K,I,St)}let ct=!1;K.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Rt.state.version||Ge.outputColorSpace!==De||W.isBatchedMesh&&Ge.batching===!1||!W.isBatchedMesh&&Ge.batching===!0||W.isBatchedMesh&&Ge.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ge.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ge.instancing===!1||!W.isInstancedMesh&&Ge.instancing===!0||W.isSkinnedMesh&&Ge.skinning===!1||!W.isSkinnedMesh&&Ge.skinning===!0||W.isInstancedMesh&&Ge.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ge.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ge.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ge.instancingMorph===!1&&W.morphTexture!==null||Ge.envMap!==Ce||K.fog===!0&&Ge.fog!==pe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ae.numPlanes||Ge.numIntersection!==ae.numIntersection)||Ge.vertexAlphas!==ze||Ge.vertexTangents!==He||Ge.morphTargets!==ke||Ge.morphNormals!==nt||Ge.morphColors!==mt||Ge.toneMapping!==Dt||Ge.morphTargetsCount!==Mt)&&(ct=!0):(ct=!0,Ge.__version=K.version);let Xt=Ge.currentProgram;ct===!0&&(Xt=Li(K,G,W));let Yn=!1,H=!1,ge=!1,Be=Xt.getUniforms(),$e=Ge.uniforms;if(me.useProgram(Xt.program)&&(Yn=!0,H=!0,ge=!0),K.id!==_&&(_=K.id,H=!0),Yn||M!==I){me.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Be.setValue(z,"projectionMatrix",I.projectionMatrix),Be.setValue(z,"viewMatrix",I.matrixWorldInverse);let ut=Be.map.cameraPosition;ut!==void 0&&ut.setValue(z,Q.setFromMatrixPosition(I.matrixWorld)),Ne.logarithmicDepthBuffer&&Be.setValue(z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Be.setValue(z,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,H=!0,ge=!0)}if(W.isSkinnedMesh){Be.setOptional(z,W,"bindMatrix"),Be.setOptional(z,W,"bindMatrixInverse");let St=W.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),Be.setValue(z,"boneTexture",St.boneTexture,Re))}W.isBatchedMesh&&(Be.setOptional(z,W,"batchingTexture"),Be.setValue(z,"batchingTexture",W._matricesTexture,Re),Be.setOptional(z,W,"batchingIdTexture"),Be.setValue(z,"batchingIdTexture",W._indirectTexture,Re),Be.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&Be.setValue(z,"batchingColorTexture",W._colorsTexture,Re));let et=$.morphAttributes;if((et.position!==void 0||et.normal!==void 0||et.color!==void 0)&&le.update(W,$,Xt),(H||Ge.receiveShadow!==W.receiveShadow)&&(Ge.receiveShadow=W.receiveShadow,Be.setValue(z,"receiveShadow",W.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&($e.envMap.value=Ce,$e.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&G.environment!==null&&($e.envMapIntensity.value=G.environmentIntensity),H&&(Be.setValue(z,"toneMappingExposure",v.toneMappingExposure),Ge.needsLights&&Ol($e,ge),pe&&K.fog===!0&&re.refreshFogUniforms($e,pe),re.refreshMaterialUniforms($e,K,U,O,m.state.transmissionRenderTarget[I.id]),Jr.upload(z,ts(Ge),$e,Re)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Jr.upload(z,ts(Ge),$e,Re),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Be.setValue(z,"center",W.center),Be.setValue(z,"modelViewMatrix",W.modelViewMatrix),Be.setValue(z,"normalMatrix",W.normalMatrix),Be.setValue(z,"modelMatrix",W.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let St=K.uniformsGroups;for(let ut=0,Zn=St.length;ut<Zn;ut++){let nn=St[ut];Xe.update(nn,Xt),Xe.bind(nn,Xt)}}return Xt}function Ol(I,G){I.ambientLightColor.needsUpdate=G,I.lightProbe.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function ns(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,G,$){let K=de.get(I);K.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),de.get(I.texture).__webglTexture=G,de.get(I.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:$,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,G){let $=de.get(I);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0};let is=z.createFramebuffer();this.setRenderTarget=function(I,G=0,$=0){C=I,S=G,A=$;let K=!0,W=null,pe=!1,Te=!1;if(I){let Ce=de.get(I);if(Ce.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(z.FRAMEBUFFER,null),K=!1;else if(Ce.__webglFramebuffer===void 0)Re.setupRenderTarget(I);else if(Ce.__hasExternalTextures)Re.rebindTextures(I,de.get(I.texture).__webglTexture,de.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let ke=I.depthTexture;if(Ce.__boundDepthTexture!==ke){if(ke!==null&&de.has(ke)&&(I.width!==ke.image.width||I.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(I)}}let ze=I.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Te=!0);let He=de.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(He[G])?W=He[G][$]:W=He[G],pe=!0):I.samples>0&&Re.useMultisampledRTT(I)===!1?W=de.get(I).__webglMultisampledFramebuffer:Array.isArray(He)?W=He[$]:W=He,T.copy(I.viewport),P.copy(I.scissor),L=I.scissorTest}else T.copy(ie).multiplyScalar(U).floor(),P.copy(J).multiplyScalar(U).floor(),L=te;if($!==0&&(W=is),me.bindFramebuffer(z.FRAMEBUFFER,W)&&K&&me.drawBuffers(I,W),me.viewport(T),me.scissor(P),me.setScissorTest(L),pe){let Ce=de.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ce.__webglTexture,$)}else if(Te){let Ce=G;for(let ze=0;ze<I.textures.length;ze++){let He=de.get(I.textures[ze]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+ze,He.__webglTexture,$,Ce)}}else if(I!==null&&$!==0){let Ce=de.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ce.__webglTexture,$)}_=-1},this.readRenderTargetPixels=function(I,G,$,K,W,pe,Te,De=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=de.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce){me.bindFramebuffer(z.FRAMEBUFFER,Ce);try{let ze=I.textures[De],He=ze.format,ke=ze.type;if(!Ne.textureFormatReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-K&&$>=0&&$<=I.height-W&&(I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels(G,$,K,W,Ue.convert(He),Ue.convert(ke),pe))}finally{let ze=C!==null?de.get(C).__webglFramebuffer:null;me.bindFramebuffer(z.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(I,G,$,K,W,pe,Te,De=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=de.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Te!==void 0&&(Ce=Ce[Te]),Ce)if(G>=0&&G<=I.width-K&&$>=0&&$<=I.height-W){me.bindFramebuffer(z.FRAMEBUFFER,Ce);let ze=I.textures[De],He=ze.format,ke=ze.type;if(!Ne.textureFormatReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,nt),z.bufferData(z.PIXEL_PACK_BUFFER,pe.byteLength,z.STREAM_READ),I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De),z.readPixels(G,$,K,W,Ue.convert(He),Ue.convert(ke),0);let mt=C!==null?de.get(C).__webglFramebuffer:null;me.bindFramebuffer(z.FRAMEBUFFER,mt);let Dt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ef(z,Dt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,nt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pe),z.deleteBuffer(nt),z.deleteSync(Dt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,G=null,$=0){let K=Math.pow(2,-$),W=Math.floor(I.image.width*K),pe=Math.floor(I.image.height*K),Te=G!==null?G.x:0,De=G!==null?G.y:0;Re.setTexture2D(I,0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Te,De,W,pe),me.unbindTexture()};let kl=z.createFramebuffer(),nr=z.createFramebuffer();this.copyTextureToTexture=function(I,G,$=null,K=null,W=0,pe=null){pe===null&&(W!==0?(Rr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=W,W=0):pe=0);let Te,De,Ce,ze,He,ke,nt,mt,Dt,Et=I.isCompressedTexture?I.mipmaps[pe]:I.image;if($!==null)Te=$.max.x-$.min.x,De=$.max.y-$.min.y,Ce=$.isBox3?$.max.z-$.min.z:1,ze=$.min.x,He=$.min.y,ke=$.isBox3?$.min.z:0;else{let et=Math.pow(2,-W);Te=Math.floor(Et.width*et),De=Math.floor(Et.height*et),I.isDataArrayTexture?Ce=Et.depth:I.isData3DTexture?Ce=Math.floor(Et.depth*et):Ce=1,ze=0,He=0,ke=0}K!==null?(nt=K.x,mt=K.y,Dt=K.z):(nt=0,mt=0,Dt=0);let Mt=Ue.convert(G.format),Ge=Ue.convert(G.type),Rt;G.isData3DTexture?(Re.setTexture3D(G,0),Rt=z.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Re.setTexture2DArray(G,0),Rt=z.TEXTURE_2D_ARRAY):(Re.setTexture2D(G,0),Rt=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);let ct=z.getParameter(z.UNPACK_ROW_LENGTH),Xt=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Yn=z.getParameter(z.UNPACK_SKIP_PIXELS),H=z.getParameter(z.UNPACK_SKIP_ROWS),ge=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Et.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Et.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ze),z.pixelStorei(z.UNPACK_SKIP_ROWS,He),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ke);let Be=I.isDataArrayTexture||I.isData3DTexture,$e=G.isDataArrayTexture||G.isData3DTexture;if(I.isDepthTexture){let et=de.get(I),St=de.get(G),ut=de.get(et.__renderTarget),Zn=de.get(St.__renderTarget);me.bindFramebuffer(z.READ_FRAMEBUFFER,ut.__webglFramebuffer),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let nn=0;nn<Ce;nn++)Be&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.get(I).__webglTexture,W,ke+nn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,de.get(G).__webglTexture,pe,Dt+nn)),z.blitFramebuffer(ze,He,Te,De,nt,mt,Te,De,z.DEPTH_BUFFER_BIT,z.NEAREST);me.bindFramebuffer(z.READ_FRAMEBUFFER,null),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||I.isRenderTargetTexture||de.has(I)){let et=de.get(I),St=de.get(G);me.bindFramebuffer(z.READ_FRAMEBUFFER,kl),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,nr);for(let ut=0;ut<Ce;ut++)Be?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,et.__webglTexture,W,ke+ut):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,et.__webglTexture,W),$e?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.__webglTexture,pe,Dt+ut):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,pe),W!==0?z.blitFramebuffer(ze,He,Te,De,nt,mt,Te,De,z.COLOR_BUFFER_BIT,z.NEAREST):$e?z.copyTexSubImage3D(Rt,pe,nt,mt,Dt+ut,ze,He,Te,De):z.copyTexSubImage2D(Rt,pe,nt,mt,ze,He,Te,De);me.bindFramebuffer(z.READ_FRAMEBUFFER,null),me.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else $e?I.isDataTexture||I.isData3DTexture?z.texSubImage3D(Rt,pe,nt,mt,Dt,Te,De,Ce,Mt,Ge,Et.data):G.isCompressedArrayTexture?z.compressedTexSubImage3D(Rt,pe,nt,mt,Dt,Te,De,Ce,Mt,Et.data):z.texSubImage3D(Rt,pe,nt,mt,Dt,Te,De,Ce,Mt,Ge,Et):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,pe,nt,mt,Te,De,Mt,Ge,Et.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,pe,nt,mt,Et.width,Et.height,Mt,Et.data):z.texSubImage2D(z.TEXTURE_2D,pe,nt,mt,Te,De,Mt,Ge,Et);z.pixelStorei(z.UNPACK_ROW_LENGTH,ct),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Xt),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Yn),z.pixelStorei(z.UNPACK_SKIP_ROWS,H),z.pixelStorei(z.UNPACK_SKIP_IMAGES,ge),pe===0&&G.generateMipmaps&&z.generateMipmap(Rt),me.unbindTexture()},this.initRenderTarget=function(I){de.get(I).__webglFramebuffer===void 0&&Re.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Re.setTextureCube(I,0):I.isData3DTexture?Re.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Re.setTexture2DArray(I,0):Re.setTexture2D(I,0),me.unbindTexture()},this.resetState=function(){S=0,A=0,C=null,me.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var Lv=`
  vec3 surf=abs(cross(dFdx(vLocal),dFdy(vLocal)));
  vec2 metres=surf.y>max(surf.x,surf.z)?vec2(vLocal.x,vLocal.z):vec2(surf.x>surf.z?vLocal.z:vLocal.x,-vLocal.y);
  vec2 stoneUv=metres/uSize;
  vec3 albedo=texture2D(map,stoneUv).rgb;
  diffuseColor.rgb*=albedo;
`,Dv=`
  vec3 relief=texture2D(uDetail,stoneUv).rgb;
  vec3 dp1=dFdx(-vViewPosition),dp2=dFdy(-vViewPosition);
  vec2 uv1=dFdx(stoneUv),uv2=dFdy(stoneUv);
  vec3 U=cross(dp2,normal),V=cross(normal,dp1);
  vec3 along=U*uv1.x+V*uv2.x,across=U*uv1.y+V*uv2.y;
  float scale=inversesqrt(max(1.e-15,max(dot(along,along),dot(across,across))));
  vec2 slope=(relief.rg-.5)*1.97;
  normal=normalize(normal+scale*(slope.x*along+slope.y*across)*faceDirection);
  diffuseColor.rgb*=mix(.53,1.12,relief.b);
`,Uv=`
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
`,Nv=`
  float stoneAge=.47*patina(metres*.49)+.28*patina(metres*.12)+.25*patina(metres*3.1);
  diffuseColor.rgb*=mix(vec3(.55,.53,.52),vec3(1.43,1.41,1.49),stoneAge);
  float moisture=1.-smoothstep(.0,1.34,vLocal.y+stoneAge*.68);
  diffuseColor.rgb*=1.-moisture*.44;
  diffuseColor.rgb*=mix(vec3(.79,.88,1.11),vec3(1.07,1.02,.92),smoothstep(.19,.87,vColor.r));
`,Fv=`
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
`,Bv=`
  vec2 floorUv=clamp((vLocal.xz-uExtent.xy)/uExtent.zw,0.,1.);
  vec3 shadowMapValue=texture2D(uGround,floorUv).rgb;
  float aoGround=clamp(shadowMapValue.g,.12,1.);
  diffuseColor.rgb*=mix(vec3(.036,.073,.102),vec3(1.05),aoGround*aoGround);
`,zv=`
  float gloss=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.);
  vec3 polish=vec3(.094,.133,.16)*(.36+.34*wear+.34*tileID);
  outgoingLight+=aoGround*(caustic*(.27+.54*diffuseColor.rgb)+polish*gloss*(1.-line));
`,Ov=`
  float brush=patina(vLocal.xz*.32);
  float wet=smoothstep(.37,.84,.79*brush+.21*patina(vLocal.xz*1.41));
  diffuseColor.rgb*=1.08-.31*wet;
`,kv=`
  float shine=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.8);
  vec3 reflected=mix(vec3(.16,.233,.325),vec3(.048,.068,.142),uMode);
  float pools=shadowMapValue.b;
  outgoingLight+=aoGround*shine*(.04+wet*.91)*reflected;
  outgoingLight+=uMode*aoGround*pools*vec3(1.,.51,.155)*(.025+diffuseColor.rgb*1.49+shine*(.035+wet*.22));
`,Vv=`
  float depth=min(abs(vLocal.x+65.),abs(vLocal.z-20.));
  float landmark=(1.-smoothstep(25.,31.,abs(vLocal.z)))*(1.-smoothstep(57.,78.,abs(vLocal.x)));
  float column=mix(vLocal.x,vLocal.z,step(abs(vLocal.x+65.),abs(vLocal.z-19.)));
  float spread=max(.71,.8+.084*vLocal.y);
  float dist=abs(mod(column+5.23,9.95)-4.975)/spread;
  float pool=exp(-dist*dist*.49)*smoothstep(-2.,4.,vLocal.y);
  float taper=exp(-max(.0,vLocal.y-11.)*.035);
  float wash=(.25+1.12*pool)*taper*(.5+.5*landmark);
  outgoingLight+=diffuseColor.rgb*uMode*vec3(1.98,1.08,.38)*wash*(.69+.31*stoneAge);
`,Gv=`
  float lift=.5+.5*smoothstep(1.,23.,vLocal.y);
  float stripe=sin(.59*(vLocal.x+.55*vLocal.y)+1.2);
  float bright=pow(abs(stripe),3.)*lift;
  float shade=smoothstep(0.,6.,vLocal.y);
  outgoingLight*=mix(vec3(.63,.78,1.05),vec3(1.02,1.02,1.10),shade);
  outgoingLight+=diffuseColor.rgb*(vec3(.19,.217,.34)*bright+vec3(.098,.082,.062)*lift);
`,Hv=`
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
`,Wv=`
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
`,Xv=`
  float warp=sin(vLocal.x*446.)*sin(vLocal.z*411.);
  float visible=1.-smoothstep(1.5,4.,length(cameraPosition-vLocal));
  float fibres=sin((vLocal.x+vLocal.z)*81.);
  diffuseColor.rgb*=.95+visible*(.19*warp+.08*fibres);
`,qv=`
  vec2 grainUv=metres*vec2(1.1,13.);
  float woodgrain=patina(grainUv+patina(metres*2.7)*1.5);
  diffuseColor.rgb*=.76+.74*woodgrain;
  diffuseColor.rgb+=vec3(.019,.007,.002)*woodgrain;
`;function zf(i,e,t,n,r,s,o,a){let c=a==="street"||a==="aisle";a&&(i.customProgramCacheKey=()=>a+Number(r.interior)+ +!!n,i.onBeforeCompile=l=>{l.vertexShader=`varying vec3 vLocal;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vLocal=position;`),l.fragmentShader=Uv+l.fragmentShader,Object.assign(l.uniforms,{uSize:{value:o},uMode:t});let u=o?Lv:"",h="";a==="lancet"?(u="#include <map_fragment>",h=Hv):a==="glass"?(l.vertexShader=`varying vec2 vGameUv;
`+l.vertexShader.replace("vLocal=position;","vLocal=position;vGameUv=uv;"),l.fragmentShader=`varying vec2 vGameUv;
`+l.fragmentShader,h=Wv):a==="seat"?u=Xv:a==="timber"?u+=qv:a==="jaumont"?(u+=Nv,h=r.interior?Gv:Vv):c?(l.uniforms.uExtent={value:r.extent},l.uniforms.uGround={value:r.floor},l.fragmentShader=`uniform sampler2D uGround;uniform vec4 uExtent;
`+l.fragmentShader,u+=Bv,a==="aisle"?(l.uniforms.uPrism={value:r.prism},l.fragmentShader=`uniform sampler2D uPrism;
`+l.fragmentShader,u+=Fv,h=zv):(u+=Ov,h=kv),s.apply(l)):a.startsWith("flag")&&(l.vertexShader=`varying vec2 vGameUv;
`+l.vertexShader.replace("vLocal=position;","vLocal=position;vGameUv=uv;"),l.fragmentShader=`varying vec2 vGameUv;
`+l.fragmentShader,u=e==="FlagTex_France"?"diffuseColor.rgb*=vGameUv.x<.333?vec3(.022,.095,.35):vGameUv.x>.666?vec3(.73,.03,.068):vec3(1.);":"diffuseColor.rgb*=vGameUv.x<.5?vec3(.985):vec3(.018);"),l.fragmentShader=l.fragmentShader.replace("#include <map_fragment>",u).replace("#include <opaque_fragment>",h+`
#include <opaque_fragment>`),n&&(l.uniforms.uDetail={value:n},l.fragmentShader=`uniform sampler2D uDetail;
`+l.fragmentShader.replace("#include <normal_fragment_maps>",Dv))})}var gn=Uint8Array,Kr=Uint16Array,Yv=Int32Array,Of=new gn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),kf=new gn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Zv=new gn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Vf=function(i,e){for(var t=new Kr(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new Yv(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},Gf=Vf(Of,2),Hf=Gf.b,Jv=Gf.r;Hf[28]=258,Jv[258]=28;var Wf=Vf(kf,0),$v=Wf.b,yM=Wf.r,pu=new Kr(32768);for(xt=0;xt<32768;++xt)pi=(xt&43690)>>1|(xt&21845)<<1,pi=(pi&52428)>>2|(pi&13107)<<2,pi=(pi&61680)>>4|(pi&3855)<<4,pu[xt]=((pi&65280)>>8|(pi&255)<<8)>>1;var pi,xt,ho=(function(i,e,t){for(var n=i.length,r=0,s=new Kr(e);r<n;++r)i[r]&&++s[i[r]-1];var o=new Kr(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new Kr(1<<e);var c=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],u=e-i[r],h=o[i[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[pu[h]>>c]=l}else for(a=new Kr(n),r=0;r<n;++r)i[r]&&(a[r]=pu[o[i[r]-1]++]>>15-i[r]);return a}),fo=new gn(288);for(xt=0;xt<144;++xt)fo[xt]=8;var xt;for(xt=144;xt<256;++xt)fo[xt]=9;var xt;for(xt=256;xt<280;++xt)fo[xt]=7;var xt;for(xt=280;xt<288;++xt)fo[xt]=8;var xt,Xf=new gn(32);for(xt=0;xt<32;++xt)Xf[xt]=5;var xt;var Kv=ho(fo,9,1);var jv=ho(Xf,5,1),fu=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},Vn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},du=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Qv=function(i){return(i+7)/8|0},e_=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new gn(i.subarray(e,t))};var t_=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Gn=function(i,e,t){var n=new Error(e||t_[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Gn),!t)throw n;return n},n_=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new gn(0);var o=!t,a=o||e.i!=2,c=e.i;o&&(t=new gn(r*3));var l=function(ne){var Oe=t.length;if(ne>Oe){var z=new gn(Math.max(Oe*2,ne));z.set(t),t=z}},u=e.f||0,h=e.p||0,f=e.b||0,d=e.l,g=e.d,x=e.m,p=e.n,m=r*8;do{if(!d){u=Vn(i,h,1);var y=Vn(i,h+1,3);if(h+=3,y)if(y==1)d=Kv,g=jv,x=9,p=5;else if(y==2){var S=Vn(i,h,31)+257,A=Vn(i,h+10,15)+4,C=S+Vn(i,h+5,31)+1;h+=14;for(var _=new gn(C),M=new gn(19),T=0;T<A;++T)M[Zv[T]]=Vn(i,h+T*3,7);h+=A*3;for(var P=fu(M),L=(1<<P)-1,D=ho(M,P,1),T=0;T<C;){var F=D[Vn(i,h,L)];h+=F&15;var w=F>>4;if(w<16)_[T++]=w;else{var R=0,O=0;for(w==16?(O=3+Vn(i,h,3),h+=2,R=_[T-1]):w==17?(O=3+Vn(i,h,7),h+=3):w==18&&(O=11+Vn(i,h,127),h+=7);O--;)_[T++]=R}}var U=_.subarray(0,S),V=_.subarray(S);x=fu(U),p=fu(V),d=ho(U,x,1),g=ho(V,p,1)}else Gn(1);else{var w=Qv(h)+4,v=i[w-4]|i[w-3]<<8,b=w+v;if(b>r){c&&Gn(0);break}a&&l(f+v),t.set(i.subarray(w,b),f),e.b=f+=v,e.p=h=b*8,e.f=u;continue}if(h>m){c&&Gn(0);break}}a&&l(f+131072);for(var Z=(1<<x)-1,ie=(1<<p)-1,J=h;;J=h){var R=d[du(i,h)&Z],te=R>>4;if(h+=R&15,h>m){c&&Gn(0);break}if(R||Gn(2),te<256)t[f++]=te;else if(te==256){J=h,d=null;break}else{var xe=te-254;if(te>264){var T=te-257,ue=Of[T];xe=Vn(i,h,(1<<ue)-1)+Hf[T],h+=ue}var Y=g[du(i,h)&ie],j=Y>>4;Y||Gn(3),h+=Y&15;var V=$v[j];if(j>3){var ue=kf[j];V+=du(i,h)&(1<<ue)-1,h+=ue}if(h>m){c&&Gn(0);break}a&&l(f+131072);var Q=f+xe;if(f<V){var he=s-V,oe=Math.min(V,Q);for(he+f<0&&Gn(3);f<oe;++f)t[f]=n[he+f]}for(;f<Q;++f)t[f]=t[f-V]}}e.l=d,e.p=J,e.b=f,e.f=u,d&&(u=1,e.m=x,e.d=g,e.n=p)}while(!u);return f!=t.length&&o?e_(t,0,f):t.subarray(0,f)};var i_=new gn(0);var r_=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Gn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},s_=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function qf(i,e){var t=r_(i);return t+8>i.length&&Gn(6,"invalid gzip data"),n_(i.subarray(t,-8),{i:2},e&&e.out||new gn(s_(i)),e&&e.dictionary)}var o_=typeof TextDecoder<"u"&&new TextDecoder,a_=0;try{o_.decode(i_,{stream:!0}),a_=1}catch{}var Yf=i=>document.getElementById("data-"+i);async function po(i){let e=Yf(i);if(!e){let r=await fetch("./"+i);if(!r.ok)throw new Error("Donn\xE9es absentes \xB7 "+i);return new Uint8Array(await r.arrayBuffer())}let t=atob(e.textContent.trim()),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n}async function mi(i){let e=await po(i+".gz"),t=e[0]===31&&e[1]===139?qf(e):e,r=4+new DataView(t.buffer,t.byteOffset,t.byteLength).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(t.subarray(4,r)));function o(a,[c,l]){return new a(t.buffer,t.byteOffset+r+c,l)}return{data:s,a:o}}async function Zf(i){let e="textures/"+i+".webp",t=Yf(e);return t?"data:image/webp;base64,"+t.textContent.trim():"./"+e}function l_(i,e,t,n,r){let s=e.length/3,o=new no,a=new sn(1,1);o.index=a.index,o.setAttribute("position",a.getAttribute("position")),o.setAttribute("where",new Ai(e,3)),o.instanceCount=s;let c=new Qt({uniforms:{uMode:n,uTick:r,church:{value:Number(t)}},depthWrite:!1,transparent:!0,blending:Qn,side:ft,vertexShader:`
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
    }`}),l=new Je(o,c);return l.frustumCulled=!1,l.renderOrder=3,i.add(l),l}function c_(i){let e=new pt({color:5319963,shininess:16,specular:7753792}),t=new pt({color:15312461,shininess:47,specular:16373624}),n=[],r=[],s=new Wt,o=new qe,a=new B,c=new B;function l(u,h,f,d,g,x){a.set(h,(d+g)/2,f),c.set(x,g-d,x),u.push(o.compose(a,s,c).clone())}for(let u of[-1.25,-.66,0,.66,1.25]){let h=-8+Math.sin(u)*1.055,f=6.12+Math.cos(u)*1.055;l(n,h,f,3.8,6.23,.084);for(let d of[4.1,4.32,5.86,6.02])l(r,h,f,d-.028,d+.028,.123),l(n,h,f,d+.028,d+.09,.15)}l(n,-8,6.12,6.72,9.23,.108);for(let[u,h]of[[.27,8.52],[.49,7.83],[.75,7.25],[1.68,6.08]])l(r,-8,6.12,h-.04,h+.03,u);for(let[u,h]of[[n,e],[r,t]]){let f=new bn(new hn(.96,1,1,16),h,u.length);u.forEach((d,g)=>f.setMatrixAt(g,d)),i.add(f)}}function u_(i,e){let t=21,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,r=[];for(let a=0;a<2400;a++)r.push(-54+n()*74,.48+n()*12,n()*22-11);let s=new at;s.setAttribute("position",new Ye(r,3));let o=new Qt({depthWrite:!1,transparent:!0,blending:Qn,uniforms:{uTick:e},vertexShader:`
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
      void main(){gl_FragColor=vec4(1.,.86,.55,alpha*(1.-smoothstep(.0,.49,length(gl_PointCoord-.5))));}`});i.add(new Us(s,o))}async function Jf(i,e,t,n){let r=e==="nef",[{data:s,a:o},a,c]=await Promise.all([mi(e+"-lumiere"),n(e+"-ombre"),r?n("reflets"):null]);a.colorSpace=mn,a.wrapS=a.wrapT=Kn;let l={value:0},u=new st(...s.extent),h=l_(i,o(Float32Array,s.flares),r,t,l);r&&(c_(i),u_(i,l));let f=matchMedia("(prefers-reduced-motion: reduce)").matches;return{interior:r,floor:a,prism:c,extent:u,tick:l,frame(d){l.value=f?0:d,h.visible=r||t.value>0}}}var _t=(i,e,t,n)=>Math.hypot(i-t,e-n),vt=(i,e,t)=>Math.max(e,Math.min(t,i)),Pt=(i,e,t,n)=>e+(i-e)*Math.exp(-t*n),Hn=i=>Math.atan2(Math.sin(i),Math.cos(i)),ni=(i,e,t,n)=>i+Hn(e-i)*(1-Math.exp(-t*n));async function $f(i){let{data:e,a:t}=await mi(i+"-sol"),n=t(Uint8Array,e.clearance),r=t(Int16Array,e.alt),s=1/e.step,o=(x,p)=>{let m=Math.round((x-e.x)*s),y=Math.round((p-e.z)*s);return m<0||y<0||m>=e.w||y>=e.h?-1:m+y*e.w},a=(x,p)=>!!n[o(x,p)];function c(x,p){let m=vt((x-e.x)*s,0,e.w-1.001),y=vt((p-e.z)*s,0,e.h-1.001),w=Math.floor(m)+Math.floor(y)*e.w,v=m%1,b=y%1;return((1-b)*(r[w]*(1-v)+r[w+1]*v)+b*(r[w+e.w]*(1-v)+r[w+1+e.w]*v))*.001}function l(x,p,m){let y=Math.max(1,Math.ceil(Math.hypot(p,m)*s*2));p/=y,m/=y;for(let w=0;w<y;w++){let v=x.x+p,b=x.z+m;a(v,b)?(x.x=v,x.z=b):a(x.x,b)&&(!a(v,x.z)||Math.abs(m)>Math.abs(p))?x.z=b:a(v,x.z)&&(x.x=v)}}function u(x,p,m,y,w){for(let v=.08;v<w;v+=e.step*.72)if(!a(x+m*v,p+y*v))return Math.max(.26,v+.042);return w}let h=-1,f,d;function g(x,p,m,y){let w=o(x,p),v=o(m,y);if(!n[v]||!n[w])return[m,y];let b=[1,-1,e.w,-e.w,e.w+1,e.w-1,-e.w+1,-e.w-1];if(h!==v){h=v,f??=new Uint8Array(n.length),d??=new Int32Array(n.length),f.fill(0),f[v]=9,d[0]=v;let T=0,P=1;for(;T<P;){let L=d[T++];for(let D=0;D<b.length;D++){let F=L+b[D];f[F]||!n[F]||D>=4&&(!n[L+Math.sign(b[D])*e.w]||!n[L+(b[D]%e.w===0?0:D%2?-1:1)])||(d[P++]=F,f[F]=D+1)}}}let S=T=>[e.x+T%e.w*e.step,e.z+Math.floor(T/e.w)*e.step],A=[m,y],C=w,_=!0,M=Math.ceil(_t(x,p,m,y)*s*1.35);for(let T=1;T<M;T++)if(!a(x+(m-x)*T/M,p+(y-p)*T/M)){_=!1;break}if(_)return A;for(let T=1;T<=Math.ceil(4*s)&&C!==v&&f[C];T++){let P=f[C]-1;if(C-=b[P],T%3!==0)continue;let[L,D]=S(C),F=!0;for(let R=1;R<T;R++)if(!a(x+(L-x)*R/T,p+(D-p)*R/T)){F=!1;break}if(!F)break;A=[L,D]}return A}return{motion:l,clear:a,height:c,guidance:g,camera:u}}function jf(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new at,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in s){let h=Kf(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=Kf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Kf(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new bt(o,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/t;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var Cl=["le ruban bleu marine","le ruban orange","le ruban bleu ciel","la collerette pliss\xE9e bleu marine","la collerette pliss\xE9e orange","le m\xE9daillon Ambassadog"],h_=2042972,f_=16750648,d_=12178143,mu=(i,e=0)=>new pt({color:i,emissive:e,specular:9079434,shininess:55,side:ft});function p_(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.fillStyle="#fbfaf6",e.fillRect(0,0,256,256),e.strokeStyle="#f6c84c",e.lineWidth=7,e.lineJoin="round",e.beginPath(),e.moveTo(96,58),e.lineTo(104,32),e.lineTo(118,48),e.lineTo(128,28),e.lineTo(138,48),e.lineTo(152,32),e.lineTo(160,58),e.closePath(),e.stroke(),e.textAlign="center",e.textBaseline="middle",e.fillStyle="#1f2c5c",e.font="italic 600 30px Georgia,serif",e.fillText("Les",128,80),e.font="800 40px system-ui,sans-serif",e.fillText("Ambassa",118,118),e.fillStyle="#f3a531",e.font="italic 800 44px Georgia,serif",e.fillText("dogs",166,154),e.fillStyle="#1f2c5c";for(let[n,r,s]of[[76,178,11],[59,161,6],[71,152,6],[83,152,6],[95,161,6]])e.beginPath(),e.arc(n,r,s,0,7),e.fill();e.font="700 30px system-ui,sans-serif",e.fillText("METZ",140,206);let t=new en(i);return t.colorSpace=gt,t}function Qf(i,e,t,n=.003){let r=[],s=2*Math.PI*(i+e)/2/t*1.25;for(let a=0;a<t;a++){let c=2*Math.PI*a/t,l=(i+e)/2,u=new wi(s,e-i,.0035);u.rotateY((a%2?1:-1)*.42),u.rotateZ(c-Math.PI/2),u.translate(Math.cos(c)*l,Math.sin(c)*l,n*(a%2)),r.push(u)}let o=jf(r);for(let a of r)a.dispose();return o}function ed(i,e){let t=new Or;return t.moveTo(-i/2,0),t.lineTo(i/2,0),t.lineTo(i/2,-e),t.lineTo(0,-e+i*.8),t.lineTo(-i/2,-e),t.closePath(),new $s(t)}function El(i,{navy:e=!0,orange:t=!0,centre:n=!0,ribbons:r=[0,1,2]}={},s){let o=new ht,a=(l,u,h=0)=>{let f=new Je(l,u);return f.position.z=h,f.castShadow=!0,o.add(f),f};e&&a(Qf(.62*i,i,24,.003*i/.045),s.navy,0),t&&a(Qf(.5*i,.8*i,20,.003*i/.045),s.orange,.005*i/.045),n&&(a(new Sn(.5*i,.07*i,8,32),s.navy,.008*i/.045),a(new zn(.47*i,32),s.badge,.0095*i/.045),a(new zn(.47*i,32),s.navy,-.001*i/.045).rotation.y=Math.PI);let c=[s.navy,s.orange,s.sky];for(let[l,u]of r.entries()){let h=a(ed(.27*i,(2-.18*u)*i),c[u],-.004*i/.045-l*8e-4);h.position.set((u-1)*.18*i,-.55*i,h.position.z),h.rotation.z=(u-1)*.13,(o.userData.ribbons??=[]).push(h)}return o.userData.ribbons??=[],o}function td(){let i=new pt({map:p_(),specular:2236962,shininess:25});return{navy:mu(h_),orange:mu(f_),sky:mu(d_),badge:i}}var gu={position:[.1276,-.0151,0],quaternion:[.0043,.7071,-.0043,.7071],ribbonLean:.6};function nd(i){let e=i.getObjectByName("Collerette"),t=td(),n=El(.04,{},t);for(let o of n.userData.ribbons)o.rotation.x=gu.ribbonLean;n.position.fromArray(gu.position),n.quaternion.fromArray(gu.quaternion),e.add(n);let r=null,s=[t.navy,t.orange,t.sky,t.badge];return{show(o){o!==r&&(r=o,n.visible=o)},shine(o){for(let a of s)a.emissive.setHex(0).lerp(new Ie(16765562),o*.55)},visible:()=>!!r}}function id(i){let e=td(),t=.11;if(i<3){let n=new ht,r=[e.navy,e.orange,e.sky][i],s=new Je(new Sn(.045,.012,6,28),r);s.scale.set(1,1.25,.3),s.position.y=.04,n.add(s);for(let o of[-1,1]){let a=new Je(ed(.032,.13),r);a.position.set(o*.018,0,0),a.rotation.z=o*.32,n.add(a)}return n}return i===3?El(t,{orange:!1,centre:!1,ribbons:[]},e):i===4?El(t*.8,{navy:!1,centre:!1,ribbons:[]},e):El(t,{navy:!1,orange:!1,ribbons:[]},e)}var gi=[{name:"place",label:"Place d\u2019Armes",short:"La place",home:[-45,48,-.394],finds:[[-38.3,45.22],[-26,37.4],[-73.3,6.6]],gate:[-72.8,0],ambassadog:[[-12,60.4],[22,52],[-90,-14]]},{name:"nef",label:"Cath\xE9drale Saint-\xC9tienne",short:"La nef",home:[-52.25,0,0],finds:[[-43.5,0],[-38,-11.2],[1.5,0]],gate:[-56,0],ambassadog:[[-30,-8.5],[8,14],[8,-14]],meet:[18,0]}];function m_(){let i=document.createElement("canvas");i.width=i.height=192;let e=i.getContext("2d");e.translate(96,96);let t=e.createRadialGradient(0,0,0,0,0,96);t.addColorStop(0,"rgba(255,235,144,.92)"),t.addColorStop(.32,"rgba(255,191,44,.53)"),t.addColorStop(.7,"rgba(249,152,45,.13)"),t.addColorStop(1,"rgba(255,161,46,0)"),e.fillStyle=t,e.fillRect(-96,-96,192,192);let n=new en(i);return n.colorSpace=gt,n}function rd(i,e,t,n=!1){let r=n===2,s=gi[e],o=[],a=new pt({color:16361001,emissive:10439947,specular:16770758,shininess:30}),c=new At({color:16773048}),l=new At({color:9323800}),u=new hn(.129,.129,.034,40).rotateX(Math.PI/2),h=new Sn(.124,.009,6,40),f=new on(1,12,8),d=new Js(.193,.201,36).rotateX(-Math.PI/2),g=new Ti({map:m_(),transparent:!0,opacity:.76,depthWrite:!1,blending:Qn}),x=new Zs(.012,0);function p(P,L,D,F=0,R=0,O=0){let U=new Je(L,D);return U.position.set(F,R,O),P.add(U),U}let m=P=>{let[L,D]=P;if(i.nav.clear(L,D))return P;for(let F=.1;F<=4;F+=.1)for(let R=0;R<32;R++){let O=L+F*Math.cos(R*Math.PI/16),U=D+F*Math.sin(R*Math.PI/16);if(i.nav.clear(O,U))return[O,U]}throw new Error("Rep\xE8re inaccessible \xB7 "+P.join(" "))},y=new pt({color:16758049,emissive:9449472,specular:16771703,shininess:22}),w=new On({color:7850041,emissive:1189892}),v=new On({color:6765856}),b=new on(.129,28,21),S=b.attributes.position,A=[];for(let P=0;P<S.count;P++){let L=new Ie(16738625).lerp(new Ie(16777165),zt.clamp(.56+S.getY(P)*3+S.getX(P)*3,0,1));A.push(L.r,L.g,L.b)}b.setAttribute("color",new Ye(A,3)),y.vertexColors=!0;for(let[P,L]of(r?s.ambassadog:n>=3||n&&e?[]:s.finds).entries()){let[D,F]=m(L),R=new ht,O=new ht;if(R.name=r?"Cocarde \xB7 "+Cl[P+e*3]:(n?"Mirabelle ":"M\xE9daille ")+(1+P+e*3),R.position.set(D,i.nav.height(D,F)+.021,F),i.root.add(R),R.add(O),r)O.add(id(P+e*3));else if(n){let ie=p(O,b,y);ie.scale.y=1.09;let J=p(O,new hn(.007,.009,.094,9),v,.012,.165,0);J.rotation.z=-.31;let te=p(O,f,w,-.048,.19,0);te.scale.set(.088,.032,.05),te.rotation.z=-.36,te.rotation.x=.54}else p(O,u,a);for(let ie of n?[]:[-1,1]){p(O,h,c,0,0,ie*.018);for(let[J,te,xe,ue]of[[0,-.027,.049,.04],[-.056,.016,.018,.024],[-.022,.052,.017,.024],[.022,.052,.017,.024],[.056,.016,.018,.024]]){let Y=p(O,f,l,J,te,ie*.019);Y.scale.set(xe,ue,.006),Y.rotation.z=-J*6}}let U=p(R,d,new At({color:16764531,side:ft,transparent:!0,opacity:.87})),V=new Vi(g);R.add(V),V.scale.setScalar(.85);let Z=Array.from({length:6},()=>p(R,x,c));o.push({key:P+e*3,x:D,z:F,g:R,coin:O,halo:V,circle:U,sparks:Z})}function C(P){for(let{key:L,g:D,coin:F,halo:R,circle:O,sparks:U}of o){if(D.visible=!t.has(L),!D.visible)continue;let V=P+L*.73;R.position.y=F.position.y=.36+.045*Math.sin(V*2.7),F.rotation.y=V*1.83,O.scale.setScalar(1+Math.sin(3*V)*.12);for(let[Z,ie]of U.entries()){let J=V*2+Z*2.4;ie.position.set(Math.cos(J)*.168,.35+.21*Math.sin(J*.68),Math.sin(J)*.17),ie.scale.setScalar(.66+.57*Math.sin(V*4+Z)),ie.scale.y*=1.53}}}let _=m(s.gate);function M(P,L){if(n===1&&e===1)return{x:-38,z:0,key:-2,dist:_t(P,L,-38,0)};if(r&&e===1&&o.every(R=>t.has(R.key))){let[R,O]=s.meet;return{x:R,z:O,key:-2,dist:_t(P,L,R,O)}}let D=null,F=1/0;for(let R of o){if(t.has(R.key))continue;let O=_t(R.x,R.z,P,L);O<F&&(D=R,F=O)}return D?{x:D.x,z:D.z,key:D.key,dist:F}:{x:_[0],z:_[1],key:-1,dist:_t(P,L,..._)}}function T(){g.map.dispose();for(let{g:P}of o)P.traverse(L=>{for(let D of[L.material].flat())D?.map?.dispose()})}return{animate:C,nearest:M,items:o,gate:_,dispose:T}}function g_(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.scale(2,2);function n(o,a,c,l,u){t.save(),t.translate(o,a),t.rotate(c);let h=112+Math.floor(143*i());t.fillStyle="rgb("+h+","+h+","+h+")",t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-u,-l*.18,-u*.4,-l*.88,0,-l),t.bezierCurveTo(u*.64,-l*.63,u*.81,-l*.23,0,0),t.fill(),t.beginPath(),t.moveTo(0,0),t.lineTo(0,-l*.88),t.strokeStyle="rgba(255,235,173,.34)",t.lineWidth=.85,t.stroke(),t.restore()}function r(o,a,c,l,u){let h=u?5:7,f=o,d=a;for(let g=1;g<=h;g++){c+=.27*(i()-.5);let x=f+Math.sin(c)*l/h,p=d-Math.cos(c)*l/h;t.strokeStyle=u?"#8f865b":"#65533d",t.lineWidth=(1.2+1.9*(1-g/h))*(u?.63:1),t.beginPath(),t.moveTo(f,d),t.lineTo(x,p),t.stroke();for(let m of[-1,1]){let y=c+m*(.4+.84*i());u===0&&g!==h?r(x,p,y,46+53*i()-g*3,1):(n(x,p,y,16+17*i(),10+8*i()),i()<.74&&n(f,d,y+.7*m,13+16*i(),9+7*i()))}f=x,d=p}n(f,d,c,22,17)}r(128,251,-.11,198,0),r(132,247,.41,154,0);let s=new en(e);return s.colorSpace=gt,s}function sd(i,e,t){if(!e.length)return;let n=147,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296),s=g_(r),o=(...d)=>new B(...d),a=d=>new Ie(d),c=o(0,1,0),l=new Wt,u=new Wt,h=new hn(.6,1,1,6,1,!0).toNonIndexed(),f=new qs(1,1);for(let d of[2,3]){let b=function(P,L,D,F,R=1){P.p.push(L.x,L.y,L.z),P.n.push(D.x,D.y,D.z),P.c.push(F.r*R,F.g*R,F.b*R)},S=function(P,L,D){let F=L.clone().sub(P),R=F.length(),O=P.clone().lerp(L,.5);u.setFromUnitVectors(c,F.normalize());let U=o(),V=o(),Z=h.attributes.position;for(let ie=0;ie<Z.count;ie++)U.fromBufferAttribute(Z,ie).multiply(o(D,R,D)).applyQuaternion(u).add(O),V.fromBufferAttribute(h.attributes.normal,ie).applyQuaternion(u),b(y,U,V,a(5323050),.72+.35*r())},A=function(P,L,D){let F=f.attributes.position,R=o(),O=o(),U=o(L,.89*L,L);for(let V=0;V<F.count;V++)R.fromBufferAttribute(F,V),O.copy(R),R.multiply(U).multiplyScalar(1+.12*Math.sin(R.x*17+R.y*23-R.z*11)).add(P),O.addScaledVector(R.clone().sub(p).normalize(),.75).normalize(),b(y,R,O,D,.72+.18*r()+.18*O.y)},C=function(P,L,D,F,R){l.setFromUnitVectors(c,L);let O=o(1,0,0).applyQuaternion(l).applyAxisAngle(L,Math.PI*r()).multiplyScalar(D);for(let[U,V]of[[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]]){let Z=P.clone().addScaledVector(O,U-.5).addScaledVector(L,(V-.35)*F),ie=Z.clone().sub(p).normalize().lerp(L,.32).normalize();b(w,Z,ie,R,.56+V*.62),w.uv.push(U,V)}},M=function(P,L){let D=new at;for(let[R,O]of[["position",P.p],["color",P.c],["normal",P.n],["uv",P.uv]])O&&D.setAttribute(R,new Ye(O,R==="uv"?2:3));let F=new bn(D,L,v.length);for(let[R,[O,U]]of v.entries())F.setMatrixAt(R,O),F.setColorAt(R,U);F.castShadow=!0,F.receiveShadow=!0,i.add(F)},g=e.filter(P=>P[0]===d);if(!g.length)continue;let x=d===2,p=o(0,x?4.12:.38,0),m=x?1.87:.59,y={p:[],c:[],n:[]},w={p:[],c:[],n:[],uv:[]},v=g.map(([,P,L,D,F,R,O])=>[new qe().makeRotationY(r()*Math.PI*2).scale(o(F*(.96+.12*r()),R*(.9+.23*r()),O*(.95+.13*r()))).setPosition(P,L,D),new Ie().setRGB(.82+.34*r(),.91+.19*r(),.83+.18*r())]);if(x){S(o(0,-.55,0),o(.08,3.8,.08),.158);for(let P=0;P<9;P++){let L=2.4*P,D=o(.05,1.72+.18*P,.04),F=o(Math.cos(L)*.67,2.55+.18*P,Math.sin(L)*.67);S(D,F,.093);for(let R of[-1,1])S(F,o(Math.cos(L+R*.31)*1.31,F.y+.68+r()*.44,Math.sin(L+R*.31)*1.31),.049)}}A(p,m*.61,a(1783330));let _=x?42:16;for(let P=0;P<_;P++){let L=2*(P+.54)/_-1,D=2.399963*P+r()*.34,F=Math.sqrt(1-L*L),R=o(F*Math.cos(D),L*(x?1.19:.76),F*Math.sin(D)),O=R.clone().multiplyScalar(m*(.71+.2*r())).add(p),U=m*(.21+.19*r()),V=a(1653033).lerp(a(9218619),.22+.14*L+.12*r());(x||P%2===0)&&A(O,U*.64,V);let Z=R.normalize();for(let ie=0;ie<(x?12:6);ie++){let J=o(r()*2-1,r()*2-1,r()*2-1).normalize(),te=Z.clone().addScaledVector(J,1.42).normalize(),xe=O.clone().addScaledVector(J,U*.83).addScaledVector(Z,U*.56),ue=m*(.39+.264*r()),Y=a(2647622).lerp(a(12962373),.1+L*.12+.4*r());C(xe,te,ue,ue*(.88+.23*r()),Y)}}M(y,new On({vertexColors:!0}));let T=new On({vertexColors:!0,map:s,alphaTest:.39,side:ft});T.onBeforeCompile=P=>{P.uniforms.uBreeze=t,P.vertexShader=`uniform float uBreeze;
`+P.vertexShader.replace("#include <begin_vertex>",`
       #include <begin_vertex>
       vec3 place=instanceMatrix[3].xyz;
       transformed.x+=.025*uv.y*uv.y*sin(position.y*3.+position.x*1.6+uBreeze*1.63+place.z*.5);
       transformed.z+=.012*uv.y*uv.y*cos(uBreeze*1.57+place.x+position.z*2.);
     `),P.fragmentShader=P.fragmentShader.replace("#include <opaque_fragment>",`
       outgoingLight+=diffuseColor.rgb*vec3(.11,.15,.087);
       #include <opaque_fragment>
     `)},M(w,T)}h.dispose(),f.dispose()}function od(i,e){let n=[[-34.02,52.74],[-32.84,52.95],[-33.46,51.92],[-31.35,51.35],[-44.84,40.93],[-43.62,39.61],[-42.55,40.25],[-78.7,3.54],[-79.65,4.35]].filter(p=>e.clear(...p)).map(([p,m],y)=>({x:p,z:m,ox:p,oz:m,heading:y*4.283,seed:y*.917,fly:-1,rest:0,walk:0,ground:e.height(p,m)})),r=new bn(new on(1,10,7),new pt({color:16777215,specular:2105641,shininess:16}),34*n.length);r.frustumCulled=!1,r.receiveShadow=!0;let s=new bn(new sn(1,1).rotateX(-Math.PI/2),new At({color:1644324,transparent:!0,opacity:.57,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),n.length);s.material.onBeforeCompile=p=>{p.vertexShader=`varying vec2 vFeet;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFeet=uv;`),p.fragmentShader=`varying vec2 vFeet;
`+p.fragmentShader.replace("#include <opaque_fragment>",`
       diffuseColor.a*=1.-smoothstep(.06,.51,distance(vFeet,vec2(.5)));
       #include <opaque_fragment>
     `)},s.frustumCulled=!1,i.add(r,s);let o=new Ut,a=new Ut,c=new qe,l=new Ie,u=0,h=0,f=0;function d(p,m,y,w,v,b,S,A=0,C=0,_=0){o.position.set(p,m,y),o.scale.set(w,v,b),o.rotation.set(_,C,A,"YXZ"),o.updateMatrix(),c.multiplyMatrices(a.matrix,o.matrix),r.setMatrixAt(h,c),u||r.setColorAt(h,l.set(S)),h++}function g(p,m,y,w){let v=Math.atan2(p.z-m.z,p.x-m.x);for(let b=0;b<14;b++){let S=(b%2?-1:1)*b*.265+.36*Math.sin(p.seed*3),A=v+S,C=4.9+1.94*Math.cos(p.seed*3.47),_=p.x+Math.cos(A)*C,M=p.z+Math.sin(A)*C;if(_t(_,M,p.ox,p.oz)>11||!e.clear(_,M))continue;let T=!0;for(let P=1;P<10;P++)e.clear(p.x+(_-p.x)*P/10,p.z+(M-p.z)*P/10)||(T=!1);if(T){p.startX=p.x,p.startZ=p.z,p.tx=_,p.tz=M,p.a=A,p.fly=y+.026*w+.044*(1+Math.cos(p.seed*7)),p.duration=1.38+C*.094;return}}}function x(p,m,y,w){if(r.visible=s.visible=y,!y)return;let v=vt(p-u,0,.085);h=f=0;for(let[b,S]of n.entries()){let A=_t(m.x,m.z,S.x,S.z);p>S.rest&&S.fly<0&&A<(w?10:1.55)&&g(S,m,p,A);let C=p+S.seed*8,_=0,M=0,T=0;if(S.fly>=0&&p>=S.fly){let Z=vt((p-S.fly)/S.duration,0,1),ie=Z*Z*(3-2*Z);S.heading=ni(S.heading,S.a,13,v),S.x=S.startX+(S.tx-S.startX)*ie,S.z=S.startZ+(S.tz-S.startZ)*ie,_=(1.34+.42*Math.cos(S.seed))*Math.sin(Math.PI*Z),M=Math.min(1,_*3.1),f++,Z===1&&(S.fly=-1,S.rest=p+1.6)}else if(S.fly<0&&Math.sin(C*1.7)>.49){S.heading+=v*.51*Math.sin(C);let Z=S.x+.195*v*Math.cos(S.heading),ie=S.z+.195*v*Math.sin(S.heading);e.clear(Z,ie)&&_t(Z,ie,S.ox,S.oz)<9?(S.x=Z,S.z=ie,T=1,S.walk+=v*14):S.heading+=v*2.7}let P=e.height(S.x,S.z);o.position.set(S.x,P+.007,S.z),o.rotation.set(0,-S.heading,0),o.scale.set(.55+.16*_,1,.34+.06*_),o.updateMatrix(),s.setMatrixAt(b,o.matrix);let L=Math.sin(S.walk);a.position.set(S.x,P+_,S.z),a.rotation.set(0,-S.heading,0),a.scale.setScalar(1.09+.066*Math.sin(S.seed*4)),a.updateMatrix();let D=Math.pow(.5+.5*Math.sin(C*4.52),5)*(1-T)*(1-M),F=.126+.007*T*Math.abs(L),R=.012*T*L,O=[8818595,10989239,6910849,12041667][b%4];d(-.018,F,0,.147,.079,.077,O,.2),d(-.138,F-.007,0,.108,.015,.057,3883341,.02),d(.067+D*.017,F+.036-.069*D,0,.053,.077,.05,4153959,-.47-D*.79),d(.077+D*.031,F+.06-.11*D,0,.048,.045,.045,5522532,-.31);let U=.099+.051*D+R,V=F+.102-.17*D-.031*M;d(U,V,0,.052,.045,.043,4279387),d(U+.05,V-.009-.015*D,0,.032,.011,.013,3352885,-.17-.61*D),d(U+.044,V-.002-.016*D,0,.015,.009,.012,14998986);for(let Z of[-1,1]){d(U+.022,V+.009,Z*.037,.0095,.0095,.005,16098615),d(U+.023,V+.009,Z*.04,.006,.006,.003,1249045);let ie=Z*T*L,J=Math.max(0,Z*Math.cos(S.walk))*T*.026,te=.024*ie-.039*M;d(te,.042+J+.052*M,Z*.026,.006,.039,.006,12800838,-.13-.6*M),d(te+.01,.009+J+.072*M,Z*.026,.027,.005,.006,12538690);let xe=.37+.99*Math.sin(C*35.4),ue=(Math.PI*.5-.32)*(1-M),Y=.113*M*Math.sin(xe),j=.068+.073*M*Math.cos(xe);d(-.035+.01*M,F+.022+Y,Z*j,.118,.049-.029*M,.025+.082*M,O,.11,0,Z*-xe*M);for(let Q=0;Q<5;Q++){let he=.05+Q*.013,oe=.012*Q,ne=j+.01+M*(.075+oe)*Math.cos(xe);d(-.084-Q*.017+.058*M,F+.009+Y+M*(.086+oe)*Math.sin(xe),Z*ne,he,.009,.019,Q===2||Q===4?3423047:6120822,.14,Z*(.5*Math.PI-ue),-Z*xe*M)}}}r.count=h,r.instanceMatrix.needsUpdate=s.instanceMatrix.needsUpdate=!0,!u&&r.instanceColor&&(r.instanceColor.needsUpdate=!0),u=p}return{update:x,flight:()=>f}}function jr(i,e,t,n){let r=document.createElement("canvas");r.width=e,r.height=t,i(r.getContext("2d"));let s=new en(r);s.colorSpace=gt;let o=new Vi(new Ti({map:s,transparent:!0,depthWrite:!1}));return o.scale.set(n*e/t,n,1),o.renderOrder=3,o}function Rl(i){return jr(e=>{e.fillStyle="rgba(33,43,39,.82)",e.beginPath(),e.roundRect(4,4,248,88,44),e.fill(),e.fillStyle="#ffcb78",e.font="600 52px system-ui,sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(i,128,50)},256,96,.11)}function ad(){let i=new on(1,22,16),e=s=>{let o=new pt({color:s,specular:1315087,shininess:7});return o.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <opaque_fragment>",`
        float silk = pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.6);
        outgoingLight += diffuseColor.rgb*silk*.16;
        #include <opaque_fragment>
      `)},o},t=(s,o=60)=>new pt({color:s,specular:10129290,shininess:o});function n(s,o,a,c,l,u,h=u,f=u,d=0,g=0,x=0){let p=new Je(i,o);return p.position.set(a,c,l),p.scale.set(u,h,f),p.rotation.set(d,g,x),p.castShadow=!0,s.add(p),p}function r(s,o,a,c){let l=new ht;return l.position.set(o,a,c),s.add(l),l}return{mat:e,shiny:t,blob:n,joint:r,pink:new pt({color:14185338,specular:4206640,shininess:40}),shine:new At({color:16777215})}}function ld(i){let e=i.mat(16249320),t=i.mat(15655891),n=i.mat(11030559),r=i.mat(12544558),s=i.mat(9059863),o=i.shiny(1709076),a=i.shiny(723210,110),c=new ht;c.name="Ozzy";let l=i.joint(c,0,0,0);l.scale.setScalar(1.12);let u=i.joint(l,0,.235,0);i.blob(u,e,0,0,0,.18,.1,.097),i.blob(u,n,-.055,.045,0,.11,.068,.09),i.blob(u,r,.045,.052,.01,.07,.052,.082),i.blob(u,e,.12,-.005,0,.09,.105,.088),i.blob(u,t,.155,-.065,0,.062,.075,.068),i.blob(u,e,.01,-.064,0,.14,.052,.085),i.blob(u,t,-.01,-.09,0,.11,.028,.07),i.blob(u,e,.165,.075,0,.08,.098,.08,0,0,-.5),i.blob(u,n,.14,.115,0,.058,.05,.068,0,0,-.5);let h=i.joint(u,.21,.135,0);i.blob(h,n,0,.004,0,.08,.074,.078),i.blob(h,e,.052,.034,0,.044,.042,.015),i.blob(h,e,.066,-.022,0,.04,.038,.044),i.blob(h,e,.09,-.028,0,.036,.03,.038),i.blob(h,t,.082,-.052,0,.028,.015,.03),i.blob(h,o,.122,-.017,0,.017,.014,.02);let f=i.blob(h,i.pink,.102,-.064,0,.022,.007,.016),d=[];for(let p of[-1,1]){i.blob(h,n,.045,.012,p*.04,.032,.038,.034),i.blob(h,a,.06,.01,p*.039,.018),i.blob(h,i.shine,.075,.017,p*.044,.005);let m=i.joint(h,-.008,.05,p*.056);i.blob(m,n,0,-.02,p*.004,.045,.04,.03);let y=[[0,n,.048,.115],[.018,r,.04,.12],[-.018,s,.042,.11],[.006,r,.036,.13]];for(let[w,[v,b,S,A]]of y.entries())i.blob(m,b,v,-.075-.006*w,p*(.004+.003*w),S,A,.028,p*.03*w,0,.07*(w-1.5)),i.blob(m,b,v+.004,-.17-.01*w,p*(.008+.003*w),S*.95,.052,.026,0,0,-.14*(w-1.5));m.userData.side=p,d.push(m)}let g=i.joint(u,-.18,.045,0);i.blob(g,n,-.025,.012,0,.045,.03,.036,0,0,.3),i.blob(g,e,-.085,.03,0,.08,.04,.05,0,0,.2),i.blob(g,t,-.09,0,0,.065,.034,.04,0,0,.1),i.blob(g,e,-.155,.045,0,.055,.034,.044,0,0,.35);let x=[];for(let[p,m,y]of[[.12,.056,1],[.12,-.056,1],[-.12,.056,0],[-.12,-.058,0]]){let w=i.joint(l,p,.205,m);i.blob(w,e,0,-.06,0,.046,.085,.044),i.blob(w,t,-.022,y?-.075:-.06,0,.028,y?.05:.075,.036);let v=i.joint(w,0,-.11,0);i.blob(v,e,0,-.035,0,.034,.055,.033),i.blob(v,e,.012,-.078,0,.035,.022,.032),y&&i.blob(v,t,-.018,-.03,0,.022,.04,.03),x.push({hip:w,knee:v,front:!!y})}return{name:"Ozzy",fem:!1,dog:c,model:l,body:u,head:h,tail:g,ears:d,legs:x,tongue:f,bodyY:.235,hipY:.205*1.12,floppy:1,shade:1.45,tagY:.6,stride:.26,lie:{front:1.45,rear:1.5}}}function Ll(i,e,t,n,r,s){let o=[],a=[],c=i.length,l=new B;for(let f=0;f<c;f++)for(let[d,g]of[[-1,-1],[1,-1],[1,1],[-1,1]])l.copy(i[f]).addScaledVector(e[f],d*n/2).addScaledVector(t[f],g*r/2),o.push(l.x,l.y,l.z);let u=s?c:c-1;for(let f=0;f<u;f++){let d=4*f,g=4*((f+1)%c);for(let x=0;x<4;x++){let p=d+x,m=d+(x+1)%4,y=g+(x+1)%4,w=g+x;a.push(p,w,m,m,w,y)}}s||a.push(0,1,2,0,2,3,4*c-4,4*c-2,4*c-3,4*c-4,4*c-1,4*c-2);let h=new at;return h.setAttribute("position",new Ye(o,3)),h.setIndex(a),h.computeVertexNormals(),h}var Il={c:[.03,.27],tilt:0,r:[.134,.149,.174,.184,.184,.174,.149,.128,.133,.133,.132,.132,.126,.131,.124,.129],k:.9},Pl={c:[.15,.29],tilt:.6,r:[.152,.147,.138,.133,.131,.136,.143,.152,.158,.16,.161,.152,.155,.154,.155,.161],k:.9};function cd({c:i,tilt:e,r:t,k:n},r=56){let s=new B(Math.cos(e),Math.sin(e),0),o=new B(-Math.sin(e),Math.cos(e),0),a=new B(0,0,1),c=new B(i[0],i[1],0),l=g=>{let x=((g+Math.PI)/(2*Math.PI)*16-.5+16)%16,p=Math.floor(x),m=x-p,y=m*m*(3-2*m);return n*(t[p%16]*(1-y)+t[(p+1)%16]*y)},u=[],h=[],f=[];for(let g=0;g<r;g++){let x=-Math.PI+2*Math.PI*g/r,p=a.clone().multiplyScalar(Math.cos(x)).addScaledVector(o,Math.sin(x));u.push(c.clone().addScaledVector(p,l(x))),h.push(s),f.push(p)}return{points:u,side:h,out:f,at:g=>c.clone().addScaledVector(a.clone().multiplyScalar(Math.cos(g)).addScaledVector(o,Math.sin(g)),l(g)),normal:s,up:o}}function x_(i,e,t,n,r,s=12){let o=[],a=[],c=[],l=e.clone().sub(i).normalize(),u=new B().crossVectors(l,new B(0,0,1)).normalize();u.dot(t)<0&&u.negate();for(let h=0;h<s;h++){let f=h/(s-1);o.push(i.clone().lerp(e,f).addScaledVector(u,t.length()*Math.sin(Math.PI*f))),a.push(new B(0,0,1)),c.push(u)}return Ll(o,a,c,n,r,!1)}function ud(i,e,t=.82,n=-.012){let r=i.getObjectByName("Dos"),s=i.getObjectByName("Collerette");i.updateMatrixWorld(!0);let o=new pt({color:e,specular:5583650,shininess:28}),a=new pt({color:15262940,specular:16777215,shininess:90}),c=(d,g,x)=>{let p=new Je(g,x);return p.matrix.copy(d.matrixWorld).invert(),p.matrix.decompose(p.position,p.quaternion,p.scale),p.castShadow=!0,d.add(p),p},l=cd({...Il,c:[Il.c[0],Il.c[1]+n],k:Il.k*t}),u=cd({...Pl,c:[Pl.c[0],Pl.c[1]+n],k:Pl.k*t});c(r,Ll(l.points,l.side,l.out,.032,.009,!0),o),c(r,Ll(l.points,l.side,l.out,.008,.0105,!0),a),c(s,Ll(u.points,u.side,u.out,.026,.009,!0),o);let h=l.at(Math.PI/2),f=u.at(Math.PI/2);c(r,x_(h,f,new B(0,.008,0),.026,.009),o)}var mo=Math.PI;function hd(i){for(let e of i.root.children){if(!e.isSkinnedMesh)continue;e.name="Arry";let t=e.geometry.getAttribute("color"),n=e.geometry.getAttribute("position"),r=new Ie,s=new Ie,o=zt.smoothstep;for(let a=0;a<t.count;a++){let c=n.getX(a),l=n.getY(a),u=n.getZ(a),h=o(c,.12,.2)*o(l,.11,.16)*(1-o(l,.3,.345))*(1-o(Math.abs(u),.06,.11));if(h<=0)continue;r.fromBufferAttribute(t,a);let f=o(r.r/Math.max(r.g,.004),1.35,1.9)*o(r.r,.02,.05),d=zt.clamp(r.r/.16,.38,1.12);s.setRGB(.76*d,.74*d,.7*d),r.lerp(s,h*f),t.setXYZ(a,r.r,r.g,r.b)}t.needsUpdate=!0}return i.root.name="Arry",ud(i.root,12855850),i.root.scale.setScalar(.94),i}function fd(i,e,t,n,r,s){let o="Arry",a=r.root,c=new Je(new zn(.2,24).rotateX(-mo/2),new At({color:1644324,transparent:!0,opacity:.42,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));c.scale.set(1.3,1,.7);let l=Rl(o),u=jr(J=>{J.fillStyle="#ff5a6e",J.font="200px serif",J.textAlign="center",J.textBaseline="middle",J.fillText("\u2665",128,140)},256,256,.2);u.visible=!1,i.add(a,c,l,u);let h={sitting:!1,lookUp:!1,charge:0,bounce:0},f=[[-39,45],[-38.5,50],[-41,52],[-36,46.5],[-42,46]],d=[...f.find(J=>e.clear(...J))||f[0]],g={x:d[0],z:d[1]},x=-mo/2,p=0,m=0,y=0,w=1,v="idle",b=0,S=null,A=0,C=-9,_=-9,M=0,T=!1,P=!1;function L(J,te){v=J,b=te}function D(J){if(J<A)return null;if(!S||_t(g.x,g.z,...S)<.25){if(S)return S=null,A=J+1.5+2.5*Math.random(),null;for(let te=0;te<8;te++){let xe=Math.random()*2*mo,ue=.8+2.6*Math.random(),Y=[d[0]+Math.cos(xe)*ue,d[1]+Math.sin(xe)*ue];if(e.clear(...Y)){S=Y;break}}if(!S)return null}return Math.atan2(S[1]-g.z,S[0]-g.x)}function F(J){let te=Math.atan2(g.z-J.z,g.x-J.x)+.75*w,xe=_t(g.x,g.z,...d);if(xe>9){let ue=Math.atan2(d[1]-g.z,d[0]-g.x);te=ue+Hn(te-ue)*vt(1-(xe-9)/4,0,1)}return te}function R(J,te,xe,ue=9){if(p=Pt(p,xe,xe>p?5:8,J),te!=null&&(x=ni(x,te,ue,J)),p<.01)return;let Y=g.x,j=g.z,Q=p*J;e.motion(g,Math.cos(x)*Q,Math.sin(x)*Q),_t(Y,j,g.x,g.z)<Q*.35&&(w=-w,x+=w*1.4*J*8)}function O(J){C=J,t.pal()}let U=(J,te,xe,ue)=>{let Y=Math.ceil(_t(J,te,xe,ue)/.4);for(let j=0;j<=Y;j++)if(!e.clear(J+(xe-J)*j/Y,te+(ue-te)*j/Y))return!1;return!0};function V(J,te){for(let xe of[7,5.5,4])for(let ue of[0,.5,-.5,1,-1,1.6,-1.6,2.4,-2.4,mo]){let Y=te+mo+ue,j=J.x+Math.cos(Y)*xe,Q=J.z+Math.sin(Y)*xe;if(U(j,Q,J.x,J.z))return g.x=j,g.z=Q,x=Math.atan2(J.z-Q,J.x-j),!0}return!1}function Z(J,te,xe,ue){if(v!=="idle"&&v!=="tired"&&v!=="come"){n(o+" est d\xE9j\xE0 l\xE0, il joue avec toi !",2.2);return}if(d[0]=te.x,d[1]=te.z,S=null,ue>8&&!V(te,xe)&&ue>16){n(o+" ne trouve pas le chemin. Retourne sur la place !",2.6);return}L("come",J),t.pal(),n(o+" arrive en courant !",2.2)}function ie(J,te,xe,ue,Y,j=0,Q=!1){if(a.visible=c.visible=ue,!ue){l.visible=u.visible=!1,v!=="idle"&&(L("idle",te),g.x=d[0],g.z=d[1],p=0);return}J=Math.min(J,.05);let he=_t(xe.x,xe.z,g.x,g.z),oe=Math.atan2(xe.z-g.z,xe.x-g.x);T&&(T=!1,Z(te,xe,j,he)),P&&!Q&&v==="pose"&&(L("idle",te),_=te+16),P=Q;let ne=te-b,Oe=0;if(v!=="idle"&&v!=="come"&&he>16&&(L("idle",te),S=null,n(o+" reste par ici. Appuie sur \xAB "+o+" \xBB en haut pour l\u2019appeler !",3)),v==="idle"){let Me=D(te);R(J,Me,Me==null?0:.55,4),m=Pt(m,0,6,J),he<2.6&&te-_>4&&(L(Q?"pose":"invite",te),S=null,O(te),n(Q?o+" prend la pose avec Marlow. Clic !":M?o+" veut encore jouer ! Attrape-le !":"Voici "+o+", le copain de Marlow ! Il veut jouer \xE0 chat : attrape-le !",3.2))}else if(v==="come"){Oe=1;let Me=xe.x+Math.cos(j)*1.5,Ne=xe.z+Math.sin(j)*1.5;e.clear(Me,Ne)||(Me=xe.x,Ne=xe.z);let me=_t(g.x,g.z,Me,Ne);R(J,Math.atan2(Ne-g.z,Me-g.x),me>1.2?3.3:me>.4?1.2:0,8),m=Pt(m,0,10,J),(me<.45||he<.9||ne>9)&&(L(Q?"pose":"invite",te),O(te),_=te,n(Q?o+" prend la pose avec Marlow. Clic !":M?o+" veut encore jouer ! Attrape-le !":"Voici "+o+", le copain de Marlow ! Il veut jouer \xE0 chat : attrape-le !",3.2))}else if(v==="pose"){Oe=1;let Me=xe.x-Math.sin(j)*.36-Math.cos(j)*.14,Ne=xe.z+Math.cos(j)*.36-Math.sin(j)*.14,me=_t(g.x,g.z,Me,Ne);me>.1?R(J,Math.atan2(Ne-g.z,Me-g.x),me>1?2:me*1.6,9):R(J,j,0,7),m=Pt(m,0,8,J),he>6&&L("idle",te)}else if(v==="invite")R(J,oe,0,10),m=Pt(m,1,8,J),Oe=1,ne>1.4&&!Q&&(L("flee",te),w=Math.random()<.5?-1:1);else if(v==="flee"){Oe=1;let Me=he<3.4?3.3:he<7?2:0;R(J,Me?F(xe):oe,Me,Me>2.5?7:10),m=Pt(m,Me?0:1,Me?10:5,J),he<.7&&(L("caught",te),O(te),M++,n("Touch\xE9 ! \xC0 "+o+" de t\u2019attraper\u2026 Sauve-toi en courant (Maj) !",3))}else v==="caught"?(R(J,oe,0,10),Oe=1,y=Math.pow(Math.max(0,Math.sin(ne*7.5)),.8)*.055*Math.max(0,1-ne/1.4),ne>1.5&&L("chase",te)):v==="chase"?(Oe=1,R(J,oe,he>.5?2.6:0,8),m=Pt(m,0,10,J),he<.6&&ne>.6?(L("tagged",te),O(te),n(o+" t\u2019a attrap\xE9 ! Il est trop content.",2.6)):ne>9&&(L("tired",te),n(o+" est tout essouffl\xE9. Bien jou\xE9, Marlow !",2.8))):v==="tagged"?(R(J,oe,0,10),Oe=1,y=Math.pow(Math.max(0,Math.sin(ne*7.5)),.8)*.055*Math.max(0,1-ne/1.4),ne>1.6&&L("invite",te)):v==="tired"&&(R(J,oe,0,6),ne>2.2&&(L("idle",te),_=te));v!=="caught"&&v!=="tagged"&&(y=Pt(y,0,12,J)),h.charge=m*.7;let z=e.height(g.x,g.z);a.position.set(g.x,z+y+.003,g.z),a.rotation.set(0,-x,-.2*m),r.update(J,p,y>.01,s?s.position.distanceTo(a.position):9,h),c.position.set(g.x,z+.012,g.z),c.rotation.y=-x,c.material.opacity=.42-y*2,l.visible=he<6&&(v==="idle"||v==="invite"),l.position.set(g.x,z+.6,g.z);let Qe=te-C;u.visible=Qe<1.3,u.visible&&(u.position.set(g.x,z+.55+.25*Qe,g.z),u.material.opacity=1-Qe/1.3)}return{update:ie,call(){T=!0},state:()=>v,position:()=>({...g}),rounds:()=>M,name:o}}async function dd(i,e){if(typeof createImageBitmap=="function")try{let t=await po("textures/"+i+".webp"),n={colorSpaceConversion:"none",premultiplyAlpha:"none"},r=await createImageBitmap(new Blob([t],{type:"image/webp"}),n),o=(i.endsWith("-relief")?640:i.endsWith("-ombre")?1280:1024)/Math.max(r.width,r.height);if(!e||o>=1)return r;try{let a=await createImageBitmap(r,{...n,resizeWidth:Math.round(r.width*o),resizeHeight:Math.round(r.height*o),resizeQuality:"high"});return r.close(),a}catch{return r}}catch{}return new Qs().loadAsync(await Zf(i))}async function xu(i,e){return i.has(e)||i.set(e,(async()=>{let t=new Yt(await dd(e,i.eco));return t.userData.eco=i.eco,t.needsUpdate=!0,t.colorSpace=e.endsWith("-relief")?mn:gt,t.flipY=!1,t.anisotropy=i.eco?2:4,t.wrapS=t.wrapT=Tr,t})()),i.get(e)}var v_={PierreJaumont_Cathedral:["jaumont",16774881,4.35],PierreJaumont_Carved:["jaumont",16772564,2.7],PierreJaumont_Town:["cathedral",16775155,5.5],PierreJaumont_Civic:["jaumont",16511189,3.8],Jaumont_Interior:["jaumont",16117215,3.4],VerdigrisCopper:["copper",15859692,3.9],Paving_Limestone:["paves",16777215,3.12],Paving_Porphyry:["porphyry",15263988,2.95],MetzAsphalt_Road:["paves",9935265,3.35],Terrain_IGN_Ortho:["limestone",12038299,3.2],NaveFloor_Checkerboard:["limestone",16777215,3.8],TerracottaRoof_Messin:["lorraine",16770777,4.8],SlateRoof_Messin:["slate",13886975,3.8],DarkOakDoor:["oak",16770244,2.8],ChoirOak_Dark:["oak",16765866,1.98],StainedGlass_Ext:["metz",15459574,0],WestRose_Hermann:["rose",16580351,0],ClockBlue:["clock",16777215,0],OrganPipes_Tin:[null,12039339],FallenLeaf_Autumn:[null,13732933],FlagTex_France:[null,16777215],FlagTex_Lorraine:[null,16566088],FlagTex_EU:[null,2703242],FlagTex_Metz:[null,16776436],MetzFlagWhite:[null,16777215],MetzFlagBlack:[null,1513504],WindowGlass_Civic:[null,5534341],WindowGlass_RealClear:[null,4020328],Interior_LinenCurtain:[null,11834219],Interior_RoomDark:[null,2368050],GildedGold:[null,15049549],LiturgicalGold:[null,15644765],AwningBurgundy:[null,9711409],AwningCream:[null,16768928],MessinPlaster_Warm:[null,14204052],LampGlobe_Warm:[null,16768927],ZincFlashing:[null,6648694],PatinaBronze:[null,4741194],WroughtIron:[null,2765363],ShutterOffWhite:[null,13355178],Pedestrian_European:[null,16777215],BelfryLouvers_Dark:[null,3549988],CandleWax_Lit:[null,16771763],AltarLinen_White:[null,16772559],ChairRush_Woven:[null,14262628],RomanPorphyry:[null,8928050],outdoor_table_chair_set_01_chair:[null,10042418],outdoor_table_chair_set_01_table:[null,16570787]},Qr=i=>i.startsWith("Glass_")||i.startsWith("StainedGlass")||i.startsWith("WestRose"),pd=i=>/Paving_|Terrain_|NaveFloor|MetzAsphalt/.test(i),Dl=i=>/LampGlobe|CandleWax/.test(i);async function __(i,e,t,n,r){let o=i.startsWith("Glass_")?[i.includes("Gothic")?"bousch":i.split("_")[1].toLowerCase(),16777215,0]:v_[i]||["jaumont",16773079,2.8],[a,c,l=0]=o,u=/Gold|PatinaBronze|WroughtIron|Oak|Verdigris|OrganPipes/.test(i)?new pt({color:c,vertexColors:!0,side:ft,flatShading:!0,shininess:27,specular:i.includes("Gold")?16374920:3748917}):new On({color:c,vertexColors:!0,side:ft,flatShading:!0});u.name=i,a&&(u.map=await xu(t,a));let h=a==="paves"||a==="jaumont"?await xu(t,a+"-relief"):null;Qr(i)&&(u.emissiveMap=u.map);let f=i==="NaveFloor_Checkerboard",d=pd(i);d&&!f&&u.color.multiplyScalar(1.34);let g=Qr(i)&&!r.interior?"lancet":f?"aisle":d?"street":a==="oak"?"timber":i.startsWith("WindowGlass")?"glass":i==="ChairRush_Woven"?"seat":i==="FlagTex_France"||i==="FlagTex_Metz"?"flag-"+i:a==="jaumont"||a==="cathedral"?"jaumont":l?"stone":null;return zf(u,i,e,h,r,n,l,g),u}function y_(i,e){let t=new at,n=e(Uint16Array,i.v),r=e(Uint8Array,i.ao),s=new Float32Array(n.length),o=new Uint8Array(s.length),a=Qr(i.m)||Dl(i.m),c=i.m==="Pedestrian_European",l=c?new Ie:null,u=[4350052,8208952,9334852,3425369,5654370,6055497,9585463,9660743][Math.floor(Math.abs(i.o[0]*137))%8];for(let d=0;d<s.length;d+=3){for(let x=0;x<3;x++)s[d+x]=i.o[x]+i.s[x]*n[d+x];let g=a?255:Math.round(52+r[d/3]*.796);if(o[d]=g,o[d+1]=g,o[d+2]=Math.min(255,g+3),c){let x=n[d+1]/65534,p=x<.05?2300700:x<.33?3358796:x<.793?u:x<.843?6957607:x<.948?12816240:4797227;l.set(p),o[d]=l.r*g,o[d+1]=l.g*g,o[d+2]=l.b*g}}t.setAttribute("position",new bt(s,3)),t.setAttribute("color",new bt(o,3,!0)),i.uv&&t.setAttribute("uv",new bt(Float32Array.from(e(Int16Array,i.uv),d=>d/1024),2));let h=e(i.short?Uint16Array:Uint32Array,i.i);for(let d=1;d<h.length;d++)h[d]+=h[d-1];t.setIndex(new bt(h,1)),t.computeVertexNormals();let f=t.getAttribute("normal");return t.setAttribute("normal",new bt(Int8Array.from(f.array,d=>Math.round(d*127)),3,!0)),t.computeBoundingSphere(),t}async function vu(i,e,t,n,r="auto"){let s=gi[i],o=new ht,a={value:0},c=new Map,l=new Map;l.eco=r==="eco";let u=0;async function h(v){let b=v==="eco",S=++u;l.eco=b;for(let[A,C]of l){let _=await C;if(S!==u)return;if(_.userData.eco===b)continue;let M=await dd(A,b);if(S!==u){M.close?.();return}let T=_.image;_.dispose(),_.image=M,_.userData.eco=b,_.anisotropy=b?2:4,_.needsUpdate=!0,T.close?.()}}let[{data:f,a:d},g,x]=await Promise.all([mi(s.name),$f(s.name),Jf(o,s.name,a,v=>xu(l,v))]),p=[...new Set(f.groups.map(v=>v.m))];await Promise.all(p.map(async v=>c.set(v,await __(v,a,l,n,x))));for(let v of f.groups){let b=y_(v,d),S=new Je(b,c.get(v.m));S.name=v.m,S.castShadow=!pd(v.m)&&!Dl(v.m)&&!Qr(v.m),S.receiveShadow=!Dl(v.m)&&!Qr(v.m),S.matrixAutoUpdate=!1,o.add(S)}sd(o,f.trees,x.tick);function m(v){a.value=[0,.18,1][v];for(let[b,S]of c){let A=[0,.07,.63][v];Qr(b)&&S.emissive.set(16775139).multiplyScalar(i?1.05:[.29,1.22,5.63][v]),Dl(b)&&S.emissive.set(16759648).multiplyScalar(i?2:.15+3.4*A),b.includes("RoomDark")&&S.emissive.set(16760182).multiplyScalar(A*.72)}}function y(){u++;let v=new Set,b=new Set,S=new Set;o.traverse(A=>{A.material&&(v.add(A.material),A.material.map&&S.add(A.material.map),A.geometry&&!A.isSprite&&b.add(A.geometry),A.isInstancedMesh&&A.dispose())});for(let A of b)A.dispose();for(let A of v)A.dispose();for(let A of S)A.dispose();for(let A of l.values())A.then(C=>{S.has(C)||C.dispose(),C.image?.close?.()});c.clear(),l.clear(),o.clear()}let w={id:i,root:o,nav:g,time:m,detail:h,dispose:y,frame:x.frame,mode:t,birds:null,trees:f.trees||[]};return w.flock=()=>w.birds??=od(o,g),w.friend=(v,b,S,A)=>w.ozzy??=fd(o,g,v,b,S,A),w.setMode=v=>{if(!(w.pickups&&w.mode===v)){if(w.pickups){let b=new Set;for(let S of w.pickups.items)o.remove(S.g),S.g.traverse(A=>{A.material&&b.add(A.material),A.geometry&&!A.isSprite&&b.add(A.geometry)});for(let S of b)S.dispose();w.pickups.dispose()}w.mode=v,w.pickups=rd(w,i,e,v)}},w.setMode(t),w}function md({data:i,a:e},t,n,r){let s=new at,o=e(Int16Array,i.p),a=o.length/3,c=e(Uint8Array,i.rgb),l=e(Uint8Array,i.w),u=e(Uint8Array,i.j),h=new Float32Array(o.length),f=new Uint8Array(4*a),d=new Uint8Array(4*a),g=Float32Array.from({length:256},(y,w)=>new Ie().setRGB(w/255,w/255,w/255,gt).r);for(let y=0;y<o.length;y++)h[y]=g[c[y]];for(let y=0;y<a;y++)f[4*y]=u[2*y],f[4*y+1]=u[2*y+1],d[4*y]=255-l[y],d[4*y+1]=l[y];s.setAttribute("position",new bt(Float32Array.from(o,y=>y/6e4),3)),s.setAttribute("normal",new bt(e(Int8Array,i.n),3,!0)),s.setAttribute("color",new bt(h,3)),s.setAttribute("skinIndex",new bt(f,4)),s.setAttribute("skinWeight",new bt(d,4,!0));let x=0,p=new(a<65536?Uint16Array:Uint32Array)(i.parts.reduce((y,w)=>y+w[1],0));for(let[y,w]of i.parts.entries())p.set(e(Uint32Array,w),x),s.addGroup(x,w[1],y),x+=w[1];s.setIndex(new bt(p,1));let m=new Ps(s,t);return m.name="Marlow",m.frustumCulled=!1,m.bind(r,new qe),n.add(m),m}async function _u(){let i=await mi("chiot"),{data:e,a:t}=i,n=new ht,r=e.bones.map(D=>{let F=new Nr;return F.name=D[0],F.position.fromArray(D,2),F});for(let D=r.length-1;D>=0;D--){let F=e.bones[D][1],R=r[D];F===-1?n.add(R):(R.position.sub(r[F].position),r[F].add(R))}n.updateMatrixWorld(!0);let s=new Ds(r),o=[new pt({vertexColors:!0,side:ft,specular:1052173,shininess:13}),new pt({vertexColors:!0,side:ft,specular:6117473,shininess:65}),new At({vertexColors:!0,side:ft})],a=md(await mi("chien"),o,n,s),c=md(i,o,n,s);c.visible=!1,o[0].onBeforeCompile=D=>{D.fragmentShader=D.fragmentShader.replace("#include <opaque_fragment>",`
      float silk = pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.8);
      outgoingLight += vec3(.034,.031,.033)*silk*(.55+.45*max(normal.y,0.));
      #include <opaque_fragment>
    `)};let l=e.clips.map(([D,F])=>({n:D,poses:Float32Array.from(t(Int16Array,F),R=>R/3e4)})),u=r.length,h=new B,f=h.clone(),d=new Wt,g=d.clone(),x=1.18,p=0,m=0,y=0,w=0,v=0;function b(D,F,R){if(R<=.001)return;let{n:O,poses:U}=l[D],V=O*(F%1),Z=V%1,ie=Math.floor(V)*10*u,J=(Math.floor(V)+1)%O*10*u;for(let te of r)te.position.lerp(h.fromArray(U,ie).lerp(f.fromArray(U,J),Z),R),te.quaternion.slerp(d.fromArray(U,ie+3).normalize().slerp(g.fromArray(U,J+3).normalize(),Z),R),te.scale.lerp(h.fromArray(U,ie+7).lerp(f.fromArray(U,J+7),Z),R),ie+=10,J+=10}let S=(D,F,R)=>zt.smoothstep(R,D,F),A=(D,F,R)=>zt.lerp(D,F,R),C=r.find(D=>D.name==="Tete"),_=r.filter(D=>D.name.startsWith("Oreille_")),M=Object.fromEntries(r.map(D=>[D.name,D])),T=["_AV_G","_AV_D","_AR_G","_AR_D"].map((D,F)=>{let[R,O,U,V]=["Haut","Coude","Jarret","Patte"].map(Z=>M[Z+D]);return{hip:R,knee:O,ankle:U,paw:V,front:F<2,reference:[R,O,U,V].map(Z=>Z.position.clone())}});function P(){let D=M.Dos,F=.49;D.position.set(-.006,.161+.0014*Math.sin(x*2.7),0),D.rotation.set(0,0,F),M.Collerette.rotateZ(-.29),C.rotateZ(-.2+.045*Math.sin(x*1.6)),M.Panache.rotateZ(-.42);for(let{hip:R,knee:O,ankle:U,paw:V,front:Z,reference:ie}of T){let[J,te,xe,ue]=ie;R.position.copy(J),O.position.copy(te),U.position.copy(xe),V.position.copy(ue);let Y=h.copy(J).applyQuaternion(D.quaternion).add(D.position),j=(Z?.115:-.075)-Y.x,Q=(Z?.046:.0635)-Y.y,he=Math.hypot(j,Q),oe=te.length(),ne=xe.length(),Oe=Math.atan2(Q,j)+(Z?-1:1)*Math.acos(zt.clamp((he*he+oe*oe-ne*ne)/(2*he*oe),-1,1)),z=Math.atan2(Q-oe*Math.sin(Oe),j-oe*Math.cos(Oe)),Qe=Oe-Math.atan2(te.y,te.x),Me=z-Math.atan2(xe.y,xe.x);R.rotation.set(0,0,Qe-F),O.rotation.set(0,0,Me-Qe),U.rotation.set(0,0,-Me),V.rotation.set(0,0,0)}}function L(D,F,R,O,U){let V=1-Math.exp(-D*20);y=A(y,S(0,.37,F),V),v=A(v,S(.63,1.53,F),V),w=A(w,S(1.95,3.8,F),V),m=A(m,Number(R),V);let Z=A(A(.18/.55,.24/.38,v),.28/.22,w);if(p=(p+D*F/Z)%1,x+=D,b(0,x/5,1),b(1,p,y),b(2,p,v*y),b(3,p,w*y),b(4,x*1.5,m),U?.sitting&&P(),U){C.rotateZ((U.lookUp?.26:0)-U.charge*.31+U.bounce*2.7);for(let ie of _)ie.rotateZ(U.charge*-.59+U.bounce*2.7)}a.visible=O<1.5,c.visible=!a.visible}return{root:n,update:L,materials:o}}var yu=["Jour","Couchant","Nuit"],M_=[[4430042,12638691,16770748,12705279,12296852,3.18,1.6,[-52,96,60]],[5072277,16166026,16753498,11122925,10512483,4,1.55,[-98,39,35]],[330789,2439272,8429039,6651597,6701385,.96,.91,[50,99,66]]];function b_(){let i=new Qt({uniforms:{topSky:{value:new Ie},lowSky:{value:new Ie},sol:{value:new B},night:{value:0},elapsed:{value:0},dusk:{value:0}},side:Zt,depthWrite:!1,depthTest:!0,toneMapped:!1,vertexShader:`varying vec3 dir;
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
  }`}),e=new Je(new on(160,28,14),i);return e.renderOrder=8,e.frustumCulled=!1,e}function gd(i,e){let t=b_(),n=new eo,r=new Gr,s=new Gr(16772571,.42);s.position.set(1,1,0),i.add(t,n,r,r.target,s),r.castShadow=!0;let o=r.shadow;function a(l){let u=Math.min(l==="hd"?3072:l==="eco"?1024:2048,e.capabilities.maxTextureSize);u!==o.mapSize.x&&(o.map&&(o.map.dispose(),o.map=null),o.mapSize.setScalar(u),e.shadowMap.needsUpdate=!0)}a("auto"),o.normalBias=.027,o.bias=-14e-5,e.shadowMap.enabled=!0,e.shadowMap.type=Ca,e.shadowMap.autoUpdate=!1;function c(l,u){let h=l.id===1,[f,d,g,x,p,m,y,w]=M_[u],v=t.material.uniforms;t.visible=!h,v.topSky.value.set(f),v.lowSky.value.set(d),v.sol.value.set(...w).normalize(),v.night.value=+(u===2),v.dusk.value=+(u===1),h?(i.background=new Ie(5523779),i.fog=new Dr(9539490,.0069),n.color.set(12638207),n.groundColor.set(11835527),n.intensity=1.24,r.position.set(-35,64,-104),r.target.position.set(0,0,0),r.color.set(16769452),r.intensity=1.21,r.castShadow=!1,s.intensity=.47,s.color.set(13164031)):(i.background=null,i.fog=new Dr(d,u===2?.0105:.0054),n.color.set(x),n.groundColor.set(p),n.intensity=y,r.color.set(g),r.intensity=m,r.target.position.set(-29,14,24),r.position.copy(v.sol.value).multiplyScalar(161).add(r.target.position),Object.assign(o.camera,{left:-90,right:90,bottom:-83,top:92,near:1,far:321}),o.camera.updateProjectionMatrix(),r.castShadow=!0,s.color.set(u===2?11192319:16770758),s.intensity=u===2?.28:.3),l.time(u),e.shadowMap.needsUpdate=!0}return{apply:c,detail:a,center(l,u){t.position.copy(l),t.material.uniforms.elapsed.value=u}}}function xd(){let i,e,t,n,r,s,o,a=!1,c=.48,l=!1,u=!1,h=!1,f=0,d=-3,g=-30,x=-4,p=null,m=new Map;function y(){if(!i)return;let T=i.currentTime;e.gain.setTargetAtTime(a&&!document.hidden?c*(u?.3:1):0,T,.046),t&&n&&(t.gain.setTargetAtTime(l?0:.32,T,.36),n.gain.setTargetAtTime(l?.26:0,T,.46),s.gain.setTargetAtTime(l?.205:.032,T,.3))}function w(T){c=Math.max(0,Math.min(1,T)),y()}function v(T){let P=i.createBufferSource(),L=i.createGain();return L.gain.value=0,P.buffer=m.get(T),P.loop=!0,P.connect(L),L.connect(e),P.start(),L}async function b(){let T=["yip","woof","big","step0","step1","step2","step3","hic","mould","gliss","square","nave","stone"];await Promise.all(T.map(async P=>{let L=await po("audio/"+P+".wav");m.set(P,await i.decodeAudioData(L.buffer.slice(L.byteOffset,L.byteOffset+L.byteLength)))})),r=i.createConvolver(),r.normalize=!0,r.buffer=m.get("stone"),s=i.createGain(),r.connect(s),s.connect(e),t=v("square"),n=v("nave"),h=!0,y()}function S(T,P,L=1,D=0,F=0){if(!a||!h||u||document.hidden||i.state!=="running")return;let R=i.createBufferSource(),O=i.createGain(),U=i.createStereoPanner();R.buffer=m.get(T),R.playbackRate.value=L,O.gain.value=P,U.pan.value=F,R.connect(O),O.connect(U),U.connect(e),U.connect(r),R.start(i.currentTime+D)}function A(){if(!i){let T=window.AudioContext||window.webkitAudioContext;if(!T)return!1;i=new T({latencyHint:"interactive"}),e=i.createGain(),e.gain.value=0,o=i.createDynamicsCompressor(),o.threshold.value=-14,o.ratio.value=4,o.knee.value=7,o.attack.value=.005,o.release.value=.155,e.connect(o),o.connect(i.destination),b().catch(()=>{a=!1,y(),document.getElementById("sound").title="Son indisponible"}),document.addEventListener("visibilitychange",y)}return i.resume().catch(()=>{}),a=!a,y(),a}function C(T){if(!i||i.currentTime-d<.103)return;d=i.currentTime,f=(f+1)%4;let P=(T>=2?.29:.147*T)*[1.13,.77,1.22,.81][f];S("step"+f,P,.78+Math.random()*.18,0,f%2?.13:-.13)}function _(T){!i||i.currentTime-x<.34||(x=i.currentTime,T?(S("big",.86,.93),S("woof",.7,.96,.275,-.08)):S(l?"yip":"woof",.59,1.01+Math.random()*.046))}function M(){!i||i.currentTime-g<9.5||(g=i.currentTime,S("hic",.38,1.05+Math.random()*.12,.02,.08))}return{toggle:A,level:w,step:C,bark:_,hic:M,clang(){S("mould",.54,.87),S("mould",.136,1.075,.23)},medal(T){S("gliss",T===6?.54:.335,[.74,.81,.9,.76,.82,.96][T-1]||.84)},jump(){S("step2",.195,.94)},pal(){S("yip",.3,1.24+Math.random()*.08,0,.12)},peep(T){T>0&&S("yip",T,1.34+Math.random()*.1,0,.1)},friend(T){S("woof",T?.46:.4,T?.74:.9,0,T?-.1:.1)},snore(T){if(!a||!h||u||document.hidden||i.state!=="running"||T<=0)return;let P=i.currentTime;if(!p){p=i.createBuffer(1,Math.floor(i.sampleRate*1.4),i.sampleRate);let U=p.getChannelData(0);for(let V=0;V<U.length;V++)U[V]=Math.random()*2-1}let L=i.createBufferSource(),D=i.createOscillator(),F=i.createGain(),R=i.createBiquadFilter(),O=i.createGain();L.buffer=p,D.type="sawtooth",D.frequency.setValueAtTime(58,P),D.frequency.linearRampToValueAtTime(72,P+1.1),F.gain.value=.5,R.type="lowpass",R.frequency.value=360,R.Q.value=5,O.gain.setValueAtTime(0,P),O.gain.linearRampToValueAtTime(T,P+.55),O.gain.linearRampToValueAtTime(0,P+1.25),D.connect(F),F.connect(R),L.connect(R),R.connect(O),O.connect(e),O.connect(r),L.start(P),L.stop(P+1.4),D.start(P),D.stop(P+1.4)},place(T){l=T,y()},pause(T){u=T,y()},isOn:()=>a,loaded:()=>h}}function vd(i,e){let t=new Set,n=(...p)=>p.some(m=>t.has(m)),r={Space:"jump",KeyR:"reset",KeyT:"light",KeyM:"sound",KeyF:"portrait",KeyC:"follow",KeyI:"warp",KeyH:"menu",Escape:"menu",KeyP:"places",KeyV:"eyes",KeyB:"bench",KeyG:"hide",KeyO:"ozzy",Enter:"shoot",NumpadEnter:"shoot"},s=["KeyZ","KeyW","KeyS","KeyA","KeyQ","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight","ControlLeft","ControlRight"],o=null,a=null,c=0,l=0,u=document.querySelector("#stick"),h=document.querySelector("#pad"),f=document.querySelector("#hop");function d(){c=0,l=0,o=a=null,u.style.transform="",t.clear(),e.bark(!1)}window.addEventListener("keydown",p=>{if(p.metaKey||p.altKey||e.paused())return;if(p.code==="Escape"&&e.hidden()){p.preventDefault(),e.hide();return}if(p.target instanceof HTMLSelectElement||p.target instanceof HTMLInputElement&&p.code.startsWith("Arrow"))return;let m=p.key.toLowerCase()==="m"?"KeyM":p.code;if(m==="KeyE"&&!e.welcome()){p.preventDefault(),p.repeat||e.bark(!0);return}p.target instanceof HTMLButtonElement&&(m==="Enter"||m==="Space")&&(e.welcome()||p.target.matches(":focus-visible"))||e.welcome()&&(m==="Enter"||m==="Space"||s.includes(m)&&!m.startsWith("Shift")&&!m.startsWith("Control"))&&(p.preventDefault(),e.start(),!s.includes(m))||(r[m]?(p.preventDefault(),p.repeat||e[r[m]]()):s.includes(m)&&(p.preventDefault(),t.add(m)))}),window.addEventListener("keyup",p=>{t.delete(p.code),p.code==="KeyE"&&e.bark(!1)}),window.addEventListener("blur",d),document.addEventListener("visibilitychange",()=>{d(),document.hidden&&!e.paused()&&!e.welcome()&&e.menu()}),i.addEventListener("pointerdown",p=>{e.paused()||e.welcome()||(i.focus({preventScroll:!0}),i.setPointerCapture(p.pointerId),o={x:p.clientX,y:p.clientY,x0:p.clientX,y0:p.clientY,id:p.pointerId,moved:!1})}),i.addEventListener("pointerup",p=>{e.hidden()&&o?.id===p.pointerId&&!o.moved&&Math.hypot(p.clientX-o.x0,p.clientY-o.y0)<6&&e.hide()}),i.addEventListener("contextmenu",p=>p.preventDefault()),i.addEventListener("pointermove",p=>{!o||o.id!==p.pointerId||(Math.hypot(p.clientX-o.x0,p.clientY-o.y0)>=6&&(o.moved=!0),e.look((p.clientX-o.x)*.006,(p.clientY-o.y)*.005),o.x=p.clientX,o.y=p.clientY)}),i.addEventListener("lostpointercapture",()=>{o=null}),i.addEventListener("wheel",p=>{p.preventDefault(),!e.paused()&&!e.welcome()&&e.zoom(vt(p.deltaY,-240,240)*.0026)},{passive:!1});function g(p){if(p.pointerId!==a)return;let m=h.getBoundingClientRect(),y=(p.clientX-m.left-m.width*.5)/44,w=(p.clientY-m.top-m.height*.5)/44,v=1/Math.max(1,Math.hypot(y,w));c=y*v,l=-w*v,u.style.transform="translate("+c*36+"px,"+-l*36+"px)"}h.addEventListener("pointerdown",p=>{p.preventDefault(),a=p.pointerId,h.setPointerCapture(p.pointerId),g(p)}),h.addEventListener("pointermove",g),h.addEventListener("lostpointercapture",()=>{c=l=0,a=null,u.style.transform=""}),f.addEventListener("pointerdown",p=>{p.preventDefault(),e.jump()});let x=document.getElementById("bark");x.addEventListener("pointerdown",p=>{p.preventDefault(),x.setPointerCapture(p.pointerId),e.bark(!0)});for(let p of["pointerup","pointercancel","lostpointercapture"])x.addEventListener(p,()=>e.bark(!1));return x.addEventListener("keydown",p=>{(p.code==="Space"||p.code==="Enter")&&!p.repeat&&e.bark(!0)}),x.addEventListener("keyup",p=>{(p.code==="Space"||p.code==="Enter")&&e.bark(!1)}),{clear:d,read(){let p=Number(n("KeyZ","KeyW","ArrowUp"))-Number(n("KeyS","ArrowDown"))+l,m=Number(n("KeyD"))-Number(n("KeyQ","KeyA"))+c,y=Number(n("ArrowRight"))-Number(n("ArrowLeft")),w=Math.hypot(p,m),v=a!=null?4.2*vt((w-.07)/.93,0,1):n("ShiftRight","ShiftLeft")?4.2:n("ControlLeft","ControlRight")?.6:1.8;return{forward:p,right:m,turn:y,speed:w>.07?v:0}}}}var Pi=(...i)=>new B(...i),Ul=Math.PI;function Ii(i,e=0,t=0,n=0){let r=new ht;return r.position.set(e,t,n),i.add(r),r}function S_(i,e,t=13,n=9){let r=new zr(i.map(l=>Pi(...l))),s=r.computeFrenetFrames(t,!1),o=[],a=[];for(let l=0;l<=t;l++){let u=l/t*(e.length-1),h=Math.floor(u),f=zt.lerp(e[h],e[Math.min(e.length-1,h+1)],u-h),d=r.getPointAt(l/t);for(let g=0;g<n;g++){let x=Ul*2*g/n,p=d.clone().addScaledVector(s.normals[l],Math.cos(x)*f).addScaledVector(s.binormals[l],Math.sin(x)*f);if(o.push(...p.toArray()),l){let m=(l-1)*n+g,y=(l-1)*n+(g+1)%n;a.push(m,y,m+n,y,y+n,m+n)}}}let c=new at;return c.setAttribute("position",new Ye(o,3)),c.setIndex(a),c.computeVertexNormals(),c}function w_(){let i=new pt({vertexColors:!0,side:ft,specular:2433821,shininess:22}),e=new pt({vertexColors:!0,shininess:76,specular:6446677}),t=new Map,n=new on(1,18,14),r=new on(1,10,7);function s(l,u,h,f=[0,0,0],d=[1,1,1],g=[0,0,0],x=i){let p=t.get(l);p||(p=new Map,t.set(l,p)),p.has(x)||p.set(x,{p:[],c:[],n:[],i:[]});let m=p.get(x),y=m.p.length/3,w=new Ie(Array.isArray(h)?h[0]:h),v=Array.isArray(h)?new Ie(h[1]):null,b=new qe().compose(Pi(...f),new Wt().setFromEuler(new ln(...g)),Pi(...d)),S=new Ke().getNormalMatrix(b),A=Pi(),C=u.attributes.position;for(let _=0;_<C.count;_++){A.fromBufferAttribute(C,_).applyMatrix4(b),m.p.push(A.x,A.y,A.z),A.fromBufferAttribute(u.attributes.normal,_).applyNormalMatrix(S),m.n.push(A.x,A.y,A.z);let M=1+A.y*.119,T=v?w.clone().lerp(v,Math.floor(_/9)/13):w;m.c.push(T.r*M,T.g*M,T.b*M)}for(let _ of u.index.array)m.i.push(_+y);u!==n&&u!==r&&u.dispose()}function o(l,u,h,f,d,g,x=g,p=g,m=[0,0,0],y){s(l,g>.046||x>.05?n:r,u,[h,f,d],[g,x,p],m,y)}function a(l,u,h,f){s(l,S_(h,f),u)}function c(){for(let[l,u]of t)for(let[h,f]of u){let d=new at;for(let[x,p]of[["position",f.p],["color",f.c],["normal",f.n]])d.setAttribute(x,new Ye(p,3));d.setIndex(f.i);let g=new Je(d,h);l.add(g)}t.clear(),n.dispose(),r.dispose()}return{ball:o,add:s,tube:a,build:c,lensMaterial:e}}function T_(i,e,t){let{add:n,tube:r,ball:s}=t,o=Ii(i,e*.135,.065,-.076),a=[e*.39,.34,-.03],c=[0,0,0],l=[e*.165,.092,-.066],u=[[.76,.212,-.09],[.714,.015,-.165],[.56,-.1,-.28],[.39,-.168,-.33],[.137,-.147,-.188],[0,0,0]].map(([f,d,g])=>[f*e,d,g]),h=Pi(...a);for(let f=0;f<u.length-1;f++){let d=[],g=[],p=Pi(...u[f]),m=Pi(...u[f+1]);for(let w=0;w<=8;w++)for(let v=0;v<=8;v++){let b=v/8,S=w/8,A=p.clone().lerp(m,b).lerp(h,.22*Math.sin(Ul*b)),C=h.clone().lerp(A,S);C.z+=.049*Math.sin(Ul*S)*Math.sin(Ul*b),d.push(C.x,C.y,C.z);let _=w*9+v;w&&v&&g.push(_-8-2,_-8-1,_,_-8-2,_,_-1)}let y=new at;y.setAttribute("position",new Ye(d,3)),y.setIndex(g),y.computeVertexNormals(),n(o,y,f===0?16362057:f%2?15693359:15829554)}for(let f of u){let d=h.clone().lerp(Pi(...f),.46);d.z+=.006,r(o,2192465,[a,d.toArray(),f],[.019,.011,.002])}return r(o,2792808,[c,l,a,[.59*e,.341,-.05],u[0]],[.05,.036,.027,.014,.001]),s(o,4896114,...a,.037),r(o,16171097,[a,[e*.442,.412,-.057],[e*.496,.437,-.104]],[.026,.018,.001]),o}function Nl(){let i=w_(),{ball:e,tube:t,lensMaterial:n}=i,r=new ht;r.name="Le Graoully";let s=Ii(r),o=Ii(s,0,.18,.044),a=Ii(o,0,-.076,.155),c=2660456,l=4370025,u=8768361,h=12245875,f=1338205,d=16759873,g=16160294,x=16770730,p=868922,m=4069924,y=[],w=[],v=[],b=Ii(s,0,-.132,-.13),S=Ii(o,0,.025,.165);e(s,c,0,-.078,0,.225,.248,.197),e(s,l,0,-.019,.014,.182,.237,.152),e(s,c,0,.104,.016,.136,.128,.139),e(s,16235086,0,-.105,.077,.185,.207,.142);for(let _=0;_<5;_++){let M=_*.052;e(s,_<2?16768128:16763744,0,-.017-M,.184-.4*Math.pow(M-.066,2)*4,.127+.029*Math.sin(.82*_),.046,.044,[0,0,0])}t(b,c,[[0,0,0],[.01,-.072,-.167],[.18,-.09,-.347],[.302,.038,-.455],[.27,.14,-.48]],[.134,.099,.063,.029,.004]),e(b,g,.289,.115,-.474,.034,.076,.067,[.16,0,.32]);for(let _=0;_<5;_++){let M=_/4;e(b,d,.2*M,.044-.09*M,-.07-.286*M,.028,.075-.039*M,.045,[.48,0,0])}e(o,c,0,.012,0,.224,.205,.191),e(o,l,0,.038,.03,.225,.175,.174),e(o,2652755,0,-.041,.133,.188,.107,.166),e(a,f,0,-.035,.051,.157,.058,.108),e(a,x,0,-.049,.057,.137,.049,.103),e(a,m,0,-.003,.064,.148,.019,.106),e(a,16019817,0,-.001,.112,.085,.016,.06),e(o,6932081,0,-.036,.204,.174,.075,.123),e(o,u,0,-.032,.237,.151,.068,.107),t(o,p,[[-.162,-.067,.214],[-.111,-.093,.272],[0,-.1,.3],[.111,-.093,.272],[.162,-.067,.214]],[.003,.006,.007,.006,.003]),e(s,12793386,0,.033,.013,.204,.041,.178),e(s,16759591,0,.013,.201,.039,.037,.034,void 0,n),e(s,7815963,0,.005,.234,.006,.009,.004),t(s,16734018,[[-.13,.044,.116],[0,.008,.194],[.134,.044,.117]],[.017,.02,.017]);for(let _ of[-1,1]){w.push(T_(s,_,i)),t(o,[14121506,16773024],[[_*.132,.129,.001],[_*.17,.211,-.025],[_*.205,.28,-.091],[_*.208,.301,-.164]],[.076,.059,.034,.001]);for(let L=0;L<3;L++)e(o,L===1?u:c,_*(.205+L*.007),.091-.058*L,-.041,.128-.014*L,.043,.049,[.1,.38*_,(.61-.36*L)*_]);e(o,3512666,_*.14,-.035,.115,.092,.081,.093);let M=.119*_;e(S,1529924,M,.014,-.017,.087,.093,.069),e(S,16773843,M,.014,.001,.079,.084,.062),e(S,11557661,M-.013*_,.013,.046,.054,.062,.032,void 0,n),e(S,1380643,M-.016*_,.016,.057,.047,.056,.029,void 0,n),e(S,16777215,M-.016*_-.011,.041,.084,.014,.015,.008),e(S,16767892,M-.016*_+.019,-.005,.084,.005,.006,.005),t(o,p,[[_*.056,.117,.167],[_*.113,.141,.15],[_*.192,.102,.107]],[.008,.016,.004]),e(o,4955731,_*.061,.007,.305,.037,.027,.022),e(o,2380608,_*.061,.013,.321,.02,.013,.009);for(let L=0;L<3;L++)e(o,16564580,_*(.158+L*.019),-.035+.012*(L%2),.222-.012*L,.009,.009,.005);t(o,16773072,[[_*.12,-.077,.265],[_*.119,-.107,.27],[_*.106,-.128,.261]],[.021,.014,.001]);let T=Ii(s,_*.188,-.029,.056);y.push(T),t(T,c,[[0,0,0],[_*.039,-.068,.064],[_*-.012,-.084,.13]],[.06,.051,.039]),e(T,l,_*-.012,-.084,.126,.055,.05,.047);let P=Ii(s,_*.119,-.231,0);v.push(P),e(P,c,_*.023,0,.008,.086,.093,.093),e(P,l,_*.025,-.054,.084,.078,.055,.101),e(P,h,_*.025,-.078,.102,.068,.034,.074);for(let L=-1;L<=1;L++)e(T,u,_*(-.026+.023*L),-.097,.155,.018,.028,.019),e(P,x,_*(.028+.036*L),-.058,.16+.01*(L===0),.017,.015,.031);for(let L=0;L<6;L++)e(s,L%2?u:h,_*(.205-.014*(L%3)),-.152+.057*(L%3),-.016+.066*Math.floor(L/3),.015,.023,.02)}for(let _=0;_<4;_++)e(o,_%2?g:d,0,.198-_*_*.014,-.076*_+.054,.031,.067,.054,[-.3-_*.19,0,0]);i.build();let A=[-1,1];function C(_,M=0,T=0,P=1,L=0){let D=Math.sin(_*7.6),F=Math.sin(_*3);s.position.y=P*.034*D+M*.119+T*.152+.009*F,s.rotation.z=.047*Math.sin(_*2.2)+M*.056,s.rotation.x=.06*D-.15*M-.28*T,o.rotation.set(.046*Math.sin(_*3.1)+L-.37*M-.25*T,.115*Math.sin(_*2.1),-.09+.13*Math.cos(_*1.52)+T*.32),a.rotation.x=.12+.09*F+.72*M+.58*T,S.scale.y=1-.96*Math.pow(Math.max(0,Math.cos(_*1.91-3)),150)*(1-T),b.rotation.y=.62*Math.sin(_*3.5),b.rotation.x=.25*Math.sin(_*3.8-.6);for(let R=0;R<2;R++){let O=A[R];w[R].rotation.z=O*(-.01+.44*D*(P*.78+.35)+.57*T),w[R].rotation.y=O*(.11+.2*Math.sin(_*7.6+.64)),y[R].rotation.z=O*(-.35+.08*F+.65*M+1.36*T),v[R].rotation.x=-.19+.23*O*Math.sin(_*4.4)+T*.53}}return{root:r,animate:C}}var ji=(...i)=>new B(...i),Fl=i=>document.getElementById(i),go=Math.PI,Tn=(i,e)=>i>=0&&i<e?Math.sin(go*i/e):0,Bl=i=>vt(i,0,1),_d=(i,e,t)=>zt.smoothstep(i,e,t);function A_(i){let e=new ht;i.add(e);let t=new pt({color:10266558,shininess:47,specular:16379342,side:ft}),n=new pt({color:14648392,shininess:38,specular:16770758}),r=new Ys([[0,0],[.15,0],[.18,.047],[.178,.054],[.176,.053],[.148,.005],[0,.005]].map(([f,d])=>new ye(f,d)),112),s=r.attributes.position;for(let f=0;f<s.count;f++){let d=ji().fromBufferAttribute(s,f);if(d.y>.04){let g=1+.031*Math.sin(Math.atan2(d.x,d.z)*28);s.setXYZ(f,d.x*g,d.y,d.z*g)}}r.computeVertexNormals(),e.add(new Je(r,t));let o=new Je(new Sn(.181,.008,8,64),n);o.rotation.x=go/2,o.position.y=.05,e.add(o);let a=[16764744,16746574,1029535,15617605,16774333,8900149],c=new bn(new sn(.032,.086),new At({side:ft}),100);c.frustumCulled=!1,i.add(c);let l=new Ut;for(let f=0;f<c.count;f++)c.setColorAt(f,new Ie(a[f%a.length]));let u=[];for(let f=0;f<3;f++){let d=new Je(new Sn(1,.018,6,40),new At({color:16767603,transparent:!0,opacity:.8,depthWrite:!1}));i.add(d),u.push(d)}function h(f,d,g,x,p,m=!0){for(let[v,b]of u.entries()){let S=(g-v*.075)/(x?.59:.42);b.visible=S>=0&&S<1,b.visible&&(b.position.copy(f).addScaledVector(d,.23+S*(x?1.06:.63)),b.position.y+=.36+S*.24,b.quaternion.setFromUnitVectors(ji(0,0,1),d),b.scale.setScalar(.055+S*(x?.44:.19)),b.material.opacity=1-S)}if(e.visible=m&&p&&g>.24,c.visible=p&&g>.26&&g<3.8,!e.visible&&!(p&&!m))return;let y=Bl((g-.24)/1.01),w=y+.045*Tn(y,1);if(e.position.copy(f).addScaledVector(d,1.14-.5*w),e.position.z+=.13*w,e.position.y+=.83*(1-y)+2.21*y*(1-y)+.011+.078*Tn(g-1.25,.25)+.028*Tn(g-1.5,.16),e.rotation.set(-2*go*y,3*y,-6*go*y-.41*Tn(g-1.25,.26)),e.scale.setScalar(Bl(y*9)),!!c.visible){for(let v=0;v<c.count;v++){let b=v*2.39996,S=Math.max(0,g-.26-v%7*.036),A=.32+v%13*.095;l.position.copy(f).addScaledVector(d,1.47+A*S*Math.cos(b)),l.position.z+=Math.sin(b)*A*S,l.position.y+=Math.max(.026,.85+(1.45+v%14*.159)*S-2.27*S*S),l.rotation.set(b+4*S,7*S+b,9*S),l.scale.setScalar(1-_d(S,1.65,3.06)),l.updateMatrix(),c.setMatrixAt(v,l.matrix)}c.instanceMatrix.needsUpdate=!0}}return h}function yd(i,e,t,n,r,s){let o=new ht;i.add(o);let a=Nl();o.add(a.root);let c=a.root,l=A_(o),u=ji(),h=ji(),f=ji(1,0,0),d=ji(),g=Fl("hic"),x=Fl("bark"),p=Fl("power"),m=Fl("reply"),y=0,w=0,v=-99,b=0,S=-99,A=!1,C=null,_="roam",M=0,T=!1,P="",L=0,D=0,F=1,R=!1,O=Q=>{_=Q},U=()=>_!=="roam";function V(Q,he){m.textContent=Q,m.hidden=!1,D=y+he}function Z(Q,he=.72){P=Q,L=y+he}function ie(){O("roam"),M=D=0,v=S=-99,A=T=R=!1,C=null,m.hidden=x.hidden=g.hidden=!0,p.style.transform="scaleX(0)",b=y+.38,x.classList.remove("hold")}let J=()=>_==="hello"||_==="charge";function te(Q,he,oe){if(!oe){if(T=Q,!Q){M=0;return}if(_==="roam"&&y-v>.55){t.bark(!1),Z("Ouaf\u202F!",.49),v=y;return}if(he){if(_==="hello"&&F===2){O("fit"),v=y,T=!1,t.bark(!1),Z("Wouf\u202F!",.6),x.hidden=!0,V("\xAB\u202FNe bouge plus\u2026\u202F\xBB",1.2);return}_==="hello"&&(O("small"),v=y,t.bark(!1),Z("Wouf\u202F?",.74),x.hidden=!0,V("\xAB Oh, adorable\u202F! Tu sais aussi faire peur\u202F? \xBB",2.45))}}}function xe(Q){if(O("hello"),T=!1,M=0,C=null,f.set(1,0,0),x.querySelector("span").textContent=F===2?"S\u2019asseoir":"Aboyer",x.hidden=!1,F===2){V("\xAB\u202FTu as tout retrouv\xE9\u202F! Assis, Marlow, que je t\u2019\xE9pingle ta cocarde.\u202F\xBB",4.6),v=-99;return}V("\xAB Fais-moi peur, Marlow\u202F! \xC7a arr\xEAtera mon\u2026 HIC\u202F! \xBB",4.2),b=y+.87,v=-99}function ue(Q){if(F===2){let he=[,["\xAB\u202FBien vu\u202F! J\u2019ai tout sem\xE9 en volant au-dessus de Metz. Quelle t\xEAte en l\u2019air\u202F!\u202F\xBB",3.4],["\xAB\u202FBleu marine et orange\u202F: les couleurs des Ambassadogs\u202F!\u202F\xBB",3.4],["\xAB\u202FLa place est fouill\xE9e. Le reste est tomb\xE9 dans la cath\xE9drale\u202F!\u202F\xBB",3.4],["\xAB\u202FLes vitraux brillent, mais pas autant que toi, Marlow.\u202F\xBB",3.2],["\xAB\u202FPlus qu\u2019une pi\xE8ce\u202F!\u202F\xBB",2.2],["\xAB\u202FTout y est\u202F! Rejoins-moi dans le ch\u0153ur pour la c\xE9r\xE9monie.\u202F\xBB",3.6]];he[Q]&&V(...he[Q]);return}Q===1&&V("\xAB Une mirabelle\u202F! J\u2019en avais mis\u2026 HIC\u2026 douze sur ma tarte. \xBB",3.3),Q===2&&V("\xAB \xC0 bien y r\xE9fl\xE9chir, le moule n\u2019\xE9tait pas comestible. \xBB",3.4),Q===3&&V("\xAB Vite, dans la cath\xE9drale\u202F! Je crois que je vais\u2026 HIC\u202F! \xBB",3.3)}function Y(Q,he,oe,ne,Oe,z,Qe,Me,Ne,me,lt){y=he;let de=U();D&&y>D&&(m.hidden=!0,D=0),_==="small"&&y-v>1.31&&(O("charge"),x.hidden=!1,T=!1,x.querySelector("span").textContent="Maintenir pour un gros WOUF",x.classList.add("hold")),_==="charge"&&(M=T?Bl(M+Q/1.12):0,p.style.transform="scaleX("+M+")",M>=.9999&&(O("party"),v=y,S=y,A=!1,n(),t.bark(!0),Z("WOUUUUF\u202F!",.85),m.hidden=x.hidden=!0));let Re=y-v,ot=_==="party";ot&&Re>1.25&&!A&&(A=!0,t.clang(),Z("CLONG\u202F!",.78),V("\xAB Ah, le voil\xE0, mon moule\u202F! \xBB",1.64)),ot&&Re>2.91&&S>=0&&(S=-99,t.hic(),Z("Hic\u202F?",.89),V("Marlow vient d\u2019attraper le hoquet\u2026",1.2)),ot&&Re>4.26&&(O("complete"),m.hidden=!0,s());let We=_==="fit";We&&Re>.9&&!R&&(R=!0,n(),t.medal(6),Z("CLIC\u202F!",.8)),We&&Re>2.3&&Re-Q<=2.3&&V("\xAB\u202FMarlow, Ambassadog officiel de Metz\u202F!\u202F\xBB",2.1),We&&Re>4.6&&(O("complete"),m.hidden=!0,s()),de||f.set(Math.cos(Qe),0,Math.sin(Qe)),F===2?l(z,f,Re-1.4,We,We&&Re>1.4||F===2&&_==="complete",!1):l(z,f,Re,ot,ot||_==="complete"),c.visible=ne||oe&&(!Ne||de),F===1&&!ot&&y>b&&c.visible&&_!=="complete"&&(b=y+3.74,!ne&&!Ne&&(de||Me?.dist<6)&&(t.hic(),Z("HIC\u202F!",.65)));let E=F===1?Tn(y-b+3.74,.34):0,X=ot?Tn(Re-.1,.84):We?.35*Tn(Re-.85,.7):_==="small"?.28*Tn(Re-.08,.54):0;if(ne){me.updateMatrixWorld();let q=lt?1.78:1.62;d.set(lt?.62:.648,lt?.6:.385,.4).unproject(me);let re=d.sub(me.position).normalize();c.position.copy(me.position).addScaledVector(re,q),c.position.y+=.025*Math.sin(y*1.72),c.rotation.y=Math.atan2(-re.x,-re.z)-.48,c.scale.setScalar(lt?.145:Math.min(.291,.195*me.aspect)),a.animate(y,E,0,1,.28)}else if(de)c.position.copy(z),c.position.x+=1.46,c.position.y+=.69+.043*Math.sin(y*1.8),c.rotation.y=-1.2,c.scale.setScalar(lt?.88:.99),a.animate(y,E,X,1,.19);else if(oe&&Me){C!==Me.key&&(u.copy(c.position),h.set(Me.x,Oe.nav.height(Me.x,Me.z)+1.11,Me.z),Me.key>=0&&(h.x+=.43,h.z+=.15),w=y-(C==null?3:0),C=Me.key);let q=Bl((y-w)/2.27);c.position.lerpVectors(u,h,_d(q,0,1)),c.position.y+=.12*Math.sin(y*1.88)+Math.sin(q*go)*Math.min(7,u.distanceTo(h)*.163);let re=z.x-c.position.x,ee=z.z-c.position.z;c.rotation.y=Math.atan2(re,ee),c.scale.setScalar(.94),a.animate(y,E,0,1,.125)}if(g.hidden=ne||y>L||!P,!g.hidden){me.updateMatrixWorld();let q=P==="CLIC\u202F!",re=P.startsWith("C")&&!q,ee=P.startsWith("W")||P.startsWith("O")||P.startsWith("Hic")||q;d.copy(ee?z:c.position),d.y+=ee?.68:re?.28:.65,re&&(d.x-=.62),d.project(me),g.hidden=Math.abs(d.x)>1.05||d.z>1||d.z<-1,g.textContent=P,g.style.left=vt((d.x+1)*50,15,85)+"%",g.style.top=vt((1-d.y)*50,17,75)+"%",g.classList.toggle("loud",ot&&Re<1)}if(We){let q=Re<3.5;return{bounce:q?0:Tn(Re-3.55,.42)*.13,charge:0,lookUp:!0,sit:q,dressed:R,shine:R?Tn(Re-.9,1.3):0}}return{bounce:Tn(Re,ot?.51:.32)*(ot?.16:.054),charge:_==="charge"?M:0,lookUp:U(),dressed:F===2&&_==="complete",shine:0}}function j(Q,he,oe){let ne=oe?1:0,Oe=_==="party"||_==="fit"?.19*Tn(y-v,2.4):0;Q.position.copy(he).add(ji(-.65-ne*1.18,.85+ne*.21,1.91-ne*.23+Oe)),Q.fov=oe?72:Math.max(46,62/Q.aspect),Q.lookAt(he.x+.76,he.y+.54+Oe*.45,he.z),Q.updateProjectionMatrix()}return{root:o,dragon:c,update:Y,press:te,reset:ie,encounter:xe,acting:U,endView:j,collect:ue,ready:J,setLevel:Q=>{F=Q},status:()=>({state:_,charge:M,mould:A,level:F,dressed:R})}}function Md(i,e,t,n){let r=new Mn(256,256,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:ei}),s=new Wi(-1,1,1,-1,.1,15);s.layers.set(3),s.up.set(0,0,-1);for(let d of[t,n])d.traverse(g=>{g.isMesh&&g.layers.enable(3)});let o={value:new B},a={value:new st},c={value:r.texture},l=new At({side:ft,depthTest:!1,depthWrite:!1,fog:!1});l.onBeforeCompile=d=>{d.uniforms.uProjection=o,d.vertexShader=`uniform vec3 uProjection;
`+d.vertexShader.replace("#include <project_vertex>",`
     vec4 ink=modelMatrix*vec4(transformed,1.);
     ink.xz-=uProjection.xz*(ink.y-uProjection.y);
     gl_Position=projectionMatrix * viewMatrix * ink;
   `)};let u=new Ie;function h(d,g,x,p,m,y){if(y){a.value.set(0,0,1,0);return}let[w,v,b]=x?[.12,.14,.29]:[[-.542,.625,.56],[-1.95,.784,.57],[.505,.666,.39]][p],S=m?1.82:p===1?1.37:.99,A=d.x+(m?.7:0);a.value.set(A,d.z,S,b),o.value.set(w,g,v),s.position.set(A,g+5,d.z),s.lookAt(A,g,d.z),s.right!==S&&(s.left=s.bottom=-S,s.right=s.top=S,s.updateProjectionMatrix());let C=i.background,_=i.overrideMaterial,M=e.getRenderTarget(),T=e.getClearAlpha(),P=e.shadowMap.enabled;e.getClearColor(u),i.background=null,i.overrideMaterial=l,e.shadowMap.enabled=!1,e.setClearColor(0,0),e.setRenderTarget(r),e.render(i,s),e.setRenderTarget(M),e.setClearColor(u,T),e.shadowMap.enabled=P,i.overrideMaterial=_,i.background=C}function f(d){d.uniforms.uShadowCenter=a,d.uniforms.uShadowTexture=c,d.fragmentShader=`uniform vec4 uShadowCenter;uniform sampler2D uShadowTexture;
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
     `)}return{draw:h,apply:f}}var E_=[[-34,62.5,.773,0,-1],[-12,62.5,.704,0,-1],[8,62.5,.678,0,-1],[27.6,44.2,.518,-1,0],[27.6,57.2,.68,-1,0]],C_=[[-50.501,2.457,.926,1,0],[-50.501,-2.457,.926,1,0]],zl=[["La cath\xE9drale depuis la place",0,-35,58.4,[-20,32,0],80],["L\u2019h\xF4tel de ville",0,-49,39,[-17,7,78],60],["Le corps de garde",0,-33,44,[29,7,46],54],["La fa\xE7ade ouest",0,-99,1,[-61,21,0],79],["Le portail",0,-79,0,[-61,3,0],69],["Le banc de la place",0,-34,61,null,0],["La grande nef",1,-53,0,[0,9,0],70],["Les vo\xFBtes",1,-36,0,[-34,41,0],79],["Les vitraux",1,-12,-1,[-12,14,-16],68],["La crois\xE9e du transept",1,7,0,[-61,13,0],66],["Le ch\u0153ur",1,8,0,[28,8,2],66],["Une chaise dans la nef",1,-51.5,2.4,null,0]];function Mu(i,e,t){let n;for(let[r,[s,o,a,c,l]]of(i?C_:E_).entries()){let u=_t(e.x,e.z,s,o);if(t!==void 0&&t!==r||n&&n.dist<u)continue;let h=i?0:.507,f=s+h*l-(i?.004:.025)*c,d=o-h*c-(i?.004:.025)*l;n={index:r,x:f,y:a+(i?0:.007),z:d,dist:u,dx:c,dz:l,heading:Math.atan2(l,c),exit:i?[-51.55,Math.sign(o)*1.48]:[f+c*1.35+(r===2?.99:0),d+l*1.35]}}return n}function bd(i,e,t){if(i.clear(e,t))return[e,t];for(let n=.08;n<=3;n+=.08)for(let r=0;r<32;r++){let s=r*Math.PI/16,o=e+n*Math.cos(s),a=t+n*Math.sin(s);if(i.clear(o,a))return[o,a]}throw Error("Point de vue hors de la zone de visite")}function Sd(i,e,t,n,r,s,o,a,c){let l=t&&!n?-t.dz*.875:0,u=t&&!n?t.dx*.875:0,h=e.x+l,f=e.y+(t?.805:1.59),d=e.z+u;i.position.set(h,f,d),i.clearViewOffset(),i.fov=vt(o+(c?13:0),24,96),i.lookAt(a.set(h+Math.cos(r)*Math.cos(s),f-Math.sin(s),d+Math.sin(r)*Math.cos(s))),i.updateProjectionMatrix()}function wd(i,e){let t=i.querySelectorAll("section");zl.forEach(([n,r,s,o,a],c)=>{let l=document.createElement("button");l.dataset.spot=c,l.type="button";let u=document.createElementNS("http://www.w3.org/2000/svg","svg"),h=document.createElementNS(u.namespaceURI,"use");h.setAttribute("href",a?"#pin":"#sofa"),u.append(h),l.append(u,document.createTextNode(n)),l.addEventListener("click",()=>e(c)),t[r].append(l)})}var Vt=[{label:"La cath\xE9drale",zone:0,spot:[-33,52.5],aim:[-30,6,14],tip:"Mets la cath\xE9drale derri\xE8re Marlow."},{label:"L\u2019h\xF4tel de ville",zone:0,spot:[-24,59],aim:[-24,5,67.6],tip:"L\u2019h\xF4tel de ville doit \xEAtre dans la photo."},{label:"Le banc de la place",zone:0,spot:[-12,62],bench:1,tip:"Assieds Marlow sur le banc."},{label:"Avec Arry",zone:0,friend:!0,tip:"Appelle Arry et prenez la pose tous les deux."},{label:"Les vitraux",zone:1,spot:[-12,-10],aim:[-12,6,-15.5],tilt:-.3,tip:"Les vitraux doivent \xEAtre derri\xE8re Marlow."},{label:"Le Graoully dans le ch\u0153ur",zone:1,spot:[14,0],aim:[15.9,1.05,.42],dragon:!0,tip:"Le Graoully doit \xEAtre dans la photo."}],R_="#f6c84c",I_="#1f2c5c";function P_(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d");e.translate(128,128);let t=e.createRadialGradient(0,0,40,0,0,128);t.addColorStop(0,"rgba(255,214,110,.55)"),t.addColorStop(.72,"rgba(255,196,70,.3)"),t.addColorStop(1,"rgba(255,190,60,0)"),e.fillStyle=t,e.fillRect(-128,-128,256,256),e.strokeStyle="#ffe7a3",e.lineWidth=9,e.beginPath(),e.arc(0,0,92,0,7),e.stroke(),e.fillStyle="#ffd25e";for(let[r,s,o,a]of[[0,22,34,28],[-40,-14,13,17],[-15,-42,13,17],[15,-42,13,17],[40,-14,13,17]])e.beginPath(),e.ellipse(r,s,o,a,0,0,7),e.fill();let n=new en(i);return n.colorSpace=gt,n}var Td=i=>"\u2605".repeat(i)+"\u2606".repeat(3-i);function Ad(i){let e=new ht;e.name="Album",i.add(e);let t=new At({map:P_(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),n=new At({color:16766315,transparent:!0,opacity:.18,depthWrite:!1,side:ft,blending:Qn}),r=Vt.map(()=>{let C=new ht,_=new Je(new sn(1.1,1.1).rotateX(-Math.PI/2),t),M=new Je(new hn(.42,.5,2.6,24,1,!0),n);return M.position.y=1.3,C.add(_,M),C.visible=!1,e.add(C),C}),s=Nl();s.root.scale.setScalar(.99),s.root.visible=!1,e.add(s.root);let o=new Map,a=new Map,c=!1,l=0;function u(C,_,M){c=M,l=_,a.clear();for(let[L,D]of Vt.entries()){if(r[L].visible=!1,!M||D.zone!==_||!D.spot)continue;let[F,R]=D.spot;if(!C.nav.clear(F,R))for(let O=.1;O<3&&!C.nav.clear(F,R);O+=.1)for(let U=0;U<24;U++){let V=D.spot[0]+O*Math.cos(U*Math.PI/12),Z=D.spot[1]+O*Math.sin(U*Math.PI/12);if(C.nav.clear(V,Z)){F=V,R=Z;break}}a.set(L,[F,R]),r[L].position.set(F,C.nav.height(F,R)+.02,R)}let[T,,P]=Vt[5].aim;s.root.position.set(T,C.nav.height(T,P)+.72,P),s.root.rotation.y=-1.25,s.root.visible=M&&_===1}function h(C,_){let M=Vt[C];return M.zone!==l?null:M.friend?_?[_.x,_.z]:null:a.get(C)||null}function f(C,_,M){let T=-1,P=null,L=1/0;for(let[D,F]of Vt.entries()){let R=h(D,M);if(!R)continue;let O=_t(_.x,_.z,...R),U=F.friend?3.6:F.bench!=null?2.6:1.7;O<U&&(T<0||!o.has(D))&&(T=D),!o.has(D)&&O<L&&(L=O,P={key:D,x:R[0],z:R[1],dist:O});let V=r[D];F.spot&&(V.visible=c&&!o.has(D),V.children[0].rotation.y=C*.6,V.children[1].material.opacity=.13+.07*Math.sin(C*2.4+D))}return s.root.visible&&s.animate(C,0,0,1,-.15),{near:T,next:P}}let d=new B,g=new B,x=new B,p=992/1116;function m(C,_,M=.92){d.copy(_).project(C);let T=Math.min(1,p/C.aspect),P=Math.min(1,C.aspect/p);return d.z>-1&&d.z<1&&Math.abs(d.x)<M*T&&Math.abs(d.y)<M*P}function y(C,{camera:_,dog:M,face:T,sitting:P,seated:L,golden:D,ozzy:F}){let R=Vt[C],O=[];M.getObjectByName("Tete").getWorldPosition(g);let U;R.bench!=null?U=!!L:R.friend?U=!!F&&m(_,x.set(F.x,g.y-.05,F.z),.95):U=[1,.6,.3].some(ue=>m(_,x.set(R.aim[0],R.aim[1]*ue,R.aim[2]),.95)),U||O.push(R.tip),x.copy(_.position).sub(g),x.y=0,x.normalize();let V=Math.cos(T)*x.x+Math.sin(T)*x.z,Z=_.position.distanceTo(g),ie=m(_,g,.9)&&V>.55&&Z>.6&&Z<7;ie||O.push("Touche l\u2019appareil photo pour voir Marlow de face.");let J=!!P||!!L;J||O.push("Assieds Marlow pour la pose.");let te=Number(U)+Number(ie)+Number(J),xe=D&&te<3&&te>0;return xe&&te++,{stars:Math.max(1,te),tips:O,glow:xe}}function w(C,_,M){let O=document.createElement("canvas");O.width=1080,O.height=1350;let U=O.getContext("2d");U.fillStyle="#fffdf8",U.fillRect(0,0,1080,1350);let V=C.width,Z=C.height,ie=992/1116,J=V,te=V/ie;return te>Z&&(te=Z,J=Z*ie),U.drawImage(C,(V-J)/2,(Z-te)/2,J,te,44,44,992,1116),U.textAlign="center",U.textBaseline="middle",U.fillStyle=I_,U.font="italic 600 54px Georgia,serif",U.fillText(Vt[_].label,1080/2,1222),U.fillStyle=R_,U.font="54px system-ui,sans-serif",U.fillText(Td(M),1080/2-150,1298),U.fillStyle="#8a6a3a",U.font="600 30px system-ui,sans-serif",U.textAlign="left",U.fillText("Marlow \xE0 Metz \xB7 Ambassadog",1080/2-60,1300),O.toDataURL("image/jpeg",.9)}function v(C,_,M){let T=o.get(C);return T&&T.stars>_.stars?!1:(o.set(C,{..._,image:M}),!0)}function b(){o.clear()}return{root:e,mount:u,update:f,score:y,develop:w,keep:v,reset:b,marks:C=>{for(let[_,M]of r.entries())M.visible=C&&c&&!!Vt[_].spot&&Vt[_].zone===l&&!o.has(_)},taken:o,total:()=>[...o.values()].reduce((C,_)=>C+_.stars,0),stars:Td,count:()=>o.size}}function Ed(i,e){let t=i.querySelector("#albumGrid");t.textContent="",i.querySelector("#albumScore").textContent=e.total()+" \xE9toiles sur 18 \xB7 Bravo, Marlow !";for(let[n,r]of Vt.entries()){let s=e.taken.get(n),o=document.createElement("figure");if(s){let c=document.createElement("img");c.src=s.image,c.alt="Photo de Marlow \xB7 "+r.label,o.append(c)}let a=document.createElement("figcaption");if(a.textContent=r.label+(s?" \xB7 "+e.stars(s.stars):""),o.append(a),s){let c=document.createElement("button");c.className="secondary",c.type="button",c.textContent="Enregistrer",c.addEventListener("click",()=>L_(s.image,"marlow-metz-"+(n+1)+".jpg")),o.append(c)}t.append(o)}i.showModal()}async function L_(i,e){try{let n=atob(i.split(",")[1]),r=new Uint8Array(n.length);for(let a=0;a<n.length;a++)r[a]=n.charCodeAt(a);let s=new Blob([r],{type:"image/jpeg"}),o=new File([s],e,{type:"image/jpeg"});if(navigator.canShare?.({files:[o]})){await navigator.share({files:[o],title:"Marlow \xE0 Metz"});return}}catch(n){if(n?.name==="AbortError")return}let t=document.createElement("a");t.href=i,t.download=e,document.body.append(t),t.click(),t.remove()}var Wn=Math.PI,D_={Eddy:[{zone:0,at:[-29.25,29.55],face:0,reach:3.4,where:"derri\xE8re la jardini\xE8re"},{zone:0,at:[1.5,29.55],face:Wn,reach:3.4,where:"derri\xE8re la jardini\xE8re"},{zone:1,at:[-35,-9.3],face:0,where:"derri\xE8re une colonne"},{zone:1,at:[4,9.6],face:Wn,where:"derri\xE8re une colonne du ch\u0153ur"}],Arya:[{zone:0,at:[-12,62.75],face:0,reach:2.2,where:"sous un banc"},{zone:0,at:[8,62.75],face:Wn,reach:2.2,where:"sous un banc"},{zone:1,at:[-30,6.2],face:0,where:"derri\xE8re les chaises"},{zone:1,at:[-48,-6.2],face:Wn,where:"derri\xE8re les chaises"}],Ozzy:[{zone:0,at:[-34,62.75],face:0,reach:2.2,where:"sous un banc"},{zone:0,at:[27.85,44.2],face:Wn/2,reach:2.2,where:"sous un banc"},{zone:1,at:[-17.6,-9.3],face:0,where:"derri\xE8re une colonne"},{zone:1,at:[-44.6,9.6],face:Wn,where:"derri\xE8re une colonne"}]};function U_(i){let e=i.mat(14857073),t=i.mat(15914662),n=i.mat(13342291),r=i.shiny(1380366),s=i.shiny(2758152,110),o=new ht;o.name="Eddy";let a=i.joint(o,0,0,0);a.scale.setScalar(1.5);let c=.215,l=i.joint(a,0,.25,0);i.blob(l,e,0,0,0,.19,.095,.09),i.blob(l,n,-.03,.05,0,.14,.05,.075),i.blob(l,e,.13,0,0,.085,.1,.085),i.blob(l,t,.165,-.055,0,.06,.08,.066),i.blob(l,t,0,-.07,0,.15,.04,.072),i.blob(l,e,.17,.08,0,.07,.09,.072,0,0,-.55);let u=i.joint(l,.22,.145,0);i.blob(u,e,0,.01,0,.07,.064,.064),i.blob(u,e,.075,-.014,0,.068,.038,.042),i.blob(u,t,.078,-.042,0,.05,.022,.036),i.blob(u,r,.134,-.006,0,.018,.015,.022);let h=i.blob(u,i.pink,.1,-.06,0,.026,.008,.018),f=[];for(let x of[-1,1]){i.blob(u,s,.045,.022,x*.036,.012),i.blob(u,i.shine,.055,.027,x*.04,.004);let p=i.joint(u,-.005,.035,x*.058);i.blob(p,n,.012,-.045,x*.008,.036,.062,.018,x*.1),p.userData.side=x,f.push(p)}let d=i.joint(l,-.19,.045,0);i.blob(d,e,-.05,0,0,.065,.028,.03,0,0,.2),i.blob(d,t,-.12,-.03,0,.07,.04,.026,0,0,.45),i.blob(d,t,-.18,-.08,0,.05,.034,.022,0,0,.8);let g=[];for(let[x,p,m]of[[.13,.06,1],[.13,-.06,1],[-.13,.06,0],[-.13,-.06,0]]){let y=i.joint(a,x,c,p);i.blob(y,e,0,-.06,0,.04,.085,.04),i.blob(y,t,-.024,m?-.07:-.05,0,.026,m?.055:.075,.034);let w=i.joint(y,0,-.11,0);i.blob(w,e,0,-.04,0,.032,.055,.031),i.blob(w,t,.012,-.086,0,.036,.02,.032),g.push({hip:y,knee:w,front:!!m})}return{name:"Eddy",fem:!1,dog:o,model:a,body:l,head:u,tail:d,ears:f,legs:g,tongue:h,hipY:c*1.5,bodyY:.25,shade:1.9,tagY:1.05,stride:.36,lie:{front:1.45,rear:1.5}}}function N_(i){let e=i.mat(16183786),t=i.mat(13608328),n=i.mat(11832692),r=i.shiny(8213586,50),s=i.shiny(9414317,110),o=i.shiny(1052688,110),a=new ht;a.name="Arya";let c=i.joint(a,0,0,0);c.scale.setScalar(1.25);let l=.15,u=i.joint(c,0,.2,0);i.blob(u,e,0,0,0,.17,.1,.115),i.blob(u,t,-.05,.06,.025,.1,.055,.085),i.blob(u,n,-.1,.045,-.04,.06,.045,.06),i.blob(u,e,.1,-.01,0,.11,.105,.12),i.blob(u,e,.15,.045,0,.08,.08,.1,0,0,-.3);let h=i.joint(u,.19,.085,0);i.blob(h,e,0,0,0,.1,.088,.105),i.blob(h,e,.085,-.03,0,.046,.046,.082);for(let p of[-1,1])i.blob(h,e,.085,-.062,p*.05,.042,.036,.036),i.blob(h,t,.02,.035,p*.06,.065,.058,.048);i.blob(h,e,.06,.045,0,.045,.05,.03),i.blob(h,t,-.05,.045,0,.055,.05,.08),i.blob(h,r,.132,-.006,0,.02,.017,.036);let f=i.blob(h,i.pink,.105,-.086,0,.026,.008,.022),d=[];for(let p of[-1,1]){i.blob(h,s,.078,.03,p*.056,.014),i.blob(h,o,.089,.031,p*.058,.006);let m=i.joint(h,-.02,.075,p*.088);i.blob(m,n,0,0,0,.04,.026,.026,0,0,-.4),m.userData.side=p,d.push(m)}let g=i.joint(u,-.17,.03,0);i.blob(g,e,-.025,0,0,.035,.024,.024,0,0,.3);let x=[];for(let[p,m,y]of[[.1,.078,1],[.1,-.078,1],[-.11,.072,0],[-.11,-.072,0]]){let w=i.joint(c,p,l,m);i.blob(w,y?e:p<0&&m>0?t:e,0,-.045,0,.046,.066,.046);let v=i.joint(w,0,-.08,0);i.blob(v,e,0,-.03,0,.038,.04,.036),i.blob(v,e,.012,-.058,0,.04,.018,.035),x.push({hip:w,knee:v,front:!!y})}return{name:"Arya",fem:!0,dog:a,model:c,body:u,head:h,tail:g,ears:d,legs:x,tongue:f,hipY:l*1.25,bodyY:.2,shade:1.6,tagY:.72,stride:.26,lie:{front:1.4,rear:-1.35}}}function Cd(i,e){let t=ad(),n=new ht;n.name="Cache-cache",i.add(n);let r=new At({color:1644324,transparent:!0,opacity:.4,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),s=new zn(.2,24).rotateX(-Wn/2),o=jr(b=>{b.font="italic 700 74px Georgia,serif",b.textAlign="center",b.textBaseline="middle",b.lineWidth=10,b.strokeStyle="rgba(30,36,48,.7)",b.fillStyle="#ffffff";for(let[S,A,C,_]of[["z",70,150,.7],["z",128,100,.85],["Z",190,46,1]])b.save(),b.translate(A,C),b.scale(_,_),b.strokeText(S,0,0),b.fillText(S,0,0),b.restore()},256,192,.42);o.visible=!1,n.add(o);let a={Eddy:[-.9,.88],Arya:[.9,.72],Ozzy:[-.25,1.7]},c=[U_(t),N_(t),ld(t)].map(b=>([b.angle,b.near]=a[b.name],b.side=Math.sign(b.angle),b.ground=new Je(s,r.clone()),b.ground.scale.set(b.shade,1,b.shade*.55),b.tag=Rl(b.name),b.tag.visible=!1,b.heart=jr(S=>{S.fillStyle="#ff5a6e",S.font="200px serif",S.textAlign="center",S.textBaseline="middle",S.fillText("\u2665",128,140)},256,256,.22),b.heart.visible=!1,n.add(b.dog,b.ground,b.tag,b.heart),Object.assign(b,{pos:{x:0,z:0},heading:0,spd:0,phase:0,lieAmt:1,hop:0,wag:0,wagPhase:0,breath:Math.random()*9,state:"hidden",since:0,found:!1,spot:null,lastSnore:-9,lookYaw:0,peek:0}),b)),l=null,u=0,h=!1;function f(){let b=[0,1,Math.random()<.5?0:1].sort(()=>Math.random()-.5);for(let[S,A]of c.entries()){let C=D_[A.name].filter(_=>_.zone===b[S]);A.spot=C[Math.floor(Math.random()*C.length)],A.found=!1,A.state="hidden",A.lieAmt=1}}f();function d(b,S,A){for(let C of[1.3,.9,.5]){let _=A+b.angle*1.45,M=S.x+Math.cos(_)*C,T=S.z+Math.sin(_)*C;if(l.clear(M,T)){b.pos.x=M,b.pos.z=T;return}}b.pos.x=S.x,b.pos.z=S.z}function g(b,S,A,C,_){l=b.nav,u=S,h=A;for(let M of c){let T=A&&(M.found||M.spot.zone===S);M.dog.visible=M.ground.visible=T,M.tag.visible=M.heart.visible=!1,T&&(M.found?(d(M,C,_),M.heading=_,M.state="follow",M.lieAmt=0):([M.pos.x,M.pos.z]=M.spot.at,M.heading=M.spot.face,M.state="hidden",M.lieAmt=1),M.spd=0)}}function x(b){let S=null;for(let A of c){if(A.found||!h||A.spot.zone!==u)continue;let C=_t(b.x,b.z,A.pos.x,A.pos.z);(!S||C<S.d)&&(S={p:A,d:C,reach:A.spot.reach??1.7})}return S}let p=()=>c.some(b=>!b.found&&b.spot.zone!==u);function m(b,S,A){if(b.found=!0,b.state="joy",b.since=S,b.heartAt=S,b.leap=null,A&&!l.clear(b.pos.x,b.pos.z)){let C=Math.atan2(b.pos.z-A.z,b.pos.x-A.x);for(let _ of[1.1,.8,.5]){let M=A.x+Math.cos(C)*_,T=A.z+Math.sin(C)*_;if(l.clear(M,T)){b.leap={x0:b.pos.x,z0:b.pos.z,x:M,z:T};break}}}return b.name==="Ozzy"?e.pal():e.friend?.(b.name==="Eddy"),b}function y(b,S,A,C,_=9){if(b.spd=Pt(b.spd,C,C>b.spd?5:8,S),A!=null&&(b.heading=ni(b.heading,A,_,S)),b.spd<.01)return;let M=b.spd*S;l.motion(b.pos,Math.cos(b.heading)*M,Math.sin(b.heading)*M)}function w(b,S,A,C,_){let M=b.lieAmt,T=vt(b.spd*.32,0,.5)*(1-M);b.phase=(b.phase+S*b.spd/b.stride)%1;let P=[0,.5,.5,0];for(let[D,{hip:F,knee:R,front:O}]of b.legs.entries()){let U=(b.phase+P[D])*2*Wn,V=Math.pow(Math.max(0,Math.cos(U)),1.4)*T;F.rotation.z=Math.sin(U)*T+M*(O?b.lie.front:b.lie.rear),R.rotation.z=(O?-1.2:1)*V+M*(O?-.25:b.lie.rear>0?-.9:.5)}b.breath+=S*(_?1.6:C&&b.spd<.5?8:2.4);let L=Math.sin(b.phase*4*Wn)*.006*T;b.model.position.y=-M*b.hipY*.74,b.body.position.y=b.bodyY+L+.003*Math.sin(b.breath),b.body.scale.set(1,1+.016*Math.sin(b.breath),1+.02*Math.sin(b.breath)),b.head.rotation.set(0,b.lookYaw,_?-.32:M*.05+.05*Math.sin(A*1.2)+.35*b.peek),b.wag=Pt(b.wag,C?1:.25,2.5,S),b.wagPhase+=S*zt.lerp(4,15,b.wag),b.tail.rotation.set(Math.sin(b.wagPhase)*.6*b.wag,0,.25+.25*b.wag);for(let D of b.ears)D.rotation.x=D.userData.side*(.05+.04*Math.sin(b.breath*.5));b.tongue.visible=C||b.spd>1.4}function v(b,S,A,C,_){if(!_||!h){o.visible=!1;return}b=Math.min(b,.05);let M=null;for(let T of c){if(!T.dog.visible)continue;let P=_t(A.x,A.z,T.pos.x,T.pos.z),L=Math.atan2(A.z-T.pos.z,A.x-T.pos.x),D=!1,F=!1;if(T.state==="hidden")T.lieAmt=1,T.spd=0,T.name==="Eddy"?(D=Math.sin(S*.9)>.35,T.lookYaw=Pt(T.lookYaw,P<12?vt(Hn(L-T.heading),-.8,.8)*-1:0,2,b)):T.name==="Ozzy"?(T.peek=Pt(T.peek,P<12&&Math.sin(S*1.3)>0?1:0,4,b),T.lookYaw=Pt(T.lookYaw,P<12?vt(Hn(L-T.heading),-.9,.9)*-1:0,3,b),D=T.peek>.5,P<12&&S-T.lastSnore>3.4&&(T.lastSnore=S,e.peep?.(.24*(1-P/12)))):(F=!0,P<10&&(M=T,S-T.lastSnore>2.9&&(T.lastSnore=S,e.snore?.(.45*(1-P/10)))));else if(T.state==="joy"){let U=S-T.since;if(D=!0,T.lieAmt=Pt(T.lieAmt,0,9,b),T.lookYaw=Pt(T.lookYaw,0,6,b),T.peek=Pt(T.peek,0,6,b),T.leap){let V=T.leap,Z=vt((U-.35)/.75,0,1),ie=Z*Z*(3-2*Z);T.pos.x=V.x0+(V.x-V.x0)*ie,T.pos.z=V.z0+(V.z-V.z0)*ie,T.heading=ni(T.heading,Z<1?Math.atan2(V.z-V.z0,V.x-V.x0):L,10,b),T.hop=Math.sin(Z*Wn)*1.15}else T.heading=ni(T.heading,L,8,b),T.hop=Math.pow(Math.max(0,Math.sin(U*7.5)),.8)*.07*Math.max(0,1-U/1.6);U>(T.leap?1.9:1.7)&&(T.state="follow",T.hop=0,T.leap=null)}else{D=!0,T.lieAmt=0,P>14&&(d(T,A,C),T.spd=0);let U=C+T.angle,V=T.near,Z=A.x+Math.cos(U)*V,ie=A.z+Math.sin(U)*V,J=_t(T.pos.x,T.pos.z,Z,ie);y(T,b,J>.15?Math.atan2(ie-T.pos.z,Z-T.pos.x):C,J>.15?vt(J*2.4,0,4.6):0,J>.15?9:4),T.lookYaw=Pt(T.lookYaw,T.spd<.3?vt(Hn(L-T.heading),-.8,.8)*-1:0,4,b)}w(T,b,S,D,F);let R=l.height(T.pos.x,T.pos.z);T.dog.position.set(T.pos.x,R+T.hop+.003,T.pos.z),T.dog.rotation.y=-T.heading,T.ground.position.set(T.pos.x,R+.012,T.pos.z),T.ground.rotation.y=-T.heading,T.tag.visible=T.found&&P<5,T.tag.position.set(T.pos.x,R+T.tagY,T.pos.z);let O=S-(T.heartAt??-9);T.heart.visible=O<1.4,T.heart.visible&&(T.heart.position.set(T.pos.x,R+T.tagY+.2*O,T.pos.z),T.heart.material.opacity=1-O/1.4)}if(o.visible=!!M,M){let T=l.height(M.pos.x,M.pos.z),P=S*.35%1;o.position.set(M.pos.x,T+.62+.3*P,M.pos.z),o.material.opacity=Math.sin(P*Wn)}}return{shuffle:f,mount:g,update:v,nearest:x,elsewhere:p,find:m,pals:c,total:c.length,count:()=>c.filter(b=>b.found).length}}var be=i=>document.getElementById(i),An=(i,e)=>be(i).querySelector("span").textContent=e,xo=(i,e)=>be(i).querySelector("use").setAttribute("href","#"+e),bu=(i,e)=>{be("loading").querySelector("i").style.width=i+"%",An("loading",e)},es=()=>new Promise(i=>requestAnimationFrame(i)),Su=matchMedia("(prefers-reduced-motion: reduce)").matches,vo=Math.PI;function Rd(i=null){let e=new sn(.91,.57).rotateX(-vo/2);if(!i){let n=document.createElement("canvas");n.width=n.height=128;let r=n.getContext("2d"),s=r.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(24,16,25,.89)"),s.addColorStop(.38,"rgba(24,16,29,.63)"),s.addColorStop(.75,"rgba(14,11,19,.14)"),s.addColorStop(1,"rgba(12,9,16,0)"),r.fillStyle=s,r.fillRect(0,0,128,128),i=new en(n),i.colorSpace=gt}let t=new Je(e,new At({transparent:!0,map:i,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return t.renderOrder=2,t}function Ct(i,e){be(i).addEventListener("click",t=>{t.currentTarget.blur(),e()})}function Id(i){console.error(i),document.body.classList.add("loading"),be("failure").hidden=!1,be("intro").style.display="flex",be("loading").hidden=!0,be("failure").textContent="Le d\xE9cor 3D n\u2019a pas pu se charger. Ouvre le fichier complet dans une version r\xE9cente de Safari ou de Chrome avec WebGL activ\xE9."}async function F_(){let i=be("view"),e=be("menu"),t=be("atlas"),n=new Tl({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance"});n.outputColorSpace=gt;let r=new Rs,s=new qt(54,1,.028,275),o=gd(r,n),a=new Set,c=xd(),l=new to(16772296,.28,1.35),u=Rd(),h=be("guide"),f=new B,d=new B,g=be("explain").textContent,x=0,p=0,m=!0,y=!1,w=!1,v=!1,b=1.8,S=.095,A=0,C=0,_=0,M=0,T=0,P=0,L=0,D=0,F=1.65,R,O=0,U=0,V=0,Z=0,ie=0,J=null,te=!1,xe=0,ue=!0,Y=!1,j=null,Q="auto",he=!1,oe=!1,ne=null,Oe=!1,z=68,Qe=!1,Me=null,Ne=-1,me=1,lt=!1;try{lt=localStorage.getItem("metz.marlow.ambassadog")==="1"}catch{}let de=!1,Re=!1,ot=-1,We=-1,N=-1,E=null,X=0,q=!1,re=-1,ee=-9,Fe=()=>ue?me:de?3:q?4:!1,ae=yd(r,i,c,$t,je,()=>{if(me===2){lt=!0;try{localStorage.setItem("metz.marlow.ambassadog","1")}catch{}}w=!0,qn(!0)}),Ee=Ad(r),Pe=be("albumBook"),le=Cd(r,c),Se=0,Ve=0,Ue=1,we=0,Xe=0,k=1,ce=1;function ve(){k=Math.max(1,window.innerWidth),ce=Math.max(1,window.innerHeight);let H=Q==="eco"?106e4:Q==="hd"?416e4:239e4,ge=Math.min(Q==="hd"?Math.max(1.35,devicePixelRatio):devicePixelRatio||1,Math.sqrt(H/(k*ce)),2)*Ue;n.getPixelRatio()!==ge&&n.setPixelRatio(ge),n.setSize(k,ce,!1),s.aspect=k/ce,s.updateProjectionMatrix(),be("quality").title="D\xE9finition de l\u2019image \xB7 "+i.width+" \xD7 "+i.height}try{let H=localStorage.getItem("metz.marlow.quality");["auto","eco","hd"].includes(H)&&(Q=be("resolution").value=H)}catch{}ve(),o.detail(Q),be("resolution").addEventListener("change",H=>{Q=H.target.value,Ue=1,Se=Ve=0,ve(),o.detail(Q),H.target.blur();try{localStorage.setItem("metz.marlow.quality",Q)}catch{}Y||R?.detail(Q).catch(()=>je("Textures conserv\xE9es \xE0 leur d\xE9finition pr\xE9c\xE9dente.")),m||je(i.width+" \xD7 "+i.height+" pixels",1.65)}),bu(24,"Marlow lisse sa collerette\u2026"),await es();let _e=await _u(),fe=hd(await _u()),se=nd(_e.root),Le=Md(r,n,_e.root,ae.dragon),Ze=_e.root.getObjectsByProperty("isBone",!0).filter(H=>H.name.startsWith("Patte_")),yt=Ze.map(()=>Rd(u.material.map)),rt=new B;r.add(_e.root,u,l,...yt),bu(46,"Sur les pav\xE9s de la place d\u2019Armes\u2026"),await es(),R=await vu(0,a,1,Le,Q),bu(90,"La balade va commencer\u2026"),await es();function je(H,ge=2.5){be("notice").textContent=H,be("notice").hidden=!1,Z=U+ge}function $t(){Su||(be("flash").classList.remove("shine"),be("flash").offsetWidth,be("flash").classList.add("shine"))}function Lt(){let H=a.size,ge=ue&&me===1,Be=ue&&me===2;be("found").textContent=de?Ee.count():q?le.count():H,An("score",ge||q?"/ 3":"/ 6"),xo("score",ge?"plum":Be?"rosette":de?"camera":q?"paw":"medal"),be("score").setAttribute("aria-label",de?Ee.count()+" photos sur six":q?le.count()+" copains trouv\xE9s sur trois":H+(ge?" mirabelles sur trois":Be?" pi\xE8ces de la cocarde sur six":" m\xE9dailles sur six")),An("where",gi[x].label),An("warp",gi[1-x].short),An("light",yu[p]),xo("light",["sun","sunset","moon"][p]),be("light").hidden=x===1,be("callOzzy").hidden=!!x||m||ue||q,document.body.classList.toggle("visiting",oe),h.hidden=oe||w||ae.acting(),An("bench",ne?"Repartir":x?"Chaise":"Banc"),be("bench").title=ne?"Repartir (B)":x?"S\u2019asseoir dans la nef (B)":"S\u2019asseoir sur le banc le plus proche (B)",be("bench").setAttribute("aria-label",be("bench").title),be("bench").classList.toggle("active",!!ne),be("eyes").classList.toggle("active",Oe),be("eyes").title=Oe?"Revoir Marlow (V)":"\xC0 hauteur des yeux (V)",be("eyes").setAttribute("aria-label",be("eyes").title),xo("eyes",Oe?"paw":"eye"),be("objective").hidden=m||w||!(ue||de||q),q||(be("objective").textContent=de?We>=0?"Photo\u202F: "+Vt[We].label:E?"Prochaine photo\u202F: "+Vt[E.key].label:x?"Retourne sur la place":"Entre dans la cath\xE9drale":Be?x?H<6?"Cherche les pi\xE8ces dans la cath\xE9drale":"Rejoins le Graoully dans le ch\u0153ur":H<3?"Retrouve les pi\xE8ces de la cocarde":"Entre dans la cath\xE9drale":x?"Retrouve le Graoully":H<3?"Ramasse les mirabelles":"Rejoins la cath\xE9drale"),be("warp").hidden=ue&&H<3,be("portrait").classList.toggle("active",v),be("shutterBar").hidden=!de||m||w||We<0,document.body.classList.toggle("shooting",!be("shutterBar").hidden),An("pose",ne||Re?"Se lever":"S\u2019asseoir")}function xn(){let[H,ge,Be]=gi[x].home;if(A=Be,C=m?A+vo-.18:A,F=b=1.8,S=.095,v=!1,f.set(H,R.nav.height(H,ge),ge),_=M=T=P=L=0,_e.root.position.copy(f),_e.root.rotation.y=-C,D=0,ie=0,te=!1,J=null,j=null,ae.reset(),document.body.classList.remove("encounter"),Qe=Oe=!1,ne=null,z=68,Re=!1,We=N=-1,E=null,Ee.mount(R,x,de&&!m),re=-1,be("objective").removeAttribute("data-heat"),be("pointer").style.visibility="",document.body.classList.remove("noUI"),_e.root.visible=u.visible=!0,le.mount(R,x,q&&!m,f,C),oe)if(x||R.flock(),Me!=null){let $e=Me;Me=null,W($e)}else x===0?nr(-34.5,56.15,-1.28):nr(-53,0,0);Lt()}function Qi(H){x=H,R.setMode(Fe()),r.add(R.root),o.apply(R,p),xn()}async function er(H){if(!Y){if(H===x){R.setMode(Fe()),xn();return}Y=!0,ze.clear(),ae.reset(),An("journey",H?"Vers la cath\xE9drale\u2026":"Retour sur la place d\u2019Armes\u2026"),document.body.classList.add("transition");try{await es(),await es(),r.remove(R.root),R.dispose(),R=null,n.renderLists.dispose(),await es(),R=await vu(H,a,Fe(),Le,Q),Qi(H),Xt(.001),c.place(x===1),m||($t(),(!oe||!ne)&&je(gi[x].label,1.9)),m||i.focus({preventScroll:!0}),V=performance.now(),Ve=Se=0}catch(ge){y=!1,Id(ge)}finally{Y=!1,document.body.classList.remove("transition")}}}function Xn(H=!0,ge=!1){!m||!y||e.open||(m=!1,ue=H,oe=ge,document.body.classList.remove("welcome"),ae.setLevel(me),O=0,R.setMode(Fe()),xn(),je(oe?"Glisse pour regarder autour de toi. Choisis un point de vue avec la boussole.":q?"Eddy, Arya et Ozzy se sont cach\xE9s ! Suis ton flair : plus il chauffe, plus tu es pr\xE8s. Approche-toi ou fais \xAB Wouf \xBB.":de?"Le Graoully pr\xE9pare un album souvenir\u202F: prends six photos de Marlow. Suis la fl\xE8che jusqu\u2019aux empreintes dor\xE9es.":ue&&me===2?"Suis la fl\xE8che\u202F: les six pi\xE8ces de la cocarde Ambassadog sont sem\xE9es entre la place et la nef.":ue?"Suis la fl\xE8che et rapporte trois mirabelles au Graoully.":"Retrouve six m\xE9dailles sur la place et dans la nef.",oe?5:3.6),i.focus({preventScroll:!0}))}function qn(H=!1){if(!y||e.open||Y)return;ze.clear(),c.pause(!0),e.classList.toggle("won",H),he=H&&ue;let ge=ue&&me===2;xo("award",ge?"rosette":ue?"plum":q?"paw":"medal"),e.querySelector("h2").textContent=he&&ge?"Marlow, Ambassadog\u202F!":he?"Hoquet gu\xE9ri !":H&&q?"Tous trouv\xE9s !":H?"Bravo, Marlow !":m?"Commandes":"En pause",be("explain").textContent=he&&ge?"Le Graoully a \xE9pingl\xE9 la cocarde Ambassadog sur la collerette de Marlow. Le voil\xE0 ambassadeur canin officiel de Metz, et il la garde pour toutes ses balades !":he?"Le Graoully a recrach\xE9 son moule \xE0 tarte. Les cloches de Metz se taisent enfin. Enfin\u2026 Marlow\u202F? \xAB Hic\u202F! \xBB":H&&q?"Eddy, Arya et Ozzy sont sortis de leur cachette. Les ambassadeurs canins de Metz se baladent ensemble !":H?"Les six m\xE9dailles sont r\xE9unies. Continue \xE0 explorer Metz ou repars \xE0 leur recherche.":q?"Eddy, Arya et Ozzy se cachent sur la place et dans la cath\xE9drale. Suis ton flair : plus il chauffe, plus tu es pr\xE8s. Approche-toi ou fais \xAB Wouf \xBB pour les d\xE9busquer.":de?"Prends six photos de Marlow pour l\u2019album du Graoully. Va sur une empreinte dor\xE9e, touche Clic\u202F! pour le voir de face, assieds-le pour la pose, puis Clic\u202F! encore. Jusqu\u2019\xE0 trois \xE9toiles par photo.":oe?"Explore la place et la cath\xE9drale avec Marlow. La boussole ouvre les points de vue. Assieds-toi sur un banc et regarde autour de toi.":ge?"Retrouve les six pi\xE8ces de la cocarde Ambassadog sur la place et dans la cath\xE9drale, puis rejoins le Graoully dans le ch\u0153ur. Appuie sur E pour t\u2019asseoir.":ue?"Ramasse trois mirabelles sur la place. Suis la fl\xE8che jusqu\u2019au Graoully et fais-lui peur avec un grand \xAB Wouf \xBB\u202F!":g,be("back").textContent=he?ge?"Explorer Metz":"Mission 2\u202F: Ambassadog":H?"Explorer librement":m?"Retour":"Reprendre",be("reset").textContent=H?"Rejouer":ge?"Rejouer la mission 2":de?"Rejouer la mission 3":q?"Rejouer la mission 4":ue?"Rejouer la mission":oe?"Retour \xE0 la place":"Repartir du d\xE9but",be("reset").hidden=m,be("homeBtn").hidden=m,be("meter").hidden=H||m,be("meter").textContent=i.width+" \xD7 "+i.height+" pixels"+(Xe?"   \xB7   "+Math.round(Xe)+" images/s":""),e.showModal(),be("back").focus()}function vn(H=!1,ge=ue,Be=oe){he=!1,e.close(),a.clear(),xe=0,w=!1,O=0,H&&(de=q=!1),Ee.reset(),X=0,le.shuffle(),ue=H||ge,m=H,oe=!m&&Be,Me=null,ae.setLevel(me),document.body.classList.toggle("welcome",m),be("hint").classList.remove("faded"),be("notice").hidden=!0,er(0),m||i.focus({preventScroll:!0}),!m&&ge&&me===2&&je("Six pi\xE8ces de la cocarde t\u2019attendent entre la place et la nef.",3.4),!m&&!ge&&!oe&&je(de?"Six nouvelles photos pour l\u2019album !":q?"Eddy, Arya et Ozzy se cachent \xE0 nouveau !":"\xC0 toi de retrouver les six m\xE9dailles\u202F!",3)}function Li(){x||(p=(p+1)%3,o.apply(R,p),Lt(),m||je(yu[p],1.2))}let ts;function tr(){clearTimeout(ts),be("volumePanel").hidden=!c.isOn(),ts=setTimeout(()=>{be("volumePanel").hidden=!0},3200)}be("volume").addEventListener("input",H=>{c.level(Number(H.target.value)/100),tr()}),be("audioPanel").addEventListener("mouseenter",tr);function _o(){let H=c.toggle();H&&be("volume").value==="0"&&(be("volume").value="48",c.level(.48)),xo("sound",H?"audio":"quiet"),be("sound").setAttribute("aria-pressed",String(H)),tr(),be("sound").title=(H?"Couper":"Activer")+" le son (M)",be("sound").setAttribute("aria-label",be("sound").title)}async function Ol(){try{let H=document,ge=H.documentElement;H.fullscreenElement||H.webkitFullscreenElement?await(H.exitFullscreen||H.webkitExitFullscreen).call(H):await(ge.requestFullscreen||ge.webkitRequestFullscreen).call(ge)}catch{je("Le plein \xE9cran est indisponible dans ce navigateur.")}}function ns(){if(!(m||ae.acting())){if(ne){I();return}A=C,S=.095,b=oe?2.45:1.8,v=Oe=!1,Lt()}}function is(){if(!(m||ae.acting())){if(v)return ns();v=!0,Oe=!1,A=C+vo+.11,S=de?Vt[We]?.tilt??.05:.2,b=de?1.25:.88,Lt()}}function kl(){if(ne){$();return}!m&&!ae.acting()&&_===0&&M===0&&!e.open&&(M=3.36,c.jump())}function nr(H,ge,Be){let[$e,et]=bd(R.nav,H,ge);f.set($e,R.nav.height($e,et),et),C=A=Be,_=M=T=P=L=D=0,v=Oe=te=!1,ne=null,S=.095,b=F=2.45}function I(){A=ne.heading+vo+(x?.77:.38),S=x?.29:.14,b=F=x?.885:1.04,v=Oe=!1,Lt()}function G(H){ne=Mu(x,f,H),ze.clear(),ne.arrived=U,ne.ground=R.nav.height(...ne.exit),f.set(ne.x,ne.y,ne.z),C=ne.heading,_=M=T=P=L=0,I(),je(x?"Marlow s\u2019assoit dans la nef. Avance pour repartir.":"Marlow fait une pause. Touche l\u2019\u0153il pour admirer la place.",3.5)}function $(){let H=ne;nr(...H.exit,H.heading),Lt(),be("notice").hidden=!0}function K(){!oe||Y||(ne?$():G())}function W(H){let[ge,Be,$e,et,St,ut]=zl[H];if(!St){G(ut);return}nr($e,et,0);let Zn=St[0]-f.x,nn=St[2]-f.z;C=A=Math.atan2(nn,Zn),S=-Math.atan2(St[1]-f.y-1.59,Math.hypot(Zn,nn)),z=ut,Oe=!0,Lt(),je(ge,1.8)}function pe(){if(!(!oe||Y)){if(Oe){if(ne){I();return}Oe=!1,S=.095,b=2.45}else{(ne||v)&&(A=C);let H=ne&&!x&&ne.dx===0;H&&(A=Math.atan2(-ne.z,-20-ne.x)),v=!1,Oe=!0,z=ne&&!x?82:68,S=ne?x?-.17:H?-.55:-.2:-.2}Lt(),je(Oe?"Glisse pour regarder. Molette pour zoomer.":"Avec Marlow",1.8)}}function Te(){oe&&(Qe=!Qe,document.body.classList.toggle("noUI",Qe),Qe||(be("notice").hidden=!0))}function De(){!oe||Y||t.open||(ze.clear(),c.pause(!0),t.showModal())}wd(t,H=>{t.close();let ge=zl[H][1];ge===x?W(H):(Me=H,er(ge))}),t.addEventListener("close",()=>{c.pause(!1),V=performance.now(),i.focus({preventScroll:!0})}),t.addEventListener("click",H=>{H.target===t&&t.close()}),Ct("points",De),Ct("eyes",pe),Ct("bench",K),Ct("clean",Te),Ct("atlasClose",()=>t.close());function Ce(H=!1){if(!(m||Y||ae.acting())){if(ue&&a.size<3){je("Il reste des mirabelles sur la place.");return}oe&&x&&H&&(Me=4),ze.clear(),er(1-x)}}let ze=vd(i,{welcome:()=>m,paused:()=>e.open||t.open||Pe.open||Y||!y,start:()=>{me=1,Xn()},menu:()=>qn(),places:De,eyes:pe,bench:K,hide:Te,hidden:()=>Qe,ozzy:He,shoot:mt,bark:H=>{if(H&&oe&&!x&&(Ne=U),H&&de&&!m&&!Y){nt();return}H&&q&&!m&&!Y&&!w&&Ge(),ae.press(H,ue,m||Y)},look:(H,ge)=>{let Be=Oe?z/68:1;A=Hn(A+H*Be),S=vt(S+ge*Be,Oe?-1.555:ne?-.26:-1.23,Oe?1.52:1.13)},zoom:H=>{Oe?z=vt(z*Math.exp(H),24,88):b=vt(b*Math.exp(H),.68,ne?2.45:4.4)},jump:kl,portrait:is,follow:ns,light:Li,sound:_o,warp:Ce,reset:()=>{m||(ze.clear(),xn(),je("Retour au d\xE9part",1.7))}});Ct("start",()=>{me=1,de=q=!1,Xn()}),Ct("second",()=>{me=2,de=q=!1,Xn()}),Ct("free",()=>{de=q=!1,Xn(!1)}),Ct("visit",()=>{de=q=!1,Xn(!1,!0)}),Ct("third",()=>{de=!0,q=!1,Xn(!1)}),Ct("fourth",()=>{q=!0,de=!1,le.shuffle(),Xn(!1)}),Ct("how",()=>qn()),Ct("pauseBtn",()=>qn()),Ct("close",()=>he?vn(!0):e.close()),Ct("back",()=>{if(he&&me===1){me=2,vn(!1,!0);return}if(he||w){de=q=!1,vn(!1,!1,!0);return}e.close()}),Ct("reset",()=>vn()),Ct("homeBtn",()=>vn(!0)),e.addEventListener("cancel",H=>{he&&(H.preventDefault(),vn(!0))}),Ct("light",Li),Ct("sound",_o),Ct("fullscreen",Ol),Ct("portrait",is),Ct("warp",Ce);function He(){x||m||ue||R.friend(c,je,fe,s).call()}Ct("callOzzy",He);let ke=()=>!x&&R.ozzy?R.ozzy.position():null;function nt(){if(ne){$(),Re=!1,Lt();return}let H=We>=0?Vt[We]:null;if(H&&H.bench!=null){G(H.bench),je("Marlow est assis sur le banc. Touche Clic\u202F!",2.6),Lt();return}Re=!Re,Re&&ze.clear(),je(Re?"Marlow prend la pose.":"Marlow se rel\xE8ve.",1.3),Lt()}function mt(){if(!(!de||m||w||We<0||ae.acting())){if(!v&&!ne){let H=Vt[We].aim;H&&(C=Math.atan2(f.z-H[2],f.x-H[0])),is(),je("Glisse pour cadrer la photo, puis touche Clic\u202F!",2.6);return}ot=We}}function Dt(H){let ge=Ee.score(H,{camera:s,dog:_e.root,face:C,sitting:Re,seated:ne,golden:!x&&p===1,ozzy:ke()}),Be=Ee.keep(H,ge,Ee.develop(i,H,ge.stars));$t(),c.medal(Math.min(6,Ee.count())),Lt();let $e="Photo \xAB\u202F"+Vt[H].label+"\u202F\xBB  "+Ee.stars(ge.stars);je(Be?ge.stars===3?$e+(ge.glow?" \xB7 Lumi\xE8re dor\xE9e, magnifique\u202F!":" \xB7 Parfaite\u202F!"):$e+" \xB7 "+ge.tips[0]+" Tu peux la reprendre.":$e+" \xB7 la pr\xE9c\xE9dente \xE9tait meilleure, je la garde.",3.6),Ee.count()===Vt.length&&!w&&(w=!0,X=U+2.2,Lt())}function Et(){let H=Ee.update(U,f,ke()),ge=E?.key;if(E=H.next,ge!==E?.key&&Lt(),H.near!==We){if(We=H.near,We>=0&&We!==N){let Be=Vt[We];je((Ee.taken.has(We)?"Encore une\u202F? ":"Endroit photo\u202F: ")+Be.label+". "+Be.tip,3.2)}N=We,Lt()}}function Mt(H){le.find(H,U,f),$t(),Lt();let ge=le.count(),Be=ge===le.total;c.medal(Be?6:3),je("Trouv\xE9\u202F! "+H.name+" \xE9tait "+(H.fem?"cach\xE9e ":"cach\xE9 ")+H.spot.where+"."+(Be?"":ge===le.total-1?" Encore un copain \xE0 trouver\u202F!":" Encore "+(le.total-ge)+" copains \xE0 trouver\u202F!"),3.4),Be&&(w=!0,xe=U+3.6,Lt())}function Ge(){let H=le.nearest(f);if(H&&H.d<Math.max(4.2,H.reach+1)){Mt(H.p);return}U-ee>4&&(ee=U,je(H?"Personne ne r\xE9pond\u2026 Suis ton flair.":"Pas de copain cach\xE9 ici.",1.8))}function Rt(){let H=le.nearest(f);if(H&&H.d<H.reach)return Mt(H.p),!0;let ge=H?H.d<4?3:H.d<9?2:H.d<18?1:0:-2;if(ge!==re){let Be=ge>re&&re>=0;re=ge,be("objective").dataset.heat=String(ge),be("objective").textContent=ge<0?"Pas de trace ici\u2026":"Flair\u202F: "+["Froid\u2026 \u2744\uFE0F","Ti\xE8de","\xC7a chauffe\u202F!","Br\xFBlant\u202F! \u{1F525}"][ge],Be&&ge>=2&&c.pal(),ge<0&&!w&&!(Z>U)&&je(x?"Personne ici. Suis la fl\xE8che jusqu\u2019\xE0 la place.":"Personne ici. Suis la fl\xE8che jusqu\u2019\xE0 la cath\xE9drale.",2.6)}return h.hidden=!!H||w,!1}Ct("shutter",mt),Ct("pose",nt),Ct("albumExplore",()=>{Pe.close(),de=!1,vn(!1,!1,!0)}),Ct("albumAgain",()=>{Pe.close(),vn(!1,!1,!1)}),Pe.addEventListener("close",()=>{V=performance.now()}),!document.documentElement.requestFullscreen&&!document.documentElement.webkitRequestFullscreen&&(be("fullscreen").hidden=!0),e.addEventListener("close",()=>{c.pause(!1),V=performance.now(),(m?be("start"):i).focus({preventScroll:!0})}),e.addEventListener("click",H=>{H.target===e&&(he?vn(!0):e.close())}),window.addEventListener("resize",ve),i.addEventListener("webglcontextlost",H=>{H.preventDefault(),je("Rendu en pause. Reprise \xE0 la reconnexion\u2026",60)}),i.addEventListener("webglcontextrestored",()=>{n.shadowMap.needsUpdate=!0,be("notice").hidden=!0}),Qi(0);function ct(H){if(O+=H,ae.acting())return;if(X&&U>=X){X=0,ze.clear(),Ed(Pe,Ee);return}de&&!w&&Et();let{turn:ge,right:Be,forward:$e,speed:et}=ze.read();if(et&&Re&&(Re=!1,Lt()),ne){if(!et){A=Hn(A+ge*H*1.52);return}$()}v&&et&&ns(),A=Hn(A+ge*H*2.15);let St=A+Math.atan2(Be,$e),ut=f.x,Zn=f.z;et&&(C=ni(C,St,15,H));let nn=_>0?5:19;P=Pt(P,Math.cos(St)*et,nn,H),L=Pt(L,Math.sin(St)*et,nn,H),R.nav.motion(f,H*P,H*L);let yo=_t(f.x,f.z,ut,Zn);T=yo/Math.max(1e-4,H);let Mo=R.nav.height(f.x,f.z);if(f.y=Pt(f.y,Mo,46,H),M!==0||_>0?(_+=M*H-.5*12.54*H*H,M-=H*12.54,_<=0&&(_=M=0,c.step(2,x===1))):(D+=yo,D>(T>2.4?.52:.29)&&(D=0,c.step(T>2.4?1.32:.9,x===1))),O>10&&!be("hint").classList.contains("faded")&&be("hint").classList.add("faded"),xe&&U>=xe){xe=0,qn(!0);return}if(w)return;if(oe){let Bt=Mu(x,f).dist<2.1;Bt!==be("bench").classList.contains("close")&&(be("bench").classList.toggle("close",Bt),Bt&&je("Appuie sur B pour t\u2019asseoir avec Marlow.",2.4));let ir=_t(f.x,f.z,...R.pickups.gate);ir<2.4&&!te&&(te=!0,je(x?"Avance pour sortir sur le parvis.":"Avance pour entrer dans la cath\xE9drale.",2)),ir>=2.4&&(te=!1),ir<1.15&&T>.4&&Ce(!0);return}if(q){if(Rt())return;let _n=R.pickups.gate,Bt=_t(f.x,f.z,..._n);if(Bt<1.38){if(te||(te=!0,je("Avance pour changer de lieu",2.4)),Bt<.8&&T>.4){Ce();return}}else te=!1;if(h.hidden)return;(!J||U>=ie)&&(ie=U+.18,J=R.nav.guidance(f.x,f.z,..._n),An("guide",(x?"Place":"Cath\xE9drale")+" \xB7 "+Math.ceil(Bt)+" m")),be("pointer").style.transform="rotate("+(Math.atan2(J[1]-f.z,J[0]-f.x)-A)+"rad)";return}if(de){let _n=R.pickups.gate,Bt=E||{x:_n[0],z:_n[1],key:-1,dist:_t(f.x,f.z,..._n)};if(Bt.key===-1&&Bt.dist<1.38){if(te||(te=!0,je("Avance pour changer de lieu",2.4)),Bt.dist<.8&&T>.4){Ce();return}}else te=!1;(!J||U>=ie)&&(ie=U+.18,J=R.nav.guidance(f.x,f.z,Bt.x,Bt.z),An("guide",(Bt.key===-1?(x?"Place":"Cath\xE9drale")+" \xB7 ":"")+Math.ceil(Bt.dist)+" m")),be("pointer").style.transform="rotate("+(Math.atan2(J[1]-f.z,J[0]-f.x)-A)+"rad)";return}let Gt=R.pickups.nearest(f.x,f.z);if(j=Gt,Gt.key===-2&&Gt.dist<2.1){ze.clear(),v=!1,T=_=M=P=L=0,C=A=0,b=1.8,J=null,document.body.classList.add("encounter"),ae.encounter(f),Lt();return}if(Gt.key>=0&&Gt.dist<.865){if(a.add(Gt.key),ie=0,J=null,Lt(),$t(),c.medal(a.size),ue&&me===2&&je("Trouv\xE9\u202F: "+Cl[Gt.key]+"   \xB7   "+a.size+" / 6",2.4),ue){ae.collect(a.size);return}a.size===6?(xe=U+.65,w=!0,be("notice").hidden=!0,Lt()):R.pickups.items.every(_n=>a.has(_n.key))?je(x?"Direction la place d\u2019Armes\u202F!":"Direction la cath\xE9drale\u202F!",3):je("M\xE9daille retrouv\xE9e\u202F!   "+a.size+" / 6",1.45);return}if(Gt.key===-1&&Gt.dist<1.38){if(te||(te=!0,je("Appuie sur I pour changer de lieu",3.3)),Gt.dist<.8&&T>.4){Ce();return}}else te=!1;(!J||U>=ie)&&(ie=U+.18,J=R.nav.guidance(f.x,f.z,Gt.x,Gt.z),An("guide",(Gt.key===-1&&!ue?(x?"Place":"Cath\xE9drale")+" \xB7 ":"")+Math.ceil(Gt.dist)+" m"));let rs=Math.atan2(J[1]-f.z,J[0]-f.x)-A;be("pointer").style.transform="rotate("+rs+"rad)"}function Xt(H){let ge=k/ce<.8,Be=ne?ne.y:R.nav.height(f.x,f.z),$e=f.x,et=f.z,St=(!Oe||!!ne&&!x)&&!0,ut=ne&&!x&&!v&&!Oe&&!Su?vt((U-ne.arrived)/.57,0,1):1;if(_e.root.visible=u.visible=St,_e.root.position.set($e,f.y+_+.003,et),_e.root.rotation.y=-C,ut<1){let En=ut*ut*(3-2*ut),Jn=(1-En)*.74;_e.root.position.set($e+ne.dx*Jn,ne.ground+(f.y-ne.ground)*ut+.39*4*ut*(1-ut)+.003,et+ne.dz*Jn),_e.root.rotation.y-=vo*(1-zt.smoothstep(ut,.22,.975))}let Zn=ne?0:R.nav.height($e+.15,et)-R.nav.height($e-.15,et),nn=ne?0:R.nav.height($e,et+.15)-R.nav.height($e,et-.15);u.position.set($e,Be+.013,et),u.rotation.order="ZXY",u.rotation.set(-Math.atan(nn/.3),-C,Math.atan(Zn/.3),"ZXY"),u.scale.setScalar(1+_*.67),u.material.opacity=(Q==="eco"?.91:.71)-_*1.1;let yo=gi[0].home[2]+(Su?0:.025*Math.sin(U*.24)),Mo=m?yo:A,Gt=-Math.cos(Mo),rs=-Math.sin(Mo),_n=m?ge?.13:.105:S,Bt=m?ge?1.01:.965:b+.95*(1-ut);ne&&(u.scale.set(.51,1,.65),u.position.y=Be+.005,u.material.opacity*=zt.smoothstep(ut,.78,1));let ir=m?.235:v?.244:ne?.209:oe?.63:.47,bo=Math.cos(_n),Pd=ne?Bt:R.nav.camera($e,et,Gt,rs,Bt*bo),Vl=Math.min(Bt,Pd/bo);F=m||Vl<F-.4||ut<1?Vl:Pt(F,Vl,12,H);let wu=F*Math.sin(_n),Ld=Math.max(0,.098-ir-wu),Tu=$e+Gt*F*bo,Au=et+rs*F*bo,Eu=f.y+ir+Ld+_*.42;s.position.set(Tu,Math.max(Eu+wu,R.nav.height(Tu,Au)+.084),Au),s.fov=m?ge?59:48:v?48:oe&&!ne?ge?76:65:ge?65:55,s.lookAt(d.set($e,Eu,et)),m?s.setViewOffset(k,ce,ge?0:-k*.162,ge?ce*.169:-ce*.075,k,ce):Oe?Sd(s,f,ne,x,A,S,z,d,ge):oe&&!v&&!ne?s.setViewOffset(k,ce,0,-ce*(ge?.115:.145),k,ce):(s.clearViewOffset(),s.updateProjectionMatrix()),ae.acting()&&(ae.endView(s,f,ge),F=1.25),l.position.set($e+.57*Gt,f.y+.63+_,et+.57*rs),l.intensity=St?x?.22:p===2?.33:.17:0;let rr=ae.update(H,U,ue,m,R,f,C,j,v,s,ge);_e.root.position.y+=rr.bounce,rr.sitting=!!rr.sit||!!ne&&ut===1||Re,se.show(ue&&me===2&&!m?!!rr.dressed:lt),se.shine(rr.shine||0),_e.update(H,m?0:T,_>.012||ut<.88,ne?1:F,rr),_e.root.updateMatrixWorld(!0);for(let En=0;En<yt.length;En++){let Jn=yt[En];rt.setFromMatrixPosition(Ze[En].matrixWorld);let Gl=ne?Be:R.nav.height(rt.x,rt.z),So=vt(rt.y-Gl-.027,0,.112);Jn.visible=St&&So<.11&&ut===1,Jn.visible&&(Jn.position.set(rt.x+.012*Math.cos(C),Gl+.008,rt.z+.012*Math.sin(C)),Jn.rotation.copy(u.rotation),Jn.material.opacity=.86*(1-So/.112),Jn.scale.set(.15+So,.17,.19+So))}R.frame(U),R.birds?.update(U,f,oe&&!m,U-Ne<.2),!x&&!m&&!ue&&!q&&R.friend(c,je,fe,s),le.update(H,U,f,C,q&&!m),R.ozzy?.update(H,U,f,!x&&!m&&!ue&&!q,void 0,C,de&&!Ee.taken.has(3)),R.pickups.animate(U);for(let En of R.pickups.items)(m||oe)&&(En.g.visible=!1);if(o.center(s.position,U),Le.draw(f,Be,x,p,ae.acting(),Q==="eco"||!St||!!ne),ot>=0&&Ee.marks(!1),n.render(r,s),ot>=0){let En=ot;ot=-1,Dt(En)}}function Yn(H){V||(V=H);let ge=(H-V)/1e3;if(V=H,!e.open&&!t.open&&!Pe.open&&y&&!Y&&!document.hidden){let Be=vt(ge,1e-4,.085);if(U+=Be,Z&&U>Z&&(be("notice").hidden=!0,Z=0),m||ct(Be),Y){requestAnimationFrame(Yn);return}if(Xt(Be),we++,we>12&&ge>0&&ge<.5){Ve+=ge,Se++;let $e=Xe?1/Xe:ge;Xe=1/Pt($e,ge,1.3,Math.min(.08,ge))}if(Q==="auto"&&Ve>2.8){let $e=Se/Ve,et=vt(Ue*($e<32?.86:$e>54?1.05:1),.65,1);Math.abs(et-Ue)>.015&&(Ue=et,ve()),Se=Ve=0}}requestAnimationFrame(Yn)}Xt(.016),be("start").disabled=!1,An("start","Jouer la mission"),y=!0,document.body.classList.remove("loading"),requestAnimationFrame(Yn)}F_().catch(Id);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
